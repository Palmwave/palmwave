"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { LANGS, useI18n } from "@/lib/i18n";
import { waLink } from "@/lib/config";

const SECTION_IDS = ["philosophy", "pillars", "story", "network", "contact"];

export default function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 20);
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const links = [
    ["#philosophy", "philosophy", t.nav.philosophy],
    ["#pillars", "pillars", t.nav.pillars],
    ["#story", "story", t.nav.story],
    ["#network", "network", t.nav.network],
    ["#contact", "contact", t.nav.contact],
  ];

  const future = [t.ui.kite, t.ui.hub, t.ui.studio, t.ui.sound];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "border-deep/10 bg-white/92 shadow-sm shadow-deep/[0.04] backdrop-blur-lg"
          : "border-deep/[0.06] bg-white/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="group flex items-center gap-3.5 py-2"
          aria-label="Palmwave · Jhonanthan Phillips"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/palmwave-logo.webp"
            alt="Palmwave"
            width={460}
            height={320}
            fetchPriority="high"
            decoding="sync"
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
          />
          <span className="hidden h-5 w-px bg-deep/15 sm:block" />
          <span className="hidden font-display text-xs font-medium tracking-wide text-deep/70 transition-colors group-hover:text-deep sm:block">
            Jhonanthan Phillips
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map(([href, id, label]) => {
            const isActive = activeId === id;
            return (
              <a
                key={href}
                href={href}
                className={`relative py-1 text-[13px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-palm after:transition-transform after:duration-300 ${
                  isActive
                    ? "text-deep after:scale-x-100"
                    : "text-graphite/80 after:scale-x-0 hover:text-deep hover:after:scale-x-100"
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <label className="relative flex items-center gap-1.5 rounded-full border border-deep/10 bg-mist px-3 py-1.5 text-xs font-medium text-deep transition hover:border-palm/60">
            <Globe className="h-3.5 w-3.5 text-palm" />
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as typeof lang)}
              className="cursor-pointer appearance-none bg-transparent pr-1 font-display text-xs font-semibold uppercase text-deep outline-none"
            >
              {LANGS.map((l) => (
                <option key={l} value={l}>
                  {l.toUpperCase()}
                </option>
              ))}
            </select>
          </label>

          <a
            href={waLink(t.ui.hello)}
            target="_blank"
            rel="noreferrer"
            className="btn-shimmer hidden rounded-full bg-deep px-4 py-2 font-display text-xs font-medium text-white transition hover:-translate-y-0.5 hover:bg-deep/90 sm:inline-block"
          >
            {t.nav.contact}
          </a>

          <button
            type="button"
            className="rounded-full p-2 text-deep lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className="hidden border-t border-deep/[0.05] bg-mist/60 lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-6 px-6 py-1.5">
          {future.map((label) => (
            <span
              key={label}
              aria-disabled="true"
              className="inline-flex cursor-default select-none items-center gap-1.5 text-[11px] text-graphite/45"
            >
              {label}
              <span className="rounded-full bg-palm/15 px-1.5 py-0.5 font-display text-[9px] font-semibold uppercase tracking-wider text-deep/70">
                {t.ui.soon}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* GPU-composited Neon Blue scroll progress line */}
      <div
        ref={barRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-palm via-[#9AD9F3] to-palm will-change-transform"
      />

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-deep/10 bg-white px-6 py-5 lg:hidden"
        >
          <ul className="space-y-3.5">
            {links.map(([href, , label]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block font-display text-sm font-medium text-deep"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="border-t border-deep/10 pt-3">
              <div className="flex flex-wrap gap-2">
                {future.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs text-graphite/45"
                  >
                    {label}
                    <span className="text-[9px] font-semibold uppercase text-palm">
                      {t.ui.soon}
                    </span>
                  </span>
                ))}
              </div>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
