// ⚙️ Electrical Machines — Part 3: Chapters 8 to 10 (Book 2 of 6)
// BCS Technical EEE 200 Written Paper II + BUET / PGCB / BPDB / DESCO / DPDC / BREB / NWPGCL / APSCL AE
// Reference: B.L. Theraja (Vol II), Stephen J. Chapman, Fitzgerald & Kingsley, P.S. Bimbhra & 10-Year Power Sector Vault

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Synchronous Generators (Alternators)
  // =========================================================================
  {
    id: 'eee-mac-ch8-alternators',
    title: 'Chapter 8: Synchronous Generators (Alternators) — Construction, Winding Factors, EMF Equation, Armature Reaction, Voltage Regulation & Parallel Operation',
    textbook: 'B.L. Theraja (Vol II, Ch. 37: Alternators) • Stephen J. Chapman (Ch. 4: Synchronous Generators) • Fitzgerald & Kingsley (Ch. 5) • P.S. Bimbhra • BCS Technical EEE & BPDB/NWPGCL/APSCL/PGCB AE Vault',
    basicsBn: 'সিনক্রোনাস জেনারেটর বা অল্টারনেটর (Alternator) হলো বিশ্বের প্রায় সমগ্র বাণিজ্যিক এসি বিদ্যুৎ উৎপাদনের (Steam, Gas, Combined-Cycle ও Hydro Power Plant — যেমন আশুগঞ্জ APSCL, সিরাজগঞ্জ NWPGCL, কাপ্তাই ও পায়রা বিদ্যুৎকেন্দ্র) প্রধান উৎস। ডিসি জেনারেটরের বিপরীতে অল্টারনেটরে আর্মেচার ওয়াইন্ডিং স্থির (Stationary Stator) রাখা হয় এবং ডিসি উত্তেজিত ফিল্ড পোলগুলো রোটরে ঘোরানো হয়, ফলে ১১–২৫ kV উচ্চ ভোল্টেজের ইনসুলেশন, শীতলীকরণ এবং মাত্র দুটি লো-ভোল্টেজ স্লিপ রিং ব্যবহার করা সহজ হয়। BCS Technical EEE Written Paper II এবং BUET/BPDB/PGCB/NWPGCL/APSCL AE পরীক্ষায় পিচ ও ডিস্ট্রিবিউশন ফ্যাক্টর (k_p, k_d), হারমোনিক এলিমিনেশন, ইএমএফ সমীকরণ (E_ph = 4.44 k_p k_d f Φ T_ph), আর্মেচার রিঅ্যাকশন, ভোল্টেজ রেগুলেশন (EMF/MMF/Potier পদ্ধতি), শর্ট-সার্কিট রেশিও (SCR), প্যারালাল অপারেশন ও পাওয়ার-অ্যাঙ্গেল সমীকরণ (P = (E_f V / X_s) sin δ) থেকে প্রতি বছরই নিশ্চিত প্রশ্ন ও গাণিতিক সমস্যা আসে।',
    sections: [
      {
        heading: 'Stationary Armature Advantages & Rotor Construction: Cylindrical (Turbo) vs. Salient-Pole (Hydro)',
        body: 'আধুনিক উচ্চ-ক্ষমতাসম্পন্ন অল্টারনেটরে প্রায় সর্বদাই **Stationary Armature (Stator)** এবং **Rotating DC Field (Rotor)** ব্যবহৃত হয়। প্রাইম মুভারের (স্টিম/গ্যাস টারবাইন বনাম হাইড্রো টারবাইন) গতির ওপর ভিত্তি করে রোটরকে দুই ভাগে ভাগ করা হয়: **Cylindrical (Non-Salient)** এবং **Salient-Pole**।',
        bullets: [
          '**স্থির আর্মেচারের ৫টি প্রধান সুবিধা (Stationary Armature — BCS Guaranteed!):** (১) ১১ kV থেকে ২৫ kV পর্যন্ত উচ্চ-ভোল্টেজ (HV) স্টেটর ওয়াইন্ডিংয়ে সহজে মজবুত ইনসুলেশন দেওয়া যায়, কারণ এটি ঘূর্ণনজনিত সেন্ট্রিফিউগাল বল অনুভব করে না। (২) সরাসরি স্থির টার্মিনাল থেকে হাজার হাজার অ্যাম্পিয়ার লোড কারেন্ট সংগ্রহ করা যায়, কোনো ভারী স্লিপ রিং লাগে না। (৩) ঘূর্ণায়মান ফিল্ডে কেবল **২টি হালকা লো-ভোল্টেজ DC স্লিপ রিং** (১২৫–২৫০ V) লাগে, এমনকি আধুনিক ব্রাশলেস এক্সাইটারে স্লিপ রিংও লাগে না! (৪) স্টেটর কোরে ভেন্টিলেশন ডাক্ট ও হাইড্রোজেন/ওয়াটার কুলিং সহজ হয়। (৫) রোটরের ভর ও জড়তা কম হওয়ায় উচ্চ গতিতে (৩০০০ RPM) নিরাপদে চালানো যায়।',
          '**সিলিন্ড্রিক্যাল বা নন-স্যালিয়েন্ট রোটর (Turbo-Alternator):** উচ্চ গতির স্টিম বা গ্যাস টারবাইন চালিত (BPDB/NWPGCL/APSCL/Ashuganj/Payra Thermal Plants)। পোল সংখ্যা খুব কম (`P = 2` বা `4`), ফলে ৫০ Hz-এ সিনক্রোনাস গতি `N_s = [[120 f|P]] = 3000 RPM` বা `1500 RPM`। সেন্ট্রিফিউগাল বল সহ্য করতে এর **ব্যাস ছোট (Small Diameter)** এবং **অক্ষীয় দৈর্ঘ্য খুব বড় (Long Axial Length)** হয়।',
          '**সিলিন্ড্রিক্যাল রোটরের বৈশিষ্ট্য:** রোটরের এয়ার-গ্যাপ চারদিকে **সুষম (Uniform Air-Gap)** হওয়ায় `X_d ≈ X_q` এবং এর রিলাক্ট্যান্স পাওয়ার শূন্য। রোটরের পরিধির প্রায় দুই-তৃতীয়াংশ অংশে স্লট কেটে ফিল্ড ওয়াইন্ডিং বসানো হয় এবং বাকি এক-তৃতীয়াংশ অ-স্লটেড অংশ পোল ফেস হিসেবে কাজ করে। ফলে ফ্লাক্স বণ্টন প্রায় সাইনোসয়ডাল হয় ও উইন্ডেজ লস কম থাকে।',
          '**স্যালিয়েন্ট-পোল রোটর (Hydro-Alternator):** নিম্ন ও মধ্যম গতির জলবিদ্যুৎ কেন্দ্র (যেমন কাপ্তাই হাইড্রো প্ল্যান্ট) ও ডিজেল জেনারেটরে ব্যবহৃত হয়। পোল সংখ্যা অনেক বেশি (`P = 6` থেকে `60` বা তারও বেশি), ফলে গতি কম (`100–1000 RPM`)। এর **ব্যাস খুব বড় (Large Diameter)** এবং **অক্ষীয় দৈর্ঘ্য ছোট (Short Axial Length)** হয়।',
          '**স্যালিয়েন্ট-পোলের অসম এয়ার-গ্যাপ ও ড্যাম্পার ওয়াইন্ডিং:** প্রজেক্টেড পোলের কারণে পোল-কেন্দ্রে এয়ার-গ্যাপ সর্বনিম্ন (d-axis) এবং ইন্টার-পোলার অঞ্চলে সর্বোচ্চ (q-axis) হয় (`X_d > X_q`)। পোল শু-তে তামার শর্ট-সার্কিটেড রড বসিয়ে **Damper (Amortisseur) Winding** তৈরি করা হয়, যা লোড পরিবর্তনের সময় **Hunting (Phase Swinging)** দমন করে এবং আনব্যালান্সড লোডের নেগেটিভ-সিকুয়েন্স ফিল্ডকে প্রতিহত করে।',
          '**এক্সাইটেশন সিস্টেম (Excitation System):** রোটর ফিল্ডে ডিসি সরবরাহের জন্য শ্যাফট-মাউন্টেড DC Exciter, আধুনিক **Brushless AC Exciter** (ঘূর্ণায়মান ডায়োড রেকটিফায়ারসহ) অথবা দ্রুত-সাড়াদানকারী **Static Thyristor Exciter** ব্যবহৃত হয়, যা AVR (Automatic Voltage Regulator)-এর মাধ্যমে টার্মিনাল ভোল্টেজ ধ্রুবক রাখে।'
        ]
      },
      {
        heading: 'Pitch Factor (k_p), Distribution Factor (k_d), Harmonic Elimination & EMF Equation',
        body: 'আর্মেচার ওয়াইন্ডিংকে সম্পূর্ণ এক স্লটে না রেখে একাধিক স্লটে ছড়িয়ে (**Distributed**) এবং পূর্ণ পোল-পিচের চেয়ে সামান্য কম স্প্যানে (**Short-Pitched / Chorded**) জড়ালে উৎপন্ন ভোল্টেজ তরঙ্গ অনেক বেশি নিখুঁত সাইনোসয়ডাল হয় এবং ক্ষতিকর হারমোনিক দূর হয়।',
        bullets: [
          '**পিচ ফ্যাক্টর বা কয়েল-স্প্যান ফ্যাক্টর (`k_p` বা `k_c`):** কয়েল স্প্যান যদি পূর্ণ `180°` ইলেকট্রিক্যালের চেয়ে `α` কোণ কম (Short-Pitched by `α`) হয়, তবে দুটি কয়েল-সাইডের ভোল্টেজের ফেজর যোগফল ও গাণিতিক যোগফলের অনুপাত হলো `k_p = cos([[α|2]])`। পূর্ণ-পিচ (Full-Pitch) কয়েলের জন্য `α = 0° ⇒ k_p = 1`।',
          '**শর্ট-পিচিং দ্বারা নির্দিষ্ট হারমোনিক নির্মূল (BUET/PGCB Top Favorite!):** n-তম হারমোনিকের জন্য পিচ ফ্যাক্টর হলো `k_pn = cos([[n α|2]])`। কোনো নির্দিষ্ট n-তম হারমোনিক সম্পূর্ণ নির্মূল (`k_pn = 0`) করতে হলে `[[n α|2]] = 90° ⇒ α = [[180°|n]]` হতে হবে! যেমন: **৫ম হারমোনিক দূর করতে `α = [[180°|5]] = 36°`**, **৭ম হারমোনিক দূর করতে `α = [[180°|7]] = 25.71°`** এবং **৩য় হারমোনিক দূর করতে `α = [[180°|3]] = 60°`** (যদিও ৩-ফেজ স্টার/ডেল্টা লাইন ভোল্টেজে ৩য় হারমোনিক এমনিতেই বাতিল হয়!)।',
          '**ডিস্ট্রিবিউশন বা ব্রেডথ ফ্যাক্টর (`k_d`):** একটি ফেজের কয়েলগুলোকে প্রতি পোলে `m` সংখ্যক পাশাপাশি স্লটে (`m = [[Slots|Poles × Phases]]`) ছড়িয়ে বসালে পাশাপাশি স্লটের ইলেকট্রিক্যাল কোণ `β = [[180°|Slots/Pole]]` হয়। ফলে ফেজর যোগফল কমে হয়: `k_d = [[sin(m β / 2)|m sin(β / 2)]]`। n-তম হারমোনিকের জন্য `k_dn = [[sin(m n β / 2)|m sin(n β / 2)]]`। কনসেন্ট্রেটেড ওয়াইন্ডিংয়ে `m = 1 ⇒ k_d = 1`।',
          '**ইউনিফর্মলি ডিস্ট্রিবিউটেড ওয়াইন্ডিংয়ের সীমা:** যদি `m → ∞` এবং `β → 0` হয় অথচ ফেজ-স্প্রেড `m β = 60°` (৩-ফেজ মেশিনে আদর্শ `60°` ফেজ বেল্ট) স্থির থাকে, তবে `k_d = [[sin(30°)|π / 6]] = [[0.5|0.5236]] = 0.9549 ≈ 0.955`!',
          '**অল্টারনেটরের ইএমএফ সমীকরণ (EMF Equation — Theraja Standard):** একটি সাইনোসয়ডাল ফ্লাক্স `Φ` (Wb/pole), ফ্রিকোয়েন্সি `f` (Hz) এবং প্রতি ফেজে সিরিজ টার্ন সংখ্যা `T_ph = [[Z_ph|2]]` হলে গড় ইএমএফ `E_avg = 4 f Φ T_ph`। ফর্ম ফ্যাক্টর `K_f = 1.11` এবং ওয়াইন্ডিং ফ্যাক্টর `k_w = k_p k_d` গুণ করলে প্রতি-ফেজ RMS ইএমএফ হয়: `E_ph = 4.44 k_p k_d f Φ T_ph` Volt।',
          '**স্টার বনাম ডেল্টা সংযোগ:** অল্টারনেটর প্রায় সর্বদাই **Star (Y)** সংযোগে রাখা হয় (যাতে নিউট্রাল গ্রাউন্ডিং করা যায়, `1/√3` কম ফেজ ইনসুলেশন লাগে এবং ৩য় হারমোনিক সার্কুলেটিং কারেন্ট না থাকে), তাই লাইন ভোল্টেজ `E_L = √3 E_ph`।'
        ]
      },
      {
        heading: 'Armature Reaction at Different Power Factors & Synchronous Impedance (Z_s = R_a + jX_s)',
        body: 'আর্মেচার ওয়াইন্ডিংয়ে লোড কারেন্ট `I_a` প্রবাহিত হলে যে ঘূর্ণায়মান আর্মেচার MMF (`F_a`) তৈরি হয় তা প্রধান ফিল্ড MMF (`F_f`)-এর সাথে একই সিনক্রোনাস গতিতে ঘোরে এবং মূল এয়ার-গ্যাপ ফ্লাক্সকে বিকৃত, দুর্বল বা শক্তিশালী করে — এই ক্রিয়াকেই **Armature Reaction** বলে। এর প্রকৃতি সম্পূর্ণরূপে লোডের **Power Factor (`cos φ`)**-এর ওপর নির্ভরশীল!',
        diagram: 'fig-sync-gen-phasor',
        diagramCaption: 'Fig 8.1: Per-Phase Equivalent Circuit and Lagging Power Factor Phasor Diagram of a Cylindrical-Rotor Synchronous Generator showing E_f = V + I_a R_a + j I_a X_s and Power Angle δ.',
        bullets: [
          '**ইউনিটি পাওয়ার ফ্যাক্টর (Unity PF, `φ = 0°` — Purely Resistive Load):** আর্মেচার ফ্লাক্স `Φ_a` প্রধান ফিল্ড ফ্লাক্স `Φ_f`-এর সাথে ঠিক `90°` লম্বভাবে থাকে। ফলে আর্মেচার রিঅ্যাকশন **সম্পূর্ণ ক্রস-ম্যাগনেটাইজিং (Purely Cross-Magnetizing / Distorting)** হয় — পোল-টিপের এক পাশে ফ্লাক্স দুর্বল ও অন্য পাশে শক্তিশালী হয় এবং টার্মিনাল ভোল্টেজ সামান্য কমে।',
          '**জিরো ল্যাগিং পাওয়ার ফ্যাক্টর (Zero PF Lagging, `φ = 90° lag` — Pure Inductive Load):** আর্মেচার কারেন্ট `E_f` থেকে `90°` পিছিয়ে থাকায় `Φ_a` মূল ফিল্ড ফ্লাক্স `Φ_f`-এর ঠিক `180°` বিপরীতে কাজ করে। ফলে আর্মেচার রিঅ্যাকশন **সম্পূর্ণ ডিম্যাগনেটাইজিং (Purely Demagnetizing)** হয় — মূল ফ্লাক্স ব্যাপকভাবে কমে যায় এবং টার্মিনাল ভোল্টেজ তীব্রভাবে নিচে নেমে আসে!',
          '**জিরো লিডিং পাওয়ার ফ্যাক্টর (Zero PF Leading, `φ = 90° lead` — Pure Capacitive Load):** আর্মেচার কারেন্ট `E_f` থেকে `90°` এগিয়ে থাকায় `Φ_a` মূল ফিল্ড ফ্লাক্স `Φ_f`-এর ঠিক একই দিকে (`0°`) যোগ হয়। ফলে আর্মেচার রিঅ্যাকশন **সম্পূর্ণ ম্যাগনেটাইজিং (Purely Magnetizing)** হয় — নেট ফ্লাক্স বেড়ে যায় এবং টার্মিনাল ভোল্টেজ `V` বেড়ে `E_f`-এর চেয়েও বেশি হয়ে যেতে পারে (**Ferranti-like Self-Excitation Effect**)!',
          '**সাধারণ ল্যাগিং ও লিডিং লোড:** `0.8` ল্যাগিং লোডে আর্মেচার রিঅ্যাকশন আংশিক ডিম্যাগনেটাইজিং ও আংশিক ক্রস-ম্যাগনেটাইজিং হয়; আর `0.8` লিডিং লোডে আংশিক ম্যাগনেটাইজিং ও আংশিক ক্রস-ম্যাগনেটাইজিং হয়।',
          '**সিনক্রোনাস রিঅ্যাক্ট্যান্স (`X_s`) ও ইম্পিড্যান্স (`Z_s`):** আর্মেচার রিঅ্যাকশনজনিত ভোল্টেজ ড্রপকে একটি কাল্পনিক রিঅ্যাক্ট্যান্স `X_ar` হিসেবে মডেল করা হয়। এর সাথে প্রকৃত আর্মেচার লিকেজ রিঅ্যাক্ট্যান্স `X_l` যোগ করলে **Synchronous Reactance `X_s = X_l + X_ar`** পাওয়া যায় এবং মোট **Synchronous Impedance `Z_s = R_a + j X_s`** (বড় অল্টারনেটরে `X_s ≫ R_a`, সাধারণত `R_a ≈ 0.01 X_s`)।',
          '**অল্টারনেটরের মৌলিক ফেজর সমীকরণ:** প্রতি ফেজে `E_f = V + I_a (R_a + j X_s) = V + I_a R_a + j I_a X_s`। স্কেলার আকারে `E_f = √((V cos φ + I_a R_a)^2 + (V sin φ ± I_a X_s)^2)` যেখানে **ল্যাগিং PF-এ `+`** এবং **লিডিং PF-এ `−`** চিহ্ন বসে।'
        ]
      },
      {
        heading: 'Voltage Regulation (%VR), OCC/SCC Tests, Regulation Methods (EMF, MMF, Potier) & SCR',
        body: 'স্থির গতি এবং স্থির ফিল্ড উত্তেজনায় (`I_f = const`) পূর্ণ লোড হঠাৎ সরিয়ে নিলে অল্টারনেটরের টার্মিনাল ভোল্টেজ যত শতাংশ বৃদ্ধি পায়, তাকে **Voltage Regulation (`%VR`)** বলে। বড় অল্টারনেটরে সরাসরি ফুল-লোড টেস্ট অসম্ভব হওয়ায় ওপেন-সার্কিট ও শর্ট-সার্কিট টেস্টের মাধ্যমে পরোক্ষভাবে রেগুলেশন নির্ণয় করা হয়।',
        bullets: [
          '**ভোল্টেজ রেগুলেশনের সংজ্ঞা ও লিডিং PF-এ নেগেটিভ রেগুলেশন:** `%VR = [[E_f − V|V]] × 100%`। ল্যাগিং ও ইউনিটি PF লোডে `E_f > V` হওয়ায় `%VR` সর্বদা **ধনাত্মক (+ve)** হয়। কিন্তু **লিডিং (Capacitive) PF লোডে** ম্যাগনেটাইজিং আর্মেচার রিঅ্যাকশনের কারণে লোডেড টার্মিনাল ভোল্টেজ `V > E_f` হতে পারে, ফলে `%VR` **ঋণাত্মক (−ve)** হয়! একটি নির্দিষ্ট লিডিং PF-এ `E_f = V` হয়ে **Zero Voltage Regulation** পাওয়া যায়।',
          '**OCC (Open-Circuit Characteristic) ও SCC (Short-Circuit Characteristic):** রেটেড গতিতে লোড খোলা রেখে `V_oc` বনাম `I_f` গ্রাফ হলো **OCC** (চৌম্বক সম্পৃক্তির কারণে ওপরের দিকে বেঁকে যায়)। আর্মেচার টার্মিনাল শর্ট করে `I_sc` বনাম `I_f` গ্রাফ হলো **SCC** — এটি মূলবিন্দুগামী একটি নিখুঁত **সরলরেখা (Straight Line)**, কারণ শর্ট-সার্কিটে ডিম্যাগনেটাইজিং আর্মেচার রিঅ্যাকশন কোরকে অসম্পৃক্ত (Unsaturated) রাখে!',
          '**সিনক্রোনাস ইম্পিড্যান্স বা EMF পদ্ধতি (Pessimistic Method):** একই ফিল্ড কারেন্ট `I_f`-এ `Z_s = [[V_oc(ph)|I_sc]]` বের করে `E_f` নির্ণয় করা হয়। যেহেতু SCC অসম্পৃক্ত অবস্থায় নেওয়া হয় তাই `Z_s`-এর মান প্রকৃত স্যাচুরেটেড মানের চেয়ে বেশি আসে। ফলে এটি প্রকৃত রেগুলেশনের চেয়ে **বেশি মান দেয়** — তাই একে **Pessimistic Method** বলে।',
          '**অ্যাম্পিয়ার-টার্ন বা MMF পদ্ধতি (Optimistic Method):** এটি EMF পদ্ধতির বিপরীত — এখানে ভোল্টেজের পরিবর্তে ফিল্ড MMF যোগ করা হয় এবং `X_l`-এর প্রভাবকে অসম্পৃক্তভাবে ধরে নেওয়ায় এটি প্রকৃত রেগুলেশনের চেয়ে **কম মান দেয়**। তাই একে **Optimistic Method** বলে।',
          '**জিরো পাওয়ার ফ্যাক্টর বা পটিয়ার ট্রায়াঙ্গল পদ্ধতি (ZPF / Potier Method — Most Accurate!):** OCC এবং রেটেড কারেন্টে Zero-PF Lagging লোড কার্ভ থেকে **Potier Triangle** এঁকে লিকেজ রিঅ্যাক্ট্যান্স ড্রপ `I_a X_l` এবং আর্মেচার রিঅ্যাকশন MMF আলাদা করা হয়। এটি সবচেয়ে নিখুঁত পদ্ধতি (ASA পদ্ধতি এরই পরিবর্তিত রূপ)।',
          '**শর্ট-সার্কিট রেশিও (SCR — PGCB/BPDB Favorite!):** `SCR = [[I_f for rated V_oc on OCC|I_f for rated I_sc on SCC]] = [[1|X_s(pu) saturated]]`। হাইড্রো/স্যালিয়েন্ট-পোল মেশিনে `SCR ≈ 1.0–1.5`, টার্বো-অল্টারনেটরে `SCR ≈ 0.5–0.9`। **উচ্চ SCR** মানে ছোট `X_s`, ভালো ভোল্টেজ রেগুলেশন ও বেশি স্টেবিলিটি লিমিট, কিন্তু শর্ট-সার্কিট ফল্ট কারেন্ট বেশি এবং মেশিনের আকার ও দাম বেশি হয়!'
        ]
      },
      {
        heading: 'Parallel Operation, Synchronizing Conditions, Synchroscope & Active/Reactive Load Sharing',
        body: 'জাতীয় গ্রিডে (PGCB Grid / Infinite Bus) শত শত অল্টারনেটর একসাথে প্যারালালে চলে। কোনো নতুন (Incoming) অল্টারনেটরকে চালু বাসবারে সংযুক্ত করার প্রক্রিয়াকে **Synchronizing** বলে; শর্ত ভঙ্গ করলে বিশাল সার্কুলেটিং কারেন্টে জেনারেটর পুড়ে যেতে পারে।',
        bullets: [
          '**প্যারালাল অপারেশনের ৪টি বাধ্যতামূলক শর্ত (Synchronizing Conditions):** (১) **সমান টার্মিনাল ভোল্টেজ** (`V_in = V_bus`, এক্সাইটেশন/`I_f` নিয়ন্ত্রণ করে মেলানো হয়), (২) **সমান ফ্রিকোয়েন্সি** (`f_in = f_bus`, প্রাইম মুভারের গভর্নর/স্টিম ভালভ দিয়ে মেলানো হয়), (৩) **অভিন্ন ফেজ সিকুয়েন্স** (`R-Y-B` = `R-Y-B`, কেবল ৩-ফেজ মেশিনের জন্য বাধ্যতামূলক!), এবং (৪) **শূন্য ফেজ কোণ পার্থক্য** (`δ_phase = 0°`, ইনকামিং ভোল্টেজ বাসবার ভোল্টেজের সাথে ঠিক ইন-ফেজে থাকতে হবে)।',
          '**ড্রার্ক ল্যাম্প, ব্রাইট ল্যাম্প ও সিনক্রোস্কোপ (Synchronizing Methods):** Three Dark Lamp পদ্ধতিতে তিনটি বাতি একসাথে নিভে গেলে (এবং ধীরে ধীরে জ্বললে-নিভলে) সিনক্রোনাইজেশন সম্পন্ন হয়; যদি বাতিগুলো একটার পর একটা জ্বলে-নেভে তবে **Phase Sequence ভুল**! আধুনিক সাবস্টেশনে **Synchroscope** ব্যবহৃত হয় — এর কাঁটা ঘড়ির কাঁটার দিকে ঘুরলে Incoming মেশিন **Too Fast**, বিপরীতে ঘুরলে **Too Slow**, এবং ১২টার ঘরে স্থির হলে ব্রেকার ক্লোজ করা হয় (মনে রাখবেন: সিনক্রোস্কোপ ফেজ সিকুয়েন্স দেখায় না, কেবল ফ্রিকোয়েন্সি ও ফেজ কোণ দেখায়!)।',
          '**অ্যাক্টিভ পাওয়ার (MW) লোড শেয়ারিং — গভর্নর / স্টিম ইনপুট নিয়ন্ত্রণ (Crucial Concept!):** ইনফিনিট বাসে সংযুক্ত অল্টারনেটরের **সক্রিয় ক্ষমতা (Active Power P)** কেবল প্রাইম মুভারের মেকানিক্যাল ইনপুট (Steam/Water Valve বা Governor setting) বাড়িয়ে পরিবর্তন করা যায়! এতে লোড অ্যাঙ্গেল `δ` বাড়ে এবং `P = [[E_f V|X_s]] sin δ` বৃদ্ধি পায়।',
          '**রিঅ্যাক্টিভ পাওয়ার (MVAR) লোড শেয়ারিং — ফিল্ড এক্সাইটেশন (`I_f`) নিয়ন্ত্রণ:** প্রাইম মুভার ইনপুট স্থির রেখে কেবল **ফিল্ড কারেন্ট `I_f`** বাড়ালে (Over-excitation) অল্টারনেটরের `E_f` বাড়ে, ফলে সক্রিয় ক্ষমতা `P` অপরিবর্তিত থাকে কিন্তু **ল্যাগিং রিঅ্যাক্টিভ পাওয়ার `Q` সরবরাহ বাড়ে** এবং পাওয়ার ফ্যাক্টর কমে যায় (আরও ল্যাগিং হয়)। এক্সাইটেশন কমালে `Q` কমে এবং লিডিং PF-এ চলে যেতে পারে।',
          '**সোনালি নিয়ম (Golden Rule for BCS/PGCB Viva):** ইনফিনিট বাসে অল্টারনেটরের **Active Power (`P`) ও Frequency (`f`)** নিয়ন্ত্রণ করে **Prime Mover Governor**, আর **Reactive Power (`Q`) ও Voltage (`V`)** নিয়ন্ত্রণ করে **Field Excitation (`I_f` / AVR)**!',
          '**সিনক্রোনাইজিং পাওয়ার ও টর্ক:** দুটি প্যারালাল মেশিনের মধ্যে গতি সামান্য বিচ্যুত হলে `X_s ≫ R_a` হওয়ায় যে সার্কুলেটিং কারেন্ট তৈরি হয় তা অগ্রগামী মেশিনকে ব্রেক দেয় (অতিরিক্ত লোড চাপায়) এবং পিছিয়ে পড়া মেশিনকে ত্বরান্বিত করে — এই স্বয়ংক্রিয় স্থিতিশীলতাকেই **Synchronizing Action** বলে।'
        ]
      },
      {
        heading: 'Power-Angle Equation, Static Stability Limit (δ = 90°) & Salient-Pole Reluctance Power',
        body: 'সিনক্রোনাস জেনারেটরের স্থায়িত্ব (Power System Stability) ও সর্বোচ্চ বিদ্যুৎ সঞ্চালন ক্ষমতা নির্ধারণ করে এর **Power-Angle Characteristic (`P` বনাম `δ`)**। এখানে `δ` হলো অভ্যন্তরীণ ইএমএফ `E_f` এবং টার্মিনাল ভোল্টেজ `V`-এর মধ্যবর্তী **Torque / Power Angle**।',
        bullets: [
          '**নন-স্যালিয়েন্ট (Cylindrical) অল্টারনেটরের পাওয়ার-অ্যাঙ্গেল সমীকরণ:** `R_a ≈ 0` ধরলে প্রতি ফেজে `P_ph = [[E_f V|X_s]] sin δ` এবং ৩-ফেজে `P_3φ = [[3 E_f V|X_s]] sin δ = [[E_L V_L|X_s]] sin δ` (যেখানে `E_L, V_L` লাইন-টু-লাইন ভোল্টেজ এবং `X_s` প্রতি ফেজ রিঅ্যাক্ট্যান্স)।',
          '**স্ট্যাটিক স্টেবিলিটি লিমিট (`δ = 90°`):** `sin δ`-এর সর্বোচ্চ মান `1` যখন `δ = 90°`। তাই তাত্ত্বিক সর্বোচ্চ ক্ষমতা (Static Stability Limit বা Pull-out Power) হলো `P_max = [[E_f V|X_s]]`। `δ > 90°` হলে `[[dP|dδ]] < 0` হয়ে যায়, ফলে জেনারেটর সিনক্রোনিজম হারায় (**Loss of Synchronism / Pole Slipping**)! স্বাভাবিক রেটেড অপারেশনে `δ` সাধারণত `20°–35°` রাখা হয়।',
          '**রিঅ্যাক্টিভ পাওয়ার সমীকরণ (`Q`):** জেনারেটর থেকে সরবরাহকৃত প্রতি-ফেজ রিঅ্যাক্টিভ পাওয়ার `Q_ph = [[V|X_s]] (E_f cos δ − V)`। যখন `E_f cos δ > V` (Over-excited), `Q > 0` (জেনারেটর গ্রিডে ল্যাগিং VAR সরবরাহ করে); যখন `E_f cos δ < V` (Under-excited), `Q < 0` (জেনারেটর গ্রিড থেকে ল্যাগিং VAR শোষণ করে)।',
          '**সিনক্রোনাইজিং পাওয়ার কো-এফিশিয়েন্ট (`P_sy`):** `P_sy = [[dP|dδ]] = [[E_f V|X_s]] cos δ` (W/rad)। এটি পাওয়ার-অ্যাঙ্গেল বক্ররেখার ঢাল (Slope); `δ = 0°`-এ স্টিফনেস সর্বোচ্চ এবং `δ = 90°`-এ শূন্য হয়।',
          '**স্যালিয়েন্ট-পোল অল্টারনেটরের পাওয়ার সমীকরণ (Two-Reaction Theory — Blondel):** স্যালিয়েন্ট পোলে `X_d > X_q` হওয়ায় মোট পাওয়ার দুটি অংশের সমষ্টি: `P = [[E_f V|X_d]] sin δ + [[V^2|2]] ([[1|X_q]] − [[1|X_d]]) sin 2δ`। প্রথম অংশ হলো **Electromagnetic (Excitation) Power** এবং দ্বিতীয় অংশ হলো **Reluctance Power**!',
          '**রিলাক্ট্যান্স পাওয়ারের বিস্ময়কর প্রভাব:** রিলাক্ট্যান্স পাওয়ার ফিল্ড এক্সাইটেশন `E_f`-এর ওপর নির্ভর করে না! অর্থাৎ ফিল্ড কারেন্ট হঠাৎ শূন্য (`E_f = 0`) হলেও স্যালিয়েন্ট-পোল জেনারেটর কিছু পাওয়ার সরবরাহ করতে পারে এবং এর সর্বোচ্চ পাওয়ার `δ = 90°`-এর আগেই (প্রায় `65°–75°`-এ) অর্জিত হয়, ফলে এটি বেশি স্টিফ (Higher Synchronizing Power) হয়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Cylindrical (Non-Salient) vs. Salient-Pole Rotor Alternators Master Comparison',
        headers: ['Parameter / Feature', 'Cylindrical (Non-Salient) Rotor', 'Salient-Pole (Projected) Rotor'],
        rows: [
          ['Prime Mover Type', 'High-speed Steam Turbine & Gas Turbine (Thermal / CCPP)', 'Low/Medium-speed Hydro Turbine (Water) & Diesel Engine'],
          ['Number of Poles (P)', '2 or 4 poles only', '6 to 60+ poles (large number of poles)'],
          ['Synchronous Speed (50 Hz)', '3000 RPM (2-pole) or 1500 RPM (4-pole)', '100 RPM to 1000 RPM (low speed)'],
          ['Diameter vs Axial Length', 'Small diameter, very long axial length', 'Large diameter, short axial length'],
          ['Air-Gap Geometry', 'Uniform air-gap throughout periphery', 'Non-uniform (min at pole center d-axis, max at q-axis)'],
          ['Direct & Quadrature Reactance', 'X_d ≈ X_q = X_s (Single reactance)', 'X_d > X_q (Typically X_q ≈ 0.6 X_d)'],
          ['Reluctance Power Component', 'Zero (since X_d = X_q)', 'Significant: (V²/2)(1/X_q − 1/X_d) sin 2δ'],
          ['Damper Winding Need', 'Solid forged steel rotor body acts as natural damper', 'Separate copper Damper/Amortisseur bars in pole shoes'],
          ['Windage Loss & Noise', 'Low windage loss, quieter operation', 'Higher windage loss and aerodynamic noise'],
          ['Typical SCR Value', '0.5 to 0.9 (lower SCR, compact design)', '1.0 to 1.5 (higher SCR, high stability)']
        ]
      },
      {
        title: 'Armature Reaction, Generated EMF & Voltage Regulation Across Load Power Factors',
        headers: ['Load Power Factor (cos φ)', 'Armature Reaction Nature', 'Effect on Main Air-Gap Flux', 'Relation Between E_f & V', 'Voltage Regulation (%VR)'],
        rows: [
          ['Unity PF (1.0, Resistive)', 'Purely Cross-Magnetizing (Distorting)', 'Distorts flux; slight net drop due to saturation', 'E_f slightly > V', 'Small Positive (+ve)'],
          ['Lagging PF (e.g., 0.8 lag)', 'Partly Demagnetizing + Partly Cross-Magnetizing', 'Weakens main air-gap flux significantly', 'E_f > V (substantially)', 'Moderate to High Positive (+ve)'],
          ['Zero PF Lagging (Pure L)', 'Purely Demagnetizing (180° opposing)', 'Maximum reduction of main air-gap flux', 'E_f = V + I_a X_s (max)', 'Maximum Positive (+ve)'],
          ['Leading PF (e.g., 0.8 lead)', 'Partly Magnetizing + Partly Cross-Magnetizing', 'Strengthens main air-gap flux', 'E_f can be < V', 'Small Positive, Zero, or Negative (−ve)'],
          ['Critical Leading PF', 'Magnetizing cancels impedance drop exactly', 'Flux boost exactly compensates I_a Z_s drop', 'E_f = V exactly', 'Zero Voltage Regulation (0%)'],
          ['Zero PF Leading (Pure C)', 'Purely Magnetizing (0° aiding)', 'Maximum increase in air-gap flux (Over-voltage risk)', 'E_f = V − I_a X_s (min)', 'Maximum Negative (−ve)'],
          ['Open-Circuit (No Load)', 'Zero Armature Reaction (I_a = 0)', 'Pure field flux Φ_f only', 'V = E_f', 'Reference condition'],
          ['Dead Short-Circuit (V = 0)', 'Almost Purely Demagnetizing (X_s ≫ R_a)', 'Core remains unsaturated; linear SCC curve', 'E_f = I_sc Z_s', 'Used with OCC to find Z_s & SCR']
        ]
      },
      {
        title: 'Voltage Regulation Methods & Parallel Operation Control Matrix (BCS / PGCB Vault)',
        headers: ['Method / Control Action', 'Underlying Principle / Input Varied', 'Accuracy / Practical Outcome', 'Exam Keyword / Viva Fact'],
        rows: [
          ['EMF (Synchronous Impedance) Method', 'Uses constant unsaturated Z_s = V_oc / I_sc from OCC & SCC', 'Gives HIGHER %VR than actual value', 'Pessimistic Method (Worst-case conservative estimate)'],
          ['MMF (Ampere-Turn) Method', 'Adds field MMFs phasorially using OCC & SCC', 'Gives LOWER %VR than actual value', 'Optimistic Method (Best-case underestimate)'],
          ['ZPF (Potier Triangle) Method', 'Separates leakage X_l & armature MMF using OCC + ZPF curve', 'Very close to actual test value', 'Most Accurate Standard Method (with ASA)'],
          ['Increase Steam/Governor Input (Infinite Bus)', 'Increases mechanical torque T_m at constant I_f', 'Active power P & angle δ increase; f stays fixed', 'Controls MW load sharing (NOT voltage!)'],
          ['Increase Field Current I_f (Infinite Bus)', 'Increases E_f at constant mechanical input P', 'Lagging MVAR output increases; PF drops (more lagging)', 'Controls MVAR sharing & excitation'],
          ['Dark Lamp Method (All 3 flicker together)', 'Lamps across breaker poles dim simultaneously', 'Phase sequence is CORRECT; close at dark center', 'Sequential flickering = WRONG phase sequence'],
          ['Synchroscope Pointer Rotating Clockwise', 'Incoming frequency f_in > Busbar frequency f_bus', 'Incoming machine is running TOO FAST', 'Reduce prime mover speed before closing breaker'],
          ['Synchroscope Pointer Rotating Counter-Clockwise', 'Incoming frequency f_in < Busbar frequency f_bus', 'Incoming machine is running TOO SLOW', 'Increase prime mover speed before closing breaker'],
          ['High SCR Design (Large Air-Gap)', 'SCR = 1 / X_s(pu) is increased', 'Better VR & higher P_max, but higher fault current & cost', 'Hydro units have higher SCR than Turbo units']
        ]
      }
    ],
    formulas: [
      {
        name: 'Synchronous Speed & Frequency Relation (সিনক্রোনাস গতি ও ফ্রিকোয়েন্সি)',
        eq: 'N_s = [[120 f|P]] RPM   ⇒   f = [[P N_s|120]] Hz   |   ω_s = [[2π N_s|60]] rad/s'
      },
      {
        name: 'Pitch / Chording Factor & Harmonic Elimination (পিচ ফ্যাক্টর)',
        eq: 'k_p = cos([[α|2]])   |   k_pn = cos([[n α|2]])   |   Eliminate n-th harmonic: α = [[180°|n]]'
      },
      {
        name: 'Distribution / Breadth Factor (ডিস্ট্রিবিউশন ফ্যাক্টর)',
        eq: 'k_d = [[sin(m β / 2)|m sin(β / 2)]]   where   β = [[180°|Slots / Pole]]  ,  m = [[Slots|Poles × Phases]]'
      },
      {
        name: 'Alternator Per-Phase & Line EMF Equation (ইএমএফ সমীকরণ)',
        eq: 'E_ph = 4.44 k_p k_d f Φ T_ph V   (T_ph = [[Z_ph|2]])   |   Star: E_L = √3 E_ph'
      },
      {
        name: 'Synchronous Impedance & Scalar Generated EMF (E_f)',
        eq: 'Z_s = R_a + j X_s   |   E_f = √((V cos φ + I_a R_a)^2 + (V sin φ ± I_a X_s)^2)   (+ Lag, − Lead)'
      },
      {
        name: 'Percentage Voltage Regulation (%VR)',
        eq: '%VR = [[E_f − V|V]] × 100%   (Negative VR possible at Leading Power Factor!)'
      },
      {
        name: 'Synchronous Impedance from OCC/SCC & Short-Circuit Ratio (SCR)',
        eq: 'Z_s = [[V_oc(ph)|I_sc]]_(same I_f)   |   SCR = [[I_f(rated V_oc)|I_f(rated I_sc)]] = [[1|X_s(pu)]]'
      },
      {
        name: 'Cylindrical-Rotor Power-Angle Equation & Static Stability Limit',
        eq: 'P_3φ = [[3 E_f V|X_s]] sin δ = [[E_L V_L|X_s]] sin δ   |   P_max = [[E_L V_L|X_s]]   (at δ = 90°)'
      },
      {
        name: 'Salient-Pole Power-Angle Equation (Electromagnetic + Reluctance Power)',
        eq: 'P_ph = [[E_f V|X_d]] sin δ + [[V^2|2]] ([[1|X_q]] − [[1|X_d]]) sin 2δ'
      },
      {
        name: 'Reactive Power & Synchronizing Power Coefficient (P_sy)',
        eq: 'Q_ph = [[V|X_s]] (E_f cos δ − V)   |   P_sy = [[dP|dδ]] = [[E_f V|X_s]] cos δ  W/rad'
      }
    ],
    workedExamples: [
      {
        title: 'Pitch Factor (k_p), Distribution Factor (k_d) & Star Line EMF of a 3-Phase Alternator',
        problem: 'A 3-phase, 4-pole, 50 Hz star-connected alternator has 36 stator slots with 8 conductors per slot. The coils are short-pitched by 2 slots (coil span = 7 slots). If the useful flux per pole is 0.05 Wb (sinusoidally distributed), calculate: (a) pitch factor k_p, (b) distribution factor k_d, (c) phase EMF E_ph, and (d) line-to-line EMF E_L.',
        steps: 'Given Data:\nP = 4,  f = 50 Hz,  Total Slots S = 36,  Conductors/slot = 8,  Short-pitch = 2 slots,  Φ = 0.05 Wb\n\nStep 1 (Slots per Pole, Slot Angle β & Slots/Pole/Phase m):\nSlots per pole = [[S|P]] = [[36|4]] = 9 slots/pole\nSlot angular pitch: β = [[180°|Slots/pole]] = [[180°|9]] = 20° (electrical)\nSlots per pole per phase: m = [[Slots/pole|3]] = [[9|3]] = 3\n\nStep 2 (Pitch Factor k_p):\nChording angle α = (Short-pitched slots) × β = 2 × 20° = 40°\nFormula: k_p = cos([[α|2]])\nk_p = cos([[40°|2]]) = cos(20°) = ==0.9397==\n\nStep 3 (Distribution Factor k_d):\nFormula: k_d = [[sin(m β / 2)|m sin(β / 2)]]\nk_d = [[sin(3 × 20° / 2)|3 sin(20° / 2)]] = [[sin(30°)|3 sin(10°)]] = [[0.5000|3 × 0.17365]] = [[0.5000|0.52094]] = ==0.9598==\n\nStep 4 (Turns per Phase T_ph):\nTotal conductors Z = 36 × 8 = 288\nConductors per phase Z_ph = [[288|3]] = 96\nTurns per phase T_ph = [[Z_ph|2]] = [[96|2]] = 48 turns/phase\n\nStep 5 (Induced Phase EMF E_ph & Star Line EMF E_L):\nFormula: E_ph = 4.44 k_p k_d f Φ T_ph\nE_ph = 4.44 × 0.9397 × 0.9598 × 50 × 0.05 × 48\nE_ph = 4.44 × 0.90192 × 120 = ==480.54 V==\nFor Star connection: E_L = √3 × E_ph = 1.73205 × 480.54 = ==832.32 V==\n\nAnswer: k_p = ==0.9397==, k_d = ==0.9598==, E_ph = ==480.54 V==, E_L = ==832.32 V==.',
        shortcut: 'মনে রাখবেন: `m = 3, β = 20°` (অর্থাৎ `60°` ফেজ বেল্ট) হলে `k_d` সর্বদা `0.9598 ≈ 0.96` হয়! আর `T_ph = Z_ph / 2` করতে ভুলবেন না (২টি কন্ডাক্টরে ১টি টার্ন)!'
      },
      {
        title: 'Harmonic Elimination by Short-Pitching (5th Harmonic Elimination & Effect on Fundamental/7th)',
        problem: 'Find the minimum chording (short-pitch) angle α required to completely eliminate the 5th space harmonic from the EMF waveform of an alternator. For this chording angle, calculate the resulting pitch factors for the fundamental (k_p1), 3rd harmonic (k_p3), 5th harmonic (k_p5), and 7th harmonic (k_p7).',
        steps: 'Given Data:\nHarmonic to be eliminated: n = 5\n\nStep 1 (Chording Angle α for Zero 5th Harmonic):\nFormula: k_pn = cos([[n α|2]])\nTo eliminate the 5th harmonic, set k_p5 = 0:\ncos([[5 α|2]]) = 0  ⇒  [[5 α|2]] = 90°\nα = [[180°|5]] = ==36°==  (Coil span = 180° − 36° = 144° electrical, or [[4|5]] of full pitch)\n\nStep 2 (Fundamental Pitch Factor k_p1):\nk_p1 = cos([[1 × 36°|2]]) = cos(18°) = ==0.9511==\n(Only 4.89% sacrifice in fundamental EMF to completely destroy the 5th harmonic!)\n\nStep 3 (3rd, 5th & 7th Harmonic Pitch Factors):\nk_p3 = cos([[3 × 36°|2]]) = cos(54°) = ==0.5878==\nk_p5 = cos([[5 × 36°|2]]) = cos(90°) = ==0.0000== (Eliminated ✓)\nk_p7 = cos([[7 × 36°|2]]) = cos(126°) = ==−0.5878== (Magnitude reduced to 58.78%)\n\nAnswer: α = ==36°==, k_p1 = ==0.9511==, k_p3 = ==0.5878==, k_p5 = ==0==, k_p7 = ==−0.5878==.',
        shortcut: 'দ্রুত শর্টকাট: n-তম হারমোনিক নির্মূলের শর্ট-পিচ কোণ সরাসরি `α = [[180°|n]]`! ৫ম ⇒ `36°`, ৭ম ⇒ `25.71°`, ৩য় ⇒ `60°`। আর ৫ম ও ৭ম দুটোই কমাতে বাস্তবে প্রায় `30°` (`[[5|6]]` পিচ) ব্যবহার করা হয়!'
      },
      {
        title: 'Alternator Voltage Regulation by EMF Method (0.8 Lagging, Unity & 0.8 Leading PF)',
        problem: 'A 1000 kVA, 3300 V, 3-phase, star-connected alternator has an effective armature resistance of R_a = 0.5 Ω/phase and synchronous reactance of X_s = 5 Ω/phase. Calculate the full-load percentage voltage regulation at: (a) 0.8 power factor lagging, (b) unity power factor, and (c) 0.8 power factor leading.',
        diagram: 'fig-sync-gen-phasor',
        diagramCaption: 'Lagging PF phasor geometry E_f = V + I_a R_a + j I_a X_s used to compute E_f and %VR in the EMF method.',
        steps: 'Given Data:\nS = 1000 kVA,  V_L = 3300 V (Star),  R_a = 0.5 Ω/ph,  X_s = 5 Ω/ph\n\nStep 1 (Per-Phase Terminal Voltage V & Full-Load Current I_a):\nV = [[V_L|√3]] = [[3300|1.73205]] = 1905.26 V/phase\nI_a = [[S|√3 V_L]] = [[1000 × 10^3|1.73205 × 3300]] = 174.95 A/phase\nResistive drop: I_a R_a = 174.95 × 0.5 = 87.48 V\nReactive drop: I_a X_s = 174.95 × 5 = 874.77 V\n\nStep 2 (Case a — 0.8 PF Lagging: cos φ = 0.8, sin φ = 0.6, use + sign):\nFormula: E_f = √((V cos φ + I_a R_a)^2 + (V sin φ + I_a X_s)^2)\nV cos φ + I_a R_a = (1905.26 × 0.8) + 87.48 = 1524.21 + 87.48 = 1611.69 V\nV sin φ + I_a X_s = (1905.26 × 0.6) + 874.77 = 1143.16 + 874.77 = 2017.93 V\nE_f(lag) = √(1611.69^2 + 2017.93^2) = √(2,597,545 + 4,072,041) = 2582.55 V\n%VR(lag) = [[2582.55 − 1905.26|1905.26]] × 100% = ==+35.55%==\n\nStep 3 (Case b — Unity PF: cos φ = 1.0, sin φ = 0):\nE_f(upf) = √((V + I_a R_a)^2 + (I_a X_s)^2) = √((1905.26 + 87.48)^2 + 874.77^2)\nE_f(upf) = √(1992.74^2 + 874.77^2) = 2176.28 V\n%VR(upf) = [[2176.28 − 1905.26|1905.26]] × 100% = ==+14.23%==\n\nStep 4 (Case c — 0.8 PF Leading: cos φ = 0.8, sin φ = 0.6, use − sign):\nFormula: E_f = √((V cos φ + I_a R_a)^2 + (V sin φ − I_a X_s)^2)\nV sin φ − I_a X_s = 1143.16 − 874.77 = 268.39 V\nE_f(lead) = √(1611.69^2 + 268.39^2) = √(2,597,545 + 72,033) = 1633.87 V\n%VR(lead) = [[1633.87 − 1905.26|1905.26]] × 100% = ==−14.24%== (Negative VR!)\n\nAnswer: (a) ==+35.55%==, (b) ==+14.23%==, (c) ==−14.24%==.',
        shortcut: 'পরীক্ষার সেরা ভেরিফিকেশন: সবসময় `%VR(lag) > %VR(upf) > %VR(lead)` হবে এবং যথেষ্ট লিডিং PF-এ `%VR` ঋণাত্মক (Negative) আসে!'
      },
      {
        title: 'OCC & SCC Test Analysis — Synchronous Impedance (Z_s), Per-Unit X_s & Short-Circuit Ratio (SCR)',
        problem: 'A 100 kVA, 1100 V, 3-phase star-connected alternator has R_a = 0.2 Ω/phase. From tests: a field current of 25 A produces rated open-circuit line voltage of 1100 V on the linear air-gap line; a field current of 12.5 A produces rated full-load short-circuit current and an open-circuit line voltage of 550 V. Calculate: (a) rated current, (b) Z_s and X_s per phase, (c) per-unit X_s(pu), and (d) Short-Circuit Ratio (SCR).',
        steps: 'Given Data:\nS = 100 kVA,  V_L = 1100 V (Star),  R_a = 0.2 Ω/ph\nAt I_f = 12.5 A: V_oc(line) = 550 V, I_sc = I_rated;  At I_f = 25 A: V_oc(line) = 1100 V\n\nStep 1 (Rated Full-Load Armature Current I_rated):\nFormula: I_rated = [[S|√3 V_L]]\nI_rated = [[100 × 10^3|√3 × 1100]] = [[100,000|1905.26]] = ==52.49 A==\n\nStep 2 (Synchronous Impedance Z_s & Reactance X_s at I_f = 12.5 A):\nPhase open-circuit voltage at I_f = 12.5 A:\nV_oc(ph) = [[550|√3]] = 317.54 V\nFormula: Z_s = [[V_oc(ph)|I_sc]]\nZ_s = [[317.54|52.49]] = ==6.050 Ω/phase==\nX_s = √(Z_s^2 − R_a^2) = √(6.050^2 − 0.2^2) = √(36.603 − 0.04) = ==6.047 Ω/phase==\n\nStep 3 (Base Impedance & Per-Unit Synchronous Reactance):\nFormula: Z_base = [[V_L^2|S]]\nZ_base = [[1100^2|100 × 10^3]] = [[1,210,000|100,000]] = 12.10 Ω\nX_s(pu) = [[X_s|Z_base]] = [[6.047|12.10]] = ==0.4997 pu ≈ 0.50 pu==\n\nStep 4 (Short-Circuit Ratio SCR):\nFormula: SCR = [[I_f for rated V_oc|I_f for rated I_sc]]\nSCR = [[25|12.5]] = ==2.0==\nCheck: [[1|Z_s(pu)]] = [[1|0.50]] = 2.0 ✓ (Exact reciprocal relationship!)\n\nAnswer: I_rated = ==52.49 A==, Z_s = ==6.050 Ω==, X_s = ==6.047 Ω==, X_s(pu) = ==0.50 pu==, SCR = ==2.0==.',
        shortcut: 'OCC/SCC অঙ্কে সবচেয়ে বড় ফাঁদ: `V_oc` প্রায়ই Line Voltage দেওয়া থাকে, তাই স্টার মেশিনে `Z_s` বের করার আগে অবশ্যই `V_oc(ph) = V_oc(line)/√3` করে নিতে হবে!'
      },
      {
        title: 'Power-Angle Limit (P_max, δ) & Salient-Pole Reluctance Power Calculation (PGCB/BUET Special)',
        problem: '(a) An 11 kV, 3-phase cylindrical-rotor alternator with X_s = 10 Ω/phase is connected to an infinite bus and delivers 8 MW when its line-to-line excitation EMF is E_L = 13.2 kV. Find its static stability limit P_max and operating power angle δ. (b) A salient-pole alternator with X_d = 1.0 pu and X_q = 0.6 pu operates at V = 1.0 pu, E_f = 1.2 pu, and δ = 30°. Find the electromagnetic power, reluctance power, and total output power in pu.',
        steps: 'Part (a) — Cylindrical-Rotor Power-Angle Analysis:\nGiven Data: V_L = 11 kV,  E_L = 13.2 kV,  X_s = 10 Ω/ph,  P = 8 MW\n\nStep 1 (Maximum Power / Static Stability Limit P_max at δ = 90°):\nFormula: P_max = [[E_L V_L|X_s]]\nP_max = [[13.2 × 11|10]] = [[145.2|10]] = ==14.52 MW==\n\nStep 2 (Operating Power Angle δ):\nFormula: P = P_max sin δ  ⇒  sin δ = [[P|P_max]]\nsin δ = [[8|14.52]] = 0.5510\nδ = sin^-1(0.5510) = ==33.43°==\n\nPart (b) — Salient-Pole Reluctance Power Analysis:\nGiven Data: X_d = 1.0 pu,  X_q = 0.6 pu,  E_f = 1.2 pu,  V = 1.0 pu,  δ = 30°\n\nStep 3 (Electromagnetic / Excitation Power P_em):\nFormula: P_em = [[E_f V|X_d]] sin δ\nP_em = [[1.2 × 1.0|1.0]] × sin(30°) = 1.2 × 0.5 = ==0.600 pu==\n\nStep 4 (Reluctance Power P_rel):\nFormula: P_rel = [[V^2|2]] ([[1|X_q]] − [[1|X_d]]) sin(2δ)\nP_rel = [[1.0^2|2]] × ([[1|0.6]] − [[1|1.0]]) × sin(60°)\nP_rel = 0.5 × (1.6667 − 1.0) × 0.8660 = 0.5 × 0.6667 × 0.8660 = ==0.2887 pu==\n\nStep 5 (Total Salient-Pole Power P_total):\nP_total = P_em + P_rel = 0.600 + 0.2887 = ==0.8887 pu==\n\nAnswer: (a) P_max = ==14.52 MW==, δ = ==33.43°==; (b) P_em = ==0.600 pu==, P_rel = ==0.2887 pu==, P_total = ==0.8887 pu==.',
        shortcut: 'লক্ষণীয়: `P_3φ = [[E_L V_L|X_s]] sin δ` সূত্রে `E_L` ও `V_L` সরাসরি kV-তে এবং `X_s` Ω-এ বসালে উত্তর সরাসরি **MW**-এ বেরিয়ে আসে (কারণ `kV^2 / Ω = MW`)!'
      }
    ],
    setterTraps: [
      'Trap 1 — Line Voltage vs Phase Voltage in Z_s and E_f: স্টার-কানেক্টেড অল্টারনেটরে প্রশ্নে দেওয়া রেটেড ভোল্টেজ ও OCC ভোল্টেজ প্রায় সর্বদাই Line-to-Line হয়। Z_s = V_oc(ph)/I_sc এবং %VR বের করার আগে V_L/√3 না করলে পুরো অঙ্ক √3 গুণ ভুল হবে!',
      'Trap 2 — Conductors (Z_ph) vs Turns (T_ph) in EMF Equation: ইএমএফ সমীকরণ E_ph = 4.44 k_p k_d f Φ T_ph-এ T_ph হলো প্রতি ফেজে টার্ন সংখ্যা, কন্ডাক্টর সংখ্যা নয়! যেহেতু ১টি টার্নে ২টি কন্ডাক্টর থাকে, তাই T_ph = Z_ph / 2 = (Slots × Cond/slot) / (3 × 2) ব্যবহার করতে হবে।',
      'Trap 3 — Armature Reaction Swap Between Generator & Motor: জেনারেটরে Zero Lagging PF = Demagnetizing এবং Zero Leading PF = Magnetizing; কিন্তু সিনক্রোনাস মোটরে এটি ঠিক উল্টে যায় (Lagging = Magnetizing, Leading = Demagnetizing)!',
      'Trap 4 — Pessimistic vs Optimistic Method Confusion: মনে রাখার কৌশল — EMF (Synchronous Impedance) = Pessimistic (বেশি %VR দেখায়, কারণ অসম্পৃক্ত Z_s বড়); MMF = Optimistic (কম %VR দেখায়); Potier/ZPF = সবচেয়ে নিখুঁত!',
      'Trap 5 — Synchroscope Does NOT Check Phase Sequence: পরীক্ষায় প্রিয় ফাঁদ — সিনক্রোস্কোপ কেবল ফ্রিকোয়েন্সি ও ফেজ কোণ পার্থক্য দেখায়; এটি ফেজ সিকুয়েন্স নির্দেশ করে না! ফেজ সিকুয়েন্সের জন্য Phase Sequence Indicator বা Three-Lamp মেথড লাগে।',
      'Trap 6 — Excitation Change on Infinite Bus Does NOT Change Active Power: ইনফিনিট বাসে যুক্ত অল্টারনেটরের ফিল্ড কারেন্ট (I_f) বাড়ালে কেবল রিঅ্যাক্টিভ পাওয়ার (MVAR) ও পাওয়ার ফ্যাক্টর বদলায়; সক্রিয় ক্ষমতা (MW) স্থির থাকে (MW বদলাতে স্টিম/গভর্নর ইনপুট বদলাতে হয়)।'
    ],
    uncommonFramework: 'অল্টারনেটরের যেকোনো আনকমন অঙ্ক বা ডেরিভেশন এলে ৫টি ফিক্সড ধাপে এগোন: (১) স্টার নাকি ডেল্টা এবং রেটেড ভোল্টেজ লাইন নাকি ফেজ তা স্পষ্ট করে লিখে প্রতি-ফেজ মান (V_ph, I_a, R_a, X_s) বের করুন। (২) ওয়াইন্ডিং সমস্যায় আগে Slots/pole, β = 180°/(Slots/pole), m = (Slots/pole)/3, α এবং T_ph = Z_ph/2 আলাদা করে তালিকা করুন। (৩) রেগুলেশন সমস্যায় পাওয়ার ফ্যাক্টরের চিহ্ন নিশ্চিত করুন (Lagging = +, Leading = −) এবং শেষে V_oc(ph) বনাম V_ph তুলনা করুন। (৪) প্যারালাল বা স্টেবিলিটি সমস্যায় MW = Governor/δ এবং MVAR = Excitation/E_f এই নীতি প্রয়োগ করুন। (৫) স্যালিয়েন্ট-পোল উল্লেখ থাকলে কখনোই (V²/2)(1/X_q − 1/X_d) sin 2δ রিলাক্ট্যান্স টার্মটি বাদ দেবেন না।'
    ,
    mcqs: [
      {
        q: 'Large modern alternators are built with stationary armatures and rotating fields mainly because:',
        options: ['It eliminates the need for DC excitation completely', 'High-voltage insulation and heavy current collection from stationary terminals are much easier', 'It doubles the synchronous speed for a given number of poles', 'It reduces the number of phases from three to two'],
        ans: 1,
        examTag: 'BCS Technical EEE & BPDB AE',
        tag: 'BCS Technical EEE & BPDB AE',
        exp: 'Stationary Armature Advantages:\n1) High-voltage (11–25 kV) stator windings are easily insulated without centrifugal stress.\n2) Heavy load current is taken directly from fixed terminals (only ==2 light low-voltage DC slip rings== needed for rotor field).'
      },
      {
        q: 'A 2-pole, 50 Hz turbo-alternator operates at a synchronous speed of:',
        options: ['1000 RPM', '1500 RPM', '3000 RPM', '3600 RPM'],
        ans: 2,
        examTag: 'PGCB / NWPGCL AE',
        tag: 'PGCB / NWPGCL AE',
        exp: 'Given Data: P = 2, f = 50 Hz\nFormula: N_s = [[120 f|P]]\nN_s = [[120 × 50|2]] = ==3000 RPM==.'
      },
      {
        q: 'Compared to a cylindrical-rotor turbo-alternator, a salient-pole hydro-alternator has:',
        options: ['Small diameter and long axial length', 'Large diameter and short axial length', 'Only 2 or 4 poles', 'Uniform air-gap throughout the rotor periphery'],
        ans: 1,
        examTag: 'BCS Technical EEE & APSCL AE',
        tag: 'BCS Technical EEE & APSCL AE',
        exp: 'Salient-Pole (Hydro) Rotor:\nHas many poles (P = 6–60+), low speed, ==large diameter and short axial length==, non-uniform air-gap (X_d > X_q), and copper damper windings.'
      },
      {
        q: 'What is the short-pitch (chording) angle α required to completely eliminate the 5th harmonic from an alternator EMF?',
        options: ['25.71°', '30°', '36°', '60°'],
        ans: 2,
        examTag: 'BUET AE & BPDB Written-MCQ',
        tag: 'BUET AE & BPDB Written-MCQ',
        exp: 'Formula: k_pn = cos([[n α|2]]) = 0  ⇒  α = [[180°|n]]\nFor 5th harmonic (n = 5):\nα = [[180°|5]] = ==36°==.'
      },
      {
        q: 'What is the short-pitch angle α required to completely eliminate the 7th harmonic from an alternator EMF?',
        options: ['18°', '25.71°', '36°', '45°'],
        ans: 1,
        examTag: 'PGCB / DESCO AE',
        tag: 'PGCB / DESCO AE',
        exp: 'Formula: α = [[180°|n]]\nFor 7th harmonic (n = 7):\nα = [[180°|7]] = ==25.71°==.'
      },
      {
        q: 'For a 3-phase alternator with 60° phase spread and uniformly distributed winding (m → ∞), the distribution factor k_d approaches:',
        options: ['0.707', '0.866', '0.955', '1.000'],
        ans: 2,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'Formula (Uniformly distributed, phase spread σ = 60° = [[π|3]] rad):\nk_d = [[sin(σ / 2)|σ / 2]] = [[sin(30°)|π / 6]] = [[0.5|0.5236]] = ==0.955==.'
      },
      {
        q: 'A 3-phase, 4-pole alternator has 24 stator slots. What is its distribution factor k_d?',
        options: ['0.955', '0.960', '0.966', '1.000'],
        ans: 2,
        examTag: 'BUET / DPDC AE',
        tag: 'BUET / DPDC AE',
        exp: 'Given Data: P = 4, S = 24, Phases = 3\nStep 1: Slots/pole = [[24|4]] = 6  ⇒  β = [[180°|6]] = 30°,  m = [[6|3]] = 2\nStep 2: k_d = [[sin(m β / 2)|m sin(β / 2)]] = [[sin(30°)|2 sin(15°)]] = [[0.5|2 × 0.25882]] = ==0.966==.'
      },
      {
        q: 'In an alternator supplying a purely inductive load (zero lagging power factor), the armature reaction is:',
        options: ['Purely cross-magnetizing', 'Purely demagnetizing', 'Purely magnetizing', 'Zero'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Alternator Armature Reaction Rule:\n• Unity PF → Cross-magnetizing\n• Zero Lagging PF → ==Purely Demagnetizing== (opposes main field flux)\n• Zero Leading PF → Purely Magnetizing.'
      },
      {
        q: 'In an alternator supplying a purely capacitive load (zero leading power factor), the armature reaction is:',
        options: ['Purely magnetizing', 'Purely demagnetizing', 'Purely cross-magnetizing', 'Alternating at double frequency'],
        ans: 0,
        examTag: 'BPDB / BREB AE',
        tag: 'BPDB / BREB AE',
        exp: 'At zero leading PF, armature current leads E_f by 90°, so armature MMF F_a aligns in phase with main field MMF F_f.\nResult: ==Purely Magnetizing== (flux strengthens, causing terminal voltage rise).'
      },
      {
        q: 'Negative voltage regulation in a synchronous generator occurs when it supplies a load with:',
        options: ['Unity power factor', 'Lagging power factor', 'Sufficiently leading power factor', 'Zero power factor lagging'],
        ans: 2,
        examTag: 'BCS Technical EEE & DESCO AE',
        tag: 'BCS Technical EEE & DESCO AE',
        exp: 'Formula: %VR = [[E_f − V|V]] × 100%\nAt sufficiently ==leading power factor==, magnetizing armature reaction makes terminal voltage V > E_f, yielding negative %VR.'
      },
      {
        q: 'Which method of determining alternator voltage regulation is called the "Pessimistic Method" because it yields higher regulation than the true value?',
        options: ['MMF (Ampere-Turn) Method', 'Synchronous Impedance (EMF) Method', 'Potier Triangle (ZPF) Method', 'Direct Load Test Method'],
        ans: 1,
        examTag: 'BUET / PGCB / BPDB AE',
        tag: 'BUET / PGCB / BPDB AE',
        exp: 'Regulation Methods Comparison:\n• ==EMF (Synchronous Impedance) Method== = Pessimistic (overestimates Z_s & %VR)\n• MMF Method = Optimistic (underestimates %VR)\n• Potier / ZPF Method = Most Accurate.'
      },
      {
        q: 'The Short-Circuit Characteristic (SCC) of an alternator (I_sc vs I_f) is a straight line passing through the origin because:',
        options: ['Armature resistance is very large', 'Core remains unsaturated due to strong demagnetizing armature reaction', 'Speed is doubled during the short-circuit test', 'Field winding is disconnected during the test'],
        ans: 1,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'During SCC, V = 0 and X_s ≫ R_a, so I_sc lags E_f by nearly 90°.\nThe resulting ==demagnetizing armature reaction== keeps net air-gap flux very low (magnetic circuit remains unsaturated), making SCC a straight line.'
      },
      {
        q: 'If a synchronous generator has a saturated synchronous reactance X_s = 0.80 pu, its Short-Circuit Ratio (SCR) is:',
        options: ['0.64', '0.80', '1.25', '1.60'],
        ans: 2,
        examTag: 'PGCB / APSCL / NWPGCL AE',
        tag: 'PGCB / APSCL / NWPGCL AE',
        exp: 'Given Data: X_s(pu) = 0.80 pu\nFormula: SCR = [[1|X_s(pu)]]\nSCR = [[1|0.80]] = ==1.25==.'
      },
      {
        q: 'If the SCR of an alternator is increased (by increasing air-gap length), which of the following occurs?',
        options: ['Voltage regulation worsens and stability limit decreases', 'Voltage regulation improves and stability limit increases, but machine size and fault current increase', 'Short-circuit current decreases to zero', 'Synchronous reactance X_s(pu) increases'],
        ans: 1,
        examTag: 'BUET AE & BCS Technical EEE',
        tag: 'BUET AE & BCS Technical EEE',
        exp: 'High SCR ⇒ Lower X_s(pu) = [[1|SCR]]:\n• Better voltage regulation (smaller I_a X_s drop)\n• Higher static stability limit P_max = [[E_f V|X_s]]\n• Drawbacks: ==higher short-circuit current, larger size, and higher cost==.'
      },
      {
        q: 'In the three-dark-lamp synchronizing method, if the three lamps brighten and darken one after another in sequence instead of simultaneously, it indicates that:',
        options: ['Terminal voltages are unequal', 'Phase sequence of the incoming alternator is incorrect', 'Frequencies are exactly equal', 'Field excitation is too high'],
        ans: 1,
        examTag: 'BPDB / PGCB / DESCO AE',
        tag: 'BPDB / PGCB / DESCO AE',
        exp: 'Three-Dark-Lamp Test Diagnostic:\n• Simultaneous brightening/darkening = Correct phase sequence.\n• Sequential flickering (one after another) = ==Incorrect phase sequence== (swap any two incoming leads!).'
      },
      {
        q: 'When an alternator connected to an infinite bus has its DC field excitation increased (at constant steam/prime-mover input), what happens?',
        options: ['Active power output (MW) increases sharply', 'Speed increases above synchronous speed', 'Active power stays constant while reactive power (lagging MVAR) output increases', 'Terminal busbar frequency rises'],
        ans: 2,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Infinite Bus Control Law:\n• Prime mover governor controls MW (Active Power P).\n• Increasing field current I_f increases E_f at constant P ⇒ ==lagging MVAR output increases== and power factor becomes more lagging.'
      },
      {
        q: 'A 3-phase cylindrical-rotor alternator with X_s = 10 Ω/phase has V_L = 10 kV and E_L = 12 kV. What is its theoretical maximum power output (static stability limit)?',
        options: ['6 MW', '12 MW', '20.78 MW', '120 MW'],
        ans: 1,
        examTag: 'BUET / PGCB / NWPGCL AE',
        tag: 'BUET / PGCB / NWPGCL AE',
        exp: 'Given Data: V_L = 10 kV, E_L = 12 kV, X_s = 10 Ω/ph\nFormula: P_max = [[E_L V_L|X_s]] (at δ = 90°)\nP_max = [[12 × 10|10]] = ==12 MW==.'
      },
      {
        q: 'The theoretical static stability limit of a cylindrical-rotor synchronous generator (neglecting R_a) occurs at a power angle δ of:',
        options: ['30°', '45°', '60°', '90°'],
        ans: 3,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'Formula: P = [[E_f V|X_s]] sin δ\nMaximum power occurs when sin δ = 1 ⇒ δ = ==90°== (above 90°, dP/dδ < 0 and synchronism is lost).'
      },
      {
        q: 'For a salient-pole alternator, the maximum reluctance power occurs at a load angle δ of:',
        options: ['30°', '45°', '60°', '90°'],
        ans: 1,
        examTag: 'BUET AE & BCS Technical EEE',
        tag: 'BUET AE & BCS Technical EEE',
        exp: 'Formula: P_rel = [[V^2|2]] ([[1|X_q]] − [[1|X_d]]) sin(2δ)\nMaximum occurs when sin(2δ) = 1 ⇒ 2δ = 90° ⇒ δ = ==45°==.'
      },
      {
        q: 'What is the primary purpose of Damper (Amortisseur) windings placed in the pole faces of a salient-pole alternator?',
        options: ['To increase the armature resistance', 'To damp out hunting (rotor oscillations) and suppress negative-sequence fields', 'To replace the main DC field winding', 'To double the induced line voltage'],
        ans: 1,
        examTag: 'BPDB / APSCL / BREB AE',
        tag: 'BPDB / APSCL / BREB AE',
        exp: 'Damper Winding in Alternators:\nInduced currents in the short-circuited pole-face bars oppose any speed deviation from N_s (Lenz law), thereby ==damping out hunting/phase swinging== and counteracting unbalanced negative-sequence fields.'
      }
    ],
    written: [
      {
        q: 'Derive the Pitch Factor (k_p), Distribution Factor (k_d), and the complete per-phase EMF equation E_ph = 4.44 k_p k_d f Φ T_ph of a 3-phase synchronous generator. Explain why chording by 36° eliminates the 5th harmonic.',
        marks: 10,
        framework: '1. Flux cut per conductor per revolution → 2. Average & RMS EMF for full-pitch concentrated coil → 3. Phasor derivation of k_p = cos(α/2) → 4. Polygon/chord derivation of k_d = sin(mβ/2)/[m sin(β/2)] → 5. Combine into E_ph and prove 5th harmonic cancellation at α = 36°.',
        modelAnswer: 'Step 1 (Basic EMF for Full-Pitch Concentrated Winding):\nLet P = number of poles, Φ = useful flux per pole (Wb), f = frequency (Hz), N_s = [[120 f|P]] RPM, and T_ph = series turns per phase (Z_ph = 2 T_ph conductors).\nFlux cut by one conductor in one revolution = P Φ Wb.\nTime for one revolution = [[60|N_s]] = [[P|2 f]] seconds.\nAverage EMF per conductor: e_avg = [[P Φ|P / (2 f)]] = 2 f Φ Volt.\nSince 1 turn has 2 conductors in series, average EMF per turn = 4 f Φ Volt.\nFor a sinusoidal wave, Form Factor K_f = [[RMS|Average]] = 1.11.\n∴ RMS EMF for T_ph turns (full-pitch, concentrated): E_ph = 1.11 × 4 f Φ T_ph = 4.44 f Φ T_ph.\n\nStep 2 (Derivation of Pitch Factor k_p):\nIf a coil is short-pitched by electrical angle α, the two coil-side EMFs (each E_c) are displaced by angle α instead of being in phase.\nPhasor sum = 2 E_c cos([[α|2]]), whereas arithmetic sum = 2 E_c.\n∴ k_p = [[Phasor Sum|Arithmetic Sum]] = [[2 E_c cos(α/2)|2 E_c]] = ==cos([[α|2]])==\nFor the n-th harmonic, electrical chording angle becomes n α, so k_pn = cos([[n α|2]]).\nSetting k_p5 = cos([[5 α|2]]) = 0 gives [[5 α|2]] = 90° ⇒ α = ==36°== (completely eliminates 5th harmonic!).\n\nStep 3 (Derivation of Distribution Factor k_d):\nLet m coils/phase/pole be placed in adjacent slots separated by electrical angle β = [[180°|Slots/pole]].\nThe m equal coil EMFs form m chords of a circle of radius R, each subtending angle β at the center:\nSingle coil EMF = 2 R sin([[β|2]])  ⇒  Arithmetic sum = 2 m R sin([[β|2]]).\nResultant EMF (closing chord subtending total angle m β) = 2 R sin([[m β|2]]).\n∴ k_d = [[Phasor Sum|Arithmetic Sum]] = ==[[sin(m β / 2)|m sin(β / 2)]]==\n\nStep 4 (Complete Alternator EMF Equation):\nMultiplying the basic EMF by winding factor k_w = k_p k_d:\nE_ph = ==4.44 k_p k_d f Φ T_ph== Volt   (and Star Line EMF E_L = √3 E_ph).'
      },
      {
        q: 'Draw the per-phase equivalent circuit and phasor diagram of a cylindrical-rotor synchronous generator for lagging power factor. Derive the power-angle equation P = (E_f V / X_s) sin δ (neglecting R_a) and explain the Static Stability Limit and the effect of varying (i) prime-mover input and (ii) field excitation on an infinite bus.',
        marks: 10,
        diagram: 'fig-sync-gen-phasor',
        diagramCaption: 'Per-phase equivalent circuit and lagging power factor phasor diagram of a cylindrical-rotor synchronous generator.',
        framework: '1. Draw equivalent circuit & lagging PF phasor diagram → 2. Express I_a from (E_f ∠δ − V ∠0)/(j X_s) → 3. Compute P = Re(V I_a*) to derive P = (E_f V / X_s) sin δ → 4. Explain static stability limit at δ = 90° → 5. State infinite-bus MW vs MVAR control laws.',
        modelAnswer: 'Step 1 (Voltage Equation — Neglecting R_a):\nTake terminal phase voltage V as reference: V = V ∠0°, and internal excitation EMF E_f = E_f ∠δ (leading V by power angle δ).\nThe armature current per phase is:\nI_a = [[E_f ∠δ − V ∠0°|j X_s]] = [[E_f (cos δ + j sin δ) − V|j X_s]]\nI_a = [[E_f sin δ|X_s]] − j [[E_f cos δ − V|X_s]]\n\nStep 2 (Active & Reactive Power Derivation):\nComplex power per phase delivered to busbar: S_ph = V I_a* = P_ph + j Q_ph\nI_a* = [[E_f sin δ|X_s]] + j [[E_f cos δ − V|X_s]]\nTherefore:\nActive Power per phase: P_ph = ==[[E_f V|X_s]] sin δ== W\n3-Phase Active Power: P_3φ = [[3 E_f V|X_s]] sin δ = ==[[E_L V_L|X_s]] sin δ== W\nReactive Power per phase: Q_ph = ==[[V|X_s]] (E_f cos δ − V)== VAR\n\nStep 3 (Static Stability Limit):\nMaximum steady-state power occurs when sin δ = 1, i.e., δ = ==90°==:\nP_max = ==[[E_L V_L|X_s]]==\nFor 0° < δ < 90°, [[dP|dδ]] = [[E_f V|X_s]] cos δ > 0 (stable region). For δ > 90°, [[dP|dδ]] < 0 and the alternator loses synchronism (pole slipping).\n\nStep 4 (Control on an Infinite Bus — Constant V and f):\n(i) Increasing Prime-Mover Input (Governor): Increases mechanical torque ⇒ rotor advances ⇒ δ increases ⇒ Active power P (MW) increases.\n(ii) Increasing Field Excitation (I_f): Increases E_f while P remains fixed (so E_f sin δ = const) ⇒ Reactive power Q = [[V|X_s]](E_f cos δ − V) increases (delivers more lagging MVAR and PF becomes lower/more lagging).'
      },
      {
        q: 'A 3-phase, 16-pole, 50 Hz star-connected hydro-alternator has 144 stator slots with 10 conductors per slot. The winding is full-pitched and the useful sinusoidal flux per pole is 0.03 Wb. Calculate: (a) synchronous speed N_s, (b) slots per pole per phase m and slot angle β, (c) distribution factor k_d, (d) phase EMF E_ph, and (e) line-to-line EMF E_L.',
        marks: 8,
        framework: '1. Find N_s = 120f/P → 2. Compute slots/pole, m, β → 3. Calculate k_d (k_p = 1 for full-pitch) → 4. Compute T_ph = Z_ph/2 → 5. Calculate E_ph and E_L = √3 E_ph.',
        modelAnswer: 'Given Data:\nP = 16,  f = 50 Hz,  S = 144 slots,  Conductors/slot = 10,  Full-pitched (k_p = 1),  Φ = 0.03 Wb\n\nStep 1 (Synchronous Speed N_s):\nN_s = [[120 f|P]] = [[120 × 50|16]] = ==375 RPM==\n\nStep 2 (Winding Geometry — m & β):\nSlots per pole = [[144|16]] = 9\nSlots per pole per phase: m = [[9|3]] = ==3==\nSlot angle: β = [[180°|9]] = ==20°==\n\nStep 3 (Distribution Factor k_d):\nFormula: k_d = [[sin(m β / 2)|m sin(β / 2)]]\nk_d = [[sin(3 × 20° / 2)|3 sin(20° / 2)]] = [[sin(30°)|3 sin(10°)]] = [[0.5|3 × 0.17365]] = ==0.9598==\n\nStep 4 (Turns per Phase T_ph):\nTotal conductors Z = 144 × 10 = 1440\nZ_ph = [[1440|3]] = 480 conductors/phase\nT_ph = [[Z_ph|2]] = [[480|2]] = 240 turns/phase\n\nStep 5 (Phase EMF E_ph & Line EMF E_L):\nE_ph = 4.44 k_p k_d f Φ T_ph\nE_ph = 4.44 × 1 × 0.9598 × 50 × 0.03 × 240 = ==1534.14 V==\nE_L = √3 × E_ph = 1.73205 × 1534.14 = ==2657.20 V==\n\nAnswer: N_s = ==375 RPM==, m = ==3==, β = ==20°==, k_d = ==0.9598==, E_ph = ==1534.14 V==, E_L = ==2657.20 V==.'
      },
      {
        q: 'A 2000 kVA, 6600 V, 3-phase star-connected alternator has an armature resistance of 0.4 Ω/phase and a synchronous reactance of 4.5 Ω/phase. Calculate the percentage voltage regulation at full load for (a) 0.8 power factor lagging and (b) 0.8 power factor leading. Briefly explain why the EMF method is termed pessimistic.',
        marks: 10,
        framework: '1. Find V_ph and full-load I_a → 2. Compute I_a R_a and I_a X_s → 3. Solve E_f & %VR for 0.8 lag (+) → 4. Solve E_f & %VR for 0.8 lead (−) → 5. Explain pessimistic nature of EMF method.',
        modelAnswer: 'Given Data:\nS = 2000 kVA,  V_L = 6600 V (Star),  R_a = 0.4 Ω/ph,  X_s = 4.5 Ω/ph,  cos φ = 0.8 (sin φ = 0.6)\n\nStep 1 (Per-Phase Voltage V & Full-Load Current I_a):\nV = [[6600|√3]] = 3810.51 V/phase\nI_a = [[2000 × 10^3|√3 × 6600]] = 174.95 A/phase\nI_a R_a = 174.95 × 0.4 = 69.98 V\nI_a X_s = 174.95 × 4.5 = 787.30 V\n\nStep 2 (Case a — 0.8 PF Lagging):\nV cos φ + I_a R_a = (3810.51 × 0.8) + 69.98 = 3048.41 + 69.98 = 3118.39 V\nV sin φ + I_a X_s = (3810.51 × 0.6) + 787.30 = 2286.31 + 787.30 = 3073.61 V\nE_f(lag) = √(3118.39^2 + 3073.61^2) = √(9,724,356 + 9,447,078) = 4378.52 V\n%VR(lag) = [[4378.52 − 3810.51|3810.51]] × 100% = ==+14.91%==\n\nStep 3 (Case b — 0.8 PF Leading):\nV sin φ − I_a X_s = 2286.31 − 787.30 = 1499.01 V\nE_f(lead) = √(3118.39^2 + 1499.01^2) = √(9,724,356 + 2,247,031) = 3459.97 V\n%VR(lead) = [[3459.97 − 3810.51|3810.51]] × 100% = ==−9.20%==\n\nStep 4 (Why EMF Method is Pessimistic):\nIn the EMF method, Z_s = [[V_oc|I_sc]] is calculated from the unsaturated short-circuit condition where X_s is higher than under normal saturated load conditions. Consequently, the computed I_a X_s drop and %VR are higher than the true practical value — hence termed ==Pessimistic Method==.\n\nAnswer: (a) ==+14.91%== (0.8 lag), (b) ==−9.20%== (0.8 lead).'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Synchronous Motors
  // =========================================================================
  {
    id: 'eee-mac-ch9-sync-motors',
    title: 'Chapter 9: Synchronous Motors — Principle, Starting, Phasor Diagrams, V-Curves, Synchronous Condenser & Hunting',
    textbook: 'B.L. Theraja (Vol II, Ch. 38: Synchronous Motors) • Stephen J. Chapman (Ch. 5: Synchronous Motors) • Fitzgerald & Kingsley (Ch. 5) • P.S. Bimbhra • BCS Technical EEE & PGCB/BPDB/DESCO/DPDC AE Vault',
    basicsBn: 'সিনক্রোনাস মোটর হলো এক অনন্য ধ্রুবক-গতির (Constant Speed) এসি মেশিন, যা নো-লোড থেকে পুল-আউট লোড পর্যন্ত হুবহু সিনক্রোনাস গতিতে (N = N_s = 120f/P, অর্থাৎ শূন্য স্লিপ) ঘোরে এবং সবচেয়ে বড় বৈশিষ্ট্য হলো এর ডিসি ফিল্ড কারেন্ট (I_f) কম-বেশি করে এটিকে ল্যাগিং, ইউনিটি অথবা লিডিং যেকোনো পাওয়ার ফ্যাক্টরে চালানো যায়! এটি স্বয়ংক্রিয়ভাবে স্টার্ট হতে পারে না (NOT Self-Starting), তাই ড্যাম্পার ওয়াইন্ডিং বা পনি মোটর দিয়ে একে সিনক্রোনাস গতির কাছাকাছি এনে ম্যাগনেটিক লকিং ঘটাতে হয়। নো-লোডে ওভার-এক্সাইটেড অবস্থায় সিনক্রোনাস মোটর যখন কেবল লিডিং রিঅ্যাক্টিভ পাওয়ার (kVAR) সরবরাহ করে পাওয়ার ফ্যাক্টর উন্নত করে, তখন একে সিনক্রোনাস কনডেন্সার (Synchronous Condenser) বলে। BCS Technical EEE Written এবং BUET/PGCB/BPDB/DESCO/DPDC AE পরীক্ষায় V-Curve, Inverted V-Curve, ফ্যাক্টরি লোডের সাথে সিনক্রোনাস মোটর যুক্ত করে পাওয়ার ফ্যাক্টর ইমপ্রুভমেন্ট এবং হান্টিং দমনের অঙ্ক ও তত্ত্ব অত্যন্ত গুরুত্বপূর্ণ।',
    sections: [
      {
        heading: 'Operating Principle, Magnetic Locking & Why a Synchronous Motor is NOT Self-Starting',
        body: 'গঠনগতভাবে একটি সিনক্রোনাস মোটর হুবহু একটি সিনক্রোনাস জেনারেটরের অনুরূপ (Doubly Excited Machine: স্টেটরে ৩-ফেজ এসি এবং রোটরে ডিসি এক্সাইটেশন)। স্টেটরের ৩-ফেজ সাপ্লাই `N_s = [[120 f|P]]` গতিতে একটি ঘূর্ণায়মান চৌম্বক ক্ষেত্র (RMF) সৃষ্টি করে।',
        bullets: [
          '**চৌম্বক লকিং ও ধ্রুবক গতি (Magnetic Locking):** রোটর পোলগুলোকে যদি বাইরের কোনো উপায়ে সিনক্রোনাস গতি `N_s`-এর খুব কাছাকাছি নিয়ে এসে ডিসি উত্তেজনা দেওয়া হয়, তবে স্টেটরের বিপরীত মেরু (`N_s`-এ ঘূর্ণায়মান) রোটরের মেরুগুলোকে প্রবল চৌম্বক আকর্ষণে আটকে ধরে (**Magnetic Coupling / Locking**)। একবার লক হয়ে গেলে রোটর হুবহু `N = N_s` গতিতে ঘোরে — লোড বাড়লেও গতি কমে না!',
          '**কেন সিনক্রোনাস মোটর সেলফ-স্টার্টিং নয় (BCS / Viva #1 Question!):** স্থির রোটরে ডিসি ফিল্ড চালু থাকা অবস্থায় স্টেটরে `50 Hz` এসি দিলে স্টেটর পোলগুলো প্রতি সেকেন্ডে `50` বার (প্রতি `10 ms`-এ) রোটরের একটি নির্দিষ্ট পোলের সামনে দিয়ে দিক পরিবর্তন করে। প্রথম অর্ধচক্রে রোটর এক দিকে টর্ক (যেমন Clockwise) পায় এবং পরের `10 ms`-এ ঠিক বিপরীত দিকে (Counter-Clockwise) টর্ক পায়!',
          '**রোটরের জড়তা ও শূন্য গড় টর্ক:** রোটরের বিশাল যান্ত্রিক জড়তার (Rotor Inertia) কারণে মাত্র `10 ms`-এ রোটর সাড়া দিতে পারে না; ফলে পুরো চক্রে নিট গড় স্টার্টিং টর্ক হয় **শূন্য (`T_avg = 0`)** এবং মোটর কেবল কাঁপতে থাকে কিন্তু ঘোরে না। তাই সিনক্রোনাস মোটর **inherently NOT self-starting**!',
          '**দ্বৈত উত্তেজনা (Doubly-Excited Machine):** ইন্ডাকশন মোটর কেবল স্টেটরে এসি নেয় (Singly Excited, সর্বদা ল্যাগিং PF), কিন্তু সিনক্রোনাস মোটর স্টেটরে ৩-ফেজ এসি এবং রোটরে ডিসি এক্সাইটেশন দুটোই নেয় — এই স্বাধীন ডিসি ফিল্ডই একে **Leading Power Factor**-এ চালানোর জাদুকরী ক্ষমতা দেয়।',
          '**পুল-আউট টর্ক ও স্টলিং (Pull-Out / Breakdown Torque):** শ্যাফটে যান্ত্রিক লোড বাড়াতে থাকলে গতি `N_s` স্থির থাকে কিন্তু রোটর পোল স্টেটর পোল থেকে পিছিয়ে পড়ে অর্থাৎ **Load Angle `δ`** বাড়ে। যখন লোড টর্ক সর্বোচ্চ সীমা (`T_max` at `δ = 90°`) অতিক্রম করে, তখন চৌম্বক লকিং ভেঙে যায় এবং মোটর হঠাৎ থেমে যায় (**Pulls Out of Step / Stalls**)!',
          '**শূন্য স্লিপ (`s = 0`):** স্বাভাবিক চলমান অবস্থায় সিনক্রোনাস মোটরের স্লিপ শূন্য (`s = [[N_s − N|N_s]] = 0`)। ফলে এর **Speed Regulation = 0%** (নো-লোড থেকে ফুল-লোড পর্যন্ত নিখুঁত ধ্রুবক গতি)।'
        ]
      },
      {
        heading: 'Starting Methods of Synchronous Motors (Damper Winding, Pony Motor & VFD)',
        body: 'যেহেতু সিনক্রোনাস মোটর নিজে থেকে স্টার্ট হতে পারে না, তাই রোটরকে `N_s`-এর `95%–98%` গতিতে নিয়ে আসার জন্য তিনটি প্রধান পদ্ধতি ব্যবহৃত হয়।',
        bullets: [
          '**১. ড্যাম্পার (অ্যামর্টিস্যুর) ওয়াইন্ডিং পদ্ধতি (Most Common Industrial Method!):** রোটরের পোল-ফেসে তামার বার বসিয়ে এন্ড-রিং দিয়ে শর্ট করে **Squirrel-Cage Damper Winding** তৈরি করা হয়। স্টার্টিংয়ের সময় ডিসি ফিল্ড খোলা (বা ডিসচার্জ রেজিস্টরের মাধ্যমে শর্ট) রেখে স্টেটরে কম ভোল্টেজের ৩-ফেজ এসি দেওয়া হয়। তখন মোটরটি একটি **৩-ফেজ ইন্ডাকশন মোটর** হিসেবে স্টার্ট হয়ে `95%–97% N_s` গতিতে পৌঁছায়।',
          '**পুল-ইন ও ড্যাম্পারের শূন্য-কারেন্ট অবস্থা:** গতি `95%–97% N_s` হলে রোটরে ডিসি এক্সাইটেশন সুইচ-অন করা হয়, ফলে রোটর তীব্র আকর্ষণে সিনক্রোনাস গতিতে **Pull-In** হয়ে লক হয়ে যায়। একবার `N = N_s` অর্জিত হলে ড্যাম্পার বারে কোনো আপেক্ষিক গতি না থাকায় কোনো কারেন্ট প্রবাহিত হয় না — কেবল লোড পরিবর্তনে **Hunting** শুরু হলেই এটি আবার সক্রিয় হয়!',
          '**ফিল্ড ডিসচার্জ রেজিস্টরের ভূমিকা (Exam Trap!):** ইনডাকশন স্টার্টিংয়ের সময় ঘূর্ণায়মান স্টেটর ফ্লাক্স স্থির মাল্টি-টার্ন রোটর ফিল্ড ওয়াইন্ডিংয়ে ট্রান্সফরমার অ্যাকশনে **বিপজ্জনক উচ্চ ভোল্টেজ** আবিষ্ট করতে পারে। এই ইনসুলেশন ধ্বংস ঠেকাতে স্টার্টিংয়ের সময় ফিল্ড ওয়াইন্ডিংকে সরাসরি খোলা না রেখে একটি **Field Discharge Resistor** দিয়ে শর্ট রাখা হয়।',
          '**২. পনি মোটর পদ্ধতি (Pony Motor):** প্রধান সিনক্রোনাস মোটরের শ্যাফটে একটি ছোট ইন্ডাকশন মোটর বা ডিসি মোটর (Pony Motor) জুড়ে দেওয়া হয়। পনি মোটরের পোল সংখ্যা প্রধান মোটরের চেয়ে **২টি কম** রাখা হয় (যাতে এর সিনক্রোনাস গতি বেশি হয় এবং স্লিপসহ প্রধান মোটরের `N_s`-এ পৌঁছাতে পারে!)। সিনক্রোনাইজ হওয়ার পর পনি মোটর ডিসকাপল করা হয়।',
          '**৩. রিডিউসড-ফ্রিকোয়েন্সি VFD / সলিড-স্টেট স্টার্টিং:** আধুনিক বৃহৎ ড্রাইভে ইনভার্টার বা **Variable Frequency Drive (VFD)** দিয়ে খুব কম ফ্রিকোয়েন্সি (`1–2 Hz`) থেকে শুরু করে ধীরে ধীরে `50 Hz`-এ তোলা হয়। কম ফ্রিকোয়েন্সিতে রোটর প্রথম থেকেই ম্যাগনেটিক লকে থেকে মসৃণভাবে সর্বোচ্চ টর্কে স্টার্ট হতে পারে।',
          '**৪. সিনক্রোনাস-ইন্ডাকশন মোটর (Slip-Ring Rotor):** উচ্চ স্টার্টিং টর্ক লাগলে রোটরে ৩-ফেজ স্লিপ-রিং ওয়াইন্ডিং রেখে এক্সটার্নাল রেজিস্টর দিয়ে স্টার্ট করা হয় এবং পূর্ণ গতির কাছাকাছি গেলে ওই ওয়াইন্ডিংয়েই ডিসি সাপ্লাই দিয়ে সিনক্রোনাস মোটরে রূপান্তর করা হয়।'
        ]
      },
      {
        heading: 'Equivalent Circuit, Back EMF (E_b), Load Angle (δ) & Constant-Speed Power-Torque Equations',
        body: 'সিনক্রোনাস মোটরে সাপ্লাই ভোল্টেজ `V` আর্মেচার কারেন্ট `I_a` পাঠায় এবং ঘূর্ণায়মান ডিসি ফিল্ড স্টেটর কন্ডাক্টর কেটে **Back EMF (`E_b`)** উৎপন্ন করে, যা সাপ্লাই ভোল্টেজের বিপরীতমুখী কিন্তু ঠিক `180°` নয় — বরং `δ` কোণে পিছিয়ে থাকে!',
        bullets: [
          '**মোটর কনভেনশন ফেজর সমীকরণ:** জেনারেটরে `E_f = V + I_a Z_s`, কিন্তু **মোটরে `V = E_b + I_a Z_s`**, অর্থাৎ `E_b = V − I_a (R_a + j X_s)`। এখানে `E_b` ভেক্টরটি `V` থেকে **Load Angle `δ` পিছিয়ে থাকে (lags `V` by `δ`)** — জেনারেটরে `E_f` এগিয়ে থাকে, মোটরে `E_b` পিছিয়ে থাকে!',
          '**নেট ভোল্টেজ (`E_r`) ও আর্মেচার কারেন্ট (`I_a`):** ভেক্টর বিয়োগফল `E_r = V − E_b = I_a Z_s`। সুতরাং `I_a = [[E_r|Z_s]]` এবং `I_a` ভেক্টর `E_r` থেকে ইম্পিড্যান্স অ্যাঙ্গেল `θ = tan^-1([[X_s|R_a]]) ≈ 90°` পিছিয়ে থাকে।',
          '**ব্যাক ইএমএফের সঠিক স্কেলার সূত্র (Sign Trap Alert!):** `E_b = √((V cos φ − I_a R_a)^2 + (V sin φ ± I_a X_s)^2)` যেখানে **লিডিং PF-এ `+`** (ফলে `E_b > V`, ওভার-এক্সাইটেড) এবং **ল্যাগিং PF-এ `−`** (ফলে `E_b < V`, আন্ডার-এক্সাইটেড) চিহ্ন বসে!',
          '**যান্ত্রিক ক্ষমতা (Developed Mechanical Power `P_m`):** `R_a ≈ 0` ধরলে প্রতি ফেজে `P_m = [[E_b V|X_s]] sin δ` এবং ৩-ফেজে `P_m(3φ) = [[3 E_b V|X_s]] sin δ = [[E_bL V_L|X_s]] sin δ`। লক্ষণীয়: `P_m` বৃদ্ধি করতে চাইলে `E_b` (অর্থাৎ `I_f`) বাড়ালেই পুল-আউট ক্যাপাসিটি বাড়ে!',
          '**সঠিক ক্ষমতা (`R_a` সহ):** আর্মেচার রেজিস্ট্যান্স ধরলে `P_m = [[E_b V|Z_s]] cos(θ − δ) − [[E_b^2|Z_s]] cos θ` এবং সর্বোচ্চ যান্ত্রিক ক্ষমতা অর্জিত হয় যখন **`δ = θ = tan^-1([[X_s|R_a]])`** (নগন্য `R_a`-এ `θ ≈ 90°`)।',
          '**ধ্রুবক-গতি ও টর্ক (`T_m`):** যেহেতু কৌণিক গতি সর্বদা `ω_s = [[2π N_s|60]]` স্থির, তাই উন্নত টর্ক `T_m = [[P_m|ω_s]] = [[E_bL V_L|ω_s X_s]] sin δ` এবং পুল-আউট টর্ক `T_max = [[E_bL V_L|ω_s X_s]]`। ইন্ডাকশন মোটরে `T_max ∝ V^2`, কিন্তু সিনক্রোনাস মোটরে **`T_max ∝ V` (রৈখিক)** — তাই ভোল্টেজ সামান্য ড্রপ হলেও সিনক্রোনাস মোটরের টর্ক ইন্ডাকশন মোটরের তুলনায় কম ভাঙে!'
        ]
      },
      {
        heading: 'Effect of Varying Field Excitation (I_f) at Constant Load — Under, Normal & Over-Excitation',
        body: 'সিনক্রোনাস মোটরের সবচেয়ে গুরুত্বপূর্ণ পরীক্ষা-উপযোগী ধারণা হলো: **স্থির যান্ত্রিক লোডে (`P = const`) কেবল ডিসি ফিল্ড কারেন্ট `I_f` পরিবর্তন করলে আর্মেচার কারেন্ট `I_a`, পাওয়ার ফ্যাক্টর `cos φ` এবং লোড অ্যাঙ্গেল `δ` কীভাবে বদলায়?**',
        bullets: [
          '**স্থির লোডের দুটি জ্যামিতিক শর্ত (Golden Invariants!):** (১) যেহেতু `P = √3 V_L I_a cos φ = const`, তাই **`I_a cos φ = const`** (অর্থাৎ কারেন্টের সক্রিয় অংশ স্থির থাকে — `I_a` ভেক্টরের মাথা একটি উল্লম্ব সরলরেখায় ঘোরে)। (২) যেহেতু `P = [[3 E_b V|X_s]] sin δ = const`, তাই **`E_b sin δ = const`** (অর্থাৎ `E_b` ভেক্টরের মাথা একটি অনুভূমিক সরলরেখায় ঘোরে)!',
          '**১. আন্ডার-এক্সাইটেশন (Under-Excited: `E_b < V`):** ফিল্ড কারেন্ট `I_f` স্বাভাবিকের চেয়ে কম হলে `E_b` ছোট হয়। এতে `E_b sin δ = const` রাখতে `δ` বড় হয় এবং আর্মেচার কারেন্ট `I_a` ভোল্টেজ `V` থেকে পিছিয়ে পড়ে (**Lagging Power Factor**)। এ অবস্থায় মোটর গ্রিড থেকে ল্যাগিং রিঅ্যাক্টিভ পাওয়ার (`+Q`) শোষণ করে (ঠিক ইন্ডাক্টরের মতো), এবং মোটরের আর্মেচার রিঅ্যাকশন হয় **Magnetizing**!',
          '**২. নরমাল এক্সাইটেশন (Normal Excited: `E_b ≈ V`):** একটি নির্দিষ্ট ফিল্ড কারেন্ট `I_f(normal)`-এ `I_a` সরাসরি ভোল্টেজ `V`-এর সাথে ইন-ফেজে চলে আসে (`φ = 0°`, **Unity Power Factor `cos φ = 1.0`**)। যেহেতু `I_a = [[I_a cos φ|cos φ]]`, তাই `cos φ = 1`-এ **আর্মেচার কারেন্ট `I_a` সর্বনিম্ন (`I_min`)** হয়!',
          '**৩. ওভার-এক্সাইটেশন (Over-Excited: `E_b > V`):** ফিল্ড কারেন্ট আরও বাড়ালে `E_b > V` হয়, `δ` কমে যায় এবং `I_a` ভোল্টেজ `V` থেকে এগিয়ে যায় (**Leading Power Factor**)! এ অবস্থায় মোটর গ্রিড থেকে লিডিং কারেন্ট টানে (অর্থাৎ গ্রিডে ল্যাগিং VAR সরবরাহ করে, ঠিক ক্যাপাসিটরের মতো), এবং আর্মেচার রিঅ্যাকশন হয় **Demagnetizing**!',
          '**মোটরের আর্মেচার রিঅ্যাকশন জেনারেটরের ঠিক উল্টো (Master Trap!):** সিনক্রোনাস মোটরে **Lagging PF = Magnetizing** (আন্ডার-এক্সাইটেড ফিল্ডকে সাহায্য করে!), **Leading PF = Demagnetizing** (ওভার-এক্সাইটেড ফিল্ডকে কমিয়ে ব্যালান্স করে!), এবং **Unity PF = Cross-Magnetizing**!',
          '**লোড পরিবর্তনের প্রভাব (`I_f = const`):** এক্সাইটেশন স্থির রেখে শ্যাফটে যান্ত্রিক লোড বাড়ালে `δ` বাড়ে, `E_r` বাড়ে, ফলে `I_a` বাড়ে এবং মেশিন বেশি সক্রিয় ক্ষমতা গ্রহণ করে।'
        ]
      },
      {
        heading: 'V-Curves, Inverted V-Curves & Synchronous Condenser (Grid PF Correction)',
        body: 'স্থির লোডে ফিল্ড কারেন্ট `I_f`-এর সাথে আর্মেচার কারেন্ট `I_a`-এর লেখচিত্র ইংরেজি অক্ষর **"V"**-এর মতো দেখায় (**V-Curve**), আর পাওয়ার ফ্যাক্টর `cos φ`-এর লেখচিত্র উল্টো **"Λ"**-এর মতো দেখায় (**Inverted V-Curve**)।',
        diagram: 'fig-sync-vcurve',
        diagramCaption: 'Fig 9.1: Synchronous Motor V-Curves (I_a vs I_f) showing Under-Excited Lagging Region, Minimum Current Unity PF Locus, and Over-Excited Leading / Synchronous Condenser Region.',
        bullets: [
          '**V-কার্ভের ব্যাখ্যা (`I_a` বনাম `I_f` at constant P):** বাম দিকে (কম `I_f`) মোটর **Under-Excited (Lagging PF)** থাকায় `I_a` বেশি; মাঝখানে **Normal Excitation (Unity PF)** বিন্দুতে `I_a` সর্বনিম্ন (তলদেশ); এবং ডান দিকে (বেশি `I_f`) মোটর **Over-Excited (Leading PF)** হওয়ায় `I_a` আবার বেড়ে যায়!',
          '**কম্পাউন্ডিং কার্ভ (Compounding Curve):** বিভিন্ন লোডের (No-load, Half-load, Full-load) V-কার্ভগুলোর সর্বনিম্ন বিন্দুগুলোকে (`cos φ = 1` বিন্দুগুলো) যোগ করলে যে রেখা পাওয়া যায় তাকে **Unity PF Compounding Curve** বলে। লোড বাড়লে V-কার্ভের তলদেশ ওপরে এবং ডান দিকে সরে যায় (বেশি `I_a` ও সামান্য বেশি `I_f` লাগে)।',
          '**ইনভার্টেড V-কার্ভ (`cos φ` বনাম `I_f`):** আন্ডার-এক্সাইটেড অঞ্চলে `cos φ` কম (ল্যাগিং) → নরমাল এক্সাইটেশনে সর্বোচ্চ `cos φ = 1.0` (চূড়া) → ওভার-এক্সাইটেড অঞ্চলে `cos φ` আবার কমে যায় (লিডিং)।',
          '**সিনক্রোনাস কনডেন্সার (Synchronous Condenser — PGCB/DESCO Classic!):** একটি সিনক্রোনাস মোটরকে শ্যাফটে কোনো যান্ত্রিক লোড ছাড়াই (**No-Load**) এবং **Over-Excited** অবস্থায় চালালে এটি খুব সামান্য সক্রিয় ক্ষমতা (নিজস্ব লস মেটাতে) নিয়ে প্রায় `90°` লিডিং কারেন্ট (বিপুল পরিমাণ Leading kVAR) সরবরাহ করে! একে **Synchronous Condenser** বা **Synchronous Phase Modifier** বলে।',
          '**স্ট্যাটিক ক্যাপাসিটর বনাম সিনক্রোনাস কনডেন্সার:** স্ট্যাটিক ক্যাপাসিটর ধাপে ধাপে (Stepwise) kVAR দেয়, কিন্তু সিনক্রোনাস কনডেন্সারের ফিল্ড কারেন্ট `I_f` ঘুরিয়ে **মসৃণভাবে (Stepless / Continuously)** যেকোনো পরিমাণ Leading (Over-excited) এমনকি হালকা লোডের রাতে **Lagging (Under-excited — Synchronous Reactor)** VAR নিয়ন্ত্রণ করা যায়! এছাড়া এটি গ্রিডের ফল্টের সময় Inertia ও শর্ট-সার্কিট স্ট্রেংথ বাড়ায়।',
          '**পাওয়ার ফ্যাক্টর ইমপ্রুভমেন্টের জাদুকরী সূত্র:** প্ল্যান্টের লোড `P_1` ও প্রাথমিক ল্যাগিং রিঅ্যাক্টিভ পাওয়ার `Q_1 = P_1 tan φ_1`। সিনক্রোনাস মোটরের ইনপুট `P_sm` হলে মোট পাওয়ার `P_tot = P_1 + P_sm`। কাঙ্ক্ষিত নতুন PF `cos φ_2`-এর জন্য নেট রিঅ্যাক্টিভ পাওয়ার `Q_tot = P_tot tan φ_2`। ফলে মোটরটিকে লিডিং VAR দিতে হবে `Q_sm = Q_1 − Q_tot`, এর রেটিং `S_sm = √(P_sm^2 + Q_sm^2)` kVA এবং অপারেটিং লিডিং PF `cos φ_sm = [[P_sm|S_sm]]`!'
        ]
      },
      {
        heading: 'Hunting (Phase Swinging), Damper Winding Action & Synchronous vs. Induction Motor Comparison',
        body: 'সিনক্রোনাস মেশিনের রোটর যদি হঠাৎ কোনো যান্ত্রিক বা বৈদ্যুতিক ধাক্কার কারণে তার নতুন সাম্যাবস্থা লোড অ্যাঙ্গেল `δ`-এর চারপাশে দুলতে (Oscillate) থাকে, তবে সেই দোলনকেই **Hunting** বা **Phase Swinging** বলে।',
        bullets: [
          '**হান্টিংয়ের প্রধান কারণসমূহ (Causes of Hunting):** (১) শ্যাফটে লোডের হঠাৎ বৃদ্ধি বা হ্রাস (Sudden Load Change), (২) রিসিপ্রোকেটিং কম্প্রেসার/ডিজেল ইঞ্জিনের মতো স্পন্দিত (Pulsating / Cyclic) লোড টর্ক বা প্রাইম মুভার টর্ক, (৩) সাপ্লাই সিস্টেমে হঠাৎ ফল্ট বা শর্ট-সার্কিট, এবং (৪) ফিল্ড কারেন্টের হঠাৎ পরিবর্তন।',
          '**হান্টিংয়ের কুফল (Effects of Hunting):** যদি লোড পরিবর্তনের কম্পাঙ্ক রোটরের স্বাভাবিক দোলন কম্পাঙ্কের (`f_n = [[1|2π]] √([[P_sy|J ω_m]])`) সাথে মিলে যায়, তবে **Mechanical Resonance** ঘটে দোলন তীব্র হয়ে মোটর **Synchronism হারাতে পারে (Pull-Out)**! এছাড়া আর্মেচার কারেন্টে বড় ফ্ল্যাকচুয়েশন, অতিরিক্ত তাপ, ভোল্টেজ ফ্লিকার ও শ্যাফটে যান্ত্রিক চাপ সৃষ্টি হয়।',
          '**হান্টিং দমনের ২টি প্রধান উপায় (Prevention of Hunting):** (১) **Damper (Amortisseur) Winding:** রোটর যখন `N_s`-এর চেয়ে জোরে বা ধীরে দোলে, তখন রোটর ও স্টেটর ফিল্ডের মধ্যে আপেক্ষিক গতি সৃষ্টি হয় → ড্যাম্পার বারে এডি কারেন্ট আবিষ্ট হয় → লেনজের সূত্রানুসারে এই কারেন্ট দোলনকে প্রতিহত করে দ্রুত স্থিতিশীল করে! (২) **Flywheel:** শ্যাফটে ভারী ফ্লাইহুইল বসালে জড়তা `J` বাড়ে এবং প্রাইম মুভার/কম্প্রেসারের সাইক্লিক টর্ক মসৃণ হয়।',
          '**ড্যাম্পার ওয়াইন্ডিংয়ের দ্বৈত ভূমিকা (BCS Guaranteed Fact!):** সিনক্রোনাস মোটরে ড্যাম্পার ওয়াইন্ডিং **দুটি** কাজ করে: (ক) মোটরটিকে ইন্ডাকশন মোটর হিসেবে **স্টার্ট করা (Starting)** এবং (খ) চলমান অবস্থায় **হান্টিং দমন করা (Damping Hunting)**। (কিন্তু অল্টারনেটরে এটি কেবল হান্টিং দমন ও নেগেটিভ-সিকুয়েন্স দমনে কাজ করে!)।',
          '**সিনক্রোনাস মোটর বনাম ৩-ফেজ ইন্ডাকশন মোটর:** ৩-ফেজ ইন্ডাকশন মোটর সেলফ-স্টার্টিং, সস্তা, রোটরে কোনো ডিসি বা স্লিপ রিং নেই (স্লিপ-রিং ছাড়া), কিন্তু এটি সর্বদা **ল্যাগিং PF**-এ চলে এবং লোড বাড়লে গতি সামান্য কমে। অন্যদিকে সিনক্রোনাস মোটর সেলফ-স্টার্টিং নয় ও দামি, কিন্তু এটি **ধ্রুবক গতিতে (`N_s`)** চলে, **লিডিং PF**-এ চালানো যায় এবং উচ্চ ক্ষমতার (`> 500 kW`) ধীর গতির ড্রাইভে (যেমন সিমেন্ট মিল, কম্প্রেসার, পাম্প) এর দক্ষতা ইন্ডাকশন মোটরের চেয়ে বেশি!',
          '**একই মেশিনের ৪টি রূপ (Four-Quadrant Operation):** সিনক্রোনাস মেশিনকে (১) প্রাইম মুভার দিয়ে ঘোরালে **Alternator**, (২) শ্যাফট লোড দিলে **Synchronous Motor**, (৩) নো-লোডে ওভার-এক্সাইটেড করলে **Synchronous Condenser** (ক্যাপাসিটর), এবং (৪) নো-লোডে আন্ডার-এক্সাইটেড করলে **Synchronous Reactor** (ইন্ডাক্টর — হালকা লোডের হাই-ভোল্টেজ লাইনের ফেরান্টি ইফেক্ট কমাতে!) হিসেবে ব্যবহার করা যায়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Effect of Varying Field Excitation (I_f) at Constant Load on a Synchronous Motor',
        headers: ['Parameter / Quantity', 'Under-Excited (Low I_f)', 'Normal Excitation (I_f0)', 'Over-Excited (High I_f)'],
        rows: [
          ['Back EMF (E_b) vs Supply Voltage (V)', 'E_b < V', 'E_b ≈ V (slightly > or < due to R_a)', 'E_b > V'],
          ['Power Factor (cos φ)', 'Lagging (< 1.0)', 'Unity (1.0, φ = 0°)', 'Leading (< 1.0)'],
          ['Armature Current (I_a)', 'High (I_a > I_min)', 'Minimum (I_a = I_min)', 'High (I_a > I_min)'],
          ['Active Current Component (I_a cos φ)', 'Constant (= P / (√3 V_L))', 'Constant (= P / (√3 V_L))', 'Constant (= P / (√3 V_L))'],
          ['Load / Torque Angle (δ)', 'Larger δ (since E_b sin δ = const)', 'Intermediate δ', 'Smaller δ (higher stability margin)'],
          ['Reactive Power Exchange with Grid', 'Absorbs lagging VAR (Inductive)', 'Zero reactive power (Q = 0)', 'Delivers lagging VAR / Draws leading VAR'],
          ['Armature Reaction in Motor', 'Magnetizing (aids weak field)', 'Cross-Magnetizing (distorting)', 'Demagnetizing (opposes strong field)'],
          ['Pull-Out Torque Capacity (T_max ∝ E_b)', 'Lower pull-out torque', 'Moderate pull-out torque', 'Higher pull-out torque (stiffer)'],
          ['Position on V-Curve (I_a vs I_f)', 'Left rising arm of V', 'Bottom trough (minimum I_a)', 'Right rising arm (Condenser zone)']
        ]
      },
      {
        title: 'Synchronous Motor vs. 3-Phase Induction Motor Master Comparison (BCS / BUET Favorite)',
        headers: ['Feature / Property', '3-Phase Synchronous Motor', '3-Phase Induction Motor'],
        rows: [
          ['Excitation Type', 'Doubly Excited (3-φ AC Stator + DC Rotor)', 'Singly Excited (3-φ AC Stator only)'],
          ['Self-Starting Capability', 'NOT inherently self-starting (needs damper/pony/VFD)', 'Inherently Self-Starting'],
          ['Operating Speed', 'Strictly constant (N = N_s, zero slip s = 0)', 'Always less than N_s (N = N_s(1 − s), 2–5% slip)'],
          ['Power Factor Control', 'Controllable: Lagging, Unity, or Leading via I_f', 'Always Lagging (very poor 0.2–0.3 at light load)'],
          ['PF Improvement Use', 'Can act as Synchronous Condenser for grid PF boost', 'Cannot improve PF (always consumes lagging VAR)'],
          ['Torque vs Supply Voltage', 'T_max ∝ V (less sensitive to voltage dips)', 'T_max ∝ V² (very sensitive to voltage dips)'],
          ['DC Source & Slip Rings', 'Requires DC exciter & 2 slip rings (or brushless exciter)', 'None required for Squirrel-Cage rotor'],
          ['Cost & Maintenance', 'Higher initial cost & more complex control', 'Low cost, rugged, virtually maintenance-free'],
          ['Efficiency at Large Low-Speed Ratings', 'Higher efficiency (especially > 500 kW, low RPM)', 'Lower efficiency & poor PF at low-speed large ratings'],
          ['Typical Applications', 'Reciprocating compressors, cement mills, PF condensers', 'Fans, pumps, conveyors, general industrial drives']
        ]
      },
      {
        title: 'Four Operating Modes & Starting Schemes of Synchronous Machines',
        headers: ['Mode / Scheme', 'Mechanical Shaft State', 'DC Excitation Level', 'Electrical Behavior & Grid Application'],
        rows: [
          ['Synchronous Generator (Lagging)', 'Driven by Prime Mover (+δ)', 'Over-excited (E_f cos δ > V)', 'Supplies MW & lagging MVAR (Standard Power Plant)'],
          ['Synchronous Generator (Leading)', 'Driven by Prime Mover (+δ)', 'Under-excited (E_f cos δ < V)', 'Supplies MW, absorbs lagging MVAR (Light-load night grid)'],
          ['Synchronous Motor (Leading)', 'Drives Mechanical Load (−δ)', 'Over-excited (E_b > V)', 'Draws MW & boosts plant PF simultaneously'],
          ['Synchronous Condenser', 'No mechanical load (δ ≈ 0°)', 'Over-excited (E_b > V)', 'Acts as variable Capacitor; delivers leading kVAR to grid'],
          ['Synchronous Reactor', 'No mechanical load (δ ≈ 0°)', 'Under-excited (E_b < V)', 'Acts as variable Inductor; absorbs excess VAR (Ferranti control)'],
          ['Damper Winding Starting', 'Unloaded / low-torque start', 'Field shorted via discharge R', 'Starts as squirrel-cage IM up to 95–97% N_s, then DC on'],
          ['Pony Motor Starting', 'Coupled small aux motor', 'Applied near N_s', 'Aux motor has 2 fewer poles so it reaches main N_s'],
          ['VFD Soft-Starting', 'Full-torque variable speed', 'Active from 0 Hz', 'Ramps frequency from ~1 Hz to 50 Hz; stays locked throughout']
        ]
      }
    ],
    formulas: [
      {
        name: 'Synchronous Speed & Zero-Slip Shaft Angular Velocity',
        eq: 'N = N_s = [[120 f|P]] RPM   |   ω_s = [[2π N_s|60]] rad/s   |   Slip s = 0'
      },
      {
        name: 'Motor Phasor Voltage Equation & Resultant Voltage (E_r)',
        eq: 'V = E_b + I_a (R_a + j X_s)   ⇒   E_r = V − E_b = I_a Z_s   ⇒   I_a = [[E_r|Z_s]]'
      },
      {
        name: 'Exact Scalar Back EMF Magnitude (Leading vs Lagging PF)',
        eq: 'E_b = √((V cos φ − I_a R_a)^2 + (V sin φ ± I_a X_s)^2)   (+ for Leading PF, − for Lagging PF)'
      },
      {
        name: 'Developed Mechanical Power (Neglecting R_a)',
        eq: 'P_m(ph) = [[E_b V|X_s]] sin δ   |   P_m(3φ) = [[3 E_b V|X_s]] sin δ = [[E_bL V_L|X_s]] sin δ'
      },
      {
        name: 'Maximum (Pull-Out) Power & Pull-Out Torque (at δ = 90°)',
        eq: 'P_max = [[E_bL V_L|X_s]] W   |   T_max = [[P_max|ω_s]] = [[E_bL V_L|ω_s X_s]] N·m'
      },
      {
        name: 'Exact Mechanical Power Including Armature Resistance (R_a)',
        eq: 'P_m(ph) = [[E_b V|Z_s]] cos(θ − δ) − [[E_b^2|Z_s]] cos θ   (Max at δ = θ = tan^-1([[X_s|R_a]]))'
      },
      {
        name: 'Constant-Load Excitation Invariants (V-Curve Governing Laws)',
        eq: 'I_a cos φ = [[P|√3 V_L]] = const   |   E_b sin δ = [[P X_s|3 V]] = const'
      },
      {
        name: 'Ideal Synchronous Condenser Leading kVAR Formula',
        eq: 'Q_c = P (tan φ_1 − tan φ_2) kVAR   (where cos φ_1 = old PF, cos φ_2 = target PF)'
      },
      {
        name: 'Loaded Synchronous Motor Combined PF Improvement Formulas',
        eq: 'Q_sm = P_1 tan φ_1 − (P_1 + P_sm) tan φ_2   |   S_sm = √(P_sm^2 + Q_sm^2)   |   cos φ_sm = [[P_sm|S_sm]]'
      },
      {
        name: 'Natural Frequency of Rotor Hunting Oscillations',
        eq: 'f_n = [[1|2π]] √([[P_sy|J ω_m]]) Hz   (damped by Damper Winding & Flywheel)'
      }
    ],
    workedExamples: [
      {
        title: 'Back EMF (E_b) & Load Angle (δ) of a Synchronous Motor at Leading vs. Lagging PF',
        problem: 'A 400 V, 3-phase, star-connected synchronous motor has R_a = 0.5 Ω/phase and X_s = 4 Ω/phase. It draws an armature current of 20 A. Calculate the induced Back EMF (phase and line) and load angle δ when operating at: (a) 0.8 power factor leading, and (b) 0.8 power factor lagging.',
        steps: 'Given Data:\nV_L = 400 V (Star),  I_a = 20 A,  R_a = 0.5 Ω/ph,  X_s = 4 Ω/ph,  cos φ = 0.8 (φ = 36.87°, sin φ = 0.6)\n\nStep 1 (Per-Phase Terminal Voltage & Impedance Drops):\nV = [[400|√3]] = 230.94 V/phase\nI_a R_a = 20 × 0.5 = 10 V\nI_a X_s = 20 × 4 = 80 V\n\nStep 2 (Case a — 0.8 PF Leading: Over-Excited, use + sign in X_s term):\nFormula: E_b = √((V cos φ − I_a R_a)^2 + (V sin φ + I_a X_s)^2)\nHorizontal component (along I_a): V cos φ − I_a R_a = (230.94 × 0.8) − 10 = 184.75 − 10 = 174.75 V\nVertical component: V sin φ + I_a X_s = (230.94 × 0.6) + 80 = 138.56 + 80 = 218.56 V\nE_b(ph) = √(174.75^2 + 218.56^2) = √(30,538 + 47,770) = ==279.84 V==\nLine Back EMF: E_bL = √3 × 279.84 = ==484.69 V== (> 400 V, Over-excited ✓)\nLoad angle δ: Angle of E_b below I_a is α = tan^-1([[218.56|174.75]]) = 51.35°\nSince V lags I_a by φ = 36.87°, δ = α − φ = 51.35° − 36.87° = ==14.48°==\n\nStep 3 (Case b — 0.8 PF Lagging: Under-Excited, use − sign in X_s term):\nFormula: E_b = √((V cos φ − I_a R_a)^2 + (V sin φ − I_a X_s)^2)\nVertical component: V sin φ − I_a X_s = 138.56 − 80 = 58.56 V\nE_b(ph) = √(174.75^2 + 58.56^2) = √(30,538 + 3,430) = ==184.30 V==\nLine Back EMF: E_bL = √3 × 184.30 = ==319.22 V== (< 400 V, Under-excited ✓)\nLoad angle δ: Angle of E_b above I_a is α = tan^-1([[58.56|174.75]]) = 18.53°\nSince V leads I_a by φ = 36.87°, δ = φ − α = 36.87° − 18.53° = ==18.34°==\n\nAnswer: (a) 0.8 Lead: E_b(ph) = ==279.84 V== (E_bL = ==484.69 V==), δ = ==14.48°==; (b) 0.8 Lag: E_b(ph) = ==184.30 V== (E_bL = ==319.22 V==), δ = ==18.34°==.',
        shortcut: 'দ্রুত চেক: মোটরে লিডিং PF মানে অবশ্যই `E_bL > V_L` (`484.69 > 400 V`) এবং ল্যাগিং PF মানে অবশ্যই `E_bL < V_L` (`319.22 < 400 V`)! এছাড়া ওভার-এক্সাইটেডে `δ` ছোট হয় (`14.48° < 18.34°`)!'
      },
      {
        title: 'Mechanical Power, Pull-Out Torque, Load Angle (δ) & Armature Current of a Synchronous Motor',
        problem: 'A 3300 V, 3-phase, 6-pole, 50 Hz star-connected synchronous motor has negligible resistance and X_s = 12 Ω/phase. Its excitation is adjusted to give a line-to-line back EMF of E_bL = 3800 V while developing a mechanical power of 400 kW. Find: (a) synchronous speed, (b) pull-out power P_max and pull-out torque T_max, (c) load angle δ, and (d) armature current I_a and operating power factor.',
        steps: 'Given Data:\nV_L = 3300 V,  E_bL = 3800 V,  P = 6 poles,  f = 50 Hz,  X_s = 12 Ω/ph,  R_a = 0,  P_m = 400 kW\n\nStep 1 (Synchronous Speed N_s & Angular Speed ω_s):\nN_s = [[120 f|P]] = [[120 × 50|6]] = ==1000 RPM==\nω_s = [[2π N_s|60]] = [[2π × 1000|60]] = 104.72 rad/s\n\nStep 2 (Pull-Out Power P_max & Pull-Out Torque T_max at δ = 90°):\nFormula: P_max = [[E_bL V_L|X_s]]\nP_max = [[3800 × 3300|12]] = 1,045,000 W = ==1045 kW==\nT_max = [[P_max|ω_s]] = [[1,045,000|104.72]] = ==9979.0 N·m==\n\nStep 3 (Operating Load Angle δ):\nFormula: P_m = P_max sin δ  ⇒  sin δ = [[P_m|P_max]]\nsin δ = [[400|1045]] = 0.38278\nδ = sin^-1(0.38278) = ==22.51°==\n\nStep 4 (Armature Current I_a & Power Factor):\nV = [[3300|√3]] = 1905.26 V,   E_b = [[3800|√3]] = 2193.93 V\nPhasor difference E_r = V ∠0° − E_b ∠−22.51°\nReal part of E_r = 1905.26 − 2193.93 cos(22.51°) = 1905.26 − 2026.80 = −121.54 V\nImaginary part of E_r = 0 − (−2193.93 sin(22.51°)) = +839.79 V\nI_a = [[E_r|j X_s]] = [[−121.54 + j 839.79|j 12]] = 69.98 + j 10.13 A\n|I_a| = √(69.98^2 + 10.13^2) = ==70.71 A==\ncos φ = [[69.98|70.71]] = ==0.9897 leading==  (positive j term ⇒ leading PF!)\n\nAnswer: N_s = ==1000 RPM==, P_max = ==1045 kW==, T_max = ==9979.0 N·m==, δ = ==22.51°==, I_a = ==70.71 A== at ==0.9897 leading==.',
        shortcut: 'দ্রুত যাচাই: `P_m = √3 V_L I_a cos φ = √3 × 3300 × 70.71 × 0.9897 = 400.0 kW` — একদম মিলে গেছে!'
      },
      {
        title: 'Plotting a V-Curve Numerically — Armature Current & Excitation at Unity, 0.8 Lead & 0.8 Lag PF',
        problem: 'An 11 kV, 3-phase star-connected synchronous motor with X_s = 25 Ω/phase (R_a ≈ 0) delivers a constant mechanical load of 2 MW. Calculate the armature current I_a and required line-to-line Back EMF E_bL at: (a) Unity PF, (b) 0.8 Leading PF, and (c) 0.8 Lagging PF — proving the V-curve minimum at Unity PF.',
        diagram: 'fig-sync-vcurve',
        diagramCaption: 'V-Curve (I_a vs I_f) demonstrating minimum armature current (104.97 A) at Unity PF and rising current (131.22 A) on both under-excited and over-excited sides.',
        steps: 'Given Data:\nV_L = 11,000 V (V = [[11,000|√3]] = 6350.85 V/ph),  X_s = 25 Ω/ph,  R_a = 0,  P = 2 MW = 2 × 10^6 W\n\nStep 1 (Case a — Unity PF, cos φ = 1.0, sin φ = 0):\nI_a(upf) = [[P|√3 V_L cos φ]] = [[2 × 10^6|√3 × 11,000 × 1.0]] = ==104.97 A==  (Minimum I_a!)\nE_b(ph) = √(V^2 + (I_a X_s)^2) = √(6350.85^2 + (104.97 × 25)^2) = √(40.333×10^6 + 6.887×10^6) = 6871.7 V\nE_bL(upf) = √3 × 6871.7 = ==11.90 kV==\n\nStep 2 (Case b — 0.8 Leading PF, Over-Excited):\nI_a(lead) = [[I_a(upf)|0.8]] = [[104.97|0.8]] = ==131.22 A==  (I_a rises on right arm of V!)\nI_a X_s = 131.22 × 25 = 3280.4 V\nE_b(ph) = √((V cos φ)^2 + (V sin φ + I_a X_s)^2) = √((5080.7)^2 + (3810.5 + 3280.4)^2)\nE_b(ph) = √(25.813×10^6 + 50.281×10^6) = 8723.2 V\nE_bL(lead) = √3 × 8723.2 = ==15.11 kV==  (High excitation)\n\nStep 3 (Case c — 0.8 Lagging PF, Under-Excited):\nI_a(lag) = [[I_a(upf)|0.8]] = ==131.22 A==  (I_a rises on left arm of V!)\nE_b(ph) = √((V cos φ)^2 + (V sin φ − I_a X_s)^2) = √((5080.7)^2 + (3810.5 − 3280.4)^2)\nE_b(ph) = √(25.813×10^6 + 0.281×10^6) = 5108.3 V\nE_bL(lag) = √3 × 5108.3 = ==8.85 kV==  (Low excitation)\n\nV-Curve Proof: As E_bL (∝ I_f) goes 8.85 kV → 11.90 kV → 15.11 kV, I_a traces 131.22 A → 104.97 A (min) → 131.22 A!\n\nAnswer: (a) ==104.97 A, 11.90 kV==; (b) ==131.22 A, 15.11 kV==; (c) ==131.22 A, 8.85 kV==.',
        shortcut: 'স্থির লোডে যেকোনো PF-এ কারেন্ট বের করার শর্টকাট: `I_a = [[I_min|cos φ]]`! `cos φ = 0.8` মানেই কারেন্ট `1/0.8 = 1.25` গুণ বেড়ে `131.22 A` হবে!'
      },
      {
        title: 'Synchronous Condenser Sizing with Losses (PGCB / BPDB Substation Classic)',
        problem: 'An industrial substation supplies a lagging load of 800 kW at 0.7071 power factor lagging. A synchronous condenser having internal losses of 40 kW is installed in parallel to improve the overall power factor to 0.95 lagging. Calculate: (a) leading kVAR supplied by the condenser, (b) kVA rating of the synchronous condenser, and (c) operating power factor of the condenser.',
        steps: 'Given Data:\nP_load = 800 kW,  cos φ_1 = 0.7071 lag (φ_1 = 45°, tan φ_1 = 1.000)\nP_cond = 40 kW (losses),  Target overall PF cos φ_2 = 0.95 lag\n\nStep 1 (Initial Reactive Power of Plant Load Q_1):\nQ_1 = P_load × tan φ_1 = 800 × 1.000 = 800.00 kVAR (lagging)\n\nStep 2 (Total Active Power & Final Net Reactive Power Q_2):\nTotal active power: P_total = P_load + P_cond = 800 + 40 = 840 kW\nFor cos φ_2 = 0.95: φ_2 = cos^-1(0.95) = 18.195°  ⇒  tan φ_2 = 0.32868\nNet allowed reactive power: Q_2 = P_total × tan φ_2 = 840 × 0.32868 = 276.09 kVAR (lagging)\n\nStep 3 (Leading kVAR Required from Synchronous Condenser Q_c):\nFormula: Q_c = Q_1 − Q_2\nQ_c = 800.00 − 276.09 = ==523.91 kVAR (leading)==\n\nStep 4 (kVA Rating & Operating Power Factor of Condenser):\nFormula: S_c = √(P_cond^2 + Q_c^2)\nS_c = √(40^2 + 523.91^2) = √(1,600 + 274,482) = ==525.43 kVA==\ncos φ_c = [[P_cond|S_c]] = [[40|525.43]] = ==0.0761 leading==\n\nAnswer: Q_c = ==523.91 kVAR==, Rating S_c = ==525.43 kVA==, Condenser PF = ==0.0761 leading==.',
        shortcut: 'ভুল এড়ান: কনডেন্সারের লস `40 kW` দেওয়া থাকলে `Q_2` বের করার সময় অবশ্যই `(800 + 40) tan φ_2` ধরবেন; লস বাদ দিয়ে কেবল `800 tan φ_2` ধরলে উত্তর ভুল হবে!'
      },
      {
        title: 'Industrial Factory + Loaded Synchronous Motor Combined PF Improvement (BUET / DESCO Guaranteed!)',
        problem: 'A factory has an existing induction motor load of 600 kW at 0.75 power factor lagging. A synchronous motor delivering a mechanical shaft output of 200 kW at 88% efficiency is added to the factory bus to raise the combined overall power factor to 0.95 lagging. Determine: (a) electrical power input to the synchronous motor, (b) leading kVAR it must supply, (c) required kVA rating, and (d) operating leading power factor of the synchronous motor.',
        steps: 'Given Data:\nFactory load: P_1 = 600 kW,  cos φ_1 = 0.75 lag\nSynchronous motor: P_out = 200 kW,  η = 0.88\nTarget combined PF: cos φ_2 = 0.95 lag\n\nStep 1 (Factory Reactive Power Q_1):\nφ_1 = cos^-1(0.75) = 41.41°  ⇒  tan φ_1 = 0.88192\nQ_1 = P_1 × tan φ_1 = 600 × 0.88192 = 529.15 kVAR (lagging)\n\nStep 2 (Electrical Input Power of Synchronous Motor P_sm):\nFormula: P_sm = [[P_out|η]]\nP_sm = [[200|0.88]] = ==227.27 kW==\n\nStep 3 (Total Active Power & Target Net Reactive Power Q_total):\nP_total = P_1 + P_sm = 600 + 227.27 = 827.27 kW\nFor cos φ_2 = 0.95: tan φ_2 = 0.32868\nQ_total = P_total × tan φ_2 = 827.27 × 0.32868 = 271.91 kVAR (lagging)\n\nStep 4 (Leading kVAR Supplied by Synchronous Motor Q_sm):\nQ_sm = Q_1 − Q_total = 529.15 − 271.91 = ==257.24 kVAR (leading)==\n\nStep 5 (kVA Rating & Operating Leading PF of Synchronous Motor):\nS_sm = √(P_sm^2 + Q_sm^2) = √(227.27^2 + 257.24^2) = √(51,652 + 66,172) = ==343.26 kVA==\ncos φ_sm = [[P_sm|S_sm]] = [[227.27|343.26]] = ==0.6621 leading==\n\nAnswer: P_sm = ==227.27 kW==, Q_sm = ==257.24 kVAR==, S_sm = ==343.26 kVA==, PF = ==0.6621 leading==.',
        shortcut: 'BUET/BCS-এর সবচেয়ে বড় ফাঁদ: প্রশ্নে "200 kW shaft output" (বা BHP) দেওয়া থাকলে অবশ্যই দক্ষতা `η` দিয়ে ভাগ করে আগে ইনপুট `P_sm = P_out / η` বের করতে হবে!'
      }
    ],
    setterTraps: [
      'Trap 1 — Sign Flip in E_b Formula (Generator vs Motor): অল্টারনেটরে E_f সূত্রে Lagging PF-এ (+) ও Leading-এ (−); কিন্তু সিনক্রোনাস মোটরের E_b সূত্রে ঠিক উল্টো — Leading PF-এ (+) (E_b > V) এবং Lagging PF-এ (−) (E_b < V)!',
      'Trap 2 — Shaft Output kW/HP vs Electrical Input kW: পাওয়ার ফ্যাক্টর ইমপ্রুভমেন্ট অঙ্কে সিনক্রোনাস মোটরের শ্যাফট আউটপুট বা HP দেওয়া থাকলে অবশ্যই P_in = P_out / η করে বাসবারের সাথে যোগ করতে হবে (1 HP = 746 W বা 735.5 W মেট্রিক খেয়াল রাখবেন)।',
      'Trap 3 — Armature Reaction Reversal in Synchronous Motor: সিনক্রোনাস মোটরে Under-excited (Lagging PF) = Magnetizing Armature Reaction এবং Over-excited (Leading PF) = Demagnetizing Armature Reaction — অল্টারনেটরের সম্পূর্ণ বিপরীত!',
      'Trap 4 — Pony Motor Pole Count: পনি মোটরের পোল সংখ্যা প্রধান সিনক্রোনাস মোটরের চেয়ে ২টি কম (Fewer Poles) হতে হয় — বেশি নয়! নইলে স্লিপের কারণে পনি মোটর কখনোই প্রধান মোটরের সিনক্রোনাস গতি N_s-এ পৌঁছাতে পারবে না।',
      'Trap 5 — V-Curve Axes vs Inverted V-Curve Axes: V-Curve হলো I_a (Y-axis) বনাম I_f (X-axis), যেখানে তলদেশ = Unity PF (সর্বনিম্ন কারেন্ট)। Inverted V-Curve হলো cos φ (Y-axis) বনাম I_f (X-axis), যেখানে চূড়া = Unity PF।',
      'Trap 6 — Pull-Out Torque Proportionality (V vs V²): ইন্ডাকশন মোটরে T_max ∝ V², কিন্তু সিনক্রোনাস মোটরে T_max = E_b V / (ω_s X_s) ∝ V (এবং ∝ E_b)। তাই ভোল্টেজ ১০% কমলে ইন্ডাকশন মোটরের T_max কমে ১৯%, কিন্তু সিনক্রোনাস মোটরের কমে মাত্র ১০%!'
    ],
    uncommonFramework: 'সিনক্রোনাস মোটর বা কনডেন্সারের যেকোনো আনকমন অঙ্কে ৪ ধাপের পদ্ধতি অনুসরণ করুন: (১) মোটরটি কোন কোয়াড্র্যান্টে আছে চিহ্নিত করুন: E_b > V ⇒ Over-excited (Leading PF), E_b < V ⇒ Under-excited (Lagging PF)। (২) পাওয়ার ফ্যাক্টর ইমপ্রুভমেন্টের অঙ্কে সরাসরি P–Q টেবিল (Active kW ও Reactive kVAR আলাদা কলামে) বানিয়ে ফেলুন: Lagging kVAR = (+), Leading kVAR = (−); মোট kW যোগ করুন এবং Q_total = P_total tan φ_target থেকে অজানা Q_sm বের করুন! (৩) স্থির লোডে এক্সাইটেশন পরিবর্তনের অঙ্কে I_a cos φ = const এবং E_b sin δ = const — এই দুটি ইনভ্যারিয়েন্ট সমীকরণ থেকেই ৯০% অঙ্ক সরাসরি হয়ে যায়। (৪) শেষে পুল-আউট লিমিট (δ < 90°) ও ইউনিট (kW, kVAR, kVA, Leading/Lagging) যাচাই করুন।'
    ,
    mcqs: [
      {
        q: 'Why is a 3-phase synchronous motor NOT inherently self-starting?',
        options: ['It has no stator winding', 'The stator RMF exerts alternating forward and reverse torque on the stationary rotor, producing zero average torque', 'Its armature resistance is infinite at standstill', 'It operates only on DC supply'],
        ans: 1,
        examTag: 'BCS Technical EEE & BPDB AE',
        tag: 'BCS Technical EEE & BPDB AE',
        exp: 'At 50 Hz, stator poles sweep past stationary rotor poles every 10 ms.\nDue to rotor inertia, the rotor cannot accelerate in 10 ms before torque reverses ⇒ ==zero average starting torque==.'
      },
      {
        q: 'In a synchronous motor, the speed regulation from no-load to full-load (up to pull-out) is:',
        options: ['5%', '2%', '0% (Strictly constant speed)', '10%'],
        ans: 2,
        examTag: 'PGCB / DESCO AE',
        tag: 'PGCB / DESCO AE',
        exp: 'A synchronous motor stays magnetically locked to the stator RMF at N = N_s = [[120 f|P]] from no-load to full-load.\nSpeed Regulation = [[N_NL − N_FL|N_FL]] × 100% = ==0%==.'
      },
      {
        q: 'Which of the following is the dual function of Damper (Amortisseur) windings in a synchronous motor?',
        options: ['Voltage step-up and harmonic generation', 'Providing starting torque (as an induction motor) and damping out hunting', 'Rectifying AC to DC for field excitation', 'Increasing slip at full load'],
        ans: 1,
        examTag: 'BCS Technical EEE & BUET AE',
        tag: 'BCS Technical EEE & BUET AE',
        exp: 'Dual Role of Damper Winding in Synchronous Motor:\n1) ==Starts the motor== as a squirrel-cage induction motor.\n2) ==Damps out hunting== (rotor oscillations) during sudden load changes.'
      },
      {
        q: 'If a 6-pole synchronous motor is to be started using a 3-phase induction Pony Motor, the pony motor should preferably have:',
        options: ['8 poles', '6 poles', '4 poles', '12 poles'],
        ans: 2,
        examTag: 'BUET / PGCB / BPDB AE',
        tag: 'BUET / PGCB / BPDB AE',
        exp: 'Main 6-pole motor N_s = [[120 × 50|6]] = 1000 RPM.\nAn induction pony motor always runs below its own N_s due to slip, so it must have ==2 fewer poles (4 poles, N_s = 1500 RPM)== to accelerate the main rotor up to 1000 RPM!'
      },
      {
        q: 'Why is the DC field winding of a synchronous motor kept short-circuited through a discharge resistor during induction starting?',
        options: ['To double the starting speed', 'To prevent dangerously high induced EMF from damaging field insulation', 'To produce leading power factor at standstill', 'To reverse the direction of rotation'],
        ans: 1,
        examTag: 'DESCO / DPDC / BREB AE',
        tag: 'DESCO / DPDC / BREB AE',
        exp: 'At standstill (s = 1), the rotating stator flux induces a very high transformer EMF across the multi-turn field winding.\nShorting through a ==field discharge resistor== limits this induced voltage and protects insulation.'
      },
      {
        q: 'An over-excited synchronous motor (E_b > V) operating at constant load runs at:',
        options: ['Lagging power factor', 'Unity power factor', 'Leading power factor', 'Zero power factor lagging'],
        ans: 2,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Excitation Law (Synchronous Motor):\n• Under-excited (E_b < V) ⇒ Lagging PF\n• Normal excitation ⇒ Unity PF\n• Over-excited (E_b > V) ⇒ ==Leading PF==.'
      },
      {
        q: 'The V-curve of a synchronous motor is a plot between:',
        options: ['Terminal voltage V and speed N', 'Armature current I_a and DC field current I_f at constant load', 'Power factor cos φ and load torque T', 'Back EMF E_b and frequency f'],
        ans: 1,
        examTag: 'BCS Technical EEE & BPDB AE',
        tag: 'BCS Technical EEE & BPDB AE',
        exp: 'Standard Curves:\n• V-Curve = ==I_a vs I_f== (at constant mechanical load P)\n• Inverted V-Curve = cos φ vs I_f (peak at unity PF).'
      },
      {
        q: 'At the lowest point (minimum current trough) of a synchronous motor V-curve, the operating power factor is:',
        options: ['0.8 lagging', '0.8 leading', 'Unity (1.0)', 'Zero'],
        ans: 2,
        examTag: 'PGCB / APSCL / NWPGCL AE',
        tag: 'PGCB / APSCL / NWPGCL AE',
        exp: 'Since P = √3 V_L I_a cos φ = const, we have I_a = [[P|√3 V_L cos φ]].\nI_a is minimum when cos φ is maximum, i.e., ==Unity (1.0)==.'
      },
      {
        q: 'A synchronous motor running at unity PF draws 40 A. If its excitation is changed (at constant load) so that it operates at 0.8 leading PF, its new armature current will be:',
        options: ['32 A', '40 A', '50 A', '64 A'],
        ans: 2,
        examTag: 'BUET AE & BCS Technical EEE',
        tag: 'BUET AE & BCS Technical EEE',
        exp: 'Given Data: I_a1 = 40 A at cos φ_1 = 1.0, new cos φ_2 = 0.8 (constant load P)\nFormula: I_a1 cos φ_1 = I_a2 cos φ_2\nI_a2 = [[40 × 1.0|0.8]] = ==50 A==.'
      },
      {
        q: 'In a synchronous motor operating at a LEADING power factor (over-excited), the armature reaction is:',
        options: ['Magnetizing', 'Demagnetizing', 'Zero', 'Purely cross-magnetizing'],
        ans: 1,
        examTag: 'BUET / PGCB / DESCO AE',
        tag: 'BUET / PGCB / DESCO AE',
        exp: 'Motor Armature Reaction (Opposite of Generator!):\n• Lagging PF (Under-excited) ⇒ Magnetizing\n• Leading PF (Over-excited) ⇒ ==Demagnetizing== (opposes excess field flux).'
      },
      {
        q: 'A Synchronous Condenser is essentially a synchronous motor running:',
        options: ['At full mechanical load with under-excitation', 'At no-load with over-excitation (drawing leading current)', 'At no-load with under-excitation (drawing lagging current)', 'With DC supplied to the stator and AC to the rotor'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'Synchronous Condenser Definition:\nAn ==over-excited synchronous motor running at no-load== that supplies continuously adjustable leading kVAR (acts as a variable capacitor bank) to improve system PF.'
      },
      {
        q: 'A 1000 kW plant operates at 0.8 lagging PF. What leading kVAR from a lossless synchronous condenser is needed to raise the plant PF to unity (1.0)?',
        options: ['500 kVAR', '600 kVAR', '750 kVAR', '1000 kVAR'],
        ans: 2,
        examTag: 'BUET / BPDB / DESCO AE',
        tag: 'BUET / BPDB / DESCO AE',
        exp: 'Given Data: P = 1000 kW, cos φ_1 = 0.8 lag (tan φ_1 = 0.75), cos φ_2 = 1.0 (tan φ_2 = 0)\nFormula: Q_c = P (tan φ_1 − tan φ_2)\nQ_c = 1000 × (0.75 − 0) = ==750 kVAR==.'
      },
      {
        q: 'A 400 V, 3-phase star synchronous motor with X_s = 4 Ω/phase (R_a = 0) has E_bL = 480 V. What is its theoretical maximum (pull-out) power?',
        options: ['24 kW', '48 kW', '83.14 kW', '144 kW'],
        ans: 1,
        examTag: 'PGCB / NWPGCL AE',
        tag: 'PGCB / NWPGCL AE',
        exp: 'Given Data: V_L = 400 V, E_bL = 480 V, X_s = 4 Ω/ph\nFormula: P_max = [[E_bL V_L|X_s]]\nP_max = [[480 × 400|4]] = 48,000 W = ==48 kW==.'
      },
      {
        q: 'When the mechanical shaft load on a synchronous motor is increased (keeping DC field excitation constant), the load angle δ and armature current I_a:',
        options: ['Both decrease', 'δ increases and I_a increases', 'δ decreases and I_a increases', 'Both remain strictly constant'],
        ans: 1,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'Formula: P_m = [[E_b V|X_s]] sin δ\nIncreasing load P_m at constant E_b requires ==δ to increase== ⇒ vector difference E_r = |V − E_b| grows ⇒ ==I_a increases==.'
      },
      {
        q: 'If the DC field excitation of a running synchronous motor is accidentally disconnected (opened) while under heavy load, what happens?',
        options: ['It accelerates to double synchronous speed', 'It loses synchronism and stalls (or pulls out of step)', 'Its power factor becomes unity', 'It converts into a DC shunt motor'],
        ans: 1,
        examTag: 'BPDB / APSCL AE',
        tag: 'BPDB / APSCL AE',
        exp: 'When I_f = 0, E_b drops to zero ⇒ electromagnetic torque P_m = [[E_b V|X_s]] sin δ vanishes.\nUnder heavy load, the rotor ==loses synchronism and stalls== (drawing huge overcurrent, tripping protection).'
      },
      {
        q: 'The phenomenon of rotor oscillation around its equilibrium load angle following a sudden load change in a synchronous motor is called:',
        options: ['Cogging', 'Crawling', 'Hunting (Phase Swinging)', 'Commutation'],
        ans: 2,
        examTag: 'BCS Technical EEE & DPDC AE',
        tag: 'BCS Technical EEE & DPDC AE',
        exp: 'Machine Phenomena Distinction:\n• Cogging & Crawling → Induction Motors\n• ==Hunting (Phase Swinging)== → Synchronous Machines (damped by damper windings & flywheel).'
      },
      {
        q: 'How does the maximum (pull-out) torque of a synchronous motor depend on the applied supply voltage V (at fixed excitation)?',
        options: ['Inversely proportional to V', 'Directly proportional to V', 'Directly proportional to V²', 'Independent of V'],
        ans: 1,
        examTag: 'BUET AE & BCS Technical EEE',
        tag: 'BUET AE & BCS Technical EEE',
        exp: 'Formula: T_max = [[E_bL V_L|ω_s X_s]]\nUnlike an induction motor (T_max ∝ V²), a synchronous motor pull-out torque is ==directly proportional to V==.'
      },
      {
        q: 'When an unloaded synchronous motor is operated in the UNDER-EXCITED mode (E_b < V), it draws lagging reactive power and acts as a:',
        options: ['Synchronous Condenser', 'Synchronous Reactor (Inductor)', 'Harmonic Filter', 'DC Generator'],
        ans: 1,
        examTag: 'PGCB / BPDB AE',
        tag: 'PGCB / BPDB AE',
        exp: 'No-load Synchronous Machine Modes:\n• Over-excited ⇒ Synchronous Condenser (supplies VAR)\n• Under-excited ⇒ ==Synchronous Reactor== (absorbs excess VAR during light-load Ferranti voltage rise).'
      },
      {
        q: 'In a synchronous motor running at steady state (constant load, no hunting), the current flowing in the damper winding bars is:',
        options: ['Equal to rated stator current', 'Zero', 'Maximum at unity power factor', 'Direct current (DC)'],
        ans: 1,
        examTag: 'BCS Technical EEE & BREB AE',
        tag: 'BCS Technical EEE & BREB AE',
        exp: 'At steady synchronous speed (N = N_s), there is zero relative speed between stator RMF and rotor damper bars.\nBy Faraday law, induced EMF = 0 ⇒ damper bar current = ==Zero==.'
      },
      {
        q: 'If the supply voltage to a synchronous motor is 400 V, its synchronous reactance is 10 Ω/phase, and it runs at constant load with E_bL = 400 V at δ = 30°, what is the 3-phase mechanical power developed (neglecting R_a)?',
        options: ['4 kW', '8 kW', '13.86 kW', '16 kW'],
        ans: 1,
        examTag: 'BUET / DESCO / DPDC AE',
        tag: 'BUET / DESCO / DPDC AE',
        exp: 'Given Data: V_L = 400 V, E_bL = 400 V, X_s = 10 Ω/ph, δ = 30°\nFormula: P_m(3φ) = [[E_bL V_L|X_s]] sin δ\nP_m = [[400 × 400|10]] × sin(30°) = 16,000 × 0.5 = 8,000 W = ==8 kW==.'
      }
    ],
    written: [
      {
        q: 'Explain why a 3-phase synchronous motor is NOT inherently self-starting. Describe the Damper Winding starting method and explain how the same damper winding suppresses Hunting during sudden load disturbances.',
        marks: 8,
        framework: '1. Alternating torque & rotor inertia at 50 Hz (T_avg = 0) → 2. Construction of squirrel-cage damper winding → 3. Induction start + field discharge resistor + DC pull-in → 4. Mechanism of hunting & Lenz-law damping torque.',
        modelAnswer: 'Step 1 (Why NOT Self-Starting):\nWhen 3-phase 50 Hz AC is fed to the stator, the RMF rotates at N_s = [[120 f|P]] while the DC-excited rotor is stationary. During one half-cycle (10 ms), a stator North pole attracts a rotor South pole producing clockwise torque; 10 ms later, a stator South pole arrives and repels the same rotor South pole producing counter-clockwise torque. Due to heavy rotor inertia, the rotor cannot accelerate within 10 ms, so net average starting torque is ==zero==.\n\nStep 2 (Damper Winding Starting Procedure):\n1. Heavy short-circuited copper bars embedded in rotor pole shoes form an auxiliary squirrel-cage (Amortisseur) winding.\n2. At start, the DC field winding is disconnected from the DC source and shorted across a **Field Discharge Resistor** (to prevent high transformer-induced voltage from puncturing insulation).\n3. Reduced 3-phase AC is applied to the stator; the motor starts as a squirrel-cage induction motor and accelerates to ==95%–97% of N_s==.\n4. DC excitation is now switched ON; magnetic locking pulls the rotor into exact synchronous speed (Pull-In), after which damper current becomes zero.\n\nStep 3 (Suppression of Hunting):\nWhen a sudden shaft load change occurs, the rotor overshoots its new equilibrium angle δ and oscillates around N_s (Hunting). Whenever rotor speed exceeds or drops below N_s, relative motion between stator RMF and damper bars induces eddy currents in the bars. By Lenz law, these currents produce a ==damping torque opposing the speed deviation==, rapidly bringing the rotor back to steady synchronous speed.'
      },
      {
        q: 'With neat phasor diagrams and V-curves, explain the effect of varying DC field excitation (Under-Excited, Normal, and Over-Excited) on armature current I_a, power factor cos φ, and load angle δ of a synchronous motor carrying a constant mechanical load.',
        marks: 10,
        diagram: 'fig-sync-vcurve',
        diagramCaption: 'Synchronous motor V-Curves (I_a vs I_f) illustrating under-excited lagging, unity PF minimum current, and over-excited leading regions.',
        framework: '1. State constant-load invariants (I_a cos φ = const, E_b sin δ = const) → 2. Analyze Under-excited (E_b < V, lagging PF) → 3. Analyze Normal excitation (Unity PF, minimum I_a) → 4. Analyze Over-excited (E_b > V, leading PF) → 5. Connect to V-Curve & Inverted V-Curve.',
        modelAnswer: 'Step 1 (Constant Mechanical Load Invariants):\nNeglecting losses (R_a ≈ 0), constant mechanical load P means:\n(i) Active current component is fixed: I_a cos φ = [[P|√3 V_L]] = ==constant==\n(ii) Torque-producing EMF component is fixed: E_b sin δ = [[P X_s|3 V]] = ==constant==\n\nStep 2 (Three Excitation Regimes):\n1. **Under-Excitation (Low I_f ⇒ E_b < V):**\nSince E_b is small, load angle δ must be large to keep E_b sin δ constant. Resultant voltage E_r = V − E_b produces an armature current I_a that lags V (**Lagging PF**). Armature current I_a = [[I_min|cos φ]] is high (left arm of V-curve), and armature reaction is magnetizing.\n\n2. **Normal Excitation (Medium I_f ⇒ E_b ≈ V):**\nAt one specific excitation I_f0, I_a aligns exactly in phase with V (**Unity PF, cos φ = 1.0**). Here armature current reaches its **absolute minimum** (`I_a = I_min`), forming the bottom trough of the V-curve and the peak of the Inverted V-curve.\n\n3. **Over-Excitation (High I_f ⇒ E_b > V):**\nFurther increasing I_f increases E_b, which reduces δ (higher pull-out margin) and swings I_a ahead of V (**Leading PF**). Armature current rises again along the right arm of the V-curve, and the motor delivers leading kVAR (acts as a capacitor; armature reaction is demagnetizing).\n\nConclusion:\nPlotting I_a vs I_f yields the characteristic ==V-Curve== (minimum at unity PF), while plotting cos φ vs I_f yields the ==Inverted V-Curve== (maximum 1.0 at normal excitation).'
      },
      {
        q: 'Compare a 3-Phase Synchronous Motor and a 3-Phase Induction Motor across eight key engineering criteria (excitation, starting, speed regulation, power factor, torque-voltage sensitivity, cost, efficiency, and applications). Explain when a synchronous motor is preferred over an induction motor in power plants and heavy industries.',
        marks: 8,
        framework: '1. Structured 8-point technical comparison → 2. Economic/technical crossover criteria (> 500 kW, low RPM, PF penalty reduction, constant-speed process).',
        modelAnswer: 'Step 1 (8-Point Technical Comparison):\n1. **Excitation:** Synchronous motor is doubly excited (3-φ AC stator + DC rotor); Induction motor is singly excited (3-φ AC stator only).\n2. **Starting:** Synchronous motor is NOT inherently self-starting (needs damper/pony/VFD); Induction motor is inherently self-starting.\n3. **Speed & Regulation:** Synchronous motor runs at exact N_s = [[120 f|P]] (0% speed regulation, zero slip); Induction motor runs below N_s with 2–5% slip.\n4. **Power Factor:** Synchronous motor PF is adjustable (lagging, unity, or leading via I_f); Induction motor always operates at lagging PF (poor at light loads).\n5. **Voltage Dip Sensitivity:** Synchronous pull-out torque T_max ∝ V (linear); Induction breakdown torque T_max ∝ V² (quadratic, more sensitive to sags).\n6. **Construction & Cost:** Synchronous motor requires DC exciter/slip rings (higher cost & maintenance); Squirrel-cage IM is rugged, simple, and cheap.\n7. **Efficiency:** At high ratings (> 500 kW) and low speeds (< 500 RPM), synchronous motors achieve higher efficiency than induction motors.\n8. **Grid Support:** Synchronous motors can operate as Synchronous Condensers to supply reactive power; induction motors always consume reactive power.\n\nStep 2 (When Synchronous Motor is Preferred):\nPreferred in heavy industries (cement mills, steel rolling, reciprocating air compressors, large circulating water pumps in BPDB/NWPGCL plants) whenever: (a) strictly constant speed is required, (b) rating is large (> 500 kW) at low RPM, and (c) the plant simultaneously needs ==leading kVAR to avoid utility PF penalties==.'
      },
      {
        q: 'An industrial plant draws 1000 kW at 0.8 power factor lagging from an 11 kV, 50 Hz substation bus. A synchronous motor taking an electrical input of 300 kW is added in parallel to drive a compressor and simultaneously improve the overall plant power factor to unity (1.0). Calculate: (a) lagging kVAR of the existing plant, (b) leading kVAR required from the synchronous motor, (c) kVA rating of the synchronous motor, (d) operating power factor of the synchronous motor, and (e) percentage reduction in total substation line current if the motor had instead run at 0.8 lag vs unity overall.',
        marks: 10,
        framework: '1. Calculate existing plant Q_1 = P_1 tan φ_1 → 2. For overall unity PF, Q_sm = Q_1 → 3. Find S_sm = √(P_sm² + Q_sm²) and cos φ_sm → 4. Compare total kVA & line current at 0.8 lag vs unity PF.',
        modelAnswer: 'Given Data:\nP_1 = 1000 kW at cos φ_1 = 0.8 lag (tan φ_1 = 0.75),  P_sm = 300 kW,  Target overall PF cos φ_2 = 1.0 (tan φ_2 = 0),  V_L = 11 kV\n\nStep 1 (Existing Plant Lagging kVAR Q_1):\nQ_1 = P_1 × tan φ_1 = 1000 × 0.75 = ==750.00 kVAR (lagging)==\n\nStep 2 (Leading kVAR Required from Synchronous Motor Q_sm):\nTotal active power: P_total = 1000 + 300 = 1300 kW\nFor overall unity PF (tan φ_2 = 0), net reactive power Q_total = 0.\n∴ Q_sm = Q_1 − 0 = ==750.00 kVAR (leading)==\n\nStep 3 (kVA Rating & Operating PF of Synchronous Motor):\nFormula: S_sm = √(P_sm^2 + Q_sm^2)\nS_sm = √(300^2 + 750^2) = √(90,000 + 562,500) = √652,500 = ==807.77 kVA==\ncos φ_sm = [[P_sm|S_sm]] = [[300|807.77]] = ==0.3714 leading==\n\nStep 4 (Substation Line Current Comparison for Total 1300 kW):\nIf total 1300 kW ran at 0.8 lag: I_L(old) = [[1300 × 10^3|√3 × 11,000 × 0.8]] = 85.29 A\nWith overall unity PF (1.0): I_L(new) = [[1300 × 10^3|√3 × 11,000 × 1.0]] = 68.23 A\nPercentage reduction in line current = [[85.29 − 68.23|85.29]] × 100% = ==20.0%==\n(And line I^2 R copper loss drops by 1 − 0.8^2 = ==36%==!)\n\nAnswer: Q_1 = ==750 kVAR==, Q_sm = ==750 kVAR (leading)==, S_sm = ==807.77 kVA==, PF_sm = ==0.3714 leading==, Current reduction = ==20%==.'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Single-Phase IM, Special Machines & BCS Technical 200 Master Vault
  // =========================================================================
  {
    id: 'eee-mac-ch10-special-machines-written',
    title: 'Chapter 10: Single-Phase Induction Motors, Special Machines (Stepper, BLDC, Servo, Universal, SRM) & BCS Technical 200 Machines Master Vault',
    textbook: 'B.L. Theraja (Vol II, Ch. 36 & 39: 1-Phase & Special Motors) • Stephen J. Chapman (Ch. 9) • Fitzgerald & Kingsley (Ch. 8–9) • P.S. Bimbhra • BCS Technical EEE 200 Paper II 10-Year Master Vault',
    basicsBn: 'বাসাবাড়ির সিলিং ফ্যান, পানির পাম্প, রেফ্রিজারেটর, মিক্সার গ্রাইন্ডার থেকে শুরু করে আধুনিক CNC মেশিন, রোবটিক্স, ড্রোন, ইলেকট্রিক ভেহিক্যাল (EV) এবং ম্যাগলেভ ট্রেনে সিঙ্গেল-ফেজ ইন্ডাকশন মোটর ও স্পেশাল ইলেকট্রিক্যাল মেশিন (Stepper, BLDC, Servo, Universal, SRM, LIM) অপরিহার্য। সিঙ্গেল-ফেজ ইন্ডাকশন মোটর ডাবল রিভলভিং ফিল্ড তত্ত্ব (Double Revolving Field Theory) অনুসারে নিজে থেকে ঘুরতে পারে না — এর ফরওয়ার্ড স্লিপ s ও ব্যাকওয়ার্ড স্লিপ (2 − s) এবং স্টার্টিংয়ের জন্য Split-Phase, Capacitor-Start, Permanent-Split Capacitor (Ceiling Fan) ও Shaded-Pole পদ্ধতি ব্যবহৃত হয়। এই সমাপনী অধ্যায়ে সিঙ্গেল-ফেজ ও সকল স্পেশাল মোটরের পূর্ণাঙ্গ গাণিতিক বিশ্লেষণের পাশাপাশি BCS Technical EEE 200 Written Paper II (Electrical Machines)-এর বিগত ১০ বছরের ব্লুপ্রিন্ট ও মাস্টার ফর্মুলা-ট্র্যাপ ভল্ট সংযুক্ত করা হয়েছে।',
    sections: [
      {
        heading: 'Single-Phase Induction Motor — Double Revolving Field Theory & Why NOT Self-Starting',
        body: 'একটি সিঙ্গেল-ফেজ এসি ওয়াইন্ডিংয়ে সাইনোসয়ডাল কারেন্ট প্রবাহিত হলে কোনো ঘূর্ণায়মান চৌম্বক ক্ষেত্র তৈরি হয় না; বরং একই অক্ষে স্পন্দিত (**Pulsating / Alternating**) চৌম্বক ক্ষেত্র `Φ(t) = Φ_m cos(ωt)` তৈরি হয়। এর বিশ্লেষণে **Double Revolving Field Theory** হলো সবচেয়ে শক্তিশালী তত্ত্ব।',
        bullets: [
          '**ডাবল রিভলভিং ফিল্ড তত্ত্বের মূল বিবৃতি:** সর্বোচ্চ মান `Φ_m`-বিশিষ্ট একটি স্পন্দিত (Pulsating) চৌম্বক ক্ষেত্রকে গাণিতিকভাবে দুটি সমান মানের (`[[Φ_m|2]]`) বিপরীতমুখী ঘূর্ণায়মান চৌম্বক ক্ষেত্রের সমষ্টি হিসেবে ধরা যায় — একটি **Forward Field** (`+N_s` গতিতে) এবং অপরটি **Backward Field** (`−N_s` গতিতে) ঘোরে (`Φ_m cos ωt = [[Φ_m|2]] e^(jωt) + [[Φ_m|2]] e^(−jωt)`)।',
          '**কেন সিঙ্গেল-ফেজ ইন্ডাকশন মোটর সেলফ-স্টার্টিং নয়:** স্থির অবস্থায় (`N = 0`, `s = 1`) ফরওয়ার্ড ফিল্ড রোটরে ধনাত্মক টর্ক `T_f` তৈরি করে এবং ব্যাকওয়ার্ড ফিল্ড ঠিক সমান মানের ঋণাত্মক টর্ক `T_b` তৈরি করে। ফলে নিট স্টার্টিং টর্ক হয় **`T_net = T_f − T_b = 0`**! তাই ১-ফেজ ইন্ডাকশন মোটর **NOT self-starting**।',
          '**ফরওয়ার্ড স্লিপ (`s`) ও ব্যাকওয়ার্ড স্লিপ (`2 − s`) — BCS/BUET Guaranteed Formula!:** রোটরকে যদি হাত দিয়ে বা অক্সিলিয়ারি ওয়াইন্ডিং দিয়ে ফরওয়ার্ড দিকে `N` গতিতে ঘুরিয়ে দেওয়া হয়, তবে: ফরওয়ার্ড স্লিপ `s_f = s = [[N_s − N|N_s]]` এবং ব্যাকওয়ার্ড স্লিপ **`s_b = [[N_s − (−N)|N_s]] = [[N_s + N|N_s]] = 2 − s`**!',
          '**রোটরে দুটি ভিন্ন ফ্রিকোয়েন্সির কারেন্ট:** ফরওয়ার্ড ফিল্ডের কারণে রোটর ফ্রিকোয়েন্সি `f_f = s f` (খুব কম, যেমন `2–3 Hz`), কিন্তু ব্যাকওয়ার্ড ফিল্ডের কারণে রোটর ফ্রিকোয়েন্সি **`f_b = (2 − s) f ≈ 2f`** (প্রায় `95–100 Hz`) হয়! ফলে ব্যাকওয়ার্ড টর্ক `T_b` অনেক কমে যায় (`R′_2 / (2 − s)` খুব ছোট) এবং `T_f ≫ T_b` হওয়ায় মোটর সেই দিকেই অবিরাম ঘুরতে থাকে!',
          '**সমতুল্য সার্কিট (Equivalent Circuit of 1-Phase IM):** স্থির অবস্থায় রোটর ইম্পিড্যান্স `R′_2 + j X′_2` দুই সমান ভাগে বিভক্ত হয় — ফরওয়ার্ড শাখায় **`[[R′_2 / 2|s]] + j [[X′_2|2]]`** এবং ব্যাকওয়ার্ড শাখায় **`[[R′_2 / 2|2 − s]] + j [[X′_2|2]]`** (দুটো শাখা সিরিজে যুক্ত থাকে)।',
          '**পালসেটিং টর্ক ও কম্পন:** ব্যাকওয়ার্ড ফিল্ডের উপস্থিতির কারণে ১-ফেজ ইন্ডাকশন মোটরে সর্বদা **`2f` (100 Hz)** ফ্রিকোয়েন্সির পালসেটিং টর্ক থাকে (তাই সামান্য গুঞ্জন/কম্পন হয়) এবং সমান ক্ষমতার ৩-ফেজ মোটরের তুলনায় এর দক্ষতা ও পাওয়ার ফ্যাক্টর কম হয়।'
        ]
      },
      {
        heading: 'Starting Types of Single-Phase Induction Motors (Split-Phase, Capacitor & Shaded-Pole)',
        body: 'সিঙ্গেল-ফেজ ইন্ডাকশন মোটরকে সেলফ-স্টার্টিং বানাতে হলে যেকোনো উপায়ে দুটি ফেজ-বিচ্যুত (Phase-Displaced) ফ্লাক্স তৈরি করে একটি কৃত্রিম ঘূর্ণায়মান চৌম্বক ক্ষেত্র সৃষ্টি করতে হয়। স্টার্টিং টর্ক হলো `T_st ∝ I_m I_a sin α`, যেখানে `α` হলো মেইন ও অক্সিলিয়ারি কারেন্টের মধ্যবর্তী ফেজ কোণ।',
        bullets: [
          '**১. স্প্লিট-ফেজ রেজিস্ট্যান্স-স্টার্ট মোটর (Split-Phase):** স্টেটরে ৯০° কোণে দুটি ওয়াইন্ডিং থাকে — **Main Winding** (কম রেজিস্ট্যান্স, উচ্চ ইন্ডাক্ট্যান্স — গভীর স্লটে) এবং **Auxiliary/Starting Winding** (উচ্চ রেজিস্ট্যান্স, কম ইন্ডাক্ট্যান্স — অগভীর স্লটে)। এতে `I_m` ও `I_a`-এর মধ্যে মাত্র `25°–30°` ফেজ পার্থক্য তৈরি হয় (মাঝারি স্টার্টিং টর্ক, `1.5×` ফুল-লোড)। গতি `75%–80% N_s` হলে একটি **Centrifugal Switch** অক্সিলিয়ারি ওয়াইন্ডিং বিচ্ছিন্ন করে দেয়।',
          '**২. ক্যাপাসিটর-স্টার্ট মোটর (Capacitor-Start Induction-Run):** অক্সিলিয়ারি ওয়াইন্ডিংয়ের সাথে সিরিজে একটি শর্ট-ডিউটি ইলেকট্রোলাইটিক ক্যাপাসিটর (`C_st`) বসানো হয় যাতে `I_m` ও `I_a`-এর মধ্যবর্তী কোণ **`α ≈ 90°`** (`sin 90° = 1`) হয়! ফলে **অত্যন্ত উচ্চ স্টার্টিং টর্ক (`3×–4.5×` ফুল-লোড)** পাওয়া যায়। `75%–80% N_s`-এ সেন্ট্রিফিউগাল সুইচ ক্যাপাসিটরসহ অক্সিলিয়ারি শাখা খুলে দেয়। (ব্যবহার: রেফ্রিজারেটর কম্প্রেসার, পাম্প, এয়ার কম্প্রেসার)।',
          '**৩. পার্মানেন্ট-স্প্লিট ক্যাপাসিটর মোটর (PSC / Capacitor-Run — Ceiling Fan!):** এতে একটি অয়েল/ফিল্ম পেপার ক্যাপাসিটর (`2–10 μF`) অক্সিলিয়ারি ওয়াইন্ডিংয়ের সাথে **স্থায়ীভাবে (Permanently)** সংযুক্ত থাকে — **কোনো Centrifugal Switch নেই!** ফলে এটি নিঃশব্দ, নির্ভরযোগ্য, উচ্চ পাওয়ার ফ্যাক্টরযুক্ত কিন্তু স্টার্টিং টর্ক কম। (ব্যবহার: **সিলিং ফ্যান, টেবিল ফ্যান, ব্লোয়ার**!)।',
          '**৪. ক্যাপাসিটর-স্টার্ট ক্যাপাসিটর-রান মোটর (Two-Value Capacitor Motor):** স্টার্টিংয়ের জন্য বড় ইলেকট্রোলাইটিক ক্যাপাসিটর `C_st` (সেন্ট্রিফিউগাল সুইচসহ) এবং রানিংয়ের জন্য ছোট অয়েল-ফিল্ড ক্যাপাসিটর `C_run` স্থায়ীভাবে থাকে। ফলে **সেরা স্টার্টিং টর্ক এবং সেরা রানিং দক্ষতা ও PF** দুটোই পাওয়া যায় (এসি কম্প্রেসার ও হেভি পাম্প)।',
          '**৫. শেডেড-পোল মোটর (Shaded-Pole Motor — Exam Favorite!):** প্রতিটি স্যালিয়েন্ট পোলের এক পাশে খাঁজ কেটে একটি শর্ট-সার্কিটেড তামার রিং (**Shading Coil**) বসানো হয়। লেনজের সূত্রানুসারে শেডেড অংশের ফ্লাক্স আনশেডেড অংশের ফ্লাক্স থেকে পিছিয়ে থাকে, ফলে ফ্লাক্স সর্বদা **Unshaded অংশ থেকে Shaded অংশের দিকে (`Unshaded → Shaded`)** সরে যায়! এর ঘূর্ণন দিক পরিবর্তন করা যায় না (Non-reversible), স্টার্টিং টর্ক ও দক্ষতা অত্যন্ত কম (**`5%–35%`**), দাম খুব কম (ছোট ফ্যান, খেলনা, হেয়ার ড্রায়ার)।',
          '**ঘূর্ণন দিক পরিবর্তন (Direction Reversal):** যেকোনো স্প্লিট-ফেজ বা ক্যাপাসিটর মোটরের ঘূর্ণন দিক উল্টাতে হলে কেবল **মেইন ওয়াইন্ডিং অথবা অক্সিলিয়ারি ওয়াইন্ডিং** (যেকোনো একটির, দুটোর নয়!) প্রান্ত অদলবদল করতে হয়।'
        ]
      },
      {
        heading: 'Universal Motor (AC/DC Series) & AC/DC Servo Motors (Control Systems Favorite)',
        body: 'গৃহস্থালি উচ্চ-গতির যন্ত্রে **Universal Motor** এবং অটোমেশন ও ফিডব্যাক কন্ট্রোল সিস্টেমে **AC/DC Servo Motor** ব্যাপকভাবে ব্যবহৃত হয়।',
        bullets: [
          '**ইউনিভার্সাল মোটর (Universal / AC Series Motor):** এটি মূলত একটি পরিবর্তিত **DC Series Motor** যা ডিসি এবং সিঙ্গেল-ফেজ এসি উভয় সাপ্লাইতেই সমান দিকে ঘুরতে পারে! কারণ এসি অর্ধচক্রে আর্মেচার কারেন্ট `I_a` এবং ফিল্ড কারেন্ট `I_f` (সিরিজে থাকায়) একসাথে দিক পরিবর্তন করে, ফলে টর্ক `T ∝ I_a Φ ∝ I_a^2` সর্বদা **একই দিকে (Unidirectional)** থাকে!',
          '**ইউনিভার্সাল মোটরের গঠনগত পরিবর্তন ও গতি:** এসি এডি-কারেন্ট লস কমাতে এর **পুরো স্ট্যাটর ও পোল কোর ল্যামিনেটেড** করা হয় এবং পাওয়ার ফ্যাক্টর উন্নত করতে **Compensating Winding** ব্যবহৃত হয়। এর নো-লোড গতি অত্যন্ত বেশি (**`3,000–20,000 RPM`** — ফ্রিকোয়েন্সির সীমাবদ্ধতা নেই!)। সমান ভোল্টেজে এসি-তে রিঅ্যাক্ট্যান্স ড্রপ (`I_a X`) ও আর্মেচার রিঅ্যাকশনের কারণে গতি ডিসি-র চেয়ে সামান্য কম হয়। (ব্যবহার: **মিক্সার গ্রাইন্ডার, ভ্যাকুয়াম ক্লিনার, হ্যান্ড ড্রিল, সেলাই মেশিন**)।',
          '**টু-ফেজ এসি সার্ভো মোটর (AC Servo Motor — BCS/BUET Top MCQ!):** এটি একটি বিশেষ ২-ফেজ ইন্ডাকশন মোটর যার দুটি স্টেটর ওয়াইন্ডিং `90°` কোণে থাকে: **Reference Winding** (স্থির এসি ভোল্টেজ) এবং **Control Winding** (সার্ভো অ্যামপ্লিফায়ার থেকে ভেরিয়েবল ভোল্টেজ, ৯০° ফেজ শিফটেড)।',
          '**সার্ভো মোটরের উচ্চ রোটর রেজিস্ট্যান্সের ২টি অত্যাবশ্যক কারণ:** সাধারণ ইন্ডাকশন মোটরের বিপরীতে এসি সার্ভো মোটরের রোটর (প্রায়ই কম জড়তার **Drag-Cup Rotor**) খুব **উচ্চ রেজিস্ট্যান্স (`R_2 ≫ X_2`)** দিয়ে বানানো হয় যাতে: (১) এর টর্ক-স্পিড কার্ভ সম্পূর্ণ **রৈখিক ও ঋণাত্মক ঢালযুক্ত (Linear Negative-Slope T–N Curve)** হয় (স্থিতিশীল ড্যাম্পিংয়ের জন্য!), এবং (২) কন্ট্রোল ভোল্টেজ শূন্য করলে মোটর যেন কখনোই **Single-Phasing** করে ঘুরতে না থাকে — বরং তাৎক্ষণিকভাবে থেমে যায়!',
          '**সার্ভো মোটরের জড়তা (Low Inertia):** দ্রুত স্টার্ট-স্টপ ও ত্বরণের জন্য রোটরের **ব্যাস খুব ছোট এবং দৈর্ঘ্য বড়** (`Small Diameter, Long Length`) রাখা হয় যাতে `J` সর্বনিম্ন হয় এবং টর্ক-টু-ইনার্শিয়া অনুপাত সর্বোচ্চ হয়।',
          '**ডিসি সার্ভো মোটর (Armature-Controlled vs Field-Controlled):** আর্মেচার-কন্ট্রোলড ডিসি সার্ভো মোটরে স্থির ফিল্ড রেখে আর্মেচার ভোল্টেজ নিয়ন্ত্রণ করা হয়, যেখানে `E_b` প্রাকৃতিক ভিসকাস ড্যাম্পিং প্রদান করে এবং ট্রান্সফার ফাংশন `[[θ(s)|V_a(s)]]` লিনিয়ার হয়।'
        ]
      },
      {
        heading: 'Stepper Motors (VR, PM & Hybrid) — Step Angle, Resolution & Stepping Rate',
        body: 'স্টেপার মোটর হলো একটি **ডিজিটাল ওপেন-লুপ অ্যাকচুয়েটর**, যা প্রতিটি ইনপুট ডিজিটাল পালস (Pulse) পেলে একটি নির্দিষ্ট, সুনির্দিষ্ট কৌণিক দূরত্ব (**Step Angle `θ_s`**) ঘোরে — কোনো এনকোডার বা ফিডব্যাক সেন্সর ছাড়াই নিখুঁত পজিশনিং করা যায়!',
        bullets: [
          '**১. ভ্যারিয়েবল রিলাক্ট্যান্স (VR) স্টেপার মোটর:** রোটরে কোনো স্থায়ী চুম্বক থাকে না — কেবল দাঁতযুক্ত সফট আয়রন রোটর থাকে যা সর্বনিম্ন রিলাক্ট্যান্স অবস্থানে (স্টেটর পোলের সাথে সারিবদ্ধ হয়ে) ঘুরতে চায়। বড় স্টেপ অ্যাঙ্গেল (`7.5°–15°`), দ্রুত রেসপন্স, কিন্তু পাওয়ার অফ করলে কোনো **Detent Torque** থাকে না।',
          '**২. পার্মানেন্ট ম্যাগনেট (PM) স্টেপার মোটর:** রোটরে স্থায়ী চুম্বক (N–S পোল) থাকে। এতে **Detent Torque** (পাওয়ার বন্ধ অবস্থায়ও ধরে রাখার টর্ক) থাকে এবং ভালো ড্যাম্পিং পাওয়া যায়; সাধারণ স্টেপ অ্যাঙ্গেল `7.5°–15°`।',
          '**৩. হাইব্রিড (Hybrid) স্টেপার মোটর (Most Popular — 1.8° Standard!):** এটি VR-এর দাঁতযুক্ত রোটর ও PM-এর অক্ষীয় স্থায়ী চুম্বকের সমন্বয়! এতে খুব ছোট ও নিখুঁত স্টেপ অ্যাঙ্গেল (**`1.8°`** অর্থাৎ `200 steps/rev`, কিংবা `0.9°` = `400 steps/rev`) এবং উচ্চ হোল্ডিং টর্ক পাওয়া যায়। (ব্যবহার: **3D প্রিন্টার, CNC মেশিন, রোবট আর্ম, অপটিক্যাল স্ক্যানার**)।',
          '**স্টেপ অ্যাঙ্গেলের দুটি প্রধান সূত্র (BUET / PGCB / BCS Guaranteed!):**\n(ক) সিঙ্গেল-স্ট্যাক / হাইব্রিড / মাল্টি-স্ট্যাক সূত্র: `θ_s = [[360°|m N_r]]` (যেখানে `m` = ফেজ বা স্ট্যাক সংখ্যা, `N_r` = রোটর দাঁত সংখ্যা)। যেমন `m = 4, N_r = 50 ⇒ θ_s = [[360°|4 × 50]] = 1.8°`!\n(খ) ডিফারেনশিয়াল পোল-দাঁত VR সূত্র: `θ_s = [[|N_s − N_r||N_s N_r]] × 360°` (যেখানে `N_s` = স্টেটর পোল, `N_r` = রোটর দাঁত)। যেমন `N_s = 8, N_r = 6 ⇒ θ_s = [[2|48]] × 360° = 15°`!',
          '**রেজোলিউশন ও শ্যাফট গতি (Resolution & RPM):** এক পূর্ণ ঘূর্ণনে ধাপ সংখ্যা **`Resolution = [[360°|θ_s]]` steps/rev**। প্রতি সেকেন্ডে `f` পালস (Stepping Rate, pulses/s) দিলে শ্যাফটের গতি **`N = [[60 f|Resolution]] = [[f θ_s|6]]` RPM**!',
          '**হাফ-স্টেপিং ও মাইক্রো-স্টেপিং:** পর্যায়ক্রমে ১টি ও ২টি ফেজ উত্তেজিত করলে **Half-Stepping** পাওয়া যায় (`θ_s` অর্ধেক হয়, যেমন `1.8° → 0.9°`, রেজোলিউশন দ্বিগুণ হয়) এবং PWM কারেন্ট শেপিং দিয়ে **Micro-Stepping** করে অত্যন্ত মসৃণ কম্পনমুক্ত ঘূর্ণন অর্জন করা হয়।'
        ]
      },
      {
        heading: 'Brushless DC (BLDC), Switched Reluctance (SRM) & Linear Induction Motor (LIM)',
        body: 'আধুনিক পাওয়ার ইলেকট্রনিক্স-চালিত স্পেশাল মেশিনগুলো (BLDC, SRM, LIM) ব্রাশ ও কমিউটেটর সম্পূর্ণ বর্জন করে অবিশ্বাস্য দক্ষতা, নির্ভরযোগ্যতা এবং নতুন গতির দিগন্ত উন্মোচন করেছে।',
        bullets: [
          '**ব্রাশলেস ডিসি মোটর (BLDC Motor):** একে বলা হয় "Inside-Out DC Motor" — এর রোটরে স্থায়ী চুম্বক (PM) এবং স্টেটরে ৩-ফেজ ওয়াইন্ডিং থাকে। যান্ত্রিক ব্রাশ ও কমিউটেটরের বদলে **Hall-Effect Position Sensors + ৩-ফেজ MOSFET/IGBT Inverter** দিয়ে **Electronic Commutation** করা হয়! এর Back EMF তরঙ্গ **Trapezoidal** (যেখানে PMSM-এর Back EMF হয় **Sinusoidal**)।',
          '**BLDC মোটরের অনন্য সুবিধাসমূহ:** কোনো ব্রাশ না থাকায় স্পার্কিং নেই, ব্রাশ ক্ষয় নেই, রক্ষণাবেক্ষণ শূন্য, রোটর লস নেই (তাই **`85%–95%` উচ্চ দক্ষতা**), উচ্চ পাওয়ার-টু-ওয়েট অনুপাত এবং উচ্চ গতিতে নীরব অপারেশন। (ব্যবহার: **ড্রোন, ইলেকট্রিক ভেহিক্যাল (EV), কম্পিউটার কুলিং ফ্যান, ইনভার্টার এসি ও আধুনিক সিলিং ফ্যান**)।',
          '**সুইচড রিলাক্ট্যান্স মোটর (SRM):** স্টেটর এবং রোটর উভয়ই **ডাবলি স্যালিয়েন্ট (Doubly Salient)** ল্যামিনেটেড সিলিকন স্টিলের তৈরি; **রোটরে কোনো ওয়াইন্ডিং বা স্থায়ী চুম্বক নেই!** কেবল স্টেটর পোলে কনসেন্ট্রেটেড কয়েল থাকে এবং কনভার্টার দিয়ে পর্যায়ক্রমে উত্তেজিত করে সর্বনিম্ন রিলাক্ট্যান্স টর্ক তৈরি করা হয়। এটি অত্যন্ত মজবুত, ফল্ট-টলারেন্ট ও উচ্চ তাপমাত্রায় সক্ষম, তবে টর্ক রিপল ও শাব্দিক নয়েজ তুলনামূলক বেশি।',
          '**লিনিয়ার ইন্ডাকশন মোটর (LIM):** একটি সাধারণ ৩-ফেজ রোটারি ইন্ডাকশন মোটরের স্টেটরকে ব্যাসার্ধ বরাবর কেটে সমতল করে বিছিয়ে দিলে **Primary (Stator)** তৈরি হয় এবং রোটরকে সমতল অ্যালুমিনিয়াম/তামার প্লেট করলে **Secondary (Reaction Rail)** তৈরি হয়। এতে ঘূর্ণনের পরিবর্তে সরাসরি **সরলরৈখিক বল (Linear Thrust)** উৎপন্ন হয়!',
          '**LIM-এর সিনক্রোনাস ও প্রকৃত গতি (BCS/BUET Must-Know!):** রোটারি মোটরের `N_s = [[120 f|P]]`-এর বিপরীতে LIM-এর লিনিয়ার সিনক্রোনাস গতি পোল সংখ্যার ওপর নয়, বরং **পোল পিচ (`τ_p`, মিটার)** ও ফ্রিকোয়েন্সি (`f`)-এর ওপর নির্ভর করে: **`v_s = 2 τ_p f` m/s**! এবং স্লিপ `s` হলে প্রকৃত গতি **`v = (1 − s) v_s`** m/s। (ব্যবহার: **ম্যাগলেভ ও মেট্রো ট্রেন, হাই-স্পিড কনভেয়ার, ক্রেন, ইলেক্ট্রোম্যাগনেটিক লঞ্চার**)।',
          '**হিস্টেরেসিস ও রিলাক্ট্যান্স সিঙ্গেল-ফেজ সিনক্রোনাস মোটর:** **Hysteresis Motor**-এ কঠিন ক্রোম/কোবাল্ট স্টিলের মসৃণ রোটর থাকে (কোনো দাঁত বা ওয়াইন্ডিং নেই!), তাই এটি সম্পূর্ণ **নিঃশব্দ ও কম্পনমুক্ত** ধ্রুবক সিনক্রোনাস গতিতে ঘোরে (ব্যবহার: অডিও টার্নটেবল, ইলেকট্রিক ঘড়ি, টাইমিং যন্ত্র)।'
        ]
      },
      {
        heading: 'BCS Technical Paper II (Electrical Machines) 10-Year Written Blueprint & Master Trap-Buster Vault',
        body: 'BCS Technical EEE 200 Written (Paper II — Electrical Machines অংশ) এবং BUET/PGCB/BPDB/DESCO/DPDC/NWPGCL/APSCL Assistant Engineer পরীক্ষার বিগত ১০ বছরের প্রশ্নপত্র বিশ্লেষণ করলে দেখা যায়, পুরো মেশিন বইয়ের প্রায় ৮৫% নম্বর মাত্র ৬টি কোর ব্লক থেকে নিশ্চিতভাবে পুনরাবৃত্তি হয়।',
        bullets: [
          '**মডিউল ১ — ট্রান্সফরমার (সর্বোচ্চ গুরুত্ব: ২০–২৫%):** EMF সমীকরণ, OC ও SC টেস্ট থেকে সমতুল্য সার্কিট ও `%VR` / সর্বোচ্চ দক্ষতার লোড (`x = √(P_i / P_cu)`), All-Day Efficiency (ডিস্ট্রিবিউশন ট্রান্সফরমার!), Auto-Transformer কপার সাশ্রয় (`1 − K`), এবং ৩-ফেজ ভেক্টর গ্রুপ (`Dyn11`, Open-Delta `57.7%` ক্যাপাসিটি) — প্রতি বছর প্রায় নিশ্চিত অঙ্ক!',
          '**মডিউল ২ — ডিসি মেশিন (১৫–২০%):** ল্যাপ (`A = P`) বনাম ওয়েভ (`A = 2`) ওয়াইন্ডিং, আর্মেচার রিঅ্যাকশন (ইন্টারপোল ও কম্পেনসেটিং ওয়াইন্ডিং), শান্ট/সিরিজ/কম্পাউন্ড মোটরের ব্যাক ইএমএফ ও স্পিড-টর্ক (`N ∝ E_b / Φ`, `T ∝ Φ I_a`) এবং ৩-পয়েন্ট বনাম ৪-পয়েন্ট স্টার্টার ও Ward-Leonard স্পিড কন্ট্রোল।',
          '**মডিউল ৩ — ৩-ফেজ ইন্ডাকশন মোটর (২০–২৫%):** রোটর ফ্রিকোয়েন্সি `f_r = s f`, পাওয়ার স্টেজ রেশিও **`P_g : P_cu : P_m = 1 : s : (1 − s)`** (সবচেয়ে বেশি আসা অঙ্ক!), সর্বোচ্চ টর্কের শর্ত (`R_2 = s_m X_2`), ডাইরেক্ট বনাম স্টার-ডেল্টা (`T_st = 1/3`) ও অটোট্রান্সফরমার (`K^2`) স্টার্টিং, এবং কগিং ও ক্রলিং (`N_s / 7`)।',
          '**মডিউল ৪ — অল্টারনেটর ও সিনক্রোনাস মোটর (২০–২৫%):** পিচ ও ডিস্ট্রিবিউশন ফ্যাক্টর (`k_p, k_d`) ও হারমোনিক এলিমিনেশন (`36°` = ৫ম), EMF/MMF/Potier রেগুলেশন ও SCR (`1/X_s(pu)`), পাওয়ার-অ্যাঙ্গেল ও রিলাক্ট্যান্স পাওয়ার, V-কার্ভ এবং ফ্যাক্টরি লোডের সাথে **Synchronous Condenser / Motor PF Improvement** অঙ্ক!',
          '**মডিউল ৫ — ১-ফেজ ইন্ডাকশন ও স্পেশাল মেশিন (১০–১৫%):** ডাবল রিভলভিং ফিল্ড (`s` ও `2 − s`), সিলিং ফ্যান (PSC) বনাম শেডেড পোল (`Unshaded → Shaded`), স্টেপার মোটর স্টেপ অ্যাঙ্গেল (`θ_s = [[360°|m N_r]]`), ইউনিভার্সাল মোটর, BLDC বনাম PMSM এবং LIM গতি (`v_s = 2 τ_p f`)।',
          '**BCS লিখিত পরীক্ষায় ৮৫%+ নম্বর তোলার ৫টি গোল্ডেন রুল:** (১) প্রতিটি অঙ্কের শুরুতে `Given Data` ও স্টার/ডেল্টা কনভার্সন স্পষ্ট করে লিখুন, (২) প্রতিটি ডেরিভেশনে পরিষ্কার **Phasor Diagram / Equivalent Circuit / T–N Curve** আঁকুন, (৩) একক (`V, A, Ω, kW, kVAR, kVA, N·m, RPM, °`) কখনোই বাদ দেবেন না, (৪) চূড়ান্ত উত্তর বক্স করুন, এবং (৫) প্রতিটি প্রশ্নে ২ লাইনের ফিজিক্যাল সিগনিফিকেন্স (যেমন "Negative VR occurs due to magnetizing armature reaction") জুড়ে দিন!'
        ]
      }
    ],
    tables: [
      {
        title: 'Single-Phase Induction Motor Types Master Comparison (BCS / Power Sector Favorite)',
        headers: ['Motor Type', 'Phase-Split Mechanism', 'Centrifugal Switch?', 'Starting Torque', 'Efficiency & PF', 'Primary Applications'],
        rows: [
          ['Split-Phase (Resistance-Start)', 'High-R aux winding vs high-X main (α ≈ 25°–30°)', 'Yes (opens at 75–80% N_s)', 'Moderate (1.5× FL)', 'Moderate (55–65%)', 'Washing machines, small blowers, grinders'],
          ['Capacitor-Start Induction-Run', 'Short-duty electrolytic C_st in aux (α ≈ 90°)', 'Yes (opens at 75–80% N_s)', 'Very High (3–4.5× FL)', 'Moderate running', 'Refrigerators, air compressors, water pumps'],
          ['Permanent-Split Capacitor (PSC)', 'Oil/film C_run permanently in aux winding', 'NO (maintenance-free!)', 'Low (0.5–0.8× FL)', 'High PF, quiet run', 'Ceiling fans, table fans, exhaust blowers'],
          ['Capacitor-Start Capacitor-Run', 'Large C_st (switched) + small C_run (permanent)', 'Yes (disconnects C_st only)', 'Very High (3–4× FL)', 'Highest η & PF, quiet', 'Air conditioners, heavy compressors, pumps'],
          ['Shaded-Pole Motor', 'Copper shading ring on part of salient pole', 'NO', 'Very Low (0.4–0.5× FL)', 'Very Low (5–35%)', 'Small fans, toys, hair dryers, record players'],
          ['Repulsion-Start Induction-Run', 'Commutator + shorted brushes shifted by α', 'Yes (shorts commutator)', 'Extremely High (4–5× FL)', 'Good running η', 'Legacy heavy-start compressors & hoists'],
          ['1-Phase Reluctance Motor', 'Salient squirrel-cage rotor locks at N_s', 'Depends on start type', 'Low to Moderate', 'Constant N_s (0% slip)', 'Signaling devices, timing & recording drives'],
          ['1-Phase Hysteresis Motor', 'Smooth chrome/cobalt steel rotor (no teeth)', 'NO', 'Smooth & constant', 'Ultra-quiet, low power', 'Electric clocks, studio audio turntables']
        ]
      },
      {
        title: 'Special Electrical Machines Master Comparison (Universal, Stepper, BLDC, Servo, SRM, LIM)',
        headers: ['Machine Type', 'Rotor Construction', 'Supply / Commutation', 'Key Characteristic / Equation', 'Signature Applications'],
        rows: [
          ['Universal Motor', 'Wound rotor with commutator & brushes', 'AC or DC (Series wound)', 'Very high speed (3,000–20,000 RPM); T ∝ I²', 'Mixer grinders, vacuum cleaners, hand drills'],
          ['VR Stepper Motor', 'Toothed soft-iron rotor (no magnet)', 'Pulsed DC to stator phases', 'θ_s = |N_s−N_r|/(N_s N_r) × 360°; No detent torque', 'Printers, indexing tables, basic positioning'],
          ['PM Stepper Motor', 'Permanent magnet N-S rotor', 'Pulsed DC (Unipolar/Bipolar)', 'Has detent torque; typical step 7.5°–15°', 'Low-cost consumer automation, valves'],
          ['Hybrid Stepper Motor', 'Toothed rotor + axial permanent magnet', 'Pulsed DC / Microstepping', 'Fine step θ_s = 360°/(m N_r) = 1.8° (200/rev)', '3D printers, CNC routers, robotics, medical'],
          ['BLDC Motor', 'Permanent magnet rotor', 'DC via Hall Sensors + Inverter', 'Electronic commutation; Trapezoidal Back EMF; 90%+ η', 'EVs, drones, computer fans, inverter AC/fans'],
          ['PMSM (PM Sync)', 'Permanent magnet rotor (SPM/IPM)', 'Sinusoidal FOC Inverter', 'Sinusoidal Back EMF; highest torque density', 'Tesla/EV traction, industrial servo drives'],
          ['AC Servo Motor', 'High-R drag-cup / small-D squirrel cage', '2-Phase AC (Ref + Control)', 'Linear negative-slope T–N; NO single-phasing', 'Radar tracking, aerospace actuators, CNC'],
          ['Switched Reluctance (SRM)', 'Salient steel laminations (NO winding/PM)', 'Unipolar pulsed power converter', 'Doubly salient; ultra-rugged, high torque ripple', 'EV traction, mining, high-temp aero pumps'],
          ['Linear Induction (LIM)', 'Flat aluminum/copper reaction rail', '3-Phase AC flat primary', 'Linear thrust; v_s = 2 τ_p f m/s (independent of P)', 'Maglev/Metro trains, baggage conveyors, cranes']
        ]
      },
      {
        title: 'BCS Technical EEE Paper II (Electrical Machines) 10-Year Master Blueprint & Formula Map',
        headers: ['Book Chapter / Topic Block', 'Exam Weightage', 'Top Guaranteed Formulas', 'Highest-Yield Written / Numerical Pattern'],
        rows: [
          ['Ch. 1–2: Transformers (EMF, OC/SC, η)', '15–18%', 'E = 4.44 f N Φ_m; x_max = √(P_i / P_cu)', 'OC/SC test to R_01, X_01, %VR & All-Day Efficiency'],
          ['Ch. 2: Auto- & 3-Phase Transformers', '6–8%', 'Cu saved = K; Open-Delta = 57.7% S_Δ', 'Conductive vs Inductive power; Dyn11 vector group'],
          ['Ch. 3–4: DC Generators & Armature Reaction', '8–10%', 'E_g = (Φ Z N P) / (60 A); A = P (Lap), 2 (Wave)', 'Lap vs Wave EMF, Interpoles, Shunt/Compound build-up'],
          ['Ch. 5: DC Motors (Speed, Torque, Starters)', '10–12%', 'N ∝ E_b / Φ; T = 9.55 (E_b I_a) / N', 'Speed change with load/flux; 3-pt vs 4-pt starter'],
          ['Ch. 6: 3-Phase IM (Slip, Power Stages, T_max)', '15–18%', 'P_g : P_cu : P_m = 1 : s : (1 − s); s_m = R_2 / X_2', 'Power-stage flow numerical & T_st / T_max ratio'],
          ['Ch. 7: 3-Phase IM Starting, Speed & Faults', '6–8%', 'Star-Delta T_st = 1/3 DOL; Crawling = N_s / 7', 'Auto-transformer tap K; Double-cage & V/f control'],
          ['Ch. 8: Alternators (k_p, k_d, VR, Stability)', '12–15%', 'E_ph = 4.44 k_p k_d f Φ T_ph; SCR = 1 / X_s(pu)', 'Chording harmonic elimination; EMF %VR; P_max & δ'],
          ['Ch. 9: Synchronous Motors & Condensers', '10–12%', 'Q_sm = Q_1 − (P_1 + P_sm) tan φ_2; P_m = (E_b V / X_s) sin δ', 'V-Curves; Plant + Synchronous Motor PF improvement'],
          ['Ch. 10: 1-Phase IM & Double Revolving Field', '5–7%', 's_f = s; s_b = 2 − s; T_st ∝ I_m I_a sin α', 'Why not self-starting; Capacitor sizing for α = 90°'],
          ['Ch. 10: Special Motors (Stepper, BLDC, LIM)', '5–7%', 'θ_s = 360° / (m N_r); v_s = 2 τ_p f', 'Stepper angle/RPM; Servo high-R; Universal AC vs DC']
        ]
      }
    ],
    formulas: [
      {
        name: 'Double Revolving Field Forward & Backward Slips (1-Phase IM)',
        eq: 's_f = s = [[N_s − N|N_s]]   |   s_b = [[N_s + N|N_s]] = 2 − s'
      },
      {
        name: '1-Phase IM Forward & Backward Rotor Frequencies',
        eq: 'f_f = s f   |   f_b = (2 − s) f   (At s = 0.05, 50 Hz: f_f = 2.5 Hz, f_b = 97.5 Hz)'
      },
      {
        name: '1-Phase IM Equivalent Forward & Backward Rotor Impedances',
        eq: 'Z_f = [[R′_2 / 2|s]] + j [[X′_2|2]]   |   Z_b = [[R′_2 / 2|2 − s]] + j [[X′_2|2]]'
      },
      {
        name: 'Split-Phase / Capacitor-Start Starting Torque',
        eq: 'T_st = K I_m I_a sin α   (Maximum T_st at α = 90° via series capacitor C_st)'
      },
      {
        name: 'Capacitor-Start Exact 90° Phase-Shift Reactance Condition',
        eq: 'tan(φ_a) = cot(φ_m)   ⇒   [[X_c − X_a|R_a]] = [[R_m|X_m]]   ⇒   X_c = X_a + [[R_a R_m|X_m]]'
      },
      {
        name: 'Stepper Motor Step Angle — Single-Stack / Hybrid / Multi-Stack',
        eq: 'θ_s = [[360°|m N_r]]   (m = phases or stacks, N_r = rotor teeth; Half-step = [[θ_s|2]])'
      },
      {
        name: 'Stepper Motor Step Angle — Differential-Pole VR Stepper',
        eq: 'θ_s = [[|N_s − N_r||N_s N_r]] × 360°   (N_s = stator poles, N_r = rotor teeth)'
      },
      {
        name: 'Stepper Motor Resolution & Shaft Speed (RPM)',
        eq: 'Resolution = [[360°|θ_s]] steps/rev   |   N = [[60 f|Resolution]] = [[f θ_s|6]] RPM'
      },
      {
        name: 'Linear Induction Motor (LIM) Synchronous & Actual Velocity',
        eq: 'v_s = 2 τ_p f  m/s   |   v = (1 − s) v_s  m/s   (τ_p = pole pitch in meters)'
      },
      {
        name: 'Universal Motor AC vs DC Back EMF & Speed Ratio',
        eq: 'DC: E_dc = V − I R   |   AC: E_ac = √(V^2 − (I X)^2) − I R   |   [[N_ac|N_dc]] = [[E_ac|E_dc]]'
      }
    ],
    workedExamples: [
      {
        title: 'Double Revolving Field Analysis of a 1-Phase Induction Motor (s, 2−s, f_f, f_b & Impedances)',
        problem: 'A 230 V, 4-pole, 50 Hz single-phase induction motor runs at 1425 RPM. Its standstill rotor resistance and reactance referred to the stator are R′_2 = 4 Ω and X′_2 = 6 Ω. Calculate: (a) synchronous speed N_s, (b) forward slip s and backward slip s_b, (c) forward and backward rotor current frequencies, and (d) equivalent forward and backward rotor branch impedances Z_f and Z_b.',
        steps: 'Given Data:\nP = 4,  f = 50 Hz,  N = 1425 RPM,  R′_2 = 4 Ω,  X′_2 = 6 Ω\n\nStep 1 (Synchronous Speed N_s):\nN_s = [[120 f|P]] = [[120 × 50|4]] = ==1500 RPM==\n\nStep 2 (Forward Slip s & Backward Slip s_b):\nFormula: s = [[N_s − N|N_s]]   and   s_b = 2 − s\ns = [[1500 − 1425|1500]] = [[75|1500]] = ==0.05 (5%)==\ns_b = 2 − 0.05 = ==1.95 (195%)==\n\nStep 3 (Forward & Backward Rotor Frequencies):\nf_f = s × f = 0.05 × 50 = ==2.5 Hz==\nf_b = (2 − s) × f = 1.95 × 50 = ==97.5 Hz==\n\nStep 4 (Forward & Backward Rotor Impedances Z_f & Z_b):\nHalf-rotor standstill parameters: [[R′_2|2]] = [[4|2]] = 2 Ω,   [[X′_2|2]] = [[6|2]] = 3 Ω\nForward branch: Z_f = [[R′_2 / 2|s]] + j [[X′_2|2]] = [[2|0.05]] + j 3 = ==40 + j 3 Ω==\nBackward branch: Z_b = [[R′_2 / 2|2 − s]] + j [[X′_2|2]] = [[2|1.95]] + j 3 = ==1.026 + j 3 Ω==\nNote: Because R_f = 40 Ω ≫ R_b = 1.026 Ω, forward air-gap power and torque dominate completely!\n\nAnswer: N_s = ==1500 RPM==, s = ==0.05==, s_b = ==1.95==, f_f = ==2.5 Hz==, f_b = ==97.5 Hz==, Z_f = ==40 + j 3 Ω==, Z_b = ==1.026 + j 3 Ω==.',
        shortcut: 'দ্রুত চেক: `f_f + f_b` সর্বদা `2f = 100 Hz` (`2.5 + 97.5 = 100 Hz`) এবং `s_f + s_b` সর্বদা `2` (`0.05 + 1.95 = 2`) হবে!'
      },
      {
        title: 'Capacitor-Start Single-Phase IM — Capacitor Value for Exact 90° Phase Shift (Max Starting Torque)',
        problem: 'A 230 V, 50 Hz capacitor-start single-phase induction motor has standstill main winding impedance Z_m = 4 + j 6 Ω and auxiliary winding impedance Z_a = 6 + j 4 Ω. Calculate the value of starting capacitance C_st to be connected in series with the auxiliary winding so that the two winding currents are exactly 90° apart at starting (maximum starting torque).',
        steps: 'Given Data:\nZ_m = 4 + j 6 Ω (R_m = 4 Ω, X_m = 6 Ω)\nZ_a = 6 + j 4 Ω (R_a = 6 Ω, X_a = 4 Ω),  f = 50 Hz\n\nStep 1 (Phase Angle of Main Winding Current φ_m):\ntan φ_m = [[X_m|R_m]] = [[6|4]] = 1.50\nφ_m = tan^-1(1.50) = ==56.31° lagging==\n\nStep 2 (Required Leading Phase Angle of Auxiliary Winding φ_a):\nFor exact 90° displacement between I_m and I_a:\nφ_a(leading) = 90° − φ_m = 90° − 56.31° = ==33.69° leading==\nNote: tan(φ_a) = cot(φ_m) = [[R_m|X_m]] = [[4|6]] = 0.6667\n\nStep 3 (Required Capacitive Reactance X_c):\nWith capacitor C_st in series, net capacitive reactance of auxiliary branch is (X_c − X_a):\nFormula: [[X_c − X_a|R_a]] = [[R_m|X_m]]\n[[X_c − 4|6]] = [[4|6]]  ⇒  X_c − 4 = 4\nX_c = ==8.00 Ω==\n\nStep 4 (Starting Capacitance C_st):\nFormula: C_st = [[1|2π f X_c]]\nC_st = [[1|2π × 50 × 8]] = [[1|2513.27]] = 3.9789 × 10^-4 F = ==397.89 μF==\n\nAnswer: Required capacitive reactance X_c = ==8.00 Ω== and starting capacitance C_st = ==397.89 μF==.',
        shortcut: 'সুপার শর্টকাট সূত্র: `α = 90°`-এর জন্য সরাসরি `X_c = X_a + [[R_a R_m|X_m]] = 4 + [[6 × 4|6]] = 8 Ω` — কোনো `tan^-1` ছাড়াই এক লাইনে সঠিক উত্তর!'
      },
      {
        title: 'Stepper Motor Design — VR & Hybrid Step Angle, Resolution, Stepping Rate & Shaft RPM',
        problem: '(a) A 4-phase variable-reluctance (VR) stepper motor has 8 stator poles and 6 rotor teeth. Find its step angle θ_s and resolution. (b) A 4-phase hybrid stepper motor has 50 rotor teeth. Calculate its full-step angle, half-step angle, resolution (full-step), shaft RPM at a stepping rate of f = 1000 pulses/s, and the number of pulses required to rotate the shaft by exactly 90°.',
        steps: 'Part (a) — Variable-Reluctance (VR) Stepper Motor:\nGiven Data: N_s = 8 stator poles,  N_r = 6 rotor teeth\n\nStep 1 (Step Angle & Resolution of VR Stepper):\nFormula: θ_s = [[|N_s − N_r||N_s N_r]] × 360°\nθ_s = [[|8 − 6||8 × 6]] × 360° = [[2|48]] × 360° = ==15°==\nResolution = [[360°|θ_s]] = [[360°|15°]] = ==24 steps/rev==\n\nPart (b) — Hybrid Stepper Motor:\nGiven Data: m = 4 phases,  N_r = 50 rotor teeth,  f = 1000 pulses/s\n\nStep 2 (Full-Step Angle, Half-Step Angle & Resolution):\nFormula: θ_s = [[360°|m N_r]]\nFull-step angle: θ_s = [[360°|4 × 50]] = [[360°|200]] = ==1.8°==\nHalf-step angle: θ_half = [[θ_s|2]] = [[1.8°|2]] = ==0.9°==\nFull-step resolution = [[360°|1.8°]] = ==200 steps/rev==\n\nStep 3 (Shaft Speed in RPM at f = 1000 pulses/s):\nFormula: N = [[60 f|Resolution]] = [[f θ_s|6]]\nN = [[60 × 1000|200]] = ==300 RPM==\n\nStep 4 (Pulses Required for Exact 90° Rotation):\nPulses = [[Desired Angle|θ_s]] = [[90°|1.8°]] = ==50 pulses==\n\nAnswer: (a) θ_s = ==15°==, ==24 steps/rev==; (b) θ_s = ==1.8°== (half = ==0.9°==), ==200 steps/rev==, N = ==300 RPM==, ==50 pulses== for 90°.',
        shortcut: 'স্টেপার স্পিডের সেরা শর্টকাট: `N (RPM) = [[f θ_s|6]]`! `f = 1000, θ_s = 1.8°` বসালেই `[[1800|6]] = 300 RPM`!'
      },
      {
        title: 'Linear Induction Motor (LIM) for High-Speed Metro Transit (v_s, Actual Speed & Slip Frequency)',
        problem: 'A 3-phase linear induction motor (LIM) used in an urban metro transit system has a pole pitch of τ_p = 0.25 m and is supplied from a 50 Hz inverter. If it operates at a slip of s = 8%, calculate: (a) synchronous linear velocity v_s in m/s and km/h, (b) actual train velocity v in m/s and km/h, and (c) secondary (reaction rail) induced current frequency f_r.',
        steps: 'Given Data:\nτ_p = 0.25 m,  f = 50 Hz,  s = 8% = 0.08\n\nStep 1 (Linear Synchronous Velocity v_s):\nFormula: v_s = 2 τ_p f\nv_s = 2 × 0.25 × 50 = ==25.0 m/s==\nConverting to km/h (multiply by 3.6):\nv_s = 25.0 × 3.6 = ==90.0 km/h==\n\nStep 2 (Actual Linear Velocity v):\nFormula: v = (1 − s) v_s\nv = (1 − 0.08) × 25.0 = 0.92 × 25.0 = ==23.0 m/s==\nv = 23.0 × 3.6 = ==82.8 km/h==\n\nStep 3 (Secondary Reaction-Rail Frequency f_r):\nFormula: f_r = s × f\nf_r = 0.08 × 50 = ==4.0 Hz==\n\nAnswer: v_s = ==25 m/s (90 km/h)==, v = ==23 m/s (82.8 km/h)==, f_r = ==4.0 Hz==.',
        shortcut: 'মনে রাখবেন: LIM-এর গতি `v_s = 2 τ_p f` — এতে পোল সংখ্যা `P` থাকে না! আর `m/s` থেকে `km/h` করতে সরাসরি `× 3.6` করুন।'
      },
      {
        title: 'Universal Motor on DC vs. AC Supply — Speed Drop & Operating Power Factor (Theraja Classic)',
        problem: 'A 220 V universal motor has a total winding resistance of R = 10 Ω and total 50 Hz reactance of X = 24 Ω. When supplied with 220 V DC and drawing 5 A, it runs at 3000 RPM. Assuming the same RMS current of 5 A (same flux) when connected to a 220 V, 50 Hz AC supply, calculate: (a) speed on AC supply N_ac, and (b) operating power factor on AC.',
        steps: 'Given Data:\nV = 220 V,  R = 10 Ω,  X = 24 Ω (at 50 Hz),  I = 5 A,  N_dc = 3000 RPM\n\nStep 1 (Back EMF on DC Supply E_dc):\nOn DC, reactance X = 0, so:\nE_dc = V − I R = 220 − (5 × 10) = 220 − 50 = ==170.0 V==\n\nStep 2 (Back EMF on 50 Hz AC Supply E_ac):\nOn AC, total voltage phasor satisfies: V^2 = (E_ac + I R)^2 + (I X)^2\nReactive drop: I X = 5 × 24 = 120 V\nResistive drop: I R = 5 × 10 = 50 V\n∴ E_ac + I R = √(V^2 − (I X)^2) = √(220^2 − 120^2) = √(48,400 − 14,400) = √34,000 = 184.39 V\nE_ac = 184.39 − 50 = ==134.39 V==\n\nStep 3 (Speed on AC Supply N_ac):\nSince RMS current I = 5 A is the same, flux Φ is the same ⇒ N ∝ E:\nFormula: N_ac = N_dc × [[E_ac|E_dc]]\nN_ac = 3000 × [[134.39|170.0]] = ==2371.6 RPM==\n(Notice that AC speed is significantly LOWER than DC speed due to the 120 V reactive drop!)\n\nStep 4 (Power Factor on AC Supply):\nFormula: cos φ = [[E_ac + I R|V]]\ncos φ = [[184.39|220]] = ==0.838 lagging==\n\nAnswer: N_ac = ==2371.6 RPM==, Power factor on AC = ==0.838 lagging==.',
        shortcut: 'থেরাজার বিখ্যাত তত্ত্ব: সমান ভোল্টেজ ও কারেন্টে ইউনিভার্সাল মোটর এসি-তে ডিসি-র চেয়ে **ধীরে ঘোরে** (`N_ac < N_dc`), কারণ এসি-তে `I X` ভোল্টেজ ড্রপ ব্যাক ইএমএফ কমিয়ে দেয়!'
      }
    ],
    setterTraps: [
      'Trap 1 — Backward Slip is (2 − s), NOT (1 − s) or (−s): সিঙ্গেল-ফেজ ইন্ডাকশন মোটরের ডাবল রিভলভিং ফিল্ডে ব্যাকওয়ার্ড স্লিপ হলো s_b = (N_s + N)/N_s = 2 − s এবং ব্যাকওয়ার্ড রোটর ফ্রিকোয়েন্সি (2 − s)f ≈ 2f!',
      'Trap 2 — Ceiling Fan Motor Type (PSC vs Capacitor-Start): সিলিং ফ্যানে কোনো সেন্ট্রিফিউগাল সুইচ থাকে না — এটি হলো Permanent-Split Capacitor (PSC / Capacitor-Run) মোটর, Capacitor-Start মোটর নয়!',
      'Trap 3 — Shaded-Pole Direction of Rotation: শেডেড-পোল মোটরের রোটর সর্বদা Unshaded অংশ থেকে Shaded অংশের দিকে (Unshaded → Shaded) ঘোরে এবং এর ঘূর্ণন দিক সাধারণত উল্টানো যায় না।',
      'Trap 4 — AC Servo Motor Rotor Resistance Must Be HIGH, NOT Low: সাধারণ ইন্ডাকশন মোটরে দক্ষতার জন্য রোটর রেজিস্ট্যান্স কম রাখা হয়, কিন্তু AC Servo মোটরে রৈখিক T–N কার্ভ ও সিঙ্গেল-ফেজিং রোধের জন্য রোটর রেজিস্ট্যান্স ইচ্ছাকৃতভাবে খুব বেশি (R_2 ≫ X_2) রাখা হয়!',
      'Trap 5 — BLDC vs PMSM Back EMF Shape: BLDC মোটরের Back EMF হয় Trapezoidal (৬-স্টেপ কমিউটেশন), কিন্তু PMSM-এর Back EMF হয় Sinusoidal (ভেক্টর/FOC কন্ট্রোল)। পরীক্ষায় এই সূক্ষ্ম পার্থক্যটি প্রায়ই আসে!',
      'Trap 6 — LIM Synchronous Speed Formula Has NO Pole Count P: রোটারি মোটরে N_s = 120f/P, কিন্তু লিনিয়ার ইন্ডাকশন মোটরে (LIM) v_s = 2 τ_p f (কেবল পোল-পিচ τ_p ও ফ্রিকোয়েন্সি f-এর ওপর নির্ভরশীল, মোট পোল সংখ্যার ওপর নয়!)।'
    ],
    uncommonFramework: 'সিঙ্গেল-ফেজ বা স্পেশাল মেশিনের যেকোনো আনকমন প্রশ্নে দ্রুত উত্তর বের করার ৪ ধাপ: (১) ১-ফেজ ইন্ডাকশন মোটরের অঙ্কে সর্বদা ফরওয়ার্ড (s, R′_2/(2s)) ও ব্যাকওয়ার্ড (2 − s, R′_2/(2(2 − s))) দুটি শাখাই আলাদা করে লিখুন। (২) ক্যাপাসিটর-স্টার্ট অঙ্কে ৯০° ফেজ-পার্থক্যের জন্য সরাসরি শর্টকাট X_c = X_a + (R_a R_m)/X_m ব্যবহার করুন। (৩) স্টেপার মোটরে আগে দেখে নিন ডেটা (m, N_r) দেওয়া নাকি (N_s, N_r) দেওয়া — সেই অনুযায়ী 360°/(m N_r) অথবা |N_s − N_r|/(N_s N_r) × 360° বেছে নিন এবং স্পিডে N = f θ_s / 6 বসান। (৪) অ্যাপ্লিকেশন-ভিত্তিক MCQ-তে মনে রাখুন: সিলিং ফ্যান = PSC, ফ্রিজ/পাম্প = Cap-Start, মিক্সার/ড্রিল = Universal, ঘড়ি/টার্নটেবল = Hysteresis, 3D প্রিন্টার/CNC = Hybrid Stepper, ড্রোন/EV = BLDC/PMSM, ম্যাগলেভ = LIM!'
    ,
    mcqs: [
      {
        q: 'According to Double Revolving Field Theory, a single-phase pulsating magnetic field of maximum value Φ_m is equivalent to:',
        options: ['Two fields of amplitude Φ_m rotating in the same direction', 'Two fields of amplitude Φ_m/2 rotating in opposite directions at synchronous speed', 'A single stationary DC field of amplitude Φ_m', 'Three fields displaced by 120°'],
        ans: 1,
        examTag: 'BCS Technical EEE & BPDB AE',
        tag: 'BCS Technical EEE & BPDB AE',
        exp: 'Double Revolving Field Theory:\nΦ_m cos(ωt) = [[Φ_m|2]] e^(jωt) + [[Φ_m|2]] e^(−jωt).\nIt splits into ==two counter-rotating fields of amplitude Φ_m/2== each moving at N_s.'
      },
      {
        q: 'A 4-pole, 50 Hz single-phase induction motor runs at 1440 RPM. What are its forward slip and backward slip respectively?',
        options: ['0.04 and 0.96', '0.04 and 1.96', '0.05 and 1.95', '0.04 and −0.04'],
        ans: 1,
        examTag: 'BUET AE & PGCB AE',
        tag: 'BUET AE & PGCB AE',
        exp: 'Given Data: N_s = [[120 × 50|4]] = 1500 RPM, N = 1440 RPM\nStep 1: Forward slip s = [[1500 − 1440|1500]] = [[60|1500]] = ==0.04==\nStep 2: Backward slip s_b = 2 − s = 2 − 0.04 = ==1.96==.'
      },
      {
        q: 'If a 50 Hz single-phase induction motor runs at 5% slip, the frequency of the rotor current due to the BACKWARD rotating field is:',
        options: ['2.5 Hz', '47.5 Hz', '97.5 Hz', '100 Hz'],
        ans: 2,
        examTag: 'DESCO / DPDC AE',
        tag: 'DESCO / DPDC AE',
        exp: 'Given Data: f = 50 Hz, s = 0.05\nFormula: f_b = (2 − s) f\nf_b = (2 − 0.05) × 50 = 1.95 × 50 = ==97.5 Hz==.'
      },
      {
        q: 'Which type of single-phase induction motor is most commonly used in domestic ceiling fans?',
        options: ['Split-phase resistance-start motor', 'Permanent-split capacitor (PSC / Capacitor-run) motor', 'Shaded-pole motor', 'Universal motor'],
        ans: 1,
        examTag: 'BCS Technical EEE & BREB AE',
        tag: 'BCS Technical EEE & BREB AE',
        exp: 'Ceiling fans require silent operation, good PF, low starting torque, and NO centrifugal switch.\nTherefore, ==Permanent-Split Capacitor (PSC / Capacitor-Run)== motor is universally used!'
      },
      {
        q: 'In a split-phase or capacitor-start single-phase induction motor, the centrifugal switch disconnects the starting winding at about:',
        options: ['20–30% of synchronous speed', '50% of synchronous speed', '75–80% of synchronous speed', '100% of synchronous speed'],
        ans: 2,
        examTag: 'BPDB / APSCL AE',
        tag: 'BPDB / APSCL AE',
        exp: 'Centrifugal Switch Operation:\nIt automatically opens and disconnects the auxiliary/starting winding once the rotor accelerates to ==75–80% of synchronous speed==.'
      },
      {
        q: 'In a Shaded-Pole single-phase induction motor, the direction of rotor rotation is always:',
        options: ['From shaded portion to unshaded portion of the pole', 'From unshaded portion to shaded portion of the pole', 'Reversible by reversing supply leads', 'Perpendicular to the stator field'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'By Lenz law, flux in the copper shading coil lags the main unshaded flux.\nHence the magnetic axis sweeps from ==unshaded to shaded portion== of the pole.'
      },
      {
        q: 'Which single-phase induction motor provides the HIGHEST starting torque among the following?',
        options: ['Shaded-pole motor', 'Permanent-split capacitor motor', 'Split-phase resistance-start motor', 'Capacitor-start motor'],
        ans: 3,
        examTag: 'BUET / DESCO / DPDC AE',
        tag: 'BUET / DESCO / DPDC AE',
        exp: 'Formula: T_st ∝ I_m I_a sin α\nIn a ==Capacitor-Start motor==, α ≈ 90° (sin 90° = 1), giving 3–4.5× full-load starting torque!'
      },
      {
        q: 'A single-phase motor used in electric mixers, food grinders, and vacuum cleaners running at 10,000+ RPM is a:',
        options: ['Shaded-pole motor', 'Universal (AC/DC Series) motor', 'Hysteresis motor', 'Reluctance motor'],
        ans: 1,
        examTag: 'BCS Technical EEE',
        tag: 'BCS Technical EEE',
        exp: 'Induction motors at 50 Hz are capped at 3000 RPM (2-pole).\nOnly a ==Universal (AC/DC Series) motor== can reach 3,000–20,000 RPM on 50 Hz AC!'
      },
      {
        q: 'Why does a universal motor run at a LOWER speed on 220 V AC than on 220 V DC for the same RMS current?',
        options: ['AC frequency locks the speed to 1500 RPM', 'Inductive reactance voltage drop (I X) reduces the available back EMF on AC', 'Armature resistance becomes zero on AC', 'Brush friction doubles on AC'],
        ans: 1,
        examTag: 'BUET AE & BPDB AE',
        tag: 'BUET AE & BPDB AE',
        exp: 'DC: E_dc = V − I R.\nAC: E_ac = √(V^2 − (I X)^2) − I R < E_dc.\nSince N ∝ E, the ==inductive reactance drop I X lowers speed on AC==.'
      },
      {
        q: 'Why is the rotor of a 2-phase AC Servo Motor deliberately designed with very HIGH resistance (R_2 ≫ X_2)?',
        options: ['To maximize efficiency at full load', 'To obtain a linear negative-slope T–N curve and prevent single-phasing', 'To double its synchronous speed', 'To enable regenerative braking into DC bus'],
        ans: 1,
        examTag: 'BCS Technical EEE & BUET AE',
        tag: 'BCS Technical EEE & BUET AE',
        exp: 'AC Servo Motor Design Rule:\nHigh rotor resistance (R_2 ≫ X_2) shifts peak torque into negative slip, yielding a ==linear negative-slope T–N curve== (stable damping) and eliminating ==single-phasing== when control voltage drops to zero.'
      },
      {
        q: 'A 4-phase hybrid stepper motor has 50 rotor teeth. What is its full-step angle θ_s?',
        options: ['0.9°', '1.8°', '3.6°', '7.5°'],
        ans: 1,
        examTag: 'PGCB / NWPGCL / BUET AE',
        tag: 'PGCB / NWPGCL / BUET AE',
        exp: 'Given Data: m = 4 phases, N_r = 50 rotor teeth\nFormula: θ_s = [[360°|m N_r]]\nθ_s = [[360°|4 × 50]] = [[360°|200]] = ==1.8°==.'
      },
      {
        q: 'A variable-reluctance (VR) stepper motor has 8 stator poles and 6 rotor teeth. What is its step angle?',
        options: ['7.5°', '10°', '15°', '30°'],
        ans: 2,
        examTag: 'BCS Technical EEE & DESCO AE',
        tag: 'BCS Technical EEE & DESCO AE',
        exp: 'Given Data: N_s = 8, N_r = 6\nFormula: θ_s = [[|N_s − N_r||N_s N_r]] × 360°\nθ_s = [[2|48]] × 360° = ==15°==.'
      },
      {
        q: 'A stepper motor with a step angle of 1.8° is driven by a pulse train of frequency f = 600 pulses/second. What is its shaft speed in RPM?',
        options: ['120 RPM', '180 RPM', '300 RPM', '600 RPM'],
        ans: 1,
        examTag: 'BUET / PGCB / BPDB AE',
        tag: 'BUET / PGCB / BPDB AE',
        exp: 'Given Data: θ_s = 1.8°, f = 600 pulses/s\nFormula: N = [[f θ_s|6]] RPM\nN = [[600 × 1.8|6]] = ==180 RPM==. (Check: 200 steps/rev ⇒ 600/200 = 3 rev/s = 180 RPM ✓)'
      },
      {
        q: 'How many input pulses are required to rotate a 1.8° stepper motor through an exact angle of 180°?',
        options: ['50 pulses', '100 pulses', '180 pulses', '200 pulses'],
        ans: 1,
        examTag: 'DPDC / BREB AE',
        tag: 'DPDC / BREB AE',
        exp: 'Formula: Pulses = [[Target Angle|θ_s]]\nPulses = [[180°|1.8°]] = ==100 pulses==.'
      },
      {
        q: 'In a Brushless DC (BLDC) motor, mechanical commutation is replaced by:',
        options: ['Slip rings and carbon brushes', 'Hall-effect rotor position sensors and an electronic inverter (MOSFET/IGBT)', 'A centrifugal switch and starting capacitor', 'A shading copper ring on the stator'],
        ans: 1,
        examTag: 'BCS Technical EEE & PGCB AE',
        tag: 'BCS Technical EEE & PGCB AE',
        exp: 'BLDC Commutation:\nUses ==Hall-effect sensors + 3-phase electronic inverter== to switch stator phases electronically (eliminating brushes, sparks, and wear; trapezoidal Back EMF).'
      },
      {
        q: 'What is the key difference between the Back EMF waveforms of a BLDC motor and a PMSM (Permanent Magnet Synchronous Motor)?',
        options: ['BLDC has sinusoidal Back EMF; PMSM has square-wave Back EMF', 'BLDC has trapezoidal Back EMF; PMSM has sinusoidal Back EMF', 'Both have DC constant Back EMF', 'PMSM has zero Back EMF'],
        ans: 1,
        examTag: 'BUET AE & NWPGCL AE',
        tag: 'BUET AE & NWPGCL AE',
        exp: 'PM Motor Distinction:\n• BLDC → ==Trapezoidal Back EMF== (6-step commutation)\n• PMSM → ==Sinusoidal Back EMF== (Field-Oriented Control / FOC).'
      },
      {
        q: 'Which special motor has a doubly salient laminated steel structure with NO windings and NO permanent magnets on its rotor?',
        options: ['BLDC Motor', 'Switched Reluctance Motor (SRM)', 'Universal Motor', 'Permanent Magnet Stepper Motor'],
        ans: 1,
        examTag: 'BCS Technical EEE & APSCL AE',
        tag: 'BCS Technical EEE & APSCL AE',
        exp: 'Switched Reluctance Motor (SRM):\nDoubly salient poles with concentrated coils on the stator ONLY; the rotor is pure laminated silicon steel (==no windings, no permanent magnets==).'
      },
      {
        q: 'A 3-phase Linear Induction Motor (LIM) has a pole pitch τ_p = 0.20 m and operates on a 50 Hz supply. What is its synchronous linear velocity v_s?',
        options: ['10 m/s', '20 m/s', '40 m/s', '100 m/s'],
        ans: 1,
        examTag: 'BUET / PGCB / BCS Technical EEE',
        tag: 'BUET / PGCB / BCS Technical EEE',
        exp: 'Given Data: τ_p = 0.20 m, f = 50 Hz\nFormula: v_s = 2 τ_p f\nv_s = 2 × 0.20 × 50 = ==20 m/s== (72 km/h).'
      },
      {
        q: 'Which single-phase synchronous motor has a smooth hardened-steel rotor without teeth or windings, making it ultra-quiet for electric clocks and audio turntables?',
        options: ['Reluctance motor', 'Hysteresis motor', 'Shaded-pole motor', 'Repulsion motor'],
        ans: 1,
        examTag: 'BPDB / DESCO / BREB AE',
        tag: 'BPDB / DESCO / BREB AE',
        exp: 'Hysteresis Motor:\nUses a smooth cylindrical chrome/cobalt steel rotor (no slots, teeth, or windings) ⇒ ==virtually noiseless, constant-speed synchronous operation==.'
      },
      {
        q: 'In a capacitor-start 1-phase induction motor, if Z_m = 3 + j 4 Ω and Z_a = 4 + j 3 Ω, what capacitive reactance X_c in series with the auxiliary winding gives an exact 90° phase shift between I_m and I_a?',
        options: ['3.0 Ω', '4.5 Ω', '6.0 Ω', '7.5 Ω'],
        ans: 2,
        examTag: 'BUET AE & BCS Technical EEE',
        tag: 'BUET AE & BCS Technical EEE',
        exp: 'Given Data: R_m = 3 Ω, X_m = 4 Ω, R_a = 4 Ω, X_a = 3 Ω\nFormula (Exact 90° Shift): X_c = X_a + [[R_a R_m|X_m]]\nX_c = 3 + [[4 × 3|4]] = 3 + 3 = ==6.0 Ω==.'
      }
    ],
    written: [
      {
        q: 'State and explain the Double Revolving Field Theory for a single-phase induction motor. Prove mathematically why its starting torque is zero at standstill, derive the forward and backward slip expressions (s and 2 − s), and explain how a Capacitor-Start motor achieves high starting torque.',
        marks: 10,
        framework: '1. Mathematical decomposition of pulsating field into two Φ_m/2 counter-rotating fields → 2. Forward slip s & backward slip 2 − s → 3. Standstill condition s = 1 ⇒ T_f = T_b ⇒ T_net = 0 → 4. Running condition T_f ≫ T_b → 5. Capacitor-start α = 90° action & centrifugal switch.',
        modelAnswer: 'Step 1 (Double Revolving Field Decomposition):\nA single-phase stator winding produces a pulsating flux along its axis:\nΦ(t) = Φ_m cos(ωt) = [[Φ_m|2]] e^(jωt) + [[Φ_m|2]] e^(−jωt)\nThis is physically equivalent to two constant-amplitude fields, each of magnitude ==[[Φ_m|2]]==, rotating in opposite directions at synchronous speed +N_s (Forward) and −N_s (Backward).\n\nStep 2 (Forward Slip s & Backward Slip 2 − s):\nIf the rotor rotates in the forward direction at speed N:\nForward slip: s_f = s = ==[[N_s − N|N_s]]==\nBackward slip: s_b = [[N_s − (−N)|N_s]] = [[N_s + N|N_s]] = [[2 N_s − (N_s − N)|N_s]] = ==2 − s==\n\nStep 3 (Proof of Zero Starting Torque at Standstill):\nAt standstill, N = 0 ⇒ s = 1 and s_b = 2 − 1 = 1.\nSince both fields have equal amplitude [[Φ_m|2]] and identical slip (1), they induce equal and opposite rotor torques (T_f = T_b).\n∴ Net starting torque T_net = T_f − T_b = ==0== (NOT self-starting!).\nOnce started in either direction (e.g., s = 0.05), s_b = 1.95; forward rotor resistance [[R′_2 / 2|s]] becomes very large compared to backward [[R′_2 / 2|2 − s]], so T_f ≫ T_b and net torque accelerates the motor smoothly.\n\nStep 4 (Capacitor-Start High Starting Torque):\nAn auxiliary winding displaced 90° in space is fitted with a series electrolytic capacitor C_st sized so that auxiliary current I_a leads main current I_m by nearly ==α = 90°==. Since T_st ∝ I_m I_a sin α, sin 90° = 1 produces very high starting torque (3–4.5× full load). At 75–80% N_s, a centrifugal switch disconnects the auxiliary branch.'
      },
      {
        q: 'Compare Split-Phase, Capacitor-Start, Permanent-Split Capacitor (PSC), and Shaded-Pole single-phase induction motors in terms of construction, starting torque, centrifugal switch requirement, efficiency, and applications. Explain why a shaded-pole motor always rotates from unshaded to shaded pole.',
        marks: 8,
        framework: '1. Structured 4-motor technical comparison → 2. Lenz-law flux-lag proof for Unshaded → Shaded rotation in Shaded-Pole motor → 3. Reversal rule for split-phase/capacitor vs non-reversibility of shaded-pole.',
        modelAnswer: 'Step 1 (Comparative Analysis of Four 1-Phase IM Types):\n1. **Split-Phase (Resistance-Start):** High-R auxiliary winding creates α ≈ 25°–30° phase shift; moderate starting torque (1.5× FL); uses centrifugal switch; moderate efficiency; used in washing machines and small blowers.\n2. **Capacitor-Start:** Series electrolytic capacitor creates α ≈ 90°; very high starting torque (3–4.5× FL); uses centrifugal switch; used in refrigerators, compressors, and pumps.\n3. **Permanent-Split Capacitor (PSC):** Oil/film capacitor remains permanently in circuit; ==NO centrifugal switch==; low starting torque (0.5–0.8× FL) but high PF, silent, maintenance-free; used in ==ceiling fans and blowers==.\n4. **Shaded-Pole:** Salient pole with copper shading ring on one tip; NO switch; very low starting torque & very low efficiency (==5–35%==); lowest cost; used in small fans, hair dryers, and toys.\n\nStep 2 (Why Shaded-Pole Rotates from Unshaded → Shaded):\nWhen AC flux rises in the pole, Lenz law induces a current in the short-circuited copper shading ring that opposes the flux increase, causing the flux in the shaded part to lag in time behind the unshaded part. When main flux falls, the ring current opposes the decay, sustaining flux in the shaded part longer. Thus, the magnetic peak continuously sweeps from the ==unshaded portion toward the shaded portion==, dragging the squirrel-cage rotor in that exact direction (hence non-reversible without dual shading coils).'
      },
      {
        q: 'Explain the working principle, construction, and key engineering differences among: (a) Variable-Reluctance & Hybrid Stepper Motors, (b) Brushless DC (BLDC) Motor, and (c) 2-Phase AC Servo Motor. A 4-phase hybrid stepper motor has 50 rotor teeth and must rotate a robotic arm by 135° in exactly 0.25 seconds. Calculate its step angle, required number of pulses, and stepping frequency.',
        marks: 10,
        framework: '1. Stepper (VR vs Hybrid) digital positioning → 2. BLDC electronic commutation & trapezoidal EMF → 3. AC Servo high-R linear T–N curve → 4. Exact calculation of θ_s, pulses, and stepping rate f.',
        modelAnswer: 'Step 1 (Conceptual Engineering Distinction):\n(a) **Stepper Motors:** Convert discrete digital pulses into exact angular increments (open-loop positioning). VR steppers use toothed soft-iron rotors (no detent torque, 7.5°–15°); Hybrid steppers combine toothed rotors with an axial permanent magnet for fine ==1.8°== steps and high holding torque.\n(b) **BLDC Motor:** Permanent-magnet rotor with 3-phase stator windings; replaces mechanical brushes/commutator with ==Hall-effect sensors + 3-phase electronic inverter==. Features trapezoidal Back EMF, zero brush wear, and 85–95% efficiency (EVs, drones).\n(c) **AC Servo Motor:** Two-phase induction motor (Reference + Control winding) built with a low-inertia, ==very high-resistance rotor (R_2 ≫ X_2)== to guarantee a linear negative-slope torque-speed curve and eliminate single-phasing.\n\nStep 2 (Hybrid Stepper Numerical Solution):\nGiven Data: m = 4 phases,  N_r = 50 rotor teeth,  Target angle θ_req = 135°,  Time t = 0.25 s\n\nStep 2a (Step Angle θ_s):\nFormula: θ_s = [[360°|m N_r]]\nθ_s = [[360°|4 × 50]] = [[360°|200]] = ==1.8°==\n\nStep 2b (Required Number of Pulses):\nN_pulses = [[θ_req|θ_s]] = [[135°|1.8°]] = ==75 pulses==\n\nStep 2c (Required Stepping Frequency f):\nFormula: f = [[N_pulses|t]]\nf = [[75|0.25]] = ==300 pulses/s (300 Hz)==\n(Corresponding shaft speed: N = [[f θ_s|6]] = [[300 × 1.8|6]] = ==90 RPM==)\n\nAnswer: θ_s = ==1.8°==, Pulses = ==75==, Stepping frequency f = ==300 pulses/s==.'
      },
      {
        q: 'BCS Technical EEE Paper II Master Synthesis Problem: A 230 V, 50 Hz, 4-pole single-phase capacitor-start induction motor runs at 1425 RPM and has main winding Z_m = 3 + j 4 Ω and auxiliary winding Z_a = 4 + j 3 Ω. Simultaneously, a 3-phase Linear Induction Motor (LIM) in the same automated plant has a pole pitch of 0.30 m on 50 Hz supply running at 10% slip. Calculate: (a) forward & backward slip and rotor frequencies of the 1-phase motor, (b) exact starting capacitance C_st for 90° phase shift, and (c) synchronous & actual linear velocities of the LIM.',
        marks: 10,
        framework: '1. 1-Phase IM N_s, s, 2 − s, f_f, f_b → 2. Exact 90° condition X_c = X_a + (R_a R_m)/X_m → C_st → 3. LIM v_s = 2 τ_p f and v = (1 − s) v_s.',
        modelAnswer: 'Part (a) — 1-Phase IM Double Revolving Field Quantities:\nGiven Data: P = 4,  f = 50 Hz,  N = 1425 RPM\nN_s = [[120 f|P]] = [[120 × 50|4]] = 1500 RPM\nForward slip: s = [[1500 − 1425|1500]] = ==0.05 (5%)==\nBackward slip: s_b = 2 − s = 2 − 0.05 = ==1.95==\nForward rotor frequency: f_f = s f = 0.05 × 50 = ==2.5 Hz==\nBackward rotor frequency: f_b = (2 − s) f = 1.95 × 50 = ==97.5 Hz==\n\nPart (b) — Starting Capacitance C_st for Exact 90° Phase Shift:\nGiven Data: R_m = 3 Ω, X_m = 4 Ω;  R_a = 4 Ω, X_a = 3 Ω;  f = 50 Hz\nFormula: X_c = X_a + [[R_a R_m|X_m]]\nX_c = 3 + [[4 × 3|4]] = 3 + 3 = 6.0 Ω\nC_st = [[1|2π f X_c]] = [[1|2π × 50 × 6.0]] = [[1|1884.96]] = 5.305 × 10^-4 F = ==530.52 μF==\n\nPart (c) — Linear Induction Motor (LIM) Velocities:\nGiven Data: τ_p = 0.30 m,  f = 50 Hz,  s_LIM = 0.10\nSynchronous linear velocity: v_s = 2 τ_p f = 2 × 0.30 × 50 = ==30.0 m/s (108 km/h)==\nActual linear velocity: v = (1 − s_LIM) v_s = 0.90 × 30.0 = ==27.0 m/s (97.2 km/h)==\n\nAnswer: (a) s = ==0.05==, s_b = ==1.95==, f_f = ==2.5 Hz==, f_b = ==97.5 Hz==; (b) C_st = ==530.52 μF==; (c) v_s = ==30 m/s==, v = ==27 m/s==.'
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
