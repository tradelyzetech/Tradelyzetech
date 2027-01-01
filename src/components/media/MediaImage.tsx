"use client";

import Image, { type ImageProps } from "next/image";
import { Gem } from "lucide-react";
import { buildImageKitUrl } from "@/lib/imagekit";

interface MediaImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  zoom?: boolean;
  transformWidth?: number;
  transformHeight?: number;
  fallbackLabel?: string;
}

export function MediaImage({
  src,
  alt,
  zoom = false,
  transformWidth,
  transformHeight,
  fallbackLabel,
  className = "",
  ...props
}: MediaImageProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={fallbackLabel || alt || "Jewelry preview"}
        className={`flex flex-col items-center justify-center bg-linen text-graphite/60 ${className}`}
      >
        <Gem className="h-8 w-8 stroke-[1.25]" />
        {fallbackLabel ? (
          <span className="mt-2 text-[11px] uppercase tracking-[0.18em]">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  const optimizedSrc = buildImageKitUrl(src, {
    width: transformWidth,
    height: transformHeight,
    zoom,
  });

  return (
    <Image
      src={optimizedSrc}
      alt={alt}
      className={className}
      {...props}
    />
  );
}
