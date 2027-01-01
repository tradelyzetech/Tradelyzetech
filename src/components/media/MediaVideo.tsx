"use client";

interface MediaVideoProps {
  src?: string | null;
  poster?: string | null;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  playsInline?: boolean;
}

export function MediaVideo({
  src,
  poster,
  className = "",
  autoPlay = false,
  loop = true,
  muted = true,
  controls = true,
  playsInline = true,
}: MediaVideoProps) {
  if (!src) return null;

  return (
    <video
      src={src}
      poster={poster || undefined}
      preload="metadata"
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      controls={controls}
      playsInline={playsInline}
      className={className}
    />
  );
}
