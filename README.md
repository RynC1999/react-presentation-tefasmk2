# Beyond AI — TEFA Presentation

Web presentation "Beyond AI: Exploring the Future of Technology & Digital Transformation" untuk Teaching Factory (TEFA) SMK Negeri 2 Pekanbaru, 9 Desember 2026.

Dibangun dengan React, Reveal.js, TypeScript, dan Vite. Format 16:9.

## Tech Stack

- React 19
- Reveal.js 6
- TypeScript
- Vite

## Menjalankan

```bash
npm install
npm run dev
```

## Scripts

| Command | Fungsi |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Typecheck + build ke `dist/` |
| `npm run preview` | Preview hasil build |

## Struktur

```
src/
  App.tsx, main.tsx     Entry & inisialisasi Reveal
  content/              Data slide, speaker notes, prompt demo
  components/           Layout dan komponen UI
  slides/               Render slide
  theme/                Design token & override Reveal
  assets/               Gambar era & logo teknologi
docs/                   Dokumentasi internal (rundown, design system, checklist)
```

## Konten

Edit isi slide di `src/content/slides.ts`, catatan pembicara di `src/content/speaker.ts`.
