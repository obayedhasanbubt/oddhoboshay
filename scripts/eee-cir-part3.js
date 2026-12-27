// ⚡ Electrical Circuits (DC & AC) — Part 3: Chapters 8 to 10 (Book 1 of 6)
// BCS Technical EEE 200 Written + BUET / PGCB / BPDB / DESCO / DPDC / BREB / Petrobangla AE
// Reference: B.L. Theraja (Vol I), Alexander & Sadiku, Boylestad, Chakrabarti & 10-Year Power Sector Question Vault

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Series & Parallel Resonance, Quality Factor (Q), Bandwidth & Passive RC/RL Filters
  // =========================================================================
  {
    id: 'eee-cir-ch8-resonance-filters',
    title: 'Chapter 8: Series & Parallel Resonance, Quality Factor (Q), Bandwidth & Passive RC/RL Filters',
    textbook: 'B.L. Theraja (Vol I, Ch. 13: Resonance in AC Circuits) • Alexander & Sadiku (Ch. 14: Frequency Response) • Boylestad (Ch. 20–21) • BCS Technical EEE & BUET/PGCB/BPDB/DESCO AE Vault',
    basicsBn: 'এসি সার্কিটে যখন ইন্ডাক্টিভ রিঅ্যাক্ট্যান্স (X_L) এবং ক্যাপাসিটিভ রিঅ্যাক্ট্যান্স (X_C) পরস্পরের সমান ও বিপরীতমুখী হয়ে একে অপরকে সম্পূর্ণ বাতিল করে দেয়, তখন সার্কিটে রেজোন্যান্স (Resonance বা অনুনাদ) ঘটে এবং পুরো সার্কিট বিশুদ্ধ রোধক (Purely Resistive, Unity Power Factor) হিসেবে আচরণ করে। সিরিজ RLC রেজোন্যান্সে ইম্পিড্যান্স সর্বনিম্ন (Z_min = R) ও কারেন্ট সর্বোচ্চ (I_max = V/R) হয় এবং ইন্ডাক্টর ও ক্যাপাসিটরের আড়াআড়ি ভোল্টেজ Q-গুণ বিবর্ধিত হয়ে ইনসুলেশন ব্রেকডাউনের মারাত্মক ঝুঁকি তৈরি করতে পারে। অন্যদিকে প্যারালাল ট্যাঙ্ক রেজোন্যান্সে ডায়নামিক ইম্পিড্যান্স সর্বোচ্চ (Z_d = L/CR) ও লাইন কারেন্ট সর্বনিম্ন হয় বলে একে রিজেক্টর সার্কিট বলা হয়। BCS Technical EEE Written এবং BUET/PGCB/BPDB/DESCO/DPDC Assistant Engineer নিয়োগ পরীক্ষায় রেজোন্যান্স ফ্রিকোয়েন্সি (f₀), কোয়ালিটি ফ্যাক্টর (Q), হাফ-পাওয়ার (−3 dB) ব্যান্ডউইথ (BW), প্যারালাল ডায়নামিক ইম্পিড্যান্স এবং প্যাসিভ RC/RL ফিল্টারের কাট-অফ ফ্রিকোয়েন্সি (f_c) থেকে প্রতি বছরই নিশ্চিত অঙ্ক ও ডেরিভেশন আসে।',
    sections: [
      {
        heading: 'Series RLC Resonance — Condition, Frequency (f₀), Impedance & Acceptor Behavior',
        body: 'একটি সিরিজ RLC সার্কিটে মোট ইম্পিড্যান্স হলো `Z = R + j(X_L − X_C)` যেখানে `X_L = 2πfL` এবং `X_C = [[1|2πfC]]`। সাপ্লাই ফ্রিকোয়েন্সি পরিবর্তনের সাথে সাথে `X_L` সমানুপাতিকভাবে বাড়ে এবং `X_C` ব্যস্তানুপাতিকভাবে কমে; যে নির্দিষ্ট ফ্রিকোয়েন্সিতে `X_L = X_C` হয় তাকে সিরিজ রেজোন্যান্ট ফ্রিকোয়েন্সি `f_0` বলে।',
        diagram: 'fig-rlc-resonance',
        diagramCaption: 'Fig 8.1: Series RLC Resonance Curve showing Peak Current I_max = V/R at f₀, Half-Power (−3 dB) Points at 0.707 I_max, and Bandwidth BW = f₂ − f₁ = f₀/Q.',
        bullets: [
          '**রেজোন্যান্সের শর্ত ও ফ্রিকোয়েন্সি (Resonant Frequency `f_0`):** সিরিজ রেজোন্যান্সে নেট রিঅ্যাক্ট্যান্স শূন্য হয়, অর্থাৎ `X_L = X_C` ⇒ `ω_0 L = [[1|ω_0 C]]` ⇒ `ω_0 = [[1|√(LC)]]` rad/s এবং `f_0 = [[1|2π√(LC)]]` Hz। লক্ষণীয়: সিরিজ রেজোন্যান্ট ফ্রিকোয়েন্সি `f_0` রেজিস্ট্যান্স `R`-এর ওপর মোটেই নির্ভর করে না!',
          '**সর্বনিম্ন ইম্পিড্যান্স ও সর্বোচ্চ কারেন্ট:** যেহেতু `X_L − X_C = 0`, তাই রেজোন্যান্সে ইম্পিড্যান্স সর্বনিম্ন হয়ে কেবল রেজিস্ট্যান্সের সমান হয় (`Z_min = R`)। ফলে কারেন্ট সর্বোচ্চ মান ধারণ করে: `I_max = [[V|R]]` এবং সাপ্লাই ভোল্টেজ ও কারেন্ট একই ফেজে (`φ = 0°`, `cos φ = 1` Unity PF) থাকে।',
          '**অ্যাকসেপ্টর সার্কিট (Acceptor Circuit):** সিরিজ RLC সার্কিট কেবল রেজোন্যান্ট ফ্রিকোয়েন্সি `f_0` (এবং এর আশেপাশের সরু ব্যান্ড)-এর সিগন্যালকে সর্বোচ্চ কারেন্ট প্রবাহিত হতে দেয় এবং অন্য ফ্রিকোয়েন্সির সিগন্যালকে উচ্চ ইম্পিড্যান্স দিয়ে বাধা দেয়। তাই রেডিও টিউনিং ও ব্যান্ড-পাস সিলেকশনে একে **Acceptor Circuit** বলে।',
          '**ফ্রিকোয়েন্সি বনাম ফেজ অ্যাঙ্গেল আচরণ (Exam Favorite!):** `f < f_0` হলে `X_C > X_L` হয়, ফলে সার্কিট **Capacitive (Leading PF)** আচরণ করে (`φ` নেগেটিভ)। আর `f > f_0` হলে `X_L > X_C` হয়, ফলে সার্কিট **Inductive (Lagging PF)** আচরণ করে (`φ` পজিটিভ)। কেবল `f = f_0`-এ `cos φ = 1`।',
          '**সাপ্লাই ভোল্টেজের বণ্টন (`V_R, V_L, V_C`):** রেজোন্যান্সে `V_L` (`+90°` লিডিং) এবং `V_C` (`−90°` ল্যাগিং) মানের দিক থেকে সমান কিন্তু `180°` বিপরীতমুখী হওয়ায় পরস্পরকে বাতিল করে (`V_L + V_C = 0` ফেজর যোগফল)। ফলে পুরো সাপ্লাই ভোল্টেজ রেজিস্টরের আড়াআড়ি পড়ে: `V_R = I_max R = V`।',
          '**সর্বোচ্চ সক্রিয় ক্ষমতা (Active Power):** রেজোন্যান্সে সার্কিট সর্বোচ্চ সক্রিয় ক্ষমতা গ্রহণ করে: `P_max = I_max^2 R = [[V^2|R]]` এবং নেট রিঅ্যাক্টিভ পাওয়ার `Q_net = Q_L − Q_C = 0 VAR` (অর্থাৎ ইন্ডাক্টর ও ক্যাপাসিটর পরস্পরের মধ্যে শক্তি আদান-প্রদান করে, সোর্স থেকে কোনো রিঅ্যাক্টিভ পাওয়ার টানে না)।'
        ]
      },
      {
        heading: 'Quality Factor (Q), Voltage Magnification & Insulation Breakdown Danger',
        body: 'কোয়ালিটি ফ্যাক্টর `Q` হলো একটি রেজোন্যান্ট সার্কিটের তীক্ষ্ণতা (Sharpness), সিলেক্টিভিটি এবং শক্তি সংরক্ষণ দক্ষতার মাত্রাহীন (Dimensionless) পরিমাপ। এটি রেজোন্যান্সে ভোল্টেজ বিবর্ধন (Voltage Magnification) সরাসরি নির্ধারণ করে।',
        bullets: [
          '**মৌলিক শক্তি-ভিত্তিক সংজ্ঞা (Sadiku / Theraja):** `Q = 2π × [[Maximum Energy Stored per Cycle|Energy Dissipated per Cycle]] = [[ω_0 L|R]] = [[1|ω_0 CR]]`। যেহেতু `ω_0 = [[1|√(LC)]]`, তাই `L`, `C`, `R`-এর সরাসরি সূত্র হলো `Q = [[1|R]] √([[L|C]])`।',
          '**ভোল্টেজ ম্যাগনিফিকেশন (Voltage Magnification):** রেজোন্যান্সে ইন্ডাক্টর ও ক্যাপাসিটরের আড়াআড়ি ভোল্টেজ হলো `V_L = I_max X_L = ([[V|R]]) ω_0 L = Q × V` এবং `V_C = I_max X_C = ([[V|R]]) [[1|ω_0 C]] = Q × V`। অর্থাৎ `Q = [[V_L|V]] = [[V_C|V]]`! যদি `V = 200 V` এবং `Q = 20` হয়, তবে `V_L = V_C = 4000 V` হবে!',
          '**পাওয়ার সিস্টেমে সিরিজ রেজোন্যান্সের বিপদ (PGCB/BPDB Viva & Written):** ট্রান্সমিশন লাইন বা ট্রান্সফরমার ওয়াইন্ডিংয়ে দুর্ঘটনাবশত (যেমন ফেরো-রেজোন্যান্স বা ওপেন কন্ডাক্টর ফল্ট) সিরিজ রেজোন্যান্স সৃষ্টি হলে `V_L` ও `V_C` স্বাভাবিক ভোল্টেজের কয়েক গুণ বেড়ে গিয়ে ক্যাবল, বুশিং ও ট্রান্সফরমারের **Insulation Breakdown** ঘটাতে পারে। তাই পাওয়ার নেটওয়ার্কে সিরিজ রেজোন্যান্স অত্যন্ত অনাকাঙ্ক্ষিত।',
          '**রেজিস্ট্যান্স `R`-এর প্রভাব:** `Q ∝ [[1|R]]`। সার্কিটের রেজিস্ট্যান্স `R` যত কম হবে, `Q` তত বেশি হবে, রেজোন্যান্স কার্ভ তত খাড়া ও সূঁচালো (Sharp) হবে এবং সিলেক্টিভিটি তত উন্নত হবে। আর `R` বাড়ালে রেজোন্যান্স কার্ভ চ্যাপ্টা (Flat) হয়ে যায়।',
          '**কয়েলের নিজস্ব ভোল্টেজ ট্র্যাপ (Practical Coil Trap):** বাস্তব ইন্ডাক্টর কয়েলে অভ্যন্তরীণ রেজিস্ট্যান্স `R` ও ইন্ডাক্ট্যান্স `L` একসাথে থাকে। তাই কয়েলের দুই প্রান্তের ভোল্টেজ কেবল `I X_L` নয়, বরং `V_coil = I √(R^2 + X_L^2) = V √(1 + Q^2)`। কেবল `Q ≥ 10` হলেই `V_coil ≈ Q V` ধরা যায়!',
          '**ড্যাম্পিং রেশিওর সাথে সম্পর্ক:** কন্ট্রোল সিস্টেম ও দ্বিতীয় ক্রমের (2nd-order) সার্কিটে ড্যাম্পিং রেশিও `ζ` এবং কোয়ালিটি ফ্যাক্টরের সম্পর্ক হলো `Q = [[1|2ζ]]` (অর্থাৎ `ζ = [[1|2Q]]`) — উচ্চ `Q` মানেই কম ড্যাম্পিং (`ζ ≪ 1`)।'
        ]
      },
      {
        heading: 'Selectivity, Half-Power (−3 dB) Frequencies (f₁, f₂) & Bandwidth (BW)',
        body: 'একটি টিউনড সার্কিট কাঙ্ক্ষিত ফ্রিকোয়েন্সি ব্যান্ডকে কতটা নিখুঁতভাবে বেছে নিতে পারে এবং পার্শ্ববর্তী অবাঞ্ছিত স্টেশন বা নয়েজকে বাদ দিতে পারে তাকে সিলেক্টিভিটি (Selectivity) বলে, যা ব্যান্ডউইথ (Bandwidth)-এর ব্যস্তানুপাতিক।',
        bullets: [
          '**হাফ-পাওয়ার (−3 dB) বিন্দুর সংজ্ঞা:** রেজোন্যান্স কার্ভের দুই পাশে যে দুটি ফ্রিকোয়েন্সি `f_1` (Lower Cutoff) এবং `f_2` (Upper Cutoff)-এ সার্কিটের সক্রিয় ক্ষমতা সর্বোচ্চ ক্ষমতার অর্ধেক (`P = [[P_max|2]]`) হয়, তাদের হাফ-পাওয়ার ফ্রিকোয়েন্সি বলে। ডেসিবেলে `10 log_10(0.5) = −3.01 dB ≈ −3 dB` বলে এদের **−3 dB Frequencies** বলা হয়।',
          '**হাফ-পাওয়ার বিন্দুতে কারেন্ট, ইম্পিড্যান্স ও ফেজ অ্যাঙ্গেল:** যেহেতু `P = I^2 R`, তাই `P = [[P_max|2]]` হতে হলে কারেন্ট হবে `I = [[I_max|√2]] = 0.707 I_max`, মোট ইম্পিড্যান্স হবে `|Z| = √2 R`, নেট রিঅ্যাক্ট্যান্স হবে `|X_L − X_C| = R`, ফেজ অ্যাঙ্গেল হবে `φ = ∓45°` এবং পাওয়ার ফ্যাক্টর হবে `cos 45° = 0.707` (নিম্ন বিন্দু `f_1`-এ `0.707 leading`, উচ্চ বিন্দু `f_2`-এ `0.707 lagging`)!',
          '**ব্যান্ডউইথ (Bandwidth `BW`)-এর অকাট্য সূত্র:** `BW = f_2 − f_1 = [[R|2πL]]` Hz (কৌণিক ব্যান্ডউইথ `B_ω = ω_2 − ω_1 = [[R|L]]` rad/s)। লক্ষণীয়: ব্যান্ডউইথ `C`-এর ওপর সরাসরি নির্ভরশীল নয়, বরং `R` ও `L`-এর অনুপাতের সমান! আরও গুরুত্বপূর্ণ: `BW = [[f_0|Q]]` ⇒ `Q = [[f_0|BW]]`।',
          '**জ্যামিতিক গড় সম্পর্ক (Exact Geometric Mean):** যেকোনো সিরিজ RLC সার্কিটের (উচ্চ বা নিম্ন `Q` নির্বিশেষে) ক্ষেত্রে সর্বদা সত্য সম্পর্ক হলো `f_0 = √(f_1 f_2)` (এবং `ω_0 = √(ω_1 ω_2)`)। বহু পরীক্ষার্থী ভুল করে গাণিতিক গড় `[[f_1 + f_2|2]]` ব্যবহার করে — যা কেবল `Q ≥ 10` হলেই আসন্নভাবে সঠিক!',
          '**সঠিক বনাম হাই-Q আসন্ন সূত্র (`f_1` ও `f_2`):** যেকোনো `Q`-এর জন্য নিখুঁত সূত্র: `ω_1, ω_2 = ∓[[R|2L]] + √(([[R|2L]])^2 + [[1|LC]])`। আর হাই-Q সার্কিটে (`Q ≥ 10`) রেজোন্যান্স কার্ভ প্রায় প্রতিসম (Symmetric) হয় বলে সহজ সূত্র ব্যবহার করা যায়: `f_1 ≈ f_0 − [[BW|2]]` এবং `f_2 ≈ f_0 + [[BW|2]]`।',
          '**সিলেক্টিভিটি ও `Q`-এর সম্পর্ক:** ব্যান্ডউইথ যত কম (সরু), সিলেক্টিভিটি তত বেশি। তাই `Selectivity ∝ [[1|BW]] ∝ Q`। রেজিস্ট্যান্স `R` দ্বিগুণ করলে `BW` দ্বিগুণ হয় এবং `Q` অর্ধেক হয়, কিন্তু `f_0` অপরিবর্তিত থাকে।'
        ]
      },
      {
        heading: 'Parallel (Tank) Resonance — Practical Coil (R-L ∥ C), Dynamic Impedance (Z_d) & Rejector Circuit',
        body: 'ব্যবহারিক রেডিও ট্রান্সমিটার, অসিলেটর ও পাওয়ার ফ্যাক্টর কারেকশনে একটি বাস্তব ইন্ডাক্টিভ কয়েল (`R + jωL` শাখা)-এর সাথে একটি ক্যাপাসিটর `C` প্যারালালে সংযুক্ত করে প্যারালাল ট্যাঙ্ক সার্কিট (Tank Circuit) তৈরি করা হয়।',
        bullets: [
          '**অ্যাডমিট্যান্স বিশ্লেষণ (Admittance Method):** কয়েল শাখার অ্যাডমিট্যান্স `Y_1 = [[1|R + jωL]] = [[R − jωL|R^2 + (ωL)^2]]` এবং ক্যাপাসিটর শাখার অ্যাডমিট্যান্স `Y_2 = jωC`। মোট অ্যাডমিট্যান্স `Y = [[R|R^2 + (ωL)^2]] + j(ωC − [[ωL|R^2 + (ωL)^2]])`।',
          '**প্যারালাল রেজোন্যান্ট ফ্রিকোয়েন্সি (`f_0`):** ইউনিটি পাওয়ার ফ্যাক্টর রেজোন্যান্সে মোট সাসেপ্ট্যান্স (Imaginary part of `Y`) শূন্য হয়: `ω_0 C = [[ω_0 L|R^2 + (ω_0 L)^2]]` ⇒ `R^2 + (ω_0 L)^2 = [[L|C]]` ⇒ `f_0 = [[1|2π]] √([[1|LC]] − [[R^2|L^2]])` Hz! কয়েলের `R` বাড়লে প্যারালাল `f_0` কমে যায় (সিরিজের বিপরীত!)।',
          '**প্যারালাল রেজোন্যান্স না হওয়ার শর্ত (BUET Favorite Trap!):** বর্গমূলের ভেতরের মান ধনাত্মক হতে হলে `[[1|LC]] > [[R^2|L^2]]` ⇒ `R < √([[L|C]])` হতে হবে। যদি `R ≥ √([[L|C]])` হয়, তবে কোনো বাস্তব ফ্রিকোয়েন্সিতেই প্যারালাল রেজোন্যান্স ঘটবে না!',
          '**ডায়নামিক ইম্পিড্যান্স (Dynamic Impedance `Z_d`):** রেজোন্যান্সে `Y_min = [[R|R^2 + (ω_0 L)^2]] = [[R|L/C]] = [[CR|L]]`। সুতরাং প্যারালাল ট্যাঙ্ক সার্কিটের রেজিস্ট্যান্স বা ডায়নামিক ইম্পিড্যান্স হলো `Z_d = [[1|Y_min]] = [[L|CR]]` Ω (সর্বোচ্চ ও বিশুদ্ধ রেজিস্টিভ!)। লক্ষণীয়: `R` যত কম, `Z_d` তত বেশি!',
          '**রিজেক্টর সার্কিট ও কারেন্ট ম্যাগনিফিকেশন:** রেজোন্যান্সে লাইন কারেন্ট সর্বনিম্ন হয় (`I_line = [[V|Z_d]] = [[VCR|L]]`), তাই একে **Rejector Circuit** (বা Anti-Resonance) বলে। কিন্তু কয়েল ও ক্যাপাসিটর শাখার অভ্যন্তরীণ সার্কুলেটিং কারেন্ট লাইন কারেন্টের `Q`-গুণ হয়: `I_C ≈ Q × I_line` (Current Magnification)!',
          '**আদর্শ (Ideal) বনাম বাস্তব (Practical) প্যারালাল RLC:** যদি `R`, `L`, `C` তিনটিই আলাদা শাখায় প্যারালালে থাকে (Ideal Parallel RLC), তবে `f_0 = [[1|2π√(LC)]]`, `Z_max = R`, `Q_p = [[R|ω_0 L]] = ω_0 C R = R √([[C|L]])` এবং `BW = [[1|2πRC]] = [[f_0|Q_p]]`। এখানে `f < f_0` হলে Inductive (Lagging) এবং `f > f_0` হলে Capacitive (Leading) — ঠিক সিরিজ RLC-এর উল্টো!'
        ]
      },
      {
        heading: 'Passive Filters (LPF, HPF, BPF, BSF/Notch) — Cutoff Frequency (f_c) & dB Attenuation',
        body: 'ফিল্টার হলো ফ্রিকোয়েন্সি-নির্বাচক নেটওয়ার্ক যা নির্দিষ্ট ফ্রিকোয়েন্সি রেঞ্জের (Passband) সিগন্যালকে সহজে অতিক্রম করতে দেয় এবং অবাঞ্ছিত ফ্রিকোয়েন্সি (Stopband)-কে অবদমন (Attenuate) করে। কেবল রেজিস্টর, ইন্ডাক্টর ও ক্যাপাসিটর দিয়ে তৈরি ফিল্টারকে প্যাসিভ ফিল্টার বলে (সর্বোচ্চ ভোল্টেজ গেইন `≤ 1` বা `0 dB`)।',
        bullets: [
          '**লো-পাস ফিল্টার (LPF — Low-Pass Filter):** DC (`0 Hz`) থেকে কাট-অফ ফ্রিকোয়েন্সি `f_c` পর্যন্ত নিম্ন ফ্রিকোয়েন্সি পাস করে এবং উচ্চ ফ্রিকোয়েন্সি ব্লক করে। গঠন: সিরিজে `R` ও আউটপুটে প্যারালালে `C` (অথবা সিরিজে `L` ও আউটপুটে `R`)। ট্রান্সফার ফাংশন: `H(jω) = [[1|1 + j(f/f_c)]]`।',
          '**হাই-পাস ফিল্টার (HPF — High-Pass Filter):** `f_c`-এর ওপরের উচ্চ ফ্রিকোয়েন্সি পাস করে এবং DC ও নিম্ন ফ্রিকোয়েন্সি ব্লক করে (যেমন অ্যাম্প্লিফায়ারের কাপলিং ক্যাপাসিটর)। গঠন: সিরিজে `C` ও আউটপুটে `R` (অথবা সিরিজে `R` ও আউটপুটে `L`)। ট্রান্সফার ফাংশন: `H(jω) = [[j(f/f_c)|1 + j(f/f_c)]]`।',
          '**কাট-অফ (−3 dB) ফ্রিকোয়েন্সির স্বর্ণসূত্র:** যে ফ্রিকোয়েন্সিতে `|H(jω_c)| = [[1|√2]] = 0.707` (অর্থাৎ আউটপুট পাওয়ার অর্ধেক বা `−3 dB`) হয়, তাকে কাট-অফ ফ্রিকোয়েন্সি বলে। যেকোনো ১ম ক্রমের RC ফিল্টারে `f_c = [[1|2πRC]]` (যেখানে `R = X_C`) এবং ১ম ক্রমের RL ফিল্টারে `f_c = [[R|2πL]]` (যেখানে `R = X_L`)।',
          '**রোল-অফ রেট ও ফেজ শিফট (Bode Plot Facts):** একটি ১ম ক্রমের (First-order) RC বা RL ফিল্টারের স্টপব্যান্ডে অ্যাটেনুয়েশন ঢাল হলো **−20 dB/decade** (অথবা **−6 dB/octave**); `n`-তম ক্রমের ফিল্টারে তা `−20n dB/decade`। কাট-অফ ফ্রিকোয়েন্সি `f_c`-তে LPF-এর ফেজ শিফট `−45°` এবং HPF-এর ফেজ শিফট `+45°` হয়।',
          '**ব্যান্ড-পাস ফিল্টার (BPF) ও ব্যান্ড-স্টপ/নচ ফিল্টার (BSF/Notch):** সিরিজ RLC সার্কিটে রেজিস্টর `R`-এর আড়াআড়ি আউটপুট নিলে **Band-Pass Filter** পাওয়া যায় (কেবল `f_1` থেকে `f_2` পাস করে)। আর সিরিজে `L` ও `C`-এর সম্মিলিত প্রান্তের আড়াআড়ি আউটপুট নিলে **Band-Stop বা Notch Filter** পাওয়া যায় (যেমন ইলেকট্রনিক যন্ত্র থেকে 50 Hz পাওয়ার-লাইন হাম দূর করতে নচ ফিল্টার ব্যবহৃত হয়)।',
          '**প্যাসিভ বনাম অ্যাক্টিভ ফিল্টার:** প্যাসিভ ফিল্টারে কোনো বাহ্যিক DC পাওয়ার সাপ্লাই লাগে না এবং এটি উচ্চ ফ্রিকোয়েন্সি ও উচ্চ পাওয়ারে কাজ করতে পারে, কিন্তু এতে লোডিং ইফেক্ট থাকে এবং গেইন `≤ 1`। অ্যাক্টিভ ফিল্টার (Op-Amp + RC) ভারী ইন্ডাক্টর ছাড়াই গেইন (`> 1`) ও উচ্চ ইনপুট ইম্পিড্যান্স দেয়।'
        ]
      },
      {
        heading: 'Exam Master Applications: Tuning Ratios, Scaling Laws & Power Sector Resonance',
        body: 'BUET ও BCS Technical EEE পরীক্ষায় প্রায়ই সরাসরি `f_0` নির্ণয়ের বদলে কম্পোনেন্ট পরিবর্তনের অনুপাত (Ratio/Scaling), ফ্রিকোয়েন্সি-সিলেক্টিভ পাওয়ার ট্রান্সফার এবং পাওয়ার গ্রিডের হারমোনিক রেজোন্যান্স থেকে বিশ্লেষণমূলক প্রশ্ন করা হয়।',
        bullets: [
          '**কম্পোনেন্ট স্কেলিং শর্টকাট (MCQ 3-Second Solver):** `f_0 ∝ [[1|√(LC)]]`। যদি `L` ও `C` উভয়কেই দ্বিগুণ করা হয়, তবে `f_0` অর্ধেক হয়। যদি `L` দ্বিগুণ ও `C` অর্ধেক করা হয়, তবে `LC` গুণফল অপরিবর্তিত থাকে বলে `f_0` একই থাকে, কিন্তু `Q = [[1|R]]√([[L|C]])` দ্বিগুণ হয়!',
          '**টিউনিং রেঞ্জ অনুপাত (Radio Tuning Ratio):** একটি পরিবর্তনশীল ক্যাপাসিটর (`C_min` থেকে `C_max`) দিয়ে টিউনড সার্কিটের ফ্রিকোয়েন্সি রেঞ্জ `f_max` থেকে `f_min` কভার করতে হলে ক্যাপাসিট্যান্সের অনুপাত হবে `[[C_max|C_min]] = ([[f_max|f_min]])^2`। উদাহরণ: ফ্রিকোয়েন্সি ৩ গুণ বাড়াতে ক্যাপাসিট্যান্স ৯ গুণ কমাতে হবে!',
          '**পাওয়ার গ্রিডে হারমোনিক ফিল্টার (PGCB / DESCO Application):** সাবস্টেশনে নন-লিনিয়ার লোড (VFD, রেক্টিফায়ার) থেকে সৃষ্ট 5th (250 Hz) ও 7th (350 Hz) হারমোনিক শোষণ করতে শান্ট সিরিজ-টিউনড RLC প্যাসিভ ফিল্টার ব্যবহার করা হয়, যা নির্দিষ্ট হারমোনিক ফ্রিকোয়েন্সিতে প্রায় শূন্য ইম্পিড্যান্স (`Z = R`) পথ তৈরি করে।',
          '**পাওয়ার ফ্যাক্টর ক্যাপাসিটর ও প্যারালাল রেজোন্যান্স ঝুঁকি:** সাবস্টেশনে PF কারেকশন ক্যাপাসিটর ব্যাংক ও ট্রান্সফরমারের শর্ট-সার্কিট ইন্ডাক্ট্যান্স মিলে একটি প্যারালাল ট্যাঙ্ক তৈরি করে; কোনো হারমোনিক ফ্রিকোয়েন্সি যদি এই প্যারালাল `f_0`-এর সাথে মিলে যায়, তবে উচ্চ `Z_d`-এর কারণে মারাত্মক ভোল্টেজ বিকৃতি ও ক্যাপাসিটর বিস্ফোরণ ঘটতে পারে। একে প্রতিরোধে ক্যাপাসিটরের সাথে 5%–7% ডি-টিউনিং রিঅ্যাক্টর (Detuned Reactor) সিরিজে যোগ করা হয়।',
          '**ইম্পিড্যান্স ও ফ্রিকোয়েন্সি স্কেলিং (Sadiku Ch. 14):** একটি প্রোটোটাইপ ফিল্টারের কাট-অফ ফ্রিকোয়েন্সি `K_f` গুণ এবং ইম্পিড্যান্স লেভেল `K_m` গুণ স্কেল করলে নতুন মান হয়: `R_new = K_m R`, `L_new = [[K_m|K_f]] L` এবং `C_new = [[1|K_m K_f]] C`।'
        ]
      }
    ],
    tables: [
      {
        title: 'Series Resonance vs. Parallel (Tank) Resonance Master Comparison (BCS / BUET Guaranteed)',
        headers: ['Parameter / Property', 'Series RLC Resonance', 'Practical Parallel Tank (R-L ∥ C)', 'Ideal Parallel RLC (R ∥ L ∥ C)'],
        rows: [
          ['Circuit Name', 'Acceptor Circuit', 'Rejector Circuit (Anti-Resonance)', 'Rejector / Current-Resonant Circuit'],
          ['Resonance Condition', 'X_L = X_C (Net Reactance X = 0)', 'B_C = B_L (Net Susceptance B = 0)', 'B_L = B_C (ω₀C = 1/(ω₀L))'],
          ['Resonant Frequency (f₀)', 'f₀ = 1 / (2π√(LC)) [Independent of R]', 'f₀ = (1/2π)√(1/(LC) − R²/L²)', 'f₀ = 1 / (2π√(LC)) [Independent of R]'],
          ['Impedance at f₀', 'Minimum: Z_min = R (Purely Resistive)', 'Maximum: Z_d = L / (CR) (Purely Resistive)', 'Maximum: Z_max = R (Purely Resistive)'],
          ['Supply Current at f₀', 'Maximum: I_max = V / R', 'Minimum: I_min = V / Z_d = VCR / L', 'Minimum: I_min = V / R'],
          ['Power Factor at f₀', 'Unity (cos φ = 1, φ = 0°)', 'Unity (cos φ = 1, φ = 0°)', 'Unity (cos φ = 1, φ = 0°)'],
          ['Magnified Quantity', 'Voltage Magnification: V_L = V_C = Q × V', 'Current Magnification: I_C ≈ Q × I_line', 'Current Magnification: I_L = I_C = Q_p × I_s'],
          ['Quality Factor (Q)', 'Q = ω₀L / R = (1/R)√(L/C)', 'Q = ω₀L / R (for high Q)', 'Q_p = R / (ω₀L) = ω₀CR = R√(C/L)'],
          ['Behavior Below f₀ (f < f₀)', 'Capacitive (X_C > X_L, Leading PF)', 'Inductive (I_L > I_C, Lagging PF)', 'Inductive (B_L > B_C, Lagging PF)'],
          ['Behavior Above f₀ (f > f₀)', 'Inductive (X_L > X_C, Lagging PF)', 'Capacitive (I_C > I_L, Leading PF)', 'Capacitive (B_C > B_L, Leading PF)']
        ]
      },
      {
        title: 'Passive First-Order & Second-Order Filters Master Reference (RC, RL & RLC)',
        headers: ['Filter Type', 'Circuit Topology (Output Taken Across)', 'Cutoff / Center Frequency', 'Passband & Stopband Behavior'],
        rows: [
          ['RC Low-Pass (LPF)', 'Series R, Output across Shunt C', 'f_c = 1 / (2πRC)', 'Passes DC to f_c; −20 dB/dec roll-off above f_c; φ(f_c) = −45°'],
          ['RL Low-Pass (LPF)', 'Series L, Output across Shunt R', 'f_c = R / (2πL)', 'Passes DC to f_c; inductor blocks high f; φ(f_c) = −45°'],
          ['RC High-Pass (HPF)', 'Series C, Output across Shunt R', 'f_c = 1 / (2πRC)', 'Blocks DC & low f; passes f > f_c; φ(f_c) = +45°'],
          ['RL High-Pass (HPF)', 'Series R, Output across Shunt L', 'f_c = R / (2πL)', 'Shorts DC to ground; passes f > f_c; φ(f_c) = +45°'],
          ['Series RLC Band-Pass', 'Series L & C, Output across R', 'f₀ = 1/(2π√(LC)), BW = R/(2πL)', 'Passes f₁ to f₂ (peak H = 1 at f₀); rejects low & high f'],
          ['Parallel RLC Band-Pass', 'Series R, Output across Parallel L∥C', 'f₀ = 1/(2π√(LC)), BW = 1/(2πRC)', 'Tank has max Z at f₀ so full signal appears at output'],
          ['Series RLC Band-Stop (Notch)', 'Series R, Output across Series (L+C)', 'f₀ = 1/(2π√(LC)), BW = R/(2πL)', 'L+C acts as short at f₀ (H = 0); notches out single frequency'],
          ['Standard −3 dB Point', 'Applies to ALL linear filters', '|H(f_c)| = 0.7071 |H_max|', 'Output power drops to exactly 50% (half-power point)']
        ]
      },
      {
        title: 'Decibel (dB) Voltage & Power Ratio Reference Vault for Filters & Bode Plots',
        headers: ['Decibel (dB) Value', 'Voltage / Current Ratio (V₂/V₁)', 'Power Ratio (P₂/P₁)', 'Engineering Meaning in Filters & Circuits'],
        rows: [
          ['0 dB', '1.000', '1.000', 'Unity gain (Passband maximum of ideal passive filter)'],
          ['−3.01 dB (≈ −3 dB)', '0.7071 (1/√2)', '0.500 (Half-Power)', 'Cutoff frequency (f_c) and Bandwidth edges (f₁, f₂)'],
          ['+3.01 dB (≈ +3 dB)', '1.4142 (√2)', '2.000 (Double Power)', 'Power doubled; voltage increased by √2'],
          ['−6.02 dB (≈ −6 dB)', '0.500 (Half Voltage)', '0.250 (Quarter Power)', 'First-order filter attenuation per octave (2× frequency)'],
          ['+10 dB', '3.162 (√10)', '10.000', '10-fold power gain'],
          ['−20 dB', '0.100 (1/10 Voltage)', '0.010 (1/100 Power)', 'First-order filter roll-off per decade (10× frequency)'],
          ['−40 dB', '0.010 (1/100 Voltage)', '0.0001 (10⁻⁴ Power)', 'Second-order (RLC / 2-stage) filter roll-off per decade'],
          ['−60 dB', '0.001 (1/1000 Voltage)', '10⁻⁶', 'Third-order filter roll-off per decade (high stopband rejection)']
        ]
      }
    ],
    formulas: [
      {
        name: 'Series Resonant Frequency (সিরিজ রেজোন্যান্ট ফ্রিকোয়েন্সি)',
        eq: 'ω_0 = [[1|√(LC)]] rad/s   ⇒   f_0 = [[1|2π√(LC)]] Hz   (at X_L = X_C)'
      },
      {
        name: 'Series Quality Factor (কোয়ালিটি ফ্যাক্টর Q)',
        eq: 'Q = [[ω_0 L|R]] = [[1|ω_0 CR]] = [[1|R]] √([[L|C]]) = [[f_0|BW]]'
      },
      {
        name: 'Voltage Magnification at Series Resonance',
        eq: 'V_L = V_C = Q × V   |   V_R = V   |   I_max = [[V|R]]   |   V_coil = V √(1 + Q^2)'
      },
      {
        name: 'Bandwidth & Geometric Mean Relation',
        eq: 'BW = f_2 − f_1 = [[R|2πL]] = [[f_0|Q]]   |   f_0 = √(f_1 f_2)'
      },
      {
        name: 'Exact & High-Q Half-Power (−3 dB) Frequencies',
        eq: 'Exact: ω_1, ω_2 = ∓[[R|2L]] + √(([[R|2L]])^2 + [[1|LC]])\nHigh-Q (Q ≥ 10): f_1 ≈ f_0 − [[BW|2]]  ,  f_2 ≈ f_0 + [[BW|2]]'
      },
      {
        name: 'Practical Parallel (Tank) Resonant Frequency',
        eq: 'f_0 = [[1|2π]] √([[1|LC]] − [[R^2|L^2]]) Hz   (Resonance exists only if R < √([[L|C]]))'
      },
      {
        name: 'Parallel Dynamic Impedance (Z_d) & Line Current',
        eq: 'Z_d = [[L|CR]] Ω   |   I_line(min) = [[V|Z_d]] = [[VCR|L]] A   |   I_C ≈ Q × I_line'
      },
      {
        name: 'Ideal Parallel RLC Quality Factor & Bandwidth',
        eq: 'Q_p = [[R|ω_0 L]] = ω_0 CR = R √([[C|L]])   |   BW = [[1|2πRC]] = [[f_0|Q_p]]'
      },
      {
        name: 'Passive First-Order RC & RL Filter Cutoff Frequency',
        eq: 'RC Filter (LPF/HPF): f_c = [[1|2πRC]] Hz   |   RL Filter (LPF/HPF): f_c = [[R|2πL]] Hz'
      },
      {
        name: 'Decibel Gain & Transfer Function Magnitude',
        eq: 'G_dB = 20 log_10([[V_out|V_in]])   |   P_dB = 10 log_10([[P_out|P_in]])   |   LPF: |H(f)| = [[1|√(1 + (f/f_c)^2)]]'
      }
    ],
    workedExamples: [
      {
        title: 'Complete Series RLC Resonance Analysis (f₀, I_max, Q, V_L, V_C, BW, f₁ & f₂)',
        problem: 'A series RLC circuit has R = 10 Ω, L = 0.1 H, and C = 10 μF connected across a 200 V variable-frequency AC supply. Calculate: (a) resonant frequency f_0, (b) current at resonance I_max, (c) quality factor Q, (d) voltage across L and C at resonance, and (e) bandwidth BW with half-power frequencies f_1 and f_2.',
        diagram: 'fig-rlc-resonance',
        diagramCaption: 'Series RLC response curve corresponding to f₀ = 159.15 Hz, I_max = 20 A, Q = 10, and BW = 15.92 Hz.',
        steps: 'Given Data:\nR = 10 Ω,  L = 0.1 H,  C = 10 μF = 10 × 10^-6 F,  V = 200 V\n\nStep 1 (Resonant Frequency f_0):\nFormula: ω_0 = [[1|√(LC)]]  and  f_0 = [[ω_0|2π]]\nω_0 = [[1|√(0.1 × 10 × 10^-6)]] = [[1|√(10^-6)]] = 1000 rad/s\nf_0 = [[1000|2π]] = ==159.15 Hz==\n\nStep 2 (Maximum Current at Resonance):\nAt resonance, X_L = X_C, so Z_min = R = 10 Ω.\nI_max = [[V|R]] = [[200|10]] = ==20 A==  (at unity PF)\n\nStep 3 (Quality Factor Q):\nFormula: Q = [[ω_0 L|R]]\nQ = [[1000 × 0.1|10]] = [[100|10]] = ==10==\n\nStep 4 (Voltage Magnification across L and C):\nFormula: V_L = V_C = Q × V\nV_L = V_C = 10 × 200 = ==2000 V==\nNote: Each reactive element experiences 10× the supply voltage (insulation breakdown risk!), yet V_L + V_C = 0 phasorially because they are 180° out of phase.\n\nStep 5 (Bandwidth & Half-Power Frequencies):\nFormula: BW = [[f_0|Q]] = [[R|2πL]]\nBW = [[159.15|10]] = ==15.92 Hz==\nSince Q = 10 (High-Q criterion Q ≥ 10 holds), we use the symmetric approximation:\nf_1 ≈ f_0 − [[BW|2]] = 159.15 − 7.96 = ==151.19 Hz==\nf_2 ≈ f_0 + [[BW|2]] = 159.15 + 7.96 = ==167.11 Hz==\n\nAnswer: f_0 = ==159.15 Hz==, I_max = ==20 A==, Q = ==10==, V_L = V_C = ==2000 V==, BW = ==15.92 Hz== (f_1 = 151.19 Hz, f_2 = 167.11 Hz).',
        shortcut: 'Quick Check: `ω_0 = 1000 rad/s` হলে `X_L = ω_0 L = 100 Ω`, `X_C = 1/(1000 × 10^-5) = 100 Ω` (`X_L = X_C` নিশ্চিত!) এবং `Q = X_L/R = 100/10 = 10`!'
      },
      {
        title: 'Low-Q Series RLC — Exact Half-Power Frequencies (BUET Trap Breaker!)',
        problem: 'A low-Q series RLC circuit has R = 20 Ω, L = 0.05 H, and C = 50 μF across a 100 V AC source. Calculate f_0, Q, BW, and the EXACT half-power frequencies f_1 and f_2.',
        steps: 'Given Data:\nR = 20 Ω,  L = 0.05 H,  C = 50 μF = 50 × 10^-6 F,  V = 100 V\n\nStep 1 (Resonant Angular Frequency & f_0):\nω_0 = [[1|√(LC)]] = [[1|√(0.05 × 50 × 10^-6)]] = [[1|√(2.5 × 10^-6)]] = 632.46 rad/s\nf_0 = [[632.46|2π]] = ==100.66 Hz==\n\nStep 2 (Quality Factor Q & Bandwidth BW):\nQ = [[ω_0 L|R]] = [[632.46 × 0.05|20]] = ==1.581==\nBW_ω = [[R|L]] = [[20|0.05]] = 400 rad/s\nBW = [[400|2π]] = ==63.66 Hz==\n\nStep 3 (Exact Half-Power Frequencies — Because Q = 1.581 < 10!):\nTrap: Do NOT use f_0 ∓ BW/2 when Q < 10, because the resonance curve is asymmetric!\nFormula: ω_1, ω_2 = ∓[[R|2L]] + √(([[R|2L]])^2 + [[1|LC]])\nHere, [[R|2L]] = [[20|2 × 0.05]] = 200 rad/s  and  [[1|LC]] = 400,000 rad^2/s^2\n√(200^2 + 400,000) = √(40,000 + 400,000) = √440,000 = 663.325 rad/s\n\n∴ ω_1 = 663.325 − 200 = 463.325 rad/s  ⇒  f_1 = [[463.325|2π]] = ==73.74 Hz==\n∴ ω_2 = 663.325 + 200 = 863.325 rad/s  ⇒  f_2 = [[863.325|2π]] = ==137.40 Hz==\n\nVerification (Exam Golden Check):\n1) f_2 − f_1 = 137.40 − 73.74 = 63.66 Hz = BW ✓\n2) √(f_1 × f_2) = √(73.74 × 137.40) = √10131.88 = 100.66 Hz = f_0 ✓\n\nAnswer: f_0 = ==100.66 Hz==, Q = ==1.581==, BW = ==63.66 Hz==, f_1 = ==73.74 Hz==, f_2 = ==137.40 Hz==.',
        shortcut: 'Low-Q সার্কিটে (`Q < 10`) সবসময় `√(f_1 f_2) = f_0` এবং `f_2 − f_1 = BW` এই দুটি শর্ত দিয়ে উত্তর যাচাই করে নিন!'
      },
      {
        title: 'Practical Parallel Tank Circuit — Resonant Frequency (f₀), Dynamic Impedance (Z_d) & Power',
        problem: 'A practical coil of resistance R = 20 Ω and inductance L = 0.2 H is connected in parallel with a capacitor C = 100 μF across a 230 V AC supply. Find: (a) resonant frequency f_0, (b) dynamic impedance Z_d, (c) line current at resonance, and (d) active power absorbed.',
        steps: 'Given Data:\nR = 20 Ω,  L = 0.2 H,  C = 100 μF = 100 × 10^-6 F,  V = 230 V\n\nStep 1 (Check Resonance Existence Condition):\n[[1|LC]] = [[1|0.2 × 100 × 10^-6]] = [[1|2 × 10^-5]] = 50,000\n[[R^2|L^2]] = [[20^2|0.2^2]] = [[400|0.04]] = 10,000\nSince [[1|LC]] > [[R^2|L^2]] (50,000 > 10,000), parallel resonance DOES occur!\n\nStep 2 (Practical Parallel Resonant Frequency f_0):\nFormula: f_0 = [[1|2π]] √([[1|LC]] − [[R^2|L^2]])\nω_0 = √(50,000 − 10,000) = √40,000 = 200 rad/s\nf_0 = [[200|2π]] = ==31.83 Hz==\n\nStep 3 (Dynamic Impedance Z_d):\nFormula: Z_d = [[L|CR]]\nZ_d = [[0.2|100 × 10^-6 × 20]] = [[0.2|0.002]] = ==100 Ω==\n\nStep 4 (Minimum Line Current & Active Power at Resonance):\nI_line = [[V|Z_d]] = [[230|100]] = ==2.3 A==  (in phase with V, unity PF)\nP = V × I_line × cos 0° = 230 × 2.3 × 1 = ==529 W==\n\nAnswer: f_0 = ==31.83 Hz==, Z_d = ==100 Ω==, I_line = ==2.3 A==, P = ==529 W==.',
        shortcut: 'কয়েলের `R = 0` হলে `f_0` হতো `[[√50000|2π]] = 35.59 Hz`, কিন্তু `R = 20 Ω` থাকায় প্যারালাল `f_0` কমে `31.83 Hz` হয়েছে — এই তত্ত্বটি MCQ-তে বারবার আসে!'
      },
      {
        title: 'First-Order Passive RC Low-Pass Filter — Cutoff Frequency, Attenuation & Phase Shift',
        problem: 'A first-order passive RC low-pass filter uses R = 1 kΩ and C = 1 μF. Determine: (a) cutoff frequency f_c, (b) voltage gain |H| in dB and phase shift at f = f_c, and (c) voltage gain |H| in dB and phase shift at f = 10 f_c.',
        steps: 'Given Data:\nR = 1 kΩ = 1000 Ω,  C = 1 μF = 10^-6 F\n\nStep 1 (Cutoff Frequency f_c):\nFormula: f_c = [[1|2πRC]]\nf_c = [[1|2π × 1000 × 10^-6]] = [[1000|2π]] = ==159.15 Hz==\n\nStep 2 (Gain & Phase at f = f_c):\nFormula: |H(f)| = [[1|√(1 + (f/f_c)^2)]]   and   θ = −tan^-1([[f|f_c]])\nAt f = f_c (so f/f_c = 1):\n|H(f_c)| = [[1|√(1 + 1^2)]] = [[1|√2]] = ==0.7071==\nGain in dB = 20 log_10(0.7071) = ==−3.01 dB==\nPhase shift: θ = −tan^-1(1) = ==−45°==\n\nStep 3 (Gain & Phase at f = 10 f_c = 1591.5 Hz — One Decade Above f_c):\nHere f/f_c = 10:\n|H(10 f_c)| = [[1|√(1 + 10^2)]] = [[1|√101]] = ==0.0995==\nGain in dB = 20 log_10(0.0995) = ==−20.04 dB==\nPhase shift: θ = −tan^-1(10) = ==−84.29°==\n\nNote: Increasing frequency by 1 decade (10×) causes ~20 dB drop — proving the −20 dB/decade Bode roll-off slope!\n\nAnswer: f_c = ==159.15 Hz==; at f_c: ==−3.01 dB, −45°==; at 10 f_c: ==−20.04 dB, −84.29°==.',
        shortcut: 'LPF-এর জন্য `f ≫ f_c` হলে ফেজ `−90°`-এর দিকে যায় এবং প্রতি ১০ গুণ ফ্রিকোয়েন্সি বৃদ্ধিতে গেইন `−20 dB` কমে।'
      },
      {
        title: 'Band-Pass Radio Tuner Design from Half-Power Frequencies (f₁ & f₂)',
        problem: 'A series RLC band-pass filter with R = 5 Ω is required to have half-power frequencies f_1 = 950 kHz and f_2 = 1050 kHz. Calculate the center resonant frequency f_0, bandwidth BW, quality factor Q, inductance L, and capacitance C.',
        steps: 'Given Data:\nR = 5 Ω,  f_1 = 950 kHz,  f_2 = 1050 kHz\n\nStep 1 (Center Resonant Frequency f_0 — Geometric Mean):\nFormula: f_0 = √(f_1 × f_2)\nf_0 = √(950 × 1050) kHz = √997,500 kHz = ==998.75 kHz==\n\nStep 2 (Bandwidth BW & Quality Factor Q):\nBW = f_2 − f_1 = 1050 − 950 = ==100 kHz==\nQ = [[f_0|BW]] = [[998.75|100]] = ==9.99 ≈ 10==\n\nStep 3 (Required Inductance L from Bandwidth Formula):\nFormula: BW = [[R|2πL]]  ⇒  L = [[R|2π × BW]]\nL = [[5|2π × 100 × 10^3]] = [[5|6.2832 × 10^5]] = 7.958 × 10^-6 H = ==7.96 μH==\n\nStep 4 (Required Capacitance C from Resonant Frequency Formula):\nFormula: f_0 = [[1|2π√(LC)]]  ⇒  C = [[1|4π^2 f_0^2 L]]\nC = [[1|4π^2 × (998.75 × 10^3)^2 × 7.958 × 10^-6]] = 3.19 × 10^-9 F = ==3.19 nF==\n\nAnswer: f_0 = ==998.75 kHz==, BW = ==100 kHz==, Q = ==9.99==, L = ==7.96 μH==, C = ==3.19 nF==.',
        shortcut: 'যখন `BW` ও `R` দেওয়া থাকে, তখন সরাসরি `L = [[R|2π BW]]` সূত্র দিয়ে এক ধাপেই `L` বের করা যায় — `f_0`-এর ঝামেলায় না গিয়েই!'
      }
    ],
    setterTraps: [
      'Trap 1 — Series vs Parallel Resonance Dependence on R: সিরিজ RLC রেজোন্যান্সে f₀ = 1/(2π√LC) রেজিস্ট্যান্স R-এর ওপর নির্ভর করে না; কিন্তু বাস্তব প্যারালাল ট্যাঙ্ক সার্কিটে (R-L ∥ C) f₀ = (1/2π)√(1/LC − R²/L²) হওয়ায় R বাড়লে f₀ কমে যায় এবং R ≥ √(L/C) হলে রেজোন্যান্সই ঘটে না!',
      'Trap 2 — Arithmetic Mean vs Geometric Mean for f₀: পরীক্ষার্থীরা প্রায়ই f₀ = (f₁ + f₂)/2 ধরে ভুল করে। সঠিক সার্বজনীন সূত্র হলো জ্যামিতিক গড় f₀ = √(f₁ f₂); গাণিতিক গড় কেবল Q ≥ 10 হলে আসন্নভাবে প্রযোজ্য।',
      'Trap 3 — Voltage across Practical Coil vs Ideal Inductor: সিরিজ রেজোন্যান্সে কেবল আদর্শ ইন্ডাক্টরের ভোল্টেজ V_L = Q × V; কিন্তু প্রশ্নে যদি "voltage across the coil (which has R and L)" চায়, তবে সঠিক সূত্র V_coil = I √(R² + X_L²) = V √(1 + Q²)!',
      'Trap 4 — Capacitive vs Inductive Region Swap: সিরিজ RLC-তে f < f₀ মানে Capacitive (Leading) এবং f > f₀ মানে Inductive (Lagging)। কিন্তু প্যারালাল RLC-তে ঠিক উল্টো — f < f₀ মানে Inductive (Lagging) এবং f > f₀ মানে Capacitive (Leading)!',
      'Trap 5 — Half-Power Current = 0.707 I_max, NOT 0.5 I_max: হাফ-পাওয়ার (−3 dB) বিন্দুতে পাওয়ার অর্ধেক (0.5 P_max) হয়, কিন্তু কারেন্ট ও ভোল্টেজ অর্ধেক হয় না — বরং 1/√2 = 0.7071 গুণ হয়!',
      'Trap 6 — RL Filter Cutoff Frequency Inversion: RC ফিল্টারে f_c = 1/(2πRC) (R নিচে), কিন্তু RL ফিল্টারে f_c = R/(2πL) (R ওপরে)! অনেকেই ভুল করে RL-এ 1/(2πRL) লিখে ফেলেন।'
    ],
    uncommonFramework: 'রেজোন্যান্স বা ফিল্টারের যেকোনো অজানা (Uncommon) সার্কিট দেখলে ৪ ধাপে অ্যাটাক করুন: (১) পুরো সার্কিটের জটিল ইম্পিড্যান্স Z(jω) বা অ্যাডমিট্যান্স Y(jω) লিখে Real + j(Imaginary) আকারে আলাদা করুন। (২) রেজোন্যান্সের জন্য Imaginary অংশ = 0 বসিয়ে ω₀ বের করুন — এটি সিরিজ, প্যারালাল কিংবা যেকোনো মিশ্র নেটওয়ার্কে ১০০% কাজ করে! (৩) ফিল্টার চেনার জন্য সরাসরি ω → 0 (ক্যাপাসিটর Open, ইন্ডাক্টর Short) এবং ω → ∞ (ক্যাপাসিটর Short, ইন্ডাক্টর Open) বসিয়ে দেখুন কোন ফ্রিকোয়েন্সিতে আউটপুট পাস হচ্ছে। (৪) কাট-অফ ফ্রিকোয়েন্সি বের করতে |H(jω_c)| = |H_max|/√2 বসান এবং প্রতিটি উত্তরের শেষে একক (Hz, Ω, dB) বক্স করে লিখুন।'
    ,
    mcqs: [
      {
        q: 'At series resonance in an RLC circuit, the circuit impedance and power factor are respectively:',
        options: ['Maximum and zero', 'Minimum (Z = R) and unity (1.0)', 'Minimum (Z = 0) and 0.707 lagging', 'Maximum (Z = L/CR) and unity'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Formula: Z = R + j(X_L − X_C)\nAt series resonance, X_L = X_C ⇒ Z_min = ==R== (purely resistive).\nSince phase angle φ = 0°, power factor cos φ = ==1.0 (Unity)==.'
      },
      {
        q: 'A series RLC circuit has R = 10 Ω, L = 1 mH, and C = 10 μF. What is its resonant frequency f₀?',
        options: ['159.15 Hz', '503.29 Hz', '1591.55 Hz', '5032.92 Hz'],
        ans: 2,
        examTag: 'BUET AE & BPDB Written-MCQ',
        tag: 'BUET AE & BPDB Written-MCQ',
        exp: 'Given Data: L = 10^-3 H, C = 10 × 10^-6 F = 10^-5 F\nFormula: f_0 = [[1|2π√(LC)]]\nStep 1: LC = 10^-3 × 10^-5 = 10^-8 ⇒ √(LC) = 10^-4 s\nStep 2: f_0 = [[1|2π × 10^-4]] = [[10,000|2π]] = ==1591.55 Hz==.'
      },
      {
        q: 'If the inductance L of a series RLC circuit is doubled and the capacitance C is halved, how do f₀ and Q change (for fixed R)?',
        options: ['f₀ doubles, Q halves', 'f₀ remains unchanged, Q doubles', 'f₀ remains unchanged, Q remains unchanged', 'f₀ halves, Q doubles'],
        ans: 1,
        examTag: 'DESCO / DPDC AE',
        tag: 'DESCO / DPDC AE',
        exp: 'Formula: f_0 = [[1|2π√(LC)]]  and  Q = [[1|R]] √([[L|C]])\nStep 1: L_new C_new = (2L)(C/2) = LC ⇒ f_0 is ==unchanged==.\nStep 2: Q_new = [[1|R]] √([[2L|C/2]]) = [[1|R]] √([[4L|C]]) = ==2Q (doubles)==.'
      },
      {
        q: 'In a series RLC circuit operating at a frequency BELOW the resonant frequency (f < f₀), the circuit behaves as:',
        options: ['Purely resistive', 'Inductive (lagging power factor)', 'Capacitive (leading power factor)', 'Open circuit'],
        ans: 2,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'Concept: X_L = 2πfL (decreases as f drops) and X_C = [[1|2πfC]] (increases as f drops).\nTherefore, for f < f_0: X_C > X_L ⇒ Circuit is ==Capacitive (Leading PF)==.'
      },
      {
        q: 'A series RLC circuit has R = 5 Ω, L = 20 mH, and C = 0.5 μF across a 10 V supply. What is the voltage across the capacitor at resonance?',
        options: ['10 V', '40 V', '200 V', '400 V'],
        ans: 3,
        examTag: 'BUET / PGCB AE',
        tag: 'BUET / PGCB AE',
        exp: 'Given Data: R = 5 Ω, L = 20 × 10^-3 H, C = 0.5 × 10^-6 F, V = 10 V\nStep 1: Q = [[1|R]] √([[L|C]]) = [[1|5]] √([[20 × 10^-3|0.5 × 10^-6]]) = [[1|5]] √40,000 = [[200|5]] = 40\nStep 2: V_C = Q × V = 40 × 10 = ==400 V==.'
      },
      {
        q: 'At the half-power (−3 dB) frequencies f₁ and f₂ of a series RLC circuit, the current magnitude and phase angle are:',
        options: ['0.5 I_max and ±60°', '0.707 I_max and ±45°', '0.707 I_max and ±30°', '0.5 I_max and ±45°'],
        ans: 1,
        examTag: 'BPDB / BREB AE',
        tag: 'BPDB / BREB AE',
        exp: 'Formula: P = I^2 R = [[P_max|2]] ⇒ I = [[I_max|√2]] = ==0.707 I_max==\nAt this point, |Z| = √2 R ⇒ |X_L − X_C| = R ⇒ tan φ = ±1 ⇒ φ = ==±45°==.'
      },
      {
        q: 'A series RLC circuit has half-power frequencies f₁ = 400 Hz and f₂ = 900 Hz. What is its exact resonant frequency f₀?',
        options: ['600 Hz', '650 Hz', '500 Hz', '720 Hz'],
        ans: 0,
        examTag: 'BCS Technical & BUET AE',
        tag: 'BCS Technical & BUET AE',
        exp: 'Formula: Exact resonant frequency is the GEOMETRIC mean, f_0 = √(f_1 × f_2)\nStep 1: f_0 = √(400 × 900) = √360,000 = ==600 Hz==\nTrap: Arithmetic mean (650 Hz) is WRONG for low-Q circuits!'
      },
      {
        q: 'If the resistance R of a series RLC circuit is doubled while L and C remain constant, what happens to the Bandwidth (BW) and Quality Factor (Q)?',
        options: ['BW doubles and Q halves', 'BW halves and Q doubles', 'Both BW and Q double', 'Both remain unchanged'],
        ans: 0,
        examTag: 'PGCB / DESCO AE',
        tag: 'PGCB / DESCO AE',
        exp: 'Formula: BW = [[R|2πL]] (∝ R)  and  Q = [[ω_0 L|R]] (∝ [[1|R]])\nWhen R → 2R:\nBW_new = ==2 × BW (doubles)== and Q_new = ==Q/2 (halves)==.'
      },
      {
        q: 'A tuned circuit resonates at f₀ = 1 MHz with a Quality Factor Q = 50. What is its 3-dB bandwidth?',
        options: ['50 kHz', '20 kHz', '10 kHz', '2 kHz'],
        ans: 1,
        examTag: 'DPDC / Petrobangla AE',
        tag: 'DPDC / Petrobangla AE',
        exp: 'Given Data: f_0 = 1 MHz = 1000 kHz, Q = 50\nFormula: BW = [[f_0|Q]]\nStep 1: BW = [[1000 kHz|50]] = ==20 kHz==.'
      },
      {
        q: 'What is the Dynamic Impedance (Z_d) of a practical parallel tank circuit having coil R = 10 Ω, L = 0.5 H in parallel with C = 50 μF at resonance?',
        options: ['100 Ω', '500 Ω', '1000 Ω', '2500 Ω'],
        ans: 2,
        examTag: 'BCS Technical EEE & BPDB',
        tag: 'BCS Technical EEE & BPDB',
        exp: 'Given Data: R = 10 Ω, L = 0.5 H, C = 50 × 10^-6 F\nFormula: Z_d = [[L|CR]]\nStep 1: Z_d = [[0.5|50 × 10^-6 × 10]] = [[0.5|5 × 10^-4]] = ==1000 Ω==.'
      },
      {
        q: 'Under what condition will a practical parallel tank circuit (coil R + jωL in parallel with C) FAIL to resonate at any real frequency?',
        options: ['R < √(L/C)', 'R ≥ √(L/C)', 'R = 0', 'L > C'],
        ans: 1,
        examTag: 'BUET AE (High-Yield Concept)',
        tag: 'BUET AE (High-Yield Concept)',
        exp: 'Formula: f_0 = [[1|2π]] √([[1|LC]] − [[R^2|L^2]])\nFor no real resonance: [[1|LC]] − [[R^2|L^2]] ≤ 0\n⇒ [[R^2|L^2]] ≥ [[1|LC]] ⇒ R^2 ≥ [[L|C]] ⇒ ==R ≥ √(L/C)==.'
      },
      {
        q: 'Which circuit is called a "Rejector Circuit" and exhibits Current Magnification at resonance?',
        options: ['Series RLC circuit', 'Parallel RLC / Tank circuit', 'Pure RC low-pass circuit', 'Pure RL high-pass circuit'],
        ans: 1,
        examTag: 'BREB / WZPDCL AE',
        tag: 'BREB / WZPDCL AE',
        exp: 'Concept: At parallel resonance, impedance Z_d = [[L|CR]] is MAXIMUM, so line current is MINIMUM (rejects f_0 from the line), while internal circulating branch currents are Q times I_line.\nAnswer: ==Parallel RLC / Tank circuit==.'
      },
      {
        q: 'In an ideal parallel RLC circuit (R ∥ L ∥ C) with R = 2 kΩ, L = 4 mH, and C = 1 μF, what is the Quality Factor Q_p?',
        options: ['31.62', '0.0316', '50', '100'],
        ans: 0,
        examTag: 'BUET / PGCB AE',
        tag: 'BUET / PGCB AE',
        exp: 'Given Data: R = 2000 Ω, L = 4 × 10^-3 H, C = 10^-6 F\nFormula: Q_p = R √([[C|L]])\nStep 1: √([[C|L]]) = √([[10^-6|4 × 10^-3]]) = √(2.5 × 10^-4) = 0.01581\nStep 2: Q_p = 2000 × 0.01581 = ==31.62==.'
      },
      {
        q: 'An RC low-pass filter has R = 10 kΩ and C = 0.01 μF. What is its −3 dB cutoff frequency f_c?',
        options: ['159.15 Hz', '1.59 kHz', '15.92 kHz', '10 kHz'],
        ans: 1,
        examTag: 'BCS Technical & Telecom AE',
        tag: 'BCS Technical & Telecom AE',
        exp: 'Given Data: R = 10^4 Ω, C = 10^-8 F\nFormula: f_c = [[1|2πRC]]\nStep 1: RC = 10^4 × 10^-8 = 10^-4 s\nStep 2: f_c = [[1|2π × 10^-4]] = 1591.55 Hz = ==1.59 kHz==.'
      },
      {
        q: 'What is the cutoff frequency f_c of a first-order RL high-pass filter with R = 500 Ω and L = 25 mH?',
        options: ['3.18 kHz', '318.3 Hz', '1.59 kHz', '20 kHz'],
        ans: 0,
        examTag: 'DESCO / NESCO AE',
        tag: 'DESCO / NESCO AE',
        exp: 'Given Data: R = 500 Ω, L = 25 × 10^-3 H = 0.025 H\nFormula: f_c = [[R|2πL]]\nStep 1: f_c = [[500|2π × 0.025]] = [[20,000|2π]] = 3183.1 Hz = ==3.18 kHz==.'
      },
      {
        q: 'What is the stopband roll-off rate of a first-order passive RC or RL filter on a Bode magnitude plot?',
        options: ['−3 dB/decade', '−6 dB/decade', '−20 dB/decade (or −6 dB/octave)', '−40 dB/decade'],
        ans: 2,
        examTag: 'BCS Technical EEE & BUET',
        tag: 'BCS Technical EEE & BUET',
        exp: 'Concept: For a first-order filter, |H(f)| ∝ [[1|f]] in the stopband.\nA 10× change in frequency (1 decade) gives 20 log_10(1/10) = ==−20 dB/decade== (which equals −6.02 dB/octave).'
      },
      {
        q: 'In a series RLC circuit, across which component(s) must the output voltage be taken to form a Band-Stop (Notch) filter?',
        options: ['Across R only', 'Across L only', 'Across C only', 'Across the series combination of L and C'],
        ans: 3,
        examTag: 'BUET / EGCB AE',
        tag: 'BUET / EGCB AE',
        exp: 'Concept: At resonant frequency f_0, Z_LC = j(X_L − X_C) = 0 (acts as a short circuit).\nTaking V_out across (L + C) gives V_out = 0 at f_0 while passing low & high frequencies ⇒ ==Band-Stop / Notch Filter==.'
      },
      {
        q: 'A coil has R = 10 Ω and L = 0.05 H and resonates in series with a capacitor at ω₀ = 1000 rad/s across a 100 V supply. What is the voltage across the COIL (R and L together)?',
        options: ['500 V', '509.9 V', '100 V', '600 V'],
        ans: 1,
        examTag: 'BUET AE Classic Trap',
        tag: 'BUET AE Classic Trap',
        exp: 'Given Data: R = 10 Ω, ω_0 L = 1000 × 0.05 = 50 Ω, V = 100 V\nStep 1: I_max = [[V|R]] = [[100|10]] = 10 A\nStep 2: Z_coil = √(R^2 + X_L^2) = √(10^2 + 50^2) = √2600 = 50.99 Ω\nStep 3: V_coil = I_max × Z_coil = 10 × 50.99 = ==509.9 V== (Check: V√(1+Q^2) = 100√26 = 509.9 V!).'
      },
      {
        q: 'To tune a radio receiver across a frequency range from 500 kHz to 1500 kHz using a fixed inductor and a variable capacitor, what must be the ratio C_max / C_min?',
        options: ['3 : 1', '√3 : 1', '9 : 1', '6 : 1'],
        ans: 2,
        examTag: 'BCS Technical & BTCL AE',
        tag: 'BCS Technical & BTCL AE',
        exp: 'Formula: f_0 ∝ [[1|√C]] ⇒ [[C_max|C_min]] = ([[f_max|f_min]])^2\nStep 1: [[C_max|C_min]] = ([[1500|500]])^2 = 3^2 = ==9 : 1==.'
      },
      {
        q: 'What is the phase shift of an ideal first-order RC High-Pass Filter at its cutoff frequency f = f_c?',
        options: ['−45°', '+45°', '+90°', '0°'],
        ans: 1,
        examTag: 'PGCB / DPDC AE',
        tag: 'PGCB / DPDC AE',
        exp: 'Formula: For RC HPF, H(jω) = [[j(f/f_c)|1 + j(f/f_c)]] ⇒ θ = 90° − tan^-1([[f|f_c]])\nAt f = f_c: θ = 90° − 45° = ==+45°== (LPF has −45°).'
      }
    ],
    written: [
      {
        q: 'Derive the expressions for resonant frequency (f_0), Quality Factor (Q), and Bandwidth (BW = [[R|2πL]] = [[f_0|Q]]) of a series RLC circuit. Prove mathematically that the resonant frequency is the geometric mean of the two half-power frequencies: f_0 = √(f_1 f_2).',
        marks: 10,
        diagram: 'fig-rlc-resonance',
        diagramCaption: 'Series RLC resonance curve illustrating f₀, I_max, 0.707 I_max half-power points, and BW = f₂ − f₁.',
        framework: '1. Series Z(jω) & f₀ derivation → 2. Q-factor derivation from voltage magnification/energy → 3. Half-power equation |Z| = √2 R → 4. Solve quadratic for ω₁ and ω₂ → 5. Prove BW = R/(2πL) and f₀ = √(f₁f₂).',
        modelAnswer: 'Step 1 (Resonant Frequency f_0):\nFor a series RLC circuit, total impedance is:\nZ(jω) = R + j(ωL − [[1|ωC]])\nAt resonance, net reactance equals zero (X_L = X_C):\nω_0 L = [[1|ω_0 C]]  ⇒  ω_0^2 = [[1|LC]]  ⇒  ω_0 = [[1|√(LC)]]\n∴ f_0 = ==[[1|2π√(LC)]]== Hz\n\nStep 2 (Quality Factor Q):\nAt resonance, Z = R and I_max = [[V|R]]. The voltage magnification across L or C defines Q:\nQ = [[V_L|V]] = [[I_max ω_0 L|I_max R]] = ==[[ω_0 L|R]]== = [[1|ω_0 CR]] = ==[[1|R]] √([[L|C]])==\n\nStep 3 (Half-Power Frequencies ω_1, ω_2):\nAt half-power points, P = [[P_max|2]] ⇒ I = [[I_max|√2]] ⇒ |Z| = √2 R.\nR^2 + (ωL − [[1|ωC]])^2 = 2R^2\n⇒ (ωL − [[1|ωC]])^2 = R^2  ⇒  ωL − [[1|ωC]] = ±R\n\nCase 1 (Upper frequency ω_2, where X_L > X_C, take +R):\nω_2 L − [[1|ω_2 C]] = +R  ⇒  ω_2^2 − ([[R|L]])ω_2 − [[1|LC]] = 0\n\nCase 2 (Lower frequency ω_1, where X_C > X_L, take −R):\nω_1 L − [[1|ω_1 C]] = −R  ⇒  ω_1^2 + ([[R|L]])ω_1 − [[1|LC]] = 0\n\nTaking the positive roots:\nω_1 = −[[R|2L]] + √(([[R|2L]])^2 + [[1|LC]])\nω_2 = +[[R|2L]] + √(([[R|2L]])^2 + [[1|LC]])\n\nStep 4 (Bandwidth Derivation):\nB_ω = ω_2 − ω_1 = (+[[R|2L]]) − (−[[R|2L]]) = [[R|L]] rad/s\n∴ BW = f_2 − f_1 = ==[[R|2πL]]== Hz\nSince Q = [[ω_0 L|R]] = [[2π f_0 L|R]], we have [[R|2πL]] = [[f_0|Q]]:\n∴ BW = ==[[f_0|Q]]== (Proved)\n\nStep 5 (Geometric Mean Proof):\nMultiply ω_1 and ω_2 (using (a − b)(a + b) = a^2 − b^2):\nω_1 ω_2 = [([[R|2L]])^2 + [[1|LC]]] − ([[R|2L]])^2 = [[1|LC]] = ω_0^2\n⇒ ω_0 = √(ω_1 ω_2)\nDividing both sides by 2π:\n∴ f_0 = ==√(f_1 f_2)== (Proved).'
      },
      {
        q: 'Derive the resonant frequency (f_0) and Dynamic Impedance (Z_d = [[L|CR]]) of a practical parallel tank circuit consisting of a coil (R in series with L) in parallel with a pure capacitor C. State the condition under which parallel resonance cannot occur.',
        marks: 8,
        framework: '1. Write branch admittances Y₁ and Y₂ → 2. Rationalize Y₁ into Conductance G + j Susceptance B → 3. Set total imaginary part Im(Y) = 0 for f₀ → 4. State non-resonance condition → 5. Evaluate Z_d = 1/Re(Y).',
        modelAnswer: 'Step 1 (Total Admittance of Practical Tank Circuit):\nBranch 1 (Coil R + jωL): Y_1 = [[1|R + jωL]] = [[R − jωL|R^2 + (ωL)^2]]\nBranch 2 (Capacitor C): Y_2 = jωC\nTotal Admittance: Y = Y_1 + Y_2\nY = [[R|R^2 + (ωL)^2]] + j (ωC − [[ωL|R^2 + (ωL)^2]])\n\nStep 2 (Unity Power Factor Resonance Condition):\nAt parallel resonance, the imaginary part (net susceptance) must be zero:\nω_0 C − [[ω_0 L|R^2 + (ω_0 L)^2]] = 0\nSince ω_0 ≠ 0:\nC = [[L|R^2 + (ω_0 L)^2]]\n⇒ R^2 + (ω_0 L)^2 = [[L|C]]\n⇒ (ω_0 L)^2 = [[L|C]] − R^2\n⇒ ω_0^2 = [[1|LC]] − [[R^2|L^2]]\n∴ f_0 = ==[[1|2π]] √([[1|LC]] − [[R^2|L^2]])== Hz\n\nStep 3 (Condition for No Parallel Resonance):\nFor f_0 to be real and positive, we require [[1|LC]] − [[R^2|L^2]] > 0 ⇒ R < √([[L|C]]).\nTherefore, parallel resonance CANNOT occur if ==R ≥ √(L/C)==.\n\nStep 4 (Dynamic Impedance Z_d at Resonance):\nAt resonance, the imaginary part of Y vanishes, leaving minimum admittance:\nY_min = [[R|R^2 + (ω_0 L)^2]]\nFrom Step 2, substitute R^2 + (ω_0 L)^2 = [[L|C]]:\nY_min = [[R|L/C]] = [[CR|L]]\nTherefore, the Dynamic Impedance (purely resistive & maximum) is:\nZ_d = [[1|Y_min]] = ==[[L|CR]]== Ω (Proved).'
      },
      {
        q: 'A coil of resistance R = 15 Ω and inductance L = 0.08 H is connected in series with a variable capacitor C across a 220 V, 50 Hz AC supply. Calculate: (a) capacitance C required for resonance, (b) current at resonance, (c) voltage across the capacitor, (d) voltage across the coil (R and L together), (e) Quality factor Q, and (f) Bandwidth BW.',
        marks: 10,
        framework: '1. Find X_L at 50 Hz → 2. Set X_C = X_L to get C → 3. Find I_max = V/R → 4. Compute V_C = I X_C and V_coil = I √(R² + X_L²) → 5. Compute Q and BW.',
        modelAnswer: 'Given Data:\nR = 15 Ω,  L = 0.08 H,  V = 220 V,  f_0 = 50 Hz\n\nStep 1 (Inductive Reactance X_L & Capacitance C for Resonance):\nω_0 = 2π f_0 = 2π × 50 = 314.16 rad/s\nX_L = ω_0 L = 314.16 × 0.08 = 25.133 Ω\nAt resonance, X_C = X_L = 25.133 Ω:\nC = [[1|ω_0 X_C]] = [[1|314.16 × 25.133]] = 1.2665 × 10^-4 F = ==126.65 μF==\n\nStep 2 (Current at Resonance):\nAt resonance, Z_min = R = 15 Ω\nI_max = [[V|R]] = [[220|15]] = ==14.67 A==\n\nStep 3 (Voltage Across the Capacitor V_C):\nV_C = I_max × X_C = 14.67 × 25.133 = ==368.61 V==\n\nStep 4 (Voltage Across the Practical Coil V_coil):\nNote: The coil contains BOTH R = 15 Ω and X_L = 25.133 Ω in series!\nZ_coil = √(R^2 + X_L^2) = √(15^2 + 25.133^2) = √(225 + 631.67) = √856.67 = 29.269 Ω\nV_coil = I_max × Z_coil = 14.67 × 29.269 = ==429.28 V==\n\nStep 5 (Quality Factor Q & Bandwidth BW):\nQ = [[X_L|R]] = [[25.133|15]] = ==1.676==\nBW = [[R|2πL]] = [[15|2π × 0.08]] = [[15|0.50265]] = ==29.84 Hz==\n(Check: [[f_0|Q]] = [[50|1.676]] = 29.83 Hz ✓)\n\nAnswer: C = ==126.65 μF==, I_max = ==14.67 A==, V_C = ==368.61 V==, V_coil = ==429.28 V==, Q = ==1.676==, BW = ==29.84 Hz==.'
      },
      {
        q: 'Derive the transfer function H(jω), magnitude response |H(f)|, phase response θ(f), and −3 dB cutoff frequency f_c for a first-order passive RC High-Pass Filter. Design an RC High-Pass Filter with cutoff frequency f_c = 1 kHz using a standard resistor R = 1.59 kΩ, and find its dB attenuation at f = 200 Hz.',
        marks: 8,
        framework: '1. Voltage divider in phasor domain → 2. Standardize in terms of f/f_c → 3. Set |H| = 1/√2 for f_c → 4. Solve for C → 5. Evaluate attenuation at 200 Hz in dB.',
        modelAnswer: 'Step 1 (Transfer Function Derivation of RC HPF):\nIn an RC High-Pass Filter, input V_in is applied across series C and R, and output V_out is taken across R.\nBy voltage division:\nH(jω) = [[V_out|V_in]] = [[R|R + 1/(jωC)]] = [[jωRC|1 + jωRC]]\nDefine cutoff angular frequency ω_c = [[1|RC]] (so f_c = [[1|2πRC]]):\nH(jω) = [[j(f/f_c)|1 + j(f/f_c)]]\n\nStep 2 (Magnitude & Phase Response):\n|H(f)| = [[f/f_c|√(1 + (f/f_c)^2)]]\nθ(f) = 90° − tan^-1([[f|f_c]])\nAt f = f_c: |H(f_c)| = [[1|√2]] = ==0.7071 (−3.01 dB)==  and  θ(f_c) = ==+45°==.\nAt f → 0: |H| → 0 (blocks DC); at f → ∞: |H| → 1 (passes high frequencies).\n\nStep 3 (Design Calculation for f_c = 1 kHz, R = 1.59 kΩ):\nGiven Data: f_c = 1000 Hz, R = 1590 Ω\nFormula: C = [[1|2π R f_c]]\nC = [[1|2π × 1590 × 1000]] = [[1|9.9903 × 10^6]] = 1.001 × 10^-7 F = ==0.1 μF (100 nF)==\n\nStep 4 (Attenuation at f = 200 Hz):\nHere [[f|f_c]] = [[200|1000]] = 0.2\n|H(200 Hz)| = [[0.2|√(1 + 0.2^2)]] = [[0.2|√1.04]] = [[0.2|1.0198]] = 0.1961\nGain in dB = 20 log_10(0.1961) = ==−14.15 dB==\n\nAnswer: C = ==0.1 μF== and attenuation at 200 Hz is ==−14.15 dB==.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Three-Phase Balanced & Unbalanced Circuits + Two-Wattmeter Power Measurement
  // =========================================================================
  {
    id: 'eee-cir-ch9-three-phase-circuits',
    title: 'Chapter 9: Three-Phase Balanced & Unbalanced Circuits + Two-Wattmeter Power Measurement',
    textbook: 'B.L. Theraja (Vol I, Ch. 19: Polyphase Circuits) • Alexander & Sadiku (Ch. 12: Three-Phase Circuits) • Boylestad (Ch. 22) • BCS Technical EEE & PGCB/BPDB/DESCO/DPDC/BREB AE Vault',
    basicsBn: 'আধুনিক বৈদ্যুতিক পাওয়ার জেনারেশন, হাই-ভোল্টেজ ট্রান্সমিশন (PGCB 132/230/400 kV গ্রিড) এবং ইন্ডাস্ট্রিয়াল ডিস্ট্রিবিউশনের (DESCO, DPDC, BREB, BPDB) মেরুদণ্ড হলো থ্রি-ফেজ (3-Phase) সিস্টেম। সিঙ্গেল-ফেজের তুলনায় থ্রি-ফেজ সিস্টেম ধ্রুবক তাৎক্ষণিক ক্ষমতা (Constant Instantaneous Power) সরবরাহ করে, কম তামার তারে (Copper) বেশি পাওয়ার সঞ্চালন করে এবং ইন্ডাকশন মোটরে স্বয়ংক্রিয় ঘূর্ণায়মান চৌম্বক ক্ষেত্র (Rotating Magnetic Field) তৈরি করে। Star (Y) ও Delta (Δ) সংযোগের লাইন ও ফেজ ভোল্টেজ-কারেন্ট সম্পর্ক, একই ইম্পিড্যান্সে Delta-তে Star-এর ৩ গুণ পাওয়ার (P_Δ = 3 P_Y), এবং টু-ওয়াটমিটার পদ্ধতিতে (Two-Wattmeter Method) পাওয়ার ও পাওয়ার ফ্যাক্টর নির্ণয় (tan φ = √3 (W₁ − W₂)/(W₁ + W₂)) BCS Technical EEE Written এবং বাংলাদেশের সকল পাওয়ার সেক্টর AE পরীক্ষার সবচেয়ে নিশ্চিত প্রশ্ন। এই অধ্যায়ে থ্রি-ফেজ ব্যালান্সড ও আনব্যালান্সড সার্কিট, নিউট্রাল কারেন্ট ও ক্যাপাসিটর ব্যাংক ডিজাইনের পূর্ণাঙ্গ পাঠ্যবইয়ের বিশ্লেষণ সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Why Three-Phase? Generation, Phase Sequence (RYB vs RBY) & Advantages over Single-Phase',
        body: 'থ্রি-ফেজ জেনারেটরের স্টেটরে তিনটি অভিন্ন কয়েল স্থানিকভাবে `120°` কোণে সাজানো থাকে; রোটরের চৌম্বক ক্ষেত্র ঘুরলে প্রতিটি কয়েলে সমান মানের কিন্তু সময়ের দিক থেকে `120°` ব্যবধানে তিনটি সাইনোসয়ডাল ভোল্টেজ উৎপন্ন হয়।',
        bullets: [
          '**তাৎক্ষণিক ভোল্টেজ ও শূন্য যোগফল বৈশিষ্ট্য:** একটি ব্যালান্সড থ্রি-ফেজ সিস্টেমে `e_R = E_m sin(ωt)`, `e_Y = E_m sin(ωt − 120°)` এবং `e_B = E_m sin(ωt − 240°) = E_m sin(ωt + 120°)`। যেকোনো মুহূর্তে তিনটি ফেজ ভোল্টেজের তাৎক্ষণিক এবং ফেজর যোগফল সর্বদা শূন্য: `e_R + e_Y + e_B = 0` এবং `V_R + V_Y + V_B = 0`!',
          '**ফেজ সিকুয়েন্স (Phase Sequence — RYB বনাম RBY):** যে ক্রমে তিনটি ফেজের ভোল্টেজ তাদের ধনাত্মক সর্বোচ্চ মানে (Positive Peak) পৌঁছায় তাকে ফেজ সিকুয়েন্স বলে। স্ট্যান্ডার্ড **Positive Sequence** হলো `R → Y → B` (`A → B → C`: `0°, −120°, +120°`) এবং **Negative Sequence** হলো `R → B → Y` (`A → C → B`: `0°, +120°, −120°`)। যেকোনো দুটি লাইন তার অদলবদল করলেই ফেজ সিকুয়েন্স উল্টে যায় এবং ৩-ফেজ ইন্ডাকশন মোটরের ঘূর্ণন দিক বিপরীত হয়ে যায়!',
          '**ধ্রুবক তাৎক্ষণিক ক্ষমতা (Constant Instantaneous Power):** সিঙ্গেল-ফেজ সিস্টেমে তাৎক্ষণিক পাওয়ার `2f` (100 Hz) ফ্রিকোয়েন্সিতে স্পন্দিত হয় (ফলে মোটরে কম্পন হয়)। কিন্তু ব্যালান্সড থ্রি-ফেজে মোট তাৎক্ষণিক ক্ষমতা সময়ের ওপর নির্ভর করে না — এটি সর্বদা ধ্রুবক `p(t) = 3 V_p I_p cos φ = √3 V_L I_L cos φ` থাকে!',
          '**কন্ডাক্টর কপারের সাশ্রয় (Copper Economy):** সমান পাওয়ার, সমান ভোল্টেজ, সমান দূরত্ব ও সমান লাইন লসের জন্য থ্রি-ফেজ ৩-ওয়্যার সিস্টেমে সিঙ্গেল-ফেজ ২-ওয়্যার সিস্টেমের তুলনায় মাত্র `75%` (অর্থাৎ `25%` কম) কন্ডাক্টর কপার প্রয়োজন হয়।',
          '**স্বয়ংক্রিয় ঘূর্ণায়মান চৌম্বক ক্ষেত্র (Self-Starting RMF):** ৩-ফেজ সাপ্লাই ৩-ফেজ ইন্ডাকশন মোটরের স্টেটরে দিলেই সরাসরি ঘূর্ণায়মান চৌম্বক ক্ষেত্র তৈরি হয়, তাই ৩-ফেজ মোটর **Self-Starting** (সিঙ্গেল-ফেজ মোটরের মতো অতিরিক্ত স্টার্টিং ক্যাপাসিটর বা অক্সিলিয়ারি ওয়াইন্ডিং লাগে না)।',
          '**অধিক আউটপুট রেটিং ও উচ্চতর দক্ষতা:** একই ফ্রেম সাইজের একটি থ্রি-ফেজ মেশিন (অল্টারনেটর বা মোটর) সিঙ্গেল-ফেজ মেশিনের তুলনায় প্রায় `1.5` গুণ বেশি পাওয়ার আউটপুট দেয় এবং সমান্তরাল অপারেশন ও ভোল্টেজ রেগুলেশন অনেক উন্নত হয়।'
        ]
      },
      {
        heading: 'Balanced Star (Y) & Delta (Δ) Connections — Line vs Phase Voltage, Current & 30° Phasor Shift',
        body: 'তিনটি ফেজ ওয়াইন্ডিং বা লোডকে দুটি প্রধান উপায়ে সংযুক্ত করা হয়: **Star (Y বা Wye)** এবং **Delta (Δ বা Mesh)**। বাংলাদেশের `400 V / 230 V` ডিস্ট্রিবিউশন সিস্টেমে `400 V` হলো লাইন ভোল্টেজ (`V_L`) এবং `230 V` (`≈ 400/√3`) হলো ফেজ ভোল্টেজ (`V_p`)।',
        diagram: 'fig-three-phase',
        diagramCaption: 'Fig 9.1: Balanced Three-Phase Star (Y: V_L = √3 V_p, I_L = I_p) vs. Delta (Δ: V_L = V_p, I_L = √3 I_p) Connections.',
        bullets: [
          '**স্টার (Star / Y) সংযোগের ভোল্টেজ ও কারেন্ট সম্পর্ক:** তিনটি ফেজের সমজাতীয় প্রান্ত একত্রে যুক্ত করে **Neutral Point (N)** তৈরি করা হয়। এখানে প্রতিটি লাইন সরাসরি একটি ফেজের সাথে সিরিজে যুক্ত থাকে, তাই **Line Current = Phase Current (`I_L = I_p`)**। কিন্তু লাইন ভোল্টেজ হলো দুটি ফেজ ভোল্টেজের ফেজর বিয়োগফল (`V_RY = V_R − V_Y`), যার মান **Line Voltage = `√3 ×` Phase Voltage (`V_L = √3 V_p`)**।',
          '**স্টার সংযোগে 30° ফেজ শিফট (Positive RYB Sequence):** `V_RY = V_R − V_Y = V_p∠0° − V_p∠−120° = √3 V_p∠+30°`। অর্থাৎ ব্যালান্সড স্টারে লাইন ভোল্টেজ `V_L` সংশ্লিষ্ট ফেজ ভোল্টেজ `V_p`-কে ঠিক **`30°` লিড (Leads)** করে! (নেগেটিভ সিকুয়েন্স `RBY`-এ `30°` ল্যাগ করে)।',
          '**ডেল্টা (Delta / Δ) সংযোগের ভোল্টেজ ও কারেন্ট সম্পর্ক:** একটি ফেজের শেষ প্রান্ত পরের ফেজের শুরু প্রান্তের সাথে যুক্ত হয়ে একটি বদ্ধ ত্রিভুজ লুপ গঠন করে (কোনো নিউট্রাল পয়েন্ট নেই)। এখানে প্রতিটি ফেজ সরাসরি দুটি লাইনের মাঝে যুক্ত, তাই **Line Voltage = Phase Voltage (`V_L = V_p`)**। কিন্তু নোডে KCL প্রয়োগ করলে `I_R = I_RY − I_BR`, ফলে **Line Current = `√3 ×` Phase Current (`I_L = √3 I_p`)**।',
          '**ডেল্টা সংযোগে 30° ফেজ শিফট (Positive RYB Sequence):** `I_R = I_RY − I_BR = I_p∠0° − I_p∠+120° = √3 I_p∠−30°`। অর্থাৎ ব্যালান্সড ডেল্টায় লাইন কারেন্ট `I_L` সংশ্লিষ্ট ফেজ কারেন্ট `I_p`-কে ঠিক **`30°` ল্যাগ (Lags)** করে!',
          '**স্টার বনাম ডেল্টার ব্যবহারিক প্রয়োগ (Power Sector):** ডিস্ট্রিবিউশন ট্রান্সফরমারের সেকেন্ডারি (11 kV / 400 V) সর্বদা **Star (4-wire)** করা হয় যাতে থ্রি-ফেজ মোটরের জন্য `400 V` এবং বাসাবাড়ির সিঙ্গেল-ফেজ লোডের জন্য `230 V` (Phase-to-Neutral) — দুই ধরনের ভোল্টেজই পাওয়া যায়। আর হাই-ভোল্টেজ ট্রান্সমিশনে স্টার ওয়াইন্ডিং ব্যবহার করলে ফেজ ভোল্টেজ `[[1|√3]]` (`57.7%`) হওয়ায় ইনসুলেশন খরচ অনেক বাঁচে।',
          '**ডেল্টা সংযোগের বিশেষ সুবিধা (3rd Harmonic Trap):** ডেল্টা লুপের ভেতরে কোনো সার্কুলেটিং কারেন্ট ব্যালান্সড ফান্ডামেন্টাল ফ্রিকোয়েন্সিতে প্রবাহিত হয় না (`V_RY + V_YB + V_BR = 0`), কিন্তু ৩য় হারমোনিক (Triplen Harmonics) ডেল্টার বদ্ধ পথে আটকে থাকে ও লাইনে যেতে পারে না — তাই ডিস্ট্রিবিউশন ট্রান্সফরমারের প্রাইমারি ডেল্টা (Δ-Y) করা হয়!'
        ]
      },
      {
        heading: 'Three-Phase Active (P), Reactive (Q), Apparent (S) Power & the P_Δ = 3 P_Y Proof',
        body: 'ব্যালান্সড থ্রি-ফেজ সিস্টেমে প্রতিটি ফেজ সমান ক্ষমতা গ্রহণ করে, ফলে মোট ক্ষমতা এক ফেজের ক্ষমতার ৩ গুণ হয়। স্টার ও ডেল্টা — উভয় সংযোগেই লাইন রাশি দিয়ে লেখা ক্ষমতার সূত্র হুবহু এক!',
        bullets: [
          '**সক্রিয় ক্ষমতা (Active / True Power `P`):** প্রতি ফেজের ক্ষমতা `P_p = V_p I_p cos φ`, সুতরাং ৩ ফেজের মোট ক্ষমতা `P = 3 V_p I_p cos φ`। স্টারে (`V_p = [[V_L|√3]]`, `I_p = I_L`) এবং ডেল্টায় (`V_p = V_L`, `I_p = [[I_L|√3]]`) বসালে উভয় ক্ষেত্রেই পাওয়া যায়: `P = √3 V_L I_L cos φ` Watts।',
          '**সতর্কতা — `φ` কোন কোণ? (Massive Exam Trap!):** `P = √3 V_L I_L cos φ` সূত্রে `φ` হলো **ফেজ ভোল্টেজ (`V_p`) ও ফেজ কারেন্ট (`I_p`)-এর মধ্যবর্তী কোণ** (অর্থাৎ লোড ইম্পিড্যান্সের কোণ `θ_Z = tan^-1([[X_p|R_p]])`), কখনোই লাইন ভোল্টেজ ও লাইন কারেন্টের মধ্যবর্তী কোণ নয়!',
          '**রিঅ্যাক্টিভ ও অ্যাপারেন্ট পাওয়ার (`Q` এবং `S`):** রিঅ্যাক্টিভ পাওয়ার `Q = 3 V_p I_p sin φ = √3 V_L I_L sin φ` VAR (ইন্ডাক্টিভ লোডে `+Q`, ক্যাপাসিটিভ লোডে `−Q`)। অ্যাপারেন্ট পাওয়ার `S = 3 V_p I_p = √3 V_L I_L = √(P^2 + Q^2)` VA এবং কমপ্লেক্স পাওয়ার `S_vec = P + jQ`।',
          '**সোনালি উপপাদ্য (`P_Δ = 3 P_Y` এবং `I_L(Δ) = 3 I_L(Y)`):** একই সাপ্লাই লাইন ভোল্টেজ `V_L`-এর সাথে তিনটি অভিন্ন ইম্পিড্যান্স `Z_p` স্টারে যুক্ত করলে `I_p(Y) = [[V_L|√3 Z_p]]`, ফলে `P_Y = 3 I_p(Y)^2 R_p = [[V_L^2 R_p|Z_p^2]]`। কিন্তু একই তিনটি ইম্পিড্যান্স ডেল্টায় যুক্ত করলে `I_p(Δ) = [[V_L|Z_p]]`, ফলে `P_Δ = 3 I_p(Δ)^2 R_p = [[3 V_L^2 R_p|Z_p^2]] = 3 P_Y`! এবং ডেল্টা লাইন কারেন্ট `I_L(Δ) = √3 [[V_L|Z_p]] = 3 I_L(Y)`!',
          '**স্টার-ডেল্টা স্টার্টারের মূলনীতি (Motor Control Application):** ৩-ফেজ ইন্ডাকশন মোটর স্টার্ট করার সময় স্টারে চালালে স্টার্টিং কারেন্ট ও স্টার্টিং টর্ক ডেল্টার তুলনায় `[[1|3]]` (এক-তৃতীয়াংশ) কমে যায় (`I_st(Y) = [[1|3]] I_st(Δ)`), যা হাই ইনরাশ কারেন্ট থেকে মোটর ও লাইনকে সুরক্ষা দেয়!',
          '**পাওয়ার ফ্যাক্টর কারেকশন ক্যাপাসিটর ব্যাংক (`C_Y = 3 C_Δ`):** একই রিঅ্যাক্টিভ পাওয়ার `Q_C` সরবরাহ করতে ডেল্টা-সংযুক্ত ক্যাপাসিটর ব্যাংকে প্রতি ফেজে যে ক্যাপাসিট্যান্স `C_Δ` লাগে, স্টারে তার ৩ গুণ ক্যাপাসিট্যান্স (`C_Y = 3 C_Δ`) লাগে! কারণ ডেল্টায় প্রতিটি ক্যাপাসিটর `√3` গুণ বেশি ভোল্টেজ (`V_L`) পায় এবং `Q_C ∝ V^2` হওয়ায় প্রতি মাইক্রোফ্যারাডে ৩ গুণ বেশি kVAR দেয়। তাই ৩-ফেজ ক্যাপাসিটর ব্যাংক সর্বদা ডেল্টায় সংযুক্ত করা হয়!'
        ]
      },
      {
        heading: 'Two-Wattmeter Method for 3-Phase Power & Power Factor Measurement (Guaranteed BCS/PGCB Topic)',
        body: 'ব্লন্ডেলের উপপাদ্য (Blondel\'s Theorem) অনুযায়ী `N`-ওয়্যার সিস্টেমে মোট ক্ষমতা পরিমাপের জন্য ন্যূনতম `N − 1` টি ওয়াটমিটার লাগে। তাই ৩-ফেজ ৩-ওয়্যার সিস্টেমে (ব্যালান্সড বা আনব্যালান্সড, স্টার বা ডেল্টা — যেকোনো লোডের জন্য) মাত্র **২টি ওয়াটমিটার (`W_1` ও `W_2`)** দিয়েই সম্পূর্ণ সক্রিয় ক্ষমতা মাপা যায়।',
        bullets: [
          '**সার্কিট সংযোগ ব্যবস্থা:** দুটি ওয়াটমিটারের কারেন্ট কয়েল (CC) যেকোনো দুটি লাইনে (ধরা যাক `R` ও `B` লাইন) সিরিজে বসানো হয় এবং উভয় ওয়াটমিটারের প্রেশার/ভোল্টেজ কয়েল (PC) নিজ নিজ লাইন থেকে তৃতীয় কমন লাইন (`Y` লাইন)-এর সাথে সংযুক্ত করা হয়।',
          '**তাৎক্ষণিক ক্ষমতা থেকে সার্বজনীন প্রমাণ (`P = W_1 + W_2`):** `p_inst = v_RY i_R + v_BY i_B = (v_R − v_Y) i_R + (v_B − v_Y) i_B = v_R i_R + v_B i_B − v_Y(i_R + i_B)`। ৩-ওয়্যার সিস্টেমে KCL অনুযায়ী `i_R + i_Y + i_B = 0 ⇒ −(i_R + i_B) = i_Y`। সুতরাং `p_inst = v_R i_R + v_Y i_Y + v_B i_B` = মোট তাৎক্ষণিক ক্ষমতা! অতএব যেকোনো ব্যালান্সড বা আনব্যালান্সড ৩-ওয়্যার লোডে `P_total = W_1 + W_2`!',
          '**ব্যালান্সড ল্যাগিং লোডে `W_1` ও `W_2`-এর ফর্মুলা:** RYB ফেজ সিকুয়েন্স ও ল্যাগিং কোণ `φ`-এর জন্য `V_RY` এবং `I_R`-এর মধ্যবর্তী কোণ হলো `(30° − φ)` এবং `V_BY` ও `I_B`-এর মধ্যবর্তী কোণ হলো `(30° + φ)`। সুতরাং: `W_1 = V_L I_L cos(30° − φ)` এবং `W_2 = V_L I_L cos(30° + φ)`।',
          '**মোট সক্রিয় ও রিঅ্যাক্টিভ ক্ষমতা নির্ণয়:** যোগ করলে `W_1 + W_2 = V_L I_L [cos(30° − φ) + cos(30° + φ)] = 2 V_L I_L cos 30° cos φ = √3 V_L I_L cos φ = P`। বিয়োগ করলে `W_1 − W_2 = V_L I_L [cos(30° − φ) − cos(30° + φ)] = 2 V_L I_L sin 30° sin φ = V_L I_L sin φ`। অতএব রিঅ্যাক্টিভ পাওয়ার `Q = √3 (W_1 − W_2)` VAR!',
          '**পাওয়ার ফ্যাক্টর নির্ণয়ের মাস্টার সূত্র (`tan φ`):** `[[Q|P]] = tan φ = [[√3 (W_1 − W_2)|W_1 + W_2]]` এবং পাওয়ার ফ্যাক্টর `cos φ = cos[tan^-1(√3 [[W_1 − W_2|W_1 + W_2]])]`। মনে রাখবেন: `P = W_1 + W_2` ব্যালান্সড ও আনব্যালান্সড উভয় লোডের জন্য সত্য, কিন্তু `tan φ`-এর এই সূত্রটি **কেবল ব্যালান্সড লোডের** জন্য প্রযোজ্য!',
          '**লিডিং পাওয়ার ফ্যাক্টরে (Leading PF) সূক্ষ্ম পরিবর্তন:** লোড যদি ক্যাপাসিটিভ (Leading PF, অর্থাৎ `−φ`) হয়, তবে `W_1` ও `W_2`-এর ভূমিকা অদলবদল হয়: `W_1 = V_L I_L cos(30° + φ)` এবং `W_2 = V_L I_L cos(30° − φ)` (ফলে `W_2 > W_1` হয় এবং `tan φ = −√3 [[W_1 − W_2|W_1 + W_2]]`)।'
        ]
      },
      {
        heading: 'Effect of Load Power Factor on Wattmeter Readings (W₁ & W₂) & Negative Reading Correction',
        body: 'লোডের পাওয়ার ফ্যাক্টর `1.0` (Unity) থেকে কমে `0` (Zero)-এর দিকে গেলে দুটি ওয়াটমিটারের পাঠ কীভাবে পরিবর্তিত হয়, তা BCS ও BUET-এর MCQ এবং ভাইভার সবচেয়ে প্রিয় টপিক।',
        bullets: [
          '**কেস ১ — ইউনিটি পাওয়ার ফ্যাক্টর (`φ = 0°, cos φ = 1`):** `W_1 = V_L I_L cos 30° = [[√3|2]] V_L I_L` এবং `W_2 = V_L I_L cos 30° = [[√3|2]] V_L I_L`। অর্থাৎ **দুটি ওয়াটমিটার সমান ও ধনাত্মক পাঠ দেয় (`W_1 = W_2 = [[P|2]]`)**।',
          '**কেস ২ — পাওয়ার ফ্যাক্টর `0.866` ল্যাগিং (`φ = 30°`):** `W_1 = V_L I_L cos 0° = V_L I_L` এবং `W_2 = V_L I_L cos 60° = 0.5 V_L I_L`। অর্থাৎ **একটি ওয়াটমিটারের পাঠ অপরটির ঠিক দ্বিগুণ (`W_1 = 2 W_2`)**! (BUET-এর ক্লাসিক MCQ!)।',
          '**কেস ৩ — পাওয়ার ফ্যাক্টর `0.5` ল্যাগিং (`φ = 60°`):** `W_1 = V_L I_L cos(−30°) = [[√3|2]] V_L I_L = P` এবং `W_2 = V_L I_L cos 90° = 0`! অর্থাৎ **একটি ওয়াটমিটার শূন্য (`0`) পাঠ দেয় এবং অপরটি একাই সম্পূর্ণ ক্ষমতা (`P`) পরিমাপ করে**!',
          '**কেস ৪ — পাওয়ার ফ্যাক্টর `0.5`-এর কম (`60° < φ < 90°, 0 < cos φ < 0.5`):** তখন `(30° + φ) > 90°` হওয়ায় `cos(30° + φ)` ঋণাত্মক হয়! ফলে ২য় ওয়াটমিটারের কাঁটা শূন্যের নিচে (Backward/Negative) চলে যেতে চায়।',
          '**নেগেটিভ রিডিং সংশোধন পদ্ধতি (Reversing Pressure Coil):** `W_2` নেগেটিভ হলে এর **প্রেশার কয়েল (Pressure/Voltage Coil) অথবা কারেন্ট কয়েল (যেকোনো একটি, দুটি নয়!)**-এর সংযোগ উল্টে দিয়ে আপস্কেল পাঠ নেওয়া হয় এবং অঙ্কে বসানোর সময় তার আগে **মাইনাস চিহ্ন (`−W_2`)** বসাতে হয়। তখন `P = W_1 − |W_2|` এবং `W_1 − W_2 = W_1 + |W_2|` হয়!',
          '**কেস ৫ — জিরো পাওয়ার ফ্যাক্টর (`φ = 90°, cos φ = 0`, Pure Inductive/Capacitive):** `W_1 = V_L I_L cos(−60°) = +0.5 V_L I_L` এবং `W_2 = V_L I_L cos 120° = −0.5 V_L I_L`। অর্থাৎ **দুটি ওয়াটমিটার সমান কিন্তু বিপরীত চিহ্নের পাঠ দেয় (`W_1 = −W_2`)**, ফলে মোট সক্রিয় ক্ষমতা `P = W_1 + W_2 = 0 W`!'
        ]
      },
      {
        heading: 'Unbalanced 3-Phase Loads (4-Wire Neutral Current I_N) & 3-Wire Neutral Shift',
        body: 'বাস্তব ডিস্ট্রিবিউশন নেটওয়ার্কে (যেমন আবাসিক এলাকা) তিনটি ফেজে লোড কখনোই হুবহু সমান থাকে না; এই আনব্যালান্সড (Unbalanced) অবস্থার বিশ্লেষণ DESCO, DPDC ও BREB ইঞ্জিনিয়ারদের দৈনন্দিন কাজের অংশ।',
        bullets: [
          '**আনব্যালান্সড ৪-ওয়্যার স্টার সিস্টেম (Neutral Wire Present):** নিউট্রাল তার থাকায় তিনটি ফেজ একে অপরের থেকে স্বাধীন থাকে এবং প্রতিটি ফেজ ভোল্টেজ `V_R = V_p∠0°`, `V_Y = V_p∠−120°`, `V_B = V_p∠+120°` স্থির থাকে। প্রতি ফেজের কারেন্ট আলাদাভাবে ওহমের সূত্র দিয়ে বের করা হয়: `I_R = [[V_R|Z_R]]`, `I_Y = [[V_Y|Z_Y]]`, `I_B = [[V_B|Z_B]]`।',
          '**নিউট্রাল কারেন্ট (`I_N`) নির্ণয়:** নোডে KCL অনুযায়ী নিউট্রাল তারে প্রবাহিত কারেন্ট হলো তিনটি লাইন কারেন্টের **ফেজর যোগফল (Phasor Sum)**: `I_N = I_R + I_Y + I_B`। ব্যালান্সড লোডে `I_N = 0` হয়, কিন্তু আনব্যালান্সড লোডে `I_N ≠ 0` হয়। মনে রাখবেন: এটি কখনোই সাধারণ গাণিতিক যোগফল নয়, বরং রেক্ট্যাঙ্গুলার (`a + jb`) আকারে যোগ করতে হয়!',
          '**আনব্যালান্সড ৪-ওয়্যারে মোট ক্ষমতা ও ওয়াটমিটার:** প্রতিটি ফেজের ক্ষমতা আলাদা বের করে যোগ করতে হয়: `P = P_R + P_Y + P_B = V_R I_R cos φ_R + V_Y I_Y cos φ_Y + V_B I_B cos φ_B`। যেহেতু `N = 4` ওয়্যার, তাই ব্লন্ডেলের উপপাদ্য অনুযায়ী আনব্যালান্সড ৪-ওয়্যার লোডে মোট ক্ষমতা মাপতে **৩টি ওয়াটমিটার (`4 − 1 = 3`)** লাগে (২টি ওয়াটমিটার কাজ করবে না!)।',
          '**আনব্যালান্সড ৩-ওয়্যার স্টার সিস্টেম — ফ্লোটিং নিউট্রাল শিফট (Millman\'s Theorem):** যদি নিউট্রাল তার বিচ্ছিন্ন হয়ে যায় (Open Neutral Fault!), তবে লোডের স্টার পয়েন্ট `O′` আর সাপ্লাই নিউট্রাল `O`-এর সাথে সমান বিভবে থাকে না। মিলম্যানের উপপাদ্য অনুযায়ী নিউট্রাল শিফট ভোল্টেজ: `V_N′N = [[V_R Y_R + V_Y Y_Y + V_B Y_B|Y_R + Y_Y + Y_B]]`। এর ফলে হালকা লোডযুক্ত ফেজে অতিরিক্ত ভোল্টেজ (Overvoltage) পড়ে বাসাবাড়ির যন্ত্রপাতি পুড়ে যেতে পারে!',
          '**আনব্যালান্সড ডেল্টা লোড বিশ্লেষণ:** আনব্যালান্সড ডেল্টায় তিনটি ফেজ ভোল্টেজ `V_RY, V_YB, V_BR` লাইনের সাথে সরাসরি যুক্ত থাকায় স্থির থাকে। প্রথমে ফেজ কারেন্টগুলো (`I_RY = [[V_RY|Z_RY]]`, ইত্যাদি) বের করে তারপর KCL দিয়ে লাইন কারেন্ট (`I_R = I_RY − I_BR`, `I_Y = I_YB − I_RY`, `I_B = I_BR − I_YB`) বের করতে হয় — এখানে `I_L = √3 I_p` প্রযোজ্য নয়!',
          '**ওপেন-ডেল্টা (V-V) সংযোগ ক্ষমতা:** ডেল্টা-ডেল্টা ট্রান্সফরমার ব্যাংকের একটি ইউনিট নষ্ট হয়ে গেলে বাকি ২টি ইউনিট ওপেন-ডেল্টা (V-V) হিসেবে `3`-ফেজ সাপ্লাই চালু রাখতে পারে, তবে মোট ব্যাংক ক্ষমতা কমে মূল ক্ষমতার **`[[1|√3]] = 57.7%`** হয়ে যায় (যদিও ২টি ট্রান্সফরমারের রেটিং ছিল `66.7%`, অর্থাৎ ইউটিলাইজেশন ফ্যাক্টর `86.6%`)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Star (Y) vs. Delta (Δ) Balanced Three-Phase Connection Master Table',
        headers: ['Property / Parameter', 'Star (Y / Wye) Connection', 'Delta (Δ / Mesh) Connection'],
        rows: [
          ['Physical Structure', 'Three similar ends joined at common Neutral (N)', 'End of one phase joined to start of next (closed mesh)'],
          ['Neutral Wire Availability', 'Yes (Supports 3-Phase 4-Wire: 400 V & 230 V)', 'No Neutral (3-Phase 3-Wire system only)'],
          ['Line vs Phase Voltage', 'V_L = √3 V_p  (V_p = V_L / √3 = 0.577 V_L)', 'V_L = V_p  (Full line voltage across each phase)'],
          ['Voltage Phase Shift (RYB)', 'V_L leads corresponding V_p by 30°', 'V_L and V_p are identical (0° shift)'],
          ['Line vs Phase Current', 'I_L = I_p  (Line current equals phase current)', 'I_L = √3 I_p  (I_p = I_L / √3 = 0.577 I_L)'],
          ['Current Phase Shift (RYB)', 'I_L and I_p are identical (0° shift)', 'I_L lags corresponding I_p by 30°'],
          ['Balanced 3-Phase Power', 'P = √3 V_L I_L cos φ = 3 V_p I_p cos φ', 'P = √3 V_L I_L cos φ = 3 V_p I_p cos φ'],
          ['Same-Z Power & Current Ratio', 'P_Y = V_L² R_p / Z_p²  (Reference = 1×)', 'P_Δ = 3 P_Y  and  I_L(Δ) = 3 I_L(Y)  (3× higher!)'],
          ['Insulation & Grid Applications', 'HV transmission & Distribution secondary (saves insulation)', 'LV heavy motors, Distribution primary (traps 3rd harmonics), PF Capacitor Banks']
        ]
      },
      {
        title: 'Two-Wattmeter Readings (W₁, W₂) vs. Load Power Factor (cos φ) Master Chart (Lagging PF)',
        headers: ['Phase Angle (φ)', 'Power Factor (cos φ)', 'W₁ = V_L I_L cos(30° − φ)', 'W₂ = V_L I_L cos(30° + φ)', 'Key Observation & Exam Fact'],
        rows: [
          ['φ = 0°', 'cos φ = 1.0 (Unity)', '+0.866 V_L I_L', '+0.866 V_L I_L', 'W₁ = W₂ = P/2 (Both equal & positive)'],
          ['φ = 30° lag', 'cos φ = 0.866 lag', '+1.000 V_L I_L', '+0.500 V_L I_L', 'W₁ = 2 W₂ (One reading is exactly double the other!)'],
          ['φ = 45° lag', 'cos φ = 0.707 lag', '+0.966 V_L I_L', '+0.259 V_L I_L', 'Both positive; W₁ > W₂ (W₁/W₂ ≈ 3.73)'],
          ['φ = 60° lag', 'cos φ = 0.500 lag', '+0.866 V_L I_L', '0 (Zero!)', 'W₂ = 0; W₁ alone reads total power P'],
          ['60° < φ < 90°', '0 < cos φ < 0.5 lag', 'Positive (+)', 'Negative (−)', 'W₂ deflects backward → Reverse pressure coil & subtract!'],
          ['φ = 90° lag', 'cos φ = 0 (Pure L)', '+0.500 V_L I_L', '−0.500 V_L I_L', 'W₁ = −W₂ (Equal & opposite) ⇒ Total P = 0 W'],
          ['φ = −60° lead', 'cos φ = 0.500 lead', '0 (Zero!)', '+0.866 V_L I_L', 'Roles swap for Leading PF: W₁ = 0 and W₂ = P'],
          ['General Relation', 'Balanced Lagging PF', 'W₁ + W₂ = P = √3 V_L I_L cos φ', 'W₁ − W₂ = Q/√3 = V_L I_L sin φ', 'tan φ = √3 (W₁ − W₂)/(W₁ + W₂)']
        ]
      },
      {
        title: '3-Phase Power Measurement (Blondel\'s Theorem) & Unbalanced / Special Systems Vault',
        headers: ['System / Measurement Method', 'Minimum Wattmeters', 'Applicability Condition', 'Key Formula / Diagnostic Fact'],
        rows: [
          ['Blondel\'s General Theorem', 'N − 1 wattmeters', 'Any N-wire polyphase system', 'Total P = algebraic sum of (N − 1) wattmeters'],
          ['One-Wattmeter Method', '1 wattmeter', 'ONLY Balanced 3-phase (with accessible neutral)', 'P_total = 3 × W_phase (Cannot measure unbalanced load)'],
          ['Two-Wattmeter Method', '2 wattmeters', 'ANY 3-Phase 3-Wire (Balanced OR Unbalanced, Y or Δ)', 'P = W₁ + W₂ always; tan φ formula ONLY if balanced'],
          ['Three-Wattmeter Method', '3 wattmeters', 'Unbalanced 3-Phase 4-Wire (with Neutral)', 'P = W_R + W_Y + W_B (Required when I_N ≠ 0)'],
          ['Balanced 4-Wire Star', 'I_N = 0 A', 'Z_R = Z_Y = Z_B and balanced source', 'Neutral carries zero current (only fundamental)'],
          ['Unbalanced 4-Wire Star', 'I_N ≠ 0 A', 'Different impedances across R, Y, B phases', 'I_N = I_R + I_Y + I_B (Phasor sum, NOT scalar sum!)'],
          ['3-Phase PF Capacitor Bank', 'C_Y = 3 C_Δ', 'Same Q_C at same line voltage V_L', 'Delta needs 1/3 capacitance per phase compared to Star'],
          ['Open-Delta (V-V) Bank', '57.7% capacity', 'One transformer removed from Δ-Δ bank', 'Capacity = (1/√3) × Δ-Δ rating; Utilization = 86.6%']
        ]
      }
    ],
    formulas: [
      {
        name: 'Balanced Star (Y) Voltage & Current Relations',
        eq: 'V_L = √3 V_p  (V_L leads V_p by 30° in RYB)   |   I_L = I_p'
      },
      {
        name: 'Balanced Delta (Δ) Voltage & Current Relations',
        eq: 'V_L = V_p   |   I_L = √3 I_p  (I_L lags I_p by 30° in RYB)'
      },
      {
        name: 'Balanced 3-Phase Active, Reactive & Apparent Power',
        eq: 'P = √3 V_L I_L cos φ = 3 V_p I_p cos φ  |  Q = √3 V_L I_L sin φ  |  S = √3 V_L I_L = √(P^2 + Q^2)'
      },
      {
        name: 'Same-Impedance Delta vs Star Power & Line Current Ratio',
        eq: 'P_Δ = 3 P_Y   |   I_L(Δ) = 3 I_L(Y)   (for identical 3 impedances across same V_L)'
      },
      {
        name: 'Two-Wattmeter Individual Readings (Balanced Lagging PF)',
        eq: 'W_1 = V_L I_L cos(30° − φ)   |   W_2 = V_L I_L cos(30° + φ)'
      },
      {
        name: 'Two-Wattmeter Total Active & Reactive Power',
        eq: 'P = W_1 + W_2   |   Q = √3 (W_1 − W_2)   (Keep negative sign if W_2 coil was reversed!)'
      },
      {
        name: 'Two-Wattmeter Phase Angle & Power Factor',
        eq: 'tan φ = √3 [[W_1 − W_2|W_1 + W_2]]   ⇒   cos φ = cos[tan^-1(√3 [[W_1 − W_2|W_1 + W_2]])]'
      },
      {
        name: 'Blondel\'s Theorem & Unbalanced 4-Wire Neutral Current',
        eq: 'Min Wattmeters = N − 1   |   I_N = I_R + I_Y + I_B  (Vector / Phasor Sum)'
      },
      {
        name: 'Unbalanced 3-Wire Floating Neutral Shift (Millman\'s Theorem)',
        eq: 'V_N′N = [[V_R Y_R + V_Y Y_Y + V_B Y_B|Y_R + Y_Y + Y_B]]'
      },
      {
        name: '3-Phase Capacitor Bank Rating & Delta-vs-Star Capacitance',
        eq: 'Q_C = P(tan φ_1 − tan φ_2)   |   C_Δ = [[Q_C|3 ω V_L^2]]   |   C_Y = 3 C_Δ'
      }
    ],
    workedExamples: [
      {
        title: 'Balanced Star (Y) Inductive Load — Complete Phasor & Power Analysis',
        problem: 'Three identical coils, each having resistance R = 12 Ω and inductive reactance X_L = 16 Ω, are connected in Star (Y) across a balanced 400 V, 50 Hz, 3-phase supply. Calculate: (a) phase voltage V_p, (b) phase impedance Z_p, (c) line current I_L, (d) power factor cos φ, and (e) active (P), reactive (Q), and apparent (S) powers.',
        diagram: 'fig-three-phase',
        diagramCaption: 'Balanced 3-phase Star connection where V_p = 400/√3 = 230.94 V and I_L = I_p = 11.55 A.',
        steps: 'Given Data:\nV_L = 400 V,  R_p = 12 Ω,  X_L = 16 Ω (Star connection)\n\nStep 1 (Phase Voltage V_p):\nFormula: V_p = [[V_L|√3]]\nV_p = [[400|√3]] = [[400|1.73205]] = ==230.94 V==\n\nStep 2 (Phase Impedance Z_p & Power Factor):\nZ_p = √(R_p^2 + X_L^2) = √(12^2 + 16^2) = √(144 + 256) = √400 = ==20 Ω==\ncos φ = [[R_p|Z_p]] = [[12|20]] = ==0.6 lagging==   (sin φ = [[16|20]] = 0.8)\n\nStep 3 (Phase Current & Line Current):\nI_p = [[V_p|Z_p]] = [[230.94|20]] = 11.547 A\nIn Star connection, I_L = I_p = ==11.55 A==\n\nStep 4 (Active Power P, Reactive Power Q & Apparent Power S):\nP = √3 V_L I_L cos φ = 1.73205 × 400 × 11.547 × 0.6 = 4800 W = ==4.8 kW==\n(Exact Verification: P = 3 I_p^2 R_p = 3 × [[400^2|3 × 20^2]] × 12 = 400 × 12 = 4800 W ✓)\nQ = √3 V_L I_L sin φ = 1.73205 × 400 × 11.547 × 0.8 = 6400 VAR = ==6.4 kVAR==\nS = √3 V_L I_L = 1.73205 × 400 × 11.547 = 8000 VA = ==8.0 kVA==\n\nAnswer: V_p = ==230.94 V==, Z_p = ==20 Ω==, I_L = ==11.55 A==, PF = ==0.6 lagging==, P = ==4.8 kW==, Q = ==6.4 kVAR==, S = ==8.0 kVA==.',
        shortcut: 'স্টারে `I_p^2 = [[V_L^2|3 Z_p^2]]` হওয়ায় `P_Y = 3 I_p^2 R_p = [[V_L^2 R_p|Z_p^2]]` — অর্থাৎ `√3` ছাড়াই ১ সেকেন্ডে নির্ভুল `P_Y = [[400^2 × 12|400]] = 4800 W`!'
      },
      {
        title: 'Same Three Coils Reconnected in Delta (Δ) — Proof & Numerical Verification of P_Δ = 3 P_Y',
        problem: 'The same three coils of Example 1 (each 12 + j16 Ω) are reconnected in Delta (Δ) across the same 400 V, 50 Hz, 3-phase supply. Find phase current I_p, line current I_L, total active power P_Δ, and apparent power S_Δ, and compare with Star values.',
        steps: 'Given Data:\nV_L = 400 V,  Z_p = 12 + j16 Ω ⇒ |Z_p| = 20 Ω,  cos φ = 0.6 lagging (Delta connection)\n\nStep 1 (Phase Voltage & Phase Current):\nIn Delta connection, V_p = V_L = 400 V\nI_p = [[V_p|Z_p]] = [[400|20]] = ==20 A==\n\nStep 2 (Line Current I_L):\nFormula: I_L = √3 I_p\nI_L = 1.73205 × 20 = ==34.64 A==\nComparison: [[I_L(Δ)|I_L(Y)]] = [[34.64|11.547]] = ==3.0== (Exact 3× increase!)\n\nStep 3 (Total Active Power P_Δ & Apparent Power S_Δ):\nP_Δ = 3 I_p^2 R_p = 3 × 20^2 × 12 = 3 × 400 × 12 = 14,400 W = ==14.4 kW==\nCheck via Line Formula: P_Δ = √3 × 400 × 34.641 × 0.6 = 14,400 W ✓\nS_Δ = √3 V_L I_L = 1.73205 × 400 × 34.641 = 24,000 VA = ==24.0 kVA==\n\nStep 4 (Power Comparison):\n[[P_Δ|P_Y]] = [[14.4 kW|4.8 kW]] = ==3==  ⇒  P_Δ = ==3 P_Y== (Verified!)\n\nAnswer: I_p = ==20 A==, I_L = ==34.64 A==, P_Δ = ==14.4 kW== (3 × P_Y), S_Δ = ==24.0 kVA==.',
        shortcut: 'স্টার থেকে ডেল্টায় বদলালে প্রতিটি ফেজ `√3` গুণ ভোল্টেজ পায়, ফলে ফেজ কারেন্ট `√3` গুণ, লাইন কারেন্ট `3` গুণ এবং পাওয়ার `3` গুণ হয়!'
      },
      {
        title: 'Two-Wattmeter Method — Positive Readings (P, Q, Power Factor & Line Current)',
        problem: 'Two wattmeters connected to measure the power input to a balanced 3-phase, 400 V inductive load read W_1 = 2000 W and W_2 = 500 W. Calculate: (a) total active power P, (b) total reactive power Q, (c) load power factor cos φ, and (d) line current I_L.',
        steps: 'Given Data:\nW_1 = 2000 W,  W_2 = 500 W,  V_L = 400 V (Balanced lagging load)\n\nStep 1 (Total Active Power P):\nP = W_1 + W_2 = 2000 + 500 = ==2500 W (2.5 kW)==\n\nStep 2 (Total Reactive Power Q):\nQ = √3 (W_1 − W_2) = 1.73205 × (2000 − 500) = 1.73205 × 1500 = ==2598.08 VAR==\n\nStep 3 (Phase Angle φ & Power Factor cos φ):\nFormula: tan φ = √3 [[W_1 − W_2|W_1 + W_2]]\ntan φ = √3 [[2000 − 500|2000 + 500]] = 1.73205 × [[1500|2500]] = 1.73205 × 0.6 = 1.03923\nφ = tan^-1(1.03923) = ==46.10°==\ncos φ = cos(46.10°) = ==0.6934 lagging==\n\nStep 4 (Line Current I_L):\nFormula: P = √3 V_L I_L cos φ  ⇒  I_L = [[P|√3 V_L cos φ]]\nI_L = [[2500|1.73205 × 400 × 0.6934]] = [[2500|480.40]] = ==5.204 A==\n(Cross-check via S = √(P^2 + Q^2) = √(2500^2 + 2598.08^2) = 3605.55 VA ⇒ I_L = [[3605.55|400√3]] = 5.204 A ✓)\n\nAnswer: P = ==2500 W==, Q = ==2598.08 VAR==, PF = ==0.6934 lagging==, I_L = ==5.204 A==.',
        shortcut: 'দ্রুত যাচাই: যেহেতু `W_1` ও `W_2` উভয়ই ধনাত্মক এবং `W_2 > 0`, তাই পাওয়ার ফ্যাক্টর অবশ্যই `0.5` ও `1.0`-এর মাঝে থাকবে (`0.6934` ✓)!'
      },
      {
        title: 'Two-Wattmeter Method — Reversed Pressure Coil Trap (Negative W₂ Reading!)',
        problem: 'In a two-wattmeter test on a lightly loaded 3-phase induction motor, W_1 reads 5000 W, while W_2 reads 1000 W ONLY AFTER reversing its pressure-coil connections. Determine total active power P, reactive power Q, phase angle φ, and load power factor cos φ.',
        steps: 'Given Data:\nW_1 = +5000 W\nW_2 = ==−1000 W==  (CRITICAL: Negative sign because pressure coil had to be reversed!)\n\nStep 1 (Total Active Power P):\nP = W_1 + W_2 = 5000 + (−1000) = ==4000 W (4.0 kW)==\n\nStep 2 (Total Reactive Power Q):\nQ = √3 (W_1 − W_2) = 1.73205 × [5000 − (−1000)] = 1.73205 × 6000 = ==10,392.3 VAR==\n\nStep 3 (Phase Angle φ & Power Factor cos φ):\nFormula: tan φ = √3 [[W_1 − W_2|W_1 + W_2]]\ntan φ = √3 [[5000 − (−1000)|5000 + (−1000)]] = 1.73205 × [[6000|4000]] = 1.73205 × 1.5 = 2.59808\nφ = tan^-1(2.59808) = ==68.95°==\ncos φ = cos(68.95°) = ==0.3592 lagging==\n\nVerification: Since cos φ = 0.3592 < 0.5 (φ > 60°), the negative reading of W_2 is 100% physically consistent!\n\nAnswer: P = ==4000 W==, Q = ==10.39 kVAR==, φ = ==68.95°==, PF = ==0.3592 lagging==.',
        shortcut: 'প্রশ্নে "after reversing pressure/potential coil" লেখা থাকলেই চোখ বন্ধ করে `W_2`-এর আগে মাইনাস (`−`) বসান; ফলে `W_1 + W_2` বিয়োগ হবে এবং `W_1 − W_2` যোগ হবে!'
      },
      {
        title: 'Unbalanced 3-Phase 4-Wire Star Load — Phasor Neutral Current (I_N) & Total Power',
        problem: 'A balanced 3-phase 4-wire RYB supply with phase voltage V_p = 240 V feeds an unbalanced purely resistive Star load: R_R = 12 Ω, R_Y = 24 Ω, and R_B = 24 Ω. Calculate the three line currents, the neutral current I_N (magnitude and angle), and total active power P.',
        steps: 'Given Data:\nV_R = 240∠0° V,  V_Y = 240∠−120° V,  V_B = 240∠+120° V\nR_R = 12 Ω,  R_Y = 24 Ω,  R_B = 24 Ω\n\nStep 1 (Individual Phase/Line Currents in Polar & Rectangular Form):\nI_R = [[240∠0°|12]] = 20∠0° A = 20 + j0 A\nI_Y = [[240∠−120°|24]] = 10∠−120° A = 10(cos(−120°) + j sin(−120°)) = −5 − j8.660 A\nI_B = [[240∠+120°|24]] = 10∠+120° A = 10(cos(120°) + j sin(120°)) = −5 + j8.660 A\n\nStep 2 (Neutral Current I_N = Phasor Sum of Line Currents):\nFormula: I_N = I_R + I_Y + I_B\nReal part: 20 − 5 − 5 = +10 A\nImaginary part: 0 − 8.660 + 8.660 = 0 A\n∴ I_N = 10 + j0 = ==10∠0° A==\n\nStep 3 (Total Active Power P):\nP = P_R + P_Y + P_B = 240(20) + 240(10) + 240(10) = 4800 + 2400 + 2400 = ==9600 W (9.6 kW)==\n\nAnswer: I_R = ==20∠0° A==, I_Y = ==10∠−120° A==, I_B = ==10∠+120° A==, I_N = ==10∠0° A==, P = ==9.6 kW==.',
        shortcut: 'সুপার শর্টকাট: `I_Y` ও `I_B` সমান (`10 A`) হওয়ায় তারা `10∠0°`-কে ব্যালান্স করে দেয়; ফলে অতিরিক্ত `(20 − 10) = 10∠0° A` সরাসরি নিউট্রাল দিয়ে প্রবাহিত হয়!'
      }
    ],
    setterTraps: [
      'Trap 1 — Reversed Pressure Coil Sign Error: টু-ওয়াটমিটার অঙ্কে "after reversing pressure coil connections" বলা থাকলে W₂-কে অবশ্যই ঋণাত্মক (−W₂) নিতে হবে। অনেকেই ধনাত্মক বসিয়ে P ও tan φ উভয়ই ভুল করে ফেলেন!',
      'Trap 2 — What Angle is φ in P = √3 V_L I_L cos φ?: এই সূত্রে φ হলো ফেজ ভোল্টেজ V_p ও ফেজ কারেন্ট I_p-এর মধ্যবর্তী কোণ (অর্থাৎ লোড ইম্পিড্যান্স কোণ), লাইন ভোল্টেজ V_L ও লাইন কারেন্ট I_L-এর মধ্যবর্তী কোণ নয় (যাদের কোণ স্টারে 30° + φ)!',
      'Trap 3 — Two-Wattmeter PF Formula on Unbalanced Load: P = W₁ + W₂ যেকোনো ব্যালান্সড বা আনব্যালান্সড ৩-ওয়্যার লোডের জন্য সত্য, কিন্তু tan φ = √3 (W₁ − W₂)/(W₁ + W₂) সূত্রটি শুধুমাত্র ব্যালান্সড ৩-ফেজ লোডের জন্য প্রযোজ্য!',
      'Trap 4 — Star vs Delta 30° Lead/Lag Confusion: পজিটিভ (RYB) সিকুয়েন্সে স্টারে V_L, V_p-কে 30° LEAD করে; আর ডেল্টায় I_L, I_p-কে 30° LAG করে। নেগেটিভ (RBY) সিকুয়েন্সে চিহ্ন উল্টে যায়।',
      'Trap 5 — Scalar Sum for Neutral Current I_N: আনব্যালান্সড ৪-ওয়্যার লোডে I_N = I_R + I_Y + I_B হলো ভেক্টর/ফেজর যোগফল, সাধারণ বীজগাণিতিক যোগফল নয়! যেমন 10 A, 10 A, 10 A রেজিস্টিভ ব্যালান্সড লোডে I_N = 0 A, 30 A নয়!',
      'Trap 6 — Capacitor Bank C_Δ vs C_Y: একই kVAR দিতে ডেল্টায় ক্যাপাসিট্যান্স কম লাগে (C_Δ = C_Y / 3), স্টারে ৩ গুণ বেশি লাগে (C_Y = 3 C_Δ)। পরীক্ষার্থীরা প্রায়ই ৩ দিয়ে গুণ-ভাগের দিক উল্টে ফেলেন!'
    ],
    uncommonFramework: 'থ্রি-ফেজ সার্কিটের যেকোনো আনকমন অঙ্ক (যৌগিক স্টার+ডেল্টা লোড, লাইন ইম্পিড্যান্সসহ ফিডার, বা আনব্যালান্সড লোড) এলে ৪টি সোনালি ধাপে সমাধান করুন: (১) ব্যালান্সড সার্কিটে একাধিক ডেল্টা লোড থাকলে প্রথমে Z_Y = Z_Δ/3 দিয়ে সব লোডকে সমতুল্য স্টারে রূপান্তর করে Single-Phase Equivalent Circuit (Per-Phase Analysis) আঁকুন — এতে লাইন ইম্পিড্যান্স সরাসরি সিরিজে চলে আসে! (২) এক ফেজের ভোল্টেজ V_p = V_L/√3 নিয়ে এক ফেজের কারেন্ট I_p (= I_L) ও ক্ষমতা P_p বের করুন। (৩) মোট থ্রি-ফেজ ক্ষমতা = 3 × P_p এবং মোট কমপ্লেক্স পাওয়ার S_total = S_load1 + S_load2 (কখনোই কারেন্ট সরাসরি যোগ করবেন না, P-এর সাথে P এবং Q-এর সাথে Q যোগ করুন!)। (৪) প্রতিটি উত্তরের পাশে Lagging/Leading ও একক (kW, kVAR, kVA, A) স্পষ্টভাবে লিখুন।'
    ,
    mcqs: [
      {
        q: 'In a balanced 3-phase Star (Y) connected system with positive phase sequence (RYB), the line voltage V_L is related to phase voltage V_p by:',
        options: ['V_L = V_p and in phase', 'V_L = √3 V_p and V_L leads V_p by 30°', 'V_L = √3 V_p and V_L lags V_p by 30°', 'V_L = V_p / √3 and leads by 30°'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Derivation: V_RY = V_R − V_Y = V_p∠0° − V_p∠−120° = ==√3 V_p ∠+30°==.\nThus, in Star (RYB), V_L = √3 V_p and V_L leads V_p by ==30°==.'
      },
      {
        q: 'In a balanced 3-phase Delta (Δ) connected system with positive phase sequence (RYB), the line current I_L is related to phase current I_p by:',
        options: ['I_L = I_p', 'I_L = √3 I_p and I_L leads I_p by 30°', 'I_L = √3 I_p and I_L lags I_p by 30°', 'I_L = I_p / √3 and lags by 30°'],
        ans: 2,
        examTag: 'BPDB / DESCO AE',
        tag: 'BPDB / DESCO AE',
        exp: 'Derivation: I_R = I_RY − I_BR = I_p∠0° − I_p∠+120° = ==√3 I_p ∠−30°==.\nThus, in Delta (RYB), I_L = √3 I_p and I_L lags I_p by ==30°==.'
      },
      {
        q: 'Three identical resistors connected in Star across a 400 V, 3-phase supply consume 12 kW. If the same three resistors are reconnected in Delta across the same supply, the total power consumed will be:',
        options: ['4 kW', '12 kW', '20.78 kW', '36 kW'],
        ans: 3,
        examTag: 'BCS Technical & BUET AE',
        tag: 'BCS Technical & BUET AE',
        exp: 'Formula: For identical impedances across the same V_L, P_Δ = 3 P_Y\nStep 1: P_Δ = 3 × 12 kW = ==36 kW==.'
      },
      {
        q: 'What is the phase voltage of a standard 400 V (line-to-line), 3-phase, 4-wire Star-connected distribution system?',
        options: ['400 V', '230.94 V', '692.82 V', '200 V'],
        ans: 1,
        examTag: 'DPDC / BREB AE',
        tag: 'DPDC / BREB AE',
        exp: 'Given Data: V_L = 400 V (Star)\nFormula: V_p = [[V_L|√3]]\nStep 1: V_p = [[400|1.73205]] = ==230.94 V== (nominally 230 V).'
      },
      {
        q: 'In a balanced 3-phase system, the total instantaneous power p(t) delivered to a balanced load is:',
        options: ['Pulsating at twice the supply frequency (2f)', 'Pulsating at supply frequency (f)', 'Constant and independent of time', 'Zero at unity power factor'],
        ans: 2,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'Concept: The 2ωt pulsating components of the three phases are 120° apart and sum to zero.\n∴ p(t) = 3 V_p I_p cos φ = ==Constant (independent of time)==.'
      },
      {
        q: 'In the formula P = √3 V_L I_L cos φ for a balanced 3-phase load, the angle φ represents the phase angle between:',
        options: ['Line voltage and line current', 'Phase voltage and phase current', 'Line voltage and phase voltage', 'Two adjacent line voltages'],
        ans: 1,
        examTag: 'BUET AE Classic Concept',
        tag: 'BUET AE Classic Concept',
        exp: 'Concept: Power factor cos φ is determined by the load impedance Z_p = R_p + jX_p.\nTherefore, φ is ALWAYS the angle between ==Phase Voltage (V_p) and Phase Current (I_p)==.'
      },
      {
        q: 'In the two-wattmeter method on a balanced 3-phase load, if BOTH wattmeters read identical positive values (W₁ = W₂), the load power factor is:',
        options: ['0.5 lagging', '0.707 lagging', '0.866 lagging', '1.0 (Unity)'],
        ans: 3,
        examTag: 'PGCB / BPDB / BREB AE',
        tag: 'PGCB / BPDB / BREB AE',
        exp: 'Formula: tan φ = √3 [[W_1 − W_2|W_1 + W_2]]\nWhen W_1 = W_2: tan φ = 0 ⇒ φ = 0° ⇒ cos φ = ==1.0 (Unity)==.'
      },
      {
        q: 'In the two-wattmeter method on a balanced lagging 3-phase load, if one wattmeter reads ZERO (W₂ = 0) and the other reads positive (W₁ > 0), what is the power factor?',
        options: ['0.0', '0.5 lagging', '0.707 lagging', '0.866 lagging'],
        ans: 1,
        examTag: 'BCS Technical & DESCO AE',
        tag: 'BCS Technical & DESCO AE',
        exp: 'Formula: tan φ = √3 [[W_1 − 0|W_1 + 0]] = √3\nStep 1: φ = tan^-1(√3) = 60°\nStep 2: cos φ = cos 60° = ==0.5 lagging==.'
      },
      {
        q: 'In the two-wattmeter method on a balanced lagging 3-phase load, if one wattmeter reads EXACTLY DOUBLE the other (W₁ = 2 W₂, both positive), what is the power factor?',
        options: ['0.5 lagging', '0.707 lagging', '0.866 lagging', '0.95 lagging'],
        ans: 2,
        examTag: 'BUET AE Favorite!',
        tag: 'BUET AE Favorite!',
        exp: 'Given Data: W_1 = 2 W_2\nFormula: tan φ = √3 [[W_1 − W_2|W_1 + W_2]]\nStep 1: tan φ = √3 [[2 W_2 − W_2|2 W_2 + W_2]] = √3 [[1|3]] = [[1|√3]]\nStep 2: φ = 30° ⇒ cos φ = cos 30° = ==0.866 lagging==.'
      },
      {
        q: 'In the two-wattmeter method, if the two wattmeters read equal magnitudes with OPPOSITE signs (W₁ = −W₂), the load power factor is:',
        options: ['1.0', '0.5', '0.866', '0 (Zero — Purely Reactive)'],
        ans: 3,
        examTag: 'BPDB / EGCB AE',
        tag: 'BPDB / EGCB AE',
        exp: 'Step 1: P = W_1 + W_2 = W_1 − W_1 = 0 W\nStep 2: tan φ = √3 [[2 W_1|0]] = ∞ ⇒ φ = 90° ⇒ cos φ = ==0 (Purely Reactive)==.'
      },
      {
        q: 'When the lagging power factor of a balanced 3-phase load drops below 0.5 (cos φ < 0.5), the second wattmeter W₂ gives a negative deflection. How is its reading correctly measured?',
        options: ['Reverse BOTH current coil and pressure coil', 'Reverse EITHER the pressure coil OR the current coil and treat the reading as negative', 'Disconnect the neutral wire', 'Multiply W₁ by 2'],
        ans: 1,
        examTag: 'BCS Technical & PGCB AE',
        tag: 'BCS Technical & PGCB AE',
        exp: 'Concept: Reversing BOTH coils keeps torque negative! Reversing ONLY ONE coil (usually the pressure coil) reverses torque to upscale, and the reading must be entered as ==negative (−W_2)==.'
      },
      {
        q: 'Two wattmeters connected to a balanced 3-phase load read W₁ = 10 kW and W₂ = −2 kW (after reversing pressure coil). What are the total active power P and reactive power Q?',
        options: ['P = 12 kW, Q = 13.86 kVAR', 'P = 8 kW, Q = 20.78 kVAR', 'P = 8 kW, Q = 13.86 kVAR', 'P = 12 kW, Q = 20.78 kVAR'],
        ans: 1,
        examTag: 'BUET / DPDC AE',
        tag: 'BUET / DPDC AE',
        exp: 'Given Data: W_1 = 10 kW, W_2 = −2 kW\nStep 1: P = W_1 + W_2 = 10 + (−2) = ==8 kW==\nStep 2: Q = √3 (W_1 − W_2) = 1.73205 × (10 − (−2)) = 1.73205 × 12 = ==20.78 kVAR==.'
      },
      {
        q: 'According to Blondel\'s Theorem, what is the minimum number of wattmeters required to measure total power in an UNBALANCED 3-phase, 4-wire system?',
        options: ['1', '2', '3', '4'],
        ans: 2,
        examTag: 'BCS Technical & NESCO AE',
        tag: 'BCS Technical & NESCO AE',
        exp: 'Formula: Blondel\'s Theorem states minimum wattmeters = N − 1.\nFor a 4-wire system (N = 4): Minimum wattmeters = 4 − 1 = ==3==.'
      },
      {
        q: 'A balanced 3-phase, 400 V load draws a line current of 10 A at 0.8 lagging power factor. What is the total active power consumed?',
        options: ['3.20 kW', '4.00 kW', '5.54 kW', '6.93 kW'],
        ans: 2,
        examTag: 'BREB / WZPDCL AE',
        tag: 'BREB / WZPDCL AE',
        exp: 'Given Data: V_L = 400 V, I_L = 10 A, cos φ = 0.8\nFormula: P = √3 V_L I_L cos φ\nStep 1: P = 1.73205 × 400 × 10 × 0.8 = 5542.6 W = ==5.54 kW==.'
      },
      {
        q: 'For the same line voltage and same reactive power (kVAR) rating, how is the per-phase capacitance of a Star-connected capacitor bank (C_Y) related to a Delta-connected capacitor bank (C_Δ)?',
        options: ['C_Y = C_Δ', 'C_Y = √3 C_Δ', 'C_Y = 3 C_Δ', 'C_Y = C_Δ / 3'],
        ans: 2,
        examTag: 'PGCB / DESCO / BUET AE',
        tag: 'PGCB / DESCO / BUET AE',
        exp: 'Formula: Q_C(Δ) = 3 ω C_Δ V_L^2   and   Q_C(Y) = 3 ω C_Y ([[V_L|√3]])^2 = ω C_Y V_L^2\nEquating Q_C(Y) = Q_C(Δ): ω C_Y V_L^2 = 3 ω C_Δ V_L^2 ⇒ ==C_Y = 3 C_Δ==.'
      },
      {
        q: 'A balanced 3-phase Star-connected load has phase impedance Z_p = 10∠30° Ω across a 400 V supply. What is the line current magnitude?',
        options: ['40.0 A', '23.09 A', '69.28 A', '13.33 A'],
        ans: 1,
        examTag: 'BPDB / APSCL AE',
        tag: 'BPDB / APSCL AE',
        exp: 'Given Data: V_L = 400 V, |Z_p| = 10 Ω (Star)\nStep 1: V_p = [[400|√3]] = 230.94 V\nStep 2: I_L = I_p = [[V_p||Z_p|]] = [[230.94|10]] = ==23.09 A==.'
      },
      {
        q: 'If a balanced 3-phase Delta-connected load has per-phase impedance Z_Δ = (15 + j24) Ω, what is the equivalent Star-connected per-phase impedance Z_Y?',
        options: ['(45 + j72) Ω', '(5 + j8) Ω', '(8.66 + j13.86) Ω', '(15 + j24) Ω'],
        ans: 1,
        examTag: 'BCS Technical & BUET AE',
        tag: 'BCS Technical & BUET AE',
        exp: 'Formula: For balanced loads, Z_Y = [[Z_Δ|3]]\nStep 1: Z_Y = [[15 + j24|3]] = ==(5 + j8) Ω==.'
      },
      {
        q: 'In a balanced 3-phase 4-wire Star system supplying linear sinusoidal loads, what is the current flowing in the neutral wire?',
        options: ['√3 I_L', '3 I_L', 'Zero (0 A)', 'I_L / √3'],
        ans: 2,
        examTag: 'BREB / DPDC AE',
        tag: 'BREB / DPDC AE',
        exp: 'Formula: I_N = I_R + I_Y + I_B = I∠0° + I∠−120° + I∠+120° = ==0 A==.'
      },
      {
        q: 'Two wattmeters connected to measure power in a balanced 3-phase lagging circuit read W₁ = 1500 W and W₂ = 500 W. What is the value of tan φ?',
        options: ['0.500', '0.866', '1.000', '1.732'],
        ans: 1,
        examTag: 'Petrobangla / PGCB AE',
        tag: 'Petrobangla / PGCB AE',
        exp: 'Given Data: W_1 = 1500 W, W_2 = 500 W\nFormula: tan φ = √3 [[W_1 − W_2|W_1 + W_2]]\nStep 1: tan φ = √3 [[1500 − 500|1500 + 500]] = √3 × [[1000|2000]] = [[√3|2]] = ==0.866== (φ = 40.89°, cos φ = 0.756).'
      },
      {
        q: 'If one transformer of a 300 kVA Delta-Delta (Δ-Δ) 3-phase transformer bank is removed for repair, what maximum 3-phase kVA load can the remaining two transformers supply in Open-Delta (V-V) configuration?',
        options: ['200 kVA', '173.2 kVA', '150 kVA', '259.8 kVA'],
        ans: 1,
        examTag: 'PGCB / BPDB / DESCO AE',
        tag: 'PGCB / BPDB / DESCO AE',
        exp: 'Formula: Open-Delta (V-V) capacity = [[1|√3]] × S_(Δ-Δ) = 0.57735 × S_(Δ-Δ)\nStep 1: S_(V-V) = [[300|√3]] = ==173.2 kVA== (57.7% of original Δ-Δ rating).'
      }
    ],
    written: [
      {
        q: 'Derive the exact line-to-phase voltage and current relationships (including 30° phase shifts) for both balanced Star (Y) and Delta (Δ) three-phase systems with positive phase sequence (RYB). Hence prove that total balanced power is P = √3 V_L I_L cos φ in BOTH connections.',
        marks: 10,
        diagram: 'fig-three-phase',
        diagramCaption: 'Balanced Star (Y) and Delta (Δ) 3-phase configurations with line and phase quantities.',
        framework: '1. Define balanced RYB phasors (0°, −120°, +120°) → 2. Star derivation (V_RY = V_R − V_Y = √3 V_p∠+30°, I_L = I_p) → 3. Delta derivation (I_R = I_RY − I_BR = √3 I_p∠−30°, V_L = V_p) → 4. Prove P = √3 V_L I_L cos φ for both.',
        modelAnswer: 'Step 1 (Star / Y Connection Derivation):\nLet the three balanced phase voltages (RYB sequence) be:\nV_R = V_p∠0°,   V_Y = V_p∠−120°,   V_B = V_p∠+120°\nSince each line is in series with its phase winding:\nI_L = ==I_p==\nApplying KVL between lines R and Y:\nV_RY = V_R − V_Y = V_p(1 + j0) − V_p(−0.5 − j0.866)\n     = V_p(1.5 + j0.866) = √3 V_p ([[√3|2]] + j[[1|2]]) = ==√3 V_p ∠+30°==\n∴ In Star: ==V_L = √3 V_p== (V_L leads V_p by ==30°==) and ==I_L = I_p==.\n\nStep 2 (Delta / Δ Connection Derivation):\nEach phase is directly connected across two lines, so:\nV_L = ==V_p==\nLet the three balanced phase currents be:\nI_RY = I_p∠0°,   I_YB = I_p∠−120°,   I_BR = I_p∠+120°\nApplying KCL at node R:\nI_R = I_RY − I_BR = I_p(1 + j0) − I_p(−0.5 + j0.866)\n    = I_p(1.5 − j0.866) = √3 I_p ([[√3|2]] − j[[1|2]]) = ==√3 I_p ∠−30°==\n∴ In Delta: ==I_L = √3 I_p== (I_L lags I_p by ==30°==) and ==V_L = V_p==.\n\nStep 3 (Proof of Identical Power Equation P = √3 V_L I_L cos φ):\nTotal 3-phase active power = 3 × Power per phase = 3 V_p I_p cos φ.\n• For Star: Substitute V_p = [[V_L|√3]] and I_p = I_L:\n  P_Y = 3 ([[V_L|√3]]) I_L cos φ = ==√3 V_L I_L cos φ==\n• For Delta: Substitute V_p = V_L and I_p = [[I_L|√3]]:\n  P_Δ = 3 V_L ([[I_L|√3]]) cos φ = ==√3 V_L I_L cos φ== (Proved).'
      },
      {
        q: 'With a neat phasor explanation, derive the Two-Wattmeter formulas W_1 = V_L I_L cos(30° − φ), W_2 = V_L I_L cos(30° + φ), P = W_1 + W_2, Q = √3(W_1 − W_2), and tan φ = √3 [[W_1 − W_2|W_1 + W_2]] for a balanced lagging 3-phase load. Summarize the readings at cos φ = 1, 0.5, < 0.5, and 0.',
        marks: 10,
        framework: '1. Define current & pressure coils of W₁ (line R, V_RY) and W₂ (line B, V_BY) → 2. Compute phasor angles (30° − φ) and (30° + φ) → 3. Add and subtract W₁, W₂ using trig identities → 4. Derive tan φ → 5. Discuss the 4 PF cases.',
        modelAnswer: 'Step 1 (Connection & Phasor Angles for Balanced Lagging Load):\nConnect current coils of W_1 in line R (current I_R) and W_2 in line B (current I_B), with both pressure coils tied to common line Y.\nTake V_R = V_p∠0°, V_Y = V_p∠−120°, V_B = V_p∠+120°.\nFor a balanced lagging load (angle φ):\nI_R = I_L∠−φ,   I_B = I_L∠(120° − φ)\nLine voltages across pressure coils:\nV_RY = V_R − V_Y = V_L∠+30°\nV_BY = V_B − V_Y = V_L∠+90°\n\nPhase angle between V_BY and I_B:\nθ_1 = (120° − φ) − 90° = 30° − φ\nPhase angle between V_RY and I_R:\nθ_2 = 30° − (−φ) = 30° + φ\nHence, labeling the two wattmeter readings W_1 (line B) and W_2 (line R):\nW_1 = ==V_L I_L cos(30° − φ)==\nW_2 = ==V_L I_L cos(30° + φ)==\n\nStep 2 (Sum & Difference — Active Power P and Reactive Power Q):\nSum: W_1 + W_2 = V_L I_L [cos(30° − φ) + cos(30° + φ)]\nUsing cos(A − B) + cos(A + B) = 2 cos A cos B:\nW_1 + W_2 = 2 V_L I_L cos 30° cos φ = 2 V_L I_L ([[√3|2]]) cos φ = ==√3 V_L I_L cos φ = P==\n\nDifference: W_1 − W_2 = V_L I_L [cos(30° − φ) − cos(30° + φ)]\nUsing cos(A − B) − cos(A + B) = 2 sin A sin B:\nW_1 − W_2 = 2 V_L I_L sin 30° sin φ = 2 V_L I_L ([[1|2]]) sin φ = V_L I_L sin φ\nMultiplying by √3:\n∴ Q = √3 V_L I_L sin φ = ==√3 (W_1 − W_2)==\n\nStep 3 (Power Factor Formula):\n[[Q|P]] = tan φ = ==√3 [[W_1 − W_2|W_1 + W_2]]==\n\nStep 4 (Effect of Power Factor on Readings):\n• cos φ = 1 (φ = 0°): W_1 = W_2 = +[[P|2]] (equal & positive).\n• cos φ = 0.5 (φ = 60°): W_2 = 0; W_1 reads total power P.\n• 0 < cos φ < 0.5 (60° < φ < 90°): W_2 is negative (reverse pressure coil & subtract).\n• cos φ = 0 (φ = 90°): W_1 = −W_2 (equal & opposite; total P = 0).'
      },
      {
        q: 'Prove that three identical impedances draw 3 times more active power when connected in Delta than in Star across the same 3-phase supply (P_Δ = 3 P_Y). Next, a 400 V, 3-phase induction motor delivers 17 kW shaft output at 85% efficiency and 0.8 lagging power factor. Calculate: (a) electrical input power, (b) line current I_L, and (c) the readings of two wattmeters W_1 and W_2.',
        marks: 10,
        framework: '1. Algebraic proof of P_Δ = 3 P_Y → 2. Compute P_in = P_out / η → 3. Find I_L from √3 V_L I_L cos φ → 4. Solve W₁ + W₂ = P_in and W₁ − W₂ = (P_in tan φ)/√3 simultaneously.',
        modelAnswer: 'Part (a) — Proof of P_Δ = 3 P_Y:\nLet each of the three identical impedances be Z_p = R_p + jX_p across line voltage V_L.\n• In Star (Y): V_p(Y) = [[V_L|√3]] ⇒ I_p(Y) = [[V_L|√3 Z_p]]\n  P_Y = 3 I_p(Y)^2 R_p = 3 ([[V_L^2|3 Z_p^2]]) R_p = [[V_L^2 R_p|Z_p^2]]\n• In Delta (Δ): V_p(Δ) = V_L ⇒ I_p(Δ) = [[V_L|Z_p]]\n  P_Δ = 3 I_p(Δ)^2 R_p = [[3 V_L^2 R_p|Z_p^2]] = ==3 P_Y== (Proved).\n\nPart (b) — Motor Numerical Solution:\nGiven Data:\nV_L = 400 V,  P_out = 17 kW,  η = 85% = 0.85,  cos φ = 0.8 lagging\n\nStep 1 (Electrical Input Power P_in):\nP_in = [[P_out|η]] = [[17 kW|0.85]] = ==20 kW (20,000 W)==\n\nStep 2 (Line Current I_L):\nI_L = [[P_in|√3 V_L cos φ]] = [[20,000|1.73205 × 400 × 0.8]] = [[20,000|554.26]] = ==36.08 A==\n\nStep 3 (Two-Wattmeter Readings W_1 and W_2):\nSince cos φ = 0.8 ⇒ φ = 36.87°, sin φ = 0.6, tan φ = [[0.6|0.8]] = 0.75\nEquation (1): W_1 + W_2 = P_in = 20,000 W\nEquation (2): tan φ = √3 [[W_1 − W_2|W_1 + W_2]] ⇒ W_1 − W_2 = [[20,000 × 0.75|√3]] = [[15,000|1.73205]] = 8660.25 W\n\nAdding (1) & (2): 2 W_1 = 28,660.25 ⇒ W_1 = ==14,330.13 W (14.33 kW)==\nSubtracting (2) from (1): 2 W_2 = 11,339.75 ⇒ W_2 = ==5,669.87 W (5.67 kW)==\n\nAnswer: P_in = ==20 kW==, I_L = ==36.08 A==, W_1 = ==14.33 kW==, W_2 = ==5.67 kW==.'
      },
      {
        q: 'Why are 3-phase power factor correction capacitor banks almost universally connected in Delta (Δ) rather than Star (Y)? Derive the exact relationship C_Y = 3 C_Δ, and calculate the required per-phase capacitance in both Delta and Star to supply 30 kVAR at 400 V, 50 Hz.',
        marks: 8,
        framework: '1. Express reactive power Q_C for Delta and Star banks → 2. Equate Q_C to prove C_Y = 3 C_Δ → 3. Explain cost/size advantage & voltage rating trade-off → 4. Compute C_Δ and C_Y at 400 V, 50 Hz.',
        modelAnswer: 'Step 1 (Derivation of C_Y = 3 C_Δ):\nFor a balanced 3-phase capacitor bank at line voltage V_L and angular frequency ω = 2πf:\n• In Delta (Δ): Voltage across each capacitor V_p = V_L.\n  Q_C(Δ) = 3 × [[V_p^2|X_C(Δ)]] = 3 ω C_Δ V_L^2\n• In Star (Y): Voltage across each capacitor V_p = [[V_L|√3]].\n  Q_C(Y) = 3 × [[(V_L/√3)^2|X_C(Y)]] = 3 ω C_Y [[V_L^2|3]] = ω C_Y V_L^2\n\nFor the same total reactive power Q_C(Y) = Q_C(Δ):\nω C_Y V_L^2 = 3 ω C_Δ V_L^2\n∴ ==C_Y = 3 C_Δ==   or   ==C_Δ = [[C_Y|3]]== (Proved).\n\nEngineering Reason: Delta connection requires only ONE-THIRD the capacitance per phase compared to Star for the same kVAR compensation, making low/medium-voltage capacitor banks compact and economical (at very high voltages, Star is sometimes chosen to reduce capacitor dielectric voltage stress to V_L/√3).\n\nStep 2 (Calculation for Q_C = 30 kVAR at 400 V, 50 Hz):\nGiven Data: Q_C = 30,000 VAR,  V_L = 400 V,  f = 50 Hz ⇒ ω = 2π(50) = 314.159 rad/s\n\nFor Delta Connection:\nC_Δ = [[Q_C|3 ω V_L^2]] = [[30,000|3 × 314.159 × 400^2]] = [[30,000|1.50796 × 10^8]] = 1.9894 × 10^-4 F = ==198.94 μF==\n\nFor Star Connection:\nC_Y = 3 C_Δ = 3 × 198.94 μF = ==596.83 μF==\n\nAnswer: C_Δ = ==198.94 μF per phase==, C_Y = ==596.83 μF per phase==.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Two-Port Networks (Z, Y, h, ABCD Parameters), Graph Theory & BCS Technical 200 Written Circuits Master Guide
  // =========================================================================
  {
    id: 'eee-cir-ch10-twoport-bcs-written',
    title: 'Chapter 10: Two-Port Networks (Z, Y, h, ABCD Parameters), Graph Theory & BCS Technical 200 Written Circuits Master Guide',
    textbook: 'Alexander & Sadiku (Ch. 19: Two-Port Networks) • Chakrabarti / Van Valkenburg (Network Analysis) • B.L. Theraja • BCS Technical EEE 200 Written (Paper I) & BUET/PGCB AE Master Blueprint',
    basicsBn: 'ইলেকট্রনিক্সের BJT/FET অ্যাম্প্লিফায়ার, কমিউনিকেশন ফিল্টার এবং পাওয়ার সিস্টেমের হাই-ভোল্টেজ ট্রান্সমিশন লাইন — সবকিছুকেই একটি ‘ব্ল্যাক-বক্স’ টু-পোর্ট নেটওয়ার্ক (Two-Port Network) হিসেবে মডেল করা হয়, যার একটি ইনপুট পোর্ট (V₁, I₁) এবং একটি আউটপুট পোর্ট (V₂, I₂) থাকে। এই অধ্যায়ে চারটি প্রধান প্যারামিটার সেট — Open-Circuit Impedance (Z), Short-Circuit Admittance (Y), Hybrid (h — BJT মডেলিং) এবং Transmission (ABCD — ট্রান্সমিশন লাইন মডেলিং) — এদের রেসিপ্রোসিটি (Reciprocity), সিমেট্রি (Symmetry), T/π নেটওয়ার্ক ও ইন্টারকানেকশন (Series, Parallel, Cascade) নিয়ম ধাপে ধাপে সাজানো হয়েছে। এর সাথে যুক্ত করা হয়েছে নেটওয়ার্ক গ্রাফ থিওরি (Twigs = n − 1, Links = b − n + 1, Cut-set ও Tie-set) এবং BCS Technical EEE 200 Written (Paper I: Circuits) ও BUET/PGCB AE পরীক্ষায় কমন না পড়লেও ৭০%+ নম্বর নিশ্চিত করার পূর্ণাঙ্গ মাস্টার স্ট্র্যাটেজি ও ফর্মুলা ভল্ট।',
    sections: [
      {
        heading: 'Two-Port Network Fundamentals: Z (Open-Circuit Impedance) & Y (Short-Circuit Admittance) Parameters',
        body: 'একটি লিনিয়ার টু-পোর্ট নেটওয়ার্কে ৪টি টার্মিনাল রাশি থাকে: ইনপুট ভোল্টেজ ও কারেন্ট (`V_1, I_1`) এবং আউটপুট ভোল্টেজ ও কারেন্ট (`V_2, I_2`)। স্ট্যান্ডার্ড কনভেনশন অনুযায়ী উভয় কারেন্ট `I_1` ও `I_2` নেটওয়ার্কের **ভেতরে প্রবেশ করে** (কেবল ABCD প্যারামিটারে আউটপুট কারেন্ট বেরিয়ে যাওয়া `−I_2` হিসেবে ধরা হয়)।',
        diagram: 'fig-two-port',
        diagramCaption: 'Fig 10.1: General Linear Two-Port Network showing Port-1 (V₁, I₁), Port-2 (V₂, I₂), and Reciprocity / Symmetry Criteria.',
        bullets: [
          '**Z-প্যারামিটার (Open-Circuit Impedance Parameters):** এখানে কারেন্টগুলো (`I_1, I_2`) স্বাধীন চলক এবং ভোল্টেজগুলো (`V_1, V_2`) নির্ভরশীল চলক। সমীকরণ: `V_1 = Z_11 I_1 + Z_12 I_2` এবং `V_2 = Z_21 I_1 + Z_22 I_2`। প্রতিটি প্যারামিটারের একক হলো **Ohm (Ω)**।',
          '**Z-প্যারামিটারের ওপেন-সার্কিট সংজ্ঞা:** পোর্ট-২ ওপেন (`I_2 = 0`) করে পাই `Z_11 = [[V_1|I_1]]` (Input Driving-Point Impedance) এবং `Z_21 = [[V_2|I_1]]` (Forward Transfer Impedance)। পোর্ট-১ ওপেন (`I_1 = 0`) করে পাই `Z_12 = [[V_1|I_2]]` (Reverse Transfer Impedance) এবং `Z_22 = [[V_2|I_2]]` (Output Driving-Point Impedance)।',
          '**Y-প্যারামিটার (Short-Circuit Admittance Parameters):** এখানে ভোল্টেজগুলো (`V_1, V_2`) স্বাধীন চলক এবং কারেন্টগুলো (`I_1, I_2`) নির্ভরশীল চলক। সমীকরণ: `I_1 = Y_11 V_1 + Y_12 V_2` এবং `I_2 = Y_21 V_1 + Y_22 V_2`। প্রতিটি প্যারামিটারের একক হলো **Siemens (S বা mho ℧)**।',
          '**Y-প্যারামিটারের শর্ট-সার্কিট সংজ্ঞা:** পোর্ট-২ শর্ট (`V_2 = 0`) করে পাই `Y_11 = [[I_1|V_1]]` এবং `Y_21 = [[I_2|V_1]]`। পোর্ট-১ শর্ট (`V_1 = 0`) করে পাই `Y_12 = [[I_1|V_2]]` এবং `Y_22 = [[I_2|V_2]]`।',
          '**Z ও Y ম্যাট্রিক্সের বিপরীত সম্পর্ক (`[Y] = [Z]^-1`):** যদি `Δ_Z = Z_11 Z_22 − Z_12 Z_21 ≠ 0` হয়, তবে `Y_11 = [[Z_22|Δ_Z]]`, `Y_12 = −[[Z_12|Δ_Z]]`, `Y_21 = −[[Z_21|Δ_Z]]`, `Y_22 = [[Z_11|Δ_Z]]`। মনে রাখবেন: সাধারণভাবে `Y_11 ≠ [[1|Z_11]]` — এটিই সবচেয়ে বড় MCQ ট্র্যাপ!',
          '**কখন Z বা Y বিদ্যমান থাকে না? (BUET Concept Trap):** একটি একক সিরিজ ইম্পিড্যান্স `Z`-এর জন্য `I_1 = −I_2` বাধ্যতামূলক হওয়ায় `I_2 = 0` করলে `I_1 = 0` হয়ে যায় — ফলে এর **Z-প্যারামিটার অস্তিত্বহীন (Does not exist)**, কেবল Y ও ABCD আছে! ঠিক উল্টোভাবে, একটি একক শান্ট অ্যাডমিট্যান্স `Y`-এর **Y-প্যারামিটার অস্তিত্বহীন**, কিন্তু Z ও ABCD আছে! আর একটি Ideal Transformer-এর Z বা Y কোনোটাই নেই — কেবল h, g ও ABCD আছে!'
        ]
      },
      {
        heading: 'Hybrid (h) Parameters for BJT Modeling & Transmission (ABCD) Parameters for Power Lines',
        body: 'ইলেকট্রনিক্সে ট্রানজিস্টরের ইনপুট কারেন্ট ও আউটপুট ভোল্টেজ একসাথে মাপা সহজ বলে **h-প্যারামিটার** এবং পাওয়ার সিস্টেমে সেন্ডিং-এন্ড (`V_S, I_S`) থেকে রিসিভিং-এন্ড (`V_R, I_R`) সম্পর্ক প্রকাশে **ABCD প্যারামিটার** বিশ্বব্যাপী ব্যবহৃত হয়।',
        bullets: [
          '**h-প্যারামিটার (Hybrid Parameters — BJT Standard):** সমীকরণ: `V_1 = h_11 I_1 + h_12 V_2` এবং `I_2 = h_21 I_1 + h_22 V_2`। একে "হাইব্রিড" (মিশ্র) বলা হয় কারণ চারটি প্যারামিটারের একক ভিন্ন ভিন্ন!',
          '**h-প্যারামিটারের সংজ্ঞা, একক ও BJT সমতুল্য:** `h_11 = [[V_1|I_1]]` (`V_2 = 0`, Short-Circuit Input Impedance — একক **Ω**, BJT-তে `h_ie`); `h_12 = [[V_1|V_2]]` (`I_1 = 0`, Open-Circuit Reverse Voltage Gain — **Dimensionless**, BJT-তে `h_re`); `h_21 = [[I_2|I_1]]` (`V_2 = 0`, Short-Circuit Forward Current Gain — **Dimensionless**, BJT-তে `h_fe = β`); `h_22 = [[I_2|V_2]]` (`I_1 = 0`, Open-Circuit Output Admittance — একক **Siemens S**, BJT-তে `h_oe`)।',
          '**ABCD / Transmission Parameters (T-Parameters):** পাওয়ার সিস্টেমে আউটপুট কারেন্ট লোডের দিকে **বাইরে বের হয়** (`I_R = −I_2`), তাই সমীকরণে মাইনাস চিহ্ন থাকে: `V_1 = A V_2 − B I_2` এবং `I_1 = C V_2 − D I_2` (পাওয়ার সিস্টেম রূপ: `V_S = A V_R + B I_R`, `I_S = C V_R + D I_R`)।',
          '**ABCD প্যারামিটারের সংজ্ঞা ও একক (PGCB / BPDB Guaranteed!):** আউটপুট ওপেন (`I_2 = 0`) করে পাই `A = [[V_1|V_2]]` (Reverse Voltage Ratio — **Dimensionless**) এবং `C = [[I_1|V_2]]` (Transfer Admittance — একক **Siemens S**)। আউটপুট শর্ট (`V_2 = 0`) করে পাই `B = −[[V_1|I_2]]` (Transfer Impedance — একক **Ohm Ω**) এবং `D = −[[I_1|I_2]]` (Reverse Current Ratio — **Dimensionless**)।',
          '**ইনভার্স হাইব্রিড (g-Parameters):** সমীকরণ: `I_1 = g_11 V_1 + g_12 I_2` এবং `V_2 = g_21 V_1 + g_22 I_2`। এটি h-ম্যাট্রিক্সের বিপরীত (`[g] = [h]^-1`) এবং প্যারালাল-সিরিজ ফিডব্যাক অ্যাম্প্লিফায়ার বিশ্লেষণে ব্যবহৃত হয়।',
          '**একক সিরিজ ইম্পিড্যান্স ও একক শান্ট অ্যাডমিট্যান্সের ABCD ম্যাট্রিক্স (Must Memorize!):** একক সিরিজ ইম্পিড্যান্স `Z`-এর ABCD ম্যাট্রিক্স = `[1, Z; 0, 1]` (শর্ট ট্রান্সমিশন লাইন মডেল!)। আর একক শান্ট অ্যাডমিট্যান্স `Y`-এর ABCD ম্যাট্রিক্স = `[1, 0; Y, 1]`। যেকোনো ল্যাডার/T/π নেটওয়ার্কের ABCD কেবল এই দুটি ম্যাট্রিক্স গুণ করেই বের করা যায়!'
        ]
      },
      {
        heading: 'Reciprocity, Symmetry, T-Network & π-Network Parameter Formulas and Conversions',
        body: 'যেকোনো লিনিয়ার, প্যাসিভ (R, L, C ও ট্রান্সফরমারযুক্ত, কোনো ডিপেন্ডেন্ট সোর্স নেই) নেটওয়ার্ক **Reciprocal** হয়; আর পোর্ট-১ ও পোর্ট-২ অদলবদল করলে নেটওয়ার্ক অপরিবর্তিত থাকলে তাকে **Symmetrical** বলে।',
        bullets: [
          '**রেসিপ্রোসিটির শর্ত (Condition for Reciprocity — 100% Exam Common):** যেকোনো প্যাসিভ লিনিয়ার বাই-ল্যাটারাল নেটওয়ার্কে: (১) `Z_12 = Z_21`, (২) `Y_12 = Y_21`, (৩) `h_12 = −h_21` (সতর্কতা: এখানে মাইনাস চিহ্ন আছে!), (৪) `g_12 = −g_21`, (৫) `AD − BC = 1` (ABCD ম্যাট্রিক্সের নির্ণায়ক = ১!)। কোনো সার্কিটে ডিপেন্ডেন্ট সোর্স (যেমন ট্রানজিস্টর বা অপ-অ্যাম্প) থাকলে সাধারণত নেটওয়ার্কটি নন-রেসিপ্রোকাল হয়।',
          '**সিমেট্রির শর্ত (Condition for Symmetry — 100% Exam Common):** ইনপুট ও আউটপুট পোর্ট প্রতিসম হলে: (১) `Z_11 = Z_22`, (২) `Y_11 = Y_22`, (৩) `Δ_h = h_11 h_22 − h_12 h_21 = 1` (অনেকেই ভুল করে `h_11 = h_22` লিখে — তা অসম্ভব কারণ একক ভিন্ন!), (৪) `Δ_g = g_11 g_22 − g_12 g_21 = 1`, (৫) `A = D`।',
          '**T-নেটওয়ার্কের সরাসরি Z-প্যারামিটার (1-Second Formula):** দুটি সিরিজ বাহু `Z_a` (বাম), `Z_b` (ডান) এবং মাঝখানের শান্ট বাহু `Z_c` হলে: `Z_11 = Z_a + Z_c`, `Z_22 = Z_b + Z_c`, এবং `Z_12 = Z_21 = Z_c`। লক্ষণীয়: `Z_a = Z_b` হলেই T-নেটওয়ার্ক সিমেট্রিক্যাল হয়।',
          '**π-নেটওয়ার্কের সরাসরি Y-প্যারামিটার (1-Second Formula):** দুটি শান্ট অ্যাডমিট্যান্স `Y_a` (বাম), `Y_b` (ডান) এবং মাঝখানের সিরিজ ব্রিজ অ্যাডমিট্যান্স `Y_c` হলে: `Y_11 = Y_a + Y_c`, `Y_22 = Y_b + Y_c`, এবং `Y_12 = Y_21 = −Y_c` (মাইনাস চিহ্ন ভুলবেন না!)।',
          '**Z থেকে ABCD এবং h রূপান্তর সূত্র (Written Exam Lifesaver):** `A = [[Z_11|Z_21]]`, `B = [[Δ_Z|Z_21]]`, `C = [[1|Z_21]]`, `D = [[Z_22|Z_21]]` (যাচাই: `AD − BC = [[Z_11 Z_22 − (Z_11 Z_22 − Z_12 Z_21)|Z_21^2]] = [[Z_12|Z_21]]`, যা রেসিপ্রোকাল হলে `= 1`!)। আর `h_11 = [[Δ_Z|Z_22]]`, `h_12 = [[Z_12|Z_22]]`, `h_21 = −[[Z_21|Z_22]]`, `h_22 = [[1|Z_22]]`।',
          '**Y থেকে h ও ABCD রূপান্তর সূত্র:** `h_11 = [[1|Y_11]]`, `h_12 = −[[Y_12|Y_11]]`, `h_21 = [[Y_21|Y_11]]`, `h_22 = [[Δ_Y|Y_11]]`। এবং `A = −[[Y_22|Y_21]]`, `B = −[[1|Y_21]]`, `C = −[[Δ_Y|Y_21]]`, `D = −[[Y_11|Y_21]]`।'
        ]
      },
      {
        heading: 'Two-Port Network Interconnections (Series, Parallel, Cascade, Series-Parallel) & Brune\'s Test',
        body: 'বড় ও জটিল সার্কিট (যেমন মাল্টি-স্টেজ অ্যাম্প্লিফায়ার, ট্রান্সমিশন লাইনের সাথে ট্রান্সফরমার, বা ফিডব্যাক নেটওয়ার্ক) বিশ্লেষণ করতে সেটিকে ছোট ছোট টু-পোর্ট ব্লকের সংযোগ হিসেবে ভেঙে ফেলা হয়।',
        bullets: [
          '**সিরিজ-সিরিজ (Series Connection) → Z-প্যারামিটার যোগ হয়:** দুটি টু-পোর্ট নেটওয়ার্ক `N_a` ও `N_b`-এর ইনপুট পোর্টগুলো সিরিজে এবং আউটপুট পোর্টগুলো সিরিজে যুক্ত থাকলে (`I_1a = I_1b = I_1`, `V_1 = V_1a + V_1b`), মোট Z-ম্যাট্রিক্স হয় `[Z] = [Z_a] + [Z_b]`।',
          '**প্যারালাল-প্যারালাল (Parallel Connection) → Y-প্যারামিটার যোগ হয়:** উভয় নেটওয়ার্কের ইনপুট পোর্টগুলো প্যারালালে এবং আউটপুট পোর্টগুলো প্যারালালে যুক্ত থাকলে (`V_1a = V_1b = V_1`, `I_1 = I_1a + I_1b`), মোট Y-ম্যাট্রিক্স হয় `[Y] = [Y_a] + [Y_b]` (যেমন ব্রিজড-T নেটওয়ার্ককে একটি T এবং একটি একক ব্রিজ রেজিস্টরের প্যারালাল ধরে মুহূর্তেই Y বের করা যায়!)।',
          '**ক্যাসকেড (Cascade / Tandem Connection) → ABCD ম্যাট্রিক্স গুণ হয়:** নেটওয়ার্ক `N_a`-এর আউটপুট সরাসরি নেটওয়ার্ক `N_b`-এর ইনপুটে যুক্ত থাকলে (`V_2a = V_1b`, `−I_2a = I_1b`), মোট ট্রান্সমিশন ম্যাট্রিক্স হলো `[T] = [T_a] × [T_b]`! সতর্কতা: ম্যাট্রিক্স গুণন কমিউটেটিভ নয় (`[T_a][T_b] ≠ [T_b][T_a]`) — তাই বাম থেকে ডানের ক্রম ঠিক রাখতে হবে!',
          '**সিরিজ-প্যারালাল ও প্যারালাল-সিরিজ সংযোগ:** ইনপুট সিরিজে ও আউটপুট প্যারালালে যুক্ত হলে **h-প্যারামিটার যোগ হয় (`[h] = [h_a] + [h_b]`)**। আর ইনপুট প্যারালালে ও আউটপুট সিরিজে যুক্ত হলে **g-প্যারামিটার যোগ হয় (`[g] = [g_a] + [g_b]`)**।',
          '**ব্রুন\'স টেস্ট (Brune\'s Test — BUET Advanced Concept):** সিরিজ বা প্যারালাল সংযোগে দুটি নেটওয়ার্ক জুড়ে দেওয়ার ফলে যদি কোনো অভ্যন্তরীণ লুপ শর্ট হয়ে পোর্ট কন্ডিশন (প্রবেশকারী কারেন্ট = নির্গত কারেন্ট) ভঙ্গ হয়, তবে সরাসরি `[Z_a] + [Z_b]` বা `[Y_a] + [Y_b]` প্রযোজ্য হয় না। এটি যাচাই করার পরীক্ষাকে **Brune\'s Test** বলে (অথবা 1:1 আইসোলেশন ট্রান্সফরমার বসিয়ে পোর্ট কন্ডিশন রক্ষা করা হয়)।',
          '**সিমেট্রিক্যাল ল্যাটিস (Symmetrical Lattice) নেটওয়ার্ক শর্টকাট:** যদি একটি ল্যাটিস নেটওয়ার্কের সিরিজ বাহু `Z_a` এবং ক্রস/ডায়াগোনাল বাহু `Z_b` হয়, তবে `Z_11 = Z_22 = [[Z_b + Z_a|2]]` এবং `Z_12 = Z_21 = [[Z_b − Z_a|2]]` — যা অল-পাস ফেজ শিফটার ও ক্রিস্টাল ফিল্টারে ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Network Graph Theory — Nodes (n), Branches (b), Twigs (n−1), Links (b−n+1), Cut-Set & Tie-Set',
        body: 'নেটওয়ার্ক গ্রাফ থিওরি (Network Topology) যেকোনো বৃহৎ বৈদ্যুতিক সার্কিটে কতগুলো স্বাধীন KCL এবং KVL সমীকরণ লিখতে হবে তা গাণিতিকভাবে নির্ধারণ করে — যা কম্পিউটার-ভিত্তিক সার্কিট সিমুলেটর (SPICE) এবং BCS/BUET MCQ-এর গুরুত্বপূর্ণ অংশ।',
        bullets: [
          '**গ্রাফ, নোড (`n`) ও ব্রাঞ্চ (`b`):** একটি সার্কিটের প্রতিটি উপাদানকে (রেজিস্টর, ইন্ডাক্টর, সোর্স ইত্যাদি) একটি সরলরেখা বা **Branch (`b`)** এবং সংযোগবিন্দুগুলোকে **Node (`n`)** দিয়ে প্রতিস্থাপন করলে নেটওয়ার্ক গ্রাফ পাওয়া যায়। ব্রাঞ্চে তীরচিহ্ন দিয়ে কারেন্টের দিক দেখালে তাকে **Oriented (Directed) Graph** বলে।',
          '**ট্রি (Tree), টুইগ (Twig) ও লিংক/কর্ড (Link/Chord):** একটি সংযুক্ত গ্রাফের এমন একটি সাব-গ্রাফ যা **সকল `n` টি নোডকে সংযুক্ত করে কিন্তু কোনো বদ্ধ লুপ (Closed Loop) তৈরি করে না**, তাকে **Tree** বলে। ট্রির অন্তর্ভুক্ত ব্রাঞ্চগুলোকে **Twigs** বলে যার সংখ্যা সর্বদা **`n − 1`**। আর ট্রির বাইরের অবশিষ্ট ব্রাঞ্চগুলোকে **Links বা Chords** বলে, যার সংখ্যা **`l = b − (n − 1) = b − n + 1`**।',
          '**স্বাধীন KCL ও KVL সমীকরণের সংখ্যা (Guaranteed Exam Fact!):** একটি সংযুক্ত গ্রাফে (1) স্বাধীন KCL (নোডাল বা ফান্ডামেন্টাল কাট-সেট) সমীকরণের সংখ্যা = টুইগের সংখ্যা = **`n − 1`**, এবং (2) স্বাধীন KVL (মেশ বা ফান্ডামেন্টাল টাই-সেট/লুপ) সমীকরণের সংখ্যা = লিংকের সংখ্যা = **`b − n + 1`**। (`k` টি বিচ্ছিন্ন অংশ থাকলে টুইগ `n − k` ও লিংক `b − n + k`)।',
          '**ফান্ডামেন্টাল টাই-সেট (Fundamental Tie-Set / f-Loop):** একটি ট্রির সাথে ঠিক **একটিমাত্র Link** এবং প্রয়োজনীয় সংখ্যক Twig মিলে যে অনন্য বদ্ধ লুপ তৈরি হয় তাকে Fundamental Tie-set বলে। প্রতিটি লিংকের জন্য একটি ফান্ডামেন্টাল টাই-সেট থাকে (মোট `b − n + 1` টি) এবং টাই-সেট ম্যাট্রিক্স `[B]` **KVL সমীকরণ** (`[B][V_b] = 0`) প্রদান করে।',
          '**ফান্ডামেন্টাল কাট-সেট (Fundamental Cut-Set / f-Cutset):** ব্রাঞ্চগুলোর ন্যূনতম যে সেটটি কেটে ফেললে গ্রাফটি ঠিক দুটি বিচ্ছিন্ন অংশে ভাগ হয়ে যায় এবং যে সেটে ঠিক **একটিমাত্র Twig** ও এক বা একাধিক Link থাকে তাকে Fundamental Cut-set বলে। মোট ফান্ডামেন্টাল কাট-সেট = `n − 1` টি এবং কাট-সেট ম্যাট্রিক্স `[Q]` **KCL সমীকরণ** (`[Q][I_b] = 0`) প্রদান করে।',
          '**ইনসিডেন্স ম্যাট্রিক্স ও কেলির সূত্র (Incidence Matrix & Cayley\'s Formula):** কমপ্লিট ইনসিডেন্স ম্যাট্রিক্স `[A_a]`-এর আকার `n × b` এবং এর **প্রতিটি কলামের যোগফল সর্বদা শূন্য (`0`)** হয় (কারণ প্রতিটি ব্রাঞ্চ এক নোড থেকে বের হয় `+1` ও অন্য নোডে ঢোকে `−1`)। রেফারেন্স নোডের সারি বাদ দিলে Reduced Incidence Matrix `[A]` (`(n−1) × b`) পাওয়া যায়। মোট সম্ভাব্য ট্রির সংখ্যা = `det([A][A]^T)`, এবং একটি সম্পূর্ণ গ্রাফ (Complete Graph `K_n`)-এর জন্য Cayley\'s Formula অনুযায়ী মোট ট্রি = **`n^(n−2)`**!'
        ]
      },
      {
        heading: 'BCS Technical EEE 200 Written (Paper I Circuits) + BUET AE Master Exam Strategy & Formula Vault',
        body: 'BCS Technical EEE (২০০ নম্বর লিখিত — Paper I-এর প্রথম বড় ব্লক Electrical Circuits) এবং BUET/PGCB/BPDB/DESCO/DPDC/BREB Assistant Engineer পরীক্ষায় কেবল উত্তর সঠিক হওয়া নয়, বরং দ্রুত পদ্ধতি নির্বাচন, পরিষ্কার ডায়াগ্রাম এবং ধাপে ধাপে উপস্থাপনার ওপরই শীর্ষ মেরিট নির্ভর করে।',
        bullets: [
          '**১০ বছরের হাই-ইল্ড টপিক ওয়েটেজ (BCS + BUET AE):** (১) Nodal/Mesh + Dependent Sources (~18%), (২) Thevenin/Norton + Maximum Power Transfer (~20% — সর্বাধিক কমন!), (৩) First-Order RL/RC Transient & Laplace (~15%), (৪) AC Phasors, Complex Power & PF Correction (~15%), (৫) Series/Parallel Resonance & Filters (~12%), (৬) 3-Phase & Two-Wattmeter (~12%), (৭) Two-Port Networks (Z/Y/h/ABCD) & Graph Theory (~8%)।',
          '**মেথড সিলেকশন ১০-সেকেন্ড রুল:** সার্কিটে নোড কম (১–২টি নন-রেফারেন্স নোড) বা অনেক প্যারালাল ব্রাঞ্চ ও কারেন্ট সোর্স থাকলে **Nodal Analysis** বেছে নিন; মেশ কম (২–৩টি) ও ভোল্টেজ সোর্স বেশি থাকলে **Mesh Analysis**; কোনো একটি লোডের মান পরিবর্তন বা সর্বোচ্চ পাওয়ার চাইলে চোখ বন্ধ করে **Thevenin Equivalent**; আর একাধিক সোর্সের ভিন্ন ফ্রিকোয়েন্সি (`DC + 50 Hz + 100 Hz`) থাকলে অবশ্যই **Superposition**!',
          '**৭০%+ পার্শিয়াল ক্রেডিট নিশ্চিত করার ৫-ধাপ ফরম্যাট (BCS Written Rule):** আনকমন বা কঠিন সার্কিটেও খাতা খালি রাখবেন না! সর্বদা এই ৫ ধাপ অনুসরণ করুন: (১) **Redraw Clean Circuit** (নোড ভোল্টেজ `V_1, V_2` ও কারেন্টের দিক `I_1, I_2` স্পষ্টভাবে চিহ্নিত করুন), (২) **State Governing Law** (যেমন "Applying KCL at Node 1..."), (৩) **Write Standard Equations** (ভগ্নাংশসহ পরিষ্কার সমীকরণ), (৪) **Substitute & Solve Step-by-Step**, (৫) **Box Final Answer with Units & Lag/Lead** (`==...==`)।',
          '**বাস্তবসম্মত স্যানিটি চেক (30-Second Error Catcher):** অঙ্ক শেষে ৩টি চেক দিন: (ক) **Power Conservation Check:** `Σ P_delivered = Σ P_absorbed` মিলছে কি? (খ) **Unit & Magnitude Check:** 400 V মোটরে কারেন্ট কি 10,000 A চলে এসেছে? (কিলোভোল্ট/মিলিঅ্যাম্পিয়ার রূপান্তর ভুল হয়েছে!), (গ) **PF & Reciprocity Check:** `cos φ` কি `0` থেকে `1`-এর মধ্যে? প্যাসিভ টু-পোর্টে কি `Z_12 = Z_21` ও `AD − BC = 1` মিলেছে?',
          '**সময় বণ্টন ও ক্যালকুলেটর মাস্টারি (fx-991EX/CW/ES Plus):** BUET ও BCS লিখিত পরীক্ষায় `COMPLEX` মোডে (`a + jb` ↔ `r∠θ`) সরাসরি ফেজর গুণ-ভাগ ও `EQN` মোডে `3×3` নোডাল/মেশ ম্যাট্রিক্স সলভ করলে প্রতি প্রশ্নে ৪–৫ মিনিট সাশ্রয় হয় এবং সাইনিং ভুল শূন্যে নেমে আসে। তবে খাতায় অবশ্যই ম্যাট্রিক্স/সমীকরণটি লিখে তারপর ক্যালকুলেটরের উত্তর বসাবেন!',
          '**চূড়ান্ত রিভিশন চেকলিস্ট (পরীক্ষার আগের রাত):** এই ৩ পার্টের (Ch 1–10) সকল `formulas` টেবিল, `setterTraps` এবং ১২×৩ = ৩৬টি `written` সমাধান চোখ বুলিয়ে গেলে Electrical Circuits-এর যেকোনো BCS Technical ও Power Sector AE পরীক্ষায় ৮৫%+ নম্বর তোলা সম্পূর্ণ বাস্তবসম্মত।'
        ]
      }
    ],
    tables: [
      {
        title: 'Two-Port Parameter Master Matrix (Z, Y, h, g, ABCD): Equations, Reciprocity, Symmetry & Interconnections',
        headers: ['Parameter Set', 'Governing Matrix Equations', 'Reciprocity Condition', 'Symmetry Condition', 'Direct Interconnection Rule'],
        rows: [
          ['Z (Open-Circuit Impedance)', 'V₁ = Z₁₁I₁ + Z₁₂I₂\nV₂ = Z₂₁I₁ + Z₂₂I₂', 'Z₁₂ = Z₂₁', 'Z₁₁ = Z₂₂', 'Series–Series: [Z] = [Z_a] + [Z_b]'],
          ['Y (Short-Circuit Admittance)', 'I₁ = Y₁₁V₁ + Y₁₂V₂\nI₂ = Y₂₁V₁ + Y₂₂V₂', 'Y₁₂ = Y₂₁', 'Y₁₁ = Y₂₂', 'Parallel–Parallel: [Y] = [Y_a] + [Y_b]'],
          ['h (Hybrid — BJT Model)', 'V₁ = h₁₁I₁ + h₁₂V₂\nI₂ = h₂₁I₁ + h₂₂V₂', 'h₁₂ = −h₂₁', 'Δ_h = h₁₁h₂₂ − h₁₂h₂₁ = 1', 'Series–Parallel: [h] = [h_a] + [h_b]'],
          ['g (Inverse Hybrid)', 'I₁ = g₁₁V₁ + g₁₂I₂\nV₂ = g₂₁V₁ + g₂₂I₂', 'g₁₂ = −g₂₁', 'Δ_g = g₁₁g₂₂ − g₁₂g₂₁ = 1', 'Parallel–Series: [g] = [g_a] + [g_b]'],
          ['ABCD (Transmission / T)', 'V₁ = AV₂ − BI₂\nI₁ = CV₂ − DI₂', 'AD − BC = 1', 'A = D', 'Cascade (Tandem): [T] = [T_a] × [T_b]'],
          ['Units of Z & Y', 'All Z_ij in Ω (Ohm)\nAll Y_ij in S (Siemens)', 'Applies to passive linear bilateral networks', 'Identical when ports 1 & 2 are swapped', '[Y] = [Z]⁻¹ (if Δ_Z ≠ 0)'],
          ['Units of h Parameters', 'h₁₁: Ω | h₁₂: unitless\nh₂₁: unitless | h₂₂: S', 'BJT active model is NON-reciprocal (h₁₂ ≠ −h₂₁)', 'Never write h₁₁ = h₂₂ (units differ!)', 'h₁₁ = h_ie, h₁₂ = h_re, h₂₁ = h_fe, h₂₂ = h_oe'],
          ['Units of ABCD Parameters', 'A: unitless | B: Ω\nC: S | D: unitless', 'Power transmission lines ALWAYS satisfy AD − BC = 1', 'Uniform transmission lines satisfy A = D', 'Matrix order matters: [T_a][T_b] ≠ [T_b][T_a]']
        ]
      },
      {
        title: 'Standard Two-Port Building Blocks — Exact Z, Y & ABCD Parameters (Instant Exam Vault)',
        headers: ['Circuit Topology', 'Z-Parameters [Z₁₁, Z₁₂; Z₂₁, Z₂₂]', 'Y-Parameters [Y₁₁, Y₁₂; Y₂₁, Y₂₂]', 'ABCD Parameters [A, B; C, D]'],
        rows: [
          ['Single Series Impedance (Z)', 'Does NOT exist (I₁ = −I₂)', '[1/Z, −1/Z; −1/Z, 1/Z]', '[1, Z; 0, 1]  (Short Trans. Line!)'],
          ['Single Shunt Admittance (Y)', '[1/Y, 1/Y; 1/Y, 1/Y]', 'Does NOT exist (V₁ = V₂)', '[1, 0; Y, 1]'],
          ['T-Network (Series Z_a, Z_b; Shunt Z_c)', '[Z_a+Z_c, Z_c; Z_c, Z_b+Z_c]', '[Z]⁻¹ (via Δ_Z)', 'A = 1+Z_a/Z_c, B = Z_a+Z_b+Z_aZ_b/Z_c, C = 1/Z_c, D = 1+Z_b/Z_c'],
          ['π-Network (Shunt Y_a, Y_b; Series Y_c)', '[Y]⁻¹ (via Δ_Y)', '[Y_a+Y_c, −Y_c; −Y_c, Y_b+Y_c]', 'A = 1+Y_b/Y_c, B = 1/Y_c, C = Y_a+Y_b+Y_aY_b/Y_c, D = 1+Y_a/Y_c'],
          ['Nominal-T Line (Z/2, Z/2; Shunt Y)', 'Z₁₁ = Z₂₂ = Z/2 + 1/Y, Z₁₂ = 1/Y', 'Inverse of [Z]', 'A = D = 1 + YZ/2, B = Z(1 + YZ/4), C = Y'],
          ['Nominal-π Line (Y/2, Y/2; Series Z)', 'Inverse of [Y]', 'Y₁₁ = Y₂₂ = Y/2 + 1/Z, Y₁₂ = −1/Z', 'A = D = 1 + YZ/2, B = Z, C = Y(1 + YZ/4)'],
          ['Ideal Transformer (Turns n:1, V₁ = nV₂)', 'Does NOT exist', 'Does NOT exist', '[n, 0; 0, 1/n]  (AD − BC = 1 ✓, Reciprocal!)'],
          ['Symmetrical Lattice (Series Z_a, Cross Z_b)', 'Z₁₁ = Z₂₂ = (Z_b+Z_a)/2, Z₁₂ = (Z_b−Z_a)/2', 'Y₁₁ = Y₂₂ = (Y_a+Y_b)/2, Y₁₂ = (Y_b−Y_a)/2', 'Reciprocal & Symmetrical (A = D)']
        ]
      },
      {
        title: 'BCS Technical EEE 200 Written (Paper I Circuits) & BUET/PGCB AE High-Yield Blueprint',
        headers: ['Topic Block (Book 1: Circuits)', 'Expected Exam Weight', 'Most Frequent Question Pattern', 'Top Partial-Credit / Accuracy Rule'],
        rows: [
          ['DC Laws, Nodal, Mesh & Dependent Sources', '15% – 20%', '2–3 node circuit with VCVS/CCCS; Supernode / Supermesh', 'Always write controlling-variable equation first!'],
          ['Thevenin, Norton & Max Power Transfer', '18% – 22%', 'Find V_th, R_th (with test source for dependent) & P_max', 'AC Max Power: Z_L = Z_th* (conjugate!); P_max = V_th²/(8 R_th) for peak or V_th²/(4 R_th) for RMS'],
          ['First-Order RL/RC & Laplace Transients', '12% – 15%', 'Switch opens/closes at t = 0; find i(t) or v_C(t) for t > 0', 'Always find 3 numbers: x(0⁻)=x(0⁺), x(∞), and τ = R_th C or L/R_th'],
          ['AC Phasors, Complex Power & PF Correction', '15% – 18%', 'Parallel loads S_total = P + jQ; find C to improve PF to 0.95', 'Never add scalar currents! Sum P and Q separately!'],
          ['Series/Parallel Resonance & Passive Filters', '10% – 14%', 'Find f₀, Q, BW, V_coil, Z_d = L/(CR), or RC/RL cutoff f_c', 'Use f₀ = √(f₁f₂); check Q < 10 before symmetric BW/2!'],
          ['Three-Phase Circuits & Two-Wattmeter', '12% – 15%', 'Star/Delta numerical, P_Δ = 3P_Y, W₁/W₂ with reversed coil', 'Check reversed coil sign (−W₂); verify φ is phase angle!'],
          ['Two-Port Networks (Z, Y, h, ABCD)', '8% – 12%', 'Find Z/Y/h/ABCD of T/π or cascade; test reciprocity/symmetry', 'Verify AD − BC = 1 or Z₁₂ = Z₂₁ on passive networks!'],
          ['Graph Theory & Magnetically Coupled', '5% – 8%', 'Twigs (n−1), Links (b−n+1), Dot convention & M = k√(L₁L₂)', 'Check dot entry signs carefully for ±M in KVL!'],
          ['Uncommon Circuit Exam Strategy', 'Guaranteed 70%+ Marks', 'Unseen multi-stage or hybrid network', 'Redraw → Label → Write KCL/KVL → Solve → Box Answer with Units']
        ]
      }
    ],
    formulas: [
      {
        name: 'Z-Parameters (Open-Circuit Impedance Equations)',
        eq: 'V_1 = Z_11 I_1 + Z_12 I_2  |  V_2 = Z_21 I_1 + Z_22 I_2  |  Z_11 = [[V_1|I_1]] (I_2=0), Z_21 = [[V_2|I_1]] (I_2=0)'
      },
      {
        name: 'Y-Parameters & Z-to-Y Matrix Inversion',
        eq: 'I_1 = Y_11 V_1 + Y_12 V_2  |  I_2 = Y_21 V_1 + Y_22 V_2  |  Y_11 = [[Z_22|Δ_Z]], Y_12 = −[[Z_12|Δ_Z]], Y_21 = −[[Z_21|Δ_Z]], Y_22 = [[Z_11|Δ_Z]]'
      },
      {
        name: 'h-Parameters (Hybrid — BJT Amplifier Standard)',
        eq: 'V_1 = h_11 I_1 + h_12 V_2  |  I_2 = h_21 I_1 + h_22 V_2  |  h_11(Ω), h_12(unitless), h_21(unitless), h_22(S)'
      },
      {
        name: 'ABCD (Transmission) Parameters — Outgoing −I₂ Convention',
        eq: 'V_1 = A V_2 − B I_2  |  I_1 = C V_2 − D I_2  |  A = [[V_1|V_2]](I_2=0), B = −[[V_1|I_2]](V_2=0), C = [[I_1|V_2]](I_2=0), D = −[[I_1|I_2]](V_2=0)'
      },
      {
        name: 'Master Reciprocity Conditions (Passive Linear Bilateral)',
        eq: 'Z_12 = Z_21   |   Y_12 = Y_21   |   h_12 = −h_21   |   g_12 = −g_21   |   AD − BC = 1'
      },
      {
        name: 'Master Symmetry Conditions (Port-1 ↔ Port-2 Identical)',
        eq: 'Z_11 = Z_22   |   Y_11 = Y_22   |   Δ_h = h_11 h_22 − h_12 h_21 = 1   |   Δ_g = 1   |   A = D'
      },
      {
        name: 'T-Network Exact Z-Parameters & π-Network Exact Y-Parameters',
        eq: 'T-Net: Z_11 = Z_a + Z_c, Z_22 = Z_b + Z_c, Z_12 = Z_21 = Z_c\nπ-Net: Y_11 = Y_a + Y_c, Y_22 = Y_b + Y_c, Y_12 = Y_21 = −Y_c'
      },
      {
        name: 'Z-to-ABCD & Y-to-h Fast Conversion Vault',
        eq: 'A = [[Z_11|Z_21]], B = [[Δ_Z|Z_21]], C = [[1|Z_21]], D = [[Z_22|Z_21]]\nh_11 = [[1|Y_11]], h_12 = −[[Y_12|Y_11]], h_21 = [[Y_21|Y_11]], h_22 = [[Δ_Y|Y_11]]'
      },
      {
        name: 'Two-Port Interconnection Laws',
        eq: 'Series: [Z] = [Z_a] + [Z_b]  |  Parallel: [Y] = [Y_a] + [Y_b]  |  Cascade: [T] = [T_a][T_b]  |  Series-Parallel: [h] = [h_a] + [h_b]'
      },
      {
        name: 'Network Graph Theory Fundamental Counts & Cayley\'s Formula',
        eq: 'Twigs (Indep. KCL / f-Cutsets) = n − 1  |  Links (Indep. KVL / f-Tiesets) = b − n + 1  |  Complete Graph K_n Trees = n^(n−2)'
      }
    ],
    workedExamples: [
      {
        title: 'T-Network Z-Parameters, Y-Parameters, Reciprocity & Symmetry Check',
        problem: 'A resistive T-network has series arms Z_a = 10 Ω (port-1 side), Z_b = 20 Ω (port-2 side), and central shunt arm Z_c = 30 Ω. Find: (a) the Z-parameters, (b) the Y-parameters, and (c) test whether the network is reciprocal and symmetrical.',
        diagram: 'fig-two-port',
        diagramCaption: 'Two-port network representation for the resistive T-network (Z_a = 10 Ω, Z_b = 20 Ω, Z_c = 30 Ω).',
        steps: 'Given Data:\nZ_a = 10 Ω,  Z_b = 20 Ω,  Z_c = 30 Ω (T-network)\n\nStep 1 (Direct Z-Parameters of T-Network):\nFormula: Z_11 = Z_a + Z_c,  Z_12 = Z_21 = Z_c,  Z_22 = Z_b + Z_c\nZ_11 = 10 + 30 = ==40 Ω==\nZ_12 = Z_21 = ==30 Ω==\nZ_22 = 20 + 30 = ==50 Ω==\n\nStep 2 (Reciprocity & Symmetry Test):\n• Reciprocity: Z_12 = Z_21 = 30 Ω  ⇒  ==Reciprocal (YES)== (purely passive resistors!)\n• Symmetry: Z_11 (40 Ω) ≠ Z_22 (50 Ω)  ⇒  ==Not Symmetrical (NO)==\n\nStep 3 (Determinant Δ_Z & Y-Parameters via [Y] = [Z]^-1):\nΔ_Z = Z_11 Z_22 − Z_12 Z_21 = (40)(50) − (30)(30) = 2000 − 900 = 1100 Ω^2\nY_11 = [[Z_22|Δ_Z]] = [[50|1100]] = [[5|110]] = ==0.04545 S==\nY_12 = Y_21 = −[[Z_12|Δ_Z]] = −[[30|1100]] = −[[3|110]] = ==−0.02727 S==\nY_22 = [[Z_11|Δ_Z]] = [[40|1100]] = [[4|110]] = ==0.03636 S==\n\nAnswer: [Z] = ==[40, 30; 30, 50] Ω==; [Y] = ==[0.04545, −0.02727; −0.02727, 0.03636] S==; ==Reciprocal but NOT Symmetrical==.',
        shortcut: 'লক্ষ্য করুন: `Y_11 = 0.04545 S`, যা `[[1|Z_11]] = [[1|40]] = 0.025 S`-এর সমান নয়! কখনোই `Y_11 = 1/Z_11` করবেন না।'
      },
      {
        title: 'π-Network Y-Parameters & Exact Conversion to Hybrid (h) Parameters',
        problem: 'A resistive π-network has left shunt resistor R_a = 2 Ω, right shunt resistor R_b = 4 Ω, and top series resistor R_c = 2 Ω. Determine its Y-parameters and convert them into h-parameters. Verify reciprocity using h-parameters.',
        steps: 'Given Data:\nR_a = 2 Ω ⇒ Y_a = [[1|2]] = 0.5 S\nR_b = 4 Ω ⇒ Y_b = [[1|4]] = 0.25 S\nR_c = 2 Ω ⇒ Y_c = [[1|2]] = 0.5 S\n\nStep 1 (Direct Y-Parameters of π-Network):\nFormula: Y_11 = Y_a + Y_c,  Y_12 = Y_21 = −Y_c,  Y_22 = Y_b + Y_c\nY_11 = 0.5 + 0.5 = ==1.0 S==\nY_12 = Y_21 = ==−0.5 S==\nY_22 = 0.25 + 0.5 = ==0.75 S==\n\nStep 2 (Convert Y-Parameters to h-Parameters):\nΔ_Y = Y_11 Y_22 − Y_12 Y_21 = (1.0)(0.75) − (−0.5)(−0.5) = 0.75 − 0.25 = 0.50 S^2\nh_11 = [[1|Y_11]] = [[1|1.0]] = ==1.0 Ω==\nh_12 = −[[Y_12|Y_11]] = −[[−0.5|1.0]] = ==+0.5==  (dimensionless)\nh_21 = [[Y_21|Y_11]] = [[−0.5|1.0]] = ==−0.5==  (dimensionless)\nh_22 = [[Δ_Y|Y_11]] = [[0.50|1.0]] = ==0.5 S==\n\nStep 3 (Reciprocity & Symmetry Verification in h-Parameters):\n• Reciprocity Check: Is h_12 = −h_21?  +0.5 = −(−0.5) = +0.5  ⇒  ==Reciprocal ✓==\n• Symmetry Check: Δ_h = h_11 h_22 − h_12 h_21 = (1.0)(0.5) − (0.5)(−0.5) = 0.5 + 0.25 = 0.75 ≠ 1 ⇒ ==Unsymmetrical==.\n\nAnswer: [Y] = ==[1.0, −0.5; −0.5, 0.75] S==; h_11 = ==1.0 Ω==, h_12 = ==+0.5==, h_21 = ==−0.5==, h_22 = ==0.5 S==.',
        shortcut: 'যেকোনো প্যাসিভ নেটওয়ার্কে h-প্যারামিটার বের করার পর `h_12 = −h_21` মিলিয়ে নিলেই ১০০% নিশ্চিত হওয়া যায় যে চিহ্নে কোনো ভুল হয়নি!'
      },
      {
        title: 'Cascade Connection of Two Networks Using ABCD Matrices (L-Section)',
        problem: 'Network A consists of a single series resistor Z = 10 Ω, connected in cascade with Network B consisting of a single shunt resistor of 20 Ω (admittance Y = 0.05 S). Find the overall ABCD parameters of the cascaded L-network and test reciprocity and symmetry.',
        steps: 'Given Data:\nNetwork A (Series Z = 10 Ω):  [T_a] = [1, 10; 0, 1]\nNetwork B (Shunt Y = [[1|20]] = 0.05 S):  [T_b] = [1, 0; 0.05, 1]\n\nStep 1 (Cascade Matrix Multiplication [T] = [T_a] × [T_b]):\nFormula: Overall ABCD of cascaded networks = product of individual ABCD matrices in left-to-right order.\nA = (1)(1) + (10)(0.05) = 1 + 0.5 = ==1.5==\nB = (1)(0) + (10)(1) = ==10 Ω==\nC = (0)(1) + (1)(0.05) = ==0.05 S==\nD = (0)(0) + (1)(1) = ==1.0==\n\nStep 2 (Reciprocity & Symmetry Check):\n• Reciprocity: AD − BC = (1.5)(1.0) − (10)(0.05) = 1.5 − 0.5 = ==1.0==  ⇒  ==Reciprocal ✓==\n• Symmetry: A = 1.5 ≠ D = 1.0  ⇒  ==Not Symmetrical== (as expected for an L-section!).\n\nAnswer: A = ==1.5==, B = ==10 Ω==, C = ==0.05 S==, D = ==1.0== (Reciprocal, Unsymmetrical).',
        shortcut: 'ক্যাসকেডে ক্রম উল্টে `[T_b][T_a]` করলে `A = 1.0, D = 1.5` হয়ে যাবে — তাই বাম থেকে ডান ক্রম (Order) সর্বদা ঠিক রাখতে হবে!'
      },
      {
        title: 'Non-Reciprocal Two-Port Network (Dependent Source Model) — Z to ABCD & Reciprocity Test',
        problem: 'A linear two-port network containing an internal dependent source is described by V_1 = 20 I_1 + 10 I_2 and V_2 = 40 I_1 + 30 I_2 (all in Ω). Find its ABCD parameters, calculate AD − BC, and determine whether the network is reciprocal or symmetrical.',
        steps: 'Given Data:\nZ_11 = 20 Ω,  Z_12 = 10 Ω,  Z_21 = 40 Ω,  Z_22 = 30 Ω\n\nStep 1 (Determinant Δ_Z & Z-to-ABCD Conversion):\nΔ_Z = Z_11 Z_22 − Z_12 Z_21 = (20)(30) − (10)(40) = 600 − 400 = 200 Ω^2\nFormula: A = [[Z_11|Z_21]],  B = [[Δ_Z|Z_21]],  C = [[1|Z_21]],  D = [[Z_22|Z_21]]\nA = [[20|40]] = ==0.5==\nB = [[200|40]] = ==5 Ω==\nC = [[1|40]] = ==0.025 S==\nD = [[30|40]] = ==0.75==\n\nStep 2 (Reciprocity & Symmetry Verification):\nAD − BC = (0.5)(0.75) − (5)(0.025) = 0.375 − 0.125 = ==0.25==\nCheck Identity: AD − BC = [[Z_12|Z_21]] = [[10|40]] = 0.25 ≠ 1 ✓\n• Since AD − BC = 0.25 ≠ 1 (and Z_12 ≠ Z_21): ==Non-Reciprocal==.\n• Since A (0.5) ≠ D (0.75) (and Z_11 ≠ Z_22): ==Unsymmetrical==.\n\nAnswer: A = ==0.5==, B = ==5 Ω==, C = ==0.025 S==, D = ==0.75==; AD − BC = ==0.25== (Non-Reciprocal & Unsymmetrical).',
        shortcut: 'যেকোনো টু-পোর্ট নেটওয়ার্কে (রেসিপ্রোকাল হোক বা না হোক) `AD − BC = [[Z_12|Z_21]]` সর্বদা সত্য — এটি দিয়ে এক সেকেন্ডে আপনার ABCD ক্যালকুলেশন যাচাই করা যায়!'
      },
      {
        title: 'Network Graph Theory — Twigs, Links, Independent KCL/KVL Equations & Spanning Trees',
        problem: '(a) A connected electrical network graph has n = 5 nodes and b = 8 branches. Determine the number of twigs, links (chords), independent KCL (cut-set) equations, and independent KVL (tie-set) equations.\n(b) How many distinct spanning trees exist in a complete graph K_4 (4 nodes where every pair of nodes is connected by a branch)?',
        steps: 'Part (a) — Graph Topology Counts:\nGiven Data: n = 5 nodes,  b = 8 branches (connected graph, k = 1)\n\nStep 1 (Number of Twigs & Independent KCL / Fundamental Cut-Set Equations):\nFormula: Twigs = n − 1\nTwigs = 5 − 1 = ==4==\n∴ Independent KCL (or fundamental cut-set) equations = ==4==\n\nStep 2 (Number of Links / Chords & Independent KVL / Fundamental Tie-Set Equations):\nFormula: Links (l) = b − n + 1\nl = 8 − 5 + 1 = ==4==\n∴ Independent KVL (or fundamental tie-set / mesh) equations = ==4==\nCheck: Twigs + Links = 4 + 4 = 8 = b ✓\n\nPart (b) — Number of Trees in Complete Graph K_4:\nGiven Data: Complete graph with n = 4 nodes (and b = [[4×3|2]] = 6 branches)\nFormula (Cayley\'s Formula): Number of spanning trees = n^(n − 2)\nTrees = 4^(4 − 2) = 4^2 = ==16==\n\nAnswer: (a) Twigs = ==4==, Links = ==4==, KCL eqs = ==4==, KVL eqs = ==4==; (b) Total spanning trees of K_4 = ==16==.',
        shortcut: 'সবসময় `Twigs + Links = b` মিলিয়ে নেবেন! আর `K_3 → 3^1 = 3`, `K_4 → 4^2 = 16`, `K_5 → 5^3 = 125` — কেলির সূত্র MCQ-তে ১ সেকেন্ডে উত্তর দেয়!'
      }
    ],
    setterTraps: [
      'Trap 1 — Y₁₁ ≠ 1/Z₁₁ (Matrix Inversion vs Element Reciprocal): বহু পরীক্ষার্থী Z₁₁ = 40 Ω দেখে ভুল করে Y₁₁ = 1/40 S লিখে দেন! সঠিক সূত্র হলো ম্যাট্রিক্স ইনভার্স: Y₁₁ = Z₂₂ / Δ_Z (এবং কেবল একটি পোর্ট শর্ট বনাম ওপেন হওয়ার পার্থক্যের কারণেই এটি ভিন্ন হয়)।',
      'Trap 2 — Sign Error in h-Parameter Reciprocity (h₁₂ = −h₂₁): Z ও Y-এর রেসিপ্রোসিটি পজিটিভ (Z₁₂ = Z₂₁, Y₁₂ = Y₂₁), কিন্তু h এবং g-প্যারামিটারে মাইনাস চিহ্ন থাকে: h₁₂ = −h₂₁ এবং g₁₂ = −g₂₁!',
      'Trap 3 — Symmetry Condition of h-Parameters is Δ_h = 1, NOT h₁₁ = h₂₂: h₁₁-এর একক Ohm (Ω) এবং h₂₂-এর একক Siemens (S), তাই এরা কখনো সমান হতে পারে না! সঠিক সিমেট্রি শর্ত হলো Δ_h = h₁₁h₂₂ − h₁₂h₂₁ = 1।',
      'Trap 4 — Outgoing Current (−I₂) Sign in ABCD Equations: Z, Y, h-এ I₂ নেটওয়ার্কের ভেতরে ঢোকে, কিন্তু ABCD-তে পাওয়ার সিস্টেমের মতো I_out = −I₂ ধরা হয় (V₁ = AV₂ − BI₂)। ফলে B = −V₁/I₂ এবং D = −I₁/I₂-তে মাইনাস চিহ্ন ভুলে গেলে পুরো উত্তর ভুল হয়ে যায়!',
      'Trap 5 — Non-Existence of Z or Y for Simple Blocks: একক সিরিজ ইম্পিড্যান্সের Z-প্যারামিটার নেই (কেবল Y ও ABCD), একক শান্ট অ্যাডমিট্যান্সের Y-প্যারামিটার নেই (কেবল Z ও ABCD), এবং Ideal Transformer-এর Z বা Y কোনোটাই নেই (কেবল h, g ও ABCD)!',
      'Trap 6 — π-Network Off-Diagonal Minus Sign (Y₁₂ = −Y_c): T-নেটওয়ার্কে Z₁₂ = +Z_c (পজিটিভ), কিন্তু π-নেটওয়ার্কে Y₁₂ = −Y_c (নেগেটিভ)! এই মাইনাস চিহ্ন বাদ দিলে [Y] থেকে [Z] বা [h] রূপান্তর সম্পূর্ণ ভুল হয়।'
    ],
    uncommonFramework: 'BCS Technical EEE Written বা BUET AE পরীক্ষায় যেকোনো অপরিচিত টু-পোর্ট নেটওয়ার্ক (ডিপেন্ডেন্ট সোর্সসহ বা ব্রিজড/ল্যাডার নেটওয়ার্ক) এলে ৪ ধাপে নিখুঁত সমাধান করুন: (১) নেটওয়ার্কটি পরিচিত ব্লকের Series, Parallel বা Cascade কিনা দেখুন — হলে সরাসরি [Z_a]+[Z_b], [Y_a]+[Y_b], বা [T_a][T_b] প্রয়োগ করে ৫ মিনিট বাঁচান! (২) সরাসরি ব্লক না হলে সংজ্ঞা থেকে কাজ করুন: যেমন Z-এর জন্য পোর্ট-২ ওপেন (I₂ = 0) রেখে একটি ১ A কারেন্ট সোর্স I₁ = 1 A বসিয়ে V₁ (= Z₁₁) ও V₂ (= Z₂₁) বের করুন — এতে ভগ্নাংশের ঝামেলা অর্ধেক কমে! (৩) একবার যেকোনো একটি প্যারামিটার সেট (Z বা Y) বের হয়ে গেলে বাকি সব (h, ABCD) সরাসরি কনভার্সন ফর্মুলা দিয়ে বের করুন। (৪) শেষে প্যাসিভ সার্কিটে রেসিপ্রোসিটি (Z₁₂ = Z₂₁ বা AD − BC = 1) এবং প্রতিটি প্যারামিটারের একক (Ω, S, unitless) যাচাই করে বক্স করুন!'
    ,
    mcqs: [
      {
        q: 'Which condition MUST be satisfied for a linear two-port network to be RECIPROCAL in terms of Z, Y, h, and ABCD parameters?',
        options: ['Z₁₁ = Z₂₂, Y₁₁ = Y₂₂, h₁₂ = +h₂₁, A = D', 'Z₁₂ = Z₂₁, Y₁₂ = Y₂₁, h₁₂ = −h₂₁, AD − BC = 1', 'Z₁₂ = −Z₂₁, Y₁₂ = −Y₂₁, Δ_h = 1, AD + BC = 1', 'Z₁₁ = Z₁₂, Y₁₁ = Y₁₂, h₁₁ = h₂₂, AB − CD = 1'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Concept: Standard reciprocity conditions for passive bilateral networks:\nZ_12 = Z_21,  Y_12 = Y_21,  h_12 = −h_21,  ==AD − BC = 1==.'
      },
      {
        q: 'What is the condition for SYMMETRY of a two-port network in terms of hybrid (h) and transmission (ABCD) parameters?',
        options: ['h₁₁ = h₂₂ and AD − BC = 1', 'h₁₂ = −h₂₁ and A = D', 'Δ_h = h₁₁h₂₂ − h₁₂h₂₁ = 1 and A = D', 'h₁₁h₂₂ = 1 and B = C'],
        ans: 2,
        examTag: 'BUET AE Classic Trap',
        tag: 'BUET AE Classic Trap',
        exp: 'Concept: Symmetry requires identical port characteristics when swapped:\nFor h-parameters: ==Δ_h = h_11 h_22 − h_12 h_21 = 1== (NOT h_11 = h_22, which have different units!).\nFor ABCD parameters: ==A = D==.'
      },
      {
        q: 'What are the respective SI units of the four ABCD (transmission) parameters A, B, C, and D?',
        options: ['Ω, unitless, S, Ω', 'unitless, Ω, S, unitless', 'unitless, S, Ω, unitless', 'Ω, Ω, S, S'],
        ans: 1,
        examTag: 'PGCB / BPDB / DESCO AE',
        tag: 'PGCB / BPDB / DESCO AE',
        exp: 'Formula: V_1 = A V_2 − B I_2  and  I_1 = C V_2 − D I_2\n• A = [[V_1|V_2]] (==unitless==),  B = −[[V_1|I_2]] (==Ω==)\n• C = [[I_1|V_2]] (==S==),  D = −[[I_1|I_2]] (==unitless==).'
      },
      {
        q: 'What are the respective SI units of the hybrid parameters h₁₁, h₁₂, h₂₁, and h₂₂?',
        options: ['Ω, unitless, unitless, S', 'S, unitless, unitless, Ω', 'Ω, Ω, S, S', 'unitless, Ω, S, unitless'],
        ans: 0,
        examTag: 'BCS Technical & BTCL AE',
        tag: 'BCS Technical & BTCL AE',
        exp: 'Formula: V_1 = h_11 I_1 + h_12 V_2  and  I_2 = h_21 I_1 + h_22 V_2\n• h_11 = [[V_1|I_1]] (==Ω==),  h_12 = [[V_1|V_2]] (==unitless==)\n• h_21 = [[I_2|I_1]] (==unitless==),  h_22 = [[I_2|V_2]] (==S==).'
      },
      {
        q: 'A resistive T-network has series arms 4 Ω and 6 Ω and shunt arm 10 Ω. What is its Z-parameter matrix [Z₁₁, Z₁₂; Z₂₁, Z₂₂]?',
        options: ['[4, 10; 10, 6] Ω', '[14, 10; 10, 16] Ω', '[14, −10; −10, 16] Ω', '[10, 4; 6, 10] Ω'],
        ans: 1,
        examTag: 'BPDB / BREB AE',
        tag: 'BPDB / BREB AE',
        exp: 'Given Data: Z_a = 4 Ω, Z_b = 6 Ω, Z_c = 10 Ω\nFormula: Z_11 = Z_a + Z_c,  Z_12 = Z_21 = Z_c,  Z_22 = Z_b + Z_c\nStep 1: Z_11 = 4 + 10 = 14 Ω, Z_12 = Z_21 = 10 Ω, Z_22 = 6 + 10 = 16 Ω\nAnswer: ==[14, 10; 10, 16] Ω==.'
      },
      {
        q: 'A resistive π-network has shunt resistors 5 Ω and 10 Ω and series bridge resistor 2 Ω. What are Y₁₁ and Y₁₂?',
        options: ['Y₁₁ = 0.7 S, Y₁₂ = +0.5 S', 'Y₁₁ = 0.7 S, Y₁₂ = −0.5 S', 'Y₁₁ = 0.6 S, Y₁₂ = −0.5 S', 'Y₁₁ = 7 S, Y₁₂ = −2 S'],
        ans: 1,
        examTag: 'BUET / DPDC AE',
        tag: 'BUET / DPDC AE',
        exp: 'Given Data: Y_a = [[1|5]] = 0.2 S, Y_b = [[1|10]] = 0.1 S, Y_c = [[1|2]] = 0.5 S\nFormula: Y_11 = Y_a + Y_c,  Y_12 = −Y_c\nStep 1: Y_11 = 0.2 + 0.5 = ==0.7 S==\nStep 2: Y_12 = ==−0.5 S==.'
      },
      {
        q: 'When two two-port networks are connected in CASCADE (tandem), which parameter matrices are multiplied to obtain the overall network parameters?',
        options: ['Z-matrices are multiplied', 'Y-matrices are multiplied', 'ABCD (Transmission) matrices are multiplied', 'h-matrices are added'],
        ans: 2,
        examTag: 'BCS Technical & PGCB AE',
        tag: 'BCS Technical & PGCB AE',
        exp: 'Concept: Interconnection rules:\n• Series → Add [Z]\n• Parallel → Add [Y]\n• Cascade → Multiply ==[ABCD]== matrices ([T] = [T_a][T_b]).'
      },
      {
        q: 'Which parameter matrices are directly ADDED when two two-port networks are connected in PARALLEL–PARALLEL?',
        options: ['[Z] matrices', '[Y] matrices', '[h] matrices', '[ABCD] matrices'],
        ans: 1,
        examTag: 'DESCO / NESCO AE',
        tag: 'DESCO / NESCO AE',
        exp: 'Concept: In parallel–parallel connection, port voltages are common (V_1a = V_1b = V_1, V_2a = V_2b = V_2) and port currents add.\n∴ ==[Y] = [Y_a] + [Y_b]==.'
      },
      {
        q: 'Which of the following basic two-port elements does NOT possess Z-parameters (open-circuit impedance parameters)?',
        options: ['A single shunt resistor', 'A T-network of resistors', 'A single series impedance Z', 'A π-network of resistors'],
        ans: 2,
        examTag: 'BUET AE Favorite Trap',
        tag: 'BUET AE Favorite Trap',
        exp: 'Concept: For a single series impedance Z, KCL forces I_1 = −I_2. Setting I_2 = 0 forces I_1 = 0, making Z_11 = [[V_1|0]] undefined!\nAnswer: ==A single series impedance Z== (it only has Y and ABCD parameters).'
      },
      {
        q: 'What is the ABCD parameter matrix of a single series impedance Z (the short transmission line model)?',
        options: ['[1, 0; Z, 1]', '[1, Z; 0, 1]', '[Z, 1; 1, 0]', '[0, Z; 1/Z, 0]'],
        ans: 1,
        examTag: 'PGCB / BPDB / EGCB AE',
        tag: 'PGCB / BPDB / EGCB AE',
        exp: 'Formula: For a series impedance Z: V_1 = 1·V_2 + Z(−I_2) and I_1 = 0·V_2 + 1·(−I_2).\n∴ [ABCD] = ==[1, Z; 0, 1]== (Check: AD − BC = 1 − 0 = 1 ✓).'
      },
      {
        q: 'What is the ABCD parameter matrix of an ideal transformer with turns ratio n : 1 (so V₁ = n V₂ and I₁ = −I₂ / n)?',
        options: ['[n, 0; 0, n]', '[n, 0; 0, 1/n]', '[1/n, 0; 0, 1/n]', '[0, n; 1/n, 0]'],
        ans: 1,
        examTag: 'BUET / BCS Technical EEE',
        tag: 'BUET / BCS Technical EEE',
        exp: 'Given Data: V_1 = n V_2 + 0(−I_2)  and  I_1 = 0·V_2 + ([[1|n]])(−I_2)\n∴ A = n, B = 0, C = 0, D = [[1|n]] ⇒ ==[n, 0; 0, 1/n]==.\nCheck Reciprocity: AD − BC = n([[1|n]]) − 0 = 1 ✓.'
      },
      {
        q: 'A two-port network has Z-parameters Z₁₁ = 6 Ω, Z₁₂ = Z₂₁ = 2 Ω, and Z₂₂ = 4 Ω. What is its Y₁₁ parameter?',
        options: ['0.167 S', '0.200 S', '0.300 S', '0.250 S'],
        ans: 1,
        examTag: 'BCS Technical & DPDC AE',
        tag: 'BCS Technical & DPDC AE',
        exp: 'Given Data: Z_11 = 6 Ω, Z_12 = Z_21 = 2 Ω, Z_22 = 4 Ω\nStep 1: Δ_Z = Z_11 Z_22 − Z_12 Z_21 = (6)(4) − (2)(2) = 24 − 4 = 20 Ω^2\nStep 2: Y_11 = [[Z_22|Δ_Z]] = [[4|20]] = ==0.200 S==\n(Trap: 1/Z_11 = 0.167 S is WRONG!).'
      },
      {
        q: 'For a two-port network with Z₁₁ = 10 Ω, Z₁₂ = 5 Ω, Z₂₁ = 5 Ω, Z₂₂ = 10 Ω, what are the transmission parameters A and C?',
        options: ['A = 2, C = 0.2 S', 'A = 0.5, C = 5 S', 'A = 2, C = 0.1 S', 'A = 1, C = 0.2 S'],
        ans: 0,
        examTag: 'PGCB / WZPDCL AE',
        tag: 'PGCB / WZPDCL AE',
        exp: 'Formula: A = [[Z_11|Z_21]]  and  C = [[1|Z_21]]\nStep 1: A = [[10|5]] = ==2==\nStep 2: C = [[1|5]] = ==0.2 S==.'
      },
      {
        q: 'In a common-emitter BJT small-signal hybrid model, which h-parameter represents the short-circuit forward current gain β (h_fe)?',
        options: ['h₁₁', 'h₁₂', 'h₂₁', 'h₂₂'],
        ans: 2,
        examTag: 'BCS Technical EEE & Telecom',
        tag: 'BCS Technical EEE & Telecom',
        exp: 'Formula: h_21 = [[I_2|I_1]] at V_2 = 0 (short-circuit forward current gain).\nIn common-emitter BJT notation, h_21 = ==h_fe = β==.'
      },
      {
        q: 'A symmetrical T-network (Nominal-T transmission line) has series arms Z/2 each and central shunt admittance Y. What is its ABCD parameter A?',
        options: ['1 + YZ', '1 + (YZ)/2', '1 + (YZ)/4', 'Z(1 + YZ/4)'],
        ans: 1,
        examTag: 'PGCB / BPDB / APSCL AE',
        tag: 'PGCB / BPDB / APSCL AE',
        exp: 'Formula: For both Nominal-T and Nominal-π medium transmission line models:\nA = D = ==1 + [[YZ|2]]==.'
      },
      {
        q: 'A connected electrical network graph has n = 7 nodes and b = 12 branches. How many twigs and links (chords) does any spanning tree of this graph have?',
        options: ['6 twigs and 6 links', '7 twigs and 5 links', '5 twigs and 7 links', '6 twigs and 5 links'],
        ans: 0,
        examTag: 'BCS Technical & BUET AE',
        tag: 'BCS Technical & BUET AE',
        exp: 'Given Data: n = 7, b = 12\nStep 1: Twigs = n − 1 = 7 − 1 = ==6==\nStep 2: Links = b − n + 1 = 12 − 7 + 1 = ==6==\nCheck: 6 + 6 = 12 = b ✓.'
      },
      {
        q: 'How many independent KVL (mesh / fundamental tie-set) equations are needed to completely analyze a connected circuit with 6 nodes and 10 branches?',
        options: ['4', '5', '6', '10'],
        ans: 1,
        examTag: 'BREB / Petrobangla AE',
        tag: 'BREB / Petrobangla AE',
        exp: 'Formula: Independent KVL equations = number of links = b − n + 1\nStep 1: l = 10 − 6 + 1 = ==5==.'
      },
      {
        q: 'In the complete incidence matrix [A_a] of an oriented network graph, the algebraic sum of all entries in ANY column is always equal to:',
        options: ['+1', '−1', '0', 'n − 1'],
        ans: 2,
        examTag: 'BUET AE Graph Theory',
        tag: 'BUET AE Graph Theory',
        exp: 'Concept: Each branch leaves one node (+1) and enters exactly one other node (−1) in its column.\n∴ Sum of every column = (+1) + (−1) = ==0==.'
      },
      {
        q: 'Using Cayley\'s formula, how many distinct spanning trees exist for a complete graph K₅ having n = 5 nodes?',
        options: ['25', '64', '125', '120'],
        ans: 2,
        examTag: 'BUET / BCS Technical EEE',
        tag: 'BUET / BCS Technical EEE',
        exp: 'Formula (Cayley\'s Formula): Number of trees in complete graph K_n = n^(n−2)\nStep 1: For n = 5: Trees = 5^(5−2) = 5^3 = ==125==.'
      },
      {
        q: 'When two two-port networks are connected in SERIES at the input and PARALLEL at the output (Series–Parallel feedback amplifier), which parameters are directly added?',
        options: ['[Z] parameters', '[Y] parameters', '[h] parameters', '[g] parameters'],
        ans: 2,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'Concept: Series input (same I_1, voltages add) + Parallel output (same V_2, currents add) matches independent variables (I_1, V_2) of h-parameters.\n∴ ==[h] = [h_a] + [h_b]==.'
      }
    ],
    written: [
      {
        q: 'Define Z, Y, h, and ABCD parameters of a linear two-port network with their governing equations and SI units. Derive the reciprocity condition (AD − BC = 1) and symmetry condition (A = D) of ABCD parameters directly from Z-parameters.',
        marks: 10,
        diagram: 'fig-two-port',
        diagramCaption: 'General linear two-port network with port variables (V₁, I₁) and (V₂, I₂).',
        framework: '1. State equations & units for Z, Y, h, ABCD → 2. Express A, B, C, D in terms of Z₁₁, Z₁₂, Z₂₁, Z₂₂ → 3. Evaluate AD − BC and apply Z₁₂ = Z₂₁ → 4. Apply Z₁₁ = Z₂₂ to prove A = D.',
        modelAnswer: 'Step 1 (Definitions, Equations & Units):\n1. Z-parameters (Open-Circuit Impedance, all in Ω):\n   V_1 = Z_11 I_1 + Z_12 I_2  ,  V_2 = Z_21 I_1 + Z_22 I_2\n2. Y-parameters (Short-Circuit Admittance, all in S):\n   I_1 = Y_11 V_1 + Y_12 V_2  ,  I_2 = Y_21 V_1 + Y_22 V_2\n3. h-parameters (Hybrid: h_11 in Ω; h_12, h_21 unitless; h_22 in S):\n   V_1 = h_11 I_1 + h_12 V_2  ,  I_2 = h_21 I_1 + h_22 V_2\n4. ABCD-parameters (Transmission: A, D unitless; B in Ω; C in S; outgoing −I_2):\n   V_1 = A V_2 − B I_2  ,  I_1 = C V_2 − D I_2\n\nStep 2 (Expressing A, B, C, D in terms of Z-parameters):\nFrom V_2 = Z_21 I_1 + Z_22 I_2, solve for I_1:\nI_1 = ([[1|Z_21]]) V_2 − ([[Z_22|Z_21]]) I_2\nComparing with I_1 = C V_2 − D I_2:\n∴ C = ==[[1|Z_21]]==   and   D = ==[[Z_22|Z_21]]==\n\nSubstitute I_1 into V_1 = Z_11 I_1 + Z_12 I_2:\nV_1 = Z_11 ([[1|Z_21]] V_2 − [[Z_22|Z_21]] I_2) + Z_12 I_2\n    = ([[Z_11|Z_21]]) V_2 − ([[Z_11 Z_22 − Z_12 Z_21|Z_21]]) I_2\nComparing with V_1 = A V_2 − B I_2:\n∴ A = ==[[Z_11|Z_21]]==   and   B = ==[[Δ_Z|Z_21]]==\n\nStep 3 (Proof of Reciprocity Condition AD − BC = 1):\nAD − BC = ([[Z_11|Z_21]])([[Z_22|Z_21]]) − ([[Z_11 Z_22 − Z_12 Z_21|Z_21]])([[1|Z_21]])\n        = [[Z_11 Z_22 − Z_11 Z_22 + Z_12 Z_21|Z_21^2]] = [[Z_12|Z_21]]\nFor a reciprocal network, Z_12 = Z_21:\n∴ ==AD − BC = 1== (Proved).\n\nStep 4 (Proof of Symmetry Condition A = D):\nFor a symmetrical network, Z_11 = Z_22:\nA = [[Z_11|Z_21]] = [[Z_22|Z_21]] = D  ⇒  ==A = D== (Proved).'
      },
      {
        q: 'Using cascade multiplication of elementary ABCD matrices, derive the exact ABCD parameters of a symmetrical Nominal-T medium transmission line (two series arms of Z/2 each and central shunt admittance Y). Verify both reciprocity (AD − BC = 1) and symmetry (A = D).',
        marks: 10,
        framework: '1. Decompose T-network into 3 cascaded blocks: Series (Z/2) → Shunt (Y) → Series (Z/2) → 2. Multiply first two matrices → 3. Multiply by third matrix → 4. Algebraically verify AD − BC = 1 and A = D.',
        modelAnswer: 'Step 1 (Decomposition into 3 Elementary Cascaded Blocks):\nA Nominal-T network equals the cascade of:\n• Block 1 (Series [[Z|2]]):  [T_1] = [1, [[Z|2]]; 0, 1]\n• Block 2 (Shunt Y):       [T_2] = [1, 0; Y, 1]\n• Block 3 (Series [[Z|2]]):  [T_3] = [1, [[Z|2]]; 0, 1]\n\nStep 2 (Multiply [T_1] × [T_2]):\n[T_12] = [1, [[Z|2]]; 0, 1] × [1, 0; Y, 1]\nRow 1: [1 + [[YZ|2]] ,  [[Z|2]]]\nRow 2: [Y ,  1]\n\nStep 3 (Multiply [T_12] × [T_3] to get Overall [T]):\nA = (1 + [[YZ|2]])(1) + ([[Z|2]])(0) = ==1 + [[YZ|2]]==\nB = (1 + [[YZ|2]])([[Z|2]]) + ([[Z|2]])(1) = [[Z|2]] + [[YZ^2|4]] + [[Z|2]] = Z + [[YZ^2|4]] = ==Z (1 + [[YZ|4]])==\nC = (Y)(1) + (1)(0) = ==Y==\nD = (Y)([[Z|2]]) + (1)(1) = ==1 + [[YZ|2]]==\n\nStep 4 (Verification of Symmetry & Reciprocity):\n• Symmetry: A = 1 + [[YZ|2]] = D  ⇒  ==A = D ✓==\n• Reciprocity:\n  AD − BC = (1 + [[YZ|2]])^2 − [Z(1 + [[YZ|4]])](Y)\n          = (1 + YZ + [[Y^2 Z^2|4]]) − (YZ + [[Y^2 Z^2|4]])\n          = ==1 ✓== (Proved!).\n\nAnswer: A = D = ==1 + [[YZ|2]]==, B = ==Z(1 + [[YZ|4]])==, C = ==Y==.'
      },
      {
        q: 'A symmetrical resistive π-network consists of two shunt resistors R_1 = R_2 = 20 Ω and a top series resistor R_3 = 10 Ω. Determine its complete Y-parameters, Z-parameters, and ABCD parameters, and verify reciprocity and symmetry in all three representations.',
        marks: 10,
        framework: '1. Compute branch admittances Y_a, Y_b, Y_c → 2. Write Y-parameters directly → 3. Invert [Y] to find [Z] → 4. Compute ABCD from Y (or Z) → 5. Verify reciprocity & symmetry checks.',
        modelAnswer: 'Given Data:\nR_1 = R_2 = 20 Ω ⇒ Y_a = Y_b = [[1|20]] = 0.05 S\nR_3 = 10 Ω ⇒ Y_c = [[1|10]] = 0.10 S\n\nStep 1 (Direct Y-Parameters of π-Network):\nY_11 = Y_a + Y_c = 0.05 + 0.10 = ==0.15 S==\nY_22 = Y_b + Y_c = 0.05 + 0.10 = ==0.15 S==\nY_12 = Y_21 = −Y_c = ==−0.10 S==\nChecks: Y_12 = Y_21 (Reciprocal ✓), Y_11 = Y_22 (Symmetrical ✓).\n\nStep 2 (Z-Parameters via [Z] = [Y]^-1):\nΔ_Y = Y_11 Y_22 − Y_12 Y_21 = (0.15)(0.15) − (−0.10)(−0.10) = 0.0225 − 0.0100 = 0.0125 S^2\nZ_11 = Z_22 = [[Y_22|Δ_Y]] = [[0.15|0.0125]] = ==12 Ω==\nZ_12 = Z_21 = −[[Y_12|Δ_Y]] = −[[−0.10|0.0125]] = ==8 Ω==\nChecks: Z_12 = Z_21 = 8 Ω (Reciprocal ✓), Z_11 = Z_22 = 12 Ω (Symmetrical ✓).\n\nStep 3 (ABCD Parameters from Z-Parameters):\nA = [[Z_11|Z_21]] = [[12|8]] = ==1.5==\nD = [[Z_22|Z_21]] = [[12|8]] = ==1.5==\nB = −[[1|Y_21]] = −[[1|−0.10]] = ==10 Ω==   (Check: [[Δ_Z|Z_21]] = [[144 − 64|8]] = [[80|8]] = 10 Ω ✓)\nC = [[1|Z_21]] = [[1|8]] = ==0.125 S==\n\nStep 4 (Final ABCD Verification):\n• Symmetry: A = D = 1.5 ✓\n• Reciprocity: AD − BC = (1.5)(1.5) − (10)(0.125) = 2.25 − 1.25 = ==1.0 ✓==\n\nAnswer: [Y] = ==[0.15, −0.10; −0.10, 0.15] S==; [Z] = ==[12, 8; 8, 12] Ω==; [ABCD] = ==[1.5, 10 Ω; 0.125 S, 1.5]==.'
      },
      {
        q: '(a) A connected planar electrical network has n = 6 nodes and b = 10 branches. Define Tree, Twig, Link, Fundamental Cut-set, and Fundamental Tie-set, and calculate their exact counts for this network.\n(b) Outline the 5-step BCS Technical EEE Written (Paper I Circuits) answer strategy for scoring 70%+ partial credit on an unseen/uncommon multi-source circuit problem.',
        marks: 10,
        framework: '1. Crisp 1-line textbook definitions of the 5 graph theory terms → 2. Exact calculation of twigs (n−1) and links (b−n+1) → 3. Structured 5-step BCS Written partial-credit blueprint with sanity checks.',
        modelAnswer: 'Part (a) — Network Graph Theory Definitions & Counts:\n• Tree: A connected subgraph containing ALL n nodes of a graph without forming any closed loop.\n• Twig: Any branch belonging to the chosen tree.\n• Link (Chord): Any branch of the graph NOT included in the tree.\n• Fundamental Cut-Set (f-Cutset): A minimum set of branches whose removal splits the graph into two separate parts, containing exactly ONE twig and one or more links (yields independent KCL equations).\n• Fundamental Tie-Set (f-Loop): A unique closed loop formed by adding exactly ONE link to the tree along with the required tree twigs (yields independent KVL equations).\n\nCalculations for n = 6, b = 10:\n• Number of Twigs = n − 1 = 6 − 1 = ==5==\n• Number of Links (Chords) = b − n + 1 = 10 − 6 + 1 = ==5==\n• Independent KCL (Fundamental Cut-Set) Equations = n − 1 = ==5==\n• Independent KVL (Fundamental Tie-Set) Equations = b − n + 1 = ==5==\nCheck: Twigs + Links = 5 + 5 = 10 = b ✓\n\nPart (b) — 5-Step BCS Technical EEE Written Uncommon Problem Blueprint:\nStep 1 (Redraw & Label Cleanly): Redraw the circuit neatly, mark a Ground (0 V) reference node, label unknown node voltages (V_1, V_2) or mesh currents (I_1, I_2), and explicitly write dependent-source controlling equations (earns immediate 20% credit).\nStep 2 (Choose Optimal Theorem): Use Nodal for ≤ 2 nodes/current sources, Mesh for voltage sources, Thevenin when a single load varies, Superposition for mixed frequencies, and Per-Phase Y-equivalent for balanced 3-phase.\nStep 3 (State Governing Law Clearly): Write full symbolic KCL/KVL/Z-parameter equations BEFORE substituting numbers (earns another 30% credit even if arithmetic slips later).\nStep 4 (Solve Cleanly in Steps): Keep intermediate values to 4 significant digits (use calculator COMPLEX/EQN mode for speed, showing matrix setup on paper).\nStep 5 (Verify & Box Final Answer): Run a 15-second sanity check (Power balance ΣP_del = ΣP_abs, PF in [0, 1], AD − BC = 1), and clearly highlight the final answer with exact units (Ω, A, V, Hz, kW, lagging/leading).'
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
