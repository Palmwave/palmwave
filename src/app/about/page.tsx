import type { Metadata } from "next";
import Link from "next/link";
import InfoPageShell from "@/components/InfoPageShell";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Palmwave & Jhonanthan Phillips",
  description:
    "About Palmwave and founder Jhonanthan Phillips: full-stack web engineering, n8n automation, AI solutions, kitesurfing instruction, and trusted local guidance in Preá & Jericoacoara, Brazil.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InfoPageShell
      eyebrow="About Palmwave"
      title="Connecting People, Business & Experiences · From Preá to the World."
      intro="Palmwave is a creative digital studio, full-stack web & AI consultancy, and coastal ecosystem hub founded by Jhonanthan Phillips in Praia do Preá (Cruz, Ceará, Brazil), adjacent to Jericoacoara National Park."
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          Founder & Background
        </h2>
        <p>
          <strong>{SITE.founderName}</strong> is a Brazilian full-stack web
          developer, digital strategist, kitesurfing instructor, and electronic
          music curator with academic roots in Social Sciences at the{" "}
          <strong>Universidade Federal do Ceará (UFC)</strong>. Based in{" "}
          {SITE.locationLabel}, he bridges international founders, travelers,
          and coastal ventures with reliable digital execution and authentic
          local presence.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          Four Core Pillars
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Full-Stack Tech, AI & Digital Strategy:</strong> Custom
            Next.js, TypeScript, and Python web applications, n8n workflow
            automation, AI integrations, and brand positioning for lean teams
            worldwide.
          </li>
          <li>
            <strong>Kitesurfing & Coastal Trips:</strong> Safety-first
            kitesurfing instruction, wind and tide reading, and guided
            downwinders across Preá, Barrinha, Jericoacoara, and Tatajuba.
          </li>
          <li>
            <strong>Preá, Barrinha, Jeri & Tatajuba Local Guidance:</strong>{" "}
            Vetted 4x4 transfers, trusted accommodations, land opportunities,
            and bilingual Portuguese/English support for visitors and investors.
          </li>
          <li>
            <strong>Electronic Music & Hospitality:</strong> Music curation, DJ
            sets, and hospitality operations across coastal venues.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-deep">
          Official Verification & Contact
        </h2>
        <p>
          Reach out directly via our{" "}
          <Link href="/contact" className="font-medium text-deep underline decoration-palm underline-offset-4">
            Contact page
          </Link>{" "}
          or verify official profiles on{" "}
          <a
            href={SITE.linkedinCompany}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-deep underline decoration-palm underline-offset-4"
          >
            LinkedIn (Palmwave)
          </a>{" "}
          and{" "}
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="author noreferrer"
            className="font-medium text-deep underline decoration-palm underline-offset-4"
          >
            LinkedIn (Jhonanthan Phillips)
          </a>
          .
        </p>
      </section>
    </InfoPageShell>
  );
}
