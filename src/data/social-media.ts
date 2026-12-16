import media0 from "@/assets/social-media/eduardo-1.webp.asset.json";
import media1 from "@/assets/social-media/eduardo-2.webp.asset.json";
import media2 from "@/assets/social-media/eduardo-3.webp.asset.json";
import media3 from "@/assets/social-media/eduardo-4.webp.asset.json";
import media4 from "@/assets/social-media/eduardo-5.webp.asset.json";
import media5 from "@/assets/social-media/eduardo-6.webp.asset.json";
import media6 from "@/assets/social-media/asf-1.webp.asset.json";
import media7 from "@/assets/social-media/asf-2.webp.asset.json";
import media8 from "@/assets/social-media/asf-3.webp.asset.json";
import media9 from "@/assets/social-media/asf-4.webp.asset.json";
import media10 from "@/assets/social-media/asf-5.webp.asset.json";
import media11 from "@/assets/social-media/asf-6.webp.asset.json";
import media12 from "@/assets/social-media/sitesveloz-1.webp.asset.json";
import media13 from "@/assets/social-media/sitesveloz-2.webp.asset.json";
import media14 from "@/assets/social-media/sitesveloz-3.webp.asset.json";
import media15 from "@/assets/social-media/sitesveloz-4.webp.asset.json";
import media16 from "@/assets/social-media/sitesveloz-5.webp.asset.json";
import media17 from "@/assets/social-media/sitesveloz-6.webp.asset.json";
import media18 from "@/assets/social-media/udi-1.webp.asset.json";
import media19 from "@/assets/social-media/udi-2.webp.asset.json";
import media20 from "@/assets/social-media/udi-3.webp.asset.json";
import media21 from "@/assets/social-media/udi-4.webp.asset.json";
import media22 from "@/assets/social-media/udi-5.webp.asset.json";
import media23 from "@/assets/social-media/udi-6.webp.asset.json";
import media24 from "@/assets/social-media/dudu-1.webp.asset.json";
import media25 from "@/assets/social-media/dudu-2.webp.asset.json";
import media26 from "@/assets/social-media/dudu-3.webp.asset.json";
import media27 from "@/assets/social-media/edu-tiktok-1.webp.asset.json";
import media28 from "@/assets/social-media/edu-tiktok-2.webp.asset.json";
import media29 from "@/assets/social-media/edu-tiktok-3.webp.asset.json";
import zuurkenn1 from "@/assets/social-media/zuurkenn-1.webp.asset.json";
import zuurkenn2 from "@/assets/social-media/zuurkenn-2.webp.asset.json";
import zuurkennLogo from "@/assets/social-media/zuurkenn-logo.webp.asset.json";
import zk_1 from "@/assets/social-media/zk-1.webp.asset.json";
import zk_2 from "@/assets/social-media/zk-2.webp.asset.json";
import zk_3 from "@/assets/social-media/zk-3.webp.asset.json";
import zk_4 from "@/assets/social-media/zk-4.webp.asset.json";
import zk_5 from "@/assets/social-media/zk-5.webp.asset.json";
import zk_6 from "@/assets/social-media/zk-6.webp.asset.json";
import zk_7 from "@/assets/social-media/zk-7.webp.asset.json";
import zk_8 from "@/assets/social-media/zk-8.webp.asset.json";
import zk_9 from "@/assets/social-media/zk-9.webp.asset.json";
import edu_1 from "@/assets/social-media/edu-1.webp.asset.json";
import edu_2 from "@/assets/social-media/edu-2.webp.asset.json";
import edu_3 from "@/assets/social-media/edu-3.webp.asset.json";
import edu_4 from "@/assets/social-media/edu-4.webp.asset.json";
import edu_5 from "@/assets/social-media/edu-5.webp.asset.json";
import asfn_1 from "@/assets/social-media/asfn-1.webp.asset.json";
import asfn_2 from "@/assets/social-media/asfn-2.webp.asset.json";
import asfn_3 from "@/assets/social-media/asfn-3.webp.asset.json";
import asfn_4 from "@/assets/social-media/asfn-4.webp.asset.json";
import asfn_5 from "@/assets/social-media/asfn-5.webp.asset.json";
import asfn_6 from "@/assets/social-media/asfn-6.webp.asset.json";
import asfn_7 from "@/assets/social-media/asfn-7.webp.asset.json";
import svn_1 from "@/assets/social-media/svn-1.webp.asset.json";
import svn_2 from "@/assets/social-media/svn-2.webp.asset.json";
import svn_3 from "@/assets/social-media/svn-3.webp.asset.json";
import svn_4 from "@/assets/social-media/svn-4.webp.asset.json";
import svn_5 from "@/assets/social-media/svn-5.webp.asset.json";
import udin_1 from "@/assets/social-media/udin-1.webp.asset.json";
import udin_2 from "@/assets/social-media/udin-2.webp.asset.json";
import udin_3 from "@/assets/social-media/udin-3.webp.asset.json";
import udin_4 from "@/assets/social-media/udin-4.webp.asset.json";
import udin_5 from "@/assets/social-media/udin-5.webp.asset.json";
import { socialAssetUrl } from "@/lib/social-media-assets";
import avatar from "@/assets/optimized/eduardo-hero-512.webp.asset.json";

