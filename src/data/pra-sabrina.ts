import memory01 from "@/assets/pra-sabrina/memory-01.webp.asset.json";
import memory02 from "@/assets/pra-sabrina/memory-02.webp.asset.json";
import memory03 from "@/assets/pra-sabrina/memory-03.webp.asset.json";
import memory04 from "@/assets/pra-sabrina/memory-04.webp.asset.json";
import memory05 from "@/assets/pra-sabrina/memory-05.webp.asset.json";
import memory06 from "@/assets/pra-sabrina/memory-06.webp.asset.json";
import memory07 from "@/assets/pra-sabrina/memory-07.webp.asset.json";
import memory08 from "@/assets/pra-sabrina/memory-08.webp.asset.json";
import memory09 from "@/assets/pra-sabrina/memory-09.webp.asset.json";
import memory10 from "@/assets/pra-sabrina/memory-10.webp.asset.json";
import memory11 from "@/assets/pra-sabrina/memory-11.webp.asset.json";
import memory12 from "@/assets/pra-sabrina/memory-12.webp.asset.json";
import memory13 from "@/assets/pra-sabrina/memory-13.webp.asset.json";
import memory14 from "@/assets/pra-sabrina/memory-14.webp.asset.json";
import memory15 from "@/assets/pra-sabrina/memory-15.webp.asset.json";
import memory16 from "@/assets/pra-sabrina/memory-16.webp.asset.json";
import memory17 from "@/assets/pra-sabrina/memory-17.webp.asset.json";
import memory18 from "@/assets/pra-sabrina/memory-18.webp.asset.json";
import memory19 from "@/assets/pra-sabrina/memory-19.webp.asset.json";
import memory20 from "@/assets/pra-sabrina/memory-20.webp.asset.json";
import memory21 from "@/assets/pra-sabrina/memory-21.webp.asset.json";
import memory22 from "@/assets/pra-sabrina/memory-22.webp.asset.json";
import memory23 from "@/assets/pra-sabrina/memory-23.webp.asset.json";
import memory24 from "@/assets/pra-sabrina/memory-24.webp.asset.json";
import memory25 from "@/assets/pra-sabrina/memory-25.webp.asset.json";
import memory26 from "@/assets/pra-sabrina/memory-26.webp.asset.json";
import memory27 from "@/assets/pra-sabrina/memory-27.webp.asset.json";
import memory28 from "@/assets/pra-sabrina/memory-28.webp.asset.json";
import memory29 from "@/assets/pra-sabrina/memory-29.webp.asset.json";
import memory30 from "@/assets/pra-sabrina/memory-30.webp.asset.json";
import memory31 from "@/assets/pra-sabrina/memory-31.webp.asset.json";
import memory32 from "@/assets/pra-sabrina/memory-32.webp.asset.json";
import memory33 from "@/assets/pra-sabrina/memory-33.webp.asset.json";
import memory34 from "@/assets/pra-sabrina/memory-34.webp.asset.json";
import memory35 from "@/assets/pra-sabrina/memory-35.webp.asset.json";
import memory36 from "@/assets/pra-sabrina/memory-36.webp.asset.json";
import memory37 from "@/assets/pra-sabrina/memory-37.webp.asset.json";
import memory38 from "@/assets/pra-sabrina/memory-38.webp.asset.json";
import memory39 from "@/assets/pra-sabrina/memory-39.webp.asset.json";
import memory40 from "@/assets/pra-sabrina/memory-40.webp.asset.json";
import memory41 from "@/assets/pra-sabrina/memory-41.webp.asset.json";
import memory42 from "@/assets/pra-sabrina/memory-42.webp.asset.json";
import memory43 from "@/assets/pra-sabrina/memory-43.webp.asset.json";
import memory44 from "@/assets/pra-sabrina/memory-44.webp.asset.json";
import memory45 from "@/assets/pra-sabrina/memory-45.webp.asset.json";
import memoryVideo from "@/assets/pra-sabrina/nosso-momento.mp4.asset.json";
import memoryVideoPoster from "@/assets/pra-sabrina/nosso-momento-capa.jpg.asset.json";
import soundtrack from "@/assets/pra-sabrina/river-flows-in-you.mp3.asset.json";
import { socialAssetUrl } from "@/lib/social-media-assets";

