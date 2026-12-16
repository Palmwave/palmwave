"use client";

import { useEffect, useState } from "react";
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
import MediaSlot from "./MediaSlot";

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
    <span className="h-px w-6 bg-palm" />
    <p
      className={`font-display text-[11px] font-semibold uppercase tracking-[0.24em] ${
        dark ? "text-palm" : "text-deep/75"
      }`}
    >
      {children}
    </p>
  </div>
);

export function Hero({
  mediaMap = {},
}: {
  mediaMap?: Record<string, boolean>;
}) {
  const { t } = useI18n();
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white px-6 pb-20 pt-36 lg:pb-28 lg:pt-44"
    >
      <div className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full bg-palm/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-deep/10 bg-mist px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-palm" />
            <span className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-deep">
              {t.hero.badge}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-deep sm:text-5xl lg:text-[3.4rem]">
            {t.hero.title}
          </h1>

          <div className="mt-6 flex gap-4">
            <span className="mt-1 hidden w-0.5 shrink-0 rounded-full bg-palm/60 sm:block" />
            <p className="max-w-xl text-base leading-relaxed text-graphite/85 sm:text-[17px]">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-deep px-7 py-3.5 font-display text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-deep/90"
            >
              <MessageCircle className="h-4 w-4 text-palm" />
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#pillars"
              className="inline-flex items-center gap-2 rounded-full border border-deep/15 bg-white px-6 py-3.5 font-display text-sm font-medium text-deep transition hover:border-palm hover:bg-mist"
            >
              {t.hero.ctaSecondary}
              <ArrowRight className="h-4 w-4 text-palm" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs font-medium text-graphite/75">
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="author noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-deep"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-palm" />
              LinkedIn
            </a>
            <span className="h-3 w-px bg-deep/15" />
            <a
              href={SITE.instagramPersonal}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-deep"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-palm" />
              {SITE.instagramPersonalHandle}
            </a>
            <span className="h-3 w-px bg-deep/15" />
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-deep"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-palm" />
              {SITE.instagramHandle}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative">
            <MediaSlot
              slot="MEDIA-HERO-01"
              ratio="aspect-[4/5]"
              label="4:5 / 16:9 · min 2400px"
              hasFile={Boolean(mediaMap["MEDIA-HERO-01"])}
              priority
              alt="Jhonanthan Phillips — Palmwave Preá & Jericoacoara"
              width={1200}
              height={1500}
              className="shadow-xl shadow-deep/10"
            />
            <div className="absolute -bottom-4 left-6 flex items-center gap-2.5 rounded-full border border-deep/10 bg-white px-4 py-2 shadow-sm">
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
                Preá · Jericoacoara · Brasil
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Identity() {
  const { t } = useI18n();
  return (
    <section
      id="philosophy"
      className="relative overflow-hidden bg-gradient-to-b from-deep to-deepDark px-6 py-24 text-white lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(110,193,228,0.14),transparent_55%)]" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-4">
          <div className="inline-flex w-fit items-center rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-6">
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
          </div>
          <div className="mt-8 hidden lg:block">
            <div className="h-20 w-px bg-gradient-to-b from-palm/60 to-transparent" />
          </div>
        </div>

        <div className="lg:col-span-8">
          <Eyebrow dark>{t.identity.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.65rem]">
            {t.identity.title}
          </h2>

          <div className="mt-7 space-y-5 text-base leading-relaxed text-white/80 sm:text-[17px]">
            <p>{t.identity.p1}</p>
            <p>{t.identity.p2}</p>
          </div>

          <blockquote className="mt-10 border-l-2 border-palm pl-6 font-display text-lg font-medium leading-snug text-white sm:text-xl">
            “{t.identity.quote}”
          </blockquote>
        </div>
      </div>
    </section>
  );
}

const pillarIcons = [Code2, Waves, Landmark, Music2];

export function Pillars() {
  const { t } = useI18n();
  const [active, setActive] = useState<number>(0);

  return (
    <section id="pillars" className="bg-white px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Eyebrow>{t.pillars.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl">
            {t.pillars.title}
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {t.pillars.items.map((item, i) => {
            const Icon = pillarIcons[i] ?? Code2;
            const on = active === i;
            return (
              <article
                key={item.num}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`group cursor-pointer rounded-2xl border p-8 transition-all duration-300 ${
                  on
                    ? "border-deep bg-deep text-white shadow-lg shadow-deep/10"
                    : "border-deep/10 bg-white text-deep hover:border-palm/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-xs font-semibold tracking-widest ${
                      on ? "text-palm" : "text-deep/55"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-display text-[11px] font-medium ${
                      on ? "bg-palm/15 text-palm" : "bg-mist text-deep/80"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>

                <div className="mt-7 flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                      on ? "bg-white/10 text-palm" : "bg-mist text-deep"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold leading-snug">
                    {item.title}
                  </h3>
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed sm:text-[15px] ${
                    on ? "text-white/80" : "text-graphite/80"
                  }`}
                >
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const storyIcons = [Code2, Compass, Music2, GraduationCap];

export function Story() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number>(0);

  return (
    <section
      id="story"
      className="border-y border-deep/[0.06] bg-mist px-6 py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>{t.story.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl">
            {t.story.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-graphite/80">
            {t.story.subtitle}
          </p>
          <div className="mt-10 hidden items-center gap-3 lg:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-icon.webp"
              alt=""
              aria-hidden="true"
              width={74}
              height={160}
              loading="lazy"
              decoding="async"
              className="h-12 w-auto opacity-75"
            />
            <span className="h-px w-12 bg-deep/15" />
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="author noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-xs font-medium uppercase tracking-widest text-deep/75 transition hover:text-deep"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-palm" />
              LinkedIn Profile
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <span className="absolute bottom-6 left-6 top-6 hidden w-px bg-palm/45 sm:block" />
          <ol className="space-y-3.5">
            {t.story.highlights.map((item, i) => {
              const Icon = storyIcons[i] ?? Code2;
              const on = open === i;
              return (
                <li
                  key={i}
                  className={`relative rounded-2xl border bg-white transition ${
                    on
                      ? "border-palm shadow-sm"
                      : "border-deep/10 hover:border-deep/25"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(on ? -1 : i)}
                    aria-expanded={on}
                    className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                  >
                    <span
                      className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                        on ? "bg-deep text-palm" : "bg-mist text-deep"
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
                      className={`h-4 w-4 text-deep/50 transition-transform duration-200 ${
                        on ? "rotate-180 text-palm" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-200 ${
                      on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 text-sm leading-relaxed text-graphite/85 sm:pl-[4.5rem] sm:pr-6 sm:text-[15px]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Network() {
  const { t } = useI18n();
  return (
    <section id="network" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-deep via-[#1E3750] to-deepDark p-10 text-white sm:p-16">
          <div className="pointer-events-none absolute -right-8 -top-8 opacity-10">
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

          <div className="relative max-w-2xl">
            <Eyebrow dark>{t.network.eyebrow}</Eyebrow>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {t.network.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-[17px]">
              {t.network.desc}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-palm px-7 py-3.5 font-display text-sm font-semibold text-deep transition hover:bg-white"
              >
                {t.network.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-display text-sm font-medium text-white transition hover:border-palm hover:text-palm"
              >
                <LinkedinIcon className="h-4 w-4 text-palm" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery({
  mediaMap = {},
}: {
  mediaMap?: Record<string, boolean>;
}) {
  const { t } = useI18n();
  const slots = [
    { id: "MEDIA-V1-01", r: "aspect-[4/5]", l: "4:5", w: 1200, h: 1500, off: "" },
    { id: "MEDIA-V1-02", r: "aspect-square", l: "1:1", w: 1200, h: 1200, off: "md:mt-8" },
    { id: "MEDIA-V1-03", r: "aspect-square", l: "1:1", w: 1200, h: 1200, off: "" },
    { id: "MEDIA-V1-04", r: "aspect-[4/5]", l: "4:5", w: 1200, h: 1500, off: "md:mt-8" },
  ];

  return (
    <section className="border-t border-deep/[0.06] bg-white px-6 pb-24 pt-16 lg:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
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
              className="inline-flex items-center gap-2 rounded-full border border-deep/15 px-5 py-2.5 font-display text-xs font-medium text-deep transition hover:border-palm hover:bg-mist"
            >
              <InstagramIcon className="h-4 w-4 text-palm" />
              {SITE.instagramPersonalHandle}
              <ArrowUpRight className="h-3.5 w-3.5 text-deep/60" />
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-deep/15 px-5 py-2.5 font-display text-xs font-medium text-deep transition hover:border-palm hover:bg-mist"
            >
              <InstagramIcon className="h-4 w-4 text-palm" />
              {SITE.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5 text-deep/60" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 items-start gap-4 md:grid-cols-4">
          {slots.map((s, i) => (
            <div key={s.id} className={`group relative ${s.off}`}>
              <MediaSlot
                slot={s.id}
                ratio={s.r}
                label={`${s.l} · min 1600px`}
                hasFile={Boolean(mediaMap[s.id])}
                alt={t.ui.captions?.[i] || s.id}
                width={s.w}
                height={s.h}
                className="transition duration-500 group-hover:scale-[1.015]"
              />
              {t.ui.captions?.[i] && (
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 font-display text-[11px] font-medium text-deep">
                  {t.ui.captions[i]}
                </span>
              )}
            </div>
          ))}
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
        <Eyebrow>{t.faq.eyebrow}</Eyebrow>
        <h2
          id="faq-heading"
          className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl"
        >
          {t.faq.title}
        </h2>

        <div className="mt-10 space-y-3">
          {t.faq.items.map((item, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-2xl border border-deep/10 bg-white px-6 py-5 transition open:border-palm/70 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-deep">
                <span>{item.q}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-deep/50 transition-transform duration-200 group-open:rotate-180 group-open:text-palm" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-graphite/85 sm:text-[15px]">
                {item.a}
              </p>
            </details>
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
      className="bg-gradient-to-b from-deep to-deepDark px-6 pb-12 pt-24 text-white lg:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Eyebrow dark>{t.contact.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.65rem]">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base text-white/75">{t.contact.subtitle}</p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <form
            onSubmit={handleWhatsAppSubmit}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:col-span-8"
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
                    className={`rounded-full border px-4 py-2.5 text-left font-display text-xs font-medium transition ${
                      on
                        ? "border-palm bg-palm text-deep shadow-sm"
                        : "border-white/15 bg-white/[0.03] text-white/90 hover:border-palm/50"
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
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 rounded-full bg-palm px-7 py-3.5 font-display text-sm font-semibold text-deep transition hover:bg-white"
              >
                <Send className="h-4 w-4" />
                {t.contact.cta}
              </button>

              <a
                href={mailHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3.5 font-display text-xs font-medium text-white/85 transition hover:border-palm hover:text-palm"
              >
                <Mail className="h-4 w-4 text-palm" />
                {t.form.emailCta}
              </a>
            </div>
          </form>

          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 lg:col-span-4">
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-palm">
              {t.form.channelsTitle}
            </p>

            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={waLink(t.ui.hello)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition hover:border-palm/50"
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
                  <ArrowUpRight className="h-4 w-4 text-white/45 transition group-hover:text-palm" />
                </a>
              </li>

              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="author noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition hover:border-palm/50"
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
                  <ArrowUpRight className="h-4 w-4 text-white/45 transition group-hover:text-palm" />
                </a>
              </li>

              <li>
                <a
                  href={SITE.instagramPersonal}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition hover:border-palm/50"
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
                  <ArrowUpRight className="h-4 w-4 text-white/45 transition group-hover:text-palm" />
                </a>
              </li>

              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition hover:border-palm/50"
                >
                  <span className="flex items-center gap-3">
                    <InstagramIcon className="h-4 w-4 text-palm" />
                    <span>
                      <span className="block font-display text-xs font-medium text-white">
                        Instagram
                      </span>
                      <span className="text-xs text-white/65">
                        {t.form.agencyIgLabel}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/45 transition group-hover:text-palm" />
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 transition hover:border-palm/50"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-palm" />
                    <span>
                      <span className="block font-display text-xs font-medium text-white">
                        E-mail
                      </span>
                      <span className="text-xs text-white/65">{SITE.email}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/45 transition group-hover:text-palm" />
                </a>
              </li>
            </ul>
          </div>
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
          <p className="text-xs text-white/55">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
