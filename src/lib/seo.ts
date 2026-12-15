/**
 * Fonte única de verdade para metadados de SEO por rota.
 *
 * Consumido em dois lugares:
 *   - scripts/prerender.mjs  -> injeta as tags no HTML estático em tempo de build
 *   - src/components/Seo.tsx -> sincroniza as tags na navegação client-side
 *
 * Se uma rota nova for adicionada em AppRoutes.tsx, adicione-a aqui também
 * e inclua a URL em public/sitemap.xml.
 */

export const SITE_URL = "https://dev.eduardorojas.com.br";
export const SITE_NAME = "Eduardo Rojas";
export const OG_IMAGE = `${SITE_URL}/sharing-home.jpg`;
export const LOCALE = "pt_BR";

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  /** Imagem de compartilhamento específica da página. */
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** Palavras-chave específicas da rota. */
  keywords?: string;
  /** Caminho canônico. Padrão: o próprio `path`. */
  canonical?: string;
  /** og:type — "website" para páginas comuns, "profile" para a home. */
  ogType?: string;
  /** Impede indexação (usado no 404). */
  noindex?: boolean;
  nofollow?: boolean;
}

export const ROUTES: RouteSeo[] = [
  {
    path: "/pra-sabrina",
    title: "Se ainda existir um nós... | Para Sabrina",
    image: "https://edu-glow-folio.lovable.app/sharing-pra-sabrina-capa.jpg",
    imageAlt: "Se ainda existir um nós... Para Sabrina, de Eduardo, com uma fotografia dos dois juntos",
    imageWidth: 1200,
    imageHeight: 630,
    description: "Uma dedicatória de Eduardo para Sabrina, com carinho, reconhecimento e esperança.",
    noindex: true,
    nofollow: true,
  },
  {
    path: "/social-media",
    title: "Social Media | Eduardo Rojas Tech",
    image: `${SITE_URL}/sharing-social-media.jpg`,
    imageAlt: "Social Media — Eduardo Rojas Tech: posts, carrosséis, Reels e produção audiovisual com IA",
    description:
      "Social Media e produção audiovisual com IA por Eduardo Rojas Tech. Conheça trabalhos reais para Instagram e TikTok, carrosséis, Reels e gestão de presença digital.",
  },
  {
    path: "/",
    title: "Eduardo Rojas | Desenvolvedor Web, IA & Automações",
    image: OG_IMAGE,
    imageAlt: "Eduardo Rojas — Desenvolvedor Web, IA e Automações",
    description:
      "Desenvolvedor Web com mais de 6 anos criando aplicações web, SaaS e landing pages de alta performance. Desenvolvimento com React, Next.js, Vue e Nuxt, além de soluções com IA e automações.",
    keywords:
      "Eduardo Rojas, desenvolvedor web, desenvolvedor React, desenvolvedor Next.js, desenvolvedor Vue, desenvolvedor Nuxt, desenvolvimento web, desenvolvimento de aplicações web, aplicações web, sistemas web, SaaS, landing pages, desenvolvimento de sites, soluções com IA, inteligência artificial, automação com IA, automação de atendimento, automação WhatsApp, integração WhatsApp, TypeScript, JavaScript, Tailwind CSS, SEO, performance web, Core Web Vitals, aplicações SPA, SPA, SSR, APIs REST, GraphQL",
    ogType: "profile",
  },
  {
    path: "/projetos",
    title: "Projetos | Eduardo Rojas — Desenvolvedor Web",
    image: `${SITE_URL}/sharing-projects.jpg`,
    imageAlt: "Projetos Web — sites, plataformas e aplicações com IA por Eduardo Rojas",
    description:
      "Portfólio de projetos frontend: dashboards, plataformas, landing pages e sites institucionais desenvolvidos em React, Next.js, Vue e TypeScript.",
  },
  {
    path: "/cv",
    title: "Currículo | Eduardo Rojas — Desenvolvedor Web",
    image: `${SITE_URL}/sharing-curriculum.jpg`,
    imageAlt: "Currículo Eduardo Rojas — experiência, tecnologias e formação",
    description:
      "Currículo de Eduardo Rojas, desenvolvedor web com mais de 6 anos de experiência em React, Next.js, Vue, TypeScript, Node.js e Tailwind CSS.",
  },
];

/** Metadados do 404 — nunca indexado, nunca no sitemap. */
export const NOT_FOUND_SEO: RouteSeo = {
  path: "/404",
  title: "Página não encontrada | Eduardo Rojas",
  description: "A página que você procura não existe ou foi movida.",
  noindex: true,
};

export const getRouteSeo = (pathname: string): RouteSeo => {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;
  return ROUTES.find((r) => r.path === normalized) ?? NOT_FOUND_SEO;
};

/** URL canônica absoluta de uma rota, sem barra final (exceto a raiz). */
export const canonicalUrl = (route: RouteSeo): string => {
  const p = route.canonical ?? route.path;
  return p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}`;
};
