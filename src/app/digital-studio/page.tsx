import type { Metadata } from "next";
import FutureShell, { H2 } from "@/components/FutureShell";
import MediaBlueprint from "@/components/MediaBlueprint";
import RosterForm from "@/components/RosterForm";

export const metadata: Metadata = {
  title: "Palmwave Digital Studio",
  robots: { index: false, follow: false },
};

export default function DigitalStudio() {
  return (
    <FutureShell
      eyebrow="Palmwave · Creative Marketing & Full-Stack Studio"
      title="Strategy with creativity, lightness & real execution."
      intro="Connecting identity with technology: full-stack web apps, workflow automation (n8n), AI solutions, and brand positioning for coastal and global ventures."
    >
      <section>
        <MediaBlueprint
          id="PLACEHOLDER-DS-01"
          format="16:9 Screen Mockup / Video"
          aspect="aspect-video"
          video
          resolution="1920×1080 px · MP4 screen recording 20–40s or PNG mockup"
          brief="Clean screen recording of an automated workflow (n8n/AI) or a custom website built for a client. Hide any private data."
        />
      </section>

      <section className="grid items-center gap-10 md:grid-cols-2">
        <MediaBlueprint
          id="PLACEHOLDER-DS-02"
          format="4:5 Candid Photo"
          aspect="aspect-[4/5]"
          resolution="2400×3000 px · JPG/WebP"
          brief="Working remotely: laptop setup in a coastal hospitality environment (pousada, beach bar, terrace). Candid, natural light."
        />
        <div className="space-y-8">
          <div>
            <H2>What we build at Palmwave</H2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-graphite/80 sm:text-base">
              <li>• Full-stack websites, web apps & sharp digital positioning</li>
              <li>• n8n workflow automation & AI solutions for lean teams</li>
              <li>• Brand identity manuals, visual direction & social strategy</li>
            </ul>
          </div>

          {/* Selected Case Blueprint from Brand Portfolio */}
          <div className="rounded-2xl border border-deep/10 bg-mist p-6">
            <span className="font-display text-[11px] font-semibold uppercase tracking-widest text-palm">
              Selected Preá Case • Brand & Social Positioning
            </span>
            <h3 className="mt-1.5 font-display text-lg font-semibold text-deep">
              Kite4Friends · Preá Kitesurfing Community & School
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-graphite/75">
              End-to-end digital foundation: brand manual, tone of voice, Instagram positioning, and weekly Reels storytelling highlighting methodology, Duotone gear, instructors, and the Preá wind lifestyle.
            </p>
          </div>
        </div>
      </section>

      <section id="roster">
        <H2>Join the Talent Roster</H2>
        <RosterForm />
      </section>
    </FutureShell>
  );
}
