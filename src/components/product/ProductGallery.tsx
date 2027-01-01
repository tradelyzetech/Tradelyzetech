"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { MediaImage } from "@/components/media/MediaImage";
import { MediaVideo } from "@/components/media/MediaVideo";

interface ProductGalleryProps {
  name: string;
  category: string;
  images: string[];
  videoUrl?: string | null;
}

export function ProductGallery({
  name,
  category,
  images,
  videoUrl,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const items: Array<{ type: "image" | "video"; url: string }> = [
    ...images.map((url) => ({ type: "image" as const, url })),
    ...(videoUrl ? [{ type: "video" as const, url: videoUrl }] : []),
  ];

  const active = items[activeIndex] || null;
  const hasMultiple = items.length > 1;

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-border-pearl bg-pearl">
        {active?.type === "video" ? (
          <MediaVideo
            src={active.url}
            className="h-full w-full object-cover"
            controls
            autoPlay
            muted
            loop
          />
        ) : (
          <MediaImage
            src={active?.url || null}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            transformWidth={1080}
            fallbackLabel={category}
            className="object-cover"
          />
        )}

        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous media"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center bg-pure-white/90 text-ink hover:bg-plum-noir hover:text-pure-white transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next media"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center bg-pure-white/90 text-ink hover:bg-plum-noir hover:text-pure-white transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        ) : null}

        {active?.type === "image" ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Zoom image"
            className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-pure-white/90 text-ink hover:bg-plum-noir hover:text-pure-white transition-colors"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {hasMultiple ? (
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {items.map((item, idx) => (
            <button
              key={`${item.type}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View media ${idx + 1}`}
              className={`relative h-20 w-16 shrink-0 overflow-hidden border transition-colors ${
                idx === activeIndex
                  ? "border-plum-noir"
                  : "border-border-pearl opacity-70 hover:opacity-100"
              }`}
            >
              {item.type === "video" ? (
                <span className="flex h-full w-full items-center justify-center bg-plum-noir text-[10px] font-medium uppercase tracking-[0.14em] text-pure-white">
                  Video
                </span>
              ) : (
                <MediaImage
                  src={item.url}
                  alt={`${name} view ${idx + 1}`}
                  fill
                  sizes="64px"
                  transformWidth={180}
                  className="object-cover"
                />
              )}
            </button>
          ))}
        </div>
      ) : null}

      {lightboxOpen && active?.type === "image" ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name} zoom preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-velvet-noir/92 p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom preview"
            className="absolute right-6 top-6 p-2 text-pure-white/80 hover:text-pure-white"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <MediaImage
              src={active.url}
              alt={name}
              fill
              zoom
              sizes="90vw"
              transformWidth={1600}
              className="object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
