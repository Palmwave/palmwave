// ---- Official Palmwave & Jhonanthan Phillips Contact Configuration ----
export const SITE = {
  brandName: "Palmwave",
  founderName: "Jhonanthan Phillips",
  whatsapp: "5588988652118",
  whatsappDisplay: "+55 (88) 98865-2118",
  linkedin: "https://www.linkedin.com/in/jhonanthan-phillips/",
  linkedinHandle: "Jhonanthan Phillips",
  instagramPersonal: "https://www.instagram.com/menezesphill/",
  instagramPersonalHandle: "@menezesphill",
  instagram: "https://www.instagram.com/palmwave.ag",
  instagramHandle: "@palmwave.ag",
  email: "contato@palmwave.com.br",
  // Drop an MP3 loop at /public/audio/prea-vibes.mp3
  audioSrc: "/audio/prea-vibes.mp3",
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
