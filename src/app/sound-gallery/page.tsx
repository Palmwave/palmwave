import type { Metadata } from "next";
import FutureShell, { H2 } from "@/components/FutureShell";
import MediaBlueprint from "@/components/MediaBlueprint";

export const metadata: Metadata = { title: "Sound Gallery", robots: { index: false, follow: false } };

const grid = [
  { id: "PLACEHOLDER-SG-02a", format: "16:9 Drone Shot (1 of 2)", aspect: "aspect-video", res: "2400×1350 px", brief: "Drone shot: coastline or kite spot at golden hour.", span: "md:col-span-2" },
  { id: "PLACEHOLDER-SG-02b", format: "16:9 Drone Shot (2 of 2)", aspect: "aspect-video", res: "2400×1350 px", brief: "Drone shot: lagoon, dunes or village from above.", span: "md:col-span-2" },
  { id: "PLACEHOLDER-SG-02c", format: "4:5 Water Action (1 of 2)", aspect: "aspect-[4/5]", res: "2000×2500 px", brief: "Water action: rider mid-jump or carving, sharp and bright.", span: "" },
  { id: "PLACEHOLDER-SG-02d", format: "4:5 Water Action (2 of 2)", aspect: "aspect-[4/5]", res: "2000×2500 px", brief: "Water action: wing/kite close-up with spray.", span: "" },
  { id: "PLACEHOLDER-SG-02e", format: "4:5 Event/Hospitality (1 of 2)", aspect: "aspect-[4/5]", res: "2000×2500 px", brief: "Event vibe: crowd, lights and dancing at sunset.", span: "" },
  { id: "PLACEHOLDER-SG-02f", format: "4:5 Event/Hospitality (2 of 2)", aspect: "aspect-[4/5]", res: "2000×2500 px", brief: "Hospitality vibe: bar, drinks, warm interiors.", span: "" },
];

export default function SoundGallery() {
  return (
    <FutureShell eyebrow="Music, Events & Visual Archive" title="Sunsets, selections & stories." intro="Electronic music curation, DJ sets and event production, plus a visual archive of life in Preá.">
      <section>
        <MediaBlueprint id="PLACEHOLDER-SG-01" format="16:9 Video Embed" aspect="aspect-video" video resolution="1920×1080 px · YouTube/Vimeo/SoundCloud embed or MP4" brief="Live DJ set or sunset electronic music session clip. 30–90s highlight with good audio." />
      </section>

      <section>
        <H2>Visual archive</H2>
        <div className="grid gap-4 md:grid-cols-4">
          {grid.map((g) => (
            <div key={g.id} className={g.span}>
              <MediaBlueprint id={g.id} format={`Mixed Masonry Grid x6 | ${g.format}`} aspect={g.aspect} resolution={g.res} brief={g.brief} />
            </div>
          ))}
        </div>
      </section>
    </FutureShell>
  );
}
