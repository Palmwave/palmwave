"use client";

import { useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { LANGS, useI18n } from "@/lib/i18n";
import { waLink } from "@/lib/config";

export default function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);

  const links = [
    ["#philosophy", t.nav.philosophy],
    ["#pillars", t.nav.pillars],
    ["#story", t.nav.story],
    ["#network", t.nav.network],
    ["#contact", t.nav.contact],
  ];

  const future = [t.ui.kite, t.ui.hub, t.ui.studio, t.ui.sound];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-deep/[0.07] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="flex items-center gap-3.5 py-2"
          aria-label="Palmwave — Jhonanthan Phillips"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/palmwave-logo.webp"
            alt="Palmwave"
            width={460}
            height={320}
            fetchPriority="high"
            decoding="sync"
            className="h-9 w-auto object-contain sm:h-10"
          />
          <span className="hidden h-5 w-px bg-deep/15 sm:block" />
          <span className="hidden font-display text-xs font-medium tracking-wide text-deep/70 sm:block">
            Jhonanthan Phillips
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-[13px] font-medium text-graphite/80 transition-colors hover:text-deep"
            >
              {label}
            </a>
          ))}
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
            className="hidden rounded-full bg-deep px-4 py-2 font-display text-xs font-medium text-white transition hover:bg-deep/90 sm:inline-block"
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

      {open && (
        <nav aria-label="Mobile" className="border-t border-deep/10 bg-white px-6 py-5 lg:hidden">
          <ul className="space-y-3.5">
            {links.map(([href, label]) => (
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