export const SOCIAL_WHATSAPP = "https://api.whatsapp.com/send?phone=5534991157227";

export const socialCategories = ["Todos", "Posts", "Carrosséis", "Stories", "Reels"] as const;
export type SocialCategory = (typeof socialCategories)[number];
export type Platform = "Instagram" | "TikTok";

export interface SocialClient {
  id: string;
  name: string;
  username: string;
  platform: Platform;
  profileUrl: string;
  segment: string;
  description: string;
  formats: string[];
  initials: string;
  profileImage?: string;
}

export interface SocialPublication {
  id: string;
  clientId: string;
  platform: Platform;
  category: Exclude<SocialCategory, "Todos">;
  thumbnail: string;
  description?: string;
  videoUrl?: string;
  embedUrl?: string;
  originalUrl?: string;
  aspect?: "portrait" | "square";
  ai?: boolean;
}

export const socialClients: SocialClient[] = [
  {
    id: "zuurkenn", name: "ZUURKENN", username: "@zuurkenn.oficial",
    platform: "Instagram", profileUrl: "https://www.instagram.com/zuurkenn.oficial/",
    segment: "Tecnologia e inteligência artificial", initials: "ZK", profileImage: socialAssetUrl(zuurkennLogo.url),
    description: "Rebranding completo com criação da nova logomarca e gestão do Instagram, com conteúdos sobre tecnologia, IA e produtividade para empresas.",
    formats: ["Rebranding", "Logomarca", "Reels", "Posts"],
  },
  {
    id: "eduardo-instagram", name: "Eduardo Rojas Tech", username: "@eduardorojastech",
    platform: "Instagram", profileUrl: "https://www.instagram.com/eduardorojastech/",
    segment: "Tecnologia e serviços digitais", initials: "ER", profileImage: socialAssetUrl(avatar.url),
    description: "Conteúdos educativos sobre programação, desenvolvimento web e inteligência artificial, junto à divulgação de serviços digitais.",
    formats: ["Posts", "Carrosséis", "Stories", "Conteúdo educativo"],
  },
  {
    id: "asf", name: "ASF Premoldados", username: "@asfpremoldados",
    platform: "Instagram", profileUrl: "https://www.instagram.com/asfpremoldados/",
    segment: "Indústria e construção civil", initials: "ASF",
    description: "Comunicação comercial e institucional para apresentar produtos, soluções em pré-moldados e artes promocionais para o mercado industrial.",
    formats: ["Posts comerciais", "Artes promocionais", "Stories", "Conteúdo institucional"],
  },
  {
    id: "sitesveloz", name: "SitesVeloz", username: "@sitesveloz",
    platform: "Instagram", profileUrl: "https://www.instagram.com/sitesveloz/",
    segment: "Sites, landing pages e sistemas", initials: "SV",
    description: "Conteúdos sobre presença digital, carrosséis educativos e criativos comerciais para divulgar serviços e captar novos clientes.",
    formats: ["Posts", "Carrosséis", "Stories", "Criativos comerciais"],
  },
  {
    id: "udiprompts", name: "UdiPrompts", username: "@udiprompts",
    platform: "Instagram", profileUrl: "https://www.instagram.com/udiprompts/",
    segment: "Criação de imagens com IA", initials: "UP",
    description: "Demonstrações de imagens geradas por IA, conteúdos educativos e criativos promocionais para apresentar o produto e suas possibilidades criativas.",
    formats: ["Imagens com IA", "Carrosséis", "Posts", "Criativos promocionais"],
  },
  {
    id: "dudu-tiktok", name: "DuduPrompts", username: "@duduprompts",
    platform: "TikTok", profileUrl: "https://www.tiktok.com/@duduprompts",
    segment: "Inteligência artificial e criatividade", initials: "DP",
    description: "Geração de imagens e vídeos com IA, explorando personagens, ideias visuais e novas possibilidades de criação em vídeos curtos.",
    formats: ["TikToks", "Imagens com IA", "Vídeos com IA"],
  },
  {
    id: "eduardo-tiktok", name: "Eduardo Rojas Tech", username: "@eduardorojastech",
    platform: "TikTok", profileUrl: "https://www.tiktok.com/@eduardorojastech",
    segment: "Tecnologia e ferramentas digitais", initials: "ER", profileImage: socialAssetUrl(avatar.url),
    description: "Vídeos curtos sobre desenvolvimento web, ferramentas digitais e inteligência artificial, conectando tecnologia e criação de conteúdo.",
    formats: ["TikToks", "Tecnologia", "Inteligência artificial"],
  },
];

