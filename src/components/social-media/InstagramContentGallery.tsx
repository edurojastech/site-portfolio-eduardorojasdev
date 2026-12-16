import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  filterInstagramContent,
  type InstagramContentType,
  type InstagramPortfolioItem,
} from "@/data/social-media";
import { socialAssetUrl } from "@/lib/social-media-assets";

interface InstagramContentGalleryProps {
  items: InstagramPortfolioItem[];
  label?: string;
  profileUrl?: string;
}

// Two rows on desktop (3 columns); the rest lives on Instagram via "Ver mais".
export const GALLERY_LIMIT = 6;

export default function InstagramContentGallery({ items, label = "Eduardo Rojas Tech", profileUrl }: InstagramContentGalleryProps) {
  const [type, setType] = useState<InstagramContentType>("post");
  const reduceMotion = useReducedMotion();
  const visibleItems = filterInstagramContent(items, type).slice(0, GALLERY_LIMIT);
  const isReel = type === "reel";

  return (
    <div>
      <ToggleGroup
        type="single"
        value={type}
        onValueChange={(value) => {
          if (value === "post" || value === "reel") setType(value);
        }}
        className="mb-6 inline-flex w-fit justify-start gap-1 rounded-lg border border-border bg-secondary/60 p-1"
        aria-label={`Alternar entre Posts e Reels de ${label}`}
      >
        <ToggleGroupItem
          value="post"
          className="h-9 rounded-md px-5 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          aria-label="Posts"
        >
          Posts
        </ToggleGroupItem>
        <ToggleGroupItem
          value="reel"
          className="h-9 rounded-md px-5 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          aria-label="Reels"
        >
          Reels
        </ToggleGroupItem>
      </ToggleGroup>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={type}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          {visibleItems.map((item) => (
            <a
              key={item.id}
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir ${isReel ? "reel" : "post"} no Instagram: ${item.title || item.id}`}
              className="group relative block overflow-hidden rounded-lg border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className={`relative w-full overflow-hidden ${isReel ? "aspect-[9/16]" : "aspect-[4/5]"}`}>
                <img
                  src={socialAssetUrl(item.image)}
                  alt={item.title || `${isReel ? "Reel" : "Post"} de Eduardo Rojas Tech`}
                  width={1080}
                  height={isReel ? 1920 : 1350}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  onError={(event) => {
                    if (!item.fallbackImage) return;
                    const fallback = new URL(socialAssetUrl(item.fallbackImage), window.location.href).href;
                    if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback;
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-background/0 transition-colors duration-300 group-hover:bg-background/25 group-focus-visible:bg-background/25"
                />
                {isReel && (
                  <span className="absolute right-3 top-3 rounded-full border border-border bg-background/90 p-2 text-primary" aria-hidden="true">
                    <Play size={17} fill="currentColor" />
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between gap-2 bg-gradient-to-t from-background/95 to-transparent px-3 pb-3 pt-10 text-xs font-medium text-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  Abrir no Instagram
                  <ArrowUpRight size={16} className="shrink-0 text-primary" />
                </span>
              </div>
            </a>
          ))}
        </motion.div>
      </AnimatePresence>

      {profileUrl && (
        <div className="mt-6 flex justify-center">
          <a
            href={isReel ? `${profileUrl}reels/` : profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-primary/60 px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Ver mais no Instagram
            <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </div>
  );
}
