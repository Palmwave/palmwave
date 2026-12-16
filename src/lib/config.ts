// ---- Official Palmwave & Jhonanthan Phillips Contact Configuration ----
// Edit WhatsApp digits below (international format, digits only, e.g. "5588999999999")
export const SITE = {
  brandName: "Palmwave",
  founderName: "Jhonanthan Phillips",
  whatsapp: "5588999999999",
  instagram: "https://www.instagram.com/palmwave.ag",
  instagramHandle: "@palmwave.ag",
  email: "contato@palmwave.com.br",
  // Drop an MP3 loop at /public/audio/prea-vibes.mp3
  audioSrc: "/audio/prea-vibes.mp3",
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
