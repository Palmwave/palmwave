import fs from "node:fs";
import path from "node:path";
import Navbar from "@/components/Navbar";
import MusicPlayer from "@/components/MusicPlayer";
import WebMcpProvider from "@/components/WebMcpProvider";
import type { MediaAsset } from "@/components/MediaSlot";
import {
  Hero,
  WindTicker,
  Identity,
  Pillars,
  Story,
  Network,
  Gallery,
  FAQ,
  ContactFooter,
} from "@/components/Sections";
import { SITE } from "@/lib/config";
import en from "@/locales/en.json";

const SLOTS = [
  "MEDIA-HERO-01",
  "MEDIA-V1-01",
  "MEDIA-V1-02",
  "MEDIA-V1-03",
  "MEDIA-V1-04",
] as const;

const VIDEO_EXTS = ["mp4", "webm"] as const;
const IMAGE_EXTS = ["webp", "jpg", "jpeg", "png"] as const;

function getAvailableMedia(): Record<string, MediaAsset | null> {
  const mediaDir = path.join(process.cwd(), "public", "media");
  const out: Record<string, MediaAsset | null> = {};

  for (const slot of SLOTS) {
    const posterExt = IMAGE_EXTS.find((ext) =>
      fs.existsSync(path.join(mediaDir, `${slot}.${ext}`))
    );
    const videoExt = VIDEO_EXTS.find((ext) =>
      fs.existsSync(path.join(mediaDir, `${slot}.${ext}`))
    );

    if (videoExt) {
      out[slot] = {
        src: `/media/${slot}.${videoExt}`,
        kind: "video",
        poster: posterExt ? `/media/${slot}.${posterExt}` : undefined,
      };
    } else if (posterExt) {
      out[slot] = {
        src: `/media/${slot}.${posterExt}`,
        kind: "image",
      };
    } else {
      out[slot] = null;
    }
  }
  return out;
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE.siteUrl}/#organization`,
      name: SITE.brandName,
      url: SITE.siteUrl,
      logo: `${SITE.siteUrl}/brand/palmwave-logo.png`,
      image: `${SITE.siteUrl}/brand/og-cover.jpg`,
      email: SITE.email,
      telephone: "+55-88-98865-2118",
      founder: { "@id": `${SITE.siteUrl}/#person` },
      description:
        "Palmwave is a creative digital studio, full-stack web & AI consultancy, and Preá / Jericoacoara coastal ecosystem hub founded by Jhonanthan Phillips.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Praia do Preá, Cruz",
        addressRegion: "CE",
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: SITE.geo.latitude,
        longitude: SITE.geo.longitude,
      },
      areaServed: [
        { "@type": "Place", name: "Preá, Cruz, Ceará, Brazil" },
        { "@type": "Place", name: "Barrinha, Acaraú, Ceará, Brazil" },
        { "@type": "Place", name: "Jericoacoara, Ceará, Brazil" },
        { "@type": "Place", name: "Tatajuba, Camocim, Ceará, Brazil" },
        { "@type": "Country", name: "Brazil" },
        { "@type": "Place", name: "Worldwide" },
      ],
      availableLanguage: ["en", "pt-BR", "de", "fr", "es", "it", "nl"],
      sameAs: [SITE.linkedinCompany, SITE.linkedin, SITE.instagramPersonal],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+55-88-98865-2118",
        email: SITE.email,
        contactType: "customer support",
        availableLanguage: ["English", "Portuguese"],
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE.siteUrl}/#person`,
      name: SITE.founderName,
      jobTitle:
        "Founder, Full-Stack Web Developer, Digital Strategist & Kitesurfing Instructor",
      worksFor: { "@id": `${SITE.siteUrl}/#organization` },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universidade Federal do Ceará (UFC)",
      },
      knowsLanguage: ["pt-BR", "en"],
      knowsAbout: [
        "Full-Stack Web Development",
        "Next.js",
        "JavaScript",
        "Python",
        "n8n Workflow Automation",
        "Artificial Intelligence Integrations",
        "Digital Marketing & Brand Positioning",
        "Kitesurfing Instruction & Water Safety",
        "Preá and Jericoacoara Tourism & Local Real Estate Guidance",
        "Electronic Music Curation",
      ],
      homeLocation: {
        "@type": "Place",
        name: "Praia do Preá, Ceará, Brazil",
      },
      url: SITE.siteUrl,
      sameAs: [SITE.linkedin, SITE.linkedinCompany, SITE.instagramPersonal],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.siteUrl}/#website`,
      url: SITE.siteUrl,
      name: "Palmwave • Jhonanthan Phillips",
      publisher: { "@id": `${SITE.siteUrl}/#organization` },
      inLanguage: ["en", "pt", "de", "fr", "es", "it", "nl"],
    },
    {
      "@type": "WebPage",
      "@id": `${SITE.siteUrl}/#webpage`,
      url: SITE.siteUrl,
      name: "Palmwave • Jhonanthan Phillips · Connecting People, Business & Experiences",
      isPartOf: { "@id": `${SITE.siteUrl}/#website` },
      about: { "@id": `${SITE.siteUrl}/#organization` },
      author: { "@id": `${SITE.siteUrl}/#person` },
      datePublished: "2026-01-15",
      dateModified: SITE.lastUpdated,
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.siteUrl}/#faq`,
      mainEntity: en.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function Home() {
  const mediaMap = getAvailableMedia();

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <WebMcpProvider />
      <Navbar />
      <Hero mediaMap={mediaMap} />
      <WindTicker />
      <Identity />
      <Pillars />
      <Story />
      <Network />
      <Gallery mediaMap={mediaMap} />
      <FAQ />
      <ContactFooter />
      <MusicPlayer />
    </main>
  );
}
