"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Drop-in media slot. Place your photo at /public/media/<slot>.jpg (e.g. MEDIA-HERO-01.jpg)
 * and it renders automatically. Until then, a minimalist Palmwave brand frame is displayed.
 */
export default function MediaSlot({
  slot,
  ratio,
  label,
  className = "",
  ext = "jpg",
}: {
  slot: string;
  ratio: string;
  label: string;
  className?: string;
  ext?: string;
}) {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, []);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-deep/10 bg-deep ${ratio} ${className}`}
    >
      {ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={`/media/${slot}.${ext}`}
          alt={slot}
          onError={() => setOk(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-deep via-[#203B56] to-deepDark p-6 text-center text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(110,193,228,0.18),transparent_60%)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/palmwave-icon-neon.png"
            alt=""
            aria-hidden="true"
            className="mb-3 h-12 w-auto opacity-80"
          />
          <span className="font-mono text-[11px] font-medium tracking-widest text-palm">
            [{slot}]
          </span>
          <span className="mt-1 text-[11px] text-white/55">
            {label} · /public/media/{slot}.{ext}
          </span>
        </div>
      )}
    </div>
  );
}
