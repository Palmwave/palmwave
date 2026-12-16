import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        palm: "#6EC1E4",     // Azul Neon Palmwave — destaques & logotipo
        deep: "#1B3147",     // Azul Profundo — fundos escuros & contrastes
        deepDark: "#132435", // Tom complementar para degradês suaves
        mist: "#F7FAFC",     // Fundo leve minimalista com respiro
        graphite: "#2B2B2B", // Cinza Escuro — tipografia complementar
      },
      fontFamily: {
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
