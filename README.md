# Palmwave • Jhonanthan Phillips · Global Portfolio & Ecosystem Hub

Website oficial e hub global de **Jhonanthan Phillips & Palmwave** (Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS + i18n em 7 idiomas: `EN`, `PT`, `DE`, `FR`, `ES`, `IT`, `NL`).

## Identidade Visual (Manual da Marca Palmwave)
- **Cores:** Azul Neon Palmwave (`#6EC1E4`), Azul Profundo (`#1B3147`), Branco (`#FFFFFF`) e Cinza Escuro (`#2B2B2B`)
- **Tipografia:** `Poppins` (títulos e destaques) + `Inter` (interface e leitura)
- **Ativos Oficiais:** `public/brand/` (`palmwave-logo.png`, `palmwave-logo-white.png`, `palmwave-icon.png` + variantes e favicon em `src/app/icon.png`)

## Configuração Rápida antes do Deploy
1. **Canais Oficiais (`src/lib/config.ts`):**
   - WhatsApp: `+55 (88) 98865-2118`
   - LinkedIn Pessoal: `https://www.linkedin.com/in/jhonanthan-phillips/` | LinkedIn Palmwave: `https://www.linkedin.com/company/palmwaveon`
   - Instagram Pessoal: `@menezesphill`
   - E-mail: `contato@palmwave.com.br`
2. **Mídias da Landing Page V1 (`public/media/`):**
   - `public/media/MEDIA-HERO-01.jpg` (Foto principal Hero `4:5` ou `16:9`)
   - `public/media/MEDIA-V1-01.jpg` até `MEDIA-V1-04.jpg` (Galeria Visual)
3. **Player Ambiental (`public/audio/`):**
   - `public/audio/prea-vibes.mp3` (Loop de áudio para o botão flutuante *Preá Vibes • Listen*)

## Rotas
- **Fase 1 (Pública em Produção):** `/` (`src/app/page.tsx`)
- **Fase 2 (Esqueleto construído e oculto em produção via `src/components/FutureShell.tsx`):**
  - `/kite-trips`
  - `/prea-hub`
  - `/digital-studio` (inclui showcase *Kite4Friends* + formulário *Talent Roster*)
  - `/sound-gallery`
  - Para liberar as páginas da Fase 2 em produção no futuro, defina a variável de ambiente `ENABLE_FUTURE_PAGES=true`.

## Comandos Locais & GitHub
```bash
npm install
npm run dev
npm run build
```

Para subir no seu GitHub:
```bash
git init
git add .
git commit -m "feat: initial Palmwave & Jhonanthan Phillips V1 ecosystem hub"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```
