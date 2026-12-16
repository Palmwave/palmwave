"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Compass,
  GraduationCap,
  Instagram,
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
        dark ? "text-palm" : "text-deep/70"
      }`}
    >
      {children}
    </p>
  </div>
);

export function Hero() {
  const { t } = useI18n();
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white px-6 pb-20 pt-36 lg:pb-28 lg:pt-44"
    >
      {/* Soft ambient gradient glow */}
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
            {/* Minimalist vertical line inspired by the Palmwave palm trunk */}
            <span className="mt-1 hidden w-0.5 shrink-0 rounded-full bg-palm/60 sm:block" />
            <p className="max-w-xl text-base leading-relaxed text-graphite/80 sm:text-[17px]">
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
        </div>

        <div className="lg:col-span-5">
          {/* [MEDIA-HERO-01] — Drop /public/media/MEDIA-HERO-01.jpg */}
          <div className="relative">
            <MediaSlot
              slot="MEDIA-HERO-01"
              ratio="aspect-[4/5]"
              label="4:5 / 16:9 · min 2400px"
              className="shadow-xl shadow-deep/10"
            />
            <div className="absolute -bottom-4 left-6 flex items-center gap-2.5 rounded-full border border-deep/10 bg-white px-4 py-2 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/palmwave-icon.png"
                alt=""
                aria-hidden="true"
                className="h-4 w-auto"
              />
              <span className="font-display text-xs font-medium text-deep">
                Preá, Ceará · Brasil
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
        {/* Brand showcase column: negative logo on deep blue with generous breathing space */}
        <div className="flex flex-col justify-between lg:col-span-4">
          <div className="inline-flex w-fit items-center rounded-2xl border border-white/10 bg-white/[0.03] px-7 py-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-logo-white.png"
              alt="Palmwave"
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

          <div className="mt-7 space-y-5 text-base leading-relaxed text-white/75 sm:text-[17px]">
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
              <div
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
                      on ? "text-palm" : "text-deep/40"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-display text-[11px] font-medium ${
                      on
                        ? "bg-palm/15 text-palm"
                        : "bg-mist text-deep/75"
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
                    on ? "text-white/75" : "text-graphite/75"
                  }`}
                >
                  {item.desc}
                </p>
              </div>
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
    <section id="story" className="border-y border-deep/[0.06] bg-mist px-6 py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>{t.story.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl">
            {t.story.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-graphite/75">
            {t.story.subtitle}
          </p>
          {/* Minimal palm symbol watermark */}
          <div className="mt-10 hidden items-center gap-3 lg:flex">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-icon.png"
              alt=""
              aria-hidden="true"
              className="h-12 w-auto opacity-75"
            />
            <span className="h-px w-12 bg-deep/15" />
            <span className="font-display text-xs font-medium uppercase tracking-widest text-deep/50">
              Preá • Worldwide
            </span>
          </div>
        </div>

        {/* Vertical palm-trunk timeline */}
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
                      <span className="block font-display text-xs font-semibold uppercase tracking-wider text-palm">
                        {item.org}
                      </span>
                      <span className="mt-0.5 block font-display text-base font-semibold text-deep sm:text-lg">
                        {item.role}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-deep/45 transition-transform duration-200 ${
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
                      <p className="px-5 pb-6 text-sm leading-relaxed text-graphite/80 sm:pl-[4.5rem] sm:pr-6 sm:text-[15px]">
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
              src="/brand/palmwave-icon-neon.png"
              alt=""
              aria-hidden="true"
              className="h-72 w-auto"
            />
          </div>

          <div className="relative max-w-2xl">
            <Eyebrow dark>{t.network.eyebrow}</Eyebrow>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {t.network.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-[17px]">
              {t.network.desc}
            </p>
            <a
              href={waLink(`${t.ui.hello} ${t.ui.messages[3]}`)}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-palm px-7 py-3.5 font-display text-sm font-semibold text-deep transition hover:bg-white"
            >
              {t.network.cta}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const { t } = useI18n();
  const slots = [
    { id: "MEDIA-V1-01", r: "aspect-[4/5]", l: "4:5", off: "" },
    { id: "MEDIA-V1-02", r: "aspect-square", l: "1:1", off: "md:mt-8" },
    { id: "MEDIA-V1-03", r: "aspect-square", l: "1:1", off: "" },
    { id: "MEDIA-V1-04", r: "aspect-[4/5]", l: "4:5", off: "md:mt-8" },
  ];

  return (
    <section className="border-t border-deep/[0.06] bg-white px-6 pb-24 pt-16 lg:pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{t.gallery.eyebrow}</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl">
              {t.gallery.title}
            </h2>
          </div>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-deep/15 px-5 py-2.5 font-display text-xs font-medium text-deep transition hover:border-palm hover:bg-mist"
          >
            <Instagram className="h-4 w-4 text-palm" />
            {t.gallery.igCta}
            <ArrowUpRight className="h-3.5 w-3.5 text-deep/60" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 items-start gap-4 md:grid-cols-4">
          {slots.map((s, i) => (
            <div key={s.id} className={`group relative ${s.off}`}>
              <MediaSlot
                slot={s.id}
                ratio={s.r}
                label={`${s.l} · min 1600px`}
                className="transition duration-500 group-hover:scale-[1.015]"
              />
              {t.ui.captions?.[i] && (
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 font-display text-[11px] font-medium text-deep backdrop-blur-sm">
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

export function ContactFooter() {
  const { t } = useI18n();
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  const topicMsg = t.ui.messages?.[topic] ?? t.contact.topics[topic];
  const text = [
    t.ui.hello,
    `[${t.contact.topics[topic]}]`,
    topicMsg,
    note,
    name && `— ${name}`,
  ]
    .filter(Boolean)
    .join(" ");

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
          <p className="mt-3 text-base text-white/70">{t.contact.subtitle}</p>
        </div>

        {/* Segmented topic pills (5 topics) */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="radiogroup"
          aria-label={t.contact.title}
        >
          {t.contact.topics.map((label, i) => {
            const on = topic === i;
            return (
              <button
                key={label}
                role="radio"
                aria-checked={on}
                onClick={() => setTopic(i)}
                className={`rounded-full border px-5 py-3 text-left font-display text-xs font-medium transition sm:text-[13px] ${
                  on
                    ? "border-palm bg-palm text-deep shadow-sm"
                    : "border-white/15 bg-white/[0.03] text-white/85 hover:border-palm/50"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.ui.name}
            className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-palm"
          />
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t.ui.note}
            className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-palm"
          />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <a
            href={waLink(text)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-palm px-7 py-3.5 font-display text-sm font-semibold text-deep transition hover:bg-white"
          >
            <Send className="h-4 w-4" />
            {t.contact.cta}
          </a>
          <a
            href={`mailto:${SITE.email}?subject=${encodeURIComponent(
              t.contact.topics[topic]
            )}&body=${encodeURIComponent(text)}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-white/65 transition hover:text-palm"
          >
            <Mail className="h-4 w-4 text-palm" />
            {SITE.email}
          </a>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-white/65 transition hover:text-palm"
          >
            <Instagram className="h-4 w-4 text-palm" />
            {SITE.instagramHandle}
          </a>
        </div>

        {/* Minimalist brand footer bar */}
        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-logo-white.png"
              alt="Palmwave"
              className="h-8 w-auto object-contain opacity-90"
            />
            <span className="h-4 w-px bg-white/15" />
            <span className="text-xs text-white/55">{t.footer.tagline}</span>
          </div>
          <p className="text-xs text-white/45">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
