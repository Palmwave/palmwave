import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

export default function FutureShell({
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
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ENABLE_FUTURE_PAGES !== "true"
  ) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-graphite">
      <div className="bg-deep px-6 py-2.5 text-center font-display text-xs font-medium text-white">
        <span className="text-palm">PHASE 2 PREVIEW</span> · Unlinked from public V1 navigation. Dashed boxes are Visual Media Blueprints.
      </div>
      <div className="mx-auto max-w-6xl px-6 py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-3 font-display text-sm font-medium text-deep/75 transition hover:text-deep"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/palmwave-logo.webp" alt="Palmwave" width={460} height={320} className="h-8 w-auto" />
          <span className="text-xs text-graphite/50">← Back to V1 Landing</span>
        </Link>

        <div className="mt-12 flex items-center gap-3">
          <span className="h-px w-6 bg-palm" />
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-deep/70">
            {eyebrow}
          </p>
        </div>

        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-deep sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite/75 sm:text-lg">
          {intro}
        </p>
        <div className="mt-16 space-y-20">{children}</div>
      </div>
    </main>
  );
}

export const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight text-deep sm:text-3xl">
    {children}
  </h2>
);
