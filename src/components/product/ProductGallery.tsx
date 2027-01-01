"use client";

import { useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { MediaImage } from "@/components/media/MediaImage";
import { MediaVideo } from "@/components/media/MediaVideo";

interface ProductGalleryProps {
  name: string;
  category: string;
  images: string[];
  videoUrl?: string | null;
  discountPercent?: number;
}

export function ProductGallery({
  name,
  category,
  images,
  videoUrl,
  discountPercent = 0,
}: ProductGalleryProps) {
  const mediaItems = [
    ...images
      .filter((img) => Boolean(img && img.trim()))
      .map((url) => ({ type: "image" as const, url })),
    ...(videoUrl ? [{ type: "video" as const, url: videoUrl }] : []),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const safeIndex =
    mediaItems.length > 0 ? Math.min(activeIndex, mediaItems.length - 1) : 0;
  const currentMedia = mediaItems[safeIndex] || null;

  const handlePrev = () => {
    if (mediaItems.length <= 1) return;
    setActiveIndex((prev) => (prev === 0 ? mediaItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (mediaItems.length <= 1) return;
    setActiveIndex((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;
    if (distance > 50 && safeIndex < mediaItems.length - 1) {
      setActiveIndex(safeIndex + 1);
    }
    if (distance < -50 && safeIndex > 0) {
      setActiveIndex(safeIndex - 1);
    }
  };

  return (
    <>
      <div className="flex flex-col-reverse sm:flex-row gap-3.5 xl:gap-4 items-stretch">
        {/* Vertical Thumbnail Rail */}
        {mediaItems.length > 1 && (
          <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto no-scrollbar sm:w-20 xl:w-24 sm:max-h-[580px] shrink-0">
            {mediaItems.map((item, idx) => {
              const isActive = safeIndex === idx;
              return (
                <button
                  key={`${item.url}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View gallery item ${idx + 1}`}
                  className={`w-16 h-16 sm:w-full sm:h-20 xl:h-24 shrink-0 relative overflow-hidden bg-pearl transition-all duration-200 ${
                    isActive
                      ? "border-2 border-plum-noir shadow-sm opacity-100"
                      : "border border-border-pearl hover:border-plum-noir/60 opacity-75 hover:opacity-100"
                  }`}
                >
                  {item.type === "video" ? (
                    <div className="w-full h-full relative">
                      <video
                        src={item.url}
                        preload="metadata"
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-velvet-noir/30">
                        <svg
                          className="w-6 h-6 text-pure-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <MediaImage
                      src={item.url}
                      alt={`${name} view ${idx + 1}`}
                      fill
                      sizes="96px"
                      transformWidth={220}
                      className="object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Main Studio / Video Stage */}
        <div
          className="flex-1 aspect-square sm:aspect-[5/4] xl:aspect-square max-h-[640px] bg-pearl border border-border-pearl overflow-hidden relative group select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top-Left Sale / Counter Badges */}
          <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
            {discountPercent > 0 && (
              <span className="bg-plum-noir text-pure-white border border-pure-white/30 font-inter font-semibold text-[10px] tracking-[1.6px] uppercase px-3 py-1.5 shadow-sm">
                Save {discountPercent}%
              </span>
            )}
            {mediaItems.length > 1 && (
              <span className="bg-pure-white/90 backdrop-blur-sm border border-border-pearl text-ink font-inter text-[10px] tracking-[1.4px] uppercase px-2.5 py-1.5">
                {safeIndex + 1} / {mediaItems.length}
              </span>
            )}
          </div>

          {/* Top-Right Zoom / Fullscreen Button */}
          {currentMedia?.type === "image" && (
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Inspect full-screen image"
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-pure-white/90 backdrop-blur-sm border border-border-pearl hover:border-plum-noir text-ink flex items-center justify-center transition-colors shadow-sm"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}

          {/* Prev/Next Overlay Buttons */}
          {mediaItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-pure-white/90 backdrop-blur-sm border border-border-pearl hover:bg-plum-noir hover:border-plum-noir hover:text-pure-white text-ink items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-pure-white/90 backdrop-blur-sm border border-border-pearl hover:bg-plum-noir hover:border-plum-noir hover:text-pure-white text-ink items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {currentMedia ? (
            currentMedia.type === "video" ? (
              <MediaVideo
                src={currentMedia.url}
                controls
                muted
                loop
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label="Open full-screen preview"
                className="relative w-full h-full block cursor-zoom-in"
              >
                <MediaImage
                  src={currentMedia.url}
                  alt={`${name} primary gallery`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  zoom
                  fallbackLabel={category}
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </button>
            )
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-pearl">
              <span className="text-muted font-inter text-[11px] tracking-[1.6px] uppercase">
                Studio Imagery Coming Soon
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Image Zoom Modal */}
      {isLightboxOpen && currentMedia?.type === "image" && (
        <div
          className="fixed inset-0 z-50 bg-velvet-noir/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close zoom view"
            className="absolute top-5 right-5 w-10 h-10 bg-pure-white/10 hover:bg-pure-white/25 text-pure-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {mediaItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-pure-white/10 hover:bg-plum-noir text-pure-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next image"
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-pure-white/10 hover:bg-plum-noir text-pure-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-4xl h-[78vh] bg-pure-white p-2 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <MediaImage
              src={currentMedia.url}
              alt={`${name} zoomed preview`}
              fill
              sizes="(max-width: 1024px) 95vw, 900px"
              zoom
              className="object-contain p-3"
            />
          </div>
        </div>
      )}
    </>
  );
}
