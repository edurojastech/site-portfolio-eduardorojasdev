import { ArrowDown, ArrowRight, Ear, Heart, MessageCircleMore, MessagesSquare, Play } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import MemoryGallery from "@/components/pra-sabrina/MemoryGallery";
import MemoryLightbox from "@/components/pra-sabrina/MemoryLightbox";
import MusicPlayer from "@/components/pra-sabrina/MusicPlayer";
import Reveal from "@/components/pra-sabrina/Reveal";
import {
  chapters,
  coupleVideo,
  finalMemory,
  heroMemory,
  memories,
  memoryById,
  smallThings,
  soundtrackUrl,
} from "@/data/pra-sabrina";
import "./pra-sabrina.css";

const PraSabrina = () => {
  const pageRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [playSignal, setPlaySignal] = useState(0);
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({ target: pageRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroProgress, [0, 0.15], [0, reduceMotion ? 0 : 70]);

  useEffect(() => {
    const elements = chapters.map((chapter) => document.getElementById(chapter.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveChapter(visible.target.id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0, 0.1, 0.4] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const startExperience = () => {
    setPlaySignal((value) => value + 1);
    document.getElementById("nossa-historia")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  const openPhoto = (id: string) => {
    const index = memories.findIndex((photo) => photo.id === id);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <main ref={pageRef} className="love-experience">
      <motion.div className="love-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <nav className="love-chapters" aria-label="Capítulos da dedicatória">
        {chapters.map((chapter) => (
          <a key={chapter.id} href={`#${chapter.id}`} className="love-chapter-link" aria-current={activeChapter === chapter.id ? "true" : undefined} aria-label={`Capítulo ${chapter.number}: ${chapter.label}`}>
            <span>{chapter.label}</span><span className="love-chapter-dot" aria-hidden="true" />
          </a>
        ))}
      </nav>

      <section className="love-hero" aria-labelledby="love-hero-title">
        <motion.div className="love-hero-media" style={{ y: heroY }}>
          <img src={heroMemory.image} alt="Eduardo e Sabrina sorrindo juntos em um restaurante" width={heroMemory.width} height={heroMemory.height} fetchPriority="high" decoding="async" />
        </motion.div>
        <div className="love-container love-hero-content">
          <p className="mb-5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-love-cream/75">Uma dedicatória para Sabrina</p>
          <h1 id="love-hero-title" className="love-display love-hero-title font-normal">Se ainda existir <em className="font-normal">um nós...</em></h1>
          <p className="love-hero-subtitle">Existe uma história que guardo com carinho. Existem coisas que gostaria de ter dito de outra maneira. E existe um sentimento que ainda merece ser expresso.</p>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <button type="button" className="love-button" onClick={startExperience}>
              <Play size={15} fill="currentColor" aria-hidden="true" /> Reviver nossa história <ArrowDown size={15} aria-hidden="true" />
            </button>
            <span className="font-love-display text-sm italic text-love-cream/75">Para Sabrina. De Eduardo.</span>
          </div>
        </div>
      </section>

      <section id="nossa-historia" className="love-section scroll-mt-6" aria-labelledby="historia-title">
        <div className="love-container">
          <Reveal className="mb-16 max-w-3xl">
            <p className="love-kicker">Capítulo 01 · Nossa história</p>
            <h2 id="historia-title" className="love-title text-love-wine">Às vezes, são os momentos mais simples que se tornam <em>inesquecíveis.</em></h2>
            <p className="love-copy mt-7 max-w-2xl">Às vezes, são justamente os momentos mais simples que acabam se tornando as lembranças mais especiais.</p>
          </Reveal>

          <div className="love-editorial-grid mb-20">
            <Reveal>
              <div className="love-feature-stack">
                {["memoria-03", "memoria-13", "memoria-23"].map((id) => {
                  const photo = memoryById(id);
                  return (
                    <button key={id} type="button" className="love-feature-photo love-photo-frame cursor-zoom-in" onClick={() => openPhoto(id)} aria-label={`Ampliar fotografia: ${photo.caption}`}>
                      <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                      <p className="love-photo-caption">{photo.caption}</p>
                    </button>
                  );
                })}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="md:pl-8">
                <Heart className="mb-6 text-love-wine" size={28} strokeWidth={1.2} aria-hidden="true" />
                <h3 className="love-display text-3xl leading-tight text-love-wine md:text-4xl">O que vivemos existe nas fotografias. O que senti existe em cada uma delas.</h3>
                <p className="love-copy mt-6">Não são apenas imagens. São pedaços de dias que fizeram sentido, sorrisos que eu conhecia de perto e uma companhia que transformava o comum em especial.</p>
              </div>
            </Reveal>
          </div>

          <Reveal className="mb-20 grid items-center gap-8 border-y border-love-wine/20 py-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
            <video className="love-video" controls playsInline preload="none" poster={coupleVideo.poster} aria-label="Um vídeo de Eduardo e Sabrina juntos">
              <source src={coupleVideo.url} type="video/mp4" />
              Seu navegador não consegue reproduzir este vídeo.
            </video>
            <div>
              <p className="love-kicker">Um instante em movimento</p>
              <h3 className="love-display text-3xl leading-tight text-love-wine md:text-4xl">Algumas lembranças têm voz, gesto e movimento.</h3>
              <p className="love-copy mt-5">Um pequeno vídeo real, preservado como foi enviado. Toque no play quando quiser reviver esse momento.</p>
            </div>
          </Reveal>

          <MemoryGallery photos={memories} onOpen={setLightboxIndex} />
        </div>
      </section>

      <section id="pequenas-coisas" className="love-section scroll-mt-6 bg-love-cream" aria-labelledby="pequenas-title">
        <div className="love-container grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="love-kicker">Capítulo 02 · As pequenas coisas</p>
            <h2 id="pequenas-title" className="love-title text-love-wine">É das pequenas coisas que eu mais <em>sinto falta.</em></h2>
            <div className="love-small-things mt-10">
              {smallThings.map((thing, index) => (
                <div className="love-small-thing" key={thing}><span>{String(index + 1).padStart(2, "0")}</span>{thing}</div>
              ))}
            </div>
          </Reveal>
          <div className="lg:sticky lg:top-16">
            <Reveal>
              <button type="button" className="love-photo-frame mb-10 block w-full cursor-zoom-in" onClick={() => openPhoto("memoria-33")} aria-label="Ampliar fotografia de uma manhã de Eduardo e Sabrina">
                <img src={memoryById("memoria-33").image} alt={memoryById("memoria-33").alt} width={1081} height={1920} loading="lazy" decoding="async" />
                <p className="love-photo-caption">O aconchego de uma manhã qualquer.</p>
              </button>
            </Reveal>
            <Reveal>
              <p className="love-copy">Hoje percebo que muitas das coisas que pareciam simples eram justamente as que davam sentido aos meus dias.</p>
              <p className="love-copy">Não era sobre grandes acontecimentos.</p>
              <p className="love-copy">Era sobre acordar e encontrar você, compartilhar um café, comprar pão, conversar sobre qualquer coisa e simplesmente ter sua companhia.</p>
              <p className="love-copy">São essas pequenas coisas que hoje percebo o quanto significavam para mim.</p>
              <p className="love-copy">Às vezes, a gente só compreende a dimensão de determinados momentos quando eles deixam de fazer parte da nossa rotina.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="reconhecer" className="love-section scroll-mt-6 bg-love-rose/35" aria-labelledby="reconhecer-title">
        <div className="love-narrow">
          <Reveal className="mb-10 text-center">
            <p className="love-kicker justify-center before:hidden">Capítulo 03 · Eu precisava reconhecer</p>
            <h2 id="reconhecer-title" className="love-title text-love-wine">Existem coisas que eu precisava <em>reconhecer.</em></h2>
          </Reveal>
          <Reveal>
            <article className="love-paper love-letter">
              <p className="love-letter-copy">Sabrina, existe algo que hoje consigo reconhecer com muito mais clareza.</p>
              <p className="love-letter-copy">Em muitos momentos, eu quis fazer justiça com as minhas próprias mãos. Quando me sentia machucado, em vez de tentar compreender, conversar e encontrar uma solução, acabava querendo revidar.</p>
              <p className="love-letter-copy">Fui vingativo em situações nas quais deveria ter sido compreensivo. Transformei sentimentos em palavras que machucavam e, muitas vezes, minha maneira de reagir acabou causando ainda mais distância entre nós.</p>
              <p className="love-letter-copy">Hoje entendo que amar alguém não significa ter o direito de devolver uma dor com outra dor.</p>
              <blockquote className="love-quote">“Eu não deveria ter tratado nossas dificuldades como uma disputa na qual alguém precisava sair vencedor.<br /><br />Eu deveria ter cuidado melhor de nós.”</blockquote>
              <p className="love-letter-copy">Não estou escrevendo isso para apagar o que aconteceu ou pedir que você esqueça. Estou escrevendo porque finalmente consigo olhar para minhas atitudes e reconhecer que precisava mudar.</p>
              <p className="love-letter-copy">E essa mudança não pode existir apenas porque sinto sua falta. Precisa existir porque é a maneira certa de tratar alguém que amo.</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section id="fazer-diferente" className="love-section scroll-mt-6" aria-labelledby="diferente-title">
        <div className="love-container">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <p className="love-kicker justify-center before:hidden">Capítulo 04 · O que eu gostaria de fazer diferente</p>
            <h2 id="diferente-title" className="love-title text-love-wine">Não quero apenas dizer que vou mudar. Quero aprender a <em>fazer diferente.</em></h2>
          </Reveal>
          <div className="love-intentions">
            {[
              { icon: Ear, title: "Aprender a ouvir", text: "Ouvir para compreender, não apenas esperar minha vez de responder. Entender que uma conversa não precisa terminar em uma disputa." },
              { icon: MessageCircleMore, title: "Cuidar das palavras", text: "Entender que a maneira como conversamos também é uma forma de demonstrar amor e respeito. Algumas palavras deixam marcas que não deveriam existir." },
              { icon: MessagesSquare, title: "Construir, não disputar", text: "Aprender a lidar com nossas diferenças sem vingança, sem tentar machucar e sem transformar tudo em uma batalha." },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="love-intention">
                <div className="love-intention-icon"><item.icon size={23} strokeWidth={1.35} aria-hidden="true" /></div>
                <h3>{item.title}</h3>
                <p className="love-copy text-base">{item.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-12 max-w-2xl text-center">
            <p className="love-copy">Não quero que minhas mudanças sejam apenas palavras bonitas em uma página.</p>
            <p className="love-copy">Quero que sejam percebidas nas minhas atitudes, na maneira de conversar, de ouvir, de respeitar e de lidar com os momentos difíceis.</p>
          </Reveal>
        </div>
      </section>

      <section id="conhecer-novamente" className="love-section scroll-mt-6 bg-love-rose/30" aria-labelledby="novamente-title">
        <div className="love-narrow">
          <Reveal>
            <p className="love-kicker">Capítulo 05 · Eu gostaria de conhecer você novamente</p>
            <h2 id="novamente-title" className="love-title text-love-wine">E se a gente pudesse <em>começar novamente?</em></h2>
            <p className="love-copy mt-8">Não quero fingir que nada aconteceu.</p>
            <p className="love-copy">Não quero voltar simplesmente para repetir os mesmos comportamentos e cometer os mesmos erros.</p>
            <p className="love-copy">Quero conhecer você novamente.</p>
          </Reveal>
          <Reveal className="love-photo-sequence">
            {["memoria-18", "memoria-28", "memoria-30"].map((id) => {
              const photo = memoryById(id);
              return <button key={id} type="button" onClick={() => openPhoto(id)} aria-label={`Ampliar fotografia: ${photo.caption}`}><img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" /></button>;
            })}
          </Reveal>
          <Reveal>
            <p className="love-copy">Quero voltar a conversar, saber como foi seu dia, descobrir o que você tem vivido, compartilhar minhas coisas e ouvir as suas.</p>
            <p className="love-copy">Quero que a gente possa se aproximar novamente, sem pressa, sem cobranças e sem precisar fingir que todas as feridas desapareceram.</p>
            <p className="love-copy">Talvez a gente precise aprender novamente a conversar, a se entender e a respeitar nossos momentos.</p>
            <p className="love-copy">Não precisamos fingir que somos duas pessoas que nunca se conheceram.</p>
            <p className="love-copy">Mas gostaria de olhar para você novamente com a disposição de descobrir quem somos hoje, o que aprendemos e o que ainda podemos construir.</p>
            <p className="love-copy">Eu não espero que tudo volte a ser como antes.</p>
            <p className="love-copy">Eu gostaria que pudéssemos construir algo ainda melhor do que aquilo que um dia tivemos.</p>
          </Reveal>
        </div>
      </section>

      <section id="um-nos" className="love-final scroll-mt-6" aria-labelledby="final-title">
        <div className="love-final-media">
          <img src={finalMemory.image} alt="Eduardo e Sabrina sorrindo juntos à noite" width={finalMemory.width} height={finalMemory.height} loading="lazy" decoding="async" />
        </div>
        <div className="love-container">
          <Reveal className="love-final-card">
            <p className="mb-5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-love-cream/70">Capítulo final</p>
            <h2 id="final-title" className="love-title text-love-cream">Se ainda existir <em>um nós...</em></h2>
            <p className="love-copy mt-8">Eu gostaria de ter a oportunidade de reconstruir nossa história.</p>
            <p className="love-copy">Não para apagar o passado, mas para aprender com ele.</p>
            <p className="love-copy">Não para fingir que nada aconteceu, mas para fazer diferente daqui para frente.</p>
            <p className="love-copy">Se ainda existir em você alguma vontade de conversar, de compartilhar um pouco da vida e de descobrir se podemos construir algo novamente, eu gostaria muito dessa oportunidade.</p>
            <p className="love-copy">Não espero uma resposta imediata. Não quero que você se sinta pressionada.</p>
            <p className="love-copy">Só precisava que você soubesse que meu sentimento continua aqui.</p>
            <p className="love-copy">Eu ainda guardo com muito carinho tudo aquilo que vivemos e gostaria de ter a oportunidade de construir novas lembranças com você.</p>
            <p className="love-signature">Com amor e carinho,<br />Eduardo <Heart className="ml-1 inline" size={19} fill="currentColor" aria-label="coração" /></p>
            <p className="love-closing">Obrigado por fazer parte de tantas lembranças bonitas da minha vida.</p>
          </Reveal>
        </div>
      </section>

      <MusicPlayer src={soundtrackUrl} playSignal={playSignal} />
      <MemoryLightbox photos={memories} index={lightboxIndex} onChange={setLightboxIndex} />
    </main>
  );
};

export default PraSabrina;
