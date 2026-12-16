import type { Metadata } from "next";
import Link from "next/link";
import InfoPageShell from "@/components/InfoPageShell";
import { SITE, waLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Official contact channels for Palmwave and Jhonanthan Phillips — email, WhatsApp, LinkedIn, and Preá / Jericoacoara base.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <InfoPageShell
      eyebrow="Official Channels"
      title="Contact Palmwave & Jhonanthan Phillips"
      intro="Direct communication in Portuguese or English for digital projects, AI & n8n automation, kitesurfing coaching, and trusted local guidance in Preá and Jericoacoara."
    >
      <section className="grid gap-4 sm:grid-cols-2">
        <a
          href={`mailto:${SITE.email}`}
          className="rounded-2xl border border-deep/10 bg-mist p-6 transition hover:border-palm"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-deep/60">
            Email
          </p>
          <p className="mt-1 font-display text-base font-semibold text-deep">
            {SITE.email}
          </p>
        </a>

        <a
          href={waLink("Hi Jhonanthan! I found your contact page on palmwave.com.br.")}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-deep/10 bg-mist p-6 transition hover:border-palm"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-deep/60">
            WhatsApp
          </p>
          <p className="mt-1 font-display text-base font-semibold text-deep">
            {SITE.whatsappDisplay}
          </p>
        </a>

        <a
          href={SITE.linkedinCompany}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-deep/10 bg-mist p-6 transition hover:border-palm"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-deep/60">
            LinkedIn — Company
          </p>
          <p className="mt-1 font-display text-base font-semibold text-deep">
            Palmwave (/company/palmwaveon)
          </p>
        </a>

        <a
          href={SITE.linkedin}
          target="_blank"
          rel="author noopener noreferrer"
          className="rounded-2xl border border-deep/10 bg-mist p-6 transition hover:border-palm"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-deep/60">
            LinkedIn — Founder
          </p>
          <p className="mt-1 font-display text-base font-semibold text-deep">
            {SITE.linkedinHandle}
          </p>
        </a>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          Base Location & Smart Briefing
        </h2>
        <p>
          <strong>Location:</strong> {SITE.locationLabel} (operating remotely
          worldwide).
        </p>
        <p>
          To send a structured project or trip briefing directly, use the{" "}
          <Link
            href="/#contact"
            className="font-medium text-deep underline decoration-palm underline-offset-4"
          >
            interactive briefing form on the homepage
          </Link>
          .
        </p>
      </section>
    </InfoPageShell>
  );
}
