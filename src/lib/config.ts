// ---- Official Palmwave & Jhonanthan Phillips Public Configuration ----
// NOTE: Never place secrets, passwords, or private API tokens in this file.
export const SITE = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://palmwave.com.br",
  brandName: "Palmwave",
  founderName: "Jhonanthan Phillips",
  locationLabel: "Preá, Cruz — Ceará, Brasil",
  geo: {
    latitude: -2.8125,
    longitude: -40.4158,
    locality: "Preá, Cruz",
    region: "CE",
    country: "BR",
  },
  whatsapp: "5588988652118",
  whatsappDisplay: "+55 (88) 98865-2118",
  linkedin: "https://www.linkedin.com/in/jhonanthan-phillips/",
  linkedinHandle: "Jhonanthan Phillips",
  linkedinCompany: "https://www.linkedin.com/company/palmwaveon",
  linkedinCompanyHandle: "Palmwave",
  instagramPersonal: "https://www.instagram.com/menezesphill/",
  instagramPersonalHandle: "@menezesphill",
  email: "contato@palmwave.com.br",
  // Drop an MP3 loop at /public/audio/prea-vibes.mp3
  audioSrc: "/audio/prea-vibes.mp3",
  lastUpdated: "2026-12-16",
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
