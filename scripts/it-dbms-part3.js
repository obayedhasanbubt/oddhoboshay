// DBMS, SQL Queries, Normalization & Transactions — Part 3: Chapters 8 to 10 (IT & CSE Book 2 of 4)
// BB Assistant Programmer • Combined Bank Officer (IT) • BIBM • BUET CSE Govt IT
// Reference: Silberschatz-Korth-Sudarshan (Database System Concepts), Elmasri-Navathe, Ramakrishnan-Gehrke, Kleppmann (DDIA)

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Query Processing, External Sorting, Join Algorithms & Optimization
  // =========================================================================
  {
    id: 'it-dbms-ch8-query-processing-optimization',
    title: 'Chapter 8: Query Processing, External Sorting, Join Algorithms & Optimization',
    textbook: 'Silberschatz-Korth-Sudarshan (Ch. 15 & 16) • Elmasri-Navathe (Ch. 18 & 19) • Ramakrishnan-Gehrke (Ch. 12–15) • BB AP / Bank IT / BIBM',
    basicsBn: 'একটি SQL query (যেমন SELECT ... FROM ... JOIN ... WHERE ...) ঘোষণা করে "কী ডেটা চাই" (declarative), কিন্তু "কীভাবে সবচেয়ে কম ডিস্ক I/O খরচে ডেটা আনা হবে" (procedural) তা ঠিক করে DBMS-এর Query Processing ও Optimization ইঞ্জিন! আধুনিক ব্যাংকিং ডেটাবেসে লক্ষ লক্ষ রেকর্ড ডিস্কে থাকে — সেখানে একটি খারাপ Execution Plan (যেমন আগে কার্টেসিয়ান প্রোডাক্ট করে পরে ফিল্টার) সেকেন্ডের query-কে ঘণ্টার job বানিয়ে দিতে পারে। এই অধ্যায়ে আমরা query-এর ৩-ধাপ পাইপলাইন, RAM-এ না-ধরা ফাইলের External Sort-Merge, Selection ও Join অ্যালগরিদমগুলোর (BNLJ, Indexed NLJ, Sort-Merge, Grace Hash Join) নিখুঁত I/O খরচ সূত্র, Relational Algebra Equivalence দিয়ে σ ও π নিচে নামানো (Pushdown), এবং Selectivity ও Histogram নির্ভর Cost-Based Optimization শিখব — যা BB AP, Combined Bank IT এবং BUET CSE লিখিত ও MCQ পরীক্ষায় অত্যন্ত উচ্চ-নম্বরধারী টপিক।',
    sections: [
      {
        heading: 'Query Processing Pipeline, Cost Metrics & Catalog Statistics',
        body: 'SQL টেক্সট থেকে চূড়ান্ত ফলাফল তৈরি হওয়া পর্যন্ত DBMS তিনটি প্রধান স্তর অতিক্রম করে। পারফরম্যান্স বিশ্লেষণে CPU সময়ের চেয়ে ডিস্ক ব্লক ট্রান্সফার (t_T) ও ডিস্ক সিক (t_S) খরচই মূল নির্ধারক।',
        bullets: [
          '৩-ধাপ পাইপলাইন: (১) **Parsing & Translation** — SQL সিনট্যাক্স/স্কিমা যাচাই করে Internal Relational Algebra ট্রি তৈরি করে; (২) **Optimization** — সমতুল্য প্ল্যানগুলোর মধ্যে সর্বনিম্ন খরচের Execution Plan নির্বাচন করে; (৩) **Evaluation Engine** — নির্বাচিত প্ল্যানের ফিজিক্যাল অপারেটরগুলো চালিয়ে ডেটা রিটার্ন করে।',
          'প্রধান ডিস্ক খরচ মেট্রিক: `b_T` = মোট ব্লক ট্রান্সফার সংখ্যা ও `S` = মোট র‍্যান্ডম ডিস্ক সিক সংখ্যা। মোট সময় = **`b_T · t_T + S · t_S`** (HDD-তে সাধারণত `t_S ≈ 4 ms` এবং `t_T ≈ 0.1 ms` — অর্থাৎ ১টি সিক ≈ ৪০টি ব্লক ট্রান্সফারের সমান ব্যয়বহুল!)।',
          'System Catalog পরিসংখ্যান: অপ্টিমাইজার রাখে `n_r` (মোট টাপল), `b_r` (মোট ডেটা ব্লক), `l_r` (প্রতি টাপলের বাইট), `f_r` (blocking factor = `⌊B/l_r⌋`, যেখানে `b_r = ⌈n_r/f_r⌉`), এবং **`V(A, r)`** (রিলেশন `r`-এর অ্যাট্রিবিউট `A`-তে distinct মানের সংখ্যা)।',
          'Materialization বনাম Pipelining: **Materialization**-এ প্রতিটি মধ্যবর্তী অপারেটরের ফলাফল টেম্পোরারি ডিস্কে লেখা হয় ও পরের অপারেটর তা পড়ে (অতিরিক্ত I/O লাগে)। **Pipelining**-এ একটি অপারেটরের আউটপুট টাপল সরাসরি মেমোরি বাফারের মাধ্যমে পরের অপারেটরে যায় — ডিস্ক রাইট/রিড বাঁচে!',
          'Demand-Driven vs Producer-Driven Pipelining: **Iterator / Demand-Driven** (`open()`, `next()`, `close()`) মডেলের মাধ্যমে প্যারেন্ট অপারেটর দরকারমতো টাপল টানে (PostgreSQL, MySQL, Oracle-এ ব্যবহৃত); **Producer-Driven**-এ চাইল্ড আগে তৈরি করে বাফারে ঠেলে দেয়।',
          'Clustering Impact: একই ফিজিক্যাল ব্লকে সম্পর্কিত টাপল সাজানো থাকলে (Clustered Index / Heap order) ১টি সিক দিয়ে অনেক টাপল পড়া যায়; কিন্তু Unclustered ক্ষেত্রে প্রতি টাপলের জন্য আলাদা সিক লাগতে পারে (worst case)!'
        ]
      },
      {
        heading: 'External Sort-Merge Algorithm (Handling Files Larger Than RAM)',
        body: 'যখন কোনো রিলেশনের আকার B ব্লক এবং প্রদত্ত বাফার মেমোরি M ব্লক হয় যেখানে B > M, তখন সাধারণ ইন-মেমোরি Quick/Merge Sort কাজ করে না। তখন DBMS ব্যবহার করে External Sort-Merge (Two-Phase Multiway Merge Sort) — যা ORDER BY, GROUP BY, DISTINCT এবং Sort-Merge Join-এর মেরুদণ্ড।',
        bullets: [
          'Phase 1 — Sorted Run Creation: ডিস্ক থেকে একবারে `M` ব্লক মেমোরিতে এনে ইন-মেমোরি সর্ট করে একটি **Sorted Run** হিসেবে ডিস্কে লেখা হয়। মোট প্রাথমিক রানের সংখ্যা: **`N_runs = ⌈[[B|M]]⌉`** (খরচ: `B` read + `B` write = `2B` ব্লক ট্রান্সফার)।',
          'Phase 2 — Multiway Merge Passes: মেমোরির `M` ব্লকের মধ্যে **`M − 1`**টি ব্লক ইনপুট রান বাফার হিসেবে ও **`1`**টি ব্লক আউটপুট বাফার হিসেবে ব্যবহৃত হয়। তাই প্রতি মার্জ পাসে সর্বোচ্চ `M − 1`টি রান একীভূত হয়ে ১টি বড় রান তৈরি করে।',
          'মোট Merge Pass সংখ্যা: **`P = ⌈log_(M−1)([[B|M]])⌉`**। যদি `N_runs ≤ M − 1` হয় (অর্থাৎ `B ≤ M(M − 1)`), তবে মাত্র **১টি মার্জ পাসেই** পুরো ফাইল সর্টেড হয়ে যায় — একে বলে classic 2-Pass External Merge Sort!',
          'মোট I/O ব্লক ট্রান্সফার (Silberschatz মান সূত্র): **`2B · (1 + ⌈log_(M−1)([[B|M]])⌉)`** (যদি শেষ আউটপুট ডিস্কে লেখা হয়)। শেষ আউটপুট সরাসরি পরের অপারেটরে পাইপলাইন করলে `- B` বাদ গিয়ে **`B · (2⌈log_(M−1)([[B|M]])⌉ + 1)`** হয়!',
          'ডিস্ক সিক কমানোর কৌশল (`b_b` বাফার): প্রতি রানের জন্য কেবল ১ ব্লক না রেখে **`b_b`** ব্লক ইনপুট বাফার রাখলে ফ্যান-ইন কমে `⌊(M − 1)/b_b⌋` হয়, কিন্তু একসাথে `b_b` ব্লক পড়া যায় বলে মোট সিক **`2⌈B/M⌉ + ⌈B/b_b⌉(2P − 1)`** নাটকীয়ভাবে কমে যায়!',
          'Replacement Selection (Heap Trick): Min-Heap ব্যবহার করে ইন-মেমোরি সর্ট করলে র‍্যান্ডম ডেটায় প্রতিটি প্রাথমিক রানের গড় দৈর্ঘ্য `M`-এর বদলে **`2M` ব্লক** হয় — ফলে রান সংখ্যা অর্ধেক ও মার্জ পাসও কমতে পারে!'
        ]
      },
      {
        heading: 'Selection Operation Algorithms & Exact I/O Cost Formulas (A1–A6)',
        body: 'WHERE শর্তের সিলেকশন (σ) বাস্তবায়নে ইনডেক্সের ধরন (Primary বনাম Secondary), শর্তটি Candidate Key-এর ওপর নাকি Non-Key-এর ওপর এবং Equality নাকি Range — এর ওপর খরচ আমূল পরিবর্তিত হয়।',
        bullets: [
          'A1 — Linear Search (Full Table Scan): যেকোনো ফাইল ও যেকোনো শর্তে কাজ করে। Worst-case (non-key বা না-থাকা key): **`b_r` ট্রান্সফার + `1` সিক**। Key equality-এর গড় কেস (পেয়ে গেলেই থামা): **`[[b_r|2]]` ট্রান্সফার + `1` সিক**।',
          'A2 — Binary Search (Primary Ordered File): ফাইলটি সার্চ অ্যাট্রিবিউটে ফিজিক্যালি সর্টেড ও contiguous হলে key equality-তে খরচ **`⌈log₂(b_r)⌉` ট্রান্সফার + `⌈log₂(b_r)⌉` সিক**। Non-key-এ অতিরিক্ত `(b − 1)`টি contiguous ব্লক পড়তে হয় (যেখানে `b = ⌈n_r/V(A,r)⌉ / f_r`)।',
          'A3 — Primary B+-Tree Index (Key Equality): রুট থেকে পাতা পর্যন্ত `h_i` স্তর পেরিয়ে ঠিক `1`টি ডেটা ব্লক পড়া হয় ⇒ **`(h_i + 1) · (t_T + t_S)`**। (মনে রাখো: `h_i` = ইনডেক্সের উচ্চতা / স্তর সংখ্যা; কিছু বইয়ে রুটকে লেভেল 0 ধরা হয় বলে সাবধানে প্রশ্ন পড়ো!)।',
          'A4 — Primary B+-Tree Index (Non-Key Equality): সমান মানের রেকর্ডগুলো পাশাপাশি `b`টি ডেটা ব্লকে থাকে ⇒ `h_i`টি ইনডেক্স সিক/ট্রান্সফার + `1`টি প্রথম ডেটা সিক + `b`টি ডেটা ট্রান্সফার = **`(h_i + b) · t_T + (h_i + 1) · t_S`**।',
          'A5 — Secondary B+-Tree Index (Equality): Key হলে **`(h_i + 1) · (t_T + t_S)`**। কিন্তু **Non-Key** হলে `n`টি matching রেকর্ড ভিন্ন ভিন্ন `n`টি ডেটা ব্লকে ছড়িয়ে থাকতে পারে ⇒ Worst case **`(h_i + n) · (t_T + t_S)`** (যা `n` বড় হলে Full Table Scan-এর চেয়েও ধীর!)।',
          'A6 — Range Selection ও Complex Conditions: Primary B+-Tree-তে `A ≥ v` হলে প্রথম matching পাতা খুঁজে leaf-link ধরে `b` ব্লক সিকোয়েনশিয়াল পড়া যায়। Secondary B+-Tree-তে `n`টি রেকর্ড অ-ক্রমিক ব্লকে থাকায় অনেক র‍্যান্ডম সিক লাগে — তাই **high selectivity (`> 10–15%`)** হলে DBMS ইনডেক্স বাদ দিয়ে **Sequential Scan** বেছে নেয়!'
        ]
      },
      {
        heading: 'Join Algorithms & Exact I/O Cost Comparison (NLJ, BNLJ, INLJ, SMJ, Hash)',
        body: 'দুটি রিলেশন r (outer, b_r ব্লক, n_r টাপল) ও s (inner, b_s ব্লক, n_s টাপল) জয়েন করা SQL-এর সবচেয়ে ব্যয়বহুল অপারেশন। কোন জয়েন অ্যালগরিদম ব্যবহার হবে তা নির্ভর করে বাফার মেমোরি M, ইনডেক্স এবং সর্ট-অর্ডারের ওপর।',
        bullets: [
          'Tuple-at-a-Time Nested-Loop Join (NLJ): প্রতিটি outer টাপলের জন্য পুরো inner রিলেশন স্ক্যান হয়। Worst-case: **`b_r + n_r · b_s` ট্রান্সফার** ও **`b_r + n_r` সিক**। (যদি ছোট রিলেশন `s` মেমোরিতে সম্পূর্ণ ধরে যায়: **`b_r + b_s` ট্রান্সফার, `2` সিক**!)।',
          'Block Nested-Loop Join (BNLJ): টাপলের বদলে ব্লক-বাই-ব্লক তুলনা! `M` ব্লক মেমোরি থাকলে **`M − 2`** ব্লক outer-এর জন্য, `1` ব্লক inner-এর জন্য ও `1` ব্লক আউটপুটের জন্য ⇒ **`b_r + ⌈[[b_r|M − 2]]⌉ · b_s` ট্রান্সফার** এবং **`2 · ⌈[[b_r|M − 2]]⌉` সিক**। (**Golden Rule:** সর্বদা **ছোট রিলেশনটিকে outer** বানাও!)।',
          'Indexed Nested-Loop Join (INLJ): Inner রিলেশনের জয়েন-কিতে ইনডেক্স (যেমন B+-Tree বা Hash) থাকলে প্রতি outer টাপলের জন্য পুরো `b_s` স্ক্যানের বদলে কেবল ইনডেক্স খরচ `c` লাগে ⇒ **`b_r + n_r · c` ট্রান্সফার** (যেমন B+-Tree-তে `c = (h_i + 1)` I/O)। ছোট outer × বিশাল indexed inner-এ এটি অপ্রতিরোধ্য!',
          'Sort-Merge Join (SMJ): উভয় রিলেশন জয়েন-কিতে সর্ট করে তারপর এক সাথে `merge` করা হয়। আগে থেকেই সর্টেড থাকলে মাত্র **`b_r + b_s` ট্রান্সফার** (`O(b_r + b_s)`)! আনসর্টেড হলে: **`Sort(r) + Sort(s) + (b_r + b_s)`**। Equi-join ছাড়াও **non-equi বা order-preserving** ফলাফলে দুর্দান্ত।',
          'Grace Hash Join (Single-Pass): একটি হ্যাশ ফাংশন `h₁` দিয়ে `r` ও `s`-কে `n_h`টি পার্টিশনে ভাগ করা হয় (খরচ: `2(b_r + b_s)` — পড়া ও লেখা), তারপর প্রতি জোড়া পার্টিশন `(r_i, s_i)` মেমোরিতে এনে `h₂` দিয়ে build-and-probe করা হয় (খরচ: `b_r + b_s`) ⇒ মোট খরচ **`3(b_r + b_s)` ট্রান্সফার**! (শর্ত: ছোট পার্টিশন `M − 1`-এ ধরতে হবে, অর্থাৎ প্রায় **`M > √b_s`**)।',
          'Hybrid Hash Join ও Hash-Join সীমাবদ্ধতা: যদি `M` যথেষ্ট বড় হয়, তবে পার্টিশন `0`-কে ডিস্কে না লিখে মেমোরিতেই রেখে দিলে খরচ `3(b_r + b_s)`-এরও নিচে নামে। তবে Hash Join **কেবল Equi-Join (`=`)**-এ কাজ করে — `<`, `>`, `BETWEEN` বা `!=` জয়েনে কাজ করে না এবং **data skew** হলে পার্টিশন ওভারফ্লো হতে পারে!'
        ]
      },
      {
        heading: 'Algebraic Equivalence Rules & Heuristic Query Optimization',
        body: 'Heuristic (Rule-Based) অপ্টিমাইজার কোনো খরচ হিসাব ছাড়াই প্রমাণিত Relational Algebra সমতুল্যতা নিয়ম প্রয়োগ করে মধ্যবর্তী রিলেশনের আকার নাটকীয়ভাবে কমিয়ে দেয় — যেমন Fig. DB8.1-এ σ ও π-কে ⋈-এর নিচে নামানো।',
        diagram: 'fig-db-query-opt',
        bullets: [
          'Selection Cascade ও Commutativity: `σ_(θ₁ ∧ θ₂)(E) ≡ σ_(θ₁)(σ_(θ₂)(E))` এবং `σ_(θ₁)(σ_(θ₂)(E)) ≡ σ_(θ₂)(σ_(θ₁)(E))` — ফলে যৌগিক শর্ত ভেঙে আলাদাভাবে নিচে নামানো যায় (যেমন Fig. DB8.1-এ `σ_(dept="IT")` সরাসরি `EMP`-এর ওপর নেমে `100k → 2k` টাপল করে!)।',
          'Projection Cascade: `π_(L₁)(π_(L₂)(...π_(L_n)(E))) ≡ π_(L₁)(E)` (যদি `L₁ ⊆ L₂ ⊆ ... ⊆ L_n`) — কেবল প্রয়োজনীয় চূড়ান্ত ও জয়েন অ্যাট্রিবিউটগুলো রেখে বাকিগুলো শুরুতেই বাদ দেওয়া যায়।',
          'Push Selection Down Before Join/Product: `σ_(θ₀)(E₁ × E₂) ≡ E₁ ⋈_(θ₀) E₂` (কার্টেসিয়ান প্রোডাক্ট দূর করা!)। যদি `θ₁` কেবল `E₁`-এর অ্যাট্রিবিউট ব্যবহার করে, তবে **`σ_(θ₁)(E₁ ⋈_θ E₂) ≡ (σ_(θ₁)(E₁)) ⋈_θ E₂`** — এটাই সবচেয়ে কার্যকর heuristic নিয়ম!',
          'Push Projection Down Before Join: যদি `L = L₁ ∪ L₂` এবং জয়েন শর্ত `θ`-তে ব্যবহৃত অ্যাট্রিবিউটগুলো `L₁, L₂`-এর ভেতরে থাকে, তবে **`π_(L)(E₁ ⋈_θ E₂) ≡ π_(L)(π_(L₁)(E₁) ⋈_θ π_(L₂)(E₂))`** — এতে টাপল প্রস্থ কমে বাফারে বেশি টাপল ধরে।',
          'Join Commutativity & Associativity: `E₁ ⋈ E₂ ≡ E₂ ⋈ E₁` এবং `(E₁ ⋈ E₂) ⋈ E₃ ≡ E₁ ⋈ (E₂ ⋈ E₃)`। ফলে অপ্টিমাইজার **`n`টি রিলেশন** জয়েনের জন্য সবচেয়ে ছোট মধ্যবর্তী ফলাফল দেয় এমন ক্রম বেছে নিতে পারে!',
          'Left-Deep Join Tree ও Search Space: `n`টি রিলেশনের সব সম্ভাব্য binary join tree সংখ্যা `(2(n−1))! / (n−1)!` (অতি বিশাল!)। তাই System R-জাতীয় অপ্টিমাইজার সাধারণত **Left-Deep Join Tree** (`n!` ক্রম) ও **Dynamic Programming (`O(n · 2^n)`)** ব্যবহার করে — এতে ডান চাইল্ড সবসময় base table থাকে এবং পাইপলাইনিং সহজ হয়!'
        ]
      },
      {
        heading: 'Selectivity Estimation, Histograms & Cost-Based Optimization (CBO)',
        body: 'আধুনিক RDBMS (PostgreSQL, Oracle, SQL Server, MySQL 8+) কেবল heuristic নিয়মে থামে না; তারা ডেটার পরিসংখ্যান ও Histogram থেকে প্রতিটি মধ্যবর্তী ফলাফলের টাপল সংখ্যা (cardinality) অনুমান করে সর্বনিম্ন খরচের প্ল্যান বেছে নেয়।',
        bullets: [
          'Equality Selectivity (`A = v`): Uniform distribution ধরে নিলে সিলেক্টিভিটি `s = [[1|V(A, r)]]` এবং আনুমানিক আউটপুট টাপল সংখ্যা = **`[[n_r|V(A, r)]]`**। (`A` যদি Candidate Key হয় তবে `V(A, r) = n_r`, ফলে আউটপুট ≤ `1`!)।',
          'Range Selectivity (`A ≤ v` বা `A ≥ v`): মান পরিসর `[min(A), max(A)]` হলে `σ_(A ≤ v)`-এর আনুমানিক আউটপুট = **`n_r · [[v − min(A)|max(A) − min(A)]]`** (`v < min` হলে 0, `v > max` হলে `n_r`)।',
          'Compound Predicates (Independence Assumption): **Conjunction (`θ₁ ∧ θ₂`)**: `s = s₁ · s₂`, আউটপুট `n_r · s₁ · s₂`; **Disjunction (`θ₁ ∨ θ₂`)**: `s = 1 − (1 − s₁)(1 − s₂)`; **Negation (`¬θ`)**: `s = 1 − s`।',
          'Join Size Estimation (`r ⋈ s`): সাধারণ অ্যাট্রিবিউট `A` হলে যদি `A` হয় `r`-এর **Key**, আউটপুট ≤ `n_s`; যদি `A` কারও Key না হয়, তবে **`[[n_r · n_s|max(V(A, r), V(A, s))]]`**। (যদি `r ∩ s = ∅`, তবে কার্টেসিয়ান প্রোডাক্ট `n_r · n_s`!)।',
          'Equi-Width vs Equi-Depth Histograms: বাস্তব ডেটা uniform নয় (skewed)! **Equi-Width** প্রতিটি বাকেটে সমান মান-প্রস্থ রাখে (skewed ডেটায় খারাপ)। **Equi-Depth (Equi-Height)** প্রতিটি বাকেটে প্রায় **সমান সংখ্যক টাপল** রাখে — তাই skewed ডেটায় অনেক বেশি নিখুঁত সিলেক্টিভিটি দেয়!',
          "Parameter Sniffing ও `EXPLAIN ANALYZE`: অপ্টিমাইজার statistics পুরনো হলে ভুল প্ল্যান নেয় (`ANALYZE`/`VACUUM ANALYZE` দিয়ে আপডেট করতে হয়)। প্র্যাকটিক্যাল টিউনিংয়ে `EXPLAIN ANALYZE` চালিয়ে **Estimated Rows বনাম Actual Rows** তুলনা করা ও SARGable predicates (যেমন `WHERE col >= '2026-01-01'` — `WHERE YEAR(col) = 2026` নয়!) ব্যবহার করা জরুরি।"
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: Selection Algorithms Exact I/O Cost Summary (HDD Transfers & Seeks)',
        headers: ['Algorithm', 'Condition & Index', 'Block Transfers', 'Disk Seeks', 'Exam Caveat'],
        rows: [
          ['A1a Linear Scan', 'Non-key / worst case', 'b_r', '1', 'Always works; zero index needed'],
          ['A1b Linear Scan (Key)', 'Key equality (average)', 'b_r / 2', '1', 'Stops on first matching tuple'],
          ['A2 Binary Search', 'Ordered file, key eq', '⌈log₂(b_r)⌉', '⌈log₂(b_r)⌉', 'Needs contiguous sorted blocks'],
          ['A3 Primary B+-Tree', 'Key equality (A = v)', 'h_i + 1', 'h_i + 1', 'h_i = index levels traversed'],
          ['A4 Primary B+-Tree', 'Non-key equality', 'h_i + b', 'h_i + 1', 'b matching blocks are contiguous'],
          ['A5a Secondary B+-Tree', 'Key equality (A = v)', 'h_i + 1', 'h_i + 1', 'Points to single data record'],
          ['A5b Secondary B+-Tree', 'Non-key equality (worst)', 'h_i + n', 'h_i + n', 'n tuples may hit n diff blocks!'],
          ['A6a Primary Range', 'A ≥ v (b blocks match)', 'h_i + b', 'h_i + 1', 'Sequential scan from first match'],
          ['A6b Secondary Range', 'A ≥ v (n tuples match)', 'h_i + n', 'h_i + n', 'Can be slower than A1 scan!']
        ]
      },
      {
        title: 'Table 8.2: Join Algorithms Cost, Buffer Requirements & Applicability Matrix (r = outer, s = inner)',
        headers: ['Join Algorithm', 'Min Memory M', 'Block Transfers (Typical/Worst)', 'Seeks', 'Join Type Supported', 'Best When'],
        rows: [
          ['Tuple Nested-Loop', '3 blocks', 'b_r + n_r · b_s', 'b_r + n_r', 'Any θ-join', 'Tiny outer; no index'],
          ['BNLJ (1 outer blk)', '3 blocks', 'b_r + b_r · b_s', '2 · b_r', 'Any θ-join', 'Baseline block loop'],
          ['BNLJ (M−2 outer blks)', '3 blocks', 'b_r + ⌈b_r/(M−2)⌉ · b_s', '2 · ⌈b_r/(M−2)⌉', 'Any θ-join', 'Small outer, no index'],
          ['BNLJ (fits in RAM)', 'b_r + 2', 'b_r + b_s', '2', 'Any θ-join', 'Smaller rel fits in M−2'],
          ['Indexed Nested-Loop', '3 blocks', 'b_r + n_r · c', 'b_r + n_r · c', 'Equi / range w/ idx', 'Small outer + idx inner'],
          ['Sort-Merge (sorted)', '3 blocks', 'b_r + b_s', '⌈b_r/b_b⌉+⌈b_s/b_b⌉', 'Equi & order joins', 'Inputs already sorted'],
          ['Sort-Merge (unsorted)', '3 blocks', 'Sort(r)+Sort(s)+b_r+b_s', 'Multi-pass seeks', 'Equi & order joins', 'Output ORDER BY needed'],
          ['Grace Hash Join', '≈ √b_s + 1', '3 · (b_r + b_s)', '2⌈b/b_b⌉ + P', 'Equi-join (=) ONLY', 'Huge unsorted equi-join'],
          ['Hybrid Hash Join', 'Large M', '≈ (3 − 2q)(b_r + b_s)', 'Fewer than Grace', 'Equi-join (=) ONLY', 'Extra RAM holds bucket 0']
        ]
      },
      {
        title: 'Table 8.3: Cardinality Estimation & Algebraic Heuristic Equivalence Rules',
        headers: ['Operation / Rule', 'Formula / Equivalence', 'Key Assumption / Purpose', 'Typical Exam Pitfall'],
        rows: [
          ['Equality σ_(A=v)(r)', 'n_r / V(A, r)', 'Uniform value distribution', 'Skewed hot keys break this'],
          ['Range σ_(A≤v)(r)', 'n_r · (v − min)/(max − min)', 'Uniform across [min, max]', 'Clamp result to [0, n_r]'],
          ['Conjunction θ₁ ∧ θ₂', 'n_r · s₁ · s₂', 'Predicates independent', 'City + ZIP are correlated!'],
          ['Disjunction θ₁ ∨ θ₂', 'n_r · (1 − (1−s₁)(1−s₂))', 'Inclusion-exclusion ind.', 'Never add s₁ + s₂ (> 1 risk)'],
          ['Negation ¬θ', 'n_r · (1 − s)', 'Exact complement (no NULL)', 'NULL rows excluded by WHERE'],
          ['Natural Join r ⋈ s', '(n_r · n_s) / max(V(A,r), V(A,s))', 'Containment of value sets', 'If A is key of r → max n_s'],
          ['Selection Pushdown', 'σ_θ₁(r ⋈ s) ≡ σ_θ₁(r) ⋈ s', 'Shrinks rows before join', 'Works only if θ₁ uses r attrs'],
          ['Projection Pushdown', 'π_L(r ⋈ s) ≡ π_L(π_L₁(r) ⋈ π_L₂(s))', 'Shrinks tuple width early', 'Must keep join attrs in L₁, L₂'],
          ['Join Associativity', '(r ⋈ s) ⋈ t ≡ r ⋈ (s ⋈ t)', 'Reorders join tree cost', 'Huge search space: use DP']
        ]
      }
    ],
    formulas: [
      {
        name: 'Total Disk I/O Time (Transfers + Seeks)',
        eq: 'Time = b_T · t_T + S · t_S',
        note: 'Typical HDD: t_S ≈ 4 ms (seek) vs t_T ≈ 0.1 ms (4 KB block transfer).'
      },
      {
        name: 'External Sort-Merge Initial Runs',
        eq: 'N_runs = ⌈[[B|M]]⌉',
        note: 'B = total file blocks, M = available RAM buffer blocks.'
      },
      {
        name: 'External Sort-Merge Passes',
        eq: 'P = ⌈log_(M−1)([[B|M]])⌉',
        note: '1 block reserved for output buffer; fan-in = M − 1.'
      },
      {
        name: 'External Sort-Merge Total Block Transfers',
        eq: 'Cost_ESM = 2B · (1 + ⌈log_(M−1)([[B|M]])⌉)',
        note: 'Includes reading & writing final sorted file (subtract B if pipelined).'
      },
      {
        name: 'Max Sortable Blocks in P Merge Passes',
        eq: 'B_max = M · (M − 1)^P',
        note: 'For 2-pass sort (P = 1): B_max = M(M − 1).'
      },
      {
        name: 'Block Nested-Loop Join (M Buffers, r Outer)',
        eq: 'T_BNLJ = b_r + ⌈[[b_r|M − 2]]⌉ · b_s,   S_BNLJ = 2 · ⌈[[b_r|M − 2]]⌉',
        note: 'Always pick the smaller relation (min b_r) as the outer relation!'
      },
      {
        name: 'Indexed Nested-Loop Join Cost',
        eq: 'T_INLJ = b_r + n_r · c',
        note: 'c = single index lookup + tuple fetch cost on inner relation s.'
      },
      {
        name: 'Grace Hash Join Cost (No Recursive Partition)',
        eq: 'T_Hash = 3 · (b_r + b_s)',
        note: 'Requires approx M > √b_s; read+write partition (2) + probe (1).'
      },
      {
        name: 'Equality & Range Selection Cardinality',
        eq: '∣σ_(A=v)(r)∣ = [[n_r|V(A, r)]],   ∣σ_(A≤v)(r)∣ = n_r · [[v − min(A)|max(A) − min(A)]]',
        note: 'Assumes uniform distribution; use equi-depth histograms for skew.'
      },
      {
        name: 'Natural Join Output Size Estimate',
        eq: '∣r ⋈_A s∣ = [[n_r · n_s|max(V(A, r), V(A, s))]]',
        note: 'If A is FK→PK referencing r, simplifies to exact n_s (no NULLs).'
      }
    ],
    workedExamples: [
      {
        title: 'External Sort-Merge Runs, Passes & Exact I/O Block Transfers',
        problem: 'A bank transaction log file occupies `B = 108` disk blocks and the DBMS allocates `M = 6` buffer blocks in RAM. Find (a) number of initial sorted runs, (b) number of merge passes required, (c) total block transfers (including final write), and (d) maximum file size sortable in a single merge pass (2-pass total) with `M = 11`.',
        steps: `Given Data:
B = 108 blocks,  M = 6 buffer blocks (so merge fan-in = M − 1 = 5)

Step 1 (Initial Sorted Runs):
N_runs = ⌈[[B|M]]⌉ = ⌈[[108|6]]⌉ = ==18 runs==
(Pass 0 reads 108 blocks and writes 108 blocks = 216 transfers.)

Step 2 (Number of Merge Passes):
P = ⌈log_(M−1)([[B|M]])⌉ = ⌈log_5(18)⌉
Since 5^1 = 5 < 18 ≤ 25 = 5^2 ⇒ P = ==2 merge passes==
• Merge Pass 1: 18 runs → ⌈18 / 5⌉ = 4 runs (216 transfers)
• Merge Pass 2: 4 runs → 1 final sorted run (216 transfers)

Step 3 (Total Block Transfers):
Formula: Cost_ESM = 2B · (1 + P)
Cost_ESM = 2 × 108 × (1 + 2) = 216 × 3 = ==648 block transfers==
(Note: If final sorted output is pipelined directly to the caller without writing back, cost = 648 − 108 = 540 transfers.)

Step 4 (Max Blocks in 1 Merge Pass with M = 11):
B_max = M · (M − 1)^1 = 11 × 10 = ==110 blocks==
(And in 2 merge passes: 11 × 10^2 = 1,100 blocks!)

Answer: Initial runs = ==18==; Merge passes = ==2==; Total transfers = ==648==; B_max (M=11, 1 merge pass) = ==110 blocks==.`,
        shortcut: 'সূত্রটি ৩ সেকেন্ডে বসাও: `2B(1 + P)` — যেখানে `P = ⌈log_(M−1)(B/M)⌉`! `B=1000, M=11` হলে `⌈log₁₀(91)⌉ = 2` ⇒ `2000 × 3 = 6,000` ট্রান্সফার!'
      },
      {
        title: 'Selection Cost Comparison: Linear vs Binary vs Primary & Secondary B+-Tree',
        problem: 'Table `EMP` has `n_r = 100,000` tuples, blocking factor `f_r = 50` tuples/block (`b_r = 2,000` blocks). Disk transfer time `t_T = 0.1 ms`, seek time `t_S = 4 ms`. Compare exact query execution time for (a) Linear Scan (non-key), (b) Binary Search (ordered key), (c) Primary B+-Tree key equality (`h_i = 3`), and (d) Secondary B+-Tree non-key equality returning `n = 100` matching tuples (worst case).',
        steps: `Given Data:
b_r = 2,000 blocks,  t_T = 0.1 ms,  t_S = 4 ms,  h_i = 3,  n = 100

Step 1 — (a) Linear Scan (A1, worst case):
Time_A1 = b_r · t_T + 1 · t_S = 2000 × 0.1 + 4 = 200 + 4 = ==204 ms==
(For key equality average case: 1000 × 0.1 + 4 = 104 ms.)

Step 2 — (b) Binary Search (A2, ordered key):
Block probes = ⌈log₂(2000)⌉ = 11  (since 2^10 = 1024 < 2000 ≤ 2048 = 2^11)
Time_A2 = 11 × (0.1 + 4) = 11 × 4.1 = ==45.1 ms==

Step 3 — (c) Primary B+-Tree Key Equality (A3, h_i = 3):
Total block reads = h_i + 1 = 3 + 1 = 4
Time_A3 = 4 × (0.1 + 4) = 4 × 4.1 = ==16.4 ms==

Step 4 — (d) Secondary B+-Tree Non-Key Equality (A5b, n = 100 worst case):
Worst-case each matching tuple is on a separate disk block:
Time_A5b = (h_i + n) × (t_T + t_S) = (3 + 100) × 4.1 = 103 × 4.1 = ==422.3 ms==

Key Insight: Notice ==422.3 ms > 204 ms==! Even though the secondary index matches only 0.1% of rows (100 out of 100,000), random seeks make it MORE than 2× slower than a full sequential table scan!

Answer: A1 = ==204 ms==, A2 = ==45.1 ms==, A3 = ==16.4 ms==, A5b = ==422.3 ms== (Optimizer picks Full Scan over Secondary Index!).`,
        shortcut: 'Seek (`4 ms`) ট্রান্সফারের (`0.1 ms`) চেয়ে **৪০ গুণ** ব্যয়বহুল! তাই মাত্র `b_r / 40 = 50`টি র‍্যান্ডম সিক পড়লেই Secondary Index-এর বদলে Full Table Scan জেতে!'
      },
      {
        title: 'Join Algorithm I/O Cost Shootout: NLJ vs BNLJ vs Sort-Merge vs Hash Join',
        problem: 'Join `EMP` (`r`: `n_r = 10,000`, `b_r = 400` blocks) and `DEPT` (`s`: `n_s = 500`, `b_s = 20` blocks) with `M = 12` buffer blocks (neither sorted, no index). Calculate exact block transfers for: (a) Tuple NLJ (`s` outer), (b) BNLJ with `M − 2 = 10` outer buffers (`s` outer vs `r` outer), (c) Grace Hash Join, and (d) Sort-Merge Join.',
        steps: `Given Data:
b_r = 400, n_r = 10,000  |  b_s = 20, n_s = 500  |  M = 12 (M − 2 = 10, M − 1 = 11)

Step 1 — (a) Tuple-at-a-Time NLJ (s outer):
T_NLJ = b_s + n_s · b_r = 20 + 500 × 400 = ==200,020 transfers==

Step 2 — (b) Block Nested-Loop Join (M − 2 = 10):
• With **s (smaller) outer:**
  T_BNLJ(s) = b_s + ⌈[[b_s|10]]⌉ · b_r = 20 + ⌈[[20|10]]⌉ × 400 = 20 + 2 × 400 = ==820 transfers== (4 seeks)
• With **r (larger) outer:**
  T_BNLJ(r) = b_r + ⌈[[b_r|10]]⌉ · b_s = 400 + ⌈[[400|10]]⌉ × 20 = 400 + 40 × 20 = ==1,200 transfers== (80 seeks)
(Also note naive 1-block BNLJ with s outer = 20 + 20 × 400 = 8,020 transfers. Smaller outer + more RAM wins!)

Step 3 — (c) Grace Hash Join (single-pass):
Check RAM condition: M = 12 > √b_s = √20 ≈ 4.47 ⇒ single-pass partitioning succeeds!
T_Hash = 3 · (b_r + b_s) = 3 × (400 + 20) = 3 × 420 = ==1,260 transfers==

Step 4 — (d) Sort-Merge Join (unsorted inputs, fan-in = 11):
• Sort r (400 blocks): P_r = ⌈log_11(400/12)⌉ = ⌈log_11(33.33)⌉ = 2 ⇒ 2 × 400 × (1 + 2) = 2,400
• Sort s (20 blocks): P_s = ⌈log_11(20/12)⌉ = ⌈log_11(1.67)⌉ = 1 ⇒ 2 × 20 × (1 + 1) = 80
• Merge pass: b_r + b_s = 420
T_SMJ = 2,400 + 80 + 420 = ==2,900 transfers==
(If both were already sorted: only 420 transfers!)

Answer: Winner is ==BNLJ (s outer) = 820 transfers==, followed by BNLJ r-outer (1,200), Hash (1,260), SMJ (2,900), Tuple NLJ (200,020).`,
        shortcut: 'ছোট টেবিল `s`-কে outer বানালে BNLJ-এর সিক হয় মাত্র `2⌈b_s/(M−2)⌉ = 4`টি — Hash Join-এর চেয়েও সস্তা! আর `b_s ≤ M − 2` হলে মাত্র `b_r + b_s = 420` ট্রান্সফার!'
      },
      {
        title: 'Selectivity & Join Output Cardinality Estimation',
        problem: 'Given `EMP(emp_id, dept, salary)` with `n_EMP = 100,000`, `V(dept, EMP) = 20`, `min(salary) = 20,000`, `max(salary) = 120,000`, and `DEPT(dept, budget)` with `n_DEPT = 20`, `V(dept, DEPT) = 20`. Assuming uniform distribution and independence, estimate the output tuple count for: (a) `dept = "IT"`, (b) `salary ≥ 80,000`, (c) `dept = "IT" AND salary ≥ 80,000`, (d) `dept = "IT" OR salary ≥ 80,000`, and (e) `EMP ⋈ DEPT`.',
        steps: `Given Data:
n_EMP = 100,000  |  V(dept, EMP) = 20  |  salary ∈ [20,000, 120,000]  |  n_DEPT = 20, V(dept, DEPT) = 20

Step 1 — (a) Equality σ_(dept = 'IT')(EMP):
s₁ = [[1|V(dept, EMP)]] = [[1|20]] = 0.05
Output = 100,000 × 0.05 = ==5,000 tuples==

Step 2 — (b) Range σ_(salary ≥ 80,000)(EMP):
s₂ = [[120,000 − 80,000|120,000 − 20,000]] = [[40,000|100,000]] = 0.40
Output = 100,000 × 0.40 = ==40,000 tuples==

Step 3 — (c) Conjunction (AND):
s_AND = s₁ · s₂ = 0.05 × 0.40 = 0.02
Output = 100,000 × 0.02 = ==2,000 tuples==

Step 4 — (d) Disjunction (OR):
s_OR = 1 − (1 − s₁)(1 − s₂) = 1 − (0.95 × 0.60) = 1 − 0.57 = 0.43
Output = 100,000 × 0.43 = ==43,000 tuples==
(Notice: naive 5,000 + 40,000 = 45,000 double-counts the 2,000 overlap rows!)

Step 5 — (e) Natural Join EMP ⋈_(dept) DEPT:
Output = [[n_EMP · n_DEPT|max(V(dept, EMP), V(dept, DEPT))]] = [[100,000 × 20|max(20, 20)]] = ==100,000 tuples==

Answer: (a) ==5,000==, (b) ==40,000==, (c) ==2,000==, (d) ==43,000==, (e) ==100,000 tuples==.`,
        shortcut: 'OR শর্তে `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)` — এখানে `5k + 40k − 2k = 43k` — মুখস্থ না করেই ১ সেকেন্ডে চেক করা যায়!'
      },
      {
        title: 'Heuristic Pushdown Optimization: Quantifying Intermediate Data Reduction',
        problem: 'Consider `SELECT E.name FROM EMP E JOIN DEPT D ON E.dept_id = D.dept_id WHERE D.dept_name = "IT"`. Given `∣EMP∣ = 100,000` (100 bytes/row), `∣DEPT∣ = 50` (50 bytes/row), and `σ_(dept_name="IT")` selects 1 of 50 departments (2,000 matching employees). Projection `π_name` shrinks row size from 100 B to 20 B. Compare intermediate tuple volume (bytes) between (a) unoptimized plan and (b) pushdown plan (Fig. DB8.1).',
        diagram: 'fig-db-query-opt',
        steps: `Given Data:
EMP: 100,000 rows × 100 B  |  DEPT: 50 rows × 50 B  |  Result: 2,000 rows (20 B name only)

Step 1 — (a) Unoptimized Plan (π_name (σ_IT (EMP ⋈ DEPT))):
• Join runs on ALL rows first: 100,000 × (100 + 50 B) = 100,000 rows × 150 B = **15,000,000 B (≈ 14.3 MB)** intermediate result!
• Then σ_IT filters 100,000 → 2,000 rows (300 KB).
• Then π_name shrinks 2,000 × 150 B → 40 KB.
(Even worse if written as naive EMP × DEPT before filtering: 5,000,000 rows × 150 B = **750 MB!**)

Step 2 — (b) Optimized Pushdown Plan (π_name (π_(name,dept_id)(EMP) ⋈ σ_IT(DEPT))):
• Push σ down on DEPT: 50 rows → **1 row** (50 B)!
• Push π down on EMP: 100,000 rows × 100 B → 100,000 rows × 24 B (20 B name + 4 B dept_id) = **2.4 MB** (4.17× narrower!).
• Join output: 2,000 rows × 24 B = **48 KB** (vs 15,000 KB!).
(And if σ is pushed onto EMP via an index on dept_id: only **2,000 rows × 24 B = 48 KB** enter the join!)

Reduction Factor (vs unoptimized join output): [[15,000,000|48,000]] = ==312.5× less intermediate data!==

Answer: Pushing σ & π below ⋈ cuts intermediate join output from ==15 MB== down to ==48 KB== (a ==312.5× reduction==!).`,
        shortcut: 'Optimization-এর স্বর্ণসূত্র: **প্রথমে সারি কমাও (σ), তারপর কলাম কমাও (π), সবার শেষে জয়েন করো (⋈)!** (তবে জয়েন অ্যাট্রিবিউট π-এ রাখতে ভুলো না!)'
      }
    ],
    setterTraps: [
      'Trap 1 — External Sort-Merge Fan-In (M নাকি M − 1): M ব্লক মেমোরি থাকলে M-way merge হয় না! ১টি ব্লক আউটপুট বাফার হিসেবে লাগে বলে merge fan-in সর্বদা M − 1 (তাই সূত্র ⌈log_(M−1)(B/M)⌉)।',
      'Trap 2 — Secondary Index সবসময় Full Scan-এর চেয়ে দ্রুত নয়: Non-key equality বা range শর্তে nটি রেকর্ড ভিন্ন ভিন্ন ব্লকে ছড়িয়ে থাকলে Secondary B+-Tree-তে nটি র‍্যান্ডম সিক লাগে — যা Sequential Full Table Scan-এর চেয়ে বহু গুণ ধীর হতে পারে!',
      'Trap 3 — BNLJ-তে কোন রিলেশনটি Outer হবে: "বড় রিলেশন outer না ছোট রিলেশন?" — সর্বদা ছোট রিলেশন (min b_r) outer বানাও! এতে inner রিলেশনটি কম বার স্ক্যান হয় (⌈b_r/(M−2)⌉ ন্যূনতম)।',
      'Trap 4 — Hash Join সব জয়েনে কাজ করে না: Grace/Hybrid Hash Join কেবল Equi-Join (=) এর জন্য প্রযোজ্য; θ-join যেমন <, >, BETWEEN বা LIKE-এ কাজ করে না (সেখানে BNLJ বা Sort-Merge লাগে)।',
      'Trap 5 — Disjunction Selectivity যোগ করার ভুল: σ_(A ∨ B) অনুমানে s₁ + s₂ লিখলে উত্তর ১ বা n_r ছাড়িয়ে যেতে পারে! সঠিক সূত্র হলো 1 − (1 − s₁)(1 − s₂)।',
      'Trap 6 — Projection Pushdown-এ Join Key বাদ দেওয়া: π_name(EMP) করে ফেললে পরের EMP ⋈_(dept_id) DEPT আর চালানো যাবে না — pushdown করার সময় অবশ্যই join ও filter অ্যাট্রিবিউটগুলো রাখতে হয়!'
    ],
    uncommonFramework: `BB AP / Bank IT / BUET CSE — Query Processing & Optimization Attack Framework:
1) Identify the Physical Cost Unit: Check if question asks for block transfers only, seeks + transfers, or milliseconds (t_T vs t_S). Watch HDD seek dominance!
2) Check External Sort-Merge Parameters: Verify B (file blocks), M (buffer blocks), fan-in = M − 1, and whether final output write is counted (2B(1+P) vs B(2P+1)).
3) Pick the Cheapest Join: Check (a) already sorted? → SMJ (b_r+b_s); (b) index on inner + small outer? → INLJ; (c) smaller fits in M−2? → BNLJ (b_r+b_s); (d) big unsorted equi-join? → Hash 3(b_r+b_s).
4) Rewrite Tree Heuristically: Eliminate Cartesian product (× + σ → ⋈), push σ down first, push π down (keeping join keys!), put most selective filter first.
5) Sanity-Check Cardinality Bounds: Ensure 0 ≤ estimated rows ≤ n_r (for selection) and ≤ n_r · n_s (for join). Flag skew/independence assumptions in written answers!`,
    mcqs: [
      {
        q: 'In the query processing pipeline, which component translates SQL into an internal Relational Algebra expression and checks syntax and schema?',
        options: ['Evaluation Engine', 'Buffer Manager', 'Parser and Translator', 'Lock Manager'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Parser and Translator== SQL সিনট্যাক্স, টেবিল ও কলামের নাম (system catalog দেখে) যাচাই করে query-কে Relational Algebra ট্রি-তে রূপান্তর করে।'
      },
      {
        q: 'During external sort-merge with M available memory buffer blocks, what is the maximum merge fan-in (number of runs merged in one pass)?',
        options: ['M', 'M − 1', 'M − 2', 'M / 2'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'মোট `M` ব্লকের মধ্যে **১টি ব্লক আউটপুট বাফার** হিসেবে সংরক্ষিত থাকে ⇒ বাকি ==M − 1== ব্লক ইনপুট রান বাফার হিসেবে ব্যবহৃত হয়।'
      },
      {
        q: 'A file has B = 1,000 blocks and RAM buffer has M = 11 blocks. How many merge passes (excluding initial run creation) are needed in external sort-merge?',
        options: ['1', '2', '3', '10'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Initial runs = `⌈1000 / 11⌉ = 91`। Fan-in = `M − 1 = 10`। Passes `P = ⌈log₁₀(91)⌉ =` ==2== (Pass 1: 91 → 10 runs, Pass 2: 10 → 1 run)।'
      },
      {
        q: 'Using the file from above (B = 1,000, M = 11), what is the total number of block transfers in external sort-merge including writing the final sorted file?',
        options: ['2,000', '4,000', '5,000', '6,000'],
        ans: 3,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Formula: `2B(1 + P) = 2 × 1000 × (1 + 2) =` ==6,000 block transfers==। (পাইপলাইন করলে শেষ write বাদ দিয়ে 5,000 হয়।)'
      },
      {
        q: 'What is the maximum number of blocks that can be sorted using a classic 2-pass external merge sort (1 run-creation pass + 1 merge pass) with M = 50 buffer blocks?',
        options: ['2,450', '2,500', '2,550', '1,250'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '১টি মার্জ পাসে সর্বোচ্চ `B_max = M(M − 1) = 50 × 49 =` ==2,450 blocks== সর্ট করা যায়!'
      },
      {
        q: 'For a Block Nested-Loop Join between r (b_r blocks, outer) and s (b_s blocks, inner) with M buffer blocks, how many block transfers are required in the worst case?',
        options: ['b_r + b_s', 'b_r + n_r · b_s', 'b_r + ⌈b_r / (M − 2)⌉ · b_s', '3(b_r + b_s)'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'BNLJ-তে `M − 2` ব্লক outer-এর জন্য, `1` ব্লক inner ও `1` ব্লক output-এর জন্য লাগে ⇒ ==b_r + ⌈b_r / (M − 2)⌉ · b_s== ট্রান্সফার।'
      },
      {
        q: 'When performing a Block Nested-Loop Join without indexes, which relation should be chosen as the outer relation to minimize I/O cost?',
        options: ['The relation with more tuples (n)', 'The relation with fewer disk blocks (b)', 'The relation with larger tuple width', 'Either relation gives identical cost'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'মোট inner স্ক্যান সংখ্যা `⌈b_outer / (M − 2)⌉` ⇒ ==কম ব্লকযুক্ত (smaller b)== রিলেশনকে outer বানালে ট্রান্সফার ও সিক উভয়ই সর্বনিম্ন হয়!'
      },
      {
        q: 'What is the typical I/O cost (block transfers) of a Grace Hash Join when no recursive partitioning is needed?',
        options: ['b_r + b_s', '2(b_r + b_s)', '3(b_r + b_s)', 'b_r · b_s'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'পার্টিশন পাসে read + write = `2(b_r + b_s)` এবং build-probe পাসে read = `(b_r + b_s)` ⇒ মোট ==3(b_r + b_s)==।'
      },
      {
        q: 'Which join algorithm CANNOT be used directly for a non-equi join such as R.salary < S.max_salary?',
        options: ['Nested-Loop Join', 'Block Nested-Loop Join', 'Hash Join', 'Theta-filtered Cross Product'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Hash Join== কেবল সমান মান (`=`) একই বাকেটে পাঠায় — তাই `<`, `>`, `BETWEEN`-এর মতো non-equi join-এ এটি ব্যবহার করা যায় না!'
      },
      {
        q: 'Suppose r has 400 blocks and s has 200 blocks, and both are ALREADY sorted on the join attribute. What is the I/O cost of Sort-Merge Join (ignoring seeks)?',
        options: ['600 blocks', '1,200 blocks', '1,800 blocks', '80,000 blocks'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'আগে থেকেই সর্টেড থাকলে সর্ট খরচ শূন্য! কেবল ১ বার merge স্ক্যান লাগে: `b_r + b_s = 400 + 200 =` ==600 blocks==।'
      },
      {
        q: 'A table has b_r = 4,000 blocks and a secondary (unclustered) B+-tree index of height h_i = 3. A non-key equality query matches n = 500 tuples on distinct blocks. Which plan is cheaper in disk seeks?',
        options: ['Secondary B+-tree (503 seeks)', 'Linear Full Table Scan (1 seek + 4,000 transfers)', 'Both take identical time', 'Cannot be determined without tuple width'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Secondary index-এ `503`টি র‍্যান্ডম সিক ≈ `503 × 4 ms = 2,012 ms`, কিন্তু Full Scan-এ `1` সিক + `4,000 × 0.1 ms = 404 ms` ⇒ ==Linear Full Table Scan== প্রায় ৫ গুণ দ্রুত!'
      },
      {
        q: 'Which algebraic transformation is the MOST impactful heuristic rule in query optimization?',
        options: ['Push joins below selections', 'Perform Cartesian products first', 'Push selections (σ) and projections (π) below joins (⋈)', 'Remove all primary keys before joining'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Push σ and π down before ⋈== মধ্যবর্তী সারি ও কলাম সংখ্যা শুরুতেই কমিয়ে জয়েন খরচ বহুগুণ হ্রাস করে (Fig. DB8.1)।'
      },
      {
        q: 'For relation r with n_r = 50,000 tuples and V(dept, r) = 25 distinct departments, what is the estimated cardinality of σ_(dept="IT")(r) under uniformity?',
        options: ['25', '2,000', '5,000', '25,000'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`∣σ_(A=v)(r)∣ = n_r / V(A, r) = 50,000 / 25 =` ==2,000 tuples==।'
      },
      {
        q: 'Under the independence assumption, if predicate θ₁ has selectivity 0.2 and θ₂ has selectivity 0.3, what is the estimated selectivity of θ₁ OR θ₂?',
        options: ['0.06', '0.44', '0.50', '0.56'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`s(θ₁ ∨ θ₂) = 1 − (1 − 0.2)(1 − 0.3) = 1 − (0.8 × 0.7) = 1 − 0.56 =` ==0.44== (অথবা `0.2 + 0.3 − 0.06 = 0.44`)।'
      },
      {
        q: 'Relation r has n_r = 1,000, V(A, r) = 100 and relation s has n_s = 2,000, V(A, s) = 50. What is the estimated size of r ⋈_A s (neither key)?',
        options: ['20,000', '40,000', '200,000', '2,000,000'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Formula: `n_r · n_s / max(V(A, r), V(A, s)) = (1,000 × 2,000) / max(100, 50) = 2,000,000 / 100 =` ==20,000 tuples==।'
      },
      {
        q: 'Which type of histogram places approximately the same number of tuples into each bucket, handling skewed data accurately?',
        options: ['Equi-width histogram', 'Equi-depth (equi-height) histogram', 'Binary histogram', 'Circular histogram'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Equi-depth histogram== প্রতিটি বাকেটে সমান সংখ্যক টাপল রাখে বলে skewed ডেটা ডিস্ট্রিবিউশনে অনেক নিখুঁত সিলেক্টিভিটি অনুমান দেয়।'
      },
      {
        q: 'Why does PostgreSQL / System R primarily restrict its dynamic programming join search space to left-deep join trees?',
        options: ['Right-deep trees give incorrect results', 'Left-deep trees reduce search space and enable pipelining of outer results', 'Hash joins fail on bushy trees', 'Left-deep trees eliminate the need for statistics'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Left-deep ট্রি-তে ডান চাইল্ড সর্বদা base relation থাকে ⇒ **search space কমে (`n!`)** এবং মধ্যবর্তী ফলাফল ডিস্কে না লিখে **pipelining** করা যায়।'
      },
      {
        q: 'In pipelined query evaluation, intermediate tuples are passed directly from producer to consumer without writing them to temporary disk files. What is the main advantage?',
        options: ['Eliminates the need for indexes', 'Saves temporary disk I/O and lowers latency to first tuple', 'Guarantees serializability', 'Replaces B+-trees with hash tables'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Pipelining== মধ্যবর্তী ফলাফল মেমোরিতেই পাস করে বলে temp disk write/read I/O বাঁচে এবং প্রথম আউটপুট টাপল অতি দ্রুত আসে (low latency)।'
      },
      {
        q: 'Which SQL WHERE clause is SARGable (allows efficient B+-tree index range scan on column tx_date)?',
        options: ['WHERE YEAR(tx_date) = 2026', "WHERE tx_date >= '2026-01-01' AND tx_date < '2027-01-01'", "WHERE DATE_FORMAT(tx_date, '%Y') = '2026'", 'WHERE tx_date + 0 >= 20260101'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ইনডেক্সড কলামের ওপর ফাংশন (`YEAR()`, `DATE_FORMAT()`) বা গাণিতিক অপারেশন চাপালে B+-tree ইনডেক্স কাজ করে না! ==WHERE tx_date >= ... AND tx_date < ...== হলো SARGable।'
      },
      {
        q: 'What is the worst-case block transfer count of Binary Search on a primary ordered file with b_r = 1,024 blocks for a unique key equality query?',
        options: ['5', '10', '11', '512'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '`⌈log₂(1,024)⌉ =` ==10 blocks== (10 transfers + 10 seeks)। (সতর্কতা: `2^10 = 1024` পূর্ণ শক্তি বলে `⌈log₂(1024)⌉ = 10`, কিন্তু `b_r = 1025` হলে 11!)'
      }
    ],
    written: [
      {
        q: 'Explain the three phases of Query Processing in an RDBMS. Draw/describe the Heuristic Query Optimization pushdown for the SQL query: SELECT E.name FROM EMP E JOIN DEPT D ON E.dept_id = D.dept_id WHERE D.dept_name = "IT" AND E.salary > 50000.',
        marks: '10 Marks • BB AP',
        diagram: 'fig-db-query-opt',
        framework: '1) 3 pipeline stages -> 2) Initial canonical RA tree (π → σ → ×) -> 3) Stepwise equivalence rewrites (×+σ→⋈, push σ, push π keeping join keys) -> 4) Quantify benefit.',
        modelAnswer: `1. Three Phases of Query Processing:
• **Parsing & Translation:** Checks SQL syntax, verifies tables/columns via system catalog, translates SQL into a canonical Relational Algebra (RA) tree.
• **Optimization:** Generates equivalent RA plans using algebraic rules & catalog statistics (histograms, V(A,r), n_r, b_r) to choose the lowest-cost physical execution plan.
• **Evaluation Engine:** Executes chosen physical operators (scans, joins, sorts) using materialization or pipelining.

2. Canonical (Unoptimized) RA Tree:
\`π_(E.name)( σ_(E.dept_id = D.dept_id ∧ D.dept_name='IT' ∧ E.salary>50000)(EMP × DEPT) )\`
(Catastrophic: forms full Cartesian product \`EMP × DEPT\` first!)

3. Stepwise Heuristic Optimization (Fig. DB8.1):
• **Step A (Convert × + join predicate to ⋈):**
  \`π_(E.name)( σ_(D.dept_name='IT' ∧ E.salary>50000)(EMP ⋈_(E.dept_id = D.dept_id) DEPT) )\`
• **Step B (Cascade & Push σ down to leaf relations):**
  \`π_(E.name)( σ_(E.salary>50000)(EMP) ⋈_(dept_id) σ_(D.dept_name='IT')(DEPT) )\`
• **Step C (Push π down — KEEP join attributes!):**
  \`π_(E.name)( π_(E.name, E.dept_id)(σ_(E.salary>50000)(EMP)) ⋈_(dept_id) π_(D.dept_id)(σ_(D.dept_name='IT')(DEPT)) )\`

4. Cost Benefit:
Filtering \`DEPT\` down to 1 row and \`EMP\` down to matching salary rows BEFORE joining + shrinking tuple width eliminates ==99%+ of intermediate bytes== and enables efficient Indexed/Block Nested-Loop Join!`
      },
      {
        q: 'Derive the I/O cost formula for External Sort-Merge. A relation of 500 blocks is sorted using M = 10 buffer blocks. Compute (a) initial runs, (b) merge passes, (c) total block transfers, and (d) explain how replacement selection and blocked I/O improve performance.',
        marks: '10 Marks • BUET CSE',
        framework: '1) Pass 0 (run creation = 2B) -> 2) Merge fan-in = M−1, derive P = ⌈log_(M−1)(B/M)⌉ & 2B(1+P) -> 3) Plug B=500, M=10 -> 4) Replacement selection (2M avg runs) & b_b seeks.',
        modelAnswer: `1. Derivation of External Sort-Merge Cost:
• **Pass 0 (Create Sorted Runs):** Read \`B\` blocks in chunks of \`M\`, sort in RAM, write back. Creates \`N_runs = ⌈B / M⌉\` runs. Cost = \`2B\` transfers.
• **Merge Passes:** Allocate \`M − 1\` blocks as input buffers (1 per run) and \`1\` block as output buffer. Each pass shrinks run count by factor \`(M − 1)\`.
• Number of merge passes needed to reach 1 run:
  P = ⌈log_(M−1)(⌈[[B|M]]⌉)⌉ = ⌈log_(M−1)([[B|M]])⌉
• Each pass reads and writes all \`B\` blocks ⇒ \`2B · P\` transfers.
• **Total Transfers:** ==Cost_ESM = 2B · (1 + ⌈log_(M−1)([[B|M]])⌉)==

2. Numerical Calculation (B = 500, M = 10, fan-in = 9):
• (a) Initial runs: \`N_runs = ⌈500 / 10⌉ =\` ==50 runs==
• (b) Merge passes: \`P = ⌈log_9(50)⌉ =\` ==2 passes== (\`9^1 = 9 < 50 ≤ 81 = 9^2\`: 50 → 6 → 1 run)
• (c) Total transfers: \`2 × 500 × (1 + 2) =\` ==3,000 block transfers== (2,500 if final output pipelined!)

3. Two Key Optimizations:
• **Replacement Selection (Min-Heap):** Streams tuples through an in-memory heap to produce average run length of **\`2M\`** instead of \`M\`, halving initial runs!
• **Blocked I/O (\`b_b\` blocks/buffer):** Reads \`b_b\` contiguous blocks per seek, slashing seek count drastically (trades off smaller fan-in \`⌊(M−1)/b_b⌋\`).`
      },
      {
        q: 'Compare Block Nested-Loop Join, Indexed Nested-Loop Join, Sort-Merge Join, and Grace Hash Join with respect to I/O cost formula, memory requirement, join-predicate support, and ideal real-world use case. Compute the winner for r (b_r = 200, n_r = 4,000) and s (b_s = 1,000, n_s = 20,000) with M = 22 blocks (unsorted, no index, equi-join).',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) Concise comparison table/points (4 joins) -> 2) Plug r=outer (200 < 1000) into BNLJ, Hash, SMJ -> 3) Pick winner and state why.',
        modelAnswer: `1. Comparison of Four Physical Join Algorithms:
• **BNLJ:** \`b_r + ⌈b_r/(M−2)⌉ · b_s\` | Any θ-join | Best when outer fits in \`M−2\` or no index.
• **INLJ:** \`b_r + n_r · c\` | Equi / range w/ inner index | Best when outer is tiny & inner is huge + indexed.
• **Sort-Merge:** \`Sort(r) + Sort(s) + (b_r + b_s)\` | Equi & order joins | Best when inputs already sorted or output needs ORDER BY.
• **Grace Hash:** \`3(b_r + b_s)\` (needs \`M > √b_r\`) | **Equi-join (=) ONLY** | Best for huge unsorted equi-joins!

2. Numerical Evaluation (r outer = 200, s inner = 1,000, M = 22 ⇒ M−2 = 20, M−1 = 21):
• **BNLJ (r outer):** \`200 + ⌈200 / 20⌉ × 1,000 = 200 + 10 × 1,000 =\` ==10,200 transfers== (20 seeks).
• **Grace Hash Join:** Check \`M = 22 > √200 ≈ 14.14\` ✓ ⇒ \`3 × (200 + 1,000) =\` ==3,600 transfers==!
• **Sort-Merge Join:**
  - Sort r (200): \`P_r = ⌈log_21(200/22)⌉ = 1\` ⇒ \`2 × 200 × 2 = 800\`
  - Sort s (1,000): \`P_s = ⌈log_21(1000/22)⌉ = ⌈log_21(45.45)⌉ = 2\` ⇒ \`2 × 1,000 × 3 = 6,000\`
  - Merge: \`200 + 1,000 = 1,200\` ⇒ Total = \`800 + 6,000 + 1,200 =\` ==8,000 transfers==.

3. Winner:
==Grace Hash Join (3,600 transfers)== beats SMJ (8,000) by 2.2× and BNLJ (10,200) by 2.8×!`
      },
      {
        q: 'You are asked to tune a slow banking SQL query taking 18 seconds on a 50-million-row TRANSACTIONS table. Describe a systematic Cost-Based Optimization & Indexing diagnostic playbook covering EXPLAIN ANALYZE, statistics/histograms, SARGability, covering indexes, and join-order traps.',
        marks: '10 Marks • BIBM / Bank IT',
        framework: '1) Capture EXPLAIN ANALYZE -> 2) Fix bad cardinality (ANALYZE / equi-depth histograms) -> 3) Fix non-SARGable predicates -> 4) Covering / composite index (ESR rule) -> 5) Avoid SELECT *, N+1, bad join order.',
        modelAnswer: `1. Step 1 — Inspect Actual Execution Plan (\`EXPLAIN ANALYZE\`):
• Check **Estimated Rows vs Actual Rows** (10×+ gap signals stale stats or skew!).
• Look for expensive nodes: \`Seq Scan\` on 50M rows, \`Nested Loop\` on large outer, \`Disk Spill\` in Sort/Hash (\`work_mem\` too small), or excessive \`Heap Fetches\`.

2. Step 2 — Refresh Statistics & Histograms:
• Run \`ANALYZE TRANSACTIONS\` (or \`UPDATE STATISTICS\`) so catalog stats (\`n_r, V(A,r)\`) and **equi-depth histograms** reflect skewed dates/branches/status flags. Create extended statistics for correlated columns (e.g., \`branch_id, city\`).

3. Step 3 — Rewrite Non-SARGable Predicates:
• Bad: \`WHERE YEAR(tx_date) = 2026\` or \`WHERE CAST(acct_no AS INT) = 101\` (defeats B+-tree index!).
• Good: \`WHERE tx_date >= '2026-01-01' AND tx_date < '2027-01-01'\` (enables **Index Range Scan**).

4. Step 4 — Composite & Covering Index Design (ESR Rule):
• Column order: **E**quality columns first, **S**ort (\`ORDER BY\`) second, **R**ange columns last (e.g., \`(acct_id, status, tx_date)\`).
• Add \`INCLUDE (amount)\` for an **Index-Only Scan** (eliminates costly random heap seeks — like avoiding A5b!).

5. Step 5 — Partitioning, Batching & Memory:
• Apply **Range Partitioning by month/year** on \`tx_date\` for partition pruning.
• Increase session sort/hash buffer to prevent temp-disk spilling.
• Replace \`SELECT *\`, correlated subqueries, and unnecessary \`DISTINCT\` with targeted projections and set-based joins.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Transactions, ACID, Serializability, 2PL, Deadlocks & MVCC
  // =========================================================================
  {
    id: 'it-dbms-ch9-transactions-concurrency-locks',
    title: 'Chapter 9: Transactions, ACID, Serializability, 2PL, Deadlocks & MVCC',
    textbook: 'Silberschatz-Korth-Sudarshan (Ch. 17 & 18) • Elmasri-Navathe (Ch. 20 & 21) • Ramakrishnan-Gehrke (Ch. 16 & 17) • BB AP / Bank IT / BIBM',
    basicsBn: 'একটি ব্যাংকিং ফান্ড ট্রান্সফারে A অ্যাকাউন্ট থেকে ১০,০০০ টাকা কেটে B অ্যাকাউন্টে যোগ করা হয় — মাঝপথে বিদ্যুৎ চলে গেলে টাকা গায়েব হওয়া চলবে না! এই অবিভাজ্য যৌক্তিক কাজের এককই হলো Transaction। একাধিক গ্রাহক একই সময়ে (concurrently) ডেটাবেস অ্যাক্সেস করলে যাতে ডেটা অসঙ্গতি (Dirty Read, Lost Update, Non-Repeatable Read, Phantom Read) না ঘটে, সেজন্য DBMS প্রয়োগ করে ACID বৈশিষ্ট্য, Serializability যাচাই (Precedence Graph সাইকেল টেস্ট), Two-Phase Locking (Strict ও Rigorous 2PL), Deadlock হ্যান্ডলিং (Wait-For Graph, Wait-Die বনাম Wound-Wait), Timestamp Ordering (Thomas Write Rule) এবং আধুনিক MVCC ও SQL Isolation Levels। BB AP, Combined Bank IT এবং BIBM পরীক্ষায় প্রায় প্রতিটি বছরই একটি শিডিউল দিয়ে Conflict Serializability ও Recoverability নির্ণয়ের প্রশ্ন আসে!',
    sections: [
      {
        heading: 'Transaction States, ACID Properties & DBMS Subsystems',
        body: 'প্রতিটি ট্রানজ্যাকশন সফলভাবে COMMIT হয়ে স্থায়ী হয় অথবা ব্যর্থ হলে ROLLBACK/ABORT হয়ে আগের নিরাপদ অবস্থায় ফিরে যায়। Fig. DB9.1-এ ট্রানজ্যাকশনের সম্পূর্ণ স্টেট মেশিন ও Precedence Graph দেখানো হয়েছে।',
        diagram: 'fig-db-tx-acid',
        bullets: [
          '৫টি ট্রানজ্যাকশন স্টেট (Fig. DB9.1): **Active** (অপারেশন চলছে) → **Partially Committed** (শেষ স্টেটমেন্ট সম্পন্ন, ফ্লাশ বাকি) → **Committed** (স্থায়ীভাবে ডিস্কে/লগে সেভ)। যেকোনো ত্রুটিতে Active/Partially Committed → **Failed** → Undo শেষে **Aborted** (তারপর **Terminated**)।',
          '**A — Atomicity ("All or Nothing"):** ট্রানজ্যাকশনের সব অপারেশন হয় সম্পূর্ণ ঘটবে, নতুবা একটিও ঘটবে না। এর দায়িত্ব নেয় **Recovery Manager (Transaction Management / Undo Log)**।',
          '**C — Consistency:** প্রতিটি ট্রানজ্যাকশন ডেটাবেসকে একটি বৈধ অবস্থা থেকে আরেকটি বৈধ অবস্থায় নিয়ে যাবে (Constraints, FK, sum-preservation বজায় রেখে)। এর দায়িত্ব নেয় **Application Programmer + DBMS Integrity Constraints**।',
          '**I — Isolation:** সমান্তরালে চলা দুটি ট্রানজ্যাকশন একে অপরের মধ্যবর্তী অসমাপ্ত ডেটা দেখবে না — যেন তারা একে একে (serially) চলেছে! এর দায়িত্ব নেয় **Concurrency Control Manager (Locks / Timestamps / MVCC)**।',
          '**D — Durability:** একবার `COMMIT` সফল হলে বিদ্যুৎ চলে গেলেও বা সিস্টেম ক্র্যাশ করলেও পরিবর্তন কখনো হারাবে না। এর দায়িত্ব নেয় **Recovery Manager (Redo Log / WAL)**।',
          'Committed ট্রানজ্যাকশন Undo করা যায় না: একবার Committed হলে ভুল সংশোধনের জন্য কেবল একটি নতুন **Compensating Transaction** (যেমন reversal entry) চালাতে হয় — এটাই ব্যাংকিং খাতের কোর অডিট নীতি!'
        ]
      },
      {
        heading: 'Schedule Classifications & Concurrency Anomalies',
        body: 'একাধিক ট্রানজ্যাকশনের অপারেশনগুলোর সময়ক্রমিক ইন্টারলিভিংকে Schedule বলে। একটি ভালো শিডিউলকে হতে হয় সঠিক (Serializable) এবং ত্রুটিমুক্ত (Recoverable / Cascadeless / Strict)।',
        bullets: [
          'Serial বনাম Concurrent Schedule: **Serial Schedule**-এ একটি ট্রানজ্যাকশন পুরো শেষ হওয়ার পর অন্যটি শুরু হয় (সর্বদা সঠিক, কিন্তু থ্রুপুট খুব কম!)। **Concurrent Schedule**-এ অপারেশনগুলো ইন্টারলিভ করে (উচ্চ থ্রুপুট, কিন্তু নিয়ন্ত্রণ ছাড়া অ্যানোমালি ঘটে)।',
          'Recoverable Schedule: যদি `T_j` কোনো আইটেম `X` পড়ে যা `T_i` লিখেছে (`W_i(X) ... R_j(X)`), তবে **`T_i` অবশ্যই `T_j`-এর আগে COMMIT হবে**! তা না হলে `T_j` কমিট হওয়ার পর `T_i` অ্যাবর্ট হলে committed ডেটা ফিরিয়ে আনা যাবে না (Unrecoverable!)।',
          'Cascadeless / ACA (Avoids Cascading Aborts): কোনো ট্রানজ্যাকশন **কেবল committed ট্রানজ্যাকশনের লেখা মানই** পড়তে পারবে! অর্থাৎ `W_i(X)`-এর পর **`Commit_i` না হওয়া পর্যন্ত `R_j(X)` নিষিদ্ধ** ⇒ কোনো Dirty Read ও কোনো Cascading Rollback ঘটে না!',
          'Strict Schedule (সবচেয়ে নিরাপদ!): `T_i` যদি `X` লেখে (`W_i(X)`), তবে `T_i` **COMMIT বা ABORT না হওয়া পর্যন্ত** অন্য কোনো `T_j` `X` **পড়তে (`R_j`) বা ওভাররাইট (`W_j`) কোনোটাই পারবে না!** সম্পর্ক: **`Strict ⊂ Cascadeless (ACA) ⊂ Recoverable`**।',
          'প্রধান ৪টি Concurrency Anomaly: (১) **Dirty Read (W-R):** অকমিটেড মান পড়া (যা পরে রোলব্যাক হয়); (২) **Non-Repeatable Read (R-W-R):** একই ট্রানজ্যাকশনে একই সারি দুবার পড়ে ভিন্ন মান পাওয়া; (৩) **Lost Update (W-W):** এক ট্রানজ্যাকশনের আপডেট অন্যটির দ্বারা মুছে যাওয়া; (৪) **Phantom Read:** একই রেঞ্জ কোয়েরি দুবার চালালে নতুন INSERT/DELETE হওয়া সারি দেখা!',
          'Write Skew (Snapshot Isolation Anomaly): দুটি ট্রানজ্যাকশন দুটি ভিন্ন সারি পড়ে (যেমন দুইজন ডাক্তারের অন-কল স্ট্যাটাস) ও আলাদা আলাদা সারিতে লেখে — কিন্তু একসাথে কমিট হলে যৌথ ইনভ্যারিয়েন্ট ("অন্তত ১ জন ডাক্তার থাকবেন") ভেঙে যায়!'
        ]
      },
      {
        heading: 'Conflict Serializability (Precedence Graph) & View Serializability',
        body: 'একটি concurrent শিডিউলকে সঠিক প্রমাণ করার গাণিতিক উপায় হলো দেখানো যে এটি কোনো একটি Serial শিডিউলের সমতুল্য (Equivalent)। পরীক্ষায় ৯০% প্রশ্ন আসে Precedence Graph সাইকেল টেস্ট থেকে।',
        bullets: [
          'Conflicting Operations (৩ শর্ত একসাথে): দুটি অপারেশন conflict করে **iff** (১) ভিন্ন ট্রানজ্যাকশনের (`T_i ≠ T_j`), (২) একই ডেটা আইটেমের ওপর (`X = X`), এবং (৩) অন্তত একটি **WRITE** (`R-W`, `W-R`, বা `W-W`)। (**`R-R` কখনোই conflict করে না!**)।',
          'Conflict Equivalence & Serializability: শুধুমাত্র পাশাপাশি non-conflicting অপারেশনগুলো অদলবদল (swap) করে `S` থেকে `S′` বানানো গেলে তারা Conflict Equivalent। কোনো Serial শিডিউলের Conflict Equivalent হলে `S` হলো **Conflict Serializable**।',
          'Precedence (Serialization) Graph টেস্ট (`O(n²)`): প্রতিটি ট্রানজ্যাকশন একটি নোড। যদি `T_i`-এর একটি অপারেশন `T_j`-এর একটি **conflicting অপারেশনের আগে** ঘটে, তবে ডিরেক্টেড এজ **`T_i → T_j`** আঁকো। **উপপাদ্য:** শিডিউল `S` Conflict Serializable **iff Precedence Graph-এ কোনো সাইকেল নেই (Acyclic / DAG)!**',
          'Equivalent Serial Order নির্ণয়: গ্রাফ acyclic হলে তার যেকোনো **Topological Sort** ক্রমই হলো একটি বৈধ সমতুল্য Serial Order! (গ্রাফে `k`টি নোডের মধ্যে কোনো এজ না থাকলে `k!`টি সমতুল্য ক্রম সম্ভব)।',
          'View Serializability (৩ শর্ত): `S` ও `S′` View Equivalent যদি প্রতিটি ডেটা আইটেম `Q`-এর জন্য: (১) **Initial Read** একই ট্রানজ্যাকশন করে, (২) **Updated Read (Reads-From)** প্রতিটি `R_j(Q)` ঠিক একই `W_i(Q)` থেকে পড়ে, এবং (৩) **Final Write** একই ট্রানজ্যাকশন করে।',
          'Blind Write ও জটিলতা: **প্রতিটি Conflict Serializable শিডিউলই View Serializable**। বিপরীতটি কেবল তখনই সত্য হতে পারে যখন **Blind Write** (আগে না পড়েই সরাসরি `W(X)`) থাকে! Conflict Serializability যাচাই পলিনোমিয়াল (`O(V+E)`), কিন্তু **View Serializability যাচাই NP-Complete!**'
        ]
      },
      {
        heading: 'Lock-Based Protocols: S/X Locks, 2PL Variants & Multigranularity',
        body: 'লক-ভিত্তিক প্রোটোকল নিশ্চিত করে যেন কনফ্লিক্টিং অপারেশনগুলো অনিয়ন্ত্রিতভাবে ইন্টারলিভ না করে। Fig. DB10.1(a)-এ 2PL-এর Growing ও Shrinking ফেজ দেখানো হয়েছে।',
        diagram: 'fig-db-2pl-aries',
        bullets: [
          'Shared (S) বনাম Exclusive (X) Lock: `S` লক (Read-only) অন্য **`S` লকের সাথে compatible** — কিন্তু `X`-এর সাথে নয়! `X` লক (Read+Write) **কারও সাথেই compatible নয়** (এমনকি আরেকটি `X` বা `S`-এর সাথেও নয়)।',
          'Lock Conversion: **Upgrade (`S → X`)** কেবল Growing ফেজে অনুমোদিত; **Downgrade (`X → S`)** কেবল Shrinking ফেজে অনুমোদিত। (লক্ষ্য রাখো: দুইটি ট্রানজ্যাকশন একই সাথে `S → X` আপগ্রেড করতে গেলে **Deadlock** তৈরি হয়!)।',
          'Basic Two-Phase Locking (2PL): প্রতিটি ট্রানজ্যাকশনের দুটি ফেজ থাকে: **Growing Phase** (শুধু লক নেওয়া যাবে, ছাড়া যাবে না) → Lock Point → **Shrinking Phase** (শুধু লক ছাড়া যাবে, নতুন লক নেওয়া যাবে না)। এটি **Conflict Serializable** নিশ্চিত করে (কিন্তু Deadlock-মুক্ত, Cascadeless বা Recoverable **নিশ্চিত নয়!**)।',
          'Conservative / Static 2PL: ট্রানজ্যাকশন শুরু হওয়ার আগেই **সব প্রয়োজনীয় লক একসাথে** নিয়ে নেয় (না পেলে সব ছেড়ে আবার চেষ্টা করে)। এটি **Deadlock-Free**! কিন্তু আগে থেকে সব লক জানা বাস্তবে কঠিন ও concurrency কমে যায়।',
          'Strict 2PL (শিল্প-মান!): Basic 2PL + **সব Exclusive (X) লক `COMMIT` বা `ABORT` না হওয়া পর্যন্ত ধরে রাখে!** ফলাফল: **Conflict Serializable + Strict + Cascadeless (ACA) + Recoverable**! (তবে Deadlock হতে পারে)।',
          'Rigorous 2PL & Multigranularity Locking: **Rigorous 2PL**-এ **সব S এবং X উভয় লকই** commit/abort পর্যন্ত ধরে রাখা হয় (serialization order = commit order!)। আর **Multigranularity Locking** (`IS, IX, S, SIX, X` intention locks) দিয়ে DB → Table → Page → Row স্তরে দ্রুত লক করা যায়!'
        ]
      },
      {
        heading: 'Deadlock Detection (Wait-For Graph) & Prevention (Wait-Die vs Wound-Wait)',
        body: '2PL প্রোটোকলে দুটি ট্রানজ্যাকশন একে অপরের লকের জন্য চিরকাল অপেক্ষা করতে পারে — একে Deadlock বলে। এটি সমাধানের দুটি পথ: Detection & Recovery অথবা Timestamp-ভিত্তিক Prevention।',
        bullets: [
          'Deadlock Detection — Wait-For Graph (WFG): প্রতিটি ট্রানজ্যাকশন একটি নোড। যদি `T_i`, `T_j`-এর ধরে রাখা লকের জন্য অপেক্ষা করে, তবে এজ **`T_i → T_j`** আঁকো। **WFG-তে সাইকেল থাকলে ঠিক তখনই Deadlock ঘটেছে!** (উদাহরণ: `T₁ → T₂ → T₁`)।',
          'Recovery from Deadlock: সাইকেল ভাঙতে একটি **Victim Transaction** বেছে নিয়ে Rollback করা হয় — বাছাইয়ের মানদণ্ড: কম কাজ করেছে, কম সময় চলেছে, কম লক ধরে রেখেছে, ও আগে কম রোলব্যাক হয়েছে (**Starvation** এড়াতে rollback count বাড়িয়ে অগ্রাধিকার দাও!)।',
          'Wait-Die Scheme (**Non-Preemptive**): ধরি `T_req` লক চাইছে যা `T_hold`-এর কাছে আছে। ছোট timestamp = **Older (`TS(T_i) < TS(T_j)`)**। নিয়ম: **Older `T_req` WAITS**; **Younger `T_req` DIES (aborts & restarts)**! (মনে রাখো: *Wait-Die → Old Waits, Young Dies!*)।',
          'Wound-Wait Scheme (**Preemptive**): নিয়ম: **Older `T_req` WOUNDS (forces abort of) Younger `T_hold`**; **Younger `T_req` WAITS**! (মনে রাখো: *Wound-Wait → Old Wounds Young, Young Waits!*)। উভয়ই **Deadlock-Free** (কারণ এজ কেবল এক দিকে যায়!)।',
          'Starvation Prevention (Restart Rule): `T` অ্যাবর্ট হয়ে রিস্টার্ট করার সময় **নতুন timestamp নয়, বরং তার মূল (original) পুরনো timestamp** বজায় রাখতে হয়! ফলে ধীরে ধীরে সে সবচেয়ে পুরনো হয়ে অগ্রাধিকার পায় ও starvation হয় না।',
          'Timeout-Based Deadlock Resolution: অনেক বাণিজ্যিক DBMS একটি সীমিত সময় (`lock_wait_timeout`) অপেক্ষা করে না পেলে রোলব্যাক করে দেয় — বাস্তবায়ন সহজ, কিন্তু দীর্ঘ বৈধ লেনদেনও অকারণে রোলব্যাক হতে পারে (false abort)!'
        ]
      },
      {
        heading: 'Timestamp Ordering, Thomas Write Rule, MVCC & SQL Isolation Levels',
        body: 'লক ছাড়াই (Lock-free / Optimistic) concurrency নিয়ন্ত্রণের জন্য Timestamp Ordering ও আধুনিক RDBMS-এর ভিত্তি MVCC ব্যবহৃত হয়। ANSI SQL মান ৪টি Isolation Level সংজ্ঞায়িত করে।',
        bullets: [
          'Basic Timestamp Ordering (TO): প্রতিটি ট্রানজ্যাকশন শুরুর সময় একটি ইউনিক `TS(T_i)` পায়; প্রতিটি ডেটা আইটেম `Q` রাখে **`R-TS(Q)`** ও **`W-TS(Q)`**। নিয়ম: `R_i(Q)` করার সময় যদি **`TS(T_i) < W-TS(Q)`** হয় → **Rollback `T_i`**! (ভবিষ্যতের লেখা পড়তে চাচ্ছে)। নতুবা পড়ো ও `R-TS(Q) = max(R-TS(Q), TS(T_i))`।',
          'Basic TO Write Check: `W_i(Q)` করার সময় যদি **`TS(T_i) < R-TS(Q)`** অথবা **`TS(T_i) < W-TS(Q)`** হয় → **Rollback `T_i`**! নতুবা লেখো ও `W-TS(Q) = TS(T_i)`। এটি **Conflict Serializable** ও **Deadlock-Free** (কিন্তু starvation ও cascading rollback হতে পারে!)।',
          'Thomas Write Rule (View Serializable Boost!): `W_i(Q)` করার সময় যদি `TS(T_i) ≥ R-TS(Q)` হয় **কিন্তু `TS(T_i) < W-TS(Q)`** হয় (obsolete write!), তবে `T_i`-কে **অ্যাবর্ট না করে কেবল write-টি IGNORE (বাদ) করো!** এর ফলে কিছু non-conflict কিন্তু **View Serializable** শিডিউলও অনুমোদিত হয়!',
          'MVCC (Multi-Version Concurrency Control): প্রতিটি UPDATE পুরনো সারি মুছে না ফেলে একটি **নতুন সংস্করণ (row version)** তৈরি করে! মূল জাদু: **"Readers NEVER block Writers, and Writers NEVER block Readers!"** (PostgreSQL, Oracle, MySQL InnoDB, SQL Server Snapshot Isolation-এ ব্যবহৃত)।',
          'ANSI SQL ৪টি Isolation Level (দুর্বল থেকে শক্তিশালী): (১) **`READ UNCOMMITTED`** (সব অ্যানোমালি সম্ভব), (২) **`READ COMMITTED`** (Dirty Read বন্ধ — PostgreSQL/Oracle default), (৩) **`REPEATABLE READ`** (Dirty ও Non-Repeatable Read বন্ধ — MySQL InnoDB default, gap lock দিয়ে Phantom-ও আটকায়!), (৪) **`SERIALIZABLE`** (তিনটিই বন্ধ — সম্পূর্ণ আইসোলেশন!)।',
          'Real-World Banking Note: Snapshot Isolation (SI) Dirty/Non-Repeatable/Phantom আটকায় কিন্তু **Write Skew** হতে পারে! তাই ব্যালেন্স ট্রান্সফার/অ্যাকাউন্ট ডেবিটের মতো critical কোডে **`SELECT ... FOR UPDATE`** (pessimistic lock) বা **`SERIALIZABLE` (SSI)** ব্যবহার করতে হয়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: ANSI SQL Isolation Levels vs Prevented Concurrency Anomalies',
        headers: ['Isolation Level', 'Dirty Read', 'Non-Repeatable Read', 'Phantom Read', 'Real-DB Default Example'],
        rows: [
          ['READ UNCOMMITTED', 'Possible', 'Possible', 'Possible', 'Rarely used (dirty reports)'],
          ['READ COMMITTED', 'Prevented', 'Possible', 'Possible', 'PostgreSQL, Oracle, SQL Server'],
          ['REPEATABLE READ', 'Prevented', 'Prevented', 'Possible*', 'MySQL InnoDB (*prevents w/ gap lock)'],
          ['SERIALIZABLE', 'Prevented', 'Prevented', 'Prevented', 'Critical banking/ledger tx'],
          ['Snapshot Isolation (MVCC)', 'Prevented', 'Prevented', 'Prevented*', 'Write Skew still possible!'],
          ['Strict 2PL (row+range)', 'Prevented', 'Prevented', 'Prevented', 'Full conflict serializable'],
          ['Rigorous 2PL', 'Prevented', 'Prevented', 'Prevented', 'Commit order = serial order'],
          ['Read-Only SNAPSHOT', 'Prevented', 'Prevented', 'Prevented', 'Consistent analytics reads']
        ]
      },
      {
        title: 'Table 9.2: Lock-Based Protocols Comparison Matrix (2PL Family & Multigranularity)',
        headers: ['Protocol', 'Conflict Serial.?', 'Recoverable?', 'Cascadeless?', 'Strict?', 'Deadlock-Free?'],
        rows: [
          ['Basic 2PL', 'Yes', 'No', 'No', 'No', 'No'],
          ['Conservative (Static) 2PL', 'Yes', 'No', 'No', 'No', 'Yes'],
          ['Strict 2PL', 'Yes', 'Yes', 'Yes', 'Yes', 'No'],
          ['Rigorous 2PL', 'Yes', 'Yes', 'Yes', 'Yes', 'No'],
          ['Strict 2PL + Wait-Die', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
          ['Strict 2PL + Wound-Wait', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
          ['Basic Timestamp Ordering', 'Yes', 'No*', 'No*', 'No', 'Yes'],
          ['TO + Thomas Write Rule', 'View only', 'No*', 'No*', 'No', 'Yes']
        ]
      },
      {
        title: 'Table 9.3: Lock Compatibility Matrix (S, X & Intention Locks) + Wait-Die vs Wound-Wait',
        headers: ['Requested / Held', 'IS', 'IX', 'S', 'SIX', 'X', 'Key Property'],
        rows: [
          ['IS (Intention Shared)', 'Yes', 'Yes', 'Yes', 'Yes', 'No', 'Plans S lock on child node'],
          ['IX (Intention Exclusive)', 'Yes', 'Yes', 'No', 'No', 'No', 'Plans X lock on child node'],
          ['S (Shared)', 'Yes', 'No', 'Yes', 'No', 'No', 'Multiple readers allowed'],
          ['SIX (S + IX)', 'Yes', 'No', 'No', 'No', 'No', 'Read table + update some rows'],
          ['X (Exclusive)', 'No', 'No', 'No', 'No', 'No', 'Sole writer; blocks all'],
          ['Wait-Die (Old req Young)', 'Old WAITS', '—', '—', '—', '—', 'Non-preemptive; Young dies'],
          ['Wait-Die (Young req Old)', 'Young DIES', '—', '—', '—', '—', 'Aborts & keeps original TS'],
          ['Wound-Wait (Old req Young)', 'Old WOUNDS', '—', '—', '—', '—', 'Preemptive; forces Young abort'],
          ['Wound-Wait (Young req Old)', 'Young WAITS', '—', '—', '—', '—', 'Less rollback than Wait-Die']
        ]
      }
    ],
    formulas: [
      {
        name: 'Conflict Serializability Criterion',
        eq: 'Conflict Serializable ⇔ Precedence Graph G(S) is Acyclic (No Cycle)',
        note: 'Edge T_i → T_j if op_i precedes conflicting op_j on same item.'
      },
      {
        name: 'Strictness Hierarchy Inclusion',
        eq: 'Strict ⊂ Cascadeless (ACA) ⊂ Recoverable',
        note: 'Strict 2PL guarantees all three properties simultaneously.'
      },
      {
        name: 'Serializability Hierarchy Inclusion',
        eq: 'Conflict Serializable ⊂ View Serializable',
        note: 'Equal when NO blind writes exist; strict subset with blind writes.'
      },
      {
        name: 'Total Possible Interleavings (k Transactions, n_i Ops)',
        eq: 'N_schedules = [[(n₁ + n₂ + … + n_k)!|n₁! · n₂! · … · n_k!]]',
        note: 'Exact count of distinct valid concurrent schedules.'
      },
      {
        name: 'Total Serial Schedules for k Transactions',
        eq: 'N_serial = k!',
        note: 'Every transaction runs completely before the next begins.'
      },
      {
        name: 'Basic TO Read Check',
        eq: 'R_i(Q): if TS(T_i) < W-TS(Q) ⇒ Abort T_i; else R-TS(Q) = max(R-TS(Q), TS(T_i))',
        note: 'Prevents reading a value overwritten by a younger transaction.'
      },
      {
        name: 'Basic TO Write Check',
        eq: 'W_i(Q): if TS(T_i) < R-TS(Q) or TS(T_i) < W-TS(Q) ⇒ Abort T_i; else W-TS(Q) = TS(T_i)',
        note: 'Ensures both conflict serializability and deadlock freedom.'
      },
      {
        name: 'Thomas Write Rule (Obsolete Write Ignored)',
        eq: 'W_i(Q): if TS(T_i) ≥ R-TS(Q) and TS(T_i) < W-TS(Q) ⇒ IGNORE write',
        note: 'Allows view-serializable schedules rejected by Basic TO.'
      },
      {
        name: 'Wait-Die Rule (Non-Preemptive)',
        eq: 'T_req asks lock held by T_hold: if TS(T_req) < TS(T_hold) ⇒ WAIT; else DIE',
        note: 'Smaller TS = older transaction; guarantees zero deadlock.'
      },
      {
        name: 'Wound-Wait Rule (Preemptive)',
        eq: 'T_req asks lock held by T_hold: if TS(T_req) < TS(T_hold) ⇒ WOUND T_hold; else WAIT',
        note: 'Older preempts younger; typically fewer wasted restarts.'
      }
    ],
    workedExamples: [
      {
        title: 'Conflict Serializability Precedence Graph Test & Topological Serial Order',
        problem: 'Test whether each schedule is Conflict Serializable, and if yes, give all equivalent serial orders:\n(a) `S₁: R₁(A), W₁(A), R₂(A), W₂(A), R₁(B), W₁(B), R₂(B), W₂(B)`\n(b) `S₂: R₁(A), R₂(A), R₁(B), R₂(B), R₃(A), W₁(A), W₂(B)`',
        diagram: 'fig-db-tx-acid',
        steps: `Part (a) — Schedule S₁:
Conflicting pairs on **A**: \`R₁(A) → W₂(A)\`, \`W₁(A) → R₂(A)\`, \`W₁(A) → W₂(A)\` ⇒ Edge **\`T₁ → T₂\`**
Conflicting pairs on **B**: \`R₁(B) → W₂(B)\`, \`W₁(B) → R₂(B)\`, \`W₁(B) → W₂(B)\` ⇒ Edge **\`T₁ → T₂\`**
Precedence Graph: \`T₁ → T₂\` (**NO cycle!**)
∴ S₁ is ==Conflict Serializable==! Equivalent serial order = ==T₁ → T₂==

Part (b) — Schedule S₂:
List all conflicting pairs (same item, different tx, at least one Write):
• On **A**:
  - \`R₂(A)\` precedes \`W₁(A)\` ⇒ Edge **\`T₂ → T₁\`**
  - \`R₃(A)\` precedes \`W₁(A)\` ⇒ Edge **\`T₃ → T₁\`**
• On **B**:
  - \`R₁(B)\` precedes \`W₂(B)\` ⇒ Edge **\`T₁ → T₂\`**
Check for cycle: **\`T₁ → T₂ → T₁\`**! (Cycle of length 2!)
∴ S₂ is ==NOT Conflict Serializable==!

Answer: S₁ = ==Conflict Serializable (T₁ → T₂)==; S₂ = ==NOT Conflict Serializable (cycle T₁ ↔ T₂)==.`,
        shortcut: 'কেবল `W` (Write) অপারেশনগুলোকে হাইলাইট করো! প্রতিটি `W`-এর আগে ও পরে ভিন্ন ট্রানজ্যাকশনের একই আইটেমের `R/W` দেখলেই তীর আঁকো — কখনোই `R-R` আঁকবে না!'
      },
      {
        title: 'View Serializable but NOT Conflict Serializable (Blind Write Classic!)',
        problem: 'Consider `S: R₁(A), W₂(A), W₁(A), W₃(A)`. Show that `S` is (a) NOT Conflict Serializable, yet (b) View Serializable, and identify the equivalent serial schedule.',
        steps: `Given Schedule: \`S: R₁(A), W₂(A), W₁(A), W₃(A)\`

Step 1 — Conflict Serializability Test (Precedence Graph):
• \`R₁(A)\` before \`W₂(A)\` ⇒ Edge **\`T₁ → T₂\`**
• \`W₂(A)\` before \`W₁(A)\` ⇒ Edge **\`T₂ → T₁\`**
• \`W₁(A), W₂(A)\` before \`W₃(A)\` ⇒ Edges \`T₁ → T₃\`, \`T₂ → T₃\`
Cycle found: **\`T₁ → T₂ → T₁\`**!
∴ S is ==NOT Conflict Serializable==.

Step 2 — Check View Serializability (Compare with serial order \`T₁ → T₂ → T₃\`):
Check all 3 View Equivalence conditions on item \`A\`:
• **Initial Read:** In \`S\`, \`T₁\` reads initial DB value of \`A\`. In \`T₁→T₂→T₃\`, \`T₁\` also reads initial value! ✓
• **Updated Read (Reads-From):** No transaction reads any written value in either schedule! ✓
• **Final Write:** In \`S\`, \`T₃\` performs final write \`W₃(A)\`. In \`T₁→T₂→T₃\`, \`T₃\` also performs final write! ✓
∴ \`S\` IS view equivalent to ==T₁ → T₂ → T₃==!
(Why did this happen? Because \`W₂(A)\` and \`W₃(A)\` are **blind writes** — they write without reading \`A\`!)

Answer: NOT Conflict Serializable (cycle T₁ ↔ T₂), but ==View Serializable (T₁ → T₂ → T₃)== due to blind writes!`,
        shortcut: 'Blind Write না থাকলে View Serializability আর Conflict Serializability **সম্পূর্ণ এক**! তাই পরীক্ষায় Blind Write দেখলেই View test আলাদাভাবে করো!'
      },
      {
        title: 'Classifying a Schedule: Recoverable vs Cascadeless (ACA) vs Strict',
        problem: 'Classify each schedule as Recoverable, Cascadeless (ACA), Strict, or Non-Recoverable:\n(a) `S_a: W₁(X), R₂(X), W₁(Y), C₂, C₁`\n(b) `S_b: W₁(X), R₂(X), C₁, C₂`\n(c) `S_c: W₁(X), C₁, R₂(X), W₂(X), C₂`\n(d) `S_d: W₁(X), W₂(X), C₁, C₂`',
        steps: `Check conditions in order from weakest (Recoverable) to strongest (Strict):

• **(a) \`S_a: W₁(X), R₂(X), W₁(Y), C₂, C₁\`:**
  \`T₂\` reads \`X\` written by \`T₁\`, but \`T₂\` **commits (\`C₂\`) BEFORE \`T₁\` (\`C₁\`)**!
  If \`T₁\` aborts after \`C₂\`, we cannot undo committed \`T₂\`! ⇒ ==Non-Recoverable==.

• **(b) \`S_b: W₁(X), R₂(X), C₁, C₂\`:**
  \`T₂\` reads uncommitted \`X\` (Dirty Read!), **but** \`C₁\` happens before \`C₂\`.
  ⇒ ==Recoverable ONLY== (NOT Cascadeless, NOT Strict — if \`T₁\` aborts, \`T₂\` must cascade-rollback!).

• **(c) \`S_c: W₁(X), C₁, R₂(X), W₂(X), C₂\`:**
  Both \`R₂(X)\` and \`W₂(X)\` occur **after \`C₁\`**!
  ⇒ ==Strict== (and automatically Cascadeless & Recoverable!).

• **(d) \`S_d: W₁(X), W₂(X), C₁, C₂\`:**
  No Dirty Read (blind write \`W₂(X)\` overwrites uncommitted \`W₁(X)\`!).
  ⇒ ==Cascadeless & Recoverable==, **but NOT Strict** (because \`T₂\` overwrote \`X\` before \`T₁\` committed/aborted!).

Answer: S_a = ==Non-Recoverable==; S_b = ==Recoverable only==; S_c = ==Strict==; S_d = ==Cascadeless (not Strict)==.`,
        shortcut: 'দ্রুত চেক: (১) ডার্টি রিড করে আগে commit → Non-Rec; (২) ডার্টি রিড করে পরে commit → Rec only; (৩) ডার্টি রিড নেই কিন্তু uncommitted overwrite → ACA only; (৪) দুটোই নেই → **Strict**!'
      },
      {
        title: 'Deadlock Prevention Trace: Wait-Die vs Wound-Wait Decisions',
        problem: 'Three transactions have timestamps `TS(T₁) = 10` (oldest), `TS(T₂) = 20` (middle), `TS(T₃) = 30` (youngest). Determine the exact action (`WAIT`, `DIE/ABORT`, or `WOUND`) under BOTH **Wait-Die** and **Wound-Wait** for: (a) `T₁` requests lock held by `T₂`; (b) `T₃` requests lock held by `T₁`; (c) `T₂` requests lock held by `T₃`; (d) `T₂` requests lock held by `T₁`.',
        steps: `Remember: **Smaller Timestamp = Older Transaction!** (10 is oldest, 30 is youngest)
• **Wait-Die (Non-Preemptive):** Older WAITS, Younger DIES (self-aborts).
• **Wound-Wait (Preemptive):** Older WOUNDS (aborts holder), Younger WAITS.

Step 1 — (a) T₁ (TS=10, OLDER) requests lock held by T₂ (TS=20, YOUNGER):
• Wait-Die: ==T₁ WAITS== for T₂.
• Wound-Wait: ==T₁ WOUNDS T₂== (T₂ aborts & restarts; T₁ gets lock!).

Step 2 — (b) T₃ (TS=30, YOUNGER) requests lock held by T₁ (TS=10, OLDER):
• Wait-Die: ==T₃ DIES== (T₃ aborts & restarts keeping TS=30).
• Wound-Wait: ==T₃ WAITS== for T₁.

Step 3 — (c) T₂ (TS=20, OLDER) requests lock held by T₃ (TS=30, YOUNGER):
• Wait-Die: ==T₂ WAITS== for T₃.
• Wound-Wait: ==T₂ WOUNDS T₃== (T₃ aborts & restarts; T₂ gets lock!).

Step 4 — (d) T₂ (TS=20, YOUNGER) requests lock held by T₁ (TS=10, OLDER):
• Wait-Die: ==T₂ DIES== (T₂ aborts).
• Wound-Wait: ==T₂ WAITS== for T₁.

Answer: Wait-Die → ==WAIT, DIE, WAIT, DIE==; Wound-Wait → ==WOUND, WAIT, WOUND, WAIT==.`,
        shortcut: 'এক লাইনে মুখস্থ: **Wait-Die** = Old Waits (বয়স্ক ধৈর্য ধরে); **Wound-Wait** = Old Wounds (বয়স্ক ক্ষমতা খাটায়)! দুই ক্ষেত্রেই Younger-কে কখনো না কখনো অপেক্ষা/মরতে হয়!'
      },
      {
        title: 'Timestamp Ordering (Basic TO) vs Thomas Write Rule Execution Trace',
        problem: 'Transactions `T₁` (`TS=100`) and `T₂` (`TS=200`) operate on item `A` (initially `R-TS(A) = 0, W-TS(A) = 0`). Trace the schedule `R₁(A), W₂(A), W₁(A)` under (a) Basic Timestamp Ordering and (b) TO with Thomas Write Rule.',
        steps: `Initial State: \`R-TS(A) = 0, W-TS(A) = 0\`;  \`TS(T₁) = 100, TS(T₂) = 200\`

Step 1 — \`R₁(A)\` (TS = 100):
Check \`TS(T₁) < W-TS(A)\`? \`100 < 0\` is FALSE ⇒ **Allowed!**
Update \`R-TS(A) = max(0, 100) = 100\`.

Step 2 — \`W₂(A)\` (TS = 200):
Check \`TS(T₂) < R-TS(A)\`? \`200 < 100\` is FALSE.
Check \`TS(T₂) < W-TS(A)\`? \`200 < 0\` is FALSE ⇒ **Allowed!**
Update \`W-TS(A) = 200\`.

Step 3 — \`W₁(A)\` (TS = 100):
Check \`TS(T₁) < R-TS(A)\`? \`100 < 100\` is **FALSE** (no younger tx read A yet!).
Check \`TS(T₁) < W-TS(A)\`? **\`100 < 200\` is TRUE!** (A younger tx \`T₂\` already wrote A!)
• **(a) Under Basic TO:** ==ABORT & ROLLBACK T₁!==
• **(b) Under Thomas Write Rule:** Since \`100 ≥ R-TS(A) (100)\` and \`100 < W-TS(A) (200)\`, \`W₁(A)\` is simply an **obsolete write** ⇒ ==IGNORE W₁(A) and let T₁ continue!==

Answer: Basic TO ==ABORTS T₁== at W₁(A); Thomas Write Rule ==IGNORES W₁(A)== (preserving view equivalence to T₁ → T₂)!`,
        shortcut: '`W_i` যদি `R-TS`-এর চেয়ে ছোট হয় → **কেউ কেউ পড়তে পারেনি বলে অবশ্যই ABORT!** কেবল `R-TS` ঠিক থাকলে কিন্তু `W-TS` বড় হলেই Thomas Write Rule তা IGNORE করতে পারে!'
      }
    ],
    setterTraps: [
      'Trap 1 — R-R অপারেশন থেকে এজ আঁকা: দুটি Read অপারেশন (R₁(X), R₂(X)) কখনোই conflict করে না! Precedence graph-এ এদের মধ্যে এজ আঁকলে সঠিক শিডিউলও ভুল করে Non-Serializable আসবে!',
      'Trap 2 — Basic 2PL Cascadeless/Deadlock-Free নয়: Basic 2PL কেবল Conflict Serializability নিশ্চিত করে; এটি Deadlock-মুক্ত, Recoverable বা Cascadeless নয়! (Recoverable/Cascadeless/Strict পেতে Strict 2PL লাগে!)।',
      'Trap 3 — Smaller Timestamp = OLDER: Wait-Die ও Wound-Wait প্রশ্নে অনেকেই বড় সংখ্যাকে পুরনো ভেবে উল্টো উত্তর দেয়! মনে রাখো: সকাল ১০টায় শুরু হওয়া T₁ (TS=10) হলো সকাল ১১টায় শুরু হওয়া T₂ (TS=20)-এর চেয়ে পুরনো!',
      'Trap 4 — Non-Serializable ≠ Unrecoverable: একটি শিডিউল Non-Conflict-Serializable হলেও Recoverable হতে পারে, আবার Conflict Serializable হলেও Non-Recoverable হতে পারে — দুটি সম্পূর্ণ আলাদা ধর্ম!',
      'Trap 5 — Snapshot Isolation (MVCC) ≠ Full Serializable: PostgreSQL/Oracle-এর MVCC-ভিত্তিক Snapshot Isolation Dirty/Non-Repeatable/Phantom আটকালেও Write Skew অ্যানোমালি ঘটাতে পারে!',
      'Trap 6 — Thomas Write Rule-এ R-TS চেক ভুলে যাওয়া: যদি TS(T_i) < R-TS(Q) হয়, তবে Thomas Write Rule প্রয়োগ করেও write বাদ দেওয়া যায় না — কারণ ভবিষ্যতের একটি ট্রানজ্যাকশন ইতিমধ্যেই পুরনো মান পড়ে ফেলেছে; অবশ্যই ABORT করতে হবে!'
    ],
    uncommonFramework: `BB AP / Bank IT / BIBM — Concurrency & Serializability Attack Framework:
1) Serializability Test: Highlight all Writes (W). Check every (W-R, R-W, W-W) pair across different tx on same item. Draw directed edges T_i → T_j. Cycle? NOT conflict serializable. Acyclic? Topological sort = serial order!
2) Blind-Write Trap: If cycle exists, check for blind writes (W without prior R). Apply the 3 View Equivalence conditions against all k! serial orders.
3) Recoverability Ladder: Find every W_i(X) ... R_j(X) (dirty read). If C_j < C_i → Non-Recoverable. If C_i < R_j(X) for ALL reads → Cascadeless (ACA). If C_i/A_i < R_j(X) AND W_j(X) → Strict!
4) Protocol Choice: Need zero deadlocks? → Conservative 2PL / Wait-Die / Wound-Wait / TO. Need banking safety + strictness? → Strict/Rigorous 2PL (or SSI + FOR UPDATE).
5) Isolation Level Selection: Match exact anomaly prevented (Dirty / Non-Repeatable / Phantom / Write Skew) and note DB-specific defaults (PG=RC, MySQL InnoDB=RR).`,
    mcqs: [
      {
        q: 'Which ACID property ensures that once a transaction successfully executes COMMIT, its updates survive even a sudden power failure or system crash?',
        options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Durability== নিশ্চিত করে COMMIT-এর পর পরিবর্তন স্থায়ীভাবে সংরক্ষিত থাকে (Recovery Manager ও Redo WAL-এর মাধ্যমে)।'
      },
      {
        q: 'Which DBMS subsystem is primarily responsible for enforcing the Atomicity ("all-or-nothing") property of transactions?',
        options: ['Query Optimizer', 'Recovery Manager (Undo Log)', 'Lock Manager', 'Buffer Pool Allocator'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'অসম্পূর্ণ বা failed ট্রানজ্যাকশনের সব পরিবর্তন ফিরিয়ে নিয়ে ==Atomicity== রক্ষা করে **Recovery Manager (Undo Log)**।'
      },
      {
        q: 'In the transaction state diagram, which state immediately follows the execution of the final statement of a transaction before changes are flushed permanently?',
        options: ['Active', 'Partially Committed', 'Committed', 'Terminated'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'শেষ স্টেটমেন্ট চলার পর কিন্তু লগ/ডেটা ডিস্কে ফ্লাশ হওয়ার আগ পর্যন্ত অবস্থাটি ==Partially Committed== (Fig. DB9.1)।'
      },
      {
        q: 'Transaction T₂ reads a value written by uncommitted T₁, and then T₁ rolls back. Which concurrency anomaly has occurred?',
        options: ['Lost Update', 'Dirty Read', 'Phantom Read', 'Write Skew'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'অকমিটেড (পরে রোলব্যাক হওয়া) ডেটা পড়াই হলো ==Dirty Read (W-R conflict)==।'
      },
      {
        q: 'Transaction T₁ executes SELECT COUNT(*) WHERE balance > 50000 twice; between the two reads, T₂ inserts a new row with balance = 80000 and commits, so T₁ sees a different count. This is:',
        options: ['Dirty Read', 'Lost Update', 'Phantom Read', 'Cascading Rollback'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'একই range query দুবার চালালে নতুন INSERT/DELETE হওয়া সারি চলে আসাই ==Phantom Read== (gap/predicate lock ছাড়া আটকানো যায় না)।'
      },
      {
        q: 'Which inclusion hierarchy among schedule classes is ALWAYS TRUE?',
        options: ['Recoverable ⊂ Cascadeless ⊂ Strict', 'Strict ⊂ Cascadeless ⊂ Recoverable', 'Cascadeless ⊂ Strict ⊂ Recoverable', 'Recoverable ⊂ Strict ⊂ Cascadeless'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'প্রতিটি Strict শিডিউলই Cascadeless (ACA), এবং প্রতিটি Cascadeless শিডিউলই Recoverable ⇒ ==Strict ⊂ Cascadeless ⊂ Recoverable==।'
      },
      {
        q: 'Consider schedule S: R₁(A), W₂(A), R₂(B), W₁(B). Which statement is TRUE?',
        options: ['S is conflict serializable with order T₁ → T₂', 'S is conflict serializable with order T₂ → T₁', 'S is NOT conflict serializable (cycle T₁ ↔ T₂)', 'S has no conflicting operations'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`R₁(A) → W₂(A)` থেকে এজ **`T₁ → T₂`** এবং `R₂(B) → W₁(B)` থেকে এজ **`T₂ → T₁`** ⇒ সাইকেল বিদ্যমান ⇒ ==NOT conflict serializable==!'
      },
      {
        q: 'Consider schedule S: R₁(X), W₁(X), R₂(X), W₂(Y), C₂, C₁. How is S classified?',
        options: ['Strict', 'Cascadeless only', 'Recoverable only', 'Non-Recoverable'],
        ans: 3,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`T₂` অকমিটেড `X` পড়েছে (`W₁(X) ... R₂(X)`), কিন্তু **`C₂` হয়েছে `C₁`-এর আগে**! তাই ==Non-Recoverable==।'
      },
      {
        q: 'Which two operations on the same data item X by different transactions DO NOT conflict?',
        options: ['R₁(X) and W₂(X)', 'W₁(X) and R₂(X)', 'W₁(X) and W₂(X)', 'R₁(X) and R₂(X)'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Conflict-এর জন্য অন্তত একটি WRITE থাকা আবশ্যক! তাই ==R₁(X) and R₂(X)== কখনোই conflict করে না।'
      },
      {
        q: 'When can a schedule be View Serializable WITHOUT being Conflict Serializable?',
        options: ['Only when all transactions are read-only', 'Only when the schedule contains blind writes', 'Only under READ UNCOMMITTED isolation', 'Never — both classes are identical'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==Blind write== (আগে না পড়েই সরাসরি `W(X)`) থাকলেই কেবল একটি শিডিউল View Serializable হওয়া সত্ত্বেও Non-Conflict-Serializable হতে পারে!'
      },
      {
        q: 'What is the time complexity of testing Conflict Serializability vs testing View Serializability of a schedule?',
        options: ['Both are O(n)', 'Polynomial (Precedence Graph) vs NP-Complete', 'NP-Complete vs Polynomial', 'Both are O(n log n)'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Precedence Graph সাইকেল টেস্ট ==Polynomial O(V + E)==, কিন্তু View Serializability যাচাই ==NP-Complete==!'
      },
      {
        q: 'What additional guarantee does Strict 2PL provide over Basic 2PL?',
        options: ['Eliminates all deadlocks', 'Guarantees strict, cascadeless, and recoverable schedules by holding X-locks until commit/abort', 'Allows lock upgrades during the shrinking phase', 'Prevents all starvation without timestamps'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Strict 2PL== সব **Exclusive (X) লক COMMIT/ABORT পর্যন্ত ধরে রাখে**, ফলে Cascadeless, Recoverable ও Strict নিশ্চিত হয় (যদিও deadlock হতে পারে)।'
      },
      {
        q: 'Which locking protocol holds ALL locks (both Shared S and Exclusive X) until the transaction commits or aborts, ensuring commit order matches serialization order?',
        options: ['Basic 2PL', 'Strict 2PL', 'Rigorous 2PL', 'Optimistic Locking'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Rigorous 2PL== সব S ও X উভয় লকই COMMIT/ABORT পর্যন্ত ধরে রাখে — ফলে ট্রানজ্যাকশনগুলো ঠিক তাদের commit ক্রমেই serialize হয়!'
      },
      {
        q: 'Which lock-based protocol is guaranteed to be DEADLOCK-FREE without needing a Wait-For Graph or timestamps?',
        options: ['Basic 2PL', 'Conservative (Static) 2PL', 'Strict 2PL', 'Rigorous 2PL'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Conservative (Static) 2PL== শুরুতেই সব প্রয়োজনীয় লক একসাথে দাবি করে (hold-and-wait শর্ত ভাঙে) ⇒ তাই এটি **Deadlock-Free**!'
      },
      {
        q: 'In the Wait-Die deadlock prevention scheme, T₁ (TS = 10, older) requests a lock currently held by T₂ (TS = 25, younger). What happens?',
        options: ['T₁ dies (aborts)', 'T₁ waits for T₂', 'T₂ is wounded (aborted)', 'Deadlock occurs immediately'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**Wait-Die** হলো Non-Preemptive: ছোট TS (Older) **WAITS**, বড় TS (Younger) **DIES**! এখানে `10 < 25` ⇒ ==T₁ waits for T₂==।'
      },
      {
        q: 'In the Wound-Wait scheme, T₁ (TS = 10, older) requests a lock currently held by T₂ (TS = 25, younger). What happens?',
        options: ['T₁ waits for T₂', 'T₁ aborts immediately', 'T₂ is wounded (aborted & restarted) and T₁ proceeds', 'Both T₁ and T₂ abort'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**Wound-Wait** হলো Preemptive: Older `T₁` (`10 < 25`) ==wounds (aborts) younger T₂== ও নিজে লক নিয়ে এগিয়ে যায়!'
      },
      {
        q: 'Under the Thomas Write Rule, when a transaction T_i issues W_i(Q) with TS(T_i) ≥ R-TS(Q) and TS(T_i) < W-TS(Q), what action is taken?',
        options: ['Abort and restart T_i', 'Abort the younger transaction', 'Ignore the obsolete write W_i(Q) and let T_i continue', 'Wait until W-TS(Q) decreases'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Thomas Write Rule অনুযায়ী এমন obsolete write ==IGNORE== করা হয় — ফলে `T_i` অকারণে abort হয় না!'
      },
      {
        q: 'In Multi-Version Concurrency Control (MVCC), what is the signature concurrency benefit for mixed read/write workloads?',
        options: ['Writers never block writers', 'Readers never block writers and writers never block readers', 'Transactions never need transaction logs', 'Deadlocks become impossible for all writes'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==MVCC== পুরনো রো সংস্করণ সংরক্ষণ করে বলে **Readers কখনো Writers-কে ব্লক করে না এবং Writers কখনো Readers-কে ব্লক করে না!**'
      },
      {
        q: 'What is the DEFAULT SQL transaction isolation level in PostgreSQL and Oracle?',
        options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'PostgreSQL, Oracle ও SQL Server-এর ডিফল্ট আইসোলেশন লেভেল হলো ==READ COMMITTED== (MySQL InnoDB-এর ডিফল্ট হলো `REPEATABLE READ`)!'
      },
      {
        q: 'In ANSI SQL, which isolation level prevents Dirty Reads and Non-Repeatable Reads, yet still theoretically allows Phantom Reads?',
        options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'ANSI স্ট্যান্ডার্ড অনুযায়ী ==REPEATABLE READ== Dirty ও Non-Repeatable Read আটকায় কিন্তু Phantom Read অনুমোদন করতে পারে।'
      }
    ],
    written: [
      {
        q: 'Define ACID properties in the context of a bank fund transfer (Tk. 10,000 from Account A to Account B). Draw/describe the transaction state diagram and name the exact DBMS component enforcing each ACID property.',
        marks: '10 Marks • BB AP',
        diagram: 'fig-db-tx-acid',
        framework: '1) Bank transfer steps (R/W A, R/W B) -> 2) A, C, I, D definitions mapped to failure scenarios & DBMS managers -> 3) 5-state lifecycle (Active → Part. Commit → Committed / Failed → Aborted → Terminated).',
        modelAnswer: `1. Bank Fund Transfer Transaction (T₁):
\`R(A); A = A − 10000; W(A);  R(B); B = B + 10000; W(B);  COMMIT;\`

2. ACID Properties & Enforcing DBMS Components:
• **Atomicity ("All or Nothing"):** If power fails after \`W(A)\` before \`W(B)\`, Tk. 10,000 must NOT vanish — \`A\` is rolled back! *Enforced by:* **Recovery Manager (Undo Log)**.
• **Consistency:** Total sum \`A + B\` before transfer equals \`A + B\` after transfer, and \`A ≥ 0\` constraint holds. *Enforced by:* **Application Logic + Integrity Constraints**.
• **Isolation:** Another concurrent query checking \`A + B\` mid-transfer must NOT see \`A\` debited without \`B\` credited! *Enforced by:* **Concurrency Control Manager (Locks/2PL/MVCC)**.
• **Durability:** Once \`COMMIT\` confirms transfer to customer, a disk crash 1 second later must NOT lose it! *Enforced by:* **Recovery Manager (Redo Log / WAL)**.

3. Five-State Lifecycle (Fig. DB9.1):
• **Active** → executing reads/writes.
• **Partially Committed** → final statement executed; awaiting WAL flush to disk.
• **Committed** → durable; irreversible (changes need a compensating transaction!).
• **Failed** → error/abort/crash detected from Active or Partially Committed.
• **Aborted** → rolled back to pre-tx state (Terminated after cleanup/restart).`
      },
      {
        q: 'Given schedule S: R₁(X), R₃(X), W₁(X), R₂(X), W₃(X), W₂(X), R₃(Y), W₁(Y) — (a) Construct the Precedence Graph showing every conflicting pair; (b) Determine if S is Conflict Serializable; (c) If not, identify the cycle(s) and show what minimal swap/move would make it serializable.',
        marks: '10 Marks • BUET CSE',
        framework: '1) Enumerate ALL W-R, R-W, W-W conflicts on X and Y -> 2) Draw directed edges -> 3) Detect cycles -> 4) State verdict & fix.',
        modelAnswer: `1. Enumerating Conflicting Pairs (Same item, diff tx, ≥1 Write):
• **On Item X:**
  - \`R₁(X)\` before \`W₃(X)\` ⇒ **\`T₁ → T₃\`**
  - \`R₃(X)\` before \`W₁(X)\` ⇒ **\`T₃ → T₁\`**
  - \`R₃(X)\` before \`W₂(X)\` ⇒ **\`T₃ → T₂\`**
  - \`W₁(X)\` before \`R₂(X)\`, \`W₃(X)\`, \`W₂(X)\` ⇒ \`T₁ → T₂\`, \`T₁ → T₃\`
  - \`R₂(X)\` before \`W₃(X)\` ⇒ **\`T₂ → T₃\`**
  - \`W₃(X)\` before \`W₂(X)\` ⇒ \`T₃ → T₂\`
• **On Item Y:**
  - \`R₃(Y)\` before \`W₁(Y)\` ⇒ \`T₃ → T₁\`

2. Precedence Graph Directed Edges (deduplicated):
\`T₁ → T₃\`,  \`T₃ → T₁\`,  \`T₁ → T₂\`,  \`T₂ → T₃\`,  \`T₃ → T₂\`

3. Cycle Detection & Verdict:
Found cycles: **\`T₁ → T₃ → T₁\`** AND **\`T₂ → T₃ → T₂\`** (and length-3 cycle \`T₁ → T₂ → T₃ → T₁\`).
∴ Schedule \`S\` is ==NOT Conflict Serializable==!

4. Fix (Serializable Equivalent):
Run strictly in serial order (e.g., \`T₁ → T₃ → T₂\`) or enforce **Strict 2PL**, which blocks \`T₃\`'s \`W₃(X)\` and \`T₂\`'s \`R₂(X)\` until \`T₁\` commits and releases its X-lock on \`X\`.`
      },
      {
        q: 'Compare Basic 2PL, Conservative 2PL, Strict 2PL, and Rigorous 2PL. Explain why Deadlock occurs in Strict 2PL with a concrete two-transaction example, and contrast Wait-Die vs Wound-Wait deadlock prevention.',
        marks: '10 Marks • Combined Bank IT',
        diagram: 'fig-db-2pl-aries',
        framework: '1) 2PL rules (Growing → Shrinking) -> 2) Compare all 4 variants on serializability/strictness/deadlock -> 3) Concrete 2-tx deadlock trace -> 4) Wait-Die vs Wound-Wait rules.',
        modelAnswer: `1. Two-Phase Locking Variants (Fig. DB10.1a):
• **Basic 2PL:** Growing (acquire only) → Shrinking (release only). Conflict serializable; NOT cascadeless, NOT strict, NOT deadlock-free.
• **Conservative (Static) 2PL:** Acquires ALL locks before starting. **Deadlock-free**, but low concurrency & requires pre-declaring access set.
• **Strict 2PL:** Holds all **X-locks** until COMMIT/ABORT. Guarantees **Strict + Cascadeless + Recoverable + Conflict Serializable** (industry standard!).
• **Rigorous 2PL:** Holds ALL **S and X locks** until COMMIT/ABORT. Commit order = exact serialization order!

2. Deadlock Example Under Strict 2PL:
• \`T₁: X(A)\` (granted)  |  \`T₂: X(B)\` (granted)
• \`T₁: requests X(B)\` → waits for \`T₂\` (\`T₁ → T₂\`)
• \`T₂: requests X(A)\` → waits for \`T₁\` (\`T₂ → T₁\`)
Wait-For Graph cycle **\`T₁ ↔ T₂\`** ⇒ **DEADLOCK!**

3. Wait-Die vs Wound-Wait (Assume TS(T₁) = 10 older, TS(T₂) = 20 younger):
• **Wait-Die (Non-Preemptive):** Older \`T₁\` waits for \`T₂\`; Younger \`T₂\` requesting \`T₁\`'s lock **DIES (self-aborts)**!
• **Wound-Wait (Preemptive):** Older \`T₁\` requesting \`T₂\`'s lock **WOUNDS (forces abort of) \`T₂\`**; Younger \`T₂\` waits for \`T₁\`.
• Always preserve original timestamp on restart to prevent **starvation**!`
      },
      {
        q: 'Explain Multi-Version Concurrency Control (MVCC) and the four ANSI SQL Isolation Levels. A bank runs an online balance withdrawal API using PostgreSQL default isolation — explain why a race condition (Lost Update / Overdraft) can still occur and write the exact SQL fix.',
        marks: '10 Marks • BIBM / Bank IT',
        framework: '1) MVCC row versioning ("readers don’t block writers") -> 2) 4 ANSI levels + anomalies -> 3) Race condition trace on READ COMMITTED -> 4) Fix via SELECT ... FOR UPDATE or atomic UPDATE WHERE balance >= amount.',
        modelAnswer: `1. MVCC Mechanism:
Instead of overwriting rows in place, MVCC appends a **new row version** tagged with transaction IDs (\`xmin/xmax\`). Each query reads a consistent snapshot visible at its start ⇒ **"Readers never block writers, writers never block readers!"**

2. Four ANSI SQL Isolation Levels:
• **READ UNCOMMITTED:** Allows Dirty, Non-Repeatable, Phantom Reads.
• **READ COMMITTED (PostgreSQL/Oracle default):** Prevents Dirty Read; allows Non-Repeatable & Phantom.
• **REPEATABLE READ (MySQL InnoDB default):** Prevents Dirty & Non-Repeatable; Phantom possible in ANSI spec.
• **SERIALIZABLE:** Prevents all three (plus Write Skew under SSI!).

3. Banking Overdraft Race Under \`READ COMMITTED\` (Balance = Tk. 1,000):
• User fires two simultaneous Tk. 800 withdrawals (\`T₁\`, \`T₂\`):
• \`T₁\`: \`SELECT balance FROM acct WHERE id=1;\` → reads **1,000** (sufficient!).
• \`T₂\`: \`SELECT balance FROM acct WHERE id=1;\` → ALSO reads **1,000** (sufficient!).
• \`T₁\`: \`UPDATE acct SET balance = 200 WHERE id=1; COMMIT;\`
• \`T₂\`: \`UPDATE acct SET balance = 200 WHERE id=1; COMMIT;\` ⇒ **Lost Update! Tk. 1,600 withdrawn from Tk. 1,000!**

4. Production-Safe SQL Fixes (pick either):
• **Option A — Atomic Conditional Update (Fastest!):**
  \`UPDATE accounts SET balance = balance - 800 WHERE id = 1 AND balance >= 800;\` (Check \`row_count == 1\`!)
• **Option B — Pessimistic Row Lock:**
  \`BEGIN; SELECT balance FROM accounts WHERE id = 1 FOR UPDATE; ... UPDATE ...; COMMIT;\`
• **Option C — \`SERIALIZABLE\` Isolation** with automatic retry on serialization conflict (\`SQLSTATE 40001\`).`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Crash Recovery (WAL & ARIES), Distributed DBs, CAP & NoSQL
  // =========================================================================
  {
    id: 'it-dbms-ch10-recovery-distributed-nosql',
    title: 'Chapter 10: Crash Recovery (WAL & ARIES), Distributed DBs, CAP Theorem & NoSQL',
    textbook: 'Silberschatz-Korth-Sudarshan (Ch. 19, 23 & 26) • Elmasri-Navathe (Ch. 22, 23 & 24) • Kleppmann (DDIA) • BB AP / Bank IT / BIBM',
    basicsBn: 'ডেটাবেস ক্র্যাশ, পাওয়ার ফেইল, ডিস্ক নষ্ট হওয়া বা নেটওয়ার্ক পার্টিশন — বাস্তব ব্যাংকিং ও ক্লাউড সিস্টেমে এগুলো কোনো "যদি" নয়, বরং "কখন"! এই চূড়ান্ত অধ্যায়ে আমরা শিখব কীভাবে Write-Ahead Logging (WAL) ও আধুনিক ARIES ৩-ফেজ রিকভারি (Analysis → Redo → Undo + CLR) বিদ্যুৎ চলে যাওয়ার পরও ডেটাবেসকে ঠিক সঠিক অবস্থায় ফিরিয়ে আনে; কীভাবে Distributed DB ডেটা ভাগ ও রেপ্লিকেট করে Two-Phase Commit (2PC)-এর মাধ্যমে অ্যাটমিক কমিট করে; কেন CAP Theorem বলে নেটওয়ার্ক পার্টিশনে CP নাকি AP বেছে নিতে হয়; কোন কাজে কোন NoSQL পরিবার (Redis, MongoDB, Cassandra, Neo4j) ব্যবহৃত হয়; এবং OLTP বনাম OLAP (Star vs Snowflake) — সাথে BB AP, Combined Bank IT ও BIBM লিখিত পরীক্ষার সম্পূর্ণ Master Blueprint!',
    sections: [
      {
        heading: 'Failure Types, Buffer Policies (Steal/Force) & Write-Ahead Logging (WAL)',
        body: 'বাফার পুল ম্যানেজার মেমোরিতে পরিবর্তিত (dirty) পেজ কখন ডিস্কে লিখবে — তার ওপর নির্ভর করে ক্র্যাশ রিকভারির সময় Undo লাগবে, Redo লাগবে, নাকি দুটোই লাগবে!',
        bullets: [
          '৩ ধরনের Failure: (১) **Transaction Failure** (logical error / deadlock abort — কেবল Undo); (২) **System Crash** (power loss / OS panic — RAM নষ্ট, ডিস্ক অক্ষত; WAL লাগে); (৩) **Media / Disk Failure** (head crash — Archival Backup + Log replay লাগে!)।',
          '**Steal বনাম No-Steal Policy (UNDO নির্ধারক!):** **Steal** = অকমিটেড ট্রানজ্যাকশনের dirty page ডিস্কে লেখা যাবে (RAM চাপ কম, কিন্তু ক্র্যাশে **UNDO অপরিহার্য!**)। **No-Steal** = কমিটের আগে ডিস্কে লেখা যাবে না (Undo লাগে না, কিন্তু বিশাল RAM লাগে)।',
          '**Force বনাম No-Force Policy (REDO নির্ধারক!):** **Force** = COMMIT-এর সময় সব dirty page ডিস্কে লিখতে হবে (Redo লাগে না, কিন্তু ধীর র‍্যান্ডম ডিস্ক I/O!)। **No-Force** = COMMIT-এ কেবল লগ ফ্লাশ হয় (দ্রুত, কিন্তু ক্র্যাশে **REDO অপরিহার্য!**)।',
          'আধুনিক DBMS-এর পছন্দ — **Steal / No-Force:** প্রায় সব বড় RDBMS (PostgreSQL, Oracle, MySQL InnoDB, SQL Server) **Steal / No-Force** ব্যবহার করে — সর্বোচ্চ runtime পারফরম্যান্স, আর রিকভারিতে **Undo এবং Redo উভয়ই** চলে!',
          'Write-Ahead Logging (WAL) এর ২ স্বর্ণনিয়ম: (১) **Undo Rule:** কোনো ডেটা পেজ ডিস্কে ফ্লাশ হওয়ার **আগেই** তার undo log record (`<T_i, X, V_old, V_new>`) স্থায়ী লগে ফ্লাশ হতে হবে! (২) **Redo Rule:** কোনো ট্রানজ্যাকশন **`COMMIT`** সফল ঘোষণা করার **আগেই** তার সব log record (commit রেকর্ডসহ) স্থায়ী লগে ফ্লাশ হতে হবে!',
          'Deferred বনাম Immediate Update & Idempotence: **Deferred Update** (No-Steal/No-Force) = কেবল **No-Undo / Redo**। **Immediate Update** (Steal/No-Force) = **Undo / Redo**। প্রতিটি Redo ও Undo অবশ্যই **Idempotent** হতে হবে — অর্থাৎ **`redo(redo(x)) = redo(x)`**, যাতে রিকভারির সময় আবার ক্র্যাশ করলেও ডেটা নষ্ট না হয়!'
        ]
      },
      {
        heading: 'Checkpointing, ARIES 3-Phase Recovery & Shadow Paging',
        body: 'লগ ফাইল অসীম বড় হয়ে গেলে ক্র্যাশের পর শুরু থেকে রিড করতে ঘণ্টা লেগে যাবে। তাই Checkpoint ও শিল্প-মানের ARIES অ্যালগরিদম (Fig. DB10.1b) দ্রুত ও নির্ভুল রিকভারি নিশ্চিত করে।',
        diagram: 'fig-db-2pl-aries',
        bullets: [
          'Sharp (Quiescent) বনাম Fuzzy Checkpoint: **Sharp Checkpoint** সব নতুন ট্রানজ্যাকশন থামিয়ে সব dirty page ডিস্কে লেখে (ব্যাংকে ডাউনটাইম অগ্রহণযোগ্য!)। **Fuzzy Checkpoint** (ARIES) চালু সিস্টেমেই **Transaction Table (TT)** ও **Dirty Page Table (DPT)** লগে লিখে রাখে — কোনো ব্লকিং নেই!',
          'ARIES মূল কাঠামো (LSN চেইন): প্রতিটি লগ রেকর্ডের একটি ক্রমবর্ধমান **LSN (Log Sequence Number)** থাকে। প্রতিটি ডেটা পেজে থাকে **`pageLSN`** (সর্বশেষ যে লগ এই পেজ বদলেছে); প্রতিটি লগে **`prevLSN`** (একই ট্রানজ্যাকশনের আগের লগ); DPT-তে **`recLSN`** (পেজটি প্রথম dirty করার লগ LSN)।',
          'Phase 1 — **Analysis (Forward):** শেষ checkpoint থেকে লগের শেষ পর্যন্ত forward স্ক্যান করে ২টি টেবিল পুনর্গঠন করে: (ক) ক্র্যাশের সময় **কোন কোন ট্রানজ্যাকশন active ছিল** (`Loser` তালিকা — যাদের Undo করতে হবে!) এবং (খ) **কোন কোন পেজ dirty ছিল** ও সবচেয়ে ছোট `recLSN` কত (`RedoLSN`)!',
          'Phase 2 — **Redo ("Repeating History"):** সবচেয়ে ছোট `recLSN` থেকে লগের শেষ পর্যন্ত forward স্ক্যান করে **সব ট্রানজ্যাকশনের (even Loser/Aborted!)** আপডেট পুনরায় প্রয়োগ করে — শুধু তখনই স্কিপ করে যখন পেজটি DPT-তে নেই, অথবা `recLSN > LSN`, অথবা ডিস্কের **`pageLSN ≥ LSN`**!',
          'Phase 3 — **Undo (Backward + CLR):** Loser ট্রানজ্যাকশনগুলোর সব আপডেট লগের শেষ থেকে উল্টো দিকে (`prevLSN` ধরে) Undo করে! প্রতিটি Undo করার সময় একটি **CLR (Compensation Log Record)** লেখে যাতে থাকে **`undoNextLSN`** — ফলে Undo চলাকালীন আবার ক্র্যাশ করলেও **Undo কখনো Undo করতে হয় না** (bounded recovery!)।',
          'Shadow Paging (No-Log বিকল্প): দুটি পেজ টেবিল রাখা হয় — **Shadow Page Table** (অপরিবর্তিত পুরনো কপি) ও **Current Page Table** (copy-on-write নতুন পেজ)। COMMIT মানে কেবল root pointer অদলবদল! সুবিধা: লগ লাগে না, তাৎক্ষণিক রিকভারি। অসুবিধা: **ডেটা fragmentation**, high commit overhead, এবং **concurrency সমর্থন কঠিন**!'
        ]
      },
      {
        heading: 'Distributed Databases: Fragmentation, Replication & Two-Phase Commit (2PC)',
        body: 'বড় ব্যাংক ও গ্লোবাল সিস্টেম ডেটাকে একাধিক ভৌগোলিক সার্ভার বা নোডে ভাগ করে রাখে — উচ্চ availability ও দ্রুত local access-এর জন্য, কিন্তু এতে অ্যাটমিক কমিট ও কনসিস্টেন্সির জটিলতা বাড়ে।',
        bullets: [
          'Fragmentation-এর ৩ ধরন ও ৩ নিয়ম: **Horizontal Fragmentation (`σ`)** = সারি অনুযায়ী ভাগ (যেমন ঢাকা ও চট্টগ্রাম শাখার অ্যাকাউন্ট); **Vertical Fragmentation (`π`)** = কলাম অনুযায়ী ভাগ (অবশ্যই **PK সব ফ্র্যাগমেন্টে থাকতে হবে!**); **Hybrid** = উভয়ের মিশ্রণ। ৩ সঠিকতা নিয়ম: **Completeness** (কোনো ডেটা বাদ না পড়া), **Reconstruction** (`∪` বা `⋈` করে মূল টেবিল ফেরত পাওয়া), **Disjointness** (অপ্রয়োজনীয় ডুপ্লিকেট না থাকা)।',
          'Replication কৌশল: **Synchronous Replication** = সব রেপ্লিকায় লেখা শেষ না হলে COMMIT নয় (শক্তিশালী consistency, বেশি latency — ব্যাংক লেজার!)। **Asynchronous Replication** = লিডার আগে COMMIT করে পরে কপি পাঠায় (দ্রুত, কিন্তু লিডার ক্র্যাশে সামান্য data loss হতে পারে!)।',
          'Two-Phase Commit (2PC) — Phase 1 (Prepare / Voting): Coordinator সব participant-কে **`PREPARE`** পাঠায়। প্রতিটি participant নিজের লগ/লক ফ্লাশ করে রেডি হলে **`VOTE_COMMIT (YES)`** পাঠায়, নতুবা **`VOTE_ABORT (NO)`**!',
          'Two-Phase Commit (2PC) — Phase 2 (Commit / Abort): **সবাই `YES`** দিলে Coordinator লগে `COMMIT` লিখে সবাইকে **`GLOBAL_COMMIT`** পাঠায়; **যেকোনো ১ জন `NO`** দিলে সবাইকে **`GLOBAL_ABORT`** পাঠায়! মোট মেসেজ (n participants): **`4n`** (`prepare + vote + decision + ack`)।',
          '2PC-এর মারাত্মক দুর্বলতা — **Blocking Problem:** কোনো participant `VOTE_COMMIT` পাঠিয়ে দেওয়ার পর যদি **Coordinator ক্র্যাশ করে**, তবে ওই participant নিজের লক ছাড়তে পারে না, কমিটও করতে পারে না, অ্যাবর্টও করতে পারে না — Coordinator ফিরে না আসা পর্যন্ত **BLOCKED** থাকে! (সমাধান: 3PC বা Raft/Paxos consensus!)।',
          'Microservices-এ Saga Pattern: দূরবর্তী সার্ভিসগুলোতে 2PC-এর লক ব্লকিং এড়াতে দীর্ঘ লেনদেনকে ছোট local transaction-এর শৃঙ্খলে ভাগ করা হয়; মাঝপথে ব্যর্থ হলে পূর্ববর্তী ধাপগুলোর জন্য **Compensating Transactions** (Undo API) চালানো হয়!'
        ]
      },
      {
        heading: 'CAP Theorem, PACELC & BASE vs ACID Properties',
        body: 'ডিস্ট্রিবিউটেড ডেটা স্টোর ডিজাইনের সবচেয়ে বিখ্যাত উপপাদ্য হলো Eric Brewer-এর **CAP Theorem** (Fig. DB10.1c) — যা প্রমাণ করে নেটওয়ার্ক বিভক্ত হলে Consistency ও Availability একসাথে দেওয়া গাণিতিকভাবে অসম্ভব!',
        bullets: [
          'CAP-এর ৩টি স্তম্ভ: **C — Consistency (Linearizability):** প্রতিটি রিড সর্বশেষ সফল রাইট অথবা ত্রুটি পাবে (সব নোডে একই সত্য!)। **A — Availability:** প্রতিটি নন-ফেইল্ড নোড প্রতিটি রিকোয়েস্টে একটি বৈধ নন-এরর রেসপন্স দেবে। **P — Partition Tolerance:** নোডগুলোর মাঝে নেটওয়ার্ক মেসেজ হারালেও বা দেরি হলেও সিস্টেম চালু থাকবে!',
          'কেন কেবল ২টি (CP নাকি AP): বাস্তব ডিস্ট্রিবিউটেড নেটওয়ার্কে **পার্টিশন (`P`) অনিবার্য** (ক্যাবল কাটা, সুইচ ফেইল, GC pause) — তাই **`CA` কোনো বাস্তব ডিস্ট্রিবিউটেড বিকল্প নয়** (কেবল একক সার্ভার RDBMS!)। পার্টিশন ঘটলে বেছে নিতে হয়: **`CP`** অথবা **`AP`**!',
          '**CP Systems (Consistency + Partition Tolerance):** পার্টিশনের সময় stale ডেটা না দিয়ে write/read ব্লক বা error রিটার্ন করে! উদাহরণ: **HBase, MongoDB (majority write), ZooKeeper, etcd, Google Spanner** — ব্যাংকিং ব্যালেন্স ও কনফিগারেশন স্টোরে অপরিহার্য!',
          '**AP Systems (Availability + Partition Tolerance):** পার্টিশনের সময়ও সব নোড সাড়া দেয় (ভিন্ন নোডে সাময়িকভাবে পুরনো/ভিন্ন ডেটা থাকতে পারে — পরে reconcile হয়!)। উদাহরণ: **Apache Cassandra, Amazon DynamoDB (default), CouchDB, Riak** — শপিং কার্ট, সোশ্যাল ফিড, লগ কালেকশনে সেরা!',
          '**PACELC Theorem (সম্প্রসারিত):** পার্টিশন (`P`) ঘটলে `A` নাকি `C` বেছে নাও; **E**lse (স্বাভাবিক অবস্থায়) **`L`atency** নাকি **`C`onsistency** বেছে নাও! (যেমন: DynamoDB = `PA/EL`, Cassandra = `PA/EL`, Google Spanner = `PC/EC`, MongoDB = `PC/EC`)।',
          '**ACID বনাম BASE:** RDBMS অনুসরণ করে **ACID** (strong consistency, pessimistic locking); অনেক AP NoSQL অনুসরণ করে **BASE** = **B**asically **A**vailable, **S**oft state, **E**ventual consistency (রিড/রাইট আপডেট থামলে একসময় সব নোড একই মানে পৌঁছাবে!)।'
        ]
      },
      {
        heading: 'NoSQL Four Families & Polyglot Persistence Architecture',
        body: 'সব ডেটা ছকে (table) ভালোভাবে আঁটে না! আধুনিক সিস্টেমে কাজের ধরন অনুযায়ী সঠিক RDBMS বা NoSQL ডেটাবেস বেছে নেওয়ার কৌশলকে **Polyglot Persistence** বলে।',
        bullets: [
          '১. **Key-Value Store** (`Redis`, `Amazon DynamoDB`, `Memcached`): সবচেয়ে সরল ডেটা মডেল (`key → opaque blob`) — ইন-মেমোরি **`O(1)` সাব-মিলিসেকেন্ড** অ্যাক্সেস! ব্যবহার: session store, API caching, rate limiter, leaderboard, OTP storage।',
          '২. **Document Store** (`MongoDB`, `CouchDB`, `Firestore`): স্ব-বর্ণিত **JSON / BSON** ডকুমেন্ট কালেকশন — ফ্লেক্সিবল স্কিমা, নেস্টেড অবজেক্ট ও অ্যারে! ব্যবহার: e-commerce product catalog, CMS, user profile। (Embedded document দ্রুত read দেয়; Referenced document আপডেট anomaly কমায়!)।',
          '৩. **Wide-Column / Column-Family Store** (`Apache Cassandra`, `HBase`, `ScyllaDB`): ডাইনামিক কলামযুক্ত স্পার্স রো — **`Partition Key`** (নোড নির্ধারক) + **`Clustering Key`** (সর্ট ক্রম)। অসাধারণ write throughput ও linear horizontal scaling! ব্যবহার: time-series IoT logs, banking audit trail, messaging history।',
          '৪. **Graph Database** (`Neo4j`, `Amazon Neptune`): ডেটা নোড (vertex) ও রিলেশনশিপ (edge) হিসেবে সংরক্ষিত; **Index-Free Adjacency** ব্যবহার করে deep traversal (`friend-of-friend-of-friend`) করে অতি দ্রুত (**Cypher** কোয়েরি ভাষা)! ব্যবহার: **fraud ring detection**, recommendation engine, network topology।',
          'Quorum Consistency সূত্র (`R + W > N`): ডিস্ট্রিবিউটেড Dynamo/Cassandra-তে `N` রেপ্লিকার মধ্যে রাইট `W` ও রিড `R` নোডে সম্পন্ন হলে যদি **`R + W > N`** হয়, তবে অন্তত ১টি ওভারল্যাপিং নোড সর্বশেষ মান জানবে (**Strong Read Consistency**); `W + R ≤ N` হলে কেবল Eventual Consistency!',
          'কখন RDBMS বাদ দেবে না: জটিল multi-row **ACID transactions** (যেমন core banking ledger, double-entry accounting), সমৃদ্ধ ad-hoc `JOIN` এবং কঠোর schema integrity যেখানে বাধ্যতামূলক — সেখানে PostgreSQL/Oracle-ই সর্বশ্রেষ্ঠ!'
        ]
      },
      {
        heading: 'Data Warehousing (OLTP vs OLAP, Star vs Snowflake) & BB AP Written Master Blueprint',
        body: 'ব্যাংকের দৈনন্দিন লেনদেন (OLTP) আর ব্যবস্থাপনার ঐতিহাসিক বিশ্লেষণ (OLAP) একই ডেটাবেসে চালালে দুটিই ধীর হয়ে যায়! তাই Data Warehouse ও Dimensional Modeling ব্যবহৃত হয় — এবং নিচে রয়েছে পূর্ণ পরীক্ষার Master Blueprint।',
        bullets: [
          '**OLTP বনাম OLAP:** **OLTP** (core banking, ATM) = বর্তমান ডেটা, ক্ষুদ্র read/write, **3NF normalized**, **row-oriented** storage, হাজারো concurrent ব্যবহারকারী। **OLAP** (BI reports, fraud trends) = ঐতিহাসিক বিশাল ডেটা (TB–PB), বিশাল read-only aggregation (`SUM/AVG/GROUP BY`), **denormalized**, **column-oriented** storage (Parquet/ClickHouse/Snowflake)!',
          '**Star Schema বনাম Snowflake Schema:** **Star Schema**-এ কেন্দ্রে থাকে ১টি বড় **Fact Table** (measures + FKs যেমন `amount, qty`) এবং চারপাশে **denormalized Dimension Tables** (কম JOIN, দ্রুত কোয়েরি!)। **Snowflake Schema**-এ Dimension টেবিলগুলো আবার normalize করে ভাঙা থাকে (কম জায়গা, কিন্তু বেশি JOIN!)। (**Galaxy / Fact Constellation** = একাধিক Fact টেবিল shared dimension ভাগ করে!)।',
          '**OLAP ৫টি মূল অপারেশন:** **Roll-up** (বিস্তারিত → সারসংক্ষেপ, যেমন দিন → মাস → বছর), **Drill-down** (সারসংক্ষেপ → বিস্তারিত), **Slice** (১টি dimension ফিক্সড), **Dice** (একাধিক dimension-এ sub-cube নির্বাচন), **Pivot / Rotate** (অক্ষ ঘোরানো)।',
          '**BB AP / Bank IT লিখিত Master Blueprint (SQL ও Schema):** লিখিত SQL প্রশ্নে সর্বদা চেক করো: `NULL` আচরণ (`NOT IN` vs `NOT EXISTS`, `COUNT(*)` vs `COUNT(col)`), `WHERE` বনাম `HAVING`, `GROUP BY`-এ non-aggregated কলাম, Correlated vs Derived table (`DENSE_RANK()` দিয়ে N-th highest salary!), এবং `INNER` বনাম `LEFT OUTER JOIN`।',
          '**Normalization ও Indexing লিখিত Blueprint:** FD দেওয়া থাকলে আগে Attribute Closure বের করে Candidate Keys চিহ্নিত করো → Minimal Cover → সর্বোচ্চ বৈধ Normal Form (1NF→2NF→3NF→BCNF) → Lossless Join (`R₁∩R₂` key হতে হবে) ও Dependency Preservation যাচাই করো!',
          '**Concurrency, Recovery ও System Design Blueprint:** সিস্টেম ডিজাইনে লিখো: (ক) Core Ledger → **PostgreSQL** (`SERIALIZABLE` / atomic `UPDATE` + WAL Steal/No-Force); (খ) Session/OTP/Rate Limit → **Redis** (TTL); (গ) Audit/Event Stream → **Cassandra/Kafka** (`PA/EL`); (ঘ) Fraud Graph → **Neo4j**; (ঙ) Analytics → **Star Schema OLAP Warehouse**!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: Buffer Management Policies (Steal / Force) & Recovery Requirements Matrix',
        headers: ['Policy Combination', 'Undo Needed?', 'Redo Needed?', 'Runtime Performance', 'Real-World Example'],
        rows: [
          ['No-Steal / Force', 'No', 'No', 'Worst (huge RAM + slow commit)', 'Theoretical baseline only'],
          ['No-Steal / No-Force', 'No', 'Yes', 'Good (needs large RAM buffer)', 'Deferred Update (No-Undo/Redo)'],
          ['Steal / Force', 'Yes', 'No', 'Slow commits (random writes)', 'Immediate Update (Undo/No-Redo)'],
          ['Steal / No-Force', 'Yes', 'Yes', 'Best (fast commits + small RAM)', 'ARIES / PG / Oracle / InnoDB'],
          ['Shadow Paging', 'No (swap ptr)', 'No (swap ptr)', 'High commit overhead + frag.', 'Old System R / LMDB variant'],
          ['ARIES Analysis Phase', 'Finds losers', 'Finds RecLSN', 'Forward from last checkpoint', 'Rebuilds TT & DPT'],
          ['ARIES Redo Phase', 'Repeats ALL', 'Yes (idemp.)', 'Forward from min RecLSN', 'Skips if pageLSN >= LSN'],
          ['ARIES Undo Phase', 'Yes + CLR', 'CLR logged', 'Backward via prevLSN', 'undoNextLSN bounds restarts']
        ]
      },
      {
        title: 'Table 10.2: NoSQL Four Families vs RDBMS & CAP/PACELC Classification',
        headers: ['Database / Family', 'Data Model', 'CAP Profile', 'Strength / Speed', 'Classic Banking / Govt Use Case'],
        rows: [
          ['PostgreSQL / Oracle (RDBMS)', 'Relational Tables', 'CA (1 node) / CP', 'Full ACID, rich SQL JOINs', 'Core banking ledger, accounts'],
          ['Redis (Key-Value)', 'Key → Value/DS', 'CP (cluster)*', 'O(1) sub-ms in-memory', 'OTP, session cache, rate limit'],
          ['MongoDB (Document)', 'JSON / BSON docs', 'CP (default)', 'Flexible schema, nested docs', 'KYC profile, product catalog'],
          ['Cassandra (Wide-Column)', 'Partition+Cluster', 'AP (PA/EL)', 'Massive write scale, multi-DC', 'Audit logs, SMS/tx time-series'],
          ['HBase (Wide-Column)', 'Column families', 'CP (PC/EC)', 'Strong consistency on HDFS', 'Big historical lookup tables'],
          ['Amazon DynamoDB (KV/Doc)', 'Key + JSON attrs', 'AP/CP tunable', 'Serverless predictable ms', 'E-commerce cart, tx metadata'],
          ['Neo4j (Graph)', 'Nodes + Edges', 'CP / Causal', 'Index-free deep traversal', 'AML fraud ring & money trail'],
          ['ZooKeeper / etcd (Coord.)', 'Hierarchical KV', 'CP (Raft/ZAB)', 'Leader election, consensus', 'Distributed locks & config']
        ]
      },
      {
        title: 'Table 10.3: OLTP vs OLAP & Star vs Snowflake Schema Comparison Matrix',
        headers: ['Dimension / Feature', 'OLTP (Operational DB)', 'OLAP (Data Warehouse)', 'Star Schema', 'Snowflake Schema'],
        rows: [
          ['Primary Purpose', 'Day-to-day tx CRUD', 'Historical BI & analytics', 'Fast BI query reads', 'Storage-efficient BI'],
          ['Normalization', 'Highly normalized (3NF)', 'Denormalized / Dim.', 'Denormalized dims', 'Normalized sub-dims'],
          ['Storage Layout', 'Row-oriented pages', 'Column-oriented files', 'Fact + flat dims', 'Fact + branched dims'],
          ['Query Pattern', 'Short point lookups', 'Huge GROUP BY / SUM', 'Fewer SQL JOINs', 'More SQL JOINs'],
          ['Data Freshness', 'Real-time current', 'Batch / CDC historical', 'Daily/hourly ETL', 'Daily/hourly ETL'],
          ['Concurrency / Users', 'Thousands of clerks/ATMs', 'Dozens of analysts', 'BI dashboards', 'Complex ad-hoc ETL'],
          ['Typical DB Size', 'GBs – few TBs', 'TBs – Petabytes (PB)', 'Redundancy higher', 'Redundancy lower'],
          ['Example Systems', 'PostgreSQL, Oracle, SQL Svr', 'Snowflake, BigQuery, CH', 'Power BI / Tableau', 'Enterprise DW core']
        ]
      }
    ],
    formulas: [
      {
        name: 'WAL Undo Rule (Before Page Flush)',
        eq: 'flushedLSN ≥ pageLSN',
        note: 'Log record MUST reach stable disk before dirty data page is written.'
      },
      {
        name: 'ARIES Redo Skip Condition',
        eq: 'Skip Redo if: P ∉ DPT,  or LSN < DPT[P].recLSN,  or disk pageLSN ≥ LSN',
        note: 'Guarantees idempotent repeating-history without redundant writes.'
      },
      {
        name: 'Quorum Strong Consistency Condition',
        eq: 'R + W > N   and   W > [[N|2]]',
        note: 'R = read quorum, W = write quorum, N = total replicas (Dynamo/Cassandra).'
      },
      {
        name: '2PC Message Complexity (n Participants)',
        eq: 'Messages_2PC = 4n   (Prepare + Vote + Decision + Ack)',
        note: '2 rounds (4n msgs) in failure-free case; coordinator crash blocks!'
      },
      {
        name: 'Horizontal Fragmentation Rules',
        eq: 'R = ⋃ R_i   and   R_i ∩ R_j = ∅  (i ≠ j)',
        note: 'Completeness (union = R), Disjointness (no duplicate rows).'
      },
      {
        name: 'Vertical Fragmentation Reconstruction',
        eq: 'R = R₁ ⋈_(PK) R₂ ⋈_(PK) … ⋈_(PK) R_k',
        note: 'Primary Key must be replicated in every vertical fragment!'
      },
      {
        name: 'Redo & Undo Idempotence Property',
        eq: 'Redo(Redo(S)) = Redo(S),   Undo(Undo(S)) = Undo(S)',
        note: 'Safe even if repeated crashes occur during recovery itself.'
      },
      {
        name: 'Star Schema Fact-Table Join Count',
        eq: 'Joins_Star = d   (for d dimension tables)',
        note: 'Snowflake schema requires d + k joins (k = normalized sub-levels).'
      },
      {
        name: 'CAP Theorem Partition Trade-off',
        eq: 'During Network Partition (P): choose CP or AP  (not both C & A)',
        note: 'CA is only achievable on a non-partitioned single-node system.'
      },
      {
        name: 'Maximum Replication Fault Tolerance (Raft/Paxos)',
        eq: 'f_max = ⌊[[N − 1|2]]⌋   (e.g. N = 5 tolerates f = 2 failures)',
        note: 'Majority quorum requires ⌊N/2⌋ + 1 live nodes (odd N preferred!).'
      }
    ],
    workedExamples: [
      {
        title: 'ARIES 3-Phase Crash Recovery Trace (Analysis → Redo → Undo + CLR)',
        problem: 'Given the WAL log below and a system crash right after LSN 70 (assume disk holds `pageLSN(P1) = 20`, `pageLSN(P2) = 30`, `pageLSN(P3) = 0`), trace ALL 3 ARIES phases (Analysis, Redo, Undo) and list the exact final state of transactions `T₁, T₂, T₃`:\n• `LSN 10: <checkpoint>` (TT empty, DPT empty)\n• `LSN 20: <T₁, P1, old=10, new=20>`\n• `LSN 30: <T₂, P2, old=50, new=60>`\n• `LSN 40: <T₁, commit>`\n• `LSN 50: <T₃, P3, old=100, new=150>`\n• `LSN 60: <T₃, P1, old=20, new=25>`\n• `LSN 70: <T₂, abort>` (not yet undone before crash!)',
        diagram: 'fig-db-2pl-aries',
        steps: `Given Crash Log & Disk PageLSNs:
Disk: \`pageLSN(P1) = 20\`, \`pageLSN(P2) = 30\`, \`pageLSN(P3) = 0\`

Step 1 — Phase 1: ANALYSIS (Forward from Checkpoint LSN 10):
• \`LSN 20\`: Add \`T₁\` (active, lastLSN=20) to TT; Add \`P1\` (recLSN=20) to DPT.
• \`LSN 30\`: Add \`T₂\` (active, lastLSN=30) to TT; Add \`P2\` (recLSN=30) to DPT.
• \`LSN 40\`: \`T₁\` **commits** ⇒ **REMOVE \`T₁\` from TT!** (Winner!)
• \`LSN 50\`: Add \`T₃\` (active, lastLSN=50) to TT; Add \`P3\` (recLSN=50) to DPT.
• \`LSN 60\`: Update \`T₃\` (lastLSN=60); \`P1\` already in DPT (keep recLSN=20!).
• \`LSN 70\`: \`T₂\` aborted (still needs Undo!).
Result of Analysis:
• **Winners (Committed):** ==T₁==
• **Losers (Need Undo):** ==T₂ (lastLSN=70), T₃ (lastLSN=60)==
• **DPT:** \`P1 (recLSN=20), P2 (recLSN=30), P3 (recLSN=50)\` ⇒ **RedoLSN = min(20, 30, 50) = ==20==**

Step 2 — Phase 2: REDO (Forward from RedoLSN = 20 — Repeat History!):
• \`LSN 20\` (\`P1\`): disk \`pageLSN(P1)=20 ≥ 20\` ⇒ **SKIP** (already on disk!)
• \`LSN 30\` (\`P2\`): disk \`pageLSN(P2)=30 ≥ 30\` ⇒ **SKIP** (already on disk!)
• \`LSN 50\` (\`P3\`): disk \`pageLSN(P3)=0 < 50\` ⇒ **REDO P3 ← 150**, set \`pageLSN(P3)=50\`!
• \`LSN 60\` (\`P1\`): disk \`pageLSN(P1)=20 < 60\` ⇒ **REDO P1 ← 25**, set \`pageLSN(P1)=60\`!
(Notice: Redo repeats history for \`T₃\` too before Undo starts!)

Step 3 — Phase 3: UNDO (Backward from largest Loser LSN: 70 → 60 → 50 → 30):
• Undo \`LSN 60\` (\`T₃\`): **P1 ← 20**, write \`<CLR: T₃, P1=20, undoNextLSN=50>\`
• Undo \`LSN 50\` (\`T₃\`): **P3 ← 100**, write \`<CLR: T₃, P3=100, undoNextLSN=null>\`, log \`<T₃ end>\`
• Undo \`LSN 30\` (\`T₂\`): **P2 ← 50**, write \`<CLR: T₂, P2=50, undoNextLSN=null>\`, log \`<T₂ end>\`

Final Consistent DB State:
==P1 = 20== (T₁ preserved!), ==P2 = 50== (T₂ undone!), ==P3 = 100== (T₃ undone!)`,
        shortcut: 'ARIES-এ ৩টি প্রশ্নই সবচেয়ে বেশি আসে: (১) **Redo শুরু** = DPT-এর সর্বনিম্ন `recLSN` থেকে; (২) **Redo স্কিপ** = যখন `pageLSN ≥ LSN`; (৩) **Undo** = কেবল Loser ট্রানজ্যাকশনগুলোর জন্য উল্টো ক্রমে, এবং প্রতিটি Undo-তে একটি **CLR** লেখা হয়!'
      },
      {
        title: 'Deferred vs Immediate Update Crash Recovery Comparison',
        problem: 'Consider two transactions executing before a crash (no checkpoint):\n`<T₁ start>, <T₁, A, 1000, 900>, <T₁, B, 500, 600>, <T₁ commit>, <T₂ start>, <T₂, C, 200, 350>` — **CRASH!**\nDetermine exact `UNDO` and `REDO` lists and final values of `A, B, C` under (a) Deferred Update (No-Undo/Redo) and (b) Immediate Update (Undo/Redo).',
        steps: `Log Inspection:
• \`T₁\` has \`<T₁ commit>\` in the log ⇒ **Committed (Winner)**
• \`T₂\` has NO \`<T₂ commit>\` in the log ⇒ **Uncommitted (Loser)**

Part (a) — Deferred Update (No-Steal / No-Force):
Since dirty pages of uncommitted \`T₂\` were NEVER written to disk:
• **UNDO list:** ==NONE (empty)==
• **REDO list:** ==T₁== (apply \`A = 900, B = 600\`)
• Final DB values: \`A = 900, B = 600, C = 200\` (C was never modified on disk!)

Part (b) — Immediate Update (Steal / No-Force):
Since uncommitted \`T₂\` MAY have written \`C = 350\` to disk:
• **UNDO list:** ==T₂== (restore old value \`C = 200\`)
• **REDO list:** ==T₁== (ensure new values \`A = 900, B = 600\`)
• Final DB values: ==A = 900, B = 600, C = 200==

Answer: Deferred → Undo = ==∅==, Redo = ==T₁==; Immediate → Undo = ==T₂==, Redo = ==T₁==; Final state ==A=900, B=600, C=200==.`,
        shortcut: 'সোনালি নিয়ম: লগে **`commit` থাকলে → REDO**, লগে **`commit` না থাকলে → UNDO** (Immediate Update-এ); Deferred-এ **UNDO কখনোই থাকে না!**'
      },
      {
        title: 'Quorum Consistency Calculation (R + W > N) in Distributed NoSQL',
        problem: 'A distributed Cassandra cluster replicates every banking audit record across `N = 5` nodes. Evaluate whether each `(W, R)` configuration provides **Strong Read Consistency** (`R + W > N`) and calculate how many node failures each can tolerate for writes and reads: (a) `W = 3, R = 3`; (b) `W = 2, R = 2`; (c) `W = 5, R = 1` (Write-all/Read-one); (d) `W = 1, R = 5` (Write-one/Read-all).',
        steps: `Condition for Strong Read Consistency (guaranteed overlap):
**\`R + W > N\`** (here \`N = 5\`)  |  Max write faults = \`N − W\`,  Max read faults = \`N − R\`

Step 1 — (a) W = 3, R = 3 (Balanced Quorum):
\`3 + 3 = 6 > 5\` ⇒ **YES, Strong Consistency!** ✓
Tolerates up to \`5 − 3 = 2\` dead nodes for writes AND \`2\` dead nodes for reads!

Step 2 — (b) W = 2, R = 2 (Sloppy / Eventual):
\`2 + 2 = 4 ≤ 5\` ⇒ **NO! Eventual Consistency only** (stale reads possible!).
Tolerates \`3\` dead nodes for both reads & writes (ultra-available!).

Step 3 — (c) W = 5, R = 1 (Read-Heavy Strong):
\`5 + 1 = 6 > 5\` ⇒ **YES, Strong Consistency!** ✓
Blazing fast reads (only 1 node!), **but 0 write fault tolerance** (1 dead node blocks all writes!).

Step 4 — (d) W = 1, R = 5 (Write-Heavy Strong):
\`1 + 5 = 6 > 5\` ⇒ **YES, Strong Consistency!** ✓
Blazing fast writes (tolerates 4 dead nodes for writes), **but 0 read fault tolerance**!

Answer: Strong configs = ==(a), (c), (d)==; Best fault-tolerant balanced quorum = ==W = 3, R = 3 (tolerates 2 node failures)==.`,
        shortcut: 'Odd রেপ্লিকা সংখ্যা `N` (যেমন 3 বা 5) নিলে **`W = R = ⌊N/2⌋ + 1`** (যেমন N=3 → 2,2; N=5 → 3,3) সর্বদা সর্বোচ্চ সুষম fault tolerance দেয়!'
      },
      {
        title: 'Two-Phase Commit (2PC) Message Overhead & Coordinator Crash Analysis',
        problem: 'A distributed fund transfer coordinates across `n = 4` regional bank database shards using Two-Phase Commit (2PC). Calculate: (a) total network messages in a normal commit, (b) exact state when Shard 3 replies `VOTE_ABORT`, and (c) what happens if the Coordinator crashes right after sending `PREPARE` and receiving `VOTE_COMMIT` from ALL 4 shards.',
        steps: `Given Data: n = 4 participant shards + 1 Coordinator

Step 1 — (a) Failure-Free Message Count:
• Phase 1 (Voting): Coordinator → 4 \`PREPARE\` msgs + 4 \`VOTE_COMMIT\` replies = **8 messages**
• Phase 2 (Decision): Coordinator → 4 \`GLOBAL_COMMIT\` msgs + 4 \`ACK\` replies = **8 messages**
Total = \`4n = 4 × 4 =\` ==16 messages== (and 2 disk-forced log writes per shard + coordinator!).

Step 2 — (b) Shard 3 Votes \`VOTE_ABORT\`:
Because 2PC requires **UNANIMOUS** consent:
Coordinator logs \`ABORT\`, sends **\`GLOBAL_ABORT\` to ALL 4 shards** (Shards 1, 2, 4 MUST roll back their prepared local locks/changes — atomicity preserved!).

Step 3 — (c) Coordinator Crashes After Collecting All \`VOTE_COMMIT\`:
• Every shard has entered the **\`READY (PREPARED / UNCERTAIN)\`** state!
• They CANNOT commit unilaterally (maybe another shard voted NO!) and CANNOT abort unilaterally (maybe Coordinator already logged COMMIT and told another shard to commit!).
• Result: ==ALL 4 shards remain BLOCKED holding locks== until the Coordinator recovers and reads its durable decision log!

Answer: Normal messages = ==16==; 1 NO vote = ==Global Abort==; Coordinator crash = ==BLOCKING problem (locks held)==.`,
        shortcut: '2PC-এর মূল কথা: **একজন NO বললেই সবাই Abort**, আর Coordinator মরলে সবাই **Ready/Uncertain অবস্থায় BLOCKED**! (মোট মেসেজ = `4n`)'
      },
      {
        title: 'Fragmentation Correctness Verification (Completeness, Reconstruction, Disjointness)',
        problem: 'Relation `ACCT(acct_no, branch, balance)` has tuples: `(101, Dhaka, 5000)`, `(102, Dhaka, 8000)`, `(103, Ctg, 3000)`, `(104, Sylhet, 7000)`. Evaluate whether the following decompositions satisfy **Completeness**, **Reconstruction**, and **Disjointness**:\n(a) Horizontal: `F₁ = σ_(branch="Dhaka")(ACCT)`, `F₂ = σ_(branch="Ctg")(ACCT)`\n(b) Vertical: `V₁ = π_(branch, balance)(ACCT)`, `V₂ = π_(acct_no, balance)(ACCT)`\n(c) Vertical: `V₁ = π_(acct_no, branch)(ACCT)`, `V₂ = π_(acct_no, balance)(ACCT)`.',
        steps: `Check the 3 Distributed Fragmentation Correctness Rules:

• **(a) Horizontal \`F₁ (Dhaka)\`, \`F₂ (Ctg)\`:**
  - Completeness: \`(104, Sylhet, 7000)\` is **MISSING!** ✗
  - Reconstruction: \`F₁ ∪ F₂ ≠ ACCT\` ✗
  - Disjointness: \`F₁ ∩ F₂ = ∅\` ✓
  ⇒ ==INVALID Decomposition== (missing Sylhet fragment!).

• **(b) Vertical \`V₁(branch, balance)\`, \`V₂(acct_no, balance)\`:**
  - Completeness: all attributes present ✓
  - Reconstruction: **Primary Key \`acct_no\` is missing from \`V₁\`!** Joining on \`balance\` (non-key!) can produce spurious tuples if two accounts share the same balance! ✗
  ⇒ ==INVALID Decomposition== (lossy join!).

• **(c) Vertical \`V₁(acct_no, branch)\`, \`V₂(acct_no, balance)\`:**
  - Completeness: \`{acct_no, branch, balance}\` all present ✓
  - Reconstruction: \`V₁ ⋈_(acct_no) V₂ = ACCT\` (PK \`acct_no\` in both!) ✓
  - Disjointness: non-PK attributes \`{branch} ∩ {balance} = ∅\` ✓
  ⇒ ==VALID Lossless Vertical Fragmentation!==

Answer: (a) ==Invalid (incomplete)==; (b) ==Invalid (missing PK in V₁)==; (c) ==Valid==.`,
        shortcut: 'Vertical Fragmentation-এ সবসময় এক সেকেন্ডে চেক করো: **প্রতিটি ফ্র্যাগমেন্টে Primary Key আছে কি না!** না থাকলে সোজা INVALID (lossy)!'
      }
    ],
    setterTraps: [
      'Trap 1 — Steal মানেই Redo নয়, Steal মানে Undo: অনেকেই উল্টো মনে করে! সঠিক ম্যাপিং: Steal ⇒ UNDO লাগে (অকমিটেড পেজ ডিস্কে গেছে); No-Force ⇒ REDO লাগে (কমিটেড পেজ এখনো ডিস্কে যায়নি)!',
      'Trap 2 — ARIES Redo কেবল Winner-এর জন্য নয়: ARIES-এর Redo ফেজে ("Repeating History") Winner ও Loser সবারই মিসিং আপডেট পুনরায় প্রয়োগ করা হয়, তারপর Undo ফেজে Loser-দের উল্টো দিকে Undo করা হয়!',
      'Trap 3 — CAP Theorem-এ "CA" কোনো ডিস্ট্রিবিউটেড বিকল্প নয়: নেটওয়ার্ক পার্টিশন বাস্তবে এড়ানো যায় না, তাই ডিস্ট্রিবিউটেড সিস্টেমে পছন্দটি সর্বদা CP নাকি AP (CA কেবল সিঙ্গল-নোড RDBMS!)।',
      'Trap 4 — 2PC Non-Blocking নয়: Two-Phase Commit অ্যাটমিক হলেও Blocking! Coordinator PREPARE-এর পর ক্র্যাশ করলে READY participant-রা লক ধরে আটকে থাকে।',
      'Trap 5 — Star বনাম Snowflake Join খরচ: Snowflake বেশি normalized হওয়ায় স্টোরেজ কম লাগে, কিন্তু query-তে বেশি JOIN লাগে বলে Star Schema সাধারণত BI রিডিংয়ে দ্রুততর!',
      'Trap 6 — NoSQL মানেই "No ACID": ভুল! আধুনিক MongoDB (4.0+) ও DynamoDB উভয়ই multi-document ACID transaction সমর্থন করে — এবং Redis সিঙ্গল-থ্রেডেড অ্যাটমিক কমান্ড দেয়!'
    ],
    uncommonFramework: `BB AP / Bank IT / BIBM — Recovery, Distributed DB & System Design Blueprint:
1) Buffer Policy → Recovery Check: Steal ⇒ Undo needed; No-Force ⇒ Redo needed. Always cite the two WAL rules (pageLSN ≤ flushedLSN, commit log flushed before ACK).
2) ARIES 3-Phase Attack: (1) Analysis forward from checkpoint → Winners, Losers, DPT/RecLSN; (2) Redo forward from min RecLSN (skip if pageLSN ≥ LSN); (3) Undo losers backward writing CLRs with undoNextLSN.
3) Distributed Design Trade-off: State Fragmentation (Completeness/Reconstruction/Disjointness), Sync vs Async replication, 2PC blocking drawback (propose Saga for microservices!), and exact CAP / PACELC choice (CP for money, AP for logs/feeds).
4) Polyglot NoSQL Picker: KV (Redis: cache/OTP) | Document (MongoDB: catalog/KYC) | Wide-Column (Cassandra: audit/IoT) | Graph (Neo4j: fraud rings) | RDBMS (PostgreSQL: core ledger).
5) DW / Analytics Wrap: Separate OLTP (3NF, row-store) from OLAP (Star/Snowflake, column-store) via ETL/CDC pipeline!`,
    mcqs: [
      {
        q: 'Which buffer management policy combination is used by modern high-performance RDBMS engines like PostgreSQL, Oracle, and SQL Server (requiring both Undo and Redo)?',
        options: ['No-Steal / Force', 'No-Steal / No-Force', 'Steal / Force', 'Steal / No-Force'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Steal / No-Force== সবচেয়ে দ্রুত runtime পারফরম্যান্স দেয় — কারণ অকমিটেড dirty page ডিস্কে যেতে পারে (Undo লাগে) এবং commit-এ dirty page ফ্লাশ বাধ্যতামূলক নয় (Redo লাগে)।'
      },
      {
        q: 'Under the Write-Ahead Logging (WAL) Undo rule, before a dirty data page P can be flushed to disk, what must already be flushed to stable log storage?',
        options: ['The entire table checkpoint', 'All log records up to and including P’s pageLSN', 'The transaction commit record', 'The shadow page table'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'WAL Undo নিয়ম: **`flushedLSN ≥ pageLSN`** — অর্থাৎ ওই পেজের পরিবর্তনের ==লগ রেকর্ড আগে ডিস্কে যেতে হবে==!'
      },
      {
        q: 'In the Deferred Update (No-Steal / No-Force) recovery scheme, which operations are required after a system crash?',
        options: ['Undo only', 'Redo only', 'Both Undo and Redo', 'Neither Undo nor Redo'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'No-Steal হওয়ায় অকমিটেড পরিবর্তন কখনো ডিস্কে যায় না ⇒ ==Redo only (No-Undo/Redo)==!'
      },
      {
        q: 'What is the correct execution order of the three phases in the ARIES crash recovery algorithm?',
        options: ['Undo → Redo → Analysis', 'Redo → Analysis → Undo', 'Analysis → Redo → Undo', 'Analysis → Undo → Redo'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ARIES-এর ৩ ধাপ (Fig. DB10.1b): ==1. Analysis (Forward) → 2. Redo (Repeat History) → 3. Undo (Backward + CLR)==!'
      },
      {
        q: 'In ARIES, during the Redo phase, a log record with LSN = 120 for dirty page P is SKIPPED if the page read from disk has:',
        options: ['pageLSN < 120', 'pageLSN ≥ 120', 'pageLSN = 0', 'prevLSN = 120'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'ডিস্ক পেজে যদি **`pageLSN ≥ 120`** থাকে, তবে LSN 120-এর পরিবর্তন আগেই ডিস্কে স্থায়ীভাবে পৌঁছে গেছে ⇒ ==SKIP Redo==!'
      },
      {
        q: 'What is the primary purpose of writing a Compensation Log Record (CLR) with undoNextLSN during the ARIES Undo phase?',
        options: ['To compress old committed transactions', 'To ensure Undo is never undone if another crash occurs during recovery', 'To replace the Dirty Page Table', 'To speed up SQL SELECT queries'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==CLR (`undoNextLSN`)== নিশ্চিত করে যে Undo চলাকালীন বারবার ক্র্যাশ করলেও একই কাজ বারবার Undo করতে হবে না (bounded recovery)!'
      },
      {
        q: 'Which statement accurately describes Shadow Paging compared to WAL logging?',
        options: ['Shadow paging eliminates data fragmentation completely', 'Shadow paging requires no Undo/Redo logs but suffers fragmentation and poor concurrency', 'Shadow paging is the standard recovery engine in PostgreSQL', 'Shadow paging uses CLR records on every commit'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Shadow Paging-এ লগ লাগে না ও রিকভারি তাৎক্ষণিক, কিন্তু **data fragmentation, high commit overhead এবং দুর্বল concurrency** এর বড় সীমাবদ্ধতা।'
      },
      {
        q: 'In vertical fragmentation of a relational table R, which rule guarantees lossless reconstruction via natural join?',
        options: ['Every fragment must have the same number of columns', 'The primary key of R must be included in every fragment', 'All fragments must be sorted alphabetically', 'No column may be nullable'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'প্রতিটি vertical ফ্র্যাগমেন্টে ==Primary Key থাকা বাধ্যতামূলক==, যাতে `R₁ ⋈_(PK) R₂` করে losslessly মূল `R` ফিরিয়ে আনা যায়।'
      },
      {
        q: 'In Two-Phase Commit (2PC), how many total network messages are exchanged in a failure-free commit with n participant nodes (including acknowledgments)?',
        options: ['2n', '3n', '4n', 'n²'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Phase 1 (`n` prepare + `n` vote) + Phase 2 (`n` commit/abort + `n` ack) = ==4n messages==!'
      },
      {
        q: 'What is the most critical known weakness of the Two-Phase Commit (2PC) protocol?',
        options: ['It allows partial commits when one node votes NO', 'It is a blocking protocol when the coordinator crashes after participants vote YES', 'It only works with NoSQL databases', 'It cannot commit across two tables'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Participant-রা `VOTE_COMMIT` পাঠানোর পর Coordinator ক্র্যাশ করলে সবাই `READY` অবস্থায় লক ধরে ==BLOCKED== হয়ে থাকে!'
      },
      {
        q: 'According to Brewer’s CAP Theorem, when a network partition (P) occurs in a distributed database, the system must choose between:',
        options: ['Consistency (C) and Atomicity (A)', 'Consistency (C) and Availability (A)', 'Durability (D) and Latency (L)', 'Partition Tolerance (P) and Scalability (S)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'নেটওয়ার্ক পার্টিশন (`P`) ঘটলে ডিস্ট্রিবিউটেড সিস্টেমকে হয় ==Consistency (CP)== নতুবা ==Availability (AP)== বেছে নিতে হয় (Fig. DB10.1c)!'
      },
      {
        q: 'Which distributed database is classically classified as an AP (Availability + Partition Tolerance, tunable eventual consistency) system?',
        options: ['Apache Cassandra', 'Apache HBase', 'etcd / ZooKeeper', 'Google Spanner'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Apache Cassandra== (DynamoDB-এর মতো) একটি ক্লাসিক **AP / PA-EL** সিস্টেম; HBase, ZooKeeper/etcd ও Spanner হলো **CP**।'
      },
      {
        q: 'In the BASE model commonly contrasted with ACID, what does the acronym BASE stand for?',
        options: ['Binary, Atomic, Serial, Eventual', 'Basically Available, Soft state, Eventual consistency', 'Balanced, Asynchronous, Strict, Elastic', 'Buffered, Accessible, Secure, Extensible'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'BASE = ==Basically Available, Soft state, Eventual consistency== (AP NoSQL সিস্টেমের মূল দর্শন)।'
      },
      {
        q: 'With replication factor N = 5, which read/write quorum pair (W, R) guarantees strong read consistency (R + W > N)?',
        options: ['W = 1, R = 2', 'W = 2, R = 2', 'W = 2, R = 3', 'W = 3, R = 3'],
        ans: 3,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`R + W > N` হতে হবে! এখানে `3 + 3 = 6 > 5` ⇒ ==W = 3, R = 3== (অন্যগুলোর যোগফল ≤ 5)।'
      },
      {
        q: 'Which NoSQL database family is BEST suited for detecting multi-hop money-laundering / fraud rings across connected bank accounts?',
        options: ['Key-Value Store (Redis)', 'Document Store (MongoDB)', 'Wide-Column Store (Cassandra)', 'Graph Database (Neo4j)'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Graph Database (Neo4j)== index-free adjacency দিয়ে deep relationship traversal (`A → B → C → D`) মুহূর্তেই সম্পন্ন করে — AML ও fraud ring-এ অপ্রতিরোধ্য!'
      },
      {
        q: 'Which NoSQL store is ideal for ultra-low-latency (sub-millisecond) in-memory session storage, OTP codes with TTL, and API rate limiting?',
        options: ['Redis (Key-Value)', 'Neo4j (Graph)', 'HBase (Wide-Column)', 'BigQuery (OLAP)'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Redis== ইন-মেমোরি Key-Value স্টোর, যেখানে `O(1)` সাব-মিলিসেকেন্ড অ্যাক্সেস ও built-in TTL সুবিধা আছে।'
      },
      {
        q: 'What is the primary trade-off of a Star Schema compared to a Snowflake Schema in a data warehouse?',
        options: ['Star schema uses fewer joins (faster queries) but has higher dimension data redundancy', 'Star schema strictly enforces 3NF', 'Snowflake schema has zero join operations', 'Star schema cannot store numeric measures'],
        ans: 0,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Star Schema==-এর dimension টেবিলগুলো denormalized ⇒ **কম JOIN ও দ্রুত BI query**, তবে সামান্য বেশি ডেটা redundancy থাকে!'
      },
      {
        q: 'In OLAP multidimensional analysis, moving from yearly total deposits down to quarterly and monthly branch deposits is called:',
        options: ['Roll-up', 'Drill-down', 'Slice', 'Pivot'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সারসংক্ষেপ (year) থেকে বিস্তারিত (quarter → month) স্তরে যাওয়াকে ==Drill-down== বলে (বিপরীতটি হলো Roll-up)।'
      },
      {
        q: 'Why do modern OLAP analytical warehouses (like ClickHouse, BigQuery, Parquet) store data in COLUMN-oriented format instead of row-oriented format?',
        options: ['To speed up single-row ATM withdrawals', 'To read only queried columns and achieve vastly higher compression for aggregations', 'To eliminate primary keys', 'To support Two-Phase Commit'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'OLAP query (`SUM(amount)`) কেবল কয়েকটি কলাম পড়ে! ==Column-oriented storage== অপ্রয়োজনীয় কলাম স্কিপ করে ও একই টাইপের ডেটায় দুর্দান্ত compression দেয়।'
      },
      {
        q: 'A Raft / Paxos consensus cluster uses N = 5 nodes. What is the maximum number of simultaneous node failures it can tolerate while staying available?',
        options: ['1', '2', '3', '4'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Majority quorum = `⌊5/2⌋ + 1 = 3`টি জীবিত নোড লাগে ⇒ সর্বোচ্চ **`f = ⌊(5 − 1)/2⌋ =` ==2 node failures==** সহ্য করতে পারে!'
      }
    ],
    written: [
      {
        q: 'Explain the Steal/No-Steal and Force/No-Force buffer policies. Then describe the three phases of the ARIES crash recovery algorithm (Analysis, Redo, Undo) explaining the exact roles of LSN, pageLSN, recLSN, Dirty Page Table (DPT), and CLR.',
        marks: '10 Marks • BUET CSE',
        diagram: 'fig-db-2pl-aries',
        framework: '1) 2x2 Steal/Force matrix (why Steal/No-Force needs both Undo & Redo) -> 2) WAL 2 rules -> 3) ARIES 3 phases + key metadata (LSN/pageLSN/recLSN/DPT/CLR).',
        modelAnswer: `1. Buffer Policies (Steal/Force):
• **Steal (Undo needed):** Uncommitted dirty page MAY be evicted to disk before commit. (Saves RAM!)
• **No-Force (Redo needed):** Committed dirty pages need NOT be flushed to disk at commit time — only WAL log is flushed! (Fast commits!)
• Modern RDBMS use **Steal / No-Force**, so recovery needs **both Undo and Redo**.

2. Write-Ahead Logging (WAL) Rules:
• Flush log record before flushing dirty page (\`flushedLSN ≥ pageLSN\`).
• Flush all log records (incl. commit) before returning COMMIT success.

3. ARIES Three-Phase Recovery (Fig. DB10.1b):
• **Phase 1 — Analysis (Forward from last Checkpoint):** Reconstructs **Transaction Table (TT)** (active loser tx list + \`lastLSN\`) and **Dirty Page Table (DPT)** (dirty page IDs + \`recLSN\`, first LSN that dirtied the page).
• **Phase 2 — Redo ("Repeating History"):** Scans forward from smallest \`recLSN\` in DPT, re-applying ALL missing updates (even loser tx!) — **skips** only if page not in DPT, \`LSN < recLSN\`, or disk \`pageLSN ≥ LSN\`.
• **Phase 3 — Undo (Backward via \`prevLSN\`):** Undoes only **loser** transactions in reverse LSN order. For each undo, appends a **CLR (Compensation Log Record)** storing \`undoNextLSN\`, ensuring Undo actions are redo-only and **crash-during-recovery is strictly bounded**!`
      },
      {
        q: 'Explain the Two-Phase Commit (2PC) protocol with a clear sequence of messages between Coordinator and Participants. Explain the blocking problem when the Coordinator fails, and state how modern distributed microservices solve this using the Saga pattern.',
        marks: '10 Marks • BB AP',
        framework: '1) Phase 1 (Prepare/Vote) & Phase 2 (Commit/Abort) -> 2) 4n message overhead & log forcing -> 3) Coordinator crash blocking scenario -> 4) Saga + compensating tx alternative.',
        modelAnswer: `1. Two-Phase Commit (2PC) Protocol:
• **Phase 1 — Prepare / Voting:**
  1. Coordinator writes \`<prepare>\` to WAL and sends **\`PREPARE\`** to all \`n\` participants.
  2. Each participant checks constraints/locks, forces \`<ready>\` (or \`<abort>\`) to WAL, and replies **\`VOTE_COMMIT\` (YES)** or **\`VOTE_ABORT\` (NO)**.
• **Phase 2 — Commit / Abort Decision:**
  1. **If ALL vote YES:** Coordinator forces \`<commit>\` to WAL and broadcasts **\`GLOBAL_COMMIT\`**.
  2. **If ANY votes NO (or timeout):** Coordinator forces \`<abort>\` and broadcasts **\`GLOBAL_ABORT\`**.
  3. Participants apply decision, release locks, and return **\`ACK\`**. (Total = **\`4n\` messages**!)

2. The Blocking Problem:
Once a participant replies \`VOTE_COMMIT\`, it enters the **\`READY/UNCERTAIN\`** state — it **promises** to obey whatever decision arrives. If the **Coordinator crashes** before delivering Phase 2, participants **cannot safely commit OR abort** on their own, so they remain **BLOCKED holding locks** until Coordinator recovers!

3. Modern Alternative — Saga Pattern:
Microservices replace long-lived 2PC locks with a chain of **local transactions** coordinated via events/orchestrator. If Step 3 fails (e.g., credit fails), the Saga triggers **Compensating Transactions** (e.g., refund debit in Step 1) — giving **eventual atomicity with ZERO distributed lock blocking**!`
      },
      {
        q: 'State and explain Brewer’s CAP Theorem with a diagram reference. Contrast CP vs AP systems with two concrete databases each, and explain BASE vs ACID. Which trade-off must a National Real-Time Bank Payment Switch choose, and why?',
        marks: '10 Marks • Combined Bank IT',
        diagram: 'fig-db-2pl-aries',
        framework: '1) Define C, A, P -> 2) Why P is unavoidable (CP vs AP, not CA) -> 3) Examples + PACELC -> 4) ACID vs BASE -> 5) Payment switch verdict (CP).',
        modelAnswer: `1. CAP Theorem (Fig. DB10.1c):
A distributed data store can simultaneously guarantee **at most TWO** of:
• **C — Consistency (Linearizability):** Every read receives the most recent write or an error.
• **A — Availability:** Every non-failing node returns a non-error response.
• **P — Partition Tolerance:** System continues operating despite dropped/delayed inter-node messages.

2. Why Choose CP vs AP (Not CA):
Real networks always experience partitions (\`P\`) due to fiber cuts, switch faults, or VM pauses. Therefore, during a partition a distributed system MUST choose:
• **CP (Consistency + Partition Tolerance):** Rejects/blocks minority-side requests to prevent stale/divergent data. *Examples:* **MongoDB (majority write), HBase, ZooKeeper/etcd, Google Spanner**.
• **AP (Availability + Partition Tolerance):** Serves requests on all sides using potentially stale data, reconciling later. *Examples:* **Apache Cassandra, Amazon DynamoDB (default), CouchDB**.

3. ACID vs BASE:
• **ACID:** Strong consistency, strict transactions (RDBMS / CP systems).
• **BASE:** **B**asically **A**vailable, **S**oft state, **E**ventual consistency (AP NoSQL).

4. National Bank Payment Switch Decision:
==MUST choose CP (Consistency + Partition Tolerance)!== Returning an error during a rare partition ("Please retry") is infinitely better than **double-spending money** or crediting two branches with conflicting balances!`
      },
      {
        q: 'Design a complete Polyglot Persistence & Data Warehouse Blueprint for a Digital Bank (Core Ledger, OTP/Session Cache, KYC Documents, Transaction Audit Logs, Fraud Ring Detection, and Executive BI Reports). Justify every database choice, OLTP vs OLAP separation, and Star vs Snowflake schema.',
        marks: '10 Marks • BIBM / BB AP Master Blueprint',
        framework: '1) 6-workload mapping table (exact DB + justification + CAP) -> 2) OLTP vs OLAP separation (CDC/ETL) -> 3) Star Schema fact/dims sketch for BI reports.',
        modelAnswer: `1. Polyglot Persistence Architecture (Right Tool per Workload):
• **Core Banking Ledger & Balances → PostgreSQL / Oracle (RDBMS, CP):** Strict **ACID**, \`SERIALIZABLE\` / \`FOR UPDATE\`, **Steal/No-Force WAL**, foreign keys, and exact \`NUMERIC(18,2)\` arithmetic!
• **OTP, Auth Sessions & Rate Limiter → Redis (Key-Value, in-memory):** Sub-ms \`O(1)\` reads, native TTL expiration, atomic \`INCR\`.
• **Customer KYC & Dynamic Forms → MongoDB (Document, CP):** Flexible JSON/BSON schema stores varied national IDs, addresses, and embedded verification metadata.
• **Transaction Audit & IoT/SMS Logs → Apache Cassandra (Wide-Column, AP):** Linear horizontal write scaling, multi-DC durability, partition by \`(acct_id, yyyy_mm)\` + clustering by \`ts DESC\`.
• **AML & Fraud Ring Detection → Neo4j (Graph):** Index-free adjacency traverses multi-hop transfer rings (\`A → B → C → A\`) in milliseconds via Cypher.
• **Executive BI & Risk Analytics → OLAP Warehouse (Snowflake / BigQuery / ClickHouse):** Column-oriented storage + massive parallel aggregations without slowing live ATMs!

2. OLTP vs OLAP Separation (CDC Pipeline):
Stream committed ledger changes via **CDC (Change Data Capture / Debezium + Kafka)** into the Warehouse — keeping OLTP (3NF, row-store) isolated from heavy OLAP \`GROUP BY\` queries!

3. Dimensional Model — **Star Schema** (Preferred for Fast BI):
• **Center Fact Table:** \`FACT_TX(date_key, branch_key, acct_key, tx_type_key, amount, fee, count)\`
• **Flat Dimension Tables:** \`DIM_DATE\`, \`DIM_BRANCH\`, \`DIM_CUSTOMER\`, \`DIM_TX_TYPE\` (denormalized ⇒ fewer JOINs than Snowflake, powering fast Roll-up, Drill-down, Slice, Dice & Pivot dashboards!).`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
