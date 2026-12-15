import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  ROUTES,
  NOT_FOUND_SEO,
  SITE_URL,
  canonicalUrl,
  getRouteSeo,
} from "@/lib/seo";

const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf8");
const robots = readFileSync(resolve(__dirname, "../../public/robots.txt"), "utf8");

describe("configuração de SEO", () => {
  it("cada página compartilha uma imagem própria que existe no site", () => {
    const images = ROUTES.filter((route) => !route.noindex).map((route) => route.image);
    expect(new Set(images).size).toBe(4);
    for (const route of ROUTES.filter((item) => !item.noindex)) {
      expect(route.image?.startsWith(`${SITE_URL}/sharing-`)).toBe(true);
      const path = route.image?.replace(`${SITE_URL}/`, "");
      expect(path).toBeDefined();
      const bytes = readFileSync(resolve(__dirname, "../../public", path ?? ""));
      expect(bytes.length).toBeGreaterThan(1000);
    }
  });

  it("Social Media usa a capa específica, inclusive com barra final", () => {
    expect(getRouteSeo("/social-media/").image).toBe(`${SITE_URL}/sharing-social-media.jpg`);
  });

  it("registra Social Media exclusivamente na URL solicitada e preserva as rotas existentes", () => {
    expect(ROUTES.map((route) => route.path).sort()).toEqual(["/", "/cv", "/pra-sabrina", "/projetos", "/social-media"]);
    expect(canonicalUrl(getRouteSeo("/social-media"))).toBe("https://dev.eduardorojas.com.br/social-media");
    expect(getRouteSeo("/social-media/").path).toBe("/social-media");
    expect(getRouteSeo("/socialmedia")).toBe(NOT_FOUND_SEO);
  });

  it("toda rota indexável está no sitemap", () => {
    for (const route of ROUTES.filter((item) => !item.noindex)) {
      expect(sitemap, `${route.path} ausente do sitemap.xml`).toContain(
        `<loc>${canonicalUrl(route)}</loc>`,
      );
    }
  });

  it("o sitemap não lista URLs além das rotas conhecidas", () => {
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const known = ROUTES.filter((route) => !route.noindex).map(canonicalUrl);
    expect(locs.sort()).toEqual(known.sort());
  });

  it("robots.txt aponta para o sitemap no domínio canônico", () => {
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  it("as canônicas são absolutas e usam o domínio canônico", () => {
    for (const route of ROUTES) {
      const url = canonicalUrl(route);
      expect(url.startsWith(`${SITE_URL}/`)).toBe(true);
      // sem barra final, exceto na raiz — evita duplicata /projetos vs /projetos/
      if (route.path !== "/") expect(url.endsWith("/")).toBe(false);
    }
  });

  it("títulos cabem no que o Google exibe e descriptions têm conteúdo substancial", () => {
    for (const route of ROUTES) {
      expect(route.title.length, `title de ${route.path}`).toBeLessThanOrEqual(60);
      expect(route.title.length, `title de ${route.path}`).toBeGreaterThan(20);
      expect(route.description.length, `description de ${route.path}`).toBeGreaterThan(70);
    }
  });

  it("a home inclui as palavras-chave estratégicas informadas", () => {
    const home = getRouteSeo("/");
    expect(home.keywords).toContain("desenvolvedor React");
    expect(home.keywords).toContain("soluções com IA");
    expect(home.keywords).toContain("Core Web Vitals");
  });

  it("títulos e descriptions são únicos por rota", () => {
    const titles = ROUTES.map((r) => r.title);
    const descriptions = ROUTES.map((r) => r.description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("não há espaço sobrando nem erro de digitação conhecido", () => {
    for (const route of ROUTES) {
      expect(route.title).toBe(route.title.trim());
      expect(route.description).toBe(route.description.trim());
      expect(route.description.toLowerCase()).not.toContain("autências");
    }
  });

  it("o 404 é noindex e fica fora do sitemap", () => {
    expect(NOT_FOUND_SEO.noindex).toBe(true);
    expect(sitemap).not.toContain("/404");
  });

  it("Sabrina pode ser acessada diretamente, mas não pode ser indexada ou seguir links", () => {
    expect(getRouteSeo("/pra-sabrina")).toMatchObject({ path: "/pra-sabrina", noindex: true, nofollow: true });
    expect(getRouteSeo("/pra-sabrina/")).toMatchObject({ path: "/pra-sabrina", noindex: true, nofollow: true });
    expect(sitemap).not.toContain("/pra-sabrina");
  });

  it("usa uma capa leve e horizontal com a foto enviada para compartilhar a dedicatória", () => {
    expect(getRouteSeo("/pra-sabrina")).toMatchObject({
      image: "https://edu-glow-folio.lovable.app/sharing-pra-sabrina-capa.jpg",
      imageWidth: 1200,
      imageHeight: 630,
    });
    const image = readFileSync(resolve(__dirname, "../../public/sharing-pra-sabrina-capa.jpg"));
    expect(image.length).toBeGreaterThan(1000);
    expect(image.length).toBeLessThan(300_000);
  });

  it("rotas desconhecidas resolvem para o SEO de 404", () => {
    expect(getRouteSeo("/nao-existe")).toBe(NOT_FOUND_SEO);
    expect(getRouteSeo("/projetos")).toMatchObject({ path: "/projetos" });
    // barra final não deve virar uma rota diferente
    expect(getRouteSeo("/projetos/")).toMatchObject({ path: "/projetos" });
  });
});
