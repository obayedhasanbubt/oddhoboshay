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

**Feature-by-feature jachai (2026-12-30):** niche-r tick deowa item-gulo ek ek kore chaliye dekha, mock backend-e. Bondhoni-r bhitorer lekha mane oi onsho ekhono hate dekhte hobe.

**Test hoy nai:** ashol Supabase-e login / save, sign up email, password reset email, Gemini key diye AI notes ar PDF extraction, voice record / voice search, shobdo shona, phone-e install, GitHub Actions.

## 1. Kathamo ar navigation
- [x] Header: logo, section menu (হোম, পড়াশোনা, পরীক্ষা, প্রতিদিন, টুলস, সম্পর্কে), search, Sign In, Refresh, font size
- [x] Sidebar: collapsible group, khola group mone rakha, protita item-er count badge
- [x] Editorial page-e sidebar-e date list ar region / paper / category filter
- [x] Mobile: drawer menu, bottom nav, quick login / sign up banner
- [x] Protita view-er nijer URL (`/exam-archive/`), reload-e ek-i page ar sub-page (subject book, viva session, higher-study track), back / forward. Purono `#view` link-o chole. Sub-page-er alada URL nai (porer dhap, SEO-r sathe)
- [x] Logo click-e Home; reload-e je page-e chilen shetai
- [x] Footer (Install App, link, সরকারি ওয়েবসাইট), go-to-top button
- [x] 4-ta theme, pochondo mone rakha
- [x] Font size 3 dhap
- [x] Zen / Focus mode (chapter page-er 🧘 Focus button, Esc diye ber hoya)
- [x] Reading progress bar
- [x] SVG line icon, data theke asha emoji-teo
- [x] Toast message, notice banner (dismiss mone rakha)

## 2. Home ar About
- [x] Home: hero, stat, 6 category tile, 4 section-er card
- [x] About page

## 3. Search ar word tool
- [x] Universal search dropdown: word, chapter, MCQ, page
- [x] `Ctrl+K`, `/`, `Esc`, `Enter`
- [x] Recent search, voice search (voice search-er button ache; mic diye test hoy nai)
- [x] Live dictionary card: বাংলা অর্থ, উচ্চারণ, synonym / antonym, spelling suggestion
- [x] Search theke MCQ quick popup
- [x] Editorial-er jekono English word click-e popover, listen, save (popover khola test hoyeche; shobdo shona hoy nai)

## 4. পড়াশোনা
- [x] Subject Care: 25 subject, filter chip, progress
- [x] Subject book: topic list, textbook tab, MCQ read / practice mode, pager
- [x] EEE diagram (SVG) ar math formula render
- [x] "বইয়ের উৎস" drawer, lekha highlight kora
- [x] Chapter note save
- [x] Job Solution banks: read, practice, search, pager, OMR exam `[L]`
- [x] Exam Tracks (7)
- [x] BCS archive: multi-filter, preset, 39 সংস্করণ, read mode, self-test, search, print, OMR exam `[L]`
- [x] MSc / MBA admission: track, MCQ, written solution show / hide, mega test `[L]`
- [x] IELTS: 6 series, Reading, Listening (voice), Writing (essay analyze), Speaking (voice record, 1 / 2 min timer), vocab 326, vocab quiz, band calculator (voice shona ar record ashol device-e test hoy nai)
- [x] Saved for Revision (bookmarks)
- [x] Career guide: BCS পরিচিতি, cadre, agency, salary / pension calculator
- [x] Viva hub: board, session, 45s mock drill
- [x] Written archive: paper, vault, filter, search, print

