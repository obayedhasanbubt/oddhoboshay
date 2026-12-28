// Electronics & Power Electronics — Part 1 (Chapters 1–4 | BCS Technical EEE 200 Written + BUET / BTCL / Bangladesh Bank AE / PGCB / BPDB AE)
// Reference: Robert L. Boylestad (Electronic Devices & Circuit Theory), Sedra & Smith (Microelectronic Circuits), A.P. Malvino, B.L. Theraja, Ramakant Gayakwad

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: Semiconductor Physics, PN Junction Diode, Rectifiers, Filters, Clippers-Clampers & Zener Voltage Regulator
  // =========================================================================
  {
    id: 'eee-el-ch1-diodes-rectifiers-zener',
    title: 'Chapter 1: Semiconductor Physics, PN Junction Diode, Rectifiers, Filters, Clippers-Clampers & Zener Voltage Regulator',
    textbook: 'Robert L. Boylestad (Ch. 1–2) • Sedra & Smith (Ch. 3–4) • A.P. Malvino • B.L. Theraja • BCS Technical EEE 200 Written & AE',
    basicsBn: 'অর্ধপরিবাহী পদার্থবিজ্ঞান (Semiconductor Physics) এবং PN Junction Diode হলো সম্পূর্ণ আধুনিক ইলেকট্রনিক্সের মূল ভিত্তি। বিশুদ্ধ সিলিকন (Si, E_g = 1.12 eV) ও জার্মেনিয়াম (Ge, E_g = 0.72 eV)-এ ডোপিং করে N-type ও P-type অর্ধপরিবাহী তৈরি করা হয় এবং তাদের সংযোগস্থলে তৈরি হয় Depletion Region ও Barrier Potential (Si ≈ 0.7 V, Ge ≈ 0.3 V)। BCS Technical EEE 200 Written এবং BUET, BTCL, Bangladesh Bank AE, PGCB ও BPDB পরীক্ষায় Shockley Diode Equation, Half-Wave ও Full-Wave (Center-Tap ও Bridge) Rectifier-এর দক্ষতা (40.6% বনাম 81.2%), Ripple Factor, PIV, Capacitor Filter-এর পিক-টু-পিক রিপল ভোল্টেজ, Clipper-Clamper ওয়েভশেপিং এবং Zener Voltage Regulator-এর ON/OFF Thevenin বিশ্লেষণ থেকে প্রতি বছর সরাসরি প্রশ্ন আসে। এই অধ্যায়ে Boylestad ও Sedra-Smith-এর মানদণ্ডে প্রতিটি কনসেপ্ট, ডেরিভেশন ও ধাপে ধাপে গাণিতিক সমাধান বাংলা-ইংরেজি হাইব্রিড ফরম্যাটে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Intrinsic & Extrinsic Semiconductors, Mass-Action Law & Drift vs Diffusion Currents',
        body: 'পরম শূন্য তাপমাত্রায় (0 K) বিশুদ্ধ অর্ধপরিবাহী অন্তরক (Insulator) হিসেবে কাজ করে; কিন্তু কক্ষ তাপমাত্রায় (300 K) তাপীয় উত্তেজনায় ইলেকট্রন-হোল পেয়ার (EHP) তৈরি হয়। ডোপিংয়ের মাধ্যমে পরিবাহিতা হাজার গুণ নিয়ন্ত্রণ করা যায়।',
        bullets: [
          'Intrinsic Semiconductor (বিশুদ্ধ অর্ধপরিবাহী): Si (Group IV, E_g = 1.12 eV) ও Ge (E_g = 0.72 eV)-এ মুক্ত ইলেকট্রন ও হোলের ঘনত্ব সমান — n = p = n_i। কক্ষ তাপমাত্রায় (300 K) Si-এর n_i ≈ 1.5 × 10¹⁰ cm⁻³ এবং Ge-এর n_i ≈ 2.4 × 10¹³ cm⁻³। তাপমাত্রা বাড়লে ব্যান্ডগ্যাপ কমে ও n_i দ্রুত বাড়ে (Negative Temperature Coefficient of resistance)।',
          'N-Type ও P-Type Extrinsic Semiconductor: Pentavalent (Group V: P, As, Sb — Donor) ডোপিং করলে N-type তৈরি হয় (n ≈ N_D, majority = electrons)। Trivalent (Group III: B, Al, Ga, In — Acceptor) ডোপিং করলে P-type তৈরি হয় (p ≈ N_A, majority = holes)। মনে রাখো: ডোপড ক্রিস্টাল সামগ্রিকভাবে সর্বদা **Electrically Neutral** থাকে!',
          'Mass-Action Law ও Charge Neutrality: তাপীয় সাম্যাবস্থায় (Thermal Equilibrium) যেকোনো অর্ধপরিবাহীর জন্য **n × p = n_i²**। তাই N-type-এ সংখ্যালঘু হোল ঘনত্ব p_n = [[n_i²|N_D]] এবং P-type-এ সংখ্যালঘু ইলেকট্রন ঘনত্ব n_p = [[n_i²|N_A]]। ডোপিং বাড়ালে majority বাড়ে কিন্তু minority কমে যায়।',
          'Drift Current (বৈদ্যুতিক ক্ষেত্রজনিত প্রবাহ): বাহ্যিক বৈদ্যুতিক ক্ষেত্র E প্রয়োগের ফলে চার্জ ক্যারিয়ারের প্রবাহ — J_drift = q (n μ_n + p μ_p) E = σ E। সিলিকনে ইলেকট্রনের মোবিলিটি হোলের চেয়ে প্রায় ৩ গুণ বেশি (μ_n ≈ 1350 cm²/V·s, μ_p ≈ 480 cm²/V·s)।',
          'Diffusion Current ও Einstein Relation: ঘনত্বের পার্থক্যের (Concentration Gradient) কারণে উচ্চ ঘনত্ব থেকে নিম্ন ঘনত্বে ক্যারিয়ারের প্রবাহ — J_diff,n = q D_n [[dn|dx]] এবং J_diff,p = −q D_p [[dp|dx]]। Diffusion constant ও Mobility পরস্পরের সাথে **Einstein Relation** দ্বারা যুক্ত: [[D_n|μ_n]] = [[D_p|μ_p]] = V_T = [[k T|q]] ≈ 25.85 mV (≈ 26 mV at 300 K)।'
        ]
      },
      {
        heading: 'PN Junction Barrier, Shockley Diode Equation, V-I Characteristics & Dynamic Resistance',
        body: 'P-type ও N-type অর্ধপরিবাহী যুক্ত করলে ঘনত্ব-গ্রেডিয়েন্টের কারণে ডিফিউশন ঘটে এবং সংযোগস্থলে চার্জ-মুক্ত Depletion Region (Space Charge Region) ও অন্তর্নিহিত Barrier Potential (V_0 বা V_bi) তৈরি হয়।',
        diagram: 'fig-el-diode-vi-rect',
        bullets: [
          'Barrier Potential (Built-in Voltage, V_0): Si-এর জন্য ≈ **0.7 V** (তাত্ত্বিক 0.6–0.7 V), Ge-এর জন্য ≈ **0.3 V**, GaAs-এর জন্য ≈ **1.2 V**। সূত্র: V_0 = V_T ln([[N_A N_D|n_i²]])। তাপমাত্রা প্রতি 1 °C বাড়লে ডায়োডের ফরোয়ার্ড ভোল্টেজ ড্রপ (V_D) প্রায় **−2 mV/°C** হারে কমে।',
          'Forward Bias বনাম Reverse Bias: P-side পজিটিভ ও N-side নেগেটিভ করলে ডিপ্লেশন প্রস্থ কমে এবং V_D ≥ V_γ (Cut-in voltage) হলে দ্রুত ফরোয়ার্ড কারেন্ট প্রবাহিত হয়। Reverse Bias-এ ডিপ্লেশন প্রস্থ বাড়ে (W ∝ √(V_0 + V_R)), ফলে কেবল ক্ষুদ্র Reverse Saturation Current (I_s বা I_0) প্রবাহিত হয়।',
          'Shockley Diode Equation: যেকোনো বায়াস ভোল্টেজ V_D-এর জন্য ডায়োড কারেন্ট **I_D = I_s (e^(V_D / η V_T) − 1)**। এখানে η = Ideality Factor (Ge-তে η = 1, Si-তে η = 1–2; কম কারেন্টে 2, সাধারণ অ্যাক্টিভ কারেন্টে প্রায় 1; সমস্যায় না বললে Si-তে η = 1 বা 2 প্রশ্ন অনুযায়ী স্পষ্ট ধরতে হবে) এবং V_T ≈ 25.85 mV (প্রায় 26 mV at 300 K)।',
          'Reverse Saturation Current (I_s)-এর তাপমাত্রা নির্ভরতা: প্রতি **10 °C** তাপমাত্রা বৃদ্ধিতে I_s প্রায় **দ্বিগুণ (2×)** হয় (প্রতি 1 °C-এ ≈ 7% বৃদ্ধি)। Ge-তে Si-এর তুলনায় I_s প্রায় 1000 গুণ বড় (μA বনাম nA রেঞ্জে), তাই উচ্চ তাপমাত্রায় Si শ্রেয়।',
          'Static বনাম Dynamic (AC) Resistance: DC রোধ R_D = [[V_D|I_D]]। স্মল-সিগন্যাল AC রোধ **r_d = [[dV_D|dI_D]] = [[η V_T|I_D]]** (η = 1 ও V_T = 26 mV হলে r_d ≈ [[26 mV|I_D(mA)]] Ω)। ফরোয়ার্ড কারেন্ট যত বেশি, AC ডায়নামিক রোধ তত কম!',
          'Reverse Breakdown Mechanisms: উচ্চ রিভার্স ভোল্টেজে দুটি ব্রেকডাউন ঘটে — **Zener Breakdown** (ভারী ডোপিং, সরু ডিপ্লেশন, < 5 V, Negative Temp Coeff) এবং **Avalanche Breakdown** (হালকা ডোপিং, প্রশস্ত ডিপ্লেশন, ইম্প্যাক্ট আয়োনাইজেশন, > 6 V, Positive Temp Coeff)।'
        ]
      },
      {
        heading: 'Diode Models & Rectifiers — Half-Wave, Full-Wave Center-Tap & Bridge Performance Metrics',
        body: 'AC সাইন ওয়েভকে পালসেটিং DC-তে রূপান্তরকারী সার্কিট হলো Rectifier। পরীক্ষায় Ideal বনাম Practical (0.7 V ড্রপ) মডেল এবং প্রতিটি রেক্টিফায়ারের V_dc, V_rms, Efficiency, Ripple Factor ও PIV তুলনা অত্যন্ত গুরুত্বপূর্ণ।',
        bullets: [
          'Three Diode Models: (১) **Ideal Model**: ON অবস্থায় শর্ট সার্কিট (V_D = 0), OFF অবস্থায় ওপেন। (২) **Practical (Constant-Voltage-Drop) Model**: ON অবস্থায় Si-এর জন্য V_D = 0.7 V (Ge: 0.3 V) ধ্রুবক ব্যাটারি। (৩) **Piecewise Linear Model**: V_γ + সিরিজ ফরোয়ার্ড রোধ r_f (ON অবস্থায় V_D = V_γ + I_D r_f)।',
          'Half-Wave Rectifier (HWR): একটি ডায়োড কেবল ধনাত্মক অর্ধচক্রে পরিবহন করে। I_dc = [[I_m|π]] ≈ 0.318 I_m, I_rms = [[I_m|2]] = 0.5 I_m। Form Factor = [[π|2]] = 1.57, Ripple Factor γ = ==1.21== (121%!), সর্বোচ্চ দক্ষতা η_max = ==40.6%==, আউটপুট রিপল ফ্রিকোয়েন্সি f_r = f_in, PIV = V_m, এবং TUF = 0.287।',
          'Full-Wave Center-Tap Rectifier (FWR-CT): দুটি ডায়োড ও সেন্টার-ট্যাপড ট্রান্সফরমার (প্রতি অর্ধেকে V_m)। I_dc = [[2 I_m|π]] ≈ 0.636 I_m, I_rms = [[I_m|√2]] ≈ 0.707 I_m। Form Factor = 1.11, Ripple Factor γ = ==0.482== (48.2%), η_max = ==81.2%==, f_r = 2 f_in, এবং PIV = ==2 V_m== (এটিই সবচেয়ে বড় অসুবিধা!)। TUF = 0.693।',
          'Full-Wave Bridge Rectifier (FWR-Bridge): চারটি ডায়োড, সেন্টার-ট্যাপ লাগে না। I_dc = [[2 I_m|π]], I_rms = [[I_m|√2]], γ = ==0.482==, η_max = ==81.2%==, f_r = 2 f_in। সবচেয়ে বড় সুবিধা: **PIV = V_m** (Center-Tap-এর অর্ধেক!) এবং TUF = ==0.812== (সর্বোচ্চ)।',
          'Practical Diode Drop-এর প্রভাব: Si ডায়োড ধরলে HWR-এ V_p(out) = V_m − 0.7 V; FWR-CT-এ প্রতিটি অর্ধচক্রে ১টি ডায়োড থাকায় V_p(out) = V_m − 0.7 V; কিন্তু Bridge Rectifier-এ একসাথে **২টি ডায়োড** সিরিজে থাকায় V_p(out) = ==V_m − 1.4 V== এবং PIV = V_m − 0.7 V (আউটপুট সাপেক্ষে V_p(out) + 0.7 V)।',
          'Finite Diode/Secondary Resistance (R_f ও R_s): দক্ষতার সাধারণ সূত্র η = [[81.2%|1 + (R_f / R_L)]] (Full-Wave) এবং [[40.6%|1 + (R_f / R_L)]] (Half-Wave)। লোড রোধ R_L ≫ R_f হলে দক্ষতা তাত্ত্বিক সর্বোচ্চ মানে পৌঁছায়।'
        ]
      },
      {
        heading: 'Rectifier Filter Circuits — Capacitor (C), Inductor (L), LC (Choke-Input) & Pi (π) Filters',
        body: 'রেক্টিফায়ারের আউটপুট পালসেটিং DC-তে AC রিপল থাকে যা সরাসরি ইলেকট্রনিক লোডে (যেমন অডিও অ্যাম্প্লিফায়ার, মাইক্রোকন্ট্রোলার) ব্যবহার করা যায় না। ফিল্টার সার্কিট রিপল কমিয়ে মসৃণ DC তৈরি করে।',
        bullets: [
          'Shunt Capacitor Filter (C-Filter): লোডের সমান্তরালে বড় ক্যাপাসিটর C যুক্ত করা হয়। পিক ভোল্টেজে চার্জ হয়ে ডায়োড অফ থাকা অবস্থায় লোডের মাধ্যমে ডিসচার্জ হয়। Full-Wave-এ রিপল ফ্রিকোয়েন্সি 2f হওয়ায় পিক-টু-পিক রিপল **V_r(pp) ≈ [[I_dc|2 f C]] = [[V_dc|2 f R_L C]]** এবং Half-Wave-এ **V_r(pp) ≈ [[I_dc|f C]]**।',
          'RMS Ripple ও Ripple Factor (Full-Wave C-Filter): ত্রিভুজাকার রিপল ধরে V_r(rms) = [[V_r(pp)|2 √3]] = [[I_dc|4 √3 f C]]। ফলে Ripple Factor **γ = [[1|4 √3 f R_L C]]** (অর্থাৎ R_L বা C বাড়ালে রিপল কমে)। DC আউটপুট ভোল্টেজ V_dc ≈ V_p(out) − [[V_r(pp)|2]]।',
          'Surge Current সমস্যা: পাওয়ার ON মুহূর্তে খালি ক্যাপাসিটর শর্ট সার্কিটের মতো কাজ করায় ডায়োডের মধ্য দিয়ে বিশাল Inrush/Surge কারেন্ট যায়; এছাড়া ক্যাপাসিটর ইনপুট ফিল্টারে ডায়োডের Conduction Angle খুব কমে যায়, তাই পিক রিপেটিটিভ কারেন্ট (I_FM) অনেক বড় হয়।',
          'Series Inductor (L) ও Choke-Input (LC) Filter: ইন্ডাক্টর AC রিপল কারেন্টকে বাধা দেয় (X_L = 2πfL)। LC ফিল্টারে γ = [[√2|3]] × [[X_C|X_L]] = [[1|6 √2 ω² L C]] (Full-Wave 50 Hz-এ ≈ [[1.194|L C]] যেখানে L হেনরি, C মাইক্রোফ্যারাডে)। LC ফিল্টারে লোড পরিবর্তনে ভোল্টেজ রেগুলেশন C-Filter-এর চেয়ে অনেক ভালো হয়!',
          'Pi (π) Filter (CLC Filter): একটি C-Filter এবং তার পরে একটি LC সেকশন। এতে রিপল ফ্যাক্টর অত্যন্ত কম (γ ∝ [[1|R_L L C₁ C₂]]) এবং DC ভোল্টেজও বেশি পাওয়া যায়, তবে এর Surge Current বেশি এবং ভোল্টেজ রেগুলেশন LC-এর তুলনায় কিছুটা দুর্বল।'
        ]
      },
      {
        heading: 'Clippers (Limiters) & Clampers (DC Restorers) — Precision Wave-Shaping Analysis',
        body: 'ওয়েভফর্মের নির্দিষ্ট অংশ কেটে ফেলতে Clipper (Limiter) এবং ওয়েভফর্মের আকৃতি অপরিবর্তিত রেখে সম্পূর্ণ DC লেভেল উপরে/নিচে সরাতে Clamper (DC Restorer) ব্যবহৃত হয়। BUET ও BCS লিখিত পরীক্ষায় এগুলো অত্যন্ত প্রিয় টপিক।',
        bullets: [
          'Series Clipper: ডায়োড লোডের সাথে সিরিজে যুক্ত থাকে। Ideal ডায়োড হলে যে অর্ধচক্রে ডায়োড ফরোয়ার্ড বায়াসড, আউটপুট ইনপুটকে অনুসরণ করে; রিভার্স বায়াসড হলে আউটপুট 0 V (বা DC বায়াস ব্যাটারি থাকলে নির্ধারিত লেভেলে)।',
          'Parallel (Shunt) Clipper: ডায়োড লোডের সাথে সমান্তরালে যুক্ত থাকে। ডায়োড ON হলে আউটপুট ভোল্টেজ ডায়োড শাখার ভোল্টেজে (0 V, ±0.7 V, বা ±V_B ± 0.7 V) ক্ল্যাম্প/ক্লিপ হয়ে যায়; ডায়োড OFF হলে V_out ≈ V_in (যদি R_L ≫ R)।',
          'Biased & Dual-Level Clipper: DC ব্যাটারি V_B সিরিজে যুক্ত করে ক্লিপ করার থ্রেশহোল্ড ±V_B ± V_γ-এ সেট করা যায়। দুটি বিপরীতমুখী বায়াসড প্যারালাল ডায়োড দিয়ে সাইন ওয়েভকে প্রায় Square Wave-এ পরিণত করা যায় (Noise limiter/protection)।',
          'Clamper (DC Restorer) শর্ত: এতে অবশ্যই একটি **ক্যাপাসিটর (C), একটি ডায়োড (D) ও একটি লোড রোধ (R_L)** লাগে। সঠিক ক্ল্যাম্পিংয়ের জন্য ডিসচার্জ টাইম কনস্ট্যান্ট **τ = R_L C ≫ T/2** (সাধারণত 5 R_L C ≥ 10 T) হতে হবে, যাতে অর্ধচক্রের মধ্যে ক্যাপাসিটর ভোল্টেজ না কমে।',
          'Positive বনাম Negative Clamper বিশ্লেষণের গোল্ডেন রুল: (১) প্রথমে সেই অর্ধচক্র দেখো যেটিতে **ডায়োড ON** হয় এবং ক্যাপাসিটর চার্জ হয়ে স্থির ভোল্টেজ V_C পায়। (২) এরপর বিপরীত অর্ধচক্রে ডায়োড OFF ধরে KVL লিখে V_out বের করো। (৩) ক্ল্যাম্পারে **Peak-to-Peak ভোল্টেজ (V_pp) সর্বদা অপরিবর্তিত থাকে**!'
        ]
      },
      {
        heading: 'Zener Diode Breakdown & Complete Shunt Voltage Regulator Design (ON/OFF Thevenin Check)',
        body: 'Zener ডায়োড রিভার্স ব্রেকডাউন অঞ্চলে ধ্রুব ভোল্টেজ (V_Z) বজায় রাখতে পারে, তাই এটি শান্ট ভোল্টেজ রেগুলেটর হিসেবে ব্যাপক ব্যবহৃত হয়। লাইন ভোল্টেজ (V_in) অথবা লোড কারেন্ট (I_L) পরিবর্তিত হলেও আউটপুট ভোল্টেজ স্থির রাখে।',
        diagram: 'fig-el-zener-reg',
        bullets: [
          'Zener রেগুলেটর কানেকশন: আনরেগুলেটেড ইনপুট V_in → সিরিজ কারেন্ট-লিমিটিং রোধ R_s → সমান্তরালে Zener ডায়োড (Reverse-biased) ও লোড R_L। KCL সমীকরণ: **I_s = I_Z + I_L**, যেখানে I_s = [[V_in − V_Z|R_s]] এবং I_L = [[V_Z|R_L]]।',
          'Thevenin ON/OFF চেক (সবচেয়ে জরুরি প্রথম ধাপ!): Zener-কে সার্কিট থেকে খুলে ওপেন-সার্কিট ভোল্টেজ **V_Th = V_in × [[R_L|R_s + R_L]]** বের করো। যদি **V_Th ≥ V_Z** হয়, তবে Zener **ON (Regulating)** অবস্থায় আছে এবং V_L = V_Z। যদি **V_Th < V_Z** হয়, তবে Zener **OFF (Open)** এবং V_L = V_Th, I_Z = 0।',
          'Worst-Case Zener Current সীমা: (ক) **সর্বোচ্চ Zener কারেন্ট (I_Z,max)**: তখনই ঘটে যখন ইনপুট ভোল্টেজ সর্বোচ্চ (V_in,max) এবং লোড কারেন্ট সর্বনিম্ন (I_L,min বা R_L = ∞/max) ⇒ I_Z,max = [[V_in,max − V_Z|R_s]] − I_L,min। (খ) **সর্বনিম্ন Zener কারেন্ট (I_Z,min / I_ZK)**: তখন ঘটে যখন V_in সর্বনিম্ন (V_in,min) এবং লোড কারেন্ট সর্বোচ্চ (I_L,max বা R_L = min)।',
          'ন্যূনতম ও সর্বোচ্চ লোড রোধ (R_L,min ও R_L,max): রেগুলেশন ধরে রাখতে R_L,min = [[V_Z R_s|V_in − V_Z]] (I_ZK = 0 ধরে) অথবা [[V_Z|I_s − I_ZK]]। আর সর্বোচ্চ লোড রোধ সীমাবদ্ধ হয় Zener-এর সর্বোচ্চ পাওয়ার রেটিং P_Z,max দ্বারা: I_Z,max = [[P_Z,max|V_Z]], তাই I_L,min = I_s − I_Z,max এবং R_L,max = [[V_Z|I_L,min]]।',
          'Practical Zener Resistance (r_z): আইডিয়াল নয় এমন জেনারে V_L = V_Z0 + I_Z r_z। এতে Line Regulation = [[ΔV_out|ΔV_in]] = [[r_z ∥ R_L|R_s + (r_z ∥ R_L)]] ≈ [[r_z|R_s + r_z]] এবং Load Regulation = [[V_NL − V_FL|V_FL]] × 100%।',
          'Temperature Coefficient মিলন: < 5 V জেনারের (Zener effect) Temp Coeff নেগেটিভ (~−2 mV/°C) এবং > 6 V জেনারের (Avalanche effect) পজিটিভ (+2 mV/°C)। প্রায় **5.6 V Zener**-এর Temperature Coefficient প্রায় **শূন্য** হয় — তাই প্রিসিশন রেফারেন্সে 5.1–6.2 V ব্যবহৃত হয়!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: Intrinsic & Practical Semiconductor Materials Comparison (at 300 K)',
        headers: ['Parameter', 'Silicon (Si)', 'Germanium (Ge)', 'Gallium Arsenide (GaAs)', 'Exam Note'],
        rows: [
          ['Atomic Number / Type', '14 (Elemental)', '32 (Elemental)', '31/33 (Compound)', 'Si/Ge Group IV; GaAs III–V'],
          ['Bandgap Energy E_g (300 K)', '1.12 eV', '0.72 eV', '1.42 eV', 'GaAs Direct bandgap → LED'],
          ['Intrinsic Conc. n_i (cm⁻³)', '1.5 × 10¹⁰', '2.4 × 10¹³', '1.8 × 10⁶', 'Higher E_g → lower n_i'],
          ['Cut-in / Barrier Voltage V_γ', '0.7 V', '0.3 V', '1.2 V', 'Si used universally in ICs'],
          ['Electron Mobility μ_n (cm²/V·s)', '1350', '3900', '8500', 'GaAs fastest (microwave)'],
          ['Hole Mobility μ_p (cm²/V·s)', '480', '1900', '400', 'μ_n > μ_p in all three'],
          ['Reverse Sat. Current I_s', 'nA range (~10⁻⁹ A)', 'μA range (~10⁻⁶ A)', 'pA range', 'Doubles every +10 °C'],
          ['Max Operating Temp (°C)', '150–200 °C', '75–85 °C', '~300 °C', 'Ge thermally unstable'],
          ['Temp Coeff of V_D (ON)', '−2 mV/°C', '−2.5 mV/°C', '−1.2 mV/°C', 'V_D drops as T rises']
        ]
      },
      {
        title: 'Table 1.2: Complete Performance Comparison of Rectifier Topologies (Ideal Diodes)',
        headers: ['Parameter', 'Half-Wave (HWR)', 'Full-Wave Center-Tap', 'Full-Wave Bridge', 'Key Advantage / Trap'],
        rows: [
          ['Number of Diodes', '1', '2', '4', 'Bridge drops 2×0.7 = 1.4 V'],
          ['Center-Tap Transformer?', 'No', 'Yes (Mandatory)', 'No', 'Bridge saves transformer cost'],
          ['Average DC Current I_dc', 'I_m / π (0.318 I_m)', '2 I_m / π (0.636 I_m)', '2 I_m / π (0.636 I_m)', 'FWR gives double DC output'],
          ['RMS Current I_rms', 'I_m / 2 (0.5 I_m)', 'I_m / √2 (0.707 I_m)', 'I_m / √2 (0.707 I_m)', 'Same for CT & Bridge'],
          ['Form Factor (I_rms / I_dc)', 'π / 2 = 1.57', 'π / (2√2) = 1.11', 'π / (2√2) = 1.11', 'Closer to 1 = smoother DC'],
          ['Ripple Factor γ = √(FF² − 1)', '1.21 (121%)', '0.482 (48.2%)', '0.482 (48.2%)', 'HWR ripple > DC component!'],
          ['Max Efficiency η_max', '40.6%', '81.2%', '81.2%', 'Exact: 4/π² vs 8/π²'],
          ['Peak Inverse Voltage (PIV)', 'V_m', '2 V_m', 'V_m', 'CT needs double PIV rating!'],
          ['Output Ripple Frequency f_r', 'f_in (50 Hz)', '2 f_in (100 Hz)', '2 f_in (100 Hz)', 'Smaller filter C for FWR'],
          ['Transformer Util. Factor (TUF)', '0.287', '0.693', '0.812', 'Bridge utilizes core best']
        ]
      },
      {
        title: 'Table 1.3: Special-Purpose PN Diodes & Filter Circuits Quick Reference',
        headers: ['Device / Filter', 'Operating Region / Structure', 'Key Electrical Feature', 'Typical Application', 'Exam Keyword'],
        rows: [
          ['Zener Diode', 'Reverse Breakdown (heavy doping)', 'Constant V_Z; sharp knee', 'Shunt voltage regulator', '5.6 V ≈ zero temp coeff'],
          ['Schottky Diode', 'Metal–Semiconductor junction', 'V_γ ≈ 0.2–0.3 V; no minority storage', 'SMPS, RF, fast switching', 'Ultra-fast; no reverse recovery'],
          ['Varactor (Varicap)', 'Reverse Bias PN junction', 'Voltage-variable C_j ∝ (V_0+V_R)⁻ⁿ', 'FM tuning, VCO, PLL', 'Acts as variable capacitor'],
          ['Tunnel (Esaki) Diode', 'Heavily doped degenerate PN', 'Negative differential resistance', 'Microwave oscillator', 'Quantum tunneling effect'],
          ['PIN Diode', 'P – Intrinsic – N layer', 'High breakdown, low C_j', 'RF switch & attenuator', 'Variable RF resistor'],
          ['LED / Laser Diode', 'Forward Bias direct-bandgap', 'Recombination emits photons (E = hc/λ)', 'Indicators, fiber optics', 'GaAs/GaAsP/GaN materials'],
          ['Photodiode', 'Reverse Bias optical window', 'Reverse current ∝ light intensity', 'Optical sensors, fiber RX', 'Fast light detection'],
          ['Capacitor (C) Filter', 'Shunt C across load R_L', 'V_r(pp) = I_dc / (2fC) for FWR', 'Low-current DC supplies', 'High diode surge current'],
          ['Choke-Input (LC) Filter', 'Series L + Shunt C', 'γ ≈ 1/(6√2 ω²LC), good reg.', 'High-current industrial DC', 'Independent of R_L (ideal)']
        ]
      }
    ],
    formulas: [
      'Mass-Action Law & Einstein Relation: n × p = n_i²  |  [[D_n|μ_n]] = [[D_p|μ_p]] = V_T = [[k T|q]] ≈ 25.85 mV (≈ 26 mV at 300 K)',
      'PN Junction Barrier Potential: V_0 = V_T ln([[N_A N_D|n_i²]])  |  Depletion Width: W ∝ √(V_0 + V_R)',
      'Shockley Diode Equation: I_D = I_s (e^(V_D / η V_T) − 1)  |  Dynamic Resistance: r_d = [[η V_T|I_D]] ≈ [[26 mV|I_D]] Ω (η = 1)',
      'Half-Wave Rectifier: I_dc = [[I_m|π]],  I_rms = [[I_m|2]],  γ = 1.21,  η_max = [[40.6%|1 + (R_f / R_L)]],  PIV = V_m,  f_r = f_in',
      'Full-Wave Rectifier: I_dc = [[2 I_m|π]],  I_rms = [[I_m|√2]],  γ = 0.482,  η_max = [[81.2%|1 + (R_f / R_L)]],  f_r = 2 f_in',
      'Form Factor & Ripple Factor: FF = [[I_rms|I_dc]]  |  γ = [[I_ac(rms)|I_dc]] = √(FF² − 1)',
      'Capacitor Filter (Full-Wave): V_r(pp) ≈ [[I_dc|2 f C]] = [[V_dc|2 f R_L C]],  V_r(rms) = [[V_r(pp)|2 √3]],  γ ≈ [[1|4 √3 f R_L C]]',
      'LC Choke-Input Filter (Full-Wave): γ = [[√2|3]] × [[X_C|X_L]] = [[1|6 √2 ω² L C]]',
      'Zener Regulator (ON Check): V_Th = V_in × [[R_L|R_s + R_L]] ≥ V_Z  |  I_s = [[V_in − V_Z|R_s]] = I_Z + I_L',
      'Zener Power & Load Limits: P_Z,max = V_Z × I_Z,max  |  R_L,min = [[V_Z R_s|V_in,min − V_Z]] (for I_ZK = 0),  Line Reg = [[ΔV_out|ΔV_in]]'
    ],
    workedExamples: [
      {
        title: 'Example 1.1: Mass-Action Law, Shockley Diode Current & Dynamic Resistance (Boylestad / Sedra-Smith)',
        problem: 'At 300 K (V_T = 26 mV), a silicon crystal with n_i = 1.5 × 10¹⁰ cm⁻³ is doped with N_D = 10¹⁶ cm⁻³ donor atoms. (a) Find the equilibrium electron and hole concentrations. (b) A Si diode (η = 1) has I_s = 10 pA. Find I_D and AC dynamic resistance r_d when V_D = 0.55 V.',
        steps: `Given Data:
Temperature, T = 300 K ⇒ V_T = 26 mV = 0.026 V
Intrinsic concentration, n_i = 1.5 × 10¹⁰ cm⁻³
Donor doping, N_D = 10¹⁶ cm⁻³
Reverse saturation current, I_s = 10 pA = 10 × 10⁻¹² A
Forward voltage, V_D = 0.55 V,  Ideality factor η = 1

Formula:
(a) Mass-Action Law: n × p = n_i²
(b) Shockley Equation: I_D = I_s (e^(V_D / η V_T) − 1)
Dynamic Resistance: r_d = [[η V_T|I_D]]

Step 1 (Part a — N-type সংখ্যাগরিষ্ঠ ও সংখ্যালঘু ক্যারিয়ার নির্ণয়):
Since N_D ≫ n_i, majority electrons n ≈ N_D = ==10¹⁶ cm⁻³==
Minority holes, p = [[n_i²|N_D]] = [[(1.5 × 10¹⁰)²|10¹⁶]]
= [[2.25 × 10²⁰|10¹⁶]] = ==2.25 × 10⁴ cm⁻³==

Step 2 (Part b — Shockley সমীকরণে I_D নির্ণয়):
Exponent = [[V_D|η V_T]] = [[0.55|1 × 0.026]] = 21.154
e^(21.154) ≈ 1.538 × 10⁹ (≫ 1, তাই −1 উপেক্ষাযোগ্য)
I_D ≈ (10 × 10⁻¹²) × (1.538 × 10⁹) = 0.01538 A = ==15.38 mA==

Step 3 (AC Dynamic Resistance r_d নির্ণয়):
r_d = [[η V_T|I_D]] = [[26 mV|15.38 mA]] = ==1.69 Ω==

Answer:
(a) n = ==10¹⁶ cm⁻³==, p = ==2.25 × 10⁴ cm⁻³==
(b) I_D ≈ ==15.38 mA==,  r_d ≈ ==1.69 Ω==`,
        shortcut: 'দ্রুত মনে রাখো: V_T = 26 mV হলে প্রতি 60 mV ভোল্টেজ বৃদ্ধিতে ডায়োড কারেন্ট ঠিক 10 গুণ বাড়ে (2.303 × 26 mV ≈ 60 mV/decade)!'
      },
      {
        title: 'Example 1.2: Full-Wave Bridge Rectifier with Practical Silicon Diodes (BCS Tech EEE / BPDB AE)',
        problem: 'A full-wave bridge rectifier is fed by a 230 V (rms), 50 Hz mains through a 10:1 step-down transformer. The load resistance is R_L = 1 kΩ. Using practical Si diodes (V_D = 0.7 V each, r_f = 0), calculate: (a) secondary peak voltage V_m, (b) peak output voltage V_p(out), (c) DC output voltage V_dc and current I_dc, (d) PIV rating of each diode, and (e) output ripple frequency.',
        diagram: 'fig-el-diode-vi-rect',
        steps: `Given Data:
Primary RMS voltage, V_1(rms) = 230 V,  Frequency f_in = 50 Hz
Turns ratio, N_1 : N_2 = 10 : 1
Load resistance, R_L = 1 kΩ = 1000 Ω
Forward drop per Si diode, V_D = 0.7 V

Formula:
V_2(rms) = [[V_1(rms)|10]],   V_m = √2 × V_2(rms)
Bridge V_p(out) = V_m − 2 V_D
V_dc = [[2 V_p(out)|π]],   I_dc = [[V_dc|R_L]]

Step 1 (Part a — ট্রান্সফরমারের সেকেন্ডারি RMS ও Peak ভোল্টেজ):
V_2(rms) = [[230|10]] = 23 V
V_m = √2 × 23 = 1.4142 × 23 = ==32.53 V==

Step 2 (Part b — Bridge-এ দুটি Si ডায়োড ড্রপ বাদ দিয়ে পিক আউটপুট):
প্রতি অর্ধচক্রে ২টি ডায়োড সিরিজে পরিবহন করে, তাই মোট ড্রপ = 2 × 0.7 = 1.4 V
V_p(out) = 32.53 − 1.4 = ==31.13 V==

Step 3 (Part c — গড় DC ভোল্টেজ ও লোড কারেন্ট):
V_dc = [[2 × 31.13|π]] = [[62.26|3.1416]] = ==19.82 V==
I_dc = [[19.82 V|1000 Ω]] = ==19.82 mA==

Step 4 (Part d — প্রতিটি ডায়োডের PIV রেটিং):
Bridge rectifier-এ রিভার্স বায়াসড ডায়োডের আড়াআড়ি সর্বোচ্চ ভোল্টেজ:
PIV = V_p(out) + V_D = 31.13 + 0.7 = ==31.83 V== (নিরাপত্তার জন্য কমপক্ষে 50 V ডায়োড নির্বাচনযোগ্য)

Step 5 (Part e — আউটপুট রিপল ফ্রিকোয়েন্সি):
f_r = 2 × f_in = 2 × 50 = ==100 Hz==

Answer:
(a) V_m = ==32.53 V==  (b) V_p(out) = ==31.13 V==  (c) V_dc = ==19.82 V==, I_dc = ==19.82 mA==
(d) PIV = ==31.83 V==  (e) f_r = ==100 Hz==`,
        shortcut: 'Bridge-এ সবসময় 2 × 0.7 = 1.4 V বিয়োগ করবে (Center-Tap-এ মাত্র 0.7 V)। আর Bridge-এর PIV হলো V_m (Center-Tap-এ 2 V_m)!'
      },
      {
        title: 'Example 1.3: Shunt Capacitor Filter Ripple & Required Capacitance (BUET / PGCB AE)',
        problem: 'A 50 Hz full-wave bridge rectifier with a capacitor filter supplies a load of I_dc = 50 mA at V_dc = 20 V (ideal peak output V_p = 20.5 V, so tolerable peak-to-peak ripple V_r(pp) = 1 V). Calculate: (a) required filter capacitance C, (b) RMS ripple voltage V_r(rms), and (c) percentage ripple factor γ. Also find C if a half-wave rectifier were used for the same ripple.',
        steps: `Given Data:
Mains frequency, f = 50 Hz (Full-wave ⇒ ripple frequency f_r = 2f = 100 Hz)
DC load current, I_dc = 50 mA = 0.05 A
DC output voltage, V_dc = 20 V
Allowable peak-to-peak ripple, V_r(pp) = 1 V

Formula:
Full-wave C-filter: V_r(pp) ≈ [[I_dc|2 f C]]
Triangular RMS ripple: V_r(rms) = [[V_r(pp)|2 √3]]
Ripple factor: γ = [[V_r(rms)|V_dc]] × 100%

Step 1 (Part a — Full-Wave ফিল্টার ক্যাপাসিট্যান্স C):
C = [[I_dc|2 f V_r(pp)]] = [[0.05|2 × 50 × 1]]
= [[0.05|100]] = 500 × 10⁻⁶ F = ==500 μF==

Step 2 (Part b — RMS Ripple ভোল্টেজ):
V_r(rms) = [[1|2 √3]] = [[1|3.4641]] = ==0.289 V==

Step 3 (Part c — শতাংশ Ripple Factor γ):
γ = [[0.289|20]] × 100% = ==1.44%==

Step 4 (Half-Wave হলে প্রয়োজনীয় C):
Half-wave-এ f_r = f = 50 Hz (অর্ধেক), তাই একই রিপলের জন্য C দ্বিগুণ লাগে:
C_HWR = [[I_dc|f V_r(pp)]] = [[0.05|50 × 1]] = ==1000 μF==

Answer:
(a) C = ==500 μF==  (b) V_r(rms) = ==0.289 V==  (c) γ = ==1.44%==  |  Half-Wave C = ==1000 μF==`,
        shortcut: 'Full-wave-এ 50 Hz-এ সহজ শর্টকাট: V_r(pp) ≈ I_dc(mA) / (0.1 × C(μF))। যাচাই: 50 / (0.1 × 500) = 1 V!'
      },
      {
        title: 'Example 1.4: Biased Parallel Clipper & Negative Clamper Output Peaks (BTCL / Bangladesh Bank AE)',
        problem: '(a) A positive-input sine wave V_in = 15 sin(ωt) V feeds a series resistor R = 1 kΩ into a parallel Si diode (cathode facing +5 V DC battery anode-to-ground, i.e., cathode connected to +5 V battery whose negative terminal is grounded). Find the positive and negative output peak voltages. (b) A square wave of ±12 V feeds a negative clamper using an ideal diode and capacitor C. Find the output peak-to-peak, positive peak, negative peak, and average DC level.',
        steps: `Given Data:
(a) Input sine wave, V_in(peak) = ±15 V
Series resistor R = 1 kΩ, Si diode drop V_γ = 0.7 V
Battery bias (positive polarity to cathode), V_B = +5 V
(b) Square wave ±12 V (so V_pp = 24 V), ideal diode clamper (Negative Clamper)

Formula:
(a) Diode conducts when V_in ≥ V_B + V_γ
(b) Clamper preserves V_pp; Negative clamper shifts positive peak to 0 V

Step 1 (Part a — Biased Parallel Clipper বিশ্লেষণ):
ডায়োডের অ্যানোড V_out নোডে এবং ক্যাথোড +5 V ব্যাটারিতে যুক্ত।
ডায়োড ON হওয়ার শর্ত: V_in ≥ 5 + 0.7 = 5.7 V।
যখন V_in ≥ 5.7 V (ধনাত্মক পিক +15 V অংশে): ডায়োড ON ⇒ আউটপুট ক্লিপড হয় V_out(max) = 5 + 0.7 = ==+5.7 V==।
যখন V_in < 5.7 V (পুরো ঋণাত্মক অর্ধচক্র সহ): ডায়োড OFF (Open) ⇒ আউটপুট ইনপুটকে অনুসরণ করে। তাই ঋণাত্মক পিক V_out(min) = ==−15 V==।

Step 2 (Part b — Ideal Negative Clamper বিশ্লেষণ):
ইনপুট V_in = +12 V অর্ধচক্রে Negative Clamper-এর ডায়োড (ক্যাথোড গ্রাউন্ডে) ON হয়।
তখন ক্যাপাসিটর চার্জ হয় V_C = +12 V এবং V_out = ==0 V== (সর্বোচ্চ পিক)।
ইনপুট V_in = −12 V অর্ধচক্রে ডায়োড OFF হয়। KVL প্রয়োগ করে:
V_out = V_in − V_C = −12 − 12 = ==−24 V== (সর্বনিম্ন পিক)।
Peak-to-Peak V_pp = 0 − (−24) = ==24 V== (অপরিবর্তিত!)
Square wave-এর গড় DC মান: V_dc = [[0 + (−24)|2]] = ==−12 V==।

Answer:
(a) Clipper: V_out(max) = ==+5.7 V==,  V_out(min) = ==−15 V==
(b) Clamper: V_pp = ==24 V==,  range = ==0 V to −24 V==,  DC shift = ==−12 V==`,
        shortcut: 'Clamper চেক করার উপায়: আউটপুট V_pp অবশ্যই ইনপুট V_pp-এর সমান হবে। Si ডায়োড হলে Negative Clamper-এ পজিটিভ পিক +0.7 V ও নেগেটিভ পিক −23.3 V!'
      },
      {
        title: 'Example 1.5: Zener Shunt Voltage Regulator — ON/OFF Check, Load Limits & Power Dissipation (BCS Written)',
        problem: 'In a Zener shunt regulator, V_in = 20 V, series resistor R_s = 220 Ω, Zener voltage V_Z = 10 V, and P_Z,max = 400 mW (assume I_ZK = 0 mA ideal knee). (a) Check whether the Zener is ON when R_L = 1 kΩ, and find V_L, I_s, I_L, I_Z, and P_Z. (b) Determine the minimum and maximum load resistance (R_L,min and R_L,max) for proper regulation.',
        diagram: 'fig-el-zener-reg',
        steps: `Given Data:
Input voltage, V_in = 20 V
Series resistor, R_s = 220 Ω
Zener voltage, V_Z = 10 V
Maximum Zener power rating, P_Z,max = 400 mW = 0.4 W
Test load, R_L = 1 kΩ = 1000 Ω

Formula:
Thevenin Check: V_Th = V_in × [[R_L|R_s + R_L]]
I_s = [[V_in − V_Z|R_s]],  I_L = [[V_Z|R_L]],  I_Z = I_s − I_L
I_Z,max = [[P_Z,max|V_Z]]

Step 1 (Part a — Thevenin Open-Circuit Check):
Zener-কে খুলে V_Th বের করি:
V_Th = 20 × [[1000|220 + 1000]] = [[20000|1220]] = 16.39 V
যেহেতু V_Th = 16.39 V > V_Z = 10 V, তাই Zener ==ON (Regulating)== অবস্থায় আছে এবং V_L = ==10 V==।

Step 2 (কারেন্ট ও Zener পাওয়ার নির্ণয়):
I_s = [[20 − 10|220]] = [[10|220]] = 0.04545 A = ==45.45 mA==
I_L = [[10|1000]] = 0.01 A = ==10 mA==
I_Z = I_s − I_L = 45.45 − 10 = ==35.45 mA==
P_Z = V_Z × I_Z = 10 × 0.03545 = ==354.5 mW== (< 400 mW, তাই সম্পূর্ণ নিরাপদ!)

Step 3 (Part b — R_L,min নির্ণয়, যখন V_Th = V_Z):
R_L,min = [[V_Z R_s|V_in − V_Z]] = [[10 × 220|20 − 10]] = [[2200|10]] = ==220 Ω==
(অর্থাৎ R_L < 220 Ω হলে Zener বন্ধ হয়ে যাবে!)

Step 4 (R_L,max নির্ণয়, যখন I_Z = I_Z,max):
I_Z,max = [[P_Z,max|V_Z]] = [[400 mW|10 V]] = 40 mA
সর্বনিম্ন নিরাপদ লোড কারেন্ট: I_L,min = I_s − I_Z,max = 45.45 − 40 = 5.45 mA
R_L,max = [[V_Z|I_L,min]] = [[10 V|0.00545 A]] ≈ ==1835 Ω== (≈ 1.83 kΩ)

Answer:
(a) Zener is ==ON==; V_L = ==10 V==, I_s = ==45.45 mA==, I_L = ==10 mA==, I_Z = ==35.45 mA==, P_Z = ==354.5 mW==
(b) Safe regulation range: ==220 Ω ≤ R_L ≤ 1835 Ω==`,
        shortcut: 'সবসময় V_Th চেক না করে V_L = V_Z বসাবে না! আর I_Z,max সবসময় I_L,min (সর্বোচ্চ R_L)-এ ঘটে — No-load (R_L = ∞) করলে এখানে I_Z = 45.45 mA > 40 mA হয়ে জেনার পুড়ে যেত!'
      }
    ],
    setterTraps: [
      'Bridge বনাম Center-Tap ডায়োড ড্রপ ফাঁদ: Si ডায়োড ধরলে Center-Tap-এ মাত্র ১টি ড্রপ (V_m − 0.7 V), কিন্তু Bridge Rectifier-এ একই সাথে ২টি ডায়োড সিরিজে থাকে তাই V_p(out) = V_m − 1.4 V বিয়োগ করতে হয়!',
      'PIV ফাঁদ: Bridge Rectifier-এর PIV = V_m (অর্থাৎ V_p(out) + 0.7 V), কিন্তু Center-Tap Full-Wave Rectifier-এর PIV = 2 V_m (দ্বিগুণ)!',
      'Zener ON/OFF ফাঁদ: পরীক্ষায় অনেক সময় ইচ্ছা করে ছোট R_L বা কম V_in দেওয়া হয় যেখানে V_Th < V_Z — তখন Zener OFF থাকে (I_Z = 0, V_L = V_Th)। অন্ধভাবে V_L = V_Z বসালেই পুরো অঙ্ক ০!',
      'Peak-to-Peak বনাম RMS Ripple ফাঁদ: Capacitor Filter সূত্র I_dc / (2fC) দেয় V_r(pp) (Peak-to-Peak), কিন্তু Ripple Factor γ = V_r(rms) / V_dc বের করতে অবশ্যই 2√3 দিয়ে ভাগ করে RMS বানাতে হবে!',
      'Shockley ও I_s তাপমাত্রা ফাঁদ: প্রতি 10 °C তাপমাত্রা বৃদ্ধিতে রিভার্স স্যাচুরেশন কারেন্ট I_s দ্বিগুণ হয় (রৈখিক নয়, সূচকীয় 2^(ΔT/10)), কিন্তু ফরোয়ার্ড ভোল্টেজ V_D প্রতি 1 °C বৃদ্ধিতে প্রায় −2 mV কমে।',
      'Extrinsic Semiconductor চার্জ ফাঁদ: N-type-এ বেশি ইলেকট্রন ও P-type-এ বেশি হোল থাকলেও উভয় ডোপড সেমিকন্ডাক্টর সামগ্রিকভাবে শূন্য চার্জযুক্ত (Electrically Neutral), কারণ প্রতিটি Donor/Acceptor আয়নে সমপরিমাণ বিপরীত চার্জ থাকে!'
    ],
    uncommonFramework: 'Diode, Clipper-Clamper বা Zener যেকোনো আনকমন সার্কিট এলে ৩-ধাপে সমাধান করো: (১) ডায়োডের অবস্থা অনুমান/যাচাই (Assume & Verify: Zener-এর ক্ষেত্রে আগে V_Th = V_in × R_L/(R_s+R_L) বের করো; Clamper-এর ক্ষেত্রে আগে সেই অর্ধচক্র ধরো যেখানে ডায়োড ON হয়), (২) আদর্শ নাকি Si (0.7 V) মডেল তা স্পষ্ট লিখে KVL/KCL বসাও, (৩) অনুমানের বৈধতা যাচাই করো (ON ডায়োডে I_D ≥ 0 এবং OFF ডায়োডে V_D ≤ V_γ; Zener-এ I_ZK ≤ I_Z ≤ I_Z,max)। এতে যেকোনো নতুন পোলারিটির সার্কিট ১০০% নির্ভুল হবে।',
    mcqs: [
      {
        q: 'In an N-type semiconductor at thermal equilibrium, if donor doping N_D is increased 4 times, the minority hole concentration p_n will:',
        options: ['Decrease to 1/4', 'Increase 4 times', 'Remain unchanged', 'Increase 16 times'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Mass-Action Law:\nn_n × p_n = n_i² ⇒ p_n = [[n_i²|N_D]]\nতাই N_D ৪ গুণ বাড়ালে সংখ্যালঘু হোল ঘনত্ব ==1/4== হয়ে যায়।'
      },
      {
        q: 'An N-type silicon bar is electrically:',
        options: ['Negatively charged', 'Positively charged', 'Electrically neutral', 'Charged only at 0 K'],
        ans: 2,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\nপ্রতিটি Pentavalent donor পরমাণু একটি মুক্ত ইলেকট্রন দিলে নিজে একটি ধনাত্মক স্থির আয়নে পরিণত হয়, তাই মোট চার্জ ==Electrically neutral (0)==।'
      },
      {
        q: 'The Einstein relation links diffusion constant D and carrier mobility μ as:',
        options: ['D × μ = V_T', 'D / μ = V_T', 'μ / D = V_T', 'D / μ = q / kT'],
        ans: 1,
        examTag: 'BUET EEE / BTCL AE',
        tag: 'BUET EEE / BTCL AE',
        exp: 'Formula:\nEinstein Relation: [[D_n|μ_n]] = [[D_p|μ_p]] = V_T = [[k T|q]] ≈ ==25.85 mV== at 300 K।'
      },
      {
        q: 'Approximately how much does the forward voltage drop of a silicon PN diode change for a 10 °C rise in temperature?',
        options: ['Increases by 20 mV', 'Decreases by 2 mV', 'Doubles', 'Decreases by 20 mV'],
        ans: 3,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Calculation:\nSi ডায়োডের V_D তাপমাত্রা সহগ ≈ −2 mV/°C।\n10 °C বৃদ্ধিতে পরিবর্তন = 10 × (−2 mV) = ==−20 mV (decreases by 20 mV)==।'
      },
      {
        q: 'The reverse saturation current I_s of a semiconductor diode approximately doubles for every:',
        options: ['10 °C rise in temperature', '5 °C rise in temperature', '1 °C rise in temperature', '25 °C rise in temperature'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nতাপীয়ভাবে EHP বৃদ্ধি পাওয়ায় প্রতি ==10 °C== তাপমাত্রা বৃদ্ধিতে I_s প্রায় দ্বিগুণ (2×) হয়।'
      },
      {
        q: 'What is the dynamic (AC) resistance r_d of a silicon diode (η = 1, V_T = 26 mV) carrying a DC forward current of 13 mA?',
        options: ['0.5 Ω', '26 Ω', '13 Ω', '2 Ω'],
        ans: 3,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula:\nr_d = [[η V_T|I_D]] = [[26 mV|13 mA]] = ==2 Ω==।'
      },
      {
        q: 'The maximum theoretical rectification efficiency of a Full-Wave Bridge Rectifier (ideal diodes) is:',
        options: ['40.6%', '50.0%', '81.2%', '95.4%'],
        ans: 2,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Formula:\nη_max = [[8|π²]] × 100% = [[8|9.8696]] × 100% = ==81.2%== (HWR-এ 40.6%)।'
      },
      {
        q: 'The ripple factor γ of an unfiltered Half-Wave Rectifier is:',
        options: ['0.482', '1.21', '1.11', '0.707'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula:\nHWR Form Factor = [[π|2]] = 1.57\nγ = √(1.57² − 1) = ==1.21== (121%)।'
      },
      {
        q: 'If a Full-Wave Center-Tap Rectifier has a peak voltage V_m across each half of the secondary winding, the minimum PIV rating of each ideal diode must be:',
        options: ['V_m / 2', 'V_m', '√2 V_m', '2 V_m'],
        ans: 3,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\nএকটি ডায়োড ON হলে আউটপুট +V_m এবং অপর সেকেন্ডারি অর্ধের প্রান্ত −V_m হওয়ায় অফ ডায়োডের আড়াআড়ি বিভব পার্থক্য = ==2 V_m==।'
      },
      {
        q: 'Which rectifier topology has the highest Transformer Utilization Factor (TUF = 0.812)?',
        options: ['Full-Wave Bridge Rectifier', 'Full-Wave Center-Tap Rectifier', 'Half-Wave Rectifier', 'All have equal TUF'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Concept:\nTUF তুলনা: HWR = 0.287, Center-Tap = 0.693, **Bridge = ==0.812==** (সর্বোচ্চ)।'
      },
      {
        q: 'A 50 Hz mains drives a Full-Wave Bridge Rectifier. What is the fundamental ripple frequency at the output?',
        options: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'],
        ans: 2,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Formula:\nFull-Wave rectifier-এ f_r = 2 × f_in = 2 × 50 = ==100 Hz==।'
      },
      {
        q: 'A full-wave bridge rectifier uses a 20 V (rms) secondary winding and practical Si diodes (0.7 V each). What is the approximate peak output voltage V_p(out)?',
        options: ['18.6 V', '26.9 V', '27.6 V', '28.3 V'],
        ans: 1,
        examTag: 'BUET EEE / PGCB AE',
        tag: 'BUET EEE / PGCB AE',
        exp: 'Calculation:\nV_m = √2 × 20 = 28.28 V\nBridge-এ ২টি Si ডায়োড: V_p(out) = 28.28 − 2(0.7) = ==26.88 V ≈ 26.9 V==।'
      },
      {
        q: 'A 50 Hz full-wave rectifier with a shunt capacitor C = 1000 μF supplies I_dc = 100 mA. The approximate peak-to-peak ripple voltage V_r(pp) is:',
        options: ['0.5 V', '4.0 V', '2.0 V', '1.0 V'],
        ans: 3,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula:\nV_r(pp) ≈ [[I_dc|2 f C]] = [[0.1|2 × 50 × 1000 × 10⁻⁶]] = [[0.1|0.1]] = ==1.0 V==।'
      },
      {
        q: 'Which filter provides the best voltage regulation under widely varying load currents?',
        options: ['Choke-Input (LC) filter', 'Shunt Capacitor (C) filter', 'Pi (CLC) filter', 'Unfiltered rectifier'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Concept:\n**Choke-Input (LC)** ফিল্টারে আউটপুট ভোল্টেজ প্রায় গড় মান 0.636 V_m-এ থাকে এবং লোড পরিবর্তনে ভোল্টেজ ড্রপ অনেক কম হয়।'
      },
      {
        q: 'A diode clamper circuit always requires which minimum set of components?',
        options: ['Diode and resistor only', 'Diode and inductor', 'Capacitor, diode, and resistor', 'Two Zener diodes only'],
        ans: 2,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Concept:\nClamper (DC Restorer)-এ চার্জ ধরে রাখার জন্য **Capacitor (C)**, পথ নির্ধারণে **Diode (D)** এবং বড় টাইম কনস্ট্যান্ট τ = R_L C ≫ T/2 নিশ্চিত করতে **Resistor (R_L)** বাধ্যতামূলক।'
      },
      {
        q: 'If a ±10 V square wave is fed to an ideal positive clamper, the output waveform swings between:',
        options: ['0 V and +10 V', '0 V and +20 V', '−10 V and +10 V', '−20 V and 0 V'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nPositive clamper নেগেটিভ পিককে 0 V-এ তুলে আনে এবং V_pp = 20 V অপরিবর্তিত থাকে ⇒ ==0 V to +20 V==।'
      },
      {
        q: 'In a Zener regulator with V_in = 12 V, R_s = 100 Ω, V_Z = 8 V, and R_L = 100 Ω, what is the load voltage V_L?',
        options: ['6 V', '4 V', '8 V', '10 V'],
        ans: 0,
        examTag: 'BUET EEE / BCS Tech',
        tag: 'BUET EEE / BCS Tech',
        exp: 'Thevenin ON/OFF Check:\nV_Th = 12 × [[100|100 + 100]] = ==6 V==\nযেহেতু V_Th (6 V) < V_Z (8 V), তাই Zener **OFF**! সুতরাং V_L = ==6 V== (8 V নয় — এটি ক্লাসিক ফাঁদ!)।'
      },
      {
        q: 'A Zener diode rated at 6.8 V and 340 mW can safely carry a maximum continuous Zener current of:',
        options: ['20 mA', '34 mA', '68 mA', '50 mA'],
        ans: 3,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Formula:\nI_Z,max = [[P_Z,max|V_Z]] = [[340 mW|6.8 V]] = ==50 mA==।'
      },
      {
        q: 'Which breakdown voltage Zener diode exhibits a temperature coefficient closest to zero?',
        options: ['2.4 V', '3.3 V', '5.6 V', '12 V'],
        ans: 2,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\nপ্রায় ==5.6 V== জেনারে নেগেটিভ (Zener effect) ও পজিটিভ (Avalanche effect) তাপমাত্রা সহগ পরস্পরকে বাতিল করে।'
      },
      {
        q: 'Which diode has the lowest forward voltage drop (~0.2–0.3 V) and virtually zero reverse recovery time because it uses only majority carriers?',
        options: ['Zener diode', 'Schottky diode', 'PIN diode', 'Ordinary Si power diode'],
        ans: 1,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Concept:\n**Schottky diode** একটি Metal–Semiconductor জংশন; এতে minority carrier charge storage নেই, তাই এটি আল্ট্রা-ফাস্ট ও কম ড্রপযুক্ত।'
      }
    ],
    written: [
      {
        q: 'Derive the expressions for DC average current (I_dc), RMS current (I_rms), Form Factor, Ripple Factor (γ = 0.482), and Maximum Rectification Efficiency (η_max = 81.2%) for a Full-Wave Bridge Rectifier feeding a resistive load R_L. Also state its two major advantages over a Center-Tap rectifier.',
        marks: '10 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: '1. Circuit current waveform i(θ) = I_m sin θ (0 to π), period T = π | 2. Integrate for I_dc = 2I_m/π | 3. Integrate i² for I_rms = I_m/√2 | 4. Compute FF, γ, η_max | 5. Contrast PIV and TUF vs Center-Tap.',
        diagram: 'fig-el-diode-vi-rect',
        modelAnswer: `Full-Wave Bridge Rectifier Derivation:
Let the secondary voltage be v_s = V_m sin θ, ideal diodes (R_f = 0), so load current is:
i_L(θ) = I_m sin θ  for 0 ≤ θ ≤ π  (where I_m = [[V_m|R_L]], period = π radians)

Step 1 (Average / DC Current I_dc নির্ণয়):
I_dc = [[1|π]] ∫₀^π I_m sin θ dθ = [[I_m|π]] [−cos θ]₀^π
= [[I_m|π]] [−(−1) − (−1)] = ==[[2 I_m|π]]== ≈ 0.636 I_m

Step 2 (RMS Current I_rms নির্ণয়):
I_rms² = [[1|π]] ∫₀^π I_m² sin²θ dθ = [[I_m²|2π]] ∫₀^π (1 − cos 2θ) dθ
= [[I_m²|2π]] [θ − [[sin 2θ|2]]]₀^π = [[I_m²|2]]
⇒ I_rms = ==[[I_m|√2]]== ≈ 0.707 I_m

Step 3 (Form Factor ও Ripple Factor নির্ণয়):
Form Factor, FF = [[I_rms|I_dc]] = [[I_m / √2|2 I_m / π]] = [[π|2 √2]] = ==1.11==
Ripple Factor, γ = √(FF² − 1) = √(1.1107² − 1) = √(0.2337) = ==0.482 (48.2%)==

Step 4 (সর্বোচ্চ দক্ষতা η_max নির্ণয়):
P_dc = I_dc² R_L = [[4 I_m²|π²]] R_L
P_ac = I_rms² R_L = [[I_m²|2]] R_L
η_max = [[P_dc|P_ac]] × 100% = [[4 / π²|1 / 2]] × 100% = [[8|π²]] × 100% = ==81.2%==

Step 5 (Center-Tap-এর তুলনায় ২টি প্রধান সুবিধা):
1. কোনো Center-Tap ট্রান্সফরমার লাগে না এবং TUF সর্বোচ্চ (==0.812== বনাম 0.693)।
2. প্রতিটি ডায়োডের PIV কেবল ==V_m== (Center-Tap-এর 2 V_m-এর অর্ধেক)।`
      },
      {
        q: 'In a Zener voltage regulator, V_in varies from 18 V to 24 V, R_s = 150 Ω, V_Z = 9 V, I_ZK = 5 mA, and P_Z,max = 630 mW. Find: (a) maximum allowable Zener current I_Z,max, (b) minimum and maximum permissible load current (I_L,min, I_L,max) for guaranteed regulation across the entire input range, and (c) the permissible range of R_L.',
        marks: '10 Marks • BUET EEE / BPDB AE',
        framework: '1. Find I_Z,max = P_Z,max / V_Z | 2. Find I_s,min (at V_in,min) and I_s,max (at V_in,max) | 3. I_L,max = I_s,min − I_ZK; I_L,min = I_s,max − I_Z,max | 4. Convert to R_L,min and R_L,max.',
        diagram: 'fig-el-zener-reg',
        modelAnswer: `Given Data:
V_in,min = 18 V,  V_in,max = 24 V
R_s = 150 Ω,  V_Z = 9 V
I_ZK (I_Z,min) = 5 mA,  P_Z,max = 630 mW

Step 1 (সর্বোচ্চ Zener কারেন্ট I_Z,max নির্ণয়):
I_Z,max = [[P_Z,max|V_Z]] = [[630 mW|9 V]] = ==70 mA==

Step 2 (সর্বনিম্ন ও সর্বোচ্চ সোর্স কারেন্ট নির্ণয়):
I_s,min = [[V_in,min − V_Z|R_s]] = [[18 − 9|150]] = [[9|150]] = 0.06 A = ==60 mA==
I_s,max = [[V_in,max − V_Z|R_s]] = [[24 − 9|150]] = [[15|150]] = 0.10 A = ==100 mA==

Step 3 (নিরাপদ লোড কারেন্ট সীমা I_L,max ও I_L,min):
সবচেয়ে খারাপ কম-ইনপুট অবস্থায় (V_in = 18 V):
I_L,max = I_s,min − I_ZK = 60 − 5 = ==55 mA==
সবচেয়ে খারাপ উচ্চ-ইনপুট অবস্থায় (V_in = 24 V):
I_L,min = I_s,max − I_Z,max = 100 − 70 = ==30 mA==

Step 4 (অনুমোদিত লোড রোধ R_L সীমা):
R_L,min = [[V_Z|I_L,max]] = [[9 V|55 mA]] = ==163.64 Ω==
R_L,max = [[V_Z|I_L,min]] = [[9 V|30 mA]] = ==300 Ω==

Answer:
(a) I_Z,max = ==70 mA==
(b) Load current range: ==30 mA ≤ I_L ≤ 55 mA==
(c) Load resistance range: ==163.64 Ω ≤ R_L ≤ 300 Ω==`
      },
      {
        q: 'Distinguish between Drift and Diffusion currents in a semiconductor. Derive the small-signal dynamic resistance r_d = η V_T / I_D from the Shockley diode equation, and calculate r_d at I_D = 5 mA and I_D = 0.2 mA for a silicon diode (η = 1, T = 300 K).',
        marks: '8 Marks • BTCL AE / Bangladesh Bank AE',
        framework: '1. Define Drift (E-field driven) vs Diffusion (concentration gradient driven) with equations | 2. Differentiate Shockley equation w.r.t. V_D | 3. Invert to get r_d = η V_T / I_D | 4. Plug 5 mA and 0.2 mA.',
        modelAnswer: `Part A — Drift বনাম Diffusion Current:
1. Drift Current: বাহ্যিক বৈদ্যুতিক ক্ষেত্র (E) প্রয়োগে ক্যারিয়ারের প্রবাহ। J_drift = q (n μ_n + p μ_p) E = σ E। এটি ওহমের সূত্র মেনে চলে।
2. Diffusion Current: চার্জ ঘনত্বের পার্থক্য (dn/dx বা dp/dx)-এর কারণে উচ্চ ঘনত্ব থেকে নিম্ন ঘনত্বে ক্যারিয়ারের প্রবাহ। J_diff,n = q D_n [[dn|dx]], J_diff,p = −q D_p [[dp|dx]]। Einstein Relation: [[D|μ]] = V_T।

Part B — Derivation of Dynamic Resistance r_d:
Shockley equation:
I_D = I_s (e^(V_D / η V_T) − 1)
উভয় পক্ষকে V_D সাপেক্ষে অন্তরীকরণ করে:
[[dI_D|dV_D]] = [[I_s|η V_T]] e^(V_D / η V_T)
যেহেতু I_D + I_s = I_s e^(V_D / η V_T), তাই:
[[dI_D|dV_D]] = [[I_D + I_s|η V_T]] ≈ [[I_D|η V_T]]  (কারণ ফরোয়ার্ড বায়াসে I_D ≫ I_s)
উল্টে দিয়ে AC dynamic resistance:
r_d = [[dV_D|dI_D]] = ==[[η V_T|I_D]]==

Part C — Numerical (η = 1, V_T = 26 mV at 300 K):
(i) For I_D = 5 mA:  r_d = [[26 mV|5 mA]] = ==5.2 Ω==
(ii) For I_D = 0.2 mA: r_d = [[26 mV|0.2 mA]] = ==130 Ω==`
      },
      {
        q: 'A 100 Hz sinusoidal input V_in = 10 sin(ωt) V drives a full-wave bridge rectifier feeding a 1 kΩ load with a shunt capacitor filter. (a) What capacitance C is required to limit the ripple factor γ to 2%? (b) Explain briefly how a negative clamper shifts a ±10 V square wave without distorting its shape, and state the condition for R_L C.',
        marks: '8 Marks • BCS Technical EEE 200 Written',
        framework: '1. Use γ = 1 / (4√3 f R_L C) for Full-Wave C-filter | 2. Solve for C | 3. State capacitor charging on positive half, KVL discharge on negative half | 4. State τ = R_L C ≫ T/2.',
        modelAnswer: `Part A — Full-Wave Capacitor Filter Design:
Given Data:
f = 100 Hz,  R_L = 1 kΩ = 1000 Ω,  γ = 2% = 0.02

Formula:
γ = [[1|4 √3 f R_L C]]

Calculation:
C = [[1|4 √3 f R_L γ]] = [[1|4 × 1.732 × 100 × 1000 × 0.02]]
= [[1|13856.4]] = 72.17 × 10⁻⁶ F = ==72.2 μF==
(ব্যবহারিক স্ট্যান্ডার্ড মান: ==100 μF== নির্বাচন করা হবে)

Part B — Negative Clamper Operating Principle:
1. পজিটিভ অর্ধচক্রে (+10 V): ডায়োড (ক্যাথোড গ্রাউন্ডে) Forward-Biased হয়ে শর্ট হয়, ফলে ক্যাপাসিটর V_C = +10 V-এ চার্জ হয় এবং V_out = ==0 V== থাকে।
2. নেগেটিভ অর্ধচক্রে (−10 V): ডায়োড Reverse-Biased (Open) হয়। KVL অনুসারে V_out = V_in − V_C = −10 − 10 = ==−20 V==।
3. ওয়েভফর্মের আকৃতি অপরিবর্তিত থাকে (V_pp = 20 V), কেবল DC লেভেল −10 V-এ নেমে যায়।
4. Distortion-free শর্ত: ডিসচার্জ টাইম কনস্ট্যান্ট **τ = R_L C ≫ T/2** (সাধারণত 5 R_L C ≥ 10 T)।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Bipolar Junction Transistors (BJT) — CB/CE/CC Configurations, Biasing Stability, DC Load Line & Small-Signal Models
  // =========================================================================
  {
    id: 'eee-el-ch2-bjt-biasing-models',
    title: 'Chapter 2: Bipolar Junction Transistors (BJT) — CB/CE/CC Configurations, Biasing Stability, DC Load Line & Small-Signal Models',
    textbook: 'Robert L. Boylestad (Ch. 3–5) • Sedra & Smith (Ch. 6–7) • V.K. Mehta • B.L. Theraja • BCS Technical EEE 200 Written & AE',
    basicsBn: 'Bipolar Junction Transistor (BJT) হলো একটি কারেন্ট-কন্ট্রোলড থ্রি-টার্মিনাল ডিভাইস (Base, Collector, Emitter), যেখানে ইলেকট্রন ও হোল উভয় ক্যারিয়ারই পরিবহনে অংশ নেয় (তাই "Bipolar")। অ্যাম্প্লিফায়ার হিসেবে কাজ করতে BJT-কে Active অঞ্চলে (BE জংশন Forward, CB জংশন Reverse) বায়াস করতে হয়। BCS Technical EEE 200 Written এবং BUET, BTCL, Bangladesh Bank AE, PGCB ও BPDB পরীক্ষায় α–β সম্পর্ক, Leakage Current (I_CEO = (1+β)I_CBO), Voltage-Divider Bias-এর Exact Thevenin বিশ্লেষণ, Saturation যাচাই (β_forced < β), Stability Factor (S) ও Thermal Runaway এবং Small-Signal Hybrid-π / r_e মডেল থেকে নিশ্চিত প্রশ্ন আসে। এই অধ্যায়ে সম্পূর্ণ BJT ডিসি ও এসি বিশ্লেষণ সহজ বাংলা-ইংরেজি ফরম্যাটে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'BJT Structure (NPN vs PNP), Carrier Doping & Four Operating Regions',
        body: 'BJT-এর তিনটি স্তরের ডোপিং ও পুরুত্ব ইচ্ছাকৃতভাবে অপ্রতিসম (Asymmetric) রাখা হয় যাতে প্রায় সব ক্যারিয়ার বেসে রিকম্বাইন না করে কালেক্টরে পৌঁছায় এবং উচ্চ কারেন্ট গেইন β পাওয়া যায়।',
        bullets: [
          'তিনটি অঞ্চলের ডোপিং ও প্রস্থ: **Emitter (E)** = Heavily doped (সর্বোচ্চ ডোপিং, মধ্যম প্রস্থ); **Base (B)** = Lightly doped এবং **Extremely thin** (রিকম্বিনেশন কমাতে); **Collector (C)** = Moderately doped এবং **Widest area** (সর্বোচ্চ তাপ নিঃসরণের জন্য)।',
          'কারেন্ট সমীকরণ (সর্বদা সত্য): **I_E = I_B + I_C**। কালেক্টর ও এমিটার সর্বদা বেসের তুলনায় অনেক বড় (I_C ≈ I_E, কারণ I_B সাধারণত μA রেঞ্জে এবং I_C, I_E mA রেঞ্জে)।',
          'Active Region (Amplifier Mode): **BE Forward-Biased** (Si-তে V_BE ≈ 0.7 V) এবং **CB Reverse-Biased** (V_CE > V_CE,sat)। এখানে I_C = β I_B + I_CEO ≈ β I_B এবং ট্রানজিস্টর রৈখিক অ্যাম্প্লিফায়ার হিসেবে কাজ করে।',
          'Saturation Region (Switch ON): **BE ও CB উভয় জংশন Forward-Biased**। এখানে V_CE = V_CE,sat ≈ **0.2 V** (Si), এবং I_C < β I_B অর্থাৎ **β_forced = [[I_C(sat)|I_B]] < β**। এটাই Saturation যাচাইয়ের একমাত্র নিখুঁত শর্ত!',
          'Cutoff Region (Switch OFF): **BE ও CB উভয় জংশন Reverse-Biased**। I_B = 0, I_C = I_CEO ≈ 0 এবং V_CE ≈ V_CC। Digital ইনভার্টার/সুইচে BJT কেবল Cutoff ও Saturation অঞ্চলে কাজ করে।',
          'Reverse-Active Region: BE Reverse ও CB Forward। ডোপিং অপ্রতিসম হওয়ায় রিভার্স গেইন β_R খুব ছোট (0.1–5); তবে TTL লজিক গেটে এটি ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'CB, CE & CC Configurations — α, β, γ Relations & Leakage Currents (I_CBO, I_CEO)',
        body: 'যে টার্মিনাল ইনপুট ও আউটপুট উভয়ে কমন থাকে তার নামানুসারে BJT কনফিগারেশন তিন প্রকার — Common-Base (CB), Common-Emitter (CE) ও Common-Collector (CC / Emitter Follower)।',
        bullets: [
          'Common-Base (CB) Current Gain (α): α_dc = [[I_C|I_E]] (সাধারণত **0.95 থেকে 0.998**, সর্বদা < 1)। এতে ইনপুট ইম্পিড্যান্স খুব কম (~20–50 Ω), আউটপুট ইম্পিড্যান্স খুব বেশি (MΩ) এবং কোনো কারেন্ট গেইন নেই, কিন্তু ভোল্টেজ গেইন বেশি (ফেজ শিফট **0°**)।',
          'Common-Emitter (CE) Current Gain (β): β_dc = [[I_C|I_B]] (সাধারণত **50 থেকে 300**)। সবচেয়ে বেশি ব্যবহৃত কনফিগারেশন কারণ এতে **উচ্চ কারেন্ট গেইন ও উচ্চ ভোল্টেজ গেইন উভয়ই** পাওয়া যায় (সর্বোচ্চ পাওয়ার গেইন!) এবং **180° ফেজ ইনভার্সন** ঘটে।',
          'Common-Collector (CC / Emitter Follower) Gain (γ): γ = [[I_E|I_B]] = **1 + β**। এতে ভোল্টেজ গেইন **A_v ≈ 1** (0° ফেজ), সর্বোচ্চ ইনপুট ইম্পিড্যান্স ও সর্বনিম্ন আউটপুট ইম্পিড্যান্স — তাই এটি **Impedance Matching / Buffer** হিসেবে ব্যবহৃত হয়।',
          'α এবং β-এর পারস্পরিক সম্পর্ক: **α = [[β|1 + β]]** এবং **β = [[α|1 − α]]**। লক্ষ্য করো: α = 0.98 হলে β = 49, আর α = 0.99 হলে β = 99 (মাত্র 1% α পরিবর্তনে β দ্বিগুণ হয়ে যায়!)।',
          'Leakage Currents (I_CBO ও I_CEO): CB কনফিগারেশনে এমিটার ওপেন থাকলে (I_E = 0) I_C = I_CBO (nA–μA)। CE কনফিগারেশনে বেস ওপেন থাকলে (I_B = 0) I_C = I_CEO = ==(1 + β) I_CBO==! তাই CE-তে লিকেজ কারেন্ট (1+β) গুণ বেশি।',
          'সম্পূর্ণ কালেক্টর কারেন্ট সমীকরণ: **I_C = α I_E + I_CBO = β I_B + (1 + β) I_CBO**। Early Effect (Base-Width Modulation)-এর কারণে V_CE বাড়লে কার্যকর বেস প্রস্থ কমে, ফলে I_C সামান্য বাড়ে এবং আউটপুট রোধ হয় r_o = [[V_A|I_C]] (V_A = Early Voltage, 50–150 V)।'
        ]
      },
      {
        heading: 'BJT Biasing Circuits — Fixed, Collector-Feedback, Emitter & Voltage-Divider Bias',
        body: 'স্থির ও তাপমাত্রা-নিরপেক্ষ Q-point (I_CQ, V_CEQ) বজায় রাখার জন্য বায়াসিং নেটওয়ার্ক ডিজাইন করা হয়। Voltage-Divider Bias (Self-Bias) সবচেয়ে বেশি স্থিতিশীল এবং পরীক্ষায় সবচেয়ে বেশি আসে।',
        diagram: 'fig-el-bjt-bias',
        bullets: [
          'Fixed-Bias Circuit: কেবল V_CC থেকে একটি R_B রোধ বেসে যুক্ত থাকে। I_B = [[V_CC − V_BE|R_B]], I_C = β I_B, V_CE = V_CC − I_C R_C। অত্যন্ত সহজ কিন্তু β-এর ওপর পুরোপুরি নির্ভরশীল (Stability Factor S = 1 + β, **সবচেয়ে খারাপ স্থিতিশীলতা**)।',
          'Collector-to-Base Feedback Bias: R_B সরাসরি কালেক্টর থেকে বেসে যুক্ত (Negative Feedback)। I_B = [[V_CC − V_BE|R_B + (β + 1) R_C]]। তাপমাত্রা বা β বাড়লে I_C বাড়ে → V_C কমে → I_B কমে → I_C নিয়ন্ত্রণে থাকে।',
          'Emitter-Stabilized Bias: Fixed-bias-এর এমিটারে একটি R_E যুক্ত করা হয়। I_B = [[V_CC − V_BE|R_B + (β + 1) R_E]]। নেগেটিভ ফিডব্যাকের কারণে β পরিবর্তনে Q-point অনেক স্থিতিশীল থাকে।',
          'Voltage-Divider Bias — Exact Thevenin Analysis (সর্বদা সঠিক!): R_1 ও R_2 নেটওয়ার্ককে বেস থেকে খুলে Thevenin তুল্য বের করো: **V_Th = V_CC × [[R_2|R_1 + R_2]]** এবং **R_Th = R_1 ∥ R_2 = [[R_1 R_2|R_1 + R_2]]**। তারপর বেস-এমিটার লুপে KVL: **I_B = [[V_Th − V_BE|R_Th + (β + 1) R_E]]**, I_C = β I_B, V_CE = V_CC − I_C R_C − I_E R_E ≈ V_CC − I_C (R_C + R_E)।',
          'Approximate Analysis Rule (কখন শর্টকাট বৈধ?): যদি **β R_E ≥ 10 R_2** হয়, তবে বেস কারেন্ট I_B উপেক্ষা করা যায় ⇒ V_B ≈ V_CC × [[R_2|R_1 + R_2]], V_E = V_B − V_BE, I_E = [[V_E|R_E]] ≈ I_C। এতে Q-point β থেকে **প্রায় সম্পূর্ণ স্বাধীন** হয়ে যায়!',
          'Biasing Design থাম্ব-রুল (সর্বোচ্চ সুইং ও স্থিতিশীলতার জন্য): সাধারণত V_E ≈ 0.1 V_CC (1–2 V), V_CEQ ≈ 0.45–0.5 V_CC এবং V_RC ≈ 0.4 V_CC রাখা হয়।'
        ]
      },
      {
        heading: 'DC Load Line, Q-Point Selection & Maximum Symmetrical Swing',
        body: 'আউটপুট বৈশিষ্ট্যরেখার (I_C বনাম V_CE) ওপর DC লুপের সরলরেখা আঁকলে পাওয়া যায় DC Load Line, এবং এতে নির্ধারিত স্থির অপারেটিং বিন্দুটি হলো Q-Point (Quiescent Point)।',
        bullets: [
          'DC Load Line সমীকরণ: **V_CE = V_CC − I_C (R_C + R_E)**। এটি I_C–V_CE প্লেনে একটি সরলরেখা যার ঢাল (Slope) = **−[[1|R_C + R_E]]**।',
          'দুটি প্রান্তবিন্দু (Intercepts): (ক) **Saturation point (V_CE = 0)**: I_C(sat) = [[V_CC|R_C + R_E]] (Y-axis)। (খ) **Cutoff point (I_C = 0)**: V_CE(cutoff) = V_CC (X-axis)।',
          'সর্বোচ্চ প্রতিসম আউটপুট সুইং (Maximum Symmetrical Swing): Q-point যদি DC লোড লাইনের **ঠিক মধ্যবিন্দুতে** থাকে — অর্থাৎ **V_CEQ = [[V_CC|2]]** এবং **I_CQ = [[V_CC|2 (R_C + R_E)]]** — তবে পজিটিভ ও নেগেটিভ পিক উভয় দিকেই ক্লিপিং ছাড়া সর্বোচ্চ আউটপুট পাওয়া যায়!',
          'AC Load Line বনাম DC Load Line: এসি সিগন্যালের জন্য ক্যাপাসিটর শর্ট হয়, তাই AC লোড রোধ r_ac = R_C ∥ R_L (R_E বাইপাসড হলে)। AC লোড লাইন সর্বদা Q-point দিয়ে অতিক্রম করে এবং এর ঢাল **−[[1|r_ac]]** (DC লোড লাইনের চেয়ে খাড়া!)।',
          'AC Load Line-এ সর্বোচ্চ পিক সুইং: V_p(max) = min(V_CEQ, I_CQ × r_ac)। Q-point AC লোড লাইনের মধ্যবিন্দুতে হলে I_CQ = [[V_CC|R_DC + r_ac]]।'
        ]
      },
      {
        heading: 'Stability Factors (S, S\', S\'\') & Thermal Runaway Prevention',
        body: 'তাপমাত্রা বৃদ্ধির ফলে I_CO (I_CBO), V_BE ও β পরিবর্তিত হয়ে Q-point সরে যায়; এমনকি অস্থির বায়াসে ট্রানজিস্টর নিজেই উত্তপ্ত হয়ে পুড়ে যেতে পারে (Thermal Runaway)।',
        bullets: [
          'তিনটি Stability Factor-এর সংজ্ঞা: (১) **S = [[∂I_C|∂I_CO]]** (ধ্রুব V_BE, β — সবচেয়ে গুরুত্বপূর্ণ!), (২) **S\' = [[∂I_C|∂V_BE]]** (ধ্রুব I_CO, β), এবং (৩) **S\'\' = [[∂I_C|∂β]]** (ধ্রুব I_CO, V_BE)। আদর্শভাবে S-এর মান সর্বনিম্ন (**1**) হতে হবে।',
          'সাধারণ Stability Factor S সূত্র: **S = [[1 + β|1 − β (∂I_B / ∂I_C)]]**। এই এক সূত্র থেকেই সব বায়াস সার্কিটের S বের করা যায়!',
          'বিভিন্ন সার্কিটে S-এর মান: (ক) **Fixed Bias**: ∂I_B/∂I_C = 0 ⇒ **S = 1 + β** (সর্বোচ্চ ও সবচেয়ে খারাপ)। (খ) **Collector-Feedback Bias**: S = [[1 + β|1 + β R_C / (R_B + R_C)]]। (গ) **Voltage-Divider / Emitter Bias**: **S = [[1 + β|1 + β R_E / (R_Th + R_E)]] = (1 + β) [[1 + R_Th/R_E|1 + β + R_Th/R_E]]**।',
          'শর্তের প্রভাব: Voltage-Divider-এ যখন R_Th ≪ R_E হয়, তখন S ≈ ==1== (আদর্শ স্থিতিশীলতা)। আর R_Th ≫ β R_E হলে S → 1 + β (Fixed bias-এর মতো খারাপ)।',
          'Thermal Runaway চক্র: T↑ → I_CBO↑ → I_C↑ → P_D (= V_CE I_C)↑ → জাংশন তাপমাত্রা T↑↑ (Positive Feedback!) → ট্রানজিস্টর ধ্বংস! Thermal Runaway এড়ানোর শর্ত: **[[∂P_D|∂T_j]] < [[1|θ_JA]]** এবং ব্যবহারিক শর্ত **V_CE ≤ [[V_CC|2]]**।',
          'Compensation Techniques: এমিটার রোধ R_E যুক্ত করা (Negative feedback), তাপমাত্রা-সংবেদনশীল **Diode compensation** (V_BE ট্র্যাক করতে) অথবা **Thermistor (NTC)** ব্যবহার করে বায়াস স্থিতিশীল রাখা হয়।'
        ]
      },
      {
        heading: 'Small-Signal AC Models (r_e & Hybrid-π) — CE, CC & CB Amplifier Analysis',
        body: 'ছোট AC সিগন্যালের জন্য BJT-কে Q-point-এ রৈখিক মডেল (r_e বা Hybrid-π) দিয়ে প্রতিস্থাপন করা হয়। DC সোর্সগুলো গ্রাউন্ড (AC short) এবং বড় কাপলিং/বাইপাস ক্যাপাসিটর শর্ট ধরে গেইন ও ইম্পিড্যান্স নির্ণয় করা হয়।',
        bullets: [
          'মূল প্যারামিটারসমূহ (Thermal Voltage V_T = 26 mV at 300 K): Transconductance **g_m = [[I_CQ|V_T]]**, এমিটার ডায়নামিক রোধ **r_e = [[V_T|I_EQ]] ≈ [[26 mV|I_EQ(mA)]]**, এবং বেস-এমিটার ইনপুট রোধ **r_π = [[β|g_m]] = β r_e**। (আর্লি ভোল্টেজ সহ r_o = [[V_A|I_CQ]])।',
          'CE Amplifier (Bypassed R_E): **A_v = −[[R_C ∥ R_L|r_e]] = −g_m (R_C ∥ R_L ∥ r_o)** (নেগেটিভ চিহ্ন = 180° ফেজ শিফট)। ইনপুট রোধ **Z_in = R_1 ∥ R_2 ∥ r_π**, আউটপুট রোধ **Z_out = R_C ∥ r_o ≈ R_C**।',
          'CE Amplifier (Unbypassed R_E — Emitter Degeneration): A_v = **−[[R_C ∥ R_L|r_e + R_E]] ≈ −[[R_C ∥ R_L|R_E]]** (β ও r_e থেকে প্রায় স্বাধীন, তাই অত্যন্ত রৈখিক!)। ইনপুট রোধ বিশাল বেড়ে যায়: **Z_b = β (r_e + R_E)** ⇒ Z_in = R_1 ∥ R_2 ∥ β(r_e + R_E)।',
          'CC Amplifier (Emitter Follower): A_v = **[[R_E ∥ R_L|r_e + (R_E ∥ R_L)]] ≈ +1** (0° ফেজ)। ইনপুট রোধ **Z_in = R_1 ∥ R_2 ∥ β(r_e + R_E ∥ R_L)** (খুব বেশি) এবং আউটপুট রোধ **Z_out = R_E ∥ (r_e + [[R_s ∥ R_B|β]])** (খুব কম!)।',
          'CB Amplifier: A_v = **+[[R_C ∥ R_L|r_e]]** (উচ্চ ভোল্টেজ গেইন, 0° ফেজ), কারেন্ট গেইন A_i ≈ α ≈ 1, ইনপুট রোধ **Z_in ≈ r_e** (খুব কম, 20–50 Ω), আউটপুট রোধ Z_out ≈ R_C। উচ্চ-ফ্রিকোয়েন্সি (RF) অ্যাপ্লিকেশনে Miller প্রভাব না থাকায় CB সেরা!',
          'Miller Effect ও হাই-ফ্রিকোয়েন্সি: CE অ্যাম্প্লিফায়ারে কালেক্টর-বেস ক্যাপাসিট্যান্স C_μ (C_bc) মিলার ইফেক্টের কারণে ইনপুটে **C_M = C_μ (1 + |A_v|)** গুণ বড় হয়ে যায়, যা উচ্চ-ফ্রিকোয়েন্সি ব্যান্ডউইথ (f_H) কমিয়ে দেয়!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Complete Comparison of CB, CE & CC BJT Amplifier Configurations',
        headers: ['Characteristic', 'Common-Base (CB)', 'Common-Emitter (CE)', 'Common-Collector (CC)', 'Primary Application'],
        rows: [
          ['Common Terminal', 'Base', 'Emitter', 'Collector', 'Input/output reference'],
          ['Input / Output Terminals', 'E → C', 'B → C', 'B → E', 'CC = Emitter Follower'],
          ['Current Gain (A_i)', 'α ≈ 0.95–0.998 (< 1)', 'β ≈ 50–300 (High)', 'γ = 1 + β (Highest)', 'CC gives highest A_i'],
          ['Voltage Gain (A_v)', 'High (+R_c / r_e)', 'High (−R_c / r_e)', '≈ 1 (< 1, unity)', 'CE = general voltage amp'],
          ['Power Gain (A_p)', 'Moderate', 'Highest (A_v × A_i)', 'Low', 'CE best overall gain'],
          ['Input Impedance (Z_in)', 'Very Low (~20–50 Ω)', 'Moderate (~1–3 kΩ)', 'Very High (~100–500 kΩ)', 'CC avoids loading'],
          ['Output Impedance (Z_out)', 'Very High (~MΩ)', 'Moderate (~kΩ)', 'Very Low (~10–50 Ω)', 'CC drives low-R loads'],
          ['Phase Shift (Midband)', '0°', '180° (Inverted)', '0°', 'Only CE inverts phase'],
          ['Frequency Response', 'Best (no Miller C_μ)', 'Moderate (Miller effect)', 'Good', 'CB used in RF/Cascode'],
          ['Main Usage', 'RF/HF amp, Cascode', 'Audio & AF amplifiers', 'Buffer, impedance matching', 'Exam classic comparison']
        ]
      },
      {
        title: 'Table 2.2: BJT Operating Regions & Junction Biasing Conditions (NPN Silicon)',
        headers: ['Region', 'BE Junction', 'CB Junction', 'V_BE / V_CE Values', 'Current Law', 'Circuit Application'],
        rows: [
          ['Active (Forward)', 'Forward', 'Reverse', 'V_BE ≈ 0.7 V, V_CE > 0.2 V', 'I_C = β I_B + I_CEO', 'Linear Amplifier'],
          ['Saturation', 'Forward', 'Forward', 'V_BE ≈ 0.7–0.8 V, V_CE ≈ 0.2 V', 'I_C < β I_B (β_forced < β)', 'Closed Switch (ON)'],
          ['Cutoff', 'Reverse', 'Reverse', 'V_BE < 0.5 V, V_CE ≈ V_CC', 'I_B = 0, I_C ≈ 0', 'Open Switch (OFF)'],
          ['Reverse-Active', 'Reverse', 'Forward', 'V_BE < 0, V_CE < 0', 'I_E = β_R I_B (low β_R)', 'TTL multi-emitter input'],
          ['Hard Saturation Check', 'Forward', 'Forward', 'Assume V_CE,sat = 0.2 V', 'Check I_B > I_C,sat / β', 'Guaranteed switching'],
          ['Active Check', 'Forward', 'Reverse', 'V_BC = V_B − V_C < 0.4 V', 'Check V_CE > 0.2 V', 'Ensure no clipping'],
          ['Cutoff Check', 'Reverse', 'Reverse', 'V_Th < V_γ (0.7 V)', 'I_B = I_C = 0', 'No base drive'],
          ['Leakage Relationship', 'CB: I_E = 0', 'CE: I_B = 0', 'Strong T dependence', 'I_CEO = (1+β) I_CBO', 'Doubles every +10 °C']
        ]
      },
      {
        title: 'Table 2.3: BJT Biasing Circuits & Stability Factor (S = ∂I_C / ∂I_CO) Summary',
        headers: ['Biasing Circuit', 'Base Current I_B Equation', 'Stability Factor S', 'Typical S Value', 'Overall Assessment'],
        rows: [
          ['Fixed Bias', '(V_CC − V_BE) / R_B', '1 + β', '~101 (β=100)', 'Poor; thermal runaway risk'],
          ['Emitter-Stabilized', '(V_CC − V_BE) / [R_B + (β+1)R_E]', '(1+β) / [1 + β R_E/(R_B+R_E)]', '~20–40', 'Good if R_E large'],
          ['Collector-Feedback', '(V_CC − V_BE) / [R_B + (β+1)R_C]', '(1+β) / [1 + β R_C/(R_B+R_C)]', '~10–25', 'Good negative feedback'],
          ['Voltage-Divider (Exact)', '(V_Th − V_BE) / [R_Th + (β+1)R_E]', '(1+β) / [1 + β R_E/(R_Th+R_E)]', '~2–10', 'Best & most widely used'],
          ['Voltage-Divider (Approx)', 'I_E ≈ (V_B − V_BE) / R_E', 'Approaches 1 (ideal)', '~1–5', 'Valid if β R_E ≥ 10 R_2'],
          ['Ideal Stability Limit', 'Constant I_C independent of T', 'S = 1', '1.0', 'Theoretical minimum'],
          ['Thermal Runaway Cond.', 'V_CE ≤ V_CC / 2 safe', 'Requires ∂P_D/∂T_j < 1/θ_JA', '—', 'Lower V_CE prevents runaway'],
          ['Self-Bias Tradeoff', 'Small R_Th improves S', 'Increases power loss in R_1, R_2', '—', 'Balance S vs Z_in'],
          ['Unbypassed R_E Effect', 'Stabilizes both DC & AC', 'Lowers |A_v|, raises Z_in', '—', 'Improves bandwidth/linearity']
        ]
      }
    ],
    formulas: [
      'Current Gain Relations: I_E = I_B + I_C  |  α = [[β|1 + β]]  |  β = [[α|1 − α]]  |  γ = 1 + β',
      'Leakage & Total Collector Current: I_CEO = (1 + β) I_CBO  |  I_C = β I_B + (1 + β) I_CBO',
      'Voltage-Divider Thevenin Equivalents: V_Th = V_CC × [[R_2|R_1 + R_2]]  |  R_Th = [[R_1 R_2|R_1 + R_2]]',
      'Exact Voltage-Divider Q-Point: I_B = [[V_Th − V_BE|R_Th + (β + 1) R_E]]  |  V_CE = V_CC − I_C R_C − I_E R_E',
      'Approximate Rule (β R_E ≥ 10 R_2): V_B ≈ V_CC [[R_2|R_1 + R_2]]  |  I_C ≈ I_E = [[V_B − V_BE|R_E]]',
      'DC Load Line & Max Symmetrical Swing: V_CE = V_CC − I_C (R_C + R_E)  |  V_CEQ = [[V_CC|2]]',
      'General Stability Factor: S = [[∂I_C|∂I_CO]] = [[1 + β|1 − β (∂I_B / ∂I_C)]]  |  Voltage-Divider: S = [[1 + β|1 + β R_E / (R_Th + R_E)]]',
      'Small-Signal Hybrid-π / r_e Params: g_m = [[I_CQ|V_T]],  r_e = [[V_T|I_EQ]] ≈ [[26 mV|I_EQ]],  r_π = [[β|g_m]] = β r_e',
      'CE Voltage Gain: Bypassed A_v = −[[R_C ∥ R_L|r_e]]  |  Unbypassed A_v = −[[R_C ∥ R_L|r_e + R_E]]',
      'CC Follower Gain & Output R: A_v = [[R_E ∥ R_L|r_e + (R_E ∥ R_L)]] ≈ 1  |  Z_out = R_E ∥ (r_e + [[R_s ∥ R_B|β]])'
    ],
    workedExamples: [
      {
        title: 'Example 2.1: α–β Conversion, Leakage Current I_CEO & Total Collector Current (BCS Tech EEE)',
        problem: 'A silicon transistor has α_dc = 0.99 and reverse leakage current I_CBO = 5 μA. (a) Find β_dc and γ. (b) Find I_CEO. (c) Calculate the exact total collector current I_C and emitter current I_E when base current I_B = 40 μA.',
        steps: `Given Data:
α_dc = 0.99
I_CBO = 5 μA = 0.005 mA
Base current, I_B = 40 μA = 0.04 mA

Formula:
β = [[α|1 − α]],   γ = 1 + β
I_CEO = (1 + β) I_CBO
I_C = β I_B + (1 + β) I_CBO

Step 1 (Part a — β ও γ নির্ণয়):
β = [[0.99|1 − 0.99]] = [[0.99|0.01]] = ==99==
γ = 1 + β = 1 + 99 = ==100==

Step 2 (Part b — CE লিকেজ কারেন্ট I_CEO নির্ণয়):
I_CEO = (1 + β) I_CBO = 100 × 5 μA = ==500 μA== (0.5 mA)

Step 3 (Part c — মোট I_C ও I_E নির্ণয়):
I_C = 99 × 40 μA + 500 μA = 3960 μA + 500 μA = 4460 μA = ==4.46 mA==
I_E = I_C + I_B = 4.46 mA + 0.04 mA = ==4.50 mA==

Answer:
(a) β = ==99==, γ = ==100==  (b) I_CEO = ==0.5 mA==  (c) I_C = ==4.46 mA==, I_E = ==4.50 mA==`,
        shortcut: 'I_C = β I_B + I_CEO! লক্ষ্য করো এখানে I_CEO = 0.5 mA যা I_C-এর ১১% এরও বেশি — তাপমাত্রা বাড়লে এটাই Q-point নষ্ট করে দেয়।'
      },
      {
        title: 'Example 2.2: Fixed-Bias BJT Saturation Check & β_forced (BUET / PGCB AE)',
        problem: 'In a fixed-bias NPN silicon BJT circuit, V_CC = 12 V, R_B = 220 kΩ, R_C = 2.2 kΩ, β = 100, and V_CE,sat = 0.2 V. Determine the actual operating region (Active or Saturation), and find I_B, I_C, V_CE, and β_forced.',
        steps: `Given Data:
V_CC = 12 V,  V_BE = 0.7 V,  V_CE,sat = 0.2 V
R_B = 220 kΩ,  R_C = 2.2 kΩ,  β = 100

Formula:
I_B = [[V_CC − V_BE|R_B]]
I_C(sat) = [[V_CC − V_CE,sat|R_C]]
Compare β I_B with I_C(sat)

Step 1 (বেস কারেন্ট I_B নির্ণয়):
I_B = [[12 − 0.7|220 kΩ]] = [[11.3|220 kΩ]] = 0.05136 mA = ==51.36 μA==

Step 2 (Active ধরে I_C বের করে Saturation যাচাই):
I_C(active) = β I_B = 100 × 0.05136 mA = 5.136 mA
তখন V_CE = 12 − (5.136 × 2.2) = 12 − 11.30 = 0.70 V

যাচাই: যেহেতু V_CE = 0.70 V > V_CE,sat = 0.2 V, তাই ট্রানজিস্টরটি ==Active Region==-এ আছে!
(Saturation সীমানার সাথে তুলনা করি: I_C(sat) = [[12 − 0.2|2.2 kΩ]] = ==5.364 mA==; যেহেতু 5.136 mA < 5.364 mA, তাই এটি Saturation-এ যায়নি!)

Step 3 (যদি R_B কমিয়ে 100 kΩ করা হয় তবে কী হবে? — অতিরিক্ত যাচাই):
I_B(new) = [[11.3|100 kΩ]] = 113 μA ⇒ β I_B = 11.3 mA > I_C(sat) (5.364 mA)
⇒ তখন ট্রানজিস্টর **Saturation**-এ চলে যাবে, I_C = 5.364 mA, V_CE = 0.2 V এবং β_forced = [[5.364|0.113]] = ==47.5== (< 100)।

Answer:
Original circuit (R_B = 220 kΩ): ==Active Region==, I_B = ==51.36 μA==, I_C = ==5.136 mA==, V_CE = ==0.70 V==`,
        shortcut: 'সবসময় I_C = β I_B বের করে V_CE চেক করো! যদি V_CE ঋণাত্মক বা < 0.2 V আসে, সাথে সাথে বলবে Saturation এবং I_C = I_C(sat) ধরবে।'
      },
      {
        title: 'Example 2.3: Voltage-Divider Bias — Exact Thevenin vs Approximate Rule Check (BCS Written Classic)',
        problem: 'For the voltage-divider bias circuit shown, V_CC = 18 V, R_1 = 39 kΩ, R_2 = 10 kΩ, R_C = 3.3 kΩ, R_E = 1 kΩ, β = 120, and V_BE = 0.7 V. (a) Check whether the approximate method is valid. (b) Solve exactly using Thevenin’s theorem for I_BQ, I_CQ, V_CEQ, and V_B.',
        diagram: 'fig-el-bjt-bias',
        steps: `Given Data:
V_CC = 18 V,  R_1 = 39 kΩ,  R_2 = 10 kΩ
R_C = 3.3 kΩ,  R_E = 1 kΩ,  β = 120,  V_BE = 0.7 V

Formula:
Approx check: β R_E ≥ 10 R_2
Exact: V_Th = V_CC [[R_2|R_1 + R_2]],  R_Th = R_1 ∥ R_2
I_B = [[V_Th − V_BE|R_Th + (β + 1) R_E]]

Step 1 (Part a — Approximate শর্ত যাচাই):
β R_E = 120 × 1 kΩ = 120 kΩ
10 R_2 = 10 × 10 kΩ = 100 kΩ
যেহেতু 120 kΩ ≥ 100 kΩ, তাই Approximate পদ্ধতিটি ==বৈধ (Valid)==!

Step 2 (Part b — Exact Thevenin সমতুল্য নির্ণয়):
V_Th = 18 × [[10|39 + 10]] = [[180|49]] = 3.673 V
R_Th = [[39 × 10|39 + 10]] = [[390|49]] = 7.959 kΩ

Step 3 (I_BQ, I_CQ ও I_EQ নির্ণয়):
I_BQ = [[3.673 − 0.7|7.959 + (120 + 1) × 1]] = [[2.973|128.959]] = 0.02305 mA = ==23.05 μA==
I_CQ = β I_BQ = 120 × 0.02305 = ==2.766 mA==
I_EQ = (β + 1) I_BQ = 121 × 0.02305 = ==2.789 mA==

Step 4 (V_CEQ ও V_B নির্ণয়):
V_CEQ = V_CC − I_CQ R_C − I_EQ R_E
= 18 − (2.766 × 3.3) − (2.789 × 1.0)
= 18 − 9.128 − 2.789 = ==6.08 V==
V_B = V_Th − I_BQ R_Th = 3.673 − (0.02305 × 7.959) = ==3.49 V==

Answer:
(a) Valid (120 kΩ ≥ 100 kΩ)
(b) I_BQ = ==23.05 μA==, I_CQ = ==2.77 mA==, V_CEQ = ==6.08 V==, V_B = ==3.49 V==`,
        shortcut: 'দ্রুত যাচাই: Approximate মেথডে I_E = (3.673 − 0.7) / 1 = 2.97 mA (Exact 2.79 mA থেকে মাত্র 6% বেশি) — BCS লিখিত পরীক্ষায় সবসময় Exact Thevenin করাই নিরাপদ!'
      },
      {
        title: 'Example 2.4: Stability Factor (S) & DC Load Line Symmetrical Swing (BPDB / BTCL AE)',
        problem: '(a) Compare the stability factor S of the Voltage-Divider circuit in Example 2.3 (R_Th = 7.96 kΩ, R_E = 1 kΩ, β = 120) against a Fixed-Bias circuit with the same β. (b) Find the DC load line intercepts and the maximum symmetrical unclipped collector-emitter peak swing for V_CC = 18 V, R_C = 3.3 kΩ, R_E = 1 kΩ.',
        steps: `Given Data:
β = 120,  R_Th = 7.959 kΩ,  R_E = 1 kΩ
V_CC = 18 V,  R_C = 3.3 kΩ,  R_DC = R_C + R_E = 4.3 kΩ

Formula:
Fixed Bias: S_fixed = 1 + β
Voltage-Divider: S_VD = [[1 + β|1 + β R_E / (R_Th + R_E)]]
Max symmetrical Q-point: V_CEQ = V_CC / 2

Step 1 (Part a — Stability Factor S তুলনা):
Fixed Bias:
S_fixed = 1 + 120 = ==121==
Voltage-Divider Bias:
[[β R_E|R_Th + R_E]] = [[120 × 1|7.959 + 1]] = [[120|8.959]] = 13.394
S_VD = [[121|1 + 13.394]] = [[121|14.394]] = ==8.41==
⇒ Voltage-Divider সার্কিট Fixed Bias-এর তুলনায় ==14.4 গুণ বেশি স্থিতিশীল==!

Step 2 (Part b — DC Load Line প্রান্তবিন্দু):
Cutoff point (I_C = 0): V_CE(cutoff) = ==18 V==
Saturation point (V_CE = 0): I_C(sat) = [[18|3.3 + 1]] = [[18|4.3 kΩ]] = ==4.19 mA==

Step 3 (সর্বোচ্চ প্রতিসম Q-point ও পিক ভোল্টেজ সুইং):
Optimal V_CEQ = [[18|2]] = ==9.0 V==
Optimal I_CQ = [[4.19|2]] = ==2.09 mA==
সর্বোচ্চ পিক সুইং (V_CE,sat ≈ 0 ধরে) = ==±9 V== (V_pp = 18 V)

Answer:
(a) S_fixed = ==121== vs S_VD = ==8.41==
(b) Intercepts: (==18 V==, 0) & (0, ==4.19 mA==); Optimal Q = (==9 V, 2.09 mA==)`,
        shortcut: 'Voltage-Divider-এ R_Th / R_E = 7.96 হলে S ≈ 1 + (R_Th / R_E) = 8.96 (প্রকৃত 8.41) — দারুণ পরীক্ষার শর্টকাট!'
      },
      {
        title: 'Example 2.5: Small-Signal CE Amplifier (Bypassed vs Unbypassed R_E) Using Hybrid-π Model (BUET / Bangladesh Bank AE)',
        problem: 'An NPN BJT CE amplifier is biased at I_CQ = 2.6 mA with β = 100, R_1 ∥ R_2 = 10 kΩ, R_C = 4 kΩ, R_E = 500 Ω, and load R_L = 4 kΩ (neglect r_o, V_T = 26 mV). Find g_m, r_π, r_e, voltage gain A_v, and input impedance Z_in for: (a) R_E completely bypassed, and (b) R_E unbypassed.',
        steps: `Given Data:
I_CQ = 2.6 mA,  β = 100,  V_T = 26 mV
R_B = R_1 ∥ R_2 = 10 kΩ
R_C = 4 kΩ,  R_L = 4 kΩ ⇒ R_ac = R_C ∥ R_L = 2 kΩ
R_E = 500 Ω = 0.5 kΩ

Formula:
g_m = [[I_CQ|V_T]],  r_e = [[V_T|I_CQ]],  r_π = [[β|g_m]] = β r_e
Bypassed: A_v = −g_m R_ac,  Z_in = R_B ∥ r_π
Unbypassed: A_v = −[[R_ac|r_e + R_E]],  Z_in = R_B ∥ β(r_e + R_E)

Step 1 (Small-Signal প্যারামিটারসমূহ):
g_m = [[2.6 mA|26 mV]] = ==0.1 A/V (100 mS)==
r_e = [[26 mV|2.6 mA]] = ==10 Ω==
r_π = [[100|0.1]] = ==1000 Ω (1 kΩ)==

Step 2 (Part a — R_E Bypassed অবস্থা):
A_v = −g_m R_ac = −0.1 × 2000 = ==−200== (180° ফেজ শিফট)
Z_in = R_B ∥ r_π = [[10 k × 1 k|10 k + 1 k]] = [[10|11]] kΩ = ==909 Ω==

Step 3 (Part b — R_E Unbypassed অবস্থা):
A_v = −[[2000|10 + 500]] = −[[2000|510]] = ==−3.92== (গেইন অনেক কম কিন্তু অত্যন্ত রৈখিক!)
Z_b = β (r_e + R_E) = 100 × 510 = 51 kΩ
Z_in = R_B ∥ Z_b = [[10 × 51|10 + 51]] = [[510|61]] kΩ = ==8.36 kΩ== (প্রায় ৯ গুণ বেড়ে গেছে!)

Answer:
g_m = ==100 mS==, r_e = ==10 Ω==, r_π = ==1 kΩ==
(a) Bypassed: A_v = ==−200==, Z_in = ==909 Ω==
(b) Unbypassed: A_v = ==−3.92==, Z_in = ==8.36 kΩ==`,
        shortcut: 'দ্রুত চেক: Unbypassed R_E-তে R_E ≫ r_e হলে A_v ≈ −R_ac / R_E = −2000 / 500 = −4 (প্রকৃত −3.92 — প্রায় একদম মিলে যায়!)'
      }
    ],
    setterTraps: [
      'Saturation যাচাই ফাঁদ: BJT Saturation-এ থাকলে কখনোই I_C = β I_B সূত্র প্রযোজ্য নয়! Saturation-এ V_CE ≈ 0.2 V বসিয়ে I_C(sat) বের করতে হয় এবং β_forced = I_C(sat)/I_B < β হয়।',
      'I_CEO বনাম I_CBO ফাঁদ: CB কনফিগারেশনে I_CBO দেওয়া থাকলে CE-এর লিকেজ কারেন্ট I_CEO = (1 + β) I_CBO — অনেকেই শুধু β I_CBO লিখে ভুল করে (বা ১ বাদ দেয়)।',
      'Voltage-Divider Approximate শর্ত ফাঁদ: β R_E ≥ 10 R_2 না হলে (অর্থাৎ লোডিং ইফেক্ট বেশি হলে) V_B ≈ V_CC R_2/(R_1+R_2) ধরলে ২০–৪০% ভুল উত্তর আসে; তাই সন্দেহ হলেই Exact Thevenin করো!',
      'AC Load Line বনাম DC Load Line ফাঁদ: DC Load Line-এর ঢাল −1/(R_C + R_E), কিন্তু R_E বাইপাসড ও লোড R_L যুক্ত থাকলে AC Load Line-এর ঢাল −1/(R_C ∥ R_L) — যা অনেক খাড়া।',
      'r_π বনাম r_e গুলিয়ে ফেলা ফাঁদ: g_m = I_C / V_T (কালেক্টর কারেন্ট দিয়ে), r_e = V_T / I_E (এমিটার কারেন্ট দিয়ে), এবং r_π = β / g_m = (1 + β) r_e ≈ β r_e!',
      'CE Phase Shift ফাঁদ: শুধু Common-Emitter (CE) কনফিগারেশনেই 180° ফেজ শিফট থাকে; CB এবং CC (Emitter Follower) উভয়েই 0° ফেজ শিফট (ইন-ফেজ)!'
    ],
    uncommonFramework: 'যেকোনো BJT সার্কিট সমস্যায় ২-পাস পদ্ধতি অনুসরণ করো: (Pass 1 — DC Bias): সব ক্যাপাসিটর Open ধরো; Voltage-Divider হলে আগে V_Th ও R_Th বের করো; Active ধরে I_B, I_C, V_CE বের করে অবশ্যই V_CE > 0.2 V ও I_B > 0 যাচাই করো (না হলে Saturation/Cutoff)। (Pass 2 — Small-Signal AC): সব DC সাপ্লাই Ground ও ক্যাপাসিটর Short ধরো; r_e = 26 mV / I_E ও r_π = β / g_m বের করে R_ac = R_C ∥ R_L বসাও। এতেই DC ও AC একসাথে ১০০% নির্ভুল হবে।',
    mcqs: [
      {
        q: 'For a BJT to operate in the active (linear amplifier) region, the BE and CB junctions must be biased as:',
        options: ['Both forward-biased', 'Both reverse-biased', 'BE forward, CB reverse', 'BE reverse, CB forward'],
        ans: 2,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nActive Region: **BE Forward-Biased** ও **CB Reverse-Biased**।'
      },
      {
        q: 'If a BJT has α = 0.98, what is the value of its current gain β?',
        options: ['49', '50', '98', '99'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula:\nβ = [[α|1 − α]] = [[0.98|1 − 0.98]] = [[0.98|0.02]] = ==49==।'
      },
      {
        q: 'A transistor has β = 100 and I_CBO = 2 μA. What is its collector-to-emitter leakage current I_CEO?',
        options: ['2 μA', '100 μA', '200 μA', '202 μA'],
        ans: 3,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Formula:\nI_CEO = (1 + β) I_CBO = 101 × 2 μA = ==202 μA==।'
      },
      {
        q: 'In a BJT, which region is most lightly doped and made extremely thin?',
        options: ['Emitter', 'Base', 'Collector', 'Substrate'],
        ans: 1,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Concept:\nরিকম্বিনেশন কমিয়ে সর্বোচ্চ কারেন্ট ট্রান্সফার (উচ্চ α ও β) নিশ্চিত করতে **Base** সবচেয়ে পাতলা ও হালকা ডোপড রাখা হয়।'
      },
      {
        q: 'Which BJT amplifier configuration is primarily used as a voltage buffer / impedance-matching stage?',
        options: ['Common-Base (CB)', 'Common-Emitter (CE)', 'Common-Collector (CC)', 'Cascode only'],
        ans: 2,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Concept:\n**CC (Emitter Follower)**-এর Z_in অত্যন্ত বেশি, Z_out অত্যন্ত কম এবং A_v ≈ +1 — তাই এটি সেরা Buffer/Impedance Matcher।'
      },
      {
        q: 'Which BJT configuration provides a 180° phase shift between input and output voltages?',
        options: ['Common-Emitter', 'Common-Base', 'Common-Collector', 'Both CB and CC'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nকেবল **Common-Emitter (CE)** অ্যাম্প্লিফায়ার 180° ফেজ ইনভার্সন দেয় (A_v ঋণাত্মক)।'
      },
      {
        q: 'The approximate voltage-divider bias analysis (ignoring I_B) is considered valid when:',
        options: ['R_E ≥ 10 R_C', 'β R_C ≥ 10 R_1', 'R_1 ≥ 10 R_2', 'β R_E ≥ 10 R_2'],
        ans: 3,
        examTag: 'BUET EEE / PGCB AE',
        tag: 'BUET EEE / PGCB AE',
        exp: 'Rule:\nবেসে দেখা ইনপুট রোধ R_in(base) ≈ β R_E; এটি R_2-এর কমপক্ষে ১০ গুণ হলে (==β R_E ≥ 10 R_2==) লোডিং উপেক্ষা করা যায়।'
      },
      {
        q: 'What is the stability factor S = ∂I_C / ∂I_CO of a Fixed-Bias BJT circuit with β = 80?',
        options: ['1', '81', '80', '40'],
        ans: 1,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula:\nFixed bias-এ ∂I_B/∂I_C = 0 ⇒ S = 1 + β = 1 + 80 = ==81== (সবচেয়ে খারাপ)।'
      },
      {
        q: 'The ideal value of the stability factor S for a BJT biasing circuit is:',
        options: ['1', '0', 'β', '1 + β'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Concept:\nI_C = β I_B + (1+β)I_CO; যেহেতু I_E-তে I_CBO অন্তত ১× থাকেই, তাই S-এর তাত্ত্বিক সর্বনিম্ন/আদর্শ মান ==1==।'
      },
      {
        q: 'In a BJT amplifier, thermal runaway is prevented if the operating point satisfies the practical design condition:',
        options: ['R_E = 0 Ω', 'V_CE ≥ 0.9 V_CC', 'V_CE ≤ V_CC / 2', 'S = 1 + β'],
        ans: 2,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nসর্বোচ্চ পাওয়ার অপচয় ঘটে V_CE = V_CC / 2 বিন্দুতে; এর নিচে (==V_CE ≤ V_CC / 2==) রাখলে I_C বাড়লে V_CE কমে P_D কমায় (নেগেটিভ ফিডব্যাক)।'
      },
      {
        q: 'A BJT is said to be in saturation when:',
        options: ['I_C = β I_B and V_CE = V_CC', 'I_B = 0 and I_C = I_CEO', 'V_CB > 5 V', 'I_C < β I_B (β_forced < β)'],
        ans: 3,
        examTag: 'BUET EEE / BCS Tech',
        tag: 'BUET EEE / BCS Tech',
        exp: 'Concept:\nSaturation-এ কালেক্টর কারেন্ট বাহ্যিক R_C দ্বারা সীমাবদ্ধ থাকে, তাই I_C(sat) < β I_B অর্থাৎ ==β_forced < β==।'
      },
      {
        q: 'For maximum symmetrical unclipped AC output swing on the DC load line, the Q-point should be located at:',
        options: ['V_CEQ = 0 V', 'V_CEQ = V_CC / 2', 'V_CEQ = V_CC / 4', 'V_CEQ = V_CC'],
        ans: 1,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Concept:\nDC লোড লাইনের ঠিক মধ্যবিন্দুতে (==V_CEQ = V_CC / 2==) উভয় অর্ধচক্রে সমান ও সর্বোচ্চ সুইং পাওয়া যায়।'
      },
      {
        q: 'The slope of the DC load line for a voltage-divider biased CE amplifier with collector resistor R_C and emitter resistor R_E is:',
        options: ['−1 / R_C', '−1 / R_E', '−1 / (R_C + R_E)', '−(R_C + R_E)'],
        ans: 2,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Formula:\nV_CE = V_CC − I_C(R_C + R_E) ⇒ I_C = −[[1|R_C + R_E]] V_CE + [[V_CC|R_C + R_E]]\nঢাল = ==−1 / (R_C + R_E)==।'
      },
      {
        q: 'What is the transconductance g_m of a BJT biased at I_CQ = 5.2 mA at room temperature (V_T = 26 mV)?',
        options: ['200 mS', '100 mS', '50 mS', '260 mS'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula:\ng_m = [[I_CQ|V_T]] = [[5.2 mA|26 mV]] = ==0.2 S = 200 mS==।'
      },
      {
        q: 'If a BJT has g_m = 40 mS and β = 100, its small-signal hybrid-π input resistance r_π is:',
        options: ['250 Ω', '1 kΩ', '4 kΩ', '2.5 kΩ'],
        ans: 3,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula:\nr_π = [[β|g_m]] = [[100|0.04]] = ==2500 Ω = 2.5 kΩ==।'
      },
      {
        q: 'In a CE amplifier, removing the emitter bypass capacitor C_E (leaving R_E unbypassed) causes:',
        options: ['Gain ↑ and Z_in ↑', 'Gain ↓ and Z_in ↑', 'Gain ↑ and Z_in ↓', 'Gain ↓ and Z_in ↓'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nUnbypassed R_E নেগেটিভ কারেন্ট-সিরিজ ফিডব্যাক দেয়: ভোল্টেজ গেইন ==কমে (↓)==, কিন্তু ইনপুট ইম্পিড্যান্স ও ব্যান্ডউইথ ==বাড়ে (↑)==।'
      },
      {
        q: 'The Early effect (base-width modulation) in a BJT primarily results in:',
        options: ['Zero output resistance', 'Negative β', 'Zero base current', 'Finite collector output resistance r_o = V_A / I_C'],
        ans: 3,
        examTag: 'BUET EEE / BTCL AE',
        tag: 'BUET EEE / BTCL AE',
        exp: 'Concept:\nV_CE বাড়লে CB ডিপ্লেশন বেসের ভেতর ঢুকে কার্যকর বেস প্রস্থ কমায়, ফলে I_C সামান্য বাড়ে এবং সসীম আউটপুট রোধ **r_o = V_A / I_C** সৃষ্টি হয়।'
      },
      {
        q: 'Which BJT configuration is immune to the Miller capacitance multiplication effect at high frequencies?',
        options: ['Common-Emitter (CE)', 'Common-Base (CB)', 'Common-Collector (CC) with high load', 'All suffer equally'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\n**Common-Base (CB)**-এ বেস AC গ্রাউন্ড থাকায় C_bc ইনপুট-আউটপুটের মধ্যে ফিডব্যাক পথ তৈরি করে না; তাই Miller effect থাকে না।'
      },
      {
        q: 'If a bypass capacitor C_E opens up accidentally in a CE amplifier, the DC bias Q-point:',
        options: ['Remains unchanged', 'Shifts into saturation', 'Shifts into cutoff', 'Thermal runaway occurs'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Concept:\nDC অবস্থায় ক্যাপাসিটর এমনিতেই Open Circuit, তাই C_E খুলে গেলে **DC Q-point অপরিবর্তিত** থাকে (কেবল AC গেইন কমে যায়!)।'
      },
      {
        q: 'A CE amplifier has r_e = 25 Ω, R_C = 5 kΩ, and R_L = 5 kΩ (R_E fully bypassed). What is the approximate voltage gain A_v?',
        options: ['−200', '−50', '−100', '+100'],
        ans: 2,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Formula:\nR_ac = R_C ∥ R_L = 5 k ∥ 5 k = 2.5 kΩ\nA_v = −[[R_ac|r_e]] = −[[2500|25]] = ==−100==।'
      }
    ],
    written: [
      {
        q: 'Analyze the Voltage-Divider Bias NPN Silicon BJT amplifier with V_CC = 20 V, R_1 = 40 kΩ, R_2 = 10 kΩ, R_C = 4 kΩ, R_E = 1.5 kΩ, β = 100, and V_BE = 0.7 V using the exact Thevenin method. Compute: (a) I_BQ, I_CQ, V_CEQ and verify the active region, and (b) the Stability Factor S = ∂I_C / ∂I_CO.',
        marks: '10 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: '1. Compute V_Th and R_Th | 2. Write BE KVL for I_B | 3. Compute I_C, I_E, V_CE & verify V_CE > 0.2 V | 4. Compute S = (1+β) / [1 + β R_E / (R_Th + R_E)].',
        diagram: 'fig-el-bjt-bias',
        modelAnswer: `Given Data:
V_CC = 20 V,  R_1 = 40 kΩ,  R_2 = 10 kΩ
R_C = 4 kΩ,  R_E = 1.5 kΩ,  β = 100,  V_BE = 0.7 V

Step 1 (Thevenin Equivalent at Base):
V_Th = V_CC × [[R_2|R_1 + R_2]] = 20 × [[10|40 + 10]] = ==4.0 V==
R_Th = R_1 ∥ R_2 = [[40 × 10|40 + 10]] = ==8.0 kΩ==

Step 2 (Exact Q-Point নির্ণয়):
I_BQ = [[V_Th − V_BE|R_Th + (β + 1) R_E]] = [[4.0 − 0.7|8.0 + 101 × 1.5]]
= [[3.3|8.0 + 151.5]] = [[3.3|159.5]] = 0.02069 mA = ==20.69 μA==
I_CQ = β I_BQ = 100 × 0.02069 = ==2.069 mA==
I_EQ = 101 × 0.02069 = ==2.090 mA==
V_CEQ = V_CC − I_CQ R_C − I_EQ R_E
= 20 − (2.069 × 4) − (2.090 × 1.5)
= 20 − 8.276 − 3.135 = ==8.59 V==
Active Region Check: V_CEQ = 8.59 V > 0.2 V ⇒ ==Active Region নিশ্চিত==!

Step 3 (Stability Factor S নির্ণয়):
S = [[1 + β|1 + β R_E / (R_Th + R_E)]]
= [[101|1 + (100 × 1.5) / (8 + 1.5)]]
= [[101|1 + 15.789]] = [[101|16.789]] = ==6.02==`
      },
      {
        q: 'Derive the exact relationships between α, β, and I_CEO = (1 + β) I_CBO. Also explain Thermal Runaway in BJTs and derive the stability factor S for a Voltage-Divider Bias circuit.',
        marks: '10 Marks • BUET EEE / BPDB AE',
        framework: '1. Start from I_E = I_B + I_C to relate α and β | 2. Substitute I_E into I_C = α I_E + I_CBO to get I_CEO | 3. Define Thermal Runaway feedback loop | 4. Derive S from general formula S = (1+β)/[1 − β(∂I_B/∂I_C)].',
        modelAnswer: `Part A — α, β ও I_CEO সম্পর্ক প্রতিপাদন:
আমরা জানি I_E = I_B + I_C এবং α = [[I_C|I_E]], β = [[I_C|I_B]]।
I_E = I_B + I_C কে I_C দিয়ে ভাগ করে:
[[1|α]] = [[1|β]] + 1 = [[1 + β|β]] ⇒ ==α = [[β|1 + β]]==  এবং  ==β = [[α|1 − α]]==

কালেক্টর কারেন্টে লিকেজসহ:
I_C = α I_E + I_CBO = α (I_B + I_C) + I_CBO
I_C (1 − α) = α I_B + I_CBO
⇒ I_C = [[α|1 − α]] I_B + [[1|1 − α]] I_CBO
যেহেতু [[α|1 − α]] = β এবং [[1|1 − α]] = 1 + β:
I_C = β I_B + ==(1 + β) I_CBO== = β I_B + I_CEO

Part B — Thermal Runaway:
তাপমাত্রা T বাড়লে I_CBO দ্বিগুণ/10°C হারে বাড়ে → I_C বাড়ে → পাওয়ার অপচয় P_D = V_CE I_C বাড়ে → জাংশন তাপমাত্রা আরও বাড়ে। এই ধনাত্মক ফিডব্যাক চক্রে ট্রানজিস্টর পুড়ে যাওয়াকে Thermal Runaway বলে। রোধের শর্ত: [[∂P_D|∂T_j]] < [[1|θ_JA]] এবং V_CE ≤ [[V_CC|2]]।

Part C — Voltage-Divider Stability Factor S Derivation:
General: S = [[1 + β|1 − β (∂I_B / ∂I_C)]]
বেস লুপ KVL: V_Th = I_B R_Th + V_BE + (I_B + I_C) R_E
I_C সাপেক্ষে অন্তরীকরণ (V_Th, V_BE ধ্রুব):
0 = (R_Th + R_E) [[∂I_B|∂I_C]] + R_E ⇒ [[∂I_B|∂I_C]] = −[[R_E|R_Th + R_E]]
সাধারণ সূত্রে বসিয়ে:
==S = [[1 + β|1 + β R_E / (R_Th + R_E)]]==`
      },
      {
        q: 'Draw/describe the small-signal Hybrid-π equivalent circuit of a CE amplifier with an unbypassed emitter resistor R_E. Derive expressions for voltage gain A_v and input impedance Z_in. Given β = 120, I_CQ = 1.3 mA, R_B = 15 kΩ, R_C = 3.9 kΩ, R_E = 330 Ω, and R_L = 10 kΩ (V_T = 26 mV), compute A_v and Z_in.',
        marks: '10 Marks • BTCL AE / Bangladesh Bank AE',
        framework: '1. Write small-signal KVL at input loop (v_in = i_b r_π + (1+β)i_b R_E) | 2. Write v_o = −β i_b (R_C ∥ R_L) | 3. Divide v_o/v_in for A_v | 4. Plug numbers carefully.',
        modelAnswer: `Small-Signal Hybrid-π Derivation (Unbypassed R_E):
Input loop KVL:
v_in = i_b r_π + (i_b + β i_b) R_E = i_b [r_π + (1 + β) R_E]
⇒ বেসে দেখা ইনপুট রোধ: Z_b = [[v_in|i_b]] = ==r_π + (1 + β) R_E==
মোট ইনপুট রোধ: ==Z_in = R_B ∥ [r_π + (1 + β) R_E]==

Output node voltage (let R_ac = R_C ∥ R_L):
v_o = −β i_b R_ac
ভোল্টেজ গেইন:
==A_v = [[v_o|v_in]] = −[[β R_ac|r_π + (1 + β) R_E]] ≈ −[[R_ac|r_e + R_E]]==

Numerical Calculation:
g_m = [[1.3 mA|26 mV]] = 50 mS
r_π = [[β|g_m]] = [[120|0.05]] = 2400 Ω = 2.4 kΩ
R_ac = R_C ∥ R_L = [[3.9 × 10|3.9 + 10]] = 2.806 kΩ

Z_b = 2.4 + (121 × 0.33) = 2.4 + 39.93 = 42.33 kΩ
Z_in = R_B ∥ Z_b = [[15 × 42.33|15 + 42.33]] = ==11.08 kΩ==

A_v = −[[120 × 2.806|42.33]] = −[[336.7|42.33]] = ==−7.95==`
      },
      {
        q: 'Compare CB, CE, and CC BJT configurations in terms of input impedance, output impedance, current gain, voltage gain, and phase shift. Also check whether an NPN Si transistor with V_CC = 10 V, R_B = 10 kΩ, R_C = 1 kΩ, V_BB = 3 V, β = 100, and V_CE,sat = 0.2 V is in Active or Saturation mode, and find β_forced.',
        marks: '8 Marks • BCS Technical EEE 200 Written',
        framework: '1. Present clean comparison of CB/CE/CC | 2. Find I_B from V_BB | 3. Compute I_C(sat) and compare with β I_B | 4. Report β_forced.',
        modelAnswer: `Part A — CB, CE ও CC তুলনা:
- CB: Z_in খুব কম, Z_out খুব বেশি, A_i = α (< 1), A_v বেশি, Phase = 0° (RF অ্যাপ্লিকেশন)।
- CE: Z_in মধ্যম, Z_out মধ্যম, A_i = β (বেশি), A_v বেশি, Phase = 180° (সর্বোচ্চ পাওয়ার গেইন)।
- CC (Emitter Follower): Z_in খুব বেশি, Z_out খুব কম, A_i = 1+β (সর্বোচ্চ), A_v ≈ 1, Phase = 0° (Buffer/Impedance matching)।

Part B — Operating Mode Check:
Given Data: V_BB = 3 V, V_BE = 0.7 V, R_B = 10 kΩ, V_CC = 10 V, R_C = 1 kΩ, β = 100, V_CE,sat = 0.2 V

Step 1 (বেস কারেন্ট I_B নির্ণয়):
I_B = [[3 − 0.7|10 kΩ]] = [[2.3|10 kΩ]] = 0.23 mA = ==230 μA==

Step 2 (Active অনুমান ও Saturation যাচাই):
I_C(active) = β I_B = 100 × 0.23 mA = 23 mA
সর্বোচ্চ সম্ভাব্য স্যাচুরেশন কারেন্ট:
I_C(sat) = [[10 − 0.2|1 kΩ]] = ==9.8 mA==
যেহেতু β I_B (23 mA) > I_C(sat) (9.8 mA), তাই ট্রানজিস্টরটি ==Saturation Mode==-এ আছে! (V_CE = ==0.2 V==)

Step 3 (Forced β নির্ণয়):
β_forced = [[I_C(sat)|I_B]] = [[9.8 mA|0.23 mA]] = ==42.61== (< β = 100, হার্ড স্যাচুরেশন নিশ্চিত!)`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 3: JFET, Enhancement/Depletion MOSFET, Small-Signal Amplifiers & CMOS Logic Basics
  // =========================================================================
  {
    id: 'eee-el-ch3-jfet-mosfet-amplifiers',
    title: 'Chapter 3: JFET, Enhancement/Depletion MOSFET, Small-Signal Amplifiers & CMOS Logic Basics',
    textbook: 'Sedra & Smith (Ch. 5, 7, 14) • Robert L. Boylestad (Ch. 6–8) • Behzad Razavi • BCS Technical EEE 200 Written & AE',
    basicsBn: 'Field-Effect Transistor (FET — JFET ও MOSFET) হলো ভোল্টেজ-কন্ট্রোলড, ইউনিপোলার (কেবল Majority Carrier নির্ভর) ডিভাইস, যার ইনপুট ইম্পিড্যান্স অত্যন্ত বেশি (JFET: ~10⁹ Ω, MOSFET: ~10¹²–10¹⁵ Ω)। আধুনিক VLSI চিপ, প্রসেসর, মেমোরি ও লো-পাওয়ার সার্কিটের মূল চালিকাশক্তি হলো Enhancement MOSFET এবং CMOS প্রযুক্তি। BCS Technical EEE 200 Written এবং BUET, BTCL, Bangladesh Bank AE, PGCB ও BPDB পরীক্ষায় BJT বনাম FET তুলনা, JFET Shockley Equation ও Transconductance (g_m), Self-Bias দ্বিঘাত সমীকরণ, Enhancement MOSFET-এর Triode বনাম Saturation শর্ত ও Channel-Length Modulation (r_o = 1 / λ I_D), Common-Source অ্যাম্প্লিফায়ারের গেইন এবং CMOS Inverter-এর ডায়নামিক পাওয়ার (P_dyn = C_L V_DD² f) থেকে নিয়মিত প্রশ্ন আসে। এই অধ্যায়ে প্রতিটি সূত্র ও সমস্যা বাংলা-ইংরেজি হাইব্রিড ফরম্যাটে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Unipolar FET Overview & Comprehensive BJT vs FET Comparison',
        body: 'BJT হলো কারেন্ট-কন্ট্রোলড বাইপোলার ডিভাইস, কিন্তু FET একটি বৈদ্যুতিক ক্ষেত্র-নিয়ন্ত্রিত (Voltage-Controlled) ইউনিপোলার ডিভাইস — যা উচ্চ ইনপুট রোধ ও শূন্য গেট কারেন্টের সুবিধা দেয়।',
        bullets: [
          'Unipolar পরিবহন: N-channel FET-এ কেবল **Electrons** এবং P-channel FET-এ কেবল **Holes** (Majority carrier) প্রবাহিত হয়। তাই এতে minority carrier storage না থাকায় কোনো সুইচিং ডিলে নেই।',
          'Voltage-Controlled Current Source: BJT-তে বেস কারেন্ট I_B দ্বারা I_C নিয়ন্ত্রিত হয়, কিন্তু FET-তে **Gate-to-Source ভোল্টেজ V_GS** দ্বারা ড্রেন কারেন্ট I_D নিয়ন্ত্রিত হয় (গেট কারেন্ট I_G ≈ **0 A**)!',
          'তাপীয় স্থিতিশীলতা (Thermal Stability): FET-এর **Negative Temperature Coefficient of drain current** (অর্থাৎ উচ্চ তাপমাত্রায় চ্যানেল মোবিলিটি কমে গিয়ে I_D কমে) — ফলে BJT-এর মতো **Thermal Runaway ঘটে না**! তাই পাওয়ার MOSFET সহজেই প্যারালালে চালানো যায়।',
          'Noise ও IC Area: চ্যানেল কারেন্টে PN জংশন ক্রস না করায় FET BJT-এর তুলনায় **অনেক কম Noise** তৈরি করে এবং IC-তে MOSFET-এর জায়গা BJT-এর চেয়ে অনেক কম লাগে (উচ্চ VLSI ঘনত্ব)।',
          'অসুবিধা: সমান কারেন্টের জন্য BJT-এর transconductance (g_m = I_C/V_T) MOSFET-এর চেয়ে অনেক বেশি, তাই একই লোডে BJT একক স্টেজে বেশি ভোল্টেজ গেইন দেয়।'
        ]
      },
      {
        heading: 'Junction FET (JFET) — Pinch-Off Mechanism, Shockley Equation & Transconductance (g_m)',
        body: 'JFET-এ একটি সেমিকন্ডাক্টর চ্যানেলের পাশে রিভার্স-বায়াসড PN জংশন (Gate) থাকে। রিভার্স ভোল্টেজ |V_GS| বাড়ালে ডিপ্লেশন প্রস্থ বেড়ে চ্যানেল সরু হয় এবং ড্রেন কারেন্ট কমে যায়।',
        bullets: [
          'তিনটি টার্মিনাল ও বায়াসিং: **Drain (D), Source (S), Gate (G)**। N-channel JFET স্বাভাবিক কাজ করে **V_GS ≤ 0** (Reverse-biased Gate) এবং V_DS ≥ 0 অবস্থায় — তাই এটি সর্বদা **Depletion-mode** ডিভাইস!',
          'Pinch-Off Voltage (V_P) ও I_DSS: V_GS = 0 অবস্থায় সর্বোচ্চ স্যাচুরেশন ড্রেন কারেন্ট হলো **I_DSS**। যে ঋণাত্মক গেট-সোর্স ভোল্টেজে চ্যানেল পুরোপুরি বন্ধ (I_D = 0) হয়ে যায় তাকে **V_GS(off) = V_P** বলে (N-channel-এ ঋণাত্মক, যেমন −4 V)।',
          'Active (Saturation) শর্ত: **V_DS ≥ V_GS − V_P** (বা |V_DS| ≥ |V_P| − |V_GS|)। লক্ষ্য করো, Pinch-Off হলেও কারেন্ট শূন্য হয় না, বরং ধ্রুব স্যাচুরেশন মানে (I_D) স্থির থাকে!',
          'Shockley Square-Law Equation: **I_D = I_DSS (1 − [[V_GS|V_P]])²**। দ্রুত ৩টি মান মনে রাখো: V_GS = 0 ⇒ I_D = I_DSS; **V_GS = 0.3 V_P ⇒ I_D = 0.5 I_DSS**; **V_GS = 0.5 V_P ⇒ I_D = 0.25 I_DSS**; V_GS = V_P ⇒ I_D = 0।',
          'Transconductance (g_m): I_D–V_GS কার্ভের ঢাল — **g_m = [[dI_D|dV_GS]] = g_m0 (1 − [[V_GS|V_P]])**, যেখানে V_GS = 0 অবস্থায় সর্বোচ্চ ট্রান্সকন্ডাকট্যান্স **g_m0 = [[2 I_DSS||V_P|]]**।',
          'V_GS ও g_m-এর সম্পর্ক: g_m = g_m0 √([[I_D|I_DSS]])। অরৈখিক বর্গ-সূত্রের কারণে FET অ্যাম্প্লিফায়ারে দ্বিতীয় হারমোনিক ডিস্টর্শন থাকে (ছোট সিগন্যাল হলে রৈখিক)।'
        ]
      },
      {
        heading: 'JFET Biasing — Fixed-Bias, Self-Bias & Voltage-Divider Bias Analysis',
        body: 'যেহেতু I_G = 0, তাই যেকোনো JFET বায়াসিং সার্কিটে **I_D = I_S** এবং গেট রোধ R_G-তে কোনো ভোল্টেজ ড্রপ হয় না (V_G সরাসরি নির্ধারিত থাকে)।',
        bullets: [
          'Fixed-Bias Configuration: সরাসরি একটি ঋণাত্মক ব্যাটারি V_GG গেটে যুক্ত ⇒ **V_GS = −V_GG**। Shockley সমীকরণে বসালেই I_D পাওয়া যায় এবং V_DS = V_DD − I_D R_D। সবচেয়ে সহজ কিন্তু ডিভাইস-টু-ডিভাইস I_DSS পরিবর্তনে Q-point স্থির থাকে না।',
          'Self-Bias Configuration (সর্বাধিক প্রচলিত): গেট R_G দিয়ে গ্রাউন্ডে (V_G = 0) এবং সোর্সে R_S রোধ যুক্ত। ফলে **V_GS = V_G − V_S = −I_D R_S**! এই সরলরেখাটি Shockley প্যারাবোলার সাথে যেখানে ছেদ করে সেটাই Q-point (দ্বিঘাত সমীকরণ সমাধান করতে হয়)।',
          'Self-Bias দ্বিঘাত সমীকরণ সমাধান নিয়ম: I_D = I_DSS (1 − [[−I_D R_S|V_P]])² সমীকরণ থেকে দুটি I_D মূল আসে। সর্বদা সেই মূলটি গ্রহণ করতে হবে যার জন্য **|V_GS| < |V_P|** এবং **0 ≤ I_D ≤ I_DSS**!',
          'Voltage-Divider Bias: গেট ভোল্টেজ **V_G = V_DD × [[R_2|R_1 + R_2]]** (কোনো লোডিং নেই কারণ I_G = 0!)। তাই **V_GS = V_G − I_D R_S**। Self-bias-এর চেয়ে Q-point অনেক বেশি স্থিতিশীল কারণ V_GS = V_G − I_D R_S রেখার ঢাল বেশি নিয়ন্ত্রিত।',
          'Zero-TC Bias Point (বিশেষ তথ্য): JFET-এর একটি নির্দিষ্ট V_GS বিন্দুতে (সাধারণত |V_P| − 0.63 V) তাপমাত্রা পরিবর্তনে মোবিলিটি ও ডিপ্লেশন প্রভাব পরস্পরকে বাতিল করে — তাই ড্রেন কারেন্ট তাপমাত্রা থেকে সম্পূর্ণ স্বাধীন থাকে!'
        ]
      },
      {
        heading: 'Enhancement & Depletion MOSFET — Triode vs Saturation & Channel-Length Modulation',
        body: 'MOSFET (Metal-Oxide-Semiconductor FET)-এ গেট ও চ্যানেলের মধ্যে একটি পাতলা **SiO₂ অন্তরক স্তর** থাকে। ফলে ইনপুট রোধ ~10¹²–10¹⁵ Ω এবং গেটে ধনাত্মক ও ঋণাত্মক উভয় ভোল্টেজ প্রয়োগ করা যায়।',
        diagram: 'fig-el-mosfet-amp',
        bullets: [
          'D-MOSFET বনাম E-MOSFET: **Depletion MOSFET (D-MOSFET)**-এ তৈরি চ্যানেল আগে থেকেই থাকে, তাই এটি **Depletion (V_GS < 0) ও Enhancement (V_GS > 0) উভয় মোডে** চলে (Shockley সূত্র প্রযোজ্য)। **Enhancement MOSFET (E-MOSFET)**-এ আগে কোনো চ্যানেল থাকে না; **V_GS ≥ V_t** (Threshold Voltage) হলেই চ্যানেল ইনডিউস হয়!',
          'Overdrive Voltage (V_OV): E-MOSFET-এ **V_OV = V_GS − V_t**। যদি **V_GS < V_t** হয়, তবে ডিভাইস **Cutoff** অবস্থায় থাকে (I_D = 0)।',
          'Triode (Linear / Ohmic) Region: শর্ত **V_GS ≥ V_t** এবং **V_DS < V_GS − V_t**। সমীকরণ: **I_D = k_n [2(V_GS − V_t)V_DS − V_DS²]**, যেখানে k_n = [[1|2]] μ_n C_ox [[W|L]]। ছোট V_DS-এ এটি ভোল্টেজ-নিয়ন্ত্রিত রোধ **r_DS(on) = [[1|2 k_n (V_GS − V_t)]]** হিসেবে কাজ করে।',
          'Saturation Region (Amplifier Mode): শর্ত **V_GS ≥ V_t** এবং **V_DS ≥ V_GS − V_t**। আদর্শ সমীকরণ: **I_D = k_n (V_GS − V_t)² = [[1|2]] μ_n C_ox [[W|L]] (V_GS − V_t)²**। (নোট: Sedra-Smith-এ k_n\' = μ_n C_ox ধরে সামনে ½ লেখে, আর Boylestad-এ k = ½ μ_n C_ox (W/L) ধরে — উভয়ই অভিন্ন!)।',
          'Channel-Length Modulation (Early Effect-এর সমতুল্য): স্যাচুরেশনে V_DS বাড়ালে চ্যানেলের কার্যকর দৈর্ঘ্য L সামান্য কমে, তাই **I_D = k_n (V_GS − V_t)² (1 + λ V_DS)**। এর ফলে সসীম আউটপুট রোধ তৈরি হয় **r_o = [[1|λ I_D]] = [[V_A|I_D]]**!',
          'MOSFET Transconductance (g_m) ও ESD সতর্কতা: স্যাচুরেশনে **g_m = 2 k_n (V_GS − V_t) = [[2 I_D|V_GS − V_t]] = 2 √(k_n I_D)**। পাতলা SiO₂ স্তর স্ট্যাটিক বিদ্যুতে (ESD) সহজেই ভেঙে যায়, তাই আধুনিক MOSFET গেটে Zener protection diode দেওয়া থাকে।'
        ]
      },
      {
        heading: 'MOSFET Small-Signal Amplifiers — Common-Source (CS), Common-Drain (CD) & Common-Gate (CG)',
        body: 'BJT-এর CE, CC, CB-এর ঠিক অনুরূপ MOSFET-এর তিনটি মৌলিক অ্যাম্প্লিফায়ার হলো CS, CD (Source Follower) এবং CG। তবে এখানে r_π = ∞ (অর্থাৎ i_g = 0)!',
        bullets: [
          'MOSFET Small-Signal Model: গেট ও সোর্সের মধ্যবর্তী পথ **Open Circuit (R_in = ∞)**, ড্রেন থেকে সোর্সে ভোল্টেজ-নিয়ন্ত্রিত কারেন্ট সোর্স **g_m v_gs** এবং এর সমান্তরালে চ্যানেল-লেংথ রোধ **r_o = [[1|λ I_D]]**।',
          'Common-Source (CS) Amplifier (বাইপাসড R_S): **A_v = −g_m (R_D ∥ R_L ∥ r_o)** (180° ফেজ শিফট!), ইনপুট রোধ **Z_in = R_G** (অত্যন্ত বেশি, MΩ), আউটপুট রোধ **Z_out = R_D ∥ r_o**। এটি মূল ভোল্টেজ অ্যাম্প্লিফায়ার।',
          'CS Amplifier with Source Degeneration (Unbypassed R_S): **A_v = −[[g_m R_ac|1 + g_m R_S]] ≈ −[[R_ac|R_S]]** (g_m R_S ≫ 1 হলে)। এতে গেইন কমে কিন্তু রৈখিকতা ও ব্যান্ডউইথ অনেক বাড়ে এবং আউটপুট রোধ বাড়ে (Z_out ≈ R_D ∥ [r_o(1 + g_m R_S) + R_S])।',
          'Common-Drain (CD / Source Follower): **A_v = [[g_m (R_S ∥ R_L)|1 + g_m (R_S ∥ R_L)]] ≈ +1** (0° ফেজ শিফট), ইনপুট রোধ অত্যন্ত বেশি (R_G), এবং আউটপুট রোধ অত্যন্ত কম: **Z_out = R_S ∥ [[1|g_m]] ∥ r_o ≈ [[1|g_m]]**। এটি সেরা Voltage Buffer!',
          'Common-Gate (CG) Amplifier: **A_v = +g_m (R_D ∥ R_L)** (0° ফেজ শিফট), ইনপুট রোধ খুব কম (**Z_in ≈ [[1|g_m]]**), আউটপুট রোধ বেশি (R_D ∥ r_o)। RF ও Cascode স্টেজে মিলার ইফেক্ট এড়াতে ব্যবহৃত হয়।',
          'Cascode Amplifier (CS + CG): CS-এর উচ্চ গেইন ও CG-এর Miller-মুক্ত হাই-ফ্রিকোয়েন্সি রেসপন্স একত্রে দেয়, এবং আউটপুট রোধ প্রায় g_m r_o² গুণ বাড়িয়ে বিশাল intrinsic gain দেয়।'
        ]
      },
      {
        heading: 'CMOS Inverter Basics — VTC, Noise Margins & Static vs Dynamic Power Dissipation',
        body: 'CMOS (Complementary MOS) ইনভার্টারে একটি **PMOS (Pull-up Network)** এবং একটি **NMOS (Pull-down Network)** সিরিজে যুক্ত থাকে। আধুনিক ডিজিটাল IC-তে নিম্ন পাওয়ার অপচয়ের কারণে CMOS অপ্রতিদ্বন্দ্বী।',
        bullets: [
          'Zero Static Power Dissipation: V_in = 0 (LOW) হলে **PMOS ON, NMOS OFF** ⇒ V_out = V_DD (HIGH)। V_in = V_DD (HIGH) হলে **NMOS ON, PMOS OFF** ⇒ V_out = 0 V (LOW)। উভয় স্থির অবস্থায় V_DD থেকে GND-এ কোনো DC পথ নেই, তাই আদর্শ **P_static = 0**! (বাস্তবে কেবল ক্ষুদ্র সাব-থ্রেশহোল্ড লিকেজ থাকে)।',
          'Voltage Transfer Characteristic (VTC): V_in = 0 থেকে V_DD পর্যন্ত ৫টি অঞ্চল দেখা যায়। মধ্যবর্তী ট্রানজিশন অঞ্চলে (V_in ≈ V_M) NMOS ও PMOS **উভয়ই Saturation-এ** থাকে — তখন সর্বোচ্চ গেইন (খাড়া ঢাল) ও সংক্ষিপ্ত শর্ট-সার্কিট কারেন্ট প্রবাহিত হয়।',
          'Symmetric Switching Threshold (V_M): Matched CMOS-এ যখন k_n = k_p এবং V_tn = |V_tp| হয়, তখন **V_M = [[V_DD|2]]**। এতে সমান রাইজ/ফল টাইম ও সর্বোচ্চ প্রতিসম নয়েজ মার্জিন পাওয়া যায়।',
          'Noise Margins (নয়েজ প্রতিরোধ ক্ষমতা): **NM_H = V_OH − V_IH** এবং **NM_L = V_IL − V_OL**। CMOS-এ V_OH = V_DD ও V_OL = 0 V (Full rail-to-rail swing!), তাই CMOS-এর নয়েজ মার্জিন TTL-এর চেয়ে অনেক ভালো।',
          'Dynamic Power Dissipation (প্রধান পাওয়ার লস!): প্রতিটি 0 → 1 সুইচিংয়ে লোড ক্যাপাসিটর C_L চার্জ হতে শক্তি নেয় E = C_L V_DD² (½ C_L V_DD² ক্যাপাসিটরে জমা, বাকি ½ C_L V_DD² PMOS-এ তাপ; আর 1 → 0 ডিসচার্জে ½ C_L V_DD² NMOS-এ তাপ)। তাই মোট ডায়নামিক পাওয়ার: **P_dyn = α C_L V_DD² f** (Activity factor α = 1 হলে P_dyn = ==C_L V_DD² f==)!',
          'Voltage Scaling প্রভাব: V_DD-এর ওপর পাওয়ার **বর্গাকারে (V_DD²)** নির্ভরশীল! তাই সাপ্লাই ভোল্টেজ অর্ধেক (যেমন 3.3 V → 1.65 V) করলে ডায়নামিক পাওয়ার কমে ==এক-চতুর্থাংশ (1/4)== হয়ে যায়!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Comprehensive Comparison — BJT vs JFET vs Enhancement MOSFET',
        headers: ['Feature / Parameter', 'BJT (NPN/PNP)', 'JFET (N/P-Ch)', 'Enhancement MOSFET', 'Exam Key Point'],
        rows: [
          ['Carrier Transport', 'Bipolar (e⁻ & h⁺)', 'Unipolar (majority only)', 'Unipolar (majority only)', 'FET = unipolar'],
          ['Control Mechanism', 'Current-controlled (I_B)', 'Voltage-controlled (V_GS)', 'Voltage-controlled (V_GS)', 'MOSFET gate insulated'],
          ['Input Impedance (Z_in)', 'Low–Mod (~1–5 kΩ)', 'Very High (~10⁸–10⁹ Ω)', 'Ultra High (~10¹²–10¹⁵ Ω)', 'SiO₂ dielectric'],
          ['Gate / Base Current', 'I_B in μA range', 'I_G ≈ 0 (nA leakage)', 'I_G ≈ 0 (pA leakage)', 'Zero DC loading'],
          ['Operating Mode', 'Active (BE Fwd, CB Rev)', 'Depletion-mode ONLY', 'Enhancement-mode ONLY', 'D-MOSFET = both modes'],
          ['Transconductance g_m', 'High (I_C / V_T)', 'Moderate (1–10 mS)', 'Moderate (scales W/L)', 'BJT gives higher gain'],
          ['Thermal Runaway', 'Prone (positive TC)', 'Immune (negative TC)', 'Immune (negative TC)', 'Power MOSFET parallel OK'],
          ['Noise Figure', 'Higher (junction noise)', 'Lowest (best RF/audio)', 'Low–Moderate (1/f noise)', 'JFET great low-noise amp'],
          ['IC Packing Density', 'Lower', 'Low', 'Highest (VLSI/CMOS)', 'Billions per chip'],
          ['ESD Sensitivity', 'Low', 'Low', 'Very High (thin oxide)', 'Handle with grounded strap']
        ]
      },
      {
        title: 'Table 3.2: Enhancement NMOS Operating Regions & Drain Current Equations',
        headers: ['Region', 'V_GS Condition', 'V_DS Condition', 'Drain Current Equation I_D', 'Physical / Circuit Role'],
        rows: [
          ['Cutoff', 'V_GS < V_t', 'Any V_DS', 'I_D = 0 (ideal)', 'Open switch (OFF)'],
          ['Triode (Deep Linear)', 'V_GS ≥ V_t', 'V_DS ≪ (V_GS − V_t)', 'I_D ≈ 2 k_n (V_GS − V_t) V_DS', 'Voltage-controlled resistor'],
          ['Triode (Ohmic)', 'V_GS ≥ V_t', 'V_DS < (V_GS − V_t)', 'I_D = k_n [2(V_GS−V_t)V_DS − V_DS²]', 'Closed switch (ON)'],
          ['Edge of Saturation', 'V_GS ≥ V_t', 'V_DS = V_GS − V_t', 'I_D = k_n (V_GS − V_t)²', 'Pinch-off boundary'],
          ['Saturation (Ideal)', 'V_GS ≥ V_t', 'V_DS ≥ (V_GS − V_t)', 'I_D = k_n (V_GS − V_t)²', 'Ideal current source / Amp'],
          ['Saturation (with λ)', 'V_GS ≥ V_t', 'V_DS ≥ (V_GS − V_t)', 'I_D = k_n (V_GS−V_t)² (1 + λ V_DS)', 'Finite r_o = 1 / (λ I_D)'],
          ['k_n Definition', '—', '—', 'k_n = ½ μ_n C_ox (W / L)', 'Higher W/L → higher I_D'],
          ['PMOS Sign Rule', 'V_SG ≥ |V_tp|', 'V_SD ≥ (V_SG − |V_tp|)', 'I_D = k_p (V_SG − |V_tp|)²', 'Use magnitudes for PMOS']
        ]
      },
      {
        title: 'Table 3.3: Small-Signal MOSFET Amplifier Configurations (CS vs CD vs CG)',
        headers: ['Parameter', 'Common-Source (CS)', 'CS w/ Unbypassed R_S', 'Common-Drain (CD)', 'Common-Gate (CG)'],
        rows: [
          ['Input Terminal', 'Gate', 'Gate', 'Gate', 'Source'],
          ['Output Terminal', 'Drain', 'Drain', 'Source', 'Drain'],
          ['Voltage Gain A_v', '−g_m (R_D ∥ R_L ∥ r_o)', '−g_m R_ac / (1 + g_m R_S)', '≈ +1 (g_m R_s / (1+g_m R_s))', '+g_m (R_D ∥ R_L)'],
          ['Phase Shift', '180° (Inverting)', '180° (Inverting)', '0° (Non-inverting)', '0° (Non-inverting)'],
          ['Input Impedance Z_in', 'Very High (R_G)', 'Very High (R_G)', 'Very High (R_G)', 'Very Low (≈ 1 / g_m)'],
          ['Output Impedance Z_out', 'R_D ∥ r_o (Mod–High)', 'Increased by (1+g_m R_S)', 'Very Low (≈ 1 / g_m)', 'R_D ∥ r_o (Mod–High)'],
          ['Current Gain A_i', 'Infinite (ideal)', 'Infinite (ideal)', 'Infinite (ideal)', '≈ 1'],
          ['Miller Effect', 'Yes (C_gd multiplied)', 'Reduced', 'No (low gain)', 'No (best HF/RF)'],
          ['Typical Usage', 'Main voltage gain stage', 'Linearized gain stage', 'Voltage buffer / driver', 'RF front-end / Cascode']
        ]
      }
    ],
    formulas: [
      'JFET Shockley Equation: I_D = I_DSS (1 − [[V_GS|V_P]])²  |  (Saturation valid for V_DS ≥ V_GS − V_P)',
      'JFET Transconductance: g_m = [[dI_D|dV_GS]] = g_m0 (1 − [[V_GS|V_P]]) = g_m0 √([[I_D|I_DSS]]),  where g_m0 = [[2 I_DSS||V_P|]]',
      'JFET Self-Bias & Voltage-Divider: V_GS = −I_D R_S  (Self)  |  V_GS = V_DD [[R_2|R_1 + R_2]] − I_D R_S  (Divider)',
      'E-MOSFET Triode Equation (V_DS < V_GS − V_t): I_D = k_n [2(V_GS − V_t)V_DS − V_DS²],  k_n = [[1|2]] μ_n C_ox [[W|L]]',
      'E-MOSFET Saturation (V_DS ≥ V_GS − V_t): I_D = k_n (V_GS − V_t)² (1 + λ V_DS)  |  r_o = [[1|λ I_D]]',
      'MOSFET Transconductance: g_m = 2 k_n (V_GS − V_t) = [[2 I_D|V_GS − V_t]] = 2 √(k_n I_D)',
      'CS Amplifier Gain: Bypassed A_v = −g_m (R_D ∥ R_L ∥ r_o)  |  Unbypassed R_S: A_v = −[[g_m R_ac|1 + g_m R_S]]',
      'CD (Source Follower) & CG: A_v(CD) = [[g_m R_s|1 + g_m R_s]] ≈ 1,  Z_out(CD) ≈ [[1|g_m]]  |  Z_in(CG) ≈ [[1|g_m]]',
      'CMOS Noise Margins: NM_H = V_OH − V_IH  |  NM_L = V_IL − V_OL  |  Matched V_M = [[V_DD|2]]',
      'CMOS Dynamic Power Dissipation: P_dyn = α C_L V_DD² f  (α = 1 ⇒ P_dyn = C_L V_DD² f)'
    ],
    workedExamples: [
      {
        title: 'Example 3.1: JFET Shockley Equation & Transconductance (Boylestad / BCS Tech EEE)',
        problem: 'An N-channel JFET has I_DSS = 12 mA and pinch-off voltage V_P = −4 V. Calculate: (a) maximum transconductance g_m0, (b) drain current I_D and transconductance g_m at V_GS = −1 V, and (c) I_D at V_GS = −2 V (half of V_P).',
        steps: `Given Data:
I_DSS = 12 mA = 0.012 A
V_P = −4 V (so |V_P| = 4 V)

Formula:
g_m0 = [[2 I_DSS||V_P|]]
I_D = I_DSS (1 − [[V_GS|V_P]])²
g_m = g_m0 (1 − [[V_GS|V_P]])

Step 1 (Part a — সর্বোচ্চ ট্রান্সকন্ডাকট্যান্স g_m0):
g_m0 = [[2 × 12 mA|4 V]] = [[24|4]] mS = ==6.0 mS== (6000 μS)

Step 2 (Part b — V_GS = −1 V বিন্দুতে I_D ও g_m):
(1 − [[−1|−4]]) = 1 − 0.25 = 0.75
I_D = 12 × (0.75)² = 12 × 0.5625 = ==6.75 mA==
g_m = 6.0 × 0.75 = ==4.5 mS==

Step 3 (Part c — V_GS = −2 V = V_P/2 বিন্দুতে I_D):
(1 − [[−2|−4]]) = 1 − 0.5 = 0.5
I_D = 12 × (0.5)² = 12 × 0.25 = ==3.0 mA== (সঠিক I_DSS / 4!)

Answer:
(a) g_m0 = ==6.0 mS==  (b) I_D = ==6.75 mA==, g_m = ==4.5 mS==  (c) I_D = ==3.0 mA==`,
        shortcut: 'শর্টকাট চেক: V_GS = 0.5 V_P হলে সর্বদা I_D = I_DSS / 4 (12 / 4 = 3 mA) এবং g_m = g_m0 / 2! V_GS = 0.3 V_P হলে I_D ≈ I_DSS / 2!'
      },
      {
        title: 'Example 3.2: JFET Self-Bias Quadratic Q-Point Solution (BUET / PGCB AE)',
        problem: 'In a self-biased N-channel JFET circuit, V_DD = 16 V, R_D = 2 kΩ, R_S = 500 Ω, R_G = 1 MΩ, I_DSS = 10 mA, and V_P = −4 V. Determine the DC operating point (I_DQ, V_GSQ, V_DSQ) and verify pinch-off operation.',
        steps: `Given Data:
V_DD = 16 V,  R_D = 2 kΩ,  R_S = 0.5 kΩ
I_DSS = 10 mA,  V_P = −4 V

Formula:
V_GS = −I_D R_S
I_D = I_DSS (1 − [[V_GS|V_P]])²
V_DS = V_DD − I_D (R_D + R_S)

Step 1 (Self-bias সমীকরণকে দ্বিঘাত রূপে সাজাই):
V_GS = −0.5 I_D  (যেখানে I_D mA-তে এবং V_GS V-এ)
I_D = 10 × (1 − [[−0.5 I_D|−4]])² = 10 × (1 − 0.125 I_D)²
= 10 × (1 − 0.25 I_D + 0.015625 I_D²)
= 10 − 2.5 I_D + 0.15625 I_D²
সাজিয়ে: 0.15625 I_D² − 3.5 I_D + 10 = 0
উভয় পক্ষকে 6.4 দিয়ে গুণ করে পূর্ণসংখ্যায় আনি:
I_D² − 22.4 I_D + 64 = 0

Step 2 (দ্বিঘাত সূত্র প্রয়োগ):
I_D = [[22.4 ± √(22.4² − 4 × 64)|2]] = [[22.4 ± √(501.76 − 256)|2]]
= [[22.4 ± √245.76|2]] = [[22.4 ± 15.677|2]]
দুটি মূল: I_D1 = 19.04 mA (অবৈধ! কারণ > I_DSS = 10 mA) এবং I_D2 = ==3.36 mA== (বৈধ!)।

Step 3 (V_GSQ ও V_DSQ নির্ণয় এবং Saturation যাচাই):
V_GSQ = −0.5 × 3.36 = ==−1.68 V== (|1.68| < |4|, বৈধ!)
V_DSQ = 16 − 3.36 × (2 + 0.5) = 16 − 8.40 = ==7.60 V==
Pinch-off চেক: V_GSQ − V_P = −1.68 − (−4) = 2.32 V; যেহেতু V_DSQ (7.60 V) ≥ 2.32 V ⇒ ==Saturation নিশ্চিত==!

Answer:
I_DQ = ==3.36 mA==,  V_GSQ = ==−1.68 V==,  V_DSQ = ==7.60 V==`,
        shortcut: 'সবসময় দুটি দ্বিঘাত মূলের মধ্যে ছোটটি নাও (কারণ বড় মূল সর্বদা I_DSS-এর চেয়ে বড় হয় এবং |V_GS| > |V_P| দেয়)!'
      },
      {
        title: 'Example 3.3: Enhancement NMOS Region Check & Channel-Length Modulation (Sedra & Smith / BCS Written)',
        problem: 'An N-channel enhancement MOSFET has threshold voltage V_t = 1 V, k_n = 0.5 mA/V² (where k_n = ½ μ_n C_ox W/L), and channel-length modulation parameter λ = 0.02 V⁻¹. (a) Find I_D when V_GS = 3 V and V_DS = 4 V (include λ). (b) Find I_D when V_GS = 3 V and V_DS = 1 V (neglect λ).',
        diagram: 'fig-el-mosfet-amp',
        steps: `Given Data:
V_t = 1 V,  k_n = 0.5 mA/V²,  λ = 0.02 V⁻¹
V_GS = 3 V ⇒ Overdrive voltage V_OV = V_GS − V_t = 3 − 1 = 2 V

Formula:
Check V_DS vs V_OV (= V_GS − V_t):
Saturation (V_DS ≥ V_OV): I_D = k_n (V_GS − V_t)² (1 + λ V_DS)
Triode (V_DS < V_OV): I_D = k_n [2(V_GS − V_t)V_DS − V_DS²]

Step 1 (Part a — V_DS = 4 V অবস্থায় অঞ্চল যাচাই ও I_D):
V_DS (4 V) ≥ V_OV (2 V) ⇒ **Saturation Region**!
I_D(ideal) = 0.5 × (2)² = 2.0 mA
Channel-length modulation সহ:
I_D = 2.0 × (1 + 0.02 × 4) = 2.0 × 1.08 = ==2.16 mA==
(এবং আউটপুট রোধ r_o = [[1|λ I_D(ideal)]] = [[1|0.02 × 2 mA]] = ==25 kΩ==)

Step 2 (Part b — V_DS = 1 V অবস্থায় অঞ্চল যাচাই ও I_D):
V_DS (1 V) < V_OV (2 V) ⇒ **Triode (Ohmic) Region**!
I_D = 0.5 × [2(2)(1) − 1²] = 0.5 × [4 − 1] = ==1.50 mA==

Answer:
(a) Saturation: I_D = ==2.16 mA==  (r_o = ==25 kΩ==)
(b) Triode: I_D = ==1.50 mA==`,
        shortcut: 'ভুল এড়াও: k_n আর k_n\' গুলিয়ে ফেলবে না! k_n\' = μ_n C_ox হলে সূত্রের সামনে ½ লাগে; আর k_n = ½ μ_n C_ox (W/L) হলে সামনে ½ লাগে না!'
      },
      {
        title: 'Example 3.4: Common-Source (CS) MOSFET Amplifier Gain, Z_in, Z_out & Source Degeneration (BTCL AE)',
        problem: 'An NMOS Common-Source amplifier has k_n = 1 mA/V², V_t = 1.5 V, λ = 0.01 V⁻¹, biased at V_GSQ = 3.5 V, with drain resistor R_D = 5 kΩ, load R_L = 5 kΩ, and gate bias resistor R_G = 10 MΩ. (a) Find I_D, g_m, and r_o. (b) Find A_v, Z_in, and Z_out with R_S bypassed. (c) Find A_v if an unbypassed R_S = 250 Ω is added.',
        steps: `Given Data:
k_n = 1 mA/V²,  V_t = 1.5 V,  V_GSQ = 3.5 V ⇒ V_OV = 2.0 V
λ = 0.01 V⁻¹,  R_D = 5 kΩ,  R_L = 5 kΩ,  R_G = 10 MΩ

Formula:
I_D = k_n V_OV²,   g_m = 2 k_n V_OV,   r_o = [[1|λ I_D]]
Bypassed: A_v = −g_m (R_D ∥ R_L ∥ r_o)
Unbypassed R_S: A_v ≈ −[[g_m R_ac|1 + g_m R_S]]

Step 1 (Part a — I_D, g_m ও r_o নির্ণয়):
I_D = 1 × (2.0)² = ==4.0 mA==
g_m = 2 × 1 × 2.0 = ==4.0 mS== (0.004 A/V)
r_o = [[1|0.01 × 4 mA]] = [[1|0.04 mS]] = ==25 kΩ==

Step 2 (Part b — R_S Bypassed অবস্থা):
মোট AC লোড: R_ac = R_D ∥ R_L ∥ r_o = 5 k ∥ 5 k ∥ 25 k = 2.5 k ∥ 25 k
= [[2.5 × 25|2.5 + 25]] = [[62.5|27.5]] = 2.273 kΩ
A_v = −g_m R_ac = −4.0 mS × 2.273 kΩ = ==−9.09== (180° ফেজ শিফট)
Z_in = R_G = ==10 MΩ==
Z_out = R_D ∥ r_o = [[5 × 25|5 + 25]] = ==4.17 kΩ==

Step 3 (Part c — Unbypassed R_S = 250 Ω যুক্ত করলে):
g_m R_S = 4.0 mS × 0.25 kΩ = 1.0
A_v ≈ −[[9.09|1 + 1.0]] = ==−4.55== (গেইন ঠিক অর্ধেক হলো, তবে রৈখিকতা দ্বিগুণ!)

Answer:
(a) I_D = ==4.0 mA==, g_m = ==4.0 mS==, r_o = ==25 kΩ==
(b) A_v = ==−9.09==, Z_in = ==10 MΩ==, Z_out = ==4.17 kΩ==
(c) Unbypassed A_v ≈ ==−4.55==`,
        shortcut: 'দ্রুত হিসাব: R_D ও r_o-এর মান kΩ-এ এবং g_m-এর মান mS-এ রাখলে সরাসরি গুণফলই (mS × kΩ) ভোল্টেজ গেইন দেয়!'
      },
      {
        title: 'Example 3.5: CMOS Inverter Dynamic Power Dissipation, Scaling & Noise Margins (Bangladesh Bank AE / BUET)',
        problem: '(a) A CMOS logic gate drives a load capacitance C_L = 50 fF at a supply voltage V_DD = 3.3 V and clock frequency f = 1 GHz with activity factor α = 0.2. Calculate the dynamic power dissipation P_dyn. If V_DD is scaled down to 1.8 V, what is the percentage reduction in dynamic power? (b) A CMOS inverter operating at V_DD = 5 V has V_IL = 2.0 V and V_IH = 3.0 V. Find NM_L and NM_H.',
        steps: `Given Data:
(a) C_L = 50 fF = 50 × 10⁻¹⁵ F,  f = 1 GHz = 10⁹ Hz
V_DD1 = 3.3 V,  V_DD2 = 1.8 V,  α = 0.2
(b) V_OH = 5 V, V_OL = 0 V, V_IL = 2.0 V, V_IH = 3.0 V

Formula:
P_dyn = α C_L V_DD² f
NM_L = V_IL − V_OL,   NM_H = V_OH − V_IH

Step 1 (Part a — 3.3 V-এ ডায়নামিক পাওয়ার):
P_dyn1 = 0.2 × (50 × 10⁻¹⁵) × (3.3)² × 10⁹
= 0.2 × 50 × 10.89 × 10⁻⁶ = ==108.9 μW==

Step 2 (1.8 V-এ ডায়নামিক পাওয়ার ও সাশ্রয় শতাংশ):
P_dyn2 = 0.2 × (50 × 10⁻¹⁵) × (1.8)² × 10⁹
= 10 × 3.24 × 10⁻⁶ = ==32.4 μW==
Power reduction % = [[108.9 − 32.4|108.9]] × 100% = [[76.5|108.9]] × 100% = ==70.2%==

Step 3 (Part b — CMOS Noise Margins):
NM_L = V_IL − V_OL = 2.0 − 0 = ==2.0 V==
NM_H = V_OH − V_IH = 5.0 − 3.0 = ==2.0 V==

Answer:
(a) P_dyn(3.3 V) = ==108.9 μW==,  P_dyn(1.8 V) = ==32.4 μW== (==70.2% reduction==)
(b) NM_L = ==2.0 V==,  NM_H = ==2.0 V==`,
        shortcut: 'ভোল্টেজ স্কেলিং শর্টকাট: P_new / P_old = (V_2 / V_1)² = (1.8 / 3.3)² = 0.2975 ⇒ 1 − 0.2975 = 70.25% হ্রাস!'
      }
    ],
    setterTraps: [
      'JFET Pinch-Off কারেন্ট ফাঁদ: অনেকেই ভাবে Pinch-off হলে I_D = 0 হয়ে যায়! না — Pinch-off (V_DS = V_GS − V_P) মানে চ্যানেল সরু হয়ে I_D ধ্রুব সর্বোচ্চ স্যাচুরেশন মানে পৌঁছায়; কেবল V_GS = V_P হলেই I_D = 0 (Cutoff) হয়!',
      'MOSFET বনাম BJT k_n নোটেশন ফাঁদ: Sedra-Smith-এ k_n = μ_n C_ox (W/L) এবং I_D = ½ k_n (V_GS − V_t)², কিন্তু Boylestad-এ I_D = k (V_GS − V_t)² যেখানে k-এর ভেতরেই ½ ঢোকানো থাকে — পরীক্ষায় ইউনিট ও সংজ্ঞা ভালো করে পড়ে নাও!',
      'Triode বনাম Saturation শর্ত ফাঁদ: E-MOSFET-এ Saturation-এর জন্য V_DS ≥ V_GS − V_t (শুধু V_DS ≥ V_t নয়!)। ভোল্টেজ V_OV = V_GS − V_t বের করে তারপর V_DS-এর সাথে তুলনা করো।',
      'JFET Self-Bias দ্বিঘাত মূল ফাঁদ: দ্বিঘাত সমীকরণ সমাধান করলে দুটি I_D মান আসে। কখনোই I_DSS-এর চেয়ে বড় মূলটি নেবে না — সর্বদা 0 ≤ I_D ≤ I_DSS এবং |V_GS| < |V_P| যাচাই করো!',
      'MOSFET R_S Unbypassed জোন ফাঁদ: BJT-এর মতো MOSFET-এ r_π নেই (∞), তাই Source Follower বা CS with R_S-এ গেট ইনপুট ইম্পিড্যান্স R_G অপরিবর্তিত থাকে (বাইরের কোনো (1+g_m R_S) গুণ হয় না)।',
      'CMOS Static Power ফাঁদ: CMOS ইনভার্টারে স্থির অবস্থায় (0 বা 1) আদর্শ Static Power = 0! তবে সুইচিং ট্রানজিশনের সময় (0↔1) C_L চার্জ/ডিসচার্জ ও স্বল্প শর্ট-সার্কিট কারেন্টের কারণে P_dyn = α C_L V_DD² f খরচ হয়।'
    ],
    uncommonFramework: 'যেকোনো JFET/MOSFET সার্কিট সমাধানের ৩-ধাপ নিয়ম: (১) সর্বদা **I_G = 0** ধরে V_G নির্ণয় করো (কোনো লোডিং নেই!), (২) ডিভাইস অনুযায়ী সমীকরণ বেছে নাও — JFET/D-MOSFET হলে Shockley (I_D = I_DSS(1−V_GS/V_P)²), E-MOSFET হলে Saturation ধরে I_D = k_n(V_GS−V_t)² বের করো, (৩) বাধ্যতামূলকভাবে **V_DS ≥ V_GS − V_t** (বা V_GS − V_P) যাচাই করো; যদি না মেলে তবে Triode সমীকরণ I_D = k_n[2(V_GS−V_t)V_DS − V_DS²] দিয়ে পুনরায় সমাধান করো। AC স্টেজে g_m ও r_o = 1/λI_D বসালেই কাজ শেষ!',
    mcqs: [
      {
        q: 'A Field-Effect Transistor (FET) is best described as a:',
        options: ['Current-controlled bipolar device', 'Voltage-controlled unipolar device', 'Current-controlled unipolar device', 'Voltage-controlled bipolar device'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nFET-এ কেবল majority carrier কাজ করে (Unipolar) এবং V_GS দ্বারা I_D নিয়ন্ত্রিত হয় (Voltage-controlled)।'
      },
      {
        q: 'Why does a JFET or MOSFET NOT suffer from thermal runaway like a BJT?',
        options: ['It has zero drain resistance', 'Its gate current doubles every 10 °C', 'It uses no silicon', 'It has a negative temperature coefficient of drain current'],
        ans: 3,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\nতাপমাত্রা বাড়লে চ্যানেল মোবিলিটি কমে যাওয়ায় I_D কমে (Negative TC), তাই Thermal Runaway হয় না।'
      },
      {
        q: 'According to Shockley’s equation, when V_GS = 0.5 V_P for a JFET, the drain current I_D equals:',
        options: ['0.25 I_DSS', '0.5 I_DSS', 'I_DSS', '0'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula:\nI_D = I_DSS (1 − [[0.5 V_P|V_P]])² = I_DSS (0.5)² = ==0.25 I_DSS==।'
      },
      {
        q: 'If a JFET has I_DSS = 8 mA and V_P = −4 V, what is its maximum transconductance g_m0 (at V_GS = 0)?',
        options: ['2 mS', '8 mS', '4 mS', '16 mS'],
        ans: 2,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula:\ng_m0 = [[2 I_DSS||V_P|]] = [[2 × 8 mA|4 V]] = ==4 mS==।'
      },
      {
        q: 'In an N-channel JFET, normal depletion-mode operation requires V_GS to be:',
        options: ['Positive only', 'Zero or negative (V_P ≤ V_GS ≤ 0)', 'Greater than V_DD', 'Greater than +0.7 V'],
        ans: 1,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Concept:\nN-channel JFET-এর Gate-Channel PN জংশন রিভার্স বায়াসে রাখতে **V_P ≤ V_GS ≤ 0** হতে হয়।'
      },
      {
        q: 'Which MOSFET type can operate in BOTH depletion mode and enhancement mode?',
        options: ['N-channel E-MOSFET', 'P-channel E-MOSFET', 'JFET', 'D-MOSFET (Depletion-type)'],
        ans: 3,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\n**D-MOSFET**-এ আগে থেকেই চ্যানেল থাকে, তাই নেগেটিভ V_GS-এ Depletion ও পজিটিভ V_GS-এ Enhancement মোডে চলে।'
      },
      {
        q: 'The extremely high input impedance (~10¹²–10¹⁵ Ω) of a MOSFET is primarily due to:',
        options: ['Thin insulating SiO₂ layer under the gate', 'Reverse-biased PN junction', 'High drain doping', 'Emitter degeneration'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\nগেট ও চ্যানেলের মাঝের পাতলা **SiO₂ অন্তরক স্তর** DC কারেন্ট সম্পূর্ণ ব্লক করে।'
      },
      {
        q: 'An N-channel Enhancement MOSFET with threshold voltage V_t = 1.5 V operates in the SATURATION region when V_GS = 4 V and V_DS is:',
        options: ['0.5 V', '1.5 V', '3.0 V', '2.0 V'],
        ans: 2,
        examTag: 'BUET EEE / BCS Tech',
        tag: 'BUET EEE / BCS Tech',
        exp: 'Rule:\nOverdrive V_OV = V_GS − V_t = 4 − 1.5 = 2.5 V।\nSaturation শর্ত V_DS ≥ 2.5 V ⇒ কেবল ==3.0 V== সঠিক!'
      },
      {
        q: 'In the deep triode (ohmic) region at very small V_DS, an Enhancement MOSFET behaves like a:',
        options: ['Constant current source', 'Voltage-controlled resistor', 'Open circuit', 'Zener diode'],
        ans: 1,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Concept:\nV_DS ≪ (V_GS − V_t) হলে I_D ≈ 2 k_n (V_GS − V_t) V_DS, অর্থাৎ এটি একটি **Voltage-Controlled Resistor**!'
      },
      {
        q: 'Channel-length modulation (λ) in a MOSFET operating in saturation gives rise to a finite output resistance r_o given by:',
        options: ['r_o = λ I_D', 'r_o = √(λ I_D)', 'r_o = V_GS / I_D', 'r_o = 1 / (λ I_D)'],
        ans: 3,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula:\nr_o = [[1|λ I_D]] = [[V_A|I_D]] (BJT-এর Early Effect-এর অনুরূপ)।'
      },
      {
        q: 'If the aspect ratio (W / L) of an enhancement MOSFET is doubled (keeping V_GS and V_DS constant in saturation), the drain current I_D:',
        options: ['Halves', 'Remains unchanged', 'Doubles', 'Quadruples'],
        ans: 2,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Formula:\nI_D = [[1|2]] μ_n C_ox [[W|L]] (V_GS − V_t)² ⇒ W/L দ্বিগুণ করলে I_D ==দ্বিগুণ (2×)== হয়।'
      },
      {
        q: 'Which MOSFET single-stage amplifier is analogous to the BJT Emitter Follower (Common-Collector)?',
        options: ['Common-Drain (CD / Source Follower)', 'Common-Source (CS)', 'Common-Gate (CG)', 'Cascode'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\n**Common-Drain (Source Follower)**-এ A_v ≈ +1, Z_in অতি উচ্চ এবং Z_out ≈ 1/g_m (খুব কম) — যা BJT CC-এর সমতুল্য।'
      },
      {
        q: 'What is the approximate voltage gain of a Common-Source MOSFET amplifier with g_m = 5 mS, R_D = 4 kΩ, and R_L = 4 kΩ (neglect r_o)?',
        options: ['−20', '−10', '−5', '+10'],
        ans: 1,
        examTag: 'BUET EEE / PGCB AE',
        tag: 'BUET EEE / PGCB AE',
        exp: 'Formula:\nR_ac = R_D ∥ R_L = 4 k ∥ 4 k = 2 kΩ\nA_v = −g_m R_ac = −5 mS × 2 kΩ = ==−10==।'
      },
      {
        q: 'What is the approximate input impedance looking into the source terminal of a Common-Gate (CG) MOSFET amplifier (neglecting r_o)?',
        options: ['Infinity', 'R_D', 'g_m R_D', '1 / g_m'],
        ans: 3,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula:\nCommon-Gate ইনপুট ইম্পিড্যান্স: Z_in ≈ ==1 / g_m== (কম, তাই RF ম্যাচিংয়ে ব্যবহৃত হয়)।'
      },
      {
        q: 'In an ideal CMOS inverter held steadily at a logic HIGH (V_in = V_DD) or logic LOW (V_in = 0), the static power dissipation is:',
        options: ['Virtually zero', 'V_DD² / R_L', 'C_L V_DD² f', 'Maximum'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nস্থির অবস্থায় PMOS ও NMOS-এর যেকোনো একটি সর্বদা OFF থাকে, তাই V_DD থেকে GND পর্যন্ত কোনো DC পথ নেই ⇒ **P_static ≈ ==0==**।'
      },
      {
        q: 'During the switching transition (V_in ≈ V_DD/2) of a matched CMOS inverter, the operating regions of the NMOS and PMOS transistors are:',
        options: ['Both cutoff', 'Both triode', 'Both saturation', 'NMOS triode, PMOS cutoff'],
        ans: 2,
        examTag: 'BUET EEE / BTCL AE',
        tag: 'BUET EEE / BTCL AE',
        exp: 'Concept:\nV_M = V_DD / 2 ট্রানজিশন বিন্দুতে NMOS এবং PMOS ==উভয়ই Saturation== অঞ্চলে থাকে (সর্বোচ্চ গেইন)।'
      },
      {
        q: 'If the supply voltage V_DD of a CMOS chip is reduced by half (keeping frequency f and capacitance C_L constant), the dynamic power dissipation becomes:',
        options: ['Half (1/2)', 'One-eighth (1/8)', 'One-fourth (1/4)', 'Unchanged'],
        ans: 2,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Formula:\nP_dyn = α C_L V_DD² f ⇒ V_DD অর্ধেক হলে P_dyn হয় (1/2)² = ==1/4==।'
      },
      {
        q: 'In a self-biased JFET with R_S = 1 kΩ and I_DQ = 2 mA, the gate-to-source voltage V_GSQ is:',
        options: ['−2 V', '+2 V', '0 V', '−0.5 V'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula:\nSelf-bias-এ V_G = 0 V ⇒ V_GS = −I_D R_S = −(2 mA)(1 kΩ) = ==−2 V==।'
      },
      {
        q: 'For a JFET amplifier, which region/mode gives the lowest input noise for audio and RF front-end receivers?',
        options: ['Cutoff', 'Ohmic/Triode', 'Avalanche breakdown', 'Saturation (active) with reverse-biased gate'],
        ans: 3,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\nSaturation অঞ্চলে রিভার্স-বায়াসড গেটের ফলে শট নয়েজ অত্যন্ত কম হয়।'
      },
      {
        q: 'A CMOS inverter has V_OH = 3.3 V, V_OL = 0 V, V_IH = 2.1 V, and V_IL = 1.2 V. What is its high-level noise margin NM_H?',
        options: ['0.9 V', '1.2 V', '2.1 V', '3.3 V'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula:\nNM_H = V_OH − V_IH = 3.3 − 2.1 = ==1.2 V==।'
      }
    ],
    written: [
      {
        q: 'Perform a complete DC and AC small-signal analysis of the N-channel enhancement MOSFET Common-Source amplifier with V_DD = 12 V, R_1 = 3 MΩ, R_2 = 1 MΩ, R_D = 3 kΩ, R_S = 1 kΩ (fully bypassed by C_S), load R_L = 6 kΩ, V_t = 1 V, k_n = 1 mA/V² (I_D = k_n(V_GS−V_t)²), and λ = 0.02 V⁻¹. Find: (a) I_DQ, V_GSQ, V_DSQ and verify saturation, (b) g_m and r_o, and (c) A_v, Z_in, and Z_out.',
        marks: '10 Marks • BCS Technical EEE 200 Written / BUET EEE',
        framework: '1. Find V_G = V_DD R_2/(R_1+R_2) | 2. Substitute V_GS = V_G − I_D R_S into I_D = k_n(V_GS−V_t)² & solve quadratic | 3. Check V_DS ≥ V_GS − V_t | 4. Compute g_m, r_o, A_v, Z_in, Z_out.',
        diagram: 'fig-el-mosfet-amp',
        modelAnswer: `Step 1 (DC Gate Voltage — I_G = 0):
V_G = 12 × [[1|3 + 1]] = ==3.0 V==
V_GS = V_G − I_D R_S = 3.0 − 1.0 I_D  (I_D in mA)

Step 2 (Saturation ধরে I_DQ নির্ণয়):
I_D = k_n (V_GS − V_t)² = 1 × (3.0 − I_D − 1)² = (2 − I_D)²
I_D = 4 − 4 I_D + I_D²
⇒ I_D² − 5 I_D + 4 = 0 ⇒ (I_D − 4)(I_D − 1) = 0
যদি I_D = 4 mA হয়, তবে V_GS = −1 V < V_t (অবৈধ!)।
সুতরাং বৈধ মূল: I_DQ = ==1.0 mA==
V_GSQ = 3.0 − 1.0 = ==2.0 V==  (Overdrive V_OV = 2.0 − 1.0 = 1.0 V)
V_DSQ = 12 − 1.0 × (3 + 1) = ==8.0 V==
Saturation Check: V_DSQ (8.0 V) ≥ V_OV (1.0 V) ⇒ ==Saturation নিশ্চিত==!

Step 3 (Small-Signal Parameters):
g_m = 2 k_n (V_GSQ − V_t) = 2 × 1 × 1.0 = ==2.0 mS==
r_o = [[1|λ I_DQ]] = [[1|0.02 × 1 mA]] = ==50 kΩ==

Step 4 (A_v, Z_in ও Z_out নির্ণয়):
R_ac = R_D ∥ R_L ∥ r_o = (3 ∥ 6) ∥ 50 = 2 ∥ 50 = [[100|52]] = 1.923 kΩ
A_v = −g_m R_ac = −2.0 × 1.923 = ==−3.85==
Z_in = R_1 ∥ R_2 = [[3 × 1|3 + 1]] = ==750 kΩ (0.75 MΩ)==
Z_out = R_D ∥ r_o = [[3 × 50|3 + 50]] = ==2.83 kΩ==`
      },
      {
        q: 'Derive the JFET transconductance relation g_m = g_m0 (1 − V_GS / V_P) from Shockley’s equation and show that g_m = g_m0 √(I_D / I_DSS). Then solve for the Q-point (I_DQ, V_GSQ, V_DSQ) of a self-biased JFET with I_DSS = 8 mA, V_P = −4 V, R_S = 1 kΩ, R_D = 2.2 kΩ, and V_DD = 15 V.',
        marks: '10 Marks • PGCB AE / BPDB AE',
        framework: '1. Differentiate Shockley equation w.r.t. V_GS | 2. Identify g_m0 = 2 I_DSS / |V_P| | 3. Express (1 − V_GS/V_P) = √(I_D/I_DSS) | 4. Solve self-bias quadratic equation and reject invalid root.',
        modelAnswer: `Part A — Transconductance Derivation:
Shockley Equation: I_D = I_DSS (1 − [[V_GS|V_P]])²
V_GS সাপেক্ষে অন্তরীকরণ:
g_m = [[dI_D|dV_GS]] = 2 I_DSS (1 − [[V_GS|V_P]]) × (−[[1|V_P]])
যেহেতু N-channel-এ V_P ঋণাত্মক, −[[1|V_P]] = [[1||V_P|]]।
ধরি g_m0 = [[2 I_DSS||V_P|]] (V_GS = 0 বিন্দুতে সর্বোচ্চ g_m), তাই:
==g_m = g_m0 (1 − [[V_GS|V_P]])==
আবার Shockley সূত্র থেকে (1 − [[V_GS|V_P]]) = √([[I_D|I_DSS]]), সুতরাং:
==g_m = g_m0 √([[I_D|I_DSS]])==

Part B — Self-Bias Numerical:
V_GS = −I_D R_S = −I_D (I_D in mA)
I_D = 8 (1 − [[−I_D|−4]])² = 8 (1 − 0.25 I_D)² = 8 − 4 I_D + 0.5 I_D²
⇒ 0.5 I_D² − 5 I_D + 8 = 0 ⇒ I_D² − 10 I_D + 16 = 0
⇒ (I_D − 8)(I_D − 2) = 0
I_D = 8 mA হলে V_GS = −8 V (< V_P = −4 V, অবৈধ!)।
সুতরাং বৈধ মূল: I_DQ = ==2.0 mA==
V_GSQ = −2.0 × 1 = ==−2.0 V==
V_DSQ = 15 − 2.0 × (2.2 + 1) = 15 − 6.4 = ==8.6 V==`
      },
      {
        q: 'Explain the Triode vs Saturation regions and Channel-Length Modulation in an enhancement NMOS transistor. Derive the voltage gain A_v of a Common-Source amplifier with an unbypassed source resistor R_S (neglecting r_o).',
        marks: '8 Marks • BTCL AE / Bangladesh Bank AE',
        framework: '1. Contrast V_DS < V_OV (Triode) vs V_DS ≥ V_OV (Saturation) with equations | 2. Explain ΔL shrinking & r_o = 1/(λI_D) | 3. Small-signal derivation with v_gs = v_in − g_m v_gs R_S.',
        modelAnswer: `Part A — Triode, Saturation ও Channel-Length Modulation:
1. Triode (Ohmic): V_GS ≥ V_t এবং V_DS < V_OV (= V_GS − V_t)। চ্যানেল ড্রেন থেকে সোর্স পর্যন্ত অবিচ্ছিন্ন থাকে; I_D = k_n [2 V_OV V_DS − V_DS²]।
2. Saturation: V_GS ≥ V_t এবং V_DS ≥ V_OV। ড্রেন প্রান্তে চ্যানেল pinch-off হয়; আদর্শভাবে I_D = k_n V_OV² (V_DS থেকে স্বাধীন)।
3. Channel-Length Modulation: V_DS আরও বাড়ালে pinch-off বিন্দু সোর্সের দিকে সরে আসে, ফলে কার্যকর L কমে এবং I_D সামান্য বাড়ে: I_D = k_n V_OV² (1 + λ V_DS), আউটপুট রোধ ==r_o = [[1|λ I_D]]==।

Part B — CS Amplifier Gain with Unbypassed R_S (neglect r_o):
ছোট সিগন্যালে i_d = g_m v_gs এবং v_s = i_d R_S = g_m v_gs R_S।
ইনপুট লুপ:
v_in = v_gs + v_s = v_gs (1 + g_m R_S) ⇒ v_gs = [[v_in|1 + g_m R_S]]
আউটপুট ভোল্টেজ (R_ac = R_D ∥ R_L):
v_o = −i_d R_ac = −g_m v_gs R_ac = −[[g_m R_ac|1 + g_m R_S]] v_in
অতএব ভোল্টেজ গেইন:
==A_v = −[[g_m R_ac|1 + g_m R_S]]==  (যদি g_m R_S ≫ 1, তবে A_v ≈ −[[R_ac|R_S]])`
      },
      {
        q: 'Explain the operation and Voltage Transfer Characteristic (VTC) of a CMOS inverter. Prove why ideal static power dissipation is zero, define NM_H and NM_L, and calculate the dynamic power of a CMOS inverter with C_L = 100 fF, V_DD = 2.5 V, f = 500 MHz, and α = 0.5.',
        marks: '8 Marks • BCS Technical EEE 200 Written',
        framework: '1. Explain PMOS (pull-up) and NMOS (pull-down) complementary action | 2. Describe VTC states (V_in = 0, V_M, V_DD) | 3. Define NM_H, NM_L | 4. Compute P_dyn = α C_L V_DD² f.',
        modelAnswer: `Part A — CMOS Inverter Operation & VTC:
একটি CMOS ইনভার্টারে PMOS সাপ্লাই V_DD-তে (pull-up) ও NMOS গ্রাউন্ডে (pull-down) যুক্ত থাকে এবং উভয়ের গেট একসাথে V_in-এ যুক্ত।
- Region 1 (V_in = 0 V): PMOS ON (Triode), NMOS OFF (Cutoff) ⇒ V_out = ==V_DD== (কোনো DC কারেন্ট নেই)।
- Region 2 (V_in ≈ V_M = V_DD/2): PMOS ও NMOS **উভয়ই Saturation**-এ ⇒ খাড়া ট্রানজিশন ও সর্বোচ্চ ভোল্টেজ গেইন।
- Region 3 (V_in = V_DD): NMOS ON (Triode), PMOS OFF (Cutoff) ⇒ V_out = ==0 V== (কোনো DC কারেন্ট নেই)।

Static Power Proof:
প্রতিটি স্থির লজিক লেভেলে (HIGH বা LOW) সিরিজে যুক্ত দুটি ট্রানজিস্টরের একটি সর্বদা OFF থাকে ⇒ I_DD(static) = 0 ⇒ ==P_static = V_DD × I_DD = 0== (আদর্শভাবে)।

Noise Margins:
NM_H = V_OH − V_IH  এবং  NM_L = V_IL − V_OL  (যেখানে V_OH = V_DD, V_OL = 0 V)।

Part B — Dynamic Power Numerical:
Given: C_L = 100 × 10⁻¹⁵ F, V_DD = 2.5 V, f = 500 × 10⁶ Hz, α = 0.5
P_dyn = α C_L V_DD² f
= 0.5 × (100 × 10⁻¹⁵) × (2.5)² × (500 × 10⁶)
= 0.5 × 100 × 6.25 × 500 × 10⁻⁹
= 156.25 × 10⁻⁶ W = ==156.25 μW==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Operational Amplifiers (Op-Amp) — Ideal/Practical Specs, Linear Configurations, Integrator/Differentiator, Schmitt Trigger & Active Filters
  // =========================================================================
  {
    id: 'eee-el-ch4-opamp-applications',
    title: 'Chapter 4: Operational Amplifiers (Op-Amp) — Ideal/Practical Specs, Linear Configurations, Integrator/Differentiator, Schmitt Trigger & Active Filters',
    textbook: 'Sedra & Smith (Ch. 2, 16) • Sergio Franco • Ramakant A. Gayakwad • Boylestad (Ch. 10–11) • BCS Technical EEE 200 Written & AE',
    basicsBn: 'Operational Amplifier (Op-Amp) হলো উচ্চ-গেইনবিশিষ্ট ডিরেক্ট-কাপলড ডিফারেনশিয়াল অ্যাম্প্লিফায়ার, যার সাহায্যে কেবল বাহ্যিক R ও C কম্পোনেন্ট যুক্ত করে যোগ, বিয়োগ, ইন্টিগ্রেশন, ডিফারেনশিয়েশন, ফিল্টারিং ও ওয়েভফর্ম জেনারেশন করা যায়। Negative Feedback থাকলে "Virtual Short (V_+ = V_−)" নীতিতে যেকোনো লিনিয়ার সার্কিট সেকেন্ডে সমাধান করা যায়, আর Positive Feedback থাকলে তৈরি হয় Comparator ও Schmitt Trigger (Hysteresis)! BCS Technical EEE 200 Written এবং BUET, BTCL, Bangladesh Bank AE, PGCB ও BPDB পরীক্ষায় Inverting/Non-Inverting গেইন, CMRR (dB), Slew Rate (f_max), GBW, 3-Op-Amp Instrumentation Amplifier, Practical Integrator, Schmitt Trigger (UTP/LTP) এবং 1st-Order Active LPF/HPF থেকে প্রতি বছর নিশ্চিত প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Ideal vs Practical Op-Amp (LM741), Open-Loop vs Closed-Loop & Virtual Short Principle',
        body: 'আদর্শ Op-Amp-এর অসীম গেইন ও অসীম ইনপুট রোধের কারণে নেগেটিভ ফিডব্যাক সার্কিটে দুটি সোনালি নিয়ম (Golden Rules) সর্বদা প্রযোজ্য হয় — যা দিয়ে যেকোনো অপ-অ্যাম্প সার্কিট মুহূর্তে বিশ্লেষণ করা যায়।',
        bullets: [
          'Ideal Op-Amp বৈশিষ্ট্য: Open-loop gain **A_OL = ∞**, Input impedance **Z_in = ∞**, Output impedance **Z_out = 0**, Bandwidth **BW = ∞**, CMRR = ∞, Slew Rate = ∞ এবং Input offset voltage V_io = 0।',
          'Practical LM741 স্পেসিফিকেশন: A_OL ≈ **2 × 10⁵ (106 dB)**, Z_in ≈ **2 MΩ**, Z_out ≈ **75 Ω**, Unity-gain BW (GBW) ≈ **1 MHz**, CMRR ≈ **90 dB**, Slew Rate ≈ **0.5 V/μs**, V_io ≈ 1–5 mV।',
          'Rule 1 (Zero Input Current): Z_in = ∞ হওয়ায় অপ-অ্যাম্পের দুটি ইনপুট টার্মিনালে কোনো কারেন্ট প্রবেশ করে না — **I_+ = I_− = 0 A**।',
          'Rule 2 (Virtual Short Principle): **Negative Feedback** উপস্থিত থাকলে ও আউটপুট স্যাচুরেট না করলে V_+ − V_− = [[V_o|A_OL]] ≈ [[V_o|∞]] = **0 V** ⇒ ==V_+ = V_−==! (সতর্কতা: এটি কেবল নেগেটিভ ফিডব্যাকে সত্য — Comparator বা Schmitt Trigger-এ প্রযোজ্য নয়!)।',
          'Virtual Ground: যদি Non-inverting ইনপুট সরাসরি গ্রাউন্ডে থাকে (V_+ = 0 V), তবে ইনভার্টিং ইনপুটটি ভৌতিকভাবে সংযুক্ত না থেকেও 0 V-এ থাকে (V_− = 0 V) — একেই **Virtual Ground** বলে।',
          'Finite Open-Loop Gain প্রভাব: Non-inverting অ্যাম্প্লিফায়ারে A_cl = [[A_OL|1 + β A_OL]]। যখন লুপ গেইন β A_OL ≫ 1 হয়, কেবল তখনই A_cl ≈ [[1|β]] (বাহ্যিক রোধের অনুপাত) হয়!'
        ]
      },
      {
        heading: 'Practical Limitations — Input Offset, CMRR, PSRR, Slew Rate & Gain-Bandwidth Product',
        body: 'বাস্তব IC Op-Amp-এ অভ্যন্তরীণ ট্রানজিস্টর মিসম্যাচ ও ক্যাপাসিট্যান্সের কারণে DC এরর, নয়েজ অনুপ্রবেশ এবং উচ্চ-ফ্রিকোয়েন্সি বিকৃতি দেখা দেয়। পরীক্ষায় CMRR, Slew Rate ও GBW থেকে সবচেয়ে বেশি গাণিতিক প্রশ্ন আসে।',
        bullets: [
          'Input Offset Voltage (V_io) ও Bias Current (I_ib): ইনপুট শর্ট করলেও আউটপুটে যে ক্ষুদ্র DC ভোল্টেজ আসে তা দূর করতে সমান DC ইনপুট ভোল্টেজ **V_io** লাগে। ইনপুট বায়াস কারেন্টের ভারসাম্য রাখতে Non-inverting টার্মিনালে **R_comp = R_1 ∥ R_f** যুক্ত করা হয়!',
          'Common-Mode Rejection Ratio (CMRR): Differential gain (A_d) ও Common-mode gain (A_cm)-এর অনুপাত — **CMRR = [[|A_d||A_cm|]]** এবং ডেসিবেলে **CMRR (dB) = 20 log₁₀([[|A_d||A_cm|]])**। আউটপুট সমীকরণ: **V_o = A_d V_d + A_cm V_cm**, যেখানে V_d = V_1 − V_2 ও V_cm = [[V_1 + V_2|2]]।',
          'Slew Rate (SR): আউটপুট ভোল্টেজের সর্বোচ্চ পরিবর্তনের হার — **SR = ([[dV_o|dt]])_max** (একক: **V/μs**)। সাইন ওয়েভ V_o = V_m sin(ωt)-এর সর্বোচ্চ ঢাল ω V_m = 2π f V_m; তাই বিকৃতি-মুক্ত সর্বোচ্চ ফ্রিকোয়েন্সি **f_max = [[SR|2π V_m]]**!',
          'Gain-Bandwidth Product (GBW / f_T): ইন্টারনালি কম্পেনসেটেড Op-Amp-এ (যেমন 741) ক্লোজড-লুপ গেইন ও ব্যান্ডউইথের গুণফল ধ্রুব থাকে — **GBW = |A_cl| × BW = f_T**। অর্থাৎ গেইন ১০ গুণ বাড়ালে ব্যান্ডউইথ ১/১০ অংশে নেমে যায়!',
          'Slew Rate বনাম GBW পার্থক্য: **GBW** ছোট সিগন্যালের ফ্রিকোয়েন্সি সীমা নির্ধারণ করে; আর **Slew Rate** বড়-সিগন্যাল (Full-power) রেসপন্স সীমা নির্ধারণ করে (অতিক্রম করলে সাইন ওয়েভ ত্রিভুজাকার/Triangle হয়ে যায়!)।',
          'PSRR (Power Supply Rejection Ratio): সাপ্লাই ভোল্টেজ পরিবর্তনে (ΔV_s) ইনপুট অফসেট ভোল্টেজের পরিবর্তনের বিপরীত অনুপাত — PSRR (dB) = 20 log₁₀([[ΔV_s|ΔV_io]])।'
        ]
      },
      {
        heading: 'Linear Configurations — Inverting, Non-Inverting, Follower, Summing & Subtractor',
        body: 'নেগেটিভ ফিডব্যাক ব্যবহার করে অপ-অ্যাম্পকে স্থিতিশীল ও রৈখিক গাণিতিক অপারেটরে পরিণত করা হয়।',
        diagram: 'fig-el-opamp-configs',
        bullets: [
          'Inverting Amplifier: ইনপুট R_1 দিয়ে V_− এ যায়, V_+ গ্রাউন্ড (Virtual Ground: V_− = 0)। KCL: [[V_in − 0|R_1]] + [[V_o − 0|R_f]] = 0 ⇒ **A_v = [[V_o|V_in]] = −[[R_f|R_1]]**। ইনপুট রোধ **Z_in = R_1** (কম-মধ্যম!), ফেজ শিফট **180°**।',
          'Non-Inverting Amplifier: ইনপুট সরাসরি V_+ এ যায় ⇒ V_− = V_in। ভোল্টেজ ডিভাইডার: V_− = V_o [[R_1|R_1 + R_f]] ⇒ **A_v = 1 + [[R_f|R_1]]** (সর্বদা ≥ 1, **0° ফেজ শিফট**)। ইনপুট রোধ **Z_in ≈ ∞** (আদর্শভাবে!)।',
          'Voltage Follower (Unity-Gain Buffer): Non-inverting-এ R_f = 0 ও R_1 = ∞ ⇒ **A_v = 1**, Z_in ≈ ∞, Z_out ≈ 0। দুর্বল উচ্চ-ইম্পিড্যান্স সেন্সরকে ভারী লোডের সাথে সংযুক্ত করতে ব্যবহৃত হয়।',
          'Inverting Summing (Weighted Adder) ও Averager: একাধিক ইনপুট R_1, R_2, R_3 দিয়ে Virtual Ground নোডে যোগ হয় ⇒ **V_o = −R_f ([[V_1|R_1]] + [[V_2|R_2]] + [[V_3|R_3]])**। যদি সব R_i = R ও R_f = [[R|n]] হয়, তবে এটি **Averaging Amplifier** হয় (V_o = −[[V_1 + V_2 + ... + V_n|n]])!',
          'Noise Gain ফাঁদ: Inverting ও Non-inverting উভয়েরই **Noise Gain (1/β) = 1 + [[R_f|R_1]]**! তাই Inverter-এ সিগন্যাল গেইন −10 হলে GBW ভাগ করতে হয় **11** দিয়ে (1 + 10), শুধু 10 দিয়ে নয়!',
          'Closed-Loop Output Impedance: নেগেটিভ ফিডব্যাকের ফলে আউটপুট রোধ মারাত্মক কমে যায় — Z_out(cl) = [[Z_out(ol)|1 + β A_OL]] ≈ 0 Ω।'
        ]
      },
      {
        heading: 'Difference Amplifier & 3-Op-Amp Instrumentation Amplifier (INA)',
        body: 'ব্রিজ সেন্সর (Strain Gauge, Thermocouple, ECG) থেকে ক্ষুদ্র mV সিগন্যাল এবং বিশাল কমন-মোড 50 Hz নয়েজের মধ্য থেকে প্রকৃত পার্থক্য আলাদা করতে Difference এবং Instrumentation Amplifier ব্যবহৃত হয়।',
        bullets: [
          'Single-Op-Amp Difference (Subtractor) Amplifier: ইনভার্টিং ও নন-ইনভার্টিং উভয়ে R_1 ও R_f সমান অনুপাতে (R_3/R_2 = R_f/R_1) বসালে **V_o = [[R_f|R_1]] (V_2 − V_1)**।',
          'Subtractor-এর ২টি সীমাবদ্ধতা: (১) ইনপুট ইম্পিড্যান্স কম ও অপ্রতিসম (R_1 বনাম R_2 + R_3), (২) একটিমাত্র রোধ দিয়ে গেইন পরিবর্তন করা যায় না এবং সামান্য রোধ মিসম্যাচেই CMRR ধসে পড়ে!',
          '3-Op-Amp Instrumentation Amplifier (INA) গঠন: ইনপুট স্টেজে দুটি **Non-inverting buffer** (Op-Amp 1 ও 2) থাকে যাদের মাঝখানে একটিমাত্র **Gain Resistor R_G** যুক্ত; দ্বিতীয় স্টেজে থাকে একটি ইউনিটি-গেইন (বা গেইন R_3/R_2) Difference Amplifier।',
          'INA Gain সমীকরণ (খুবই গুরুত্বপূর্ণ!): প্রথম স্টেজের আউটপুট পার্থক্য V_o2 − V_o1 = (1 + [[2 R_1|R_G]]) (V_2 − V_1)। তাই মোট ডিফারেনশিয়াল গেইন: **A_d = (1 + [[2 R_1|R_G]]) × [[R_3|R_2]]**!',
          'INA-এর ৩টি অদ্বিতীয় সুবিধা: (১) উভয় ইনপুটে **অসীম ও প্রতিসম Z_in**, (২) কেবল **একটিমাত্র রোধ R_G** বদলেই গেইন পরিবর্তন করা যায় (CMRR নষ্ট না করেই!), (৩) **অতি উচ্চ CMRR (> 100–120 dB)** — বায়োমেডিকেল ও ইন্ডাস্ট্রিয়াল সেন্সরের জন্য আদর্শ!'
        ]
      },
      {
        heading: 'Practical Integrator & Differentiator Circuits — Stability & Frequency Response',
        body: 'ফিডব্যাক বা ইনপুট পথে ক্যাপাসিটর C বসিয়ে Op-Amp দিয়ে ক্যালকুলাসের ইন্টিগ্রেশন ও ডিফারেনশিয়েশন করা যায়; তবে ব্যবহারিক সার্কিটে DC ড্রিফট ও হাই-ফ্রিকোয়েন্সি নয়েজ ঠেকাতে অতিরিক্ত রোধ যোগ করা বাধ্যতামূলক।',
        bullets: [
          'Ideal Integrator (R ইনপুটে, C ফিডব্যাকে): KCL: [[V_in|R]] + C [[dV_o|dt]] = 0 ⇒ **V_o(t) = −[[1|R C]] ∫ V_in(t) dt**। Square wave ইনপুটে এটি **Triangular wave** দেয়! (ফ্রিকোয়েন্সি গেইন |A_v| = [[1|ω R C]], প্রতি decade-এ −20 dB হারে কমে)।',
          'Ideal Integrator-এর সমস্যা: DC-তে (f = 0) ক্যাপাসিটর Open Circuit ⇒ গেইন অসীম (A_OL)! তাই অতি ক্ষুদ্র V_io বা I_ib-কে ইন্টিগ্রেট করে আউটপুট স্যাচুরেট (+V_sat বা −V_sat) করে ফেলে।',
          'Practical (Lossy) Integrator সমাধান: ফিডব্যাক ক্যাপাসিটর C-এর সমান্তরালে একটি বড় রোধ **R_f** (সাধারণত R_f ≥ 10 R) যুক্ত করা হয়। ফলে DC গেইন সীমাবদ্ধ হয় **−[[R_f|R]]**-এ এবং এটি সঠিকভাবে ইন্টিগ্রেট করে যখন **f > f_c = [[1|2π R_f C]]** (ফ্রিকোয়েন্সি কমপক্ষে 10 f_c)!',
          'Ideal Differentiator (C ইনপুটে, R ফিডব্যাকে): KCL: C [[dV_in|dt]] + [[V_o|R]] = 0 ⇒ **V_o(t) = −R C [[dV_in|dt]]**। Triangular wave ইনপুটে এটি **Square wave** দেয়! (ফ্রিকোয়েন্সি গেইন |A_v| = ω R C, +20 dB/decade)।',
          'Ideal Differentiator-এর সমস্যা: উচ্চ ফ্রিকোয়েন্সিতে গেইন ক্রমশ বাড়তে থাকে — ফলে হাই-ফ্রিকোয়েন্সি নয়েজ মারাত্মকভাবে অ্যাম্প্লিফাই হয় এবং সার্কিট অস্থির/অসিলেটর হয়ে যায়!',
          'Practical Differentiator সমাধান: ইনপুট ক্যাপাসিটর C-এর সাথে সিরিজে একটি ছোট রোধ **R_in** যুক্ত করে হাই-ফ্রিকোয়েন্সি গেইন −[[R_f|R_in]]-এ সীমাবদ্ধ করা হয় (এবং প্রয়োজনে R_f-এর সমান্তরালে ক্ষুদ্র C_f)। এটি ভালো ডিফারেনশিয়েট করে **f < [[1|2π R_in C]]** অঞ্চলে।'
        ]
      },
      {
        heading: 'Comparators, Schmitt Trigger (Hysteresis) & 1st-Order Active LPF/HPF Filters',
        body: 'ফিডব্যাক না থাকলে বা **Positive Feedback** থাকলে Op-Amp অ-রৈখিক সুইচিং মোডে (±V_sat) কাজ করে — যেমন Zero-Crossing Detector ও Schmitt Trigger। আর নেগেটিভ ফিডব্যাকে R-C বসিয়ে তৈরি হয় Active Filter।',
        bullets: [
          'Simple Comparator বনাম নয়েজ সমস্যা: ওপেন-লুপ Op-Amp V_+ > V_− হলে +V_sat এবং V_+ < V_− হলে −V_sat দেয়। কিন্তু ইনপুটে সামান্য নয়েজ থাকলে থ্রেশহোল্ডের কাছে আউটপুট বারবার চ্যাটর/ফলস-ট্রিগারিং করে!',
          'Schmitt Trigger (Regenerative Comparator): **Positive Feedback** ব্যবহার করে দুটি আলাদা থ্রেশহোল্ড তৈরি করা হয় — **UTP (Upper Trigger Point, V_UT)** ও **LTP (Lower Trigger Point, V_LT)**। নয়েজ মার্জিনের নাম **Hysteresis Width: V_H = V_UT − V_LT**।',
          'Inverting Schmitt Trigger (V_ref = 0, ফিডব্যাক ভোল্টেজ ডিভাইডার β = [[R_1|R_1 + R_2]]): **V_UT = +β V_sat**, **V_LT = −β V_sat**, এবং **V_H = 2 β V_sat = [[2 R_1|R_1 + R_2]] V_sat**। (নোট: Non-inverting Schmitt Trigger-এ থ্রেশহোল্ড ±[[R_1|R_2]] V_sat!)।',
          'Active Filter-এর সুবিধা (Passive-এর তুলনায়): (১) **কোনো Inductor লাগে না** (IC-তে বানানো সহজ ও হালকা), (২) উচ্চ Z_in ও নিম্ন Z_out (কোনো লোডিং ইফেক্ট নেই!), (৩) **পাসব্যান্ড গেইন (> 1)** পাওয়া যায়।',
          '1st-Order Active Low-Pass Filter (LPF): Non-inverting ইনপুটে R–C লো-পাস নেটওয়ার্ক (R সিরিজে, C গ্রাউন্ডে) এবং ফিডব্যাকে R_1, R_f। পাসব্যান্ড গেইন **A_F = 1 + [[R_f|R_1]]**, কাট-অফ ফ্রিকোয়েন্সি **f_c = [[1|2π R C]]**, এবং রোল-অফ হার **−20 dB/decade (−6 dB/octave)**। (n-th order হলে −20n dB/decade!)।',
          '1st-Order Active High-Pass Filter (HPF): R এবং C-এর অবস্থান অদলবদল করা হয় (C সিরিজে, R গ্রাউন্ডে)। কাট-অফ **f_c = [[1|2π R C]]**, স্টপব্যান্ড স্লোপ +20 dB/decade এবং পাসব্যান্ড গেইন A_F = 1 + [[R_f|R_1]]।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Ideal vs Practical Op-Amp Specifications (LM741 vs Precision JFET/BJT)',
        headers: ['Parameter', 'Ideal Op-Amp', 'LM741 (General Purpose)', 'TL081 (JFET Input)', 'Impact on Circuit'],
        rows: [
          ['Open-Loop Gain (A_OL)', '∞', '2 × 10⁵ (106 dB)', '2 × 10⁵ (106 dB)', 'Higher → better accuracy'],
          ['Input Impedance (Z_in)', '∞', '2 MΩ', '10¹² Ω (1 TΩ)', 'Higher → less loading'],
          ['Output Impedance (Z_out)', '0 Ω', '75 Ω', 'Low (~75 Ω)', 'Lower → drives heavy load'],
          ['Bandwidth / GBW (f_T)', '∞', '1 MHz', '3–4 MHz', 'GBW = |A_cl| × BW'],
          ['CMRR (dB)', '∞', '90 dB', '86–100 dB', 'Rejects common-mode noise'],
          ['Slew Rate (SR)', '∞', '0.5 V/μs', '13 V/μs', 'Sets f_max = SR / (2πV_m)'],
          ['Input Offset Voltage (V_io)', '0 V', '1–5 mV', '3–15 mV', 'Causes DC output error'],
          ['Input Bias Current (I_ib)', '0 A', '80 nA', '30 pA', 'Mitigate via R_1 ∥ R_f'],
          ['PSRR (dB)', '∞', '96 dB', '86 dB', 'Rejects supply ripple'],
          ['Supply Voltage (±V_sat)', '∞', '±15 V (±13 V sat)', '±15 V', 'Clips output above ±V_sat']
        ]
      },
      {
        title: 'Table 4.2: Linear & Non-Linear Op-Amp Configurations Summary',
        headers: ['Configuration', 'Feedback Type', 'Output / Gain Formula', 'Input Impedance', 'Key Exam Feature'],
        rows: [
          ['Inverting Amplifier', 'Negative', 'V_o = −(R_f / R_1) V_in', 'R_1 (Finite)', '180° shift; Virtual Ground'],
          ['Non-Inverting Amplifier', 'Negative', 'V_o = (1 + R_f / R_1) V_in', '≈ ∞', '0° shift; Gain ≥ 1'],
          ['Voltage Follower', 'Negative (100%)', 'V_o = V_in (A_v = 1)', '≈ ∞', 'Best buffer; Z_out ≈ 0'],
          ['Inverting Summer', 'Negative', 'V_o = −R_f Σ(V_i / R_i)', 'R_i per input', 'No interaction via V_− = 0'],
          ['Difference Amplifier', 'Negative', 'V_o = (R_f / R_1)(V_2 − V_1)', 'Low / unequal', 'Sensitive to R mismatch'],
          ['3-Op-Amp INA', 'Negative', 'A_d = (1 + 2R_1/R_G)(R_3/R_2)', '≈ ∞ (Balanced)', 'Single R_G sets gain; high CMRR'],
          ['Practical Integrator', 'Negative (C∥R_f)', 'V_o = −(1/RC) ∫V_in dt', 'R', 'DC gain capped at −R_f / R'],
          ['Practical Differentiator', 'Negative (R_in+C)', 'V_o = −RC dV_in/dt', 'R_in (at HF)', 'HF noise capped at −R_f/R_in'],
          ['Inv. Schmitt Trigger', 'Positive', 'V_UT/LT = ±[R_1/(R_1+R_2)]V_sat', 'R_in (to V_−)', 'Hysteresis kills noise chatter']
        ]
      },
      {
        title: 'Table 4.3: Active Filter Classifications & Passive vs Active Comparison',
        headers: ['Filter / Aspect', 'Passband', 'Cutoff / Center Freq.', 'Roll-Off Slope', 'Key Advantage / Notes'],
        rows: [
          ['1st-Order Active LPF', '0 to f_c', 'f_c = 1 / (2π R C)', '−20 dB/decade', 'Passes DC & low freqs'],
          ['1st-Order Active HPF', 'f_c to ∞', 'f_c = 1 / (2π R C)', '+20 dB/decade', 'Blocks DC offset'],
          ['2nd-Order Sallen-Key LPF', '0 to f_c', 'f_c = 1 / (2π √(R₁R₂C₁C₂))', '−40 dB/decade', 'Butterworth Q = 0.707'],
          ['Band-Pass Filter (BPF)', 'f_L to f_H', 'f_0 = √(f_L f_H), Q = f_0/BW', '±20n dB/decade', 'Selects narrow band'],
          ['Notch / Band-Stop (BSF)', 'Rejects f_0', 'Twin-T notch at 50 Hz', 'Sharp dip at f_0', 'Removes 50 Hz hum (ECG)'],
          ['All-Pass Filter', 'All frequencies', 'Phase varies with f', '0 dB (Flat mag)', 'Phase shifter / delay eq.'],
          ['Butterworth Response', 'Maximally flat', '−3 dB at f_c', 'Moderate roll-off', 'Flattest magnitude'],
          ['Chebyshev Response', 'Passband ripple', 'Sharper transition', 'Steep roll-off', 'Trades ripple for sharpness'],
          ['Active vs Passive Filter', 'Active adds gain', 'No bulky inductors', 'High Z_in, low Z_out', 'Active needs DC power supply']
        ]
      }
    ],
    formulas: [
      'CMRR & Differential Output: V_o = A_d V_d + A_cm V_cm  |  CMRR (dB) = 20 log₁₀([[|A_d||A_cm|]])',
      'Slew Rate & Full-Power Bandwidth: SR = ([[dV_o|dt]])_max  |  f_max = [[SR|2π V_m]]',
      'Gain-Bandwidth Product (GBW): GBW = f_T = Noise Gain × BW = (1 + [[R_f|R_1]]) × BW',
      'Inverting & Non-Inverting Amplifiers: A_v(inv) = −[[R_f|R_1]]  |  A_v(non-inv) = 1 + [[R_f|R_1]]',
      'Finite Open-Loop Gain Effect: A_cl = [[A_OL|1 + β A_OL]]  |  Z_out(cl) = [[Z_out(ol)|1 + β A_OL]]',
      'Inverting Weighted Summer: V_o = −R_f ([[V_1|R_1]] + [[V_2|R_2]] + [[V_3|R_3]])',
      '3-Op-Amp Instrumentation Amplifier (INA): A_d = (1 + [[2 R_1|R_G]]) × [[R_3|R_2]]',
      'Practical Integrator & Differentiator: V_o = −[[1|R C]] ∫ V_in dt  (f > [[1|2π R_f C]])  |  V_o = −R C [[dV_in|dt]]  (f < [[1|2π R_in C]])',
      'Inverting Schmitt Trigger (V_ref = 0): V_UT = +[[R_1|R_1 + R_2]] V_sat,  V_LT = −[[R_1|R_1 + R_2]] V_sat,  V_H = [[2 R_1|R_1 + R_2]] V_sat',
      '1st-Order Active LPF / HPF: f_c = [[1|2π R C]],  Passband Gain A_F = 1 + [[R_f|R_1]],  Roll-off = ±20 dB/decade'
    ],
    workedExamples: [
      {
        title: 'Example 4.1: Inverting, Non-Inverting & Weighted Summing Amplifier (BCS Tech EEE / BPDB AE)',
        problem: '(a) An inverting Op-Amp has R_1 = 10 kΩ and R_f = 100 kΩ with V_in = 0.5 V (DC). Find V_o and input resistance Z_in. (b) A 3-input inverting summing amplifier has R_f = 100 kΩ, R_1 = 20 kΩ, R_2 = 50 kΩ, R_3 = 100 kΩ, with inputs V_1 = +1 V, V_2 = −2 V, and V_3 = +3 V. Calculate V_o.',
        diagram: 'fig-el-opamp-configs',
        steps: `Given Data:
(a) R_1 = 10 kΩ,  R_f = 100 kΩ,  V_in = 0.5 V
(b) R_f = 100 kΩ,  R_1 = 20 kΩ,  R_2 = 50 kΩ,  R_3 = 100 kΩ
V_1 = +1 V,  V_2 = −2 V,  V_3 = +3 V

Formula:
(a) Inverting: V_o = −[[R_f|R_1]] V_in,  Z_in = R_1
(b) Summer: V_o = −R_f ([[V_1|R_1]] + [[V_2|R_2]] + [[V_3|R_3]])

Step 1 (Part a — Inverting Amplifier):
A_v = −[[100 kΩ|10 kΩ]] = ==−10==
V_o = −10 × 0.5 = ==−5.0 V==
Z_in = R_1 = ==10 kΩ== (Virtual Ground V_− = 0 V হওয়ার কারণে!)

Step 2 (Part b — Weighted Summing Amplifier):
[[V_1|R_1]] = [[+1|20 k]] = +0.05 mA
[[V_2|R_2]] = [[−2|50 k]] = −0.04 mA
[[V_3|R_3]] = [[+3|100 k]] = +0.03 mA
মোট কারেন্ট: I_f = 0.05 − 0.04 + 0.03 = +0.04 mA
V_o = −(100 kΩ × 0.04 mA) = ==−4.0 V==

Answer:
(a) V_o = ==−5.0 V==, Z_in = ==10 kΩ==  (b) V_o = ==−4.0 V==`,
        shortcut: 'Non-inverting বানাতে চাইলে একই R_1 = 10 kΩ, R_f = 100 kΩ-এ গেইন হবে 1 + 10 = +11 (V_o = +5.5 V) এবং Z_in ≈ ∞!'
      },
      {
        title: 'Example 4.2: CMRR (dB) Error Calculation & 3-Op-Amp Instrumentation Amplifier (BUET / PGCB AE)',
        problem: '(a) An Op-Amp has differential gain A_d = 1000 and CMRR = 80 dB. If the two inputs are V_1 = 10.005 V and V_2 = 9.995 V (10 mV differential signal riding on a 10 V common-mode noise), find the exact output voltage V_o. (b) A 3-Op-Amp INA has R_1 = 25 kΩ, R_2 = 10 kΩ, R_3 = 20 kΩ, and R_G = 1 kΩ. Find the overall gain A_d and output for V_2 − V_1 = 5 mV.',
        steps: `Given Data:
(a) A_d = 1000,  CMRR = 80 dB,  V_1 = 10.005 V,  V_2 = 9.995 V
(b) R_1 = 25 kΩ,  R_2 = 10 kΩ,  R_3 = 20 kΩ,  R_G = 1 kΩ,  V_d = 5 mV

Formula:
(a) CMRR = 10^(CMRR_dB / 20) = [[A_d|A_cm]],   V_o = A_d V_d + A_cm V_cm
(b) A_d(INA) = (1 + [[2 R_1|R_G]]) × [[R_3|R_2]]

Step 1 (Part a — A_cm, V_d ও V_cm নির্ণয়):
CMRR = 10^(80 / 20) = 10⁴ = 10,000
A_cm = [[A_d|CMRR]] = [[1000|10000]] = 0.1
V_d = V_1 − V_2 = 10.005 − 9.995 = 0.010 V (10 mV)
V_cm = [[10.005 + 9.995|2]] = 10.0 V

Step 2 (মোট আউটপুট ভোল্টেজ V_o):
Desired signal: A_d V_d = 1000 × 0.010 = 10.0 V
Common-mode error: A_cm V_cm = 0.1 × 10.0 = 1.0 V
V_o = 10.0 + 1.0 = ==11.0 V== (10% error — তাই উচ্চ CMRR জরুরি!)

Step 3 (Part b — 3-Op-Amp INA Gain ও Output):
First stage gain = 1 + [[2 × 25 k|1 k]] = 1 + 50 = 51
Second stage gain = [[20 k|10 k]] = 2
Total A_d = 51 × 2 = ==102==
V_o = 102 × 5 mV = ==510 mV (0.51 V)==

Answer:
(a) A_cm = ==0.1==, V_o = ==11.0 V== (1.0 V error)
(b) INA Gain = ==102==, V_o = ==0.51 V==`,
        shortcut: 'দ্রুত ডেসিবেল কনভার্সন: প্রতি +20 dB মানে CMRR 10 গুণ বাড়ে! (40 dB = 100, 60 dB = 1000, 80 dB = 10⁴, 100 dB = 10⁵)।'
      },
      {
        title: 'Example 4.3: Slew Rate Maximum Frequency & GBW Closed-Loop Bandwidth (BTCL AE / BCS Written)',
        problem: '(a) An LM741 Op-Amp has Slew Rate SR = 0.5 V/μs and Gain-Bandwidth Product GBW = 1 MHz. If it is configured as an inverting amplifier with gain −20, calculate: (i) small-signal closed-loop bandwidth BW, and (ii) maximum undistorted output frequency f_max for a 5 V peak sine wave. (b) What happens if the input frequency exceeds f_max?',
        steps: `Given Data:
SR = 0.5 V/μs = 0.5 × 10⁶ V/s
GBW = f_T = 1 MHz = 10⁶ Hz
Inverting gain = −[[R_f|R_1]] = −20 ⇒ Noise Gain (1 + [[R_f|R_1]]) = 21
Peak output amplitude, V_m = 5 V

Formula:
BW = [[GBW|Noise Gain]] = [[GBW|1 + R_f / R_1]]
f_max = [[SR|2π V_m]]

Step 1 (Part a-i — Small-Signal Closed-Loop Bandwidth):
Noise Gain = 1 + 20 = 21 (লক্ষ্য করো, শুধু 20 নয়!)
BW = [[1 MHz|21]] = ==47.62 kHz==

Step 2 (Part a-ii — Full-Power Slew-Rate Limited f_max):
f_max = [[0.5 × 10⁶|2π × 5]] = [[0.5 × 10⁶|31.416]] = 15,915 Hz ≈ ==15.92 kHz==

Step 3 (Part b — f > f_max হলে প্রভাব):
যদিও ছোট সিগন্যালের জন্য ব্যান্ডউইথ 47.62 kHz, কিন্তু 5 V পিকের সাইন ওয়েভের জন্য ==15.92 kHz== অতিক্রম করলেই আউটপুট **Slew-rate limited** হয়ে **Triangular wave**-এ বিকৃত হয়ে যাবে!

Answer:
(i) Small-signal BW = ==47.62 kHz==  (ii) Full-power f_max = ==15.92 kHz==`,
        shortcut: 'দ্রুত মনে রাখো: 1 V পিকে 741-এর (0.5 V/μs) f_max ≈ 80 kHz; তাই 5 V পিকে 80 / 5 = 16 kHz (একদম সঠিক 15.92 kHz)!'
      },
      {
        title: 'Example 4.4: Practical Integrator Output & Cutoff Frequency (Bangladesh Bank AE)',
        problem: 'In a practical Op-Amp integrator, R = 10 kΩ, C = 0.01 μF, and parallel stabilization resistor R_f = 100 kΩ. (a) Calculate the DC gain and the minimum operating frequency f_c above which integration occurs properly. (b) If a ±2 V, 2 kHz square wave (half-period T/2 = 0.25 ms) is applied to the input, calculate the peak-to-peak amplitude of the triangular output wave.',
        steps: `Given Data:
R = 10 kΩ = 10⁴ Ω,  C = 0.01 μF = 10⁻⁸ F
R_f = 100 kΩ = 10⁵ Ω
Input square wave: ±2 V, f = 2 kHz ⇒ T = 0.5 ms, T/2 = 0.25 ms

Formula:
DC Gain = −[[R_f|R]],   f_c = [[1|2π R_f C]]
Integrator output change: ΔV_o = −[[1|R C]] V_in × Δt

Step 1 (Part a — DC Gain ও Lower Cutoff Frequency f_c):
DC Gain = −[[100 kΩ|10 kΩ]] = ==−10== (সীমাবদ্ধ — আর স্যাচুরেট করবে না!)
f_c = [[1|2π × 10⁵ × 10⁻⁸]] = [[1|2π × 10⁻³]] = [[1000|6.2832]] = ==159.15 Hz==
(ইনপুট 2 kHz ≫ 159.15 Hz, তাই চমৎকার ইন্টিগ্রেশন হবে!)

Step 2 (Part b — Triangular Output Peak-to-Peak):
R C = 10⁴ × 10⁻⁸ = 10⁻⁴ s = 0.1 ms
একটি অর্ধচক্রে (Δt = 0.25 ms) ইনপুট V_in = +2 V ধ্রুব থাকলে:
|ΔV_o| = [[1|0.1 ms]] × 2 V × 0.25 ms = 10 × 0.5 = ==5.0 V== (Peak-to-Peak!)
(অর্থাৎ আউটপুট ত্রিভুজাকার তরঙ্গ ==−2.5 V থেকে +2.5 V== পর্যন্ত সুইং করবে!)

Answer:
(a) DC Gain = ==−10==, f_c = ==159.15 Hz==  (b) Output triangular V_pp = ==5.0 V== (±2.5 V)`,
        shortcut: 'দ্রুত শর্টকাট: Square wave (±V_m, freq f) → Integrator → Triangular V_pp = V_m / (2 f R C)। যাচাই: 2 / (2 × 2000 × 10⁻⁴) = 5.0 V!'
      },
      {
        title: 'Example 4.5: Inverting Schmitt Trigger (UTP, LTP, Hysteresis) & 1st-Order Active LPF (BCS Written)',
        problem: '(a) An inverting Schmitt Trigger (V_ref = 0) has R_1 = 10 kΩ (connected from V_+ to GND), R_2 = 90 kΩ (connected from V_out to V_+), and saturation output voltages ±V_sat = ±12 V. Calculate V_UT, V_LT, and hysteresis width V_H. (b) Design a 1st-order Active Low-Pass Filter with cutoff frequency f_c = 1 kHz (using C = 0.01 μF) and passband gain A_F = 3 (using R_1 = 10 kΩ).',
        steps: `Given Data:
(a) R_1 = 10 kΩ (V_+ to GND),  R_2 = 90 kΩ (V_out to V_+)
±V_sat = ±12 V
(b) f_c = 1 kHz = 1000 Hz,  C = 0.01 μF = 10⁻⁸ F,  A_F = 3,  R_1 = 10 kΩ

Formula:
(a) β = [[R_1|R_1 + R_2]],  V_UT = +β V_sat,  V_LT = −β V_sat,  V_H = V_UT − V_LT
(b) f_c = [[1|2π R C]],  A_F = 1 + [[R_f|R_1]]

Step 1 (Part a — Inverting Schmitt Trigger থ্রেশহোল্ডসমূহ):
Feedback fraction: β = [[10 k|10 k + 90 k]] = [[10|100]] = 0.1
Upper Trigger Point: V_UT = +0.1 × 12 = ==+1.2 V==
Lower Trigger Point: V_LT = −0.1 × 12 = ==−1.2 V==
Hysteresis Width: V_H = 1.2 − (−1.2) = ==2.4 V==
(ইনপুটে ±1.2 V-এর ছোট নয়েজ থাকলে আউটপুট অবাঞ্ছিতভাবে পরিবর্তন হবে না!)

Step 2 (Part b — 1st-Order Active LPF ডিজাইন):
রোল-অফ রেট = −20 dB/decade।
R = [[1|2π f_c C]] = [[1|2π × 1000 × 10⁻⁸]] = [[1|6.2832 × 10⁻⁵]] = ==15.92 kΩ== (ব্যবহারিক: 15 kΩ বা 16 kΩ)
পাসব্যান্ড গেইন A_F = 1 + [[R_f|R_1]] = 3 ⇒ [[R_f|10 k]] = 2 ⇒ R_f = ==20 kΩ==

Answer:
(a) V_UT = ==+1.2 V==, V_LT = ==−1.2 V==, V_H = ==2.4 V==
(b) Filter R = ==15.92 kΩ==, C = ==0.01 μF==, R_1 = ==10 kΩ==, R_f = ==20 kΩ==`,
        shortcut: 'Schmitt Trigger-এ সবসময় V_H = 2 × V_UT (V_ref = 0 ও প্রতিসম ±V_sat হলে)। Non-inverting Schmitt Trigger হলে R_1 ও R_2-এর অনুপাত হয় ±(R_1/R_2) V_sat!'
      }
    ],
    setterTraps: [
      'Virtual Short অপব্যবহার ফাঁদ: V_+ = V_− (Virtual Short) **কেবলমাত্র Negative Feedback** ও অ-স্যাচুরেটেড লিনিয়ার অঞ্চলেই সত্য! Comparator বা Positive-feedback Schmitt Trigger-এ কখনোই V_+ = V_− বসাবে না!',
      'Inverting Op-Amp GBW (Noise Gain) ফাঁদ: −10 গেইনের Inverting অ্যাম্প্লিফায়ারের ব্যান্ডউইথ বের করতে GBW-কে 10 দিয়ে নয়, **Noise Gain = 1 + 10 = 11** দিয়ে ভাগ করতে হয়!',
      'Slew Rate বনাম GBW ফাঁদ: ছোট সিগন্যালে ব্যান্ডউইথ নির্ধারণ করে GBW, কিন্তু বড় ভোল্টেজ সিগন্যালে (Full-power) বিকৃতি শুরু হয় **f_max = SR / (2π V_m)** বিন্দুতে — যার পরে সাইন ওয়েভ ত্রিভুজাকার হয়ে যায়!',
      'Inverting বনাম Non-Inverting Schmitt Trigger ফাঁদ: Inverting-এ থ্রেশহোল্ড ±[R_1/(R_1+R_2)] V_sat (ভোল্টেজ ডিভাইডার), কিন্তু Non-inverting-এ থ্রেশহোল্ড ±(R_1/R_2) V_sat (R_1 ইনপুট পাশে, R_2 ফিডব্যাক পাশে)!',
      'Bias Current ক্ষতিপূরণ ফাঁদ: ইনপুট বায়াস কারেন্টজনিত DC অফসেট কমাতে Non-inverting টার্মিনাল থেকে গ্রাউন্ডে **R_comp = R_1 ∥ R_f** বসাতে হয় (R_1 + R_f নয়!)।',
      'Ideal Integrator DC ফাঁদ: ক্যাপাসিটর C-এর সমান্তরালে বড় রোধ R_f না দিলে DC-তে (f = 0) গেইন অসীম হয়ে ক্ষুদ্র V_io-এর কারণে আউটপুট সাথে সাথে ±V_sat-এ আটকে যায়!'
    ],
    uncommonFramework: 'যেকোনো Op-Amp সার্কিট দেখলেই প্রথম ৩ সেকেন্ডে ফিডব্যাক চেক করো: (১) **Negative Feedback (আউটপুট V_− এ যুক্ত)** ⇒ Virtual Short (V_+ = V_−) ও I_+ = I_− = 0 বসিয়ে KCL করো (যদি C থাকে তবে ল্যাপ্লাস Z_C = 1/sC ব্যবহার করো — Integrator/Filter সেকেন্ডেই সমাধান হয়!)। (২) **Positive Feedback বা Open-Loop (আউটপুট V_+ এ যুক্ত)** ⇒ আউটপুট কেবল +V_sat বা −V_sat; সুপারপজিশনে V_+ বের করে V_−-এর সাথে তুলনা করো (এভাবেই Schmitt Trigger-এর UTP/LTP বের হয়)। (৩) শেষে সর্বদা **|V_o| ≤ |V_sat|** চেক করো!',
    mcqs: [
      {
        q: 'The "Virtual Short" principle (V_+ = V_−) in an Op-Amp circuit is valid ONLY when:',
        options: ['The Op-Amp is open-loop', 'Positive feedback is applied', 'Output is at +V_sat', 'Negative feedback is applied and output is unsaturated'],
        ans: 3,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nVirtual Short কেবল ==Negative Feedback== এবং লিনিয়ার (non-saturated) অঞ্চলে প্রযোজ্য।'
      },
      {
        q: 'What is the input impedance of an ideal Inverting Op-Amp amplifier with input resistor R_1 and feedback resistor R_f?',
        options: ['Infinity', 'R_1', 'R_f', 'R_1 + R_f'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\nVirtual Ground (V_− = 0 V) হওয়ার কারণে ইনপুট থেকে দেখা রোধ সরাসরি ==R_1==।'
      },
      {
        q: 'A Non-Inverting Op-Amp has R_1 = 2 kΩ and R_f = 18 kΩ. Its closed-loop voltage gain is:',
        options: ['−9', '+9', '+10', '+11'],
        ans: 2,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula:\nA_v = 1 + [[R_f|R_1]] = 1 + [[18|2]] = 1 + 9 = ==+10==।'
      },
      {
        q: 'Which Op-Amp configuration has unity gain (+1), extremely high input impedance, and nearly zero output impedance?',
        options: ['Voltage follower (Buffer)', 'Inverting amplifier', 'Ideal integrator', 'Schmitt trigger'],
        ans: 0,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Concept:\n**Voltage Follower** (R_f = 0, R_1 = ∞) সেরা ইমপিড্যান্স ম্যাচিং বাফার হিসেবে ব্যবহৃত হয়।'
      },
      {
        q: 'To minimize the output DC offset error caused by input bias current I_ib in an inverting Op-Amp (R_1, R_f), the compensation resistor R_comp connected from V_+ to ground should equal:',
        options: ['R_1 + R_f', '√(R_1 R_f)', 'R_f − R_1', 'R_1 ∥ R_f'],
        ans: 3,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Rule:\nউভয় ইনপুট নোডে সমান DC রোধ রাখতে ==R_comp = R_1 ∥ R_f== ব্যবহার করতে হয়।'
      },
      {
        q: 'An Op-Amp has differential gain A_d = 5000 and common-mode gain A_cm = 0.05. What is its CMRR in dB?',
        options: ['60 dB', '100 dB', '80 dB', '120 dB'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula:\nCMRR = [[5000|0.05]] = 10⁵\nCMRR (dB) = 20 log₁₀(10⁵) = ==100 dB==।'
      },
      {
        q: 'What is the maximum undistorted output frequency of an Op-Amp with Slew Rate SR = 2π V/μs producing a 5 V peak sine wave?',
        options: ['100 kHz', '500 kHz', '200 kHz', '1 MHz'],
        ans: 2,
        examTag: 'BUET EEE / PGCB AE',
        tag: 'BUET EEE / PGCB AE',
        exp: 'Formula:\nf_max = [[SR|2π V_m]] = [[2π × 10⁶|2π × 5]] = [[10⁶|5]] = ==200 kHz==।'
      },
      {
        q: 'If a sine wave input exceeds the Slew Rate limit of an Op-Amp, the output waveform tends to become a:',
        options: ['Triangular wave', 'Pure sine wave of double frequency', 'DC level', 'Impulse train'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Concept:\nSlew rate সীমাবদ্ধ হলে আউটপুটের ঢাল ধ্রুব (+SR / −SR) হয়ে যায়, ফলে সাইন ওয়েভ ==Triangular wave==-এ রূপান্তরিত হয়।'
      },
      {
        q: 'An Op-Amp with GBW = 1 MHz is configured as an inverting amplifier with closed-loop gain −9. Its small-signal −3 dB bandwidth is:',
        options: ['111.1 kHz', '900 kHz', '90 kHz', '100 kHz'],
        ans: 3,
        examTag: 'BUET EEE / BTCL AE',
        tag: 'BUET EEE / BTCL AE',
        exp: 'Formula:\nNoise Gain = 1 + |A_v| = 1 + 9 = 10\nBW = [[GBW|Noise Gain]] = [[1 MHz|10]] = ==100 kHz==!'
      },
      {
        q: 'The differential voltage gain A_d of a classic 3-Op-Amp Instrumentation Amplifier is given by:',
        options: ['(R_f / R_1)', '(1 + 2R_1 / R_G) × (R_3 / R_2)', '(1 + R_G / R_1)', '(R_1 / R_G) × (R_2 / R_3)'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula:\n3-Op-Amp INA: ==A_d = (1 + [[2 R_1|R_G]]) × [[R_3|R_2]]== — একটিমাত্র R_G বদলেই গেইন নিয়ন্ত্রণ করা যায়!'
      },
      {
        q: 'Which waveform is obtained at the output of an ideal Op-Amp integrator when fed with a symmetrical square wave?',
        options: ['Triangular wave', 'Sine wave', 'Sawtooth wave', 'Impulse spikes'],
        ans: 0,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Concept:\nধ্রুব মানের ইন্টিগ্রেশন রৈখিক র‍্যাম্প (slope) তৈরি করে ⇒ Square wave → ==Triangular wave==।'
      },
      {
        q: 'In a practical Op-Amp integrator, why is a large resistor R_f connected in parallel with the feedback capacitor C?',
        options: ['To increase gain to infinity', 'To convert it into a differentiator', 'To limit DC gain and prevent output saturation from offset voltage', 'To eliminate slew rate'],
        ans: 2,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Concept:\nDC-তে (f = 0) ক্যাপাসিটর open থাকে; তাই সমান্তরালে R_f বসিয়ে DC গেইন **−R_f/R**-এ সীমাবদ্ধ করা হয়।'
      },
      {
        q: 'What is the main drawback of an ideal Op-Amp differentiator circuit?',
        options: ['Zero gain at all frequencies', 'Cannot accept triangular waves', 'Blocks AC signals', 'Amplifies high-frequency noise and causes instability'],
        ans: 3,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Concept:\nডিফারেনশিয়েটরের গেইন |A_v| = ω R C ফ্রিকোয়েন্সির সাথে বাড়তে থাকে, ফলে উচ্চ-ফ্রিকোয়েন্সি নয়েজ বিপুলভাবে বেড়ে যায়।'
      },
      {
        q: 'A Schmitt Trigger employs which type of feedback to achieve hysteresis?',
        options: ['Negative voltage feedback', 'Positive (regenerative) feedback', 'No feedback', 'Current-series negative feedback'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\n**Positive Feedback** প্রয়োগে দুটি ভিন্ন ট্রিগার বিন্দু (UTP ও LTP) তৈরি হয় যা নয়েজ প্রতিরোধী Hysteresis দেয়।'
      },
      {
        q: 'An inverting Schmitt Trigger (V_ref = 0) has R_1 = 5 kΩ (V_+ to GND), R_2 = 45 kΩ (V_out to V_+), and ±V_sat = ±10 V. What is its hysteresis width V_H?',
        options: ['1 V', '5 V', '2 V', '10 V'],
        ans: 2,
        examTag: 'BUET EEE / BPDB AE',
        tag: 'BUET EEE / BPDB AE',
        exp: 'Formula:\nβ = [[5|5 + 45]] = 0.1 ⇒ V_UT = +1 V, V_LT = −1 V\nV_H = V_UT − V_LT = 1 − (−1) = ==2 V==।'
      },
      {
        q: 'The roll-off rate of a 1st-order Active Low-Pass Filter in the stopband is:',
        options: ['−20 dB/decade', '−6 dB/decade', '−40 dB/decade', '−60 dB/decade'],
        ans: 0,
        examTag: 'Bangladesh Bank AE',
        tag: 'Bangladesh Bank AE',
        exp: 'Concept:\nn-th order ফিল্টারের রোল-অফ = −20n dB/decade ⇒ 1st-order = ==−20 dB/decade== (−6 dB/octave)।'
      },
      {
        q: 'What is the cutoff frequency f_c of a 1st-order Active Low-Pass Filter using R = 15.92 kΩ and C = 0.01 μF?',
        options: ['100 Hz', '1 kHz', '500 Hz', '10 kHz'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Formula:\nf_c = [[1|2π R C]] = [[1|2π × 15.92 × 10³ × 10⁻⁸]] ≈ ==1 kHz==।'
      },
      {
        q: 'Which filter is best suited to remove 50 Hz power-line hum from an ECG biomedical signal?',
        options: ['Low-Pass Filter', 'High-Pass Filter', 'Notch (Band-Stop) Filter', 'All-Pass Filter'],
        ans: 2,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Concept:\n**50 Hz Notch (Band-Stop) Filter** কেবল 50 Hz ফ্রিকোয়েন্সিকে বাতিল করে বাকি সব ফ্রিকোয়েন্সি পাস করতে দেয়।'
      },
      {
        q: 'The open-loop voltage gain of a typical LM741 Op-Amp is approximately:',
        options: ['200,000 (106 dB)', '1000 (60 dB)', '100 (40 dB)', '10 (20 dB)'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Fact:\nসাধারণ LM741-এর A_OL ≈ ==2 × 10⁵ (106 dB)==।'
      },
      {
        q: 'In an active filter compared to a passive RLC filter, the primary practical advantage for IC fabrication is:',
        options: ['It needs no DC power supply', 'It has zero noise', 'It handles megawatt power', 'It eliminates bulky inductors and provides gain & isolation'],
        ans: 3,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Concept:\nActive filter-এ কোনো **Inductor** লাগে না, উপরন্তু পাসব্যান্ড গেইন ও উচ্চ ইনপুট / নিম্ন আউটপুট ইম্পিড্যান্স পাওয়া যায়।'
      }
    ],
    written: [
      {
        q: 'Using the Virtual Short principle, derive the closed-loop voltage gain, input impedance, and output impedance expressions for both Inverting and Non-Inverting Op-Amp amplifiers. Also derive the exact gain formula A_cl = A_OL / (1 + β A_OL) when the open-loop gain A_OL is finite, and find the percentage gain error for a Non-Inverting amplifier designed for ideal gain 100 using an Op-Amp with A_OL = 10,000.',
        marks: '10 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: '1. Inverting: Virtual Ground (V_− = 0), KCL for A_v = −R_f/R_1, Z_in = R_1 | 2. Non-inverting: V_− = V_in, divider for A_v = 1 + R_f/R_1 | 3. Finite A_OL derivation | 4. Plug β = 0.01, A_OL = 10,000.',
        diagram: 'fig-el-opamp-configs',
        modelAnswer: `Part A — Inverting Amplifier (Virtual Ground: V_− = V_+ = 0 V):
KCL at V_− node (I_− = 0):
[[V_in − 0|R_1]] + [[V_o − 0|R_f]] = 0 ⇒ ==A_v = [[V_o|V_in]] = −[[R_f|R_1]]==
Input impedance: ==Z_in = [[V_in|I_in]] = R_1==; Output impedance: Z_out(cl) = [[Z_out(ol)|1 + β A_OL]] ≈ 0।

Part B — Non-Inverting Amplifier (Virtual Short: V_− = V_+ = V_in):
ভোল্টেজ ডিভাইডার: V_− = V_o [[R_1|R_1 + R_f]] = V_in
⇒ ==A_v = [[V_o|V_in]] = 1 + [[R_f|R_1]]==
Input impedance: Z_in ≈ Z_in(ol)(1 + β A_OL) → ==∞==; Output impedance: ≈ 0।

Part C — Finite Open-Loop Gain Derivation (Non-Inverting):
V_o = A_OL (V_in − β V_o)   যেখানে β = [[R_1|R_1 + R_f]]
⇒ V_o (1 + β A_OL) = A_OL V_in ⇒ ==A_cl = [[A_OL|1 + β A_OL]]==

Numerical (Ideal gain = 100 ⇒ β = 0.01, A_OL = 10,000):
Actual A_cl = [[10000|1 + (0.01 × 10000)]] = [[10000|101]] = ==99.01==
Percentage Gain Error = [[100 − 99.01|100]] × 100% = ==0.99%==`
      },
      {
        q: 'Derive the exact differential voltage gain A_d = (1 + 2 R_1 / R_G) × (R_3 / R_2) of a 3-Op-Amp Instrumentation Amplifier (INA) and list its three advantages over a single-Op-Amp difference amplifier. Given R_1 = 20 kΩ, R_2 = 10 kΩ, R_3 = 50 kΩ, and sensor signal V_d = 4 mV riding on a 2 V common-mode noise, choose R_G to achieve A_d = 105 and find V_o (ideal CMRR).',
        marks: '10 Marks • BUET EEE / BTCL AE',
        framework: '1. Analyze first stage with V_−1 = V_1, V_−2 = V_2 across R_G | 2. Find current I = (V_2 − V_1)/R_G | 3. Express V_o2 − V_o1 | 4. Multiply by second stage gain R_3/R_2 | 5. Solve for R_G.',
        modelAnswer: `Part A — 3-Op-Amp INA Derivation:
প্রথম স্টেজে Virtual Short থাকায় Op-Amp 1-এর V_− = V_1 এবং Op-Amp 2-এর V_− = V_2।
R_G-এর মধ্য দিয়ে প্রবাহিত কারেন্ট (কারণ Op-Amp ইনপুট কারেন্ট শূন্য):
I = [[V_2 − V_1|R_G]]
একই কারেন্ট দুটি R_1 রোধের মধ্য দিয়েও যায়, তাই:
V_o2 − V_o1 = I (R_1 + R_G + R_1) = (1 + [[2 R_1|R_G]]) (V_2 − V_1)
দ্বিতীয় স্টেজ একটি Difference Amplifier যার গেইন = [[R_3|R_2]], অতএব:
V_o = [[R_3|R_2]] (V_o2 − V_o1) = ==(1 + [[2 R_1|R_G]]) [[R_3|R_2]] (V_2 − V_1)==
⇒ ==A_d = (1 + [[2 R_1|R_G]]) [[R_3|R_2]]==

Advantages over 1-Op-Amp Subtractor:
1. অসীম ও প্রতিসম ইনপুট ইম্পিড্যান্স (উভয় সেন্সর লাইনে শূন্য লোডিং)।
2. একটিমাত্র রোধ **R_G** পরিবর্তন করেই গেইন নির্ধারণ করা যায় (অন্য কোনো রোধ ম্যাচিং নষ্ট না করে)।
3. অতি উচ্চ CMRR (> 100–120 dB) — 50 Hz নয়েজ সহজেই বাতিল হয়।

Part B — Numerical Design:
105 = (1 + [[2 × 20 k|R_G]]) × [[50 k|10 k]] = (1 + [[40 k|R_G]]) × 5
⇒ 1 + [[40 k|R_G]] = 21 ⇒ [[40 k|R_G]] = 20 ⇒ ==R_G = 2.0 kΩ==
Output voltage (ideal CMRR rejects 2 V noise):
V_o = 105 × 4 mV = ==420 mV (0.42 V)==`
      },
      {
        q: 'Analyze an Inverting Schmitt Trigger circuit (R_1 between V_+ and ground, R_2 between V_out and V_+, input V_in applied to V_−). Derive the expressions for Upper Trigger Point (V_UT), Lower Trigger Point (V_LT), and Hysteresis Width (V_H). Compute these values if R_1 = 2 kΩ, R_2 = 18 kΩ, and ±V_sat = ±15 V. Explain why a Schmitt Trigger provides better noise immunity than a simple open-loop comparator.',
        marks: '8 Marks • BPDB AE / Bangladesh Bank AE',
        framework: '1. Write V_+ voltage divider when V_o = +V_sat and −V_sat | 2. Switching occurs when V_in crosses V_+ | 3. Subtract V_UT − V_LT for V_H | 4. Plug numbers and explain noise immunity.',
        modelAnswer: `Part A — Inverting Schmitt Trigger Derivation:
V_+ নোডে ভোল্টেজ ডিভাইডার:
V_+ = [[R_1|R_1 + R_2]] V_o = β V_o   (যেখানে β = [[R_1|R_1 + R_2]])
1. যখন V_o = +V_sat, তখন V_+ = +β V_sat। V_in বৃদ্ধি পেয়ে এই মান অতিক্রম করলে আউটপুট ঝাঁপিয়ে −V_sat-এ নেমে যায়:
   ==V_UT = +[[R_1|R_1 + R_2]] V_sat==
2. যখন V_o = −V_sat, তখন V_+ = −β V_sat। V_in হ্রাস পেয়ে এর নিচে নামলে আউটপুট ঝাঁপিয়ে +V_sat-এ উঠে যায়:
   ==V_LT = −[[R_1|R_1 + R_2]] V_sat==
3. Hysteresis Width:
   ==V_H = V_UT − V_LT = [[2 R_1|R_1 + R_2]] V_sat==

Part B — Numerical Calculation:
β = [[2 k|2 k + 18 k]] = 0.1
V_UT = +0.1 × 15 = ==+1.5 V==
V_LT = −0.1 × 15 = ==−1.5 V==
V_H = 1.5 − (−1.5) = ==3.0 V==

Part C — Noise Immunity:
সাধারণ Comparator-এ একটিমাত্র থ্রেশহোল্ড (0 V) থাকায় নয়েজ থাকলেই আউটপুট বারবার চ্যাটর/ট্রিগার করে। Schmitt Trigger-এ V_H (3.0 V) ডেড-ব্যান্ড থাকায় V_H-এর চেয়ে ছোট যেকোনো নয়েজ আউটপুট পরিবর্তন করতে পারে না!`
      },
      {
        q: 'Define Slew Rate (SR) and Gain-Bandwidth Product (GBW). Explain why a Practical Integrator requires a parallel resistor R_f across the capacitor. Design a 1st-Order Active Low-Pass Filter with cutoff frequency f_c = 2 kHz and passband gain A_F = 2 (use C = 0.01 μF and R_1 = 10 kΩ).',
        marks: '8 Marks • BCS Technical EEE 200 Written',
        framework: '1. Define SR (V/μs) with f_max = SR/(2πV_m) and GBW = Noise Gain × BW | 2. Explain f = 0 infinite gain problem cured by R_f | 3. Compute R = 1/(2πf_c C) and R_f = (A_F − 1)R_1.',
        modelAnswer: `Part A — Slew Rate & GBW:
1. Slew Rate (SR): আউটপুট ভোল্টেজের সর্বোচ্চ পরিবর্তনের হার, SR = ([[dV_o|dt]])_max (একক: V/μs)। এটি বড়-সিগন্যাল সাইন ওয়েভের সর্বোচ্চ বিকৃতি-মুক্ত ফ্রিকোয়েন্সি নির্ধারণ করে: ==f_max = [[SR|2π V_m]]==।
2. Gain-Bandwidth Product (GBW): ইন্টারনালি কম্পেনসেটেড Op-Amp-এ Noise Gain ও −3 dB ব্যান্ডউইথের গুণফল ধ্রুব: ==GBW = (1 + [[R_f|R_1]]) × BW==।

Part B — Practical Integrator Stabilization:
Ideal integrator-এ DC-তে (f = 0) ক্যাপাসিটর Open Circuit হওয়ায় গেইন অসীম (A_OL) হয়; ফলে সামান্য V_io বা I_ib-কে ইন্টিগ্রেট করে আউটপুট স্যাচুরেট হয়ে যায়। সমান্তরালে বড় রোধ R_f (≥ 10 R) বসালে DC গেইন **−[[R_f|R]]**-এ সীমাবদ্ধ থাকে এবং f > [[1|2π R_f C]] ফ্রিকোয়েন্সিতে নিখুঁত ইন্টিগ্রেশন হয়।

Part C — 1st-Order Active LPF Design:
Given: f_c = 2000 Hz, C = 0.01 μF = 10⁻⁸ F, A_F = 2, R_1 = 10 kΩ
1. Cutoff resistor:
   R = [[1|2π f_c C]] = [[1|2π × 2000 × 10⁻⁸]] = [[1|1.2566 × 10⁻⁴]] = ==7.96 kΩ== (প্রাক্টিক্যাল: 8.2 kΩ বা 7.87 kΩ)
2. Gain resistors:
   A_F = 1 + [[R_f|R_1]] = 2 ⇒ [[R_f|10 k]] = 1 ⇒ ==R_f = 10 kΩ==`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
