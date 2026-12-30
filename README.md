# BCS Editorial Hub — 24/7 Free Daily Newspaper Study Companion

A **100% Free** personal BCS & Job Preparation daily newspaper editorial archive and study studio — covering **Bangladesh Bangla**, **Bangladesh English**, and **World Famous English** newspapers, automatically synced twice daily via **GitHub Actions** and published as a static site (see `MIGRATION-FEATURES.md` before deploying).

## Features
- **Date-wise Editorial Archive** across 13 major newspapers (*The Daily Star, The Business Standard, Dhaka Tribune, The Financial Express, প্রথম আলো, বণিক বার্তা, ইত্তেফাক, The Guardian, Al Jazeera, BBC, Dawn, The Economist, NYT*).
- **Automated Daily Sync (7:00 AM & 10:00 PM Bangladesh Time)** via `.github/workflows/daily-sync.yml` (zero server cost, runs even when your PC is off).
- **Bilingual Reading Mode (English + Paragraph-by-Paragraph বাংলা অনুবাদ)**.
- **Click-Any-Word Instant Dictionary** (Bangla meaning, English meaning, Part of Speech, Synonyms, Antonyms, Example + 1-click Save to Personal Word Bank).
- **5-Tab BCS Study Companion**: Bangla & English 2-minute Summary, Exam Vocabulary, Data & Facts Box, BCS Written/Translation/Viva Practice, and Personal Notes.
- **Word Bank & Interactive Flashcard Quiz** with JSON Export/Import backup.
- **BCS Newspaper Blueprint (10th to Recent BCS)** explaining marks weightage, recurring themes, and a 60-minute daily routine.
- **Optional Free Gemini AI Key**: Add `GEMINI_API_KEY` (free from `aistudio.google.com`) either in GitHub Actions Secrets for automatic daily AI study notes, or privately inside the browser settings.

## Run Locally
The site is a Next.js static export. The UI code and data live in `public/`, the page shell in `app/`.
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out (deploy this folder)
npm start        # preview the build on http://localhost:8001
npm run legacy   # local API server on http://localhost:3456 (run build first)
```

## Deploy
Build command `npm run build`, output folder `out`. Set `SITE_URL` to the public address so canonical links and the sitemap are generated. SEO code is in `app/_seo/`.

## Run Manual Daily RSS Sync
```bash
node scripts/daily-sync.js
```
