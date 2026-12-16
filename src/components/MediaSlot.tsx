"use client";

import { useState } from "react";

/**
 * Drop-in media slot. When `hasFile` is false (checked at build/server time),
 * renders the minimalist Palmwave brand frame immediately with ZERO 404 network requests.
 */
export default function MediaSlot({
  slot,
  ratio,
  label,
  className = "",
  ext = "jpg",
  hasFile = false,
  priority = false,
  alt,
  width = 1200,
  height = 1500,
}: {
  slot: string;
  ratio: string;
  label: string;
  className?: string;
  ext?: string;
  hasFile?: boolean;
  priority?: boolean;
  alt?: string;
  width?: number;
  height?: number;
}) {
  const [ok, setOk] = useState(hasFile);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-deep/10 bg-deep ${ratio} ${className}`}
    >
      {ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/media/${slot}.${ext}`}
          alt={alt || slot}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          onError={() => setOk(false)}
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
            {label} · /public/media/{slot}.{ext}
          </span>
        </div>
      )}
    </div>
  );
}
