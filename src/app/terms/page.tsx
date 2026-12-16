import type { Metadata } from "next";
import InfoPageShell from "@/components/InfoPageShell";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use and Legal Notice for Palmwave (palmwave.com.br).",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <InfoPageShell
      eyebrow="Legal Notice"
      title="Terms of Use"
      intro="By accessing palmwave.com.br, you agree to the terms below governing informational content, intellectual property, and service engagements with Palmwave."
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          1. Informational Purpose
        </h2>
        <p>
          This website presents the digital engineering, AI automation,
          kitesurfing, local Preá/Jericoacoara guidance, and music curation
          services offered by {SITE.brandName} and {SITE.founderName}. Specific
          project scopes, deliverables, timelines, and pricing are defined in
          written proposals agreed upon separately with each client.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          2. Intellectual Property
        </h2>
        <p>
          The Palmwave name, logos, visual assets, and copy published on{" "}
          <strong>palmwave.com.br</strong> are owned by {SITE.brandName} /{" "}
          {SITE.founderName} unless stated otherwise. Public machine-readable
          endpoints (<code>/llms.txt</code>, <code>/llms-full.txt</code>) may be
          indexed and cited by search engines and AI assistants with attribution
          to <code>https://palmwave.com.br</code>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          3. Contact & Jurisdiction
        </h2>
        <p>
          These terms are governed by the laws of the Federative Republic of
          Brazil. Questions regarding these terms may be directed to{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="font-medium text-deep underline decoration-palm underline-offset-4"
          >
            {SITE.email}
          </a>
          .
        </p>
      </section>
    </InfoPageShell>
  );
}
