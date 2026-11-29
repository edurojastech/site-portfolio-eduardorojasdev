import { describe, expect, it } from "vitest";
import { filterPublications, filterInstagramContent, hasPlayableVideo, compatibleEmbedUrl, eduardoInstagramContent, socialClients, socialPublications, SOCIAL_WHATSAPP , canonicalInstagramUrl } from "@/data/social-media";

describe("Social Media portfolio rules", () => {
  it("preserves the four Instagram brands and two TikTok profiles supplied by Eduardo", () => {
    expect(socialClients.filter((c) => c.platform === "Instagram").map((c) => c.username)).toEqual(["@zuurkenn.oficial", "@eduardorojastech", "@asfpremoldados", "@sitesveloz", "@udiprompts"]);
    expect(socialClients.filter((c) => c.platform === "TikTok").map((c) => c.username)).toEqual(["@duduprompts", "@eduardorojastech"]);
  });
  it("filters by category and client without leaking other clients' publications", () => {
    const result = filterPublications(socialPublications, "Carrosséis", "asf");
    expect(result.map((p) => p.id)).toEqual(["asf-1", "asf-3", "asf-5"]);
    expect(filterPublications(socialPublications, "Todos", "asf")).toHaveLength(6);
  });
  it("classifies all six verified Eduardo publications as five Posts and one Reel", () => {
    expect(eduardoInstagramContent).toHaveLength(6);
    expect(filterInstagramContent(eduardoInstagramContent, "post").map((item) => item.id)).toEqual(["eduardo-1", "eduardo-2", "eduardo-3", "eduardo-4", "eduardo-5"]);
    expect(filterInstagramContent(eduardoInstagramContent, "reel").map((item) => item.id)).toEqual(["eduardo-6"]);
    for (const item of eduardoInstagramContent) {
      const original = socialPublications.find((publication) => publication.id === item.id);
      expect(item.image).toBe(original?.thumbnail);
      expect(item.instagramUrl).toBe(canonicalInstagramUrl(original!.originalUrl!));
      expect(item.instagramUrl).toMatch(/^https:\/\/www\.instagram\.com\/(p|reel)\/[\w-]+\/$/);
    }
  });
  it("never invents Stories when original Stories are unavailable", () => {
    expect(filterPublications(socialPublications, "Stories")).toEqual([]);
  });
  it("does not present a thumbnail alone as a playable video", () => {
    const reel = socialPublications.find((item) => item.id === "asf-2");
    expect(reel).toBeDefined();
    if (!reel) return;
    expect(hasPlayableVideo(reel)).toBe(false);
    expect(hasPlayableVideo({ ...reel, embedUrl: "https://example.com/fake-video" })).toBe(false);
    expect(hasPlayableVideo({ ...reel, videoUrl: "/real-video.mp4" })).toBe(true);
  });
  it("supports actual TikTok player URLs but rejects profile pages as embeds", () => {
    expect(compatibleEmbedUrl("https://www.tiktok.com/player/v1/7703995702212365576")).toBe("https://www.tiktok.com/player/v1/7703995702212365576");
    expect(compatibleEmbedUrl("https://www.tiktok.com/@duduprompts")).toBeUndefined();
    expect(compatibleEmbedUrl("javascript:alert(1)")).toBeUndefined();
  });
  it("uses the existing WhatsApp contact", () => {
    expect(SOCIAL_WHATSAPP).toBe("https://api.whatsapp.com/send?phone=5534991157227");
  });
  it("all gallery entries have original publication links and a known client", () => {
    expect(socialPublications).toHaveLength(32);
    for (const entry of socialPublications) {
      expect(socialClients.some((client) => client.id === entry.clientId && client.platform === entry.platform)).toBe(true);
      expect(entry.originalUrl).toMatch(/^https:\/\/www\.(instagram|tiktok)\.com\//);
      expect(entry.thumbnail).toContain("/__l5e/assets-v1/");
    }
  });
});
describe("instagram canonical links", () => {
  it("removes the username so reels open directly", () => {
    expect(canonicalInstagramUrl("https://www.instagram.com/eduardorojastech/reel/DfHoSfjP6s3/")).toBe("https://www.instagram.com/reel/DfHoSfjP6s3/");
    expect(canonicalInstagramUrl("https://www.instagram.com/asfpremoldados/p/DZUrFQMjT9Y/")).toBe("https://www.instagram.com/p/DZUrFQMjT9Y/");
  });
});
