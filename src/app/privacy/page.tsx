import type { Metadata } from "next";
import InfoPageShell from "@/components/InfoPageShell";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for palmwave.com.br — minimal data collection, zero invasive tracking cookies, and LGPD/GDPR transparency.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <InfoPageShell
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      intro="Palmwave respects your privacy and follows privacy-by-design principles aligned with Brazil's LGPD (Lei nº 13.709/2018) and the EU GDPR."
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          1. Data Collection & Storage
        </h2>
        <p>
          <strong>palmwave.com.br</strong> does not use third-party advertising
          trackers, cross-site tracking cookies, or hidden databases to store
          visitor form submissions. The only local browser storage used is a
          single preference key (<code>lang</code>) in <code>localStorage</code>{" "}
          to remember your chosen interface language.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          2. Contact & Briefing Submissions
        </h2>
        <p>
          When you submit the contact briefing form, your browser composes a
          message that you voluntarily send through WhatsApp (
          <code>wa.me</code>) or your own email client (<code>mailto:</code>).
          Information shared over WhatsApp or email is used solely to respond to
          your inquiry and deliver requested services.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          3. Your Rights & Data Controller
        </h2>
        <p>
          You may request access, correction, or deletion of any personal
          information you have shared directly with {SITE.brandName} by emailing{" "}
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