// Add verified original image/video assets here, never mock portfolio publications.
// thumbnail is required; videoUrl is a playable file and embedUrl a supported player URL.
export const socialPublications: SocialPublication[] = [
{
  "id": "zuurkenn-1",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Rebranding: apresentação da nova logomarca ZUURKENN",
  "originalUrl": "https://www.instagram.com/zuurkenn.oficial/reel/DfzJRnuhiwq/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": zuurkenn1.url
},
{
  "id": "zuurkenn-2",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Sua empresa não precisa trabalhar mais, precisa trabalhar de forma mais inteligente",
  "originalUrl": "https://www.instagram.com/zuurkenn.oficial/p/Dfz2dyGpigt/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zuurkenn2.url
},
{
  "id": "eduardo-1",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Como montar um segundo cérebro para usar IA no dia a dia",
  "originalUrl": "https://www.instagram.com/eduardorojastech/p/DfVVmmcFo0t/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media0.url
},
{
  "id": "eduardo-2",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Meu ChatGPT depois de trabalhar comigo",
  "originalUrl": "https://www.instagram.com/eduardorojastech/p/DfWNCmLvEzr/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media1.url
},
{
  "id": "eduardo-3",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Só muda de vida quem muda de ambiente",
  "originalUrl": "https://www.instagram.com/eduardorojastech/p/DfCb0BEPJbC/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media2.url
},
{
  "id": "eduardo-4",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Apelidos para usar com seus colegas devs",
  "originalUrl": "https://www.instagram.com/eduardorojastech/p/DfNPDfcFg-q/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media3.url
},
{
  "id": "eduardo-5",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Posts",
  "description": "As 10 tecnologias web mais usadas pelos devs",
  "originalUrl": "https://www.instagram.com/eduardorojastech/p/DfPyvJfPGm1/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media4.url
},
{
  "id": "eduardo-6",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Isso não é um chatbot: é um agente de IA",
  "originalUrl": "https://www.instagram.com/eduardorojastech/reel/DfHoSfjP6s3/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": media5.url
},
{
  "id": "asf-1",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "5 vantagens dos pré-moldados",
  "originalUrl": "https://www.instagram.com/asfpremoldados/p/DZUrFQMjT9Y/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media6.url
},
{
  "id": "asf-2",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Personagem 3D apresentando soluções da ASF",
  "originalUrl": "https://www.instagram.com/asfpremoldados/reel/DfaHnL5CQ1w/",
  "aspect": "portrait",
  "ai": true,
  "thumbnail": media7.url
},
{
  "id": "asf-3",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Seu projeto está pronto para sair do papel?",
  "originalUrl": "https://www.instagram.com/asfpremoldados/p/DfSb-dlFMI-/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media8.url
},
{
  "id": "asf-4",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Obras em pré-moldados",
  "originalUrl": "https://www.instagram.com/asfpremoldados/reel/DfAQP5qiYVZ/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": media9.url
},
{
  "id": "asf-5",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Acessibilidade também é construção",
  "originalUrl": "https://www.instagram.com/asfpremoldados/p/DfIGMyilCeG/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media10.url
},
{
  "id": "asf-6",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Soluções em pré-moldados para sua obra",
  "originalUrl": "https://www.instagram.com/asfpremoldados/reel/De2EVCmCKpk/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": media11.url
},
{
  "id": "sitesveloz-1",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Posts",
  "description": "O que você agregou ao seu negócio?",
  "originalUrl": "https://www.instagram.com/sitesveloz/p/DeQfg_usxlt/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media12.url
},
{
  "id": "sitesveloz-2",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Site profissional gera confiança",
  "originalUrl": "https://www.instagram.com/sitesveloz/p/DeHlM7sPZ01/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media13.url
},
{
  "id": "sitesveloz-3",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Link na bio que vira cliente",
  "originalUrl": "https://www.instagram.com/sitesveloz/p/DeKJUO1Pn3B/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media14.url
},
{
  "id": "sitesveloz-4",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Criação digital e desenvolvimento web",
  "originalUrl": "https://www.instagram.com/sitesveloz/reel/DdxNfBevieB/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": media15.url
},
{
  "id": "sitesveloz-5",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Landing page que converte",
  "originalUrl": "https://www.instagram.com/sitesveloz/p/Dd6hpHkuVcT/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media16.url
},
{
  "id": "sitesveloz-6",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Site lento afasta cliente",
  "originalUrl": "https://www.instagram.com/sitesveloz/p/Dd0AEhcsq9K/",
  "aspect": "square",
  "ai": false,
  "thumbnail": media17.url
},
{
  "id": "udi-1",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Book de fotos com IA",
  "originalUrl": "https://www.instagram.com/udiprompts/reel/DffBit-hVhC/",
  "aspect": "portrait",
  "ai": true,
  "thumbnail": media18.url
},
{
  "id": "udi-2",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Redline Stare: prompt para criar imagens",
  "originalUrl": "https://www.instagram.com/udiprompts/p/DfRvlWdFdvW/",
  "aspect": "square",
  "ai": true,
  "thumbnail": media19.url
},
{
  "id": "udi-3",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Cena criativa com inteligência artificial",
  "originalUrl": "https://www.instagram.com/udiprompts/reel/DfXNN7GBbEN/",
  "aspect": "portrait",
  "ai": true,
  "thumbnail": media20.url
},
{
  "id": "udi-4",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Prompts inspirados em personagens",
  "originalUrl": "https://www.instagram.com/udiprompts/p/DfKe6N0FSyl/",
  "aspect": "square",
  "ai": true,
  "thumbnail": media21.url
},
{
  "id": "udi-5",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Criação de imagens com prompts",
  "originalUrl": "https://www.instagram.com/udiprompts/p/DfC-X5aFfqS/",
  "aspect": "square",
  "ai": true,
  "thumbnail": media22.url
},
{
  "id": "udi-6",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Prompts Halloween",
  "originalUrl": "https://www.instagram.com/udiprompts/p/De4PnmqFVPK/",
  "aspect": "square",
  "ai": true,
  "thumbnail": media23.url
},
{
  "id": "dudu-1",
  "clientId": "dudu-tiktok",
  "platform": "TikTok",
  "category": "Reels",
  "description": "Book de fotos com seus ídolos favoritos",
  "originalUrl": "https://www.tiktok.com/@duduprompts/video/7705820201949957397",
  "aspect": "portrait",
  "ai": true,
  "embedUrl": "https://www.tiktok.com/player/v1/7705820201949957397",
  "thumbnail": media24.url
},
{
  "id": "dudu-2",
  "clientId": "dudu-tiktok",
  "platform": "TikTok",
  "category": "Reels",
  "description": "Personagens em movimento com IA",
  "originalUrl": "https://www.tiktok.com/@duduprompts/video/7703995702212365576",
  "aspect": "portrait",
  "ai": true,
  "embedUrl": "https://www.tiktok.com/player/v1/7703995702212365576",
  "thumbnail": media25.url
},
{
  "id": "dudu-3",
  "clientId": "dudu-tiktok",
  "platform": "TikTok",
  "category": "Reels",
  "description": "Imagens criadas com a biblioteca UdiPrompts",
  "originalUrl": "https://www.tiktok.com/@duduprompts/video/7701889907660295444",
  "aspect": "portrait",
  "ai": true,
  "embedUrl": "https://www.tiktok.com/player/v1/7701889907660295444",
  "thumbnail": media26.url
},
{
  "id": "edu-tiktok-1",
  "clientId": "eduardo-tiktok",
  "platform": "TikTok",
  "category": "Reels",
  "description": "Não sabe? Aprenda, corra atrás e resolva",
  "originalUrl": "https://www.tiktok.com/@eduardorojastech/video/7704312708476292370",
  "aspect": "portrait",
  "ai": false,
  "embedUrl": "https://www.tiktok.com/player/v1/7704312708476292370",
  "thumbnail": media27.url
},
{
  "id": "edu-tiktok-2",
  "clientId": "eduardo-tiktok",
  "platform": "TikTok",
  "category": "Reels",
  "description": "O que é uma Skill na IA?",
  "originalUrl": "https://www.tiktok.com/@eduardorojastech/video/7703946778097274130",
  "aspect": "portrait",
  "ai": false,
  "embedUrl": "https://www.tiktok.com/player/v1/7703946778097274130",
  "thumbnail": media28.url
},
{
  "id": "edu-tiktok-3",
  "clientId": "eduardo-tiktok",
  "platform": "TikTok",
  "category": "Reels",
  "description": "Como a IA funciona de verdade?",
  "originalUrl": "https://www.tiktok.com/@eduardorojastech/video/7702917536114953490",
  "aspect": "portrait",
  "ai": false,
  "embedUrl": "https://www.tiktok.com/player/v1/7702917536114953490",
  "thumbnail": media29.url
},
{
  "id": "zk-1",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Reel publicado no Instagram em 25/11/2026",
  "originalUrl": "https://www.instagram.com/reel/DgLK0XnJA8E/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": zk_1.url
},
{
  "id": "zk-2",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 01/12/2026",
  "originalUrl": "https://www.instagram.com/p/DgaWGlZpeIL/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zk_2.url
},
{
  "id": "zk-3",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 27/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgQnTo9ifwe/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zk_3.url
},
{
  "id": "zk-4",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 25/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgLZOU2JuvK/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zk_4.url
},
{
  "id": "zk-5",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 25/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgK1n7EJb0X/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zk_5.url
},
{
  "id": "zk-6",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 20/11/2026",
  "originalUrl": "https://www.instagram.com/p/Df937r1JBxr/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zk_6.url
},
{
  "id": "zk-7",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 24/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgIJ_HPjBg9/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zk_7.url
},
{
  "id": "zk-8",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 23/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgEMsOZMFM3/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zk_8.url
},
{
  "id": "zk-9",
  "clientId": "zuurkenn",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 19/11/2026",
  "originalUrl": "https://www.instagram.com/p/Df65Y6TDKpl/",
  "aspect": "square",
  "ai": false,
  "thumbnail": zk_9.url
},
{
  "id": "edu-1",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 30/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgXxZ5ZFh4o/",
  "aspect": "square",
  "ai": false,
  "thumbnail": edu_1.url
},
{
  "id": "edu-2",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 21/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgBcMaMM2D1/",
  "aspect": "square",
  "ai": false,
  "thumbnail": edu_2.url
},
{
  "id": "edu-3",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 14/11/2026",
  "originalUrl": "https://www.instagram.com/p/DfuZITWv7gx/",
  "aspect": "square",
  "ai": false,
  "thumbnail": edu_3.url
},
{
  "id": "edu-4",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 11/11/2026",
  "originalUrl": "https://www.instagram.com/p/DfmsfzlFkKi/",
  "aspect": "square",
  "ai": false,
  "thumbnail": edu_4.url
},
{
  "id": "edu-5",
  "clientId": "eduardo-instagram",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Reel publicado no Instagram em 12/11/2026",
  "originalUrl": "https://www.instagram.com/reel/DfpAPgvPEaa/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": edu_5.url
},
{
  "id": "asfn-1",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 01/12/2026",
  "originalUrl": "https://www.instagram.com/p/DgaKTfHCj4I/",
  "aspect": "square",
  "ai": false,
  "thumbnail": asfn_1.url
},
{
  "id": "asfn-2",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 30/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgXevHzlub0/",
  "aspect": "square",
  "ai": false,
  "thumbnail": asfn_2.url
},
{
  "id": "asfn-3",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 25/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgLwWNUi8AM/",
  "aspect": "square",
  "ai": false,
  "thumbnail": asfn_3.url
},
{
  "id": "asfn-4",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 23/11/2026",
  "originalUrl": "https://www.instagram.com/p/DgFNZkBCdLk/",
  "aspect": "square",
  "ai": false,
  "thumbnail": asfn_4.url
},
{
  "id": "asfn-5",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 18/11/2026",
  "originalUrl": "https://www.instagram.com/p/Df5Hcv1lJjU/",
  "aspect": "square",
  "ai": false,
  "thumbnail": asfn_5.url
},
{
  "id": "asfn-6",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 07/10/2026",
  "originalUrl": "https://www.instagram.com/p/DeFeWXiiUEh/",
  "aspect": "square",
  "ai": false,
  "thumbnail": asfn_6.url
},
{
  "id": "asfn-7",
  "clientId": "asf",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Reel publicado no Instagram em 19/10/2026",
  "originalUrl": "https://www.instagram.com/reel/DesBDgKCKq1/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": asfn_7.url
},
{
  "id": "svn-1",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 29/09/2026",
  "originalUrl": "https://www.instagram.com/p/Dd0AV-HsspR/",
  "aspect": "square",
  "ai": false,
  "thumbnail": svn_1.url
},
{
  "id": "svn-2",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Reel publicado no Instagram em 22/09/2026",
  "originalUrl": "https://www.instagram.com/reel/DdmAB9-PKRA/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": svn_2.url
},
{
  "id": "svn-3",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 26/09/2026",
  "originalUrl": "https://www.instagram.com/p/DdwjJBumzZY/",
  "aspect": "square",
  "ai": false,
  "thumbnail": svn_3.url
},
{
  "id": "svn-4",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Posts",
  "description": "Post publicado no Instagram em 27/09/2026",
  "originalUrl": "https://www.instagram.com/p/DdzHLbtzFgx/",
  "aspect": "square",
  "ai": false,
  "thumbnail": svn_4.url
},
{
  "id": "svn-5",
  "clientId": "sitesveloz",
  "platform": "Instagram",
  "category": "Reels",
  "description": "Reel publicado no Instagram em 15/09/2026",
  "originalUrl": "https://www.instagram.com/reel/DdVGQfrs9rc/",
  "aspect": "portrait",
  "ai": false,
  "thumbnail": svn_5.url
},
{
  "id": "udin-1",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 20/11/2026",
  "originalUrl": "https://www.instagram.com/p/Df-noEFFmYw/",
  "aspect": "square",
  "ai": false,
  "thumbnail": udin_1.url
},
{
  "id": "udin-2",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 16/11/2026",
  "originalUrl": "https://www.instagram.com/p/Dfzuc1bldmC/",
  "aspect": "square",
  "ai": false,
  "thumbnail": udin_2.url
},
{
  "id": "udin-3",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 14/11/2026",
  "originalUrl": "https://www.instagram.com/p/DfucdBxlZ0b/",
  "aspect": "square",
  "ai": false,
  "thumbnail": udin_3.url
},
{
  "id": "udin-4",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 15/10/2026",
  "originalUrl": "https://www.instagram.com/p/DehyrCYlR5t/",
  "aspect": "square",
  "ai": false,
  "thumbnail": udin_4.url
},
{
  "id": "udin-5",
  "clientId": "udiprompts",
  "platform": "Instagram",
  "category": "Carrosséis",
  "description": "Carrossel publicado no Instagram em 23/10/2026",
  "originalUrl": "https://www.instagram.com/p/De1_FB6FSNH/",
  "aspect": "square",
  "ai": false,
  "thumbnail": udin_5.url
}
];

