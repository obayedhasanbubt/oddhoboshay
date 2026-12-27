// ⚙️ Electrical Machines — Part 1 (Chapters 1–4 | BCS Technical EEE 200 Written Paper II + BUET / PGCB / BPDB / DESCO / DPDC / BREB / NWPGCL / APSCL AE)
// Reference: B.L. Theraja (Vol. II, Ch. 26–32), Stephen J. Chapman (Electric Machinery Fundamentals), Fitzgerald & Kingsley (Electric Machinery)

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: DC Generators — Construction, Lap vs Wave Winding, EMF Equation, Armature Reaction, Commutation & Characteristics
  // =========================================================================
  {
    id: 'eee-mac-ch1-dc-generators',
    title: 'Chapter 1: DC Generators — Construction, Lap vs Wave Winding, EMF Equation, Armature Reaction, Commutation & Characteristics',
    textbook: 'B.L. Theraja (Vol. II, Ch. 26–28) • Stephen J. Chapman (Ch. 7) • Fitzgerald & Kingsley • BCS Technical EEE 200 Written & Power Sector AE',
    basicsBn: 'ডিসি জেনারেটর (DC Generator) হলো এমন একটি তড়িৎ-যান্ত্রিক শক্তি রূপান্তরকারী যন্ত্র (Electromechanical Energy Converter) যা ফ্যারাডের তড়িৎ-চৌম্বকীয় আবেশ সূত্র (Faraday’s Law of Electromagnetic Induction) কাজে লাগিয়ে যান্ত্রিক শক্তিকে সরাসরি একমুখী বৈদ্যুতিক শক্তিতে (DC) রূপান্তর করে। BCS Technical EEE 200 Written Paper II এবং BUET, PGCB, BPDB, DESCO, DPDC, BREB, NWPGCL ও APSCL Assistant Engineer পরীক্ষায় DC Generator-এর EMF সমীকরণ (E_g = ΦZNP / 60A), Lap বনাম Wave ওয়াইন্ডিং, Shunt/Series/Compound জেনারেটরের গাণিতিক সমস্যা, Self-Excitation-এর ৪টি শর্ত, Armature Reaction (AT_d ও AT_c), Commutation ও Parallel Operation থেকে প্রায় প্রতি বছরই সরাসরি ১০–২০ নম্বরের প্রশ্ন আসে। মনে রাখা জরুরি যে যেকোনো DC জেনারেটরের আর্মেচার কন্ডাক্টরে ভেতরে প্রকৃতপক্ষে AC ভোল্টেজ উৎপন্ন হয় এবং Commutator (যান্ত্রিক রেক্টিফায়ার) সেটিকে বাহ্যিক সার্কিটে একমুখী DC-তে পরিণত করে। এই অধ্যায়ে B.L. Theraja (Vol. II) ও Chapman-এর প্রতিটি কনসেপ্ট, ডেরিভেশন ও ধাপে ধাপে গাণিতিক সমাধান বাংলা-ইংরেজি হাইব্রিড ফরম্যাটে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Construction of a DC Machine — Yoke, Field Poles, Laminated Armature, Commutator & Carbon Brushes',
        body: 'একটি DC জেনারেটর এবং DC মোটরের বাহ্যিক ও অভ্যন্তরীণ গঠন (Construction) সম্পূর্ণ অভিন্ন — অর্থাৎ একই মেশিনকে প্রাইম মুভার দিয়ে ঘোরালে সেটি জেনারেটর এবং DC সাপ্লাই দিলে সেটি মোটর হিসেবে কাজ করে। প্রতিটি অংশের উপাদান (Material) ও কাজ থেকে Power Sector MCQ ও Written শর্ট-কোয়েশ্চেন আসে।',
        bullets: [
          'Yoke (বাইরের ফ্রেম): ছোট মেশিনে Cast Iron এবং বড় মেশিনে **Cast Steel বা Rolled Steel** (উচ্চ permeability, কম ওজন) দিয়ে তৈরি। এর দুটি কাজ: (১) সম্পূর্ণ মেশিনকে যান্ত্রিক সুরক্ষা ও সাপোর্ট দেওয়া, এবং (২) ফিল্ড পোল দ্বারা সৃষ্ট চৌম্বক ফ্লাক্সের জন্য নিম্ন-রিলাকট্যান্সের **রিটার্ন ম্যাগনেটিক পাথ** তৈরি করা।',
          'Field Poles (Pole Core & Pole Shoe): পাতলা অ্যানিলড স্টিল ল্যামিনেশন দিয়ে তৈরি (এডি কারেন্ট লস কমাতে)। Pole Shoe-এর দুটি বিশেষ কাজ: (১) এয়ার-গ্যাপের ক্ষেত্রফল বাড়িয়ে রিলাকট্যান্স কমিয়ে ফ্লাক্সকে সমানভাবে ছড়িয়ে দেওয়া, এবং (২) ফিল্ড কয়েলকে যান্ত্রিকভাবে ধরে রাখা।',
          'Armature Core (আর্মেচার কোর): উচ্চ-পারমিয়াবিলিটির **0.35 mm থেকে 0.5 mm পুরু ল্যামিনেটেড সিলিকন স্টিল (Silicon Steel)** শিট দিয়ে তৈরি (প্রতিটি শিট ভার্নিশ/অক্সাইড দিয়ে ইনসুলেটেড)। সিলিকন (~3–4%) হিস্টেরেসিস লস কমায় এবং ল্যামিনেশন এডি কারেন্ট লস (P_e ∝ t^2) মারাত্মকভাবে কমিয়ে দেয়। বাইরের পরিধিতে স্লট (Slots) কেটে তামার আর্মেচার কন্ডাক্টর বসানো হয়।',
          'Commutator (যান্ত্রিক রেক্টিফায়ার / Mechanical Rectifier): হার্ড-ড্রন কপার (Hard-drawn Copper) সেগমেন্ট দিয়ে তৈরি, যার প্রতিটি সেগমেন্টের মাঝে **Mica (অভ্র, ~0.8 mm)** ইনসুলেশন থাকে। জেনারেটরে এটি আর্মেচারে উৎপন্ন Alternating EMF-কে বাহ্যিক লোডে একমুখী DC-তে রূপান্তর করে (এবং মোটরে DC-কে আর্মেচারে AC-তে বদলে একমুখী টর্ক তৈরি করে)।',
          'Brushes & Brush Holders: সাধারণত **Carbon বা Graphite** (বড় লো-ভোল্টেজ হাই-কারেন্ট মেশিনে Copper-Graphite) দিয়ে তৈরি। কার্বন নরম ও স্ব-পিচ্ছিলকারক (Self-lubricating) হওয়ায় তামার কমিউটেটর ক্ষয় হয় না এবং উচ্চ কন্টাক্ট রোধের কারণে স্পার্কলেস কমিউটেশনে সহায়তা করে। প্রতি ব্রাশে ভোল্টেজ ড্রপ সাধারণত **1 V** (দুই ব্রাশে মোট V_brush = 2 V)।'
        ]
      },
      {
        heading: 'Armature Windings (Lap vs Wave) & Complete Derivation of DC Generator EMF Equation',
        body: 'আর্মেচার স্লটের কন্ডাক্টরগুলো কমিউটেটর সেগমেন্টের সাথে কীভাবে যুক্ত আছে তার ওপর ভিত্তি করে DC ওয়াইন্ডিং দুই প্রকার — Lap Winding এবং Wave Winding। এই দুটি ওয়াইন্ডিংয়ের সমান্তরাল পথ (A)-এর পার্থক্য থেকেই সরাসরি EMF সমীকরণ নির্ধারিত হয়।',
        bullets: [
          'Lap Winding (Parallel Winding): এতে সমান্তরাল পথের সংখ্যা পোল সংখ্যার সমান — অর্থাৎ **A = P**, এবং ব্রাশের সংখ্যাও P। বেশি সমান্তরাল পথ থাকায় মোট কারেন্ট অনেক শাখায় ভাগ হয়; তাই Lap Winding ব্যবহৃত হয় **Low Voltage, High Current** মেশিনে (যেমন ইলেক্ট্রোপ্লেটিং, ওয়েল্ডিং জেনারেটর)। অসম ফ্লাক্সজনিত সার্কুলেটিং কারেন্ট দূর করতে এতে **Equalizer Rings** ব্যবহৃত হয়।',
          'Wave Winding (Series Winding): পোল সংখ্যা P যাই হোক না কেন, এতে সমান্তরাল পথের সংখ্যা সর্বদা **A = 2**, এবং ন্যূনতম 2টি ব্রাশই যথেষ্ট। কন্ডাক্টরগুলো বেশি সংখ্যায় সিরিজে যুক্ত থাকায় উচ্চ ভোল্টেজ তৈরি হয়; তাই Wave Winding ব্যবহৃত হয় **High Voltage, Low Current** মেশিনে (যেমন 500–600 V ট্র্যাকশন/জেনারেটর)। যান্ত্রিক ভারসাম্যের জন্য এতে প্রয়োজনে **Dummy Coils** ব্যবহার করা হয়।',
          'EMF সমীকরণ প্রতিপাদন (Faraday’s Law): ধরা যাক পোল সংখ্যা = P, প্রতি পোল ফ্লাক্স = Φ (Wb), মোট আর্মেচার কন্ডাক্টর = Z, গতি = N (rpm), এবং সমান্তরাল পথ = A। এক ঘূর্ণনে (1 revolution) একটি কন্ডাক্টর মোট ফ্লাক্স কাটে dΦ = P Φ ওয়েবার। এক ঘূর্ণনে সময় লাগে dt = [[60|N]] সেকেন্ড।',
          'একটি কন্ডাক্টরে গড় আবিষ্ট EMF: ফ্যারাডের সূত্রানুসারে e_avg = [[dΦ|dt]] = [[P Φ|60 / N]] = [[Φ N P|60]] ভোল্ট।',
          'মোট উৎপন্ন EMF (E_g): যেহেতু Zটি কন্ডাক্টর Aটি সমান্তরাল পথে বিভক্ত, তাই প্রতিটি সমান্তরাল পথে সিরিজে যুক্ত কন্ডাক্টর সংখ্যা = [[Z|A]]। সুতরাং মোট EMF E_g = e_avg × [[Z|A]] = ==[[Φ Z N P|60 A]]== ভোল্ট! Lap-এর জন্য A = P ⇒ E_g = [[Φ Z N|60]] এবং Wave-এর জন্য A = 2 ⇒ E_g = [[Φ Z N P|120]]।'
        ]
      },
      {
        heading: 'Types of DC Generators — Equivalent Circuits, Current Relations & Voltage Equations',
        body: 'ফিল্ড ওয়াইন্ডিংয়ে এক্সাইটেশন (Excitation) কীভাবে দেওয়া হয় তার ওপর ভিত্তি করে DC জেনারেটর প্রধানত দুই শ্রেণির — Separately Excited এবং Self-Excited (Shunt, Series ও Compound)। নিচের সার্কিট ডায়াগ্রাম থেকে প্রতিটি শাখার KCL ও KVL সমীকরণ আয়ত্ত করা পরীক্ষার জন্য অপরিহার্য।',
        diagram: 'fig-dc-gen-types',
        diagramCaption: 'Fig. 1.1: DC Shunt Generator (I_a = I_L + I_sh) & DC Series Generator (I_a = I_se = I_L) Equivalent Circuits',
        bullets: [
          'Separately Excited DC Generator: ফিল্ড ওয়াইন্ডিং একটি আলাদা বাহ্যিক DC উৎস (ব্যাটারি/এক্সাইটার) থেকে উত্তেজিত হয়। এখানে I_a = I_L এবং E_g = V + I_a R_a + V_brush। আর্মেচার কারেন্টের ওপর ফিল্ড ফ্লাক্স নির্ভর করে না বলে এর ভোল্টেজ কন্ট্রোল অত্যন্ত নিখুঁত (Ward-Leonard সিস্টেমে ব্যবহৃত)।',
          'DC Shunt Generator: শান্ট ফিল্ড ওয়াইন্ডিংয়ে **চিকন তারের অনেকগুলো প্যাঁচ** থাকে যাতে রোধ R_sh অনেক বেশি হয় (50–250 Ω) এবং I_sh খুব কম (রেটেড কারেন্টের মাত্র 2–5%) হয়। এটি আর্মেচারের সমান্তরালে যুক্ত: I_sh = [[V|R_sh]], I_a = I_L + I_sh, এবং E_g = V + I_a R_a + V_brush। প্রায় স্থির ভোল্টেজ সরবরাহ করে (ব্যাটারি চার্জিং ও সাধারণ লাইটিং)।',
          'DC Series Generator: সিরিজ ফিল্ড ওয়াইন্ডিংয়ে **মোটা তারের অল্পসংখ্যক প্যাঁচ** থাকে যাতে রোধ R_se অত্যন্ত কম হয় (0.02–0.1 Ω) এবং এটি সম্পূর্ণ লোড কারেন্ট বহন করতে পারে। সমীকরণ: I_a = I_se = I_L, এবং E_g = V + I_a (R_a + R_se) + V_brush। লোড বাড়লে ভোল্টেজ বাড়ে বলে এটি DC ফিডার লাইনে **Series Booster** হিসেবে ব্যবহৃত হয়।',
          'Long-Shunt Compound Generator: শান্ট ফিল্ডটি আর্মেচার ও সিরিজ ফিল্ড উভয়ের সমান্তরালে যুক্ত। সমীকরণ: I_sh = [[V|R_sh]], I_a = I_se = I_L + I_sh, এবং E_g = V + I_a (R_a + R_se) + V_brush।',
          'Short-Shunt Compound Generator: শান্ট ফিল্ডটি কেবল আর্মেচারের সমান্তরালে যুক্ত। সিরিজ ফিল্ড দিয়ে কেবল লোড কারেন্ট I_L যায়। সমীকরণ: V_sh = V + I_L R_se, I_sh = [[V + I_L R_se|R_sh]], I_a = I_L + I_sh, এবং E_g = V + I_L R_se + I_a R_a + V_brush।',
          'Cumulative vs Differential Compound: যখন সিরিজ ফিল্ডের ফ্লাক্স শান্ট ফিল্ডকে **সাহায্য করে** (Φ_net = Φ_sh + Φ_se), তখন তাকে **Cumulative Compound** বলে (Over, Flat/Level ও Under-compound — সাধারণ পাওয়ার সাপ্লাই)। আর যখন সিরিজ ফ্লাক্স শান্ট ফ্লাক্সের **বিরোধিতা করে** (Φ_net = Φ_sh − Φ_se), তখন **Differential Compound** বলে — লোড বাড়লেই ভোল্টেজ দ্রুত পড়ে যায় বলে এটি **Arc Welding**-এ ব্যবহৃত হয়!'
        ]
      },
      {
        heading: 'Self-Excitation Mechanism, 4 Conditions for Voltage Build-Up, Critical Resistance (R_c) & Critical Speed (N_c)',
        body: 'কোনো বাহ্যিক ব্যাটারি ছাড়াই একটি Shunt জেনারেটর কীভাবে ০ ভোল্ট থেকে রেটেড ভোল্টেজে পৌঁছায় (Voltage Build-Up) এবং কোন ৪টি ত্রুটির যেকোনো একটি ঘটলে জেনারেটর একেবারেই ভোল্টেজ তুলতে ব্যর্থ হয় — তা BCS Technical Written-এর অন্যতম জনপ্রিয় প্রশ্ন।',
        bullets: [
          'Self-Excitation প্রক্রিয়া: শুরুতে পোলগুলোতে থাকা সামান্য **Residual Magnetism** (Φ_r)-এর কারণে ঘূর্ণায়মান আর্মেচারে ক্ষুদ্র ভোল্টেজ E_r (2–10 V) উৎপন্ন হয়। এই E_r শান্ট ফিল্ডে সামান্য কারেন্ট পাঠায়, যা ফ্লাক্স বাড়ায় → ফলে EMF আরও বাড়ে → আরও ফিল্ড কারেন্ট প্রবাহিত হয়। এই Cumulative প্রক্রিয়া চলতে থাকে যতক্ষণ না কোর স্যাচুরেটেড হয়ে **OCC কার্ভ এবং ফিল্ড রেজিস্ট্যান্স লাইন (V = I_f R_f)** পরস্পরকে ছেদ করে!',
          'শর্ত ১ — অবশিষ্ট চুম্বকত্ব (Residual Magnetism): ফিল্ড পোলে অবশ্যই সামান্য Residual Magnetism থাকতে হবে। না থাকলে বাইরে থেকে সাময়িকভাবে ব্যাটারি দিয়ে ফিল্ড চার্জ করতে হয় (যাকে **Flashing the Field** বলে)।',
          'শর্ত ২ — ফিল্ড কয়েলের সঠিক সংযোগ (Proper Field Polarity): ফিল্ড কারেন্টের সৃষ্ট ফ্লাক্স যেন অবশ্যই অবশিষ্ট চুম্বকত্বকে **সাহায্য (Aid)** করে, বিরোধিতা নয়! উল্টো সংযুক্ত হলে Residual Magnetism মুছে গিয়ে ভোল্টেজ শূন্য হয়ে যাবে (সমাধান: ফিল্ড টার্মিনাল অথবা ঘূর্ণনের দিক যেকোনো একটি উল্টে দেওয়া)।',
          'শর্ত ৩ — ফিল্ড রেজিস্ট্যান্স < ক্রিটিক্যাল রেজিস্ট্যান্স (R_sh < R_c): একটি নির্দিষ্ট গতিতে OCC-র সরলরৈখিক অংশে আঁকা স্পর্শকের (Tangent) ঢালই হলো **Critical Field Resistance (R_c)**। যদি R_sh > R_c হয়, তবে জেনারেটর কোনো ভোল্টেজ তৈরি করবে না!',
          'শর্ত ৪ — ঘূর্ণন গতি > ক্রিটিক্যাল গতি (N > N_c) ও লোড রোধ: একটি নির্দিষ্ট R_sh-এর জন্য যে ন্যূনতম গতিতে R_sh নিজেই OCC-র স্পর্শক হয়, তাকে **Critical Speed (N_c)** বলে; সম্পর্ক [[R_c2|R_c1]] = [[N_2|N_1]]। এছাড়া Shunt জেনারেটরকে **No-Load বা উচ্চ লোড রোধে (R_L > R_L,crit)** স্টার্ট করতে হয়; শর্ট সার্কিটে স্টার্ট করলে সব কারেন্ট লোডে চলে গিয়ে ফিল্ড কারেন্ট শূন্য হওয়ায় ভোল্টেজ উঠবে না।'
        ]
      },
      {
        heading: 'Armature Reaction (Cross & Demagnetizing AT/pole) & Commutation (Reactance Voltage, Interpoles)',
        body: 'জেনারেটরে লোড দিলে আর্মেচার কন্ডাক্টর দিয়ে কারেন্ট I_a প্রবাহিত হয় এবং নিজস্ব চৌম্বক ক্ষেত্র তৈরি করে — যা মূল ফিল্ড ফ্লাক্সকে বিকৃত ও দুর্বল করে দেয়। এটিই Armature Reaction। এর সাথে জড়িত স্পার্কিং ও Commutation সমস্যা থেকে প্রতি বছরই গাণিতিক ও তাত্ত্বিক প্রশ্ন আসে।',
        bullets: [
          'Armature Reaction-এর দুটি ক্ষতিকর প্রভাব: (১) **Cross-Magnetizing Effect** — মূল ফ্লাক্সকে ঘূর্ণনের দিকে টেনে বাঁকিয়ে (Distort) দেয়; জেনারেটরে **Trailing Pole Tip (TPT)**-এ ফ্লাক্স ঘনত্ব বেড়ে যায় এবং **Leading Pole Tip (LPT)**-এ কমে যায়। ফলে Magnetic Neutral Axis (MNA) ঘূর্ণনের দিকে θ_m কোণে সরে যায়। (২) **Demagnetizing Effect** — ব্রাশকে নতুন MNA-তে সরালে এবং TPT স্যাচুরেটেড হওয়ায় মোট কার্যকর ফ্লাক্স কমে গিয়ে উৎপন্ন EMF E_g কমে যায়।',
          'Demagnetizing ও Cross-Magnetizing AT/pole সূত্র: ব্রাশকে GNA থেকে θ_m যান্ত্রিক ডিগ্রি সরালে (যেখানে θ_e = [[P|2]] θ_m), প্রতি পোলে মোট আর্মেচার অ্যাম্পিয়ার-টার্ন AT_total/pole = [[Z I_c|2 P]] (এখানে I_c = [[I_a|A]])। এর মধ্যে **Demagnetizing AT_d/pole = Z I_c [[θ_m|360°]]** এবং **Cross-Magnetizing AT_c/pole = Z I_c ([[1|2 P]] − [[θ_m|360°]])**।',
          'Compensating Windings (কম্পেনসেটিং ওয়াইন্ডিং): বড় ভারী-লোডের মেশিনে পোল শু-র ভেতর স্লট কেটে এই ওয়াইন্ডিং বসানো হয় এবং আর্মেচারের সাথে **সিরিজে** যুক্ত করা হয় (বিপরীতমুখী কারেন্ট)। এটি পোল ফেসের নিচের Cross-Magnetizing ফ্লাক্স সম্পূর্ণ বাতিল করে ফ্ল্যাশওভার রোধ করে।',
          'Commutation & Reactance Voltage: একটি কয়েল ব্রাশের নিচ দিয়ে অতিক্রম করার ক্ষুদ্র সময় T_c (Commutation Period, ~1–2 ms)-এ তার কারেন্ট +I_c থেকে −I_c-এ (মোট পরিবর্তন 2 I_c) সম্পূর্ণ উল্টে যাওয়াকে **Commutation** বলে। এই দ্রুত কারেন্ট পরিবর্তনের ফলে কয়েলের ইন্ডাকট্যান্স L-এ স্ব-আবিষ্ট **Reactance Voltage E_r = L [[2 I_c|T_c]]** তৈরি হয় (সাইনুসয়েডাল হলে 1.11 × L [[2 I_c|T_c]]), যা কারেন্ট উল্টানোয় বাধা দিয়ে ব্রাশের ট্রেইলিং এজে তীব্র **Sparking** (Under-commutation) ঘটায়!',
          'Interpoles / Compoles (ইন্টারপোল): মূল পোলগুলোর মাঝখানে (Interpolar zone) বসানো ছোট পোল, যা আর্মেচারের সাথে **সিরিজে** যুক্ত থাকে। এর দুটি কাজ: (১) রিঅ্যাক্ট্যান্স ভোল্টেজ E_r-কে সম্পূর্ণ বাতিল করে স্পার্কলেস কমিউটেশন নিশ্চিত করা, এবং (২) ইন্টারপোলার জোনের ক্রস-ম্যাগনেটাইজিং ফ্লাক্স নষ্ট করা। **BUET ট্র্যাপ**: জেনারেটরে ইন্টারপোলের পোলারিটি ঘূর্ণনের দিকে **সামনের মূল পোলের মতো (Same as main pole AHEAD)**, আর মোটরে **পেছনের মূল পোলের মতো (Same as main pole BEHIND)**!'
        ]
      },
      {
        heading: 'Generator Characteristics (OCC, Internal, External), Voltage Regulation & Parallel Operation',
        body: 'বিভিন্ন লোড অবস্থায় DC জেনারেটরের টার্মিনাল ভোল্টেজের আচরণ বোঝার জন্য তিনটি প্রধান কার্ভ (Characteristics) আঁকা হয়। এছাড়া পাওয়ার স্টেশনে নির্ভরযোগ্যতা ও রক্ষণাবেক্ষণের জন্য একাধিক DC জেনারেটরকে সমান্তরালে (Parallel) চালানো হয়।',
        bullets: [
          '১. Open-Circuit Characteristic (OCC / Magnetization Curve): No-load ভোল্টেজ E_0 বনাম ফিল্ড কারেন্ট I_f (স্থির গতিতে)। শুরুতে সামান্য Residual EMF থেকে উঠে সরলরৈখিক হয় এবং পরে কোর স্যাচুরেশনের কারণে বেঁকে যায়।',
          '২. Internal (Total) Characteristic (E vs I_a): লোড অবস্থায় আর্মেচার রিঅ্যাকশনজনিত ভোল্টেজ ড্রপ বাদ দিয়ে প্রকৃত উৎপন্ন EMF E বনাম I_a। এটি OCC-র নিচে অবস্থান করে।',
          '৩. External Characteristic (V vs I_L): টার্মিনাল ভোল্টেজ V বনাম লোড কারেন্ট I_L। এটি Internal কার্ভ থেকে আরও নিচে থাকে কারণ এখানে আর্মেচার ওহমিক ড্রপ I_a R_a বাদ যায়। Shunt জেনারেটরের External কার্ভ সামান্য নিচের দিকে ঢালু (Drooping), এবং নির্দিষ্ট **Breakdown Current** এর পর কার্ভটি ঘুরে শূন্যের দিকে ফিরে আসে (স্ব-সুরক্ষামূলক — শর্ট-সার্কিটে বিপজ্জনক কারেন্ট ওঠে না!)।',
          'Voltage Regulation: %VR = [[V_NL − V_FL|V_FL]] × 100%। শান্ট জেনারেটরের VR ধনাত্মক (~5–10%), Flat-compound জেনারেটরের VR ≈ **0%**, এবং Over-compound জেনারেটরের VR **ঋণাত্মক (Negative)** হয় (লাইন ড্রপ পুষিয়ে দিতে ব্যবহৃত)।',
          'Parallel Operation শর্ত ও Equalizer Bar: দুটি DC জেনারেটর প্যারালালে যুক্ত করতে হলে তাদের **Polarity (+ থেকে +, − থেকে −)** এবং **No-Load Terminal Voltage** সমান হতে হবে। স্থিতিশীল লোড শেয়ারিংয়ের জন্য তাদের **Drooping External Characteristic** (যেমন Shunt জেনারেটর) থাকতে হয়। কিন্তু Over-compound বা Series জেনারেটরের Rising characteristic থাকায় প্যারালাল অপারেশন অস্থিতিশীল হয় — এটি স্থিতিশীল করতে দুটি জেনারেটরের সিরিজ ফিল্ডগুলোকে একটি মোটা কপার বার বা **Equalizer Bar** দিয়ে সমান্তরালে যুক্ত করা হয়!'
        ]
      }
    ],
    tables: [
      {
        title: 'Main Construction Parts of a DC Machine — Material, Core Function & Exam Highlight',
        headers: ['Part Name', 'Material Used', 'Primary Function', 'Key BCS / BUET Exam Point'],
        rows: [
          ['Yoke (Outer Frame)', 'Cast Iron (small) / Cast or Rolled Steel (large)', 'Mechanical protection & low-reluctance magnetic return path', 'Carries half of main pole flux (Φ/2); solid (un-laminated)'],
          ['Pole Core', 'Laminated Steel (annealed)', 'Holds field coils & carries main working flux Φ', 'Usually bolted or cast-welded to the yoke'],
          ['Pole Shoe', 'Laminated Silicon Steel', 'Spreads flux uniformly in air-gap & supports field coils', 'Laminated to reduce eddy-current loss from armature teeth'],
          ['Field Winding', 'Enamelled Copper Wire', 'Produces working MMF (N·I_f) to magnetize poles', 'Shunt: thin wire, many turns; Series: thick wire, few turns'],
          ['Armature Core', '0.35–0.5 mm Laminated Silicon Steel', 'Houses armature conductors & provides low-reluctance path', 'Silicon reduces hysteresis loss; laminations cut eddy loss (∝ t²)'],
          ['Armature Winding', 'Copper Conductors (Lap or Wave)', 'Site of EMF induction (Generator) & Torque (Motor)', 'AC voltage is ALWAYS induced inside armature conductors'],
          ['Commutator', 'Hard-drawn Copper segments + Mica (0.8 mm)', 'Mechanical rectifier (AC→DC in Gen; DC→AC in Motor)', 'Mica is undercut below copper surface to prevent brush bounce'],
          ['Brushes', 'Carbon / Graphite / Copper-Graphite', 'Collects current from rotating commutator to external circuit', 'High contact resistance aids commutation; ~1 V drop per brush'],
          ['Interpoles / Compoles', 'Solid or Laminated Steel + Thick Series Coil', 'Neutralizes reactance voltage E_r & interpolar cross-flux', 'Connected in SERIES with armature; Gen = ahead, Motor = behind']
        ]
      },
      {
        title: 'Lap Winding vs Wave Winding — Exhaustive Technical Comparison',
        headers: ['Parameter', 'Lap Winding (Parallel Winding)', 'Wave Winding (Series Winding)', 'Memory / Exam Shortcut'],
        rows: [
          ['Parallel Paths (A)', 'A = P (simplex); A = m·P (multiplex)', 'A = 2 (simplex); A = 2m (multiplex)', 'Lap → A = P; Wave → A = 2 (always!)'],
          ['Number of Brushes', 'Equal to number of poles (P)', 'Minimum 2 brushes (can use P for current)', 'Wave needs only 2 brushes even for 8 poles'],
          ['Conductor Current (I_c)', 'I_c = I_a / P (smaller per conductor)', 'I_c = I_a / 2 (higher per conductor)', 'Lap carries higher total armature current I_a'],
          ['Generated EMF (E_g)', 'E_g = ΦZN / 60 (lower EMF)', 'E_g = ΦZNP / 120 (higher EMF by P/2×)', 'For same Z, Φ, N: E_wave / E_lap = P / 2'],
          ['Voltage & Current Rating', 'Low Voltage, High Current', 'High Voltage, Low Current', 'Lap = Current king; Wave = Voltage king'],
          ['Coil End Connection', 'Connected to adjacent commutator bars', 'Connected to bars ~2 pole-pitches apart', 'Lap overlaps back; Wave progresses forward'],
          ['Equalizer Rings', 'Required (to eliminate circulating currents)', 'NOT required (all poles covered equally)', 'Equalizer rings = Lap ONLY!'],
          ['Dummy Coils', 'NOT required', 'Sometimes used for mechanical balance', 'Dummy coils = Wave ONLY (no electrical role)!'],
          ['Typical Applications', 'Electroplating, heavy current welding (>500 A)', '500–600 V traction motors, small HV generators', 'P = 2 makes Lap and Wave identical (A = 2)']
        ]
      },
      {
        title: 'Types of DC Generators — Circuit Equations, External Characteristics & Industrial Uses',
        headers: ['Generator Type', 'Current Relation', 'EMF Equation (with V_b)', 'External Characteristic & Application'],
        rows: [
          ['Separately Excited', 'I_a = I_L (I_f separate)', 'E_g = V + I_a R_a + V_b', 'Slightly drooping; Ward-Leonard speed control & lab testing'],
          ['DC Shunt Generator', 'I_a = I_L + I_sh; I_sh = V/R_sh', 'E_g = V + I_a R_a + V_b', 'Drooping (nearly constant V); battery charging, exciters, lighting'],
          ['DC Series Generator', 'I_a = I_se = I_L', 'E_g = V + I_a(R_a + R_se) + V_b', 'Rising V with load (until saturation); DC traction Series Booster'],
          ['Long-Shunt Compound', 'I_a = I_se = I_L + I_sh; I_sh = V/R_sh', 'E_g = V + I_a(R_a + R_se) + V_b', 'Shunt field across armature + series field combination'],
          ['Short-Shunt Compound', 'I_a = I_L + I_sh; I_sh = (V+I_L R_se)/R_sh', 'E_g = V + I_L R_se + I_a R_a + V_b', 'Shunt field directly across armature terminals only'],
          ['Flat / Level Compound', 'Cumulative (Φ_sh + Φ_se)', 'V_FL = V_NL (%VR ≈ 0%)', 'Constant terminal voltage from no-load to full-load; local lighting'],
          ['Over-Compound', 'Cumulative (strong Φ_se)', 'V_FL > V_NL (Negative %VR)', 'Compensates feeder line IR drop; long DC distribution feeders'],
          ['Differential Compound', 'Differential (Φ_sh − Φ_se)', 'V drops sharply as I_L rises', 'Constant-current drooping behavior; DC Arc Welding generators']
        ]
      }
    ],
    formulas: [
      'EMF Equation of DC Generator: E_g = [[Φ Z N P|60 A]] V  |  Lap (A = P): E_g = [[Φ Z N|60]]  |  Wave (A = 2): E_g = [[Φ Z N P|120]]',
      'DC Shunt Generator: I_sh = [[V|R_sh]]  |  I_a = I_L + I_sh  |  E_g = V + I_a R_a + V_brush',
      'DC Series Generator: I_a = I_se = I_L  |  E_g = V + I_a (R_a + R_se) + V_brush',
      'Long-Shunt Compound Generator: I_sh = [[V|R_sh]]  |  I_a = I_se = I_L + I_sh  |  E_g = V + I_a (R_a + R_se) + V_brush',
      'Short-Shunt Compound Generator: V_sh = V + I_L R_se  |  I_sh = [[V + I_L R_se|R_sh]]  |  I_a = I_L + I_sh  |  E_g = V + I_L R_se + I_a R_a + V_brush',
      'Armature Reaction AT/pole (I_c = [[I_a|A]]): AT_d / pole = Z I_c [[θ_m|360°]]  |  AT_c / pole = Z I_c ([[1|2 P]] − [[θ_m|360°]])',
      'Electrical vs Mechanical Angle: θ_e = [[P|2]] θ_m  |  Extra Field Turns/pole to Cancel AT_d: N_extra = [[AT_d / pole|I_f]]',
      'Commutation Period & Reactance Voltage: T_c = [[W_b − W_m|v]]  |  E_r = L [[2 I_c|T_c]] (Linear)  |  E_r = 1.11 L [[2 I_c|T_c]] (Sinusoidal)',
      'Voltage Regulation & Critical Speed Relation: %VR = [[V_NL − V_FL|V_FL]] × 100%  |  [[R_c2|R_c1]] = [[N_2|N_1]]',
      'Commercial Efficiency & Max Efficiency Condition: η_c = [[V I_L|V I_L + I_a^2 R_a + P_const]] × 100%  |  Max η when I_a^2 R_a = P_const ⇒ I_L ≈ √([[P_const|R_a]])'
    ],
    workedExamples: [
      {
        title: 'B.L. Theraja Classic — DC Generator EMF Equation (Wave vs Lap Winding & Required Speed)',
        problem: 'A 4-pole DC generator has an armature with 51 slots and 20 conductors per slot. The useful flux per pole is 7 mWb and the armature is driven at 1500 rpm. Calculate the generated EMF when the armature is: (a) Wave-wound, (b) Lap-wound, and (c) the speed at which the Lap-wound generator must run to generate the same EMF as the Wave-wound machine.',
        steps: `Given Data:
Number of poles, P = 4
Slots = 51, Conductors per slot = 20 ⇒ Total conductors, Z = 51 × 20 = 1020
Flux per pole, Φ = 7 mWb = 0.007 Wb
Speed, N = 1500 rpm

Formula:
E_g = [[Φ Z N P|60 A]]

Step 1 (Part a — Wave-Wound এর জন্য A = 2 বসিয়ে E_g নির্ণয়):
E_g(wave) = [[0.007 × 1020 × 1500 × 4|60 × 2]]
= [[42840|120]] = ==357 V==

Step 2 (Part b — Lap-Wound এর জন্য A = P = 4 বসিয়ে E_g নির্ণয়):
E_g(lap) = [[0.007 × 1020 × 1500 × 4|60 × 4]]
= [[42840|240]] = ==178.5 V==
Check: E_wave / E_lap = 357 / 178.5 = 2 = [[P|2]] ✓

Step 3 (Part c — Lap-Wound-এ 357 V পেতে প্রয়োজনীয় গতি N_new):
যেহেতু Φ, Z, P, A স্থির, তাই E_g ∝ N ⇒ [[N_new|N]] = [[357|178.5]] = 2
∴ N_new = 2 × 1500 = ==3000 rpm==

Answer: (a) Wave EMF = ==357 V==  |  (b) Lap EMF = ==178.5 V==  |  (c) Required Speed for Lap = ==3000 rpm==`,
        shortcut: 'একই মেশিনে Wave বনাম Lap EMF-এর অনুপাত সর্বদা E_wave / E_lap = P / 2! তাই 4-পোলে Wave-এর EMF, Lap-এর ঠিক দ্বিগুণ হয়।'
      },
      {
        title: 'DC Shunt Generator — Armature Current, Induced EMF (with Brush Drop) & Commercial Efficiency',
        problem: 'A 20 kW, 200 V DC shunt generator has an armature resistance of 0.1 Ω and a shunt field resistance of 50 Ω. Allowing a voltage drop of 1 V per brush and constant rotational (iron + friction) losses of 1000 W, determine: (a) load current I_L, field current I_sh and armature current I_a, (b) generated EMF E_g, and (c) full-load commercial efficiency η_c.',
        diagram: 'fig-dc-gen-types',
        diagramCaption: 'Fig. 1.1 (Left): DC Shunt Generator Equivalent Circuit Showing I_a = I_L + I_sh',
        steps: `Given Data:
Output power, P_out = 20 kW = 20,000 W
Terminal voltage, V = 200 V
R_a = 0.1 Ω, R_sh = 50 Ω
Brush drop = 1 V/brush ⇒ Total brush drop, V_brush = 2 × 1 = 2 V
Rotational (iron + friction) losses, P_rot = 1000 W

Step 1 (লোড কারেন্ট I_L, শান্ট কারেন্ট I_sh এবং আর্মেচার কারেন্ট I_a নির্ণয়):
I_L = [[P_out|V]] = [[20000|200]] = ==100 A==
I_sh = [[V|R_sh]] = [[200|50]] = ==4 A==
জেনারেটরের জন্য আর্মেচার উভয় কারেন্ট সরবরাহ করে:
I_a = I_L + I_sh = 100 + 4 = ==104 A==

Step 2 (উৎপন্ন EMF, E_g নির্ণয়):
Formula: E_g = V + I_a R_a + V_brush
E_g = 200 + (104 × 0.1) + 2
= 200 + 10.4 + 2 = ==212.4 V==

Step 3 (প্রতিটি লস ও মোট লস হিসাব):
Armature Cu loss: P_cu,a = I_a^2 R_a = (104)^2 × 0.1 = 10816 × 0.1 = ==1081.6 W==
Shunt Field Cu loss: P_cu,sh = V × I_sh = 200 × 4 = ==800 W==
Brush Contact loss: P_brush = I_a × V_brush = 104 × 2 = ==208 W==
Rotational (Constant) loss: P_rot = ==1000 W==
Total Losses = 1081.6 + 800 + 208 + 1000 = ==3089.6 W==

Step 4 (বাণিজ্যিক দক্ষতা η_c নির্ণয়):
Input Power, P_in = P_out + Total Losses = 20000 + 3089.6 = 23089.6 W
Formula: η_c = [[P_out|P_in]] × 100%
η_c = [[20000|23089.6]] × 100% = ==86.62%==

Answer: I_a = ==104 A==  |  E_g = ==212.4 V==  |  Commercial Efficiency η_c = ==86.62%==`,
        shortcut: 'জেনারেটরে ব্রাশ ড্রপ (2 V) সবসময় V-এর সাথে যোগ হয় (E_g = V + I_a R_a + 2), এবং ব্রাশ কন্টাক্ট লস = I_a × V_brush — দক্ষতা বের করার সময় এটি বাদ দেবেন না!'
      },
      {
        title: 'Long-Shunt vs Short-Shunt Compound DC Generator — Exact EMF Comparison (B.L. Theraja Classic)',
        problem: 'A compound DC generator supplies a load current of 100 A at a terminal voltage of 250 V. The armature, series field, and shunt field resistances are 0.05 Ω, 0.03 Ω, and 125 Ω respectively. Assuming a total brush drop of 2 V, calculate the generated EMF when the machine is connected as: (a) Long-Shunt, and (b) Short-Shunt.',
        steps: `Given Data:
V = 250 V, I_L = 100 A
R_a = 0.05 Ω, R_se = 0.03 Ω, R_sh = 125 Ω, V_brush = 2 V

Step 1 (Part a — Long-Shunt Compound সংযোগে E_g নির্ণয়):
Long-Shunt-এ শান্ট ফিল্ড সরাসরি টার্মিনাল ভোল্টেজ V-এর আড়াআড়িতে যুক্ত থাকে:
I_sh = [[V|R_sh]] = [[250|125]] = ==2 A==
I_a = I_se = I_L + I_sh = 100 + 2 = ==102 A==
Formula: E_g = V + I_a (R_a + R_se) + V_brush
E_g(long) = 250 + 102 × (0.05 + 0.03) + 2
= 250 + (102 × 0.08) + 2
= 250 + 8.16 + 2 = ==260.16 V==

Step 2 (Part b — Short-Shunt Compound সংযোগে E_g নির্ণয়):
Short-Shunt-এ সিরিজ ফিল্ড দিয়ে কেবল লোড কারেন্ট I_L = 100 A যায়।
সিরিজ ফিল্ড ড্রপ = I_L × R_se = 100 × 0.03 = ==3 V==
আর্মেচার (ও শান্ট ফিল্ড)-এর আড়াআড়িতে ভোল্টেজ:
V_sh = V + I_L R_se = 250 + 3 = ==253 V==
শান্ট ফিল্ড কারেন্ট:
I_sh = [[V_sh|R_sh]] = [[253|125]] = ==2.024 A==
আর্মেচার কারেন্ট:
I_a = I_L + I_sh = 100 + 2.024 = ==102.024 A==
Formula: E_g = V_sh + I_a R_a + V_brush
E_g(short) = 253 + (102.024 × 0.05) + 2
= 253 + 5.1012 + 2 = ==260.10 V==

Answer: (a) Long-Shunt E_g = ==260.16 V==  |  (b) Short-Shunt E_g = ==260.10 V==`,
        shortcut: 'Long-Shunt-এ I_se = I_a (বেশি কারেন্ট), তাই সিরিজ ফিল্ডে ড্রপ সামান্য বেশি হয়; আর Short-Shunt-এ I_se = I_L — তাই আগে V_sh = V + I_L R_se বের করে তারপর I_sh বের করতে হয়!'
      },
      {
        title: 'Armature Reaction — Demagnetizing & Cross-Magnetizing AT/pole and Extra Field Turns',
        problem: 'A 4-pole, wave-wound DC generator has 480 armature conductors and delivers an armature current of 100 A. If the brushes are given a mechanical lead of 10° from the Geometric Neutral Axis (GNA), calculate: (a) demagnetizing ampere-turns per pole (AT_d/pole), (b) cross-magnetizing ampere-turns per pole (AT_c/pole), and (c) extra field turns per pole required to neutralize demagnetization if the field current is 5 A.',
        steps: `Given Data:
P = 4, Wave-wound ⇒ A = 2
Z = 480, I_a = 100 A, Mechanical brush lead θ_m = 10°, I_f = 5 A

Step 1 (প্রতি কন্ডাক্টরে কারেন্ট I_c নির্ণয়):
Formula: I_c = [[I_a|A]]
I_c = [[100|2]] = ==50 A==

Step 2 (Part a — Demagnetizing AT per pole নির্ণয়):
Formula: AT_d / pole = Z × I_c × [[θ_m|360°]]
AT_d / pole = 480 × 50 × [[10|360]]
= [[24000|36]] = ==666.67 AT/pole==

Step 3 (Part b — মোট ও Cross-Magnetizing AT per pole নির্ণয়):
Total Armature AT/pole = [[Z × I_c|2 P]]
= [[480 × 50|2 × 4]] = [[24000|8]] = ==3000 AT/pole==
Formula: AT_c / pole = Total AT/pole − AT_d / pole
AT_c / pole = 3000 − 666.67 = ==2333.33 AT/pole==
(Verification: Z I_c ([[1|2 P]] − [[θ_m|360]]) = 24000 ([[1|8]] − [[1|36]]) = 24000 × [[7|72]] = 2333.33 AT/pole ✓)

Step 4 (Part c — ডিম্যাগনেটাইজেশন বাতিল করতে অতিরিক্ত ফিল্ড টার্ন/পোল):
Formula: N_extra = [[AT_d / pole|I_f]]
N_extra = [[666.67|5]] = 133.33 ≈ ==134 turns/pole==

Answer: (a) AT_d/pole = ==666.67 AT==  |  (b) AT_c/pole = ==2333.33 AT==  |  (c) Extra Field Turns = ==134 turns/pole==`,
        shortcut: 'সবসময় খেয়াল রাখবেন ব্রাশ শিফট যান্ত্রিক (θ_m) নাকি বৈদ্যুতিক (θ_e) ডিগ্রিতে দেওয়া! প্রশ্নে θ_e দেওয়া থাকলে প্রথমে θ_m = [[2|P]] θ_e বের করে তারপর সূত্রে বসাবেন।'
      },
      {
        title: 'DC Shunt Generator — Full-Load Efficiency & Maximum Efficiency Load Condition',
        problem: 'A 50 kW, 250 V DC shunt generator has an armature resistance of 0.08 Ω, shunt field resistance of 125 Ω, and constant rotational (iron + friction) losses of 1300 W. Calculate: (a) full-load efficiency, (b) load current for maximum efficiency, and (c) maximum efficiency of the generator.',
        steps: `Given Data:
P_out,fl = 50 kW = 50,000 W, V = 250 V
R_a = 0.08 Ω, R_sh = 125 Ω, P_rot = 1300 W

Step 1 (স্থির লস P_const এবং ফুল-লোড কারেন্টসমূহ নির্ণয়):
I_sh = [[V|R_sh]] = [[250|125]] = ==2 A==
Shunt Field Cu loss: P_sh = V × I_sh = 250 × 2 = ==500 W==
Total Constant Losses: P_const = P_rot + P_sh = 1300 + 500 = ==1800 W==

Full-load current: I_L,fl = [[50000|250]] = ==200 A==
Full-load armature current: I_a,fl = I_L,fl + I_sh = 200 + 2 = ==202 A==

Step 2 (Part a — Full-Load Efficiency নির্ণয়):
Full-load armature Cu loss: P_cu,a,fl = I_a,fl^2 × R_a = (202)^2 × 0.08 = 40804 × 0.08 = ==3264.32 W==
Total FL Losses = P_const + P_cu,a,fl = 1800 + 3264.32 = ==5064.32 W==
η_fl = [[P_out,fl|P_out,fl + Total FL Losses]] × 100%
= [[50000|50000 + 5064.32]] × 100% = [[50000|55064.32]] × 100% = ==90.80%==

Step 3 (Part b — সর্বোচ্চ দক্ষতার শর্ত ও লোড কারেন্ট I_L নির্ণয়):
Formula (Max Efficiency Condition: Variable Loss = Constant Loss):
I_L^2 × R_a = P_const  ⇒  I_L = √([[P_const|R_a]])
I_L = √([[1800|0.08]]) = √(22500) = ==150 A==

Step 4 (Part c — সর্বোচ্চ দক্ষতা η_max নির্ণয়):
Output at I_L = 150 A: P_out = 250 × 150 = ==37,500 W==
Exact armature current I_a = 150 + 2 = 152 A ⇒ P_cu,a = (152)^2 × 0.08 = 1848.32 W
Total Losses = 1800 + 1848.32 = 3648.32 W
η_max = [[37500|37500 + 3648.32]] × 100% = [[37500|41148.32]] × 100% = ==91.13%==
(Note: Textbook approximation I_a ≈ I_L = 150 A ধরলে Total Loss = 2 × 1800 = 3600 W এবং η_max = [[37500|41100]] = 91.24%।)

Answer: (a) η_fl = ==90.80%==  |  (b) Load Current for Max η = ==150 A==  |  (c) η_max = ==91.13%== (≈ 91.24% approx.)`,
        shortcut: 'শান্ট জেনারেটরের সর্বোচ্চ দক্ষতার শর্তে শান্ট ফিল্ড লস (V·I_sh) কিন্তু Constant Loss-এর ভেতর যোগ হবে! শুধু Iron+Friction নিলে I_L ভুল আসবে।'
      }
    ],
    setterTraps: [
      'Trap 1 — আর্মেচার কন্ডাক্টরে DC উৎপন্ন হয় ভাবা: যেকোনো DC জেনারেটরের আর্মেচার কন্ডাক্টরে ভেতরে সর্বদা AC ভোল্টেজ উৎপন্ন হয়! Commutator কেবল বাহ্যিক সার্কিটে সেটিকে DC-তে রেক্টিফাই করে।',
      'Trap 2 — জেনারেটর বনাম মোটরে ইন্টারপোল পোলারিটি গুলিয়ে ফেলা: ঘূর্ণনের দিকে জেনারেটরে ইন্টারপোলের পোলারিটি সামনের (AHEAD) মূল পোলের মতো, কিন্তু মোটরে পেছনের (BEHIND) মূল পোলের মতো!',
      'Trap 3 — Armature Reaction সূত্রে θ_e বনাম θ_m বিভ্রান্তি: AT_d/pole = Z I_c (θ_m / 360°) সূত্রে কোণটি অবশ্যই যান্ত্রিক ডিগ্রি (Mechanical degrees) হতে হবে। প্রশ্নে Electrical degrees θ_e দিলে আগে θ_m = (2/P) θ_e করে নিতে হবে।',
      'Trap 4 — Shunt Generator-এ I_a = I_L − I_sh বসানো: জেনারেটর পাওয়ার তৈরি করে, তাই আর্মেচারকে লোড ও ফিল্ড দুটোকেই কারেন্ট দিতে হয় ⇒ I_a = I_L + I_sh। (মোটরে হয় I_a = I_L − I_sh!)।',
      'Trap 5 — Equalizer Rings বনাম Equalizer Bar গুলিয়ে ফেলা: Equalizer Rings থাকে Lap-wound আর্মেচারের ভেতরে (অসম ফ্লাক্সের সার্কুলেটিং কারেন্ট দূর করতে); আর Equalizer Bar থাকে দুটি Compound/Series জেনারেটরের প্যারালাল অপারেশনে (লোড শেয়ারিং স্থিতিশীল করতে)!',
      'Trap 6 — Shunt Generator শর্ট-সার্কিটে স্টার্ট করলে পুড়ে যাবে ভাবা: শান্ট জেনারেটরকে শর্ট সার্কিটে স্টার্ট করলে ভোল্টেজই বিল্ড-আপ হয় না (কারণ ফিল্ড কারেন্ট ≈ 0); তাই এর External কার্ভ ঘুরে শূন্যের দিকে আসে।'
    ],
    uncommonFramework: 'BCS Technical EEE 200 Written বা BUET AE পরীক্ষায় DC জেনারেটরের যেকোনো জটিল বা অচেনা প্রশ্ন এলে এই ৫ ধাপে পূর্ণ নম্বর তুলুন: (১) প্রশ্নের ধরন চিহ্নিত করে শুরুতেই পরিষ্কার Equivalent Circuit আঁকুন (Shunt/Series/Long-Shunt/Short-Shunt) এবং I_a, I_L, I_sh তীরচিহ্ন দেখান; (২) Given Data তালিকা করে প্রতিটি মান SI এককে (Φ in Wb, N in rpm, V_brush = 2 × drop/brush) আনুন; (৩) মূল সূত্রটি বক্স করে লিখুন (E_g = ΦZNP/60A অথবা KVL সমীকরণ); (৪) Lap (A = P) না Wave (A = 2) তা আলাদা করে হাইলাইট করুন; (৫) দক্ষতা বা প্যারালাল অপারেশন হলে KCL (I_1 + I_2 = I_L) ও লস-ব্যালেন্স মিলিয়ে উত্তর বক্স করে দিন।',
    mcqs: [
      { q: 'The voltage induced inside the armature conductors of a DC generator is ALWAYS:', options: ['Pure DC', 'Pulsating DC', 'Alternating (AC)', 'Sawtooth'], ans: 2, examTag: 'BCS Tech EEE / BPDB AE', tag: 'BCS Tech EEE / BPDB AE', exp: 'Concept:\nআর্মেচার কন্ডাক্টরগুলো পর্যায়ক্রমে N ও S পোলের নিচ দিয়ে ঘোরে, তাই কন্ডাক্টরের ভেতরে সর্বদা ==Alternating (AC)== ভোল্টেজ উৎপন্ন হয়। Commutator সেটিকে বাহ্যিক সার্কিটে DC-তে রূপান্তর করে।' },
      { q: 'A 6-pole simplex lap-wound DC generator has how many parallel paths (A) in its armature winding?', options: ['2', '3', '6', '12'], ans: 2, examTag: 'PGCB / DESCO AE', tag: 'PGCB / DESCO AE', exp: 'Formula:\nSimplex Lap Winding-এর জন্য A = P\n\nStep 1:\nP = 6 ⇒ A = ==6==' },
      { q: 'An 8-pole simplex wave-wound DC generator has how many parallel paths (A)?', options: ['2', '4', '8', '16'], ans: 0, examTag: 'DPDC / BREB AE', tag: 'DPDC / BREB AE', exp: 'Formula:\nSimplex Wave Winding-এর জন্য পোল সংখ্যা যাই হোক না কেন, A = ==2==।' },
      { q: 'A 4-pole, wave-wound DC generator has 1020 conductors, flux 7 mWb per pole, and runs at 1500 rpm. What is its generated EMF?', options: ['178.5 V', '357 V', '714 V', '238 V'], ans: 1, examTag: 'B.L. Theraja / BUET AE', tag: 'B.L. Theraja / BUET AE', exp: 'Given Data:\nP = 4, A = 2 (Wave), Z = 1020, Φ = 0.007 Wb, N = 1500 rpm\n\nFormula:\nE_g = [[Φ Z N P|60 A]]\n\nStep 1:\nE_g = [[0.007 × 1020 × 1500 × 4|60 × 2]] = [[42840|120]] = ==357 V==' },
      { q: 'For the same number of poles (P > 2), conductors, flux, and speed, the ratio of Wave-wound EMF to Lap-wound EMF is:', options: ['2 / P', 'P / 2', 'P', '1 / 2'], ans: 1, examTag: 'BCS Tech / NWPGCL AE', tag: 'BCS Tech / NWPGCL AE', exp: 'Formula:\nE_wave = [[Φ Z N P|60 × 2]] এবং E_lap = [[Φ Z N P|60 × P]]\n\nStep 1 (Ratio):\n[[E_wave|E_lap]] = [[P|2]] = ==P / 2==' },
      { q: 'Why is the armature core of a DC machine made of thin laminated silicon steel sheets?', options: ['To increase mechanical strength only', 'To reduce hysteresis and eddy current losses', 'To reduce copper loss in the winding', 'To eliminate armature reaction'], ans: 1, examTag: 'APSCL / BPDB AE', tag: 'APSCL / BPDB AE', exp: 'Concept:\n• সিলিকন (~3–4%) হিস্টেরেসিস লস (P_h) কমায়।\n• পাতলা ল্যামিনেশন (0.35–0.5 mm) এডি কারেন্ট লস (P_e ∝ t^2) কমায়।\n\nAnswer: ==To reduce hysteresis and eddy current losses==' },
      { q: 'In a DC generator, the polarity of an interpole (compole) is the same as that of the:', options: ['Main pole BEHIND it in the direction of rotation', 'Main pole AHEAD of it in the direction of rotation', 'North pole always', 'Opposite to both adjacent main poles'], ans: 1, examTag: 'BUET / PGCB AE Trap', tag: 'BUET / PGCB AE Trap', exp: 'Rule:\n• DC Generator: Interpole polarity = Main pole ==AHEAD== in direction of rotation.\n• DC Motor: Interpole polarity = Main pole BEHIND in direction of rotation.' },
      { q: 'A 200 V DC shunt generator delivers 50 A to a load. If R_sh = 50 Ω and R_a = 0.2 Ω (neglecting brush drop), what is the generated EMF?', options: ['200 V', '210 V', '210.8 V', '189.2 V'], ans: 2, examTag: 'DESCO / DPDC AE', tag: 'DESCO / DPDC AE', exp: 'Step 1 (Currents):\nI_sh = [[200|50]] = 4 A\nI_a = I_L + I_sh = 50 + 4 = 54 A\n\nStep 2 (EMF):\nE_g = V + I_a R_a = 200 + (54 × 0.2) = 200 + 10.8 = ==210.8 V==' },
      { q: 'Which DC generator is best suited for DC Arc Welding due to its sharply drooping external characteristic?', options: ['DC Shunt generator', 'Over-compound generator', 'Differential compound generator', 'DC Series generator'], ans: 2, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Concept:\n==Differential compound generator==-এ Φ_net = Φ_sh − Φ_se হওয়ায় আর্ক শর্ট-সার্কিট হলেই টার্মিনাল ভোল্টেজ দ্রুত নেমে যায় এবং কারেন্ট নিরাপদ সীমায় থাকে।' },
      { q: 'Which DC generator is commonly used as a Series Booster in DC traction feeder lines?', options: ['DC Series generator', 'DC Shunt generator', 'Differential compound generator', 'Separately excited generator'], ans: 0, examTag: 'PGCB / NWPGCL AE', tag: 'PGCB / NWPGCL AE', exp: 'Concept:\n==DC Series generator==-এর ভোল্টেজ লোড কারেন্টের সাথে বৃদ্ধি পায়, তাই ফিডার লাইনের I·R ভোল্টেজ ড্রপ পুষিয়ে দিতে এটি সিরিজে যুক্ত করে বুস্টার হিসেবে ব্যবহৃত হয়।' },
      { q: 'A self-excited DC shunt generator fails to build up voltage even when driven at rated speed. Which of the following is NOT a possible cause?', options: ['No residual magnetism in field poles', 'Field resistance greater than critical resistance', 'Field winding connected in reverse polarity', 'Load terminals are left open-circuited'], ans: 3, examTag: 'BUET / BPDB AE', tag: 'BUET / BPDB AE', exp: 'Concept:\nShunt জেনারেটর সাধারণত ==No-load (open-circuited load)== অবস্থাতেই সবচেয়ে সহজে ভোল্টেজ বিল্ড-আপ করে! বাকি ৩টিই ভোল্টেজ না ওঠার প্রকৃত কারণ।' },
      { q: 'The critical field resistance R_c of a DC shunt generator is 80 Ω at 1000 rpm. What will be its critical resistance if the speed is raised to 1250 rpm?', options: ['64 Ω', '80 Ω', '100 Ω', '125 Ω'], ans: 2, examTag: 'BCS Tech / Theraja', tag: 'BCS Tech / Theraja', exp: 'Formula:\nR_c ∝ N  ⇒  [[R_c2|R_c1]] = [[N_2|N_1]]\n\nStep 1:\nR_c2 = 80 × [[1250|1000]] = 80 × 1.25 = ==100 Ω==' },
      { q: 'In a DC generator, armature reaction causes the flux density to INCREASE at the:', options: ['Leading pole tip', 'Trailing pole tip', 'Center of the pole', 'Geometric neutral axis'], ans: 1, examTag: 'APSCL / DESCO AE', tag: 'APSCL / DESCO AE', exp: 'Concept:\n• DC Generator: ফ্লাক্স দুর্বল হয় Leading Pole Tip (LPT)-এ এবং ঘনীভূত (Increase) হয় ==Trailing pole tip (TPT)==-এ।\n• DC Motor: এর ঠিক বিপরীত (LPT-এ বাড়ে, TPT-এ কমে)!' },
      { q: 'A 4-pole, wave-wound DC generator has Z = 480 conductors and carries I_a = 100 A. If the brushes are shifted by 10° mechanical, what are the demagnetizing AT/pole?', options: ['333.33 AT', '666.67 AT', '1333.33 AT', '2333.33 AT'], ans: 1, examTag: 'BUET / PGCB AE', tag: 'BUET / PGCB AE', exp: 'Step 1 (Conductor Current):\nI_c = [[I_a|A]] = [[100|2]] = 50 A\n\nStep 2 (AT_d / pole):\nAT_d / pole = Z I_c [[θ_m|360°]] = 480 × 50 × [[10|360]] = ==666.67 AT==' },
      { q: 'Equalizer rings are provided in Lap-wound DC armatures primarily to:', options: ['Increase the generated voltage', 'Prevent circulating currents through brushes due to flux asymmetry', 'Provide mechanical balance to the rotor', 'Double the number of parallel paths'], ans: 1, examTag: 'BCS Tech / DPDC AE', tag: 'BCS Tech / DPDC AE', exp: 'Concept:\nLap ওয়াইন্ডিংয়ে পোলগুলোর ফ্লাক্সে সামান্য অসামঞ্জস্য থাকলে ব্রাশ দিয়ে ভারী সার্কুলেটিং কারেন্ট প্রবাহিত হয়ে স্পার্কিং ঘটায়। সমবিভব বিন্দুগুলোকে ==Equalizer rings== দিয়ে জুড়ে দিলে এই সার্কুলেটিং কারেন্ট ব্রাশ এড়িয়ে রিং দিয়ে চলে যায়।' },
      { q: 'Dummy coils are used in Wave-wound DC armatures solely to:', options: ['Eliminate armature reaction', 'Increase generated EMF', 'Provide mechanical balance to the armature', 'Reduce eddy current losses'], ans: 2, examTag: 'BPDB / BREB AE', tag: 'BPDB / BREB AE', exp: 'Concept:\nWave ওয়াইন্ডিংয়ে কিছু স্লট খালি থাকলে রোটারের ওজনে ভারসাম্যহীনতা (Mechanical unbalance) দেখা দেয়। খালি স্লটে কমিউটেটরের সাথে অসংযুক্ত ==Dummy coils== বসিয়ে কেবল যান্ত্রিক ভারসাম্য রক্ষা করা হয়।' },
      { q: 'The reactance voltage induced in a commutating coil during linear commutation is given by:', options: ['L × I_c / T_c', 'L × (2 I_c) / T_c', 'L × I_c × T_c', '0.5 × L × I_c^2'], ans: 1, examTag: 'Theraja / BUET AE', tag: 'Theraja / BUET AE', exp: 'Formula:\nকমিউটেশন সময় T_c-এ কারেন্ট +I_c থেকে −I_c-এ পরিবর্তিত হয় ⇒ ΔI = 2 I_c।\n∴ E_r = L [[ΔI|Δt]] = ==L × (2 I_c) / T_c==' },
      { q: 'For stable parallel operation of two Over-Compound DC generators, which additional connection is mandatory?', options: ['A series reactor', 'An Equalizer Bar connecting the series fields in parallel', 'A shunt capacitor bank', 'A star-delta switch'], ans: 1, examTag: 'PGCB / NWPGCL AE', tag: 'PGCB / NWPGCL AE', exp: 'Concept:\nOver-compound জেনারেটরের Rising characteristic-এর কারণে একটি মেশিন সব লোড টেনে নিয়ে অন্যটিকে মোটর বানিয়ে দেয়। দুটি সিরিজ ফিল্ডকে ==Equalizer Bar== দিয়ে সমান্তরালে যুক্ত করলে লোড শেয়ারিং স্থিতিশীল হয়।' },
      { q: 'A 250 V DC shunt generator has constant losses of 1800 W and armature resistance of 0.08 Ω. At what approximate load current does it achieve maximum efficiency?', options: ['100 A', '120 A', '150 A', '225 A'], ans: 2, examTag: 'BCS Tech / APSCL AE', tag: 'BCS Tech / APSCL AE', exp: 'Formula:\nI_L(max η) = √([[P_const|R_a]])\n\nStep 1:\nI_L = √([[1800|0.08]]) = √(22500) = ==150 A==' },
      { q: 'Two DC shunt generators with no-load EMFs of 250 V (R_a1 = 0.1 Ω) and 245 V (R_a2 = 0.05 Ω) operate in parallel to supply a 260 A load (neglecting field currents). What is the common bus-bar voltage?', options: ['240 V', '238 V', '235 V', '242 V'], ans: 1, examTag: 'BUET / DESCO Written MCQ', tag: 'BUET / DESCO Written MCQ', exp: 'Formula:\nI_1 + I_2 = [[250 − V|0.1]] + [[245 − V|0.05]] = 260\n\nStep 1:\n10(250 − V) + 20(245 − V) = 260\n2500 − 10V + 4900 − 20V = 260\n7400 − 30V = 260 ⇒ 30V = 7140\n∴ V = [[7140|30]] = ==238 V==' }
    ],
    written: [
      {
        q: 'Derive the EMF equation E_g = ΦZNP / (60A) of a DC generator from Faraday’s law of electromagnetic induction. Explain clearly why Lap winding is preferred for low-voltage high-current machines and Wave winding for high-voltage low-current machines.',
        marks: '8 Marks • BCS Technical EEE 200 Written / BPDB AE',
        framework: 'চলক সংজ্ঞা (P, Φ, Z, N, A) → ১ ঘূর্ণনে ফ্লাক্স কর্তন ও সময় → একক কন্ডাক্টরে গড় EMF → A সংখ্যক সমান্তরাল পথে মোট E_g প্রমাণ → Lap (A=P) ও Wave (A=2) তুলনা।',
        modelAnswer: `Part (a) — Derivation of EMF Equation of a DC Generator:
ধরা যাক একটি DC জেনারেটরের:
• পোল সংখ্যা = P
• প্রতি পোল কার্যকর ফ্লাক্স = Φ (Weber)
• মোট আর্মেচার কন্ডাক্টরের সংখ্যা = Z
• ঘূর্ণন গতি = N (rpm বা বিপ্লব/মিনিট)
• আর্মেচার ওয়াইন্ডিংয়ে সমান্তরাল পথের সংখ্যা = A

Step 1 (এক ঘূর্ণনে একটি কন্ডাক্টর কর্তৃক কর্তিত মোট ফ্লাক্স):
একটি পূর্ণ ঘূর্ণনে (1 revolution) প্রতিটি কন্ডাক্টর সব P-টি পোলের ফ্লাক্স অতিক্রম করে।
সুতরাং কর্তিত মোট ফ্লাক্স, dΦ = P × Φ (Wb)

Step 2 (এক ঘূর্ণনে ব্যয়িত সময়):
প্রতি মিনিটে (60 সেকেন্ডে) ঘূর্ণন সংখ্যা = N
∴ 1 ঘূর্ণনে সময়, dt = [[60|N]] (seconds)

Step 3 (একটি কন্ডাক্টরে গড় আবিষ্ট EMF — Faraday’s Law):
e_avg = [[dΦ|dt]] = [[P Φ|60 / N]] = [[Φ N P|60]] V

Step 4 (মোট উৎপন্ন EMF, E_g):
যেহেতু Z-টি কন্ডাক্টর A-টি সমান্তরাল পথে সমানভাবে বিভক্ত, তাই প্রতিটি সমান্তরাল পথে সিরিজে যুক্ত কন্ডাক্টরের সংখ্যা = [[Z|A]]।
সমান্তরাল শাখাগুলোর ভোল্টেজ সমান হওয়ায় জেনারেটরের মোট EMF:
E_g = e_avg × [[Z|A]] = ==[[Φ Z N P|60 A]]== V  (Proved!)

Part (b) — Why Lap vs Wave Winding Selection:
1. Lap Winding (A = P): এতে সমান্তরাল পথের সংখ্যা বেশি (P-টি) হওয়ায় মোট আর্মেচার কারেন্ট I_a = P × I_c অনেক বেশি হয়, কিন্তু প্রতিটি পথে সিরিজে কন্ডাক্টর কম থাকায় ভোল্টেজ তুলনামূলক কম হয় (E_g = [[Φ Z N|60]])। তাই এটি **Low-Voltage, High-Current** মেশিনের জন্য আদর্শ।
2. Wave Winding (A = 2): পোল সংখ্যা যাই হোক সমান্তরাল পথ মাত্র 2টি; ফলে অর্ধেক কন্ডাক্টর (Z/2) সিরিজে যুক্ত হয়ে P/2 গুণ বেশি ভোল্টেজ উৎপন্ন করে (E_g = [[Φ Z N P|120]]), কিন্তু মোট কারেন্ট I_a = 2 I_c সীমিত। তাই এটি **High-Voltage, Low-Current** মেশিনের জন্য আদর্শ।`
      },
      {
        q: 'State and explain the four essential conditions for voltage build-up in a self-excited DC shunt generator. Define Critical Field Resistance (R_c) and Critical Speed (N_c) with reference to the Open-Circuit Characteristic (OCC).',
        marks: '8 Marks • BCS Technical EEE Written / PGCB / DESCO AE',
        diagram: 'fig-dc-gen-types',
        diagramCaption: 'Fig. 1.1: DC Shunt Generator Self-Excitation Circuit Loop (Armature ↔ Shunt Field)',
        framework: 'Self-Excitation-এর ধাপ → ৪টি আবশ্যিক শর্ত (Residual Magnetism, Field Polarity, R_sh < R_c, N > N_c ও No-load) → R_c এবং N_c-এর সংজ্ঞা ও অনুপাত সম্পর্ক।',
        modelAnswer: `Part (a) — Four Essential Conditions for Voltage Build-Up of a DC Shunt Generator:
1. Presence of Residual Magnetism (অবশিষ্ট চুম্বকত্ব): ফিল্ড পোলগুলোতে অবশ্যই সামান্য অবশিষ্ট চুম্বকত্ব (Φ_r) থাকতে হবে, যাতে শুরুতে আর্মেচার ঘুরলে ক্ষুদ্র প্রাথমিক EMF (E_r ≈ 2–10 V) উৎপন্ন হয়ে সেলফ-এক্সাইটেশন প্রক্রিয়া শুরু করতে পারে। না থাকলে ব্যাটারি দিয়ে ‘Flashing the Field’ করতে হয়।
2. Proper Field Winding Connection (সঠিক পোলারিটি): প্রাথমিক EMF দ্বারা সৃষ্ট ফিল্ড কারেন্টের MMF অবশ্যই অবশিষ্ট চুম্বকত্বকে **সাহায্য (Aid)** করতে হবে। উল্টো যুক্ত হলে অবশিষ্ট চুম্বকত্ব ধ্বংস হয়ে ভোল্টেজ শূন্যে নেমে আসে।
3. Shunt Field Resistance Less Than Critical Value (R_sh < R_c): প্রদত্ত ঘূর্ণন গতিতে শান্ট ফিল্ড সার্কিটের মোট রোধ অবশ্যই ক্রিটিক্যাল ফিল্ড রেজিস্ট্যান্স R_c-এর চেয়ে কম হতে হবে, যাতে ফিল্ড রেজিস্ট্যান্স লাইন OCC কার্ভকে স্যাচুরেশন অঞ্চলে ছেদ করতে পারে।
4. Speed Above Critical Speed (N > N_c) & Appropriate Load Resistance: জেনারেটরের গতি অবশ্যই ক্রিটিক্যাল গতি N_c-এর বেশি হতে হবে এবং স্টার্টিংয়ের সময় মেশিনটি No-load (অথবা R_L > R_L,crit) অবস্থায় থাকতে হবে।

Part (b) — Definitions of R_c and N_c:
• Critical Field Resistance (R_c): একটি নির্দিষ্ট ধ্রুবক গতিতে শান্ট ফিল্ড সার্কিটের যে সর্বোচ্চ রোধের ওপর গেলে জেনারেটর আর ভোল্টেজ বিল্ড-আপ করতে পারে না, তাকে R_c বলে। জ্যামিতিকভাবে এটি নির্দিষ্ট গতির OCC কার্ভের সরলরৈখিক অংশে অঙ্কিত স্পর্শকের (Tangent) ঢাল: R_c = [[ΔE_0|ΔI_f]] (tangent)।
• Critical Speed (N_c): একটি নির্দিষ্ট শান্ট ফিল্ড রেজিস্ট্যান্স R_sh-এর জন্য যে ন্যূনতম গতির নিচে জেনারেটর কোনো ভোল্টেজ উৎপন্ন করতে পারে না, তাকে N_c বলে।
• সম্পর্ক: যেহেতু নির্দিষ্ট I_f-এ E_0 ∝ N, তাই ==[[R_c2|R_c1]] = [[N_2|N_1]]==।`
      },
      {
        q: 'What is Armature Reaction in a DC generator? Distinguish between its Cross-Magnetizing and Demagnetizing effects. Explain how Interpoles (Compoles) and Compensating Windings counteract armature reaction and improve commutation.',
        marks: '10 Marks • BUET / NWPGCL / APSCL AE Written',
        framework: 'Armature Reaction সংজ্ঞা → Cross-magnetizing (ফ্লাক্স বিকৃতি, TPT/LPT, MNA শিফট) বনাম Demagnetizing (ফ্লাক্স হ্রাস) → Compensating Winding-এর অবস্থান ও কাজ → Interpoles-এর অবস্থান, সংযোগ ও পোলারিটি নিয়ম।',
        modelAnswer: `Part (a) — Armature Reaction (আর্মেচার রিঅ্যাকশন):
জেনারেটরে লোড সংযুক্ত করলে আর্মেচার কন্ডাক্টর দিয়ে কারেন্ট I_a প্রবাহিত হয় এবং নিজস্ব একটি চৌম্বক ক্ষেত্র (Φ_a) সৃষ্টি করে। এই আর্মেচার ফ্লাক্সের মূল ফিল্ড ফ্লাক্স (Φ_m)-এর ওপর যে বিরূপ প্রভাব পড়ে, তাকে **Armature Reaction** বলে।

Part (b) — Cross-Magnetizing vs Demagnetizing Effects:
1. Cross-Magnetizing Effect (আড়াআড়ি চুম্বকায়ন): আর্মেচার ফ্লাক্স মূল ফ্লাক্সের সাথে সমকোণে ক্রিয়া করে মূল ফ্লাক্সকে বিকৃত (Distort) করে। জেনারেটরে **Trailing Pole Tip (TPT)**-এ ফ্লাক্স ঘনত্ব বেড়ে যায় এবং **Leading Pole Tip (LPT)**-এ কমে যায়। এর ফলে Magnetic Neutral Axis (MNA) ঘূর্ণনের দিকে θ_m কোণে সরে যায় এবং কমুটেটরে স্পার্কিং শুরু হয়।
2. Demagnetizing Effect (বিচুম্বকায়ন): স্পার্কিং কমাতে ব্রাশকে নতুন MNA-তে সরালে আর্মেচার MMF-এর একটি অংশ সরাসরি মূল ফ্লাক্সের বিপরীতে কাজ করে (AT_d/pole = Z I_c [[θ_m|360°]])। এতে কার্যকর ফ্লাক্স Φ কমে গিয়ে উৎপন্ন EMF ও টার্মিনাল ভোল্টেজ হ্রাস পায়।

Part (c) — Countermeasures (Interpoles & Compensating Windings):
1. Compensating Windings: মূল পোল শু-র (Pole Shoe) স্লটে বসানো হয় এবং আর্মেচারের সাথে **সিরিজে** (বিপরীত প্রবাহে) যুক্ত থাকে। যেহেতু এতে আর্মেচার কারেন্ট I_a-ই প্রবাহিত হয়, তাই সব লোডেই এটি পোল ফেসের নিচে আর্মেচারের Cross-Magnetizing ফ্লাক্সকে স্বয়ংক্রিয়ভাবে সম্পূর্ণ বাতিল করে।
2. Interpoles (Compoles): দুটি মূল পোলের মাঝখানে (Interpolar Zone) বসানো ক্ষুদ্র পোল, যার ওয়াইন্ডিং আর্মেচারের সাথে **সিরিজে** যুক্ত। এর কাজ:
   • ইন্টারপোলার জোনের Cross-Magnetizing ফ্লাক্স বাতিল করা;
   • কমিউটেটিং কয়েলে এমন একটি বিপরীতমুখী EMF সৃষ্টি করা যা Reactance Voltage (E_r = L [[2 I_c|T_c]])-কে নিখুঁতভাবে নাকচ করে **স্পার্কলেস কমিউটেশন** নিশ্চিত করে।
   • Polarity Rule: DC জেনারেটরে ইন্টারপোলের পোলারিটি ঘূর্ণনের দিকে **সামনের মূল পোলের অনুরূপ (Same as Main Pole AHEAD)** এবং DC মোটরে **পেছনের মূল পোলের অনুরূপ (BEHIND)**।`
      },
      {
        q: 'Two DC shunt generators A and B operate in parallel to supply a common load of 260 A. Generator A has a no-load EMF of 250 V and armature resistance of 0.1 Ω, while Generator B has a no-load EMF of 245 V and armature resistance of 0.05 Ω. Neglecting field currents, calculate: (a) the common bus-bar voltage, (b) the current supplied by each generator, and (c) the power output (kW) of each generator.',
        marks: '10 Marks • BCS Technical EEE / BUET / PGCB Written',
        framework: 'প্রতিটি জেনারেটরের টার্মিনাল ভোল্টেজ সমীকরণ V = E − I R_a → KCL (I_1 + I_2 = I_L) → কমন বাস-বার ভোল্টেজ V সমাধান → I_1, I_2 ও P_1, P_2 নির্ণয় ও পাওয়ার যাচাই।',
        modelAnswer: `Given Data:
Generator A: E_1 = 250 V, R_a1 = 0.1 Ω
Generator B: E_2 = 245 V, R_a2 = 0.05 Ω
Total Load Current: I_L = 260 A (field currents neglected)

Step 1 (প্রতিটি জেনারেটরের কারেন্টকে কমন বাস-বার ভোল্টেজ V-এর মাধ্যমে প্রকাশ):
Formula: V = E − I R_a  ⇒  I = [[E − V|R_a]]
Generator A-এর কারেন্ট:
I_1 = [[250 − V|0.1]] = 10(250 − V) = 2500 − 10 V
Generator B-এর কারেন্ট:
I_2 = [[245 − V|0.05]] = 20(245 − V) = 4900 − 20 V

Step 2 (Part a — KCL প্রয়োগ করে কমন বাস-বার ভোল্টেজ V নির্ণয়):
I_1 + I_2 = I_L
(2500 − 10 V) + (4900 − 20 V) = 260
7400 − 30 V = 260
30 V = 7400 − 260 = 7140
∴ V = [[7140|30]] = ==238 V==

Step 3 (Part b — প্রতিটি জেনারেটরের সরবরাহকৃত কারেন্ট নির্ণয়):
I_1 = [[250 − 238|0.1]] = [[12|0.1]] = ==120 A==
I_2 = [[245 − 238|0.05]] = [[7|0.05]] = ==140 A==
Verification (KCL): I_1 + I_2 = 120 + 140 = 260 A = I_L ✓

Step 4 (Part c — প্রতিটি জেনারেটরের আউটপুট পাওয়ার নির্ণয়):
P_1 = V × I_1 = 238 × 120 = 28,560 W = ==28.56 kW==
P_2 = V × I_2 = 238 × 140 = 33,320 W = ==33.32 kW==
Total Load Power = 28.56 + 33.32 = 61.88 kW  (Check: 238 × 260 = 61.88 kW ✓)

Answer: (a) Bus-Bar Voltage V = ==238 V==  |  (b) I_1 = ==120 A==, I_2 = ==140 A==  |  (c) P_1 = ==28.56 kW==, P_2 = ==33.32 kW==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: DC Motors — Back EMF, Torque Equation, Characteristics, Speed Control, Starters, Braking & Testing
  // =========================================================================
  {
    id: 'eee-mac-ch2-dc-motors',
    title: 'Chapter 2: DC Motors — Back EMF, Torque Equation, Characteristics, Speed Control, Starters, Braking & Testing',
    textbook: 'B.L. Theraja (Vol. II, Ch. 29–31) • Stephen J. Chapman (Ch. 7–8) • Fitzgerald & Kingsley • BCS Technical EEE 200 Written & Power Sector AE',
    basicsBn: 'ডিসি মোটর (DC Motor) হলো এমন একটি মেশিন যা ফ্লেমিংয়ের বামহস্ত নিয়ম (Fleming’s Left-Hand Rule) অনুযায়ী DC বৈদ্যুতিক শক্তিকে ঘূর্ণায়মান যান্ত্রিক শক্তিতে রূপান্তর করে। মোটর ঘুরতে শুরু করলেই আর্মেচার কন্ডাক্টরগুলো চৌম্বক ফ্লাক্স কাটে এবং লেনজের সূত্র (Lenz’s Law) মেনে সাপ্লাই ভোল্টেজ V-এর বিপরীতে একটি Back EMF (E_b) তৈরি করে — এই Back EMF-ই ডিসি মোটরকে স্ব-নিয়ন্ত্রিত (Self-Regulating) করে তোলে! BCS Technical EEE 200 Written এবং BUET, PGCB, BPDB, DESCO, DPDC, BREB ও APSCL Assistant Engineer পরীক্ষায় Back EMF, সর্বোচ্চ যান্ত্রিক ক্ষমতার শর্ত (E_b = V/2 ও η < 50% প্রমাণ), আর্মেচার ও শ্যাফট টর্ক, DC Series বনাম Shunt মোটরের চারিত্রিক বৈশিষ্ট্য (কেন Series মোটর কখনো No-Load-এ চালানো যাবে না!), স্পিড কন্ট্রোল, ৩-পয়েন্ট বনাম ৪-পয়েন্ট স্টার্টার, ইলেকট্রিক ব্রেকিং এবং Swinburne’s ও Hopkinson’s টেস্ট থেকে নিয়মিত গাণিতিক ও তাত্ত্বিক প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Motor Action, Back EMF (E_b), Self-Regulating Power Conversion & Maximum Mechanical Power Proof (E_b = V/2)',
        body: 'ডিসি মোটরের হৃদপিণ্ড হলো Back EMF (E_b)। এটি ছাড়া কোনো বৈদ্যুতিক শক্তি যান্ত্রিক শক্তিতে রূপান্তরিত হতে পারত না এবং আর্মেচার বিশাল শর্ট-সার্কিট কারেন্ট টেনে পুড়ে যেত।',
        bullets: [
          'Motor Action & Back EMF (E_b): চৌম্বক ক্ষেত্র B-তে l দৈর্ঘ্যের পরিবাহীতে I কারেন্ট প্রবাহিত হলে তার ওপর বল ক্রিয়া করে F = B I l (দিক: **Fleming’s Left-Hand Rule**)। এই বলের টর্কে আর্মেচার ঘুরতে শুরু করলেই পরিবাহীগুলো ফ্লাক্স কাটে এবং সাপ্লাই ভোল্টেজ V-এর বিপরীতমুখী **Back EMF E_b = [[Φ Z N P|60 A]]** উৎপন্ন হয়।',
          'Voltage Equation & Self-Regulating Action: আর্মেচার কারেন্ট I_a = [[V − E_b|R_a]], অর্থাৎ V = E_b + I_a R_a (ব্রাশ ড্রপ থাকলে V = E_b + I_a R_a + V_brush)। লোড বাড়লে মোটরের গতি N সামান্য কমে → E_b কমে → (V − E_b) বাড়ে → I_a স্বয়ংক্রিয়ভাবে বেড়ে বাড়তি টর্ক তৈরি করে! এভাবে E_b গভর্নরের মতো কারেন্ট নিয়ন্ত্রণ করে।',
          'Power Balance Equation: ভোল্টেজ সমীকরণের উভয় পক্ষে I_a গুণ করলে পাই V I_a = E_b I_a + I_a^2 R_a। এখানে V I_a = আর্মেচারে প্রদত্ত বৈদ্যুতিক ইনপুট, I_a^2 R_a = আর্মেচার তাম্র অপচয়, এবং **P_m = E_b I_a** = আর্মেচারে উৎপন্ন মোট যান্ত্রিক ক্ষমতা (Gross Mechanical Power Developed)!',
          'Condition for Maximum Mechanical Power (E_b = [[V|2]]): P_m = V I_a − I_a^2 R_a-কে I_a-এর সাপেক্ষে অন্তরীকরণ করে শূন্য ধরলে: [[dP_m|dI_a]] = V − 2 I_a R_a = 0 ⇒ I_a R_a = [[V|2]]। সুতরাং E_b = V − I_a R_a = ==[[V|2]]==! এবং P_m,max = [[V^2|4 R_a]]।',
          'কেন প্র্যাকটিক্যাল মোটর E_b = [[V|2]]-তে চালানো হয় না? সর্বোচ্চ যান্ত্রিক ক্ষমতার অবস্থায় কেবল আর্মেচারে অর্ধেক শক্তি (I_a^2 R_a = E_b I_a) তাপে নষ্ট হয়, ফলে বৈদ্যুতিক দক্ষতা মাত্র 50% এবং ফিল্ড ও রোটেশনাল লস বাদ দিলে বাণিজ্যিক দক্ষতা সর্বদা **η < 50%** হয়! তাছাড়া I_a = [[V|2 R_a]] রেটেড কারেন্টের অনেক গুণ বেশি হয়ে মোটর পুড়িয়ে ফেলবে।'
        ]
      },
      {
        heading: 'Armature Torque (T_a), Shaft Torque (T_sh), Lost Torque & Speed-Torque Equations',
        body: 'মোটরের ঘূর্ণন বল বা টর্ক (Torque) এবং ঘূর্ণন গতির (Speed) মধ্যে সম্পর্কই নির্ধারণ করে কোন মোটর লিফটে, কোনটি লেদ মেশিনে এবং কোনটি ইলেকট্রিক ট্রেনে ব্যবহার করা হবে।',
        bullets: [
          'Armature (Gross) Torque T_a প্রতিপাদন: আর্মেচারে উৎপন্ন যান্ত্রিক ক্ষমতা P_m = ω T_a = [[2π N|60]] T_a = E_b I_a। এখানে E_b = [[Φ Z N P|60 A]] বসালে উভয় দিক থেকে [[N|60]] কাটাকাটি হয়ে যায়: **T_a = [[P Φ Z I_a|2π A]] = ==0.159 Φ Z I_a [[P|A]]==** N·m! লক্ষ করুন, T_a সরাসরি গতি N-এর ওপর নির্ভরশীল নয়, বরং **T_a ∝ Φ I_a**!',
          'পাওয়ার ও স্পিড থেকে টর্কের দ্রুত সূত্র: T_a = [[60 E_b I_a|2π N]] = ==9.55 [[E_b I_a|N]]== N·m এবং শ্যাফটে লভ্য প্রকৃত টর্ক **T_sh = [[60 P_out|2π N]] = ==9.55 [[P_out|N]]==** N·m (যেখানে 1 / (2π/60) = 9.5493 ≈ 9.55)।',
          'Lost Torque (T_f): মোট আর্মেচার টর্ক T_a-এর একটি অংশ কোর লস ও ফ্রিকশন-উইন্ডেজ লস অতিক্রম করতে ব্যয় হয়: T_f = T_a − T_sh = [[60 P_rot|2π N]]। ফলে P_out = P_m − P_rot।',
          'Speed Equation (গতি সমীকরণ): E_b = [[Φ Z N P|60 A]] থেকে পাই **N ∝ [[E_b|Φ]] = [[V − I_a R_a|Φ]]**। দুটি ভিন্ন লোড বা কন্ট্রোল অবস্থার জন্য অঙ্ক করার গোল্ডেন সূত্র হলো: **[[N_2|N_1]] = [[E_b2|E_b1]] × [[Φ_1|Φ_2]]**।',
          'Speed Regulation (%SR): %SR = [[N_NL − N_FL|N_FL]] × 100%। Shunt মোটরের স্পিড রেগুলেশন খুব ভালো (মাত্র 5–10%, প্রায় স্থির গতি), যেখানে Series মোটরের স্পিড রেগুলেশন অত্যন্ত খারাপ (নো-লোডে গতি অসীমের দিকে ছুটে যায়)।'
        ]
      },
      {
        heading: 'Characteristics of DC Shunt, Series & Compound Motors — Why DC Series Motor Must NEVER Run at No-Load!',
        body: 'DC মোটরের তিনটি চারিত্রিক কার্ভ — T–I_a (Electrical), N–I_a (Speed-Current) এবং N–T (Mechanical) — থেকে BUET ও BCS-এ সরাসরি চিত্র আঁকা ও তুলনামূলক প্রশ্ন আসে।',
        diagram: 'fig-dc-motor-char',
        diagramCaption: 'Fig. 2.1: DC Shunt vs DC Series Motor — Torque vs Armature Current (T–I_a) & Speed vs Torque (N–T) Characteristics',
        bullets: [
          'DC Shunt Motor (Φ ≈ constant): যেহেতু I_sh = V/R_sh স্থির, তাই Φ প্রায় ধ্রুবক। ফলে (১) **T_a ∝ I_a** (মূলবিন্দুগামী সরলরেখা), এবং (২) N ∝ (V − I_a R_a) — লোড বাড়লে I_a R_a ড্রপের কারণে গতি মাত্র 5–10% কমে। তাই এটি **Constant-Speed Motor** (লেদ মেশিন, ড্রিল, সেন্ট্রিফিউগাল পাম্প, ব্লোয়ার ও প্রিন্টিং প্রেসে ব্যবহৃত)।',
          'DC Series Motor (Φ ∝ I_a স্যাচুরেশনের আগে): যেহেতু সম্পূর্ণ আর্মেচার কারেন্ট সিরিজ ফিল্ড দিয়ে যায়, তাই (১) স্যাচুরেশনের আগে **T_a ∝ I_a^2** (প্যারাবোলা — অতি উচ্চ Starting Torque!) এবং স্যাচুরেশনের পর Φ ≈ const হওয়ায় T_a ∝ I_a (সরলরেখা)। (২) N ∝ [[1|I_a]] এবং **N ∝ [[1|√T]]** (আয়তাকার অধিবৃত্ত — লোড বাড়লে গতি দ্রুত কমে যায়, ফলে মোটর ভারী লোডেও ওভারলোড হয় না!)।',
          'কেন DC Series Motor কখনো No-Load-এ চালানো যাবে না? (BUET ফেভারিট!): নো-লোডে I_a → 0, তাই ফ্লাক্স Φ ∝ I_a → 0। যেহেতু N ∝ [[E_b|Φ]], ফ্লাক্স শূন্যের কাছাকাছি নামলেই গতি N → ∞ (বিপজ্জনক Runaway Speed)! এই প্রচণ্ড কেন্দ্রাতিগ বলে (Centrifugal Force) আর্মেচার ওয়াইন্ডিং ছিটকে বেরিয়ে এসে মোটর ধ্বংস হয়ে যাবে। তাই একে কখনো বেল্ট ড্রাইভে (বেল্ট ছিঁড়ে গেলে নো-লোড হয়ে যাবে) চালানো হয় না — সর্বদা গিয়ার দিয়ে সরাসরি লোডে যুক্ত করা হয়!',
          'DC Series Motor-এর প্রয়োগ: অতি উচ্চ স্টার্টিং টর্ক (T ∝ I_a^2) ও স্ব-সীমিত ক্ষমতার কারণে এটি **Electric Traction (রেল/ট্রাম), Cranes, Hoists, Elevators ও Trolleys**-এ অপ্রতিদ্বন্দ্বী।',
          'Compound Motors: **Cumulative Compound** মোটরে শান্ট ফিল্ড থাকায় নো-লোডেও নিরাপদ সর্বোচ্চ গতি থাকে এবং সিরিজ ফিল্ডের কারণে উচ্চ স্টার্টিং টর্ক মেলে — তাই রোলিং মিল, পাঞ্চিং প্রেস, শিয়ার ও এলিভেটরে ব্যবহৃত হয়। **Differential Compound** মোটরে লোড বাড়লে ফ্লাক্স কমে গতি বেড়ে গিয়ে মোটর অস্থিতিশীল হয় — তাই এটি বাস্তবে প্রায় ব্যবহৃত হয় না।'
        ]
      },
      {
        heading: 'Speed Control of DC Motors — Flux Control, Armature Resistance Control & Ward-Leonard System',
        body: 'গতি সমীকরণ N = (V − I_a R_a) / (k Φ) থেকে স্পষ্ট যে তিনটি উপায়ে DC মোটরের গতি নিয়ন্ত্রণ করা যায়: (১) ফিল্ড ফ্লাক্স Φ বদলে, (২) আর্মেচার রোধ R_a বদলে, এবং (৩) সাপ্লাই ভোল্টেজ V বদলে। এদের প্রতিটির কার্যসীমা (বেস স্পিডের উপরে না নিচে) ও টর্ক-পাওয়ার বৈশিষ্ট্য পরীক্ষার মূল বিষয়।',
        bullets: [
          '১. Field Flux Control (ফ্লাক্স নিয়ন্ত্রণ — Above Rated Speed): শান্ট ফিল্ডে সিরিজে রিউস্ট্যাট লাগিয়ে I_sh কমালে ফ্লাক্স Φ কমে এবং N ∝ [[1|Φ]] অনুসারে গতি **রেটেড গতির উপরে (Above Base Speed)** বাড়ে। যেহেতু I_sh খুব কম, তাই পাওয়ার লস নগণ্য ও দক্ষতা খুব বেশি! এটি **Constant Power Drive** (T কমে, N বাড়ে, P = Tω = const)। তবে অতি দুর্বল ফ্লাক্সে কমিউটেশন ও আর্মেচার রিঅ্যাকশন খারাপ হয়।',
          '২. Armature Resistance (Rheostatic) Control (Below Rated Speed): আর্মেচারের সাথে সিরিজে ভেরিয়েবল রোধ R_ext যুক্ত করলে (V − I_a(R_a + R_ext)) কমে এবং গতি **রেটেড গতির নিচে (Below Base Speed)** নামে। এটি **Constant Torque Drive** (Φ ও I_a স্থির)। প্রধান ত্রুটি: R_ext-এ বিশাল I_a^2 R_ext তাম্র লস হয় (কম দক্ষতা) এবং লোড বদলালে স্পিড রেগুলেশন খারাপ হয়ে যায়।',
          '৩. Ward-Leonard Voltage Control (Both Below & Above Rated Speed): একটি 3-phase induction motor দিয়ে একটি আলাদা DC জেনারেটর চালিয়ে তার পরিবর্তনশীল আউটপুট ভোল্টেজ (0 থেকে ±V) সরাসরি মূল DC মোটরের আর্মেচারে দেওয়া হয়। আর্মেচার ভোল্টেজ কমিয়ে-বাড়িয়ে বেস স্পিডের নিচে এবং মোটর ফিল্ড দুর্বল করে বেস স্পিডের উপরে **উভয় দিকেই (Forward & Reverse) স্মুথ স্পিড কন্ট্রোল ও রিজেনারেটিভ ব্রেকিং** পাওয়া যায়! ত্রুটি: ৩টি বড় মেশিন লাগায় প্রাথমিক খরচ বেশি (রোলিং মিল, মাইন হোয়েস্ট ও এলিভেটরে ব্যবহৃত)।',
          '৪. DC Series Motor Speed Control: (ক) **Field Diverter** (সিরিজ ফিল্ডের সমান্তরালে রোধ → ফ্লাক্স কমে → গতি বাড়ে), (খ) **Tapped Field Control** (প্যাঁচ সংখ্যা কমিয়ে গতি বাড়ানো), (গ) **Armature Diverter** (অল্প লোডে খুব কম গতির জন্য), এবং (ঘ) **Series-Parallel Control** (ইলেকট্রিক ট্র্যাকশনে ২টি মোটরকে স্টার্টিংয়ে সিরিজে ও রানিংয়ে প্যারালালে চালানো — দক্ষতা অনেক বেশি!)।',
          '৫. আধুনিক Solid-State Chopper / Thyristor Drive: আধুনিক শিল্পকারখানা ও মেট্রো রেলে ভারী Ward-Leonard সেটের বদলে DC-DC Chopper বা Controlled Rectifier ব্যবহার করে গড় আর্মেচার ভোল্টেজ V_avg = D × V (যেখানে D = Duty Cycle) নিয়ন্ত্রণ করা হয় — এতে দক্ষতা >95% এবং সাড়া দেওয়ার গতি অতি দ্রুত!'
        ]
      },
      {
        heading: 'Starting of DC Motors (3-Point vs 4-Point Starters, NVC & OLC) & Electric Braking Methods',
        body: 'স্থির অবস্থায় (N = 0) মোটরের Back EMF শূন্য (E_b = 0) থাকে। ফলে সরাসরি পূর্ণ ভোল্টেজ দিলে কী বিপর্যয় ঘটে, স্টার্টার কীভাবে তা রক্ষা করে এবং চলন্ত মোটরকে বৈদ্যুতিক উপায়ে কীভাবে থামানো হয় (Electric Braking) — তা এখানে বিস্তারিত আলোচনা করা হলো।',
        bullets: [
          'কেন Starter অপরিহার্য? স্থির অবস্থায় E_b = 0 হওয়ায় সরাসরি রেটেড ভোল্টেজ দিলে স্টার্টিং কারেন্ট I_st = [[V|R_a]]। যেমন V = 220 V, R_a = 0.2 Ω হলে I_st = 1100 A (রেটেড কারেন্টের ১০–২০ গুণ!) — যা আর্মেচার পুড়িয়ে, কমিউটেটরে ফ্ল্যাশওভার ঘটিয়ে এবং সাপ্লাই লাইনে তীব্র ভোল্টেজ ডিপ সৃষ্টি করবে। তাই স্টার্টিংয়ে আর্মেচারের সিরিজে ধাপে ধাপে কমানো যায় এমন রোধ (R_ext) যুক্ত করা হয় যাতে I_st = [[V|R_a + R_ext]] নিরাপদ সীমায় (1.5–2 × I_fl) থাকে।',
          '3-Point Starter (L, F, A টার্মিনাল) — NVC ও OLC: এতে দুটি সুরক্ষা কয়েল থাকে: (১) **No-Volt Coil (NVC / Hold-On Coil)** — শান্ট ফিল্ডের সাথে **সিরিজে** যুক্ত থাকে; সাপ্লাই চলে গেলে বা শান্ট ফিল্ড ওপেন হলে NVC চুম্বকত্ব হারিয়ে হ্যান্ডেলকে স্প্রিংয়ের টানে OFF পজিশনে ফিরিয়ে আনে (ফিল্ড-ওপেন রানঅ্যাওয়ে প্রোটেকশন!)। (২) **Overload Coil (OLC)** — লাইনের সাথে সিরিজে যুক্ত; ওভারলোড হলে প্লানজার উঠে NVC-কে শর্ট করে মোটর বন্ধ করে।',
          '3-Point Starter-এর ত্রুটি ও 4-Point Starter (L1, L2, F, A): ফিল্ড ফ্লাক্স কন্ট্রোল দিয়ে গতি অনেক বাড়াতে I_sh অনেক কমালে 3-Point Starter-এ NVC-র কারেন্টও কমে যায় এবং হ্যান্ডেল অকারণে ট্রিপ করে OFF হয়ে যায়! এর সমাধান **4-Point Starter**, যেখানে NVC-কে শান্ট ফিল্ড থেকে আলাদা করে একটি প্রোটেক্টিভ রোধের মাধ্যমে সরাসরি সাপ্লাইয়ের সমান্তরালে যুক্ত করা হয় (ফলে প্রশস্ত রেঞ্জে ফিল্ড কন্ট্রোল করা যায়, তবে ফিল্ড-ওপেন প্রোটেকশন আলাদা রিলে দিয়ে দিতে হয়)।',
          'Dynamic ও Plugging Braking: (১) **Dynamic (Rheostatic) Braking**: আর্মেচারকে সাপ্লাই থেকে বিচ্ছিন্ন করে (ফিল্ড চালু রেখে) একটি ব্রেকিং রোধ R_B-এর আড়াআড়িতে যুক্ত করা হয়; মোটর জেনারেটর হয়ে গতিশক্তিকে R_B-তে তাপ হিসেবে নষ্ট করে। (২) **Plugging (Reverse-Current Braking)**: চলন্ত অবস্থায় আর্মেচার টার্মিনাল উল্টে দেওয়া হয় (ফিল্ড নয়!), ফলে V ও E_b একই দিকে যোগ হয়ে **I_plug = [[V + E_b|R_a + R_ext]] ≈ [[2V|R_a + R_ext]]** প্রবাহিত হয়ে তীব্রতম ব্রেকিং টর্ক দেয় (সবচেয়ে দ্রুত ব্রেকিং, কিন্তু শূন্য গতিতে সাপ্লাই না কাটলে মোটর উল্টো ঘুরতে শুরু করবে!)।',
          'Regenerative Braking (সবচেয়ে সাশ্রয়ী ব্রেকিং): যখন ওভারহোলিং লোড (যেমন পাহাড় থেকে নামা ট্রেন বা নিচে নামা ক্রেন/হোয়েস্ট) মোটরকে এত জোরে ঘোরায় যে **E_b > V**, তখন আর্মেচার কারেন্ট উল্টে গিয়ে মোটর জেনারেটর হিসেবে সাপ্লাই লাইনে বৈদ্যুতিক শক্তি ফিরিয়ে দেয়! তবে এটি মোটরকে সম্পূর্ণ স্থির (N = 0) করতে পারে না (কারণ N = 0-এ E_b = 0 < V)।'
        ]
      },
      {
        heading: 'Losses, Efficiency & Testing of DC Machines — Swinburne’s Test vs Hopkinson’s Back-to-Back Test',
        body: 'বড় ক্ষমতার DC মেশিনের দক্ষতা (Efficiency) সরাসরি পূর্ণ যান্ত্রিক লোড চাপিয়ে (Brake Test) মাপা ব্যয়বহুল ও বিপুল শক্তি অপচয়কারী। তাই প্রকৌশলীরা দুটি চমৎকার পরোক্ষ/রিজেনারেটিভ টেস্ট ব্যবহার করেন — Swinburne’s Test এবং Hopkinson’s Test।',
        bullets: [
          'DC মেশিনের লসসমূহ ও সর্বোচ্চ দক্ষতা: (১) **Variable Loss** — আর্মেচার তাম্র লস (I_a^2 R_a) ও সিরিজ ফিল্ড লস (I_se^2 R_se), (২) **Constant Losses** — কোর/আয়রন লস (P_h + P_e), মেকানিক্যাল (ফ্রিকশন + উইন্ডেজ) লস এবং শান্ট ফিল্ড কপার লস (V I_sh), (৩) **Stray Load Losses** (~1% of output)। সর্বোচ্চ দক্ষতার শর্ত: **Variable Loss = Constant Losses**।',
          'Direct Brake Test (ছোট মোটরের জন্য): শ্যাফটে পুলি ও বেল্ট লাগিয়ে সরাসরি যান্ত্রিক লোড চাপিয়ে টর্ক T_sh = (W_1 − W_2) R ও দক্ষতা মাপা হয়। এটি কেবল ছোট মোটরে (<5 kW) সম্ভব কারণ বড় মোটরে সমস্ত শক্তি ঘর্ষণ-তাপে অপচয় হয়।',
          'Swinburne’s Test (No-Load Indirect Test): মেশিনটিকে রেটেড ভোল্টেজ V ও রেটেড গতিতে **No-Load অবস্থায় মোটর হিসেবে** চালিয়ে নো-লোড কারেন্ট I_0 মাপা হয়। এখান থেকে P_const = V I_0 − I_a0^2 R_a বের করে যেকোনো লোডে মোটর ও জেনারেটর উভয় মোডের দক্ষতা নির্ণয় করা যায়। সীমাবদ্ধতা: (১) এটি **DC Series Motor-এ করা যায় না** (নো-লোডে রানঅ্যাওয়ে!), (২) ফুল-লোড তাপমাত্রা বৃদ্ধি ও কমিউটেশন পরীক্ষা করা যায় না।',
          'Hopkinson’s Test (Regenerative / Back-to-Back Test): দুটি **হুবহু একই (Identical)** শান্ট মেশিনকে যান্ত্রিকভাবে শ্যাফটে কাপল এবং বৈদ্যুতিকভাবে প্যারালালে যুক্ত করা হয়। একটি **মোটর** হিসেবে চলে দ্বিতীয়টিকে **জেনারেটর** হিসেবে ঘোরায়, আর জেনারেটরের আউটপুট পাওয়ার সরাসরি মোটরের ইনপুটে ফিরে যায়! বাহ্যিক সাপ্লাই থেকে কেবল **দুটি মেশিনের মোট লস (V I_1)** টানা হয়।',
          'Hopkinson’s Test-এর সুবিধা ও Field’s Test: (১) উভয় মেশিনকে **প্রকৃত ফুল-লোডে** চালিয়ে তাপমাত্রা বৃদ্ধি (Heat Run) ও স্পার্কলেস কমিউটেশন যাচাই করা যায়, (২) ফুল-লোড হওয়া সত্ত্বেও মেইনস থেকে খুব সামান্য পাওয়ার খরচ হয়! দুটি একই **DC Series Motor** পরীক্ষা করতে অনুরূপ পদ্ধতি হলো **Field’s Test** (যাতে জেনারেটর আলাদা লোড রোধে পাওয়ার দেয়)।'
        ]
      }
    ],
    tables: [
      {
        title: 'DC Shunt vs Series vs Cumulative Compound vs Differential Compound Motors',
        headers: ['Property', 'DC Shunt Motor', 'DC Series Motor', 'Cumulative Compound', 'Differential Compound'],
        rows: [
          ['Field Connection', 'Parallel with armature (high R_sh)', 'Series with armature (low R_se)', 'Both shunt & series aiding (Φ_sh + Φ_se)', 'Shunt & series opposing (Φ_sh − Φ_se)'],
          ['Flux vs Load', 'Nearly constant Φ', 'Φ ∝ I_a (up to saturation)', 'Increases with load', 'Decreases with load'],
          ['Torque Relation', 'T_a ∝ I_a (linear)', 'T_a ∝ I_a² (before sat.)', 'High starting torque', 'Low starting torque'],
          ['Speed-Load Behavior', 'Nearly constant (drops 5–10%)', 'Inversely proportional (N ∝ 1/I_a)', 'Drops more than shunt (~15–25%)', 'Speed RISES with load (unstable!)'],
          ['No-Load Safety', 'Completely safe (finite N_NL)', 'DANGEROUS (runaway N → ∞!)', 'Safe (limited by shunt field)', 'Safe at no-load, unstable on overload'],
          ['Starting Torque', 'Moderate (~1.5× FL)', 'Very High (~3–5× FL)', 'High (~2.5–3.5× FL)', 'Poor'],
          ['Speed Regulation', 'Best (low %SR)', 'Very poor', 'Moderate', 'Zero or Negative %SR'],
          ['Ease of Speed Control', 'Very easy (flux & armature)', 'Field diverter / series-parallel', 'Easy', 'Rarely used'],
          ['Typical Applications', 'Lathes, drills, pumps, fans, presses', 'Electric traction, cranes, hoists', 'Rolling mills, shears, elevators', 'Experimental constant-speed labs only']
        ]
      },
      {
        title: 'Speed Control Methods of DC Motors — Operating Region, Drive Type & Trade-Offs',
        headers: ['Control Method', 'Speed Range vs Base', 'Drive Type', 'Efficiency & Key Characteristics'],
        rows: [
          ['Field Flux Control (Shunt)', 'Above Rated Speed', 'Constant Power Drive', 'High efficiency (low I_sh² R loss); limited by commutation/armature reaction'],
          ['Armature Resistance Control', 'Below Rated Speed', 'Constant Torque Drive', 'Poor efficiency (heavy I_a² R_ext heat loss); poor speed regulation'],
          ['Ward-Leonard Voltage Control', 'Both Below & Above (0 to ±N)', 'Const. Torque (<N_b) & Const. Power (>N_b)', 'Smooth 4-quadrant control & regenerative braking; high initial cost (3 machines)'],
          ['Solid-State Chopper / Rectifier', 'Both Below & Above', 'Const. Torque / Const. Power', 'Modern replacement for Ward-Leonard; compact, >95% efficient, fast response'],
          ['Series Field Diverter', 'Above Rated Speed (Series)', 'Reduced Flux Drive', 'Parallel resistor bypasses part of I_a from series field ⇒ Φ drops ⇒ N rises'],
          ['Tapped Field Control', 'Above Rated Speed (Series)', 'Stepped Flux Drive', 'Fewer series field turns switched in ⇒ weaker Φ ⇒ higher speed (traction)'],
          ['Armature Diverter', 'Below Rated Speed (Series)', 'High Torque Low Speed', 'Parallel R across armature draws extra I_se (strong Φ) while lowering I_a'],
          ['Series-Parallel Control', '2 Base Speeds (Series: ½N, Par: N)', 'Traction Dual-Motor Drive', 'Very high efficiency in electric trains; low starting loss']
        ]
      },
      {
        title: 'DC Motor Starters, Electric Braking & Machine Testing Methods — Reference Matrix',
        headers: ['Device / Method', 'Working Mechanism', 'Primary Advantage', 'Limitation / Crucial Exam Trap'],
        rows: [
          ['3-Point Starter', 'NVC in series with shunt field; OLC in line', 'Built-in field-open runaway protection', 'False tripping during wide-range field-weakening speed control'],
          ['4-Point Starter', 'NVC directly across supply via protective R', 'Works smoothly with wide field control', 'No inherent protection against accidental shunt field open-circuit'],
          ['Dynamic Braking', 'Armature disconnected from V & shorted via R_B', 'Simple, smooth braking; no supply surge', 'Braking torque falls to zero at low speed; energy wasted as heat in R_B'],
          ['Plugging Braking', 'Armature leads reversed while running (V + E_b)', 'Highest / fastest braking torque', 'Huge braking current (~2V/R); must cut power at zero speed or reverses!'],
          ['Regenerative Braking', 'Overhauling load forces E_b > V (energy→mains)', 'Saves energy (returns power to grid)', 'Cannot bring motor to complete standstill (requires E_b > V)'],
          ['Brake Test (Direct)', 'Mechanical pulley/belt load on shaft', 'Directly measures true output & η', 'Limited to small motors (<5 kW); wastes 100% power as friction heat'],
          ['Swinburne’s Test', 'No-load motor run at rated V & N', 'Very low power loss; predicts η at any load', 'CANNOT be done on Series motor; no heat-run or stray-load check'],
          ['Hopkinson’s Test', '2 identical shunt machines back-to-back', 'Full-load heat run + commutation at tiny loss', 'Requires two identical coupled DC machines'],
          ['Field’s Test', '2 identical series machines (motor drives gen)', 'Tests series motors safely under load', 'Not regenerative (gen feeds load resistor); stray losses assumed equal']
        ]
      }
    ],
    formulas: [
      'Back EMF & Motor Voltage Equation: E_b = [[Φ Z N P|60 A]]  |  V = E_b + I_a R_a + V_brush  |  I_a = [[V − E_b − V_brush|R_a]]',
      'Mechanical Power Developed & Max Power Condition: P_m = E_b I_a = V I_a − I_a^2 R_a  |  P_m,max at E_b = [[V|2]]  (η < 50%)',
      'Armature & Shaft Torque: T_a = [[P Φ Z I_a|2π A]] = 0.159 Φ Z I_a [[P|A]] = 9.55 [[E_b I_a|N]] N·m  |  T_sh = 9.55 [[P_out|N]] N·m',
      'Speed Equation & Two-Point Speed Ratio: N ∝ [[E_b|Φ]] = [[V − I_a R_a|Φ]]  |  [[N_2|N_1]] = [[E_b2|E_b1]] × [[Φ_1|Φ_2]]',
      'Torque Ratios (Shunt vs Unsaturated Series): Shunt: [[T_2|T_1]] = [[I_a2|I_a1]]  |  Series: [[T_2|T_1]] = ([[I_a2|I_a1]])^2  |  Series Speed: [[N_2|N_1]] = [[E_b2|E_b1]] × [[I_a1|I_a2]]',
      'Speed Regulation: %SR = [[N_NL − N_FL|N_FL]] × 100%',
      'Starting Current & External Starter Resistance: I_st(DOL) = [[V|R_a]]  |  I_st(limited) = [[V|R_a + R_st]] ⇒ R_st = [[V|I_st]] − R_a',
      'Plugging Braking Current: I_plug = [[V + E_b|R_a + R_plug]]  ⇒  R_plug = [[V + E_b|I_plug]] − R_a',
      'Swinburne’s Test (Motor Efficiency): P_const = V I_0 − I_a0^2 R_a  |  η_m = [[V I − (I_a^2 R_a + P_const)|V I]] × 100%',
      'Hopkinson’s Test (Approx. Identical Machines, Neglecting I_sh): η_m = η_g ≈ √([[I_2|I_1 + I_2]]) × 100%'
    ],
    workedExamples: [
      {
        title: 'DC Shunt Motor — Back EMF, Mechanical Power, Armature & Shaft Torque and Efficiency',
        problem: 'A 250 V DC shunt motor takes a line current of 52 A while running at 1000 rpm. The armature resistance is 0.2 Ω, shunt field resistance is 125 Ω, and constant rotational (iron + friction) losses are 600 W. Calculate: (a) back EMF E_b, (b) gross mechanical power P_m and armature torque T_a, (c) shaft output power P_out and shaft torque T_sh, and (d) overall motor efficiency η.',
        steps: `Given Data:
V = 250 V, I_L = 52 A, N = 1000 rpm
R_a = 0.2 Ω, R_sh = 125 Ω, P_rot = 600 W

Step 1 (শান্ট ফিল্ড কারেন্ট I_sh ও আর্মেচার কারেন্ট I_a নির্ণয়):
I_sh = [[V|R_sh]] = [[250|125]] = ==2 A==
মোটরে লাইন কারেন্ট ভাগ হয়ে আর্মেচার ও শান্ট ফিল্ডে যায়:
I_a = I_L − I_sh = 52 − 2 = ==50 A==

Step 2 (Part a — Back EMF, E_b নির্ণয়):
Formula: E_b = V − I_a R_a
E_b = 250 − (50 × 0.2) = 250 − 10 = ==240 V==

Step 3 (Part b — যান্ত্রিক ক্ষমতা P_m ও আর্মেচার টর্ক T_a নির্ণয়):
P_m = E_b × I_a = 240 × 50 = ==12,000 W (12 kW)==
Formula: T_a = [[60 P_m|2π N]]
T_a = [[60 × 12000|2π × 1000]] = [[720|6.2832]] = ==114.59 N·m==

Step 4 (Part c — শ্যাফট আউটপুট P_out ও শ্যাফট টর্ক T_sh নির্ণয়):
P_out = P_m − P_rot = 12000 − 600 = ==11,400 W (11.4 kW)==
Formula: T_sh = [[60 P_out|2π N]]
T_sh = [[60 × 11400|2π × 1000]] = [[684|6.2832]] = ==108.86 N·m==
(Note: Lost Torque T_f = 114.59 − 108.86 = 5.73 N·m ✓)

Step 5 (Part d — মোটরের দক্ষতা η নির্ণয়):
Input Power, P_in = V × I_L = 250 × 52 = ==13,000 W==
Formula: η = [[P_out|P_in]] × 100%
η = [[11400|13000]] × 100% = ==87.69%==

Answer: E_b = ==240 V==  |  T_a = ==114.59 N·m==  |  T_sh = ==108.86 N·m==  |  η = ==87.69%==`,
        shortcut: 'মোটরের প্রতিটি অঙ্কে শুরুতেই I_a = I_L − I_sh (বিয়োগ!) নিশ্চিত করুন, এবং T_a = 9.55 × (P_m / N) ব্যবহার করলে ২ সেকেন্ডে টর্ক বের হয়!'
      },
      {
        title: 'Speed Control of DC Shunt Motor — Armature Resistance vs Field Flux Weakening (Constant Torque)',
        problem: 'A 220 V DC shunt motor with R_a = 0.5 Ω runs at 800 rpm while drawing an armature current of 20 A. Assuming constant load torque, calculate the new speed when: (a) an external resistance of 2.5 Ω is inserted in series with the armature, and (b) the external resistance is removed and the field flux is weakened by 20%.',
        steps: `Given Data:
V = 220 V, R_a = 0.5 Ω, N_1 = 800 rpm, I_a1 = 20 A
Condition: Load torque T is constant (T_2 = T_1 ⇒ Φ_2 I_a2 = Φ_1 I_a1)

Step 1 (প্রাথমিক Back EMF, E_b1 নির্ণয়):
E_b1 = V − I_a1 R_a = 220 − (20 × 0.5) = 220 − 10 = ==210 V==

Step 2 (Part a — আর্মেচারে R_ext = 2.5 Ω যোগ করলে নতুন গতি N_2):
ফ্লাক্স স্থির (Φ_2 = Φ_1) এবং টর্ক স্থির ⇒ I_a2 = I_a1 = 20 A।
মোট আর্মেচার সার্কিট রোধ = R_a + R_ext = 0.5 + 2.5 = 3.0 Ω।
E_b2 = V − I_a2 (R_a + R_ext) = 220 − (20 × 3.0) = 220 − 60 = ==160 V==
Formula: [[N_2|N_1]] = [[E_b2|E_b1]] × [[Φ_1|Φ_2]]
N_2 = 800 × [[160|210]] × 1 = ==609.52 rpm== (রেটেড গতির নিচে!)

Step 3 (Part b — ফিল্ড ফ্লাক্স 20% কমালে অর্থাৎ Φ_2 = 0.8 Φ_1 হলে নতুন গতি):
BUET-এর ক্লাসিক ট্র্যাপ: টর্ক স্থির (Φ_2 I_a2 = Φ_1 I_a1) হওয়ায় ফ্লাক্স কমলে আর্মেচার কারেন্ট I_a বাড়বে!
I_a2 = I_a1 × [[Φ_1|Φ_2]] = [[20|0.8]] = ==25 A==
নতুন Back EMF:
E_b2 = 220 − (25 × 0.5) = 220 − 12.5 = ==207.5 V==
Formula: N_2 = N_1 × [[E_b2|E_b1]] × [[Φ_1|Φ_2]]
N_2 = 800 × [[207.5|210]] × [[1|0.8]]
= 800 × 0.9881 × 1.25 = ==988.10 rpm== (রেটেড গতির উপরে!)

Answer: (a) With 2.5 Ω series resistance: N_2 = ==609.52 rpm==  |  (b) With 20% flux weakening: N_2 = ==988.10 rpm==`,
        shortcut: 'ফিল্ড ফ্লাক্স কমালে এবং টর্ক স্থির বললে কখনোই I_a2 = I_a1 ধরবেন না! T ∝ Φ I_a ধ্রুবক থেকে অবশ্যই আগে I_a2 = I_a1 × (Φ_1 / Φ_2) বের করতে হবে।'
      },
      {
        title: 'DC Series Motor — Speed Runaway & Quadratic Torque Change (Unsaturated Core)',
        problem: 'A 240 V DC series motor has armature resistance R_a = 0.2 Ω and series field resistance R_se = 0.3 Ω. It draws 40 A and runs at 900 rpm. Assuming the magnetic circuit is unsaturated (Φ ∝ I_a), find the new speed and the ratio of new torque to original torque when the current drops to 20 A.',
        diagram: 'fig-dc-motor-char',
        diagramCaption: 'Fig. 2.1: DC Series Motor Hyperbolic N–T Curve (Halving Current Nearly Doubles Speed & Cuts Torque to ¼)',
        steps: `Given Data:
V = 240 V, R_a = 0.2 Ω, R_se = 0.3 Ω ⇒ Total R_m = R_a + R_se = 0.5 Ω
State 1: I_1 = 40 A, N_1 = 900 rpm
State 2: I_2 = 20 A; Unsaturated core ⇒ Φ_2 / Φ_1 = I_2 / I_1

Step 1 (উভয় অবস্থায় Back EMF নির্ণয়):
Formula: E_b = V − I (R_a + R_se)
E_b1 = 240 − (40 × 0.5) = 240 − 20 = ==220 V==
E_b2 = 240 − (20 × 0.5) = 240 − 10 = ==230 V==

Step 2 (নতুন গতি N_2 নির্ণয়):
Formula: [[N_2|N_1]] = [[E_b2|E_b1]] × [[Φ_1|Φ_2]] = [[E_b2|E_b1]] × [[I_1|I_2]]
N_2 = 900 × [[230|220]] × [[40|20]]
= 900 × [[23|22]] × 2
= [[41400|22]] = ==1881.82 rpm==
(লক্ষ করুন: কারেন্ট অর্ধেক হতেই গতি দ্বিগুণেরও বেশি হয়ে গেছে — তাই নো-লোডে I → 0 হলে গতি বিপজ্জনকভাবে অসীমে ছোটে!)

Step 3 (টর্ক অনুপাত T_2 / T_1 নির্ণয়):
Formula (Unsaturated Series Motor: T ∝ Φ I_a ∝ I_a^2):
[[T_2|T_1]] = ([[I_2|I_1]])^2
= ([[20|40]])^2 = ([[1|2]])^2 = ==0.25 (বা 25%)==

Answer: New Speed N_2 = ==1881.82 rpm==  |  Torque Ratio T_2 / T_1 = ==0.25 (1 : 4)==`,
        shortcut: 'অসম্পৃক্ত (Unsaturated) DC Series মোটরে কারেন্ট অর্ধেক করলে টর্ক চার ভাগের এক ভাগ (1/4) হয় এবং গতি প্রায় দ্বিগুণ হয়ে যায়!'
      },
      {
        title: 'DC Shunt Motor — Direct Starting Surge, External Starter Resistance & Plugging Braking Resistance',
        problem: 'A 220 V DC shunt motor has an armature resistance of 0.4 Ω and a rated full-load armature current of 40 A. Calculate: (a) the starting current if switched Direct-On-Line (DOL) without a starter, (b) external starting resistance R_st to limit starting current to 1.5 times full-load current, and (c) external resistance R_plug required in the armature circuit to limit the initial plugging braking current from full-load speed to 80 A.',
        steps: `Given Data:
V = 220 V, R_a = 0.4 Ω, I_a,fl = 40 A
Max allowed starting current: I_st = 1.5 × 40 = 60 A
Max allowed plugging current: I_plug = 80 A

Step 1 (Part a — স্টার্টার ছাড়া Direct-On-Line স্টার্টিং কারেন্ট):
স্থির অবস্থায় N = 0 ⇒ E_b = 0।
Formula: I_st(DOL) = [[V|R_a]]
I_st(DOL) = [[220|0.4]] = ==550 A==  (যা ফুল-লোডের [[550|40]] = 13.75 গুণ!)

Step 2 (Part b — স্টার্টিং কারেন্ট 60 A-এ সীমিত রাখতে প্রয়োজনীয় R_st):
Formula: I_st = [[V|R_a + R_st]]  ⇒  R_a + R_st = [[V|I_st]]
R_a + R_st = [[220|60]] = 3.667 Ω
∴ R_st = 3.667 − 0.4 = ==3.267 Ω==

Step 3 (Part c — ফুল-লোড গতি থেকে প্লাগিং ব্রেকিংয়ের জন্য R_plug):
ফুল-লোডে Back EMF:
E_b = V − I_a,fl R_a = 220 − (40 × 0.4) = 220 − 16 = ==204 V==
প্লাগিংয়ের মুহূর্তে আর্মেচার টার্মিনাল উল্টে দেওয়ায় V ও E_b একই দিকে যোগ হয়:
Formula: I_plug = [[V + E_b|R_a + R_plug]]
R_a + R_plug = [[220 + 204|80]] = [[424|80]] = ==5.3 Ω==
∴ R_plug = 5.3 − 0.4 = ==4.9 Ω==

Answer: (a) DOL Starting Current = ==550 A==  |  (b) R_st = ==3.267 Ω==  |  (c) R_plug = ==4.9 Ω==`,
        shortcut: 'স্টার্টিংয়ে লবে থাকে কেবল V (কারণ E_b = 0), কিন্তু প্লাগিং ব্রেকিংয়ে লবে থাকে (V + E_b) ≈ 2V — তাই একই কারেন্ট সীমাবদ্ধ করতে প্লাগিংয়ে প্রায় দ্বিগুণ রোধ লাগে!'
      },
      {
        title: 'Swinburne’s No-Load Test — Predicting Full-Load Motor Efficiency (B.L. Theraja Classic)',
        problem: 'A 250 V DC shunt motor running on no-load takes a line current of 6 A. The armature resistance is 0.25 Ω and the shunt field resistance is 125 Ω. Using Swinburne’s test data, calculate the efficiency of the machine when running as a motor and drawing a line current of 82 A from a 250 V supply.',
        steps: `Given Data:
V = 250 V, No-load line current I_0 = 6 A
R_a = 0.25 Ω, R_sh = 125 Ω
Load line current as motor: I = 82 A

Step 1 (নো-লোড অবস্থায় শান্ট কারেন্ট ও আর্মেচার কারেন্ট নির্ণয়):
I_sh = [[V|R_sh]] = [[250|125]] = ==2 A==
No-load armature current: I_a0 = I_0 − I_sh = 6 − 2 = ==4 A==

Step 2 (স্থির লস P_const নির্ণয় — Iron + Friction + Shunt Field Loss):
No-load total input: P_0 = V × I_0 = 250 × 6 = ==1500 W==
No-load armature Cu loss: P_cu,a0 = I_a0^2 × R_a = 4^2 × 0.25 = ==4 W==
যেহেতু নো-লোডে আউটপুট শূন্য, তাই সম্পূর্ণ P_0 থেকে কেবল 4 W আর্মেচার লস বাদ দিলেই মোট স্থির লস (Rotational + Shunt Field) পাওয়া যায়:
P_const = P_0 − P_cu,a0 = 1500 − 4 = ==1496 W==
(Verification: P_sh = 250 × 2 = 500 W ⇒ P_rot = 1496 − 500 = 996 W ✓)

Step 3 (লোড অবস্থায় I = 82 A-এ মোট লস ও আউটপুট নির্ণয়):
Load armature current: I_a = I − I_sh = 82 − 2 = ==80 A==
Armature Cu loss: P_cu,a = I_a^2 × R_a = (80)^2 × 0.25 = 6400 × 0.25 = ==1600 W==
Total Losses = P_const + P_cu,a = 1496 + 1600 = ==3096 W==
Motor Input Power: P_in = V × I = 250 × 82 = ==20,500 W==
Motor Output Power: P_out = P_in − Total Losses = 20500 − 3096 = ==17,404 W==

Step 4 (দক্ষতা η_m নির্ণয়):
Formula: η_m = [[P_out|P_in]] × 100%
η_m = [[17404|20500]] × 100% = ==84.90%==

Answer: Constant Losses = ==1496 W==  |  Motor Efficiency at 82 A = ==84.90%==`,
        shortcut: 'Swinburne টেস্টে P_const = V I_0 − I_a0² R_a সরাসরি শান্ট ফিল্ড লসকে অন্তর্ভুক্ত করে রাখে — তাই লোড লস হিসাব করার সময় শান্ট ফিল্ড লস যেন দুবার যোগ না হয়ে যায় সেদিকে সতর্ক থাকুন!'
      }
    ],
    setterTraps: [
      'Trap 1 — সর্বোচ্চ যান্ত্রিক ক্ষমতার অবস্থায় দক্ষতা 50% লেখা: E_b = V/2 হলে কেবল আর্মেচারের বৈদ্যুতিক দক্ষতা 50%, কিন্তু ফিল্ড ও রোটেশনাল লস বাদ দিলে প্রকৃত বাণিজ্যিক দক্ষতা সর্বদা 50%-এর চেয়ে কম (η < 50%)!',
      'Trap 2 — DC Shunt Motor-এর শান্ট ফিল্ড চলন্ত অবস্থায় খুলে গেলে মোটর থেমে যাবে ভাবা: সম্পূর্ণ উল্টো! ফিল্ড ওপেন হলে Φ → অবশিষ্ট চুম্বকত্ব (অতি ক্ষুদ্র), ফলে N ∝ 1/Φ অনুসারে মোটর বিপজ্জনক Runaway গতিতে ছুটে গিয়ে ধ্বংস হয়ে যাবে!',
      'Trap 3 — DC Series Motor-এ Swinburne’s Test করা যায় ভাবা: Swinburne’s Test একটি No-load টেস্ট, কিন্তু DC Series মোটর কখনোই নো-লোডে চালানো যায় না — তাই Series মোটরে Swinburne’s Test অসম্ভব!',
      'Trap 4 — Plugging-এ ফিল্ড ও আর্মেচার উভয় টার্মিনাল একসাথে উল্টে দেওয়া: উভয় টার্মিনাল একসাথে উল্টালে টর্কের দিক (T ∝ Φ I_a) একই থাকে এবং মোটর একই দিকে ঘুরতেই থাকে — ব্রেকিং হয় না! প্লাগিংয়ের জন্য কেবল আর্মেচার (অথবা কেবল ফিল্ড) উল্টাতে হয়।',
      'Trap 5 — Flux Weakening অঙ্কে I_a স্থির ধরে নেওয়া: Constant Torque লোডে ফ্লাক্স Φ কমালে T = k Φ I_a ঠিক রাখতে আর্মেচার কারেন্ট I_a অবশ্যই বেড়ে যাবে (I_a2 = I_a1 × Φ_1/Φ_2)!',
      'Trap 6 — Shunt Motor-এ I_a = I_L + I_sh বসানো: এটি জেনারেটরের সূত্র! মোটরের জন্য সর্বদা I_a = I_L − I_sh এবং E_b = V − I_a R_a।'
    ],
    uncommonFramework: 'BCS Technical EEE 200 Written বা BUET AE-তে DC মোটরের যেকোনো অচেনা অঙ্ক বা কনসেপচুয়াল প্রশ্ন সমাধানের ৫ ধাপ: (১) মোটরের ধরন (Shunt / Series / Compound) চিহ্নিত করে সঠিকভাবে I_a ও E_b = V − I_a R_a নির্ণয় করুন; (২) স্পিড বা টর্ক পরিবর্তনের অঙ্কে প্রথমেই দুটি সমীকরণ পাশাপাশি লিখুন — N_2/N_1 = (E_b2/E_b1)(Φ_1/Φ_2) এবং T_2/T_1 = (Φ_2/Φ_1)(I_a2/I_a1); (৩) প্রশ্নে ‘Constant Torque’ নাকি ‘Constant Power’ নাকি ‘T ∝ N² (fan load)’ বলা আছে তা মার্ক করুন; (৪) তাত্ত্বিক প্রশ্নে অবশ্যই T–I_a ও N–T কার্ভ আঁকুন এবং ফ্লাক্সের ভৌত ভূমিকা ব্যাখ্যা করুন; (৫) একক (rpm, N·m, W, %) মিলিয়ে উত্তর বক্স করুন।',
    mcqs: [
      { q: 'The direction of rotation of a DC motor is determined by:', options: ['Fleming’s Right-Hand Rule', 'Fleming’s Left-Hand Rule', 'Lenz’s Law only', 'Biot-Savart Law'], ans: 1, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Rule:\n• DC Generator (EMF direction) → Fleming’s Right-Hand Rule.\n• DC Motor (Force / Rotation direction) → ==Fleming’s Left-Hand Rule==.' },
      { q: 'A DC motor develops maximum mechanical power when the Back EMF (E_b) equals:', options: ['V', 'V / 2', 'V / 4', '2V'], ans: 1, examTag: 'PGCB / BPDB AE', tag: 'PGCB / BPDB AE', exp: 'Proof:\nP_m = V I_a − I_a^2 R_a\n[[dP_m|dI_a]] = 0 ⇒ V − 2 I_a R_a = 0 ⇒ I_a R_a = [[V|2]]\n∴ E_b = V − I_a R_a = ==V / 2==' },
      { q: 'At the condition of maximum mechanical power development in a DC motor, the overall commercial efficiency is:', options: ['Exactly 100%', 'Greater than 50%', 'Less than 50%', 'Exactly 75%'], ans: 2, examTag: 'BUET / DESCO AE', tag: 'BUET / DESCO AE', exp: 'Concept:\nE_b = [[V|2]] অবস্থায় কেবল আর্মেচারের দক্ষতা = [[E_b|V]] = 50%। এর সাথে ফিল্ড লস ও রোটেশনাল লস বাদ দিলে প্রকৃত বাণিজ্যিক দক্ষতা সর্বদা ==Less than 50%==!' },
      { q: 'Which DC motor must NEVER be started without a mechanical load connected to its shaft?', options: ['DC Shunt motor', 'DC Series motor', 'Cumulative compound motor', 'Separately excited motor'], ans: 1, examTag: 'BCS Tech / DPDC AE', tag: 'BCS Tech / DPDC AE', exp: 'Concept:\n==DC Series motor==-এ Φ ∝ I_a। নো-লোডে I_a ≈ 0 ⇒ Φ ≈ 0 ⇒ N ∝ [[E_b|Φ]] → ∞ (বিপজ্জনক Runaway Speed)!' },
      { q: 'Before magnetic saturation, the armature torque of a DC Series motor is proportional to:', options: ['I_a', 'I_a²', '1 / I_a', '√I_a'], ans: 1, examTag: 'NWPGCL / APSCL AE', tag: 'NWPGCL / APSCL AE', exp: 'Formula:\nT_a ∝ Φ I_a\nস্যচুরেশনের আগে সিরিজ মোটরে Φ ∝ I_a ⇒ T_a ∝ ==I_a^2== (প্যারাবোলিক — অতি উচ্চ স্টার্টিং টর্ক)!' },
      { q: 'If the shunt field circuit of a running DC shunt motor accidentally opens at light load, the motor will:', options: ['Stop immediately', 'Run at dangerously high speed', 'Reverse its direction of rotation', 'Run at half its rated speed'], ans: 1, examTag: 'BUET / PGCB Trap', tag: 'BUET / PGCB Trap', exp: 'Concept:\nশান্ট ফিল্ড ওপেন হলে ফ্লাক্স কমে কেবল অবশিষ্ট চুম্বকত্বে (Φ_r ≈ 0) নেমে আসে। ফলে N ∝ [[E_b|Φ]] অনুসারে মোটর ==Run at dangerously high speed==!' },
      { q: 'A 250 V DC shunt motor has R_a = 0.2 Ω and R_sh = 125 Ω. When taking a line current of 52 A, what is its Back EMF?', options: ['240 V', '239.6 V', '260 V', '245 V'], ans: 0, examTag: 'BPDB / Theraja', tag: 'BPDB / Theraja', exp: 'Step 1:\nI_sh = [[250|125]] = 2 A\nI_a = 52 − 2 = 50 A\n\nStep 2:\nE_b = V − I_a R_a = 250 − (50 × 0.2) = ==240 V==' },
      { q: 'If a DC motor develops 12 kW gross mechanical power at 1000 rpm, what is its armature torque?', options: ['95.5 N·m', '114.59 N·m', '120 N·m', '720 N·m'], ans: 1, examTag: 'DESCO / DPDC AE', tag: 'DESCO / DPDC AE', exp: 'Formula:\nT_a = [[60 P_m|2π N]]\n\nStep 1:\nT_a = [[60 × 12000|2π × 1000]] = ==114.59 N·m==' },
      { q: 'Which speed control method of a DC shunt motor provides speeds ABOVE the rated (base) speed?', options: ['Armature resistance control', 'Field flux weakening control', 'Armature voltage reduction', 'Armature diverter control'], ans: 1, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Formula:\nN ∝ [[V − I_a R_a|Φ]]\nফিল্ড কারেন্ট কমিয়ে ফ্লাক্স দুর্বল করলে (==Field flux weakening control==) গতি রেটেড গতির উপরে ওঠে (Constant Power Drive)।' },
      { q: 'Ward-Leonard system is primarily used for:', options: ['Power factor correction', 'Wide-range smooth speed control of DC motors', 'Testing DC series motors', 'Reducing transformer core loss'], ans: 1, examTag: 'PGCB / APSCL AE', tag: 'PGCB / APSCL AE', exp: 'Concept:\n==Ward-Leonard system== পরিবর্তনশীল ভোল্টেজের DC জেনারেটর ব্যবহার করে শূন্য থেকে রেটেড গতির নিচে ও উপরে এবং উভয় দিকে (Forward/Reverse) মসৃণ স্পিড কন্ট্রোল দেয়।' },
      { q: 'In a 3-Point DC motor starter, the No-Volt Coil (NVC) is connected:', options: ['In series with the armature', 'In series with the shunt field winding', 'Directly across the AC mains', 'In parallel with the overload coil'], ans: 1, examTag: 'BUET / NWPGCL AE', tag: 'BUET / NWPGCL AE', exp: 'Concept:\n3-Point স্টার্টারে NVC ==In series with the shunt field winding== যুক্ত থাকে। (আর 4-Point স্টার্টারে NVC আলাদা প্রোটেক্টিভ রোধ দিয়ে সরাসরি সাপ্লাইয়ের সমান্তরালে থাকে।)' },
      { q: 'Why is a 4-Point starter preferred over a 3-Point starter when wide-range field-weakening speed control is needed?', options: ['It costs less', 'NVC holding current stays independent of shunt field current', 'It eliminates starting resistance', 'It doubles the starting torque'], ans: 1, examTag: 'BCS Tech / DPDC AE', tag: 'BCS Tech / DPDC AE', exp: 'Concept:\n3-Point স্টার্টারে ফিল্ড কারেন্ট কমালে NVC-র টান দুর্বল হয়ে হ্যান্ডেল ট্রিপ করে। 4-Point স্টার্টারে ==NVC holding current stays independent of shunt field current== হওয়ায় ট্রিপিং সমস্যা হয় না।' },
      { q: 'Which electric braking method returns mechanical kinetic energy back to the electrical supply mains?', options: ['Dynamic (Rheostatic) braking', 'Plugging', 'Regenerative braking', 'Mechanical friction braking'], ans: 2, examTag: 'BPDB / PGCB AE', tag: 'BPDB / PGCB AE', exp: 'Concept:\n==Regenerative braking==-এ ওভারহোলিং লোডের কারণে E_b > V হলে কারেন্ট উল্টে গিয়ে পাওয়ার সাপ্লাই লাইনে ফিরে যায়।' },
      { q: 'Which electric braking method produces the HIGHEST braking torque and requires reversing the armature terminals?', options: ['Dynamic braking', 'Regenerative braking', 'Plugging', 'Eddy-current braking'], ans: 2, examTag: 'BUET / DESCO AE', tag: 'BUET / DESCO AE', exp: 'Concept:\n==Plugging==-এ আর্মেচার টার্মিনাল উল্টে দেওয়ায় V ও E_b যোগ হয়ে I_plug = [[V + E_b|R_a + R_plug]] প্রবাহিত হয় এবং সর্বাধিক ব্রেকিং টর্ক সৃষ্টি করে।' },
      { q: 'If BOTH the armature terminals AND the field terminals of a DC shunt motor are reversed simultaneously, the motor will:', options: ['Reverse its direction of rotation', 'Continue rotating in the SAME direction', 'Stop immediately', 'Burn out immediately'], ans: 1, examTag: 'BCS Tech Trap', tag: 'BCS Tech Trap', exp: 'Formula:\nT ∝ Φ × I_a\nউভয়ের দিক উল্টালে (−Φ) × (−I_a) = +Φ I_a ⇒ টর্কের দিক অপরিবর্তিত থাকে, তাই মোটর ==Continue rotating in the SAME direction==!' },
      { q: 'Swinburne’s test CANNOT be performed on a DC Series motor because:', options: ['Its armature resistance is too high', 'It is a no-load test and a series motor runs dangerously fast at no-load', 'It requires two identical machines', 'Series motors have zero iron loss'], ans: 1, examTag: 'PGCB / BREB AE', tag: 'PGCB / BREB AE', exp: 'Concept:\nSwinburne’s test-এ মেশিনকে No-load-এ চালাতে হয়; কিন্তু DC Series মোটর নো-লোডে বিপজ্জনক গতিতে ছোটে — তাই ==It is a no-load test and a series motor runs dangerously fast at no-load==।' },
      { q: 'Hopkinson’s test on two identical DC shunt machines is also known as:', options: ['No-load test', 'Regenerative or Back-to-Back test', 'Retardation test', 'Blocked-rotor test'], ans: 1, examTag: 'BUET / APSCL AE', tag: 'BUET / APSCL AE', exp: 'Concept:\nHopkinson’s test-এ জেনারেটরের আউটপুট সরাসরি মোটরে ফেরত যায় এবং ফুল-লোডেও মেইনস থেকে কেবল লস টানা হয়; তাই একে ==Regenerative or Back-to-Back test== বলে।' },
      { q: 'A 220 V DC shunt motor has R_a = 0.4 Ω. What external resistance is needed to limit the starting current to 50 A?', options: ['4.4 Ω', '4.0 Ω', '4.8 Ω', '2.2 Ω'], ans: 1, examTag: 'DPDC / NWPGCL AE', tag: 'DPDC / NWPGCL AE', exp: 'Formula:\nR_a + R_st = [[V|I_st]]\n\nStep 1:\n0.4 + R_st = [[220|50]] = 4.4 Ω\n∴ R_st = 4.4 − 0.4 = ==4.0 Ω==' },
      { q: 'A 240 V DC series motor (R_a + R_se = 0.5 Ω) runs at 900 rpm taking 40 A. If current drops to 20 A (unsaturated), the new speed is approximately:', options: ['450 rpm', '940 rpm', '1800 rpm', '1882 rpm'], ans: 3, examTag: 'B.L. Theraja / BUET AE', tag: 'B.L. Theraja / BUET AE', exp: 'Step 1:\nE_b1 = 240 − 40(0.5) = 220 V\nE_b2 = 240 − 20(0.5) = 230 V\n\nStep 2:\nN_2 = 900 × [[230|220]] × [[40|20]] = ==1881.8 rpm ≈ 1882 rpm==' },
      { q: 'Which DC motor is most suitable for heavy-duty industrial applications like rolling mills, punching presses, and shears?', options: ['DC Shunt motor', 'Cumulative Compound motor', 'Differential Compound motor', 'Permanent magnet motor'], ans: 1, examTag: 'BCS Tech / BPDB AE', tag: 'BCS Tech / BPDB AE', exp: 'Concept:\nরোলিং মিল ও পাঞ্চিং প্রেসে হঠাৎ বিশাল পিক লোড (উচ্চ টর্ক) এবং আবার মাঝে মাঝে নো-লোড অবস্থা উভয়ই আসে। ==Cumulative Compound motor== উচ্চ স্টার্টিং টর্ক ও নিরাপদ নো-লোড গতি উভয়ই নিশ্চিত করে।' }
    ],
    written: [
      {
        q: 'Derive the condition for maximum mechanical power developed in a DC motor (E_b = V/2). Prove mathematically why the overall commercial efficiency at this condition is ALWAYS less than 50%, and state two practical reasons why DC motors are never operated at this point.',
        marks: '8 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: 'ভোল্টেজ সমীকরণ V = E_b + I_a R_a → যান্ত্রিক ক্ষমতা P_m = V I_a − I_a² R_a → dP_m/dI_a = 0 থেকে E_b = V/2 প্রমাণ → দক্ষতা η < 50% প্রমাণ → ২টি বাস্তব কারণ।',
        modelAnswer: `Part (a) — Condition for Maximum Mechanical Power:
একটি DC মোটরের আর্মেচার ভোল্টেজ সমীকরণ:
V = E_b + I_a R_a
উভয় পক্ষে আর্মেচার কারেন্ট I_a গুণ করলে:
V I_a = E_b I_a + I_a^2 R_a
এখানে আর্মেচারে উৎপন্ন মোট যান্ত্রিক ক্ষমতা:
P_m = E_b I_a = V I_a − I_a^2 R_a

Step 1 (I_a-এর সাপেক্ষে অন্তরীকরণ করে সর্বোচ্চ মানের শর্ত):
[[dP_m|dI_a]] = V − 2 I_a R_a = 0
⇒ I_a R_a = [[V|2]]
(দ্বিতীয় অন্তরক [[d^2 P_m|dI_a^2]] = −2 R_a < 0 হওয়ায় এটি নিশ্চিতভাবে সর্বোচ্চ মান!)

Step 2 (Back EMF E_b-এর মান):
E_b = V − I_a R_a = V − [[V|2]] = ==[[V|2]]==  (Proved!)
এবং সর্বোচ্চ যান্ত্রিক ক্ষমতা: P_m,max = [[V|2]] × [[V|2 R_a]] = ==[[V^2|4 R_a]]==।

Part (b) — Proof that Efficiency < 50%:
আর্মেচারের বৈদ্যুতিক রূপান্তর দক্ষতা:
η_elec = [[P_m|V I_a]] = [[E_b I_a|V I_a]] = [[E_b|V]] = [[V / 2|V]] = 0.5 = ==50%==
কিন্তু বাস্তব মোটরে এর বাইরেও শান্ট ফিল্ড লস (V I_sh), আয়রন লস ও ফ্রিকশন-উইন্ডেজ লস (P_rot) বিদ্যমান থাকে। ফলে শ্যাফট আউটপুট P_out < P_m এবং মোট ইনপুট P_in > V I_a।
∴ η_commercial = [[P_out|P_in]] < [[P_m|V I_a]] = 50%  ⇒  ==η_commercial < 50%== (Proved!)

Part (c) — Two Practical Reasons Why Motors Are Never Run at E_b = V/2:
1. অসহনীয় তাম্র অপচয় ও অতি-নিম্ন দক্ষতা (<50%): অর্ধেকের বেশি শক্তি তাপে রূপান্তরিত হয়ে আর্মেচার ইনসুলেশন পুড়িয়ে ফেলবে।
2. বিপজ্জনক আর্মেচার কারেন্ট: I_a = [[V|2 R_a]] সাধারণত রেটেড কারেন্টের ৫–১০ গুণ হয়, যা মোটরের রেটেড থার্মাল ও কমিউটেশন সীমার অনেক বাইরে।`
      },
      {
        q: 'Sketch and compare the T–I_a and N–T characteristics of DC Shunt and DC Series motors. Explain physically why a DC Series motor must NEVER be started without a load and why it is universally used in electric traction and cranes.',
        marks: '10 Marks • BCS Technical EEE Written / BUET / BPDB AE',
        diagram: 'fig-dc-motor-char',
        diagramCaption: 'Fig. 2.1: Comparative T–I_a and N–T Characteristics of DC Shunt vs DC Series Motors',
        framework: 'টর্ক ও স্পিডের মূল সূত্র (T ∝ Φ I_a, N ∝ E_b/Φ) → Shunt কার্ভ ব্যাখ্যা → Series কার্ভ ব্যাখ্যা (প্যারাবোলা ও অধিবৃত্ত) → নো-লোড রানঅ্যাওয়ে ব্যাখ্যা → ট্র্যাকশন/ক্রেন উপযোগিতা।',
        modelAnswer: `Part (a) — Characteristics Comparison (Refer to Fig. 2.1):
মৌলিক সূত্র: T_a ∝ Φ I_a  এবং  N ∝ [[V − I_a R_a|Φ]]

1. DC Shunt Motor (Φ ≈ constant):
• T–I_a কার্ভ: Φ স্থির হওয়ায় T_a ∝ I_a — অর্থাৎ মূলবিন্দুগামী সরলরেখা।
• N–T কার্ভ: লোড টর্ক বাড়লে কেবল I_a R_a ড্রপের কারণে গতি সামান্য (5–10%) কমে। তাই N–T কার্ভটি প্রায় আনুভূমিক সরলরেখা (Constant-Speed Motor)।

2. DC Series Motor (Φ ∝ I_a before saturation):
• T–I_a কার্ভ: স্যাচুরেশনের আগে Φ ∝ I_a হওয়ায় **T_a ∝ I_a^2** (ঊর্ধ্বমুখী প্যারাবোলা); স্যাচুরেশনের পর Φ স্থির হলে এটি সরলরেখায় পরিণত হয়।
• N–T কার্ভ: N ∝ [[1|I_a]] এবং T ∝ I_a^2 হওয়ায় **N ∝ [[1|√T]]** — অর্থাৎ আয়তাকার অধিবৃত্ত (Rectangular Hyperbola)। হালকা লোডে গতি অনেক বেশি এবং ভারী লোডে গতি দ্রুত কমে যায়।

Part (b) — Why DC Series Motor Must NEVER Run at No-Load:
নো-লোড অবস্থায় মোটর অতি সামান্য কারেন্ট (I_a → 0) টানে। যেহেতু সিরিজ ফিল্ড আর্মেচারের সাথে সিরিজে যুক্ত, তাই ফ্লাক্স Φ ∝ I_a → 0 (কেবল ক্ষুদ্র অবশিষ্ট চুম্বকত্ব থাকে)। ফলে গতি সমীকরণ N ∝ [[E_b|Φ]] অনুসারে গতি **অসীমের দিকে (Runaway Speed)** ধাবিত হয়। তীব্র কেন্দ্রাতিগ বলে (Centrifugal Force) আর্মেচার কয়েল ও কমিউটেটর ছিটকে ভেঙে মোটরটি সম্পূর্ণ ধ্বংস হয়ে যাবে। এজন্য সিরিজ মোটরকে কখনো বেল্ট ড্রাইভে চালানো হয় না।

Part (c) — Why Ideal for Electric Traction & Cranes:
1. অতি উচ্চ স্টার্টিং টর্ক (T ∝ I_a^2): ভারী ট্রেন বা ক্রেনের স্থির জড়তা ভেঙে চালু করার জন্য বিপুল স্টার্টিং টর্ক দেয়।
2. স্ব-সুরক্ষামূলক ওভারলোড বৈশিষ্ট্য: পাহাড়ে ওঠার সময় বা ভারী বোঝা তোলার সময় টর্ক বাড়লে এর গতি স্বয়ংক্রিয়ভাবে কমে যায় (N ∝ 1/√T), ফলে পাওয়ার চাহিদা (P = Tω) সীমিত থাকে এবং মোটর ওভারলোড হয় না।`
      },
      {
        q: 'Compare 3-Point and 4-Point DC motor starters, explaining the exact roles of the No-Volt Coil (NVC) and Overload Coil (OLC). Why does a 3-Point starter fail during wide-range field-weakening speed control?',
        marks: '8 Marks • DESCO / DPDC / BREB AE Written',
        framework: 'স্টার্টারের প্রয়োজনীয়তা → NVC ও OLC-এর কাজ → 3-Point স্টার্টারে NVC সংযোগ ও ফিল্ড-উইকেনিং সমস্যা → 4-Point স্টার্টারের সমাধান ও তুলনামূলক সীমাবদ্ধতা।',
        modelAnswer: `Part (a) — Role of Starter, NVC & OLC:
স্থির অবস্থায় E_b = 0 হওয়ায় সরাসরি সাপ্লাই দিলে I_st = [[V|R_a]] রেটেড কারেন্টের ১০–২০ গুণ হয়ে আর্মেচার পুড়িয়ে ফেলবে। স্টার্টার ধাপে ধাপে বাহ্যিক রোধ R_ext কমিয়ে মোটরকে নিরাপদে চালু করে।
• No-Volt Coil (NVC / Hold-On Coil): এটি একটি ইলেক্ট্রোম্যাগনেট যা রানিং অবস্থায় স্টার্টার হ্যান্ডেলকে ON পজিশনে ধরে রাখে। বিদ্যুৎ চলে গেলে NVC ডিম্যাগনেটাইজ হয় এবং স্প্রিং হ্যান্ডেলকে OFF পজিশনে ফিরিয়ে আনে — যাতে বিদ্যুৎ ফিরে এলে মোটর আবার স্টার্টিং রোধ ছাড়া চালু হয়ে পুড়ে না যায়!
• Overload Coil (OLC): এটি সাপ্লাই লাইনের সিরিজে যুক্ত থাকে। মোটরে অতিরিক্ত লোড কারেন্ট প্রবাহিত হলে OLC-র প্লানজার উঠে NVC-র দুই প্রান্ত শর্ট-সার্কিট করে দেয়, ফলে হ্যান্ডেল OFF-এ ফিরে গিয়ে মোটরকে রক্ষা করে।

Part (b) — Failure of 3-Point Starter in Field-Weakening Control:
3-Point স্টার্টারে (টার্মিনাল L, F, A) NVC কয়েলটি **শান্ট ফিল্ডের সাথে সিরিজে** যুক্ত থাকে। সুবিধা হলো শান্ট ফিল্ড ছিঁড়ে গেলে NVC কারেন্ট শূন্য হয়ে মোটরকে Runaway গতি থেকে বাঁচায়।
কিন্তু রেটেড গতির অনেক উপরে চালাতে ফিল্ড রিউস্ট্যাট বাড়িয়ে যখন শান্ট ফিল্ড কারেন্ট I_sh অনেক কমানো হয়, তখন NVC-র মধ্য দিয়েও একই ক্ষুদ্র কারেন্ট যায়। ফলে NVC-র চুম্বকীয় টান স্প্রিংয়ের টানের চেয়ে কমে গিয়ে **হ্যান্ডেল অকারণে ট্রিপ করে OFF হয়ে যায়!**

Part (c) — How 4-Point Starter Solves This:
4-Point স্টার্টারে (টার্মিনাল L1, L2, F, A) NVC-কে শান্ট ফিল্ড সার্কিট থেকে আলাদা করে একটি কারেন্ট-লিমিটিং প্রোটেক্টিভ রোধের মাধ্যমে সরাসরি সাপ্লাইয়ের আড়াআড়িতে যুক্ত করা হয়। ফলে ফিল্ড রিউস্ট্যাট যতই পরিবর্তন করা হোক না কেন, NVC-র কারেন্ট ও হোল্ডিং ফোর্স সর্বদা স্থির থাকে এবং প্রশস্ত রেঞ্জে স্পিড কন্ট্রোল করা যায় (তবে এতে ফিল্ড-ওপেন সুরক্ষার জন্য আলাদা রিলে লাগাতে হয়)।`
      },
      {
        q: 'In a Hopkinson’s regenerative test on two identical 250 V DC shunt machines, the current drawn from the supply by the armature loop is 15 A and the generator armature delivers 85 A to the motor armature. The field currents of the motor and generator are 2.5 A and 3.0 A respectively, and the armature resistance of each machine is 0.08 Ω. Calculate the full-load efficiency of both the motor and the generator.',
        marks: '10 Marks • BUET / PGCB / NWPGCL AE Written',
        framework: 'I_am ও I_ag নির্ণয় → আর্মেচার কপার লস → সাপ্লাই পাওয়ার থেকে দুটি মেশিনের মোট স্ট্রে/রোটেশনাল লস ও প্রতি মেশিনের স্ট্রে লস → জেনারেটর ও মোটরের আলাদা আলাদা দক্ষতা নির্ণয়।',
        modelAnswer: `Given Data:
Supply voltage, V = 250 V
Supply current to armature loop, I_1 = 15 A
Generator armature current, I_ag = I_2 = 85 A
Motor field current, I_fm = 2.5 A; Generator field current, I_fg = 3.0 A
Armature resistance of each machine, R_a = 0.08 Ω

Step 1 (মোটর আর্মেচার কারেন্ট I_am নির্ণয়):
মোটর আর্মেচার সাপ্লাই থেকে I_1 এবং জেনারেটর থেকে I_2 উভয় কারেন্ট গ্রহণ করে:
I_am = I_1 + I_2 = 15 + 85 = ==100 A==

Step 2 (উভয় মেশিনের আর্মেচার তাম্র লস নির্ণয়):
Motor armature Cu loss: P_cu,m = I_am^2 × R_a = (100)^2 × 0.08 = ==800 W==
Generator armature Cu loss: P_cu,g = I_ag^2 × R_a = (85)^2 × 0.08 = 7225 × 0.08 = ==578 W==

Step 3 (প্রতি মেশিনের স্ট্রে/রোটেশনাল লস P_s নির্ণয়):
আর্মেচার লুপে সাপ্লাই থেকে গৃহীত মোট ক্ষমতা = V × I_1 = 250 × 15 = ==3750 W==
এই ক্ষমতা দুটি মেশিনের আর্মেচার কপার লস ও রোটেশনাল লস পূরণ করে:
Total stray (iron + friction) loss of both machines = 3750 − (800 + 578) = 3750 − 1378 = ==2372 W==
যেহেতু দুটি মেশিন হুবহু সমান, প্রতি মেশিনের রোটেশনাল লস:
P_s = [[2372|2]] = ==1186 W==

Step 4 (জেনারেটরের ফুল-লোড দক্ষতা η_g নির্ণয়):
Generator output: P_out,g = V × I_2 = 250 × 85 = ==21,250 W==
Generator field loss: P_fg = V × I_fg = 250 × 3.0 = ==750 W==
Generator total losses = P_cu,g + P_fg + P_s = 578 + 750 + 1186 = ==2514 W==
η_g = [[P_out,g|P_out,g + Total Gen Losses]] × 100%
= [[21250|21250 + 2514]] × 100% = [[21250|23764]] × 100% = ==89.42%==

Step 5 (মোটরের ফুল-লোড দক্ষতা η_m নির্ণয়):
Motor field loss: P_fm = V × I_fm = 250 × 2.5 = ==625 W==
Motor total input: P_in,m = V I_am + V I_fm = (250 × 100) + 625 = ==25,625 W==
Motor total losses = P_cu,m + P_fm + P_s = 800 + 625 + 1186 = ==2611 W==
Motor shaft output: P_out,m = 25625 − 2611 = ==23,014 W==
η_m = [[P_out,m|P_in,m]] × 100%
= [[23014|25625]] × 100% = ==89.81%==

Answer: Generator Efficiency η_g = ==89.42%==  |  Motor Efficiency η_m = ==89.81%==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: Single-Phase Transformers (Part I) — Principle, EMF Equation, Core Losses, Equivalent Circuit & Phasor Diagrams
  // =========================================================================
  {
    id: 'eee-mac-ch3-xfmr-basics-equiv',
    title: 'Chapter 3: Single-Phase Transformers (Part I) — Principle, EMF Equation, Core Losses, Equivalent Circuit & Phasor Diagrams',
    textbook: 'B.L. Theraja (Vol. II, Ch. 32) • Stephen J. Chapman (Ch. 2) • Fitzgerald & Kingsley • BCS Technical EEE 200 Written & Power Sector AE',
    basicsBn: 'ট্রান্সফরমার (Transformer) হলো একটি স্থির (Static) তড়িৎ-চৌম্বকীয় যন্ত্র যা ফ্যারাডের পারস্পরিক আবেশ সূত্র (Faraday’s Law of Mutual Induction) কাজে লাগিয়ে ফ্রিকোয়েন্সি (f) অপরিবর্তিত রেখে AC বৈদ্যুতিক শক্তিকে এক ভোল্টেজ লেভেল থেকে অন্য ভোল্টেজ লেভেলে রূপান্তর করে। যেহেতু এতে কোনো ঘূর্ণায়মান অংশ নেই, তাই ঘর্ষণ বা উইন্ডেজ লস শূন্য এবং এর দক্ষতা সর্বোচ্চ (95–99.5%)! BCS Technical EEE 200 Written Paper II এবং PGCB, BPDB, DESCO, DPDC, BREB, NWPGCL ও APSCL Assistant Engineer পরীক্ষায় ট্রান্সফরমার সবচেয়ে গুরুত্বপূর্ণ অধ্যায় — কারণ ট্রান্সফরমারের EMF সমীকরণ (E = 4.44 f N Φ_m), কেন ট্রান্সফরমার DC-তে কাজ করে না ও পুড়ে যায়, CRGO সিলিকন স্টিল কোর ও কোর লস (P_h ও P_e), নো-লোড ফ্যাজর, ইম্পিড্যান্স রেফারিং (R_01, X_01, R_02, X_02) এবং তুল্য সার্কিট থেকে প্রায় প্রতি পরীক্ষায়ই সরাসরি প্রশ্ন আসে। এই অধ্যায়ে B.L. Theraja ও Chapman-এর সম্পূর্ণ প্রথমার্ধ ধাপে ধাপে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Working Principle (Mutual Induction) & Why a Transformer NEVER Works on DC',
        body: 'একটি সিঙ্গেল-ফেজ ট্রান্সফরমারে দুটি বৈদ্যুতিকভাবে বিচ্ছিন্ন কিন্তু চৌম্বকীয়ভাবে সংযুক্ত কয়েল — প্রাইমারি (N_1) ও সেকেন্ডারি (N_2) — একটি সাধারণ ল্যামিনেটেড কোর-এর ওপর প্যাঁচানো থাকে। এটি সর্বদা Constant-Frequency, Constant-Power (আদর্শ অবস্থায় V_1 I_1 = V_2 I_2) ডিভাইস।',
        bullets: [
          'Faraday’s Law of Mutual Induction: প্রাইমারি ওয়াইন্ডিংয়ে সাইনুসয়েডাল AC ভোল্টেজ V_1 প্রয়োগ করলে কোরে একটি পরিবর্তনশীল চৌম্বক ফ্লাক্স φ = Φ_m sin(ωt) তৈরি হয়। এই পরিবর্তনশীল ফ্লাক্স উভয় ওয়াইন্ডিংকে লিংক করে প্রাইমারিতে স্ব-আবিষ্ট ব্যাক EMF e_1 = −N_1 [[dφ|dt]] এবং সেকেন্ডারিতে পারস্পরিক আবিষ্ট EMF e_2 = −N_2 [[dφ|dt]] সৃষ্টি করে।',
          'Constant Frequency & Power Transfer: সেকেন্ডারি ভোল্টেজের ফ্রিকোয়েন্সি সর্বদা প্রাইমারি সাপ্লাইয়ের ফ্রিকোয়েন্সির সমান থাকে (f_2 = f_1, যেমন বাংলাদেশে 50 Hz)। ট্রান্সফরমার কোনো শক্তি তৈরি করে না, বরং এক ভোল্টেজ-কারেন্ট লেভেল থেকে অন্য লেভেলে শক্তি স্থানান্তর করে (Step-Up: V_2 > V_1, I_2 < I_1; Step-Down: V_2 < V_1, I_2 > I_1)।',
          'উচ্চ দক্ষতার কারণ (Static Device): যেহেতু ট্রান্সফরমারে কোনো ঘূর্ণায়মান অংশ (Rotating Parts) নেই, তাই এতে ঘর্ষণ ও উইন্ডেজ লস সম্পূর্ণ শূন্য! ফলে আধুনিক পাওয়ার ট্রান্সফরমারের পূর্ণ-লোড দক্ষতা ==96% থেকে 99.5%== পর্যন্ত হয়ে থাকে।',
          'কেন Transformer কখনোই DC-তে কাজ করে না? (BCS & BUET-এর প্রিয় প্রশ্ন!): যদি 220 V AC ট্রান্সফরমারের প্রাইমারিতে 220 V DC সংযুক্ত করা হয়, তবে ধ্রুবক DC কারেন্ট একটি **স্থির (Constant) ফ্লাক্স** তৈরি করে যার পরিবর্তনের হার শূন্য ([[dφ|dt]] = 0)! ফলে (১) সেকেন্ডারিতে আবিষ্ট EMF **E_2 = 0 V** (কোনো আউটপুট নেই), এবং (২) প্রাইমারিতে কোনো বাধা দেওয়ার মতো **Self-Induced Back EMF (E_1 = 0)** তৈরি হয় না!',
          'DC দিলে প্রাইমারি ওয়াইন্ডিং পুড়ে যাওয়ার কারণ: AC অবস্থায় প্রাইমারি কারেন্ট সীমাবদ্ধ থাকে উচ্চ রিঅ্যাক্ট্যান্স (X_L = 2πfL) ও ব্যাক EMF (E_1 ≈ V_1) দ্বারা। কিন্তু DC অবস্থায় f = 0 ⇒ X_L = 0 এবং E_1 = 0 হওয়ায় প্রাইমারি কারেন্ট কেবল ক্ষুদ্র ওহমিক রোধ R_1 দ্বারা নির্ধারিত হয়: I_DC = [[V_DC|R_1]] (যা রেটেড কারেন্টের ৫০–১০০ গুণ!)। এই প্রচণ্ড শর্ট-সার্কিট কারেন্ট মুহূর্তের মধ্যে প্রাইমারি কয়েলকে **পুড়িয়ে ছাই করে (Burn Out)** দেবে!'
        ]
      },
      {
        heading: 'Construction — Core-Type vs Shell-Type, CRGO Silicon Steel Laminations, Core Losses & Cooling',
        body: 'ট্রান্সফরমারের কোর-এর উপাদান, ল্যামিনেশনের পুরুত্ব এবং কোরের জ্যামিতিক গঠন (Core-type বনাম Shell-type) সরাসরি এর দক্ষতা, লিকেজ রিঅ্যাক্ট্যান্স, ইনসুলেশন খরচ এবং মেরামতযোগ্যতা নির্ধারণ করে।',
        bullets: [
          'Core-Type vs Shell-Type Construction: **Core-Type**-এ ওয়াইন্ডিং কোরকে ঘিরে থাকে (2টি লিম্ব, 1টি ম্যাগনেটিক পাথ, লিকেজ তুলনামূলক বেশি, কুলিং ও মেরামত সহজ → **High Voltage, High Power** ট্রান্সফরমারে ব্যবহৃত)। **Shell-Type**-এ কোর ওয়াইন্ডিংকে ঘিরে থাকে (3টি লিম্ব, 2টি সমান্তরাল ম্যাগনেটিক পাথ, মাঝের লিম্ব দ্বিগুণ প্রস্থের, স্যান্ডউইচ কয়েল, যান্ত্রিক শক্তি বেশি → **Low Voltage, High Current** ট্রান্সফরমারে ব্যবহৃত)।',
          'LV ও HV ওয়াইন্ডিং বসানোর নিয়ম: কনসেন্ট্রিক (Concentric) কয়েলে সর্বদা **LV (Low Voltage) ওয়াইন্ডিং কোরের কাছাকাছি (ভেতরে)** এবং **HV (High Voltage) ওয়াইন্ডিং বাইরে** বসানো হয়! কারণ LV ওয়াইন্ডিংকে গ্রাউন্ডেড কোর থেকে ইনসুলেট করতে অনেক কম ইনসুলেশন লাগে এবং বাইরের HV ওয়াইন্ডিংয়ে ট্যাপিং (Tap Changer) বসানো সহজ হয়।',
          'CRGO Silicon Steel (0.35 mm Laminations): আধুনিক পাওয়ার ট্রান্সফরমারের কোর **Cold-Rolled Grain-Oriented (CRGO) Silicon Steel** (~3–4% Si)-এর 0.35 mm পুরু ভার্নিশ/অক্সাইড-কোটেড ল্যামিনেশন দিয়ে তৈরি। সিলিকন **Hysteresis Loss (P_h)** কমায় ও রেজিস্টিভিটি বাড়ায়, আর পাতলা ল্যামিনেশন **Eddy Current Loss (P_e)** কমায়। ল্যামিনেশনগুলোর মাঝে সামান্য ইনসুলেশন গ্যাপ থাকায় **Stacking Factor (k_s ≈ 0.9)** হয়: A_i (Net Iron Area) = k_s × A_g (Gross Area)।',
          'Core Losses (হিস্টেরেসিস ও এডি কারেন্ট লস): (১) Steinmetz Hysteresis Loss: **P_h = η B_m^1.6 f V_core** (বা সাধারণভাবে B_m^x f); (২) Eddy Current Loss: **P_e = K_e B_m^2 f^2 t^2 V_core** (এখানে t = ল্যামিনেশন পুরুত্ব)। **BUET সোনালি ফর্মুলা**: যেহেতু B_m ∝ [[V|f]], তাই P_e ∝ ([[V|f]])^2 × f^2 = ==V^2== — অর্থাৎ **স্থির ভোল্টেজে এডি কারেন্ট লস ফ্রিকোয়েন্সি f-এর ওপর নির্ভর করে না!**',
          'Transformer Oil, Breather & Buchholz Relay: মিনারেল অয়েল দুটি কাজ করে — **কুলিং ও ইনসুলেশন**। শ্বাস নেওয়ার সময় আর্দ্রতা শোষণ করতে **Silica Gel Breather** (শুষ্ক অবস্থায় নীল/কমলা, আর্দ্র হলে গোলাপি/সাদা) এবং ট্যাংক ও কনজারভেটরের সংযোগ পাইপে অভ্যন্তরীণ গ্যাস-ফল্ট শনাক্ত করতে **Buchholz Relay** (>500 kVA অয়েল-কুলড ট্রান্সফরমারে) ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Exact EMF Equation Derivation (E = 4.44 f N Φ_m), Ratios (a & K) & Why Rated in kVA',
        body: 'সাইনুসয়েডাল কোর ফ্লাক্স থেকে ট্রান্সফরমারের RMS ভোল্টেজ সমীকরণ প্রতিপাদন (Derivation) এবং কেন ট্রান্সফরমারের রেটিং kW-এর বদলে kVA-তে দেওয়া হয় — তা BCS Technical EEE Written-এর সবচেয়ে কমন প্রশ্ন।',
        bullets: [
          'EMF সমীকরণ প্রতিপাদন: ধরা যাক কোর ফ্লাক্স φ(t) = Φ_m sin(ωt) যেখানে ω = 2πf এবং Φ_m = B_m A_i। ফ্যারাডের সূত্রানুসারে তাৎক্ষণিক আবিষ্ট EMF: e_1 = −N_1 [[dφ|dt]] = −N_1 ω Φ_m cos(ωt) = N_1 (2πf) Φ_m sin(ωt − 90°)।',
          'সর্বোচ্চ (Peak) ও RMS মান: এখান থেকে সর্বোচ্চ EMF E_m1 = 2π f N_1 Φ_m। যেহেতু সাইন ওয়েভের জন্য E_rms = [[E_m|√2]] এবং [[2π|√2]] = √2 π ≈ ==4.4429 ≈ 4.44==, তাই **E_1 = ==4.44 f N_1 Φ_m==** এবং **E_2 = ==4.44 f N_2 Φ_m==** ভোল্ট! (লক্ষ করুন: আবিষ্ট EMF e_1, e_2 মূল ফ্লাক্স Φ_m থেকে সর্বদা **90° পিছিয়ে (Lag)** থাকে!)।',
          'EMF per Turn (E_t) ও কোর ফ্লাক্স: [[E_1|N_1]] = [[E_2|N_2]] = 4.44 f Φ_m = E_t। যেহেতু প্রাইমারি ইম্পিড্যান্স ড্রপ নগণ্য, তাই V_1 ≈ E_1 = 4.44 f N_1 Φ_m ⇒ ==Φ_m ∝ [[V_1|f]]==। সুতরাং V/f অনুপাত ধ্রুবক থাকলে কোর ফ্লাক্স Φ_m ও B_m ধ্রুবক থাকে!',
          'Turns Ratio (a) vs Transformation Ratio (K): (B.L. Theraja ও Chapman-এর চিহ্ন খেয়াল রাখুন!) **Turns Ratio a = [[N_1|N_2]] = [[E_1|E_2]] = [[V_1|V_2]] = [[I_2|I_1]]**; আর **Voltage Transformation Ratio K = [[1|a]] = [[N_2|N_1]] = [[E_2|E_1]] = [[V_2|V_1]] = [[I_1|I_2]]**। (K > 1 হলে Step-Up, K < 1 হলে Step-Down)।',
          'কেন Transformer-এর রেটিং kW-এর বদলে kVA-তে দেওয়া হয়? ট্রান্সফরমারের সর্বোচ্চ সীমা নির্ধারিত হয় তাপমাত্রা বৃদ্ধির (অর্থাৎ মোট লসের) দ্বারা। এর **Copper Loss (I^2 R)** নির্ভর করে কেবল **কারেন্ট I**-এর ওপর এবং **Core/Iron Loss** নির্ভর করে কেবল **ভোল্টেজ V**-এর ওপর — কোনো লসই লোডের পাওয়ার ফ্যাক্টর (cos φ)-এর ওপর নির্ভর করে না! নির্মাতা জানেন না গ্রাহক কী পাওয়ার ফ্যাক্টরের লোড লাগাবেন; তাই মোট লস নির্ধারিত হয় V × I অর্থাৎ **kVA** দ্বারা!'
        ]
      },
      {
        heading: 'Ideal vs Practical Transformer at No-Load — Core-Loss Branch (R_0, X_m) & No-Load Phasor',
        body: 'সেকেন্ডারি খোলা (Open-Circuit, I_2 = 0) থাকা অবস্থায় একটি আদর্শ ট্রান্সফরমার শূন্য কারেন্ট টানে; কিন্তু বাস্তব ট্রান্সফরমার রেটেড কারেন্টের মাত্র **2% থেকে 5%** পরিমাণ নো-লোড কারেন্ট I_0 টানে — যার দুটি লম্ব উপাংশ রয়েছে।',
        bullets: [
          'আদর্শ (Ideal) ট্রান্সফরমারের ৪টি অনুমান: (১) শূন্য ওয়াইন্ডিং রোধ (R_1 = R_2 = 0), (২) শূন্য লিকেজ ফ্লাক্স (X_1 = X_2 = 0), (৩) অসীম পারমিয়াবিলিটি (μ → ∞, শূন্য ম্যাগনেটাইজিং কারেন্ট), এবং (৪) শূন্য কোর লস (P_i = 0, দক্ষতা 100%)।',
          'বাস্তব ট্রান্সফরমারের No-Load Current (I_0): সেকেন্ডারি ওপেন থাকলে প্রাইমারি একটি ক্ষুদ্র কারেন্ট I_0 টানে যা সাপ্লাই ভোল্টেজ V_1 থেকে খুব বড় কোণ φ_0 (75°–85°, অর্থাৎ খুব কম নো-লোড পাওয়ার ফ্যাক্টর cos φ_0 ≈ 0.1–0.25 lagging)-এ পিছিয়ে থাকে। এর দুটি লম্ব উপাংশ:',
          '১. Core-Loss / Working / Active Component (I_w বা I_c): V_1-এর সাথে **একই দশায় (In-phase)** থাকে এবং কোরের হিস্টেরেসিস ও এডি কারেন্ট লস সরবরাহ করে: **I_w = I_0 cos φ_0**, ফলে সমান্তরাল কোর-লস রোধ **R_0 = [[V_1|I_w]]** এবং নো-লোড পাওয়ার P_0 = V_1 I_0 cos φ_0 = V_1 I_w = [[V_1^2|R_0]]।',
          '২. Magnetizing / Reactive Component (I_m বা I_μ): V_1 থেকে **90° পিছিয়ে (Quadrature)** থাকে (কোর ফ্লাক্স Φ_m-এর সাথে একই দশায়!) এবং কোরে কার্যকর ফ্লাক্স Φ_m সৃষ্টি করে: **I_m = I_0 sin φ_0**, ফলে ম্যাগনেটাইজিং রিঅ্যাক্ট্যান্স **X_m = [[V_1|I_m]]**।',
          'ফ্যাজর সম্পর্ক: I_0 = √(I_w^2 + I_m^2) এবং tan φ_0 = [[I_m|I_w]] = [[R_0|X_m]]। লক্ষ করুন, I_m হলো মূলত কোর ফ্লাক্স তৈরির কারেন্ট যা I_w-এর চেয়ে অনেক বড় (I_m ≫ I_w)।'
        ]
      },
      {
        heading: 'Transformer on Load, Referring Impedances (a² Rule) & Exact vs Approximate Equivalent Circuit',
        body: 'প্রাইমারি ও সেকেন্ডারি সার্কিট দুটি বৈদ্যুতিকভাবে আলাদা হলেও, Turns Ratio a = N₁/N₂ ব্যবহার করে সেকেন্ডারির সব উপাদানকে প্রাইমারি পাশে (অথবা প্রাইমারির সব উপাদানকে সেকেন্ডারি পাশে) স্থানান্তর করলে পুরো ট্রান্সফরমার একটি সাধারণ একক AC সার্কিটে পরিণত হয়!',
        diagram: 'fig-xfmr-equiv',
        diagramCaption: 'Fig. 3.1: Approximate Equivalent Circuit of a 1-Phase Transformer Referred to Primary (R_01 = R_1 + a²R_2, X_01 = X_1 + a²X_2)',
        bullets: [
          'Load Action & Constant Core Flux: সেকেন্ডারিতে লোড লাগিয়ে কারেন্ট I_2 নিলে লেনজের সূত্রানুসারে N_2 I_2 মূল ফ্লাক্স Φ_m-কে দুর্বল করতে চায়। সাথে সাথে E_1 সামান্য কমে এবং প্রাইমারি সাপ্লাই থেকে একটি অতিরিক্ত লোড-কম্পোনেন্ট কারেন্ট I_2′ = [[I_2|a]] টেনে আনে যাতে N_1 I_2′ = N_2 I_2 হয় এবং কোর ফ্লাক্স Φ_m **নো-লোড থেকে ফুল-লোড পর্যন্ত প্রায় সম্পূর্ণ ধ্রুবক থাকে!** ফলে প্রাইমারি মোট কারেন্ট I_1 = I_0 + I_2′ (ভেক্টর যোগফল)।',
          'Referring Secondary to Primary (a = [[N_1|N_2]]): পাওয়ার অপচয় অপরিবর্তিত (I_2^2 R_2 = (I_2′)^2 R_2′) রাখার শর্ত থেকে পাই R_2′ = ([[I_2|I_2′]])^2 R_2 = ==a^2 R_2== এবং X_2′ = ==a^2 X_2==। একইভাবে V_2′ = a V_2 এবং I_2′ = [[I_2|a]]।',
          'Referring Primary to Secondary (K = [[1|a]] = [[N_2|N_1]]): প্রাইমারির রোধ ও রিঅ্যাক্ট্যান্সকে সেকেন্ডারিতে নিলে a^2 দিয়ে ভাগ (বা K^2 দিয়ে গুণ) করতে হয়: **R_1′ = [[R_1|a^2]] = K^2 R_1** এবং **X_1′ = [[X_1|a^2]] = K^2 X_1**। (মনে রাখার শর্টকাট: **HV পাশে ইম্পিড্যান্স সবসময় বড় হয় — তাই LV → HV নিলে a^2 গুণ, আর HV → LV নিলে a^2 ভাগ!**)।',
          'Exact vs Approximate Equivalent Circuit: Exact সার্কিটে R_0 ∥ jX_m শান্ট শাখাটি (R_1 + jX_1) এবং (R_2′ + jX_2′)-এর মাঝখানে থাকে। কিন্তু I_0 রেটেড কারেন্টের মাত্র 2–5% হওয়ায় (R_1 + jX_1)-এ I_0-এর ভোল্টেজ ড্রপ নগণ্য; তাই শান্ট শাখাকে একদম ইনপুট টার্মিনাল V_1-এর বামে সরিয়ে আনলে **Approximate Equivalent Circuit (Fig. 3.1)** পাওয়া যায়!',
          'Combined Equivalent Parameters: প্রাইমারি পাশে R_01 = R_1 + a^2 R_2, X_01 = X_1 + a^2 X_2, Z_01 = √(R_01^2 + X_01^2); আর সেকেন্ডারি পাশে R_02 = R_2 + [[R_1|a^2]], X_02 = X_2 + [[X_1|a^2]], Z_02 = [[Z_01|a^2]]। মোট তাম্র লস P_cu = I_1^2 R_01 = I_2^2 R_02 (উভয় পাশে হুবহু সমান!)।'
        ]
      },
      {
        heading: 'Loaded Phasor Diagrams (Lagging, Unity & Leading PF) & Voltage-Frequency (V/f) Variation Effects',
        body: 'লোডের পাওয়ার ফ্যাক্টরের (Lagging, Unity, Leading) ওপর ভিত্তি করে ট্রান্সফরমারের টার্মিনাল ভোল্টেজ V_2 কীভাবে পরিবর্তিত হয় এবং সাপ্লাই ভোল্টেজ বা ফ্রিকোয়েন্সি বদলালে কোর লস ও ফ্লাক্সে কী প্রভাব পড়ে — তা এখানে বিশ্লেষণ করা হলো।',
        bullets: [
          'Loaded Voltage Equations: সেকেন্ডারি পাশে E_2 = V_2 + I_2 (R_2 + jX_2) (ভেক্টর যোগ) এবং প্রাইমারি পাশে V_1 = −E_1 + I_1 (R_1 + jX_1)। লক্ষ করুন, I_2 R_2 ড্রপ সর্বদা I_2-এর সমান্তরাল (In-phase) এবং I_2 X_2 ড্রপ সর্বদা I_2 থেকে 90° অগ্রগামী (Leading)!',
          '১. Lagging PF Load (ইন্ডাক্টিভ লোড): I_2 ভোল্টেজ V_2 থেকে φ_2 কোণে পিছিয়ে থাকে। ফলে I_2 R_2 ও I_2 X_2 উভয় ড্রপই V_2-এর দিক বরাবর যোগ হয় এবং **V_2 < E_2** (ধনাত্মক ভোল্টেজ রেগুলেশন — লোড বাড়লে টার্মিনাল ভোল্টেজ নামে)।',
          '২. Unity PF Load (রেজিস্টিভ লোড): I_2 ও V_2 একই দশায়। এখানে I_2 X_2 ড্রপ V_2-এর সাথে 90° কোণে থাকে, ফলে কেবল I_2 R_2 ড্রপই প্রধান ভূমিকা রাখে এবং V_2 সামান্য কমে (V_2 < E_2, ক্ষুদ্র ধনাত্মক VR)।',
          '৩. Leading PF Load (ক্যাপাসিটিভ লোড): I_2 ভোল্টেজ V_2 থেকে φ_2 কোণে এগিয়ে থাকে। ফলে I_2 X_2 ড্রপের অনুভূমিক অংশ V_2-এর **বিপরীতে** কাজ করে! যথেষ্ট লিডিং পাওয়ার ফ্যাক্টরে **V_2 > E_2** (Ferranti-সদৃশ ভোল্টেজ বৃদ্ধি ও **ঋণাত্মক Voltage Regulation**) ঘটতে পারে!',
          'Effect of Changing V & f (পরীক্ষার সেরা কনসেপ্ট): (ক) **V/f ধ্রুবক থাকলে**: B_m স্থির ⇒ P_h ∝ f, P_e ∝ f^2। (খ) **V স্থির রেখে f বাড়ালে** (যেমন 50 Hz ট্রান্সফরমার 60 Hz-এ): B_m ∝ [[1|f]] কমে, P_h ∝ f^−0.6 কমে, কিন্তু P_e ∝ V^2 **অপরিবর্তিত থাকে**! (গ) **60 Hz ট্রান্সফরমারকে একই ভোল্টেজে 50 Hz-এ চালালে**: B_m 20% বেড়ে কোর **স্যাচুরেটেড** হয়ে যাবে, ম্যাগনেটাইজিং কারেন্ট ও কোর লস মারাত্মক বেড়ে ট্রান্সফরমার অতিরিক্ত গরম হবে!'
        ]
      }
    ],
    tables: [
      {
        title: 'Core-Type vs Shell-Type Single-Phase Transformer — Comprehensive Comparison',
        headers: ['Feature / Criterion', 'Core-Type Transformer', 'Shell-Type Transformer', 'Exam / Design Significance'],
        rows: [
          ['Physical Arrangement', 'Windings surround major part of core', 'Core surrounds major part of windings', 'Core = coil outside; Shell = core outside'],
          ['Magnetic Flux Paths', 'Single closed magnetic circuit (1 path)', 'Two parallel magnetic circuits (2 paths)', 'Outer limbs of shell carry Φ/2 each'],
          ['Number of Limbs', '2 limbs (cylindrical concentric coils)', '3 limbs (central limb has 2× cross-section)', 'Central limb carries full flux Φ'],
          ['Winding Type Used', 'Cylindrical / Helical concentric coils', 'Sandwich (interleaved HV & LV) coils', 'Sandwich coils greatly reduce leakage flux'],
          ['Copper vs Iron Needed', 'More copper, less iron', 'Less copper, more iron', 'Shell-type has shorter mean turn length'],
          ['Leakage Reactance', 'Higher leakage flux', 'Lower leakage flux (tight coupling)', 'Better mechanical support against SC forces in Shell'],
          ['Cooling & Maintenance', 'Better natural cooling; easy to repair', 'Harder to cool & dismantle inner coils', 'Core-type preferred for field maintenance'],
          ['Insulation Requirement', 'Easier to insulate HV windings (LV inside)', 'Harder to insulate at very high voltages', 'Core-type dominates HV/EHV power systems'],
          ['Typical Applications', 'High-voltage power & distribution (>11 kV)', 'Low-voltage high-current (furnace, welding)', 'Most PGCB/BPDB grid transformers are Core-type']
        ]
      },
      {
        title: 'Transformer Impedance & Circuit Quantity Referral Rules (a = N₁/N₂, K = N₂/N₁)',
        headers: ['Quantity', 'Actual Secondary', 'Referred to Primary (Side 1)', 'Actual Primary → Referred to Secondary (Side 2)'],
        rows: [
          ['Voltage', 'V₂, E₂', 'V₂′ = a V₂ = V₂ / K', 'V₁′ = V₁ / a = K V₁'],
          ['Current', 'I₂', 'I₂′ = I₂ / a = K I₂', 'I₁′ = a I₁ = I₁ / K'],
          ['Winding Resistance', 'R₂', 'R₂′ = a² R₂ = R₂ / K²', 'R₁′ = R₁ / a² = K² R₁'],
          ['Leakage Reactance', 'X₂', 'X₂′ = a² X₂ = X₂ / K²', 'X₁′ = X₁ / a² = K² X₁'],
          ['Total Eq. Resistance', '—', 'R₀₁ = R₁ + a² R₂', 'R₀₂ = R₂ + R₁ / a² = R₀₁ / a²'],
          ['Total Eq. Reactance', '—', 'X₀₁ = X₁ + a² X₂', 'X₀₂ = X₂ + X₁ / a² = X₀₁ / a²'],
          ['Shunt Core Branch', 'R₀₂, X_m2', 'R₀₁ = a² R₀₂, X_m1 = a² X_m2', 'R₀₂ = R₀₁ / a², X_m2 = X_m1 / a²'],
          ['Power & Loss Invariance', 'I₂² R₂, V₂ I₂', '(I₂′)² R₂′ = I₂² R₂ (Unchanged!)', '(I₁′)² R₁′ = I₁² R₁ (Unchanged!)']
        ]
      },
      {
        title: 'Transformer Core Losses (P_h & P_e) Under Voltage, Frequency & Material Variations',
        headers: ['Operating Condition / Change', 'Core Flux Density B_m', 'Hysteresis Loss P_h', 'Eddy Current Loss P_e & Practical Impact'],
        rows: [
          ['Basic Formula', 'B_m = E / (4.44 f N A_i)', 'P_h = η B_m^1.6 f V_core', 'P_e = K_e B_m² f² t² V_core'],
          ['Constant V/f Ratio (f ↑ k×, V ↑ k×)', 'Constant (B_m unchanged)', 'P_h ∝ f (increases k×)', 'P_e ∝ f² (increases k²×); used in loss separation'],
          ['Constant V, Frequency Doubled (f ↑ 2×)', 'Halved (B_m / 2)', 'Decreases (× 2⁻⁰·⁶ = 0.66×)', 'UNCHANGED! (P_e ∝ V² independent of f!)'],
          ['Constant f, Voltage Raised 10% (V × 1.1)', 'Increases 10% (1.1 B_m)', 'Increases (1.1¹·⁶ = 1.165×)', 'Increases 21% (1.1² = 1.21×); saturation risk'],
          ['60 Hz Xfmr on 50 Hz at Rated V', 'Increases 20% (6/5 B_m)', 'Increases (+11.6%)', 'Unchanged, but core saturates ⇒ huge I_m & heating!'],
          ['Lamination Thickness Halved (t / 2)', 'Unchanged', 'Unchanged', 'Drops to 1/4 (25%) because P_e ∝ t²!'],
          ['Using CRGO Silicon Steel (~3–4% Si)', 'Allows higher B_m (1.5–1.7 T)', 'Strongly reduced (narrow B-H loop)', 'Reduced (higher resistivity ρ cuts eddy currents)'],
          ['Transformer Rated in kVA vs kW', 'V sets Core Loss P_i', 'I sets Copper Loss P_cu', 'Total loss depends on V & I (kVA), NOT cos φ!']
        ]
      }
    ],
    formulas: [
      'Transformer EMF Equation: E_1 = 4.44 f N_1 Φ_m = 4.44 f N_1 B_m A_i  |  E_2 = 4.44 f N_2 Φ_m',
      'Turns Ratio (a) & Transformation Ratio (K): a = [[N_1|N_2]] = [[E_1|E_2]] = [[I_2|I_1]]  |  K = [[1|a]] = [[V_2|V_1]] = [[N_2|N_1]] = [[I_1|I_2]]',
      'EMF per Turn & Stacking Factor: E_t = [[E_1|N_1]] = [[E_2|N_2]] = 4.44 f Φ_m  |  A_i = k_s × A_g  |  Φ_m ∝ [[V|f]]',
      'Core Losses (Hysteresis & Eddy Current): P_h = η B_m^1.6 f V_core  |  P_e = K_e B_m^2 f^2 t^2 V_core  |  At constant V: P_e ∝ V^2 (independent of f)',
      'Loss Separation at Constant V/f (B_m const): P_i = A f + B f^2  ⇒  [[P_i|f]] = A + B f  (P_h = A f, P_e = B f^2)',
      'No-Load Current & Shunt Parameters: I_w = I_0 cos φ_0  |  I_m = I_0 sin φ_0  |  I_0 = √(I_w^2 + I_m^2)  |  R_0 = [[V_1|I_w]]  |  X_m = [[V_1|I_m]]',
      'Equivalent Impedance Referred to Primary: R_01 = R_1 + a^2 R_2  |  X_01 = X_1 + a^2 X_2  |  Z_01 = √(R_01^2 + X_01^2)',
      'Equivalent Impedance Referred to Secondary: R_02 = R_2 + [[R_1|a^2]]  |  X_02 = X_2 + [[X_1|a^2]]  |  Z_02 = [[Z_01|a^2]]',
      'Total Copper Loss Invariance: P_cu = I_1^2 R_1 + I_2^2 R_2 = I_1^2 R_01 = I_2^2 R_02',
      'Primary Current on Load (Phasor Components): I_1 cos φ_1 = I_0 cos φ_0 + I_2\' cos φ_2  |  I_1 sin φ_1 = I_0 sin φ_0 + I_2\' sin φ_2  (where I_2\' = [[I_2|a]])'
    ],
    workedExamples: [
      {
        title: 'B.L. Theraja Classic — EMF Equation, Turns, Core Flux, Net/Gross Core Area & Rated Currents',
        problem: 'A 25 kVA, 2200/220 V, 50 Hz single-phase transformer has 50 turns on the secondary winding. If the maximum flux density in the core is 1.1 T and the stacking factor is 0.9, calculate: (a) number of primary turns N_1, (b) maximum flux Φ_m in the core, (c) net iron cross-sectional area A_i and gross core area A_g, and (d) full-load primary and secondary currents.',
        steps: `Given Data:
S = 25 kVA = 25,000 VA, V_1 = 2200 V, V_2 = 220 V, f = 50 Hz
N_2 = 50 turns, B_m = 1.1 T (Wb/m^2), Stacking factor k_s = 0.9

Step 1 (Part a — প্রাইমারি প্যাঁচ সংখ্যা N_1 নির্ণয়):
Formula: [[N_1|N_2]] = [[E_1|E_2]] ≈ [[V_1|V_2]]
N_1 = N_2 × [[V_1|V_2]] = 50 × [[2200|220]] = 50 × 10 = ==500 turns==
(Note: EMF per turn E_t = [[220|50]] = 4.4 V/turn ✓)

Step 2 (Part b — কোরের সর্বোচ্চ ফ্লাক্স Φ_m নির্ণয়):
Formula: E_2 = 4.44 f N_2 Φ_m  ⇒  Φ_m = [[E_2|4.44 f N_2]]
Φ_m = [[220|4.44 × 50 × 50]] = [[220|11100]] = ==0.01982 Wb (19.82 mWb)==

Step 3 (Part c — নিট আয়রন ক্ষেত্রফল A_i ও গ্রস কোর ক্ষেত্রফল A_g নির্ণয়):
Formula: Φ_m = B_m × A_i  ⇒  A_i = [[Φ_m|B_m]]
A_i = [[0.01982|1.1]] = ==0.01802 m^2 (180.18 cm^2)==
Gross Core Area: A_g = [[A_i|k_s]] = [[180.18|0.9]] = ==200.20 cm^2==

Step 4 (Part d — ফুল-লোড প্রাইমারি ও সেকেন্ডারি কারেন্ট):
I_1 = [[S|V_1]] = [[25000|2200]] = ==11.36 A==
I_2 = [[S|V_2]] = [[25000|220]] = ==113.64 A==
Check: I_2 / I_1 = 113.64 / 11.36 = 10 = a ✓

Answer: N_1 = ==500 turns==  |  Φ_m = ==19.82 mWb==  |  A_i = ==180.18 cm²==, A_g = ==200.20 cm²==  |  I_1 = ==11.36 A==, I_2 = ==113.64 A==`,
        shortcut: 'সবসময় E_t = E_2 / N_2 বের করে চেক করে নেবেন; আর Gross Area সর্বদা Net Iron Area-এর চেয়ে বড় হয় (A_g = A_i / 0.9) — ভুলেও 0.9 গুণ করবেন না!'
      },
      {
        title: 'No-Load Phasor Components & Core-Loss Shunt Branch Parameters (R_0 and X_m)',
        problem: 'A 230/115 V, 50 Hz single-phase transformer draws a no-load current of 2 A and absorbs 92 W when energized at 230 V on the primary side with the secondary open-circuited. Calculate: (a) no-load power factor cos φ_0, (b) core-loss current I_w and magnetizing current I_m, and (c) core-loss resistance R_0 and magnetizing reactance X_m.',
        steps: `Given Data:
V_1 = 230 V, I_0 = 2 A, P_0 = 92 W

Step 1 (Part a — নো-লোড পাওয়ার ফ্যাক্টর cos φ_0 ও sin φ_0 নির্ণয়):
Formula: P_0 = V_1 I_0 cos φ_0  ⇒  cos φ_0 = [[P_0|V_1 I_0]]
cos φ_0 = [[92|230 × 2]] = [[92|460]] = ==0.2 lagging==
sin φ_0 = √(1 − cos^2 φ_0) = √(1 − 0.04) = √(0.96) = ==0.9798==

Step 2 (Part b — অ্যাক্টিভ উপাংশ I_w ও ম্যাগনেটাইজিং উপাংশ I_m নির্ণয়):
I_w = I_0 cos φ_0 = 2 × 0.2 = ==0.4 A==
I_m = I_0 sin φ_0 = 2 × 0.9798 = ==1.96 A==
Check: √(0.4^2 + 1.9596^2) = √(0.16 + 3.84) = √4 = 2.0 A = I_0 ✓

Step 3 (Part c — শান্ট শাখার R_0 ও X_m নির্ণয়):
Formula: R_0 = [[V_1|I_w]]  এবং  X_m = [[V_1|I_m]]
R_0 = [[230|0.4]] = ==575 Ω==
X_m = [[230|1.9596]] = ==117.37 Ω==
(Verification: P_0 = [[V_1^2|R_0]] = [[230^2|575]] = [[52900|575]] = 92 W ✓)

Answer: cos φ_0 = ==0.2 lag==  |  I_w = ==0.4 A==, I_m = ==1.96 A==  |  R_0 = ==575 Ω==, X_m = ==117.37 Ω==`,
        shortcut: 'দ্রুত যাচাই: R_0 সবসময় X_m-এর চেয়ে অনেক বড় হয় (কারণ I_w ≪ I_m এবং শান্ট শাখা দুটো প্যারালালে থাকে!), আর P_0 = V_1² / R_0 দিয়ে মুহূর্তেই R_0 মেলানো যায়।'
      },
      {
        title: 'Equivalent Circuit Parameters Referred to Primary & Secondary + Total Copper Loss Invariance',
        problem: 'A 50 kVA, 2000/200 V, 50 Hz single-phase transformer has R_1 = 1.2 Ω, X_1 = 4.0 Ω, R_2 = 0.015 Ω, and X_2 = 0.05 Ω. Find: (a) equivalent resistance R_01, reactance X_01 and impedance Z_01 referred to the primary side, (b) R_02, X_02 and Z_02 referred to the secondary side, and (c) full-load total copper loss computed from BOTH sides to verify invariance.',
        diagram: 'fig-xfmr-equiv',
        diagramCaption: 'Fig. 3.1: Approximate Equivalent Circuit Referred to Primary (R_01 = 2.7 Ω, X_01 = 9.0 Ω)',
        steps: `Given Data:
S = 50 kVA = 50,000 VA, V_1 = 2000 V, V_2 = 200 V
Turns Ratio, a = [[V_1|V_2]] = [[2000|200]] = 10  ⇒  a^2 = 100
R_1 = 1.2 Ω, X_1 = 4.0 Ω, R_2 = 0.015 Ω, X_2 = 0.05 Ω

Step 1 (Part a — প্রাইমারি পাশে রেফার্ড R_01, X_01 ও Z_01):
Formula: R_01 = R_1 + a^2 R_2  |  X_01 = X_1 + a^2 X_2
R_01 = 1.2 + (100 × 0.015) = 1.2 + 1.5 = ==2.7 Ω==
X_01 = 4.0 + (100 × 0.05) = 4.0 + 5.0 = ==9.0 Ω==
Z_01 = √(R_01^2 + X_01^2) = √(2.7^2 + 9.0^2) = √(7.29 + 81) = √(88.29) = ==9.396 Ω==

Step 2 (Part b — সেকেন্ডারি পাশে রেফার্ড R_02, X_02 ও Z_02):
Formula: R_02 = [[R_01|a^2]]  |  X_02 = [[X_01|a^2]]  |  Z_02 = [[Z_01|a^2]]
R_02 = [[2.7|100]] = ==0.027 Ω==
X_02 = [[9.0|100]] = ==0.090 Ω==
Z_02 = [[9.396|100]] = ==0.09396 Ω==

Step 3 (Part c — উভয় পাশ থেকে ফুল-লোড মোট তাম্র লস যাচাই):
I_1 = [[50000|2000]] = 25 A  |  I_2 = [[50000|200]] = 250 A
প্রাইমারি পাশ থেকে: P_cu,fl = I_1^2 × R_01 = (25)^2 × 2.7 = 625 × 2.7 = ==1687.5 W==
সেকেন্ডারি পাশ থেকে: P_cu,fl = I_2^2 × R_02 = (250)^2 × 0.027 = 62500 × 0.027 = ==1687.5 W== ✓ (হুবহু সমান!)

Answer: R_01 = ==2.7 Ω==, X_01 = ==9.0 Ω==, Z_01 = ==9.396 Ω==  |  R_02 = ==0.027 Ω==, X_02 = ==0.090 Ω==  |  P_cu,fl = ==1687.5 W==`,
        shortcut: 'HV পাশের (2000 V) ইম্পিড্যান্স সবসময় LV পাশের (200 V) চেয়ে a² = 100 গুণ বড় হবে — এই সহজ সেন্স-চেক করলে কখনো a² গুণ-ভাগে ভুল হবে না!'
      },
      {
        title: 'Separation of Hysteresis & Eddy Current Core Losses at Two Frequencies (Constant V/f)',
        problem: 'A single-phase transformer has a total core loss of 400 W when supplied at 250 V, 50 Hz, and a total core loss of 216 W when supplied at 150 V, 30 Hz. Separate the hysteresis loss and eddy current loss at 50 Hz, and predict the total core loss at 300 V, 60 Hz.',
        steps: `Given Data:
Test 1: V_1 = 250 V, f_1 = 50 Hz, P_i1 = 400 W
Test 2: V_2 = 150 V, f_2 = 30 Hz, P_i2 = 216 W
Target: V_3 = 300 V, f_3 = 60 Hz

Step 1 (V/f অনুপাত স্থির কিনা যাচাই):
[[V_1|f_1]] = [[250|50]] = 5 V/Hz  |  [[V_2|f_2]] = [[150|30]] = 5 V/Hz  |  [[V_3|f_3]] = [[300|60]] = 5 V/Hz
যেহেতু তিনটি ক্ষেত্রেই V/f = 5 ধ্রুবক, তাই কোর ফ্লাক্স ঘনত্ব B_m সম্পূর্ণ ধ্রুবক!

Step 2 (স্থির B_m-এর জন্য কোর লস সমীকরণ গঠন):
Formula: P_i = A f + B f^2  ⇒  [[P_i|f]] = A + B f
Test 1 (50 Hz): [[400|50]] = 8.0 = A + 50 B  ... (i)
Test 2 (30 Hz): [[216|30]] = 7.2 = A + 30 B  ... (ii)

Step 3 (ধ্রুবক A ও B নির্ণয় — সমীকরণ (i) − (ii)):
(8.0 − 7.2) = (50 − 30) B
0.8 = 20 B  ⇒  B = [[0.8|20]] = ==0.04==
সমীকরণ (i)-এ বসিয়ে:
A = 8.0 − (50 × 0.04) = 8.0 − 2.0 = ==6.0==

Step 4 (50 Hz-এ হিস্টেরেসিস ও এডি লস এবং 60 Hz-এ মোট লস):
At 50 Hz (250 V):
P_h(50) = A × 50 = 6.0 × 50 = ==300 W==
P_e(50) = B × 50^2 = 0.04 × 2500 = ==100 W==  (Check: 300 + 100 = 400 W ✓)

At 60 Hz (300 V):
P_h(60) = 6.0 × 60 = ==360 W==
P_e(60) = 0.04 × 60^2 = 0.04 × 3600 = ==144 W==
Total Core Loss at 60 Hz: P_i(60) = 360 + 144 = ==504 W==

Answer: At 50 Hz: P_h = ==300 W==, P_e = ==100 W==  |  At 60 Hz (300 V): Total P_i = ==504 W==`,
        shortcut: 'যেকোনো ২-ফ্রিকোয়েন্সি লস সেপারেশন অঙ্কে প্রথমেই V/f চেক করুন! V/f সমান হলে সরাসরি P_i / f = A + B f দুটি সরল সমীকরণ থেকেই ২ লাইনে A ও B বের হয়ে যাবে।'
      },
      {
        title: 'Primary Current & Input Power Factor on Load — Phasor Addition of I_0 and I_2′',
        problem: 'A 400/200 V, 50 Hz single-phase transformer draws a no-load current of 2 A at 0.2 power factor lagging. If the secondary supplies a load current of 40 A at 0.8 power factor lagging, calculate the primary current I_1 and primary input power factor cos φ_1 (neglecting winding impedance drops).',
        steps: `Given Data:
V_1 = 400 V, V_2 = 200 V ⇒ Turns Ratio a = [[400|200]] = 2
No-load: I_0 = 2 A, cos φ_0 = 0.2 lag ⇒ sin φ_0 = √(1 − 0.2^2) = 0.9798
Secondary load: I_2 = 40 A, cos φ_2 = 0.8 lag ⇒ sin φ_2 = √(1 − 0.8^2) = 0.6

Step 1 (প্রাইমারিতে প্রতিফলিত লোড কারেন্ট I_2′ নির্ণয়):
Formula: I_2' = [[I_2|a]]
I_2' = [[40|2]] = ==20 A== (at 0.8 PF lag)

Step 2 (V_1-এর সাপেক্ষে Active ও Reactive উপাংশে বিভাজন):
No-load active component: I_w = I_0 cos φ_0 = 2 × 0.2 = ==0.4 A==
No-load reactive component: I_m = I_0 sin φ_0 = 2 × 0.9798 = ==1.9596 A==

Load active component: I_2' cos φ_2 = 20 × 0.8 = ==16.0 A==
Load reactive component: I_2' sin φ_2 = 20 × 0.6 = ==12.0 A==

Step 3 (মোট প্রাইমারি Active ও Reactive উপাংশ যোগ):
Total Active: I_1 cos φ_1 = 0.4 + 16.0 = ==16.4 A==
Total Reactive: I_1 sin φ_1 = 1.9596 + 12.0 = ==13.9596 A==

Step 4 (প্রাইমারি কারেন্ট I_1 ও পাওয়ার ফ্যাক্টর cos φ_1 নির্ণয়):
I_1 = √((I_1 cos φ_1)^2 + (I_1 sin φ_1)^2)
= √((16.4)^2 + (13.9596)^2) = √(268.96 + 194.87) = √(463.83) = ==21.54 A==
cos φ_1 = [[I_1 cos φ_1|I_1]] = [[16.4|21.537]] = ==0.7615 lagging==

Answer: Primary Current I_1 = ==21.54 A==  |  Primary Power Factor cos φ_1 = ==0.7615 lagging==`,
        shortcut: 'ভুলেও I_1 = I_0 + I_2′ (2 + 20 = 22 A) সরাসরি বীজগাণিতিক যোগ করবেন না! সবসময় Active (cos) এবং Reactive (sin) উপাংশ আলাদা যোগ করে √(X² + Y²) নিন।'
      }
    ],
    setterTraps: [
      'Trap 1 — প্রাইমারি কারেন্ট I_1 = I_0 + I_2′ স্কেলার যোগ করা: I_0 (~80° lag) এবং I_2′ (~37° lag) ভিন্ন কোণে থাকায় এদের সর্বদা ভেক্টর (Phasor) যোগ করতে হয় — স্কেলার যোগ করলে উত্তর ভুল হবে!',
      'Trap 2 — Turns Ratio (a) এবং Transformation Ratio (K) উল্টে ফেলা: Chapman ও আন্তর্জাতিক মান অনুযায়ী a = N₁/N₂, আর B.L. Theraja-র K = V₂/V₁ = N₂/N₁ = 1/a! তাই ইম্পিড্যান্স রেফারিংয়ের সময় প্রতীক মুখস্থ না করে মনে রাখুন: HV পাশে ইম্পিড্যান্স সবসময় বড় (× a²), LV পাশে ছোট (÷ a²)!',
      'Trap 3 — স্থির ভোল্টেজে ফ্রিকোয়েন্সি বাড়ালে Eddy Current Loss P_e বাড়ে ভাবা: ফ্লাক্স স্থির থাকলে P_e ∝ f², কিন্তু ভোল্টেজ V স্থির থাকলে B_m ∝ V/f ⇒ P_e ∝ (V/f)² f² = V² — অর্থাৎ স্থির ভোল্টেজে P_e ফ্রিকোয়েন্সি পরিবর্তনে একদমই বদলায় না!',
      'Trap 4 — লোড বাড়লে ট্রান্সফরমারের মূল কোর ফ্লাক্স Φ_m বেড়ে যায় ভাবা: ভুল! ট্রান্সফরমার একটি Constant-Flux মেশিন; লোড কারেন্ট বাড়লে প্রাইমারির I_2′ ঠিক ততটুকুই বিপরীত MMF তৈরি করে যাতে নো-লোড থেকে ফুল-লোড পর্যন্ত কোর ফ্লাক্স Φ_m প্রায় অপরিবর্তিত থাকে!',
      'Trap 5 — HV ওয়াইন্ডিং কোরের ভেতরে বসানো হয় ভাবা: সর্বদা LV ওয়াইন্ডিং কোরের কাছাকাছি (ভেতরে) এবং HV ওয়াইন্ডিং বাইরে বসানো হয়, যাতে কোরের সাথে ইনসুলেশন খরচ ন্যূনতম থাকে।',
      'Trap 6 — আদর্শ ট্রান্সফরমার কেবল ভোল্টেজ বাড়ায়, ফ্রিকোয়েন্সিও বদলায় ভাবা: ট্রান্সফরমার কখনোই ফ্রিকোয়েন্সি পরিবর্তন করে না (f₂ = f₁ সর্বদা) এবং এর আউটপুট পাওয়ার কখনোই ইনপুট পাওয়ারের চেয়ে বেশি হতে পারে না।'
    ],
    uncommonFramework: 'BCS Technical EEE 200 Written বা Power Sector AE পরীক্ষায় ট্রান্সফরমার Part-I থেকে অচেনা অঙ্ক বা ফ্যাজর প্রশ্ন এলে ৫ ধাপে সমাধান করুন: (১) প্রদত্ত রেটিং থেকে প্রথমেই Turns Ratio a = V_1/V_2 এবং রেটেড কারেন্ট I_1 = S/V_1, I_2 = S/V_2 বের করে নিন; (২) ইম্পিড্যান্স রেফারিংয়ের আগে ঠিক করুন কোন পাশে (HV না LV) সব উপাদান আনবেন এবং সেই পাশের চিহ্ন (R_01 বা R_02) স্পষ্ট লিখুন; (৩) কোর লস পরিবর্তনের প্রশ্নে সবার আগে V/f অনুপাত স্থির আছে নাকি V স্থির আছে তা যাচাই করুন; (৪) ফ্যাজর ডায়াগ্রাম আঁকার সময় ফ্লাক্স Φ_m-কে আনুভূমিক রেফারেন্স ধরুন, E_1 ও E_2 নিচে 90° পিছিয়ে আঁকুন এবং V_1 ≈ −E_1 উপরে আঁকুন; (৫) প্রতিটি ধাপে একক লিখে উত্তর বক্স করুন।',
    mcqs: [
      { q: 'What happens if a 220 V, 50 Hz single-phase transformer is connected to a 220 V DC supply?', options: ['It steps down DC voltage normally', 'Secondary EMF is zero and primary winding burns out due to excessive DC current', 'Core losses double while efficiency stays high', 'It works safely as an inductor'], ans: 1, examTag: 'BCS Tech / PGCB AE', tag: 'BCS Tech / PGCB AE', exp: 'Concept:\nDC-তে dφ/dt = 0 ⇒ সেকেন্ডারি E_2 = 0 এবং প্রাইমারি ব্যাক EMF E_1 = 0, X_L = 0। ফলে I_DC = [[V_DC|R_1]] বিশাল হয়ে ==Secondary EMF is zero and primary winding burns out due to excessive DC current==!' },
      { q: 'The RMS EMF induced in the primary winding of a single-phase transformer is given by:', options: ['2.22 f N_1 Φ_m', '4.44 f N_1 Φ_m', '4.00 f N_1 Φ_m', '6.28 f N_1 Φ_m'], ans: 1, examTag: 'BPDB / BREB AE', tag: 'BPDB / BREB AE', exp: 'Formula:\nE_m1 = 2π f N_1 Φ_m\nE_1(rms) = [[2π|√2]] f N_1 Φ_m = ==4.44 f N_1 Φ_m==' },
      { q: 'Why are transformers rated in kVA instead of kW?', options: ['kVA is larger than kW', 'Total losses (core + copper) depend on V and I, independent of load power factor', 'Transformers cannot supply reactive power', 'AC meters only measure kVA'], ans: 1, examTag: 'BCS Tech / DESCO AE', tag: 'BCS Tech / DESCO AE', exp: 'Concept:\nকোর লস নির্ভর করে V-এর ওপর এবং তাম্র লস নির্ভর করে I-এর ওপর; কোনোটিই cos φ-এর ওপর নির্ভর করে না। তাই ==Total losses (core + copper) depend on V and I, independent of load power factor==।' },
      { q: 'In a practical transformer, the induced EMF E_1 and E_2 lag behind the mutual core flux Φ_m by:', options: ['0°', '45°', '90°', '180°'], ans: 2, examTag: 'BUET / DPDC AE', tag: 'BUET / DPDC AE', exp: 'Formula:\nφ = Φ_m sin(ωt) ⇒ e = −N [[dφ|dt]] = N ω Φ_m sin(ωt − 90°)\nঅর্থাৎ E_1 ও E_2 উভয়ই Φ_m থেকে ==90°== পিছিয়ে (Lag) থাকে।' },
      { q: 'What is the typical lamination thickness of CRGO silicon steel used in a 50 Hz power transformer core?', options: ['5.0 mm', '2.5 mm', '0.35 mm', '0.01 mm'], ans: 2, examTag: 'PGCB / NWPGCL AE', tag: 'PGCB / NWPGCL AE', exp: 'Fact:\n50 Hz পাওয়ার ট্রান্সফরমারের CRGO সিলিকন স্টিল কোরের আদর্শ ল্যামিনেশন পুরুত্ব প্রায় ==0.35 mm== (0.30–0.50 mm রেঞ্জ)।' },
      { q: 'If the lamination thickness of a transformer core is halved keeping all other factors constant, the eddy current loss becomes:', options: ['Half', 'One-fourth (25%)', 'Double', 'Unchanged'], ans: 1, examTag: 'APSCL / BPDB AE', tag: 'APSCL / BPDB AE', exp: 'Formula:\nP_e ∝ t^2\n\nStep 1:\nt_new = [[t|2]] ⇒ P_e,new = ([[1|2]])^2 P_e = [[1|4]] P_e = ==One-fourth (25%)==' },
      { q: 'In a concentric-winding core-type transformer, which winding is placed closer to the iron core?', options: ['HV winding', 'LV winding', 'Tertiary winding always', 'Both at the same radius'], ans: 1, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Concept:\nগ্রাউন্ডেড কোর থেকে ইনসুলেশন খরচ কমানোর জন্য সর্বদা ==LV winding== কোরের ভেতরের দিকে (কাছাকাছি) এবং HV ওয়াইন্ডিং বাইরের দিকে বসানো হয়।' },
      { q: 'A 2200/220 V, 50 Hz transformer has 50 secondary turns. What is the maximum core flux Φ_m?', options: ['19.82 mWb', '9.91 mWb', '39.64 mWb', '4.44 mWb'], ans: 0, examTag: 'B.L. Theraja / BUET AE', tag: 'B.L. Theraja / BUET AE', exp: 'Formula:\nΦ_m = [[E_2|4.44 f N_2]]\n\nStep 1:\nΦ_m = [[220|4.44 × 50 × 50]] = [[220|11100]] = 0.01982 Wb = ==19.82 mWb==' },
      { q: 'If the supply voltage V is kept constant and the frequency f is increased from 50 Hz to 60 Hz, the eddy current loss P_e in a transformer will:', options: ['Increase by 44%', 'Increase by 20%', 'Remain unchanged', 'Decrease by 20%'], ans: 2, examTag: 'BUET / PGCB Trap', tag: 'BUET / PGCB Trap', exp: 'Proof:\nP_e ∝ B_m^2 f^2 এবং B_m ∝ [[V|f]]\n∴ P_e ∝ ([[V|f]])^2 × f^2 = V^2\nযেহেতু V ধ্রুবক, তাই f বাড়ালেও এডি কারেন্ট লস ==Remain unchanged==!' },
      { q: 'In a shell-type transformer, the number of parallel magnetic paths is:', options: ['1', '2', '3', '4'], ans: 1, examTag: 'DESCO / DPDC AE', tag: 'DESCO / DPDC AE', exp: 'Concept:\n• Core-Type → 1টি ম্যাগনেটিক পাথ।\n• Shell-Type → মাঝের লিম্ব থেকে ফ্লাক্স দুই পাশের লিম্বে ভাগ হয় ⇒ ==2==টি সমান্তরাল ম্যাগনেটিক পাথ।' },
      { q: 'The no-load current I_0 of a single-phase power transformer is typically what percentage of its full-load rated current?', options: ['2% to 5%', '15% to 25%', '40% to 50%', '0% exactly'], ans: 0, examTag: 'BCS Tech / BPDB AE', tag: 'BCS Tech / BPDB AE', exp: 'Fact:\nউচ্চ পারমিয়াবিলিটির CRGO কোর ব্যবহার করায় ট্রান্সফরমারের নো-লোড কারেন্ট I_0 ফুল-লোড কারেন্টের মাত্র ==2% to 5%== (ইন্ডাকশন মোটরের মতো 30–40% নয় কারণ ট্রান্সফরমারে কোনো এয়ার-গ্যাপ নেই!)।' },
      { q: 'A 230/115 V transformer draws I_0 = 2 A at P_0 = 92 W at rated primary voltage. What is its core-loss resistance R_0?', options: ['115 Ω', '230 Ω', '575 Ω', '117.4 Ω'], ans: 2, examTag: 'NWPGCL / Theraja', tag: 'NWPGCL / Theraja', exp: 'Formula:\nP_0 = [[V_1^2|R_0]]  ⇒  R_0 = [[V_1^2|P_0]]\n\nStep 1:\nR_0 = [[230^2|92]] = [[52900|92]] = ==575 Ω==' },
      { q: 'A 2000/200 V transformer has a secondary resistance R_2 = 0.015 Ω. What is its value referred to the primary side (R_2′)?', options: ['0.15 Ω', '1.5 Ω', '0.00015 Ω', '15 Ω'], ans: 1, examTag: 'PGCB / APSCL AE', tag: 'PGCB / APSCL AE', exp: 'Given Data:\na = [[2000|200]] = 10 ⇒ a^2 = 100\n\nFormula:\nR_2\' = a^2 R_2\n\nStep 1:\nR_2\' = 100 × 0.015 = ==1.5 Ω==' },
      { q: 'A 2000/200 V transformer has primary leakage reactance X_1 = 4.0 Ω and secondary leakage reactance X_2 = 0.05 Ω. What is the total equivalent reactance X_02 referred to the secondary side?', options: ['9.0 Ω', '0.90 Ω', '0.09 Ω', '0.054 Ω'], ans: 2, examTag: 'BUET / DESCO AE', tag: 'BUET / DESCO AE', exp: 'Given Data:\na = 10 ⇒ a^2 = 100\n\nFormula:\nX_02 = X_2 + [[X_1|a^2]]\n\nStep 1:\nX_02 = 0.05 + [[4.0|100]] = 0.05 + 0.04 = ==0.09 Ω==' },
      { q: 'As the load on a transformer increases from no-load to full-load at constant supply voltage, the mutual core flux Φ_m:', options: ['Increases proportionally with load current', 'Decreases to half its no-load value', 'Remains practically constant', 'Becomes zero at full load'], ans: 2, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Concept:\nলোড কারেন্টের ডিম্যাগনেটাইজিং MMF (N_2 I_2) প্রাইমারির অতিরিক্ত কারেন্ট (N_1 I_2′) দ্বারা সাথে সাথে বাতিল হয়। তাই কোর ফ্লাক্স Φ_m ==Remains practically constant==।' },
      { q: 'What is the main function of a Buchholz Relay installed in an oil-immersed power transformer?', options: ['Overvoltage lightning protection', 'Detection of incipient internal faults via gas accumulation and oil surge', 'Automatic voltage tap changing', 'Cooling the transformer oil'], ans: 1, examTag: 'PGCB / BPDB / DPDC AE', tag: 'PGCB / BPDB / DPDC AE', exp: 'Concept:\nট্যাংক ও কনজারভেটরের সংযোগ পাইপে বসানো ==Buchholz Relay== গ্যাস-চালিত রিলে যা অভ্যন্তরীণ ইনসুলেশন ফেইলিওর বা আর্কিং থেকে সৃষ্ট গ্যাস ও তেলের ঢেউ শনাক্ত করে অ্যালার্ম/ট্রিপ দেয়।' },
      { q: 'Fresh, dry silica gel inside a transformer breather is typically blue (or orange). When it absorbs moisture, its color turns to:', options: ['Deep black', 'Pink (or pale white)', 'Bright yellow', 'Dark green'], ans: 1, examTag: 'DESCO / BREB AE', tag: 'DESCO / BREB AE', exp: 'Fact:\nকবাল্ট ক্লোরাইডযুক্ত সিলিকা জেল শুষ্ক অবস্থায় নীল এবং আর্দ্রতা শোষণ করলে ==Pink (or pale white)== হয়ে যায় (তখন তা শুকিয়ে বা বদলে দিতে হয়)।' },
      { q: 'If a transformer has total core loss of 400 W at 250 V, 50 Hz and 216 W at 150 V, 30 Hz, what is its eddy current loss at 50 Hz?', options: ['100 W', '200 W', '300 W', '144 W'], ans: 0, examTag: 'BUET / NWPGCL AE', tag: 'BUET / NWPGCL AE', exp: 'Step 1 (V/f = 5 const ⇒ P_i/f = A + Bf):\n50 Hz: [[400|50]] = 8.0 = A + 50 B\n30 Hz: [[216|30]] = 7.2 = A + 30 B\n\nStep 2:\n20 B = 0.8 ⇒ B = 0.04\nP_e(50) = B × 50^2 = 0.04 × 2500 = ==100 W==' },
      { q: 'Which component of the transformer no-load current I_0 is in phase with the mutual flux Φ_m and lags V_1 by 90°?', options: ['Core-loss component I_w', 'Magnetizing component I_m', 'Load component I_2′', 'Short-circuit current I_sc'], ans: 1, examTag: 'BCS Tech / APSCL AE', tag: 'BCS Tech / APSCL AE', exp: 'Concept:\n==Magnetizing component I_m== কোরে ফ্লাক্স Φ_m তৈরি করে, তাই এটি Φ_m-এর সাথে একই দশায় এবং সাপ্লাই ভোল্টেজ V_1 থেকে 90° পিছিয়ে (Lag) থাকে।' },
      { q: 'When a 60 Hz power transformer is operated on a 50 Hz supply at its rated 60 Hz voltage, the core flux density B_m will:', options: ['Decrease by 16.7%', 'Increase by 20%, causing core saturation and overheating', 'Remain completely unchanged', 'Drop to zero'], ans: 1, examTag: 'BUET / PGCB AE', tag: 'BUET / PGCB AE', exp: 'Formula:\nB_m ∝ [[V|f]]\n\nStep 1:\n[[B_m(50)|B_m(60)]] = [[60|50]] = 1.20 (+20%)\nফলে কোর স্যাচুরেটেড হয়ে ==Increase by 20%, causing core saturation and overheating==!' }
    ],
    written: [
      {
        q: 'Derive the RMS EMF equation E_1 = 4.44 f N_1 Φ_m of a single-phase transformer. Explain briefly: (a) why a transformer is rated in kVA instead of kW, and (b) what happens if a 220 V AC transformer is connected to a 220 V DC supply.',
        marks: '8 Marks • BCS Technical EEE 200 Written / BPDB AE',
        framework: 'ফ্লাক্স φ = Φ_m sin(ωt) → ফ্যারাডের সূত্র e = −N dφ/dt → সর্বোচ্চ মান E_m → RMS মান 4.44 f N Φ_m প্রমাণ → kVA রেটিংয়ের কারণ → DC সাপ্লাইয়ের পরিণতি।',
        modelAnswer: `Part (a) — Derivation of Transformer EMF Equation:
ধরা যাক প্রাইমারি ওয়াইন্ডিংয়ে সাইনুসয়েডাল AC ভোল্টেজ প্রয়োগের ফলে কোরে সৃষ্ট তাৎক্ষণিক ফ্লাক্স:
φ(t) = Φ_m sin(ωt) = Φ_m sin(2π f t)
যেখানে Φ_m = সর্বোচ্চ ফ্লাক্স (Wb) এবং f = সাপ্লাই ফ্রিকোয়েন্সি (Hz)।

Step 1 (ফ্যারাডের সূত্রানুসারে তাৎক্ষণিক আবিষ্ট EMF):
e_1 = −N_1 [[dφ|dt]] = −N_1 [[d|dt]] (Φ_m sin 2π f t)
= −2π f N_1 Φ_m cos(2π f t)
= 2π f N_1 Φ_m sin(2π f t − 90°)

Step 2 (সর্বোচ্চ ও RMS মান নির্ণয়):
সর্বোচ্চ EMF, E_m1 = 2π f N_1 Φ_m
সাইনুসয়েডাল তরঙ্গের জন্য RMS মান:
E_1 = [[E_m1|√2]] = [[2π|√2]] f N_1 Φ_m = √2 π f N_1 Φ_m = ==4.44 f N_1 Φ_m== V  (Proved!)
অনুরূপভাবে সেকেন্ডারিতে: E_2 = ==4.44 f N_2 Φ_m== V।

Part (b) — Why Rated in kVA Instead of kW:
ট্রান্সফরমারের সর্বোচ্চ ক্ষমতা নির্ধারিত হয় এর মোট তাপজনিত লস দ্বারা। এর **কোর লস (P_i)** নির্ভর করে কেবল ভোল্টেজ (V)-এর ওপর এবং **তাম্র লস (I^2 R)** নির্ভর করে কেবল কারেন্ট (I)-এর ওপর — কোনোটিই লোডের পাওয়ার ফ্যাক্টর (cos φ)-এর ওপর নির্ভর করে না। তাই মোট লস নির্ধারিত হয় V × I অর্থাৎ **kVA** দ্বারা।

Part (c) — Effect of Connecting to 220 V DC Supply:
DC সাপ্লাইয়ে ফ্লাক্স স্থির থাকায় [[dφ|dt]] = 0। ফলে (১) সেকেন্ডারি আউটপুট EMF E_2 = 0 V, এবং (২) প্রাইমারিতে কোনো ব্যাক EMF (E_1 = 0) ও ইন্ডাক্টিভ রিঅ্যাক্ট্যান্স (X_L = 0) থাকে না। কেবল অতি ক্ষুদ্র ওহমিক রোধ R_1 থাকায় বিশাল কারেন্ট I_DC = [[220|R_1]] প্রবাহিত হয়ে প্রাইমারি ওয়াইন্ডিং মুহূর্তেই পুড়ে যাবে।`
      },
      {
        q: 'Draw the approximate equivalent circuit of a single-phase transformer referred to the primary side. Prove using power invariance why secondary resistance R_2 and leakage reactance X_2 transform to a² R_2 and a² X_2 respectively when referred to the primary (where a = N_1 / N_2).',
        marks: '10 Marks • BCS Technical EEE Written / PGCB / DESCO AE',
        diagram: 'fig-xfmr-equiv',
        diagramCaption: 'Fig. 3.1: Approximate Equivalent Circuit Referred to Primary Side (Shunt Branch Moved to Input)',
        framework: 'Exact বনাম Approximate সার্কিটের অনুমান (I_0 ≈ 2–5% I_1) → Turns ratio সম্পর্ক I_2′ = I_2/a → তাম্র লস ইনভ্যারিয়েন্স I_2² R_2 = (I_2′)² R_2′ থেকে R_2′ = a² R_2 এবং রিঅ্যাক্টিভ পাওয়ার থেকে X_2′ = a² X_2 প্রমাণ।',
        modelAnswer: `Part (a) — Exact to Approximate Equivalent Circuit Simplification (Refer to Fig. 3.1):
বাস্তব ট্রান্সফরমারের Exact সার্কিটে নো-লোড শান্ট শাখা (R_0 ∥ jX_m) প্রাইমারি ইম্পিড্যান্স (R_1 + jX_1)-এর ডানে থাকে। কিন্তু নো-লোড কারেন্ট I_0 রেটেড কারেন্টের মাত্র 2–5% হওয়ায় (R_1 + jX_1)-এর মধ্য দিয়ে I_0-এর ভোল্টেজ ড্রপ অতি নগণ্য। তাই শান্ট শাখাকে সরাসরি ইনপুট টার্মিনাল V_1-এর বামে স্থানান্তর করলে সার্কিটটি সরল হয়ে একক সিরিজ ইম্পিড্যান্স (R_01 + jX_01) রূপে চলে আসে।

Part (b) — Proof of Impedance Referral Rules (a = [[N_1|N_2]]):
Step 1 (কারেন্ট ও ভোল্টেজের সম্পর্ক):
MMF ব্যালেন্স থেকে: N_1 I_2' = N_2 I_2  ⇒  I_2' = [[N_2|N_1]] I_2 = [[I_2|a]]
পাওয়ার ব্যালেন্স থেকে: V_2' I_2' = V_2 I_2  ⇒  V_2' = a V_2

Step 2 (রেজিস্ট্যান্স R_2′ প্রতিপাদন — Active Power Invariance):
সেকেন্ডারি ওয়াইন্ডিংয়ে প্রকৃত তাম্র লস এবং প্রাইমারিতে রেফার্ড তাম্র লস অবশ্যই সমান হতে হবে:
(I_2')^2 × R_2' = I_2^2 × R_2
([[I_2|a]])^2 × R_2' = I_2^2 × R_2
∴ R_2' = ==a^2 R_2==  (Proved!)

Step 3 (রিঅ্যাক্ট্যান্স X_2′ প্রতিপাদন — Reactive Power Invariance):
লিকেজ রিঅ্যাক্ট্যান্সে সঞ্চিত রিঅ্যাক্টিভ পাওয়ার সমান হতে হবে:
(I_2')^2 × X_2' = I_2^2 × X_2
([[I_2|a]])^2 × X_2' = I_2^2 × X_2
∴ X_2' = ==a^2 X_2==  (Proved!)

Step 4 (মোট প্রাইমারি-রেফার্ড প্যারামিটার):
R_01 = R_1 + R_2' = ==R_1 + a^2 R_2==
X_01 = X_1 + X_2' = ==X_1 + a^2 X_2==
Z_01 = √(R_01^2 + X_01^2)`
      },
      {
        q: 'Explain step-by-step how to construct the complete phasor diagram of a practical single-phase transformer supplying an inductive (lagging power factor) load. Explain how the secondary terminal voltage V_2 behaves relative to E_2 for unity and leading power factor loads.',
        marks: '8 Marks • BUET / DPDC / BREB AE Written',
        framework: 'রেফারেন্স ফ্লাক্স Φ_m → E_1, E_2 (90° lag) ও −E_1 → নো-লোড I_0 (I_m ও I_w) → সেকেন্ডারি V_2, I_2 (φ_2 lag) ও I_2 R_2, jI_2 X_2 ড্রপ → প্রাইমারি I_1 = I_0 + I_2′ ও V_1 → Unity ও Leading PF-এ V_2-এর তুলনা।',
        modelAnswer: `Part (a) — Step-by-Step Construction of Loaded Phasor Diagram (Lagging PF):
1. Reference Flux (Φ_m): আনুভূমিক অক্ষ বরাবর কোর ফ্লাক্স Φ_m আঁকুন।
2. Induced EMFs (E_1 ও E_2): ফ্যারাডের সূত্রানুসারে E_1 এবং E_2 উভয়ই Φ_m থেকে ঠিক 90° নিচে (Lagging) আঁকুন। প্রাইমারি সাপ্লাইয়ের ব্যাক-ইএমএফ সমতুল্য হিসেবে −E_1-কে ঠিক 90° উপরে আঁকুন।
3. No-Load Current (I_0): Φ_m-এর সাথে একই দশায় I_m এবং −E_1 বরাবর I_w আঁকুন; এদের ভেক্টর যোগফল হলো I_0 (যা −E_1 থেকে φ_0 ≈ 75°–85° পিছিয়ে)।
4. Secondary Side (Lagging Load): E_2-এর কাছাকাছি টার্মিনাল ভোল্টেজ V_2 আঁকুন এবং V_2 থেকে φ_2 কোণে পিছিয়ে লোড কারেন্ট I_2 আঁকুন। V_2-এর মাথায় I_2-এর সমান্তরালে I_2 R_2 ড্রপ এবং তার সাথে 90° অগ্রগামী হয়ে I_2 X_2 ড্রপ যোগ করলে ঠিক E_2 পাওয়া যায়: E_2 = V_2 + I_2 R_2 + j I_2 X_2।
5. Primary Current (I_1): I_2-এর ঠিক বিপরীত দিকে (180°) প্রতিফলিত লোড কারেন্ট I_2' = [[I_2|a]] আঁকুন। I_2' ও I_0-এর ভেক্টর যোগফলই প্রাইমারি কারেন্ট I_1 = I_0 + I_2'।
6. Primary Supply Voltage (V_1): −E_1-এর মাথায় I_1-এর সমান্তরালে I_1 R_1 ড্রপ এবং 90° অগ্রগামী হয়ে I_1 X_1 ড্রপ যোগ করলে মোট সাপ্লাই ভোল্টেজ V_1 = −E_1 + I_1 R_1 + j I_1 X_1 পাওয়া যায়।

Part (b) — Behavior of V_2 Relative to E_2 at Different Power Factors:
• Lagging PF: I_2 R_2 ও I_2 X_2 উভয়ের প্রক্ষেপণ V_2-এর দিকে যোগ হওয়ায় **V_2 < E_2** (বড় ধনাত্মক Voltage Drop)।
• Unity PF: I_2 X_2 লম্ব হওয়ায় কেবল I_2 R_2 ড্রপই প্রধান থাকে; তাই **V_2 সামান্য কম (< E_2)**।
• Leading PF: I_2 এগিয়ে থাকায় j I_2 X_2 ড্রপটি V_2-এর **বিপরীত দিকে** ঘুরে যায়; ফলে যথেষ্ট লিডিং PF-এ **V_2 > E_2** (Negative Voltage Regulation / ভোল্টেজ রাইজ) ঘটে!`
      },
      {
        q: 'A 230 V, 50 Hz single-phase transformer has hysteresis loss of 150 W and eddy current loss of 100 W. Calculate the new hysteresis loss, eddy current loss, and total core loss when: (a) supply voltage is kept constant at 230 V while frequency is raised to 60 Hz, and (b) both supply voltage and frequency are increased by 20% (to 276 V, 60 Hz).',
        marks: '10 Marks • BUET / PGCB / NWPGCL AE Written',
        framework: 'B_m ∝ V/f সম্পর্ক স্থাপন → Part (a)-তে V স্থির (B_m2/B_m1 = 5/6) ধরে P_h ও P_e প্রমাণ (P_e ∝ V² স্থির!) → Part (b)-তে V/f স্থির (B_m ধ্রুবক) ধরে P_h ∝ f ও P_e ∝ f² হিসাব।',
        modelAnswer: `Given Data:
Base state (1): V_1 = 230 V, f_1 = 50 Hz, P_h1 = 150 W, P_e1 = 100 W
Total base core loss: P_i1 = 150 + 100 = 250 W

Fundamental Relations:
B_m ∝ [[V|f]]  |  P_h ∝ B_m^1.6 × f  |  P_e ∝ B_m^2 × f^2 ∝ V^2

Part (a) — Constant Voltage (V_2 = 230 V), Frequency Raised to f_2 = 60 Hz:
Step 1 (ফ্লাক্স ঘনত্বের অনুপাত):
[[B_m2|B_m1]] = [[V_2|V_1]] × [[f_1|f_2]] = 1 × [[50|60]] = [[5|6]]

Step 2 (নতুন Hysteresis Loss P_h2):
P_h2 = P_h1 × ([[B_m2|B_m1]])^1.6 × ([[f_2|f_1]])
= 150 × ([[5|6]])^1.6 × ([[6|5]])
= 150 × ([[5|6]])^0.6 = 150 × 0.89637 = ==134.46 W==

Step 3 (নতুন Eddy Current Loss P_e2):
P_e2 = P_e1 × ([[B_m2|B_m1]])^2 × ([[f_2|f_1]])^2 = P_e1 × ([[V_2|V_1]])^2
= 100 × (1)^2 = ==100.00 W==  (ভোল্টেজ স্থির থাকায় P_e একদমই বদলায়নি!)

Step 4 (Part a মোট কোর লস):
P_i2(a) = 134.46 + 100.00 = ==234.46 W==

Part (b) — Both Voltage & Frequency Raised by 20% (V_3 = 276 V, f_3 = 60 Hz):
Step 1 (V/f যাচাই):
[[V_3|f_3]] = [[276|60]] = 4.6 = [[230|50]] = [[V_1|f_1]]  ⇒  B_m সম্পূর্ণ ধ্রুবক!
ফ্রকুয়েন্সি অনুপাত: [[f_3|f_1]] = [[60|50]] = 1.2

Step 2 (নতুন P_h3, P_e3 ও মোট P_i3):
P_h3 = P_h1 × [[f_3|f_1]] = 150 × 1.2 = ==180.00 W==
P_e3 = P_e1 × ([[f_3|f_1]])^2 = 100 × (1.2)^2 = 100 × 1.44 = ==144.00 W==
Total Core Loss: P_i3(b) = 180 + 144 = ==324.00 W==

Answer: (a) P_h = ==134.46 W==, P_e = ==100 W==, Total = ==234.46 W==  |  (b) P_h = ==180 W==, P_e = ==144 W==, Total = ==324 W==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Single-Phase Transformers (Part II) — OC/SC Tests, Voltage Regulation, Efficiency, All-Day Efficiency, Parallel Operation & Autotransformer
  // =========================================================================
  {
    id: 'eee-mac-ch4-xfmr-tests-efficiency-auto',
    title: 'Chapter 4: Single-Phase Transformers (Part II) — OC/SC Tests, Voltage Regulation, Efficiency, All-Day Efficiency, Parallel Operation & Autotransformer',
    textbook: 'B.L. Theraja (Vol. II, Ch. 32–33) • Stephen J. Chapman (Ch. 2) • Fitzgerald & Kingsley • BCS Technical EEE 200 Written & Power Sector AE',
    basicsBn: 'সিঙ্গেল-ফেজ ট্রান্সফরমারের দ্বিতীয় ভাগে (Part II) রয়েছে পাওয়ার সেক্টর (PGCB, BPDB, DESCO, DPDC, BREB, NWPGCL, APSCL) ও BCS Technical EEE 200 Written পরীক্ষার সবচেয়ে বেশি নম্বর বহনকারী ৬টি ব্যবহারিক অধ্যায়াংশ: Open-Circuit (OC) ও Short-Circuit (SC) টেস্ট, Voltage Regulation (Zero ও Max VR শর্ত), Commercial Efficiency ও সর্বোচ্চ দক্ষতার শর্ত (x = √(P_i / P_cu,fl)), ডিস্ট্রিবিউশন ট্রান্সফরমারের ২৪ ঘণ্টার All-Day Efficiency, Parallel Operation ও লোড শেয়ারিং এবং Autotransformer-এর তামা সাশ্রয় (Copper Saving) ও kVA বুস্ট! বাস্তব গ্রিডে সাবস্টেশন ইঞ্জিনিয়ার হিসেবে প্রতিটি ট্রান্সফরমারের কমিশনিং ও লোড ম্যানেজমেন্ট এই সূত্রগুলোর ওপরই দাঁড়িয়ে থাকে। প্রতিটি গাণিতিক উদাহরণ ও লিখিত প্রশ্ন এখানে ১০০% প্রোগ্রামেটিক্যালি যাচাইকৃত।',
    sections: [
      {
        heading: 'Open-Circuit (OC) Test (LV Side), Short-Circuit (SC) Test (HV Side) & Sumpner’s Heat-Run Test',
        body: 'বড় MVA ট্রান্সফরমারের দক্ষতা ও তুল্য সার্কিট প্যারামিটার মাপার জন্য সরাসরি পূর্ণ লোড দেওয়া অসম্ভব। তাই সামান্য শক্তি খরচ করে OC ও SC টেস্টের মাধ্যমে সম্পূর্ণ ট্রান্সফরমারের কর্মক্ষমতা নিখুঁতভাবে নির্ণয় করা হয়।',
        diagram: 'fig-xfmr-oc-sc',
        diagramCaption: 'Fig. 4.1: Open-Circuit Test (LV Side, Rated V → P_i, R_0, X_m) & Short-Circuit Test (HV Side, Rated I → P_cu,fl, R_01, X_01)',
        bullets: [
          'Open-Circuit (OC / No-Load) Test — কেন LV Side-এ করা হয়? HV পাশ খোলা (Open) রেখে **LV পাশে রেটেড ভোল্টেজ V_1 ও রেটেড ফ্রিকোয়েন্সি** প্রয়োগ করা হয়। LV পাশে ভোল্টেজ কম হওয়ায় সাধারণ রেঞ্জের ভোল্টমিটার/ওয়াটমিটার নিরাপদে ব্যবহার করা যায় এবং নো-লোড কারেন্ট I_0 পরিমাপযোগ্য বড় মানের হয়।',
          'OC টেস্টের লস ও প্যারামিটার: যেহেতু I_0 রেটেড কারেন্টের মাত্র 2–5%, তাই তাম্র লস (I_0^2 R_1) নগণ্য এবং ওয়াটমিটার রিডিং **W_0 = P_i (মোট কোর লস)**! এখান থেকে পাওয়া যায় **R_0 = [[V_1|I_w]]** ও **X_m = [[V_1|I_m]]** (LV রেফার্ড)। (পাওয়ার ফ্যাক্টর খুব কম হওয়ায় **Low Power Factor (LPF) Wattmeter** ব্যবহার করা হয়!)।',
          'Short-Circuit (SC) Test — কেন HV Side-এ করা হয়? LV পাশ মোটা তার দিয়ে শর্ট-সার্কিট করে **HV পাশে মাত্র 5–10% রেটেড ভোল্টেজ (V_sc)** ধীরে ধীরে বাড়িয়ে **রেটেড ফুল-লোড কারেন্ট (I_sc = I_rated)** প্রবাহিত করা হয়। HV পাশে রেটেড কারেন্ট কম হওয়ায় কম রেঞ্জের অ্যামিটার ও অটোট্রান্সফরমার দিয়ে নিরাপদে টেস্ট করা যায়।',
          'SC টেস্টের লস ও প্যারামিটার: প্রয়োগকৃত ভোল্টেজ V_sc মাত্র 5–10% হওয়ায় ফ্লাক্স ও কোর লস (∝ V_sc^2) রেটেড মানের 1%-এরও কম (নগণ্য!) এবং ওয়াটমিটার রিডিং **W_sc = P_cu,fl (ফুল-লোড তাম্র লস)**! এখান থেকে পাওয়া যায় **Z_01 = [[V_sc|I_sc]]**, **R_01 = [[W_sc|I_sc^2]]**, **X_01 = √(Z_01^2 − R_01^2)** (HV রেফার্ড)।',
          'Sumpner’s Test (Back-to-Back / Regenerative Heat-Run Test): OC ও SC টেস্টে ট্রান্সফরমার একসাথে পূর্ণ ভোল্টেজ ও পূর্ণ কারেন্ট পায় না, ফলে **ফুল-লোড তাপমাত্রা বৃদ্ধি (Temperature Rise)** মাপা যায় না! Sumpner’s Test-এ দুটি **হুবহু সমান (Identical)** ট্রান্সফরমারের প্রাইমারি প্যারালালে (রেটেড ভোল্টেজ → কোর লস W_1 = 2 P_i) এবং সেকেন্ডারি **সিরিজ অপজিশনে** (ক্ষুদ্র বুস্টার ভোল্টেজ → রেটেড কারেন্ট, কপার লস W_2 = 2 P_cu,fl) যুক্ত করে প্রকৃত ফুল-লোড হিট-রান টেস্ট করা হয়!'
        ]
      },
      {
        heading: 'Voltage Regulation (%VR), Zero Regulation Condition & Maximum Regulation Condition',
        body: 'নো-লোড থেকে ফুল-লোডে গেলে ট্রান্সফরমারের সেকেন্ডারি টার্মিনাল ভোল্টেজের শতকরা পরিবর্তনকে Voltage Regulation (%VR) বলে। ভালো ট্রান্সফরমারের %VR যত সম্ভব কম (আদর্শভাবে 0%) হওয়া উচিত।',
        bullets: [
          'Voltage Regulation-এর সংজ্ঞা ও সূত্র: %VR = [[E_2 − V_2|E_2]] × 100% (Regulation Down) বা [[E_2 − V_2|V_2]] × 100% (Regulation Up)। প্রায়োগিক (Approximate) সূত্র: **%VR = [[I_2 R_02 cos φ ± I_2 X_02 sin φ|E_2]] × 100% = ==%R cos φ ± %X sin φ==** — যেখানে **Lagging PF-এর জন্য + চিহ্ন** এবং **Leading PF-এর জন্য − চিহ্ন** বসে!',
          'Unity PF ও লোড ভগ্নাংশ x-এর প্রভাব: রেজিস্টিভ (Unity PF) লোডে sin φ = 0 হওয়ায় **%VR = %R** (ক্ষুদ্র ধনাত্মক)। যেকোনো ভগ্নাংশিক লোড x-এ ভোল্টেজ রেগুলেশন হয় %VR(x) = x (%R cos φ ± %X sin φ)।',
          'Zero Voltage Regulation শর্ত (Leading PF-এ!): লিডিং পাওয়ার ফ্যাক্টরে (− চিহ্ন) %R cos φ − %X sin φ = 0 হলে %VR = 0 হয়! অর্থাৎ **tan φ = [[%R|%X]] = [[R_02|X_02]] = [[R_01|X_01]]** এবং **cos φ = [[X_02|Z_02]] (Leading)**।',
          'Negative Voltage Regulation (ভোল্টেজ রাইজ): লিডিং পাওয়ার ফ্যাক্টর যখন Zero VR কোণের চেয়ে আরও বেশি লিডিং হয় (tan φ > [[R_02|X_02]]), তখন %VR **ঋণাত্মক (Negative)** হয়ে যায় — অর্থাৎ লোডেড টার্মিনাল ভোল্টেজ V_2 নো-লোড ভোল্টেজ E_2-এর চেয়েও বেশি হয়ে যায়!',
          'Maximum Voltage Regulation শর্ত (Lagging PF-এ!): ল্যাগিং PF-এ [[d(%VR)|dφ]] = 0 করলে পাই −%R sin φ + %X cos φ = 0 ⇒ **tan φ = [[%X|%R]] = [[X_02|R_02]]** (অর্থাৎ **cos φ = [[R_02|Z_02]] Lagging**, যখন লোডের ফেজ অ্যাঙ্গেল ইম্পিড্যান্স অ্যাঙ্গেল θ_z-এর সমান হয়!)। এই অবস্থায় সর্বোচ্চ ভোল্টেজ রেগুলেশন হয় **%VR_max = √(%R^2 + %X^2) = ==%Z==**!'
        ]
      },
      {
        heading: 'Commercial Efficiency & Mathematical Proof of Maximum Efficiency Condition (P_cu = P_i)',
        body: 'যেকোনো ভগ্নাংশিক লোড x (যেমন অর্ধ-লোডে x = 0.5, ফুল-লোডে x = 1) এবং পাওয়ার ফ্যাক্টর cos φ-এ ট্রান্সফরমারের দক্ষতা কীভাবে বের করতে হয় এবং কখন দক্ষতা সর্বোচ্চ হয় — তা প্রতিটি পরীক্ষার অবধারিত টপিক।',
        bullets: [
          'ভগ্নাংশিক লোড x-এ দক্ষতা: ধরা যাক রেটেড kVA = S, লোড ভগ্নাংশ x = [[Load kVA|Rated kVA]] = [[I_2|I_2,fl]]। তখন আউটপুট পাওয়ার = x S cos φ, কোর লস = P_i (ধ্রুবক), এবং তাম্র লস = x^2 P_cu,fl। সুতরাং **η = [[x S cos φ|x S cos φ + P_i + x^2 P_cu,fl]] × 100%**।',
          'সর্বোচ্চ দক্ষতার শর্ত প্রমাণ ([[dη|dx]] = 0): η = [[S cos φ|S cos φ + (P_i / x) + x P_cu,fl]]। লব স্থির হওয়ায় হর ন্যূনতম হলে দক্ষতা সর্বোচ্চ হবে: [[d|dx]] ([[P_i|x]] + x P_cu,fl) = 0 ⇒ −[[P_i|x^2]] + P_cu,fl = 0 ⇒ **x^2 P_cu,fl = P_i**! অর্থাৎ **Variable Copper Loss = Constant Core Loss** হলে দক্ষতা সর্বোচ্চ হয়!',
          'সর্বোচ্চ দক্ষতার লোড ভগ্নাংশ ও kVA: **x_maxη = ==√([[P_i|P_cu,fl]])==** এবং **kVA_maxη = ==kVA_rated × √([[P_i|P_cu,fl]])==**! লক্ষ করুন, kVA_maxη লোডের পাওয়ার ফ্যাক্টর cos φ-এর ওপর নির্ভর করে না; তবে η_max-এর মান সবচেয়ে বেশি হয় **Unity Power Factor (cos φ = 1)**-এ!',
          'সর্বোচ্চ দক্ষতায় মোট লস: যেহেতু সর্বোচ্চ দক্ষতায় P_cu = P_i, তাই মোট লস সর্বদা ঠিক **2 × P_i** হয় — ফলে η_max = [[kVA_maxη cos φ|kVA_maxη cos φ + 2 P_i]] × 100% দিয়ে মুহূর্তেই হিসাব করা যায়!',
          'পাওয়ার বনাম ডিস্ট্রিবিউশন ট্রান্সফরমার ডিজাইন: **Power Transformer** (গ্রিড সাবস্টেশনে) প্রায় সারাক্ষণ ফুল-লোডে (80–100%) চলে, তাই একে **P_i ≈ P_cu,fl** অর্থাৎ ফুল-লোডের কাছাকাছি সর্বোচ্চ দক্ষতার জন্য ডিজাইন করা হয়। আর **Distribution Transformer** (আবাসিক এলাকায়) সারাদিন গড়ে 40–60% লোডে চলে, তাই এর কোর লস কম রাখা হয় (P_i ≈ [[1|4]] P_cu,fl) যাতে **50% লোডে সর্বোচ্চ দক্ষতা** মেলে!'
        ]
      },
      {
        heading: 'All-Day (24-Hour Energy) Efficiency of Distribution Transformers',
        body: 'ডিস্ট্রিবিউশন ট্রান্সফরমারের প্রাইমারি ২৪ ঘণ্টাই ১১ kV লাইনের সাথে যুক্ত থাকে — ফলে রাতে যখন কেউ বিদ্যুৎ ব্যবহার করে না (I_2 = 0), তখনও কোর লস P_i ঠিকই চলতে থাকে! তাই এর প্রকৃত সাশ্রয় বিচার করা হয় All-Day (Energy) Efficiency দিয়ে।',
        bullets: [
          'সংজ্ঞা ও সূত্র: ২৪ ঘণ্টায় সরবরাহকৃত মোট বৈদ্যুতিক শক্তির (kWh) সাথে ২৪ ঘণ্টায় গৃহীত মোট শক্তির (kWh) অনুপাতকে **All-Day Efficiency (η_all-day)** বলে: **η_all-day = [[24-hr Output Energy (kWh)|24-hr Output Energy + 24 × P_i + Σ (x_k^2 P_cu,fl × t_k)]] × 100%**।',
          'Commercial বনাম All-Day Efficiency পার্থক্য: Commercial (Ordinary) Efficiency হলো **Power-এর অনুপাত (kW / kW)** নির্দিষ্ট একটি মুহূর্তের জন্য; আর All-Day Efficiency হলো **Energy-এর অনুপাত (kWh / kWh)** সম্পূর্ণ ২৪ ঘণ্টার লোড সাইকেলের জন্য।',
          'কেন η_all-day < η_commercial? কারণ ২৪ ঘণ্টাই কোর লস 24 × P_i চলতেই থাকে, অথচ হালকা লোড বা নো-লোডের ঘণ্টাগুলোতে আউটপুট kWh অনেক কম বা শূন্য হয়। তাই সাধারণত η_all-day সর্বদা পূর্ণ-লোডের বাণিজ্যিক দক্ষতার চেয়ে কম হয়।',
          'ডিস্ট্রিবিউশন ডিজাইন কৌশল: All-Day Efficiency বাড়াতে ডিস্ট্রিবিউশন ট্রান্সফরমারে উন্নত CRGO স্টিল ব্যবহার করে **ফ্লাক্স ঘনত্ব B_m ও কোর লস P_i যথাসম্ভব কম** রাখা হয় (তাই এতে লোহা কম ও তামা বেশি নয়, বরং কোর লস কম রাখতে বড় কোর ক্রস-সেকশন বা উন্নত গ্রেড স্টিল ব্যবহৃত হয়)।',
          'পরীক্ষায় ক্যালকুলেশন কৌশল: সময়গুলোর যোগফল ঠিক **24 hours** হচ্ছে কিনা সবার আগে মিলিয়ে নিন! প্রতিটি স্লটের লোড kW = kVA × cos φ ও সময় t_k গুণ করে kWh বের করুন, কোর লসকে সবসময় **24** দিয়ে গুণ করুন (কখনোই কেবল লোড থাকা ঘণ্টা দিয়ে নয়!), এবং তাম্র লসে অবশ্যই x_k^2 বর্গ করুন!'
        ]
      },
      {
        heading: 'Parallel Operation of Single-Phase Transformers — Conditions & Load Sharing Equations',
        body: 'লোড চাহিদা বাড়লে, রক্ষণাবেক্ষণের সময় বিদ্যুৎ নিরবচ্ছিন্ন রাখতে এবং নির্ভরযোগ্যতা বাড়াতে সাবস্টেশনে একাধিক ট্রান্সফরমারকে সমান্তরালে (Parallel) চালানো হয়।',
        bullets: [
          'আবশ্যিক (Necessary) শর্তসমূহ: (১) **Same Polarity** (ভুল পোলারিটিতে সরাসরি ডেড শর্ট-সার্কিট হয়ে ট্রান্সফরমার পুড়ে যাবে — সবচেয়ে বাধ্যতামূলক শর্ত!), (২) **Same Voltage Ratio / Turns Ratio** (না মিললে নো-লোডেও সার্কুলেটিং কারেন্ট প্রবাহিত হবে), (৩) **Same Frequency** (এবং 3-phase-এর জন্য **Same Phase Sequence** ও **Same Vector Group / Phase Displacement**)।',
          'কাম্য (Desirable) শর্তসমূহ: (১) **Same Per-Unit / Percentage Impedance (%Z_A = %Z_B)** — যাতে উভয় ট্রান্সফরমার নিজস্ব kVA রেটিংয়ের সমানুপাতে লোড ভাগ করে নেয়; এবং (২) **Same X/R Ratio** — যাতে উভয় ট্রান্সফরমার একই পাওয়ার ফ্যাক্টরে কাজ করে এবং কোনো রিঅ্যাক্টিভ সার্কুলেটিং কারেন্ট না হয়!',
          'Equal Voltage Ratio-তে লোড শেয়ারিং (ওহমিক বা কমন-বেস pu ইম্পিড্যান্সে): দুটি ট্রান্সফরমার A ও B-এর সমান ভোল্টেজ রেশিও হলে তাদের লোড ভাগ হয় নিজ নিজ ইম্পিড্যান্সের **ব্যস্তানুপাতে** (CDR-এর মতো!): **S_A = S_L × [[Z_B|Z_A + Z_B]]** এবং **S_B = S_L × [[Z_A|Z_A + Z_B]]** (এখানে Z_A, Z_B অবশ্যই একই ওহম রেফারেন্সে অথবা **একই কমন kVA বেসে** থাকতে হবে; ভেক্টর রূপে I_A = I_L × [[Z_B|Z_A + Z_B]])!',
          'অসমান %Z-এর সমস্যা: যে ট্রান্সফরমারের %Z কম (বেশি স্টিফ), সেটি অনুপাতের চেয়ে **বেশি লোড টেনে আগে ওভারলোড হয়ে যাবে**, ফলে দ্বিতীয় ট্রান্সফরমারটি আন্ডার-লোডেড থেকে যায় এবং মোট সম্মিলিত ক্ষমতা (S_A,rated + S_B,rated) পুরোপুরি ব্যবহার করা যায় না!',
          'Unequal Voltage Ratio-তে লোড শেয়ারিং: যদি নো-লোড ভোল্টেজ E_A ≠ E_B হয়, তবে নো-লোডেও একটি **Circulating Current I_c = [[E_A − E_B|Z_A + Z_B]]** প্রবাহিত হয়। লোড ইম্পিড্যান্স Z_L থাকলে: I_A = [[E_A Z_B + (E_A − E_B) Z_L|Z_A Z_B + Z_L (Z_A + Z_B)]]।'
        ]
      },
      {
        heading: 'Autotransformer — Copper Saving Proof, Conductive vs Inductive Power & 2-Winding Conversion',
        body: 'অটোট্রান্সফরমারে (Autotransformer) দুটি আলাদা ওয়াইন্ডিংয়ের বদলে একটিই একক ওয়াইন্ডিং থাকে, যার একটি অংশ প্রাইমারি ও সেকেন্ডারি উভয়ের জন্য কমন (Common)। এটি মূলত V_H / V_L অনুপাত 1-এর কাছাকাছি (যেমন 220/200 V, 132/230 kV গ্রিড ইন্টারকানেক্টিং বা মোটর স্টার্টার Variac)-এ অবিশ্বাস্য তামা ও খরচ সাশ্রয় করে!',
        diagram: 'fig-auto-xfmr',
        diagramCaption: 'Fig. 4.2: Step-Down Autotransformer — Common Winding Carries (I_2 − I_1), Copper Saving = K × 100%, Conductive Power = K·S',
        bullets: [
          'গঠন ও কারেন্ট প্রবাহ (Step-Down, K = [[V_L|V_H]] = [[N_2|N_1]] < 1): প্রাইমারি ভোল্টেজ V_1 = V_H, সেকেন্ডারি ভোল্টেজ V_2 = V_L। উপরের **Series Winding (N_1 − N_2 টার্ন)** বহন করে I_1, আর নিচের **Common Winding (N_2 টার্ন)** বহন করে মাত্র **I_common = I_2 − I_1** (কারণ I_1 ও I_2 বিপরীতমুখী!)। ফলে কমন ওয়াইন্ডিংয়ে অনেক চিকন তার লাগে!',
          'তামা সাশ্রয় প্রমাণ (Copper Saving Proof): তামার ওজন ∝ (টার্ন × কারেন্ট)। তাই [[W_auto|W_2w]] = [[(N_1 − N_2) I_1 + N_2 (I_2 − I_1)|N_1 I_1 + N_2 I_2]]। যেহেতু N_1 I_1 = N_2 I_2 এবং [[N_2|N_1]] = K, লব ও হরকে N_1 I_1 দিয়ে ভাগ করলে: [[W_auto|W_2w]] = [[(1 − K) + (1 − K)|1 + 1]] = ==1 − K==! সুতরাং **তামা সাশ্রয় (Copper Saving) = W_2w − W_auto = ==K × W_2w== (অর্থাৎ K × 100%)**! (যেমন K = 0.8 হলে 80% তামা সাশ্রয়!)।',
          'Conductive vs Inductive Power Transfer: মোট আউটপুট পাওয়ার S_auto = V_2 I_2-এর একটি অংশ সরাসরি তারের মধ্য দিয়ে বৈদ্যুতিক পরিবহনের (Conduction) মাধ্যমে এবং বাকি অংশ চৌম্বক আবেশের (Induction) মাধ্যমে যায়: **P_conductive = K × S_auto** এবং **P_inductive = (1 − K) × S_auto**! (যেহেতু কেবল (1 − K) S_auto পরিমাণ পাওয়ারই চৌম্বকীয়ভাবে রূপান্তরিত হয়, তাই কোর ও তামা উভয়ই ছোট লাগে এবং দক্ষতা ও রেগুলেশন অনেক ভালো হয়!)।',
          '2-Winding Transformer → Autotransformer রূপান্তরে kVA Boost: কোনো S_2w রেটিংয়ের (V_1 / V_2) দুই-ওয়াইন্ডিং ট্রান্সফরমারকে অ্যাডিটিভ অটোট্রান্সফরমার (V_H = V_1 + V_2, V_L = V_1 বা V_2) বানালে এর নতুন রেটিং বেড়ে হয় **S_auto = [[S_2w|1 − K]] = S_2w × [[V_H|V_H − V_L]]**! (সবচেয়ে বড় boost পেতে ছোট ভোল্টেজ ওয়াইন্ডিংকে সিরিজ ওয়াইন্ডিং বানান!)।',
          'গুরুতর সীমাবদ্ধতা (কেন 11 kV / 400 V ডিস্ট্রিবিউশনে Autotransformer নিষিদ্ধ?): (১) প্রাইমারি ও সেকেন্ডারির মাঝে কোনো **Electrical Isolation নেই** — যদি কমন ওয়াইন্ডিং কোনোভাবে ওপেন হয়ে যায়, তবে পুরো 11 kV হাই ভোল্টেজ সরাসরি বাসাবাড়ির 400 V লাইনে চলে এসে প্রাণহানি ও ভয়াবহ দুর্ঘটনা ঘটাবে! (২) এর %Z খুব কম হওয়ায় **Short-Circuit Fault Current** অত্যন্ত বেশি হয়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Open-Circuit (OC) Test vs Short-Circuit (SC) Test vs Sumpner’s Test — Comparison',
        headers: ['Test Aspect', 'Open-Circuit (OC) Test', 'Short-Circuit (SC) Test', 'Sumpner’s (Back-to-Back) Test'],
        rows: [
          ['Metering / Supply Side', 'LV Side (low V, readable I_0)', 'HV Side (low rated I, safe V_sc)', 'Primary in parallel; Secondary in series opposition'],
          ['Other Winding State', 'HV Side left Open-Circuited', 'LV Side Short-Circuited tightly', 'Two identical transformers coupled together'],
          ['Applied Voltage', '100% Rated Voltage (at rated f)', '5–10% of Rated Voltage (V_sc)', 'Rated V on primary + small booster V on secondary'],
          ['Current Drawn', 'No-load current I_0 (2–5% I_fl)', '100% Rated Full-Load Current', '100% Rated Full-Load Current in windings'],
          ['Loss Measured', 'Core / Iron Loss (P_i = W_0)', 'Full-Load Copper Loss (P_cu,fl = W_sc)', 'BOTH Core Loss (2P_i) & Copper Loss (2P_cu,fl)'],
          ['Parameters Found', 'R_0, X_m, I_w, I_m, cos φ_0', 'R_01, X_01, Z_01, %R, %X, %Z', 'Efficiency, Voltage Regulation & Temperature Rise'],
          ['Test Power Factor', 'Very Low (~0.1–0.25 lag → LPF wattmeter)', 'Low-to-Medium (~0.2–0.4 lag)', 'Measured separately by two wattmeters'],
          ['Heat-Run / Temp. Rise', 'Cannot measure full-load temp. rise', 'Cannot measure full-load temp. rise', 'YES — true full-load heat run at tiny power cost!'],
          ['Negligible Loss Reason', 'I_0² R_1 is tiny (I_0 ≈ 2–5%)', 'P_i ∝ V_sc² is <1% of rated core loss', 'Mains supplies ONLY total losses of both units']
        ]
      },
      {
        title: 'Power Transformer vs Distribution Transformer & Voltage Regulation Conditions',
        headers: ['Parameter / Condition', 'Power Transformer (Grid / PGCB)', 'Distribution Transformer (DESCO / BREB)', 'Key Formula / Exam Insight'],
        rows: [
          ['Operating Duty Cycle', 'Runs near 80–100% full load 24×7', 'Fluctuating load (avg. 40–60%, no-load at night)', 'Power switched off at light load; Dist. stays energized'],
          ['Efficiency Metric', 'Commercial (Ordinary) Efficiency η', 'All-Day (24-hr Energy) Efficiency η_all-day', 'η_all-day < η_commercial typically'],
          ['Max Efficiency Point', 'Designed near 90–100% full load', 'Designed near 50% (half) full load', 'x_maxη = √(P_i / P_cu,fl)'],
          ['Core vs Cu Loss Ratio', 'P_i ≈ P_cu,fl (equal at rated load)', 'P_i ≪ P_cu,fl (e.g., P_i ≈ ¼ P_cu,fl)', 'Low core loss saves 24-hour energy in Dist. xfmr'],
          ['VR at Lagging PF', 'Positive (%R cos φ + %X sin φ)', 'Positive (terminal voltage drops)', 'Worst voltage drop at lagging PF'],
          ['VR at Unity PF', 'Small Positive (%VR = %R)', 'Small Positive (%VR = %R)', 'sin φ = 0 removes reactance drop term'],
          ['Zero VR Condition', 'Leading PF: tan φ = R₀₂ / X₀₂', 'Leading PF: cos φ = X₀₂ / Z₀₂', 'Occurs ONLY at leading (capacitive) PF!'],
          ['Max VR Condition', 'Lagging PF: tan φ = X₀₂ / R₀₂', 'Lagging PF: cos φ = R₀₂ / Z₀₂', '%VR_max = %Z (when φ = impedance angle θ_z)']
        ]
      },
      {
        title: 'Two-Winding Transformer vs Autotransformer & Parallel Operation Conditions Matrix',
        headers: ['Feature / Rule', 'Two-Winding Transformer', 'Autotransformer (K = V_L / V_H < 1)', 'Exam Trap / Engineering Note'],
        rows: [
          ['Number of Windings', '2 electrically isolated windings', '1 single tapped continuous winding', 'Common portion carries (I_2 − I_1)'],
          ['Electrical Isolation', 'Complete galvanic isolation (SAFE)', 'NO galvanic isolation (HV-LV connected)', 'Never use auto-xfmr for 11 kV / 400 V public supply!'],
          ['Copper Weight Ratio', 'Reference = 1.0 (100%)', 'Weight_auto / Weight_2w = (1 − K)', 'Copper saving = K × 100% (huge when K → 1!)'],
          ['Power Transfer Mode', '100% Inductive (magnetic field)', 'Conductive = K·S; Inductive = (1−K)·S', 'Only (1−K)·S needs magnetic transformation'],
          ['kVA Rating Boost', 'Base rating = S_2w', 'S_auto = S_2w / (1 − K)', 'e.g., K = 0.9 gives 10× kVA rating boost!'],
          ['Efficiency & VR', 'Standard (~97–98%)', 'Higher η & lower %VR (less Cu & leakage)', 'Lower %Z causes higher short-circuit fault current'],
          ['Parallel Cond. 1 (Must)', 'Same Polarity (mandatory!)', 'Same Polarity (mandatory!)', 'Wrong polarity = dead short-circuit destruction!'],
          ['Parallel Cond. 2 (Must)', 'Same Voltage / Turns Ratio', 'Same Voltage / Turns Ratio', 'Unequal ratio causes no-load circulating current'],
          ['Parallel Cond. 3 (Ideal)', 'Same %Z & Same X/R Ratio', 'Same %Z & Same X/R Ratio', 'Guarantees proportional kVA sharing at same PF']
        ]
      }
    ],
    formulas: [
      'OC Test (LV Side): cos φ_0 = [[W_0|V_1 I_0]]  |  I_w = I_0 cos φ_0  |  I_m = I_0 sin φ_0  |  R_0 = [[V_1|I_w]]  |  X_m = [[V_1|I_m]]  |  P_i = W_0',
      'SC Test (HV Side): Z_01 = [[V_sc|I_sc]]  |  R_01 = [[W_sc|I_sc^2]]  |  X_01 = √(Z_01^2 − R_01^2)  |  P_cu,fl = W_sc (at rated I_sc)',
      'Voltage Regulation: %VR = [[I_2 R_02 cos φ ± I_2 X_02 sin φ|E_2]] × 100% = %R cos φ ± %X sin φ  (+ Lag, − Lead)',
      'Zero & Max VR Conditions: Zero VR (Leading): tan φ = [[R_02|X_02]]  |  Max VR (Lagging): tan φ = [[X_02|R_02]] ⇒ %VR_max = ==%Z==',
      'Commercial Efficiency at Load Fraction x: η = [[x S cos φ|x S cos φ + P_i + x^2 P_cu,fl]] × 100%',
      'Maximum Efficiency Condition & kVA: x^2 P_cu,fl = P_i  ⇒  x = √([[P_i|P_cu,fl]])  |  kVA_maxη = kVA_rated × √([[P_i|P_cu,fl]])',
      'All-Day (24-Hr Energy) Efficiency: η_all-day = [[Σ (P_out,k × t_k)|Σ (P_out,k × t_k) + 24 P_i + Σ (x_k^2 P_cu,fl × t_k)]] × 100%',
      'Parallel Load Sharing (Equal Voltage Ratios, Common Base): S_A = S_L × [[Z_B|Z_A + Z_B]]  |  S_B = S_L × [[Z_A|Z_A + Z_B]]',
      'Autotransformer Copper Saving & Power Split (K = [[V_L|V_H]] < 1): [[W_auto|W_2w]] = 1 − K  |  % Cu Saving = ==K × 100%==  |  P_cond = K S  |  P_ind = (1 − K) S',
      '2-Winding to Autotransformer Rating Boost: S_auto = [[S_2w|1 − K]] = S_2w × [[V_H|V_H − V_L]]'
    ],
    workedExamples: [
      {
        title: 'OC & SC Test Parameter Extraction, Voltage Regulation & Full-Load Efficiency (B.L. Theraja Classic)',
        problem: 'A 20 kVA, 2000/200 V, 50 Hz single-phase transformer gave the following test results: OC Test (LV side): 200 V, 1.0 A, 120 W; SC Test (HV side): 60 V, 10 A, 250 W. Calculate: (a) R_0 and X_m referred to LV and HV sides, (b) R_01, X_01 and Z_01 referred to HV side, (c) percentage voltage regulation at full load 0.8 PF lagging and 0.8 PF leading, and (d) full-load efficiency at 0.8 PF lagging.',
        diagram: 'fig-xfmr-oc-sc',
        diagramCaption: 'Fig. 4.1: OC Test (LV: 200 V, 1 A, 120 W) & SC Test (HV: 60 V, 10 A, 250 W) Setup',
        steps: `Given Data:
S = 20 kVA = 20,000 VA, V_HV = 2000 V, V_LV = 200 V ⇒ a = [[2000|200]] = 10, a^2 = 100
Rated HV current I_1 = [[20000|2000]] = 10 A (Notice I_sc = 10 A = rated current ⇒ W_sc = P_cu,fl = 250 W!)
OC Test (LV): V_0 = 200 V, I_0 = 1.0 A, W_0 = P_i = 120 W
SC Test (HV): V_sc = 60 V, I_sc = 10 A, W_sc = P_cu,fl = 250 W

Step 1 (Part a — OC টেস্ট থেকে R_0 ও X_m নির্ণয়):
cos φ_0 = [[W_0|V_0 I_0]] = [[120|200 × 1.0]] = ==0.6 lag==  ⇒  sin φ_0 = √(1 − 0.6^2) = ==0.8==
I_w = I_0 cos φ_0 = 1.0 × 0.6 = ==0.6 A==
I_m = I_0 sin φ_0 = 1.0 × 0.8 = ==0.8 A==
LV পাশে: R_0(LV) = [[200|0.6]] = ==333.33 Ω==  |  X_m(LV) = [[200|0.8]] = ==250 Ω==
HV পাশে রেফার্ড (× a^2 = 100): R_0(HV) = ==33.33 kΩ==  |  X_m(HV) = ==25.0 kΩ==

Step 2 (Part b — SC টেস্ট থেকে HV-রেফার্ড Z_01, R_01 ও X_01):
Z_01 = [[V_sc|I_sc]] = [[60|10]] = ==6.0 Ω==
R_01 = [[W_sc|I_sc^2]] = [[250|10^2]] = [[250|100]] = ==2.5 Ω==
X_01 = √(Z_01^2 − R_01^2) = √(6.0^2 − 2.5^2) = √(36 − 6.25) = √(29.75) = ==5.454 Ω==

Step 3 (Part c — ফুল-লোড 0.8 PF Lagging ও Leading-এ %VR):
%R = [[I_1 R_01|V_1]] × 100% = [[10 × 2.5|2000]] × 100% = ==1.25%==
%X = [[I_1 X_01|V_1]] × 100% = [[10 × 5.454|2000]] × 100% = ==2.727%==
cos φ = 0.8 ⇒ sin φ = 0.6
• At 0.8 PF Lagging: %VR = %R cos φ + %X sin φ = (1.25 × 0.8) + (2.727 × 0.6) = 1.0 + 1.636 = ==+2.636%==
• At 0.8 PF Leading: %VR = %R cos φ − %X sin φ = (1.25 × 0.8) − (2.727 × 0.6) = 1.0 − 1.636 = ==−0.636%==

Step 4 (Part d — ফুল-লোড 0.8 PF-এ দক্ষতা η):
P_out = S cos φ = 20000 × 0.8 = ==16,000 W==
Total Losses = P_i + P_cu,fl = 120 + 250 = ==370 W==
η = [[16000|16000 + 370]] × 100% = [[16000|16370]] × 100% = ==97.74%==

Answer: R_01 = ==2.5 Ω==, X_01 = ==5.454 Ω==  |  %VR (0.8 lag) = ==+2.636%==, (0.8 lead) = ==−0.636%==  |  η_fl = ==97.74%==`,
        shortcut: 'SC টেস্টে সবসময় চেক করুন I_sc কি রেটেড কারেন্টের সমান? যদি I_sc রেটেড না হয়, তবে P_cu,fl = W_sc × (I_rated / I_sc)² করে ফুল-লোড কপার লস বের করতে হবে!'
      },
      {
        title: 'Maximum Efficiency Load kVA, η_max, Zero Voltage Regulation PF & Max Voltage Regulation',
        problem: 'A 50 kVA, 2200/220 V single-phase transformer has a core loss of 450 W, full-load copper loss of 900 W, %R = 1.8% and %X = 4.5%. Calculate: (a) the kVA load at which efficiency is maximum, (b) maximum efficiency at 0.8 PF lagging and at unity PF, (c) power factor for zero voltage regulation, and (d) maximum possible voltage regulation %VR_max.',
        steps: `Given Data:
S_rated = 50 kVA, P_i = 450 W, P_cu,fl = 900 W
%R = 1.8%, %X = 4.5%

Step 1 (Part a — সর্বোচ্চ দক্ষতার লোড ভগ্নাংশ x ও kVA_maxη নির্ণয়):
Formula: x = √([[P_i|P_cu,fl]])
x = √([[450|900]]) = √(0.5) = ==0.7071== (70.71% of full load)
kVA_maxη = S_rated × x = 50 × 0.7071 = ==35.36 kVA==

Step 2 (Part b — 0.8 PF এবং Unity PF-এ সর্বোচ্চ দক্ষতা η_max):
সর্বোচ্চ দক্ষতায় P_cu = P_i = 450 W ⇒ মোট লস = 2 × P_i = 2 × 450 = ==900 W (0.9 kW)==!
• At 0.8 PF:
  P_out = 35.355 × 0.8 = 28.284 kW = 28,284 W
  η_max(0.8) = [[28284|28284 + 900]] × 100% = [[28284|29184]] × 100% = ==96.92%==
• At Unity PF (cos φ = 1.0):
  P_out = 35.355 × 1.0 = 35.355 kW = 35,355 W
  η_max(1.0) = [[35355|35355 + 900]] × 100% = [[35355|36255]] × 100% = ==97.52%==

Step 3 (Part c — Zero Voltage Regulation-এর পাওয়ার ফ্যাক্টর):
Formula (Leading PF): tan φ = [[%R|%X]]
tan φ = [[1.8|4.5]] = 0.4  ⇒  φ = tan^-1(0.4) = 21.80°
∴ cos φ = cos(21.80°) = ==0.9285 leading==

Step 4 (Part d — সর্বোচ্চ ভোল্টেজ রেগুলেশন %VR_max):
Formula (Lagging PF at tan φ = %X/%R): %VR_max = %Z = √(%R^2 + %X^2)
%VR_max = √((1.8)^2 + (4.5)^2) = √(3.24 + 20.25) = √(23.49) = ==4.847%==
(Occurs at tan φ = [[4.5|1.8]] = 2.5 ⇒ φ = 68.20° ⇒ cos φ = 0.3714 lagging)

Answer: kVA_maxη = ==35.36 kVA==  |  η_max(0.8) = ==96.92%==, η_max(1.0) = ==97.52%==  |  Zero VR PF = ==0.9285 leading==  |  %VR_max = ==4.847%==`,
        shortcut: 'সর্বোচ্চ দক্ষতায় মোট লস সবসময়ই ঠিক 2 × P_i হয়! আর সর্বোচ্চ ভোল্টেজ রেগুলেশন মানেই সরাসরি %Z = √(%R² + %X²)!'
      },
      {
        title: 'All-Day (24-Hour Energy) Efficiency of a 100 kVA Distribution Transformer (BCS Written Favorite)',
        problem: 'A 100 kVA distribution transformer has a core loss of 1.0 kW and full-load copper loss of 2.0 kW. During a 24-hour day, its load cycle is: Full load (100 kVA) at 0.8 PF for 6 hours, Half load (50 kVA) at 0.8 PF for 10 hours, Quarter load (25 kVA) at 0.8 PF for 4 hours, and No load for 4 hours. Calculate its All-Day Efficiency and compare it with its full-load commercial efficiency at 0.8 PF.',
        steps: `Given Data:
S_rated = 100 kVA, P_i = 1.0 kW, P_cu,fl = 2.0 kW
Time Check: 6 + 10 + 4 + 4 = 24 hours ✓

Step 1 (২৪ ঘণ্টায় মোট আউটপুট এনার্জি E_out নির্ণয়):
• 6 hrs at Full Load (100 kVA, 0.8 PF): 100 × 0.8 × 6 = ==480 kWh==
• 10 hrs at Half Load (50 kVA, 0.8 PF): 50 × 0.8 × 10 = ==400 kWh==
• 4 hrs at Quarter Load (25 kVA, 0.8 PF): 25 × 0.8 × 4 = ==80 kWh==
• 4 hrs at No Load: 0 kWh
Total 24-hr Energy Output: E_out = 480 + 400 + 80 + 0 = ==960 kWh==

Step 2 (২৪ ঘণ্টায় মোট কোর লস এনার্জি E_core নির্ণয়):
কোর লস সারাদিন ২৪ ঘণ্টাই স্থির থাকে (নো-লোডের ৪ ঘণ্টাসহ!):
E_core = P_i × 24 = 1.0 × 24 = ==24.0 kWh==

Step 3 (২৪ ঘণ্টায় মোট তাম্র লস এনার্জি E_cu নির্ণয়):
Formula: E_cu,slot = x^2 × P_cu,fl × t
• 6 hrs at x = 1.0: (1.0)^2 × 2.0 × 6 = ==12.0 kWh==
• 10 hrs at x = 0.5: (0.5)^2 × 2.0 × 10 = 0.25 × 20 = ==5.0 kWh==
• 4 hrs at x = 0.25: (0.25)^2 × 2.0 × 4 = 0.0625 × 8 = ==0.5 kWh==
• 4 hrs at x = 0: 0 kWh
Total 24-hr Copper Loss: E_cu = 12.0 + 5.0 + 0.5 = ==17.5 kWh==

Step 4 (All-Day Efficiency ও Full-Load Commercial Efficiency তুলনা):
Total 24-hr Energy Input = E_out + E_core + E_cu = 960 + 24.0 + 17.5 = ==1001.5 kWh==
η_all-day = [[960|1001.5]] × 100% = ==95.86%==

Full-Load Commercial Efficiency (0.8 PF):
η_commercial = [[100 × 0.8|(100 × 0.8) + 1.0 + 2.0]] × 100% = [[80|83]] × 100% = ==96.39%==
(লক্ষ করুন: η_all-day = 95.86% < η_commercial = 96.39%!)

Answer: All-Day Efficiency = ==95.86%==  |  Full-Load Commercial Efficiency = ==96.39%==`,
        shortcut: 'All-Day Efficiency-তে দুটি ভুল কখনো করবেন না: (১) কোর লস সবসময় 24 দিয়ে গুণ হবে, (২) অর্ধ-লোড ও সিকি-লোডে তাম্র লস x² (0.25 ও 0.0625) দিয়ে গুণ হবে — শুধু x দিয়ে নয়!'
      },
      {
        title: 'Parallel Operation of Two Transformers — Common-Base pu Conversion, Load Sharing & Maximum Safe Load',
        problem: 'Two single-phase transformers A (500 kVA, 4% impedance) and B (250 kVA, 6% impedance) having identical voltage ratios and the same X/R ratio operate in parallel. Determine: (a) how they share a total load of 600 kVA, and (b) the maximum total load they can supply without overloading either transformer.',
        steps: `Given Data:
Transformer A: S_A,rated = 500 kVA, Z_A = 4% = 0.04 pu (on 500 kVA base)
Transformer B: S_B,rated = 250 kVA, Z_B = 6% = 0.06 pu (on 250 kVA base)
Same voltage ratio & same X/R ratio (scalar impedance division valid!)

Step 1 (উভয় ইম্পিড্যান্সকে একই Common Base S_base = 500 kVA-তে রূপান্তর):
Formula: Z_pu,new = Z_pu,old × [[S_base,new|S_base,old]]
Z_A,pu = ==0.04 pu== (already on 500 kVA base)
Z_B,pu = 0.06 × [[500|250]] = 0.06 × 2 = ==0.12 pu== (on 500 kVA base)

Step 2 (Part a — 600 kVA লোড শেয়ারিং নির্ণয়):
Formula: S_A = S_L × [[Z_B|Z_A + Z_B]]  |  S_B = S_L × [[Z_A|Z_A + Z_B]]
S_A = 600 × [[0.12|0.04 + 0.12]] = 600 × [[0.12|0.16]] = 600 × 0.75 = ==450 kVA==
S_B = 600 × [[0.04|0.16]] = 600 × 0.25 = ==150 kVA==
Check: 450 + 150 = 600 kVA ✓ (উভয়ই নিজ রেটিংয়ের নিচে আছে!)

Step 3 (Part b — কোনোটিই ওভারলোড না করে সর্বোচ্চ মোট লোড S_max):
লোড শেয়ারিং অনুপাত: [[S_A|S_B]] = [[0.75|0.25]] = 3 : 1
কিন্তু রেটিং অনুপাত হলো 500 : 250 = 2 : 1। যেহেতু A-এর %Z কম (4% < 6%), তাই **Transformer A আগে তার 500 kVA সীমায় পৌঁছাবে!**
যখন S_A = 500 kVA (পূর্ণ রেটিং), তখন B বহন করবে:
S_B = [[S_A|3]] = [[500|3]] = ==166.67 kVA== (< 250 kVA, নিরাপদ!)
∴ Maximum Safe Total Load:
S_max = 500 + 166.67 = ==666.67 kVA== (মোট 750 kVA ক্ষমতার মধ্যে 83.33 kVA অব্যবহৃত থেকে যায়!)

Answer: (a) S_A = ==450 kVA==, S_B = ==150 kVA==  |  (b) Maximum Safe Total Load = ==666.67 kVA==`,
        shortcut: 'ভুলেও আলাদা kVA বেসের 4% ও 6% সরাসরি সূত্রে বসাবেন না! আগে অবশ্যই একটি Common kVA Base-এ Z_pu বদলে নেবেন; আর কম %Z-এর ট্রান্সফরমারটিই সর্বদা আগে ওভারলোড হয়!'
      },
      {
        title: 'Autotransformer — Copper Saving, Conductive/Inductive Power & 2-Winding to Autotransformer kVA Boost',
        problem: '(a) A 50 kVA, 500/400 V step-down autotransformer delivers full load at unity power factor. Calculate ratio K, percentage copper saving, winding currents, conductive power, and inductive power. (b) A 20 kVA, 2000/200 V two-winding transformer is reconnected as a 2000/2200 V step-up autotransformer. Find its new kVA rating.',
        diagram: 'fig-auto-xfmr',
        diagramCaption: 'Fig. 4.2: Autotransformer Current Split (I_common = I_2 − I_1) & Power Split (Conductive K·S vs Inductive (1−K)·S)',
        steps: `Part (a) — 50 kVA, 500/400 V Step-Down Autotransformer:
Given Data: S_auto = 50 kVA, V_H = 500 V, V_L = 400 V, cos φ = 1.0

Step 1 (Ratio K এবং তামা সাশ্রয়):
Formula: K = [[V_L|V_H]]  (সর্বদা K < 1)
K = [[400|500]] = ==0.8==
Percentage Copper Saving = K × 100% = 0.8 × 100% = ==80%==

Step 2 (প্রাইমারি, সেকেন্ডারি ও কমন ওয়াইন্ডিং কারেন্ট):
I_1 = [[50000|500]] = ==100 A== (Series winding current)
I_2 = [[50000|400]] = ==125 A== (Load current)
I_common = I_2 − I_1 = 125 − 100 = ==25 A== (Common winding current)

Step 3 (Conductive ও Inductive পাওয়ার বিভাজন):
Conductive Power (সরাসরি পরিবাহিত): P_cond = K × S_auto = 0.8 × 50 = ==40 kW (40 kVA)==
Inductive Power (চৌম্বকীয়ভাবে রূপান্তরিত): P_ind = (1 − K) × S_auto = 0.2 × 50 = ==10 kW (10 kVA)==
Verification: V_L × I_common = 400 × 25 = 10,000 VA = 10 kVA ✓

Part (b) — 20 kVA, 2000/200 V Two-Winding → 2000/2200 V Autotransformer:
Given Data: S_2w = 20 kVA, V_L = 2000 V, V_H = 2000 + 200 = 2200 V

Step 4 (নতুন kVA রেটিং S_auto নির্ণয় — দুটি উপায়ে যাচাই):
Method 1 (Formula): K = [[V_L|V_H]] = [[2000|2200]] = [[10|11]] ⇒ 1 − K = [[1|11]]
S_auto = [[S_2w|1 − K]] = [[20|1 / 11]] = 20 × 11 = ==220 kVA==
Method 2 (Current Rating Check): 200 V ওয়াইন্ডিংয়ের রেটেড কারেন্ট = [[20000|200]] = 100 A।
এটিকে সিরিজ ওয়াইন্ডিং বানালে HV লাইন কারেন্ট I_H = 100 A।
∴ S_auto = V_H × I_H = 2200 × 100 = 220,000 VA = ==220 kVA== ✓ (11× kVA Boost!)

Answer: (a) K = ==0.8==, Cu Saving = ==80%==, I_common = ==25 A==, P_cond = ==40 kW==, P_ind = ==10 kW==  |  (b) New Rating S_auto = ==220 kVA==`,
        shortcut: 'Autotransformer-এর অঙ্কে সবসময় K = V_L / V_H (< 1) নিশ্চিত করুন! কমন ওয়াইন্ডিংয়ে ভোল্টেজ × কারেন্ট = V_L × (I_2 − I_1) সর্বদা ঠিক Inductive Power (1 − K)S-এর সমান হয়!'
      }
    ],
    setterTraps: [
      'Trap 1 — OC টেস্ট HV পাশে ও SC টেস্ট LV পাশে ভাবা: ঠিক উল্টো! নিরাপত্তার ও মিটারিংয়ের সুবিধার জন্য OC Test সর্বদা LV Side-এ (HV ওপেন) এবং SC Test সর্বদা HV Side-এ (LV শর্ট) করা হয়!',
      'Trap 2 — ভিন্ন kVA রেটিংয়ের দুটি ট্রান্সফরমারের %Z সরাসরি Parallel সূত্রে বসানো: 500 kVA-তে 4% আর 250 kVA-তে 6% সরাসরি যোগ করা যাবে না! আগে উভয়কে একই Common kVA Base-এ কনভার্ট করতে হবে (যেমন 250 kVA-র 6% হবে 500 kVA বেসে 12%)।',
      'Trap 3 — Autotransformer-এ Step-Up-এর জন্য K > 1 বসিয়ে নেগেটিভ তামা সাশ্রয় বের করা: তামা সাশ্রয়ের (1 − K) এবং পাওয়ার স্প্লিট সূত্রে K সর্বদা V_L / V_H < 1 (ছোট ভোল্টেজ উপরে, বড় ভোল্টেজ নিচে) হতে হবে!',
      'Trap 4 — All-Day Efficiency-তে কোর লস কেবল লোড চলাকালীন ঘণ্টা দিয়ে গুণ করা: ডিস্ট্রিবিউশন ট্রান্সফরমার ২৪ ঘণ্টাই লাইনে থাকে, তাই কোর লস সর্বদা 24 ঘণ্টা দিয়েই গুণ করতে হবে!',
      'Trap 5 — Zero Voltage Regulation ল্যাগিং PF-এ ঘটে ভাবা: ল্যাগিং PF-এ দুটি ড্রপই যোগ হয় (+), তাই Zero বা Negative Voltage Regulation কেবল Leading (Capacitive) Power Factor-এই সম্ভব!',
      'Trap 6 — সর্বোচ্চ দক্ষতার লোড kVA_maxη লোডের পাওয়ার ফ্যাক্টরের ওপর নির্ভর করে ভাবা: kVA_maxη = kVA_rated × √(P_i / P_cu,fl) সম্পূর্ণভাবে cos φ থেকে স্বাধীন! কেবল η_max-এর শতকরা মান cos φ-এর সাথে পরিবর্তিত হয়।'
    ],
    uncommonFramework: 'BCS Technical EEE 200 Written বা PGCB/BPDB/DESCO/DPDC AE পরীক্ষায় ট্রান্সফরমার Part-II থেকে যেকোনো বড় অঙ্ক এলে এই ৫ ধাপে সমাধান সাজান: (১) OC/SC টেস্টে প্রথমেই দেখে নিন কোন পাশে (LV না HV) ডেটা দেওয়া এবং I_sc রেটেড কিনা; (২) Efficiency-তে প্রথমেই লোড ভগ্নাংশ x এবং x² P_cu,fl আলাদা লিখুন, আর All-Day হলে ২৪ ঘণ্টার টেবিল করে E_out, 24 P_i ও Σ x² P_cu,fl t যোগ করুন; (৩) Parallel Operation-এ একই বেসে pu ইম্পিড্যান্স আনুন এবং আলাদা X/R হলে জটিল ভেক্টর (Complex phasor) ব্যবহার করুন; (৪) Autotransformer-এ V_L/V_H = K (< 1) স্পষ্ট লিখে Conductive ও Inductive পাওয়ার যোগফল S_auto মিলিয়ে নিন; (৫) প্রতিটি ফলাফল এককসহ বক্স করুন।',
    mcqs: [
      { q: 'In a single-phase transformer, the Open-Circuit (OC) test is generally performed on the:', options: ['HV side with LV side open', 'LV side with HV side open', 'HV side with LV side shorted', 'LV side with HV side shorted'], ans: 1, examTag: 'BCS Tech / PGCB AE', tag: 'BCS Tech / PGCB AE', exp: 'Concept:\nনিরাপদ কম ভোল্টেজ ও সহজে পরিমাপযোগ্য নো-লোড কারেন্টের জন্য OC টেস্ট সর্বদা ==LV side with HV side open== অবস্থায় করা হয়।' },
      { q: 'In a single-phase transformer, the Short-Circuit (SC) test is generally performed on the:', options: ['LV side with HV side shorted', 'HV side with LV side shorted', 'LV side with HV side open', 'Both sides open'], ans: 1, examTag: 'BPDB / DESCO AE', tag: 'BPDB / DESCO AE', exp: 'Concept:\nHV পাশে রেটেড কারেন্ট কম হওয়ায় এবং 5–10% রেটেড ভোল্টেজ সহজেই নিয়ন্ত্রণ করা যায় বলে SC টেস্ট ==HV side with LV side shorted== অবস্থায় করা হয়।' },
      { q: 'Why are core losses considered negligible during the Short-Circuit (SC) test of a transformer?', options: ['Core is removed during the test', 'Applied voltage V_sc is only 5–10% of rated voltage, so core flux and P_i (∝ V²) are tiny', 'Frequency is reduced to zero', 'Secondary winding absorbs all core loss'], ans: 1, examTag: 'BUET / DPDC AE', tag: 'BUET / DPDC AE', exp: 'Concept:\nSC টেস্টে V_sc ≈ 5–10% হওয়ায় ফ্লাক্স ঘনত্ব B_m অতি ক্ষুদ্র হয় এবং P_i ∝ V_sc^2 রেটেড মানের 1%-এরও কম হয় — তাই ==Applied voltage V_sc is only 5–10% of rated voltage, so core flux and P_i (∝ V²) are tiny==।' },
      { q: 'Which transformer test determines BOTH full-load temperature rise (heat run) and efficiency without wasting full-load power?', options: ['Open-circuit test', 'Short-circuit test', 'Sumpner’s (Back-to-Back) test', 'Polarity test'], ans: 2, examTag: 'PGCB / NWPGCL AE', tag: 'PGCB / NWPGCL AE', exp: 'Concept:\n==Sumpner’s (Back-to-Back) test==-এ দুটি অভিন্ন ট্রান্সফরমার একসাথে রেটেড ভোল্টেজ ও রেটেড কারেন্ট পায়, কিন্তু সাপ্লাই থেকে কেবল উভয়ের মোট লস খরচ হয়।' },
      { q: 'Zero voltage regulation of a practical single-phase transformer occurs at a:', options: ['Lagging power factor given by tan φ = X_02 / R_02', 'Leading power factor given by tan φ = R_02 / X_02', 'Unity power factor always', 'Zero power factor lagging'], ans: 1, examTag: 'BCS Tech / BREB AE', tag: 'BCS Tech / BREB AE', exp: 'Formula:\nলিডিং PF-এ %VR = %R cos φ − %X sin φ = 0\n⇒ tan φ = [[%R|%X]] = [[R_02|X_02]]\n\nAnswer: ==Leading power factor given by tan φ = R_02 / X_02==' },
      { q: 'Maximum positive voltage regulation of a transformer occurs at a lagging power factor where tan φ = X_02 / R_02, and its value equals:', options: ['%R', '%X', '%Z = √(%R² + %X²)', '%R + %X'], ans: 2, examTag: 'BUET / APSCL AE', tag: 'BUET / APSCL AE', exp: 'Proof:\n%VR = %R cos φ + %X sin φ-এর সর্বোচ্চ মান হয় যখন tan φ = [[%X|%R]], এবং তখন %VR_max = ==%Z = √(%R² + %X²)==!' },
      { q: 'A 50 kVA transformer has core loss P_i = 450 W and full-load copper loss P_cu,fl = 900 W. At what kVA load does maximum efficiency occur?', options: ['25.00 kVA', '35.36 kVA', '50.00 kVA', '40.00 kVA'], ans: 1, examTag: 'PGCB / BPDB / Theraja', tag: 'PGCB / BPDB / Theraja', exp: 'Formula:\nkVA_maxη = kVA_rated × √([[P_i|P_cu,fl]])\n\nStep 1:\nkVA_maxη = 50 × √([[450|900]]) = 50 × 0.7071 = ==35.36 kVA==' },
      { q: 'A transformer has maximum efficiency at 3/4 (75%) of full load. What is the ratio of its iron loss P_i to full-load copper loss P_cu,fl?', options: ['3 / 4', '4 / 3', '9 / 16', '16 / 9'], ans: 2, examTag: 'BUET / DESCO AE', tag: 'BUET / DESCO AE', exp: 'Formula:\nx = √([[P_i|P_cu,fl]])  ⇒  [[P_i|P_cu,fl]] = x^2\n\nStep 1:\n[[P_i|P_cu,fl]] = ([[3|4]])^2 = ==9 / 16==' },
      { q: 'A transformer has full-load copper loss of 1600 W. What is its copper loss at half (50%) full load?', options: ['800 W', '400 W', '200 W', '1600 W'], ans: 1, examTag: 'BREB / DPDC AE', tag: 'BREB / DPDC AE', exp: 'Formula:\nP_cu(x) = x^2 × P_cu,fl\n\nStep 1:\nP_cu(0.5) = (0.5)^2 × 1600 = 0.25 × 1600 = ==400 W==' },
      { q: 'Distribution transformers are designed to achieve maximum efficiency around 50% load primarily because:', options: ['They are switched off every night', 'Their primary remains energized 24 hours a day with varying/light load, so low core loss improves All-Day efficiency', 'They cannot carry full load', 'Copper is cheaper than iron'], ans: 1, examTag: 'BCS Tech / BPDB AE', tag: 'BCS Tech / BPDB AE', exp: 'Concept:\nডিস্ট্রিবিউশন ট্রান্সফরমার ২৪ ঘণ্টা লাইনে থাকে ও বেশিরভাগ সময় হালকা লোডে চলে; তাই কোর লস কম রাখলে 24-ঘণ্টার ==All-Day efficiency== সর্বোচ্চ হয়।' },
      { q: 'All-Day efficiency of a transformer is defined as the ratio of:', options: ['Output kW to Input kW at full load', 'Output kWh to Input kWh over a 24-hour cycle', 'Core loss to Copper loss in 24 hours', 'Maximum kVA to Rated kVA'], ans: 1, examTag: 'PGCB / APSCL AE', tag: 'PGCB / APSCL AE', exp: 'Definition:\nAll-Day Efficiency হলো একটি এনার্জি দক্ষতা: ==Output kWh to Input kWh over a 24-hour cycle==।' },
      { q: 'Which of the following conditions is ABSOLUTELY MANDATORY (must never be violated) for parallel operation of two single-phase transformers?', options: ['Equal kVA ratings', 'Same polarity', 'Equal percentage impedances', 'Same manufacturer'], ans: 1, examTag: 'BCS Tech / BUET / PGCB', tag: 'BCS Tech / BUET / PGCB', exp: 'Concept:\nঅসমান kVA বা %Z হলেও প্যারালাল করা সম্ভব (যদিও কাম্য নয়); কিন্তু ==Same polarity== ভঙ্গ করলে দুটি সেকেন্ডারি ভোল্টেজ যোগ হয়ে সরাসরি ডেড শর্ট-সার্কিট ঘটিয়ে ট্রান্সফরমার ধ্বংস করে দেবে!' },
      { q: 'Two transformers A (500 kVA, 4% Z) and B (250 kVA, 6% Z) with equal voltage ratios and same X/R operate in parallel to supply 600 kVA. What load does Transformer A carry?', options: ['300 kVA', '400 kVA', '450 kVA', '500 kVA'], ans: 2, examTag: 'BUET / DESCO Written MCQ', tag: 'BUET / DESCO Written MCQ', exp: 'Step 1 (Common 500 kVA base):\nZ_A = 0.04 pu, Z_B = 0.06 × [[500|250]] = 0.12 pu\n\nStep 2:\nS_A = 600 × [[0.12|0.04 + 0.12]] = 600 × 0.75 = ==450 kVA==' },
      { q: 'In the parallel operation of the same two transformers A (500 kVA, 4% Z) and B (250 kVA, 6% Z), what is the MAXIMUM total load they can share without overloading either unit?', options: ['750 kVA', '666.67 kVA', '600 kVA', '500 kVA'], ans: 1, examTag: 'PGCB / NWPGCL AE', tag: 'PGCB / NWPGCL AE', exp: 'Step 1:\nS_A / S_B = 0.12 / 0.04 = 3 ⇒ A আগে 500 kVA-তে পৌঁছাবে!\n\nStep 2:\nS_A = 500 kVA ⇒ S_B = [[500|3]] = 166.67 kVA\nS_max = 500 + 166.67 = ==666.67 kVA==' },
      { q: 'In a step-down autotransformer with transformation ratio K = V_L / V_H = 0.8, the percentage of copper saved compared to a two-winding transformer of the same rating is:', options: ['20%', '50%', '80%', '64%'], ans: 2, examTag: 'BCS Tech / BPDB AE', tag: 'BCS Tech / BPDB AE', exp: 'Formula:\n% Copper Saving = K × 100%\n\nStep 1:\n% Saving = 0.8 × 100% = ==80%==' },
      { q: 'A 50 kVA, 500/400 V autotransformer operates at full load and unity power factor. How much power is transferred CONDUCTIVELY and INDUCTIVELY respectively?', options: ['10 kW and 40 kW', '40 kW and 10 kW', '25 kW and 25 kW', '50 kW and 0 kW'], ans: 1, examTag: 'BUET / DPDC AE', tag: 'BUET / DPDC AE', exp: 'Step 1:\nK = [[400|500]] = 0.8\nP_cond = K × S = 0.8 × 50 = ==40 kW==\nP_ind = (1 − K) × S = 0.2 × 50 = ==10 kW==' },
      { q: 'A 20 kVA, 2000/200 V two-winding transformer is reconnected as a 2000/2200 V step-up autotransformer. What is its new kVA rating?', options: ['22 kVA', '40 kVA', '200 kVA', '220 kVA'], ans: 3, examTag: 'B.L. Theraja / PGCB AE', tag: 'B.L. Theraja / PGCB AE', exp: 'Formula:\nK = [[2000|2200]] = [[10|11]] ⇒ 1 − K = [[1|11]]\nS_auto = [[S_2w|1 − K]] = [[20|1 / 11]] = ==220 kVA==' },
      { q: 'Why are autotransformers NOT used for 11 kV / 400 V public distribution networks?', options: ['Their efficiency is too low', 'Lack of electrical isolation between HV and LV poses severe shock/overvoltage hazard if the common winding opens', 'They cannot operate at 50 Hz', 'They require more copper than 2-winding transformers'], ans: 1, examTag: 'BCS Tech / BREB / DESCO', tag: 'BCS Tech / BREB / DESCO', exp: 'Concept:\nঅটোট্রান্সফরমারে কোনো গ্যালভানিক আইসোলেশন নেই; কমন ওয়াইন্ডিং ছিঁড়ে গেলে সম্পূর্ণ 11 kV সরাসরি গ্রাহকের 400 V লাইনে ঢুকে যাবে! তাই ==Lack of electrical isolation between HV and LV poses severe shock/overvoltage hazard if the common winding opens==।' },
      { q: 'A 20 kVA, 2000/200 V transformer has SC test readings on HV side: V_sc = 60 V, I_sc = 10 A, W_sc = 250 W. What is its equivalent resistance R_01 referred to the HV side?', options: ['6.0 Ω', '2.5 Ω', '0.25 Ω', '25 Ω'], ans: 1, examTag: 'NWPGCL / APSCL AE', tag: 'NWPGCL / APSCL AE', exp: 'Formula:\nR_01 = [[W_sc|I_sc^2]]\n\nStep 1:\nR_01 = [[250|10^2]] = [[250|100]] = ==2.5 Ω==' },
      { q: 'For a single-phase transformer with %R = 2% and %X = 4%, what is the approximate percentage voltage regulation at full load 0.8 power factor lagging?', options: ['4.0%', '3.2%', '0.8%', '4.47%'], ans: 0, examTag: 'BPDB / DPDC AE', tag: 'BPDB / DPDC AE', exp: 'Given Data:\n%R = 2%, %X = 4%, cos φ = 0.8 ⇒ sin φ = 0.6\n\nFormula:\n%VR = %R cos φ + %X sin φ\n\nStep 1:\n%VR = (2 × 0.8) + (4 × 0.6) = 1.6 + 2.4 = ==4.0%==' }
    ],
    written: [
      {
        q: 'With neat circuit diagrams, explain the Open-Circuit (OC) and Short-Circuit (SC) tests of a single-phase transformer. Clearly justify: (a) why OC test is performed on the LV side and SC test on the HV side, and (b) why copper loss is negligible in the OC test while core loss is negligible in the SC test.',
        marks: '10 Marks • BCS Technical EEE 200 Written / PGCB / BPDB AE',
        diagram: 'fig-xfmr-oc-sc',
        diagramCaption: 'Fig. 4.1: Standard Circuit Connections for OC Test (LV Side) & SC Test (HV Side)',
        framework: 'OC টেস্ট সার্কিট, পদ্ধতি ও নির্ণিত প্যারামিটার (P_i, R_0, X_m) → SC টেস্ট সার্কিট, পদ্ধতি ও প্যারামিটার (P_cu,fl, R_01, X_01) → LV বনাম HV সাইড নির্বাচনের যুক্তি → নগণ্য লসের গাণিতিক যুক্তি।',
        modelAnswer: `Part (a) — Open-Circuit (OC) Test (Refer to Fig. 4.1 Left):
• সংযোগ: HV ওয়াইন্ডিং খোলা রেখে LV ওয়াইন্ডিংয়ে একটি অটোট্রান্সফরমারের মাধ্যমে রেটেড ভোল্টেজ V_1 ও রেটেড ফ্রিকোয়েন্সি f প্রয়োগ করা হয়। অ্যামিটার (I_0), ভোল্টমিটার (V_1) এবং লো-পাওয়ার-ফ্যাক্টর (LPF) ওয়াটমিটার (W_0) যুক্ত থাকে।
• প্যারামিটার নির্ণয়:
  P_i = W_0  |  cos φ_0 = [[W_0|V_1 I_0]]  |  I_w = I_0 cos φ_0  |  I_m = I_0 sin φ_0
  R_0 = [[V_1|I_w]]  এবং  X_m = [[V_1|I_m]] (LV পাশে)।

Part (b) — Short-Circuit (SC) Test (Refer to Fig. 4.1 Right):
• সংযোগ: LV ওয়াইন্ডিং মোটা তামার তার দিয়ে শর্ট-সার্কিট করে HV পাশে মাত্র 5–10% রেটেড ভোল্টেজ (V_sc) এমনভাবে প্রয়োগ করা হয় যাতে রেটেড ফুল-লোড কারেন্ট (I_sc = I_1,rated) প্রবাহিত হয়।
• প্যারামিটার নির্ণয়:
  P_cu,fl = W_sc  |  Z_01 = [[V_sc|I_sc]]  |  R_01 = [[W_sc|I_sc^2]]  |  X_01 = √(Z_01^2 − R_01^2) (HV পাশে)।

Part (c) — Justification for Side Selection:
1. OC Test on LV Side: LV ভোল্টেজ কম হওয়ায় সাধারণ রেঞ্জের ভোল্টমিটার ও সাপ্লাই নিরাপদে পাওয়া যায় এবং I_0 তুলনামূলক বড় হওয়ায় অ্যামিটারে নিখুঁত রিডিং মেলে।
2. SC Test on HV Side: HV পাশে রেটেড কারেন্ট কম হওয়ায় কম রেঞ্জের অ্যামিটার ও অটোট্রান্সফরমার যথেষ্ট এবং 5–10% ভোল্টেজ সঠিকভাবে নিয়ন্ত্রণ করা সহজ হয়।

Part (d) — Justification for Negligible Losses:
• OC টেস্টে নো-লোড কারেন্ট I_0 রেটেড কারেন্টের মাত্র 2–5%, ফলে তাম্র লস I_0^2 R_1 ≈ (0.04)^2 = 0.16% — সম্পূর্ণ নগণ্য! তাই W_0 ≈ Core Loss (P_i)।
• SC টেস্টে প্রয়োগকৃত ভোল্টেজ V_sc রেটেড ভোল্টেজের মাত্র 5–10%, ফলে কোর লস (∝ V_sc^2) ≈ (0.05)^2 = 0.25% — সম্পূর্ণ নগণ্য! তাই W_sc ≈ Full-Load Copper Loss (P_cu,fl)।`
      },
      {
        q: 'Derive the mathematical condition for Maximum Efficiency of a single-phase transformer and obtain the expression for the kVA load at maximum efficiency. Also derive the power factor conditions for Zero Voltage Regulation and Maximum Voltage Regulation.',
        marks: '10 Marks • BCS Technical EEE Written / DESCO / DPDC AE',
        framework: 'দক্ষতা সমীকরণ η(x) → dη/dx = 0 থেকে x² P_cu,fl = P_i ও kVA_maxη প্রমাণ → %VR সমীকরণ থেকে Zero VR (tan φ = R/X leading) ও Max VR (tan φ = X/R lagging, %VR_max = %Z) প্রমাণ।',
        modelAnswer: `Part (a) — Condition for Maximum Efficiency:
ধরা যাক রেটেড লোড = S (VA), ভগ্নাংশিক লোড = x (যেখানে x = [[Load kVA|Rated kVA]]), কোর লস = P_i এবং ফুল-লোড তাম্র লস = P_cu,fl।
যেকোনো লোড x-এ দক্ষতা:
η = [[x S cos φ|x S cos φ + P_i + x^2 P_cu,fl]] = [[S cos φ|S cos φ + [[P_i|x]] + x P_cu,fl]]

Step 1 (সর্বোচ্চ দক্ষতার জন্য হরের অন্তরক শূন্য):
[[d|dx]] ([[P_i|x]] + x P_cu,fl) = 0
−[[P_i|x^2]] + P_cu,fl = 0
⇒ ==x^2 P_cu,fl = P_i==  (অর্থাৎ Variable Copper Loss = Constant Core Loss!)

Step 2 (সর্বোচ্চ দক্ষতার লোড ভগ্নাংশ ও kVA):
x_maxη = ==√([[P_i|P_cu,fl]])==
∴ kVA_maxη = ==kVA_rated × √([[P_i|P_cu,fl]])==  (Proved!)

Part (b) — Zero & Maximum Voltage Regulation Conditions:
ভোল্টেজ রেগুলেশনের সমীকরণ:
%VR = %R cos φ ± %X sin φ  (+ Lagging, − Leading)

1. Zero Voltage Regulation (Leading PF-এ):
%R cos φ − %X sin φ = 0
⇒ %X sin φ = %R cos φ
∴ ==tan φ = [[%R|%X]] = [[R_02|X_02]]==  (Leading PF)  (Proved!)

2. Maximum Voltage Regulation (Lagging PF-এ):
[[d(%VR)|dφ]] = −%R sin φ + %X cos φ = 0
⇒ %R sin φ = %X cos φ
∴ ==tan φ = [[%X|%R]] = [[X_02|R_02]]==  (Lagging PF)
এখানে sin φ = [[%X|%Z]] এবং cos φ = [[%R|%Z]] বসালে:
%VR_max = %R ([[%R|%Z]]) + %X ([[%X|%Z]]) = [[%R^2 + %X^2|%Z]] = ==%Z==  (Proved!)`
      },
      {
        q: 'Derive the expressions for copper weight saving and conductive vs inductive power transfer in a step-down autotransformer. State three major advantages and three disadvantages of an autotransformer over a two-winding transformer.',
        marks: '10 Marks • BCS Technical EEE Written / BUET / BREB AE',
        diagram: 'fig-auto-xfmr',
        diagramCaption: 'Fig. 4.2: Step-Down Autotransformer Winding Segments & Current Distribution',
        framework: 'সিরিজ (N_1−N_2, I_1) ও কমন (N_2, I_2−I_1) অংশের তামার ওজন অনুপাত W_auto/W_2w = 1−K প্রমাণ → তামা সাশ্রয় K × 100% → Conductive (K·S) বনাম Inductive ((1−K)·S) পাওয়ার প্রমাণ → ৩টি সুবিধা ও ৩টি অসুবিধা।',
        modelAnswer: `Part (a) — Derivation of Copper Saving (Refer to Fig. 4.2):
একটি স্টেপ-ডাউন অটোট্রান্সফরমারে V_1 = V_H, V_2 = V_L, এবং K = [[V_2|V_1]] = [[N_2|N_1]] = [[I_1|I_2]] < 1।
• উপরের সিরিজ অংশে: টার্ন = (N_1 − N_2), কারেন্ট = I_1
• নিচের কমন অংশে: টার্ন = N_2, কারেন্ট = (I_2 − I_1)

তামার ওজন (টার্ন সংখ্যা × প্রস্থচ্ছেদ অর্থাৎ কারেন্ট)-এর সমানুপাতিক:
W_auto ∝ (N_1 − N_2) I_1 + N_2 (I_2 − I_1)
W_2w ∝ N_1 I_1 + N_2 I_2

অনুপাত নিয়ে (যেহেতু N_1 I_1 = N_2 I_2):
[[W_auto|W_2w]] = [[(N_1 − N_2) I_1 + N_2 (I_2 − I_1)|N_1 I_1 + N_2 I_2]]
= [[N_1 I_1 − N_2 I_1 + N_2 I_2 − N_2 I_1|2 N_1 I_1]]
= [[2 N_1 I_1 − 2 N_2 I_1|2 N_1 I_1]] = 1 − [[N_2|N_1]] = ==1 − K==  (Proved!)
∴ তামা সাশ্রয় (Copper Saving) = W_2w − W_auto = ==K × W_2w==  (বা ==K × 100%==)।

Part (b) — Conductive vs Inductive Power Transfer:
মোট আউটপুট পাওয়ার: S_auto = V_2 I_2
চৌম্বক আবেশে (কমন ওয়াইন্ডিংয়ে) রূপান্তরিত পাওয়ার:
P_ind = V_2 (I_2 − I_1) = V_2 I_2 (1 − [[I_1|I_2]]) = ==(1 − K) × S_auto==
সরাসরি বৈদ্যুতিক পরিবহনে প্রেরিত পাওয়ার:
P_cond = S_auto − P_ind = S_auto − (1 − K) S_auto = ==K × S_auto==  (Proved!)

Part (c) — Three Advantages & Three Disadvantages:
• সুবিধা: (১) K → 1 হলে বিপুল তামা, কোর ও ওজন সাশ্রয়; (২) কম লস হওয়ায় উচ্চতর দক্ষতা; (৩) কম লিকেজ রিঅ্যাক্ট্যান্সের কারণে উন্নততর ভোল্টেজ রেগুলেশন।
• অসুবিধা: (১) HV ও LV-র মাঝে কোনো Electrical Isolation না থাকায় কমন ওয়াইন্ডিং ওপেন হলে মারাত্মক নিরাপত্তা ঝুঁকি (তাই 11 kV/400 V ডিস্ট্রিবিউশনে নিষিদ্ধ); (২) কম ইম্পিড্যান্সের কারণে শর্ট-সার্কিট ফল্ট কারেন্ট অনেক বেশি; (৩) K খুব ছোট হলে (বড় ভোল্টেজ অনুপাত) তামা সাশ্রয় নগণ্য হয়ে পড়ে।`
      },
      {
        q: 'Two single-phase transformers A and B of equal voltage ratios operate in parallel to supply a total load of 100 kVA at 0.8 power factor lagging. Their equivalent impedances referred to the secondary side are Z_A = (1 + j3) Ω and Z_B = (2 + j2) Ω. Calculate the kVA load, active power (kW), and operating power factor of each transformer.',
        marks: '10 Marks • BUET / PGCB / APSCL AE Written',
        framework: 'Z_A, Z_B ও Z_A + Z_B-এর পোলার রূপ নির্ণয় → কারেন্ট ডিভাইডার রূপে S_A ও S_B-এর মান এবং ফেজ অ্যাঙ্গেল নির্ণয় → প্রতিটি ট্রান্সফরমারের kVA, cos φ ও kW হিসাব → মোট kW (80 kW) ও kVAR (60 kVAR) ব্যালেন্স যাচাই।',
        modelAnswer: `Given Data:
Total Load: S_L = 100 kVA at cos φ_L = 0.8 lagging (φ_L = 36.87°, sin φ_L = 0.6)
⇒ Total Active Power P_L = 100 × 0.8 = 80 kW; Reactive Power Q_L = 100 × 0.6 = 60 kVAR
Z_A = 1 + j3 Ω  |  Z_B = 2 + j2 Ω

Step 1 (Z_A, Z_B এবং Z_A + Z_B-কে পোলার ফর্মে রূপান্তর):
Z_A = 1 + j3 ⇒ |Z_A| = √(1^2 + 3^2) = √10 = 3.1623 Ω, ∠Z_A = tan^-1(3/1) = 71.565°
⇒ Z_A = 3.1623 ∠71.565° Ω

Z_B = 2 + j2 ⇒ |Z_B| = √(2^2 + 2^2) = √8 = 2.8284 Ω, ∠Z_B = tan^-1(2/2) = 45.00°
⇒ Z_B = 2.8284 ∠45.00° Ω

Z_A + Z_B = (1 + 2) + j(3 + 2) = 3 + j5 Ω
|Z_A + Z_B| = √(3^2 + 5^2) = √34 = 5.8310 Ω, ∠(Z_A + Z_B) = tan^-1(5/3) = 59.036°
⇒ Z_A + Z_B = 5.8310 ∠59.036° Ω

Step 2 (Transformer A-এর লোড kVA ও পাওয়ার ফ্যাক্টর নির্ণয়):
লোড কারেন্টের ফেজ অ্যাঙ্গেল নিয়ে (V_2 রেফারেন্স ∠0°, I_L ∠−36.870°):
I_A / I_L = [[Z_B|Z_A + Z_B]] = [[2.8284 ∠45.00°|5.8310 ∠59.036°]] = 0.48507 ∠−14.036°
∴ S_A magnitude = 100 × 0.48507 = ==48.51 kVA==
Phase angle of I_A = −36.870° + (−14.036°) = −50.906° ⇒ φ_A = 50.91° lagging
Power Factor: cos φ_A = cos(50.906°) = ==0.6306 lagging==
Active Power: P_A = 48.507 × 0.6306 = ==30.59 kW== (Q_A = 48.507 × sin 50.906° = 37.65 kVAR)

Step 3 (Transformer B-এর লোড kVA ও পাওয়ার ফ্যাক্টর নির্ণয়):
I_B / I_L = [[Z_A|Z_A + Z_B]] = [[3.1623 ∠71.565°|5.8310 ∠59.036°]] = 0.54233 ∠+12.529°
∴ S_B magnitude = 100 × 0.54233 = ==54.23 kVA==
Phase angle of I_B = −36.870° + 12.529° = −24.341° ⇒ φ_B = 24.34° lagging
Power Factor: cos φ_B = cos(24.341°) = ==0.9111 lagging==
Active Power: P_B = 54.233 × 0.9111 = ==49.41 kW== (Q_B = 54.233 × sin 24.341° = 22.35 kVAR)

Step 4 (Power Balance যাচাই):
P_A + P_B = 30.59 + 49.41 = ==80.00 kW== = P_L ✓
Q_A + Q_B = 37.65 + 22.35 = ==60.00 kVAR== = Q_L ✓
(লক্ষ করুন: X/R অনুপাত ভিন্ন হওয়ায় S_A + S_B = 48.51 + 54.23 = 102.74 kVA > 100 kVA!)

Answer: Transformer A: ==48.51 kVA== at ==0.6306 lag== (==30.59 kW==)  |  Transformer B: ==54.23 kVA== at ==0.9111 lag== (==49.41 kW==)`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
