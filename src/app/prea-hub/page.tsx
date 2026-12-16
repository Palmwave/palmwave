import type { Metadata } from "next";
import FutureShell, { H2 } from "@/components/FutureShell";
import MediaBlueprint from "@/components/MediaBlueprint";

export const metadata: Metadata = { title: "Preá Hub", robots: { index: false, follow: false } };

export default function PreaHub() {
  return (
    <FutureShell eyebrow="Preá Hub" title="Preá insider: land, safety & local guidance." intro="A trusted local network and honest guidance for foreigners exploring land, business and life in Preá.">
      <section>
        <MediaBlueprint id="PLACEHOLDER-PH-01" format="21:9 Panoramic Drone Photo" aspect="aspect-[21/9]" resolution="5040×2160 px · JPG/WebP" brief="Wide aerial view of the Preá coastline showing wind direction, village layout and landmarks. Shot from ~120 m, clear sky." />
      </section>

      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <H2>Land & trusted local presence</H2>
          <ul className="space-y-2 text-graphite/80">
            <li>• Land and property opportunities</li>
            <li>• Verified local partners and legal contacts</li>
            <li>• On-the-ground inspections</li>
            <li>• Guidance for foreigners arriving in Brazil</li>
          </ul>
        </div>
        <MediaBlueprint id="PLACEHOLDER-PH-02" format="4:3 Photo" aspect="aspect-[4/3]" resolution="2400×1800 px · JPG/WebP" brief="On-the-ground land or property inspection, or a local meeting, showing trusted local presence. Natural light, people visible." />
      </section>

      <section>
        <H2>Safety & local knowledge guide</H2>
        <MediaBlueprint id="PLACEHOLDER-PH-03" format="16:9 Photo/Diagram" aspect="aspect-video" resolution="1920×1080 px · PNG/JPG" brief="Wind & tide conditions visual card: seasons, wind strength/direction, tide windows and safe zones. Clean diagram or annotated photo." />
      </section>
    </FutureShell>
  );
}
