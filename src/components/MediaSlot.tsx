"use client";

import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export type MediaAsset = {
  src: string;
  kind: "video" | "image";
  poster?: string;
};

/**
 * Drop-in media slot supporting Video (.mp4 / .webm) and Images (.webp / .jpg / .jpeg / .png).
 * When `media` is null/undefined (checked at build/server time), renders the minimalist
 * Palmwave brand frame immediately with ZERO 404 network requests.
 */
export default function MediaSlot({
  slot,
  ratio,
  label,
  className = "",
  defaultExt = "jpg",
  media = null,
  priority = false,
  alt,
  width = 1200,
  height = 1500,
}: {
  slot: string;
  ratio: string;
  label: string;
  className?: string;
  defaultExt?: string;
  media?: MediaAsset | null;
  priority?: boolean;
  alt?: string;
  width?: number;
  height?: number;
}) {
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const hasMedia = Boolean(media && !failed);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-deep/10 bg-deep ${ratio} ${className}`}
    >
      {hasMedia && media?.kind === "video" ? (
        <>
          <video
            ref={videoRef}
            src={media.src}
            poster={media.poster}
            autoPlay
            muted={muted}
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
            aria-label={alt || slot}
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={paused ? "Play video" : "Pause video"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-deep/65 text-white backdrop-blur-md transition hover:border-palm hover:bg-deep/85"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-deep/65 text-white backdrop-blur-md transition hover:border-palm hover:bg-deep/85"
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-palm" />
              )}
            </button>
          </div>
        </>
      ) : hasMedia && media ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={media.src}
          alt={alt || slot}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-deep via-[#203B56] to-deepDark p-6 text-center text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(110,193,228,0.18),transparent_60%)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/palmwave-icon-neon.webp"
            alt=""
            aria-hidden="true"
            width={74}
            height={160}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="mb-3 h-12 w-auto opacity-80"
          />
          <span className="font-mono text-[11px] font-medium tracking-widest text-palm">
            [{slot}]
          </span>
          <span className="mt-1 text-[11px] text-white/60">
            {label} · /public/media/{slot}.{defaultExt}
          </span>
        </div>
      )}
    </div>
  );
}
