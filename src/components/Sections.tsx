"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Compass,
  GraduationCap,
  Landmark,
  Mail,
  MessageCircle,
  Music2,
  Send,
  Waves,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SITE, waLink } from "@/lib/config";
import {
  buildDefaultMediaMap,
  type ResolvedMediaMap,
} from "@/lib/mediaSlots";
import { HoverVideoMedia, HoverVideoVeil } from "./HoverVideo";
import {
  CoastalWindLines,
  Magnetic,
  Reveal,
  SpotlightTiltCard,
} from "./Motion";

const InstagramIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Eyebrow = ({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) => (
  <div className="mb-4 inline-flex items-center gap-3">
    <span className="h-px w-6 bg-palm transition-all duration-500 group-hover:w-10" />
    <p
      className={`font-display text-[11px] font-semibold uppercase tracking-[0.24em] ${
        dark ? "text-palm" : "text-deep/75"
      }`}
    >
      {children}
    </p>
  </div>
);

const DEFAULT_SLOTS = buildDefaultMediaMap();

export function Hero({
  slots = DEFAULT_SLOTS,
}: {
  slots?: ResolvedMediaMap;
  mediaMap?: unknown;
} = {}) {
  const { t } = useI18n();
  const heroSlot = slots["hero"] || DEFAULT_SLOTS["hero"];
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white px-6 pb-20 pt-36 lg:pb-28 lg:pt-44"
    >
      <div className="animate-wind-drift pointer-events-none absolute -right-24 top-14 h-[28rem] w-[28rem] rounded-full bg-palm/15 blur-3xl" />
      <div
        style={{ animationDelay: "-7s" }}
        className="animate-wind-drift pointer-events-none absolute -left-32 bottom-4 h-[20rem] w-[20rem] rounded-full bg-palm/10 blur-3xl"
      />
      <CoastalWindLines />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="animate-hero-1 inline-flex items-center gap-2 rounded-full border border-deep/10 bg-mist px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-palm opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-palm" />
            </span>
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-deep">
              {t.hero.badge}
            </span>
          </div>

          <h1 className="animate-hero-2 mt-6 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-deep sm:text-5xl lg:text-[3.4rem]">
            {t.hero.title}
          </h1>

          <div className="animate-hero-3 mt-6 flex gap-4">
            <span className="mt-1 hidden w-0.5 shrink-0 rounded-full bg-gradient-to-b from-palm via-palm/50 to-transparent sm:block" />
            <p className="max-w-xl text-base leading-relaxed text-graphite/85 sm:text-[17px]">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="animate-hero-4 mt-9 flex flex-wrap items-center gap-3.5">
            <Magnetic>
              <a
                href="#contact"
                className="btn-shimmer inline-flex items-center gap-2.5 rounded-full bg-deep px-7 py-3.5 font-display text-sm font-medium text-white shadow-md shadow-deep/10 transition hover:-translate-y-0.5 hover:bg-deep/95"
              >
                <MessageCircle className="h-4 w-4 text-palm" />
                {t.hero.ctaPrimary}
              </a>
            </Magnetic>
            <a
              href="#pillars"
              className="group inline-flex items-center gap-2 rounded-full border border-deep/15 bg-white px-6 py-3.5 font-display text-sm font-medium text-deep transition hover:-translate-y-0.5 hover:border-palm hover:bg-mist"
            >
              {t.hero.ctaSecondary}
              <ArrowRight className="h-4 w-4 text-palm transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="animate-hero-4 mt-8 flex flex-wrap items-center gap-5 text-xs font-medium text-graphite/75">
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="author noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:-translate-y-0.5 hover:text-deep"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-palm" />
              LinkedIn
            </a>
            <span className="h-3 w-px bg-deep/15" />
            <a
              href={SITE.instagramPersonal}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:-translate-y-0.5 hover:text-deep"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-palm" />
              {SITE.instagramPersonalHandle}
            </a>
            <span className="h-3 w-px bg-deep/15" />
            <a
              href={SITE.linkedinCompany}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:-translate-y-0.5 hover:text-deep"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-palm" />
              {SITE.linkedinCompanyHandle}
            </a>
          </div>
        </div>

        <div className="animate-hero-3 lg:col-span-5">
          <div className="relative">
            <SpotlightTiltCard className="rounded-2xl shadow-xl shadow-deep/10">
              <HoverVideoMedia
                posterSrc={
                  heroSlot.poster ||
                  "/media/posters/jhonanthan-kite-bar-blue-sky.webp"
                }
                videoSrc={
                  heroSlot.video ||
                  "/media/clips/sunset-beach-flying-kites-hero.mp4"
                }
                ratio="aspect-[4/5]"
                priority
                alt="Jhonanthan Phillips — Kitesurfing & Palmwave Preá"
                width={1200}
                height={1500}
                badge={heroSlot.badge || "PREÁ • LIVE"}
              />
            </SpotlightTiltCard>
            <div className="animate-float-slow pointer-events-none absolute -bottom-4 left-6 z-20 flex items-center gap-2.5 rounded-full border border-deep/10 bg-white/95 px-4 py-2 shadow-md shadow-deep/5 backdrop-blur-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/palmwave-icon.webp"
                alt=""
                aria-hidden="true"
                width={74}
                height={160}
                decoding="async"
                className="h-4 w-auto"
              />
              <span className="font-display text-xs font-medium text-deep">
                Preá · Barrinha · Jeri · Tatajuba
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WindTicker() {
  const { t } = useI18n();
  const items = [
    "PALMWAVE STUDIO",
    t.pillars.items[0]?.tag || "Full-Stack & AI",
    "N8N AUTOMATION",
    "PREÁ • BARRINHA • JERI • TATAJUBA",
    t.pillars.items[1]?.tag || "Kitesurfing",
    t.pillars.items[2]?.tag || "Local Trust",
    t.pillars.items[3]?.tag || "Electronic Music",
    "GLOBAL ECOSYSTEM",
  ];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-deep/[0.07] bg-mist py-3.5"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((txt, idx) => (
              <span
                key={`${dup}-${idx}`}
                className="inline-flex items-center gap-6 px-3 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-deep/65"
              >
                <span>{txt}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-palm" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Identity({
  slots = DEFAULT_SLOTS,
}: {
  slots?: ResolvedMediaMap;
} = {}) {
  const { t } = useI18n();
  const [logoHover, setLogoHover] = useState(false);
  const idSlot = slots["identity"] || DEFAULT_SLOTS["identity"];

  return (
    <section
      id="philosophy"
      onMouseEnter={() => setLogoHover(true)}
      onMouseLeave={() => setLogoHover(false)}
      className="relative overflow-hidden bg-gradient-to-b from-deep to-deepDark px-6 py-24 text-white lg:py-32"
    >
      {/* Subtle full-section hover crossfade of real Preá palm fronds swaying in the wind */}
      <HoverVideoVeil
        videoSrc={
          idSlot.video ||
          "/media/clips/palm-moon-crimson-sunset-identity.mp4"
        }
        active={logoHover}
        veilClassName="from-deep/90 via-deep/82 to-deepDark/94"
      />
      <div className="animate-wind-drift pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(110,193,228,0.16),transparent_55%)]" />
      <CoastalWindLines dark />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12">
        <Reveal
          direction="left"
          className="flex flex-col justify-between lg:col-span-4"
        >
          <SpotlightTiltCard
            active
            className="inline-flex w-fit items-center rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-6 backdrop-blur-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-logo-white.webp"
              alt="Palmwave"
              width={460}
              height={320}
              loading="lazy"
              decoding="async"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </SpotlightTiltCard>
          <div className="mt-8 hidden lg:block">
            <div className="h-24 w-px bg-gradient-to-b from-palm/70 to-transparent" />
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal delay={60}>
            <Eyebrow dark>{t.identity.eyebrow}</Eyebrow>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.65rem]">
              {t.identity.title}
            </h2>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-white/85 sm:text-[17px]">
              <p>{t.identity.p1}</p>
              <p>{t.identity.p2}</p>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <blockquote className="mt-10 border-l-2 border-palm pl-6 font-display text-lg font-medium leading-snug text-white sm:text-xl">
              “{t.identity.quote}”
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const pillarIcons = [Code2, Waves, Landmark, Music2];
const pillarVideos = [
  "/media/clips/automation-workflow-architecture.mp4",
  "/media/clips/aerial-drone-kites-lagoon-coast.mp4",
  "/media/clips/aerial-coastal-land-lots-prea.mp4",
  "/media/clips/electronic-party-red-light-vibe.mp4",
];
const pillarPosters = [
  "/media/posters/fullstack-ai-code-architecture.webp",
  "/media/posters/lagoon-kites-white-dunes-aerial.webp",
  "/media/posters/aerial-coastal-land-lots-prea.webp",
  "/media/posters/jhonanthan-night-electronic-vibe.webp",
];

const pillarSlotIds = ["pillar-01", "pillar-02", "pillar-03", "pillar-04"];

export function Pillars({
  slots = DEFAULT_SLOTS,
}: {
  slots?: ResolvedMediaMap;
} = {}) {
  const { t } = useI18n();
  // Null at rest so all 4 cards look ultra-clean; hovering/tapping any card fades in its themed video!
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="pillars" className="bg-white px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <Eyebrow>{t.pillars.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl">
            {t.pillars.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {t.pillars.items.map((item, i) => {
            const Icon = pillarIcons[i] ?? Code2;
            const on = hovered === i;
            return (
              <Reveal key={item.num} delay={i * 85}>
                <article
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() =>
                    setHovered((prev) => (prev === i ? null : prev))
                  }
                  onClick={() =>
                    setHovered((prev) => (prev === i ? null : i))
                  }
                  className="h-full"
                >
                  <SpotlightTiltCard
                    active={on}
                    className={`h-full cursor-pointer rounded-2xl border p-7 transition-colors duration-500 ${
                      on
                        ? "border-deep bg-deep text-white shadow-xl shadow-deep/15"
                        : "border-deep/10 bg-white text-deep hover:border-palm/70"
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-display text-xs font-semibold tracking-widest transition-colors ${
                            on ? "text-palm" : "text-deep/55"
                          }`}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[11px] font-medium transition-colors ${
                            on
                              ? "bg-white/10 text-palm backdrop-blur-sm"
                              : "bg-mist text-deep/80"
                          }`}
                        >
                          {on && (
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-palm" />
                          )}
                          {item.tag}
                        </span>
                      </div>

                      <div className="mt-5">
                        <HoverVideoMedia
                          posterSrc={
                            slots[pillarSlotIds[i]]?.poster ??
                            pillarPosters[i] ??
                            pillarPosters[0]
                          }
                          videoSrc={
                            slots[pillarSlotIds[i]]?.video ??
                            pillarVideos[i] ??
                            pillarVideos[0]
                          }
                          ratio="aspect-[16/9]"
                          width={1280}
                          height={720}
                          alt={item.title}
                          forceActive={on}
                          badge={item.tag}
                        />
                      </div>

                      <div className="mt-6 flex items-center gap-3.5">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${
                            on
                              ? "bg-white/15 text-palm backdrop-blur-sm"
                              : "bg-mist text-deep"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-xl font-semibold leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      <p
                        className={`mt-4 text-sm leading-relaxed transition-colors sm:text-[15px] ${
                          on ? "text-white/90" : "text-graphite/80"
                        }`}
                      >
                        {item.desc}
                      </p>

                      <div className="mt-6 pt-1">
                        <a
                          href={waLink(
                            t.pillars.whatsappMessages?.[i] ??
                              `${t.ui.hello} [${item.title}]`
                          )}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-xs font-semibold transition-all duration-300 ${
                            on
                              ? "border-palm bg-palm text-deep shadow-sm hover:bg-white"
                              : "border-deep/15 bg-mist text-deep hover:border-palm hover:bg-palm hover:text-deep"
                          }`}
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>{t.pillars.whatsappCta}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </SpotlightTiltCard>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const storyIcons = [Code2, Compass, Music2, GraduationCap];
const storyMedia = [
  {
    video: "/media/clips/drone-live-coastal-telemetry.mp4",
    poster: "/media/posters/jhonanthan-founder-bw-editorial.webp",
    badge: "01 • PALMWAVE",
  },
  {
    video: "/media/clips/jhonanthan-dslr-wave-kitesurfing.mp4",
    poster: "/media/posters/jhonanthan-kite-shoreline-prep.webp",
    badge: "02 • KITE COACHING",
  },
  {
    video: "/media/clips/live-dj-cdj-tropical-night.mp4",
    poster: "/media/posters/live-dj-cdj-tropical-night.webp",
    badge: "03 • SOUND & EVENTS",
  },
  {
    video: "/media/clips/offroad-4x4-beach-dune-expedition.mp4",
    poster: "/media/posters/offroad-4x4-beach-dune-expedition.webp",
    badge: "04 • LOCAL NAVIGATION",
  },
];

const storySlotIds = ["story-01", "story-02", "story-03", "story-04"];

export function Story({
  slots = DEFAULT_SLOTS,
}: {
  slots?: ResolvedMediaMap;
} = {}) {
  const { t } = useI18n();
  const [open, setOpen] = useState<number>(0);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const activeMediaIdx =
    hoverIdx !== null ? hoverIdx : open >= 0 ? open : 0;
  const fallbackStory = storyMedia[activeMediaIdx] ?? storyMedia[0];
  const liveStorySlot = slots[storySlotIds[activeMediaIdx]];
  const currentMedia = {
    video: liveStorySlot?.video || fallbackStory.video,
    poster: liveStorySlot?.poster || fallbackStory.poster,
    badge: liveStorySlot?.badge || fallbackStory.badge,
  };

  return (
    <section
      id="story"
      className="border-y border-deep/[0.06] bg-mist px-6 py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <Reveal direction="left" className="lg:col-span-5">
          <Eyebrow>{t.story.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl">
            {t.story.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-graphite/80">
            {t.story.subtitle}
          </p>

          {/* Clean editorial preview window: plays matching video when hovering any chapter */}
          <div className="mt-8">
            <HoverVideoMedia
              videoSrc={currentMedia.video}
              posterSrc={currentMedia.poster}
              alt={t.story.highlights[activeMediaIdx]?.role || "Track record"}
              ratio="aspect-[16/10]"
              width={960}
              height={600}
              forceActive={hoverIdx !== null ? true : undefined}
              badge={currentMedia.badge}
              className="shadow-md shadow-deep/5"
            />
          </div>

          <div className="mt-6 hidden items-center gap-3 lg:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-icon.webp"
              alt=""
              aria-hidden="true"
              width={74}
              height={160}
              loading="lazy"
              decoding="async"
              className="animate-float-slow h-10 w-auto opacity-80"
            />
            <span className="h-px w-10 bg-deep/15" />
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="author noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-xs font-medium uppercase tracking-widest text-deep/75 transition hover:translate-x-0.5 hover:text-deep"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-palm" />
              LinkedIn Profile
            </a>
          </div>
        </Reveal>

        <div className="relative lg:col-span-7">
          <span className="absolute bottom-6 left-6 top-6 hidden w-px bg-gradient-to-b from-palm via-palm/45 to-transparent sm:block" />
          <ol className="space-y-3.5">
            {t.story.highlights.map((item, i) => {
              const Icon = storyIcons[i] ?? Code2;
              const on = open === i;
              const isHover = hoverIdx === i;
              return (
                <Reveal key={i} delay={i * 80}>
                  <li
                    onMouseEnter={() => setHoverIdx(i)}
                    onMouseLeave={() =>
                      setHoverIdx((prev) => (prev === i ? null : prev))
                    }
                    className={`relative rounded-2xl border bg-white transition-all duration-300 ${
                      on || isHover
                        ? "-translate-y-0.5 border-palm shadow-md shadow-deep/[0.04]"
                        : "border-deep/10 hover:-translate-y-0.5 hover:border-deep/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(on ? -1 : i)}
                      aria-expanded={on}
                      className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                    >
                      <span
                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          on || isHover
                            ? "scale-105 bg-deep text-palm ring-4 ring-palm/20"
                            : "bg-mist text-deep"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-xs font-semibold uppercase tracking-wider text-deep/75">
                          {item.org}
                        </span>
                        <span className="mt-0.5 block font-display text-base font-semibold text-deep sm:text-lg">
                          {item.role}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-deep/50 transition-transform duration-300 ${
                          on ? "rotate-180 text-palm" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-6 sm:pl-[4.5rem] sm:pr-6">
                          <p className="text-sm leading-relaxed text-graphite/85 sm:text-[15px]">
                            {item.detail}
                          </p>
                          <a
                            href={waLink(
                              t.pillars.whatsappMessages?.[i] ??
                                `${t.ui.hello} [${item.role}]`
                            )}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3.5 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-deep underline decoration-palm decoration-2 underline-offset-4 transition hover:text-palm"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-palm" />
                            {t.pillars.whatsappCta}
                          </a>
                        </div>
                      </div>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Network({
  slots = DEFAULT_SLOTS,
}: {
  slots?: ResolvedMediaMap;
} = {}) {
  const { t } = useI18n();
  const [hovered, setHovered] = useState(false);
  const netSlot = slots["network"] || DEFAULT_SLOTS["network"];

  return (
    <section id="network" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="scale">
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-deep via-[#1E3750] to-deepDark p-10 text-white shadow-xl shadow-deep/10 sm:p-16"
          >
            {/* Hover crossfade of Preá sunset kites & community */}
            <HoverVideoVeil
              videoSrc={
                netSlot.video ||
                "/media/clips/sunset-downwind-community-horizon.mp4"
              }
              active={hovered}
              veilClassName="from-deep/88 via-deep/72 to-deepDark/90"
            />

            <div className="animate-float-slow pointer-events-none absolute -right-8 -top-8 opacity-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/palmwave-icon-neon.webp"
                alt=""
                aria-hidden="true"
                width={74}
                height={160}
                loading="lazy"
                decoding="async"
                className="h-72 w-auto"
              />
            </div>

            <div className="relative z-10 max-w-2xl">
              <Eyebrow dark>{t.network.eyebrow}</Eyebrow>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {t.network.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-[17px]">
                {t.network.desc}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Magnetic>
                  <a
                    href="#contact"
                    className="btn-shimmer group inline-flex items-center gap-2.5 rounded-full bg-palm px-7 py-3.5 font-display text-sm font-semibold text-deep transition hover:-translate-y-0.5 hover:bg-white"
                  >
                    {t.network.cta}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-deep/30 px-6 py-3.5 font-display text-sm font-medium text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-palm hover:text-palm"
                >
                  <LinkedinIcon className="h-4 w-4 text-palm" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const galleryItems = [
  {
    id: "gallery-01",
    video: "/media/clips/golden-mirror-tide-sunset-kites.mp4",
    poster: "/media/posters/golden-mirror-tide-sunset-kites.webp",
    r: "aspect-[4/5]",
    w: 720,
    h: 960,
    off: "",
    badge: "KITE • SUNSET",
  },
  {
    id: "gallery-02",
    video: "/media/clips/flatwater-lagoon-kites-blue-sky.mp4",
    poster: "/media/posters/flatwater-lagoon-kites-blue-sky.webp",
    r: "aspect-square",
    w: 720,
    h: 720,
    off: "md:mt-8",
    badge: "LAGOONS",
  },
  {
    id: "gallery-03",
    video: "/media/clips/tranquil-wooden-pier-golden-dusk.mp4",
    poster: "/media/posters/tranquil-wooden-pier-golden-dusk.webp",
    r: "aspect-square",
    w: 720,
    h: 720,
    off: "",
    badge: "PREÁ • TATAJUBA",
  },
  {
    id: "gallery-04",
    video: "/media/clips/night-lounge-dj-hospitality-vibe.mp4",
    poster: "/media/posters/night-lounge-dj-hospitality-vibe.webp",
    r: "aspect-[4/5]",
    w: 720,
    h: 900,
    off: "md:mt-8",
    badge: "CULTURE • VIBE",
  },
];

export function Gallery({
  slots = DEFAULT_SLOTS,
}: {
  slots?: ResolvedMediaMap;
  mediaMap?: unknown;
} = {}) {
  const { t } = useI18n();

  return (
    <section className="border-t border-deep/[0.06] bg-white px-6 pb-24 pt-16 lg:pb-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{t.gallery.eyebrow}</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl">
              {t.gallery.title}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={SITE.instagramPersonal}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-deep/15 px-5 py-2.5 font-display text-xs font-medium text-deep transition hover:-translate-y-0.5 hover:border-palm hover:bg-mist"
            >
              <InstagramIcon className="h-4 w-4 text-palm" />
              {SITE.instagramPersonalHandle}
              <ArrowUpRight className="h-3.5 w-3.5 text-deep/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={SITE.linkedinCompany}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-deep/15 px-5 py-2.5 font-display text-xs font-medium text-deep transition hover:-translate-y-0.5 hover:border-palm hover:bg-mist"
            >
              <LinkedinIcon className="h-4 w-4 text-palm" />
              {SITE.linkedinCompanyHandle}
              <ArrowUpRight className="h-3.5 w-3.5 text-deep/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 items-start gap-4 md:grid-cols-4">
          {galleryItems.map((s, i) => {
            const gSlot = slots[s.id];
            return (
              <Reveal key={s.id} delay={i * 90} className={s.off}>
                <div className="group relative overflow-hidden rounded-2xl shadow-sm">
                  <HoverVideoMedia
                    posterSrc={gSlot?.poster || s.poster}
                    videoSrc={gSlot?.video || s.video}
                    ratio={s.r}
                    alt={t.ui.captions?.[i] || gSlot?.badge || s.badge}
                    width={s.w}
                    height={s.h}
                    badge={gSlot?.badge || s.badge}
                  />
                  {t.ui.captions?.[i] && (
                    <span className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full bg-white/95 px-3 py-1 font-display text-[11px] font-medium text-deep shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
                      {t.ui.captions[i]}
                    </span>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const { t } = useI18n();
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-deep/[0.06] bg-mist px-6 py-24"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <Eyebrow>{t.faq.eyebrow}</Eyebrow>
          <h2
            id="faq-heading"
            className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl"
          >
            {t.faq.title}
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {t.faq.items.map((item, idx) => (
            <Reveal key={idx} delay={idx * 70}>
              <details
                open={idx === 0}
                className="group rounded-2xl border border-deep/10 bg-white px-6 py-5 transition-all duration-300 hover:border-deep/25 open:border-palm/70 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-deep">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-deep/50 transition-transform duration-300 group-open:rotate-180 group-open:text-palm" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-graphite/85 sm:text-[15px]">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs text-graphite/65">
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="author noreferrer"
            className="font-medium text-deep underline decoration-palm/60 underline-offset-4"
          >
            {SITE.founderName}
          </a>{" "}
          · {SITE.brandName} ({SITE.locationLabel}) · {t.faq.updatedLabel}{" "}
          <time dateTime={SITE.lastUpdated}>{SITE.lastUpdated}</time>
        </p>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/45 focus:border-palm focus:bg-white/[0.07]";
const selectCls =
  "w-full rounded-xl border border-white/15 bg-[#172B3F] px-4 py-3 text-sm text-white outline-none transition focus:border-palm";

export function ContactFooter() {
  const { t } = useI18n();
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [replyContact, setReplyContact] = useState("");
  const [sel1Idx, setSel1Idx] = useState(0);
  const [sel2Idx, setSel2Idx] = useState(0);
  const [contextVal, setContextVal] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setSel1Idx(0);
    setSel2Idx(0);
  }, [topic]);

  const track = t.form.tracks[topic] ?? t.form.tracks[0];
  const sel1Text = track.select1[sel1Idx] ?? track.select1[0];
  const sel2Text = track.select2[sel2Idx] ?? track.select2[0];

  const buildBriefing = () => {
    const L = t.form.labels;
    const lines = [
      t.form.briefHeader,
      "",
      `• ${L.topic}: ${t.contact.topics[topic]}`,
      name.trim() && `• ${L.name}: ${name.trim()}`,
      origin.trim() && `• ${L.origin}: ${origin.trim()}`,
      replyContact.trim() && `• ${L.replyTo}: ${replyContact.trim()}`,
      `• ${L.field1}: ${sel1Text}`,
      `• ${L.field2}: ${sel2Text}`,
      contextVal.trim() && `• ${L.field3}: ${contextVal.trim()}`,
      notes.trim() && `• ${L.notes}: ${notes.trim()}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildBriefing()), "_blank", "noopener,noreferrer");
  };

  const mailHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `${t.contact.topics[topic]}${name.trim() ? ` — ${name.trim()}` : ""}`
  )}&body=${encodeURIComponent(buildBriefing())}`;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-deep to-deepDark px-6 pb-12 pt-24 text-white lg:pt-28"
    >
      <div className="animate-wind-drift pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-palm/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <Eyebrow dark>{t.contact.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem]">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base text-white/75">{t.contact.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <Reveal delay={80} className="lg:col-span-8">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
            >
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-palm">
                {t.form.step1Label}
              </p>
              <div
                className="mt-3.5 flex flex-wrap gap-2"
                role="radiogroup"
                aria-label={t.contact.title}
              >
                {t.contact.topics.map((label, i) => {
                  const on = topic === i;
                  return (
                    <button
                      type="button"
                      key={label}
                      role="radio"
                      aria-checked={on}
                      onClick={() => setTopic(i)}
                      className={`rounded-full border px-4 py-2.5 text-left font-display text-xs font-medium transition-all duration-200 ${
                        on
                          ? "-translate-y-0.5 border-palm bg-palm text-deep shadow-md shadow-palm/15"
                          : "border-white/15 bg-white/[0.03] text-white/90 hover:-translate-y-0.5 hover:border-palm/50"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="my-7 h-px w-full bg-white/10" />

              <p className="font-display text-xs font-semibold uppercase tracking-wider text-palm">
                {t.form.step2Label}
              </p>

              <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
                <input
                  required
                  aria-label={t.form.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.form.namePlaceholder}
                  className={inputCls}
                />
                <input
                  aria-label={t.form.originPlaceholder}
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder={t.form.originPlaceholder}
                  className={inputCls}
                />
                <input
                  aria-label={t.form.contactPlaceholder}
                  value={replyContact}
                  onChange={(e) => setReplyContact(e.target.value)}
                  placeholder={t.form.contactPlaceholder}
                  className={inputCls}
                />
              </div>

              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="brief-sel-1"
                    className="mb-1.5 block text-xs font-medium text-white/70"
                  >
                    {track.select1Label}
                  </label>
                  <select
                    id="brief-sel-1"
                    value={sel1Idx}
                    onChange={(e) => setSel1Idx(Number(e.target.value))}
                    className={selectCls}
                  >
                    {track.select1.map((opt, idx) => (
                      <option key={opt} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-sel-2"
                    className="mb-1.5 block text-xs font-medium text-white/70"
                  >
                    {track.select2Label}
                  </label>
                  <select
                    id="brief-sel-2"
                    value={sel2Idx}
                    onChange={(e) => setSel2Idx(Number(e.target.value))}
                    className={selectCls}
                  >
                    {track.select2.map((opt, idx) => (
                      <option key={opt} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3.5">
                <input
                  aria-label={track.inputPlaceholder}
                  value={contextVal}
                  onChange={(e) => setContextVal(e.target.value)}
                  placeholder={track.inputPlaceholder}
                  className={inputCls}
                />
              </div>

              <div className="mt-3.5">
                <textarea
                  rows={3}
                  aria-label={track.notesPlaceholder}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={track.notesPlaceholder}
                  className={inputCls}
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Magnetic>
                  <button
                    type="submit"
                    className="btn-shimmer inline-flex items-center gap-2.5 rounded-full bg-palm px-7 py-3.5 font-display text-sm font-semibold text-deep transition hover:-translate-y-0.5 hover:bg-white"
                  >
                    <Send className="h-4 w-4" />
                    {t.contact.cta}
                  </button>
                </Magnetic>

                <a
                  href={mailHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3.5 font-display text-xs font-medium text-white/85 transition hover:-translate-y-0.5 hover:border-palm hover:text-palm"
                >
                  <Mail className="h-4 w-4 text-palm" />
                  {t.form.emailCta}
                </a>
              </div>
            </form>
          </Reveal>

          <Reveal delay={160} className="lg:col-span-4">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-palm">
                {t.form.channelsTitle}
              </p>

              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a
                    href={waLink(t.ui.hello)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-palm/50 hover:bg-white/[0.05]"
                  >
                    <span className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-palm" />
                      <span>
                        <span className="block font-display text-xs font-medium text-white">
                          WhatsApp
                        </span>
                        <span className="text-xs text-white/65">
                          {SITE.whatsappDisplay}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-palm" />
                  </a>
                </li>

                <li>
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="author noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-palm/50 hover:bg-white/[0.05]"
                  >
                    <span className="flex items-center gap-3">
                      <LinkedinIcon className="h-4 w-4 text-palm" />
                      <span>
                        <span className="block font-display text-xs font-medium text-white">
                          LinkedIn
                        </span>
                        <span className="text-xs text-white/65">
                          {SITE.linkedinHandle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-palm" />
                  </a>
                </li>

                <li>
                  <a
                    href={SITE.instagramPersonal}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-palm/50 hover:bg-white/[0.05]"
                  >
                    <span className="flex items-center gap-3">
                      <InstagramIcon className="h-4 w-4 text-palm" />
                      <span>
                        <span className="block font-display text-xs font-medium text-white">
                          Instagram
                        </span>
                        <span className="text-xs text-white/65">
                          {t.form.personalIgLabel}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-palm" />
                  </a>
                </li>

                <li>
                  <a
                    href={SITE.linkedinCompany}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-palm/50 hover:bg-white/[0.05]"
                  >
                    <span className="flex items-center gap-3">
                      <LinkedinIcon className="h-4 w-4 text-palm" />
                      <span>
                        <span className="block font-display text-xs font-medium text-white">
                          LinkedIn
                        </span>
                        <span className="text-xs text-white/65">
                          {t.form.agencyLinkedinLabel}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-palm" />
                  </a>
                </li>

                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-palm/50 hover:bg-white/[0.05]"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-palm" />
                      <span>
                        <span className="block font-display text-xs font-medium text-white">
                          E-mail
                        </span>
                        <span className="text-xs text-white/65">
                          {SITE.email}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-palm" />
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-logo-white.webp"
              alt="Palmwave"
              width={460}
              height={320}
              loading="lazy"
              decoding="async"
              className="h-8 w-auto object-contain opacity-90"
            />
            <span className="h-4 w-px bg-white/15" />
            <span className="text-xs text-white/60">{t.footer.tagline}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/65">
            <nav aria-label="Company and Legal" className="flex flex-wrap items-center gap-4">
              <Link href="/about" className="transition hover:text-palm">
                About
              </Link>
              <Link href="/contact" className="transition hover:text-palm">
                Contact
              </Link>
              <Link href="/privacy" className="transition hover:text-palm">
                Privacy
              </Link>
              <Link href="/terms" className="transition hover:text-palm">
                Terms
              </Link>
            </nav>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <p className="text-xs text-white/55">{t.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
