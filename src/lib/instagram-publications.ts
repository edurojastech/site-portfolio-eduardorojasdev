import {
  canonicalInstagramUrl,
  instagramContentFor,
  type InstagramPortfolioItem,
} from "@/data/social-media";

export interface RemoteInstagramPublication {
  client_id: string;
  shortcode: string;
  kind: "post" | "reel";
  title: string | null;
  image_url: string;
  instagram_url: string;
  published_at: string | null;
}

function time(value?: string | null) {
  if (!value) return undefined;
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? undefined : timestamp;
}

export function mergeInstagramPublications(
  clientId: string,
  remote: RemoteInstagramPublication[],
): InstagramPortfolioItem[] {
  const fallback = instagramContentFor(clientId);
  const merged = new Map<string, InstagramPortfolioItem>();

  for (const item of fallback) merged.set(item.instagramUrl, item);

  for (const item of remote) {
    if (item.client_id !== clientId || !/^[\w-]+$/.test(item.shortcode)) continue;
    if (!item.image_url.startsWith("https://")) continue;

    const instagramUrl = canonicalInstagramUrl(item.instagram_url);
    const existing = merged.get(instagramUrl);
    merged.set(instagramUrl, {
      id: existing?.id ?? `${clientId}-${item.shortcode}`,
      type: item.kind,
      image: item.image_url,
      instagramUrl,
      title: item.title || existing?.title,
      publishedAt: item.published_at,
      fallbackImage: existing?.image,
    });
  }

  return [...merged.values()].sort((a, b) => {
    const aTime = time(a.publishedAt);
    const bTime = time(b.publishedAt);
    if (aTime !== undefined && bTime !== undefined) return bTime - aTime;
    if (aTime !== undefined) return -1;
    if (bTime !== undefined) return 1;
    return 0;
  });
}
