// 🗼 Power Systems & Switchgear Protection — Part 1 (Chapters 1–4 | BCS Technical EEE 200 Written Paper II + PGCB / BPDB / DESCO / DPDC / NESCO / WZPDCL / BREB / EGCB / NWPGCL / APSCL / BUET AE)
// Reference: V.K. Mehta & Rohit Mehta (Principles of Power System), Hadi Saadat (Power System Analysis), C.L. Wadhwa (Electrical Power Systems), B.L. Theraja (Vol. III)

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: Power Generation, Load Curves, Plant Factors, Economic Dispatch & Tariffs
  // =========================================================================
  {
    id: 'eee-ps-ch1-generation-economics',
    title: 'Chapter 1: Power Generation, Load Curves, Plant Factors, Economic Dispatch & Tariffs',
    textbook: 'V.K. Mehta (Ch. 1–5) • Hadi Saadat (Ch. 7) • C.L. Wadhwa (Ch. 15–17) • BCS Technical EEE 200 Written & Power Sector AE',
    basicsBn: 'পাওয়ার সিস্টেমের (Power System) প্রথম ও মৌলিক ধাপ হলো সাশ্রয়ী ও নিরবচ্ছিন্ন বিদ্যুৎ উৎপাদন (Power Generation) এবং পরিবর্তিত চাহিদার (Variable Load) সাথে তাল মিলিয়ে প্ল্যান্টগুলোর অর্থনৈতিক পরিচালনা। BCS Technical EEE 200 Written Paper II এবং PGCB, BPDB, EGCB, NWPGCL, APSCL, DESCO, DPDC, NESCO, WZPDCL ও BREB Assistant Engineer নিয়োগ পরীক্ষায় Load Curve ও Load Duration Curve, Demand Factor, Load Factor (LF), Diversity Factor (DF > 1), Plant Capacity Factor (PCF), Plant Use Factor (PUF), Economic Load Dispatch (Equal Incremental Fuel Cost ও Penalty Factor), Two-Part Tariff এবং Depreciation (Straight-Line বনাম Sinking Fund) থেকে প্রতি বছরই সরাসরি ১০–২৫ নম্বরের গাণিতিক ও তাত্ত্বিক প্রশ্ন আসে। বাংলাদেশের জাতীয় গ্রিডে Combined Cycle Gas Turbine (CCGT, দক্ষতা ৫৫–৬০%), Payra/Rampal/Matarbari Ultra-Supercritical কয়লাভিত্তিক বিদ্যুৎকেন্দ্র (~৪০–৪২%), Rooppur পারমাণবিক বিদ্যুৎকেন্দ্র (VVER-1200, ২×১২০০ MW) এবং Kaptai জলবিদ্যুৎ কেন্দ্র (২৩০ MW)-এর বেস লোড ও পিক লোড সমন্বয় বোঝা একজন পাওয়ার ইঞ্জিনিয়ারের জন্য অপরিহার্য। এই অধ্যায়ে V.K. Mehta, Hadi Saadat ও C.L. Wadhwa-এর সব গুরুত্বপূর্ণ সূত্র, ডেরিভেশন ও ধাপে ধাপে গাণিতিক সমাধান বাংলা-ইংরেজি হাইব্রিড ফরম্যাটে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Power Plant Types, Thermal Efficiencies & Bangladesh National Grid Fleet',
        body: 'বিদ্যুৎ উৎপাদনের প্রাথমিক জ্বালানি ও থার্মোডাইনামিক সাইকেলের ওপর ভিত্তি করে পাওয়ার প্ল্যান্টগুলোকে বিভিন্ন শ্রেণিতে ভাগ করা হয়। প্রতিটি প্ল্যান্টের দক্ষতা (Overall Efficiency), ক্যাপিটাল কস্ট ও অপারেটিং কস্ট থেকে পাওয়ার সেক্টর পরীক্ষায় সরাসরি প্রশ্ন আসে।',
        bullets: [
          'Combined Cycle Gas Turbine (CCGT — বাংলাদেশের প্রধান ফ্লিট): Brayton Cycle (Gas Turbine) এবং Rankine Cycle (Steam Turbine via HRSG — Heat Recovery Steam Generator)-এর সমন্বয়ে গঠিত। এর সামগ্রিক দক্ষতা সর্বোচ্চ **55%–60%** (Bibiyana, Meghnaghat, Sirajganj, Ashuganj, Haripur CCGT প্ল্যান্ট)। তুলনামূলক কম CO₂ নির্গমন ও দ্রুত রেসপন্স এর প্রধান সুবিধা।',
          'Ultra-Supercritical (USC) Coal Thermal Plant: বয়লারের চাপ ও তাপমাত্রা পানির ক্রিটিক্যাল পয়েন্টের (221.2 bar, 374°C) অনেক ওপরে (> 250 bar, ~600°C) রেখে Rankine সাইকেলে চালানো হয়। সাধারণ সাব-ক্রিটিক্যাল কয়লা প্ল্যান্টের দক্ষতা 30–35% হলেও USC প্ল্যান্টের দক্ষতা **40%–42%** (বাংলাদেশের Payra 1320 MW, Rampal 1320 MW, Matarbari 1200 MW)।',
          'Nuclear Power Plant (Rooppur VVER-1200): ইউরেনিয়াম-235 (U-235) ফিশন বিক্রিয়ার তাপে বাষ্প তৈরি করে স্টিম টারবাইন চালানো হয়। বাংলাদেশের রূপপুর পারমাণবিক কেন্দ্রে রাশিয়ার Gen-III+ **VVER-1200** রিঅ্যাক্টরের **2 × 1200 MW = 2400 MW** ইউনিট রয়েছে। এর তাপীয় দক্ষতা ~**33%–35%**, ফুয়েল কস্ট অত্যন্ত কম কিন্তু ক্যাপিটাল কস্ট সর্বোচ্চ; তাই এটি আদর্শ Base Load প্ল্যান্ট।',
          'Hydroelectric Power Plant (Kaptai 230 MW): জলাধারের স্থিতিশক্তিকে টারবাইনের মাধ্যমে তড়িৎ শক্তিতে রূপান্তর করে। উৎপন্ন ক্ষমতার সূত্র: P = [[ρ g Q H η|1000]] = ==9.81 Q H η== kW (যেখানে Q = পানি প্রবাহ m³/s, H = কার্যকর হেড m, η = সামগ্রিক দক্ষতা ~80–90%)। এর রানিং কস্ট শূন্যের কাছাকাছি এবং স্টার্ট-আপ সময় মাত্র কয়েক মিনিট।',
          'Open-Cycle Gas Turbine (OCGT) & HFO/Diesel Engine Plants: শুধু Brayton সাইকেল বা IC ইঞ্জিন ব্যবহার করায় OCGT-র দক্ষতা কম (**30%–35%**), কিন্তু ক্যাপিটাল কস্ট কম এবং 5–15 মিনিটে ফুল লোডে উঠতে পারে। তাই এগুলো **Peak Load ও Emergency/Black-Start** প্ল্যান্ট হিসেবে ব্যবহৃত হয়।',
          'Renewable Plants (Solar PV & Wind): জ্বালানি খরচ শূন্য ও পরিবেশবান্ধব হলেও এগুলো Intermittent (অনিয়মিত) এবং Capacity Factor কম (Solar PV বাংলাদেশে ~16–20%, Wind ~25–35%)। গ্রিড স্ট্যাবিলিটির জন্য এদের সাথে ব্যাটারি এনার্জি স্টোরেজ (BESS) বা দ্রুত স্পিনিং রিজার্ভ প্রয়োজন হয়।'
        ]
      },
      {
        heading: 'Base Load vs Peak Load Power Plants & Economic Plant Scheduling',
        body: 'দিন ও ঋতুভেদে বিদ্যুতের চাহিদা সার্বক্ষণিক ওঠানামা করে। একটি মাত্র ধরনের প্ল্যান্ট দিয়ে পুরো লোড কার্ভ সরবরাহ করলে প্রতি ইউনিট খরচ অনেক বেড়ে যায়; তাই লোডকে Base Load এবং Peak Load ভাগে ভাগ করে ভিন্ন প্ল্যান্ট চালানো হয়।',
        bullets: [
          'Base Load (ভিত্তি লোড): ২৪ ঘণ্টা নিরবচ্ছিন্নভাবে বিদ্যমান তুলনামূলক স্থির ও সর্বনিম্ন লোড অংশকে Base Load বলে। এতে প্ল্যান্ট উচ্চ Load Factor (70%–90%) নিয়ে সারা বছর চলে।',
          'Base Load প্ল্যান্টের বৈশিষ্ট্য: উচ্চ ক্যাপিটাল কস্ট (Fixed Cost) কিন্তু **অত্যন্ত কম জ্বালানি/রানিং কস্ট**। উদাহরণ: **Nuclear (Rooppur), Run-of-River Hydro, Ultra-Supercritical Coal (Payra/Matarbari) ও High-Efficiency CCGT**।',
          'Peak Load (শীর্ষ লোড): দিনের নির্দিষ্ট অল্প সময়ে (বাংলাদেশে সাধারণত সন্ধ্যা ৬টা থেকে রাত ১১টা — ইভিনিং পিক) হঠাৎ বেড়ে যাওয়া লোড অংশ। এর Load Factor কম (15%–30%)।',
          'Peak Load প্ল্যান্টের বৈশিষ্ট্য: **কম ক্যাপিটাল কস্ট**, দ্রুত স্টার্ট-আপ ও শাট-ডাউন ক্ষমতা, কিন্তু তুলনামূলক **উচ্চ রানিং/জ্বালানি কস্ট**। উদাহরণ: **OCGT, HFO/Diesel Engine, Storage Hydro এবং Pumped-Storage Hydro**।',
          'Pumped-Storage Hydro-এর দ্বৈত ভূমিকা: অফ-পিক সময়ে (মধ্যরাত) সস্তা বেস-লোড বিদ্যুৎ দিয়ে নিচের জলাধার থেকে ওপরে পানি পাম্প করে জমা রাখা হয় এবং পিক আওয়ারে সেই পানি ছেড়ে বিদ্যুৎ উৎপাদন করা হয় (Round-trip efficiency ~70%–80%)।',
          'Merit Order Dispatch: ন্যাশনাল লোড ডেসপ্যাচ সেন্টার (NLDC, Rampura, PGCB) সর্বনিম্ন প্রান্তিক জ্বালানি খরচের (Marginal Fuel Cost) ক্রমানুসারে প্ল্যান্ট অন-লাইন করে — প্রথমে Hydro/Nuclear/Solar, তারপর CCGT ও Coal, এবং সর্বশেষে পিক আওয়ারে OCGT ও HFO/HSD।'
        ]
      },
      {
        heading: 'Chronological Load Curve, Load Duration Curve (LDC) & Integrated Load Curve',
        diagram: 'fig-ps-load-curve',
        body: 'সময়ের সাথে বৈদ্যুতিক লোডের পরিবর্তনকে লেখচিত্রের মাধ্যমে প্রকাশ করলে প্ল্যান্টের সাইজ, ইউনিট সংখ্যা, অপারেটিং শিডিউল এবং মোট উৎপাদিত এনার্জি নির্ভুলভাবে নির্ণয় করা যায়।',
        bullets: [
          'Chronological Load Curve (দৈনিক/মাসিক/বার্ষিক লোড কার্ভ): X-অক্ষে কালানুক্রমিক সময় (0–24 ঘণ্টা বা 0–8760 ঘণ্টা) এবং Y-অক্ষে লোড (kW বা MW) প্লট করা হয়। এটি কখন পিক লোড ও কখন অফ-পিক লোড ঘটছে তা স্পষ্টভাবে দেখায়।',
          'লোড কার্ভের নিচের ক্ষেত্রফল (Area under Load Curve): যেকোনো সময়ের ব্যবধানে লোড কার্ভের নিচের মোট ক্ষেত্রফল ঐ সময়ে উৎপাদিত **মোট বৈদ্যুতিক শক্তি (Total Energy in kWh বা MWh)** নির্দেশ করে: E = ∫ P(t) dt।',
          'গড় লোড ও লোড ফ্যাক্টর নির্ণয়: দৈনিক লোড কার্ভের ক্ষেত্রফলকে 24 ঘণ্টা দিয়ে ভাগ করলে **Average Load** পাওয়া যায়, এবং Average Load-কে কার্ভের সর্বোচ্চ বিন্দু (Maximum Demand) দিয়ে ভাগ করলে **Load Factor** পাওয়া যায়।',
          'Load Duration Curve (LDC): ক্রনোলজিক্যাল লোড কার্ভের প্রতিটি লোডের মানকে কালানুক্রম বাদ দিয়ে **বড় থেকে ছোট ক্রমে (Descending Order)** সাজিয়ে X-অক্ষে সময়কাল (Duration) এবং Y-অক্ষে লোড প্লট করলে LDC পাওয়া যায়।',
          'LDC-এর বিশেষ বৈশিষ্ট্য: LDC-এর নিচের ক্ষেত্রফল ক্রনোলজিক্যাল লোড কার্ভের নিচের ক্ষেত্রফলের **সম্পূর্ণ সমান** (= মোট kWh এনার্জি)। LDC থেকে সরাসরি জানা যায় কোনো নির্দিষ্ট লোড বছরে কত ঘণ্টা ধরে ছিল — যা Base Load ও Peak Load প্ল্যান্টের ক্যাপাসিটি নির্ধারণে ব্যবহৃত হয়।',
          'Integrated Load Duration Curve (Mass Curve): X-অক্ষে ক্রমযোজিত kWh এনার্জি এবং Y-অক্ষে লোড (MW) প্লট করা হয়; যেকোনো লোড লেভেলের নিচে কত kWh এনার্জি উৎপন্ন হচ্ছে তা সরাসরি পড়া যায়।'
        ]
      },
      {
        heading: 'Power System Factors: Demand Factor, LF, Diversity Factor (DF > 1), PCF & PUF',
        body: 'BCS Written এবং PGCB/BPDB/DESCO AE পরীক্ষায় সবচেয়ে বেশি গাণিতিক সমস্যা ও কনসেপচুয়াল MCQ আসে পাওয়ার সিস্টেমের বিভিন্ন ফ্যাক্টর ও তাদের পারস্পরিক সম্পর্ক থেকে।',
        bullets: [
          'Demand Factor: কোনো সিস্টেমের Maximum Demand এবং Total Connected Load-এর অনুপাত। Demand Factor = [[Maximum Demand|Connected Load]]। যেহেতু সব যন্ত্রপাতি একসাথে কখনো পূর্ণ লোডে চলে না, তাই এর মান সর্বদা **≤ 1** হয়। কম Demand Factor মানে ছোট ট্রান্সফরমার ও ফিডার ক্যাপাসিটি যথেষ্ট।',
          'Load Factor (LF): নির্দিষ্ট সময়ে গড় লোড ও সর্বোচ্চ চাহিদার অনুপাত: LF = [[Average Load|Maximum Demand]] = [[Units Generated (kWh)|Max Demand × T]]। এর মান সর্বদা **≤ 1**। উচ্চ LF মানে প্ল্যান্টটি বেশি সময় ধরে পূর্ণ ক্ষমতার কাছাকাছি চলছে → স্থির খরচ বেশি ইউনিটে ভাগ হয়ে **প্রতি kWh উৎপাদন ব্যয় কমে যায়**!',
          'Diversity Factor (DF): পৃথক পৃথক গ্রাহক বা ফিডারের নিজ নিজ সর্বোচ্চ চাহিদার যোগফল এবং পুরো সিস্টেমের একত্রে (Coincident) সর্বোচ্চ চাহিদার অনুপাত: DF = [[Σ Individual Max Demands|Coincident Maximum Demand]]। সব গ্রাহকের পিক এক সময়ে ঘটে না বলে DF সর্বদা **> 1**! **উচ্চ DF অত্যন্ত সুবিধাজনক** কারণ এতে মোট প্ল্যান্ট ক্যাপাসিটি ও প্রতি ইউনিট খরচ কমে। Coincidence Factor = [[1|DF]] < 1।',
          'Plant Capacity Factor (PCF): নির্দিষ্ট সময়ে গড় লোড এবং প্ল্যান্টের ইনস্টলড ক্যাপাসিটির অনুপাত: PCF = [[Average Demand|Plant Capacity]] = [[Actual Energy Produced|Max Possible Energy]]। এর সাথে LF-এর অত্যন্ত গুরুত্বপূর্ণ সম্পর্ক: PCF = LF × [[Max Demand|Plant Capacity]]।',
          'Reserve Capacity (রিজার্ভ ক্যাপাসিটি): প্ল্যান্টের ইনস্টলড ক্যাপাসিটি এবং ম্যাক্সিমাম ডিমান্ডের পার্থক্য: Reserve Capacity = Plant Capacity − Max Demand = Plant Capacity × (1 − [[PCF|LF]])। মনে রাখবে: যদি Max Demand = Plant Capacity হয়, তবে Reserve = 0 এবং PCF = LF!',
          'Plant Use Factor (PUF): প্রকৃতপক্ষে উৎপাদিত এনার্জি এবং প্ল্যান্টটি **যত ঘণ্টা চালু ছিল** (Operating Hours) সেই সময়ের সর্বোচ্চ সম্ভাব্য এনার্জির অনুপাত: PUF = [[Station Output (kWh)|Plant Capacity × Hours Actually in Use]]। যেহেতু Operating Hours ≤ Total Hours (8760), তাই সর্বদা **PUF ≥ PCF** হয়।'
        ]
      },
      {
        heading: 'Economic Load Dispatch (ELD) — Equal Incremental Cost & Loss Penalty Factor',
        body: 'একটি পাওয়ার সিস্টেমে একাধিক জেনারেটিং ইউনিট সমান্তরালে চলার সময় মোট চাহিদা P_D পূরণের জন্য কোন ইউনিট কত MW উৎপাদন করলে মোট জ্বালানি খরচ সর্বনিম্ন হবে — তা নির্ণয় করাই Economic Load Dispatch (ELD)।',
        bullets: [
          'জ্বালানি খরচ ফাংশন (Quadratic Fuel Cost Curve): প্রতিটি থার্মাল ইউনিটের প্রতি ঘণ্টার জ্বালানি খরচ একটি দ্বিঘাত ফাংশন: C_i(P_i) = a_i P_i^2 + b_i P_i + c_i (Tk/hr)। এর প্রথম অন্তরজ হলো **Incremental Fuel Cost (IC)**: [[dC_i|dP_i]] = 2 a_i P_i + b_i (Tk/MWh)।',
          'Lossless ELD-এর মূল শর্ত (Lagrange Multiplier Method): মোট খরচ C_T = Σ C_i(P_i) সর্বনিম্ন করতে হবে শর্ত Σ P_i = P_D সাপেক্ষে। Lagrange ফাংশন L = Σ C_i(P_i) + λ(P_D − Σ P_i)-কে প্রতিটি P_i-এর সাপেক্ষে অন্তরীকরণ করে শূন্য ধরলে পাই: ==[[dC_1|dP_1]] = [[dC_2|dP_2]] = ... = [[dC_n|dP_n]] = λ==।',
          'ভৌত তাৎপর্য: সর্বনিম্ন খরচে অপারেশনের জন্য সব সক্রিয় জেনারেটরের **প্রান্তিক জ্বালানি খরচ (Incremental Fuel Cost) সমান (= λ)** হতে হবে — তাদের মোট গড় খরচ (Average Cost) সমান হওয়া জরুরি নয়! λ-কে বলা হয় System Incremental Cost (Tk/MWh)।',
          'Generator Inequality Limits: বাস্তবে প্রতিটি ইউনিটের সীমা আছে: P_i(min) ≤ P_i ≤ P_i(max)। কোনো ইউনিট তার P_max-এ পৌঁছালে সেটি P_max-এ স্থির থাকে ([[dC_i|dP_i]] < λ) এবং বাকি ইউনিটগুলো অবশিষ্ট লোড সমান λ-তে ভাগ করে নেয়।',
          'ট্রান্সমিশন লসসহ ELD (Coordination Equation): দীর্ঘ ট্রান্সমিশন লাইনের লস P_L = Σ Σ P_i B_ij P_j (Kron’s B-coefficient formula) বিবেচনা করলে শর্ত দাঁড়ায়: ==L_i [[dC_i|dP_i]] = λ==, যেখানে **Penalty Factor** L_i = ==[[1|1 − ∂P_L/∂P_i]]==।',
          'Penalty Factor-এর তাৎপর্য: যে প্ল্যান্ট লোড সেন্টার থেকে দূরে (বেশি লাইন লস, ∂P_L/∂P_i > 0), তার Penalty Factor L_i > 1; ফলে অর্থনৈতিক ডেসপ্যাচে দূরবর্তী প্ল্যান্টকে কম লোড এবং লোড সেন্টারের কাছাকাছি প্ল্যান্টকে (L_i ≈ 1) তুলনামূলক বেশি লোড দেওয়া হয়।'
        ]
      },
      {
        heading: 'Electricity Tariffs (Two-Part Hopkinson) & Depreciation Methods (Straight-Line vs Sinking Fund)',
        body: 'উৎপাদন, সঞ্চালন ও বিতরণ ব্যয় ন্যায্যভাবে গ্রাহকের কাছ থেকে আদায় করার হারকে Tariff এবং সময়ের সাথে যন্ত্রপাতির মূল্যহ্রাস পুষিয়ে নেওয়ার সঞ্চয় পদ্ধতিকে Depreciation বলে।',
        bullets: [
          'খরচের তিন উপাদান (Three-Part Cost): বিদ্যুৎ সরবরাহের মোট বার্ষিক ব্যয় C = A + B·kW + D·kWh — যেখানে A = Semi-fixed/Customer cost (মিটার, বিলিং), B·kW = Fixed cost (সর্বোচ্চ চাহিদা অনুযায়ী প্ল্যান্ট/সাবস্টেশন ক্যাপাসিটি), এবং D·kWh = Running cost (জ্বালানি ও তেল)।',
          'Two-Part Tariff (Hopkinson Demand Rate): সবচেয়ে প্রচলিত শিল্প ও বাণিজ্যিক ট্যারিফ: Total Bill = ==a × kW_max + b × kWh==। প্রতি ইউনিট গড় খরচ = [[a|8760 × LF]] + b। এতে লোড ফ্যাক্টর বাড়লে প্রতি ইউনিট খরচ কমে; তবে গ্রাহক শূন্য এনার্জি ব্যবহার করলেও ফিক্সড চার্জ (a × kW_max) দিতে হয়।',
          'Block Meter Rate & Power Factor Tariff: আবাসিক গ্রাহকদের (DESCO/DPDC/BREB) জন্য প্রথম স্ল্যাব কম দামে ও পরবর্তী স্ল্যাবে ভিন্ন হারে Block Meter Tariff ব্যবহৃত হয়। শিল্প গ্রাহকদের জন্য kVA Maximum Demand Tariff বা Power Factor Penalty (PF < 0.90 হলে জরিমানা) প্রয়োগ করা হয়।',
          'Straight-Line Depreciation Method: প্রতি বছর একটি সমান অঙ্কের মূল্যহ্রাস ধরা হয়: D = ==[[P − S|n]]== (যেখানে P = প্রাথমিক মূলধন, S = Salvage Value বা অবশিষ্ট মূল্য, n = আয়ুষ্কাল বছর)। এটি অত্যন্ত সরল, তবে সঞ্চিত অর্থের সুদ (Compound Interest) বিবেচনা করে না।',
          'Diminishing Value Method: প্রতি বছর অবশিষ্ট বুক ভ্যালুর একটি নির্দিষ্ট শতকরা হার x বাদ দেওয়া হয়: x = 1 − ([[S|P]])^(1/n)। প্রথম দিকের বছরগুলোতে ডেপ্রিসিয়েশন বেশি এবং শেষের দিকে কম হয়।',
          'Sinking Fund Depreciation Method (পাওয়ার সেক্টরে সর্বাধিক প্রচলিত): প্রতি বছর একটি স্থির অঙ্ক q এমনভাবে চক্রবৃদ্ধি সুদের হারে (r) জমা রাখা হয় যাতে n বছর পর সুদে-আসলে মোট অর্থ (P − S)-এর সমান হয়: q = ==[[(P − S) r|(1 + r)^n − 1]]==। চক্রবৃদ্ধি সুদের কারণে এতে বার্ষিক কিস্তি Straight-Line পদ্ধতির চেয়ে **অনেক কম** হয়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Comparison of Major Power Plant Types (Bangladesh National Grid Reference)',
        headers: ['Plant Type', 'Typical Efficiency', 'Capital Cost', 'Running Cost', 'Start-up Time', 'Role & Bangladesh Example'],
        rows: [
          ['Combined Cycle (CCGT)', '55%–60%', 'Moderate', 'Low–Moderate', '30–60 min', 'Base / Intermediate — Bibiyana, Meghnaghat, Sirajganj'],
          ['Ultra-Supercritical Coal', '40%–42%', 'High', 'Low', '4–8 hrs', 'Base Load — Payra 1320 MW, Rampal, Matarbari'],
          ['Subcritical Coal Thermal', '30%–35%', 'High', 'Low', '6–10 hrs', 'Base Load — Barapukuria Thermal Power Station'],
          ['Nuclear (PWR / VVER-1200)', '33%–35%', 'Very High', 'Very Low', 'Days (slow)', 'Strict Base Load — Rooppur 2×1200 MW'],
          ['Hydroelectric (Storage)', '80%–90%', 'Very High', 'Negligible', '2–5 min', 'Base / Peak — Kaptai Karnafuli 230 MW'],
          ['Pumped-Storage Hydro', '70%–80% (cycle)', 'High', 'Low (off-peak)', '1–3 min', 'Peak Shaving & Grid Frequency Regulation'],
          ['Open-Cycle Gas (OCGT)', '30%–35%', 'Low', 'High', '5–15 min', 'Peak Load & Black-Start — Peaking Stations'],
          ['HFO / Diesel Reciprocating', '38%–45%', 'Low', 'Very High', '2–5 min', 'Peak Load & Emergency — Rental/IPP HFO Plants'],
          ['Solar PV Utility Scale', '18%–22% (panel)', 'Moderate', 'Near Zero', 'Instant (sun)', 'Daytime Must-Run — Teesta 200 MW, Mongla Solar']
        ]
      },
      {
        title: 'Power System Load & Plant Factors Master Reference Table',
        headers: ['Factor / Term', 'Mathematical Definition', 'Value Range', 'Desirable Value', 'Key Impact on Economics / Design'],
        rows: [
          ['Connected Load', 'Sum of continuous ratings of all connected loads', '> 0 kW', 'N/A', 'Determines consumer service connection rating'],
          ['Maximum Demand (MD)', 'Greatest demand during a specified interval (15–30 min)', '≤ Connected Load', 'Lower for same kWh', 'Determines required plant & substation capacity'],
          ['Demand Factor', 'Maximum Demand / Connected Load', '0 < value ≤ 1', 'Lower', 'Lower demand factor reduces transformer & feeder size'],
          ['Load Factor (LF)', 'Average Load / Maximum Demand', '0 < LF ≤ 1', 'Higher (→ 1)', 'Higher LF spreads fixed cost over more kWh → lower unit cost'],
          ['Diversity Factor (DF)', 'Sum of Individual MDs / Coincident System MD', 'Always > 1', 'Higher', 'Higher DF lowers total plant capacity & cost per kWh'],
          ['Coincidence Factor (CF)', '1 / Diversity Factor = Coincident MD / Sum of MDs', '0 < CF < 1', 'Lower', 'Inverse of DF; used in distribution transformer sizing'],
          ['Plant Capacity Factor (PCF)', 'Average Demand / Installed Plant Capacity', '0 < PCF ≤ LF', 'Higher', 'Equals LF when Reserve Capacity = 0 (MD = Capacity)'],
          ['Plant Use Factor (PUF)', 'Actual kWh / (Plant Capacity × Hours Operated)', 'PCF ≤ PUF ≤ 1', 'Higher', 'Measures how heavily the plant is loaded while running'],
          ['Utilization Factor', 'Maximum Demand / Plant Rated Capacity', '0 < UF ≤ 1', 'High (with margin)', 'Note: PCF = Load Factor × Utilization Factor']
        ]
      },
      {
        title: 'Electricity Tariffs & Depreciation Methods Comparison',
        headers: ['Tariff / Method', 'Mathematical Structure', 'Target Consumer / Use', 'Key Advantage', 'Main Limitation / Exam Point'],
        rows: [
          ['Simple (Flat) Rate', 'Fixed rate per kWh (c × kWh)', 'Small lighting (legacy)', 'Very easy to understand', 'Does not encourage higher LF; ignores MD cost'],
          ['Flat Demand Rate', 'Fixed charge per kW / lamp only', 'Street lighting, signboards', 'No energy meter required', 'Encourages wastage of electricity'],
          ['Block Meter Rate', 'Decreasing/increasing rates per kWh block', 'Residential (DESCO/DPDC/BREB)', 'Fair across consumption tiers', 'No direct MD or PF charge for small homes'],
          ['Two-Part (Hopkinson)', 'a × kW_max + b × kWh', 'Medium/Large Industrial', 'Reflects fixed & running costs', 'Must pay fixed charge even at zero kWh'],
          ['Maximum Demand Tariff', 'Similar to Two-Part with MD meter', 'Bulk HT Consumers (11/33 kV)', 'Exact MD measurement', 'Unsuitable for small domestic consumers'],
          ['Power Factor Tariff', 'kVA MD rate or kWh + PF penalty', 'Industrial inductive loads', 'Penalizes low PF (< 0.90)', 'Encourages capacitor bank installation'],
          ['Three-Part (Doherty)', 'a × kW + b × kWh + c (fixed)', 'Very large bulk consumers', 'Covers customer, fixed & fuel cost', 'More complex billing structure'],
          ['Straight-Line Deprec.', 'Annual D = (P − S) / n', 'Simple accounting', 'Constant annual deduction', 'Ignores compound interest; higher annual charge'],
          ['Sinking Fund Deprec.', 'Annual q = (P − S) r / ((1+r)^n − 1)', 'Utilities & Power Plants', 'Lowest annual set-aside via interest', 'Assumes constant reinvestment interest rate r']
        ]
      }
    ],
    formulas: [
      'Hydroelectric Power Output: P = [[ρ g Q H η|1000]] = 9.81 Q H η  (kW)  [Q in m³/s, H in m, η in per-unit]',
      'Demand Factor: DF_d = [[Maximum Demand|Total Connected Load]] ≤ 1',
      'Load Factor: LF = [[Average Load|Maximum Demand]] = [[Total Units Generated (kWh)|Maximum Demand × T]] ≤ 1',
      'Diversity Factor & Coincidence Factor: DF = [[Σ Individual Maximum Demands|Coincident Maximum Demand]] > 1  |  CF = [[1|DF]] < 1',
      'Plant Capacity Factor & Reserve Capacity: PCF = [[Average Demand|Installed Capacity]] = LF × [[Max Demand|Installed Capacity]]  |  Reserve = Capacity − Max Demand',
      'Plant Use Factor: PUF = [[Station Output (kWh)|Installed Capacity × Hours Actually Operated]] ≥ PCF',
      'Lossless Economic Load Dispatch (Equal Incremental Cost): [[dC_1|dP_1]] = [[dC_2|dP_2]] = ... = [[dC_n|dP_n]] = λ  (Tk/MWh)',
      'Economic Dispatch with Transmission Losses & Penalty Factor: L_i [[dC_i|dP_i]] = λ  where  L_i = [[1|1 − ∂P_L/∂P_i]]',
      'Two-Part Tariff & Average Unit Cost: Annual Bill = a × kW_max + b × kWh  |  Cost/kWh = [[a|8760 × LF]] + b',
      'Depreciation — Straight-Line vs Sinking Fund: D_SL = [[P − S|n]]  |  D_SF = [[(P − S) r|(1 + r)^n − 1]]'
    ],
    workedExamples: [
      {
        title: 'V.K. Mehta Classic — Daily Load Curve Analysis, LF, PCF & Reserve Capacity',
        diagram: 'fig-ps-load-curve',
        problem: 'A power station with an installed capacity of 125 MW supplies a daily load according to the following chronological schedule: 00:00–06:00 → 20 MW; 06:00–10:00 → 50 MW; 10:00–18:00 → 80 MW; 18:00–22:00 → 100 MW; 22:00–24:00 → 40 MW. Calculate: (a) Total energy generated per day (MWh), (b) Average load, (c) Daily Load Factor, (d) Plant Capacity Factor, and (e) Reserve Capacity.',
        steps: 'Given Data:\nInstalled Plant Capacity, C_inst = 125 MW\nMaximum Demand (peak during 18:00–22:00), MD = 100 MW\nTotal duration, T = 24 hours\n\nFormulas:\nTotal Energy E = Σ (P_i × Δt_i)\nAverage Load = [[E|24]]  |  LF = [[Average Load|MD]] × 100%  |  PCF = [[Average Load|C_inst]] × 100%\n\nStep 1 (দৈনিক মোট উৎপাদিত শক্তি — Area under Load Curve):\nE = (20 × 6) + (50 × 4) + (80 × 8) + (100 × 4) + (40 × 2)\n= 120 + 200 + 640 + 400 + 80\n= ==1440 MWh== (বা 1.44 × 10⁶ kWh)\n\nStep 2 (গড় লোড — Average Load):\nAverage Load = [[1440 MWh|24 hr]] = ==60 MW==\n\nStep 3 (দৈনিক লোড ফ্যাক্টর — Daily Load Factor):\nLF = [[Average Load|Maximum Demand]] × 100% = [[60|100]] × 100% = ==60%== (বা 0.60)\n\nStep 4 (প্ল্যান্ট ক্যাপাসিটি ফ্যাক্টর — PCF):\nPCF = [[Average Load|Installed Capacity]] × 100% = [[60|125]] × 100% = ==48%== (বা 0.48)\nCheck: PCF = LF × [[MD|C_inst]] = 0.60 × [[100|125]] = 0.48 ✓\n\nStep 5 (রিজার্ভ ক্যাপাসিটি — Reserve Capacity):\nReserve Capacity = C_inst − MD = 125 − 100 = ==25 MW==\n\nAnswer: (a) ==1440 MWh==  |  (b) ==60 MW==  |  (c) ==60%==  |  (d) ==48%==  |  (e) ==25 MW==',
        shortcut: 'সবসময় চেক করবে: PCF / LF = Max Demand / Installed Capacity! এখানে 48/60 = 0.80 = 100/125।'
      },
      {
        title: 'DESCO / DPDC AE Classic — Diversity Factor, Coincident Max Demand & Required Plant Capacity',
        problem: 'A 132/33 kV grid substation feeds four 33 kV feeders whose individual maximum demands are 10 MW, 12 MW, 8 MW, and 15 MW respectively. The diversity factor among the feeders is 1.5 and the annual load factor of the substation is 60%. Determine: (a) Coincident maximum demand on the substation, (b) Average load, (c) Total annual energy supplied (GWh), and (d) Required installed transformer capacity if the plant capacity factor is 48%.',
        steps: 'Given Data:\nIndividual Max Demands: P_1 = 10 MW, P_2 = 12 MW, P_3 = 8 MW, P_4 = 15 MW\nDiversity Factor, DF = 1.5\nAnnual Load Factor, LF = 0.60\nPlant Capacity Factor, PCF = 0.48\n\nFormulas:\nDF = [[Σ Individual Max Demands|Coincident Max Demand]]\nAverage Load = Coincident MD × LF\nAnnual Energy = Average Load × 8760\n\nStep 1 (পৃথক সর্বোচ্চ চাহিদার যোগফল ও Coincident Maximum Demand):\nΣ Individual MDs = 10 + 12 + 8 + 15 = 45 MW\nCoincident Max Demand = [[Σ Individual MDs|DF]] = [[45|1.5]] = ==30 MW==\n\nStep 2 (গড় লোড — Average Load):\nAverage Load = Coincident MD × LF = 30 × 0.60 = ==18 MW==\n\nStep 3 (বার্ষিক মোট এনার্জি — Annual Energy in GWh):\nAnnual Energy = 18 MW × 8760 hr = 157,680 MWh = ==157.68 GWh==\n\nStep 4 (প্রয়োজনীয় ইনস্টলড ক্যাপাসিটি):\nInstalled Capacity = [[Average Load|PCF]] = [[18|0.48]] = ==37.5 MW==\n(রিজার্ভ ক্যাপাসিটি = 37.5 − 30 = 7.5 MW)\n\nAnswer: (a) ==30 MW==  |  (b) ==18 MW==  |  (c) ==157.68 GWh==  |  (d) ==37.5 MW==',
        shortcut: 'DF > 1 হওয়ায় Coincident MD সবসময় Sum of Individual MDs-এর চেয়ে ছোট হয় (এখানে 45 থেকে কমে 30 MW হয়েছে)।'
      },
      {
        title: 'BPDB / Kaptai Hydro Classic — Hydroelectric Power Output & Annual Energy Generation',
        problem: 'A hydroelectric power station operates under an effective head of 40 m with an average water discharge of 250 m³/s. The overall efficiency of the turbine-alternator set is 85%. If the station operates at an annual load factor of 55%, calculate: (a) Electric power developed in MW, and (b) Annual energy generated in GWh.',
        steps: 'Given Data:\nEffective head, H = 40 m\nWater discharge, Q = 250 m³/s\nOverall efficiency, η = 85% = 0.85\nAnnual Load Factor, LF = 55% = 0.55\nDensity of water, ρ = 1000 kg/m³  |  g = 9.81 m/s²\n\nFormula:\nP = [[ρ g Q H η|1000]] = 9.81 Q H η  (in kW)\n\nStep 1 (উৎপন্ন বৈদ্যুতিক ক্ষমতা — Power Developed):\nP = 9.81 × 250 × 40 × 0.85 kW\n= 9.81 × 10000 × 0.85 kW\n= 83,385 kW = ==83.385 MW==\n\nStep 2 (বার্ষিক উৎপাদিত শক্তি — Annual Energy):\nগড় ক্ষমতা P_avg = P × LF = 83.385 × 0.55 = 45.862 MW\nAnnual Energy = P_avg × 8760 hr\n= 45.862 × 8760 MWh = 401,749 MWh ≈ ==401.75 GWh==\n\nAnswer: (a) Power Developed = ==83.385 MW==  |  (b) Annual Energy = ==401.75 GWh==',
        shortcut: 'হাইড্রো ফর্মুলা P = 9.81 Q H η সরাসরি kW দেয়; 1000 দিয়ে ভাগ করলেই সরাসরি MW পাওয়া যায়।'
      },
      {
        title: 'Hadi Saadat / PGCB AE Classic — Economic Load Dispatch (2 Units) & Hourly Cost Saving',
        problem: 'The fuel cost functions (in Tk/hr) of two thermal generating units operating in parallel to supply a total load of 200 MW are given by: C_1 = 0.04 P_1² + 18 P_1 + 800 and C_2 = 0.06 P_2² + 24 P_2 + 1000 (where P_1, P_2 are in MW). Neglecting transmission losses, determine: (a) Optimal load sharing P_1 and P_2, (b) System incremental fuel cost λ, and (c) Hourly and annual saving compared to equal load sharing (100 MW each).',
        steps: 'Given Data:\nC_1(P_1) = 0.04 P_1² + 18 P_1 + 800 Tk/hr\nC_2(P_2) = 0.06 P_2² + 24 P_2 + 1000 Tk/hr\nTotal Load Demand, P_D = P_1 + P_2 = 200 MW\n\nFormula (Equal Incremental Fuel Cost Criterion):\n[[dC_1|dP_1]] = [[dC_2|dP_2]] = λ\n\nStep 1 (উভয় ইউনিটের Incremental Fuel Cost নির্ণয়):\n[[dC_1|dP_1]] = 0.08 P_1 + 18\n[[dC_2|dP_2]] = 0.12 P_2 + 24\n\nStep 2 (অপ্টিমাল লোড P_1 ও P_2 নির্ণয়):\nশর্তানুসারে: 0.08 P_1 + 18 = 0.12 P_2 + 24\nযেহেতু P_2 = 200 − P_1, মান বসিয়ে পাই:\n0.08 P_1 + 18 = 0.12 (200 − P_1) + 24\n0.08 P_1 + 18 = 24 − 0.12 P_1 + 24\n0.20 P_1 = 48 − 18 = 30\n∴ P_1 = [[30|0.20]] = ==150 MW==\n∴ P_2 = 200 − 150 = ==50 MW==\n\nStep 3 (সিস্টেম ইনক্রিমেন্টাল কস্ট λ):\nλ = 0.08(150) + 18 = 12 + 18 = ==30 Tk/MWh==\nCheck Unit 2: 0.12(50) + 24 = 6 + 24 = 30 Tk/MWh ✓\n\nStep 4 (অপ্টিমাল বনাম সমান ভাগাভাগির মোট খরচ ও সাশ্রয়):\nঅপ্টিমাল খরচ:\nC_1(150) = 0.04(150²) + 18(150) + 800 = 900 + 2700 + 800 = 4400 Tk/hr\nC_2(50) = 0.06(50²) + 24(50) + 1000 = 150 + 1200 + 1000 = 2350 Tk/hr\nমোট অপ্টিমাল খরচ, C_opt = 4400 + 2350 = 6750 Tk/hr\n\nসমান ভাগাভাগি (P_1 = P_2 = 100 MW) খরচ:\nC_1(100) = 0.04(100²) + 18(100) + 800 = 400 + 1800 + 800 = 3000 Tk/hr\nC_2(100) = 0.06(100²) + 24(100) + 1000 = 600 + 2400 + 1000 = 4000 Tk/hr\nমোট সমান-লোড খরচ, C_eq = 3000 + 4000 = 7000 Tk/hr\n\nপ্রতি ঘণ্টায় সাশ্রয় = 7000 − 6750 = ==250 Tk/hr==\nবার্ষিক সাশ্রয় = 250 × 8760 = ==2,190,000 Tk/year== (21.9 লক্ষ টাকা)\n\nAnswer: (a) P_1 = ==150 MW==, P_2 = ==50 MW==  |  (b) λ = ==30 Tk/MWh==  |  (c) Saving = ==250 Tk/hr== (==21.9 Lakh Tk/yr==)',
        shortcut: 'দ্বিঘাত কস্ট ফাংশনে IC = 2aP + b; অপ্টিমাল ডেসপ্যাচে সবসময় কম IC-যুক্ত সাশ্রয়ী ইউনিট বেশি লোড পায়।'
      },
      {
        title: 'BCS Technical Written Classic — Two-Part Tariff & Sinking Fund vs Straight-Line Depreciation',
        problem: '(a) An industrial consumer has a maximum demand of 500 kW at an annual load factor of 50%. The utility charges a two-part tariff of Tk 1,200 per kW of maximum demand per annum plus Tk 6.50 per kWh. Calculate the total annual electricity bill and the average cost per kWh. (b) A 132/33 kV substation transformer costs Tk 10,000,000 with an estimated salvage value of Tk 1,000,000 after a useful life of 20 years. Compare the annual depreciation deposit under the Straight-Line method and the Sinking Fund method at 5% compound interest.',
        steps: 'Part (a) — Two-Part Tariff Calculation:\nGiven: MD = 500 kW, LF = 0.50, a = 1200 Tk/kW/yr, b = 6.50 Tk/kWh\n\nStep 1 (বার্ষিক মোট ব্যবহৃত ইউনিট — Annual kWh):\nAnnual kWh = MD × LF × 8760\n= 500 × 0.50 × 8760 = ==2,190,000 kWh==\n\nStep 2 (মোট বার্ষিক বিল এবং প্রতি ইউনিট গড় খরচ):\nFixed Charge = 500 × 1200 = 600,000 Tk\nEnergy Charge = 2,190,000 × 6.50 = 14,235,000 Tk\nTotal Annual Bill = 600,000 + 14,235,000 = ==14,835,000 Tk==\nAverage Cost/kWh = [[14,835,000|2,190,000]] = ==6.774 Tk/kWh==\nCheck Formula: [[a|8760 × LF]] + b = [[1200|8760 × 0.50]] + 6.50 = 0.274 + 6.50 = 6.774 Tk/kWh ✓\n\nPart (b) — Depreciation Comparison:\nGiven: P = 10,000,000 Tk, S = 1,000,000 Tk, n = 20 yr, r = 5% = 0.05\nTotal Depreciable Amount, P − S = 9,000,000 Tk\n\nStep 3 (Straight-Line Method):\nD_SL = [[P − S|n]] = [[9,000,000|20]] = ==450,000 Tk/year==\n\nStep 4 (Sinking Fund Method at r = 0.05):\n(1 + r)^n = (1.05)^20 = 2.6533\nD_SF = [[(P − S) r|(1 + r)^n − 1]] = [[9,000,000 × 0.05|2.6533 − 1]] = [[450,000|1.6533]] = ==272,183.28 Tk/year==\n(সিন্কিং ফান্ডে চক্রবৃদ্ধি সুদের ফলে প্রতি বছর 177,817 Tk কম জমা রাখলেই চলে!)\n\nAnswer: (a) Bill = ==14,835,000 Tk==, Unit Cost = ==6.774 Tk/kWh==  |  (b) D_SL = ==450,000 Tk/yr== vs D_SF = ==272,183.28 Tk/yr==',
        shortcut: 'Two-Part Tariff-এর প্রতি ইউনিট খরচ সরাসরি a/(8760·LF) + b দিয়ে 10 সেকেন্ডে বের করা যায়!'
      }
    ],
    setterTraps: [
      'Diversity Factor vs Demand Factor উল্টে ফেলা: Demand Factor সর্বদা ≤ 1, কিন্তু Diversity Factor সর্বদা > 1! উচ্চ DF সবসময় ভালো (ক্যাপাসিটি ও খরচ কমায়)।',
      'Plant Capacity Factor (PCF) বনাম Plant Use Factor (PUF) গুলিয়ে ফেলা: PCF-এ হরে মোট সময় (যেমন 8760 ঘণ্টা) থাকে, কিন্তু PUF-এ শুধু প্ল্যান্টটি যত ঘণ্টা চালু ছিল সেই Operating Hours বসে; তাই সর্বদা PUF ≥ PCF।',
      'Economic Dispatch-এ Average Cost নয়, Incremental Cost (dC/dP) সমান করতে হয়! আর d/dP(aP² + bP + c) = 2aP + b (2 গুণ করতে ভুলে যাওয়া সবচেয়ে কমন ভুল!)।',
      'Penalty Factor ফর্মুলায় চিহ্নের ভুল: L_i = 1 / (1 − ∂P_L/∂P_i) — এখানে নিচে মাইনাস (−) চিহ্ন, প্লাস নয়! ফলে লস বাড়লে L_i > 1 হয়।',
      'Hydro Power ফর্মুলায় একক বিভ্রান্তি: P = 9.81 Q H η সরাসরি kW দেয় (Watts বা MW নয়!), এবং Q অবশ্যই m³/s ও H মিটারে হতে হবে।',
      'Load Duration Curve (LDC) থেকে কোন সময়ে পিক লোড হয়েছিল তা বলা যায় না — LDC শুধু কোন লোড কত ঘণ্টা ধরে ছিল তা দেখায়, তবে উভয় কার্ভের নিচের ক্ষেত্রফল (= মোট kWh) ঠিক সমান!'
    ],
    uncommonFramework: 'পাওয়ার জেনারেশন ও ইকোনমিক্সের যেকোনো অচেনা প্রশ্নে প্রথমেই সিস্টেম পিরামিডটি সাজিয়ে নাও: Connected Load → (× Demand Factor) → Individual Max Demands → (÷ Diversity Factor) → Coincident Max Demand → (× Load Factor) → Average Load → (× 8760) → Annual kWh। এরপর Installed Capacity = Max Demand + Reserve Capacity এবং PCF = Average Load / Installed Capacity সম্পর্ক বসালে যেকোনো অজানা ফ্যাক্টর নিমিষেই বের হয়ে আসবে।',
    mcqs: [
      {
        q: 'Which type of power plant has the highest overall thermal efficiency in Bangladesh’s national power grid?',
        options: ['Subcritical Coal Thermal Plant', 'Nuclear VVER-1200 Plant', 'Combined Cycle Gas Turbine (CCGT) Plant', 'Open-Cycle Gas Turbine (OCGT) Plant'],
        ans: 2,
        examTag: 'BCS Tech EEE / NWPGCL AE',
        tag: 'BCS Tech EEE / NWPGCL AE',
        exp: 'Concept:\nCombined Cycle Gas Turbine (CCGT) গ্যাস টারবাইনের (Brayton) নিষ্কাশিত তাপে HRSG দিয়ে স্টিম টারবাইন (Rankine) চালায়, ফলে এর সামগ্রিক দক্ষতা ==55%–60%== যা অন্যান্য সব থার্মাল প্ল্যান্টের চেয়ে বেশি।'
      },
      {
        q: 'The Diversity Factor of an electrical power system is ALWAYS:',
        options: ['Less than 1', 'Equal to 1', 'Greater than 1', 'Equal to Load Factor'],
        ans: 2,
        examTag: 'PGCB AE / DESCO AE',
        tag: 'PGCB AE / DESCO AE',
        exp: 'Formula:\nDF = [[Σ Individual Max Demands|Coincident Maximum Demand]]\nসব গ্রাহকের সর্বোচ্চ চাহিদা একই মুহূর্তে ঘটে না বলে লব সর্বদা হরের চেয়ে বড় হয় ⇒ DF ==Greater than 1==।'
      },
      {
        q: 'The area under a daily chronological load curve represents:',
        options: ['Average load in kW', 'Maximum demand in kW', 'Total electrical energy generated in kWh during the day', 'Plant capacity factor'],
        ans: 2,
        examTag: 'BPDB AE / BREB AE',
        tag: 'BPDB AE / BREB AE',
        exp: 'Concept:\nলোড কার্ভে Y-অক্ষে ক্ষমতা (kW) ও X-অক্ষে সময় (hours) থাকায় ক্ষেত্রফল = ∫ P(t) dt = ==Total Energy in kWh==।'
      },
      {
        q: 'A power station has a maximum demand of 80 MW, a load factor of 60%, and a plant capacity factor of 48%. What is the Reserve Capacity of the plant?',
        options: ['12 MW', '20 MW', '25 MW', '32 MW'],
        ans: 1,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Given: MD = 80 MW, LF = 0.60, PCF = 0.48\nStep 1: Average Load = MD × LF = 80 × 0.60 = 48 MW\nStep 2: Plant Capacity = [[Average Load|PCF]] = [[48|0.48]] = 100 MW\nStep 3: Reserve Capacity = 100 − 80 = ==20 MW=='
      },
      {
        q: 'When the maximum demand on a power plant equals its installed capacity (zero reserve capacity), then:',
        options: ['Load Factor > Plant Capacity Factor', 'Load Factor = Plant Capacity Factor', 'Plant Use Factor = 0', 'Diversity Factor = 1'],
        ans: 1,
        examTag: 'EGCB AE / APSCL AE',
        tag: 'EGCB AE / APSCL AE',
        exp: 'Formula:\nPCF = LF × [[Max Demand|Installed Capacity]]\nযদি Max Demand = Installed Capacity হয়, তবে অনুপাতটি 1 হয় ⇒ ==PCF = LF==।'
      },
      {
        q: 'Which of the following power plants is most suitable for strict Base Load operation?',
        options: ['Open-Cycle Gas Turbine', 'Diesel Engine Plant', 'Nuclear Power Plant', 'Pumped-Storage Hydro Plant'],
        ans: 2,
        examTag: 'BCS Tech EEE / BPDB AE',
        tag: 'BCS Tech EEE / BPDB AE',
        exp: 'Concept:\nNuclear প্ল্যান্টের ক্যাপিটাল কস্ট সর্বোচ্চ কিন্তু ফুয়েল কস্ট সর্বনিম্ন এবং স্টার্ট-আপ অত্যন্ত ধীর; তাই এটি সর্বদা ==Base Load== প্ল্যান্ট হিসেবে চালানো হয়।'
      },
      {
        q: 'The installed capacity of the Rooppur Nuclear Power Plant (2 units of VVER-1200) in Bangladesh is:',
        options: ['1200 MW', '1320 MW', '2000 MW', '2400 MW'],
        ans: 3,
        examTag: 'PGCB AE / BPDB AE',
        tag: 'PGCB AE / BPDB AE',
        exp: 'Fact:\nরূপপুর পারমাণবিক বিদ্যুৎকেন্দ্রে রাশিয়ার Gen-III+ VVER-1200 রিঅ্যাক্টরের 2টি ইউনিট রয়েছে: 2 × 1200 MW = ==2400 MW==।'
      },
      {
        q: 'A hydroelectric plant has a net head of 50 m, water discharge of 100 m³/s, and overall efficiency of 80%. The electric power generated is:',
        options: ['39.24 MW', '49.05 MW', '392.4 MW', '4.905 MW'],
        ans: 0,
        examTag: 'BUET AE / BPDB AE',
        tag: 'BUET AE / BPDB AE',
        exp: 'Formula:\nP = 9.81 Q H η kW\nStep 1: P = 9.81 × 100 × 50 × 0.80 = 39,240 kW = ==39.24 MW=='
      },
      {
        q: 'For economic load dispatch of n thermal generators neglecting transmission losses, the condition for minimum total fuel cost is:',
        options: ['Equal average fuel costs of all units', 'Equal power output of all units', 'Equal incremental fuel costs (dC_i/dP_i = λ) of all units', 'Equal fixed costs of all units'],
        ans: 2,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Concept:\nLagrange multiplier পদ্ধতিতে মোট খরচ সর্বনিম্ন করার শর্ত হলো সব সক্রিয় ইউনিটের প্রান্তিক জ্বালানি খরচ সমান হওয়া: ==[[dC_1|dP_1]] = [[dC_2|dP_2]] = ... = λ==।'
      },
      {
        q: 'If the incremental transmission loss of plant i is ∂P_L/∂P_i = 0.20, what is its Penalty Factor L_i?',
        options: ['0.80', '1.20', '1.25', '5.00'],
        ans: 2,
        examTag: 'PGCB AE / BUET AE',
        tag: 'PGCB AE / BUET AE',
        exp: 'Formula:\nL_i = [[1|1 − ∂P_L/∂P_i]]\nStep 1: L_i = [[1|1 − 0.20]] = [[1|0.80]] = ==1.25=='
      },
      {
        q: 'Two generating units have incremental costs IC_1 = 0.1 P_1 + 20 and IC_2 = 0.2 P_2 + 10 (Tk/MWh). For a total load of 200 MW (lossless), what is the optimal generation of Unit 1?',
        options: ['100 MW', '120 MW', '133.33 MW', '150 MW'],
        ans: 0,
        examTag: 'BCS Tech EEE / NWPGCL AE',
        tag: 'BCS Tech EEE / NWPGCL AE',
        exp: 'Step 1 (Set IC_1 = IC_2 with P_2 = 200 − P_1):\n0.1 P_1 + 20 = 0.2 (200 − P_1) + 10\n0.1 P_1 + 20 = 40 − 0.2 P_1 + 10\n0.3 P_1 = 30 ⇒ P_1 = [[30|0.3]] = ==100 MW=='
      },
      {
        q: 'A higher Load Factor of a generating station results in:',
        options: ['Higher cost per kWh generated', 'Lower cost per kWh generated', 'Higher maximum demand for the same energy', 'Lower plant capacity factor'],
        ans: 1,
        examTag: 'DESCO AE / DPDC AE',
        tag: 'DESCO AE / DPDC AE',
        exp: 'Formula:\nCost/kWh = [[a|8760 × LF]] + b\nLF বাড়লে স্থির খরচ বেশি সংখ্যক ইউনিটের ওপর ভাগ হয়ে যায়, ফলে প্রতি kWh উৎপাদন ব্যয় ==কমে যায় (Lower cost per kWh)==।'
      },
      {
        q: 'A substation has a connected load of 100 kW and a maximum demand of 60 kW. Its Demand Factor is:',
        options: ['1.67', '0.60', '0.40', '60% of Load Factor'],
        ans: 1,
        examTag: 'NESCO AE / WZPDCL AE',
        tag: 'NESCO AE / WZPDCL AE',
        exp: 'Formula:\nDemand Factor = [[Maximum Demand|Connected Load]] = [[60|100]] = ==0.60=='
      },
      {
        q: 'Which statement correctly distinguishes a Load Duration Curve (LDC) from a Chronological Load Curve?',
        options: ['LDC has a larger area than the chronological curve', 'LDC plots loads in descending order of magnitude regardless of chronological time', 'LDC shows the exact hour of day when peak demand occurs', 'LDC is always a straight horizontal line'],
        ans: 1,
        examTag: 'BCS Tech EEE / BPDB AE',
        tag: 'BCS Tech EEE / BPDB AE',
        exp: 'Concept:\nLoad Duration Curve লোডগুলোকে ==বড় থেকে ছোট ক্রমে (Descending Order)== সাজায় এবং উভয় কার্ভের নিচের ক্ষেত্রফল (= মোট kWh) সম্পূর্ণ সমান থাকে।'
      },
      {
        q: 'The relation between Plant Capacity Factor (PCF) and Plant Use Factor (PUF) is ALWAYS:',
        options: ['PUF ≤ PCF', 'PUF ≥ PCF', 'PUF × PCF = 1', 'PUF = PCF / LF'],
        ans: 1,
        examTag: 'APSCL AE / EGCB AE',
        tag: 'APSCL AE / EGCB AE',
        exp: 'Concept:\nPCF = [[Output|Cap × Total Hours]] এবং PUF = [[Output|Cap × Operating Hours]]।\nযেহেতু Operating Hours ≤ Total Hours, তাই সর্বদা ==PUF ≥ PCF==।'
      },
      {
        q: 'In a Two-Part (Hopkinson) electricity tariff C = a·kW + b·kWh, the term (a × kW) covers:',
        options: ['Fuel and lubricating oil cost', 'Interest, depreciation, and fixed capital cost of plant', 'Consumer meter reading cost only', 'Reactive power penalty only'],
        ans: 1,
        examTag: 'DPDC AE / BREB AE',
        tag: 'DPDC AE / BREB AE',
        exp: 'Concept:\nম্যাক্সিমাম ডিমান্ডের (kW) ওপর নির্ভরশীল অংশটি প্ল্যান্ট ও সাবস্টেশনের ==Fixed Capital Cost (সুদ, ডেপ্রিসিয়েশন ও স্থির ব্যয়)== বহন করে, আর b·kWh জ্বালানি খরচ বহন করে।'
      },
      {
        q: 'An equipment costs Tk 1,200,000, has a salvage value of Tk 200,000, and a useful life of 10 years. The annual depreciation by the Straight-Line method is:',
        options: ['Tk 120,000', 'Tk 100,000', 'Tk 140,000', 'Tk 80,000'],
        ans: 1,
        examTag: 'DESCO AE / NESCO AE',
        tag: 'DESCO AE / NESCO AE',
        exp: 'Formula:\nD_SL = [[P − S|n]]\nStep 1: D_SL = [[1,200,000 − 200,000|10]] = [[1,000,000|10]] = ==Tk 100,000=='
      },
      {
        q: 'Compared to the Straight-Line method, the annual depreciation deposit in the Sinking Fund method is:',
        options: ['Always higher', 'Always equal', 'Always lower because of compound interest earned', 'Zero in the first year'],
        ans: 2,
        examTag: 'BCS Tech EEE / BPDB AE',
        tag: 'BCS Tech EEE / BPDB AE',
        exp: 'Concept:\nSinking Fund পদ্ধতিতে প্রতি বছর জমা রাখা অর্থ চক্রবৃদ্ধি হারে সুদ অর্জন করে, তাই n বছর পর একই (P − S) তহবিল গড়তে বার্ষিক কিস্তি Straight-Line পদ্ধতির চেয়ে ==কম হয় (Always lower)==।'
      },
      {
        q: 'If a consumer has a maximum demand of 100 kW and consumes 438,000 kWh in a year (8760 hours), the annual Load Factor is:',
        options: ['40%', '50%', '60%', '75%'],
        ans: 1,
        examTag: 'WZPDCL AE / BREB AE',
        tag: 'WZPDCL AE / BREB AE',
        exp: 'Formula:\nLF = [[Annual kWh|MD × 8760]] × 100%\nStep 1: LF = [[438,000|100 × 8760]] × 100% = [[438,000|876,000]] × 100% = ==50%=='
      },
      {
        q: 'Why is an Ultra-Supercritical (USC) coal power plant (like Payra 1320 MW) more efficient than a conventional subcritical coal plant?',
        options: ['It uses nuclear fission instead of coal', 'It operates at steam pressure and temperature well above the critical point of water, raising Rankine cycle thermal efficiency', 'It eliminates the condenser completely', 'It operates without a boiler'],
        ans: 1,
        examTag: 'NWPGCL AE / BPDB AE',
        tag: 'NWPGCL AE / BPDB AE',
        exp: 'Concept:\nপানির ক্রিটিক্যাল পয়েন্টের (221.2 bar, 374°C) ওপরে (> 250 bar, ~600°C) স্টিম তৈরি করলে Rankine সাইকেলের গড় তাপ শোষণ তাপমাত্রা বাড়ে, ফলে দক্ষতা 32% থেকে বেড়ে ==40%–42%== হয়।'
      }
    ],
    written: [
      {
        q: 'Distinguish clearly between a Chronological Load Curve and a Load Duration Curve with neat sketches. Prove that PCF = LF × (Max Demand / Plant Capacity). A generating station has a maximum demand of 60 MW, an annual load factor of 60%, and a plant capacity factor of 45%. Find the installed plant capacity, reserve capacity, and annual energy produced.',
        marks: '10 Marks • BCS Technical EEE 200 Written / PGCB AE',
        diagram: 'fig-ps-load-curve',
        framework: 'ক্রনোলজিক্যাল বনাম LDC তুলনা → PCF ও LF-এর গাণিতিক সম্পর্ক প্রমাণ → প্রদত্ত মান থেকে Average Load, Installed Capacity, Reserve Capacity ও Annual Energy নির্ণয়।',
        modelAnswer: 'Part (a) — Chronological Load Curve vs Load Duration Curve:\n1. Chronological Load Curve: সময়ের স্বাভাবিক ক্রম (0–24 hr বা 0–8760 hr) অনুসারে লোডের পরিবর্তন দেখায়; এর ফলে ঠিক কোন সময়ে পিক লোড ঘটছে তা জানা যায়।\n2. Load Duration Curve (LDC): একই লোডগুলোকে কালানুক্রম বাদ দিয়ে **বড় থেকে ছোট ক্রমে (Descending Order)** সাজানো হয়; এটি প্রতিটি লোড লেভেল কত ঘণ্টা স্থায়ী হয় তা দেখায় এবং Base Load ও Peak Load প্ল্যান্টের সাইজিংয়ে ব্যবহৃত হয়।\n3. অভিন্ন বৈশিষ্ট্য: উভয় কার্ভের নিচের ক্ষেত্রফল সমান এবং তা মোট উৎপাদিত kWh এনার্জি নির্দেশ করে।\n\nPart (b) — Proof of PCF = LF × (Max Demand / Installed Capacity):\nআমরা জানি:\nLF = [[Average Load|Max Demand]]  ⇒  Average Load = LF × Max Demand\nআবার,\nPCF = [[Average Load|Installed Capacity]]\nAverage Load-এর মান বসিয়ে পাই:\nPCF = ==LF × [[Max Demand|Installed Capacity]]==  (Proved!)\n\nPart (c) — Numerical Solution:\nGiven: Max Demand (MD) = 60 MW, LF = 0.60, PCF = 0.45\n\nStep 1 (Average Load):\nAverage Load = MD × LF = 60 × 0.60 = ==36 MW==\n\nStep 2 (Installed Plant Capacity):\nInstalled Capacity = [[Average Load|PCF]] = [[36|0.45]] = ==80 MW==\n\nStep 3 (Reserve Capacity):\nReserve Capacity = Installed Capacity − MD = 80 − 60 = ==20 MW==\n\nStep 4 (Annual Energy Produced):\nAnnual Energy = Average Load × 8760 = 36 × 8760 = 315,360 MWh = ==315.36 GWh=='
      },
      {
        q: 'Using the Lagrange multiplier method, derive the exact coordination equation for Economic Load Dispatch of n generating units including transmission losses, and define the Penalty Factor. Two thermal plants have incremental fuel costs dC_1/dP_1 = 0.064 P_1 + 20 and dC_2/dP_2 = 0.10 P_2 + 16 (Tk/MWh). Transmission loss is P_L = 0.0005 P_1² MW. For a system incremental cost λ = 36 Tk/MWh, find P_1, P_2, Penalty Factor L_1, transmission loss P_L, and net load demand P_D.',
        marks: '12 Marks • BCS Technical EEE 200 Written / BUET AE',
        framework: 'Lagrange ফাংশন গঠন (লসসহ) → আংশিক অন্তরীকরণ → Coordination Equation ও Penalty Factor L_i প্রতিপাদন → প্রদত্ত λ = 36 থেকে P_1, P_2, L_1, P_L ও P_D নির্ণয়।',
        modelAnswer: 'Part (a) — Derivation of Coordination Equation with Transmission Losses:\nউদ্দেশ্য: মোট জ্বালানি খরচ C_T = Σ C_i(P_i) সর্বনিম্ন করা,\nশর্ত (Power Balance Constraint): P_D + P_L − Σ P_i = 0\n\nStep 1 (Lagrange ফাংশন গঠন):\nL = Σ C_i(P_i) + λ (P_D + P_L − Σ P_i)\n\nStep 2 (প্রতিটি P_i সাপেক্ষে আংশিক অন্তরীকরণ = 0):\n[[∂L|∂P_i]] = [[dC_i|dP_i]] + λ ([[∂P_L|∂P_i]] − 1) = 0\n⇒ [[dC_i|dP_i]] = λ (1 − [[∂P_L|∂P_i]])\n⇒ ==[[1|1 − ∂P_L/∂P_i]] × [[dC_i|dP_i]] = λ==\n\nStep 3 (Penalty Factor সংজ্ঞা):\nL_i = ==[[1|1 − ∂P_L/∂P_i]]==\n∴ Coordination Equation: ==L_i [[dC_i|dP_i]] = λ==  (Proved!)\n\nPart (b) — Numerical Solution:\nGiven: [[dC_1|dP_1]] = 0.064 P_1 + 20,  [[dC_2|dP_2]] = 0.10 P_2 + 16,  P_L = 0.0005 P_1²,  λ = 36 Tk/MWh\n\nStep 1 (Incremental Transmission Losses):\n[[∂P_L|∂P_1]] = 2 × 0.0005 P_1 = 0.001 P_1\n[[∂P_L|∂P_2]] = 0  ⇒  L_2 = 1\n\nStep 2 (Unit 2-এর লোড P_2 নির্ণয়):\nL_2 (0.10 P_2 + 16) = 36\n⇒ 0.10 P_2 = 20  ⇒  P_2 = ==200 MW==\n\nStep 3 (Unit 1-এর লোড P_1 নির্ণয়):\n[[0.064 P_1 + 20|1 − 0.001 P_1]] = 36\n⇒ 0.064 P_1 + 20 = 36 − 0.036 P_1\n⇒ (0.064 + 0.036) P_1 = 16\n⇒ 0.10 P_1 = 16  ⇒  P_1 = ==160 MW==\n\nStep 4 (Penalty Factor L_1, Loss P_L এবং Net Demand P_D):\nL_1 = [[1|1 − 0.001(160)]] = [[1|0.84]] = ==1.1905==\nP_L = 0.0005 × (160)² = 0.0005 × 25,600 = ==12.8 MW==\nP_D = P_1 + P_2 − P_L = 160 + 200 − 12.8 = ==347.2 MW=='
      },
      {
        q: 'Prove mathematically how higher Load Factor and higher Diversity Factor reduce the overall cost per kWh of electrical energy. Discuss how BPDB and PGCB coordinate Base Load and Peak Load power plants across Bangladesh’s national grid.',
        marks: '8 Marks • BCS Technical EEE 200 Written / BPDB AE',
        framework: 'Two-Part Cost সমীকরণ → প্রতি ইউনিট ব্যয় Cost/kWh = a/(8760·LF) + b প্রমাণ → DF বাড়লে Coincident MD কমে কীভাবে Fixed Cost কমে → বাংলাদেশের গ্রিড (Rooppur, CCGT, Payra বনাম OCGT/HFO)।',
        modelAnswer: 'Part (a) — Mathematical Proof of Cost Reduction:\nধরা যাক একটি পাওয়ার স্টেশনের বার্ষিক মোট ব্যয় Two-Part আকারে:\nTotal Annual Cost = a × MD + b × (Annual kWh)\nযেখানে a = প্রতি kW সর্বোচ্চ চাহিদার বার্ষিক স্থির ব্যয় (Fixed Cost) এবং b = প্রতি kWh জ্বালানি ব্যয় (Running Cost)।\n\nStep 1 (Effect of Higher Load Factor):\nআমরা জানি Annual kWh = MD × LF × 8760।\nঅতএব প্রতি ইউনিট (1 kWh) গড় উৎপাদন ব্যয়:\nCost/kWh = [[a × MD + b × (MD × LF × 8760)|MD × LF × 8760]] = ==[[a|8760 × LF]] + b==\nসমীকরণ থেকে স্পষ্ট যে LF বাড়লে প্রথম পদটি ([[a|8760·LF]]) কমে যায়, ফলে প্রতি ইউনিট বিদ্যুৎ ব্যয় হ্রাস পায়।\n\nStep 2 (Effect of Higher Diversity Factor):\nCoincident MD = [[Σ Individual MDs|DF]]।\nDF যত বেশি (DF > 1), একই সংখ্যক গ্রাহকের জন্য প্রয়োজনীয় Coincident Max Demand তত কম হয় ⇒ ছোট ক্যাপাসিটির জেনারেটর ও ট্রান্সফরমার যথেষ্ট ⇒ মোট স্থির মূলধন ব্যয় (a × MD) কমে যায় ⇒ প্রতি kWh খরচ সরাসরি কমে।\n\nPart (b) — Bangladesh National Grid Base vs Peak Dispatch:\n1. Base Load Fleet (২৪ ঘণ্টা উচ্চ LF): Rooppur Nuclear (2×1200 MW), Payra/Rampal/Matarbari Ultra-Supercritical Coal (~40–42% দক্ষতা), এবং উচ্চ-দক্ষতার CCGT (Bibiyana, Meghnaghat, Sirajganj — 55–60% দক্ষতা) কম প্রান্তিক খরচে নিরবচ্ছিন্ন বেস লোড বহন করে।\n2. Peak Load & Balancing Fleet (সন্ধ্যার পিক 18:00–23:00): দ্রুত স্টার্ট-আপ সুবিধাসম্পন্ন Kaptai Hydro (230 MW), Open-Cycle Gas Turbine (OCGT) এবং HFO ইঞ্জিন প্ল্যান্টগুলো সন্ধ্যার পিক লোড ও ফ্রিকোয়েন্সি ব্যালেন্সিং সামাল দেয়।'
      },
      {
        q: 'Derive the expression P = 9.81 Q H η kW for the electrical output of a hydroelectric power plant. Also derive the annual deposit formula q = (P − S)r / [(1+r)^n − 1] for the Sinking Fund method of depreciation and state why power utilities prefer it over the Straight-Line method.',
        marks: '8 Marks • BCS Technical EEE 200 Written / EGCB AE',
        framework: 'প্রতি সেকেন্ডে পানির ভর ও বিভবশক্তি → টারবাইন-অল্টারনেটর দক্ষতা গুণ → kW-এ রূপান্তর → Sinking Fund-এর জ্যামিতিক ধারা (GP) যোগফল থেকে q প্রতিপাদন → Straight-Line-এর সাথে তুলনা।',
        modelAnswer: 'Part (a) — Derivation of Hydroelectric Power Formula:\nধরা যাক জলাধারের কার্যকর উচ্চতা (Head) = H (m), পানি প্রবাহের হার (Discharge) = Q (m³/s), পানির ঘনত্ব ρ = 1000 kg/m³, অভিকর্ষজ ত্বরণ g = 9.81 m/s² এবং সামগ্রিক দক্ষতা = η।\n\nStep 1 (প্রতি সেকেন্ডে প্রবাহিত পানির ভর ও ওজন):\nMass per second, m = ρ × Q = 1000 Q (kg/s)\nWeight per second, W = m g = 1000 Q × 9.81 (N/s)\n\nStep 2 (প্রতি সেকেন্ডে কৃত কাজ বা গ্রস হাইড্রোলিক ক্ষমতা):\nP_gross = W × H = 9810 Q H (Watts)\n\nStep 3 (নিট বৈদ্যুতিক ক্ষমতা — kW-এ):\nP = [[P_gross × η|1000]] = [[9810 Q H η|1000]] = ==9.81 Q H η kW==  (Proved!)\n\nPart (b) — Derivation of Sinking Fund Depreciation Formula:\nধরা যাক প্রাথমিক মূল্য = P, n বছর পর Salvage Value = S, বার্ষিক চক্রবৃদ্ধি সুদের হার = r এবং প্রতি বছর শেষে জমা রাখা স্থির অঙ্ক = q।\n• 1ম বছরের শেষে জমা q, (n − 1) বছর সুদ পেয়ে হয়: q(1 + r)^(n−1)\n• 2য় বছরের শেষে জমা q, (n − 2) বছর সুদ পেয়ে হয়: q(1 + r)^(n−2)\n• ... শেষ (n-তম) বছরের জমা: q\n\nমোট সঞ্চিত তহবিল (GP ধারার যোগফল) = (P − S):\nP − S = q [1 + (1 + r) + (1 + r)^2 + ... + (1 + r)^(n−1)]\nগুণোত্তর ধারার সূত্র বসিয়ে পাই:\nP − S = q × [[(1 + r)^n − 1|(1 + r) − 1]] = q × [[(1 + r)^n − 1|r]]\n∴ বার্ষিক সিন্কিং ফান্ড কিস্তি, q = ==[[(P − S) r|(1 + r)^n − 1]]==  (Proved!)\n\nকেন ইউটিলিটি এটি পছন্দ করে: চক্রবৃদ্ধি সুদের ফলে প্রতি বছর Straight-Line পদ্ধতির তুলনায় অনেক কম অর্থ রিজার্ভে রাখতে হয়, ফলে বিদ্যুতের ট্যারিফ সহনীয় থাকে এবং আয়ুষ্কাল শেষে নতুন যন্ত্রপাতি কেনার পূর্ণ তহবিল নিশ্চিত হয়।'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Transmission Line Parameters — Resistance, Skin/Proximity Effect, Inductance (GMR/GMD), Bundled Conductors & Capacitance
  // =========================================================================
  {
    id: 'eee-ps-ch2-line-parameters',
    title: 'Chapter 2: Transmission Line Parameters — Resistance, Skin/Proximity Effect, Inductance (GMR/GMD), Bundled Conductors & Capacitance',
    textbook: 'Hadi Saadat (Ch. 4) • V.K. Mehta (Ch. 9) • John J. Grainger & W.D. Stevenson (Ch. 4–5) • BCS Technical EEE 200 Written & PGCB AE',
    basicsBn: 'একটি ওভারহেড ট্রান্সমিশন লাইনের বৈদ্যুতিক আচরণ মূলত চারটি ডিস্ট্রিবিউটেড প্যারামিটারের ওপর নির্ভরশীল — সিরিজ রোধ (Resistance R), সিরিজ আবেশাঙ্ক (Inductance L), শান্ট ধারকত্ব (Capacitance C) এবং শান্ট পরিবাহিতা (Conductance G)। BCS Technical EEE 200 Written Paper II এবং PGCB, BPDB, DESCO, DPDC, NESCO, WZPDCL, BREB ও BUET AE পরীক্ষায় Skin Effect (δ = 1/√(πfμσ)), Proximity Effect, ACSR কন্ডাক্টর, Internal Inductance (L_int = μ_0/8π — ব্যাসার্ধ নিরপেক্ষ!), GMR (r′ = 0.7788 r), Unsymmetrical Spacing ও Transposition (D_eq = ∛(D_12 D_23 D_31)), Bundled Conductors (GMR_b = √(r′d)), Line-to-Neutral Capacitance (প্রকৃত ব্যাসার্ধ r, r′ নয়!), Charging Current এবং Method of Images (পৃথিবীর প্রভাব) থেকে নিয়মিতভাবে গভীর গাণিতিক ও ডেরিভেশনমূলক প্রশ্ন আসে। বিশেষ করে 230 kV ও 400 kV PGCB গ্রিডে কেন Bundled ACSR কন্ডাক্টর ও লাইন ট্রান্সপোজিশন ব্যবহার করা হয় তা সঠিকভাবে বুঝতে হলে এই অধ্যায়ের প্রতিটি সূত্র মুখস্থ নয়, বরং পদার্থবিজ্ঞানসহ আয়ত্ত করতে হবে। এই অধ্যায়ে Hadi Saadat ও Stevenson-এর স্ট্যান্ডার্ডে প্রতিটি প্রমাণ, টেবিল, শর্টকাট ও ২০টি বাছাইকৃত MCQ যুক্ত করা হয়েছে।',
    sections: [
      {
        heading: 'Conductor Resistance, Temperature Effect, Spiralling, Skin Effect & Proximity Effect (ACSR)',
        body: 'ওভারহেড লাইনে AC কারেন্ট প্রবাহিত হলে কার্যকর রোধ (Effective AC Resistance) ডিসি রোধের চেয়ে বেশি হয়। এর পেছনে তাপমাত্রা, স্ট্র্যান্ডিং (Spiralling), স্কিন ইফেক্ট এবং প্রক্সিমিটি ইফেক্ট কাজ করে।',
        bullets: [
          'DC রোধ ও তাপমাত্রার প্রভাব: R_DC = [[ρ l|A]]। তাপমাত্রা বাড়লে ধাতব পরিবাহীর রোধ রৈখিকভাবে বাড়ে: R_2 = R_1 [[T + t_2|T + t_1]] (যেখানে অ্যানিলড তামার জন্য T ≈ 234.5°C এবং অ্যালুমিনিয়ামের জন্য T ≈ 228°C)। স্ট্র্যান্ডেড তারের প্রতিটি স্ট্র্যান্ড সর্পিলাকারে (Spiralling) প্যাঁচানো থাকায় প্রকৃত দৈর্ঘ্য ~1%–2% বেশি হয়, ফলে R_DC সামান্য বাড়ে।',
          'Skin Effect (স্কিন ইফেক্ট): উচ্চ কম্পাঙ্কের AC কারেন্ট পরিবাহীর কেন্দ্রের তুলনায় **বাইরের পৃষ্ঠের কাছাকাছি** বেশি ঘনত্বে প্রবাহিত হওয়ার প্রবণতাকে Skin Effect বলে। কারণ পরিবাহীর ভেতরের (কেন্দ্রীয়) ফিলামেন্টগুলো বেশি অভ্যন্তরীণ ফ্লাক্স লিংক করে ⇒ কেন্দ্রের আবেশীয় বিক্রিয়া (X_L) বেশি ⇒ কারেন্ট বাইরের কম-ইম্পিডেন্স পথে সরে আসে!',
          'Skin Depth (স্কিন ডেপথ δ): পরিবাহীর পৃষ্ঠ থেকে যে গভীরতায় কারেন্ট ডেনসিটি পৃষ্ঠের মানের [[1|e]] (36.8%) হয়ে যায় তাকে স্কিন ডেপথ বলে: δ = ==[[1|√(π f μ σ)]]==। স্কিন ইফেক্ট বাড়ে যদি (১) কম্পাঙ্ক f বাড়ে, (২) পরিবাহীর ব্যাসার্ধ r বাড়ে, (৩) চৌম্বক প্রবেশ্যতা μ বাড়ে, এবং (৪) পরিবাহিতা σ বাড়ে। **DC-তে (f = 0) Skin Effect শূন্য (δ = ∞)!**',
          '50 Hz-এ কার্যকর AC রোধ: সাধারণ 50 Hz পাওয়ার ফ্রিকোয়েন্সিতে বড় ACSR কন্ডাক্টরের জন্য R_AC ≈ ==1.02 থেকে 1.05 × R_DC==। Proximity Effect হলো পাশাপাশি দুটি কারেন্টবাহী কন্ডাক্টরের চৌম্বক ক্ষেত্রের পারস্পরিক ক্রিয়ার ফলে কারেন্টের অসম বণ্টন — এটিও R_AC বাড়ায় (তবে ওভারহেড লাইনে স্পেসিং বড় হওয়ায় নগণ্য; আন্ডারগ্রাউন্ড কেবলে গুরুত্বপূর্ণ)।',
          'ACSR (Aluminum Conductor Steel Reinforced): বাংলাদেশের 132/230/400 kV লাইনে সর্বজনীনভাবে ব্যবহৃত হয়। এর কেন্দ্রে থাকে গ্যালভানাইজড স্টিলের স্ট্র্যান্ড (উচ্চ যান্ত্রিক টান বা Tensile Strength-এর জন্য) এবং চারপাশে থাকে অ্যালুমিনিয়ামের স্ট্র্যান্ড (কারেন্ট পরিবহনের জন্য)।',
          'কেন ACSR-এ স্টিলের কোর এডি/স্কিন লস কম হয়: Skin Effect-এর কারণে AC কারেন্ট বাইরের অ্যালুমিনিয়াম স্তরেই কেন্দ্রীভূত থাকে এবং স্টিলের উচ্চ রোধাঙ্কের কারণে কেন্দ্রীয় স্টিল কোরে প্রায় কোনো কারেন্ট প্রবাহিত হয় না — এটি শুধু যান্ত্রিক শক্তি (Sag কমাতে ও লম্বা স্প্যান দিতে) জোগায়!'
        ]
      },
      {
        heading: 'Internal & External Inductance of a Cylindrical Conductor and Concept of GMR (r′ = 0.7788 r)',
        body: 'কোনো কারেন্টবাহী সিলিন্ড্রিক্যাল কন্ডাক্টরের মোট আবেশাঙ্ক দুটি অংশের সমষ্টি: পরিবাহীর ভেতরের ফ্লাক্সের কারণে অভ্যন্তরীণ আবেশাঙ্ক (L_int) এবং বাইরের ফ্লাক্সের কারণে বাহ্যিক আবেশাঙ্ক (L_ext)।',
        bullets: [
          'Internal Inductance (L_int) প্রতিপাদন: r ব্যাসার্ধের সুষম কারেন্ট ডেনসিটিযুক্ত পরিবাহীর কেন্দ্র থেকে x দূরত্বে (x ≤ r) আবদ্ধ কারেন্ট I_x = ([[x^2|r^2]]) I। অ্যাম্পিয়ারের সূত্রানুসারে H_x = [[I_x|2πx]] = [[I x|2π r^2]]। dx পুরু সিলিন্ড্রিক্যাল শেলে ফ্লাক্স dΦ = μ_0 H_x dx এবং ফ্লাক্স লিংকেজ dλ_int = ([[x^2|r^2]]) dΦ = [[μ_0 I x^3|2π r^4]] dx।',
          '0 থেকে r পর্যন্ত সমাকলন করলে অভ্যন্তরীণ ফ্লাক্স লিংকেজ λ_int = [[μ_0 I|8π]] ⇒ **L_int = ==[[μ_0|8π]] = 0.5 × 10⁻⁷ H/m==** (বা 0.05 mH/km)! BCS/BUET পরীক্ষায় সবচেয়ে প্রিয় প্রশ্ন: L_int পরিবাহীর **ব্যাসার্ধ r-এর ওপর সম্পূর্ণ নিরপেক্ষ (Independent of radius)**!',
          'External Inductance (L_ext): কন্ডাক্টরের পৃষ্ঠ (r) থেকে বাহ্যিক দূরত্ব D পর্যন্ত ফ্লাক্স লিংকেজ λ_ext = ∫_r^D [[μ_0 I|2πx]] dx = [[μ_0 I|2π]] ln([[D|r]])। সুতরাং L_ext = [[μ_0|2π]] ln([[D|r]]) = 2 × 10⁻⁷ ln([[D|r]]) H/m।',
          'মোট আবেশাঙ্ক ও GMR (Self-GMD) ধারণা: L_total = L_int + L_ext = [[μ_0|2π]] [ [[1|4]] + ln([[D|r]]) ] = [[μ_0|2π]] [ ln(e^(1/4)) + ln([[D|r]]) ] = ==[[μ_0|2π]] ln([[D|r e^(−1/4)]])==।',
          'Geometric Mean Radius (GMR বা r′): এখানে r′ = ==r · e^(−1/4) = 0.7788 r==। ভৌত অর্থ হলো — একটি সলিড কন্ডাক্টরকে যদি 0.7788 r ব্যাসার্ধের একটি অসীম পাতলা ফাঁপা টিউব (যার অভ্যন্তরীণ ফ্লাক্স শূন্য) দিয়ে প্রতিস্থাপন করা হয়, তবে উভয়ের আবেশাঙ্ক হুবহু সমান হবে!',
          'একক রূপান্তর মনে রাখার কৌশল: যেহেতু [[μ_0|2π]] = 2 × 10⁻⁷ H/m = **0.2 mH/km**, তাই প্রতি ফেজ আবেশাঙ্ক L = ==0.2 ln([[D|r′]])== mH/km। আর 1-phase 2-wire লাইনের লুপ আবেশাঙ্ক (যাওয়া + আসা দুই তার মিলে) এর ঠিক দ্বিগুণ: L_loop = ==0.4 ln([[D|r′]])== mH/km!'
        ]
      },
      {
        heading: 'Inductance of 1-Phase, 3-Phase Symmetrical & Unsymmetrical Lines and Necessity of Transposition',
        body: 'তিন-ফেজ ওভারহেড লাইনে তিনটি কন্ডাক্টর সমবাহু ত্রিভুজাকারে (Equilateral) থাকলে প্রতিটি ফেজের আবেশাঙ্ক সমান হয়; কিন্তু অনুভূমিক (Horizontal) বা অপ্রতিসম বিন্যাসে ফেজগুলোর আবেশাঙ্ক অসমান হয়ে যায়, যা দূর করতে Transposition করা হয়।',
        bullets: [
          'Single-Phase 2-Wire Line: দুটি পরিবাহীর মধ্যবর্তী দূরত্ব D এবং ব্যাসার্ধ r হলে প্রতিটি তারের আবেশাঙ্ক L_1 = 2 × 10⁻⁷ ln([[D|r′]]) H/m এবং সম্পূর্ণ লুপের (Go + Return) আবেশাঙ্ক L_loop = 2 L_1 = ==4 × 10⁻⁷ ln([[D|r′]])== H/m = 0.4 ln([[D|r′]]) mH/km।',
          '3-Phase Symmetrical (Equilateral) Spacing: তিনটি ফেজ A, B, C পরস্পর D দূরত্বে থাকলে (সুষম কারেন্ট I_a + I_b + I_c = 0) প্রতিটি ফেজের আবেশাঙ্ক সম্পূর্ণ সমান: L_a = L_b = L_c = ==2 × 10⁻⁷ ln([[D|r′]])== H/m = 0.2 ln([[D|r′]]) mH/km।',
          '3-Phase Unsymmetrical Spacing (Without Transposition): দূরত্ব D_12, D_23, D_31 অসমান হলে তিনটি ফেজের ফ্লাক্স লিংকেজ ও ভোল্টেজ ড্রপ অসমান হয় (এমনকি মধ্যম ফেজের ইম্পিডেন্সে বাস্তব ও কাল্পনিক ক্রস-টার্ম আসে), ফলে রিসিভিং-এন্ড ভোল্টেজ আনব্যালেন্সড হয় এবং পাশের কমিউনিকেশন লাইনে ইন্টারফেয়ারেন্স সৃষ্টি হয়।',
          'Transposition (লাইন ট্রান্সপোজিশন): সম্পূর্ণ লাইনকে ৩টি সমান দৈর্ঘ্যের অংশে ভাগ করে প্রতিটি অংশের শেষে কন্ডাক্টরগুলোর অবস্থান চক্রাকারে বদলে দেওয়াকে (1→2→3→1) Transposition বলে — ফলে প্রতিটি ফেজ মোট দৈর্ঘ্যের [[1|3]] অংশ করে প্রতিটি অবস্থানে থাকে।',
          'Transposed 3-Phase Line-এর গড় আবেশাঙ্ক: প্রতি ফেজে গড় ফ্লাক্স লিংকেজ থেকে পাই: L_ph = ==2 × 10⁻⁷ ln([[D_eq|r′]])== H/m = 0.2 ln([[D_eq|r′]]) mH/km, যেখানে **Equivalent Equilateral Spacing (GMD)** D_eq = ==∛(D_12 D_23 D_31)==।',
          'বিশেষ কেস (Horizontal Flat Spacing): যদি তিনটি ফেজ অনুভূমিকভাবে d, d এবং 2d দূরত্বে থাকে (যেমন 4 m, 4 m, 8 m), তবে D_eq = ∛(d × d × 2d) = ==1.26 d== (∛2 ≈ 1.2599)! এই শর্টকাট MCQ-তে প্রচুর সময় বাঁচায়।'
        ]
      },
      {
        heading: 'Composite Conductors, Double-Circuit Lines & Bundled Conductors (EHV 230/400 kV)',
        body: 'EHV ট্রান্সমিশন লাইনে (230 kV, 400 kV ও তদূর্ধ্ব) একক মোটা তারের বদলে প্রতি ফেজে ২, ৩ বা ৪টি উপ-পরিবাহী (Sub-conductors) স্পেসার দিয়ে কাছাকাছি রাখা হয় — একে Bundled Conductors বলে।',
        bullets: [
          'সাধারণ GMD/GMR সূত্র (Composite & Double-Circuit): যেকোনো বহু-পরিবাহী বা ডাবল-সার্কিট লাইনের প্রতি ফেজ আবেশাঙ্ক L_ph = ==2 × 10⁻⁷ ln([[GMD|GMR]])== H/m, যেখানে GMD = দুটি ভিন্ন ফেজের সব জোড়া দূরত্বের জ্যামিতিক গড় এবং GMR (Self-GMD) = একই ফেজের সব উপ-পরিবাহীর (নিজের r′ সহ) মধ্যবর্তী দূরত্বের জ্যামিতিক গড়।',
          'Double-Circuit 3-Phase Line (ABC–C′B′A′): প্রতি ফেজে ২টি প্যারালাল সার্কিট থাকায় কার্যকর GMR অনেক বেড়ে যায় (D_sa = √(r′ D_aa′)), ফলে একক সার্কিটের তুলনায় প্রতি ফেজ ইন্ডাকট্যান্স প্রায় **অর্ধেক** হয়ে যায় এবং পাওয়ার ট্রান্সফার ক্ষমতা দ্বিগুণ হয়।',
          'Bundled Conductors-এর GMR সূত্র (সাব-কন্ডাক্টর স্পেসিং d, নিজের GMR = r′): • 2-Bundle (Twin): GMR_2 = ==√(r′ d)== • 3-Bundle (Equilateral): GMR_3 = ==∛(r′ d^2)== • 4-Bundle (Square): GMR_4 = ==1.09 (r′ d^3)^(1/4)== (যেখানে কর্ণ √2 d হওয়ায় (√2)^(1/4) ≈ 1.0905)।',
          'সুবিধা ১ ও ২ (↓Inductance, ↑Capacitance ও ↑SIL): বান্ডলিংয়ের ফলে কার্যকর GMR অনেক বেড়ে যাওয়ায় **Inductance L কমে (প্রায় 20–30%)**, **Capacitance C বাড়ে**, Surge Impedance Z_c = √(L/C) কমে এবং **Surge Impedance Loading (SIL = V²/Z_c) ও স্টেডি-স্টেট স্ট্যাবিলিটি লিমিট উল্লেখযোগ্যভাবে বৃদ্ধি পায়**!',
          'সুবিধা ৩ ও ৪ (↓Surface Electric Field → Corona ও Radio Interference হ্রাস): বান্ডল কন্ডাক্টরের কার্যকর ব্যাসার্ধ অনেক বড় হওয়ায় পরিবাহীর পৃষ্ঠে সর্বোচ্চ তড়িৎ ক্ষেত্রের তীব্রতা (Voltage Gradient) কমে যায় ⇒ **Disruptive Critical Voltage V_d বাড়ে ⇒ Corona Loss ও Radio/TV Interference ব্যাপকভাবে কমে যায়!**',
          'বাংলাদেশ PGCB প্রয়োগ: PGCB-এর 230 kV ও 400 kV (যেমন Rooppur–Bogra–Kaliakoir 400 kV, Payra–Gopalganj–Aminbazar 400 kV) লাইনগুলোতে Twin (2-bundle) ও Quad (4-bundle) ACSR/ACCC বান্ডল কন্ডাক্টর ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Capacitance of 1-Phase & 3-Phase Overhead Lines, Charging Current & Charging MVAR',
        body: 'ওভারহেড লাইনের দুটি পরিবাহীর মধ্যবর্তী বায়ু ডাইইলেকট্রিক হিসেবে কাজ করে এবং শান্ট ক্যাপাসিট্যান্স (C) তৈরি করে। ইন্ডাকট্যান্সের সাথে ক্যাপাসিট্যান্সের একটি সূক্ষ্ম ও অত্যন্ত গুরুত্বপূর্ণ পার্থক্য রয়েছে যা পরীক্ষায় বারবার যাচাই করা হয়।',
        bullets: [
          'সবচেয়ে গুরুত্বপূর্ণ পার্থক্য (r বনাম r′): ইন্ডাকট্যান্সে অভ্যন্তরীণ ফ্লাক্স থাকায় **GMR = r′ = 0.7788 r** ব্যবহৃত হয়; কিন্তু পরিবাহীর ভেতরে কোনো স্থির তড়িৎ ক্ষেত্র (Electric Field = 0 inside conductor) থাকে না — সব চার্জ পৃষ্ঠে অবস্থান করে! তাই **ক্যাপাসিট্যান্সের সূত্রে সর্বদা প্রকৃত বাহ্যিক ব্যাসার্ধ r ব্যবহৃত হয় (কখনো 0.7788 r নয়!)**।',
          'Single-Phase 2-Wire Line Capacitance: লাইন-টু-লাইন ক্যাপাসিট্যান্স C_ab = ==[[π ε_0|ln(D / r)]]== F/m এবং প্রতিটি তার থেকে নিরপেক্ষ বিন্দুতে (Line-to-Neutral) ক্যাপাসিট্যান্স এর দ্বিগুণ: C_n = 2 C_ab = ==[[2π ε_0|ln(D / r)]]== F/m (যেখানে ε_0 = 8.854 × 10⁻¹² F/m)।',
          '3-Phase Transposed Line Capacitance (Line-to-Neutral): প্রতিটি ফেজ থেকে নিউট্রালে ক্যাপাসিট্যান্স C_n = ==[[2π ε_0|ln(D_eq / r)]]== F/m = ==[[0.05563|ln(D_eq / r)]]== μF/km, যেখানে D_eq = ∛(D_12 D_23 D_31)।',
          'Bundled Conductors-এর ক্যাপাসিট্যান্স: ক্যাপাসিট্যান্সের জন্য বান্ডলের কার্যকর ব্যাসার্ধ r_b নির্ণয়ে r′-এর পরিবর্তে প্রকৃত r বসে: 2-Bundle: r_b2 = ==√(r d)==, 3-Bundle: r_b3 = ==∛(r d^2)==, 4-Bundle: r_b4 = ==1.09 (r d^3)^(1/4)==। ফলে বান্ডলিং করলে C_n বাড়ে!',
          'Charging Current (I_c): লোড না থাকলেও (Open-circuit line) এই শান্ট ক্যাপাসিট্যান্সের কারণে লাইন ভোল্টেজ থেকে **90° অগ্রগামী (Leading)** চার্জিং কারেন্ট প্রবাহিত হয়: I_c = ==ω C_n V_ph = 2πf C_n [[V_L|√3]]== (A)। এটি সরাসরি লাইনের ভোল্টেজ V_L, কম্পাঙ্ক f এবং দৈর্ঘ্যের সমানুপাতিক!',
          'Reactive Power Generated by Line (Charging MVAR): 3-ফেজ লাইনের ক্যাপাসিট্যান্স নিজেই গ্রিডে রিঅ্যাক্টিভ পাওয়ার সরবরাহ করে: Q_c = 3 V_ph I_c = √3 V_L I_c = ==ω C_n V_L^2== (VAR)। হালকা লোডে অতিরিক্ত Q_c-এর কারণেই Ferranti Effect (ভোল্টেজ বৃদ্ধি) ঘটে!'
        ]
      },
      {
        heading: 'Effect of Earth on Line Capacitance (Method of Images) & Fundamental LC Identity',
        body: 'ওভারহেড লাইনের নিচে পৃথিবী (Earth) একটি বৃহৎ সমবিভব (Equipotential, V = 0) পরিবাহী তল হিসেবে কাজ করে এবং লাইনের তড়িৎ ক্ষেত্রকে প্রভাবিত করে।',
        bullets: [
          'Method of Images (Kelvin’s Method): পৃথিবীর পৃষ্ঠকে শূন্য বিভব তল হিসেবে মডেল করতে হলে ভূমি থেকে h উচ্চতায় থাকা প্রতিটি +q চার্জযুক্ত কন্ডাক্টরের ঠিক নিচে মাটির h গভীরতায় একটি সমান ও বিপরীত চার্জযুক্ত (−q) কাল্পনিক **Image Conductor** কল্পনা করা হয় (দুজনের মধ্যবর্তী দূরত্ব = 2h)।',
          '1-Phase লাইনে পৃথিবীর প্রভাব: পৃথিবী বিবেচনা করলে লাইন-টু-লাইন ক্যাপাসিট্যান্স হয়: C_ab = ==[[π ε_0|ln(D / (r √(1 + (D / 2h)^2)))]]== F/m। যেহেতু √(1 + (D/2h)²) > 1, তাই লগের ভেতরের মান কমে ⇒ হর কমে ⇒ **পৃথিবীর উপস্থিতি লাইনের ক্যাপাসিট্যান্স সামান্য বৃদ্ধি করে!**',
          '3-Phase লাইনে পৃথিবীর প্রভাব: C_n = ==[[2π ε_0|ln(D_eq / r) − ln(H_m / H_s)]]== F/m, যেখানে H_m = ∛(H_12 H_23 H_31) (এক ফেজ থেকে অন্য ফেজের ইমেজের দূরত্ব) এবং H_s = ∛(2h_1 · 2h_2 · 2h_3) (নিজের ইমেজের দূরত্ব)। যেহেতু তির্যক দূরত্ব H_m > উল্লম্ব দূরত্ব H_s, তাই ln(H_m/H_s) > 0 ⇒ হর কমে ⇒ C_n বাড়ে (সাধারণত মাত্র ~0.5%–2%, কারণ h >> D)।',
          'পৃথিবীর প্রভাব কি ইন্ডাকট্যান্সে একই রকম? স্বাভাবিক সুষম ৩-ফেজ লোডে (I_a + I_b + I_c = 0) মাটিতে কোনো রিটার্ন কারেন্ট থাকে না বলে পজিটিভ-সিকোয়েন্স ইন্ডাকট্যান্স L-এর ওপর পৃথিবীর প্রভাব নগণ্য; তবে Earth Fault (Zero-Sequence Current) অবস্থায় Carson’s Equations অনুযায়ী আর্থ রিটার্ন পাথ গুরুত্বপূর্ণ হয়ে ওঠে।',
          'LC গুণফল ও আলোর গতিবেগ: অভ্যন্তরীণ ফ্লাক্স উপেক্ষা করলে (r′ ≈ r) যেকোনো বায়ু-ইনসুলেটেড ওভারহেড লাইনের জন্য L_ext × C_n = ([[μ_0|2π]] ln([[D|r]])) × ([[2π ε_0|ln(D/r)]]) = ==μ_0 ε_0 = [[1|c^2]]==! ফলে তড়িৎ-চৌম্বকীয় তরঙ্গের বেগ v = [[1|√(LC)]] ≈ **3 × 10⁸ m/s** (300,000 km/s) — স্পেসিং ও ব্যাসার্ধের ওপর নিরপেক্ষ!',
          'ওভারহেড বনাম আন্ডারগ্রাউন্ড কেবল প্যারামিটার: কেবলে পরিবাহীগুলো অত্যন্ত কাছাকাছি (D/r খুব ছোট) এবং ডাইইলেকট্রিকের ε_r ≈ 3.5–4.5 হওয়ায় কেবলের **Inductance L অনেক কম** (ওভারহেডের ~1/5 ভাগ) কিন্তু **Capacitance C অত্যন্ত বেশি** (ওভারহেডের ~20–40 গুণ)!'
        ]
      }
    ],
    tables: [
      {
        title: 'Overhead Transmission Conductor Materials & ACSR Engineering Comparison',
        headers: ['Conductor Type', 'Conductivity (% IACS)', 'Tensile Strength', 'Relative Weight', 'Key Characteristics & Grid Application'],
        rows: [
          ['Hard-Drawn Copper', '97%–100%', 'High', 'Heavy (8.9 g/cm³)', 'Best conductivity but very expensive & prone to theft; rare in modern HV lines'],
          ['All-Aluminum (AAC)', '61%', 'Low', 'Very Light (2.7)', 'Used only in short-span urban LV/distribution networks'],
          ['All-Aluminum Alloy (AAAC)', '52.5%', 'High', 'Light', 'High corrosion resistance; ideal for coastal saline areas (Chattogram/Khulna)'],
          ['ACSR (Al + Steel Core)', '61% (Al)', 'Very High', 'Moderate', 'Universal standard for 33/132/230/400 kV PGCB lines; long span & low sag'],
          ['ACAR (Al + Alloy Core)', '56%–59%', 'High', 'Light–Moderate', 'Better current rating & corrosion resistance than ACSR of same diameter'],
          ['Copperweld / Alumoweld', '30%–40%', 'Extremely High', 'Heavy', 'River crossings (Padma/Jamuna) and overhead ground/earth wires'],
          ['HTLS / ACCC (Composite Core)', '63% (Annealed Al)', 'Ultra High', 'Light', 'Operates up to 180–200°C with minimal sag; reconductoring congested PGCB corridors'],
          ['Bundled ACSR (Twin/Quad)', '61% (per sub)', 'Very High', 'Moderate/phase', 'Standard on 230/400 kV lines: lowers X_L, increases SIL, suppresses Corona']
        ]
      },
      {
        title: 'Master Comparison of Transmission Line Inductance & Capacitance Formulas',
        headers: ['Configuration / Parameter', 'Inductance Formula (H/m)', 'Capacitance Formula (F/m)', 'Effective Radius Used', 'Key Exam Insight'],
        rows: [
          ['1-Phase 2-Wire (Per Conductor)', '2 × 10⁻⁷ ln(D / r′)', '2π ε_0 / ln(D / r)  (to neutral)', 'L: r′ = 0.7788r | C: r', 'C_n = 2 C_ab because neutral lies midway'],
          ['1-Phase 2-Wire (Total Loop)', '4 × 10⁻⁷ ln(D / r′)', 'π ε_0 / ln(D / r)  (line-to-line)', 'L: r′ = 0.7788r | C: r', 'L_loop = 2 L_cond; C_ab = 0.5 C_n'],
          ['3-Phase Equilateral (Spacing D)', '2 × 10⁻⁷ ln(D / r′)', '2π ε_0 / ln(D / r)', 'L: r′ | C: r', 'Naturally balanced; transposition unnecessary'],
          ['3-Phase Unsymmetrical Transposed', '2 × 10⁻⁷ ln(D_eq / r′)', '2π ε_0 / ln(D_eq / r)', 'D_eq = ∛(D_12 D_23 D_31)', 'Horizontal d, d, 2d gives D_eq = 1.26 d'],
          ['2-Bundle (Twin, spacing d)', '2 × 10⁻⁷ ln(D_eq / GMR_2)', '2π ε_0 / ln(D_eq / r_b2)', 'GMR_2 = √(r′d) | r_b2 = √(rd)', 'Lowers L (~25%), raises C, raises SIL'],
          ['3-Bundle (Equilateral, spacing d)', '2 × 10⁻⁷ ln(D_eq / GMR_3)', '2π ε_0 / ln(D_eq / r_b3)', 'GMR_3 = ∛(r′d²) | r_b3 = ∛(rd²)', 'Used on 400–500 kV EHV lines'],
          ['4-Bundle (Square, side d)', '2 × 10⁻⁷ ln(D_eq / GMR_4)', '2π ε_0 / ln(D_eq / r_b4)', '1.09(r′d³)^0.25 | 1.09(rd³)^0.25', 'Used on 400–765 kV corridors (Rooppur 400 kV)'],
          ['Internal Inductance (Solid wire)', 'L_int = μ_0 / 8π = 0.5×10⁻⁷', 'Zero internal electric field', 'Independent of r!', 'Never depends on conductor radius or material (if μ_r = 1)'],
          ['Effect of Increasing Spacing D', 'Inductance L INCREASES', 'Capacitance C DECREASES', 'Logarithmic dependence', 'Raises Z_c = √(L/C), lowers SIL, reduces Corona'],
          ['Effect of Earth (Method of Images)', 'Negligible (balanced 3-ph)', 'Capacitance C INCREASES slightly', 'Images at −h below ground', 'Increase is typically 0.2%–2% for normal tower heights']
        ]
      },
      {
        title: 'Factors Affecting Skin Effect, Proximity Effect & Line Parameters',
        headers: ['Physical Parameter (Increased)', 'Skin Effect', 'Proximity Effect', 'Inductance (L)', 'Capacitance (C)', 'Physical Reason'],
        rows: [
          ['Supply Frequency (f)', 'Increases', 'Increases', 'Constant (X_L ↑)', 'Constant (B_C ↑)', 'Skin depth δ = 1/√(πfμσ) shrinks as f increases'],
          ['Conductor Radius (r)', 'Increases', 'Increases', 'Decreases', 'Increases', 'Larger r reduces D/r ratio; current crowds more at surface'],
          ['Magnetic Permeability (μ_r)', 'Increases', 'Increases', 'L_int ↑ (∝ μ_r)', 'No change', 'Higher μ increases internal flux linkage sharply'],
          ['Conductivity (σ)', 'Increases', 'Increases', 'No change', 'No change', 'Lower resistivity enhances eddy-current crowding at skin'],
          ['Conductor Spacing (D)', 'No change', 'Decreases', 'Increases', 'Decreases', 'Larger flux loop raises L; wider dielectric gap lowers C'],
          ['Bundling Sub-conductors', 'Slightly lowers (smaller sub-r)', 'Slightly higher inside bundle', 'Decreases sharply', 'Increases sharply', 'Large effective GMR & r_b reduce ln(D_eq / GMR)'],
          ['Stranding (ACSR vs Solid)', 'Slightly lower', 'Negligible change', 'Slightly lowers (GMR↑)', 'Slightly rises', 'Steel core carries ~0 AC; outer Al ring acts almost hollow'],
          ['Tower Height above Earth (h)', 'No change', 'No change', 'No change', 'Slightly decreases', 'Higher h moves image conductor farther (2h ↑), reducing C']
        ]
      }
    ],
    formulas: [
      'Skin Depth (AC Current Penetration): δ = [[1|√(π f μ σ)]]  (m)  |  For DC (f = 0): δ = ∞ (Zero Skin Effect)',
      'AC Resistance & Temperature Correction: R_2 = R_1 [[T + t_2|T + t_1]]  |  At 50 Hz: R_AC ≈ (1.02 to 1.05) R_DC',
      'Internal Inductance & Self-GMD (GMR): L_int = [[μ_0|8π]] = 0.5 × 10⁻⁷ H/m  |  r′ = e^(−1/4) r = 0.7788 r',
      'Single-Phase 2-Wire Loop Inductance: L_loop = [[μ_0|π]] ln([[D|r′]]) = 4 × 10⁻⁷ ln([[D|r′]]) H/m = 0.4 ln([[D|r′]]) mH/km',
      '3-Phase Per-Phase Inductance (Transposed): L_ph = [[μ_0|2π]] ln([[D_eq|r′]]) = 0.2 ln([[D_eq|r′]]) mH/km  where  D_eq = ∛(D_12 D_23 D_31)',
      'Bundled Conductor GMR (Inductance): GMR_2 = √(r′ d)  |  GMR_3 = ∛(r′ d^2)  |  GMR_4 = 1.09 (r′ d^3)^(1/4)',
      'Single-Phase Capacitance: C_ab = [[π ε_0|ln(D / r)]] F/m (Line-to-Line)  |  C_n = 2 C_ab = [[2π ε_0|ln(D / r)]] F/m (Line-to-Neutral)',
      '3-Phase Line-to-Neutral Capacitance: C_n = [[2π ε_0|ln(D_eq / r)]] F/m = [[0.05563|ln(D_eq / r)]] μF/km  (uses actual radius r!)',
      '3-Phase Charging Current & Charging Reactive Power: I_c = 2πf C_n [[V_L|√3]]  (A)  |  Q_c = 3 V_ph I_c = ω C_n V_L^2  (VAR)',
      'Effect of Earth on 1-Phase Capacitance (Method of Images): C_ab = [[π ε_0|ln(D / (r √(1 + (D / 2h)^2)))]]  F/m'
    ],
    workedExamples: [
      {
        title: 'Hadi Saadat / PGCB AE Classic — 3-Phase Unsymmetrical Transposed Line Inductance & Reactance',
        problem: 'A 132 kV, 50 Hz, 3-phase transposed overhead transmission line has three conductors arranged horizontally with spacings D_12 = 4 m, D_23 = 4 m, and D_31 = 8 m. Each conductor is solid cylindrical with a diameter of 20 mm. Calculate: (a) Equivalent equilateral spacing D_eq, (b) Conductor GMR (r′), (c) Inductance per phase per km (mH/km), and (d) Inductive reactance per phase per km (Ω/km).',
        steps: 'Given Data:\nSpacings: D_12 = 4 m, D_23 = 4 m, D_31 = 8 m\nConductor diameter = 20 mm ⇒ Radius, r = 10 mm = 0.01 m\nFrequency, f = 50 Hz\n\nFormulas:\nD_eq = ∛(D_12 D_23 D_31)  |  r′ = 0.7788 r  |  L = 0.2 ln([[D_eq|r′]]) mH/km  |  X_L = 2πf L\n\nStep 1 (Equivalent Spacing D_eq — GMD):\nD_eq = ∛(4 × 4 × 8) = ∛(128) = ==5.0397 m==\n(শর্টকাট চেক: 1.2599 × 4 = 5.0397 m ✓)\n\nStep 2 (Geometric Mean Radius, r′):\nr′ = 0.7788 × 0.01 m = ==0.007788 m== (বা 7.788 mm)\n\nStep 3 (প্রতি ফেজ ইন্ডাকট্যান্স প্রতি কিমি, L):\n[[D_eq|r′]] = [[5.0397|0.007788]] = 647.11\nln(647.11) = 6.4725\nL = 0.2 × 6.4725 = ==1.2945 mH/km==\n\nStep 4 (প্রতি ফেজ ইন্ডাক্টিভ রিঅ্যাক্ট্যান্স, X_L):\nX_L = 2π × 50 × (1.2945 × 10⁻³)\n= 314.159 × 1.2945 × 10⁻³ = ==0.4067 Ω/km==\n\nAnswer: (a) D_eq = ==5.04 m==  |  (b) r′ = ==7.788 mm==  |  (c) L = ==1.2945 mH/km==  |  (d) X_L = ==0.4067 Ω/km==',
        shortcut: 'Horizontal spacing (d, d, 2d) দেখলেই সরাসরি D_eq = 1.26 d বসাবে! আর 50 Hz-এ X_L(Ω/km) = 0.31416 × L(mH/km)।'
      },
      {
        title: 'PGCB 400 kV EHV Classic — Bundled Conductor (2-Bundle) GMR & Percentage Reduction in Inductance',
        problem: 'A 400 kV, 3-phase transposed line has horizontal phase spacing of 10 m, 10 m, and 20 m. Each phase uses a 2-conductor bundle with sub-conductor spacing d = 40 cm and sub-conductor radius r = 1.5 cm. Calculate: (a) Equivalent spacing D_eq, (b) Bundle GMR (GMR_b), (c) Inductance per phase per km for the bundled line, and (d) Percentage reduction in inductance compared to using a single sub-conductor per phase.',
        steps: 'Given Data:\nPhase spacings: D_12 = 10 m, D_23 = 10 m, D_31 = 20 m\nSub-conductor radius, r = 1.5 cm = 0.015 m\nBundle spacing, d = 40 cm = 0.40 m\n\nFormulas:\nr′ = 0.7788 r  |  GMR_b = √(r′ d)  |  L = 0.2 ln([[D_eq|GMR]]) mH/km\n\nStep 1 (Phase GMD, D_eq):\nD_eq = ∛(10 × 10 × 20) = ∛2000 = ==12.599 m==\n\nStep 2 (একক কন্ডাক্টর r′ এবং 2-Bundle GMR_b):\nr′ = 0.7788 × 0.015 = 0.011682 m\nGMR_b = √(0.011682 × 0.40) = √(0.0046728) = ==0.06836 m== (6.836 cm — প্রায় 6 গুণ বড়!)\n\nStep 3 (একক কন্ডাক্টর বনাম বান্ডল কন্ডাক্টরের ইন্ডাকট্যান্স):\nএকক কন্ডাক্টরের জন্য:\nL_single = 0.2 ln([[12.599|0.011682]]) = 0.2 × ln(1078.5) = 0.2 × 6.9833 = ==1.3967 mH/km==\n\n2-Bundle কন্ডাক্টরের জন্য:\nL_bundle = 0.2 ln([[12.599|0.06836]]) = 0.2 × ln(184.31) = 0.2 × 5.2166 = ==1.0433 mH/km==\n\nStep 4 (ইন্ডাকট্যান্স হ্রাসের শতকরা হার):\n% Reduction = [[L_single − L_bundle|L_single]] × 100%\n= [[1.3967 − 1.0433|1.3967]] × 100% = [[0.3534|1.3967]] × 100% = ==25.30%==\n\nAnswer: (a) D_eq = ==12.60 m==  |  (b) GMR_b = ==0.06836 m==  |  (c) L_bundle = ==1.0433 mH/km==  |  (d) Reduction = ==25.30%==',
        shortcut: 'মাত্র 2-bundle ব্যবহারেই 400 kV লাইনের ইন্ডাকট্যান্স ~25% কমে যায়, ফলে পাওয়ার ট্রান্সফার ক্ষমতা ~33% বেড়ে যায়!'
      },
      {
        title: 'V.K. Mehta / BCS Written Classic — 3-Phase Line Capacitance, Charging Current & Charging MVAR',
        problem: 'A 230 kV, 50 Hz, 100 km long 3-phase transposed transmission line has conductors arranged at the corners of an equilateral triangle of side 5 m. The diameter of each conductor is 25 mm. Calculate: (a) Capacitance to neutral per km (μF/km), (b) Total capacitance per phase for 100 km, (c) Charging current per phase (A), and (d) Total 3-phase charging reactive power (MVAR).',
        steps: 'Given Data:\nLine voltage, V_L = 230 kV  ⇒  V_ph = [[230,000|√3]] = 132,790.6 V\nFrequency, f = 50 Hz  |  Length, l = 100 km\nEquilateral spacing, D = 5 m\nConductor diameter = 25 mm ⇒ Actual radius, r = 12.5 mm = 0.0125 m (সতর্কতা: r′ নয়!)\nε_0 = 8.854 × 10⁻¹² F/m\n\nFormulas:\nC_n = [[2π ε_0|ln(D / r)]] F/m = [[0.05563|ln(D / r)]] μF/km\nI_c = 2πf C_total V_ph  |  Q_c = 3 V_ph I_c\n\nStep 1 (প্রতি কিমি লাইন-টু-নিউট্রাল ক্যাপাসিট্যান্স):\n[[D|r]] = [[5|0.0125]] = 400\nln(400) = 5.9915\nC_n = [[0.05563|5.9915]] = ==0.009285 μF/km== (বা 9.285 nF/km)\n\nStep 2 (100 km লাইনের মোট ফেজ ক্যাপাসিট্যান্স):\nC_total = 0.009285 × 100 = ==0.9285 μF==\n\nStep 3 (প্রতি ফেজ চার্জিং কারেন্ট, I_c):\nI_c = 2π × 50 × (0.9285 × 10⁻⁶) × 132,790.6\n= 314.159 × 0.9285 × 10⁻⁶ × 132,790.6 = ==38.73 A==\n\nStep 4 (মোট ৩-ফেজ চার্জিং রিঅ্যাক্টিভ পাওয়ার, Q_c):\nQ_c = 3 × V_ph × I_c = 3 × 132.7906 kV × 38.73 A\n= 15,430 kVAR = ==15.43 MVAR==\nCheck: Q_c = ω C_total V_L² = 314.159 × 0.9285×10⁻⁶ × (230×10³)² = 15.43 MVAR ✓\n\nAnswer: (a) C_n = ==0.00929 μF/km==  |  (b) C_total = ==0.9285 μF==  |  (c) I_c = ==38.73 A==  |  (d) Q_c = ==15.43 MVAR==',
        shortcut: 'ক্যাপাসিট্যান্সের মান সবসময় ~0.009–0.012 μF/km রেঞ্জে আসে; 2π ε_0 × 1000 = 0.05563 μF/km মুখস্থ রাখলে ক্যালকুলেশন অর্ধেক সময়ে শেষ হয়!'
      },
      {
        title: 'C.L. Wadhwa Classic — Single-Phase Line Loop Inductance, Capacitance & Effect of Earth (Method of Images)',
        problem: 'A single-phase 2-wire overhead transmission line has two solid conductors spaced D = 2 m apart, each of radius r = 1 cm, strung horizontally at a height h = 8 m above the ground. Calculate: (a) Total loop inductance per km (mH/km), (b) Line-to-line capacitance per km neglecting earth, and (c) Line-to-line capacitance per km considering the effect of earth via Method of Images (and the % increase).',
        steps: 'Given Data:\nSpacing, D = 2 m  |  Radius, r = 1 cm = 0.01 m  |  Height above ground, h = 8 m\nε_0 = 8.854 × 10⁻¹² F/m\n\nFormulas:\nL_loop = 0.4 ln([[D|0.7788 r]]) mH/km\nC_ab (no earth) = [[π ε_0|ln(D / r)]] F/m\nC_ab (with earth) = [[π ε_0|ln(D / (r √(1 + (D / 2h)^2)))]] F/m\n\nStep 1 (মোট লুপ ইন্ডাকট্যান্স, L_loop):\nr′ = 0.7788 × 0.01 = 0.007788 m\nL_loop = 0.4 × ln([[2|0.007788]]) = 0.4 × ln(256.81) = 0.4 × 5.5483 = ==2.2193 mH/km==\n\nStep 2 (পৃথিবীর প্রভাব বাদে লাইন-টু-লাইন ক্যাপাসিট্যান্স):\nπ ε_0 × 1000 = 0.027816 μF/km\nln([[D|r]]) = ln([[2|0.01]]) = ln(200) = 5.2983\nC_ab(no earth) = [[0.027816|5.2983]] = ==0.005250 μF/km==\n\nStep 3 (পৃথিবীর প্রভাবসহ ক্যাপাসিট্যান্স — Method of Images):\n[[D|2h]] = [[2|2 × 8]] = [[2|16]] = 0.125\n√(1 + 0.125²) = √(1.015625) = 1.00778\nনতুন হর = ln([[200|1.00778]]) = ln(198.456) = 5.2906\nC_ab(with earth) = [[0.027816|5.2906]] = ==0.005258 μF/km==\n\nStep 4 (শতকরা বৃদ্ধি):\n% Increase = [[0.005258 − 0.005250|0.005250]] × 100% = ==+0.147%==\n\nAnswer: (a) L_loop = ==2.2193 mH/km==  |  (b) C_ab(no earth) = ==0.005250 μF/km==  |  (c) C_ab(earth) = ==0.005258 μF/km== (==+0.147%==)',
        shortcut: 'পৃথিবীর উপস্থিতি সর্বদা ক্যাপাসিট্যান্স সামান্য বাড়ায় (যেহেতু √(1 + (D/2h)²) > 1 হওয়ায় হর কমে); তবে h >> D হলে বৃদ্ধি 1%-এরও কম!'
      },
      {
        title: 'Hadi Saadat / BUET AE Classic — Double-Circuit 3-Phase Vertical Transposed Line (ABC–C′B′A′) Inductance',
        problem: 'A 3-phase double-circuit transposed line has two vertical circuits spaced 6 m apart horizontally. The vertical spacing between adjacent phases in each circuit is 3 m, with phase positions a(0,6), b(0,3), c(0,0) on the left and c′(6,6), b′(6,3), a′(6,0) on the right (all in meters). Each conductor has a radius of 1 cm. Calculate: (a) Mutual GMD, (b) Self-GMD (GMR), and (c) Per-phase inductance in mH/km.',
        steps: 'Given Data:\nCoordinates: a(0,6), b(0,3), c(0,0)  |  c′(6,6), b′(6,3), a′(6,0)\nConductor radius, r = 0.01 m ⇒ r′ = 0.7788 × 0.01 = 0.007788 m\n\nStep 1 (গুরুত্বপূর্ণ জ্যামিতিক দূরত্বগুলো নির্ণয়):\n• উল্লম্ব দূরত্ব: D_ab = D_bc = D_a′b′ = D_b′c′ = 3 m;  D_ac = D_a′c′ = 6 m\n• অনুভূমিক দূরত্ব: D_ac′ = D_bb′ = D_ca′ = 6 m\n• তির্যক (1 ধাপ): D_ab′ = D_a′b = D_bc′ = D_b′c = √(6² + 3²) = √45 = 6.7082 m\n• কর্ণ (2 ধাপ): D_aa′ = D_cc′ = √(6² + 6²) = √72 = 8.4853 m\n\nStep 2 (প্রতিটি ফেজ-জোড়ার GMD এবং মোট Mutual GMD):\nD_AB = (D_ab · D_ab′ · D_a′b · D_a′b′)^(1/4) = (3 × 6.7082 × 6.7082 × 3)^(1/4) = √(3 × 6.7082) = ==4.4860 m==\nপ্রতিসাম্যের কারণে D_BC = D_AB = ==4.4860 m==\nD_CA = (D_ca · D_ca′ · D_c′a · D_c′a′)^(1/4) = (6 × 6 × 6 × 6)^(1/4) = ==6.0000 m==\nমোট Mutual GMD = ∛(D_AB · D_BC · D_CA) = ∛(4.4860 × 4.4860 × 6.0000) = ∛(120.745) = ==4.9426 m==\n\nStep 3 (প্রতিটি ফেজের Self-GMD এবং মোট GMR):\nD_sa = √(r′ × D_aa′) = √(0.007788 × 8.4853) = ==0.25707 m==\nD_sb = √(r′ × D_bb′) = √(0.007788 × 6.0000) = ==0.21617 m==\nD_sc = √(r′ × D_cc′) = D_sa = ==0.25707 m==\nমোট GMR = ∛(D_sa · D_sb · D_sc) = ∛(0.25707 × 0.21617 × 0.25707) = ==0.24264 m==\n\nStep 4 (প্রতি ফেজ ইন্ডাকট্যান্স, L_ph):\nL_ph = 0.2 ln([[GMD|GMR]]) = 0.2 ln([[4.9426|0.24264]]) = 0.2 × ln(20.370) = 0.2 × 3.0141 = ==0.6028 mH/km==\n(লক্ষ্য করো: একক সার্কিটের ~1.25 mH/km-এর প্রায় অর্ধেক!)\n\nAnswer: (a) GMD = ==4.9426 m==  |  (b) GMR = ==0.24264 m==  |  (c) L_ph = ==0.6028 mH/km==',
        shortcut: 'Double-circuit ABC–C′B′A′ বিন্যাসে বিপরীত-কোণে একই ফেজ রাখলে GMR সর্বোচ্চ হয়, ফলে ইন্ডাকট্যান্স একক সার্কিটের প্রায় অর্ধেকে নেমে আসে!'
      }
    ],
    setterTraps: [
      'Capacitance-এ r′ = 0.7788 r বসিয়ে দেওয়া (মহা-ভুল!): কন্ডাক্টরের ভেতরে কোনো তড়িৎ ক্ষেত্র নেই বলে Capacitance-এ সর্বদা প্রকৃত বাহ্যিক ব্যাসার্ধ r বসে; r′ = 0.7788 r শুধু Inductance-এ ব্যবহৃত হয়!',
      '1-Phase 2-Wire লাইনের লুপ ইন্ডাকট্যান্স বনাম প্রতি-তার ইন্ডাকট্যান্স গুলিয়ে ফেলা: প্রতি তারের জন্য 0.2 ln(D/r′) mH/km, কিন্তু সম্পূর্ণ লুপের (2 wires) জন্য 0.4 ln(D/r′) mH/km! আর 3-Phase-এ প্রতি ফেজ সর্বদা 0.2 ln(D_eq/r′) mH/km।',
      'Internal Inductance L_int = μ_0 / 8π = 0.5 × 10⁻⁷ H/m ব্যাসার্ধ r-এর ওপর নির্ভর করে বলে ভুল ধারণা করা — এটি ব্যাসার্ধের ওপর সম্পূর্ণ নিরপেক্ষ!',
      '1-Phase Line-to-Neutral বনাম Line-to-Line ক্যাপাসিট্যান্সে 2-এর ফ্যাক্টর উল্টে ফেলা: C_n = 2 C_ab (লুপের দুই ক্যাপাসিটর সিরিজে থাকে বলে C_ab = C_n / 2)!',
      'পৃথিবীর প্রভাব (Method of Images) ক্যাপাসিট্যান্স কমায় বলে ভুল করা — পৃথিবীর উপস্থিতি সর্বদা ক্যাপাসিট্যান্স সামান্য বৃদ্ধি করে (Increases C)!',
      'Skin Effect DC সিস্টেমেও কাজ করে বলে ভুল করা — DC-তে f = 0 ⇒ δ = ∞ ⇒ Skin Effect সম্পূর্ণ শূন্য (R_AC = R_DC)!'
    ],
    uncommonFramework: 'ট্রান্সমিশন লাইন প্যারামিটারের যেকোনো জটিল জ্যামিতি (Composite, Bundled বা Double-Circuit) এলেই দুটি ধাপে ভাঙো: (১) ভিন্ন ফেজের সব দূরত্বের জ্যামিতিক গড় নিয়ে Mutual GMD বের করো, (২) একই ফেজের সব উপ-পরিবাহীর দূরত্বের জ্যামিতিক গড় নিয়ে Self-GMD বের করো — যেখানে Inductance-এর জন্য নিজের দূরত্ব r′ = 0.7788 r এবং Capacitance-এর জন্য নিজের দূরত্ব r বসাবে। শেষে L = 0.2 ln(GMD/GMR) mH/km এবং C_n = 0.05563 / ln(GMD/r_b) μF/km!',
    mcqs: [
      {
        q: 'The internal inductance per unit length of a solid cylindrical non-magnetic conductor carrying uniform current is:',
        options: ['Proportional to radius r', 'Inversely proportional to radius r', 'Independent of radius r and equal to 0.5 × 10⁻⁷ H/m', 'Zero at 50 Hz'],
        ans: 2,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Formula:\nL_int = [[μ_0|8π]] = [[4π × 10⁻⁷|8π]] = ==0.5 × 10⁻⁷ H/m==\nএতে ব্যাসার্ধ r নেই, তাই এটি ব্যাসার্ধের ওপর সম্পূর্ণ নিরপেক্ষ।'
      },
      {
        q: 'What is the Geometric Mean Radius (GMR) r′ of a solid round conductor of radius r?',
        options: ['0.500 r', '0.707 r', '0.7788 r', '0.866 r'],
        ans: 2,
        examTag: 'BPDB AE / DESCO AE',
        tag: 'BPDB AE / DESCO AE',
        exp: 'Formula:\nr′ = e^(−1/4) r = ==0.7788 r== (কারণ অভ্যন্তরীণ ইন্ডাকট্যান্সের [[1|4]] পদটি ln(e^(1/4)) আকারে লগের ভেতরে ঢুকে যায়)।'
      },
      {
        q: 'In calculating the capacitance of an overhead transmission line, the conductor radius used in the denominator ln(D/r) is:',
        options: ['GMR r′ = 0.7788 r', 'Actual outer radius r', 'Half of the radius (r/2)', '2r (diameter)'],
        ans: 1,
        examTag: 'PGCB AE / BUET AE',
        tag: 'PGCB AE / BUET AE',
        exp: 'Concept:\nপরিবাহীর ভেতরে কোনো তড়িৎ ক্ষেত্র থাকে না — সব চার্জ বাইরের পৃষ্ঠে থাকে। তাই ক্যাপাসিট্যান্সের সূত্রে সর্বদা ==Actual outer radius r== বসে (কখনো 0.7788 r নয়)।'
      },
      {
        q: 'The Skin Effect in an HVDC transmission line is:',
        options: ['Maximum at the center', 'Double that of 50 Hz AC', 'Zero', 'Proportional to line voltage'],
        ans: 2,
        examTag: 'BCS Tech EEE / DPDC AE',
        tag: 'BCS Tech EEE / DPDC AE',
        exp: 'Formula:\nδ = [[1|√(π f μ σ)]]\nDC-তে f = 0 ⇒ δ = ∞ ⇒ কারেন্ট পুরো প্রস্থচ্ছেদে সমানভাবে প্রবাহিত হয় ⇒ Skin Effect = ==Zero==।'
      },
      {
        q: 'If the supply frequency of a transmission line increases by 4 times, the skin depth δ becomes:',
        options: ['4 times', '2 times', 'Half (1/2)', 'One-fourth (1/4)'],
        ans: 2,
        examTag: 'BUET AE / NESCO AE',
        tag: 'BUET AE / NESCO AE',
        exp: 'Formula:\nδ ∝ [[1|√f]]\nStep 1: f নতুন = 4f ⇒ δ_new = [[δ|√4]] = ==[[δ|2]] (Half)==।'
      },
      {
        q: 'Why is a galvanized steel core placed at the center of an ACSR conductor?',
        options: ['To carry the bulk of AC load current', 'To provide high mechanical tensile strength while outer aluminum carries current', 'To increase capacitance of the line', 'To reduce conductor weight'],
        ans: 1,
        examTag: 'PGCB AE / BREB AE',
        tag: 'PGCB AE / BREB AE',
        exp: 'Concept:\nঅ্যালুমিনিয়ামের যান্ত্রিক টান সহ্যক্ষমতা কম; তাই কেন্দ্রে স্টিল কোর ==Mechanical Tensile Strength== জোগায়, আর Skin Effect ও উচ্চ পরিবাহিতার কারণে বাইরের অ্যালুমিনিয়াম AC কারেন্ট বহন করে।'
      },
      {
        q: 'A 3-phase transmission line has horizontal flat spacing of 3 m, 3 m, and 6 m between phases. What is the equivalent equilateral spacing D_eq after transposition?',
        options: ['3.00 m', '3.78 m', '4.00 m', '4.24 m'],
        ans: 1,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Formula:\nD_eq = ∛(D_12 D_23 D_31)\nStep 1: D_eq = ∛(3 × 3 × 6) = ∛54 = 3 × ∛2 = 3 × 1.2599 = ==3.78 m=='
      },
      {
        q: 'The primary purpose of transposing a 3-phase unsymmetrically spaced overhead transmission line is to:',
        options: ['Reduce corona loss to zero', 'Equalize the average inductance and capacitance per phase and reduce interference with adjacent communication lines', 'Increase the surge impedance of the line', 'Eliminate skin effect'],
        ans: 1,
        examTag: 'BPDB AE / WZPDCL AE',
        tag: 'BPDB AE / WZPDCL AE',
        exp: 'Concept:\nTransposition-এর ফলে প্রতিটি ফেজ সমানভাবে ৩টি অবস্থানে থাকে, ফলে ৩ ফেজের গড় ইন্ডাকট্যান্স ও ক্যাপাসিট্যান্স ==সমান (Balanced)== হয় এবং কমিউনিকেশন লাইনে ইন্ডাক্টিভ ইন্টারফেয়ারেন্স কমে।'
      },
      {
        q: 'A 2-conductor bundle has sub-conductor spacing d = 40 cm and each sub-conductor has GMR r′ = 1 cm. What is the bundle GMR (GMR_b)?',
        options: ['20.5 cm', '6.32 cm', '4.00 cm', '2.00 cm'],
        ans: 1,
        examTag: 'PGCB AE / BUET AE',
        tag: 'PGCB AE / BUET AE',
        exp: 'Formula:\nGMR_b = √(r′ d)\nStep 1: GMR_b = √(1 × 40) = √40 = ==6.325 cm=='
      },
      {
        q: 'Replacing a single conductor per phase with bundled conductors on a 400 kV transmission line causes:',
        options: ['Inductance to increase and Capacitance to decrease', 'Inductance to decrease, Capacitance to increase, and Corona loss to decrease', 'Both Inductance and Capacitance to decrease', 'Surge Impedance Z_c to increase'],
        ans: 1,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Concept:\nBundling-এ GMR ও কার্যকর ব্যাসার্ধ অনেক বেড়ে যায় ⇒ ==L কমে, C বাড়ে==, Z_c = √(L/C) কমে (SIL বাড়ে) এবং পৃষ্ঠের ইলেকট্রিক ফিল্ড কমে যাওয়ায় ==Corona Loss কমে==!'
      },
      {
        q: 'For a single-phase 2-wire transmission line, the relation between line-to-neutral capacitance C_n and line-to-line capacitance C_ab is:',
        options: ['C_n = C_ab', 'C_n = 0.5 C_ab', 'C_n = 2 C_ab', 'C_n = √3 C_ab'],
        ans: 2,
        examTag: 'DESCO AE / DPDC AE',
        tag: 'DESCO AE / DPDC AE',
        exp: 'Concept:\nদুটি তারের মাঝে নিউট্রাল বিন্দুতে দুটি সমান C_n সিরিজে যুক্ত থাকে ⇒ C_ab = [[C_n|2]] ⇒ ==C_n = 2 C_ab==।'
      },
      {
        q: 'When the effect of earth is taken into account (Method of Images), the capacitance of an overhead transmission line:',
        options: ['Decreases slightly', 'Increases slightly', 'Remains strictly unchanged', 'Becomes double'],
        ans: 1,
        examTag: 'BCS Tech EEE / BPDB AE',
        tag: 'BCS Tech EEE / BPDB AE',
        exp: 'Concept:\nভূমির নিচে বিপরীত চার্জের Image Conductor-এর কারণে লগারিদমের হর কমে যায়, ফলে ওভারহেড লাইনের ক্যাপাসিট্যান্স ==সামান্য বৃদ্ধি পায় (Increases slightly)==।'
      },
      {
        q: 'If the distance D between conductors of an overhead transmission line is increased while keeping radius constant, then:',
        options: ['Both L and C increase', 'L increases and C decreases', 'L decreases and C increases', 'Both L and C decrease'],
        ans: 1,
        examTag: 'EGCB AE / NWPGCL AE',
        tag: 'EGCB AE / NWPGCL AE',
        exp: 'Formulas:\nL ∝ ln([[D|r′]]) এবং C ∝ [[1|ln(D/r)]]\nতাই D বাড়লে ln(D/r) বাড়ে ⇒ ==L বাড়ে এবং C কমে==।'
      },
      {
        q: 'The charging reactive power (Q_c) generated by a 3-phase transmission line operating at line voltage V_L and angular frequency ω is:',
        options: ['ω C_n V_L', 'ω C_n V_L²', '3 ω C_n V_L²', 'ω C_n V_L² / 3'],
        ans: 1,
        examTag: 'PGCB AE / APSCL AE',
        tag: 'PGCB AE / APSCL AE',
        exp: 'Derivation:\nQ_c = 3 V_ph I_c = 3 V_ph (ω C_n V_ph) = 3 ω C_n ([[V_L|√3]])^2 = ==ω C_n V_L²== (VAR)।'
      },
      {
        q: 'What is the GMR formula for a 4-subconductor square bundle with adjacent sub-conductor spacing d and individual GMR r′?',
        options: ['√(r′ d)', '∛(r′ d²)', '1.09 (r′ d³)^(1/4)', '(r′ d³)^(1/4)'],
        ans: 2,
        examTag: 'BUET AE / PGCB AE',
        tag: 'BUET AE / PGCB AE',
        exp: 'Derivation:\nবর্গের কর্ণ = √2 d। তাই GMR_4 = (r′ × d × d × √2 d)^(1/4) = (√2)^(1/4) (r′ d³)^(1/4) = ==1.09 (r′ d³)^(1/4)==।'
      },
      {
        q: 'A single-phase 2-wire line has D = 1 m and r′ = 0.01 m. Its total loop inductance per km is:',
        options: ['0.921 mH/km', '1.842 mH/km', '0.461 mH/km', '2.763 mH/km'],
        ans: 1,
        examTag: 'DESCO AE / BREB AE',
        tag: 'DESCO AE / BREB AE',
        exp: 'Formula:\nL_loop = 0.4 ln([[D|r′]]) mH/km\nStep 1: L_loop = 0.4 × ln([[1|0.01]]) = 0.4 × ln(100) = 0.4 × 4.6052 = ==1.842 mH/km=='
      },
      {
        q: 'Proximity Effect in parallel current-carrying conductors is most pronounced in:',
        options: ['High-voltage overhead lines with wide spacing', 'Underground cables with closely spaced conductors', 'DC battery busbars', 'Single isolated overhead wire'],
        ans: 1,
        examTag: 'DPDC AE / NESCO AE',
        tag: 'DPDC AE / NESCO AE',
        exp: 'Concept:\nProximity Effect পরিবাহীগুলোর মধ্যবর্তী দূরত্বের ব্যস্তানুপাতিক; তাই অত্যন্ত কাছাকাছি থাকা ==Underground Cables==-এ এটি সর্বাধিক প্রভাব ফেলে।'
      },
      {
        q: 'Ignoring internal flux linkage, the product (L × C) per unit length of any air-insulated overhead transmission line equals:',
        options: ['√(μ_0 / ε_0)', 'μ_0 ε_0 (= 1/c²)', '2π μ_0 ε_0', 'Dependent on conductor spacing D'],
        ans: 1,
        examTag: 'BCS Tech EEE / BUET AE',
        tag: 'BCS Tech EEE / BUET AE',
        exp: 'Proof:\nL_ext × C_n = ([[μ_0|2π]] ln([[D|r]])) × ([[2π ε_0|ln(D/r)]]) = ==μ_0 ε_0 = [[1|c^2]]== (ln(D/r) কেটে যায়!)।'
      },
      {
        q: 'At 50 Hz power frequency, the effective AC resistance of a typical large ACSR overhead conductor compared to its DC resistance is approximately:',
        options: ['0.95 times R_DC', '1.02 to 1.05 times R_DC', '1.50 to 2.00 times R_DC', 'Strictly equal to R_DC'],
        ans: 1,
        examTag: 'WZPDCL AE / BPDB AE',
        tag: 'WZPDCL AE / BPDB AE',
        exp: 'Fact:\n50 Hz-এ স্কিন ও প্রক্সিমিটি ইফেক্টের সম্মিলিত প্রভাবে বড় ACSR কন্ডাক্টরের R_AC সাধারণত ==1.02 থেকে 1.05 গুণ R_DC== হয়।'
      },
      {
        q: 'In a 3-phase transposed line, the line-to-neutral capacitance C_n is 0.01 μF/km for a 100 km, 132 kV, 50 Hz line. What is the approximate charging current per phase?',
        options: ['12.0 A', '23.9 A', '41.5 A', '76.2 A'],
        ans: 1,
        examTag: 'PGCB AE / BCS Tech EEE',
        tag: 'PGCB AE / BCS Tech EEE',
        exp: 'Given: C_tot = 0.01 × 100 = 1.0 μF, V_ph = [[132,000|√3]] = 76,210 V, f = 50 Hz\nStep 1: I_c = 2πf C_tot V_ph = 314.16 × 1×10⁻⁶ × 76,210 = ==23.94 A=='
      }
    ],
    written: [
      {
        q: 'Derive from first principles the expression for the internal inductance (L_int = μ_0 / 8π H/m) and total inductance (L = 2 × 10⁻⁷ ln(D/r′) H/m) of a solid cylindrical conductor. Clearly prove why the Geometric Mean Radius is r′ = 0.7788 r.',
        marks: '10 Marks • BCS Technical EEE 200 Written / BUET AE',
        framework: 'অ্যাম্পিয়ারের সূত্র → পরিবাহীর ভেতরে x দূরত্বে H_x ও ফ্লাক্স লিংকেজ সমাকলন করে L_int = μ_0/8π প্রমাণ → বাইরের ফ্লাক্স লিংকেজ L_ext যোগ → 1/4 = ln(e^(1/4)) বসিয়ে r′ = 0.7788 r প্রমাণ।',
        modelAnswer: 'Part (a) — Internal Inductance (L_int) Derivation:\nধরা যাক r ব্যাসার্ধের একটি অসীম দীর্ঘ সলিড নন-ম্যাগনেটিক (μ = μ_0) পরিবাহীতে I কারেন্ট সুষমভাবে প্রবাহিত হচ্ছে।\n\nStep 1 (কেন্দ্র থেকে x ≤ r দূরত্বে আবদ্ধ কারেন্ট ও চৌম্বক ক্ষেত্র):\nI_x = ([[π x^2|π r^2]]) I = [[x^2|r^2]] I\nঅ্যাম্পিয়ারের সূত্রানুসারে: 2πx H_x = I_x  ⇒  H_x = [[I x|2π r^2]]\nফ্লাক্স ঘনত্ব: B_x = μ_0 H_x = [[μ_0 I x|2π r^2]]\n\nStep 2 (dx পুরু ও 1 m দীর্ঘ টিউবে ফ্লাক্স এবং আংশিক ফ্লাক্স লিংকেজ):\ndΦ = B_x × (1 · dx) = [[μ_0 I x|2π r^2]] dx\nএই ফ্লাক্স শুধু ভেতরের [[x^2|r^2]] অংশের কারেন্টকে লিংক করে:\ndλ_int = ([[x^2|r^2]]) dΦ = [[μ_0 I x^3|2π r^4]] dx\n\nStep 3 (0 থেকে r পর্যন্ত সমাকলন):\nλ_int = ∫_0^r [[μ_0 I x^3|2π r^4]] dx = [[μ_0 I|2π r^4]] [ [[r^4|4]] ] = [[μ_0 I|8π]]\n∴ L_int = [[λ_int|I]] = ==[[μ_0|8π]] = 0.5 × 10⁻⁷ H/m== (ব্যাসার্ধ r নিরপেক্ষ!)\n\nPart (b) — External Inductance & Proof of r′ = 0.7788 r:\nকন্ডাক্টরের পৃষ্ঠ (r) থেকে D দূরত্ব পর্যন্ত সম্পূর্ণ কারেন্ট I আবদ্ধ থাকে:\nλ_ext = ∫_r^D [[μ_0 I|2πx]] dx = [[μ_0 I|2π]] ln([[D|r]])\n∴ L_ext = [[μ_0|2π]] ln([[D|r]])\n\nমোট ইন্ডাকট্যান্স:\nL = L_int + L_ext = [[μ_0|8π]] + [[μ_0|2π]] ln([[D|r]])\n= [[μ_0|2π]] [ [[1|4]] + ln([[D|r]]) ]\nযেহেতু [[1|4]] = ln(e^(1/4)), তাই:\nL = [[μ_0|2π]] [ ln(e^(1/4)) + ln([[D|r]]) ] = [[μ_0|2π]] ln([[D|r · e^(−1/4)]])\nএখানে r′ = r · e^(−1/4) = ==0.7788 r== (GMR) এবং [[μ_0|2π]] = 2 × 10⁻⁷ H/m।\n∴ L = ==2 × 10⁻⁷ ln([[D|r′]]) H/m==  (Proved!)'
      },
      {
        q: 'Explain Skin Effect and Proximity Effect physically and mathematically (including the expression for skin depth δ). Why is Skin Effect zero in HVDC systems, and why is ACSR universally chosen for overhead EHV transmission lines?',
        marks: '8 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: 'স্কিন ইফেক্টের ভৌত কারণ (অভ্যন্তরীণ ফ্লাক্স লিংকেজ → কেন্দ্রের উচ্চ X_L) → Skin Depth সূত্র ও প্রভাবক ৪টি ফ্যাক্টর → প্রক্সিমিটি ইফেক্ট → HVDC-তে f=0 ব্যাখ্যা → ACSR-এর গঠন ও সুবিধা।',
        modelAnswer: '1. Skin Effect (ভৌত ব্যাখ্যা ও গাণিতিক সূত্র):\nএকটি পরিবাহীকে অসংখ্য সূক্ষ্ম সমান্তরাল ফিলামেন্টের সমষ্টি কল্পনা করলে কেন্দ্রের ফিলামেন্টগুলো বাইরের ফিলামেন্টের তুলনায় বেশি অভ্যন্তরীণ চৌম্বক ফ্লাক্স লিংক করে। ফলে AC প্রবাহে কেন্দ্রের ইন্ডাক্টিভ রিঅ্যাক্ট্যান্স (X_L = 2πfL) বাইরের পৃষ্ঠের তুলনায় বেশি হয় এবং AC কারেন্ট বাইরের ত্বকের (Skin) কাছাকাছি ঘনীভূত হয়ে প্রবাহিত হয়। এর ফলে কার্যকর প্রস্থচ্ছেদ কমে গিয়ে R_AC > R_DC হয়।\n\nSkin Depth সূত্র: δ = ==[[1|√(π f μ σ)]]==\nস্কিন ইফেক্ট বৃদ্ধি পায় যখন: (i) কম্পাঙ্ক f বাড়ে, (ii) পরিবাহীর ব্যাসার্ধ r বাড়ে, (iii) চৌম্বক প্রবেশ্যতা μ বাড়ে, এবং (iv) পরিবাহিতা σ বাড়ে।\n\n2. Proximity Effect:\nপাশাপাশি অবস্থিত দুটি কারেন্টবাহী পরিবাহীর চৌম্বক ক্ষেত্রের পারস্পরিক ক্রিয়ার ফলে কারেন্টের অসম বণ্টন ঘটে (বিপরীতমুখী কারেন্ট কাছের দিকে ও সমমুখী কারেন্ট দূরের দিকে সরে যায়) — একে Proximity Effect বলে। এটিও R_AC বাড়ায় এবং আন্ডারগ্রাউন্ড কেবলে বেশি প্রকট।\n\n3. Why Skin Effect is Zero in HVDC:\nHVDC-তে কম্পাঙ্ক f = 0 ⇒ ইন্ডাক্টিভ রিঅ্যাক্ট্যান্স X_L = 0 এবং স্কিন ডেপথ δ = ∞। ফলে কারেন্ট পরিবাহীর সম্পূর্ণ প্রস্থচ্ছেদে সুষমভাবে প্রবাহিত হয় এবং R_DC-এর সমান ন্যূনতম লস ঘটে।\n\n4. Why ACSR is Universal in Overhead EHV Lines:\nACSR-এর কেন্দ্রে থাকে গ্যালভানাইজড স্টিল স্ট্র্যান্ড এবং বাইরে অ্যালুমিনিয়াম স্ট্র্যান্ড। অ্যালুমিনিয়াম হালকা ও সস্তা কিন্তু টেনসাইল স্ট্রেন্থ কম; স্টিল কোর সেই যান্ত্রিক শক্তি (লম্বা স্প্যান ও কম Sag) দেয়। অন্যদিকে Skin Effect ও উচ্চ রোধাঙ্কের কারণে AC কারেন্ট বাইরের অ্যালুমিনিয়াম স্তরেই সীমাবদ্ধ থাকায় স্টিলের কোরে উল্লেখযোগ্য লস হয় না।'
      },
      {
        q: 'What is Transposition of an overhead transmission line? Derive the expression for the average inductance per phase of a 3-phase unsymmetrically spaced transposed line (D_eq = ∛(D_12 D_23 D_31)). Calculate the inductance per phase per km for a 3-phase transposed line with spacings 2 m, 3 m, and 4 m and conductor diameter 16 mm.',
        marks: '10 Marks • BCS Technical EEE 200 Written / BPDB AE',
        framework: 'ট্রান্সপোজিশনের সংজ্ঞা ও প্রয়োজনীয়তা → ৩টি অবস্থানে ফেজ A-এর ফ্লাক্স লিংকেজ λ_a1, λ_a2, λ_a3 → গড় λ_a নিয়ে I_a+I_b+I_c=0 বসিয়ে L_a = 2×10⁻⁷ ln(D_eq/r′) প্রমাণ → প্রদত্ত ডেটার গাণিতিক সমাধান।',
        modelAnswer: 'Part (a) — Transposition & Derivation:\nঅপ্রতিসম স্পেসিংয়ে (D_12 ≠ D_23 ≠ D_31) তিন ফেজের ইন্ডাকট্যান্স ও ভোল্টেজ ড্রপ অসমান হয়ে যায়। সম্পূর্ণ লাইনকে ৩টি সমান অংশে ভাগ করে কন্ডাক্টরগুলোর অবস্থান চক্রাকারে (1→2→3→1) পরিবর্তন করাকে Transposition বলে।\n\nধরা যাক সুষম ৩-ফেজ কারেন্টের জন্য I_a + I_b + I_c = 0 ⇒ I_b + I_c = −I_a।\nফেজ A-এর ৩টি অংশে ফ্লাক্স লিংকেজ:\n• অবস্থান ১-এ: λ_a1 = 2×10⁻⁷ [ I_a ln([[1|r′]]) + I_b ln([[1|D_12]]) + I_c ln([[1|D_31]]) ]\n• অবস্থান ২-এ: λ_a2 = 2×10⁻⁷ [ I_a ln([[1|r′]]) + I_b ln([[1|D_23]]) + I_c ln([[1|D_12]]) ]\n• অবস্থান ৩-এ: λ_a3 = 2×10⁻⁷ [ I_a ln([[1|r′]]) + I_b ln([[1|D_31]]) + I_c ln([[1|D_23]]) ]\n\nগড় ফ্লাক্স লিংকেজ λ_a = [[λ_a1 + λ_a2 + λ_a3|3]]:\nλ_a = 2×10⁻⁷ [ I_a ln([[1|r′]]) + [[I_b + I_c|3]] ln([[1|D_12 D_23 D_31]]) ]\nI_b + I_c = −I_a বসিয়ে পাই:\nλ_a = 2×10⁻⁷ I_a [ ln([[1|r′]]) + ln(∛(D_12 D_23 D_31)) ] = 2×10⁻⁷ I_a ln([[D_eq|r′]])\n∴ L_a = [[λ_a|I_a]] = ==2 × 10⁻⁷ ln([[D_eq|r′]]) H/m==, যেখানে D_eq = ==∛(D_12 D_23 D_31)== (Proved!)\n\nPart (b) — Numerical Solution:\nGiven: D_12 = 2 m, D_23 = 3 m, D_31 = 4 m, dia = 16 mm ⇒ r = 0.008 m\nStep 1: D_eq = ∛(2 × 3 × 4) = ∛24 = ==2.8845 m==\nStep 2: r′ = 0.7788 × 0.008 = ==0.0062304 m==\nStep 3: L_ph = 0.2 ln([[2.8845|0.0062304]]) = 0.2 × ln(462.97) = 0.2 × 6.1377 = ==1.2275 mH/km=='
      },
      {
        q: 'Why are Bundled Conductors mandatory in 230 kV and 400 kV PGCB transmission lines? State five engineering advantages with mathematical justification, and explain clearly why the actual radius r is used in capacitance formulas whereas r′ = 0.7788 r is used in inductance formulas.',
        marks: '8 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: 'বান্ডল কন্ডাক্টরের গঠন → ৫টি সুবিধা (↓L, ↑C, ↑SIL, ↓Corona/RI, উন্নত কুলিং) গাণিতিক যুক্তিসহ → ইন্ডাকট্যান্স (অভ্যন্তরীণ ফ্লাক্স → r′) বনাম ক্যাপাসিট্যান্স (অভ্যন্তরীণ ইলেকট্রিক ফিল্ড শূন্য → r) ব্যাখ্যা।',
        modelAnswer: 'Part (a) — Five Advantages of Bundled Conductors in 230/400 kV Lines:\nএকটি ফেজে d দূরত্বে ২ বা ৪টি উপ-পরিবাহী রাখলে কার্যকর GMR = √(r′d) একক কন্ডাক্টরের r′-এর চেয়ে অনেক গুণ বড় হয়। এর ৫টি প্রধান সুবিধা:\n1. Lower Inductance (↓X_L): L = 0.2 ln([[D_eq|GMR_b]]) কমে যায় (~20%–30%), ফলে ভোল্টেজ ড্রপ কমে এবং স্টেডি-স্টেট পাওয়ার ট্রান্সফার লিমিট P_max = [[V_S V_R|X_L]] বাড়ে।\n2. Higher Capacitance & Higher SIL: কার্যকর ব্যাসার্ধ r_b = √(rd) বাড়ায় C_n বাড়ে ⇒ Surge Impedance Z_c = √([[L|C]]) কমে ⇒ **SIL = [[V_L^2|Z_c]] উল্লেখযোগ্যভাবে বৃদ্ধি পায়**।\n3. Corona Suppression: বান্ডলের কার্যকর ব্যাসার্ধ বড় হওয়ায় কন্ডাক্টর পৃষ্ঠের সর্বোচ্চ ভোল্টেজ গ্র্যাডিয়েন্ট কমে ⇒ Disruptive Critical Voltage V_d বাড়ে ⇒ **Corona Power Loss মারাত্মকভাবে কমে**।\n4. Reduced Radio & Audible Interference: করোনা ডিসচার্জ কমায় 400 kV লাইনে রেডিও/টিভি ইন্টারফেয়ারেন্স ও হিসিং শব্দ সহনীয় সীমায় থাকে।\n5. Better Thermal Cooling & Current Rating: একই প্রস্থচ্ছেদের একক মোটা তারের চেয়ে বান্ডল কন্ডাক্টরের পৃষ্ঠের ক্ষেত্রফল বেশি হওয়ায় তাপ বিকিরণ দ্রুত হয় এবং স্কিন ইফেক্ট কম হয়।\n\nPart (b) — Why r is used in Capacitance vs r′ = 0.7788 r in Inductance:\n• Inductance-এ: পরিবাহীর ভেতর দিয়ে প্রবাহিত কারেন্ট পরিবাহীর অভ্যন্তরেও চৌম্বক ফ্লাক্স তৈরি করে (L_int = [[μ_0|8π]])। এই অভ্যন্তরীণ ফ্লাক্সকে একত্রিত করে ln([[D|r]])-এর সাথে যোগ করলে r′ = r e^(−1/4) = ==0.7788 r== আসে।\n• Capacitance-এ: গাউসের সূত্রানুসারে একটি পরিবাহীর ভেতরে স্থির তড়িৎ ক্ষেত্র সর্বদা **শূন্য (E_int = 0)** এবং সম্পূর্ণ বৈদ্যুতিক চার্জ কেবল পরিবাহীর **বাইরের পৃষ্ঠে (x = r)** অবস্থান করে। কোনো অভ্যন্তরীণ তড়িৎ ফ্লাক্স না থাকায় সমাকলন r থেকে D পর্যন্ত হয় ⇒ ক্যাপাসিট্যান্সের সূত্রে সর্বদা প্রকৃত ব্যাসার্ধ ==r== বসে।'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: Performance of Transmission Lines (Short, Medium, Long), ABCD Parameters, Ferranti Effect, SIL & HVDC
  // =========================================================================
  {
    id: 'eee-ps-ch3-line-performance-abcd',
    title: 'Chapter 3: Performance of Transmission Lines (Short, Medium, Long), ABCD Parameters, Ferranti Effect, SIL & HVDC',
    textbook: 'V.K. Mehta (Ch. 10) • Hadi Saadat (Ch. 5) • C.L. Wadhwa (Ch. 4) • B.L. Theraja (Vol. III) • BCS Technical EEE 200 Written & PGCB AE',
    basicsBn: 'ট্রান্সমিশন লাইন শুধু বিদ্যুৎ পরিবহনই করে না — এর ভোল্টেজ রেগুলেশন (Voltage Regulation), ট্রান্সমিশন দক্ষতা (Transmission Efficiency), স্টেডি-স্টেট পাওয়ার ট্রান্সফার লিমিট এবং নো-লোড ভোল্টেজ রাইজ (Ferranti Effect) পুরো পাওয়ার গ্রিডের নির্ভরযোগ্যতা নির্ধারণ করে। BCS Technical EEE 200 Written Paper II এবং PGCB, BPDB, DESCO, DPDC, NESCO ও BUET AE পরীক্ষায় Short (< 80 km), Medium (80–240 km: Nominal-T ও Nominal-π) এবং Long (> 240 km: Hyperbolic cosh(γl) ও Z_c sinh(γl)) লাইনের ABCD প্যারামিটার (AD − BC = 1), Zero/Negative Voltage Regulation শর্ত, Ferranti Effect ও Shunt Reactor কম্পেনসেশন, Surge Impedance Loading (SIL = V_L² / Z_c), Series বনাম Shunt Compensation এবং HVDC বনাম HVAC (বাংলাদেশের ভেড়ামারা 1000 MW HVDC Back-to-Back স্টেশন) থেকে নিয়মিত গাণিতিক ও ডেরিভেশন প্রশ্ন আসে। এই অধ্যায়ে V.K. Mehta, Hadi Saadat ও B.L. Theraja-এর ধাঁচে প্রতিটি সূত্র, ফেজর ব্যাখ্যা ও ধাপে ধাপে গাণিতিক সমাধান সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Classification of Transmission Lines & Short Transmission Line Performance (< 80 km)',
        diagram: 'fig-ps-line-models',
        body: 'দৈর্ঘ্য (l) ও অপারেটিং ভোল্টেজের ওপর ভিত্তি করে ওভারহেড ট্রান্সমিশন লাইনকে তিন ভাগে ভাগ করা হয় — Short, Medium এবং Long। লাইনের শান্ট ক্যাপাসিট্যান্স (Y) ও ডিস্ট্রিবিউটেড প্যারামিটার বিবেচনার ওপর এই শ্রেণিবিভাগ নির্ভর করে।',
        bullets: [
          'Short Transmission Line (l < 80 km, V < 20–33 kV): শান্ট ক্যাপাসিট্যান্স ও চার্জিং কারেন্ট নগণ্য (Y ≈ 0) ধরা হয়; শুধু লাম্পড সিরিজ ইম্পিড্যান্স Z = R + jX বিবেচনা করা হয়। এতে I_S = I_R এবং ABCD প্যারামিটার: ==A = 1, B = Z, C = 0, D = 1==।',
          'Medium Transmission Line (80 km ≤ l ≤ 240 km, 33–132 kV): শান্ট ক্যাপাসিট্যান্স উল্লেখযোগ্য হয় এবং এটিকে লাম্পড (Lumped) হিসেবে Nominal-T (মাঝখানে Y) বা Nominal-π (দুই প্রান্তে Y/2) মডেলে বসানো হয়।',
          'Long Transmission Line (l > 240 km, ≥ 230 kV): রেজিস্ট্যান্স, ইন্ডাকট্যান্স ও ক্যাপাসিট্যান্স লাইনের পুরো দৈর্ঘ্যে সুষমভাবে বণ্টিত (Uniformly Distributed) ধরা হয় এবং হাইপারবোলিক ফাংশন cosh(γl) ও sinh(γl) দিয়ে সমাধান করা হয়।',
          'Short Line Voltage Regulation: রিসিভিং প্রান্তে রেটেড লোড সরিয়ে নো-লোড করলে ভোল্টেজের শতকরা পরিবর্তন: %VR = [[|V_R0| − |V_R,FL| | |V_R,FL|]] × 100% = [[|V_S| / |A| − |V_R| | |V_R|]] × 100%। শর্ট লাইনে (A = 1) আসন্ন সূত্র: %VR ≈ [[I_R (R cos φ_R ± X sin φ_R)|V_R]] × 100% (+ Lagging PF, − Leading PF)।',
          'Zero & Negative Voltage Regulation শর্ত: Lagging PF-এ VR সর্বদা পজিটিভ; Unity PF-এ VR = [[I_R R|V_R]] (পজিটিভ); Leading PF-এ যখন R cos φ_R = X sin φ_R অর্থাৎ ==tan φ_R = [[R|X]]== হয় তখন **Zero Voltage Regulation** পাওয়া যায়, এবং tan φ_R > R/X হলে **Negative Voltage Regulation** (V_R > V_S) ঘটে!',
          'Maximum Voltage Regulation শর্ত: Lagging PF-এ যখন ==tan φ_R = [[X|R]]== (অর্থাৎ লোড ফেজ কোণ φ_R = লাইন ইম্পিড্যান্স কোণ θ) হয়, তখন ভোল্টেজ রেগুলেশন **সর্বোচ্চ** হয়: VR_max = [[I_R Z|V_R]]।'
        ]
      },
      {
        heading: 'Medium Transmission Lines (Nominal-T & Nominal-π) and Generalized ABCD Constants',
        body: 'যেকোনো লিনিয়ার, প্যাসিভ ও বাইলেটারাল টু-পোর্ট ট্রান্সমিশন নেটওয়ার্ককে [V_S; I_S] = [A B; C D] [V_R; I_R] আকারে প্রকাশ করা যায় — একে Generalized Circuit Constants বা ABCD Parameters বলে।',
        bullets: [
          'ABCD প্যারামিটারের ভৌত অর্থ ও একক: **A = [[V_S|V_R]]|(I_R=0)** (Voltage Ratio, এককবিহীন), **B = [[V_S|I_R]]|(V_R=0)** (Short-circuit Transfer Impedance, Ω), **C = [[I_S|V_R]]|(I_R=0)** (Open-circuit Transfer Admittance, S বা mho), এবং **D = [[I_S|I_R]]|(V_R=0)** (Current Ratio, এককবিহীন)।',
          'Reciprocity ও Symmetry শর্ত: যেকোনো প্যাসিভ লিনিয়ার নেটওয়ার্কের জন্য সর্বদা ==AD − BC = 1== (Reciprocal); আর যেকোনো সুষম (Symmetrical) ট্রান্সমিশন লাইনের জন্য ==A = D==।',
          'Nominal-π Model (সবচেয়ে জনপ্রিয় ও লোড-ফ্লো স্ট্যান্ডার্ড): মোট শান্ট অ্যাডমিট্যান্স Y-কে দুই প্রান্তে [[Y|2]] করে ভাগ করা হয়। এর ABCD প্যারামিটার: **A = D = 1 + [[YZ|2]]**, **B = Z**, এবং **C = Y(1 + [[YZ|4]])**। লক্ষ্য করো: এখানে নতুন কোনো মধ্যবর্তী নোড তৈরি হয় না!',
          'Nominal-T Model: মোট সিরিজ ইম্পিড্যান্স Z-কে দুই অর্ধে [[Z|2]] ভাগ করে মাঝখানে সম্পূর্ণ Y বসানো হয়। এর ABCD প্যারামিটার: **A = D = 1 + [[YZ|2]]**, **B = Z(1 + [[YZ|4]])**, এবং **C = Y**।',
          'Nominal-π বনাম Nominal-T তুলনা: দুটিরই A এবং D হুবহু সমান (1 + YZ/2), কিন্তু B ও C-তে (1 + YZ/4) ফ্যাক্টরটি স্থান বিনিময় করে! পাওয়ার সিস্টেম লোড-ফ্লো সফটওয়্যারে (ETAP, PSS/E) Nominal-π ব্যবহৃত হয় কারণ এতে অতিরিক্ত মধ্যবর্তী বাস যোগ হয় না।',
          'দুটি নেটওয়ার্কের ক্যাসকেড (Series) ও প্যারালাল সংযোগ: দুটি লাইন সিরিজে থাকলে মোট ABCD ম্যাট্রিক্স = [A_1 B_1; C_1 D_1] × [A_2 B_2; C_2 D_2] (ম্যাট্রিক্স গুণন); দুটি অভিন্ন লাইন প্যারালালে থাকলে A_eq = A, B_eq = [[B|2]], C_eq = 2C, D_eq = D।'
        ]
      },
      {
        heading: 'Long Transmission Lines (> 240 km), Propagation Constant γ & Equivalent-π Model',
        body: 'দীর্ঘ লাইনে (যেমন PGCB-এর 400 kV Payra–Gopalganj–Aminbazar বা Rooppur–Bogra–Kaliakoir করিডোর) লাম্পড মডেল ভুল ফলাফল দেয়; তাই ডিফারেনশিয়াল সমীকরণ সমাধান করে এক্সাক্ট ডিস্ট্রিবিউটেড মডেল ব্যবহার করা হয়।',
        bullets: [
          'Propagation Constant (γ): প্রতি একক দৈর্ঘ্যে z = r + jωL এবং y = g + jωC হলে ==γ = √(zy) = α + jβ== (m⁻¹ বা km⁻¹)। এখানে **α = Attenuation Constant** (Np/km, ভোল্টেজ/কারেন্টের ক্ষয় নির্ধারণ করে) এবং **β = Phase Constant** (rad/km, প্রতি কিমি ফেজ শিফট নির্ধারণ করে)।',
          'Characteristic / Surge Impedance (Z_c): ==Z_c = √([[z|y]])== Ω। লসলেস লাইনে (r = 0, g = 0) এটি সম্পূর্ণ বাস্তব রোধ হয়: ==Z_c = √([[L|C]])== Ω — ওভারহেড লাইনে ~**300–400 Ω** (বান্ডল 400 kV লাইনে ~260–320 Ω) এবং আন্ডারগ্রাউন্ড কেবলে ~**40–60 Ω**।',
          'Exact Long-Line ABCD প্যারামিটার: **A = D = cosh(γl)**, **B = Z_c sinh(γl)**, এবং **C = [[1|Z_c]] sinh(γl)**। চেক: AD − BC = cosh²(γl) − sinh²(γl) = 1 ✓।',
          'Lossless Long Line (α = 0, γ = jβ): যেহেতু cosh(jβl) = cos(βl) এবং sinh(jβl) = j sin(βl), তাই লসলেস লাইনে ==A = D = cos(βl)==, ==B = j Z_c sin(βl)==, এবং ==C = j [[1|Z_c]] sin(βl)==।',
          'Wave Velocity ও Wavelength: লসলেস ওভারহেড লাইনে তরঙ্গের বেগ v = [[ω|β]] = [[1|√(LC)]] ≈ **3 × 10⁸ m/s**। 50 Hz-এ পূর্ণ তরঙ্গদৈর্ঘ্য λ = [[v|f]] = [[3 × 10^8|50]] = ==6,000 km== (এবং 60 Hz-এ 5,000 km)। প্রতি 100 km-এ ফেজ শিফট βl ≈ **6°**।',
          'Equivalent-π (Exact-π) Model: দীর্ঘ লাইনের এক্সাক্ট আচরণকে লাম্পড π সার্কিটে প্রকাশ করলে: Z′ = Z [[sinh(γl)|γl]] এবং [[Y′|2]] = [[Y|2]] [[tanh(γl / 2)|γl / 2]]। এখানে correction factor ব্যবহার করে Nominal-π-কে 100% নির্ভুল করা হয়।'
        ]
      },
      {
        heading: 'Ferranti Effect (No-Load Voltage Rise) & Shunt Reactor Compensation',
        body: 'দীর্ঘ বা মাঝারি EHV ট্রান্সমিশন লাইন যখন নো-লোড বা অত্যন্ত হালকা লোডে (Light Load, যেমন বাংলাদেশের গভীর রাতে অফ-পিক আওয়ারে) চলে, তখন রিসিভিং প্রান্তের ভোল্টেজ সেন্ডিং প্রান্তের ভোল্টেজের চেয়ে বেড়ে যায় — এই বিখ্যাত ঘটনাকে Ferranti Effect বলে।',
        bullets: [
          'ভৌত কারণ (Physical Mechanism): নো-লোড অবস্থায় লাইনটি মূলত একটি বিশাল শান্ট ক্যাপাসিটর হিসেবে কাজ করে এবং বড় **Leading Charging Current (I_c)** টানে। এই লিডিং কারেন্ট লাইনের সিরিজ ইন্ডাকট্যান্সের (jX_L) মধ্য দিয়ে প্রবাহিত হয়ে ভোল্টেজ ড্রপের পরিবর্তে **ভোল্টেজ বৃদ্ধি (Voltage Rise)** ঘটায় (V_R = V_S − jX_L I_c, যেখানে I_c = +jωC V ⇒ −jX_L(jωC V) = +ω²LC V > 0)!',
          'গাণিতিক সূত্র (Exact ও Approximate): লসলেস লাইনে নো-লোডে V_S = V_R cos(βl) ⇒ ==V_R = [[V_S|cos(βl)]]== > V_S (কারণ 0 < cos(βl) < 1)। টেইলর সিরিজ cos(βl) ≈ 1 − [[(βl)^2|2]] বসালে ভোল্টেজ বৃদ্ধি: ==ΔV = V_R − V_S ≈ [[ω^2 L C l^2|2]] V_S = [[ω^2 l^2|2 v^2]] V_S==।',
          'গুরুত্বপূর্ণ অনুপাত: Ferranti ভোল্টেজ বৃদ্ধি লাইনের দৈর্ঘ্যের **বর্গের সমানুপাতিক (ΔV ∝ l²)** এবং কম্পাঙ্কের বর্গের সমানুপাতিক (ΔV ∝ f²)! 300 km, 50 Hz ওভারহেড লাইনে নো-লোড ভোল্টেজ বৃদ্ধি ~**5%**, আর 500 km লাইনে ~**14%**!',
          'আন্ডারগ্রাউন্ড কেবলে Ferranti Effect: কেবলে প্রতি কিমি ক্যাপাসিট্যান্স ওভারহেড লাইনের 20–40 গুণ বেশি এবং তরঙ্গবেগ v = c / √ε_r ≈ 1.5 × 10⁸ m/s (প্রায় অর্ধেক) হওয়ায় **স্বল্প দৈর্ঘ্যের কেবলেও (30–50 km)** মারাত্মক Ferranti Effect দেখা দেয়!',
          'ক্ষতিকর প্রভাব: রিসিভিং প্রান্তের অপ্রত্যাশিত ওভারভোল্টেজ (যেমন 400 kV লাইনে > 420–440 kV) সাবস্টেশনের ট্রান্সফরমার, সার্কিট ব্রেকার ও সার্জ অ্যারেস্টারের ইনসুলেশন নষ্ট করে দিতে পারে।',
          'প্রতিকার (Mitigation — Shunt Reactors): রিসিভিং প্রান্তে (এবং খুব দীর্ঘ লাইনে মধ্যবর্তী সাবস্টেশনে) **Shunt Inductors / Shunt Reactors** সংযোগ করা হয়, যা লাইনের অতিরিক্ত লিডিং চার্জিং MVAR শোষণ (Absorb) করে ভোল্টেজকে 1.0 p.u.-এ নামিয়ে আনে (PGCB 400 kV সাবস্টেশনে 50–80 MVAR বাস ও লাইন রিঅ্যাক্টর ব্যবহৃত হয়)।'
        ]
      },
      {
        heading: 'Surge Impedance Loading (SIL), Power Transfer Limit & Series vs Shunt Compensation',
        body: 'একটি ট্রান্সমিশন লাইন ঠিক কত MW বিদ্যুৎ নিরবচ্ছিন্ন ও সমতল ভোল্টেজ প্রোফাইল (Flat Voltage Profile) বজায় রেখে পরিবহন করতে পারে, তার সবচেয়ে গুরুত্বপূর্ণ মানদণ্ড হলো Surge Impedance Loading (SIL)।',
        bullets: [
          'Surge Impedance Loading (SIL)-এর সংজ্ঞা: কোনো লসলেস লাইনের রিসিভিং প্রান্তে ঠিক তার সার্জ ইম্পিড্যান্সের (Z_c) সমান বিশুদ্ধ রেজিস্টিভ লোড সংযোগ করলে যে পাওয়ার প্রবাহিত হয় তাকে SIL বলে: ==SIL = [[V_L^2|Z_c]]== MW (যেখানে V_L = লাইন-টু-লাইন ভোল্টেজ kV, Z_c = Ω)।',
          'SIL অবস্থার জাদুকরী বৈশিষ্ট্য: SIL-এ লাইনের ভেতর উৎপন্ন শান্ট ক্যাপাসিটিভ রিঅ্যাক্টিভ পাওয়ার (Q_c = ωC V²) এবং শোষিত সিরিজ ইন্ডাক্টিভ রিঅ্যাক্টিভ পাওয়ার (Q_L = ωL I²) **হুবহু সমান হয় (Q_c = Q_L)** ⇒ নেট রিঅ্যাক্টিভ পাওয়ার বিনিময় শূন্য ⇒ পুরো লাইনে **Flat Voltage Profile (|V_S| = |V_R|)** এবং Unity PF বজায় থাকে!',
          'লোড বনাম SIL আচরণ: লোড **< SIL** হলে লাইন নেট রিঅ্যাক্টিভ পাওয়ার সরবরাহ করে (Capacitive → V_R > V_S → Shunt Reactor দরকার); লোড **> SIL** হলে লাইন নেট রিঅ্যাক্টিভ পাওয়ার শোষণ করে (Inductive → V_R < V_S → Shunt Capacitor দরকার)।',
          'আদর্শ SIL মান (V_L² / Z_c): 132 kV (~45 MW), 230 kV (~135–150 MW), 400 kV (~500–600 MW, বান্ডল কন্ডাক্টর Z_c ≈ 280–320 Ω), এবং 765 kV (~2,200 MW)। লক্ষ্য করো: ভোল্টেজ দ্বিগুণ করলে SIL **৪ গুণ** বাড়ে!',
          'Steady-State Power Transfer Equation: লসলেস লাইনে P = ==[[V_S V_R|X]] sin δ== (যেখানে δ = পাওয়ার অ্যাঙ্গেল বা লোড অ্যাঙ্গেল)। তাত্ত্বিক সর্বোচ্চ ক্ষমতা P_max = [[V_S V_R|X]] (δ = 90°), তবে স্থায়িত্বের (Stability Margin) জন্য ব্যবহারিক সীমা δ ≤ **30°–35°** রাখা হয়।',
          'Series Capacitor বনাম Shunt Compensation: **Series Capacitor** লাইনের কার্যকর রিঅ্যাক্ট্যান্স কমিয়ে X_eff = X_L − X_C করে ⇒ **P_max ও ট্রানজিয়েন্ট স্ট্যাবিলিটি সরাসরি বাড়ায়** (কিন্তু সাব-সিনক্রোনাস রেজোন্যান্স SSR ঝুঁকি থাকে)। **Shunt Capacitor** হেভি লোডে ভোল্টেজ ও পাওয়ার ফ্যাক্টর উন্নত করে; **Shunt Reactor** হালকা লোডে Ferranti ওভারভোল্টেজ দমন করে।'
        ]
      },
      {
        heading: 'HVDC vs HVAC Transmission, Breakeven Distance & Bangladesh Bheramara HVDC Station',
        body: 'দীর্ঘ দূরত্বে বিপুল পরিমাণ বিদ্যুৎ পরিবহন, সমুদ্রের তলদেশ দিয়ে কেবল সংযোগ এবং দুটি অসিনক্রোনাস গ্রিডকে যুক্ত করার জন্য High Voltage Direct Current (HVDC) প্রযুক্তি আধুনিক পাওয়ার সিস্টেমে অপরিহার্য।',
        bullets: [
          'Breakeven Distance (অর্থনৈতিক সমতা দূরত্ব): HVDC-তে দুটি প্রান্তে অত্যন্ত ব্যয়বহুল কনভার্টার স্টেশন (Rectifier + Inverter, Thyristor/IGBT, ফিল্টার) লাগে, ফলে প্রারম্ভিক টার্মিনাল কস্ট বেশি; কিন্তু লাইন কস্ট (মাত্র ২টি পোল/কন্ডাক্টর, সরু টাওয়ার, কম লস) HVAC-এর চেয়ে কম। ওভারহেড লাইনে Breakeven Distance **600–800 km**, আর সাবমেরিন/আন্ডারগ্রাউন্ড কেবলে মাত্র **40–50 km**!',
          'HVDC-এর কারিগরি সুবিধা: (i) **কোনো Skin Effect নেই** (f = 0 ⇒ R_DC ন্যূনতম), (ii) **কোনো চার্জিং কারেন্ট ও Ferranti Effect নেই** (তাই দৈর্ঘ্যের কোনো সীমা নেই!), (iii) **কোনো Stability Angle (δ) সীমা নেই**, (iv) দুটি ভিন্ন ফ্রিকোয়েন্সি বা অসিনক্রোনাস AC গ্রিডকে নিরাপদে যুক্ত করা যায় (Asynchronous Tie — ফল্ট প্রোপাগেট করে না!), এবং (v) একই ভোল্টেজে করোনা লস ও রেডিও ইন্টারফেয়ারেন্স কম।',
          'HVDC-এর সীমাবদ্ধতা: (i) কনভার্টার স্টেশন অত্যন্ত ব্যয়বহুল, (ii) কনভার্টার প্রচুর হারমোনিক্স (5th, 7th, 11th, 13th) তৈরি করে ও রিঅ্যাক্টিভ পাওয়ার (পুনর্বাহিত পাওয়ারের ~50–60%, LCC-তে) শোষণ করে — তাই বড় AC/DC ফিল্টার ও ক্যাপাসিটর ব্যাংক লাগে, (iii) DC কারেন্টে প্রাকৃতিক জিরো-ক্রসিং (Zero Crossing) না থাকায় **HVDC Circuit Breaker** জটিল ও ব্যয়বহুল, এবং (iv) সরাসরি DC ট্রান্সফরমার দিয়ে ভোল্টেজ স্টেপ-আপ/ডাউন করা যায় না।',
          'HVDC লিংকের ৩ ধরন: **Monopolar** (১টি কন্ডাক্টর + আর্থ/সি রিটার্ন — সাবমেরিন কেবলে), **Bipolar** (১টি +V ও ১টি −V কন্ডাক্টর — সবচেয়ে প্রচলিত, ১ পোল ফল্ট করলে অন্য পোল ৫০% পাওয়ার চালাতে পারে), এবং **Homopolar** (২টি একই নেগেটিভ পোলারিটির কন্ডাক্টর — করোনা লস কম)।',
          'LCC vs VSC HVDC: **LCC (Line-Commutated Converter — Thyristor)** সর্বোচ্চ পাওয়ার (UHVDC ±800 kV, 10 GW+) বহন করে কিন্তু শক্তিশালী AC গ্রিড ও রিঅ্যাক্টিভ পাওয়ার লাগে। **VSC (Voltage-Source Converter — IGBT)** স্বাধীনভাবে P ও Q নিয়ন্ত্রণ করে, Black-Start ক্ষমতা রাখে এবং অফশোর উইন্ড ফার্মের জন্য আদর্শ।',
          'বাংলাদেশের Bheramara HVDC Back-to-Back Station (PGCB): কুষ্টিয়ার ভেড়ামারায় অবস্থিত **2 × 500 MW = 1,000 MW** ক্ষমতার HVDC Back-to-Back সাবস্টেশনটি ভারতের বহরমপুর (400 kV Baharampur) থেকে বাংলাদেশের ভেড়ামারা (400/230 kV) গ্রিডকে অসিনক্রোনাসভাবে সংযুক্ত করেছে (ডিসি লিংক দৈর্ঘ্য = 0 km; এক ভবনেই Rectifier ও Inverter), ফলে ভারতের গ্রিডে ফল্ট বা ফ্রিকোয়েন্সি পরিবর্তন হলেও বাংলাদেশের জাতীয় গ্রিড সম্পূর্ণ সুরক্ষিত থাকে!'
        ]
      }
    ],
    tables: [
      {
        title: 'Comprehensive Comparison of Short, Medium (Nominal-T & Nominal-π) and Long Transmission Line Models',
        headers: ['Parameter / Property', 'Short Line', 'Medium Line (Nominal-T)', 'Medium Line (Nominal-π)', 'Long Line (Exact)'],
        rows: [
          ['Line Length (50 Hz)', '< 80 km', '80 – 240 km', '80 – 240 km', '> 240 km'],
          ['Typical Operating Voltage', '< 20 – 33 kV', '33 – 132 kV', '33 – 132 kV', '≥ 230 kV (230 / 400 / 765 kV)'],
          ['Shunt Capacitance (Y)', 'Neglected (Y = 0)', 'Lumped at center (Y)', 'Split at both ends (Y/2, Y/2)', 'Uniformly distributed'],
          ['Parameter A (= D)', '1', '1 + YZ/2', '1 + YZ/2', 'cosh(γl)  [Lossless: cos(βl)]'],
          ['Parameter B (Ω)', 'Z', 'Z(1 + YZ/4)', 'Z', 'Z_c sinh(γl)  [Lossless: jZ_c sin(βl)]'],
          ['Parameter C (S / mho)', '0', 'Y', 'Y(1 + YZ/4)', '(1/Z_c) sinh(γl)  [Lossless: j(1/Z_c) sin(βl)]'],
          ['Reciprocity Check (AD − BC)', '1 − 0 = 1', '1', '1', 'cosh²(γl) − sinh²(γl) = 1'],
          ['No-Load Receiving Voltage', 'V_R0 = V_S (No Ferranti)', 'V_R0 = V_S / |1 + YZ/2| > V_S', 'V_R0 = V_S / |1 + YZ/2| > V_S', 'V_R0 = V_S / |cosh(γl)| > V_S'],
          ['Load-Flow Software Usage', 'Distribution feeders', 'Rare (adds extra midpoint node)', 'Universal standard (ETAP/PSS/E)', 'Converted to Equivalent-π']
        ]
      },
      {
        title: 'Reactive Power Compensation Techniques in EHV Transmission Systems',
        headers: ['Compensation Device', 'Connection Type', 'Operating Condition', 'Effect on Voltage Profile', 'Effect on P_max & Stability', 'Grid Application (PGCB)'],
        rows: [
          ['Shunt Reactor (Inductor)', 'Parallel (Shunt)', 'No-load / Light load (< SIL)', 'Lowers V_R (Suppresses Ferranti)', 'Slightly lowers P_max if kept ON', '400 kV substations (off-peak night)'],
          ['Shunt Capacitor Bank', 'Parallel (Shunt)', 'Heavy lagging load (> SIL)', 'Boosts V_R & improves PF', 'Moderately raises P_max (via V_R)', '33/132/230 kV load substations'],
          ['Series Capacitor', 'Series in line', 'Heavy load on long lines', 'Reduces voltage drop (X_eff ↓)', 'Sharply increases P_max = V²/(X−X_C)', 'Long 400 kV corridors (beware SSR!)'],
          ['Synchronous Condenser', 'Parallel (Rotating)', 'Dynamic (Over/Under excited)', 'Smooth continuous V control', 'Adds inertia & raises stability', 'Weak grids / HVDC converter buses'],
          ['SVC (TCR + TSC)', 'Parallel (FACTS)', 'Fast dynamic load swings', 'Rapid voltage regulation', 'Damps power oscillations', 'Arc furnaces & EHV grid buses'],
          ['STATCOM (VSC-based)', 'Parallel (FACTS)', 'Low-voltage & dynamic faults', 'Superior Q output even at low V', 'Fastest voltage & stability support', 'Modern 230/400 kV & renewable hubs'],
          ['TCSC (Thyristor Series)', 'Series (FACTS)', 'Long corridors with SSR risk', 'Dynamic X_eff control', 'Boosts P_max & damps SSR', 'Inter-regional EHV tie lines'],
          ['UPFC (Unified Power Flow)', 'Series + Shunt', 'Full P, Q, V control', 'Independent V & angle control', 'Maximum flexibility (most costly)', 'Congested EHV transmission corridors']
        ]
      },
      {
        title: 'Engineering & Economic Comparison: HVAC vs HVDC Transmission Systems',
        headers: ['Comparison Criterion', 'HVAC (3-Phase AC)', 'HVDC (Direct Current)', 'Key Exam Takeaway'],
        rows: [
          ['Number of Conductors', '3 conductors (1 circuit)', '2 conductors (Bipolar) or 1 (Monopolar)', 'HVDC saves ~33% conductor & RoW cost'],
          ['Skin Effect & Proximity Effect', 'Present (R_AC > R_DC)', 'Zero (f = 0 ⇒ R_AC = R_DC)', 'Lower I²R loss per km in HVDC'],
          ['Charging Current & Ferranti', 'Severe on long lines & cables', 'Zero in steady state (f = 0)', 'No distance limit for HVDC cables'],
          ['Stability Limit (δ ≤ 30°)', 'Strict stability limit (~500 km)', 'No angular stability limit', 'HVDC carries full thermal rating'],
          ['Terminal / Substation Cost', 'Low (Transformers & AC breakers)', 'Very High (Converters + Filters)', 'Creates the economic Breakeven Distance'],
          ['Breakeven Distance', 'Cheaper below 600 km (OH)', 'Cheaper above 600–800 km (OH)', 'For submarine cables: only 40–50 km!'],
          ['Voltage Level Transformation', 'Simple via AC Transformers', 'Complex (needs DC-AC-DC converters)', 'AC remains king for distribution grids'],
          ['Circuit Breaking', 'Easy (natural 100 zero-crossings/s)', 'Difficult (no natural current zero)', 'HVDC breakers are complex & expensive'],
          ['Asynchronous Grid Tie', 'Impossible (must match f & phase)', 'Easy (Back-to-Back HVDC)', 'Bheramara 1000 MW (Bangladesh–India)']
        ]
      }
    ],
    formulas: [
      'Short Line Approximate Voltage Regulation: %VR = [[I_R (R cos φ_R ± X sin φ_R)|V_R]] × 100%  (+ Lagging, − Leading)',
      'Zero & Maximum Voltage Regulation Conditions: Zero VR at Leading PF: tan φ_R = [[R|X]]  |  Max VR at Lagging PF: tan φ_R = [[X|R]]',
      'Nominal-π Medium Line ABCD Constants: A = D = 1 + [[YZ|2]]  |  B = Z  |  C = Y(1 + [[YZ|4]])  |  AD − BC = 1',
      'Nominal-T Medium Line ABCD Constants: A = D = 1 + [[YZ|2]]  |  B = Z(1 + [[YZ|4]])  |  C = Y  |  AD − BC = 1',
      'Long Line Propagation Constant & Surge Impedance: γ = √(zy) = α + jβ  |  Z_c = √([[z|y]])  |  Lossless: Z_c = √([[L|C]])',
      'Exact Long Line ABCD Constants: A = D = cosh(γl)  |  B = Z_c sinh(γl)  |  C = [[1|Z_c]] sinh(γl)  |  Lossless: cos(βl), jZ_c sin(βl)',
      'Ferranti Effect (No-Load Voltage Rise): V_R0 = [[V_S|cos(βl)]]  ⇒  ΔV = V_R0 − V_S ≈ [[ω^2 L C l^2|2]] V_S = [[ω^2 l^2|2 v^2]] V_S',
      'Surge Impedance Loading (SIL): SIL = [[V_L^2|Z_c]]  (MW, with V_L in kV and Z_c in Ω)  |  Flat Profile: Q_c = Q_L',
      'Steady-State Power Transfer & Series Compensation: P = [[V_S V_R|X_L − X_C]] sin δ  |  P_max = [[V_S V_R|X_eff]]  (at δ = 90°)',
      'Shunt Reactor MVAR for Flat No-Load Voltage (V_R0 = V_S): Q_sh = [[V_L^2|Z_c]] tan([[βl|2]]) = SIL × tan([[βl|2]])'
    ],
    workedExamples: [
      {
        title: 'V.K. Mehta / BPDB AE Classic — Short Transmission Line Voltage Regulation & Transmission Efficiency',
        problem: 'A 3-phase, 50 Hz, 33 kV, 20 km short overhead transmission line delivers 6 MW at 0.8 lagging power factor at the receiving end. The line resistance is 0.25 Ω/km and inductive reactance is 0.40 Ω/km per phase. Calculate: (a) Total resistance R and reactance X per phase, (b) Load current I_R, (c) Sending-end line voltage V_S (using both exact phasor and approximate formula), (d) Percentage Voltage Regulation, and (e) Transmission Efficiency.',
        steps: 'Given Data:\nReceiving-end line voltage, V_RL = 33 kV  ⇒  V_R (phase) = [[33,000|√3]] = 19,052.56 V\nLoad power, P = 6 MW = 6 × 10⁶ W  |  cos φ_R = 0.8 (lagging)  ⇒  sin φ_R = 0.6\nLength, l = 20 km  |  r = 0.25 Ω/km  |  x = 0.40 Ω/km\n\nFormulas:\nI_R = [[P|√3 V_RL cos φ_R]]  |  V_S (exact) = √((V_R cos φ_R + I_R R)² + (V_R sin φ_R + I_R X)²)\n%VR = [[V_S − V_R|V_R]] × 100%  |  η = [[P|P + 3 I_R² R]] × 100%\n\nStep 1 (মোট রেজিস্ট্যান্স R ও রিঅ্যাক্ট্যান্স X প্রতি ফেজ):\nR = 0.25 × 20 = ==5 Ω==\nX = 0.40 × 20 = ==8 Ω==\n\nStep 2 (লোড কারেন্ট I_R):\nI_R = [[6 × 10^6|√3 × 33,000 × 0.8]] = [[6 × 10^6|45,726.14]] = ==131.22 A==\n\nStep 3 (সেন্ডিং-এন্ড ফেজ ভোল্টেজ V_S — Exact ও Approximate):\n(i) Exact Phasor Method:\nV_R cos φ_R + I_R R = (19,052.56 × 0.8) + (131.22 × 5) = 15,242.05 + 656.08 = 15,898.13 V\nV_R sin φ_R + I_R X = (19,052.56 × 0.6) + (131.22 × 8) = 11,431.54 + 1,049.73 = 12,481.27 V\nV_S (ph) = √(15,898.13² + 12,481.27²) = √(252.75×10⁶ + 155.78×10⁶) = ==20,212.19 V==\n⇒ Sending-end Line Voltage, V_SL = √3 × 20,212.19 = ==35.01 kV==\n\n(ii) Approximate Formula Check:\nV_S (approx) = V_R + I_R (R cos φ_R + X sin φ_R)\n= 19,052.56 + 131.22 × (5 × 0.8 + 8 × 0.6) = 19,052.56 + 131.22 × 8.8 = ==20,207.26 V== (Line: 35.00 kV)\n\nStep 4 (ভোল্টেজ রেগুলেশন, %VR):\n%VR (exact) = [[20,212.19 − 19,052.56|19,052.56]] × 100% = ==6.09%==  (Approx: 6.06%)\n\nStep 5 (লাইন লস ও ট্রান্সমিশন দক্ষতা, η):\n3-Phase Line Loss, P_loss = 3 I_R² R = 3 × (131.22)² × 5 = 258,264 W = ==0.2583 MW==\nη = [[6|6 + 0.2583]] × 100% = [[6|6.2583]] × 100% = ==95.87%==\n\nAnswer: (a) R = ==5 Ω==, X = ==8 Ω==  |  (b) I_R = ==131.22 A==  |  (c) V_SL = ==35.01 kV==  |  (d) %VR = ==6.09%==  |  (e) η = ==95.87%==',
        shortcut: 'শর্ট লাইনের অঙ্কে সর্বদা V_R এবং V_S-কে Phase Voltage (V_L / √3) হিসেবে নিয়ে হিসাব করবে, নাহলে √3-এর মারাত্মক ভুল হবে!'
      },
      {
        title: 'Hadi Saadat / PGCB AE Classic — Medium Line Nominal-π ABCD Parameters & No-Load Ferranti Check',
        diagram: 'fig-ps-line-models',
        problem: 'A 132 kV, 50 Hz, 120 km medium 3-phase transmission line has a total series impedance Z = (15 + j60) Ω/phase and total shunt admittance Y = j4 × 10⁻⁴ S/phase. Using the Nominal-π model, determine: (a) The ABCD parameters in rectangular and polar forms, (b) Verify the reciprocity condition AD − BC = 1, and (c) The no-load receiving-end line voltage when the sending-end line voltage is held at 132 kV.',
        steps: 'Given Data:\nZ = 15 + j60 Ω  |  Y = j4 × 10⁻⁴ S  |  V_SL = 132 kV\n\nFormulas (Nominal-π):\nA = D = 1 + [[YZ|2]]  |  B = Z  |  C = Y(1 + [[YZ|4]])  |  No-Load: V_R0 = [[V_S|A]]\n\nStep 1 (গুণফল YZ নির্ণয়):\nYZ = (j4 × 10⁻⁴)(15 + j60) = j0.006 + j²(0.024) = ==−0.024 + j0.006==\n\nStep 2 (প্যারামিটার A ও D নির্ণয়):\nA = D = 1 + [[−0.024 + j0.006|2]] = 1 − 0.012 + j0.003 = ==0.988 + j0.003==\nপোলার আকারে: |A| = √(0.988² + 0.003²) = ==0.9880==,  ∠A = tan⁻¹([[0.003|0.988]]) = ==+0.174°==\n∴ A = D = ==0.9880 ∠ 0.174°==\n\nStep 3 (প্যারামিটার B ও C নির্ণয়):\nB = Z = ==15 + j60 Ω== = ==61.85 ∠ 75.96° Ω==\nC = Y(1 + [[YZ|4]]) = j4 × 10⁻⁴ (1 − 0.006 + j0.0015)\n= j4 × 10⁻⁴ (0.994 + j0.0015) = ==−6 × 10⁻⁷ + j3.976 × 10⁻⁴ S==\nপোলার আকারে: C = ==3.976 × 10⁻⁴ ∠ 90.09° S==\n\nStep 4 (Reciprocity যাচাই: AD − BC = 1):\nAD = A² = (1 + [[YZ|2]])² = 1 + YZ + [[(YZ)^2|4]]\nBC = Z · Y(1 + [[YZ|4]]) = YZ + [[(YZ)^2|4]]\n∴ AD − BC = (1 + YZ + [[(YZ)^2|4]]) − (YZ + [[(YZ)^2|4]]) = ==1.000== (Verified! ✓)\n\nStep 5 (নো-লোড রিসিভিং-এন্ড ভোল্টেজ — Ferranti Effect):\nনো-লোডে I_R = 0 ⇒ V_S = A V_R0\n|V_R0| = [[|V_S| | |A|]] = [[132|0.9880]] = ==133.60 kV==\n(রিসিভিং প্রান্তে +1.60 kV ভোল্টেজ বৃদ্ধি ঘটেছে!)\n\nAnswer: (a) A = D = ==0.9880 ∠ 0.174°==, B = ==61.85 ∠ 75.96° Ω==, C = ==3.976×10⁻⁴ ∠ 90.09° S==  |  (b) AD − BC = ==1==  |  (c) V_R0 = ==133.60 kV==',
        shortcut: 'যেহেতু YZ-এর বাস্তব অংশ ঋণাত্মক (−ω²LC), তাই |A| = |1 + YZ/2| সর্বদা 1-এর চেয়ে সামান্য কম হয় (0.95–0.99) — এটাই নো-লোডে Ferranti ভোল্টেজ রাইজের গাণিতিক প্রমাণ!'
      },
      {
        title: 'Hadi Saadat / BCS Written Classic — Long Lossless Line Z_c, Exact ABCD & Surge Impedance Loading (SIL)',
        problem: 'A 230 kV, 50 Hz, 300 km long 3-phase lossless overhead transmission line has distributed parameters L = 1.44 mH/km and C = 0.009 μF/km per phase. Calculate: (a) Surge Impedance Z_c, (b) Phase constant β (rad/km) and electrical length βl (rad and degrees), (c) Exact ABCD parameters, (d) Surge Impedance Loading (SIL) in MW, and (e) No-load receiving-end line voltage for V_S = 230 kV.',
        steps: 'Given Data:\nV_L = 230 kV  |  f = 50 Hz (ω = 2π × 50 = 314.159 rad/s)  |  l = 300 km\nL = 1.44 × 10⁻³ H/km  |  C = 0.009 × 10⁻⁶ F/km\n\nFormulas:\nZ_c = √([[L|C]])  |  β = ω √(LC)  |  A = D = cos(βl)  |  B = j Z_c sin(βl)  |  C = j [[1|Z_c]] sin(βl)  |  SIL = [[V_L^2|Z_c]]\n\nStep 1 (সার্জ ইম্পিড্যান্স, Z_c):\nZ_c = √([[1.44 × 10⁻³|0.009 × 10⁻⁶]]) = √(160,000) = ==400.0 Ω==\n\nStep 2 (ফেজ কনস্ট্যান্ট β ও বৈদ্যুতিক দৈর্ঘ্য βl):\n√(LC) = √(1.44 × 10⁻³ × 9 × 10⁻⁹) = √(12.96 × 10⁻¹²) = 3.6 × 10⁻⁶ s/km\n(তরঙ্গবেগ v = [[1|3.6 × 10⁻⁶]] = 277,778 km/s)\nβ = 314.159 × 3.6 × 10⁻⁶ = ==0.001131 rad/km==\nβl = 0.001131 × 300 = ==0.3393 rad== = 0.3393 × [[180°|π]] = ==19.44°==\n\nStep 3 (Exact ABCD প্যারামিটার):\nA = D = cos(19.44°) = ==0.9430 ∠ 0°==\nB = j 400 × sin(19.44°) = j 400 × 0.3328 = ==j 133.13 Ω== (133.13 ∠ 90° Ω)\nC = j [[sin(19.44°)|400]] = j [[0.3328|400]] = ==j 8.32 × 10⁻⁴ S==\n\nStep 4 (Surge Impedance Loading, SIL):\nSIL = [[V_L^2|Z_c]] = [[230^2|400]] = [[52,900|400]] = ==132.25 MW==\n\nStep 5 (নো-লোড রিসিভিং-এন্ড ভোল্টেজ, V_R0):\nV_R0 = [[V_S|cos(βl)]] = [[230|0.9430]] = ==243.90 kV== (+6.04% ভোল্টেজ বৃদ্ধি!)\n\nAnswer: (a) Z_c = ==400 Ω==  |  (b) βl = ==19.44°==  |  (c) A = D = ==0.9430==, B = ==j133.13 Ω==, C = ==j8.32×10⁻⁴ S==  |  (d) SIL = ==132.25 MW==  |  (e) V_R0 = ==243.90 kV==',
        shortcut: 'ক্যালকুলেটরে cos(βl) হিসাব করার সময় রেডিয়ান (RAD) ও ডিগ্রি (DEG) মোড খেয়াল রাখবে — βl = 0.3393 rad = 19.44° (প্রায় প্রতি 100 km-এ ~6°–6.5°)।'
      },
      {
        title: 'PGCB 400 kV Grid Classic — Ferranti Effect Voltage Rise & Shunt Reactor MVAR Sizing',
        problem: 'A 400 kV, 50 Hz, 300 km lossless 3-phase EHV transmission line has wave velocity v = 3 × 10⁸ m/s and surge impedance Z_c = 320 Ω. Calculate: (a) Exact no-load receiving-end voltage V_R0 for V_S = 400 kV and compare with the Ferranti approximation ΔV = (ω² l² / 2 v²) V_S, (b) Surge Impedance Loading (SIL), and (c) Required 3-phase Shunt Reactor MVAR rating at the receiving end to maintain V_R0 = 400 kV (flat profile) at no-load.',
        steps: 'Given Data:\nV_S = 400 kV  |  f = 50 Hz (ω = 314.159 rad/s)  |  l = 300 km = 3 × 10⁵ m\nv = 3 × 10⁸ m/s  |  Z_c = 320 Ω\n\nFormulas:\nβl = [[ω l|v]]  |  V_R0 = [[V_S|cos(βl)]]  |  ΔV_approx = [[ω^2 l^2|2 v^2]] V_S  |  Q_sh = SIL × tan([[βl|2]])\n\nStep 1 (বৈদ্যুতিক দৈর্ঘ্য βl নির্ণয়):\nβl = [[314.159 × 3 × 10^5|3 × 10^8]] = ==0.31416 rad== = ==18.00°==\n\nStep 2 (Exact বনাম Approximate Ferranti ভোল্টেজ বৃদ্ধি):\nExact: V_R0 = [[400|cos(18°)]] = [[400|0.95106]] = ==420.58 kV==  ⇒  ΔV_exact = ==20.58 kV== (+5.15%)\nApprox: ΔV_approx = [[(βl)^2|2]] V_S = [[(0.31416)^2|2]] × 400 = [[0.09870|2]] × 400 = ==19.74 kV== (V_R0 ≈ 419.74 kV)\n\nStep 3 (Surge Impedance Loading, SIL):\nSIL = [[400^2|320]] = [[160,000|320]] = ==500.0 MW==\n\nStep 4 (ফ্ল্যাট ভোল্টেজ প্রোফাইলের জন্য Shunt Reactor-এর MVAR রেটিং):\nরিসিভিং প্রান্তে শান্ট রিঅ্যাক্ট্যান্স X_sh বসালে V_S = V_R [cos(βl) + [[Z_c|X_sh]] sin(βl)]।\nV_R = V_S = 400 kV রাখতে হলে:\n[[1|X_sh]] = [[1 − cos(βl)|Z_c sin(βl)]] = [[tan(βl / 2)|Z_c]]\n∴ Q_sh = [[V_L^2|X_sh]] = [[V_L^2|Z_c]] tan([[βl|2]]) = SIL × tan(9°)\n= 500 × 0.15838 = ==79.19 MVAR== (প্রায় 80 MVAR স্ট্যান্ডার্ড PGCB লাইন রিঅ্যাক্টর!)\n\nAnswer: (a) V_R0 = ==420.58 kV== (ΔV_approx = ==19.74 kV==)  |  (b) SIL = ==500 MW==  |  (c) Q_sh = ==79.19 MVAR==',
        shortcut: '50 Hz ওভারহেড লাইনে (v = 3×10⁸ m/s) βl = 6° প্রতি 100 km! তাই 300 km-এ সরাসরি βl = 18° এবং tan(9°) × SIL বসালেই রিঅ্যাক্টর MVAR বের হয়ে আসে!'
      },
      {
        title: 'BUET AE / PGCB Classic — Series Capacitor Compensation & Steady-State Power Transfer Enhancement',
        problem: 'A 400 kV, 50 Hz, 300 km lossless 3-phase transmission line has a series inductive reactance of 0.32 Ω/km. Both sending and receiving end line voltages are held constant at 400 kV, and the maximum permissible steady-state power angle is δ = 30°. Calculate: (a) Maximum power transfer P_max and practical power transfer P at δ = 30° without compensation, (b) New P_max and P (at δ = 30°) with 40% series capacitor compensation, and (c) Required series capacitance C_se per phase (μF).',
        steps: 'Given Data:\nV_S = V_R = 400 kV  |  f = 50 Hz  |  l = 300 km  |  x_L = 0.32 Ω/km  |  δ = 30°\nCompensation factor, k = 40% = 0.40\n\nFormulas:\nP = [[V_S V_R|X_eff]] sin δ  |  X_eff = X_L (1 − k)  |  X_C = k X_L = [[1|2πf C_se]]\n\nStep 1 (মোট সিরিজ রিঅ্যাক্ট্যান্স, X_L):\nX_L = 0.32 × 300 = ==96.0 Ω/phase==\n\nStep 2 (কম্পেনসেশন ছাড়া P_max এবং P at δ = 30°):\nP_max = [[V_S V_R|X_L]] = [[400 × 400|96]] = [[160,000|96]] = ==1,666.67 MW==\nP (δ = 30°) = 1,666.67 × sin(30°) = 1,666.67 × 0.5 = ==833.33 MW==\n\nStep 3 (40% সিরিজ ক্যাপাসিটর কম্পেনসেশনসহ নতুন P_max ও P):\nX_C = 0.40 × 96 = ==38.4 Ω==\nX_eff = X_L − X_C = 96.0 − 38.4 = ==57.6 Ω==\nP_max,new = [[160,000|57.6]] = ==2,777.78 MW==  (বৃদ্ধি = [[1|1 − 0.4]] = 1.667 গুণ বা **+66.67%**!)\nP_new (δ = 30°) = 2,777.78 × 0.5 = ==1,388.89 MW==\n\nStep 4 (প্রয়োজনীয় সিরিজ ক্যাপাসিট্যান্স, C_se):\nC_se = [[1|2π f X_C]] = [[1|2π × 50 × 38.4]] = [[1|12,063.72]] = ==82.89 μF/phase==\n\nAnswer: (a) P_max = ==1,666.67 MW==, P = ==833.33 MW==  |  (b) P_max,new = ==2,777.78 MW==, P_new = ==1,388.89 MW==  |  (c) C_se = ==82.89 μF==',
        shortcut: 'k অংশ সিরিজ কম্পেনসেশন দিলে পাওয়ার ট্রান্সফার ক্ষমতা সরাসরি 1/(1−k) গুণ হয়! k = 0.4 ⇒ 1/0.6 = 1.667 গুণ (+66.7%) এবং k = 0.5 ⇒ সরাসরি ২ গুণ (+100%)!'
      }
    ],
    setterTraps: [
      'Voltage Regulation-এ Zero VR ও Maximum VR-এর শর্ত উল্টে ফেলা: Zero VR ঘটে Leading PF-এ যখন tan φ_R = R/X, আর Maximum VR ঘটে Lagging PF-এ যখন tan φ_R = X/R!',
      'Nominal-π ও Nominal-T-এর B এবং C প্যারামিটার গুলিয়ে ফেলা: মনে রাখার সহজ কৌশল — π-তে দুই প্রান্তে Y/2 (ক্যাপাসিটর) থাকায় C-তে (1 + YZ/4) গুণ হয় (B = Z); আর T-তে দুই পাশে Z/2 থাকায় B-তে (1 + YZ/4) গুণ হয় (C = Y)!',
      'SIL-এর সূত্রে Phase Voltage বসিয়ে ফেলা: 3-Phase SIL = V_L² / Z_c যেখানে V_L অবশ্যই Line-to-Line Voltage! (যদি Phase Voltage নাও তবে SIL = 3 V_ph² / Z_c — দুটোই একই মান দেয়!)',
      'Ferranti Effect হেভি লোডে ঘটে বলে ভুল করা: Ferranti Effect কেবল No-Load বা অত্যন্ত Light Load (< SIL)-এ ঘটে, যখন লাইনের চার্জিং কারেন্ট প্রধান হয়ে ওঠে; হেভি ল্যাগিং লোডে V_R < V_S হয়।',
      'Shunt Capacitor বনাম Shunt Reactor গুলিয়ে ফেলা: Ferranti Effect (ওভারভোল্টেজ) কমাতে **Shunt Reactor (Inductor)** লাগে, আর হেভি লোডে ভোল্টেজ বাড়াতে **Shunt Capacitor** লাগে!',
      'HVDC-র Breakeven Distance ওভারহেড বনাম সাবমেরিন কেবলে গুলিয়ে ফেলা: ওভারহেড লাইনে ~600–800 km, কিন্তু সাবমেরিন/আন্ডারগ্রাউন্ড কেবলে মাত্র ~40–50 km (কারণ AC কেবলের চার্জিং কারেন্ট ও Ferranti সীমাবদ্ধতা মারাত্মক)!'
    ],
    uncommonFramework: 'ট্রান্সমিশন লাইনের যেকোনো পারফরম্যান্স অঙ্কে প্রথমে দৈর্ঘ্য দেখে মডেল ঠিক করো (< 80 km Short, 80–240 km Nominal-π, > 240 km Long cosh/sinh)। প্রতিটি 3-ফেজ গণনা Per-Phase ভিত্তিক করো (V_ph = V_L / √3), শেষে লাইন ভোল্টেজ চাইলে √3 গুণ করো। আর নো-লোড ভোল্টেজ চাইলে সর্বদা V_R0 = V_S / |A| সূত্র ব্যবহার করো — এতেই শর্ট, মিডিয়াম ও লং সব মডেলের রেগুলেশন ও Ferranti রাইজ এক সূত্রে চলে আসে!',
    mcqs: [
      {
        q: 'In a short transmission line, the ABCD parameters A, B, C, and D are respectively:',
        options: ['1, Z, Y, 1', '1, Z, 0, 1', '0, Z, 1, 0', '1, 0, Z, 1'],
        ans: 1,
        examTag: 'BCS Tech EEE / BPDB AE',
        tag: 'BCS Tech EEE / BPDB AE',
        exp: 'Short Line (Y = 0):\nV_S = V_R + Z I_R এবং I_S = I_R\n∴ A = ==1==, B = ==Z==, C = ==0==, D = ==1==।'
      },
      {
        q: 'For a symmetrical and reciprocal two-port transmission network, which pair of relations ALWAYS holds?',
        options: ['A = B and AD + BC = 1', 'A = D and AD − BC = 1', 'B = C and AD − BC = 0', 'A = D and AB − CD = 1'],
        ans: 1,
        examTag: 'PGCB AE / DESCO AE',
        tag: 'PGCB AE / DESCO AE',
        exp: 'Fundamental Identities:\n• Symmetry ⇒ ==A = D==\n• Reciprocity ⇒ ==AD − BC = 1=='
      },
      {
        q: 'For a Nominal-π medium transmission line model, the generalized circuit constants B and C are:',
        options: ['B = Z(1 + YZ/4), C = Y', 'B = Z, C = Y(1 + YZ/4)', 'B = Z/2, C = Y/2', 'B = Z, C = Y'],
        ans: 1,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Nominal-π Model:\nA = D = 1 + [[YZ|2]]\n==B = Z== এবং ==C = Y(1 + [[YZ|4]])=='
      },
      {
        q: 'What are the SI units of generalized transmission line constants A, B, C, and D respectively?',
        options: ['Dimensionless, Ω, S, Dimensionless', 'Ω, Dimensionless, Dimensionless, S', 'Dimensionless, S, Ω, Dimensionless', 'V, Ω, A, Dimensionless'],
        ans: 0,
        examTag: 'DPDC AE / NESCO AE',
        tag: 'DPDC AE / NESCO AE',
        exp: 'Units:\nA = [[V_S|V_R]] (==Dimensionless==), B = [[V_S|I_R]] (==Ω==), C = [[I_S|V_R]] (==S বা mho==), D = [[I_S|I_R]] (==Dimensionless==)।'
      },
      {
        q: 'Zero voltage regulation of a short transmission line occurs at a:',
        options: ['Lagging PF with tan φ_R = X/R', 'Unity power factor', 'Leading PF with tan φ_R = R/X', 'Leading PF with tan φ_R = X/R'],
        ans: 2,
        examTag: 'BCS Tech EEE / BUET AE',
        tag: 'BCS Tech EEE / BUET AE',
        exp: 'Condition:\nLeading PF-এ VR ≈ [[I_R(R cos φ_R − X sin φ_R)|V_R]] = 0\n⇒ R cos φ_R = X sin φ_R ⇒ ==tan φ_R = [[R|X]]== (Leading PF)।'
      },
      {
        q: 'Maximum positive voltage regulation of a short transmission line occurs when the load power factor is:',
        options: ['Leading with tan φ_R = R/X', 'Lagging with tan φ_R = X/R', 'Unity (cos φ_R = 1)', 'Zero lagging (sin φ_R = 1)'],
        ans: 1,
        examTag: 'PGCB AE / WZPDCL AE',
        tag: 'PGCB AE / WZPDCL AE',
        exp: 'Condition:\n[[d(VR)|dφ_R]] = 0 ⇒ −R sin φ_R + X cos φ_R = 0\n⇒ ==tan φ_R = [[X|R]]== (Lagging PF)।'
      },
      {
        q: 'The Ferranti Effect in a long transmission line is observed when the line is operating under:',
        options: ['Full rated lagging load', 'Short-circuit fault condition', 'No-load or very light load', 'Surge Impedance Loading (SIL)'],
        ans: 2,
        examTag: 'BCS Tech EEE / BPDB AE',
        tag: 'BCS Tech EEE / BPDB AE',
        exp: 'Concept:\n==No-load বা খুব হালকা লোডে== লাইনের লিডিং চার্জিং কারেন্ট সিরিজ ইন্ডাকট্যান্সে ভোল্টেজ বৃদ্ধি ঘটায় (V_R > V_S) — একে Ferranti Effect বলে।'
      },
      {
        q: 'In a lossless long transmission line at no-load, the Ferranti voltage rise ΔV is approximately proportional to:',
        options: ['Line length l', 'Square of line length l²', 'Square root of line length √l', 'Inverse of line length 1/l'],
        ans: 1,
        examTag: 'PGCB AE / BUET AE',
        tag: 'PGCB AE / BUET AE',
        exp: 'Formula:\nΔV ≈ [[ω^2 L C l^2|2]] V_S = [[ω^2 l^2|2 v^2]] V_S\n∴ ΔV ∝ ==l²== (দৈর্ঘ্যের বর্গের সমানুপাতিক)।'
      },
      {
        q: 'Which device is installed at the receiving end of a 400 kV transmission line to mitigate the Ferranti Effect during off-peak hours?',
        options: ['Series Capacitor', 'Shunt Capacitor', 'Shunt Reactor (Inductor)', 'Series Reactor'],
        ans: 2,
        examTag: 'PGCB AE / BCS Tech EEE',
        tag: 'PGCB AE / BCS Tech EEE',
        exp: 'Mitigation:\nঅফ-পিকে লাইনের অতিরিক্ত চার্জিং MVAR শোষণ করে ভোল্টেজ স্বাভাবিক রাখতে ==Shunt Reactor (Inductor)== ব্যবহৃত হয়।'
      },
      {
        q: 'The typical Surge Impedance (Z_c) of an overhead transmission line and an underground cable are approximately:',
        options: ['40 Ω and 400 Ω', '400 Ω and 40 Ω', '50 Ω and 50 Ω', '1000 Ω and 100 Ω'],
        ans: 1,
        examTag: 'BCS Tech EEE / DESCO AE',
        tag: 'BCS Tech EEE / DESCO AE',
        exp: 'Formula: Z_c = √([[L|C]])\nওভারহেড লাইনে L বেশি ও C কম ⇒ Z_c ≈ ==400 Ω==।\nআন্ডারগ্রাউন্ড কেবলে L কম ও C অনেক বেশি ⇒ Z_c ≈ ==40 Ω==।'
      },
      {
        q: 'A 400 kV lossless transmission line has a surge impedance of 320 Ω. What is its Surge Impedance Loading (SIL)?',
        options: ['250 MW', '400 MW', '500 MW', '640 MW'],
        ans: 2,
        examTag: 'PGCB AE / BUET AE',
        tag: 'PGCB AE / BUET AE',
        exp: 'Given: V_L = 400 kV, Z_c = 320 Ω\nFormula: SIL = [[V_L^2|Z_c]] = [[400^2|320]] = [[160,000|320]] = ==500 MW=='
      },
      {
        q: 'When a lossless transmission line is loaded exactly at its Surge Impedance Loading (SIL), the voltage profile along the line is:',
        options: ['Rising towards receiving end', 'Dropping sharply towards receiving end', 'Completely flat (|V_S| = |V_R|)', 'Sinusoidally collapsing to zero'],
        ans: 2,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Concept:\nSIL-এ লাইনের উৎপন্ন Q_c = শোষিত Q_L ⇒ নেট Q = 0 ⇒ পুরো লাইনে ==Flat Voltage Profile (|V_S| = |V_R|)== বজায় থাকে।'
      },
      {
        q: 'If the operating voltage of a transmission line is doubled while Z_c remains constant, its Surge Impedance Loading (SIL) increases by a factor of:',
        options: ['2', '√2', '4', '8'],
        ans: 2,
        examTag: 'BPDB AE / NESCO AE',
        tag: 'BPDB AE / NESCO AE',
        exp: 'Formula:\nSIL = [[V_L^2|Z_c]] ∝ V_L²\nV_L দ্বিগুণ করলে SIL = 2² = ==4 গুণ== বাড়ে।'
      },
      {
        q: 'For a 50 Hz lossless overhead transmission line (v = 3 × 10⁸ m/s), what is the full wavelength λ?',
        options: ['3,000 km', '5,000 km', '6,000 km', '10,000 km'],
        ans: 2,
        examTag: 'BUET AE / PGCB AE',
        tag: 'BUET AE / PGCB AE',
        exp: 'Formula:\nλ = [[v|f]] = [[3 × 10^8 m/s|50 Hz]] = 6 × 10⁶ m = ==6,000 km== (60 Hz-এ 5,000 km)।'
      },
      {
        q: 'Adding 50% series capacitor compensation to a lossless transmission line increases its steady-state maximum power transfer limit P_max by:',
        options: ['50%', '66.7%', '100% (Doubles P_max)', '200%'],
        ans: 2,
        examTag: 'PGCB AE / BCS Tech EEE',
        tag: 'PGCB AE / BCS Tech EEE',
        exp: 'Formula:\nP_max,new = [[P_max|1 − k]] = [[P_max|1 − 0.5]] = 2 P_max\n⇒ বৃদ্ধি = ==100% (Doubles P_max)==!'
      },
      {
        q: 'A major operational risk associated with high series capacitor compensation in long EHV transmission lines connected to steam turbine generators is:',
        options: ['Ferranti Effect', 'Sub-Synchronous Resonance (SSR)', 'Skin Effect', 'Corona discharge'],
        ans: 1,
        examTag: 'PGCB AE / BUET AE',
        tag: 'PGCB AE / BUET AE',
        exp: 'Fact:\nসিরিজ ক্যাপাসিটর ও লাইনের ইন্ডাকট্যান্সের বৈদ্যুতিক রেজোন্যান্স (< 50 Hz) টারবাইন শ্যাফটের টরশনাল কম্পাঙ্কের সাথে মিলে ==Sub-Synchronous Resonance (SSR)== ঘটিয়ে শ্যাফট ভেঙে ফেলতে পারে।'
      },
      {
        q: 'For two identical transmission lines (each having parameters A, B, C, D) connected in PARALLEL, the equivalent parameter B_eq is:',
        options: ['2B', 'B', 'B / 2', 'B²'],
        ans: 2,
        examTag: 'BUET AE / DPDC AE',
        tag: 'BUET AE / DPDC AE',
        exp: 'Parallel Identical Lines:\nA_eq = A, D_eq = D, C_eq = 2C এবং ==B_eq = [[B|2]]== (কারণ প্যারালালে সিরিজ ইম্পিড্যান্স অর্ধেক হয়)।'
      },
      {
        q: 'The approximate economic breakeven distance for overhead HVDC transmission compared to HVAC is:',
        options: ['50 – 100 km', '150 – 250 km', '600 – 800 km', '2,500 – 3,000 km'],
        ans: 2,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Fact:\nওভারহেড লাইনে HVDC-র Breakeven Distance ==600–800 km== (আর সাবমেরিন কেবলে মাত্র 40–50 km)।'
      },
      {
        q: 'Which type of HVDC link is installed at the 1,000 MW Bheramara (Bangladesh) – Baharampur (India) interconnection?',
        options: ['Monopolar Submarine HVDC', 'Back-to-Back HVDC Station', 'Long-distance ±800 kV UHVDC Overhead Line', 'Homopolar HVDC Link'],
        ans: 1,
        examTag: 'PGCB AE / BCS Tech EEE',
        tag: 'PGCB AE / BCS Tech EEE',
        exp: 'Bangladesh Grid Fact:\nভেড়ামারায় **2 × 500 MW = 1,000 MW** ক্ষমতার ==Back-to-Back HVDC Station== রয়েছে, যা দুটি অসিনক্রোনাস জাতীয় গ্রিডকে নিরাপদে যুক্ত করে।'
      },
      {
        q: 'Which of the following is NOT an advantage of HVDC over HVAC transmission?',
        options: ['Zero skin effect and zero charging current', 'Ability to interconnect two asynchronous AC grids', 'Easy and inexpensive voltage step-up/step-down using simple transformers', 'No angular stability distance limit'],
        ans: 2,
        examTag: 'BPDB AE / BREB AE',
        tag: 'BPDB AE / BREB AE',
        exp: 'Concept:\nডিসিতে প্রচলিত ট্রান্সফরমার কাজ করে না; ভোল্টেজ পরিবর্তনের জন্য ব্যয়বহুল কনভার্টার স্টেশন লাগে। তাই ==Easy voltage step-up/down== HVDC-র সুবিধা নয়, বরং প্রধান সীমাবদ্ধতা।'
      }
    ],
    written: [
      {
        q: 'Derive the generalized ABCD parameters for a medium transmission line using the Nominal-π model and prove that AD − BC = 1. Why is the Nominal-π model preferred over the Nominal-T model in power system load-flow studies?',
        marks: '10 Marks • BCS Technical EEE 200 Written / PGCB AE',
        diagram: 'fig-ps-line-models',
        framework: 'Nominal-π সার্কিট চিত্র (দুই প্রান্তে Y/2, মাঝে Z) → রিসিভিং প্রান্তে I_c1 ও লাইন কারেন্ট I_L নির্ণয় → V_S = (1+YZ/2)V_R + Z I_R → সেন্ডিং প্রান্তে I_S = I_L + (Y/2)V_S বসিয়ে C = Y(1+YZ/4) ও D = 1+YZ/2 প্রমাণ → AD−BC = 1 যাচাই → লোড-ফ্লোতে সুবিধার কারণ।',
        modelAnswer: 'Part (a) — Derivation of Nominal-π ABCD Parameters:\nধরা যাক একটি মিডিয়াম ট্রান্সমিশন লাইনের মোট সিরিজ ইম্পিড্যান্স Z এবং মোট শান্ট অ্যাডমিট্যান্স Y, যাকে দুই প্রান্তে [[Y|2]] করে ভাগ করা হয়েছে।\n\nStep 1 (রিসিভিং প্রান্তের শান্ট কারেন্ট ও সিরিজ লাইন কারেন্ট):\nরিসিভিং প্রান্তের ক্যাপাসিটিভ কারেন্ট: I_c1 = [[Y|2]] V_R\nসিরিজ শাখায় প্রবাহিত কারেন্ট: I_L = I_R + I_c1 = I_R + [[Y|2]] V_R\n\nStep 2 (সেন্ডিং-এন্ড ভোল্টেজ V_S):\nV_S = V_R + Z I_L = V_R + Z (I_R + [[Y|2]] V_R)\n⇒ V_S = ==(1 + [[YZ|2]]) V_R + Z I_R==   --- (i)\n\nStep 3 (সেন্ডিং-এন্ড কারেন্ট I_S):\nসেন্ডিং প্রান্তের শান্ট কারেন্ট: I_c2 = [[Y|2]] V_S\nI_S = I_L + I_c2 = (I_R + [[Y|2]] V_R) + [[Y|2]] [ (1 + [[YZ|2]]) V_R + Z I_R ]\n= [ [[Y|2]] + [[Y|2]] + [[Y^2 Z|4]] ] V_R + (1 + [[YZ|2]]) I_R\n⇒ I_S = ==Y(1 + [[YZ|4]]) V_R + (1 + [[YZ|2]]) I_R==   --- (ii)\n\nসমীকরণ (i) ও (ii)-কে V_S = A V_R + B I_R এবং I_S = C V_R + D I_R-এর সাথে তুলনা করে পাই:\n• ==A = D = 1 + [[YZ|2]]==\n• ==B = Z==\n• ==C = Y(1 + [[YZ|4]])==\n\nPart (b) — Proof of Reciprocity (AD − BC = 1):\nAD − BC = (1 + [[YZ|2]])² − Z · Y(1 + [[YZ|4]])\n= (1 + YZ + [[Y^2 Z^2|4]]) − (YZ + [[Y^2 Z^2|4]]) = ==1==  (Proved!)\n\nPart (c) — Why Nominal-π is Preferred in Load-Flow Studies:\nNominal-T মডেলে লাইনের মাঝখানে একটি অতিরিক্ত মধ্যবর্তী নোড (Midpoint Bus) তৈরি হয়, ফলে সিস্টেমের Y_bus ম্যাট্রিক্সের আকার অকারণে বেড়ে যায়। অন্যদিকে Nominal-π মডেলে কোনো নতুন নোড তৈরি হয় না — এর শান্ট অ্যাডমিট্যান্স Y/2 সরাসরি সেন্ডিং ও রিসিভিং বাসের ডায়াগোনাল এলিমেন্টে যোগ হয়ে যায়।'
      },
      {
        q: 'What is the Ferranti Effect? Explain its physical mechanism with a phasor diagram description, derive the approximate voltage rise formula ΔV ≈ (ω² L C l² / 2) V_S for a lossless line, and explain how PGCB mitigates it on 400 kV corridors.',
        marks: '8 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: 'Ferranti Effect-এর সংজ্ঞা → ভৌত কারণ (লিডিং চার্জিং কারেন্ট × jX_L = ভোল্টেজ রাইজ) → লসলেস লাইনের cos(βl) থেকে ΔV ≈ (ω²LC l² / 2) V_S ডেরিভেশন → প্রভাব ও PGCB 400 kV শান্ট রিঅ্যাক্টর প্রতিকার।',
        modelAnswer: '1. Definition & Physical Mechanism:\nদীর্ঘ বা মাঝারি EHV ট্রান্সমিশন লাইন নো-লোড বা অত্যন্ত হালকা লোডে (< SIL) চললে রিসিভিং প্রান্তের ভোল্টেজ সেন্ডিং প্রান্তের ভোল্টেজকে অতিক্রম করে (V_R > V_S) — একে Ferranti Effect বলে।\n• ভৌত ব্যাখ্যা: নো-লোডে লাইনটি একটি বিশাল ক্যাপাসিটিভ চার্জিং কারেন্ট I_c = jωC_tot V_R টানে, যা ভোল্টেজের চেয়ে 90° লিড করে। এই কারেন্ট লাইনের সিরিজ ইন্ডাক্টিভ রিঅ্যাক্ট্যান্স jX_L-এর মধ্য দিয়ে গেলে ভোল্টেজ ড্রপ হয় jX_L I_c = jX_L (jωC V_R) = −ω²LC V_R (অর্থাৎ ঋণাত্মক ড্রপ = ভোল্টেজ বৃদ্ধি!)। ফেজর চিত্রে V_R = V_S + ω²LC V_R হওয়ায় |V_R| > |V_S| হয়।\n\n2. Mathematical Derivation (Lossless Line):\nলসলেস দীর্ঘ লাইনে (α = 0, β = ω√(LC)): V_S = V_R cos(βl) + j Z_c I_R sin(βl)\nনো-লোডে (I_R = 0): V_S = V_R cos(βl)\nটেইলর সিরিজ বিস্তার cos(βl) ≈ 1 − [[(βl)^2|2]] বসিয়ে পাই:\nV_S ≈ V_R [ 1 − [[ω^2 L C l^2|2]] ]\n⇒ V_R − V_S ≈ [[ω^2 L C l^2|2]] V_R ≈ ==[[ω^2 L C l^2|2]] V_S== (যেহেতু V_R ≈ V_S)\nযেহেতু v = [[1|√(LC)]], তাই ΔV ≈ ==[[ω^2 l^2|2 v^2]] V_S==। অর্থাৎ ভোল্টেজ বৃদ্ধি দৈর্ঘ্যের বর্গের (l²) সমানুপাতিক।\n\n3. Mitigation in PGCB 400 kV Corridors:\nঅফ-পিক রাতে 400 kV লাইনে ওভারভোল্টেজ (> 420 kV) ঠেকাতে PGCB রিসিভিং-এন্ড ও মধ্যবর্তী সাবস্টেশনে (যেমন আমিনবাজার, গোপালগঞ্জ, কালিয়াকৈর) **50–80 MVAR Shunt Reactors** (Line/Bus Reactors) চালু করে, যা অতিরিক্ত লিডিং চার্জিং MVAR শোষণ করে ভোল্টেজকে 1.0 p.u. সীমায় রাখে।'
      },
      {
        q: 'Define Surge Impedance (Z_c) and Surge Impedance Loading (SIL). Prove physically and mathematically why a lossless transmission line loaded at SIL has a completely flat voltage profile. Compare Series Capacitor Compensation vs Shunt Compensation in terms of P_max, voltage regulation, and system stability.',
        marks: '8 Marks • BCS Technical EEE 200 Written / BPDB AE',
        framework: 'Z_c ও SIL-এর সংজ্ঞা ও সূত্র → SIL-এ Q_c = Q_L ও |V(x)| = |V_R| প্রমাণ → Series vs Shunt কম্পেনসেশনের তুলনামূলক বিশ্লেষণ (P_max, VR, Stability, SSR)।',
        modelAnswer: '1. Surge Impedance (Z_c) & SIL:\n• লসলেস লাইনের Characteristic বা Surge Impedance: Z_c = ==√([[L|C]])== Ω।\n• রিসিভিং প্রান্তে Z_c-এর সমান বিশুদ্ধ রেজিস্টিভ লোড দিলে প্রবাহিত পাওয়ারকে SIL বলে: ==SIL = [[V_L^2|Z_c]]== MW।\n\n2. Proof of Flat Voltage Profile at SIL:\nরিসিভিং প্রান্তে লোড Z_R = Z_c হলে I_R = [[V_R|Z_c]]। রিসিভিং প্রান্ত থেকে x দূরত্বে লসলেস লাইনের ভোল্টেজ:\nV(x) = V_R cos(βx) + j Z_c I_R sin(βx)\n= V_R cos(βx) + j Z_c ([[V_R|Z_c]]) sin(βx)\n= V_R [cos(βx) + j sin(βx)] = ==V_R e^(jβx)==\n∴ মান নিলে: ==|V(x)| = |V_R|== (সর্বত্র সমান — Flat Voltage Profile!)।\nভৌত কারণ: এই লোডে I = [[V|Z_c]] ⇒ ইন্ডাক্টিভ রিঅ্যাক্টিভ পাওয়ার Q_L = ωL I² = ωL [[V^2|L/C]] = ωC V² = Q_c। অর্থাৎ লাইন যত MVAR তৈরি করে, ঠিক ততটাই নিজে শোষণ করে!\n\n3. Series Capacitor vs Shunt Compensation:\n• Power Transfer Limit (P_max): Series Capacitor সরাসরি X_eff = X_L − X_C কমিয়ে P_max = [[V_S V_R|X_eff]] বিপুলভাবে বাড়ায় (সবচেয়ে কার্যকর)। Shunt Capacitor কেবল V_R ধরে রেখে পরোক্ষভাবে P_max সামান্য বাড়ায়।\n• Voltage Control: Shunt Capacitor (হেভি লোডে) ও Shunt Reactor (হালকা লোডে) সরাসরি বাস ভোল্টেজ নিয়ন্ত্রণ করে; Series Capacitor কেবল লোড কারেন্টের সমানুপাতিক ভোল্টেজ ড্রপ কমায়।\n• Stability & Risk: Series Capacitor ট্রানজিয়েন্ট স্ট্যাবিলিটি দ্রুত বাড়ায় কিন্তু **Sub-Synchronous Resonance (SSR)** ঝুঁকি সৃষ্টি করে; Shunt FACTS (SVC/STATCOM) দ্রুত ডায়নামিক ভোল্টেজ ও অসিলেশন ড্যাম্পিং দেয়।'
      },
      {
        q: 'Compare HVAC and HVDC transmission systems on five technical and economic criteria. Explain the concept of Breakeven Distance (overhead vs submarine cable), and discuss the strategic role of the 1,000 MW Bheramara HVDC Back-to-Back station in Bangladesh’s national grid.',
        marks: '10 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: 'HVAC বনাম HVDC-র ৫টি মূল পার্থক্য (কন্ডাক্টর/লস, স্কিন/চার্জিং কারেন্ট, স্ট্যাবিলিটি, টার্মিনাল কস্ট, সার্কিট ব্রেকার) → Breakeven Distance ব্যাখ্যা (OH 600–800 km vs Cable 40–50 km) → ভেড়ামারা 1,000 MW HVDC Back-to-Back-এর কৌশলগত গুরুত্ব।',
        modelAnswer: '1. Five Technical & Economic Comparisons (HVAC vs HVDC):\n(i) Conductor & RoW Cost: HVDC বাইপোলার লিংকে মাত্র ২টি কন্ডাক্টর লাগে (AC-তে ৩টি), ফলে টাওয়ার সরু হয় ও প্রতি কিমি লাইন কস্ট ~30–35% কম।\n(ii) Losses & Skin Effect: HVDC-তে f = 0 হওয়ায় Skin Effect ও চার্জিং কারেন্ট শূন্য; একই পাওয়ারে I²R ও করোনা লস AC-এর চেয়ে কম।\n(iii) Stability & Distance Limit: HVAC-তে পাওয়ার অ্যাঙ্গেল δ ≤ 30° সীমাবদ্ধতা ও চার্জিং কারেন্ট থাকায় দূরত্ব সীমিত; HVDC-তে কোনো স্ট্যাবিলিটি বা দৈর্ঘ্য সীমা নেই।\n(iv) Terminal Cost & Voltage Transformation: HVAC-তে সহজ ট্রান্সফরমার যথেষ্ট; HVDC-তে কনভার্টার স্টেশন (Rectifier/Inverter, ফিল্টার, রিঅ্যাক্টিভ সাপোর্ট) অত্যন্ত ব্যয়বহুল।\n(v) Fault Clearing: AC-তে প্রতি সেকেন্ডে ১০০ বার প্রাকৃতিক জিরো-ক্রসিং থাকায় ব্রেকার সহজ; DC-তে প্রাকৃতিক জিরো না থাকায় HVDC সার্কিট ব্রেকার জটিল ও ব্যয়বহুল।\n\n2. Breakeven Distance:\nযে দূরত্বে HVDC-র উচ্চ টার্মিনাল কস্ট ও কম লাইন কস্টের যোগফল HVAC-এর মোট খরচের সমান হয়, তাকে Breakeven Distance বলে।\n• Overhead Line: ==600 – 800 km== (এর বেশি দূরত্বে HVDC সাশ্রয়ী)।\n• Submarine / Underground Cable: মাত্র ==40 – 50 km== (কারণ AC কেবলের বিশাল চার্জিং কারেন্ট ৫০–৮০ কিমির পর পুরো কন্ডাক্টরের অ্যাম্পাসিটি দখল করে ফেলে)।\n\n3. Strategic Role of Bheramara 1,000 MW HVDC Back-to-Back Station:\nকুষ্টিয়ার ভেড়ামারায় PGCB-এর **2 × 500 MW = 1,000 MW** HVDC Back-to-Back স্টেশনটি ভারতের বহরমপুর (400 kV) গ্রিড থেকে বাংলাদেশের জাতীয় গ্রিডে বিদ্যুৎ আমদানি করে। এখানে একই সাবস্টেশনে AC→DC→AC রূপান্তর (DC লাইন দৈর্ঘ্য = 0 km) হওয়ায় দুটি ভিন্ন দেশের **অসিনক্রোনাস গ্রিড** যুক্ত করা সম্ভব হয়েছে — ভারতের গ্রিডে বড় ফল্ট বা ফ্রিকোয়েন্সি বিচ্যুতি ঘটলেও তা বাংলাদেশে ছড়ায় না (Fault Isolation) এবং পাওয়ার ফ্লো নিখুঁতভাবে (MW-বাই-MW) নিয়ন্ত্রণ করা যায়।'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Mechanical Design of Overhead Lines (Corona, Sag, Suspension Insulators) & Underground Cables
  // =========================================================================
  {
    id: 'eee-ps-ch4-corona-sag-insulators-cables',
    title: 'Chapter 4: Mechanical Design of Overhead Lines (Corona, Sag, Suspension Insulators) & Underground Cables',
    textbook: 'V.K. Mehta (Ch. 8, 9, 11) • C.L. Wadhwa (Ch. 5, 6, 7) • B.L. Theraja (Vol. III) • BCS Technical EEE 200 Written & Power Sector AE',
    basicsBn: 'একটি হাই-ভোল্টেজ ওভারহেড লাইন ও আন্ডারগ্রাউন্ড কেবল শুধু বৈদ্যুতিকভাবে নয়, যান্ত্রিক ও ডাইইলেকট্রিকভাবেও নিরাপদ হতে হয়। BCS Technical EEE 200 Written Paper II এবং PGCB, BPDB, DESCO, DPDC, NESCO, WZPDCL ও BREB Assistant Engineer নিয়োগ পরীক্ষায় Corona Discharge (g_0 = 30 kV/cm পিক বা 21.21 kV/cm rms, Disruptive Critical Voltage V_d, Peek’s Loss), Sag & Tension (সম-উচ্চতা ও অসম-উচ্চতা টাওয়ার, বাতাস ও বরফের লব্ধি ওজন), Suspension Insulator String Efficiency (K = C_1/C, V_2 = V_1(1+K), V_3 = V_1(1+3K+K²), Guard Ring ও Grading) এবং Underground Cables (g_max = V / [r ln(R/r)], সর্বোত্তম অনুপাত R/r = e = 2.718, Capacitance ও Intersheath Grading, Insulation Resistance এবং Dielectric Loss) থেকে প্রতি বছরই সরাসরি গাণিতিক ও ডেরিভেশন প্রশ্ন আসে। বাংলাদেশের শহরাঞ্চলে (ঢাকা DPDC/DESCO ও চট্টগ্রাম BPDB) দ্রুত ৩৩/১৩২ kV XLPE আন্ডারগ্রাউন্ড কেবল এবং পদ্মা-যমুনা রিভার ক্রসিং টাওয়ারে অসমান সাপোর্ট স্যাগ (Unequal Support Sag) ডিজাইন অত্যন্ত প্রাসঙ্গিক।',
    sections: [
      {
        heading: 'Corona Phenomenon, Disruptive & Visual Critical Voltages, Peek’s Loss & Mitigation',
        body: 'উচ্চ-ভোল্টেজ ওভারহেড কন্ডাক্টরের পৃষ্ঠের বৈদ্যুতিক ক্ষেত্র (Electric Field Gradient) যখন চারপাশের বাতাসের ডাইইলেকট্রিক স্ট্রেন্থ অতিক্রম করে, তখন বাতাস আয়নিত হয়ে বেগুনি আভা (Violet Glow), হিসিং শব্দ, ওজোন (O₃) গ্যাস ও পাওয়ার লস তৈরি করে — একে Corona বলে।',
        bullets: [
          'বাতাসের ডাইইলেকট্রিক স্ট্রেন্থ (g_0): স্বাভাবিক তাপমাত্রা ও চাপে (NTP: 25°C, 76 cm Hg) বাতাসের ব্রেকডাউন স্ট্রেন্থ ==g_0 = 30 kV/cm (peak) = 21.21 kV/cm (rms)==।',
          'Air Density Factor (δ): তাপমাত্রা t (°C) ও ব্যারোমেট্রিক চাপ b (cm Hg) পরিবর্তিত হলে বাতাসের ঘনত্ব গুণক ==δ = [[3.92 b|273 + t]]== (NTP-তে δ = 1)। পাহাড়ি এলাকায় (b কম) বা গরমকালে (t বেশি) δ কমে ⇒ V_d কমে ⇒ **করোনা লস বেড়ে যায়!**',
          'Disruptive Critical Voltage (V_d — করোনা শুরুর সর্বনিম্ন ফেজ ভোল্টেজ): ==V_d = m_0 g_0 δ r ln([[D|r]])== kV (rms/phase), যেখানে m_0 = Irregularity Factor (মসৃণ তারে 1.0, রুক্ষ/পুরোনো তারে 0.92–0.98, স্ট্র্যান্ডেড ACSR-এ **0.80–0.87**), r = কন্ডাক্টর ব্যাসার্ধ (cm), D = ফেজ স্পেসিং (cm)।',
          'Visual Critical Voltage (V_v — যে ভোল্টেজে দৃশ্যমান বেগুনি আভা দেখা যায়): ==V_v = m_v g_0 δ r (1 + [[0.3|√(δ r)]]) ln([[D|r]])== kV (rms/phase)। সর্বদা **V_v > V_d** (সাধারণত V_v ≈ 1.15–1.30 V_d)।',
          'Peek’s Empirical Corona Power Loss Formula: ==P_c = [[242.2|δ]] (f + 25) √([[r|D]]) (V_ph − V_d)^2 × 10⁻⁵== kW/km/phase। ঝড়-বৃষ্টি বা কুয়াশায় (Bad Weather) V_d প্রায় **0.8 × V_d (fair weather)**-এ নেমে আসে, ফলে করোনা লস কয়েক গুণ বেড়ে যায়! আর DC-তে (f = 0) ফ্যাক্টর (f + 25) = 25 (50 Hz AC-তে 75) হওয়ায় **DC করোনা লস AC-র প্রায় 1/3 ভাগ!**',
          'করোনার সুবিধা, অসুবিধা ও প্রতিকার: **সুবিধা**: (i) বজ্রপাত/সুইচিং সার্জের তীক্ষ্ণতা কমিয়ে সেফটি ভালভের কাজ করে, (ii) কন্ডাক্টরের কার্যকর ব্যাসার্ধ সামান্য বাড়িয়ে ইলেকট্রোস্ট্যাটিক স্ট্রেস কমায়। **অসুবিধা**: পাওয়ার লস, রেডিও ইন্টারফেয়ারেন্স (RI), থার্ড হারমোনিক কারেন্ট ও ওজোন দ্বারা ক্ষয়। **প্রতিকার**: (১) **Bundled Conductors** ব্যবহার (কার্যকর r ব্যাপক বৃদ্ধি), (২) **Hollow/ACSR কন্ডাক্টর** (বড় ব্যাস), (৩) **স্পেসিং D বাড়ানো** (যদিও টাওয়ার কস্ট বাড়ে)।'
        ]
      },
      {
        heading: 'Mechanical Design of Overhead Lines: Sag & Tension (Equal Supports, Wind & Ice Loading)',
        diagram: 'fig-ps-sag-insulator',
        body: 'দুটি টাওয়ারের মধ্যবর্তী স্প্যানে (Span L) ঝুলন্ত পরিবাহীর সর্বোচ্চ উল্লম্ব ঝোলানো দূরত্বকে Sag (S) বলে। Sag খুব কম হলে তারে টান (Tension T) বেড়ে গিয়ে তার ছিঁড়ে যেতে পারে; আবার Sag খুব বেশি হলে গ্রাউন্ড ক্লিয়ারেন্স কমে গিয়ে দুর্ঘটনা ঘটতে পারে।',
        bullets: [
          'Catenary বনাম Parabolic Approximation: ঝুলন্ত তারের প্রকৃত জ্যামিতিক আকার **Catenary** (y = c cosh(x/c)); তবে সাধারণ ওভারহেড লাইনে Sag << Span হওয়ায় একে **Parabola** ধরে নেওয়া হয় (ত্রুটি < 0.5%)।',
          'সম-উচ্চতার সাপোর্টে Sag সূত্র (Equal Level Supports): ==S = [[w L^2|8 T]]== (m), যেখানে w = প্রতি মিটার তারের ওজন (kg/m বা N/m), L = স্প্যান দৈর্ঘ্য (m), T = অনুভূমিক কার্যকর টান (Working Tension = [[Ultimate Tensile Strength|Safety Factor]])। লক্ষ্য করো: **S ∝ L²** এবং **S ∝ 1/T**!',
          'বরফের আস্তরণের ওজন (Ice Loading, w_i): তারের ব্যাস d এবং বরফের রেডিয়াল পুরুত্ব t হলে বরফের প্রস্থচ্ছেদ A_i = π t (d + t) ⇒ ==w_i = ρ_ice · π t (d + t)== kg/m (বরফের ঘনত্ব ρ_ice ≈ 910–915 kg/m³)।',
          'বাতাসের অনুভূমিক চাপ (Wind Loading, w_w): বরফসহ তারের প্রজেক্টেড প্রস্থ = (d + 2t)। বাতাসের চাপ p (kg/m² বা N/m²) হলে ==w_w = p (d + 2t)== kg/m (অনুভূমিক দিকে কাজ করে)।',
          'মোট লব্ধি ওজন (Resultant Weight, w_t): উল্লম্ব মোট ওজন (w + w_i) এবং অনুভূমিক বাতাসের বল w_w পরস্পর 90° কোণে কাজ করে ⇒ ==w_t = √((w + w_i)^2 + w_w^2)==।',
          'Slant Sag বনাম Vertical Sag: লব্ধি বলের দিকে সৃষ্ট তির্যক স্যাগ ==S = [[w_t L^2|8 T]]== (উল্লম্বের সাথে θ = tan⁻¹([[w_w|w + w_i]]) কোণে)। আর ভূমি থেকে প্রকৃত উল্লম্ব স্যাগ ==S_v = S cos θ = [[(w + w_i) L^2|8 T]]==।'
        ]
      },
      {
        heading: 'Sag Between Unequal Level Supports (River Crossings) & Temperature / Stringing Effects',
        body: 'পাহাড়ি এলাকা বা নদী পারাপারে (যেমন PGCB-এর পদ্মা, যমুনা বা মেঘনা 400 kV রিভার ক্রসিং টাওয়ার) দুটি টাওয়ারের উচ্চতা অসমান হয় (উচ্চতার পার্থক্য h), ফলে তারের সর্বনিম্ন বিন্দু O স্প্যানের ঠিক মাঝখানে না থেকে নিচু টাওয়ারের কাছে সরে আসে।',
        bullets: [
          'অসমান সাপোর্টে সর্বনিম্ন বিন্দুর অবস্থান (x_1 ও x_2): নিচু টাওয়ার A থেকে সর্বনিম্ন বিন্দু O-এর অনুভূমিক দূরত্ব ==x_1 = [[L|2]] − [[T h|w L]]== এবং উঁচু টাওয়ার B থেকে দূরত্ব ==x_2 = [[L|2]] + [[T h|w L]]== (যেখানে x_1 + x_2 = L এবং h = দুই সাপোর্টের উচ্চতার পার্থক্য)।',
          'দুটি স্যাগ (S_1 ও S_2) এবং যাচাই সূত্র: নিচু সাপোর্ট থেকে স্যাগ ==S_1 = [[w x_1^2|2 T]]== এবং উঁচু সাপোর্ট থেকে স্যাগ ==S_2 = [[w x_2^2|2 T]]==। সর্বদা যাচাই করবে: **S_2 − S_1 = h**!',
          'যখন x_1 ঋণাত্মক হয় (x_1 < 0): যদি [[T h|w L]] > [[L|2]] হয়, তবে x_1 < 0 আসে — এর ভৌত অর্থ হলো কাল্পনিক সর্বনিম্ন বিন্দু O **স্প্যানের বাইরে** (নিচু টাওয়ারের পেছনে) অবস্থান করে এবং সম্পূর্ণ স্প্যানে তারটি ক্রমাগত ওপরের দিকে উঠতে থাকে (এক্ষেত্রে ন্যূনতম ক্লিয়ারেন্স নিচু টাওয়ারেই থাকে)!',
          'তাপমাত্রার প্রভাব (Temperature Effect): গ্রীষ্মকালে তাপমাত্রা বাড়লে তার প্রসারিত হয় ⇒ **Sag বাড়ে ও Tension কমে** (সর্বনিম্ন গ্রাউন্ড ক্লিয়ারেন্স গ্রীষ্মকালে যাচাই করতে হয়)। শীতকালে তাপমাত্রা কমলে তার সংকুচিত হয় ⇒ **Sag কমে ও Tension সর্বোচ্চ হয়** (সর্বোচ্চ যান্ত্রিক টান শীতকালে যাচাই করতে হয়)।',
          'Stringing Chart ও Sag Template: লাইন টানার সময় ভিন্ন ভিন্ন তাপমাত্রায় কত স্যাগ ও টান রাখতে হবে তা **Stringing Chart** থেকে পাওয়া যায়, আর অসমতল ভূমিতে টাওয়ারের অবস্থান (Tower Spotting) ঠিক করতে **Sag Template** ব্যবহৃত হয়।',
          'Aeolian Vibration ও Galloping প্রতিকার: মৃদু বাতাসে (5–25 km/h) তারের উচ্চ-কম্পাঙ্ক কম্পনকে **Aeolian Vibration** বলে — এর প্রতিকারে সাসপেনশন ক্ল্যাম্পের পাশে **Stockbridge Dampers** লাগানো হয়; আর বরফজমা বাতাসে নিম্ন-কম্পাঙ্ক বড় দোলনকে **Galloping** বলে।'
        ]
      },
      {
        heading: 'Overhead Line Insulators & Suspension Insulator String Efficiency',
        body: 'ওভারহেড পরিবাহীকে গ্রাউন্ডেড স্টিল টাওয়ার থেকে বৈদ্যুতিকভাবে বিচ্ছিন্ন রাখতে পোরসেলিন (Porcelain), টাফেনড গ্লাস (Toughened Glass) বা পলিমার (Silicone Composite) ইনসুলেটর ব্যবহৃত হয়।',
        bullets: [
          'ইনসুলেটরের প্রকারভেদ ও ভোল্টেজ সীমা: **Pin Insulator** (সর্বোচ্চ **33 kV** পর্যন্ত — এর বেশি হলে ভারী ও ব্যয়বহুল), **Suspension Insulator** (**33 kV-এর ওপরে** 132/230/400 kV — প্রতি ডিস্ক 11 kV রেটেড, সিরিজ স্ট্রিংয়ে সাজানো), **Strain Insulator** (ডেড-এন্ড, তীক্ষ্ণ বাঁক বা নদী পারাপারে অনুভূমিক টান সহ্য করতে), এবং **Shackle Insulator** (লো-ভোল্টেজ ডিস্ট্রিবিউশন < 11 kV)।',
          'অসম ভোল্টেজ বণ্টনের কারণ (Shunt Capacitance C_1): প্রতিটি ডিস্কের নিজস্ব ক্যাপাসিট্যান্স (Self/Mutual Capacitance **C**) ছাড়াও প্রতিটি ধাতব পিন ও গ্রাউন্ডেড টাওয়ারের মাঝে শান্ট ক্যাপাসিট্যান্স (**C_1**) তৈরি হয়। ধরি ==K = [[C_1|C]]== (সাধারণত 0.1–0.2)। এই শান্ট কারেন্টের কারণে নিচের ডিস্কে (কন্ডাক্টরের সবচেয়ে কাছের ডিস্ক) সর্বোচ্চ কারেন্ট যায় ⇒ **সর্বোচ্চ ভোল্টেজ ড্রপ নিচের ডিস্কেই (V_n > ... > V_2 > V_1) ঘটে!**',
          '3-ডিস্ক স্ট্রিংয়ের ভোল্টেজ সমীকরণ: ওপরের (ক্রস-আর্মের কাছের) ডিস্কের ভোল্টেজ V_1 হলে: ==V_2 = V_1 (1 + K)==, ==V_3 = V_1 (1 + 3K + K^2)==, এবং মোট ফেজ ভোল্টেজ ==V = V_1 + V_2 + V_3 = V_1 (3 + 4K + K^2)==।',
          'String Efficiency (η): ==η = [[V|n · V_n]] × 100%==, যেখানে V = মোট ফেজ ভোল্টেজ (V_L / √3), n = ডিস্কের সংখ্যা, এবং V_n = কন্ডাক্টরের সবচেয়ে কাছের (নিচের) ডিস্কের ভোল্টেজ। আদর্শ অবস্থায় (C_1 = 0 ⇒ K = 0) η = 100%; বাস্তবে ডিস্কের সংখ্যা n বাড়লে η কমে যায়।',
          'String Efficiency বাড়ানোর ৩টি প্রধান উপায়: (১) **দীর্ঘ ক্রস-আর্ম ব্যবহার** (টাওয়ার থেকে দূরত্ব বাড়িয়ে C_1 কমানো → K কমে), (২) **Capacitance Grading** (নিচের দিকে বড় ক্যাপাসিট্যান্সের ডিস্ক বসানো যাতে V সমান হয় — তবে স্টোরেজে ভিন্ন ডিস্ক রাখা ঝামেলাপূর্ণ), এবং (৩) **Static Shielding / Guard Ring** (সবচেয়ে জনপ্রিয়!)।',
          'Guard Ring (Grading Ring)-এর মূলনীতি: কন্ডাক্টরের সাথে যুক্ত একটি ধাতব রিং স্ট্রিংয়ের নিচে বসানো হয়, যা পিন ও রিংয়ের মধ্যে নতুন ক্যাপাসিট্যান্স C_x তৈরি করে। এর চার্জিং কারেন্ট শান্ট কারেন্ট i_1-কে হুবহু বাতিল (Cancel) করে দেয় ⇒ প্রতিটি ডিস্কে সমান কারেন্ট প্রবাহিত হয় ⇒ **η ≈ 100%** অর্জন সম্ভব!'
        ]
      },
      {
        heading: 'Underground Cables: Construction, Electric Stress Distribution & Optimum Ratio (R/r = e)',
        diagram: 'fig-ps-underground-cable',
        body: 'ঘনবসতিপূর্ণ শহরাঞ্চলে (যেমন ঢাকার ধানমন্ডি, গুলশান, মতিঝিল — DPDC/DESCO) নিরাপত্তা ও নান্দনিকতার কারণে 11 kV, 33 kV ও 132 kV আন্ডারগ্রাউন্ড কেবল (মূলত XLPE — Cross-Linked Polyethylene) ব্যবহৃত হয়।',
        bullets: [
          'আন্ডারগ্রাউন্ড কেবলের স্তরসমূহ (ভেতর থেকে বাইরে — মনে রাখার শর্টকাট "C-I-M-B-A-S"): (1) **Core/Conductor** (Cu বা Al), (2) **Insulation** (XLPE, Impregnated Paper, PVC), (3) **Metallic Sheath** (Lead বা Al — আর্দ্রতা, গ্যাস ও রাসায়নিক থেকে ইনসুলেশন রক্ষা), (4) **Bedding** (Jute/Hessian tape — আর্মিংয়ের ক্ষয় থেকে শিথ রক্ষা), (5) **Armouring** (Galvanized Steel wire/tape — যান্ত্রিক আঘাত থেকে রক্ষা), এবং (6) **Serving** (বাইরের PVC/ফাইবার আস্তরণ — আর্মিংকে ক্ষয় থেকে রক্ষা)।',
          'ভোল্টেজ অনুযায়ী কেবলের শ্রেণিবিভাগ: **LT** (< 1 kV), **HT** (up to 11 kV — Belted Cable), **ST (Super Tension)** (22–33 kV — Screened H-type / SL-type), **EHT** (33–66 kV — Oil-filled / Gas-pressure), এবং **Extra Super Voltage** (132–400 kV — Oil-filled বা আধুনিক **XLPE Cable**)।',
          'কেবলের ইনসুলেশনে ইলেকট্রিক স্ট্রেস (g_x): পরিবাহীর ব্যাসার্ধ r ও শিথের অভ্যন্তরীণ ব্যাসার্ধ R হলে কেন্দ্র থেকে x দূরত্বে (r ≤ x ≤ R) বৈদ্যুতিক ক্ষেত্র: ==g_x = [[V|x ln(R / r)]]==। অর্থাৎ স্ট্রেস দূরত্বের ব্যস্তানুপাতিক (g_x ∝ 1/x — অসম বণ্টন!)।',
          'সর্বোচ্চ ও সর্বনিম্ন স্ট্রেস (g_max ও g_min): পরিবাহীর পৃষ্ঠে (x = r) স্ট্রেস **সর্বোচ্চ**: ==g_max = [[V|r ln(R / r)]]== এবং শিথের ভেতরের পৃষ্ঠে (x = R) স্ট্রেস **সর্বনিম্ন**: ==g_min = [[V|R ln(R / r)]]==। অনুপাত: **[[g_max|g_min]] = [[R|r]]**।',
          'সর্বোত্তম পরিবাহী ব্যাসার্ধের শর্ত (Most Economical Core Size): নির্দিষ্ট V এবং নির্দিষ্ট বাইরের ব্যাসার্ধ R-এর জন্য g_max সর্বনিম্ন হয় যখন [[d(g_max)|dr]] = 0 ⇒ ln([[R|r]]) = 1 ⇒ ==[[R|r]] = e = 2.718==! এই সর্বোত্তম অবস্থায় g_max = ==[[V|r]]==।',
          'গুরুত্বপূর্ণ পরীক্ষার যুক্তি: কেন কেবলে r খুব ছোট করা যায় না? যদি r < R/e হয় তবে g_max বেড়ে গিয়ে ইনসুলেশন পাংচার হতে পারে; সেক্ষেত্রে তামার পরিমাণ না বাড়িয়ে পরিবাহীর ভেতর ফাঁপা বা অ্যালুমিনিয়াম/লিড কোরের ওপর কন্ডাক্টর বসিয়ে ব্যাসার্ধ r = R/e করা হয়!'
        ]
      },
      {
        heading: 'Cable Grading (Capacitance & Intersheath), Insulation Resistance, Capacitance & Dielectric Loss',
        body: 'সাধারণ একক-ইনসুলেশন কেবলে কন্ডাক্টর পৃষ্ঠে g_max অনেক বেশি কিন্তু শিথের কাছে g_min অনেক কম হওয়ায় বাইরের ইনসুলেশন পুরোপুরি কাজে লাগে না। স্ট্রেসকে সুষম করার প্রক্রিয়াকে Cable Grading বলে।',
        bullets: [
          'Capacitance Grading (বহুস্তরীয় ডাইইলেকট্রিক): কন্ডাক্টরের কাছের স্তরে **সর্বোচ্চ পারমিটিভিটি (ε_1)** এবং বাইরের স্তরের দিকে ক্রমান্বয়ে **কম পারমিটিভিটি (ε_1 > ε_2 > ε_3)**-এর ইনসুলেশন ব্যবহার করা হয়। একই g_max অর্জনের শর্ত: ==ε_1 r = ε_2 r_1 = ε_3 r_2== (যেখানে r < r_1 < r_2 < R)।',
          'Intersheath Grading: একই ডাইইলেকট্রিক (একই ε) ব্যবহার করে ইনসুলেশনের ভেতরে নির্দিষ্ট ব্যাসার্ধে (r_1, r_2) পাতলা ধাতব কো-অ্যাক্সিয়াল শিথ (Intersheath) বসিয়ে ট্রান্সফরমার ট্যাপিং থেকে নির্দিষ্ট বিভব দেওয়া হয়। একই g_max-এর জন্য ব্যাসার্ধগুলো গুণোত্তর প্রগতিতে (GP) থাকে: ==[[r_1|r]] = [[r_2|r_1]] = [[R|r_2]] = α==।',
          'কেবলের ইনসুলেশন রেজিস্ট্যান্স (R_i): ইনসুলেশনে লিকেজ কারেন্ট রেডিয়াল দিকে (r থেকে R) প্রবাহিত হয়: ==R_i = [[ρ|2π l]] ln([[R|r]])== Ω। সতর্কতা: পরিবাহীর রোধ দৈর্ঘ্যের সমানুপাতিক (R ∝ l), কিন্তু **কেবলের ইনসুলেশন রেজিস্ট্যান্স দৈর্ঘ্যের ব্যস্তানুপাতিক (R_i ∝ [[1|l]])**!',
          'একক-কোর কেবলের ক্যাপাসিট্যান্স (C): ==C = [[2π ε_0 ε_r l|ln(R / r)]]== F। আর ৩-কোর বেল্টেড কেবলে কোর-টু-শিথ ক্যাপাসিট্যান্স C_s এবং কোর-টু-কোর ক্যাপাসিট্যান্স C_c হলে প্রতি ফেজ সমতুল্য স্টার ক্যাপাসিট্যান্স: ==C_N = C_s + 3 C_c==!',
          'ডাইইলেকট্রিক পাওয়ার লস (P_d): AC ভোল্টেজে ইনসুলেশনের ভেতরে লস অ্যাঙ্গেল δ (যেখানে cos φ = sin δ ≈ tan δ) হলে প্রতি ফেজ ডাইইলেকট্রিক লস: ==P_d = ω C V^2 tan δ = 2π f C V^2 tan δ== W (3-ফেজে 3 গুণ)। XLPE কেবলের tan δ অত্যন্ত কম (~0.0004–0.004) বলেই এটি পেপার-ইনসুলেটেড কেবলের চেয়ে অনেক উন্নত!',
          'থার্মাল রেজিস্ট্যান্স ও কেবল রেটিং: কেবলের সর্বোচ্চ কারেন্ট বহন ক্ষমতা (Ampacity) নির্ধারিত হয় অনুমোদিত তাপমাত্রা সীমা (XLPE-র জন্য **90°C**, PVC-র জন্য 70°C) ও মাটির থার্মাল রেজিস্ট্যান্স দ্বারা। আন্ডারগ্রাউন্ড কেবলে ডাইইলেকট্রিক লস ও শিথ লস অতিরিক্ত তাপ সৃষ্টি করে।'
        ]
      }
    ],
    tables: [
      {
        title: 'Factors Affecting Corona Inception (V_d) & Corona Power Loss (P_c)',
        headers: ['Parameter (Increased)', 'Air Density (δ) / Field', 'Disruptive Voltage (V_d)', 'Corona Loss (P_c)', 'Physical Explanation'],
        rows: [
          ['Conductor Radius (r)', 'Surface gradient decreases', 'Increases sharply', 'Decreases sharply', 'Larger r lowers electric field at surface'],
          ['Bundled Conductors', 'Effective r_b increases', 'Increases sharply', 'Decreases drastically', 'Standard solution for 230/400 kV EHV lines'],
          ['Phase Spacing (D)', 'ln(D/r) increases', 'Increases moderately', 'Decreases', 'Wider spacing reduces surface field gradient'],
          ['Supply Voltage (V)', 'Electric field rises', 'No change', 'Increases ∝ (V − V_d)²', 'Sharp quadratic surge once V exceeds V_d'],
          ['Supply Frequency (f)', 'More ionization cycles/s', 'No change', 'Increases ∝ (f + 25)', 'DC (f = 0) has ~1/3rd loss of 50 Hz AC'],
          ['Ambient Temperature (t)', 'δ = 3.92b/(273+t) ↓', 'Decreases', 'Increases', 'Hot thin air ionizes more easily'],
          ['Altitude / Low Pressure (b ↓)', 'δ decreases', 'Decreases', 'Increases', 'Hilly areas experience earlier corona onset'],
          ['Rain / Fog / Snow (Bad Weather)', 'Water droplets spike E', 'Drops to ~0.8 V_d', 'Increases manifold', 'Surface irregularity & droplets intensify ionization'],
          ['Conductor Roughness (m_0 ↓)', 'Local micro-spikes', 'Decreases', 'Increases', 'Stranded ACSR (m_0 ≈ 0.85) vs smooth (1.0)']
        ]
      },
      {
        title: 'Overhead Line Insulators & Suspension String Efficiency Improvement Methods',
        headers: ['Insulator Type / Method', 'Voltage Range / Mechanism', 'Key Mechanical / Electrical Role', 'Advantages & Limitations'],
        rows: [
          ['Pin Type Insulator', 'Up to 33 kV (11/33 kV)', 'Mounts conductor directly on pin above cross-arm', 'Simple & cheap at 11 kV; too heavy/costly above 33 kV'],
          ['Suspension Type Insulator', 'Above 33 kV (66–765 kV)', 'Series string of 11 kV discs; hangs below cross-arm', 'Flexible, easy disc replacement, shields line via tower'],
          ['Strain Type Insulator', 'Dead-ends, sharp bends, rivers', 'Horizontal string carrying full line tension', 'Withstands high tensile stress; doubled at crossings'],
          ['Shackle Type Insulator', 'LV Distribution (< 11 kV)', 'Bolted directly to poles on corners/ends', 'Low cost; used in urban 400 V / 11 kV feeders'],
          ['Polymer / Composite Insulator', '11 kV – 765 kV (Modern)', 'Fiberglass core + hydrophobic Silicone Rubber sheds', 'Ultra-light, vandal-proof, ideal for coastal salinity'],
          ['Longer Cross-Arm (Method 1)', 'Reduces shunt C_1 (↓K)', 'Moves string farther from grounded tower body', 'Improves η modestly; limited by tower bending cost'],
          ['Capacitance Grading (Method 2)', 'Higher C discs near bottom', 'Equalizes voltage across discs (V_i = const)', 'Good η, but impractical to stock many disc sizes'],
          ['Guard Ring / Static Shield (Method 3)', 'Metal ring around bottom disc', 'Cancels shunt current i_1 via ring capacitance C_x', 'Most practical & effective; achieves η ≈ 95%–100%']
        ]
      },
      {
        title: 'Underground Cable Layers, Voltage Classes & Overhead vs Underground Comparison',
        headers: ['Layer / Criterion', 'Material / Overhead Line', 'Function / Underground Cable', 'Key Exam & Grid Fact'],
        rows: [
          ['1. Core (Conductor)', 'Stranded Copper or Aluminum', 'Carries load current (3-core or 1-core)', 'Aluminum cheaper; Copper compact for high ampacity'],
          ['2. Insulation', 'XLPE, Impregnated Paper, PVC', 'Withstands phase voltage stress g_max', 'XLPE operates up to 90°C with very low tan δ'],
          ['3. Metallic Sheath', 'Lead / Lead-alloy / Aluminum', 'Blocks moisture, gases & corrosive soil acids', 'Earthed to carry fault/charging currents safely'],
          ['4. Bedding', 'Jute / Hessian / Fibrous tape', 'Protects metallic sheath from armour corrosion', 'Cushion layer between sheath and steel armour'],
          ['5. Armouring', 'Galvanized Steel Wire / Tape', 'Mechanical protection against digging/crushing', 'Omitted in some 1-core AC cables to cut eddy loss'],
          ['6. Serving', 'Fibrous material / PVC oversheath', 'Protects steel armour from atmospheric corrosion', 'Outermost protective jacket of the cable'],
          ['Capital Cost & Fault Repair', 'OH: Low cost, easy visual repair', 'UG: 5–10× cost, complex fault location', 'UG faults located via Murray / Varley Loop tests'],
          ['Inductance (L) & Capacitance (C)', 'OH: High L, Low C (Z_c ≈ 400 Ω)', 'UG: Low L, Very High C (Z_c ≈ 40 Ω)', 'UG cables suffer severe charging current & Ferranti'],
          ['Maximum Practical AC Distance', 'OH: 500–800 km', 'UG: ~40–60 km (without compensation)', 'Above ~50 km submarine/UG, HVDC becomes mandatory']
        ]
      }
    ],
    formulas: [
      'Air Density Factor & Disruptive Critical Voltage: δ = [[3.92 b|273 + t]]  |  V_d = m_0 g_0 δ r ln([[D|r]])  (g_0 = 21.21 kV/cm rms)',
      'Visual Critical Voltage: V_v = m_v g_0 δ r (1 + [[0.3|√(δ r)]]) ln([[D|r]])  kV (rms/phase)  |  Always V_v > V_d',
      'Peek’s Corona Power Loss Formula: P_c = [[242.2|δ]] (f + 25) √([[r|D]]) (V_ph − V_d)^2 × 10⁻⁵  kW/km/phase',
      'Sag on Equal Level Supports (Parabolic): S = [[w L^2|8 T]]  (m)  |  Working Tension T = [[UTS|Safety Factor]]',
      'Wind & Ice Resultant Weight: w_i = ρ_ice π t (d + t)  |  w_w = p (d + 2t)  |  w_t = √((w + w_i)^2 + w_w^2)  |  S_v = S cos θ',
      'Sag on Unequal Level Supports (Height diff h): x_1 = [[L|2]] − [[T h|w L]]  |  x_2 = [[L|2]] + [[T h|w L]]  |  S_1 = [[w x_1^2|2 T]]',
      'Suspension Insulator String (3 Discs, K = C_1/C): V_2 = V_1(1 + K)  |  V_3 = V_1(1 + 3K + K^2)  |  η = [[V|n V_n]] × 100%',
      'Underground Cable Electric Stress & Optimum Core: g_max = [[V|r ln(R / r)]]  |  g_min = [[V|R ln(R / r)]]  |  Optimum: [[R|r]] = e = 2.718',
      'Cable Grading Conditions: Capacitance Grading: ε_1 r = ε_2 r_1 = ε_3 r_2  |  Intersheath Grading: [[r_1|r]] = [[r_2|r_1]] = [[R|r_2]]',
      'Cable Insulation Resistance, Capacitance & Dielectric Loss: R_i = [[ρ|2π l]] ln([[R|r]])  |  C = [[2π ε_0 ε_r l|ln(R / r)]]  |  P_d = ω C V^2 tan δ'
    ],
    workedExamples: [
      {
        title: 'V.K. Mehta / PGCB AE Classic — Disruptive Critical Voltage V_d & Peek’s Corona Power Loss',
        problem: 'A 3-phase, 230 kV, 50 Hz overhead transmission line has equilateral spacing D = 4 m and conductors of diameter 20 mm (surface irregularity factor m_0 = 0.90). At barometric pressure b = 75 cm Hg and ambient temperature t = 27°C, calculate: (a) Air density factor δ, (b) Disruptive critical voltage V_d (rms/phase and line-to-line), (c) Verify whether corona occurs at 230 kV, and (d) Peek’s corona power loss per phase per km and total 3-phase loss for a 100 km line.',
        steps: 'Given Data:\nV_L = 230 kV ⇒ V_ph = [[230|√3]] = 132.79 kV (rms)  |  f = 50 Hz\nD = 4 m = 400 cm  |  d = 20 mm ⇒ r = 10 mm = 1.0 cm\nm_0 = 0.90  |  g_0 = 21.21 kV/cm (rms)  |  b = 75 cm Hg  |  t = 27°C\n\nFormulas:\nδ = [[3.92 b|273 + t]]  |  V_d = m_0 g_0 δ r ln([[D|r]])  |  P_c = [[242.2|δ]] (f + 25) √([[r|D]]) (V_ph − V_d)^2 × 10⁻⁵\n\nStep 1 (Air Density Factor, δ):\nδ = [[3.92 × 75|273 + 27]] = [[294|300]] = ==0.98==\n\nStep 2 (Disruptive Critical Voltage, V_d):\n[[D|r]] = [[400|1.0]] = 400  ⇒  ln(400) = 5.9915\nV_d (ph) = 0.90 × 21.21 × 0.98 × 1.0 × 5.9915\n= 18.7072 × 5.9915 = ==112.08 kV (rms/phase)==\nV_d (L-L) = √3 × 112.08 = ==194.13 kV (line-to-line)==\n\nStep 3 (করোনা ঘটবে কিনা যাচাই):\nযেহেতু অপারেটিং ফেজ ভোল্টেজ V_ph (132.79 kV) > V_d (112.08 kV), তাই লাইনে **অবশ্যই করোনা ঘটবে!**\n\nStep 4 (Peek’s সূত্রানুসারে করোনা পাওয়ার লস, P_c):\nV_ph − V_d = 132.79 − 112.08 = 20.71 kV\n√([[r|D]]) = √([[1|400]]) = 0.05\nP_c = [[242.2|0.98]] × (50 + 25) × 0.05 × (20.71)² × 10⁻⁵\n= 247.143 × 75 × 0.05 × 428.90 × 10⁻⁵ = ==3.975 kW/km/phase==\n\nমোট 3-ফেজ লস (100 km লাইনে):\nP_total = 3 × 100 × 3.975 = 1,192.5 kW = ==1.193 MW==\n\nAnswer: (a) δ = ==0.98==  |  (b) V_d = ==112.08 kV/ph== (==194.13 kV L-L==)  |  (c) ==Corona occurs==  |  (d) P_c = ==3.975 kW/km/ph==, Total = ==1.193 MW==',
        shortcut: 'V_d বের করার সময় অবশ্যই g_0 = 21.21 kV/cm (rms) এবং r ও D দুটোকেই cm-এ বসাবে! আর Peek-এর সূত্রে সর্বদা V_ph (Phase Voltage) বসে, V_L নয়!'
      },
      {
        title: 'B.L. Theraja / BPDB AE Classic — Sag Calculation with Wind & Ice Loading on Equal Supports',
        diagram: 'fig-ps-sag-insulator',
        problem: 'An overhead ACSR transmission conductor has a span of L = 250 m between level supports. The conductor diameter is 20 mm and its weight is 0.85 kg/m. It carries a radial ice coating of thickness t = 10 mm (ice density = 910 kg/m³) and is subjected to a horizontal wind pressure of 40 kg/m² of projected ice-covered area. If the ultimate tensile strength is 8,000 kg with a safety factor of 2, calculate: (a) Working tension T, (b) Ice weight w_i and wind force w_w per meter, (c) Total resultant weight w_t, and (d) Slant sag S and vertical sag S_v.',
        steps: 'Given Data:\nL = 250 m  |  d = 20 mm = 0.02 m  |  t = 10 mm = 0.01 m  |  w = 0.85 kg/m\nρ_ice = 910 kg/m³  |  p = 40 kg/m²  |  UTS = 8,000 kg  |  SF = 2\n\nFormulas:\nT = [[UTS|SF]]  |  w_i = ρ_ice π t (d + t)  |  w_w = p (d + 2t)  |  w_t = √((w + w_i)^2 + w_w^2)  |  S = [[w_t L^2|8 T]]\n\nStep 1 (কার্যকর অনুভূমিক টান, Working Tension T):\nT = [[8,000|2]] = ==4,000 kg==\n\nStep 2 (বরফের ওজন w_i এবং বাতাসের বল w_w প্রতি মিটারে):\nবরফের প্রস্থচ্ছেদ = π t (d + t) = π × 0.01 × (0.02 + 0.01) = 9.4248 × 10⁻⁴ m²\nw_i = 910 × 9.4248 × 10⁻⁴ = ==0.858 kg/m==\nবরফসহ প্রজেক্টেড প্রস্থ = d + 2t = 0.02 + 2(0.01) = 0.04 m\nw_w = 40 × 0.04 = ==1.600 kg/m==\n\nStep 3 (মোট উল্লম্ব ওজন ও লব্ধি ওজন w_t):\nমোট উল্লম্ব ওজন: w_v = w + w_i = 0.85 + 0.858 = 1.708 kg/m\nw_t = √(1.708² + 1.600²) = √(2.916 + 2.560) = √(5.476) = ==2.340 kg/m==\n\nStep 4 (তির্যক স্যাগ S এবং উল্লম্ব স্যাগ S_v):\nSlant Sag: S = [[w_t L^2|8 T]] = [[2.340 × 250^2|8 × 4,000]] = [[2.340 × 62,500|32,000]] = ==4.571 m==\nউল্লম্বের সাথে কোণ: θ = tan⁻¹([[1.600|1.708]]) = 43.13°\nVertical Sag: S_v = S cos θ = 4.571 × [[1.708|2.340]] = ==3.335 m==\n(যাচাই: S_v = [[w_v L^2|8 T]] = [[1.708 × 62,500|32,000]] = 3.335 m ✓)\n\nAnswer: (a) T = ==4,000 kg==  |  (b) w_i = ==0.858 kg/m==, w_w = ==1.60 kg/m==  |  (c) w_t = ==2.340 kg/m==  |  (d) S = ==4.57 m==, S_v = ==3.34 m==',
        shortcut: 'বরফের প্রস্থচ্ছেদে πt(d+t) আর বাতাসের প্রজেক্টেড প্রস্থে (d+2t) বসে — এই দুটি ফ্যাক্টর কখনো গুলিয়ে ফেলবে না!'
      },
      {
        title: 'V.K. Mehta / PGCB River Crossing Classic — Sag Between Unequal Supports & Minimum Water Clearance',
        problem: 'A 230 kV transmission line crosses a river with a horizontal span L = 300 m between two towers of heights 40 m and 60 m above the water level (h = 20 m). The conductor weighs w = 1.5 kg/m and the working tension is T = 2,000 kg. Calculate: (a) Horizontal distances x_1 and x_2 of the lowest point O from the lower and higher towers, (b) Sags S_1 and S_2 from each tower, and (c) Minimum clearance of the conductor above the water level.',
        steps: 'Given Data:\nL = 300 m  |  H_A = 40 m, H_B = 60 m ⇒ h = 60 − 40 = 20 m\nw = 1.5 kg/m  |  T = 2,000 kg\n\nFormulas:\nx_1 = [[L|2]] − [[T h|w L]]  |  x_2 = [[L|2]] + [[T h|w L]]  |  S_1 = [[w x_1^2|2 T]]  |  S_2 = [[w x_2^2|2 T]]\n\nStep 1 (সর্বনিম্ন বিন্দু O-এর অনুভূমিক অবস্থান x_1 ও x_2):\n[[L|2]] = [[300|2]] = 150 m\n[[T h|w L]] = [[2,000 × 20|1.5 × 300]] = [[40,000|450]] = 88.89 m\n∴ নিচু টাওয়ার থেকে দূরত্ব: x_1 = 150 − 88.89 = ==61.11 m==\n∴ উঁচু টাওয়ার থেকে দূরত্ব: x_2 = 150 + 88.89 = ==238.89 m==\n(যাচাই: x_1 + x_2 = 61.11 + 238.89 = 300 m ✓)\n\nStep 2 (দুটি টাওয়ার থেকে স্যাগ S_1 ও S_2):\nS_1 = [[1.5 × (61.11)^2|2 × 2,000]] = [[1.5 × 3,734.43|4,000]] = ==1.40 m==\nS_2 = [[1.5 × (238.89)^2|2 × 2,000]] = [[1.5 × 57,068.43|4,000]] = ==21.40 m==\n(যাচাই: S_2 − S_1 = 21.40 − 1.40 = 20.00 m = h ✓)\n\nStep 3 (পানির স্তর থেকে সর্বনিম্ন ক্লিয়ারেন্স):\nযেহেতু x_1 > 0, সর্বনিম্ন বিন্দু O স্প্যানের ভেতরেই অবস্থিত।\nMinimum Clearance = H_A − S_1 = 40 − 1.40 = ==38.60 m==\n(উঁচু টাওয়ার থেকেও যাচাই: H_B − S_2 = 60 − 21.40 = 38.60 m ✓)\n\nAnswer: (a) x_1 = ==61.11 m==, x_2 = ==238.89 m==  |  (b) S_1 = ==1.40 m==, S_2 = ==21.40 m==  |  (c) Min Clearance = ==38.60 m==',
        shortcut: 'অসমান সাপোর্টের অঙ্কে শেষ লাইনে অবশ্যই S_2 − S_1 = h মিলিয়ে নেবে — মিলে গেলে তোমার অঙ্ক ১০০% নির্ভুল!'
      },
      {
        title: 'BCS Technical EEE / DESCO AE Classic — 3-Disc Suspension Insulator Voltage Distribution & String Efficiency',
        problem: 'Each conductor of a 3-phase, 33 kV overhead transmission line is suspended by a string of 3 identical porcelain insulator units. The capacitance between each link pin and earth (shunt capacitance C_1) is 10% of the self-capacitance (C) of each insulator unit (K = 0.1). Calculate: (a) Voltage across each insulator unit (V_1, V_2, V_3), (b) Percentage of total voltage borne by the unit nearest to the conductor, and (c) String Efficiency η.',
        steps: 'Given Data:\nLine voltage, V_L = 33 kV ⇒ Phase voltage across string, V = [[33|√3]] = 19.0526 kV\nNumber of discs, n = 3  |  Capacitance ratio, K = [[C_1|C]] = 0.10\n\nFormulas:\nV_2 = V_1 (1 + K)  |  V_3 = V_1 (1 + 3K + K^2)  |  V = V_1 + V_2 + V_3  |  η = [[V|n V_3]] × 100%\n\nStep 1 (V_1-এর মাধ্যমে প্রতিটি ডিস্কের ভোল্টেজ প্রকাশ):\nV_1 = 1.00 V_1  (শীর্ষ ডিস্ক — ক্রস-আর্মের কাছে)\nV_2 = V_1 (1 + 0.1) = 1.10 V_1  (মধ্যম ডিস্ক)\nV_3 = V_1 (1 + 3(0.1) + (0.1)²) = V_1 (1 + 0.3 + 0.01) = 1.31 V_1  (নিচের ডিস্ক — কন্ডাক্টরের কাছে)\n\nStep 2 (মোট ফেজ ভোল্টেজ থেকে V_1, V_2, V_3 নির্ণয়):\nV = V_1 + V_2 + V_3 = (1.00 + 1.10 + 1.31) V_1 = 3.41 V_1\n⇒ V_1 = [[19.0526|3.41]] = ==5.587 kV==\n⇒ V_2 = 1.10 × 5.587 = ==6.146 kV==\n⇒ V_3 = 1.31 × 5.587 = ==7.319 kV==\n(যাচাই: 5.587 + 6.146 + 7.319 = 19.052 kV ✓)\n\nStep 3 (নিচের ডিস্কের ওপর ভোল্টেজের শতকরা ভাগ):\n% on bottom unit = [[7.319|19.0526]] × 100% = ==38.42%==  (সুষম হলে 33.33% হতো!)\n\nStep 4 (String Efficiency, η):\nη = [[V|3 × V_3]] × 100% = [[19.0526|3 × 7.319]] × 100% = [[19.0526|21.957]] × 100% = ==86.77%==\n\nAnswer: (a) V_1 = ==5.59 kV==, V_2 = ==6.15 kV==, V_3 = ==7.32 kV==  |  (b) ==38.42%==  |  (c) η = ==86.77%==',
        shortcut: '3-ডিস্কে K = 0.1 হলে অনুপাত সর্বদা 1 : 1.1 : 1.31 (যোগফল = 3.41) এবং η = 3.41 / (3 × 1.31) = 86.77% — এটি ভোল্টেজ নিরপেক্ষ ধ্রুবক!'
      },
      {
        title: 'C.L. Wadhwa / DPDC AE Classic — Single-Core 33 kV Underground Cable Stress, R_i, C & Dielectric Loss',
        diagram: 'fig-ps-underground-cable',
        problem: 'A single-core, 33 kV (3-phase system), 50 Hz underground XLPE cable has a conductor diameter of 2.0 cm and an inner lead sheath diameter of 5.436 cm. The XLPE insulation has relative permittivity ε_r = 2.5, volume resistivity ρ = 5 × 10¹² Ω·m, and dielectric loss tangent tan δ = 0.004. For a 1 km cable length, calculate: (a) Maximum and minimum electric stress (kV/cm rms and peak), (b) Insulation resistance R_i (MΩ), (c) Capacitance C (μF/km), and (d) Dielectric power loss P_d (W/km).',
        steps: 'Given Data:\nV_L = 33 kV ⇒ V_ph (rms) = [[33|√3]] = 19.0526 kV  |  V_ph (peak) = 19.0526 × √2 = 26.944 kV\nr = 1.0 cm  |  R = 2.718 cm ⇒ [[R|r]] = 2.718 = e (অপ্টিমাম অনুপাত!)\nl = 1,000 m  |  f = 50 Hz  |  ε_r = 2.5  |  ρ = 5 × 10¹² Ω·m  |  tan δ = 0.004\n\nFormulas:\ng_max = [[V|r ln(R / r)]]  |  g_min = [[V|R ln(R / r)]]  |  R_i = [[ρ|2π l]] ln([[R|r]])  |  C = [[2π ε_0 ε_r l|ln(R / r)]]  |  P_d = ω C V^2 tan δ\n\nStep 1 (সর্বোচ্চ ও সর্বনিম্ন ইলেকট্রিক স্ট্রেস, g_max ও g_min):\nln([[R|r]]) = ln(2.718) = ==1.000==\ng_max (rms) = [[19.0526|1.0 × 1.0]] = ==19.05 kV/cm (rms)==\ng_max (peak) = [[26.944|1.0 × 1.0]] = ==26.94 kV/cm (peak)==\ng_min (rms) = [[19.0526|2.718 × 1.0]] = ==7.01 kV/cm (rms)==\n\nStep 2 (ইনসুলেশন রেজিস্ট্যান্স, R_i):\nR_i = [[5 × 10^12|2π × 1,000]] × 1.0 = 7.9577 × 10⁸ Ω = ==795.77 MΩ==\n\nStep 3 (প্রতি কিমি ক্যাপাসিট্যান্স, C):\nC = [[2π × 8.854 × 10⁻¹² × 2.5 × 1,000|1.0]] = 1.3908 × 10⁻⁷ F = ==0.1391 μF/km==\n\nStep 4 (প্রতি কিমি ডাইইলেকট্রিক পাওয়ার লস, P_d):\nω = 2π × 50 = 314.159 rad/s\nP_d = 314.159 × (0.1391 × 10⁻⁶) × (19,052.56)² × 0.004\n= 4.369 × 10⁻⁵ × 3.630 × 10⁸ × 0.004 = ==63.44 W/km==\n\nAnswer: (a) g_max = ==19.05 kV/cm rms== (==26.94 kV/cm peak==), g_min = ==7.01 kV/cm rms==  |  (b) R_i = ==795.77 MΩ==  |  (c) C = ==0.1391 μF/km==  |  (d) P_d = ==63.44 W/km==',
        shortcut: 'কেবলের অঙ্কে প্রশ্ন যদি peak stress (kV/cm) চায়, তবে অবশ্যই V_peak = (V_L / √3) × √2 বসাবে; আর R/r = e = 2.718 হলে সরাসরি ln(R/r) = 1!'
      }
    ],
    setterTraps: [
      'বাতাসের ডাইইলেকট্রিক স্ট্রেন্থ g_0 = 30 kV/cm (peak) বনাম 21.21 kV/cm (rms) গুলিয়ে ফেলা: rms ভোল্টেজ V_d বের করার সময় অবশ্যই g_0 = 21.21 kV/cm বসাতে হবে!',
      'Suspension Insulator স্ট্রিংয়ে কোন ডিস্কে সর্বোচ্চ ভোল্টেজ পড়ে তা উল্টে ফেলা: সর্বোচ্চ ভোল্টেজ সর্বদা কন্ডাক্টরের সবচেয়ে কাছের (নিচের) ডিস্কে (V_n) এবং সর্বনিম্ন ভোল্টেজ ক্রস-আর্মের কাছের (ওপরের) ডিস্কে (V_1) পড়ে!',
      'কেবলের ইনসুলেশন রেজিস্ট্যান্স R_i দৈর্ঘ্যের সমানুপাতিক ভেবে ভুল করা: পরিবাহীর রোধ দৈর্ঘ্যের সমানুপাতিক (R ∝ l), কিন্তু কেবলের ইনসুলেশন রেজিস্ট্যান্স দৈর্ঘ্যের ব্যস্তানুপাতিক (R_i ∝ 1/l) — দৈর্ঘ্য দ্বিগুণ হলে R_i অর্ধেক হয়!',
      'Sag-এ বাতাস ও বরফের ওজন সরাসরি যোগ করে (w + w_i + w_w) ফেলা: বরফ উল্লম্ব কিন্তু বাতাস অনুভূমিক — তাই লব্ধি ওজন সর্বদা ভেক্টর যোগফল w_t = √((w + w_i)² + w_w²)!',
      'আন্ডারগ্রাউন্ড কেবলের সর্বোত্তম অনুপাত R/r = e = 2.718 মনে না রেখে R/r = 2 বসিয়ে ফেলা — এবং মনে রাখা যে g_max সর্বদা কন্ডাক্টরের পৃষ্ঠে (x = r) ঘটে, শিথে নয়!',
      'Capacitance Grading-এ বাইরের স্তরে বড় ε_r বসিয়ে দেওয়া: কন্ডাক্টরের কাছের স্তরে স্ট্রেস সবচেয়ে বেশি বলে ভেতরের স্তরেই সবচেয়ে বড় পারমিটিভিটি (ε_1 > ε_2 > ε_3) দিতে হয়!'
    ],
    uncommonFramework: 'অধ্যায় ৪-এর প্রতিটি সমস্যায় ভোল্টেজটি Phase না Line-to-Line তা প্রথমে নিশ্চিত করো (Corona V_d, Insulator String V, Cable g_max ও Dielectric Loss — সবকটিতে V_ph = V_L / √3 বসে!)। এককের ক্ষেত্রে Corona ও Cable Stress-এ cm ব্যবহার করলে সরাসরি kV/cm পাওয়া যায়; আর Sag-এর অঙ্কে সব দৈর্ঘ্য m এবং ওজন/টান একই এককে (সব kg বা সব N) রাখলেই কোনো ভুল হবে না!',
    mcqs: [
      {
        q: 'The dielectric breakdown strength of air at NTP (25°C, 76 cm Hg) is:',
        options: ['30 kV/cm rms (21.21 kV/cm peak)', '30 kV/cm peak (21.21 kV/cm rms)', '15 kV/cm peak (10.6 kV/cm rms)', '50 kV/cm peak (35.35 kV/cm rms)'],
        ans: 1,
        examTag: 'BCS Tech EEE / BPDB AE',
        tag: 'BCS Tech EEE / BPDB AE',
        exp: 'Standard Constant:\nNTP-তে বাতাসের ব্রেকডাউন স্ট্রেন্থ g_0 = ==30 kV/cm (peak) = [[30|√2]] = 21.21 kV/cm (rms)==।'
      },
      {
        q: 'If the ambient temperature increases or the altitude of a transmission line increases (lower pressure b), the corona power loss:',
        options: ['Decreases', 'Remains constant', 'Increases', 'Becomes zero'],
        ans: 2,
        examTag: 'PGCB AE / DESCO AE',
        tag: 'PGCB AE / DESCO AE',
        exp: 'Formula:\nδ = [[3.92 b|273 + t]]\nt বাড়লে বা b কমলে δ কমে ⇒ V_d কমে ⇒ (V − V_d)² বাড়ে ⇒ Corona Loss ==Increases==।'
      },
      {
        q: 'According to Peek’s formula, corona power loss in a transmission line is proportional to:',
        options: ['f (V − V_d)', '(f + 25) (V − V_d)²', '(f − 25) (V − V_d)²', 'f² (V − V_d)'],
        ans: 1,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Peek’s Formula:\nP_c = [[242.2|δ]] (f + 25) √([[r|D]]) (V − V_d)² × 10⁻⁵\n∴ P_c ∝ ==(f + 25)(V − V_d)²=='
      },
      {
        q: 'Compared to a 50 Hz AC transmission line of the same peak voltage, the corona power loss in an HVDC line is approximately:',
        options: ['Equal', 'Double', 'One-third (1/3)', 'Three times'],
        ans: 2,
        examTag: 'BUET AE / PGCB AE',
        tag: 'BUET AE / PGCB AE',
        exp: 'Ratio:\n[[P_DC|P_AC]] = [[0 + 25|50 + 25]] = [[25|75]] = ==[[1|3]] (One-third)==।'
      },
      {
        q: 'Which of the following is the most effective method to reduce corona loss on 230 kV and 400 kV EHV transmission lines?',
        options: ['Reducing conductor spacing', 'Using thinner solid copper conductors', 'Using Bundled Conductors to increase effective radius', 'Operating at higher frequency'],
        ans: 2,
        examTag: 'PGCB AE / BPDB AE',
        tag: 'PGCB AE / BPDB AE',
        exp: 'Mitigation:\n==Bundled Conductors== ব্যবহার করলে কার্যকর ব্যাসার্ধ অনেক বেড়ে যায় ⇒ পৃষ্ঠের ইলেকট্রিক ফিল্ড কমে ⇒ V_d বাড়ে ⇒ করোনা লস মারাত্মকভাবে কমে।'
      },
      {
        q: 'If the span length L of an overhead transmission line between equal supports is doubled while tension T and weight w remain unchanged, the sag S becomes:',
        options: ['Half', 'Double', '4 times', '8 times'],
        ans: 2,
        examTag: 'BCS Tech EEE / WZPDCL AE',
        tag: 'BCS Tech EEE / WZPDCL AE',
        exp: 'Formula:\nS = [[w L^2|8 T]] ∝ L²\nL দ্বিগুণ করলে S = 2² = ==4 times== হয়।'
      },
      {
        q: 'A transmission line has a span of 200 m between level supports, conductor weight w = 1 kg/m, and working tension T = 2,000 kg. What is the sag S?',
        options: ['1.25 m', '2.50 m', '5.00 m', '10.0 m'],
        ans: 1,
        examTag: 'DESCO AE / DPDC AE',
        tag: 'DESCO AE / DPDC AE',
        exp: 'Given: L = 200 m, w = 1 kg/m, T = 2,000 kg\nStep 1: S = [[w L^2|8 T]] = [[1 × 200^2|8 × 2,000]] = [[40,000|16,000]] = ==2.50 m=='
      },
      {
        q: 'When an overhead conductor carries ice weight w_i (vertical) and experiences wind force w_w (horizontal), the total resultant weight per unit length w_t is:',
        options: ['w + w_i + w_w', '√(w² + w_i² + w_w²)', '√((w + w_i)² + w_w²)', '√((w + w_w)² + w_i²)'],
        ans: 2,
        examTag: 'BCS Tech EEE / NESCO AE',
        tag: 'BCS Tech EEE / NESCO AE',
        exp: 'Vector Addition:\nউল্লম্ব বল = (w + w_i) এবং অনুভূমিক বল = w_w (90° কোণে)\n∴ w_t = ==√((w + w_i)² + w_w²)==।'
      },
      {
        q: 'Stockbridge dampers are installed near the suspension clamps of overhead transmission lines to suppress:',
        options: ['Corona discharge', 'Ferranti overvoltage', 'Aeolian vibrations caused by light winds', 'Switching surges'],
        ans: 2,
        examTag: 'PGCB AE / BREB AE',
        tag: 'PGCB AE / BREB AE',
        exp: 'Fact:\nমৃদু বাতাসে তারের উচ্চ-কম্পাঙ্ক কম্পন (==Aeolian vibrations==) দমন করে কন্ডাক্টর ফ্যাটিগ ঠেকাতে Stockbridge dampers ব্যবহৃত হয়।'
      },
      {
        q: 'Pin-type insulators are generally NOT economical or practical for transmission voltages above:',
        options: ['11 kV', '33 kV', '132 kV', '230 kV'],
        ans: 1,
        examTag: 'BPDB AE / BREB AE',
        tag: 'BPDB AE / BREB AE',
        exp: 'Fact:\n==33 kV==-এর ওপরে পিন ইনসুলেটর অত্যন্ত ভারী, ভঙ্গুর ও ব্যয়বহুল হয়ে যায়; তাই 33 kV-এর ওপরে Suspension Insulator ব্যবহৃত হয়।'
      },
      {
        q: 'In a string of suspension insulators supporting an overhead conductor, the maximum voltage drop ALWAYS occurs across the unit:',
        options: ['Nearest to the tower cross-arm', 'In the exact middle of the string', 'Nearest to the line conductor (bottom unit)', 'Equally across all units'],
        ans: 2,
        examTag: 'BCS Tech EEE / PGCB AE',
        tag: 'BCS Tech EEE / PGCB AE',
        exp: 'Concept:\nশান্ট ক্যাপাসিট্যান্স C_1-এর কারেন্ট যোগ হতে থাকায় নিচের ডিস্কে সর্বোচ্চ কারেন্ট যায় ⇒ ==Nearest to the line conductor (bottom unit)==-এ সর্বোচ্চ ভোল্টেজ ড্রপ হয়।'
      },
      {
        q: 'If a string of suspension insulators is used on an HVDC transmission line (steady-state DC), the string efficiency is theoretically:',
        options: ['50%', '75%', '86.7%', '100%'],
        ans: 3,
        examTag: 'BUET AE / PGCB AE',
        tag: 'BUET AE / PGCB AE',
        exp: 'Concept:\nDC-তে ক্যাপাসিটিভ শান্ট কারেন্ট শূন্য (f = 0 ⇒ X_C = ∞); সব ডিস্কে সমান ভোল্টেজ বণ্টিত হয় ⇒ String Efficiency = ==100%==!'
      },
      {
        q: 'A 2-disc suspension insulator string has shunt-to-self capacitance ratio K = C_1 / C = 0.2. What is its String Efficiency?',
        options: ['75.0%', '83.3%', '91.7%', '100%'],
        ans: 2,
        examTag: 'BCS Tech EEE / DPDC AE',
        tag: 'BCS Tech EEE / DPDC AE',
        exp: 'Given: n = 2, K = 0.2\nStep 1: V_2 = V_1(1 + K) = 1.2 V_1  |  V = V_1 + V_2 = 2.2 V_1\nStep 2: η = [[V|2 V_2]] × 100% = [[2.2 V_1|2 × 1.2 V_1]] × 100% = [[2.2|2.4]] × 100% = ==91.67%=='
      },
      {
        q: 'How does a Guard Ring (Grading Ring) improve the string efficiency of a suspension insulator string?',
        options: ['By increasing the resistance of the porcelain discs', 'By creating capacitance to the line conductor that cancels the pin-to-earth shunt charging currents', 'By short-circuiting the bottom disc', 'By reducing the tower height'],
        ans: 1,
        examTag: 'PGCB AE / DESCO AE',
        tag: 'PGCB AE / DESCO AE',
        exp: 'Mechanism:\nগার্ড রিং পিন ও লাইন কন্ডাক্টরের মধ্যে ক্যাপাসিট্যান্স তৈরি করে, যার চার্জিং কারেন্ট ==পিন-টু-আর্থ শান্ট কারেন্টকে বাতিল করে দেয়== ⇒ প্রতিটি ডিস্কে সমান ভোল্টেজ পড়ে।'
      },
      {
        q: 'In an underground cable, the correct order of layers from the conductor outwards is:',
        options: ['Conductor → Bedding → Insulation → Sheath → Armouring → Serving', 'Conductor → Insulation → Metallic Sheath → Bedding → Armouring → Serving', 'Conductor → Insulation → Armouring → Bedding → Metallic Sheath → Serving', 'Conductor → Metallic Sheath → Insulation → Bedding → Serving → Armouring'],
        ans: 1,
        examTag: 'BCS Tech EEE / DPDC AE',
        tag: 'BCS Tech EEE / DPDC AE',
        exp: 'Mnemonic (C-I-M-B-A-S):\n==Conductor → Insulation → Metallic Sheath → Bedding → Armouring → Serving==।'
      },
      {
        q: 'In a single-core underground cable of conductor radius r and inner sheath radius R, the maximum electric stress g_max occurs at:',
        options: ['The inner surface of the lead sheath (x = R)', 'Midway between conductor and sheath', 'The surface of the conductor (x = r)', 'Uniformly throughout the insulation'],
        ans: 2,
        examTag: 'BPDB AE / DESCO AE',
        tag: 'BPDB AE / DESCO AE',
        exp: 'Formula:\ng_x = [[V|x ln(R / r)]] ∝ [[1|x]]\nx সর্বনিম্ন হলে g_x সর্বোচ্চ ⇒ ==Surface of the conductor (x = r)==-এ g_max ঘটে।'
      },
      {
        q: 'For a single-core underground cable of fixed sheath radius R and voltage V, the maximum electric stress is minimized when the ratio R / r equals:',
        options: ['1.414 (√2)', '2.000', '2.718 (e)', '3.142 (π)'],
        ans: 2,
        examTag: 'BCS Tech EEE / DPDC AE',
        tag: 'BCS Tech EEE / DPDC AE',
        exp: 'Optimum Condition:\n[[d(g_max)|dr]] = 0 ⇒ ln([[R|r]]) = 1 ⇒ ==[[R|r]] = e = 2.718==।'
      },
      {
        q: 'If the length of an underground cable is doubled, its total insulation resistance R_i becomes:',
        options: ['Double', 'Four times', 'Half', 'Unchanged'],
        ans: 2,
        examTag: 'BCS Tech EEE / NESCO AE',
        tag: 'BCS Tech EEE / NESCO AE',
        exp: 'Formula:\nR_i = [[ρ|2π l]] ln([[R|r]]) ∝ [[1|l]]\nদৈর্ঘ্য দ্বিগুণ হলে লিকেজ পাথ প্যারালালে দ্বিগুণ হয় ⇒ R_i ==Half (অর্ধেক)== হয়!'
      },
      {
        q: 'In Capacitance Grading of an underground cable using three concentric dielectric layers (ε_1 inner, ε_2 middle, ε_3 outer), the permittivities must satisfy:',
        options: ['ε_1 < ε_2 < ε_3', 'ε_1 > ε_2 > ε_3', 'ε_1 = ε_2 = ε_3', 'ε_1 = ε_3 > ε_2'],
        ans: 1,
        examTag: 'BUET AE / DPDC AE',
        tag: 'BUET AE / DPDC AE',
        exp: 'Condition:\nসমান g_max পেতে ε_1 r = ε_2 r_1 = ε_3 r_2।\nযেহেতু r < r_1 < r_2, তাই অবশ্যই ==ε_1 > ε_2 > ε_3== হতে হবে।'
      },
      {
        q: 'For a 3-core belted underground cable with core-to-sheath capacitance C_s and core-to-core capacitance C_c, the equivalent star capacitance per phase C_N is:',
        options: ['C_s + C_c', 'C_s + 2 C_c', 'C_s + 3 C_c', '3 C_s + C_c'],
        ans: 2,
        examTag: 'PGCB AE / DPDC AE',
        tag: 'PGCB AE / DPDC AE',
        exp: 'Delta-to-Star Conversion:\nডেল্টায় থাকা ৩টি C_c-কে স্টারে রূপান্তর করলে প্রতি ফেজে 3 C_c হয় এবং তা C_s-এর সাথে প্যারালালে থাকে ⇒ ==C_N = C_s + 3 C_c==।'
      }
    ],
    written: [
      {
        q: 'Explain the mechanism of Corona in EHV overhead transmission lines. Define Disruptive Critical Voltage (V_d) and Visual Critical Voltage (V_v), state Peek’s corona power loss formula, and discuss four practical methods to reduce corona loss on 400 kV lines.',
        marks: '8 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: 'করোনার ভৌত প্রক্রিয়া (আয়োনাইজেশন, g_0 = 30 kV/cm পিক / 21.21 kV/cm rms) → V_d ও V_v-এর সংজ্ঞা ও সূত্র → Peek-এর লস সূত্র → ৪টি প্রতিকার (Bundled conductors, Hollow/ACSR, Spacing D, Smooth surface)।',
        modelAnswer: '1. Physical Mechanism of Corona:\nওভারহেড পরিবাহীর পৃষ্ঠের বৈদ্যুতিক ক্ষেত্র যখন বাতাসের ব্রেকডাউন স্ট্রেন্থ (g_0 = ==30 kV/cm peak = 21.21 kV/cm rms==) অতিক্রম করে, তখন মুক্ত ইলেকট্রনগুলো ত্বরান্বিত হয়ে বাতাসের অণুদের ধাক্কা দিয়ে আয়নিত (Avalanche Ionization) করে। এর ফলে বেগুনি আভা, হিসিং শব্দ, ওজোন গ্যাস (O₃), রেডিও ইন্টারফেয়ারেন্স ও পাওয়ার লস ঘটে — একে Corona বলে।\n\n2. Disruptive Critical Voltage (V_d) & Visual Critical Voltage (V_v):\n• Disruptive Critical Voltage: যে সর্বনিম্ন ফেজ-টু-নিউট্রাল ভোল্টেজে বাতাসের ডাইইলেকট্রিক ব্রেকডাউন শুরু হয়:\n==V_d = m_0 g_0 δ r ln([[D|r]])== kV (rms/ph), যেখানে δ = [[3.92 b|273 + t]]।\n• Visual Critical Voltage: যে সর্বনিম্ন ফেজ ভোল্টেজে দৃশ্যমান বেগুনি আভা সৃষ্টি হয়:\n==V_v = m_v g_0 δ r (1 + [[0.3|√(δ r)]]) ln([[D|r]])== kV (rms/ph)। সর্বদা V_v > V_d।\n\n3. Peek’s Corona Power Loss Formula:\n==P_c = [[242.2|δ]] (f + 25) √([[r|D]]) (V_ph − V_d)^2 × 10⁻⁵== kW/km/phase।\n\n4. Four Practical Methods to Reduce Corona Loss on 400 kV Lines:\n(i) **Bundled Conductors**: প্রতি ফেজে ২ বা ৪টি উপ-পরিবাহী ব্যবহার করলে কার্যকর ব্যাসার্ধ r_b অনেক বেড়ে যায় ⇒ পৃষ্ঠের ইলেকট্রিক ফিল্ড কমে ও V_d বাড়ে (PGCB 400 kV-এ Quad/Twin ACSR স্ট্যান্ডার্ড)।\n(ii) **Larger Diameter / Hollow or ACSR Conductors**: একই প্রস্থচ্ছেদে স্টিল কোর বা ফাঁপা অ্যালুমিনিয়াম ব্যবহার করে বাইরের ব্যাসার্ধ r বাড়ানো।\n(iii) **Increasing Phase Spacing (D)**: স্পেসিং বাড়ালে ln(D/r) বাড়ে ⇒ V_d বাড়ে (যদিও টাওয়ারের প্রস্থ ও খরচ বাড়ে)।\n(iv) **Smooth Conductor Surface & Grading Rings**: পরিবাহীর পৃষ্ঠ মসৃণ রাখা (m_0 ↑) এবং হার্ডওয়্যার ক্ল্যাম্পে করোনা/গ্রেডিং রিং বসানো।'
      },
      {
        q: 'Why is the voltage distribution across a string of suspension insulators non-uniform? Derive the voltage relations V_2 = V_1(1 + K) and V_3 = V_1(1 + 3K + K²) for a 3-disc string, define String Efficiency, and explain with a clear principle how a Guard Ring achieves nearly 100% string efficiency.',
        marks: '10 Marks • BCS Technical EEE 200 Written / BPDB AE',
        diagram: 'fig-ps-sag-insulator',
        framework: 'শান্ট ক্যাপাসিট্যান্স C_1-এর ভূমিকা → ৩-ডিস্ক স্ট্রিংয়ে নোড A ও B-তে KCL প্রয়োগ করে V_2 = V_1(1+K) ও V_3 = V_1(1+3K+K²) প্রমাণ → String Efficiency সংজ্ঞা → Guard Ring-এর কারেন্ট ক্যানসেলেশন মূলনীতি।',
        modelAnswer: '1. Cause of Non-Uniform Voltage Distribution:\nপ্রতিটি ইনসুলেটর ডিস্কের নিজস্ব ক্যাপাসিট্যান্স C-এর পাশাপাশি প্রতিটি ধাতব পিন ও গ্রাউন্ডেড টাওয়ারের মধ্যে শান্ট ক্যাপাসিট্যান্স C_1 থাকে (ধরি K = [[C_1|C]])। প্রতিটি নোড থেকে শান্ট কারেন্ট মাটিতে চলে যাওয়ায় ওপরের ডিস্কের চেয়ে নিচের ডিস্কে বেশি চার্জিং কারেন্ট প্রবাহিত হয় ⇒ I_3 > I_2 > I_1 ⇒ ==V_3 > V_2 > V_1==।\n\n2. Derivation for a 3-Disc String:\nধরা যাক ওপর থেকে নিচে তিনটি ডিস্কের ভোল্টেজ যথাক্রমে V_1, V_2, V_3 এবং কারেন্ট I_1, I_2, I_3।\n• Node A (ডিস্ক ১ ও ২-এর সংযোগস্থল)-এ KCL:\nI_2 = I_1 + i_1\n⇒ ω C V_2 = ω C V_1 + ω C_1 V_1\nউভয় পক্ষকে ωC দিয়ে ভাগ করে (যেখানে [[C_1|C]] = K):\n==V_2 = V_1 (1 + K)==   --- (i)\n\n• Node B (ডিস্ক ২ ও ৩-এর সংযোগস্থল)-এ KCL:\nI_3 = I_2 + i_2\n⇒ ω C V_3 = ω C V_2 + ω C_1 (V_1 + V_2)\n⇒ V_3 = V_2 + K(V_1 + V_2) = V_1(1 + K) + K [V_1 + V_1(1 + K)]\n= V_1 [1 + K + K + K + K²]\n⇒ ==V_3 = V_1 (1 + 3K + K^2)==   --- (ii)\n\nমোট ফেজ ভোল্টেজ: V = V_1 + V_2 + V_3 = ==V_1 (3 + 4K + K^2)== (Proved!)\n\n3. String Efficiency (η):\nη = ==[[Total Voltage across String (V)|n × Voltage across bottom unit (V_n)]] × 100%==\n\n4. Principle of Guard Ring (Static Shielding):\nকন্ডাক্টরের সাথে সংযুক্ত একটি ধাতব গার্ড রিং স্ট্রিংয়ের নিচে স্থাপন করা হয়। এটি প্রতিটি মেটাল পিনের সাথে একটি নতুন ক্যাপাসিট্যান্স C_x তৈরি করে, যা লাইন থেকে পিনে কারেন্ট i_x′ সরবরাহ করে। যদি রিংয়ের জ্যামিতি এমনভাবে ডিজাইন করা হয় যাতে i_x′ = i_x (শান্ট কারেন্ট), তবে প্রতিটি ডিস্কে ঠিক সমান কারেন্ট প্রবাহিত হয় (I_1 = I_2 = I_3) ⇒ V_1 = V_2 = V_3 ⇒ ==η ≈ 100%==!'
      },
      {
        q: 'Derive the expression for sag S = wL² / (8T) for an overhead conductor suspended between two equal-level supports using the parabolic approximation. Extend the derivation to unequal-level supports (height difference h) to prove x_1 = L/2 − Th/(wL), and explain the effect of temperature on sag and tension.',
        marks: '8 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: 'সর্বনিম্ন বিন্দু O থেকে x দূরত্বে বেন্ডিং মোমেন্ট সমতা (T y = w x · x/2) → সম-উচ্চতায় x = L/2 বসিয়ে S = wL²/(8T) প্রমাণ → অসমান উচ্চতায় S_2 − S_1 = h থেকে x_1 = L/2 − Th/(wL) প্রমাণ → গ্রীষ্ম বনাম শীতের প্রভাব।',
        modelAnswer: 'Part (a) — Equal-Level Supports (S = wL² / 8T):\nধরা যাক সর্বনিম্ন বিন্দু O-কে মূলবিন্দু (0,0) ধরে x দূরত্বে তারের একটি বিন্দু P(x, y) নেওয়া হলো। OP অংশের ওজন = w x (যা O থেকে [[x|2]] দূরত্বে নিচে কাজ করে) এবং O বিন্দুতে অনুভূমিক টান T কাজ করে।\nP বিন্দুর সাপেক্ষে মোমেন্টের সমতা নিয়ে পাই:\nT · y = (w x) · [[x|2]] = [[w x^2|2]]\n⇒ y = ==[[w x^2|2 T]]== (প্যারাবোলা সমীকরণ)\nসম-উচ্চতার সাপোর্টে O ঠিক মাঝখানে থাকে ⇒ সাপোর্টে x = [[L|2]] বসালে স্যাগ:\nS = [[w (L/2)^2|2 T]] = ==[[w L^2|8 T]]==  (Proved!)\n\nPart (b) — Unequal-Level Supports (Height Difference h):\nনিচু টাওয়ার থেকে O-এর দূরত্ব x_1 এবং উঁচু টাওয়ার থেকে x_2 হলে x_1 + x_2 = L।\nদুটি স্যাগ: S_1 = [[w x_1^2|2 T]] এবং S_2 = [[w x_2^2|2 T]]।\nযেহেতু S_2 − S_1 = h:\n[[w|2 T]] (x_2² − x_1²) = h\n⇒ [[w|2 T]] (x_2 − x_1)(x_2 + x_1) = h\nx_1 + x_2 = L বসিয়ে পাই:\nx_2 − x_1 = ==[[2 T h|w L]]==   --- (i)\nএখন x_2 + x_1 = L থেকে সমীকরণ (i) বিয়োগ করে 2 দিয়ে ভাগ করলে:\n==x_1 = [[L|2]] − [[T h|w L]]==  এবং  ==x_2 = [[L|2]] + [[T h|w L]]==  (Proved!)\n\nPart (c) — Effect of Temperature:\n• গ্রীষ্মকালে (উচ্চ তাপমাত্রা): তার দৈর্ঘ্যে প্রসারিত হয় ⇒ **Sag সর্বোচ্চ হয় ও Tension কমে** (গ্রাউন্ড ক্লিয়ারেন্সের জন্য সংকটময়)।\n• শীতকালে (নিম্ন তাপমাত্রা): তার সংকুচিত হয় ⇒ **Sag সর্বনিম্ন হয় ও Tension সর্বোচ্চ হয়** (তার ছিঁড়ে যাওয়ার যান্ত্রিক নিরাপত্তার জন্য সংকটময়)।'
      },
      {
        q: 'Derive the expression for the electric stress g_x in a single-core underground cable of conductor radius r and inner sheath radius R. Prove mathematically that for a given voltage V and sheath radius R, the maximum electric stress is minimized when R/r = e = 2.718. Briefly explain Capacitance Grading and Intersheath Grading.',
        marks: '10 Marks • BCS Technical EEE 200 Written / DPDC AE / DESCO AE',
        diagram: 'fig-ps-underground-cable',
        framework: 'গাউসের সূত্র → x দূরত্বে g_x = q/(2πεx) → r থেকে R সমাকলন করে V ও g_x = V/[x ln(R/r)] প্রমাণ → d(g_max)/dr = 0 বসিয়ে R/r = e = 2.718 প্রমাণ → Capacitance Grading ও Intersheath Grading-এর মূলনীতি।',
        modelAnswer: 'Part (a) — Electric Stress Derivation (g_x):\nধরা যাক 1 m দীর্ঘ একক-কোর কেবলের পরিবাহীতে চার্জ q C/m। কেন্দ্র থেকে x দূরত্বে (r ≤ x ≤ R) গাউসের সূত্রানুসারে বৈদ্যুতিক ক্ষেত্র (স্ট্রেস):\nE_x = g_x = [[q|2π ε x]]   --- (i)\nকন্ডাক্টর (r) থেকে শিথ (R) পর্যন্ত বিভব পার্থক্য V:\nV = ∫_r^R g_x dx = ∫_r^R [[q|2π ε x]] dx = [[q|2π ε]] ln([[R|r]])\n⇒ [[q|2π ε]] = [[V|ln(R / r)]]\nএই মান (i)-এ বসিয়ে পাই:\n==g_x = [[V|x ln(R / r)]]==\nসর্বোচ্চ স্ট্রেস ঘটে পরিবাহীর পৃষ্ঠে (x = r): ==g_max = [[V|r ln(R / r)]]==\n\nPart (b) — Proof of Optimum Ratio (R / r = e = 2.718):\nনির্দিষ্ট V ও R-এর জন্য g_max সর্বনিম্ন হবে যখন এর হর y = r ln([[R|r]]) সর্বোচ্চ হবে:\n[[dy|dr]] = 0\n⇒ [[d|dr]] [ r (ln R − ln r) ] = 0\n⇒ (ln R − ln r) + r (0 − [[1|r]]) = 0\n⇒ ln([[R|r]]) − 1 = 0\n⇒ ln([[R|r]]) = 1  ⇒  ==[[R|r]] = e = 2.718==  (Proved!)\nএই অপ্টিমাম অবস্থায় ন্যূনতম g_max = ==[[V|r]]==।\n\nPart (c) — Cable Grading Methods:\n1. **Capacitance Grading**: পরিবাহীর চারপাশে ভিন্ন পারমিটিভিটির একাধিক ডাইইলেকট্রিক স্তর এমনভাবে বসানো হয় যাতে ভেতরের স্তরে সর্বোচ্চ পারমিটিভিটি থাকে (**ε_1 > ε_2 > ε_3**) এবং ==ε_1 r = ε_2 r_1 = ε_3 r_2== শর্ত মেনে প্রতিটি স্তরে সমান g_max অর্জিত হয়।\n2. **Intersheath Grading**: একই ডাইইলেকট্রিকের ভেতর কো-অ্যাক্সিয়াল ধাতব শিথ বসিয়ে নির্দিষ্ট বিভবে রাখা হয় ([[r_1|r]] = [[r_2|r_1]] = [[R|r_2]]) যাতে প্রতিটি স্তরে স্ট্রেস সুষম থাকে। তবে ইন্টারশিথ চার্জিং কারেন্ট ও জটিল ট্রান্সফরমার ট্যাপিংয়ের কারণে বাস্তবে আধুনিক XLPE কেবলে সমসত্ত্ব উচ্চ-গুণমানের ইনসুলেশনই বেশি ব্যবহৃত হয়।'
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
