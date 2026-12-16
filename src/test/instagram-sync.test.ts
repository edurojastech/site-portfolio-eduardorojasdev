import { describe, expect, it } from "vitest";
import { canonicalInstagramUrl, parseInstagramProfileMarkdown } from "../../supabase/functions/sync-instagram/instagram";
import { filterInstagramContent, instagramContentFor } from "@/data/social-media";
import { mergeInstagramPublications, type RemoteInstagramPublication } from "@/lib/instagram-publications";

const markdown = `# Eduardo Rojas (@eduardorojastech)

## Recent posts
- [Post mais antigo](https://instagram.com/p/OLDPOST) · 2026-12-01 · 10 likes · 2 comments
- [Reel mais recente](https://instagram.com/p/NEWREEL) · 2026-12-15 · 5 likes · 0 comments · 893 views
- [Carrossel mais recente](https://instagram.com/p/NEWPOST) · 2026-12-14 · 17 likes · 2 comments · 8 slides
- [Reel anterior](https://instagram.com/reel/OLDREEL) · 2026-11-12 · 24 likes · 0 comments · 1,116 plays
`;

function remote(shortcode: string, kind: "post" | "reel", publishedAt: string, clientId = "eduardo-instagram"): RemoteInstagramPublication {
  return {
    client_id: clientId,
    shortcode,
    kind,
    title: shortcode,
    image_url: `https://images.example/${shortcode}.jpg`,
    instagram_url: canonicalInstagramUrl(shortcode, kind),
    published_at: `${publishedAt}T00:00:00Z`,
  };
}

describe("sincronização das publicações do Instagram", () => {
  it("lê datas reais e distingue Posts e Reels mesmo quando o provedor usa /p/ para vídeos", () => {
    const items = parseInstagramProfileMarkdown(markdown, "eduardo-instagram");
    expect(items).toHaveLength(4);
    expect(items.map((item) => [item.shortcode, item.kind])).toEqual([
      ["OLDPOST", "post"],
      ["NEWREEL", "reel"],
      ["NEWPOST", "post"],
      ["OLDREEL", "reel"],
    ]);
    expect(items[1].publishedAt).toBe("2026-12-15T00:00:00Z");
  });

  it("ordena as novidades por data e mantém até seis Posts e seis Reels separadamente", () => {
    const posts = Array.from({ length: 7 }, (_, index) => remote(`POST${index}`, "post", `2026-12-${String(index + 1).padStart(2, "0")}`));
    const reels = Array.from({ length: 7 }, (_, index) => remote(`REEL${index}`, "reel", `2026-12-${String(index + 1).padStart(2, "0")}`));
    const merged = mergeInstagramPublications("eduardo-instagram", [...posts, ...reels]);

    const visiblePosts = filterInstagramContent(merged, "post").slice(0, 6);
    const visibleReels = filterInstagramContent(merged, "reel").slice(0, 6);
    expect(visiblePosts).toHaveLength(6);
    expect(visibleReels).toHaveLength(6);
    expect(visiblePosts[0].id).toBe("eduardo-instagram-POST6");
    expect(visiblePosts.some((item) => item.id.endsWith("POST0"))).toBe(false);
    expect(visibleReels[0].id).toBe("eduardo-instagram-REEL6");
  });

  it("usa as datas conhecidas do acervo verificado para não esconder Posts mais novos", () => {
    const verified = instagramContentFor("zuurkenn").find((item) => item.id === "zk-2");
    expect(verified?.publishedAt).toBe("2026-12-01T00:00:00Z");

    const merged = mergeInstagramPublications("zuurkenn", [remote("OLDREMOTE", "post", "2026-11-20", "zuurkenn")]);
    const decemberPost = merged.find((item) => item.id === "zk-2");
    const olderRemote = merged.find((item) => item.id.endsWith("OLDREMOTE"));
    expect(merged.indexOf(decemberPost!)).toBeLessThan(merged.indexOf(olderRemote!));
  });

  it("substitui uma capa antiga pela sincronizada sem duplicar a publicação", () => {
    const url = "https://www.instagram.com/p/DfVVmmcFo0t/";
    const original = mergeInstagramPublications("eduardo-instagram", []);
    const before = original.find((item) => item.instagramUrl === url);
    const [after] = mergeInstagramPublications("eduardo-instagram", [{
      client_id: "eduardo-instagram",
      shortcode: "DfVVmmcFo0t",
      kind: "post",
      title: "Publicação atualizada",
      image_url: "https://images.example/new-cover.jpg",
      instagram_url: url,
      published_at: "2026-12-15T00:00:00Z",
    }]);

    expect(after.instagramUrl).toBe(url);
    expect(after.image).toBe("https://images.example/new-cover.jpg");
    expect(after.id).toBe(before?.id);
    expect(mergeInstagramPublications("eduardo-instagram", [{
      client_id: "eduardo-instagram",
      shortcode: "DfVVmmcFo0t",
      kind: "post",
      title: null,
      image_url: "https://images.example/new-cover.jpg",
      instagram_url: url,
      published_at: null,
    }]).filter((item) => item.instagramUrl === url)).toHaveLength(1);
  });
});
