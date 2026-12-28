// DBMS, SQL Queries, Normalization & Transactions — Part 2 (Chapters 5–7 | BB Assistant Programmer, Combined Bank Officer IT, BIBM, BUET CSE Govt IT)
// Reference: Elmasri & Navathe (Fundamentals of Database Systems), Silberschatz-Korth-Sudarshan (Database System Concepts), Raghu Ramakrishnan & Johannes Gehrke (Database Management Systems), Date, Ullman

const CHAPTERS_5_TO_7 = [
  // =========================================================================
  // CHAPTER 5: Functional Dependencies, Candidate Keys, Closure & Decomposition
  // =========================================================================
  {
    id: 'it-dbms-ch5-fd-keys-closure',
    title: 'Chapter 5: Functional Dependencies, Candidate Keys, Closure & Decomposition',
    textbook: 'Elmasri & Navathe (Ch. 14) • Korth / Silberschatz (Ch. 7) • Ramakrishnan (Ch. 19) • BB AP / Bank IT / BIBM / BUET CSE',
    basicsBn: 'একটি খারাপভাবে ডিজাইন করা রিলেশনাল টেবিলে একই তথ্য বারবার সংরক্ষিত হয় (Redundancy), যা থেকে তিন ধরনের মারাত্মক **Update Anomalies** জন্ম নেয় — Insertion, Deletion ও Modification Anomaly। এই অ্যানোমালি দূর করার গাণিতিক ভিত্তি হলো **Functional Dependency (FD)**, অর্থাৎ `X → Y` (যেখানে একই `X` মানের দুটি টুপলের `Y` মানও অবশ্যই সমান হবে)। Armstrong’s Axioms ব্যবহার করে যেকোনো অ্যাট্রিবিউট সেটের **Attribute Closure (X⁺)** বের করা যায়, যা দিয়ে আমরা নিখুঁতভাবে Candidate Key, Prime/Non-Prime Attribute (বিখ্যাত **L/M/R Method**), দুটি FD সেটের সমতা (Equivalence), এবং **Canonical / Minimal Cover** নির্ণয় করি। শেষে একটি টেবিল ভেঙে একাধিক টেবিলে নেওয়ার পর (Decomposition) কোনো জাল টুপল তৈরি হচ্ছে কি না তা **Lossless-Join Test** (Binary শর্ত ও n-ary **Chase Table**) এবং সব FD টিকে আছে কি না তা **Dependency Preservation Test** দিয়ে যাচাই করা হয়। BB Assistant Programmer, BIBM এবং BUET CSE সরকারি IT পরীক্ষায় প্রতি বছর Candidate Key, Minimal Cover ও Lossless-Join থেকে নিশ্চিত প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Update Anomalies & Functional Dependency Taxonomy',
        body: 'একটি রিলেশন `R(A₁, …, Aₙ)`-এ একাধিক স্বতন্ত্র এনটিটির তথ্য মিশিয়ে রাখলে ডেটাবেসে অসামঞ্জস্য (Inconsistency) ও **Update Anomalies** তৈরি হয়। এই অ্যানোমালি বোঝার ও মাপার ভাষা হলো **Functional Dependency (FD)**।',
        bullets: [
          '**Insertion Anomaly**: কোনো একটি এনটিটির (যেমন নতুন ব্যাংক শাখা বা নতুন কোর্স) তথ্য ইনসার্ট করা যায় না, যতক্ষণ না অন্য একটি নির্ভরশীল এনটিটির (যেমন ওই শাখার একজন গ্রাহক বা এনরোল্ড স্টুডেন্ট) প্রাইমারি কী মান পাওয়া যাচ্ছে।',
          '**Deletion Anomaly**: একটি টুপল ডিলিট করার ফলে অনিচ্ছাকৃতভাবে অন্য একটি গুরুত্বপূর্ণ ও স্বতন্ত্র তথ্য চিরতরে হারিয়ে যায় (যেমন শাখার একমাত্র অ্যাকাউন্ট বন্ধ করে দিলে শাখার ঠিকানা ও ম্যানেজার নামও মুছে যাওয়া)।',
          '**Modification (Update) Anomaly**: একই তথ্য বহু সারিতেপুনরাবৃত্তি (redundant) থাকায় কোনো একটি মান আপডেট করার সময় সবগুলো কপি একসাথে আপডেট না হলে ডেটাবেস **Inconsistent State**-এ চলে যায় (যেমন এক গ্রাহকের শাখা-ঠিকানা এক সারিতে বদলালো, অন্য সারিতে পুরোনোটাই রইলো)।',
          '**FD সংজ্ঞা (`X → Y`)**: রিলেশনের যেকোনো বৈধ ইনস্ট্যান্সে দুটি টুপল `t₁, t₂` যদি `t₁[X] = t₂[X]` হয়, তবে অবশ্যই `t₁[Y] = t₂[Y]` হবে। এখানে `X` হলো **Determinant** এবং `Y` হলো **Dependent**। মনে রেখো, **FD হলো একটি Schema-level semantic constraint** — কেবল একটি বর্তমান টেবিল স্ন্যাপশট দেখে FD প্রমাণ করা যায় না (তবে লঙ্ঘন/ভঙ্গ প্রমাণ করা যায়!)।',
          '**Trivial বনাম Non-Trivial বনাম Completely Non-Trivial FD**: (১) **Trivial**: `Y ⊆ X` (যেমন `AB → A`, সর্বদা সত্য); (২) **Non-Trivial**: `Y ⊄ X` (যেমন `AB → BC`); (৩) **Completely Non-Trivial**: `X ∩ Y = ∅` (যেমন `AB → C`)।',
          '**Full, Partial ও Transitive FD**: (১) **Full FD** (`X → Y`): `X`-এর কোনো প্রকৃত উপসেট `X′ ⊂ X` দিয়ে `Y` নির্ণয় করা যায় না; (২) **Partial FD**: কোনো Candidate Key `K`-এর প্রকৃত উপসেট `X ⊂ K` দিয়ে Non-Prime অ্যাট্রিবিউট `A` নির্ণিত হয় (`X → A`); (৩) **Transitive FD**: `X → Y` এবং `Y → Z` (যেখানে `Y` কোনো কী নয় ও `Z` Non-Prime)।'
        ]
      },
      {
        heading: 'Armstrong’s Axioms (Sound & Complete) & Derived Inference Rules',
        body: 'দেওয়া FD সেট `F` থেকে যুক্তিগ্রাহ্য সব FD (`F⁺` — **Closure of F**) বের করার জন্য ১৯৭৪ সালে **William W. Armstrong** তিনটি মৌলিক নিয়ম দেন, যা **Sound** (কোনো ভুল FD তৈরি করে না) এবং **Complete** (সব বৈধ FD তৈরি করতে পারে)।',
        bullets: [
          '**Rule 1 — Reflexivity (প্রতিফলন)**: যদি `Y ⊆ X` হয়, তবে `X → Y` সর্বদা সত্য (Trivial FD তৈরি করে, যেমন `AB → A`, `A → A`)।',
          '**Rule 2 — Augmentation (বর্ধন)**: যদি `X → Y` হয়, তবে যেকোনো অ্যাট্রিবিউট সেট `Z`-এর জন্য `XZ → YZ` সত্য (বিশেষ ক্ষেত্র: `XZ → Y`ও সত্য, কারণ `YZ → Y`!)।',
          '**Rule 3 — Transitivity (সংক্রমণ)**: যদি `X → Y` এবং `Y → Z` হয়, তবে `X → Z` অবশ্যই সত্য। এই ৩টি নিয়মই স্বতন্ত্র ও যথেষ্ট।',
          '**Derived — Union (সংযোগ)**: `X → Y` ও `X → Z` ⇒ `X → YZ`। প্রমাণ: Augmentation দিয়ে `X → XY` এবং `XY → YZ`, তারপর Transitivity দিয়ে `X → YZ`।',
          '**Derived — Decomposition (বিভাজন)**: `X → YZ` ⇒ `X → Y` এবং `X → Z`। (সতর্কতা: **বামপক্ষ বা LHS কখনোই এভাবে ভাঙা যায় না!** `XY → Z` থেকে `X → Z` বা `Y → Z` বলা সম্পূর্ণ ভুল!)।',
          '**Derived — Pseudotransitivity & Composition**: (ক) **Pseudotransitivity**: `X → Y` ও `WY → Z` ⇒ `WX → Z`; (খ) **Composition**: `X → Y` ও `Z → W` ⇒ `XZ → YW`; (গ) **Self-determination**: `X → X`।'
        ]
      },
      {
        heading: 'Attribute Closure (X⁺) & Fast Membership Testing',
        body: 'সম্পূর্ণ `F⁺` বের করা এক্সপোনেনশিয়াল সময় (`O(2^n)`) নেয়; তাই বাস্তবে কোনো FD `X → Y` সত্য কি না তা যাচাই করতে আমরা সরাসরি **Attribute Closure `X⁺`** নির্ণয় করি — যা Polynomial সময়েই শেষ হয়!',
        bullets: [
          '**সংজ্ঞা**: `F`-এর অধীনে `X` থেকে যতগুলো অ্যাট্রিবিউট নির্ণয় করা যায় তার পূর্ণ সেটই হলো **`X⁺`**। **মূল উপপাদ্য**: `X → Y ∈ F⁺  ⇔  Y ⊆ X⁺`।',
          '**Iterative Algorithm**: (১) শুরু করো `result = X`; (২) লুপ চালাও যতক্ষণ `result` বাড়ছে: প্রতিটি FD `A → B ∈ F`-এর জন্য যদি `A ⊆ result` হয়, তবে `result = result ∪ B`; (৩) আর কোনো নতুন অ্যাট্রিবিউট যোগ না হলে থামো এবং `result` রিটার্ন করো।',
          '**সময় জটিলতা (Time Complexity)**: সাধারণ লুপে **O(∣F∣ × ∣R∣)** (বা প্রতিটি FD-এর আকারের সমষ্টি `S` হলে সহজ বাস্তবায়নে `O(S²)`, এবং কাউন্টার/কিউ অপ্টিমাইজেশনে **Linear `O(S)`**!)।',
          '**Superkey ও Candidate Key যাচাই**: যদি **`X⁺ = R`** হয় তবে `X` একটি **Superkey**। যদি `X` Superkey হয় **এবং** `X`-এর কোনো প্রকৃত উপসেট `X′ ⊂ X`-এর জন্য `X′⁺ = R` না হয়, তবে `X` একটি **Candidate Key (CK)**।',
          '**Attribute Closure-এর ৫টি ব্যবহার**: (১) `X → Y ∈ F⁺` যাচাই, (২) Superkey ও Candidate Key নির্ণয়, (৩) দুই FD সেটের Equivalence পরীক্ষা, (৪) Minimal Cover-এ Extraneous LHS ও Redundant FD নির্ণয়, এবং (৫) Binary Lossless-Join ও 3NF/BCNF লঙ্ঘন যাচাই।',
          '**Closure-এর মৌলিক বৈশিষ্ট্য**: `X ⊆ X⁺` (Extensive), `X ⊆ Y ⇒ X⁺ ⊆ Y⁺` (Monotonic), এবং `(X⁺)⁺ = X⁺` (Idempotent)। আরও একটি ফাঁদ: `X⁺ ∪ Y⁺ ⊆ (XY)⁺` — কিন্তু সমান নাও হতে পারে! (যেমন `AB → C` থাকলে `A⁺ = A, B⁺ = B`, কিন্তু `(AB)⁺ = ABC`!)।'
        ]
      },
      {
        heading: 'Systematic Candidate Key & Prime/Non-Prime Finding (L/M/R Method)',
        body: 'পরীক্ষায় একটি বড় রিলেশনের **সবগুলো Candidate Key** নির্ভুলভাবে (কোনোটি বাদ না দিয়ে!) বের করার সেরা উপায় হলো **L / M / R (এবং None) শ্রেণিবিন্যাস পদ্ধতি**।',
        diagram: 'fig-db-fd-closure',
        bullets: [
          '**L-Only (LHS only)**: যে অ্যাট্রিবিউটগুলো কোনো FD-এর **শুধু বামপক্ষে** আছে (ডানপক্ষে কখনোই আসেনি)। এগুলো অন্য কোনো অ্যাট্রিবিউট থেকে নির্ণীত হতে পারে না — তাই **প্রতিটি Candidate Key-তে অবশ্যই থাকতে হবে!**',
          '**None (Isolated)**: যে অ্যাট্রিবিউটগুলো কোনো FD-এর বামে বা ডানে **কোথাও নেই**। এগুলোকে একমাত্র নিজেদের দ্বারাই পাওয়া যায় — তাই **এরাও প্রতিটি Candidate Key-তে অবশ্যই থাকতে হবে!** (সুতরাং Essential Base `E = L ∪ None`)।',
          '**R-Only (RHS only)**: যে অ্যাট্রিবিউটগুলো কোনো FD-এর **শুধু ডানপক্ষে** আছে (বামপক্ষে কখনোই আসেনি)। এরা নতুন কিছু নির্ণয় করতে পারে না — তাই **কোনো Candidate Key-তে কখনোই থাকবে না!**',
          '**M (Middle — Both LHS & RHS)**: যে অ্যাট্রিবিউটগুলো বাম ও ডান **উভয় পক্ষেই** দেখা যায়। এরা কোনো Candidate Key-তে থাকতে পারে, আবার নাও পারে।',
          '**ধাপ-ভিত্তিক অনুসন্ধান**: (১) প্রথমে **`E⁺`** বের করো। যদি `E⁺ = R` হয়, তবে **`E`-ই একমাত্র (Unique) Candidate Key** — থেমে যাও! (২) নতুবা `E`-এর সাথে `M`-এর **১-উপাদান** যোগ করে ক্লোজার দেখো; (৩) যে কম্বিনেশন `R` দেয় তা CK, তার সুপারসেটগুলো **বাদ দাও (prune)**; (৪) বাকি অপূর্ণ কম্বিনেশনগুলোর জন্য ২-উপাদান, ৩-উপাদান করে যাচাই করো।',
          '**Prime বনাম Non-Prime ও CK সংখ্যা**: কোনো **একটিমাত্র** Candidate Key-এর অন্তর্ভুক্ত অ্যাট্রিবিউটকেও **Prime Attribute** (Key Attribute) বলে; কোনো Candidate Key-তে নেই এমন অ্যাট্রিবিউট হলো **Non-Prime Attribute**। `n` অ্যাট্রিবিউটের একটি রিলেশনে সর্বোচ্চ Candidate Key হতে পারে **Sperner’s Bound**: `C(n, ⌊n/2⌋)` (যেমন n=4 ⇒ সর্বোচ্চ 6টি CK!)।'
        ]
      },
      {
        heading: 'Equivalence of FD Sets & Canonical (Minimal) Cover Algorithm',
        body: 'দুটি ভিন্ন FD সেট `F` ও `G` দেখতে আলাদা হলেও একই সীমাবদ্ধতা প্রকাশ করতে পারে। অন্যদিকে **Canonical Cover (`F_c` বা Minimal Cover)** হলো `F`-এর সমতুল্য সবচেয়ে ছোট ও নির্ভুল FD সেট — যা 3NF Synthesis অ্যালগরিদমের মূল ইনপুট।',
        bullets: [
          '**Covers ও Equivalence**: `F` যদি `G`-কে কভার করে (**`G ⊆ F⁺`**), তা পরীক্ষার জন্য প্রতিটি `X → Y ∈ G`-এর ক্ষেত্রে `F` ব্যবহার করে `X⁺` বের করে দেখো `Y ⊆ X⁺` কি না। **`F ≡ G` (Equivalent) ⇔ `F ⊆ G⁺` এবং `G ⊆ F⁺`** (অর্থাৎ উভয় দিকই যাচাই করতে হবে!)।',
          '**Minimal Cover-এর ৩টি শর্ত**: (১) প্রতিটি FD-এর **ডানপক্ষে (RHS) কেবল ১টি অ্যাট্রিবিউট** (Singleton RHS); (২) কোনো FD-এর **বামপক্ষে (LHS) কোনো অপ্রয়োজনীয় (Extraneous) অ্যাট্রিবিউট** নেই; (৩) পুরো সেটে কোনো **অপ্রয়োজনীয় (Redundant) FD** নেই (কোনোটি মুছলে Closure কমে যায়)।',
          '**Step 1 — Split RHS**: প্রতিটি `X → A₁A₂…Aₖ`-কে ভেঙে `X → A₁, X → A₂, …, X → Aₖ` বানাও (Decomposition rule)।',
          '**Step 2 — Remove Extraneous LHS**: প্রতিটি যৌগিক-LHS FD `XA → B`-এর জন্য দেখো `A` বাদ দিয়ে `X⁺` (বর্তমান সেটে!) বের করলে তাতে `B` থাকে কি না। থাকলে `A` হলো **Extraneous** — `XA → B`-কে `X → B` দিয়ে প্রতিস্থাপন করো! (নোট: অনেক পাঠ্যবইয়ে `B` ডানপক্ষেও extraneous কি না তা Step 1-এ একত্রে না ভেঙেও দেখা যায়; কিন্তু Singleton RHS করে নিলে Step 3-তেই তা ধরা পড়ে!)।',
          '**Step 3 — Remove Redundant FDs**: প্রতিটি FD `f: X → B` সাময়িকভাবে বাদ দিয়ে বাকি সেট `F − {f}`-এর অধীনে `X⁺` বের করো। যদি `B ∈ X⁺` হয় তবে `f` **Redundant** — স্থায়ীভাবে মুছে ফেলো! (সতর্কতা: **একবারে ১টি করেই মুছবে**, সব Redundant একসাথে মুছলে বিপরীতমুখী চক্রে ডেটা হারিয়ে যেতে পারে!)।',
          '**Uniqueness ফাঁদ (অতি গুরুত্বপূর্ণ!)**: একটি FD সেটের **Minimal Cover অদ্বিতীয় (Unique) নাও হতে পারে!** FD গুলো কোন ক্রমে পরীক্ষা করা হচ্ছে (বিশেষত পারস্পরিক নির্ভরতা যেমন `A→B, B→C, C→A` বনাম অন্য ক্রম) তার ওপর ভিত্তি করে একাধিক ভিন্ন কিন্তু সমতুল্য Minimal Cover পাওয়া যায়।'
        ]
      },
      {
        heading: 'Lossless-Join Decomposition (Binary & Chase Table) & Dependency Preservation',
        body: 'একটি রিলেশন `R`-কে ভেঙে `{R₁, R₂, …, Rₖ}` করলে দুটি সোনালি গুণ বজায় রাখা জরুরি: **(১) Lossless-Join Property** (আবার Natural Join করলে জাল/Spurious টুপল তৈরি হবে না — এটি **বাধ্যতামূলক!**) এবং **(২) Dependency Preservation** (সব FD কোনো না কোনো সাব-টেবিলেই চেক করা যাবে — Joins ছাড়াই!)।',
        bullets: [
          '**Spurious Tuples ও Lossless সংজ্ঞা**: ডিকম্পোজিশন **Lossless (Non-additive)** হবে যদি এবং কেবল যদি `R`-এর যেকোনো বৈধ ইনস্ট্যান্সের জন্য `π_R₁(R) ⋈ π_R₂(R) ⋈ … ⋈ π_Rₖ(R) = R` হয়। মনে রেখো, প্রকৃত টুপল কখনো হারায় না — বরং খারাপ ডিকম্পোজিশনে **অতিরিক্ত মিথ্যা (Spurious) টুপল** তৈরি হয় (`R ⊆ ⋈ π_Rᵢ(R)` সর্বদা সত্য)!',
          '**Binary Lossless-Join Test (2-way)**: `R = R₁ ∪ R₂` হলে ডিকম্পোজিশনটি **Lossless ⇔ `(R₁ ∩ R₂) → R₁` অথবা `(R₁ ∩ R₂) → R₂`** (অর্থাৎ কমন অ্যাট্রিবিউট সেটটি অন্তত `R₁` অথবা `R₂`-এর **Superkey** হতে হবে!)।',
          '**n-ary Chase Table (Tableau) Test**: Binary সূত্রটি **৩ বা ততোধিক টেবিলে সরাসরি প্রযোজ্য নয়!** (কখনো কখনো কোনো জোড়াই pairwise lossless নয়, তবুও সামগ্রিক ডিকম্পোজিশন lossless হতে পারে!)। নিয়ম: (ক) `k × n` টেবিল বানাও (সারি = `Rᵢ`, কলাম = `Aⱼ`); (খ) `Aⱼ ∈ Rᵢ` হলে **`aⱼ`** বসাও, নতুবা **`bᵢⱼ`** বসাও; (গ) প্রতিটি FD `X → Y` প্রয়োগ করো: `X` কলামে যেসব সারির মান হুবহু সমান, তাদের `Y` কলামে মান এক করো (কোনোটিতে `aⱼ` থাকলে **`aⱼ`** কে প্রাধান্য দাও!); (ঘ) কোনো একটি সারি সম্পূর্ণ **`a₁, a₂, …, aₙ`** হয়ে গেলে **Lossless**, নতুবা **Lossy**!',
          '**Dependency Preservation সংজ্ঞা**: প্রতিটি সাব-রিলেশন `Rᵢ`-এ প্রোজেক্ট করা FD সেটকে `Fᵢ` (যেখানে `Fᵢ`-এর বাম ও ডান সব অ্যাট্রিবিউট `Rᵢ`-এর ভেতরে থাকে) বলে। ডিকম্পোজিশন **Dependency Preserving ⇔ `(⋃ Fᵢ)⁺ = F⁺`**।',
          '**Polynomial-Time Dependency Preservation Test**: পুরো `F⁺` না বের করেই প্রতিটি FD `X → Y ∈ F`-এর জন্য `result = X` নিয়ে লুপ চালাও: প্রতিটি `Rᵢ`-এর জন্য `t = (result ∩ Rᵢ)⁺ ∩ Rᵢ` (মনে রেখো, closure বের হবে মূল `F`-এর অধীনে!) এবং `result = result ∪ t` করো। শেষে `Y ⊆ result` হলে ওই FD preserved!',
          '**গুরুত্বপূর্ণ ট্রিক**: যদি প্রতিটি FD `X → Y ∈ F`-এর `X ∪ Y` সম্পূর্ণভাবে কোনো একটি একক সাব-টেবিল `Rᵢ`-এর ভেতর থাকে, তবে ডিকম্পোজিশনটি নিশ্চিতভাবে Dependency Preserving। তবে বিপরীতটি সবসময় সত্য নয় — কোনো FD আলাদা সাব-টেবিলে থাকলেও Transitivity-এর মাধ্যমে Preserved থাকতে পারে!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 5.1: Armstrong’s Axioms & Derived Inference Rules (with Pitfalls)',
        headers: ['Rule Name', 'Type', 'Formal Statement', 'Valid Example', 'Common Invalid Mistake'],
        rows: [
          ['Reflexivity', 'Axiom (Base)', 'Y ⊆ X ⇒ X → Y', 'AB → A,  A → A', 'A → AB (cannot invent attrs)'],
          ['Augmentation', 'Axiom (Base)', 'X → Y ⇒ XZ → YZ', 'A → B ⇒ AC → BC', 'AC → B ⇒ A → B (cannot drop LHS)'],
          ['Transitivity', 'Axiom (Base)', 'X → Y, Y → Z ⇒ X → Z', 'Acc → Br, Br → City ⇒ Acc → City', 'X → Y, Z → Y ⇒ X → Z (wrong!)'],
          ['Union (Additive)', 'Derived', 'X → Y, X → Z ⇒ X → YZ', 'A → B, A → C ⇒ A → BC', 'Combining different LHS blindly'],
          ['Decomposition', 'Derived', 'X → YZ ⇒ X → Y & X → Z', 'A → BC ⇒ A → B, A → C', 'AB → C ⇒ A → C (NEVER split LHS!)'],
          ['Pseudotransitivity', 'Derived', 'X → Y, WY → Z ⇒ WX → Z', 'A → B, CB → D ⇒ CA → D', 'Assuming WY → Z implies Y → Z'],
          ['Composition', 'Derived', 'X → Y, Z → W ⇒ XZ → YW', 'A → B, C → D ⇒ AC → BD', 'Saying AC → B implies A → B'],
          ['Self-Determination', 'Derived', 'X → X (always holds)', 'BranchID → BranchID', 'Treating trivial FD as BCNF breach']
        ]
      },
      {
        title: 'Table 5.2: L / M / R / None Attribute Classification for Candidate Keys',
        headers: ['Category', 'Appears in FDs', 'In Candidate Key?', 'Can Be Pruned?', 'Role in Search Algorithm'],
        rows: [
          ['L-Only', 'LHS only (never RHS)', 'YES — in EVERY CK', 'Never drop from key', 'Seed essential base set E'],
          ['None (Isolated)', 'Neither LHS nor RHS', 'YES — in EVERY CK', 'Never drop from key', 'Include in essential base set E'],
          ['M (Middle)', 'Both LHS and RHS', 'MAYBE (some or no CK)', 'Test combos with E', 'Expand E level-by-level (1, 2, …)'],
          ['R-Only', 'RHS only (never LHS)', 'NO — in ZERO CKs', 'Completely excluded', 'Never add to any candidate key'],
          ['Superkey', 'X⁺ = R (all attrs)', 'May contain extra attrs', 'Supersets of CK pruned', 'Not necessarily minimal'],
          ['Candidate Key', 'Minimal X with X⁺ = R', 'Minimal Superkey', 'Reference for Prime attrs', 'Multiple CKs possible per table'],
          ['Primary Key', 'Chosen CK by DBA', 'Exactly 1 CK chosen', 'Non-null & unique', 'Physical/logical entity identifier'],
          ['Prime Attribute', 'In at least 1 CK', 'Member of some CK', 'Allowed on RHS in 3NF', 'Non-prime = in NO CK']
        ]
      },
      {
        title: 'Table 5.3: Update Anomalies, Cover Tests & Decomposition Properties',
        headers: ['Concept / Test', 'Core Condition', 'Complexity', 'Guaranteed?', 'Exam / Practical Warning'],
        rows: [
          ['Insertion Anomaly', 'Cannot insert A without B', 'Schema design', 'Prevented by NF', 'e.g., new branch with no customer'],
          ['Deletion Anomaly', 'Deleting A erases B', 'Schema design', 'Prevented by NF', 'Last loan closed deletes branch info'],
          ['Modification Anomaly', 'Multiple copies diverge', 'Schema design', 'Prevented by NF', 'Partial update breaks consistency'],
          ['Attribute Closure X⁺', 'X → Y ⇔ Y ⊆ X⁺', 'O(∣F∣·∣R∣) / Linear', 'Exact & fast', 'Avoid computing exponential F⁺'],
          ['FD Equivalence F ≡ G', 'F ⊆ G⁺ AND G ⊆ F⁺', 'Polynomial', 'Exact', 'Must check BOTH directions!'],
          ['Minimal Cover Fc', 'Singleton RHS, no extr. LHS/FD', 'Polynomial', 'Not unique!', 'Order of FD removal can change Fc'],
          ['Binary Lossless-Join', '(R₁∩R₂) → R₁ OR → R₂', 'O(∣F∣·∣R∣)', 'Exact for k=2', 'Fails as shortcut for k ≥ 3!'],
          ['n-ary Chase Table', 'One row turns all a-symbols', 'Polynomial', 'Exact for any k', 'Always favor aⱼ over bᵢⱼ'],
          ['Dep. Preservation', '(⋃ Fᵢ)⁺ = F⁺ (poly test)', 'Polynomial', 'Exact', 'Does NOT require FD inside one Ri']
        ]
      }
    ],
    formulas: [
      { name: 'Attribute Closure Theorem', eq: 'X → Y ∈ F⁺   ⇔   Y ⊆ X⁺', note: 'Fundamental polynomial-time implication test' },
      { name: 'Superkey & Candidate Key', eq: 'SK: X⁺ = R   |   CK: X⁺ = R  and  ∀X′ ⊂ X, X′⁺ ≠ R', note: 'CK is a minimal superkey' },
      { name: 'Essential Key Base (L/M/R)', eq: 'E = L-only ∪ None   |   CK = E ∪ S,  S ⊆ M', note: 'R-only never enters any CK' },
      { name: 'Sperner’s Max Candidate Keys', eq: 'Max CKs for n attrs = C(n, ⌊[[n|2]]⌋)', note: 'e.g., n=4 ⇒ 6, n=5 ⇒ 10, n=6 ⇒ 20' },
      { name: 'Total Non-Trivial FDs Upper Bound', eq: 'All possible FDs on n attrs = 2^n × 2^n = 4^n', note: 'With X⁺ we avoid enumerating F⁺' },
      { name: 'FD Set Equivalence', eq: 'F ≡ G   ⇔   (F ⊆ G⁺)  ∧  (G ⊆ F⁺)', note: 'Must verify both inclusions' },
      { name: 'Binary Lossless-Join Test', eq: 'R₁ ⋈ R₂ = R   ⇔   (R₁ ∩ R₂) → R₁  ∨  (R₁ ∩ R₂) → R₂', note: 'Intersection must be superkey of R₁ or R₂' },
      { name: 'Spurious Tuple Inclusion', eq: 'R  ⊆  π_R₁(R) ⋈ π_R₂(R) ⋈ … ⋈ π_Rk(R)', note: 'Equality holds iff lossless-join' },
      { name: 'Dependency Preservation', eq: '(⋃_i F_i)⁺ = F⁺   (F_i = projection of F on R_i)', note: 'Checked in poly-time via intersection loop' },
      { name: 'Closure Time Complexity', eq: 'Simple loop: O(∣F∣ · ∣R∣)   |   Linear queue: O(∣F_size∣)', note: 'Avoids exponential F⁺ generation' }
    ],
    workedExamples: [
      {
        title: 'Example 5.1: Finding All Candidate Keys & Prime Attributes via L/M/R Method',
        problem: 'Given relation `R(A, B, C, D, E, F)` with FD set `F = { AB → C, BC → D, CD → E, E → A, D → F }`. Find (a) all Candidate Keys using the L/M/R method, and (b) list all Prime and Non-Prime attributes.',
        diagram: 'fig-db-fd-closure',
        steps: `Given: \`R(A, B, C, D, E, F)\`, \`F = { AB → C, BC → D, CD → E, E → A, D → F }\`

Step 1 (Classify Attributes into L / M / R / None):
• LHS appearances: \`{ A, B, C, D, E }\`
• RHS appearances: \`{ C, D, E, A, F }\`
• **L-Only** (LHS only): \`{ B }\`  → MUST be in every Candidate Key!
• **None** (nowhere): \`∅\`
• **R-Only** (RHS only): \`{ F }\`  → NEVER in any Candidate Key!
• **M** (both LHS & RHS): \`{ A, C, D, E }\`

Step 2 (Test Essential Base \`E = { B }\`):
\`B⁺ = { B }\` ≠ \`R\` (need to combine \`B\` with subsets of \`M = { A, C, D, E }\`).

Step 3 (Combine \`B\` with 1 Attribute from \`M\`):
• \`(BA)⁺\`: \`AB\` → \`C\` → \`BC\` → \`D\` → \`CD\` → \`E\` → \`D\` → \`F\` = ==\`ABCDEF\`== ✓ (**CK #1: \`AB\`**)
• \`(BC)⁺\`: \`BC\` → \`D\` → \`CD\` → \`E\` → \`E\` → \`A\` → \`D\` → \`F\` = ==\`ABCDEF\`== ✓ (**CK #2: \`BC\`**)
• \`(BD)⁺\`: \`BD\` → \`F\` = \`{ B, D, F }\` ≠ \`R\` (not a key)
• \`(BE)⁺\`: \`BE\` → \`E\` → \`A\` → \`AB\` → \`C\` → \`BC\` → \`D\` → \`D\` → \`F\` = ==\`ABCDEF\`== ✓ (**CK #3: \`BE\`**)

Step 4 (Check Larger Subsets with \`B\` — Pruning!):
Any 3-attribute set containing \`A\`, \`C\`, or \`E\` is a proper superset of \`AB\`, \`BC\`, or \`BE\` (already CKs) → prune!
Only remaining subset from \`M − {A, C, E} = { D }\` is \`{ BD }\`, already tested and failed! No more CKs exist.

Answer:
• Candidate Keys = ==\`{ AB, BC, BE }\`== (3 CKs)
• Prime Attributes = ==\`{ A, B, C, E }\`==
• Non-Prime Attributes = ==\`{ D, F }\`==`,
        shortcut: 'শুধু L-Only (`B`) দিয়ে শুরু করে একে একে M-এর উপাদান মেলাও; `R`-only (`F`) কখনোই ছুঁয়ে দেখবে না! এক ধাপে CK পেলেই তার সব সুপারসেট বাদ দাও।'
      },
      {
        title: 'Example 5.2: Computing Canonical (Minimal) Cover Step-by-Step',
        problem: 'Find a Canonical (Minimal) Cover `F_c` for `F = { A → BC, B → C, A → B, AB → C, AC → D }`. Show all three steps explicitly.',
        steps: `Given: \`F = { A → BC, B → C, A → B, AB → C, AC → D }\`

Step 1 (Singleton RHS — Split Right-Hand Sides):
Split \`A → BC\` into \`A → B\` and \`A → C\`, and remove exact duplicate \`A → B\`:
\`F₁ = { A → B,  A → C,  B → C,  AB → C,  AC → D }\`

Step 2 (Eliminate Extraneous Attributes from LHS):
Only \`AB → C\` and \`AC → D\` have composite LHS:
• Check \`AB → C\`:
  – Try removing \`B\`: under \`F₁\`, \`A⁺ = { A, B, C, D }\` contains \`C\` ⇒ **\`B\` is extraneous!** Replace \`AB → C\` with \`A → C\` (duplicate, drop it!).
  Current set: \`{ A → B,  A → C,  B → C,  AC → D }\`
• Check \`AC → D\`:
  – Try removing \`A\`: \`C⁺ = { C }\` (does NOT contain \`D\`) → \`A\` is essential.
  – Try removing \`C\`: \`A⁺ = { A, B, C, D }\` (contains \`D\`!) ⇒ **\`C\` is extraneous!** Replace \`AC → D\` with \`A → D\`.
\`F₂ = { A → B,  A → C,  B → C,  A → D }\`

Step 3 (Eliminate Redundant FDs — ONE at a time!):
• Test \`A → B\`: without it, \`{ A → C, B → C, A → D }\` gives \`A⁺ = { A, C, D }\` (no \`B\`) → KEEP.
• Test \`A → C\`: without it, \`{ A → B, B → C, A → D }\` gives \`A⁺ = { A, B, C, D }\` (contains \`C\`!) ⇒ **REDUNDANT — DELETE!**
  Current set: \`{ A → B,  B → C,  A → D }\`
• Test \`B → C\`: without it, \`B⁺ = { B }\` (no \`C\`) → KEEP.
• Test \`A → D\`: without it, \`A⁺ = { A, B, C }\` (no \`D\`) → KEEP.

Final Minimal Cover (grouped optionally as \`A → BD, B → C\`):
Answer: ==\`F_c = { A → B, B → C, A → D }\`==`,
        shortcut: 'Step 3-তে কখনোই সব Redundant FD একসাথে কাটবে না — একটি বাদ দিয়ে বাকিগুলোতে LHS⁺ বের করে নিশ্চিত হও!'
      },
      {
        title: 'Example 5.3: Checking Equivalence of Two FD Sets (F ≡ G)',
        problem: 'Test whether `F = { A → C, AC → D, E → AD, E → H }` and `G = { A → CD, E → AH }` are equivalent.',
        steps: `Goal: Verify BOTH **(1) \`F ⊆ G⁺\`** and **(2) \`G ⊆ F⁺\`**.

Step 1 (Check \`F ⊆ G⁺\` — evaluate LHS⁺ of each FD in \`F\` using \`G\`):
• \`A → C\`: under \`G\`, \`A⁺ = { A, C, D }\` ⊇ \`{ C }\` ✓
• \`AC → D\`: under \`G\`, \`(AC)⁺ = { A, C, D }\` ⊇ \`{ D }\` ✓
• \`E → AD\`: under \`G\`, \`E⁺ = { E, A, H, C, D }\` ⊇ \`{ A, D }\` ✓
• \`E → H\`: under \`G\`, \`E⁺ = { E, A, H, C, D }\` ⊇ \`{ H }\` ✓
⇒ All FDs of \`F\` hold in \`G⁺\` (so \`F ⊆ G⁺\` ✓).

Step 2 (Check \`G ⊆ F⁺\` — evaluate LHS⁺ of each FD in \`G\` using \`F\`):
• \`A → CD\`: under \`F\`, \`A⁺\` = \`A\` → \`C\` (by \`A→C\`) → \`D\` (by \`AC→D\`) = \`{ A, C, D }\` ⊇ \`{ C, D }\` ✓
• \`E → AH\`: under \`F\`, \`E⁺\` = \`E\` → \`A, D\` (by \`E→AD\`) → \`H\` (by \`E→H\`) → \`C\` (by \`AC→D\` already has \`A\`) = \`{ E, A, D, H, C }\` ⊇ \`{ A, H }\` ✓
⇒ All FDs of \`G\` hold in \`F⁺\` (so \`G ⊆ F⁺\` ✓).

Step 3 (Conclusion):
Since BOTH \`F ⊆ G⁺\` and \`G ⊆ F⁺\` hold:
Answer: ==\`F ≡ G\` (Equivalent)==`,
        shortcut: 'Equivalence যাচাইয়ে এক দিক দেখে থামলে চলবে না — `F ⊆ G⁺` এবং `G ⊆ F⁺` দুটোই প্রমাণ করতে হবে!'
      },
      {
        title: 'Example 5.4: Multi-Way Lossless-Join Test Using the Chase Table (Tableau)',
        problem: 'Check whether decomposing `R(A, B, C, D, E)` with `F = { A → B, B → C, C → D, D → E }` into `R₁(A, B, C)`, `R₂(C, D, E)`, and `R₃(A, D)` is Lossless-Join or Lossy using the **Chase Table**. Also test `R₁(A, B)`, `R₂(C, D)`, `R₃(B, D, E)` under `{ A → B, C → D, BD → E }`.',
        steps: `Part (a) — \`R₁(ABC), R₂(CDE), R₃(AD)\` with \`F = { A→B, B→C, C→D, D→E }\`:
Step 1 (Initial Chase Tableau — \`a\` if attr present, else \`b_ij\`):
• Row \`R₁(ABC)\`: \`( a₁,  a₂,  a₃,  b₁₄, b₁₅ )\`
• Row \`R₂(CDE)\`: \`( b₂₁, b₂₂, a₃,  a₄,  a₅  )\`
• Row \`R₃(AD)\`:  \`( a₁,  b₃₂, b₃₃, a₄,  b₃₅ )\`

Step 2 (Apply \`A → B\`):
Rows \`R₁\` and \`R₃\` share \`a₁\` in col A ⇒ equate col B (favor \`a₂\`!): \`b₃₂ := a₂\`.
• Row \`R₃\`: \`( a₁, a₂, b₃₃, a₄, b₃₅ )\`

Step 3 (Apply \`B → C\`):
Rows \`R₁\` and \`R₃\` share \`a₂\` in col B ⇒ equate col C (favor \`a₃\`!): \`b₃₃ := a₃\`.
• Row \`R₃\`: \`( a₁, a₂, a₃, a₄, b₃₅ )\`

Step 4 (Apply \`C → D\` and \`D → E\`):
Rows \`R₁, R₂, R₃\` all share \`a₃\` in col C ⇒ \`b₁₄ := a₄\`.
Now \`R₁, R₂, R₃\` all share \`a₄\` in col D ⇒ by \`D → E\`, \`b₁₅ := a₅\` and \`b₃₅ := a₅\`!
• Row \`R₁\`: ==\`( a₁, a₂, a₃, a₄, a₅ )\`== ✓
• Row \`R₃\`: ==\`( a₁, a₂, a₃, a₄, a₅ )\`== ✓
Result (a): **==Lossless-Join==** (Notice \`R₁ ∩ R₃ = {A}\` is a key of \`R₁\`, and \`R₁ ∩ R₂ = {C}\` is a key of \`R₂\` — confirmed!)

Part (b) — \`R₁(AB), R₂(CD), R₃(BDE)\` with \`F = { A→B, C→D, BD→E }\`:
• Initial rows:
  \`R₁\`: \`( a₁,  a₂,  b₁₃, b₁₄, b₁₅ )\`
  \`R₂\`: \`( b₂₁, b₂₂, a₃,  a₄,  b₂₅ )\`
  \`R₃\`: \`( b₃₁, a₂,  b₃₃, a₄,  a₅  )\`
• Apply \`A→B\`: col A has no duplicate values → no change!
• Apply \`C→D\`: col C has no duplicate values → no change!
• Apply \`BD→E\`: pairs \`(a₂,b₁₄)\`, \`(b₂₂,a₄)\`, \`(a₂,a₄)\` are all distinct → no change!
No row becomes all \`a\`s!
Result (b): **==Lossy Decomposition==** (because \`A\` and \`C\` never repeat, nothing links \`R₁\` and \`R₂\` into \`R₃\`!)`,
        shortcut: 'Chase টেবিলে প্রতিবার `aⱼ` কে প্রাধান্য দাও; কোনো একটি সারি সম্পূর্ণ `a₁…aₙ` হলেই থামো — সঙ্গে সঙ্গে **Lossless**! আর কোনো FD-ই টেবিল বদলাতে না পারলে **Lossy**।'
      },
      {
        title: 'Example 5.5: Binary Lossless-Join & Dependency Preservation Together',
        problem: 'Given `R(A, B, C, D)` with `F = { A → B, B → C, C → D }`. Test decomposition `R₁(A, B)`, `R₂(B, C)`, `R₃(C, D)` for (a) Lossless-Join and (b) Dependency Preservation. Then repeat for `R₁(A, B)`, `R₂(B, C)`, `R₃(A, D)`.',
        steps: `Case 1: \`R₁(AB), R₂(BC), R₃(CD)\` with \`F = { A→B, B→C, C→D }\`
Step 1 (Lossless-Join — step-by-step binary join):
• Join \`R₁(AB)\` & \`R₂(BC)\`: intersection = \`{ B }\`. Under \`F\`, \`B⁺ = { B, C, D } ⊇ { B, C } = R₂\` ⇒ **Lossless**! Merged = \`R₁₂(ABC)\`.
• Join \`R₁₂(ABC)\` & \`R₃(CD)\`: intersection = \`{ C }\`. Under \`F\`, \`C⁺ = { C, D } = R₃\` ⇒ **Lossless**!
(Chase confirmation: row \`R₁\` becomes all \`a₁,a₂,a₃,a₄\`!)

Step 2 (Dependency Preservation):
• \`A → B\` lies entirely inside \`R₁(AB)\` ✓
• \`B → C\` lies entirely inside \`R₂(BC)\` ✓
• \`C → D\` lies entirely inside \`R₃(CD)\` ✓
Result (Case 1): ==Lossless-Join ✓ AND Dependency Preserving ✓==

Case 2: \`R₁(AB), R₂(BC), R₃(AD)\` with \`F = { A→B, B→C, C→D }\`
• **Lossless Check**: \`R₁ ∩ R₃ = { A }\`, and \`A⁺ = { A, B, C, D } ⊇ R₁\` (and \`R₃\`) ⇒ Lossless! Join \`R₁₃(ABD)\` with \`R₂(BC)\`: intersection = \`{ B }\`, \`B⁺ = { B, C, D } ⊇ R₂\` ⇒ ==Lossless-Join ✓==!
• **Dep. Preservation Check**: Projected FDs are \`R₁: {A→B}\`, \`R₂: {B→C}\`, \`R₃: {A→D}\` (notice \`C→D\` is LOST, check via poly-time test!):
  Start \`result = { C }\`:
  – \`R₁(AB)\`: \`(C ∩ AB) = ∅\`
  – \`R₂(BC)\`: \`(C ∩ BC)⁺ ∩ BC = C⁺ ∩ BC = {C,D} ∩ {B,C} = {C}\`
  – \`R₃(AD)\`: \`(C ∩ AD) = ∅\`
  Fixed point \`result = { C }\` does NOT contain \`D\`!
Result (Case 2): ==Lossless-Join ✓, Dependency Preserving ✗ (\`C → D\` lost!)==`,
        shortcut: 'কমন অ্যাট্রিবিউট যেকোনো একটি টেবিলের Key হলেই Binary Join Lossless; কিন্তু `C → D` আলাদা টেবিলে পড়ে গেলে এবং Transitivity দিয়েও না এলে Dependency হারিয়ে যায়!'
      }
    ],
    setterTraps: [
      'LHS বিভাজন (Decomposition) ফাঁদ: `X → YZ` থেকে `X → Y` এবং `X → Z` লেখা যায় (বৈধ), কিন্তু `XY → Z` থেকে `X → Z` বা `Y → Z` লেখা সম্পূর্ণ অবৈধ! পরীক্ষায় এটি সবচেয়ে বেশি ভুল করানো অপশন।',
      'Snapshot দেখে FD প্রমাণ করার ফাঁদ: একটি ছোট টেবিলের ২–৩টি সারি দেখে "দেখা যাচ্ছে `A → B` সত্য" বলা যায় না! টেবিলের স্ন্যাপশট দিয়ে কোনো FD কেবল **ভঙ্গ (violate)** প্রমাণ করা যায়, সর্বদা সত্যতা নয় (কারণ FD হলো semantic constraint)।',
      'Minimal Cover অদ্বিতীয় নয় ফাঁদ: অনেকেই ভাবে একটি FD সেটের ঠিক একটিই Canonical Cover থাকে — এটি ভুল! ক্রম বদলালে একাধিক সমতুল্য Minimal Cover হতে পারে (যেমন `A→B, B→A, B→C, C→B, A→C`)।',
      'Isolated (None) অ্যাট্রিবিউট ফাঁদ: L/M/R পদ্ধতিতে যে অ্যাট্রিবিউট কোনো FD-তেই উল্লেখ নেই তাকে অনেকে R-Only ভেবে বাদ দেয় — ভয়ংকর ভুল! ওটা নিজেকে ছাড়া আর কিছু দিয়ে পাওয়া যায় না বলে প্রতিটি Candidate Key-তে অবশ্যই থাকবে।',
      '3-Way Lossless শর্টকাট ফাঁদ: Binary সূত্র `(R₁∩R₂) → R₁ or R₂` সরাসরি ৩টি বা ৪টি টেবিলের জোড়ায় লাগিয়ে "কোনো জোড়াই হচ্ছে না, তাই Lossy" বলা ভুল! k ≥ 3-এ অবশ্যই **Chase Table** বা ক্রমান্বয়ে সঠিক জোড়ায় Join পরীক্ষা করতে হবে।',
      'Closure Union ফাঁদ: `(X ∪ Y)⁺ = X⁺ ∪ Y⁺` সাধারণত মিথ্যা! `AB → C` থাকলে `A⁺ ∪ B⁺ = {A, B}`, কিন্তু `(AB)⁺ = {A, B, C}`।'
    ],
    uncommonFramework: 'যেকোনো আনকমন FD / Key / Decomposition লিখিত সমস্যায় ৫-ধাপের নিরাপদ রোডম্যাপ অনুসরণ করো:\n১) প্রথমেই সব অ্যাট্রিবিউটকে **L-Only, None, M, R-Only** ভাগে তালিকা করো এবং `E = L ∪ None` লিখে নাও (R-Only স্থায়ীভাবে বাদ)।\n২) `E⁺` বের করো; না মিললে `M`-এর ১, ২, … উপাদান যোগ করে সব Candidate Key বের করো এবং প্রতিটি CK-এর সুপারসেট প্রুন করো। সাথে Prime ও Non-Prime তালিকা লেখো।\n৩) Equivalence বা Minimal Cover প্রশ্নে: Singleton RHS → Extraneous LHS (একের পর এক) → Redundant FD (একবারে ঠিক ১টি বাদ দিয়ে `LHS⁺` চেক!)।\n৪) Lossless-Join-এ `k = 2` হলে সরাসরি Intersection Key টেস্ট করো; `k ≥ 3` হলে নিঃসন্দেহে **Chase Table** এঁকে প্রতিটি FD চালিয়ে `a`-row খোঁজো।\n৫) Dependency Preservation যাচাইয়ে সরাসরি **Polynomial Intersection Loop** চালিয়ে দেখো কোন FD-এর RHS মিসিং হচ্ছে — কেবল চোখে দেখে অনুমান করবে না!',
    mcqs: [
      {
        q: 'Which of the following inference rules is INVALID for functional dependencies?',
        options: ['If X → YZ, then X → Y and X → Z', 'If XY → Z, then X → Z and Y → Z', 'If X → Y and WY → Z, then WX → Z', 'If X → Y and X → Z, then X → YZ'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ডানপক্ষ (RHS) ভাঙা বৈধ (Decomposition rule), কিন্তু **বামপক্ষ (LHS) ভাঙা সম্পূর্ণ অবৈধ!** `XY → Z` থেকে `X → Z` বা `Y → Z` সিদ্ধান্ত নেওয়া যায় না। সঠিক উত্তর: ==If XY → Z, then X → Z and Y → Z=='
      },
      {
        q: 'Given R(A, B, C, D, E) with F = { A → B, BC → E, ED → A }, which attribute(s) MUST appear in every candidate key?',
        options: ['A and B', 'C and D', 'B and E', 'Only D'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'LHS-এ আছে `{A, B, C, D, E}` এবং RHS-এ আছে `{B, E, A}`। তাই **L-Only** (যারা কখনো ডানপক্ষে আসেনি) হলো `{C, D}`। ফলে `C` ও `D` প্রতিটি Candidate Key-তে অবশ্যই থাকবে! (CK গুলো: `ACD, BCD, CDE`)। সঠিক উত্তর: ==C and D=='
      },
      {
        q: 'How many candidate keys does R(A, B, C, D) have under F = { AB → C, C → D, D → A }?',
        options: ['1', '2', '3', '4'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'L-Only হলো `{B}` (B কখনো RHS-এ নেই!), R-Only = `∅`, M = `{A, C, D}`। পরীক্ষা করো:\n• `BA⁺ = {A,B,C,D}` ✓ (CK)\n• `BC⁺ = {B,C,D,A}` ✓ (CK)\n• `BD⁺ = {B,D,A,C}` ✓ (CK)\nমোট Candidate Key = ==3== (`AB, BC, BD`)।'
      },
      {
        q: 'For relation R(A, B, C, D, E) with F = { AB → C, B → D, C → E }, which attributes are Non-Prime?',
        options: ['C, D, E', 'D, E only', 'B, C, D', 'A, B only'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'L-Only = `{A, B}` (`A` ও `B` ডানপক্ষে নেই!)। `(AB)⁺ = {A, B, C, D, E}` ⇒ একমাত্র Candidate Key = `AB`। তাই Prime = `{A, B}` এবং Non-Prime = ==`{C, D, E}`==।'
      },
      {
        q: 'Deleting the only customer of a newly opened bank branch accidentally erases the branch address and phone number. This is an example of:',
        options: ['Insertion Anomaly', 'Deletion Anomaly', 'Modification Anomaly', 'Lost Update Anomaly'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'একটি টুপল (গ্রাহক) মুছে ফেলার ফলে অন্য একটি স্বতন্ত্র তথ্য (শাখার ঠিকানা ও ফোন) অজান্তেই হারিয়ে যাওয়াকে **==Deletion Anomaly==** বলে।'
      },
      {
        q: 'Which statement about Armstrong’s Axioms is TRUE?',
        options: ['They are sound but incomplete', 'They are complete but unsound', 'They are both sound and complete', 'Union must be added as a 4th independent axiom'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Reflexivity, Augmentation ও Transitivity হলো **==both sound and complete==** — কোনো ভুল FD তৈরি করে না (Sound) এবং `F⁺`-এর সব বৈধ FD তৈরি করতে সক্ষম (Complete)। Union/Decomposition এগুলো থেকেই প্রমাণ করা যায়।'
      },
      {
        q: 'An attribute that does NOT appear on either side (LHS or RHS) of any functional dependency in F:',
        options: ['Is never part of any candidate key', 'Must be in every candidate key', 'Is always a non-prime attribute', 'Can be dropped from the relation schema'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'কোনো FD-তেই না থাকা (None/Isolated) অ্যাট্রিবিউট অন্য কোনো অ্যাট্রিবিউট থেকে নির্ণীত হতে পারে না। তাই `X⁺ = R` পেতে হলে এটি **==must be in every candidate key==**!'
      },
      {
        q: 'Let F = { A → B, B → C, A → C }. Which of the following is the minimal (canonical) cover?',
        options: ['{ A → B, A → C }', '{ A → B, B → C }', '{ B → C, A → C }', '{ A → B, B → C, A → C }'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Transitivity অনুযায়ী `A → B` এবং `B → C` থেকেই `A → C` পাওয়া যায় (`A⁺ = {A, B, C}`)। তাই `A → C` Redundant — বাদ দিলে ==`{ A → B, B → C }`==।'
      },
      {
        q: 'What is the maximum possible number of candidate keys in a relation with 4 attributes?',
        options: ['4', '6', '8', '16'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Sperner’s theorem অনুযায়ী `n` অ্যাট্রিবিউটে সর্বোচ্চ Candidate Key = `C(n, ⌊n/2⌋)`। `n = 4` ⇒ `C(4, 2) = [[4×3|2]]` = ==6== (যেমন সব 2-অ্যাট্রিবিউট কম্বিনেশন: `AB, AC, AD, BC, BD, CD`)।'
      },
      {
        q: 'Which condition guarantees that a binary decomposition R = R₁ ∪ R₂ is Lossless-Join under F?',
        options: ['R₁ ∩ R₂ = ∅', '(R₁ ∩ R₂) → R₁  OR  (R₁ ∩ R₂) → R₂', 'F = F₁ ∪ F₂', 'Both R₁ and R₂ must be in BCNF'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Binary Lossless-Join শর্ত হলো কমন অ্যাট্রিবিউট সেটটি অন্তত `R₁` অথবা `R₂`-এর Superkey হবে, অর্থাৎ ==`(R₁ ∩ R₂) → R₁ OR (R₁ ∩ R₂) → R₂`==।'
      },
      {
        q: 'Decomposing R(A, B, C) with F = { A → B, C → B } into R₁(A, B) and R₂(B, C) is:',
        options: ['Lossless and dependency preserving', 'Lossy and dependency preserving', 'Lossless but not dependency preserving', 'Lossy and not dependency preserving'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '• **Lossless Check**: `R₁ ∩ R₂ = {B}`। `B⁺ = {B}` — এটি `R₁` বা `R₂` কারোরই সুপারকি নয় ⇒ **Lossy!**\n• **Dep. Pres. Check**: `A → B` আছে `R₁`-এ এবং `C → B` আছে `R₂`-এ ⇒ **Dependency Preserving!**\nসঠিক উত্তর: ==Lossy and dependency preserving=='
      },
      {
        q: 'Given F = { A → B, B → C, C → A }, which statement about Minimal Cover is TRUE?',
        options: ['It is strictly unique', 'It has 2 FDs', 'It is NOT unique (multiple minimal covers exist)', 'It has no cycle'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'চক্রাকার সমতা (`A↔B↔C`)-তে ক্রম বদলালে একাধিক সমতুল্য Minimal Cover হয় — যেমন `{A→B, B→C, C→A}` এবং `{A→C, C→B, B→A}`! তাই ==It is NOT unique==।'
      },
      {
        q: 'A bad (lossy) decomposition creates problems on Natural Join because it generates:',
        options: ['Fewer tuples than the original relation', 'NULL primary keys in every table', 'Extra false (spurious) tuples', 'Duplicate column names'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সর্বদা `R ⊆ π_R₁(R) ⋈ π_R₂(R)` হয় — কোনো প্রকৃত টুপল হারায় না, বরং বাড়তি মিথ্যা বা **==extra false (spurious) tuples==** তৈরি হয়!'
      },
      {
        q: 'For any two attribute sets X and Y under FD set F, which relation ALWAYS holds?',
        options: ['(X ∪ Y)⁺ = X⁺ ∪ Y⁺', 'X⁺ ∪ Y⁺ ⊆ (X ∪ Y)⁺', '(X ∩ Y)⁺ = X⁺ ∩ Y⁺', '(X⁺)⁺ ≠ X⁺'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`X ⊆ X∪Y` এবং `Y ⊆ X∪Y` হওয়ায় Monotonicity অনুযায়ী `X⁺ ⊆ (X∪Y)⁺` এবং `Y⁺ ⊆ (X∪Y)⁺`, অর্থাৎ ==`X⁺ ∪ Y⁺ ⊆ (X ∪ Y)⁺`==। (উদাহরণ: `AB → C` থাকলে সমান চিহ্ন মিথ্যা!)।'
      },
      {
        q: 'Which of the following FDs is TRIVIAL?',
        options: ['AB → C', 'AB → BC', 'ABC → AC', 'A → B'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`X → Y` ট্রাইভিয়াল হবে যদি এবং কেবল যদি `Y ⊆ X` হয়। এখানে `{A, C} ⊆ {A, B, C}` ⇒ ==`ABC → AC`== ট্রাইভিয়াল (`AB → BC` কেবল non-trivial, কারণ `C ∉ AB`)।'
      },
      {
        q: 'Given R(A, B, C, D) with F = { A → B, B → C, C → D }. What is the minimal cover?',
        options: ['{ A → B, B → C, C → D }', '{ A → D, B → C }', '{ A → B, A → C, A → D }', '{ A → C, C → D }'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সব RHS singleton, সব LHS singleton, এবং কোনো একটি FD বাদ দিলে অন্যগুলো দিয়ে তা ফিরে পাওয়া যায় না (যেমন `B → C` বাদ দিলে `B⁺ = {B}`)। তাই ==`{ A → B, B → C, C → D }`== নিজেই Minimal Cover!'
      },
      {
        q: 'In the Chase Table (Tableau) test for n-ary lossless-join decomposition, if a conflict arises between `aⱼ` and `bᵢⱼ` in column j, which symbol wins?',
        options: ['Always bᵢⱼ', 'Always aⱼ', 'The symbol from the largest relation', 'The symbol from the first row only'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Chase Table-এ `aⱼ` হলো আসল সম্পর্কিত মান (distinguished variable)। দুটি সারির মান এক করার সময় যদি একটি `aⱼ` ও অন্যটি `bᵢⱼ` হয়, তবে **==always aⱼ==** প্রাধান্য পায়!'
      },
      {
        q: 'Which statement about testing FD equivalence (F ≡ G) is CORRECT?',
        options: ['Just check that F and G have the same number of FDs', 'Check only F ⊆ G⁺', 'Check both F ⊆ G⁺ and G ⊆ F⁺', 'Compare only the LHS attributes'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'দুটি FD সেটের সমতার সংজ্ঞাই হলো `F⁺ = G⁺`, যার ব্যবহারিক পরীক্ষা: **==check both F ⊆ G⁺ and G ⊆ F⁺==**।'
      },
      {
        q: 'For R(A, B, C, D) with F = { A → B, B → C, C → D, D → A }, what is A⁺ and how many candidate keys exist?',
        options: ['A⁺ = {A, B}; 1 CK', 'A⁺ = {A, B, C, D}; 4 CKs', 'A⁺ = {A, B, C}; 2 CKs', 'A⁺ = {A, B, C, D}; 1 CK'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'চক্র `A → B → C → D → A`-এর কারণে প্রতিটি একক অ্যাট্রিবিউটের ক্লোজারই `{A, B, C, D}`! তাই `A⁺ = {A, B, C, D}` এবং Candidate Key মোট ==4টি== (`A, B, C, D`)।'
      },
      {
        q: 'Can a functional dependency be PROVEN to hold universally by inspecting a single valid table instance (snapshot)?',
        options: ['Yes, always', 'Yes, if there are more than 100 rows', 'No — a snapshot can only disprove (violate) an FD, not prove it', 'Only for numeric columns'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'FD হলো **schema-level semantic business rule**। কোনো বর্তমান স্ন্যাপশট দেখে কেবল **লঙ্ঘন** প্রমাণ করা যায় (দুটি সারিতে `t₁[X] = t₂[X]` কিন্তু `t₁[Y] ≠ t₂[Y]`), কিন্তু ভবিষ্যতেও সত্য থাকবে তা প্রমাণ করা যায় না! সঠিক উত্তর: ==No — a snapshot can only disprove (violate) an FD, not prove it=='
      }
    ],
    written: [
      {
        q: 'Given relation R(A, B, C, D, E) and FD set F = { A → BC, CD → E, B → D, E → A }. (a) Find ALL candidate keys using the L/M/R method. (b) Determine Prime and Non-Prime attributes. (c) Check whether B → E holds in F⁺.',
        marks: 10,
        framework: '১) L/M/R/None শ্রেণিবিন্যাস → ২) একক ও যৌগিক ক্লোজার ট্রেস → ৩) সব CK ও Prime/Non-Prime তালিকা → ৪) B⁺ বের করে B → E যাচাই',
        modelAnswer: `Step 1 (L / M / R Classification):
• LHS attrs: \`{ A, B, C, D, E }\`
• RHS attrs: \`{ B, C, E, D, A }\`
• L-Only = \`∅\`, None = \`∅\`, R-Only = \`∅\`, **M = \`{ A, B, C, D, E }\`** (সব অ্যাট্রিবিউটই উভয় পক্ষে আছে!)

Step 2 (Test 1-Attribute Keys):
• \`A⁺\`: \`A → BC → B,C → D (by B→D) → E (by CD→E)\` = ==\`ABCDE\`== ✓ (**CK: \`A\`**)
• \`E⁺\`: \`E → A → ABCDE\` = ==\`ABCDE\`== ✓ (**CK: \`E\`**)
• \`B⁺\`: \`B → D\` = \`{ B, D }\` ≠ \`R\`
• \`C⁺\`: \`{ C }\` ≠ \`R\`
• \`D⁺\`: \`{ D }\` ≠ \`R\`

Step 3 (Test 2-Attribute Keys from remaining \`{ B, C, D }\`):
• \`(BC)⁺\`: \`B → D\`, then \`CD → E → A\` = ==\`ABCDE\`== ✓ (**CK: \`BC\`**)
• \`(CD)⁺\`: \`CD → E → A → B\` = ==\`ABCDE\`== ✓ (**CK: \`CD\`**)
• \`(BD)⁺\`: \`{ B, D }\` ≠ \`R\`
(কোনো 3-অ্যাট্রিবিউট সেট \`{B,C,D}\` নিলে তা \`BC\` ও \`CD\`-এর সুপারসেট হবে → প্রুন!)

Step 4 (Summary & \`B → E\` Check):
• (a) Candidate Keys = ==\`{ A, E, BC, CD }\`== (4টি)
• (b) Prime Attributes = ==\`{ A, B, C, D, E }\`== | Non-Prime Attributes = ==\`∅\`== (সবাই Prime!)
• (c) যেহেতু \`B⁺ = { B, D }\` এর ভেতরে \`E\` নেই, তাই ==\`B → E ∉ F⁺\` (Does NOT hold)==।`
      },
      {
        q: 'Compute a Minimal (Canonical) Cover for the cyclic FD set F = { A → BC, B → AC, C → AB }, and prove by constructing two distinct covers why a Minimal Cover is NOT unique.',
        marks: 10,
        framework: '১) Step 1: Singleton RHS → ২) Step 2: Extraneous LHS চেক → ৩) Step 3: দুটি ভিন্ন ক্রমে Redundant FD বাদ দেওয়া → ৪) সমতা (Equivalence) যাচাই',
        modelAnswer: `Given: \`F = { A → BC, B → AC, C → AB }\`

Step 1 (Singleton RHS):
\`F₁ = { A → B,  A → C,  B → A,  B → C,  C → A,  C → B }\`

Step 2 (Extraneous LHS):
সব LHS একক অ্যাট্রিবিউট (1-attribute), তাই কোনো Extraneous LHS থাকার সুযোগ নেই!

Step 3 (Eliminate Redundant FDs — Order 1):
• Drop \`A → C\`: বাকি সেটে \`A → B, B → C\` ⇒ \`A⁺ = {A,B,C}\` (Redundant! মুছো)
• Drop \`B → A\`: বাকি সেটে \`B → C, C → A\` ⇒ \`B⁺ = {B,C,A}\` (Redundant! মুছো)
• Drop \`C → B\`: বাকি সেটে \`C → A, A → B\` ⇒ \`C⁺ = {C,A,B}\` (Redundant! মুছো)
বাকি থাকলো: **==\`Fc₁ = { A → B,  B → C,  C → A }\`==** (আর কোনোটি বাদ দেওয়া যাবে না!)

Step 4 (Eliminate Redundant FDs — Order 2, বিপরীত ক্রম):
• Drop \`A → B\`, তারপর \`C → A\`, তারপর \`B → C\`:
বাকি থাকলো: **==\`Fc₂ = { A → C,  C → B,  B → A }\`==**

Verification of Non-Uniqueness:
\`Fc₁\` এবং \`Fc₂\` উভয়ই **Minimal** (৩টি করে FD, কোনোটি Redundant নয়) এবং উভয়ই \`F\`-এর সমতুল্য (\`A⁺=B⁺=C⁺={A,B,C}\`), কিন্তু FD গুলো আলাদা! সুতরাং **Minimal Cover অদ্বিতীয় (Unique) নয়**।`
      },
      {
        q: 'State and prove Armstrong’s Derived Rules: (a) Union Rule, (b) Decomposition Rule, and (c) Pseudotransitivity Rule using only the three basic axioms (Reflexivity, Augmentation, Transitivity).',
        marks: 10,
        framework: 'প্রতিটি প্রমাণে কেবল ১) Reflexivity, ২) Augmentation, ৩) Transitivity প্রতিটি লাইনে নাম উল্লেখ করে প্রমাণ',
        modelAnswer: `Basic Axioms:
• **A1 (Reflexivity)**: \`Y ⊆ X ⇒ X → Y\`
• **A2 (Augmentation)**: \`X → Y ⇒ XZ → YZ\`
• **A3 (Transitivity)**: \`X → Y ∧ Y → Z ⇒ X → Z\`

Part (a) — **Union Rule**: Given \`X → Y\` and \`X → Z\`, prove \`X → YZ\`:
1. \`X → Y\` (Given)
2. \`X → XY\` (A2 on step 1, augment with \`X\`, since \`XX = X\`)
3. \`X → Z\` (Given)
4. \`XY → YZ\` (A2 on step 3, augment with \`Y\`)
5. \`X → YZ\` (A3 on steps 2 & 4) ==✓==

Part (b) — **Decomposition Rule**: Given \`X → YZ\`, prove \`X → Y\` and \`X → Z\`:
1. \`X → YZ\` (Given)
2. \`YZ → Y\` (A1, since \`Y ⊆ YZ\`)
3. \`X → Y\` (A3 on steps 1 & 2) ==✓==
4. \`YZ → Z\` (A1, since \`Z ⊆ YZ\`)
5. \`X → Z\` (A3 on steps 1 & 4) ==✓==

Part (c) — **Pseudotransitivity Rule**: Given \`X → Y\` and \`WY → Z\`, prove \`WX → Z\`:
1. \`X → Y\` (Given)
2. \`WX → WY\` (A2 on step 1, augment with \`W\`)
3. \`WY → Z\` (Given)
4. \`WX → Z\` (A3 on steps 2 & 3) ==✓==`
      },
      {
        q: 'Explain the three Update Anomalies using an unnormalized Bank Account table `AccBranch(AccNo, CustName, Balance, BranchID, BranchName, BranchCity)`. Then decompose it properly and verify BOTH Lossless-Join and Dependency Preservation.',
        marks: 15,
        diagram: 'fig-db-fd-closure',
        framework: '১) ৩টি Anomaly-এর বাস্তব ব্যাংক উদাহরণ → ২) FD ও CK শনাক্ত → ৩) Lossless ডিকম্পোজিশন → ৪) Binary টেস্ট ও Dependency Preservation প্রমাণ',
        modelAnswer: `Step 1 (Update Anomalies in \`AccBranch\`):
FDs: \`AccNo → CustName, Balance, BranchID\` এবং \`BranchID → BranchName, BranchCity\`। CK = \`AccNo\`।
• **Insertion Anomaly**: নতুন শাখা (যেমন \`B09, Gulshan, Dhaka\`) চালু হলেও সেখানে কোনো অ্যাকাউন্ট খোলা না হওয়া পর্যন্ত টেবিলে ইনসার্ট করা যায় না (কারণ \`AccNo\` হলো PK — NULL হতে পারে না!)।
• **Deletion Anomaly**: কোনো শাখার শেষ অ্যাকাউন্টটি বন্ধ (delete) করলে ওই শাখার নাম ও শহরও চিরতরে মুছে যায়।
• **Modification Anomaly**: একটি শাখায় ৫০,০০০ অ্যাকাউন্ট থাকলে \`BranchCity\` ৫০,০০০ সারিতেপুনরাবৃত্তি হয়; শাখা স্থানান্তরিত হলে কিছু সারি আপডেট না হলে ডেটা অসামঞ্জস্যপূর্ণ হয়ে পড়ে।

Step 2 (Clean Decomposition):
• \`R₁(AccNo, CustName, Balance, BranchID)\`  [PK: \`AccNo\`, FK: \`BranchID → R₂\`]
• \`R₂(BranchID, BranchName, BranchCity)\`  [PK: \`BranchID\`]

Step 3 (Lossless-Join Test):
\`R₁ ∩ R₂ = { BranchID }\`
Under \`F\`, \`BranchID⁺ = { BranchID, BranchName, BranchCity } = R₂\`
⇒ কমন অ্যাট্রিবিউট সেটটি \`R₂\`-এর **Superkey** ⇒ ==Lossless-Join ✓==

Step 4 (Dependency Preservation Test):
• \`AccNo → CustName, Balance, BranchID\` সম্পূর্ণভাবে \`R₁\`-এর ভেতর অবস্থিত ✓
• \`BranchID → BranchName, BranchCity\` সম্পূর্ণভাবে \`R₂\`-এর ভেতর অবস্থিত ✓
⇒ \`(F₁ ∪ F₂)⁺ = F⁺\` ⇒ ==Dependency Preserving ✓==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: Normalization Theory (1NF, 2NF, 3NF, BCNF, 4NF, 5NF)
  // =========================================================================
  {
    id: 'it-dbms-ch6-normalization-1nf-5nf',
    title: 'Chapter 6: Normalization Theory (1NF, 2NF, 3NF, BCNF, 4NF, 5NF)',
    textbook: 'Elmasri & Navathe (Ch. 14–15) • Korth / Silberschatz (Ch. 7) • Ramakrishnan (Ch. 19) • BB AP / Bank IT / BIBM / BUET CSE',
    basicsBn: '**Normalization** হলো একটি পদ্ধতিগত প্রক্রিয়া যার মাধ্যমে Functional, Multivalued এবং Join Dependency বিশ্লেষণ করে রিলেশনাল টেবিলগুলোকে ধাপে ধাপে ভেঙে Update Anomaly ও Redundancy দূর করা হয়। আমাদের **Normalization Ladder** চলে `1NF` (Atomic values) → `2NF` (No Partial FD) → `3NF` (No Transitive FD) → **BCNF** (Every determinant is a Superkey) → `4NF` (No non-trivial MVD `X ↠ Y`) → `5NF / PJNF` (No non-trivial Join Dependency)। প্রতিটি ধাপে Redundancy কমে, কিন্তু Read Query-তে **JOIN-এর সংখ্যা বাড়ে**! তাই পরীক্ষার সবচেয়ে গুরুত্বপূর্ণ উপপাদ্য হলো: **3NF সর্বদা Lossless ও Dependency Preserving উভয়ই নিশ্চিত করে**, কিন্তু **BCNF সর্বদা Lossless হলেও মাঝে মাঝে Dependency Preservation হারাতে পারে** (বিখ্যাত `AB → C, C → B` কেস!)। শেষে কোর ব্যাংকিং ও OLAP ডেটা ওয়্যারহাউসে কখন ইচ্ছাকৃতভাবে **Denormalization** করা হয় তা জানবো।',
    sections: [
      {
        heading: '1NF (Atomic Values) & 2NF (Eliminating Partial Functional Dependencies)',
        body: 'রিলেশনাল মডেলের ন্যূনতম প্রবেশদ্বার হলো **1NF**, আর যৌগিক প্রাইমারি কী-যুক্ত টেবিলগুলোর অ্যানোমালি দূর করার প্রথম ধাপ হলো **2NF**।',
        diagram: 'fig-db-norm-ladder',
        bullets: [
          '**1NF (First Normal Form)**: প্রতিটি অ্যাট্রিবিউটের ডোমেইন অবশ্যই **Atomic (অবিভাজ্য / Single-valued)** হতে হবে — কোনো Repeating Group, Nested Relation, Array বা comma-separated তালিকা (যেমন `"017..., 018..."`) রাখা যাবে না।',
          '**1NF রূপান্তর**: মাল্টি-ভ্যালুড কলামকে আলাদা টেবিলে নিয়ে যাও (অথবা প্রতি মানের জন্য আলাদা সারি তৈরি করো)। মনে রেখো, **যেকোনো সঠিক রিলেশনাল টেবিল স্বভাবতই 1NF-এ থাকে**!',
          '**2NF (Second Normal Form) সংজ্ঞা**: রিলেশনটি **1NF**-এ থাকতে হবে এবং **কোনো Non-Prime অ্যাট্রিবিউট কোনো Candidate Key-এর প্রকৃত উপসেটের (Proper Subset) ওপর নির্ভর করতে পারবে না** (অর্থাৎ **No Partial Functional Dependency**)।',
          '**বিকল্প 2NF পরীক্ষা**: প্রতিটি Non-Prime অ্যাট্রিবিউট প্রতিটি Candidate Key-এর ওপর **Full Functionally Dependent** হবে। মনে রেখো, একটি অ্যাট্রিবিউট যদি **Prime** হয়, তবে তার ওপর Partial FD থাকলেও **2NF ভঙ্গ হয় না!**',
          '**সোনালি শর্টকাট (MCQs)**: যদি একটি টেবিলের **সবগুলো Candidate Key একক অ্যাট্রিবিউটবিশিষ্ট (Single-attribute)** হয়, অথবা টেবিলে **কোনো Non-Prime অ্যাট্রিবিউট না থাকে**, তবে টেবিলটি **স্বয়ংক্রিয়ভাবে 2NF-এ থাকে!**',
          '**2NF ডিকম্পোজিশন**: যদি `K = AB` হয় এবং `A → D` (যেখানে `D` Non-Prime) থাকে, তবে ভেঙে দাও: `R₁(A, D)` [PK: `A`] এবং `R₂(A, B, …বাকি)` [PK: `AB`]। এটি সর্বদা **Lossless** (কারণ `R₁ ∩ R₂ = A → R₁`)!'
        ]
      },
      {
        heading: '3NF (Eliminating Transitive FDs) & Bernstein’s 3NF Synthesis Algorithm',
        body: '**3NF** হলো ব্যবহারিক OLTP ডেটাবেস ডিজাইনের **"Sweet Spot"**, কারণ এটি **সর্বদা Lossless-Join এবং Dependency Preserving উভয়ই** নিশ্চিত করে!',
        bullets: [
          '**3NF সংজ্ঞা (Formal)**: একটি রিলেশন `R` হবে **3NF**-এ যদি প্রতিটি **Non-trivial FD `X → A`**-এর জন্য নিচের যেকোনো একটি শর্ত সত্য হয়: **(১) `X` একটি Superkey**, **অথবা** **(২) `A` একটি Prime Attribute** (যেকোনো একটি Candidate Key-এর সদস্য)।',
          '**Transitive FD-এর সহজ অর্থ**: 2NF-এ থেকেও যদি কোনো Non-Prime অ্যাট্রিবিউট অন্য একটি Non-Prime অ্যাট্রিবিউটের মাধ্যমে নির্ণীত হয় (যেমন `AccNo → BranchID → BranchCity`), তবে তা **3NF ভঙ্গ করে**!',
          '**কখন স্বয়ংক্রিয়ভাবে 3NF**: (ক) প্রতিটি অ্যাট্রিবিউট যদি Prime হয় (অর্থাৎ **Non-Prime = ∅**), তবে টেবিলটি নিশ্চিতভাবে **3NF**! (খ) প্রতিটি রিলেশনের সঙ্গে যদি মাত্র ২টি অ্যাট্রিবিউট থাকে (`R(A, B)`), তবে তা **সর্বদা BCNF** (ফলে 3NF, 2NF, 1NFও!)।',
          '**3NF Synthesis Algorithm (Lossless + Dep-Pres Guaranteed!)**: (১) প্রদত্ত `F`-এর একটি **Minimal Cover `F_c`** বের করো; (২) একই বামপক্ষবিশিষ্ট (LHS) FD গুলো একত্র করে প্রতি গ্রুপের জন্য একটি রিলেশন `Rᵢ = (X ∪ Y)` বানাও; (৩) **গুরুত্বপূর্ণ ধাপ!** যদি কোনো `Rᵢ`-এর ভেতরেই মূল `R`-এর **একটি Candidate Key `K`** না থাকে, তবে অতিরিক্ত একটি টেবিল **`R_key(K)`** যোগ করো (এটাই Lossless-Join গ্যারান্টি করে!); (৪) কোনো রিলেশন অন্য একটির উপসেট হলে (`Rᵢ ⊆ Rⱼ`) ছোটটি মুছে ফেলো!',
          '**3NF-এর সূক্ষ্ম সীমাবদ্ধতা (কেন BCNF দরকার?)**: 3NF `X → A`-কে মেনে নেয় যখন `A` **Prime** হয়, এমনকি `X` যদি **Superkey নাও হয়**! ফলে টেবিলে সূক্ষ্ম **Redundancy** থেকে যেতে পারে (যেমন `AB → C, C → B`!)।',
          '**ব্যাংকিং-এ 3NF**: `Customer`, `Branch`, `Account`, `Transaction` আলাদা টেবিলে রেখে Foreign Key দিয়ে যুক্ত করাই 3NF-এর ক্লাসিক প্রয়োগ।'
        ]
      },
      {
        heading: 'BCNF (Boyce–Codd Normal Form) & The Dependency Preservation Trade-Off',
        body: '**BCNF (3.5NF)** হলো Functional Dependency-ভিত্তিক **কঠোরতম নরমাল ফর্ম**, যা FD-সৃষ্ট ১০০% Redundancy দূর করে — তবে এর একটি বিখ্যাত মূল্য আছে!',
        bullets: [
          '**BCNF সংজ্ঞা (Formal)**: রিলেশন `R` হবে **BCNF**-এ যদি এবং কেবল যদি প্রতিটি **Non-trivial FD `X → A`**-এর জন্য **`X` অবশ্যই একটি Superkey** হয়। (3NF-এর "`A` is Prime" ছাড়টি এখানে **সম্পূর্ণ নিষিদ্ধ!**)।',
          '**3NF বনাম BCNF পার্থক্য**: প্রতিটি **BCNF অবশ্যই 3NF**, কিন্তু প্রতিটি 3NF **BCNF নাও হতে পারে**। পার্থক্যটি ঠিক তখনই ঘটে যখন: (ক) একাধিক **Overlapping Candidate Keys** থাকে (অর্থাৎ অন্তত ১টি কমন অ্যাট্রিবিউট), এবং (খ) কোনো **Non-superkey থেকে Prime অ্যাট্রিবিউটে** একটি Non-trivial FD থাকে!',
          '**ক্লাসিক BCNF Dependency Loss উদাহরণ**: `R(A, B, C)` with `F = { AB → C, C → B }` (ব্যাংক/স্কুল উদাহরণ: `Student, Subject → Teacher` এবং `Teacher → Subject`)। CKs = `{ AB, AC }`। সবাই Prime ⇒ **3NF ✓**, কিন্তু `C → B`-এ `C` Superkey নয় ⇒ **BCNF ✗**! BCNF-এ ভাঙলে: `R₁(C, B)` এবং `R₂(C, A)` — এটি **Lossless** (`R₁ ∩ R₂ = C → B`), কিন্তু **`AB → C` হারিয়ে যায় (NOT Dependency Preserving!)**।',
          '**BCNF Decomposition Algorithm**: যতক্ষণ কোনো সাব-রিলেশন `Rᵢ`-এ একটি BCNF-লঙ্ঘনকারী Non-trivial FD **`X → Y`** থাকে (যেখানে `X ⊆ Rᵢ, Y ⊆ Rᵢ`, `X ∩ Y = ∅`, এবং `X` হলো `Rᵢ`-এর Superkey নয়), `Rᵢ`-কে ভেঙে দাও: **`Rᵢ₁ = (X ∪ Y)`** এবং **`Rᵢ₂ = (Rᵢ − Y)`**! (যেকোনো সময় `Rᵢ₁ ∩ Rᵢ₂ = X → Rᵢ₁` ⇒ **সর্বদা Lossless-Join ✓**!)।',
          '**২-অ্যাট্রিবিউট উপপাদ্য**: যেকোনো **2-attribute relation `R(A, B)` সর্বদা BCNF-এ থাকে!** প্রমাণ: একমাত্র সম্ভাব্য Non-trivial FD হলো `A → B` বা `B → A` — উভয় ক্ষেত্রেই LHS একটি Candidate Key (Superkey)!',
          '**বাস্তব সিদ্ধান্ত (3NF vs BCNF)**: কোনো অ্যাপ্লিকেশনে যদি হারানো FD-টি প্রতিটি Insert/Update-এ চেক করা ব্যয়বহুল (Cross-table Join) হয়, তবে স্থপতিরা সচেতনভাবে **3NF** বেছে নেন; আর ডেটা ইনটিগ্রিটি/নো-রিডান্ড্যান্সি সর্বোচ্চ অগ্রাধিকার হলে **BCNF**!'
        ]
      },
      {
        heading: 'Multivalued Dependencies (MVD: X ↠ Y) & 4NF',
        body: 'একটি টেবিল **BCNF**-এ থেকেও মারাত্মক **Redundancy** বহন করতে পারে যদি তাতে **দুটি বা ততোধিক স্বতন্ত্র Multi-valued (1:N) তথ্য** একসাথে রাখা হয়! এটি সমাধান করে **MVD** এবং **4NF**।',
        bullets: [
          '**Multivalued Dependency (`X ↠ Y`) সংজ্ঞা**: `R(X, Y, Z)`-এ (যেখানে `Z = R − XY`) যদি প্রতিটি `X` মানের সাথে যুক্ত `Y` মানের সেটটি **`Z`-এর মানের ওপর সম্পূর্ণ অনির্ভরশীল** হয়, তবে **`X ↠ Y`** (এবং প্রতিসাম্যে **`X ↠ Z`** — Complementation Rule!) সত্য।',
          '**Trivial MVD**: `X ↠ Y` ট্রাইভিয়াল হবে যদি **`Y ⊆ X`** অথবা **`X ∪ Y = R`** হয়। মনে রেখো, **প্রতিটি FD একটি MVD** (`X → Y ⇒ X ↠ Y`), কিন্তু বিপরীতটি সত্য নয়!',
          '**বাস্তব উদাহরণ (কেন BCNF ব্যর্থ!)**: `EmpInfo(EmpID, Skill, Hobby)` — একজন কর্মীর `m`টি Skill এবং `n`টি স্বাধীন Hobby থাকলে **কার্টেসিয়ান গুণফল `m × n`টি সারি** তৈরি হয়! এখানে কোনো Non-trivial FD নেই ⇒ **All-key `{EmpID, Skill, Hobby}` ⇒ BCNF ✓**, কিন্তু `EmpID ↠ Skill` ও `EmpID ↠ Hobby` থাকায় ভয়ংকর Redundancy!',
          '**4NF (Fourth Normal Form) সংজ্ঞা**: রিলেশন `R` হবে **4NF**-এ যদি এবং কেবল যদি প্রতিটি **Non-trivial MVD `X ↠ Y`**-এর জন্য **`X` একটি Superkey** হয়। (অর্থাৎ প্রতি **BCNF** নয় এমন টেবিলও 4NF নয়: `4NF ⊆ BCNF ⊆ 3NF ⊆ 2NF ⊆ 1NF`!)।',
          '**4NF ডিকম্পোজিশন**: `EmpInfo(EmpID, Skill, Hobby)`-কে ভেঙে **`EmpSkill(EmpID, Skill)`** ও **`EmpHobby(EmpID, Hobby)`** করো — সারি সংখ্যা `m × n` থেকে নেমে আসে **`m + n`**-এ! এবং `X ↠ Y` ও `X ↠ Z` থাকার কারণে এই ডিকম্পোজিশনটি **সর্বদা Lossless-Join ✓**।',
          '**কখন BCNF টেবিল স্বয়ংক্রিয়ভাবে 4NF**: যদি একটি টেবিলে সর্বোচ্চ **একটি** স্বাধীন multivalued অ্যাট্রিবিউট থাকে (অর্থাৎ `m`টি Skill, কিন্তু Hobby নেই), অথবা `R`-এর **সব অ্যাট্রিবিউট কেবল একটি single-key + 1টি dependent** বা simple binary table `R(A, B)` হয়!'
        ]
      },
      {
        heading: 'Join Dependencies (JD) & 5NF (Project-Join Normal Form — PJNF)',
        body: 'কিছু বিরল **3-way (বা n-way) চক্রাকার ব্যবসায়িক নিয়মে** একটি টেবিল **4NF**-এ থেকেও ২-টেবিলে ভাঙা যায় না (lossy হয়!), কিন্তু **৩টি টেবিলে ভাঙলে Lossless হয়**! এই সূক্ষ্ম স্তরটিই **5NF (PJNF)**।',
        bullets: [
          '**Join Dependency (`⋈(R₁, R₂, …, Rₖ)`)**: একটি রিলেশন `R` যদি তার প্রোজেকশনগুলোর Natural Join-এর সমান হয় (`R = π_R₁(R) ⋈ π_R₂(R) ⋈ … ⋈ π_Rₖ(R)`), তবে `R`-এ একটি Join Dependency বিদ্যমান। লক্ষ্য করো: **MVD হলো `k = 2`-এর বিশেষ Join Dependency!**',
          '**Trivial JD**: যদি কোনো একটি `Rᵢ = R` হয়, তবে JD-টি ট্রাইভিয়াল। একটি JD **Implied by Candidate Keys** হবে যদি প্রতিটি `Rᵢ` কোনো একটি **Candidate Key** ধারণ করে (Fagin’s Theorem)।',
          '**5NF (PJNF) সংজ্ঞা**: রিলেশন `R` হবে **5NF**-এ যদি `R`-এর প্রতিটি **Non-trivial Join Dependency `⋈(R₁, …, Rₖ)`** এর Candidate Key গুলো দ্বারা **implied** হয় (অর্থাৎ প্রতিটি `Rᵢ` একটি Superkey হয়)।',
          '**ক্লাসিক `Supplier–Part–Project` উদাহরণ (`SPP(S, P, J)`)**: নিয়ম — "যদি `S` পার্ট `P` সাপ্লাই করে, `P` প্রজেক্ট `J`-তে ব্যবহৃত হয়, এবং `S` প্রজেক্ট `J`-তে সাপ্লাই করে, তবে `S` অবশ্যই প্রজেক্ট `J`-এর জন্য পার্ট `P` সাপ্লাই করবে!" এখানে কোনো FD বা MVD নেই (তাই **4NF ✓**), কিন্তু `SPP = π_SP(SPP) ⋈ π_PJ(SPP) ⋈ π_SJ(SPP)`! ভাঙলে ৩টি ছোট টেবিল হয় — এটিই **5NF**!',
          '**কেন 5NF ব্যতিক্রমী (Domain-Key / DKNF)**: `DKNF` হলো তাত্ত্বিক সর্বোচ্চ ফর্ম যেখানে সব constraint আসে কেবল Domain ও Key থেকে — কিন্তু এর কোনো সাধারণ অ্যালগরিদম নেই। ব্যবহারিক সিস্টেমে **3NF / BCNF**-ই ৯৫% ক্ষেত্রে যথেষ্ট, বিশেষ ক্ষেত্রে **4NF**; **5NF** কেবল জটিল many-to-many-to-many লজিকে দরকার পড়ে।',
          '**Binary Relationship ট্রিক**: যদি `R` কেবল দুটি অ্যাট্রিবিউট বা simple 1:N / M:N binary relationship নিয়ে গঠিত হয় এবং তা **4NF**-এ থাকে, তবে তা **স্বয়ংক্রিয়ভাবে 5NF**!'
        ]
      },
      {
        heading: 'Denormalization Trade-Offs in Core Banking (OLTP) & OLAP Data Warehouses',
        body: 'তত্ত্বে সর্বোচ্চ Normal Form ভালো হলেও বাস্তব এন্টারপ্রাইজ সিস্টেমে **Join Cost, Latency এবং Reporting Speed**-এর কারণে সচেতনভাবে **Denormalization** করা হয়!',
        bullets: [
          '**Normalization-এর মূল্য (Read Penalty)**: `1NF → 5NF` যত উপরে ওঠা যায়, টেবিল সংখ্যা তত বাড়ে ⇒ একটি ইনভয়েস বা অ্যাকাউন্ট স্টেটমেন্ট দেখাতে ৫–৮টি `JOIN` করতে হয়, যা Read-heavy রিপোর্টে CPU ও I/O বাড়িয়ে দেয়।',
          '**Core Banking OLTP-তে নিয়ম**: অ্যাকাউন্ট ব্যালেন্স, লেজার, ফান্ড ট্রান্সফার (Write-heavy, ACID-critical) **3NF / BCNF**-এ রাখা বাধ্যতামূলক — যাতে এক টাকারও অসামঞ্জস্য বা Modification Anomaly না ঘটে!',
          '**ব্যাংকিং-এ নিয়ন্ত্রিত Denormalization**: (ক) **`Account` টেবিলে `CurrentBalance` সংরক্ষণ** (প্রতিবার মিলিয়ন `Transaction` সারি `SUM()` না করে!); (খ) **Historical Snapshot কলাম** — `OrderLine` বা `Statement` টেবিলে `UnitPriceAtPurchase` / `BranchNameAtTxn` কপি রাখা (কারণ ভবিষ্যতে দাম বা শাখার নাম বদলালেও পুরোনো রসিদ বদলাবে না!); (গ) **Summary/Rollup Tables** (দৈনিক শাখা লেনদেন সারসংক্ষেপ)।',
          '**OLAP / Data Warehouse (Star vs Snowflake Schema)**: বিশ্লেষণী (Read-heavy) সিস্টেমে **Star Schema** ইচ্ছাকৃতভাবে **Denormalized (2NF)** Dimension টেবিল ব্যবহার করে যাতে মাত্র ১টি Join-এ দ্রুত Aggregation হয়; অন্যদিকে **Snowflake Schema** Dimension গুলোকে **3NF**-এ নরম্যালাইজ করে স্পেস বাঁচায় কিন্তু Join বাড়ায়।',
          '**Materialized Views**: টেবিলকে 3NF/BCNF-এ নিরাপদ রেখে Read-স্পিড পাওয়ার আধুনিক কৌশল হলো **Materialized View** (DBMS নিজেই প্রি-জয়েনড ফলাফল সংরক্ষণ ও রিফ্রেশ করে)।',
          '**Denormalization-এর ঝুঁকি**: প্রতিবার ডেটা আপডেট করার সময় কপি-করা কলামগুলো সিঙ্ক রাখার দায়িত্ব অ্যাপ্লিকেশন/ট্রিগারের ওপর পড়ে — ফলে **Write Performance কমে** এবং সামান্য ভুলে **Data Inconsistency** ঘটে!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 6.1: Complete Normalization Ladder (1NF → 5NF) Comparison Matrix',
        headers: ['Normal Form', 'Eliminates', 'Formal Rule (Non-Trivial)', 'Lossless Decomp?', 'Dep-Pres Guaranteed?', 'Typical Use'],
        rows: [
          ['1NF', 'Repeating groups / arrays', 'Every cell holds atomic value', 'Yes', 'Yes', 'Minimum relational entry'],
          ['2NF', 'Partial FDs', '1NF + no non-prime ← proper subset of CK', 'Yes', 'Yes', 'OLAP Star dimensions'],
          ['3NF', 'Transitive FDs', 'X → A: X is SK OR A is Prime', 'Always ✓', 'Always ✓', 'Core OLTP / Banking sweet spot'],
          ['BCNF (3.5NF)', 'All FD redundancy', 'X → A: X MUST be Superkey', 'Always ✓', 'NOT guaranteed ✗', 'Strict integrity, low join check'],
          ['4NF', 'Independent MVDs', 'X ↠ Y: X MUST be Superkey', 'Always ✓', 'N/A (MVD focus)', 'Multi-valued independent sets'],
          ['5NF (PJNF)', 'Non-trivial Join Deps', 'Every JD implied by candidate keys', 'Always ✓', 'N/A (JD focus)', '3-way cyclic M:N:P rules'],
          ['DKNF', 'All general anomalies', 'Every constraint from domain & key', 'Theoretical', 'Theoretical', 'Academic ideal (no general algo)'],
          ['Unnormalized', 'Nothing removed', 'Nested tables & duplicate groups', 'N/A', 'N/A', 'Raw flat logs / Excel dumps']
        ]
      },
      {
        title: 'Table 6.2: Quick Shortcut Rules — "Automatically in NF?"',
        headers: ['Schema Condition', 'Guaranteed Highest NF', 'Why It Holds', 'Watch Out For'],
        rows: [
          ['All attributes atomic, composite CK', 'At least 1NF', 'No nested/repeating groups', 'Check partial FDs for 2NF'],
          ['Every CK is a single attribute (1 col)', 'At least 2NF', 'No proper non-empty subset of CK', 'Check transitive FDs for 3NF'],
          ['No Non-Prime attributes (All Prime)', 'At least 3NF', 'Every RHS A is already Prime', 'Still check BCNF for non-SK LHS!'],
          ['No overlapping CKs + already 3NF', 'Automatically BCNF', 'No non-SK→Prime breach possible', 'Only when CKs share no attrs!'],
          ['Exactly 2 attributes R(A, B)', 'Always BCNF (≥ 5NF!)', 'Only non-trivial FD has 1-col SK', 'No MVD/JD possible with 2 cols'],
          ['BCNF with 0 independent multi-facts', 'At least 4NF', 'Only trivial MVDs remain', 'Check cyclic 3-way JD for 5NF'],
          ['BCNF + every CK is single attribute', 'Automatically 4NF', 'Fagin: simple key rules out MVD', 'Rarely fails unless 3-way JD'],
          ['All-key relation R(A, B, C), 0 FDs', 'BCNF (check 4NF/5NF)', 'No non-trivial FDs exist at all!', 'Classic trap for MVD (Skill/Hobby)!']
        ]
      },
      {
        title: 'Table 6.3: OLTP (Normalized) vs OLAP / Denormalized Core Banking Patterns',
        headers: ['Dimension', 'Normalized (3NF / BCNF)', 'Denormalized (Star / Snapshot)', 'Banking / Enterprise Example'],
        rows: [
          ['Primary Workload', 'OLTP (Frequent INSERT/UPDATE)', 'OLAP (Heavy SELECT/GROUP BY)', 'Ledger txns vs BI Dashboard'],
          ['Data Redundancy', 'Minimized / Eliminated', 'Intentionally duplicated', 'BranchName copied in Statement'],
          ['Join Count (Read)', 'High (3–8+ joins)', 'Low (0–2 joins)', 'Account detail vs Star Fact+Dim'],
          ['Write Performance', 'Fast (updates 1 row)', 'Slower (syncs redundant copies)', 'High-TPS ATM switch vs rollup'],
          ['Update Anomalies', 'Prevented structurally', 'Managed via triggers/batch ETL', 'Nightly DW refresh job'],
          ['Storage Footprint', 'Compact', 'Larger (repeated text cols)', 'Normalized master vs wide fact'],
          ['Historical Accuracy', 'Needs temporal table', 'Naturally preserved snapshot', 'UnitPriceAtSale on invoice line'],
          ['Schema Pattern', 'Snowflake / ER-normalized', 'Star Schema / Materialized View', 'Daily Branch Summary table']
        ]
      }
    ],
    formulas: [
      { name: '2NF Formal Condition', eq: '∀X → A (non-prime A):  X ⊄ CK  (no proper subset)', note: 'Single-attr CK ⇒ automatically 2NF' },
      { name: '3NF Formal Condition', eq: '∀ non-trivial X → A:  X is SK   ∨   A is Prime', note: 'Allows non-SK → Prime (reason for 3NF≠BCNF)' },
      { name: 'BCNF Formal Condition', eq: '∀ non-trivial X → A:  X is Superkey', note: 'No exceptions; stricter than 3NF' },
      { name: '4NF Formal Condition', eq: '∀ non-trivial X ↠ Y:  X is Superkey', note: 'Eliminates Cartesian m×n duplication' },
      { name: '5NF (PJNF) Formal Condition', eq: '∀ non-trivial ⋈(R₁,…,R_k):  implied by CKs', note: 'Handles cyclic 3-way+ constraints' },
      { name: 'Normal Form Inclusion Chain', eq: '5NF ⊆ 4NF ⊆ BCNF ⊆ 3NF ⊆ 2NF ⊆ 1NF', note: 'Every BCNF is 3NF; converse false' },
      { name: 'MVD Complementation Rule', eq: 'X ↠ Y  in R(X,Y,Z)   ⇔   X ↠ Z', note: 'Where Z = R − (X ∪ Y)' },
      { name: 'FD-to-MVD Implication', eq: 'X → Y   ⇒   X ↠ Y   (converse is FALSE)', note: 'Every functional dependency is an MVD' },
      { name: 'MVD Row Reduction Gain', eq: 'Rows: m × n  (BCNF trap)   →   m + n  (4NF split)', note: 'Independent multi-valued attributes' },
      { name: '3NF Synthesis Key Guarantee', eq: 'If ∀i, CK ⊈ R_i  ⇒  add extra R_key = CK', note: 'Guarantees Lossless-Join + Dep-Pres' }
    ],
    workedExamples: [
      {
        title: 'Example 6.1: Finding the Highest Normal Form of a Relation (Step-by-Step)',
        problem: 'Find the Candidate Key(s), Prime/Non-Prime attributes, and the **Highest Normal Form** for each relation:\n(a) `R₁(A, B, C, D, E)` with `F₁ = { AB → C, B → D, C → E }`\n(b) `R₂(A, B, C, D)` with `F₂ = { A → B, B → C, C → D }`\n(c) `R₃(A, B, C, D)` with `F₃ = { A → B, BC → D, D → A }`',
        steps: `Part (a) — \`R₁(ABCDE)\`, \`F₁ = { AB → C, B → D, C → E }\`:
• L-Only = \`{A, B}\`; \`(AB)⁺ = {A,B,C,D,E}\` ⇒ CK = \`{ AB }\`, Prime = \`{A, B}\`, Non-Prime = \`{C, D, E}\`.
• Check 2NF: \`B → D\` has \`B ⊂ AB\` (proper subset of CK) and \`D\` is **Non-Prime** ⇒ **Partial FD!**
• Highest NF (a): ==**1NF**==

Part (b) — \`R₂(ABCD)\`, \`F₂ = { A → B, B → C, C → D }\`:
• L-Only = \`{A}\`; \`A⁺ = {A,B,C,D}\` ⇒ CK = \`{ A }\`, Prime = \`{A}\`, Non-Prime = \`{B, C, D}\`.
• Check 2NF: Single-attribute CK ⇒ **2NF ✓**.
• Check 3NF: \`B → C\` — \`B\` is NOT a superkey AND \`C\` is Non-Prime ⇒ **Transitive FD!**
• Highest NF (b): ==**2NF**==

Part (c) — \`R₃(ABCD)\`, \`F₃ = { A → B, BC → D, D → A }\`:
• L-Only = \`{C}\`, R-Only = \`∅\`, M = \`{A, B, D}\`.
• \`(CA)⁺ = {C,A,B,D}\` ✓, \`(CB)⁺ = {C,B,D,A}\` ✓, \`(CD)⁺ = {C,D,A,B}\` ✓
• CKs = \`{ AC, BC, CD }\` ⇒ **Prime = \`{ A, B, C, D }\` (Non-Prime = \`∅\`!)**
• Check 3NF: Every RHS attribute is **Prime** ⇒ **3NF ✓**!
• Check BCNF: In \`A → B\`, \`A⁺ = {A, B} ≠ R\` ⇒ \`A\` is NOT a superkey! (Also \`D → A\` fails!) ⇒ **BCNF ✗**!
• Highest NF (c): ==**3NF**==`,
        shortcut: 'সবসময় `CK → Prime/Non-Prime → 2NF (Partial?) → 3NF (non-SK → non-Prime?) → BCNF (non-SK?)` এই ক্রমে পরীক্ষা করলে ১টিও ভুল হবে না!'
      },
      {
        title: 'Example 6.2: Bernstein’s 3NF Synthesis Algorithm (Lossless + Dep-Pres)',
        problem: 'Apply the **3NF Synthesis Algorithm** to decompose `R(A, B, C, D, E, F)` with `F = { A → BC, B → D, D → E, E → B, C → F }` into 3NF. Verify Lossless-Join and Dependency Preservation.',
        diagram: 'fig-db-norm-ladder',
        steps: `Given: \`R(ABCDEF)\`, \`F = { A → BC, B → D, D → E, E → B, C → F }\`

Step 1 (Find Candidate Keys & Minimal Cover \`F_c\`):
• L-Only = \`{A}\`, \`A⁺ = {A,B,C,D,E,F}\` ⇒ Unique CK = **\`{ A }\`**!
• Singleton RHS: \`{ A → B, A → C, B → D, D → E, E → B, C → F }\`
• Extraneous LHS: none (all LHS are single attributes).
• Redundant FDs:
  – Drop \`A → B\`: \`A⁺ = {A, C, F}\` (no B) → keep.
  – Drop \`B → D\`: \`B⁺ = {B}\` → keep.
  – Drop \`D → E\`: \`D⁺ = {D}\` → keep.
  – Drop \`E → B\`: \`E⁺ = {E}\` → keep.
  – Drop \`C → F\`: \`C⁺ = {C}\` → keep.
  – Drop \`A → C\`: \`A⁺ = {A,B,D,E}\` → keep.
  So \`F_c = { A → B, A → C, B → D, D → E, E → B, C → F }\`.

Step 2 (Group by Same LHS to Form Relations):
• LHS \`A\`: \`R₁(A, B, C)\`  [CK: \`A\`]
• LHS \`B\`: \`R₂(B, D)\`     [CK: \`B\`]
• LHS \`D\`: \`R₃(D, E)\`     [CK: \`D\`]
• LHS \`E\`: \`R₄(E, B)\`     [CK: \`E\`]
• LHS \`C\`: \`R₅(C, F)\`     [CK: \`C\`]

Step 3 (Check Candidate Key Coverage):
Does ANY relation contain original CK \`{ A }\`? YES — \`R₁(A, B, C)\` contains \`A\`! (No extra \`R_key\` needed!)

Step 4 (Drop Any Redundant Subset Relation):
None of \`R₁..R₅\` is a subset of another.
(Note: \`R₂, R₃, R₄\` form a clean cycle of 2-attribute tables — each is in BCNF too!)

Verification:
• **Every \`Rᵢ\` in 3NF?**: In fact, all 5 tables are even in **BCNF**! ✓
• **Dependency Preserving?**: Every FD of \`F_c\` lies directly inside its own \`Rᵢ\` ✓
• **Lossless-Join?**: \`R₁\` contains global CK \`A\`, and joining sequentially via \`B\`, \`D\`, \`E\`, \`C\` expands \`R₁\` to all \`ABCDEF\` ✓

Answer: ==\`R₁(A,B,C), R₂(B,D), R₃(D,E), R₄(E,B), R₅(C,F)\`==`,
        shortcut: '3NF Synthesis-এ কখনোই Step 3 (কোনো সাব-টেবিলে মূল Candidate Key আছে কি না) ভুলবে না — Key না থাকলে Lossless-Join ভেঙ্গে যেতে পারে!'
      },
      {
        title: 'Example 6.3: Classic BCNF Decomposition Losing Dependency Preservation',
        problem: 'Consider `Teach(Student, Course, Instructor)` (`S, C, I`) with `F = { SC → I, I → C }`. (a) Find Candidate Keys and show why it is in 3NF but NOT BCNF. (b) Decompose into BCNF and prove that `SC → I` is lost (not dependency preserving).',
        steps: `Given: \`Teach(S, C, I)\`, \`F = { SC → I, I → C }\`

Part (a) — Keys & Normal Form:
• L-Only = \`{ S }\` (S never on RHS), R-Only = \`∅\`, M = \`{ C, I }\`.
• \`(SC)⁺ = { S, C, I }\` ✓ (**CK #1: \`SC\`**)
• \`(SI)⁺ = { S, I, C }\` ✓ (**CK #2: \`SI\`**)
• Prime Attributes = \`{ S, C, I }\` (Non-Prime = \`∅\`)!
• **3NF Check**: For \`SC → I\`, \`SC\` is SK. For \`I → C\`, \`C\` is **Prime** ⇒ ==**3NF ✓**==
• **BCNF Check**: For \`I → C\`, \`I⁺ = { I, C } ≠ { S, C, I }\` ⇒ \`I\` is NOT a superkey ⇒ ==**BCNF ✗**==

Part (b) — BCNF Decomposition (Split on violating FD \`I → C\`):
• \`R₁ = (I ∪ C) = (I, C)\`  [FD: \`I → C\`, CK: \`I\` → BCNF ✓]
• \`R₂ = (SCI − C) = (S, I)\`  [No non-trivial FD → BCNF ✓]
• **Lossless Check**: \`R₁ ∩ R₂ = { I }\`, and \`I → C\` makes \`I\` a superkey of \`R₁\` ⇒ ==**Lossless-Join ✓**==

Part (c) — Dependency Preservation Check for \`SC → I\`:
• Projected FDs: \`F₁ = { I → C }\`, \`F₂ = ∅\`.
• Union \`F₁ ∪ F₂ = { I → C }\`.
• Compute \`(SC)⁺\` under \`F₁ ∪ F₂\`: \`(SC)⁺ = { S, C }\` (does NOT contain \`I\`!)
⇒ **\`SC → I\` is LOST!** (Cannot enforce "one instructor per student-course" without joining \`R₁ ⋈ R₂\`!)

Answer: ==BCNF = \`R₁(I, C), R₂(S, I)\` (Lossless ✓, Dep-Pres ✗ — \`SC → I\` lost)==`,
        shortcut: 'যেই মুহূর্তে দেখবে `AB → C` এবং `C → B`, চোখ বন্ধ করে মনে রেখো: **এটি 3NF (হ্যাঁ), BCNF (না), আর BCNF-এ ভাঙলে `AB → C` হারিয়ে যায়!**'
      },
      {
        title: 'Example 6.4: 4NF Decomposition Eliminating Cartesian Redundancy',
        problem: 'Table `Officer(EmpID, Language, Skill)` records independent languages spoken and technical skills of bank officers. An officer speaks 3 languages (`Bangla, English, Arabic`) and has 4 skills (`SQL, Python, Audit, Swift`). (a) Explain why `Officer` is already in BCNF. (b) Show the 4NF violation and decompose it. (c) Calculate row savings for 100 such officers.',
        steps: `Part (a) — Why BCNF Already Holds:
Languages and Skills are independent multi-valued facts — knowing \`EmpID\` does NOT uniquely determine a single Language or Skill.
So there are **NO non-trivial FDs** in \`Officer\`.
The only Candidate Key is the all-attribute key **\`{ EmpID, Language, Skill }\`**.
Hence, **BCNF is vacuously satisfied (BCNF ✓)**!

Part (b) — 4NF Violation & Decomposition:
Non-trivial MVDs exist:
• \`EmpID ↠ Language\`  (and \`EmpID ↠ Skill\` by complementation)
Check 4NF: \`EmpID\` is NOT a superkey of \`Officer\` ⇒ ==**4NF Violation!**==
Split into two 4NF tables:
• \`OfficerLang(EmpID, Language)\`  [All-key, trivial MVD only → **4NF ✓**]
• \`OfficerSkill(EmpID, Skill)\`    [All-key, trivial MVD only → **4NF ✓**]
(Always Lossless-Join because \`EmpID ↠ Language\`!)

Part (c) — Storage / Row Count Comparison:
• In \`Officer\` (un-split): per officer = \`3 × 4 = 12\` rows ⇒ 100 officers = ==**1,200 rows**==
• In 4NF (\`OfficerLang + OfficerSkill\`): per officer = \`3 + 4 = 7\` rows ⇒ 100 officers = ==**700 rows**== (\`300\` + \`400\`)
• Rows saved = \`1,200 − 700\` = ==**500 rows (41.7% reduction!)**==

Answer: ==Split into \`OfficerLang\` & \`OfficerSkill\`; 1,200 → 700 rows saved 500 rows==`,
        shortcut: 'যদি দেখো একটি টেবিলে `m`টি স্বাধীন X-মান এবং `n`টি স্বাধীন Y-মান `m × n` সারি বানাচ্ছে, তবে তা **BCNF হলেও 4NF নয়** — ভাঙলে সারি হবে `m + n`!'
      },
      {
        title: 'Example 6.5: 5NF (PJNF) Cyclic Constraint (`Supplier–Part–Project`)',
        problem: 'Consider `SPP(S, P, J)` with tuples `(S1, P1, J1)`, `(S1, P2, J1)`, `(S2, P1, J1)`, `(S1, P1, J2)`. Suppose the business rule is the cyclic constraint: "if S supplies P, P is used by J, and S supplies J, then S supplies P to J." Show that a 2-way decomposition `(S, P)` & `(P, J)` is **Lossy**, whereas the 3-way decomposition `(S, P)`, `(P, J)`, `(S, J)` is **Lossless (5NF)**.',
        steps: `Given tuples in \`SPP\`:
\`t₁ = (S1, P1, J1)\`, \`t₂ = (S1, P2, J1)\`, \`t₃ = (S2, P1, J1)\`, \`t₄ = (S1, P1, J2)\`

Step 1 (Projections):
• \`π_SP(SPP) = { (S1, P1), (S1, P2), (S2, P1) }\`
• \`π_PJ(SPP) = { (P1, J1), (P2, J1), (P1, J2) }\`
• \`π_SJ(SPP) = { (S1, J1), (S2, J1), (S1, J2) }\`

Step 2 (2-Way Join \`π_SP ⋈ π_PJ\` — Lossy Check!):
Match \`(S2, P1)\` in \`SP\` with \`(P1, J2)\` in \`PJ\` ⇒ produces **\`(S2, P1, J2)\`**!
Check: is \`(S2, P1, J2)\` in original \`SPP\`? **NO!** (Spurious tuple!)
Match \`(S1, P2)\` with none extra → total 5 rows vs 4 original ⇒ ==**2-Way Split is LOSSY!**==
(And same check shows \`SP ⋈ SJ\` generates \`(S1, P2, J2)\` — also Lossy!)

Step 3 (3-Way Join \`(π_SP ⋈ π_PJ) ⋈ π_SJ\` — 5NF Check!):
Filter the 5 tuples from Step 2 against \`π_SJ = { (S1,J1), (S2,J1), (S1,J2) }\`:
• Check spurious \`(S2, P1, J2)\`: is \`(S2, J2) ∈ π_SJ\`? **NO → eliminated!**
• Remaining tuples = \`{ (S1,P1,J1), (S1,P2,J1), (S2,P1,J1), (S1,P1,J2) }\` = **exact original \`SPP\`!**

Answer: ==2-way is Lossy (spurious \`(S2, P1, J2)\`), 3-way \`SP, PJ, SJ\` is Lossless (5NF)!==`,
        shortcut: 'যেমন 2-টেবিলে স্পিউরিয়াস টুপল এড়াতে পারেনি কিন্তু **৩টি টেবিল জোড়া দিলে ঠিক আসল টেবিল ফিরে আসে**, সেটিই ক্লাসিক **5NF / Join Dependency**!'
      }
    ],
    setterTraps: [
      'Prime-RHS Partial FD ফাঁদ: অনেকেই ভাবে "Composite Key-এর একটি অংশ দিয়ে অন্য অ্যাট্রিবিউট নির্ণীত হলেই 2NF ভঙ্গ!" — ভুল! যদি ডানপক্ষের (RHS) অ্যাট্রিবিউটটি **Prime Attribute** (যেকোনো Candidate Key-এর অংশ) হয়, তবে সেটি 2NF ভঙ্গ করে না!',
      'All-Key Table = BCNF ≠ 4NF ফাঁদ: `Emp(ID, Skill, Hobby)`-তে কোনো FD নেই বলে সবাই ভাবে এটি "সর্বোচ্চ নরমাল ফর্মে" আছে — আসলে এটি BCNF হলেও **4NF নয়**, কারণ `ID ↠ Skill` ও `ID ↠ Hobby` MVD লুকিয়ে আছে!',
      '3NF vs BCNF Dependency Preservation ফাঁদ: "BCNF সবসময় 3NF-এর চেয়ে ভালো, কারণ এটা Lossless ও Dependency Preserving" — ভুল! **3NF** উভয়ই নিশ্চিত করে; **BCNF** কেবল Lossless নিশ্চিত করে (Dependency হারাতে পারে!)।',
      '2-Attribute Table ফাঁদ: যেকোনো ২-অ্যাট্রিবিউট টেবিল `R(A, B)`-তে যেকোনো FD থাকুক বা না থাকুক, সেটি **সর্বদা BCNF (এমনকি 4NF ও 5NF!)**। পরীক্ষায় সময় নষ্ট না করে সরাসরি BCNF দাগাবে!',
      '3NF Synthesis Missing-Key ফাঁদ: Minimal Cover-এর প্রতিটি গ্রুপ থেকে টেবিল বানালেই 3NF Synthesis শেষ হয় না! যদি কোনো টেবিলেই মূল Candidate Key না থাকে, তবে অতিরিক্ত `R_key(CK)` টেবিল যোগ না করলে ডিকম্পোজিশন **Lossy** হয়ে যাবে!',
      'Over-Normalization = Always Faster ফাঁদ: "5NF-এ নিলে ডেটাবেস কোয়েরি সবসময় সবচেয়ে দ্রুত হয়" — ভুল! উচ্চ Normal Form Redundancy কমিয়ে **Write নিরাপদ** করে, কিন্তু **Read/Reporting** কোয়েরিতে বহু `JOIN` যোগ করে ধীর করে দেয়!'
    ],
    uncommonFramework: 'পরীক্ষায় যেকোনো আনকমন Normalization বা Schema Design প্রশ্নে ৫-ধাপে নিশ্চিত উত্তর দাও:\n১) **CK ও Prime বের করো** (L/M/R পদ্ধতি); Non-Prime আলাদা করে লেখো।\n২) **Highest NF টেস্ট**: 2NF (কোনো non-prime ← proper subset of CK?) → 3NF (কোনো non-SK → non-prime?) → BCNF (কোনো non-SK LHS?) → যদি প্রশ্ন MVD বা স্বাধীন multi-valued কলাম বলে তবে 4NF! → যদি ৩-মুখী চক্রাকার নিয়ম বলে তবে 5NF!\n৩) যদি প্রশ্ন **"Lossless + Dep-Pres"** চায় → সর্বদা **3NF Synthesis (Minimal Cover → Group → Add CK table if missing → Drop subsets)** ব্যবহার করো!\n৪) যদি প্রশ্ন **"BCNF Decomposition"** চায় → Violating FD `X → Y`-এ ভাঙো `XY` ও `R − Y`; এবং শেষে স্পষ্ট লিখে দাও কোন FD টি (যদি থাকে) হারিয়েছে!\n৫) কোর ব্যাংকিং/OLAP ট্রেড-অফ প্রশ্নে OLTP (3NF/BCNF, integrity) বনাম OLAP (Star Schema/denormalized snapshot, fast aggregation) ও Materialized View উল্লেখ করো।',
    mcqs: [
      {
        q: 'Which Normal Form ALWAYS guarantees BOTH Lossless-Join AND Dependency-Preserving decomposition?',
        options: ['2NF', '3NF', 'BCNF', '4NF'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==3NF==** (Bernstein’s Synthesis Algorithm-এর মাধ্যমে) সর্বদা Lossless-Join এবং Dependency Preservation দুটোই নিশ্চিত করে। BCNF সর্বদা Lossless হলেও Dependency হারাতে পারে!'
      },
      {
        q: 'Every relation schema with EXACTLY two attributes R(A, B) is ALWAYS in:',
        options: ['Only 1NF', 'Only 2NF', 'Only 3NF, not BCNF', 'BCNF'],
        ans: 3,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '২টি অ্যাট্রিবিউটে সম্ভাব্য Non-trivial FD কেবল `A → B` বা `B → A` (বা দুটোই, বা কোনোটিই না) — সব ক্ষেত্রেই LHS একটি Superkey! তাই তা **==সর্বদা BCNF==**।'
      },
      {
        q: 'Given R(A, B, C) with F = { AB → C, C → B }. What is the highest normal form of R?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'CKs = `{AB, AC}` ⇒ সবাই Prime (`Non-Prime = ∅`) ⇒ **3NF ✓**! কিন্তু `C → B`-এ `C` Superkey নয় ⇒ **BCNF ✗**। সঠিক উত্তর: ==3NF=='
      },
      {
        q: 'A relation is in 3NF and has NO overlapping candidate keys. It is GUARANTEED to be in:',
        options: ['2NF only', 'BCNF', '4NF', '5NF'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '3NF কিন্তু BCNF নয় — এর একমাত্র কারণ হলো কোনো Non-SK → Prime FD, যা কেবল Overlapping Candidate Keys থাকলেই সম্ভব! তাই overlapping না থাকলে তা **==নিশ্চিতভাবে BCNF==**।'
      },
      {
        q: 'In R(A, B, C, D) with CK = { AB } and FD B → C (where C is non-prime), which normal form is violated FIRST?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`B` হলো Candidate Key `AB`-এর একটি প্রকৃত উপসেট, এবং `C` হলো Non-Prime ⇒ এটি একটি **Partial FD**! তাই প্রথমেই **==2NF==** ভঙ্গ হয়েছে।'
      },
      {
        q: 'Which of the following is automatically in 2NF regardless of its functional dependencies?',
        options: ['Any table with 4 columns', 'Any table where every candidate key is a single attribute', 'Any table with composite primary key', 'Any table with foreign keys'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'একক-অ্যাট্রিবিউট Candidate Key-এর কোনো অ-শূন্য প্রকৃত উপসেট (proper non-empty subset) নেই বলে Partial FD সম্ভব নয়! তাই **==every CK is a single attribute==** হলেই স্বয়ংক্রিয়ভাবে 2NF।'
      },
      {
        q: 'Employee(EmpID, Phone, Email) stores 2 independent phone numbers and 3 independent email addresses per employee using 6 rows. What normal form is violated?',
        options: ['2NF', '3NF', 'BCNF', '4NF'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'কোনো Non-trivial FD নেই (All-key ⇒ BCNF ✓), কিন্তু দুটি স্বাধীন multivalued অ্যাট্রিবিউট (`EmpID ↠ Phone`, `EmpID ↠ Email`) `2 × 3 = 6` কার্টেসিয়ান সারি তৈরি করছে ⇒ **==4NF==** লঙ্ঘিত!'
      },
      {
        q: 'If X → Y holds in relation R, which statement about Multivalued Dependency (MVD) is TRUE?',
        options: ['X ↠ Y always holds', 'X ↠ Y never holds', 'Y ↠ X always holds', 'Only if R is in 4NF'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'প্রতিটি Functional Dependency একটি বিশেষ Multivalued Dependency! অর্থাৎ `X → Y ⇒` **==`X ↠ Y always holds`==** (বিপরীতটি সত্য নয়!)।'
      },
      {
        q: '5NF (Project-Join Normal Form / PJNF) specifically eliminates anomalies caused by:',
        options: ['Partial dependencies', 'Transitive dependencies', 'Non-trivial Join Dependencies not implied by CKs', 'Null foreign keys'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '**==5NF (PJNF)==** দূর করে এমন Non-trivial Join Dependency যা Candidate Keys দ্বারা implied নয় (যেমন ৩-মুখী `Supplier–Part–Project` চক্রাকার সম্পর্ক)।'
      },
      {
        q: 'In the 3NF Synthesis Algorithm, why do we add an extra relation containing a Candidate Key if none of the synthesized tables already contains one?',
        options: ['To improve SELECT speed', 'To guarantee Lossless-Join property', 'To satisfy 1NF atomicity', 'To convert 3NF to 4NF'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Minimal Cover গ্রুপ করে টেবিল বানালে Dependency Preservation নিশ্চিত হয়; কিন্তু **==Lossless-Join==** নিশ্চিত করতে অন্তত একটি টেবিলে মূল Candidate Key থাকা বাধ্যতামূলক!'
      },
      {
        q: 'Consider R(A, B, C, D) with F = { A → B, B → C, C → D }. What is its highest normal form?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'CK = `{A}` (একক অ্যাট্রিবিউট ⇒ 2NF ✓)। কিন্তু `B → C` ও `C → D`-এ `B, C` সুপারকি নয় এবং `C, D` Non-Prime ⇒ Transitive FD ⇒ 3NF ✗! সর্বোচ্চ NF = ==2NF=='
      },
      {
        q: 'What is the main difference between Star Schema and Snowflake Schema in OLAP data warehouses?',
        options: ['Star normalizes dimensions to 3NF; Snowflake denormalizes', 'Star keeps denormalized dimensions for fewer joins; Snowflake normalizes dimensions', 'Star cannot hold foreign keys', 'Snowflake does not use a fact table'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==Star Schema==** Dimension টেবিলগুলো Denormalized রাখে যাতে কম Join-এ দ্রুত বিশ্লেষণ হয়; **Snowflake Schema** Dimension গুলোকে 3NF-এ ভেঙে স্পেস বাঁচায় কিন্তু Join বাড়ায়।'
      },
      {
        q: 'Which statement about BCNF decomposition of a relation R is ALWAYS true?',
        options: ['It is lossless and dependency preserving', 'It is lossless, but may NOT be dependency preserving', 'It is dependency preserving, but may be lossy', 'It always removes MVDs'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'BCNF Decomposition `X → Y`-এ `XY` ও `R − Y` বানায় যেখানে `(XY) ∩ (R−Y) = X → Y` ⇒ **সর্বদা Lossless**, তবে **Dependency Preservation নাও থাকতে পারে**! সঠিক উত্তর: ==It is lossless, but may NOT be dependency preserving=='
      },
      {
        q: 'For an officer having 4 languages and 5 projects (independent), splitting from 1 un-split BCNF table into two 4NF tables changes rows per officer from:',
        options: ['9 to 20', '20 to 9', '16 to 9', '20 to 4'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'একত্রে রাখলে `m × n = 4 × 5 = 20` সারি; 4NF-এ ভাঙলে `m + n = 4 + 5 = 9` সারি! সঠিক উত্তর: ==20 to 9=='
      },
      {
        q: 'Which of the following is the TRUE inclusion hierarchy of normal forms?',
        options: ['1NF ⊆ 2NF ⊆ 3NF ⊆ BCNF ⊆ 4NF ⊆ 5NF', '5NF ⊆ 4NF ⊆ BCNF ⊆ 3NF ⊆ 2NF ⊆ 1NF', '3NF ⊆ BCNF ⊆ 2NF ⊆ 1NF', 'BCNF ⊆ 4NF ⊆ 3NF'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'প্রতিটি উচ্চতর নরমাল ফর্ম তার নিচের সবগুলোর শর্ত পূরণ করে — তাই সেট-অন্তর্ভুক্তি হিসেবে **==5NF ⊆ 4NF ⊆ BCNF ⊆ 3NF ⊆ 2NF ⊆ 1NF==** (প্রতিটি BCNF টেবিল অবশ্যই 3NF!)।'
      },
      {
        q: 'Storing `UnitPriceAtPurchase` inside an `OrderItem` table alongside a FK to `Product(UnitPrice)` is an example of:',
        options: ['A 1NF violation error', 'Intentional controlled denormalization for historical snapshot accuracy', 'A 5NF cyclic join dependency', 'A dangling pointer'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'পণ্যের দাম ভবিষ্যতে বদলালেও পুরোনো ইনভয়েস/রসিদের দাম অপরিবর্তিত রাখতে `UnitPriceAtPurchase` কপি রাখা একটি **==intentional controlled denormalization==**!'
      },
      {
        q: 'In R(A, B, C, D) with F = { A → B, B → C, C → A }, Candidate Keys are {AD, BD, CD}. What is its highest normal form?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'CKs = `{AD, BD, CD}` ⇒ Prime = `{A, B, C, D}` (Non-Prime = `∅`) ⇒ **3NF ✓**! কিন্তু `A → B`-এ `A` সুপারকি নয় (কারণ `D` নেই!) ⇒ **BCNF ✗**। সর্বোচ্চ NF = ==3NF=='
      },
      {
        q: 'Which constraint characterizes a Trivial MVD `X ↠ Y` in relation R?',
        options: ['X ∩ Y = ∅', 'Y ⊆ X  or  X ∪ Y = R', 'X is always a composite key', 'R has only 1 row'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'MVD `X ↠ Y` ট্রাইভিয়াল হবে যদি **`Y ⊆ X` অথবা `X ∪ Y = R`** হয় (কারণ তখন অন্য কোনো স্বাধীন তৃতীয় সেট `Z = R − XY` থাকে না!)। সঠিক উত্তর: ==Y ⊆ X or X ∪ Y = R=='
      },
      {
        q: 'When normalizing a table strictly for **Core Banking Ledger Transactions** (high-concurrency balance transfers), DBAs strongly prefer:',
        options: ['Unnormalized single flat table', '3NF / BCNF for ACID integrity', 'Star Schema with duplicated customer info', 'CSV text files'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'কোর ব্যাংকিং OLTP লেনদেনে Modification Anomaly সম্পূর্ণ রোধ ও ACID ইনটিগ্রিটি বজায় রাখতে **==3NF / BCNF==** অপরিহার্য।'
      },
      {
        q: 'Which normal form allows a non-trivial FD `X → A` where X is NOT a superkey, provided A is a prime attribute?',
        options: ['Only BCNF', '3NF (not BCNF)', '4NF', '5NF'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '**==3NF==** `X → A`-কে অনুমতি দেয় যখন `A` Prime হয় (এমনকি `X` সুপারকি না হলেও), কিন্তু BCNF-এ এই ছাড়টি সম্পূর্ণ নিষিদ্ধ!'
      }
    ],
    written: [
      {
        q: 'Define 1NF, 2NF, 3NF, and BCNF formally. Given R(A, B, C, D, E) with F = { AB → C, C → D, D → B, D → E }: (a) Find all Candidate Keys, (b) identify the highest normal form, and (c) decompose R into BCNF.',
        marks: 15,
        diagram: 'fig-db-norm-ladder',
        framework: '১) ৪টি NF-এর ফরমাল সংজ্ঞা → ২) L/M/R দিয়ে সব CK → ৩) প্রতিটি FD-তে 2NF/3NF/BCNF যাচাই → ৪) Violating FD ধরে BCNF ডিকম্পোজিশন ও Lossless/Dep-Pres নোট',
        modelAnswer: `Step 1 (Formal Definitions):
• **1NF**: সব অ্যাট্রিবিউট Atomic / Single-valued।
• **2NF**: 1NF + কোনো Non-Prime অ্যাট্রিবিউট CK-এর প্রকৃত উপসেটের ওপর নির্ভর করবে না।
• **3NF**: প্রতিটি non-trivial \`X → A\`-তে \`X\` Superkey **অথবা** \`A\` Prime।
• **BCNF**: প্রতিটি non-trivial \`X → A\`-তে \`X\` **অবশ্যই Superkey**।

Step 2 (Find Candidate Keys for \`R(ABCDE)\`):
• L-Only = \`{ A }\`, R-Only = \`{ E }\`, M = \`{ B, C, D }\`।
• \`(AB)⁺ = { A,B,C,D,E }\` ✓ (**CK #1: \`AB\`**)
• \`(AC)⁺ = { A,C,D,B,E }\` ✓ (**CK #2: \`AC\`**)
• \`(AD)⁺ = { A,D,B,E,C }\` ✓ (**CK #3: \`AD\`**)
• Prime = \`{ A, B, C, D }\`, **Non-Prime = \`{ E }\`**।

Step 3 (Highest Normal Form):
• **2NF**: \`D → E\`-এ \`D\` হলো Candidate Key \`AD\`-এর প্রকৃত উপসেট (**\`D ⊂ AD\`**) এবং \`E\` হলো **Non-Prime** ⇒ **Partial FD!** (এমনকি \`C → D → E\` থেকে \`C → E\` ও \`C ⊂ AC\`!) ⇒ **2NF ✗!**
• **Highest NF** = ==**1NF**==

Step 4 (BCNF Decomposition):
১. Violating FD \`D → BE\` (\`D⁺ = {D, B, E}\`) নিয়ে ভাঙো:
   • \`R₁(D, B, E)\`  [FDs: \`D → BE\`, CK: \`D\` ⇒ **BCNF ✓**]
   • \`R₂(A, C, D)\`  [Projected FDs: \`C → D, AC → D, AD → C\`, CKs: \`AC, AD\` ⇒ **\`C → D\` এখনো BCNF ভঙ্গ করছে!**]
২. তাই \`R₂(A, C, D)\`-কে \`C → D\` ধরে আবার ভাঙো:
   • \`R₂₁(C, D)\`  [FD: \`C → D\`, CK: \`C\` ⇒ **BCNF ✓**]
   • \`R₂₂(A, C)\`  [2-attribute, no non-trivial FD ⇒ **BCNF ✓**]

Final BCNF Schema = ==\`R₁(D, B, E),  R₂₁(C, D),  R₂₂(A, C)\`==
(Lossless-Join ✓; \`C → D, D → B, D → E\` সংরক্ষিত, কিন্তু \`AB → C\` হারিয়েছে ⇒ Dep-Pres ✗!)`
      },
      {
        q: 'Explain the exact difference between 3NF and BCNF using the classic `Student–Course–Instructor` relation `SCI(S, C, I)` with `{ SC → I, I → C }`. When would a banking/university architect prefer 3NF over BCNF?',
        marks: 10,
        framework: '১) CKs ও Prime/Non-Prime → ২) কেন 3NF কিন্তু BCNF নয় → ৩) BCNF ডিকম্পোজিশন ও হারানো FD → ৪) বাস্তব ডিজাইন সিদ্ধান্ত (3NF vs BCNF)',
        modelAnswer: `Step 1 (3NF vs BCNF Core Difference):
• **3NF** allowed: \`X → A\` যদি \`X\` SK হয় **অথবা** \`A\` Prime হয়।
• **BCNF** strict: \`X → A\` কেবল তখনই বৈধ যদি \`X\` SK হয়।

Step 2 (Analysis of \`SCI(S, C, I)\`, \`F = { SC → I, I → C }\`):
• Candidate Keys = \`{ SC, SI }\` (overlapping on \`S\`!)
• Prime = \`{ S, C, I }\`, Non-Prime = \`∅\` ⇒ **3NF ✓**।
• FD \`I → C\`-তে \`I\` সুপারকি নয় ⇒ **BCNF ✗**!

Step 3 (BCNF Decomposition & Cost):
ভাঙলে: \`R₁(I, C)\` এবং \`R₂(S, I)\` (Lossless ✓ কারণ \`I → C\`)।
কিন্তু \`SC → I\` কোনো একক টেবিলে নেই এবং \`F₁ ∪ F₂ = {I → C}\` থেকে \`SC → I\` পাওয়া যায় না ⇒ **Dependency Lost!**

Step 4 (When to Prefer 3NF over BCNF):
যদি প্রতিটি \`INSERT INTO Enrollment\` অপারেশনে "একই ছাত্র একই কোর্সে দুইজন শিক্ষক নিতে পারবে না" (\`SC → I\`) নিয়মটি কঠোরভাবে যাচাই করতে হয়, তবে BCNF-এ প্রতিবার ব্যয়বহুল **\`R₁ ⋈ R₂\` Join** লাগবে। তাই কম-কস্ট কনস্ট্রেইন্ট এনফোর্সমেন্টের জন্য আর্কিটেক্ট **3NF** বেছে নেন (যদি সামান্য redundancy গ্রহণযোগ্য হয়)।`
      },
      {
        q: 'Apply Bernstein’s 3NF Synthesis Algorithm to `R(A, B, C, D, E)` with `F = { A → BC, CD → E, B → D, E → A }`. Prove that your final schema is in 3NF, Lossless-Join, and Dependency Preserving.',
        marks: 10,
        framework: '১) Minimal Cover → ২) LHS গ্রুপ করে রিলেশন তৈরি → ৩) Candidate Key কভারেজ যাচাই → ৪) Subset ডিলিট → ৫) ৩টি প্রপার্টির প্রমাণ',
        modelAnswer: `Step 1 (Minimal Cover \`F_c\`):
• Singleton RHS: \`{ A → B, A → C, CD → E, B → D, E → A }\`
• Extraneous LHS (check \`CD → E\`):
  – \`C⁺ = {C}\` (no E) → \`D\` essential
  – \`D⁺ = {D}\` (no E) → \`C\` essential
• Redundant FDs: কোনোটিই বাদ দেওয়া যায় না (প্রতিটি বাদ দিলে তার RHS হারায়) ⇒ \`F_c\` অপরিবর্তিত!

Step 2 (Group by LHS):
• \`R₁(A, B, C)\`  (from \`A → B, A → C\`)
• \`R₂(C, D, E)\`  (from \`CD → E\`)
• \`R₃(B, D)\`     (from \`B → D\`)
• \`R₄(E, A)\`     (from \`E → A\`)

Step 3 (CK Coverage Check):
মূল CKs = \`{ A, E, BC, CD }\`। \`R₁\`-এ \`A\` এবং \`R₄\`-এ \`A, E\` উভয়ই উপস্থিত ⇒ অতিরিক্ত \`R_key\` লাগবে না!

Step 4 (Subset Pruning & Proof):
কোনো টেবিল অন্যটির উপসেট নয়।
• **3NF**: প্রতিটি টেবিল একটি Minimal Cover FD গ্রুপ থেকে এসেছে এবং প্রতিটি CK \`Rᵢ\`-এর অংশ ⇒ সব \`Rᵢ\` **3NF ✓** (আসলে BCNFও!)।
• **Dependency Preserving**: \`F_c\`-এর প্রতিটি FD সম্পূর্ণভাবে কোনো একটি \`Rᵢ\`-এর ভেতর ⇒ **✓**।
• **Lossless-Join**: \`R₁\`-এ গ্লোবাল CK \`A\` থাকায় Chase/Join সবসময় মূল \`R\` ফিরিয়ে আনে ⇒ **✓**।

Answer: ==\`R₁(A,B,C), R₂(C,D,E), R₃(B,D), R₄(E,A)\`==`
      },
      {
        q: 'Distinguish between 4NF (MVD) and 5NF (Join Dependency) with real-world examples. Also discuss 3 practical situations where a Core Banking or OLAP architect intentionally denormalizes a normalized schema.',
        marks: 15,
        framework: '১) 4NF ও MVD উদাহরণ → ২) 5NF ও cyclic JD উদাহরণ → ৩) তুলনা (k=2 vs k≥3) → ৪) কোর ব্যাংকিং ও OLAP-এ ৩টি Denormalization উদাহরণ ও ঝুঁকি',
        modelAnswer: `Step 1 (4NF & Multivalued Dependency):
• **MVD (\`X ↠ Y\`)**: যখন একটি \`X\` মানের জন্য দুটি স্বতন্ত্র multi-valued অ্যাট্রিবিউট \`Y\` ও \`Z\` একে অপরের ওপর নির্ভর না করে **\`m × n\` কার্টেসিয়ান সারি** তৈরি করে।
• **4NF নিয়ম**: প্রতিটি non-trivial MVD \`X ↠ Y\`-এ \`X\` অবশ্যই Superkey।
• **উদাহরণ**: \`Officer(EmpID, Language, Skill)\` → ভেঙে \`OfficerLang(EmpID, Language)\` এবং \`OfficerSkill(EmpID, Skill)\` করলে সারি \`m×n\` থেকে \`m+n\` হয়।

Step 2 (5NF / PJNF & Join Dependency):
• **JD (\`⋈(R₁,…,R_k)\`)**: যখন টেবিলটি **২-টেবিলে ভাঙা যায় না (lossy)** কিন্তু **৩ বা ততোধিক টেবিলের Natural Join-এ নির্ভুলভাবে ফিরে আসে**।
• **উদাহরণ**: \`SPP(Supplier, Part, Project)\` চক্রাকার ব্যবসায়িক নিয়মে (\`S–P, P–J, S–J ⇒ S–P–J\`) ৩টি টেবিল \`SP, PJ, SJ\`-এ ভাঙলে Lossless হয়। (MVD হলো JD-এর \`k=2\` বিশেষ ক্ষেত্র!)

Step 3 (3 Controlled Denormalization Scenarios in Banking / OLAP):
1. **Cached Running Balance**: \`Account\` টেবিলে \`CurrentBalance\` কলাম রাখা — প্রতিবার মিলিয়ন \`Transaction\` সারি \`SUM()\` না করে O(1)-এ ব্যালেন্স পড়তে (Write-এ অ্যাটমিক আপডেট ট্রানজেকশন বাধ্যতামূলক)।
2. **Historical Snapshot Columns**: \`InvoiceLine / Statement\` টেবিলে \`UnitPriceAtTxn\` ও \`BranchNameAtTxn\` কপি রাখা — ভবিষ্যতে মাস্টার টেবিল বদলালেও অডিট-সঠিক রসিদ ধরে রাখতে।
3. **OLAP Star Schema & Rollup Tables**: BI রিপোর্টিংয়ের জন্য **Denormalized Dimension** ও দৈনিক শাখা-সারসংক্ষেপ (Daily Branch Summary) তৈরি করে ৫–৮টি ব্যয়বহুল \`JOIN\` এড়ানো (Nightly ETL দিয়ে সিঙ্ক)।

ঝুঁকি: Redundancy ফিরে আসে, Write latency বাড়ে এবং সিঙ্ক ব্যর্থ হলে Inconsistency দেখা দেয় — তাই কোর লেজার সবসময় **3NF/BCNF** রাখাই নিয়ম!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: File Organization, Storage Math, Indexing, B-Tree / B+-Tree & Hashing
  // =========================================================================
  {
    id: 'it-dbms-ch7-storage-indexing-btree',
    title: 'Chapter 7: Storage Math, File Organization, Indexing, B-Tree/B+-Tree & Hashing',
    textbook: 'Elmasri & Navathe (Ch. 16–17) • Korth / Silberschatz (Ch. 13–14) • Ramakrishnan (Ch. 8–10) • BB AP / Bank IT / BIBM / BUET CSE',
    basicsBn: 'ডেটাবেস কোয়েরি কত দ্রুত চলবে তা মূলত নির্ভর করে **কতগুলো ডিস্ক ব্লক (Disk I/O)** পড়তে হচ্ছে তার ওপর — কারণ একটি মেমোরি (RAM) অ্যাক্সেসের (~100 ns) তুলনায় একটি HDD ডিস্ক ব্লক পড়া (~10–15 ms) প্রায় **১,০০,০০০ গুণ ধীর!** তাই প্রতিটি অধ্যায়গত হিসাব (Disk Seek + `½` Rotational Latency + Transfer Time, Blocking Factor **`bfr = ⌊B / R⌋`**, Spanned বনাম Unspanned) এবং সূচীকরণ কাঠামো (Primary, Clustering, Secondary; Dense বনাম Sparse; Multi-Level Index) পরীক্ষায় অত্যন্ত উচ্চ-নম্বরের প্রশ্ন। আধুনিক সব RDBMS (PostgreSQL InnoDB/MySQL, Oracle, SQL Server) রেঞ্জ ও পয়েন্ট কোয়েরির জন্য **B+-Tree** ব্যবহার করে (সাধারণ B-Tree নয়!), কারণ B+-Tree-এর Internal Node-এ ডেটা পয়েন্টার না থাকায় **Fan-out অনেক বেশি, উচ্চতা কম**, এবং **Linked Leaf Node** দিয়ে রেঞ্জ স্ক্যান অবিশ্বাস্য দ্রুত হয়! শেষে **Extendible Hashing**, **Linear Hashing** ও **Bitmap Index** আমাদের স্টোরেজ মাস্টারি সম্পূর্ণ করে।',
    sections: [
      {
        heading: 'Magnetic Disk Access Time, Blocking Factor (bfr) & Spanned vs Unspanned',
        body: 'ডিস্কের মূল একক হলো **Block / Page** (সাধারণত 4 KB, 8 KB, বা 16 KB)। মেমোরি ও ডিস্কের মাঝে ডেটা আদান-প্রদান কখনোই বাইট ধরে হয় না — সবসময় **পূর্ণ ব্লক** ধরে ঘটে।',
        bullets: [
          '**Disk Access Time (মোট সময়)**: `T_access = T_seek + T_rot_avg + T_transfer`। এখানে **Seek Time (`T_seek`)** হলো Read/Write হেড সঠিক Track-এ নেওয়ার সময় (≈ 4–10 ms); **Average Rotational Latency (`T_rot_avg`)** হলো **ঠিক অর্ধেক ঘূর্ণন (`½ rev = 30 / RPM` সেকেন্ড)**; **Transfer Time (`T_transfer = B / TransferRate`)** হলো ব্লকটি পড়ার সময় (খুবই ক্ষুদ্র!)।',
          '**সাধারণ RPM মান (মুখস্থ শর্টকাট!)**: `5400 RPM` ⇒ 1 rev = 11.11 ms, avg = **5.56 ms**; **`7200 RPM`** ⇒ 1 rev = 8.33 ms, avg = **4.17 ms**; **`10,000 RPM`** ⇒ 1 rev = 6 ms, avg = **3.0 ms**; **`15,000 RPM`** ⇒ 1 rev = 4 ms, avg = **2.0 ms**।',
          '**Blocking Factor (`bfr`)**: একটি ব্লকে কয়টি পূর্ণ রেকর্ড ধরে: **`bfr = ⌊B / R⌋`** (যদি ব্লক হেডার `H` থাকে তবে **`⌊(B − H) / R⌋`**)। `r`টি রেকর্ডের জন্য মোট প্রয়োজনীয় ব্লক **`b = ⌈r / bfr⌉`**।',
          '**Unspanned Records**: কোনো রেকর্ড দুই ব্লকে ভাঙা যাবে না — ফলে প্রতিটি ব্লকে অব্যবহৃত জায়গা (Internal Fragmentation) = **`B mod R` (বা `B − bfr × R`) বাইট**। তবে প্রতিটি রেকর্ড ঠিক ১টি ব্লক পড়েই পাওয়া যায় (সিম্পল ও দ্রুত)।',
          '**Spanned Records**: ব্লকের শেষের ফাঁকা জায়গায় একটি রেকর্ডের প্রথম অংশ রেখে বাকি অংশ পরের ব্লকে (Block Pointer সহ) রাখা হয়। ফলে মোট ব্লক ≈ **`⌈(r × R) / B⌉`** (স্পেস অপচয় শূন্যের কোঠায়!), এবং বড় রেকর্ড (`R > B`) রাখা যায় — তবে একটি রেকর্ড পড়তে **২টি ব্লক I/O** লাগতে পারে!',
          '**Sequential বনাম Random I/O**: পাশাপাশি ব্লকগুলো (Sequential scan) পড়লে হেড বারবার সরাতে হয় না বলে Seek ও Rotational delay প্রায় একবারই দিতে হয়; কিন্তু B-Tree বা Secondary Index দিয়ে Random read-এ **প্রতিটি ব্লকের জন্যই নতুন Seek + ½ rev** খরচ হয়!'
        ]
      },
      {
        heading: 'File Organizations (Heap, Sorted, Static Hash) & Cost Comparison',
        body: 'ডিস্কে রেকর্ডগুলো কীভাবে সাজানো আছে (**File Organization**) তা সরাসরি নির্ধারণ করে Search, Range Query, Insert ও Delete কতগুলো ব্লক I/O নেবে।',
        bullets: [
          '**Heap (Unordered) File**: নতুন রেকর্ড সবসময় **শেষ ব্লকে** (`O(1)` — ১টি read + ১টি write = **2 I/O**)। কিন্তু কোনো রেকর্ড **Search** করতে গড় **`b / 2`**, worst-case **`b` ব্লক** (Linear scan) পড়তে হয়! ডিলিট করলে ফ্রি-লিস্ট বা Deletion Marker (tombstone) লাগে।',
          '**Sorted (Sequential) File**: একটি Ordering Field অনুযায়ী রেকর্ড সাজানো থাকে। Ordering Key-এর ওপর **Binary Search** করলে সময় **`⌈log₂ b⌉` I/O**, আর **Range Query** অসাধারণ দ্রুত (Sequential read!)। কিন্তু **Insert/Delete ব্যয়বহুল** (`O(b)` — অথবা **Overflow File** ব্যবহার করলে পরে রি-অর্গানাইজেশন লাগে!)।',
          '**Static Hashing File**: `h(K) = K mod M` দিয়ে সরাসরি **Bucket (ব্লক)** ঠিকানা বের করা যায় ⇒ Equality Search = **1 I/O** (কলিশন না হলে!), Insert = **2 I/O**। কিন্তু **Range Query সম্পূর্ণ অকার্যকর (`b` I/O!)**, আর ডেটা বেড়ে গেলে **Overflow Chain** লম্বা হয়ে স্পিড কমে যায়!',
          '**Clustered (Multi-Table) File**: একটি প্রধান টেবিল ও তার সংশ্লিষ্ট চাইল্ড টেবিলের রেকর্ড (যেমন `Branch` + ওই শাখার সব `Account`) **একই ব্লকে পাশাপাশি** রাখা হয় — ফলে `JOIN` দ্রুত হয়, কিন্তু সাধারণ একক-টেবিল স্ক্যান ধীর হয়।',
          '**Fixed vs Variable-Length Records**: Variable-length রেকর্ড (`VARCHAR`) রাখার সেরা পদ্ধতি হলো **Slotted-Page Structure**: ব্লকের শুরুতে **Slot Directory** (offset + length) বাড়ে নিচের দিকে, আর আসল রেকর্ডগুলো ব্লকের শেষ থেকে বাড়ে উপরের দিকে — ফলে ভেতরের ঠিকানা (RID = `<PageID, SlotNo>`) রেকর্ড সরালেও স্থির থাকে!',
          '**I/O কস্টের সোনালি সূত্র**: Equality-তে Static Hash দ্রুততম (`1 I/O`), Range ও Ordered Scan-এ Sorted/B+-Tree সেরা, আর বাল্ক লোড/অস্থায়ী লগে Heap দ্রুততম!'
        ]
      },
      {
        heading: 'Index Types (Primary, Clustering, Secondary; Dense vs Sparse; Covering)',
        body: 'মূল ডেটা ফাইলকে নড়াচড়া না করে দ্রুত খুঁজে পাওয়ার জন্য অতিরিক্ত সহায়ক স্ট্রাকচারই হলো **Single-Level Index**। এটি `(Search Key, Block/Record Pointer)` জোড়ার একটি Sorted ফাইল।',
        bullets: [
          '**Primary Index (Ordered + Key)**: মূল ডেটা ফাইলটি যদি একটি **Key (unique)** অ্যাট্রিবিউট অনুযায়ী সাজানো থাকে, তবে তার প্রতিটি **ব্লকের প্রথম রেকর্ডের** (Block Anchor) কী-ভ্যালু নিয়ে Primary Index তৈরি হয়। এটি **Sparse**, এন্ট্রি সংখ্যা = **মোট ডেটা ব্লক `b`** (খুবই ছোট!)।',
          '**Clustering Index (Ordered + Non-Key)**: মূল ডেটা ফাইলটি একটি **Non-Key (duplicate মানযুক্ত)** অ্যাট্রিবিউট (যেমন `DeptID` বা `BranchID`) অনুযায়ী সাজানো থাকে। প্রতিটি **Distinct মানের** জন্য ১টি ইনডেক্স এন্ট্রি থাকে (ওই মানের **প্রথম ব্লকে** পয়েন্ট করে)। এটিও **Sparse**! (প্রতিটি টেবিলে সর্বোচ্চ **১টি** Primary **বা** Clustering Index থাকতে পারে!)।',
          '**Secondary Index (Unordered / Non-ordering Field)**: ফাইলটি ওই কলাম অনুযায়ী সাজানো নয় — তাই **প্রতিটি রেকর্ডের জন্যই ১টি ইনডেক্স এন্ট্রি** রাখা বাধ্যতামূলক (**Dense**)! এন্ট্রি সংখ্যা = **`r` (মোট রেকর্ড)**। একটি টেবিলে অসংখ্য Secondary Index থাকতে পারে।',
          '**Dense বনাম Sparse Index**: **Dense**-এ ডেটা ফাইলের প্রতিটি search-key মানের (বা রেকর্ডের) জন্য এন্ট্রি থাকে; **Sparse**-এ কেবল কিছু (যেমন প্রতি ব্লকে ১টি) মানের জন্য এন্ট্রি থাকে। Sparse-এর **শর্ত: ফাইলটি অবশ্যই ওই কী অনুযায়ী Sorted হতে হবে!** Secondary Index কখনোই Sparse হতে পারে না!',
          '**Covering Index (Index-Only Scan)**: যদি কোনো কোয়েরির **`SELECT`, `WHERE`, `ORDER BY`**-তে ব্যবহৃত **সবগুলো কলাম** একটি ইনডেক্সের ভেতরেই থাকে (যেমন PostgreSQL `INCLUDE (...)`), তবে DBMS মূল ডেটা টেবিল (Heap) ছোঁয় না — সরাসরি ইনডেক্স থেকেই উত্তর দেয় (**Random I/O শূন্য!**)।',
          '**Index Maintenance Trade-Off**: ইনডেক্স `SELECT` নাটকীয়ভাবে দ্রুত করে, কিন্তু প্রতিটি `INSERT / UPDATE / DELETE`-এ মূল টেবিলের পাশাপাশি **সবগুলো ইনডেক্সও আপডেট করতে হয়** — তাই Write-heavy টেবিলে অপ্রয়োজনীয় ইনডেক্স ক্ষতিকর!'
        ]
      },
      {
        heading: 'Multi-Level Indexing & Block Math',
        body: 'বড় টেবিলের Single-Level Index (বিশেষত Dense Secondary) নিজেই শত শত ব্লক দখল করে। তাই ওই ইনডেক্সের ওপরে আরেকটি ইনডেক্স (Level 2), তার ওপরে আরেকটি (Level 3)… বসানোই হলো **Multi-Level Index** (যার ডাইনামিক রূপ হলো B+-Tree!)।',
        bullets: [
          '**Index Blocking Factor (Fan-out, `bfrᵢ`)**: একটি ইনডেক্স ব্লকে `(Search Key K + Block Pointer P_b)` জোড়া কয়টি ধরে: **`bfrᵢ = ⌊B / (K + P_b)⌋`**। মনে রেখো, মূল রেকর্ডের চেয়ে `(K + P_b)` অনেক ছোট বলে **`bfrᵢ ≫ bfr`**!',
          '**Level-by-Level ব্লক সংখ্যা**: Level 1 (Innermost) ব্লক **`b₁ = ⌈N₁ / bfrᵢ⌉`** (যেখানে Primary-তে `N₁ = b_data`, আর Secondary Dense-এ `N₁ = r`); Level 2 ব্লক **`b₂ = ⌈b₁ / bfrᵢ⌉`**; এভাবে চলতে থাকে যতক্ষণ **`b_t = 1`** (একটিমাত্র **Root** ব্লক) হয়!',
          '**মোট স্তর সংখ্যা (Levels `t`)**: **`t = ⌈log_bfrᵢ(b₁)⌉ + 1`** (অথবা সমতুল্য `⌈log_bfrᵢ(N₁)⌉`)।',
          '**মোট Disk I/O (Search Cost)**: একটি রেকর্ড খুঁজে পেতে প্রতি স্তরে ১টি ব্লক + শেষে মূল ডেটা ব্লকে ১টি = **`t + 1` Block I/Os**! (যেমন `bfrᵢ = 200` হলে মাত্র `t = 3` স্তরে **`200³ = 80,00,000`** এন্ট্রি = **মাত্র 4 I/O!**)।',
          '**Static Multi-Level-এর সীমাবদ্ধতা**: এটি মূলত একটি স্ট্যাটিক ISAM কাঠামো — বারবার নতুন ডেটা ইনসার্ট করলে **Overflow Chains** তৈরি হয় এবং সার্চ কস্ট বেড়ে যায়। এই সমস্যা চিরতরে দূর করে **Self-Balancing B-Tree ও B+-Tree**!',
          '**Pointer Type সতর্কতা**: Multi-level-এর Level 2+ এবং Primary Index-এ সবসময় **Block Pointer (`P_b`)** লাগে; Dense Secondary Leaf-এ সরাসরি রেকর্ডে যেতে **Record Pointer (`P_r`)** (বা `<Block#, Slot#>`) লাগে।'
        ]
      },
      {
        heading: 'B-Tree vs B+-Tree: Exact Order (p & p_leaf) Math, Splits & Why DBMSs Prefer B+-Tree',
        body: 'আধুনিক প্রায় প্রতিটি রিলেশনাল ডেটাবেসের মেরুদণ্ড হলো **B+-Tree**। পরীক্ষায় B-Tree ও B+-Tree-এর **Order `p` ও `p_leaf`**-এর বাইট-হিসাব এবং **কেন B+-Tree সেরা** — এটি অত্যন্ত প্রিয় প্রশ্ন!',
        diagram: 'fig-db-btree-index',
        bullets: [
          '**B-Tree Internal/Leaf Node (Elmasri & Navathe মানক)**: প্রতি নোডে সর্বোচ্চ `p`টি Block Pointer (`P_b`), `p−1`টি Key (`K`), এবং **`p−1`টি Record/Data Pointer (`P_r`)** থাকে! ব্লক সমীকরণ: **`p · P_b + (p − 1) · (K + P_r) ≤ B`** ⇒ **`p = ⌊(B + K + P_r) / (P_b + K + P_r)⌋`**।',
          '**B+-Tree Internal Node (Data Pointer নেই!)**: Internal নোড কেবল রাউটিংয়ের জন্য! সর্বোচ্চ `p`টি `P_b` ও `p−1`টি `K`: **`p · P_b + (p − 1) · K ≤ B`** ⇒ **`p = ⌊(B + K) / (P_b + K)⌋`**। (লক্ষ্য করো, `P_r` না থাকায় **`p_B+ > p_B`** — Fan-out বড়, গাছের উচ্চতা ছোট!)।',
          '**B+-Tree Leaf Node (সব ডেটা পয়েন্টার + Next-Leaf লিংক!)**: সর্বোচ্চ `p_leaf`টি `(K, P_r)` জোড়া এবং ১টি **Next-Leaf Block Pointer (`P_b`)**: **`p_leaf · (K + P_r) + P_b ≤ B`** ⇒ **`p_leaf = ⌊(B − P_b) / (K + P_r)⌋`**।',
          '**Occupancy ও Node Split/Merge নিয়ম (Guaranteed 50% Full!)**: Root-এ কমপক্ষে **2টি** চাইল্ড (বা 1টি কী)। প্রতিটি non-root **Internal Node**-এ কমপক্ষে **`⌈p/2⌉`** পয়েন্টার (`⌈p/2⌉ − 1` কী)। প্রতিটি **Leaf Node**-এ কমপক্ষে **`⌈p_leaf/2⌉`** (বা `⌊p_leaf/2⌋`) কী। নোড পূর্ণ হলে **Split**: Leaf Split-এ ডান পাতার প্রথম কী **কপি করে** (copy up!) প্যারেন্টে পাঠায়; Internal Split-এ মধ্যম কী **পুশ করে** (push up — পাতায়/internal-এ থাকে না!)। Delete-এ আন্ডারফ্লো হলে ভাইয়ের কাছ থেকে Borrow বা **Merge**!',
          '**কেন DBMS-গুলো B-Tree-এর বদলে B+-Tree বেছে নেয়? (৪টি প্রধান কারণ!)**: (১) **বৃহত্তর Fan-out ও কম Height** (Internal নোডে `P_r` না থাকায় প্রতি ব্লকে অনেক বেশি চাইল্ড ⇒ কম Disk I/O!); (২) **অসাধারণ দ্রুত Range Query** (সব কী **Linked Leaf Nodes**-এ সাজানো থাকে — একবার পাতায় নেমেই Sequential pointer ধরে এগিয়ে যাও; B-Tree-তে বারবার Tree traversal লাগে!); (৩) **Uniform Search Time** (সব পয়েন্টার পাতায় থাকায় প্রতিটি সার্চ একই `h` I/O নেয়!); (৪) **সহজ Concurrency & Lock Coupling**।',
          '**Clustered vs Unclustered B+-Tree**: **InnoDB (MySQL)**-এ Primary Key B+-Tree-এর পাতাতেই সরাসরি পুরো **Table Row** থাকে (**Clustered / Index-Organized Table**); আর Secondary Index-এর পাতায় থাকে `<SecondaryKey, PrimaryKey>` (তাই Secondary লুকআপে **Double Lookup** লাগে!)।'
        ]
      },
      {
        heading: 'Dynamic Hashing (Extendible & Linear Hashing) & Bitmap Index',
        body: 'Static Hashing-এর **Overflow Chain** সমস্যা মেটাতে ডাইনামিক হ্যাশিং তৈরি হয় — আর কম-কার্ডিনালিটি বিশ্লেষণী কলামে (OLAP) **Bitmap Index** বিস্ময়কর গতি দেয়!',
        bullets: [
          '**Extendible Hashing (Directory-based)**: হ্যাশ মানের প্রথম **`d`টি বিট** (**Global Depth**) ব্যবহার করে **`2^d` আকারের একটি Directory** থাকে, যার প্রতিটি এন্ট্রি একটি **Bucket**-এ পয়েন্ট করে। প্রতিটি বাকেটের নিজস্ব **Local Depth (`d′ ≤ d`)** থাকে।',
          '**Extendible Split বনাম Directory Doubling**: (ক) কোনো বাকেট পূর্ণ হলে এবং **`d′ < d`** হলে: শুধু **বাকেট Split** হয়, `d′` ১ বাড়ে, ডিরেক্টরির আকার **বাড়ে না**! (খ) যদি **`d′ = d`** হয়: **Directory দ্বিগুণ (`d := d + 1`, আকার `2^(d+1)`)** হয় এবং পূর্ণ বাকেটটি split হয়ে `d′ = d` হয়! (সার্চ = **1–2 I/O**, কোনো overflow chain নেই; তবে skew ডেটায় directory হঠাৎ বিশাল হয়ে যেতে পারে!)।',
          '**Linear Hashing (Directory-free!)**: কোনো ডিরেক্টরি নেই! রাউন্ড `i`-তে `2^i × N` বাকেট থাকে এবং একটি **Split Pointer (`next`)** ক্রমান্বয়ে `0, 1, 2, …` বাকেট split করে (যেখানে **কোনো overflow** হলে **পরবর্তী `next` বাকেটটি** split হয় — অনিবার্যভাবেই যে বাকেট উপচে পড়েছে সেটিই নয়!)। হ্যাশ ফাংশন: যদি `h_i(K) < next` হয় তবে `h_(i+1)(K)` ব্যবহার করো, নতুবা `h_i(K)`! সব বাকেট একবার split হলে `next = 0, i := i + 1`।',
          '**Extendible vs Linear Hashing**: Extendible-এ Directory doubling-এ হঠাৎ **বড় স্পাইক** ও Skewed data-তে অতিরিক্ত মেমোরি নষ্ট হতে পারে; Linear Hashing **ধাপে ধাপে মসৃণভাবে** বাড়ে, ডিরেক্টরি ছাড়াই চলে — কিন্তু মাঝে মাঝে সাময়িক **Overflow Page** থাকতে পারে।',
          '**Bitmap Index (OLAP Superstar)**: **কম Cardinality** (অর্থাৎ খুব কম distinct মান, যেমন `Gender = {M, F}`, `Status = {Active, Closed, Frozen}`, `BranchRegion = 8টি বিভাগ`) কলামের জন্য প্রতিটি distinct মানের বিপরীতে একটি **`r`-বিটের বিটম্যাপ ভেক্টর** রাখা হয় (টুপলে মান মিললে `1`, নতুবা `0`)!',
          '**Bitmap-এর শক্তি ও সীমাবদ্ধতা**: `WHERE Gender = \'F\' AND Region = \'Dhaka\' AND Status = \'Active\'` কোয়েরিটি কেবল দ্রুত **CPU Bitwise AND (`&`)** দিয়ে ও **RLE Compression** সহ সম্পন্ন হয়! **সীমাবদ্ধতা**: OLTP-তে উচ্চ write/update-এ একই বিটম্যাপ ব্লকে **Row-level Lock Contention** মারাত্মক হয় — তাই Bitmap কেবল **OLAP / Read-mostly** টেবিলে ব্যবহৃত হয়!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 7.1: Disk Access Time & File Organization Cost Comparison',
        headers: ['File Organization / Drive', 'Equality Search', 'Range Query', 'Insert Cost', 'Delete Cost', 'Key Exam Fact'],
        rows: [
          ['Heap (Unordered)', 'b / 2 avg (b worst)', 'b (full scan)', '2 I/O (end blk)', 'b/2 + 1 I/O', 'Fastest bulk append'],
          ['Sorted (Sequential)', '⌈log₂ b⌉ I/O', '⌈log₂ b⌉ + matches', 'O(b) shift / OVF', 'O(b) / marker', 'Fast binary + range'],
          ['Static Hash (no OVF)', '1 I/O', 'b (useless!)', '2 I/O', '2 I/O', 'Overflow chains hurt'],
          ['Clustered B+-Tree', 'h + 1 (or h in leaf)', 'h + sequential leaf', 'h + 1 (+ split)', 'h + 1 (+ merge)', 'Best general purpose'],
          ['5400 RPM HDD (avg rot)', '5.56 ms (½ rev)', '1 rev = 11.11 ms', '—', '—', 'Entry laptop HDD'],
          ['7200 RPM HDD (avg rot)', '4.17 ms (½ rev)', '1 rev = 8.33 ms', '—', '—', 'Classic exam value!'],
          ['10,000 RPM HDD (avg rot)', '3.00 ms (½ rev)', '1 rev = 6.00 ms', '—', '—', 'Enterprise SAS HDD'],
          ['15,000 RPM HDD (avg rot)', '2.00 ms (½ rev)', '1 rev = 4.00 ms', '—', '—', 'Fastest legacy HDD']
        ]
      },
      {
        title: 'Table 7.2: Index Types — Primary vs Clustering vs Secondary vs Bitmap',
        headers: ['Index Type', 'File Ordered on Key?', 'Key Unique?', 'Dense / Sparse', 'Max Entries', 'Max per Table'],
        rows: [
          ['Primary Index', 'YES (ordering key)', 'YES (unique)', 'Sparse (1 per blk)', 'b (data blocks)', '1 (shared w/ Clust.)'],
          ['Clustering Index', 'YES (ordering col)', 'NO (duplicates)', 'Sparse (1 per value)', 'distinct values', '1 (shared w/ Prim.)'],
          ['Secondary (on Key)', 'NO (unordered)', 'YES (unique)', 'Dense (1 per rec)', 'r (records)', 'Many'],
          ['Secondary (Non-Key)', 'NO (unordered)', 'NO (duplicates)', 'Dense (indirection)', 'r (or distinct+list)', 'Many'],
          ['Multi-Level Index', 'On top of L1 index', 'Sparse from L2+', 'Sparse (L2+)', 'b₁, b₂, …, 1', 'Dynamic = B+-Tree'],
          ['Covering Index', 'Any B+-Tree', 'Optional', 'Stores extra cols', 'r (index leaf)', 'Index-Only Scan!'],
          ['Bitmap Index', 'No ordering needed', 'NO (LOW card!)', '1 bitmap / value', 'k × r bits', 'OLAP Read-mostly'],
          ['Hash Index', 'Hash-bucketed', 'Usually Key', 'Bucket mapping', 'M buckets', 'No range queries']
        ]
      },
      {
        title: 'Table 7.3: B-Tree vs B+-Tree vs Extendible Hashing vs Linear Hashing',
        headers: ['Property', 'B-Tree', 'B+-Tree (DBMS King!)', 'Extendible Hashing', 'Linear Hashing'],
        rows: [
          ['Internal Node Payload', 'P_b, K, AND P_r', 'P_b and K ONLY', 'Directory (2^d ptrs)', 'No directory!'],
          ['Data Pointers (P_r)', 'Both internal & leaf', 'LEAVES ONLY', 'In hash buckets', 'In hash buckets'],
          ['Node Order Formula', 'p·P_b + (p−1)(K+P_r) ≤ B', 'p·P_b + (p−1)K ≤ B', 'Global d, Local d′', 'Round i, 2^i·N buckets'],
          ['Leaf Linking', 'Not linked', 'Doubly linked leaves', 'N/A', 'N/A (+ overflow ptr)'],
          ['Range Query Speed', 'Slow (tree climb)', 'Very fast (leaf scan)', 'Poor (full scan)', 'Poor (full scan)'],
          ['Search I/O Cost', '1 to h (variable)', 'Uniform = h (leaves)', '1–2 I/O (no OVF)', '1+ I/O (rare OVF)'],
          ['Node Split Trigger', 'Full internal/leaf', 'Copy up leaf / Push up int', 'd′<d: split; d′=d: dbl', 'Any OVF splits next ptr'],
          ['Fan-out & Height', 'Lower fan-out, taller', 'Higher fan-out, shorter', 'O(1) height', 'O(1) height'],
          ['DBMS Adoption', 'Rare (some filesys)', 'PostgreSQL/MySQL/Oracle', 'In-mem / research', 'PostgreSQL Hash idx']
        ]
      }
    ],
    formulas: [
      { name: 'Total Disk Block Access Time', eq: 'T_access = T_seek + [[1|2]] × [[60|RPM]] + [[B|TransferRate]]', note: 'Convert seconds to ms (×1000)' },
      { name: 'Blocking Factor (Unspanned)', eq: 'bfr = ⌊[[B − H|R]]⌋   |   Data blocks b = ⌈[[r|bfr]]⌉', note: 'H = block header (0 if omitted)' },
      { name: 'Unspanned Waste & Spanned Blocks', eq: 'Waste/blk = B − (bfr × R)   |   Spanned b = ⌈[[r × R|B]]⌉', note: 'Spanned avoids waste, may need 2 I/O' },
      { name: 'Index Blocking Factor (Fan-out)', eq: 'bfr_i = ⌊[[B|K + P_b]]⌋   |   Levels t = ⌈log_bfr_i(N_1)⌉', note: 'Search I/O = t + 1 (incl. data block)' },
      { name: 'B-Tree Node Order (p)', eq: 'p · P_b + (p − 1)(K + P_r) ≤ B   ⇒   p = ⌊[[B + K + P_r|P_b + K + P_r]]⌋', note: 'Data pointer P_r sits in EVERY node' },
      { name: 'B+-Tree Internal Order (p)', eq: 'p · P_b + (p − 1) · K ≤ B   ⇒   p = ⌊[[B + K|P_b + K]]⌋', note: 'No P_r inside internal nodes ⇒ higher fan-out!' },
      { name: 'B+-Tree Leaf Order (p_leaf)', eq: 'p_leaf · (K + P_r) + P_b ≤ B   ⇒   p_leaf = ⌊[[B − P_b|K + P_r]]⌋', note: 'Reserves 1 P_b for next-leaf link' },
      { name: 'Min Pointers / Keys (Non-Root)', eq: 'Internal min ptrs = ⌈[[p|2]]⌉   |   Leaf min keys = ⌈[[p_leaf|2]]⌉', note: 'Guarantees ≥ 50% block utilization' },
      { name: 'B+-Tree Height Bound (N leaves)', eq: 'h_min = ⌈log_p(N)⌉   |   h_max = ⌈log_⌈p/2⌉([[N|2]])⌉ + 1', note: 'Add 1 for leaf level if counting levels' },
      { name: 'Extendible Hash Directory Size', eq: 'Directory Entries = 2^d   |   Bucket shares 2^(d − d′) slots', note: 'd = Global depth, d′ = Local depth' }
    ],
    workedExamples: [
      {
        title: 'Example 7.1: Disk Access Time & Blocking Factor (Spanned vs Unspanned)',
        problem: 'Part (a): A 7200 RPM disk has average seek time 8 ms, block size `B = 4096 B`, and transfer rate `100 MB/s` (`100 × 1024 × 1024 B/s`). Compute the total average random block access time.\nPart (b): A bank file stores `r = 100,000` fixed records of `R = 120 B` in `B = 4096 B` blocks. Find `bfr`, number of blocks, and wasted bytes per block (unspanned), and compare with spanned blocks.',
        steps: `Part (a) — Total Random Disk Block Access Time:
• \`T_seek\` = \`8.00 ms\`
• \`T_rot_avg\` = \`[[1|2]] × [[60|7200]] s = [[1|240]] s = 4.1667 ms\`
• \`T_transfer\` = \`[[4096|100 × 1048576]] s = [[1|25600]] s = 0.0391 ms\`
• Total \`T_access\` = \`8.00 + 4.1667 + 0.0391\` = ==**12.21 ms**==
(Notice: Seek + Rotational Latency = 99.7% of total time!)

Part (b) — Unspanned vs Spanned File Math:
• **Unspanned**:
  \`bfr = ⌊[[4096|120]]⌋ = ⌊34.133⌋\` = ==**34 records/block**==
  \`b_unspanned = ⌈[[100,000|34]]⌉ = ⌈2941.176⌉\` = ==**2,942 blocks**==
  Waste per block = \`4096 − (34 × 120) = 4096 − 4080\` = ==**16 bytes/block**==
  (Total internal waste = \`2942 × 16 = 47,072 bytes\` ≈ 46 KB)
• **Spanned**:
  \`b_spanned = ⌈[[100,000 × 120|4096]]⌉ = ⌈[[12,000,000|4096]]⌉ = ⌈2929.6875⌉\` = ==**2,930 blocks**==
  (With header \`H = 32 B\`: unspanned \`bfr = ⌊(4096−32)/120⌋ = 33\`, \`b = ⌈100000/33⌉ = 3,031 blocks\`!)

Answer: (a) ==12.21 ms== | (b) Unspanned: ==\`bfr=34, 2942 blks, 16 B waste/blk\`==; Spanned: ==\`2930 blks\`==`,
        shortcut: '7200 RPM-এর জন্য `T_rot_avg = 4.17 ms` সরাসরি মুখস্থ রাখো; আর সবসময় `bfr` এ **floor `⌊·⌋`** এবং ব্লক সংখ্যা `b` এ **ceiling `⌈·⌉`** ব্যবহার করবে!'
      },
      {
        title: 'Example 7.2: Multi-Level Index Calculation (Primary Sparse vs Secondary Dense)',
        problem: 'Given Elmasri’s classic setup: `r = 30,000` records, record size `R = 100 B`, block size `B = 1024 B`, search key `K = 9 B`, block pointer `P_b = 6 B` (assume unspanned). Compare (a) a **Multi-Level Primary Index** (sparse) and (b) a **Multi-Level Secondary Index** (dense, block pointers) in terms of total index blocks, levels, and block I/Os to search a record.',
        steps: `Step 1 (Data File & Index Blocking Factor):
• Data \`bfr = ⌊[[1024|100]]⌋ = 10\` records/block
• Data blocks \`b_data = ⌈[[30,000|10]]⌉ = 3,000\` blocks
• Index entry size \`V = K + P_b = 9 + 6 = 15 B\`
• Index fan-out \`bfr_i = ⌊[[1024|15]]⌋ = 68\` entries/block

Part (a) — Multi-Level **Primary (Sparse)** Index (1 entry per data block):
• Level 1: \`b₁ = ⌈[[3,000|68]]⌉ = 45\` blocks
• Level 2: \`b₂ = ⌈[[45|68]]⌉ = 1\` block (Root!)
• Total Index Blocks = \`45 + 1\` = ==**46 blocks**== | Index Levels = ==**2**==
• Search Cost (2 index + 1 data block) = ==**3 Block I/Os**== (vs 12 I/O binary search on raw file!)

Part (b) — Multi-Level **Secondary (Dense)** Index (1 entry per record):
• Level 1: \`b₁ = ⌈[[30,000|68]]⌉ = 442\` blocks
• Level 2: \`b₂ = ⌈[[442|68]]⌉ = 7\` blocks
• Level 3: \`b₃ = ⌈[[7|68]]⌉ = 1\` block (Root!)
• Total Index Blocks = \`442 + 7 + 1\` = ==**450 blocks**== | Index Levels = ==**3**==
• Search Cost (3 index + 1 data block) = ==**4 Block I/Os**== (vs 15,000 avg linear scan!)

Answer: Primary = ==46 blks, 2 lvls, 3 I/O== | Secondary = ==450 blks, 3 lvls, 4 I/O==`,
        shortcut: 'Primary Sparse শুরু হয় **`b_data`** দিয়ে; Secondary Dense শুরু হয় **`r` (মোট রেকর্ড)** দিয়ে — বাকি সব ধাপেই কেবল `bfrᵢ` দিয়ে ভাগ করে `ceiling` নাও!'
      },
      {
        title: 'Example 7.3: Exact B-Tree vs B+-Tree Node Order (p & p_leaf) Block Math',
        problem: 'Given block size `B = 512 B`, search key `K = 9 B`, block pointer `P_b = 6 B`, and record/data pointer `P_r = 7 B`. Compute (a) exact order `p` of a **B-Tree**, (b) exact internal order `p` of a **B+-Tree**, (c) exact leaf order `p_leaf` of the **B+-Tree**, and (d) maximum & minimum records stored in a **3-level B+-Tree** (root + 1 internal level + leaf level). Also compute orders for `B = 4096, K = 12, P_b = 8, P_r = 10`.',
        diagram: 'fig-db-btree-index',
        steps: `Classic Case: \`B = 512 B, K = 9 B, P_b = 6 B, P_r = 7 B\`

Part (a) — **B-Tree** Order \`p\`:
\`p · P_b + (p − 1)(K + P_r) ≤ B\`
\`6p + 16(p − 1) ≤ 512\` ⇒ \`22p − 16 ≤ 512\` ⇒ \`22p ≤ 528\` ⇒ \`p = ⌊[[528|22]]⌋\` = ==**24**==
Verify: \`24(6) + 23(16) = 144 + 368 = 512 ≤ 512\` (exact fit!) ✓

Part (b) — **B+-Tree Internal** Order \`p\`:
\`p · P_b + (p − 1) · K ≤ B\`
\`6p + 9(p − 1) ≤ 512\` ⇒ \`15p ≤ 521\` ⇒ \`p = ⌊[[521|15]]⌋\` = ==**34**==
Verify: \`34(6) + 33(9) = 204 + 297 = 501 ≤ 512\`; for 35: \`516 > 512\` ✓

Part (c) — **B+-Tree Leaf** Order \`p_leaf\` (reserves 1 \`P_b\` next-leaf link):
\`p_leaf · (K + P_r) + P_b ≤ B\`
\`16 · p_leaf + 6 ≤ 512\` ⇒ \`16 · p_leaf ≤ 506\` ⇒ \`p_leaf = ⌊[[506|16]]⌋\` = ==**31**==
Verify: \`31(16) + 6 = 502 ≤ 512\`; for 32: \`518 > 512\` ✓

Part (d) — 3-Level B+-Tree Capacity (\`p = 34, p_leaf = 31\`):
• **Max Records**: Root (34 children) → Level 1 (\`34 × 34 = 1,156\` leaves) → \`1,156 × 31\` = ==**35,836 records**==
• **Min Records** (Root ≥ 2, Int ≥ \`⌈34/2⌉ = 17\`, Leaf ≥ \`⌈31/2⌉ = 16\`): \`2 × 17 × 16\` = ==**544 records**==

Bonus Bank-Page Case (\`B = 4096, K = 12, P_b = 8, P_r = 10\`):
• B-Tree \`p = ⌊(4096+22)/30⌋\` = ==**137**==
• B+-Tree Int \`p = ⌊(4096+12)/20⌋\` = ==**205**==
• B+-Tree Leaf \`p_leaf = ⌊(4096−8)/22⌋\` = ==**185**==`,
        shortcut: 'লক্ষ্য করো একই ব্লক সাইজে B+-Tree-এর Internal Fan-out (`34`) B-Tree (`24`)-এর চেয়ে **৪২% বড়**! (ব্যাংক `4KB` পেজে `205` বনাম `137` — **৫০% বড়!**) — এটাই B+-Tree-এর কম উচ্চতার রহস্য।'
      },
      {
        title: 'Example 7.4: B+-Tree Insertion & Leaf/Internal Split Trace',
        problem: 'Insert keys `10, 20, 5, 15, 25, 30, 35` in order into an initially empty **B+-Tree** with max **3 keys per node** (so order `p = 4` internal, `p_leaf = 3` data entries per leaf). Show every **Copy-Up** (leaf split) and **Push-Up** (internal split).',
        steps: `Convention: Each leaf holds max \`3\` keys; overflow at \`4\` keys splits into \`[2] | [2]\` and **COPIES UP** the first key of the right leaf! Each internal node holds max \`3\` keys; overflow at \`4\` keys **PUSHES UP** the middle key.

Step 1 (Insert \`10, 20, 5\`):
Root Leaf = \`[ 5, 10, 20 ]\` (full — 3 keys).

Step 2 (Insert \`15\` → Overflow \`[5, 10, 15, 20]\` — **Leaf Split!**):
Split into \`[ 5, 10 ] → [ 15, 20 ]\` and **COPY UP \`15\`** to new Root:
• Root: \`[ 15 ]\`
• Leaves: \`[ 5, 10 ] → [ 15, 20 ]\`

Step 3 (Insert \`25\`):
Goes to right leaf (≥ 15): \`[ 15, 20, 25 ]\` (now full!).

Step 4 (Insert \`30\` → Right Leaf Overflow \`[15, 20, 25, 30]\` — **Leaf Split!**):
Split into \`[ 15, 20 ] → [ 25, 30 ]\` and **COPY UP \`25\`** to Root:
• Root: \`[ 15, 25 ]\`
• Leaves: \`[ 5, 10 ] → [ 15, 20 ] → [ 25, 30 ]\`

Step 5 (Insert \`35\`):
Goes to rightmost leaf: \`[ 25, 30, 35 ]\` (full, no split).

Final 2-Level B+-Tree:
• Root (Internal): ==\`[ 15 | 25 ]\`==
• Linked Leaves: ==\`[ 5, 10 ] → [ 15, 20 ] → [ 25, 30, 35 ]\`==
(Note: Every key \`5, 10, 15, 20, 25, 30, 35\` resides in the linked leaves — \`15\` and \`25\` are *copied* into Root only for routing!)`,
        shortcut: '**Leaf Split = Copy Up** (ডান পাতার প্রথম কী পাতাতেও থাকে, উপরেও কপি হয়!); **Internal Split = Push Up** (মাঝের কী উপরে উঠে যায়, নিচে থাকে না!)।'
      },
      {
        title: 'Example 7.5: Extendible Hashing Trace (Local Depth vs Global Depth Doubling)',
        problem: 'An Extendible Hash table starts with Global Depth `d = 1` (directory `0, 1`), bucket capacity = **2 keys**, initially empty (`B0: d′=1`, `B1: d′=1`). Using 4-bit binary hashes `h(K)` given below, insert in order:\n`K1 (0010)`, `K2 (1010)`, `K3 (1100)`, `K4 (0100)`, `K5 (1000)`, `K6 (0001)`. Show when Bucket Split happens vs Directory Doubling!',
        steps: `Step 1 (Start \`d = 1\`, check first MSB? — standard: use **last \`d\` LSBs** OR **first \`d\` MSBs**; here let us use **last \`d\` LSBs** clearly!):
• \`d = 1\`, Dir: \`0 → B0 (d′=1)\`, \`1 → B1 (d′=1)\`.

Step 2 (Insert \`K1 (0010), K2 (1010), K3 (1100)\`):
• \`K1\`: last bit \`0\` → \`B0 = [K1]\`
• \`K2\`: last bit \`0\` → \`B0 = [K1, K2]\` (full!)
• \`K3\`: last bit \`0\` → **\`B0\` OVERFLOW!** Check \`d′ = 1 == d = 1\` ⇒ **DIRECTORY DOUBLE (\`d := 2\`)!**
  New 4-slot Dir (last 2 bits): \`00 → B0\`, \`10 → B0_new\`, \`01 → B1\`, \`11 → B1\` (note \`B1\` stays \`d′ = 1\`, pointed by both \`01\` and \`11\`!).
  Rehash \`K1(10), K2(10), K3(00)\` into \`B0 (d′=2)\` and \`B0_new (d′=2)\`:
  – \`B0\` (\`00\`): \`[K3]\`
  – \`B0_new\` (\`10\`): \`[K1, K2]\` (full!)

Step 3 (Insert \`K4 (0100)\`):
Last 2 bits \`00\` → \`B0 = [K3, K4]\` (full!).

Step 4 (Insert \`K5 (1000)\`):
Last 2 bits \`00\` → **\`B0\` OVERFLOW!** \`d′ = 2 == d = 2\` ⇒ **DIRECTORY DOUBLE (\`d := 3\`, 8 slots!)**.
Rehash \`K3(100), K4(100), K5(000)\` (last 3 bits):
• \`000 → B0a (d′=3): [K5]\`
• \`100 → B0b (d′=3): [K3, K4]\`
• \`010, 110 → B0_new (d′=2): [K1, K2]\` (shared by 2 slots!)
• \`001, 101, 011, 111 → B1 (d′=1): []\` (shared by 4 slots!)

Step 5 (Insert \`K6 (0001)\`):
Last 3 bits \`001\` → \`B1 = [K6]\` (no split!).

Final State Summary:
• Global Depth ==\`d = 3\`== (Directory size = ==\`2³ = 8\`== slots)
• Local Depths: \`B0a (d′=3)\`, \`B0b (d′=3)\`, \`B0_new (d′=2)\`, \`B1 (d′=1)\` (notice \`B1\` is shared by \`2^(3−1) = 4\` directory slots!)`,
        shortcut: 'মনে রাখার সূত্র: যেকোনো বাকেট `B` ডিরেক্টরির ঠিক **`2^(d − d′)`** টি স্লট দখল করে! `d′ < d` হলে **শুধু Bucket Split** (Directory ডাবল হয় না!), আর `d′ = d` হলে **Directory Doubling**!'
      }
    ],
    setterTraps: [
      'Rotational Latency ½-rev ফাঁদ: পরীক্ষায় "7200 RPM" দেখেই অনেকে পুরো এক ঘূর্ণন (`8.33 ms`) যোগ করে দেয়! গড় Rotational Latency সবসময় **অর্ধেক ঘূর্ণন (`½ rev = 4.17 ms`)**।',
      'Secondary Sparse Index ফাঁদ: "কোনো unordered কলামের ওপর Sparse Secondary Index তৈরি করা যাবে কি?" — **কখনোই না!** Sparse Index কেবল তখনই কাজ করে যখন ডেটা ফাইলটি ওই কলাম অনুযায়ী Sorted থাকে (Primary বা Clustering)!',
      'B-Tree বনাম B+-Tree Order `p` ফাঁদ: B-Tree-তে **`P_r` (data pointer) প্রতিটি Internal ও Leaf নোডে** থাকে, কিন্তু B+-Tree-তে **Internal নোডে কোনো `P_r` নেই** (কেবল `P_b` ও `K`) — এবং Leaf নোডে ১টি extra `P_b` (next-leaf link) বাদ দিতে ভুলবে না!',
      'B+-Tree Copy-Up বনাম Push-Up ফাঁদ: Leaf Split-এ ডান পাতার প্রথম কী **কপি** করে প্যারেন্টে যায় (পাতায় থেকে যায়!), কিন্তু Internal Split-এ মাঝের কী **পুশ** করে উপরে ওঠে (নিচের internal নোডে থাকে না!)।',
      'Bitmap Index in OLTP ফাঁদ: Bitmap Index দ্রুত বলে অনেকে ভাবে হাই-ট্রানজেকশন কোর ব্যাংকিং অ্যাকাউন্ট টেবিলেও ব্যবহার করা সেরা — ভয়ংকর ভুল! Low-cardinality + Read-mostly **OLAP**-েই কেবল Bitmap সেরা; OLTP-তে update lock contention হয়!',
      'Extendible Hashing Always-Double ফাঁদ: বাকেট উপচে পড়লেই Directory দ্বিগুণ হয় না! যদি **`d′ < d` (Local Depth < Global Depth)** হয়, তবে কেবল ওই বাকেটটি split হয় — Directory অপরিবর্তিত থাকে!'
    ],
    uncommonFramework: 'স্টোরেজ ও ইনডেক্সিংয়ের যেকোনো আনকমন সংখ্যাত্মক বা ডিজাইন প্রশ্নে ৫-ধাপের নিরাপদ পদ্ধতি:\n১) **ইউনিট এক করো**: সবসময় `B, R, K, P_b, P_r` বাইটে (1 KB = 1024 B!), এবং সময় মিলিসেকেন্ডে (ms) কনভার্ট করো।\n২) **সঠিক রাউন্ডিং**: Blocking factor `bfr` এবং B/B+-Tree অর্ডার `p, p_leaf` সবসময় **FLOOR `⌊·⌋`** (ব্লক উপচে পড়া যাবে না!); আর মোট ব্লক সংখ্যা `b` এবং লেভেল `t` সবসময় **CEILING `⌈·⌉`**!\n৩) **Index টাইপ ও `N₁`**: ফাইল sorted + unique → Primary Sparse (`N₁ = b_data`); sorted + dup → Clustering Sparse (`N₁ = distinct`); unsorted → Secondary Dense (`N₁ = r`)।\n৪) **B-Tree vs B+-Tree**: সমীকরণটি প্রথমে লিখে নিয়ে (কোন নোডে `P_r` আছে আর কোথায় extra `P_b` আছে!) মান বসাও, শেষে `p` এবং `p+1` দুটোই বসিয়ে সাইজ যাচাই করো!\n৫) **ডায়নামিক হ্যাশিং ও Bitmap**: Extendible-এ সর্বদা `d′ vs d` চেক করো; Linear-এ `next` split pointer ট্র্যাক করো; আর OLAP low-cardinality হলে Bitmap, range/point OLTP হলে B+-Tree ও exact equality হলে Hash নির্বাচন করো।',
    mcqs: [
      {
        q: 'What is the average rotational latency of a 7200 RPM hard disk drive?',
        options: ['2.08 ms', '4.17 ms', '8.33 ms', '16.67 ms'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '1 full revolution = `[[60|7200]] s = 8.33 ms`। গড় rotational latency = **½ revolution** = `[[8.33|2]]` = ==4.17 ms==।'
      },
      {
        q: 'A file has 50,000 records of 150 bytes each stored unspanned in 4096-byte blocks. What is the blocking factor (bfr) and number of blocks?',
        options: ['bfr = 27, blocks = 1,852', 'bfr = 28, blocks = 1,786', 'bfr = 27, blocks = 1,851', 'bfr = 26, blocks = 1,924'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`bfr = ⌊[[4096|150]]⌋ = ⌊27.306⌋ = 27`। মোট ব্লক `b = ⌈[[50,000|27]]⌉ = ⌈1851.85⌉ = 1,852`। সঠিক উত্তর: ==bfr = 27, blocks = 1,852=='
      },
      {
        q: 'How many wasted bytes per block remain in the unspanned setup of B = 4096 B and R = 150 B?',
        options: ['27 bytes', '46 bytes', '104 bytes', '150 bytes'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'মোট ব্যবহৃত = `bfr × R = 27 × 150 = 4,050 B`। অপচয় = `4,096 − 4,050` = ==46 bytes==।'
      },
      {
        q: 'Which index type is ALWAYS Dense (never Sparse)?',
        options: ['Primary Index', 'Clustering Index', 'Secondary Index', 'Multi-level L2 Index'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '**==Secondary Index==** একটি unsorted (non-ordering) কলামের ওপর তৈরি হয়, তাই প্রতিটি রেকর্ডের জন্যই ১টি এন্ট্রি থাকা বাধ্যতামূলক — এটি কখনোই Sparse হতে পারে না!'
      },
      {
        q: 'Given B = 512 B, search key K = 9 B, block pointer P_b = 6 B, and record pointer P_r = 7 B, what is the maximum INTERNAL order `p` of a B+-Tree?',
        options: ['24', '31', '34', '56'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'B+-Tree Internal নোডে কোনো `P_r` নেই: `p·P_b + (p−1)·K ≤ B` ⇒ `6p + 9(p−1) ≤ 512` ⇒ `15p ≤ 521` ⇒ `p = ⌊521/15⌋` = ==34==। (24 হলো B-Tree, আর 31 হলো B+-Tree Leaf!)।'
      },
      {
        q: 'For the same parameters (B = 512, K = 9, P_b = 6, P_r = 7), what is the maximum order `p` of a standard B-Tree?',
        options: ['22', '24', '31', '34'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'B-Tree-তে প্রতিটি নোডে `P_r` থাকে: `6p + 16(p−1) ≤ 512` ⇒ `22p ≤ 528` ⇒ `p` = ==24==।'
      },
      {
        q: 'Why do modern RDBMS engines (PostgreSQL, MySQL InnoDB, Oracle) prefer B+-Trees over B-Trees?',
        options: ['B+-Trees allow duplicate keys only', 'B+-Trees keep data pointers only in linked leaves, giving higher fan-out, shorter height, and fast range scans', 'B+-Trees take less memory in leaf nodes', 'B+-Trees never need node splitting'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'B+-Tree-এর Internal নোডে ডেটা পয়েন্টার না থাকায় **Fan-out বেশি ও উচ্চতা কম**, এবং পাতাগুলো লিংকড লিস্টে যুক্ত থাকায় **Range Query অসাধারণ দ্রুত**! সঠিক উত্তর: ==B+-Trees keep data pointers only in linked leaves, giving higher fan-out, shorter height, and fast range scans=='
      },
      {
        q: 'During a B+-Tree LEAF node split, what happens to the separator key sent to the parent node?',
        options: ['It is deleted from both leaves', 'It is moved (pushed up) and removed from the leaf', 'It is copied up (remains in the right leaf too)', 'It is placed in the root only'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সব ডেটা পয়েন্টার পাতায় থাকা বাধ্যতামূলক বলে **Leaf Split-এ কী-টি ==copied up== হয়** (ডান পাতাতেও থাকে, প্যারেন্টেও কপি যায়!)। কেবল Internal Split-এ *push up* হয়!'
      },
      {
        q: 'How many Primary (or Clustering) indexes can a single database table have at most?',
        options: ['0', '1', '2', 'Unlimited'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'একটি টেবিলের ফিজিক্যাল রেকর্ডগুলো একসাথে কেবল **==১টি==** ক্রমে (ordering field) সাজানো থাকতে পারে! তাই Primary বা Clustering Index সর্বোচ্চ ১টি (কিন্তু Secondary Index অনেকগুলো হতে পারে)।'
      },
      {
        q: 'In Extendible Hashing with Global Depth `d = 4`, a bucket has Local Depth `d′ = 2`. How many directory entries point to this bucket?',
        options: ['1', '2', '4', '8'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'ডিরেক্টরি স্লট সংখ্যা = `2^(d − d′) = 2^(4 − 2) = 2²` = ==4==।'
      },
      {
        q: 'In Extendible Hashing, when a bucket overflows and its Local Depth `d′` is STRICTLY LESS than Global Depth `d` (`d′ < d`), what happens?',
        options: ['The directory doubles immediately', 'Only the overflowing bucket splits; directory size stays unchanged', 'All buckets in the file merge', 'An overflow chain is permanently appended'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`d′ < d` হলে ওই বাকেটটি আগে থেকেই একাধিক ডিরেক্টরি এন্ট্রি শেয়ার করছে — তাই **==only the overflowing bucket splits; directory size stays unchanged==** (`d′` কেবল ১ বাড়ে)!'
      },
      {
        q: 'Which index structure is BEST suited for an OLAP column like `Gender` or `AccountStatus` (very low cardinality) with heavy `AND`/`OR` filtering?',
        options: ['Primary Sparse Index', 'Static Hash Index', 'Bitmap Index', 'Clustered B-Tree on Gender'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'কম Cardinality ও Read-mostly `AND/OR` ফিল্টারিংয়ে CPU বিটওয়াইজ অপারেশনযুক্ত **==Bitmap Index==** সবচেয়ে দ্রুত ও কম্প্যাক্ট!'
      },
      {
        q: 'What is a "Covering Index" (used for Index-Only Scan)?',
        options: ['An index covering every table in the database', 'An index containing all columns referenced by a query so the base table heap is never accessed', 'A backup copy of the primary key', 'A hash index over encrypted columns'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'কোয়েরির `SELECT`, `WHERE` ও `ORDER BY`-এর সব কলাম একটি ইনডেক্সেই থাকলে টেবিল ডেটা পেজ না পড়েই সরাসরি ইনডেক্স থেকে উত্তর মেলে — একেই **==Covering Index==** বলে!'
      },
      {
        q: 'If a B+-Tree index fan-out (index blocking factor) is `bfrᵢ = 100`, what is the maximum number of leaf entries searchable in 3 index levels (height = 3 levels: root, L1, leaf)?',
        options: ['10,000', '100,000', '1,000,000', '10,000,000'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সর্বোচ্চ ক্ষমতা = `bfrᵢ^3 = 100 × 100 × 100` = ==1,000,000== (১০ লাখ!) মাত্র ৩টি পেজ পড়েই!'
      },
      {
        q: 'Which file organization has the worst performance for Range Queries (`WHERE Salary BETWEEN 30000 AND 60000`)?',
        options: ['B+-Tree Index', 'Sorted Sequential File', 'Hash File Organization', 'Clustered Primary File'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'হ্যাশ ফাংশন কী-এর ক্রম (order) ধ্বংস করে দেয়! তাই রেঞ্জ কোয়েরিতে **==Hash File Organization==** পুরো ফাইল স্ক্যান করতে বাধ্য হয়।'
      },
      {
        q: 'In Linear Hashing, which bucket is split when an overflow occurs in any bucket?',
        options: ['Always the overflowing bucket', 'The bucket pointed to by the `next` split pointer', 'The bucket with the fewest records', 'Bucket 0 always'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Linear Hashing-এর বৈশিষ্ট্যই হলো এটি ডিরেক্টরি ছাড়া ক্রমান্বয়ে বাকেট split করে — যেকোনো ওভারফ্লোতে **`next` split pointer-এর বাকেটটিই** split হয় (আর ওভারফ্লো হওয়া বাকেটে অস্থায়ী overflow page লাগে)! সঠিক উত্তর: ==The bucket pointed to by the `next` split pointer=='
      },
      {
        q: 'In MySQL InnoDB, a Secondary Index leaf node stores the Secondary Key together with:',
        options: ['The physical disk cylinder address', 'The full table row copy', 'The Primary Key value (causing a second lookup if non-covering)', 'A bitmap vector'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'InnoDB হলো Clustered (Index-Organized Table)। সেখানে Secondary Index পাতায় থাকে **`<SecondaryKey, PrimaryKey>`** — যাতে পেজ স্প্লিটে রেকর্ড সরলেও Secondary Index আপডেট করতে না হয়!'
      },
      {
        q: 'Which disk access component usually takes the SMALLEST fraction of time when reading a single 4 KB random block from a 7200 RPM HDD?',
        options: ['Seek Time', 'Rotational Latency', 'Transfer Time', 'Seek + Rotational Latency'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Seek ≈ 8 ms ও Rotational Latency ≈ 4.17 ms-এর তুলনায় একটি 4 KB ব্লকের **==Transfer Time==** মাত্র ≈ 0.04 ms (১% এরও কম!)।'
      },
      {
        q: 'For a B+-Tree leaf node (block B = 1024 B, K = 10 B, P_r = 6 B, P_b = 8 B), what is the exact `p_leaf`?',
        options: ['62', '63', '64', '128'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Leaf সমীকরণ: `p_leaf·(K + P_r) + P_b ≤ B` ⇒ `16·p_leaf + 8 ≤ 1024` ⇒ `16·p_leaf ≤ 1016` ⇒ `p_leaf = ⌊1016/16⌋ = ⌊63.5⌋` = ==63==।'
      },
      {
        q: 'What is the main advantage of Spanned over Unspanned record organization?',
        options: ['Faster single-record retrieval always', 'Eliminates wasted space per block and supports records larger than block size B', 'Eliminates all index overhead', 'Enables range queries on hash files'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Spanned রেকর্ড ব্লকের শেষের ফাঁকা জায়গা পূর্ণ ব্যবহার করে এবং **`R > B`** আকারের বড় রেকর্ড সংরক্ষণ করতে পারে (যদিও একটি রেকর্ড পড়তে কখনো ২টি ব্লক লাগতে পারে)। সঠিক উত্তর: ==Eliminates wasted space per block and supports records larger than block size B=='
      }
    ],
    written: [
      {
        q: 'Derive the exact node order formulas for (a) a B-Tree node, (b) a B+-Tree Internal node, and (c) a B+-Tree Leaf node. Then calculate all three orders for block size B = 4096 B, key K = 12 B, block pointer P_b = 8 B, and record pointer P_r = 10 B. Compute the maximum number of records in a 3-level B+-Tree.',
        marks: 15,
        diagram: 'fig-db-btree-index',
        framework: '১) ৩টি নোডের মেমোরি লেআউট ও অসমতা ডেরিভেশন → ২) মান বসিয়ে `floor` হিসাব → ৩) `p` ও `p+1` যাচাই → ৪) 3-level সর্বোচ্চ রেকর্ড সংখ্যা',
        modelAnswer: `Step 1 (Derivations):
• **(a) B-Tree Node** (\`p\`টি \`P_b\`, \`p−1\`টি \`(K, P_r)\`):
  \`p·P_b + (p − 1)(K + P_r) ≤ B\` ⇒ ==\`p = ⌊[[B + K + P_r|P_b + K + P_r]]⌋\`==
• **(b) B+-Tree Internal Node** (\`p\`টি \`P_b\`, \`p−1\`টি \`K\`, কোনো \`P_r\` নেই!):
  \`p·P_b + (p − 1)·K ≤ B\` ⇒ ==\`p = ⌊[[B + K|P_b + K]]⌋\`==
• **(c) B+-Tree Leaf Node** (\`p_leaf\`টি \`(K, P_r)\` + ১টি next-leaf \`P_b\`):
  \`p_leaf·(K + P_r) + P_b ≤ B\` ⇒ ==\`p_leaf = ⌊[[B − P_b|K + P_r]]⌋\`==

Step 2 (Plug in \`B = 4096, K = 12, P_b = 8, P_r = 10\`):
• **B-Tree \`p\`**: \`⌊(4096 + 22) / (8 + 22)⌋ = ⌊4118 / 30⌋\` = ==**137**==
  Verify: \`137(8) + 136(22) = 1096 + 2992 = 4088 ≤ 4096\` ✓
• **B+-Tree Internal \`p\`**: \`⌊(4096 + 12) / (8 + 12)⌋ = ⌊4108 / 20⌋\` = ==**205**==
  Verify: \`205(8) + 204(12) = 1640 + 2448 = 4088 ≤ 4096\` ✓
• **B+-Tree Leaf \`p_leaf\`**: \`⌊(4096 − 8) / (12 + 10)⌋ = ⌊4088 / 22⌋\` = ==**185**==
  Verify: \`185(22) + 8 = 4070 + 8 = 4078 ≤ 4096\` ✓

Step 3 (Max Records in 3-Level B+-Tree — Root + L1 Internal + Leaf):
\`Max leaves = 205 × 205 = 42,025\`
\`Max records = 42,025 × 185\` = ==**7,774,625 records**== (≈ 7.77 million rows in just 3 page reads!)`
      },
      {
        q: 'Compare Primary, Clustering, and Secondary Indexes (with Dense vs Sparse distinction). For `r = 100,000` records (`R = 160 B`, `B = 4096 B`, `K = 12 B`, `P_b = 8 B`), compute the exact index blocks and search I/O cost for (a) Primary Multi-Level Index vs (b) Secondary Dense Multi-Level Index.',
        marks: 10,
        framework: '১) ৩ ধরনের ইনডেক্সের তুলনা → ২) `bfr`, `b_data`, `bfr_i` নির্ণয় → ৩) Primary Sparse ও Secondary Dense স্তর ও I/O হিসাব',
        modelAnswer: `Step 1 (Conceptual Distinction):
• **Primary Index**: Sorted + **Unique** ordering key ⇒ **Sparse** (1 entry per data block). Max 1 per table.
• **Clustering Index**: Sorted + **Non-key** (duplicate) ordering field ⇒ **Sparse** (1 entry per distinct value).
• **Secondary Index**: **Unordered** field ⇒ **Dense** (1 entry per record). Many per table.

Step 2 (Block Parameters):
• Data \`bfr = ⌊4096 / 160⌋ = 25\` rec/block
• Data blocks \`b_data = ⌈100,000 / 25⌉ = 4,000\` blocks
• Index entry size \`= 12 + 8 = 20 B\` ⇒ \`bfr_i = ⌊4096 / 20⌋ = 204\` entries/block

Step 3 (Multi-Level Calculations):
• **(a) Primary (Sparse)**:
  – L1: \`⌈4,000 / 204⌉ = 20\` blks | L2 (Root): \`⌈20 / 204⌉ = 1\` blk
  – Total Index Blocks = ==**21 blocks**== | Search Cost = \`2 + 1\` = ==**3 Block I/Os**==
• **(b) Secondary (Dense, block ptrs)**:
  – L1: \`⌈100,000 / 204⌉ = 491\` blks | L2: \`⌈491 / 204⌉ = 3\` blks | L3 (Root): \`⌈3 / 204⌉ = 1\` blk
  – Total Index Blocks = ==**495 blocks**== | Search Cost = \`3 + 1\` = ==**4 Block I/Os**==`
      },
      {
        q: 'Why do virtually all major DBMSs (Oracle, SQL Server, PostgreSQL, MySQL InnoDB) use B+-Trees instead of plain B-Trees? Give 4 concrete architectural reasons and contrast Leaf Split vs Internal Split.',
        marks: 10,
        framework: '১) ৪টি প্রধান স্থাপত্যগত কারণ (Fan-out, Range Scan, Uniform Cost, Concurrency) → ২) Leaf Split (Copy Up) vs Internal Split (Push Up) → ৩) InnoDB Clustered নোট',
        modelAnswer: `Step 1 (4 Reasons DBMSs Prefer B+-Tree over B-Tree):
1. **Higher Fan-out & Shorter Height**: B+-Tree-এর Internal নোডে \`P_r\` (record pointer) থাকে না, ফলে একই 4KB/8KB পেজে অনেক বেশি রাউটিং কী ধরে → গাছের উচ্চতা কম → কম Disk I/O!
2. **Ultra-Fast Range & ORDER BY Scans**: সব কী সাজানো অবস্থায় **Doubly-Linked Leaf Nodes**-এ থাকে। \`BETWEEN 100 AND 5000\` কোয়েরিতে একবার পাতায় নেমেই Sequential pointer ধরে এগিয়ে যাওয়া যায় (B-Tree-তে বারবার parent-এ ফিরে যেতে হয়!)।
3. **Uniform Search Time & Cache Efficiency**: সব ডেটা কেবল পাতায় থাকায় প্রতিটি লুকআপ সমান \`h\` I/O নেয়, এবং ছোট Internal নোডগুলো পুরোপুরি **Buffer Pool (RAM)**-এ ফিট করে।
4. **Simpler Concurrency (Latch Crabbing)**: সব মডিফিকেশন পাতায় সীমাবদ্ধ থাকায় এবং internal routing keys সহজেই read-shared থাকায় প্যারালাল লকিং অনেক দক্ষ।

Step 2 (Leaf Split vs Internal Split):
• **Leaf Split (Copy Up)**: পূর্ণ পাতা ২ ভাগ হলে ডান পাতার প্রথম কী-টি পাতাতেই রেখে তার **একটি কপি** প্যারেন্টে পাঠানো হয়।
• **Internal Split (Push Up)**: পূর্ণ Internal নোড ২ ভাগ হলে ঠিক মাঝের কী-টি নিচে থাকে না — সরাসরি **উপরে উঠে** প্যারেন্টে চলে যায়!

Step 3 (InnoDB Note):
MySQL InnoDB-তে Primary Key B+-Tree পাতাতেই সরাসরি পুরো টেবিল সারি রাখে (**Index-Organized / Clustered Table**), আর Secondary Index পাতায় রাখে কেবল \`<SecKey, PrimaryKey>\`।`
      },
      {
        q: 'Compare Extendible Hashing and Linear Hashing in detail (structure, split trigger, worst-case behavior, range queries). Also explain when a Bitmap Index outperforms a B+-Tree and why it is avoided in high-write OLTP systems.',
        marks: 10,
        framework: '১) Extendible বনাম Linear Hashing তুলনা (d/d′, next pointer, overflow) → ২) উভয়ের Range Query সীমাবদ্ধতা → ৩) Bitmap Index-এর OLAP সুবিধা ও OLTP lock contention',
        modelAnswer: `Step 1 (Extendible Hashing vs Linear Hashing):
• **Directory**: Extendible ব্যবহার করে **\`2^d\` আকারের একটি Directory** (Global Depth \`d\`, প্রতি বাকেটে Local Depth \`d′ ≤ d\`); Linear Hashing-এর **কোনো Directory নেই** (কেবল \`next\` split pointer ও round \`i\`)।
• **Split Trigger**: Extendible-এ **যে বাকেট উপচে পড়ে সেটিই** split হয় (\`d′ < d\` হলে শুধু বাকেট split; \`d′ = d\` হলে Directory দ্বিগুণ!)। Linear-এ **যেকোনো বাকেটে overflow হলেই \`next\` পয়েন্টারের বাকেটটি** split হয় (overflow হওয়া বাকেটটিতে সাময়িক overflow page জুড়ে দেওয়া হয়)।
• **Skew & Growth**: Extendible-এ skewed ডেটায় Directory হঠাৎ বিশাল হয়ে যেতে পারে; Linear ধীরে ধীরে মসৃণভাবে বাড়ে (নো-স্পাইক!), কিন্তু কিছু overflow chain তৈরি হতে পারে।
• **Range Queries**: উভয় হ্যাশিংয়েই অর্ডার নষ্ট হয়ে যায় বলে **Range Query অকার্যকর** (B+-Tree অপরিহার্য)।

Step 2 (Bitmap Index: OLAP Winner vs OLTP Loser):
• **কখন সেরা**: **কম Cardinality** কলাম (যেমন \`Gender, BranchDivision, AccountStatus\`) এবং **জটিল \`AND/OR/NOT\` বিশ্লেষণী কোয়েরি** — বিটম্যাপে দ্রুত CPU bitwise অপারেশন ও Run-Length Encoding (RLE) কমপ্রেশন কাজ করে।
• **কেন OLTP-তে বর্জন**: একটি ছোট বিটম্যাপ ব্লকে হাজারো সারির বিট একসাথে থাকে। ফলে দুটি ভিন্ন গ্রাহকের স্ট্যাটাস একসাথে আপডেট করতে গেলেই **পুরো বিটম্যাপ ব্লকে Lock Contention** তৈরি হয়ে উচ্চ-কনকারেন্সি ব্যাংকিং ট্রানজেকশন ধীর হয়ে যায়!`
      }
    ]
  }
];

module.exports = CHAPTERS_5_TO_7;
