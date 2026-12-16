import { createClient } from "npm:@supabase/supabase-js@2";
import { authenticateCronRequest } from "../_shared/cron-auth.ts";
import { canonicalInstagramUrl, mapLimit, parseInstagramProfileMarkdown } from "./instagram.ts";

const CLIENTS = [
  { id: "zuurkenn", username: "zuurkenn.oficial" },
  { id: "eduardo-instagram", username: "eduardorojastech" },
  { id: "asf", username: "asfpremoldados" },
  { id: "sitesveloz", username: "sitesveloz" },
  { id: "udiprompts", username: "udiprompts" },
] as const;

const BUCKET = "instagram-portfolio";
const SIGNED_URL_SECONDS = 60 * 60 * 24 * 30;
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const GATEWAY_URL = "https://connector-gateway.lovable.dev/firecrawl/v2/scrape";

function requiredEnvironment(name: string) {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

const supabase = createClient(
  requiredEnvironment("SUPABASE_URL"),
  requiredEnvironment("SUPABASE_SERVICE_ROLE_KEY"),
);

async function scrapeProfile(username: string) {
  const response = await fetch(GATEWAY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${requiredEnvironment("LOVABLE_API_KEY")}`,
      "X-Connection-Api-Key": requiredEnvironment("FIRECRAWL_API_KEY"),
    },
    body: JSON.stringify({
      url: `https://www.instagram.com/${username}/`,
      formats: ["markdown"],
      onlyMainContent: false,
    }),
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`Instagram profile request failed [${response.status}]: ${body.slice(0, 600)}`);

  const payload = JSON.parse(body) as { data?: { markdown?: string } };
  const markdown = payload.data?.markdown;
  if (!markdown) throw new Error("Instagram profile response did not contain publications");
  return markdown;
}

async function storeCover(clientId: string, shortcode: string) {
  const response = await fetch(`https://www.instagram.com/p/${shortcode}/media/?size=l`, {
    headers: { Accept: "image/jpeg" },
  });
  if (!response.ok) throw new Error(`Cover request failed [${response.status}]`);
  if (response.headers.get("content-type")?.split(";")[0] !== "image/jpeg") {
    throw new Error("Cover response was not a JPEG image");
  }

  const bytes = new Uint8Array(await response.arrayBuffer());
  if (!bytes.byteLength || bytes.byteLength > MAX_IMAGE_BYTES) throw new Error("Cover size is invalid");

  const path = `${clientId}/${shortcode}.jpg`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, bytes, {
    contentType: "image/jpeg",
    upsert: true,
  });
  if (error) throw new Error(`Cover upload failed: ${error.message}`);
  return path;
}

async function renewSignedUrls(clientId: string) {
  const { data, error } = await supabase
    .from("instagram_publications")
    .select("id, shortcode")
    .eq("client_id", clientId);
  if (error) throw new Error(`Stored publications could not be read: ${error.message}`);
  if (!data.length) return;

  const paths = data.map((item) => `${clientId}/${item.shortcode}.jpg`);
  const { data: signed, error: signError } = await supabase.storage
    .from(BUCKET)
    .createSignedUrls(paths, SIGNED_URL_SECONDS);
  if (signError) throw new Error(`Cover links could not be renewed: ${signError.message}`);

  await mapLimit(data, 6, async (item, ) => {
    const signedUrl = signed.find((entry) => entry.path === `${clientId}/${item.shortcode}.jpg`)?.signedUrl;
    if (!signedUrl) throw new Error("A stored cover did not receive a renewed link");
    const { error: updateError } = await supabase
      .from("instagram_publications")
      .update({ image_url: signedUrl })
      .eq("id", item.id);
    if (updateError) throw new Error(`Cover link could not be saved: ${updateError.message}`);
  });
}

async function syncClient(client: (typeof CLIENTS)[number]) {
  const attemptedAt = new Date().toISOString();
  await supabase.from("instagram_sync_status").upsert({
    client_id: client.id,
    last_attempt_at: attemptedAt,
    last_error: null,
  });

  try {
    const markdown = await scrapeProfile(client.username);
    const publications = parseInstagramProfileMarkdown(markdown, client.id);
    if (!publications.length) throw new Error("No dated publications were found; existing publications were preserved");

    const stored = await mapLimit(publications, 4, async (publication) => {
      try {
        const path = await storeCover(client.id, publication.shortcode);
        const { data: signed, error: signError } = await supabase.storage
          .from(BUCKET)
          .createSignedUrl(path, SIGNED_URL_SECONDS);
        if (signError) throw new Error(signError.message);

        const { error } = await supabase.from("instagram_publications").upsert({
          client_id: client.id,
          shortcode: publication.shortcode,
          kind: publication.kind,
          title: publication.title ?? null,
          image_url: signed.signedUrl,
          instagram_url: canonicalInstagramUrl(publication.shortcode, publication.kind),
          published_at: publication.publishedAt,
          synced_at: new Date().toISOString(),
        }, { onConflict: "client_id,shortcode" });
        if (error) throw new Error(error.message);
        return true;
      } catch (error) {
        console.error(`${client.id}/${publication.shortcode}:`, error instanceof Error ? error.message : "cover failed");
        return false;
      }
    });

    const storedCount = stored.filter(Boolean).length;
    if (!storedCount) throw new Error("No publication covers could be stored; existing publications were preserved");
    await renewSignedUrls(client.id);

    await supabase.from("instagram_sync_status").upsert({
      client_id: client.id,
      last_attempt_at: attemptedAt,
      last_success_at: new Date().toISOString(),
      publications_found: storedCount,
      last_error: null,
    });
    return { clientId: client.id, found: publications.length, stored: storedCount };
  } catch (error) {
    try {
      await renewSignedUrls(client.id);
    } catch (renewalError) {
      console.error(`${client.id}: cached cover renewal failed:`, renewalError instanceof Error ? renewalError.message : "unknown error");
    }
    const message = error instanceof Error ? error.message : "Unknown synchronization error";
    await supabase.from("instagram_sync_status").upsert({
      client_id: client.id,
      last_attempt_at: attemptedAt,
      last_error: message.slice(0, 1000),
    });
    throw error;
  }
}

Deno.serve(async (request) => {
  const authFailure = authenticateCronRequest(request);
  if (authFailure) return authFailure;
  if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405 });

  try {
    const results = await mapLimit(CLIENTS, 2, async (client) => {
      try {
        return await syncClient(client);
      } catch (error) {
        return {
          clientId: client.id,
          error: error instanceof Error ? error.message : "Unknown synchronization error",
        };
      }
    });
    const failed = results.filter((result) => "error" in result);
    return Response.json({ success: failed.length === 0, results }, { status: failed.length === results.length ? 502 : 200 });
  } catch (error) {
    console.error("Instagram synchronization failed:", error);
    return Response.json({ error: error instanceof Error ? error.message : "Unknown synchronization error" }, { status: 500 });
  }
});
