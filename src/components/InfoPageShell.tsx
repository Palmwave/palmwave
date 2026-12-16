import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/config";

export default function InfoPageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white text-graphite">
      <header className="border-b border-deep/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-4xl items-center justify-between px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-3 font-display text-sm font-medium text-deep/80 transition hover:text-deep"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/palmwave-logo.webp"
              alt="Palmwave"
              width={460}
              height={320}
              className="h-8 w-auto"
            />
            <span className="text-xs text-graphite/55">← Home</span>
          </Link>
          <nav aria-label="Company and Legal" className="flex items-center gap-5 text-xs font-medium text-deep/75">
            <Link href="/about" className="transition hover:text-deep">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-deep">
              Contact
            </Link>
            <Link href="/privacy" className="transition hover:text-deep">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-deep">
              Terms
            </Link>
          </nav>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-6 py-16">
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-palm" />
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-deep/70">
            {eyebrow}
          </p>
        </div>

        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-deep sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-graphite/80">
          {intro}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-graphite/85 sm:text-base">
          {children}
        </div>
      </article>

      <footer className="border-t border-deep/10 bg-mist px-6 py-8">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 text-xs text-graphite/70">
          <p>
            {SITE.brandName} · {SITE.founderName} · {SITE.locationLabel}
          </p>
          <p>
            Last updated:{" "}
            <time dateTime={SITE.lastUpdated}>{SITE.lastUpdated}</time>
          </p>
        </div>
      </footer>
    </main>
  );
}
