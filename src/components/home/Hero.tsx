"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Volume2, VolumeX } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildImageKitUrl } from "@/lib/imagekit";

const HERO_VIDEO_URL =
  "https://ik.imagekit.io/Tradelyzetech/tradelyze/editorial/hero-atelier-emerald.mp4";

const HERO_POSTER_URL =
  "https://ik.imagekit.io/Tradelyzetech/tradelyze/editorial/hero-atelier-emerald-poster.jpg";

// Exact 1920x1080 region covering the bottom-right corner mark with radial feather margin
const PATCH_X = 1692;
const PATCH_Y = 852;
const PATCH_W = 95;
const PATCH_H = 94;

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [coverVisible, setCoverVisible] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    const sampleW = PATCH_W + 4;
    const sampleH = PATCH_H + 4;
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = sampleW;
    sampleCanvas.height = sampleH;
    const sctx = sampleCanvas.getContext("2d", { willReadFrequently: true });
    if (!sctx) return;

    const outImage = ctx.createImageData(PATCH_W, PATCH_H);
    const od = outImage.data;

    let rafId: number | null = null;
    let vfcId: number | null = null;
    let cancelled = false;

    const paintFallbackSatin = () => {
      ctx.clearRect(0, 0, PATCH_W, PATCH_H);
      const grad = ctx.createRadialGradient(
        PATCH_W / 2,
        PATCH_H / 2,
        PATCH_W * 0.14,
        PATCH_W / 2,
        PATCH_H / 2,
        PATCH_W * 0.5
      );
      grad.addColorStop(0, "rgba(7, 37, 27, 0.98)");
      grad.addColorStop(0.7, "rgba(7, 37, 27, 0.90)");
      grad.addColorStop(1, "rgba(7, 37, 27, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, PATCH_W, PATCH_H);
    };

    const syncOverlayBox = () => {
      const cw = video.clientWidth;
      const ch = video.clientHeight;
      const vw = video.videoWidth || 1920;
      const vh = video.videoHeight || 1080;
      if (!cw || !ch) return false;

      const scale = Math.max(cw / vw, ch / vh);
      const renderedW = vw * scale;
      const renderedH = vh * scale;
      const offsetX = (cw - renderedW) / 2;
      const offsetY = (ch - renderedH) / 2;

      const destX = offsetX + PATCH_X * scale;
      const destY = offsetY + PATCH_Y * scale;
      const destW = PATCH_W * scale;
      const destH = PATCH_H * scale;

      if (
        destX >= cw ||
        destY >= ch ||
        destX + destW <= 0 ||
        destY + destH <= 0
      ) {
        canvas.style.opacity = "0";
        return false;
      }

      canvas.style.left = `${destX}px`;
      canvas.style.top = `${destY}px`;
      canvas.style.width = `${destW}px`;
      canvas.style.height = `${destH}px`;
      canvas.style.opacity = "1";
      return true;
    };

    const renderPatchFrame = () => {
      if (cancelled || video.readyState < 2) return;

      const visibleBox = syncOverlayBox();
      if (!visibleBox) return;

      try {
        sctx.drawImage(
          video,
          PATCH_X - 2,
          PATCH_Y - 2,
          sampleW,
          sampleH,
          0,
          0,
          sampleW,
          sampleH
        );
        const d = sctx.getImageData(0, 0, sampleW, sampleH).data;

        for (let y = 0; y < PATCH_H; y++) {
          const v = (y + 1) / (PATCH_H + 1);
          const dy = Math.abs(v - 0.5) * 2;
          const topIdx = (1 * sampleW + 2) * 4;
          const botIdx = ((PATCH_H + 2) * sampleW + 2) * 4;
          const leftIdx = ((y + 2) * sampleW + 1) * 4;
          const rightIdx = ((y + 2) * sampleW + (PATCH_W + 2)) * 4;

          const lr = d[leftIdx];
          const lg = d[leftIdx + 1];
          const lb = d[leftIdx + 2];
          const rr = d[rightIdx];
          const rg = d[rightIdx + 1];
          const rb = d[rightIdx + 2];

          for (let x = 0; x < PATCH_W; x++) {
            const u = (x + 1) / (PATCH_W + 1);
            const tCol = topIdx + x * 4;
            const bCol = botIdx + x * 4;

            const hr = lr * (1 - u) + rr * u;
            const hg = lg * (1 - u) + rg * u;
            const hb = lb * (1 - u) + rb * u;

            const vr = d[tCol] * (1 - v) + d[bCol] * v;
            const vg = d[tCol + 1] * (1 - v) + d[bCol + 1] * v;
            const vb = d[tCol + 2] * (1 - v) + d[bCol + 2] * v;

            const dx = Math.abs(u - 0.5) * 2;
            const dist = Math.min(1, Math.hypot(dx, dy));
            const alpha =
              dist < 0.72
                ? 255
                : Math.max(0, Math.round(255 * (1 - (dist - 0.72) / 0.28)));

            const oi = (y * PATCH_W + x) * 4;
            od[oi] = Math.round((hr + vr) * 0.5);
            od[oi + 1] = Math.round((hg + vg) * 0.5);
            od[oi + 2] = Math.round((hb + vb) * 0.5);
            od[oi + 3] = alpha;
          }
        }

        ctx.putImageData(outImage, 0, 0);
      } catch {
        paintFallbackSatin();
      }

      if (!video.paused && !cancelled) {
        setCoverVisible(false);
      }
    };

    const videoWithCallback = video as HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: () => void) => number;
      cancelVideoFrameCallback?: (id: number) => void;
    };

    const scheduleNextFrame = () => {
      if (cancelled) return;
      if (typeof videoWithCallback.requestVideoFrameCallback === "function") {
        vfcId = videoWithCallback.requestVideoFrameCallback(() => {
          renderPatchFrame();
          scheduleNextFrame();
        });
      } else {
        rafId = window.requestAnimationFrame(() => {
          renderPatchFrame();
          scheduleNextFrame();
        });
      }
    };

    const handleFrameReady = () => {
      renderPatchFrame();
    };

    video.addEventListener("loadeddata", handleFrameReady);
    video.addEventListener("playing", handleFrameReady);
    video.addEventListener("seeked", handleFrameReady);
    window.addEventListener("resize", syncOverlayBox);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncOverlayBox)
        : null;
    resizeObserver?.observe(video);

    if (video.readyState >= 2) {
      renderPatchFrame();
    }
    scheduleNextFrame();

    return () => {
      cancelled = true;
      video.removeEventListener("loadeddata", handleFrameReady);
      video.removeEventListener("playing", handleFrameReady);
      video.removeEventListener("seeked", handleFrameReady);
      window.removeEventListener("resize", syncOverlayBox);
      resizeObserver?.disconnect();
      if (
        vfcId !== null &&
        typeof videoWithCallback.cancelVideoFrameCallback === "function"
      ) {
        videoWithCallback.cancelVideoFrameCallback(vfcId);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleToggleAudio = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const optimizedPoster = buildImageKitUrl(HERO_POSTER_URL, {
    width: 1920,
    quality: 85,
  });

  return (
    <section
      aria-label={`${BRAND_CONFIG.name} Atelier Film`}
      className="relative w-full overflow-hidden bg-velvet-noir select-none"
    >
      <video
        ref={videoRef}
        src={HERO_VIDEO_URL}
        poster={optimizedPoster}
        crossOrigin="anonymous"
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="auto"
        className="block w-full aspect-video md:aspect-auto md:h-[calc(100svh-104px)] md:min-h-[540px] md:max-h-[820px] object-cover object-center"
      />

      {/* Clean SSR poster shield covering video before hydration & first canvas patch */}
      {coverVisible ? (
        <Image
          src={optimizedPoster}
          alt={`${BRAND_CONFIG.name} fine lab-grown diamond jewelry`}
          fill
          priority
          sizes="100vw"
          className="pointer-events-none z-10 object-cover object-center"
        />
      ) : null}

      {/* Real-time feathered patch aligned pixel-accurately above video */}
      <canvas
        ref={canvasRef}
        width={PATCH_W}
        height={PATCH_H}
        aria-hidden="true"
        className="pointer-events-none absolute z-20"
      />

      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
        className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2 rounded-full border border-pure-white/35 bg-velvet-noir/80 px-3.5 py-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-pure-white backdrop-blur-md shadow-lg transition-colors hover:bg-plum-noir"
      >
        {isMuted ? (
          <>
            <VolumeX className="h-3.5 w-3.5" />
            <span>Unmute</span>
          </>
        ) : (
          <>
            <Volume2 className="h-3.5 w-3.5" />
            <span>Mute</span>
          </>
        )}
      </button>
    </section>
  );
}
