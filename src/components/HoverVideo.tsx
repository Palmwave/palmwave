"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Foreground editorial frame with crisp WebP poster at rest
 * and silky 700ms crossfade (esmaecimento) into muted looping video on hover/active.
 * Zero video bytes downloaded on initial page load (attaches src on first hover/active).
 */
export function HoverVideoMedia({
  videoSrc,
  posterSrc,
  alt,
  ratio = "aspect-[4/5]",
  width = 960,
  height = 1200,
  priority = false,
  forceActive,
  badge,
  className = "",
}: {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  ratio?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  forceActive?: boolean;
  badge?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | undefined>(undefined);
  const [playing, setPlaying] = useState(false);

  const isActive = forceActive !== undefined ? forceActive : hovered;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    if (isActive) {
      if (loadedSrc !== videoSrc) {
        setLoadedSrc(videoSrc);
      }
      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    } else {
      setPlaying(false);
      const timer = setTimeout(() => {
        if (videoRef.current && !isActive) {
          videoRef.current.pause();
        }
      }, 650);
      return () => clearTimeout(timer);
    }
  }, [isActive, videoSrc, loadedSrc]);

  // Restart playback when videoSrc changes while already active (e.g. Story chapter switcher)
  useEffect(() => {
    if (!isActive || !loadedSrc) return;
    const v = videoRef.current;
    if (!v) return;
    setPlaying(false);
    v.load();
    const p = v.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
  }, [loadedSrc, isActive]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered((prev) => !prev)}
      className={`group/hv relative overflow-hidden rounded-2xl border border-deep/10 bg-deep ${ratio} ${className}`}
    >
      {/* Crisp static WebP poster (zero CLS, instant paint) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={posterSrc}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out ${
          isActive ? "scale-[1.04]" : "scale-100"
        }`}
      />

      {/* Smooth 700ms crossfading video layer */}
      <video
        ref={videoRef}
        src={loadedSrc}
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
          isActive && playing
            ? "scale-[1.02] opacity-100"
            : "scale-100 opacity-0"
        }`}
      />

      {/* Subtle bottom vignette so overlaid captions always stay clean */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep/55 via-deep/15 to-transparent"
      />

      {/* Minimalist motion indicator dot in top-right */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-display text-[10px] font-medium tracking-wider backdrop-blur-md transition-all duration-500 ${
          isActive
            ? "border-palm/50 bg-deep/75 text-palm"
            : "border-white/20 bg-deep/45 text-white/80"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isActive ? "animate-pulse bg-palm" : "bg-white/70"
          }`}
        />
        {badge || (isActive ? "LIVE" : "HOVER")}
      </span>
    </div>
  );
}

/**
 * Ambient background video veil for interactive cards (4 Core Pillars, Identity, Network).
 * Smoothly crossfades in under a calibrated Deep Blue (#1B3147) gradient veil when hovered,
 * keeping foreground typography clean, minimalist, and 100% legible.
 */
export function HoverVideoVeil({
  videoSrc,
  active,
  veilClassName = "from-deep/92 via-deep/78 to-deepDark/92",
}: {
  videoSrc: string;
  active: boolean;
  veilClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [attached, setAttached] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    if (active) {
      if (!attached) setAttached(true);
      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    } else {
      setPlaying(false);
      const timer = setTimeout(() => {
        if (videoRef.current && !active) {
          videoRef.current.pause();
        }
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [active, attached]);

  useEffect(() => {
    if (attached && active && videoRef.current) {
      const p = videoRef.current.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    }
  }, [attached, active]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] transition-opacity duration-700 ease-out ${
        active && playing ? "opacity-100" : "opacity-0"
      }`}
    >
      <video
        ref={videoRef}
        src={attached ? videoSrc : undefined}
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setPlaying(true)}
        className={`h-full w-full object-cover transition-transform duration-1000 ease-out ${
          active ? "scale-105" : "scale-100"
        }`}
      />
      <div className={`absolute inset-0 bg-gradient-to-br ${veilClassName}`} />
    </div>
  );
}
