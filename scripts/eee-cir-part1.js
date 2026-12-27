// ⚡ Electrical Circuits (DC & AC) — Part 1 (Chapters 1–4 | BCS Technical EEE 200 Written + BUET / PGCB / BPDB / DESCO / DPDC / BREB / Petrobangla AE)
// Reference: B.L. Theraja (Vol. I), Alexander & Sadiku (Fundamentals of Electric Circuits), Boylestad, Nilson & Riedel

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: DC Circuit Fundamentals, Ohm's Law, Series-Parallel, VDR/CDR & Wheatstone Bridge
  // =========================================================================
  {
    id: 'eee-cir-ch1-dc-basics-dividers',
    title: 'Chapter 1: DC Circuit Fundamentals, Ohm’s Law, Series-Parallel Reduction, VDR/CDR & Wheatstone Bridge Redrawing',
    textbook: 'B.L. Theraja (Vol. I, Ch. 1–2) • Alexander & Sadiku (Ch. 1–2) • BCS Technical EEE 200 Written & BUET / Power Sector AE',
    basicsBn: 'ডিসি সার্কিট ফান্ডামেন্টালস (DC Circuit Fundamentals) হলো সম্পূর্ণ তড়িৎ প্রকৌশল (Electrical Engineering) এবং BCS Technical EEE 200 Written ও BUET/PGCB/BPDB/DESCO/DPDC/BREB/Petrobangla Assistant Engineer নিয়োগ পরীক্ষার মূল ভিত্তি। প্রতি বছর প্রিলিমিনারি ও লিখিত পরীক্ষায় Series-Parallel Reduction (বিশেষত B.L. Theraja-র ক্লাসিক নেটওয়ার্ক), Voltage & Current Divider Rule (VDR/CDR), Passive Sign Convention, Dependent Sources, Source Transformation, তার টেনে লম্বা করার রোধ পরিবর্তন (Wire Stretching: R ∝ l²) এবং ত্রিভুজাকার সার্কিটকে Balanced Wheatstone Bridge-এ রূপান্তর করে সমাধান করার ওপর সরাসরি ১০–২০ নম্বরের প্রশ্ন আসে। এই অধ্যায়ে প্রতিটি সূত্র, ডেরিভেশন, ভেক্টর সার্কিট ডায়াগ্রাম এবং B.L. Theraja-র আদর্শ ধাপে ধাপে গাণিতিক সমাধান বাংলা-ইংরেজি হাইব্রিড ফরম্যাটে সাজানো হয়েছে যাতে দুর্বলতম শিক্ষার্থীও অনায়াসে পূর্ণ নম্বর তুলতে পারে।',
    sections: [
      {
        heading: 'Charge, Current, Voltage, Power, Energy & Passive Sign Convention',
        body: 'যেকোনো বৈদ্যুতিক সার্কিট বিশ্লেষণের শুরু হয় পাঁচটি মৌলিক ভৌত রাশি — চার্জ (q), তড়িৎ প্রবাহ (i), বিভব পার্থক্য বা ভোল্টেজ (v), ক্ষমতা (p) এবং শক্তি (w) — এবং এদের চিহ্ন প্রথা (Passive Sign Convention) নিখুঁতভাবে বোঝার মাধ্যমে।',
        bullets: [
          'Electric Charge (q) ও Current (i): ইলেকট্রনের চার্জ e = −1.602 × 10^-19 C; অর্থাৎ 1 C চার্জে থাকে 6.242 × 10^18 টি ইলেকট্রন। সময়ের সাপেক্ষে চার্জ প্রবাহের হারই তড়িৎ প্রবাহ: i = [[dq|dt]] (একক: Ampere, 1 A = 1 C/s)। প্রচলিত প্রবাহের দিক (Conventional Current) ধনাত্মক চার্জের প্রবাহের দিকে, যা ইলেকট্রন প্রবাহের ঠিক বিপরীত।',
          'Voltage / Potential Difference (v): একক ধনাত্মক চার্জকে এক বিন্দু থেকে অন্য বিন্দুতে সরাতে যে কাজ বা শক্তি ব্যয় হয়, তাকে ভোল্টেজ বলে: v_ab = [[dw|dq]] (একক: Volt, 1 V = 1 J/C)। এখানে v_ab = V_a − V_b = −v_ba।',
          'Power (p) ও Energy (w): কাজ করার হারকে ক্ষমতা বলে: p = [[dw|dt]] = [[dw|dq]] × [[dq|dt]] = v × i (একক: Watt)। নির্দিষ্ট সময়ে ব্যয়িত শক্তি w = ∫ p dt। বাণিজ্যিক বৈদ্যুতিক শক্তির একক 1 kWh (1 Board of Trade Unit) = 1000 W × 3600 s = ==3.6 × 10^6 J (3.6 MJ)==।',
          'Passive Sign Convention (BUET-এর প্রিয় ফাঁদ!): কোনো উপাদানের ধনাত্মক (+) প্রান্ত দিয়ে কারেন্ট প্রবেশ করলে p = +v i লেখা হয়। যদি ফলাফল **p > 0** হয়, তবে উপাদানটি ক্ষমতা **শোষণ (Absorb)** করছে (যেমন রোধক বা চার্জিং ব্যাটারি); আর যদি **p < 0** হয়, তবে উপাদানটি ক্ষমতা **সরবরাহ (Deliver / Supply)** করছে।',
          'Law of Conservation of Power (Tellegen’s Check): যেকোনো বদ্ধ বৈদ্যুতিক নেটওয়ার্কে সকল উপাদানের ক্ষমতার বীজগাণিতিক যোগফল শূন্য: Σp = 0, অর্থাৎ **Total Power Supplied = Total Power Absorbed**। পরীক্ষার খাতায় সমাধান সঠিক হয়েছে কিনা তা যাচাইয়ের সেরা উপায় হলো পাওয়ার ব্যালেন্স মিলিয়ে দেখা!'
        ]
      },
      {
        heading: 'Ohm’s Law, Resistance, Wire Stretching (Constant Volume) & Temperature Coefficient (α)',
        body: 'স্থির তাপমাত্রায় কোনো পরিবাহীর মধ্য দিয়ে প্রবাহিত কারেন্ট এর দুই প্রান্তের বিভব পার্থক্যের সমানুপাতিক — এটিই ওহমের সূত্র (V = I R)। তবে BCS ও BUET পরীক্ষায় সরাসরি V = I R এর চেয়ে তারের দৈর্ঘ্য-প্রস্থচ্ছেদ পরিবর্তন এবং তাপমাত্রার সাথে রোধের পরিবর্তন থেকে বেশি প্রশ্ন আসে।',
        bullets: [
          'Ohm’s Law ও Conductance: V = I R এবং I = G V, যেখানে রোধ R = ρ [[l|A]] (একক: Ω), আপেক্ষিক রোধ বা Resistivity ρ (একক: Ω·m) এবং পরিবাহিতা Conductance G = [[1|R]] (একক: Siemens, S বা mho ℧)। ওহমের সূত্র কেবল **Linear, Bilateral, Constant-Temperature** পরিবাহীর ক্ষেত্রে প্রযোজ্য; ডায়োড বা ভ্যাকুয়াম টিউবের ক্ষেত্রে নয়।',
          'Wire Stretching at Constant Volume (স্থির আয়তনে তার টেনে লম্বা করা): কোনো তারকে টেনে লম্বা বা চ্যাপ্টা করলে তার আয়তন V_vol = A × l ধ্রুবক থাকে (অর্থাৎ A = [[V_vol|l]])। ফলে R = ρ [[l|A]] = ρ [[l^2|V_vol]] = ρ [[V_vol|A^2]]। সুতরাং **R ∝ l²**, **R ∝ [[1|A²]]**, এবং ব্যাস d বা ব্যাসার্ধ r হলে **R ∝ [[1|d^4]] ∝ [[1|r^4]]**!',
          'শতকরা পরিবর্তনের দ্রুত সূত্র: তারের দৈর্ঘ্য n গুণ করলে নতুন রোধ R_new = ==n² R_old== (যেমন দৈর্ঘ্য দ্বিগুণ করলে রোধ ৪ গুণ হয়!)। আর দৈর্ঘ্য খুব ক্ষুদ্র x% (x ≤ 5%) বাড়ালে রোধ বাড়ে প্রায় **2x%** (যেমন 0.1% টানলে রোধ বাড়ে 0.2%)।',
          'Temperature Coefficient of Resistance (α): ধাতু বা পরিবাহীর (Cu, Al) তাপমাত্রা বাড়লে রোধ বাড়ে (Positive Temp. Coeff., PTC); কিন্তু অর্ধপরিবাহী (Si, Ge), কার্বন ও ইলেকট্রোলাইটের তাপমাত্রা বাড়লে রোধ কমে (Negative Temp. Coeff., NTC)। সূত্র: R_t = R_0 (1 + α_0 t) এবং যেকোনো দুই তাপমাত্রা t_1 ও t_2 এর জন্য R_2 = R_1 [1 + α_1 (t_2 − t_1)]।',
          'তাপমাত্রার সাথে α-এর পরিবর্তন (BCS Written Derivation): α নিজে ধ্রুবক নয়, বরং তাপমাত্রা বাড়লে α কমে! সম্পর্ক: α_t = [[α_0|1 + α_0 t]] এবং যেকোনো দুই তাপমাত্রায় α_2 = [[α_1|1 + α_1 (t_2 − t_1)]]। অ্যালয় যেমন Manganin ও Constantan-এর α ≈ 0 হওয়ায় এদের স্ট্যান্ডার্ড রেজিস্ট্যান্স বক্সে ব্যবহার করা হয়।'
        ]
      },
      {
        heading: 'Independent vs. Dependent Sources & Source Transformation Rules',
        body: 'ইলেকট্রনিক্স (BJT, MOSFET, Op-Amp) এবং অ্যাডভান্সড সার্কিট মডেলিংয়ে স্বাধীন উৎসের পাশাপাশি নির্ভরশীল উৎস (Dependent/Controlled Sources) অপরিহার্য। আর জটিল সার্কিট ছোট করার সবচেয়ে দ্রুত অস্ত্র হলো Source Transformation।',
        bullets: [
          'Ideal vs. Practical Independent Sources: আদর্শ ভোল্টেজ উৎসের অভ্যন্তরীণ রোধ **R_int = 0** (লোড যাই হোক টার্মিনাল ভোল্টেজ ধ্রুবক); আদর্শ কারেন্ট উৎসের অভ্যন্তরীণ রোধ **R_int = ∞** (লোড যাই হোক কারেন্ট ধ্রুবক)। বাস্তব (Practical) ভোল্টেজ উৎসে একটি ক্ষুদ্র শ্রেণি রোধ R_s এবং বাস্তব কারেন্ট উৎসে একটি বৃহৎ সমান্তরাল রোধ R_p থাকে।',
          'Four Types of Dependent Sources (ডায়মন্ড চিহ্ন ◊): (১) **VCVS** (Voltage-Controlled Voltage Source: v = μ v_x, μ মাত্রাহীন); (২) **CCVS** (Current-Controlled Voltage Source: v = r i_x, r = transresistance, একক Ω); (৩) **VCCS** (Voltage-Controlled Current Source: i = g v_x, g = transconductance, একক S); (৪) **CCCS** (Current-Controlled Current Source: i = β i_x, β মাত্রাহীন)।',
          'Source Transformation Equivalence: একটি ভোল্টেজ উৎস V_s এর সাথে শ্রেণিতে (Series) রোধ R থাকলে তাকে একটি কারেন্ট উৎস I_s = [[V_s|R]] এর সাথে সমান্তরালে (Parallel) একই রোধ R দিয়ে প্রতিস্থাপন করা যায়; বিপরীতক্রমে V_s = I_s R। চিহ্নের নিয়ম: কারেন্ট উৎসের তীর (Arrow) সর্বদা ভোল্টেজ উৎসের ধনাত্মক (+) প্রান্তের দিকে থাকবে।',
          'শ্রেণি-সমান্তরাল সার্কিট সরলীকরণের গোল্ডেন রুল: (ক) একটি ভোল্টেজ উৎসের সাথে সমান্তরালে থাকা যেকোনো রোধ বা কারেন্ট উৎস অবশিষ্ট বাহ্যিক সার্কিটের জন্য অপ্রয়োজনীয় (Redundant); (খ) একটি কারেন্ট উৎসের সাথে শ্রেণিতে থাকা যেকোনো রোধ বা ভোল্টেজ উৎস অবশিষ্ট বাহ্যিক সার্কিটের জন্য অপ্রয়োজনীয়।',
          'Source Transformation-এর দুটি মারাত্মক সীমাবদ্ধতা: (১) আদর্শ ভোল্টেজ উৎস (R = 0) বা আদর্শ কারেন্ট উৎস (R = ∞)-কে রূপান্তর করা যায় না; (২) যে শাখায় কোনো Dependent Source-এর কন্ট্রোলিং ভেরিয়েবল (v_x বা i_x) অবস্থিত, সেই শাখাকে কখনোই Source Transform করা যাবে না! এবং রূপান্তরের পর অভ্যন্তরীণ রোধের ভেতরের ক্ষমতা (Internal Power) অপরিবর্তিত থাকে না।'
        ]
      },
      {
        heading: 'Kirchhoff’s Current Law (KCL), Kirchhoff’s Voltage Law (KVL) & Network Topology',
        body: '১৮৪৭ সালে গুস্তাভ কার্শফ প্রদত্ত KCL ও KVL হলো সার্কিট বিশ্লেষণের সর্বজনীন আইন — এগুলো লিনিয়ার, নন-লিনিয়ার, অ্যাক্টিভ, প্যাসিভ, টাইম-ভ্যারিয়িং যেকোনো Lumped Circuit-এ (যখন সার্কিটের আকার তরঙ্গদৈর্ঘ্য λ-এর চেয়ে অনেক ছোট) নির্দ্বিধায় খাটে।',
        bullets: [
          'Kirchhoff’s Current Law (KCL — চার্জের সংরক্ষণশীলতা): যেকোনো নোড বা বদ্ধ সীমারেখায় (Closed Surface / Supernode) প্রবেশকারী ও নির্গত কারেন্টের বীজগাণিতিক যোগফল শূন্য: Σ i_in = Σ i_out বা Σ i = 0। এটি **Law of Conservation of Charge**-এর সরাসরি প্রকাশ।',
          'Kirchhoff’s Voltage Law (KVL — শক্তির সংরক্ষণশীলতা): যেকোনো বদ্ধ লুপ বা পথে সকল ভোল্টেজের বীজগাণিতিক যোগফল শূন্য: Σ v_rise = Σ v_drop বা Σ v = 0। এটি **Law of Conservation of Energy**-এর সরাসরি প্রকাশ।',
          'Branch (b), Node (n) ও Loop/Mesh (l): প্রতিটি একক সার্কিট উপাদান একটি Branch; দুই বা ততোধিক ব্রাঞ্চের মিলনস্থল Node; যেকোনো বদ্ধ পথ Loop; আর যে লুপের ভেতরে অন্য কোনো লুপ নেই তাকে Mesh বলে। যেকোনো সংযুক্ত নেটওয়ার্কের মৌলিক টপোলজি সম্পর্ক: **b = l + n − 1** (অর্থাৎ স্বাধীন লুপ সংখ্যা l = b − n + 1)।',
          'Series-Parallel উৎস সংযোগের বৈধতা: (ক) ভিন্ন মানের দুটি আদর্শ ভোল্টেজ উৎস কখনোই **সমান্তরালে** যুক্ত করা যায় না (KVL লঙ্ঘন করে, অসীম সার্কুলেটিং কারেন্ট তৈরি হয়!); (খ) ভিন্ন মানের দুটি আদর্শ কারেন্ট উৎস কখনোই **শ্রেণিতে** যুক্ত করা যায় না (KCL লঙ্ঘন করে!)।',
          'Open Circuit ও Short Circuit: Open Circuit-এ রোধ R = ∞, কারেন্ট I = 0, কিন্তু ভোল্টেজ যেকোনো মান হতে পারে। Short Circuit-এ রোধ R = 0, ভোল্টেজ V = 0, কিন্তু কারেন্ট সার্কিটের বাকি অংশের ওপর নির্ভর করে যেকোনো মান হতে পারে।'
        ]
      },
      {
        heading: 'Series-Parallel Reduction, Voltage Divider Rule (VDR) & Current Divider Rule (CDR)',
        body: 'পরীক্ষার হলে প্রতিটি লুপে KVL লিখে সময় নষ্ট না করে দ্রুততম উপায়ে ভোল্টেজ ও কারেন্ট নির্ণয়ের সেরা দুটি হাতিয়ার হলো VDR (শ্রেণি সার্কিটে) ও CDR (সমান্তরাল সার্কিটে)। B.L. Theraja-র প্রায় সব ডিসি অঙ্কের প্রাণকেন্দ্র হলো এই দুটি সূত্র।',
        diagram: 'fig-vdr-cdr',
        diagramCaption: 'Fig. 1.2: Voltage Divider Rule (Series: নিজস্ব রোধ উপরে) vs. Current Divider Rule (Parallel: বিপরীত রোধ উপরে!)',
        bullets: [
          'Series Combination (শ্রেণি সংযোগ): সব রোধের মধ্য দিয়ে **একই কারেন্ট I** প্রবাহিত হয় এবং মোট ভোল্টেজ ভাগ হয়ে যায়। তুল্য রোধ R_eq = R_1 + R_2 + ... + R_n। nটি সমান রোধ R শ্রেণিতে থাকলে R_eq = n R। শ্রেণি সংযোগে বৃহত্তম রোধের চেয়েও তুল্য রোধ বড় হয়।',
          'Voltage Divider Rule (VDR): শ্রেণি সংযোগে প্রতিটি রোধের আড়াআড়িতে ভোল্টেজ তার নিজস্ব রোধের সমানুপাতিক: V_k = V_total × [[R_k|R_1 + R_2 + ... + R_n]]। দুই রোধের জন্য V_1 = V [[R_1|R_1 + R_2]] এবং V_2 = V [[R_2|R_1 + R_2]]। (মনে রাখুন: VDR-এ **নিজস্ব রোধ উপরে** থাকে!)।',
          'Parallel Combination (সমান্তরাল সংযোগ): সব রোধের দুই প্রান্তে **একই ভোল্টেজ V** থাকে এবং মোট কারেন্ট ভাগ হয়ে যায়। [[1|R_eq]] = [[1|R_1]] + [[1|R_2]] + ... + [[1|R_n]]। দুই রোধের জন্য Product-over-Sum: R_eq = [[R_1 R_2|R_1 + R_2]]। nটি সমান রোধ সমান্তরালে থাকলে R_eq = [[R|n]]। সমান্তরাল তুল্য রোধ সর্বদা ক্ষুদ্রতম রোধের চেয়েও ছোট হয়!',
          'Current Divider Rule (CDR — দুই শাখা): সমান্তরাল দুটি শাখায় কারেন্ট রোধের ব্যস্তানুপাতিক: I_1 = I_total × [[R_2|R_1 + R_2]] এবং I_2 = I_total × [[R_1|R_1 + R_2]]। (সতর্কতা: CDR-এ **বিপরীত শাখার রোধ উপরে** থাকে — বেশি রোধে কম কারেন্ট যায়!)।',
          'Current Divider Rule (CDR — তিন বা ততোধিক শাখা): ৩ বা ততোধিক সমান্তরাল রোধ থাকলে ভুলেও দুই শাখার সূত্র সরাসরি বসাবেন না! তখন ব্যবহার করুন: I_k = I_total × [[R_eq|R_k]] = I_total × [[G_k|G_1 + G_2 + ... + G_n]], যেখানে G_k = [[1|R_k]] হলো কন্ডাক্ট্যান্স।',
          'Loading Effect on Voltage Divider: VDR দিয়ে তৈরি রেফারেন্স ভোল্টেজের আড়াআড়িতে যদি কোনো লোড R_L যুক্ত করা হয়, তবে R_2 এর বদলে R_p = R_2 ∥ R_L বসাতে হবে — ফলে আউটপুট ভোল্টেজ কমে যায়! একে Loading Effect বলে।'
        ]
      },
      {
        heading: 'Wheatstone Bridge, Symmetry Redrawing & Null Balance Technique (B.L. Theraja Classic)',
        body: 'BUET ও BCS লিখিত পরীক্ষায় অনেক সময় সার্কিটকে ইচ্ছে করে ত্রিভুজাকার, আয়তাকার বা বাঁকা-চোরা আকারে আঁকা হয় যাতে দেখে মনে হয় এটি সিরিজ-প্যারালাল নয়! নোড নামকরণ (Node Labeling) করে একে ডায়মন্ড আকৃতির Wheatstone Bridge হিসেবে পুনরায় আঁকলেই (Redraw) মুহূর্তেই অঙ্কটি ২ লাইনে সমাধান হয়ে যায়।',
        bullets: [
          'Balanced Wheatstone Bridge শর্ত: চারটি বাহু P, Q, R, S এবং মাঝের গ্যালভানোমিটার/ব্রিজ বাহু X এর ক্ষেত্রে যদি বিপরীত বাহুর গুণফল সমান হয় — অর্থাৎ **P × S = Q × R** বা [[P|Q]] = [[R|S]] — তবে মাঝের দুটি নোডের বিভব সমান হয় (V_A = V_O)।',
          'Null Current ও Bridge Arm অপসারণ: যেহেতু V_A = V_O, তাই মাঝের ব্রিজ বাহু X দিয়ে কোনো কারেন্ট প্রবাহিত হয় না (**I_X = 0**)! ফলে X-এর মান যাই হোক না কেন (5 Ω, 1000 Ω বা ডায়োড), এটিকে সার্কিট থেকে **খুলে ফেলা (Open Circuit)** অথবা **শর্ট করে দেওয়া (Short Circuit)** উভয়ই সম্পূর্ণ বৈধ।',
          'Balanced Bridge-এর তুল্য রোধ: X সরিয়ে নিলে ওপরের দুটি বাহু (P + Q) এবং নিচের দুটি বাহু (R + S) পরস্পর সমান্তরালে থাকে। তাই R_bridge = (P + Q) ∥ (R + S) = [[(P + Q)(R + S)|P + Q + R + S]]।',
          'Node Labeling Redraw কৌশল (Theraja Fig. 1.19 পদ্ধতি): (১) প্রতিটি জংশনে নাম দিন (A, B, C, O); (২) একই তারের (শূন্য রোধের) দুই প্রান্তে একই নাম বসান; (৩) সাপ্লাই যুক্ত দুটি নোডকে (যেমন B ও C) বামে-ডানে রাখুন এবং বাকি দুটি নোডকে (A ও O) উপরে-নিচে বসিয়ে ৫টি রোধ নতুন করে জুড়ে দিন — ত্রিভুজটিই নিখুঁত Wheatstone Bridge হয়ে যাবে!',
          'Unbalanced Bridge হলে কী করবেন? যদি P × S ≠ Q × R হয়, তবে মাঝের বাহু দিয়ে কারেন্ট যাবে এবং এটি সরানো যাবে না। তখন Chapter 2-এর **Delta-to-Star (Δ→Y)** রূপান্তর অথবা **Nodal/Mesh Analysis** প্রয়োগ করে সমাধান করতে হবে।'
        ]
      }
    ],
    tables: [
      {
        title: 'Fundamental Electrical Quantities, Symbols, SI Units & Defining Equations',
        headers: ['Quantity (রাশি)', 'Symbol', 'SI Unit', 'Defining Formula / Key Conversion'],
        rows: [
          ['Electric Charge (চার্জ)', 'q, Q', 'Coulomb (C)', 'Q = I × t | 1 electron = −1.602 × 10⁻¹⁹ C'],
          ['Electric Current (তড়িৎ প্রবাহ)', 'i, I', 'Ampere (A)', 'i = dq/dt | 1 A = 1 C/s'],
          ['Voltage / EMF (বিভব পার্থক্য)', 'v, V, E', 'Volt (V)', 'v = dw/dq | 1 V = 1 J/C'],
          ['Resistance (রোধ)', 'R', 'Ohm (Ω)', 'R = V/I = ρ(l/A)'],
          ['Conductance (পরিবাহিতা)', 'G', 'Siemens (S / ℧)', 'G = 1/R = I/V'],
          ['Resistivity (আপেক্ষিক রোধ)', 'ρ', 'Ohm-meter (Ω·m)', 'ρ = RA/l (depends only on material & temp.)'],
          ['Conductivity (আপেক্ষিক পরিবাহিতা)', 'σ', 'S/m', 'σ = 1/ρ | J = σE (Point form of Ohm’s Law)'],
          ['Electric Power (বৈদ্যুতিক ক্ষমতা)', 'p, P', 'Watt (W)', 'P = VI = I²R = V²/R'],
          ['Electric Energy (বৈদ্যুতিক শক্তি)', 'w, W, E', 'Joule (J) / kWh', 'W = P×t | 1 kWh = 3.6 × 10⁶ J = 860 kcal'],
          ['Temp. Coefficient of Resistance', 'α', '/°C or K⁻¹', 'R_t = R₀(1 + α₀t) | α₂ = α₁ / [1 + α₁(t₂ − t₁)]']
        ]
      },
      {
        title: 'Independent & Dependent Electrical Sources — Classification & Properties',
        headers: ['Source Type', 'Symbol / Relation', 'Gain Unit', 'Internal Resistance & Practical Note'],
        rows: [
          ['Ideal Independent Voltage Source', 'Circle (+/−), V_s', 'Volt (V)', 'R_int = 0 Ω; cannot be short-circuited or paralleled if V₁ ≠ V₂'],
          ['Ideal Independent Current Source', 'Circle (↑), I_s', 'Ampere (A)', 'R_int = ∞; cannot be open-circuited or put in series if I₁ ≠ I₂'],
          ['Practical Voltage Source', 'V_s in series with R_s', 'Volt (V)', 'Small R_s; converts to I_s = V_s/R_s in parallel with R_s'],
          ['Practical Current Source', 'I_s in parallel with R_p', 'Ampere (A)', 'Large R_p; converts to V_s = I_s R_p in series with R_p'],
          ['VCVS (Voltage-Controlled V-Source)', 'Diamond: v = μ v_x', 'Dimensionless (V/V)', 'Models Op-Amp & voltage amplifier gain'],
          ['CCVS (Current-Controlled V-Source)', 'Diamond: v = r i_x', 'Ohm (Ω = V/A)', 'r = Transresistance; models transimpedance amp'],
          ['VCCS (Voltage-Controlled I-Source)', 'Diamond: i = g_m v_x', 'Siemens (S = A/V)', 'g_m = Transconductance; models MOSFET & JFET'],
          ['CCCS (Current-Controlled I-Source)', 'Diamond: i = β i_x', 'Dimensionless (A/A)', 'β = Current gain; models BJT (I_C = β I_B)']
        ]
      },
      {
        title: 'Series, Parallel, VDR/CDR & Wire-Stretching Quick Reference Table',
        headers: ['Configuration / Operation', 'Equivalent Formula', 'Division / Ratio Rule', 'Exam Highlight / Trap'],
        rows: [
          ['Series Resistors (n unequal)', 'R_eq = R₁ + R₂ + ... + R_n', 'V_k = V × R_k / R_eq (VDR)', 'Same current I; P ∝ R (larger R gets more heat)'],
          ['Series Resistors (n equal R)', 'R_eq = n R', 'V_each = V / n', 'Max resistance configuration'],
          ['Parallel Resistors (2 unequal)', 'R_eq = (R₁ R₂) / (R₁ + R₂)', 'I₁ = I × R₂ / (R₁ + R₂) (CDR)', 'Same voltage V; P ∝ 1/R (smaller R gets more heat!)'],
          ['Parallel Resistors (n unequal)', '1/R_eq = Σ(1/R_k)', 'I_k = I × (R_eq / R_k)', 'R_eq is ALWAYS smaller than the smallest R_k'],
          ['Parallel Resistors (n equal R)', 'R_eq = R / n', 'I_each = I / n', 'Series-to-Parallel ratio of n equal R is n² : 1'],
          ['Wire Stretched to n× Length', 'R_new = n² R_old', 'A_new = A_old / n (Volume const.)', 'Example: 2× length → 4× R; 3× length → 9× R'],
          ['Wire Radius / Dia Scaled k×', 'R_new = R_old / k⁴', 'l_new = l_old / k² (Volume const.)', 'Example: radius halved (k=0.5) → 16× R!'],
          ['Small Stretch (x% increase)', 'ΔR/R ≈ 2x% (for x ≤ 5%)', 'Exact: (1 + x/100)² − 1', '10% stretch gives 21% increase (NOT 20%!)'],
          ['Balanced Wheatstone Bridge', 'R_eq = (P+Q) ∥ (R+S)', 'Condition: P×S = Q×R', 'Middle branch I = 0; open or short gives same R_eq']
        ]
      }
    ],
    formulas: [
      'Fundamental Definitions: i = [[dq|dt]] | v = [[dw|dq]] | p = v i = i^2 R = [[v^2|R]] | 1 kWh = ==3.6 × 10^6 J==',
      'Resistance & Constant-Volume Wire Stretching: R = ρ [[l|A]] = ρ [[l^2|V_vol]] ⇒ R_new = n^2 R_old (length n×) | R_new = [[R_old|k^4]] (radius k×)',
      'Temperature Dependence of Resistance & α: R_t = R_0 (1 + α_0 t) | [[R_2|R_1]] = [[1 + α_0 t_2|1 + α_0 t_1]] | α_2 = [[α_1|1 + α_1 (t_2 − t_1)]]',
      'Series & Parallel Equivalent: R_series = Σ R_k | R_par(2) = [[R_1 R_2|R_1 + R_2]] | Ratio for n equal R: [[R_series|R_parallel]] = ==n^2==',
      'Voltage Divider Rule (Series): V_k = V_total × [[R_k|R_1 + R_2 + ... + R_n]] (নিজস্ব রোধ উপরে)',
      'Current Divider Rule (2 Parallel Branches): I_1 = I_total × [[R_2|R_1 + R_2]] | I_2 = I_total × [[R_1|R_1 + R_2]] (বিপরীত রোধ উপরে!)',
      'Current Divider Rule (n Parallel Branches): I_k = I_total × [[R_eq|R_k]] = I_total × [[G_k|G_1 + G_2 + ... + G_n]]',
      'Source Transformation: V_s (series R) ⟺ I_s = [[V_s|R]] (parallel R) | V_s = I_s R',
      'Fundamental Graph Topology Law: b = l + n − 1 ⇒ Independent Loops l = b − n + 1',
      'Balanced Wheatstone Bridge: [[P|Q]] = [[R|S]] (বা P S = Q R) ⇒ I_bridge = 0 ⇒ R_eq = [[(P + Q)(R + S)|P + Q + R + S]]'
    ],
    workedExamples: [
      {
        title: 'B.L. Theraja Example 1.26 (Fig. 1.17) — Series-Parallel Equivalent Resistance, Branch Currents & Voltage Drops',
        problem: 'In the network shown in Fig. 1.17 (B.L. Theraja Ex. 1.26), a potential difference of V_AB = 60 V is applied across terminals A and B. Find: (a) equivalent resistance R_AB, (b) total current I, (c) current in each branch (5 Ω, 18 Ω, 3 Ω, 6 Ω), and (d) voltage drops V_AC, V_CD, V_AD and V_DB.',
        diagram: 'fig-theraja-1-17',
        diagramCaption: 'Fig. 1.17 (B.L. Theraja Ex. 1.26): 3 Ω ∥ 6 Ω in series with 18 Ω, all in parallel with 5 Ω, and series 8 Ω across 60 V',
        steps: `Given Data:
Applied voltage across A–B: V_AB = 60 V
Between A and C: 3 Ω ∥ 6 Ω
Between C and D: 18 Ω
Parallel branch between A and D: 5 Ω
Series branch between D and B: 8 Ω

Step 1 (A থেকে C পর্যন্ত সমান্তরাল তুল্য রোধ R_AC নির্ণয়):
Formula: R_par = [[R_1 × R_2|R_1 + R_2]]
R_AC = 3 Ω ∥ 6 Ω
= [[3 × 6|3 + 6]]
= [[18|9]] = ==2 Ω==

Step 2 (উপরের শাখা A–C–D এর শ্রেণি তুল্য রোধ R_ACD):
R_ACD = R_AC + R_CD
= 2 + 18 = ==20 Ω==

Step 3 (A ও D এর মধ্যবর্তী সমান্তরাল তুল্য রোধ R_AD — 20 Ω ∥ 5 Ω):
R_AD = 20 Ω ∥ 5 Ω
= [[20 × 5|20 + 5]]
= [[100|25]] = ==4 Ω==

Step 4 (মোট তুল্য রোধ R_AB এবং মোট কারেন্ট I নির্ণয়):
R_AB = R_AD + R_DB
= 4 + 8 = ==12 Ω==
Total Current, I = [[V_AB|R_AB]]
= [[60|12]] = ==5 A==

Step 5 (Current Divider Rule দিয়ে 5 Ω এবং A–C–D শাখার কারেন্ট নির্ণয়):
Formula: I_branch = I_total × [[Opposite R|Sum of R]]
I_5 = 5 × [[20|20 + 5]] = 5 × [[20|25]] = ==4 A==
I_ACD = 5 × [[5|20 + 5]] = 5 × [[5|25]] = ==1 A==
Check: I_5 + I_ACD = 4 + 1 = 5 A ✓

Step 6 (1 A কারেন্ট 3 Ω ও 6 Ω শাখায় বিভাজন — CDR):
I_3 = I_ACD × [[6|3 + 6]] = 1 × [[6|9]] = [[2|3]] A = ==0.667 A==
I_6 = I_ACD × [[3|3 + 6]] = 1 × [[3|9]] = [[1|3]] A = ==0.333 A==

Step 7 (প্রতিটি অংশের ভোল্টেজ ড্রপ নির্ণয় ও KVL যাচাই):
V_AC = I_ACD × R_AC = 1 × 2 = ==2 V==
V_CD = I_ACD × 18 = 1 × 18 = ==18 V==
V_AD = I_5 × 5 = 4 × 5 = ==20 V==  (Check: V_AC + V_CD = 2 + 18 = 20 V ✓)
V_DB = I × 8 = 5 × 8 = ==40 V==
Verification (KVL): V_AD + V_DB = 20 + 40 = 60 V = V_AB ✓

Answer: R_AB = ==12 Ω==, I = ==5 A==, I_5 = ==4 A==, I_18 = ==1 A==, V_AC = ==2 V==, V_CD = ==18 V==, V_AD = ==20 V==, V_DB = ==40 V==`,
        shortcut: 'সবসময় সাপ্লাই থেকে সবচেয়ে দূরের ছোট প্যারালাল ব্লক (3∥6 = 2 Ω) আগে গুটিয়ে ভেতর থেকে বাইরে আসুন, তারপর মোট I বের করে CDR দিয়ে উল্টো দিকে কারেন্ট ভাগ করে দিন!'
      },
      {
        title: 'B.L. Theraja Fig. 1.19 — Triangular Network Redrawn as Balanced Wheatstone Bridge',
        problem: 'In the triangular network of Fig. 1.19(a) (B.L. Theraja), arms AB = 1 Ω, AC = 1.5 Ω, BO = 4 Ω, OC = R and AO = X. A 10 V battery with 2 Ω internal/series resistance is connected across B–C. Find: (a) the value of R so that NO current flows through X, (b) equivalent resistance across the battery, and (c) the current y flowing through R.',
        diagram: 'fig-theraja-1-19',
        diagramCaption: 'Fig. 1.19 (B.L. Theraja): (a) Original Triangular Network → (b) Diamond Wheatstone Bridge → (c) X Removed',
        steps: `Given Data:
Arm AB = 1 Ω, Arm AC = 1.5 Ω, Arm BO = 4 Ω, Arm OC = R, Bridge Arm AO = X
Battery across B–C: E = 10 V in series with r = 2 Ω
Condition: Current through branch AO (resistor X) is zero (I_X = 0)

Step 1 (সার্কিট পুনর্গঠন — Redrawing Fig. 1.19a → 1.19b):
সাপ্লাই যুক্ত নোড B ও C-কে বামে ও ডানে এবং নোড A ও O-কে উপরে ও নিচে বসালে সার্কিটটি একটি নিখুঁত Wheatstone Bridge-এ রূপান্তরিত হয়।
এখানে চারটি বাহু: P = AB = 1 Ω, Q = AC = 1.5 Ω, S_1 = BO = 4 Ω, এবং R = OC। মাঝের ব্রিজ বাহু = AO (X)।

Step 2 (Balanced Bridge শর্ত প্রয়োগ করে R নির্ণয়):
Formula: [[AB|AC]] = [[BO|OC]]  ⇒  AB × OC = BO × AC
1 × R = 4 × 1.5
∴ R = ==6 Ω==

Step 3 (X অপসারণ করে ব্রিজের তুল্য রোধ R_BC নির্ণয় — Fig. 1.19c):
যেহেতু I_X = 0, তাই মাঝের বাহু X-কে সার্কিট থেকে সরিয়ে ফেলা হলো।
উপরের শাখা (B–A–C): R_upper = 1 + 1.5 = ==2.5 Ω==
নিচের শাখা (B–O–C): R_lower = 4 + 6 = ==10 Ω==
সমান্তরাল তুল্য রোধ:
R_BC = 2.5 Ω ∥ 10 Ω
= [[2.5 × 10|2.5 + 10]]
= [[25|12.5]] = ==2 Ω==

Step 4 (মোট রোধ R_total ও ব্যাটারি থেকে মোট কারেন্ট I_total নির্ণয়):
R_total = R_BC + r_series
= 2 + 2 = ==4 Ω==
I_total = [[E|R_total]]
= [[10|4]] = ==2.5 A==

Step 5 (Current Divider Rule দিয়ে R = 6 Ω শাখার কারেন্ট y নির্ণয়):
Formula: y = I_total × [[R_upper|R_upper + R_lower]]
y = 2.5 × [[2.5|2.5 + 10]]
= 2.5 × [[2.5|12.5]]
= 2.5 × [[1|5]] = ==0.5 A==
Note: উপরের শাখার কারেন্ট x = 2.5 − 0.5 = 2 A। (Check: ভোল্টেজ V_BC = 2 × 2.5 = 5 V এবং 0.5 × 10 = 5 V ✓)

Answer: (a) R = ==6 Ω==  |  (b) R_total = ==4 Ω==, I_total = ==2.5 A==  |  (c) Current through R, y = ==0.5 A==`,
        shortcut: 'যেকোনো ৫-রোধের নেটওয়ার্কে সাপ্লাই নোড দুটিকে দুই পাশে টেনে ধরুন; যদি বিপরীত বাহুর গুণফল সমান হয়, মাঝের রোধটি (মান যাই হোক!) সাথে সাথে মুছে দিন।'
      },
      {
        title: 'Voltage Divider Loading Effect & Current Divider Application (Fig. 1.2)',
        problem: 'A 24 V DC source feeds a series voltage divider consisting of R_1 = 4 kΩ and R_2 = 12 kΩ (as in Fig. 1.2). Calculate: (a) open-circuit output voltage V_2 across R_2, (b) loaded output voltage V_L when a 6 kΩ load resistor R_L is connected across R_2, and (c) load current I_L using Current Divider Rule.',
        diagram: 'fig-vdr-cdr',
        diagramCaption: 'Fig. 1.2: VDR (Unloaded vs. Loaded across R₂) & CDR Branch Current Calculation',
        steps: `Given Data:
Supply voltage V = 24 V
R_1 = 4 kΩ, R_2 = 12 kΩ, Load R_L = 6 kΩ (connected in parallel with R_2)

Step 1 (লোড ছাড়া VDR প্রয়োগ — Open-Circuit Voltage V_2):
Formula: V_2 = V × [[R_2|R_1 + R_2]]
V_2 = 24 × [[12|4 + 12]]
= 24 × [[12|16]] = ==18 V==

Step 2 (লোড R_L = 6 kΩ যুক্ত করলে তুল্য সমান্তরাল রোধ R_p নির্ণয়):
R_p = R_2 ∥ R_L
= [[12 × 6|12 + 6]]
= [[72|18]] = ==4 kΩ==

Step 3 (লোডযুক্ত অবস্থায় নতুন VDR দিয়ে V_L নির্ণয়):
V_L = V × [[R_p|R_1 + R_p]]
= 24 × [[4|4 + 4]]
= 24 × [[4|8]] = ==12 V==
Note: Loading Effect-এর কারণে আউটপুট ভোল্টেজ 18 V থেকে কমে 12 V হয়ে গেছে (33.3% ড্রপ)!

Step 4 (মোট কারেন্ট I এবং CDR দিয়ে লোড কারেন্ট I_L নির্ণয়):
R_total = R_1 + R_p = 4 + 4 = 8 kΩ
I_total = [[24 V|8 kΩ]] = ==3 mA==
By CDR (বিপরীত রোধ R_2 উপরে):
I_L = I_total × [[R_2|R_2 + R_L]]
= 3 × [[12|12 + 6]]
= 3 × [[12|18]] = ==2 mA==
Verification: I_L = [[V_L|R_L]] = [[12 V|6 kΩ]] = 2 mA ✓

Answer: (a) V_2(open) = ==18 V==  |  (b) V_L(loaded) = ==12 V==  |  (c) I_L = ==2 mA==`,
        shortcut: 'লোড যুক্ত হলে R_2 কখনো একা থাকে না — সবসময় R_p = R_2 ∥ R_L বের করে তারপর VDR বসান!'
      },
      {
        title: 'Constant-Volume Wire Stretching & Resistance Temperature Coefficient (α_0)',
        problem: '(a) A copper wire of resistance 10 Ω is uniformly stretched to 3 times its original length while keeping volume constant; find its new resistance. (b) A field winding has resistance 40 Ω at 20 °C and 50 Ω at 70 °C. Determine the temperature coefficient at 0 °C (α_0) and its resistance at 0 °C (R_0).',
        steps: `Given Data:
Part (a): R_old = 10 Ω, Stretch factor n = 3 (l_new = 3 l_old, Volume constant)
Part (b): R_1 = 40 Ω at t_1 = 20 °C; R_2 = 50 Ω at t_2 = 70 °C

Step 1 (Part a — স্থির আয়তনে তার টেনে লম্বা করার রোধ নির্ণয়):
Concept: আয়তন V_vol = A l ধ্রুবক থাকলে A_new = [[A_old|n]]।
Formula: R_new = ρ [[n l_old|A_old / n]] = n^2 R_old
R_new = 3^2 × 10
= 9 × 10 = ==90 Ω==

Step 2 (Part b — দুই তাপমাত্রার অনুপাত থেকে α_0 নির্ণয়):
Formula: [[R_2|R_1]] = [[1 + α_0 t_2|1 + α_0 t_1]]
[[50|40]] = [[1 + 70 α_0|1 + 20 α_0]]
[[5|4]] = [[1 + 70 α_0|1 + 20 α_0]]
বজ্রগুণন (Cross-multiply):
5(1 + 20 α_0) = 4(1 + 70 α_0)
5 + 100 α_0 = 4 + 280 α_0
180 α_0 = 1
∴ α_0 = [[1|180]] = ==0.00556 /°C==

Step 3 (0 °C তাপমাত্রায় রোধ R_0 নির্ণয় ও যাচাই):
Formula: R_1 = R_0 (1 + α_0 t_1)
40 = R_0 (1 + [[20|180]])
40 = R_0 (1 + [[1|9]]) = R_0 × [[10|9]]
∴ R_0 = 40 × [[9|10]] = ==36 Ω==
Verification at 70 °C: R_2 = 36 (1 + [[70|180]]) = 36 × [[250|180]] = 50 Ω ✓

Answer: (a) R_new = ==90 Ω==  |  (b) α_0 = ==[[1|180]] /°C (0.00556 /°C)==, R_0 = ==36 Ω==`,
        shortcut: 'সরাসরি রৈখিক ঢাল (Linear Slope) ট্রিক: 50 °C বাড়লে রোধ বাড়ে (50 − 40) = 10 Ω ⇒ প্রতি 10 °C-এ বাড়ে 2 Ω ⇒ 20 °C থেকে 0 °C-এ নামলে কমবে 4 Ω ⇒ R_0 = 40 − 4 = 36 Ω! আর α_0 = [[slope|R_0]] = [[10/50|36]] = [[1|180]] /°C!'
      },
      {
        title: 'Source Transformation & Complete Power Balance (Passive Sign Convention Check)',
        problem: 'A 6 A upward DC current source in parallel with a 4 Ω resistor feeds a series branch consisting of a 2 Ω resistor, a 6 Ω load resistor, and an opposing 12 V battery (+ terminal at top). Using Source Transformation, find the current I_L through the 6 Ω load, and verify total power balance in the ORIGINAL circuit.',
        steps: `Given Data:
Left Norton block: I_s = 6 A (upward) ∥ R_p = 4 Ω
Right series branch: 2 Ω + 6 Ω + opposing 12 V battery (+ on top)

Step 1 (Source Transformation: 6 A ∥ 4 Ω → ভোল্টেজ উৎস):
Formula: V_s = I_s × R_p
V_s = 6 × 4 = ==24 V== (+ on top, in series with R_s = 4 Ω)

Step 2 (একক লুপে KVL প্রয়োগ করে লোড কারেন্ট I_L নির্ণয়):
Total loop resistance: R_total = 4 + 2 + 6 = ==12 Ω==
Net driving EMF: E_net = 24 − 12 = ==12 V==
I_L = [[E_net|R_total]] = [[12|12]] = ==1 A== (বাম থেকে ডানে, 12 V ব্যাটারির + প্রান্তে প্রবেশ করছে!)

Step 3 (মূল সার্কিটে ফিরে এসে টার্মিনাল ভোল্টেজ V_x ও 4 Ω রোধের কারেন্ট নির্ণয়):
Note: মূল 6 A উৎসের ক্ষমতা বের করতে হলে রূপান্তরিত সার্কিট নয়, অবশ্যই মূল সার্কিটে ফিরতে হবে!
V_x = I_L (2 + 6) + 12
= 1(8) + 12 = ==20 V==
মূল 4 Ω সমান্তরাল রোধের মধ্য দিয়ে কারেন্ট:
I_4 = [[V_x|4]] = [[20|4]] = ==5 A==
Check KCL: I_4 + I_L = 5 + 1 = 6 A = I_s ✓

Step 4 (Passive Sign Convention দ্বারা সম্পূর্ণ Power Balance যাচাই):
Power Delivered by 6 A source (কারেন্ট + প্রান্ত দিয়ে বের হচ্ছে):
P_6A = −V_x × I_s = −20 × 6 = ==−120 W (120 W Delivered)==
Power Absorbed by 4 Ω resistor: P_4 = 5^2 × 4 = ==+100 W==
Power Absorbed by 2 Ω resistor: P_2 = 1^2 × 2 = ==+2 W==
Power Absorbed by 6 Ω load: P_6 = 1^2 × 6 = ==+6 W==
Power Absorbed by 12 V battery (কারেন্ট + প্রান্তে ঢুকছে ⇒ Charging!):
P_12V = +12 × 1 = ==+12 W==
Verification: Σ P_absorbed = 100 + 2 + 6 + 12 = ==120 W== = P_delivered ✓

Answer: I_L = ==1 A==  |  6 A Source Delivers ==120 W==  |  12 V Battery Absorbs ==12 W== (Power Balance Verified!)`,
        shortcut: 'Source Transformation কেবল বাহ্যিক (External) শাখার ভোল্টেজ-কারেন্ট ঠিক রাখে; রূপান্তরিত উৎসের নিজের ক্ষমতা বা অভ্যন্তরীণ রোধের ক্ষমতা বের করতে সর্বদা মূল সার্কিটে ফিরে যেতে হবে!'
      }
    ],
    setterTraps: [
      'Trap 1 — CDR-এ নিজস্ব রোধ উপরে বসানো: VDR-এ নিজস্ব রোধ উপরে (R₁/(R₁+R₂)), কিন্তু CDR-এ বিপরীত রোধ উপরে (R₂/(R₁+R₂))! তাড়াহুড়োয় উল্টো বসালে উত্তর ভুল হয়।',
      'Trap 2 — ৩টি সমান্তরাল রোধে ২-রোধের CDR বসানো: তিন শাখার প্যারালালে I₁ ≠ I × R₂/(R₁+R₂+R₃)! সঠিক সূত্র হলো I₁ = I × (R_eq / R₁) বা কন্ডাক্ট্যান্স অনুপাত G₁/(G₁+G₂+G₃)।',
      'Trap 3 — তারের দৈর্ঘ্য 10% বাড়ালে রোধ 20% বাড়া লেখা: ক্ষুদ্র পরিবর্তনের (≤5%) জন্য ΔR ≈ 2x% খাটে, কিন্তু 10% বাড়ালে n = 1.1 ⇒ n² = 1.21 ⇒ রোধ বাড়ে ঠিক 21% (20% নয়!)।',
      'Trap 4 — Source Transformation-এর পর ভেতরের রোধের পাওয়ার বের করা: রূপান্তরিত সার্কিটে 4 Ω রোধে কারেন্ট 1 A (4 W), কিন্তু মূল সার্কিটে 4 Ω রোধে কারেন্ট 5 A (100 W)! অভ্যন্তরীণ পাওয়ার কখনো সংরক্ষিত থাকে না।',
      'Trap 5 — Passive Sign Convention ভুলে যাওয়া: ব্যাটারির (+) প্রান্ত দিয়ে কারেন্ট প্রবেশ করলে সেটি চার্জ হচ্ছে (Power Absorbed, +VI), আর (+) প্রান্ত দিয়ে বের হলে ডিসচার্জ হচ্ছে (Power Delivered, −VI)।',
      'Trap 6 — সিরিজ ও প্যারালাল বাল্ব উজ্জ্বলতা ফাঁদ: একই ভোল্টেজে রেটেড দুটি বাল্ব (যেমন 40 W ও 100 W, 220 V) সিরিজে লাগালে কম ওয়াটের বাল্ব (40 W, যার রোধ বেশি!) বেশি উজ্জ্বল জ্বলে (P = I²R); কিন্তু প্যারালালে লাগালে বেশি ওয়াটের বাল্ব (100 W) বেশি উজ্জ্বল জ্বলে (P = V²/R)!'
    ],
    uncommonFramework: 'BCS Technical EEE 200 Written বা BUET AE পরীক্ষায় অচেনা জটিল DC নেটওয়ার্ক দেখলে ঘাবড়াবেন না — ৫ ধাপের Partial-Credit কৌশল অনুসরণ করুন: (১) সব জংশন নোডে A, B, C, D নাম বসান এবং শূন্য রোধের তারের দুই প্রান্তে একই নাম দিয়ে সার্কিটটি পরিষ্কারভাবে Redraw করুন; (২) দেখুন কোনো Balanced Wheatstone Bridge (P×S = Q×R) বা শর্ট-সার্কিটেড রোধ আছে কিনা; (৩) শুরুতেই Given Data ও মূল সূত্র (Ohm’s Law / KCL / KVL / VDR / CDR) স্পষ্টভাবে লিখুন — শুধু সূত্র ও সার্কিট রিড্র করলেই ৩০% আংশিক নম্বর নিশ্চিত; (৪) প্রতিটি ধাপে একক (Ω, A, V, W) লিখুন; (৫) শেষে Power Balance (ΣP_del = ΣP_abs) বা KVL দিয়ে নিজের উত্তর যাচাই করে Answer বক্স করে দিন।',
    mcqs: [
      { q: 'A 10 Ω copper wire is uniformly stretched to double its original length at constant volume. What is its new resistance?', options: ['20 Ω', '40 Ω', '5 Ω', '80 Ω'], ans: 1, examTag: 'PGCB AE / B.L. Theraja', tag: 'PGCB AE / B.L. Theraja', exp: 'Given Data:\nR_old = 10 Ω, stretch factor n = 2 (constant volume)\n\nFormula:\nR_new = n^2 × R_old\n\nStep 1:\nR_new = 2^2 × 10 = 4 × 10 = ==40 Ω==\n\nAnswer: ==40 Ω==' },
      { q: 'If the length of a wire is stretched by 10% keeping its volume constant, the percentage increase in resistance is:', options: ['10%', '20%', '21%', '100%'], ans: 2, examTag: 'BUET / BPDB AE', tag: 'BUET / BPDB AE', exp: 'Given Data:\n10% length increase ⇒ l_new = 1.1 l_old (n = 1.1)\n\nFormula:\n[[R_new|R_old]] = n^2\n\nStep 1:\n[[R_new|R_old]] = (1.1)^2 = 1.21\n% Increase = (1.21 − 1) × 100% = ==21%==\n\nTrap: 2x% = 20% কেবল অতি ক্ষুদ্র পরিবর্তনের (≤5%) জন্য প্রযোজ্য; 10% এর সঠিক মান 21%!' },
      { q: 'In the B.L. Theraja Fig. 1.17 circuit (3 Ω ∥ 6 Ω in series with 18 Ω, all in parallel with 5 Ω, plus 8 Ω in series across 60 V), what is the equivalent resistance R_AB?', options: ['10 Ω', '12 Ω', '14 Ω', '8 Ω'], ans: 1, examTag: 'BCS Tech EEE / Theraja', tag: 'BCS Tech EEE / Theraja', exp: 'Step 1 (3 Ω ∥ 6 Ω):\nR_AC = [[3 × 6|3 + 6]] = 2 Ω\n\nStep 2 (Series 18 Ω):\nR_ACD = 2 + 18 = 20 Ω\n\nStep 3 (Parallel 5 Ω):\nR_AD = [[20 × 5|20 + 5]] = 4 Ω\n\nStep 4 (Series 8 Ω):\nR_AB = 4 + 8 = ==12 Ω==' },
      { q: 'In the same B.L. Theraja Fig. 1.17 circuit with 60 V across A–B, what is the current through the 5 Ω branch?', options: ['1 A', '2 A', '4 A', '5 A'], ans: 2, examTag: 'DESCO / DPDC AE', tag: 'DESCO / DPDC AE', exp: 'Given Data:\nV_AB = 60 V, R_AB = 12 Ω\n\nStep 1 (Total Current):\nI = [[60|12]] = 5 A\n\nStep 2 (CDR between 5 Ω and 20 Ω):\nI_5 = 5 × [[20|20 + 5]] = 5 × [[20|25]] = ==4 A==' },
      { q: 'A Wheatstone bridge has arms AB = 1 Ω, AC = 1.5 Ω, BO = 4 Ω, OC = R and middle arm AO = X. For zero current in X, the value of R must be:', options: ['3 Ω', '4.5 Ω', '6 Ω', '8 Ω'], ans: 2, examTag: 'B.L. Theraja Fig. 1.19 / BUET', tag: 'B.L. Theraja Fig. 1.19 / BUET', exp: 'Formula (Balanced Bridge):\nAB × OC = BO × AC\n\nStep 1:\n1 × R = 4 × 1.5\n∴ R = ==6 Ω==' },
      { q: 'Two identical bulbs rated 40 W, 220 V and 100 W, 220 V are connected in SERIES across a 220 V supply. Which bulb glows brighter?', options: ['100 W bulb', '40 W bulb', 'Both glow equally', 'Neither glows'], ans: 1, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Formula:\nR = [[V^2|P]]  ⇒  কম ওয়াটের বাল্বের রোধ বেশি (R_40 > R_100)\n\nStep 1 (Series Circuit):\nসিরিজে কারেন্ট I সমান, তাই প্রকৃত ক্ষমতা P_actual = I^2 R ∝ R\nযেহেতু R_40 > R_100, তাই ==40 W bulb== বেশি ক্ষমতা ব্যয় করে এবং বেশি উজ্জ্বল জ্বলে!' },
      { q: 'Three resistors of 6 Ω, 3 Ω and 2 Ω are connected in parallel across a 12 A current source. What is the current through the 3 Ω resistor?', options: ['2 A', '4 A', '6 A', '3 A'], ans: 1, examTag: 'PGCB / Petrobangla AE', tag: 'PGCB / Petrobangla AE', exp: 'Step 1 (Find R_eq):\n[[1|R_eq]] = [[1|6]] + [[1|3]] + [[1|2]] = [[1 + 2 + 3|6]] = 1 ⇒ R_eq = 1 Ω\n\nStep 2 (n-Branch CDR):\nI_3 = I_total × [[R_eq|R_3]] = 12 × [[1|3]] = ==4 A==\nCheck: I_6 = 2 A, I_3 = 4 A, I_2 = 6 A ⇒ 2 + 4 + 6 = 12 A ✓' },
      { q: 'A circuit element has voltage v = 10 V across it, and current i = 3 A LEAVES its positive (+) terminal. What is the power status of the element?', options: ['Absorbing 30 W', 'Delivering 30 W', 'Absorbing 3.33 W', 'Delivering 13 W'], ans: 1, examTag: 'Sadiku / BUET AE', tag: 'Sadiku / BUET AE', exp: 'Rule (Passive Sign Convention):\nধনাত্মক (+) প্রান্ত দিয়ে কারেন্ট বের হলে উপাদানটি ক্ষমতা সরবরাহ (Deliver) করে।\n\nStep 1:\nP = −v i = −(10 × 3) = −30 W\n\nAnswer: ==Delivering 30 W==' },
      { q: 'n equal resistors each of value R are first connected in series and then in parallel. What is the ratio of equivalent series resistance to equivalent parallel resistance?', options: ['n', 'n²', '1/n²', '2n'], ans: 1, examTag: 'BPDB / NESCO AE', tag: 'BPDB / NESCO AE', exp: 'Formula:\nR_series = n R\nR_parallel = [[R|n]]\n\nStep 1 (Ratio):\n[[R_series|R_parallel]] = [[n R|R / n]] = ==n^2==' },
      { q: 'Kirchhoff’s Current Law (KCL) and Kirchhoff’s Voltage Law (KVL) are direct consequences of conservation of:', options: ['Energy and Charge respectively', 'Charge and Energy respectively', 'Momentum and Charge respectively', 'Power and Flux respectively'], ans: 1, examTag: 'BCS Tech EEE Written', tag: 'BCS Tech EEE Written', exp: 'Concept:\n• KCL (Σi = 0) ⇒ Conservation of ==Charge==\n• KVL (Σv = 0) ⇒ Conservation of ==Energy==' },
      { q: 'A practical voltage source of 20 V in series with 5 Ω is transformed into an equivalent practical current source. Its parameters are:', options: ['4 A in series with 5 Ω', '4 A in parallel with 5 Ω', '100 A in parallel with 5 Ω', '0.25 A in parallel with 5 Ω'], ans: 1, examTag: 'DPDC / WZPDCL AE', tag: 'DPDC / WZPDCL AE', exp: 'Formula:\nI_s = [[V_s|R_s]] (in parallel with R_s)\n\nStep 1:\nI_s = [[20|5]] = ==4 A== in parallel with ==5 Ω==' },
      { q: 'In a dependent source described by i_o = 0.05 v_1, what type of source is it and what is the unit of 0.05?', options: ['VCVS, dimensionless', 'VCCS, Siemens (S)', 'CCVS, Ohm (Ω)', 'CCCS, dimensionless'], ans: 1, examTag: 'Sadiku / BUET', tag: 'Sadiku / BUET', exp: 'Concept:\nOutput is current (i_o) controlled by voltage (v_1) ⇒ ==VCCS== (Voltage-Controlled Current Source).\nUnit of g_m = [[i_o|v_1]] = [[A|V]] = ==Siemens (S)==.' },
      { q: 'A network has 10 branches and 6 nodes. How many independent loops (mesh equations) exist in this connected network?', options: ['4', '5', '6', '15'], ans: 1, examTag: 'BCS Tech / Sadiku', tag: 'BCS Tech / Sadiku', exp: 'Formula:\nb = l + n − 1 ⇒ l = b − n + 1\n\nStep 1:\nl = 10 − 6 + 1 = ==5==' },
      { q: 'How many Joules are equivalent to 1 kWh (1 commercial unit of electrical energy)?', options: ['3.6 × 10³ J', '3.6 × 10⁵ J', '3.6 × 10⁶ J', '8.6 × 10⁵ J'], ans: 2, examTag: 'BREB / BPDB AE', tag: 'BREB / BPDB AE', exp: 'Step 1:\n1 kWh = 1000 W × 3600 s\n= 3,600,000 J = ==3.6 × 10^6 J== (3.6 MJ)' },
      { q: 'A 24 V source feeds R_1 = 4 kΩ and R_2 = 12 kΩ in series. When a 6 kΩ load is connected across R_2, the voltage across the load becomes:', options: ['18 V', '12 V', '8 V', '16 V'], ans: 1, examTag: 'BUET / PGCB AE', tag: 'BUET / PGCB AE', exp: 'Step 1 (Parallel R_2 ∥ R_L):\nR_p = [[12 × 6|12 + 6]] = 4 kΩ\n\nStep 2 (VDR):\nV_L = 24 × [[4|4 + 4]] = ==12 V==' },
      { q: 'A copper conductor has temperature coefficient α_0 = 0.004 /°C at 0 °C. What is its temperature coefficient α_50 at 50 °C?', options: ['0.004 /°C', '0.00333 /°C', '0.0048 /°C', '0.002 /°C'], ans: 1, examTag: 'B.L. Theraja / BCS Tech', tag: 'B.L. Theraja / BCS Tech', exp: 'Formula:\nα_t = [[α_0|1 + α_0 t]]\n\nStep 1:\nα_50 = [[0.004|1 + 0.004 × 50]] = [[0.004|1.2]] = ==0.00333 /°C==\nNote: তাপমাত্রা বাড়লে α-এর মান সর্বদা কমে!' },
      { q: 'If the radius of a cylindrical metallic wire is halved by drawing it out (volume constant), its resistance increases by a factor of:', options: ['2', '4', '8', '16'], ans: 3, examTag: 'BUET / Petrobangla AE', tag: 'BUET / Petrobangla AE', exp: 'Formula (Constant Volume):\nR ∝ [[1|r^4]]\n\nStep 1:\nr_new = [[r|2]] ⇒ R_new = [[R|(1/2)^4]] = ==16 R==' },
      { q: 'Which of the following materials has a NEGATIVE temperature coefficient (NTC) of resistance?', options: ['Copper', 'Aluminium', 'Carbon / Silicon', 'Tungsten'], ans: 2, examTag: 'DESCO / BREB AE', tag: 'DESCO / BREB AE', exp: 'Concept:\nধাতু (Cu, Al, W) = PTC (তাপমাত্রা বাড়লে রোধ বাড়ে)।\nঅর্ধপরিবাহী (Si, Ge), ==Carbon== ও ইলেকট্রোলাইট = NTC (তাপমাত্রা বাড়লে চার্জ ক্যারিয়ার বৃদ্ধি পেয়ে রোধ কমে)।' },
      { q: 'An ideal voltage source and an ideal current source have internal resistances respectively equal to:', options: ['∞ and 0', '0 and ∞', '0 and 0', '∞ and ∞'], ans: 1, examTag: 'BCS Tech / BPDB AE', tag: 'BCS Tech / BPDB AE', exp: 'Concept:\n• Ideal Voltage Source: ভোল্টেজ ড্রপ শূন্য রাখতে R_int = ==0==।\n• Ideal Current Source: কারেন্ট লিকেজ শূন্য রাখতে R_int = ==∞==।' },
      { q: 'A 100 Ω resistor is connected in parallel with an ideal 12 V voltage source, and this combination feeds a 6 Ω load. What is the current through the 6 Ω load?', options: ['2 A', '1.88 A', '2.12 A', '0.12 A'], ans: 0, examTag: 'Sadiku / BUET Trap', tag: 'Sadiku / BUET Trap', exp: 'Rule:\nআদর্শ ভোল্টেজ উৎসের সমান্তরালে থাকা যেকোনো রোধ (100 Ω) বাহ্যিক লোডের ভোল্টেজ পরিবর্তন করতে পারে না!\n\nStep 1:\nV_load = 12 V\nI_load = [[12|6]] = ==2 A==' }
    ],
    written: [
      {
        q: 'State and derive the Voltage Divider Rule (VDR) and Current Divider Rule (CDR). Prove that when two lamps rated (P_1, V) and (P_2, V) are connected in series across V, the total power consumed is P_series = [[P_1 P_2|P_1 + P_2]], whereas in parallel P_parallel = P_1 + P_2.',
        marks: '8 Marks • BCS Tech EEE / BPDB Written',
        diagram: 'fig-vdr-cdr',
        diagramCaption: 'Fig. 1.2: Reference Circuit for VDR & CDR Derivation',
        framework: 'VDR ডেরিভেশন (Series) → CDR ডেরিভেশন (Parallel) → বাল্বের রোধ R = V²/P থেকে সিরিজ ও প্যারালাল মোট ক্ষমতার প্রমাণ।',
        modelAnswer: `Part (a) — Voltage Divider Rule (VDR) Derivation:
ধরা যাক R_1 ও R_2 দুটি রোধ একটি DC উৎস V-এর সাথে শ্রেণিতে যুক্ত।
Step 1 (মোট কারেন্ট):
I = [[V|R_1 + R_2]]
Step 2 (প্রতিটি রোধে ভোল্টেজ ড্রপ):
V_1 = I R_1 = ==V × [[R_1|R_1 + R_2]]==
V_2 = I R_2 = ==V × [[R_2|R_1 + R_2]]==

Part (b) — Current Divider Rule (CDR) Derivation:
ধরা যাক R_1 ও R_2 সমান্তরালে যুক্ত এবং মোট কারেন্ট I প্রবেশ করছে।
Step 1 (সমান্তরাল ভোল্টেজ):
V = I × R_eq = I × [[R_1 R_2|R_1 + R_2]]
Step 2 (শাখা কারেন্ট):
I_1 = [[V|R_1]] = ==I × [[R_2|R_1 + R_2]]==
I_2 = [[V|R_2]] = ==I × [[R_1|R_1 + R_2]]==

Part (c) — Series & Parallel Power Proof for Two Rated Lamps:
Given: রেটেড ভোল্টেজ V-এ বাল্ব দুটির রোধ:
R_1 = [[V^2|P_1]]  এবং  R_2 = [[V^2|P_2]]
Step 1 (Series Connection across V):
R_series = R_1 + R_2 = V^2 ([[1|P_1]] + [[1|P_2]]) = V^2 [[P_1 + P_2|P_1 P_2]]
∴ P_series = [[V^2|R_series]] = ==[[P_1 P_2|P_1 + P_2]]== (Proved!)

Step 2 (Parallel Connection across V):
[[1|R_par]] = [[1|R_1]] + [[1|R_2]] = [[P_1|V^2]] + [[P_2|V^2]] = [[P_1 + P_2|V^2]]
∴ P_parallel = [[V^2|R_par]] = ==P_1 + P_2== (Proved!)`
      },
      {
        q: 'Derive the expression for the temperature coefficient of resistance α_2 at temperature t_2 in terms of α_1 at temperature t_1. A copper coil has resistance 18 Ω at 20 °C and 22 Ω at 60 °C. Find α_20 and the temperature at which its resistance will be 25 Ω.',
        marks: '10 Marks • BCS Tech EEE / PGCB Written',
        framework: 'রৈখিক রোধ সমীকরণ R_t = R_0(1+α_0 t) → α_t = α_0/(1+α_0 t) প্রমাণ → সাধারণ রূপ α_2 = α_1/[1+α_1(t_2−t_1)] → প্রদত্ত গাণিতিক সমাধান।',
        modelAnswer: `Part (a) — Derivation of α_2 in terms of α_1:
Step 1 (0 °C-এর সাপেক্ষে সমীকরণ):
R_1 = R_0 (1 + α_0 t_1)  ... (i)
R_2 = R_0 (1 + α_0 t_2)  ... (ii)
এখানে যেকোনো তাপমাত্রা t-এ রোধের ঢাল dR/dt = R_0 α_0 ধ্রুবক।

Step 2 (তাপমাত্রা t_1-এ α_1-এর সংজ্ঞা):
α_1 = [[1|R_1]] × [[dR|dt]] = [[R_0 α_0|R_0 (1 + α_0 t_1)]] = [[α_0|1 + α_0 t_1]]
⇒ [[1|α_1]] = [[1|α_0]] + t_1  ... (iii)
অনুরূপভাবে তাপমাত্রা t_2-এ:
[[1|α_2]] = [[1|α_0]] + t_2  ... (iv)

Step 3 (সমীকরণ iv থেকে iii বিয়োগ করে):
[[1|α_2]] − [[1|α_1]] = t_2 − t_1
⇒ [[1|α_2]] = [[1 + α_1 (t_2 − t_1)|α_1]]
∴ α_2 = ==[[α_1|1 + α_1 (t_2 − t_1)]]== (Proved!)

Part (b) — Numerical Solution:
Given Data: R_1 = 18 Ω at t_1 = 20 °C; R_2 = 22 Ω at t_2 = 60 °C; Target R_3 = 25 Ω
Formula: R_2 = R_1 [1 + α_20 (t_2 − t_1)]

Step 1 (α_20 নির্ণয়):
22 = 18 [1 + α_20 (60 − 20)]
[[22|18]] − 1 = 40 α_20
[[4|18]] = 40 α_20
∴ α_20 = [[4|18 × 40]] = [[1|180]] = ==0.00556 /°C==

Step 2 (25 Ω রোধের তাপমাত্রা t_3 নির্ণয়):
25 = 18 [1 + [[1|180]] (t_3 − 20)]
[[25|18]] − 1 = [[t_3 − 20|180]]
[[7|18]] = [[t_3 − 20|180]]
t_3 − 20 = 70
∴ t_3 = ==90 °C==

Answer: α_20 = ==0.00556 /°C==  |  Required Temperature t_3 = ==90 °C==`
      },
      {
        q: 'In a single-loop circuit, a 30 V independent voltage source (+ on top) is in series with a 5 Ω resistor (voltage across it is v_x, with + on left), a 10 Ω resistor, and a dependent voltage source 2 v_x (with + on bottom, aiding the 30 V source? No — polarity + on top opposing 30 V). Find current i, voltage v_x, and verify total power balance using Passive Sign Convention.',
        marks: '8 Marks • BUET / DESCO / DPDC Written',
        framework: 'লুপের দিকনির্দেশ (Clockwise i) → কন্ট্রোলিং ভেরিয়েবল v_x = 5i প্রকাশ → KVL সমীকরণ সমাধান → প্রতিটি উপাদানের ক্ষমতা ও Σp = 0 যাচাই।',
        modelAnswer: `Given Data:
Single loop containing (clockwise):
• 30 V independent source (entering −, leaving + ⇒ −30 V in KVL)
• 5 Ω resistor with v_x = +5 i
• 10 Ω resistor
• Dependent source 2 v_x (opposing 30 V, i.e., entering + terminal ⇒ +2 v_x in KVL)

Step 1 (Controlling Variable প্রকাশ):
Ohm’s Law অনুযায়ী 5 Ω রোধের আড়াআড়িতে ভোল্টেজ:
v_x = 5 i

Step 2 (লুপে KVL প্রয়োগ করে কারেন্ট i নির্ণয়):
−30 + 5 i + 10 i + 2 v_x = 0
v_x = 5 i বসিয়ে পাই:
−30 + 15 i + 2(5 i) = 0
25 i = 30
∴ i = [[30|25]] = ==1.2 A==

Step 3 (v_x এবং Dependent Source-এর ভোল্টেজ নির্ণয়):
v_x = 5 × 1.2 = ==6 V==
Dependent source voltage = 2 v_x = 2 × 6 = ==12 V==

Step 4 (Power Balance Verification — Passive Sign Convention):
• 30 V source (i leaves + terminal): P_30V = −30 × 1.2 = ==−36 W (Delivered)==
• 5 Ω resistor: P_5 = (1.2)^2 × 5 = ==+7.2 W (Absorbed)==
• 10 Ω resistor: P_10 = (1.2)^2 × 10 = ==+14.4 W (Absorbed)==
• Dependent source 2 v_x (i enters + terminal): P_dep = +12 × 1.2 = ==+14.4 W (Absorbed)==
Verification: Total Absorbed = 7.2 + 14.4 + 14.4 = ==36.0 W== = Total Delivered ✓

Answer: i = ==1.2 A==, v_x = ==6 V==, Power Balance Σp = 0 Verified!`
      },
      {
        q: 'In the network of B.L. Theraja Fig. 1.19(a), suppose all resistors are doubled (AB = 2 Ω, AC = 3 Ω, BO = 8 Ω, OC = R, series resistance r = 4 Ω) and the supply battery is 20 V across B–C. Redraw the circuit as a Wheatstone bridge, find R for null current in X, and compute the current and power dissipated in R.',
        marks: '10 Marks • BCS Tech EEE / B.L. Theraja Variant',
        diagram: 'fig-theraja-1-19',
        diagramCaption: 'Fig. 1.19: Bridge Topology Reference (Scaled 2× Values)',
        framework: 'নোড লেবেলিং ও ব্রিজ রিড্র → ব্যালেন্স শর্তে R নির্ণয় → X সরিয়ে তুল্য রোধ ও মোট কারেন্ট → CDR দিয়ে I_R ও P_R নির্ণয়।',
        modelAnswer: `Given Data:
AB = 2 Ω, AC = 3 Ω, BO = 8 Ω, OC = R, Bridge AO = X (I_X = 0)
Supply across B–C: E = 20 V in series with r = 4 Ω

Step 1 (Balanced Wheatstone Bridge শর্তে R নির্ণয়):
Formula: AB × OC = BO × AC
2 × R = 8 × 3
2 R = 24
∴ R = ==12 Ω==

Step 2 (X সরিয়ে ব্রিজের তুল্য রোধ R_BC নির্ণয়):
Upper branch (B–A–C): R_upper = 2 + 3 = ==5 Ω==
Lower branch (B–O–C): R_lower = 8 + 12 = ==20 Ω==
R_BC = 5 Ω ∥ 20 Ω
= [[5 × 20|5 + 20]] = [[100|25]] = ==4 Ω==

Step 3 (মোট রোধ ও মোট কারেন্ট নির্ণয়):
R_total = R_BC + r = 4 + 4 = ==8 Ω==
I_total = [[20|8]] = ==2.5 A==

Step 4 (R = 12 Ω শাখায় কারেন্ট ও ব্যয়িত ক্ষমতা নির্ণয়):
By CDR:
I_R = I_total × [[R_upper|R_upper + R_lower]]
= 2.5 × [[5|5 + 20]]
= 2.5 × [[5|25]] = ==0.5 A==
Power in R:
P_R = I_R^2 × R = (0.5)^2 × 12
= 0.25 × 12 = ==3 W==

Answer: R = ==12 Ω==  |  I_R = ==0.5 A==  |  Power in R = ==3 W==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Star-Delta (Y-Δ) Transformation, Mesh Analysis & Nodal Analysis
  // =========================================================================
  {
    id: 'eee-cir-ch2-star-delta-mesh-nodal',
    title: 'Chapter 2: Star-Delta (Y-Δ) Transformation, Mesh Analysis & Nodal Analysis (Supermesh & Supernode)',
    textbook: 'B.L. Theraja (Vol. I, Ch. 2) • Alexander & Sadiku (Ch. 2–3) • BCS Technical EEE 200 Written & BUET / Power Sector AE',
    basicsBn: 'যখন কোনো নেটওয়ার্কে Unbalanced Wheatstone Bridge, একাধিক ভোল্টেজ ও কারেন্ট সোর্স কিংবা Dependent Source থাকে, তখন সাধারণ সিরিজ-প্যারালাল রিডাকশন আর কাজ করে না। ঠিক তখনই ইঞ্জিনিয়ারের তিনটি প্রধান অস্ত্র কাজে আসে — Star-Delta (Y-Δ) Transformation, Mesh Analysis (KVL ভিত্তিক) এবং Nodal Analysis (KCL ভিত্তিক)। BCS Technical EEE 200 Written এবং BUET / PGCB / BPDB / DESCO / DPDC / BREB AE পরীক্ষায় Supermesh (দুটি মেশের মাঝে শেয়ার্ড কারেন্ট সোর্স), Supernode (দুটি নন-রেফারেন্স নোডের মাঝে ফ্লোটিং ভোল্টেজ সোর্স) এবং Δ→Y রূপান্তর দিয়ে আনব্যালেন্সড ব্রিজ সমাধান থেকে প্রতিবারই বাধ্যতামূলক প্রশ্ন আসে। এই অধ্যায়ে একই সার্কিটকে Nodal ও Mesh উভয় পদ্ধতিতে সমাধান করে এদের শর্টকাট নির্বাচন কৌশল (5-Second Rule) প্রমাণসহ তুলে ধরা হয়েছে।',
    sections: [
      {
        heading: 'Star (Y / T) ↔ Delta (Δ / Π) Transformation — Derivations & Symmetric Rule',
        body: 'তিন-টার্মিনাল বিশিষ্ট নেটওয়ার্কে (যেমন Unbalanced Bridge বা থ্রি-ফেজ সিস্টেম) একটি Delta (Δ) সংযোগকে সমতুল্য Star (Y) সংযোগে অথবা Star-কে Delta-এ রূপান্তর করে সিরিজ-প্যারালাল সরলীকরণ সম্ভব হয়।',
        diagram: 'fig-star-delta',
        diagramCaption: 'Fig. 2.1: Delta (Δ) ↔ Star (Y) Equivalence (Symmetric Case: R_Δ = 3 R_Y)',
        bullets: [
          'Delta to Star (Δ → Y) রূপান্তরের মূলমন্ত্র: যেকোনো Star শাখার রোধ = **সংলগ্ন (Adjacent) দুটি Delta বাহুর গুণফল ÷ তিনটি Delta বাহুর যোগফল**। চিত্র ২.১ অনুযায়ী: R_1 = [[R_b R_c|R_a + R_b + R_c]], R_2 = [[R_c R_a|R_a + R_b + R_c]], R_3 = [[R_a R_b|R_a + R_b + R_c]]।',
          'Star to Delta (Y → Δ) রূপান্তরের মূলমন্ত্র: যেকোনো Delta বাহুর রোধ = **জোড়ায় জোড়ায় গুণফলের যোগফল ÷ বিপরীত (Opposite) Star বাহু**। অর্থাৎ R_a = [[R_1 R_2 + R_2 R_3 + R_3 R_1|R_1]], R_b = [[R_1 R_2 + R_2 R_3 + R_3 R_1|R_2]], R_c = [[R_1 R_2 + R_2 R_3 + R_3 R_1|R_3]]।',
          'Symmetric (সুষম) নেটওয়ার্কের গোল্ডেন শর্টকাট: যদি তিনটি রোধ সমান হয়, তবে **R_Δ = ==3 R_Y==** এবং **R_Y = ==[[R_Δ|3]]==**! (সতর্কতা: ক্যাপাসিটরের ক্ষেত্রে উল্টো সম্পর্ক খাটে — **C_Y = 3 C_Δ** এবং **C_Δ = [[C_Y|3]]**, কারণ X_C = [[1|ωC]]!)।',
          'T এবং Π (Pi) নেটওয়ার্কের পরিচয়: স্টার (Y) নেটওয়ার্ককে দেখতে ইংরেজি T-এর মতো করে আঁকলে তাকে **T-Network** এবং ডেল্টা (Δ) নেটওয়ার্ককে চতুর্ভুজের ওপরের তিন বাহুর মতো আঁকলে তাকে **Π-Network** বলে — উভয়ের সূত্র হুবহু একই!',
          'ডেরিভেশনের ভিত্তি: যেকোনো দুটি টার্মিনাল (যেমন 1–2, 2–3, 3–1)-এর মধ্যবর্তী তুল্য রোধ Star ও Delta উভয় নেটওয়ার্কে সমান ধরে (যেমন R_1 + R_2 = R_c ∥ (R_a + R_b)) তিনটি সমীকরণ সমাধান করলেই Δ↔Y সূত্র পাওয়া যায়।'
        ]
      },
      {
        heading: 'Solving Unbalanced Wheatstone Bridge & Symmetric Cube Networks',
        body: 'যখন ব্রিজের বিপরীত বাহুর গুণফল সমান না হয় (P × S ≠ Q × R), তখন মাঝের বাহু দিয়ে কারেন্ট প্রবাহিত হয় এবং একে খোলা বা শর্ট করা যায় না। Δ→Y রূপান্তর মুহূর্তেই এই জট খুলে দেয়।',
        bullets: [
          'Unbalanced Bridge সমাধান ধাপ: ব্রিজে মোট দুটি ত্রিভুজ (Δ) থাকে — উপরের Δ অথবা নিচের Δ। যেকোনো একটি Δ-কে (যেটির তিনটি রোধের যোগফল ভাগ করতে সহজ!) Star (Y)-এ রূপান্তর করুন।',
          'রূপান্তরের পরের চিত্র: উপরের Δ-কে Y-এ নিলে একটি শীর্ষ স্টেম রোধ R_A শ্রেণিতে থাকবে এবং নিচের দুটি পা (R_B ও R_C) বাকি দুটি বাহু R_3 ও R_4-এর সাথে সরাসরি শ্রেণিতে বসে পরস্পরের সমান্তরাল হয়ে যাবে!',
          'Resistor Cube (ঘনক নেটওয়ার্ক — BUET প্রিয় MCQ!): ১২টি সমান রোধ R দিয়ে গঠিত ঘনকের ক্ষেত্রে: (১) **Body Diagonal** (বিপরীত কোণা)-এর তুল্য রোধ = ==[[5|6]] R==; (২) **Face Diagonal** (একই তলের কর্ণ) = ==[[3|4]] R==; (৩) **Adjacent Edge** (একটি ধারের দুই প্রান্ত) = ==[[7|12]] R==!',
          'সমবিভব বিন্দু (Equipotential Symmetry): প্রতিসম নেটওয়ার্কে যে বিন্দুগুলোর বিভব একই (সিমেন্ট্রি অনুযায়ী), সেগুলোকে একত্রে জুড়ে (Short) দিলে বা তাদের মধ্যবর্তী রোধ বাদ দিলে জটিল সার্কিট ২ লাইনে সমাধান হয়।'
        ]
      },
      {
        heading: 'Mesh Analysis (KVL Matrix Method) & Planar Network Requirement',
        body: 'Mesh হলো এমন একটি বদ্ধ লুপ যার ভেতরে আর কোনো ছোট লুপ থাকে না। Mesh Analysis কেবল KVL এবং ওহমের সূত্রের ওপর ভিত্তি করে প্রতিটি স্বাধীন মেশে একটি করে ঘূর্ণায়মান কারেন্ট (I_1, I_2, ...) ধরে সমীকরণ গঠন করে।',
        bullets: [
          'Planar Circuit শর্ত (খুবই গুরুত্বপূর্ণ!): Mesh Analysis **শুধুমাত্র Planar Circuit**-এ (যে সার্কিটকে কোনো তারের ওপর দিয়ে আরেকটি তার না টপকিয়ে সমতল কাগজে আঁকা যায়) প্রয়োগ করা যায়। Non-planar (যেমন 3D ঘনক বা K_3,3 গ্রাফ)-এ Mesh কাজ করে না, সেখানে Nodal বা Loop Analysis লাগে।',
          'Inspection Method (সরাসরি ম্যাট্রিক্স গঠন — কেবল Independent Sources): সব মেশ কারেন্টকে একই দিকে (Clockwise) ধরলে [R][I] = [V] ম্যাট্রিক্সে: (ক) মুখ্য কর্ণ **R_kk** = k-তম মেশের সকল রোধের যোগফল (সর্বদা ধনাত্মক); (খ) অফ-ডায়াগোনাল **R_kj = R_jk** = k ও j মেশের সাধারণ (Shared) রোধের **ঋণাত্মক (−)** মান; (গ) **V_k** = k-তম মেশে কারেন্টের দিকে ভোল্টেজ বৃদ্ধির (Rise) বীজগাণিতিক যোগফল।',
          'Independent Current Source একক মেশে থাকলে: যদি কোনো কারেন্ট উৎস I_s কেবল বাইরের একটি মেশের ধার (Perimeter)-এ থাকে, তবে ওই মেশের কারেন্ট সরাসরি জানা হয়ে যায় (I_k = ±I_s), ফলে একটি সমীকরণ কমে যায়!',
          'Dependent Source থাকলে করণীয়: (১) প্রথমে সাধারণভাবে মেশ সমীকরণ লিখুন; (২) অতিরিক্ত সমীকরণ হিসেবে কন্ট্রোলিং ভেরিয়েবল (v_x বা i_x)-কে মেশ কারেন্ট I_1, I_2-এর মাধ্যমে প্রকাশ করুন; (৩) মনে রাখুন, Dependent Source থাকলে [R] ম্যাট্রিক্স আর প্রতিসম (Symmetric) থাকে না।',
          'মেশ কারেন্ট থেকে শাখা কারেন্ট নির্ণয়: সাধারণ (Shared) শাখায় দুটি মেশ কারেন্ট বিপরীত দিকে গেলে প্রকৃত শাখা কারেন্ট = I_1 − I_2 (অথবা I_2 − I_1, যেদিকে ধরবেন সেই দিক অনুযায়ী)।'
        ]
      },
      {
        heading: 'Supermesh Analysis — Current Source Shared Between Two Meshes',
        body: 'যখন কোনো আদর্শ বা নির্ভরশীল কারেন্ট উৎস দুটি মেশের সাধারণ (Shared) শাখায় বসে থাকে, তখন কারেন্ট উৎসের আড়াআড়িতে ভোল্টেজ অজানা থাকায় আলাদাভাবে ওই দুই মেশে KVL লেখা যায় না — এর সমাধানই হলো Supermesh।',
        bullets: [
          'Supermesh গঠন: দুটি মেশের মাঝে থাকা কারেন্ট উৎসটি (এবং তার সাথে **শ্রেণিতে থাকা যেকোনো উপাদান**) মনে মনে সরিয়ে ফেললে যে বৃহৎ বাইরের লুপটি তৈরি হয়, সেটিই Supermesh।',
          'Equation 1 (Outer KVL): এই বৃহৎ Supermesh বরাবর একটিমাত্র KVL সমীকরণ লিখুন। (সাবধান: ভেতরে প্রতিটি রোধের সাথে যার যার নিজস্ব মেশ কারেন্ট I_1 বা I_2 গুণ করতে হবে!)।',
          'Equation 2 (KCL Constraint): যে কারেন্ট উৎসটিকে সাময়িকভাবে সরানো হয়েছিল, সেই সাধারণ শাখায় KCL বসান — যেমন উপরের দিকে I_s থাকলে এবং I_1 নিচে, I_2 উপরে গেলে: **I_2 − I_1 = I_s**।',
          'BUET ক্লাসিক ট্র্যাপ (Series Resistor with Shared Current Source): শেয়ার্ড কারেন্ট উৎসের সাথে শ্রেণিতে যদি কোনো রোধ (যেমন 2 Ω) থাকে, তবে সেটি Supermesh KVL সমীকরণে **আসে না**! কারণ ওই রোধের ভেতর দিয়ে প্রবাহিত কারেন্ট সরাসরি I_s (তাই তার ড্রপ আলাদা করে বের করতে হলে পরে V = I_s R ব্যবহার করতে হয়)।',
          'Supermesh-এর নিজস্ব কোনো নতুন কারেন্ট ভেরিয়েবল নেই — এটি কেবল দুটি মেশের KVL-কে একত্রিত করে একটি সমীকরণ দেয় এবং KCL দ্বিতীয় সমীকরণটি দেয়।'
        ]
      },
      {
        heading: 'Nodal Analysis (KCL Matrix Method) — Reference Node & Conductance Matrix',
        body: 'Nodal Analysis হলো KCL এবং ওহমের সূত্রের সর্বজনীন পদ্ধতি — এটি Planar এবং Non-Planar উভয় ধরনের সার্কিটেই কাজ করে এবং পাওয়ার সিস্টেম লোড ফ্লো (Y_bus Matrix) ও SPICE সার্কিট সিমুলেটরের মূল ভিত্তি।',
        bullets: [
          'Reference Node (Ground, 0 V) নির্বাচন: যে নোডে সবচেয়ে বেশি শাখা যুক্ত অথবা যে নোডে ভোল্টেজ উৎসের ঋণাত্মক (−) প্রান্ত যুক্ত, সেটিকে Reference Node (V = 0 V) ধরলে অঙ্ক অর্ধেক ছোট হয়ে যায়!',
          'অজানা নোডের সংখ্যা: মোট nটি নোডের মধ্যে ১টি Reference বাদ দিলে **(n − 1)** টি Non-Reference নোড থাকে, যাদের বিভব V_1, V_2, ..., V_{n−1}। প্রতিটি অজানা নোডে KCL প্রয়োগ করতে হয়: Σ I_leaving = Σ I_entering।',
          'Inspection Method ([G][V] = [I] — কেবল Independent Current Sources): (ক) মুখ্য কর্ণ **G_kk** = k-তম নোডে যুক্ত সকল কন্ডাক্ট্যান্সের (1/R) যোগফল (+); (খ) অফ-ডায়াগোনাল **G_kj = G_jk** = k ও j নোডের মধ্যবর্তী কন্ডাক্ট্যান্সের ঋণাত্মক (−) মান; (গ) **I_k** = k-তম নোডে প্রবেশকারী কারেন্ট উৎসগুলোর বীজগাণিতিক যোগফল।',
          'Voltage Source Ground-এ যুক্ত থাকলে (সহজ কেস): কোনো ভোল্টেজ উৎস V_s যদি সরাসরি Reference Node এবং নোড k-এর মাঝে থাকে, তবে ওই নোডের বিভব সরাসরি জানা হয়ে যায় (**V_k = ±V_s**), ফলে ওই নোডে KCL লিখতে হয় না!',
          'লসাগু (LCM) ট্রিক: নোডাল সমীকরণে ভগ্নাংশ (যেমন [[V_A − 24|4]] + [[V_A|6]] + [[V_A − 12|3]] = 0) এলে প্রথম লাইনেই সব হরের LCM (যেমন 12) দিয়ে গুণ করে পূর্ণসংখ্যায় নিয়ে আসুন — এতে ক্যালকুলেশন ভুলের সম্ভাবনা ৯০% কমে যায়!'
        ]
      },
      {
        heading: 'Supernode Analysis & The BUET 5-Second Rule: Nodal vs. Mesh Selection',
        body: 'পরীক্ষার হলে একই সার্কিট Nodal-এ ৩ লাইনে এবং Mesh-এ ১ পৃষ্ঠায় (অথবা উল্টোটা) সমাধান হতে পারে! তাই সঠিক পদ্ধতি বাছাই করার 5-Second Rule এবং Floating Voltage Source-এর জন্য Supernode কৌশল আয়ত্ত করা অত্যন্ত জরুরি।',
        diagram: 'fig-mesh-nodal',
        diagramCaption: 'Fig. 2.2: Two-Loop Circuit — Nodal needs only 1 equation (V_A), while Mesh needs 2 equations (I₁, I₂)!',
        bullets: [
          'Supernode কখন গঠিত হয়? যখন কোনো ভোল্টেজ উৎস (স্বাধীন বা নির্ভরশীল) **দুটি Non-Reference নোডের মাঝে** যুক্ত থাকে (অর্থাৎ এর কোনো প্রান্তই গ্রাউন্ডে নেই — Floating Voltage Source), তখন ওই দুটি নোড ও উৎসটিকে একসাথে একটি বদ্ধ বুদবুদে (Bubble) ঘিরে **Supernode** বানানো হয়।',
          'Supernode-এর দুটি সমীকরণ: (১) **KCL সমীকরণ**: পুরো সুপারনোড থেকে বের হওয়া সব কারেন্টের যোগফল = প্রবেশকারী সব কারেন্টের যোগফল; (২) **Constraint সমীকরণ**: দুটি নোডের বিভব পার্থক্য = ভোল্টেজ উৎসের মান (যেমন **V_1 − V_2 = 6 V**)।',
          'BUET ক্লাসিক ট্র্যাপ (Parallel Element across Supernode): ফ্লোটিং ভোল্টেজ উৎসের সাথে সমান্তরালে যদি কোনো রোধ (যেমন 5 Ω) থাকে, তবে সেটি সুপারনোডের ভেতরে পড়ে বলে KCL সমীকরণে **আসে না** এবং নোড ভোল্টেজ V_1, V_2-এর মান পরিবর্তন করে না!',
          'The BUET 5-Second Rule (Nodal vs. Mesh): (ক) **Nodal বাছুন** যখন: অজানা নোডের সংখ্যা (n − 1) মেশের সংখ্যার চেয়ে কম (যেমন Fig. 2.2-এ মাত্র ১টি নোড V_A বনাম ২টি মেশ!), অনেক সমান্তরাল শাখা ও কারেন্ট সোর্স থাকে, অথবা সার্কিটটি Non-Planar; (খ) **Mesh বাছুন** যখন: মেশের সংখ্যা অজানা নোডের চেয়ে কম, অনেক শ্রেণি শাখা ও ভোল্টেজ সোর্স থাকে, এবং সার্কিটটি Planar।',
          'পাওয়ার সিস্টেম ও আধুনিক সংযোগ: বিশাল গ্রিড নেটওয়ার্কে শত শত বাস (Node) থাকায় কম্পিউটারে **Nodal Analysis (Y_bus)** ব্যবহৃত হয়, কারণ প্রতিটি নোড-ভোল্টেজ সরাসরি বাস ভোল্টেজ নির্দেশ করে।'
        ]
      }
    ],
    tables: [
      {
        title: 'Star (Y) ↔ Delta (Δ) Transformation Complete Formula Reference',
        headers: ['Conversion / Parameter', 'Formula (General)', 'Symmetric Case (All Equal)', 'Key Exam Note'],
        rows: [
          ['Δ → Y: Node 1 Arm (R₁)', 'R₁ = (R_b R_c) / (R_a + R_b + R_c)', 'R_Y = R_Δ / 3', 'Adjacent Delta arms product / Sum of all Δ'],
          ['Δ → Y: Node 2 Arm (R₂)', 'R₂ = (R_c R_a) / (R_a + R_b + R_c)', 'R_Y = R_Δ / 3', 'Always smaller than original Delta arms'],
          ['Δ → Y: Node 3 Arm (R₃)', 'R₃ = (R_a R_b) / (R_a + R_b + R_c)', 'R_Y = R_Δ / 3', 'Use when solving Unbalanced Wheatstone Bridge'],
          ['Y → Δ: Opposite to 1 (R_a)', 'R_a = (R₁R₂ + R₂R₃ + R₃R₁) / R₁', 'R_Δ = 3 R_Y', 'Sum of pairwise products / Opposite Star arm'],
          ['Y → Δ: Opposite to 2 (R_b)', 'R_b = (R₁R₂ + R₂R₃ + R₃R₁) / R₂', 'R_Δ = 3 R_Y', 'Always larger than original Star arms'],
          ['Y → Δ: Opposite to 3 (R_c)', 'R_c = (R₁R₂ + R₂R₃ + R₃R₁) / R₃', 'R_Δ = 3 R_Y', 'Useful for combining parallel networks'],
          ['Capacitor Δ ↔ Y (AC/DC)', 'C_Y = 3 C_Δ (Symmetric)', 'C_Δ = C_Y / 3', 'OPPOSITE of Resistors! (since X_C ∝ 1/C)'],
          ['Inductor Δ ↔ Y (Uncoupled)', 'L_Δ = 3 L_Y (Symmetric)', 'L_Y = L_Δ / 3', 'Same rule as Resistors (since X_L ∝ L)']
        ]
      },
      {
        title: 'Mesh Analysis vs. Nodal Analysis — Complete Head-to-Head Comparison',
        headers: ['Feature / Criterion', 'Mesh Analysis', 'Nodal Analysis'],
        rows: [
          ['Fundamental Law', 'Kirchhoff’s Voltage Law (KVL) + Ohm’s Law', 'Kirchhoff’s Current Law (KCL) + Ohm’s Law'],
          ['Primary Unknowns', 'Mesh Currents (I₁, I₂, ..., I_m)', 'Non-Reference Node Voltages (V₁, V₂, ..., V_{n−1})'],
          ['Number of Equations', 'm = b − n + 1 (independent meshes)', 'n − 1 (excluding reference ground node)'],
          ['Planar Requirement', 'ONLY works on Planar Circuits!', 'Works on BOTH Planar & Non-Planar Circuits'],
          ['Matrix Form (Indep. Only)', '[R][I] = [V] (Symmetric Resistance Matrix)', '[G][V] = [I] (Symmetric Conductance Matrix)'],
          ['Ideal Voltage Source', 'Natural & Easy (goes directly into [V])', 'Ground-tied = instant value; Floating = Supernode'],
          ['Ideal Current Source', 'Outer branch = instant value; Shared = Supermesh', 'Natural & Easy (goes directly into [I])'],
          ['Matrix Symmetry with Dep. Src', 'Lost (Asymmetric [R] matrix)', 'Lost (Asymmetric [G] matrix)'],
          ['Engineering Software Use', 'Hand calculation of small planar circuits', 'SPICE simulators & Power System Load Flow (Y_bus)']
        ]
      },
      {
        title: 'Special Circuit Topologies & Instant Method Selector (BUET 5-Second Guide)',
        headers: ['Circuit Pattern Observed', 'Best Method to Pick', 'Equations Needed', 'Critical Shortcut / Trap to Watch'],
        rows: [
          ['2 Loops sharing 1 center branch (Fig. 2.2)', 'Nodal Analysis', '1 equation (only V_A!)', 'Mesh takes 2 equations; Nodal solves in 3 lines!'],
          ['Balanced Bridge (P×S = Q×R)', 'Remove center arm + Series-Parallel', '0 simultaneous eqs', 'Never waste time with Δ→Y if already balanced!'],
          ['Unbalanced Bridge (5 resistors)', 'Δ → Y on top or bottom triangle', '0 simultaneous eqs', 'Choose Δ whose sum divides cleanly (e.g. 10+20+30=60)'],
          ['Floating Voltage Source between V₁, V₂', 'Nodal + Supernode', 'KCL(super) + (V₁−V₂=E)', 'Ignore any resistor in parallel with the floating source'],
          ['Current Source shared by Mesh 1 & 2', 'Mesh + Supermesh', 'KVL(outer) + (I₂−I₁=I_s)', 'Ignore any resistor in series with shared current source'],
          ['Many Parallel Branches + Current Sources', 'Nodal Analysis', 'Minimal (often 1–2)', 'Convert any voltage source branch via V/R directly'],
          ['Resistor Cube (12 equal R)', 'Equipotential Symmetry', '0 simultaneous eqs', 'Body = 5R/6 | Face = 3R/4 | Edge = 7R/12'],
          ['Circuit with Dependent Source', 'Nodal or Mesh (fewer unknowns)', 'Main eqs + 1 constraint', 'Express controlling v_x or i_x in terms of unknowns first']
        ]
      }
    ],
    formulas: [
      'Delta to Star (Δ → Y): R_1 = [[R_b R_c|R_a + R_b + R_c]], R_2 = [[R_c R_a|R_a + R_b + R_c]], R_3 = [[R_a R_b|R_a + R_b + R_c]]',
      'Star to Delta (Y → Δ): R_a = [[R_1 R_2 + R_2 R_3 + R_3 R_1|R_1]], R_b = [[Σ R_i R_j|R_2]], R_c = [[Σ R_i R_j|R_3]]',
      'Symmetric Star-Delta Identity: R_Δ = ==3 R_Y== | R_Y = ==[[R_Δ|3]]== | (Capacitors: C_Y = ==3 C_Δ==)',
      'Equal-R Cube Resistance: R_body = ==[[5|6]] R== | R_face = ==[[3|4]] R== | R_edge = ==[[7|12]] R==',
      'Mesh Matrix Equation (2-Mesh Standard): R_11 I_1 − R_12 I_2 = V_1  এবং  −R_21 I_1 + R_22 I_2 = V_2',
      'Nodal Matrix Equation (2-Node Standard): G_11 V_1 − G_12 V_2 = I_1  এবং  −G_21 V_1 + G_22 V_2 = I_2',
      'Supermesh Constraint (Shared upward I_s between Mesh 1 & 2): I_2 − I_1 = I_s  +  Outer Loop KVL = 0',
      'Supernode Constraint (Floating V_s with + at Node 1, − at Node 2): V_1 − V_2 = V_s  +  Combined KCL = 0',
      'Cramer’s Rule for 2×2 Linear System: x = [[D_x|D]], y = [[D_y|D]] যেখানে D = a_1 b_2 − a_2 b_1 ≠ 0',
      'Equation Count Selector: Nodal Eqs = n − 1 − (voltage sources) | Mesh Eqs = b − n + 1 − (current sources)'
    ],
    workedExamples: [
      {
        title: 'Dual-Method Proof on Fig. 2.2 — Solving the Exact Same Circuit by BOTH Nodal & Mesh Analysis',
        problem: 'For the two-loop circuit shown in Fig. 2.2 (24 V on left, 4 Ω top-left, 6 Ω vertical center, 3 Ω top-right, 12 V on right with + on top), determine node voltage V_A and all three branch currents (I_1, I_2, I_6) using (a) Nodal Analysis AND (b) Mesh Analysis to prove both yield identical answers.',
        diagram: 'fig-mesh-nodal',
        diagramCaption: 'Fig. 2.2: Two-Loop Benchmark Circuit (24 V, 4 Ω, 6 Ω, 3 Ω, 12 V)',
        steps: `Given Data:
V_left = 24 V, R_1 = 4 Ω, R_center = 6 Ω, R_2 = 3 Ω, V_right = 12 V
Reference Node (Ground): Bottom rail = 0 V

Method 1 — Nodal Analysis (মাত্র ১টি সমীকরণ!):
Step 1 (নোড A-তে KCL প্রয়োগ — সব কারেন্ট বের হচ্ছে ধরে):
[[V_A − 24|4]] + [[V_A|6]] + [[V_A − 12|3]] = 0

Step 2 (ভগ্নাংশ সরাতে উভয় পক্ষে LCM = 12 দিয়ে গুণ):
3(V_A − 24) + 2 V_A + 4(V_A − 12) = 0
3 V_A − 72 + 2 V_A + 4 V_A − 48 = 0
9 V_A = 120
∴ V_A = [[120|9]] = ==[[40|3]] V (13.33 V)==

Step 3 (শাখা কারেন্টসমূহ নির্ণয়):
I_1 (4 Ω দিয়ে ডানে) = [[24 − 40/3|4]] = [[32/3|4]] = ==[[8|3]] A (2.667 A)==
I_6 (6 Ω দিয়ে নিচে) = [[40/3|6]] = ==[[20|9]] A (2.222 A)==
I_2 (3 Ω দিয়ে ডানে) = [[40/3 − 12|3]] = [[4/3|3]] = ==[[4|9]] A (0.444 A)==
Check KCL: I_6 + I_2 = [[20|9]] + [[4|9]] = [[24|9]] = [[8|3]] A = I_1 ✓

Method 2 — Mesh Analysis (২টি সমীকরণ — I_1, I_2 Clockwise):
Step 1 (Mesh 1-এ KVL):
−24 + 4 I_1 + 6(I_1 − I_2) = 0
10 I_1 − 6 I_2 = 24  ⇒  5 I_1 − 3 I_2 = 12  ... (i)

Step 2 (Mesh 2-এ KVL):
6(I_2 − I_1) + 3 I_2 + 12 = 0
−6 I_1 + 9 I_2 = −12  ⇒  −2 I_1 + 3 I_2 = −4  ... (ii)

Step 3 (সমীকরণ i ও ii যোগ করে সমাধান):
(5 I_1 − 3 I_2) + (−2 I_1 + 3 I_2) = 12 + (−4)
3 I_1 = 8  ⇒  I_1 = ==[[8|3]] A (2.667 A)==
সমীকরণ (ii) থেকে: 3 I_2 = 2([[8|3]]) − 4 = [[16 − 12|3]] = [[4|3]]
∴ I_2 = ==[[4|9]] A (0.444 A)==
Center branch current: I_6 = I_1 − I_2 = [[8|3]] − [[4|9]] = ==[[20|9]] A (2.222 A)==
Node voltage: V_A = 6 × I_6 = 6 × [[20|9]] = ==[[40|3]] V (13.33 V)==

Answer: V_A = ==[[40|3]] V (13.33 V)== | I_1 = ==[[8|3]] A== | I_6 = ==[[20|9]] A== | I_2 = ==[[4|9]] A== (Both Methods Match 100%!)`,
        shortcut: 'দেখুন! এই সার্কিটে Nodal Analysis-এ মাত্র ১টি সমীকরণেই উত্তর বের হয়েছে, যেখানে Mesh-এ ২টি সমীকরণ লেগেছে — তাই অজানা নোড কম থাকলে সর্বদা Nodal বাছুন!'
      },
      {
        title: 'Unbalanced Wheatstone Bridge Solved via Delta-to-Star (Δ → Y) Transformation',
        problem: 'An unbalanced Wheatstone bridge connected across a 24 V DC supply has top-left arm 10 Ω, top-right arm 20 Ω, center diagonal 30 Ω, bottom-left arm 15 Ω, and bottom-right arm 10 Ω. Use Δ → Y transformation on the upper triangle (10 Ω, 20 Ω, 30 Ω) to find R_eq and total supply current I.',
        diagram: 'fig-star-delta',
        diagramCaption: 'Fig. 2.1: Δ → Y Transformation Applied to Upper Bridge Triangle (10 Ω, 20 Ω, 30 Ω)',
        steps: `Given Data:
Upper Delta arms: R_c = 10 Ω (left), R_b = 20 Ω (right), R_a = 30 Ω (center diagonal)
Lower arms: R_3 = 15 Ω (bottom-left), R_4 = 10 Ω (bottom-right)
Supply voltage: V = 24 V

Step 1 (ব্যালেন্স যাচাই — কেন X সরানো যাবে না?):
10 × 10 = 100 ≠ 20 × 15 = 300
⇒ ব্রিজটি Unbalanced! তাই 30 Ω সরানো যাবে না; উপরের Δ-কে Y-এ রূপান্তর করতে হবে।

Step 2 (Delta বাহুগুলোর যোগফল এবং Star রোধ নির্ণয়):
Sum S = 10 + 20 + 30 = ==60 Ω==
Top Stem: R_A = [[10 × 20|60]] = [[200|60]] = ==[[10|3]] Ω (3.333 Ω)==
Left Leg: R_B = [[10 × 30|60]] = [[300|60]] = ==5 Ω==
Right Leg: R_C = [[20 × 30|60]] = [[600|60]] = ==10 Ω==

Step 3 (রূপান্তরিত সিরিজ-প্যারালাল নেটওয়ার্কের তুল্য রোধ R_eq):
Left branch = R_B + 15 = 5 + 15 = ==20 Ω==
Right branch = R_C + 10 = 10 + 10 = ==20 Ω==
Parallel combination = 20 Ω ∥ 20 Ω = [[20|2]] = ==10 Ω==
Total Equivalent Resistance:
R_eq = R_A + 10 = [[10|3]] + 10 = ==[[40|3]] Ω (13.333 Ω)==

Step 4 (মোট সাপ্লাই কারেন্ট I নির্ণয়):
I = [[V|R_eq]] = [[24|40 / 3]] = [[72|40]] = ==1.8 A==

Answer: R_eq = ==[[40|3]] Ω (13.33 Ω)==  |  Total Current I = ==1.8 A==`,
        shortcut: 'সবসময় এমন Δ বেছে নিন যার তিন বাহুর যোগফল (এখানে 10 + 20 + 30 = 60) দিয়ে গুণফলগুলো নিঃশেষে বা সহজে ভাগ যায়!'
      },
      {
        title: 'Supermesh Analysis — Current Source Shared Between Two Meshes (With Series Resistor Trap)',
        problem: 'A two-mesh planar circuit has a 48 V source (+ on top) and 6 Ω resistor in Mesh 1, and a 10 Ω top resistor plus 4 Ω right vertical resistor in Mesh 2. The shared vertical branch between Mesh 1 and Mesh 2 contains an upward 2 A current source in series with a 5 Ω resistor. Find mesh currents I_1 and I_2, and the voltage drop across the 5 Ω resistor.',
        steps: `Given Data:
Mesh 1 (clockwise I_1): 48 V source (+ top), 6 Ω top resistor
Mesh 2 (clockwise I_2): 10 Ω top resistor, 4 Ω right resistor
Shared vertical branch: 2 A upward current source in series with 5 Ω resistor

Step 1 (Supermesh KCL Constraint সমীকরণ):
মাঝের শাখায় I_1 নিচে নামছে এবং I_2 উপরে উঠছে; কারেন্ট উৎস 2 A উপরের দিকে।
∴ I_2 − I_1 = 2  ⇒  I_2 = I_1 + 2  ... (i)

Step 2 (Supermesh Outer Loop KVL — 5 Ω রোধ এখানে আসবে না!):
Note: শেয়ার্ড কারেন্ট উৎস এবং তার সাথে শ্রেণিতে থাকা 5 Ω রোধ বাদ দিয়ে বাইরের লুপে KVL:
−48 + 6 I_1 + 10 I_2 + 4 I_2 = 0
6 I_1 + 14 I_2 = 48
উভয় পক্ষকে 2 দিয়ে ভাগ করে:
3 I_1 + 7 I_2 = 24  ... (ii)

Step 3 (সমীকরণ i ও ii সমাধান করে I_1 ও I_2 নির্ণয়):
I_2 = I_1 + 2 সমীকরণ (ii)-এ বসিয়ে পাই:
3 I_1 + 7(I_1 + 2) = 24
3 I_1 + 7 I_1 + 14 = 24
10 I_1 = 10
∴ I_1 = ==1 A==
এবং I_2 = 1 + 2 = ==3 A==

Step 4 (5 Ω রোধের আড়াআড়িতে ভোল্টেজ ড্রপ নির্ণয়):
যেহেতু 5 Ω রোধটি 2 A উৎসের সাথে শ্রেণিতে আছে, তাই এর কারেন্ট সরাসরি 2 A!
V_5Ω = 2 A × 5 Ω = ==10 V==
Verification (Outer KVL): 6(1) + 10(3) + 4(3) = 6 + 30 + 12 = 48 V ✓

Answer: I_1 = ==1 A==  |  I_2 = ==3 A==  |  V_5Ω = ==10 V==`,
        shortcut: 'শেয়ার্ড কারেন্ট উৎসের শ্রেণিতে থাকা রোধ কখনো Supermesh KVL-এ ঢোকে না — এটি শুধু একটি মানসিক ফাঁদ!'
      },
      {
        title: 'Supernode Analysis — Floating Voltage Source Between Two Non-Reference Nodes',
        problem: 'In a DC circuit, Node 1 has an 8 A current source entering and a 2 Ω resistor to ground. Node 2 has a 4 Ω resistor to ground and a 2 A current source leaving to ground. Between Node 1 and Node 2 is a floating 6 V voltage source (+ at Node 1, − at Node 2) in parallel with a 5 Ω resistor. Find V_1, V_2 and the current through the 5 Ω resistor.',
        steps: `Given Data:
Node 1: 8 A entering, 2 Ω to ground
Node 2: 4 Ω to ground, 2 A leaving
Between Node 1 & Node 2: 6 V voltage source (+ at Node 1) ∥ 5 Ω resistor

Step 1 (Supernode Constraint সমীকরণ):
ভোল্টেজ উৎসের ধনাত্মক (+) প্রান্ত Node 1-এ এবং ঋণাত্মক (−) প্রান্ত Node 2-এ:
V_1 − V_2 = 6  ⇒  V_1 = V_2 + 6  ... (i)

Step 2 (Supernode-এ সম্মিলিত KCL প্রয়োগ — 5 Ω ভেতরে থাকায় বাদ যাবে!):
Formula: Σ I_leaving (Supernode) = Σ I_entering (Supernode)
[[V_1|2]] + [[V_2|4]] + 2 = 8
[[V_1|2]] + [[V_2|4]] = 6

Step 3 (LCM = 4 দিয়ে গুণ করে V_1 ও V_2 সমাধান):
2 V_1 + V_2 = 24  ... (ii)
সমীকরণ (i) থেকে V_1 = V_2 + 6 বসিয়ে পাই:
2(V_2 + 6) + V_2 = 24
3 V_2 + 12 = 24
3 V_2 = 12
∴ V_2 = ==4 V==
এবং V_1 = 4 + 6 = ==10 V==

Step 4 (সমান্তরাল 5 Ω রোধের মধ্য দিয়ে কারেন্ট নির্ণয়):
I_5Ω = [[V_1 − V_2|5]] = [[10 − 4|5]] = [[6|5]] = ==1.2 A== (Node 1 → Node 2)
Verification (Supernode KCL): [[10|2]] + [[4|4]] + 2 = 5 + 1 + 2 = 8 A ✓

Answer: V_1 = ==10 V==  |  V_2 = ==4 V==  |  I_5Ω = ==1.2 A==`,
        shortcut: 'ফ্লোটিং ভোল্টেজ উৎসের সমান্তরালে থাকা যেকোনো রোধ সুপারনোডের KCL-এ কোনো প্রভাব ফেলে না — আগে V_1, V_2 বের করে শেষে V/R দিয়ে ওই রোধের কারেন্ট বের করুন!'
      },
      {
        title: 'Nodal Analysis with Dependent Current Source (CCCS — BUET AE Standard)',
        problem: 'In a two-node circuit, a 3 A independent current source enters Node 1. A 4 Ω resistor connects Node 1 to ground (carrying downward current i_x), a 2 Ω resistor connects Node 1 and Node 2, a 6 Ω resistor connects Node 2 to ground, and a dependent current source of value 1 i_x enters Node 2. Find V_1, V_2 and i_x.',
        steps: `Given Data:
Node 1: 3 A entering, 4 Ω to ground (i_x downward)
Between Node 1 & Node 2: 2 Ω resistor
Node 2: 6 Ω to ground, dependent current source (1 i_x) entering

Step 1 (কন্ট্রোলিং ভেরিয়েবল i_x কে নোড ভোল্টেজে প্রকাশ):
i_x = [[V_1|4]]

Step 2 (Node 1-এ KCL প্রয়োগ):
[[V_1|4]] + [[V_1 − V_2|2]] = 3
উভয় পক্ষকে 4 দিয়ে গুণ করে:
V_1 + 2(V_1 − V_2) = 12
3 V_1 − 2 V_2 = 12  ... (i)

Step 3 (Node 2-এ KCL প্রয়োগ):
[[V_2 − V_1|2]] + [[V_2|6]] = i_x = [[V_1|4]]
উভয় পক্ষকে LCM = 12 দিয়ে গুণ করে:
6(V_2 − V_1) + 2 V_2 = 3 V_1
8 V_2 − 6 V_1 = 3 V_1
8 V_2 = 9 V_1  ⇒  V_2 = [[9|8]] V_1  ... (ii)

Step 4 (সমীকরণ i ও ii সমাধান):
V_2 = [[9|8]] V_1 সমীকরণ (i)-এ বসিয়ে পাই:
3 V_1 − 2([[9|8]] V_1) = 12
3 V_1 − [[9|4]] V_1 = 12
[[12 − 9|4]] V_1 = 12  ⇒  [[3|4]] V_1 = 12
∴ V_1 = 12 × [[4|3]] = ==16 V==
∴ V_2 = [[9|8]] × 16 = ==18 V==
∴ i_x = [[16|4]] = ==4 A==

Verification (KCL at Node 2):
Leaving = [[18 − 16|2]] + [[18|6]] = 1 + 3 = 4 A = i_x (Entering) ✓

Answer: V_1 = ==16 V==  |  V_2 = ==18 V==  |  i_x = ==4 A==`,
        shortcut: 'Dependent Source থাকলে প্রথম লাইনেই কন্ট্রোলিং ভেরিয়েবলকে নোড ভোল্টেজে প্রকাশ করে ফেলুন, নাহলে সমীকরণে অতিরিক্ত অজানা থেকে যাবে!'
      }
    ],
    setterTraps: [
      'Trap 1 — R_Δ = 3 R_Y বনাম C_Y = 3 C_Δ গুলিয়ে ফেলা: রোধ ও ইনডাক্টরের ক্ষেত্রে ডেল্টা বড় (R_Δ = 3 R_Y), কিন্তু ক্যাপাসিটরের ক্ষেত্রে স্টার বড় (C_Y = 3 C_Δ)! BUET MCQ-তে ক্যাপাসিটর দিয়ে এই ফাঁদ বারবার পাতা হয়।',
      'Trap 2 — Non-Planar সার্কিটে Mesh Analysis চেষ্টা করা: Mesh Analysis কেবল Planar নেটওয়ার্কে বৈধ; Non-Planar (তার একে অপরকে ক্রস করলে এবং সরানো না গেলে) সার্কিটে অবশ্যই Nodal বা Loop Analysis ব্যবহার করতে হবে।',
      'Trap 3 — Supermesh-এ দুই মেশের কারেন্ট গুলিয়ে ফেলা: Supermesh-এ বাইরের লুপে KVL লেখার সময় প্রথম মেশের রোধে I₁ এবং দ্বিতীয় মেশের রোধে I₂ গুণ করতে হবে — ভুলেও পুরো সুপারমেশে একই কারেন্ট বসাবেন না!',
      'Trap 4 — Supernode-এ Floating Voltage Source-এর চিহ্ন উল্টো লেখা: ভোল্টেজ উৎসের (+) প্রান্ত যদি Node 2-এ এবং (−) প্রান্ত Node 1-এ থাকে, তবে V₂ − V₁ = V_s (কখনোই V₁ − V₂ নয়!)।',
      'Trap 5 — Dependent Source থাকলে Inspection Matrix প্রতিসম ভাবা: কেবল Independent Source থাকলে [R] ও [G] ম্যাট্রিক্স প্রতিসম (R₁₂ = R₂₁) হয়; Dependent Source ঢুকলেই প্রতিসাম্য নষ্ট হয়, তাই অবশ্যই মৌলিক KCL/KVL সমীকরণ লিখে সমাধান করতে হবে।',
      'Trap 6 — গ্রাউন্ডের সাথে যুক্ত ভোল্টেজ সোর্সকে Supernode বানানো: ভোল্টেজ উৎসের এক প্রান্ত গ্রাউন্ডে (0 V) থাকলে সেটি Supernode নয় — সরাসরি V_k = ±V_s বসিয়ে অজানা কমিয়ে ফেলুন!'
    ],
    uncommonFramework: 'BCS Technical EEE 200 Written-এ বড় সার্কিটে Nodal বা Mesh শুরু করার আগে ৫ সেকেন্ড সময় নিয়ে অজানা গুনুন: (১) Reference Node (0 V) স্পষ্টভাবে চিহ্নিত করুন — যেখানে সবচেয়ে বেশি শাখা বা ভোল্টেজ উৎসের (−) প্রান্ত আছে; (২) যদি অজানা নোড < মেশ সংখ্যা হয় তবে Nodal, নাহলে Mesh বেছে নিন; (৩) প্রতিটি KCL/KVL সমীকরণের নিচে নম্বর (i), (ii) দিন এবং ভগ্নাংশ দেখলেই LCM দিয়ে গুণ করে পূর্ণসংখ্যায় আনুন; (৪) শেষ সমাধানে সময় কম থাকলেও মানগুলো মূল KCL বা KVL-এ বসিয়ে একবার চেক করে নিন — সমীকরণ ঠিক থাকলে ৯০% মার্ক নিশ্চিত!',
    mcqs: [
      { q: 'Three equal resistors of 12 Ω each are connected in Delta (Δ). What is the value of each resistor in the equivalent Star (Y) connection?', options: ['36 Ω', '4 Ω', '6 Ω', '3 Ω'], ans: 1, examTag: 'PGCB / BPDB AE', tag: 'PGCB / BPDB AE', exp: 'Formula (Symmetric Δ → Y):\nR_Y = [[R_Δ|3]]\n\nStep 1:\nR_Y = [[12|3]] = ==4 Ω==' },
      { q: 'Three equal capacitors of 6 μF each are connected in Delta (Δ). What is the capacitance of each branch in the equivalent Star (Y) connection?', options: ['2 μF', '6 μF', '18 μF', '12 μF'], ans: 2, examTag: 'BUET / DESCO Trap', tag: 'BUET / DESCO Trap', exp: 'Trap Rule (Capacitors are OPPOSITE of Resistors):\nC_Y = 3 C_Δ (যেহেতু X_C = [[1|ωC]])\n\nStep 1:\nC_Y = 3 × 6 μF = ==18 μF==' },
      { q: 'In the Fig. 2.2 circuit (24 V, 4 Ω, center 6 Ω, 3 Ω, 12 V), what is the exact node voltage V_A?', options: ['12 V', '13.33 V (40/3 V)', '15 V', '10.67 V'], ans: 1, examTag: 'BCS Tech / Sadiku', tag: 'BCS Tech / Sadiku', exp: 'Nodal KCL at V_A:\n[[V_A − 24|4]] + [[V_A|6]] + [[V_A − 12|3]] = 0\nMultiply by 12:\n3(V_A − 24) + 2 V_A + 4(V_A − 12) = 0\n9 V_A = 120 ⇒ V_A = [[40|3]] V = ==13.33 V==' },
      { q: 'In the same Fig. 2.2 circuit, what is the current flowing downward through the central 6 Ω resistor?', options: ['2.667 A', '2.222 A (20/9 A)', '0.444 A', '1.5 A'], ans: 1, examTag: 'DPDC / BREB AE', tag: 'DPDC / BREB AE', exp: 'Given Data:\nV_A = [[40|3]] V, R_center = 6 Ω\n\nStep 1:\nI_6 = [[V_A|6]] = [[40|18]] = [[20|9]] A = ==2.222 A==' },
      { q: 'Mesh analysis is strictly applicable ONLY to which type of electrical networks?', options: ['Linear and Non-Planar networks', 'Planar networks', 'Non-linear networks only', 'AC networks only'], ans: 1, examTag: 'BCS Tech EEE Written', tag: 'BCS Tech EEE Written', exp: 'Concept:\nMesh বলতে এমন লুপ বোঝায় যার ভেতরে অন্য লুপ নেই — এটি কেবল ==Planar networks==-এ সংজ্ঞায়িত। Non-planar নেটওয়ার্কে Nodal বা সাধারণ Loop Analysis লাগে।' },
      { q: 'A Supermesh is formed when:', options: ['A voltage source is shared between two meshes', 'A current source is shared between two meshes', 'Two resistors are in parallel', 'A current source is in an outer branch'], ans: 1, examTag: 'BUET / PGCB AE', tag: 'BUET / PGCB AE', exp: 'Rule:\nদুটি মেশের সাধারণ (Shared) শাখায় একটি ==current source== থাকলে Supermesh গঠিত হয়।' },
      { q: 'A Supernode is formed in Nodal Analysis when a voltage source is connected:', options: ['Between a non-reference node and ground', 'Between two non-reference nodes', 'In series with a current source', 'In parallel with ground'], ans: 1, examTag: 'BPDB / NESCO AE', tag: 'BPDB / NESCO AE', exp: 'Rule:\nদুটি ==non-reference nodes==-এর মাঝে ফ্লোটিং ভোল্টেজ উৎস যুক্ত থাকলে Supernode গঠিত হয়।' },
      { q: 'Twelve equal resistors of 6 Ω each form the edges of a cube. What is the equivalent resistance between two diagonally opposite corners (Body Diagonal)?', options: ['5 Ω', '4.5 Ω', '3.5 Ω', '6 Ω'], ans: 0, examTag: 'BUET / Petrobangla AE', tag: 'BUET / Petrobangla AE', exp: 'Formula (Cube Body Diagonal):\nR_body = [[5|6]] R\n\nStep 1:\nR_body = [[5|6]] × 6 = ==5 Ω==' },
      { q: 'For the same cube of twelve 12 Ω resistors, what is the equivalent resistance across one edge (Adjacent Corners)?', options: ['10 Ω', '9 Ω', '7 Ω', '6 Ω'], ans: 2, examTag: 'BUET / PGCB AE', tag: 'BUET / PGCB AE', exp: 'Formula (Cube Adjacent Edge):\nR_edge = [[7|12]] R\n\nStep 1:\nR_edge = [[7|12]] × 12 = ==7 Ω==' },
      { q: 'A Delta network has resistances R_a = 30 Ω, R_b = 20 Ω, R_c = 10 Ω. What is the Star arm R_1 connected to the junction of R_b and R_c?', options: ['3.33 Ω (10/3 Ω)', '5 Ω', '10 Ω', '6 Ω'], ans: 0, examTag: 'B.L. Theraja / BCS', tag: 'B.L. Theraja / BCS', exp: 'Formula (Δ → Y):\nR_1 = [[R_b R_c|R_a + R_b + R_c]]\n\nStep 1:\nR_1 = [[20 × 10|30 + 20 + 10]] = [[200|60]] = [[10|3]] Ω = ==3.33 Ω==' },
      { q: 'A Star network has arms R_1 = 2 Ω, R_2 = 4 Ω, R_3 = 6 Ω. What is the equivalent Delta arm R_a opposite to R_1?', options: ['22 Ω', '11 Ω', '44 Ω', '12 Ω'], ans: 0, examTag: 'DESCO / DPDC AE', tag: 'DESCO / DPDC AE', exp: 'Formula (Y → Δ):\nR_a = [[R_1 R_2 + R_2 R_3 + R_3 R_1|R_1]]\n\nStep 1:\nNumerator = (2×4) + (4×6) + (6×2) = 8 + 24 + 12 = 44\nR_a = [[44|2]] = ==22 Ω==' },
      { q: 'A circuit has 5 nodes (including ground) and 2 floating voltage sources (not sharing nodes). How many independent KCL equations (besides voltage constraints) are needed in Nodal Analysis?', options: ['4', '3', '2', '5'], ans: 2, examTag: 'Sadiku / BUET', tag: 'Sadiku / BUET', exp: 'Formula:\nNon-reference nodes = n − 1 = 5 − 1 = 4\nপ্রতিটি ভোল্টেজ উৎস ১টি করে KCL সমীকরণ কমায় (Constraint দেয়)।\n∴ KCL Equations = 4 − 2 = ==2==' },
      { q: 'In a resistive circuit with ONLY independent sources, the off-diagonal terms of the Mesh Resistance Matrix [R] (with all mesh currents clockwise) are always:', options: ['Positive', 'Negative or zero', 'Equal to diagonal terms', 'Imaginary'], ans: 1, examTag: 'BCS Tech / Sadiku', tag: 'BCS Tech / Sadiku', exp: 'Rule:\nসব মেশ কারেন্ট একই দিকে (Clockwise) ধরলে দুটি মেশের শেয়ার্ড রোধের ওপর কারেন্ট বিপরীত দিকে যায়, তাই অফ-ডায়াগোনাল উপাদান R_kj = −R_shared (==Negative or zero==)।' },
      { q: 'In a Supernode formed by a 10 V voltage source between Node 1 (+) and Node 2 (−), a 20 Ω resistor is connected in parallel with the 10 V source. How does this 20 Ω resistor affect V_1 and V_2?', options: ['Doubles V_1', 'Halves V_2', 'Has zero effect on V_1 and V_2', 'Causes a short circuit'], ans: 2, examTag: 'BUET / BREB Trap', tag: 'BUET / BREB Trap', exp: 'Rule:\nএকটি আদর্শ ফ্লোটিং ভোল্টেজ উৎসের সমান্তরালে থাকা যেকোনো রোধ সুপারনোডের ভেতরে থাকে এবং V_1 − V_2 = 10 V স্থির রাখে; তাই V_1 ও V_2-এর ওপর ==zero effect== ফেলে!' },
      { q: 'In a Supermesh, if a 5 Ω resistor is connected in SERIES with a shared 3 A current source between Mesh 1 and Mesh 2, the voltage drop across this 5 Ω resistor is:', options: ['0 V', '15 V', 'Depends on Mesh 1 voltage source', 'Undefined'], ans: 1, examTag: 'PGCB / Sadiku', tag: 'PGCB / Sadiku', exp: 'Concept:\n5 Ω রোধটি 3 A কারেন্ট উৎসের সাথে শ্রেণিতে থাকায় এর মধ্য দিয়ে ঠিক 3 A কারেন্টই প্রবাহিত হয়!\n\nStep 1:\nV = I × R = 3 × 5 = ==15 V==' },
      { q: 'Which analysis technique forms the mathematical foundation of modern Power System Load Flow (Y_bus) and SPICE circuit simulators?', options: ['Mesh Analysis', 'Nodal Analysis', 'Superposition Theorem', 'Reciprocity Theorem'], ans: 1, examTag: 'PGCB / BPDB AE', tag: 'PGCB / BPDB AE', exp: 'Concept:\nবৃহৎ পাওয়ার গ্রিড ও SPICE সফটওয়্যার ==Nodal Analysis== ([I] = [Y_bus][V]) ব্যবহার করে কারণ এটি Non-planar নেটওয়ার্কে কাজ করে এবং সরাসরি বাস ভোল্টেজ দেয়।' },
      { q: 'In a two-mesh circuit, Mesh 1 has 48 V, 6 Ω; Mesh 2 has 10 Ω, 4 Ω; and a shared upward 2 A current source sits between them. What is the Mesh 1 clockwise current I_1?', options: ['1 A', '2 A', '3 A', '4 A'], ans: 0, examTag: 'BUET / Sadiku', tag: 'BUET / Sadiku', exp: 'Step 1 (Constraint):\nI_2 − I_1 = 2 ⇒ I_2 = I_1 + 2\n\nStep 2 (Supermesh KVL):\n6 I_1 + 14 I_2 = 48 ⇒ 6 I_1 + 14(I_1 + 2) = 48\n20 I_1 = 20 ⇒ I_1 = ==1 A==' },
      { q: 'Three equal 9 H uncoupled inductors are connected in Star (Y). What is the inductance of each arm in the equivalent Delta (Δ) connection?', options: ['3 H', '9 H', '27 H', '18 H'], ans: 2, examTag: 'DESCO / WZPDCL AE', tag: 'DESCO / WZPDCL AE', exp: 'Formula:\nইনডাক্টরের ক্ষেত্রে X_L ∝ L, তাই রোধের মতোই L_Δ = 3 L_Y।\n\nStep 1:\nL_Δ = 3 × 9 H = ==27 H==' },
      { q: 'In a Nodal Analysis problem with a dependent source, the conductance matrix [G] becomes:', options: ['Always diagonal', 'Asymmetric (G_12 ≠ G_21)', 'Always singular', 'Zero'], ans: 1, examTag: 'BCS Tech EEE', tag: 'BCS Tech EEE', exp: 'Rule:\nDependent Source-এর কন্ট্রোলিং রাশি একদিকে নির্ভরতা তৈরি করে বলে [G] ম্যাট্রিক্সের প্রতিসাম্য নষ্ট হয় এবং এটি ==Asymmetric (G_12 ≠ G_21)== হয়ে যায়।' },
      { q: 'An unbalanced bridge has upper triangle (10 Ω, 20 Ω, 30 Ω) and lower arms (15 Ω, 10 Ω). Its equivalent resistance across top and bottom terminals is:', options: ['10 Ω', '13.33 Ω (40/3 Ω)', '15 Ω', '12.5 Ω'], ans: 1, examTag: 'BUET / B.L. Theraja', tag: 'BUET / B.L. Theraja', exp: 'Step 1 (Δ→Y of 10, 20, 30; Sum = 60):\nR_A = [[200|60]] = [[10|3]] Ω, R_B = [[300|60]] = 5 Ω, R_C = [[600|60]] = 10 Ω\n\nStep 2 (Series-Parallel):\nR_eq = [[10|3]] + [(5 + 15) ∥ (10 + 10)] = [[10|3]] + (20 ∥ 20) = [[10|3]] + 10 = [[40|3]] Ω = ==13.33 Ω==' }
    ],
    written: [
      {
        q: 'Derive the Delta-to-Star (Δ → Y) transformation equations for a general three-terminal resistive network, and prove that for a symmetric network R_Δ = 3 R_Y. Briefly explain why C_Y = 3 C_Δ for capacitors.',
        marks: '10 Marks • BCS Tech EEE / BUET Written',
        diagram: 'fig-star-delta',
        diagramCaption: 'Fig. 2.1: Delta (R_a, R_b, R_c) and Equivalent Star (R₁, R₂, R₃) Network',
        framework: 'টার্মিনাল ১-২, ২-৩, ৩-১ এর তুল্য রোধ সমতা → তিনটি সমীকরণ যোগ ও বিয়োগ → R₁, R₂, R₃ ডেরিভেশন → সুষম শর্তে R_Δ = 3 R_Y এবং ক্যাপাসিটরের বিপরীত সম্পর্কের ব্যাখ্যা।',
        modelAnswer: `Step 1 (তিন জোড়া টার্মিনালের তুল্য রোধ সমতা):
চিত্র ২.১-এ Star ও Delta নেটওয়ার্ক সম্পূর্ণ সমতুল্য হলে প্রতিটি টার্মিনাল জোড়ার রোধ সমান হবে:
R_12(Y) = R_12(Δ) ⇒ R_1 + R_2 = R_c ∥ (R_a + R_b) = [[R_c (R_a + R_b)|S]]  ... (i)
R_23(Y) = R_23(Δ) ⇒ R_2 + R_3 = [[R_a (R_b + R_c)|S]]  ... (ii)
R_31(Y) = R_31(Δ) ⇒ R_3 + R_1 = [[R_b (R_c + R_a)|S]]  ... (iii)
যেখানে S = R_a + R_b + R_c।

Step 2 (সমীকরণ i, ii ও iii যোগ করে 2 দিয়ে ভাগ):
2(R_1 + R_2 + R_3) = [[2(R_a R_b + R_b R_c + R_c R_a)|S]]
⇒ R_1 + R_2 + R_3 = [[R_a R_b + R_b R_c + R_c R_a|S]]  ... (iv)

Step 3 (সমীকরণ iv থেকে যথাক্রমে ii, iii, i বিয়োগ করে):
R_1 = (iv) − (ii) = ==[[R_b R_c|R_a + R_b + R_c]]==
R_2 = (iv) − (iii) = ==[[R_c R_a|R_a + R_b + R_c]]==
R_3 = (iv) − (i) = ==[[R_a R_b|R_a + R_b + R_c]]== (Proved!)

Step 4 (সুষম নেটওয়ার্ক ও ক্যাপাসিটর সম্পর্ক):
যদি R_a = R_b = R_c = R_Δ হয়, তবে:
R_Y = [[R_Δ × R_Δ|3 R_Δ]] = [[R_Δ|3]]  ⇒  ==R_Δ = 3 R_Y==
ক্যাপাসিটরের ক্ষেত্রে রিয়্যাক্ট্যান্স X_C = [[1|ωC]], অর্থাৎ ইম্পিড্যান্স C-এর ব্যস্তানুপাতিক। তাই X_Δ = 3 X_Y ⇒ [[1|ω C_Δ]] = [[3|ω C_Y]] ⇒ ==C_Y = 3 C_Δ==!`
      },
      {
        q: 'Use Nodal Analysis with Supernode to find V_1, V_2 and V_3 in a circuit where: a 12 V independent source is connected between Node 1 (+) and ground; a floating 8 V source (+ at Node 2, − at Node 3) connects Node 2 and Node 3; a 4 Ω resistor connects Node 1 to Node 2; a 2 Ω resistor connects Node 2 to ground; and a 4 Ω resistor connects Node 3 to ground.',
        marks: '10 Marks • BUET / PGCB AE Written',
        framework: 'V₁ সরাসরি 12 V চিহ্নিতকরণ → Node 2 ও 3 নিয়ে Supernode গঠন → Constraint সমীকরণ (V₂ − V₃ = 8) → Supernode KCL → V₂, V₃ নির্ণয় ও KCL যাচাই।',
        modelAnswer: `Given Data:
V_1 = 12 V (directly tied to ground!)
Floating 8 V source between Node 2 (+) and Node 3 (−)
Resistors: R_12 = 4 Ω, R_2g = 2 Ω, R_3g = 4 Ω

Step 1 (Supernode Constraint সমীকরণ):
V_2 − V_3 = 8  ⇒  V_3 = V_2 − 8  ... (i)

Step 2 (Node 2 ও Node 3-এর Supernode-এ KCL প্রয়োগ):
[[V_2 − V_1|4]] + [[V_2|2]] + [[V_3|4]] = 0
V_1 = 12 V বসিয়ে এবং উভয় পক্ষকে 4 দিয়ে গুণ করে:
(V_2 − 12) + 2 V_2 + V_3 = 0
3 V_2 + V_3 = 12  ... (ii)

Step 3 (সমীকরণ i ও ii সমাধান):
V_3 = V_2 − 8 সমীকরণ (ii)-এ বসিয়ে পাই:
3 V_2 + (V_2 − 8) = 12
4 V_2 = 20
∴ V_2 = ==5 V==
∴ V_3 = 5 − 8 = ==−3 V==

Verification (Supernode KCL):
I_2→1 = [[5 − 12|4]] = −1.75 A
I_2→g = [[5|2]] = +2.50 A
I_3→g = [[−3|4]] = −0.75 A
Sum = −1.75 + 2.50 − 0.75 = 0 A ✓

Answer: V_1 = ==12 V==  |  V_2 = ==5 V==  |  V_3 = ==−3 V==`
      },
      {
        q: 'Solve a 3-mesh planar circuit using Mesh Analysis: Mesh 1 has a 20 V source (+ top) and 2 Ω top resistor; Mesh 2 has a 4 Ω top resistor; Mesh 3 has a 6 Ω right resistor; vertical shared branch between Mesh 1 & 2 is 4 Ω; vertical shared branch between Mesh 2 & 3 has a 3 A upward current source (forming a Supermesh of Mesh 2 & 3). Find I_1, I_2 and I_3.',
        marks: '10 Marks • BCS Tech EEE / BPDB Written',
        framework: 'Mesh 1-এ সাধারণ KVL → Mesh 2 ও 3-এর মাঝে শেয়ার্ড 3 A উৎসের জন্য Supermesh গঠন → KCL Constraint (I₃ − I₂ = 3) + Outer Supermesh KVL → ৩ সমীকরণের নির্ভুল সমাধান।',
        modelAnswer: `Given Data:
Mesh 1: 20 V (+ top), 2 Ω top, 4 Ω shared with Mesh 2
Mesh 2: 4 Ω shared with Mesh 1, 4 Ω top
Mesh 3: 6 Ω right vertical
Shared vertical branch (Mesh 2–3): 3 A upward current source

Step 1 (Mesh 1-এ KVL):
−20 + 2 I_1 + 4(I_1 − I_2) = 0
6 I_1 − 4 I_2 = 20  ⇒  3 I_1 − 2 I_2 = 10  ... (i)

Step 2 (Supermesh Constraint — Mesh 2 ও 3):
I_3 − I_2 = 3  ⇒  I_3 = I_2 + 3  ... (ii)

Step 3 (Supermesh 2–3-এ Outer KVL):
4(I_2 − I_1) + 4 I_2 + 6 I_3 = 0
−4 I_1 + 8 I_2 + 6 I_3 = 0  ⇒  −2 I_1 + 4 I_2 + 3 I_3 = 0  ... (iii)

Step 4 (I_3 = I_2 + 3 সমীকরণ iii-এ বসিয়ে সমাধান):
−2 I_1 + 4 I_2 + 3(I_2 + 3) = 0
−2 I_1 + 7 I_2 = −9  ... (iv)

Step 5 (সমীকরণ i ও iv সমাধান — 2×(i) + 3×(iv)):
6 I_1 − 4 I_2 = 20
−6 I_1 + 21 I_2 = −27
যোগ করে: 17 I_2 = −7  ⇒  I_2 = ==−[[7|17]] A (−0.412 A)==
I_3 = I_2 + 3 = −[[7|17]] + [[51|17]] = ==[[44|17]] A (2.588 A)==
সমীকরণ (i) থেকে: 3 I_1 = 10 + 2(−[[7|17]]) = [[170 − 14|17]] = [[156|17]]
∴ I_1 = ==[[52|17]] A (3.059 A)==

Verification (Eq iii): −2(52/17) + 4(−7/17) + 3(44/17) = (−104 − 28 + 132)/17 = 0 ✓

Answer: I_1 = ==[[52|17]] A (3.06 A)==  |  I_2 = ==−[[7|17]] A (−0.41 A)==  |  I_3 = ==[[44|17]] A (2.59 A)==`
      },
      {
        q: 'Compare Nodal Analysis and Mesh Analysis across 5 engineering criteria. Then explain with an example why a circuit with a dependent source loses symmetry in its [G] or [R] matrix.',
        marks: '8 Marks • BCS Tech EEE Short Analytical',
        diagram: 'fig-mesh-nodal',
        diagramCaption: 'Fig. 2.2: Illustrative Circuit for Comparing Nodal (1 Eq) vs. Mesh (2 Eqs)',
        framework: '৫টি মানদণ্ডে Nodal বনাম Mesh তুলনা (Law, Unknowns, Planarity, Sources, Software) → Dependent Source-এর কারণে অফ-ডায়াগোনাল অপ্রতিসাম্য (G₁₂ ≠ G₂₁) প্রমাণ।',
        modelAnswer: `Part (a) — Nodal Analysis vs. Mesh Analysis (5 Engineering Criteria):
1. Fundamental Law: Nodal ভিত্তি করে KCL (Σi = 0)-এর ওপর; Mesh ভিত্তি করে KVL (Σv = 0)-এর ওপর।
2. Variables & Equation Count: Nodal বের করে (n − 1) টি নোড ভোল্টেজ; Mesh বের করে (b − n + 1) টি মেশ কারেন্ট। উদাহরণস্বরূপ Fig. 2.2-এ Nodal লাগে মাত্র ১টি সমীকরণ (V_A), যেখানে Mesh লাগে ২টি সমীকরণ (I_1, I_2)।
3. Planarity Constraint: Nodal যেকোনো Planar ও Non-Planar সার্কিটে কাজ করে; Mesh কেবল Planar সার্কিটে সীমাবদ্ধ।
4. Source Handling: Nodal-এ কারেন্ট উৎস সহজ ও ফ্লোটিং ভোল্টেজ উৎস Supernode তৈরি করে; Mesh-এ ভোল্টেজ উৎস সহজ ও শেয়ার্ড কারেন্ট উৎস Supermesh তৈরি করে।
5. Practical Application: SPICE সিমুলেটর ও Power Grid Load Flow (Y_bus)-এ Nodal Analysis ব্যবহৃত হয়।

Part (b) — Why Dependent Sources Break Matrix Symmetry:
ধরা যাক একটি ২-নোড সার্কিটে সাধারণ রোধ নেটওয়ার্কে G_12 = G_21 = −[[1|R_12]] (প্রতিসম)।
কিন্তু এখন যদি Node 2-এ একটি VCCS কারেন্ট উৎস g_m V_1 প্রবেশ করে, তবে:
• Node 1 KCL: G_11 V_1 − G_12 V_2 = I_1  (এখানে V_2-এর সহগ = −G_12)
• Node 2 KCL: (−G_21 − g_m) V_1 + G_22 V_2 = I_2  (এখানে V_1-এর সহগ = −G_21 − g_m)
যেহেতু −G_12 ≠ (−G_21 − g_m), তাই কন্ডাক্ট্যান্স ম্যাট্রিক্স [G] আর প্রতিসম থাকে না! এটি নির্দেশ করে যে Dependent Source যুক্ত নেটওয়ার্ক সাধারণত Non-Reciprocal (অ-পারস্পরিক) হয়।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: Network Theorems — Superposition, Thevenin, Norton, MPT, Millman & Reciprocity
  // =========================================================================
  {
    id: 'eee-cir-ch3-network-theorems',
    title: 'Chapter 3: Network Theorems — Superposition, Thevenin, Norton, Maximum Power Transfer, Millman & Reciprocity',
    textbook: 'B.L. Theraja (Vol. I, Ch. 2) • Alexander & Sadiku (Ch. 4) • Boylestad • BCS Technical EEE 200 Written & BUET / Power Sector AE',
    basicsBn: 'নেটওয়ার্ক থিওরেমসমূহ (Network Theorems) হলো BCS Technical EEE 200 Written এবং BUET / PGCB / BPDB / DESCO / DPDC / BREB / Petrobangla Assistant Engineer পরীক্ষার সবচেয়ে উচ্চ-নম্বরবহুল অধ্যায় — প্রতি বছর লিখিত ও এমসিকিউ মিলিয়ে ১৫–২৫ নম্বরের প্রশ্ন সরাসরি এই অধ্যায় থেকে আসে! বিশেষত Thevenin’s Theorem (Dependent Source সহ Test Source V_test / I_test ও V_oc / I_sc পদ্ধতি), Norton’s Theorem, Maximum Power Transfer-এর ক্যালকুলাস প্রমাণ (R_L = R_th ও η = 50% — কেন পাওয়ার গ্রিড ৫০% দক্ষতায় চলে না!), Superposition-এ পাওয়ার যোগ না করার ফাঁদ, Millman’s Theorem এবং Reciprocity ও Tellegen’s Theorem নিখুঁতভাবে আয়ত্ত করলে ডিসি ও এসি উভয় সার্কিটেই পূর্ণ নম্বর নিশ্চিত হয়।',
    sections: [
      {
        heading: 'Linearity & Superposition Theorem — Algorithm & The Power Trap',
        body: 'যেকোনো Linear (Homogeneity + Additivity বৈশিষ্ট্যসম্পন্ন) এবং Bilateral নেটওয়ার্কে একাধিক স্বাধীন উৎস থাকলে প্রতিটি উৎসের একক প্রভাব আলাদাভাবে বের করে বীজগাণিতিক যোগ করার পদ্ধতিই Superposition Theorem।',
        bullets: [
          'Linearity Property: কোনো সার্কিট লিনিয়ার হবে যদি তা (১) **Homogeneity (Scaling)**: ইনপুট k গুণ করলে আউটপুটও k গুণ হয়, এবং (২) **Additivity**: মোট ইনপুটের আউটপুট = প্রতিটি ইনপুটের আউটপুটের যোগফল — উভয় শর্ত মেনে চলে।',
          'Superposition Algorithm: একবারে কেবল **১টি Independent Source** চালু (Active) রেখে বাকি সকল Independent Voltage Source-কে **Short Circuit (0 V)** এবং Independent Current Source-কে **Open Circuit (0 A)** করুন। প্রতিটি উৎসের কারণে প্রাপ্ত শাখা কারেন্ট বা ভোল্টেজকে দিক (Sign) সহ যোগ করুন।',
          'Dependent Sources-এর নিয়ম (BUET ফেভারিট ট্র্যাপ!): Superposition প্রয়োগের সময় **Dependent Sources কখনোই বন্ধ (Deactivate) করা যাবে না!** এগুলো প্রতিটি ধাপেই সার্কিটে সক্রিয় থাকবে।',
          'কেন Power (ক্ষমতা) সরাসরি Superposition দিয়ে বের করা যায় না? কারণ রোধে ক্ষমতা P = I^2 R = [[V^2|R]], যা কারেন্ট বা ভোল্টেজের **অরৈখিক (Quadratic / Non-linear)** ফাংশন! দুটি উৎসের কারেন্ট I_1 ও I_2 হলে মোট ক্ষমতা P = (I_1 + I_2)^2 R = P_1 + P_2 + 2 I_1 I_2 R ≠ P_1 + P_2 (মাঝের ক্রস-টার্ম 2 I_1 I_2 R বাদ পড়ে যায়!)।',
          'সঠিক উপায়: প্রথমে Superposition দিয়ে মোট কারেন্ট I = I_1 + I_2 অথবা মোট ভোল্টেজ V = V_1 + V_2 বের করুন, তারপর শেষে P = I^2 R সূত্র বসান!'
        ]
      },
      {
        heading: 'Thevenin’s Theorem — Independent Sources vs. Dependent Sources (Test Source Method)',
        body: 'যেকোনো জটিল লিনিয়ার দুই-টার্মিনাল (a–b) নেটওয়ার্ককে মাত্র একটি আদর্শ ভোল্টেজ উৎস V_th এবং এর সাথে শ্রেণিতে একটি তুল্য রোধ R_th দ্বারা প্রতিস্থাপন করা যায় — এটিই সার্কিট থিওরির সবচেয়ে শক্তিশালী উপপাদ্য (Thevenin’s Theorem)।',
        diagram: 'fig-thevenin-norton',
        diagramCaption: 'Fig. 3.1: Thevenin Equivalent (V_th, R_th) ⟺ Norton Equivalent (I_N, R_N) with Variable Load R_L',
        bullets: [
          'Thevenin Voltage (V_th): লোড R_L খুলে ফেলে টার্মিনাল a–b-কে Open Circuit করুন। ওই খোলা দুই প্রান্তের বিভব পার্থক্যই V_th = ==V_oc== (পোলারিটি a ধনাত্মক, b ঋণাত্মক ধরে)।',
          'Case 1 — কেবল Independent Sources থাকলে R_th নির্ণয়: সকল Independent Voltage Source শর্ট (Short) এবং Current Source ওপেন (Open) করে টার্মিনাল a–b থেকে ভেতরের দিকে তাকিয়ে তুল্য রোধ R_th = R_eq বের করুন।',
          'Case 2 — Independent + Dependent Sources উভয়ই থাকলে R_th নির্ণয়: এক্ষেত্রে দুটি নিশ্চিত পদ্ধতি আছে — (ক) **V_oc / I_sc পদ্ধতি**: খোলা ভোল্টেজ V_oc এবং a–b শর্ট করে শর্ট-সার্কিট কারেন্ট I_sc বের করে R_th = ==[[V_oc|I_sc]]==; (খ) **Test Source পদ্ধতি**: সব Independent Source বন্ধ রেখে (Dependent চালু রেখে!) টার্মিনাল a–b-এ একটি কাল্পনিক টেস্ট ভোল্টেজ V_test (যেমন 1 V বা 10 V) বসিয়ে প্রবেশকারী I_test বের করুন ⇒ R_th = ==[[V_test|I_test]]==!',
          'Case 3 — কেবল Dependent Sources থাকলে (কোনো Independent Source নেই!): তখন V_th = ==0 V== এবং I_sc = ==0 A== হয়! তাই V_oc / I_sc (= 0/0) কাজ করে না — বাধ্যতামূলকভাবে **Test Source Method (V_test / I_test)** ব্যবহার করতে হয়।',
          'নেগেটিভ R_th-এর অর্থ: Dependent Source থাকলে কখনো কখনো R_th ঋণাত্মক আসতে পারে — এর অর্থ হলো নেটওয়ার্কটি নিজেই সক্রিয়ভাবে শক্তি সরবরাহ (Active Power Generation) করছে, অঙ্ক ভুল হয়েছে তা নয়!'
        ]
      },
      {
        heading: 'Norton’s Theorem & Thevenin–Norton Duality',
        body: 'Thevenin’s Theorem-এর দ্বৈত (Dual) রূপ হলো Norton’s Theorem — যেখানে যেকোনো লিনিয়ার দুই-টার্মিনাল নেটওয়ার্ককে একটি কারেন্ট উৎস I_N এবং এর সাথে সমান্তরালে একটি রোধ R_N দ্বারা প্রকাশ করা হয়।',
        bullets: [
          'Norton Current (I_N): লোড R_L খুলে টার্মিনাল a ও b-কে সরাসরি একটি শূন্য রোধের তার দিয়ে **Short Circuit** করুন। a থেকে b-এর দিকে শর্ট তার দিয়ে যে কারেন্ট প্রবাহিত হয়, সেটিই I_N = ==I_sc==।',
          'Norton Resistance (R_N): Norton রোধ হুবহু Thevenin রোধের সমান (**R_N = R_th**), এবং একই পদ্ধতিতে (Source Deactivation বা Test Source Method) নির্ণয় করা হয়।',
          'Thevenin ⟺ Norton রূপান্তর: যেকোনো একটি বের করতে পারলে অন্যটি মুহূর্তেই Source Transformation-এ পাওয়া যায় — **V_th = I_N R_N** এবং **I_N = [[V_th|R_th]]** এবং **R_N = R_th**।',
          'লোড কারেন্ট ও ভোল্টেজ: Norton মডেল থেকে CDR দিয়ে সরাসরি I_L = I_N × [[R_N|R_N + R_L]]; আর Thevenin মডেল থেকে I_L = [[V_th|R_th + R_L]] এবং V_L = V_th × [[R_L|R_th + R_L]]।',
          'পরীক্ষার হলে কখন Norton আগে করবেন? যখন সার্কিটে একাধিক সমান্তরাল কারেন্ট উৎস থাকে বা a–b শর্ট করলে কোনো শাখা সহজেই বাদ পড়ে যায়, তখন আগে I_N বের করে V_th = I_N R_N নেওয়া দ্রুততর!'
        ]
      },
      {
        heading: 'Maximum Power Transfer Theorem (DC) — Proof, Efficiency = 50% & Power Grid Paradox',
        body: 'একটি স্থির নেটওয়ার্ক (যার Thevenin মডেল V_th ও R_th) থেকে পরিবর্তনশীল লোড রোধ R_L-এ কখন সর্বোচ্চ ক্ষমতা স্থানান্তরিত হবে এবং তখন দক্ষতা কত হবে — এটি BCS Technical EEE ও BUET পরীক্ষায় সর্বাধিক পুনরাবৃত্ত ডেরিভেশন ও কনসেপচুয়াল প্রশ্ন!',
        bullets: [
          'DC Maximum Power Transfer শর্ত: একটি স্থির উৎস (V_th, R_th) থেকে পরিবর্তনশীল লোড R_L-এ সর্বোচ্চ ক্ষমতা স্থানান্তরিত হয় যখন লোড রোধ ঠিক Thevenin রোধের সমান হয়: **R_L = ==R_th==**।',
          'ক্যালকুলাস প্রমাণ: P_L = I_L^2 R_L = [[V_th^2 R_L|(R_th + R_L)^2]]। সর্বোচ্চ মানের জন্য [[dP_L|dR_L]] = 0 বসিয়ে Quotient Rule প্রয়োগ করলে: (R_th + R_L)^2 − 2 R_L (R_th + R_L) = 0 ⇒ R_th − R_L = 0 ⇒ **R_L = R_th**।',
          'সর্বোচ্চ ক্ষমতার সূত্র: R_L = R_th বসালে P_max = [[V_th^2 R_th|(2 R_th)^2]] = ==[[V_th^2|4 R_th]]== = ==[[I_N^2 R_N|4]]==।',
          'Efficiency at Maximum Power Transfer (50% প্রমাণ): যখন R_L = R_th, তখন উৎস থেকে সরবরাহকৃত মোট ক্ষমতা P_total = I_L^2 (R_th + R_L) = 2 I_L^2 R_th, যার অর্ধেক নষ্ট হয় R_th-এ এবং অর্ধেক যায় R_L-এ! তাই দক্ষতা η = [[P_L|P_total]] = [[R_L|R_th + R_L]] = [[R_th|2 R_th]] = ==50%==! (সতর্কতা: এটি Thevenin সমতুল্য সার্কিটের দক্ষতা; মূল নেটওয়ার্কে শান্ট শাখা থাকলে মূল উৎসের দক্ষতা ৫০%-এর চেয়েও কম হতে পারে!)।',
          'Power System বনাম Communication System (ভাইভা ও লিখিত প্রশ্ন!): রেডিও, অ্যান্টেনা ও অডিও অ্যামপ্লিফায়ারে সিগন্যাল খুব ক্ষীণ বলে **Maximum Power Transfer (R_L = R_th, η = 50%)** জরুরি। কিন্তু **Power Grid / Generator / Transformer**-এ ৫০% শক্তি নষ্ট হলে তার গলে যেত ও বিদ্যুৎ খরচ দ্বিগুণ হতো! তাই পাওয়ার সিস্টেমে **R_th ≪ R_L** রাখা হয় যাতে দক্ষতা **η > 90%–98%** হয় এবং ভোল্টেজ রেগুলেশন ভালো থাকে!'
        ]
      },
      {
        heading: 'Millman’s Theorem — Parallel Practical Voltage & Current Sources',
        body: 'যখন অনেকগুলো বাস্তব ভোল্টেজ উৎস (E_1, r_1), (E_2, r_2), ..., (E_n, r_n) পরস্পরের সাথে সমান্তরালে যুক্ত হয়ে একটি সাধারণ লোড R_L-কে ফিড করে (যেমন সমান্তরাল ব্যাটারি ব্যাংক বা সাবস্টেশন ফিডার), তখন Nodal বা Mesh না করেই এক লাইনে তুল্য উৎস বের করার সূত্রই Millman’s Theorem।',
        bullets: [
          'Millman’s Equivalent Voltage: প্রতিটি শাখার কন্ডাক্ট্যান্স G_k = [[1|r_k]] হলে, সমতুল্য ওপেন-সার্কিট ভোল্টেজ (Thevenin Voltage): E_eq = ==[[E_1 G_1 + E_2 G_2 + ... + E_n G_n|G_1 + G_2 + ... + G_n]]== = [[Σ (E_k / r_k)|Σ (1 / r_k)]]।',
          'Millman’s Equivalent Resistance: সমতুল্য অভ্যন্তরীণ রোধ (সব r_k সমান্তরালে): R_eq = ==[[1|G_1 + G_2 + ... + G_n]]== = r_1 ∥ r_2 ∥ ... ∥ r_n।',
          'চিহ্ন সতর্কতা (Polarity Sign): যদি কোনো ব্যাটারির পোলারিটি বাকিগুলোর উল্টো (− উপরে, + নিচে) থাকে, তবে তার E_k মান সূত্রের লবে **ঋণাত্মক (−E_k G_k)** বসাতে হবে, কিন্তু হরের G_k সর্বদা ধনাত্মক (+G_k) থাকবে!',
          'Dual Millman’s Theorem (Series Current Sources): যদি nটি বাস্তব কারেন্ট উৎস (I_1, R_1), ..., (I_n, R_n) শ্রেণিতে যুক্ত থাকে, তবে I_eq = [[Σ (I_k R_k)|Σ R_k]] এবং R_eq = Σ R_k।',
          'মিলম্যানের সাথে নোডাল অ্যানালাইসিসের সম্পর্ক: Millman’s Theorem আসলে ১-নোড বিশিষ্ট Nodal Analysis এবং Source Transformation-এরই সরাসরি রেডিমেড সূত্র!'
        ]
      },
      {
        heading: 'Reciprocity Theorem, Substitution Theorem & Tellegen’s Theorem',
        body: 'BCS Technical EEE-এর শর্ট-কোয়েশ্চেন ও BUET MCQ-তে এই তিনটি থিওরেমের শর্তাবলি (Conditions) এবং কোন নেটওয়ার্কে এগুলো খাটে বা খাটে না তা থেকে নিয়মিত সূক্ষ্ম প্রশ্ন আসে।',
        bullets: [
          'Reciprocity Theorem (পারস্পরিকতা উপপাদ্য): কোনো **একক-উৎস (Single-Source), Linear, Bilateral, Passive** নেটওয়ার্কে একটি শাখায় ভোল্টেজ উৎস V বসিয়ে অপর একটি শাখায় কারেন্ট I পাওয়া গেলে, উৎস ও অ্যামিটারের অবস্থান অদল-বদল (Interchange) করলেও ওই প্রথম শাখায় ঠিক একই কারেন্ট I পাওয়া যাবে — অর্থাৎ ট্রান্সফার রেজিস্ট্যান্স [[V|I]] অপরিবর্তিত থাকে!',
          'Reciprocity-র সীমাবদ্ধতা (BUET ট্র্যাপ!): (১) Dependent Source (যেমন ট্রানজিস্টর বা Op-Amp) থাকলে Reciprocity **খাটে না**; (২) Non-linear উপাদান (ডায়োড) থাকলে খাটে না; (৩) অবস্থান বদলালে কেবল ট্রান্সফার কারেন্ট I সমান থাকে, অন্য শাখার কারেন্ট বা সোর্স কারেন্ট বদলে যেতে পারে!',
          'Substitution Theorem: যেকোনো শাখায় (যার ভোল্টেজ V_k ও কারেন্ট I_k জানা) সেই শাখাটিকে একটি স্বাধীন ভোল্টেজ উৎস V_k অথবা একটি স্বাধীন কারেন্ট উৎস I_k দিয়ে প্রতিস্থাপন করলেও বাকি সার্কিটের কোনো মান বদলায় না।',
          'Tellegen’s Theorem (সবচেয়ে সর্বজনীন উপপাদ্য!): যেকোনো Lumped নেটওয়ার্কে (তা Linear হোক বা Non-linear, Active হোক বা Passive, Time-invariant বা Time-varying — কেবল KCL ও KVL মানলেই হলো!) সকল শাখার তাৎক্ষণিক ক্ষমতার যোগফল শূন্য: **Σ v_k(t) i_k(t) = ==0==**।',
          'Tellegen’s Theorem কেবল নেটওয়ার্ক টপোলজি (KCL ও KVL)-এর ওপর নির্ভর করে, উপাদানের ধরন (R, L, C, Diode, Transistor)-এর ওপর নয় — এটিই BCS MCQ-এর সবচেয়ে কমন ট্র্যাপ!'
        ]
      }
    ],
    tables: [
      {
        title: 'Complete Comparison of All 7 Network Theorems (BCS & BUET Must-Memorize Table)',
        headers: ['Theorem', 'Linearity Needed?', 'Bilateral Needed?', 'Dependent Sources Allowed?', 'Directly Gives Power? / Key Formula'],
        rows: [
          ['Superposition', 'YES (Strict)', 'Yes (usual)', 'YES (Never turn off!)', 'NO! (P = I²R is non-linear); I = I₁ + I₂'],
          ['Thevenin', 'YES (Strict)', 'Not required', 'YES (Use Test Source)', 'After finding V_th, R_th; I_L = V_th/(R_th+R_L)'],
          ['Norton', 'YES (Strict)', 'Not required', 'YES (Use Test Source)', 'Dual of Thevenin; I_N = I_sc, R_N = R_th'],
          ['Maximum Power Transfer', 'YES (Linear src)', 'Not required', 'YES (if R_th > 0)', 'YES: R_L = R_th, P_max = V_th²/(4 R_th), η = 50%'],
          ['Millman', 'YES (Strict)', 'Yes', 'No (Indep. parallel)', 'E_eq = Σ(E_k G_k) / ΣG_k, R_eq = 1 / ΣG_k'],
          ['Reciprocity', 'YES (Strict)', 'YES (Strict!)', 'NO! (Usually fails)', 'Only Transfer Ratio V/I invariant (Single source)'],
          ['Tellegen', 'NO! (Any lumped)', 'NO!', 'YES (Any element)', 'Σ v_k i_k = 0 (Depends ONLY on KCL & KVL!)'],
          ['Substitution', 'NO! (Unique sol.)', 'NO!', 'YES', 'Replace branch (V, I) by ideal V or I source']
        ]
      },
      {
        title: 'Source Deactivation & R_th Determination Cases (Thevenin / Norton)',
        headers: ['Network Case', 'Independent V-Source', 'Independent I-Source', 'Dependent Sources & R_th Calculation Rule'],
        rows: [
          ['Case 1: Independent Sources Only', 'Replace by Short (0 Ω)', 'Replace by Open (∞ Ω)', 'None present → Direct Series-Parallel / Δ-Y for R_th'],
          ['Case 2A: Mixed (Indep. + Dep.)', 'Keep ACTIVE', 'Keep ACTIVE', 'Find open V_oc and short I_sc → R_th = V_oc / I_sc'],
          ['Case 2B: Mixed (Indep. + Dep.)', 'Replace by Short (0 Ω)', 'Replace by Open (∞ Ω)', 'Keep Dep. ACTIVE! Apply V_test at a–b → R_th = V_test / I_test'],
          ['Case 3: Dependent Sources Only', 'None present', 'None present', 'V_th = 0 ALWAYS! Must use V_test / I_test (or I_test = 1 A)'],
          ['When R_th Comes Out Negative', 'Normal deactivation', 'Normal deactivation', 'Valid! Means active circuit supplies power; MPT not bounded'],
          ['When Load R_L is Fixed, R_s Varies', 'Do NOT set R_s = R_L!', 'Common BUET Trap!', 'For variable R_s & fixed R_L, max power at R_s = 0 Ω!'],
          ['Open-Circuit Terminal a–b', 'I_ab = 0', 'V_ab = V_th = V_oc', 'Any series resistor at a–b carries 0 A (0 V drop)'],
          ['Short-Circuit Terminal a–b', 'V_ab = 0', 'I_ab = I_N = I_sc', 'Any resistor directly parallel to a–b is shorted out (0 A)']
        ]
      },
      {
        title: 'Maximum Power Transfer vs. Power System Efficiency (Load Ratio R_L / R_th)',
        headers: ['Load Ratio (R_L / R_th)', 'Load Current I_L', 'Load Power P_L / P_max', 'Thevenin Efficiency η = R_L/(R_th+R_L)'],
        rows: [
          ['R_L = 0 (Short Circuit)', 'V_th / R_th (Max I)', '0% (0 W)', '0% (All power wasted in R_th)'],
          ['R_L = 0.25 R_th', '0.80 (V_th / R_th)', '64% of P_max', '20%'],
          ['R_L = 0.50 R_th', '0.667 (V_th / R_th)', '88.9% of P_max', '33.3%'],
          ['R_L = 1.00 R_th (MPT Point!)', '0.50 (V_th / R_th)', '100% (P_max = V_th²/4R_th)', '50% (Used in RF / Audio / Comms)'],
          ['R_L = 2.00 R_th', '0.333 (V_th / R_th)', '88.9% of P_max', '66.7%'],
          ['R_L = 4.00 R_th', '0.20 (V_th / R_th)', '64% of P_max', '80%'],
          ['R_L = 9.00 R_th', '0.10 (V_th / R_th)', '36% of P_max', '90% (Power Grid operating zone!)'],
          ['R_L = 19.0 R_th', '0.05 (V_th / R_th)', '19% of P_max', '95% (High-efficiency distribution)'],
          ['R_L → ∞ (Open Circuit)', '0 A', '0% (0 W)', '100% (Limiting ideal efficiency, 0 power)']
        ]
      }
    ],
    formulas: [
      'Superposition Current/Voltage: I_total = I_1 + I_2 + ... + I_n  |  WARNING: P_total = (I_1 + I_2)^2 R ≠ P_1 + P_2',
      'Thevenin Equivalent Load Current & Voltage: I_L = [[V_th|R_th + R_L]]  |  V_L = V_th × [[R_L|R_th + R_L]]',
      'Thevenin–Norton Duality: I_N = I_sc = [[V_th|R_th]]  |  R_N = R_th  |  V_th = I_N R_N',
      'Thevenin Resistance (Dependent Source Cases): R_th = [[V_oc|I_sc]]  অথবা  R_th = [[V_test|I_test]] (Indep. sources OFF)',
      'Maximum Power Transfer (DC): Condition R_L = ==R_th==  ⇒  P_max = ==[[V_th^2|4 R_th]]== = ==[[I_N^2 R_N|4]]==',
      'Efficiency of Thevenin Source: η = [[P_L|P_total]] = [[R_L|R_th + R_L]] × 100%  ⇒  At R_L = R_th, η = ==50%==',
      'Millman’s Theorem (Parallel Sources): E_eq = [[Σ (E_k / r_k)|Σ (1 / r_k)]]  |  R_eq = [[1|Σ (1 / r_k)]]',
      'Reciprocity Transfer Ratio: [[V_1|I_2]] = [[V_2|I_1]] (Single-source, Linear, Bilateral, Passive network only)',
      'Tellegen’s Power Conservation Law: Σ_{k=1}^{b} v_k(t) i_k(t) = ==0== (Valid for ALL lumped circuits!)',
      'Variable Source Resistance Trap (Fixed R_L): P_L = [[V_s^2 R_L|(R_s + R_L)^2]] is MAX when R_s = ==0 Ω== (NOT R_s = R_L!)'
    ],
    workedExamples: [
      {
        title: 'Superposition Theorem & Mathematical Proof of the Power Superposition Trap',
        problem: 'In a DC circuit, an 18 V voltage source in series with a 6 Ω resistor feeds a 3 Ω load resistor connected to ground. An upward 3 A current source is also connected in parallel across the 3 Ω load. Use Superposition Theorem to find the current I_3 and true power P_3 in the 3 Ω resistor, and prove that P_3 ≠ P_1 + P_2.',
        steps: `Given Data:
Source 1: V_s = 18 V in series with R_1 = 6 Ω
Source 2: I_s = 3 A (upward) in parallel with load R_L = 3 Ω

Step 1 (18 V সোর্স সক্রিয়, 3 A কারেন্ট সোর্স Open Circuit):
6 Ω এবং 3 Ω শ্রেণিতে যুক্ত থাকে।
I_3' = [[18|6 + 3]] = [[18|9]] = ==2 A== (নিচের দিকে ↓)
এই ধাপের একক ক্ষমতা: P_1 = (2)^2 × 3 = 12 W

Step 2 (3 A সোর্স সক্রিয়, 18 V ভোল্টেজ সোর্স Short Circuit):
6 Ω এবং 3 Ω সমান্তরালে যুক্ত থাকে; 3 A কারেন্ট CDR দিয়ে ভাগ হয়:
Formula: I_3'' = I_s × [[R_1|R_1 + R_L]]
I_3'' = 3 × [[6|6 + 3]] = 3 × [[6|9]] = ==2 A== (নিচের দিকে ↓)
এই ধাপের একক ক্ষমতা: P_2 = (2)^2 × 3 = 12 W

Step 3 (Superposition প্রয়োগ করে মোট কারেন্ট I_3 ও প্রকৃত ক্ষমতা P_3 নির্ণয়):
উভয় কারেন্ট একই দিকে (↓) হওয়ায় যোগ হবে:
I_3 = I_3' + I_3'' = 2 + 2 = ==4 A== (↓)
প্রকৃত ক্ষমতা:
P_3 = I_3^2 × R_L = (4)^2 × 3 = 16 × 3 = ==48 W==

Step 4 (Power Trap যাচাই):
যদি ভুল করে P_1 + P_2 যোগ করা হতো: 12 W + 12 W = 24 W ≠ 48 W!
(এখানে ক্রস-টার্ম 2 I_3' I_3'' R_L = 2 × 2 × 2 × 3 = 24 W বাদ পড়ে যেত!)

Answer: I_3 = ==4 A==  |  True Power P_3 = ==48 W== (≠ P_1 + P_2 = 24 W)`,
        shortcut: 'সুপারপজিশন দিয়ে কেবল ভোল্টেজ বা কারেন্ট যোগ করুন; পাওয়ার চাইলে সবশেষে মোট কারেন্ট I_total বর্গ করে P = I_total² R বের করুন!'
      },
      {
        title: 'Complete Thevenin, Norton & Maximum Power Transfer Solution (Fig. 3.1)',
        problem: 'A 36 V DC source in series with a 6 Ω resistor feeds a 12 Ω shunt resistor to ground, followed by a 2 Ω series resistor connected to output terminals a–b (as represented by Fig. 3.1). Find: (a) V_th and R_th across a–b, (b) Norton equivalent I_N and R_N, (c) load R_L for Maximum Power Transfer, and (d) P_max delivered to R_L.',
        diagram: 'fig-thevenin-norton',
        diagramCaption: 'Fig. 3.1: Reduced Thevenin (V_th = 24 V, R_th = 6 Ω) ⟺ Norton (I_N = 4 A, R_N = 6 Ω) Circuit',
        steps: `Given Data:
Supply V_s = 36 V, series R_1 = 6 Ω, shunt R_2 = 12 Ω, output series R_3 = 2 Ω

Step 1 (Thevenin Voltage V_th = V_oc নির্ণয় — টার্মিনাল a–b খোলা রেখে):
টার্মিনাল a–b খোলা থাকায় 2 Ω রোধে কোনো কারেন্ট যায় না (ড্রপ = 0 V)।
তাই V_th = 12 Ω রোধের আড়াআড়িতে ভোল্টেজ (VDR দ্বারা):
V_th = 36 × [[12|6 + 12]] = 36 × [[12|18]] = ==24 V==

Step 2 (Thevenin Resistance R_th নির্ণয় — 36 V উৎস Short করে):
a–b থেকে ভেতরে তাকালে 6 Ω ও 12 Ω সমান্তরালে, এবং তার সাথে 2 Ω শ্রেণিতে:
R_th = (6 Ω ∥ 12 Ω) + 2 Ω
= [[6 × 12|6 + 12]] + 2
= [[72|18]] + 2 = 4 + 2 = ==6 Ω==

Step 3 (Norton Equivalent Parameters I_N ও R_N):
I_N = [[V_th|R_th]] = [[24|6]] = ==4 A==
R_N = R_th = ==6 Ω==

Step 4 (Maximum Power Transfer শর্ত ও P_max নির্ণয়):
Condition: R_L = R_th = ==6 Ω==
Formula: P_max = [[V_th^2|4 R_th]]
P_max = [[24^2|4 × 6]] = [[576|24]] = ==24 W==
Verification: I_L = [[24|6 + 6]] = 2 A ⇒ P_L = 2^2 × 6 = 24 W ✓ (Thevenin η = 50%)

Answer: V_th = ==24 V==, R_th = ==6 Ω== | I_N = ==4 A==, R_N = ==6 Ω== | R_L = ==6 Ω==, P_max = ==24 W==`,
        shortcut: 'টার্মিনাল a–b খোলা থাকলে আউটপুটের শ্রেণি রোধে (2 Ω) কারেন্ট শূন্য — তাই V_th-এ এটি বাদ যায়, কিন্তু R_th-এ ঠিকই যোগ হয়!'
      },
      {
        title: 'Thevenin Equivalent WITH Dependent Source — Verified by BOTH V_oc/I_sc and Test Source Method',
        problem: 'A 15 V DC source in series with a 6 Ω resistor (carrying left-to-right current i_x) connects to output node a. A 6 Ω resistor connects node a to ground (b), and a dependent current source of value 0.5 i_x enters node a. Find V_th and R_th across terminals a–b using BOTH (a) V_oc / I_sc method and (b) Test Source (V_test / I_test) method.',
        steps: `Given Data:
15 V source → 6 Ω resistor (current i_x toward node a) → Node a
6 Ω resistor from Node a to ground b
Dependent CCCS = 0.5 i_x entering Node a

Step 1 (Open-Circuit Voltage V_th = V_oc নির্ণয়):
Node a-তে KCL (টার্মিনাল a–b খোলা):
Entering current = i_x + 0.5 i_x = 1.5 i_x
Leaving current through shunt 6 Ω = [[V_oc|6]]
এখানে i_x = [[15 − V_oc|6]]। বসিয়ে পাই:
1.5 × [[15 − V_oc|6]] = [[V_oc|6]]
উভয় পক্ষ থেকে 6 কেটে পাই:
1.5(15 − V_oc) = V_oc
22.5 − 1.5 V_oc = V_oc
2.5 V_oc = 22.5
∴ V_th = V_oc = [[22.5|2.5]] = ==9 V==

Step 2 (Method A — Short-Circuit Current I_sc থেকে R_th নির্ণয়):
টার্মিনাল a ও b শর্ট করলে V_a = 0 V (ফলে শান্ট 6 Ω রোধে কারেন্ট = 0 A!)।
তখন i_x = [[15 − 0|6]] = ==2.5 A==
Node a-তে শর্ট তার দিয়ে নির্গত কারেন্ট:
I_sc = i_x + 0.5 i_x = 1.5 × 2.5 = ==3.75 A==
∴ R_th = [[V_oc|I_sc]] = [[9|3.75]] = [[36|15]] = ==2.4 Ω==

Step 3 (Method B — Test Source V_test = 12 V দিয়ে R_th যাচাই):
15 V স্বাধীন উৎস Short (0 V) করুন, কিন্তু Dependent Source 0.5 i_x সক্রিয় রাখুন!
টার্মিনাল a–b-এ V_test = 12 V প্রয়োগ করলে:
i_x = [[0 − 12|6]] = ==−2 A==
Dependent source entering node a = 0.5(−2) = −1 A
Node a-তে KCL (I_test প্রবেশ করছে):
I_test + 0.5 i_x = [[V_test|6]] + [[V_test|6]]
I_test + (−1) = 2 + 2 = 4
∴ I_test = 4 + 1 = ==5 A==
∴ R_th = [[V_test|I_test]] = [[12|5]] = ==2.4 Ω== (100% Exact Match ✓)

Answer: V_th = ==9 V==  |  I_N = ==3.75 A==  |  R_th = ==2.4 Ω==`,
        shortcut: 'Test Source বসানোর সময় রোধগুলোর LCM (যেমন এখানে 12 V বা 6 V) ধরলে ভগ্নাংশ ছাড়াই মুহূর্তে I_test বের হয়!'
      },
      {
        title: 'Millman’s Theorem — Three Parallel Practical Batteries Feeding a Common Load',
        problem: 'Three DC batteries with (E_1 = 12 V, r_1 = 1 Ω), (E_2 = 10 V, r_2 = 2 Ω), and (E_3 = 8 V, r_3 = 2 Ω) are connected in parallel (same polarity) across a 3 Ω load resistor R_L. Using Millman’s Theorem, find the equivalent EMF E_eq, equivalent internal resistance R_eq, load current I_L, terminal voltage V_AB, and individual battery currents.',
        steps: `Given Data:
Battery 1: E_1 = 12 V, r_1 = 1 Ω ⇒ G_1 = 1 S
Battery 2: E_2 = 10 V, r_2 = 2 Ω ⇒ G_2 = 0.5 S
Battery 3: E_3 = 8 V, r_3 = 2 Ω ⇒ G_3 = 0.5 S
Load resistance: R_L = 3 Ω

Step 1 (Millman’s Equivalent EMF E_eq নির্ণয়):
Formula: E_eq = [[E_1 G_1 + E_2 G_2 + E_3 G_3|G_1 + G_2 + G_3]]
E_eq = [[12(1) + 10(0.5) + 8(0.5)|1 + 0.5 + 0.5]]
= [[12 + 5 + 4|2]]
= [[21|2]] = ==10.5 V==

Step 2 (Millman’s Equivalent Resistance R_eq নির্ণয়):
Formula: R_eq = [[1|G_1 + G_2 + G_3]]
R_eq = [[1|2]] = ==0.5 Ω==

Step 3 (লোড কারেন্ট I_L ও টার্মিনাল ভোল্টেজ V_AB নির্ণয়):
I_L = [[E_eq|R_eq + R_L]] = [[10.5|0.5 + 3]] = [[10.5|3.5]] = ==3 A==
V_AB = I_L × R_L = 3 × 3 = ==9 V==

Step 4 (প্রতিটি ব্যাটারির কারেন্ট নির্ণয় ও KCL যাচাই):
I_1 = [[12 − 9|1]] = ==+3.0 A== (Discharging)
I_2 = [[10 − 9|2]] = ==+0.5 A== (Discharging)
I_3 = [[8 − 9|2]] = ==−0.5 A== (Charging! কারণ E_3 = 8 V < V_AB = 9 V)
Verification: I_1 + I_2 + I_3 = 3.0 + 0.5 − 0.5 = 3.0 A = I_L ✓

Answer: E_eq = ==10.5 V==, R_eq = ==0.5 Ω== | I_L = ==3 A==, V_AB = ==9 V==`,
        shortcut: 'যেই ব্যাটারির EMF টার্মিনাল ভোল্টেজ V_AB-এর চেয়ে কম (এখানে 8 V < 9 V), সেটি লোডকে পাওয়ার না দিয়ে উল্টো চার্জ হতে থাকে (I_3 ঋণাত্মক)!'
      },
      {
        title: 'Reciprocity Theorem Verification on an Asymmetric T-Network',
        problem: 'A resistive T-network has left arm R_1 = 2 Ω, vertical shunt arm R_2 = 6 Ω, and right arm R_3 = 3 Ω. (a) Connect a 24 V source on the left port and a short-circuit ammeter on the right port; find ammeter current I_2. (b) Swap the 24 V source to the right port and the ammeter to the left port; find I_1 and verify Reciprocity Theorem.',
        steps: `Given Data:
T-network arms: R_1 = 2 Ω (left), R_2 = 6 Ω (shunt), R_3 = 3 Ω (right)
Excitation voltage: V = 24 V

Step 1 (Case 1 — 24 V বাম পোর্টে, অ্যামিটার ডান পোর্টে):
ডান পোর্ট শর্ট থাকায় 6 Ω ও 3 Ω সমান্তরালে আছে।
R_eq1 = 2 + (6 ∥ 3) = 2 + [[6 × 3|6 + 3]] = 2 + 2 = ==4 Ω==
Source current: I_s1 = [[24|4]] = ==6 A==
অ্যামিটার কারেন্ট I_2 (CDR দ্বারা):
I_2 = 6 × [[6|6 + 3]] = 6 × [[6|9]] = ==4 A==

Step 2 (Case 2 — 24 V ডান পোর্টে, অ্যামিটার বাম পোর্টে):
বাম পোর্ট শর্ট থাকায় 6 Ω ও 2 Ω সমান্তরালে আছে।
R_eq2 = 3 + (6 ∥ 2) = 3 + [[6 × 2|6 + 2]] = 3 + 1.5 = ==4.5 Ω==
Source current: I_s2 = [[24|4.5]] = [[48|9]] = ==[[16|3]] A (5.333 A)==
অ্যামিটার কারেন্ট I_1 (CDR দ্বারা):
I_1 = [[16|3]] × [[6|6 + 2]] = [[16|3]] × [[6|8]] = ==4 A==

Step 3 (Reciprocity যাচাই):
Transfer Resistance (Case 1): [[V|I_2]] = [[24|4]] = 6 Ω
Transfer Resistance (Case 2): [[V|I_1]] = [[24|4]] = 6 Ω
∴ I_1 = I_2 = ==4 A== ⇒ Reciprocity Theorem Verified!
Note: লক্ষ্য করুন সোর্স কারেন্ট I_s1 (6 A) ≠ I_s2 (5.333 A); কেবলমাত্র অদল-বদল করা ট্রান্সফার কারেন্ট সমান থাকে!

Answer: I_2 = ==4 A==  |  I_1 = ==4 A== (Reciprocity Verified!)` ,
        shortcut: 'Reciprocity-তে উৎস ও অ্যামিটার বদলালে কেবল ট্রান্সফার কারেন্ট (V/I অনুপাত) সমান থাকে — নেটওয়ার্ক অপ্রতিসম হলে ইনপুট কারেন্ট বদলে যাওয়াটাই স্বাভাবিক!'
      }
    ],
    setterTraps: [
      'Trap 1 — Superposition দিয়ে সরাসরি পাওয়ার যোগ করা: দুটি উৎসের পাওয়ার P₁ ও P₂ হলে মোট পাওয়ার কখনোই P₁ + P₂ নয় (সঠিক: P = (I₁ ± I₂)² R বা (√P₁ ± √P₂)²)!',
      'Trap 2 — R_th বের করার সময় Dependent Source বন্ধ করে দেওয়া: Independent V-source শর্ট ও I-source ওপেন হবে, কিন্তু Dependent Source-এ কখনোই হাত দেবেন না — ওটা চালু রেখেই V_test/I_test বা V_oc/I_sc বের করতে হবে!',
      'Trap 3 — R_L স্থির রেখে R_s পরিবর্তনশীল হলে R_s = R_L বসানো: BUET-এর ভয়ংকর ফাঁদ! যদি R_L স্থির (Fixed) থাকে এবং সোর্স রোধ R_s পরিবর্তনশীল (Variable) হয়, তবে R_L-এ সর্বোচ্চ পাওয়ার যাবে যখন R_s = 0 Ω (R_s = R_L নয়!)।',
      'Trap 4 — মূল সার্কিটের দক্ষতা সর্বদা 50% ধরে নেওয়া: Maximum Power Transfer-এ কেবল Thevenin সমতুল্য সার্কিটের দক্ষতা 50%; মূল সার্কিটে সোর্সের সাথে সমান্তরালে কোনো রোধ থাকলে মোট দক্ষতা 50%-এর চেয়ে অনেক কম হতে পারে!',
      'Trap 5 — Dependent Source যুক্ত সার্কিটে Reciprocity প্রয়োগ করা: সাধারণত ট্রানজিস্টর, Op-Amp বা Dependent Source থাকলে নেটওয়ার্ক Non-Reciprocal হয়ে যায় — সেখানে Reciprocity খাটে না।',
      'Trap 6 — Tellegen’s Theorem কেবল লিনিয়ার সার্কিটে খাটে ভাবা: Tellegen’s Theorem (Σ v_k i_k = 0) লিনিয়ার, নন-লিনিয়ার, অ্যাক্টিভ, প্যাসিভ, টাইম-ভ্যারিয়িং — যেকোনো Lumped সার্কিটে খাটে!'
    ],
    uncommonFramework: 'BCS Technical EEE 200 Written-এ যেকোনো Network Theorem-এর অঙ্কে পূর্ণ নম্বর তোলার ফ্রেমওয়ার্ক: (১) যদি প্রশ্নে পদ্ধতি উল্লেখ না থাকে এবং একটি নির্দিষ্ট লোড R_L পরিবর্তনশীল হয় বা P_max চায়, তবে চোখ বন্ধ করে Thevenin প্রয়োগ করুন; (২) Thevenin-এ আগে স্পষ্ট করে "Step 1: Remove R_L & find V_th = V_oc" এবং "Step 2: Find R_th" লিখে ছোট্ট রিড্র ডায়াগ্রাম আঁকুন (এতেই ৪০% নম্বর নিশ্চিত); (৩) Dependent Source দেখলেই লিখে দিন "Dependent sources cannot be deactivated; using V_oc/I_sc or V_test/I_test"; (৪) শেষে Thevenin Equivalent সার্কিটটি বক্স করে এঁকে তার সাথে R_L জুড়ে I_L ও P_max বের করুন।',
    mcqs: [
      { q: 'Superposition Theorem CANNOT be directly applied to calculate:', options: ['Branch current', 'Node voltage', 'Power dissipated in a resistor', 'Open-circuit voltage'], ans: 2, examTag: 'BCS Tech / PGCB AE', tag: 'BCS Tech / PGCB AE', exp: 'Concept:\nSuperposition কেবল লিনিয়ার রাশির (V, I) জন্য প্রযোজ্য। রোধের ক্ষমতা P = I^2 R একটি নন-লিনিয়ার (Quadratic) ফাংশন, তাই ==Power dissipated in a resistor== সরাসরি Superposition দিয়ে বের করা যায় না!' },
      { q: 'A resistor dissipates 9 W when Source 1 acts alone and 16 W when Source 2 acts alone (both currents in the SAME direction). What is the total power when both act together?', options: ['25 W', '49 W', '1 W', '12 W'], ans: 1, examTag: 'BUET / BPDB Classic Trap', tag: 'BUET / BPDB Classic Trap', exp: 'Formula:\nP_total = (√P_1 + √P_2)^2 (কারেন্ট একই দিকে হলে +)\n\nStep 1:\nP_total = (√9 + √16)^2 = (3 + 4)^2 = 7^2 = ==49 W==\nNote: কারেন্ট বিপরীত দিকে হলে (4 − 3)^2 = 1 W হতো!' },
      { q: 'A linear network has V_th = 24 V and R_th = 6 Ω across terminals a–b. What is the maximum power that can be transferred to a variable load R_L?', options: ['12 W', '24 W', '48 W', '96 W'], ans: 1, examTag: 'DESCO / DPDC AE', tag: 'DESCO / DPDC AE', exp: 'Formula:\nP_max = [[V_th^2|4 R_th]] (at R_L = R_th = 6 Ω)\n\nStep 1:\nP_max = [[24^2|4 × 6]] = [[576|24]] = ==24 W==' },
      { q: 'Under Maximum Power Transfer condition (R_L = R_th) in a DC Thevenin equivalent circuit, what is the efficiency of power transfer?', options: ['25%', '50%', '75%', '100%'], ans: 1, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Formula:\nη = [[R_L|R_th + R_L]] × 100%\n\nStep 1 (Set R_L = R_th):\nη = [[R_th|2 R_th]] × 100% = ==50%==' },
      { q: 'Why do electric power transmission and distribution systems NOT operate at the Maximum Power Transfer condition?', options: ['Because voltage becomes zero', 'Because 50% efficiency causes huge I²R heat losses and poor voltage regulation', 'Because AC cannot transfer max power', 'Because transformers block DC'], ans: 1, examTag: 'PGCB / BPDB Viva & Written', tag: 'PGCB / BPDB Viva & Written', exp: 'Concept:\nMPT অবস্থায় ৫০% শক্তি লাইন ও জেনারেটরের অভ্যন্তরীণ রোধে তাপ হয়ে নষ্ট হয় এবং টার্মিনাল ভোল্টেজ অর্ধেক হয়ে যায়! তাই পাওয়ার সিস্টেমে R_th ≪ R_L রেখে ==η > 90%== নিশ্চিত করা হয়।' },
      { q: 'A fixed load R_L = 10 Ω is fed by a 20 V source with a VARIABLE internal resistance R_s (adjustable from 0 Ω to 20 Ω). For maximum power in R_L, R_s should be set to:', options: ['10 Ω', '20 Ω', '0 Ω', '5 Ω'], ans: 2, examTag: 'BUET / Petrobangla Trap!', tag: 'BUET / Petrobangla Trap!', exp: 'Trap Alert:\nএখানে R_L স্থির (10 Ω) এবং R_s পরিবর্তনশীল!\nP_L = [[20^2 × 10|(R_s + 10)^2]] সর্বোচ্চ হবে যখন হর (R_s + 10) সর্বনিম্ন, অর্থাৎ R_s = ==0 Ω==!' },
      { q: 'A circuit contains ONLY resistors and dependent sources (no independent sources). Its Thevenin voltage V_th is always:', options: ['1 V', 'Infinite', '0 V', 'Equal to test voltage'], ans: 2, examTag: 'Sadiku / BUET AE', tag: 'Sadiku / BUET AE', exp: 'Rule:\nকোনো স্বাধীন (Independent) উৎস না থাকলে সার্কিটে নিজস্ব কোনো উত্তেজনা নেই, তাই V_th = ==0 V== এবং I_N = 0 A। তখন R_th বের করতে Test Source লাগে।' },
      { q: 'While finding R_th by source deactivation, how should independent voltage sources, independent current sources, and dependent sources be treated respectively?', options: ['Open, Short, Short', 'Short, Open, Keep Active', 'Short, Open, Open', 'Keep Active, Open, Short'], ans: 1, examTag: 'BCS Tech / NESCO AE', tag: 'BCS Tech / NESCO AE', exp: 'Rule:\n• Independent V-source → ==Short==\n• Independent I-source → ==Open==\n• Dependent Sources → ==Keep Active== (কখনো বন্ধ করা যাবে না!)' },
      { q: 'A network has open-circuit voltage V_oc = 18 V and short-circuit current I_sc = 3 A across terminals a–b. What is its Norton equivalent?', options: ['I_N = 3 A in parallel with R_N = 6 Ω', 'I_N = 6 A in parallel with R_N = 3 Ω', 'I_N = 3 A in series with R_N = 6 Ω', 'I_N = 18 A in parallel with R_N = 6 Ω'], ans: 0, examTag: 'WZPDCL / DPDC AE', tag: 'WZPDCL / DPDC AE', exp: 'Step 1:\nI_N = I_sc = ==3 A==\nR_N = [[V_oc|I_sc]] = [[18|3]] = ==6 Ω== (Norton-এ রোধ সমান্তরালে থাকে!)' },
      { q: 'Which network theorem holds true for ANY lumped electrical network (linear OR non-linear, active OR passive, time-varying) solely due to KCL and KVL?', options: ['Superposition Theorem', 'Reciprocity Theorem', 'Tellegen’s Theorem', 'Millman’s Theorem'], ans: 2, examTag: 'BCS Tech / BUET AE', tag: 'BCS Tech / BUET AE', exp: 'Concept:\n==Tellegen’s Theorem== (Σ v_k i_k = 0) কেবল নেটওয়ার্ক টপোলজি (KCL ও KVL)-এর ওপর নির্ভরশীল; উপাদান লিনিয়ার বা নন-লিনিয়ার যাই হোক এটি সর্বদা সত্য!' },
      { q: 'Reciprocity Theorem is NOT generally applicable to networks containing:', options: ['Pure resistors', 'Inductors and capacitors', 'Dependent sources or diodes', 'A single voltage source'], ans: 2, examTag: 'PGCB / Sadiku', tag: 'PGCB / Sadiku', exp: 'Rule:\nReciprocity Theorem কেবল Single-source, Linear, Bilateral, Passive নেটওয়ার্কে খাটে; ==Dependent sources or diodes== থাকলে এটি খাটে না।' },
      { q: 'Two batteries (12 V, 2 Ω) and (6 V, 2 Ω) are connected in parallel (same polarity). By Millman’s Theorem, the equivalent open-circuit voltage E_eq and resistance R_eq are:', options: ['9 V and 1 Ω', '18 V and 4 Ω', '9 V and 4 Ω', '6 V and 1 Ω'], ans: 0, examTag: 'BPDB / B.L. Theraja', tag: 'BPDB / B.L. Theraja', exp: 'Formula (Millman):\nE_eq = [[12/2 + 6/2|1/2 + 1/2]] = [[6 + 3|1]] = ==9 V==\nR_eq = 2 ∥ 2 = ==1 Ω==' },
      { q: 'If the 6 V battery in the previous question is reversed in polarity (− on top), what becomes the Millman equivalent voltage E_eq?', options: ['9 V', '3 V', '6 V', '0 V'], ans: 1, examTag: 'DESCO / BREB AE', tag: 'DESCO / BREB AE', exp: 'Formula (Reversed polarity ⇒ −6 V):\nE_eq = [[12/2 + (−6)/2|1/2 + 1/2]] = [[6 − 3|1]] = ==3 V==\nNote: হরের কন্ডাক্ট্যান্স G_2 সর্বদা ধনাত্মক থাকে!' },
      { q: 'A Norton source has I_N = 8 A and R_N = 4 Ω. What is the maximum power deliverable to a matched load R_L = 4 Ω?', options: ['32 W', '64 W', '128 W', '16 W'], ans: 1, examTag: 'DPDC / PGCB AE', tag: 'DPDC / PGCB AE', exp: 'Formula:\nP_max = [[I_N^2 R_N|4]]\n\nStep 1:\nP_max = [[8^2 × 4|4]] = 64 W = ==64 W==\nCheck via Thevenin: V_th = 8×4 = 32 V ⇒ P_max = 32^2 / 16 = 64 W ✓' },
      { q: 'For a Thevenin circuit with V_th = 20 V and R_th = 5 Ω, if the load R_L is set to 15 Ω, what is the transfer efficiency η?', options: ['50%', '66.7%', '75%', '80%'], ans: 2, examTag: 'BUET / BCS Tech', tag: 'BUET / BCS Tech', exp: 'Formula:\nη = [[R_L|R_th + R_L]] × 100%\n\nStep 1:\nη = [[15|5 + 15]] × 100% = [[15|20]] × 100% = ==75%==' },
      { q: 'In a dependent-source network, applying a test source V_test = 10 V across terminals a–b (with independent sources deactivated) draws I_test = −2 A into terminal a. What is R_th?', options: ['+5 Ω', '−5 Ω', '+20 Ω', '−0.2 Ω'], ans: 1, examTag: 'Sadiku / BUET AE', tag: 'Sadiku / BUET AE', exp: 'Formula:\nR_th = [[V_test|I_test]]\n\nStep 1:\nR_th = [[10|−2]] = ==−5 Ω== (Active network supplying power to the test source!)' },
      { q: 'A 36 V source with R_1 = 6 Ω series, R_2 = 12 Ω shunt, and R_3 = 2 Ω output series is open-circuited at a–b. What is V_th across a–b?', options: ['18 V', '24 V', '20 V', '36 V'], ans: 1, examTag: 'B.L. Theraja / BPDB', tag: 'B.L. Theraja / BPDB', exp: 'Step 1:\n2 Ω রোধ খোলা থাকায় কারেন্ট 0 A ⇒ V_th = 12 Ω-এর ভোল্টেজ।\nV_th = 36 × [[12|6 + 12]] = ==24 V==' },
      { q: 'In a single-source resistive T-network (2 Ω, 6 Ω shunt, 3 Ω), 24 V on the left produces 4 A through a shorted right port. If 24 V is moved to the right port and the left port is shorted, the current in the left short is:', options: ['6 A', '5.33 A', '4 A', '3 A'], ans: 2, examTag: 'BCS Tech / Reciprocity', tag: 'BCS Tech / Reciprocity', exp: 'Theorem (Reciprocity):\nউৎস ও শর্ট অ্যামিটারের অবস্থান অদল-বদল করলে ট্রান্সফার কারেন্ট অপরিবর্তিত থাকে ⇒ I_1 = I_2 = ==4 A==!' },
      { q: 'A Thevenin equivalent circuit is valid for calculating voltage, current, and power in:', options: ['Both the load R_L and internal resistors of the original network', 'ONLY the external load connected across terminals a–b', 'Only open-circuit conditions', 'Only non-linear loads'], ans: 1, examTag: 'Sadiku / BUET Trap', tag: 'Sadiku / BUET Trap', exp: 'Concept:\nThevenin ও Norton মডেল কেবল ==external load across terminals a–b==-এর জন্য সমতুল্য; মূল নেটওয়ার্কের ভেতরের কোনো রোধের ক্ষমতা এখান থেকে বের করা যায় না!' },
      { q: 'When a 12 V source is connected in series with 6 Ω and feeds a 3 Ω load paralleled with a 3 A upward current source, the current in the 3 Ω resistor by Superposition is:', options: ['2 A', '3 A', '4 A', '3.33 A'], ans: 3, examTag: 'PGCB / DESCO AE', tag: 'PGCB / DESCO AE', exp: 'Step 1 (12 V active, 3 A open):\nI_3\' = [[12|6 + 3]] = [[12|9]] = [[4|3]] A = 1.333 A\n\nStep 2 (3 A active, 12 V short):\nI_3\'\' = 3 × [[6|6 + 3]] = 2 A\n\nStep 3 (Total):\nI_3 = 1.333 + 2 = ==3.33 A== ([[10|3]] A)' }
    ],
    written: [
      {
        q: 'State and prove the Maximum Power Transfer Theorem for a DC network using calculus. Derive the formula for P_max and prove that efficiency at maximum power transfer is 50%. Explain why power grids do not operate at this condition.',
        marks: '10 Marks • BCS Tech EEE / BUET / PGCB Written',
        diagram: 'fig-thevenin-norton',
        diagramCaption: 'Fig. 3.1: Thevenin Equivalent Model Used for Maximum Power Transfer Proof',
        framework: 'বিবৃতি (Statement) → P_L-এর সমীকরণ → dP_L/dR_L = 0 ক্যালকুলাস প্রমাণ (R_L = R_th) → P_max = V_th²/(4 R_th) → দক্ষতা η = 50% প্রমাণ → পাওয়ার সিস্টেম বনাম কমিউনিকেশন সিস্টেমে প্রয়োগ।',
        modelAnswer: `Statement (বিবৃতি):
একটি লিনিয়ার ডিসি নেটওয়ার্ক (যার Thevenin মডেল V_th ও R_th) থেকে পরিবর্তনশীল লোড রোধ R_L-এ সর্বোচ্চ ক্ষমতা স্থানান্তরিত হয় যখন লোড রোধ Thevenin রোধের সমান হয় (R_L = R_th)।

Step 1 (লোড ক্ষমতা P_L-এর সমীকরণ):
I_L = [[V_th|R_th + R_L]]
P_L = I_L^2 R_L = [[V_th^2 R_L|(R_th + R_L)^2]]

Step 2 (সর্বোচ্চ মানের জন্য dP_L/dR_L = 0 প্রয়োগ):
[[dP_L|dR_L]] = V_th^2 × [[(R_th + R_L)^2 (1) − R_L × 2(R_th + R_L)|(R_th + R_L)^4]] = 0
লব শূন্য বসিয়ে:
(R_th + R_L) [ (R_th + R_L) − 2 R_L ] = 0
⇒ R_th − R_L = 0
∴ ==R_L = R_th== (Proved!)

Step 3 (সর্বোচ্চ ক্ষমতা P_max নির্ণয়):
R_L = R_th বসিয়ে পাই:
P_max = [[V_th^2 R_th|(R_th + R_th)^2]] = [[V_th^2 R_th|4 R_th^2]] = ==[[V_th^2|4 R_th]]==

Step 4 (দক্ষতা η = 50% প্রমাণ):
মোট সরবরাহকৃত ক্ষমতা P_total = I_L^2 (R_th + R_L)
η = [[P_L|P_total]] × 100% = [[R_L|R_th + R_L]] × 100%
R_L = R_th বসালে:
η = [[R_th|R_th + R_th]] × 100% = [[1|2]] × 100% = ==50%== (Proved!)

Step 5 (কেন Power Systems ৫০% দক্ষতায় চালানো হয় না?):
বৃহৎ পাওয়ার গ্রিড ও জেনারেটরে ৫০% শক্তি নষ্ট হলে বিশাল অর্থনৈতিক ক্ষতি হতো, পরিবাহী তার অতিরিক্ত উত্তপ্ত হয়ে পুড়ে যেত এবং লোড ভোল্টেজ অর্ধেকে (50% Voltage Regulation!) নেমে যেত। তাই পাওয়ার সিস্টেমে R_th ≪ R_L রেখে ৯০%–৯৮% দক্ষতায় পরিচালনা করা হয়; কেবল ক্ষীণ সিগন্যালের RF/Audio/Communication সিস্টেমে MPT (Impedance Matching) ব্যবহৃত হয়।`
      },
      {
        q: 'Find the Thevenin equivalent (V_th, R_th) across terminals a–b of a circuit containing: a 24 V source in series with a 4 Ω resistor (carrying left-to-right current i_x) connected to node a, a 4 Ω shunt resistor from node a to ground b, and a dependent current source of value 1 i_x entering node a. Also determine the maximum power deliverable to a load R_L across a–b.',
        marks: '10 Marks • BUET / DESCO / DPDC Written',
        framework: 'Node a-তে KCL দিয়ে V_th = V_oc নির্ণয় → a–b শর্ট করে I_sc ও R_th = V_oc/I_sc নির্ণয় → Test Source (V_test = 4 V) দিয়ে R_th যাচাই → P_max = V_th²/(4 R_th)।',
        modelAnswer: `Given Data:
24 V source → 4 Ω resistor (current i_x toward node a) → Node a
4 Ω shunt resistor from a to ground b
Dependent current source (1 i_x) entering node a

Step 1 (V_th = V_oc নির্ণয় — a–b খোলা রেখে Node a-তে KCL):
i_x = [[24 − V_oc|4]]
Node a KCL: i_x + 1 i_x = [[V_oc|4]]  ⇒  2 i_x = [[V_oc|4]]
2 × [[24 − V_oc|4]] = [[V_oc|4]]
48 − 2 V_oc = V_oc
3 V_oc = 48
∴ V_th = V_oc = ==16 V==

Step 2 (Short-Circuit Current I_sc ও R_th নির্ণয়):
a–b শর্ট করলে V_a = 0 V (শান্ট 4 Ω রোধে কারেন্ট 0 A)।
i_x = [[24 − 0|4]] = 6 A
I_sc = i_x + 1 i_x = 2 × 6 = ==12 A==
∴ R_th = [[V_oc|I_sc]] = [[16|12]] = ==[[4|3]] Ω (1.333 Ω)==

Step 3 (Test Source V_test = 4 V দিয়ে যাচাই — 24 V Short, Dep. Active):
i_x = [[0 − 4|4]] = −1 A
KCL at Node a: I_test + i_x = [[4|4]] + [[4|4]] = 2 A
I_test + (−1) = 2  ⇒  I_test = 3 A
R_th = [[V_test|I_test]] = [[4|3]] Ω ✓ (Verified!)

Step 4 (Maximum Power P_max নির্ণয়):
For MPT: R_L = R_th = [[4|3]] Ω
P_max = [[V_th^2|4 R_th]] = [[16^2|4 × (4/3)]] = [[256|16/3]] = 16 × 3 = ==48 W==

Answer: V_th = ==16 V==  |  R_th = ==[[4|3]] Ω (1.33 Ω)==  |  P_max = ==48 W==`
      },
      {
        q: 'Use the Superposition Theorem to find the downward current I_c and power dissipated in the central 4 Ω resistor of a 3-source circuit: Left branch has 12 V in series with 4 Ω; center node A has a 4 Ω resistor to ground AND an upward 3 A current source to A; right branch has 24 V (+ on top) in series with 4 Ω.',
        marks: '10 Marks • BCS Tech EEE / BPDB Written',
        framework: '৩টি উৎসের জন্য ৩টি পৃথক ধাপ (12 V সক্রিয়, 24 V সক্রিয়, 3 A সক্রিয়) → প্রতিটি ধাপে I_c এর উপাংশ নির্ণয় → মোট I_c ও P_c = I_c² × 4 → নোডাল দিয়ে যাচাই।',
        modelAnswer: `Given Data:
Left branch: 12 V + 4 Ω | Center node A: 4 Ω to ground & 3 A upward | Right branch: 24 V + 4 Ω

Step 1 (কেবল 12 V সক্রিয়; 24 V Short, 3 A Open):
R_eq1 = 4 + (4 ∥ 4) = 4 + 2 = 6 Ω
Source current I_s1 = [[12|6]] = 2 A
সমান দুটি 4 Ω সমান্তরাল শাখায় ভাগ হয়ে:
I_c1 = [[2|2]] = ==1 A== (↓)

Step 2 (কেবল 24 V সক্রিয়; 12 V Short, 3 A Open):
প্রতিসাম্যের কারণে R_eq2 = 4 + (4 ∥ 4) = 6 Ω
Source current I_s2 = [[24|6]] = 4 A
সমান দুটি 4 Ω শাখায় ভাগ হয়ে:
I_c2 = [[4|2]] = ==2 A== (↓)

Step 3 (কেবল 3 A কারেন্ট উৎস সক্রিয়; 12 V ও 24 V উভয়ই Short):
নোড A থেকে গ্রাউন্ডে তিনটি সমান 4 Ω রোধ সমান্তরালে যুক্ত!
তাই 3 A সমান তিন ভাগে ভাগ হয়:
I_c3 = [[3|3]] = ==1 A== (↓)

Step 4 (মোট কারেন্ট I_c, ক্ষমতা P_c এবং নোডাল যাচাই):
I_c = I_c1 + I_c2 + I_c3 = 1 + 2 + 1 = ==4 A== (↓)
Power in central 4 Ω resistor:
P_c = I_c^2 × 4 = 4^2 × 4 = ==64 W==
Verification by Nodal at V_A: [[V_A − 12|4]] + [[V_A|4]] + [[V_A − 24|4]] = 3 ⇒ 3 V_A = 48 ⇒ V_A = 16 V ⇒ I_c = [[16|4]] = 4 A ✓

Answer: I_c = ==4 A==  |  Power P_c = ==64 W==`
      },
      {
        q: 'State Millman’s Theorem and derive both its voltage (E_eq) and resistance (R_eq) expressions for n practical voltage sources in parallel. Explain how Millman’s Theorem is related to Nodal Analysis and Thevenin’s Theorem.',
        marks: '8 Marks • BCS Tech EEE Short Theory & Derivation',
        framework: 'বিবৃতি → প্রতিটি (E_k, r_k) কে Norton উৎসে রূপান্তর → সমান্তরাল কারেন্ট উৎস ও কন্ডাক্ট্যান্স যোগ → পুনরায় ভোল্টেজ উৎসে রূপান্তর করে E_eq ও R_eq প্রমাণ → Nodal/Thevenin সম্পর্ক।',
        modelAnswer: `Statement (বিবৃতি):
যদি nটি বাস্তব ভোল্টেজ উৎস (E_1, r_1), (E_2, r_2), ..., (E_n, r_n) পরস্পর সমান্তরালে যুক্ত থাকে, তবে তাদের সম্মিলিত ব্যবস্থাটিকে একটি একক সমতুল্য ভোল্টেজ উৎস E_eq এবং এর সাথে শ্রেণিতে একটি রোধ R_eq দ্বারা প্রতিস্থাপন করা যায়।

Step 1 (প্রতিটি ভোল্টেজ উৎসকে Norton কারেন্ট উৎসে রূপান্তর):
k-তম শাখার কারেন্ট উৎস: I_k = [[E_k|r_k]] = E_k G_k  (যেখানে G_k = [[1|r_k]])
এবং এর সমান্তরালে কন্ডাক্ট্যান্স G_k।

Step 2 (সমান্তরাল কারেন্ট উৎস ও কন্ডাক্ট্যান্সসমূহের যোগফল):
যেহেতু সব কারেন্ট উৎস ও কন্ডাক্ট্যান্স পরস্পরের সমান্তরালে যুক্ত:
মোট কারেন্ট উৎস: I_eq = I_1 + I_2 + ... + I_n = Σ E_k G_k
মোট কন্ডাক্ট্যান্স: G_eq = G_1 + G_2 + ... + G_n = Σ G_k
∴ সমতুল্য রোধ: R_eq = ==[[1|G_eq]] = [[1|Σ (1 / r_k)]]==

Step 3 (পুনরায় সমতুল্য ভোল্টেজ উৎসে রূপান্তর):
E_eq = I_eq × R_eq = [[I_eq|G_eq]] = ==[[Σ E_k G_k|Σ G_k]] = [[Σ (E_k / r_k)|Σ (1 / r_k)]]== (Proved!)

Relationship with Nodal & Thevenin:
সমান্তরাল শাখাগুলোর সাধারণ টার্মিনালে KCL বসালে যে ওপেন-সার্কিট নোড ভোল্টেজ V_oc পাওয়া যায়, সেটিই E_eq (= V_th) এবং সোর্সগুলো শর্ট করলে প্রাপ্ত সমান্তরাল তুল্য রোধই R_eq (= R_th)।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Capacitors, Inductors, Magnetic Circuits & Magnetically Coupled Circuits
  // =========================================================================
  {
    id: 'eee-cir-ch4-cap-ind-coupled',
    title: 'Chapter 4: Capacitors, Inductors, Magnetic Circuits & Magnetically Coupled Circuits (Dot Convention & Ideal Transformer)',
    textbook: 'B.L. Theraja (Vol. I, Ch. 5–7) • Alexander & Sadiku (Ch. 6 & 13) • BCS Technical EEE 200 Written & BUET / Power Sector AE',
    basicsBn: 'ক্যাপাসিটর (Capacitor), ইনডাক্টর (Inductor), ম্যাগনেটিক সার্কিট (Magnetic Circuits — Reluctance, MMF, Air Gap, B-H Hysteresis) এবং ম্যাগনেটিক্যালি কাপল্ড সার্কিট (Mutual Inductance, Dot Convention, Series/Parallel Aiding-Opposing ও Ideal Transformer Reflected Impedance) হলো ডিসি সার্কিট থেকে ট্রানজিয়েন্ট, এসি সার্কিট ও ইলেকট্রিক্যাল মেশিনস (Transformer/Motor)-এ প্রবেশের প্রধান সেতুবন্ধন। BCS Technical EEE 200 Written এবং BUET / PGCB / BPDB / DESCO / DPDC / BREB AE পরীক্ষায় ক্যাপাসিটর চার্জ শেয়ারিং ও এনার্জি লস, DC Steady-State-এ C = Open ও L = Short ধরে সঞ্চিত শক্তি নির্ণয়, Air-Gap যুক্ত কোর ম্যাগনেটিক সার্কিটের MMF হিসাব এবং Dot Convention-এর Series/Parallel Coupled Coils থেকে প্রতি বছরই নিশ্চিত অঙ্ক ও থিওরি আসে।',
    sections: [
      {
        heading: 'Capacitors — v–i Laws, Stored Energy, Continuity, Series/Parallel & Charge Sharing Loss',
        body: 'ক্যাপাসিটর দুটি পরিবাহী পাত এবং মধ্যবর্তী অন্তরক (Dielectric) দিয়ে গঠিত একটি প্যাসিভ উপাদান, যা বৈদ্যুতিক ক্ষেত্রে (Electric Field) শক্তি সঞ্চয় করে এবং ভোল্টেজের হঠাৎ পরিবর্তনে বাধা দেয়।',
        bullets: [
          'মৌলিক সমীকরণসমূহ: চার্জ q = C v; ক্যাপাসিট্যান্স C = [[ε_0 ε_r A|d]] (একক: Farad, ε_0 = 8.854 × 10^-12 F/m); কারেন্ট **i = C [[dv|dt]]**; ভোল্টেজ v(t) = [[1|C]] ∫ i dt + v(t_0); সঞ্চিত শক্তি **W_C = [[1|2]] C V^2 = [[1|2]] Q V = [[Q^2|2C]]**।',
          'Continuity of Capacitor Voltage (অতি জরুরি!): যেহেতু i = C [[dv|dt]], তাই শূন্য সময়ে ভোল্টেজ হঠাৎ বদলাতে হলে অসীম কারেন্ট লাগবে যা অসম্ভব! ফলে ক্যাপাসিটরের ভোল্টেজ হঠাৎ পরিবর্তিত হতে পারে না: **v_C(0^+) = v_C(0^-)**।',
          'Steady-State DC আচরণ: স্থির ডিসি অবস্থায় ভোল্টেজ ধ্রুবক ([[dv|dt]] = 0 ⇒ i = 0)। তাই **Steady-State DC-তে ক্যাপাসিটর Open Circuit হিসেবে কাজ করে!**',
          'Series ও Parallel সংযোগ (রোধের ঠিক উল্টো!): (ক) **Parallel**: C_eq = C_1 + C_2 + ... + C_n (যোগ হয়!); (খ) **Series**: [[1|C_eq]] = [[1|C_1]] + [[1|C_2]] + ... + [[1|C_n]] (দুটি হলে C_eq = [[C_1 C_2|C_1 + C_2]])। সিরিজে চার্জ Q সমান থাকে, তাই ভোল্টেজ বিপরীত অনুপাতে ভাগ হয়: V_1 = V × [[C_2|C_1 + C_2]]!',
          'Charge Sharing ও Energy Loss (BUET ক্লাসিক!): V_1 ভোল্টেজে চার্জিত C_1 এবং V_2 ভোল্টেজে চার্জিত C_2 সমান্তরালে যুক্ত করলে মোট চার্জ সংরক্ষিত থাকে ⇒ সাধারণ ভোল্টেজ **V_f = [[C_1 V_1 + C_2 V_2|C_1 + C_2]]**। তবে চার্জ স্থানান্তরের সময় তারের রোধে তাপ ও তড়িৎ-চৌম্বকীয় বিকিরণ রূপে শক্তি নষ্ট হয়: **ΔW = [[1|2]] × [[C_1 C_2|C_1 + C_2]] (V_1 − V_2)^2**!'
        ]
      },
      {
        heading: 'Inductors — v–i Laws, Stored Energy, Continuity, DC Short Circuit & Flyback Protection',
        body: 'ইনডাক্টর হলো পরিবাহী তারের কুণ্ডলী (Coil), যা চৌম্বক ক্ষেত্রে (Magnetic Field) শক্তি সঞ্চয় করে এবং কারেন্টের হঠাৎ পরিবর্তনে বাধা দেয় (Lenz’s Law অনুযায়ী)।',
        bullets: [
          'মৌলিক সমীকরণসমূহ: ফ্লাক্স লিংকেজ λ = N Φ = L i; ইনডাক্ট্যান্স L = [[μ_0 μ_r N^2 A|l]] (একক: Henry, H); ভোল্টেজ **v = L [[di|dt]]**; কারেন্ট i(t) = [[1|L]] ∫ v dt + i(t_0); সঞ্চিত শক্তি **W_L = [[1|2]] L I^2**।',
          'Continuity of Inductor Current: যেহেতু v = L [[di|dt]], তাই ইনডাক্টরের কারেন্ট হঠাৎ শূন্য বা পরিবর্তিত হতে পারে না: **i_L(0^+) = i_L(0^-)**। যদি কারেন্টবাহী ইনডাক্টরের সুইচ হঠাৎ খোলা হয় (di/dt → −∞), তবে বিশাল ভোল্টেজ স্পাইক (Inductive Kick) তৈরি হয়ে সুইচে স্পার্ক বা ট্রানজিস্টর পুড়িয়ে দেয় — এটি ঠেকাতে **Freewheeling / Flyback Diode** ব্যবহার করা হয়!',
          'Steady-State DC আচরণ: স্থির ডিসি অবস্থায় কারেন্ট ধ্রুবক ([[di|dt]] = 0 ⇒ v = 0)। তাই **Steady-State DC-তে আদর্শ ইনডাক্টর Short Circuit হিসেবে কাজ করে!**',
          'Series ও Parallel সংযোগ (Uncoupled — রোধের মতোই!): (ক) **Series**: L_eq = L_1 + L_2 + ... + L_n; (খ) **Parallel**: [[1|L_eq]] = [[1|L_1]] + [[1|L_2]] + ... + [[1|L_n]] (দুটি হলে L_eq = [[L_1 L_2|L_1 + L_2]])।',
          'আদর্শ C ও L-এর ক্ষমতা: আদর্শ ক্যাপাসিটর বা ইনডাক্টর কখনো কোনো শক্তি অপচয় (Dissipate) করে না — এক অর্ধ-চক্রে উৎস থেকে শক্তি সঞ্চয় করে এবং পরের অর্ধ-চক্রে পুরো শক্তিই উৎসে ফিরিয়ে দেয় (Average AC Power P_avg = 0 W)!'
        ]
      },
      {
        heading: 'Magnetic Circuits & Electric–Magnetic Analogy (Hopkinson’s Law)',
        body: 'ট্রান্সফরমার, জেনারেটর, রিলে ও মোটরের কোর ডিজাইনের মূল ভিত্তি হলো Magnetic Circuits। ইলেকট্রিক সার্কিটের ওহমের সূত্রের মতোই এখানে কাজ করে হপকিনসনের সূত্র (Hopkinson’s Law)।',
        bullets: [
          'Magnetomotive Force (MMF, F): চৌম্বক ফ্লাক্স সৃষ্টির চালিকাশক্তি — **MMF = N I** (একক: Ampere-Turn, AT)। এটি ইলেকট্রিক সার্কিটের EMF-এর অনুরূপ।',
          'Reluctance (S বা ℜ): চৌম্বক ফ্লাক্স প্রবাহে কোরের বাধা — **S = [[l|μ_0 μ_r A]]** (একক: AT/Wb বা H^-1), যেখানে μ_0 = ==4π × 10^-7 H/m==। এর বিপরীত রাশি হলো Permeance P = [[1|S]] (একক: Wb/AT বা H)।',
          'Hopkinson’s Law (Magnetic Ohm’s Law): ফ্লাক্স **Φ = [[MMF|S]] = [[N I|S]]** (একক: Weber, Wb)। ফ্লাক্স ঘনত্ব **B = [[Φ|A]]** (একক: Tesla, T = Wb/m^2) এবং চৌম্বক ক্ষেত্র তীব্রতা **H = [[N I|l]]** (একক: AT/m), যেখানে **B = μ_0 μ_r H**।',
          'Series ও Parallel Magnetic Circuits: শ্রেণি চৌম্বক পথে (যেমন লোহার কোর + এয়ার গ্যাপ) ফ্লাক্স Φ সমান এবং মোট MMF যোগ হয়: **N I = Φ(S_iron + S_gap) = H_i l_i + H_g l_g**। সমান্তরাল চৌম্বক পথে MMF সমান এবং ফ্লাক্স ভাগ হয় (Φ = Φ_1 + Φ_2)।',
          'গুরুত্বপূর্ণ পার্থক্য (Electric vs. Magnetic): (১) ইলেকট্রিক কারেন্ট প্রকৃতপক্ষে ইলেকট্রনের প্রবাহ এবং রোধে ক্রমাগত I^2 R শক্তি নষ্ট হয়; কিন্তু চৌম্বক ফ্লাক্স প্রবাহিত হয় না বরং স্থাপিত হয় এবং স্থির DC ফ্লাক্স বজায় রাখতে কোরে কোনো শক্তি অপচয় হয় না! (২) বিদ্যুতের নিখুঁত অন্তরক (বাতাস/রাবার) আছে, কিন্তু চৌম্বক ফ্লাক্সের কোনো নিখুঁত অন্তরক নেই (বাতাসেও μ_r = 1 থাকায় লিকেজ ফ্লাক্স যায়!)।'
        ]
      },
      {
        heading: 'Air-Gap Reluctance, Fringing, Magnetic Leakage & Core Losses (Hysteresis & Eddy Current)',
        body: 'বাস্তব ইলেকট্রিক্যাল মেশিনে (মোটর, ইন্ডাক্টর কোর, সিটি) ক্ষুদ্র একটি এয়ার গ্যাপ বিশাল রিলাকট্যান্স সৃষ্টি করে এবং পরিবর্তী ফ্লাক্সের (AC) কারণে কোরে দুটি প্রধান লস দেখা দেয়।',
        bullets: [
          'Air Gap-এর প্রভাব: লোহার μ_r ≈ 800–4000, কিন্তু বাতাসের μ_r = 1! ফলে মাত্র **1 mm এয়ার গ্যাপ** প্রায় **1000 mm (1 মিটার) লোহার** সমান রিলাকট্যান্স তৈরি করে! এজন্য কোরে মোট MMF-এর ৬০%–৯০%-ই খরচ হয় ক্ষুদ্র এয়ার গ্যাপে, এবং এয়ার গ্যাপ কোরকে স্যাচুরেশন (Saturation) থেকে রক্ষা করে।',
          'Fringing Effect (প্রান্তীয় স্ফীতি): এয়ার গ্যাপ অতিক্রম করার সময় চৌম্বক বলরেখাগুলো পরস্পরকে বিকর্ষণ করে কিছুটা বাইরে ছড়িয়ে পড়ে (Bulge out), ফলে গ্যাপের কার্যকর প্রস্থচ্ছেদ ক্ষেত্রফল A_g বেড়ে যায় এবং গ্যাপে ফ্লাক্স ঘনত্ব B_g কিছুটা কমে যায়।',
          'Magnetic Leakage ও Hopkinson’s Leakage Factor (λ): যে ফ্লাক্স মূল কাজের পথ ছেড়ে বাতাস দিয়ে শর্টকাটে ফিরে আসে তাকে Leakage Flux বলে। **Leakage Coefficient λ = [[Φ_total|Φ_useful]] > 1** (সাধারণত 1.1 থেকে 1.25)।',
          'Hysteresis Loss (হিস্টেরেসিস লস — Steinmetz Formula): AC চক্রে কোরের ম্যাগনেটিক ডোমেইনগুলো বারবার উল্টাতে গিয়ে যে তাপ অপচয় হয় — **P_h = η_h B_max^1.6 f V**। B-H লুপের ক্ষেত্রফল প্রতি চক্রে প্রতি একক আয়তনে হিস্টেরেসিস শক্তি অপচয় নির্দেশ করে। এটি কমাতে **Silicon Steel (CRGO)** ব্যবহার করা হয় (যার B-H লুপ সরু)।',
          'Eddy Current Loss (এডি কারেন্ট লস): পরিবর্তী ফ্লাক্সের কারণে পরিবাহী কোরের ভেতরে ফ্যারাডের সূত্রে আবিষ্ট ঘূর্ণি কারেন্টের I^2 R লস — **P_e = K_e B_max^2 f^2 t^2 V**। এটি কমাতে কোরকে পাতলা অন্তরিত পাত বা **Laminated Sheets** (পুরুত্ব t কমিয়ে) দিয়ে তৈরি করা হয়!'
        ]
      },
      {
        heading: 'Mutual Inductance, Coefficient of Coupling (k) & Dot Convention (Series/Parallel Coupled Coils)',
        body: 'যখন দুটি কয়েল কাছাকাছি থাকে এবং একটির চৌম্বক ফ্লাক্স অপরটিকে লিংক করে, তখন তাদের মাঝে পারস্পরিক আবেশাঙ্ক বা Mutual Inductance (M) তৈরি হয়। এই M যোগ হবে নাকি বিয়োগ হবে তা নির্ধারণের প্রমিত নিয়মই Dot Convention।',
        diagram: 'fig-coupled-dot',
        diagramCaption: 'Fig. 4.1: Dot Convention — Series Aiding (L_eq = L₁ + L₂ + 2M) vs. Series Opposing (L_eq = L₁ + L₂ − 2M)',
        bullets: [
          'Mutual Inductance (M) ও Coefficient of Coupling (k): এক কয়েলের কারেন্ট পরিবর্তনে দ্বিতীয় কয়েলে আবিষ্ট ভোল্টেজ v_2 = M [[di_1|dt]]। সম্পর্ক: **M = ==k √(L_1 L_2)==**, যেখানে কাপলিং সহগ **0 ≤ k ≤ 1**। k = 0 হলে কয়েল দুটি অসংযুক্ত (Uncoupled), k = 1 হলে আদর্শ বা পারফেক্ট কাপলিং (100% ফ্লাক্স লিংক), k > 0.5 হলে Tightly Coupled (ট্রান্সফরমার)।',
          'Dot Convention-এর সহজতম নিয়ম (দুই লাইনে মনে রাখুন!): (১) কোনো কয়েলের **ডট প্রান্তে কারেন্ট প্রবেশ** করলে, অপর কয়েলের **ডট প্রান্তে ধনাত্মক (+)** মিউচুয়াল ভোল্টেজ আবিষ্ট হয়; (২) দুটি কয়েলেই কারেন্ট যদি উভয় ডটে প্রবেশ করে (বা উভয় ডট থেকে বের হয়), তবে ফ্লাক্স **সহায়ক (Aiding, +M)**; আর একটিতে ডটে ঢুকে অন্যটিতে ডট থেকে বের হলে ফ্লাক্স **বিরোধী (Opposing, −M)**!',
          'Series Coupled Coils (চিত্রে ৪.১): (ক) **Series Aiding**: L_eq = ==L_1 + L_2 + 2M==; (খ) **Series Opposing**: L_eq = ==L_1 + L_2 − 2M==। (পরীক্ষার শর্টকাট: L_aid ও L_opp দেওয়া থাকলে **M = ==[[L_aid − L_opp|4]]==**!)।',
          'Parallel Coupled Coils (BUET অ্যাডভান্সড সূত্র!): (ক) **Parallel Aiding**: L_eq = ==[[L_1 L_2 − M^2|L_1 + L_2 − 2M]]==; (খ) **Parallel Opposing**: L_eq = ==[[L_1 L_2 − M^2|L_1 + L_2 + 2M]]==! (লক্ষ্য করুন: প্যারালাল Aiding-এ হরে **−2M** এবং Opposing-এ হরে **+2M** হয়!)।',
          'T-Equivalent (Conductively Coupled) Model: কাপল্ড কয়েলকে ডট ছাড়াই সাধারণ T-নেটওয়ার্কে (ডট একই পাশে থাকলে) আঁকা যায়: বাম বাহু (L_1 − M), ডান বাহু (L_2 − M), এবং মাঝের শান্ট বাহু (+M)।'
        ]
      },
      {
        heading: 'Stored Energy in Coupled Coils & Ideal Transformer Reflected Impedance',
        body: 'কাপল্ড কয়েলের সঞ্চিত শক্তি থেকেই প্রমাণ হয় যে k কখনো ১-এর বড় হতে পারে না (অন্যথায় শক্তি ঋণাত্মক হতো!)। আর আদর্শ ট্রান্সফরমার হলো পারফেক্ট কাপলিং (k = 1, L → ∞) অবস্থায় কাজ করা একটি ইম্পিড্যান্স-ম্যাচিং যন্ত্র।',
        bullets: [
          'Total Stored Energy in Coupled Coils: দুটি কয়েলে কারেন্ট i_1 ও i_2 প্রবাহিত হলে মোট সঞ্চিত চৌম্বক শক্তি: **W = ==[[1|2]] L_1 i_1^2 + [[1|2]] L_2 i_2^2 ± M i_1 i_2==**। (উভয় কারেন্ট ডটে ঢুকলে বা বের হলে **+M**, বিপরীত হলে **−M**)। যেহেতু প্যাসিভ কয়েলের শক্তি W ≥ 0 হতেই হবে, তাই M ≤ √(L_1 L_2) ⇒ **k ≤ 1** প্রমাণিত হয়!',
          'Ideal Transformer-এর ৪টি বৈশিষ্ট্য: (১) কোরের পারমিয়াবিলিটি μ → ∞ (শূন্য ম্যাগনেটাইজিং কারেন্ট); (২) পারফেক্ট কাপলিং k = 1 (লিকেজ ফ্লাক্স শূন্য); (৩) উইন্ডিং রোধ R_1 = R_2 = 0; (৪) কোর লস (হিস্টেরেসিস ও এডি) শূন্য ⇒ দক্ষতা **100%** (P_in = P_out)!',
          'Turns Ratio (a = [[N_1|N_2]] বা n = [[N_2|N_1]]): আমরা B.L. Theraja ও পাওয়ার সিস্টেমের স্ট্যান্ডার্ড **a = [[N_1|N_2]]** ব্যবহার করলে: ভোল্টেজ অনুপাত **[[V_1|V_2]] = [[N_1|N_2]] = a**, এবং কারেন্ট অনুপাত **[[I_1|I_2]] = [[N_2|N_1]] = [[1|a]]** (অর্থাৎ V_1 I_1 = V_2 I_2, পাওয়ার ধ্রুবক!)।',
          'Reflected Impedance (প্রাইমারিতে প্রতিফলিত লোড ইম্পিড্যান্স — নিশ্চিত প্রশ্ন!): সেকেন্ডারিতে Z_L লোড যুক্ত থাকলে প্রাইমারি থেকে তাকালে তুল্য ইনপুট ইম্পিড্যান্স **Z_in = [[V_1|I_1]] = [[a V_2|I_2 / a]] = ==a^2 Z_L = ([[N_1|N_2]])^2 Z_L==**!',
          'Impedance Matching (Maximum Power Transfer via Transformer): যদি সোর্স রোধ R_s এবং লোড রোধ R_L অসমান হয় (যেমন 100 Ω অ্যামপ্লিফায়ার ও 4 Ω স্পিকার), তবে একটি আদর্শ ট্রান্সফরমার বসিয়ে **a^2 R_L = R_s ⇒ a = ==√([[R_s|R_L]])==** নির্ধারণ করলে ১০০% Maximum Power Transfer অর্জিত হয়!'
        ]
      }
    ],
    tables: [
      {
        title: 'Resistor (R) vs. Capacitor (C) vs. Inductor (L) — Complete Circuit Duality Table',
        headers: ['Property / Behavior', 'Resistor (R)', 'Capacitor (C)', 'Inductor (L)'],
        rows: [
          ['Voltage–Current Law', 'v = i R', 'i = C (dv/dt)', 'v = L (di/dt)'],
          ['Integral Relation', 'i = v / R', 'v = (1/C) ∫i dt + v(0)', 'i = (1/L) ∫v dt + i(0)'],
          ['Energy Stored / Dissipated', 'Dissipates P = I²R (Heat)', 'Stores W = (1/2) C V² (E-field)', 'Stores W = (1/2) L I² (B-field)'],
          ['Steady-State DC Behavior', 'Constant R', 'OPEN CIRCUIT (i = 0)', 'SHORT CIRCUIT (v = 0)'],
          ['Cannot Change Instantly', 'Both v & i can jump', 'Voltage v_C (0⁺ = 0⁻)', 'Current i_L (0⁺ = 0⁻)'],
          ['Series Combination', 'R_eq = R₁ + R₂', '1/C_eq = 1/C₁ + 1/C₂', 'L_eq = L₁ + L₂ (uncoupled)'],
          ['Parallel Combination', '1/R_eq = 1/R₁ + 1/R₂', 'C_eq = C₁ + C₂', '1/L_eq = 1/L₁ + 1/L₂ (uncoupled)'],
          ['Series Division Rule', 'V₁ = V × R₁/(R₁+R₂)', 'V₁ = V × C₂/(C₁+C₂) [Opposite!]', 'V₁ = V × L₁/(L₁+L₂)'],
          ['Average Power in Pure AC', 'P = V_rms I_rms (Active)', 'P_avg = 0 W (Reactive Q_C)', 'P_avg = 0 W (Reactive Q_L)'],
          ['Physical Geometry Formula', 'R = ρ l / A', 'C = ε₀ ε_r A / d', 'L = μ₀ μ_r N² A / l']
        ]
      },
      {
        title: 'Electric Circuit vs. Magnetic Circuit — Complete Analogy & Key Differences',
        headers: ['Electric Circuit Quantity', 'Electric Formula / Unit', 'Magnetic Circuit Analog', 'Magnetic Formula / Unit'],
        rows: [
          ['Electromotive Force (EMF)', 'E (Volt, V)', 'Magnetomotive Force (MMF)', 'F = N I (Ampere-Turn, AT)'],
          ['Electric Current', 'I (Ampere, A)', 'Magnetic Flux', 'Φ (Weber, Wb)'],
          ['Resistance', 'R = ρ l / A (Ω)', 'Reluctance', 'S = l / (μ₀ μ_r A) (AT/Wb or H⁻¹)'],
          ['Conductance', 'G = 1/R (Siemens, S)', 'Permeance', 'P = 1/S (Wb/AT or Henry, H)'],
          ['Ohm’s Law', 'I = E / R', 'Hopkinson’s Law', 'Φ = MMF / S = N I / S'],
          ['Current Density', 'J = I / A (A/m²)', 'Magnetic Flux Density', 'B = Φ / A (Tesla, Wb/m²)'],
          ['Electric Field Intensity', 'E_field = V / l (V/m)', 'Magnetic Field Intensity', 'H = N I / l (AT/m)'],
          ['Conductivity (σ)', 'J = σ E_field (S/m)', 'Permeability (μ = μ₀ μ_r)', 'B = μ H (H/m); μ₀ = 4π×10⁻⁷'],
          ['Power Dissipation (DC)', 'Continuous I²R heat loss', 'DC Flux Maintenance', 'ZERO core loss once DC Φ is set!'],
          ['Insulator Existence', 'Perfect insulators exist (air)', 'Magnetic Insulator', 'NO true magnetic insulator (leakage exists)']
        ]
      },
      {
        title: 'Magnetically Coupled Coils & Ideal Transformer Quick Formula Table',
        headers: ['Configuration / Quantity', 'Formula', 'Condition / Sign Rule', 'Exam Tip / Frequency'],
        rows: [
          ['Mutual Inductance (M)', 'M = k √(L₁ L₂)', '0 ≤ k ≤ 1 (k = 1 perfect)', 'If L₁=4H, L₂=9H, k=0.5 → M = 3H'],
          ['Series Aiding', 'L_eq = L₁ + L₂ + 2M', 'Current enters BOTH dots (or leaves both)', 'Always largest equivalent L'],
          ['Series Opposing', 'L_eq = L₁ + L₂ − 2M', 'Enters 1 dot, leaves other dot', 'M = (L_aid − L_opp) / 4 shortcut!'],
          ['Parallel Aiding', 'L_eq = (L₁L₂ − M²) / (L₁ + L₂ − 2M)', 'Both dots at same top node', 'Note MINUS 2M in denominator!'],
          ['Parallel Opposing', 'L_eq = (L₁L₂ − M²) / (L₁ + L₂ + 2M)', 'One dot top, one dot bottom', 'Note PLUS 2M in denominator!'],
          ['Coupled Stored Energy', 'W = ½L₁i₁² + ½L₂i₂² ± M i₁ i₂', '+M if both enter/leave dots', 'W ≥ 0 proves k ≤ 1 strictly'],
          ['Ideal Transformer Ratios', 'V₁/V₂ = N₁/N₂ = a; I₁/I₂ = 1/a', '100% efficient: V₁I₁ = V₂I₂', 'Dot rule: V₁/V₂ negative if dots flipped'],
          ['Reflected Impedance', 'Z_in = a² Z_L = (N₁/N₂)² Z_L', 'For MPT: a = √(R_s / R_L)', 'Step-down (a>1) boosts Z_in by a²!']
        ]
      }
    ],
    formulas: [
      'Capacitor Laws: i = C [[dv|dt]] | W_C = [[1|2]] C V^2 = [[Q^2|2C]] | Series VDR: V_1 = V × [[C_2|C_1 + C_2]]',
      'Capacitor Charge Sharing & Energy Loss: V_f = [[C_1 V_1 + C_2 V_2|C_1 + C_2]] | ΔW_loss = ==[[1|2]] [[C_1 C_2|C_1 + C_2]] (V_1 − V_2)^2==',
      'Inductor Laws: v = L [[di|dt]] | W_L = [[1|2]] L I^2 | L = [[μ_0 μ_r N^2 A|l]] | Steady-State DC: C = Open, L = Short',
      'Magnetic Circuit (Hopkinson’s Law): MMF = N I = Φ S | S = [[l|μ_0 μ_r A]] | B = [[Φ|A]] = μ_0 μ_r H | H = [[N I|l]]',
      'Composite Core with Air Gap: N I = H_i l_i + H_g l_g = [[B|μ_0]] ([[l_i|μ_r]] + l_g)  [μ_0 = 4π × 10^-7 H/m]',
      'Core Losses (AC): Hysteresis P_h = η_h B_m^1.6 f V | Eddy Current P_e = K_e B_m^2 f^2 t^2 V',
      'Mutual Inductance & Coupling: M = ==k √(L_1 L_2)== (0 ≤ k ≤ 1) | From tests: M = ==[[L_aid − L_opp|4]]==',
      'Series Coupled Inductors: L_aid = L_1 + L_2 + 2M | L_opp = L_1 + L_2 − 2M',
      'Parallel Coupled Inductors: L_par(aid) = [[L_1 L_2 − M^2|L_1 + L_2 − 2M]] | L_par(opp) = [[L_1 L_2 − M^2|L_1 + L_2 + 2M]]',
      'Coupled Energy & Ideal Transformer: W = [[1|2]] L_1 i_1^2 + [[1|2]] L_2 i_2^2 ± M i_1 i_2 | Z_in = ==a^2 Z_L== (a = [[N_1|N_2]])'
    ],
    workedExamples: [
      {
        title: 'Capacitor Charge Sharing & Energy Dissipation (BUET / PGCB Favorite)',
        problem: 'A 6 μF capacitor charged to 100 V is disconnected from the supply and connected in parallel across an uncharged 4 μF capacitor. Determine: (a) final common voltage V_f, (b) initial stored energy W_i, (c) final stored energy W_f, and (d) energy lost during charge sharing.',
        steps: `Given Data:
C_1 = 6 μF, V_1 = 100 V
C_2 = 4 μF, V_2 = 0 V (uncharged)

Step 1 (চার্জ সংরক্ষণ নীতি দিয়ে সাধারণ ভোল্টেজ V_f নির্ণয়):
Total charge Q_total = C_1 V_1 + C_2 V_2
= (6 × 10^-6 × 100) + 0 = ==600 μC==
Parallel total capacitance: C_total = C_1 + C_2 = 6 + 4 = ==10 μF==
Formula: V_f = [[Q_total|C_total]]
V_f = [[600 μC|10 μF]] = ==60 V==

Step 2 (প্রাথমিক ও চূড়ান্ত সঞ্চিত শক্তি নির্ণয়):
Formula: W = [[1|2]] C V^2
Initial Energy: W_i = [[1|2]] × (6 × 10^-6) × 100^2
= 3 × 10^-6 × 10,000 = ==30 mJ (0.030 J)==

Final Energy: W_f = [[1|2]] × (10 × 10^-6) × 60^2
= 5 × 10^-6 × 3,600 = ==18 mJ (0.018 J)==

Step 3 (অপচয়িত শক্তি ΔW নির্ণয় ও ডাইরেক্ট সূত্র দিয়ে যাচাই):
ΔW_loss = W_i − W_f = 30 − 18 = ==12 mJ (0.012 J)== (অর্থাৎ মোট শক্তির 40% তাপ ও স্পার্ক রূপে নষ্ট হয়েছে!)
Verification by Formula:
ΔW_loss = [[1|2]] × [[C_1 C_2|C_1 + C_2]] (V_1 − V_2)^2
= [[1|2]] × [[6 × 4|6 + 4]] × 10^-6 × (100 − 0)^2
= [[1|2]] × 2.4 × 10^-6 × 10,000 = 12 mJ ✓

Answer: V_f = ==60 V== | W_i = ==30 mJ== | W_f = ==18 mJ== | Energy Lost ΔW = ==12 mJ==`,
        shortcut: 'আদর্শ শূন্য-রোধের তারেও এই ΔW = 12 mJ শক্তি তড়িৎ-চৌম্বকীয় বিকিরণ (EM Radiation) ও স্পার্ক রূপে নষ্ট হবেই — চার্জ সংরক্ষিত থাকে, কিন্তু শক্তি সংরক্ষিত থাকে না!'
      },
      {
        title: 'DC Steady-State RLC Network — Stored Energy in Inductor & Capacitor',
        problem: 'A 24 V DC source feeds a 4 Ω series resistor connected to Node A. From Node A to ground, Branch 1 has a 6 Ω resistor in series with a 10 mH inductor, and Branch 2 has a 12 Ω resistor in parallel with a 50 μF capacitor. Under DC steady-state conditions, calculate the energy stored in the inductor and the capacitor.',
        steps: `Given Data:
V_s = 24 V DC, R_1 = 4 Ω
Branch 1: R_2 = 6 Ω in series with L = 10 mH
Branch 2: R_3 = 12 Ω in parallel with C = 50 μF

Step 1 (DC Steady-State প্রতিস্থাপন — Golden Rule):
• 10 mH ইনডাক্টর → **Short Circuit (0 Ω)**
• 50 μF ক্যাপাসিটর → **Open Circuit (∞ Ω)**

Step 2 (তুল্য রোধ, মোট কারেন্ট ও নোড ভোল্টেজ V_A নির্ণয়):
সমান্তরাল শাখা (6 Ω ∥ 12 Ω):
R_p = [[6 × 12|6 + 12]] = [[72|18]] = ==4 Ω==
মোট রোধ: R_eq = 4 + 4 = ==8 Ω==
মোট কারেন্ট: I_total = [[24|8]] = ==3 A==
নোড ভোল্টেজ: V_A = I_total × R_p = 3 × 4 = ==12 V==

Step 3 (ইনডাক্টর কারেন্ট I_L ও ক্যাপাসিটর ভোল্টেজ V_C নির্ণয়):
I_L (6 Ω শাখা দিয়ে) = [[V_A|6]] = [[12|6]] = ==2 A==
V_C (12 Ω-এর সমান্তরালে) = V_A = ==12 V==

Step 4 (সঞ্চিত শক্তি W_L ও W_C নির্ণয়):
W_L = [[1|2]] L I_L^2 = [[1|2]] × (10 × 10^-3) × 2^2
= 5 × 10^-3 × 4 = ==20 mJ==

W_C = [[1|2]] C V_C^2 = [[1|2]] × (50 × 10^-6) × 12^2
= 25 × 10^-6 × 144 = ==3.6 mJ==
Total Stored Energy = 20 + 3.6 = ==23.6 mJ==

Answer: I_L = ==2 A==, W_L = ==20 mJ==  |  V_C = ==12 V==, W_C = ==3.6 mJ==  |  W_total = ==23.6 mJ==`,
        shortcut: 'DC Steady State লেখা দেখলেই ১ সেকেন্ডে সব L-কে তার দিয়ে শর্ট এবং সব C-কে কাঁচি দিয়ে ওপেন করে ফেলুন — তারপর সাধারণ ওহমের সূত্র!'
      },
      {
        title: 'Composite Magnetic Circuit with Air Gap (B.L. Theraja Ch. 6 Benchmark)',
        problem: 'An iron ring of mean circumference l_i = 40 cm and cross-sectional area A = 5 cm² has a radial air gap of length l_g = 1 mm. The relative permeability of iron is μ_r = 800. Neglecting fringing and leakage, calculate the total MMF required and the exciting current in a 500-turn coil to establish a flux Φ = 0.5 mWb. (μ_0 = 4π × 10^-7 H/m)',
        steps: `Given Data:
l_i = 40 cm = 0.4 m, l_g = 1 mm = 1 × 10^-3 m
A = 5 cm² = 5 × 10^-4 m², μ_r = 800, N = 500 turns
Φ = 0.5 mWb = 5 × 10^-4 Wb, μ_0 = 4π × 10^-7 H/m

Step 1 (ফ্লাক্স ঘনত্ব B নির্ণয় — ফ্রিঞ্জিং উপেক্ষা করে কোর ও গ্যাপে সমান):
Formula: B = [[Φ|A]]
B = [[5 × 10^-4|5 × 10^-4]] = ==1.0 T (Wb/m^2)==

Step 2 (লোহার কোরের জন্য প্রয়োজনীয় MMF_i নির্ণয়):
Formula: MMF_i = H_i × l_i = [[B l_i|μ_0 μ_r]]
MMF_i = [[1.0 × 0.4|4π × 10^-7 × 800]]
= [[0.4|3.2π × 10^-4]] = [[1250|π]] = ==397.89 AT==

Step 3 (1 mm এয়ার গ্যাপের জন্য প্রয়োজনীয় MMF_g নির্ণয়):
Formula: MMF_g = H_g × l_g = [[B l_g|μ_0]]
MMF_g = [[1.0 × 10^-3|4π × 10^-7]]
= [[2500|π]] = ==795.77 AT==
Note: লক্ষ্য করুন! মাত্র 1 mm বাতাসের ফাঁকের জন্য 400 mm লোহার দ্বিগুণ MMF লাগছে!

Step 4 (মোট MMF এবং প্রয়োজনীয় কয়েল কারেন্ট I নির্ণয়):
MMF_total = MMF_i + MMF_g = 397.89 + 795.77 = ==1193.66 AT== (Exact: [[3750|π]] AT)
I = [[MMF_total|N]] = [[1193.66|500]] = ==2.387 A==

Answer: B = ==1.0 T== | MMF_total = ==1193.66 AT== | Exciting Current I = ==2.387 A==`,
        shortcut: 'কুইক ফর্মুলা: MMF_total = [[B|μ_0]] ([[l_i|μ_r]] + l_g) = [[1|4π×10^-7]] ([[0.4|800]] + 0.001) = [[0.0015|4π×10^-7]] = 1193.66 AT — এক লাইনেই বের হয়!'
      },
      {
        title: 'Magnetically Coupled Coils — Series/Parallel Aiding-Opposing & Stored Energy (Fig. 4.1)',
        problem: 'Two magnetically coupled coils have self-inductances L_1 = 4 H and L_2 = 9 H with coupling coefficient k = 0.5 (Fig. 4.1). Find: (a) mutual inductance M, (b) equivalent inductance for Series Aiding and Series Opposing, (c) equivalent inductance for Parallel Aiding, and (d) total stored energy when i_1 = 2 A and i_2 = 3 A both enter the dotted terminals.',
        diagram: 'fig-coupled-dot',
        diagramCaption: 'Fig. 4.1: Series Aiding (+2M) vs. Series Opposing (−2M) Coupled Coils (L₁ = 4 H, L₂ = 9 H, M = 3 H)',
        steps: `Given Data:
L_1 = 4 H, L_2 = 9 H, k = 0.5
i_1 = 2 A (entering dot), i_2 = 3 A (entering dot)

Step 1 (Mutual Inductance M নির্ণয়):
Formula: M = k √(L_1 L_2)
M = 0.5 × √(4 × 9) = 0.5 × 6 = ==3 H==

Step 2 (Series Aiding ও Series Opposing তুল্য ইনডাক্ট্যান্স):
Series Aiding: L_aid = L_1 + L_2 + 2M = 4 + 9 + 2(3) = ==19 H==
Series Opposing: L_opp = L_1 + L_2 − 2M = 4 + 9 − 2(3) = ==7 H==
Check: M = [[L_aid − L_opp|4]] = [[19 − 7|4]] = [[12|4]] = 3 H ✓

Step 3 (Parallel Aiding তুল্য ইনডাক্ট্যান্স):
Formula: L_par(aid) = [[L_1 L_2 − M^2|L_1 + L_2 − 2M]]
L_par(aid) = [[(4 × 9) − 3^2|4 + 9 − 2(3)]]
= [[36 − 9|13 − 6]] = [[27|7]] H = ==3.857 H==

Step 4 (উভয় কারেন্ট ডটে প্রবেশ করলে মোট সঞ্চিত শক্তি W):
যেহেতু উভয় কারেন্ট ডটে প্রবেশ করছে ⇒ চিহ্ন হবে +M!
Formula: W = [[1|2]] L_1 i_1^2 + [[1|2]] L_2 i_2^2 + M i_1 i_2
W = [[1|2]](4)(2^2) + [[1|2]](9)(3^2) + (3)(2)(3)
= 8 + 40.5 + 18 = ==66.5 J==

Answer: (a) M = ==3 H== | (b) L_aid = ==19 H==, L_opp = ==7 H== | (c) L_par(aid) = ==3.857 H== | (d) W = ==66.5 J==`,
        shortcut: 'Parallel Aiding-এর হরে কখনোই +2M বসাবেন না — Aiding-এ হর ছোট হয় (L_1 + L_2 − 2M), ফলে সমান্তরাল তুল্য ইনডাক্ট্যান্স বড় হয়!'
      },
      {
        title: 'Ideal Transformer Reflected Impedance & Maximum Power Transfer Matching',
        problem: 'An AC/audio source of 120 V (rms) with internal resistance R_s = 100 Ω is connected to a 4 Ω speaker load through an ideal transformer. Determine: (a) the required turns ratio a = N_1 / N_2 for Maximum Power Transfer, (b) primary current I_1, secondary current I_2 and load voltage V_2, and (c) maximum power delivered to the 4 Ω speaker.',
        steps: `Given Data:
V_s = 120 V, R_s = 100 Ω, R_L = 4 Ω (Ideal Transformer, η = 100%)

Step 1 (Impedance Matching শর্ত দিয়ে Turns Ratio a = N_1 / N_2 নির্ণয়):
Formula: Z_in = a^2 R_L
Maximum Power Transfer-এর জন্য: Z_in = R_s
a^2 × 4 = 100
a^2 = [[100|4]] = 25
∴ a = √25 = ==5== (অর্থাৎ 5 : 1 Step-Down Transformer!)

Step 2 (প্রাইমারি ও সেকেন্ডারি কারেন্ট এবং লোড ভোল্টেজ নির্ণয়):
প্রাইমারি লুপে মোট রোধ = R_s + Z_in = 100 + 100 = 200 Ω
Primary Current: I_1 = [[120|200]] = ==0.6 A==
Primary Voltage: V_1 = I_1 × Z_in = 0.6 × 100 = ==60 V==
Secondary Voltage: V_2 = [[V_1|a]] = [[60|5]] = ==12 V==
Secondary Current: I_2 = a × I_1 = 5 × 0.6 = ==3 A==
Verification: I_2 = [[V_2|R_L]] = [[12|4]] = 3 A ✓

Step 3 (4 Ω স্পিকারে স্থানান্তরিত সর্বোচ্চ ক্ষমতা P_max):
P_max = I_2^2 × R_L = 3^2 × 4 = 9 × 4 = ==36 W==
Check by MPT formula: P_max = [[V_s^2|4 R_s]] = [[120^2|4 × 100]] = [[14,400|400]] = 36 W ✓
Note: ট্রান্সফরমার ছাড়া সরাসরি 4 Ω জুড়লে ক্ষমতা হতো মাত্র (120/104)^2 × 4 = 5.33 W — ট্রান্সফরমার ক্ষমতা প্রায় ৭ গুণ বাড়িয়ে দিয়েছে!

Answer: (a) a = ==5 (5:1)== | (b) I_1 = ==0.6 A==, I_2 = ==3 A==, V_2 = ==12 V== | (c) P_max = ==36 W==`,
        shortcut: 'ইম্পিড্যান্স ম্যাচিং ট্রান্সফরমারের শর্টকাট: a = √([[R_s|R_L]]) = √([[100|4]]) = 5!'
      }
    ],
    setterTraps: [
      'Trap 1 — ক্যাপাসিটরের সিরিজ ভোল্টেজ ডিভিশনে নিজস্ব C উপরে বসানো: সিরিজে চার্জ Q সমান থাকে বলে V = Q/C ⇒ V ∝ 1/C! অর্থাৎ ছোট ক্যাপাসিটরের আড়াআড়িতে বেশি ভোল্টেজ ড্রপ হয় (V₁ = V × C₂/(C₁+C₂))!',
      'Trap 2 — চার্জ শেয়ারিংয়ে শক্তি সংরক্ষিত ধরে নেওয়া: দুটি ভিন্ন ভোল্টেজের ক্যাপাসিটর সমান্তরালে জুড়লে চার্জ (Q) সংরক্ষিত থাকে, কিন্তু শক্তি (W) কখনোই সংরক্ষিত থাকে না — ΔW = ½ [C₁C₂/(C₁+C₂)] (V₁−V₂)² অপচয় হয়!',
      'Trap 3 — Parallel Aiding Coupled Coils-এ হরে +2M লেখা: Series Aiding-এ +2M হয়, কিন্তু Parallel Aiding-এ হর হলো (L₁ + L₂ − 2M)! চিহ্ন উল্টো বসালে উত্তর পুরো বদলে যায়।',
      'Trap 4 — মিউচুয়াল ইনডাক্ট্যান্স M > √(L₁ L₂) থাকা: কোনো প্রশ্নে যদি k > 1 আসে, তবে বুঝবেন ডেটা ভৌতভাবে অসম্ভব (শক্তি ঋণাত্মক হয়ে যেত!)। সর্বোচ্চ সম্ভব M = √(L₁ L₂)।',
      'Trap 5 — এয়ার গ্যাপে μ_r = 800 বসিয়ে দেওয়া: লোহার কোরে μ_r থাকে, কিন্তু এয়ার গ্যাপে সর্বদা μ_r = 1 (শুধু μ₀ = 4π×10⁻⁷)!',
      'Trap 6 — ইম্পিড্যান্স রিফ্লেকশনে a এর বদলে a² না করা: প্রাইমারিতে প্রতিফলিত ইম্পিড্যান্স Z_in = a² Z_L (ভুলেও a Z_L নয়!), যেখানে a = N₁/N₂।'
    ],
    uncommonFramework: 'BCS Technical EEE 200 Written-এ Chapter 4-এর অঙ্কগুলো সবচেয়ে স্কোরিং: (১) DC Steady-State অঙ্কে শুরুতেই বড় অক্ষরে লিখুন "At DC Steady State: Capacitor = Open Circuit, Inductor = Short Circuit" এবং সরলীকৃত রোধ সার্কিটটি আঁকুন; (২) ম্যাগনেটিক সার্কিটে প্রথমেই সব একক SI-তে রূপান্তর করুন (cm → 10⁻² m, mm → 10⁻³ m, cm² → 10⁻⁴ m², mWb → 10⁻³ Wb) — ৯০% ছাত্র একক রূপান্তরেই ভুল করে!; (৩) Coupled Coils-এ প্রতিটি কয়েলে ডট চিহ্ন ও কারেন্টের দিক এঁকে স্পষ্টভাবে লিখুন "Entering both dots ⇒ Aiding (+2M)" অথবা "One entering, one leaving ⇒ Opposing (−2M)"।',
    mcqs: [
      { q: 'Under DC steady-state conditions, an ideal capacitor and an ideal inductor behave respectively as:', options: ['Short circuit and Open circuit', 'Open circuit and Short circuit', 'Both Short circuits', 'Both Open circuits'], ans: 1, examTag: 'BCS Tech / PGCB AE', tag: 'BCS Tech / PGCB AE', exp: 'Rule:\nDC-তে dv/dt = 0 ⇒ i_C = 0 (==Open circuit==)\nDC-তে di/dt = 0 ⇒ v_L = 0 (==Short circuit==)' },
      { q: 'Two capacitors C_1 = 3 μF and C_2 = 6 μF are connected in SERIES across a 120 V DC supply. What is the voltage across the 3 μF capacitor?', options: ['40 V', '60 V', '80 V', '90 V'], ans: 2, examTag: 'BUET / BPDB Trap', tag: 'BUET / BPDB Trap', exp: 'Formula (Capacitor Series VDR — Opposite C on top!):\nV_1 = V × [[C_2|C_1 + C_2]]\n\nStep 1:\nV_1 = 120 × [[6|3 + 6]] = 120 × [[6|9]] = ==80 V==' },
      { q: 'A 6 μF capacitor charged to 100 V is connected in parallel with an uncharged 4 μF capacitor. What is the energy LOST in the process?', options: ['0 mJ', '12 mJ', '18 mJ', '30 mJ'], ans: 1, examTag: 'BUET / DESCO AE', tag: 'BUET / DESCO AE', exp: 'Formula:\nΔW = [[1|2]] × [[C_1 C_2|C_1 + C_2]] (V_1 − V_2)^2\n\nStep 1:\nΔW = [[1|2]] × [[24|10]] × 10^-6 × 100^2 = 1.2 × 10^-2 J = ==12 mJ==' },
      { q: 'Which physical quantity CANNOT change instantaneously in an ideal capacitor and an ideal inductor respectively?', options: ['Current in C, Voltage in L', 'Voltage in C, Current in L', 'Charge in L, Flux in C', 'Power in both'], ans: 1, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Rule:\n• Capacitor (i = C dv/dt): ==Voltage== হঠাৎ বদলাতে পারে না (v_C(0^+) = v_C(0^-))।\n• Inductor (v = L di/dt): ==Current== হঠাৎ বদলাতে পারে না (i_L(0^+) = i_L(0^-))।' },
      { q: 'A 20 mH inductor carries a steady DC current of 5 A. How much energy is stored in its magnetic field?', options: ['0.05 J', '0.25 J', '0.50 J', '2.5 J'], ans: 1, examTag: 'DPDC / WZPDCL AE', tag: 'DPDC / WZPDCL AE', exp: 'Formula:\nW_L = [[1|2]] L I^2\n\nStep 1:\nW_L = [[1|2]] × (20 × 10^-3) × 5^2 = 0.01 × 25 = ==0.25 J==' },
      { q: 'What is the SI unit of Magnetic Reluctance (S)?', options: ['Weber / Ampere-turn', 'Ampere-turn / Weber (or H⁻¹)', 'Tesla / meter', 'Henry'], ans: 1, examTag: 'BCS Tech / BPDB AE', tag: 'BCS Tech / BPDB AE', exp: 'Formula:\nS = [[MMF|Φ]] ⇒ Unit = ==Ampere-turn / Weber (AT/Wb বা H^-1)==।\nNote: Permeance (1/S)-এর একক হলো Wb/AT বা Henry (H)!' },
      { q: 'In a magnetic circuit, what is the exact electrical analog of Reluctance (S) and Flux (Φ) respectively?', options: ['Conductance and Voltage', 'Resistance and Current', 'Capacitance and Charge', 'Inductance and EMF'], ans: 1, examTag: 'PGCB / NESCO AE', tag: 'PGCB / NESCO AE', exp: 'Analogy:\n• MMF ↔ EMF\n• Reluctance (S) ↔ ==Resistance (R)==\n• Flux (Φ) ↔ ==Current (I)==' },
      { q: 'If the thickness (t) of silicon steel laminations in a transformer core is halved, the Eddy Current Loss (P_e) changes by a factor of:', options: ['1/2', '1/4', '1/8', '2'], ans: 1, examTag: 'BUET / PGCB AE', tag: 'BUET / PGCB AE', exp: 'Formula (Eddy Current Loss):\nP_e ∝ B_m^2 f^2 t^2\n\nStep 1:\nt_new = [[t|2]] ⇒ P_e(new) = ([[1|2]])^2 P_e = ==[[1|4]] P_e==' },
      { q: 'If the frequency of a magnetic core is doubled while keeping maximum flux density B_m constant, how do Hysteresis Loss (P_h) and Eddy Current Loss (P_e) change?', options: ['Both double', 'P_h doubles and P_e quadruples (4×)', 'P_h quadruples and P_e doubles', 'Both remain constant'], ans: 1, examTag: 'BCS Tech / BPDB AE', tag: 'BCS Tech / BPDB AE', exp: 'Formulas (at constant B_m):\n• P_h ∝ f ⇒ f দ্বিগুণ হলে P_h ==2× (doubles)==\n• P_e ∝ f^2 ⇒ f দ্বিগুণ হলে P_e ==4× (quadruples)==' },
      { q: 'Two coils have L_1 = 4 H, L_2 = 9 H and coupling coefficient k = 0.5. What is their mutual inductance M?', options: ['1.5 H', '3 H', '6 H', '18 H'], ans: 1, examTag: 'DESCO / Sadiku', tag: 'DESCO / Sadiku', exp: 'Formula:\nM = k √(L_1 L_2)\n\nStep 1:\nM = 0.5 × √(4 × 9) = 0.5 × 6 = ==3 H==' },
      { q: 'Two coupled coils give L_eq = 24 H in Series Aiding and L_eq = 8 H in Series Opposing. What is the mutual inductance M between them?', options: ['4 H', '8 H', '16 H', '2 H'], ans: 0, examTag: 'BUET / Petrobangla AE', tag: 'BUET / Petrobangla AE', exp: 'Formula:\nL_aid − L_opp = 4 M ⇒ M = [[L_aid − L_opp|4]]\n\nStep 1:\nM = [[24 − 8|4]] = [[16|4]] = ==4 H==' },
      { q: 'What is the equivalent inductance of L_1 = 4 H, L_2 = 9 H, M = 3 H connected in PARALLEL AIDING?', options: ['1.42 H', '3.86 H (27/7 H)', '2.77 H', '7 H'], ans: 1, examTag: 'BUET / Sadiku Trap', tag: 'BUET / Sadiku Trap', exp: 'Formula (Parallel Aiding — MINUS 2M in denominator!):\nL_eq = [[L_1 L_2 − M^2|L_1 + L_2 − 2M]]\n\nStep 1:\nL_eq = [[36 − 9|4 + 9 − 6]] = [[27|7]] H = ==3.86 H==' },
      { q: 'Why does the coefficient of coupling k ALWAYS satisfy 0 ≤ k ≤ 1 for passive coupled coils?', options: ['Because voltage cannot exceed 1 V', 'Because total stored magnetic energy W must be non-negative (W ≥ 0)', 'Because resistance is positive', 'Because frequency is finite'], ans: 1, examTag: 'BCS Tech EEE Written', tag: 'BCS Tech EEE Written', exp: 'Concept:\nW = [[1|2]] L_1 i_1^2 + [[1|2]] L_2 i_2^2 − M i_1 i_2 ≥ 0 হতে হলে ডিসক্রিমিন্যান্ট শর্ত অনুযায়ী M ≤ √(L_1 L_2) ⇒ ==0 ≤ k ≤ 1== হতেই হবে!' },
      { q: 'An ideal transformer has turns ratio a = N_1 / N_2 = 5 (step-down). If a 4 Ω resistor is connected across the secondary, what is the reflected resistance seen from the primary?', options: ['20 Ω', '0.16 Ω', '100 Ω', '0.8 Ω'], ans: 2, examTag: 'PGCB / DPDC AE', tag: 'PGCB / DPDC AE', exp: 'Formula:\nZ_in = a^2 Z_L\n\nStep 1:\nZ_in = 5^2 × 4 = 25 × 4 = ==100 Ω==' },
      { q: 'To match a 900 Ω source to a 16 Ω speaker load for Maximum Power Transfer using an ideal transformer, what must be the turns ratio a = N_1 / N_2?', options: ['56.25', '7.5', '15', '3.75'], ans: 1, examTag: 'BUET / BREB AE', tag: 'BUET / BREB AE', exp: 'Formula:\na = √([[R_s|R_L]])\n\nStep 1:\na = √([[900|16]]) = [[30|4]] = ==7.5==' },
      { q: 'What is the effect of "Fringing" in an air gap of a magnetic circuit?', options: ['Decreases effective air-gap area and increases flux density B', 'Increases effective air-gap area and slightly decreases flux density B', 'Eliminates reluctance completely', 'Causes infinite hysteresis loss'], ans: 1, examTag: 'B.L. Theraja / BPDB AE', tag: 'B.L. Theraja / BPDB AE', exp: 'Concept:\nএয়ার গ্যাপে বলরেখাগুলো বাইরে ছড়িয়ে পড়ে (Bulging), ফলে কার্যকর ক্ষেত্রফল A_g বাড়ে এবং B = Φ/A_g কিছুটা কমে যায় (==Increases area, decreases B==)।' },
      { q: 'If the number of turns N of an air-core solenoid is DOUBLED while keeping length and cross-section constant, its self-inductance L becomes:', options: ['Half', 'Double', '4 times', '8 times'], ans: 2, examTag: 'DESCO / B.L. Theraja', tag: 'DESCO / B.L. Theraja', exp: 'Formula:\nL = [[μ_0 μ_r N^2 A|l]] ⇒ L ∝ N^2\n\nStep 1:\nN দ্বিগুণ হলে L = 2^2 = ==4 times== হয়!' },
      { q: 'Why is a freewheeling (flyback) diode connected in anti-parallel across an inductive DC relay coil?', options: ['To increase coil inductance', 'To provide a safe discharge path for inductor current and suppress high L(di/dt) voltage spikes', 'To convert DC to AC', 'To reduce steady-state coil resistance'], ans: 1, examTag: 'BUET / PGCB / Petrobangla', tag: 'BUET / PGCB / Petrobangla', exp: 'Concept:\nসুইচ হঠাৎ খুললে di/dt বিশাল ঋণাত্মক হয়ে ভয়াবহ ভোল্টেজ স্পাইক v = L(di/dt) তৈরি করে; ফ্রি-হুইলিং ডায়োড ইনডাক্টরের কারেন্টকে নিরাপদে প্রবাহিত হওয়ার পথ দিয়ে সুইচ/ট্রানজিস্টর রক্ষা করে।' },
      { q: 'Two coupled coils (L_1 = 2 H, L_2 = 8 H, M = 2 H) carry i_1 = 3 A entering the dot of L_1 and i_2 = 2 A LEAVING the dot of L_2. What is the total stored energy?', options: ['37 J', '13 J', '25 J', '49 J'], ans: 1, examTag: 'Sadiku / BUET AE', tag: 'Sadiku / BUET AE', exp: 'Rule:\nএকটিতে ডটে ঢুকছে, অন্যটিতে ডট থেকে বের হচ্ছে ⇒ চিহ্ন ==−M==!\n\nStep 1:\nW = [[1|2]](2)(3^2) + [[1|2]](8)(2^2) − (2)(3)(2)\n= 9 + 16 − 12 = ==13 J==' },
      { q: 'What is the value of permeability of free space (μ_0) in SI units?', options: ['8.854 × 10⁻¹² H/m', '4π × 10⁻⁷ H/m', '4π × 10⁻⁹ H/m', '1.257 × 10⁻⁴ H/m'], ans: 1, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Constant:\nশূন্য মাধ্যমের চৌম্বক প্রবেশ্যতা μ_0 = ==4π × 10^-7 H/m== (≈ 1.2566 × 10^-6 H/m)।\nNote: 8.854 × 10^-12 F/m হলো তড়িৎ ভেদ্যতা ε_0!' }
    ],
    written: [
      {
        q: 'Derive the general expression for energy lost ΔW when two capacitors C_1 (charged to V_1) and C_2 (charged to V_2) are connected in parallel. Apply it to find V_f and ΔW when a 4 μF capacitor charged to 100 V is connected across a 6 μF capacitor charged to 50 V.',
        marks: '10 Marks • BCS Tech EEE / BUET Written',
        framework: 'চার্জ সংরক্ষণ থেকে V_f ডেরিভেশন → প্রাথমিক শক্তি W_i ও চূড়ান্ত শক্তি W_f-এর বিয়োগফল → ΔW = ½ [C₁C₂/(C₁+C₂)](V₁−V₂)² প্রমাণ → গাণিতিক মান বসিয়ে সমাধান।',
        modelAnswer: `Part (a) — Derivation of Energy Loss ΔW:
Step 1 (চার্জ সংরক্ষণ নীতি থেকে সাধারণ ভোল্টেজ V_f):
Q_total = C_1 V_1 + C_2 V_2
C_total = C_1 + C_2
∴ V_f = [[C_1 V_1 + C_2 V_2|C_1 + C_2]]

Step 2 (প্রাথমিক ও চূড়ান্ত শক্তির পার্থক্য ΔW = W_i − W_f):
ΔW = [[1|2]] C_1 V_1^2 + [[1|2]] C_2 V_2^2 − [[1|2]] (C_1 + C_2) V_f^2
= [[1|2]] [ C_1 V_1^2 + C_2 V_2^2 − [[(C_1 V_1 + C_2 V_2)^2|C_1 + C_2]] ]
লসাগু (C_1 + C_2) নিয়ে সরলীকরণ করে:
Numerator = C_1^2 V_1^2 + C_1 C_2 V_1^2 + C_1 C_2 V_2^2 + C_2^2 V_2^2 − (C_1^2 V_1^2 + 2 C_1 C_2 V_1 V_2 + C_2^2 V_2^2)
= C_1 C_2 (V_1^2 − 2 V_1 V_2 + V_2^2) = C_1 C_2 (V_1 − V_2)^2
∴ ΔW = ==[[1|2]] × [[C_1 C_2|C_1 + C_2]] (V_1 − V_2)^2== (Proved!)

Part (b) — Numerical Solution:
Given Data: C_1 = 4 μF, V_1 = 100 V; C_2 = 6 μF, V_2 = 50 V

Step 1 (সাধারণ ভোল্টেজ V_f):
V_f = [[(4 × 100) + (6 × 50)|4 + 6]] = [[400 + 300|10]] = ==70 V==

Step 2 (শক্তি অপচয় ΔW):
ΔW = [[1|2]] × [[4 × 6|4 + 6]] × 10^-6 × (100 − 50)^2
= [[1|2]] × 2.4 × 10^-6 × 2500
= 1.2 × 2500 × 10^-6 = ==3.0 mJ (0.003 J)==
Check: W_i = 20 + 7.5 = 27.5 mJ; W_f = 0.5(10)(70^2) = 24.5 mJ ⇒ ΔW = 3.0 mJ ✓

Answer: V_f = ==70 V==  |  Energy Lost ΔW = ==3.0 mJ==`
      },
      {
        q: 'Draw a neat comparison between Electric Circuits and Magnetic Circuits (at least 5 analogies and 3 fundamental differences). Explain the physical significance of Hysteresis Loss and Eddy Current Loss and how engineers minimize them in power transformers.',
        marks: '8 Marks • BCS Tech EEE / BPDB / PGCB Written',
        framework: '৫টি সাদৃশ্য (Analogy) → ৩টি মৌলিক বৈসাদৃশ্য (Differences) → Steinmetz Hysteresis ও Eddy Current সূত্র + কমানোর ব্যবহারিক উপায় (CRGO Silicon Steel ও Lamination)।',
        modelAnswer: `Part (a) — 5 Key Analogies (Electric ↔ Magnetic):
1. EMF (V) ↔ MMF = N I (AT)
2. Current I (A) ↔ Flux Φ (Wb)
3. Resistance R = ρ l / A (Ω) ↔ Reluctance S = l / (μ_0 μ_r A) (AT/Wb)
4. Ohm’s Law I = E/R ↔ Hopkinson’s Law Φ = MMF/S
5. Conductivity σ ↔ Permeability μ = μ_0 μ_r

Part (b) — 3 Fundamental Differences:
1. Energy Dissipation: ডিসি ইলেকট্রিক সার্কিটে কারেন্ট বজায় রাখতে ক্রমাগত I^2 R তাপ নষ্ট হয়; কিন্তু ডিসি ম্যাগনেটিক সার্কিটে একবার ফ্লাক্স স্থাপিত হলে কোরে কোনো শক্তি অপচয় হয় না।
2. Actual Flow: ইলেকট্রিক কারেন্টে ইলেকট্রন ভৌতভাবে প্রবাহিত হয়; ম্যাগনেটিক ফ্লাক্স কেবল ক্ষেত্ররেখার স্থাপনা, কোনো কণা প্রবাহিত হয় না।
3. Insulator & Linearity: বিদ্যুতের প্রায় নিখুঁত অন্তরক আছে ও R ধ্রুবক থাকে; কিন্তু চৌম্বকের কোনো নিখুঁত অন্তরক নেই (বাতাসে লিকেজ হয়) এবং কোরের μ_r ফ্লাক্স ঘনত্ব B-এর ওপর নির্ভরশীল (নন-লিনিয়ার ও স্যাচুরেশন ঘটে)।

Part (c) — Core Losses & Minimization Techniques:
• Hysteresis Loss (P_h = η_h B_max^1.6 f V): পরিবর্তী চৌম্বক ক্ষেত্রে কোরের ডোমেইনগুলো বারবার পুনর্বিন্যস্ত হওয়ায় ঘর্ষণজনিত তাপ লস। কমানোর উপায়: সরু B-H লুপযুক্ত **CRGO Silicon Steel** ব্যবহার করা।
• Eddy Current Loss (P_e = K_e B_max^2 f^2 t^2 V): পরিবর্তী ফ্লাক্সে পরিবাহী কোরে আবিষ্ট ঘূর্ণি প্রবাহজনিত I^2 R লস। কমানোর উপায়: কঠিন লোহার বদলে পাতলা ভার্নিশ-অন্তরিত পাত (**Laminated Core**, পুরুত্ব t ≈ 0.35 mm) ব্যবহার করে পথের রোধ বাড়ানো (P_e ∝ t^2)!`
      },
      {
        q: 'An iron core of mean length l_i = 30 cm, cross-sectional area A = 4 cm², and μ_r = 1000 has a 2 mm air gap cut in it. A 400-turn coil is wound on the core. Neglecting fringing and leakage, calculate: (a) reluctance of iron S_i and air gap S_g, (b) total MMF needed to produce Φ = 0.4 mWb, and (c) required coil current I.',
        marks: '10 Marks • BCS Tech EEE / B.L. Theraja Ch. 6',
        framework: 'সকল ডেটা SI এককে রূপান্তর → S_i ও S_g আলাদাভাবে নির্ণয় → মোট রিলাকট্যান্স S_total → MMF = Φ × S_total এবং I = MMF / N।',
        modelAnswer: `Given Data (SI Units):
l_i = 0.3 m, l_g = 2 × 10^-3 m, A = 4 × 10^-4 m²
μ_r = 1000, μ_0 = 4π × 10^-7 H/m, N = 400 turns, Φ = 4 × 10^-4 Wb

Step 1 (লোহার কোরের রিলাকট্যান্স S_i নির্ণয়):
Formula: S_i = [[l_i|μ_0 μ_r A]]
S_i = [[0.3|(4π × 10^-7) × 1000 × (4 × 10^-4)]]
= [[0.3|1.6π × 10^-7]] = [[1.875 × 10^6|π]] = ==5.968 × 10^5 AT/Wb==

Step 2 (এয়ার গ্যাপের রিলাকট্যান্স S_g নির্ণয়):
Formula: S_g = [[l_g|μ_0 A]]
S_g = [[2 × 10^-3|(4π × 10^-7) × (4 × 10^-4)]]
= [[2 × 10^-3|1.6π × 10^-10]] = [[1.25 × 10^7|π]] = ==3.979 × 10^6 AT/Wb==

Step 3 (মোট রিলাকট্যান্স S_total ও মোট MMF নির্ণয়):
S_total = S_i + S_g = (0.5968 + 3.9789) × 10^6 = ==4.576 × 10^6 AT/Wb==
Formula: MMF = Φ × S_total
MMF = (4 × 10^-4) × (4.5757 × 10^6) = ==1830.28 AT== (Exact: [[5750|π]] AT)
Check via B = Φ/A = 1.0 T: MMF = [[1|4π×10^-7]] ([[0.3|1000]] + 0.002) = 1830.28 AT ✓

Step 4 (কয়েল কারেন্ট I নির্ণয়):
I = [[MMF|N]] = [[1830.28|400]] = ==4.576 A==

Answer: S_i = ==5.97 × 10^5 AT/Wb== | S_g = ==3.98 × 10^6 AT/Wb== | MMF = ==1830.3 AT== | I = ==4.58 A==`
      },
      {
        q: 'Derive the equivalent inductance formulas L_eq = L_1 + L_2 ± 2M for two magnetically coupled coils in series. Two coils of L_1 = 8 H and L_2 = 18 H give a total inductance of 38 H when connected in series aiding. Find: (a) mutual inductance M, (b) coupling coefficient k, (c) series opposing inductance, and (d) parallel aiding inductance.',
        marks: '10 Marks • BUET / PGCB / DESCO Written',
        diagram: 'fig-coupled-dot',
        diagramCaption: 'Fig. 4.1: Series Aiding (+2M) and Series Opposing (−2M) Dot Configuration',
        framework: 'প্রতিটি কয়েলের সেলফ ও মিউচুয়াল ভোল্টেজ সমীকরণ (v₁, v₂) → KVL যোগ করে v = L_eq(di/dt) থেকে L_eq = L₁ + L₂ ± 2M প্রমাণ → প্রদত্ত মান থেকে M, k, L_opp, L_par(aid) নির্ণয়।',
        modelAnswer: `Part (a) — Derivation of Series Coupled Inductance:
ধরা যাক L_1 ও L_2 শ্রেণিতে যুক্ত এবং উভয়ের মধ্য দিয়ে একই কারেন্ট i(t) প্রবাহিত হচ্ছে।
Step 1 (প্রতিটি কয়েলের আড়াআড়িতে মোট ভোল্টেজ):
v_1 = L_1 [[di|dt]] ± M [[di|dt]]
v_2 = L_2 [[di|dt]] ± M [[di|dt]]
(উভয় ডটে কারেন্ট প্রবেশ করলে +M, একটিতে ঢুকে অন্যটিতে বের হলে −M)

Step 2 (মোট ভোল্টেজ v = v_1 + v_2 এবং তুল্য সমীকরণ):
v = (L_1 + L_2 ± 2M) [[di|dt]] = L_eq [[di|dt]]
∴ ==L_eq = L_1 + L_2 ± 2M== (Proved!)

Part (b) — Numerical Solution:
Given Data: L_1 = 8 H, L_2 = 18 H, L_aid = 38 H

Step 1 (Mutual Inductance M):
L_1 + L_2 + 2M = 38
8 + 18 + 2M = 38
2M = 38 − 26 = 12
∴ M = ==6 H==

Step 2 (Coupling Coefficient k):
k = [[M|√(L_1 L_2)]] = [[6|√(8 × 18)]] = [[6|√144]] = [[6|12]] = ==0.5==

Step 3 (Series Opposing Inductance L_opp):
L_opp = L_1 + L_2 − 2M = 8 + 18 − 2(6) = ==14 H==

Step 4 (Parallel Aiding Inductance L_par(aid)):
L_par(aid) = [[L_1 L_2 − M^2|L_1 + L_2 − 2M]]
= [[(8 × 18) − 6^2|8 + 18 − 12]]
= [[144 − 36|14]] = [[108|14]] = [[54|7]] H = ==7.714 H==

Answer: M = ==6 H== | k = ==0.5== | L_opp = ==14 H== | L_par(aid) = ==7.714 H==`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
