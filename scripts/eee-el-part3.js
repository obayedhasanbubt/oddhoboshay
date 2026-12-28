// 🔌 Electronics & Power Electronics — Part 3: Chapters 8 to 10 (Book 4 of 6)
// BCS Technical EEE 200 Written + BUET / BTCL / Bangladesh Bank AE / PGCB / BPDB AE
// Reference: M.H. Rashid (Power Electronics), P.S. Bimbhra (Power Electronics), Ned Mohan, Daniel W. Hart & 10-Year BD Exam Vault

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Power Semiconductor Devices — Diode, SCR, TRIAC, GTO, MOSFET, IGBT
  // =========================================================================
  {
    id: 'eee-el-ch8-power-devices-scr',
    title: 'Chapter 8: Power Semiconductor Devices — Power Diode, SCR/Thyristor, TRIAC, GTO, Power MOSFET, IGBT, Snubber & Commutation',
    textbook: 'M.H. Rashid (Ch. 2, 7 & 8: Power Diodes, Thyristors & Power Switches) • P.S. Bimbhra (Ch. 2–5) • Ned Mohan (Ch. 2) • BCS Technical EEE & BUET/BPDB/PGCB/BTCL AE Vault',
    basicsBn: 'পাওয়ার ইলেকট্রনিক্সের মূল ভিত্তি হলো পাওয়ার সেমিকন্ডাক্টর সুইচসমূহ, যেগুলো অ্যাম্পলিফায়ার হিসেবে নয় বরং দ্রুত অন/অফ সুইচ হিসেবে কাজ করে কনভার্শন দক্ষতা ৯০%–৯৯% পর্যন্ত নিশ্চিত করে। BCS Technical EEE Written, BUET, BTCL, BPDB ও PGCB AE পরীক্ষায় Power Diode-এর Reverse Recovery (`t_rr, Q_rr`), SCR/Thyristor-এর Two-Transistor Model, Latching Current (`I_L`) বনাম Holding Current (`I_H`), `dv/dt` ও `di/dt` প্রোটেকশন (RC Snubber ও Series Inductor), TRIAC/GTO, Power MOSFET বনাম IGBT-এর তুলনা, Class A–F Forced Commutation এবং Series/Parallel SCR String Efficiency ও Derating Factor (`DF = 1 − η_s`) থেকে প্রতি বছরই সরাসরি প্রশ্ন ও গাণিতিক সমস্যা আসে।',
    sections: [
      {
        heading: 'Power Diodes: Structure, Types & Reverse Recovery Characteristics',
        body: 'সাধারণ সিগন্যাল ডায়োডের তুলনায় পাওয়ার ডায়োডে একটি হালকা ডোপড `n⁻` ড্রিফট লেয়ার (Drift Layer) থাকে যা উচ্চ রিভার্স ব্রেকডাউন ভোল্টেজ (কয়েক শত ভোল্ট থেকে কয়েক kV) সহ্য করতে পারে। সুইচিং গতির ভিত্তিতে পাওয়ার ডায়োড প্রধানত ৩ প্রকার: **Line-Frequency (General Purpose)**, **Fast-Recovery** এবং **Schottky Diode**।',
        bullets: [
          '**Line-Frequency / General Purpose Diode:** নিম্ন ফ্রিকোয়েন্সির (৫০/৬০ Hz) রেকটিফায়ারে ব্যবহৃত হয়। অন-স্টেট ভোল্টেজ ড্রপ কম (~`0.8–1.2 V`) ও কারেন্ট রেটিং সর্বোচ্চ (হাজার অ্যাম্পিয়ার), কিন্তু রিভার্স রিকভারি সময় `t_rr` বেশি (`~25 μs`)।',
          '**Fast-Recovery Diode:** হাই-ফ্রিকোয়েন্সি ইনভার্টার, চপার ও ফ্রিহুইলিং পাথে ব্যবহৃত হয়। ড্রিফট রিজিয়নে গোল্ড/প্ল্যাটিনাম ডোপিং করে মাইনোরিটি ক্যারিয়ার লাইফটাইম কমানো হয়, ফলে `t_rr < 5 μs` (কিছু ক্ষেত্রে `50–200 ns`) হয়।',
          '**Schottky Diode (Unipolar — Majority Carrier):** এটি `p-n` জাংশন নয়, বরং Metal–Semiconductor জাংশন। কোনো মাইনোরিটি ক্যারিয়ার স্টোরেজ না থাকায় `t_rr ≈ 0` (ন্যানোসেকেন্ড রেঞ্জের সুইচিং!) এবং ফরোয়ার্ড ভোল্টেজ ড্রপ খুব কম (`0.25–0.45 V`)। তবে রিভার্স ব্রেকডাউন ভোল্টেজ সাধারণত `≤ 100–200 V` (SiC Schottky ডায়োডে `1200 V+` সম্ভব!)।',
          '**রিভার্স রিকভারি প্যারামিটার (`t_rr, t_a, t_b, I_RM, Q_rr`):** ফরোয়ার্ড কারেন্ট শূন্য অতিক্রম করার পরও স্টোরড চার্জ নিঃশেষ হতে `t_rr = t_a + t_b` সময় লাগে। সফটনেস ফ্যাক্টর (Snappiness Factor) `S = [[t_b|t_a]]`; `S ≈ 1` হলে সফট-রিকভারি (কম EMI/ভোল্টেজ স্পাইক) এবং `S ≪ 1` হলে স্ন্যাপি/অ্যাব্রাপ্ট রিকভারি।',
          '**পিক রিভার্স কারেন্ট ও স্টোরড চার্জ সূত্র:** রিভার্স কারেন্ট পরিবর্তনের হার `[[di|dt]]` হলে `I_RM = ([[di|dt]]) t_a`, `Q_rr ≈ [[1|2]] I_RM t_rr` এবং `I_RM ≈ √(2 Q_rr [[di|dt]])` (যখন `t_b ≪ t_a`)। এই `Q_rr` থেকেই সুইচিং লস ও স্নাবার ডিজাইন নির্ধারিত হয়।',
          '**SiC ও GaN ওয়াইড-ব্যান্ডগ্যাপ ডায়োড:** সিলিকন কার্বাইড (SiC) ডায়োডে উচ্চ ভোল্টেজ, অতি কম `Q_rr` এবং উচ্চ তাপমাত্রা (`>175 °C`) সহনশীলতা থাকায় আধুনিক EV চার্জার ও সোলার ইনভার্টারে ব্যাপক ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'SCR / Thyristor: 4-Layer p-n-p-n Physics, Two-Transistor Model & V-I Characteristic',
        body: 'Silicon Controlled Rectifier (**SCR**) হলো একটি **4-layer (`p-n-p-n`), 3-junction (`J_1, J_2, J_3`), 3-terminal** (Anode `A`, Cathode `K`, Gate `G`) সেমি-কন্ট্রোলড ইউনিডাইরেকশনাল পাওয়ার সুইচ। গেট পালস দিয়ে একে Turn-ON করা যায়, কিন্তু DC সার্কিটে গেট দিয়ে Turn-OFF করা যায় না!',
        diagram: 'fig-pe-scr-vi',
        diagramCaption: 'SCR / Thyristor Two-Transistor Regenerative Model & Complete V-I Characteristic (V_BO, I_L, I_H, I_G)',
        bullets: [
          '**তিনটি অপারেটিং মোড (3 Operating Modes):** (১) **Reverse Blocking (`V_AK < 0`):** `J_1` ও `J_3` রিভার্স বায়াসড, `J_2` ফরোয়ার্ড বায়াসড; কেবল ক্ষুদ্র লিকেজ কারেন্ট প্রবাহিত হয় (সর্বোচ্চ সহনশীল ভোল্টেজ `V_RRM`)। (২) **Forward Blocking (`V_AK > 0, I_G = 0`):** `J_1` ও `J_3` ফরোয়ার্ড বায়াসড, কিন্তু মধ্যবর্তী `J_2` রিভার্স বায়াসড থাকায় SCR অফ থাকে (ব্রেকওভার ভোল্টেজ `V_BO`)। (৩) **Forward Conduction (`ON`):** `J_1, J_2, J_3` সবগুলো ফরোয়ার্ড বায়াসড হয়ে উচ্চ কারেন্ট প্রবাহিত করে (`V_T ≈ 1.0–1.8 V`)।',
          '**টু-ট্রানজিস্টর রিজেনারেটিভ মডেল (Two-Transistor Analogy — BUET Favorite!):** `p-n-p-n` কাঠামোটিকে একটি `p-n-p` (`Q_1`, গেইন `α_1`) ও একটি `n-p-n` (`Q_2`, গেইন `α_2`) ট্রানজিস্টরের পজিটিভ-ফিডব্যাক লুপ হিসেবে মডেল করা হয়। এর অ্যানোড কারেন্ট হলো `I_A = [[α_2 I_G + I_CBO1 + I_CBO2|1 − (α_1 + α_2)]]`।',
          '**ল্যাচিং ও রিজেনারেশন শর্ত:** কারেন্ট বৃদ্ধির সাথে সাথে `α_1` ও `α_2` বৃদ্ধি পায়। যে মুহূর্তে `α_1 + α_2 → 1` হয়, হর শূন্যের কাছাকাছি চলে আসে এবং অ্যানোড কারেন্ট অসীমের দিকে ধাবিত হয়ে (বাস্তবে লোড দ্বারা সীমিত) SCR নিজে থেকেই **ON (Latched)** হয়ে যায়—এরপর গেট সিগন্যাল সরিয়ে নিলেও SCR অন থাকে!',
          '**Latching Current (`I_L`) বনাম Holding Current (`I_H`):** `I_L` হলো **Turn-ON** প্রক্রিয়ায় গেট পালস সরিয়ে নেওয়ার পরেও SCR-কে ON অবস্থায় ধরে রাখার জন্য প্রয়োজনীয় ন্যূনতম অ্যানোড কারেন্ট। `I_H` হলো ইতোমধ্যে ON থাকা SCR-কে **Turn-OFF** হওয়ার হাত থেকে বাঁচাতে প্রয়োজনীয় ন্যূনতম অ্যানোড কারেন্ট। **সর্বদা `I_L > I_H` (সাধারণত `I_L ≈ 2 I_H` থেকে `3 I_H`)**!',
          '**টার্ন-অন সময় (`t_on = t_d + t_r + t_p`):** গেট পালস প্রয়োগ থেকে পূর্ণ কন্ডাকশন পর্যন্ত মোট সময় `t_on` = Delay time (`t_d`) + Rise time (`t_r`) + Spread time (`t_p`)। সাধারণত `t_on ≈ 1–4 μs`।',
          '**টার্ন-অফ সময় (`t_q = t_rr + t_gr`):** SCR-কে বন্ধ করতে অ্যানোড কারেন্ট শূন্যের নিচে নামানোর পর রিভার্স রিকভারি সময় `t_rr` এবং `J_2` জাংশনের গেট রিকভারি সময় `t_gr` পার করতে হয় (কনভার্টার-গ্রেড SCR-এ `50–150 μs`, ইনভার্টার-গ্রেড SCR-এ `5–30 μs`)। নির্ভরযোগ্য বন্ধের জন্য সার্কিট টার্ন-অফ সময় `t_c > t_q` হতেই হবে।'
        ]
      },
      {
        heading: 'SCR Triggering Methods, dv/dt & di/dt Protection and RC Snubber Design',
        body: 'নিয়ন্ত্রিত ও নিরাপদ অপারেশনের জন্য SCR-এ সঠিক গেট ট্রিগারিং এবং অতিরিক্ত `dv/dt` (ফলস টার্ন-অন) ও `di/dt` (লোকাল হট-স্পট বার্নআউট) থেকে সুরক্ষা দেওয়া অপরিহার্য।',
        bullets: [
          '**SCR ট্রিগারিংয়ের ৫টি পদ্ধতি:** (১) **Gate Triggering** (সর্বাধিক ব্যবহৃত ও নিরাপদ — সঠিক `α` নিয়ন্ত্রণ সম্ভব), (২) **Forward Voltage Triggering** (`V_AK ≥ V_BO` — অবাঞ্ছিত ও ঝুঁকিপূর্ণ), (৩) **Thermal Triggering** (তাপমাত্রা বৃদ্ধিতে লিকেজ কারেন্ট বেড়ে অন হয়), (৪) **Light Triggering (LASCR)** (ফোটন/LED পালসে অন — HVDC-তে চমৎকার ইলেকট্রিক্যাল আইসোলেশন দেয়), (৫) **`dv/dt` Triggering** (ডিপ্লেশন ক্যাপাসিট্যান্স `C_j2`-এর চার্জিং কারেন্ট `i_c = C_j2 [[dv|dt]]` দ্বারা ফলস অন)।',
          '**`dv/dt` প্রোটেকশন (RC Snubber Circuit):** মধ্যবর্তী `J_2` জাংশনে প্যারাসিটিক ক্যাপাসিট্যান্স `C_j2` থাকায় হঠাৎ উচ্চ ভোল্টেজ (`dv/dt`) এলে গেট পালস ছাড়াই SCR অন হতে পারে। এর সমাধানে SCR-এর **সমান্তরালে (Parallel)** একটি সিরিজ `R_s − C_s` স্নাবার নেটওয়ার্ক যুক্ত করা হয়।',
          '**স্নাবার রেজিস্টর `R_s`-এর ভূমিকা:** স্নাবার কেবল `C_s` দিয়ে তৈরি করলে SCR অন হওয়ার মুহূর্তে `C_s` সরাসরি SCR-এর মধ্য দিয়ে ডিসচার্জ হয়ে বিপজ্জনক উচ্চ স্পাইক কারেন্ট তৈরি করবে। তাই `C_s`-এর সাথে সিরিজে `R_s` যুক্ত করা হয় যাতে ডিসচার্জ কারেন্ট সীমিত থাকে (`I_TD = [[V_s|R_s]]`) এবং `L_s − C_s` সার্কিটে ওভার-ড্যাম্পিং/ক্রিটিক্যাল ড্যাম্পিং (`ζ ≈ 0.5–1.0`) পাওয়া যায়।',
          '**`di/dt` প্রোটেকশন (Series Inductor):** টার্ন-অনের শুরুতে কারেন্ট প্রথমে গেট-সংলগ্ন ক্ষুদ্র এলাকায় সীমাবদ্ধ থাকে। কারেন্ট বৃদ্ধির হার (`di/dt`) সীমার চেয়ে বেশি হলে সেখানে **Local Hot-Spot** সৃষ্টি হয়ে ডিভাইস পুড়ে যেতে পারে। এর সমাধানে SCR-এর **সিরিজে (Series)** একটি ছোট ইন্ডাক্টর `L` (`di/dt ≤ [[V_s|L]]`) বসানো হয়।',
          '**ইন্ডাক্টিভ লোডে গেট পালসের ন্যূনতম প্রস্থ (`t_w`):** ইন্ডাক্টিভ লোডে কারেন্ট ধীরে বাড়ে: `i(t) = [[V_s|R]](1 − e^−Rt/L)`। গেট পালস শেষ হওয়ার আগেই `i(t) ≥ I_L` হতে হবে, নতুবা SCR ল্যাচ করবে না! বিশুদ্ধ ইন্ডাক্টিভ লোডে `t_w ≥ [[L I_L|V_s]]`।',
          '**গেট ড্রাইভ রেটিং ও আইসোলেশন:** গেট পাওয়ার `P_G(av) = V_g I_g D = V_g I_g t_w f` (যেখানে `D = f t_w`)। পাওয়ার সার্কিট থেকে কন্ট্রোল সার্কিট আলাদা রাখতে **Pulse Transformer** বা **Opto-coupler** ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'DIAC, TRIAC (4-Quadrant Operation), GTO, RCT & LASCR',
        body: 'AC ভোল্টেজ কন্ট্রোল, ফ্যান রেগুলেটর, মোটর সফট-স্টার্টার এবং হাই-পাওয়ার ট্র্যাকশন সিস্টেমে SCR-এর বিশেষায়িত সংস্করণসমূহ যেমন DIAC, TRIAC ও GTO ব্যবহৃত হয়।',
        bullets: [
          '**DIAC (Diode for AC):** একটি ২-টার্মিনাল, ৩-লেয়ার (`p-n-p` বা `n-p-n`), গেট-বিহীন বাইডাইরেকশনাল ব্রেকওভার সুইচ। নির্দিষ্ট ব্রেকওভার ভোল্টেজ (`V_BO ≈ 28–36 V`) অতিক্রম করলে নেগেটিভ রেজিস্ট্যান্স রিজিয়নে অন হয়। প্রধানত **TRIAC ট্রিগারিং** সার্কিটে ব্যবহৃত হয়।',
          '**TRIAC (Triode for AC):** দুটি অ্যান্টি-প্যারালাল SCR-এর সমতুল্য একটি **৩-টার্মিনাল (`MT1, MT2, G`) বাইডাইরেকশনাল** থাইরিস্টর, যা AC-এর পজিটিভ ও নেগেটিভ উভয় অর্ধ-সাইকেলই নিয়ন্ত্রণ করতে পারে (৪-লেয়ার নয়, বরং ৫-লেয়ার কাঠামো)।',
          '**TRIAC-এর ৪টি ট্রিগারিং কোয়াড্র্যান্ট:** **Mode I+** (`MT2 +ve, G +ve` — সর্বোচ্চ সংবেদনশীলতা!), **Mode I−** (`MT2 +ve, G −ve`), **Mode III+** (`MT2 −ve, G +ve` — সর্বনিম্ন সংবেদনশীলতা, সাধারণত এড়িয়ে চলা হয়!), এবং **Mode III−** (`MT2 −ve, G −ve` — ভালো সংবেদনশীলতা)। `MT1`-কে সর্বদা রেফারেন্স ধরা হয়।',
          '**TRIAC-এর সীমাবদ্ধতা:** রিভার্স রিকভারি সময় ও `dv/dt` সহনশীলতা SCR-এর চেয়ে অনেক কম (`≤ 5–10 V/μs`), তাই মূলত ৫০/৬০ Hz লো-পাওয়ার AC কন্ট্রোল (ফ্যান রেগুলেটর, লাইট ডিমার, হিটার) কাজে সীমাবদ্ধ।',
          '**GTO (Gate Turn-Off Thyristor):** বিশেষভাবে ডিজাইনকৃত `p-n-p-n` থাইরিস্টর যা **পজিটিভ গেট পালসে Turn-ON** এবং **বড় নেগেটিভ গেট পালসে Turn-OFF** করা যায়! টার্ন-অফ গেইন খুব কম (`3–5`, অর্থাৎ `1000 A` বন্ধ করতে `200–330 A` নেগেটিভ গেট পালস লাগে!)। উচ্চ পাওয়ার (`6 kV, 6 kA`) ইনভার্টার ও ট্র্যাকশনে ব্যবহৃত হয়।',
          '**RCT ও LASCR:** **RCT (Reverse Conducting Thyristor)**-এ SCR ও একটি অ্যান্টি-প্যারালাল ডায়োড একই চিপে ইন্টিগ্রেটেড থাকে (হাই-ফ্রিকোয়েন্সি ইনভার্টারে উপযোগী)। **LASCR (Light-Activated SCR)** HVDC কনভার্টার স্টেশনে (`500 kV+`) ব্যবহৃত হয় যেখানে উচ্চ ভোল্টেজ আইসোলেশন অপরিহার্য।'
        ]
      },
      {
        heading: 'Modern Fully-Controlled Switches: Power MOSFET vs. Power BJT vs. IGBT',
        body: 'আধুনিক SMPS, চপার, VFD, EV ট্র্যাকশন ইনভার্টার ও সোলার ইনভার্টারে SCR-এর পরিবর্তে ভোল্টেজ-কন্ট্রোলড ফাস্ট সুইচ হিসেবে **Power MOSFET** এবং **IGBT** প্রাধান্য বিস্তার করছে।',
        bullets: [
          '**Power BJT:** কারেন্ট-কন্ট্রোলড বাইপোলার সুইচ (`h_FE ≈ 10–25` উচ্চ ভোল্টেজে!), বেস ড্রাইভ সার্কিট জটিল ও লস বেশি। **নেগেটিভ টেম্পারেচার কো-ইফিশিয়েন্ট** থাকায় প্যারালাল করলে **Thermal Runaway / Current Hogging** ঘটে। এতে **Second Breakdown** ঝুঁকি আছে।',
          '**Power MOSFET (Unipolar, Majority Carrier):** ভোল্টেজ-কন্ট্রোলড (`V_GS` দ্বারা নিয়ন্ত্রিত, প্রায় শূন্য DC গেট কারেন্ট!), সুইচিং গতি সর্বোচ্চ (`100 kHz – MHz`), কোনো মাইনোরিটি ক্যারিয়ার স্টোরেজ না থাকায় `t_f` খুব কম। এটি **পজিটিভ টেম্পারেচার কো-ইফিশিয়েন্ট** বিশিষ্ট, ফলে ব্যালাস্ট রেজিস্টর ছাড়াই সহজে **প্যারালাল** করা যায়।',
          '**Power MOSFET-এর সীমাবদ্ধতা:** উচ্চ ব্রেকডাউন ভোল্টেজের জন্য ড্রিফট লেয়ার পুরু করতে হয়, ফলে অন-রেজিস্ট্যান্স `R_DS(on) ∝ V_BD^(2.4–2.6)` হারে দ্রুত বাড়ে! তাই উচ্চ ভোল্টেজ (`> 500 V`) ও উচ্চ কারেন্টে কন্ডাকশন লস (`I^2 R_DS(on)`) অনেক বেশি হয়ে যায়।',
          '**IGBT (Insulated Gate Bipolar Transistor):** **MOSFET-এর হাই-ইম্পিড্যান্স ভোল্টেজ-কন্ট্রোলড গেট** + **BJT-এর লো অন-স্টেট ভোল্টেজ ড্রপ** (মাইনোরিটি ক্যারিয়ার কন্ডাক্টিভিটি মডুলেশন!) — দুটির সেরা সমন্বয়! `600 V – 6.5 kV` ও মাঝারি ফ্রিকোয়েন্সি (`5–30 kHz`) রেঞ্জে EV, VFD, UPS ও রেলওয়ে ট্র্যাকশনে অদ্বিতীয়।',
          '**IGBT-এর কারেন্ট টেইল (Current Tail):** বন্ধ করার সময় ড্রিফট অঞ্চলে মাইনোরিটি ক্যারিয়ার আটকে থাকায় **Tail Current** তৈরি হয়, যা টার্ন-অফ লস বাড়ায় ও ফ্রিকোয়েন্সি সীমিত করে। এছাড়া অভ্যন্তরীণ `p-n-p-n` প্যারাসিটিক থাইরিস্টর থাকায় অতিরিক্ত কারেন্টে **Latch-up** ঘটতে পারে (আধুনিক IGBT-তে এটি প্রতিরোধী ডিজাইন করা হয়)।',
          '**SiC MOSFET ও GaN HEMT (নেক্সট-জেন সুইচ):** SiC MOSFET উচ্চ ভোল্টেজেও (`1200–1700 V`) কম `R_DS(on)` ও উচ্চ গতি দেয়; GaN HEMT (`≤ 650 V`) অতি-উচ্চ ফ্রিকোয়েন্সি (`MHz`) ফাস্ট চার্জার ও ডেটা-সেন্টার পাওয়ার সাপ্লাইয়ে ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'SCR Turn-Off Commutation (Natural vs. Forced Class A–F) & Series/Parallel Operation',
        body: 'DC সার্কিটে SCR বন্ধ করতে হলে অ্যানোড কারেন্ট `I_H`-এর নিচে নামিয়ে অন্তত `t_q` সময় ধরে রিভার্স ভোল্টেজ দিতে হয়—এই প্রক্রিয়াই **Commutation**। আবার একটি SCR-এর ভোল্টেজ বা কারেন্ট রেটিং অপর্যাপ্ত হলে একাধিক SCR সিরিজে বা প্যারালালে সংযুক্ত করা হয়।',
        bullets: [
          '**ন্যাচারাল (লাইন) কমিউটেশন (Class F):** AC সাপ্লাইয়ে প্রতি নেগেটিভ অর্ধ-সাইকেলে কারেন্ট নিজে থেকেই শূন্য হয়ে যায় এবং SCR বন্ধ হয়। কোনো অতিরিক্ত `L-C` কম্পোনেন্ট লাগে না; ফেজ-কন্ট্রোলড রেকটিফায়ার, AC ভোল্টেজ কন্ট্রোলার ও সাইক্লোকনভার্টারে ব্যবহৃত হয়।',
          '**ফোর্সড কমিউটেশন (Class A–E):** DC সার্কিটে অতিরিক্ত `L, C` ও সহায়ক SCR ব্যবহার করে কারেন্ট শূন্যে নামানো হয়: **Class A** (Self-commutation — আন্ডারড্যাম্পড সিরিজ/প্যারালাল RLC), **Class B** (Resonant-pulse / Morgan), **Class C** (Complementary — ২টি SCR একে অপরকে বন্ধ করে), **Class D** (Auxiliary/Impulse — মূলত DC চপারে ব্যবহৃত!), **Class E** (External pulse commutation)।',
          '**সিরিজ SCR সংযোগ ও স্ট্যাটিক ইকুয়ালাইজিং:** ভিন্ন ভিন্ন লিকেজ কারেন্টের কারণে সিরিজে থাকা SCR-গুলোতে ভোল্টেজ অসমভাবে ভাগ হয়। এটি সমান করতে প্রতিটি SCR-এর সমান্তরালে সমান মানের **Static Equalizing Resistor** বসানো হয়: `R = [[n V_DRM − V_string|(n − 1) ΔI_b]]`।',
          '**ডাইনামিক ইকুয়ালাইজিং (Series RC):** টার্ন-অন ও টার্ন-অফ ট্রানজিয়েন্টের সময় ভিন্ন ভিন্ন `Q_rr` ও জাংশন ক্যাপাসিট্যান্সের কারণে ভোল্টেজ বৈষম্য দেখা দেয়। প্রতিটি SCR-এর সমান্তরালে `R_1 − C_1` নেটওয়ার্ক বসিয়ে `C_1 ≥ [[(n − 1) ΔQ_max|n V_DRM − V_string]]` নিশ্চিত করা হয়।',
          '**স্ট্রিং এফিশিয়েন্সি ও ডিরেটিং ফ্যাক্টর (`η_s, DF` — Guaranteed MCQ!):** `n` সংখ্যক SCR সিরিজে থাকলে `η_s = [[V_string|n V_max]]` (সর্বদা `< 1`) এবং **Derating Factor `DF = 1 − η_s`**। প্যারালাল সংযোগে `η_s = [[I_total|n I_max]]`।',
          '**প্যারালাল SCR কারেন্ট শেয়ারিং:** ভিন্ন অন-স্টেট ভোল্টেজ ড্রপের (`V_T`) কারণে একটি SCR বেশি কারেন্ট টানতে পারে। এটি সমান করতে প্রতিটি SCR-এর সিরিজে ছোট **Current-Sharing Resistor** `R = [[V_T2 − V_T1|I_1 − I_2]]` অথবা AC সার্কিটে **Magnetically Coupled Reactor (Interphase Reactor)** ব্যবহার করা হয়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: Master Comparison of Power Semiconductor Switches (M.H. Rashid Standard)',
        headers: ['Device', 'Control Type', 'Carrier Type', 'Voltage / Current', 'Max Freq', 'Key Strength / Application'],
        rows: [
          ['Power Diode', 'Uncontrolled', 'Bipolar', '6 kV / 5 kA', '1 kHz (Line)', 'Simple AC-DC rectification'],
          ['Schottky Diode', 'Uncontrolled', 'Unipolar (Majority)', '200 V / 300 A (Si)', '1 MHz+', 'Low V_F (0.3 V), zero t_rr; SMPS'],
          ['SCR / Thyristor', 'Semi-controlled (ON only)', 'Bipolar (p-n-p-n)', '10 kV / 5 kA', '500 Hz – 1 kHz', 'Highest HV/high-current; HVDC, rectifiers'],
          ['TRIAC', 'Semi-controlled (Bi-dir)', 'Bipolar (5-layer)', '1.2 kV / 40 A', '50/60 Hz', 'Bidirectional AC; fan regulator, dimmer'],
          ['GTO', 'Fully controlled (Pulse)', 'Bipolar (p-n-p-n)', '6 kV / 6 kA', '1–2 kHz', 'High-power drives, traction (needs -I_G)'],
          ['Power BJT', 'Fully controlled (I_B)', 'Bipolar', '1.4 kV / 400 A', '10–25 kHz', 'Low V_CE(sat); negative temp coeff risk'],
          ['Power MOSFET', 'Fully controlled (V_GS)', 'Unipolar (Majority)', '1 kV / 100 A', '100 kHz – 1 MHz', 'Fastest Si switch, easy parallel; SMPS'],
          ['IGBT', 'Fully controlled (V_GE)', 'Hybrid (MOS+BJT)', '6.5 kV / 3.6 kA', '5–30 kHz', 'Best EV, VFD, solar inverter, UPS switch'],
          ['SiC MOSFET', 'Fully controlled (V_GS)', 'Unipolar (WBG)', '1.7 kV – 3.3 kV', '100–500 kHz', 'Low R_DS(on) at HV, high-temp EV chargers']
        ]
      },
      {
        title: 'Table 8.2: SCR Commutation Techniques Summary (Class A to Class F)',
        headers: ['Class', 'Commutation Name', 'Supply Type', 'Key Mechanism', 'Typical Application'],
        rows: [
          ['Class A', 'Self (Load) Commutation', 'DC', 'Underdamped RLC load forces current zero', 'Series resonant inverters, induction heating'],
          ['Class B', 'Resonant-Pulse Commutation', 'DC', 'Parallel LC circuit oscillates & reverses SCR current', 'Morgan DC chopper'],
          ['Class C', 'Complementary Commutation', 'DC', 'Turning ON auxiliary SCR turns OFF main SCR via C', 'McMurray-Bedford / parallel inverters'],
          ['Class D', 'Impulse (Auxiliary) Commutation', 'DC', 'Charged C applied directly via aux SCR for reverse bias', 'Jones chopper & variable-freq DC choppers'],
          ['Class E', 'External Pulse Commutation', 'DC', 'Separate auxiliary pulse transformer forces current zero', 'Special high-reliability DC circuits'],
          ['Class F', 'Line (Natural) Commutation', 'AC', 'AC supply polarity reverses naturally every half-cycle', 'Controlled rectifiers, AC controllers, cycloconverters'],
          ['Gate Turn-Off', 'Negative Gate Pulse (GTO)', 'DC / AC', 'Large negative gate current extracts minority carriers', 'High-power VSI & traction drives'],
          ['Snubber Assist', 'ZVS / ZCS Soft Switching', 'DC / AC', 'Resonant tank switches at zero V or zero I', 'Modern high-freq SMPS & induction cookers'],
          ['Natural Load', 'Load-Voltage Reversal', 'AC', 'Back-EMF / capacitor-compensated load exceeds V_s', 'Load-commutated synchronous motor drives (LCI)']
        ]
      },
      {
        title: 'Table 8.3: Critical SCR Datasheet Ratings & Protection Elements',
        headers: ['Parameter / Symbol', 'Meaning', 'Typical Limit / Relation', 'Failure If Exceeded', 'Protection Element'],
        rows: [
          ['V_DRM', 'Peak Repetitive Off-State Voltage', '≥ 1.5–2× V_m', 'Unwanted forward breakover', 'RC snubber / MOV / series SCR'],
          ['V_RRM', 'Peak Repetitive Reverse Voltage', '≥ 1.5–2× V_m', 'Avalanche breakdown in reverse', 'Surge arrestor / series SCR'],
          ['I_L', 'Latching Current (turn-ON)', 'I_L ≈ 2–3 × I_H', 'SCR fails to stay ON after gate pulse', 'Wider gate pulse or pulse train'],
          ['I_H', 'Holding Current (turn-OFF)', 'I_H < I_L (few mA–100 mA)', 'SCR turns OFF unexpectedly', 'Minimum load / bleeder resistor'],
          ['dv/dt (crit)', 'Max Rate of Voltage Rise', '20–1000 V/μs', 'False turn-on without gate pulse', 'Parallel R_s-C_s Snubber network'],
          ['di/dt (crit)', 'Max Rate of Current Rise', '20–500 A/μs', 'Local hot-spot near gate → burnout', 'Series Inductor (L) near anode'],
          ['I_TSM', 'Peak Non-Repetitive Surge Current', 'Half-cycle (10 ms at 50 Hz)', 'Junction melting on short circuit', 'Fast semiconductor HRC fuse'],
          ['I²t Rating', 'Fusing / Thermal Energy Integral', 'I²t_fuse < I²t_SCR', 'Thermal destruction during fault', 'Coordinated fast-acting fuse'],
          ['t_q', 'Device Turn-Off Time (t_rr + t_gr)', '5–150 μs (circuit t_c > t_q)', 'Commutation failure (re-fires)', 'Ensure circuit t_c ≥ 1.5 × t_q']
        ]
      }
    ],
    formulas: [
      { name: 'Power Diode Reverse Recovery', eq: 't_rr = t_a + t_b,   S = [[t_b|t_a]],   I_RM = ([[di|dt]]) t_a,   Q_rr = [[1|2]] I_RM t_rr' },
      { name: 'SCR Two-Transistor Model', eq: 'I_A = [[α_2 I_G + I_CBO1 + I_CBO2|1 − (α_1 + α_2)]],   Turn-ON when α_1 + α_2 → 1' },
      { name: 'Latching vs Holding Current', eq: 'I_L > I_H   (typically I_L ≈ 2 I_H to 3 I_H)' },
      { name: 'Min Gate Pulse Width (R-L Load)', eq: 'i(t) = [[V_s|R]](1 − e^(−Rt/L)) ≥ I_L   ⇒   t_w ≥ [[L I_L|V_s]]  (pure L)' },
      { name: 'RC Snubber Design (dv/dt & Damping)', eq: 'C_s = [[V_s|R_L (dv/dt)_max]],   R_s = 2 ζ √([[L_s|C_s]]),   P_s = [[1|2]] C_s V_s² f_s' },
      { name: 'di/dt Protection Series Inductor', eq: '([[di|dt]])_max = [[V_s|L]]   ⇒   L ≥ [[V_s|(di/dt)_max]]' },
      { name: 'Series SCR Static Equalizing R', eq: 'R = [[n V_DRM − V_string|(n − 1) ΔI_b]],   ΔI_b = I_b(max) − I_b(min)' },
      { name: 'Series SCR Dynamic Equalizing C', eq: 'C_1 ≥ [[(n − 1) ΔQ_max|n V_DRM − V_string]],   R_1 = 2 ζ √([[L|C_1]])' },
      { name: 'String Efficiency & Derating Factor', eq: 'η_s = [[V_string|n V_max]],   DF = 1 − η_s   (Parallel: η_s = [[I_total|n I_max]])' },
      { name: 'Parallel SCR Sharing Resistor', eq: 'R = [[V_T2 − V_T1|I_1 − I_2]]   (assuming V_T2 > V_T1 ⇒ I_1 > I_2)' }
    ],
    workedExamples: [
      {
        title: 'Minimum Gate Pulse Width for an SCR with R-L Load',
        diagram: 'fig-pe-scr-vi',
        diagramCaption: 'SCR Latching Condition: Anode current must reach I_L before gate pulse ends.',
        problem: 'একটি SCR-এর Latching Current I_L = 80 mA। এটি 100 V DC সাপ্লাইয়ের সাথে R = 10 Ω ও L = 0.2 H সিরিজ R-L লোডে সংযুক্ত। SCR-টিকে নির্ভরযোগ্যভাবে অন করতে ন্যূনতম গেট পালস প্রস্থ (t_w) কত হতে হবে?',
        steps: `Given Data:
V_s = 100 V,   R = 10 Ω,   L = 0.2 H,   I_L = 80 mA = 0.08 A

Formula:
i(t) = [[V_s|R]] (1 − e^(−Rt/L)) ≥ I_L

Step 1 (Steady-state current & time constant):
I_max = [[V_s|R]] = [[100|10]] = 10 A
τ = [[L|R]] = [[0.2|10]] = 0.02 s = 20 ms

Step 2 (Solve for exact minimum pulse width t_w):
0.08 = 10 (1 − e^(−t_w / 0.02))
1 − e^(−t_w / 0.02) = 0.008
e^(−t_w / 0.02) = 0.992
−[[t_w|0.02]] = ln(0.992) = −0.008032
t_w = 0.02 × 0.008032 = 1.606 × 10^−4 s = ==160.6 μs==

Step 3 (Quick approximation check — pure L formula):
t_w ≈ [[L I_L|V_s]] = [[0.2 × 0.08|100]] = ==160.0 μs==

Answer: ন্যূনতম গেট পালস প্রস্থ t_w = ==160.6 μs== (বাস্তবে নিরাপদ ডিজাইনের জন্য ≥ 200 μs নেওয়া হয়)।`,
        shortcut: 'যখন I_L ≪ V_s/R হয়, সরাসরি t_w ≈ L·I_L / V_s ব্যবহার করলেই ২ সেকেন্ডে ৯৯.৬% নিখুঁত উত্তর পাওয়া যায়!'
      },
      {
        title: 'RC Snubber Network Design (C_s, R_s & Power Dissipation)',
        problem: 'একটি SCR 300 V DC সাপ্লাই ও R_L = 15 Ω লোডে f_s = 2 kHz ফ্রিকোয়েন্সিতে সুইচ করে। সোর্স/লিড ইন্ডাক্ট্যান্স L_s = 0.5 μH এবং SCR-এর সর্বোচ্চ অনুমোদিত dv/dt = 200 V/μs। ড্যাম্পিং ফ্যাক্টর ζ = 0.65 হলে RC স্নাবারের C_s, R_s ও স্নাবার রেজিস্টরের পাওয়ার লস P_s নির্ণয় কর।',
        steps: `Given Data:
V_s = 300 V,   R_L = 15 Ω,   (dv/dt)_max = 200 V/μs = 200 × 10^6 V/s
L_s = 0.5 μH,   ζ = 0.65,   f_s = 2 kHz = 2000 Hz

Formula:
(1) C_s = [[V_s|R_L (dv/dt)_max]]    (conservative t = 0+ slope)
(2) R_s = 2 ζ √([[L_s|C_s]])
(3) P_s = [[1|2]] C_s V_s^2 f_s

Step 1 (Calculate Snubber Capacitance C_s):
C_s = [[300|15 × 200 × 10^6]] = [[300|3 × 10^9]] = 1 × 10^−7 F = ==0.1 μF==

Step 2 (Calculate Snubber Resistance R_s):
R_s = 2 × 0.65 × √([[0.5 × 10^−6|0.1 × 10^−6]])
= 1.3 × √(5) = 1.3 × 2.236 = ==2.91 Ω==

Step 3 (Verify Snubber Power Dissipation P_s):
P_s = [[1|2]] × (0.1 × 10^−6) × (300)^2 × 2000
= 0.5 × 10^−7 × 9 × 10^4 × 2 × 10^3 = ==9.0 W==

Answer: C_s = ==0.1 μF==, R_s = ==2.91 Ω== (প্র্যাকটিক্যালি 3 Ω, ≥ 15 W রেজিস্টর), P_s = ==9.0 W==।`,
        shortcut: 'R_s মান চেক করো: স্নাবার ডিসচার্জ কারেন্ট I_TD = V_s/R_s = 300/2.91 ≈ 103 A (অতিরিক্ত বড় R_s নিলে turn-on dv/dt বাড়বে!)।'
      },
      {
        title: 'Series SCR String: Static Equalizing R, Dynamic C & Derating Factor',
        problem: 'একটি 6000 V DC স্ট্রিংয়ে 4টি SCR সিরিজে সংযুক্ত। প্রতিটি SCR-এর V_DRM = 2000 V, সর্বোচ্চ লিকেজ কারেন্টের পার্থক্য ΔI_b = 4 mA এবং রিভার্স রিকভারি চার্জের পার্থক্য ΔQ_max = 40 μC। স্ট্রিং এফিশিয়েন্সি (η_s), ডিরেটিং ফ্যাক্টর (DF), স্ট্যাটিক রেজিস্ট্যান্স R ও ডাইনামিক ক্যাপাসিট্যান্স C_1 নির্ণয় কর।',
        steps: `Given Data:
V_string = 6000 V,   n = 4,   V_DRM = 2000 V
ΔI_b = 4 mA = 4 × 10^−3 A,   ΔQ_max = 40 μC = 40 × 10^−6 C

Step 1 (String Efficiency & Derating Factor):
η_s = [[V_string|n V_DRM]] = [[6000|4 × 2000]] = [[6000|8000]] = ==0.75 (75%)==
DF = 1 − η_s = 1 − 0.75 = ==0.25 (25%)==

Step 2 (Static Equalizing Resistor R):
R = [[n V_DRM − V_string|(n − 1) ΔI_b]]
= [[4 × 2000 − 6000|(4 − 1) × 0.004]]
= [[2000|0.012]] = 166666.7 Ω = ==166.7 kΩ==

Step 3 (Dynamic Equalizing Capacitor C_1):
C_1 = [[(n − 1) ΔQ_max|n V_DRM − V_string]]
= [[3 × 40 × 10^−6|2000]] = [[120 × 10^−6|2000]] = 6 × 10^−8 F = ==0.06 μF==

Answer: η_s = ==75%==, DF = ==25%==, R = ==166.7 kΩ==, C_1 = ==0.06 μF==।`,
        shortcut: 'মনে রাখো: R ও C_1-এর সূত্রের হর-লব প্রায় পরস্পর উল্টো! দুটিতে একই "ভোল্টেজ মার্জিন = n·V_DRM − V_string" ব্যবহৃত হয়।'
      },
      {
        title: 'Parallel SCR Current-Sharing Resistor Calculation',
        problem: 'দুটি প্যারালাল SCR মোট I_T = 450 A লোড কারেন্ট বহন করে। তাদের অন-স্টেট ভোল্টেজ ড্রপ যথাক্রমে V_T1 = 1.2 V এবং V_T2 = 1.5 V। যদি দুটি SCR-এর কারেন্টের পার্থক্য মোট কারেন্টের সর্বোচ্চ 10% (45 A) সীমাবদ্ধ রাখতে হয়, তবে প্রতিটি SCR-এর সিরিজে কত মানের শেয়ারিং রেজিস্টর R বসানো প্রয়োজন এবং মোট পাওয়ার লস কত?',
        steps: `Given Data:
I_T = I_1 + I_2 = 450 A,   V_T1 = 1.2 V,   V_T2 = 1.5 V
ΔI = I_1 − I_2 = 10% × 450 = 45 A

Step 1 (Find Individual Currents I_1 and I_2):
I_1 = [[I_T + ΔI|2]] = [[450 + 45|2]] = 247.5 A
I_2 = [[I_T − ΔI|2]] = [[450 − 45|2]] = 202.5 A

Step 2 (Apply Parallel KVL: V_T1 + I_1 R = V_T2 + I_2 R):
R = [[V_T2 − V_T1|I_1 − I_2]]
= [[1.5 − 1.2|45]] = [[0.3|45]] = 0.00667 Ω = ==6.67 mΩ==

Step 3 (Total Power Loss in Both Sharing Resistors):
P_loss = (I_1^2 + I_2^2) R
= (247.5^2 + 202.5^2) × 0.00667
= (61256.25 + 41006.25) × 0.00667
= 102262.5 × 0.00667 = ==681.8 W==

Answer: প্রতিটি সিরিজে R = ==6.67 mΩ== রেজিস্টর লাগবে এবং মোট অতিরিক্ত লস ==681.8 W== (এ কারণেই উচ্চ কারেন্টে রেজিস্টরের বদলে ম্যাগনেটিক্যালি কাপলড রিঅ্যাক্টর ব্যবহার করা হয়!)।`,
        shortcut: 'কম V_T থাকা SCR-টি বেশি কারেন্ট নেয়! তাই ভোল্টেজ পার্থক্য (ΔV_T) ÷ অনুমোদিত কারেন্ট পার্থক্য (ΔI) = সরাসরি R!'
      },
      {
        title: 'Power Diode Reverse Recovery Parameters (t_a, t_b, I_RM, Q_rr)',
        problem: 'একটি ফাস্ট-রিকভারি পাওয়ার ডায়োডের রিভার্স রিকভারি সময় t_rr = 4 μs এবং সফটনেস ফ্যাক্টর S = t_b/t_a = 0.5। ডায়োডটি বন্ধ হওয়ার সময় কারেন্ট পরিবর্তনের হার di/dt = 60 A/μs হলে t_a, t_b, পিক রিভার্স কারেন্ট I_RM এবং স্টোরড চার্জ Q_rr নির্ণয় কর।',
        steps: `Given Data:
t_rr = t_a + t_b = 4 μs,   S = [[t_b|t_a]] = 0.5,   [[di|dt]] = 60 A/μs

Step 1 (Solve for t_a and t_b):
t_b = 0.5 t_a
t_a + 0.5 t_a = 4 μs  ⇒  1.5 t_a = 4 μs
t_a = [[4|1.5]] = ==2.67 μs==
t_b = 0.5 × 2.667 = ==1.33 μs==

Step 2 (Calculate Peak Reverse Recovery Current I_RM):
I_RM = ([[di|dt]]) × t_a = 60 × 2.667 = ==160 A==

Step 3 (Calculate Reverse Recovery Stored Charge Q_rr):
Q_rr = [[1|2]] I_RM × t_rr
= [[1|2]] × 160 × (4 × 10^−6) = ==320 μC==

Answer: t_a = ==2.67 μs==, t_b = ==1.33 μs==, I_RM = ==160 A==, Q_rr = ==320 μC==।`,
        shortcut: 'দ্রুত সূত্র: t_a = t_rr / (1 + S), এরপর I_RM = (di/dt)·t_a এবং ত্রিভুজের ক্ষেত্রফল Q_rr = ½·I_RM·t_rr!'
      }
    ],
    setterTraps: [
      'Trap 1 (I_L vs I_H উল্টানো): পরীক্ষায় প্রায়ই জিজ্ঞেস করে কোনটি বড়? মনে রাখো: Turn-ON ল্যাচিং কারেন্ট I_L সর্বদা Turn-OFF হোল্ডিং কারেন্ট I_H-এর চেয়ে বড় (I_L > I_H, সাধারণত ২–৩ গুণ)!',
      'Trap 2 (dv/dt বনাম di/dt সংযোগ): dv/dt প্রোটেকশনের জন্য RC Snubber সর্বদা SCR-এর সমান্তরালে (Parallel) বসে, আর di/dt প্রোটেকশনের জন্য Inductor (L) সর্বদা SCR-এর সিরিজে (Series) বসে — উল্টো লিখলে ০!',
      'Trap 3 (SCR Turn-OFF ভুল ধারণা): DC সার্কিটে গেট পালস সরিয়ে নিলে বা নেগেটিভ গেট পালস দিলে সাধারণ SCR বন্ধ হয় না! কেবল GTO বন্ধ হয় নেগেটিভ গেট পালসে।',
      'Trap 4 (MOSFET বনাম IGBT প্যারালালিং): Power MOSFET-এর পজিটিভ টেম্পারেচার কো-ইফিশিয়েন্ট থাকায় সহজে প্যারালাল করা যায়; কিন্তু Power BJT-এর নেগেটিভ কো-ইফিশিয়েন্ট থাকায় কারেন্ট হগিং ও থার্মাল রানওয়ে হয়।',
      'Trap 5 (String Efficiency ও DF): Derating Factor (DF) = η_s নয়, বরং DF = 1 − η_s! η_s = 0.8 হলে DF = 0.2 বা 20%।',
      'Trap 6 (TRIAC সংবেদনশীলতা): TRIAC-এর চারটি মোডের মধ্যে I+ (MT2+ G+) সবচেয়ে সংবেদনশীল এবং III+ (MT2− G+) সবচেয়ে কম সংবেদনশীল (ব্যবহার করা উচিত নয়)।'
    ],
    uncommonFramework: 'Power Device-এর যেকোনো অপ্রচলিত প্রশ্ন (যেমন "কেন 1200 V EV ইনভার্টারে MOSFET-এর বদলে IGBT বা SiC ব্যবহৃত হয়?" বা "স্নাবার সার্কিটে R_s কেন লাগে?") পেলে ৩-স্তম্ভ ফর্মুলা অনুসরণ করো: (১) ক্যারিয়ার ফিজিক্স (Majority unipolar vs Minority bipolar conductivity modulation), (২) লস ট্রেড-অফ (Conduction Loss vs Switching Loss / Tail Current), (৩) প্রোটেকশন/সিস্টেম ইমপ্যাক্ট (dv/dt, di/dt, thermal coefficient ও paralleling) — পূর্ণ নম্বর নিশ্চিত!',
    mcqs: [
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'In an SCR, how many semiconductor layers and p-n junctions are present respectively?',
        options: ['3 layers, 2 junctions', '4 layers, 3 junctions', '4 layers, 2 junctions', '5 layers, 4 junctions'],
        ans: 1,
        exp: `Concept:
SCR (Silicon Controlled Rectifier) একটি p-n-p-n কাঠামোর ডিভাইস।
• মোট লেয়ার: 4টি (p, n, p, n)
• মোট p-n জাংশন: 3টি (J_1, J_2, J_3)
• টার্মিনাল: 3টি (Anode, Cathode, Gate)
Answer: ==4 layers, 3 junctions==।`
      },
      {
        examTag: 'PGCB AE 2022',
        tag: 'PGCB AE 2022',
        q: 'According to the two-transistor model of an SCR, regenerative turn-ON occurs when:',
        options: ['α_1 + α_2 = 0', 'α_1 · α_2 = 1', 'α_1 + α_2 → 1', 'α_1 − α_2 = 1'],
        ans: 2,
        exp: `Formula:
I_A = [[α_2 I_G + I_CBO1 + I_CBO2|1 − (α_1 + α_2)]]
Step 1: যখন α_1 + α_2 → 1 হয়, হর 1 − (α_1 + α_2) → 0 হয়ে যায়।
Step 2: ফলে অ্যানোড কারেন্ট তীব্রভাবে বেড়ে SCR স্বয়ংক্রিয়ভাবে ON (Latched) হয়ে যায়।
Answer: ==α_1 + α_2 → 1==।`
      },
      {
        examTag: 'BPDB AE 2023',
        tag: 'BPDB AE 2023',
        q: 'The relationship between latching current (I_L) and holding current (I_H) of an SCR is:',
        options: ['I_L < I_H', 'I_L = I_H', 'I_L > I_H (typically 2 to 3 times)', 'I_L = 0.5 I_H'],
        ans: 2,
        exp: `Concept:
• I_L (Latching Current): Turn-ON প্রক্রিয়ার সাথে সম্পর্কিত।
• I_H (Holding Current): Turn-OFF প্রক্রিয়ার সাথে সম্পর্কিত।
সর্বদা I_L > I_H হয় (সাধারণত I_L ≈ 2 I_H থেকে 3 I_H)।
Answer: ==I_L > I_H (typically 2 to 3 times)==।`
      },
      {
        examTag: 'BTCL AE 2021',
        tag: 'BTCL AE 2021',
        q: 'A snubber circuit (series R-C network) is connected in parallel with an SCR to protect it against:',
        options: ['High di/dt', 'High dv/dt (false turn-on)', 'Overcurrent fault', 'Thermal runaway'],
        ans: 1,
        exp: `Concept:
• Parallel R_s-C_s Snubber → হাই dv/dt (ফলস টার্ন-অন) থেকে রক্ষা করে।
• Series Inductor (L) → হাই di/dt (লোকাল হট-স্পট) থেকে রক্ষা করে।
Answer: ==High dv/dt (false turn-on)==।`
      },
      {
        examTag: 'BUET AE',
        tag: 'BUET AE',
        q: 'High di/dt during SCR turn-on causes device damage due to:',
        options: ['Excessive reverse recovery voltage', 'Local hot-spot formation near the gate junction', 'Capacitance breakdown across J_2', 'High gate leakage current'],
        ans: 1,
        exp: `Concept:
টার্ন-অনের প্রথম মুহূর্তে কারেন্ট সমগ্র সিলিকন ওয়েফারে ছড়াতে পারে না; এটি গেট-সংলগ্ন ক্ষুদ্র অংশে কেন্দ্রীভূত হয়। তাই di/dt বেশি হলে সেখানে অতিরিক্ত তাপ বা Local Hot-Spot তৈরি হয়ে SCR পুড়ে যায়।
Answer: ==Local hot-spot formation near the gate junction==।`
      },
      {
        examTag: 'DESCO / DPDC AE',
        tag: 'DESCO / DPDC AE',
        q: 'Which power diode has the lowest forward voltage drop and virtually zero reverse recovery time?',
        options: ['Line-frequency p-n diode', 'Fast-recovery diode', 'Schottky diode', 'Zener diode'],
        ans: 2,
        exp: `Concept:
Schottky diode একটি মেটাল-সেমিকন্ডাক্টর ইউনিপোলার (majority carrier) ডিভাইস। এতে মাইনোরিটি ক্যারিয়ার স্টোরেজ না থাকায় t_rr ≈ 0 এবং ফরোয়ার্ড ভোল্টেজ ড্রপ মাত্র 0.25–0.45 V।
Answer: ==Schottky diode==।`
      },
      {
        examTag: 'BCS Tech Written',
        tag: 'BCS Tech Written',
        q: 'Why is a resistor R_s connected in series with the snubber capacitor C_s?',
        options: ['To increase dv/dt rating to infinity', 'To limit capacitor discharge current through the SCR at turn-on', 'To block reverse AC voltage', 'To eliminate gate triggering current'],
        ans: 1,
        exp: `Concept:
SCR অন হওয়ার সময় চার্জকৃত ক্যাপাসিটর C_s সরাসরি SCR-এর মধ্য দিয়ে শর্ট-সার্কিটের মতো ডিসচার্জ হতে চায়। R_s সেই ডিসচার্জ কারেন্ট সীমিত করে (I_TD = V_s/R_s) এবং L_s-C_s ওসিলেশন ড্যাম্প করে।
Answer: ==To limit capacitor discharge current through the SCR at turn-on==।`
      },
      {
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        q: 'A TRIAC is best described as equivalent to:',
        options: ['Two SCRs in series', 'Two SCRs connected in anti-parallel', 'Two MOSFETs in series', 'One BJT and one diode'],
        ans: 1,
        exp: `Concept:
TRIAC হলো একটি বাইডাইরেকশনাল ৩-টার্মিনাল (MT1, MT2, G) সুইচ যা একটি কমন গেট দিয়ে নিয়ন্ত্রিত দুটি অ্যান্টি-প্যারালাল SCR-এর মতো AC-এর উভয় অর্ধ-সাইকেল পরিচালনা করে।
Answer: ==Two SCRs connected in anti-parallel==।`
      },
      {
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        q: 'Which triggering quadrant of a TRIAC has the HIGHEST gate sensitivity?',
        options: ['Mode I+ (MT2+ and G+)', 'Mode I− (MT2+ and G−)', 'Mode III+ (MT2− and G+)', 'All modes have identical sensitivity'],
        ans: 0,
        exp: `Concept:
TRIAC-এর ৪টি কোয়াড্র্যান্টের মধ্যে Mode I+ (MT2 ধনাত্মক, Gate ধনাত্মক) সবচেয়ে সংবেদনশীল (কম I_GT লাগে)। Mode III+ (MT2−, G+) সবচেয়ে কম সংবেদনশীল।
Answer: ==Mode I+ (MT2+ and G+)==।`
      },
      {
        examTag: 'BUET / BPDB AE',
        tag: 'BUET / BPDB AE',
        q: 'Which of the following power devices can be turned OFF by applying a negative gate current pulse?',
        options: ['Conventional SCR', 'TRIAC', 'DIAC', 'GTO (Gate Turn-Off Thyristor)'],
        ans: 3,
        exp: `Concept:
সাধারণ SCR বা TRIAC-কে গেট দিয়ে বন্ধ করা যায় না। কিন্তু GTO বিশেষভাবে ডিজাইনকৃত থাইরিস্টর যা বড় নেগেটিভ গেট পালস প্রয়োগ করে বন্ধ করা যায় (টার্ন-অফ গেইন 3–5)।
Answer: ==GTO (Gate Turn-Off Thyristor)==।`
      },
      {
        examTag: 'NESCO / WZPDCL AE',
        tag: 'NESCO / WZPDCL AE',
        q: 'Which device is BEST suited for a high-power (1200 V, 400 A), 10 kHz EV traction inverter?',
        options: ['Power BJT', 'Conventional SCR', 'IGBT', 'TRIAC'],
        ans: 2,
        exp: `Concept:
IGBT-তে MOSFET-এর সহজ ভোল্টেজ-কন্ট্রোলড গেট এবং BJT-এর কম অন-স্টেট ভোল্টেজ ড্রপ উভয় সুবিধাই থাকে। তাই 600 V – 6.5 kV ও 5–30 kHz রেঞ্জে (EV, VFD, UPS) IGBT সেরা পছন্দ।
Answer: ==IGBT==।`
      },
      {
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        q: 'Power MOSFETs are easy to connect in parallel without ballast resistors because they have:',
        options: ['Negative temperature coefficient of on-resistance', 'Positive temperature coefficient of R_DS(on)', 'Zero breakdown voltage', 'Minority carrier injection'],
        ans: 1,
        exp: `Concept:
তাপমাত্রা বাড়লে Power MOSFET-এর R_DS(on) বাড়ে (পজিটিভ টেম্পারেচার কো-ইফিশিয়েন্ট)। ফলে যে MOSFET বেশি গরম হয়, তার রেজিস্ট্যান্স বেড়ে কারেন্ট নিজে থেকেই অন্য MOSFET-এ চলে যায় (স্বয়ংক্রিয় কারেন্ট ব্যালান্সিং)।
Answer: ==Positive temperature coefficient of R_DS(on)==।`
      },
      {
        examTag: 'BCS Tech MCQ',
        tag: 'BCS Tech MCQ',
        q: 'The "tail current" phenomenon observed during turn-OFF is a characteristic limitation of:',
        options: ['Schottky diode', 'Power MOSFET', 'IGBT', 'DIAC'],
        ans: 2,
        exp: `Concept:
IGBT বন্ধ করার সময় n⁻ ড্রিফট অঞ্চলে আটকে থাকা মাইনোরিটি ক্যারিয়ার রিকম্বাইন করতে সময় নেয়, ফলে একটি ধীর "Current Tail" দেখা যায় যা টার্ন-অফ সুইচিং লস বাড়ায়।
Answer: ==IGBT==।`
      },
      {
        examTag: 'EGCB / NWPGCL AE',
        tag: 'EGCB / NWPGCL AE',
        q: 'Five identical 1000 V SCRs are connected in series to operate on a 4000 V DC string. What is the derating factor (DF)?',
        options: ['0.80 (80%)', '0.20 (20%)', '0.25 (25%)', '0.50 (50%)'],
        ans: 1,
        exp: `Formula:
η_s = [[V_string|n V_max]],   DF = 1 − η_s
Step 1: η_s = [[4000|5 × 1000]] = [[4000|5000]] = 0.80 (80%)
Step 2: DF = 1 − 0.80 = ==0.20 (20%)==।`
      },
      {
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        q: 'In an SCR string connected in series, static voltage equalization is achieved by using:',
        options: ['Series inductors across each SCR', 'Identical resistors in parallel with each SCR', 'Zener diodes in series with the gate', 'Interphase reactors'],
        ans: 1,
        exp: `Concept:
ভিন্ন ভিন্ন অফ-স্টেট লিকেজ কারেন্টের কারণে সৃষ্ট স্ট্যাটিক ভোল্টেজ অসমতা দূর করতে প্রতিটি SCR-এর সমান্তরালে (Parallel) সমান মানের Static Equalizing Resistor সংযুক্ত করা হয়।
Answer: ==Identical resistors in parallel with each SCR==।`
      },
      {
        examTag: 'BUET AE',
        tag: 'BUET AE',
        q: 'A 200 V DC supply feeds a purely inductive load L = 0.5 H through an SCR having I_L = 40 mA. Minimum required gate pulse width is:',
        options: ['25 μs', '50 μs', '100 μs', '200 μs'],
        ans: 2,
        exp: `Formula:
বিশুদ্ধ ইন্ডাক্টিভ লোডের জন্য: V_s = L [[di|dt]]  ⇒  t_w = [[L I_L|V_s]]
Step 1: t_w = [[0.5 × 0.04|200]] = [[0.02|200]] = 1 × 10^−4 s = ==100 μs==।`
      },
      {
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        q: 'Line (natural) commutation of an SCR is classified as:',
        options: ['Class A commutation', 'Class C commutation', 'Class D commutation', 'Class F commutation'],
        ans: 3,
        exp: `Concept:
AC সাপ্লাইয়ের প্রাকৃতিক পোলারিটি পরিবর্তনের মাধ্যমে SCR বন্ধ হওয়াকে Natural/Line Commutation বলে, যা Class F হিসেবে পরিচিত। (DC চপারে সাধারণত Class D/B ব্যবহৃত হয়)।
Answer: ==Class F commutation==।`
      },
      {
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        q: 'Which triggering method provides the best electrical isolation in ultra-high-voltage HVDC valve stacks?',
        options: ['Resistance gate triggering', 'Light triggering (LASCR)', 'Forward voltage breakover triggering', 'Thermal triggering'],
        ans: 1,
        exp: `Concept:
হাই-ভোল্টেজ HVDC (500 kV+) স্টেশনে অপটিক্যাল ফাইবারের মাধ্যমে ফোটন পালস পাঠিয়ে LASCR (Light-Activated SCR) ট্রিগার করা হয়, যা সম্পূর্ণ গ্যালভানিক আইসোলেশন ও EMI প্রতিরোধ নিশ্চিত করে।
Answer: ==Light triggering (LASCR)==।`
      },
      {
        examTag: 'BCS Tech / BB AE',
        tag: 'BCS Tech / BB AE',
        q: 'In a power diode with softness factor S = 0.5 and t_rr = 6 μs, what is the storage rise time t_a?',
        options: ['2 μs', '3 μs', '4 μs', '4.5 μs'],
        ans: 2,
        exp: `Formula:
t_rr = t_a + t_b = t_a (1 + S)  ⇒  t_a = [[t_rr|1 + S]]
Step 1: t_a = [[6|1 + 0.5]] = [[6|1.5]] = ==4 μs==।`
      },
      {
        examTag: 'BREB / DPDC AE',
        tag: 'BREB / DPDC AE',
        q: 'The on-state resistance R_DS(on) of a silicon Power MOSFET varies with its breakdown voltage V_BD approximately as:',
        options: ['V_BD^0.5', 'V_BD^1.0', 'V_BD^2.5', '1 / V_BD'],
        ans: 2,
        exp: `Concept:
উচ্চ ব্রেকডাউন ভোল্টেজের জন্য MOSFET-এর হালকা ডোপড ড্রিফট লেয়ার পুরু করতে হয়, ফলে R_DS(on) ∝ V_BD^(2.4–2.6) ≈ V_BD^2.5 হারে দ্রুত বাড়ে। তাই HV (>500 V) অ্যাপ্লিকেশনে সাধারণ Si MOSFET-এর বদলে IGBT/SiC ব্যবহার করা হয়।
Answer: ==V_BD^2.5==।`
      }
    ],
    written: [
      {
        q: 'Two-Transistor Analogy ব্যবহার করে একটি SCR-এর Regenerative Turn-ON প্রক্রিয়া সমীকরণসহ ব্যাখ্যা কর। Latching Current (I_L) এবং Holding Current (I_H)-এর পার্থক্য ও V-I বৈশিষ্ট্য লেখ চিত্রসহ দেখাও।',
        marks: 10,
        diagram: 'fig-pe-scr-vi',
        diagramCaption: 'Two-Transistor Regenerative Model & V-I Characteristic of SCR',
        framework: '1) 4-layer p-n-p-n কাঠামো → Q_1 (pnp) ও Q_2 (npn)-এ বিভাজন → 2) I_A সমীকরণ প্রতিপাদন → 3) α_1 + α_2 → 1 ল্যাচিং ব্যাখ্যা → 4) I_L vs I_H পার্থক্য ও V-I কার্ভ।',
        modelAnswer: `Step 1 (Two-Transistor Decomposition):
4-লেয়ার p-n-p-n SCR-কে একটি p-n-p ট্রানজিস্টর Q_1 (কারেন্ট গেইন α_1) ও একটি n-p-n ট্রানজিস্টর Q_2 (কারেন্ট গেইন α_2)-এর পজিটিভ ফিডব্যাক সংযোগ হিসেবে দেখানো যায়, যেখানে Q_1-এর কালেক্টর Q_2-এর বেসে এবং Q_2-এর কালেক্টর Q_1-এর বেসে যুক্ত।

Step 2 (Exact Anode Current Derivation):
Q_1-এর জন্য: I_C1 = α_1 I_A + I_CBO1
Q_2-এর জন্য: I_C2 = α_2 I_K + I_CBO2
যেহেতু I_K = I_A + I_G এবং I_A = I_C1 + I_C2:
I_A = α_1 I_A + I_CBO1 + α_2 (I_A + I_G) + I_CBO2
I_A [1 − (α_1 + α_2)] = α_2 I_G + I_CBO1 + I_CBO2
∴ I_A = [[α_2 I_G + I_CBO1 + I_CBO2|1 − (α_1 + α_2)]]

Step 3 (Regenerative Turn-ON Condition):
গেট কারেন্ট I_G প্রয়োগ করলে I_C2 বাড়ে, যা I_B1 বাড়ায় এবং Q_1-এর α_1 ও Q_2-এর α_2 উভয়ই বৃদ্ধি পায়। যে মুহূর্তে ==α_1 + α_2 → 1== হয়, হর শূন্যের দিকে যায় ও I_A তীব্রভাবে বেড়ে SCR ON (Latched) হয়ে যায়। এরপর I_G = 0 করলেও SCR অন থাকে।

Step 4 (I_L vs I_H Comparison):
• Latching Current (I_L): Turn-ON অবস্থায় গেট পালস সরানোর পরেও SCR-কে অন রাখতে ন্যূনতম অ্যানোড কারেন্ট।
• Holding Current (I_H): ON থাকা SCR-কে Turn-OFF হওয়া থেকে বাঁচাতে ন্যূনতম অ্যানোড কারেন্ট।
• সম্পর্ক: ==I_L > I_H (প্রায় 2–3 গুণ)==।

Answer: V-I চিত্রে Forward Blocking (V_BO), Forward Conduction, Reverse Blocking (V_RRM) ও I_G বৃদ্ধির সাথে V_BO হ্রাস স্পষ্টভাবে চিহ্নিত করা হলো।`
      },
      {
        q: 'একটি 5000 V DC লাইনে 3টি একই ধরনের SCR সিরিজে যুক্ত। প্রতিটি SCR-এর রেটিং V_DRM = 2000 V, সর্বোচ্চ লিকেজ কারেন্টের পার্থক্য ΔI_b = 5 mA এবং সর্বোচ্চ রিকভারি চার্জের পার্থক্য ΔQ_max = 30 μC। (ক) String Efficiency ও Derating Factor, (খ) Static Equalizing Resistor R, এবং (গ) Dynamic Equalizing Capacitor C_1 নির্ণয় কর।',
        marks: 10,
        framework: 'Given Data → (ক) η_s ও DF সূত্র → (খ) R = (nV_DRM − V_s)/[(n−1)ΔI_b] → (গ) C_1 = (n−1)ΔQ_max/(nV_DRM − V_s)।',
        modelAnswer: `Given Data:
V_string = 5000 V,   n = 3,   V_DRM = 2000 V
ΔI_b = 5 mA = 5 × 10^−3 A,   ΔQ_max = 30 μC = 30 × 10^−6 C

Part (a) String Efficiency & Derating Factor:
η_s = [[V_string|n V_DRM]] = [[5000|3 × 2000]] = [[5000|6000]] = ==0.8333 (83.33%)==
DF = 1 − η_s = 1 − 0.8333 = ==0.1667 (16.67%)==

Part (b) Static Equalizing Resistor R:
সর্বোচ্চ ভোল্টেজ মার্জিন ΔV_margin = n V_DRM − V_string = 6000 − 5000 = 1000 V
R = [[n V_DRM − V_string|(n − 1) ΔI_b]] = [[1000|(3 − 1) × 0.005]] = [[1000|0.01]] = ==100 kΩ==

Part (c) Dynamic Equalizing Capacitor C_1:
C_1 = [[(n − 1) ΔQ_max|n V_DRM − V_string]] = [[2 × 30 × 10^−6|1000]] = ==0.06 μF==

Answer: η_s = ==83.33%==, DF = ==16.67%==, R = ==100 kΩ==, C_1 = ==0.06 μF==।`
      },
      {
        q: 'Power MOSFET এবং IGBT-এর গঠন, অপারেটিং ফিজিক্স, সুইচিং গতি, অন-স্টেট লস, টেম্পারেচার কো-ইফিশিয়েন্ট ও ব্যবহারিক ক্ষেত্রের তুলনামূলক বিশ্লেষণ কর।',
        marks: 10,
        framework: '6টি স্পষ্ট তুলনামূলক পয়েন্ট: Carrier Type, Voltage-vs-Current, R_DS(on) vs V_CE(sat), Switching Frequency & Tail Current, Paralleling ও Optimal Application Range।',
        modelAnswer: `Step 1 (Device Physics & Carrier Type):
• Power MOSFET: সম্পূর্ণ Unipolar (Majority Carrier) ডিভাইস। গেটে ভোল্টেজ দিয়ে চ্যানেল নিয়ন্ত্রণ করা হয়; কোনো মাইনোরিটি ক্যারিয়ার স্টোরেজ নেই।
• IGBT: Hybrid ডিভাইস — ইনপুটে MOSFET-এর মতো ইনসুলেটেড ভোল্টেজ-কন্ট্রোলড গেট এবং আউটপুটে BJT-এর মতো মাইনোরিটি ক্যারিয়ার Conductivity Modulation।

Step 2 (Conduction Loss vs Voltage Rating):
• Power MOSFET: অন-রেজিস্ট্যান্স R_DS(on) ∝ V_BD^2.5। তাই ≤ 500 V-এ খুব কম লস, কিন্তু ≥ 600 V-এ কন্ডাকশন লস অনেক বেশি।
• IGBT: উচ্চ ভোল্টেজেও (1200 V – 6.5 kV) প্রায় স্থির ও কম V_CE(sat) ≈ 1.5–3 V; ফলে HV উচ্চ কারেন্টে অনেক বেশি দক্ষ।

Step 3 (Switching Speed & Turn-Off Loss):
• Power MOSFET: 100 kHz – 1 MHz+ গতিতে কাজ করে; কোনো Current Tail নেই।
• IGBT: মাইনোরিটি ক্যারিয়ার আটকে থাকার কারণে Turn-Off-এ Current Tail দেখা যায়, ফলে ফ্রিকোয়েন্সি সাধারণত ==5–30 kHz== সীমিত থাকে।

Step 4 (Temperature Coefficient & Paralleling):
• Power MOSFET: স্পষ্ট পজিটিভ টেম্পারেচার কো-ইফিশিয়েন্ট — ব্যালান্স রেজিস্টর ছাড়াই সহজে প্যারালাল করা যায়।
• IGBT: আধুনিক punch-through/trench IGBT প্রায় পজিটিভ টেম্পারেচার কো-ইফিশিয়েন্ট বিশিষ্ট, তবে সাবধানী থার্মাল ম্যাচিং প্রয়োজন।

Answer: নিম্ন-ভোল্টেজ ও অতি-উচ্চ-ফ্রিকোয়েন্সি SMPS-এ ==Power MOSFET== সেরা; আর মাঝারি/উচ্চ-ভোল্টেজ EV ইনভার্টার, VFD ও UPS-এ ==IGBT== সেরা (আধুনিক প্রিমিয়াম EV-তে SiC MOSFET দ্রুত জায়গা নিচ্ছে)।`
      },
      {
        q: 'একটি SCR-কে 400 V DC সোর্স থেকে R_L = 20 Ω লোডসহ চালানো হচ্ছে। স্ট্রে ইন্ডাক্ট্যান্স L_s = 1 μH এবং SCR-এর সর্বোচ্চ অনুমোদিত dv/dt = 100 V/μs ও di/dt = 50 A/μs। (ক) ন্যূনতম সিরিজ ইন্ডাক্টর L, (খ) স্নাবার ক্যাপাসিট্যান্স C_s ও রেজিস্ট্যান্স R_s (ζ = 0.707), এবং (গ) f_s = 1 kHz-এ স্নাবার পাওয়ার লস নির্ণয় কর।',
        marks: 10,
        framework: '(ক) L ≥ V_s / (di/dt)_max → (খ) C_s ও R_s সূত্র (মোট L_eff = L_s + L চেক সহ!) → (গ) P_s = ½ C_s V_s² f_s।',
        modelAnswer: `Given Data:
V_s = 400 V,   R_L = 20 Ω,   L_s = 1 μH
(dv/dt)_max = 100 V/μs = 10^8 V/s,   (di/dt)_max = 50 A/μs = 5 × 10^7 A/s
ζ = 0.707,   f_s = 1 kHz

Part (a) Series Inductor L for di/dt Protection:
L ≥ [[V_s|(di/dt)_max]] = [[400|5 × 10^7]] = 8 × 10^−6 H = ==8 μH==
মোট কার্যকরী ইন্ডাক্ট্যান্স: L_eff = L_s + L = 1 + 8 = ==9 μH==

Part (b) RC Snubber Design for dv/dt Protection:
C_s = [[V_s|R_L (dv/dt)_max]] = [[400|20 × 10^8]] = 2 × 10^−7 F = ==0.2 μF==
R_s = 2 ζ √([[L_eff|C_s]]) = 2 × 0.707 × √([[9 × 10^−6|0.2 × 10^−6]])
= 1.414 × √(45) = 1.414 × 6.708 = ==9.49 Ω==
(Check: R_s = 9.49 Ω হলে সর্বোচ্চ স্নাবার ডিসচার্জ কারেন্ট ≈ 400/9.49 ≈ 42.1 A — সম্পূর্ণ নিরাপদ!)

Part (c) Snubber Power Loss at f_s = 1 kHz:
P_s = [[1|2]] C_s V_s^2 f_s = [[1|2]] × (0.2 × 10^−6) × (400)^2 × 1000
= 10^−7 × 1.6 × 10^5 × 10^3 = ==16.0 W==

Answer: L = ==8 μH==, C_s = ==0.2 μF==, R_s = ==9.49 Ω== (≥ 20 W), P_s = ==16.0 W==।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Phase-Controlled Rectifiers & AC Voltage Controllers
  // =========================================================================
  {
    id: 'eee-el-ch9-controlled-rectifiers-ac',
    title: 'Chapter 9: Phase-Controlled Rectifiers (1-Phase & 3-Phase), Freewheeling Diode, Overlap Angle & AC Voltage Controllers',
    textbook: 'M.H. Rashid (Ch. 3 & 6: Controlled Rectifiers & AC Voltage Controllers) • P.S. Bimbhra (Ch. 6 & 8) • Ned Mohan (Ch. 6) • BCS Technical EEE & BUET/PGCB/BPDB AE Vault',
    basicsBn: 'ডায়োড রেকটিফায়ার কেবল স্থির (Fixed) DC আউটপুট দেয়; কিন্তু SCR ব্যবহার করে ফায়ারিং অ্যাঙ্গেল (`α`) নিয়ন্ত্রণ করলে পরিবর্তনশীল DC ভোল্টেজ পাওয়া যায়—একেই **Phase-Controlled Rectifier** বলে। BCS Technical EEE Written, BUET, BTCL, BPDB ও PGCB AE পরীক্ষায় 1-Phase Half-Wave, Full-Bridge (`V_o = (2V_m/π) cos α`), **Semi-Converter** (`(V_m/π)(1 + cos α)`), Freewheeling Diode-এর প্রভাব, `α > 90°` **Line-Commutated Inverter Mode**, 3-Phase Half-Wave (M3) ও **3-Phase Full-Bridge (B6)** (`(3V_mL/π) cos α`), **Source Inductance Overlap Angle `μ`** (`ΔV_o = (3ωL_s/π)I_d`), ইনপুট পাওয়ার ফ্যাক্টর (`PF = CDF × cos φ_1`) এবং AC ভোল্টেজ কন্ট্রোলার (Phase-Angle বনাম Integral-Cycle) থেকে প্রতি বছরই উচ্চ-নম্বরের গাণিতিক প্রশ্ন আসে।',
    sections: [
      {
        heading: '1-Phase Half-Wave Controlled Rectifier (R Load, R-L Load & Freewheeling Diode)',
        body: 'একটি মাত্র SCR দিয়ে গঠিত সিঙ্গেল-ফেজ হাফ-ওয়েভ কনভার্টারটি বিশ্লেষণ ও বেসিক কনসেপ্টের ভিত্তি হিসেবে সবচেয়ে গুরুত্বপূর্ণ। লোডের প্রকৃতি (`R` বনাম `R-L`) অনুযায়ী এর আউটপুট ও এক্সটিংশন অ্যাঙ্গেল (`β`) নাটকীয়ভাবে পরিবর্তিত হয়।',
        bullets: [
          '**রেজিস্টিভ লোড (R Load):** `v_s = V_m sin ωt` হলে SCR-টি `ωt = α`-তে ট্রিগার হয়ে `ωt = π`-এ কারেন্ট শূন্য হওয়ায় নিজে থেকেই বন্ধ হয়। গড় DC ভোল্টেজ: `V_o = [[V_m|2π]] (1 + cos α)`। যখন `α = 0°`, `V_o = [[V_m|π]]` (ডায়োডের সমান)।',
          '**R Load RMS ভোল্টেজ:** `V_o,rms = [[V_m|2]] √([[1|π]] [(π − α) + [[sin 2α|2]]])`। ফায়ারিং অ্যাঙ্গেল `α` বাড়লে `V_o` ও `V_o,rms` কমে, কিন্তু ফর্ম ফ্যাক্টর ও রিপল ফ্যাক্টর দ্রুত বাড়ে এবং ইনপুট পাওয়ার ফ্যাক্টর খারাপ হয়।',
          '**R-L লোড (ফ্রিহুইলিং ডায়োড ছাড়া):** ইন্ডাক্টরে সঞ্চিত শক্তির কারণে `ωt = π` অতিক্রম করার পরও কারেন্ট চলতে থাকে এবং এক্সটিংশন অ্যাঙ্গেল `β > π`-এ গিয়ে শূন্য হয়! `π` থেকে `β` পর্যন্ত আউটপুট ভোল্টেজ **নেগেটিভ** হয়, ফলে গড় ভোল্টেজ কমে হয়: `V_o = [[V_m|2π]] (cos α − cos β)`।',
          '**ফ্রিহুইলিং ডায়োড (FWD) যুক্ত R-L লোড:** `ωt = π`-তে সাপ্লাই ভোল্টেজ নেগেটিভ হলেই FWD ফরোয়ার্ড বায়াসড হয়ে লোড কারেন্টকে বাইপাস করে। ফলে নেগেটিভ ভোল্টেজ কাটা পড়ে, গড় ভোল্টেজ বেড়ে `V_o = [[V_m|2π]] (1 + cos α)` হয় (ঠিক R লোডের মতো!) এবং লোড কারেন্ট বেশি মসৃণ/কন্টিনিউয়াস হয়।',
          '**ফ্রিহুইলিং ডায়োডের ৪টি প্রধান সুবিধা:** (১) আউটপুট ভোল্টেজ নেগেটিভ হতে দেয় না, ফলে `V_o` বৃদ্ধি পায়। (২) ইন্ডাক্টর এনার্জি সোর্সে ফেরত না গিয়ে লোডেই ফ্রিহুইল করে, ফলে **Input Power Factor উন্নত হয়**। (৩) SCR-কে দ্রুত রিভার্স বায়াস দিয়ে কমিউটেশন নিশ্চিত করে। (৪) কারেন্ট রিপল কমায়।',
          '**ডিস্ট্রিবিউশন ট্রান্সফরমার স্যাচুরেশন:** হাফ-ওয়েভ রেকটিফায়ারে সাপ্লাই কারেন্টে একটি **DC কম্পোনেন্ট** থাকে, যা সাপ্লাই ট্রান্সফরমারের কোরে DC ম্যাগনেটাইজেশন ও স্যাচুরেশন সৃষ্টি করে। তাই বড় লোডে ফুল-ওয়েভ কনভার্টার অপরিহার্য।'
        ]
      },
      {
        heading: '1-Phase Full-Wave Midpoint (M2) & Full-Bridge (B2) Controlled Converter',
        body: 'সিঙ্গেল-ফেজ ফুল-ওয়েভ কনভার্টার দুটি প্রকারে তৈরি হয়: **Midpoint (M2)** (সেন্টার-ট্যাপড ট্রান্সফরমার + ২টি SCR) এবং **Full-Bridge (B2)** (৪টি SCR)। বড় লোডে উচ্চ TUF এবং কম PIV-এর জন্য Full-Bridge (B2) সার্বজনীনভাবে ব্যবহৃত হয়।',
        diagram: 'fig-pe-controlled-rect',
        diagramCaption: '1-Phase Full-Bridge Controlled Rectifier (T1–T4) & Firing Angle α Output Voltage Waveform',
        bullets: [
          '**Midpoint (M2) বনাম Full-Bridge (B2):** উভয়ের আউটপুট ভোল্টেজ সূত্র একই! তবে **M2-তে প্রতি SCR-এর PIV = `2 V_m`** ও একটি সেন্টার-ট্যাপড ট্রান্সফরমার লাগে; আর **B2-তে PIV = `V_m`**, কোনো সেন্টার-ট্যাপ ট্রান্সফরমার লাগে না, এবং TUF অনেক ভালো (যদিও B2-তে একসাথে ২টি SCR সিরিজে থাকায় কন্ডাকশন লস সামান্য বেশি)।',
          '**R লোডে Full-Bridge Output:** `V_o = [[V_m|π]] (1 + cos α)` (শুধু ধনাত্মক `0` থেকে `π` পর্যন্ত)। RMS ভোল্টেজ: `V_o,rms = [[V_m|√2]] √([[1|π]] [(π − α) + [[sin 2α|2]]])`। এখানে `V_o` কখনো নেগেটিভ হতে পারে না।',
          '**Continuous R-L লোডে Full-Bridge Output (সর্বাধিক পরীক্ষিত সূত্র!):** উচ্চ ইন্ডাক্ট্যান্সের ফলে লোড কারেন্ট `I_d` স্থির ও কন্টিনিউয়াস (CCM) হলে `T_1, T_2` পুরো `α` থেকে `π + α` পর্যন্ত এবং `T_3, T_4` পুরো `π + α` থেকে `2π + α` পর্যন্ত কন্ডাক্ট করে। গড় ভোল্টেজ: **`V_o = [[2 V_m|π]] cos α = [[2 √2 V_s|π]] cos α = 0.90 V_s cos α`**!',
          '**Rectifier Mode বনাম Inverter Mode (BCS Written Classic!):** `0° ≤ α < 90°` হলে `cos α > 0 ⇒ V_o > 0`, পাওয়ার AC সোর্স থেকে DC লোডে যায় (**Rectifier Mode — 1st Quadrant**)। `90° < α ≤ 180°` হলে `cos α < 0 ⇒ V_o < 0`, অথচ `I_d > 0` থাকায় পাওয়ার DC সোর্স (যেমন রিজেনারেটিভ মোটর/ব্যাটারি) থেকে AC গ্রিডে ফেরত যায় (**Line-Commutated Inverter Mode — 4th Quadrant**)!',
          '**ইনভার্টার মোডে সীমাবদ্ধতা (`β_min`):** নিরাপদ কমিউটেশনের জন্য `α` ঠিক `180°` পর্যন্ত নেওয়া যায় না; SCR-এর টার্ন-অফ সময় `t_q` রক্ষা করতে `α_max = 180° − γ` (প্রায় `150°–165°`) সীমার মধ্যে রাখতে হয়, নতুবা **Commutation Failure** ঘটে!',
          '**ডিসপ্লেসমেন্ট ও ইনপুট পাওয়ার ফ্যাক্টর (CCM):** ফান্ডামেন্টাল সাপ্লাই কারেন্ট ভোল্টেজের চেয়ে ঠিক `α` কোণে ল্যাগ করে (`φ_1 = α`), তাই `DPF = cos α`। সাপ্লাই কারেন্ট স্কয়ার-ওয়েভ হওয়ায় `CDF = [[I_s1|I_s]] = [[2 √2|π]] ≈ 0.90`। সুতরাং মোট ইনপুট পাওয়ার ফ্যাক্টর: **`PF = [[2 √2|π]] cos α = 0.90 cos α`**!'
        ]
      },
      {
        heading: '1-Phase Semi-Converter (Half-Controlled Bridge) & Freewheeling Action',
        body: 'চারটি SCR-এর পরিবর্তে **২টি SCR ও ২টি ডায়োড** দিয়ে তৈরি ব্রিজ কনভার্টারকে **Semi-Converter** বলে। এটি একটি **1-Quadrant কনভার্টার** (ইনভার্টার মোডে কাজ করতে পারে না), কিন্তু সাধারণ ফুল-কনভার্টারের চেয়ে এর ইনপুট পাওয়ার ফ্যাক্টর অনেক ভালো ও খরচ কম।',
        bullets: [
          '**গড় আউটপুট ভোল্টেজ (CCM ও R লোড):** সাপ্লাই ভোল্টেজ নেগেটিভ হলেই নিচের ডায়োডগুলো ফ্রিহুইলিং পাথ তৈরি করে, ফলে আউটপুট কখনো নেগেটিভ হয় না: **`V_o = [[V_m|π]] (1 + cos α)`** (`0° ≤ α ≤ 180°`)।',
          '**সিমেট্রিক্যাল বনাম অ্যাসিমেট্রিক্যাল কনফিগারেশন:** সিমেট্রিক্যালে ওপরের ২টি SCR ও নিচের ২টি ডায়োড থাকে (ফ্রিহুইলিং-এ লোড কারেন্ট ডায়োড দিয়ে যায়)। অ্যাসিমেট্রিক্যালে এক লেগে ২টি SCR ও অন্য লেগে ২টি ডায়োড থাকে; এতে SCR-এর জন্য একটি আলাদা ফ্রিহুইলিং ডায়োড প্রয়োজন হতে পারে নতুবা উচ্চ `α`-তে ল্যাচিং/অবিচ্ছিন্ন কন্ডাকশন সমস্যা দেখা দেয়।',
          '**কারেন্ট ও পাওয়ার ফ্যাক্টরের উন্নতি (BUET Favorite!):** ফুল-কনভার্টারে `I_s` পুরো `π` জুড়ে থাকে (`I_s,rms = I_d`); কিন্তু সেমি-কনভার্টারে ফ্রিহুইলিং চলাকালীন (`0` থেকে `α` পর্যন্ত) সোর্স কারেন্ট শূন্য! তাই `I_s,rms = I_d √([[π − α|π]])`। ডিসপ্লেসমেন্ট ফ্যাক্টর `DPF = cos([[α|2]])` এবং মোট **`PF = [[√2 (1 + cos α)|√(π (π − α))]]`**।',
          '**উদাহরণ তুলনা (`α = 60°`):** ফুল-কনভার্টারে `PF = 0.90 × cos 60° = 0.45`, অথচ সেমি-কনভার্টারে `PF = [[1.414 × 1.5|√(π × 2π/3)]] = [[2.121|2.565]] = 0.827` — প্রায় **দ্বিগুণ ভালো** পাওয়ার ফ্যাক্টর!',
          '**রিঅ্যাক্টিভ পাওয়ার হ্রাস:** `α = 90°`-তে ফুল-কনভার্টারের DC পাওয়ার শূন্য (`V_o = 0`) হলেও এটি সর্বোচ্চ রিঅ্যাক্টিভ পাওয়ার টানে (`PF = 0`); সেমি-কনভার্টারে `V_o = [[V_m|π]]` এবং রিঅ্যাক্টিভ পাওয়ার অনেক কম!',
          '**সর্বনিম্ন ডিভাইস কস্ট:** ২টি ডায়োড ব্যবহার করায় গেট ড্রাইভ সার্কিট অর্ধেক হয়ে যায়, তাই যেসব DC মোটর ড্রাইভে রিজেনারেটিভ ব্রেকিং লাগে না সেখানে সেমি-কনভার্টার আদর্শ।'
        ]
      },
      {
        heading: '3-Phase Controlled Rectifiers: Half-Wave (M3), Full-Bridge (B6) & Dual Converter',
        body: 'উচ্চ ক্ষমতার ইন্ডাস্ট্রিয়াল ড্রাইভ (`> 5–10 kW`), HVDC কনভার্টার ও ইলেক্ট্রোলাইসিস প্ল্যান্টে **3-Phase Half-Wave (3-Pulse, M3)** এবং প্রধানত **3-Phase Full-Bridge (6-Pulse, B6)** কনভার্টার ব্যবহৃত হয়।',
        bullets: [
          '**3-Phase Half-Wave (M3, 3-Pulse):** ৩টি SCR ব্যবহৃত হয়; প্রতিটি SCR **`120°`** কন্ডাক্ট করে। ফায়ারিং অ্যাঙ্গেল `α` গণনা করা হয় প্রাকৃতিক কমিউটেশন পয়েন্ট (`ωt = 30°`) থেকে! কন্টিনিউয়াস লোডে `V_o = [[3 √3 V_mp|2π]] cos α` (`V_mp` = ফেজ পিক ভোল্টেজ)। এর রিপল ফ্রিকোয়েন্সি `3f` (`150 Hz`) এবং সাপ্লাই নিউট্রাল কারেন্টে DC উপাদান থাকে।',
          '**3-Phase Full-Bridge (B6, 6-Pulse — BCS/PGCB Core!):** ৬টি SCR (`T_1–T_6`), একসাথে সর্বদা **২টি SCR** (উপরের গ্রুপের ১টি + নিচের গ্রুপের ১টি) কন্ডাক্ট করে এবং প্রতি `60°` অন্তর একটি SCR কমিউটেট হয়। প্রতিটি SCR **`120°`** করে কন্ডাক্ট করে।',
          '**3-Phase Full-Bridge (B6) ভোল্টেজ সূত্র (CCM):** লাইন-টু-লাইন পিক ভোল্টেজ `V_mL = √2 V_L` হলে **`V_o = [[3 V_mL|π]] cos α = [[3 √2 V_L|π]] cos α = 1.35 V_L cos α`**! (`α = 0°`-এ ডায়োড ব্রিজের সর্বোচ্চ `V_o = 1.35 V_L`, যেমন `400 V` লাইনে `540 V DC`)।',
          '**B6 রিপল ও ডিভাইস রেটিং:** আউটপুট রিপল ফ্রিকোয়েন্সি **`6f` (`300 Hz` at 50 Hz)** — ফিল্টার আকার অনেক ছোট হয়! কন্টিনিউয়াস কারেন্ট `I_d`-এর জন্য: `I_T(avg) = [[I_d|3]]`, `I_T(rms) = [[I_d|√3]]`, লাইন কারেন্ট `I_s,rms = √([[2|3]]) I_d = 0.8165 I_d`, এবং **`PIV = V_mL = √2 V_L`**।',
          '**B6 ইনপুট পাওয়ার ফ্যাক্টর (CCM):** সাপ্লাই লাইন কারেন্ট `120°` প্রশস্ত কোয়াসি-স্কয়ার ওয়েভ (`CDF = [[3|π]] ≈ 0.955`)। তাই `PF = [[3|π]] cos α = 0.955 cos α` (1-Phase-এর `0.90 cos α` অপেক্ষা স্পষ্টত উন্নত!)।',
          '**3-Phase Dual Converter (4-Quadrant Drive):** দুটি ফুল-ব্রিজ কনভার্টারকে অ্যান্টি-প্যারালালে যুক্ত করে ফরোয়ার্ড/রিভার্স মোটরিং ও রিজেনারেটিভ ব্রেকিং (৪ কোয়াড্র্যান্ট) পাওয়া যায়। শর্ত: `α_1 + α_2 = 180°` (অর্থাৎ `V_o1 + V_o2 = 0`)। এটি **Non-Circulating Current** (ডেড-টাইম লজিক) ও **Circulating Current** (সিরিজ রিঅ্যাক্টরসহ) দুই মোডে চলে।'
        ]
      },
      {
        heading: 'Effect of Source Inductance (L_s) & Commutation Overlap Angle (μ)',
        body: 'বাস্তব AC সোর্স বা ট্রান্সফরমারে লিকেজ ইন্ডাক্ট্যান্স (`L_s`) থাকার কারণে একটি SCR থেকে অন্য SCR-এ কারেন্ট স্থানান্তর তাৎক্ষণিকভাবে ঘটে না। এই ট্রানজিশন সময়কে **Overlap Angle (`μ`)** বলে, যা আউটপুট DC ভোল্টেজ কমিয়ে দেয় (Voltage Regulation Drop)।',
        bullets: [
          '**ওভারল্যাপের ভৌত প্রক্রিয়া:** কমিউটেশন চলাকালীন আউটগোয়িং ও ইনকামিং উভয় SCR একসাথে কন্ডাক্ট করে (সোর্স শর্ট-সার্কিট অবস্থা!)। ফলে ইনকামিং কারেন্ট `0 → I_d` বাড়তে ও আউটগোয়িং কারেন্ট `I_d → 0` নামতে **`μ`** ইলেকট্রিক্যাল কোণ সময় লাগে।',
          '**1-Phase Full-Bridge (B2) ওভারল্যাপ ড্রপ:** প্রতি হাফ-সাইকেলে (`π` কোণে) ১টি কমিউটেশন ঘটে। প্রতি কমিউটেশনে ভোল্ট-সেকেন্ড হারায় `2 L_s I_d` (কারণ কারেন্ট `+I_d` থেকে `−I_d`-এ পাল্টায়!)। তাই গড় ভোল্টেজ হ্রাস: **`ΔV_o = [[2 ω L_s|π]] I_d = 4 f L_s I_d`** এবং প্রকৃত আউটপুট `V_o = [[2 V_m|π]] cos α − [[2 ω L_s|π]] I_d` (সাবধান: কোনো কোনো বইতে `L_s` মানে প্রতি-সাইড ইনডাক্ট্যান্স `L_s/2` ধরলে সূত্র `[[ω L_s|π]] I_d` লেখা হয়—প্রশ্নের সংজ্ঞা সর্বদা খেয়াল রাখো!)।',
          '**1-Phase Full-Bridge ওভারল্যাপ কোণ সূত্র:** `cos(α + μ) = cos α − [[2 ω L_s I_d|V_m]]` এবং `V_o = [[V_m|π]] [cos α + cos(α + μ)]`।',
          '**3-Phase Full-Bridge (B6) ওভারল্যাপ ড্রপ (BUET/PGCB Gold Standard!):** প্রতি `60°` (`π/3` কোণে) ১টি কমিউটেশন ঘটে। প্রতি ফেজে সোর্স ইন্ডাক্ট্যান্স `L_s` হলে গড় ভোল্টেজ ড্রপ: **`ΔV_o = [[3 ω L_s|π]] I_d = 6 f L_s I_d`** এবং প্রকৃত আউটপুট: **`V_o = [[3 V_mL|π]] cos α − [[3 ω L_s|π]] I_d`**!',
          '**3-Phase B6 ওভারল্যাপ কোণ সূত্র:** `cos(α + μ) = cos α − [[2 ω L_s I_d|V_mL]]` এবং `V_o = [[3 V_mL|2π]] [cos α + cos(α + μ)]`।',
          '**ওভারল্যাপের পার্শ্বপ্রতিক্রিয়া:** (১) আউটপুট ভোল্টেজ ড্রপ লোড কারেন্ট `I_d`-এর সমানুপাতিক (একটি ভার্চুয়াল রেজিস্ট্যান্স `R_eq = [[3 ω L_s|π]]`-এর মতো কাজ করে, যদিও এতে কোনো রিয়েল পাওয়ার লস নেই!)। (২) ইনভার্টার মোডে `α + μ + γ ≤ 180°` বজায় রাখতে হয়, নতুবা **Commutation Failure** ঘটে। (৩) ইনপুট পাওয়ার ফ্যাক্টর আরও কিছুটা কমে যায়।'
        ]
      },
      {
        heading: 'Input Power Factor, Harmonics & AC Voltage Controllers (Phase vs. Integral-Cycle)',
        body: 'নন-সাইনোসয়ডাল কারেন্ট টানার ফলে কনভার্টারে কেবল ফেজ ল্যাগ নয়, হারমোনিক ডিসটর্শনও ঘটে। অন্যদিকে AC সাপ্লাই থেকে সরাসরি পরিবর্তনশীল RMS AC ভোল্টেজ পাওয়ার জন্য **AC Voltage Controller (AC Chopper)** ব্যবহৃত হয়।',
        bullets: [
          '**প্রকৃত ইনপুট পাওয়ার ফ্যাক্টর (True Input PF):** `PF = [[P|S]] = [[V_s I_s1 cos φ_1|V_s I_s]] = CDF × DPF = g × cos φ_1`। এখানে `CDF = g = [[I_s1|I_s]]` হলো Current Distortion Factor এবং `DPF = cos φ_1` হলো Displacement Power Factor।',
          '**THD-এর সাথে CDF-এর সম্পর্ক:** `THD = [[√(I_s^2 − I_s1^2)|I_s1]] = √([[1|g^2]] − 1)` এবং `g = [[1|√(1 + THD^2)]]`। যেমন 1-Ph স্কয়ার ওয়েভে `I_s1/I_s = [[2√2|π]] ≈ 0.90 ⇒ THD = 48.3%`; 3-Ph `120°` কোয়াসি-স্কয়ার ওয়েভে `g = [[3|π]] ≈ 0.955 ⇒ THD = 31.1%`!',
          '**AC ভোল্টেজ কন্ট্রোলার (কী ও ব্যবহার):** স্থির AC থেকে একই ফ্রিকোয়েন্সির পরিবর্তনশীল RMS AC ভোল্টেজ তৈরি করে (একটি TRIAC বা ২টি অ্যান্টি-প্যারালাল SCR দিয়ে)। ইন্ডাস্ট্রিয়াল হিটিং, লাইট ডিমার, ট্রান্সফরমার ট্যাপ চেঞ্জিং ও ইনডাকশন মোটর সফট-স্টার্টারে ব্যবহৃত হয়।',
          '**Phase-Angle Control (R লোড):** প্রতিটি অর্ধ-সাইকেলে `α` কোণে SCR/TRIAC অন হয় (`0° ≤ α ≤ 180°`)। আউটপুট RMS ভোল্টেজ: **`V_o,rms = V_s √([[1|π]] [(π − α) + [[sin 2α|2]]])`**। ইনপুট PF = `[[V_o,rms|V_s]]` (যেহেতু R লোডে `V_o,rms` ও `I_o,rms` সমানুপাতিক)।',
          '**Integral-Cycle (On-Off / Burst-Fire) Control:** AC-এর পূর্ণ `n` সংখ্যক সাইকেল অন এবং পূর্ণ `m` সংখ্যক সাইকেল অফ রাখা হয় (জিরো-ভোল্টেজ সুইচিং!)। ফলে **কোনো RF ইন্টারফেয়ারেন্স/সুইচিং স্পাইক হয় না** এবং লোড যদি R হয় তবে: **`V_o,rms = V_s √([[n|n + m]])`** এবং **ইনপুট PF = `√([[n|n + m]])`**।',
          '**Integral-Cycle-এর সীমাবদ্ধতা:** কেবল উচ্চ থার্মাল বা মেকানিক্যাল জড়তাযুক্ত লোডে (ইলেকট্রিক ফার্নেস/হিটার) ব্যবহার করা যায়; লাইটিংয়ে ব্যবহার করলে ফ্লিকার (Flicker) দেখা দেয় এবং এটি লো-ফ্রিকোয়েন্সি সাব-হারমোনিক তৈরি করে।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: Master Comparison of Phase-Controlled Rectifier Topologies',
        headers: ['Topology', 'Load Type', 'Average Output V_o', 'Max Ripple Freq', 'Input PF (CCM)', 'PIV per SCR'],
        rows: [
          ['1-Ph Half-Wave (1 SCR)', 'R load', '(V_m / 2π)(1 + cos α)', 'f (50 Hz)', 'Poor (DC offset)', 'V_m'],
          ['1-Ph Half-Wave + FWD', 'R-L load', '(V_m / 2π)(1 + cos α)', 'f (50 Hz)', 'Better than w/o FWD', 'V_m'],
          ['1-Ph Midpoint (M2, 2 SCR)', 'R-L (CCM)', '(2 V_m / π) cos α', '2f (100 Hz)', '(2√2/π) cos α = 0.90 cos α', '2 V_m (CT)'],
          ['1-Ph Full-Bridge (B2, 4 SCR)', 'R load', '(V_m / π)(1 + cos α)', '2f (100 Hz)', 'V_o,rms / V_s', 'V_m'],
          ['1-Ph Full-Bridge (B2, 4 SCR)', 'R-L (CCM)', '(2 V_m / π) cos α', '2f (100 Hz)', '0.90 cos α (Inverter if α>90°)', 'V_m'],
          ['1-Ph Semi-Converter (2S+2D)', 'R / R-L', '(V_m / π)(1 + cos α)', '2f (100 Hz)', '√2(1+cos α)/√[π(π−α)]', 'V_m'],
          ['3-Ph Half-Wave (M3, 3 SCR)', 'R-L (CCM)', '(3√3 V_mp / 2π) cos α', '3f (150 Hz)', '0.827 cos α', '√3 V_mp = V_mL'],
          ['3-Ph Full-Bridge (B6, 6 SCR)', 'R-L (CCM)', '(3 V_mL / π) cos α = 1.35 V_L cos α', '6f (300 Hz)', '(3/π) cos α = 0.955 cos α', 'V_mL = √2 V_L'],
          ['3-Ph Semi-Converter (3S+3D)', 'R-L (CCM)', '(3 V_mL / 2π)(1 + cos α)', '3f (150 Hz)', 'Higher than B6 at large α', 'V_mL = √2 V_L']
        ]
      },
      {
        title: 'Table 9.2: Rectifier & Converter Performance Metrics (M.H. Rashid Standard)',
        headers: ['Metric', 'Symbol', 'Exact Formula', 'Ideal Value', 'Engineering Meaning'],
        rows: [
          ['Rectification Efficiency', 'η', 'P_dc / P_ac = (V_dc I_dc) / (V_rms I_rms)', '1.0 (100%)', 'Fraction of AC converted to useful DC'],
          ['Form Factor', 'FF', 'V_rms / V_dc', '1.0', 'Measure of waveform flatness'],
          ['Ripple Factor', 'RF', '√(FF² − 1) = V_ac / V_dc', '0', 'AC ripple content relative to DC'],
          ['Transformer Utilization Factor', 'TUF', 'P_dc / (V_s I_s)', '1.0', 'How effectively transformer VA is used'],
          ['Distortion Factor (CDF)', 'g', 'I_s1 / I_s = 1 / √(1 + THD²)', '1.0', 'Harmonic purity of line current'],
          ['Displacement Factor (DPF)', 'cos φ_1', 'cos(∠V_s1 − ∠I_s1)', '1.0', 'Phase lag of fundamental current'],
          ['Input Power Factor', 'PF', 'CDF × DPF = (I_s1/I_s) cos φ_1', '1.0', 'True power / apparent power drawn'],
          ['Total Harmonic Distortion', 'THD', '√(I_s² − I_s1²) / I_s1', '0%', 'Total harmonic pollution in AC grid'],
          ['Harmonic Factor (nth)', 'HF_n', 'I_sn / I_s1', '0%', 'Relative amplitude of nth harmonic']
        ]
      },
      {
        title: 'Table 9.3: Converter Quadrant Modes & AC Voltage Controller Comparison',
        headers: ['System / Control Mode', 'Quadrant(s)', 'Output V_o Sign', 'Output I_o Sign', 'Key Property / Application'],
        rows: [
          ['1-Ph/3-Ph Full Converter (α < 90°)', 'Q1', '+ve', '+ve', 'Rectification: power AC → DC'],
          ['1-Ph/3-Ph Full Converter (α > 90°)', 'Q4', '−ve', '+ve', 'Line-Commutated Inverter: DC → AC'],
          ['Semi-Converter (0° ≤ α ≤ 180°)', 'Q1 only', '+ve only', '+ve', 'Cannot regenerate; better input PF'],
          ['Dual Converter (α_1 + α_2 = 180°)', 'Q1, Q2, Q3, Q4', '+ve / −ve', '+ve / −ve', 'Full 4-quadrant reversible DC drive'],
          ['AC Controller — Phase-Angle (R)', 'AC Bi-dir', 'V_s √[(π−α+½sin2α)/π]', 'Bi-dir', 'Fast response, high harmonics; dimmer'],
          ['AC Controller — Integral-Cycle (R)', 'AC Bi-dir', 'V_s √[n/(n+m)]', 'Bi-dir', 'Zero-crossing switch, low EMI; heater'],
          ['1-Ph B2 w/ Source L_s (Overlap)', 'Q1 / Q4', 'Drops by 2ωL_s I_d / π', '+ve', 'Lossless inductive voltage regulation'],
          ['3-Ph B6 w/ Source L_s (Overlap)', 'Q1 / Q4', 'Drops by 3ωL_s I_d / π', '+ve', 'Commutation failure if α+μ+γ > 180°'],
          ['3-Ph Delta-Connected AC Controller', 'AC Bi-dir', '3× TRIAC/SCR pairs', 'Bi-dir', 'Lowers SCR current rating by √3']
        ]
      }
    ],
    formulas: [
      { name: '1-Ph Half-Wave (R Load / R-L+FWD)', eq: 'V_o = [[V_m|2π]] (1 + cos α),   V_o,rms = [[V_m|2]] √([[1|π]] [(π − α) + [[sin 2α|2]]])' },
      { name: '1-Ph Full-Bridge (R Load)', eq: 'V_o = [[V_m|π]] (1 + cos α),   V_o,rms = [[V_m|√2]] √([[1|π]] [(π − α) + [[sin 2α|2]]])' },
      { name: '1-Ph Full-Bridge (CCM R-L Load)', eq: 'V_o = [[2 V_m|π]] cos α = 0.90 V_s cos α,   PF = [[2√2|π]] cos α = 0.90 cos α' },
      { name: '1-Ph Semi-Converter (CCM)', eq: 'V_o = [[V_m|π]] (1 + cos α),   PF = [[√2 (1 + cos α)|√(π (π − α))]]' },
      { name: '3-Ph Half-Wave (M3, CCM)', eq: 'V_o = [[3 √3 V_mp|2π]] cos α = 1.17 V_ph cos α' },
      { name: '3-Ph Full-Bridge (B6, CCM)', eq: 'V_o = [[3 V_mL|π]] cos α = 1.35 V_L cos α,   PF = [[3|π]] cos α = 0.955 cos α' },
      { name: 'Overlap Voltage Drop (1-Ph B2)', eq: 'ΔV_o = [[2 ω L_s|π]] I_d = 4 f L_s I_d,   cos(α + μ) = cos α − [[2 ω L_s I_d|V_m]]' },
      { name: 'Overlap Voltage Drop (3-Ph B6)', eq: 'ΔV_o = [[3 ω L_s|π]] I_d = 6 f L_s I_d,   cos(α + μ) = cos α − [[2 ω L_s I_d|V_mL]]' },
      { name: 'True Input Power Factor', eq: 'PF = CDF × DPF = [[I_s1|I_s]] cos φ_1 = [[cos φ_1|√(1 + THD^2)]]' },
      { name: 'AC Voltage Controller (R Load)', eq: 'Phase: V_o,rms = V_s √([[1|π]] [(π − α) + [[sin 2α|2]]]),   Integral: V_o,rms = V_s √([[n|n + m]])' }
    ],
    workedExamples: [
      {
        title: '1-Phase Half-Wave Controlled Rectifier (R Load — Full Metrics)',
        problem: 'একটি সিঙ্গেল-ফেজ হাফ-ওয়েভ নিয়ন্ত্রিত রেকটিফায়ার 230 V, 50 Hz সাপ্লাই থেকে R = 20 Ω রেজিস্টিভ লোড চালায়। ফায়ারিং অ্যাঙ্গেল α = 60° হলে গড় আউটপুট ভোল্টেজ V_o, RMS আউটপুট ভোল্টেজ V_o,rms, ফর্ম ফ্যাক্টর (FF), রিপল ফ্যাক্টর (RF) এবং DC পাওয়ার P_dc নির্ণয় কর।',
        steps: `Given Data:
V_s = 230 V (RMS),   f = 50 Hz,   R = 20 Ω,   α = 60° = [[π|3]] rad
V_m = √2 × 230 = 325.27 V

Step 1 (Average Output Voltage V_o):
V_o = [[V_m|2π]] (1 + cos 60°)
= [[325.27|2π]] × (1 + 0.5)
= 51.768 × 1.5 = ==77.65 V==

Step 2 (RMS Output Voltage V_o,rms):
V_o,rms = [[V_m|2]] √([[1|π]] [(π − [[π|3]]) + [[sin 120°|2]]])
= 162.635 × √([[1|π]] [2.0944 + 0.4330])
= 162.635 × √(0.8045) = 162.635 × 0.8969 = ==145.87 V==

Step 3 (Form Factor FF & Ripple Factor RF):
FF = [[V_o,rms|V_o]] = [[145.87|77.65]] = ==1.88==
RF = √(FF^2 − 1) = √(1.8785^2 − 1) = √(2.529) = ==1.59 (159%)==

Step 4 (DC Output Power P_dc):
P_dc = [[V_o^2|R]] = [[77.65^2|20]] = [[6029.5|20]] = ==301.5 W==

Answer: V_o = ==77.65 V==, V_o,rms = ==145.87 V==, FF = ==1.88==, RF = ==159%==, P_dc = ==301.5 W==।`,
        shortcut: 'লক্ষ্য করো: α = 0° (ডায়োড)-এ হাফ-ওয়েভের RF = 121% থাকে, α = 60°-তে তা বেড়ে 159% হয় — তাই ফিল্টার ছাড়াই হাফ-ওয়েভ SCR ব্যবহার করা হয় না!'
      },
      {
        title: '1-Phase Full-Bridge Converter vs. Semi-Converter (Same α = 60°)',
        diagram: 'fig-pe-controlled-rect',
        diagramCaption: '1-Phase Full-Bridge Controlled Rectifier (CCM Output at Firing Angle α)',
        problem: 'একটি 230 V, 50 Hz সাপ্লাই I_d = 15 A স্থির (Continuous) DC লোড সরবরাহ করছে। α = 60° হলে (ক) Full-Bridge Converter-এর V_o, P_dc ও ইনপুট PF, (খ) Semi-Converter-এর V_o ও ইনপুট PF, এবং (গ) Full-Bridge-কে α = 120°-তে চালালে V_o ও পাওয়ারের দিক নির্ণয় কর।',
        steps: `Given Data:
V_s = 230 V,   I_d = 15 A (CCM),   α = 60° = [[π|3]] rad
V_m = 230√2 = 325.27 V

Part (a) 1-Phase Full-Bridge Converter (α = 60°):
V_o = [[2 V_m|π]] cos 60° = 0.9003 × 230 × 0.5 = ==103.54 V==
P_dc = V_o × I_d = 103.54 × 15 = ==1553.0 W==
PF_full = [[2 √2|π]] cos 60° = 0.9003 × 0.5 = ==0.450 (lagging)==

Part (b) 1-Phase Semi-Converter (α = 60°):
V_o,semi = [[V_m|π]] (1 + cos 60°) = [[325.27|π]] × 1.5 = ==155.30 V==
PF_semi = [[√2 (1 + cos 60°)|√(π (π − π/3))]]
= [[1.4142 × 1.5|√(π × 2.0944)]] = [[2.1213|2.5651]] = ==0.827 (lagging)==

Part (c) Full-Bridge in Inverter Mode (α = 120°):
V_o = 0.9003 × 230 × cos 120° = 207.07 × (−0.5) = ==−103.54 V==
P_dc = (−103.54) × 15 = ==−1553.0 W== (পাওয়ার DC সোর্স থেকে AC গ্রিডে ফেরত যাচ্ছে!)

Answer: Full-Bridge PF = ==0.450==, Semi-Converter PF = ==0.827== (প্রায় ৮৪% উন্নত!), Inverter Mode V_o = ==−103.54 V==।`,
        shortcut: 'Full-Bridge-এ V_o(CCM) = 0.90 V_s cos α এবং α = 90°-এ V_o = 0! Semi-Converter-এ V_o কখনোই ঋণাত্মক হয় না।'
      },
      {
        title: '3-Phase Full-Bridge (B6) Controlled Rectifier Complete Ratings',
        problem: 'একটি 3-ফেজ ফুল-ব্রিজ (B6) নিয়ন্ত্রিত রেকটিফায়ার 400 V (line-to-line), 50 Hz সাপ্লাই থেকে I_d = 50 A স্থির ডিসি কারেন্ট সরবরাহ করে। ফায়ারিং অ্যাঙ্গেল α = 30° হলে V_o, P_dc, I_T(avg), I_T(rms), I_line(rms), PIV, ইনপুট PF এবং আউটপুট রিপল ফ্রিকোয়েন্সি নির্ণয় কর।',
        steps: `Given Data:
V_L = 400 V (RMS line-to-line),   f = 50 Hz,   I_d = 50 A,   α = 30°
V_mL = √2 × 400 = 565.69 V

Step 1 (Average Output Voltage & DC Power):
V_o = [[3 V_mL|π]] cos 30° = 1.3505 × 400 × 0.8660
= 540.19 × 0.8660 = ==467.8 V==
P_dc = V_o × I_d = 467.8 × 50 = ==23.39 kW==

Step 2 (SCR & Line Current Ratings):
I_T(avg) = [[I_d|3]] = [[50|3]] = ==16.67 A==
I_T(rms) = [[I_d|√3]] = [[50|1.732]] = ==28.87 A==
I_line(rms) = √([[2|3]]) × I_d = 0.8165 × 50 = ==40.82 A==

Step 3 (PIV, Input Power Factor & Ripple Frequency):
PIV = V_mL = √2 × 400 = ==565.7 V==
PF = [[3|π]] cos 30° = 0.9549 × 0.8660 = ==0.827 (lagging)==
f_ripple = 6 f = 6 × 50 = ==300 Hz==

Answer: V_o = ==467.8 V==, P_dc = ==23.39 kW==, I_T(rms) = ==28.87 A==, I_line = ==40.82 A==, PF = ==0.827==, f_ripple = ==300 Hz==।`,
        shortcut: 'B6 দ্রুত সূত্র: V_o = 1.35 V_L cos α, PF = 0.955 cos α, I_line = 0.8165 I_d, রিপল ফ্রিকোয়েন্সি = 6f!'
      },
      {
        title: '3-Phase Full-Bridge with Source Inductance: Overlap Drop & Angle μ',
        problem: 'একটি 3-ফেজ ফুল-ব্রিজ কনভার্টার 400 V (L-L), 50 Hz সাপ্লাইয়ে প্রতি লাইনে L_s = 1.5 mH সোর্স ইন্ডাক্ট্যান্সসহ যুক্ত। α = 30° এবং স্থির লোড কারেন্ট I_d = 40 A হলে (ক) ওভারল্যাপজনিত ভোল্টেজ ড্রপ ΔV_o, (খ) প্রকৃত আউটপুট ভোল্টেজ V_o, এবং (গ) ওভারল্যাপ অ্যাঙ্গেল μ নির্ণয় কর।',
        steps: `Given Data:
V_L = 400 V,   f = 50 Hz (ω = 2π × 50 = 314.16 rad/s)
L_s = 1.5 mH = 1.5 × 10^−3 H,   I_d = 40 A,   α = 30°
V_mL = 400√2 = 565.69 V

Step 1 (Overlap Voltage Drop ΔV_o):
ΔV_o = [[3 ω L_s|π]] I_d = 6 f L_s I_d
= 6 × 50 × (1.5 × 10^−3) × 40 = ==18.0 V==

Step 2 (Actual Output DC Voltage V_o):
V_o(ideal) = 1.3505 × 400 × cos 30° = 467.82 V
V_o = V_o(ideal) − ΔV_o = 467.82 − 18.0 = ==449.8 V==

Step 3 (Commutation Overlap Angle μ):
cos(α + μ) = cos α − [[2 ω L_s I_d|V_mL]]
= 0.8660 − [[2 × 314.16 × 0.0015 × 40|565.69]]
= 0.8660 − [[37.699|565.69]] = 0.8660 − 0.0666 = 0.7994
α + μ = cos^−1(0.7994) = 36.93°
μ = 36.93° − 30° = ==6.93°==

Answer: ΔV_o = ==18.0 V==, V_o = ==449.8 V==, এবং ওভারল্যাপ কোণ μ = ==6.93°==।`,
        shortcut: 'ভোল্টেজ ড্রপ যাচাই: 3-Ph B6-এ ΔV_o = 6 f L_s I_d — পাই-ওমেগা না বসিয়েই এক সেকেন্ডে! (1-Ph B2-এ = 4 f L_s I_d)।'
      },
      {
        title: '1-Phase AC Voltage Controller: Phase-Angle vs. Integral-Cycle Control',
        problem: 'একটি 230 V, 50 Hz AC সাপ্লাই থেকে একটি 1-ফেজ AC ভোল্টেজ কন্ট্রোলার R = 10 Ω হিটার লোড চালায়। (ক) Phase-Angle কন্ট্রোলে α = 60° হলে V_o,rms ও ইনপুট PF, এবং (খ) Integral-Cycle কন্ট্রোলে 3টি সাইকেল ON ও 2টি সাইকেল OFF রাখলে V_o,rms, লোড পাওয়ার P ও ইনপুট PF নির্ণয় কর।',
        steps: `Given Data:
V_s = 230 V,   R = 10 Ω
(a) Phase-Angle: α = 60° = [[π|3]] rad
(b) Integral-Cycle: n = 3 (ON),   m = 2 (OFF)

Part (a) Phase-Angle Control (α = 60°):
V_o,rms = V_s √([[1|π]] [(π − α) + [[sin 2α|2]]])
= 230 × √([[1|π]] [2.0944 + [[sin 120°|2]]])
= 230 × √([[2.5274|3.1416]]) = 230 × √(0.8045) = 230 × 0.8969 = ==206.3 V==
PF_phase = [[V_o,rms|V_s]] = ==0.897 (lagging)==

Part (b) Integral-Cycle (On-Off) Control (n = 3, m = 2):
Duty factor = [[n|n + m]] = [[3|3 + 2]] = 0.60
V_o,rms = V_s √(0.60) = 230 × 0.7746 = ==178.2 V==
P_load = [[V_o,rms^2|R]] = [[178.16^2|10]] = [[31740|10]] = ==3.174 kW==
PF_integral = √([[n|n + m]]) = √(0.60) = ==0.775==

Answer: Phase-Angle (α=60°): V_o,rms = ==206.3 V==, PF = ==0.897==; Integral-Cycle (3 ON/2 OFF): V_o,rms = ==178.2 V==, P = ==3.174 kW==, PF = ==0.775==।`,
        shortcut: 'যেকোনো R লোডের AC ভোল্টেজ কন্ট্রোলারে ইনপুট PF = V_o,rms / V_s! কোনো অতিরিক্ত ফর্মুলা মুখস্থের দরকার নেই।'
      }
    ],
    setterTraps: [
      'Trap 1 (Full-Bridge R বনাম R-L CCM): R লোডে Full-Bridge সূত্র (V_m/π)(1+cos α), কিন্তু কন্টিনিউয়াস R-L লোডে (2V_m/π)cos α! প্রশ্ন না পড়ে সূত্র বসালেই α = 120° বা 60°-তে সম্পূর্ণ ভুল হবে।',
      'Trap 2 (Line-Commutated Inverter মোড): Full Converter-এ α > 90° হলেই V_o ঋণাত্মক হয়, I_d নয়! I_d সর্বদা একই দিকে প্রবাহিত হয় (SCR ইউনিডাইরেকশনাল), তাই পাওয়ারের দিক উল্টে DC → AC হয়।',
      'Trap 3 (Semi-Converter ও α > 90°): Semi-Converter-এ α > 90° করলেও V_o কখনো নেগেটিভ হয় না — তাই এটি দিয়ে রিজেনারেটিভ ব্রেকিং বা ইনভার্টার অপারেশন অসম্ভব!',
      'Trap 4 (3-Phase α রেফারেন্স পয়েন্ট): 3-Phase রেকটিফায়ারে α গণনা করা হয় ωt = 0° থেকে নয়, বরং প্রাকৃতিক কমিউটেশন পয়েন্ট (ωt = 30° ফেজ ভোল্টেজ রেফারেন্সে) থেকে!',
      'Trap 5 (Overlap Angle-এ রিয়েল লস): Source Inductance (L_s) এর কারণে ভোল্টেজ ড্রপ ΔV_o হলেও এতে কোনো I²R রিয়েল পাওয়ার লস নেই — এটি রিঅ্যাক্টিভ/কমিউটেশন ভোল্টেজ ড্রপ!',
      'Trap 6 (1-Phase বনাম 3-Phase B6 রিপল ও PF): 1-Ph Full-Bridge-এ PF = 0.90 cos α ও রিপল 2f (100 Hz); 3-Ph Full-Bridge (B6)-এ PF = 0.955 cos α ও রিপল 6f (300 Hz) — 0.90 আর 0.955 কখনো গুলিয়ে ফেলো না!'
    ],
    uncommonFramework: 'যেকোনো Rectifier বা AC Controller বিশ্লেষণ প্রশ্নে ৪-ধাপ সমাধান কাঠামো অনুসরণ করো: (১) কন্ডাকশন ইন্টারভাল ও কোন SCR/ডায়োড অন আছে চিহ্নিত করা, (২) গড়/RMS ভোল্টেজের ইন্টিগ্রেশন সীমা লেখা, (৩) Freewheeling বা Overlap থাকলে প্রভাব দেখানো, (৪) Input PF (= CDF × DPF) ও হারমোনিক/রিপল ফ্রিকোয়েন্সি উল্লেখ করা।',
    mcqs: [
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'The average output voltage of a 1-phase half-wave controlled rectifier with a resistive load is:',
        options: ['(V_m / π)(1 + cos α)', '(V_m / 2π)(1 + cos α)', '(2 V_m / π) cos α', '(V_m / 2π) cos α'],
        ans: 1,
        exp: `Formula:
1-Phase Half-Wave (R Load বা R-L + Freewheeling Diode):
V_o = [[1|2π]] ∫(α→π) V_m sin ωt d(ωt) = ==[[V_m|2π]] (1 + cos α)==।`
      },
      {
        examTag: 'PGCB AE 2022',
        tag: 'PGCB AE 2022',
        q: 'Connecting a freewheeling diode across an R-L load in a controlled rectifier does NOT:',
        options: ['Prevent negative load voltage', 'Improve input power factor', 'Make load current more continuous', 'Allow inverter mode operation (α > 90°)'],
        ans: 3,
        exp: `Concept:
ফ্রিহুইলিং ডায়োড আউটপুট ভোল্টেজ নেগেটিভ হতে দেয় না, ইনপুট PF উন্নত করে ও কারেন্ট রিপল কমায়। কিন্তু ভোল্টেজ নেগেটিভ হতে না পারায় এটি ইনভার্টার মোড (DC → AC) প্রতিরোধ করে!
Answer: ==Allow inverter mode operation (α > 90°)==।`
      },
      {
        examTag: 'BPDB AE 2023',
        tag: 'BPDB AE 2023',
        q: 'A 1-phase full-bridge controlled rectifier supplying continuous load current operates as a line-commutated inverter when:',
        options: ['0° < α < 45°', 'α = 0°', '90° < α < 180°', 'α = 90°'],
        ans: 2,
        exp: `Formula:
V_o = [[2 V_m|π]] cos α
Step 1: 90° < α < 180° হলে cos α < 0 ⇒ V_o < 0।
Step 2: কারেন্ট I_d > 0 থাকায় পাওয়ার DC থেকে AC গ্রিডে ফেরত যায় (Inverter Mode)।
Answer: ==90° < α < 180°==।`
      },
      {
        examTag: 'BTCL AE 2021',
        tag: 'BTCL AE 2021',
        q: 'What is the maximum average DC voltage of a 1-phase full-bridge converter fed from 230 V RMS AC?',
        options: ['103.5 V', '146.4 V', '207.1 V', '325.3 V'],
        ans: 2,
        exp: `Formula:
সর্বোচ্চ ভোল্টেজ পাওয়া যায় α = 0°-তে:
V_o,max = [[2 V_m|π]] = [[2√2 V_s|π]] = 0.9003 × V_s
Step 1: 0.9003 × 230 = ==207.1 V==।`
      },
      {
        examTag: 'BUET AE',
        tag: 'BUET AE',
        q: 'For the same firing angle α = 60° and continuous load current, compared to a 1-phase full-converter, a 1-phase semi-converter has:',
        options: ['Lower input power factor', 'Higher input power factor', 'Negative output voltage', 'Four-quadrant capability'],
        ans: 1,
        exp: `Concept:
ফ্রিহুইলিং অবস্থায় সোর্স থেকে কোনো রিঅ্যাক্টিভ কারেন্ট না নেওয়ায় α = 60°-তে:
• Full-Converter PF = 0.90 cos 60° = 0.45
• Semi-Converter PF ≈ 0.827 (অনেক ভালো!)
Answer: ==Higher input power factor==।`
      },
      {
        examTag: 'DESCO / DPDC AE',
        tag: 'DESCO / DPDC AE',
        q: 'In a 1-phase midpoint (M2) controlled converter, the peak inverse voltage (PIV) across each SCR is:',
        options: ['V_m / 2', 'V_m', '2 V_m', '√3 V_m'],
        ans: 2,
        exp: `Concept:
সেন্টার-ট্যাপড (M2) কনভার্টারে প্রতিটি SCR-এর ওপর পূর্ণ সেকেন্ডারি ভোল্টেজ পড়ে, তাই PIV = ==2 V_m== (Full-Bridge B2-এ PIV = V_m)।`
      },
      {
        examTag: 'EGCB / NWPGCL AE',
        tag: 'EGCB / NWPGCL AE',
        q: 'For a 3-phase full-bridge (B6) controlled rectifier on a 50 Hz supply, each SCR conducts for _____ and the output ripple frequency is _____.',
        options: ['180°, 150 Hz', '120°, 300 Hz', '60°, 300 Hz', '120°, 150 Hz'],
        ans: 1,
        exp: `Concept:
3-Phase Full-Bridge (B6)-এ:
• মোট SCR: 6টি (একসাথে 2টি কন্ডাক্ট করে)
• প্রতিটি SCR কন্ডাক্ট করে: 360° / 3 = ==120°==
• রিপল ফ্রিকোয়েন্সি: 6 × 50 Hz = ==300 Hz==।`
      },
      {
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        q: 'A 3-phase full-bridge (B6) converter is fed from a 400 V line-to-line AC supply. At α = 60° (CCM), its average DC output voltage is approximately:',
        options: ['270 V', '312 V', '468 V', '540 V'],
        ans: 0,
        exp: `Formula:
V_o = [[3 V_mL|π]] cos α = 1.35 V_L cos α
Step 1: V_o = 1.35 × 400 × cos 60° = 540 × 0.5 = ==270 V==।`
      },
      {
        examTag: 'BCS Tech Written',
        tag: 'BCS Tech Written',
        q: 'In a 3-phase full-bridge rectifier supplying constant current I_d with source inductance L_s per phase, the average voltage drop due to commutation overlap is:',
        options: ['ω L_s I_d / π', '2 ω L_s I_d / π', '3 ω L_s I_d / π', '6 ω L_s I_d / π'],
        ans: 2,
        exp: `Formula:
3-Phase B6-এ প্রতি π/3 কোণে (ফ্রিকোয়েন্সি 6f) কমিউটেশন হয়:
ΔV_o = 6 f L_s I_d = ==[[3 ω L_s|π]] I_d==।`
      },
      {
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        q: 'The effect of source inductance (overlap angle μ) on a phase-controlled rectifier is to:',
        options: ['Increase DC output voltage', 'Reduce DC output voltage without causing real power loss', 'Cause I²R heating inside L_s', 'Eliminate output harmonics completely'],
        ans: 1,
        exp: `Concept:
ইন্ডাক্টিভ ওভারল্যাপের ফলে V_o কমে (ΔV_o = 3ωL_s I_d / π), যা ভার্চুয়াল রেজিস্ট্যান্সের মতো কাজ করে, তবে আদর্শ ইন্ডাক্টরে কোনো রিয়েল পাওয়ার লস হয় না!
Answer: ==Reduce DC output voltage without causing real power loss==।`
      },
      {
        examTag: 'BUET / BPDB AE',
        tag: 'BUET / BPDB AE',
        q: 'The true input power factor of a converter drawing non-sinusoidal line current is given by:',
        options: ['cos φ_1', 'CDF × cos φ_1', 'CDF / cos φ_1', 'THD × cos φ_1'],
        ans: 1,
        exp: `Formula:
True Input PF = [[I_s1|I_s]] × cos φ_1 = ==CDF × cos φ_1== = [[cos φ_1|√(1 + THD^2)]]।`
      },
      {
        examTag: 'NESCO AE',
        tag: 'NESCO AE',
        q: 'What is the input power factor of a 3-phase full-bridge (B6) controlled rectifier (CCM) at firing angle α?',
        options: ['0.90 cos α', '(3 / π) cos α ≈ 0.955 cos α', 'cos(α / 2)', '(2 / π) cos α'],
        ans: 1,
        exp: `Formula:
3-Phase B6-এ লাইন কারেন্ট 120° কোয়াসি-স্কয়ার ওয়েভ হওয়ায় CDF = [[3|π]] ≈ 0.955।
তাই PF = ==[[3|π]] cos α ≈ 0.955 cos α==।`
      },
      {
        examTag: 'BREB AE',
        tag: 'BREB AE',
        q: 'In a 3-phase dual converter operating in circulating current mode, the firing angles α_1 and α_2 satisfy:',
        options: ['α_1 = α_2', 'α_1 − α_2 = 90°', 'α_1 + α_2 = 180°', 'α_1 + α_2 = 360°'],
        ans: 2,
        exp: `Formula:
দুটি কনভার্টারের গড় DC ভোল্টেজ সমান ও বিপরীত হতে (V_o1 + V_o2 = 0):
cos α_1 + cos α_2 = 0  ⇒  ==α_1 + α_2 = 180°==।`
      },
      {
        examTag: 'BCS Tech MCQ',
        tag: 'BCS Tech MCQ',
        q: 'In a 1-phase full-bridge converter supplying a constant 30 A DC load, the RMS current rating of each SCR is:',
        options: ['15 A', '21.2 A', '30 A', '10 A'],
        ans: 1,
        exp: `Formula:
প্রতি জোড়া SCR অর্ধ-সাইকেল (180°) করে I_d = 30 A বহন করে:
I_T(rms) = [[I_d|√2]] = [[30|1.4142]] = ==21.2 A==।`
      },
      {
        examTag: 'APSCL / NWPGCL AE',
        tag: 'APSCL / NWPGCL AE',
        q: 'A 1-phase AC voltage controller uses integral-cycle control with 4 cycles ON and 6 cycles OFF across a resistive load connected to 220 V AC. What is the RMS output voltage?',
        options: ['88 V', '110 V', '139.1 V', '176 V'],
        ans: 2,
        exp: `Formula:
V_o,rms = V_s √([[n|n + m]])
Step 1: V_o,rms = 220 × √([[4|4 + 6]]) = 220 × √(0.4)
= 220 × 0.6325 = ==139.1 V==।`
      },
      {
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        q: 'Which control technique in an AC voltage controller produces minimal radio-frequency interference (RFI)?',
        options: ['Phase-angle control at α = 90°', 'Integral-cycle (On-Off) control at zero crossing', 'PWM chopping at 20 kHz', 'Half-wave control'],
        ans: 1,
        exp: `Concept:
Integral-Cycle কন্ট্রোলে সাপ্লাই ভোল্টেজের জিরো-ক্রসিংয়ে সুইচ অন ও অফ করা হয়, ফলে হঠাৎ ভোল্টেজ জাম্প ও RF ইন্টারফেয়ারেন্স তৈরি হয় না।
Answer: ==Integral-cycle (On-Off) control at zero crossing==।`
      },
      {
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        q: 'The average output voltage of a 1-phase full-bridge converter with R-L load is (V_m/π)(1 + cos α) when it is a:',
        options: ['Full converter in CCM', 'Semi-converter', 'Half-wave converter', '3-phase M3 converter'],
        ans: 1,
        exp: `Formula:
• Full Converter (CCM): (2 V_m / π) cos α
• Semi-Converter (ও R load Full-Bridge): ==(V_m / π)(1 + cos α)==।`
      },
      {
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        q: 'In a 3-phase full-bridge inverter mode rectifier, commutation failure near α = 180° happens if:',
        options: ['α + μ < 90°', 'α + μ + γ > 180°', 'I_d = 0', 'L_s = 0'],
        ans: 1,
        exp: `Concept:
SCR নিরাপদে বন্ধ হতে টার্ন-অফ মার্জিন অ্যাঙ্গেল γ = ω t_q বজায় রাখতে হয়। যদি α + μ + γ > 180° হয়, তবে আউটগোয়িং SCR বন্ধ হওয়ার আগেই ভোল্টেজ পোলারিটি উল্টে গিয়ে কমিউটেশন ফেইল করে।
Answer: ==α + μ + γ > 180°==।`
      },
      {
        examTag: 'BUET AE',
        tag: 'BUET AE',
        q: 'In a 1-phase half-wave rectifier, the primary disadvantage with respect to the supply transformer is:',
        options: ['Zero copper loss', 'DC component in secondary current causing core saturation', 'Doubled output frequency', 'Eliminated ripple'],
        ans: 1,
        exp: `Concept:
হাফ-ওয়েভ কনভার্টারে কারেন্ট কেবল একদিকে প্রবাহিত হওয়ায় এতে DC কম্পোনেন্ট থাকে, যা ট্রান্সফরমারের কোরকে ম্যাগনেটাইজ ও স্যাচুরেটেড করে এবং লস বাড়ায়।
Answer: ==DC component in secondary current causing core saturation==।`
      },
      {
        examTag: 'BPDB / WZPDCL AE',
        tag: 'BPDB / WZPDCL AE',
        q: 'In a 3-phase half-wave (M3) rectifier, the firing angle α is measured from:',
        options: ['ωt = 0° of phase voltage', 'ωt = 30° (natural commutation point)', 'ωt = 60°', 'ωt = 90°'],
        ans: 1,
        exp: `Concept:
৩-ফেজ M3 ও B6 কনভার্টারে প্রতিটি ফেজ ভোল্টেজ অন্যটির তুলনায় ωt = 30°-এ সর্বোচ্চ হতে শুরু করে — এটাই প্রাকৃতিক কমিউটেশন পয়েন্ট, যেখান থেকে α = 0° গণনা করা হয়!
Answer: ==ωt = 30° (natural commutation point)==।`
      }
    ],
    written: [
      {
        q: '1-Phase Full-Bridge Controlled Rectifier (Continuous R-L Load)-এর চিত্রসহ গড় আউটপুট ভোল্টেজ V_o = (2V_m/π) cos α প্রতিপাদন কর। কীভাবে এটি α < 90°-তে Rectifier এবং α > 90°-তে Line-Commutated Inverter হিসেবে কাজ করে ব্যাখ্যা কর।',
        marks: 10,
        diagram: 'fig-pe-controlled-rect',
        diagramCaption: '1-Phase Full-Bridge Controlled Rectifier Circuit & Continuous Output Voltage Waveform',
        framework: '1) সার্কিট ও T1-T2 / T3-T4 কন্ডাকশন ব্যাখ্যা → 2) α থেকে π+α ইন্টিগ্রেশন করে V_o সূত্র প্রতিপাদন → 3) Q1 Rectifier (P > 0) বনাম Q4 Inverter (P < 0) বিশ্লেষণ।',
        modelAnswer: `Step 1 (Operating Sequence in CCM):
ধনাত্মক অর্ধ-সাইকেলে ωt = α-তে T_1 ও T_2 ট্রিগার করলে লোডে v_o = +v_s প্রয়োগ হয়। উচ্চ ইন্ডাক্ট্যান্সের কারণে কারেন্ট I_d স্থির থাকে এবং T_1, T_2 পুরো α থেকে π + α পর্যন্ত চালু থাকে। ωt = π + α-তে T_3 ও T_4 ট্রিগার করলে T_1, T_2 প্রাকৃতিকভাবে বন্ধ হয় ও পরবর্তী অর্ধ-সাইকেল চলে।

Step 2 (Integration for Average Output Voltage V_o):
V_o = [[1|π]] ∫(α→π+α) V_m sin(ωt) d(ωt)
= [[V_m|π]] [−cos(ωt)] (α থেকে π + α)
= [[V_m|π]] [−cos(π + α) + cos α]
যেহেতু cos(π + α) = −cos α:
V_o = [[V_m|π]] [cos α + cos α] = ==[[2 V_m|π]] cos α==

Step 3 (Rectifier vs Inverter Mode):
• Rectifier Mode (0° ≤ α < 90°): cos α > 0 ⇒ V_o > 0 এবং I_d > 0। পাওয়ার P = V_o I_d > 0 (AC সোর্স → DC লোড)। এটি 1st Quadrant অপারেশন।
• Line-Commutated Inverter Mode (90° < α ≤ 180°): cos α < 0 ⇒ V_o < 0, অথচ SCR ইউনিডাইরেকশনাল হওয়ায় I_d > 0 থাকে। ফলে P = V_o I_d < 0 — একটি DC সোর্স (যেমন রিজেনারেটিভ মোটর/সোলার ব্যাংক) থেকে পাওয়ার AC গ্রিডে ফেরত যায়! (কমিউটেশন রক্ষায় বাস্তবে α_max ≈ 160° রাখা হয়)।

Answer: V_o = ==[[2 V_m|π]] cos α== এবং α = 90° হলো Rectifier ও Inverter মোডের সীমানারেখা।`
      },
      {
        q: 'একটি 1-Phase Full-Bridge Converter-এ Freewheeling Diode যোগ করলে অথবা এটিকে Semi-Converter-এ রূপান্তর করলে (ক) আউটপুট ভোল্টেজ ও (খ) ইনপুট পাওয়ার ফ্যাক্টরের কী পরিবর্তন ঘটে? α = 60° ও 230 V AC (CCM) এর জন্য গাণিতিকভাবে প্রমাণ কর।',
        marks: 10,
        framework: '1) দুটি ক্ষেত্রেই ভোল্টেজ সমীকরণ তুলনা → 2) α = 60°-তে V_o ও PF গাণিতিক হিসাব → 3) রিঅ্যাক্টিভ পাওয়ার ও ট্রেড-অফ (ইনভার্টার মোড হারানো)।',
        modelAnswer: `Given Data:
V_s = 230 V,   V_m = 230√2 = 325.27 V,   α = 60° = [[π|3]] rad

Step 1 (Full-Bridge Converter without Freewheeling — CCM):
V_o(full) = [[2 V_m|π]] cos 60° = 0.9003 × 230 × 0.5 = ==103.54 V==
PF(full) = [[2√2|π]] cos 60° = 0.9003 × 0.5 = ==0.450 (lagging)==

Step 2 (Semi-Converter / Full-Bridge with Freewheeling Diode):
ωt = π-তে ভোল্টেজ নেগেটিভ হলেই ফ্রিহুইলিং পাথ চালু হয়ে আউটপুটকে ০ V-এ ক্ল্যাম্প করে।
V_o(semi) = [[V_m|π]] (1 + cos 60°) = [[325.27|π]] × 1.5 = ==155.30 V==
সাপ্লাই কারেন্ট কেবল α থেকে π পর্যন্ত (মোট π − α) প্রবাহিত হয়, ফলে:
PF(semi) = [[√2 (1 + cos α)|√(π (π − α))]]
= [[1.4142 × 1.5|√(π × 2π/3)]] = [[2.1213|2.5651]] = ==0.827 (lagging)==

Step 3 (Comparison & Engineering Trade-off):
• একই α = 60°-তে আউটপুট ভোল্টেজ 103.54 V থেকে বেড়ে ==155.30 V== (50% বৃদ্ধি)।
• ইনপুট পাওয়ার ফ্যাক্টর 0.450 থেকে বেড়ে ==0.827== (প্রায় 84% উন্নতি!) এবং রিঅ্যাক্টিভ পাওয়ার ব্যাপক হ্রাস পায়।
• সীমাবদ্ধতা: আউটপুট নেগেটিভ হতে পারে না, তাই রিজেনারেটিভ ইনভার্টার মোড (4th Quadrant) আর সম্ভব নয়।

Answer: ফ্রিহুইলিং/সেমি-কনভার্টার একই ফায়ারিং অ্যাঙ্গেলে অনেক বেশি V_o এবং প্রায় দ্বিগুণ ভালো ==PF = 0.827== প্রদান করে।`
      },
      {
        q: 'একটি 3-Phase Full-Bridge (B6) কনভার্টার 415 V (L-L), 50 Hz সাপ্লাই থেকে I_d = 60 A স্থির কারেন্ট সরবরাহ করছে। প্রতি ফেজে সোর্স ইন্ডাক্ট্যান্স L_s = 1.2 mH এবং ফায়ারিং অ্যাঙ্গেল α = 45° হলে: (ক) আদর্শ V_o, (খ) ওভারল্যাপ ড্রপ ΔV_o ও প্রকৃত V_o, (গ) ওভারল্যাপ অ্যাঙ্গেল μ, এবং (ঘ) ডেলিভারকৃত DC পাওয়ার নির্ণয় কর।',
        marks: 10,
        framework: 'Given Data → (ক) 1.35 V_L cos α → (খ) 6 f L_s I_d → (গ) cos(α+μ) সূত্র → (ঘ) P_dc = V_o I_d।',
        modelAnswer: `Given Data:
V_L = 415 V,   f = 50 Hz (ω = 314.16 rad/s),   L_s = 1.2 mH,   I_d = 60 A,   α = 45°
V_mL = 415√2 = 586.90 V

Part (a) Ideal Average DC Voltage (Ignoring L_s):
V_o(ideal) = [[3 V_mL|π]] cos 45° = 1.3505 × 415 × 0.7071 = ==396.3 V==

Part (b) Overlap Voltage Drop & Actual DC Voltage:
ΔV_o = [[3 ω L_s|π]] I_d = 6 f L_s I_d
= 6 × 50 × (1.2 × 10^−3) × 60 = ==21.6 V==
V_o(actual) = 396.3 − 21.6 = ==374.7 V==

Part (c) Commutation Overlap Angle μ:
cos(α + μ) = cos 45° − [[2 ω L_s I_d|V_mL]]
= 0.7071 − [[2 × 314.16 × 0.0012 × 60|586.90]]
= 0.7071 − [[45.239|586.90]] = 0.7071 − 0.0771 = 0.6300
α + μ = cos^−1(0.6300) = 50.95°
μ = 50.95° − 45° = ==5.95°==

Part (d) Actual DC Power Delivered:
P_dc = V_o(actual) × I_d = 374.7 × 60 = ==22.48 kW==

Answer: V_o(ideal) = ==396.3 V==, ΔV_o = ==21.6 V==, V_o(actual) = ==374.7 V==, μ = ==5.95°==, P_dc = ==22.48 kW==।`
      },
      {
        q: 'AC Voltage Controller-এ Phase-Angle Control এবং Integral-Cycle (On-Off) Control-এর তুলনা কর। একটি 220 V, 50 Hz AC সাপ্লাই থেকে R = 11 Ω লোডে 50% পাওয়ার সরবরাহ করতে উভয় পদ্ধতিতে প্রয়োজনীয় কন্ট্রোল প্যারামিটার (Integral n:m অনুপাত ও Phase-Angle α-এর সমীকরণ) এবং ইনপুট পাওয়ার ফ্যাক্টর নির্ণয় কর।',
        marks: 10,
        framework: '1) দুটি পদ্ধতির মূলনীতি ও EMI/হারমোনিক তুলনা → 2) 50% পাওয়ারের শর্ত → 3) Integral-Cycle n:m ও PF → 4) Phase-Angle α = 90° যাচাই ও PF।',
        modelAnswer: `Given Data:
V_s = 220 V,   R = 11 Ω,   P_max = [[220^2|11]] = 4400 W
প্রয়োজনীয় লোড পাওয়ার: P_o = 50% × 4400 = ==2200 W==

Step 1 (Integral-Cycle Control):
P_o = P_max × [[n|n + m]]  ⇒  [[n|n + m]] = 0.5
সুতরাং ==n = m== (যেমন 1 cycle ON, 1 cycle OFF অথবা 5 cycles ON, 5 cycles OFF)।
V_o,rms = 220 × √(0.5) = ==155.6 V==
PF_integral = √([[n|n + m]]) = √(0.5) = ==0.707==

Step 2 (Phase-Angle Control):
P_o = [[P_max|π]] [(π − α) + [[sin 2α|2]]] = 0.5 P_max
α = 90° ([[π|2]] rad) বসালে:
[[1|π]] [(π − [[π|2]]) + [[sin 180°|2]]] = [[1|π]] × [[π|2]] = 0.5 (হুবহু মিলে যায়!)
সুতরাং ==α = 90°==, V_o,rms = 220 × √(0.5) = ==155.6 V==
PF_phase = [[V_o,rms|V_s]] = ==0.707 (lagging)==

Step 3 (Engineering Comparison):
• Integral-Cycle: জিরো-ক্রসিং সুইচিং হওয়ায় কোনো RF স্পাইক/EMI নেই (ইলেকট্রিক ফার্নেস/হিটারে সেরা); তবে সাব-হারমোনিক ও লাইট ফ্লিকার সৃষ্টি করে।
• Phase-Angle: তাৎক্ষণিক দ্রুত নিয়ন্ত্রণ দেয় (লাইট ডিমার ও মোটর সফট-স্টার্টারে সেরা); তবে উচ্চ ফ্রিকোয়েন্সি হারমোনিক ও EMI বেশি।

Answer: ৫০% পাওয়ারে উভয় পদ্ধতিতেই V_o,rms = ==155.6 V== ও PF = ==0.707== (Integral: ==n = m==; Phase-Angle: ==α = 90°==)।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: DC-DC Choppers, Inverters, Cycloconverters, SMPS/UPS & Master Vault
  // =========================================================================
  {
    id: 'eee-el-ch10-choppers-inverters-drives',
    title: 'Chapter 10: DC-DC Choppers (Buck/Boost/Buck-Boost), Inverters (1-Ph/3-Ph/SPWM), Cycloconverters, SMPS/UPS & BCS Electronics/PE Master Vault',
    textbook: 'M.H. Rashid (Ch. 5, 6 & 9: DC-DC Converters, Inverters & Drives) • Daniel W. Hart (Ch. 6–8) • Ned Mohan (Ch. 7–8) • P.S. Bimbhra • BCS Technical Paper I & II Master Vault',
    basicsBn: 'আধুনিক পাওয়ার ইলেকট্রনিক্সের সবচেয়ে দ্রুত বর্ধনশীল অধ্যায় এটি—সোলার ইনভার্টার, ইলেকট্রিক ভেহিকল (EV), SMPS ল্যাপটপ/ফোন চার্জার, অনলাইন UPS এবং ভ্যারিয়েবল ফ্রিকোয়েন্সি ড্রাইভ (VFD) সবই এর ওপর দাঁড়িয়ে। BCS Technical EEE Written, BUET, BTCL, Bangladesh Bank AE ও PGCB/BPDB AE পরীক্ষায় **Buck/Boost/Buck-Boost Chopper** (`V_o = D V_s`, `V_s/(1−D)`, `−DV_s/(1−D)`), ইন্ডাক্টর ও ক্যাপাসিটর রিপল (`ΔI_L, ΔV_C`), CCM/DCM বাউন্ডারি, Class A–E / 4-Quadrant DC ড্রাইভ, **1-Phase Full-Bridge Inverter (`V_o1,rms = 0.90 V_s`, `THD = 48.3%`)**, **3-Phase VSI `180°` বনাম `120°` মোড**, **SPWM (`m_a, m_f`)**, Selective Harmonic Elimination, Cycloconverter এবং SMPS/UPS থেকে সর্বাধিক প্রশ্ন আসে। অধ্যায়ের শেষে রয়েছে **Electronics + PE 10-Year Master Blueprint Vault**!',
    sections: [
      {
        heading: 'DC-DC Choppers: Buck, Boost, Buck-Boost, Cuk/SEPIC & Ripple/CCM Design',
        body: 'স্থির DC থেকে পরিবর্তনশীল DC ভোল্টেজ তৈরির হাই-ফ্রিকোয়েন্সি সুইচড-মোড কনভার্টারকে **DC-DC Chopper** বা **Switch-Mode DC-DC Converter** বলে। ডিউটি সাইকেল `D = [[T_on|T]] = f_s T_on` (`0 ≤ D ≤ 1`) পরিবর্তন করে দক্ষতা ৯০%–৯৮%-এ আউটপুট ভোল্টেজ নিয়ন্ত্রণ করা যায়।',
        diagram: 'fig-pe-chopper-inv',
        diagramCaption: 'Buck DC-DC Chopper (V_o = D·V_s) & 1-Phase Full-Bridge Inverter Square-Wave Output',
        bullets: [
          '**Step-Down (Buck) Converter:** আউটপুট সর্বদা ইনপুটের চেয়ে কম (`V_o = D V_s`)। ইন্ডাক্টর কারেন্ট রিপল **`ΔI_L = [[V_o (1 − D)|f_s L]] = [[V_s D (1 − D)|f_s L]]`** এবং আউটপুট ক্যাপাসিটর ভোল্টেজ রিপল **`ΔV_o = [[ΔI_L|8 f_s C]] = [[V_o (1 − D)|8 L C f_s^2]]`**। (CCM-এ থাকার শর্ত: `L > L_crit = [[(1 − D) R|2 f_s]]`)।',
          '**Step-Up (Boost) Converter:** আউটপুট সর্বদা ইনপুটের চেয়ে বেশি বা সমান (`V_o = [[V_s|1 − D]]`, `I_s = [[I_o|1 − D]]`)। ইন্ডাক্টর কারেন্ট রিপল **`ΔI_L = [[D V_s|f_s L]]`** এবং ক্যাপাসিটর ভোল্টেজ রিপল **`ΔV_o = [[I_o D|f_s C]]`**। CCM বাউন্ডারি: `L_crit = [[D (1 − D)^2 R|2 f_s]]`। (সতর্কতা: প্যারাসিটিক রেজিস্ট্যান্সের কারণে বাস্তবে `D` প্রায় `0.8–0.85`-এর ওপরে নিলে ভোল্টেজ বাড়ার বদলে উল্টো কমে!)।',
          '**Buck-Boost (Inverting) Converter:** আউটপুট পোলারিটি **উল্টো (Negative)** এবং এর মান ইনপুটের চেয়ে কম বা বেশি দুটোই হতে পারে: **`V_o = −[[D|1 − D]] V_s`** (`D < 0.5` ⇒ Buck, `D > 0.5` ⇒ Boost)। ইন্ডাক্টর রিপল `ΔI_L = [[D V_s|f_s L]]`, ভোল্টেজ রিপল `ΔV_o = [[I_o D|f_s C]]`, `L_crit = [[(1 − D)^2 R|2 f_s]]`।',
          '**Cuk ও SEPIC Converter (কন্টিনিউয়াস পোর্ট কারেন্ট):** **Cuk Converter**-এ আউটপুট উল্টো (`−[[D|1−D]] V_s`), কিন্তু ইনপুট ও আউটপুট উভয় দিকেই ইন্ডাক্টর থাকায় **দুই পাশেই কন্টিনিউয়াস রিপল-মুক্ত কারেন্ট** পাওয়া যায়! **SEPIC**-এ আউটপুট পোলারিটি ধনাত্মক (`+[[D|1−D]] V_s`)।',
          '**CCM বনাম DCM মোড:** **Continuous Conduction Mode (CCM)**-এ ইন্ডাক্টর কারেন্ট কখনোই শূন্য হয় না এবং `V_o/V_s` কেবল `D`-এর ওপর নির্ভরশীল। **Discontinuous Conduction Mode (DCM)**-এ কারেন্ট প্রতি সাইকেলে কিছু সময় শূন্যে থাকে এবং `V_o/V_s` লোড রেজিস্ট্যান্স `R`-এর ওপরও নির্ভরশীল হয়ে পড়ে।',
          '**ভোল্ট-সেকেন্ড ব্যালেন্স নীতি (Volt-Second Balance — BUET Written Key!):** স্ট্যাডি-স্টেটে যেকোনো ইন্ডাক্টরের এক পূর্ণ সুইচিং সাইকেলে গড় ভোল্টেজ শূন্য (`∫_0^T v_L dt = 0`)। এই একটি নীতি থেকেই Buck, Boost ও Buck-Boost-এর ভোল্টেজ-গেইন সূত্র ২ লাইনে প্রতিপাদন করা যায়!'
        ]
      },
      {
        heading: 'Chopper Quadrant Classification (Class A–E) & DC Motor Drive Control',
        body: 'DC মোটরের গতি নিয়ন্ত্রণ ও রিজেনারেটিভ ব্রেকিংয়ের জন্য চপারকে ভোল্টেজ (`V_o`) এবং কারেন্ট (`I_o`) এর চিহ্ন অনুযায়ী ৫টি ক্লাসে ভাগ করা হয় (Rashid Standard)।',
        bullets: [
          '**কন্ট্রোল কৌশল (TRC — Time Ratio Control):** (১) **Constant Frequency (PWM):** `T` স্থির, `T_on` পরিবর্তন করা হয় — ফিল্টার ডিজাইন সহজ হওয়ায় সর্বাধিক ব্যবহৃত! (২) **Variable Frequency (FM):** `T_on` স্থির রেখে `T` পরিবর্তন করা হয় — বড় রিপল ও অডিও নয়েজ তৈরি করে। (৩) **CLC (Current-Limit Control):** `I_min` ও `I_max` ব্যান্ডের মধ্যে হিস্টেরেসিস সুইচিং।',
          '**Class A (First-Quadrant Chopper):** `V_o > 0, I_o > 0` — কেবল ফরোয়ার্ড মোটরিং (পাওয়ার সোর্স → মোটর)। এটি একটি Buck চপার।',
          '**Class B (Second-Quadrant Chopper):** `V_o > 0, I_o < 0` — কেবল **Regenerative Braking** (মোটরের ব্যাক-EMF থেকে পাওয়ার ব্যাটারি/সোর্সে ফেরত যায়)। এটি একটি Boost চপার।',
          '**Class C (Two-Quadrant Type-A):** `V_o > 0`, কিন্তু `I_o` ধনাত্মক ও ঋণাত্মক উভয়ই (**Q1 + Q2**: ফরোয়ার্ড মোটরিং + রিজেনারেটিভ ব্রেকিং)। EV ও ট্রেনে ব্যাপক ব্যবহৃত!',
          '**Class D (Two-Quadrant Type-B):** `I_o > 0`, কিন্তু `V_o` ধনাত্মক ও ঋণাত্মক উভয়ই (**Q1 + Q4**: ফরোয়ার্ড মোটরিং + রিভার্স রিজেনারেটিভ ব্রেকিং)।',
          '**Class E (Four-Quadrant Chopper — Full H-Bridge):** `V_o` এবং `I_o` উভয়ই ধনাত্মক ও ঋণাত্মক হতে পারে (**Q1, Q2, Q3, Q4**)। পূর্ণ ফরোয়ার্ড/রিভার্স মোটরিং ও উভয় দিকের রিজেনারেটিভ ব্রেকিং দেয়!'
        ]
      },
      {
        heading: 'Inverters (VSI vs. CSI): 1-Phase Half-Bridge & Full-Bridge Square-Wave Inverters',
        body: 'স্থির DC ভোল্টেজ/কারেন্ট থেকে নির্দিষ্ট বা পরিবর্তনশীল ভোল্টেজ ও ফ্রিকোয়েন্সির AC আউটপুট তৈরির কনভার্টারই **Inverter**। ইনপুট উৎসের ভিত্তিতে এটি দুই প্রকার: **Voltage-Source Inverter (VSI)** (বড় শান্ট ক্যাপাসিটরসহ স্থির DC ভোল্টেজ ইনপুট) এবং **Current-Source Inverter (CSI)** (বড় সিরিজ ইন্ডাক্টরসহ স্থির DC কারেন্ট ইনপুট)।',
        bullets: [
          '**1-Phase Half-Bridge VSI:** ইনপুটে স্প্লিট সাপ্লাই (`+V_s/2` ও `−V_s/2`) ও ২টি সুইচ লাগে। আউটপুট স্কয়ার-ওয়েভ পিক `±V_s/2` এবং RMS ভোল্টেজ **`V_o,rms = [[V_s|2]]`**। ফান্ডামেন্টাল RMS ভোল্টেজ: **`V_o1,rms = [[2 V_s|π √2]] = 0.45 V_s`**।',
          '**1-Phase Full-Bridge (H-Bridge) VSI (সর্বাধিক ব্যবহৃত!):** ৪টি সুইচ ও ৪টি অ্যান্টি-প্যারালাল ফ্রিহুইলিং ডায়োড থাকে (ইন্ডাক্টিভ লোডের রিঅ্যাক্টিভ কারেন্ট ফেরত নিতে ডায়োড অপরিহার্য!)। আউটপুট পিক `±V_s` এবং RMS ভোল্টেজ **`V_o,rms = V_s`**।',
          '**1-Phase Full-Bridge ফুরিয়ার সিরিজ (BUET Guaranteed!):** `v_o(t) = ∑(n=1,3,5...∞) [[4 V_s|n π]] sin(n ω t)`। সুতরাং ফান্ডামেন্টাল RMS ভোল্টেজ: **`V_o1,rms = [[4 V_s|π √2]] = [[2 √2|π]] V_s = 0.90 V_s`**! (Half-Bridge-এর ঠিক দ্বিগুণ!)।',
          '**স্কয়ার-ওয়েভ ইনভার্টারের THD ও হারমোনিক ফ্যাক্টর:** n-তম বিজোড় হারমোনিকের আপেক্ষিক মান `HF_n = [[V_on|V_o1]] = [[1|n]]` (`HF_3 = 33.3%`, `HF_5 = 20%`, `HF_7 = 14.3%`)। মোট **`THD = √([[V_o,rms^2 − V_o1,rms^2|V_o1,rms^2]]) = √([[π^2|8]] − 1) = 0.4834 = 48.34%`**!',
          '**ডিসটর্শন ফ্যাক্টর (DF):** লো-অর্ডার হারমোনিক (বিশেষত ৩য়) মোটরে বেশি ক্ষতি করে বলে প্রতিটি হারমোনিককে `n^2` দিয়ে ভাগ করে DF হিসাব করা হয়: `DF = [[1|V_o1]] √(∑ [ [[V_on|n^2]] ]^2)`। স্কয়ার ওয়েভে `DF ≈ 12.1%`।',
          '**VSI বনাম CSI:** VSI-তে লোড ভোল্টেজ ওয়েভ লোডের ওপর নির্ভর করে না (কারেন্ট নির্ভর করে), এতে শর্ট-সার্কিট/শুট-থ্রু ঝুঁকি আছে এবং লো-পাওয়ার থেকে মেগাওয়াট ড্রাইভে সর্বাধিক ব্যবহৃত। CSI-তে লোড কারেন্ট নির্দিষ্ট, স্বাভাবিক ওভারলোড/শর্ট-সার্কিট সুরক্ষা থাকে এবং বিশাল MW ইন্ডাস্ট্রিয়াল মোটরে ব্যবহৃত হয়।'
        ]
      },
      {
        heading: '3-Phase Bridge VSI: 180° Conduction Mode vs. 120° Conduction Mode',
        body: 'তিন-ফেজ AC মোটর (VFD), সোলার গ্রিড ইনভার্টার ও EV ড্রাইভে ৬-সুইচবিশিষ্ট 3-Phase Bridge VSI ব্যবহৃত হয়। এর দুটি ক্ল্যাসিক স্কয়ার-ওয়েভ অপারেশন মোড হলো **`180°` Conduction Mode** এবং **`120°` Conduction Mode**।',
        bullets: [
          '**`180°` Conduction Mode (একসাথে ৩টি সুইচ ON!):** প্রতিটি সুইচ `180°` কন্ডাক্ট করে এবং প্রতি `60°` অন্তর একটি সুইচ বদলায়। এক লেগের ওপরের ও নিচের সুইচ একই মুহূর্তে সুইচ করলে **Shoot-Through Short-Circuit** ঘটার ঝুঁকি থাকে (তাই সামান্য Dead-Time রাখা বাধ্যতামূলক!)।',
          '**`180°` মোড ভোল্টেজ সূত্র (স্টার-কানেক্টেড ব্যালান্সড লোড):** লাইন ভোল্টেজ **`6-step` কোয়াসি-স্কয়ার ওয়েভ** (`120°` প্রশস্ত, `+V_s, 0, −V_s`) ⇒ **`V_L,rms = √([[2|3]]) V_s = 0.8165 V_s`**, **`V_L1,rms = [[√6|π]] V_s = 0.780 V_s`**। ফেজ ভোল্টেজ `3-step` (`±[[2|3]]V_s, ±[[1|3]]V_s`) ⇒ **`V_ph,rms = [[√2|3]] V_s = 0.4714 V_s`**।',
          '**`120°` Conduction Mode (একসাথে ২টি সুইচ ON!):** প্রতিটি সুইচ `120°` কন্ডাক্ট করে এবং একই লেগের দুটি সুইচের মাঝে **`60°` ডেড-টাইম** থাকে, ফলে **Shoot-Through ঝুঁকি নেই**! তবে একসময় একটি ফেজ ফ্লোটিং (অব্যবহৃত) থাকে।',
          '**`120°` মোড ভোল্টেজ সূত্র (স্টার-কানেক্টেড লোড):** ফেজ ভোল্টেজ কোয়াসি-স্কয়ার (`±V_s/2, 0`) ⇒ **`V_ph,rms = [[V_s|√6]] = 0.4082 V_s`**। লাইন ভোল্টেজ `V_L,rms = √3 V_ph,rms = [[V_s|√2]] = 0.7071 V_s`! (দেখা যায় `180°` মোডে `120°` মোডের তুলনায় **বেশি আউটপুট ভোল্টেজ ও পাওয়ার** পাওয়া যায়!)।',
          '**৩-ফেজ ইনভার্টারে ট্রিপ্লেন হারমোনিক অনুপস্থিত:** ব্যালান্সড ৩-ফেজ লাইন ভোল্টেজে `3, 9, 15, ...` তম (Triplen) হারমোনিক সম্পূর্ণ বাতিল হয়ে যায়! তাই প্রথম ক্ষতিকর হারমোনিক হলো **৫ম (`5f`) ও ৭ম (`7f`)** এবং `THD = 31.1%` (1-Ph-এর `48.3%` অপেক্ষা অনেক ভালো!)।',
          '**পাওয়ার অনুপাত (`180°` বনাম `120°`):** একই `V_s` ও একই ব্যালান্সড স্টার রেজিস্ট্যান্স `R_ph`-এ `P_180 = [[3 V_ph,180^2|R]] = [[2 V_s^2|3 R]]` এবং `P_120 = [[3 V_ph,120^2|R]] = [[V_s^2|2 R]]` ⇒ **`[[P_180|P_120]] = [[4|3]] = 1.333`** (`180°` মোড ৩৩.৩% বেশি পাওয়ার দেয়!)।'
        ]
      },
      {
        heading: 'PWM Techniques: Single-Pulse, Sinusoidal PWM (SPWM) & Selective Harmonic Elimination',
        body: 'আউটপুট ভোল্টেজের মান নিয়ন্ত্রণ ও ক্ষতিকর লো-অর্ডার হারমোনিক দূর করতে স্কয়ার-ওয়েভের বদলে **Pulse-Width Modulation (PWM)** ব্যবহার করা হয়।',
        bullets: [
          '**Single-Pulse Width Modulation (একটি পালস প্রস্থ `2d`):** n-তম হারমোনিক নির্মূল করতে `sin(n d) = 0 ⇒ 2d = [[360°|n]]` নয়, বরং `d = [[180°|n]] ⇒` পালস প্রস্থ `2d`... সতর্কতা: `v_n = [[4 V_s|n π]] sin(n d)`! (যদি পালসটি `α` থেকে `π − α` পর্যন্ত হয়, তবে পালস প্রস্থ `2d = π − 2α`, এবং `n`-তম হারমোনিক শূন্য করতে **`α = [[90°|n]]`** বা পালস প্রস্থ **`2d = 180° − [[180°|n]]`**)! যেমন: **৩য় হারমোনিক দূর করতে `α = 30°` (`2d = 120°`)**, **৫ম হারমোনিক দূর করতে `α = 18°` (`2d = 144°`)**!',
          '**Sinusoidal PWM (SPWM) — দুটি মূল অনুপাত:** একটি সাইনোসয়ডাল রেফারেন্স (`A_r, f_r`) ও একটি ত্রিভুজাকার ক্যারিয়ার (`A_c, f_c`) তুলনা করে গেট পালস তৈরি হয়। **Amplitude Modulation Index `m_a = [[A_r|A_c]]`** এবং **Frequency Modulation Ratio `m_f = [[f_c|f_r]]`**।',
          '**SPWM লিনিয়ার রিজিয়ন (`0 ≤ m_a ≤ 1`):** 1-Phase Full-Bridge SPWM-এ ফান্ডামেন্টাল পিক ভোল্টেজ **`V_o1,peak = m_a V_s`** (`V_o1,rms = [[m_a V_s|√2]]`), এবং 3-Phase SPWM-এ লাইন RMS ভোল্টেজ **`V_L1,rms = [[√3|2 √2]] m_a V_s = 0.612 m_a V_s`**! (ওভারমডুলেশন `m_a > 1` হলে ভোল্টেজ বাড়ে কিন্তু লো-অর্ডার হারমোনিক ফিরে আসে)।',
          '**SPWM হারমোনিক স্থানান্তর:** SPWM লো-অর্ডার হারমোনিক (`3f, 5f, 7f`) প্রায় সম্পূর্ণ দূর করে সেগুলোকে ক্যারিয়ার ফ্রিকোয়েন্সি **`f_c`** ও তার সাইডব্যান্ডে (**`m_f ± 2, m_f ± 4, 2m_f ± 1, ...`**) ঠেলে দেয় — ফলে খুব ছোট ফিল্টারেই নিখুঁত সাইন-ওয়েভ পাওয়া যায়!',
          '**Bipolar বনাম Unipolar SPWM:** Bipolar-এ আউটপুট সরাসরি `+V_s` ও `−V_s`-এর মাঝে সুইচ করে; Unipolar-এ `+V_s, 0, −V_s` তিন লেভেলে সুইচ করে, ফলে কার্যকরী সুইচিং ফ্রিকোয়েন্সি দ্বিগুণ (`2f_c`) দেখায় এবং THD ও ফিল্টারের আকার অর্ধেক হয়ে যায়!',
          '**Space Vector PWM (SVPWM — Modern EV/VFD):** সাধারণ SPWM-এর তুলনায় SVPWM ডিসি বাস ভোল্টেজকে **১৫.৫% বেশি (`2/√3`)** ব্যবহার করতে পারে (`V_L1,rms = 0.707 V_s` লিনিয়ার রিজিয়নে!) এবং সুইচিং লস কমায়।'
        ]
      },
      {
        heading: 'Cycloconverters, SMPS vs. Linear Regulator, UPS & BCS Electronics/PE Master Vault',
        body: 'বাস্তব পাওয়ার সিস্টেম ও ডেটা-সেন্টারে AC→AC ফ্রিকোয়েন্সি কনভার্টার, উচ্চ-দক্ষতার DC সাপ্লাই এবং নিরবচ্ছিন্ন ব্যাকআপ সিস্টেম অপরিহার্য। একইসাথে এখানে BCS Technical Paper I & II (Electronics + PE)-এর সম্পূর্ণ ১০-বছরের রিভিশন ব্লুপ্রিন্ট সংকলিত হলো।',
        bullets: [
          '**Cycloconverter (ডাইরেক্ট AC → AC ফ্রিকোয়েন্সি কনভার্টার):** কোনো মধ্যবর্তী DC লিংক ছাড়াই এক ধাপে স্থির উচ্চ ফ্রিকোয়েন্সি (`50 Hz`) AC থেকে পরিবর্তনশীল **নিম্ন ফ্রিকোয়েন্সি (`f_o < f_s`, সাধারণত `≤ f_s/3`)** AC তৈরি করে! বিশাল সিমেন্ট মিল, বল মিল ও লো-স্পিড MW সিনক্রোনাস মোটর ড্রাইভে ব্যবহৃত হয় (২টি অ্যান্টি-প্যারালাল কনভার্টার দিয়ে তৈরি)।',
          '**SMPS বনাম Linear Voltage Regulator:** Linear রেগুলেটরে (যেমন 7805) পাস ট্রানজিস্টর **Active Region**-এ কাজ করে অতিরিক্ত ভোল্টেজ তাপ হিসেবে নষ্ট করে (দক্ষতা `30%–55%`, ভারী ৫০ Hz ট্রান্সফরমার)। **SMPS** (Flyback, Forward, Buck)-এ ট্রানজিস্টর **হাই-ফ্রিকোয়েন্সি (`20 kHz – 500 kHz`) সুইচ** হিসেবে কাজ করে — দক্ষতা **`80%–95%`**, আকার ও ওজন অত্যন্ত ছোট!',
          '**Offline (Standby) বনাম Online (Double-Conversion) UPS:** Offline UPS-এ সাধারণত মেইনস সরাসরি লোডে যায়, বিদ্যুৎ গেলে `4–10 ms` ট্রান্সফার টাইমে ইনভার্টার চালু হয় (সস্তা, পিসির জন্য)। **Online UPS**-এ সর্বদা `AC → DC → AC` ডাবল কনভারশন চলে — **ট্রান্সফার টাইম `0 ms`**, পূর্ণ ভোল্টেজ/সার্জ আইসোলেশন ও পিওর সাইন-ওয়েভ দেয় (সার্ভার, হাসপাতাল, BTCL/ব্যাংক ডেটা সেন্টারের জন্য বাধ্যতামূলক!)।',
          '**Line-Interactive UPS:** মেইনস ও লোডের মাঝে একটি AVR/বাক-বুস্ট অটোট্রান্সফরমার থাকে যা ভোল্টেজ ওঠানামা ঠিক করে, আর বিদ্যুৎ গেলে `2–4 ms`-এ ব্যাটারি ইনভার্টার চালু হয় (মাঝারি খরচ ও ভালো সুরক্ষা)।',
          '**BCS Electronics + PE Master Blueprint (Book 4 রিভিশন ক্রম):** (১) Diode/Zener/Clipper-Clamper (Ch 1–2), (২) BJT Biasing & CE Small-Signal `r_e` Model (Ch 3), (৩) JFET/MOSFET `I_D = k(V_GS − V_th)^2` (Ch 4), (৪) Op-Amp Golden Rules + Active Filter + 555 Timer (Ch 5–6), (৫) Digital Logic, K-Map, Flip-Flop & Counters (Ch 7), (৬) **SCR/Snubber + Controlled Rectifiers + Buck/Boost + VSI/SPWM (Ch 8–10)**!',
          '**লিখিত পরীক্ষায় পূর্ণ নম্বর পাওয়ার ৫টি গোল্ডেন হ্যাবিট:** প্রতিটি উত্তরে (ক) ছোট পরিষ্কার সার্কিট/ওয়েভফর্ম স্কেচ, (খ) `Given Data` ও একক রূপান্তর, (গ) `Formula` আলাদা লাইনে, (ঘ) ধাপে ধাপে হিসাব ও চূড়ান্ত উত্তর আন্ডারলাইন/বক্স, (ঙ) শেষে ১ লাইনে ভৌত মন্তব্য (`Rectifier/Inverter`, `CCM/DCM`, `Lagging PF`)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: DC-DC Converter Topology Master Reference Table',
        headers: ['Topology', 'Voltage Gain M = V_o/V_s', 'Polarity', 'Inductor Ripple ΔI_L', 'Cap Ripple ΔV_o', 'Key Feature / Use'],
        rows: [
          ['Buck (Step-Down)', 'D', '+ve', 'V_s D(1−D) / (f_s L)', 'ΔI_L / (8 f_s C)', 'V_o ≤ V_s; CPU VRM, LED'],
          ['Boost (Step-Up)', '1 / (1 − D)', '+ve', 'D V_s / (f_s L)', 'I_o D / (f_s C)', 'V_o ≥ V_s; PFC, solar'],
          ['Buck-Boost', '−D / (1 − D)', '−ve (Inv)', 'D V_s / (f_s L)', 'I_o D / (f_s C)', 'Step up/down; battery'],
          ['Cuk Converter', '−D / (1 − D)', '−ve (Inv)', 'Continuous I_in & I_o', 'Low ripple', 'Zero-ripple ports possible'],
          ['SEPIC Converter', '+D / (1 − D)', '+ve', 'Continuous I_in', 'I_o D / (f_s C)', 'Non-inverting buck-boost'],
          ['Flyback (Isolated)', '(N_2/N_1) · D/(1−D)', '+ve / −ve', 'Energy in coupled L', 'I_o D / (f_s C)', 'Multi-output SMPS (<150 W)'],
          ['Forward (Isolated)', '(N_2/N_1) · D', '+ve', 'Similar to Buck', 'Similar to Buck', 'Medium-power SMPS (100–500 W)'],
          ['Push-Pull (Isolated)', '2(N_2/N_1) · D', '+ve', 'Doubled f_ripple', 'Low', 'Symmetric core flux; UPS'],
          ['Full-Bridge Isolated', '2(N_2/N_1) · D', '+ve', 'Doubled f_ripple', 'Lowest', 'High-power SMPS / EV (>1 kW)']
        ]
      },
      {
        title: 'Table 10.2: Inverter Topologies & Conduction Mode Exact Comparison',
        headers: ['Inverter / Mode', 'Switches ON Together', 'RMS Line V_L', 'RMS Phase V_ph', 'THD (Line)', 'Key Note'],
        rows: [
          ['1-Ph Half-Bridge Sq-Wave', '1 of 2', 'V_o = V_s / 2', 'V_o1 = 0.45 V_s', '48.3%', 'Needs split DC supply'],
          ['1-Ph Full-Bridge Sq-Wave', '2 of 4', 'V_o = V_s', 'V_o1 = 0.90 V_s', '48.3%', 'Doubled V_o1; HF_3 = 33.3%'],
          ['3-Ph VSI (180° Mode)', '3 of 6', '0.8165 V_s (√(2/3))', '0.4714 V_s (√2/3)', '31.1%', 'Needs dead-time; +33% power'],
          ['3-Ph VSI (120° Mode)', '2 of 6', '0.7071 V_s (1/√2)', '0.4082 V_s (1/√6)', '31.1%', '60° gap prevents shoot-through'],
          ['1-Ph SPWM Bipolar (m_a≤1)', '2 of 4', 'V_o1 = 0.707 m_a V_s', 'Switches ±V_s', 'Low (at f_c)', 'Harmonics pushed to f_c ± 2f_r'],
          ['1-Ph SPWM Unipolar (m_a≤1)', '2 of 4', 'V_o1 = 0.707 m_a V_s', 'Switches +V_s,0,−V_s', 'Very Low (2f_c)', 'Effective freq doubled (2f_c)'],
          ['3-Ph SPWM (Linear m_a≤1)', 'PWM 6-sw', 'V_L1 = 0.612 m_a V_s', 'V_ph1 = 0.354 m_a V_s', 'Very Low', 'Standard EV/VFD inverter'],
          ['3-Ph SVPWM (Linear)', 'PWM 6-sw', 'V_L1 = 0.707 m_a V_s', 'V_ph1 = 0.408 m_a V_s', 'Lowest', '+15.5% DC bus utilization!'],
          ['3-Ph Current Source (CSI)', '2 of 6', 'Load-dependent', '120° square I', 'Low fault I', 'Naturally short-circuit proof']
        ]
      },
      {
        title: 'Table 10.3: BCS Technical Paper I & II — Electronics & PE Master Blueprint Vault',
        headers: ['Topic Area', 'Book 4 Chapter', 'Must-Memorize Core Formula', 'Exam Freq', 'Top Setter Trap'],
        rows: [
          ['Diode, Clipper & Zener', 'Ch. 1–2', 'I_Z = I_S − I_L, R_S = (V_i−V_Z)/I_S', 'Very High', 'Check V_th < V_Z before assuming ON'],
          ['BJT Biasing & CE Amp', 'Ch. 3', 'A_v = −R_c / r_e, r_e = 26mV / I_E', 'Very High', 'Don’t forget bypass cap C_E effect'],
          ['JFET & MOSFET', 'Ch. 4', 'I_D = I_DSS(1−V_GS/V_P)²; g_m', 'High', 'MOSFET I_G = 0 (infinite R_in)'],
          ['Op-Amp & Active Filters', 'Ch. 5', 'Inv: −R_f/R_1; Non-Inv: 1+R_f/R_1', 'Very High', 'Golden rules only valid w/ −ve FB'],
          ['555 Timer & Oscillators', 'Ch. 6', 'f = 1.44/[(R_A+2R_B)C]; f_o = 1/(2πRC√6)', 'High', 'Astable D > 50% without diode'],
          ['Digital Logic & Counters', 'Ch. 7', 'Mod-N needs ⌈log2 N⌉ FFs; f_out = f/N', 'Very High', 'Synchronous vs Ripple delay'],
          ['SCR, Snubber & Series', 'Ch. 8', 'I_L > I_H; DF = 1 − η_s; C_s = V_s/(R_L dv/dt)', 'Very High', 'Parallel RC (dv/dt) vs Series L (di/dt)'],
          ['Controlled Rectifiers', 'Ch. 9', '1φ: 0.9V_s cos α; 3φ B6: 1.35V_L cos α', 'Very High', 'α > 90° Inverter; ΔV_o = 6fL_s I_d'],
          ['Choppers, VSI & SPWM', 'Ch. 10', 'Buck: DV_s; Boost: V_s/(1−D); THD=48.3%', 'Very High', '180° vs 120° V_L (0.816 vs 0.707 V_s)']
        ]
      }
    ],
    formulas: [
      { name: 'Buck Converter (CCM & Ripple)', eq: 'V_o = D V_s,   ΔI_L = [[V_o (1 − D)|f_s L]],   ΔV_o = [[ΔI_L|8 f_s C]],   L_crit = [[(1 − D) R|2 f_s]]' },
      { name: 'Boost Converter (CCM & Ripple)', eq: 'V_o = [[V_s|1 − D]],   ΔI_L = [[D V_s|f_s L]],   ΔV_o = [[I_o D|f_s C]],   L_crit = [[D (1 − D)^2 R|2 f_s]]' },
      { name: 'Buck-Boost Converter (CCM)', eq: 'V_o = −[[D|1 − D]] V_s,   ΔI_L = [[D V_s|f_s L]],   ΔV_o = [[I_o D|f_s C]]' },
      { name: '1-Ph Half-Bridge Inverter', eq: 'V_o,rms = [[V_s|2]],   V_o1,rms = [[2 V_s|π √2]] = 0.45 V_s' },
      { name: '1-Ph Full-Bridge Inverter', eq: 'V_o,rms = V_s,   V_o1,rms = [[4 V_s|π √2]] = 0.90 V_s,   V_on,rms = [[V_o1,rms|n]]' },
      { name: 'Square-Wave THD & Harmonic Factor', eq: 'HF_n = [[1|n]],   THD = √([[V_o,rms^2 − V_o1,rms^2|V_o1,rms^2]]) = 48.34% (1-Ph),  31.1% (3-Ph)' },
      { name: '3-Ph VSI — 180° Conduction Mode', eq: 'V_L,rms = √([[2|3]]) V_s = 0.8165 V_s,   V_ph,rms = [[√2|3]] V_s = 0.4714 V_s' },
      { name: '3-Ph VSI — 120° Conduction Mode', eq: 'V_L,rms = [[V_s|√2]] = 0.7071 V_s,   V_ph,rms = [[V_s|√6]] = 0.4082 V_s' },
      { name: 'SPWM Fundamental & Modulation Index', eq: 'm_a = [[A_r|A_c]],   m_f = [[f_c|f_r]],   V_o1(1φ) = [[m_a V_s|√2]],   V_L1(3φ) = 0.612 m_a V_s' },
      { name: 'Single-Pulse Harmonic Elimination', eq: 'Zero nth harmonic: α = [[90°|n]]   (pulse width 2d = 180° − [[180°|n]])' }
    ],
    workedExamples: [
      {
        title: 'Buck DC-DC Chopper Complete Design (D, L, C & L_crit)',
        diagram: 'fig-pe-chopper-inv',
        diagramCaption: 'Buck DC-DC Converter Circuit (V_o = D·V_s) with L-C Low-Pass Output Filter',
        problem: 'একটি Buck কনভার্টার V_s = 48 V DC থেকে V_o = 12 V DC, I_o = 5 A লোড সরবরাহ করছে। সুইচিং ফ্রিকোয়েন্সি f_s = 25 kHz। যদি সর্বোচ্চ ইন্ডাক্টর কারেন্ট রিপল ΔI_L = 20% of I_o এবং আউটপুট ভোল্টেজ রিপল ΔV_o = 1% of V_o অনুমোদিত হয়, তবে (ক) Duty Cycle D, (খ) L, (গ) C এবং (ঘ) CCM বাউন্ডারি L_crit নির্ণয় কর।',
        steps: `Given Data:
V_s = 48 V,   V_o = 12 V,   I_o = 5 A,   f_s = 25 kHz = 25000 Hz
ΔI_L = 0.20 × 5 = 1.0 A,   ΔV_o = 0.01 × 12 = 0.12 V
R = [[V_o|I_o]] = [[12|5]] = 2.4 Ω

Step 1 (Duty Cycle D):
D = [[V_o|V_s]] = [[12|48]] = ==0.25 (25%)==

Step 2 (Filter Inductance L):
L = [[V_o (1 − D)|f_s ΔI_L]] = [[12 × (1 − 0.25)|25000 × 1.0]] = [[9|25000]] = 3.6 × 10^−4 H = ==360 μH==

Step 3 (Filter Capacitance C):
C = [[ΔI_L|8 f_s ΔV_o]] = [[1.0|8 × 25000 × 0.12]] = [[1.0|24000]] = 4.167 × 10^−5 F = ==41.7 μF==

Step 4 (Minimum Inductance for CCM Boundary L_crit):
L_crit = [[(1 − D) R|2 f_s]] = [[0.75 × 2.4|2 × 25000]] = [[1.8|50000]] = ==36 μH==

Answer: D = ==0.25==, L = ==360 μH== (≫ L_crit = 36 μH, ফলে গভীর CCM-এ কাজ করবে!), C = ==41.7 μF==।`,
        shortcut: 'দ্রুত চেক: সাধারণত ΔI_L = 20% ডিজাইন করলে L ঠিক L_crit-এর ১০ গুণ (360 = 10 × 36) হয়!'
      },
      {
        title: 'Boost & Buck-Boost Chopper Design Comparison',
        problem: 'একটি 24 V DC সাপ্লাই থেকে f_s = 20 kHz ফ্রিকোয়েন্সিতে (ক) Boost কনভার্টারে V_o = 60 V ও R = 30 Ω লোড চালানো হলে D, গড় সোর্স কারেন্ট I_s এবং L = 0.5 mH-এ ইন্ডাক্টর রিপল ΔI_L নির্ণয় কর। (খ) একই সাপ্লাই থেকে −36 V পেতে Buck-Boost কনভার্টারে D কত হবে?',
        steps: `Given Data:
V_s = 24 V,   f_s = 20 kHz,   L = 0.5 mH = 5 × 10^−4 H
Boost: V_o = 60 V,   R = 30 Ω  ⇒  I_o = [[60|30]] = 2 A

Part (a) Boost Converter Calculations:
V_o = [[V_s|1 − D]]  ⇒  1 − D = [[24|60]] = 0.40  ⇒  D = ==0.60 (60%)==
আদর্শ কনভার্টারে P_in = P_out ⇒ I_s = [[I_o|1 − D]] = [[2|0.40]] = ==5.0 A==
ΔI_L = [[D V_s|f_s L]] = [[0.60 × 24|20000 × 0.0005]] = [[14.4|10]] = ==1.44 A==

Part (b) Buck-Boost Converter for V_o = −36 V:
|V_o| = [[D|1 − D]] V_s  ⇒  36 = [[D|1 − D]] × 24  ⇒  [[D|1 − D]] = 1.5
D = 1.5 − 1.5 D  ⇒  2.5 D = 1.5  ⇒  D = [[1.5|2.5]] = ==0.60 (60%)==

Answer: Boost: D = ==0.60==, I_s = ==5.0 A==, ΔI_L = ==1.44 A==; Buck-Boost (−36 V): D = ==0.60==।`,
        shortcut: 'Buck-Boost-এ সরাসরি শর্টকাট সূত্র: D = |V_o| / (V_s + |V_o|) = 36 / (24 + 36) = 36/60 = 0.60!'
      },
      {
        title: '1-Phase Full-Bridge Square-Wave Inverter Harmonic & THD Analysis',
        problem: 'একটি সিঙ্গেল-ফেজ ফুল-ব্রিজ ইনভার্টার V_s = 200 V DC সাপ্লাই থেকে R = 10 Ω রেজিস্টিভ লোড চালায়। (ক) V_o,rms ও মোট আউটপুট পাওয়ার P_o, (খ) ফান্ডামেন্টাল V_o1,rms, ৩য় V_o3,rms ও ৫ম V_o5,rms হারমোনিক ভোল্টেজ, (গ) ফান্ডামেন্টাল পাওয়ার P_1, এবং (ঘ) THD ও HF_3 নির্ণয় কর।',
        steps: `Given Data:
V_s = 200 V DC,   R = 10 Ω

Step 1 (Total RMS Voltage & Total Output Power):
V_o,rms = V_s = ==200 V==
P_o = [[V_o,rms^2|R]] = [[200^2|10]] = ==4000 W (4.0 kW)==

Step 2 (Fundamental & Odd Harmonic RMS Voltages):
V_o1,rms = [[4 V_s|π √2]] = 0.9003 × 200 = ==180.1 V==
V_o3,rms = [[V_o1,rms|3]] = [[180.06|3]] = ==60.0 V==
V_o5,rms = [[V_o1,rms|5]] = [[180.06|5]] = ==36.0 V==

Step 3 (Fundamental Power P_1):
P_1 = [[V_o1,rms^2|R]] = [[180.06^2|10]] = [[32422.8|10]] = ==3242.3 W==
(হারমোনিক লস পাওয়ার = 4000 − 3242.3 = 757.7 W!)

Step 4 (THD & 3rd Harmonic Factor HF_3):
HF_3 = [[V_o3,rms|V_o1,rms]] = [[1|3]] = ==33.33%==
THD = √([[V_o,rms^2 − V_o1,rms^2|V_o1,rms^2]]) = √([[200^2 − 180.06^2|180.06^2]]) = √(0.2337) = ==48.34%==

Answer: V_o1,rms = ==180.1 V==, V_o3 = ==60.0 V==, V_o5 = ==36.0 V==, P_1 = ==3.24 kW==, THD = ==48.34%==।`,
        shortcut: 'যেকোনো 1-Phase স্কয়ার-ওয়েভ ইনভার্টারে THD সর্বদা 48.34%, আর মোট পাওয়ারের ঠিক 81.06% (8/π²) হলো ফান্ডামেন্টাল পাওয়ার!'
      },
      {
        title: '3-Phase VSI Comparison: 180° Mode vs. 120° Conduction Mode',
        problem: 'একটি 3-ফেজ ব্রিজ VSI ইনপুটে V_s = 400 V DC সাপ্লাই নেয় এবং স্টার-কানেক্টেড ব্যালান্সড রেজিস্ট্যান্স লোড (প্রতি ফেজে R_ph = 20 Ω) চালায়। (ক) 180° Conduction Mode ও (খ) 120° Conduction Mode-এ V_L,rms, V_ph,rms, I_ph,rms এবং মোট ৩-ফেজ পাওয়ার P_3φ নির্ণয় করে তুলনা কর।',
        steps: `Given Data:
V_s = 400 V DC,   R_ph = 20 Ω (Star-connected)

Part (a) 180° Conduction Mode:
V_L,rms = √([[2|3]]) V_s = 0.8165 × 400 = ==326.6 V==
V_ph,rms = [[√2|3]] V_s = 0.4714 × 400 = ==188.6 V==
I_ph,rms = [[V_ph,rms|R_ph]] = [[188.56|20]] = ==9.43 A==
P_180 = 3 I_ph^2 R_ph = 3 × (9.428)^2 × 20 = ==5333.3 W (5.33 kW)==

Part (b) 120° Conduction Mode:
V_L,rms = [[V_s|√2]] = 0.7071 × 400 = ==282.8 V==
V_ph,rms = [[V_s|√6]] = 0.4082 × 400 = ==163.3 V==
I_ph,rms = [[V_ph,rms|R_ph]] = [[163.30|20]] = ==8.17 A==
P_120 = 3 I_ph^2 R_ph = 3 × (8.165)^2 × 20 = ==4000.0 W (4.00 kW)==

Step 3 (Power Ratio Check):
[[P_180|P_120]] = [[5333.3|4000.0]] = ==1.333 (4/3)==

Answer: 180° মোডে P = ==5.33 kW== (V_L = 326.6 V) এবং 120° মোডে P = ==4.00 kW== (V_L = 282.8 V) — অর্থাৎ 180° মোড ৩৩.৩% বেশি পাওয়ার দেয়!`,
        shortcut: 'দ্রুত পরীক্ষা সূত্র: P_180 = 2V_s²/(3R) ও P_120 = V_s²/(2R) — সবসময় অনুপাত 4:3!'
      },
      {
        title: 'SPWM Inverter Fundamental Voltage, Sideband Harmonics & Pulse-Width Elimination',
        problem: 'একটি 3-ফেজ SPWM ইনভার্টারে V_s = 300 V DC, রেফারেন্স ফ্রিকোয়েন্সি f_r = 50 Hz, ক্যারিয়ার ফ্রিকোয়েন্সি f_c = 1050 Hz এবং m_a = 0.8। (ক) m_f ও ফান্ডামেন্টাল লাইন ভোল্টেজ V_L1,rms, (খ) প্রথম প্রধান ক্যারিয়ার সাইডব্যান্ড হারমোনিক ফ্রিকোয়েন্সি, এবং (গ) 1-Ph সিঙ্গেল-পালস ইনভার্টারে ৫ম হারমোনিক নির্মূল করতে পালস প্রস্থ 2d নির্ণয় কর।',
        steps: `Given Data:
V_s = 300 V DC,   f_r = 50 Hz,   f_c = 1050 Hz,   m_a = 0.8 (linear region)

Part (a) Frequency Modulation Ratio & Fundamental Line Voltage:
m_f = [[f_c|f_r]] = [[1050|50]] = ==21== (বিজোড় ও 3-এর গুণিতক — আর্দশ সিমেট্রি!)
V_L1,rms = [[√3|2 √2]] m_a V_s = 0.6124 × 0.8 × 300 = ==147.0 V==

Part (b) Dominant Carrier Sideband Harmonics:
প্রধান সাইডব্যান্ডগুলো অবস্থান করে (m_f ± 2) f_r = f_c ± 2 f_r ফ্রিকোয়েন্সিতে:
f_low = 1050 − 2(50) = ==950 Hz==
f_high = 1050 + 2(50) = ==1150 Hz==
(লক্ষ্য করো: 150 Hz, 250 Hz, 350 Hz সবগুলো সম্পূর্ণ গায়েব হয়ে গেছে!)

Part (c) Single-Pulse Width to Eliminate 5th Harmonic (n = 5):
α = [[90°|n]] = [[90°|5]] = ==18°==
Pulse width 2d = 180° − 2α = 180° − 36° = ==144°==

Answer: m_f = ==21==, V_L1,rms = ==147.0 V==, সাইডব্যান্ড = ==950 Hz ও 1150 Hz==, ৫ম হারমোনিক নির্মূলের পালস প্রস্থ = ==144°==।`,
        shortcut: '3-Phase SPWM-এ m_f সর্বদা বিজোড় ও ৩-এর গুণিতক (যেমন 9, 15, 21, 27) নিলে DC অফসেট ও ট্রিপ্লেন হারমোনিক উভয়ই বাতিল থাকে!'
      }
    ],
    setterTraps: [
      'Trap 1 (Buck-Boost পোলারিটি): Buck-Boost ও Cuk কনভার্টারের আউটপুট পোলারিটি সর্বদা ঋণাত্মক (Inverting)! শুধু SEPIC-এর আউটপুট ধনাত্মক থাকে।',
      'Trap 2 (Boost ক্যাপাসিটর বনাম Buck ক্যাপাসিটর রিপল): Buck-এ আউটপুট ক্যাপাসিটর রিপল ΔI_L/(8 f_s C); কিন্তু Boost ও Buck-Boost-এ ক্যাপাসিটরে পালসেটিং কারেন্ট যাওয়ায় সূত্র হলো I_o D/(f_s C) — গুলিয়ে ফেলো না!',
      'Trap 3 (180° বনাম 120° VSI মান): 180° মোডে V_L = 0.8165 V_s (বেশি!) ও একসাথে ৩টি সুইচ অন; 120° মোডে V_L = 0.7071 V_s ও একসাথে ২টি সুইচ অন।',
      'Trap 4 (Single-Pulse Elimination সূত্র): পালস প্রস্থ 2d নয়, বরং এজ অ্যাঙ্গেল α = 90°/n! ৩য় হারমোনিক বাদ দিতে α = 30° হলে পালস প্রস্থ 2d = 180° − 60° = 120° (কখনো 60° লিখো না!)।',
      'Trap 5 (Online বনাম Offline UPS): Online UPS-এ ট্রান্সফার টাইম 0 ms (ডাবল কনভারশন সর্বদা চালু); Offline-এ 4–10 ms। সার্ভার/BTCL-এ Online বাধ্যতামূলক।',
      'Trap 6 (Cycloconverter ফ্রিকোয়েন্সি): সাধারণ লাইন-কমিউটেটেড Cycloconverter শুধু স্টেপ-ডাউন ফ্রিকোয়েন্সি (f_o < f_s, সাধারণত f_o ≤ f_s/3) ভালোভাবে তৈরি করতে পারে — স্টেপ-আপ ফ্রিকোয়েন্সি নয়!'
    ],
    uncommonFramework: 'Power Electronics-এর যেকোনো অচেনা কনভার্টার ডিজাইন বা সিস্টেম প্রশ্ন (যেমন EV ফাস্ট চার্জার, Solar MPPT Inverter, Data-Center UPS) পেলে ৪-ব্লক ব্লুপ্রিন্ট ব্যবহার করো: (১) পাওয়ার স্টেজ টপোলজি চেইন (যেমন AC→PFC Rectifier→DC Link→Isolated Buck/Full-Bridge), (২) ডিভাইস নির্বাচন (SiC/IGBT/MOSFET ও কেন), (৩) কন্ট্রোল ও মডুলেশন (SPWM/SVPWM, Duty Cycle বা α সূত্র), (৪) দক্ষতা, হারমোনিক/THD ও প্রোটেকশন (Snubber, dead-time, EMI filter)।',
    mcqs: [
      {
        examTag: 'BCS Tech / BUET AE',
        tag: 'BCS Tech / BUET AE',
        q: 'In an ideal Boost DC-DC converter operating in CCM with duty cycle D = 0.6 and input V_s = 20 V, the output voltage V_o is:',
        options: ['12 V', '33.3 V', '50 V', '80 V'],
        ans: 2,
        exp: `Formula:
Boost Converter: V_o = [[V_s|1 − D]]
Step 1: V_o = [[20|1 − 0.6]] = [[20|0.4]] = ==50 V==।`
      },
      {
        examTag: 'PGCB AE 2022',
        tag: 'PGCB AE 2022',
        q: 'Which DC-DC converter provides continuous (non-pulsating) current at BOTH input and output ports?',
        options: ['Buck converter', 'Boost converter', 'Buck-Boost converter', 'Cuk converter'],
        ans: 3,
        exp: `Concept:
Cuk কনভার্টারে ইনপুট ও আউটপুট উভয় দিকেই সিরিজ ইন্ডাক্টর থাকায় দুই পাশেই কন্টিনিউয়াস, কম-রিপল কারেন্ট পাওয়া যায়। (আউটপুট পোলারিটি ঋণাত্মক: −DV_s/(1−D))।
Answer: ==Cuk converter==।`
      },
      {
        examTag: 'BPDB AE 2023',
        tag: 'BPDB AE 2023',
        q: 'A Buck-Boost converter with V_s = 24 V outputs −24 V when the duty cycle D is:',
        options: ['0.25', '0.50', '0.67', '0.75'],
        ans: 1,
        exp: `Formula:
|V_o| = [[D|1 − D]] V_s  ⇒  [[D|1 − D]] = 1  ⇒  ==D = 0.50==।`
      },
      {
        examTag: 'BTCL AE 2021',
        tag: 'BTCL AE 2021',
        q: 'What is the output voltage ripple formula for an ideal Buck converter in CCM?',
        options: ['I_o D / (f_s C)', 'ΔI_L / (8 f_s C)', 'D V_s / (f_s L)', '(1 − D) R / (2 f_s)'],
        ans: 1,
        exp: `Formula:
Buck কনভার্টারে ইন্ডাক্টর রিপল কারেন্ট ত্রিভুজাকারে ক্যাপাসিটরে যায়, তাই ΔQ = [[1|2]] × [[T|2]] × [[ΔI_L|2]] = [[ΔI_L|8 f_s]]।
∴ ΔV_o = ==[[ΔI_L|8 f_s C]]==।`
      },
      {
        examTag: 'BUET AE',
        tag: 'BUET AE',
        q: 'A Class B DC chopper operates in which quadrant of the V_o–I_o plane?',
        options: ['1st quadrant (forward motoring)', '2nd quadrant (regenerative braking)', '3rd quadrant (reverse motoring)', '4th quadrant'],
        ans: 1,
        exp: `Concept:
• Class A → Q1 (V_o > 0, I_o > 0 — ফরোয়ার্ড মোটরিং)
• Class B → Q2 (V_o > 0, I_o < 0 — রিজেনারেটিভ ব্রেকিং)
• Class C → Q1+Q2; Class D → Q1+Q4; Class E → Q1–Q4।
Answer: ==2nd quadrant (regenerative braking)==।`
      },
      {
        examTag: 'DESCO / DPDC AE',
        tag: 'DESCO / DPDC AE',
        q: 'The fundamental RMS output voltage of a 1-phase full-bridge square-wave inverter fed from V_s DC is:',
        options: ['0.45 V_s', '0.707 V_s', '0.90 V_s', '1.11 V_s'],
        ans: 2,
        exp: `Formula:
1-Phase Full-Bridge: V_o1,rms = [[4 V_s|π √2]] = ==0.90 V_s==।
(Half-Bridge-এ ঠিক অর্ধেক: 0.45 V_s)।`
      },
      {
        examTag: 'BCS Tech Written',
        tag: 'BCS Tech Written',
        q: 'What is the Total Harmonic Distortion (THD) of a 1-phase square-wave inverter output voltage?',
        options: ['12.1%', '31.1%', '48.3%', '66.7%'],
        ans: 2,
        exp: `Formula:
THD = √([[V_o,rms^2 − V_o1,rms^2|V_o1,rms^2]]) = √([[π^2|8]] − 1) = √(0.2337) = ==48.34% ≈ 48.3%==।`
      },
      {
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        q: 'In a 1-phase full-bridge inverter, the purpose of anti-parallel feedback diodes connected across the main switches is to:',
        options: ['Eliminate 3rd harmonic', 'Carry reactive current back to DC source for inductive loads', 'Increase switching frequency', 'Step up output voltage'],
        ans: 1,
        exp: `Concept:
ইন্ডাক্টিভ (R-L) লোডে ভোল্টেজ ও কারেন্ট একই ফেজে থাকে না; তাই ভোল্টেজ পোলারিটি উল্টানোর পরও ইন্ডাক্টর কারেন্ট একই দিকে চলতে চায়। অ্যান্টি-প্যারালাল ফ্রিহুইলিং/ফিডব্যাক ডায়োডগুলো এই রিঅ্যাক্টিভ কারেন্টকে DC সোর্সে ফেরত পাঠায়!
Answer: ==Carry reactive current back to DC source for inductive loads==।`
      },
      {
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        q: 'In a 3-phase bridge VSI operating in 180° conduction mode, how many switches conduct simultaneously at any instant?',
        options: ['2 switches', '3 switches', '4 switches', '6 switches'],
        ans: 1,
        exp: `Concept:
• 180° Conduction Mode: একসাথে ==3টি সুইচ== অন থাকে (উপরের ২টি + নিচের ১টি অথবা উপরের ১টি + নিচের ২টি)।
• 120° Conduction Mode: একসাথে 2টি সুইচ অন থাকে।`
      },
      {
        examTag: 'EGCB / NWPGCL AE',
        tag: 'EGCB / NWPGCL AE',
        q: 'The RMS line-to-line output voltage of a 3-phase VSI in 180° conduction mode is:',
        options: ['0.408 V_s', '0.471 V_s', '0.707 V_s', '0.8165 V_s'],
        ans: 3,
        exp: `Formula:
180° মোড: V_L,rms = √([[2|3]]) V_s = ==0.8165 V_s==।
(120° মোডে V_L,rms = V_s/√2 = 0.7071 V_s)।`
      },
      {
        examTag: 'BUET / BPDB AE',
        tag: 'BUET / BPDB AE',
        q: 'What is the ratio of output power in 180° conduction mode to 120° conduction mode for the same balanced star-connected load and DC input V_s?',
        options: ['1 : 1', '4 : 3 (1.33)', '3 : 2 (1.50)', '2 : 1'],
        ans: 1,
        exp: `Formula:
P_180 = [[2 V_s^2|3 R]],   P_120 = [[V_s^2|2 R]]
Step 1: [[P_180|P_120]] = [[2/3|1/2]] = ==[[4|3]] = 1.333==।`
      },
      {
        examTag: 'NESCO AE',
        tag: 'NESCO AE',
        q: 'Why are triplen harmonics (3rd, 9th, 15th) absent in the line voltage of a balanced 3-phase VSI?',
        options: ['They are blocked by freewheeling diodes', 'They are in-phase across all 3 phases and cancel out in V_ab = V_a − V_b', 'They exceed carrier frequency', 'Only even harmonics exist in 3-phase'],
        ans: 1,
        exp: `Concept:
৩ × 120° = 360°, তাই ৩য় (ও তার গুণিতক) হারমোনিক তিনটি ফেজেই সমান ফেজে থাকে। লাইন ভোল্টেজ V_ab = V_an − V_bn বের করলে এগুলো পরস্পরকে বাতিল করে দেয়!
Answer: ==They are in-phase across all 3 phases and cancel out in V_ab = V_a − V_b==।`
      },
      {
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        q: 'In a 1-phase single-pulse width modulated inverter, what pulse width eliminates the 3rd harmonic completely?',
        options: ['60°', '90°', '120°', '144°'],
        ans: 2,
        exp: `Formula:
n-তম হারমোনিক নির্মূল করতে α = [[90°|n]] = [[90°|3]] = 30°।
সুতরাং পালস প্রস্থ 2d = 180° − 2α = 180° − 60° = ==120°==।`
      },
      {
        examTag: 'BREB AE',
        tag: 'BREB AE',
        q: 'In a 3-phase SPWM inverter operating in the linear region (m_a ≤ 1), the fundamental RMS line voltage is:',
        options: ['0.45 m_a V_s', '0.612 m_a V_s', '0.707 m_a V_s', '0.90 m_a V_s'],
        ans: 1,
        exp: `Formula:
3-Phase SPWM (m_a ≤ 1):
V_L1,rms = [[√3|2 √2]] m_a V_s = ==0.612 m_a V_s==।
(SVPWM-এ 15.5% বেশি: 0.707 m_a V_s)।`
      },
      {
        examTag: 'BCS Tech MCQ',
        tag: 'BCS Tech MCQ',
        q: 'Compared to bipolar SPWM, unipolar SPWM in a 1-phase full-bridge inverter effectively:',
        options: ['Halves the switching frequency', 'Doubles the effective harmonic frequency (to 2f_c) and reduces THD', 'Eliminates the fundamental frequency', 'Increases output voltage by 50%'],
        ans: 1,
        exp: `Concept:
Unipolar SPWM-এ আউটপুট +V_s, 0, −V_s তিন লেভেলে সুইচ করে; ফলে প্রথম হারমোনিক সাইডব্যান্ড f_c-এর বদলে 2f_c-এ চলে যায় এবং ফিল্টারের আকার ও রিপল অর্ধেক হয়!
Answer: ==Doubles the effective harmonic frequency (to 2f_c) and reduces THD==।`
      },
      {
        examTag: 'APSCL / DPDC AE',
        tag: 'APSCL / DPDC AE',
        q: 'A cycloconverter is a power electronic converter that converts:',
        options: ['DC to variable DC', 'Fixed-frequency AC directly to variable (usually lower) frequency AC', 'DC to 3-phase AC', 'AC to constant DC'],
        ans: 1,
        exp: `Concept:
Cycloconverter কোনো DC লিংক ছাড়াই এক ধাপে স্থির AC (50 Hz) থেকে পরিবর্তনশীল নিম্ন ফ্রিকোয়েন্সি AC (≤ f_s/3) তৈরি করে।
Answer: ==Fixed-frequency AC directly to variable (usually lower) frequency AC==।`
      },
      {
        examTag: 'BTCL / BB AE',
        tag: 'BTCL / BB AE',
        q: 'Which type of UPS has ZERO transfer time (0 ms) during a grid power failure?',
        options: ['Offline (Standby) UPS', 'Line-Interactive UPS', 'Online (Double-Conversion) UPS', 'Linear UPS'],
        ans: 2,
        exp: `Concept:
Online UPS-এ রেকটিফায়ার→ব্যাটারি→ইনভার্টার সর্বদা লোড চালাতে থাকে, তাই মেইনস চলে গেলে কোনো রিলে সুইচিং ছাড়াই 0 ms-এ নিরবচ্ছিন্ন বিদ্যুৎ পাওয়া যায়।
Answer: ==Online (Double-Conversion) UPS==।`
      },
      {
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        q: 'Why is an SMPS much smaller and more efficient (85–95%) than a linear DC power supply?',
        options: ['It uses a larger 50 Hz transformer', 'Its switching transistor operates in ON/OFF saturation-cutoff at high kHz frequency', 'It drops excess voltage across a series resistor', 'It has no inductors or capacitors'],
        ans: 1,
        exp: `Concept:
SMPS-এ সুইচিং ফ্রিকোয়েন্সি 20 kHz – 500 kHz হওয়ায় ট্রান্সফরমার ও ফিল্টার অতি ক্ষুদ্র হয় এবং ট্রানজিস্টর অন/অফ সুইচ হিসেবে কাজ করায় লস সর্বনিম্ন (দক্ষতা 85–95%)।
Answer: ==Its switching transistor operates in ON/OFF saturation-cutoff at high kHz frequency==।`
      },
      {
        examTag: 'BUET AE',
        tag: 'BUET AE',
        q: 'In a Current-Source Inverter (CSI), a large inductance is connected in series with the DC supply to:',
        options: ['Block high-frequency noise only', 'Maintain a stiff, constant DC input current', 'Prevent voltage rise', 'Eliminate output diodes'],
        ans: 1,
        exp: `Concept:
VSI-তে স্থির ভোল্টেজের জন্য শান্ট ক্যাপাসিটর লাগে; আর CSI-তে স্থির কারেন্টের জন্য সিরিজ বড় ইন্ডাক্টর লাগে, যা CSI-কে স্বাভাবিক শর্ট-সার্কিট প্রোটেকশন দেয়।
Answer: ==Maintain a stiff, constant DC input current==।`
      },
      {
        examTag: 'BCS Tech / WZPDCL',
        tag: 'BCS Tech / WZPDCL',
        q: 'In a Buck converter with V_s = 20 V, D = 0.5, f_s = 50 kHz, and load R = 10 Ω, the critical inductance L_crit for CCM boundary is:',
        options: ['25 μH', '50 μH', '100 μH', '200 μH'],
        ans: 1,
        exp: `Formula:
L_crit = [[(1 − D) R|2 f_s]]
Step 1: L_crit = [[(1 − 0.5) × 10|2 × 50000]] = [[5|100000]] = 5 × 10^−5 H = ==50 μH==।`
      }
    ],
    written: [
      {
        q: 'Inductor Volt-Second Balance নীতি ব্যবহার করে Boost DC-DC কনভার্টারের ভোল্টেজ গেইন V_o = V_s/(1 − D) এবং ইন্ডাক্টর কারেন্ট রিপল ΔI_L = DV_s/(f_s L) প্রতিপাদন কর। V_s = 12 V, V_o = 36 V, f_s = 40 kHz ও R = 72 Ω লোডে ন্যূনতম L_crit নির্ণয় কর।',
        marks: 10,
        framework: '1) Switch ON (0 → DT) এ v_L = V_s → 2) Switch OFF (DT → T) এ v_L = V_s − V_o → 3) ∫v_L dt = 0 প্রয়োগ → 4) L_crit গাণিতিক সমাধান।',
        modelAnswer: `Step 1 (Switch ON Interval: 0 < t ≤ D T):
ডায়োড রিভার্স বায়াসড থাকে; ইন্ডাক্টরের ওপর ভোল্টেজ v_L = V_s।
ΔI_L(ON) = [[V_s|L]] (D T) = ==[[D V_s|f_s L]]==

Step 2 (Switch OFF Interval: D T < t ≤ T):
ডায়োড ফরোয়ার্ড বায়াসড থাকে; ইন্ডাক্টরের ওপর ভোল্টেজ v_L = V_s − V_o।
ΔI_L(OFF) = [[V_s − V_o|L]] (1 − D) T

Step 3 (Apply Volt-Second Balance: ∫_0^T v_L dt = 0):
V_s (D T) + (V_s − V_o)(1 − D) T = 0
V_s D + V_s − V_s D − V_o (1 − D) = 0
V_s = V_o (1 − D)  ⇒  V_o = ==[[V_s|1 − D]]==

Step 4 (Numerical Calculation for L_crit):
Given: V_s = 12 V, V_o = 36 V, f_s = 40 kHz, R = 72 Ω
1 − D = [[V_s|V_o]] = [[12|36]] = [[1|3]]  ⇒  D = [[2|3]] = 0.667
L_crit = [[D (1 − D)^2 R|2 f_s]] = [[(2/3) × (1/9) × 72|2 × 40000]]
= [[5.333|80000]] = 6.667 × 10^−5 H = ==66.7 μH==

Answer: V_o = ==[[V_s|1 − D]]==, ΔI_L = ==[[D V_s|f_s L]]==, এবং L_crit = ==66.7 μH==।`
      },
      {
        q: '1-Phase Full-Bridge Square-Wave Inverter-এর ফুরিয়ার সিরিজ থেকে V_o1,rms = 0.90 V_s এবং THD = 48.34% প্রতিপাদন কর। একটি 240 V DC সোর্স থেকে R = 12 Ω লোডে P_total, P_1 ও হারমোনিক পাওয়ার নির্ণয় কর।',
        marks: 10,
        diagram: 'fig-pe-chopper-inv',
        diagramCaption: '1-Phase Full-Bridge Square-Wave Inverter Output (±V_s)',
        framework: '1) স্কয়ার-ওয়েভ ফুরিয়ার সহগ b_n → 2) V_o1,rms ও V_o,rms → 3) THD সূত্র প্রতিপাদন → 4) R = 12 Ω সংখ্যাগত সমাধান।',
        modelAnswer: `Step 1 (Fourier Series of ±V_s Square Wave):
অড সিমেট্রির কারণে কেবল বিজোড় সাইন টার্ম থাকে:
b_n = [[2|π]] ∫_0^π V_s sin(n ωt) d(ωt) = [[4 V_s|n π]]  (n = 1, 3, 5, ...)
v_o(t) = ∑(n=1,3,5...∞) [[4 V_s|n π]] sin(n ωt)

Step 2 (Fundamental & Total RMS Voltage):
V_o1,rms = [[4 V_s|π √2]] = ==[[2 √2|π]] V_s = 0.9003 V_s==
স্কয়ার ওয়েভে সর্বক্ষণ |v_o| = V_s হওয়ায় V_o,rms = V_s।

Step 3 (Exact THD Derivation):
THD = [[√(V_o,rms^2 − V_o1,rms^2)|V_o1,rms]] = √([[V_s^2|(8/π^2) V_s^2]] − 1)
= √([[π^2|8]] − 1) = √(1.2337 − 1) = √(0.2337) = ==0.4834 (48.34%)==

Step 4 (Numerical Solution: V_s = 240 V, R = 12 Ω):
P_total = [[240^2|12]] = ==4800 W==
V_o1,rms = 0.9003 × 240 = ==216.1 V==
P_1 = [[216.08^2|12]] = ==3890.8 W==
P_harmonic = P_total − P_1 = 4800 − 3890.8 = ==909.2 W==

Answer: V_o1,rms = ==0.90 V_s==, THD = ==48.34%==, P_total = ==4.8 kW==, P_1 = ==3.89 kW==, P_harmonic = ==909.2 W==।`
      },
      {
        q: '3-Phase Bridge VSI-এর 180° Conduction Mode ও 120° Conduction Mode-এর মধ্যে ৫টি মূল পার্থক্য লেখ। একই V_s = 600 V DC ও স্টার-কানেক্টেড R_ph = 15 Ω লোডে উভয় মোডের V_L,rms, V_ph,rms ও আউটপুট পাওয়ার নির্ণয় কর।',
        marks: 10,
        framework: '1) ৫টি স্পষ্ট তুলনা পয়েন্ট (Simultaneous ON, Dead-time/Shoot-through, Waveform steps, V_L,rms, Power) → 2) 600 V DC সংখ্যাগত তুলনা।',
        modelAnswer: `Step 1 (5 Key Differences):
• সুইচ কন্ডাকশন: 180°-তে প্রতি সুইচ 180° ও একসাথে 3টি সুইচ ON; 120°-তে 120° ও একসাথে 2টি সুইচ ON।
• Shoot-Through ঝুঁকি: 180°-তে এক লেগের দুটি সুইচ সাথে সাথে বদলায় (ডেড-টাইম লাগে); 120°-তে 60° স্বাভাবিক গ্যাপ থাকায় ঝুঁকি নেই!
• ফেজ ভোল্টেজ ওয়েভফর্ম: 180°-তে 3-step (±2V_s/3, ±V_s/3); 120°-তে quasi-square (±V_s/2, 0)।
• লাইন ভোল্টেজ (RMS): 180°-তে 0.8165 V_s; 120°-তে 0.7071 V_s।
• আউটপুট পাওয়ার অনুপাত: P_180 / P_120 = 4/3 (180° মোডে 33.3% বেশি পাওয়ার!)।

Step 2 (Calculations: V_s = 600 V, R_ph = 15 Ω):
[180° Mode]:
V_L,rms = 0.8165 × 600 = ==489.9 V==,   V_ph,rms = 0.4714 × 600 = ==282.8 V==
P_180 = [[2 V_s^2|3 R_ph]] = [[2 × 360000|3 × 15]] = ==16.0 kW==

[120° Mode]:
V_L,rms = 0.7071 × 600 = ==424.3 V==,   V_ph,rms = 0.4082 × 600 = ==244.9 V==
P_120 = [[V_s^2|2 R_ph]] = [[360000|2 × 15]] = ==12.0 kW==

Answer: 180° মোডে ==16.0 kW== (V_L = 489.9 V) এবং 120° মোডে ==12.0 kW== (V_L = 424.3 V)।`
      },
      {
        q: 'বাংলাদেশের একটি আধুনিক ডেটা-সেন্টার ও BTCL টেলিকম এক্সচেঞ্জে SMPS এবং Online (Double-Conversion) UPS কেন অপরিহার্য? Linear Regulator ও Offline UPS-এর সাথে তুলনামূলক বিশ্লেষণ ও ব্লক ডায়াগ্রাম ধারা দেখাও।',
        marks: 10,
        framework: '1) Online UPS ব্লক ধারা (AC→Rectifier→DC Bus/Battery→Inverter→Load) → 2) Online vs Offline vs Line-Interactive → 3) SMPS vs Linear Regulator → 4) টেলিকম/ডেটা-সেন্টার গুরুত্ব।',
        modelAnswer: `Step 1 (Online Double-Conversion UPS Block Flow):
Utility AC (230/400 V) → [Rectifier / Charger] → [DC Bus + Battery Bank] → [IGBT SPWM Inverter] → [Critical Load]
(বিকল্প হিসেবে Static Bypass Switch যুক্ত থাকে যা ইনভার্টার ফল্ট বা ওভারলোডে লোডকে সরাসরি মেইনসে স্থানান্তর করে।)

Step 2 (Online vs Offline UPS Comparison):
• ট্রান্সফার টাইম: Online = ==0 ms== (সার্ভার রিবুট হয় না!); Offline = 4–10 ms।
• পাওয়ার কোয়ালিটি: Online সর্বদা ভোল্টেজ স্যাগ, স্পাইক, ফ্রিকোয়েন্সি পরিবর্তন ও হারমোনিক সম্পূর্ণ ফিল্টার করে পিওর সাইন-ওয়েভ দেয়; Offline সাধারণ অবস্থায় গ্রিড সরাসরি পাঠায়।
• দক্ষতা ও খরচ: Online-এ ডাবল কনভারশনে সামান্য বেশি লস (দক্ষতা 90–96% ইকো-মোডে 98%) ও দাম বেশি; কিন্তু BTCL, ব্যাংক সার্ভার ও ICU হাসপাতালে অপরিহার্য!

Step 3 (SMPS vs Linear Regulator):
• Linear Regulator: পাস ট্রানজিস্টর Active Region-এ অতিরিক্ত ভোল্টেজ তাপ হিসেবে পুড়িয়ে দেয় (দক্ষতা 30–55%) এবং ভারী 50 Hz ট্রান্সফরমার লাগে।
• SMPS: 20 kHz – 500 kHz সুইচিংয়ে কাজ করে (দক্ষতা ==85–95%==), অতি ক্ষুদ্র ফেরাইট কোর ট্রান্সফরমার লাগে এবং চমৎকার লাইন/লোড রেগুলেশন দেয়।

Answer: নিরবচ্ছিন্ন জিরো-ল্যাটেন্সি (==0 ms==) ক্লিন পাওয়ারের জন্য ==Online UPS== এবং উচ্চ-দক্ষতার কমপ্যাক্ট −48 V DC টেলিকম পাওয়ারের জন্য ==SMPS== অপরিহার্য।`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
