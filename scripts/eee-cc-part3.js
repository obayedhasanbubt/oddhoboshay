// 📡 Communication, Control Systems & Microprocessor (8085/8086) — Part 3: Chapters 8 to 10 (Book 5 of 6)
// BCS Technical EEE 200 Written + BUET / BTCL / CAAB / PGCB / BPDB AE
// Reference: Norman S. Nise, Katsuhiko Ogata, B.C. Kuo, Ramesh S. Gaonkar, Douglas V. Hall, A.K. Ray & Muhammad Ali Mazidi

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: PID Controllers, Lead-Lag Compensators & State-Space Analysis
  // =========================================================================
  {
    id: 'eee-cc-ch8-pid-compensators-statespace',
    title: 'Chapter 8: PID Controllers, Lead-Lag Compensators & State-Space Analysis (STM, Controllability & Observability)',
    textbook: 'Norman S. Nise (Ch. 9 & 12: Compensators & State Space) • Katsuhiko Ogata (Ch. 8–10: PID, State-Space & Pole Placement) • B.C. Kuo • BCS Technical EEE & BUET/BTCL/CAAB/PGCB/BPDB AE Vault',
    basicsBn: 'কন্ট্রোল সিস্টেম ডিজাইনের দুটি প্রধান স্তম্ভ হলো Classical Frequency/Root-Locus Compensation (P, PI, PD, PID কন্ট্রোলার ও Lead-Lag Compensator) এবং Modern State-Space Analysis (State Equations, State Transition Matrix, Eigenvalues, Controllability ও Observability)। শিল্পক্ষেত্রে ব্যবহৃত ৯০%-এর বেশি কন্ট্রোল লুপই PID ভিত্তিক, যেখানে K_p গতি বাড়ায় কিন্তু স্থায়ী ত্রুটি (e_ss) পুরোপুরি শূন্য করে না, K_i টাইপ-নম্বর বাড়িয়ে e_ss শূন্য করে কিন্তু ওভারশুট ও অস্থিতিশীলতা বাড়ায়, আর K_d ড্যাম্পিং বাড়িয়ে ওভারশুট ও সেটলিং সময় কমায়। অন্যদিকে স্টেট-স্পেস পদ্ধতি MIMO (Multi-Input Multi-Output) ও প্রাথমিক শর্তযুক্ত সিস্টেম বিশ্লেষণে অপরিহার্য। BCS Technical Written, BUET, BTCL, CAAB, PGCB ও BPDB AE পরীক্ষায় Ziegler-Nichols টিউনিং, Lead কম্পেনসেটরের sin φ_m = (1−α)/(1+α), ট্রান্সফার ফাংশন G(s) = C(sI−A)⁻¹B + D, STM Φ(t) = e^(At) নির্ণয় এবং Kalman Rank Test (Q_c, Q_o) থেকে প্রতি বছরই সরাসরি গাণিতিক প্রশ্ন আসে।',
    sections: [
      {
        heading: 'P, PI, PD & PID Controllers: Action, Time-Domain Effects & Practical Implementation',
        body: 'একটি ক্লোজড-লুপ ফিডব্যাক সিস্টেমে ত্রুটি সিগন্যাল e(t) = r(t) − y(t) গ্রহণ করে কন্ট্রোল ইনপুট u(t) তৈরির জন্য তিনটি মৌলিক ক্রিয়া—Proportional (P), Integral (I) ও Derivative (D)—ব্যবহার করা হয়। সমান্তরাল আকারে G_c(s) = K_p + K_i/s + K_d s এবং আদর্শ (ISA) আকারে G_c(s) = K_p(1 + 1/(T_i s) + T_d s), যেখানে K_i = K_p/T_i এবং K_d = K_p T_d।',
        diagram: 'fig-ctrl-pid-statespace',
        diagramCaption: 'Parallel PID Controller Architecture & Modern State-Space Vector Model (ẋ = Ax + Bu, y = Cx + Du)',
        bullets: [
          '**Proportional (P) কন্ট্রোলার (`u = K_p e`):** লুপ গেইন বৃদ্ধি করে রাইজ টাইম `t_r` দ্রুত কমায় এবং স্টেডি-স্টেট এরর `e_ss` হ্রাস করে, কিন্তু টাইপ-০ সিস্টেমে `e_ss` কখনো শূন্য করতে পারে না (অবশিষ্ট ত্রুটিই হলো Offset)। অতিরিক্ত `K_p` ওভারশুট `M_p` বাড়ায় ও মার্জিনাল সিস্টেমকে অস্থিতিশীল করে তোলে।',
          '**Integral (I) কন্ট্রোলার (`u = K_i ∫e dt`, মূলে একটি পোল `s = 0`):** সিস্টেমের Type-number এক ধাপ বাড়ায়, ফলে Type-0 প্ল্যান্টেও স্টেপ ইনপুটের `e_ss = 0` নিশ্চিত করে! তবে মূলবিন্দুতে পোল যোগ করায় `-90°` ফেজ ল্যাগ সৃষ্টি হয়, যা রুট-লোকাস ডানদিকে ঠেলে দিয়ে `M_p` বাড়ায় ও স্টেবিলিটি মার্জিন কমায়।',
          '**Derivative (D) কন্ট্রোলার (`u = K_d de/dt`, একটি জিরো যোগ করে):** ত্রুটির পরিবর্তনের হার দেখে ভবিষ্যৎ ত্রুটির পূর্বাভাস দেয় (Anticipatory Control) এবং ড্যাম্পিং `ζ` বাড়িয়ে `M_p` ও `t_s` কমায়। কিন্তু এটি `e_ss` কমায় না এবং স্থির ত্রুটিতে কোনো আউটপুট না দেওয়ায় এককভাবে ব্যবহৃত হয় না।',
          '**PI বনাম PD বনাম PID সমন্বয়:** `PI` (একটি পোল ও একটি জিরো, ল্যাগ-ধর্মী) `e_ss` শূন্য করে কিন্তু ট্রানজিয়েন্ট ধীর করে; `PD` (লিড-ধর্মী) ট্রানজিয়েন্ট স্পিড ও ড্যাম্পিং বাড়ায় কিন্তু `e_ss` দূর করে না; আর `PID` (মৌলবিন্দুতে ১টি পোল + ২টি জিরো) একই সাথে দ্রুত রাইজ টাইম, কম ওভারশুট এবং শূন্য স্টেডি-স্টেট ত্রুটি প্রদান করে।',
          '**ব্যবহারিক সমস্যা — Integral Windup ও Derivative Kick:** অ্যাকচুয়েটর স্যাচুরেশনে থাকলে ত্রুটি জমতে জমতে ইন্টিগ্রেটর বিশাল মান ধারণ করে—একে **Integral Windup** বলে (সমাধান: Anti-windup clamping বা Back-calculation)। আর সেটপয়েন্ট `r(t)` হঠাৎ স্টেপ পরিবর্তন হলে `de/dt` অসীম স্পাইক তৈরি করে—একে **Derivative Kick** বলে (সমাধান: ডেরিভেটিভ কেবল আউটপুট `-K_d dy/dt`-এর ওপর প্রয়োগ করা এবং লো-পাস ফিল্টার `K_d s / (1 + τ_f s)` ব্যবহার করে হাই-ফ্রিকোয়েন্সি নয়েজ কমানো)।',
          '**অপ-অ্যাম্প (Op-Amp) বাস্তবায়ন:** একটি ইনভার্টিং অপ-অ্যাম্প সার্কিটে কেবল `R` দিলে P, ফিডব্যাকে `C` দিলে I, ইনপুটে `C` দিলে D, ফিডব্যাকে `R-C` সিরিজে দিলে PI এবং ইনপুটে `R-C` সমান্তরালে দিলে PD কন্ট্রোলার তৈরি হয়।'
        ]
      },
      {
        heading: 'Ziegler-Nichols Tuning Rules: Reaction Curve (Method 1) & Ultimate Gain (Method 2)',
        body: 'প্ল্যান্টের সঠিক গাণিতিক ট্রান্সফার ফাংশন জানা না থাকলে পরীক্ষামূলক ডেটা থেকে PID প্যারামিটার (`K_p, T_i, T_d`) নির্ধারণের সবচেয়ে জনপ্রিয় দুটি নিয়ম হলো **Ziegler-Nichols (Z-N) Method 1 (Process Reaction Curve)** এবং **Method 2 (Ultimate Gain / Continuous Cycling Method)**।',
        bullets: [
          '**Method 1 (Open-Loop Step Response / S-Shaped Curve):** যদি প্ল্যান্টে কোনো ইন্টিগ্রেটর বা ডমিন্যান্ট কমপ্লেক্স পোল না থাকে, তবে ইউনিট স্টেপ ইনপুটে আউটপুট S-আকৃতির হয়। ইনফ্লেকশন বিন্দুতে স্পর্শক টেনে দুটি প্যারামিটার পাওয়া যায়: **Delay Time `L`** এবং **Time Constant `T`**।',
          '**Method 1 ফর্মুলা (লক্ষ্য ~25% ওভারশুট, 1/4 Decay Ratio):** `P`: `K_p = T/L` | `PI`: `K_p = 0.9(T/L), T_i = L/0.3 = 3.33L` | `PID`: `K_p = 1.2(T/L), T_i = 2L, T_d = 0.5L`।',
          '**Method 2 (Closed-Loop Ultimate Gain `K_u` ও Ultimate Period `P_u`):** প্রথমে `T_i = ∞` ও `T_d = 0` রেখে কেবল `K_p` বাড়ানো হয় যতক্ষণ না ক্লোজড-লুপ আউটপুট স্থায়ী সম-বিস্তারের দোলন (Sustained Oscillation) শুরু করে। এই ক্রিটিক্যাল গেইনই **`K_u` (Critical Gain `K_cr`)** এবং দোলনের পর্যায়কালই **`P_u` (Critical Period `P_cr`)** (যা Routh-Hurwitz অক্সিলিয়ারি সমীকরণ থেকেও বের করা যায়!)।',
          '**Method 2 ফর্মুলা (BUET/BCS Favorite!):** `P`: `K_p = 0.5 K_u` | `PI`: `K_p = 0.45 K_u, T_i = P_u/1.2` | `PID`: `K_p = 0.6 K_u, T_i = 0.5 P_u, T_d = 0.125 P_u`। খেয়াল করুন, `T_i = 4 T_d` এবং `K_i = K_p/T_i`, `K_d = K_p T_d`!',
          '**Z-N টিউনিংয়ের সীমাবদ্ধতা:** এটি ~25%–50% উচ্চ ওভারশুট দেয় (Quarter-Decay Ratio), যা সংবেদনশীল প্রসেস বা রোবটিক্সে গ্রহণযোগ্য নয়। তাই শিল্পক্ষেত্রে Z-N মানকে প্রাথমিক অনুমান (Starting Point) হিসেবে নিয়ে সূক্ষ্ম টিউনিং (Fine Tuning) বা Cohen-Coon / Tyreus-Luyben নিয়ম ব্যবহার করা হয়।'
        ]
      },
      {
        heading: 'Lead, Lag & Lead-Lag Compensators: Pole-Zero Geometry & Frequency Design',
        body: 'যখন কেবল গেইন (`K`) সমন্বয় করে ট্রানজিয়েন্ট ও স্টেডি-স্টেট দুটি স্পেসিফিকেশন একসাথে অর্জন করা যায় না, তখন প্যাসিভ RC বা অপ-অ্যাম্প নেটওয়ার্কভিত্তিক **Lead**, **Lag** অথবা **Lead-Lag Compensator** ব্যবহার করা হয়। এদের সাধারণ ট্রান্সফার ফাংশন হলো `G_c(s) = K_c (s + z)/(s + p)`।',
        bullets: [
          '**Phase-Lead Compensator (`|z| < |p|`, অর্থাৎ জিরো মূলবিন্দুর কাছে):** আকার `G_c(s) = K_c (1 + T s)/(1 + α T s)` যেখানে `0 < α < 1`, জিরো `ω_z = 1/T`, পোল `ω_p = 1/(αT)`। এটি সিস্টেমে **পজিটিভ ফেজ** যোগ করে, ফলে Phase Margin (`PM`) বৃদ্ধি পায়, ব্যান্ডউইথ বাড়ে এবং রাইজ টাইম ও সেটলিং টাইম উল্লেখযোগ্যভাবে কমে (দ্রুত রেসপন্স!)।',
          '**সর্বোচ্চ ফেজ লিড ও ফ্রিকোয়েন্সি:** `sin φ_m = (1 − α)/(1 + α)` অথবা `α = (1 − sin φ_m)/(1 + sin φ_m)`। এটি জিরো ও পোল কর্নার ফ্রিকোয়েন্সির জ্যামিতিক গড় **`ω_m = 1/(T√α) = √(ω_z ω_p)`**-এ ঘটে। একটি একক RC লিড নেটওয়ার্কে সাধারণত `α ≥ 0.05` নেওয়া হয়, তাই সর্বোচ্চ লিড `~60°–65°`-এর বেশি দেওয়া হয় না (বেশি লাগলে দুটি লিড স্টেজ ক্যাসকেড করতে হয়!)।',
          '**Lead কম্পেনসেটরের পার্শ্বপ্রতিক্রিয়া:** হাই-ফ্রিকোয়েন্সি গেইন `1/α` গুণ বৃদ্ধি পায় (`+20 log₁₀(1/α)` dB), তাই উচ্চ-কম্পাঙ্কের সেন্সর নয়েজ বিবর্ধিত হয় এবং এটি লো-ফ্রিকোয়েন্সি স্টেডি-স্টেট ত্রুটি (`K_p, K_v, K_a`) তেমন বাড়ায় না।',
          '**Phase-Lag Compensator (`|p| < |z|`, অর্থাৎ পোল মূলবিন্দুর কাছে):** আকার `G_c(s) = K_c (1 + T s)/(1 + β T s)` যেখানে `β > 1`। এটি লো-ফ্রিকোয়েন্সি গেইন বাড়িয়ে (বা হাই-ফ্রিকোয়েন্সি গেইন `1/β` গুণে নামিয়ে গেইন-ক্রসওভার ফ্রিকোয়েন্সি কমিয়ে) **স্টেডি-স্টেট এরর `e_ss` নাটকীয়ভাবে কমায়**—তাও রুট-লোকাস বা ট্রানজিয়েন্ট প্রায় অপরিবর্তিত রেখে! তবে ব্যান্ডউইথ কমায় এবং রেসপন্স কিছুটা ধীর করে।',
          '**Lead-Lag Compensator:** একটি Lead অংশ (হাই-ফ্রিকোয়েন্সিতে, ট্রানজিয়েন্ট স্পিড ও `PM` বাড়াতে) এবং একটি Lag অংশ (লো-ফ্রিকোয়েন্সিতে, `e_ss` কমাতে) সিরিজে যুক্ত করে একই সাথে দ্রুত গতি, উচ্চ স্টেবিলিটি ও অতি ক্ষুদ্র স্টেডি-স্টেট ত্রুটি পাওয়া যায়।',
          '**PID-এর সাথে সাদৃশ্য:** Lead কম্পেনসেটর অনেকটা **PD কন্ট্রোলারের** মতো (ফিল্টারযুক্ত ডেরিভেটিভ), Lag কম্পেনসেটর অনেকটা **PI কন্ট্রোলারের** মতো, এবং Lead-Lag কম্পেনসেটর অনেকটা বাস্তবসম্মত **PID কন্ট্রোলারের** মতো কাজ করে।'
        ]
      },
      {
        heading: 'State-Space Modeling: Canonical Forms, Transfer Function & Eigenvalues',
        body: 'আধুনিক কন্ট্রোল থিওরিতে একটি `n`-ক্রমের ডিফারেনশিয়াল সমীকরণকে `n`টি প্রথম-ক্রমের ডিফারেনশিয়াল সমীকরণের ভেক্টর-ম্যাট্রিক্স আকারে প্রকাশ করা হয়: **State Equation `ẋ = Ax + Bu`** এবং **Output Equation `y = Cx + Du`**। এখানে `x` হলো `n×1` স্টেট ভেক্টর (স্বাধীন শক্তি-সঞ্চয়কারী উপাদান যেমন ক্যাপাসিটর ভোল্টেজ ও ইন্ডাক্টর কারেন্ট), `u` হলো `m×1` ইনপুট, `y` হলো `p×1` আউটপুট।',
        bullets: [
          '**ম্যাট্রিক্সগুলোর মাত্রা (Dimensions):** `A` (System/State Matrix): `n × n` | `B` (Input Matrix): `n × m` | `C` (Output Matrix): `p × n` | `D` (Direct Transmission / Feedthrough Matrix): `p × m` (বেশিরভাগ strictly proper সিস্টেমে `D = 0`)।',
          '**স্টেট রিপ্রেজেন্টেশন অদ্বিতীয় নয় (Non-Uniqueness):** একটি নির্দিষ্ট ট্রান্সফার ফাংশনের জন্য অসংখ্য বৈধ স্টেট-স্পেস মডেল থাকতে পারে (সিমিলারিটি ট্রান্সফরমেশন `x = P z` দ্বারা `Ā = P⁻¹AP, B̄ = P⁻¹B, C̄ = CP, D̄ = D`), তবে ট্রান্সফার ফাংশন `G(s)` এবং **`A`-এর আইগেনভ্যালুগুলো অপরিবর্তিত থাকে!**',
          '**Phase-Variable / Controllable Canonical Form:** যদি `G(s) = (b₀)/(sⁿ + aₙ₋₁sⁿ⁻¹ + … + a₁s + a₀)` হয়, তবে `A` ম্যাট্রিক্সের সুপার-ডায়াগনাল বরাবর `1` থাকে এবং শেষ সারিতে থাকে `[-a₀, -a₁, …, -aₙ₋₁]` (নেগেটিভ চিহ্নে!)। একে Companion Form-ও বলা হয়।',
          '**Observable Canonical Form:** এটি Controllable Canonical Form-এর ডুয়াল—এখানে `A`-এর শেষ কলামে থাকে `[-a₀, -a₁, …, -aₙ₋₁]ᵀ` এবং ইনপুট `B` ম্যাট্রিক্সে থাকে লব-সহগগুলো।',
          '**স্টেট-স্পেস থেকে ট্রান্সফার ফাংশন:** শূন্য প্রাথমিক শর্তে `X(s) = (sI − A)⁻¹ B U(s)` হওয়ায় `G(s) = C(sI − A)⁻¹B + D`। এখানে `(sI − A)⁻¹ = adj(sI − A) / det(sI − A)`।',
          '**বৈশিষ্ট্যসূচক সমীকরণ ও স্টেবিলিটি:** `det(sI − A) = 0` হলো সিস্টেমের Characteristic Equation, এবং এর মূলগুলো (Eigenvalues `λ_i` of `A`) হলো ক্লোজড-লুপ পোল (কোনো পোল-জিরো ক্যান্সেলেশন না থাকলে)। সকল `λ_i`-এর বাস্তব অংশ ঋণাত্মক (`Re(λ_i) < 0`) হলে সিস্টেমটি **Asymptotically Stable**।'
        ]
      },
      {
        heading: 'State Transition Matrix (STM): Φ(t) = e^(At), Computation Methods & Properties',
        body: 'হোমোজিনিয়াস স্টেট সমীকরণ `ẋ(t) = A x(t)`-এর সমাধান হলো `x(t) = Φ(t) x(0)`, যেখানে **`Φ(t) = e^(At)`** হলো **State Transition Matrix (STM)**—এটি প্রাথমিক স্টেট `x(0)`-কে `t` সময়ের স্টেট `x(t)`-এ রূপান্তরিত করে। সম্পূর্ণ সমাধান: `x(t) = Φ(t) x(0) + ∫₀ᵗ Φ(t − τ) B u(τ) dτ` (Zero-Input + Zero-State Response)।',
        bullets: [
          '**ল্যাপ্লাস ট্রান্সফর্ম পদ্ধতি (সর্বোচ্চ জনপ্রিয়!):** `Φ(t) = L⁻¹{(sI − A)⁻¹}`। ২×২ ম্যাট্রিক্স `M = [ [a, b]; [c, d] ]`-এর ইনভার্স শর্টকাট `M⁻¹ = [ [d, -b]; [-c, a] ] / (ad − bc)` জানলে পরীক্ষায় ১ মিনিটেই `Φ(t)` বের করা যায়!',
          '**পাওয়ার সিরিজ পদ্ধতি:** `Φ(t) = e^(At) = I + At + (A²t²)/2! + (A³t³)/3! + …`। যদি `A` একটি **Nilpotent** বা সহজ ডায়াগনাল ম্যাট্রিক্স হয় (`A^k = 0`), তবে এই সিরিজ মাত্র ২–৩ পদেই শেষ হয়ে যায়!',
          '**Cayley-Hamilton থিওরেম:** প্রতিটি বর্গ ম্যাট্রিক্স নিজের বৈশিষ্ট্যসূচক সমীকরণকে সিদ্ধ করে, তাই যেকোনো উচ্চ ঘাত বা `e^(At)`-কে `n`টির কম পদের বহুপদী `α₀(t)I + α₁(t)A + … + αₙ₋₁(t)Aⁿ⁻¹` আকারে লেখা যায়।',
          '**STM-এর ৫টি মৌলিক প্রপার্টি (BUET/MCQ Goldmine!):** (১) `Φ(0) = I`, (২) `Φ⁻¹(t) = Φ(−t)`, (৩) `Φ(t₁ + t₂) = Φ(t₁)Φ(t₂)` (Semigroup Property), (৪) `dΦ(t)/dt = A Φ(t) = Φ(t) A`, এবং (৫) `[Φ(t)]^k = Φ(kt)`।',
          '**বিপরীত সম্পর্ক:** `A` ম্যাট্রিক্স অজানা থাকলেও যদি `Φ(t)` দেওয়া থাকে, তবে `A = [dΦ(t)/dt]` (evaluated at `t = 0`) নির্ণয় করে সহজেই সিস্টেম ম্যাট্রিক্স বের করা যায় (BCS/BUET-এর প্রিয় ট্রিকি প্রশ্ন!)।'
        ]
      },
      {
        heading: 'Kalman Controllability, Observability, Duality & State-Feedback Pole Placement',
        body: 'কোনো সিস্টেমের সমস্ত স্টেটকে ইনপুট `u(t)` দ্বারা সীমিত সময়ে ইচ্ছামতো পরিবর্তন করা গেলে তা **Completely Controllable**, এবং নির্দিষ্ট সময়ের আউটপুট `y(t)` পর্যবেক্ষণ করে প্রাথমিক স্টেট `x(0)` সম্পূর্ণ নির্ণয় করা গেলে তা **Completely Observable**।',
        bullets: [
          '**Kalman Controllability Test:** `n×(nm)` ম্যাট্রিক্স `Q_c = [B  AB  A²B  …  Aⁿ⁻¹B]` তৈরি করুন। যদি **`rank(Q_c) = n`** (অথবা একক ইনপুটে `det(Q_c) ≠ 0`) হয়, তবে সিস্টেমটি সম্পূর্ণ কন্ট্রোলেবল।',
          '**Kalman Observability Test:** `n×(np)` ম্যাট্রিক্স `Q_o = [Cᵀ  AᵀCᵀ  (Aᵀ)²Cᵀ  …  (Aᵀ)ⁿ⁻¹Cᵀ]` তৈরি করুন। যদি **`rank(Q_o) = n`** (অথবা একক আউটপুটে `det(Q_o) ≠ 0`) হয়, তবে সিস্টেমটি সম্পূর্ণ অবজারভেবল।',
          '**হাইডেন মোড / পোল-জিরো ক্যান্সেলেশন (Gilbert’s Rule):** ট্রান্সফার ফাংশনে কোনো পোল ও জিরো পরস্পরকে বাতিল করে দিলে (Pole-Zero Cancellation), সেই লুকানো মোডটি হয় Uncontrollable নয়তো Unobservable হয়ে যায়! একটি সিস্টেমের **Minimal Realization** তখনই সম্ভব যখন তা একই সাথে কন্ট্রোলেবল ও অবজারভেবল।',
          '**Kalman Duality Principle:** একটি সিস্টেম `(A, B, C)` কন্ট্রোলেবল হবে ঠিক তখনই যখন এর ডুয়াল সিস্টেম `(Aᵀ, Cᵀ, Bᵀ)` অবজারভেবল হবে (এবং বিপরীতভাবেও সত্য!)।',
          '**State-Feedback Pole Placement (`u = −Kx + r`):** ক্লোজড-লুপ সিস্টেম ম্যাট্রিক্স হয় `A_cl = A − BK`। সিস্টেমটি সম্পূর্ণ কন্ট্রোলেবল হলে তবেই পছন্দমতো **যেকোনো অবস্থানে** ক্লোজড-লুপ পোল স্থাপন করা সম্ভব (Ackermann’s Formula বা সহগ তুলনা করে `K` বের করা হয়)।',
          '**Luenberger State Observer:** বাস্তবে সব স্টেট ভেরিয়েবল সেন্সর দিয়ে মাপা যায় না, তাই এস্টিমেটেড স্টেট `x̂` পেতে `ẋ̂ = A x̂ + B u + L(y − C x̂)` অবজারভার ব্যবহৃত হয়; এটি ডিজাইন করা সম্ভব যদি এবং কেবল যদি `(A, C)` **Observable** হয় (এবং অবজারভারের পোলগুলো সাধারণত কন্ট্রোলারের পোলের চেয়ে ২–৫ গুণ দ্রুত রাখা হয়!)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Closed-Loop Effect of P, I, D Actions & Practical Controller Issues',
        headers: ['Action / Issue', 'Transfer Function / Math', 'Rise Time (t_r)', 'Overshoot (M_p)', 'Settling Time (t_s)', 'Steady-State Error (e_ss)', 'Key Remark / Remedy'],
        rows: [
          ['Proportional (P)', 'K_p', 'Decreases', 'Increases', 'Small change', 'Decreases (≠ 0 for Type 0)', 'Simple; leaves residual offset'],
          ['Integral (I)', 'K_i / s', 'Decreases', 'Increases', 'Increases', 'Eliminates (0 for step)', 'Raises system Type by +1; adds −90°'],
          ['Derivative (D)', 'K_d s', 'Small change', 'Decreases', 'Decreases', 'No direct effect', 'Improves damping; amplifies noise'],
          ['PI Controller', 'K_p + K_i / s', 'Decreases', 'Increases', 'Increases', 'Eliminates (zero)', 'Lag-like; common in slow flow/temp'],
          ['PD Controller', 'K_p + K_d s', 'Small decrease', 'Decreases', 'Decreases', 'Small decrease', 'Lead-like; improves transient & PM'],
          ['PID Controller', 'K_p + K_i/s + K_d s', 'Decreases', 'Decreases (tuned)', 'Decreases', 'Eliminates (zero)', 'Best all-round industrial controller'],
          ['Integral Windup', '∫e dt grows in saturation', 'Delayed recovery', 'Large overshoot', 'Very long', 'Eventually 0', 'Remedy: Anti-windup clamping'],
          ['Derivative Kick', 'K_d d(r−y)/dt spike', 'Actuator shock', 'Spike at t=0', 'Disturbed', 'Unchanged', 'Remedy: Derivative on measurement −y'],
          ['Noise Amplification', '|K_d jω| → ∞ as ω→∞', 'N/A', 'Jittery output', 'Worsens', 'Unchanged', 'Remedy: Filter K_d s / (1 + τ_f s)']
        ]
      },
      {
        title: 'Ziegler-Nichols Tuning Formulas & Lead-Lag Compensator Comparison',
        headers: ['Method / Network', 'Key Parameters', 'K_p / Form', 'T_i / Zero', 'T_d / Pole', 'Primary Effect', 'Exam / Design Note'],
        rows: [
          ['Z-N Method 1: P', 'S-curve: L, T', 'T / L', '∞', '0', 'Fast response', 'Reaction curve; no integrator plant'],
          ['Z-N Method 1: PI', 'S-curve: L, T', '0.9 (T / L)', 'L / 0.3 (3.33L)', '0', 'Zero step error', 'Quarter-decay (~25% overshoot)'],
          ['Z-N Method 1: PID', 'S-curve: L, T', '1.2 (T / L)', '2 L', '0.5 L', 'Balanced P+I+D', 'Note exact ratio T_i = 4 T_d'],
          ['Z-N Method 2: P', 'Cycling: K_u, P_u', '0.5 K_u', '∞', '0', 'Stable oscillation cut', 'Find K_u, P_u via Routh or test'],
          ['Z-N Method 2: PI', 'Cycling: K_u, P_u', '0.45 K_u', 'P_u / 1.2', '0', 'Zero step error', 'K_i = K_p / T_i = 0.54 K_u / P_u'],
          ['Z-N Method 2: PID', 'Cycling: K_u, P_u', '0.6 K_u', '0.5 P_u', '0.125 P_u', 'High-speed zero e_ss', 'K_d = K_p T_d = 0.075 K_u P_u'],
          ['Phase-Lead Network', '0 < α < 1 (|z| < |p|)', 'K_c (1+Ts)/(1+αTs)', 'z = 1/T', 'p = 1/(αT)', 'Adds +φ_m, raises BW', 'sin φ_m = (1−α)/(1+α); noisy HF'],
          ['Phase-Lag Network', 'β > 1 (|p| < |z|)', 'K_c (1+Ts)/(1+βTs)', 'z = 1/T', 'p = 1/(βT)', 'Cuts e_ss, keeps PM', 'Lowers BW; slightly slower t_s'],
          ['Lead-Lag Network', 'Lead + Lag in series', 'Product of both', 'Two zeros', 'Two poles', 'Fast + zero/low e_ss', 'Similar to practical PID']
        ]
      },
      {
        title: 'State-Space Dimensions, STM Properties & Kalman Rank Conditions',
        headers: ['Symbol / Concept', 'Expression / Definition', 'Dimension / Value', 'Physical / Control Meaning', 'Key Exam Check'],
        rows: [
          ['System Matrix A', 'ẋ = Ax + Bu', 'n × n', 'Internal natural dynamics', 'Eigenvalues = system poles'],
          ['Input Matrix B', 'ẋ = Ax + Bu', 'n × m', 'Coupling of inputs to states', 'Determines controllability with A'],
          ['Output Matrix C', 'y = Cx + Du', 'p × n', 'Combination of states measured', 'Determines observability with A'],
          ['Feedthrough Matrix D', 'y = Cx + Du', 'p × m', 'Direct input-to-output path', 'D = 0 for strictly proper G(s)'],
          ['Transfer Function', 'G(s) = C(sI − A)⁻¹B + D', 'p × m matrix', 'Zero-IC input-output relation', 'Invariant under similarity transform'],
          ['Characteristic Eq.', 'det(sI − A) = 0', 'nth degree poly', 'Roots are eigenvalues λ_i', 'Stable iff all Re(λ_i) < 0'],
          ['STM Identity', 'Φ(0) = e^(A·0)', 'I (n × n)', 'Initial state equals itself', 'Check every computed Φ(t) at t=0!'],
          ['STM Inverse & Group', 'Φ⁻¹(t) = Φ(−t); Φ(t₁+t₂)', 'Φ(t₁)Φ(t₂)', 'Time reversal & propagation', '[Φ(t)]^k = Φ(kt); dΦ/dt at t=0 gives A'],
          ['Controllability Q_c', '[B  AB  …  A^(n−1)B]', 'n × (nm)', 'Drive x(0) to target in finite t', 'Controllable iff rank(Q_c) = n'],
          ['Observability Q_o', '[Cᵀ  AᵀCᵀ  …  (Aᵀ)^(n−1)Cᵀ]', 'n × (np)', 'Reconstruct x(0) from y(t)', 'Observable iff rank(Q_o) = n']
        ]
      }
    ],
    formulas: [
      { name: 'Parallel PID Controller Transfer Function', eq: 'G_c(s) = K_p + [[K_i|s]] + K_d s' },
      { name: 'Ideal (ISA) PID Controller & Parameter Relations', eq: 'G_c(s) = K_p (1 + [[1|T_i s]] + T_d s),   K_i = [[K_p|T_i]],   K_d = K_p T_d' },
      { name: 'Phase-Lead Compensator (0 < α < 1, |z| < |p|)', eq: 'G_c(s) = K_c [[1 + T s|1 + α T s]] = [[K_c|α]] · [[s + [[1|T]]|s + [[1|α T]]]]' },
      { name: 'Maximum Phase Lead Angle & Attenuation Factor α', eq: 'sin φ_m = [[1 − α|1 + α]]   ⇒   α = [[1 − sin φ_m|1 + sin φ_m]]' },
      { name: 'Frequency of Maximum Phase Lead (Geometric Mean)', eq: 'ω_m = [[1|T √α]] = √(ω_z ω_p)' },
      { name: 'Lead Compensator Magnitude Boost at ω_m (K_c = 1)', eq: '|G_c(j ω_m)| = [[1|√α]],   Gain(dB) = 20 log_10 ([[1|√α]]) = −10 log_10 α' },
      { name: 'Linear Time-Invariant (LTI) State-Space Model', eq: 'ẋ(t) = A x(t) + B u(t),     y(t) = C x(t) + D u(t)' },
      { name: 'Transfer Function from State-Space Matrices', eq: 'G(s) = C (s I − A)^-1 B + D = [[C adj(s I − A) B|det(s I − A)]] + D' },
      { name: 'State Transition Matrix (STM) via Laplace Transform', eq: 'Φ(t) = e^(At) = L^-1 { (s I − A)^-1 } = L^-1 { [[adj(s I − A)|det(s I − A)]] }' },
      { name: 'Kalman Controllability & Observability Matrices', eq: 'Q_c = [ B  AB  …  A^(n−1)B ],    Q_o = [ Cᵀ  AᵀCᵀ  …  (Aᵀ)^(n−1)Cᵀ ]' }
    ],
    workedExamples: [
      {
        title: 'Example 8.1: Ziegler-Nichols Ultimate-Gain Tuning (P, PI & PID Parameters)',
        diagram: 'fig-ctrl-pid-statespace',
        diagramCaption: 'Parallel PID Gains Derived from Ultimate Gain K_u and Period P_u',
        problem: 'In a closed-loop process control system, proportional-only control produces sustained oscillations at critical gain K_u = 12 with period P_u = 2.0 s. Determine the Ziegler-Nichols tuning parameters (K_p, T_i, T_d, K_i, K_d) for P, PI, and PID controllers.',
        steps: `Given Data:
K_u = 12,  P_u = 2.0 s

Formula:
Ziegler-Nichols Method 2 (Ultimate Gain / Continuous Cycling):
• P:   K_p = 0.5 K_u
• PI:  K_p = 0.45 K_u,   T_i = [[P_u|1.2]],   K_i = [[K_p|T_i]]
• PID: K_p = 0.6 K_u,   T_i = 0.5 P_u,   T_d = 0.125 P_u,   K_i = [[K_p|T_i]],   K_d = K_p T_d

Step 1 (P Controller):
K_p = 0.5 × 12 = ==6==

Step 2 (PI Controller):
K_p = 0.45 × 12 = ==5.4==
T_i = [[2.0|1.2]] = ==1.667 s==
K_i = [[5.4|1.6667]] = ==3.24 s^-1==

Step 3 (PID Controller):
K_p = 0.6 × 12 = ==7.2==
T_i = 0.5 × 2.0 = ==1.0 s==
T_d = 0.125 × 2.0 = ==0.25 s==
K_i = [[7.2|1.0]] = ==7.2 s^-1==
K_d = 7.2 × 0.25 = ==1.8 s==

Check:
PID টিউনিংয়ে সর্বদা T_i = 4 T_d হয়: 4 × 0.25 = 1.0 s (Verified!).

Answer:
P: K_p = ==6== | PI: K_p = ==5.4==, K_i = ==3.24== | PID: K_p = ==7.2==, K_i = ==7.2==, K_d = ==1.8==`,
        shortcut: 'Remember Z-N Method 2 multipliers for PID: 0.6, 0.5, 0.125 (notice T_i = 4 T_d always!).'
      },
      {
        title: 'Example 8.2: Phase-Lead Compensator Design (α, T, Zero, Pole & Gain Boost)',
        diagram: 'fig-ctrl-pid-statespace',
        diagramCaption: 'Lead Compensator G_c(s) = K_c (1+Ts)/(1+αTs) Providing Maximum Phase Lead φ_m at ω_m',
        problem: 'A phase-lead compensator G_c(s) = (1 + T s)/(1 + α T s) must provide a maximum phase lead of φ_m = 45° at ω_m = 10 rad/s. Find α, T, the zero and pole corner frequencies (ω_z, ω_p), and the magnitude contribution (in dB) at ω_m.',
        steps: `Given Data:
φ_m = 45°,   ω_m = 10 rad/s,   K_c = 1

Formula:
α = [[1 − sin φ_m|1 + sin φ_m]],   ω_m = [[1|T √α]],   ω_z = [[1|T]],   ω_p = [[1|α T]]
|G_c(j ω_m)|_dB = 20 log_10 ([[1|√α]])

Step 1 (α নির্ণয়):
sin 45° = 0.7071
α = [[1 − 0.7071|1 + 0.7071]] = [[0.2929|1.7071]] = ==0.1716==

Step 2 (Time constant T নির্ণয়):
√α = √0.1716 = 0.4142
T = [[1|ω_m √α]] = [[1|10 × 0.4142]] = ==0.2414 s==

Step 3 (Zero ও Pole কর্নার ফ্রিকোয়েন্সি):
ω_z = [[1|T]] = [[1|0.2414]] = ==4.142 rad/s==
ω_p = [[1|α T]] = [[4.142|0.1716]] = ==24.142 rad/s==

Step 4 (Verification — Geometric Mean):
√(ω_z ω_p) = √(4.142 × 24.142) = √100 = 10.0 rad/s = ω_m (Exact!)

Step 5 (ω_m-এ গেইন বৃদ্ধি):
|G_c(j ω_m)|_dB = 20 log_10 ([[1|0.4142]]) = 20 log_10 (2.4142) = ==+7.66 dB==

Answer:
α = ==0.1716==, T = ==0.2414 s==, Zero = ==−4.142 rad/s==, Pole = ==−24.142 rad/s==, Gain at ω_m = ==+7.66 dB==`,
        shortcut: 'For φ_m = 45° always memorize α = 0.1716 (≈ 3 − 2√2) and gain boost = +7.66 dB; for φ_m = 30°, α = 1/3 ≈ 0.3333.'
      },
      {
        title: 'Example 8.3: Transfer Function & Poles (Eigenvalues) from State-Space Model',
        diagram: 'fig-ctrl-pid-statespace',
        diagramCaption: 'Computing G(s) = C(sI−A)⁻¹B + D and Characteristic Equation |sI−A| = 0',
        problem: 'Find the transfer function G(s) = Y(s)/U(s) and check stability for the LTI system given by A = [ [0, 1]; [−6, −5] ], B = [ [0]; [1] ], C = [1, 2], D = [0].',
        steps: `Given Data:
A = [[0, 1], [−6, −5]],   B = [[0], [1]],   C = [1, 2],   D = 0

Formula:
G(s) = C (s I − A)^-1 B + D = [[C adj(s I − A) B|det(s I − A)]] + D

Step 1 (সিস্টেম ম্যাট্রিক্স sI − A গঠন):
s I − A = [[s, −1], [6, s + 5]]

Step 2 (Characteristic Equation ও Eigenvalues নির্ণয়):
det(s I − A) = s(s + 5) − (−1)(6) = s^2 + 5 s + 6 = (s + 2)(s + 3) = 0
∴ Eigenvalues (Poles): s_1 = ==−2==,  s_2 = ==−3==

Step 3 (Adjugate ম্যাট্রিক্স নির্ণয়):
adj(s I − A) = [[s + 5, 1], [−6, s]]

Step 4 (লব C · adj(sI − A) · B গণনা):
adj(s I − A) B = [[s + 5, 1], [−6, s]] [[0], [1]] = [[1], [s]]
C · [[1], [s]] = [1, 2] [[1], [s]] = 1 + 2 s = 2 s + 1

Step 5 (Transfer Function ও Stability):
G(s) = [[2 s + 1|s^2 + 5 s + 6]]
যেহেতু উভয় পোল (−2, −3) বাম অর্ধ-তলে (Re < 0), সিস্টেমটি ==Asymptotically Stable==।

Answer:
G(s) = ==[[2 s + 1|s^2 + 5 s + 6]]==, Poles = ==−2, −3== (==Stable==)`,
        shortcut: 'For any Phase-Variable Canonical Form, the last row of A directly reads negative denominator coefficients [−a_0, −a_1] and C directly reads numerator coefficients [b_0, b_1]!'
      },
      {
        title: 'Example 8.4: State Transition Matrix Φ(t) & Zero-Input Response x(t)',
        diagram: 'fig-ctrl-pid-statespace',
        diagramCaption: 'Inverse Laplace Derivation of Φ(t) = e^(At) = L⁻¹{(sI−A)⁻¹}',
        problem: 'For A = [ [0, 1]; [−2, −3] ] and initial state x(0) = [1, 0]ᵀ with u(t) = 0, compute the State Transition Matrix Φ(t) = e^(At) and the zero-input response x(t) for t ≥ 0.',
        steps: `Given Data:
A = [[0, 1], [−2, −3]],   x(0) = [[1], [0]],   u(t) = 0

Formula:
Φ(t) = L^-1 { (s I − A)^-1 },   x(t) = Φ(t) x(0)

Step 1 ((sI − A) এবং এর ইনভার্স নির্ণয়):
s I − A = [[s, −1], [2, s + 3]]
det(s I − A) = s^2 + 3 s + 2 = (s + 1)(s + 2)
(s I − A)^-1 = [[1|(s + 1)(s + 2)]] [[s + 3, 1], [−2, s]]

Step 2 (প্রতিটি উপাদানের Partial Fraction):
• (1,1): [[s + 3|(s+1)(s+2)]] = [[2|s+1]] − [[1|s+2]]
• (1,2): [[1|(s+1)(s+2)]] = [[1|s+1]] − [[1|s+2]]
• (2,1): [[−2|(s+1)(s+2)]] = [[−2|s+1]] + [[2|s+2]]
• (2,2): [[s|(s+1)(s+2)]] = [[−1|s+1]] + [[2|s+2]]

Step 3 (Inverse Laplace নিয়ে STM Φ(t)):
Φ(t) = [[2 e^-t − e^-2t,  e^-t − e^-2t], [−2 e^-t + 2 e^-2t,  −e^-t + 2 e^-2t]]  (t ≥ 0)

Step 4 (Property Check — t = 0 বসালে I পাওয়া যায়!):
Φ(0) = [[2 − 1, 1 − 1], [−2 + 2, −1 + 2]] = [[1, 0], [0, 1]] = I  (Verified!)

Step 5 (Zero-Input Response x(t) = Φ(t) x(0)):
x(t) = প্রথম কলাম = [[2 e^-t − e^-2t], [−2 e^-t + 2 e^-2t]]

Answer:
x_1(t) = ==2 e^-t − e^-2t==,  x_2(t) = ==−2 e^-t + 2 e^-2t==  (t ≥ 0)`,
        shortcut: 'Always plug t = 0 into your final Φ(t) to verify Φ(0) = I and differentiate row 1 to verify it equals row 2 when A is in companion form!'
      },
      {
        title: 'Example 8.5: Kalman Controllability & Observability Rank Test (Hidden Mode Detection)',
        diagram: 'fig-ctrl-pid-statespace',
        diagramCaption: 'Kalman Rank Condition Revealing Pole-Zero Cancellation in State Space',
        problem: 'Test whether the system A = [ [0, 1]; [−2, −3] ], B = [ [0]; [1] ], C = [1, 1] is (a) completely controllable and (b) completely observable. Explain physically using G(s).',
        steps: `Given Data:
Order n = 2,   A = [[0, 1], [−2, −3]],   B = [[0], [1]],   C = [1, 1]

Formula:
Q_c = [ B   A B ],    Q_o = [ Cᵀ   Aᵀ Cᵀ ]
Full rank (= n = 2) ⇔ det ≠ 0

Step 1 (Controllability Matrix Q_c):
A B = [[0, 1], [−2, −3]] [[0], [1]] = [[1], [−3]]
Q_c = [[0, 1], [1, −3]]
det(Q_c) = (0)(−3) − (1)(1) = ==−1 ≠ 0==
∴ rank(Q_c) = 2 = n  ⇒  ==Completely Controllable==

Step 2 (Observability Matrix Q_o):
Cᵀ = [[1], [1]],   Aᵀ = [[0, −2], [1, −3]]
Aᵀ Cᵀ = [[0, −2], [1, −3]] [[1], [1]] = [[−2], [−2]]
Q_o = [[1, −2], [1, −2]]
det(Q_o) = (1)(−2) − (1)(−2) = ==0==
∴ rank(Q_o) = 1 < 2  ⇒  ==NOT Completely Observable==

Step 3 (Transfer Function দিয়ে ভৌত ব্যাখ্যা):
G(s) = C (s I − A)^-1 B = [[s + 1|(s + 1)(s + 2)]] = [[1|s + 2]]
এখানে পোল s = −1 ও জিরো s = −1 পরস্পর বাতিল হয়েছে! তাই s = −1 মোডটি আউটপুটে অদৃশ্য (Unobservable)!

Answer:
Controllability: ==Yes== (det Q_c = −1 ≠ 0) | Observability: ==No== (det Q_o = 0, hidden mode at s = −1)`,
        shortcut: 'If you ever see a pole-zero cancellation in C(sI−A)⁻¹B, immediately know the realization is NOT minimal (either uncontrollable or unobservable)!'
      }
    ],
    setterTraps: [
      'Trap 1 (PID Role Swap): Students often confuse D action with steady-state error — D controller improves transient damping & M_p, while ONLY I action increases Type number to eliminate step e_ss!',
      'Trap 2 (Lead vs Lag Pole-Zero Location): In Lead compensator, the ZERO is closer to the origin (|z| < |p|, 0 < α < 1). In Lag compensator, the POLE is closer to the origin (|p| < |z|, β > 1). Mixing these reverses the phase sign!',
      'Trap 3 (Z-N Method 2 Ratios): Remember T_i = 0.5 P_u and T_d = 0.125 P_u for PID — do NOT confuse K_i = K_p/T_i with K_p × T_i or K_d = K_p T_d with K_p / T_d!',
      'Trap 4 (STM Sign & Derivative Trap): Always check Φ(0) = I and dΦ/dt = AΦ(t) (with A evaluated at t = 0). Also remember Φ⁻¹(t) = Φ(−t), NOT −Φ(t)!',
      'Trap 5 (Controllability vs Observability Transpose): Q_o uses Aᵀ and Cᵀ (or stacked vertically as [C; CA]). Forgetting to transpose A in Q_o = [Cᵀ  AᵀCᵀ] yields the wrong determinant!',
      'Trap 6 (Eigenvalues vs Poles with Cancellation): Stability is determined by ALL eigenvalues of A (det|sI−A| = 0), NOT just the simplified transfer function poles after pole-zero cancellation (a cancelled RHP pole still blows up internally!).'
    ],
    uncommonFramework: 'BCS/BUET Uncommon Control Design Protocol: (1) Identify whether specification is transient (M_p, t_s, PM → PD/Lead) or steady-state (e_ss, K_v → PI/Lag) or both (PID/Lead-Lag). (2) For Z-N tuning, check if open-loop S-curve (L, T) or closed-loop Routh auxiliary equation (K_u, P_u = 2π/ω_u) is given. (3) For state-space problems, compute Δ(s) = det(sI−A) FIRST — it immediately gives poles, stability, and the denominator of both G(s) and Φ(t). (4) Always verify Φ(0) = I and check for pole-zero cancellation before declaring minimality.',
    mcqs: [
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'Which controller action increases the system Type number by 1 and eliminates steady-state error for a step input?',
        options: ['Proportional (P)', 'Integral (I)', 'Derivative (D)', 'PD controller'],
        ans: 1,
        exp: 'Concept:\nIntegral action adds a pole at origin s = 0.\nG_I(s) = [[K_i|s]]\nএটি সিস্টেমের Type-number ১ ধাপ বাড়িয়ে স্টেপ ইনপুটে e_ss = ==0== নিশ্চিত করে।\nAnswer: ==Integral (I)==.'
      },
      {
        examTag: 'BTCL / BPDB AE',
        tag: 'BTCL / BPDB AE',
        q: 'Adding a Derivative (D) controller to a second-order system primarily:',
        options: ['Eliminates steady-state error', 'Increases overshoot and settling time', 'Increases damping and decreases overshoot', 'Adds a pole at the origin'],
        ans: 2,
        exp: 'Concept:\nG_D(s) = K_d s (একটি জিরো যোগ করে ও ড্যাম্পিং ζ বাড়ায়)।\nফলে M_p ও t_s কমে, কিন্তু e_ss শূন্য হয় না।\nAnswer: ==Increases damping and decreases overshoot==.'
      },
      {
        examTag: 'PGCB / CAAB AE',
        tag: 'PGCB / CAAB AE',
        q: 'Which practical PID phenomenon occurs when an actuator saturates while the error persists for a long time?',
        options: ['Derivative kick', 'Integral windup', 'Bode roll-off', 'Phase crossover'],
        ans: 1,
        exp: 'Concept:\nঅ্যাকচুয়েটর স্যাচুরেশনে থাকলে ইন্টিগ্রেটর ত্রুটি জমাতে থাকে—এটি ==Integral windup==।\nসমাধান: Anti-windup clamping বা Back-calculation।\nAnswer: ==Integral windup==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'In Ziegler-Nichols Method 2 (Ultimate Gain), for a PID controller with K_u and P_u, what are K_p, T_i, and T_d?',
        options: ['0.5 K_u, ∞, 0', '0.45 K_u, P_u/1.2, 0', '0.6 K_u, 0.5 P_u, 0.125 P_u', '1.2 K_u, 2 P_u, 0.5 P_u'],
        ans: 2,
        exp: 'Formula:\nZ-N Method 2 (PID):\nK_p = ==0.6 K_u==,  T_i = ==0.5 P_u==,  T_d = ==0.125 P_u==\n(মনে রাখার কৌশল: T_i = 4 T_d)।\nAnswer: ==0.6 K_u, 0.5 P_u, 0.125 P_u==.'
      },
      {
        examTag: 'BUET / BTCL AE',
        tag: 'BUET / BTCL AE',
        q: 'In a phase-lead compensator G_c(s) = K_c (s + z)/(s + p), the relative location of the zero and pole is:',
        options: ['|p| < |z| (pole closer to origin)', '|z| < |p| (zero closer to origin)', '|z| = |p|', 'Zero is in the RHP'],
        ans: 1,
        exp: 'Concept:\nPhase-Lead এ জিরোর অ্যাঙ্গেল ডমিনেট করে (+θ_z > |−θ_p|), তাই জিরো মূলবিন্দুর কাছে থাকে: ==|z| < |p|==।\nAnswer: ==|z| < |p| (zero closer to origin)==.'
      },
      {
        examTag: 'BCS Tech / PGCB AE',
        tag: 'BCS Tech / PGCB AE',
        q: 'For a phase-lead compensator with attenuation factor α = 1/3, the maximum phase lead angle φ_m is:',
        options: ['19.5°', '30°', '45°', '60°'],
        ans: 1,
        exp: 'Formula:\nsin φ_m = [[1 − α|1 + α]]\nStep 1:\nsin φ_m = [[1 − [[1|3]]|1 + [[1|3]]]] = [[2|4]] = [[1|2]] = 0.5\nStep 2:\nφ_m = sin^-1(0.5) = ==30°==\nAnswer: ==30°==.'
      },
      {
        examTag: 'BPDB / CAAB AE',
        tag: 'BPDB / CAAB AE',
        q: 'At what frequency ω_m does a phase-lead compensator with corner frequencies ω_z and ω_p achieve its maximum phase lead?',
        options: ['(ω_z + ω_p) / 2', '√(ω_z ω_p)', 'ω_p − ω_z', '2 ω_z ω_p / (ω_z + ω_p)'],
        ans: 1,
        exp: 'Formula:\nω_m = [[1|T √α]] = √([[1|T]] · [[1|α T]]) = ==√(ω_z ω_p)== (জ্যামিতিক গড়)।\nAnswer: ==√(ω_z ω_p)==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'A phase-lag compensator is primarily added to a control system in order to:',
        options: ['Dramatically increase system bandwidth', 'Improve steady-state error without greatly affecting transient response', 'Amplify high-frequency sensor noise', 'Add +60° phase lead at crossover'],
        ans: 1,
        exp: 'Concept:\nLag কম্পেনসেটর (|p| < |z|) লো-ফ্রিকোয়েন্সি গেইন বাড়িয়ে e_ss কমায় এবং ট্রানজিয়েন্ট প্রায় অপরিবর্তিত রাখে।\nAnswer: ==Improve steady-state error without greatly affecting transient response==.'
      },
      {
        examTag: 'BTCL / PGCB AE',
        tag: 'BTCL / PGCB AE',
        q: 'The transfer function of a linear time-invariant state-space system ẋ = Ax + Bu, y = Cx + Du is:',
        options: ['C(sI + A)⁻¹B + D', 'C(sI − A)⁻¹B + D', 'B(sI − A)⁻¹C + D', '(sI − A)⁻¹BC − D'],
        ans: 1,
        exp: 'Formula:\ns X(s) = A X(s) + B U(s) ⇒ X(s) = (s I − A)^-1 B U(s)\nY(s) = [C (s I − A)^-1 B + D] U(s)\nAnswer: ==C(sI − A)⁻¹B + D==.'
      },
      {
        examTag: 'BUET / BPDB AE',
        tag: 'BUET / BPDB AE',
        q: 'For an n-state, m-input, p-output system, the dimension of the system matrix A and output matrix C are:',
        options: ['n×n and n×p', 'n×n and p×n', 'm×n and p×m', 'p×p and n×m'],
        ans: 1,
        exp: 'Concept:\nẋ (n×1) = A(n×n) x(n×1) + B(n×m) u(m×1)\ny (p×1) = C(p×n) x(n×1) + D(p×m) u(m×1)\nAnswer: ==n×n and p×n==.'
      },
      {
        examTag: 'BCS Tech / CAAB AE',
        tag: 'BCS Tech / CAAB AE',
        q: 'The poles of a state-space system (assuming no pole-zero cancellation) are identical to the:',
        options: ['Singular values of B', 'Eigenvalues of A', 'Diagonal elements of C', 'Determinant of D'],
        ans: 1,
        exp: 'Formula:\ndet(s I − A) = 0 সমীকরণের মূলগুলোই হলো A ম্যাট্রিক্সের Eigenvalues = ক্লোজড-লুপ পোল।\nAnswer: ==Eigenvalues of A==.'
      },
      {
        examTag: 'BUET / PGCB AE',
        tag: 'BUET / PGCB AE',
        q: 'Which of the following is NOT a valid property of the State Transition Matrix Φ(t) = e^(At)?',
        options: ['Φ(0) = I', 'Φ⁻¹(t) = Φ(−t)', 'Φ(t₁ + t₂) = Φ(t₁)Φ(t₂)', 'Φ⁻¹(t) = −Φ(t)'],
        ans: 3,
        exp: 'Concept:\nসঠিক বিপরীত প্রপার্টি হলো Φ⁻¹(t) = ==Φ(−t)== (কখনই −Φ(t) নয়!)।\nAnswer: Φ⁻¹(t) = ==−Φ(t)== is FALSE.'
      },
      {
        examTag: 'BCS Tech / BTCL AE',
        tag: 'BCS Tech / BTCL AE',
        q: 'If the state transition matrix is given as Φ(t) = e^(−2t) (scalar system), then the system matrix A is:',
        options: ['2', '−2', '0.5', '0'],
        ans: 1,
        exp: 'Formula:\nA = [ [[d Φ(t)|dt]] ] at t=0 = [ −2 e^-2t ] at t=0 = ==−2==\nAnswer: ==−2==.'
      },
      {
        examTag: 'BPDB / PGCB AE',
        tag: 'BPDB / PGCB AE',
        q: 'What is the maximum number of phase lead degrees practically recommended from a single RC lead compensator stage?',
        options: ['25°', '45°', '60°–65°', '90°'],
        ans: 2,
        exp: 'Concept:\nএকক স্টেজে α খুব ছোট (< 0.05) হলে হাই-ফ্রিকোয়েন্সি নয়েজ অত্যধিক বাড়ে; তাই বাস্তবে ~==60°–65°== পর্যন্ত ব্যবহার করা হয় (বেশি লাগলে দুটি লিড ক্যাসকেড করা হয়)।\nAnswer: ==60°–65°==.'
      },
      {
        examTag: 'BUET / CAAB AE',
        tag: 'BUET / CAAB AE',
        q: 'A single-input nth-order system (A, B) is completely controllable according to Kalman test if and only if:',
        options: ['det([B  AB  …  A^(n−1)B]) = 0', 'det([B  AB  …  A^(n−1)B]) ≠ 0', 'All eigenvalues of A are positive', 'D = 0'],
        ans: 1,
        exp: 'Formula:\nQ_c = [B  AB  …  A^(n−1)B] ম্যাট্রিক্সের র‍্যাঙ্ক n হলে (একক ইনপুটে det(Q_c) ≠ 0) সিস্টেম কন্ট্রোলেবল।\nAnswer: ==det([B  AB  …  A^(n−1)B]) ≠ 0==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'By Kalman’s Duality Principle, the pair (A, C) is observable if and only if which pair is controllable?',
        options: ['(A, Cᵀ)', '(Aᵀ, Cᵀ)', '(−A, C)', '(A⁻¹, C)'],
        ans: 1,
        exp: 'Concept:\nKalman Duality: (A, B, C)-এর ডুয়াল সিস্টেম হলো (Aᵀ, Cᵀ, Bᵀ)। তাই (A, C) অবজারভেবল ⇔ ==(Aᵀ, Cᵀ)== কন্ট্রোলেবল।\nAnswer: ==(Aᵀ, Cᵀ)==.'
      },
      {
        examTag: 'BTCL / BPDB AE',
        tag: 'BTCL / BPDB AE',
        q: 'When a pole-zero cancellation occurs in the transfer function derived from a state-space model, the realization is:',
        options: ['Always minimal', 'Always unstable', 'Either uncontrollable or unobservable (not minimal)', 'Free of eigenvalues'],
        ans: 2,
        exp: 'Concept:\nপোল-জিরো ক্যান্সেলেশন মানেই একটি লুকানো মোড (Hidden Mode), ফলে সিস্টেমটি হয় Uncontrollable নয়তো Unobservable (==Not minimal==)।\nAnswer: ==Either uncontrollable or unobservable (not minimal)==.'
      },
      {
        examTag: 'PGCB / CAAB AE',
        tag: 'PGCB / CAAB AE',
        q: 'Under a non-singular similarity transformation z = P⁻¹x, which quantity of a state-space system remains INVARIANT?',
        options: ['Matrix B', 'Matrix C', 'Eigenvalues of A and transfer function G(s)', 'State vector x'],
        ans: 2,
        exp: 'Concept:\nসিমিলারিটি ট্রান্সফরমেশনে Ā, B̄, C̄ পরিবর্তিত হলেও ==Eigenvalues of A এবং G(s)== অপরিবর্তিত থাকে।\nAnswer: ==Eigenvalues of A and transfer function G(s)==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'To minimize derivative kick caused by a sudden step change in reference setpoint r(t), industrial PID controllers apply derivative action to:',
        options: ['The error signal e(t) directly', 'The setpoint r(t) only', 'The measured output −y(t) only', 'The integral term'],
        ans: 2,
        exp: 'Concept:\nরফারেন্স r(t) স্টেপ পরিবর্তন হলে dr/dt → ∞ হয়। তাই ডেরিভেটিভ কেবল পরিমাপকৃত আউটপুট ==−y(t)==-এর ওপর প্রয়োগ করা হয়।\nAnswer: ==The measured output −y(t) only==.'
      },
      {
        examTag: 'BUET / BTCL AE',
        tag: 'BUET / BTCL AE',
        q: 'Full-state feedback u = −Kx + r allows arbitrary placement of all closed-loop poles (eigenvalues of A − BK) if and only if the system is:',
        options: ['Strictly proper', 'Minimum phase', 'Completely state controllable', 'Type 1 or higher'],
        ans: 2,
        exp: 'Concept:\nপোল-প্লেসমেন্ট থিওরেম অনুযায়ী, ==Completely state controllable== হলেই A − BK-এর সকল আইগেনভ্যালু ইচ্ছামতো স্থাপন করা যায়।\nAnswer: ==Completely state controllable==.'
      }
    ],
    written: [
      {
        q: 'Draw the block diagram of a parallel PID controller. Explain the exact effects of K_p, K_i, and K_d on rise time, overshoot, settling time, and steady-state error. Also explain integral windup and derivative kick with their practical remedies.',
        marks: 10,
        diagram: 'fig-ctrl-pid-statespace',
        diagramCaption: 'Parallel PID Controller Block Diagram (Proportional, Integral & Filtered Derivative Paths)',
        framework: '1) Write parallel & ISA PID equations. 2) Draw/reference clean 3-branch summing block diagram. 3) Summarize t_r, M_p, t_s, e_ss effects in a compact matrix. 4) Define integral windup & derivative kick with standard industrial remedies.',
        modelAnswer: `Formula:
Parallel Form: G_c(s) = K_p + [[K_i|s]] + K_d s
Ideal (ISA) Form: G_c(s) = K_p (1 + [[1|T_i s]] + T_d s),  where K_i = [[K_p|T_i]], K_d = K_p T_d

Step 1 (Time-Domain Effects of P, I, D):
• Proportional (K_p): লুপ গেইন বাড়িয়ে t_r কমায় ও e_ss হ্রাস করে; তবে M_p বাড়ায় এবং Type-0 সিস্টেমে Offset (≠ 0) থাকে।
• Integral (K_i): মূলবিন্দুতে পোল (1/s) যোগ করে টাইপ-নম্বর +1 বাড়ায়, ফলে স্টেপ ইনপুটে e_ss = ==0== হয়; কিন্তু ফেজ ল্যাগ যোগ হওয়ায় M_p ও t_s বাড়ে।
• Derivative (K_d): একটি জিরো যোগ করে ড্যাম্পিং ζ বাড়ায়, ফলে M_p ও t_s কমে; কিন্তু e_ss দূর করে না এবং হাই-ফ্রিকোয়েন্সি নয়েজ বাড়ায়।

Step 2 (Integral Windup & Remedy):
অ্যাকচুয়েটর স্যাচুরেশনে থাকলে ত্রুটি e(t) দীর্ঘক্ষণ শূন্য হয় না এবং ইন্টিগ্রেটরের মান অস্বাভাবিক বেড়ে যায়—ফলে সিস্টেমে বড় ওভারশুট ও দীর্ঘ রিকভারি টাইম দেখা দেয়।
Remedy: ==Anti-windup clamping / Conditional integration / Back-calculation==।

Step 3 (Derivative Kick & Remedy):
সেটপয়েন্ট r(t)-এ হঠাৎ স্টেপ পরিবর্তন হলে de/dt → ∞ হয়ে অ্যাকচুয়েটরে তীব্র স্পাইক দেয়।
Remedy: ডেরিভেটিভ কেবল ফিডব্যাক আউটপুট −y(t)-এর ওপর প্রয়োগ করা এবং ফিল্টার [[K_d s|1 + τ_f s]] ব্যবহার করা।

Answer:
Properly tuned PID delivers ==fast t_r, low M_p, short t_s, and zero step e_ss== with anti-windup and filtered derivative-on-measurement.`
      },
      {
        q: 'A unity-feedback plant has G(s) = K / [s(s + 2)(s + 4)]. Using the Routh-Hurwitz criterion, determine the ultimate gain K_u and ultimate period P_u, and compute the Ziegler-Nichols PID tuning parameters K_p, T_i, T_d, K_i, and K_d.',
        marks: 10,
        framework: '1) Form characteristic equation 1 + G(s) = 0. 2) Build Routh array and solve for K_u making s^1 row zero. 3) Use s^2 auxiliary equation to find ω_u and P_u = 2π/ω_u. 4) Apply Z-N Method 2 PID formulas.',
        modelAnswer: `Given Data:
G(s) = [[K|s(s + 2)(s + 4)]] = [[K|s^3 + 6 s^2 + 8 s]]

Step 1 (Characteristic Equation):
1 + G(s) = 0  ⇒  s^3 + 6 s^2 + 8 s + K = 0

Step 2 (Routh-Hurwitz Array):
• s^3 row:   1     8
• s^2 row:   6     K
• s^1 row:  [[48 − K|6]]   0
• s^0 row:   K

Step 3 (Ultimate Gain K_u ও Period P_u):
স্থায়ী দোলনের জন্য s^1 সারি শূন্য হতে হবে:
48 − K_u = 0  ⇒  K_u = ==48==
Auxiliary equation (s^2 সারি থেকে):
6 s^2 + 48 = 0  ⇒  s^2 = −8  ⇒  ω_u = √8 = ==2.828 rad/s==
P_u = [[2 π|ω_u]] = [[2 × 3.1416|2.8284]] = ==2.221 s==

Step 4 (Z-N Method 2 PID Parameters):
K_p = 0.6 K_u = 0.6 × 48 = ==28.8==
T_i = 0.5 P_u = 0.5 × 2.221 = ==1.111 s==
T_d = 0.125 P_u = 0.125 × 2.221 = ==0.278 s==
K_i = [[K_p|T_i]] = [[28.8|1.1107]] = ==25.93 s^-1==
K_d = K_p T_d = 28.8 × 0.2777 = ==8.0 s==

Answer:
K_u = ==48==, P_u = ==2.221 s== | PID: K_p = ==28.8==, K_i = ==25.93==, K_d = ==8.0==`
      },
      {
        q: 'Represent the third-order differential equation y‴ + 6y″ + 11y′ + 6y = 10u(t) in Phase-Variable Canonical state-space form. Clearly state A, B, C, D matrices, find the characteristic equation, poles, and comment on stability.',
        marks: 10,
        framework: '1) Define state variables x_1 = y, x_2 = y′, x_3 = y″. 2) Write first-order equations ẋ_1, ẋ_2, ẋ_3. 3) Assemble A, B, C, D matrices. 4) Factor characteristic polynomial s^3+6s^2+11s+6=0 and state stability.',
        modelAnswer: `Given Data:
y‴ + 6 y″ + 11 y′ + 6 y = 10 u(t)

Step 1 (স্টেট ভেরিয়েবল নির্বাচন):
x_1 = y,   x_2 = y′,   x_3 = y″

Step 2 (প্রথম-ক্রমের স্টেট সমীকরণসমূহ):
ẋ_1 = x_2
ẋ_2 = x_3
ẋ_3 = −6 x_1 − 11 x_2 − 6 x_3 + 10 u(t)
y = x_1

Step 3 (Phase-Variable Canonical Form ম্যাট্রিক্স):
A = [[0, 1, 0], [0, 0, 1], [−6, −11, −6]],   B = [[0], [0], [10]]
C = [1, 0, 0],   D = [0]

Step 4 (Characteristic Equation ও Stability):
det(s I − A) = s^3 + 6 s^2 + 11 s + 6 = 0
ফ্যাক্টরাইজ করে: (s + 1)(s + 2)(s + 3) = 0
∴ Eigenvalues (Poles): s = ==−1, −2, −3==
যেহেতু সবগুলো আইগেনভ্যালুর বাস্তব অংশ ঋণাত্মক (Re < 0), সিস্টেমটি ==Asymptotically Stable==।

Answer:
Poles = ==−1, −2, −3== (==Asymptotically Stable==); A is in Companion (Phase-Variable) Form.`
      },
      {
        q: 'State the five fundamental properties of the State Transition Matrix Φ(t) = e^(At). For the system A = [ [0, 1]; [−6, −5] ], B = [ [0]; [1] ], C = [2, 1], compute Φ(t) and test complete controllability and observability.',
        marks: 12,
        diagram: 'fig-ctrl-pid-statespace',
        diagramCaption: 'State Transition Matrix Φ(t) and Kalman Rank Verification Workflow',
        framework: '1) List all 5 STM properties concisely. 2) Compute (sI−A)⁻¹ and take inverse Laplace transform for Φ(t). 3) Verify Φ(0) = I. 4) Compute Q_c = [B AB] and Q_o = [Cᵀ AᵀCᵀ] determinants and interpret rank.',
        modelAnswer: `Step 1 (5 Fundamental Properties of STM Φ(t) = e^(At)):
• (1) Φ(0) = I
• (2) Φ^-1(t) = Φ(−t)
• (3) Φ(t_1 + t_2) = Φ(t_1) Φ(t_2)
• (4) [[d Φ(t)|dt]] = A Φ(t) = Φ(t) A  ⇒  A = dΦ/dt evaluated at t = 0
• (5) [Φ(t)]^k = Φ(k t)

Step 2 (Φ(t) নির্ণয়):
s I − A = [[s, −1], [6, s + 5]],   det(s I − A) = (s + 2)(s + 3)
(s I − A)^-1 = [[1|(s+2)(s+3)]] [[s + 5, 1], [−6, s]]
Partial fractions:
• (1,1): [[3|s+2]] − [[2|s+3]]  →  3 e^-2t − 2 e^-3t
• (1,2): [[1|s+2]] − [[1|s+3]]  →  e^-2t − e^-3t
• (2,1): [[−6|s+2]] + [[6|s+3]] →  −6 e^-2t + 6 e^-3t
• (2,2): [[−2|s+2]] + [[3|s+3]] →  −2 e^-2t + 3 e^-3t
Check at t = 0: Φ(0) = [[1, 0], [0, 1]] = I (Verified!).

Step 3 (Kalman Controllability Test):
A B = [[1], [−5]]  ⇒  Q_c = [[0, 1], [1, −5]]
det(Q_c) = 0 − 1 = ==−1 ≠ 0==  ⇒  ==Completely Controllable==

Step 4 (Kalman Observability Test):
Cᵀ = [[2], [1]],   Aᵀ Cᵀ = [[0, −6], [1, −5]] [[2], [1]] = [[−6], [−3]]
Q_o = [[2, −6], [1, −3]]
det(Q_o) = (2)(−3) − (1)(−6) = ==0==  ⇒  ==NOT Completely Observable==
(কারণ G(s) = [[s+2|(s+2)(s+3)]] = [[1|s+3]] — পোল s = −2 বাতিল হয়েছে!)

Answer:
==Completely Controllable== (det Q_c = −1), but ==NOT Observable== (det Q_o = 0, hidden mode s = −2).`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Intel 8085 Microprocessor — Architecture, ISA, Interrupts & Memory
  // =========================================================================
  {
    id: 'eee-cc-ch9-8085-architecture-assembly',
    title: 'Chapter 9: Intel 8085 Microprocessor — Architecture, Pinout, Instruction Set, Timing/Delay Loops, Interrupts & Memory Interfacing',
    textbook: 'Ramesh S. Gaonkar (Microprocessor Architecture, Programming & Applications with the 8085, Ch. 2–10, 12) • B. Ram • A. Nagoor Kani • BCS Technical EEE & BUET/BTCL/CAAB/PGCB/BPDB AE Vault',
    basicsBn: 'বাংলাদেশের যেকোনো ইলেকট্রিক্যাল সরকারি নিয়োগ পরীক্ষায় (BCS Technical Written, BUET, BTCL, CAAB, PGCB, BPDB ও Bangladesh Bank AE) মাইক্রোপ্রসেসর অংশের মূল কেন্দ্রবিন্দু হলো Intel 8085। এটি একটি 8-bit ডেটা বাস ও 16-bit অ্যাড্রেস বাস (64 KB মেমোরি) সমৃদ্ধ 40-পিন DIP প্রসেসর যা একক +5 V সাপ্লাইয়ে চলে। এই অধ্যায়ে আমরা 8085-এর অভ্যন্তরীণ রেজিস্টার (A, B–L, SP, PC), ৫টি ফ্ল্যাগ (S, Z, AC, P, CY), AD₀–AD₇ মাল্টিপ্লেক্সিং ও ALE, IO/M̄–S₁–S₀ স্ট্যাটাস টেবিল, ৫টি অ্যাড্রেসিং মোড, অ্যাসেম্বলি প্রোগ্রাম, T-State ভিত্তিক সফটওয়্যার ডিলে লুপ, ৫টি হার্ডওয়্যার ইন্টারাপ্ট (TRAP → INTR), SIM/RIM কন্ট্রোল বাইট এবং RAM/ROM মেমোরি ইন্টারফেসিং সম্পূর্ণ গাণিতিক উদাহরণসহ শিখব।',
    sections: [
      {
        heading: 'Intel 8085 Key Specifications, 40-Pin DIP Signals & Bus Demultiplexing',
        body: 'Intel 8085A একটি NMOS প্রযুক্তির **8-bit মাইক্রোপ্রসেসর** (অর্থাৎ এর ALU, Accumulator এবং Data Bus ৮-বিট প্রশস্ত)। এতে ১৬-বিট অ্যাড্রেস বাস থাকায় এটি সর্বোচ্চ **`2^16 = 65,536` বাইট = `64 KB`** মেমোরি লোকেশন (0000H থেকে FFFFH) সরাসরি অ্যাড্রেস করতে পারে।',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: 'Intel 8085 Microprocessor Complete Block Diagram, Flags, Registers, Multiplexed Buses & Interrupts',
        bullets: [
          '**মৌলিক স্পেসিফিকেশন:** 40-pin DIP প্যাকেজ, একক **`+5 V` DC** সাপ্লাই (8080-এ লাগত +5V, −5V, +12V), অভ্যন্তরীণ ক্লক জেনারেটর (`X₁, X₂` পিনে `6 MHz` বা `6.144 MHz` ক্রিস্টাল দিলে অভ্যন্তরীণ ÷2 ফ্রিকোয়েন্সিতে **`3 MHz` / `3.072 MHz`** ক্লক তৈরি হয়!)।',
          '**মাল্টিপ্লেক্সড বাস ও `ALE` (Address Latch Enable):** পিন সংখ্যা বাঁচাতে নিম্ন ৮-বিট অ্যাড্রেস `A₀–A₇` এবং ৮-বিট ডেটা `D₀–D₇` একসাথে `AD₀–AD₇` পিনে মাল্টিপ্লেক্স করা থাকে। মেশিন সাইকেলের প্রথম T-state (`T₁`)-এ `ALE = 1` হয়ে একটি এক্সটারনাল ল্যাচ (**`74LS373`**) দিয়ে `A₀–A₇` আলাদা করে নেয়; এরপর `ALE = 0` হলে পিনগুলো ডেটা বাস হিসেবে কাজ করে।',
          '**কন্ট্রোল ও স্ট্যাটাস সিগন্যাল:** `RD̄` (Read active low), `WR̄` (Write active low), `IO/M̄` (`1` = I/O অপারেশন, `0` = Memory অপারেশন), এবং **`S₁, S₀`** স্ট্যাটাস সিগন্যাল একত্রে চলমান মেশিন সাইকেল নির্দেশ করে (Opcode Fetch: `IO/M̄=0, S₁=1, S₀=1`)।',
          '**হ্যান্ডশেক, রিসেট ও সিরিয়াল পিন:** `READY` (স্লো পেরিফেরালের জন্য Wait state যোগ করে), `HOLD / HLDA` (DMA কন্ট্রোলারের জন্য বাস রিকোয়েস্ট/অ্যাকনলেজ), `RESET IN̄` (PC = `0000H` করে!), `RESET OUT`, এবং `SID / SOD` (বিট-বাই-বিট সিরিয়াল I/O)।',
          '**পাওয়ার ও ক্লক আউট:** `Vcc` (পিন 40), `Vss` (পিন 20 = GND), `CLK OUT` (পিন 37, বাহ্যিক ডিভাইসে সিস্টেম ক্লক দেয়)। মোট ৭৪টি বেসিক অপকোড ও ২৪৬টি ইন্সট্রাকশন রয়েছে।'
        ]
      },
      {
        heading: 'Internal Architecture: Register Array, PC, SP & 5-Bit Flag Register (PSW)',
        body: '8085-এর অভ্যন্তরে ডেটা ও অ্যাড্রেস প্রক্রিয়াকরণের জন্য ৬টি ৮-বিট জেনারেল-পারপাস রেজিস্টার (`B, C, D, E, H, L`), একটি ৮-বিট অ্যাকুমুলেটর (`A`), দুটি ১৬-বিট স্পেশাল রেজিস্টার (`PC, SP`), দুটি অস্থায়ী অভ্যন্তরীণ রেজিস্টার (`W, Z`) এবং একটি ৮-বিট ফ্ল্যাগ রেজিস্টার রয়েছে।',
        bullets: [
          '**Accumulator (`A` — 8-bit):** সকল অ্যারিথমেটিক ও লজিক্যাল অপারেশনের একটি অপারেন্ড সাধারণত `A`-তে থাকে এবং ফলাফলও `A`-তেই জমা হয়। `A` এবং Flag Register মিলে ১৬-বিটের **`PSW` (Program Status Word)** তৈরি করে (`PUSH PSW` / `POP PSW`)।',
          '**জেনারেল-পারপাস রেজিস্টার পেয়ার (`BC, DE, HL`):** প্রয়োজনে দুটি করে রেজিস্টার জোড়া বেঁধে ১৬-বিট মান ধারণ করা যায়। এর মধ্যে **`HL` পেয়ার** সবচেয়ে গুরুত্বপূর্ণ—এটি ডিফল্ট মেমোরি পয়েন্টার (`M`), অর্থাৎ `MOV A, M` মানে `HL` নির্দেশিত মেমোরি লোকেশনের কনটেন্ট `A`-তে নেওয়া।',
          '**Program Counter (`PC` — 16-bit):** এটি পরবর্তী যে ইন্সট্রাকশনটি ফেচ ও এক্সিকিউট হবে তার ১৬-বিট অ্যাড্রেস ধারণ করে। রিসেট হলে `PC = 0000H` হয়।',
          '**Stack Pointer (`SP` — 16-bit):** LIFO (Last-In, First-Out) স্ট্যাকের শীর্ষ অ্যাড্রেস (Top of Stack) ধরে রাখে। **`PUSH` বা `CALL` করলে `SP` ২ কমে (`SP − 2`)** এবং **`POP` বা `RET` করলে `SP` ২ বাড়ে (`SP + 2`)**!',
          '**৫টি ফ্ল্যাগ বিট ও অবস্থান (`D₇ D₆ D₅ D₄ D₃ D₂ D₁ D₀` = `S Z X AC X P X CY`):** `S` (Sign, `D₇=1` হলে নেগেটিভ), `Z` (Zero, ফলাফল `00H` হলে `1`), `AC` (Auxiliary Carry, `D₃` থেকে `D₄`-এ ক্যারি গেলে `1`, কেবল `DAA` ব্যবহার করে!), `P` (Parity, ফলাফলে **`1`-এর সংখ্যা জোড়/Even** হলে `1`), `CY` (Carry/Borrow, `D₇` থেকে ক্যারি/বোরো গেলে `1`)। `D₅, D₃, D₁` অনির্ধারিত/০ ধরা হয়।',
          '**`W` ও `Z` টেম্পোরারি রেজিস্টার:** প্রোগ্রামার এদের সরাসরি অ্যাক্সেস করতে পারেন না; `CALL`, `JMP`, `XCHG` ইত্যাদি অপারেশনে সিপিইউ নিজেই ব্যবহার করে।'
        ]
      },
      {
        heading: '5 Addressing Modes & Complete Instruction Set Classification (1/2/3-Byte)',
        body: 'ইন্সট্রাকশনে অপারেন্ড কীভাবে নির্দেশ করা হয়েছে তার ওপর ভিত্তি করে 8085-এর **৫টি অ্যাড্রেসিং মোড** রয়েছে এবং মেমোরিতে দখলকৃত বাইটের ভিত্তিতে ইন্সট্রাকশনগুলো **1-Byte, 2-Byte বা 3-Byte** হয়।',
        bullets: [
          '**৫টি অ্যাড্রেসিং মোড:** (১) **Immediate** (`MVI A, 45H`, `LXI H, 2050H` — ডেটা সরাসরি ইন্সট্রাকশনে), (২) **Register** (`MOV A, B`, `ADD C`), (৩) **Direct** (`LDA 2500H`, `STA 3000H`, `IN 01H` — অ্যাড্রেস সরাসরি দেওয়া), (৪) **Register Indirect** (`MOV A, M`, `LDAX B`, `STAX D` — অ্যাড্রেস রেজিস্টার পেয়ারে), (৫) **Implied / Inherent** (`CMA`, `RLC`, `STC`, `HLT`, `DAA` — অপারেন্ড উহ্য)।',
          '**বাইট দৈর্ঘ্য মনে রাখার শর্টকাট:** অপারেন্ড না থাকলে বা শুধু রেজিস্টার থাকলে **1-Byte** (`MOV, ADD, INR, RLC, RET, HLT`); ৮-বিট ডেটা/পোর্ট অ্যাড্রেস থাকলে **2-Byte** (`MVI, ADI, IN, OUT`); ১৬-বিট অ্যাড্রেস বা ডেটা থাকলে **3-Byte** (`LXI, LDA, STA, JMP, CALL`)।',
          '**ডেটা ট্রান্সফার গ্রুপ:** কোনো ফ্ল্যাগ পরিবর্তন করে না! (`MOV, MVI, LXI, LDA, STA, LHLD, SHLD, XCHG, PUSH, POP, IN, OUT`)।',
          '**অ্যারিথমেটিক গ্রুপ ও পরীক্ষার বিখ্যাত ফাঁদ:** `ADD, ADC, SUB, SBB, CMP, DAD, DAA`। **বিশাল সতর্কতা:** `INR` ও `DCR` **`CY` ফ্ল্যাগ ব্যতীত** বাকি সব ফ্ল্যাগ (`S, Z, AC, P`) পরিবর্তন করে; `INX` ও `DCX` **কোনো ফ্ল্যাগই** পরিবর্তন করে না; এবং `DAD` **কেবল `CY` ফ্ল্যাগ** পরিবর্তন করে!',
          '**`DAA` (Decimal Adjust Accumulator):** কেবল `A`-এর ওপর ও `ADD/ADC`-এর পর BCD যোগফল ঠিক করতে ব্যবহৃত হয় (নিম্ন নিবল `>9` বা `AC=1` হলে `+06H`; উচ্চ নিবল `>9` বা `CY=1` হলে `+60H`)।',
          '**লজিক্যাল ও রোটেট গ্রুপ:** `ANA` (`AC=1, CY=0`), `ORA/XRA` (`AC=0, CY=0`, তাই **`XRA A`** এক বাইটেই `A=00H, Z=1, CY=0` করার সেরা উপায়!), `RLC/RRC` (৮-বিট রোটেট, `CY` শুধু কপি), `RAL/RAR` (৯-বিট রোটেট `CY` সহ), `CMA` (কোনো ফ্ল্যাগ প্রভাবিত নয়)।'
        ]
      },
      {
        heading: 'Core 8085 Assembly Programs, Machine Cycles & Exact Software Delay Loops',
        body: 'BCS ও BUET Written পরীক্ষায় প্রায়ই ছোট 8085 অ্যাসেম্বলি প্রোগ্রাম লিখতে এবং নির্দিষ্ট ক্লক ফ্রিকোয়েন্সিতে কোনো ডিলে লুপের মোট এক্সিকিউশন সময় নির্ণয় করতে বলা হয়।',
        bullets: [
          '**প্রোগ্রাম ১ — দুটি ৮-বিট সংখ্যার যোগফল ও ক্যারি স্টোরেজ:** `LXI H, 2050H` → `MVI C, 00H` → `MOV A, M` → `INX H` → `ADD M` → `JNC SKIP` → `INR C` → `SKIP: INX H` → `MOV M, A` → `INX H` → `MOV M, C` → `HLT`।',
          '**প্রোগ্রাম ২ — ব্লক ডেটা ট্রান্সফার (`10H` বাইট, `2050H` → `3050H`):** `MVI C, 10H` → `LXI H, 2050H` → `LXI D, 3050H` → `LOOP: MOV A, M` → `STAX D` → `INX H` → `INX D` → `DCR C` → `JNZ LOOP` → `HLT`।',
          '**প্রোগ্রাম ৩ — অ্যারেতে বৃহত্তম সংখ্যা নির্ণয়:** `LXI H, 2050H` (প্রথম বাইট কাউন্ট) → `MOV C, M` → `INX H` → `MOV A, M` → `DCR C` → `LOOP: INX H` → `CMP M` → `JNC NEXT` → `MOV A, M` → `NEXT: DCR C` → `JNZ LOOP` → `STA 3000H` → `HLT`।',
          '**মেশিন সাইকেল ও T-State:** প্রতিটি ইন্সট্রাকশন ১–৫টি মেশিন সাইকেল নেয়। **Opcode Fetch (`OF`) = `4T` বা `6T`**, Memory Read (`MR`) = `3T`, Memory Write (`MW`) = `3T`, I/O Read (`IOR`) = `3T`, I/O Write (`IOW`) = `3T`, Bus Idle = `3T`।',
          '**কন্ডিশনাল জাম্প/কল সূক্ষ্ম নিয়ম:** `JNZ` শর্ত সত্য হলে (লুপ চললে) **`10T`** (3 মেশিন সাইকেল) নেয়, আর শেষ ইটারেশনে শর্ত মিথ্যা হলে মাত্র **`7T`** (2 মেশিন সাইকেল) নেয়! এই `−3T` বিয়োগ না করলে ডিলে গণনায় ভুল হয়!',
          '**সর্বোচ্চ ডিলে লুপ সূত্র:** ৮-বিট কাউন্ট `N` (`MVI C, N` + `DCR C` + `JNZ`): `T_total = 7 + (14 × N) − 3 = 14N + 4`। ১৬-বিট কাউন্ট `N` (`LXI B, N` + `DCX B` + `MOV A,C` + `ORA B` + `JNZ`): `T_total = 10 + (24 × N) − 3 = 24N + 7` (খেয়াল করুন: `DCX` `Z` ফ্ল্যাগ বদলায় না বলেই `MOV A,C` ও `ORA B` দিয়ে শূন্য পরীক্ষা করতে হয়!)।'
        ]
      },
      {
        heading: '5 Hardware Interrupts, Software RST 0–7 Vectors, SIM & RIM Control Bytes',
        body: '8085-এ **৫টি হার্ডওয়্যার ইন্টারাপ্ট** এবং **৮টি সফটওয়্যার রিস্টার্ট ইন্সট্রাকশন (`RST 0–7`)** রয়েছে। অগ্রাধিকার ক্রম (সর্বোচ্চ → সর্বনিম্ন): **`TRAP` > `RST 7.5` > `RST 6.5` > `RST 5.5` > `INTR`**।',
        bullets: [
          '**`TRAP` (RST 4.5 — Vector `0024H`):** সর্বোচ্চ অগ্রাধিকার, **Non-Maskable** (EI/DI বা SIM দিয়ে বন্ধ করা যায় না!), এবং **Edge + Level উভয় ট্রিগারড** (অবশ্যই হাই-লেভেলে ধরে রাখতে হবে)। সাধারণত পাওয়ার-ফেইল বা জরুরি নিরাপত্তা অ্যালার্মে ব্যবহৃত হয়।',
          '**`RST 7.5` (`003CH`), `RST 6.5` (`0034H`), `RST 5.5` (`002CH`):** তিনটিই Vectored ও Maskable। **`RST 7.5` কেবল Rising-Edge Triggered** (অভ্যন্তরীণ ফ্লিপ-ফ্লপ মেমোরি থাকে), আর `RST 6.5` ও `RST 5.5` হলো High-Level Triggered।',
          '**`INTR` (Non-Vectored, Maskable, Level-Triggered):** সর্বনিম্ন অগ্রাধিকার। এতে কোনো নির্দিষ্ট ভেক্টর অ্যাড্রেস নেই; ইন্টারাপ্ট অ্যাকনলেজ (`INTĀ = 0`) পাঠিয়ে বাহ্যিক ডিভাইস (যেমন `8259 PIC`) থেকে একটি `RST n` বা `CALL` ইন্সট্রাকশন নিতে হয়।',
          '**ভেক্টর অ্যাড্রেস শর্টকাট:** সকল `RST n`-এর অ্যাড্রেস = `(8 × n)`-কে ৪-ডিজিট হেক্সে রূপান্তর! যেমন `RST 4.5` (TRAP) = `8 × 4.5 = 36₁₀ = 0024H`; `RST 5.5` = `44₁₀ = 002CH`; `RST 6.5` = `52₁₀ = 0034H`; `RST 7.5` = `60₁₀ = 003CH`!',
          '**`SIM` (Set Interrupt Mask) বাইট ফরম্যাট (Accumulator থেকে):** `D₇ = SOD` (সিরিয়াল আউট ডেটা), `D₆ = SDE` (`1` = SOD সক্রিয়), `D₅ = X`, `D₄ = R7.5` (`1` = RST 7.5 FF রিসেট), `D₃ = MSE` (`1` = মাস্কিং সক্রিয়), `D₂ = M7.5`, `D₁ = M6.5`, `D₀ = M5.5` (`1` = মাস্ক/বন্ধ, `0` = আনমাস্ক/চালু)।',
          '**`RIM` (Read Interrupt Mask) বাইট ফরম্যাট (Accumulator-এ আসে):** `D₇ = SID` (সিরিয়াল ইন ডেটা), `D₆ = I7.5`, `D₅ = I6.5`, `D₄ = I5.5` (পেন্ডিং ইন্টারাপ্ট স্ট্যাটাস), `D₃ = IE` (ইন্টারাপ্ট এনাবল ফ্ল্যাগ), `D₂ = M7.5`, `D₁ = M6.5`, `D₀ = M5.5`।'
        ]
      },
      {
        heading: 'Memory & I/O Interfacing: Address Decoding, Chip Count & Hex Ranges',
        body: 'মাইক্রোপ্রসেসর সিস্টেমে বড় মেমোরি তৈরি করতে একাধিক ছোট RAM/ROM চিপকে একত্রে যুক্ত করা হয় এবং প্রতিটি চিপের **Chip Select (`CS̄`)** পিনটিকে উচ্চ অ্যাড্রেস লাইন দিয়ে ডিকোড করা হয় যাতে একই সময়ে দুটি চিপ একসাথে সক্রিয় না হয় (Bus Contention এড়ানো)।',
        bullets: [
          '**চিপ সংখ্যা ও অ্যাড্রেস লাইন সূত্র:** মোট মেমোরি `M` ও প্রতিটি চিপের আকার `C` হলে **`N_chips = M / C`** এবং প্রতিটি চিপের প্রয়োজনীয় অ্যাড্রেস লাইন **`k = log₂(C)`** (বাইটে)। যেমন `8 KB` চিপে `k = 13` (`A₀–A₁₂`), আর বাকি `16 − 13 = 3`টি উচ্চ লাইন (`A₁₃–A₁₅`) ডিকোডারে (`74LS138`) যাবে!',
          '**Absolute (Full) বনাম Partial Decoding:** সকল অব্যবহৃত উচ্চ অ্যাড্রেস লাইন ব্যবহার করলে **Absolute Decoding** (প্রতিটি লোকেশনের একটিই অনন্য অ্যাড্রেস, কোনো Foldback/Mirror নেই)। কিছু লাইন বাদ (Don’t Care) দিলে **Partial Decoding** (খরচ কম, কিন্তু একই চিপ একাধিক অ্যাড্রেস রেঞ্জে দেখা যায়—যেমন `2000H` ও `A000H`)।',
          '**`74LS138` (3-to-8 Decoder):** ৩টি ইনপুট লাইন (`A₁₃, A₁₄, A₁₅`) দিয়ে `8`টি সমান **`8 KB` চিপ** (`8 × 8 KB = 64 KB`) সিলেক্ট করা যায়। এর ৩টি এনাবল পিন `G₁ = 1, Ḡ₂A = 0, Ḡ₂B = 0` একসাথে সক্রিয় হতে হয়।',
          '**হেক্স অ্যাড্রেস রেঞ্জ নির্ণয় কৌশল:** `8 KB = 2000H` বাইট, `4 KB = 1000H` বাইট, `2 KB = 0800H` বাইট, `1 KB = 0400H` বাইট। তাই শুরুর অ্যাড্রেস `8000H` হলে প্রথম `8 KB` চিপের শেষ অ্যাড্রেস হবে `8000H + 2000H − 1 = 9FFFH`!',
          '**Memory-Mapped I/O বনাম I/O-Mapped (Peripheral-Mapped) I/O:** Memory-Mapped এ ১৬-বিট অ্যাড্রেস, `MEMR̄/MEMW̄` সিগন্যাল, `64 KB` শেয়ারড স্পেস এবং **সকল মেমোরি ইন্সট্রাকশন** (`MOV, LDA, STA, ADD M`) কাজ করে। I/O-Mapped এ ৮-বিট অ্যাড্রেস (`256` পোর্ট), `IOR̄/IOW̄` সিগন্যাল এবং **কেবল `IN`/`OUT`** কাজ করে (তবে মেমোরি স্পেস পুরো `64 KB` অক্ষুণ্ণ থাকে!)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Intel 8085 Machine Cycle Status Signals (IO/M̄, S₁, S₀) & Control Pins',
        headers: ['Machine Cycle', 'IO/M̄', 'S₁', 'S₀', 'Active Control Signal', 'Typical T-States', 'Exam Remark'],
        rows: [
          ['Opcode Fetch (OF)', '0', '1', '1', 'RD̄ = 0', '4T (or 6T)', 'Fetches instruction opcode from PC'],
          ['Memory Read (MR)', '0', '1', '0', 'RD̄ = 0', '3T', 'Reads operand/data from memory'],
          ['Memory Write (MW)', '0', '0', '1', 'WR̄ = 0', '3T', 'Writes data into memory/stack'],
          ['I/O Read (IOR)', '1', '1', '0', 'RD̄ = 0', '3T', 'Used ONLY by IN port instruction'],
          ['I/O Write (IOW)', '1', '0', '1', 'WR̄ = 0', '3T', 'Used ONLY by OUT port instruction'],
          ['Interrupt Ack (INA)', '1', '1', '1', 'INTĀ = 0', '6T (or 12T)', 'Fetches RST/CALL opcode on INTR'],
          ['Halt (HLT)', 'Z', '0', '0', 'RD̄ = Z, WR̄ = Z', 'Indefinite', 'Exited only by Reset or Interrupt'],
          ['Hold (DMA)', 'Z', 'X', 'X', 'HLDA = 1', 'External', 'Releases buses for DMA controller'],
          ['Reset', 'Z', 'X', 'X', 'RESET OUT = 1', 'Min 3 clk', 'Clears PC to 0000H & disables IE']
        ]
      },
      {
        title: '8085 Hardware & Software Interrupt Vector Address Table',
        headers: ['Interrupt', 'Priority', 'Vector Address', 'Triggering Mode', 'Maskability', 'Hardware / Software', 'Formula / Key Note'],
        rows: [
          ['TRAP (RST 4.5)', '1 (Highest)', '0024H', 'Rising Edge + High Level', 'Non-Maskable', 'Hardware', '8 × 4.5 = 36₁₀ = 0024H'],
          ['RST 7.5', '2', '003CH', 'Rising Edge (has FF)', 'Maskable (SIM)', 'Hardware', '8 × 7.5 = 60₁₀ = 003CH'],
          ['RST 6.5', '3', '0034H', 'High Level', 'Maskable (SIM)', 'Hardware', '8 × 6.5 = 52₁₀ = 0034H'],
          ['RST 5.5', '4', '002CH', 'High Level', 'Maskable (SIM)', 'Hardware', '8 × 5.5 = 44₁₀ = 002CH'],
          ['INTR', '5 (Lowest)', 'Non-Vectored', 'High Level', 'Maskable (EI/DI)', 'Hardware', 'Requires INTĀ + external opcode'],
          ['RST 0', 'Software', '0000H', 'Instruction CALL', 'N/A', 'Software (1-Byte)', '8 × 0 = 0 = 0000H (Reset addr)'],
          ['RST 1', 'Software', '0008H', 'Instruction CALL', 'N/A', 'Software (1-Byte)', '8 × 1 = 8 = 0008H'],
          ['RST 2', 'Software', '0010H', 'Instruction CALL', 'N/A', 'Software (1-Byte)', '8 × 2 = 16 = 0010H'],
          ['RST 3', 'Software', '0018H', 'Instruction CALL', 'N/A', 'Software (1-Byte)', '8 × 3 = 24 = 0018H'],
          ['RST 4', 'Software', '0020H', 'Instruction CALL', 'N/A', 'Software (1-Byte)', '8 × 4 = 32 = 0020H (RST 5–7: 28/30/38H)']
        ]
      },
      {
        title: 'Essential 8085 Instructions: Bytes, Machine Cycles, T-States & Flags Affected',
        headers: ['Instruction', 'Addressing Mode', 'Bytes', 'Machine Cycles', 'T-States', 'Flags Affected', 'Critical Exam Trap'],
        rows: [
          ['MOV r1, r2', 'Register', '1', '1 (OF)', '4T', 'None', 'Data transfer never alters flags'],
          ['MVI r, data8', 'Immediate', '2', '2 (OF+MR)', '7T', 'None', 'MVI M, data8 takes 10T (OF+MR+MW)'],
          ['LXI rp, data16', 'Immediate', '3', '3 (OF+MR+MR)', '10T', 'None', 'Loads 16-bit pair (low byte first)'],
          ['LDA addr16', 'Direct', '3', '4 (OF+MR+MR+MR)', '13T', 'None', 'STA addr16 also 3B, 4MC, 13T'],
          ['ADD r', 'Register', '1', '1 (OF)', '4T', 'All 5 (S,Z,AC,P,CY)', 'ADD M takes 7T (OF+MR)'],
          ['INR r / DCR r', 'Register', '1', '1 (OF)', '4T', 'S, Z, AC, P ONLY', 'Does NOT modify Carry (CY) flag!'],
          ['INX rp / DCX rp', 'Register', '1', '1 (OF)', '6T', 'NONE', 'Does NOT affect Z flag (delay trap!)'],
          ['DAD rp', 'Register', '1', '3 (OF+BI+BI)', '10T', 'CY ONLY', 'Adds rp to HL; 16-bit addition'],
          ['JNZ addr16', 'Direct (Branch)', '3', '3 / 2', '10T (taken) / 7T', 'None', 'Last loop iteration uses 7T!'],
          ['CALL addr16 / RET', 'Direct / Implied', '3 / 1', '5 / 3', '18T / 10T', 'None', 'CALL pushes PC (SP−2); RET pops PC']
        ]
      }
    ],
    formulas: [
      { name: 'Maximum Addressable Memory Capacity (n-bit address bus)', eq: 'Memory = 2^n bytes   (8085: 2^16 = 65,536 B = 64 KB)' },
      { name: 'Internal Operating Clock Frequency & T-State Period', eq: 'f_clk = [[f_crystal|2]]   ⇒   T_state = [[1|f_clk]]' },
      { name: 'Total Software Delay Loop Execution Time', eq: 'T_delay = [[Total T_states|f_clk]] = Total T_states × T_state' },
      { name: '8-Bit Single-Register Delay Loop (MVI + DCR + JNZ)', eq: 'T_loop = 7 + (N × 14) − 3 = 14 N + 4   (max N = 255 = FFH)' },
      { name: '16-Bit Register-Pair Delay Loop (LXI + DCX + MOV + ORA + JNZ)', eq: 'T_nested = 10 + (N × 24) − 3 = 24 N + 7   (max N = 65,535 = FFFFH)' },
      { name: 'Software Restart (RST n) Vector Address', eq: 'Vector Address = (8 × n)_10   converted to 4-digit Hex' },
      { name: 'Number of Memory Chips Required', eq: 'N_chips = [[Total Memory Required|Capacity per Chip]]' },
      { name: 'Address Lines Required per Memory Chip', eq: 'k = log_2 (Chip Size in Bytes) = [[ln(Bytes)|ln(2)]]' },
      { name: 'Stack Pointer Update on PUSH / CALL and POP / RET', eq: 'SP_push = SP_old − 2,    SP_pop = SP_old + 2' },
      { name: 'Single-Transfer Memory Bus Bandwidth', eq: 'BW = [[Data Width (Bytes) × f_clk|T_states per transfer]]' }
    ],
    workedExamples: [
      {
        title: 'Example 9.1: 8085 Flag Register & PSW Byte Evaluation After Addition',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: '8085 Flag Register Bit Positions: S(D7) Z(D6) X(D5) AC(D4) X(D3) P(D2) X(D1) CY(D0)',
        problem: 'After executing the 8085 instructions "MVI A, 9BH" followed by "ADI 78H", find the final hexadecimal value in Accumulator A, the state of all 5 flags (S, Z, AC, P, CY), and the Flag Register hex byte.',
        steps: `Given Data:
A = 9BH = 1001 1011₂
Operand = 78H = 0111 1000₂

Step 1 (৮-বিট বাইনারি যোগ):
  1 0 0 1   1 0 1 1   (9BH)
+ 0 1 1 1   1 0 0 0   (78H)
────────────────────
1 0 0 0 1   0 0 1 1   (113H)

Step 2 (Accumulator ফলাফল):
নিম্ন ৮-বিট = 0001 0011₂ = ==13H== (D₇ = 0)

Step 3 (৫টি ফ্ল্যাগ মূল্যায়ন):
• S (Sign = D₇) = ==0== (ফলাফল পজিটিভ)
• Z (Zero) = ==0== (ফলাফল 13H ≠ 00H)
• AC (Auxiliary Carry, D₃→D₄ ক্যারি): নিম্ন নিবল 1011 + 1000 = 1 0011 ⇒ ==1==
• P (Parity): 0001 0011-এ তিনটি '1' আছে (বিজোড়/Odd) ⇒ ==0==
• CY (Carry, D₇ থেকে ক্যারি): 1 + 0 + 1 = 10 ⇒ ==1==

Step 4 (Flag Register Hex Byte গঠন):
Bit pattern: S Z 0 AC 0 P 0 CY = 0 0 0 1  0 0 0 1₂ = ==11H==

Answer:
A = ==13H== | S = ==0==, Z = ==0==, AC = ==1==, P = ==0==, CY = ==1== | Flag Byte = ==11H==`,
        shortcut: 'Remember 8085 Parity flag P = 1 for EVEN number of 1s (and check D₃→D₄ nibble overflow separately for AC!).'
      },
      {
        title: 'Example 9.2: Exact Single-Register Software Delay Loop Timing at 2 MHz',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: 'Counting T-States Carefully Across MVI, DCR, and Conditional JNZ Instructions',
        problem: 'Calculate the exact total time delay generated by the following 8085 delay routine running at internal clock frequency f_clk = 2 MHz: MVI C, FFH (7T); LOOP: DCR C (4T); JNZ LOOP (10T/7T).',
        steps: `Given Data:
f_clk = 2 MHz = 2 × 10^6 Hz,   Count N = FFH = 255₁₀
T-states: MVI = 7T,  DCR = 4T,  JNZ (true) = 10T,  JNZ (false) = 7T

Formula:
T_state = [[1|f_clk]]
T_total = 7 + N × (4 + 10) − 3 = 14 N + 4
T_delay = [[T_total|f_clk]]

Step 1 (T-state পিরিয়ড নির্ণয়):
T_state = [[1|2 × 10^6]] = 0.5 μs

Step 2 (মোট T-state গণনা):
প্রথম ২৪৪ নয়, পূর্ণ ২৫৪ বার লুপ চললে JNZ নেয় 10T, শেষ (২৫৫তম) বারে নেয় 7T (পার্থক্য −3T):
T_total = 7 + (255 × 14) − 3 = 7 + 3570 − 3 = ==3574 T-states==

Step 3 (মোট সময় বিলম্ব):
T_delay = 3574 × 0.5 μs = 1787 μs = ==1.787 ms==

Answer:
Total T-states = ==3574 T==, Exact Delay = ==1.787 ms==`,
        shortcut: 'Never forget to subtract 3T (10T − 7T) for the final iteration when JNZ falls through!'
      },
      {
        title: 'Example 9.3: Designing a 100 ms Nested 16-Bit Delay Loop at 3 MHz',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: '16-Bit Register Pair Delay Using LXI B, N / DCX B / MOV A,C / ORA B / JNZ',
        problem: 'Design a 100 ms software delay loop for an 8085 microprocessor operating at an internal clock frequency of 3 MHz (6 MHz crystal) using LXI B, N (10T), DCX B (6T), MOV A,C (4T), ORA B (4T), and JNZ LOOP (10T/7T). Find count N in decimal and hexadecimal.',
        steps: `Given Data:
T_delay = 100 ms = 0.1 s,   f_clk = 3 MHz
Loop body T-states (taken) = 6 + 4 + 4 + 10 = 24 T

Formula:
T_total = 10 + (24 × N) − 3 = 24 N + 7
T_delay = [[24 N + 7|f_clk]]

Step 1 (প্রয়োজনীয় মোট T-states):
T_total = T_delay × f_clk = 0.1 × (3 × 10^6) = ==300,000 T-states==

Step 2 (কাউন্ট N নির্ণয়):
24 N + 7 = 300,000
24 N = 299,993
N = [[299,993|24]] = 12,499.71 ≈ ==12,500₁₀==

Step 3 (হেক্সাডেসিমালে রূপান্তর):
12,500 = 3 × 4096 + 0 × 256 + 13 × 16 + 4 = ==30D4H==

Step 4 (প্রকৃত সময় যাচাই):
T_actual = [[24 × 12,500 + 7|3 × 10^6]] = [[300,007|3 × 10^6]] = ==100.0023 ms==

Answer:
Load ==LXI B, 30D4H== (N = ==12,500₁₀==); Actual Delay = ==100.0023 ms==`,
        shortcut: 'Remember why MOV A,C + ORA B is mandatory after DCX B: 16-bit DCX does NOT update the Zero flag!'
      },
      {
        title: 'Example 9.4: SIM Control Byte Construction (Interrupt Masking & SOD)',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: '8085 SIM Instruction Accumulator Format: SOD SDE X R7.5 MSE M7.5 M6.5 M5.5',
        problem: 'Write the 8085 Accumulator byte (in binary and hex) required before executing SIM in order to: mask RST 5.5 and RST 6.5, unmask (enable) RST 7.5, reset the RST 7.5 edge flip-flop, and output logic 1 on the SOD pin.',
        steps: `Formula:
SIM Accumulator Format:
D7=SOD | D6=SDE | D5=X | D4=R7.5 | D3=MSE | D2=M7.5 | D1=M6.5 | D0=M5.5

Step 1 (প্রতিটি বিট নির্ধারণ):
• D7 (SOD) = 1  (SOD পিনে লজিক 1 আউটপুট)
• D6 (SDE) = 1  (Serial Data Enable সক্রিয়)
• D5 (X)   = 0  (Don’t care → 0 ধরা হয়)
• D4 (R7.5)= 1  (RST 7.5 ফ্লিপ-ফ্লপ রিসেট)
• D3 (MSE) = 1  (Mask Set Enable সক্রিয় — আবশ্যক!)
• D2 (M7.5)= 0  (RST 7.5 Unmasked / চালু)
• D1 (M6.5)= 1  (RST 6.5 Masked / বন্ধ)
• D0 (M5.5)= 1  (RST 5.5 Masked / বন্ধ)

Step 2 (বাইনারি ও হেক্স রূপান্তর):
Binary = 1 1 0 1   1 0 1 1₂
• Upper nibble: 1101₂ = 13₁₀ = D
• Lower nibble: 1011₂ = 11₁₀ = B
Hex Byte = ==DBH==

Step 3 (কোড স্নিপেট):
MVI A, DBH
SIM

Answer:
Accumulator Byte = ==1101 1011₂== = ==DBH==`,
        shortcut: 'Always double-check MSE (D3) = 1 when masking interrupts and SDE (D6) = 1 when outputting SOD — without those enable bits, SIM ignores your mask/SOD bits!'
      },
      {
        title: 'Example 9.5: Memory Interfacing — 32 KB RAM Using 8 KB Chips Starting at 8000H',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: 'Full Address Decoding Using 74LS138 (3-to-8 Decoder) for 8085 Memory Space',
        problem: 'Design an interface to provide 32 KB of RAM to an 8085 microprocessor using 8 KB RAM chips, starting at address 8000H. Find the number of chips required, address lines per chip, decoder lines, and exact start/end hex address range of each chip.',
        steps: `Given Data:
Total RAM = 32 KB,   Chip Size = 8 KB,   Start Address = 8000H

Formula:
N_chips = [[Total Memory|Chip Size]],   k = log_2 (Chip Size in Bytes)

Step 1 (চিপ সংখ্যা নির্ণয়):
N_chips = [[32 KB|8 KB]] = ==4 chips==

Step 2 (প্রতি চিপে অ্যাড্রেস লাইন ও ডিকোডার লাইন):
8 KB = 8 × 1024 = 8192 = 2^13 bytes
∴ প্রতি চিপে প্রয়োজনীয় অ্যাড্রেস লাইন k = ==13 lines (A₀–A₁₂)==
∴ অবশিষ্ট উচ্চ অ্যাড্রেস লাইন (ডিকোডারের জন্য) = 16 − 13 = ==3 lines (A₁₃, A₁₄, A₁₅)== (একটি 74LS138 যথেষ্ট!)

Step 3 (প্রতিটি চিপের হেক্স অ্যাড্রেস রেঞ্জ):
প্রতিটি 8 KB চিপের আকার = 2^13 = 8192₁₀ = 2000H bytes:
• Chip 1 (A₁₅A₁₄A₁₃ = 100): ==8000H to 9FFFH==
• Chip 2 (A₁₅A₁₄A₁₃ = 101): ==A000H to BFFFH==
• Chip 3 (A₁₅A₁₄A₁₃ = 110): ==C000H to DFFFH==
• Chip 4 (A₁₅A₁₄A₁₃ = 111): ==E000H to FFFFH==

Answer:
==4 chips== of 8 KB; ==A₀–A₁₂== to chips, ==A₁₃–A₁₅== to 74LS138; Overall range: ==8000H–FFFFH==`,
        shortcut: 'Memorize block step sizes in Hex: 1 KB = 0400H, 2 KB = 0800H, 4 KB = 1000H, 8 KB = 2000H, 16 KB = 4000H!'
      }
    ],
    setterTraps: [
      'Trap 1 (Crystal vs Internal Clock): A 6 MHz crystal across X₁–X₂ produces an INTERNAL operating clock of ONLY 3 MHz (divided by 2)! Always use f_clk = f_crystal / 2 in delay formulas!',
      'Trap 2 (INR/DCR vs INX/DCX Flags): INR and DCR affect S, Z, AC, P but NOT CY! Meanwhile INX and DCX affect NO flags at all (not even Z)!',
      'Trap 3 (Stack Direction): In 8085, the stack grows DOWNWARD toward lower addresses. PUSH/CALL decrements SP by 2; POP/RET increments SP by 2.',
      'Trap 4 (TRAP Triggering): TRAP is NOT just edge-triggered OR level-triggered — it is BOTH rising-edge AND high-level triggered (must rise and stay high to be recognized)!',
      'Trap 5 (8085 Parity Flag): P = 1 means EVEN number of 1s (00H has zero 1s → even → P = 1!), NOT odd parity!',
      'Trap 6 (SIM Mask Polarity): In SIM, bit = 1 means MASKED (disabled), and bit = 0 means UNMASKED (enabled). Also, forgetting MSE (D3 = 1) leaves existing masks unchanged!'
    ],
    uncommonFramework: 'BCS/BUET 8085 Problem-Solving Playbook: (1) Always verify whether frequency stated is Crystal (÷2 needed!) or Operating Clock. (2) For flag questions, convert hex operands cleanly into 8-bit binary nibbles first to catch AC (bit 3→4) and CY (bit 7→8) immediately. (3) For delay loops, separate outer setup T-states, taken loop iterations (N−1), and final fall-through iteration (subtract 3T for JNZ!). (4) For memory interfacing, compute chip size in Hex (8KB=2000H) and list exact A₁₅–A₀ binary boundaries to prevent off-by-1 errors.',
    mcqs: [
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'If a 6.144 MHz crystal is connected across X₁ and X₂ pins of an Intel 8085A microprocessor, what is its internal operating clock frequency?',
        options: ['6.144 MHz', '3.072 MHz', '1.536 MHz', '12.288 MHz'],
        ans: 1,
        exp: 'Formula:\nf_clk = [[f_crystal|2]] = [[6.144 MHz|2]] = ==3.072 MHz==\nAnswer: ==3.072 MHz==.'
      },
      {
        examTag: 'BTCL / PGCB AE',
        tag: 'BTCL / PGCB AE',
        q: 'Which signal is used to demultiplex the lower address bus A₀–A₇ from the AD₀–AD₇ pins of the 8085 using an external latch (74LS373)?',
        options: ['READY', 'ALE', 'HLDA', 'INTĀ'],
        ans: 1,
        exp: 'Concept:\nপ্রতিটি মেশিন সাইকেলের T₁ স্টেটে ==ALE (Address Latch Enable)== হাই হয়ে AD₀–AD₇ থেকে A₀–A₇ আলাদা করে ল্যাচে ধরে রাখে।\nAnswer: ==ALE==.'
      },
      {
        examTag: 'CAAB / BPDB AE',
        tag: 'CAAB / BPDB AE',
        q: 'During an Opcode Fetch machine cycle in the 8085, what are the values of (IO/M̄, S₁, S₀)?',
        options: ['(1, 1, 0)', '(0, 0, 1)', '(0, 1, 1)', '(1, 0, 1)'],
        ans: 2,
        exp: 'Concept:\nOpcode Fetch মেমোরি অপারেশন (IO/M̄ = 0) এবং S₁ = 1, S₀ = 1 ⇒ ==(0, 1, 1)==।\nAnswer: ==(0, 1, 1)==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'What is the maximum directly addressable memory space of the Intel 8085 microprocessor?',
        options: ['16 KB', '32 KB', '64 KB', '1 MB'],
        ans: 2,
        exp: 'Formula:\n16-bit অ্যাড্রেস বাস ⇒ 2^16 = 65,536 bytes = ==64 KB== (0000H to FFFFH)।\nAnswer: ==64 KB==.'
      },
      {
        examTag: 'BUET / BTCL AE',
        tag: 'BUET / BTCL AE',
        q: 'Which flag is NOT affected by the 8085 INR and DCR instructions?',
        options: ['Sign (S)', 'Zero (Z)', 'Parity (P)', 'Carry (CY)'],
        ans: 3,
        exp: 'Concept:\nINR এবং DCR ফ্ল্যাগ S, Z, AC, P পরিবর্তন করে, কিন্তু ==Carry (CY)== ফ্ল্যাগ কখনো পরিবর্তন করে না!\nAnswer: ==Carry (CY)==.'
      },
      {
        examTag: 'BCS Tech / PGCB AE',
        tag: 'BCS Tech / PGCB AE',
        q: 'What is the effect of executing the 8085 instruction "XRA A"?',
        options: ['Complements A', 'Clears A = 00H, sets Z = 1, resets CY = 0', 'Leaves A unchanged', 'Sets all bits of A to 1'],
        ans: 1,
        exp: 'Concept:\nA ⊕ A = ==00H==; তাই Z = 1, P = 1, S = 0, AC = 0 এবং CY = 0 হয় (এক বাইটের সেরা ক্লিয়ার ইন্সট্রাকশন)।\nAnswer: ==Clears A to 00H, sets Z to 1, resets CY to 0==.'
      },
      {
        examTag: 'BPDB / CAAB AE',
        tag: 'BPDB / CAAB AE',
        q: 'How many bytes and machine cycles does the instruction "LDA 2500H" require?',
        options: ['2 bytes, 3 MC', '3 bytes, 4 MC (13T)', '3 bytes, 3 MC (10T)', '1 byte, 1 MC (4T)'],
        ans: 1,
        exp: 'Concept:\nLDA 2500H = Opcode (1B) + 16-bit Address (2B) = ==3 bytes==।\nমেশিন সাইকেল: OF(4T) + MR(3T) + MR(3T) + MR(3T) = ==4 MC (13T)==।\nAnswer: ==3 bytes, 4 MC (13T)==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'If SP = 20FFH initially, what is the value of SP after executing "PUSH B" followed by "CALL 3000H"?',
        options: ['2103H', '20FBH', '20FDH', '2101H'],
        ans: 1,
        exp: 'Formula:\nপ্রতিটি PUSH ও CALL-এ SP ২ কমে:\nSP = 20FFH − 2 − 2 = 20FFH − 4 = ==20FBH==\nAnswer: ==20FBH==.'
      },
      {
        examTag: 'BTCL / BPDB AE',
        tag: 'BTCL / BPDB AE',
        q: 'Which 8085 hardware interrupt has the highest priority, is non-maskable, and is both edge- and level-triggered?',
        options: ['RST 7.5', 'TRAP', 'RST 6.5', 'INTR'],
        ans: 1,
        exp: 'Concept:\n==TRAP (RST 4.5, vector 0024H)== সর্বোচ্চ অগ্রাধিকারসম্পন্ন, Non-maskable এবং Edge+Level উভয় ট্রিগারড।\nAnswer: ==TRAP==.'
      },
      {
        examTag: 'PGCB / CAAB AE',
        tag: 'PGCB / CAAB AE',
        q: 'What is the vector address of the 8085 hardware interrupt RST 7.5?',
        options: ['0024H', '002CH', '0034H', '003CH'],
        ans: 3,
        exp: 'Formula:\nVector = 8 × 7.5 = 60₁₀ = 3 × 16 + 12 = ==003CH==\nAnswer: ==003CH==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'What is the vector address of the software restart instruction RST 5?',
        options: ['0020H', '0028H', '0030H', '0038H'],
        ans: 1,
        exp: 'Formula:\nVector = 8 × 5 = 40₁₀ = 2 × 16 + 8 = ==0028H==\nAnswer: ==0028H==.'
      },
      {
        examTag: 'BUET / BTCL AE',
        tag: 'BUET / BTCL AE',
        q: 'Which hardware interrupt in the 8085 is non-vectored and requires the CPU to assert INTĀ?',
        options: ['TRAP', 'RST 7.5', 'RST 5.5', 'INTR'],
        ans: 3,
        exp: 'Concept:\n==INTR== একটি নন-ভেক্টরড ইন্টারাপ্ট; অ্যাকনলেজ করতে INTĀ = 0 সিগন্যাল পাঠিয়ে বাহ্যিক চিপ থেকে অ্যাড্রেস/অপকোড নিতে হয়।\nAnswer: ==INTR==.'
      },
      {
        examTag: 'BCS Tech / BPDB AE',
        tag: 'BCS Tech / BPDB AE',
        q: 'Which 8085 instruction checks whether a 16-bit register pair BC has reached 0000H inside a delay loop after "DCX B"?',
        options: ['Just use JNZ LOOP directly', 'MOV A, C followed by ORA B', 'CMA followed by RRC', 'DAA'],
        ans: 1,
        exp: 'Concept:\nDCX B কোনো ফ্ল্যাগ পরিবর্তন করে না! তাই ==MOV A, C ও ORA B== করলে কেবল B=0 ও C=0 হলেই Z=1 হয়।\nAnswer: ==MOV A, C followed by ORA B==.'
      },
      {
        examTag: 'PGCB / CAAB AE',
        tag: 'PGCB / CAAB AE',
        q: 'How many T-states are consumed by the conditional jump instruction "JNZ LOOP" when the condition is TRUE vs FALSE?',
        options: ['10T (true) / 7T (false)', '7T (true) / 10T (false)', '13T (true) / 6T (false)', '4T (true) / 4T (false)'],
        ans: 0,
        exp: 'Concept:\nশর্ত সত্য হলে পুরো ১৬-বিট অ্যাড্রেস পড়তে ==10T== লাগে, আর মিথ্যা হলে ৩য় মেশিন সাইকেল বাদ পড়ে ==7T== লাগে।\nAnswer: ==10T (true) / 7T (false)==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'Which flags are affected by the 16-bit addition instruction "DAD rp"?',
        options: ['All 5 flags', 'Zero flag only', 'Carry flag (CY) only', 'No flags'],
        ans: 2,
        exp: 'Concept:\nDAD rp (HL ← HL + rp) শুধুমাত্র ==Carry flag (CY)== পরিবর্তন করে।\nAnswer: ==Carry flag (CY) only==.'
      },
      {
        examTag: 'BTCL / PGCB AE',
        tag: 'BTCL / PGCB AE',
        q: 'How many 4 KB RAM chips are required to build a 32 KB memory bank, and how many address lines go to each chip?',
        options: ['4 chips, 12 lines', '8 chips, 12 lines', '8 chips, 13 lines', '16 chips, 11 lines'],
        ans: 1,
        exp: 'Formula:\nN_chips = [[32 KB|4 KB]] = ==8 chips==\n4 KB = 2^12 bytes ⇒ ==12 address lines== (A₀–A₁₁)।\nAnswer: ==8 chips, 12 lines==.'
      },
      {
        examTag: 'BPDB / CAAB AE',
        tag: 'BPDB / CAAB AE',
        q: 'Which statement correctly distinguishes I/O-Mapped I/O from Memory-Mapped I/O in 8085?',
        options: ['I/O-Mapped uses 16-bit addresses and LDA/STA', 'I/O-Mapped uses 8-bit addresses (256 ports) and only IN/OUT instructions', 'Memory-Mapped uses IOR̄/IOW̄ signals', 'Memory-Mapped cannot use MOV A, M'],
        ans: 1,
        exp: 'Concept:\nI/O-Mapped এ ৮-বিট পোর্ট অ্যাড্রেস (00H–FFH = 256 পোর্ট), IO/M̄ = 1 এবং শুধুমাত্র ==IN/OUT== কাজ করে।\nAnswer: ==I/O-Mapped uses 8-bit addresses (256 ports) and only IN/OUT instructions==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'In the 8085 Flag Register, what is the value of the Parity flag (P) when Accumulator contains 00H after an ALU operation?',
        options: ['0 (no 1s means odd)', '1 (zero is an even count of 1s)', 'Undefined', 'Equal to CY'],
        ans: 1,
        exp: 'Concept:\n00H-এ \'1\'-এর সংখ্যা শূন্য, যা জোড় (Even) ⇒ Parity flag P = ==1== (এবং Z = 1)।\nAnswer: ==1 (zero is an even count of 1s)==.'
      },
      {
        examTag: 'BUET / BTCL AE',
        tag: 'BUET / BTCL AE',
        q: 'When the 8085 executes "RESET IN̄", which address is loaded into the Program Counter (PC)?',
        options: ['FFFFH', '0024H', '0000H', '003CH'],
        ans: 2,
        exp: 'Concept:\nRESET IN̄ সক্রিয় হলে PC = ==0000H== হয় এবং ইন্টারাপ্ট সিস্টেম (IE) ও HLDA রিসেট হয়।\nAnswer: ==0000H==.'
      },
      {
        examTag: 'PGCB / BPDB AE',
        tag: 'PGCB / BPDB AE',
        q: 'Which internal register pair is used as the default memory pointer when an 8085 instruction uses operand "M" (e.g., MOV A, M)?',
        options: ['BC', 'DE', 'HL', 'SP'],
        ans: 2,
        exp: 'Concept:\nRegister Indirect মোডে `M` সর্বদা ==HL== রেজিস্টার পেয়ার নির্দেশিত মেমোরি লোকেশনকে বোঝায়।\nAnswer: ==HL==.'
      }
    ],
    written: [
      {
        q: 'Explain the internal architecture of the Intel 8085 microprocessor with special reference to its register array, 5 flags (bit positions), Program Counter, Stack Pointer, and multiplexed AD₀–AD₇ bus demultiplexing using ALE and 74LS373.',
        marks: 10,
        diagram: 'fig-mp-8085-arch',
        diagramCaption: 'Intel 8085 Internal Architecture, Registers, Flags & Demultiplexed Bus System',
        framework: '1) Summarize 8085 key specs (8-bit data, 16-bit addr = 64 KB, +5V, f_crystal/2). 2) List A, BC/DE/HL, PC, SP, W/Z roles. 3) Draw bit map of Flag Register (S Z X AC X P X CY). 4) Explain ALE + 74LS373 demultiplexing.',
        modelAnswer: `Step 1 (Key Specifications):
Intel 8085A একটি 8-bit data, 16-bit address (2^16 = ==64 KB==), 40-pin DIP, +5 V NMOS প্রসেসর (অভ্যন্তরীণ ক্লক = [[f_crystal|2]])।

Step 2 (Register Array):
• Accumulator (A): 8-bit ALU ও ডেটা অপারেশন রেজিস্টার (A + Flags = 16-bit PSW)।
• General-Purpose: B, C, D, E, H, L (জোড়া বেঁধে BC, DE, HL; HL ডিফল্ট মেমোরি পয়েন্টার M)।
• Program Counter (PC, 16-bit): পরবর্তী ইন্সট্রাকশনের অ্যাড্রেস ধরে রাখে (Reset → 0000H)।
• Stack Pointer (SP, 16-bit): LIFO স্ট্যাক টপ (PUSH/CALL → SP − 2; POP/RET → SP + 2)।
• W, Z: অভ্যন্তরীণ অস্থায়ী রেজিস্টার (প্রোগ্রামারের অগম্য)।

Step 3 (Flag Register Bit Map):
D7=S | D6=Z | D5=X | D4=AC | D3=X | D2=P | D1=X | D0=CY
(P = 1 যখন '1'-এর সংখ্যা জোড়; AC = D3 থেকে D4 ক্যারি, কেবল DAA-তে ব্যবহৃত)।

Step 4 (Bus Demultiplexing via ALE + 74LS373):
পিন বাঁচাতে A₀–A₇ এবং D₀–D₇ একসাথে AD₀–AD₇ পিনে থাকে। মেশিন সাইকেলের প্রথম T-state (T₁)-এ ALE = ==1== হয়ে 74LS373 ল্যাচে A₀–A₇ ধরে রাখে; এরপর ALE = 0 হলে একই পিনগুলো D₀–D₇ ডেটা বাস হিসেবে কাজ করে।

Answer:
8085 integrates ==64 KB addressing, 5 status flags, and ALE-based bus demultiplexing== in a single +5 V 40-pin package.`
      },
      {
        q: 'Write an 8085 assembly language program to find the largest 8-bit unsigned number in an array of 10 bytes stored from memory location 2050H to 2059H, and store the largest number at 2060H. Add brief comments beside each instruction.',
        marks: 10,
        framework: '1) Initialize counter C = 09H (for remaining 9 comparisons) and pointer HL = 2050H. 2) Load first element into A as tentative max. 3) Loop: INX H, CMP M, JNC SKIP, MOV A, M. 4) Store final A at 2060H and HLT.',
        modelAnswer: `Step 1 (Algorithm):
প্রথম উপাদানটিকে সর্বোচ্চ ধরে নিয়ে বাকি ৯টি উপাদানের সাথে CMP M দ্বারা তুলনা করা হবে; যদি মেমোরির সংখ্যা বড় হয় (CY = 1), তবে সেটি A-তে কপি করা হবে।

Step 2 (8085 Assembly Program):
• LXI H, 2050H   ; HL পয়েন্টার প্রথম উপাদানে সেট
• MVI C, 09H     ; ১০টি সংখ্যার জন্য ৯টি তুলনা (Counter = 9)
• MOV A, M       ; প্রথম সংখ্যাটিকে প্রাথমিক সর্বোচ্চ ধরা হলো
• LOOP: INX H    ; পরবর্তী মেমোরি লোকেশনে যাও
• CMP M          ; A − M তুলনা (A < M হলে CY = 1)
• JNC SKIP       ; A ≥ M হলে (CY = 0) জাম্প করো
• MOV A, M       ; A < M হলে নতুন বড় সংখ্যাটি A-তে নাও
• SKIP: DCR C    ; কাউন্টার ১ কমাও
• JNZ LOOP       ; C ≠ 0 হলে লুপ চালাও
• STA 2060H      ; বৃহত্তম সংখ্যাটি 2060H-এ সংরক্ষণ করো
• HLT            ; প্রোগ্রাম শেষ

Answer:
After execution, ==2060H holds the maximum unsigned byte== from 2050H–2059H using 11 compact instructions.`
      },
      {
        q: 'List all five hardware interrupts of the Intel 8085 in descending order of priority with their vector addresses, triggering methods, and maskability. Also design the exact accumulator byte for SIM to mask RST 6.5, unmask RST 7.5 & RST 5.5, and enable serial output SOD = 0.',
        marks: 10,
        diagram: 'fig-mp-8085-arch',
        diagramCaption: '8085 Interrupt Priority Hierarchy & SIM Instruction Bit Structure',
        framework: '1) Present TRAP → RST 7.5 → RST 6.5 → RST 5.5 → INTR with vector formula n × 8, trigger, and maskability. 2) Lay out SIM D7–D0 bits. 3) Assign each bit carefully (note SDE=1, MSE=1) and convert to Hex.',
        modelAnswer: `Step 1 (5 Hardware Interrupts — Priority Order):
• 1. TRAP (RST 4.5): Vector ==0024H== | Rising-Edge + High-Level | Non-Maskable
• 2. RST 7.5: Vector ==003CH== | Rising-Edge (FF) | Maskable
• 3. RST 6.5: Vector ==0034H== | High-Level | Maskable
• 4. RST 5.5: Vector ==002CH== | High-Level | Maskable
• 5. INTR: ==Non-Vectored== | High-Level | Maskable (EI/DI; uses INTĀ)

Step 2 (SIM Control Byte Construction):
Format: D7=SOD | D6=SDE | D5=X | D4=R7.5 | D3=MSE | D2=M7.5 | D1=M6.5 | D0=M5.5
• SOD (D7) = 0  (serial output = 0)
• SDE (D6) = 1  (enable serial output latch)
• X   (D5) = 0
• R7.5(D4) = 0  (no flip-flop reset requested)
• MSE (D3) = 1  (enable interrupt masking)
• M7.5(D2) = 0  (RST 7.5 unmasked)
• M6.5(D1) = 1  (RST 6.5 masked)
• M5.5(D0) = 0  (RST 5.5 unmasked)

Step 3 (Binary to Hex):
0 1 0 0   1 0 1 0₂ = ==4AH==  (Code: MVI A, 4AH; SIM)

Answer:
TRAP (0024H) > RST 7.5 (003CH) > RST 6.5 (0034H) > RST 5.5 (002CH) > INTR | SIM Byte = ==4AH==`
      },
      {
        q: 'An 8085 system requires 16 KB of EPROM (starting at 0000H) and 16 KB of RAM (immediately following the EPROM), constructed using 4 KB memory chips. Calculate the total number of EPROM and RAM chips needed, address lines per chip, decoder requirement, and exact hex address range of each chip.',
        marks: 10,
        framework: '1) Compute chip counts (16KB / 4KB). 2) Determine address lines k = log₂(4096) = 12. 3) Assign remaining 4 lines (A₁₂–A₁₅) to decoding. 4) Tabulate exact start/end hex ranges (step = 1000H per 4 KB chip).',
        modelAnswer: `Given Data:
EPROM = 16 KB (start 0000H),  RAM = 16 KB (follows EPROM),  Chip size = 4 KB

Formula:
N_chips = [[Memory|4 KB]],   k = log_2(4096) = 12 lines,   Step = 1000H per 4 KB

Step 1 (চিপ সংখ্যা ও অ্যাড্রেস লাইন):
• EPROM chips = [[16 KB|4 KB]] = ==4 chips==
• RAM chips = [[16 KB|4 KB]] = ==4 chips== (Total = ==8 chips==)
• Address lines per chip: ==A₀–A₁₁ (12 lines)==
• Decoder lines: A₁₂–A₁₅ (4 lines; e.g., 74LS138 with A₁₅ = 0 enables all 8 chips for lower 32 KB!)

Step 2 (EPROM Hex Address Ranges — A₁₅ = 0, A₁₄ = 0):
• EPROM 1 (A₁₃A₁₂ = 00): ==0000H – 0FFFH==
• EPROM 2 (A₁₃A₁₂ = 01): ==1000H – 1FFFH==
• EPROM 3 (A₁₃A₁₂ = 10): ==2000H – 2FFFH==
• EPROM 4 (A₁₃A₁₂ = 11): ==3000H – 3FFFH==

Step 3 (RAM Hex Address Ranges — A₁₅ = 0, A₁₄ = 1):
• RAM 1 (A₁₃A₁₂ = 00): ==4000H – 4FFFH==
• RAM 2 (A₁₃A₁₂ = 01): ==5000H – 5FFFH==
• RAM 3 (A₁₃A₁₂ = 10): ==6000H – 6FFFH==
• RAM 4 (A₁₃A₁₂ = 11): ==7000H – 7FFFH==

Answer:
==4 EPROM + 4 RAM chips (4 KB each)==; EPROM: ==0000H–3FFFH==, RAM: ==4000H–7FFFH==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Intel 8086, Peripheral ICs, Microcontrollers & BCS Vault
  // =========================================================================
  {
    id: 'eee-cc-ch10-8086-interfacing-bcs-vault',
    title: 'Chapter 10: Intel 8086 Microprocessor (Pipelining & Segmentation), Peripheral ICs (8255/8253/8259/DMA), Microcontrollers & BCS Written Vault',
    textbook: 'Douglas V. Hall (Microprocessors and Interfacing) • A.K. Ray & K.M. Bhurchandi (Advanced Microprocessors) • Muhammad Ali Mazidi (8051 Microcontroller) • Ramesh Gaonkar • BCS Technical EEE 200 Written & BUET/BTCL/CAAB/PGCB/BPDB AE Vault',
    basicsBn: '8085-এর পরবর্তী প্রজন্ম Intel 8086 হলো প্রথম জনপ্রিয় 16-bit মাইক্রোপ্রসেসর, যার ২০-বিট অ্যাড্রেস বাস (1 MB মেমোরি), BIU/EU পাইপলাইনিং (6-byte Instruction Queue), সেগমেন্টেড মেমোরি (PA = Segment × 10H + Offset) এবং Even/Odd মেমোরি ব্যাংকিং আধুনিক কম্পিউটার আর্কিটেকচারের ভিত্তি গড়েছে। পাশাপাশি BCS Technical Written, BUET, BTCL, CAAB, PGCB ও BPDB AE পরীক্ষায় পেরিফেরাল ইন্টারফেসিং আইসি (8255 PPI Control Word, 8253/8254 Timer, 8259 PIC 64-interrupt Cascade, 8237/8257 DMA, 8251 USART), 8051 মাইক্রোকন্ট্রোলার বনাম মাইক্রোপ্রসেসর, RISC বনাম CISC এবং Von Neumann বনাম Harvard আর্কিটেকচার থেকে সরাসরি প্রশ্ন আসে। অধ্যায়ের শেষে সংযুক্ত হয়েছে পুরো বইয়ের (Comm + Control + 8085/8086) ১০ বছরের BCS Written Blueprint ও মাস্টার ট্র্যাপ-বাস্টার ভল্ট!',
    sections: [
      {
        heading: 'Intel 8086 Architecture: BIU & EU Pipelining, 6-Byte Queue & 16-Bit Registers',
        body: 'Intel 8086 একটি প্রকৃত **16-bit মাইক্রোপ্রসেসর** (16-bit ALU, 16-bit অভ্যন্তরীণ ও বাহ্যিক ডেটা বাস) এবং এতে **20-bit অ্যাড্রেস বাস** থাকায় এটি **`2^20 = 1,048,576` বাইট = `1 MB`** মেমোরি (00000H থেকে FFFFFH) অ্যাড্রেস করতে পারে।',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: 'Evolution from 8085 Non-Pipelined CPU to 8086 Dual-Unit (BIU + EU) Pipelining & Peripheral Interfacing',
        bullets: [
          '**BIU ও EU পাইপলাইনিং (2-Stage Fetch-Execute Overlap):** 8086-কে দুটি স্বাধীন ইউনিটে ভাগ করা হয়েছে—**Bus Interface Unit (BIU)** (মেমোরি থেকে ইন্সট্রাকশন ফেচ, ফিজিক্যাল অ্যাড্রেস হিসাব ও ডেটা ট্রান্সফার করে) এবং **Execution Unit (EU)** (ইন্সট্রাকশন ডিকোড ও এক্সিকিউট করে)। EU যখন পূর্বের ইন্সট্রাকশন এক্সিকিউট করে, BIU তখন সমান্তরালে পরবর্তী কোড ফেচ করে **6-byte FIFO Instruction Queue**-তে জমিয়ে রাখে!',
          '**Queue Flush ও 8088 তুলনা:** `JMP`, `CALL`, বা `RET` হলে পাইপলাইনে জমে থাকা প্রি-ফেচড কোড অকার্যকর হয়ে যায় (**Queue Flush**)। অন্যদিকে **Intel 8088**-এ বাহ্যিক ডেটা বাস ৮-বিট হওয়ায় এতে **4-byte Queue** থাকে (IBM PC-তে ব্যবহৃত!)।',
          '**জেনারেল-পারপাস রেজিস্টারসমূহ:** `AX` (Accumulator: `AH/AL`), `BX` (Base register), `CX` (Count register — loop ও shift কাউন্টার), `DX` (Data register — I/O পোর্ট ও গুণ/ভাগে)।',
          '**পয়েন্টার ও ইনডেক্স রেজিস্টার:** `SP` (Stack Pointer), `BP` (Base Pointer), `SI` (Source Index), `DI` (Destination Index) এবং **`IP`** (Instruction Pointer — BIU-তে থাকে)।',
          '**১৬-বিট ফ্ল্যাগ রেজিস্টার (৯টি সক্রিয় ফ্ল্যাগ):** ৬টি স্ট্যাটাস ফ্ল্যাগ (`OF, SF, ZF, AF, PF, CF` — 8085-এর ৫টি + **Overflow `OF`**!) এবং ৩টি কন্ট্রোল ফ্ল্যাগ (**`DF`** Direction, **`IF`** Interrupt Enable, **`TF`** Trap/Single-Step)।'
        ]
      },
      {
        heading: 'Segmented Memory, Physical Address Calculation & Even/Odd Banking (BHĒ & A₀)',
        body: '8086-এর সকল রেজিস্টার ১৬-বিটের হলেও অ্যাড্রেস বাস ২০-বিটের! এই ১৬-বিট রেজিস্টার দিয়ে ১ মেগাবাইট মেমোরি অ্যাড্রেস করার জন্য **Memory Segmentation** পদ্ধতি ব্যবহৃত হয়, যেখানে `1 MB` মেমোরিকে চারটি সক্রিয় **64 KB** সেগমেন্টে ভাগ করা হয়।',
        bullets: [
          '**ফিজিক্যাল অ্যাড্রেস সূত্র (অত্যন্ত গুরুত্বপূর্ণ!):** `PA = (Segment Register × 10H) + Offset Address` (অর্থাৎ সেগমেন্ট রেজিস্টারকে ৪-বিট বামে শিফট করে ১৬-বিট অফসেট যোগ করা হয়!)।',
          '**৪টি সেগমেন্ট ও ডিফল্ট অফসেট জোড়া:** `CS:IP` (Code Segment), `SS:SP` বা `SS:BP` (Stack Segment), `DS:BX/SI` (Data Segment), এবং `ES:DI` (Extra Segment — স্ট্রিং ডেস্টিনেশন)।',
          '**সেগমেন্টের ৪টি সোনালি নিয়ম:** (১) প্রতিটি সেগমেন্ট অবশ্যই **16-byte Paragraph Boundary** (শেষ ডিজিট `0H`)-তে শুরু হয় (`1 MB / 16 B = 65,536` প্যারাগ্রাফ); (২) ন্যূনতম আকার `16 bytes` ও সর্বোচ্চ **`64 KB`** (অফসেট `0000H–FFFFH`); (৩) সেগমেন্টগুলো পরস্পর ওভারল্যাপিং বা নন-ওভারল্যাপিং হতে পারে; (৪) একই ফিজিক্যাল অ্যাড্রেস একাধিক `Segment:Offset` জোড়া দিয়ে তৈরি হতে পারে!',
          '**Even/Odd Memory Banking (`BHĒ` ও `A₀`):** `1 MB` মেমোরিকে দুটি `512 KB` ব্যাংকে ভাগ করা হয়েছে—**Even Bank (`D₀–D₇`, সক্রিয় যখন `A₀ = 0`)** এবং **Odd Bank (`D₈–D₁₅`, সক্রিয় যখন `BHĒ = 0`)**।',
          '**Aligned বনাম Misaligned Word Access:** `(BHĒ, A₀) = (0, 0)` হলে একক বাস সাইকেলেই ১৬-বিট শব্দ পড়া যায় (ইভেন অ্যাড্রেসে!)। কিন্তু **Odd অ্যাড্রেস** থেকে ১৬-বিট শব্দ পড়তে হলে **২টি বাস সাইকেল** লাগে (২× পেনাল্টি!)। `(1, 0)` = কেবল Even বাইট, `(0, 1)` = কেবল Odd বাইট, `(1, 1)` = নিষ্ক্রিয়।'
        ]
      },
      {
        heading: 'Minimum Mode vs Maximum Mode, 8086 vs 8085 & 8086 vs 8088',
        body: '8086 প্রসেসরের **`MN/MX̄`** (পিন 33) পিনটি `+5 V` অথবা `GND`-এ সংযুক্ত করে প্রসেসরটিকে দুটি ভিন্ন অপারেটিং মোডে চালানো যায়—**Minimum Mode (Single Processor)** এবং **Maximum Mode (Multiprocessor)**।',
        bullets: [
          '**Minimum Mode (`MN/MX̄ = +5 V / Logic 1`):** একক প্রসেসর সিস্টেমের জন্য। 8086 নিজেই সরাসরি সকল কন্ট্রোল সিগন্যাল (`ALE, DEN̄, DT/R̄, M/IŌ, RD̄, WR̄, HOLD, HLDA, INTĀ`) তৈরি করে।',
          '**Maximum Mode (`MN/MX̄ = GND / Logic 0`):** মাল্টিপ্রসেসর বা ম্যাথ কো-প্রসেসর (**`8087`**) যুক্ত সিস্টেমের জন্য। এতে **`8288` Bus Controller** চিপ কন্ট্রোল সিগন্যাল তৈরি করে এবং 8086-এর পিনগুলোতে `S₂̄, S₁̄, S₀̄, LOCK̄, QS₁/QS₀, RQ̄/GT̄₀, RQ̄/GT̄₁` সিগন্যাল পাওয়া যায়।',
          '**8085 বনাম 8086:** `8085` (8-bit, 64 KB, no pipeline, no segmentation, 1 ALU, 5 flags) বনাম `8086` (16-bit, 1 MB, 6-byte pipeline queue, 4 segments, 9 active flags, Min/Max mode, hardware MUL/DIV ইন্সট্রাকশন)।',
          '**8086 বনাম 8088:** অভ্যন্তরীণভাবে দুটিই ১৬-বিট (`1 MB` অ্যাড্রেসিং), তবে `8086`-এর বাহ্যিক ডেটা বাস **১৬-বিট** ও Queue **৬-বাইট** (ব্যবহার করে `M/IŌ` ও `BHĒ`), আর `8088`-এর বাহ্যিক ডেটা বাস **৮-বিট** ও Queue **৪-বাইট** (ব্যবহার করে `IO/M̄` ও `SSŌ`)।',
          '**8086-এর `TEST̄`, `LOCK̄` ও `WAIT` পিন:** `LOCK̄` মাল্টিপ্রসেসর শেয়ারড বাসে অ্যাটমিক অ্যাক্সেস নিশ্চিত করে; `WAIT` ও `TEST̄` `8087` কো-প্রসেসরের সাথে সিঙ্ক্রোনাইজেশনে ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Peripheral Interfacing ICs: 8255 PPI, 8253/8254 Timer, 8259 PIC, DMA & 8251 USART',
        body: 'বাস্তব মাইক্রোপ্রসেসর সিস্টেমে সেন্সর, কীপ্যাড, টাইমার, ডিসপ্লে, ইন্টারাপ্ট ও সিরিয়াল কমিউনিকেশন পরিচালনার জন্য বিশেষায়িত **Intel Programmable Peripheral ICs** ব্যবহার করা হয়।',
        bullets: [
          '**`8255A` PPI (Programmable Peripheral Interface):** মোট **২৪টি I/O পিন** — `Port A` (8-bit), `Port B` (8-bit), এবং `Port C` (8-bit, যা ৪-বিট করে `PC_upper` ও `PC_lower`-এ ভাগ করা যায়)। ৩টি I/O মোড: **Mode 0** (Simple I/O), **Mode 1** (Strobed/Handshaked I/O), **Mode 2** (Bidirectional — কেবল `Port A`!) এবং **BSR Mode** (`D₇ = 0`, কেবল `Port C`-এর একক বিট Set/Reset করার জন্য!)।',
          '**`8255A` Control Word (`D₇–D₀`):** `D₇=1` (I/O মোড), `D₆D₅` (PA মোড: `00`=M0, `01`=M1, `1X`=M2), `D₄` (PA: `1`=In, `0`=Out), `D₃` (PC_upper), `D₂` (PB মোড), `D₁` (PB দিক), `D₀` (PC_lower)। BSR মোডে: `D₇=0, D₆D₅D₄=XXX, D₃D₂D₁=`বিট নম্বর (0–7), `D₀=`(`1`=Set, `0`=Reset)।',
          '**`8253 / 8254` Programmable Interval Timer (PIT):** এতে **৩টি স্বাধীন ১৬-বিট ডাউন-কাউন্টার** রয়েছে। ৬টি মোড (`Mode 0–5`): `Mode 0` (Interrupt on Terminal Count), `Mode 2` (Rate Generator), **`Mode 3` (Square Wave Generator — `f_out = f_clk / N`)**। `8254`-এ `Read-Back` কমান্ড ও উচ্চ ফ্রিকোয়েন্সি (`10 MHz` পর্যন্ত) সুবিধা আছে।',
          '**`8259A` Programmable Interrupt Controller (PIC):** একটি চিপে **৮টি ভেক্টরড ইন্টারাপ্ট (`IR₀–IR₇`)** পরিচালনা করে। **১টি Master + ৮টি Slave ক্যাসকেড করলে সর্বোচ্চ `8 × 8 = 64`টি ইন্টারাপ্ট** পরিচালনা করা যায় (`m`টি স্লেভ হলে `N_INT = 8 + 7m`)!',
          '**`8237 / 8257` DMA Controller (Direct Memory Access):** CPU-কে বাইপাস করে মেমোরি ও হাই-স্পিড I/O-এর মধ্যে সরাসরি ডেটা স্থানান্তর করে (`HOLD/HLDA` হ্যান্ডশেক দ্বারা)। ৩টি ট্রান্সফার মোড: **Burst Mode** (পুরো ব্লক একবারে), **Cycle Stealing** (১ বাইট/সাইকেল করে), এবং **Transparent/Hidden Mode** (CPU বাস খালি থাকলে)।',
          '**`8251` USART:** Synchronous ও Asynchronous উভয় ধরনের সিরিয়াল কমিউনিকেশন সমর্থন করে (RS-232 ইন্টারফেসিংয়ে বহুল ব্যবহৃত)।'
        ]
      },
      {
        heading: 'Microprocessor vs Microcontroller (8051/AVR/ARM), RISC vs CISC & Harvard vs Von Neumann',
        body: 'আধুনিক এম্বেডেড সিস্টেম ও IoT যুগে BCS ও BUET AE পরীক্ষায় মাইক্রোপ্রসেসর বনাম মাইক্রোকন্ট্রোলার, **Intel 8051 স্পেসিফিকেশন**, এবং আর্কিটেকচারাল তুলনা থেকে নিয়মিত সংক্ষিপ্ত ও লিখিত প্রশ্ন আসে।',
        bullets: [
          '**Microprocessor বনাম Microcontroller:** মাইক্রোপ্রসেসরে (8085/8086/Core i7) কেবল CPU থাকে — RAM, ROM, Timer, I/O বাইরে যুক্ত করতে হয় (সাধারণ উদ্দেশ্যের কম্পিউটার, উচ্চ গতি/খরচ)। মাইক্রোকন্ট্রোলারে (8051/AVR/PIC/ARM Cortex-M/ESP32) **একই চিপে (SoC)** CPU + RAM + ROM + Timers + I/O + ADC + UART থাকে (নির্দিষ্ট এম্বেডেড কন্ট্রোল, কম পাওয়ার ও খরচ)।',
          '**Intel `8051` মূল স্পেসিফিকেশন (Exam Classic!):** 8-bit CPU, **`4 KB` অন-চিপ ROM**, **`128 Bytes` অন-চিপ RAM**, **৩২টি I/O পিন** (4×8-bit ports P0–P3), **২টি ১৬-বিট টাইমার (`T0, T1`)**, ১টি ফুল-ডুপ্লেক্স UART, **৫টি ইন্টারাপ্ট সোর্স** এবং `64 KB` বাহ্যিক কোড/ডেটা স্পেস (Harvard!)।',
          '**AVR, ARM ও Arduino ওভারভিউ:** Arduino Uno ব্যবহার করে `ATmega328P` (8-bit AVR RISC, 32 KB Flash, 2 KB SRAM, 10-bit ADC)। আধুনিক ইন্ডাস্ট্রিয়াল ও মোবাইল ডিভাইসে **ARM (32/64-bit RISC)** ব্যবহৃত হয় অতি উচ্চ পারফরম্যান্স/ওয়াট দক্ষতার জন্য।',
          '**RISC বনাম CISC:** **RISC** (ARM, MIPS, AVR): কম ও সরল ইন্সট্রাকশন, ফিক্সড লেংথ, Load-Store আর্কিটেকচার, বেশি রেজিস্টার, সিঙ্গেল-সাইকেল পাইপলাইন। **CISC** (x86/8086): জটিল ও ভেরিয়েবল-লেংথ ইন্সট্রাকশন, কম কোড সাইজ, মাইক্রোপ্রোগ্রামড কন্ট্রোল।',
          '**Von Neumann বনাম Harvard আর্কিটেকচার:** **Von Neumann** (8085/8086): প্রোগ্রাম ও ডেটা একই মেমোরি ও বাস শেয়ার করে (সহজ ডিজাইন, কিন্তু **Von Neumann Bottleneck** থাকে)। **Harvard** (8051/AVR/DSP): প্রোগ্রাম ও ডেটার জন্য **আলাদা মেমোরি ও আলাদা বাস**, ফলে একসাথে ইন্সট্রাকশন ও ডেটা ফেচ করা যায় (দ্রুততর!)।'
        ]
      },
      {
        heading: 'BCS Technical Paper I & II (Comm + Control + 8085/8086) 10-Year Written Blueprint & Master Trap-Buster Vault',
        body: 'এই সেকশনটি পুরো Book 5 (Chapters 1–10)-এর **পরীক্ষা-কেন্দ্রিক মাস্টার রোডম্যাপ**, যা BCS Technical EEE 200 Written এবং BUET / BTCL / CAAB / PGCB / BPDB AE পরীক্ষার সর্বোচ্চ নম্বর নিশ্চিত করতে সাহায্য করবে।',
        bullets: [
          '**Communication হাই-ইল্ড টপিক (Ch 1–4):** AM/DSB-SC/SSB পাওয়ার ও দক্ষতা (`P_t = P_c(1 + m²/2)`), FM ব্যান্ডউইথ (**Carson’s Rule `2(Δf + f_m)`**), সুপারহেটারোডাইন ইমেজ ফ্রিকোয়েন্সি (`f_s + 2 f_IF`), Nyquist স্যাম্পলিং (`f_s ≥ 2 f_m`), PCM বিট রেট ও SQNR (`6.02n + 1.76 dB`), Shannon Capacity (`C = B log₂(1 + SNR)`), এবং অপটিক্যাল ফাইবার NA/Acceptance Angle।',
          '**Control Systems হাই-ইল্ড টপিক (Ch 5–8):** Block Diagram ও Mason’s Gain Formula, ২য়-ক্রম ট্রানজিয়েন্ট (`ω_n, ζ, M_p, t_s`), Routh-Hurwitz ও `K_mar/ω_osc`, Steady-State Error (`K_p, K_v, K_a`), Root Locus (Centroid, Angles, Breakaway), Bode Plot (`GM, PM`), Z-N PID টিউনিং, Lead-Lag (`sin φ_m`), STM ও Kalman Rank Test (`Q_c, Q_o`)।',
          '**Microprocessor হাই-ইল্ড টপিক (Ch 9–10):** 8085 ব্লক ডায়াগ্রাম, ফ্ল্যাগ/PSW, ডিলে লুপ (`÷2` ক্রিস্টাল ও `−3T` JNZ), ৫টি হার্ডওয়্যার ইন্টারাপ্ট + `SIM/RIM`, RAM/ROM চিপ ডিকোডিং, 8086 BIU/EU + PA (`Seg×10H+Off`) + `BHĒ/A₀`, এবং `8255` Control Word / `8259` ক্যাসকেড।',
          '**লিখিত পরীক্ষায় পূর্ণ নম্বর পাওয়ার ৪-ধাপ কৌশল:** (১) প্রথমেই এক লাইনে **Given Data** ও **Formula**, (২) পরিষ্কার **Block/Pin/Flag Diagram**, (৩) প্রতিটি গাণিতিক ধাপ আলাদা লাইনে এককসহ (Unit) দেখানো, (৪) শেষে স্পষ্ট উত্তর বক্স ও ১ লাইনের ভৌত ব্যাখ্যা/যাচাই।',
          '**শেষ মুহূর্তের রিভিশন রুল (Night-Before Checklist):** কখনো `f_crystal` ও `f_clk` গুলিয়ে ফেলবেন না; কখনো `PA` গণনায় `Segment × 10H` করতে ভুলবেন না; কখনো `RST n`-এর `8×n` হেক্স রূপান্তর ভুলবেন না; এবং কখনো কন্ট্রোল প্রশ্নে ওপেন-লুপ ও ক্লোজড-লুপ `G(s)` গুলিয়ে ফেলবেন না!'
        ]
      }
    ],
    tables: [
      {
        title: 'Comprehensive Architecture Comparison: Intel 8085 vs Intel 8086 vs Intel 8088',
        headers: ['Specification / Feature', 'Intel 8085A', 'Intel 8086', 'Intel 8088', 'Exam / Note'],
        rows: [
          ['Data Bus (External)', '8-bit (AD₀–AD₇)', '16-bit (AD₀–AD₁₅)', '8-bit (AD₀–AD₇)', '8088 is 16-bit internal, 8-bit ext'],
          ['Address Bus Width', '16-bit', '20-bit', '20-bit', 'PA = Seg × 10H + Offset'],
          ['Max Memory Space', '64 KB (2^16)', '1 MB (2^20)', '1 MB (2^20)', '00000H to FFFFFH for 8086/88'],
          ['Instruction Pipelining', 'No (Sequential)', 'Yes (BIU + EU)', 'Yes (BIU + EU)', 'Overlaps fetch & execute'],
          ['Instruction Queue Size', 'None', '6 Bytes (FIFO)', '4 Bytes (FIFO)', 'Flushes on JMP/CALL/RET'],
          ['Memory Segmentation', 'No', 'Yes (CS, DS, SS, ES)', 'Yes (CS, DS, SS, ES)', 'Max segment = 64 KB'],
          ['Active Flags Count', '5 (S, Z, AC, P, CY)', '9 (6 status + 3 ctrl)', '9 (6 status + 3 ctrl)', 'Adds OF, DF, IF, TF'],
          ['Operating Modes', 'Single mode', 'Min & Max (MN/MX̄)', 'Min & Max (MN/MX̄)', 'Max mode uses 8288 + 8087'],
          ['Hardware MUL / DIV', 'No (software loop)', 'Yes (8/16-bit)', 'Yes (8/16-bit)', 'Direct instructions built-in'],
          ['Memory Banking', 'Single bank (8-bit)', 'Even/Odd (BHĒ, A₀)', 'Single bank (8-bit)', '8086 odd-word = 2 cycles']
        ]
      },
      {
        title: 'Major Intel Peripheral Interfacing ICs & 8051 Microcontroller Quick Map',
        headers: ['IC / Chip', 'Full Name', 'Key Capacity / Ports', 'Key Modes / Features', 'Primary Application / Formula'],
        rows: [
          ['8255A', 'Programmable Peripheral Interface', '24 I/O (PA, PB, PCU, PCL)', 'Mode 0, 1, 2 (PA only) & BSR', 'Parallel I/O; D7=1 I/O, D7=0 BSR'],
          ['8253 / 8254', 'Programmable Interval Timer', '3 × 16-bit down counters', 'Modes 0–5 (M3 = square wave)', 'f_out = f_clk / N; 8254 has Read-Back'],
          ['8259A', 'Programmable Interrupt Controller', '8 IRQs per chip (IR₀–IR₇)', 'Cascades up to 64 IRQs', '1 Master + m Slaves = 8 + 7m'],
          ['8237 / 8257', 'DMA Controller', '4 independent channels', 'Burst, Cycle-stealing, Transparent', 'Fast CPU-bypass transfer (HOLD/HLDA)'],
          ['8251', 'USART', 'Sync & Async serial', 'Programmable baud & framing', 'Serial comms (RS-232 interface)'],
          ['8288', 'Bus Controller', 'Used in 8086 Max Mode', 'Decodes S₂̄, S₁̄, S₀̄', 'Generates MEMR̄/MEMW̄/IOR̄/IOW̄/ALE'],
          ['8087', 'Math Coprocessor', '80-bit internal FP regs', 'IEEE-754 floating-point ops', 'Pairs with 8086 via WAIT/TEST̄'],
          ['8051 (MCU)', '8-bit Microcontroller', '4KB ROM, 128B RAM, 32 I/O', '2 Timers, UART, 5 IRQs, Harvard', 'Baud = f_osc / [12×32×(256−TH1)]'],
          ['74LS373', 'Octal D-Type Transparent Latch', '8-bit latch', 'Controlled by ALE pin', 'Demultiplexes AD₀–AD₇ → A₀–A₇']
        ]
      },
      {
        title: 'BCS Technical EEE (Comm + Control + Microprocessor) 10-Year Written Blueprint',
        headers: ['Exam Topic Area', 'Book 5 Chapter', 'Typical Marks', 'Most Repeated Question Type', 'Golden Formula / Trap'],
        rows: [
          ['AM / DSB-SC / SSB', 'Ch 1–2', '10–15', 'Modulation index, total power, BW, η', 'P_t = P_c(1 + m²/2); max η = 33.3%'],
          ['FM / PM & Superheterodyne', 'Ch 2–3', '10–12', 'Carson BW, image freq, IF selection', 'f_im = f_s + 2 f_IF; BW = 2(Δf + f_m)'],
          ['PCM, Sampling & Shannon', 'Ch 3–4', '10–15', 'Nyquist rate, SQNR, channel capacity', 'SQNR = 6.02n + 1.76 dB; C = B log₂(1+SNR)'],
          ['Fiber Optics & Link Budget', 'Ch 4', '8–10', 'Numerical aperture, path loss, V-number', 'NA = √(n₁² − n₂²); single-mode V < 2.405'],
          ['Block Diagram & SFG', 'Ch 5', '10–12', 'Mason’s Gain Formula derivation', 'Check ALL non-touching loop pairs!'],
          ['Time Response & Routh', 'Ch 5–6', '10–15', 'M_p, t_s, K_mar, ω_osc, e_ss (K_p/K_v/K_a)', 't_s(2%) = 4/(ζω_n); watch type number!'],
          ['Root Locus & Bode Plot', 'Ch 7', '10–15', 'Angles, centroid, breakaway, GM & PM', 'Centroid = (ΣP − ΣZ)/(P − Z)'],
          ['PID, Lead-Lag & State-Space', 'Ch 8', '10–15', 'Z-N PID, α/φ_m, STM Φ(t), Q_c/Q_o', 'Φ(0)=I check; transpose A in Q_o!'],
          ['8085 ISA, Delay & Interrupts', 'Ch 9', '10–15', 'Assembly, delay loop, SIM, memory map', 'f_clk = f_crystal/2; −3T on JNZ!'],
          ['8086, 8255/8259 & 8051', 'Ch 10', '10–12', 'PA calc, BHĒ/A₀, 8255 CW, 8259 cascade', 'PA = Seg×10H + Off; 8+7m IRQs']
        ]
      }
    ],
    formulas: [
      { name: '8086 Physical Address Calculation', eq: 'PA = (Segment Register × 10H) + Offset Address' },
      { name: '8086 Total Directly Addressable Memory', eq: 'Memory = 2^20 bytes = 1,048,576 B = 1 MB' },
      { name: '8086 Maximum Segment Size (16-bit Offset)', eq: 'Max Segment = 2^16 bytes = 64 KB   (0000H to FFFFH)' },
      { name: 'Total 16-Byte Paragraphs in 1 MB Memory', eq: 'N_paragraphs = [[1,048,576 B|16 B]] = 2^16 = 65,536 paragraphs' },
      { name: '8253 / 8254 Timer Square-Wave Output Frequency (Mode 3)', eq: 'f_out = [[f_clk|Count N]]   ⇒   N = [[f_clk|f_out]]' },
      { name: '8259A Cascaded Maximum Interrupts (1 Master + 8 Slaves)', eq: 'N_max = 8 × 8 = 64 vectored interrupts' },
      { name: '8259A Total Interrupts with m Slaves (m ≤ 8)', eq: 'N_INT = (8 − m) + 8 m = 8 + 7 m' },
      { name: 'DMA Effective Transfer Rate (Burst Mode)', eq: 'Throughput = [[Data Bus Width (Bytes) × f_clk|T_states per DMA cycle]]' },
      { name: '8051 Serial Baud Rate (Timer 1 Mode 2, SMOD = 0)', eq: 'Baud Rate = [[f_osc|12 × 32 × (256 − TH1)]]' },
      { name: '8086 Misaligned Word Bus-Cycle Overhead', eq: 'Overhead Ratio = [[2 bus cycles (odd addr)|1 bus cycle (even addr)]] = 2× transfer time' }
    ],
    workedExamples: [
      {
        title: 'Example 10.1: 8086 Physical Address, Segment Range & Overlapping Demonstration',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: '8086 20-Bit Physical Address Formation via Segment × 10H + 16-Bit Offset',
        problem: 'In an Intel 8086 system, CS = 2400H and IP = 0560H. Calculate (a) the 20-bit Physical Address (PA) of the next instruction, (b) the start and end address of the code segment, and (c) show another completely different CS:IP pair that maps to the exact same physical address.',
        steps: `Given Data:
CS = 2400H,   IP = 0560H

Formula:
PA = (Segment × 10H) + Offset
Start = Segment × 10H,   End = Start + FFFFH

Step 1 (Physical Address নির্ণয়):
CS × 10H = 24000H
PA = 24000H + 0560H = ==24560H==

Step 2 (Segment Start ও End Address):
Start Address = 24000H + 0000H = ==24000H==
End Address   = 24000H + FFFFH = ==33FFFH== (আকার = 64 KB)

Step 3 (একই PA তৈরির বিকল্প Segment:Offset জোড়া):
যদি CS_new = 2456H ও IP_new = 0000H ধরা হয়:
PA_check = 24560H + 0000H = ==24560H== (Verified!)
(অথবা 2000H:4560Hও একই 24560H দেবে!)

Answer:
PA = ==24560H== | Segment Range = ==24000H to 33FFFH== | Alternate Pair = ==2456H:0000H==`,
        shortcut: 'Simply append one "0" hex digit to the right of the Segment register, then add the 16-bit Offset!'
      },
      {
        title: 'Example 10.2: 8086 Even/Odd Memory Banking & BHĒ / A₀ Decoding',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: 'Even Bank (A₀=0, D₀–D₇) vs Odd Bank (BHĒ=0, D₈–D₁₅) Access Cycles',
        problem: 'Determine the values of (BHĒ, A₀) and the exact number of bus cycles required by an Intel 8086 to read a 16-bit word from (a) physical address 02040H and (b) physical address 02041H. Also state which data lines carry the low and high bytes.',
        steps: `Given Data:
Case (a): Word at 02040H (Even address: LSB = 0)
Case (b): Word at 02041H (Odd address: LSB = 1)

Concept:
• A₀ = 0 selects Even Bank (D₀–D₇)
• BHĒ = 0 selects Odd Bank (D₈–D₁₅)

Step 1 (Case a — Aligned Word at 02040H):
বাইট 02040H আছে Even ব্যাংকে (A₀ = 0) এবং বাইট 02041H আছে Odd ব্যাংকে (BHĒ = 0)।
তাই উভয় ব্যাংক একসাথে সক্রিয় হয়: (BHĒ, A₀) = ==(0, 0)==
Bus Cycles Required = ==1 bus cycle==
Data lines: 02040H → D₀–D₇ (low byte), 02041H → D₈–D₁₅ (high byte)

Step 2 (Case b — Misaligned Word at 02041H):
• Cycle 1 (Low byte from 02041H, Odd bank): (BHĒ, A₀) = ==(0, 1)== on D₈–D₁₅
• Cycle 2 (High byte from 02042H, Even bank): (BHĒ, A₀) = ==(1, 0)== on D₀–D₇
Bus Cycles Required = ==2 bus cycles== (2× speed penalty!)

Answer:
02040H: ==1 cycle, (0, 0)== | 02041H: ==2 cycles, (0, 1) then (1, 0)==`,
        shortcut: 'Even-address 16-bit word = 1 cycle (0,0). Odd-address 16-bit word = 2 cycles [(0,1) then (1,0)]!'
      },
      {
        title: 'Example 10.3: 8255A PPI I/O Mode & BSR Control Word Design',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: '8255A Control Register Bit Mapping for I/O Mode (D7=1) & BSR Mode (D7=0)',
        problem: 'Find the 8255A Control Word (in binary and hex) for: (a) I/O mode with Port A as Mode 0 Input, Port B as Mode 0 Output, Port C_upper as Output, and Port C_lower as Input; and (b) BSR mode to SET pin PC5 = 1.',
        steps: `Step 1 (Part a — I/O Mode Control Word):
Format: D7(I/O) D6 D5(PA Mode) D4(PA) D3(PCU) D2(PB Mode) D1(PB) D0(PCL)
• D7 = 1 (I/O Mode active)
• D6 D5 = 0 0 (Port A Mode 0)
• D4 = 1 (Port A Input)
• D3 = 0 (Port C_upper Output)
• D2 = 0 (Port B Mode 0)
• D1 = 0 (Port B Output)
• D0 = 1 (Port C_lower Input)
Binary = 1 0 0 1   0 0 0 1₂ = ==91H==

Step 2 (Part b — BSR Control Word to SET PC5 = 1):
Format: D7(0) D6 D5 D4(XXX=000) D3 D2 D1(Bit Select) D0(Set=1/Reset=0)
• D7 = 0 (BSR Mode)
• D6 D5 D4 = 0 0 0 (Don’t care → 0)
• D3 D2 D1 = 1 0 1 (Select PC5 = 5₁₀)
• D0 = 1 (SET PC5 = 1)
Binary = 0 0 0 0   1 0 1 1₂ = ==0BH==

Answer:
I/O Mode Control Word = ==91H== | BSR Control Word (PC5 = 1) = ==0BH==`,
        shortcut: 'Remember 8255 direction polarity: 1 = Input, 0 = Output (opposite of many modern DDR registers where 1 = Output!).'
      },
      {
        title: 'Example 10.4: 8253/8254 Timer Square-Wave Generator Count Calculation',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: 'Programming 8253/8254 Counter 0 in Mode 3 for Exact Square-Wave Generation',
        problem: 'An Intel 8253/8254 PIT receives a clock input of f_clk = 2 MHz at CLK0. Calculate the 16-bit binary count N (decimal and hex) to be loaded into Counter 0 (Mode 3) to generate a symmetrical 1 kHz square wave at OUT0. Specify the LSB and MSB bytes loaded.',
        steps: `Given Data:
f_clk = 2 MHz = 2 × 10^6 Hz,   f_out = 1 kHz = 10^3 Hz,   Mode = 3 (Square Wave)

Formula:
N = [[f_clk|f_out]]

Step 1 (ডেসিম্যাল কাউন্ট নির্ণয়):
N = [[2 × 10^6|10^3]] = ==2000₁₀==
(যেহেতু 2000 একটি জোড় সংখ্যা, আউটপুট ঠিক ৫০% ডিউটি সাইকেলের প্রতিসম স্কয়ার ওয়েভ হবে!)

Step 2 (১৬-বিট হেক্স রূপান্তর):
2000 = 0 × 4096 + 7 × 256 + 13 × 16 + 0 = ==07D0H==

Step 3 (LSB ও MSB লোডিং ক্রম):
8253/8254-এ প্রথমে LSB এবং পরে MSB লোড করতে হয়:
• LSB = ==D0H==
• MSB = ==07H==

Answer:
Count N = ==2000₁₀ (07D0H)== | Load LSB = ==D0H== first, then MSB = ==07H==`,
        shortcut: 'In Mode 3, an EVEN count gives an exact 50% duty cycle square wave; an ODD count stays high for (N+1)/2 cycles and low for (N−1)/2 cycles.'
      },
      {
        title: 'Example 10.5: 8259A Cascaded Interrupt Count & 8051 Serial Baud Rate Setup',
        diagram: 'fig-mp-8085-arch',
        diagramCaption: '8259A Master-Slave Cascade & 8051 Timer 1 Mode 2 Baud Rate Generator',
        problem: '(a) How many total vectored interrupts can be handled by 1 Master and 3 Slave 8259A PIC chips? (b) For an 8051 microcontroller with crystal f_osc = 11.0592 MHz and SMOD = 0, calculate the reload value TH1 (decimal and hex) for Timer 1 Mode 2 to obtain 9600 bps baud rate.',
        steps: `Part (a) — 8259A Interrupt Cascade:
Given Data: m = 3 slaves
Formula: N_INT = (8 − m) + 8 m = 8 + 7 m
Step 1:
N_INT = 8 + (7 × 3) = 8 + 21 = ==29 interrupts==
(চেক: মাস্টারে ৫টি ফ্রি IR + ৩টি স্লেভে ২৪টি = ২৯টি!)

Part (b) — 8051 Baud Rate Reload Value (TH1):
Given Data: f_osc = 11.0592 MHz,  Baud Rate = 9600 bps,  SMOD = 0
Formula:
Baud Rate = [[f_osc|12 × 32 × (256 − TH1)]]

Step 1 (256 − TH1 নির্ণয়):
[[11,059,200|12 × 32 × 9600]] = [[11,059,200|3,686,400]] = ==3==

Step 2 (TH1 নির্ণয়):
256 − TH1 = 3  ⇒  TH1 = 256 − 3 = ==253₁₀== = ==FDH== (−3 in 2’s complement!)

Answer:
(a) Total IRQs = ==29== | (b) 8051 Reload Value: TH1 = ==253₁₀ (FDH)==`,
        shortcut: 'Memorize 8051 TH1 @ 11.0592 MHz (SMOD=0): 9600 → FDH (−3), 4800 → FAH (−6), 2400 → F4H (−12), 1200 → E8H (−24)!'
      }
    ],
    setterTraps: [
      'Trap 1 (8086 Segment × 10H Rule): Always multiply Segment by 10H (16 decimal — append one hex zero!), NOT by 10 decimal! Forgetting hex shift gives totally wrong physical addresses.',
      'Trap 2 (8086 vs 8088 Queue & Bus): Both have 1 MB memory and 16-bit internal architecture, but 8086 has 16-bit external bus & 6-byte queue while 8088 has 8-bit external bus & 4-byte queue!',
      'Trap 3 (8255 Control Word Direction): In 8255A, logic 1 = INPUT and logic 0 = OUTPUT — the exact opposite of AVR/ARM/8051-style assumptions!',
      'Trap 4 (8259A Cascade Counting): Connecting m slaves to a Master consumes m Master IRQ pins! So total IRQs = 8 + 7m (NOT 8 + 8m!). For 8 slaves: 8 + 56 = 64.',
      'Trap 5 (8086 Odd Word Penalty): Reading a 16-bit word from an ODD physical address takes 2 bus cycles (not 1!), cutting effective bus bandwidth in half.',
      'Trap 6 (Von Neumann vs Harvard): 8085 and 8086 are Von Neumann (shared program/data bus); 8051 and AVR are Harvard (separate code and data memory buses).'
    ],
    uncommonFramework: 'BCS Technical Paper I & II (Book 5 Master Strategy): (1) Never memorize disconnected facts — group them into pairs: AM/FM, Nyquist/Shannon, Lead/Lag, Q_c/Q_o, 8085/8086, 8255/8259, RISC/CISC, Harvard/Von Neumann. (2) Always verify hex/binary nibble widths before writing final answers (20-bit = 5 hex digits for 8086 PA; 16-bit = 4 hex digits for 8085 addr; 8-bit = 2 hex digits for 8255/SIM). (3) Allocate time strictly: 1 mark ≈ 1 minute, leaving 10 minutes to sanity-check signs, units, and Φ(0)=I / PA conversions.',
    mcqs: [
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'What is the size of the instruction prefetch queue in the Intel 8086 and Intel 8088 microprocessors respectively?',
        options: ['4 bytes and 6 bytes', '6 bytes and 4 bytes', '8 bytes and 4 bytes', '6 bytes and 6 bytes'],
        ans: 1,
        exp: 'Concept:\n8086 (16-bit ext bus) = ==6-byte queue==; 8088 (8-bit ext bus) = ==4-byte queue==।\nAnswer: ==6 bytes and 4 bytes==.'
      },
      {
        examTag: 'BTCL / PGCB AE',
        tag: 'BTCL / PGCB AE',
        q: 'If DS = 3000H and SI = 1234H in an Intel 8086, what is the 20-bit physical address accessed?',
        options: ['04234H', '31234H', '30123H', '42340H'],
        ans: 1,
        exp: 'Formula:\nPA = (DS × 10H) + SI = 30000H + 1234H = ==31234H==\nAnswer: ==31234H==.'
      },
      {
        examTag: 'CAAB / BPDB AE',
        tag: 'CAAB / BPDB AE',
        q: 'What is the minimum and maximum size of a single memory segment in the Intel 8086?',
        options: ['1 byte and 1 MB', '16 bytes and 64 KB', '64 KB and 1 MB', '256 bytes and 32 KB'],
        ans: 1,
        exp: 'Concept:\nসেগমেন্ট ১৬-বাইট প্যারাগ্রাফ বাউন্ডারিতে শুরু হয় (মিনিমাম ==16 bytes==) এবং অফসেট ১৬-বিট হওয়ায় সর্বোচ্চ ==64 KB==।\nAnswer: ==16 bytes and 64 KB==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'Which two functional units inside the 8086 perform fetch and execute operations in parallel (pipelining)?',
        options: ['ALU and CU', 'BIU and EU', 'PC and SP', 'MMU and FPU'],
        ans: 1,
        exp: 'Concept:\n==BIU (Bus Interface Unit)== এবং ==EU (Execution Unit)== সমান্তরালে কাজ করে ২-স্টেজ পাইপলাইনিং নিশ্চিত করে।\nAnswer: ==BIU and EU==.'
      },
      {
        examTag: 'BUET / BTCL AE',
        tag: 'BUET / BTCL AE',
        q: 'When the 8086 reads a 16-bit word stored starting at an aligned EVEN physical address, what are (BHĒ, A₀) and how many bus cycles are needed?',
        options: ['(0, 1), 2 cycles', '(1, 0), 1 cycle', '(0, 0), 1 cycle', '(1, 1), 2 cycles'],
        ans: 2,
        exp: 'Concept:\nইভেন অ্যাড্রেস থেকে ১৬-বিট শব্দ পড়তে Even (A₀=0) ও Odd (BHĒ=0) উভয় ব্যাংক একসাথে সক্রিয় হয়: ==(0, 0), 1 cycle==।\nAnswer: ==(0, 0), 1 cycle==.'
      },
      {
        examTag: 'BCS Tech / PGCB AE',
        tag: 'BCS Tech / PGCB AE',
        q: 'Which pin on the 8086 selects between Minimum Mode (single processor) and Maximum Mode (multiprocessor)?',
        options: ['LOCK̄', 'MN/MX̄', 'TEST̄', 'READY'],
        ans: 1,
        exp: 'Concept:\nMN/MX̄ = ==1 (+5 V)== হলে Minimum Mode, আর MN/MX̄ = ==0 (GND)== হলে Maximum Mode (8288 বাস কন্ট্রোলারসহ)।\nAnswer: ==MN/MX̄==.'
      },
      {
        examTag: 'BPDB / CAAB AE',
        tag: 'BPDB / CAAB AE',
        q: 'Which of the three control flags does NOT exist in the 8085 but is added in the 8086 Flag Register?',
        options: ['Carry (CF)', 'Zero (ZF)', 'Direction (DF)', 'Parity (PF)'],
        ans: 2,
        exp: 'Concept:\n8086-এ নতুন যুক্ত হওয়া ৪টি ফ্ল্যাগ হলো OF (status) এবং ==DF, IF, TF== (control flags)।\nAnswer: ==Direction (DF)==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'In the Intel 8255A Programmable Peripheral Interface (PPI), which port supports Mode 2 (Bidirectional strobed I/O)?',
        options: ['Port A only', 'Port B only', 'Port C only', 'Both Port A and Port B'],
        ans: 0,
        exp: 'Concept:\n8255A-তে Mode 2 (Bidirectional Bus) শুধুমাত্র ==Port A==-এ সমর্থিত।\nAnswer: ==Port A only==.'
      },
      {
        examTag: 'BTCL / BPDB AE',
        tag: 'BTCL / BPDB AE',
        q: 'What is the 8255A Control Word (in hex) to configure ALL ports (A, B, C_upper, C_lower) as Mode 0 INPUT?',
        options: ['80H', '9BH', '89H', '90H'],
        ans: 1,
        exp: 'Formula:\nD7=1, D6D5=00, D4=1(PA in), D3=1(PCU in), D2=0, D1=1(PB in), D0=1(PCL in)\nBinary = 1001 1011₂ = ==9BH== (সব আউটপুট হলে 80H!)।\nAnswer: ==9BH==.'
      },
      {
        examTag: 'PGCB / CAAB AE',
        tag: 'PGCB / CAAB AE',
        q: 'In BSR mode of the 8255A PPI, what is the value of bit D7 in the control word?',
        options: ['1', '0', 'Don’t care', 'Toggles automatically'],
        ans: 1,
        exp: 'Concept:\nD7 = ==0== হলে BSR (Bit Set/Reset) মোড সক্রিয় হয় (কেবল Port C-এর জন্য), আর D7 = 1 হলে I/O মোড।\nAnswer: ==0==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'How many independent 16-bit counters are built inside the Intel 8253 / 8254 Programmable Interval Timer?',
        options: ['1', '2', '3', '4'],
        ans: 2,
        exp: 'Concept:\n8253/8254 চিপে ==3টি== স্বাধীন ১৬-বিট ডাউন-কাউন্টার (Counter 0, 1, 2) থাকে।\nAnswer: ==3==.'
      },
      {
        examTag: 'BUET / BTCL AE',
        tag: 'BUET / BTCL AE',
        q: 'What is the maximum number of vectored interrupts achievable by cascading Intel 8259A PIC chips (1 Master + 8 Slaves)?',
        options: ['16', '32', '56', '64'],
        ans: 3,
        exp: 'Formula:\nN_max = 8 + 7 × 8 = 8 + 56 = ==64 vectored interrupts==\nAnswer: ==64==.'
      },
      {
        examTag: 'BCS Tech / PGCB AE',
        tag: 'BCS Tech / PGCB AE',
        q: 'Which DMA transfer mode releases the system bus after transferring only one byte/word per bus cycle?',
        options: ['Burst mode', 'Cycle stealing mode', 'Transparent mode', 'Pipeline flush mode'],
        ans: 1,
        exp: 'Concept:\n==Cycle stealing mode==-এ প্রতি বার CPU থেকে ১টি বাস সাইকেল নিয়ে ১টি বাইট/ওয়ার্ড ট্রান্সফার করে বাস ছেড়ে দেওয়া হয়।\nAnswer: ==Cycle stealing mode==.'
      },
      {
        examTag: 'BPDB / CAAB AE',
        tag: 'BPDB / CAAB AE',
        q: 'Which Intel chip acts as a Bus Controller for the 8086 in Maximum Mode to generate MEMR̄, MEMW̄, IOR̄, and IOW̄?',
        options: ['8255', '8259', '8288', '8251'],
        ans: 2,
        exp: 'Concept:\nMaximum মোডে 8086-এর S₂̄, S₁̄, S₀̄ সিগন্যাল ডিকোড করে ==8288 Bus Controller== কন্ট্রোল সিগন্যাল তৈরি করে।\nAnswer: ==8288==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'What are the standard on-chip ROM and RAM sizes of the classic Intel 8051 microcontroller?',
        options: ['1 KB ROM, 64 B RAM', '4 KB ROM, 128 B RAM', '8 KB ROM, 256 B RAM', '32 KB ROM, 2 KB RAM'],
        ans: 1,
        exp: 'Concept:\nক্লাসিক 8051 মাইক্রোকন্ট্রোলারে ==4 KB ROM ও 128 Bytes RAM== (সাথে ৩২টি I/O পিন ও ২টি ১৬-বিট টাইমার) থাকে।\nAnswer: ==4 KB ROM, 128 B RAM==.'
      },
      {
        examTag: 'BTCL / BPDB AE',
        tag: 'BTCL / BPDB AE',
        q: 'Which architectural model uses separate memory spaces and separate buses for program instructions and data?',
        options: ['Von Neumann architecture', 'Princeton architecture', 'Harvard architecture', 'CISC-only architecture'],
        ans: 2,
        exp: 'Concept:\n==Harvard architecture== (8051/AVR/DSP)-এ প্রোগ্রাম ও ডেটার আলাদা বাস থাকায় একসাথে ফেচ ও ডেটা অ্যাক্সেস করা যায়।\nAnswer: ==Harvard architecture==.'
      },
      {
        examTag: 'PGCB / CAAB AE',
        tag: 'PGCB / CAAB AE',
        q: 'Which characteristic best describes a RISC processor compared to a CISC processor?',
        options: ['Variable-length complex instructions', 'Very few general-purpose registers', 'Fixed-length load-store instructions targeting single-cycle execution', 'No pipelining support'],
        ans: 2,
        exp: 'Concept:\n==RISC== (ARM/AVR/MIPS)-এ ফিক্সড-লেংথ ইন্সট্রাকশন, Load-Store মডেল এবং অধিক রেজিস্টার থাকে।\nAnswer: ==Fixed-length load-store instructions targeting single-cycle execution==.'
      },
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'What happens to the 6-byte instruction queue inside the 8086 BIU when a conditional jump is taken or CALL is executed?',
        options: ['Queue size doubles to 12 bytes', 'Queue is flushed (emptied) and refilled from the new address', 'Queue executes in reverse order', 'No change occurs'],
        ans: 1,
        exp: 'Concept:\nব্রাঞ্চিং হলে পূর্বে ফেচ করা অনুক্রমিক ইন্সট্রাকশনগুলো বাতিল হয়—একে ==Queue Flush== বলে।\nAnswer: ==Queue is flushed (emptied) and refilled from the new address==.'
      },
      {
        examTag: 'BUET / PGCB AE',
        tag: 'BUET / PGCB AE',
        q: 'What is the main purpose of the Intel 8251 peripheral chip in a microprocessor system?',
        options: ['Priority interrupt handling', 'DMA high-speed transfer', 'Synchronous/Asynchronous serial communication (USART)', 'Programmable interval timing'],
        ans: 2,
        exp: 'Concept:\n==8251== হলো Universal Synchronous/Asynchronous Receiver/Transmitter (==USART==)।\nAnswer: ==Synchronous/Asynchronous serial communication (USART)==.'
      },
      {
        examTag: 'BCS Tech / CAAB AE',
        tag: 'BCS Tech / CAAB AE',
        q: 'Why does the 8051 serial port commonly use an 11.0592 MHz crystal instead of a neat 12 MHz crystal?',
        options: ['12 MHz exceeds 8051 max rating', '11.0592 MHz divides evenly by 12×32 to yield exact standard baud rates (9600, 4800, etc.)', '12 MHz cannot drive Timer 0', 'To save ROM memory'],
        ans: 1,
        exp: 'Formula:\n[[11,059,200|12 × 32 × 9600]] = ==3== (একদম পূর্ণসংখ্যা, 0% Baud Error!)।\nAnswer: ==11.0592 MHz divides evenly by 12×32 to yield exact standard baud rates (9600, 4800, etc.)==.'
      }
    ],
    written: [
      {
        q: 'Explain the internal pipelined architecture of the Intel 8086 (BIU and EU) and its segmented memory organization. Given SS = 4000H, SP = 2500H, CS = 1A00H, IP = 0320H, calculate both physical addresses and the exact range of the Code Segment. State the four golden rules of 8086 segmentation.',
        marks: 10,
        diagram: 'fig-mp-8085-arch',
        diagramCaption: '8086 BIU/EU Two-Unit Pipelining & 20-Bit Segmented Address Translation',
        framework: '1) Contrast BIU (fetch, 6-byte queue, PA calc) and EU (decode, execute). 2) Compute both PAs with Seg×10H+Off. 3) Find CS range (Start to Start+FFFFH). 4) State all 4 golden rules of segmentation.',
        modelAnswer: `Step 1 (BIU & EU Pipelining):
• BIU: মেমোরি থেকে কোড ফেচ করে 6-byte FIFO Queue-তে রাখে এবং PA হিসাব করে।
• EU: Queue থেকে কোড ডিকোড ও এক্সিকিউট করে। দুটি ইউনিট সমান্তরালে চলায় গতি অনেক বাড়ে (জাম্প/কলে Queue Flush হয়)।

Step 2 (Physical Address Calculations):
Formula: PA = (Segment × 10H) + Offset
• Stack PA (SS:SP) = 40000H + 2500H = ==42500H==
• Code PA (CS:IP) = 1A000H + 0320H = ==1A320H==

Step 3 (Code Segment Address Range):
• Start = 1A000H + 0000H = ==1A000H==
• End = 1A000H + FFFFH = ==29FFFH== (Size = 64 KB)

Step 4 (4 Golden Rules of Segmentation):
• (1) প্রতিটি সেগমেন্ট ১৬-বাইট প্যারাগ্রাফ বাউন্ডারিতে (শেষ ডিজিট 0H) শুরু হয়।
• (2) সর্বনিম্ন আকার 16 bytes, সর্বোচ্চ ==64 KB==।
• (3) সেগমেন্টগুলো ওভারল্যাপিং বা নন-ওভারল্যাপিং হতে পারে।
• (4) একই PA একাধিক Segment:Offset জোড়ায় নির্দেশ করা যায়।

Answer:
SS:SP PA = ==42500H== | CS:IP PA = ==1A320H== | CS Range = ==1A000H–29FFFH==`
      },
      {
        q: 'Draw the functional overview and control word format of the Intel 8255A Programmable Peripheral Interface (PPI). Derive the exact control word in hex to configure Port A as Mode 1 output, Port B as Mode 0 input, and Port C (remaining free lines) as output. Also show the BSR word to reset bit PC2 to 0.',
        marks: 10,
        framework: '1) Summarize 8255A ports (PA, PB, PCU, PCL) and modes (0/1/2/BSR). 2) Lay out I/O control word D7–D0 carefully. 3) Verify bit by bit and convert to hex. 4) Construct BSR word for PC2 = 0.',
        modelAnswer: `Step 1 (8255A Functional Overview):
24টি প্রোগ্রামেবল I/O পিন: Port A (8-bit), Port B (8-bit), Port C (4+4 bit: PC_upper, PC_lower)।
মোডসমূহ: Mode 0 (Simple I/O), Mode 1 (Strobed I/O), Mode 2 (Bidirectional — শুধু PA), ও BSR (D7=0)।

Step 2 (I/O Mode Control Word Construction):
Format: D7=I/O | D6D5=PA Mode | D4=PA Dir | D3=PCU Dir | D2=PB Mode | D1=PB Dir | D0=PCL Dir
• D7 = 1 (I/O Mode)
• D6 D5 = 0 1 (Port A Mode 1)
• D4 = 0 (Port A Output)
• D3 = 0 (Port C_upper Output)
• D2 = 0 (Port B Mode 0)
• D1 = 1 (Port B Input)
• D0 = 0 (Port C_lower Output)
Binary = 1 0 1 0   0 0 1 0₂ = ==A2H==

Step 3 (BSR Word to Reset PC2 = 0):
Format: D7=0 | D6D5D4=000 | D3D2D1=Bit | D0=Set(1)/Reset(0)
• PC2 ⇒ 010₂; Reset ⇒ D0 = 0
Binary = 0 0 0 0   0 1 0 0₂ = ==04H==

Answer:
I/O Control Word = ==A2H== | BSR Control Word (Reset PC2) = ==04H==`
      },
      {
        q: 'Compare (a) Microprocessor vs Microcontroller, (b) RISC vs CISC, and (c) Von Neumann vs Harvard architectures in a crisp engineering format suitable for BCS Technical Written. Include Intel 8051 core specifications.',
        marks: 10,
        framework: '1) Contrast MPU vs MCU (integration, memory, cost, power, use-case). 2) Contrast RISC vs CISC (ISA length, regs, load-store, cycles). 3) Contrast Von Neumann vs Harvard (bus sharing, bottleneck, examples). 4) State 5 core 8051 specs.',
        modelAnswer: `Step 1 (Microprocessor vs Microcontroller):
• Microprocessor (8085/8086/Core i7): কেবল CPU চিপ; RAM/ROM/I/O বাইরে সংযুক্ত; উচ্চ গতি ও খরচ; সাধারণ কম্পিউটিং।
• Microcontroller (8051/AVR/ARM Cortex-M): একক চিপে CPU + RAM + ROM + Timer + I/O + ADC + UART; কম পাওয়ার ও খরচ; এম্বেডেড কন্ট্রোল।

Step 2 (RISC vs CISC):
• RISC (ARM/AVR/MIPS): সরল ফিক্সড-লেংথ ইন্সট্রাকশন, Load-Store মডেল, অধিক রেজিস্টার, সিঙ্গেল-সাইকেল পাইপলাইনিং।
• CISC (x86/8086): জটিল ভেরিয়েবল-লেংথ ইন্সট্রাকশন, কম কোড সাইজ, মাল্টি-সাইকেল হার্ডওয়্যার অপারেশন।

Step 3 (Von Neumann vs Harvard):
• Von Neumann (8085/8086): কোড ও ডেটা একই মেমোরি/বাস শেয়ার করে (সহজ ডিজাইন, তবে Von Neumann Bottleneck থাকে)।
• Harvard (8051/AVR/DSP): কোড ও ডেটার আলাদা মেমোরি ও বাস ⇒ সমান্তরালে ফেচ ও ডেটা অ্যাক্সেস (দ্রুততর)।

Step 4 (Classic Intel 8051 Specifications):
8-bit CPU, ==4 KB ROM==, ==128 B RAM==, ==32 I/O pins== (P0–P3), ==2×16-bit timers==, full-duplex UART, ==5 interrupts==, Harvard bus.

Answer:
Modern embedded systems favor ==Harvard + RISC microcontrollers== for real-time efficiency and low power.`
      },
      {
        q: 'What is DMA (Direct Memory Access)? Explain its three transfer modes (Burst, Cycle Stealing, Transparent) and compare Intel 8259A PIC cascading for 1 Master + 5 Slaves vs 1 Master + 8 Slaves. Also outline a concise 4-step answer template for scoring maximum marks in BCS Technical EEE Paper I & II (Comm + Control + Microprocessor).',
        marks: 12,
        diagram: 'fig-mp-8085-arch',
        diagramCaption: 'DMA HOLD/HLDA Bus Takeover & 8259A Cascaded Interrupt Architecture',
        framework: '1) Define DMA and HOLD/HLDA handshake. 2) Detail all 3 DMA transfer modes. 3) Compute 8259A totals using N_INT = 8 + 7m. 4) Present the 4-step BCS Written scoring blueprint.',
        modelAnswer: `Step 1 (DMA Principle & Handshake):
CPU-এর প্রতিটি বাইট কপি করার ধীরগতি এড়াতে DMA কন্ট্রোলার (8237/8257) ==HOLD== সিগন্যাল পাঠিয়ে বাস চায়। CPU বাস ছেড়ে HLDA = ==1== দিলে DMA সরাসরি মেমোরি ↔ I/O ডেটা স্থানান্তর করে।

Step 2 (3 DMA Transfer Modes):
• Burst Mode: পুরো ডেটা ব্লক একটানা স্থানান্তর করে (সর্বোচ্চ থ্রুপুট; CPU ততক্ষণ স্থগিত থাকে)।
• Cycle Stealing Mode: একবারে মাত্র ১টি বাইট/ওয়ার্ড স্থানান্তর করে বাস CPU-কে ফিরিয়ে দেয় (CPU ও DMA ভারসাম্য)।
• Transparent / Hidden Mode: কেবল তখনই ট্রান্সফার করে যখন CPU অভ্যন্তরীণ কাজে বাস ব্যবহার করছে না (CPU থ্রুপুট ০% ক্ষতি)।

Step 3 (8259A PIC Cascading):
Formula: N_INT = 8 + 7 m
• 1 Master + 5 Slaves (m = 5): N_INT = 8 + 7 × 5 = ==43 interrupts==
• 1 Master + 8 Slaves (m = 8): N_INT = 8 + 7 × 8 = ==64 interrupts== (সর্বোচ্চ!)

Step 4 (BCS Technical EEE Written 4-Step Scoring Template):
• (1) Given Data ও Standard Formula পরিষ্কারভাবে লিখুন।
• (2) প্রাসঙ্গিক Block / Pin / Vector / Flag ডায়াগ্রাম দিন।
• (3) প্রতিটি গাণিতিক ধাপ আলাদা লাইনে এককসহ (Unit) সমাধান করুন।
• (4) শেষে হাইলাইটেড ফাইনাল উত্তর ও ১-লাইনের ভৌত ব্যাখ্যা/যাচাই লিখুন।

Answer:
DMA bypasses CPU for high-speed I/O; 8259A gives ==43 IRQs (5 slaves)== and ==64 IRQs max (8 slaves)==.`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
