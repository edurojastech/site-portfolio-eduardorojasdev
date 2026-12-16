export interface InstagramProfilePublication {
  clientId: string;
  shortcode: string;
  kind: "post" | "reel";
  title?: string;
  publishedAt: string;
}

export function canonicalInstagramUrl(shortcode: string, kind: "post" | "reel") {
  return `https://www.instagram.com/${kind === "reel" ? "reel" : "p"}/${shortcode}/`;
}

export function parseInstagramProfileMarkdown(markdown: string, clientId: string): InstagramProfilePublication[] {
  const publications = new Map<string, InstagramProfilePublication>();
  const linePattern = /^- \[(.*?)\]\(https:\/\/(?:www\.)?instagram\.com\/(p|reel)\/([\w-]+)\/?\)(.*)$/;

  for (const line of markdown.split("\n")) {
    const match = line.trim().match(linePattern);
    if (!match) continue;

    const [, rawTitle, pathKind, shortcode, details] = match;
    const publishedAt = details.match(/·\s*(\d{4}-\d{2}-\d{2})/)?.[1];
    if (!publishedAt || Number.isNaN(Date.parse(`${publishedAt}T00:00:00Z`))) continue;

    const isReel = pathKind === "reel" || /·\s*[\d,.]+\s+(?:views|plays)\b/i.test(details);
    const title = rawTitle === "Untitled post" ? undefined : rawTitle.trim() || undefined;

    publications.set(shortcode, {
      clientId,
      shortcode,
      kind: isReel ? "reel" : "post",
      title,
      publishedAt: `${publishedAt}T00:00:00Z`,
    });
  }

  return [...publications.values()];
}

export async function mapLimit<T, R>(items: T[], limit: number, worker: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIndex = 0;

  async function run() {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await worker(items[index]);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}
