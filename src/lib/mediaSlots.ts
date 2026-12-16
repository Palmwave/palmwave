export type MediaSlotKind = "poster-and-video" | "video-veil" | "audio";

export interface MediaSlotDefinition {
  id: string;
  group: string;
  title: string;
  kind: MediaSlotKind;
  aspectLabel: string;
  /** Target canvas WebP output width & height */
  targetWidth: number;
  targetHeight: number;
  defaultPoster?: string;
  defaultVideo?: string;
  defaultAudio?: string;
  defaultBadge?: string;
}

export interface MediaSlotOverride {
  poster?: string;
  video?: string;
  audio?: string;
  badge?: string;
  updatedAt?: string;
}

export interface ResolvedMediaSlot extends MediaSlotDefinition {
  poster?: string;
  video?: string;
  audio?: string;
  badge?: string;
  isCustomized: boolean;
  updatedAt?: string;
}

export const MEDIA_SLOTS: MediaSlotDefinition[] = [
  {
    id: "hero",
    group: "1. Hero Principal (#top)",
    title: "Quadro Editorial Principal (Jhonanthan / Preá)",
    kind: "poster-and-video",
    aspectLabel: "4:5 Retrato",
    targetWidth: 1200,
    targetHeight: 1500,
    defaultPoster: "/media/posters/jhonanthan-kitesurf-carving-spray.webp",
    defaultVideo: "/media/clips/prea-kite-crew-good-energy.mp4",
    defaultBadge: "PREÁ • LIVE",
  },
  {
    id: "identity",
    group: "2. A Identidade (#philosophy)",
    title: "Véu de Vídeo no Hover (Palmeiras ao Vento)",
    kind: "video-veil",
    aspectLabel: "16:9 Fundo",
    targetWidth: 1280,
    targetHeight: 720,
    defaultPoster: "/media/posters/palm-leaves-swaying-trade-wind.webp",
    defaultVideo: "/media/clips/palm-leaves-swaying-trade-wind.mp4",
  },
  {
    id: "pillar-01",
    group: "3. Quatro Pilares (#pillars)",
    title: "Pilar 01 · Tech Full-Stack, IA & Estratégia Digital",
    kind: "video-veil",
    aspectLabel: "16:9 Card Hover",
    targetWidth: 1280,
    targetHeight: 720,
    defaultPoster: "/media/posters/drone-live-coastal-telemetry.webp",
    defaultVideo: "/media/clips/drone-live-coastal-telemetry.mp4",
  },
  {
    id: "pillar-02",
    group: "3. Quatro Pilares (#pillars)",
    title: "Pilar 02 · Kitesurf, Downwinds & Kite Trips",
    kind: "video-veil",
    aspectLabel: "16:9 Card Hover",
    targetWidth: 1280,
    targetHeight: 720,
    defaultPoster: "/media/posters/turquoise-lagoon-kitesurf-session.webp",
    defaultVideo: "/media/clips/turquoise-lagoon-kitesurf-session.mp4",
  },
  {
    id: "pillar-03",
    group: "3. Quatro Pilares (#pillars)",
    title: "Pilar 03 · Preá, Barrinha, Jeri & Tatajuba (Terrenos & Suporte)",
    kind: "video-veil",
    aspectLabel: "16:9 Card Hover",
    targetWidth: 1280,
    targetHeight: 720,
    defaultPoster: "/media/posters/emerald-sea-white-dunes-coast.webp",
    defaultVideo: "/media/clips/emerald-sea-white-dunes-coast.mp4",
  },
  {
    id: "pillar-04",
    group: "3. Quatro Pilares (#pillars)",
    title: "Pilar 04 · Música Eletrônica & Cultura",
    kind: "video-veil",
    aspectLabel: "16:9 Card Hover",
    targetWidth: 1280,
    targetHeight: 720,
    defaultPoster: "/media/posters/dj-booth-electronic-vibe-under-palms.webp",
    defaultVideo: "/media/clips/dj-booth-electronic-vibe-under-palms.mp4",
  },
  {
    id: "story-01",
    group: "4. Trajetória & Experiência (#story)",
    title: "Capítulo 01 · Fundador & Full-Stack (Palmwave)",
    kind: "poster-and-video",
    aspectLabel: "16:10 Horizontal",
    targetWidth: 960,
    targetHeight: 600,
    defaultPoster: "/media/posters/beachfront-lounge-ocean-breeze.webp",
    defaultVideo: "/media/clips/beachfront-lounge-ocean-breeze.mp4",
    defaultBadge: "01 • PALMWAVE",
  },
  {
    id: "story-02",
    group: "4. Trajetória & Experiência (#story)",
    title: "Capítulo 02 · Instrutor de Kitesurf & Operações",
    kind: "poster-and-video",
    aspectLabel: "16:10 Horizontal",
    targetWidth: 960,
    targetHeight: 600,
    defaultPoster: "/media/posters/beach-kitesurf-coaching-safety.webp",
    defaultVideo: "/media/clips/beach-kitesurf-coaching-safety.mp4",
    defaultBadge: "02 • KITE COACHING",
  },
  {
    id: "story-03",
    group: "4. Trajetória & Experiência (#story)",
    title: "Capítulo 03 · Hospitalidade, Eventos & Música",
    kind: "poster-and-video",
    aspectLabel: "16:10 Horizontal",
    targetWidth: 960,
    targetHeight: 600,
    defaultPoster: "/media/posters/live-dj-cdj-tropical-night.webp",
    defaultVideo: "/media/clips/live-dj-cdj-tropical-night.mp4",
    defaultBadge: "03 • SOUND & EVENTS",
  },
  {
    id: "story-04",
    group: "4. Trajetória & Experiência (#story)",
    title: "Capítulo 04 · Base Acadêmica, Técnica & Navegação Local",
    kind: "poster-and-video",
    aspectLabel: "16:10 Horizontal",
    targetWidth: 960,
    targetHeight: 600,
    defaultPoster: "/media/posters/offroad-4x4-beach-dune-expedition.webp",
    defaultVideo: "/media/clips/offroad-4x4-beach-dune-expedition.mp4",
    defaultBadge: "04 • LOCAL NAVIGATION",
  },
  {
    id: "network",
    group: "5. Conexões / Rede (#network)",
    title: "Banner Construa Comigo (Pôr do Sol & Comunidade)",
    kind: "video-veil",
    aspectLabel: "16:9 Banner Hover",
    targetWidth: 1280,
    targetHeight: 720,
    defaultPoster: "/media/posters/sunset-downwind-community-horizon.webp",
    defaultVideo: "/media/clips/sunset-downwind-community-horizon.mp4",
  },
  {
    id: "gallery-01",
    group: "6. Galeria Visual (#gallery)",
    title: "Galeria Card 01 · Sessões de Downwind / Pôr do Sol",
    kind: "poster-and-video",
    aspectLabel: "4:5 Retrato",
    targetWidth: 960,
    targetHeight: 1200,
    defaultPoster: "/media/posters/golden-mirror-tide-sunset-kites.webp",
    defaultVideo: "/media/clips/golden-mirror-tide-sunset-kites.mp4",
    defaultBadge: "KITE • SUNSET",
  },
  {
    id: "gallery-02",
    group: "6. Galeria Visual (#gallery)",
    title: "Galeria Card 02 · Lagoas",
    kind: "poster-and-video",
    aspectLabel: "1:1 Quadrado",
    targetWidth: 960,
    targetHeight: 960,
    defaultPoster: "/media/posters/flatwater-lagoon-kites-blue-sky.webp",
    defaultVideo: "/media/clips/flatwater-lagoon-kites-blue-sky.mp4",
    defaultBadge: "LAGOONS",
  },
  {
    id: "gallery-03",
    group: "6. Galeria Visual (#gallery)",
    title: "Galeria Card 03 · Hora Dourada / Píer",
    kind: "poster-and-video",
    aspectLabel: "1:1 Quadrado",
    targetWidth: 960,
    targetHeight: 960,
    defaultPoster: "/media/posters/tranquil-wooden-pier-golden-dusk.webp",
    defaultVideo: "/media/clips/tranquil-wooden-pier-golden-dusk.mp4",
    defaultBadge: "PREÁ • TATAJUBA",
  },
  {
    id: "gallery-04",
    group: "6. Galeria Visual (#gallery)",
    title: "Galeria Card 04 · Cultura, Eventos & Vibe",
    kind: "poster-and-video",
    aspectLabel: "4:5 Retrato",
    targetWidth: 960,
    targetHeight: 1200,
    defaultPoster: "/media/posters/night-fire-art-cultural-celebration.webp",
    defaultVideo: "/media/clips/night-fire-art-cultural-celebration.mp4",
    defaultBadge: "CULTURE • VIBE",
  },
  {
    id: "ambient-audio",
    group: "7. Player Ambiental (Preá Vibes • Listen)",
    title: "Faixa de Áudio em Loop (MP3)",
    kind: "audio",
    aspectLabel: "Áudio MP3",
    targetWidth: 0,
    targetHeight: 0,
    defaultAudio: "/audio/prea-vibes.mp3",
  },
];

export type ResolvedMediaMap = Record<string, ResolvedMediaSlot>;

export function buildDefaultMediaMap(): ResolvedMediaMap {
  const map: ResolvedMediaMap = {};
  for (const s of MEDIA_SLOTS) {
    map[s.id] = {
      ...s,
      poster: s.defaultPoster,
      video: s.defaultVideo,
      audio: s.defaultAudio,
      badge: s.defaultBadge,
      isCustomized: false,
    };
  }
  return map;
}
