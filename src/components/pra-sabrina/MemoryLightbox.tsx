import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import type { MemoryPhoto } from "@/data/pra-sabrina";

interface MemoryLightboxProps {
  photos: MemoryPhoto[];
  index: number | null;
  onChange: (index: number | null) => void;
}

const MemoryLightbox = ({ photos, index, onChange }: MemoryLightboxProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;
  const photo = index === null ? null : photos[index];

  const previous = useCallback(() => {
    if (index === null) return;
    onChange((index - 1 + photos.length) % photos.length);
  }, [index, onChange, photos.length]);

  const next = useCallback(() => {
    if (index === null) return;
    onChange((index + 1) % photos.length);
  }, [index, onChange, photos.length]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChange(null);
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, next, onChange, previous]);

  if (!photo || index === null) return null;

  return (
    <div className="love-lightbox" role="dialog" aria-modal="true" aria-label={`Fotografia ampliada ${index + 1} de ${photos.length}`} onClick={() => onChange(null)}>
      <button ref={closeRef} type="button" className="love-lightbox-close" aria-label="Fechar fotografia" onClick={() => onChange(null)}>
        <X size={20} />
      </button>
      <figure className="flex max-h-full flex-col items-center" onClick={(event) => event.stopPropagation()}>
        <img className="love-lightbox-image" src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} />
        <figcaption className="mt-4 max-w-xl text-center font-love-display text-sm italic leading-relaxed text-love-cream">
          {photo.caption} <span className="ml-2 not-italic opacity-60">{index + 1} / {photos.length}</span>
        </figcaption>
      </figure>
      <button type="button" className="love-lightbox-prev" aria-label="Fotografia anterior" onClick={(event) => { event.stopPropagation(); previous(); }}>
        <ChevronLeft size={22} />
      </button>
      <button type="button" className="love-lightbox-next" aria-label="Próxima fotografia" onClick={(event) => { event.stopPropagation(); next(); }}>
        <ChevronRight size={22} />
      </button>
    </div>
  );
};

export default MemoryLightbox;