## 5. পরীক্ষা
- [x] Custom Model Test: subject select, preset, প্রশ্ন সংখ্যা, difficulty, negative mark, time, strict OMR lock `[L]`
- [x] Daily 10-MCQ Challenge (din-e ek-i set) `[L]`
- [x] OMR sheet ar card view, timer, "দ্বিধা" mark, submit confirm
- [x] Result: score, ব্যাখ্যা, confidence analysis, post-exam coach, print scorecard
- [x] Question report, question stats / analytics `[L]`
- [x] Mistake Bank: auto save, spaced revision (due today), mastery exam, mastered vault, subject filter, pager `[L]`
- [x] Leaderboard: subject-wise, সাপ্তাহিক ২০ জনের লিগ `[L]`

## 6. প্রতিদিন
- [x] Editorials: date archive, feed, reader, bilingual mode, translate
- [x] Deep AI Notes (নিজের Gemini key), bookmark, original source link (bookmark test hoyeche; AI notes ashol Gemini key chara hoy nai)
- [x] Tab: summary, vocabulary, data & facts, written & viva, my notes
- [x] Current Affairs: scope filter, search
- [x] Word Master: 6 mode, search, quiz flashcard, quick lookup, audio play, saved word (audio shona test hoy nai)
- [x] Spelling: list, search, MCQ quiz, True / False quiz
- [x] Newspaper guide (blueprint) ar source list

## 7. টুলস
- [x] Typing lab: English / Avro / Bijoy, visual keyboard, key sound, WPM record (key sound shona test hoy nai)
- [x] Shortcut game (60s), cheat sheet
- [x] MS Office: Excel 30 (live formula sandbox), Word 15, PowerPoint 10, done mark
- [x] PDF vault: upload, security scan, 3 extraction engine (Gemini shoho), verify / edit / add MCQ, PDF page viewer, Export JSON, delete, OMR exam `[L?]` (PDF upload, text paste, viewer, export, exam, delete test hoyeche; Gemini engine hoy nai)
- [x] Flashcards: deck, flip, ← → key, shuffle, 60s sprint
- [x] Syllabus tracker: mastery level
- [x] Pomodoro: 3 preset, daily goal, chime, header timer pill, 7 din-er stat
- [x] Quick Notes: note, scratchpad, highlight list, export `.txt`
- [x] Highlighter: rong, pencil, note, copy, অর্থ, jump, সব মুছুন (mark, pencil, note, sob muchun test hoyeche; copy, অর্থ, jump alada kore hoy nai)
- [x] Audio player: queue, next / prev, repeat, speed, voice (control chole; shobdo shona test hoy nai)

## 8. Account
- [x] Sign up (নাম, email, phone, password), login (email ba phone), password reset, logout, session refresh (mock Supabase; ashol email ashe kina hoy nai)
- [x] Profile: edit, rank / XP, streak, streak freeze, heatmap, growth map, আজকের রিভিশন, exam history, certificate print
- [x] Referral link ar claim
- [x] Phone-PC sync: notes, pomodoro, flashcard progress

## 9. Admin `[A]`
- [x] User list, block / unblock, exam dekha
- [x] Shob exam result
- [x] Notice publish, hide / show, delete
- [x] Question report: resolve / dismiss

## 10. Install ar offline
- [x] Install App button (iPhone hint shoho) (browser-er install event nokol kore; ashol phone-e hoy nai)
- [x] Offline cache: HTML / JS ar dainik data network-first, study data cache-first, Google Fonts
- [x] Manifest ar icon

## 11. Data ar server
- [x] `public/data` JSON, archive 90 din
- [ ] GitHub Actions: din-e 2 bar RSS sync, Supabase `ping_health` (GitHub-e na chalale jacai hoy na; sync script copy-te chole)
- [x] `[S]` `/api/bootstrap`, `/api/articles`, `/api/sync`, `/api/translate`, `/api/word`, `/api/ai-analyze`, `/api/user/settings`
- [x] Settings (footer-er "Settings ও ব্যাকআপ"): Gemini key, backup export / import (bookmarks, notes, vocab)
- [x] CSP ar PDF security check ager moto kora ba tar cheye shokto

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
- Daily 10-MCQ Challenge-e ek-i din-e ek ek jon-er alada proshno asto (purono app-eo chilo).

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
