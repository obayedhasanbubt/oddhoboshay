# Next.js migration: feature list

Notun app holo **Next.js (static export) jeta purono app-er HTML, JavaScript ar CSS-i chalay** (`app/` + `public/`). Component-e notun kore lekha hoy nai, tai niche-r feature-gulo ek-i code theke chole. SEO-r jonno porer dhape page-gulo React-e likhte hobe.

**Chalano:** `npm install && npm run dev` (http://localhost:3000). Build: `npm run build`, tarpor `npm start` (http://localhost:8001). Output folder: `out/`.

**Chinho:** `[L]` login lage · `[A]` admin lage · `[S]` shudhu local server (`npm run build && npm run legacy`)

## Ki test hoyeche (2026-12-30)

Headless Chrome-e, Supabase ar translate **nokol (mock)** kore. Ashol database-e kono request jay nai.

| Test | Fol |
|---|---|
| Shob view khole, protita dhoroner control-e ek bar click, purono app-er pashe | Notun kono error nai |
| Sign in, exam shuru, submit, result save, Mistake Bank, profile, admin panel | Pass, purono app-er motoi |
| Search dropdown, settings popup, back button, purono `#vocab` link, theme ar font mone rakha | Pass |
| Note save kore reload, editorial list ar reader | Pass |
| Offline reload (ek bar visit-er por) | Home, Subject Care, vocabulary, About khole. Je question bank age khola hoy nai, sheta internet chara ashe na |
| Mobile, tablet, desktop dark: pashe ber hoye jawa | Nai (screenshot shudhu mobile ar desktop dark dekha hoyeche) |
| Daily news sync (copy-te) | Chole; New Age-er feed tokhon paoa jay nai |
| `[S]` server: `date` diye onno file pora, onno site theke POST | Bondho |

**Test hoy nai:** ashol Supabase-e login / save, sign up, password reset, Gemini key diye AI notes ar PDF extraction, PDF file upload, voice record / voice search, shobdo shona, phone-e install.

Niche-r tick na-dewa line mane **alada kore hat-e jachai hoy nai**, vanga bole na.

## 1. Kathamo ar navigation
- [ ] Header: logo, section menu (হোম, পড়াশোনা, পরীক্ষা, প্রতিদিন, টুলস, সম্পর্কে), search, Sign In, Refresh, font size
- [ ] Sidebar: collapsible group, khola group mone rakha, protita item-er count badge
- [ ] Editorial page-e sidebar-e date list ar region / paper / category filter
- [ ] Mobile: drawer menu, bottom nav, quick login / sign up banner
- [x] Protita view-er nijer URL (`/exam-archive/`), reload-e ek-i page ar sub-page (subject book, viva session, higher-study track), back / forward. Purono `#view` link-o chole. Sub-page-er alada URL nai (porer dhap, SEO-r sathe)
- [x] Logo click-e Home; reload-e je page-e chilen shetai
- [x] Footer (Install App, link, সরকারি ওয়েবসাইট), go-to-top button
- [x] 4-ta theme, pochondo mone rakha
- [x] Font size 3 dhap
- [ ] Zen / Focus mode (chapter page-er 🧘 Focus button, Esc diye ber hoya)
- [ ] Reading progress bar
- [ ] SVG line icon, data theke asha emoji-teo
- [ ] Toast message, notice banner (dismiss mone rakha)

## 2. Home ar About
- [x] Home: hero, stat, 6 category tile, 4 section-er card
- [x] About page

## 3. Search ar word tool
- [ ] Universal search dropdown: word, chapter, MCQ, page
- [ ] `Ctrl+K`, `/`, `Esc`, `Enter`
- [ ] Recent search, voice search
- [ ] Live dictionary card: বাংলা অর্থ, উচ্চারণ, synonym / antonym, spelling suggestion
- [ ] Search theke MCQ quick popup
- [ ] Editorial-er jekono English word click-e popover, listen, save

## 4. পড়াশোনা
- [ ] Subject Care: 25 subject, filter chip, progress
- [ ] Subject book: topic list, textbook tab, MCQ read / practice mode, pager, MCQ listen
- [ ] EEE diagram (SVG) ar math formula render
- [ ] "বইয়ের উৎস" drawer, lekha highlight kora
- [ ] Chapter note save
- [ ] Job Solution banks: read, practice, search, pager, OMR exam `[L]`
- [ ] Exam Tracks (7)
- [ ] BCS archive: multi-filter, preset, 39 সংস্করণ, read mode, self-test, search, print, OMR exam `[L]`
- [ ] MSc / MBA admission: track, MCQ, written solution show / hide, mega test `[L]`
- [ ] IELTS: 6 series, Reading, Listening (voice), Writing (essay analyze), Speaking (voice record, 1 / 2 min timer), vocab 326, vocab quiz, band calculator
- [ ] Saved for Revision (bookmarks)
- [ ] Career guide: BCS পরিচিতি, cadre, agency, salary / pension calculator
- [ ] Viva hub: board, session, 45s mock drill
- [ ] Written archive: paper, vault, filter, search, print

## 5. পরীক্ষা
- [ ] Custom Model Test: subject select, preset, প্রশ্ন সংখ্যা, difficulty, negative mark, time, strict OMR lock `[L]`
- [ ] Daily 10-MCQ Challenge (din-e ek-i set) `[L]`
- [ ] OMR sheet ar card view, timer, "দ্বিধা" mark, submit confirm
- [ ] Result: score, ব্যাখ্যা, confidence analysis, post-exam coach, print scorecard
- [ ] Question report, question stats / analytics `[L]`
- [ ] Mistake Bank: auto save, spaced revision (due today), mastery exam, mastered vault, subject filter, pager `[L]`
- [ ] Leaderboard: subject-wise, সাপ্তাহিক ২০ জনের লিগ `[L]`

## 6. প্রতিদিন
- [ ] Editorials: date archive, feed, reader, bilingual mode, translate
- [ ] Deep AI Notes (নিজের Gemini key), bookmark, original source link
- [ ] Tab: summary, vocabulary, data & facts, written & viva, my notes
- [ ] Current Affairs: scope filter, search
- [ ] Word Master: 6 mode, search, quiz flashcard, quick lookup, audio play, saved word
- [ ] Spelling: list, search, MCQ quiz, True / False quiz
- [ ] Newspaper guide (blueprint) ar source list

## 7. টুলস
- [ ] Typing lab: English / Avro / Bijoy, visual keyboard, key sound, WPM record
- [ ] Shortcut game (60s), cheat sheet
- [ ] MS Office: Excel 30 (live formula sandbox), Word 15, PowerPoint 10, done mark
- [ ] PDF vault: upload, security scan, 3 extraction engine (Gemini shoho), verify / edit / add MCQ, PDF page viewer, Export JSON, delete, OMR exam `[L?]`
- [ ] Flashcards: deck, flip, ← → key, shuffle, 60s sprint
- [ ] Syllabus tracker: mastery level
- [ ] Pomodoro: 3 preset, daily goal, chime, header timer pill, 7 din-er stat
- [ ] Quick Notes: note, scratchpad, highlight list, export `.txt`
- [ ] Highlighter: rong, pencil, note, copy, অর্থ, jump, সব মুছুন
- [ ] Audio player: queue, next / prev, repeat, speed, voice

## 8. Account
- [ ] Sign up (নাম, email, phone, password), login (email ba phone), password reset, logout, session refresh
- [ ] Profile: edit, rank / XP, streak, streak freeze, heatmap, growth map, আজকের রিভিশন, exam history, certificate print
- [ ] Referral link ar claim
- [ ] Phone-PC sync: notes, pomodoro, flashcard progress

## 9. Admin `[A]`
- [ ] User list, block / role, exam dekha
- [ ] Shob exam result
- [ ] Notice publish, hide / show, delete
- [ ] Question report: resolve / dismiss

## 10. Install ar offline
- [ ] Install App button (iPhone hint shoho)
- [x] Offline cache: HTML / JS ar dainik data network-first, study data cache-first, Google Fonts
- [ ] Manifest ar icon

## 11. Data ar server
- [ ] `public/data` JSON, archive 90 din
- [ ] GitHub Actions: din-e 2 bar RSS sync, Supabase `ping_health`
- [ ] `[S]` `/api/bootstrap`, `/api/articles`, `/api/sync`, `/api/translate`, `/api/word`, `/api/ai-analyze`, `/api/user/settings`
- [ ] Settings (footer-er "Settings ও ব্যাকআপ"): Gemini key, backup export / import (bookmarks, notes, vocab)
- [ ] CSP ar PDF security check ager moto kora ba tar cheye shokto

## 12. Purono user-er data (naam bodlano jabe na)
`bcs_editorial_hub_user_v1`, `bcs_editorial_hub_ai_cache_v1`, `bcs_hub_supabase_session_v1`, `bcs_hub_study_progress_v1`, `bcs_hub_study_nav_v1`, `bcs_hub_font_scale_v1`, `bcs_hub_dismissed_notice_v1`, `bcs_hub_live_dict_cache_v2`, `bcs_hub_recent_searches_v1`, `bcs_hub_gemini_key`, `bcs_hub_active_view`, ar `oddhoboshay_*` (theme, sidebar_groups, quick_notes, pomodoro, flashcards, reading_highlights, active_pen, audio_engine, audio_speed, mistake_meta, streak_freeze, typing_stats, office_done, ielts_progress, ielts_vocab_done, pdf_vault_meta, pending_ref), IndexedDB `oddhoboshay_pdf_vault_db`.

**Supabase (bodlabe na):** table `profiles`, `exam_attempts`, `mistake_bank`, `notices`, `question_reports`, `question_stats`; function `resolve_login_email`, `touch_study_streak`, `record_question_stats`, `get_leaderboard`, `claim_referral_code`, `award_study_xp`.

## 13. Jana somossha

**Baki (owner-er sathe kotha bole thik korte hobe, database-er kaj):**
1. Login chara-i phone number theke email ber kora jay (`resolve_login_email`). **Eta thik kora uchit.**
2. Supabase-er RLS rule repo-te nai, user nijer `role` bodlate pare kina jachai dorkar.
3. Login chara notice load kore na (Supabase 401).

**Thik kora hoyeche:**
- `[S]` `date` diye onno JSON file pora, POST-e origin check.
- Newspaper-er front page "editorial" hisebe asha (filter, ar purono 8-ta entry muche dewa).
- RSS-er `&#x…;` bhul decode.
- Settings popup kholar button chilo na.
- Online voice (বাংলা audio) CSP-te aatke jeto.
- Service worker dainik news-er purono copy dhore rakhto.
- Offline-e prothom visit-er por news ar vocabulary khali thakto.

## Porer kaj (note)
- [ ] Subject book, viva session, higher-study track, agency-r alada URL (jemon `/subject-care/bangla-2nd/`). SEO dhape korte hobe; ekhon kora hobe na.

## SEO / AEO / GEO (2026-12-30)

**Build-er shomoy domain dite hobe:** `SITE_URL=https://apnar-domain npm run build` (Cloudflare-e environment variable). Na dile canonical link, sitemap ar share image-er URL bad jay.

- [x] Protita page-er nijer title, description, canonical, Open Graph, ekta h1
- [x] JavaScript chara-o HTML-e ashol lekha (bishoy, proshnobank, vocabulary, banan, career, viva ...)
- [x] `/subjects/` ar 25 bishoyer protita odhyayer alada porar page (app script chara lekha)
- [x] Structured data: Organization, WebSite, Breadcrumb, Course, Article, FAQ (about page)
- [x] `sitemap.xml`, `robots.txt` (AI search bot allow), `llms.txt`, 404 page, footer-e ashol link
- [x] `noindex`: profile, admin, mistake bank, bookmarks, notes, leaderboard, editorials, current affairs

**Owner-ke thik korte hobe**
- Editorial / current affairs index hobe kina (onno potrikar lekha). Index korte chaile `app/_seo/views.js`.
- Porar lekha ar MCQ-r uttor ekbar jachai. Egulo ekhon Google ar AI-te jabe.
- Lekhok / jogajog-er tottho (kar site, ke likheche), Search Console-er jonno.
- `robots.js`-e GPTBot ar Google-Extended allow kora ache (AI training-eo lekha nite pare).

**Deploy-er por:** Google Search Console ar Bing Webmaster-e sitemap submit, Rich Results Test, PageSpeed Insights (speed ekhono mapa hoy nai).

## 14. Deploy-er age
- `docs/` ar nai, tai **`main`-e merge korle GitHub Pages-er live site bondho hobe**. Age Cloudflare-e deploy chalu korte hobe (build `npm run build`, output `out`).
- Din-e 2 bar auto sync GitHub-e shudhu default branch-e chole.
- Notun domain Supabase-er auth setting-e add korte hobe.
