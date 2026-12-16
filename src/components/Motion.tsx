"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
} from "react";

/**
 * GPU-accelerated Scroll Reveal wrapper.
 * Uses IntersectionObserver + CSS transform/opacity so it causes zero layout shifts (CLS = 0).
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Start visible on SSR so images and text never render invisible before hydration
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Only animate elements currently below the initial viewport fold
    if (rect.top > window.innerHeight * 0.92) {
      setShown(false);
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        },
        { threshold: 0.06, rootMargin: "0px 0px 40px 0px" }
      );
      io.observe(el);
      return () => io.disconnect();
    }
  }, []);

  const hiddenTransform =
    direction === "up"
      ? "translate-y-7"
      : direction === "left"
      ? "-translate-x-7"
      : direction === "right"
      ? "translate-x-7"
      : "scale-[0.96]";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
        shown
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : `${hiddenTransform} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Tactile Magnetic hover wrapper for key CTA buttons on desktop.
 * Zero React re-renders: mutates CSS transform directly via requestAnimationFrame.
 */
export function Magnetic({
  children,
  strength = 0.22,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.innerWidth < 1024) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Interactive cursor-tracking Neon Blue spotlight & gentle 3D tilt container.
 * Updates CSS custom properties directly on the DOM node (60fps, zero React re-renders).
 */
export function SpotlightTiltCard({
  children,
  active = false,
  onClick,
  onMouseEnter,
  className = "",
  tilt = true,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  className?: string;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);

    if (tilt && window.innerWidth >= 1024) {
      const rx = ((y / rect.height - 0.5) * -4.5).toFixed(2);
      const ry = ((x / rect.width - 0.5) * 4.5).toFixed(2);
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative overflow-hidden transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out ${className}`}
    >
      {/* Dynamic cursor-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: active
            ? "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(110,193,228,0.18), transparent 70%)"
            : "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(110,193,228,0.14), transparent 70%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Minimalist ambient coastal wind SVG wave lines (zero layout cost, pure decorative motion).
 */
export function CoastalWindLines({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? "rgba(110, 193, 228, 0.16)" : "rgba(110, 193, 228, 0.24)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 220"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full opacity-80"
    >
      <path
        d="M-50 150 C 260 70, 540 210, 860 120 C 1020 75, 1140 130, 1260 105"
        stroke={stroke}
        strokeWidth="1.25"
        className="animate-wave-flow"
      />
      <path
        d="M-50 185 C 300 120, 610 230, 930 155 C 1080 120, 1170 165, 1260 145"
        stroke={stroke}
        strokeWidth="1"
      />
    </svg>
  );
}
