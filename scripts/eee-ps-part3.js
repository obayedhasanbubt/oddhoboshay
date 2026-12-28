// 🗼 Power Systems & Switchgear Protection — Part 3: Chapters 8 to 10 (Book 3 of 6)
// BCS Technical EEE 200 Written Paper II + BUET / PGCB / BPDB / DESCO / DPDC / NESCO / WZPDCL / BREB / EGCB / NWPGCL / APSCL AE
// Reference: Hadi Saadat, W.D. Stevenson & Grainger, V.K. Mehta, B. Ram & Vishwakarma, Sunil S. Rao & 10-Year Bangladesh Grid Vault

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Power System Stability & Automatic Generation Control (AGC)
  // =========================================================================
  {
    id: 'eee-ps-ch8-stability-agc',
    title: 'Chapter 8: Power System Stability — Swing Equation, Equal Area Criterion & Automatic Generation Control (AGC / ALFC)',
    textbook: 'Hadi Saadat (Ch. 11: Power System Stability & Ch. 12: Power System Control) • Grainger & Stevenson (Ch. 16) • V.K. Mehta • I.J. Nagrath & D.P. Kothari • BCS Technical EEE & PGCB/BPDB/NWPGCL/APSCL AE Vault',
    basicsBn: 'পাওয়ার সিস্টেম স্টেবিলিটি (Power System Stability) বলতে বোঝায় কোনো ছোট বা বড় ব্যাঘাতের (যেমন আকস্মিক লোড পরিবর্তন, ট্রান্সমিশন লাইন ট্রিপ বা ৩-ফেজ শর্ট-সার্কিট ফল্ট) পর বাংলাদেশের জাতীয় গ্রিডের (PGCB 400/230/132 kV) সমস্ত সিনক্রোনাস জেনারেটরগুলোর পুনরায় সিনক্রোনিজমে (Synchronism) ফিরে আসার এবং স্থিতিশীলভাবে চলার সক্ষমতা। জেনারেটরের রোটরের যান্ত্রিক গতির সমীকরণ বা সুইং সমীকরণ (Swing Equation) এবং এর সরাসরি জ্যামিতিক সমাধান ইকুয়াল এরিয়া ক্রাইটেরিয়ন (Equal Area Criterion) আমাদের বলে দেয় একটি ৩-ফেজ ফল্ট কত মিলিসেকেন্ডের মধ্যে (Critical Clearing Time) সার্কিট ব্রেকার দ্বারা বিচ্ছিন্ন না করলে জেনারেটর আউট-অফ-স্টেপ হয়ে ব্ল্যাকআউট ঘটাবে। অন্যদিকে, গ্রিডের ফ্রিকোয়েন্সি হুবহু ৫০ Hz ধরে রাখা (ALFC / AGC: P–f কন্ট্রোল) এবং বাস ভোল্টেজ স্থির রাখা (AVR: Q–V কন্ট্রোল) হলো পাওয়ার সিস্টেম কন্ট্রোলের দুটি পরস্পর-স্বাধীন স্তম্ভ। BCS Technical EEE Written Paper II এবং PGCB/BPDB/BUET AE পরীক্ষায় ইনার্শিয়া কনস্ট্যান্ট (H, M), সুইং সমীকরণের ত্বরণ, ক্রিটিক্যাল ক্লিয়ারিং অ্যাঙ্গেল ও সময় এবং স্পিড গভর্নর ড্রুপ (Droop) লোড শেয়ারিং থেকে প্রতি বছর নিশ্চিত গাণিতিক প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Power-Angle Curve, Steady-State Stability Limit & Stability Classification',
        body: 'একটি লসলেস ট্রান্সমিশন নেটওয়ার্কের (মোট ট্রান্সফার রিঅ্যাক্ট্যান্স `X`) মাধ্যমে ইনফিনিট বাস (`V ∠0°`)-এর সাথে যুক্ত সিনক্রোনাস জেনারেটরের (`E ∠δ`) প্রেরিত সক্রিয় ক্ষমতা (Active Power) পাওয়ার-অ্যাঙ্গেল সমীকরণ মেনে চলে: `P_e = [[E V|X]] sin δ = P_max sin δ`।',
        bullets: [
          '**স্টেডি-স্টেট স্টেবিলিটি (Steady-State Stability):** খুব ধীরগতির ও ক্ষুদ্র লোড পরিবর্তনের (Small, gradual disturbances) পর সিস্টেমের পুনরায় সিনক্রোনিজমে থাকার ক্ষমতা। এর সর্বোচ্চ সীমা হলো **Steady-State Stability Limit `P_max = [[E V|X]]`** যা পাওয়ার অ্যাঙ্গেল `δ = 90°`-এ অর্জিত হয়।',
          '**সিনক্রোনাইজিং পাওয়ার কোয়েফিশিয়েন্ট (`P_s` বা `S_p`):** পাওয়ার-অ্যাঙ্গেল বক্ররেখার ঢালই হলো সিনক্রোনাইজিং পাওয়ার কোয়েফিশিয়েন্ট: `P_s = [[dP_e|dδ]] = [[E V|X]] cos δ = P_max cos δ` (W/elec-rad বা pu/rad)। এটি রোটরের যেকোনো ক্ষুদ্র বিচ্যুতিকে ফিরিয়ে আনার "ইলেকট্রিক্যাল স্প্রিং স্টিফনেস" (Electrical Spring Stiffness) নির্দেশ করে!',
          '**স্টেডি-স্টেট স্থায়িত্বের শর্ত:** `0° < δ < 90°` অঞ্চলে `cos δ > 0 ⇒ P_s > 0`, তাই রোটর এগিয়ে গেলে বৈদ্যুতিক লোড বেড়ে তাকে টেনে পেছনে আনে (**Stable**)। কিন্তু `δ = 90°`-এ `P_s = 0` এবং `δ > 90°`-এ `P_s < 0` হওয়ায় জেনারেটর দ্রুত সিনক্রোনিজম হারিয়ে ফেলে (**Unstable / Pole Slipping**)।',
          '**ডাইনামিক / স্মল-সিগন্যাল স্টেবিলিটি (Dynamic / Small-Signal Stability):** ক্ষুদ্র ব্যাঘাতের পর স্বয়ংক্রিয় ভোল্টেজ রেগুলেটর (AVR), গভর্নর ও পাওয়ার সিস্টেম স্টেবিলাইজার (PSS)-এর ক্রিয়াসহ প্রথম `10–30 s` সময়ে অসিলেশন ড্যাম্প করে স্থির হওয়ার ক্ষমতা। দুর্বল ড্যাম্পিংয়ের ফলে লো-ফ্রিকোয়েন্সি ইন্টার-এরিয়া অসিলেশন (`0.2–2 Hz`) সৃষ্টি হতে পারে।',
          '**ট্রানজিয়েন্ট স্টেবিলিটি (Transient Stability):** বড় ও আকস্মিক ব্যাঘাতের (যেমন ৩-ফেজ শর্ট-সার্কিট ফল্ট, বড় জেনারেটর বা প্রধান ৪০০/২৩০ kV লাইন হঠাৎ ট্রিপ হওয়া) পর প্রথম সুইংয়ে (`First Swing`, প্রায় `0.5–1.5 s`) সিনক্রোনিজম বজায় রাখার ক্ষমতা। মনে রাখবেন: **Transient Stability Limit সর্বদা Steady-State Stability Limit-এর চেয়ে কম (`P_tr < P_ss`)** এবং `X` এর পরিবর্তে **Transient Reactance `X_d\'`** ব্যবহৃত হয়!',
          '**প্রায়োগিক অপারেটিং কোণ:** যদিও তাত্ত্বিক সীমা `δ = 90°`, বাস্তব গ্রিডে (যেমন PGCB) পর্যাপ্ত ট্রানজিয়েন্ট মার্জিন রাখতে স্বাভাবিক লোড অ্যাঙ্গেল সাধারণত `δ_0 = 20°–35°`-এর মধ্যে সীমাবদ্ধ রাখা হয়।'
        ]
      },
      {
        heading: 'Rotor Dynamics, Inertia Constants (H, M) & Multi-Machine Equivalent Inertia (H_eq)',
        body: 'ঘূর্ণায়মান জেনারেটর ও টারবাইনের রোটরে সঞ্চিত গতিশক্তি (Stored Kinetic Energy) হলো গ্রিডের প্রথম প্রাকৃতিক বাফার। ফল্টের প্রথম কয়েক মিলিসেকেন্ডে গভর্নর সাড়া দেওয়ার আগেই এই জড়তা ফ্রিকোয়েন্সি ও রোটর কোণ পরিবর্তনে বাধা দেয়।',
        bullets: [
          '**সঞ্চিত গতিশক্তি (Stored Kinetic Energy, KE):** সিনক্রোনাস কৌণিক বেগ `ω_sm` (mech-rad/s)-এ মোমেন্ট অব ইনার্শিয়া `J` (kg·m²) বিশিষ্ট রোটরের সঞ্চিত শক্তি: `KE = [[1|2]] J ω_sm^2` জুল (বা মেগাজুল, MJ)।',
          '**ইনার্শিয়া কনস্ট্যান্ট `H` (MJ/MVA বা Seconds):** মেশিনের রেটেড ৩-ফেজ আপাত ক্ষমতা `G` (MVA)-এর প্রতি MVA-তে সঞ্চিত গতিশক্তিকে `H` বলে: `H = [[Stored KE (MJ)|G (MVA)]] = [[1|2]] [[J ω_sm^2|G]]`। এর একক **MJ/MVA = Seconds**! `H`-এর বিশাল সুবিধা হলো মেশিনের সাইজ যা-ই হোক এর মান একটি সংকীর্ণ পরিসরে থাকে (Turbo-generator: `H = 3–9 s`, Hydro-generator: `H = 2–4 s`)।',
          '**অ্যাঙ্গুলার মোমেন্টাম কনস্ট্যান্ট `M`:** রোটরের ইলেকট্রিক্যাল কোণ `δ` অনুযায়ী `M`-এর দুটি মান পরীক্ষার জন্য মুখস্থ রাখা আবশ্যক: ইলেকট্রিক্যাল ডিগ্রিতে `M = [[G H|180 f]]` (MJ·s/elec-deg) এবং ইলেকট্রিক্যাল রেডিয়ানে `M = [[G H|π f]]` (MJ·s/elec-rad)। পার-ইউনিট (pu) সিস্টেমে `G = 1 pu` হওয়ায় `M_pu = [[H|180 f]]` (`s^2/elec-deg`) বা `[[H|π f]]` (`s^2/elec-rad`)।',
          '**বেস পরিবর্তনের সূত্র (Base Conversion of H):** যদি কোনো মেশিনের ইনার্শিয়া কনস্ট্যান্ট নিজস্ব রেটিং `G_old`-এ `H_old` হয়, তবে নতুন কমন সিস্টেম বেস `G_new`-এ এর মান হবে: `H_new = H_old × [[G_old|G_new]]` (সরাসরি অনুপাতে পরিবর্তিত হয়, কারণ মোট সঞ্চিত `KE = G H` ধ্রুবক!)।',
          '**কোহেরেন্ট প্যারালাল মেশিনের তুল্য `H_eq`:** একই বাসে যুক্ত `n` টি জেনারেটর একসাথে সুইং করলে (Coherent Machines), কমন বেস `G_base`-এ তুল্য ইনার্শিয়া কনস্ট্যান্ট হবে: `H_eq = H_1 [[G_1|G_base]] + H_2 [[G_2|G_base]] + ⋯ = [[∑ G_i H_i|G_base]]`।',
          '**দুটি মেশিনের আপেক্ষিক সুইং (Two-Machine to Single-Machine Equivalent):** যদি দুটি ফাইনাইট মেশিন পরস্পরের সাপেক্ষে (`δ_12 = δ_1 − δ_2`) সুইং করে, তবে তাদের তুল্য `M_eq` ও `H_eq` প্যারালাল রেজিস্টরের মতো কমে যায়: `M_eq = [[M_1 M_2|M_1 + M_2]]` এবং `H_eq = [[H_1 H_2|H_1 + H_2]]` (কমন বেসে)!'
        ]
      },
      {
        heading: 'The Swing Equation — Derivation, Physical Interpretation & Initial Rotor Acceleration',
        body: 'নিউটনের ঘূর্ণন গতির সূত্র (`J [[d^2 θ_m|dt^2]] = T_a = T_m − T_e`) থেকে সিনক্রোনাস রেফারেন্স ফ্রেমে রূপান্তর করে পাওয়ার সিস্টেমের সবচেয়ে গুরুত্বপূর্ণ নন-লিনিয়ার ডিফারেনশিয়াল সমীকরণ **Swing Equation** পাওয়া যায়।',
        bullets: [
          '**রোটর অ্যাঙ্গেল `δ` বনাম `θ_e`:** যেকোনো সময় `t`-এ রোটরের ইলেকট্রিক্যাল কৌণিক অবস্থান `θ_e(t) = ω_s t + δ(t)`, যেখানে `ω_s = 2π f` হলো সিনক্রোনাস কৌণিক বেগ এবং `δ(t)` হলো সিনক্রোনাসলি ঘূর্ণায়মান রেফারেন্স ফ্রেমের সাপেক্ষে রোটর কোণ (Load/Power Angle)।',
          '**দুইবার অবকলন (Double Differentiation):** `[[d θ_e|dt]] = ω_s + [[dδ|dt]]` এবং `[[d^2 θ_e|dt^2]] = [[d^2 δ|dt^2]]`। যেহেতু `θ_e = [[P|2]] θ_m`, তাই যান্ত্রিক ত্বরণ `α_m` ও ইলেকট্রিক্যাল ত্বরণ `α_e`-এর সম্পর্ক: `α_e = [[P|2]] α_m` (যেমন ৪-পোল মেশিনে `α_e = 2 α_m`)।',
          '**সুইং সমীকরণের প্রমিত রূপ:** `T_a = T_m − T_e` কে কৌণিক বেগ `ω_sm` দিয়ে গুণ করে পাওয়ারে নিলে: `M [[d^2 δ|dt^2]] = P_m − P_e = P_a` (MW বা pu), যেখানে `P_m` = টারবাইনের যান্ত্রিক ইনপুট পাওয়ার, `P_e = P_max sin δ` = বৈদ্যুতিক আউটপুট পাওয়ার, এবং `P_a` = অ্যাক্সিলারেটিং পাওয়ার (Accelerating Power)।',
          '**প্রারম্ভিক ত্বরণ ও ঘূর্ণন বেগ পরিবর্তন:** ফল্ট ঘটার মুহূর্তে `P_m` স্থির থাকে (গভর্নর ধীরগতির), কিন্তু `P_e` হঠাৎ কমে যায়; ফলে `P_a > 0` হয় এবং রোটর ত্বরিত হয়: `α = [[d^2 δ|dt^2]] = [[P_a|M]]` (`elec-deg/s^2` বা `elec-rad/s^2`)। অল্প সময় `Δt`-এ (যদি `α` ধ্রুবক ধরা হয়) কোণ বৃদ্ধি `Δδ = [[1|2]] α (Δt)^2`।',
          '**নন-লিনিয়ারিটি ও নিউমেরিক্যাল সলিউশন:** যেহেতু `P_e = P_max sin δ` একটি নন-লিনিয়ার ফাংশন, তাই সুইং সমীকরণ `M [[d^2 δ|dt^2]] = P_m − P_max sin δ`-এর সরাসরি অ্যানালিটিক্যাল ক্লোজড-ফর্ম সমাধান নেই। মাল্টি-মেশিন গ্রিডে এটি **Point-by-Point (Step-by-Step)**, **Modified Euler** বা **Runge-Kutta (RK4)** নিউমেরিক্যাল পদ্ধতিতে কম্পিউটারে সমাধান করা হয়।',
          '**সুইং কার্ভ (Swing Curve):** সময়ের (`t`) সাথে রোটর অ্যাঙ্গেল `δ(t)`-এর লেখচিত্রকে **Swing Curve** বলে। যদি `δ(t)` সর্বোচ্চ মানে পৌঁছে আবার নিচে নেমে আসে (`[[dδ|dt]] = 0` হওয়ার পর কমে), তবে সিস্টেম **Transiently Stable**; আর যদি `δ(t)` ক্রমাগত বাড়তেই থাকে তবে সিস্টেম **Unstable**!'
        ]
      },
      {
        heading: 'Equal Area Criterion (EAC) — Proof, Sudden Load Increase & Critical Clearing Angle/Time',
        body: 'একটি সিঙ্গেল-মেশিন ইনফিনিট-বাস (SMIB) বা টু-মেশিন সিস্টেমে সুইং সমীকরণ সমাধান না করেই কেবল `P_e–δ` বক্ররেখার ক্ষেত্রফল তুলনা করে ট্রানজিয়েন্ট স্টেবিলিটি নির্ণয়ের অসাধারণ জ্যামিতিক পদ্ধতি হলো **Equal Area Criterion**।',
        diagram: 'fig-ps-equal-area',
        diagramCaption: 'Equal Area Criterion (A_1 = A_2) on the Power-Angle curve showing accelerating area A_1, decelerating area A_2, initial angle δ_0, critical clearing angle δ_cr, and maximum swing limit δ_max = π − δ_0.',
        bullets: [
          '**গাণিতিক প্রমাণ (`A_1 = A_2`):** সুইং সমীকরণ `[[d^2 δ|dt^2]] = [[P_a|M]]`-এর উভয় পাশে `2 [[dδ|dt]]` গুণ করে সমাকলন করলে পাই: `([[dδ|dt]])^2 = [[2|M]] ∫_(δ_0)^(δ) (P_m − P_e) dδ`। রোটর সর্বোচ্চ সুইং কোণ `δ_m`-এ থেমে ফিরে আসতে হলে সেখানে আপেক্ষিক বেগ `[[dδ|dt]] = 0` হতে হবে! অর্থাৎ `∫_(δ_0)^(δ_m) (P_m − P_e) dδ = 0 ⇒ ∫_(δ_0)^(δ_1) (P_m − P_e) dδ = ∫_(δ_1)^(δ_m) (P_e − P_m) dδ ⇒ A_1 = A_2`!',
          '**ভৌত অর্থ (Kinetic Energy Balance):** ক্ষেত্রফল `A_1` (`P_m > P_e`) হলো ত্বরণের সময় রোটরে সঞ্চিত অতিরিক্ত গতিশক্তি (**Accelerating Area**), এবং ক্ষেত্রফল `A_2` (`P_e > P_m`) হলো ব্রেকিংয়ের সময় গ্রিডে ফিরিয়ে দেওয়া শক্তি (**Decelerating Area**)। সিস্টেম স্থিতিশীল থাকতে হলে অবশ্যই **`A_2(available) ≥ A_1`** হতে হবে!',
          '**কেস ১ — আকস্মিক যান্ত্রিক লোড বৃদ্ধি (Sudden Load Increase):** শূন্য লোড (`δ_0 = 0`) থেকে হঠাৎ `P_m` লোড দিলে সর্বাধিক যে লোড সিনক্রোনিজম না হারিয়ে নেওয়া যায় তা পাওয়া যায় `A_1 = A_2` শর্তে `P_m = 0.7246 P_max` (প্রায় `72.5% P_max`, যেখানে `δ_1 = 46.4°` এবং সর্বোচ্চ ওভারশুট `δ_max = 133.6°`)!',
          '**কেস ২ — প্যারালাল লাইনের একটি হঠাৎ ট্রিপ হলে:** দুটি প্যারালাল লাইনের একটি খোলা হয়ে গেলে রিঅ্যাক্ট্যান্স বেড়ে `P_max1` থেকে কমে `P_max2` হয়। রোটর `δ_0` থেকে এগিয়ে নতুন ভারসাম্য `δ_1` ছাড়িয়ে `δ_2` পর্যন্ত দোলে; `δ_max = π − δ_1`-এর ভেতরে `A_2 ≥ A_1` হলে সিস্টেম টিকে থাকে।',
          '**কেস ৩ — ক্রিটিক্যাল ক্লিয়ারিং অ্যাঙ্গেল (`δ_cr`) — সাধারণ ৩-ধাপ ফল্ট সূত্র:** প্রাক-ফল্ট `P_max1`, ফল্ট চলাকালীন `P_max2`, এবং ফল্ট-পরবর্তী `P_max3` হলে সর্বোচ্চ অনুমোদিত ক্লিয়ারিং অ্যাঙ্গেল: `cos δ_cr = [[P_m(δ_max − δ_0) + P_max3 cos δ_max − P_max2 cos δ_0|P_max3 − P_max2]]` (যেখানে `δ_0 = sin^-1(P_m/P_max1)` এবং `δ_max = π − sin^-1(P_m/P_max3)`, কোণগুলো **রেডিয়ানে** বসাতে হবে!)।',
          '**কেস ৪ — জিরো-পাওয়ার ফল্ট (`P_max2 = 0`, `P_max3 = P_max1`) ও ক্রিটিক্যাল ক্লিয়ারিং টাইম (`t_cr`):** জেনারেটর টার্মিনালে ৩-ফেজ ফল্ট হলে `P_e = 0` হওয়ায় সূত্রটি সরল হয়ে দাঁড়ায়: `cos δ_cr = (π − 2 δ_0) sin δ_0 − cos δ_0` এবং এই সময় ত্বরণ `α = [[P_m|M]]` ধ্রুবক থাকায় সরাসরি ক্রিটিক্যাল ক্লিয়ারিং টাইম পাওয়া যায়: `t_cr = √([[2 M (δ_cr − δ_0)|P_m]])` সেকেন্ড!'
        ]
      },
      {
        heading: 'Methods of Improving Steady-State & Transient Stability in Modern Grids',
        body: 'পাওয়ার-অ্যাঙ্গেল সূত্র `P_max = [[E V|X]]` এবং ইকুয়াল এরিয়া শর্ত `A_1 ≤ A_2` থেকে স্পষ্ট যে: (ক) ফল্ট দ্রুত দূর করে `A_1` কমানো, অথবা (খ) `P_max` বাড়িয়ে `A_2` বৃদ্ধি করাই স্থায়িত্ব উন্নতির মূল চাবিকাঠি।',
        bullets: [
          '**হাই-স্পিড সার্কিট ব্রেকার ও প্রটেক্টিভ রিলে (সবচেয়ে কার্যকর উপায়!):** `2–3` সাইকেলের (`40–60 ms`) আধুনিক SF₆ ব্রেকার ও নিউমেরিক্যাল রিলে দিয়ে `t_clear < t_cr` সময়ের মধ্যে ফল্ট বিচ্ছিন্ন করলে অ্যাক্সিলারেটিং এরিয়া `A_1` নাটকীয়ভাবে কমে যায়।',
          '**অটো-রিক্লোজিং সার্কিট ব্রেকার (Auto-Reclosing CB — Single-Pole Best!):** ওভারহেড লাইনের `80–85%` ফল্ট অস্থায়ী (Transient — বজ্রপাত/ফ্ল্যাশওভার)। দ্রুত ট্রিপ করে প্রায় `0.3–0.5 s` পর স্বয়ংক্রিয় রিক্লোজ করলে লাইন পুনরায় চালু হয়ে `P_max3` বেড়ে `P_max1`-এ ফিরে আসে! **Single-Pole Auto-Reclosing** (SLG ফল্টে কেবল ফল্টযুক্ত ১ ফেজ খোলা) সুস্থ ২ ফেজ দিয়ে পাওয়ার প্রবাহ চালু রাখায় স্থায়িত্ব সর্বাধিক বাড়ায়।',
          '**ট্রান্সফার রিঅ্যাক্ট্যান্স `X` হ্রাসকরণ:** `P_max = [[E V|X]]` বাড়াতে (১) **প্যারালাল ট্রান্সমিশন লাইন** যোগ করা, (২) **বান্ডেল্ড কন্ডাক্টর (Bundled Conductors)** ব্যবহার করে `L` কমানো, (৩) **সিরিজ ক্যাপাসিটর কম্পেনসেশন** (`X_net = X_L − X_C`) যুক্ত করা, এবং (৪) লো-রিঅ্যাক্ট্যান্স ট্রান্সফরমার ও উচ্চ SCR-যুক্ত জেনারেটর ব্যবহার করা।',
          '**হাই-স্পিড এক্সাইটেশন সিস্টেম (Fast AVR) ও PSS:** ফল্টের সময় টার্মিনাল ভোল্টেজ পড়ে গেলে দ্রুত স্ট্যাটিক থাইরিস্টর AVR (`Ceiling Voltage` বাড়িয়ে) অভ্যন্তরীণ `E` বাড়িয়ে `P_max` বৃদ্ধি করে। এর ফলে সৃষ্ট নেগেটিভ ড্যাম্পিং দূর করতে **Power System Stabilizer (PSS)** যোগ করা হয়।',
          '**ডাইনামিক ব্রেকিং রেজিস্টর (Braking Resistor) ও ফাস্ট ভালভিং (Fast Valving):** ফল্টের সময় অতিরিক্ত যান্ত্রিক শক্তি `P_a` শোষণ করতে জেনারেটর বাসে সাময়িক শান্ট ব্রেকিং রেজিস্টর সুইচ করা হয়, অথবা স্টিম টারবাইনের ইন্টারসেপ্ট ভালভ দ্রুত বন্ধ করে (`Fast Valving`) `P_m` কমানো হয়।',
          '**উচ্চ ট্রান্সমিশন ভোল্টেজ (400 kV / HVDC) ও ফ্যাক্টস (FACTS):** সিস্টেম ভোল্টেজ দ্বিগুণ করলে `P_max ∝ V^2` হওয়ায় ট্রান্সফার সীমা **৪ গুণ** বেড়ে যায়! পাশাপাশি **HVDC লিংক** (যেমন ভেড়ামারা HVDC ব্যাক-টু-ব্যাক) দুটি এসি গ্রিডকে অ্যাসিনক্রোনাসভাবে যুক্ত করায় কোনো অ্যাঙ্গেল স্টেবিলিটি সীমা থাকে না।'
        ]
      },
      {
        heading: 'Automatic Generation Control (AGC / ALFC) vs AVR — Governor Droop & Load Sharing',
        body: 'একটি আন্তঃসংযুক্ত পাওয়ার সিস্টেমে প্রতি সেকেন্ডে লোড বদলাচ্ছে, অথচ ফ্রিকোয়েন্সি `50 Hz ± 0.2 Hz` এবং ভোল্টেজ `±5%`-এর মধ্যে রাখতে দুটি ডিকাপল্ড (Decoupled) কন্ট্রোল লুপ কাজ করে: **ALFC / AGC (P–f Loop)** এবং **AVR (Q–V Loop)**।',
        bullets: [
          '**P–f ও Q–V ডিকাপলিং (Decoupling Principle — BCS Favorite!):** হাই-ভোল্টেজ ট্রান্সমিশন লাইনে `X ≫ R` হওয়ায় সক্রিয় ক্ষমতা `P` মূলত রোটর অ্যাঙ্গেল `δ` তথা **ফ্রিকোয়েন্সি `f`**-এর ওপর নির্ভরশীল (`ALFC` লুপ), আর রিঅ্যাক্টিভ ক্ষমতা `Q` মূলত **ভোল্টেজ মান `|V|`**-এর ওপর নির্ভরশীল (`AVR` লুপ)। AVR লুপ (`~0.1–0.5 s`) ALFC লুপের (`~2–10 s`) তুলনায় অনেক দ্রুতগতির হওয়ায় এদের ডিকাপল করে বিশ্লেষণ করা যায়।',
          '**স্পিড গভর্নর ড্রুপ ক্যারেক্টারিস্টিক (Speed Regulation / Droop `R`):** স্থিতিশীল প্যারালাল লোড শেয়ারিংয়ের জন্য প্রতিটি জেনারেটরের গভর্নরে একটি নেগেটিভ ঢাল (Drooping Characteristic) রাখা হয় — লোড বাড়লে ফ্রিকোয়েন্সি সামান্য কমে। পার-ইউনিট ড্রুপ: `R = [[Δf / f_0|ΔP / P_rated]]` (প্রচলিত মান `R = 4%` থেকে `5%`, অর্থাৎ নো-লোড থেকে ফুল-লোডে ফ্রিকোয়েন্সি `50 Hz` থেকে `48–47.5 Hz`-এ নামে)।',
          '**ড্রুপ অনুযায়ী প্যারালাল লোড শেয়ারিং (PGCB/BPDB Guaranteed Numerical!):** একাধিক জেনারেটর একই গ্রিডে (অভিন্ন `Δf`) চললে হঠাৎ লোড পরিবর্তন `ΔP_L` প্রতিটি ইউনিটের মধ্যে তাদের `[[P_rated|R]]` অনুপাতে বণ্টিত হয়: `ΔP_i = −[[Δf|R_i(Hz/MW)]]` ⇒ **`[[ΔP_1|ΔP_2]] = [[P_r1 / R_1|P_r2 / R_2]]`**। অর্থাৎ যার ড্রুপ `R` কম (খাড়া বৈশিষ্ট্য), সেই মেশিন বেশি লোড নেয়! সমান রেটিং ও সমান `%R` হলে সমানভাবে লোড ভাগ হয়।',
          '**প্রাইমারি ALFC লুপের সীমাবদ্ধতা (Steady-State Frequency Error):** কেবল প্রপোরশনাল স্পিড গভর্নর (Primary Loop) ফ্রিকোয়েন্সির পতন থামাতে পারে কিন্তু ফ্রিকোয়েন্সিকে হুবহু `50 Hz`-এ ফেরাতে পারে না — একটি স্থায়ী এরর থেকে যায়: `Δf_ss = −[[ΔP_L|1/R + D]] = −[[ΔP_L|β]]`, যেখানে `D = [[∂P_L|∂f]]` হলো লোড-ড্যাম্পিং কনস্ট্যান্ট এবং `β = [[1|R]] + D` হলো Area Frequency Response Characteristic (AFRC)।',
          '**সেকেন্ডারি AGC / ইন্টিগ্রাল কন্ট্রোল (Zero Steady-State Error!):** স্থায়ী ফ্রিকোয়েন্সি ত্রুটি সম্পূর্ণ শূন্য (`Δf_ss = 0`) করতে এবং ইন্টার-এরিয়া টাই-লাইন পাওয়ার ফ্লো (`ΔP_tie = 0`) নির্দিষ্ট মানে রাখতে **Area Control Error (`ACE = ΔP_tie + B Δf`)**-কে একটি **Integral Controller** (`-K_i/s`)-এর মাধ্যমে স্পিড চেঞ্জারে ফিড করা হয়!',
          '**অর্থনৈতিক প্রেরণ (Tertiary Control — Economic Dispatch):** সেকেন্ডারি AGC কয়েক মিনিটে ফ্রিকোয়েন্সি `50 Hz`-এ আনার পর প্রতি `5–15` মিনিট পরপর **Economic Load Dispatch (ELD)** প্রতিটি প্ল্যান্টের বেস-পয়েন্ট সেট করে সর্বনিম্ন জ্বালানি খরচে (`λ_1 = λ_2 = ⋯ = λ`) লোড বণ্টন নিশ্চিত করে।'
        ]
      }
    ],
    tables: [
      {
        title: 'Power System Stability Classification — Steady-State vs. Dynamic vs. Transient',
        headers: ['Feature / Parameter', 'Steady-State Stability', 'Dynamic (Small-Signal) Stability', 'Transient Stability'],
        rows: [
          ['Nature of Disturbance', 'Very small, slow & gradual load changes', 'Small disturbances with controller interaction', 'Large, sudden & severe (3-phase fault, line/unit trip)'],
          ['Time Horizon Analyzed', 'Long-term static equilibrium', '10 to 30 seconds (oscillation damping)', 'First swing: 0.5 to 1.5 seconds (up to 3–5 s)'],
          ['Generator Reactance Used', 'Synchronous reactance X_s (or X_d)', 'Transient & sub-transient with AVR/PSS', 'Transient reactance X_d\' (smaller than X_d)'],
          ['Analysis Tool / Criterion', 'P_s = dP/dδ = (EV/X) cos δ > 0 (δ < 90°)', 'Linearized state-space eigenvalues (Re(λ) < 0)', 'Equal Area Criterion (SMIB) & Swing Curve (RK4)'],
          ['Role of AVR & Governor', 'Ignored (fixed E and P_m assumed)', 'Essential (AVR, Governor & PSS explicitly modeled)', 'Governor too slow in first swing; fast AVR helps'],
          ['Stability Power Limit', 'Highest: P_max = EV / X_s (at δ = 90°)', 'Damping-limited oscillation boundary', 'Lowest: P_tr < P_ss (governed by A_1 ≤ A_2)'],
          ['Primary Failure Mode', 'Monotonic loss of synchronism past δ = 90°', 'Growing low-frequency oscillations (0.2–2 Hz)', 'First-swing pole slipping past δ_max = π − δ_0'],
          ['Key Remedy in Grid', 'Higher V, parallel lines, series capacitors', 'Power System Stabilizer (PSS), damper windings', 'Fast CBs (2–3 cycles), auto-reclosing, braking R'],
          ['Bangladesh PGCB Context', 'Steady corridor loading (East–West 400/230 kV)', 'Inter-area oscillation damping across grid', 'Surviving 230/400 kV fault without national blackout']
        ]
      },
      {
        title: 'Transient Stability Improvement Techniques — Physical Mechanism & Grid Impact',
        headers: ['Technique / Device', 'Parameter Modified', 'Effect on Equal Area (A_1 / A_2)', 'Practical Grid Application & Limitation'],
        rows: [
          ['High-Speed CB + Fast Relay (2–3 cycles)', 'Reduces clearing time t_c', 'Drastically shrinks accelerating area A_1', 'Most effective & universal method on 132–400 kV'],
          ['Single-Pole Auto-Reclosing', 'Opens only faulted phase on SLG', 'Maintains P_e during dead-time; restores P_max1', 'Clears 80%+ temporary lightning faults on EHV lines'],
          ['Parallel Transmission Lines', 'Cuts transfer reactance X in half', 'Doubles P_max; greatly expands A_2', 'High capital & Right-of-Way (RoW) cost'],
          ['Series Capacitor Compensation', 'Net X_net = X_L − X_C reduced', 'Boosts P_max & reduces δ_0; expands A_2', 'Risk of Sub-Synchronous Resonance (SSR) in thermal units'],
          ['Bundled Conductors (Twin/Quad)', 'Increases GMR → lowers L and X_L', 'Increases P_max & reduces corona loss', 'Standard on all PGCB 230 kV & 400 kV lines'],
          ['Fast Static AVR + High Ceiling V', 'Boosts internal EMF E during fault', 'Raises post-fault P_max3 → larger A_2', 'Must pair with PSS to avoid negative damping'],
          ['Shunt Dynamic Braking Resistor', 'Absorbs excess P_e during fault', 'Reduces net P_a = P_m − P_e → cuts A_1', 'Switched briefly (~0.5 s) near hydro/remote plants'],
          ['Turbine Fast Valving', 'Rapidly closes intercept steam valve', 'Cuts mechanical input P_m → cuts A_1', 'Applicable only to reheat steam turbines'],
          ['HVDC Transmission Link', 'Asynchronous DC link (no δ limit)', 'Eliminates angle stability & dampens AC swings', 'High converter cost; ideal for bulk links (Bheramara)']
        ]
      },
      {
        title: 'Power System Control Matrix — AGC (ALFC) vs. AVR & Multi-Level Frequency Control',
        headers: ['Control Aspect', 'ALFC / AGC (Load Frequency Control)', 'AVR (Automatic Voltage Regulator)'],
        rows: [
          ['Controlled Output Variable', 'System Frequency (f = 50 Hz) & Tie-Line Power (P_tie)', 'Generator Terminal / Bus Voltage Magnitude (|V|)'],
          ['Manipulated Power Quantity', 'Active Power P (MW) via steam/water/gas valve', 'Reactive Power Q (MVAR) via rotor DC field I_f'],
          ['Physical Coupling Law', 'Strong P–f / P–δ coupling (since X ≫ R)', 'Strong Q–V coupling (voltage drops ∝ Q X / V)'],
          ['Response Time Constant', 'Slow (2 to 10 seconds — turbine & rotor inertia)', 'Very Fast (0.1 to 0.5 seconds — static exciter)'],
          ['Primary Control Action', 'Speed Governor with 4%–5% Droop (Proportional)', 'Voltage Error Amplifier + Exciter Feedback'],
          ['Steady-State Error (Primary)', 'Non-zero Δf_ss = −ΔP_L / (1/R + D)', 'Small residual voltage droop compensated by high gain'],
          ['Secondary Control Action', 'Integral Controller on ACE = ΔP_tie + B Δf → Δf = 0', 'Reactive power sharing, ULTC taps & STATCOM/SVC'],
          ['Key Actuator Hardware', 'Governor flyball/digital sensor, pilot valve, servo', 'Potential transformer, rectifier, thyristor/brushless exciter'],
          ['Parallel Unit Sharing Rule', 'Shares ΔP inversely to Droop R (∝ P_rated / R)', 'Reactive droop compensation prevents circulating MVAR']
        ]
      }
    ],
    formulas: [
      {
        name: 'Power-Angle Equation & Steady-State Stability Limit (পাওয়ার-অ্যাঙ্গেল সমীকরণ)',
        eq: 'P_e = [[E V|X]] sin δ = P_max sin δ   |   P_max = [[E V|X]]   (at δ = 90°)'
      },
      {
        name: 'Synchronizing Power Coefficient (সিনক্রোনাইজিং পাওয়ার কোয়েফিশিয়েন্ট)',
        eq: 'P_s = [[dP_e|dδ]] = [[E V|X]] cos δ = P_max cos δ   (Stable iff P_s > 0, i.e., δ < 90°)'
      },
      {
        name: 'Stored Kinetic Energy & Inertia Constants H and M (ইনার্শিয়া কনস্ট্যান্ট)',
        eq: 'KE = G H  MJ   |   M = [[G H|180 f]]  MJ·s/elec-deg  =  [[G H|π f]]  MJ·s/elec-rad'
      },
      {
        name: 'Equivalent Inertia Constant on Common Base & Two-Machine Swing (তুল্য H)',
        eq: 'Coherent Parallel: H_eq = H_1 [[G_1|G_base]] + H_2 [[G_2|G_base]]   |   Two-Machine Relative: H_eq = [[H_1 H_2|H_1 + H_2]]'
      },
      {
        name: 'The Swing Equation & Initial Rotor Acceleration (সুইং সমীকরণ)',
        eq: 'M [[d^2 δ|dt^2]] = P_m − P_e = P_a   |   α_elec = [[P_a|M]]   |   α_mech = [[2|P]] α_elec'
      },
      {
        name: 'Equal Area Criterion Stability Condition (ইকুয়াল এরিয়া শর্ত)',
        eq: 'A_1 = ∫_(δ_0)^(δ_1) (P_m − P_e) dδ  =  A_2 = ∫_(δ_1)^(δ_m) (P_e − P_m) dδ   (Stable iff A_2(avail) ≥ A_1)'
      },
      {
        name: 'Critical Clearing Angle — General 3-Stage Fault (ক্রিটিক্যাল ক্লিয়ারিং অ্যাঙ্গেল)',
        eq: 'cos δ_cr = [[P_m(δ_max − δ_0) + P_max3 cos δ_max − P_max2 cos δ_0|P_max3 − P_max2]]   (δ_0, δ_max in radians!)'
      },
      {
        name: 'Critical Clearing Angle & Time — Zero-Power Fault (P_max2 = 0, P_max3 = P_max1)',
        eq: 'cos δ_cr = (π − 2 δ_0) sin δ_0 − cos δ_0   |   t_cr = √([[2 M (δ_cr − δ_0)|P_m]])  s'
      },
      {
        name: 'Speed Governor Droop / Regulation & Static Frequency Drop (গভর্নর ড্রুপ)',
        eq: 'R(pu) = [[Δf / f_0|ΔP / P_rated]]   |   Δf_ss = −[[ΔP_L|1/R_eq + D]] = −[[ΔP_L|β]]'
      },
      {
        name: 'Parallel Generator Droop Load Sharing & Area Control Error (AGC)',
        eq: '[[ΔP_1|ΔP_2]] = [[P_r1 / R_1|P_r2 / R_2]]   |   ACE = ΔP_tie + B Δf   (Integral control drives Δf → 0)'
      }
    ],
    workedExamples: [
      {
        title: 'Inertia Constants (H, M), Stored Kinetic Energy & Coherent Equivalent H_eq on Common Base',
        problem: 'A power station bus supplies two coherent 50 Hz synchronous generators operating in parallel: Unit 1 is rated 100 MVA with inertia constant H_1 = 5.0 MJ/MVA, and Unit 2 is rated 50 MVA with H_2 = 4.0 MJ/MVA. Calculate: (a) kinetic energy stored in each unit and total stored KE, (b) equivalent inertia constant H_eq on a common 100 MVA base, and (c) equivalent angular momentum constant M_eq in both MJ·s/elec-deg and MJ·s/elec-rad.',
        steps: 'Given Data:\nUnit 1: G_1 = 100 MVA, H_1 = 5.0 MJ/MVA\nUnit 2: G_2 = 50 MVA, H_2 = 4.0 MJ/MVA\nSystem frequency: f = 50 Hz,  Common Base: G_base = 100 MVA\n\nStep 1 (Stored Kinetic Energy in Each Unit & Total KE):\nFormula: KE = G × H\nKE_1 = 100 × 5.0 = ==500 MJ==\nKE_2 = 50 × 4.0 = ==200 MJ==\nTotal Stored KE = KE_1 + KE_2 = 500 + 200 = ==700 MJ==\n\nStep 2 (Equivalent Inertia Constant H_eq on 100 MVA Base):\nFormula: H_eq = H_1 [[G_1|G_base]] + H_2 [[G_2|G_base]] = [[Total KE|G_base]]\nH_eq = 5.0 × [[100|100]] + 4.0 × [[50|100]] = 5.0 + 2.0 = ==7.0 MJ/MVA (seconds)==\n\nStep 3 (Angular Momentum Constant M_eq in MJ·s/elec-deg & MJ·s/elec-rad):\nFormula (degrees): M_eq = [[G_base H_eq|180 f]]\nM_eq = [[100 × 7.0|180 × 50]] = [[700|9000]] = ==0.0778 MJ·s/elec-deg==\nFormula (radians): M_eq = [[G_base H_eq|π f]]\nM_eq = [[100 × 7.0|π × 50]] = [[700|157.08]] = ==4.456 MJ·s/elec-rad==\n\nAnswer: KE_1 = ==500 MJ==, KE_2 = ==200 MJ==, Total KE = ==700 MJ==, H_eq = ==7.0 s==, M_eq = ==0.0778 MJ·s/elec-deg== (or ==4.456 MJ·s/elec-rad==).',
        shortcut: 'দ্রুত যাচাই: `H_eq = [[∑ G_i H_i|G_base]]` হলো সবচেয়ে দ্রুত ও নির্ভুল উপায়; এবং `50 Hz`-এ `180 f = 9000` মুখস্থ রাখলে `M = [[KE|9000]]` মুহূর্তেই বের হয়!'
      },
      {
        title: 'Swing Equation — Initial Rotor Acceleration, Speed Rise & Angle Shift During a Fault (BUET/PGCB Classic)',
        problem: 'A 50 Hz, 4-pole, 100 MVA turbo-generator has an inertia constant H = 5.0 MJ/MVA. Initially it delivers 80 MW to the grid (mechanical input P_m = 80 MW). A sudden 3-phase fault reduces its electrical power output to 20 MW. Neglecting damping and governor action, calculate: (a) initial electrical acceleration α_elec (elec-deg/s²), (b) mechanical acceleration in RPM/s, (c) change in rotor angle Δδ after 5 cycles (0.1 s), and (d) rotor speed after 0.1 s.',
        steps: 'Given Data:\nf = 50 Hz,  P = 4 poles,  G = 100 MVA,  H = 5.0 MJ/MVA\nP_m = 80 MW,  P_e = 20 MW (during fault),  t = 5 cycles = [[5|50]] = 0.10 s\n\nStep 1 (Accelerating Power P_a & Constant M):\nP_a = P_m − P_e = 80 − 20 = ==60 MW==\nM = [[G H|180 f]] = [[100 × 5.0|180 × 50]] = [[500|9000]] = [[1|18]] = 0.05556 MJ·s/elec-deg\n\nStep 2 (Initial Electrical Rotor Acceleration α_elec):\nFormula: M [[d^2 δ|dt^2]] = P_a  ⇒  α_elec = [[P_a|M]]\nα_elec = [[60|1/18]] = 60 × 18 = ==1080 elec-deg/s^2==\n\nStep 3 (Mechanical Acceleration in mech-deg/s² & RPM/s):\nNumber of pole pairs = [[P|2]] = [[4|2]] = 2\nα_mech = [[α_elec|P/2]] = [[1080|2]] = 540 mech-deg/s^2\nSince 1 rev = 360° and 1 min = 60 s, 1 mech-deg/s^2 = [[60|360]] = [[1|6]] RPM/s:\nα_RPM = [[540|6]] = ==90 RPM/s==\n\nStep 4 (Change in Rotor Angle Δδ & New Speed N after t = 0.1 s):\nAssuming constant acceleration over t = 0.1 s:\nΔδ = [[1|2]] α_elec t^2 = [[1|2]] × 1080 × (0.1)^2 = 540 × 0.01 = ==5.40 elec-deg==\nSynchronous speed: N_s = [[120 f|P]] = [[120 × 50|4]] = 1500 RPM\nNew speed: N = N_s + α_RPM × t = 1500 + (90 × 0.1) = ==1509 RPM==\n\nAnswer: α_elec = ==1080 elec-deg/s²==, α_RPM = ==90 RPM/s==, Δδ = ==5.40°==, New Speed = ==1509 RPM==.',
        shortcut: 'পরীক্ষায় একক রূপান্তরের জাদু: `α_elec` (deg/s²) থেকে `RPM/s` বের করতে সরাসরি `α_RPM = [[α_elec|3 P]]` সূত্রটি ব্যবহার করুন! যাচাই: `[[1080|3 × 4]] = [[1080|12]] = 90 RPM/s` ✓!'
      },
      {
        title: 'Equal Area Criterion — Critical Clearing Angle (δ_cr) & Critical Clearing Time (t_cr) for Zero-Power Fault',
        problem: 'A 50 Hz synchronous generator with inertia constant H = 4.0 s delivers P_m = 1.0 pu to an infinite bus through a lossless reactance where P_max = 2.0 pu. A 3-phase short circuit occurs directly at the generator terminals reducing electrical power output to zero (P_e = 0). After the fault is cleared, the original transmission capability (P_max = 2.0 pu) is fully restored. Calculate: (a) initial operating angle δ_0 and maximum swing limit δ_max, (b) critical clearing angle δ_cr, and (c) critical clearing time t_cr in seconds and cycles.',
        diagram: 'fig-ps-equal-area',
        diagramCaption: 'Zero-power terminal fault Equal Area Criterion showing rectangular accelerating area A_1 = P_m(δ_cr − δ_0) equal to post-fault decelerating area A_2.',
        steps: 'Given Data:\nf = 50 Hz,  H = 4.0 s,  P_m = 1.0 pu,  P_max1 = P_max3 = 2.0 pu,  P_max2 = 0 pu\n\nStep 1 (Initial Angle δ_0 & Maximum Allowable Angle δ_max):\nFormula: P_m = P_max sin δ_0  ⇒  sin δ_0 = [[1.0|2.0]] = 0.500\nδ_0 = sin^-1(0.5) = ==30.0°== = [[π|6]] = 0.5236 rad\nδ_max = π − δ_0 = 180° − 30° = ==150.0°== = [[5π|6]] = 2.6180 rad\n\nStep 2 (Critical Clearing Angle δ_cr by Equal Area Criterion A_1 = A_2):\nSince P_max2 = 0 and P_max3 = P_max1, use the exact simplified formula:\ncos δ_cr = (π − 2 δ_0) sin δ_0 − cos δ_0\nSubstitute δ_0 = [[π|6]] rad, sin δ_0 = 0.5, cos δ_0 = 0.8660:\ncos δ_cr = (π − [[π|3]]) × 0.5 − 0.8660 = ([[2π|3]] × 0.5) − 0.8660 = 1.0472 − 0.8660 = 0.1812\nδ_cr = cos^-1(0.1812) = ==79.56°== = ==1.3886 rad==\n\nStep 3 (Per-Unit Angular Momentum M_pu & Critical Clearing Time t_cr):\nFormula (in radians): M_pu = [[H|π f]]\nM_pu = [[4.0|50 π]] = [[4.0|157.08]] = 0.025465 s^2/elec-rad\nDuring zero-power fault, P_a = P_m = constant, so:\nFormula: t_cr = √([[2 M_pu (δ_cr − δ_0)|P_m]])\nt_cr = √([[2 × 0.025465 × (1.3886 − 0.5236)|1.0]]) = √(0.050930 × 0.8650) = √(0.044054) = ==0.210 s==\nIn cycles at 50 Hz: Cycles = 0.210 × 50 = ==10.5 cycles==\n\nAnswer: δ_0 = ==30°==, δ_max = ==150°==, δ_cr = ==79.56°==, t_cr = ==0.210 s== (==10.5 cycles==).',
        shortcut: 'মহাবিপদজনক ফাঁদ এড়ান: `(π − 2 δ_0)` এবং `(δ_cr − δ_0)`-এ কোণ অবশ্যই **রেডিয়ানে (rad)** বসাতে হবে! আর `t_cr` সূত্রে `M_pu = [[H|π f]]` (rad) নিলে `δ`-ও rad-এ, আর `M_pu = [[H|180 f]]` (deg) নিলে `δ`-ও deg-এ নিতে হবে!'
      },
      {
        title: 'General 3-Stage Fault Critical Clearing Angle (Pre-Fault, During-Fault & Post-Fault Line Trip)',
        problem: 'A synchronous generator (E = 1.2 pu, X_d\' = 0.2 pu) is connected to an infinite bus (V = 1.0 pu) through two identical parallel transmission lines, each of reactance X_L = 0.4 pu. The generator delivers P_m = 1.2 pu. A 3-phase fault occurs on one of the lines such that the maximum power transfer during the fault drops to P_max2 = 0.8 pu. The faulted line is then isolated by circuit breakers at both ends. Calculate the critical clearing angle δ_cr.',
        steps: 'Given Data:\nE = 1.2 pu,  V = 1.0 pu,  X_d\' = 0.2 pu,  Each line X_L = 0.4 pu\nP_m = 1.2 pu,  P_max2 (during fault) = 0.8 pu\n\nStep 1 (Pre-Fault & Post-Fault Maximum Power Limits P_max1, P_max3):\nPre-fault (both parallel lines in service):\nX_1 = X_d\' + [[X_L|2]] = 0.2 + [[0.4|2]] = 0.4 pu  ⇒  P_max1 = [[1.2 × 1.0|0.4]] = ==3.0 pu==\nPost-fault (one faulted line tripped open):\nX_3 = X_d\' + X_L = 0.2 + 0.4 = 0.6 pu  ⇒  P_max3 = [[1.2 × 1.0|0.6]] = ==2.0 pu==\n\nStep 2 (Initial Angle δ_0 & Post-Fault Stability Limit δ_max):\nsin δ_0 = [[P_m|P_max1]] = [[1.2|3.0]] = 0.400  ⇒  δ_0 = 23.58° = 0.4115 rad  (cos δ_0 = 0.9165)\nsin δ_3 = [[P_m|P_max3]] = [[1.2|2.0]] = 0.600  ⇒  δ_3 = 36.87°\nδ_max = 180° − 36.87° = ==143.13°== = 2.4981 rad  (cos δ_max = −0.8000)\n\nStep 3 (Apply General 3-Stage Critical Clearing Angle Formula):\nFormula: cos δ_cr = [[P_m(δ_max − δ_0) + P_max3 cos δ_max − P_max2 cos δ_0|P_max3 − P_max2]]\nNumerator = 1.2 × (2.4981 − 0.4115) + 2.0 × (−0.8000) − 0.8 × (0.9165)\nNumerator = (1.2 × 2.0866) − 1.6000 − 0.7332 = 2.5039 − 2.3332 = 0.1707\nDenominator = 2.0 − 0.8 = 1.2000\ncos δ_cr = [[0.1707|1.2000]] = 0.1423\nδ_cr = cos^-1(0.1423) = ==81.82°==\n\nAnswer: P_max1 = ==3.0 pu==, P_max3 = ==2.0 pu==, δ_0 = ==23.58°==, δ_max = ==143.13°==, δ_cr = ==81.82°==.',
        shortcut: 'চিহ্নের সতর্কতা: যেহেতু `δ_max` সর্বদা `90°`-এর বেশি (২য় কোয়াড্র্যান্ট), তাই `cos δ_max` সর্বদা **ঋণাত্মক (`−ve`)** হবে! এখানে `cos(143.13°) = −0.800`।'
      },
      {
        title: 'AGC Speed Governor Droop & Parallel Generator Load Sharing (BPDB / PGCB / NWPGCL Favorite)',
        problem: 'Two 50 Hz generating units operate in parallel at a grid power plant: Unit 1 is rated 200 MW with 4% governor droop, and Unit 2 is rated 100 MW with 5% governor droop. Initially, both run at 50 Hz supplying 100 MW and 50 MW respectively (total 150 MW). A sudden load increase of ΔP_L = 70 MW occurs without secondary integral control. Neglecting load damping (D = 0), calculate: (a) steady-state frequency drop Δf and new frequency f_new, (b) additional MW shared by each unit, and (c) final MW output of each unit.',
        steps: 'Given Data:\nf_0 = 50 Hz,  ΔP_L = +70 MW,  D = 0\nUnit 1: P_r1 = 200 MW,  R_1 = 4% = 0.04 pu,  P_1(init) = 100 MW\nUnit 2: P_r2 = 100 MW,  R_2 = 5% = 0.05 pu,  P_2(init) = 50 MW\n\nStep 1 (Convert Per-Unit Droops to Actual Hz/MW Slopes):\nFormula: R(Hz/MW) = [[R(pu) × f_0|P_rated]]\nR_1 = [[0.04 × 50|200]] = [[2.0|200]] = 0.010 Hz/MW   ⇒   [[1|R_1]] = 100 MW/Hz\nR_2 = [[0.05 × 50|100]] = [[2.5|100]] = 0.025 Hz/MW   ⇒   [[1|R_2]] = 40 MW/Hz\n\nStep 2 (Equivalent System Stiffness & Frequency Drop Δf):\nTotal regulating stiffness: [[1|R_eq]] = [[1|R_1]] + [[1|R_2]] = 100 + 40 = 140 MW/Hz\nFormula: Δf = −[[ΔP_L|1/R_eq]]\nΔf = −[[70|140]] = ==−0.50 Hz==\nNew grid frequency: f_new = 50 − 0.50 = ==49.50 Hz==\n\nStep 3 (Additional Load Shared by Each Unit & Final Outputs):\nΔP_1 = −[[Δf|R_1]] = [[0.50|0.010]] = ==+50.0 MW==   ⇒   P_1(final) = 100 + 50 = ==150 MW==\nΔP_2 = −[[Δf|R_2]] = [[0.50|0.025]] = ==+20.0 MW==   ⇒   P_2(final) = 50 + 20 = ==70 MW==\nVerification: ΔP_1 + ΔP_2 = 50 + 20 = 70 MW = ΔP_L ✓ (Both within rated limits!)\n\nAnswer: Δf = ==−0.50 Hz==, f_new = ==49.50 Hz==, ΔP_1 = ==50 MW== (Total ==150 MW==), ΔP_2 = ==20 MW== (Total ==70 MW==).',
        shortcut: 'দ্রুত অনুপাত সূত্র: `[[ΔP_1|ΔP_2]] = [[P_r1/R_1|P_r2/R_2]] = [[200/4|100/5]] = [[50|20]] = [[5|2]]`! তাই `70 MW` সরাসরি `50 MW` ও `20 MW`-এ ভাগ হয়!'
      }
    ],
    setterTraps: [
      'Trap 1 — Degrees vs Radians in Equal Area Criterion & Swing Equation: cos δ_cr সূত্রে (δ_max − δ_0) বা (π − 2 δ_0) ডিগ্রিতে বসালে উত্তর পুরোপুরি ভুল আসবে! গুণনীয়ক কোণ অবশ্যই রেডিয়ানে বসাতে হবে, যদিও sin/cos-এর ভেতর ডিগ্রি বা রেডিয়ান যেকোনোটি হতে পারে।',
      'Trap 2 — M = GH/(180f) vs M = GH/(πf) Confusion: মনে রাখবেন, ১৮০ ডিগ্রি = π রেডিয়ান! তাই α বা δ ডিগ্রিতে চাইলে M = GH/(180f) এবং রেডিয়ানে চাইলে M = GH/(πf) ব্যবহার করুন।',
      'Trap 3 — Coherent Parallel vs Relative Two-Machine H_eq: একই বাসে একসাথে সুইং করা দুটি মেশিনের তুল্য H_eq = H_1(G_1/G_b) + H_2(G_2/G_b) (যোগ হয়); কিন্তু দুটি ফাইনাইট মেশিন পরস্পরের বিপরীতে সুইং করলে H_eq = H_1 H_2 / (H_1 + H_2) (কমে যায়)!',
      'Trap 4 — Electrical vs Mechanical Rotor Acceleration: সুইং সমীকরণের α = P_a / M হলো ইলেকট্রিক্যাল ত্বরণ! যান্ত্রিক ত্বরণ বা RPM/s চাইলে অবশ্যই পোল-পেয়ার (P/2) দিয়ে ভাগ করতে হবে: α_mech = (2/P) α_elec।',
      'Trap 5 — Lower Droop Unit Takes MORE Load: পরীক্ষার্থীরা প্রায়ই উল্টো ভাবে! যার % Droop কম (যেমন 4% বনাম 5%), তার গভর্নর বৈশিষ্ট্য বেশি ফ্ল্যাট (বেশি MW/Hz), তাই ফ্রিকোয়েন্সি কমলে সে-ই তুলনামূলক বেশি অতিরিক্ত লোড গ্রহণ করে।',
      'Trap 6 — Primary Governor Cannot Restore 50 Hz Exactly: প্রপোরশনাল স্পিড গভর্নর কেবল ফ্রিকোয়েন্সি স্থিতিশীল করে কিন্তু Δf = 0 করতে পারে না; শূন্য স্থায়ী ত্রুটির জন্য অবশ্যই সেকেন্ডারি Integral Control (AGC) প্রয়োজন।'
    ],
    uncommonFramework: 'পাওয়ার সিস্টেম স্টেবিলিটি ও AGC-এর যেকোনো আনকমন অঙ্ক সমাধানের ৫-ধাপ ফ্রেমওয়ার্ক: (১) প্রদত্ত ডেটা pu নাকি প্রকৃত MVA/MW-এ আছে এবং কোণ ডিগ্রি নাকি রেডিয়ানে তা প্রথমেই চিহ্নিত করুন। (২) ইনার্শিয়া সমস্যায় আগে প্রতিটি মেশিনের Stored KE = G×H বের করে তারপর নতুন বেসে H_eq = Total KE / G_base এবং M = KE/(180f বা πf) নির্ণয় করুন। (৩) Equal Area অঙ্কে সর্বদা ৩টি স্টেজ (Pre-fault X_1 → P_max1, During-fault X_2 → P_max2, Post-fault X_3 → P_max3) এবং δ_0, δ_max = π − sin⁻¹(P_m/P_max3) তালিকা করে তবেই cos δ_cr সূত্রে মান বসান। (৪) গভর্নর ড্রুপ সমস্যায় প্রতিটি মেশিনের প্রকৃত স্টিফনেস 1/R_i = P_ri / (R_pu × f_0) (MW/Hz) বের করে যোগ করুন (সাথে D থাকলে যোগ করুন), তারপর Δf = −ΔP_L / (∑ 1/R_i + D) বের করুন। (৫) শেষে প্রতিটি ইউনিটের ফাইনাল MW রেটিং সীমার ভেতরে আছে কি না তা যাচাই করুন (সীমা পার হলে সেটি ফুল লোডে ক্ল্যাম্প করে বাকি লোড অন্য ইউনিটে দিন)।',
    mcqs: [
      {
        q: 'The steady-state stability limit of a lossless transmission link connecting E and V through total reactance X is reached at power angle δ equal to:',
        options: ['30°', '45°', '60°', '90°'],
        ans: 3,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Power-Angle Equation: P_e = [[E V|X]] sin δ\nMaximum power P_max = [[E V|X]] occurs when sin δ = 1 ⇒ δ = ==90°==.'
      },
      {
        q: 'For a lossless link with P_max = 2.0 pu operating at δ = 60°, what is the synchronizing power coefficient P_s (in pu/rad)?',
        options: ['0.50 pu/rad', '1.00 pu/rad', '1.732 pu/rad', '2.00 pu/rad'],
        ans: 1,
        examTag: 'BUET AE & BPDB Written-MCQ',
        tag: 'BUET AE & BPDB Written-MCQ',
        exp: 'Formula: P_s = [[dP|dδ]] = P_max cos δ\nP_s = 2.0 × cos(60°) = 2.0 × 0.5 = ==1.00 pu/rad==.'
      },
      {
        q: 'The unit of inertia constant H of a synchronous generator is:',
        options: ['MW/MVA', 'MJ/MVA (or seconds)', 'rad/s²', 'MJ·s/elec-deg'],
        ans: 1,
        examTag: 'PGCB / NWPGCL / APSCL AE',
        tag: 'PGCB / NWPGCL / APSCL AE',
        exp: 'Formula: H = [[Stored Kinetic Energy (MJ)|Rated MVA (G)]]\nUnit = [[MJ|MVA]] = [[MW·s|MVA]] = ==seconds (MJ/MVA)==.'
      },
      {
        q: 'A 100 MVA, 50 Hz synchronous generator has an inertia constant H = 4.5 MJ/MVA. What is the kinetic energy stored in its rotor at synchronous speed?',
        options: ['45 MJ', '225 MJ', '450 MJ', '900 MJ'],
        ans: 2,
        examTag: 'BPDB / DESCO AE',
        tag: 'BPDB / DESCO AE',
        exp: 'Formula: KE = G × H\nKE = 100 MVA × 4.5 MJ/MVA = ==450 MJ==.'
      },
      {
        q: 'For the 100 MVA, 50 Hz generator with H = 4.5 MJ/MVA, what is its angular momentum constant M in MJ·s/elec-deg?',
        options: ['0.025 MJ·s/elec-deg', '0.050 MJ·s/elec-deg', '0.100 MJ·s/elec-deg', '0.450 MJ·s/elec-deg'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Formula: M = [[G H|180 f]]\nM = [[100 × 4.5|180 × 50]] = [[450|9000]] = ==0.050 MJ·s/elec-deg==.'
      },
      {
        q: 'A 50 MVA generator has H = 6.0 s on its own base. What is its inertia constant on a 100 MVA common system base?',
        options: ['1.5 s', '3.0 s', '6.0 s', '12.0 s'],
        ans: 1,
        examTag: 'BUET AE & EGCB AE',
        tag: 'BUET AE & EGCB AE',
        exp: 'Formula: H_new = H_old × [[G_old|G_new]]\nH_new = 6.0 × [[50|100]] = ==3.0 s==.'
      },
      {
        q: 'Two finite synchronous machines with inertia constants H_1 = 6 s and H_2 = 3 s (on a common base) swing relative to each other. The equivalent inertia constant H_eq for their relative swing equation is:',
        options: ['2.0 s', '4.5 s', '9.0 s', '18.0 s'],
        ans: 0,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'Formula (Two-machine relative swing): H_eq = [[H_1 H_2|H_1 + H_2]]\nH_eq = [[6 × 3|6 + 3]] = [[18|9]] = ==2.0 s==.'
      },
      {
        q: 'In the swing equation M (d²δ/dt²) = P_m − P_e, if a 50 Hz generator has M = 0.05 MJ·s/elec-deg, P_m = 60 MW, and P_e drops to 20 MW during a fault, the initial electrical rotor acceleration is:',
        options: ['400 elec-deg/s²', '800 elec-deg/s²', '1200 elec-deg/s²', '1600 elec-deg/s²'],
        ans: 1,
        examTag: 'PGCB / BPDB AE',
        tag: 'PGCB / BPDB AE',
        exp: 'Given Data: P_a = P_m − P_e = 60 − 20 = 40 MW,  M = 0.05 MJ·s/elec-deg\nFormula: α = [[P_a|M]] = [[40|0.05]] = ==800 elec-deg/s^2==.'
      },
      {
        q: 'If a 4-pole synchronous generator experiences an electrical acceleration of 720 elec-deg/s², its mechanical acceleration in RPM/s is:',
        options: ['30 RPM/s', '60 RPM/s', '120 RPM/s', '360 RPM/s'],
        ans: 1,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Pole pairs = [[P|2]] = 2 ⇒ α_mech = [[720|2]] = 360 mech-deg/s^2 = 1 rev/s^2.\nIn RPM/s: 1 rev/s^2 × 60 = ==60 RPM/s== (Shortcut: [[α_elec|3 P]] = [[720|12]] = 60).'
      },
      {
        q: 'The Equal Area Criterion of transient stability is directly applicable to:',
        options: ['Any 100-bus multi-machine grid directly', 'A single-machine infinite-bus (SMIB) or two-machine system', 'Purely resistive DC distribution feeders', 'Steady-state load flow convergence only'],
        ans: 1,
        examTag: 'BCS Technical EEE & DPDC AE',
        tag: 'BCS Technical EEE & DPDC AE',
        exp: 'Equal Area Criterion:\nApplies directly to ==Single-Machine Infinite-Bus (SMIB)== and equivalent ==Two-Machine systems== without solving the differential swing equation.'
      },
      {
        q: 'According to the Equal Area Criterion, a synchronous generator remains transiently stable after a disturbance if and only if:',
        options: ['Accelerating area A_1 is strictly greater than available decelerating area A_2', 'Available decelerating area A_2 is greater than or equal to accelerating area A_1', 'The rotor angle δ immediately jumps to 180°', 'The mechanical input power P_m drops to zero instantly'],
        ans: 1,
        examTag: 'PGCB / BREB AE',
        tag: 'PGCB / BREB AE',
        exp: 'Stability Condition:\nAll excess kinetic energy gained during acceleration (A_1) must be absorbed during deceleration (A_2), hence ==A_2(available) ≥ A_1==.'
      },
      {
        q: 'A synchronous generator initially at no-load (δ_0 = 0°) is suddenly loaded with mechanical power P_m. According to the Equal Area Criterion, what is the maximum sudden load (as a fraction of P_max) it can accept without losing synchronism?',
        options: ['0.500 P_max', '0.725 P_max', '0.866 P_max', '1.000 P_max'],
        ans: 1,
        examTag: 'BUET AE & BCS Technical EEE',
        tag: 'BUET AE & BCS Technical EEE',
        exp: 'Sudden Load from δ_0 = 0°:\nSetting A_1 = A_2 up to δ_max = π − δ_1 yields P_m (π − δ_1) = P_max (1 + cos δ_1), solved at δ_1 = 46.4° ⇒ P_m = P_max sin(46.4°) = ==0.725 P_max==.'
      },
      {
        q: 'If a generator operates at initial load angle δ_0 = 30° before a sustained disturbance with unchanged post-fault P_max, the maximum rotor angle δ_max beyond which synchronism is lost is:',
        options: ['90°', '120°', '150°', '180°'],
        ans: 2,
        examTag: 'PGCB / NESCO AE',
        tag: 'PGCB / NESCO AE',
        exp: 'Maximum Swing Limit:\nδ_max = 180° − δ_0 = 180° − 30° = ==150°== (since sin 150° = sin 30° and P_e < P_m past 150°).'
      },
      {
        q: 'Which of the following is the MOST effective and widely used method to improve the transient stability of an EHV power grid?',
        options: ['Increasing the transmission line series reactance X', 'Using high-speed circuit breakers and fast protective relays to minimize fault clearing time', 'Reducing the transmission voltage level by half', 'Removing damper windings from all alternators'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Transient Stability Enhancement:\n==High-speed CBs (2–3 cycles) and fast relays== minimize clearing time t_c, drastically reducing accelerating area A_1.'
      },
      {
        q: 'Why does Single-Pole Auto-Reclosing improve transient stability more than Three-Pole Auto-Reclosing during a single-line-to-ground (SLG) fault?',
        options: ['It doubles the fault current intentionally', 'It keeps the two healthy phases connected, allowing continuous power transfer during the dead-time', 'It eliminates the need for circuit breakers completely', 'It disconnects the generator from the turbine'],
        ans: 1,
        examTag: 'PGCB / BPDB AE',
        tag: 'PGCB / BPDB AE',
        exp: 'Single-Pole Auto-Reclosing:\nOpening only the faulted phase keeps ==two healthy phases transferring synchronizing power== during the arc de-ionization dead-time, minimizing rotor acceleration A_1.'
      },
      {
        q: 'In Automatic Generation Control (AGC), active power (P) is primarily coupled to _____ while reactive power (Q) is primarily coupled to _____:',
        options: ['Voltage magnitude; Frequency', 'Frequency / Rotor angle; Voltage magnitude', 'Resistance; Inductance', 'Excitation current; Steam valve'],
        ans: 1,
        examTag: 'BCS Technical EEE & WZPDCL AE',
        tag: 'BCS Technical EEE & WZPDCL AE',
        exp: 'Power System Decoupling (X ≫ R):\nActive power P is coupled to ==Frequency / Angle (ALFC loop)==, whereas reactive power Q is coupled to ==Voltage magnitude (AVR loop)==.'
      },
      {
        q: 'Two 50 Hz generators of equal rating (100 MW each) operate in parallel with governor droops of 4% (Unit A) and 6% (Unit B). If total load increases by 50 MW, how much additional load does Unit A pick up?',
        options: ['20 MW', '25 MW', '30 MW', '35 MW'],
        ans: 2,
        examTag: 'BUET AE & BPDB AE',
        tag: 'BUET AE & BPDB AE',
        exp: 'Formula (Equal ratings): [[ΔP_A|ΔP_B]] = [[R_B|R_A]] = [[6|4]] = [[3|2]]\nΔP_A = 50 × [[3|3 + 2]] = 50 × [[3|5]] = ==30 MW== (Unit B takes 20 MW).'
      },
      {
        q: 'A 200 MW, 50 Hz generator has a 5% speed governor droop. What is its speed regulation slope R in Hz/MW?',
        options: ['0.005 Hz/MW', '0.010 Hz/MW', '0.0125 Hz/MW', '0.025 Hz/MW'],
        ans: 2,
        examTag: 'PGCB / APSCL AE',
        tag: 'PGCB / APSCL AE',
        exp: 'Formula: R(Hz/MW) = [[R(pu) × f_0|P_rated]]\nR = [[0.05 × 50|200]] = [[2.5|200]] = ==0.0125 Hz/MW==.'
      },
      {
        q: 'What is the purpose of adding a Secondary Integral Controller to the primary ALFC speed-governor loop?',
        options: ['To increase the steady-state frequency error', 'To eliminate steady-state frequency error (Δf_ss = 0) and restore tie-line power to scheduled value', 'To disable the AVR during faults', 'To make the governor droop equal to 50%'],
        ans: 1,
        examTag: 'BCS Technical EEE & NWPGCL AE',
        tag: 'BCS Technical EEE & NWPGCL AE',
        exp: 'Secondary AGC Integral Control:\nIntegrating ACE = ΔP_tie + B Δf continuously resets the speed changer until ==Δf_ss = 0 and ΔP_tie = 0==.'
      },
      {
        q: 'The Area Control Error (ACE) used in two-area tie-line bias AGC control is defined as:',
        options: ['ACE = ΔP_tie − B Δf', 'ACE = ΔP_tie + B Δf', 'ACE = ΔV + R ΔQ', 'ACE = P_m − P_e'],
        ans: 1,
        examTag: 'PGCB / BUET AE',
        tag: 'PGCB / BUET AE',
        exp: 'Tie-Line Bias Control:\n==ACE = ΔP_tie + B Δf== (where bias B ≈ β = [[1|R]] + D ensures each area absorbs its own load change).'
      }
    ],
    written: [
      {
        q: 'Derive the Swing Equation M (d²δ/dt²) = P_m − P_e of a synchronous machine from fundamental rotational mechanics, defining the inertia constants H and M clearly. Also derive the Equal Area Criterion (A_1 = A_2) from the swing equation.',
        marks: 10,
        diagram: 'fig-ps-equal-area',
        diagramCaption: 'Equal Area Criterion diagram illustrating accelerating area A_1 and decelerating area A_2 on the Power-Angle characteristic.',
        framework: '1. Rotational Newton law J α_m = T_m − T_e → 2. Multiply by ω_sm to get power equation and define KE = ½ J ω_sm² = GH → 3. Convert θ_m to electrical load angle δ = θ_e − ω_s t to obtain M(d²δ/dt²) = P_m − P_e → 4. Multiply by 2(dδ/dt) and integrate to prove A_1 = A_2.',
        modelAnswer: 'Step 1 (Rotational Mechanics Equation):\nLet J = combined moment of inertia of turbine + rotor (kg·m²), θ_m = mechanical angle (rad), T_m = shaft mechanical torque, T_e = electromagnetic opposing torque.\nNet accelerating torque: J [[d^2 θ_m|dt^2]] = T_m − T_e = T_a.\n\nStep 2 (Convert to Electrical Angle δ & Power Equation):\nRelative to a synchronously rotating reference axis (ω_sm), θ_m = ω_sm t + δ_m ⇒ [[d^2 θ_m|dt^2]] = [[d^2 δ_m|dt^2]].\nMultiplying both sides by synchronous speed ω_sm (since P = ω_sm T):\n(J ω_sm) [[d^2 δ_m|dt^2]] = P_m − P_e = P_a.\nNow, Stored Kinetic Energy KE = [[1|2]] J ω_sm^2 = G H (MJ), where G = rated MVA and H = inertia constant (MJ/MVA).\nTherefore, J ω_sm = [[2 G H|ω_sm]].\nConverting mechanical radians δ_m to electrical radians δ = [[P|2]] δ_m (and ω_e = [[P|2]] ω_sm = 2π f):\n[[2 G H|2π f]] [[d^2 δ|dt^2]] = P_m − P_e  ⇒  [[G H|π f]] [[d^2 δ|dt^2]] = P_m − P_e.\nDefining M = [[G H|π f]] (MJ·s/elec-rad) or M = [[G H|180 f]] (MJ·s/elec-deg), we get the Swing Equation:\n==M [[d^2 δ|dt^2]] = P_m − P_e = P_a==\n\nStep 3 (Derivation of Equal Area Criterion):\nRewrite the swing equation as: [[d^2 δ|dt^2]] = [[P_m − P_e|M]].\nMultiply both sides by 2 [[dδ|dt]]:\n2 [[dδ|dt]] [[d^2 δ|dt^2]] = [[2|M]] (P_m − P_e) [[dδ|dt]]  ⇒  [[d|dt]]([[dδ|dt]])^2 = [[2|M]] (P_m − P_e) [[dδ|dt]].\nIntegrating from initial steady angle δ_0 (where [[dδ|dt]] = 0) to any angle δ:\n([[dδ|dt]])^2 = [[2|M]] ∫_(δ_0)^(δ) (P_m − P_e) dδ.\nFor stability, the rotor must swing to a maximum angle δ_m and momentarily come to rest relative to the synchronous frame ([[dδ|dt]] = 0 at δ = δ_m):\n∫_(δ_0)^(δ_m) (P_m − P_e) dδ = 0.\nSplitting the integral at the equilibrium crossing δ_1:\n∫_(δ_0)^(δ_1) (P_m − P_e) dδ  +  ∫_(δ_1)^(δ_m) (P_m − P_e) dδ = 0\n⇒  ==A_1 = ∫_(δ_0)^(δ_1) (P_m − P_e) dδ = ∫_(δ_1)^(δ_m) (P_e − P_m) dδ = A_2==  (Proved).'
      },
      {
        q: 'A 50 Hz, 4-pole turbo-alternator rated 150 MVA, 11 kV has an inertia constant H = 6.0 MJ/MVA. (a) Find the stored kinetic energy at synchronous speed. (b) If the mechanical input is suddenly raised to 120 MW while electrical load is 75 MW, calculate the rotor acceleration in elec-deg/s² and RPM/s. (c) If this acceleration continues for 10 cycles, find the change in torque angle and the new speed in RPM.',
        marks: 10,
        framework: '1. Compute KE = GH → 2. Compute M = GH/(180f) → 3. Find P_a = P_m − P_e and α_elec = P_a/M → 4. Convert α_elec to α_mech and RPM/s → 5. Evaluate Δδ = ½ α t² and N = N_s + α_RPM t for t = 10/50 = 0.2 s.',
        modelAnswer: 'Given Data:\nf = 50 Hz,  P = 4,  G = 150 MVA,  H = 6.0 MJ/MVA\nP_m = 120 MW,  P_e = 75 MW,  t = 10 cycles = [[10|50]] = 0.20 s\n\nStep 1 (Stored Kinetic Energy KE):\nFormula: KE = G × H\nKE = 150 × 6.0 = ==900 MJ==\n\nStep 2 (Angular Momentum Constant M & Accelerating Power P_a):\nM = [[G H|180 f]] = [[900|180 × 50]] = [[900|9000]] = ==0.10 MJ·s/elec-deg==\nP_a = P_m − P_e = 120 − 75 = ==45 MW==\n\nStep 3 (Electrical & Mechanical Acceleration):\nα_elec = [[P_a|M]] = [[45|0.10]] = ==450 elec-deg/s^2==\nα_mech = [[α_elec|P/2]] = [[450|2]] = 225 mech-deg/s^2\nα_RPM = [[225|6]] = ==37.5 RPM/s==\n\nStep 4 (Change in Torque Angle Δδ & New Speed after t = 0.20 s):\nΔδ = [[1|2]] α_elec t^2 = [[1|2]] × 450 × (0.20)^2 = 225 × 0.04 = ==9.0 elec-deg==\nSynchronous speed: N_s = [[120 × 50|4]] = 1500 RPM\nNew speed: N = 1500 + (37.5 × 0.20) = 1500 + 7.5 = ==1507.5 RPM==\n\nAnswer: (a) KE = ==900 MJ==; (b) α_elec = ==450 elec-deg/s²==, α_RPM = ==37.5 RPM/s==; (c) Δδ = ==9.0°==, N = ==1507.5 RPM==.'
      },
      {
        q: 'A 50 Hz generator with H = 5.0 s delivers P_m = 0.8 pu to an infinite bus through a lossless reactance where P_max = 1.6 pu. A 3-phase fault at the generator terminals reduces electrical output to zero and is cleared without altering system reactance. Calculate: (a) δ_0 and δ_max, (b) critical clearing angle δ_cr, and (c) critical clearing time t_cr. List four practical ways to increase t_cr on the PGCB 230/400 kV grid.',
        marks: 10,
        framework: '1. Find δ_0 = sin⁻¹(P_m/P_max) and δ_max = π − δ_0 → 2. Compute cos δ_cr = (π − 2δ_0)sin δ_0 − cos δ_0 → 3. Find M_pu = H/(πf) and t_cr = √[2M(δ_cr − δ_0)/P_m] → 4. Enumerate 4 grid stability enhancement measures.',
        modelAnswer: 'Given Data:\nf = 50 Hz,  H = 5.0 s,  P_m = 0.8 pu,  P_max = 1.6 pu,  P_max2 = 0 pu\n\nStep 1 (Initial Angle δ_0 & Maximum Limit δ_max):\nsin δ_0 = [[0.8|1.6]] = 0.500  ⇒  δ_0 = ==30.0°== = [[π|6]] = 0.5236 rad\nδ_max = 180° − 30° = ==150.0°== = [[5π|6]] = 2.6180 rad\n\nStep 2 (Critical Clearing Angle δ_cr):\ncos δ_cr = (π − 2 δ_0) sin δ_0 − cos δ_0\ncos δ_cr = (π − [[π|3]])(0.5) − 0.8660 = 1.0472 − 0.8660 = 0.1812\nδ_cr = cos^-1(0.1812) = ==79.56°== = 1.3886 rad\n\nStep 3 (Critical Clearing Time t_cr):\nM_pu = [[H|π f]] = [[5.0|50 π]] = 0.031831 s^2/elec-rad\nt_cr = √([[2 M_pu (δ_cr − δ_0)|P_m]])\nt_cr = √([[2 × 0.031831 × (1.3886 − 0.5236)|0.8]]) = √([[0.055068|0.8]]) = √(0.068835) = ==0.262 s== (==13.1 cycles==)\n\nStep 4 (Four Practical Measures on PGCB 230/400 kV Grid):\n1) High-speed SF₆ circuit breakers (2–3 cycles) and numerical distance/differential relays.\n2) Single-pole auto-reclosing for temporary SLG lightning faults.\n3) Bundled conductors, parallel corridors, and series capacitors to reduce X and boost P_max.\n4) Fast static AVR with Power System Stabilizer (PSS) and HVDC links (e.g., Bheramara HVDC).'
      },
      {
        q: 'Two 50 Hz thermal power units operate in parallel on an isolated grid: Unit A (250 MW, 4% droop) and Unit B (150 MW, 5% droop). Initially they operate at 50 Hz sharing 240 MW total (150 MW on A, 90 MW on B). If the system load suddenly increases by 110 MW (neglecting load damping D = 0), calculate: (a) the new steady-state grid frequency without secondary AGC, (b) the new MW output of each unit, and (c) explain how secondary integral control restores 50 Hz.',
        marks: 10,
        framework: '1. Calculate R_A and R_B in Hz/MW → 2. Compute 1/R_eq = 1/R_A + 1/R_B → 3. Find Δf = −ΔP_L / (1/R_eq) and f_new → 4. Compute ΔP_A, ΔP_B and verify capacity limits → 5. Explain secondary integral AGC reset.',
        modelAnswer: 'Given Data:\nf_0 = 50 Hz,  ΔP_L = +110 MW,  D = 0\nUnit A: P_rA = 250 MW, R_A = 4% = 0.04, P_A0 = 150 MW\nUnit B: P_rB = 150 MW, R_B = 5% = 0.05, P_B0 = 90 MW\n\nStep 1 (Droop Slopes in Hz/MW & Stiffnesses in MW/Hz):\nR_A = [[0.04 × 50|250]] = [[2.0|250]] = 0.008 Hz/MW   ⇒   [[1|R_A]] = 125 MW/Hz\nR_B = [[0.05 × 50|150]] = [[2.5|150]] = 0.01667 Hz/MW  ⇒   [[1|R_B]] = 60 MW/Hz\n\nStep 2 (Frequency Drop Δf & New Frequency f_new):\nTotal stiffness: [[1|R_eq]] = 125 + 60 = 185 MW/Hz\nΔf = −[[ΔP_L|1/R_eq]] = −[[110|185]] = ==−0.595 Hz==\nf_new = 50 − 0.595 = ==49.405 Hz==\n\nStep 3 (Load Sharing & Final Outputs):\nΔP_A = 125 × 0.5946 = ==+74.32 MW==   ⇒   P_A(final) = 150 + 74.32 = ==224.32 MW== (< 250 MW ✓)\nΔP_B = 60 × 0.5946 = ==+35.68 MW==    ⇒   P_B(final) = 90 + 35.68 = ==125.68 MW== (< 150 MW ✓)\nCheck: 74.32 + 35.68 = 110.00 MW ✓\n\nStep 4 (Role of Secondary Integral AGC):\nThe primary proportional droop loop leaves a permanent frequency offset of −0.595 Hz. A secondary integral controller feeds u = −K_i ∫ Δf dt to the governor speed-changer motors, shifting the droop curves upward until the integral input reaches zero, i.e., ==Δf = 0 (exact 50.00 Hz restored)==.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Protective Relays & Apparatus Protection
  // =========================================================================
  {
    id: 'eee-ps-ch9-protective-relays',
    title: 'Chapter 9: Protective Relays — CT/PT, Overcurrent (IDMT), Differential (Merz-Price), Distance (Mho) & Apparatus Protection',
    textbook: 'B. Ram & D.N. Vishwakarma (Power System Protection & Switchgear) • V.K. Mehta (Ch. 21–23) • Sunil S. Rao • J. Lewis Blackburn • BCS Technical EEE & PGCB/BPDB/DESCO/DPDC/BREB AE Vault',
    basicsBn: 'পাওয়ার সিস্টেম প্রটেকশন বা সুরক্ষা ব্যবস্থাকে বিদ্যুৎ গ্রিডের "মস্তিষ্ক ও স্নায়ুতন্ত্র" বলা হয়। কোনো ট্রান্সমিশন লাইন, পাওয়ার ট্রান্সফরমার বা অল্টারনেটরে শর্ট-সার্কিট বা আর্থ-ফল্ট ঘটলে প্রটেক্টিভ রিলে (Protective Relay) সিটি ও পিটি (CT/PT) থেকে প্রাপ্ত কারেন্ট ও ভোল্টেজ সিগন্যাল বিশ্লেষণ করে কয়েক মিলিসেকেন্ডের মধ্যে কেবল ত্রুটিপূর্ণ অংশটি শনাক্ত করে এবং সার্কিট ব্রেকারের ট্রিপ কয়েলে ডিসি সিগন্যাল পাঠিয়ে বাকি সুস্থ গ্রিডকে নিরাপদ রাখে। BCS Technical EEE Written Paper II এবং PGCB, BPDB, DESCO, DPDC ও BUET AE পরীক্ষায় সিটির সেকেন্ডারি কেন কখনো খোলা রাখা যাবে না, IDMT ওভারকারেন্ট রিলের PSM ও TMS নির্ণয়, স্টার-ডেল্টা ট্রান্সফরমারের Merz-Price ডিফারেনশিয়াল রিলে সিটি কানেকশন ও ২য় হারমোনিক ইনরাশ রেস্ট্রেন্ট, ৩-জোন ডিস্ট্যান্স (Mho) রিলে সেটিং এবং বুখোলজ রিলে থেকে নিশ্চিত প্রশ্ন ও অঙ্ক আসে।',
    sections: [
      {
        heading: 'Fundamentals of Protection — 6 Essential Qualities, Primary/Backup & Overlapping Zones',
        body: 'একটি প্রটেক্টিভ রিলের প্রধান কাজ হলো অস্বাভাবিক অবস্থা (Fault) শনাক্ত করে দ্রুততম সময়ে সর্বনিম্ন অংশ (Only the Faulted Element) বিচ্ছিন্ন করা যাতে বিদ্যুৎ সরবরাহে ন্যূনতম বিঘ্ন ঘটে।',
        bullets: [
          '**সুরক্ষা ব্যবস্থার ৬টি অপরিহার্য গুণাবলি (6 Essential Qualities — BCS Short Note #1!):** (১) **Selectivity (নির্বাচনী ক্ষমতা):** কেবল ফল্টযুক্ত অংশটিকেই বিচ্ছিন্ন করা, সুস্থ অংশে ট্রিপ না করা। (২) **Sensitivity (সংবেদনশীলতা):** ন্যূনতম ফল্ট কারেন্টেও (যেমন হাই-ইমপিড্যান্স আর্থ ফল্ট) নিশ্চিতভাবে সাড়া দেওয়া। (৩) **Speed (গতি):** কয়েক মিলিসেকেন্ডে ট্রিপ করে যন্ত্রপাতির ক্ষতি ও ট্রানজিয়েন্ট অস্থায়িত্ব রোধ করা। (৪) **Reliability (নির্ভরযোগ্যতা):** Dependability (ফল্ট হলে ট্রিপ করবেই) + Security (ফল্ট না হলে কখনোই ভুল ট্রিপ করবে না)। (৫) **Simplicity (সরলতা)** ও (৬) **Economy (সাশ্রয়ী ব্যয়):** সাধারণত মূল যন্ত্রের দামের `≤ 5%`।',
          '**প্রাইমারি প্রটেকশন (Primary Protection):** প্রতিটি যন্ত্রের (জেনারেটর, ট্রান্সফরমার, বাসবার, ফিডার) নিজস্ব প্রথম-সারির দ্রুত সুরক্ষা ব্যবস্থা, যা ফল্ট ঘটার সাথে সাথে (`20–50 ms`) কাজ করে।',
          '**ব্যাকআপ প্রটেকশন (Backup Protection):** প্রাইমারি রিলে, সিটি, ডিসি ব্যাটারি বা সার্কিট ব্রেকার ব্যর্থ হলে একটি নির্দিষ্ট টাইম-ডিলে পর (`0.3–1.0 s`) দ্বিতীয় সারির সুরক্ষা হিসেবে কাজ করে। এটি তিন প্রকার: **Relay Backup** (একই সাবস্টেশনে ভিন্ন রিলে), **Breaker Backup / LBB** (স্থানীয় ব্রেকার ফেল করলে বাসবারের সব ব্রেকার ট্রিপ), এবং **Remote Backup** (পাশের আপস্ট্রিম সাবস্টেশন থেকে ট্রিপ — যেমন Distance Zone 2/3)।',
          '**ওভারল্যাপিং প্রটেকশন জোন (Overlapping Protection Zones):** দুটি সংলগ্ন জোনের (যেমন ট্রান্সফরমার জোন ও বাসবার জোন) মাঝে যেন কোনো **Blind Spot (অসুরক্ষিত এলাকা)** না থাকে, সেজন্য দুটি জোনের সিটিগুলোকে সার্কিট ব্রেকারের দুই পাশে এমনভাবে বসানো হয় যাতে সার্কিট ব্রেকার নিজে উভয় জোনের ওভারল্যাপের ভেতরে থাকে!',
          '**ডিসি অক্সিলিয়ারি সাপ্লাই (`110 V` / `220 V` DC Battery Bank):** রিলে ও সার্কিট ব্রেকারের ট্রিপ কয়েল কখনোই এসি লাইন থেকে সরাসরি চালানো হয় না — কারণ ফল্টের সময় এসি বাস ভোল্টেজ শূন্যে নেমে যায়! তাই প্রতিটি সাবস্টেশনে স্বাধীন চার্জারসহ **DC Battery Bank** থাকে।',
          '**প্রটেক্টিভ রিলের বিবর্তন:** ইলেক্ট্রোমেকানিক্যাল (Attracted Armature / Induction Disc) → স্ট্যাটিক (অ্যানালগ ট্রানজিস্টর/আইসি) → আধুনিক **Numerical / Microprocessor-Based IED Relay** (IEC 61850 সাবস্টেশন অটোমেশন, ফল্ট রেকর্ডার ও সেল্ফ-ডায়াগনস্টিকসসহ PGCB/DESCO-তে ব্যবহৃত)।'
        ]
      },
      {
        heading: 'Instrument Transformers (CT & PT) — Burden, Accuracy Class & Open-Circuit CT Danger',
        body: 'হাই-ভোল্টেজ (`11–400 kV`) ও উচ্চ-কারেন্ট (`100–5000 A`) সার্কিট থেকে সরাসরি রিলে ও মিটার চালানো অসম্ভব। তাই **Current Transformer (CT)** এবং **Potential/Voltage Transformer (PT/VT)** নিরাপদ মানক লেভেলে সিগন্যাল নামিয়ে আনে এবং গ্যালভানিক আইসোলেশন দেয়।',
        bullets: [
          '**প্রমিত সেকেন্ডারি মান (Standard Ratings):** সিটির প্রমিত সেকেন্ডারি কারেন্ট **`5 A`** (স্বল্প দূরত্বের প্যানেল) অথবা **`1 A`** (বড় `132/230/400 kV` PGCB সুইচইয়ার্ডে দীর্ঘ কেবল লিড লস `I^2 R` কমাতে `1 A` ব্যবহৃত হয় — `I^2` ২৫ গুণ কমে!)। পিটির প্রমিত সেকেন্ডারি লাইন-টু-লাইন ভোল্টেজ হলো **`110 V`** (বা `110/√3 = 63.5 V` প্রতি ফেজে)।',
          '**কেন CT-এর সেকেন্ডারি কখনোই খোলা (Open-Circuited) রাখা যাবে না (BCS / Viva #1 Classic!):** স্বাভাবিক অবস্থায় সিটির সেকেন্ডারি কারেন্টের এমএমএফ (`N_2 I_2`) প্রাইমারি এমএমএফ (`N_1 I_1`)-কে প্রায় বাতিল করে দেওয়ায় কোরের নিট ফ্লাক্স খুব কম থাকে। প্রাইমারি কারেন্ট লোড দ্বারা নির্ধারিত হওয়ায় যদি সেকেন্ডারি খোলা করা হয় (`I_2 = 0`), তবে পুরো প্রাইমারি কারেন্টই **ম্যাগনেটাইজিং কারেন্টে (`I_m = I_1`)** পরিণত হয়!',
          '**ওপেন CT-এর ভয়াবহ ৩টি পরিণতি:** (১) কোর চরমভাবে **স্যাচুরেটেড (Deeply Saturated)** হয়ে যায় এবং ফ্লাক্স ফ্ল্যাট-টপড হয়; (২) `e = N_2 [[dΦ|dt]]` অনুসারে প্রতিটি জিরো-ক্রসিংয়ে সেকেন্ডারিতে **কয়েক হাজার ভোল্টের (`2–10 kV`) প্রাণঘাতী পিক ভোল্টেজ** উৎপন্ন হয়, যা অপারেটরের প্রাণহানি ও ইনসুলেশন ব্রেকডাউন ঘটায়; (৩) প্রচণ্ড কোর লস (Eddy + Hysteresis) সিটি পুড়িয়ে দেয় ও স্থায়ী রেসিডুয়াল ম্যাগনেটিজম তৈরি করে। তাই রিলে খোলার আগে সিটি সেকেন্ডারি অবশ্যই **Short-Circuit Link** দিয়ে শর্ট করতে হয়!',
          '**বার্ডেন (Burden):** রেটেড সেকেন্ডারি কারেন্ট বা ভোল্টেজে সিটি/পিটি সেকেন্ডারিতে যুক্ত রিলে, মিটার ও লিড তারের মোট লোডকে **VA (Volt-Ampere)** বা ওহমে (`VA = I_s^2 Z_b`) বার্ডেন বলে (যেমন `15 VA`, `30 VA`)।',
          '**প্রটেকশন CT অ্যাকিউরেসি ক্লাস (`5P20` ও `Class X / PX`):** `5P20` অর্থ হলো রেটেড প্রাইমারি কারেন্টের **২০ গুণ** (`ALF = 20`, Accuracy Limit Factor) ফল্ট কারেন্টেও সিটির কম্পোজিট এরর `≤ 5%` থাকবে (যাতে ফল্টের সময় কোর স্যাচুরেট না হয়)। **Class X (বা Class PS)** সিটি নির্দিষ্ট **Knee-Point Voltage (`V_k`)** দ্বারা সংজ্ঞায়িত হয় এবং Merz-Price ডিফারেনশিয়াল ও বাসবার প্রটেকশনে ব্যবহৃত হয়।',
          '**PT বনাম CVT (Capacitive Voltage Transformer):** `≤ 132 kV`-এ সাধারণত Electromagnetic PT এবং `230–400 kV` EHV PGCB লাইনে সাশ্রয়ী **CVT** (ক্যাপাসিটিভ ভোল্টেজ ডিভাইডার + অক্সিলিয়ারি PT) ব্যবহৃত হয়, যা একইসাথে **PLCC (Power Line Carrier Communication)** কাপলিং ক্যাপাসিটর হিসেবেও কাজ করে!'
        ]
      },
      {
        heading: 'Overcurrent Relays (Instantaneous, Definite-Time, IDMT & Directional) — PSM & TMS',
        body: 'ডিস্ট্রিবিউশন ফিডার (DESCO/DPDC/BREB/NESCO `11/33 kV`) এবং ট্রান্সমিশন ব্যাকআপে সবচেয়ে বহুল ব্যবহৃত রিলে হলো ওভারকারেন্ট রিলে। ফল্ট কারেন্ট যত বেশি হবে, রিলে তত দ্রুত ট্রিপ করবে — এই নীতিতেই **IDMT (Inverse Definite Minimum Time)** রিলে কাজ করে।',
        bullets: [
          '**পিক-আপ কারেন্ট (`I_pickup`) ও প্লাগ সেটিং (`%PS`):** যে ন্যূনতম সেকেন্ডারি কারেন্টে রিলে ডিস্ক ঘুরতে শুরু করে (অপারেট করে) তাকে পিক-আপ কারেন্ট বলে: `I_pickup = I_rated,sec × [[%PS|100]]`। ওভারকারেন্ট রিলের প্রচলিত `%PS` ট্যাপ হলো `50%` থেকে `200%` (`25%` ধাপে), আর আর্থ-ফল্ট রিলের জন্য `10%` থেকে `80%`।',
          '**প্লাগ সেটিং মাল্টিপ্লায়ার (`PSM` — BUET/PGCB Guaranteed Formula!):** রিলের মধ্য দিয়ে প্রবাহিত সেকেন্ডারি ফল্ট কারেন্ট ও পিক-আপ কারেন্টের অনুপাতই `PSM`: `PSM = [[I_fault,sec|I_pickup]] = [[I_fault,pri|CTR × I_rated,sec × (%PS/100)]]`। `PSM > 1` হলেই কেবল রিলে অপারেট করে!',
          '**টাইম মাল্টিপ্লায়ার সেটিং (`TMS`):** রিলের চলমান কন্টাক্টের দূরত্ব (বা নিউমেরিক্যাল রিলের টাইম স্কেলিং ফ্যাক্টর) `0.05` থেকে `1.0` পর্যন্ত সেট করে অপারেটিং সময় নিয়ন্ত্রণ করা হয়: **`t_op = t_chart (at TMS=1) × TMS`**।',
          '**IEC 60255 প্রমিত IDMT বক্ররেখা:** (১) **Standard Inverse (SI):** `t = [[0.14 × TMS|PSM^0.02 − 1]]` s (সবচেয়ে প্রচলিত; `PSM = 10`-এ `t_1 = 2.97 s ≈ 3.0 s`!), (২) **Very Inverse (VI):** `t = [[13.5 × TMS|PSM − 1]]` s (দূরত্বের সাথে ফল্ট কারেন্ট দ্রুত কমলে ভালো), (৩) **Extremely Inverse (EI):** `t = [[80 × TMS|PSM^2 − 1]]` s (HRC ফিউজ ও ক্যাপাসিটর/মোটর ইনরাশ কো-অর্ডিনেশনে সেরা)।',
          '**টাইম-গ্রেডেড কো-অর্ডিনেশন (Grading Margin `Δt`):** রেডিয়াল ফিডারে সবচেয়ে দূরের সাবস্টেশন থেকে সোর্সের দিকে প্রতিটি আপস্ট্রিম রিলের অপারেটিং সময় **`Δt = 0.3–0.5 s`** বাড়িয়ে (`t_upstream = t_downstream + Δt`) সেট করা হয়, যাতে ব্রেকার অপারেটিং টাইম (`~0.08 s`), রিলে ওভারশুট (`~0.05 s`) ও সেফটি মার্জিন কভার হয়।',
          '**ডিরেকশনাল ওভারকারেন্ট রিলে (`67`):** রিং-মেইন বা উভয় দিক থেকে ফিড করা প্যারালাল ফিডারে কেবল নির্দিষ্ট দিকে (Bus → Line) ফল্ট প্রবাহিত হলেই ট্রিপ করতে ওভারকারেন্ট ইউনিটের সাথে একটি **Directional (Voltage-Polarized) Unit** যুক্ত করা হয়, যা ভোল্টেজ ও কারেন্টের ফেজ কোণ পরীক্ষা করে।'
        ]
      },
      {
        heading: 'Merz-Price Percentage Differential Protection — Alternator, Y–Δ Transformer & 2nd Harmonic Restraint',
        body: 'অল্টারনেটর, পাওয়ার ট্রান্সফরমার ও বাসবারের মতো অতি মূল্যবান যন্ত্রের অভ্যন্তরীণ (Internal) ফল্ট তাৎক্ষণিকভাবে (`10–30 ms`) শনাক্ত করতে **Merz-Price Circulating Current Differential Protection (`87`)** ব্যবহৃত হয়।',
        diagram: 'fig-ps-diff-relay',
        diagramCaption: 'Merz-Price Percentage Differential Protection schematic showing CT_1, CT_2, Restraining Coils, Operating Coil carrying (I_1 − I_2), and internal vs. external fault current paths.',
        bullets: [
          '**কার্যনীতি (Internal vs External / Through Fault):** সংরক্ষিত যন্ত্রের দুই প্রান্তে বসানো দুটি সিটির সেকেন্ডারি কারেন্ট `I_1` ও `I_2`। স্বাভাবিক লোড বা বাইরের ফল্টে (**Through Fault**) `I_1 = I_2` হওয়ায় অপারেটিং কয়েলে ডিফারেনশিয়াল কারেন্ট `I_op = I_1 − I_2 = 0` ⇒ রিলে **ট্রিপ করে না**! কিন্তু যন্ত্রের ভেতরে ফল্ট (**Internal Fault**) হলে `I_1 ≠ I_2` (বা দিক উল্টে যায়), ফলে `I_op = |I_1 − I_2|` অপারেটিং কয়েল দিয়ে প্রবাহিত হয়ে তাৎক্ষণিক ট্রিপ করে!',
          '**পার্সেন্টেজ বায়াসড ডিফারেনশিয়াল রিলে (Percentage Biased / Restraining Coil):** বড় থ্রু-ফল্টে সিটি স্যাচুরেশন, রেশিও মিসম্যাচ ও ট্রান্সফরমার ট্যাপ-চেঞ্জারের (`±10%`) কারণে সামান্য স্পিল কারেন্ট (`I_1 − I_2 ≠ 0`) দেখা দিতে পারে। ভুল ট্রিপ ঠেকাতে একটি **Restraining Coil** যোগ করা হয় যাতে গড় থ্রু-কারেন্ট `I_res = [[I_1 + I_2|2]]` প্রবাহিত হয়। রিলে কেবল তখনই ট্রিপ করে যখন **`|I_1 − I_2| > K [[I_1 + I_2|2]]`** (`K` = `10%–40%` বায়াস স্লোপ)!',
          '**স্টার-ডেল্টা (Y–Δ) পাওয়ার ট্রান্সফরমারের সিটি কানেকশন সূত্র (BCS/PGCB #1 Favorite!):** একটি `Y–Δ` বা `Δ–Y` ট্রান্সফরমারের প্রাইমারি ও সেকেন্ডারি লাইন কারেন্টের মধ্যে **`30°` ফেজ শিফট** থাকে! এই `30°` শিফট এবং জিরো-সিকুয়েন্স আর্থ-ফল্ট কারেন্ট বাতিল করতে **ট্রান্সফরমারের Star (Y) প্রান্তের সিটিগুলোকে Delta (Δ)-তে এবং Delta (Δ) প্রান্তের সিটিগুলোকে Star (Y)-তে** সংযোগ দিতে হয়!',
          '**Y–Δ সিটি রেশিও সমন্বয় (√3 ফ্যাক্টর):** যেহেতু ডেল্টা-সংযুক্ত সিটির লাইন (পাইলট তার) কারেন্ট এর সেকেন্ডারি ফেজ কারেন্টের `√3` গুণ, তাই পাইলট তারে উভয় দিকের কারেন্ট সমান (`I_pilot,Y = I_pilot,Δ`) করতে ডেল্টা-সংযুক্ত সিটির রেশিওতে `√3` ফ্যাক্টর সমন্বয় করতে হয় (অথবা আধুনিক নিউমেরিক্যাল `87T` রিলেতে সফটওয়্যার ভেক্টর-গ্রুপ কম্পেনসেশন করা হয়)।',
          '**ম্যাগনেটাইজিং ইনরাশ কারেন্ট ও ২য় হারমোনিক রেস্ট্রেন্ট (`2nd Harmonic Restraint` — Guaranteed Viva/Written!):** ট্রান্সফরমার সুইচ-অন করার সময় প্রাইমারিতে রেটেড কারেন্টের `6–10` গুণ **Magnetizing Inrush Current** প্রবাহিত হয় কিন্তু সেকেন্ডারিতে কোনো কারেন্ট থাকে না — ফলে এটি অভ্যন্তরীণ ফল্টের মতো মনে হয়ে রিলেকে ভুল ট্রিপ করাতে চায়! কিন্তু ইনরাশ কারেন্টে প্রচুর **২য় হারমোনিক (`100 Hz`, প্রায় `15%–60%`)** থাকে, যা প্রকৃত শর্ট-সার্কিটে থাকে না! তাই ডিফারেনশিয়াল রিলেতে **2nd Harmonic Restraint Filter** (`I_2nd / I_1st > 15%` হলে ট্রিপ ব্লক!) বসানো হয়।',
          '**অল্টারনেটরের অসুরক্ষিত অংশ (Unprotected Winding):** নিউট্রাল-টু-গ্রাউন্ড রেজিস্টর `R_n`-এর কারণে স্টার পয়েন্টের কাছাকাছি আর্থ-ফল্টে ভোল্টেজ খুব কম হওয়ায় ফল্ট কারেন্ট রিলের পিক-আপের নিচে থাকে; সাধারণত `10%–20%` ওয়াইন্ডিং আর্থ-ফল্টের বাইরে থাকে (তাই `100%` স্টেটর আর্থ-ফল্টের জন্য `3rd Harmonic Voltage` রিলে `64G` ব্যবহৃত হয়)।'
        ]
      },
      {
        heading: 'Distance Relays (Impedance, Reactance & Mho) — R–X Diagram & 3-Zone Stepped Protection',
        body: 'দীর্ঘ `132/230/400 kV` PGCB ট্রান্সমিশন লাইনে সোর্স ইমপিড্যান্স বদলানোর সাথে সাথে ফল্ট কারেন্ট ব্যাপকভাবে ওঠানামা করে বলে ওভারকারেন্ট রিলে অকার্যকর হয়। তাই রিলে পয়েন্ট থেকে ফল্টের দূরত্ব (অর্থাৎ লাইনের ইমপিড্যান্স `Z = V / I`) পরিমাপ করে **Distance Protection (`21`)** ব্যবহৃত হয়।',
        diagram: 'fig-ps-cb-distance',
        diagramCaption: '3-Zone Stepped Distance Protection scheme on a transmission line: Zone 1 (80% instantaneous), Zone 2 (120% with 0.3s delay), and Zone 3 (remote backup with 0.8–1.0s delay).',
        bullets: [
          '**১. ইমপিড্যান্স রিলে (Impedance Relay):** `|Z| = [[V|I]] < Z_set` হলে ট্রিপ করে। R–X প্লেনে এর বৈশিষ্ট্য হলো **মূলবিন্দুকে কেন্দ্র করে একটি বৃত্ত (Circle centered at origin)**। অসুবিধা: এটি নন-ডিরেকশনাল (পেছনের ফল্টেও ট্রিপ করে, তাই আলাদা Directional Unit লাগে), আর্ক রেজিস্ট্যান্স (`R_arc`)-এ আন্ডার-রিচ করে এবং পাওয়ার সুইংয়ে প্রভাবিত হয়। **মাঝারি (Medium) লাইনে** ব্যবহৃত হয়।',
          '**২. রিঅ্যাক্ট্যান্স রিলে (Reactance Relay):** কেবল রিঅ্যাক্ট্যান্স `X = |Z| sin θ < X_set` পরিমাপ করে। R–X প্লেনে এর বৈশিষ্ট্য হলো **R-অক্ষের সমান্তরাল একটি সরলরেখা (Horizontal straight line)**। এর সবচেয়ে বড় সুবিধা হলো এটি **আর্ক রেজিস্ট্যান্স (`R_arc`) দ্বারা সম্পূর্ণ অপ্রভাবিত!** তাই যেখানে আর্ক রেজিস্ট্যান্স লাইনের ইমপিড্যান্সের তুলনায় বড় — সেই **স্বল্প দৈর্ঘ্যের (Short) ট্রান্সমিশন লাইনে** রিঅ্যাক্ট্যান্স রিলে সেরা! (স্টার্টিং ইউনিট হিসেবে Mho রিলে লাগে)।',
          '**৩. মো বা অ্যাডমিট্যান্স রিলে (Mho / Admittance Relay — Long EHV Lines Best!):** R–X প্লেনে এর বৈশিষ্ট্য হলো **মূলবিন্দু দিয়ে অতিক্রমকারী একটি বৃত্ত (Circle passing through the origin)**, যার ব্যাস `Z_r` সর্বোচ্চ টর্ক অ্যাঙ্গেল `τ` (`60°–75°`) কোণে হেলে থাকে (`|Z| < Z_r cos(θ − τ)`)। এটি **স্বয়ংক্রিয়ভাবে দিকনির্দেশক (Inherently Directional)**, বৃত্তের ক্ষেত্রফল ক্ষুদ্র হওয়ায় **পাওয়ার সুইংয়ে (Power Swing) সবচেয়ে কম প্রভাবিত** হয় — তাই **দীর্ঘ `132/230/400 kV` EHV লাইনের জন্য Mho রিলে সর্বশ্রেষ্ঠ!**',
          '**সেকেন্ডারি ওহমে রূপান্তর (Relay Impedance Setting):** রিলে যেহেতু CT (`CTR`) ও PT (`PTR`)-এর সেকেন্ডারি দেখে, তাই প্রাইমারি লাইন ইমপিড্যান্সকে সেকেন্ডারি ওহমে নিতে হয়: **`Z_sec = Z_pri × [[CTR|PTR]]`**।',
          '**৩-জোন স্টেপড ডিস্ট্যান্স প্রটেকশন (3-Zone Protection — PGCB Standard!):** (ক) **Zone 1:** নিজস্ব লাইনের **`80%–85%`** জুড়ে **তাৎক্ষণিক (`0 s` / Instantaneous)** ট্রিপ! (বাকি `15–20%` বাদ রাখা হয় যাতে CT/PT এররে পরের লাইনের ফল্টে ওভার-রিচ না করে!)। (খ) **Zone 2:** নিজস্ব লাইনের `100%` + পরের লাইনের `20%–50%` জুড়ে **`0.3–0.4 s`** ডিলেতে ট্রিপ (নিজস্ব লাইনের শেষ `20%` এবং রিমোট বাসবারের ব্যাকআপ)। (গ) **Zone 3:** নিজস্ব `100%` + পরের দীর্ঘতম লাইনের `100%–120%` জুড়ে **`0.8–1.0 s`** ডিলেতে পূর্ণ রিমোট ব্যাকআপ।',
          '**পাওয়ার সুইং ব্লকিং (PSB) ও লোড এনক্রোচমেন্ট:** গ্রিডে স্থিতিশীল পাওয়ার সুইংয়ের সময় ইমপিড্যান্স লোকাস ধীরে ধীরে Mho বৃত্তে ঢুকতে পারে; আধুনিক নিউমেরিক্যাল `21` রিলে `[[dZ|dt]]` হার পরিমাপ করে পাওয়ার সুইংকে ফল্ট থেকে আলাদা করে এবং **Quadrilateral (চতুর্ভুজ)** ক্যারেক্টারিস্টিক দিয়ে হেভি লোড এনক্রোচমেন্ট এড়ায়।'
        ]
      },
      {
        heading: 'Buchholz Relay, Carrier-Current Pilot Protection & Busbar Protection',
        body: 'ওভারকারেন্ট, ডিফারেনশিয়াল ও ডিস্ট্যান্স রিলের পাশাপাশি তেল-নিমজ্জিত ট্রান্সফরমারের অভ্যন্তরীণ অ-বৈদ্যুতিক সুরক্ষা, `100%` লাইনের তাৎক্ষণিক ট্রিপিং এবং সাবস্টেশন বাসবারের সুরক্ষায় বিশেষ রিলে অপরিহার্য।',
        bullets: [
          '**বুখোলজ রিলে (Buchholz Relay — Gas-Actuated Mechanical Relay):** কেবল `> 500 kVA` তেল-নিমজ্জিত (Oil-Immersed) কনজারভেটর-যুক্ত পাওয়ার ট্রান্সফরমারের **মেইন ট্যাঙ্ক ও কনজারভেটর ট্যাঙ্কের সংযোগকারী পাইপে** (`3°–7°` ঢালে) বসানো হয়। এটি কেবল **অভ্যন্তরীণ (Incipient & Severe Internal) ফল্ট** শনাক্ত করে (বুশিং বা বাইরের কেবল ফল্ট নয়!)।',
          '**বুখোলজ রিলের দুটি ফ্লোট (Upper Alarm & Lower Trip):** মৃদু অভ্যন্তরীণ ত্রুটিতে (ইনসুলেশন গরম হয়ে তেল ভেঙে `H_2, CH_4, C_2H_2` গ্যাস তৈরি হলে) গ্যাস চেম্বারের ওপরে জমে **Upper Float** নামিয়ে **Alarm** বাজায়। আর বড় শর্ট-সার্কিটে তেলের প্রচণ্ড স্রোত (Oil Surge) কনজারভেটরের দিকে ছুটলে **Lower Flap/Baffle** ধাক্কা খেয়ে তাৎক্ষণিক **Trip** করে!',
          '**ক্যারিয়ার-কারেন্ট পাইলট প্রটেকশন (PLCC / POTT / PUTT):** সাধারণ ৩-জোন ডিস্ট্যান্স রিলে লাইনের শেষ `15%–20%` অংশে `0.3–0.4 s` (Zone 2) দেরি করে, যা EHV ট্রান্সমিশনে ট্রানজিয়েন্ট স্টেবিলিটির জন্য ঝুঁকিপূর্ণ। লাইনের দুই প্রান্তের রিলেকে `30–500 kHz` হাই-ফ্রিকোয়েন্সি সিগন্যাল (PLCC — লাইন ট্র্যাপ ও কাপলিং ক্যাপাসিটরসহ) বা **OPGW অপটিক্যাল ফাইবার** দিয়ে যুক্ত করে পুরো **`100%` লাইনের যেকোনো ফল্ট তাৎক্ষণিকভাবে (`20–30 ms`)** ট্রিপ করা হয়!',
          '**ওয়েভ ট্র্যাপ / লাইন ট্র্যাপ (Wave Trap):** PLCC সিস্টেমে লাইন ও সাবস্টেশনের মাঝে সিরিজে বসানো একটি প্যারালাল LC টিউনড সার্কিট, যা `50 Hz` পাওয়ার কারেন্টকে বিনা বাধায় যেতে দেয় কিন্তু উচ্চ-ফ্রিকোয়েন্সি (`30–500 kHz`) ক্যারিয়ার সিগন্যালকে সাবস্টেশনের দিকে যেতে বাধা দেয় (High Impedance)।',
          '**বাসবার প্রটেকশন (`87B` — High-Impedance Differential & Frame Leakage):** সাবস্টেশন বাসবারে ফল্ট হলে সব ফিডার থেকে বিপুল ফল্ট কারেন্ট এসে পড়ে এবং ভুল ট্রিপ করলে পুরো সাবস্টেশন ব্ল্যাকআউট হয়! তাই **High-Impedance Biased Busbar Differential (`87B`)** ব্যবহৃত হয়, যেখানে স্থিতিশীলতা নিশ্চিত করতে **Check Zone** ও **Main Zone** উভয়ই একসাথে অপারেট করলে কেবল ব্রেকার ট্রিপ করে (২-আউট-অব-২ লজিক)।',
          '**রেস্ট্রিক্টেড আর্থ-ফল্ট প্রটেকশন (`REF / 64R`):** স্টার-গ্রাউন্ডেড ট্রান্সফরমার বা জেনারেটর ওয়াইন্ডিংয়ের নিউট্রালের খুব কাছাকাছি আর্থ-ফল্ট সাধারণ ডিফারেনশিয়াল রিলে ধরতে পারে না; তাই ৩ ফেজ সিটির সামেশন ও নিউট্রাল সিটির কারেন্ট তুলনা করে **REF** রিলে উচ্চ সংবেদনশীলতায় ওয়াইন্ডিংয়ের প্রায় `95%` সুরক্ষা দেয়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Distance Relays Master Comparison — Impedance vs. Reactance vs. Mho (R–X Plane & Line Length)',
        headers: ['Feature / Parameter', 'Impedance Relay', 'Reactance Relay', 'Mho (Admittance) Relay'],
        rows: [
          ['Operating Quantity', 'Impedance magnitude |Z| = V/I < Z_set', 'Reactance component X = |Z| sin θ < X_set', 'Admittance |Y| cos(θ − τ) > Y_set'],
          ['R–X Plane Characteristic', 'Circle centered at the origin', 'Horizontal straight line parallel to R-axis', 'Circle passing through the origin'],
          ['Inherently Directional?', 'No (Requires separate directional unit)', 'No (Requires Mho starting/supervising unit)', 'YES — Inherently Directional!'],
          ['Effect of Arc Resistance (R_arc)', 'Affected (causes under-reach)', 'COMPLETELY UNAFFECTED (Best!)', 'Moderately affected (less than impedance)'],
          ['Effect of Power Swings', 'Highly susceptible (large R–X area)', 'Most susceptible (unbounded R-axis)', 'LEAST susceptible (smallest enclosed area!)'],
          ['Preferred Transmission Line', 'Medium transmission lines', 'Short transmission lines (high R_arc/Z_L)', 'Long EHV lines (132 / 230 / 400 kV)'],
          ['Torque Equation (Electromech)', 'T = K_1 I² − K_2 V² − K_3', 'T = K_1 I² − K_2 V I sin θ', 'T = K_1 V I cos(θ − τ) − K_2 V²'],
          ['Operating Angle Maximum (τ)', 'Uniform in all directions (0°–360°)', '90° (pure X axis)', '60° to 75° (matches EHV line angle)'],
          ['PGCB / BCS Exam Keyword', 'Medium line • Origin-centered circle', 'Short line • Immune to arc resistance', 'Long EHV line • Inherently directional']
        ]
      },
      {
        title: 'Power Apparatus Protection Master Matrix — Alternator, Transformer, Line & Busbar (ANSI Codes)',
        headers: ['Protected Apparatus', 'Primary Protection Scheme', 'ANSI Code', 'Backup / Auxiliary Protections'],
        rows: [
          ['Alternator Stator Winding', 'Merz-Price Biased Differential Protection', '87G', '100% Stator Earth Fault (64G), Restricted EF (64R)'],
          ['Alternator Unbalanced Load', 'Negative Phase Sequence Overcurrent Relay', '46', 'Protects rotor surface from double-frequency eddy heating'],
          ['Alternator Prime Mover Fail', 'Reverse Power Relay (Anti-Motoring)', '32', 'Trips if alternator motors from grid (steam/water loss)'],
          ['Alternator Field Failure', 'Loss of Excitation (Offset Mho Relay)', '40', 'Rotor Earth Fault (64F), Over-fluxing V/f (24)'],
          ['Power Transformer (> 5 MVA)', 'Biased Differential with 2nd Harmonic Restraint', '87T', 'IDMT Overcurrent (51), Restricted Earth Fault (64R)'],
          ['Oil Transformer Internal Gas', 'Buchholz Relay (Upper Alarm / Lower Trip)', '63', 'Oil & Winding Temp Indicators (OTI/WTI), PRD valve'],
          ['EHV Transmission Line (132–400 kV)', '3-Zone Mho/Quad Distance + PLCC / Line Diff', '21 / 87L', 'Directional Overcurrent & Earth Fault (67 / 67N)'],
          ['MV Distribution Feeder (11–33 kV)', 'IDMT Overcurrent + Instantaneous + Earth Fault', '50/51/51N', 'Auto-recloser & Sectionalizer (BREB/DESCO)'],
          ['Substation Busbar (132–400 kV)', 'High-Impedance Busbar Differential + Check Zone', '87B', 'Local Breaker Backup / LBB (50BF)']
        ]
      },
      {
        title: 'Instrument Transformers (CT vs. PT) & IEC 60255 IDMT Curve Specifications',
        headers: ['Specification / Parameter', 'Current Transformer (CT)', 'Potential Transformer (PT / CVT)'],
        rows: [
          ['Connection in Power Circuit', 'Primary connected in SERIES with line', 'Primary connected in PARALLEL (Shunt) across line'],
          ['Standard Secondary Rating', '5 A (local panels) or 1 A (long EHV yards)', '110 V line-to-line (63.5 V line-to-neutral)'],
          ['Primary Current Determined By', 'External power line load/fault current (NOT secondary)', 'Secondary burden current (like normal transformer)'],
          ['Secondary Open-Circuit Effect', 'EXTREME DANGER: core saturates, kV peak voltage!', 'Completely SAFE (normal no-load condition)'],
          ['Secondary Short-Circuit Effect', 'Completely SAFE (normal near-short operation)', 'DANGER: heavy short-circuit current blows fuse/PT'],
          ['Normal Core Flux Density', 'Very low under normal load (linear up to 20× fault)', 'High, near rated voltage flux density'],
          ['IEC SI (Standard Inverse) Curve', 't = 0.14 × TMS / (PSM^0.02 − 1)', 'Used on general radial feeders & transformer backup'],
          ['IEC VI (Very Inverse) Curve', 't = 13.5 × TMS / (PSM − 1)', 'Used where I_fault drops sharply with distance'],
          ['IEC EI (Extremely Inverse) Curve', 't = 80 × TMS / (PSM^2 − 1)', 'Best coordination with HRC fuses & motor/cap inrush']
        ]
      }
    ],
    formulas: [
      {
        name: 'CT Ratio, Secondary Current & Burden VA (সিটি রেশিও ও বার্ডেন)',
        eq: 'I_s = [[I_p|CTR]]   |   Burden (VA) = I_s^2 Z_b   |   V_k > I_f,sec (R_ct + R_lead + R_relay)'
      },
      {
        name: 'Overcurrent Relay Pick-Up Current (পিক-আপ কারেন্ট)',
        eq: 'I_pickup = I_rated,sec × [[%PS|100]]   (Primary Pick-up = CTR × I_pickup)'
      },
      {
        name: 'Plug Setting Multiplier — PSM (প্লাগ সেটিং মাল্টিপ্লায়ার)',
        eq: 'PSM = [[I_fault,sec|I_pickup]] = [[I_fault,pri|CTR × I_rated,sec × (%PS / 100)]]'
      },
      {
        name: 'Actual IDMT Relay Operating Time (রিলের প্রকৃত অপারেটিং সময়)',
        eq: 't_op = t_chart(at TMS = 1) × TMS'
      },
      {
        name: 'IEC 60255 Standard, Very & Extremely Inverse IDMT Curves',
        eq: 'SI: t = [[0.14 × TMS|PSM^0.02 − 1]]   |   VI: t = [[13.5 × TMS|PSM − 1]]   |   EI: t = [[80 × TMS|PSM^2 − 1]]'
      },
      {
        name: 'Percentage Biased Differential Relay Operating Condition',
        eq: 'I_op = |I_1 − I_2|   |   I_res = [[I_1 + I_2|2]]   |   Trip iff: |I_1 − I_2| > K [[I_1 + I_2|2]]'
      },
      {
        name: 'Y–Δ Transformer Differential CT Ratio Matching (√3 Rule)',
        eq: 'I_pilot,Y-CT = I_pilot,Δ-CT  ⇒  [[I_L1|CTR_Y]] = √3 × [[I_L2|CTR_Δ]]  ⇒  CTR_Δ = √3 ([[I_L2|I_L1]]) CTR_Y'
      },
      {
        name: 'Alternator Unprotected Stator Winding Percentage (Earth Fault)',
        eq: 'x = [[I_min × R_n|V_ph]] × 100%   (Protected % = 100% − x)'
      },
      {
        name: 'Distance Relay Secondary Impedance Conversion & Mho Equation',
        eq: 'Z_sec = Z_pri × [[CTR|PTR]]   |   Mho Trip Condition: |Z| < Z_r cos(θ − τ)'
      },
      {
        name: '3-Zone Stepped Distance Protection Settings (Line AB followed by BC)',
        eq: 'Z_1 = 0.80 Z_AB (0 s)   |   Z_2 = Z_AB + 0.50 Z_BC (0.3–0.4 s)   |   Z_3 = Z_AB + 1.20 Z_BC (0.8–1.0 s)'
      }
    ],
    workedExamples: [
      {
        title: 'IDMT Overcurrent Relay — Pick-Up Current, PSM & Actual Operating Time (BUET / PGCB / DESCO Classic)',
        problem: 'An IEC Standard Inverse (SI) IDMT overcurrent relay rated at 5 A has a Plug Setting (PS) of 125% and a Time Multiplier Setting (TMS) of 0.4. It is connected to an 11 kV feeder via a 400/5 A current transformer. Calculate: (a) relay pick-up current (secondary and primary), (b) Plug Setting Multiplier (PSM) for a primary fault current of 5000 A, and (c) actual relay operating time t_op.',
        steps: 'Given Data:\nI_rated,sec = 5 A,  %PS = 125%,  TMS = 0.4,  CT Ratio = 400/5 A (CTR = 80),  I_fault,pri = 5000 A\n\nStep 1 (Relay Pick-Up Current — Secondary & Primary):\nFormula: I_pickup(sec) = I_rated,sec × [[%PS|100]]\nI_pickup(sec) = 5 × [[125|100]] = ==6.25 A==\nPrimary pick-up current: I_pickup(pri) = 6.25 × 80 = ==500 A==\n\nStep 2 (Secondary Fault Current & Plug Setting Multiplier PSM):\nI_fault,sec = [[I_fault,pri|CTR]] = [[5000|80]] = 62.5 A\nFormula: PSM = [[I_fault,sec|I_pickup(sec)]]\nPSM = [[62.5|6.25]] = ==10.0==\n(Cross-check via primary: PSM = [[5000|500]] = 10.0 ✓)\n\nStep 3 (Operating Time at TMS = 1.0 Using IEC Standard Inverse Formula):\nFormula: t_1 = [[0.14|PSM^0.02 − 1]]\n10^0.02 = 1.04713  ⇒  10^0.02 − 1 = 0.04713\nt_1 = [[0.14|0.04713]] = 2.971 s  (matches standard 3-second IDMT curve!)\n\nStep 4 (Actual Relay Operating Time t_op at TMS = 0.4):\nFormula: t_op = t_1 × TMS\nt_op = 2.971 × 0.4 = ==1.188 s==\n\nAnswer: I_pickup = ==6.25 A== (==500 A== primary), PSM = ==10.0==, t_op = ==1.188 s==.',
        shortcut: 'মনে রাখার সুপার শর্টকাট: IEC Standard Inverse (SI) রিলেতে `PSM = 10` হলে `TMS = 1`-এ সময় প্রায় **`3.0 s` (`2.971 s`)**! তাই `TMS = 0.4` হলে চোখ বন্ধ করে উত্তর `~1.19 s`!'
      },
      {
        title: 'Time-Graded Radial Feeder Coordination — Finding Upstream Relay TMS (PGCB / BREB / DPDC Special)',
        problem: 'Two radial substations B (downstream) and A (upstream) are protected by identical 5 A IEC Standard Inverse IDMT relays. Relay B has a 400/5 A CT, PS = 100%, and TMS_B = 0.2. Relay A has a 600/5 A CT and PS = 125%. For a 3-phase fault of 4000 A just beyond substation B, calculate: (a) operating time of Relay B, (b) required operating time of Relay A for a coordination grading margin of 0.4 s, and (c) required TMS_A for Relay A.',
        steps: 'Given Data:\nI_fault = 4000 A,  Grading margin Δt = 0.40 s\nRelay B: CT = 400/5 (CTR_B = 80), PS_B = 100%, TMS_B = 0.2\nRelay A: CT = 600/5 (CTR_A = 120), PS_A = 125%\n\nStep 1 (Operating Time of Downstream Relay B):\nI_f,sec(B) = [[4000|80]] = 50.0 A\nI_pickup(B) = 5 × 1.00 = 5.0 A\nPSM_B = [[50.0|5.0]] = 10.0\nFormula: t_B = [[0.14 × TMS_B|PSM_B^0.02 − 1]]\nt_B = [[0.14 × 0.2|10^0.02 − 1]] = [[0.028|0.04713]] = ==0.594 s==\n\nStep 2 (Desired Operating Time of Upstream Relay A):\nFormula: t_A = t_B + Δt\nt_A = 0.594 + 0.400 = ==0.994 s==\n\nStep 3 (PSM & Required TMS_A for Upstream Relay A):\nI_f,sec(A) = [[4000|120]] = 33.333 A\nI_pickup(A) = 5 × 1.25 = 6.25 A\nPSM_A = [[33.333|6.25]] = ==5.333==\nTime at TMS = 1.0: t_A1 = [[0.14|5.3333^0.02 − 1]] = [[0.14|1.03405 − 1]] = [[0.14|0.03405]] = 4.112 s\nFormula: TMS_A = [[t_A|t_A1]]\nTMS_A = [[0.994|4.112]] = ==0.242==  (Practical standard setting: ==0.25==)\n\nAnswer: t_B = ==0.594 s==, t_A = ==0.994 s==, Required TMS_A = ==0.242== (set to ==0.25==).',
        shortcut: 'কো-অর্ডিনেশন নিয়ম: সবসময় **দূরতম (Downstream) রিলে থেকে সোর্সের (Upstream) দিকে** অঙ্ক করবেন এবং একই ফল্ট কারেন্ট `I_fault` উভয় রিলের জন্য ব্যবহার করবেন!'
      },
      {
        title: 'Merz-Price Differential Protection — Δ/Y Power Transformer CT Connections & Exact CT Ratio Design',
        problem: 'A 3-phase, 10 MVA, 33/11 kV, Delta–Star (Δ/Y) distribution transformer is protected by Merz-Price circulating current differential protection. The CTs on the 33 kV (Delta) side have a ratio of 200/5 A. Determine: (a) rated full-load HV and LV line currents, (b) required CT connections on both HV and LV sides, (c) pilot wire current at full load, and (d) required CT ratio on the 11 kV (Star) side for zero spill current.',
        diagram: 'fig-ps-diff-relay',
        diagramCaption: 'Merz-Price differential CT connection scheme balancing pilot wire currents across a power transformer.',
        steps: 'Given Data:\nS = 10 MVA,  V_HV = 33 kV (Delta),  V_LV = 11 kV (Star),  HV CT = 200/5 A (CTR_HV = 40)\n\nStep 1 (Full-Load HV & LV Line Currents):\nFormula: I_L = [[S|√3 V_L]]\nI_HV = [[10 × 10^6|√3 × 33 × 10^3]] = ==174.95 A==\nI_LV = [[10 × 10^6|√3 × 11 × 10^3]] = ==524.86 A==\n\nStep 2 (Required CT Connections to Cancel 30° Phase Shift):\nHV winding is Delta (Δ)  ⇒  Connect HV CTs in ==Star (Y)==\nLV winding is Star (Y)   ⇒  Connect LV CTs in ==Delta (Δ)==\n\nStep 3 (Pilot Wire Current from Star-Connected HV CTs):\nFor Star-connected CTs, pilot wire current equals CT secondary current:\nI_pilot = I_HV × [[5|200]] = 174.95 × 0.025 = ==4.374 A==\n\nStep 4 (Required CT Ratio on Delta-Connected LV Side):\nFor zero spill current under full load, LV pilot wire current must also be 4.374 A.\nSince LV CTs are connected in Delta (Δ), I_pilot = √3 × I_sec(LV):\nI_sec(LV) = [[I_pilot|√3]] = [[4.374|1.73205]] = 2.525 A\nRequired LV CT Ratio = [[I_LV|I_sec(LV)]] = [[524.86|2.525]] = 207.85 : 1\nExpressed on standard 5 A secondary basis:\nLV CT Ratio = (207.85 × 5) : 5 = ==1039.2 / 5 A==  (or ==600 / 2.89 A==; nearest standard ==1000/5 A== with tap adjustment)\n\nAnswer: I_HV = ==174.95 A==, I_LV = ==524.86 A==, HV CTs = ==Star==, LV CTs = ==Delta==, I_pilot = ==4.374 A==, LV CT Ratio = ==1039/5 A==.',
        shortcut: 'দ্রুত যাচাই সূত্র: `CTR_Δ = √3 × ([[V_HV|V_LV]]) × CTR_Y = 1.73205 × 3 × 200 = 1039.2` (অর্থাৎ `1039/5 A`)! মাত্র ১ লাইনেই যাচাই সম্পন্ন!'
      },
      {
        title: 'Percentage Differential Bias Verification & Alternator Unprotected Stator Winding Percentage',
        problem: '(a) A percentage biased differential relay has a 20% bias slope (K = 0.20). During an external through fault, CT1 carries 20 A secondary and CT2 carries 18 A secondary due to CT saturation. Check whether the relay trips or restrains. (b) An 11 kV, 50 MVA, 3-phase star-connected alternator is grounded through a 5 Ω neutral resistor. Its Merz-Price relay operates for an out-of-balance current of 10% of rated current. Calculate the percentage of stator winding left unprotected against earth faults.',
        steps: 'Part (a) — Percentage Differential Relay Restraint Check:\nGiven Data: K = 20% = 0.20,  I_1 = 20 A,  I_2 = 18 A\n\nStep 1 (Operating Current I_op & Restraining Current I_res):\nI_op = |I_1 − I_2| = |20 − 18| = ==2.0 A==\nI_res = [[I_1 + I_2|2]] = [[20 + 18|2]] = ==19.0 A==\n\nStep 2 (Compare Against Bias Threshold):\nRequired operating threshold: I_th = K × I_res = 0.20 × 19.0 = ==3.8 A==\nSince I_op (2.0 A) < I_th (3.8 A), the relay ==RESTRAINS (Does NOT trip)== ✓\n\nPart (b) — Alternator Unprotected Stator Winding Percentage:\nGiven Data: V_L = 11 kV,  S = 50 MVA,  R_n = 5 Ω,  Relay pick-up = 10% of I_rated\n\nStep 3 (Phase Voltage V_ph & Minimum Relay Pick-Up Current I_min):\nV_ph = [[11,000|√3]] = 6350.85 V\nI_rated = [[50 × 10^6|√3 × 11,000]] = 2624.32 A\nI_min = 0.10 × 2624.32 = ==262.43 A==\n\nStep 4 (Unprotected Winding Fraction x from Neutral End):\nIf an earth fault occurs at fraction x from neutral, driving voltage = x V_ph.\nFault current at relay pick-up threshold: [[x V_ph|R_n]] = I_min\nFormula: x = [[I_min × R_n|V_ph]] × 100%\nx = [[262.43 × 5|6350.85]] × 100% = [[1312.16|6350.85]] × 100% = ==20.66%== unprotected\nProtected winding = 100% − 20.66% = ==79.34%== protected\n\nAnswer: (a) Relay ==RESTRAINS== (2.0 A < 3.8 A); (b) Unprotected = ==20.66%== (Protected = ==79.34%==).',
        shortcut: 'লক্ষণীয়: নিউট্রাল রেজিস্টর `R_n` যত কম রাখা হয় বা রিলের পিক-আপ `%` যত সংবেদনশীল করা হয়, অসুরক্ষিত অংশ `x = [[I_min R_n|V_ph]]` তত কমে আসে!'
      },
      {
        title: '3-Zone Stepped Distance (Mho) Relay Primary & Secondary Settings for a 132 kV PGCB Transmission Line',
        problem: 'A 132 kV PGCB transmission corridor consists of Line AB (100 km) followed by Line BC (80 km), both having positive-sequence impedance z = 0.1 + j0.4 Ω/km. A 3-zone Mho distance relay at Bus A is fed from a 400/5 A CT and a 132 kV / 110 V PT. Calculate the primary and secondary ohmic settings (both rectangular and polar forms) and standard operating times for Zone 1 (80% AB), Zone 2 (100% AB + 50% BC), and Zone 3 (100% AB + 120% BC).',
        diagram: 'fig-ps-cb-distance',
        diagramCaption: '3-Zone stepped distance reach diagram for 132 kV lines AB (100 km) and BC (80 km).',
        steps: 'Given Data:\nL_AB = 100 km,  L_BC = 80 km,  z = 0.1 + j0.4 Ω/km (|z| = √(0.1^2 + 0.4^2) = 0.4123 Ω/km ∠75.96°)\nCT = 400/5 A ⇒ CTR = 80;   PT = 132,000 / 110 V ⇒ PTR = 1200\n\nStep 1 (Line Impedances & CT/PT Conversion Factor):\nZ_AB = 100 × (0.1 + j0.4) = 10 + j40 Ω = 41.231 Ω ∠75.96°\nZ_BC = 80 × (0.1 + j0.4) = 8 + j32 Ω = 32.985 Ω ∠75.96°\nImpedance conversion ratio: [[CTR|PTR]] = [[80|1200]] = [[1|15]] = 0.06667\n\nStep 2 (Zone 1 Setting — 80% of Line AB, Instantaneous 0 s):\nZ_1(pri) = 0.80 × (10 + j40) = ==8.0 + j32.0 Ω== = ==32.99 Ω ∠75.96°==\nZ_1(sec) = Z_1(pri) × [[1|15]] = ==0.533 + j2.133 Ω== = ==2.20 Ω ∠75.96°==  (t_1 = ==0 s==)\n\nStep 3 (Zone 2 Setting — 100% AB + 50% BC, Delay 0.3–0.4 s):\nZ_2(pri) = (10 + j40) + 0.50 × (8 + j32) = ==14.0 + j56.0 Ω== = ==57.72 Ω ∠75.96°==\nZ_2(sec) = Z_2(pri) × [[1|15]] = ==0.933 + j3.733 Ω== = ==3.85 Ω ∠75.96°==  (t_2 = ==0.3–0.4 s==)\n\nStep 4 (Zone 3 Setting — 100% AB + 120% BC, Delay 0.8–1.0 s):\nZ_3(pri) = (10 + j40) + 1.20 × (8 + j32) = ==19.6 + j78.4 Ω== = ==80.81 Ω ∠75.96°==\nZ_3(sec) = Z_3(pri) × [[1|15]] = ==1.307 + j5.227 Ω== = ==5.39 Ω ∠75.96°==  (t_3 = ==0.8–1.0 s==)\n\nAnswer: Zone 1 = ==2.20 Ω== (0 s), Zone 2 = ==3.85 Ω== (0.3–0.4 s), Zone 3 = ==5.39 Ω== (0.8–1.0 s) on secondary side (all at ==∠75.96°==).',
        shortcut: 'সবচেয়ে প্রচলিত ভুল এড়ান: `Z_sec = Z_pri × [[CTR|PTR]]` — কখনোই উল্টে `PTR/CTR` করবেন না! কারণ সেকেন্ডারি ভোল্টেজ `PTR` গুণ কমে, আর কারেন্ট `CTR` গুণ কমে, তাই `Z_sec = [[V/PTR|I/CTR]] = Z_pri × [[CTR|PTR]]`!'
      }
    ],
    setterTraps: [
      'Trap 1 — Open-Circuited CT vs Short-Circuited PT Confusion: সিটির সেকেন্ডারি খোলা (Open) রাখা প্রাণঘাতী (হাজার হাজার ভোল্ট + কোর স্যাচুরেশন), কিন্তু শর্ট রাখা সম্পূর্ণ নিরাপদ! পিটির ক্ষেত্রে ঠিক উল্টো — পিটি খোলা রাখা নিরাপদ, শর্ট করা বিপজ্জনক!',
      'Trap 2 — Y–Δ Transformer CT Connection Reversal: ট্রান্সফরমারের যে পাশে Star (Y) ওয়াইন্ডিং, সেই পাশের সিটি সংযুক্ত হবে Delta (Δ)-তে; আর যে পাশে Delta (Δ) ওয়াইন্ডিং, সেই পাশের সিটি সংযুক্ত হবে Star (Y)-তে! উল্টো করলে 30° ফেজ শিফট দ্বিগুণ (60°) হয়ে রিলে সঙ্গে সঙ্গে ভুল ট্রিপ করবে!',
      'Trap 3 — Magnetizing Inrush Restraint Harmonic Number: ট্রান্সফরমার ম্যাগনেটাইজিং ইনরাশ শনাক্ত করতে 2nd Harmonic (100 Hz) Restraint ব্যবহৃত হয় — 3rd বা 5th Harmonic নয়! (5th Harmonic Restraint ব্যবহৃত হয় Over-Excitation / Over-Fluxing-এর জন্য!)।',
      'Trap 4 — Distance Relay Matching to Line Length: শর্টকাট "R-I-M = Short-Medium-Long"! অর্থাৎ Reactance = Short Line (আর্ক রেজিস্ট্যান্স অপ্রভাবিত), Impedance = Medium Line, এবং Mho = Long EHV Line (স্বয়ংক্রিয় ডিরেকশনাল ও পাওয়ার সুইং প্রতিরোধী)।',
      'Trap 5 — Why Distance Zone 1 is Set to 80–85% (NOT 100%): সিটি/পিটি এরর ও ট্রানজিয়েন্ট ডিসি অফসেটের কারণে 100% সেট করলে পরের লাইনের শুরুতে ফল্ট হলে রিলে ভুলবশত ওভার-রিচ করে তাৎক্ষণিক ট্রিপ করবে এবং সিলেক্টিভিটি নষ্ট হবে!',
      'Trap 6 — Buchholz Relay Location & Fault Scope: বুখোলজ রিলে কেবল কনজারভেটর-যুক্ত অয়েল-ইমার্সড ট্রান্সফরমারের মেইন ট্যাঙ্ক ও কনজারভেটরের সংযোগ পাইপে থাকে এবং কেবল ট্যাঙ্কের ভেতরের ফল্ট ধরে; বুশিং বা বাইরের কেবল ফল্টে এটি কাজ করে না।'
    ],
    uncommonFramework: 'প্রটেক্টিভ রিলে সংক্রান্ত যেকোনো আনকমন অঙ্ক বা ডিজাইন প্রশ্নের ৫-ধাপ ফ্রেমওয়ার্ক: (১) প্রাইমারি বনাম সেকেন্ডারি মান আলাদা করুন — সব সময় প্রথমে CTR = I_p/I_s এবং PTR = V_p/V_s লিখে নিন। (২) IDMT ওভারকারেন্ট অঙ্কে I_f,sec = I_f,pri/CTR → I_pickup = I_rated × (%PS/100) → PSM = I_f,sec/I_pickup → t_op = t_1 × TMS এই ৪টি ধাপ অনুসরণ করুন। (৩) ডিফারেনশিয়াল রিলে অঙ্কে আগে ট্রান্সফরমারের ওয়াইন্ডিং কানেকশন (Y–Δ) দেখে বিপরীত CT কানেকশন (Δ–Y) আঁকুন এবং পাইলট তারে উভয় পাশের কারেন্ট সমান (√3 ফ্যাক্টরসহ) করুন। (৪) ডিস্ট্যান্স রিলে অঙ্কে আগে প্রাইমারি ওহমে Zone 1 (80%), Zone 2 (100% + 50% পরের লাইন), Zone 3 (100% + 120% পরের লাইন) বের করে তারপর CTR/PTR দিয়ে গুণ করে সেকেন্ডারি ওহমে নিন। (৫) তাত্ত্বিক প্রশ্নে অবশ্যই সংশ্লিষ্ট ANSI কোড (21, 50/51, 63, 67, 87G/87T/87B) ও R–X প্লেনের জ্যামিতি উল্লেখ করুন।',
    mcqs: [
      {
        q: 'Why must the secondary winding of an energized Current Transformer (CT) NEVER be left open-circuited?',
        options: ['The primary fuse will immediately melt', 'Extreme core saturation produces dangerously high peak voltages and severe core overheating', 'The secondary current will become infinite', 'The power factor of the main transmission line drops to zero'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Open-Circuited CT Physics:\nWith I_2 = 0, entire primary current becomes magnetizing current ⇒ ==deep core saturation== ⇒ sharp flux spikes ⇒ ==lethal high peak voltages (kV)== and core burnout.'
      },
      {
        q: 'In large 132 kV / 230 kV / 400 kV PGCB switchyards with long cable runs from CTs to the control room, the preferred CT secondary current rating is:',
        options: ['1 A', '5 A', '10 A', '110 A'],
        ans: 0,
        examTag: 'PGCB / BPDB AE',
        tag: 'PGCB / BPDB AE',
        exp: '1 A vs 5 A CT Secondary:\nLead burden loss is P = I^2 R_lead. Choosing ==1 A== instead of 5 A reduces lead burden by a factor of ==25 times==!'
      },
      {
        q: 'An IDMT relay rated 5 A has a plug setting of 150% and is connected to a 400/5 A CT. What is the Plug Setting Multiplier (PSM) for a primary fault current of 6000 A?',
        options: ['5', '8', '10', '15'],
        ans: 2,
        examTag: 'BUET AE & DESCO AE',
        tag: 'BUET AE & DESCO AE',
        exp: 'Given Data: CTR = [[400|5]] = 80,  I_f,pri = 6000 A,  %PS = 150%\nI_f,sec = [[6000|80]] = 75 A\nI_pickup = 5 × 1.50 = 7.5 A\nPSM = [[75|7.5]] = ==10==.'
      },
      {
        q: 'If an IDMT overcurrent relay has an operating time of 3.0 seconds at TMS = 1.0 for a given PSM, what will be its actual operating time when TMS is set to 0.3?',
        options: ['0.3 s', '0.9 s', '1.0 s', '10.0 s'],
        ans: 1,
        examTag: 'DPDC / NESCO / BREB AE',
        tag: 'DPDC / NESCO / BREB AE',
        exp: 'Formula: t_op = t_chart × TMS\nt_op = 3.0 × 0.3 = ==0.9 s==.'
      },
      {
        q: 'Which IEC 60255 overcurrent relay characteristic provides the BEST coordination with HRC fuses and high magnetizing/capacitor inrush currents?',
        options: ['Definite Time', 'Standard Inverse (SI)', 'Very Inverse (VI)', 'Extremely Inverse (EI)'],
        ans: 3,
        examTag: 'BCS Technical EEE & WZPDCL AE',
        tag: 'BCS Technical EEE & WZPDCL AE',
        exp: 'IEC Extremely Inverse (EI) Curve:\nt = [[80 × TMS|PSM^2 − 1]] closely follows the ==I²t thermal melting curve of HRC fuses== and rides through momentary inrush.'
      },
      {
        q: 'What does the accuracy class designation "5P20" on a protection CT signify?',
        options: ['5% error at 20 A secondary current', 'Composite error ≤ 5% up to 20 times rated primary current', '20% error at 5 times rated current', '5 VA burden with 20 kV insulation'],
        ans: 1,
        examTag: 'PGCB / EGCB AE',
        tag: 'PGCB / EGCB AE',
        exp: 'CT Protection Class 5P20:\n5 = max ==5% composite error==, P = Protection class, 20 = Accuracy Limit Factor (ALF) of ==20× rated primary current==.'
      },
      {
        q: 'For Merz-Price differential protection of a Star–Delta (Y–Δ) power transformer, how must the CTs on the Star and Delta sides be connected?',
        options: ['Both sides in Star (Y–Y)', 'Both sides in Delta (Δ–Δ)', 'Delta on the Star side, and Star on the Delta side', 'Open-delta on both sides'],
        ans: 2,
        examTag: 'BCS Technical EEE & PGCB/BPDB AE',
        tag: 'BCS Technical EEE & PGCB/BPDB AE',
        exp: 'Y–Δ Transformer CT Rule:\nConnect CTs in ==Delta (Δ) on the Star (Y) winding side== and ==Star (Y) on the Delta (Δ) winding side== to compensate the 30° phase shift and block zero-sequence current.'
      },
      {
        q: 'Which harmonic component is used in a transformer differential relay to restrain mal-operation during magnetizing inrush?',
        options: ['2nd harmonic (100 Hz)', '3rd harmonic (150 Hz)', '5th harmonic (250 Hz)', '7th harmonic (350 Hz)'],
        ans: 0,
        examTag: 'BUET AE & BCS Technical EEE',
        tag: 'BUET AE & BCS Technical EEE',
        exp: 'Magnetizing Inrush Restraint:\nTransformer inrush current is rich in ==2nd harmonic (100 Hz)== (15%–60% of fundamental), which is absent in genuine internal faults. (Note: 5th harmonic detects over-fluxing!)'
      },
      {
        q: 'A percentage differential relay has a bias slope of 25%. If CT secondary currents during an external fault are I_1 = 16 A and I_2 = 12 A, will the relay operate?',
        options: ['Yes, because I_op = 4 A exceeds threshold 3.5 A', 'No, because I_op = 4 A is less than 14 A', 'No, because I_op = 2 A is less than 3.5 A', 'Yes, because any non-zero difference always trips'],
        ans: 0,
        examTag: 'PGCB / NWPGCL AE',
        tag: 'PGCB / NWPGCL AE',
        exp: 'I_op = |16 − 12| = 4.0 A\nI_res = [[16 + 12|2]] = 14.0 A\nThreshold = 0.25 × 14.0 = 3.5 A\nSince ==4.0 A > 3.5 A==, the relay ==OPERATES (Trips)==!'
      },
      {
        q: 'Why is a restraining coil added to a Merz-Price differential relay?',
        options: ['To make the relay slower during internal faults', 'To prevent mal-operation on external through faults caused by CT saturation and tap-changer mismatch', 'To measure the power factor of the transformer', 'To supply DC tripping power to the circuit breaker'],
        ans: 1,
        examTag: 'BPDB / APSCL AE',
        tag: 'BPDB / APSCL AE',
        exp: 'Percentage Bias Restraining Coil:\nRaises the operating threshold proportionally to average through-current (K × [[I_1 + I_2|2]]), preventing false tripping from ==CT saturation spill current on external faults==.'
      },
      {
        q: 'Which distance relay has an R–X characteristic represented by a straight line parallel to the R-axis and is preferred for SHORT transmission lines?',
        options: ['Impedance relay', 'Reactance relay', 'Mho (Admittance) relay', 'Differential relay'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Reactance Relay:\nMeasures only X < X_set (==horizontal straight line on R–X plane==), making it ==immune to fault arc resistance== — ideal for ==short transmission lines==.'
      },
      {
        q: 'Which distance relay is inherently directional, represented by a circle passing through the origin on the R–X plane, and BEST suited for LONG EHV transmission lines?',
        options: ['Impedance relay', 'Reactance relay', 'Mho (Admittance) relay', 'IDMT overcurrent relay'],
        ans: 2,
        examTag: 'BCS Technical EEE & PGCB / BUET AE',
        tag: 'BCS Technical EEE & PGCB / BUET AE',
        exp: 'Mho (Admittance) Relay:\n==Circle passing through origin== on R–X plane, ==inherently directional==, and least affected by power swings — best for ==long 132/230/400 kV EHV lines==.'
      },
      {
        q: 'In standard 3-zone stepped distance protection of a transmission line, Zone 1 is set to protect approximately what percentage of the line instantaneously?',
        options: ['50%', '80%–85%', '100%', '120%'],
        ans: 1,
        examTag: 'PGCB / DESCO / DPDC AE',
        tag: 'PGCB / DESCO / DPDC AE',
        exp: 'Zone 1 Distance Reach:\nSet to ==80%–85%== of the protected line instantaneously (0 s) to prevent over-reaching into the next line section due to CT/PT/line-impedance errors.'
      },
      {
        q: 'A 132 kV line has primary impedance Z_pri = 45 Ω. If the distance relay uses a 400/5 A CT and a 132 kV / 110 V PT, what is the corresponding secondary impedance seen by the relay?',
        options: ['1.5 Ω', '3.0 Ω', '6.0 Ω', '45.0 Ω'],
        ans: 1,
        examTag: 'BUET AE & PGCB AE',
        tag: 'BUET AE & PGCB AE',
        exp: 'Given Data: CTR = [[400|5]] = 80,  PTR = [[132,000|110]] = 1200\nFormula: Z_sec = Z_pri × [[CTR|PTR]]\nZ_sec = 45 × [[80|1200]] = 45 × [[1|15]] = ==3.0 Ω==.'
      },
      {
        q: 'A Buchholz relay is installed on an oil-immersed power transformer:',
        options: ['Inside the HV bushing porcelain', 'In the connecting pipe between the main tank and the conservator tank', 'In series with the neutral grounding resistor', 'On the secondary side of the PT'],
        ans: 1,
        examTag: 'BCS Technical EEE & BREB/BPDB AE',
        tag: 'BCS Technical EEE & BREB/BPDB AE',
        exp: 'Buchholz Relay Mounting:\nInstalled in the inclined pipe (3°–7°) connecting the ==main transformer tank and the conservator tank== to detect internal gas generation (alarm) and severe oil surge (trip).'
      },
      {
        q: 'In a Buchholz relay, the upper float (mercury switch) and lower flap/float respectively initiate:',
        options: ['Trip and Alarm', 'Alarm (slow gas accumulation) and Trip (severe oil surge)', 'Cooling fan start and Tap change', 'Auto-reclosing and Grounding'],
        ans: 1,
        examTag: 'DESCO / DPDC / NESCO AE',
        tag: 'DESCO / DPDC / NESCO AE',
        exp: 'Buchholz Dual Action:\nUpper float → ==Alarm== on slow incipient gas buildup.\nLower baffle/float → ==Immediate Trip== on rapid oil surge during heavy internal fault.'
      },
      {
        q: 'What is the main function of a Wave Trap (Line Trap) in Carrier-Current (PLCC) transmission line protection?',
        options: ['To block 50 Hz power current from entering the substation', 'To pass 50 Hz power current freely while blocking high-frequency carrier signals from entering the substation bus', 'To step down 132 kV to 110 V', 'To absorb lightning direct strokes'],
        ans: 1,
        examTag: 'PGCB / BCS Technical EEE',
        tag: 'PGCB / BCS Technical EEE',
        exp: 'Wave Trap (Parallel LC Tuned Circuit):\nOffers negligible impedance to ==50 Hz power current== and very high impedance to ==30–500 kHz PLCC carrier signals==, confining them to the protected line.'
      },
      {
        q: 'Which relay protects a steam turbine alternator against motoring (drawing active power from the grid) when the steam supply fails?',
        options: ['Distance relay (21)', 'Reverse power relay (32)', 'Buchholz relay (63)', 'Negative sequence relay (46)'],
        ans: 1,
        examTag: 'NWPGCL / APSCL / BPDB AE',
        tag: 'NWPGCL / APSCL / BPDB AE',
        exp: 'Reverse Power Relay (ANSI 32):\nDetects active power flowing INTO the generator from the busbar (motoring), protecting steam turbine blades from ==windage overheating==.'
      },
      {
        q: 'In an 11 kV, 3-phase star-connected alternator grounded via a 4 Ω neutral resistor, if the differential relay operates at a minimum primary earth-fault current of 317.5 A, what percentage of the stator winding is left unprotected?',
        options: ['10%', '15%', '20%', '25%'],
        ans: 2,
        examTag: 'BUET AE & BPDB AE',
        tag: 'BUET AE & BPDB AE',
        exp: 'Given Data: V_ph = [[11,000|√3]] = 6350.85 V,  R_n = 4 Ω,  I_min = 317.5 A\nFormula: x = [[I_min × R_n|V_ph]] × 100%\nx = [[317.5 × 4|6350.85]] × 100% = [[1270|6350.85]] × 100% = ==20.0%== unprotected.'
      },
      {
        q: 'Why are protective zones in a substation arranged to overlap across the circuit breakers?',
        options: ['To double the cost of CTs intentionally', 'To eliminate any unprotected blind spot between adjacent equipment zones', 'To slow down relay operating speed', 'To allow AC tripping without a DC battery'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Overlapping Protection Zones:\nPlacing CTs on both sides of each circuit breaker ensures ==zero unprotected blind spots== anywhere in the substation.'
      }
    ],
    written: [
      {
        q: 'Explain with physical and mathematical reasoning why the secondary of an energized Current Transformer (CT) must NEVER be left open-circuited. Also distinguish between CT and PT in a structured table (5 key points).',
        marks: 8,
        framework: '1. Ampere-turn balance N_1 I_1 = N_2 I_2 + N_1 I_m under normal closed-secondary operation → 2. Show what happens when I_2 = 0 (all I_1 becomes I_m) → 3. Explain deep saturation, flat-topped flux, huge dΦ/dt voltage spikes, and heating → 4. State safe short-circuiting procedure → 5. Present 5-point CT vs PT comparison.',
        modelAnswer: 'Step 1 (Normal Closed-Secondary Operation of a CT):\nIn a CT, primary current I_1 is fixed entirely by the external power line load/fault current. Normally, the secondary is closed through a low-impedance relay/ammeter burden, so secondary MMF (N_2 I_2) almost completely opposes primary MMF (N_1 I_1):\nN_1 I_m = N_1 I_1 − N_2 I_2  (very small net magnetizing MMF ⇒ low core flux Φ).\n\nStep 2 (Effect of Opening the Secondary — I_2 = 0):\nWhen the secondary is opened, I_2 = 0 while I_1 remains unchanged. Thus the ENTIRE primary current acts as magnetizing current (I_m = I_1), increasing MMF by 100× or more!\n1) Extreme Core Saturation: The flux wave Φ(t) becomes severely flat-topped (trapezoidal).\n2) Dangerous High Peak Voltage: Since e_2 = N_2 [[dΦ|dt]] and N_2 ≫ N_1, the ultra-steep flux change at every zero-crossing induces ==several kilovolts (2–10 kV) peak== across the open secondary terminals — lethal to operators and destructive to CT insulation!\n3) Severe Core Overheating & Residual Magnetism: Massive eddy-current and hysteresis losses burn out the CT and permanently degrade its ratio accuracy.\nSafety Rule: Always close the CT shorting link before removing any relay or meter!\n\nStep 3 (5 Key Differences — CT vs PT):\n1) Connection: CT primary is in SERIES with the line; PT primary is in PARALLEL across the line.\n2) Standard Secondary: CT = ==5 A or 1 A==; PT = ==110 V== (line-to-line).\n3) Open-Circuit Safety: CT open-circuit is ==Lethal/Forbidden==; PT open-circuit is ==Safe==.\n4) Short-Circuit Safety: CT short-circuit is ==Safe==; PT short-circuit is ==Dangerous==.\n5) Core Flux Density: CT operates at very low normal flux (high ALF for faults); PT operates near rated flux.'
      },
      {
        q: 'With a neat schematic diagram, explain the Merz-Price Percentage Biased Differential Protection of a 3-phase Star–Delta (Y–Δ) power transformer. Clearly explain: (a) why CTs are connected in Δ on the Y-side and Y on the Δ-side, and (b) how 2nd Harmonic Restraint prevents mal-operation during magnetizing inrush.',
        marks: 10,
        diagram: 'fig-ps-diff-relay',
        diagramCaption: 'Merz-Price percentage biased differential protection schematic showing operating and restraining coils.',
        framework: '1. Draw schematic (Y–Δ transformer, Δ–Y CTs, restraining & operating coils) → 2. Explain internal fault vs external through-fault current paths and percentage bias |I_1 − I_2| > K(I_1 + I_2)/2 → 3. Justify Δ–Y CT rule (30° shift + zero-sequence blocking) → 4. Explain magnetizing inrush physics and 2nd harmonic restraint.',
        modelAnswer: 'Step 1 (Operating Principle & Percentage Bias):\nCTs placed on both HV and LV sides circulate secondary currents I_1 and I_2 through pilot wires.\n• External (Through) Fault or Normal Load: I_1 = I_2 ⇒ Operating coil current I_op = |I_1 − I_2| = 0 ⇒ Relay does NOT trip.\n• Internal Fault: Fault feeds from one or both sides such that I_1 and I_2 differ sharply (or reverse), driving I_op = |I_1 − I_2| through the operating coil.\n• Restraining Coil (Bias Slope K = 10%–40%): Carries average through-current I_res = [[I_1 + I_2|2]]. The relay trips ONLY when ==|I_1 − I_2| > K [[I_1 + I_2|2]]==, preventing false tripping on CT saturation or OLTC tap mismatch.\n\nStep 2 (Why Δ-Connected CTs on Y-Side & Y-Connected CTs on Δ-Side):\n1) 30° Phase Shift Compensation: A Y–Δ transformer inherently introduces a ==30° phase shift== between HV and LV line currents. Connecting CTs in the opposite configuration (Δ on Y-side, Y on Δ-side) introduces an equal and opposite 30° shift so pilot currents align in phase!\n2) Zero-Sequence Current Elimination: During an external earth fault on the grounded Star (Y) side, zero-sequence current I_0 flows on the Y-side but NOT in the line leads of the Δ-side. Connecting the Y-side CTs in Delta traps I_0 inside the CT delta loop, preventing spill current in the differential relay!\n\nStep 3 (2nd Harmonic Restraint for Magnetizing Inrush):\nEnergizing an unloaded transformer causes core saturation and a huge asymmetric ==Magnetizing Inrush Current== (6–10× I_rated) entering ONLY the primary winding (appearing like an internal fault!). However, inrush waveforms contain ==15%–60% 2nd harmonic (100 Hz)==, whereas genuine short-circuit currents are predominantly 50 Hz fundamental. A tuned 2nd-harmonic filter extracts I_2nd and blocks tripping whenever ==[[I_2nd|I_1st]] > 15%==.'
      },
      {
        q: 'Compare Impedance, Reactance, and Mho distance relays on the R–X plane and state which transmission line length each is best suited for. For a 230 kV PGCB line section AB (120 km) followed by BC (100 km) with z = 0.08 + j0.36 Ω/km, CT = 800/1 A, and PT = 230 kV / 110 V, compute the secondary ohmic settings for Zones 1, 2, and 3.',
        marks: 10,
        diagram: 'fig-ps-cb-distance',
        diagramCaption: '3-Zone stepped distance protection reach and time-grading zones for a 230 kV transmission corridor.',
        framework: '1. Compare Impedance, Reactance & Mho on R–X plane (shape, directionality, arc resistance, power swing, line length) → 2. Compute Z_AB, Z_BC and CTR/PTR → 3. Calculate primary & secondary ohmic settings for Zone 1 (80% AB), Zone 2 (100% AB + 50% BC), and Zone 3 (100% AB + 120% BC).',
        modelAnswer: 'Step 1 (Comparison on R–X Plane & Line Length Application):\n• Impedance Relay: Circle centered at origin; non-directional; affected by R_arc & power swing → ==Medium lines==.\n• Reactance Relay: Horizontal straight line (X = const); ==completely immune to arc resistance R_arc== → ==Short lines==.\n• Mho (Admittance) Relay: Circle passing through origin; ==inherently directional== & least affected by power swings → ==Long EHV lines (132/230/400 kV)==.\n\nStep 2 (Line Impedances & Conversion Ratio CTR/PTR):\n|z| = √(0.08^2 + 0.36^2) = √(0.0064 + 0.1296) = 0.3688 Ω/km ∠77.47°\nZ_AB = 120 × (0.08 + j0.36) = 9.6 + j43.2 Ω = 44.254 Ω ∠77.47°\nZ_BC = 100 × (0.08 + j0.36) = 8.0 + j36.0 Ω = 36.878 Ω ∠77.47°\nCTR = [[800|1]] = 800;   PTR = [[230,000|110]] = 2090.91\n[[CTR|PTR]] = [[800|2090.91]] = 0.38261\n\nStep 3 (3-Zone Secondary Ohmic Settings):\n• Zone 1 (80% AB, 0 s):\n  Z_1(pri) = 0.80 × 44.254 = 35.403 Ω ∠77.47°\n  Z_1(sec) = 35.403 × 0.38261 = ==13.55 Ω ∠77.47°==  (==2.94 + j13.22 Ω==)\n• Zone 2 (100% AB + 50% BC, 0.3–0.4 s):\n  Z_2(pri) = 44.254 + 0.50 × 36.878 = 62.693 Ω ∠77.47°\n  Z_2(sec) = 62.693 × 0.38261 = ==23.99 Ω ∠77.47°==  (==5.20 + j23.42 Ω==)\n• Zone 3 (100% AB + 120% BC, 0.8–1.0 s):\n  Z_3(pri) = 44.254 + 1.20 × 36.878 = 88.508 Ω ∠77.47°\n  Z_3(sec) = 88.508 × 0.38261 = ==33.86 Ω ∠77.47°==  (==7.35 + j33.06 Ω==).'
      },
      {
        q: 'A 33/11 kV, 15 MVA, Delta–Star (Δ/Y) DESCO substation transformer has Merz-Price differential protection. If the 33 kV (Delta) side uses 300/5 A CTs, calculate: (a) full-load HV and LV line currents, (b) exact CT connections on both sides, (c) full-load pilot wire current, and (d) exact CT ratio required on the 11 kV (Star) side.',
        marks: 8,
        framework: '1. Calculate I_HV and I_LV from S = √3 V_L I_L → 2. Assign Y-CT on Δ-side and Δ-CT on Y-side → 3. Find pilot current from Y-connected HV CT → 4. Divide by √3 to get Δ-connected LV CT secondary phase current and compute LV CT ratio.',
        modelAnswer: 'Given Data:\nS = 15 MVA,  V_HV = 33 kV (Δ),  V_LV = 11 kV (Y),  HV CT = 300/5 A (CTR_HV = 60)\n\nStep 1 (Full-Load HV & LV Line Currents):\nI_HV = [[15 × 10^6|√3 × 33,000]] = ==262.43 A==\nI_LV = [[15 × 10^6|√3 × 11,000]] = ==787.30 A==\n\nStep 2 (CT Connections):\n• 33 kV Delta winding side → CTs connected in ==Star (Y)==\n• 11 kV Star winding side  → CTs connected in ==Delta (Δ)==\n\nStep 3 (Full-Load Pilot Wire Current):\nI_pilot = I_HV × [[5|300]] = 262.43 × [[1|60]] = ==4.374 A==\n\nStep 4 (Required LV CT Ratio on Delta Side):\nSince LV CTs are connected in Delta, I_sec(LV) = [[I_pilot|√3]] = [[4.374|1.73205]] = 2.525 A.\nRequired LV CT Ratio = [[787.30|2.525]] = 311.77 : 1.\nOn 5 A secondary basis: LV CT Ratio = (311.77 × 5) : 5 = ==1559 / 5 A== (Check: √3 × 3 × 300 = 1558.85 ✓).\n\nAnswer: I_HV = ==262.43 A==, I_LV = ==787.30 A==, HV CT = ==Star==, LV CT = ==Delta==, I_pilot = ==4.374 A==, LV CT Ratio = ==1559/5 A==.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Switchgear, Circuit Breakers, Travelling Waves, Distribution & Bangladesh Power Grid Vault
  // =========================================================================
  {
    id: 'eee-ps-ch10-switchgear-distribution-bd',
    title: 'Chapter 10: Switchgear, Circuit Breakers (SF₆/VCB/ACB), Travelling Waves, Lightning Arresters, Distribution Systems & Bangladesh Power Grid Vault',
    textbook: 'V.K. Mehta (Ch. 13, 19, 20, 24) • B. Ram & D.N. Vishwakarma • Sunil S. Rao (Switchgear & Protection) • C.L. Wadhwa • PGCB / BPDB / DESCO / DPDC / BREB Grid Code & 10-Year BCS Written Vault',
    basicsBn: 'সুইচগিয়ার ও সার্কিট ব্রেকার (Switchgear & Circuit Breakers) হলো পাওয়ার সিস্টেমের "পেশী বা অ্যাকচুয়েটর", যা প্রটেক্টিভ রিলের নির্দেশে কয়েক মিলিসেকেন্ডে দশ-বিশ হাজার অ্যাম্পিয়ারের শর্ট-সার্কিট আর্ক নিরাপদে নিভিয়ে বিদ্যুৎ নেটওয়ার্ককে সুরক্ষা দেয়। বাংলাদেশে ৪০০ ভোল্ট এলভিতে ACB/MCCB/MCB, DESCO/DPDC/BREB-এর ১১–৩৩ kV মিডিয়াম ভোল্টেজে Vacuum Circuit Breaker (VCB) এবং PGCB-এর ১৩২/২৩০/৪০০ kV ইএইচভি গ্রিডে অপ্রতিদ্বন্দ্বী SF₆ Circuit Breaker ব্যবহৃত হয়। পাশাপাশি বজ্রপাত ও সুইচিং সার্জ থেকে সাবস্টেশন বাঁচাতে ট্রাভেলিং ওয়েভ তত্ত্ব (Travelling Waves), ZnO গ্যাপলেস লাইটনিং অ্যারেস্টার এবং ডিস্ট্রিবিউশন সিস্টেমে ভোল্টেজ ড্রপ বিশ্লেষণ অত্যন্ত গুরুত্বপূর্ণ। এই অধ্যায়ে সুইচগিয়ার, সার্জ প্রটেকশন ও ডিস্ট্রিবিউশনের পাশাপাশি বাংলাদেশের জাতীয় বিদ্যুৎ গ্রিড (PGCB 400/230/132 kV, রূপপুর, পায়রা, মাতারবাড়ী, ভেড়ামারা HVDC) ও BCS Technical EEE Paper II-এর পূর্ণাঙ্গ ১০-বছরের ভল্ট সংযুক্ত করা হয়েছে।',
    sections: [
      {
        heading: 'Arc Phenomenon, Extinction Methods, Restriking Voltage, RRRV & Resistance Switching',
        body: 'কোনো লোড বা ফল্ট কারেন্ট চলাকালীন সার্কিট ব্রেকারের মুভিং কন্টাক্ট ফিক্সড কন্টাক্ট থেকে আলাদা হতেই কন্টাক্টের মাঝে তীব্র তাপীয় আয়নন (Thermal Ionization) ঘটে এবং উচ্চ-তাপমাত্রার প্লাজমা **Electric Arc** সৃষ্টি হয়।',
        bullets: [
          '**আর্ক নেভানোর ২টি পদ্ধতি (DC vs AC Arc Extinction):** (১) **High-Resistance Method (DC ও LV এসি ব্রেকার):** আর্ককে লম্বা করে, ঠান্ডা করে ও স্প্লিটার প্লেটে ভেঙে আর্ক রেজিস্ট্যান্স এত বাড়িয়ে দেওয়া হয় যে সিস্টেম ভোল্টেজ আর্ক ধরে রাখতে পারে না। (২) **Low-Resistance / Current-Zero Method (সব HV/EHV এসি ব্রেকার!):** ৫০ Hz এসি কারেন্ট প্রতি সেকেন্ডে **১০০ বার (প্রতি `10 ms`-এ)** প্রাকৃতিকভাবে শূন্যে নামে! কারেন্ট-জিরো মুহূর্তে দ্রুত আর্ক স্পেস ডি-আয়োনাইজ করে ডাইইলেকট্রিক স্ট্রেন্থ বাড়িয়ে দিলে আর্ক আর জ্বলে না।',
          '**রিস্ট্রাইকিং ভোল্টেজ (`v_r(t)` — Transient Recovery Voltage, TRV):** আর্ক নিভে যাওয়ার ঠিক পরের মুহূর্তে (`t = 0`) সিস্টেমের ইন্ডাক্ট্যান্স `L` ও স্ট্রে ক্যাপাসিট্যান্স `C`-এর মধ্যে উচ্চ-ফ্রিকোয়েন্সির দোলনের ফলে ব্রেকার কন্টাক্টের আড়াআড়িতে যে ক্ষণস্থায়ী ভোল্টেজ আবির্ভূত হয়: **`v_r(t) = V_m (1 − cos ω_n t)`**, যেখানে স্বাভাবিক দোলন ফ্রিকোয়েন্সি **`f_n = [[1|2π √(LC)]]`** এবং সর্বোচ্চ পিক ভোল্টেজ **`V_r,max = 2 V_m`** (তাত্ত্বিক দ্বিগুণ — সময় `t_m = π √(LC)`-এ)!',
          '**রিকভারি ভোল্টেজ (Normal Frequency Recovery Voltage):** ট্রানজিয়েন্ট দোলন থেমে যাওয়ার পর ব্রেকারের দুই প্রান্তে যে সাধারণ `50 Hz` পাওয়ার-ফ্রিকোয়েন্সি RMS ভোল্টেজ স্থায়ী হয় তাকে Recovery Voltage বলে। ফল্ট জিরো-ল্যাগিং (`φ = 90°`) হলে কারেন্ট-জিরো মুহূর্তে সিস্টেম ভোল্টেজ পিকে (`V_m`) থাকায় রিস্ট্রাইকিং সবচেয়ে ভয়াবহ হয়!',
          '**RRRV (Rate of Rise of Restriking Voltage — BCS Guaranteed Formula!):** রিস্ট্রাইকিং ভোল্টেজ বৃদ্ধির হারই ব্রেকারের সফলতা নির্ধারণ করে (`RRRV <` ডাইইলেকট্রিক রিকভারি হার হলে আর্ক নিভে যায়!): গড় হার **`RRRV_avg = [[2 V_m|π √(LC)]] = 4 f_n V_m`** এবং সর্বোচ্চ হার **`RRRV_max = ω_n V_m = [[V_m|√(LC)]]`** (একক: `kV/µs`)।',
          '**কারেন্ট চপিং (Current Chopping):** এয়ার-ব্লাস্ট ও ভ্যাকুয়াম ব্রেকারে হালকা ইন্ডাক্টিভ কারেন্ট (যেমন ট্রান্সফরমার ম্যাগনেটাইজিং কারেন্ট `i_0`) প্রাকৃতিক জিরোর আগেই জোর করে কেটে দিলে (`Chopped`), সঞ্চিত চৌম্বক শক্তি `[[1|2]] L i_0^2` ক্যাপাসিট্যান্সে (`[[1|2]] C v^2`) রূপান্তরিত হয়ে ভয়ঙ্কর ওভার-ভোল্টেজ তৈরি করে: **`v_chop = i_0 √([[L|C]])`**!',
          '**রেজিস্ট্যান্স সুইচিং (Resistance Switching — Critical Damping `R_crit`):** রিস্ট্রাইকিং ভোল্টেজের দোলন ও কারেন্ট চপিংয়ের ওভার-ভোল্টেজ দমন করতে ব্রেকার কন্টাক্টের প্যারালালে একটি নন-ইন্ডাক্টিভ রেজিস্টর `R` বসানো হয়। দোলন সম্পূর্ণরূপে ক্রিটিক্যালি ড্যাম্পড (Critically Damped — কোনো ওভারশুট নেই!) হয় যখন **`R_crit = [[1|2]] √([[L|C]])`**!'
        ]
      },
      {
        heading: 'Circuit Breakers (ACB/VCB/SF₆/Oil), Ratings, Isolator Switching Sequence & HRC Fuses',
        body: 'ভোল্টেজ লেভেল (`400 V` থেকে `400 kV`) ও আর্ক-কোয়েঞ্চিং মাধ্যমের (Air, Oil, Vacuum, SF₆ Gas) ওপর ভিত্তি করে সার্কিট ব্রেকার নির্বাচন করা হয়। বাংলাদেশের গ্রিডে প্রতিটি ভোল্টেজ স্তরে নির্দিষ্ট ব্রেকার স্ট্যান্ডার্ড রয়েছে।',
        bullets: [
          '**লো-ভোল্টেজ (LV `≤ 1 kV`, `400/230 V`):** বাসাবাড়ি ও শাখা সার্কিটে **MCB** (`≤ 125 A`, থার্মাল+ম্যাগনেটিক ট্রিপ), শিল্প ডিস্ট্রিবিউশনে **MCCB** (`100–1600 A`, অ্যাডজাস্টেবল ট্রিপ), এবং মেইন LT সুইচবোর্ডে **`ACB` (Air Circuit Breaker, `800–6300 A`)** ব্যবহৃত হয়।',
          '**মিডিয়াম ভোল্টেজ (MV `11 kV – 33 kV` — DESCO/DPDC/NESCO/BREB Standard: `VCB`!):** **Vacuum Circuit Breaker (VCB)**-এ `10^-7` থেকে `10^-5 Torr` উচ্চ ভ্যাকুয়াম চেম্বারে আর্ক নিভানো হয়। ভ্যাকুয়ামের ডাইইলেকট্রিক স্ট্রেন্থ বাতাসের চেয়ে **৮–১০ গুণ** বেশি, কন্টাক্ট গ্যাপ মাত্র `5–10 mm`, আগুন/বিস্ফোরণের ঝুঁকি শূন্য, প্রায় রক্ষণাবেক্ষণহীন এবং ঘন ঘন সুইচিং ও অটো-রিক্লোজিংয়ের জন্য `11–33 kV`-এ সেরা!',
          '**হাই ও এক্সট্রা-হাই ভোল্টেজ (HV/EHV `132 / 230 / 400 kV` — PGCB Standard: `SF₆ CB`!):** **Sulfur Hexafluoride (`SF₆`)** একটি ভারী, অদাহ্য, অবিষাক্ত, রাসায়নিকভাবে নিষ্ক্রিয় এবং **অত্যন্ত ইলেক্ট্রোনেগেটিভ গ্যাস (Electronegative Gas)**! এটি মুক্ত ইলেকট্রন শোষণ করে ভারী ঋণাত্মক আয়নে (`SF₆ + e⁻ → SF₆⁻`) পরিণত করায় এর ডাইইলেকট্রিক স্ট্রেন্থ বায়ুর **২.৫–৩ গুণ** এবং আর্ক নেভানোর ক্ষমতা বায়ুর **১০০ গুণ** বেশি! (সতর্কতা: `SF₆` একটি অতি শক্তিশালী গ্রিনহাউস গ্যাস, `GWP ≈ 23,500`, তাই লিকেজ মনিটরিং বাধ্যতামূলক)।',
          '**ব্রেকিং বনাম মেকিং ক্যাপাসিটি (PGCB/BUET Guaranteed Formula!):** (১) **Symmetrical Breaking Capacity:** `MVA_b = √3 V_L I_b` (এখানে `I_b` = RMS সিমেট্রিক্যাল ব্রেকিং কারেন্ট)। (২) **Making Capacity (`I_m` — Peak Value!):** ফল্টের ওপর ব্রেকার ক্লোজ করলে প্রথম অর্ধচক্রের ডিসি অফসেটসহ সর্বোচ্চ পিক কারেন্ট সহ্য ক্ষমতা: **`I_making = √2 × 1.8 × I_b = 2.55 × I_b`** (পিক অ্যাম্পিয়ার)! (৩) **Short-Time Rating:** সাধারণত `1 s` বা `3 s` সময়ের জন্য তাপীয় ও ইলেক্ট্রোডাইনামিক সহ্য ক্ষমতা।',
          '**আইসোলেটর বনাম সার্কিট ব্রেকার ও সাবস্টেশন সুইচিং সিকুয়েন্স (BCS Viva #1!):** **Isolator (Disconnector)** হলো একটি **No-Load (অফ-লোড)** মেকানিক্যাল সুইচ, যার কোনো আর্ক-কোয়েঞ্চিং ক্ষমতা নেই — এটি কেবল রক্ষণাবেক্ষণের জন্য দৃশ্যমান বিচ্ছিন্নতা (Visible Isolation) দেয়। **লাইন বন্ধ (Opening/De-energizing) ক্রম:** **`CB Open → Isolator Open → Earth Switch Close`**। **লাইন চালু (Closing/Energizing) ক্রম:** ঠিক উল্টো — **`Earth Switch Open → Isolator Close → CB Close`**! (ভুলেও লোড অবস্থায় আইসোলেটর খুলবেন না — প্রাণঘাতী ফ্ল্যাশওভার হবে!)।',
          '**HRC (High Rupturing Capacity) ফিউজ:** সিলিকা বালু-ভর্তি সিরামিক বডির ভেতর সিলভার/কপার এলিমেন্ট থাকে, যা শর্ট-সার্কিট কারেন্ট পিকে পৌঁছার আগেই কেটে দেয় (**Cut-off Effect**)। এর **Fusing Factor `= [[Minimum Fusing Current|Current Rating]] > 1`** (সাধারণত `1.1–1.45`; মনে রাখবেন ফিউজের ফিউজিং ফ্যাক্টর সর্বদা `1`-এর চেয়ে বেশি!) এবং তাপীয় শক্তি `∝ I^2 t`।'
        ]
      },
      {
        heading: 'Travelling Waves on Transmission Lines — Surge Impedance, Reflection & Transmission',
        body: 'বজ্রপাত (Lightning) বা হাই-ভোল্টেজ সুইচিংয়ের ফলে ট্রান্সমিশন লাইনে যে উচ্চ-ভোল্টেজ ইলেক্ট্রোম্যাগনেটিক সার্জ আলোর কাছাকাছি বেগে ছুটে চলে, তাকে **Travelling Wave** বলে।',
        bullets: [
          '**তরঙ্গের বেগ (`v`) ও সার্জ ইমপিড্যান্স (`Z_0`):** লসলেস লাইনের প্রতি-একক-দৈর্ঘ্য ইন্ডাক্ট্যান্স `L` ও ক্যাপাসিট্যান্স `C` হলে তরঙ্গের বেগ **`v = [[1|√(LC)]]`** (ওভারহেড লাইনে `v ≈ 3 × 10^8 m/s`, আন্ডারগ্রাউন্ড কেবলে `ε_r ≈ 3–4` হওয়ায় `v = [[3 × 10^8|√ε_r]] ≈ 1.5 × 10^8 m/s`!)। এবং সার্জ ইমপিড্যান্স **`Z_0 = √([[L|C]])`** (ওভারহেড লাইনে `Z_0 ≈ 400 Ω`, কেবলে `Z_0 ≈ 40–60 Ω`, ট্রান্সফরমার ওয়াইন্ডিংয়ে `Z_0 ≈ 1000–2000 Ω`)!',
          '**ভোল্টেজ ও কারেন্ট তরঙ্গের সম্পর্ক:** ফরোয়ার্ড ভোল্টেজ তরঙ্গ `E_i` এবং কারেন্ট তরঙ্গ `I_i`-এর অনুপাত সর্বদা `Z_0`: `I_i = [[E_i|Z_0]]`, কিন্তু প্রতিফলিত (Backward) তরঙ্গের ক্ষেত্রে চিহ্ন উল্টে যায়: `I_r = −[[E_r|Z_0]]`!',
          '**রিফ্লেকশন (`Γ`) ও ট্রান্সমিশন (`τ`) কোয়েফিশিয়েন্ট:** সার্জ ইমপিড্যান্স `Z_0`-এর লাইন যদি লোড বা অন্য লাইন `Z_L`-এ শেষ হয়, তবে ভোল্টেজ রিফ্লেকশন কোয়েফিশিয়েন্ট **`Γ_V = [[Z_L − Z_0|Z_L + Z_0]]`** এবং ট্রান্সমিশন কোয়েফিশিয়েন্ট **`τ_V = 1 + Γ_V = [[2 Z_L|Z_L + Z_0]]`**! আর কারেন্টের রিফ্লেকশন কোয়েফিশিয়েন্ট ভোল্টেজের ঠিক বিপরীত: **`Γ_I = −Γ_V = [[Z_0 − Z_L|Z_L + Z_0]]`** এবং **`τ_I = [[2 Z_0|Z_L + Z_0]]`**!',
          '**কেস ১ — ওপেন-সার্কিটেড লাইন (`Z_L = ∞` — সবচেয়ে বিপজ্জনক!):** `Γ_V = +1`, `τ_V = +2` ⇒ প্রতিফলিত ভোল্টেজ `E_r = +E_i` এবং প্রান্তে মোট ভোল্টেজ **দ্বিগুণ (`E_total = 2 E_i`)** হয়ে যায়, আর কারেন্ট শূন্য (`I_total = 0`) হয়! তাই খোলা সাবস্টেশন প্রান্তে বা ট্রান্সফরমার টার্মিনালে (`Z_T ≫ Z_0`) ভোল্টেজ প্রায় দ্বিগুণ হয়ে ইনসুলেশন ধ্বংস করতে পারে!',
          '**কেস ২ — শর্ট-সার্কিটেড লাইন (`Z_L = 0`):** `Γ_V = −1`, `τ_V = 0` ⇒ প্রান্তে মোট ভোল্টেজ **শূন্য (`E_total = 0`)**, কিন্তু `Γ_I = +1` হওয়ায় প্রান্তে কারেন্ট **দ্বিগুণ (`I_total = 2 I_i`)** হয়ে যায়!',
          '**কেস ৩ — ম্যাচড টার্মিনেশন (`Z_L = Z_0`) ও লাইন-টু-কেবল জংশন:** `Z_L = Z_0` হলে `Γ = 0` (কোনো প্রতিফলন নেই, পুরো শক্তি লোডে শোষিত হয়)। আর ওভারহেড লাইন (`Z_1 = 400 Ω`) থেকে আন্ডারগ্রাউন্ড কেবলে (`Z_2 = 50 Ω`) সার্জ ঢুকলে `τ_V = [[2 × 50|450]] = 0.222` অর্থাৎ ট্রান্সমিটেড ভোল্টেজ `78%` কমে যায় — এজন্য অনেক সাবস্টেশনের প্রবেশপথে শর্ট কেবল সেকশন ও লাইটনিং অ্যারেস্টার বসানো হয়!'
        ]
      },
      {
        heading: 'Lightning Protection, Metal-Oxide Surge Arresters (ZnO) & Insulation Coordination (BIL)',
        body: 'বজ্রপাত (Lightning — `10–200 kA` ইমপালস কারেন্ট, প্রমিত `1.2/50 µs` ভোল্টেজ ওয়েভশেপ) ওভারহেড লাইন ও সাবস্টেশন ট্রান্সফরমারের সবচেয়ে বড় প্রাকৃতিক শত্রু।',
        bullets: [
          '**ওভারহেড আর্থ ওয়্যার / শিল্ড ওয়্যার (Overhead Ground Wire):** প্রতিটি `132/230/400 kV` PGCB টাওয়ারের শীর্ষে (ফেজ কন্ডাক্টরের ওপরে `20°–30°` শিল্ডিং অ্যাঙ্গেলে) ১টি বা ২টি গ্যালভানাইজড স্টিল বা **OPGW (Optical Ground Wire)** তার টানা থাকে, যা সরাসরি বজ্রপাত (Direct Stroke) ধরে টাওয়ার ফুটিংয়ের মাধ্যমে মাটিতে নামিয়ে দেয়। (টাওয়ার ফুটিং রেজিস্ট্যান্স `< 10 Ω` রাখা হয় Back-Flashover ঠেকাতে!)।',
          '**সার্জ অ্যারেস্টার / লাইটনিং অ্যারেস্টার (Lightning Arrester — LA):** সাবস্টেশন ট্রান্সফরমারের বুশিংয়ের সবচেয়ে কাছে লাইন ও গ্রাউন্ডের মাঝে প্যারালালে বসানো একটি অ-রৈখিক (Non-Linear) সার্জ ডাইভার্টার। স্বাভাবিক `50 Hz` ভোল্টেজে এটি প্রায় অসীম রেজিস্ট্যান্স দেখিয়ে ইনসুলেটর হিসেবে থাকে; কিন্তু বজ্রপাতের হাই-ভোল্টেজ সার্জ এলেই মুহূর্তে লো-ইমপিড্যান্স পথ তৈরি করে সার্জ কারেন্ট মাটিতে নামিয়ে দেয় এবং সার্জ শেষে আবার স্বাভাবিক অবস্থায় ফিরে আসে!',
          '**আধুনিক জিঙ্ক-অক্সাইড গ্যাপলেস সার্জ অ্যারেস্টার (`ZnO` Metal-Oxide Arrester — Gold Standard!):** পুরোনো সিলিকন-কার্বাইড (`SiC`) অ্যারেস্টারে সিরিজ স্পার্ক-গ্যাপ লাগত। কিন্তু আধুনিক **ZnO (Zinc Oxide) Gapless Arrester**-এর ভোল্টেজ-কারেন্ট বৈশিষ্ট্য (`I = k V^α`, যেখানে `α = 20–50`) এতটাই খাড়া (Ultra Non-Linear) যে কোনো সিরিজ স্পার্ক গ্যাপ ছাড়াই স্বাভাবিক ভোল্টেজে মাইক্রো-অ্যাম্পিয়ার লিকেজ থাকে এবং সার্জে কিলঅ্যাম্পিয়ার ডিসচার্জ করে!',
          '**সার্জ অ্যাবজরবার বনাম সার্জ ডাইভার্টার:** Surge Diverter (LA) সার্জের **পিক ভোল্টেজ (Amplitude)** কমিয়ে মাটিতে পাঠায়; আর Surge Absorber (যেমন Ferranti Absorber বা শান্ট ক্যাপাসিটর) সার্জ তরঙ্গের **খাড়া ফ্রন্ট (`[[dV|dt]]` Steepness)** ফ্ল্যাট করে ট্রান্সফরমারের প্রথম কয়েকটি টার্নের ইন্টার-টার্ন ইনসুলেশন বাঁচায়।',
          '**বেসিক ইমপালস ইনসুলেশন লেভেল (`BIL`) ও ইনসুলেশন কো-অর্ডিনেশন:** প্রমিত **`1.2/50 µs`** (`1.2 µs` ফ্রন্ট টাইম, `50 µs` হাফ-পিক টেইল টাইম) বজ্র-ইমপালস তরঙ্গের যে সর্বোচ্চ পিক ভোল্টেজ কোনো যন্ত্রের ইনসুলেশন ফ্ল্যাশওভার ছাড়াই সহ্য করতে পারে তাকে **BIL** বলে (যেমন `132 kV` সিস্টেমের `BIL = 550–650 kVp`)।',
          '**ইনসুলেশন কো-অর্ডিনেশন স্তর (Protective Margin):** সাবস্টেশনে ইনসুলেশন লেভেল সাজানো হয় এভাবে: **`Power Transformer BIL (সর্বোচ্চ) > Switchgear / Bushing BIL > Overhead Line Insulation > Surge Arrester Discharge Voltage (সর্বনিম্ন)`** — যাতে যেকোনো সার্জে সবার আগে লাইটনিং অ্যারেস্টার অপারেট করে মূল্যবান ট্রান্সফরমারকে শতভাগ নিরাপদ রাখে!'
        ]
      },
      {
        heading: 'Distribution Systems (Radial, Ring Main, Interconnected) & DC/AC Distributor Voltage Drop',
        body: 'সাবস্টেশন (`33/11 kV` বা `11/0.4 kV`) থেকে গ্রাহকের মিটার পর্যন্ত বিদ্যুৎ পৌঁছে দেওয়ার নেটওয়ার্ককে ডিস্ট্রিবিউশন সিস্টেম বলে। এতে তিনটি অংশ থাকে: **Feeder** (কোনো ট্যাপিং নেই — কারেন্ট ক্যাপাসিটি প্রধান), **Distributor** (পথে পথে গ্রাহক ট্যাপিং আছে — **ভোল্টেজ ড্রপ `±5–6%` প্রধান ডিজাইন ক্রাইটেরিয়া!**), এবং **Service Mains**।',
        bullets: [
          '**১. রেডিয়াল সিস্টেম (Radial Distribution):** এক প্রান্ত থেকে ফিড করা হয় (গ্রামীণ BREB এলাকা)। সবচেয়ে সহজ ও সস্তা, কিন্তু ফিডারে ফল্ট হলে ডাউনস্ট্রিমের সব গ্রাহক অন্ধকার হয়ে যায় এবং দূরতম গ্রাহকে ভোল্টেজ ড্রপ সর্বোচ্চ হয়।',
          '**২. রিং-মেইন সিস্টেম (Ring Main Distribution — DESCO/DPDC Urban Standard!):** ফিডারগুলো একটি বদ্ধ লুপ বা রিং তৈরি করে যাতে প্রতিটি ডিস্ট্রিবিউশন ট্রান্সফরমার দুটি দিক থেকে সরবরাহ পায়। কোনো এক সেকশনে ফল্ট হলে কেবল সেই অংশ বিচ্ছিন্ন করে অন্য দিক থেকে নিরবচ্ছিন্ন বিদ্যুৎ দেওয়া যায় এবং ভোল্টেজ ড্রপ অনেক কমে।',
          '**৩. ইন্টারকানেক্টেড (মেশ) সিস্টেম:** একাধিক সোর্স বা গ্রিড সাবস্টেশন থেকে রিং মেইন ফিড করা হয় — সর্বোচ্চ নির্ভরযোগ্যতা ও সর্বনিম্ন ভোল্টেজ ড্রপ (যেমন ঢাকার ঘনবসতিপূর্ণ বাণিজ্যিক এলাকা)।',
          '**ডিসি ডিস্ট্রিবিউটর — এক প্রান্তে ফিড (Fed at One End):** `n` টি কনসেন্ট্রেটেড লোড থাকলে মোট ড্রপ `V_drop = ∑ I_k R_k`। যদি পুরো দৈর্ঘ্য `L`-এ প্রতি মিটারে সুষম লোড `i` (A/m) থাকে (`I_total = i L`, মোট লুপ রেজিস্ট্যান্স `R_total = r L`), তবে দূরতম প্রান্তে ভোল্টেজ ড্রপ: **`V_drop(one end) = [[1|2]] I_total R_total`**!',
          '**ডিসি ডিস্ট্রিবিউটর — উভয় প্রান্তে সমান ভোল্টেজে ফিড (`V_A = V_B`):** সমান ভোল্টেজে উভয় প্রান্তে ফিড করলে মাঝবিন্দুতে (`x = L/2`) সর্বনিম্ন বিভব (Minimum Potential Point) সৃষ্টি হয় এবং সুষম লোডের জন্য সর্বোচ্চ ভোল্টেজ ড্রপ হয়: **`V_drop(both ends) = [[1|8]] I_total R_total`** — অর্থাৎ এক প্রান্তে ফিড করার তুলনায় **৪ গুণ কম ভোল্টেজ ড্রপ** (অথবা একই ড্রপে কপারের ওজন **৪ গুণ সাশ্রয়**)!',
          '**এসি ডিস্ট্রিবিউটর বনাম ডিসি ডিস্ট্রিবিউটর:** ডিসিতে কেবল রেজিস্ট্যান্স (`I R`) যোগ হয়; কিন্তু এসি ডিস্ট্রিবিউটরে ইন্ডাক্ট্যান্স (`X`) ও লোড পাওয়ার ফ্যাক্টর (`cos φ`) থাকে, ফলে প্রতিটি সেকশনের ড্রপ হয় `ΔV ≈ I (R cos φ + X sin φ)` এবং কারেন্টগুলোকে রেফারেন্স ভোল্টেজ (সাধারণত ফার-এন্ড বা সেন্ডিং-এন্ড ভোল্টেজ) অনুযায়ী **ফেজর (Vector) যোগ** করতে হয়!'
        ]
      },
      {
        heading: 'Bangladesh Power Sector Grid Architecture & BCS Technical EEE Paper II Master Vault',
        body: 'BCS Technical EEE Written Paper II, Viva এবং PGCB/BPDB/DESCO/DPDC/BREB/NWPGCL/APSCL/EGCB AE পরীক্ষায় বাংলাদেশের প্রকৃত বিদ্যুৎ গ্রিড কাঠামো, ভোল্টেজ স্তর ও ইউটিলিটিগুলোর ভূমিকা সম্পর্কে প্রায়োগিক প্রশ্ন করা হয়।',
        bullets: [
          '**উৎপাদন স্তর (Generation — `11 kV – 25 kV`):** প্রধান সরকারি উৎপাদন সংস্থা হলো **BPDB** (একক ক্রেতা / Single Buyer ও বৃহৎ প্ল্যান্ট), **APSCL** (আশুগঞ্জ), **EGCB** (সিদ্ধিরগঞ্জ/হরিপুর), **NWPGCL** (সিরাজগঞ্জ, খুলনা, ভেড়ামারা, পায়রা ১৩২০ MW JV), **RPCL** (ময়মনসিংহ/গাজীপুর), **CPGCBL** (মাতারবাড়ী ১২০০ MW আল্ট্রা-সুপারক্রিটিক্যাল কোল), **NPCBL** (রূপপুর ২৪০০ MW নিউক্লিয়ার পাওয়ার প্ল্যান্ট), এবং IPP/রেন্টাল প্ল্যান্ট।',
          '**সঞ্চালন স্তর (Transmission — `132 / 230 / 400 kV`, একমাত্র সংস্থা `PGCB`!):** বাংলাদেশের সমগ্র জাতীয় ট্রান্সমিশন গ্রিড এবং **NLDC (National Load Dispatch Center, আফতাবনগর/রামপুরা, ঢাকা)** পরিচালনা করে **PGCB (Power Grid Bangladesh PLC)**। প্রমিত ট্রান্সমিশন ভোল্টেজ: **`400 kV`** (ব্যাকবোন: রূপপুর–বগুড়া–কালিয়াকৈর–আমিনবাজার, পায়রা–গোপালগঞ্জ–আমিনবাজার, মাতারবাড়ী–মদুনাঘাট–মেঘনাঘাট, ভেড়ামারা–বহরমপুর ভারত ইন্টারকানেকশন), **`230 kV`** (ইস্ট–ওয়েস্ট ইন্টারকানেক্টরসহ প্রধান করিডোর), এবং **`132 kV`** (জেলা গ্রিড সাবস্টেশন)।',
          '**আন্তঃসীমান্ত HVDC ও গ্রিড লিংক:** ভারত থেকে বিদ্যুৎ আমদানির জন্য **ভেড়ামারা (`1000 MW` `400 kV` Back-to-Back HVDC সাবস্টেশন — অ্যাসিনক্রোনাস লিংক!)**, ত্রিপুরা–কুমিল্লা (`160 MW` রেডিয়াল লিংক) এবং গোড্ডা–বগুড়া `400 kV` ডেডিকেটেড লাইন চালু রয়েছে।',
          '**বিতরণ স্তর (Distribution — `33 kV / 11 kV / 400 V / 230 V` — ৬টি সংস্থা):** (১) **BPDB** (চট্টগ্রাম, সিলেট, ময়মনসিংহ ও কুমিল্লা শহরাঞ্চল), (২) **BREB** (৮০টি পল্লী বিদ্যুৎ সমিতি — বৃহত্তম গ্রাহক নেটওয়ার্ক!), (৩) **DPDC** (দক্ষিণ ও মধ্য ঢাকা + নারায়ণগঞ্জ), (৪) **DESCO** (উত্তর ও পশ্চিম ঢাকা + টঙ্গী/পূর্বাচল), (৫) **WZPDCL** (খুলনা, বরিশাল ও বৃহত্তর ফরিদপুর ২১ জেলা), (৬) **NESCO** (রাজশাহী ও রংপুর বিভাগের ১৬ জেলা)।',
          '**সিস্টেম ফ্রিকোয়েন্সি, ভোল্টেজ টলারেন্স ও পাওয়ার ফ্যাক্টর স্ট্যান্ডার্ড (Bangladesh Electricity Grid Code):** নামমাত্র ফ্রিকোয়েন্সি **`50.0 Hz`** (স্বাভাবিক অপারেটিং ব্যান্ড `49.5–50.5 Hz`, আন্ডার-ফ্রিকোয়েন্সি লোড শেডিং `UFLS` শুরু হয় `< 49.0 Hz`-এ); `132/230 kV` ভোল্টেজ টলারেন্স `±10%` (`400 kV`-এ `±5%`); এবং ডিস্ট্রিবিউশন গ্রাহকের ন্যূনতম পাওয়ার ফ্যাক্টর `≥ 0.90–0.95` ল্যাগিং।',
          '**১০-বছরের BCS Technical EEE Paper II (Power Systems) মাস্টার ব্লুপ্রিন্ট:** (১) চ্যাপ্টার ১–৩: লোড/ডাইভার্সিটি ফ্যাক্টর, স্যাগ ও স্ট্রিং এফিশিয়েন্সি (`10–15` নম্বর); (২) চ্যাপ্টার ৪–৭: `ABCD` প্যারামিটার, ফেরান্টি ইফেক্ট, পার-ইউনিট রিঅ্যাক্ট্যান্স ডায়াগ্রাম, ৩-ফেজ/SLG সিকুয়েন্স নেটওয়ার্ক ফল্ট (`20–25` নম্বর); (৩) চ্যাপ্টার ৮–১০: সুইং/ইকুয়াল এরিয়া `δ_cr`, গভর্নর ড্রুপ, IDMT `PSM/TMS`, Y–Δ ডিফারেনশিয়াল CT, ৩-জোন Mho, রিস্ট্রাইকিং `RRRV/R_crit`, ট্রাভেলিং ওয়েভ ও ডিসি ডিস্ট্রিবিউটর (`20–25` নম্বর) — মোট `50–65` নম্বর সরাসরি এই বই থেকে নিশ্চিত!'
        ]
      }
    ],
    tables: [
      {
        title: 'Circuit Breakers Master Comparison — LV, MV & EHV Switchgear in Bangladesh Power Grid',
        headers: ['Circuit Breaker Type', 'Arc Quenching Medium', 'Voltage Range', 'Key Advantages', 'Limitations & Bangladesh Grid Role'],
        rows: [
          ['MCB (Miniature CB)', 'Air + Arc chute + Bimetallic/Mag', '230 / 400 V (≤ 125 A)', 'Compact, safe replacement for rewirable fuse', 'Low breaking capacity (6–10 kA); residential/branch'],
          ['MCCB (Moulded Case)', 'Air + Arc chute (Thermal/Electronic)', '400 V (100–1600 A)', 'Adjustable trip settings, up to 50–100 kA', 'Industrial sub-distribution panels & motor feeders'],
          ['ACB (Air CB)', 'Atmospheric Air + Arc Splitter Chutes', '400 V – 1 kV (800–6300 A)', 'High continuous current, draw-out maintenance', 'Bulky; main LT switchgear at 11/0.4 kV substations'],
          ['Bulk / Minimum Oil CB', 'Transformer Oil (H₂ gas bubble)', '11 kV – 132 kV (Legacy)', 'Simple design, oil acts as insulator & coolant', 'Fire/explosion hazard, carbonization; largely obsolete'],
          ['Air-Blast CB (ABCB)', 'High-pressure compressed air (20–30 bar)', '132 kV – 400 kV (Legacy)', 'Very fast clearing, no fire hazard, auto-reclose', 'Loud noise, compressor plant needed, current chopping'],
          ['Vacuum CB (VCB)', 'High Vacuum (10⁻⁷ to 10⁻⁵ Torr)', '3.3 kV – 33 kV (MV King!)', 'Zero fire risk, tiny gap, 30,000 ops, maintenance-free', 'Current chopping on small inductive I; DESCO/DPDC/BREB 11–33 kV'],
          ['SF₆ Circuit Breaker', 'SF₆ Electronegative Gas (5–7 bar)', '132 kV – 765 kV (EHV King!)', 'Dielectric 2.5–3× air, 100× arc quench, GIS compact', 'High GWP greenhouse gas; PGCB 132/230/400 kV standard'],
          ['GIS (Gas Insulated)', 'Pressurized SF₆ inside grounded metal', '132 kV – 400 kV Urban', '10% footprint of AIS, immune to dust/salt/rain', 'High cost; Dhaka urban PGCB/DPDC/DESCO substations'],
          ['Isolator (Disconnector)', 'NONE (No arc quenching device!)', '11 kV – 400 kV (Off-Load)', 'Provides visible physical air-gap for safe work', 'MUST NEVER open on load (CB Open → Isolator Open!)']
        ]
      },
      {
        title: 'Travelling Wave Terminations & Surge Protection Devices Comparison',
        headers: ['Termination / Device', 'Condition / Value', 'Voltage Reflection (Γ_V)', 'Voltage Transmission (τ_V)', 'Physical Effect / Substation Role'],
        rows: [
          ['Open-Circuited End', 'Z_L = ∞', 'Γ_V = +1', 'τ_V = +2 (Doubled!)', 'Terminal voltage = 2 E_i (Worst overvoltage!), I = 0'],
          ['Short-Circuited End', 'Z_L = 0', 'Γ_V = −1', 'τ_V = 0 (Zero!)', 'Terminal voltage = 0, Terminal current = 2 I_i (Doubled!)'],
          ['Matched Termination', 'Z_L = Z_0', 'Γ_V = 0', 'τ_V = +1', 'Zero reflection; surge energy 100% absorbed in Z_L'],
          ['Overhead Line → Cable', 'Z_1 ≈ 400 Ω, Z_2 ≈ 50 Ω', 'Γ_V ≈ −0.78', 'τ_V ≈ +0.22', 'Slashes surge voltage by ~78%; boosts cable current'],
          ['Cable → Overhead Line', 'Z_1 ≈ 50 Ω, Z_2 ≈ 400 Ω', 'Γ_V ≈ +0.78', 'τ_V ≈ +1.78', 'Amplifies surge voltage by 1.78× at transition pole!'],
          ['Line → Power Transformer', 'Z_T ≈ 1500 Ω ≫ Z_0', 'Γ_V ≈ +0.58 to +0.8', 'τ_V ≈ +1.6 to +1.8', 'Dangerous voltage buildup → LA must sit right at bushing!'],
          ['ZnO Gapless Arrester', 'I = k V^α (α = 20–50)', 'Clamps V below BIL', 'Diverts kA surge to earth', 'Modern standard LA on 11–400 kV; no spark gap needed'],
          ['Overhead Earth Wire / OPGW', 'Shielding angle 20°–30°', 'Intercepts direct stroke', 'Grounds via tower footing', 'Prevents direct lightning hits + carries optical telecom']
        ]
      },
      {
        title: 'Bangladesh Power Grid Hierarchy, Utilities, Mega Plants & BCS Paper II Trap-Buster Vault',
        headers: ['Layer / Entity / Topic', 'Voltage / Rating / Scope', 'Core Engineering Role & Exam Fact'],
        rows: [
          ['PGCB (Power Grid Bangladesh)', '400 kV / 230 kV / 132 kV', 'Sole national transmission utility & NLDC operator (50 Hz grid)'],
          ['BPDB (Bangladesh Power Dev Board)', 'Generation + 4 Urban Dist Zones', 'Single Buyer of bulk power; operates major plants & Ctg/Sylhet/Mym/Cumilla dist'],
          ['DESCO & DPDC (Dhaka Metro)', '132/33/11/0.4 kV (GIS & VCB)', 'DESCO = North/West Dhaka + Tongi; DPDC = South/Central Dhaka + Narayanganj'],
          ['BREB (Rural Electrification Board)', '33/11/0.4 kV (80 PBSs)', 'Largest rural distribution network in BD; uses auto-reclosers & radial/ring feeders'],
          ['WZPDCL & NESCO', '33/11/0.4 kV Regional Dist', 'WZPDCL = Khulna/Barishal/Faridpur (21 dist); NESCO = Rajshahi/Rangpur (16 dist)'],
          ['Rooppur Nuclear Power Plant', '2 × 1200 MW = 2400 MW (400 kV)', 'VVER-1200 reactors (NPCBL); highest single-unit inertia & 400 kV evacuation'],
          ['Payra & Matarbari Coal Plants', '1320 MW & 1200 MW (400 kV)', 'Ultra-supercritical thermal plants feeding 400 kV backbone to Dhaka'],
          ['Bheramara HVDC Substation', '1000 MW (2×500 MW) 400 kV', 'Back-to-Back HVDC asynchronous tie with India (Baharampur) — zero angle instability'],
          ['BCS Trap: Breaking vs Making', 'I_m = 2.55 × I_b(sym)', 'Breaking capacity is RMS symmetrical; Making capacity is PEAK (√2 × 1.8 = 2.55×)'],
          ['BCS Trap: Both-End DC Distributor', 'V_drop(both) = (1/4) V_drop(one)', 'Uniform load: One-end = (1/2) I R, Both-end equal V = (1/8) I R (4× drop reduction!)']
        ]
      }
    ],
    formulas: [
      {
        name: 'Restriking Voltage, Peak Value & Natural Frequency (রিস্ট্রাইকিং ভোল্টেজ)',
        eq: 'v_r(t) = V_m (1 − cos ω_n t)   |   V_r,max = 2 V_m   |   f_n = [[1|2π √(LC)]]   (ω_n = [[1|√(LC)]])'
      },
      {
        name: 'Average & Maximum Rate of Rise of Restriking Voltage (RRRV)',
        eq: 'RRRV_avg = [[2 V_m|π √(LC)]] = 4 f_n V_m   |   RRRV_max = [[V_m|√(LC)]] = ω_n V_m'
      },
      {
        name: 'Critical Damping Resistance (Resistance Switching) & Chopping Voltage',
        eq: 'R_crit = [[1|2]] √([[L|C]])   |   v_chop = i_0 √([[L|C]])'
      },
      {
        name: 'Circuit Breaker Symmetrical Breaking Capacity & Peak Making Current',
        eq: 'MVA_b = √3 V_L I_b(sym)   |   I_making(peak) = √2 × 1.8 × I_b(sym) = 2.55 I_b(sym)'
      },
      {
        name: 'HRC Fuse Fusing Factor & Thermal Melting Energy (ফিউজ ফ্যাক্টর)',
        eq: 'Fusing Factor = [[Minimum Fusing Current|Rated Current]] > 1   |   Thermal Energy ∝ I^2 t'
      },
      {
        name: 'Travelling Wave Velocity & Surge Impedance (সার্জ ইমপিড্যান্স)',
        eq: 'v = [[1|√(LC)]] = [[c|√(μ_r ε_r)]]   |   Z_0 = √([[L|C]])   (OH Line ~400 Ω, Cable ~40–60 Ω)'
      },
      {
        name: 'Voltage & Current Reflection (Γ) and Transmission (τ) Coefficients',
        eq: 'Γ_V = [[Z_L − Z_0|Z_L + Z_0]]  ,  τ_V = 1 + Γ_V = [[2 Z_L|Z_L + Z_0]]   |   Γ_I = −Γ_V  ,  τ_I = [[2 Z_0|Z_L + Z_0]]'
      },
      {
        name: 'Reflected & Transmitted Surge Voltages and Currents at a Junction',
        eq: 'E_r = Γ_V E_i  ,  E_t = τ_V E_i = E_i + E_r   |   I_i = [[E_i|Z_1]]  ,  I_r = −[[E_r|Z_1]]  ,  I_t = [[E_t|Z_2]] = I_i + I_r'
      },
      {
        name: 'DC 2-Wire Distributor Fed at One End (Concentrated & Uniform Load)',
        eq: 'V_drop(conc) = ∑ I_k R_k   |   V_drop(uniform) = [[1|2]] I_total R_total = [[1|2]] i r L^2'
      },
      {
        name: 'DC 2-Wire Distributor Fed at Both Ends — Equal Voltages (V_A = V_B)',
        eq: 'Moments: I_A = [[∑ I_k (L − x_k)|L]]   |   Uniform Load Max Drop (at mid): V_drop = [[1|8]] I_total R_total'
      }
    ],
    workedExamples: [
      {
        title: 'Circuit Breaker Restriking Voltage, Natural Frequency (f_n), RRRV & Critical Resistance (R_crit)',
        problem: 'A 50 Hz, 132 kV (line-to-line RMS) PGCB SF₆ circuit breaker clears a symmetrical 3-phase fault on a solidly grounded system (recovery voltage equals rated phase voltage). The system inductance per phase up to the breaker is L = 10 mH and the stray capacitance to ground is C = 0.01 µF. Calculate: (a) peak restriking voltage V_r,max, (b) natural oscillation frequency f_n, (c) average RRRV and maximum RRRV, and (d) critical damping resistance R_crit for resistance switching.',
        steps: 'Given Data:\nV_L(rms) = 132 kV,  L = 10 mH = 0.01 H,  C = 0.01 µF = 10^-8 F\n\nStep 1 (Peak Phase Recovery Voltage V_m & Peak Restriking Voltage V_r,max):\nV_ph(rms) = [[132|√3]] = 76.21 kV\nV_m = √2 × 76.21 = 107.78 kV\nFormula: V_r,max = 2 V_m\nV_r,max = 2 × 107.78 = ==215.56 kV==\n\nStep 2 (Time Constant √(LC) & Natural Frequency f_n):\n√(LC) = √(0.01 × 10^-8) = √(10^-10) = 10^-5 s = 10 µs\nFormula: f_n = [[1|2π √(LC)]]\nf_n = [[1|2π × 10^-5]] = 15,915.5 Hz = ==15.92 kHz==\n\nStep 3 (Average RRRV & Maximum RRRV):\nTime to reach peak restriking voltage: t_m = π √(LC) = 3.1416 × 10 µs = 31.42 µs\nFormula: RRRV_avg = [[2 V_m|π √(LC)]]\nRRRV_avg = [[215.56 kV|31.416 µs]] = ==6.86 kV/µs==\nFormula: RRRV_max = [[V_m|√(LC)]]\nRRRV_max = [[107.78 kV|10 µs]] = ==10.78 kV/µs==\n\nStep 4 (Critical Damping Resistance R_crit for Resistance Switching):\nFormula: R_crit = [[1|2]] √([[L|C]])\n√([[L|C]]) = √([[0.01|10^-8]]) = √(10^6) = 1000 Ω\nR_crit = [[1|2]] × 1000 = ==500 Ω==\n\nAnswer: V_r,max = ==215.56 kV==, f_n = ==15.92 kHz==, RRRV_avg = ==6.86 kV/µs==, RRRV_max = ==10.78 kV/µs==, R_crit = ==500 Ω==.',
        shortcut: 'সতর্কতা: প্রথম পোল-টু-ক্লিয়ার ফ্যাক্টর (`K_p = 1.5` আনগ্রাউন্ডেড বা `1.3` ইফেক্টিভলি গ্রাউন্ডেড) প্রশ্নে উল্লেখ থাকলে `V_m` কে `K_p` দিয়ে গুণ করবেন; উল্লেখ না থাকলে স্ট্যান্ডার্ড `V_m = √2 × V_L / √3` নেবেন!'
      },
      {
        title: 'Circuit Breaker Breaking Capacity, Peak Making Current & Fault Safety Check (DESCO 33 kV VCB)',
        problem: 'A 33 kV, 3-phase Vacuum Circuit Breaker (VCB) installed at a DESCO 33/11 kV substation is rated at 1500 MVA symmetrical breaking capacity. Calculate: (a) rated symmetrical breaking current I_b (RMS), (b) rated making current I_m (peak), (c) 3-second short-time current rating, and (d) verify whether this VCB can safely interrupt a symmetrical 3-phase fault current of 18 kA.',
        steps: 'Given Data:\nV_L = 33 kV,  Symmetrical Breaking Capacity MVA_b = 1500 MVA,  Actual fault current I_f = 18 kA\n\nStep 1 (Rated Symmetrical Breaking Current I_b):\nFormula: MVA_b = √3 V_L I_b  ⇒  I_b = [[MVA_b|√3 V_L]]\nI_b = [[1500 × 10^6|√3 × 33 × 10^3]] = [[1,500,000|57.1577]] = 26,243.2 A = ==26.24 kA (RMS)==\n\nStep 2 (Rated Making Current I_m — Peak Value):\nFormula: I_m = 2.55 × I_b(sym)\nI_m = 2.55 × 26.243 = ==66.92 kA (Peak)==\n\nStep 3 (3-Second Short-Time Current Rating):\nStandard short-time current rating equals the rated symmetrical breaking current:\nI_st(3s) = ==26.24 kA (RMS) for 3 seconds==\n\nStep 4 (Fault Interruption Safety Verification):\nSince actual symmetrical fault current I_f = 18 kA < I_b = 26.24 kA:\nSafety Margin = [[26.24 − 18|26.24]] × 100% = ==31.4%==\nConclusion: The 33 kV VCB is ==COMPLETELY SAFE== for this substation busbar ✓\n\nAnswer: I_b = ==26.24 kA (RMS)==, I_m = ==66.92 kA (Peak)==, I_st = ==26.24 kA (3 s)==, Status = ==SAFE (31.4% margin)==.',
        shortcut: 'চটজলদি চেক: সবসময় `I_making` (Peak) হবে `I_breaking` (RMS)-এর **`2.55` গুণ** (`√2 × 1.8 = 2.5456 ≈ 2.55`)!'
      },
      {
        title: 'Travelling Wave Reflection & Transmission at an Overhead Line–Underground Cable Junction',
        problem: 'An overhead 132 kV transmission line of surge impedance Z_1 = 400 Ω is connected to an underground XLPE cable of surge impedance Z_2 = 50 Ω entering a GIS substation. A rectangular lightning surge of E_i = 100 kV travels along the overhead line toward the junction. Calculate: (a) voltage reflection coefficient Γ_V and transmission coefficient τ_V, (b) reflected and transmitted voltages (E_r, E_t), and (c) incident, reflected, and transmitted surge currents (I_i, I_r, I_t).',
        steps: 'Given Data:\nZ_1 = 400 Ω (Overhead Line),  Z_2 = 50 Ω (Underground Cable),  E_i = 100 kV\n\nStep 1 (Voltage Reflection Γ_V & Transmission τ_V Coefficients):\nFormula: Γ_V = [[Z_2 − Z_1|Z_2 + Z_1]]\nΓ_V = [[50 − 400|50 + 400]] = [[−350|450]] = −[[7|9]] = ==−0.7778==\nFormula: τ_V = [[2 Z_2|Z_1 + Z_2]] = 1 + Γ_V\nτ_V = [[2 × 50|400 + 50]] = [[100|450]] = [[2|9]] = ==+0.2222==\n\nStep 2 (Reflected Voltage E_r & Transmitted Voltage E_t):\nE_r = Γ_V × E_i = −0.7778 × 100 = ==−77.78 kV==\nE_t = τ_V × E_i = +0.2222 × 100 = ==+22.22 kV==\n(Boundary check: E_i + E_r = 100 − 77.78 = 22.22 kV = E_t ✓)\n\nStep 3 (Incident I_i, Reflected I_r & Transmitted I_t Surge Currents):\nI_i = [[E_i|Z_1]] = [[100,000|400]] = ==250.0 A==\nI_r = −[[E_r|Z_1]] = −[[−77,778|400]] = ==+194.44 A==\nI_t = [[E_t|Z_2]] = [[22,222|50]] = ==444.44 A==\n(KCL Boundary check: I_i + I_r = 250.0 + 194.44 = 444.44 A = I_t ✓)\n\nAnswer: Γ_V = ==−0.7778==, τ_V = ==+0.2222==, E_r = ==−77.78 kV==, E_t = ==+22.22 kV==, I_i = ==250 A==, I_r = ==+194.44 A==, I_t = ==444.44 A==.',
        shortcut: 'ইঞ্জিনিয়ারিং অন্তর্দৃষ্টি: ওভারহেড লাইন (`400 Ω`) থেকে কেবলে (`50 Ω`) ঢুকলে সার্জ ভোল্টেজ `100 kV` থেকে কমে মাত্র `22.22 kV` হয় (`77.8%` হ্রাস!), কিন্তু সার্জ কারেন্ট `250 A` থেকে বেড়ে `444.44 A` হয়!'
      },
      {
        title: 'DC 2-Wire Distributor Fed at One End — Nodal Voltages & Total Power Loss (V.K. Mehta Classic)',
        problem: 'A 2-wire DC distributor AB is 300 m long and fed at end A at 240 V. The loop resistance (both go and return conductors combined) is 0.0004 Ω/m. Concentrated loads are tapped as follows: 50 A at point C (100 m from A), 80 A at point D (200 m from A), and 40 A at end B (300 m from A). Calculate: (a) currents in each section, (b) voltages at points C, D, and B, and (c) total power loss in the distributor.',
        steps: 'Given Data:\nV_A = 240 V,  L = 300 m,  Loop resistance r = 0.0004 Ω/m (go + return)\nLoads: I_C = 50 A (at 100 m),  I_D = 80 A (at 200 m),  I_B = 40 A (at 300 m)\n\nStep 1 (Section Resistances — Go & Return Combined):\nR_AC = 100 × 0.0004 = 0.04 Ω\nR_CD = 100 × 0.0004 = 0.04 Ω\nR_DB = 100 × 0.0004 = 0.04 Ω\n\nStep 2 (Section Currents Working Backwards from Far End B):\nI_DB = 40 A\nI_CD = 40 + 80 = ==120 A==\nI_AC = 120 + 50 = ==170 A==\n\nStep 3 (Section Voltage Drops & Nodal Voltages V_C, V_D, V_B):\nDrop in AC: V_AC = I_AC R_AC = 170 × 0.04 = 6.80 V  ⇒  V_C = 240 − 6.80 = ==233.20 V==\nDrop in CD: V_CD = I_CD R_CD = 120 × 0.04 = 4.80 V  ⇒  V_D = 233.20 − 4.80 = ==228.40 V==\nDrop in DB: V_DB = I_DB R_DB = 40 × 0.04 = 1.60 V   ⇒  V_B = 228.40 − 1.60 = ==226.80 V==\n(Total voltage drop from A to B = 6.80 + 4.80 + 1.60 = ==13.20 V==)\n\nStep 4 (Total Power Loss in the Distributor):\nFormula: P_loss = I_AC^2 R_AC + I_CD^2 R_CD + I_DB^2 R_DB\nP_loss = (170^2 + 120^2 + 40^2) × 0.04 = (28,900 + 14,400 + 1,600) × 0.04\nP_loss = 44,900 × 0.04 = ==1796 W== = ==1.796 kW==\n\nAnswer: V_C = ==233.2 V==, V_D = ==228.4 V==, V_B = ==226.8 V==, P_loss = ==1.796 kW==.',
        shortcut: 'ডিস্ট্রিবিউটর অঙ্কের ১ নম্বর ফাঁদ: প্রশ্নে যদি **প্রতি কন্ডাক্টরের (per conductor)** রেজিস্ট্যান্স দেওয়া থাকে, তবে ২-ওয়্যার ডিসি লুপ রেজিস্ট্যান্স (`go + return`) বের করতে অবশ্যই **`2` দিয়ে গুণ** করতে হবে!'
      },
      {
        title: 'DC 2-Wire Distributor Fed at Both Ends (Equal Voltages) — Point of Minimum Potential & Voltage',
        problem: 'A 2-wire DC distributor AB is 400 m long and fed at BOTH ends at equal voltages V_A = V_B = 250 V. The total loop resistance (go and return) is 0.0005 Ω/m. Concentrated loads are tapped at C (100 m from A) = 60 A, D (250 m from A) = 100 A, and E (300 m from A) = 40 A. Find: (a) currents supplied from ends A and B, (b) the point of minimum potential, and (c) the minimum voltage.',
        steps: 'Given Data:\nV_A = V_B = 250 V,  L = 400 m,  r = 0.0005 Ω/m (go + return)\nLoads: I_C = 60 A (x_C = 100 m),  I_D = 100 A (x_D = 250 m),  I_E = 40 A (x_E = 300 m)\n\nStep 1 (Currents Fed from Ends A and B Using Moments Formula):\nSince cross-section is uniform and V_A = V_B:\nFormula: I_A = [[∑ I_k (L − x_k)|L]]\nI_A = [[60(400 − 100) + 100(400 − 250) + 40(400 − 300)|400]]\nI_A = [[(60 × 300) + (100 × 150) + (40 × 100)|400]] = [[18,000 + 15,000 + 4,000|400]] = [[37,000|400]] = ==92.5 A==\nTotal load = 60 + 100 + 40 = 200 A\nI_B = 200 − 92.5 = ==107.5 A==\n\nStep 2 (Section Currents & Locating Point of Minimum Potential):\nI_AC = 92.5 A  (A → C)\nI_CD = 92.5 − 60 = 32.5 A  (C → D)\nI_DE = 32.5 − 100 = −67.5 A  ⇒  67.5 A flows E → D!\nI_BE = 107.5 A  (B → E)\nSince current flows INTO point D from BOTH sides (32.5 A from C and 67.5 A from E), ==Point D (250 m from A)== is the Point of Minimum Potential!\n\nStep 3 (Minimum Voltage V_D — Verified from Both Ends!):\nSection resistances: R_AC = 100 × 0.0005 = 0.05 Ω,  R_CD = 150 × 0.0005 = 0.075 Ω\nFrom end A: V_D = V_A − (I_AC R_AC + I_CD R_CD)\nV_D = 250 − (92.5 × 0.05 + 32.5 × 0.075) = 250 − (4.625 + 2.4375) = 250 − 7.0625 = ==242.94 V==\nCross-check from end B (R_BE = 0.05 Ω, R_ED = 0.025 Ω):\nV_D = 250 − (107.5 × 0.05 + 67.5 × 0.025) = 250 − (5.375 + 1.6875) = 250 − 7.0625 = ==242.94 V== ✓\n\nAnswer: I_A = ==92.5 A==, I_B = ==107.5 A==, Minimum Potential Point = ==Point D (250 m from A)==, V_min = ==242.94 V==.',
        shortcut: '১০০% নির্ভুলতার গ্যারান্টি: দুই প্রান্ত থেকে `V_min` আলাদা করে হিসাব করলে দুটো মান হুবহু সমান হতেই হবে (`242.9375 V = 242.9375 V`)!'
      }
    ],
    setterTraps: [
      'Trap 1 — Isolator vs Circuit Breaker Opening Sequence: লোড বা ফল্ট চলাকালীন কখনোই Isolator খোলা যাবে না! সঠিক ক্রম মুখস্থ রাখুন — Open: CB → Isolator → Earth Switch; Close: Earth Switch Open → Isolator Close → CB Close!',
      'Trap 2 — Breaking Current (RMS) vs Making Current (PEAK): সার্কিট ব্রেকারের Breaking Current সর্বদা RMS সিমেট্রিক্যাল মান, কিন্তু Making Current সর্বদা PEAK মান (I_m = 2.55 × I_b)! ভুল করে Making Current-এ 1.8 বা √2 শুধু একটি বসালে উত্তর ভুল হবে!',
      'Trap 3 — Open-End vs Short-End Travelling Wave Doubling: Open-circuited end (Z_L = ∞)-এ ভোল্টেজ দ্বিগুণ (2 E_i) ও কারেন্ট শূন্য (0); আর Short-circuited end (Z_L = 0)-এ ভোল্টেজ শূন্য (0) ও কারেন্ট দ্বিগুণ (2 I_i)! পরীক্ষার্থীরা প্রায়ই দুটো গুলিয়ে ফেলে!',
      'Trap 4 — R_crit = 0.5 √(L/C) vs Surge Impedance Z_0 = √(L/C): রেজিস্ট্যান্স সুইচিংয়ে ক্রিটিক্যাল ড্যাম্পিং রেজিস্টর R_crit = 0.5 √(L/C) (অর্ধেক!), যেখানে সার্জ ইমপিড্যান্স Z_0 = √(L/C)! 0.5 ফ্যাক্টরটি ভুলবেন না!',
      'Trap 5 — Per-Conductor vs Go-and-Return Resistance in DC Distributors: ২-ওয়্যার ডিসি ডিস্ট্রিবিউটরের অঙ্কে "resistance per conductor" দেওয়া থাকলে অবশ্যই ২ দিয়ে গুণ করে লুপ রেজিস্ট্যান্স নিতে হবে; কিন্তু "resistance of both wires (go and return)" বলা থাকলে আর ২ দিয়ে গুণ করা যাবে না!',
      'Trap 6 — Fusing Factor of HRC Fuse is ALWAYS Greater Than 1: Fusing Factor = (Minimum Fusing Current) / (Current Rating) > 1 (যেমন 1.1–1.45)। এটি কখনোই 1-এর কম হতে পারে না (কম হলে রেটেড কারেন্টেই ফিউজ গলে যাবে!)।'
    ],
    uncommonFramework: 'সুইচগিয়ার, সার্জ ও ডিস্ট্রিবিউশন অঙ্কের ৫-ধাপ ফ্রেমওয়ার্ক: (১) ব্রেকার রিস্ট্রাইকিং অঙ্কে প্রথমে V_ph(rms) → V_m = √2 V_ph, তারপর √(LC) (সেকেন্ডে) ও √(L/C) (ওহমে) আলাদা করে বের করে নিলেই V_r,max = 2 V_m, f_n = 1/(2π√(LC)), RRRV ও R_crit = 0.5√(L/C) মুহূর্তেই বেরিয়ে আসবে। (২) ব্রেকার রেটিং অঙ্কে MVA_b = √3 V_L I_b থেকে RMS I_b বের করে 2.55 গুণ করলেই Peak Making Current পাওয়া যায়। (৩) ট্রাভেলিং ওয়েভ অঙ্কে Γ_V = (Z_2 − Z_1)/(Z_2 + Z_1) এবং τ_V = 1 + Γ_V বের করে সবশেষে E_i + E_r = E_t এবং I_i + I_r = I_t জংশন ব্যালান্স যাচাই করুন। (৪) ডিস্ট্রিবিউটর অঙ্কে রেজিস্ট্যান্স এক-তার নাকি দুই-তার তা দেখে নিন; উভয়-প্রান্ত ফিড সমস্যায় আগে মোমেন্টস সূত্র দিয়ে I_A, I_B বের করে সেকশন কারেন্টের দিক উল্টানোর বিন্দুটিকে Minimum Potential Point ধরুন এবং উভয় প্রান্ত থেকে V_min ক্রস-চেক করুন। (৫) বাংলাদেশ গ্রিড প্রশ্নে PGCB (400/230/132 kV, SF₆), DESCO/DPDC/BREB (33/11 kV, VCB), ও ভেড়ামারা 1000 MW HVDC-এর সঠিক তথ্য উদ্ধৃত করুন।',
    mcqs: [
      {
        q: 'In an AC circuit breaker, arc extinction is primarily achieved by:',
        options: ['Increasing the fault current continuously', 'Rapidly de-ionizing the arc space at a natural current-zero crossing', 'Opening the isolator before the circuit breaker', 'Applying a DC voltage across the contacts'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'AC Arc Extinction (Current-Zero Method):\n50 Hz AC passes through zero 100 times/sec; rapidly ==de-ionizing the gap at current-zero== prevents arc re-ignition.'
      },
      {
        q: 'For a lossless inductive-capacitive circuit (L, C) clearing a zero-pf fault with peak phase recovery voltage V_m, the theoretical maximum peak restriking voltage across the circuit breaker contacts is:',
        options: ['0.5 V_m', '1.0 V_m', '1.414 V_m', '2.0 V_m'],
        ans: 3,
        examTag: 'BUET AE & BPDB AE',
        tag: 'BUET AE & BPDB AE',
        exp: 'Formula: v_r(t) = V_m (1 − cos ω_n t)\nAt ω_n t = π (cos π = −1), peak restriking voltage V_r,max = V_m (1 − (−1)) = ==2.0 V_m==.'
      },
      {
        q: 'A circuit breaker interrupts a fault in a system with L = 4 mH and C = 0.01 µF per phase. What is the critical damping resistance R_crit required across the breaker contacts to prevent restriking voltage oscillation?',
        options: ['158.1 Ω', '316.2 Ω', '632.5 Ω', '1265 Ω'],
        ans: 1,
        examTag: 'PGCB / BUET AE',
        tag: 'PGCB / BUET AE',
        exp: 'Given Data: L = 4 × 10^-3 H,  C = 10^-8 F\nFormula: R_crit = [[1|2]] √([[L|C]])\nR_crit = [[1|2]] √([[4 × 10^-3|10^-8]]) = [[1|2]] √(4 × 10^5) = [[1|2]] × 632.46 = ==316.2 Ω==.'
      },
      {
        q: 'Current chopping (premature interruption of small inductive current before natural current-zero) occurs most predominantly in:',
        options: ['Bulk oil circuit breakers', 'Air-blast and Vacuum circuit breakers', 'Rewirable copper fuses', 'Off-load isolators'],
        ans: 1,
        examTag: 'BCS Technical EEE & DESCO AE',
        tag: 'BCS Technical EEE & DESCO AE',
        exp: 'Current Chopping:\nHigh-energy de-ionizing breakers — notably ==Air-Blast CBs and Vacuum CBs== — can chop small inductive currents (i_0), generating v_chop = i_0 √([[L|C]]).'
      },
      {
        q: 'Which circuit breaker type is the universal standard for 11 kV and 33 kV medium-voltage substations (DESCO, DPDC, BREB, NESCO) in Bangladesh?',
        options: ['Air Circuit Breaker (ACB)', 'Vacuum Circuit Breaker (VCB)', 'Bulk Oil Circuit Breaker (BOCB)', 'Miniature Circuit Breaker (MCB)'],
        ans: 1,
        examTag: 'DESCO / DPDC / BREB AE',
        tag: 'DESCO / DPDC / BREB AE',
        exp: 'MV Switchgear Standard (11–33 kV):\n==Vacuum Circuit Breaker (VCB)== dominates 11–33 kV due to zero fire hazard, high dielectric strength, long contact life, and virtually maintenance-free operation.'
      },
      {
        q: 'Why is SF₆ gas superior to air for arc quenching in 132 kV / 230 kV / 400 kV PGCB EHV circuit breakers?',
        options: ['It is flammable and lighter than air', 'It is highly electronegative, capturing free electrons to form heavy negative ions with 2.5–3× the dielectric strength of air', 'It conducts electricity like copper at room temperature', 'It eliminates the need for protective relays'],
        ans: 1,
        examTag: 'PGCB / BCS Technical EEE',
        tag: 'PGCB / BCS Technical EEE',
        exp: 'SF₆ Gas Properties:\n==Electronegative gas== (SF₆ + e⁻ → SF₆⁻), non-flammable, ==2.5–3× dielectric strength== and ~100× arc-quenching capability of air.'
      },
      {
        q: 'The rated Making Current (peak) of a 3-phase circuit breaker is related to its rated Symmetrical Breaking Current I_b (RMS) by:',
        options: ['I_m = 1.414 I_b', 'I_m = 1.80 I_b', 'I_m = 2.55 I_b', 'I_m = 3.00 I_b'],
        ans: 2,
        examTag: 'BCS Technical EEE & BPDB/PGCB AE',
        tag: 'BCS Technical EEE & BPDB/PGCB AE',
        exp: 'Formula: I_making(peak) = √2 × 1.8 × I_b(sym) = 2.5456 I_b ≈ ==2.55 I_b==.'
      },
      {
        q: 'A 132 kV, 3-phase circuit breaker has a symmetrical breaking current of 25 kA. What is its symmetrical breaking capacity in MVA?',
        options: ['3300 MVA', '4667 MVA', '5716 MVA', '9900 MVA'],
        ans: 2,
        examTag: 'PGCB / NWPGCL AE',
        tag: 'PGCB / NWPGCL AE',
        exp: 'Formula: MVA_b = √3 × V_L(kV) × I_b(kA)\nMVA_b = 1.73205 × 132 × 25 = ==5715.8 MVA ≈ 5716 MVA==.'
      },
      {
        q: 'What is the CORRECT safety sequence when de-energizing (opening) a transmission line bay for maintenance?',
        options: ['Isolator Open → CB Open → Earth Switch Close', 'CB Open → Isolator Open → Earth Switch Close', 'Earth Switch Close → CB Open → Isolator Open', 'Isolator Open → Earth Switch Close → CB Open'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB / DPDC AE',
        tag: 'BCS Technical EEE & PGCB / DPDC AE',
        exp: 'Mandatory Substation Switching Sequence:\nOpening: ==CB Open → Isolator Open → Earth Switch Close==.\n(Isolator has NO arc-quenching capability and must only open under zero current!)'
      },
      {
        q: 'The Fusing Factor of an HRC fuse is defined as (Minimum Fusing Current) / (Current Rating). Its value is always:',
        options: ['Less than 1', 'Equal to 0', 'Greater than 1 (typically 1.1 to 1.45)', 'Equal to infinity'],
        ans: 2,
        examTag: 'BREB / WZPDCL / NESCO AE',
        tag: 'BREB / WZPDCL / NESCO AE',
        exp: 'Fusing Factor:\nFF = [[Minimum Fusing Current|Rated Current]] is always ==> 1== (for HRC fuses, ~1.1–1.45) so the fuse carries rated current indefinitely without melting.'
      },
      {
        q: 'A travelling voltage wave of 50 kV hits the OPEN-CIRCUITED far end of a lossless transmission line. What is the resulting total voltage at the open end?',
        options: ['0 kV', '25 kV', '50 kV', '100 kV'],
        ans: 3,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Open-Circuited End (Z_L = ∞):\nΓ_V = +1, τ_V = 2 ⇒ Total voltage = 2 E_i = 2 × 50 = ==100 kV== (Voltage doubles, current becomes zero!).'
      },
      {
        q: 'A travelling current wave of 200 A reaches the SHORT-CIRCUITED end of a transmission line. The total voltage and total current at the short-circuited end are respectively:',
        options: ['Double voltage, zero current', 'Zero voltage, 400 A current', 'Zero voltage, zero current', 'Half voltage, 200 A current'],
        ans: 1,
        examTag: 'BUET AE & BPDB AE',
        tag: 'BUET AE & BPDB AE',
        exp: 'Short-Circuited End (Z_L = 0):\nΓ_V = −1 ⇒ E_total = ==0 V==.\nΓ_I = −Γ_V = +1 ⇒ I_total = 2 I_i = 2 × 200 = ==400 A==.'
      },
      {
        q: 'An overhead line (Z_1 = 400 Ω) feeds a cable (Z_2 = 100 Ω). For a 100 kV incident surge arriving from the overhead line, the transmitted voltage entering the cable is:',
        options: ['20 kV', '40 kV', '60 kV', '80 kV'],
        ans: 1,
        examTag: 'PGCB / BUET AE',
        tag: 'PGCB / BUET AE',
        exp: 'Formula: E_t = E_i × [[2 Z_2|Z_1 + Z_2]]\nE_t = 100 × [[2 × 100|400 + 100]] = 100 × [[200|500]] = ==40 kV==.'
      },
      {
        q: 'What is the typical surge impedance Z_0 of an overhead transmission line compared to an underground power cable?',
        options: ['Overhead ~40 Ω; Cable ~400 Ω', 'Overhead ~400 Ω; Cable ~40–60 Ω', 'Both are equal to 50 Ω', 'Overhead ~10 Ω; Cable ~1000 Ω'],
        ans: 1,
        examTag: 'BCS Technical EEE & DESCO/DPDC AE',
        tag: 'BCS Technical EEE & DESCO/DPDC AE',
        exp: 'Surge Impedance Z_0 = √([[L|C]]):\nOverhead line (large L, small C) ≈ ==400 Ω==; Underground cable (small L, large C) ≈ ==40–60 Ω==.'
      },
      {
        q: 'Why do modern Zinc Oxide (ZnO) Metal-Oxide Surge Arresters NOT require series spark gaps?',
        options: ['Because ZnO is a perfect linear resistor', 'Because ZnO exhibits an extremely steep non-linear V–I characteristic (I = k V^α, α = 20–50) with negligible leakage at normal voltage', 'Because they only protect DC circuits', 'Because they are installed in series with the feeder'],
        ans: 1,
        examTag: 'PGCB / EGCB / APSCL AE',
        tag: 'PGCB / EGCB / APSCL AE',
        exp: 'ZnO Gapless Arrester:\nUltra-steep non-linear V–I curve (α = 20–50) conducts only microamperes at normal grid voltage and ==kiloamperes immediately above protective voltage== without spark gaps.'
      },
      {
        q: 'What is the standard lightning impulse waveform used to define the Basic Impulse Insulation Level (BIL) of power equipment?',
        options: ['1.2 / 50 µs', '50 / 60 Hz', '10 / 1000 ms', '250 / 2500 µs'],
        ans: 0,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Standard IEC/IEEE Lightning Impulse Wave:\n==1.2 / 50 µs== (1.2 µs front time to peak, 50 µs tail time to 50% peak). Note: 250/2500 µs is the Switching Impulse wave!'
      },
      {
        q: 'The main engineering design criterion for sizing a Feeder vs. a Distributor in a power distribution system is respectively:',
        options: ['Voltage drop; Current carrying capacity', 'Current carrying capacity; Voltage drop', 'Corona loss; Skin effect', 'Power factor; Short-circuit ratio'],
        ans: 1,
        examTag: 'BREB / DESCO / DPDC AE',
        tag: 'BREB / DESCO / DPDC AE',
        exp: 'Distribution Design Rule:\n• Feeder (no consumer tappings) → sized by ==Current Carrying Capacity (Thermal Limit)==.\n• Distributor (tappings along length) → sized by ==Permissible Voltage Drop (±5–6%)==.'
      },
      {
        q: 'A uniformly loaded DC distributor of total load current I and total loop resistance R has maximum voltage drop V_1 when fed at one end, and V_2 when fed at both ends at equal voltages. The ratio V_1 / V_2 is:',
        options: ['1', '2', '4', '8'],
        ans: 2,
        examTag: 'BCS Technical EEE & BUET AE',
        tag: 'BCS Technical EEE & BUET AE',
        exp: 'One end: V_1 = [[1|2]] I R.\nBoth ends (equal V): V_2 = [[1|8]] I R.\nRatio: [[V_1|V_2]] = [[1/2|1/8]] = ==4== (Feeding both ends cuts max voltage drop by 4 times!).'
      },
      {
        q: 'Which organization is the sole owner and operator of the 400 kV, 230 kV, and 132 kV national transmission grid and NLDC in Bangladesh?',
        options: ['BPDB', 'PGCB (Power Grid Bangladesh PLC)', 'BREB', 'DESCO'],
        ans: 1,
        examTag: 'PGCB / BCS Technical EEE',
        tag: 'PGCB / BCS Technical EEE',
        exp: 'Bangladesh Grid Architecture:\n==PGCB (Power Grid Bangladesh PLC)== operates the entire 400/230/132 kV national transmission network and the National Load Dispatch Center (NLDC).'
      },
      {
        q: 'Why is the 1000 MW Bheramara cross-border power interconnection between Bangladesh and India built as a Back-to-Back HVDC substation rather than a direct AC tie line?',
        options: ['HVDC transformers are cheaper than AC lines', 'It allows asynchronous power transfer between two independent 50 Hz grids without propagating faults or angle/frequency instability', 'India operates at 60 Hz while Bangladesh operates at 50 Hz', 'HVDC eliminates the need for circuit breakers'],
        ans: 1,
        examTag: 'PGCB / BPDB / BCS Technical EEE',
        tag: 'PGCB / BPDB / BCS Technical EEE',
        exp: 'Bheramara Back-to-Back HVDC:\nBoth grids are 50 Hz, but asynchronous HVDC decoupling enables ==precise MW flow control without transferring grid disturbances, faults, or angle instability== between national grids.'
      }
    ],
    written: [
      {
        q: 'Define Restriking Voltage, Recovery Voltage, and RRRV in an AC circuit breaker. Explain the principle of Resistance Switching and derive or state the condition for critical damping R_crit = 0.5 √(L/C). For a 132 kV circuit breaker with L = 8 mH and C = 0.02 µF per phase, calculate f_n and R_crit.',
        marks: 10,
        framework: '1. Define Restriking Voltage v_r(t) = V_m(1 − cos ω_n t), Recovery Voltage & RRRV → 2. Explain parallel damping resistor R across CB contacts (RLC circuit damping factor) to yield R_crit = 0.5 √(L/C) → 3. Calculate √(LC), f_n, and R_crit for L = 8 mH, C = 0.02 µF.',
        modelAnswer: 'Step 1 (Key Definitions):\n• Restriking Voltage (TRV): The high-frequency transient voltage appearing across breaker contacts immediately after current-zero arc extinction: v_r(t) = ==V_m (1 − cos ω_n t)==, peaking at ==2 V_m== with natural frequency f_n = ==[[1|2π √(LC)]]==.\n• Recovery Voltage: The normal 50 Hz power-frequency RMS voltage maintained across the open contacts after high-frequency transients die out.\n• RRRV (Rate of Rise of Restriking Voltage): The speed at which restriking voltage builds up (Average: ==[[2 V_m|π √(LC)]]==; Max: ==[[V_m|√(LC)]]== in kV/µs). If RRRV exceeds dielectric recovery rate, the arc re-strikes.\n\nStep 2 (Resistance Switching & Critical Damping Condition):\nConnecting a non-inductive resistor R in parallel with the circuit breaker contacts forms a damped parallel RLC circuit whose characteristic equation is:\ns^2 + [[1|R C]] s + [[1|L C]] = 0.\nThe roots are real and equal (Critically Damped — ZERO overshoot!) when the discriminant is zero:\n([[1|R C]])^2 − [[4|L C]] = 0  ⇒  [[1|R^2 C^2]] = [[4|L C]]  ⇒  R^2 = [[L|4 C]]\n∴ ==R_crit = [[1|2]] √([[L|C]])==\n(Any R ≤ R_crit prevents high-frequency oscillations and limits current-chopping overvoltages!)\n\nStep 3 (Numerical Calculation for L = 8 mH, C = 0.02 µF):\nGiven Data: L = 8 × 10^-3 H,  C = 0.02 × 10^-6 F = 2 × 10^-8 F\n√(LC) = √(8 × 10^-3 × 2 × 10^-8) = √(16 × 10^-11) = √(1.6 × 10^-10) = 1.2649 × 10^-5 s\nf_n = [[1|2π √(LC)]] = [[1|2π × 1.2649 × 10^-5]] = 12,582 Hz = ==12.58 kHz==\n√([[L|C]]) = √([[8 × 10^-3|2 × 10^-8]]) = √(4 × 10^5) = 632.46 Ω\nR_crit = [[1|2]] × 632.46 = ==316.23 Ω==\n\nAnswer: f_n = ==12.58 kHz==, R_crit = ==316.23 Ω==.'
      },
      {
        q: 'Compare Vacuum Circuit Breakers (VCB) and SF₆ Circuit Breakers across 5 engineering criteria, explaining why VCB dominates 11–33 kV distribution while SF₆ dominates 132–400 kV transmission in Bangladesh. Also state the exact substation switching sequence for isolating and re-energizing a bay.',
        marks: 8,
        framework: '1. 5-point engineering comparison of VCB vs SF₆ CB (medium, dielectric strength, voltage range, maintenance, environmental/chopping traits) → 2. Justify MV (DESCO/DPDC/BREB) vs EHV (PGCB) domain split → 3. State mandatory opening and closing sequences for CB, Isolator & Earth Switch.',
        modelAnswer: 'Step 1 (5-Point Comparison — VCB vs SF₆ Circuit Breaker):\n1) Arc-Quenching Medium: VCB uses ultra-high vacuum (10^-7 to 10^-5 Torr); SF₆ CB uses pressurized electronegative SF₆ gas (5–7 bar).\n2) Dielectric Recovery: VCB achieves ultra-fast recovery across a tiny 5–10 mm gap (best up to 33 kV); SF₆ gas scales linearly with pressure/gap to withstand 132–765 kV EHV stresses.\n3) Voltage Domain in Bangladesh: VCB is the universal standard for ==11–33 kV (DESCO, DPDC, BREB, NESCO, WZPDCL)==; SF₆ CB (AIS & GIS) is the universal standard for ==132/230/400 kV (PGCB Grid)==.\n4) Maintenance & Life: VCB bottles are sealed for life (up to 30,000 mechanical ops, zero gas handling); SF₆ requires gas density/pressure monitoring and recovery due to high global warming potential (GWP ≈ 23,500).\n5) Limitations: VCB faces breakdown saturation and X-ray emission above ~36–72 kV plus current chopping on small loads; SF₆ CB is costlier at 11–33 kV but unmatched at EHV breaking currents (40–63 kA).\n\nStep 2 (Mandatory Substation Switching Sequences):\nAn Isolator is an OFF-LOAD mechanical disconnect with NO arc-quenching capability.\n• De-energizing (Opening for Maintenance): ==1. Open Circuit Breaker → 2. Open Isolator → 3. Close Earth Switch==.\n• Re-energizing (Closing into Service): ==1. Open Earth Switch → 2. Close Isolator → 3. Close Circuit Breaker==.'
      },
      {
        q: 'Derive/state the voltage reflection (Γ_V) and transmission (τ_V) coefficients at the junction of two lines of surge impedances Z_1 and Z_2, and evaluate the open-circuited and short-circuited boundary cases. A 120 kV surge travelling on an overhead line (Z_1 = 500 Ω) enters an underground cable (Z_2 = 100 Ω). Calculate E_r, E_t, I_i, I_r, and I_t, and explain how a ZnO surge arrester protects a substation transformer.',
        marks: 10,
        framework: '1. Boundary equations E_i + E_r = E_t and I_i + I_r = I_t → 2. Derive Γ_V = (Z_2 − Z_1)/(Z_2 + Z_1) and τ_V = 2 Z_2/(Z_1 + Z_2) → 3. Evaluate Z_2 = ∞ (2 E_i) and Z_2 = 0 (0 V, 2 I_i) → 4. Solve 120 kV line-to-cable numerical → 5. Explain ZnO arrester & BIL coordination.',
        modelAnswer: 'Step 1 (Derivation of Γ_V and τ_V at Junction Z_1 → Z_2):\nAt the junction, voltage continuity and KCL require:\nE_t = E_i + E_r   and   I_t = I_i + I_r\nUsing I_i = [[E_i|Z_1]], I_r = −[[E_r|Z_1]], and I_t = [[E_t|Z_2]]:\n[[E_i + E_r|Z_2]] = [[E_i − E_r|Z_1]]  ⇒  Z_1(E_i + E_r) = Z_2(E_i − E_r)\nSolving for E_r: E_r (Z_1 + Z_2) = E_i (Z_2 − Z_1)\n∴ ==Γ_V = [[E_r|E_i]] = [[Z_2 − Z_1|Z_2 + Z_1]]==   and   ==τ_V = [[E_t|E_i]] = 1 + Γ_V = [[2 Z_2|Z_1 + Z_2]]==.\n• Open End (Z_2 = ∞): Γ_V = +1, τ_V = +2 ⇒ ==E_t = 2 E_i==, I_t = 0.\n• Short End (Z_2 = 0): Γ_V = −1, τ_V = 0 ⇒ ==E_t = 0==, ==I_t = 2 I_i==.\n\nStep 2 (Numerical Solution: Z_1 = 500 Ω, Z_2 = 100 Ω, E_i = 120 kV):\nΓ_V = [[100 − 500|100 + 500]] = [[−400|600]] = −[[2|3]] = ==−0.6667==\nτ_V = [[2 × 100|500 + 100]] = [[200|600]] = +[[1|3]] = ==+0.3333==\nE_r = −0.6667 × 120 = ==−80.0 kV==\nE_t = +0.3333 × 120 = ==+40.0 kV==  (Check: 120 − 80 = 40 kV ✓)\nI_i = [[120,000|500]] = ==240 A==\nI_r = −[[−80,000|500]] = ==+160 A==\nI_t = [[40,000|100]] = ==400 A==  (Check: 240 + 160 = 400 A ✓)\n\nStep 3 (ZnO Surge Arrester & BIL Protection):\nMounted directly beside the transformer bushings, the gapless ==ZnO Metal-Oxide Arrester== (I = k V^α, α = 20–50) stays insulating at normal 50 Hz voltage but instantly clamps any lightning/switching surge below the transformer\'s ==BIL (1.2/50 µs)== by diverting kiloampere surge currents safely to ground.'
      },
      {
        q: 'Prove that for a uniformly loaded 2-wire DC distributor of length L, total load current I, and total loop resistance R, feeding from BOTH ends at equal voltages reduces the maximum voltage drop to one-fourth (1/4) of the value when fed from ONE end. Also outline the voltage hierarchy and key utilities of the Bangladesh Power Grid.',
        marks: 10,
        framework: '1. Integrate dV = i(L − x) r dx from 0 to L for one-end feed to prove V_1 = ½ I R → 2. Use symmetry (min potential at L/2, each end supplies I/2 over L/2) to prove V_2 = ⅛ I R and V_1/V_2 = 4 → 3. Summarize Bangladesh Grid hierarchy (Generation, PGCB Transmission, 6 Distribution Utilities).',
        modelAnswer: 'Step 1 (Uniformly Loaded DC Distributor Fed at One End):\nLet length = L, uniform load density = i (A/m) so total current I = i L, and loop resistance per meter = r (Ω/m) so total resistance R = r L.\nAt distance x from the feeding end A, the current flowing in an infinitesimal element dx is I(x) = i(L − x).\nVoltage drop across dx: dV = I(x) r dx = i r (L − x) dx.\nTotal voltage drop to far end B:\nV_1 = ∫_(0)^(L) i r (L − x) dx = i r [L x − [[x^2|2]]]_(0)^(L) = [[1|2]] i r L^2 = ==[[1|2]] I R==.\n\nStep 2 (Fed at Both Ends at Equal Voltages V_A = V_B):\nBy symmetry, each feeding end supplies exactly half the total load ([[I|2]]) up to the midpoint (x = [[L|2]]), which is the point of minimum potential (where current becomes zero!).\nThus each half acts as an independent one-end-fed distributor of length [[L|2]], current [[I|2]], and resistance [[R|2]]:\nV_2 = [[1|2]] ([[I|2]]) ([[R|2]]) = ==[[1|8]] I R==.\nComparing both cases:\n[[V_2|V_1]] = [[(1/8) I R|(1/2) I R]] = ==[[1|4]]==  (Maximum voltage drop is reduced to ==one-fourth== — Proved!).\n\nStep 3 (Bangladesh Power Grid Voltage Hierarchy & Utilities):\n• Generation (11–25 kV): BPDB, APSCL, EGCB, NWPGCL, RPCL, CPGCBL (Matarbari), NPCBL (Rooppur 2400 MW), IPPs.\n• Transmission (==400 kV / 230 kV / 132 kV==, 50 Hz): Exclusively operated by ==PGCB (Power Grid Bangladesh PLC)== & NLDC, including the ==1000 MW Bheramara HVDC== link.\n• Distribution (==33 kV / 11 kV / 400 V / 230 V==): 6 utilities — ==BPDB, BREB (80 PBSs), DPDC, DESCO, WZPDCL, and NESCO==.'
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
