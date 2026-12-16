import type { Metadata } from "next";
import FutureShell, { H2 } from "@/components/FutureShell";
import MediaBlueprint from "@/components/MediaBlueprint";

export const metadata: Metadata = { title: "Kite Trips & Global Coaching", robots: { index: false, follow: false } };

export default function KiteTrips() {
  return (
    <FutureShell eyebrow="Kite Trips & Global Coaching" title="Ride the best of Preá, with someone who knows every sandbar." intro="Coaching, water safety and curated downwind trips for riders from around the world.">
      <section>
        <MediaBlueprint id="PLACEHOLDER-KT-01" format="16:9 Drone Video | 4K Loop" aspect="aspect-video" video resolution="3840×2160 · MP4/H.264 · 10–20s seamless loop · under 15 MB web cut" brief="Aerial drone shot tracking riders downwind along sandbars and lagoons. Low altitude, side-on tracking, golden light if possible." />
      </section>

      <section className="grid items-center gap-10 md:grid-cols-2">
        <MediaBlueprint id="PLACEHOLDER-KT-02" format="4:5 Portrait Photo" aspect="aspect-[4/5]" resolution="2400×3000 px · JPG/WebP · min 300 KB" brief="Jhonanthan coaching a student on the beach or setting up gear, with clear ocean behind. Natural candid moment, faces visible." />
        <div>
          <H2>Coaching that keeps you safe and progressing</H2>
          <ul className="space-y-2 text-graphite/80">
            <li>• Beginner to advanced, private or small group</li>
            <li>• Water safety briefing and local conditions</li>
            <li>• Gear guidance and spot navigation</li>
            <li>• Custom international kite trips</li>
          </ul>
        </div>
      </section>

      <section>
        <H2>Destination highlights</H2>
        <div className="grid gap-4 sm:grid-cols-3">
          <MediaBlueprint id="PLACEHOLDER-KT-03a" format="1:1 Square Grid x3" aspect="aspect-square" resolution="1600×1600 px · JPG/WebP" brief="Preá lagoons: turquoise, shallow, flat water with riders." />
          <MediaBlueprint id="PLACEHOLDER-KT-03b" format="1:1 Square Grid x3" aspect="aspect-square" resolution="1600×1600 px · JPG/WebP" brief="Downwind arrival: group landing on the beach after the run." />
          <MediaBlueprint id="PLACEHOLDER-KT-03c" format="1:1 Square Grid x3" aspect="aspect-square" resolution="1600×1600 px · JPG/WebP" brief="Local cultural immersion: food, village life, people." />
        </div>
      </section>

      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <H2>The vibe of a trip</H2>
          <p className="text-graphite/80">Group energy, boat support and sunset sessions: the behind-the-scenes of what a week with us feels like.</p>
        </div>
        <MediaBlueprint id="PLACEHOLDER-KT-04" format="9:16 Vertical Reel" aspect="aspect-[9/16]" video className="max-w-xs justify-self-center" resolution="1080×1920 px · MP4 · 15–30s" brief="Behind-the-scenes clip of group energy, boat support and a sunset session. Quick cuts, ambient sound." />
      </section>
    </FutureShell>
  );
}
