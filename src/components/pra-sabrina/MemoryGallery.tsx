import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import type { MemoryPhoto } from "@/data/pra-sabrina";

interface MemoryGalleryProps {
  photos: MemoryPhoto[];
  onOpen: (index: number) => void;
}

const MemoryGallery = ({ photos, onOpen }: MemoryGalleryProps) => {
  const [carouselRef, embla] = useEmblaCarousel({ align: "center", loop: false });
  const [selected, setSelected] = useState(0);
  const featured = photos.slice(12, 24);

  const updateSelected = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    updateSelected();
    embla.on("select", updateSelected);
    return () => { embla.off("select", updateSelected); };
  }, [embla, updateSelected]);

  return (
    <div className="space-y-16">
      <div>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="love-kicker">Álbum em movimento</p>
            <h3 className="love-display text-2xl text-love-wine md:text-3xl">Pequenos instantes, grandes lembranças.</h3>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button type="button" className="love-icon-button" onClick={() => embla?.scrollPrev()} disabled={selected === 0} aria-label="Foto anterior no carrossel">
              <ArrowLeft size={17} />
            </button>
            <button type="button" className="love-icon-button" onClick={() => embla?.scrollNext()} disabled={selected === featured.length - 1} aria-label="Próxima foto no carrossel">
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
        <div className="overflow-hidden" ref={carouselRef} role="region" aria-roledescription="carrossel" aria-label="Álbum de fotografias">
          <div className="flex touch-pan-y">
            {featured.map((photo, index) => {
              const originalIndex = photos.findIndex((item) => item.id === photo.id);
              return (
                <div className="min-w-0 flex-[0_0_82%] px-2 sm:flex-[0_0_55%] lg:flex-[0_0_38%]" key={photo.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} de ${featured.length}`}>
                  <button type="button" className="love-photo-frame block w-full cursor-zoom-in text-left" onClick={() => onOpen(originalIndex)} aria-label={`Ampliar fotografia: ${photo.caption}`}>
                    <div className="h-[48vh] max-h-[34rem] min-h-[22rem] overflow-hidden bg-love-cream">
                      <img className="h-full w-full object-cover" src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                    </div>
                    <p className="love-photo-caption">{photo.caption}</p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="h-px flex-1 bg-love-wine/20">
            <div className="h-px bg-love-wine transition-[width] duration-300" style={{ width: `${((selected + 1) / featured.length) * 100}%` }} />
          </div>
          <span className="text-xs tracking-widest text-love-wine">{String(selected + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}</span>
        </div>
      </div>

      <div>
        <div className="mb-7 flex items-center gap-3 text-love-wine">
          <Expand size={17} aria-hidden="true" />
          <p className="text-xs uppercase tracking-[0.16em]">Todas as 45 lembranças · toque para ampliar</p>
        </div>
        <div className="love-gallery">
          {photos.map((photo, index) => (
            <button key={photo.id} type="button" className="love-gallery-item" onClick={() => onOpen(index)} aria-label={`Ampliar fotografia ${index + 1} de ${photos.length}: ${photo.caption}`}>
              <img src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MemoryGallery;
