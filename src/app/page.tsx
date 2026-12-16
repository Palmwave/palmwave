import Navbar from "@/components/Navbar";
import MusicPlayer from "@/components/MusicPlayer";
import {
  Hero,
  Identity,
  Pillars,
  Story,
  Network,
  Gallery,
  ContactFooter,
} from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Identity />
      <Pillars />
      <Story />
      <Network />
      <Gallery />
      <ContactFooter />
      <MusicPlayer />
    </main>
  );
}
