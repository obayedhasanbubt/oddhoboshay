// Electrical Measurements, Instrumentation, Electromagnetics & Signals — Part 1 (Chapters 1–4 | BCS Technical EEE 200 Written + BUET / PGCB / BPDB / DESCO / DPDC / BTCL AE)
// Reference: A.K. Sawhney (Electrical & Electronic Measurements and Instrumentation), B.L. Theraja (Vol. I), Helfrick & Cooper (Modern Electronic Instrumentation), Matthew N.O. Sadiku (Elements of Electromagnetics), W.H. Hayt (Engineering Electromagnetics)

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: Measurement Errors, Instrument Torques, PMMC, Moving Iron, Electrodynamometer & Electrostatic Instruments
  // =========================================================================
  {
    id: 'eee-ms-ch1-errors-pmmc-mi',
    title: 'Chapter 1: Measurement Errors, Instrument Torques, PMMC, Moving Iron, Electrodynamometer & Electrostatic',
    textbook: 'A.K. Sawhney (Ch. 1–4, 7–9) • B.L. Theraja Vol. I (Ch. 24–25) • BCS Technical EEE 200 Written & PGCB / BPDB / DESCO AE',
    basicsBn: 'যেকোনো তড়িৎ প্রকৌশল সিস্টেমে ভোল্টেজ, কারেন্ট, পাওয়ার ও রেজিস্ট্যান্সের সঠিক পরিমাপই নিয়ন্ত্রণ, সুরক্ষা ও বিলিংয়ের ভিত্তি। পরিমাপযন্ত্র কখনোই শতভাগ নিখুঁত নয় — তাই Error Analysis (Gross, Systematic, Random এবং Limiting Error), Accuracy বনাম Precision, এবং তিনটি মূল টর্ক (Deflecting, Controlling ও Damping) বোঝা অপরিহার্য। PMMC কেবল DC-তে রৈখিক স্কেলে (θ ∝ I) কাজ করে, Moving Iron AC ও DC উভয়েই RMS মান মাপে (θ ∝ I², শুরুতে সংকীর্ণ স্কেল), Electrodynamometer অত্যন্ত নিখুঁত ট্রান্সফার ইনস্ট্রুমেন্ট, আর Electrostatic ভোল্টমিটার কোনো লোডিং ছাড়াই অতি-উচ্চ ভোল্টেজ পরিমাপ করে। BCS Technical EEE 200 Written এবং BUET, PGCB, BPDB, DESCO, DPDC AE পরীক্ষায় Shunt/Multiplier হিসাব, Limiting Error সমন্বয়, Swamping Resistor, এবং Damping/Controlling তুলনা থেকে নিয়মিত প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Measurement Errors, Static Characteristics & Limiting Error Analysis',
        body: 'কোনো পরিমাপিত মান (Measured Value, A_m) এবং প্রকৃত মান (True Value, A_t)-এর পার্থক্যকেই Static Error (δA = A_m − A_t) বলে। প্রকৌশল পরীক্ষায় Accuracy (সত্য মানের কাছাকাছি), Precision (পুনরাবৃত্তিযোগ্যতা), Resolution (ক্ষুদ্রতম পরিমাপযোগ্য পরিবর্তন) ও Sensitivity-র পার্থক্য অত্যন্ত গুরুত্বপূর্ণ।',
        bullets: [
          'Gross, Systematic ও Random Error: **Gross Error** মানুষের অসাবধানতায় ঘটে (ভুল পাঠ, ভুল স্কেল — সমাধান: একাধিক পাঠ ও সতর্কতা)। **Systematic Error** ৩ প্রকার — Instrumental (ঘর্ষণ, ভুল ক্যালিব্রেশন), Environmental (তাপমাত্রা, আর্দ্রতা, stray magnetic field) ও Observational (Parallax error — সমাধানে অ্যান্টি-প্যারালাক্স মিরর)। **Random (Residual) Error** অজানা কারণে ঘটে — Gaussian বণ্টন মেনে চলে, যা Mean ও Standard Deviation (σ) দিয়ে বিশ্লেষণ করা হয়।',
          'Absolute, Relative ও Percentage Error: Absolute error **δA = A_m − A_t**, Correction **δC = −δA = A_t − A_m**, Relative error **ε_r = [[A_m − A_t|A_t]]**, এবং % Error = ε_r × 100%।',
          'Limiting Error (Guarantee Error): প্রস্তুতকারক Full-Scale Deflection (FSD)-এর সাপেক্ষে সর্বোচ্চ ত্রুটি নির্ধারণ করে (যেমন ±1% of FSD)। কিন্তু কম পাঠে প্রকৃত শতাংশ ত্রুটি অনেক বেড়ে যায়: **% Error at reading x = (% FSD Error) × [[FSD|x]]**! তাই সর্বদা উচ্চ স্কেল অঞ্চলে (উপরের দুই-তৃতীয়াংশ) পাঠ নেওয়া উচিত।',
          'Combined Limiting Error: যোগ ও বিয়োগে (X = A ± B) পরম ত্রুটি যোগ হয়: **δX = δA + δB**। গুণ ও ভাগে (X = A × B বা A/B) আপেক্ষিক ত্রুটি যোগ হয়: **[[δX|X]] = [[δA|A]] + [[δB|B]]**। সূচকে (X = A^m B^n) আপেক্ষিক ত্রুটি হয় **m([[δA|A]]) + n([[δB|B]])**।',
          'Accuracy, Precision, Resolution ও Sensitivity: একটি যন্ত্র **Precise** হতে পারে কিন্তু Accurate নয় (ধারাবাহিক ভুল অফসেট), তবে **Accurate** হলে অবশ্যই Precise হতে হবে! Sensitivity হলো আউটপুট পরিবর্তনের সাথে ইনপুট পরিবর্তনের অনুপাত: ভোল্টমিটারে **S = [[1|I_fsd]]** (Ω/V); উচ্চ Sensitivity মানে কম লোডিং ইফেক্ট।',
          'Statistical Terms (Random Errors): n টি পাঠের Arithmetic Mean **x̄ = [[Σx_i|n]]**, Standard Deviation **σ = √([[Σ(x_i − x̄)²|n − 1]])** (n ≤ 20 হলে Bessel’s correction), এবং Probable Error **r = 0.6745 σ**।'
        ]
      },
      {
        heading: 'Operating Torques of Indicating Instruments: Deflecting, Controlling & Damping',
        body: 'যেকোনো অ্যানালগ ইলেকট্রিক্যাল ইন্ডিকেটিং ইনস্ট্রুমেন্টের পয়েন্টারকে স্থির ও সঠিক স্থানে থামাতে তিনটি টর্কের সমন্বয় অপরিহার্য: Deflecting Torque (T_d), Controlling Torque (T_c) এবং Damping Torque (T_D)। চূড়ান্ত স্থির অবস্থায় (Steady-State Deflection) **T_d = T_c** হয়।',
        bullets: [
          'Deflecting Torque (T_d): পরিমাপ্য বৈদ্যুতিক রাশির (কারেন্ট বা ভোল্টেজ) প্রভাবে পয়েন্টারকে শূন্য অবস্থান থেকে সরায়। এটি Magnetic, Electromagnetic, Thermal, Electrostatic বা Induction প্রভাব দ্বারা তৈরি হতে পারে।',
          'Controlling Torque (T_c) — Spring Control: Phosphor Bronze-এর দুটি বিপরীত দিকে প্যাঁচানো হেয়ারস্প্রিং ব্যবহার করা হয়। এতে **T_c = K θ** (K = Spring Constant, θ = Deflection angle)। যেহেতু T_c ∝ θ, তাই T_d ∝ I হলে স্কেল সম্পূর্ণ **Uniform/Linear** হয়। যন্ত্রটি যেকোনো অবস্থানে (Horizontal বা Vertical) ব্যবহার করা যায় এবং PMMC-তে স্প্রিং দুটি কারেন্ট লিড হিসেবেও কাজ করে।',
          'Controlling Torque (T_c) — Gravity Control: একটি ছোট নিয়ন্ত্রণকারী ওজন (Control Weight) ব্যবহার করা হয়। এতে **T_c = W L sin θ = K_g sin θ**। এর সুবিধা: সস্তা, তাপমাত্রা-নিরপেক্ষ ও aging নেই; অসুবিধা: কেবল **Vertical** অবস্থানে ব্যবহারযোগ্য এবং T_c ∝ sin θ হওয়ায় স্কেলের শুরুতে **Cramped (সংকীর্ণ)** হয়।',
          'Damping Torque (T_D): চূড়ান্ত অবস্থানের আশেপাশে পয়েন্টারের দোলন (Oscillation) থামাতে ব্যবহৃত হয়। T_D কেবল গতির সময় (dθ/dt ≠ 0) কাজ করে, স্থির অবস্থায় (steady-state) শূন্য হয় বলে এটি চূড়ান্ত পাঠ পরিবর্তন করে না। আদর্শ যন্ত্রে **Slightly Underdamped (ζ ≈ 0.6–0.8)** বা Critical Damping রাখা হয়।',
          'Damping-এর ৩টি পদ্ধতি: (১) **Air Friction Damping** (হালকা পিস্টন ও চেম্বার — Moving Iron ও Electrodynamometer-এ ব্যবহৃত, যেখানে বাহ্যিক চৌম্বকক্ষেত্র দুর্বল), (২) **Fluid Friction Damping** (তেলে ডুবানো ভ্যান — কেবল Vertical যন্ত্র ও Electrostatic Voltmeter-এ ব্যবহৃত), (৩) **Eddy Current Damping** (স্থায়ী চুম্বকের মাঝে অ্যালুমিনিয়াম ফর্মারে ঘূর্ণায়মান এডি কারেন্ট — PMMC ও Energy Meter-এ সবচেয়ে কার্যকর ও স্থিতিশীল)।',
          'Torque-to-Weight Ratio (T/W): উচ্চ T/W অনুপাত মানে ঘর্ষণ ত্রুটি (Frictional Error) কম ও উচ্চ সংবেদনশীলতা। তাই অ্যানালগ মিটারে পয়েন্টার অতি হালকা অ্যালুমিনিয়ামের তৈরি ও পিভট Jewel Bearing-এর উপর থাকে।'
        ]
      },
      {
        heading: 'PMMC (Permanent Magnet Moving Coil / D’Arsonval) Instrument',
        body: 'স্থায়ী চুম্বকের সুষম রেডিয়াল চৌম্বকক্ষেত্রে হালকা অ্যালুমিনিয়াম ফর্মারে প্যাঁচানো মুভিং কয়েলের মাধ্যমে DC কারেন্ট ও ভোল্টেজ মাপার সবচেয়ে নিখুঁত ও জনপ্রিয় যন্ত্র হলো PMMC।',
        diagram: 'fig-ms-pmmc-mi',
        bullets: [
          'মূলনীতি ও টর্ক সমীকরণ: Lorentz বলের নীতিতে কাজ করে। **T_d = N B I l d = G I** (যেখানে G = N B A হলো Displacement Constant, A = l d কয়েলের ক্ষেত্রফল)। স্প্রিং কন্ট্রোলে T_c = K θ। স্থির অবস্থায় **θ = [[N B A|K]] I ⇒ θ ∝ I** — তাই স্কেল সম্পূর্ণ **Uniform / Linear**!',
          'কেন কেবল DC-তে কাজ করে?: AC দিলে প্রতি অর্ধ-সাইকেলে কারেন্টের দিক উল্টে যায় বলে T_d-এর গড় মান শূন্য হয়ে যায় (Average value of sine wave = 0); ফলে পয়েন্টার শূন্যে কাঁপতে থাকে (উচ্চ ফ্রিকোয়েন্সিতে স্থির শূন্য দেখায়)। Rectifier যুক্ত করে তবেই AC মাপা যায়।',
          'Swamping Resistor ও Temperature Compensation: মুভিং কয়েল তামার (Copper) তৈরি যার Temperature Coefficient ধনাত্মক (α_Cu ≈ +0.004/°C), ফলে তাপমাত্রা বাড়লে রোধ বাড়ে ও ত্রুটি হয়। এর সমাধানে কয়েলের সাথে সিরিজে কম তাপমাত্রা-গুণাঙ্কযুক্ত **Manganin বা Constantan**-এর একটি **Swamping Resistor** (প্রায় α ≈ 0) যুক্ত করা হয় — যা সাধারণত কয়েলের রোধের 2–3 গুণ।',
          'Eddy Current Damping ও সুবিধা: কয়েলের অ্যালুমিনিয়াম ফর্মারটি নিজেই স্থায়ী চুম্বকের ক্ষেত্রে ঘুরে এডি কারেন্ট ড্যাম্পিং তৈরি করে। সুবিধা: উচ্চ T/W অনুপাত, অত্যন্ত কম পাওয়ার খরচ (25–200 μW), কোনো hysteresis loss নেই, stray magnetic field-এর প্রভাব নগণ্য (শক্তিশালী নিজস্ব চুম্বক), এবং লিনিয়ার স্কেল।',
          'PMMC ব্যবহারে সীমাবদ্ধতা: কেবল DC পরিমাপযোগ্য, স্থায়ী চুম্বক ও স্প্রিংয়ের কারণে দামী, ওভারলোডে স্প্রিং ও কয়েল পুড়ে যেতে পারে, এবং সময়ের সাথে চুম্বকের শক্তি সামান্য কমতে পারে (Aging — Alnico/Alcomax চুম্বক ব্যবহার করে কমানো হয়)।',
          'Core-Magnet বনাম External-Magnet: আধুনিক PMMC মিটারে **Core-Magnet** ব্যবহৃত হয় যাতে আকার ছোট হয় এবং বাহ্যিক চৌম্বকক্ষেত্রের বিরুদ্ধে স্বয়ংক্রিয় ম্যাগনেটিক শিল্ডিং পাওয়া যায়।'
        ]
      },
      {
        heading: 'PMMC Range Extension: Ammeter Shunt & Voltmeter Multiplier',
        body: 'একটি সাধারণ PMMC মুভমেন্ট কেবল কয়েক mA (যেমন 1 mA থেকে 50 mA) ও কয়েক mV (যেমন 50 mV থেকে 100 mV) সহ্য করতে পারে। উচ্চ কারেন্ট মাপতে সমান্তরালে অতি-ক্ষুদ্র রোধের **Shunt (R_sh)** এবং উচ্চ ভোল্টেজ মাপতে সিরিজে অতি-বৃহৎ রোধের **Multiplier (R_se)** যুক্ত করা হয়।',
        bullets: [
          'Ammeter Shunt সূত্র: মোট কারেন্ট I, মিটার ফুল-স্কেল কারেন্ট I_m, মিটার রোধ R_m এবং Multiplying Power **m = [[I|I_m]]** হলে সমান্তরাল বিভব সমতা I_m R_m = (I − I_m) R_sh থেকে পাই: **R_sh = [[R_m|m − 1]]**।',
          'Shunt-এর উপাদান ও তাপমাত্রা ত্রুটি: শান্ট অবশ্যই **Manganin** (বা Constantan) দিয়ে তৈরি হতে হবে, যাতে তাপমাত্রা বাড়লে রোধ না বদলায় এবং তামার সাথে Thermal EMF নগণ্য থাকে। এছাড়া মিটার কয়েলের সাথে Swamping Resistor সিরিজে যুক্ত রাখলে Shunt ও Meter শাখার রোধ-অনুপাত তাপমাত্রার পরিবর্তনে স্থির থাকে।',
          'Ayrton (Universal) Shunt: মাল্টি-রেঞ্জ অ্যামিটারে মেক-বিফোর-ব্রেক সুইচসহ সিরিজে সংযুক্ত শান্ট নেটওয়ার্ক ব্যবহৃত হয়; এতে সুইচ পরিবর্তনের মুহূর্তে সম্পূর্ণ কারেন্ট মিটার কয়েলের ভেতর দিয়ে প্রবাহিত হওয়ার ঝুঁকি থাকে না।',
          'Voltmeter Multiplier সূত্র: মোট ভোল্টেজ V, মিটার ফুল-স্কেল ভোল্টেজ V_m = I_m R_m এবং Voltage Multiplying Power **m = [[V|V_m]]** হলে সিরিজ রোধ: **R_se = R_m (m − 1) = [[V|I_m]] − R_m**।',
          'Voltmeter Sensitivity (S) ও Loading Effect: Sensitivity **S = [[1|I_fsd]]** (Ω/V)। মোট ভোল্টমিটার রোধ **R_v = S × V_range**। কোনো সার্কিটের উচ্চ রোধ (R_th)-এর আড়াআড়িতে কম সেন্সিটিভিটির ভোল্টমিটার লাগালে সমান্তরাল সমতুল্য রোধ কমে গিয়ে প্রকৃত ভোল্টেজের চেয়ে কম পাঠ দেখায় — একে **Loading Effect** বলে! তাই R_v ≫ R_th (অন্তত 10 গুণ বা বেশি) হতে হবে।',
          'AC Rectifier PMMC: Full-Wave Bridge Rectifier যুক্ত PMMC-তে **S_ac = 0.9 × S_dc** (সাইন ওয়েভের জন্য, কারণ Form Factor = 1.11 এবং I_avg/I_rms = 2√2/π = 0.9003) এবং Half-Wave-এ **S_ac = 0.45 × S_dc**!'
        ]
      },
      {
        heading: 'Moving Iron (MI) Instruments: Attraction & Repulsion Types',
        body: 'Moving Iron (MI) যন্ত্র AC ও DC উভয় পরিমাপে পাওয়ার স্টেশন, সাবস্টেশন ও প্যানেলবোর্ডে সর্বাধিক ব্যবহৃত সস্তা ও মজবুত যন্ত্র। এটি সর্বদা **True RMS** মান নির্দেশ করে।',
        bullets: [
          'মূলনীতি ও ২ প্রকার: (১) **Attraction Type** — একটি নরম লোহার (Soft Iron) ডিস্ক ফিক্সড কয়েলের ভেতরের দিকে আকর্ষিত হয়; (২) **Repulsion Type** — কয়েলের ভেতরে দুটি নরম লোহার ভ্যান (একটি স্থির, একটি ঘূর্ণায়মান) একই মেরুতে চুম্বকিত হয়ে পরস্পরকে বিকর্ষণ করে (Radial বা Co-axial vane)।',
          'টর্ক সমীকরণ (Inductance পরিবর্তন নীতি): **T_d = [[1|2]] I² [[dL|dθ]]**। স্প্রিং কন্ট্রোলে (T_c = K θ) স্থির অবস্থায়: **θ = [[1|2 K]] I² [[dL|dθ]]** ⇒ **θ ∝ I_rms²**।',
          'কেন AC ও DC উভয়েই কাজ করে?: কারেন্টের দিক উল্টে গেলেও I² সর্বদা ধনাত্মক! তাই AC-র এক পূর্ণ সাইকেলে গড় টর্ক শূন্য হয় না বরং I_rms²-এর সমানুপাতিক থাকে। তবে Frequency পরিবর্তনে কয়েলের রিঅ্যাক্ট্যান্স (X_L = 2πfL) বদলায় বলে ভোল্টমিটারে সিরিজে বড় R_se ও সমান্তরালে ছোট ক্যাপাসিটর (Compensation Capacitor) যুক্ত করা হয়।',
          'স্কেলের আকৃতি (Non-Uniform / Cramped): θ ∝ I² হওয়ায় শূন্যের কাছাকাছি স্কেল অত্যন্ত **সংকীর্ণ (Cramped)** এবং উপরের দিকে প্রসারিত। বিশেষ আকৃতির লোহার ভ্যান (Shaped Vane) দিয়ে dL/dθ পরিবর্তন করে মাঝখানে স্কেল অনেকটা রৈখিক করা যায় (প্রথম 10–15% অংশ বাদে)।',
          'ত্রুটিসমূহ (Errors in MI): **Hysteresis Error** (DC-তে বাড়ন্ত ও কমন্ত পাঠে পার্থক্য — সমাধানে Mumetal বা Permalloy-এর মতো অতি-কম hysteresis-যুক্ত নরম লোহা), **Temperature Error**, **Frequency Error** (AC ভোল্টমিটারে), **Stray Magnetic Field Error** (দুর্বল নিজস্ব ক্ষেত্র — সমাধানে Cast Iron Shielding), এবং **Eddy Current Error**।',
          'ড্যাম্পিং পদ্ধতি: MI যন্ত্রে নিজস্ব শক্তিশালী স্থায়ী চুম্বক নেই বলে এডি কারেন্ট ড্যাম্পিং ব্যবহার করা হয় না (করলে দুর্বল কয়েল ফিল্ড নষ্ট হয়); বরং **Air Friction Damping** ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Electrodynamometer, Electrostatic Voltmeter & Instrument Comparison',
        body: 'উচ্চ-নির্ভুলতা AC/DC ক্যালিব্রেশন স্ট্যান্ডার্ড (Transfer Instrument) হিসেবে Electrodynamometer এবং অতি-উচ্চ ভোল্টেজ (kV) পরিমাপে প্রায়-শূন্য কারেন্টযুক্ত Electrostatic ভোল্টমিটার ব্যবহৃত হয়।',
        bullets: [
          'Electrodynamometer মূলনীতি: দুটি **Fixed Coil** (সমান্তরাল ও সুষম ক্ষেত্র তৈরি করে) ও একটি **Moving Coil** থাকে। কোনো লোহার কোর থাকে না (**Air-Cored**) বলে Hysteresis ও Eddy Current লস শূন্য! টর্ক: **T_d = I_1 I_2 [[dM|dθ]]** (যেখানে M = Mutual Inductance)।',
          'Ammeter/Voltmeter মোড ও Transfer Instrument: সিরিজে যুক্ত করলে (I_1 = I_2 = I) **T_d = I² [[dM|dθ]] ⇒ θ ∝ I_rms²** (non-uniform স্কেল)। যেহেতু এটি DC ও AC উভয়ে একই নির্ভুলতায় RMS পাঠ দেয়, তাই DC স্ট্যান্ডার্ড দিয়ে ক্যালিব্রেট করে AC মাপতে **Transfer Instrument** হিসেবে ব্যবহৃত হয়। Wattmeter হিসেবে ব্যবহার করলে **T_d ∝ V I cos φ** (সুষম/রৈখিক স্কেল!)।',
          'Electrodynamometer-এর অসুবিধা: লোহার কোর না থাকায় চৌম্বকক্ষেত্র দুর্বল ⇒ **T/W অনুপাত কম**, ঘর্ষণ ত্রুটি বেশি, খরচ বেশি, পাওয়ার কনজাম্পশন MI ও PMMC-এর চেয়ে বেশি, এবং **Stray Magnetic Field**-এর প্রতি অত্যন্ত সংবেদনশীল (সমাধানে Astatic Coil বা Laminated Iron Shield)। ড্যাম্পিং: Air Friction।',
          'Electrostatic Voltmeter: দুটি প্লেটের (একটি ফিক্সড, একটি মুভিং) মধ্যকার স্থির-তড়িৎ আকর্ষণ বলে কাজ করে — **T_d = [[1|2]] V² [[dC|dθ]]** ⇒ **θ ∝ V_rms²** (AC/DC উভয়ে কাজ করে)।',
          'Electrostatic-এর বিশেষ সুবিধা: DC-তে কোনো কারেন্ট টানে না (অসীম ইনপুট ইম্পিড্যান্স, কোনো লোডিং নেই!), AC-তে কেবল অতি-সামান্য capacitive charging current নেয়। Hysteresis ও Eddy Current লস শূন্য, ফ্রিকোয়েন্সি-নিরপেক্ষ, এবং **অতি-উচ্চ ভোল্টেজ (কয়েক kV থেকে 200+ kV)** সরাসরি মাপতে অতুলনীয় (Attracted Disc / Kelvin Multicellular প্রকার)।',
          'পছন্দের নিয়ম (Selection Rule): শুধু DC ও সর্বোচ্চ নির্ভুলতা → **PMMC**; সস্তা ও মজবুত AC/DC প্যানেল মিটার → **Moving Iron**; AC/DC ক্যালিব্রেশন ও পাওয়ার (Wattmeter) → **Electrodynamometer**; অসীম ইম্পিড্যান্স ও হাই-ভোল্টেজ → **Electrostatic Voltmeter**।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: Master Comparison of Analog Indicating Instruments (PMMC, MI, Electrodynamometer, Electrostatic)',
        headers: ['Feature / Parameter', 'PMMC (D’Arsonval)', 'Moving Iron (MI)', 'Electrodynamometer', 'Electrostatic Voltmeter'],
        rows: [
          ['Supply Measured', 'DC only (AC with rectifier)', 'Both AC & DC (RMS)', 'Both AC & DC (RMS)', 'Both AC & DC (RMS)'],
          ['Operating Principle', 'Lorentz Force (F = BIl)', 'Change in Inductance (dL/dθ)', 'Mutual Inductance (dM/dθ)', 'Change in Capacitance (dC/dθ)'],
          ['Deflecting Torque (T_d)', 'T_d = NBAI (∝ I)', 'T_d = ½ I² (dL/dθ)', 'T_d = I₁ I₂ (dM/dθ)', 'T_d = ½ V² (dC/dθ)'],
          ['Scale Shape', 'Uniform / Linear (θ ∝ I)', 'Non-uniform, cramped start', 'Square-law (A/V); Linear (W)', 'Non-uniform, cramped start'],
          ['Controlling Torque', 'Phosphor Bronze Springs', 'Spring or Gravity', 'Phosphor Bronze Springs', 'Spring or Gravity'],
          ['Damping Method', 'Eddy Current (Al former)', 'Air Friction', 'Air Friction', 'Fluid Friction / Air'],
          ['Torque/Weight (T/W)', 'Very High (Best)', 'High', 'Low (weak air-core field)', 'Very Low'],
          ['Power Consumption', 'Very Low (25–200 μW)', 'Moderate (~1–4 W)', 'High (~2–10 W)', 'Negligible (Infinite R_dc)'],
          ['Cost & Key Use', 'High; Precision DC / CRO', 'Low; Industrial AC Panels', 'High; Transfer Inst. / Watt', 'High; High Voltage (kV+)']
        ]
      },
      {
        title: 'Table 1.2: Classification of Measurement Errors, Causes, Formulas & Remedies',
        headers: ['Error Type / Metric', 'Formula / Definition', 'Primary Cause', 'Effect on Reading', 'Standard Remedy / Mitigation', 'Exam Highlight'],
        rows: [
          ['Gross Error', 'Human mistake in reading/calc', 'Carelessness, wrong range', 'Large unpredictable jump', 'Multiple readings, careful check', 'Cannot be treated statistically'],
          ['Instrumental Error', 'Calibration shift, friction', 'Aging, bent pivot, spring fatigue', 'Constant/systematic bias', 'Re-calibration, high T/W ratio', 'Systematic error subcategory'],
          ['Environmental Error', 'ΔR = R_0 α ΔT, stray field', 'Temp, humidity, EMI, vibration', 'Drifting bias over time', 'Swamping R, shielding, AC/temp ctrl', 'Manganin reduces α ≈ 0'],
          ['Observational Error', 'Parallax viewing error', 'Eye not perpendicular to needle', 'Apparent scale offset', 'Anti-parallax mirror + knife pointer', 'Digital meters eliminate it'],
          ['Random (Residual) Error', 'σ = √(Σ(x_i−x̄)²/(n−1))', 'Unknown tiny fluctuations', 'Scatter around mean x̄', 'Statistical averaging (many reads)', 'Follows Gaussian distribution'],
          ['Limiting Error (% at x)', '(% FSD Err) × (FSD / x)', 'Guarantee spec by maker', 'Worse at low scale readings!', 'Read near upper 2/3 of scale', 'Favorite BUET/PGCB math!'],
          ['Sum / Diff Propagation', 'δ(A±B) = δA + δB', 'Worst-case error addition', 'Absolute errors add up', 'Careful when A ≈ B (huge % err)', 'Difference magnifies % error'],
          ['Product / Power Rule', 'δX/X = m(δA/A) + n(δB/B)', 'X = A^m · B^n (or A/B)', 'Relative errors add up', 'Use high-precision base factors', 'Never subtract relative errors!'],
          ['Accuracy vs Precision', 'Close to true vs Repeatable', 'Bias vs Random scatter', 'Precise ≠ Accurate possible', 'Calibration fixes accuracy', 'Accurate ⇒ always Precise']
        ]
      },
      {
        title: 'Table 1.3: Controlling Torques, Damping Systems & Key Instrument Materials',
        headers: ['Component / Subsystem', 'Material / Method Used', 'Key Mathematical Law', 'Strengths', 'Limitations', 'Where Used'],
        rows: [
          ['Spring Control', 'Phosphor Bronze hairsprings', 'T_c = K θ (Linear)', 'Any orientation; uniform scale', 'Aging, temperature drift', 'PMMC, MI, Wattmeter'],
          ['Gravity Control', 'Adjustable brass balance weight', 'T_c = W L sin θ', 'Cheap, zero aging, temp-free', 'Vertical only; cramped scale', 'Old panel switches / cheap MI'],
          ['Air Friction Damping', 'Light piston in closed chamber', 'T_D ∝ (dθ/dt)', 'No stray magnetic distortion', 'Bulky; friction dust issues', 'MI, Electrodynamometer'],
          ['Eddy Current Damping', 'Al/Cu disc in magnet air-gap', 'T_D ∝ B² (dθ/dt)', 'Most effective, stable, compact', 'Needs strong permanent magnet', 'PMMC, Induction Energy Meter'],
          ['Fluid Friction Damping', 'Vanes dipped in viscous oil', 'T_D ∝ η (dθ/dt)', 'Very strong damping force', 'Vertical only; oil leakage', 'Electrostatic Voltmeters'],
          ['Ammeter Shunt (R_sh)', 'Manganin / Constantan alloy', 'R_sh = R_m / (m − 1)', 'α ≈ 0, low thermal EMF vs Cu', 'Slightly harder to solder', 'DC/AC Ammeter range ext.'],
          ['Swamping Resistor', 'Manganin in series with coil', 'R_sw ≈ 2–3 × R_coil', 'Cancels Cu +0.004/°C temp err', 'Needs extra voltage drop', 'Precision PMMC Ammeters'],
          ['Voltmeter Multiplier', 'Manganin / Wire-wound R_se', 'R_se = R_m (m − 1)', 'Stable, low self-inductance', 'High power loss at high V', 'DC/AC Voltmeter range ext.'],
          ['Soft Iron Vane (MI)', 'Mumetal / Permalloy / Si-steel', 'Hysteresis area ≈ min', 'Low B-H loop, DC/AC match', 'Expensive high-Ni alloy', 'Precision Repulsion MI']
        ]
      }
    ],
    formulas: [
      {
        name: 'Limiting Error at Partial Scale Reading',
        eq: '% Error_x = (% FSD Error) × [[FSD|x]]',
        note: 'Lower reading x causes dramatically higher percentage error — always select the lowest suitable range.'
      },
      {
        name: 'Combined Error (Sum/Diff vs Product/Quotient/Power)',
        eq: 'δ(A±B) = δA + δB   |   [[δX|X]] = m[[δA|A]] + n[[δB|B]]  (for X = A^m B^n)',
        note: 'Always add worst-case limiting error magnitudes; never subtract for difference or division.'
      },
      {
        name: 'PMMC Deflecting Torque & Linear Deflection',
        eq: 'T_d = N B I l d = G I   |   θ = [[N B A|K]] I',
        note: 'Uniform linear scale (θ ∝ I); DC only unless coupled with a rectifier.'
      },
      {
        name: 'Ammeter Shunt Resistance & Multiplying Power',
        eq: 'm = [[I|I_m]]   |   R_sh = [[R_m|m − 1]] = [[I_m R_m|I − I_m]]',
        note: 'Shunt is connected in parallel with the meter coil; made of Manganin.'
      },
      {
        name: 'Voltmeter Multiplier Resistance',
        eq: 'm = [[V|V_m]]   |   R_se = R_m (m − 1) = [[V|I_m]] − R_m',
        note: 'Multiplier is connected in series with the meter coil; increases input impedance.'
      },
      {
        name: 'Voltmeter Sensitivity (Ω/V) & Rectifier Factor',
        eq: 'S_dc = [[1|I_fsd]]   |   R_v = S × V_range   |   S_ac,FWR = 0.9 S_dc,  S_ac,HWR = 0.45 S_dc',
        note: 'Higher S reduces loading error across high-impedance circuits.'
      },
      {
        name: 'Moving Iron Torque & Steady-State Deflection',
        eq: 'T_d = [[1|2]] I² [[dL|dθ]]   |   θ = [[1|2 K]] I_rms² [[dL|dθ]]',
        note: 'Measures true RMS for both AC and DC; scale is cramped near zero.'
      },
      {
        name: 'Electrodynamometer Torque (Ammeter vs Wattmeter)',
        eq: 'T_d = I_1 I_2 [[dM|dθ]]   |   T_d,avg = [[V I cos φ|1]] × K_m  (Wattmeter)',
        note: 'Air-cored transfer instrument; zero hysteresis and eddy current losses.'
      },
      {
        name: 'Electrostatic Voltmeter Torque',
        eq: 'T_d = [[1|2]] V² [[dC|dθ]]   |   θ = [[1|2 K]] V_rms² [[dC|dθ]]',
        note: 'Infinite DC resistance; ideal for direct kV-level high-voltage measurement.'
      },
      {
        name: 'Sample Standard Deviation & Probable Error',
        eq: 'σ = √([[Σ(x_i − x̄)²|n − 1]])   |   r_prob = 0.6745 σ',
        note: 'Used for random error analysis (Bessel’s correction applies for finite samples).'
      }
    ],
    workedExamples: [
      {
        title: 'Example 1.1: PMMC Ammeter Shunt & Voltmeter Multiplier Design',
        problem: 'A PMMC moving coil meter has an internal resistance R_m = 20 Ω and gives full-scale deflection (FSD) at I_m = 10 mA. Design: (a) a shunt resistor R_sh to convert it into a 0–5 A DC ammeter, (b) a series multiplier R_se to convert it into a 0–250 V DC voltmeter, and (c) find the DC voltmeter sensitivity S_dc.',
        diagram: 'fig-ms-pmmc-mi',
        steps: `Given Data:
Meter coil resistance, R_m = 20 Ω
Full-scale deflection current, I_m = 10 mA = 0.01 A
Full-scale meter voltage, V_m = I_m R_m = 0.01 × 20 = 0.2 V

Step 1 (Ammeter Shunt R_sh for I = 5 A):
Formula: m = [[I|I_m]]  এবং  R_sh = [[R_m|m − 1]]
m = [[5|0.01]] = 500
R_sh = [[20|500 − 1]] = [[20|499]] = ==0.04008 Ω== (40.08 mΩ)
Shunt current check: I_sh = I − I_m = 5 − 0.01 = 4.99 A ⇒ I_sh R_sh = 4.99 × 0.04008 = 0.200 V (✓)

Step 2 (Voltmeter Multiplier R_se for V = 250 V):
Formula: m_v = [[V|V_m]]  এবং  R_se = R_m (m_v − 1)
m_v = [[250|0.2]] = 1250
R_se = 20 × (1250 − 1) = 20 × 1249 = ==24,980 Ω== (24.98 kΩ)
Total voltmeter resistance: R_v = R_m + R_se = 20 + 24,980 = 25,000 Ω

Step 3 (Voltmeter Sensitivity S_dc):
Formula: S_dc = [[1|I_m]] = [[R_v|V]]
S_dc = [[1|0.01]] = ==100 Ω/V==

Answer: R_sh = ==0.0401 Ω==, R_se = ==24.98 kΩ==, S_dc = ==100 Ω/V==`,
        shortcut: 'দ্রুত চেক: R_v = V / I_m = 250 / 0.01 = 25,000 Ω ⇒ R_se = 25,000 − 20 = 24,980 Ω! আর R_sh = V_m / (I − I_m) = 0.2 / 4.99 = 0.04008 Ω।'
      },
      {
        title: 'Example 1.2: Limiting Error at Partial Scale Reading & Combined Power Error',
        problem: 'A 0–300 V voltmeter has a guaranteed accuracy of ±1.5% of full-scale deflection (FSD), and a 0–15 A ammeter has ±1.0% of FSD accuracy. Both are used to measure a DC load drawing V = 120 V and I = 5 A. Calculate: (a) limiting error of voltmeter at 120 V, (b) limiting error of ammeter at 5 A, and (c) limiting percentage error in calculated power P = V × I.',
        steps: `Given Data:
Voltmeter: FSD_V = 300 V, FSD accuracy = ±1.5%, Reading V = 120 V
Ammeter: FSD_I = 15 A, FSD accuracy = ±1.0%, Reading I = 5 A

Step 1 (Voltmeter Limiting Error at V = 120 V):
Formula: % ε_V = (% FSD Error) × [[FSD_V|V]]
Absolute max error: δV = ±0.015 × 300 = ±4.5 V
% ε_V = [[4.5|120]] × 100% = ==±3.75%==

Step 2 (Ammeter Limiting Error at I = 5 A):
Formula: % ε_I = (% FSD Error) × [[FSD_I|I]]
Absolute max error: δI = ±0.010 × 15 = ±0.15 A
% ε_I = [[0.15|5]] × 100% = ==±3.00%==

Step 3 (Limiting Error in Power P = V × I):
Nominal power, P = 120 × 5 = 600 W
Formula: [[δP|P]] = [[δV|V]] + [[δI|I]]
% ε_P = ±(3.75% + 3.00%) = ==±6.75%==
Absolute power error: δP = ±0.0675 × 600 = ±40.5 W

Answer: % ε_V = ==±3.75%==, % ε_I = ==±3.00%==, % ε_P = ==±6.75%== (P = 600 ± 40.5 W)`,
        shortcut: 'খেয়াল রাখো: 120 V (40% স্কেল) এবং 5 A (33% স্কেল)-এ পাঠ নেওয়ায় 1.5% ও 1.0% ত্রুটি বেড়ে সরাসরি 6.75% হয়ে গেছে! গুণফলে সর্বদা আপেক্ষিক ত্রুটিগুলো যোগ হয়।'
      },
      {
        title: 'Example 1.3: Voltmeter Loading Effect Comparison (Low vs High Sensitivity)',
        problem: 'Two resistors R_1 = 100 kΩ and R_2 = 100 kΩ are connected in series across a 100 V DC supply. Calculate the true voltage across R_2, and the voltage read by: (a) a low-sensitivity voltmeter of S_1 = 1 kΩ/V on its 0–100 V range, and (b) a high-sensitivity voltmeter of S_2 = 20 kΩ/V on its 0–100 V range.',
        steps: `Given Data:
Supply voltage, V_s = 100 V
Series resistors: R_1 = 100 kΩ, R_2 = 100 kΩ
Voltmeter range = 100 V

Step 1 (True Voltage across R_2):
Formula: V_true = V_s × [[R_2|R_1 + R_2]]
V_true = 100 × [[100|100 + 100]] = ==50.00 V==

Step 2 (Reading with S_1 = 1 kΩ/V Voltmeter):
Voltmeter resistance, R_v1 = S_1 × Range = 1 × 100 = 100 kΩ
Parallel equivalent across R_2: R_eq1 = [[R_2 × R_v1|R_2 + R_v1]] = [[100 × 100|100 + 100]] = 50 kΩ
V_read1 = 100 × [[50|100 + 50]] = [[5000|150]] = ==33.33 V==
% Loading Error = [[33.33 − 50|50]] × 100% = ==−33.33%== (বিশাল ত্রুটি!)

Step 3 (Reading with S_2 = 20 kΩ/V Voltmeter):
Voltmeter resistance, R_v2 = S_2 × Range = 20 × 100 = 2000 kΩ = 2 MΩ
Parallel equivalent across R_2: R_eq2 = [[100 × 2000|100 + 2000]] = [[200000|2100]] = 95.238 kΩ
V_read2 = 100 × [[95.238|100 + 95.238]] = ==48.78 V==
% Loading Error = [[48.78 − 50|50]] × 100% = ==−2.44%==

Answer: V_true = ==50.00 V==, V_read1 = ==33.33 V== (−33.33% err), V_read2 = ==48.78 V== (−2.44% err)`,
        shortcut: 'Thevenin শর্টকাট: R_th = R_1 ∥ R_2 = 50 kΩ। তাহলে V_read = V_true × R_v / (R_v + R_th)! S = 20 kΩ/V হলেও 50 kΩ সোর্সে −2.44% ত্রুটি থাকে — তাই 10 MΩ DMM ব্যবহার করা হয়!'
      },
      {
        title: 'Example 1.4: Moving Iron Instrument Inductance Rate & Full-Scale Deflection',
        problem: 'The inductance of a moving-iron ammeter is given by L = (20 + 10 θ − 2 θ²) μH, where θ is the deflection in radians from zero position. The control spring constant is K = 12 × 10⁻⁶ N·m/rad. Find the deflection θ in radians and degrees when a current of I = 3 A RMS flows through the meter.',
        steps: `Given Data:
Inductance, L(θ) = (20 + 10 θ − 2 θ²) × 10⁻⁶ H
Spring constant, K = 12 × 10⁻⁶ N·m/rad
RMS current, I = 3 A

Step 1 (Rate of Change of Inductance dL/dθ):
Formula: [[dL|dθ]] = (10 − 4 θ) × 10⁻⁶ H/rad

Step 2 (Torque Balance Equation T_d = T_c):
Formula: [[1|2]] I² [[dL|dθ]] = K θ
[[1|2]] × (3²) × (10 − 4 θ) × 10⁻⁶ = 12 × 10⁻⁶ × θ

Step 3 (Solve for θ):
10⁻⁶ উভয় পাশ থেকে বাতিল:
4.5 (10 − 4 θ) = 12 θ
45 − 18 θ = 12 θ
30 θ = 45
θ = [[45|30]] = ==1.50 rad==

Step 4 (Convert Radians to Degrees):
θ_deg = 1.50 × [[180°|π]] = 1.50 × 57.2958° = ==85.94°==

Answer: θ = ==1.50 rad== (==85.94°==)`,
        shortcut: 'সূত্রটি সরাসরি মনে রাখো: θ = (I² / 2K) × (dL/dθ)। L যদি μH এবং K যদি μN·m/rad হয় তবে 10⁻⁶ সরাসরি কাটাকাটি যাবে!'
      },
      {
        title: 'Example 1.5: Parallel Resistance Combination Limiting Error & Half-Wave/Full-Wave Rectifier Sensitivity',
        problem: 'Part (A): Two resistors R_1 = 100 Ω ± 5% and R_2 = 150 Ω ± 5% are connected in parallel. Find the nominal equivalent resistance R_eq and its worst-case percentage limiting error. Part (B): A PMMC meter with I_fsd = 200 μA is used in a full-wave bridge rectifier AC voltmeter. Find its AC sensitivity S_ac,FWR and the multiplier R_se needed for a 0–50 V RMS scale (ignore diode drop and R_m = 500 Ω).',
        steps: `Part (A) — Given Data:
R_1 = 100 Ω ± 5% (δR_1 = ±5 Ω)
R_2 = 150 Ω ± 5% (δR_2 = ±7.5 Ω)

Step 1 (Nominal Equivalent Resistance):
R_eq = [[R_1 R_2|R_1 + R_2]] = [[100 × 150|100 + 150]] = [[15000|250]] = ==60.0 Ω==

Step 2 (Worst-Case Limiting Error in R_eq):
Max value: R_1,max = 105 Ω, R_2,max = 157.5 Ω ⇒ R_eq,max = [[105 × 157.5|105 + 157.5]] = 63.0 Ω (+5%)
Min value: R_1,min = 95 Ω, R_2,min = 142.5 Ω ⇒ R_eq,min = [[95 × 142.5|95 + 142.5]] = 57.0 Ω (−5%)
(দ্রষ্টব্য: উভয়ের সমান % ত্রুটি হওয়ায় R_eq-এর ত্রুটিও ==±5.0%== = ±3.0 Ω! সাধারণ সূত্রে: δR_eq/R_eq = (R_eq/R_1)(δR_1/R_1) + (R_eq/R_2)(δR_2/R_2) = 0.6 × 5% + 0.4 × 5% = ==5.0%==!)

Part (B) — Given Data:
I_fsd = 200 μA = 0.2 mA, R_m = 500 Ω, V_rms = 50 V

Step 3 (DC & Full-Wave AC Sensitivity):
S_dc = [[1|I_fsd]] = [[1|200 × 10⁻⁶]] = 5,000 Ω/V = 5 kΩ/V
S_ac,FWR = 0.9 × S_dc = 0.9 × 5,000 = ==4,500 Ω/V== (4.5 kΩ/V)

Step 4 (Total Resistance & Multiplier R_se):
R_total = S_ac,FWR × V_rms = 4,500 × 50 = 225,000 Ω = 225 kΩ
R_se = R_total − R_m = 225,000 − 500 = ==224,500 Ω== (224.5 kΩ)

Answer: (A) R_eq = ==60.0 ± 3.0 Ω (±5%)==; (B) S_ac,FWR = ==4.5 kΩ/V==, R_se = ==224.5 kΩ==`,
        shortcut: 'Parallel Resistor ত্রুটির আসল সূত্র: %ε_eq = (R_eq/R_1)(%ε_1) + (R_eq/R_2)(%ε_2)। আর FWR AC ভোল্টমিটারে 0.9 = 2√2/π গুণ করতে কখনো ভুলবে না (HWR হলে 0.45)!'
      }
    ],
    setterTraps: [
      'Limiting Error অংশ-স্কেল ফাঁদ: ±1% of FSD মানে প্রতিটি পাঠে ±1% নয়! 100 V রেঞ্জের মিটারে 20 V মাপলে প্রকৃত ত্রুটি ±1% × (100/20) = ±5% হয়ে যায়! (গুণ-ভাগে আগে প্রতিটির % error বের করে তারপর যোগ করবে।)',
      'Difference Error ফাঁদ: X = A − B (যেখানে A ও B কাছাকাছি মান) হলে পরম ত্রুটি যোগ হয় (δX = δA + δB) কিন্তু মান ছোট হয়ে যায় বলে শতাংশ ত্রুটি ভয়ংকরভাবে বেড়ে যায়! কখনো δX = δA − δB করবে না।',
      'PMMC-তে AC সংযোগ ফাঁদ: সাধারণ PMMC মিটারে 50 Hz AC দিলে মিটারটি শূন্য (0) দেখাবে, RMS মান নয় — কারণ সাইন ওয়েভের পূর্ণ-সাইকেল গড় মান শূন্য! কেবল Full-Wave Rectifier যুক্ত থাকলে RMS-ক্যালিব্রেটেড স্কেলে পাঠ দেয়।',
      'Shunt vs Swamping Resistor ফাঁদ: Ammeter Shunt (R_sh) যুক্ত থাকে কয়েলের Parallel-এ রেঞ্জ বাড়াতে; আর Swamping Resistor যুক্ত থাকে কয়েলের Series-এ তাপমাত্রার ত্রুটি (Cu α = +0.004/°C) কমাতে। উভয়ই Manganin দিয়ে তৈরি!',
      'Damping ও Steady-State পাঠ ফাঁদ: Damping Torque কেবল পয়েন্টার চলমান অবস্থায় (dθ/dt ≠ 0) কাজ করে; এটি কখনোই চূড়ান্ত স্থির পাঠ (Steady-State Deflection) পরিবর্তন করে না — কেবল দোলন সময় কমায়।',
      'Accuracy বনাম Precision ফাঁদ: একটি যন্ত্র "Precise but NOT Accurate" হতে পারে (যেমন ভুল জিরো-অ্যাডজাস্টমেন্ট), কিন্তু "Accurate but NOT Precise" কখনোই সম্ভব নয়!'
    ],
    uncommonFramework: 'যেকোনো আনকমন Measurement & Instrument সমস্যা সমাধানের ৩-ধাপ পদ্ধতি: (১) যন্ত্রের ধরন ও টর্ক সমীকরণ শনাক্ত করো — PMMC (T_d = NBAI, DC-only, linear), MI (T_d = ½ I² dL/dθ, AC/DC RMS), Electrodynamometer (I₁I₂ dM/dθ, Transfer Inst), নাকি Electrostatic (½ V² dC/dθ); (২) Error সমস্যায় আগে প্রতিটি রাশির FSD থেকে পরম ত্রুটি δ বের করো, তারপর যোগ/বিয়োগে δ যোগ ও গুণ/ভাগে আপেক্ষিক ত্রুটি δ/X যোগ করো; (৩) Range Extension বা Loading সমস্যায় R_sh = R_m/(m−1), R_se = R_m(m−1), এবং R_v = S × Range সূত্র ব্যবহার করে সমান্তরাল লোডিং চেক করো।',
    mcqs: [
      {
        q: 'A 0–250 V voltmeter has a guaranteed accuracy of ±2% of full-scale deflection. The limiting percentage error when reading 50 V is:',
        options: ['±2%', '±5%', '±10%', '±0.4%'],
        ans: 2,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula: % Error_x = (% FSD Error) × [[FSD|x]]\n% Error_50 = ±2% × [[250|50]] = ±2% × 5 = ==±10%=='
      },
      {
        q: 'Which error is caused by the observer viewing the pointer at an angle rather than straight above the scale?',
        options: ['Gross error', 'Parallax error', 'Random error', 'Hysteresis error'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'অবজারভারের চোখের কোণজনিত ভুলকে ==Parallax error== (Observational systematic error) বলে। এর সমাধানে অ্যানালগ মিটারে স্কেলের নিচে **Anti-parallax mirror** ও knife-edge pointer ব্যবহৃত হয়।'
      },
      {
        q: 'If X = A^2 B / C^3 and percentage limiting errors in A, B, and C are ±1%, ±2%, and ±1% respectively, the maximum percentage error in X is:',
        options: ['±1%', '±4%', '±7%', '±6%'],
        ans: 2,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Formula: [[δX|X]] = 2[[δA|A]] + 1[[δB|B]] + 3[[δC|C]]\n% ε_X = 2(1%) + 1(2%) + 3(1%) = 2 + 2 + 3 = ==±7%==\n(ভাগের ক্ষেত্রেও ত্রুটি কখনো বিয়োগ হয় না, সর্বদা যোগ হয়!)'
      },
      {
        q: 'If a resistor R_1 = 200 ± 4 Ω and R_2 = 100 ± 3 Ω are connected in series, the limiting percentage error of the equivalent resistance is:',
        options: ['±2.33%', '±3.50%', '±7.00%', '±1.00%'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'R_eq = R_1 + R_2 = 200 + 100 = 300 Ω\nδR_eq = δR_1 + δR_2 = 4 + 3 = ±7 Ω\n% Error = [[7|300]] × 100% = ==±2.33%=='
      },
      {
        q: 'Which statement correctly distinguishes Accuracy from Precision?',
        options: [
          'Precision guarantees accuracy',
          'A meter can be precise without being accurate',
          'Accuracy is independent of systematic error',
          'A meter can be accurate without being precise'
        ],
        ans: 1,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'স্থির অফসেট বা ভুল ক্যালিব্রেশন থাকলে একই ভুল পাঠ বারবার আসতে পারে — অর্থাৎ ==Precise without being accurate== সম্ভব। কিন্তু সত্য মানের কাছাকাছি স্থির থাকতে হলে পুনরাবৃত্তিযোগ্যতা (Precision) থাকতেই হবে।'
      },
      {
        q: 'In spring-controlled indicating instruments, the controlling torque T_c is proportional to:',
        options: ['sin θ', 'θ²', 'θ', '1/θ'],
        ans: 2,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'Spring control-এ **T_c = K θ** (অর্থাৎ T_c ∝ ==θ==), তাই T_d ∝ I হলে স্কেল রৈখিক হয়। (Gravity control-এ T_c ∝ sin θ হয়।)'
      },
      {
        q: 'Which damping method is universally used in PMMC instruments?',
        options: ['Air friction damping', 'Fluid friction damping', 'Eddy current damping', 'Hydraulic damping'],
        ans: 2,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'PMMC মিটারে শক্তিশালী স্থায়ী চুম্বকের মাঝে কয়েলের অ্যালুমিনিয়াম ফর্মারটি ঘুরে ==Eddy current damping== তৈরি করে — যা সবচেয়ে কার্যকর ও স্থিতিশীল।'
      },
      {
        q: 'A PMMC meter connected to a 220 V, 50 Hz sinusoidal AC supply will read:',
        options: ['220 V', '311 V', '198 V', '0 V'],
        ans: 3,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'PMMC কেবল **average (DC)** মানের প্রতি সাড়া দেয়। পূর্ণ সাইকেলে সাইন ওয়েভের গড় মান শূন্য হওয়ায় পয়েন্টার ==0 V== দেখাবে।'
      },
      {
        q: 'A swamping resistor is connected in series with a PMMC moving coil primarily to:',
        options: [
          'Extend the voltage range',
          'Reduce temperature error',
          'Provide eddy current damping',
          'Block AC components'
        ],
        ans: 1,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'তামার কয়েলের তাপমাত্রা সহগ α ≈ +0.004/°C। এর সাথে সিরিজে Manganin-এর (α ≈ 0) Swamping Resistor দিলে ==temperature error== অনেক কমে যায়।'
      },
      {
        q: 'A 1 mA PMMC meter has coil resistance 100 Ω. What shunt resistance is needed to extend its range to 100 mA?',
        options: ['1.00 Ω', '1.01 Ω', '99 Ω', '10.1 Ω'],
        ans: 1,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'm = [[I|I_m]] = [[100|1]] = 100\nFormula: R_sh = [[R_m|m − 1]] = [[100|100 − 1]] = [[100|99]] = ==1.01 Ω=='
      },
      {
        q: 'A 50 μA PMMC meter movement with internal resistance 1000 Ω is used as a DC voltmeter for 0–100 V. The required series multiplier resistance R_se is:',
        options: ['1999 kΩ', '2000 kΩ', '199 kΩ', '999 kΩ'],
        ans: 0,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'R_total = [[V|I_m]] = [[100|50 × 10⁻⁶]] = 2,000,000 Ω = 2000 kΩ\nR_se = R_total − R_m = 2000 kΩ − 1 kΩ = ==1999 kΩ=='
      },
      {
        q: 'What is the DC sensitivity of a voltmeter that uses a 200 μA full-scale deflection PMMC movement?',
        options: ['2 kΩ/V', '5 kΩ/V', '10 kΩ/V', '20 kΩ/V'],
        ans: 1,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula: S_dc = [[1|I_fsd]] = [[1|200 × 10⁻⁶]] = ==5,000 Ω/V (5 kΩ/V)=='
      },
      {
        q: 'For a full-wave bridge rectifier AC voltmeter using a PMMC meter of DC sensitivity 10 kΩ/V, the AC sensitivity S_ac is:',
        options: ['10 kΩ/V', '4.5 kΩ/V', '9.0 kΩ/V', '11.1 kΩ/V'],
        ans: 2,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Full-wave sinusoidal rectifier-এ I_avg / I_rms = [[2√2|π]] ≈ 0.90\nS_ac,FWR = 0.9 × S_dc = 0.9 × 10 kΩ/V = ==9.0 kΩ/V==\n(Half-wave হলে 0.45 × S_dc = 4.5 kΩ/V হতো।)'
      },
      {
        q: 'The material most commonly used for precision ammeter shunts due to negligible temperature coefficient and low thermal EMF with copper is:',
        options: ['Nichrome', 'Manganin', 'Tungsten', 'Soft Iron'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: '==Manganin== (86% Cu, 12% Mn, 2% Ni)-এর তাপমাত্রা সহগ প্রায় শূন্য (~10⁻⁵/°C) এবং তামার সাথে Thermal EMF অতি নগণ্য (প্রায় 2–3 μV/°C)।'
      },
      {
        q: 'The deflecting torque in a Moving Iron (MI) instrument is proportional to:',
        options: ['I', 'I²', '√I', 'cos φ'],
        ans: 1,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'Formula: T_d = [[1|2]] I² [[dL|dθ]]\nসুতরাং টর্ক ==I²==-এর সমানুপাতিক; ফলে এটি AC/DC উভয়েই true RMS মান মাপে এবং শুরুর স্কেল cramped হয়।'
      },
      {
        q: 'Which damping method is used in Moving Iron (MI) instruments?',
        options: ['Eddy current damping', 'Air friction damping', 'Magnetic damping', 'No damping is needed'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'MI যন্ত্রের নিজস্ব অপারেটিং চৌম্বকক্ষেত্র দুর্বল বলে স্থায়ী চুম্বক রাখলে পাঠ বিকৃত হয়; তাই এতে ==Air friction damping== ব্যবহৃত হয়।'
      },
      {
        q: 'An Electrodynamometer instrument is widely known as a "Transfer Instrument" because:',
        options: [
          'It transfers power between feeders',
          'It reads accurately on both DC and AC with the same calibration',
          'It requires no controlling torque',
          'It has zero power consumption'
        ],
        ans: 1,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Air-cored Electrodynamometer DC ও AC উভয়ে একই নির্ভুলতায় RMS মান দেয়; তাই ==DC স্ট্যান্ডার্ড দিয়ে ক্যালিব্রেট করে AC পরিমাপে== ট্রান্সফার স্ট্যান্ডার্ড হিসেবে ব্যবহৃত হয়।'
      },
      {
        q: 'Which instrument has essentially infinite input resistance on DC and is best suited for direct measurement of very high voltages (10 kV–200 kV)?',
        options: ['PMMC Voltmeter', 'Moving Iron Voltmeter', 'Electrostatic Voltmeter', 'Electrodynamometer Voltmeter'],
        ans: 2,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: '==Electrostatic Voltmeter== ক্যাপাসিটরের প্লেট আকর্ষণে (T_d = ½ V² dC/dθ) কাজ করে; DC-তে কোনো কারেন্ট টানে না বলে অসীম রোধ ও অতি-উচ্চ ভোল্টেজ মাপার জন্য আদর্শ।'
      },
      {
        q: 'A moving-iron voltmeter has inductance L = (10 + 5 θ) μH and spring constant K = 2.5 × 10⁻⁶ N·m/rad. At I = 2 A, its steady deflection θ is:',
        options: ['2.0 rad', '4.0 rad', '1.0 rad', '0.5 rad'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: '[[dL|dθ]] = 5 × 10⁻⁶ H/rad\nFormula: θ = [[I²|2 K]] [[dL|dθ]] = [[2² × 5 × 10⁻⁶|2 × 2.5 × 10⁻⁶]] = [[20|5]] = ==4.0 rad=='
      },
      {
        q: 'Gravity-controlled indicating instruments must always be used in:',
        options: ['Horizontal position', 'Vertical position', 'Any inclined position', 'Upside-down position'],
        ans: 1,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'Gravity control-এ T_c = W L sin θ কেবল অভিকর্ষের উল্লম্ব উপাংশের ওপর নির্ভর করে; তাই যন্ত্রটি অবশ্যই ==Vertical position==-এ রাখতে হয়।'
      }
    ],
    written: [
      {
        q: 'Classify measurement errors (Gross, Systematic, Random) with suitable remedies. Explain why reading near the lower end of an analog scale causes large percentage error. Numerical: A 0–300 V voltmeter (±1% FSD) and a 0–10 A ammeter (±1.5% FSD) read 150 V and 4 A respectively across a resistive load. Find the limiting percentage errors in V, I, power P = VI, and resistance R = V/I.',
        marks: 15,
        framework: '1. Classify Gross/Systematic (Instrumental, Environmental, Observational)/Random errors + remedies | 2. Derive %ε_x = (%FSD) × (FSD/x) | 3. Compute δV/V, δI/I, δP/P and δR/R.',
        modelAnswer: `Step 1 (ত্রুটির শ্রেণিবিন্যাস ও প্রতিকার):
• **Gross Error:** মানুষের অসাবধানতায় ভুল পাঠ বা ভুল হিসাব (প্রতিকার: একাধিক পাঠ ও ক্রস-চেক)।
• **Systematic Error:** ৩ প্রকার — Instrumental (ঘর্ষণ, ক্যালিব্রেশন শিফট → রি-ক্যালিব্রেশন), Environmental (তাপমাত্রা, আর্দ্রতা, stray field → Swamping R ও shielding), Observational (Parallax → Anti-parallax mirror)।
• **Random Error:** অজানা ক্ষুদ্র ওঠানামা (প্রতিকার: বহু পাঠের গড় ও Standard Deviation σ নির্ণয়)।

Step 2 (কম পাঠে শতাংশ ত্রুটি বৃদ্ধির কারণ):
প্রস্তুতকারকের নির্দিষ্ট ত্রুটি FSD-এর ওপর নির্ধারিত (δA = ±k × FSD)। কিন্তু x পাঠে আপেক্ষিক ত্রুটি:
% ε_x = [[δA|x]] × 100% = (% FSD Error) × [[FSD|x]]
তাই x যত ছোট হয়, [[FSD|x]] তত বড় হয়ে শতাংশ ত্রুটি বেড়ে যায়!

Step 3 (Numerical Solution):
Voltmeter: FSD_V = 300 V, ±1% FSD ⇒ δV = ±0.01 × 300 = ±3 V
At V = 150 V: % ε_V = [[3|150]] × 100% = ==±2.00%==

Ammeter: FSD_I = 10 A, ±1.5% FSD ⇒ δI = ±0.015 × 10 = ±0.15 A
At I = 4 A: % ε_I = [[0.15|4]] × 100% = ==±3.75%==

Power (P = V × I = 150 × 4 = 600 W):
% ε_P = ±(% ε_V + % ε_I) = ±(2.00% + 3.75%) = ==±5.75%== (δP = ±34.5 W)

Resistance (R = [[V|I]] = [[150|4]] = 37.5 Ω):
ভাগের ক্ষেত্রেও worst-case আপেক্ষিক ত্রুটি যোগ হয়:
% ε_R = ±(% ε_V + % ε_I) = ±(2.00% + 3.75%) = ==±5.75%== (δR = ±2.16 Ω)`
      },
      {
        q: 'With a neat conceptual explanation, derive the deflecting torque and deflection equation of a PMMC instrument. Explain (i) why it works only on DC, (ii) the purpose of a swamping resistor, and (iii) derive the shunt (R_sh) and multiplier (R_se) resistance formulas.',
        marks: 20,
        diagram: 'fig-ms-pmmc-mi',
        framework: '1. Torque derivation T_d = NBAI & θ ∝ I | 2. Zero average torque on AC | 3. Cu α_Cu compensation using Manganin swamping R | 4. Shunt R_sh = R_m/(m−1) and Multiplier R_se = R_m(m−1) derivation.',
        modelAnswer: `Step 1 (PMMC টর্ক ও ডিফ্লেকশন প্রতিপাদন):
ধরা যাক মুভিং কয়েলের পাকসংখ্যা N, সক্রিয় দৈর্ঘ্য l, প্রস্থ d (ক্ষেত্রফল A = l d), রেডিয়াল ফ্লাক্স ডেনসিটি B এবং কারেন্ট I।
প্রতিটি বাহুতে বল: F = N B I l
টর্ক: T_d = F × d = N B I (l d) = N B A I = G I (যেখানে G = N B A)
স্প্রিং কন্ট্রোলে T_c = K θ। স্থির অবস্থায় T_d = T_c ⇒
θ = [[N B A|K]] I ⇒ **θ ∝ I** (সম্পূর্ণ ==Linear / Uniform Scale==!)

Step 2 (কেন শুধু DC-তে কাজ করে?):
AC দিলে প্রতি অর্ধ-সাইকেলে I-এর দিক উল্টে যায়; ফলে T_d-ও ধনাত্মক ও ঋণাত্মক হয়। পূর্ণ সাইকেলে গড় টর্ক শূন্য বলে যান্ত্রিক জড়তার কারণে পয়েন্টার ==0== অবস্থানে থাকে।

Step 3 (Swamping Resistor-এর ভূমিকা):
তামার কয়েলের α_Cu ≈ +0.004/°C হওয়ায় তাপমাত্রা বাড়লে রোধ বাড়ে ও মিটার কম পাঠ দেখায়। কয়েলের সিরিজে Manganin-এর (α ≈ 0) একটি **Swamping Resistor** (প্রায় 2–3 × R_coil) দিলে মোট রোধের তাপমাত্রা পরিবর্তন অতি নগণ্য হয়ে যায়।

Step 4 (Shunt R_sh ও Multiplier R_se প্রতিপাদন):
• **Ammeter Shunt (Parallel):** I_m R_m = (I − I_m) R_sh এবং m = [[I|I_m]] হলে:
R_sh = [[I_m R_m|I − I_m]] = ==[[R_m|m − 1]]==
• **Voltmeter Multiplier (Series):** V = I_m (R_m + R_se) এবং m_v = [[V|V_m]] হলে:
R_se = [[V|I_m]] − R_m = ==R_m (m_v − 1)==`
      },
      {
        q: 'Compare PMMC, Moving Iron (MI), Electrodynamometer, and Electrostatic instruments with respect to operating torque, supply type, scale shape, damping, and power consumption. Also derive θ = (I² / 2K)(dL/dθ) for an MI instrument.',
        marks: 15,
        framework: '1. Energy balance derivation dW_e = dW_m + dU for MI torque | 2. Structured 4-instrument comparison across 5+ criteria | 3. State primary industrial application of each.',
        modelAnswer: `Step 1 (Moving Iron টর্ক সমীকরণ প্রতিপাদন):
কয়েলে কারেন্ট I দিলে ক্ষুদ্র সময় dt-তে dθ কৌণিক সরণে ইনপুট বৈদ্যুতিক শক্তি:
dW_e = e I dt = [[d(LI)|dt]] I dt = I² dL + L I dI
সঞ্চিত চৌম্বক শক্তির পরিবর্তন: dU = d([[1|2]] L I²) = [[1|2]] I² dL + L I dI
যান্ত্রিক কাজ: dW_m = T_d dθ = dW_e − dU = [[1|2]] I² dL
অতএব: **T_d = [[1|2]] I² [[dL|dθ]]**
স্প্রিং কন্ট্রোলে T_c = K θ হলে স্থির অবস্থায়:
θ = ==[[1|2 K]] I_rms² [[dL|dθ]]==

Step 2 (তুলনামূলক সারণি):
• **PMMC:** T_d = NBAI | শুধু DC | Uniform Linear স্কেল | Eddy Current ড্যাম্পিং | সর্বনিম্ন পাওয়ার (μW) | Precision DC।
• **Moving Iron:** T_d = ½ I² dL/dθ | AC ও DC (RMS) | Cramped Non-uniform স্কেল | Air Friction ড্যাম্পিং | মাঝারি পাওয়ার | সস্তা ও মজবুত প্যানেল মিটার।
• **Electrodynamometer:** T_d = I₁ I₂ dM/dθ | AC ও DC (RMS) | Non-uniform (A/V), Linear (Watt) | Air Friction | বেশি পাওয়ার | Transfer Instrument & Wattmeter।
• **Electrostatic:** T_d = ½ V² dC/dθ | AC ও DC (RMS) | Non-uniform স্কেল | Fluid/Air Friction | নগণ্য পাওয়ার (অসীম R_dc) | High Voltage (kV+)।`
      },
      {
        q: 'What is voltmeter loading effect? A DC series circuit has R_1 = 40 kΩ and R_2 = 60 kΩ across a 200 V source. Calculate the reading of (a) a 1 kΩ/V voltmeter and (b) a 20 kΩ/V voltmeter when both are set to the 0–150 V range to measure voltage across R_2. Compute the percentage error for each.',
        marks: 10,
        framework: '1. Define loading effect via R_v ∥ R_2 | 2. Find V_true | 3. Compute R_v = S × 150, R_eq, V_read and % error for both meters.',
        modelAnswer: `Step 1 (Loading Effect-এর সংজ্ঞা):
কম সেন্সিটিভিটির (কম রোধ R_v) ভোল্টমিটার কোনো উচ্চ-রোধী সার্কিটের সমান্তরালে যুক্ত করলে ওই শাখার সমতুল্য রোধ কমে যায় এবং অতিরিক্ত কারেন্ট ভোল্টমিটার দিয়ে প্রবাহিত হয় — ফলে প্রকৃত ভোল্টেজের চেয়ে কম পাঠ আসে। একেই **Voltmeter Loading Effect** বলে।

Step 2 (True Voltage across R_2):
V_true = 200 × [[60|40 + 60]] = ==120.00 V==

Step 3 (Case a: S_1 = 1 kΩ/V, Range = 150 V):
R_v1 = 1 × 150 = 150 kΩ
R_eq1 = [[60 × 150|60 + 150]] = [[9000|210]] = 42.857 kΩ
V_read1 = 200 × [[42.857|40 + 42.857]] = ==103.45 V==
% Error_1 = [[103.45 − 120|120]] × 100% = ==−13.79%==

Step 4 (Case b: S_2 = 20 kΩ/V, Range = 150 V):
R_v2 = 20 × 150 = 3000 kΩ = 3 MΩ
R_eq2 = [[60 × 3000|60 + 3000]] = [[180000|3060]] = 58.824 kΩ
V_read2 = 200 × [[58.824|40 + 58.824]] = ==119.05 V==
% Error_2 = [[119.05 − 120|120]] × 100% = ==−0.79%==

উপসংহার: 20 kΩ/V ভোল্টমিটারে লোডিং ত্রুটি 17 গুণেরও বেশি কমে যায়!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Wattmeter, Two-Wattmeter Method, 1-Phase Induction Energy Meter, CT & PT
  // =========================================================================
  {
    id: 'eee-ms-ch2-wattmeter-energy-ctpt',
    title: 'Chapter 2: Electrodynamometer Wattmeter, Two-Wattmeter Method, Energy Meter, CT & PT',
    textbook: 'A.K. Sawhney (Ch. 10–13) • B.L. Theraja Vol. I (Ch. 25) • BCS Technical EEE 200 Written & PGCB / BPDB / DESCO / DPDC AE',
    basicsBn: 'পাওয়ার সিস্টেম ও শিল্পকারখানায় অ্যাক্টিভ পাওয়ার (kW), শক্তি খরচ (kWh) এবং হাই-ভোল্টেজ/হাই-কারেন্ট সুরক্ষা ও মিটারিংয়ে Electrodynamometer Wattmeter, Two-Wattmeter Method, Induction Energy Meter এবং Instrument Transformers (CT ও PT) অপরিহার্য। ওয়াটমিটারের প্রেশার কয়েল (PC)-এর ক্ষুদ্র ইন্ডাক্ট্যান্সের কারণে লো-পাওয়ার-ফ্যাক্টর (LPF) লোডে বিশাল শতাংশ ত্রুটি (`%Error = tan φ · tan β × 100%`) ঘটে। ৩-ফেজ লোডের পাওয়ার মাপতে মাত্র ২টি ওয়াটমিটারেই (W₁ + W₂) কাজ হয় এবং W₂-এর চিহ্ন দেখে সরাসরি cos φ বোঝা যায়। আর সাবস্টেশনের সবচেয়ে আলোচিত নিরাপত্তা নিয়ম: চালু অবস্থায় **CT-এর Secondary কখনোই Open করা যাবে না**, কারণ অতিরিক্ত ফ্লাক্সে কোর স্যাচুরেট হয়ে বিপজ্জনক উচ্চ ভোল্টেজ ও অগ্নিকাণ্ড ঘটায়! BCS, BUET, PGCB, BPDB ও DESCO AE পরীক্ষায় প্রতি বছর এই অধ্যায় থেকে একাধিক গাণিতিক ও কনসেপচুয়াল প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Electrodynamometer Wattmeter: Construction, Torque Equation & LPF Wattmeter',
        body: 'Electrodynamometer Wattmeter সরাসরি AC ও DC সার্কিটে গড় অ্যাক্টিভ পাওয়ার (**P = V I cos φ**) পরিমাপ করে। এতে দুটি Fixed Current Coil (CC) এবং একটি Moving Pressure/Potential Coil (PC) থাকে।',
        diagram: 'fig-ms-watt-energy',
        bullets: [
          'Current Coil (CC) ও Pressure Coil (PC): **CC** মোটা তার ও কম পাকসংখ্যার (নিম্ন রোধ), লোডের সাথে **Series**-এ যুক্ত থাকে (লোড কারেন্ট I বহন করে)। **PC** সরু তার ও বেশি পাকসংখ্যার, উচ্চ অ-ইন্ডাক্টিভ সিরিজ রোধ R_s-সহ সাপ্লাইয়ের সাথে **Parallel**-এ যুক্ত থাকে (I_p ≈ V/R_p)।',
          'টর্ক ও রৈখিক স্কেল: তাৎক্ষণিক টর্ক **T_i = i_c i_p [[dM|dθ]]**। যান্ত্রিক জড়তার কারণে পয়েন্টার গড় টর্কে স্থির হয়: **T_avg = [[V I|R_p]] cos φ [[dM|dθ]]**। স্প্রিং কন্ট্রোলে (T_c = K θ), dM/dθ ধ্রুব হলে **θ ∝ V I cos φ = P** — তাই ওয়াটমিটারের স্কেল সম্পূর্ণ **Uniform / Linear**!',
          'সংযোগের দুটি পদ্ধতি (MC-Side vs LC-Side): PC যদি CC-এর পরে (লোড সাইডে) যুক্ত থাকে তবে ওয়াটমিটার লোড পাওয়ারের সাথে **PC-এর পাওয়ার লস (V²/R_p)** মাপে (ছোট কারেন্ট, উচ্চ ভোল্টেজের লোডে উত্তম)। আর PC যদি সাপ্লাই সাইডে থাকে তবে **CC-এর পাওয়ার লস (I² R_c)** মাপে (বড় কারেন্ট, কম ভোল্টেজের লোডে উত্তম)।',
          'LPF (Low Power Factor) Wattmeter-এর বিশেষ নকশা: ট্রান্সফরমার ওপেন-সার্কিট টেস্টের মতো **cos φ ≤ 0.2** লোডে সাধারণ ওয়াটমিটারে ডিফ্লেকশন অতি ক্ষুদ্র হয় এবং ত্রুটি বেড়ে যায়। তাই LPF ওয়াটমিটারে: (১) **Compensating Coil** (CC-এর সাথে বিপরীত দিকে পেঁচানো PC-র সমান পাকসংখ্যা — CC-তে প্রবাহিত I_p লস বাতিল করে), (২) **PC রোধ কম** ও নরম স্প্রিং (কম T_c) ব্যবহার করে বড় ডিফ্লেকশন নিশ্চিত করা হয়, এবং (৩) **Capacitive Compensation** দিয়ে β ≈ 0 করা হয়।',
          'সাধারণ রেটিং ও নিরাপত্তা: ওয়াটমিটার কখনো কেবল পাওয়ার (W) দেখে নির্বাচন করা হয় না — অবশ্যই তার **Voltage rating** ও **Current rating** (VA) আলাদাভাবে মেনে চলতে হয়; নতুবা লো পাওয়ার ফ্যাক্টরে কম ওয়াট দেখিয়েও কয়েল পুড়ে যেতে পারে!',
          'M ও L-এর প্রভাব: যেহেতু এয়ার-কোরড, তাই কোনো Hysteresis ও Eddy Current লস নেই; তবে বাহ্যিক চুম্বকক্ষেত্র থেকে বাঁচাতে Shielding ও Astatic কয়েল প্রয়োজন।'
        ]
      },
      {
        heading: 'Pressure Coil Inductance Error & Correction Factor in Wattmeter',
        body: 'আদর্শ ওয়াটমিটারের প্রেশার কয়েল সম্পূর্ণ রেজিস্টিভ (β = 0°) হওয়া উচিত। কিন্তু বাস্তবে কয়েলের নিজস্ব ক্ষুদ্র ইন্ডাক্ট্যান্স (L_p)-এর কারণে প্রেশার কয়েল কারেন্ট I_p, ভোল্টেজ V থেকে একটি ক্ষুদ্র কোণ **β = tan⁻¹(ω L_p / R_p)** পিছিয়ে থাকে!',
        bullets: [
          'Lagging PF লোডে প্রকৃত বনাম পরিমাপিত পাঠ: লোড কারেন্ট V থেকে φ পিছিয়ে এবং I_p পিছিয়ে β। সুতরাং দুজনের মধ্যবর্তী কোণ কমে হয়ে যায় **(φ − β)**! ফলে **W_actual = [[V I|1]] cos φ**, কিন্তু **W_indicated = [[V I|1]] cos(φ − β) × [[1|sec β]] = V I cos β cos(φ − β)**।',
          'Correction Factor (K_c): প্রকৃত পাওয়ার পেতে পরিমাপিত পাঠকে গুণ করতে হয়: **W_true = [[cos φ|cos β cos(φ − β)]] × W_indicated** (এখানে cos(φ − β) > cos φ বলে Lagging PF-এ ওয়াটমিটার **বেশি পাঠ** দেখায়!)।',
          'Percentage Error সূত্র (Lagging PF): **% Error = [[W_ind − W_true|W_true]] × 100% = + tan φ · tan β × 100%** (যেখানে tan β = [[ω L_p|R_p]])। খেয়াল করো: **φ → 90°** (অতি লো PF) হলে tan φ → ∞, ফলে সামান্য β থাকলেও বিশাল শতাংশ ত্রুটি ঘটে!',
          'Leading PF লোডে প্রভাব: লোড কারেন্ট V থেকে φ এগিয়ে এবং I_p পিছিয়ে β — ফলে মধ্যবর্তী কোণ বেড়ে হয় **(φ + β)**। তাই Leading PF-এ ওয়াটমিটার **কম পাঠ (under-reads)** দেখায় এবং **% Error = − tan φ · tan β × 100%**।',
          'কেন ত্রুটি কমাতে শান্ট ক্যাপাসিটর?: প্রেশার কয়েলের সিরিজ রোধ R_s-এর সমান্তরালে একটি ক্ষুদ্র ক্যাপাসিটর **C = [[L_p|R_s²]]** (বা ≈ 0.41 L_p/R_s²; সঠিকভাবে R_p সমীকরণে ω²LC ≪ 1 হলে **C ≈ [[L_p|r²]]**, যেখানে r = সিরিজ রোধ) যুক্ত করলে মোট ফেজ কোণ β ≈ 0 হয়ে যায়!',
          'Unity PF-এ ত্রুটি: cos φ = 1 (φ = 0°) হলে tan φ = 0 ⇒ **% Error ≈ 0** (প্রায় শূন্য — কেবল cos²β ফ্যাক্টর থাকে, যা ক্ষুদ্র β-এর জন্য ≈ 1)।'
        ]
      },
      {
        heading: 'Three-Phase Power Measurement: Two-Wattmeter Method & Power Factor Analysis',
        body: 'Blondel’s Theorem অনুসারে, n-তারের সিস্টেমে মোট পাওয়ার মাপতে (n − 1) টি ওয়াটমিটার লাগে। তাই ৩-ফেজ ৩-তারের সিস্টেমে (ব্যালেন্সড বা আনব্যালেন্সড উভয়ই, স্টার বা ডেল্টা উভয়ই!) মাত্র **২টি ওয়াটমিটার** দিয়েই মোট অ্যাক্টিভ পাওয়ার পরিমাপ করা যায়।',
        bullets: [
          'Two-Wattmeter সমীকরণ (Balanced Lagging Load): **W₁ = V_L I_L cos(30° − φ)** এবং **W₂ = V_L I_L cos(30° + φ)**। (Leading PF হলে W₁ ও W₂-এর মান পরস্পর অদলবদল করে।)',
          'মোট অ্যাক্টিভ ও রিঅ্যাক্টিভ পাওয়ার: **P = W₁ + W₂ = √3 V_L I_L cos φ** (ব্যালেন্সড ও আনব্যালেন্সড উভয়ের জন্য সত্য!), এবং **Q = √3 (W₁ − W₂) = √3 V_L I_L sin φ** (কেবল ব্যালেন্সড সাইনুসয়েডাল লোডের জন্য!)।',
          'পাওয়ার ফ্যাক্টর সূত্র: **tan φ = √3 [[W₁ − W₂|W₁ + W₂]]** এবং **cos φ = cos[tan⁻¹(√3 [[W₁ − W₂|W₁ + W₂]])]**। এটি BCS ও BUET-এর সবচেয়ে জনপ্রিয় শর্টকাট সূত্র!',
          'বিশেষ ৫টি পাওয়ার ফ্যাক্টর কেস (মুখস্থ রাখো!): (১) **φ = 0° (cos φ = 1):** W₁ = W₂ (উভয় ধনাত্মক, সমান); (২) **φ = 30° (cos φ = 0.866):** W₁ = 2 W₂ (বা W₂ = W₁/2); (৩) **φ = 60° (cos φ = 0.5):** W₂ = 0 (একাই W₁ পুরো পাওয়ার মাপে!); (৪) **60° < φ < 90° (cos φ < 0.5):** W₂ ঋণাত্মক (PC বা CC সংযোগ উল্টিয়ে পাঠ নিয়ে বিয়োগ করতে হয়!); (৫) **φ = 90° (cos φ = 0):** W₁ = −W₂ (মোট পাওয়ার P = 0)।',
          'কখন Two-Wattmeter কাজ করে না?: **৩-ফেজ ৪-তারের আনব্যালেন্সড সিস্টেমে** যদি নিউট্রালে কারেন্ট প্রবাহিত হয় (I_N ≠ 0), তবে ২টি ওয়াটমিটার যথেষ্ট নয় — Blondel’s Theorem অনুযায়ী **৩টি ওয়াটমিটার** লাগে!',
          'One-Wattmeter Method: কেবল সম্পূর্ণ ব্যালেন্সড লোডের জন্য একটি ওয়াটমিটারের PC পর্যায়ক্রমে বাকি দুটি ফেজে সংযোগ দিয়ে W₁ ও W₂ নিয়ে P = W₁ + W₂ পাওয়া যায়।'
        ]
      },
      {
        heading: 'Single-Phase Induction-Type Energy Meter: Working, Adjustments & Errors',
        body: 'বাসাবাড়ি ও শিল্পকারখানায় ব্যবহৃত অ্যানালগ kWh মিটার হলো Single-Phase Induction-Type Energy Meter। এটি মূলত একটি অ্যাবসলিউট ইনটিগ্রেটিং ইনস্ট্রুমেন্ট (**Energy = ∫ V I cos φ dt**)।',
        bullets: [
          '৪টি মূল সিস্টেম: (১) **Driving System** — দুটি ইলেক্ট্রোম্যাগনেট: **Shunt Magnet** (উপরে, সরু তার ও বেশি পাক, সাপ্লাই ভোল্টেজের সমান্তরালে, উচ্চ ইন্ডাক্টিভ) ও **Series Magnet** (নিচে, মোটা তার ও কম পাক, লোডের সিরিজে); (২) **Moving System** — হালকা অ্যালুমিনিয়াম ডিস্ক; (৩) **Braking System** — স্থায়ী চুম্বক (Brake Magnet) দ্বারা Eddy Current ব্রেকিং; (৪) **Registering System** — গিয়ার ট্রেন ও ডায়াল/কাউন্টার (kWh)।',
          'টর্ক ও ঘূর্ণন সংখ্যা: Driving torque **T_d ∝ Φ_sh Φ_se sin α**। Lag adjustment-এর মাধ্যমে Shunt ফ্লাক্স Φ_sh-কে ভোল্টেজ V থেকে ঠিক **90° পিছিয়ে** (Δ = 90°) আনা হলে α = 90° − φ ⇒ sin α = cos φ ⇒ **T_d ∝ V I cos φ = P**! ব্রেকিং টর্ক **T_b ∝ N** (ডিস্কের গতি)। স্থির গতিতে T_d = T_b ⇒ **N ∝ P** ⇒ মোট ঘূর্ণন সংখ্যা **ΣN ∝ ∫ P dt = Energy (kWh)**!',
          'Lag Adjustment (90° Phase Shift): Shunt ম্যাগনেটের কেন্দ্রীয় লিম্বে একটি সামঞ্জস্যযোগ্য তামার **Shading Band / Lag Coil** বসানো থাকে। এতে প্ররোচিত এডি কারেন্টের ফলে Φ_sh ঠিক 90° lag করে — ফলে লো পাওয়ার ফ্যাক্টরেও সঠিক kWh মাপে!',
          'Creeping Error ও Anti-Creep Holes: কোনো লোড কারেন্ট না থাকলেও (**I = 0**) শুধু শান্ট ম্যাগনেট এক্সাইটেড থাকলে অতিরিক্ত ঘর্ষণ-ক্ষতিপূরণ (over-compensation for friction), কম্পন বা অতিরিক্ত ভোল্টেজের কারণে ডিস্ক ধীরে ধীরে ঘুরতে থাকে — একেই **Creeping** বলে! এর সমাধানে ডিস্কের কেন্দ্রের বিপরীত দিকে **২টি ব্যাসীয় ছিদ্র (Anti-creep holes)** করা হয়; ছিদ্রটি শান্ট ম্যাগনেটের নিচে এলে ডিস্কে টর্ক বিকৃত হয়ে ঘূর্ণন থেমে যায়।',
          'Friction / Light-Load Adjustment: হালকা লোডে বিয়ারিং ঘর্ষণ কাটাতে শান্ট ম্যাগনেটের নিচে একটি ছোট **Shading Loop** লাগানো থাকে যা সামান্য ফরওয়ার্ড টর্ক সরবরাহ করে।',
          'Meter Constant (K_m): প্রতি 1 kWh শক্তি খরচে ডিস্ক যতবার ঘোরে (rev/kWh)। **% Error = [[Measured Energy − True Energy|True Energy]] × 100%** (যদি N_obs > N_true হয় তবে মিটার **Fast** চলে — ধনাত্মক ত্রুটি; কম হলে **Slow** চলে)।'
        ]
      },
      {
        heading: 'Current Transformer (CT): Principle, Ratios, Errors & Open-Secondary Hazard',
        body: 'উচ্চ AC কারেন্ট (যেমন 100 A থেকে 5000 A) নিরাপদে 5 A বা 1 A-এর স্ট্যান্ডার্ড অ্যামিটার, ওয়াটমিটার ও সুরক্ষা রিলেতে রূপান্তর এবং হাই-ভোল্টেজ থেকে ইলেকট্রিক্যাল আইসোলেশন দিতে **CT** ব্যবহৃত হয়।',
        diagram: 'fig-ms-ct-pt-cro',
        bullets: [
          'গঠন ও অনুপাত: Primary-তে মাত্র ১টি বা কয়েক পাক (মোটা বার/কন্ডাক্টর, লোডের সিরিজে); Secondary-তে বহু পাক (সরু তার, সাধারণত **5 A বা 1 A** রেটেড)। **Nominal Ratio (K_n)** = Rated I_p / Rated I_s; **Turns Ratio (n)** = N_s / N_p; **Actual Transformation Ratio (R)** = I_p / I_s (ম্যাগনেটাইজিং কারেন্ট I_0-এর কারণে R ≠ n!)।',
          'Ratio Error ও Phase-Angle Error (θ): নো-লোড কারেন্ট I_0 = √(I_w² + I_m²)-এর কারণে ত্রুটি ঘটে। আনুমানিক সূত্র (inductive burden δ-তে): **R ≈ n + [[I_w cos δ + I_m sin δ|I_s]]**। **% Ratio Error = [[K_n − R|R]] × 100%**। Phase-angle error (রেডিয়ানে): **θ ≈ [[I_m cos δ − I_w sin δ|n I_s]]** (পাওয়ার ফ্যাক্টর/ওয়াটমিটার পরিমাপে θ অতি গুরুত্বপূর্ণ!)।',
          'ত্রুটি কমানোর উপায়: (১) কম reluctance ও উচ্চ permeability কোর (**CRGO Silicon Steel** বা **Mumetal/Permalloy**) ব্যবহার করে I_m কমানো, (২) কম কোর লস দিয়ে I_w কমানো, (৩) **Turns Compensation** (N_s সামান্য কম রাখা) দিয়ে Ratio Error প্রায় শূন্য করা, (৪) কম VA burden রাখা।',
          'Burden ও Accuracy Class: Secondary-তে সংযুক্ত মিটার/রিলের মোট VA লোডকে **Burden** বলে (যেমন 5 VA, 15 VA বা 30 VA; রেটেড impedance Z_b = VA / I_s²)। Metering CT-এর জন্য Accuracy Class 0.1, 0.2, 0.5 (কম কারেন্টে নিখুঁত, ফল্টে স্যাচুরেট হয়ে মিটার বাঁচায়); Protection CT-এর জন্য 5P10, 5P20 (উচ্চ ফল্ট কারেন্টেও স্যাচুরেট হয় না!)।',
          'কেন চালু অবস্থায় CT-এর Secondary কখনোই Open করা যাবে না?: সাধারণ ট্রান্সফরমারের বিপরীতে CT-এর primary কারেন্ট **লোড দ্বারা নির্ধারিত** (fixed I_p)! Secondary open হলে counter-balancing mmf (**N_s I_s = 0**) সম্পূর্ণ হারিয়ে যায়। ফলে সম্পূর্ণ I_p ম্যাগনেটাইজিং কারেন্ট হয়ে কোরকে **চরমভাবে স্যাচুরেট** করে! এতে ফ্লাক্স ওয়েভের zero-crossing-এ dΦ/dt অতি বিশাল হয়ে Secondary-তে **কয়েক হাজার ভোল্ট (Spike Voltage)** উৎপন্ন হয় — যা অপারেটরের জন্য প্রাণঘাতী, ইনসুলেশন পুড়িয়ে দেয়, কোর অতিরিক্ত গরম হয় এবং স্থায়ী **Residual Magnetism** রেখে দেয়!',
          'নিরাপদ CT রক্ষণাবেক্ষণ: চালু লাইনে CT থেকে মিটার খোলার আগে অবশ্যই **Shorting Link / CT Shorting Block** দিয়ে Secondary শর্ট করে নিতে হবে!'
        ]
      },
      {
        heading: 'Potential Transformer (PT / VT) & Power Extension with CT + PT',
        body: 'উচ্চ AC ভোল্টেজ (যেমন 11 kV, 33 kV, 132 kV, 230 kV বা 400 kV) নিরাপদে স্ট্যান্ডার্ড **110 V** (বা 120 V)-এ নামিয়ে ভোল্টমিটার, ওয়াটমিটার, এনার্জি মিটার ও প্রোটেকশন রিলেতে দিতে **PT (বা VT)** ব্যবহৃত হয়।',
        bullets: [
          'গঠন ও সংযোগ: লাইনের সাথে **Parallel**-এ যুক্ত একটি অত্যন্ত নিখুঁত স্টেপ-ডাউন ট্রান্সফরমার। Primary-তে বহু পাক (রেটেড লাইন ভোল্টেজ), Secondary-তে কম পাক (স্ট্যান্ডার্ড **110 V**)।',
          'CT বনাম PT মূল পার্থক্য: **CT** সিরিজে যুক্ত, constant-current (I_p লোড-নির্ভর), Secondary কখনোই **Open** রাখা যাবে না; **PT** সমান্তরালে যুক্ত, constant-voltage (V_p লাইন-নির্ভর), Secondary কখনোই **Short** করা যাবে না (নতুবা অতিরিক্ত কারেন্টে PT পুড়ে যাবে — তাই Secondary-তে ফিউজ/MCB থাকে!)।',
          'PT-এর Ratio ও Phase-Angle Error: কম ওয়াইন্ডিং রোধ ও কম লিকেজ রিঅ্যাক্ট্যান্স রেখে ও কম burden-এ চালিয়ে ত্রুটি কমানো হয়। **% Ratio Error = [[K_n − R|R]] × 100%** (যেখানে K_n = Nominal V_p/V_s, R = Actual V_p/V_s)।',
          'Capacitive Voltage Transformer (CVT): 132 kV ও তার উপরের EHV/UHV সাবস্টেশনে সাধারণ Wound PT অত্যন্ত ব্যয়বহুল হয়। তাই **Capacitive Potential Divider + ছোট Auxiliary PT + Tuning Inductor** নিয়ে গঠিত **CVT** ব্যবহৃত হয় — এটি একই সাথে PLCC (Power Line Carrier Communication) কাপলিং ক্যাপাসিটর হিসেবেও কাজ করে!',
          'CT + PT দিয়ে হাই-ভোল্টেজ পাওয়ার ও এনার্জি হিসাব: প্রকৃত পাওয়ার **P_true = (CT Ratio) × (PT Ratio) × W_meter** (যেমন 400/5 CT ও 11000/110 PT হলে Multiplying Factor = 80 × 100 = **8000**!)।',
          'Phase-Angle Error-এর ওয়াটমিটারে প্রভাব: CT ও PT-র সম্মিলিত ফেজ ত্রুটি যদি লোডের φ-কে কমায় (lagging load), তবে ওয়াটমিটারের পাঠে বড় ত্রুটি ঘটে — তাই হাই-ভোল্টেজ এনার্জি বিলিংয়ে Class 0.2/0.5 CT/PT বাধ্যতামূলক।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Two-Wattmeter Method Power Factor & Reading Matrix (Balanced 3-Phase Load)',
        headers: ['Phase Angle φ', 'Power Factor (cos φ)', 'Relation of W₁ & W₂', 'Sign of W₁', 'Sign of W₂', 'Load Nature'],
        rows: [
          ['0°', '1.000 (Unity)', 'W₁ = W₂ = P/2', 'Positive (+)', 'Positive (+)', 'Purely Resistive'],
          ['30°', '0.866 Lag', 'W₁ = 2 W₂ (W₂ = P/3)', 'Positive (+)', 'Positive (+)', 'Light Inductive'],
          ['45°', '0.707 Lag', 'W₁ = 3.732 W₂', 'Positive (+)', 'Positive (+)', 'Moderate Inductive'],
          ['60°', '0.500 Lag', 'W₂ = 0, W₁ = P', 'Positive (+)', 'Zero (0)', 'Heavy Inductive'],
          ['75°', '0.259 Lag', 'W₂ = −0.518 W₁', 'Positive (+)', 'Negative (−)', 'Very Low Lag PF'],
          ['90°', '0.000 (Zero)', 'W₁ = −W₂ (P = 0)', 'Positive (+)', 'Negative (−)', 'Purely Inductive'],
          ['−30°', '0.866 Lead', 'W₂ = 2 W₁', 'Positive (+)', 'Positive (+)', 'Light Capacitive'],
          ['−60°', '0.500 Lead', 'W₁ = 0, W₂ = P', 'Zero (0)', 'Positive (+)', 'Heavy Capacitive'],
          ['−90°', '0.000 (Zero)', 'W₂ = −W₁ (P = 0)', 'Negative (−)', 'Positive (+)', 'Purely Capacitive']
        ]
      },
      {
        title: 'Table 2.2: Complete Comparison — Current Transformer (CT) vs Potential Transformer (PT) vs Power Transformer',
        headers: ['Parameter', 'Current Transformer (CT)', 'Potential Transformer (PT)', 'Power Transformer'],
        rows: [
          ['Primary Connection', 'In SERIES with line/load', 'In PARALLEL across line', 'Primary energizes load'],
          ['Operating Mode', 'Constant-current (I_p fixed)', 'Constant-voltage (V_p fixed)', 'Variable load current'],
          ['Primary Winding', '1–few heavy turns / bar', 'Many fine turns (HV)', 'V_p-dependent turns'],
          ['Secondary Rating', 'Standard 5 A or 1 A', 'Standard 110 V / 120 V', 'Application-specific'],
          ['Secondary Hazard', 'NEVER OPEN-CIRCUIT! (HV spike)', 'NEVER SHORT-CIRCUIT! (Overcurrent)', 'Avoid short-circuit'],
          ['Normal Flux Density', 'Very low (0.05–0.2 T)', 'Low (0.5–1.0 T)', 'High (1.4–1.7 T)'],
          ['Core Material', 'CRGO / Mumetal / Permalloy', 'CRGO Silicon Steel', 'CRGO Silicon Steel'],
          ['Burden Rating', 'Small (5–30 VA)', 'Small (10–100 VA)', 'Large (kVA to MVA)'],
          ['EHV Alternative', 'SF₆ / Optical CT', 'CVT (Capacitive VT)', 'Auto / Power Transformer']
        ]
      },
      {
        title: 'Table 2.3: Energy Meter Adjustments, Wattmeter Errors & Calibration Checklist',
        headers: ['Adjustment / Error', 'Where Located / Cause', 'Mathematical Condition', 'Symptom if Uncorrected', 'Exact Remedy', 'Exam Frequency'],
        rows: [
          ['PC Inductance Error', 'Wattmeter PC has L_p ≠ 0', '%Err = ±tan φ · tan β × 100%', 'Over-reads (lag), Under-reads (lead)', 'Shunt C across R_s (C ≈ L_p/r²)', 'Very High (BCS/BUET)'],
          ['CC vs PC Loss Error', 'Wattmeter coil connection', 'P_cc = I² R_c, P_pc = V²/R_p', 'Reads slightly > true P', 'Compensating coil (LPF wattmeter)', 'High'],
          ['Lag Adjustment', 'Energy meter Shunt magnet', 'Φ_sh lags V by exactly 90°', 'Wrong kWh at low PF', 'Adjust Cu shading band position', 'Very High'],
          ['Creeping Error', 'No load (I=0), V applied', 'T_friction_comp > static friction', 'Disc rotates slowly at zero load', '2 opposite Anti-creep holes in disc', 'Very High (PGCB/BPDB)'],
          ['Light-Load / Friction', 'Pivot & register gear drag', 'Small constant forward torque', 'Slow meter at 5–10% load', 'Small shading loop under shunt', 'Medium'],
          ['Over-Load / Braking', 'Series magnet self-damping', 'Φ_se² brakes disc at high I', 'Slow meter at heavy load', 'Magnetic shunt on series magnet', 'Medium'],
          ['Temperature Error', 'Al disc resistance rises', 'Lower I_eddy → lower T_brake', 'Disc spins faster in heat', 'Temp-compensating magnetic shunt', 'Medium'],
          ['Voltage / Freq Error', 'V or f deviates from rated', 'Φ_sh ∝ V/f changes', 'Error if V or f fluctuates', 'Proper core design & lag adjust', 'Low–Medium'],
          ['CT Turns Compensation', 'Slightly fewer N_s than K_n', 'R ≈ n + I_0 term → equals K_n', 'Negative ratio error at burden', 'Reduce 1–2 secondary turns', 'High (DESCO/DPDC)']
        ]
      }
    ],
    formulas: [
      {
        name: 'Electrodynamometer Wattmeter Deflection',
        eq: 'T_avg = [[V I cos φ|R_p]] [[dM|dθ]]   |   θ ∝ P = V I cos φ',
        note: 'Uniform linear scale when dM/dθ is constant over the operating range.'
      },
      {
        name: 'Wattmeter PC Inductance Correction Factor',
        eq: 'W_true = [[cos φ|cos β cos(φ − β)]] × W_ind   (Lagging PF)',
        note: 'β = tan⁻¹(ωL_p / R_p) is the lag angle of pressure coil current behind voltage.'
      },
      {
        name: 'Wattmeter PC Inductance Percentage Error',
        eq: '% Error = ± tan φ · tan β × 100%   |   tan β = [[ω L_p|R_p]]',
        note: 'Plus (+) for lagging PF (over-reads); minus (−) for leading PF (under-reads).'
      },
      {
        name: 'Two-Wattmeter Individual Readings (Balanced Lag)',
        eq: 'W₁ = V_L I_L cos(30° − φ)   |   W₂ = V_L I_L cos(30° + φ)',
        note: 'Valid for balanced sinusoidal 3-phase 3-wire loads; swap W₁, W₂ for leading PF.'
      },
      {
        name: 'Two-Wattmeter Total P, Q & Power Factor',
        eq: 'P = W₁ + W₂   |   Q = √3 (W₁ − W₂)   |   tan φ = √3 [[W₁ − W₂|W₁ + W₂]]',
        note: 'P = W₁ + W₂ holds even for unbalanced 3-wire loads (Blondel’s Theorem).'
      },
      {
        name: 'Energy Meter Constant & Percentage Error',
        eq: 'N_true = K_m × [[P × t|3600 × 1000]]   |   % Error = [[N_obs − N_true|N_true]] × 100%',
        note: 'K_m in rev/kWh, P in Watts, t in seconds. Positive error means meter runs FAST.'
      },
      {
        name: 'CT Transformation Ratio (Inductive Burden δ)',
        eq: 'R = [[I_p|I_s]] ≈ n + [[I_w cos δ + I_m sin δ|I_s]]   (n = [[N_s|N_p]])',
        note: 'I_w = core-loss component, I_m = magnetizing component of no-load current I_0.'
      },
      {
        name: 'CT / PT Percentage Ratio Error',
        eq: '% Ratio Error = [[K_n − R|R]] × 100%',
        note: 'K_n = nominal ratio, R = actual ratio. Positive when actual ratio R < K_n.'
      },
      {
        name: 'CT Phase-Angle Error (Radians)',
        eq: 'θ ≈ [[I_m cos δ − I_w sin δ|n I_s]]  rad   |   θ_deg = θ × [[180°|π]]',
        note: 'Positive θ means secondary current reversed leads primary current.'
      },
      {
        name: 'CT Burden Impedance & HV Multiplying Factor',
        eq: 'Z_b = [[VA_burden|I_s²]]   |   P_HV = (CT Ratio) × (PT Ratio) × W_meter',
        note: 'Standard CT secondary = 5 A or 1 A; standard PT secondary = 110 V.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 2.1: Wattmeter Pressure Coil Inductance Error & True Power',
        problem: 'An electrodynamometer wattmeter measures power in a 50 Hz circuit at a lagging power factor of 0.2. Its pressure coil circuit has a total resistance R_p = 5000 Ω and inductance L_p = 40 mH. Find: (a) the phase angle β of the pressure coil, (b) the percentage error in reading, and (c) the true power if the wattmeter indicates 400 W.',
        diagram: 'fig-ms-watt-energy',
        steps: `Given Data:
Frequency, f = 50 Hz ⇒ ω = 2πf = 314.16 rad/s
Pressure coil: R_p = 5000 Ω, L_p = 40 mH = 0.04 H
Load power factor: cos φ = 0.2 (Lagging) ⇒ φ = cos⁻¹(0.2) = 78.463°
Indicated wattmeter power, W_ind = 400 W

Step 1 (Pressure Coil Phase Angle β & tan β):
Formula: tan β = [[ω L_p|R_p]]
X_p = 314.16 × 0.04 = 12.566 Ω
tan β = [[12.566|5000]] = 0.002513
β = tan⁻¹(0.002513) = ==0.144°==

Step 2 (Percentage Error — Lagging PF):
tan φ = tan(78.463°) = [[√(1 − 0.2²)|0.2]] = [[0.9798|0.2]] = 4.8990
Formula: % Error = + tan φ · tan β × 100%
% Error = + 4.8990 × 0.002513 × 100% = ==+1.231%== (ওভার-রিড করে!)

Step 3 (True Power W_true):
W_true = [[W_ind|1 + Error]] = [[400|1 + 0.01231]] = [[400|1.01231]] = ==395.14 W==
(Exact formula check: W_true = 400 × cos(78.463°) / [cos(0.144°) × cos(78.319°)] = ==395.14 W== ✓)

Answer: β = ==0.144°==, % Error = ==+1.23%==, W_true = ==395.14 W==`,
        shortcut: 'দ্রুত পরীক্ষা: cos φ = 0.2 হলে tan φ ≈ 4.9! মাত্র 0.14° ফেজ ত্রুটিও 1.23% পাওয়ার ত্রুটি ঘটায় — আর cos φ = 0.1 হলে ত্রুটি দ্বিগুণ (~2.5%) হয়ে যেত!'
      },
      {
        title: 'Example 2.2: Two-Wattmeter Method — Total Power, Reactive Power & Power Factor (Negative Reading Case)',
        problem: 'Two wattmeters are connected to measure power absorbed by a balanced 3-phase induction motor under light load. W₁ reads +15 kW and W₂ reads +3 kW after reversing its pressure coil connections (so actual W₂ = −3 kW). Find: (a) total active power P, (b) total reactive power Q, (c) power factor cos φ, and (d) line current I_L if V_L = 400 V.',
        steps: `Given Data:
W₁ = +15 kW
W₂ = −3 kW (কারণ প্রেশার কয়েল উল্টিয়ে পাঠ নেওয়া হয়েছে!)
Line voltage, V_L = 400 V

Step 1 (Total Active & Reactive Power):
P = W₁ + W₂ = 15 + (−3) = ==12.0 kW==
Q = √3 (W₁ − W₂) = 1.7321 × [15 − (−3)] = 1.7321 × 18 = ==31.18 kVAR==

Step 2 (Power Factor cos φ):
Formula: tan φ = √3 [[W₁ − W₂|W₁ + W₂]]
tan φ = 1.7321 × [[18|12]] = 1.7321 × 1.5 = 2.5981
φ = tan⁻¹(2.5981) = 68.95°
cos φ = cos(68.95°) = ==0.3592 (Lagging)==
(যাচাই: W₂ ঋণাত্মক হওয়ায় অবশ্যই cos φ < 0.5 হতে হবে — 0.3592 < 0.5 ✓)

Step 3 (Line Current I_L):
P = √3 V_L I_L cos φ ⇒ I_L = [[P|√3 V_L cos φ]]
I_L = [[12000|1.7321 × 400 × 0.3592]] = [[12000|248.86]] = ==48.22 A==

Answer: P = ==12.0 kW==, Q = ==31.18 kVAR==, cos φ = ==0.359 Lag==, I_L = ==48.22 A==`,
        shortcut: 'কুইক চেক: Apparent Power S = √(P² + Q²) = √(12² + 31.18²) = 33.41 kVA ⇒ cos φ = P/S = 12/33.41 = 0.359! এবং I_L = S/(√3 V_L) = 33410/692.8 = 48.22 A।'
      },
      {
        title: 'Example 2.3: 1-Phase Induction Energy Meter Calibration & Speed Error',
        problem: 'A 230 V, 10 A single-phase induction energy meter has a meter constant of 600 rev/kWh. During a test at full load (230 V, 10 A, unity PF), the disc makes 52 revolutions in 120 seconds. Determine (a) the true revolutions expected in 120 s, (b) whether the meter is running fast or slow, and (c) the percentage error.',
        steps: `Given Data:
Test voltage, V = 230 V, Test current, I = 10 A, PF = 1.0
Meter constant, K_m = 600 rev/kWh
Observed revolutions, N_obs = 52 rev in t = 120 s

Step 1 (True Energy Consumed in 120 s):
Power, P = V I cos φ = 230 × 10 × 1 = 2300 W = 2.3 kW
Time in hours, t_hr = [[120|3600]] = [[1|30]] h
E_true = P × t_hr = 2.3 × [[1|30]] = 0.07667 kWh

Step 2 (Expected True Revolutions N_true):
N_true = K_m × E_true = 600 × 0.07667 = ==46.0 rev==

Step 3 (Energy Recorded & Percentage Error):
E_obs = [[N_obs|K_m]] = [[52|600]] = 0.08667 kWh
Formula: % Error = [[N_obs − N_true|N_true]] × 100%
% Error = [[52 − 46|46]] × 100% = [[6|46]] × 100% = ==+13.04%==

Since N_obs (52) > N_true (46), the meter is running ==FAST== (গ্রাহকের বিল 13.04% বেশি উঠছে!).

Answer: N_true = ==46.0 rev==, Status = ==FAST==, % Error = ==+13.04%==`,
        shortcut: 'দ্রুত শর্টকাট: N_true = (600 × 2.3 × 120) / 3600 = 46 rev। মনে রাখো: N_obs > N_true মানে মিটার Fast (+ error); N_obs < N_true মানে Slow (− error)!'
      },
      {
        title: 'Example 2.4: Current Transformer (CT) Ratio Error & Phase-Angle Error Calculation',
        problem: 'A 1000/5 A, 50 Hz current transformer has a bar primary (N_p = 1) and N_s = 198 secondary turns. At rated secondary current I_s = 5 A feeding a purely resistive burden (δ = 0°), the core-loss component of exciting current is I_w = 6 A and the magnetizing component is I_m = 10 A (referred to primary). Calculate: (a) actual ratio R, (b) percentage ratio error, and (c) phase-angle error θ in degrees.',
        diagram: 'fig-ms-ct-pt-cro',
        steps: `Given Data:
Nominal ratio, K_n = [[1000|5]] = 200
Primary turns N_p = 1, Secondary turns N_s = 198 ⇒ Turns ratio n = [[N_s|N_p]] = 198
Secondary current, I_s = 5 A
Burden angle, δ = 0° (Purely resistive ⇒ cos δ = 1, sin δ = 0)
Exciting current components (primary side): I_w = 6 A, I_m = 10 A

Step 1 (Actual Transformation Ratio R):
Formula: R ≈ n + [[I_w cos δ + I_m sin δ|I_s]]
R = 198 + [[6(1) + 10(0)|5]] = 198 + 1.2 = ==199.2==
(লক্ষ্য করো: 2 turns কমিয়ে 198 করায় অর্থাৎ Turns Compensation-এর ফলে R প্রায় 200-এর খুব কাছে চলে এসেছে!)

Step 2 (Percentage Ratio Error):
Formula: % Ratio Error = [[K_n − R|R]] × 100%
% Ratio Error = [[200 − 199.2|199.2]] × 100% = [[0.8|199.2]] × 100% = ==+0.402%==

Step 3 (Phase-Angle Error θ):
Formula: θ ≈ [[I_m cos δ − I_w sin δ|n I_s]] rad
θ = [[10(1) − 6(0)|198 × 5]] = [[10|990]] = 0.01010 rad
θ_deg = 0.01010 × [[180°|π]] = ==+0.579°==

Answer: R = ==199.2==, % Ratio Error = ==+0.402%==, θ = ==+0.579°==`,
        shortcut: 'যদি δ = 0° হয় তবে Ratio Error শুধু I_w-এর উপর এবং Phase-Angle Error শুধু I_m-এর উপর নির্ভর করে! এটি খুব প্রিয় BUET/PGCB প্রশ্ন!'
      },
      {
        title: 'Example 2.5: 3-Phase HV Substation Power Measurement Using CT & PT + Burden Sizing',
        problem: 'A balanced 3-phase 33 kV feeder is metered by two wattmeters connected through CTs of ratio 400/5 A and PTs of ratio 33,000/110 V. The wattmeters indicate W₁ = 420 W and W₂ = 210 W. Find: (a) total feeder active power P in MW, (b) feeder power factor cos φ, (c) line current I_L on the 33 kV side, and (d) maximum ohmic burden allowed per CT if rated burden is 15 VA at 5 A.',
        steps: `Given Data:
CT Ratio = [[400|5]] = 80
PT Ratio = [[33000|110]] = 300
Meter readings: W₁ = 420 W, W₂ = 210 W
CT rated burden = 15 VA at I_s = 5 A

Step 1 (Overall Multiplying Factor & True Feeder Power):
Multiplying Factor, MF = CT Ratio × PT Ratio = 80 × 300 = 24,000
Meter total power: P_meter = W₁ + W₂ = 420 + 210 = 630 W
True feeder active power: P = 630 × 24,000 = 15,120,000 W = ==15.12 MW==

Step 2 (Feeder Power Factor cos φ):
দেখো W₁ = 420 W = 2 × 210 W = 2 W₂!
Formula: tan φ = √3 [[420 − 210|420 + 210]] = √3 × [[210|630]] = [[√3|3]] = [[1|√3]]
φ = tan⁻¹([[1|√3]]) = 30° ⇒ cos φ = cos 30° = ==0.866 (Lagging)==

Step 3 (33 kV Line Current I_L):
P = √3 V_L I_L cos φ
I_L = [[15.12 × 10⁶|1.7321 × 33000 × 0.8660]] = [[15.12 × 10⁶|49,500]] = ==305.45 A==

Step 4 (Maximum CT Burden Impedance Z_b):
Formula: Z_b = [[VA|I_s²]] = [[15|5²]] = [[15|25]] = ==0.60 Ω==

Answer: P = ==15.12 MW==, cos φ = ==0.866 Lag==, I_L = ==305.45 A==, Z_b = ==0.60 Ω==`,
        shortcut: 'দ্রুত চেক: W₁ = 2 W₂ দেখেই মনে রাখো φ = 30° এবং cos φ = 0.866! আর 15 VA, 5 A CT-র সর্বোচ্চ impedance = 15/25 = 0.6 Ω (1 A CT হলে 15/1 = 15 Ω হতো — তাই দূরপাল্লার সাবস্টেশনে 1 A CT ব্যবহৃত হয়!)।'
      }
    ],
    setterTraps: [
      'Two-Wattmeter ঋণাত্মক পাঠ ফাঁদ: "একটি ওয়াটমিটার শূন্য পাঠ দেখায়" মানে PF = 0.5 (φ = 60°)। আর "একটি ওয়াটমিটারের প্রেশার কয়েল উল্টিয়ে পাঠ নেওয়া হয়েছে" মানে W₂ মানটি অবশ্যই ঋণাত্মক (−) ধরতে হবে; নতুবা P = W₁ + W₂ ও tan φ দুটোই সম্পূর্ণ ভুল হবে!',
      'Wattmeter Inductance Error চিহ্ন ফাঁদ: Lagging PF লোডে ওয়াটমিটার বেশি পাঠ দেয় (+ tan φ · tan β × 100%), আর Leading PF লোডে কম পাঠ দেয় (− tan φ · tan β × 100%)! প্রকৃত পাওয়ার বের করতে ওভার-রিডিং হলে W_ind / (1 + err) করবে।',
      'CT Open Secondary vs PT Short Secondary ফাঁদ: চালু অবস্থায় CT-এর Secondary কখনোই Open করা যাবে না (প্রাণঘাতী HV স্পাইক ও কোর স্যাচুরেশন!), কিন্তু PT-এর Secondary কখনোই Short করা যাবে না (অতিরিক্ত শর্ট-সার্কিট কারেন্টে PT পুড়ে যাবে!)।',
      'Energy Meter Creeping বনাম Lag Adjustment ফাঁদ: লোড না থাকা অবস্থায় ডিস্ক ঘোরা হলো Creeping Error (সমাধান: ডিস্কে ২টি Anti-creep hole); আর লো PF-এ ভুল kWh মাপা হলো Phase Error (সমাধান: শান্ট ম্যাগনেটে Shading Band দিয়ে Lag Adjustment 90° করা)।',
      'CT-তে 1 A বনাম 5 A Secondary পছন্দ ফাঁদ: দীর্ঘ কন্ট্রোল কেবল (Long lead length)-যুক্ত 132/230/400 kV সাবস্টেশনে 5 A-এর পরিবর্তে 1 A CT ব্যবহার করা হয় — কারণ কেবল লস I²R ২৫ গুণ কমে যায়!',
      'Two-Wattmeter সীমাবদ্ধতা ফাঁদ: P = W₁ + W₂ সূত্রটি ৩-ফেজ ৩-তারের আনব্যালেন্সড লোডেও সত্য, কিন্তু Q = √3(W₁ − W₂) এবং tan φ = √3(W₁ − W₂)/(W₁ + W₂) কেবল **Balanced** সাইনুসয়েডাল লোডের জন্যই সত্য!'
    ],
    uncommonFramework: 'পাওয়ার, এনার্জি ও ইনস্ট্রুমেন্ট ট্রান্সফরমার সমস্যার ৩-ধাপ সমাধান কৌশল: (১) ওয়াটমিটার হলে আগে cos φ-এর অবস্থান দেখো — Lagging নাকি Leading, আর একক ফেজ (β এরর) নাকি ৩-ফেজ Two-Wattmeter (W₂ ঋণাত্মক কিনা চেক করো); (২) Energy Meter হলে E_true (kWh) = P(kW) × t(sec)/3600 বের করে N_true = K_m × E_true-এর সাথে N_obs তুলনা করো (বেশি হলে Fast); (৩) CT/PT হলে সর্বদা Nominal Ratio K_n, Turns Ratio n ও Actual Ratio R আলাদা লেখো, এবং HV পাওয়ার মাপতে MF = CT Ratio × PT Ratio গুণ করতে ভুলো না।',
    mcqs: [
      {
        q: 'In an electrodynamometer wattmeter, the moving coil is always used as the:',
        options: ['Current coil', 'Pressure (potential) coil', 'Compensating coil', 'Shading coil'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'মুভিং কয়েল হালকা হতে হয় বলে সরু তারের ==Pressure coil== কে moving coil এবং মোটা তারের Current coil-কে fixed coil হিসেবে ব্যবহার করা হয়।'
      },
      {
        q: 'If a wattmeter pressure coil has inductance L_p and total resistance R_p, the percentage error at lagging power factor angle φ is:',
        options: ['+tan φ · tan β × 100%', '−tan φ · tan β × 100%', '+sin φ · sin β × 100%', '+cos φ · tan β × 100%'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Lagging PF লোডে I_p ও I-এর মধ্যবর্তী কোণ (φ − β) কমে যায় বলে ওয়াটমিটার বেশি পাঠ দেখায়: % Error = ==+tan φ · tan β × 100%== (যেখানে tan β = ωL_p/R_p)।'
      },
      {
        q: 'A wattmeter reads high on a lagging power factor load and reads low on a leading power factor load due to:',
        options: [
          'Eddy current loss in core',
          'Inductance of the pressure coil',
          'Friction in jewel bearings',
          'Resistance of the current coil'
        ],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: '==Inductance of the pressure coil==-এর কারণে I_p ভোল্টেজ থেকে ক্ষুদ্র কোণ β পিছিয়ে থাকে — ফলে lagging লোডে over-read ও leading লোডে under-read করে।'
      },
      {
        q: 'An LPF (Low Power Factor) wattmeter includes a compensating coil primarily to eliminate the error caused by:',
        options: [
          'Current drawn by the pressure coil',
          'Eddy currents in the pointer',
          'Capacitance of the load',
          'Frequency drift'
        ],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'CC-র সাথে বিপরীতমুখী সমান পাকসংখ্যার **Compensating coil** যুক্ত করলে CC দিয়ে প্রবাহিত ==pressure coil current (I_p)==-এর অতিরিক্ত ফ্লাক্স ও লস বাতিল হয়ে যায়।'
      },
      {
        q: 'In the two-wattmeter method of 3-phase power measurement, if one wattmeter reads zero and the other reads positive, the power factor of the balanced load is:',
        options: ['1.0', '0.866', '0.5', '0.0'],
        ans: 2,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'W₂ = V_L I_L cos(30° + φ) = 0 ⇒ 30° + φ = 90° ⇒ φ = 60° ⇒ cos 60° = ==0.5=='
      },
      {
        q: 'In the two-wattmeter method on a balanced load, if W₁ = 2 W₂ (both positive), the load power factor is:',
        options: ['0.5', '0.707', '0.866', '1.0'],
        ans: 2,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'tan φ = √3 [[2 W₂ − W₂|2 W₂ + W₂]] = [[√3|3]] = [[1|√3]] ⇒ φ = 30° ⇒ cos 30° = ==0.866=='
      },
      {
        q: 'When two wattmeters read W₁ = +10 kW and W₂ = −4 kW (reversed connection) for a balanced 3-phase load, the total active power is:',
        options: ['14 kW', '6 kW', '10 kW', '7 kW'],
        ans: 1,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'Formula: P = W₁ + W₂ = 10 + (−4) = ==6 kW== (উল্টিয়ে পাঠ নেওয়া হলে অবশ্যই ঋণাত্মক চিহ্ন ধরতে হয়!)'
      },
      {
        q: 'For measuring power of a 3-phase, 4-wire unbalanced load using Blondel’s theorem, the minimum number of wattmeters required is:',
        options: ['1', '2', '3', '4'],
        ans: 2,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Blondel’s theorem অনুযায়ী n-তারের সিস্টেমে (n − 1) টি ওয়াটমিটার লাগে। তাই ৪-তারের আনব্যালেন্সড সিস্টেমে 4 − 1 = ==3== টি ওয়াটমিটার আবশ্যক।'
      },
      {
        q: 'In the two-wattmeter method, the reactive power Q of a balanced sinusoidal 3-phase load is given by:',
        options: ['W₁ + W₂', 'W₁ − W₂', '√3 (W₁ − W₂)', '(W₁ − W₂) / √3'],
        ans: 2,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'W₁ − W₂ = V_L I_L sin φ ⇒ Q = √3 V_L I_L sin φ = ==√3 (W₁ − W₂)=='
      },
      {
        q: 'In a single-phase induction-type energy meter, creeping error is prevented by:',
        options: [
          'Adding a heavy brake magnet',
          'Drilling two diametrically opposite holes in the aluminium disc',
          'Increasing shunt coil turns',
          'Connecting a capacitor in parallel with series coil'
        ],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'নো-লোডে ডিস্ক ঘোরা (Creeping) বন্ধ করতে অ্যালুমিনিয়াম ডিস্কের ব্যাসীয় বিপরীত পাশে ==২টি ছিদ্র (anti-creep holes)== করা হয়।'
      },
      {
        q: 'In a 1-phase induction energy meter, lag adjustment is performed so that the shunt magnet flux Φ_sh lags the supply voltage V by:',
        options: ['0°', '45°', '90°', '180°'],
        ans: 2,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Shading band সমন্বয় করে Φ_sh-কে ভোল্টেজ V থেকে ঠিক ==90°== পিছিয়ে আনলে ড্রাইভিং টর্ক T_d ∝ V I cos φ (প্রকৃত পাওয়ার) হয়।'
      },
      {
        q: 'A 1-phase energy meter has a constant of 1200 rev/kWh. If a 2 kW purely resistive load operates for 30 minutes, the expected revolutions are:',
        options: ['600', '1200', '2400', '1800'],
        ans: 1,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'Energy = P × t = 2 kW × 0.5 h = 1.0 kWh\nRevolutions = 1200 rev/kWh × 1.0 kWh = ==1200=='
      },
      {
        q: 'If the permanent brake magnet of an induction energy meter loses some of its magnetic strength due to aging, the meter will:',
        options: ['Stop rotating', 'Run slow', 'Run fast', 'Show negative reading'],
        ans: 2,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'T_b ∝ B_brake² N। ব্রেক চুম্বক দুর্বল হলে ব্রেকিং টর্ক কমে যায় বলে ডিস্ককে একই টর্ক পেতে দ্রুত ঘুরতে হয় — ফলে মিটার ==Run fast== (বেশি বিল দেখায়!)।'
      },
      {
        q: 'Why must the secondary winding of a live Current Transformer (CT) never be left open-circuited?',
        options: [
          'Primary current becomes zero',
          'Core saturates severely producing dangerously high secondary voltage',
          'Meter reads negative power',
          'Primary winding melts instantly'
        ],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'CT-তে I_p লোড দ্বারা স্থির। Secondary open হলে N_s I_s = 0 ⇒ সম্পূর্ণ I_p কোরকে স্যাচুরেট করে এবং ==প্রাণঘাতী উচ্চ ভোল্টেজ স্পাইক== তৈরি করে।'
      },
      {
        q: 'The standard secondary current rating of a CT and secondary voltage rating of a PT are respectively:',
        options: ['5 A (or 1 A) and 110 V', '10 A and 220 V', '5 A and 400 V', '1 A and 230 V'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'আন্তর্জাতিক ও বাংলাদেশ সাবস্টেশন স্ট্যান্ডার্ড অনুযায়ী CT সেকেন্ডারি ==5 A বা 1 A== এবং PT সেকেন্ডারি ==110 V== (অথবা 120 V)।'
      },
      {
        q: 'If a 500/5 A CT has a rated burden of 15 VA, the maximum permissible secondary burden impedance is:',
        options: ['0.3 Ω', '0.6 Ω', '3.0 Ω', '15 Ω'],
        ans: 1,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'Formula: Z_b = [[VA|I_s²]] = [[15|5²]] = [[15|25]] = ==0.6 Ω=='
      },
      {
        q: 'In an HV substation with 200/5 A CT and 11000/110 V PT, a wattmeter reads 350 W. The actual primary power is:',
        options: ['1.4 MW', '1.05 MW', '14 MW', '350 kW'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'CT Ratio = [[200|5]] = 40; PT Ratio = [[11000|110]] = 100\nMF = 40 × 100 = 4000\nP_actual = 350 × 4000 = 1,400,000 W = ==1.4 MW=='
      },
      {
        q: 'For a CT feeding a purely resistive burden (δ = 0°), the phase-angle error θ depends predominantly on:',
        options: ['Core-loss component I_w', 'Magnetizing component I_m', 'Primary voltage V_p', 'Secondary resistance only'],
        ans: 1,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'δ = 0° হলে θ ≈ [[I_m|n I_s]] — তাই Phase-angle error মূলত ==Magnetizing component I_m==-এর ওপর নির্ভর করে (আর Ratio error নির্ভর করে I_w-এর ওপর)।'
      },
      {
        q: 'Why is a 1 A secondary CT preferred over a 5 A secondary CT for long control cable runs in 230 kV substations?',
        options: [
          'Lower insulation voltage',
          'Cable I²R burden loss drops by a factor of 25',
          'Smaller primary turns required',
          'Higher creeping torque'
        ],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'একই কেবল রোধ R_lead-এ 5²/1² = ==25 গুণ কম== I²R বার্ডেন লস হয়; তাই দূরবর্তী কন্ট্রোল রুমের জন্য 1 A CT উত্তম।'
      },
      {
        q: 'For EHV lines (132 kV and above), which voltage transformer is commonly preferred over a wound electromagnetic PT because it also couples PLCC signals?',
        options: ['Bar-type VT', 'Capacitive Voltage Transformer (CVT)', 'Auto-transformer', 'Clamp meter'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: '132 kV+ লাইনে ==CVT (Capacitive Voltage Transformer)== সাশ্রয়ী এবং একই সাথে PLCC কমিউনিকেশনের coupling capacitor হিসেবে কাজ করে।'
      }
    ],
    written: [
      {
        q: 'Derive the expression for the percentage error due to pressure coil inductance in an electrodynamometer wattmeter for both lagging and leading power factor loads. Numerical: A wattmeter reads 600 W at 0.25 lagging PF (50 Hz). If its pressure coil has R_p = 4000 Ω and L_p = 20 mH, find the true power and percentage error.',
        marks: 15,
        diagram: 'fig-ms-watt-energy',
        framework: '1. Phasor angles φ and β = tan⁻¹(ωL_p/R_p) | 2. Derive W_true = [cos φ / (cos β cos(φ−β))] W_ind | 3. Simplify to %Err = ±tan φ tan β × 100% | 4. Solve numerical.',
        modelAnswer: `Step 1 (ত্রুটি সমীকরণ প্রতিপাদন):
ধরা যাক প্রেশার কয়েল কারেন্ট I_p, ভোল্টেজ V থেকে ক্ষুদ্র কোণ β = tan⁻¹([[ω L_p|R_p]]) পিছিয়ে থাকে।
প্রকৃত পাওয়ার: W_true = V I cos φ
কিন্তু lagging PF লোডে I ও I_p-এর মধ্যবর্তী কোণ (φ − β) এবং I_p = [[V cos β|R_p]] হওয়ায় নির্দেশিত পাঠ:
W_ind = V I cos β cos(φ − β)
সুতরাং **W_true = [[cos φ|cos β cos(φ − β)]] × W_ind**
% Error = [[W_ind − W_true|W_true]] × 100% = [[cos β (cos φ cos β + sin φ sin β) − cos φ|cos φ]] × 100%
ক্ষুদ্র β-এর জন্য cos²β ≈ 1 ধরে:
• **Lagging PF:** % Error ≈ ==+ tan φ · tan β × 100%== (Over-reads)
• **Leading PF:** % Error ≈ ==− tan φ · tan β × 100%== (Under-reads)

Step 2 (Numerical Solution):
ω = 2π × 50 = 314.16 rad/s
tan β = [[314.16 × 0.020|4000]] = [[6.2832|4000]] = 0.001571 (β = 0.090°)
cos φ = 0.25 ⇒ φ = 75.522° ⇒ tan φ = 3.8730
% Error = +3.8730 × 0.001571 × 100% = ==+0.608%==
W_true = [[600|1.00608]] = ==596.37 W==`
      },
      {
        q: 'Prove that two wattmeters can measure total active power and power factor of a balanced 3-phase 3-wire lagging load. Show clearly what happens to W₁ and W₂ at cos φ = 1, 0.866, 0.5, < 0.5, and 0.',
        marks: 20,
        framework: '1. Instantaneous power in star load | 2. Derive W₁ = V_L I_L cos(30°−φ), W₂ = V_L I_L cos(30°+φ) | 3. Prove P = W₁+W₂ & tan φ = √3(W₁−W₂)/(W₁+W₂) | 4. Summarize 5 PF cases.',
        modelAnswer: `Step 1 (Star Load-এ দুটি ওয়াটমিটারের তাৎক্ষণিক পাঠ):
ধরা যাক CC ফেজ R ও Y-তে এবং PC যথাক্রমে R–B ও Y–B লাইনের মধ্যে যুক্ত।
তাৎক্ষণিক পাঠের যোগফল:
p_1 + p_2 = i_R (v_R − v_B) + i_Y (v_Y − v_B) = i_R v_R + i_Y v_Y − v_B (i_R + i_Y)
৩-তারের সিস্টেমে i_R + i_Y + i_B = 0 ⇒ −(i_R + i_Y) = i_B
সুতরাং **p_1 + p_2 = v_R i_R + v_Y i_Y + v_B i_B = মোট তাৎক্ষণিক পাওয়ার!** (ব্যালেন্সড ও আনব্যালেন্সড উভয়ের জন্য সত্য!)

Step 2 (Balanced Lagging PF-এ গড় পাঠ):
ফেজর ডায়াগ্রাম থেকে V_RB ও I_R-এর মধ্যবর্তী কোণ (30° − φ), এবং V_YB ও I_Y-এর মধ্যবর্তী কোণ (30° + φ)। তাই:
W₁ = V_L I_L cos(30° − φ),   W₂ = V_L I_L cos(30° + φ)
যোগফল: W₁ + W₂ = V_L I_L [2 cos 30° cos φ] = ==√3 V_L I_L cos φ== = P
বিয়োগফল: W₁ − W₂ = V_L I_L [2 sin 30° sin φ] = V_L I_L sin φ ⇒ Q = ==√3 (W₁ − W₂)==
ভাগফল: **tan φ = ==√3 [[W₁ − W₂|W₁ + W₂]]==**

Step 3 (৫টি বিশেষ Power Factor কেস):
• **cos φ = 1 (φ = 0°):** W₁ = W₂ (সমান ও ধনাত্মক)।
• **cos φ = 0.866 (φ = 30°):** W₁ = 2 W₂।
• **cos φ = 0.5 (φ = 60°):** W₂ = 0, W₁ = P।
• **cos φ < 0.5 (60° < φ < 90°):** W₂ ঋণাত্মক (PC উল্টিয়ে পাঠ নিতে হয়)।
• **cos φ = 0 (φ = 90°):** W₁ = −W₂, P = 0।`
      },
      {
        q: 'Explain the working principle of a single-phase induction-type energy meter. Discuss (i) Lag adjustment, (ii) Creeping error and its prevention, and (iii) Braking magnet action. Also calculate the meter constant error if a 220 V, 5 A meter (K_m = 500 rev/kWh) makes 40 revolutions in 180 s at 0.8 PF.',
        marks: 15,
        diagram: 'fig-ms-watt-energy',
        framework: '1. Shunt/Series flux + eddy current torque T_d ∝ VI cos φ | 2. Lag adjustment 90° | 3. Creeping & anti-creep holes | 4. Brake magnet T_b ∝ N | 5. Solve numerical.',
        modelAnswer: `Step 1 (কার্যপ্রণালী):
Shunt ম্যাগনেট (V) ও Series ম্যাগনেট (I) অ্যালুমিনিয়াম ডিস্কে দুটি ভিন্ন ফেজের ফ্লাক্স তৈরি করে। এডি কারেন্টের পারস্পরিক ক্রিয়ায় ড্রাইভিং টর্ক **T_d ∝ Φ_sh Φ_se sin α** উৎপন্ন হয়। **Lag adjustment** (তামার shading band) দিয়ে Φ_sh-কে ভোল্টেজ V থেকে ঠিক 90° পিছিয়ে নিলে α = 90° − φ ⇒ **T_d ∝ V I cos φ = P** হয়।

Step 2 (Creeping Error ও Braking Magnet):
• **Creeping Error:** লোড কারেন্ট শূন্য (I = 0) থাকা সত্ত্বেও অতিরিক্ত ঘর্ষণ-ক্ষতিপূরণ বা উচ্চ ভোল্টেজের কারণে ডিস্ক ধীরে ঘুরতে থাকে। সমাধানে ডিস্কে বিপরীত পাশে **২টি Anti-creep hole** ছিদ্র করা হয়।
• **Brake Magnet:** স্থায়ী চুম্বকের মাঝে ডিস্ক ঘোরায় এডি কারেন্ট ব্রেকিং টর্ক **T_b ∝ N** তৈরি হয়। স্থির অবস্থায় T_d = T_b ⇒ N ∝ P ⇒ মোট ঘূর্ণন **ΣN ∝ ∫ P dt = Energy (kWh)**।

Step 3 (Numerical Check):
P = 220 × 5 × 0.8 = 880 W = 0.88 kW
E_true (in 180 s) = 0.88 × [[180|3600]] = 0.044 kWh
N_true = 500 × 0.044 = ==22.0 rev==
Observed N_obs = 40 rev
% Error = [[40 − 22|22]] × 100% = ==+81.82% (অত্যন্ত FAST)==`
      },
      {
        q: 'Why must the secondary of a Current Transformer (CT) NEVER be open-circuited while primary is energized? Define Ratio Error, Phase-Angle Error, and Burden of a CT, and compare CT vs PT in key engineering aspects.',
        marks: 10,
        diagram: 'fig-ms-ct-pt-cro',
        framework: '1. Fixed I_p → N_s I_s = 0 → core saturation → huge dΦ/dt spike | 2. Ratio Error, Phase-Angle Error θ & Burden Z_b | 3. CT vs PT comparison table points.',
        modelAnswer: `Step 1 (কেন CT Secondary Open করা যাবে না?):
সাধারণ পাওয়ার ট্রান্সফরমারের বিপরীতে CT-এর primary কারেন্ট **লোড দ্বারা নির্ধারিত** (fixed I_p)। Secondary open করলে ডিম্যাগনেটাইজিং mmf (**N_s I_s = 0**) সম্পূর্ণ বিলুপ্ত হয়। ফলে সমগ্র I_p ম্যাগনেটাইজিং কারেন্ট হিসেবে কোরকে চরমভাবে স্যাচুরেট করে। এতে ফ্লাক্স ওয়েভ flat-topped হয়ে zero-crossing-এ বিশাল dΦ/dt তৈরি করে — যা Secondary-তে **কয়েক হাজার ভোল্ট (Spike)** উৎপন্ন করে (অপারেটরের প্রাণহানি, ইনসুলেশন ফেইলিউর, কোর উত্তপ্ত ও স্থায়ী residual magnetism)।

Step 2 (CT-র মূল সংজ্ঞাসমূহ):
• **Ratio Error:** % Ratio Error = [[K_n − R|R]] × 100% (যেখানে K_n = Nominal Ratio, R = Actual I_p/I_s)।
• **Phase-Angle Error (θ):** রিভার্সড সেকেন্ডারি কারেন্ট ও প্রাইমারি কারেন্টের মধ্যবর্তী ক্ষুদ্র কোণ — θ ≈ [[I_m cos δ − I_w sin δ|n I_s]] rad।
• **Burden:** Secondary-তে যুক্ত মিটার/রিলের মোট VA লোড (Z_b = [[VA|I_s²]])।

Step 3 (CT বনাম PT মূল পার্থক্য):
• CT সিরিজে যুক্ত (constant-current), PT সমান্তরালে যুক্ত (constant-voltage)।
• CT সেকেন্ডারি স্ট্যান্ডার্ড 5 A/1 A (কখনো Open নয়), PT সেকেন্ডারি 110 V (কখনো Short নয়)।`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 3: Resistance Measurement, DC/AC Bridges, CRO & Lissajous Figures, Transducers
  // =========================================================================
  {
    id: 'eee-ms-ch3-bridges-cro-transducers',
    title: 'Chapter 3: Resistance Measurement, DC/AC Bridges, CRO, Lissajous Figures & Transducers',
    textbook: 'A.K. Sawhney (Ch. 14–16, 21, 25) • Helfrick & Cooper (Ch. 5–7, 13) • BCS Technical EEE 200 Written & BUET / PGCB / BPDB / BTCL AE',
    basicsBn: 'সঠিক রেজিস্ট্যান্স, ইন্ডাক্ট্যান্স, ক্যাপাসিট্যান্স ও ফ্রিকোয়েন্সি পরিমাপের সবচেয়ে নিখুঁত পদ্ধতি হলো **Null-Deflection Bridge Network** (যেখানে সোর্স ভোল্টেজের ওঠানামা পাঠকে প্রভাবিত করে না!)। লো রেজিস্ট্যান্স (< 1 Ω) মাপতে লিড ও কন্টাক্ট রোধ দূর করা **Kelvin Double Bridge**, মিডিয়াম (1 Ω–100 kΩ) মাপতে **Wheatstone Bridge**, আর হাই রেজিস্ট্যান্স (> 100 kΩ) মাপতে **Megger / Loss-of-Charge** ব্যবহৃত হয়। AC ব্রিজে (Z₁Z₄ = Z₂Z₃) ম্যাগনিচিউড ও ফেজ উভয় শর্ত পূরণ হয় — Maxwell (1 < Q < 10), Hay (Q > 10), Schering (C ও tan δ), ও Wien (Frequency)। এরপর সিগন্যাল ওয়েভফর্ম, ফ্রিকোয়েন্সি ও ফেজ দেখার জন্য **CRO ও Lissajous Figures**, এবং অ-বৈদ্যুতিক রাশি (সরণ, চাপ, তাপমাত্রা) মাপার জন্য **Transducers** (LVDT, Strain Gauge, RTD, Thermocouple, Thermistor, Piezoelectric) এই অধ্যায়ের প্রাণ।',
    sections: [
      {
        heading: 'Resistance Classification, Wheatstone Bridge & Kelvin Double Bridge',
        body: 'রেজিস্ট্যান্সের মান অনুযায়ী পরিমাপ পদ্ধতি সম্পূর্ণ ভিন্ন — কারণ ক্ষুদ্র রোধে লিড/কন্টাক্ট রোধ এবং অতি-বৃহৎ রোধে সারফেস লিকেজ কারেন্ট প্রধান ত্রুটি তৈরি করে।',
        diagram: 'fig-ms-bridges',
        bullets: [
          'রেজিস্ট্যান্সের ৩টি শ্রেণি: (১) **Low Resistance (< 1 Ω):** আর্মেচার কয়েল, শান্ট, বাসবার — পদ্ধতি: **Kelvin Double Bridge**, Potentiometer, Ammeter-Voltmeter; (২) **Medium Resistance (1 Ω – 100 kΩ):** অধিকাংশ সার্কিট রোধ — পদ্ধতি: **Wheatstone Bridge**, Ohmmeter, Substitution; (৩) **High Resistance (> 100 kΩ):** কেবল ও ট্রান্সফরমার ইনসুলেশন — পদ্ধতি: **Megger (Insulation Tester)**, Loss-of-Charge, Direct Deflection।',
          'Wheatstone Bridge (Medium R): ব্যালেন্স অবস্থায় গ্যালভানোমিটার কারেন্ট I_g = 0 হলে **P · S = Q · R** ⇒ অজানা রোধ **R_x = [[P|Q]] · S**। সর্বোচ্চ সংবেদনশীলতা (Maximum Sensitivity) তখনই পাওয়া যায় যখন ৪টি বাহুর রোধ সমান (**P = Q = R = S**) হয়। সীমাবদ্ধতা: 1 Ω-এর নিচে লিড/কন্টাক্ট রোধ ত্রুটি ঘটায় এবং 100 kΩ-এর উপরে গ্যালভানোমিটারে কারেন্ট অতি ক্ষুদ্র হয়।',
          'Kelvin Double Bridge (Low R < 1 Ω): সাধারণ Wheatstone ব্রিজে লিড ও কন্টাক্ট রোধ r সংযোগে বিশাল ত্রুটি ঘটায়। Kelvin ব্রিজে একটি অতিরিক্ত Ratio Arm জোড়া (p, q) যুক্ত থাকে যেখানে **[[P|Q]] = [[p|q]]** শর্ত পূরণ করলে লিড/ইয়োক রোধ r-এর প্রভাব সমীকরণ থেকে সম্পূর্ণ বাদ পড়ে! ফলে **R_x = [[P|Q]] · S**। (যদি P/Q ≠ p/q হয় তবে ক্ষুদ্র অবশিষ্ট ত্রুটি টার্ম যোগ হয়।)',
          'Loss-of-Charge Method (High R > 100 kΩ): একটি চার্জিত ক্যাপাসিটর C-কে অজানা উচ্চ রোধ R দিয়ে ডিসচার্জ করে ভোল্টেজ V_0 থেকে V-এ নামতে সময় t মাপা হয়। যেহেতু V = V_0 e^(−t / RC), তাই **R = [[t|C ln(V_0 / V)]]**।',
          'Megger ও Guard Terminal: হাই-ভোল্টেজ (সাধারণত **500 V, 1000 V, 2500 V বা 5000 V DC**) হ্যান্ড-ক্র্যাংকড বা ইলেকট্রনিক DC জেনারেটরসহ ক্রস-কয়েল ওহমমিটার। ইনসুলেশনের **Surface Leakage Current** বাইপাস করে কেবল ভলিউম ইনসুলেশন রোধ মাপতে এতে **Guard Terminal** ব্যবহৃত হয়!',
          'হাই রেজিস্ট্যান্স ও কেবল ইনসুলেশন: তাপমাত্রা বাড়লে ইনসুলেশন রোধ **সূচকীয়ভাবে কমে** (R_ins ∝ e^(−kT)) এবং আর্দ্রতায় আরও দ্রুত কমে — তাই মেগার টেস্টে তাপমাত্রা ও আর্দ্রতা রেকর্ড করা বাধ্যতামূলক।'
        ]
      },
      {
        heading: 'AC Bridges (Z₁Z₄ = Z₂Z₃): Maxwell, Hay, Anderson, Owen, Schering & Wien Bridge',
        body: 'AC ব্রিজে গ্যালভানোমিটারের বদলে AC নাল-ডিটেক্টর (হেডফোন, টিউনড অ্যামপ্লিফায়ার বা CRO) ব্যবহৃত হয়। ব্যালেন্স শর্তে **Z₁ Z₄ = Z₂ Z₃** — যাকে বাস্তব (Real) ও কাল্পনিক (Imaginary) অংশ এবং Magnitude (|Z₁||Z₄| = |Z₂||Z₃|) ও Phase (θ₁ + θ₄ = θ₂ + θ₃) শর্তে আলাদা করা হয়।',
        bullets: [
          'Maxwell’s Inductance-Capacitance Bridge (Medium Q: 1 < Q < 10): অজানা কয়েল (R_1, L_1)-কে একটি মানক ক্যাপাসিটর C_4-এর সমান্তরাল R_4 দিয়ে ব্যালেন্স করা হয়। ফলাফল: **R_1 = [[R_2 R_3|R_4]]**, **L_1 = R_2 R_3 C_4**, এবং **Q = ω R_4 C_4**। সুবিধা: সমীকরণ **ফ্রিকোয়েন্সি-নিরপেক্ষ**! অসুবিধা: উচ্চ Q (> 10) হলে R_4 অপ্র্যাকটিক্যালভাবে অনেক বড় (MΩ) হয়ে যায়।',
          'Hay’s Bridge (High Q > 10): Maxwell-এর সমান্তরাল C_4 R_4-এর বদলে **সিরিজে** C_4 R_4 যুক্ত করা হয়। **L_1 = [[R_2 R_3 C_4|1 + ω² C_4² R_4²]]**, **R_1 = [[ω² R_2 R_3 R_4 C_4²|1 + ω² C_4² R_4²]]**, এবং **Q = [[1|ω C_4 R_4]]**। Q > 10 হলে (1 + 1/Q²) ≈ 1 ⇒ **L_1 ≈ R_2 R_3 C_4**! (অসুবিধা: সমীকরণে ω থাকে — ফ্রিকোয়েন্সি-নির্ভর।)',
          'Anderson’s Bridge (Low Q < 1 ও সর্বাধিক নির্ভুল): Maxwell ব্রিজের উন্নত সংস্করণ — এতে স্থির মানক ক্যাপাসিটর দিয়ে অতি-নিম্ন Q (< 1) ও অতি-নিখুঁত ইন্ডাক্ট্যান্স পরিমাপ করা হয়, যদিও ব্যালেন্স সমীকরণ কিছুটা জটিল।',
          'Schering Bridge (Capacitance ও Dielectric Loss / tan δ): হাই-ভোল্টেজ কেবল, বুশিং ও ট্রান্সফরমার তেলের **Capacitance (C_1)** এবং **Dissipation Factor (tan δ)** মাপার বিশ্বমানের ব্রিজ! ফলাফল: **C_1 = C_2 [[R_4|R_3]]**, **R_1 = R_3 [[C_4|C_2]]**, এবং **tan δ = D = ω C_4 R_4** (মনে রাখো: আদর্শ ক্যাপাসিটরে tan δ = 0!)।',
          'Wien Bridge (Frequency ও Harmonic Distortion): দুটি RC নেটওয়ার্ক (একটি সিরিজ, একটি প্যারালাল) দিয়ে তৈরি। ব্যালেন্স শর্তে (R_1 = R_2 = R, C_1 = C_2 = C এবং R_4 = 2 R_3 হলে): **f = [[1|2π R C]]**! এটি **Wien Bridge Oscillator** এবং Audio Frequency Meter-এর মূল ভিত্তি।',
          'Owen’s Bridge ও De Sauty’s Bridge: Owen ব্রিজের মাধ্যমে **বড় মানের ইন্ডাক্ট্যান্স** (ফ্রিকোয়েন্সি-নিরপেক্ষ); আর De Sauty ব্রিজ দিয়ে কেবল আদর্শ/লো-লস ক্যাপাসিটরের তুলনা করা হয়।'
        ]
      },
      {
        heading: 'Cathode Ray Oscilloscope (CRO): CRT, Electrostatic Deflection & Time Base',
        body: 'CRO হলো তড়িৎ প্রকৌশলীদের চোখ — এটি ভোল্টেজ ওয়েভফর্ম, ফ্রিকোয়েন্সি, ফেজ কোণ, রাইজ টাইম এবং মডুলেশন এনভেলপ সরাসরি পর্দায় (V vs t বা X-Y মোডে) প্রদর্শন করে।',
        diagram: 'fig-ms-ct-pt-cro',
        bullets: [
          'CRT (Cathode Ray Tube)-এর প্রধান অংশ: (১) **Electron Gun** (Heated Cathode, Control Grid — উজ্জ্বলতা নিয়ন্ত্রণ, Pre-accelerating/Focusing/Accelerating Anodes), (২) **Deflection Plates** (আগে Vertical Y-plates, পরে Horizontal X-plates — কারণ পর্দা থেকে Y-plates দূরে হওয়ায় সংবেদনশীলতা বেশি!), (৩) **Fluorescent Screen** (Phosphor P31/P11 প্রলেপ — ইলেকট্রন আঘাতে আলো ছড়ায়), এবং (৪) **Aquadag Coating** (সেকেন্ডারি ইলেকট্রন সংগ্রহ করে)।',
          'Electrostatic Deflection (D) ও Deflection Sensitivity (S): অ্যাক্সেলারেটিং ভোল্টেজ V_a, প্লেটের দৈর্ঘ্য l, প্লেটের মধ্যবর্তী দূরত্ব d, প্লেট-থেকে-পর্দার দূরত্ব L (বা D), এবং ডিফ্লেকশন ভোল্টেজ V_d হলে: **y = [[l L V_d|2 d V_a]]**। **Deflection Sensitivity: S = [[y|V_d]] = [[l L|2 d V_a]]** (m/V) এবং **Deflection Factor: G = [[1|S]] = [[2 d V_a|l L]]** (V/m)। (V_a বাড়ালে ইলেকট্রনের বেগ বাড়ে বলে সংবেদনশীলতা S **কমে যায়**!)',
          'Time Base Generator (Sawtooth Sweep): সাধারণ V vs t মোডে X-plate-এ একটি রৈখিক **Sawtooth Wave** দেওয়া হয় — রাইজিং অংশে (Trace) বিম বাম থেকে ডানে সমবেগে চলে এবং হঠাৎ নিচে নামার সময় (Retrace/Flyback) **Blanking Pulse** দিয়ে বিম বন্ধ রাখা হয় যাতে উল্টো রেখা না দেখা যায়।',
          'Trigger Circuit ও Delay Line: পর্দায় স্থির ওয়েভফর্ম ধরে রাখতে Trigger প্রয়োজন। হঠাৎ শুরু হওয়া পালসের প্রথম অংশ না হারাতে Vertical অ্যামপ্লিফায়ারে **Delay Line** (প্রায় 150–200 ns) যুক্ত থাকে যাতে Sawtooth ট্রিগার হওয়ার পর মূল সিগন্যাল Y-plate-এ পৌঁছায়!',
          'Dual-Trace বনাম Dual-Beam CRO: **Dual-Trace** CRO-তে একটিই ইলেকট্রন গান থাকে কিন্তু Electronic Switch-এর মাধ্যমে দ্রুত দুটি চ্যানেল দেখায় (**Alternate mode** — উচ্চ ফ্রিকোয়েন্সিতে, **Chop mode** — নিম্ন ফ্রিকোয়েন্সিতে); **Dual-Beam**-এ দুটি সম্পূর্ণ পৃথক ইলেকট্রন গান থাকে।',
          'CRO Probe (10× Attenuator): প্যাসিভ প্রোবে **9 MΩ** রোধ ও ট্রিমার ক্যাপাসিটর থাকে (CRO ইনপুট 1 MΩ ∥ 20 pF), যা ইনপুট ইম্পিড্যান্স **10 MΩ** করে সার্কিট লোডিং ১০ গুণ কমায়!'
        ]
      },
      {
        heading: 'Lissajous Figures: Unknown Frequency & Phase-Angle Measurement',
        body: 'CRO-কে **X–Y Mode**-এ (অভ্যন্তরীণ Time Base বন্ধ রেখে) চালিয়ে X-অক্ষে জানা সাইন ওয়েভ (f_x) এবং Y-অক্ষে অজানা সাইন ওয়েভ (f_y) প্রয়োগ করলে পর্দায় স্থির জ্যামিতিক নকশা তৈরি হয় — এগুলোকে **Lissajous Figures** বলে।',
        bullets: [
          'Frequency Ratio সূত্র (Tangent Method): একটি অনুভূমিক ও একটি উল্লম্ব স্পর্শক রেখা টানলে — **[[f_y|f_x]] = [[n_x|n_y]] = [[Number of horizontal tangencies|Number of vertical tangencies]]** (অর্থাৎ X-অক্ষ বরাবর অনুভূমিক স্পর্শক রেখার ছোঁয়া বিন্দু = লবে, Y-অক্ষের = হরে!)। সতর্কতা: এটি কেবল ফ্রিকোয়েন্সির অনুপাত দেয়, ফলাফলে lissajous pattern স্থির থাকতে হবে।',
          'সহজ Lissajous প্যাটার্ন উদাহরণ: **1:1** → সরলরেখা/উপবৃত্ত/বৃত্ত; **2:1** → Figure-8 (দুটি অনুভূমিক লুপ/স্পর্শক উপরে, একটি উল্লম্ব); **3:1** → ৩টি অনুভূমিক পিক, ১টি উল্লম্ব।',
          'Phase-Angle Measurement (f_x = f_y হলে): দুটি সমান ফ্রিকোয়েন্সির সাইন ওয়েভ দিলে পর্দায় উপবৃত্ত/বৃত্ত/রেখা পাওয়া যায়: **sin φ = [[Y₁|Y₂]] = [[X₁|X₂]]**, যেখানে Y₁ = Y-অক্ষ ছেদবিন্দু (intercept) এবং Y₂ = সর্বোচ্চ উল্লম্ব বিস্তৃতি (peak-to-peak অর্ধেক, অথবা উভয়ই peak-to-peak নিলেও অনুপাত একই!)।',
          'ফেজ কোণের ৫টি ক্লাসিক আকৃতি: (১) **φ = 0° (বা 360°):** 1st–3rd কোয়াড্র্যান্টে সরলরেখা (ধনাত্মক ঢাল); (২) **0° < φ < 90°:** 1st–3rd দিকে হেলানো উপবৃত্ত; (৩) **φ = 90° (বা 270°):** পূর্ণ **বৃত্ত** (অ্যামপ্লিটিউড সমান হলে); (৪) **90° < φ < 180°:** 2nd–4th দিকে হেলানো উপবৃত্ত; (৫) **φ = 180°:** 2nd–4th কোয়াড্র্যান্টে সরলরেখা (ঋণাত্মক ঢাল)!',
          'দ্বি-অর্থবোধকতা (Ambiguity): sin φ = 0.5 হলে φ = 30° নাকি 150° — এটি উপবৃত্তের **প্রধান অক্ষের ঢাল** (1st–3rd হলে 30°, 2nd–4th হলে 150°) দেখে নির্ণয় করা হয়; কিন্তু 30° নাকি 330° তা জানতে ঘূর্ণন দিক বা সামান্য পরিচিত RC ফেজ-শিফট যোগ করতে হয়।'
        ]
      },
      {
        heading: 'Transducers (Part 1): LVDT, Strain Gauge & Piezoelectric Transducers',
        body: 'যে যন্ত্র এক ধরনের ভৌত শক্তিকে (সরণ, বল, চাপ, তাপমাত্রা, আলো) পরিমাপযোগ্য বৈদ্যুতিক সংকেতে রূপান্তর করে তাকে **Transducer** বলে। **Active** ট্রান্সডিউসার বাহ্যিক পাওয়ার ছাড়াই ভোল্টেজ তৈরি করে (Thermocouple, Piezoelectric); **Passive** ট্রান্সডিউসারের বাহ্যিক excitation লাগে (LVDT, Strain Gauge, RTD, Thermistor)।',
        diagram: 'fig-ms-transducers',
        bullets: [
          'LVDT (Linear Variable Differential Transformer): একটি Primary (P) ও দুটি বিপরীত-সিরিজে যুক্ত Secondary (S₁, S₂) কয়েলের ভেতর একটি নরম লোহার কোর নড়াচড়া করে। আউটপুট ভোল্টেজ **V_o = V_s1 − V_s2**। কোর কেন্দ্রে (Null position) থাকলে V_o = 0 (বাস্তবে হারমোনিক্সের কারণে অতি ক্ষুদ্র **Residual Voltage** থাকে); ডানে/বামে সরলে V_o রৈখিকভাবে বাড়ে ও ফেজ **180° উল্টে** যায়! উচ্চ সংবেদনশীলতা, শূন্য ঘর্ষণ, অসীম রেজল্যুশন।',
          'Strain Gauge (Wire/Foil vs Semiconductor): কোনো তারে বল প্রয়োগে দৈর্ঘ্য l বাড়ে, প্রস্থচ্ছেদ A কমে বলে রোধ R বাড়ে। **Gauge Factor (GF):** **GF = [[ΔR / R|ΔL / L]] = [[ΔR / R|ε]] = 1 + 2 ν + [[Δρ / ρ|ε]]** (যেখানে ν = Poisson’s ratio, ধাতুতে সাধারণত ν ≈ 0.3)।',
          'ধাতব বনাম সেমিকন্ডাক্টর স্ট্রেইন গেজ: ধাতব (Constantan/Nichrome) স্ট্রেইন গেজে piezoresistive প্রভাব নগণ্য ⇒ **GF ≈ 1 + 2(0.3) ≈ 1.6 থেকে 2.1**। কিন্তু **Semiconductor (Si/Ge)** স্ট্রেইন গেজে piezoresistive প্রভাব বিশাল ⇒ **GF ≈ +100 থেকে +200** (p-type) বা −100 (n-type) — তবে তাপমাত্রার প্রতি অতি সংবেদনশীল!',
          'Wheatstone Bridge with Strain Gauge: Quarter-bridge (1 active gauge): **V_o ≈ [[V_in|4]] GF · ε**; Half-bridge (2 active): **[[V_in|2]] GF · ε**; Full-bridge (4 active): **V_o ≈ V_in · GF · ε** (সর্বাধিক সংবেদনশীলতা ও স্বয়ংক্রিয় তাপমাত্রা ক্ষতিপূরণ!)। একটি **Dummy Gauge** যুক্ত করেও তাপমাত্রার ত্রুটি বাতিল করা হয়।',
          'Piezoelectric Transducer (Active): Quartz, Rochelle Salt বা Barium Titanate (BaTiO₃) ক্রিস্টালে যান্ত্রিক চাপ (force/vibration) দিলে আউটপুট চার্জ **Q = d · F** এবং ভোল্টেজ **V_o = [[Q|C]] = g · t · P** তৈরি হয় (যেখানে g = Voltage Sensitivity, t = বেধ, P = চাপ)। এটি **DC বা স্থির চাপ মাপতে পারে না** — কেবল **Dynamic (পরিবর্তনশীল)** চাপ, অ্যাক্সিলারেশন ও ভাইব্রেশন মাপতে অতুলনীয়!',
          'Capacitive & Inductive Transducers: ক্যাপাসিটিভ (C = εA/d) দিয়ে অতি-ক্ষুদ্র সরণ ও আর্দ্রতা; LVDT/Inductive দিয়ে যান্ত্রিক সরণ, চাপ ও স্তর মাপা হয়।'
        ]
      },
      {
        heading: 'Transducers (Part 2): Temperature Sensors — Thermocouple, RTD & Thermistor',
        body: 'শিল্পকারখানা ও পাওয়ার প্ল্যান্টে তাপমাত্রা পরিমাপের প্রধান তিনটি বৈদ্যুতিক সেন্সর হলো **RTD**, **Thermocouple** এবং **Thermistor** — প্রতিটির রেঞ্জ, রৈখিকতা ও সংবেদনশীলতা ভিন্ন।',
        bullets: [
          'Thermocouple (Active — Seebeck Effect): দুটি ভিন্ন ধাতুর সংযোগস্থলকে (Hot & Cold junction) ভিন্ন তাপমাত্রায় (T₁, T₂) রাখলে তাপীয় EMF তৈরি হয়: **E = a (ΔT) + b (ΔT)²** (প্রায় 40 μV/°C Type-K-তে)। কোনো বাহ্যিক পাওয়ার লাগে না! স্ট্যান্ডার্ড প্রকার: **Type J** (Iron–Constantan, −40 থেকে 750°C), **Type K** (Chromel–Alumel, −200 থেকে 1250°C — সবচেয়ে জনপ্রিয়!), **Type S/R** (Pt–Rh, 1600°C পর্যন্ত)। **Cold Junction Compensation (CJC)** অপরিহার্য।',
          'RTD (Resistance Temperature Detector — Passive): বিশুদ্ধ ধাতুর (সাধারণত **Platinum, Pt100** — 0°C-তে R = 100 Ω) রোধ তাপমাত্রার সাথে প্রায় রৈখিকভাবে বাড়ে (PTC): **R_T = R_0 (1 + α ΔT)** (Platinum-এ α ≈ +0.00385/°C)। এটি সবচেয়ে **নিখুঁত, স্থিতিশীল ও রৈখিক** (−200°C থেকে +850°C); লিড-রোধ ত্রুটি দূর করতে **3-wire বা 4-wire bridge** ব্যবহৃত হয়।',
          'Thermistor (Thermal Resistor — Passive, NTC): Mn, Ni, Co অক্সাইডের সেমিকন্ডাক্টর পুঁতি। রোধ তাপমাত্রার সাথে **সূচকীয়ভাবে কমে (NTC — Negative Temperature Coefficient)**: **R_T = R_0 e^[β ([[1|T]] − [[1|T_0]])]** (β ≈ 3000–4000 K)। সংবেদনশীলতা RTD-এর তুলনায় **১০–১০০ গুণ বেশি**, আকার অতি ক্ষুদ্র ও সাড়া দেওয়ার সময় অতি দ্রুত — কিন্তু অ-রৈখিক (Non-linear) এবং রেঞ্জ সীমিত (−50°C থেকে +150°C / +300°C)।',
          'Thermocouple Laws: (১) Law of Homogeneous Circuits (একই ধাতুর তারে তাপ দিলে EMF শূন্য); (২) Law of Intermediate Metals (তৃতীয় ধাতু একই তাপমাত্রায় ঢোকালে EMF বদলায় না — তাই সোল্ডার/মিটার লাগানো যায়!); (৩) Law of Intermediate Temperatures (E(T₁, T₃) = E(T₁, T₂) + E(T₂, T₃) — CJC-র ভিত্তি)।',
          'নির্বাচন গাইড: অতি উচ্চ তাপমাত্রা (1000–1600°C) ও স্বল্প খরচ → **Thermocouple**; সর্বোচ্চ নির্ভুলতা ও রৈখিকতা → **RTD (Pt100)**; ক্ষুদ্র পরিবর্তন ও দ্রুত রেসপন্স → **Thermistor**।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Master Summary of DC & AC Bridges (Balance Equations, Q Range & Applications)',
        headers: ['Bridge Name', 'Quantity Measured', 'Key Balance Formula(s)', 'Q Factor Range', 'Freq Independent?', 'Special Exam Note'],
        rows: [
          ['Wheatstone Bridge', 'Medium R (1 Ω–100 kΩ)', 'R_x = (P/Q) · S', 'DC only', 'Yes (DC)', 'Max sensitivity when P=Q=R=S'],
          ['Kelvin Double Bridge', 'Low R (< 1 Ω)', 'R_x = (P/Q) · S (if P/Q = p/q)', 'DC only', 'Yes (DC)', 'Eliminates lead & contact R'],
          ['Maxwell L-C Bridge', 'Inductance (L₁, R₁)', 'L₁ = R₂R₃C₄, R₁ = R₂R₃/R₄', 'Medium (1 < Q < 10)', 'Yes (ω cancels)', 'Q = ωR₄C₄; C₄ in parallel'],
          ['Hay’s Bridge', 'Inductance (L₁, R₁)', 'L₁ = R₂R₃C₄/(1+ω²C₄²R₄²)', 'High (Q > 10)', 'No (contains ω)', 'Q = 1/(ωC₄R₄); C₄ in series'],
          ['Anderson’s Bridge', 'Precision Inductance', 'Fixed standard C', 'Low (Q < 1)', 'Yes', 'Most accurate; complex eq.'],
          ['Owen’s Bridge', 'Large Inductance', 'L₁ = R₂R₃C₄', 'Wide range', 'Yes', 'Incremental L measurement'],
          ['Schering Bridge', 'Capacitance & tan δ', 'C₁ = C₂(R₄/R₃), tan δ = ωC₄R₄', 'Dielectric loss', 'C yes; tan δ no', 'HV cable/bushing testing!'],
          ['Wien Bridge', 'Frequency (f)', 'f = 1 / (2πRC) [R₄ = 2R₃]', 'Audio freq', 'Measures f!', 'Basis of Wien oscillator'],
          ['De Sauty’s Bridge', 'Pure Capacitance', 'C₁ = C₂(R₄/R₃)', 'Lossless C only', 'Yes', 'Simple C comparison']
        ]
      },
      {
        title: 'Table 3.2: Lissajous Figures Pattern Guide (Frequency Ratio & Phase Angle φ)',
        headers: ['Condition / Pattern', 'Freq Ratio f_y : f_x', 'Phase Angle φ', 'Shape on CRO Screen', 'Intercept Formula', 'Axis Slope / Orientation'],
        rows: [
          ['Identical In-Phase', '1 : 1', '0° or 360°', 'Straight line', 'Y₁ = 0', 'Positive slope (Q1–Q3)'],
          ['Acute Phase Shift', '1 : 1', '0° < φ < 90°', 'Tilted ellipse', 'sin φ = Y₁ / Y₂', 'Tilted along Q1–Q3'],
          ['Quadrature (Equal Amp)', '1 : 1', '90° or 270°', 'Perfect Circle', 'Y₁ = Y₂ (sin φ = 1)', 'Symmetric on both axes'],
          ['Obtuse Phase Shift', '1 : 1', '90° < φ < 180°', 'Tilted ellipse', 'sin φ = Y₁ / Y₂', 'Tilted along Q2–Q4'],
          ['Anti-Phase (Inverted)', '1 : 1', '180°', 'Straight line', 'Y₁ = 0', 'Negative slope (Q2–Q4)'],
          ['Two Horizontal Loops', '2 : 1', 'Varies', 'Figure-8 (horizontal)', 'f_y / f_x = 2 / 1', '2 H-tangents, 1 V-tangent'],
          ['Two Vertical Loops', '1 : 2', 'Varies', 'Figure-8 (vertical)', 'f_y / f_x = 1 / 2', '1 H-tangent, 2 V-tangents'],
          ['Three Peaks on Top', '3 : 1', 'Varies', '3-lobe horizontal wave', 'f_y / f_x = 3 / 1', '3 H-tangents, 1 V-tangent'],
          ['Complex Rational', '3 : 2', 'Varies', 'Interwoven knot pattern', 'f_y / f_x = n_x / n_y', 'Count tangent contacts carefully']
        ]
      },
      {
        title: 'Table 3.3: Industrial Transducers Comparison Matrix (Type, Principle, Range & Key Features)',
        headers: ['Transducer', 'Active / Passive', 'Physical Principle', 'Typical Range', 'Linearity / Sensitivity', 'Key Limitation / Exam Tip'],
        rows: [
          ['LVDT', 'Passive', 'Differential mutual inductance', '±0.01 mm to ±25 cm', 'Excellent linearity; high', 'Residual V at null; AC excitation'],
          ['Metal Strain Gauge', 'Passive', 'Piezoresistive + geometry', '0.1–5000 με', 'Linear; GF ≈ 2.0', 'Needs bridge + temp dummy gauge'],
          ['Semiconductor Gauge', 'Passive', 'Strong piezoresistance (Si/Ge)', 'Micro-strain', 'Very high (GF = 100–200)', 'Poor linearity & temp drift'],
          ['Piezoelectric Crystal', 'Active', 'Mechanical stress → Q = dF', 'Dynamic force/vib.', 'High V/Pa; fast response', 'Cannot measure static (DC) force!'],
          ['Thermocouple (Type K)', 'Active', 'Seebeck effect (EMF ∝ ΔT)', '−200 to +1250°C', 'Moderate (~41 μV/°C)', 'Requires Cold Junction Comp.'],
          ['RTD (Pt100)', 'Passive', 'PTC metal R (α ≈ 0.00385/°C)', '−200 to +850°C', 'Best accuracy & linearity', 'Slow response; 3/4-wire bridge'],
          ['Thermistor (NTC)', 'Passive', 'Exponential oxide R drop', '−50 to +150°C', 'Highest sensitivity (NTC)', 'Highly non-linear; self-heating'],
          ['Capacitive Sensor', 'Passive', 'C = εA/d variation', 'Sub-μm to cm', 'High sensitivity; no load', 'Affected by stray capacitance'],
          ['Photodiode / Solar Cell', 'Active / Passive', 'Photovoltaic / photoconductive', 'UV–IR light', 'Fast ns response', 'Dark current at zero light']
        ]
      }
    ],
    formulas: [
      {
        name: 'Wheatstone & Kelvin Double Bridge Balance',
        eq: 'R_x = [[P|Q]] · S   (Kelvin: requires [[P|Q]] = [[p|q]])',
        note: 'Kelvin eliminates lead/contact resistance error for low R < 1 Ω.'
      },
      {
        name: 'Loss-of-Charge High Resistance Formula',
        eq: 'R = [[t|C ln(V_0 / V)]]   |   V(t) = V_0 e^(−t / RC)',
        note: 'Standard method for insulation resistance R > 100 kΩ (along with Megger).'
      },
      {
        name: 'General AC Bridge Balance Condition',
        eq: 'Z₁ Z₄ = Z₂ Z₃   ⇒   |Z₁||Z₄| = |Z₂||Z₃|  &  θ₁ + θ₄ = θ₂ + θ₃',
        note: 'Both magnitude and phase equations must hold simultaneously.'
      },
      {
        name: 'Maxwell L-C Bridge (Medium Q: 1 < Q < 10)',
        eq: 'L₁ = R₂ R₃ C₄   |   R₁ = [[R₂ R₃|R₄]]   |   Q = ω R₄ C₄',
        note: 'Independent of supply frequency ω; parallel R₄C₄ arm.'
      },
      {
        name: 'Hay’s Bridge (High Q > 10)',
        eq: 'L₁ = [[R₂ R₃ C₄|1 + ω² C₄² R₄²]]   |   R₁ = [[ω² R₂ R₃ R₄ C₄²|1 + ω² C₄² R₄²]]   |   Q = [[1|ω C₄ R₄]]',
        note: 'For Q > 10, denominator ≈ 1 ⇒ L₁ ≈ R₂R₃C₄; series R₄C₄ arm.'
      },
      {
        name: 'Schering Bridge & Dielectric Dissipation Factor',
        eq: 'C₁ = C₂ [[R₄|R₃]]   |   R₁ = R₃ [[C₄|C₂]]   |   tan δ = D = ω C₄ R₄',
        note: 'Used universally for HV power cable/transformer insulation testing.'
      },
      {
        name: 'Wien Bridge Frequency Equation',
        eq: 'f = [[1|2π √(R₁ R₂ C₁ C₂)]]   ⇒   f = [[1|2π R C]]  (if R₁=R₂, C₁=C₂)',
        note: 'Requires R₄ = 2 R₃ for bridge balance when symmetric.'
      },
      {
        name: 'CRO Electrostatic Deflection & Sensitivity',
        eq: 'y = [[l L V_d|2 d V_a]]   |   S = [[y|V_d]] = [[l L|2 d V_a]]   |   G = [[1|S]]',
        note: 'Increasing accelerating voltage V_a improves brightness but lowers sensitivity S.'
      },
      {
        name: 'Lissajous Frequency Ratio & Phase Angle',
        eq: '[[f_y|f_x]] = [[n_x|n_y]]   |   sin φ = [[Y₁|Y₂]] = [[X₁|X₂]]  (when f_x = f_y)',
        note: 'n_x = horizontal tangent count; n_y = vertical tangent count.'
      },
      {
        name: 'Strain Gauge Factor & RTD / Thermistor Laws',
        eq: 'GF = [[ΔR / R|ε]] = 1 + 2 ν + [[Δρ / ρ|ε]]   |   R_T = R_0 (1 + α ΔT)',
        note: 'ν = Poisson’s ratio; Quarter-bridge V_o ≈ (V_in / 4) · GF · ε.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 3.1: Maxwell L-C Bridge & Quality Factor Calculation',
        problem: 'A Maxwell inductance-capacitance bridge operates at 1000 Hz. At balance, arm 2 has R₂ = 1000 Ω, arm 3 has R₃ = 500 Ω, and arm 4 consists of a parallel combination of R₄ = 2000 Ω and C₄ = 0.5 μF. Find the unknown coil inductance L₁, series resistance R₁, and quality factor Q.',
        diagram: 'fig-ms-bridges',
        steps: `Given Data:
Frequency, f = 1000 Hz ⇒ ω = 2πf = 6283.19 rad/s
R₂ = 1000 Ω, R₃ = 500 Ω
Parallel standard arm: R₄ = 2000 Ω, C₄ = 0.5 μF = 0.5 × 10⁻⁶ F

Step 1 (Unknown Inductance L₁):
Formula: L₁ = R₂ R₃ C₄
L₁ = 1000 × 500 × 0.5 × 10⁻⁶ = 250,000 × 10⁻⁶ = ==0.25 H== (250 mH)

Step 2 (Unknown Coil Resistance R₁):
Formula: R₁ = [[R₂ R₃|R₄]]
R₁ = [[1000 × 500|2000]] = [[500,000|2000]] = ==250 Ω==

Step 3 (Quality Factor Q):
Formula: Q = [[ω L₁|R₁]] = ω R₄ C₄
Q = 6283.19 × 2000 × 0.5 × 10⁻⁶ = ==6.283==
(যাচাই: 1 < 6.283 < 10 — তাই Maxwell ব্রিজ এই কয়েলের জন্য একদম আদর্শ! চেক: ωL₁/R₁ = 6283.19 × 0.25 / 250 = 6.283 ✓)

Answer: L₁ = ==250 mH==, R₁ = ==250 Ω==, Q = ==6.283==`,
        shortcut: 'দ্রুত চেক: Q = ω R₄ C₄ = 2πf R₄ C₄। যদি f = 1 kHz, R₄ = 2 kΩ, C₄ = 0.5 μF হয় ⇒ R₄ C₄ = 1 ms ⇒ Q = 2π × 1 = 6.283!'
      },
      {
        title: 'Example 3.2: Schering Bridge Capacitance, Equivalent Series Resistance & Dissipation Factor',
        problem: 'In a 50 Hz high-voltage Schering bridge, balance is achieved with standard capacitor C₂ = 100 pF, non-inductive resistor R₃ = 318.3 Ω, and parallel combination R₄ = 1000 Ω, C₄ = 0.2 μF. Find: (a) unknown specimen capacitance C₁, (b) equivalent series resistance R₁, (c) dissipation factor tan δ, and (d) dielectric power factor cos φ.',
        steps: `Given Data:
Frequency, f = 50 Hz ⇒ ω = 2π × 50 = 314.16 rad/s
C₂ = 100 pF = 100 × 10⁻¹² F
R₃ = 318.3 Ω
Arm 4: R₄ = 1000 Ω, C₄ = 0.2 μF = 0.2 × 10⁻⁶ F

Step 1 (Unknown Capacitance C₁):
Formula: C₁ = C₂ [[R₄|R₃]]
C₁ = 100 pF × [[1000|318.3]] = ==314.17 pF==

Step 2 (Equivalent Series Resistance R₁):
Formula: R₁ = R₃ [[C₄|C₂]]
R₁ = 318.3 × [[0.2 × 10⁻⁶|100 × 10⁻¹²]] = 318.3 × 2000 = ==636.6 kΩ==

Step 3 (Dissipation Factor tan δ & Dielectric Power Factor):
Formula: tan δ = ω C₄ R₄
tan δ = 314.16 × 0.2 × 10⁻⁶ × 1000 = ==0.06283== (6.28%)
δ = tan⁻¹(0.06283) = 3.595°
Dielectric PF: cos φ = sin δ = [[tan δ|√(1 + tan² δ)]] = ==0.06271== (ক্ষুদ্র δ-এর জন্য cos φ ≈ tan δ!)

Answer: C₁ = ==314.2 pF==, R₁ = ==636.6 kΩ==, tan δ = ==0.0628==, PF = ==0.0627==`,
        shortcut: 'পরীক্ষার ম্যাজিক ট্রিক: tan δ = ω C₄ R₄। ক্ষুদ্র লস-অ্যাঙ্গেলের জন্য (tan δ < 0.1) Dielectric Power Factor cos φ ≈ tan δ হয়!'
      },
      {
        title: 'Example 3.3: CRO Electrostatic Deflection Sensitivity & Deflection Factor',
        problem: 'A CRT has an accelerating anode voltage V_a = 2000 V, deflection plate length l = 2.0 cm, separation between plates d = 0.5 cm, and distance from the center of the plates to the screen L = 25 cm. Calculate: (a) deflection sensitivity S (in mm/V), (b) deflection factor G (in V/cm), and (c) spot deflection y when a DC voltage of 40 V is applied to the plates.',
        diagram: 'fig-ms-ct-pt-cro',
        steps: `Given Data:
Accelerating voltage, V_a = 2000 V
Plate length, l = 2.0 cm = 0.02 m
Plate separation, d = 0.5 cm = 0.005 m
Distance to screen, L = 25 cm = 0.25 m
Deflection voltage, V_d = 40 V

Step 1 (Deflection Sensitivity S):
Formula: S = [[l L|2 d V_a]]
S = [[0.02 × 0.25|2 × 0.005 × 2000]] = [[0.005|20]] = 0.00025 m/V = ==0.25 mm/V==

Step 2 (Deflection Factor G):
Formula: G = [[1|S]]
G = [[1|0.00025 m/V]] = 4000 V/m = ==40 V/cm==

Step 3 (Spot Deflection for V_d = 40 V):
y = S × V_d = 0.25 mm/V × 40 V = ==10.0 mm (1.0 cm)==

Answer: S = ==0.25 mm/V==, G = ==40 V/cm==, y = ==1.0 cm==`,
        shortcut: 'V_a দ্বিগুণ করলে ইলেকট্রনের বেগ √2 গুণ বাড়ে এবং স্ক্রিনের ডিফ্লেকশন y ও সংবেদনশীলতা S অর্ধেক হয়ে যায়!'
      },
      {
        title: 'Example 3.4: Lissajous Pattern Frequency Ratio & Phase-Angle Ellipse',
        problem: 'Part (A): An unknown frequency f_y is applied to the Y-plates of a CRO and a standard 1000 Hz sine wave to the X-plates. The stationary Lissajous figure touches a horizontal tangent line at 3 points and a vertical tangent line at 2 points. Find f_y. Part (B): When f_x = f_y, a tilted ellipse oriented in quadrants 1 and 3 shows peak-to-peak vertical span 2Y₂ = 8 cm and vertical intercept between crossings 2Y₁ = 4 cm. Find the phase angle φ.',
        steps: `Part (A) — Frequency Ratio:
Standard X-axis frequency, f_x = 1000 Hz
Horizontal tangencies, n_x = 3
Vertical tangencies, n_y = 2
Formula: [[f_y|f_x]] = [[n_x|n_y]]
f_y = 1000 × [[3|2]] = ==1500 Hz== (1.5 kHz)

Part (B) — Phase Angle φ:
Vertical intercept span, 2Y₁ = 4 cm ⇒ Y₁ = 2 cm
Maximum vertical span, 2Y₂ = 8 cm ⇒ Y₂ = 4 cm
Formula: sin φ = [[Y₁|Y₂]] = [[2|4]] = [[4|8]] = 0.500
Principal angle: sin⁻¹(0.5) = 30°
যেহেতু উপবৃত্তটি **Quadrants 1 & 3**-তে হেলানো (positive slope), তাই 0° < φ < 90° ⇒
φ = ==30°== (অথবা 330°; আর যদি Q2 & Q4-এ হেলানো থাকত তবে 180° − 30° = 150° হতো!)

Answer: (A) f_y = ==1500 Hz==; (B) φ = ==30°== (or 330°)`,
        shortcut: 'সূত্র মনে রাখার কৌশল: Y₁ ও Y₂ দুটোই অর্ধেক (center to edge) নাও অথবা দুটোই peak-to-peak (total) নাও — অনুপাত একই থাকে! আর Q1–Q3 ⇒ সূক্ষ্মকোণ (<90°), Q2–Q4 ⇒ স্থূলকোণ (>90°)।'
      },
      {
        title: 'Example 3.5: Strain Gauge Resistance Change, Gauge Factor & Wheatstone Bridge Output',
        problem: 'A metallic foil strain gauge of nominal resistance R = 120 Ω and Gauge Factor GF = 2.0 is bonded to a steel bar under axial tensile stress σ = 100 MPa (Young’s modulus E = 200 GPa). Find: (a) strain ε in micro-strain (με), (b) change in resistance ΔR, and (c) output voltage V_o if placed in a quarter-bridge excited by V_in = 10 V DC.',
        diagram: 'fig-ms-transducers',
        steps: `Given Data:
Nominal resistance, R = 120 Ω, Gauge Factor, GF = 2.0
Stress, σ = 100 MPa = 100 × 10⁶ Pa
Young’s modulus, E = 200 GPa = 200 × 10⁹ Pa
Bridge excitation, V_in = 10 V DC

Step 1 (Axial Strain ε — Hooke’s Law):
Formula: ε = [[σ|E]]
ε = [[100 × 10⁶|200 × 10⁹]] = 0.5 × 10⁻³ = 500 × 10⁻⁶ = ==500 με==

Step 2 (Resistance Change ΔR):
Formula: GF = [[ΔR / R|ε]] ⇒ ΔR = GF × ε × R
ΔR = 2.0 × (500 × 10⁻⁶) × 120 = ==0.120 Ω== (মাত্র 120 mΩ!)

Step 3 (Quarter-Bridge Unbalance Output Voltage V_o):
Formula (for ΔR ≪ R): V_o ≈ [[V_in|4]] × [[ΔR|R]] = [[V_in|4]] × GF × ε
V_o = [[10|4]] × (2.0 × 500 × 10⁻⁶) = 2.5 × 10⁻³ = ==2.50 mV==

Answer: ε = ==500 με==, ΔR = ==0.120 Ω==, V_o = ==2.50 mV==`,
        shortcut: 'স্ট্রেইন গেজের ত্রুটি-নিরোধী অনুপাত: Quarter-bridge ⇒ V_in/4, Half-bridge ⇒ V_in/2, Full-bridge ⇒ V_in × GF × ε! আর 0.12 Ω পরিবর্তন এত ক্ষুদ্র বলেই সাধারণ ওহমমিটার নয়, Wheatstone Bridge ব্যবহার করা হয়!'
      }
    ],
    setterTraps: [
      'Kelvin Double Bridge বনাম Wheatstone ফাঁদ: 1 Ω-এর নিচের রোধ (যেমন শান্ট, আর্মেচার কয়েল) কখনোই Wheatstone ব্রিজে মাপা হয় না — লিড ও কন্টাক্ট রোধ ত্রুটি ঘটায়। অবশ্যই **Kelvin Double Bridge** (P/Q = p/q) ব্যবহার করতে হয়!',
      'Maxwell বনাম Hay Bridge Q-Factor ফাঁদ: Maxwell (1 < Q < 10, সমান্তরাল C₄R₄, ফ্রিকোয়েন্সি-নিরপেক্ষ) বনাম Hay (Q > 10, সিরিজ C₄R₄, ফ্রিকোয়েন্সি-নির্ভর)। পরীক্ষায় Q = 50 দিয়ে কোন ব্রিজ উপযুক্ত চাইলে উত্তর সর্বদা **Hay’s Bridge**!',
      'CRO-তে V_a বাড়ানোর ফাঁদ: Accelerating Voltage V_a বাড়ালে পর্দার **উজ্জ্বলতা (Brightness)** বাড়ে, কিন্তু ইলেকট্রন দ্রুত ছুটে যায় বলে Deflection Sensitivity **S = lL/(2dV_a) কমে যায়**!',
      'Lissajous-এ n_x ও n_y উল্টে ফেলা ফাঁদ: সূত্রটি **f_y / f_x = n_x / n_y** (উল্টো!) — অর্থাৎ অনুভূমিক স্পর্শক রেখার ছোঁয়া সংখ্যা (n_x) যাবে লবে (f_y-এর সাথে) এবং উল্লম্ব স্পর্শক (n_y) যাবে হরে (f_x-এর সাথে)।',
      'Piezoelectric Static/DC ফাঁদ: Piezoelectric ট্রান্সডিউসার শুধু **Dynamic (পরিবর্তনশীল)** চাপ, কম্পন ও অ্যাক্সিলারেশন মাপতে পারে! স্থির (DC) বল দিলে উৎপন্ন চার্জ অভ্যন্তরীণ রোধ দিয়ে লিক হয়ে যায় বলে আউটপুট শূন্যে নেমে আসে!',
      'RTD বনাম Thermistor ফাঁদ: **RTD (Pt100)** হলো ধাতব **PTC** (তাপ বাড়লে রোধ রৈখিকভাবে বাড়ে, −200°C থেকে 850°C); **Thermistor** হলো সেমিকন্ডাক্টর **NTC** (তাপ বাড়লে রোধ সূচকীয়ভাবে কমে, সর্বোচ্চ সংবেদনশীল কিন্তু অ-রৈখিক)!'
    ],
    uncommonFramework: 'ব্রিজ, CRO ও ট্রান্সডিউসারের যেকোনো আনকমন সমস্যার ৩-ধাপ কৌশল: (১) ব্রিজ সমস্যায় আগে প্রতিটি বাহুর impedance/admittance (Z বা Y) লেখো, তারপর Z₁Z₄ = Z₂Z₃-এর বাস্তব ও কাল্পনিক অংশ আলাদা করলেই অজানা L, C, R ও Q সরাসরি বেরিয়ে আসবে; (২) CRO/Lissajous-এ আগে একক (cm বনাম mm, peak বনাম peak-to-peak) সমান করো, তারপর S = lL/(2dV_a) বা f_y/f_x = n_x/n_y ও sin φ = Y₁/Y₂ প্রয়োগ করো; (৩) ট্রান্সডিউসারে Active (নিজে ভোল্টেজ তৈরি করে — Thermocouple, Piezo) বনাম Passive (ব্রিজ/উত্তেজনা লাগে — LVDT, Strain Gauge, RTD, Thermistor) আলাদা করে সমীকরণ লেখো।',
    mcqs: [
      {
        q: 'Which bridge is specifically designed to measure very low resistances (less than 1 Ω) accurately by eliminating lead and contact resistance errors?',
        options: ['Wheatstone bridge', 'Kelvin double bridge', 'Schering bridge', 'Wien bridge'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: '1 Ω-এর নিচের লো রেজিস্ট্যান্স (যেমন শান্ট ও আর্মেচার রোধ) মাপতে ==Kelvin double bridge== (P/Q = p/q শর্তে) ব্যবহৃত হয়।'
      },
      {
        q: 'A Wheatstone bridge exhibits maximum sensitivity when:',
        options: [
          'Two ratio arms are infinite',
          'All four bridge arm resistances are equal',
          'One arm is zero resistance',
          'Battery voltage is minimized'
        ],
        ans: 1,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Wheatstone ব্রিজের ৪টি বাহুর রোধ সমান হলে (**P = Q = R = S**) গ্যালভানোমিটার কারেন্টের পরিবর্তনের হার অর্থাৎ ==sensitivity সর্বোচ্চ== হয়।'
      },
      {
        q: 'Which instrument is universally used for measuring high insulation resistance (> 1 MΩ) of power cables and transformer windings?',
        options: ['Kelvin double bridge', 'Megger', 'Hay’s bridge', 'Moving iron voltmeter'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'হাই-ভোল্টেজ DC জেনারেটরযুক্ত ==Megger== (500 V–5000 V DC) ইনসুলেশন রোধ মাপতে এবং এর Guard terminal সারফেস লিকেজ বাইপাস করতে ব্যবহৃত হয়।'
      },
      {
        q: 'The guard terminal in an insulation tester (Megger) is provided to:',
        options: [
          'Protect the operator from electric shock',
          'Bypass surface leakage current so only volume insulation resistance is measured',
          'Increase test voltage',
          'Eliminate battery drain'
        ],
        ans: 1,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'আর্দ্র/ময়লা পৃষ্ঠের ==surface leakage current==-কে মেজারিং কয়েল থেকে বাইপাস করে কেবল প্রকৃত অভ্যন্তরীণ ইনসুলেশন রোধ মাপতে Guard terminal ব্যবহৃত হয়।'
      },
      {
        q: 'For measuring the inductance of a high-Q coil (Q > 10), which AC bridge is most suitable?',
        options: ['Maxwell’s L-C bridge', 'Hay’s bridge', 'Anderson’s bridge', 'Schering bridge'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Q > 10 উচ্চ-মানের কয়েলের জন্য ==Hay’s bridge== উপযুক্ত — কারণ এতে সিরিজ R₄ ছোট থাকে এবং L₁ ≈ R₂R₃C₄ (Maxwell-এ R₄ বিশাল হয়ে যায়)।'
      },
      {
        q: 'Which AC bridge is universally used to measure unknown capacitance and dielectric dissipation factor (tan δ) of HV insulators and cables?',
        options: ['Wien bridge', 'Schering bridge', 'Maxwell bridge', 'Owen bridge'],
        ans: 1,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: '==Schering bridge== দিয়ে C₁ = C₂(R₄/R₃) এবং ডাইইলেকট্রিক লস **tan δ = ω C₄ R₄** অতি নিখুঁতভাবে পরিমাপ করা হয়।'
      },
      {
        q: 'In a Maxwell L-C bridge with R₂ = 500 Ω, R₃ = 1000 Ω, and C₄ = 0.4 μF, the unknown inductance L₁ is:',
        options: ['0.2 H', '0.4 H', '2.0 H', '0.02 H'],
        ans: 0,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'Formula: L₁ = R₂ R₃ C₄\nL₁ = 500 × 1000 × 0.4 × 10⁻⁶ = ==0.2 H== (200 mH)'
      },
      {
        q: 'A symmetric Wien bridge has R₁ = R₂ = 10 kΩ and C₁ = C₂ = 0.01 μF. Its balance frequency is approximately:',
        options: ['159 Hz', '1.59 kHz', '15.9 kHz', '10 kHz'],
        ans: 1,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula: f = [[1|2π R C]] = [[1|2π × 10⁴ × 10⁻⁸]] = [[1|6.283 × 10⁻⁴]] = ==1591.5 Hz (1.59 kHz)=='
      },
      {
        q: 'In a Schering bridge at 50 Hz, if R₄ = 1000 Ω and C₄ = 0.1 μF, the dissipation factor tan δ is approximately:',
        options: ['0.0314', '0.314', '0.00314', '0.628'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Formula: tan δ = ω C₄ R₄ = (2π × 50) × (0.1 × 10⁻⁶) × 1000 = 314.16 × 10⁻⁴ = ==0.0314=='
      },
      {
        q: 'If the accelerating anode voltage V_a of a CRT is doubled (other geometry unchanged), the electrostatic deflection sensitivity S:',
        options: ['Doubles', 'Remains unchanged', 'Reduces to half', 'Reduces to one-fourth'],
        ans: 2,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Formula: S = [[l L|2 d V_a]] ⇒ S ∝ [[1|V_a]]\nতাই V_a দ্বিগুণ করলে সংবেদনশীলতা ==অর্ধেক (half)== হয়ে যায়।'
      },
      {
        q: 'Why is a delay line incorporated in the vertical amplifier channel of a laboratory CRO?',
        options: [
          'To increase brightness',
          'To allow time-base sweep to start before the leading edge of a pulse reaches the Y-plates',
          'To eliminate parallax error',
          'To attenuate high-voltage signals'
        ],
        ans: 1,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '==Delay line== সিগন্যালকে ~150–200 ns দেরি করিয়ে দেয় যাতে trigger ও time-base sweep চালু হওয়ার পর পালসের শুরুর অংশ পর্দায় সম্পূর্ণ দেখা যায়।'
      },
      {
        q: 'A stationary Lissajous figure on a CRO touches a horizontal line at 4 points and a vertical line at 2 points. If f_x = 500 Hz, the unknown frequency f_y is:',
        options: ['250 Hz', '500 Hz', '1000 Hz', '2000 Hz'],
        ans: 2,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula: [[f_y|f_x]] = [[n_x|n_y]] = [[4|2]] = 2\nf_y = 2 × 500 = ==1000 Hz=='
      },
      {
        q: 'Two sinusoidal signals of equal frequency and equal amplitude produce a perfect circle on a CRO X–Y screen. The phase difference φ between them is:',
        options: ['0°', '45°', '90° (or 270°)', '180°'],
        ans: 2,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'সমান অ্যামপ্লিটিউডে **sin φ = Y₁/Y₂ = 1** হলেই পর্দায় পূর্ণ বৃত্ত দেখা যায় ⇒ φ = ==90° (বা 270°)==।'
      },
      {
        q: 'If a 1:1 Lissajous ellipse is tilted in the 2nd and 4th quadrants with Y₁ = 3 cm and Y₂ = 6 cm, the phase angle φ is:',
        options: ['30°', '60°', '150°', '120°'],
        ans: 2,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'sin φ = [[Y₁|Y₂]] = [[3|6]] = 0.5 ⇒ principal angle 30°।\nউপবৃত্তটি Q2–Q4 দিকে হেলানো (negative slope) হওয়ায় স্থূলকোণ: φ = 180° − 30° = ==150°=='
      },
      {
        q: 'Which of the following is an ACTIVE (self-generating) transducer?',
        options: ['LVDT', 'RTD', 'Thermocouple', 'Strain gauge'],
        ans: 2,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: '==Thermocouple== (Seebeck effect) এবং Piezoelectric crystal বাহ্যিক পাওয়ার ছাড়াই নিজেই EMF তৈরি করে — এরা Active transducer।'
      },
      {
        q: 'In an LVDT, when the magnetic core moves from one side of the null position to the other side, the output voltage:',
        options: [
          'Stays at zero',
          'Undergoes a 180° phase reversal',
          'Doubles its frequency',
          'Becomes DC'
        ],
        ans: 1,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'V_o = V_s1 − V_s2। Null অবস্থানের এক পাশে V_s1 > V_s2 এবং অন্য পাশে V_s2 > V_s1 হওয়ায় আউটপুট ভোল্টেজে ==180° phase reversal== ঘটে।'
      },
      {
        q: 'A strain gauge has Poisson’s ratio ν = 0.3 and negligible piezoresistive effect. Its approximate Gauge Factor (GF) is:',
        options: ['1.0', '1.3', '1.6', '100'],
        ans: 2,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'Formula: GF = 1 + 2ν + [[Δρ/ρ|ε]]\nGF ≈ 1 + 2(0.3) + 0 = ==1.6=='
      },
      {
        q: 'Which transducer is completely unsuitable for measuring static (DC) force or constant pressure?',
        options: ['Strain gauge', 'LVDT', 'Piezoelectric crystal', 'Capacitive load cell'],
        ans: 2,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: '==Piezoelectric crystal== কেবল পরিবর্তনশীল (Dynamic) চাপে আউটপুট দেয়; স্থির চাপে চার্জ লিক হয়ে ভোল্টেজ শূন্য হয়ে যায়।'
      },
      {
        q: 'A thermistor is typically characterized as having:',
        options: [
          'Linear positive temperature coefficient (PTC)',
          'Exponential negative temperature coefficient (NTC)',
          'Zero temperature coefficient',
          'Self-generating EMF output'
        ],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'সাধারণ সেমিকন্ডাক্টর ==Thermistor== হলো **NTC** — তাপমাত্রা বাড়লে রোধ সূচকীয়ভাবে (exponentially) কমে যায়।'
      },
      {
        q: 'A Pt100 RTD has resistance 100 Ω at 0°C and α = 0.00385/°C. Its approximate resistance at 100°C is:',
        options: ['103.85 Ω', '138.5 Ω', '200 Ω', '61.5 Ω'],
        ans: 1,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Formula: R_T = R_0 (1 + α ΔT)\nR_100 = 100 × (1 + 0.00385 × 100) = 100 × 1.385 = ==138.5 Ω=='
      }
    ],
    written: [
      {
        q: 'Classify electrical resistance into Low, Medium, and High ranges with suitable measurement methods. Derive the balance condition of a Kelvin Double Bridge and prove how it eliminates the effect of lead and contact resistance r. Explain the purpose of the guard terminal in a Megger.',
        marks: 15,
        diagram: 'fig-ms-bridges',
        framework: '1. Classify Low (<1 Ω), Medium (1 Ω–100 kΩ), High (>100 kΩ) | 2. Derive Kelvin Double Bridge equation with yoke resistance r | 3. Set P/Q = p/q to cancel r | 4. Megger guard terminal role.',
        modelAnswer: `Step 1 (রেজিস্ট্যান্সের শ্রেণিবিন্যাস):
• **Low (< 1 Ω):** শান্ট, আর্মেচার কয়েল → Kelvin Double Bridge, Potentiometer।
• **Medium (1 Ω – 100 kΩ):** সাধারণ রোধ → Wheatstone Bridge, Ohmmeter।
• **High (> 100 kΩ):** কেবল/ট্রান্সফরমার ইনসুলেশন → Megger, Loss-of-Charge।

Step 2 (Kelvin Double Bridge ব্যালেন্স প্রতিপাদন):
অজানা রোধ R এবং মানক রোধ S-এর মাঝে সংযোগকারী লিড/ইয়োক রোধ r। দ্বিতীয় অনুপাত বাহু p ও q-এর নোড বিভব সমতা থেকে:
R + [[p|p + q]] r = [[P|Q]] [S + [[q|p + q]] r]
⇒ **R = [[P|Q]] S + [[q r|p + q]] ([[P|Q]] − [[p|q]])**
যদি **[[P|Q]] = [[p|q]]** রাখা হয় তবে দ্বিতীয় পদটি সম্পূর্ণ শূন্য হয়ে যায়! ফলে:
**R = ==[[P|Q]] S==** (লিড রোধ r-এর প্রভাব সম্পূর্ণ বাতিল!)

Step 3 (Megger Guard Terminal):
ইনসুলেশনের উপরিভাগের আর্দ্রতা বা ধুলোবালি দিয়ে প্রবাহিত Surface Leakage Current-কে সরাসরি মেগার জেনারেটরের নেগেটিভ প্রান্তে বাইপাস করে দেয় যাতে কেবল প্রকৃত অভ্যন্তরীণ (Volume) ইনসুলেশন রোধ পরিমাপিত হয়।`
      },
      {
        q: 'Derive the balance equations for (a) Maxwell’s Inductance-Capacitance Bridge and (b) Schering Bridge. Explain why Hay’s bridge is preferred over Maxwell’s bridge for high-Q coils (Q > 10). Numerical: In a Schering bridge at 50 Hz, C₂ = 200 pF, R₃ = 500 Ω, R₄ = 1000 Ω, and C₄ = 0.15 μF. Find C₁, R₁, and tan δ.',
        marks: 20,
        diagram: 'fig-ms-bridges',
        framework: '1. Z₁Z₄ = Z₂Z₃ for Maxwell (L₁, R₁, Q) | 2. Z₁Z₄ = Z₂Z₃ for Schering (C₁, R₁, tan δ) | 3. High-Q comparison (R₄ too big in Maxwell) | 4. Solve numerical.',
        modelAnswer: `Step 1 (Maxwell L-C Bridge):
Z₁ = R₁ + jωL₁, Z₂ = R₂, Z₃ = R₃, Y₄ = [[1|R₄]] + jωC₄।
Z₁ = Z₂ Z₃ Y₄ ⇒ R₁ + jωL₁ = [[R₂ R₃|R₄]] + jω R₂ R₃ C₄
বাস্তব ও কাল্পনিক অংশ সমীকৃত করে:
**R₁ = ==[[R₂ R₃|R₄]]==**,  **L₁ = ==R₂ R₃ C₄==**,  **Q = [[ω L₁|R₁]] = ==ω R₄ C₄==**

Step 2 (কেন Q > 10-এ Hay’s Bridge উত্তম?):
Maxwell ব্রিজে Q = ω R₄ C₄ হওয়ায় উচ্চ Q-এর জন্য R₄-কে MΩ রেঞ্জে নিতে হয় (যা ব্যয়বহুল ও অস্থিতিশীল)। Hay’s ব্রিজে C₄ ও R₄ সিরিজে থাকে বলে Q = [[1|ω C₄ R₄]] — অর্থাৎ উচ্চ Q-তে R₄ অতি ক্ষুদ্র ও সহজলভ্য!

Step 3 (Schering Bridge ও Numerical):
Z₁ = R₁ + [[1|jωC₁]], Z₂ = [[1|jωC₂]], Z₃ = R₃, Y₄ = [[1|R₄]] + jωC₄।
Z₁ = Z₂ Z₃ Y₄ ⇒ R₁ + [[1|jωC₁]] = [[R₃|jωC₂]] ([[1|R₄]] + jωC₄) = [[R₃ C₄|C₂]] + [[R₃|jω C₂ R₄]]
অতএব **C₁ = C₂ [[R₄|R₃]]**, **R₁ = R₃ [[C₄|C₂]]**, **tan δ = ω C₁ R₁ = ==ω C₄ R₄==**।
• C₁ = 200 pF × [[1000|500]] = ==400 pF==
• R₁ = 500 × [[0.15 × 10⁻⁶|200 × 10⁻¹²]] = ==375 kΩ==
• tan δ = (2π × 50) × (0.15 × 10⁻⁶) × 1000 = ==0.04712== (4.71%)`
      },
      {
        q: 'With a neat conceptual outline of a CRT, derive the electrostatic deflection equation y = (l L V_d) / (2 d V_a) and define Deflection Sensitivity S and Deflection Factor G. Explain how Lissajous figures are used to determine unknown frequency and phase angle on a CRO.',
        marks: 15,
        diagram: 'fig-ms-ct-pt-cro',
        framework: '1. Electron energy ½mv_x² = eV_a | 2. Transverse acceleration inside plates → parabolic then straight path | 3. Derive y, S, G | 4. Lissajous f_y/f_x = n_x/n_y & sin φ = Y₁/Y₂.',
        modelAnswer: `Step 1 (Electrostatic Deflection প্রতিপাদন):
অ্যাক্সেলারেটিং ভোল্টেজ V_a-তে ইলেকট্রনের অক্ষীয় বেগ:
[[1|2]] m v_x² = e V_a ⇒ v_x = √([[2 e V_a|m]])
দৈর্ঘ্য l ও ব্যবধান d বিশিষ্ট প্লেটে V_d ভোল্টেজ দিলে তড়িৎক্ষেত্র E = [[V_d|d]] এবং অতিক্রম সময় t = [[l|v_x]]।
উল্লম্ব ত্বরণ: a_y = [[e E|m]] = [[e V_d|m d]]
প্লেট ত্যাগের সময় উল্লম্ব বেগ: v_y = a_y t = [[e V_d l|m d v_x]]
প্লেটের কেন্দ্র থেকে পর্দার দূরত্ব L হলে মোট সরণ:
y = L × tan α = L × [[v_y|v_x]] = L × [[e V_d l|m d v_x²]]
v_x² = [[2 e V_a|m]] বসিয়ে:
**y = ==[[l L V_d|2 d V_a]]==**
• **Deflection Sensitivity:** S = [[y|V_d]] = ==[[l L|2 d V_a]]== (m/V)
• **Deflection Factor:** G = [[1|S]] = ==[[2 d V_a|l L]]== (V/m)

Step 2 (Lissajous Figures-এ ফ্রিকোয়েন্সি ও ফেজ নির্ণয়):
CRO-কে X–Y মোডে রেখে অনুভূমিক ও উল্লম্ব স্পর্শক রেখা টানলে:
• **Frequency Ratio:** [[f_y|f_x]] = [[n_x|n_y]] (অনুভূমিক স্পর্শক ছোঁয়া সংখ্যা / উল্লম্ব স্পর্শক সংখ্যা)।
• **Phase Angle (f_x = f_y):** sin φ = [[Y₁|Y₂]] (Q1–Q3 হেলানো হলে 0° < φ < 90°; Q2–Q4 হলে 90° < φ < 180°)।`
      },
      {
        q: 'Explain the construction and working principle of (a) an LVDT and (b) a bonded strain gauge. Derive the Gauge Factor formula GF = 1 + 2ν + (Δρ/ρ)/ε. Compare RTD, Thermocouple, and Thermistor for industrial temperature measurement.',
        marks: 15,
        diagram: 'fig-ms-transducers',
        framework: '1. LVDT differential V_o = V_s1 − V_s2 & 180° phase flip | 2. Derive GF from R = ρL/A | 3. Concise comparison of RTD, Thermocouple, Thermistor.',
        modelAnswer: `Step 1 (LVDT কার্যপ্রণালী):
একটি Primary (AC excited) এবং দুটি বিপরীত সিরিজে সংযুক্ত Secondary (S₁, S₂) কয়েলের ভেতর নরম লোহার কোর থাকে। নেট আউটপুট **V_o = V_s1 − V_s2**।
• কোর মাঝখানে (Null): V_s1 = V_s2 ⇒ V_o = 0।
• কোর ডানে বা বামে সরলে ফ্লাক্স কাপলিং সমানুপাতিকভাবে বদলায় ⇒ V_o রৈখিকভাবে বাড়ে এবং বিপরীত দিকে সরলে ফেজ **180° উল্টে** যায়।

Step 2 (Gauge Factor প্রতিপাদন):
R = [[ρ L|A]]। লগারিদম নিয়ে অন্তরীকরণ করে:
[[dR|R]] = [[dρ|ρ]] + [[dL|L]] − [[dA|A]]
বৃত্তাকার তারে A = [[π D²|4]] ⇒ [[dA|A]] = 2 [[dD|D]]।
Poisson’s ratio ν = −[[dD / D|dL / L]] ⇒ −[[dA|A]] = +2 ν [[dL|L]]।
সুতরাং: **GF = [[dR / R|dL / L]] = ==1 + 2 ν + [[dρ / ρ|ε]]==** (ধাতব তারে ≈ 1.6–2.0; সেমিকন্ডাক্টরে 100–200)।

Step 3 (RTD বনাম Thermocouple বনাম Thermistor):
• **RTD (Pt100):** Passive PTC, সর্বোত্তম রৈখিকতা ও নির্ভুলতা (−200°C থেকে +850°C), 3/4-wire ব্রিজ প্রয়োজন।
• **Thermocouple:** Active (Seebeck), সবচেয়ে বিস্তৃত রেঞ্জ (+1600°C পর্যন্ত), সস্তা ও মজবুত, CJC প্রয়োজন।
• **Thermistor:** Passive NTC (সূচকীয় রোধ হ্রাস), সর্বোচ্চ সংবেদনশীলতা ও দ্রুত সাড়া, কিন্তু অ-রৈখিক ও সংকীর্ণ রেঞ্জ (−50°C থেকে +150°C)।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Vector Calculus & Electrostatics (Coulomb, Gauss, Potential, Boundary Conditions, Capacitance, Poisson/Laplace)
  // =========================================================================
  {
    id: 'eee-ms-ch4-vector-electrostatics',
    title: 'Chapter 4: Vector Calculus & Electrostatics — Gauss’s Law, Dielectrics, Capacitance, Poisson & Laplace',
    textbook: 'Matthew N.O. Sadiku (Ch. 1–6) • W.H. Hayt (Ch. 1–7) • BCS Technical EEE 200 Written & BUET / PGCB / BPDB / BTCL AE',
    basicsBn: 'তড়িৎ-চুম্বকীয় তত্ত্ব (Electromagnetics)-এর মূল ভাষা হলো **Vector Calculus** — যেখানে **Gradient (∇V)** ঢাল ও তড়িৎক্ষেত্র দেয়, **Divergence (∇·D)** আধান ঘনত্ব/উৎস বোঝায়, **Curl (∇×E)** ঘূর্ণনশীলতা বোঝায় এবং **Laplacian (∇²V)** স্থির-তড়িৎ সমস্যার মূলে থাকে। দুটি সোনালি উপপাদ্য — **Divergence Theorem** (আয়তন ↔ পৃষ্ঠ) ও **Stokes’ Theorem** (পৃষ্ঠ ↔ বদ্ধ রেখা) — ইন্টিগ্রাল ও ডিফারেনশিয়াল ফর্মের সেতু তৈরি করে। এরপর Coulomb’s Law, প্রতিসম ক্ষেত্রে **Gauss’s Law (∮ D·dS = Q_enc)**, ডাইইলেকট্রিক Boundary Conditions (**E_t1 = E_t2, D_n1 − D_n2 = ρ_s**), Coaxial/Spherical Capacitance, Energy Density (**½εE²**), ও **Poisson/Laplace Equations** BCS Technical 200 এবং BUET, PGCB ও BTCL AE পরীক্ষার অত্যন্ত উচ্চ-নম্বরযুক্ত অংশ।',
    sections: [
      {
        heading: 'Vector Calculus: Del Operator (∇), Gradient, Divergence, Curl, Laplacian & Integral Theorems',
        body: 'কার্টেসিয়ান কোঅর্ডিনেটে ভেক্টর অপারেটর **∇ = (∂/∂x)a_x + (∂/∂y)a_y + (∂/∂z)a_z**। স্কেলার ও ভেক্টর ফিল্ডের স্থানিক পরিবর্তন বুঝতে চারটি মূল অপারেশন ও দুটি রূপান্তর উপপাদ্য অপরিহার্য।',
        bullets: [
          'Gradient (∇V — Scalar → Vector): স্কেলার ক্ষেত্র V-এর **সর্বোচ্চ বৃদ্ধির হার ও দিক** নির্দেশ করে। স্থির-তড়িতে **E = −∇V** (তড়িৎক্ষেত্র বিভব কমার দিকে নির্দেশ করে)।',
          'Divergence (∇·A — Vector → Scalar): কোনো বিন্দু থেকে একক আয়তনে ফ্লাক্স বের হওয়ার (Source) বা ঢোকার (Sink) পরিমাপ। **∇·A = [[∂A_x|∂x]] + [[∂A_y|∂y]] + [[∂A_z|∂z]]**। ∇·A = 0 হলে ক্ষেত্রটিকে **Solenoidal** (Divergence-free) বলে (যেমন চৌম্বকক্ষেত্র **∇·B = 0**!)।',
          'Curl (∇×A — Vector → Vector): কোনো বিন্দুর চারপাশে ভেক্টর ক্ষেত্রের ঘূর্ণনশীলতার (Circulation per unit area) পরিমাপ। ∇×A = 0 হলে ক্ষেত্রটিকে **Irrotational / Conservative** বলে (যেমন স্থির তড়িৎক্ষেত্র **∇×E = 0**!)।',
          'Laplacian (∇²V — Scalar → Scalar): গ্র্যাডিয়েন্টের ডাইভারজেন্স — **∇²V = ∇·(∇V) = [[∂²V|∂x²]] + [[∂²V|∂y²]] + [[∂²V|∂z²]]**। দুইটি মৌলিক অভেদ সর্বদা সত্য: **∇×(∇V) ≡ 0** এবং **∇·(∇×A) ≡ 0**!',
          'Divergence Theorem (Gauss–Ostrogradsky): আয়তন ও বদ্ধ পৃষ্ঠের সম্পর্ক — **∮_S A · dS = ∫_V (∇ · A) dv**। এর মাধ্যমে Gauss’s Law-এর ইন্টিগ্রাল ফর্ম থেকে ডিফারেনশিয়াল ফর্ম **∇ · D = ρ_v** পাওয়া যায়!',
          'Stokes’ Theorem: বদ্ধ রেখা ও উন্মুক্ত পৃষ্ঠের সম্পর্ক — **∮_L A · dl = ∫_S (∇ × A) · dS**। এর মাধ্যমে **∮ E · dl = 0** থেকে **∇ × E = 0** এবং Ampère’s Law থেকে **∇ × H = J** পাওয়া যায়!'
        ]
      },
      {
        heading: 'Coulomb’s Law, Electric Field Intensity (E), Flux Density (D) & Continuous Charges',
        body: 'স্থির বিন্দু আধানের মধ্যকার বল Coulomb’s Law দিয়ে নির্ণিত হয়। মাধ্যমের পারমিটিভিটি **ε = ε₀ ε_r**, যেখানে **ε₀ = 8.854 × 10⁻¹² F/m ≈ [[1|36π]] × 10⁻⁹ F/m**।',
        bullets: [
          'Coulomb’s Law: **F = [[Q₁ Q₂|4π ε₀ ε_r R²]] a_R** (N)। দুটি সমধর্মী আধান বিকর্ষণ এবং বিপরীতধর্মী আকর্ষণ করে। একক ধনাত্মক টেস্ট চার্জের ওপর বলই হলো Electric Field Intensity **E = [[F|Q]]** (V/m বা N/C)।',
          'Electric Flux Density (D): মাধ্যম-নিরপেক্ষ ফ্লাক্স ঘনত্ব **D = ε E = ε₀ ε_r E** (C/m²)। এর মোট পৃষ্ঠ সমাকলনই মোট ফ্লাক্স: **Ψ = ∮ D · dS = Q_enc** (একক: Coulomb, C)।',
          'Point Charge ও Superposition: বিন্দু আধান Q-এর জন্য **E = [[Q|4π ε R²]] a_R**। একাধিক আধান থাকলে সুপারপজিশন নীতিতে সবগুলোর ভেক্টর যোগফল নেওয়া হয়।',
          'Infinite Line Charge (ρ_L C/m): লম্ব দূরত্ব ρ-তে **E = [[ρ_L|2π ε ρ]] a_ρ** (দূরত্বের ব্যস্তানুপাতিক — 1/ρ!)।',
          'Infinite Sheet Charge (ρ_s C/m²): শিট থেকে যেকোনো লম্ব দূরত্বে (দূরত্ব-নিরপেক্ষ ও সুষম!) **E = [[ρ_s|2 ε]] a_n**!',
          'Coordinate Systems দ্রুত টিপস: বিন্দু/গোলকীয় প্রতিসাম্যে **Spherical (r, θ, φ)**, তার/ক্যাবলের প্রতিসাম্যে **Cylindrical (ρ, φ, z)**, ও সমতল শিটের জন্য **Cartesian (x, y, z)** নির্বাচন করো।'
        ]
      },
      {
        heading: 'Gauss’s Law & Standard Symmetric Applications',
        body: 'Gauss’s Law হলো Maxwell-এর প্রথম সমীকরণ: **যেকোনো বদ্ধ গাউসীয় পৃষ্ঠ (Closed Gaussian Surface) ভেদ করে মোট বহির্মুখী বৈদ্যুতিক ফ্লাক্স অভ্যন্তরীণ আবদ্ধ চার্জের সমান** — **∮_S D · dS = Q_enc** (Differential form: **∇ · D = ρ_v**)।',
        diagram: 'fig-em-electro-mag',
        bullets: [
          'গাউসীয় পৃষ্ঠ নির্বাচনের নিয়ম: এমন একটি বদ্ধ পৃষ্ঠ কল্পনা করতে হয় যেখানে **D** পৃষ্ঠের প্রতিটি বিন্দুতে হয় **লম্ব (constant D_n)** অথবা **সমান্তরাল (D · dS = 0)** থাকে।',
          'Spherical Shell (ব্যাসার্ধ a, মোট চার্জ Q): ভেতরে (r < a) আবদ্ধ চার্জ শূন্য বলে **E = 0** (এটিই **Faraday Cage** ও ইলেক্ট্রোস্ট্যাটিক শিল্ডিংয়ের ভিত্তি!)। বাইরে (r > a) **E = [[Q|4π ε r²]] a_r** (সমগ্র চার্জ কেন্দ্রে অবস্থিত মনে হয়)।',
          'Uniformly Charged Solid Sphere (ব্যাসার্ধ a, ρ_v C/m³): ভেতরে (r ≤ a) Q_enc = (4/3)πr³ ρ_v ⇒ **E = [[ρ_v r|3 ε]] a_r** (ব্যাসার্ধের সাথে **রৈখিকভাবে** বাড়ে!)। বাইরে (r ≥ a) **E = [[ρ_v a³|3 ε r²]] a_r** (1/r² হারে কমে)। পৃষ্ঠে (r = a) E **সর্বোচ্চ**!',
          'Infinite Line Charge (ρ_L C/m): ব্যাসার্ধ ρ ও দৈর্ঘ্য L-এর কো-অ্যাক্সিয়াল সিলিন্ডার ধরে Q_enc = ρ_L L এবং ∮ D·dS = D_ρ (2πρL) ⇒ **D_ρ = [[ρ_L|2π ρ]]** এবং **E = [[ρ_L|2π ε ρ]] a_ρ**।',
          'Coaxial Cable (অভ্যন্তরীণ ব্যাসার্ধ a, বহিঃস্থ b): দুই কন্ডাক্টরের মাঝে (a < ρ < b) **E = [[ρ_L|2π ε ρ]] a_ρ**; ভেতরের কন্ডাক্টরের অভ্যন্তরে (ρ < a) ও শিল্ডের বাইরে (ρ > b, সমান বিপরীত চার্জ থাকলে) **E = 0**! সর্বোচ্চ বৈদ্যুতিক চাপ (Stress) ঘটে **ইনার কন্ডাক্টরের পৃষ্ঠে (ρ = a)**!',
          'Parallel Conducting Plates (+ρ_s ও −ρ_s): প্লেট দুটির মাঝে **E = [[ρ_s|ε]]** (দুটি শিটের ρ_s/2ε যোগ হয়!), এবং প্লেটের বাইরে **E = 0**!'
        ]
      },
      {
        heading: 'Electric Potential (V), Conservative Field, Electric Dipole & Potential Gradient',
        body: 'একক ধনাত্মক আধানকে অসীম (বা রেফারেন্স বিন্দু) থেকে তড়িৎক্ষেত্রের কোনো বিন্দুতে আনতে কৃতকাজকে **Electric Potential (V)** বলে। স্থির তড়িৎক্ষেত্র সর্বদা সংরক্ষণশীল (Conservative) হওয়ায় বিভব পথ-নিরপেক্ষ!',
        bullets: [
          'বিভব পার্থক্য ও Conservative শর্ত: **V_AB = V_A − V_B = −∫_B^A E · dl**। যেকোনো বদ্ধ পথে **∮ E · dl = 0** (অর্থাৎ **∇ × E = 0** — Kirchhoff’s Voltage Law বা KVL এর সরাসরি মূল ভিত্তি!)।',
          'Point Charge ও Line Potential: বিন্দু আধানের জন্য (V(∞) = 0) **V = [[Q|4π ε r]]** (1/r হারে কমে)। একাধিক বিন্দু আধানের জন্য স্কেলার যোগফল নেওয়া হয় (দিক লাগে না বলে হিসাব অনেক সহজ!)।',
          'E থেকে V বনাম V থেকে E: **E = −∇V**। তাই Equipotential পৃষ্ঠের প্রতিটি বিন্দুতে **তড়িৎক্ষেত্র E লম্বভাবে অবস্থান করে** এবং একটি Equipotential তলের ওপর আধান সরাতে **কৃতকাজ শূন্য (W = 0)**!',
          'Electric Dipole (p = Q d): সমান ও বিপরীত দুটি আধান ±Q যদি অতি ক্ষুদ্র দূরত্ব d-তে থাকে তবে দূরবর্তী বিন্দুতে (r ≫ d) বিভব **V = [[p · a_r|4π ε₀ r²]] = [[Q d cos θ|4π ε₀ r²]]** (1/r² হারে কমে!) এবং ক্ষেত্র **E = [[p|4π ε₀ r³]] (2 cos θ a_r + sin θ a_θ)** (1/r³ হারে কমে!)।',
          'কাজ ও স্থির-তড়িৎ সঞ্চিত শক্তি: W = Q V। n টি বিন্দু আধানের সিস্টেমের মোট সঞ্চিত শক্তি **W_E = [[1|2]] Σ Q_k V_k**।'
        ]
      },
      {
        heading: 'Dielectric Polarization & Electrostatic Boundary Conditions',
        body: 'ডাইইলেকট্রিক (অপরিবাহী) পদার্থে বাহ্যিক তড়িৎক্ষেত্র প্রয়োগ করলে ধনাত্মক ও ঋণাত্মক আধান সামান্য সরে গিয়ে অসংখ্য ক্ষুদ্র ডাইপোল তৈরি করে — একে **Polarization (P)** বলে।',
        bullets: [
          'Polarization (P) ও Susceptibility (χ_e): একক আয়তনে ডাইপোল মোমেন্ট **P = χ_e ε₀ E**। অতএব **D = ε₀ E + P = ε₀ (1 + χ_e) E = ε₀ ε_r E = ε E**, যেখানে **ε_r = 1 + χ_e** হলো Dielectric Constant (Relative Permittivity)।',
          'Bound Charge Densities: পোলারাইজড ডাইইলেকট্রিকে আবদ্ধ চার্জ **ρ_pv = −∇ · P** (আয়তনে) এবং **ρ_ps = P · a_n** (পৃষ্ঠে)।',
          'ডাইইলেকট্রিক–ডাইইলেকট্রিক Boundary Conditions: (১) **Tangential উপাংশ সর্বদা অবিচ্ছিন্ন:** **E_t1 = E_t2** ⇒ **[[D_t1|ε₁]] = [[D_t2|ε₂]]** (∇×E = 0 থেকে প্রাপ্ত); (২) **Normal উপাংশ:** **D_n1 − D_n2 = ρ_s** (মুক্ত চার্জ ρ_s = 0 হলে **D_n1 = D_n2** ⇒ **ε₁ E_n1 = ε₂ E_n2**)।',
          'Refraction Law (ক্ষেত্ররেখার প্রতিসরণ): দুটি চার্জ-মুক্ত ডাইইলেকট্রিকের সীমানায় অভিলম্বের সাথে কোণ θ₁ ও θ₂ হলে: **[[tan θ₁|tan θ₂]] = [[ε_r1|ε_r2]]**! মনে রাখো: বেশি ε_r যুক্ত মাধ্যমে E কমে যায় এবং ক্ষেত্ররেখা অভিলম্ব থেকে দূরে সরে যায়!',
          'Conductor–Dielectric Boundary Conditions: স্থির অবস্থায় আদর্শ পরিবাহীর ভেতরে **E = 0** ও সম্পূর্ণ চার্জ পৃষ্ঠে থাকে! তাই পরিবাহীর পৃষ্ঠে: **E_t = 0**, **D_t = 0**, এবং **D_n = ε E_n = ρ_s** (অর্থাৎ তড়িৎক্ষেত্র সর্বদা পরিবাহীর পৃষ্ঠে লম্ব থাকে!)।',
          'Dielectric Breakdown Strength (E_bd): যে সর্বোচ্চ তড়িৎক্ষেত্রে অন্তরক ভেঙে পরিবাহী হয়ে যায় (বাতাসে **≈ 3 × 10⁶ V/m = 30 kV/cm**; তেল/মাইকাতে আরও অনেক বেশি)। এটি করোনা ডিসচার্জ ও ক্যাবল ইনসুলেশন ডিজাইনের ভিত্তি!'
        ]
      },
      {
        heading: 'Capacitance Geometries, Electrostatic Energy Density, Poisson’s & Laplace’s Equations',
        body: 'যেকোনো দুটি পরিবাহীর ধারকত্ব কেবল তাদের **জ্যামিতি ও মধ্যবর্তী ডাইইলেকট্রিক মাধ্যমের (ε)** ওপর নির্ভর করে — ভোল্টেজ বা চার্জের ওপর নয়: **C = [[Q|V]]**।',
        bullets: [
          'Parallel-Plate Capacitor: ক্ষেত্রফল A ও ব্যবধান d হলে **C = [[ε A|d]] = [[ε₀ ε_r A|d]]**। দুটি সিরিজে ডাইইলেকট্রিক (d₁, ε₁ এবং d₂, ε₂) থাকলে প্রতিটি মাধ্যমে ফ্লাক্স ঘনত্ব D সমান বলে **E₁/E₂ = ε₂/ε₁** (কম ε_r-এর মাধ্যমে অর্থাৎ বাতাস/ভয়েডে বৈদ্যুতিক চাপ বেশি!)।',
          'Coaxial Capacitor (প্রতি একক দৈর্ঘ্যে): অভ্যন্তরীণ ব্যাসার্ধ a ও বহিঃস্থ b হলে **[[C|L]] = [[2π ε|ln(b / a)]]** (F/m)। কেবলের ইনার পৃষ্ঠে সর্বোচ্চ স্ট্রেস **E_max = [[V|a ln(b / a)]]**; সর্বনিম্ন স্ট্রেসের অনুকূল অনুপাত **[[b|a]] = e ≈ 2.718** (ln(b/a) = 1)!',
          'Spherical Capacitor: ব্যাসার্ধ a ও b (b > a) হলে **C = [[4π ε|(1/a − 1/b)]] = [[4π ε a b|b − a]]**। বিচ্ছিন্ন গোলক (b → ∞): **C = 4π ε a** (পৃথিবীর ধারকত্ব ≈ 711 μF!)।',
          'Electrostatic Energy ও Energy Density: ধারকে সঞ্চিত শক্তি **W_E = [[1|2]] C V² = [[Q²|2 C]] = [[1|2]] Q V**। যেকোনো তড়িৎক্ষেত্রে একক আয়তনে সঞ্চিত শক্তি (**Energy Density**): **w_E = [[1|2]] D · E = [[1|2]] ε E² = [[D²|2 ε]]** (J/m³)।',
          'Poisson’s & Laplace’s Equations: ∇·D = ρ_v-এ D = εE ও E = −∇V বসালে (সুষম মাধ্যমে) **Poisson’s Equation:** **∇²V = −[[ρ_v|ε]]**। চার্জ-মুক্ত অঞ্চলে (ρ_v = 0) **Laplace’s Equation:** **∇²V = 0** (Harmonic function; অনন্য সমাধান নিশ্চিত করে **Uniqueness Theorem**!)।',
          'Laplace সমাধানের ব্যবহার: দুটি সমান্তরাল প্লেট, কো-অ্যাক্সিয়াল কেবল বা কনসেন্ট্রিক গোলকের মাঝে ভোল্টেজ বণ্টন (V = A x + B, A ln ρ + B, বা A/r + B) সরাসরি Laplace সমীকরণ সমাধান করে পাওয়া যায়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Standard Symmetric Electrostatic Field, Potential & Capacitance Formulas',
        headers: ['Geometry / Charge Distribution', 'Region', 'Electric Field E', 'Potential / Capacitance', 'Decay Law', 'Key Exam Application'],
        rows: [
          ['Point Charge Q', 'r > 0', 'Q / (4πεr²) a_r', 'V = Q / (4πεr)', 'E ∝ 1/r²', 'Coulomb base law'],
          ['Infinite Line Charge ρ_L', 'ρ > 0', 'ρ_L / (2περ) a_ρ', 'V_AB = (ρ_L/2πε) ln(b/a)', 'E ∝ 1/ρ', 'Overhead TX line corona'],
          ['Infinite Sheet Charge ρ_s', 'All z', 'ρ_s / (2ε) a_n', 'V varies linearly with z', 'Uniform (const)', 'Capacitor modeling'],
          ['Hollow Spherical Shell (a)', 'r < a (inside)', '0 (Zero!)', 'V = Q / (4πεa) = const', 'Zero inside', 'Faraday Cage shielding'],
          ['Solid Uniform Sphere (ρ_v, a)', 'r ≤ a (inside)', '(ρ_v r) / (3ε) a_r', 'Max E at surface r = a', 'E ∝ r (linear)', 'Atomic/charge cloud model'],
          ['Solid Uniform Sphere (ρ_v, a)', 'r ≥ a (outside)', '(ρ_v a³) / (3εr²) a_r', 'V = Q / (4πεr)', 'E ∝ 1/r²', 'Equivalent to point Q'],
          ['Electric Dipole (p = Qd)', 'r ≫ d', '(p/4πεr³)(2cosθ a_r+sinθ a_θ)', 'V = (p cos θ) / (4πεr²)', 'E ∝ 1/r³', 'Dielectric polarization'],
          ['Parallel-Plate Cap (A, d)', 'Between plates', 'V / d = ρ_s / ε', 'C = ε A / d', 'Uniform', 'LV/HV capacitors'],
          ['Coaxial Cable (a, b)', 'a < ρ < b', 'V / [ρ ln(b/a)] a_ρ', 'C/L = 2πε / ln(b/a)', 'Max E at ρ = a', 'Optimum b/a = e ≈ 2.718']
        ]
      },
      {
        title: 'Table 4.2: Vector Calculus Operators, Physical Meaning & Fundamental Theorems',
        headers: ['Operator / Theorem', 'Notation', 'Input → Output', 'Zero Condition Meaning', 'Maxwell / EM Equation', 'Key Identity'],
        rows: [
          ['Gradient', '∇V', 'Scalar → Vector', 'Constant potential region', 'E = −∇V', '∇×(∇V) ≡ 0'],
          ['Divergence', '∇·A', 'Vector → Scalar', 'Solenoidal (no source/sink)', '∇·D = ρ_v,  ∇·B = 0', '∇·(∇×A) ≡ 0'],
          ['Curl', '∇×A', 'Vector → Vector', 'Irrotational (conservative)', '∇×E = 0,  ∇×H = J', 'Stoke’s source test'],
          ['Laplacian', '∇²V = ∇·(∇V)', 'Scalar → Scalar', 'Charge-free (Laplace)', '∇²V = −ρ_v/ε (Poisson)', 'Linear differential eq.'],
          ['Divergence Theorem', '∮ A·dS = ∫(∇·A)dv', 'Closed S ↔ Vol V', 'Net outward flux = 0', 'Gauss diff ↔ int form', 'Works for any closed S'],
          ['Stokes’ Theorem', '∮ A·dl = ∫(∇×A)·dS', 'Closed L ↔ Open S', 'Conservative line int = 0', 'KVL / Ampère diff ↔ int', 'Right-hand thumb rule'],
          ['Conservative Field', '∮ E·dl = 0', 'Path-independent', 'Work around loop = 0', 'Static E-field', 'V_AB independent of path'],
          ['Solenoidal Field', '∮ B·dS = 0', 'Closed flux lines', 'No magnetic monopoles', 'Static/dynamic B-field', 'Flux in = Flux out'],
          ['Uniqueness Theorem', 'Unique V for BCs', 'Fixed boundary V', 'One & only one solution', 'Laplace/Poisson solver', 'Method of Images basis']
        ]
      },
      {
        title: 'Table 4.3: Electrostatic Boundary Conditions & Dielectric Constants Reference',
        headers: ['Boundary / Medium', 'Tangential Condition', 'Normal Condition', 'Refraction / Property', 'Typical ε_r / E_bd', 'Practical Consequence'],
        rows: [
          ['Dielectric 1 ↔ Dielectric 2', 'E_t1 = E_t2', 'D_n1 − D_n2 = ρ_s', 'tan θ₁ / tan θ₂ = ε_r1 / ε_r2', 'Free charge ρ_s = 0 usually', 'E_t continuous always'],
          ['Charge-free Interface', 'D_t1/ε₁ = D_t2/ε₂', 'ε₁ E_n1 = ε₂ E_n2', 'Higher ε_r → lower E_n', 'V_1 = V_2 continuous', 'Air void sees highest stress!'],
          ['Conductor ↔ Dielectric', 'E_t = 0, D_t = 0', 'D_n = ε E_n = ρ_s', 'E always ⊥ to surface', 'Inside conductor E = 0', 'Equipotential surface'],
          ['Free Space / Vacuum', 'Base reference', 'ε₀ = 8.854×10⁻¹² F/m', 'χ_e = 0', 'ε_r = 1.000', 'ε₀ ≈ (1/36π)×10⁻⁹ F/m'],
          ['Dry Air (STP)', 'Corona onset limit', 'Breakdown ≈ 30 kV/cm', 'Peak value 3×10⁶ V/m', 'ε_r ≈ 1.0006', 'HV line spacing design'],
          ['Transformer Oil', 'Insulant & coolant', 'High E_bd', '≈ 10–15 kV/mm', 'ε_r ≈ 2.2–2.5', 'Power transformer tank'],
          ['XLPE Cable Insulation', 'Modern HV/EHV cable', 'Low tan δ', 'Low dielectric loss', 'ε_r ≈ 2.3', '132/230 kV UG cables'],
          ['Mica / Porcelain', 'Capacitor / insulator', 'High rigidity', 'Very high breakdown', 'ε_r ≈ 5–7', 'Disc insulators / caps'],
          ['Pure Water / BaTiO₃', 'Polar dielectric', 'Very high χ_e', 'Strong dipole alignment', 'ε_r ≈ 80 / 1000+', 'Compact ceramic caps']
        ]
      }
    ],
    formulas: [
      {
        name: 'Divergence & Stokes’ Integral Theorems',
        eq: '∮_S A · dS = ∫_V (∇ · A) dv   |   ∮_L A · dl = ∫_S (∇ × A) · dS',
        note: 'Connects integral and differential forms of Maxwell’s equations.'
      },
      {
        name: 'Coulomb’s Law & Electric Field / Flux Density',
        eq: 'F = [[Q₁ Q₂|4π ε R²]] a_R   |   D = ε E = ε₀ ε_r E   (ε₀ = [[1|36π]] × 10⁻⁹ F/m)',
        note: 'ε₀ = 8.854 × 10⁻¹² F/m; E in V/m, D in C/m².'
      },
      {
        name: 'Gauss’s Law (Integral & Differential Forms)',
        eq: '∮_S D · dS = Q_enc   |   ∇ · D = ρ_v',
        note: 'Maxwell’s first equation for electrostatics.'
      },
      {
        name: 'Infinite Line & Sheet Charge Fields',
        eq: 'E_line = [[ρ_L|2π ε ρ]] a_ρ   |   E_sheet = [[ρ_s|2 ε]] a_n',
        note: 'Sheet field is uniform and independent of distance.'
      },
      {
        name: 'Electric Potential & Gradient Relation',
        eq: 'V_AB = −∫_B^A E · dl   |   E = −∇V   |   ∇ × E = 0',
        note: 'Static E-field is conservative and perpendicular to equipotential surfaces.'
      },
      {
        name: 'Electric Dipole Potential (Far Field r ≫ d)',
        eq: 'V = [[p · a_r|4π ε₀ r²]] = [[Q d cos θ|4π ε₀ r²]]   (p = Q d)',
        note: 'Dipole potential decays as 1/r² and field decays as 1/r³.'
      },
      {
        name: 'Dielectric Polarization & Boundary Conditions',
        eq: 'D = ε₀ E + P = ε₀ (1 + χ_e) E   |   E_t1 = E_t2,  D_n1 − D_n2 = ρ_s',
        note: 'Charge-free refraction law: tan θ₁ / tan θ₂ = ε_r1 / ε_r2.'
      },
      {
        name: 'Coaxial & Spherical Capacitance',
        eq: '[[C|L]]_coax = [[2π ε|ln(b / a)]]   |   C_sph = [[4π ε a b|b − a]]   |   C_plate = [[ε A|d]]',
        note: 'Optimum HV coaxial stress occurs at b/a = e ≈ 2.718.'
      },
      {
        name: 'Electrostatic Energy & Energy Density',
        eq: 'W_E = [[1|2]] C V² = [[1|2]] ∫_V D · E dv   |   w_E = [[1|2]] ε E² = [[D²|2 ε]]',
        note: 'Energy density w_E is measured in J/m³.'
      },
      {
        name: 'Poisson’s & Laplace’s Equations',
        eq: '∇²V = −[[ρ_v|ε]]  (Poisson)   |   ∇²V = 0  (Laplace, ρ_v = 0)',
        note: 'Solved with boundary conditions for unique potential distribution.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 4.1: Divergence, Curl & Conservative Field Check + Volume Charge Density',
        problem: 'Given the electric flux density D = (2 x y z) a_x + (x² z) a_y + (x² y + 3 z²) a_z C/m² in free space, find: (a) volume charge density ρ_v at point P(1, 2, 3), and (b) verify whether the corresponding electric field E = D/ε₀ is conservative (check ∇ × E).',
        steps: `Given Data:
D_x = 2 x y z
D_y = x² z
D_z = x² y + 3 z²
Point P(x, y, z) = (1, 2, 3)

Step 1 (Divergence Theorem / Differential Gauss’s Law):
Formula: ρ_v = ∇ · D = [[∂D_x|∂x]] + [[∂D_y|∂y]] + [[∂D_z|∂z]]
[[∂D_x|∂x]] = [[∂(2xyz)|∂x]] = 2 y z
[[∂D_y|∂y]] = [[∂(x²z)|∂y]] = 0
[[∂D_z|∂z]] = [[∂(x²y + 3z²)|∂z]] = 6 z
সুতরাং: ρ_v(x, y, z) = 2 y z + 6 z

Step 2 (Evaluate ρ_v at P(1, 2, 3)):
ρ_v(1, 2, 3) = 2(2)(3) + 6(3) = 12 + 18 = ==30.0 C/m³==

Step 3 (Check Curl ∇ × D to Verify Conservative Nature):
• x-component: [[∂D_z|∂y]] − [[∂D_y|∂z]] = x² − x² = 0
• y-component: [[∂D_x|∂z]] − [[∂D_z|∂x]] = 2xy − 2xy = 0
• z-component: [[∂D_y|∂x]] − [[∂D_x|∂y]] = 2xz − 2xz = 0
সুতরাং ∇ × D = 0 ⇒ **∇ × E = ==0==** (হ্যাঁ, ক্ষেত্রটি সম্পূর্ণ **Conservative / Irrotational**!)

Answer: ρ_v = ==30.0 C/m³==, ∇ × E = ==0 (Conservative)==`,
        shortcut: 'দ্রুত চেক: D = ∇(x²yz + z³)! যেহেতু কোনো গ্র্যাডিয়েন্ট ফিল্ডের কার্ল সর্বদা শূন্য (∇×∇V ≡ 0), তাই D সরাসরি conservative!'
      },
      {
        title: 'Example 4.2: Gauss’s Law — Solid Uniformly Charged Sphere (Inside & Outside Field)',
        problem: 'A solid dielectric sphere of radius a = 0.2 m carries a uniform volume charge density ρ_v = 10 nC/m³ in free space. Using Gauss’s law, find: (a) total charge Q, (b) electric field E at r = 0.1 m (inside), (c) maximum electric field E_max at the surface r = 0.2 m, and (d) E at r = 0.4 m (outside).',
        diagram: 'fig-em-electro-mag',
        steps: `Given Data:
Radius, a = 0.2 m
Volume charge density, ρ_v = 10 nC/m³ = 10 × 10⁻⁹ C/m³
Permittivity, ε₀ = 8.854 × 10⁻¹² F/m

Step 1 (Total Charge Q):
Q = ρ_v × [[4|3]] π a³ = (10 × 10⁻⁹) × [[4|3]] π (0.2)³
= (10 × 10⁻⁹) × 0.03351 = ==3.351 × 10⁻¹⁰ C== (0.3351 nC)

Step 2 (Inside Field at r = 0.1 m < a):
Formula: E_in = [[ρ_v r|3 ε₀]]
E(0.1) = [[10 × 10⁻⁹ × 0.1|3 × 8.854 × 10⁻¹²]] = [[10⁻⁹|26.562 × 10⁻¹²]] = ==37.65 V/m==

Step 3 (Maximum Field at Surface r = a = 0.2 m):
E_max = [[ρ_v a|3 ε₀]] = 2 × 37.65 = ==75.30 V/m==

Step 4 (Outside Field at r = 0.4 m > a):
Formula: E_out = [[Q|4π ε₀ r²]] = E_max × ([[a|r]])²
E(0.4) = 75.30 × ([[0.2|0.4]])² = 75.30 × [[1|4]] = ==18.82 V/m==

Answer: Q = ==0.335 nC==, E(0.1) = ==37.65 V/m==, E_max = ==75.30 V/m==, E(0.4) = ==18.82 V/m==`,
        shortcut: 'দ্রুত অনুপাত: গোলকের ভেতরে r = a/2 হলে E = E_max/2; আর বাইরে r = 2a হলে E = E_max/4! (ফাঁপা শেল হলে ভেতরে E = 0!)'
      },
      {
        title: 'Example 4.3: Dielectric Boundary Conditions & Field Refraction',
        problem: 'Two charge-free homogeneous dielectrics meet at the plane z = 0. Region 1 (z > 0) has ε_r1 = 2 and Region 2 (z < 0) has ε_r2 = 5. If the electric field in Region 1 is E₁ = 6 a_x − 4 a_y + 10 a_z V/m, calculate: (a) E₂ in Region 2, (b) D₂ in Region 2, and (c) the angle θ₁ and θ₂ that E₁ and E₂ make with the normal (z-axis).',
        steps: `Given Data:
Interface plane: z = 0 (Normal vector = a_z, Tangential = x, y)
Region 1: ε_r1 = 2, E₁ = 6 a_x − 4 a_y + 10 a_z V/m
Region 2: ε_r2 = 5, Free surface charge ρ_s = 0

Step 1 (Apply Boundary Conditions to Find E₂):
• Tangential continuity (E_t1 = E_t2):
E_2x = E_1x = 6 V/m,   E_2y = E_1y = −4 V/m
• Normal continuity (ε_r1 E_n1 = ε_r2 E_n2 since ρ_s = 0):
E_2z = [[ε_r1|ε_r2]] E_1z = [[2|5]] × 10 = ==4.0 V/m==
অতএব: **E₂ = ==6 a_x − 4 a_y + 4 a_z V/m==**

Step 2 (Flux Density D₂):
D₂ = ε₀ ε_r2 E₂ = 5 ε₀ (6 a_x − 4 a_y + 4 a_z) = ==ε₀ (30 a_x − 20 a_y + 20 a_z) C/m²==
(সংখ্যাগতভাবে: ε₀ = 8.854 pF/m বসিয়ে D₂ = 265.6 a_x − 177.1 a_y + 177.1 a_z pC/m²)

Step 3 (Angles with Normal θ₁ & θ₂):
E_t = √(6² + (−4)²) = √52 = 7.211 V/m
tan θ₁ = [[E_t|E_1z]] = [[7.211|10]] = 0.7211 ⇒ θ₁ = ==35.80°==
tan θ₂ = [[E_t|E_2z]] = [[7.211|4]] = 1.8028 ⇒ θ₂ = ==60.98°==
(যাচাই: tan θ₁ / tan θ₂ = 0.7211 / 1.8028 = 0.400 = ε_r1 / ε_r2 = 2/5 ✓)

Answer: E₂ = ==6 a_x − 4 a_y + 4 a_z V/m==, θ₁ = ==35.8°==, θ₂ = ==61.0°==`,
        shortcut: 'খেয়াল রাখো: ε_r বাড়লে (2 → 5) tangential উপাংশ অপরিবর্তিত থাকে, কিন্তু normal উপাংশ ঠিক 2/5 গুণ কমে যায় (10 → 4) এবং ক্ষেত্ররেখা অভিলম্ব থেকে দূরে সরে যায় (35.8° → 61.0°)!'
      },
      {
        title: 'Example 4.4: Coaxial HV Cable Capacitance, Maximum Dielectric Stress & Optimum Design',
        problem: 'A single-core underground coaxial cable has conductor radius a = 1.0 cm, inner sheath radius b = 3.0 cm, insulation relative permittivity ε_r = 3.0, and operates at V = 33 kV (peak). Find: (a) capacitance per km, (b) maximum electric field stress E_max at the conductor surface, (c) electrostatic energy stored per km, and (d) the minimum possible E_max if b = 3.0 cm is fixed and conductor radius a is optimized.',
        steps: `Given Data:
Conductor radius, a = 1.0 cm = 0.01 m
Sheath inner radius, b = 3.0 cm = 0.03 m ⇒ b/a = 3
Dielectric: ε_r = 3.0, ε₀ = 8.854 × 10⁻¹² F/m
Voltage, V = 33 kV = 33,000 V
Length, L = 1 km = 1000 m

Step 1 (Capacitance per km):
Formula: [[C|L]] = [[2π ε₀ ε_r|ln(b / a)]]
ln(3) = 1.0986
[[C|L]] = [[2π × 8.854 × 10⁻¹² × 3.0|1.0986]] = [[1.6690 × 10⁻¹⁰|1.0986]] = 1.519 × 10⁻¹⁰ F/m
For 1 km: C = 1.519 × 10⁻¹⁰ × 1000 = ==0.1519 μF/km== (151.9 nF/km)

Step 2 (Maximum Stress E_max at ρ = a):
Formula: E_max = [[V|a ln(b / a)]]
E_max = [[33,000|0.01 × 1.0986]] = ==3.004 × 10⁶ V/m== (==30.04 kV/cm==)

Step 3 (Energy Stored per km):
Formula: W_E = [[1|2]] C V²
W_E = [[1|2]] × (0.1519 × 10⁻⁶) × (33,000)² = ==82.71 J/km==

Step 4 (Optimal Conductor Radius for Minimum Stress):
শর্ত: [[b|a_opt]] = e = 2.7183 ⇒ a_opt = [[3.0|2.7183]] = ==1.104 cm==
E_min = [[V|a_opt]] = [[33,000|0.01104]] = ==29.90 kV/cm== (প্রায় সর্বোত্তম মান!)

Answer: C = ==0.152 μF/km==, E_max = ==30.04 kV/cm==, W_E = ==82.71 J/km==, a_opt = ==1.104 cm==`,
        shortcut: 'কো-অ্যাক্সিয়াল কেবলে সর্বনিম্ন স্ট্রেসের গোল্ডেন রুল: b/a = e ≈ 2.718 হলে ln(b/a) = 1 এবং E_max = V/a হয়!'
      },
      {
        title: 'Example 4.5: Laplace’s Equation & Two-Layer Series Dielectric Capacitor Stress',
        problem: 'Part (A): Verify that V(x, y) = x² − y² + 4 x satisfies Laplace’s equation in a charge-free region and find E at (1, 2). Part (B): A parallel-plate capacitor (d = 10 mm total) has two dielectric layers: Layer 1 (air gap, d₁ = 2 mm, ε_r1 = 1) and Layer 2 (bakelite, d₂ = 8 mm, ε_r2 = 4). If V = 10 kV is applied across the plates, find the electric field E₁ in the air gap and E₂ in bakelite.',
        steps: `Part (A) — Laplace Verification:
V(x, y) = x² − y² + 4 x
[[∂²V|∂x²]] = 2,   [[∂²V|∂y²]] = −2,   [[∂²V|∂z²]] = 0
∇²V = 2 + (−2) + 0 = ==0== (হ্যাঁ, Laplace সমীকরণ সিদ্ধ!)
E = −∇V = −(2x + 4) a_x + (2y) a_y
At (1, 2): E = −(2+4) a_x + 4 a_y = ==−6 a_x + 4 a_y V/m==

Part (B) — Series Dielectrics Stress:
স্বাভাবিক ফ্লাক্স ঘনত্ব সমান: D = ε₀ ε_r1 E₁ = ε₀ ε_r2 E₂ ⇒ E₁ = 4 E₂!
মোট ভোল্টেজ: V = E₁ d₁ + E₂ d₂
10,000 = (4 E₂)(0.002) + E₂ (0.008) = 0.008 E₂ + 0.008 E₂ = 0.016 E₂
E₂ = [[10,000|0.016]] = ==625 kV/m== (6.25 kV/cm)
E₁ = 4 × 625 = ==2500 kV/m== (==25.0 kV/cm== — বাতাসের ব্রেকডাউন 30 kV/cm-এর বিপজ্জনকভাবে কাছাকাছি!)

Answer: (A) ∇²V = ==0==, E(1,2) = ==−6 a_x + 4 a_y V/m==; (B) E₁(air) = ==25.0 kV/cm==, E₂(bakelite) = ==6.25 kV/cm==`,
        shortcut: 'সিরিজ ডাইইলেকট্রিকে ভোল্টেজ কম ε_r-এর স্তরে বেশি পড়ে! তাই হাই-ভোল্টেজ ইনসুলেশনে ক্ষুদ্র একটি Air Void থাকলেই সেখানে E বিশাল হয়ে আংশিক ডিসচার্জ (Partial Discharge) শুরু হয়!'
      }
    ],
    setterTraps: [
      'ফাঁপা গোলক বনাম নিরেট গোলকের ভেতরে E ফাঁদ: ফাঁপা/পরিবাহী গোলকের ভেতরে (r < a) **E = 0** কিন্তু বিভব শূন্য নয় (**V = Q/4πεa = ধ্রুব**)! আর সুষমভাবে চার্জিত নিরেট ডাইইলেকট্রিক গোলকের ভেতরে **E ∝ r** (শূন্য নয়, পৃষ্ঠে সর্বোচ্চ!)।',
      'Infinite Line vs Sheet বনাম Point vs Dipole Decay ফাঁদ: Sheet = ধ্রুব (r⁰), Infinite Line = 1/ρ, Point Charge = 1/r², আর Electric Dipole = **1/r³** (বিভব 1/r²)! প্রতি বছর BUET/BTCL পরীক্ষায় এটি আসে।',
      'Boundary Condition-এ D বনাম E উল্টে ফেলা ফাঁদ: চার্জ-মুক্ত সীমানায় **E_t1 = E_t2** (E tangential সমান) এবং **D_n1 = D_n2** (D normal সমান, অর্থাৎ ε₁E_n1 = ε₂E_n2)! কখনো E_n1 = E_n2 বসাবে না!',
      'সিরিজ ডাইইলেকট্রিকে Air Void বিপদ ফাঁদ: দুটি স্তরে D সমান হওয়ায় কম ε_r যুক্ত মাধ্যমের (বাতাসের!) ভেতরে তড়িৎক্ষেত্র **সবচেয়ে বেশি** হয় (E ∝ 1/ε_r) — ফলে মাত্র কয়েক mm বায়ু গ্যাপ থাকলে পুরা ইনসুলেশন ভেঙে পড়তে পারে!',
      'Vector অভেদ ফাঁদ: **∇×(∇V) ≡ 0** (গ্র্যাডিয়েন্টের কার্ল শূন্য) এবং **∇·(∇×A) ≡ 0** (কার্লের ডাইভারজেন্স শূন্য)! কোনো প্রশ্ন ∇×E ≠ 0 দেখলে বুঝবে সেটি স্ট্যাটিক ইলেক্ট্রোস্ট্যাটিক ক্ষেত্র হতেই পারে না (Faraday-র সময়-পরিবর্তনশীল ক্ষেত্র)।',
      'Coaxial কেবলে সর্বোচ্চ স্ট্রেস কোথায়? ফাঁদ: অনেকে মনে করে মাঝখানে বা আউটার শিল্ডে; প্রকৃতপক্ষে **ρ = a (ইনার কন্ডাক্টর পৃষ্ঠে)** E সর্বোচ্চ! আর অপটিমাম ডিজাইনে b/a = **e ≈ 2.718** (যেখানে ln(b/a) = 1)।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Vector Calculus ও Electrostatics সমস্যা সমাধানের ৩-ধাপ ফ্রেমওয়ার্ক: (১) প্রতিসাম্য শনাক্ত করো — Spherical (বিন্দু/গোলক), Cylindrical (লাইন/কো-অ্যাক্সিয়াল), নাকি Cartesian (শিট/প্লেট) — এবং ∮ D·dS = Q_enc ব্যবহার করো; (২) বিভব বা সীমানা শর্ত থাকলে আগে E_t1 = E_t2 ও D_n1 − D_n2 = ρ_s বসাও, আর চার্জ-মুক্ত অঞ্চলে ∇²V = 0 যাচাই করো; (৩) একক ও ধ্রুবক চেক করো — ε₀ = 8.854×10⁻¹² F/m ≈ 1/(36π)×10⁻⁹ F/m, V/m বনাম kV/cm (1 kV/cm = 10⁵ V/m), এবং w_E = ½εE² (J/m³)।',
    mcqs: [
      {
        q: 'Which vector identity is identically equal to zero for any twice-differentiable scalar field V?',
        options: ['∇ · (∇V)', '∇ × (∇V)', '∇(∇²V)', 'V (∇V)'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'যেকোনো স্কেলার ফিল্ডের গ্র্যাডিয়েন্টের কার্ল সর্বদা শূন্য: ==∇ × (∇V) ≡ 0==। (এটিই স্থির তড়িৎক্ষেত্র E = −∇V-কে conservative প্রমাণ করে!)'
      },
      {
        q: 'The Divergence Theorem converts:',
        options: [
          'A closed line integral into a surface integral',
          'A closed surface integral into a volume integral',
          'A scalar into a vector',
          'A curl into a gradient'
        ],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Divergence Theorem: ∮_S A·dS = ∫_V (∇·A) dv — অর্থাৎ ==closed surface integral-কে volume integral==-এ রূপান্তর করে।'
      },
      {
        q: 'A vector field B satisfying ∇ · B = 0 everywhere is called:',
        options: ['Irrotational', 'Conservative', 'Solenoidal', 'Electrostatic'],
        ans: 2,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'ডাইভারজেন্স শূন্য (∇·B = 0) হলে ভেক্টর ক্ষেত্রটিকে ==Solenoidal== বলে (যেমন চৌম্বক ফ্লাক্স ডেনসিটি B — কোনো একক মেরু নেই!)।'
      },
      {
        q: 'What is the approximate numerical value of the permittivity of free space ε₀?',
        options: ['4π × 10⁻⁷ F/m', '8.854 × 10⁻¹² F/m', '3 × 10⁸ F/m', '1.6 × 10⁻¹⁹ F/m'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'ε₀ = [[1|36π]] × 10⁻⁹ F/m = ==8.854 × 10⁻¹² F/m== (আর μ₀ = 4π × 10⁻⁷ H/m)।'
      },
      {
        q: 'The electric field intensity due to an infinitely long straight line charge ρ_L at perpendicular distance ρ varies as:',
        options: ['1 / ρ', '1 / ρ²', '1 / ρ³', 'Independent of ρ'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Gauss’s law থেকে E = [[ρ_L|2π ε ρ]] a_ρ ⇒ ==1 / ρ== অনুপাতে কমে।'
      },
      {
        q: 'The electric field intensity due to an infinite uniform sheet of surface charge ρ_s in free space is:',
        options: ['ρ_s / ε₀', 'ρ_s / (2ε₀)', 'ρ_s / (4πε₀ r²)', 'ρ_s / (2πε₀ r)'],
        ans: 1,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'অসীম সমতল শিটের জন্য তড়িৎক্ষেত্র দূরত্ব-নিরপেক্ষ ও সুষম: E = ==ρ_s / (2ε₀)==।'
      },
      {
        q: 'Inside a hollow charged conducting spherical shell of radius a carrying total charge Q, the electric field E and potential V are respectively:',
        options: [
          'E = 0 and V = 0',
          'E = 0 and V = Q / (4πε₀ a)',
          'E = Q / (4πε₀ a²) and V = 0',
          'E ∝ r and V = constant'
        ],
        ans: 1,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'ফাঁপা পরিবাহী গোলকের ভেতরে কোনো আবদ্ধ চার্জ নেই বলে **E = 0**; কিন্তু যেহেতু E = −dV/dr = 0, তাই বিভব পৃষ্ঠের সমান ধ্রুব থাকে: V = ==Q / (4πε₀ a)==!'
      },
      {
        q: 'Inside a uniformly charged non-conducting solid sphere of radius a (volume density ρ_v), the electric field E for r < a is:',
        options: ['0', 'ρ_v r / (3ε)', 'ρ_v a / (3ε)', 'Q / (4πεr²)'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Q_enc = (4/3)πr³ ρ_v বসিয়ে Gauss’s law থেকে E(4πr²) = Q_enc/ε ⇒ E = ==ρ_v r / (3ε)== (ব্যাসার্ধ r-এর সাথে রৈখিকভাবে বাড়ে!)।'
      },
      {
        q: 'The far-field electric field intensity of an electric dipole decays with distance r as:',
        options: ['1 / r', '1 / r²', '1 / r³', '1 / r⁴'],
        ans: 2,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'ডাইপোলের বিভব V ∝ 1/r², তাই গ্র্যাডিয়েন্ট E = −∇V কমে ==1 / r³== হারে!'
      },
      {
        q: 'Which static electric field relation directly gives rise to Kirchhoff’s Voltage Law (KVL)?',
        options: ['∮ D · dS = Q_enc', '∮ E · dl = 0', '∇ · B = 0', 'D = ε E'],
        ans: 1,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'যেকোনো বদ্ধ পথে মোট বিভব পার্থক্য শূন্য: **∮ E · dl = ==0==** (Conservative field) — এটাই KVL (ΣV = 0)-এর মূল ভিত্তি।'
      },
      {
        q: 'At a charge-free boundary between two different dielectrics (ε₁ and ε₂), which pair of conditions is ALWAYS true?',
        options: [
          'E_t1 = E_t2 and E_n1 = E_n2',
          'E_t1 = E_t2 and D_n1 = D_n2',
          'D_t1 = D_t2 and E_n1 = E_n2',
          'D_t1 = D_t2 and D_n1 = D_n2'
        ],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'চার্জ-মুক্ত সীমানায় (ρ_s = 0) tangential তড়িৎক্ষেত্র E_t1 = ==E_t2== এবং normal ফ্লাক্স ঘনত্ব D_n1 = ==D_n2== (অর্থাৎ ε₁E_n1 = ε₂E_n2)!'
      },
      {
        q: 'If the electric field lines pass from air (ε_r1 = 1) into a dielectric (ε_r2 = 4) at an angle of θ₁ = 30° to the normal, tan θ₂ equals:',
        options: ['4 tan 30°', '0.25 tan 30°', 'tan 30°', '2 tan 30°'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Refraction law: [[tan θ₁|tan θ₂]] = [[ε_r1|ε_r2]] ⇒ tan θ₂ = [[ε_r2|ε_r1]] tan θ₁ = [[4|1]] tan 30° = ==4 tan 30°=='
      },
      {
        q: 'In a single-core coaxial cable with conductor radius a and outer sheath inner radius b, the electric field stress is maximum at:',
        options: [
          'Outer sheath surface (ρ = b)',
          'Midway between a and b',
          'Inner conductor surface (ρ = a)',
          'Uniform everywhere'
        ],
        ans: 2,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'E(ρ) = [[V|ρ ln(b/a)]] — ব্যাসার্ধ ρ যত ছোট, E তত বেশি! তাই সর্বোচ্চ স্ট্রেস থাকে ==inner conductor surface==-তে (ρ = a)।'
      },
      {
        q: 'For minimum peak electric field stress in a coaxial cable with fixed outer sheath radius b, the optimum ratio b/a is:',
        options: ['2.0', 'e ≈ 2.718', 'π ≈ 3.1416', '√2 ≈ 1.414'],
        ans: 1,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'E_max = V / [a ln(b/a)]-কে a-এর সাপেক্ষে মিনিমাইজ করলে ln(b/a) = 1 ⇒ b/a = ==e ≈ 2.718=='
      },
      {
        q: 'The capacitance per unit length of a coaxial cable with radii a, b and permittivity ε is:',
        options: ['2πε / ln(b/a)', 'ε ln(b/a) / (2π)', '4πε ab / (b−a)', 'ε A / d'],
        ans: 0,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'কো-অ্যাক্সিয়াল কেবলের প্রতি একক দৈর্ঘ্যে ধারকত্ব: C/L = ==2πε / ln(b/a)== (F/m)।'
      },
      {
        q: 'If a parallel-plate capacitor has two series dielectric layers of equal thickness with ε_r1 = 1 (air) and ε_r2 = 5, the electric field in the air layer compared to the second layer is:',
        options: ['5 times smaller', 'Equal', '5 times larger', '25 times larger'],
        ans: 2,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'সিরিজে D = ε₁E₁ = ε₂E₂ ⇒ E₁ / E₂ = ε₂ / ε₁ = 5/1 = ==5 times larger== (তাই বায়ু গ্যাপে সবার আগে ব্রেকডাউন ঘটে!)।'
      },
      {
        q: 'The electrostatic energy density stored in a linear isotropic dielectric medium is:',
        options: ['ε E', '½ ε E²', 'ε E²', '½ D / E'],
        ans: 1,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'একক আয়তনে স্থির-তড়িৎ শক্তি ঘনত্ব: w_E = ½ D·E = ==½ ε E²== = D²/(2ε) (J/m³)।'
      },
      {
        q: 'In a homogeneous medium with permittivity ε and volume charge density ρ_v, Poisson’s equation is:',
        options: ['∇²V = 0', '∇²V = −ρ_v / ε', '∇²V = +ρ_v / ε', '∇ · E = 0'],
        ans: 1,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '∇·(εE) = ρ_v-এ E = −∇V বসালে পাওয়া যায় Poisson’s equation: ∇²V = ==−ρ_v / ε== (ρ_v = 0 হলে Laplace: ∇²V = 0)।'
      },
      {
        q: 'The approximate dielectric breakdown strength of dry air at STP is:',
        options: ['3 kV/cm', '30 kV/cm (3 × 10⁶ V/m)', '300 kV/cm', '0.3 kV/cm'],
        ans: 1,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'সাধারণ তাপমাত্রা ও চাপে শুষ্ক বাতাসের পিক ব্রেকডাউন স্ট্রেংথ প্রায় ==30 kV/cm (3 × 10⁶ V/m)== (RMS ≈ 21.2 kV/cm)।'
      },
      {
        q: 'Given D = (3 x²) a_x + (2 y) a_y + (z) a_z C/m², the volume charge density ρ_v at point (1, 0, 2) is:',
        options: ['6 C/m³', '8 C/m³', '9 C/m³', '3 C/m³'],
        ans: 2,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'ρ_v = ∇ · D = [[∂(3x²)|∂x]] + [[∂(2y)|∂y]] + [[∂z|∂z]] = 6x + 2 + 1 = 6x + 3\nAt (1, 0, 2): ρ_v = 6(1) + 3 = ==9 C/m³=='
      }
    ],
    written: [
      {
        q: 'State Gauss’s Law in both integral and differential forms. Using Gauss’s law, derive the electric field intensity E everywhere for (a) a uniformly charged solid non-conducting sphere of radius a (volume charge density ρ_v) and (b) an infinite straight line charge (ρ_L C/m). Also sketch/describe the variation of E with radial distance.',
        marks: 15,
        diagram: 'fig-em-electro-mag',
        framework: '1. State ∮ D·dS = Q_enc and ∇·D = ρ_v (via Divergence theorem) | 2. Derive solid sphere E for r<a and r>a | 3. Derive line charge E = ρ_L/(2περ).',
        modelAnswer: `Step 1 (Gauss’s Law-এর দুটি রূপ):
• **Integral Form:** ∮_S D · dS = Q_enc
• **Differential Form:** Divergence Theorem প্রয়োগ করে ∫_V (∇·D) dv = ∫_V ρ_v dv ⇒ **∇ · D = ==ρ_v==**

Step 2 (Uniformly Charged Solid Sphere — ব্যাসার্ধ a):
• **ভেতরে (r < a):** গাউসীয় গোলকের মধ্যে আবদ্ধ চার্জ Q_enc = [[4|3]] π r³ ρ_v।
D_r (4π r²) = [[4|3]] π r³ ρ_v ⇒ **E_in = ==[[ρ_v r|3 ε]] a_r==** (ব্যাসার্ধ r-এর সাথে রৈখিকভাবে বাড়ে!)।
• **পৃষ্ঠে (r = a):** E_max = [[ρ_v a|3 ε]] (সর্বোচ্চ!)।
• **বাইরে (r > a):** Q_enc = Q = [[4|3]] π a³ ρ_v ⇒ **E_out = ==[[Q|4π ε r²]] a_r==** = [[ρ_v a³|3 ε r²]] a_r (1/r² হারে কমে!)।

Step 3 (Infinite Line Charge ρ_L C/m):
ব্যাসার্ধ ρ ও দৈর্ঘ্য L-এর কো-অ্যাক্সিয়াল সিলিন্ডার নিলে Q_enc = ρ_L L এবং দুই প্রান্তে D·dS = 0 (সমান্তরাল)। কেবল বক্রতলে:
D_ρ (2π ρ L) = ρ_L L ⇒ **E = ==[[ρ_L|2π ε ρ]] a_ρ==** (1/ρ হারে কমে!)।`
      },
      {
        q: 'Derive the electrostatic boundary conditions at the interface between (a) two homogeneous dielectrics (ε₁ and ε₂) with free surface charge density ρ_s, and (b) a conductor and a dielectric. Also derive the field refraction law tan θ₁ / tan θ₂ = ε_r1 / ε_r2 for a charge-free interface.',
        marks: 15,
        framework: '1. Closed rectangular loop for ∮ E·dl = 0 ⇒ E_t1 = E_t2 | 2. Gaussian pillbox for ∮ D·dS = Q_enc ⇒ D_n1 − D_n2 = ρ_s | 3. Conductor-dielectric special case (E=0 inside) | 4. Refraction law.',
        modelAnswer: `Step 1 (Tangential Boundary Condition — Closed Loop):
সীমানার দুই পাশে Δw প্রস্থ ও অতি ক্ষুদ্র Δh উচ্চতার আয়তাকার লুপ নিয়ে ∮ E·dl = 0 প্রয়োগ করলে (Δh → 0):
E_t1 Δw − E_t2 Δw = 0 ⇒ **E_t1 = ==E_t2==** (অর্থাৎ [[D_t1|ε₁]] = [[D_t2|ε₂]])।

Step 2 (Normal Boundary Condition — Gaussian Pillbox):
সীমানাকে ছেদ করে ক্ষুদ্র ক্ষেত্রফল ΔS ও Δh → 0 উচ্চতার সিলিন্ডার/পিলবক্সে ∮ D·dS = Q_enc = ρ_s ΔS প্রয়োগ করে:
(D_n1 − D_n2) ΔS = ρ_s ΔS ⇒ **D_n1 − D_n2 = ==ρ_s==**
চার্জ-মুক্ত সীমানায় (ρ_s = 0): **D_n1 = ==D_n2==** ⇒ ε₁ E_n1 = ε₂ E_n2।

Step 3 (Conductor–Dielectric Boundary):
আদর্শ পরিবাহীর ভেতরে E₂ = 0 ও D₂ = 0 ⇒ পরিবাহীর পৃষ্ঠে:
**E_t = ==0==**,  **D_n = ε E_n = ==ρ_s==** (ক্ষেত্ররেখা সর্বদা পৃষ্ঠে লম্ব!)।

Step 4 (Refraction Law — ρ_s = 0):
অভিলম্বের সাথে কোণ θ₁ ও θ₂ হলে: tan θ₁ = [[E_t1|E_n1]] এবং tan θ₂ = [[E_t2|E_n2]]।
E_t1 = E_t2 এবং ε₁E_n1 = ε₂E_n2 বসিয়ে ভাগ করলে:
**[[tan θ₁|tan θ₂]] = [[E_n2|E_n1]] = ==[[ε_r1|ε_r2]]==**`
      },
      {
        q: 'Derive the capacitance per unit length of a coaxial cable (inner radius a, outer radius b, permittivity ε) using both Gauss’s law and Laplace’s equation. Prove that the optimum ratio b/a for minimum maximum electric stress is b/a = e ≈ 2.718. Numerical: Find C/km and E_max for a = 1.5 cm, b = 4.0 cm, ε_r = 2.5, V = 66 kV.',
        marks: 20,
        framework: '1. Coaxial E = ρ_L/(2περ) → V = (ρ_L/2πε)ln(b/a) → C/L = 2πε/ln(b/a) | 2. Laplace verification (1/ρ)d/dρ(ρ dV/dρ) = 0 | 3. dE_max/da = 0 ⇒ b/a = e | 4. Solve numerical.',
        modelAnswer: `Step 1 (Coaxial Capacitance প্রতিপাদন — Gauss & Laplace):
ইনার কন্ডাক্টরে +ρ_L চার্জ/দৈর্ঘ্য ধরলে Gauss’s law থেকে:
E = [[ρ_L|2π ε ρ]] a_ρ  (a < ρ < b)
বিভব পার্থক্য: V = −∫_b^a E · dl = [[ρ_L|2π ε]] ln([[b|a]])
অতএব প্রতি একক দৈর্ঘ্যে ধারকত্ব:
**[[C|L]] = [[ρ_L|V]] = ==[[2π ε|ln(b / a)]]==** (F/m)
(Laplace যাচাই: [[1|ρ]] [[d|dρ]](ρ [[dV|dρ]]) = 0 ⇒ V = A ln ρ + B ⇒ একই ফল দেয়!)

Step 2 (সর্বনিম্ন স্ট্রেসের অনুকূল অনুপাত b/a = e):
সর্বোচ্চ স্ট্রেস (ρ = a-তে): E_max = [[V|a ln(b / a)]]
স্থির b ও V-এর জন্য [[d|da]][a ln([[b|a]])] = 0 সেট করে:
ln([[b|a]]) + a(−[[1|a]]) = 0 ⇒ ln([[b|a]]) = 1 ⇒ **[[b|a]] = ==e ≈ 2.718==**

Step 3 (Numerical Solution):
ln(b/a) = ln(4.0 / 1.5) = ln(2.667) = 0.9808
[[C|L]] = [[2π × 8.854 × 10⁻¹² × 2.5|0.9808]] = 1.418 × 10⁻¹⁰ F/m = ==0.1418 μF/km==
E_max = [[66,000|0.015 × 0.9808]] = ==4.486 × 10⁶ V/m (44.86 kV/cm)==`
      },
      {
        q: 'Write Poisson’s and Laplace’s equations and explain their physical significance. Using Laplace’s equation in Cartesian coordinates, derive the voltage V(x), electric field E, and capacitance C = εA/d of a parallel-plate capacitor with V(0) = 0 and V(d) = V_0. Also write the electrostatic energy density formula.',
        marks: 10,
        framework: '1. Derive ∇²V = −ρ_v/ε and set ρ_v = 0 for Laplace | 2. Integrate d²V/dx² = 0 with BCs | 3. Compute E, ρ_s, Q, C = εA/d and w_E = ½εE².',
        modelAnswer: `Step 1 (Poisson’s ও Laplace’s Equation):
∇·D = ρ_v, D = εE এবং E = −∇V একত্রিত করলে (সুষম মাধ্যমে):
• **Poisson’s Equation:** **∇²V = ==−[[ρ_v|ε]]==** (মুক্ত চার্জ-যুক্ত অঞ্চলের বিভব নির্ণয়)।
• **Laplace’s Equation (ρ_v = 0):** **∇²V = ==0==** (চার্জ-মুক্ত অঞ্চলে — Uniqueness Theorem অনুযায়ী নির্দিষ্ট বাউন্ডারি কন্ডিশনে এর সমাধান অনন্য!)।

Step 2 (Parallel-Plate Capacitor সমাধান):
1D Cartesian Laplace সমীকরণ: [[d²V|dx²]] = 0 ⇒ V(x) = A x + B
Boundary conditions:
• x = 0-তে V(0) = 0 ⇒ B = 0
• x = d-তে V(d) = V_0 ⇒ A = [[V_0|d]]
সুতরাং: **V(x) = ==[[V_0|d]] x==**
তড়িৎক্ষেত্র: **E = −∇V = ==−[[V_0|d]] a_x==** (সুষম!)
চার্জ ঘনত্ব: ρ_s = D_n = ε [[V_0|d]] ⇒ মোট চার্জ Q = ρ_s A = [[ε A|d]] V_0
অতএব ধারকত্ব: **C = [[Q|V_0]] = ==[[ε A|d]]==**

Step 3 (Energy Density):
একক আয়তনে সঞ্চিত স্থির-তড়িৎ শক্তি: **w_E = ==[[1|2]] ε E²==** = [[1|2]] D · E (J/m³)।`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