export interface MemoryPhoto {
  id: string;
  image: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

const source = [
  [memory01, 1080, 1920, "Um sorvete e uma tarde sem pressa."],
  [memory02, 1080, 1920, "A rotina também guardava os nossos momentos."],
  [memory03, 1081, 1920, "A companhia que fazia qualquer lugar parecer casa."],
  [memory04, 1440, 1920, "O seu sorriso entre as nossas pequenas alegrias."],
  [memory05, 887, 1920, "Uma pausa, uma flor e um momento para lembrar."],
  [memory06, 886, 1920, "Um beijo guardado em fotografia."],
  [memory07, 887, 1920, "Mais um dia comum que virou lembrança."],
  [memory08, 887, 1920, "A leveza de um descanso compartilhado."],
  [memory09, 1600, 739, "Um passeio que ficou na memória."],
  [memory10, 887, 1920, "O seu jeito de deixar cada momento mais bonito."],
  [memory11, 887, 1920, "Uma sobremesa e o seu sorriso."],
  [memory12, 886, 1920, "Noites simples, companhia especial."],
  [memory13, 886, 1920, "Juntos, em mais uma lembrança."],
  [memory14, 887, 1920, "Uma refeição e uma conversa sem pressa."],
  [memory15, 900, 1600, "O seu jeitinho de dizer o quanto se importa."],
  [memory16, 900, 1600, "Uma flor combinando com o seu sorriso."],
  [memory17, 1600, 739, "Momentos com pessoas que fazem parte da história."],
  [memory18, 960, 1280, "Nossa primeira viagem a Sampa foi inesquecível."],
  [memory19, 900, 1600, "Uma fotografia, um instante sincero."],
  [memory20, 598, 1296, "Um beijo que disse muito."],
  [memory21, 900, 1600, "A serenidade de quem estava presente."],
  [memory22, 1600, 720, "A mesa cheia e a vida acontecendo."],
  [memory23, 1080, 1920, "Um dia ao ar livre, lado a lado."],
  [memory24, 1080, 1920, "O nosso jeito de estar juntos."],
  [memory25, 1080, 1920, "Um pequeno mimo e um grande sorriso."],
  [memory26, 1200, 1600, "Mais um capítulo da nossa rotina."],
  [memory27, 1280, 720, "Pessoas queridas, lembranças compartilhadas."],
  [memory28, 1200, 1600, "De pertinho, como eu gostava de estar."],
  [memory29, 1440, 1920, "Um brinde à vida que a gente dividia."],
  [memory30, 1440, 1920, "Um encontro, dois sorrisos."],
  [memory31, 1440, 1920, "Café, sobremesa e companhia."],
  [memory32, 1440, 1920, "Mais um doce para lembrar daquele dia."],
  [memory33, 1081, 1920, "O aconchego de uma manhã qualquer."],
  [memory34, 1440, 1920, "O seu carinho transbordando."],
  [memory35, 1440, 1920, "Um abraço cheio de ternura."],
  [memory36, 886, 1920, "Uma noite simples, uma foto nossa."],
  [memory37, 1080, 1920, "Flores para um sorriso que eu tanto gosto."],
  [memory38, 1440, 1920, "O seu cuidado em cada gesto."],
  [memory39, 1080, 1920, "A nossa parceria também na rotina."],
  [memory40, 886, 1920, "Um momento descontraído a dois."],
  [memory41, 1080, 1920, "O seu olhar, o seu estilo, a sua presença."],
  [memory42, 1080, 1920, "Mais uma refeição que virou memória."],
  [memory43, 1080, 1920, "Lado a lado nos compromissos do dia a dia."],
  [memory44, 1066, 1600, "Uma colagem de momentos que ficaram."],
  [memory45, 887, 1920, "Uma pausa ao ar livre."],
] as const;

export const memories: MemoryPhoto[] = source.map(([asset, width, height, caption], index) => ({
  id: `memoria-${String(index + 1).padStart(2, "0")}`,
  image: socialAssetUrl(asset.url),
  alt: caption,
  caption,
  width,
  height,
}));

export const memoryById = (id: string) => {
  const memory = memories.find((item) => item.id === id);
  if (!memory) throw new Error(`Fotografia não cadastrada: ${id}`);
  return memory;
};

export const heroMemory = memoryById("memoria-29");
export const finalMemory = memoryById("memoria-18");
export const coupleVideo = {
  url: socialAssetUrl(memoryVideo.url),
  poster: socialAssetUrl(memoryVideoPoster.url),
};

// Arquivo fornecido por Eduardo; a reprodução começa apenas após interação explícita.
export const soundtrackUrl = socialAssetUrl(soundtrack.url);

export const smallThings = [
  "Acordar e encontrar você.",
  "Olhar para o lado e saber que você estava ali.",
  "Ir ao mercado comprar pão.",
  "Compartilhar o café da manhã.",
  "Conversar sobre coisas simples.",
  "Rir juntos.",
  "Ter sua companhia dentro de casa.",
  "Compartilhar a rotina.",
  "Ter alguém com quem dividir os pequenos acontecimentos do dia.",
];

export const chapters = [
  { id: "nossa-historia", number: "01", label: "Nossa história" },
  { id: "pequenas-coisas", number: "02", label: "As pequenas coisas" },
  { id: "reconhecer", number: "03", label: "Eu precisava reconhecer" },
  { id: "fazer-diferente", number: "04", label: "Fazer diferente" },
  { id: "conhecer-novamente", number: "05", label: "Conhecer você novamente" },
  { id: "um-nos", number: "06", label: "Se ainda existir um nós" },
];