export type InstagramContentType = "post" | "reel";

export interface InstagramPortfolioItem {
  id: string;
  type: InstagramContentType;
  image: string;
  instagramUrl: string;
  title?: string;
  publishedAt?: string | null;
  fallbackImage?: string;
}

// Canonical Instagram links (/p/ID/ or /reel/ID/) open reliably on web and in the app.
export function canonicalInstagramUrl(url: string) {
  const match = url.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel)\/([\w-]+)/);
  return match ? `https://www.instagram.com/${match[1]}/${match[2]}/` : url;
}

function verifiedPublicationDate(description?: string) {
  const match = description?.match(/em (\d{2})\/(\d{2})\/(\d{4})/);
  return match ? `${match[3]}-${match[2]}-${match[1]}T00:00:00Z` : undefined;
}

// Static posts and carousels share the Posts view; Reels keep their own view.
export function instagramContentFor(clientId: string): InstagramPortfolioItem[] {
  return socialPublications
    .filter((item) => item.clientId === clientId && item.platform === "Instagram" && item.originalUrl && ["Posts", "Carrosséis", "Reels"].includes(item.category))
    .map((item) => ({
      id: item.id,
      type: item.category === "Reels" ? "reel" : "post",
      image: item.thumbnail,
      instagramUrl: canonicalInstagramUrl(item.originalUrl!),
      title: item.description,
      publishedAt: verifiedPublicationDate(item.description),
    }));
}

export const eduardoInstagramContent = instagramContentFor("eduardo-instagram");

export function filterInstagramContent(items: InstagramPortfolioItem[], type: InstagramContentType) {
  return items.filter((item) => item.type === type);
}

export function filterPublications(items: SocialPublication[], category: SocialCategory, clientId?: string) {
  return items.filter((item) => (!clientId || item.clientId === clientId) && (category === "Todos" || item.category === category));
}

export function compatibleEmbedUrl(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return undefined;
    if (parsed.hostname === "www.tiktok.com" && /^\/player\/v1\/\d+\/?$/.test(parsed.pathname)) return parsed.href;
    if (["www.youtube.com", "www.youtube-nocookie.com"].includes(parsed.hostname) && /^\/embed\/[\w-]+$/.test(parsed.pathname)) return parsed.href;
    if (parsed.hostname === "player.vimeo.com" && /^\/video\/\d+$/.test(parsed.pathname)) return parsed.href;
  } catch {
    return undefined;
  }
  return undefined;
}

export function hasPlayableVideo(item: SocialPublication) {
  return Boolean(item.videoUrl || compatibleEmbedUrl(item.embedUrl));
}