// Communication, Control Systems & Microprocessor (8085/8086) — Part 1 (Chapters 1–4 | BCS Technical EEE 200 Written + BUET / BTCL / CAAB / PGCB / BPDB AE)
// Reference: Simon Haykin (Communication Systems), B.P. Lathi (Modern Digital & Analog Communication Systems), George Kennedy (Electronic Communication Systems), Gerd Keiser (Optical Fiber Communications), Theodore Rappaport (Wireless Communications)

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: Analog Communication — AM, DSB-SC, SSB-SC, Superheterodyne Receiver, FM & PM
  // =========================================================================
  {
    id: 'eee-cc-ch1-analog-am-fm',
    title: 'Chapter 1: Analog Communication — AM, DSB-SC, SSB-SC, Superheterodyne Receiver, FM & PM',
    textbook: 'Simon Haykin (Ch. 2–3) • B.P. Lathi (Ch. 4) • George Kennedy (Ch. 1–6) • BCS Technical EEE 200 Written & BTCL / CAAB AE',
    basicsBn: 'অ্যানালগ কমিউনিকেশন (Analog Communication) হলো বেতার সম্প্রচার, টেলিযোগাযোগ ও আধুনিক RF ইঞ্জিনিয়ারিংয়ের মূল ভিত্তি। লো-ফ্রিকোয়েন্সি মেসেজ সিগন্যাল (যেমন ভয়েস 300 Hz–3.4 kHz) সরাসরি অ্যান্টেনা দিয়ে পাঠানো যায় না — কারণ অ্যান্টেনার দৈর্ঘ্য λ/4 হতে হলে কিলোমিটার লম্বা অ্যান্টেনা লাগবে, সিগন্যালগুলো পরস্পর মিশে যাবে (Interference) এবং অ্যাটেনুয়েশন বেশি হবে। তাই উচ্চ-ফ্রিকোয়েন্সি ক্যারিয়ারের Amplitude (AM), Frequency (FM) বা Phase (PM) পরিবর্তন করে Modulation করা হয়। BCS Technical EEE 200 Written এবং BUET, BTCL, CAAB, PGCB ও BPDB AE পরীক্ষায় Noise Figure ও Friis Cascade Formula, AM Modulation Index (μ), Power Efficiency (33.33%), DSB-SC/SSB-SC সাশ্রয়, Superheterodyne Receiver-এর IF (455 kHz / 10.7 MHz) ও Image Frequency, এবং FM-এর Carson Rule (BW = 2(Δf + f_m)) থেকে প্রতি বছর সরাসরি প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Communication System Model, Thermal Noise, SNR, Noise Figure & Friis Cascade Formula',
        body: 'যেকোনো কমিউনিকেশন সিস্টেমের মূল উপাদান হলো Information Source → Transmitter (Modulator) → Channel (Noise যুক্ত) → Receiver (Demodulator) → Destination। চ্যানেলের অভ্যন্তরীণ তাপীয় নয়েজই (Thermal/Johnson Noise) সিস্টেমের সর্বোচ্চ পাল্লা ও নির্ভুলতা সীমাবদ্ধ করে।',
        bullets: [
          'Modulation-এর ৪টি প্রধান উদ্দেশ্য: (১) Practical Antenna Height — h ≈ [[λ|4]] = [[c|4f]] (3 kHz-এর জন্য 25 km, কিন্তু 1 MHz-এর জন্য মাত্র 75 m!), (২) Frequency Division Multiplexing (একাধিক চ্যানেল একসাথে পাঠানো), (৩) Narrow-banding (ফ্রিকোয়েন্সি অনুপাত কমানো), (৪) Noise Immunity ও দূরপাল্লার প্রোপাগেশন।',
          'Thermal Noise (Johnson-Nyquist Noise): রোধকের ভেতর ইলেকট্রনের র‍্যান্ডম তাপীয় গতির ফলে উৎপন্ন White Gaussian Noise। Available Noise Power **N = k T B** (W), যেখানে Boltzmann Constant k = 1.38 × 10⁻²³ J/K, T = পরম তাপমাত্রা (স্ট্যান্ডার্ড T_0 = 290 K), B = Bandwidth (Hz)। RMS নয়েজ ভোল্টেজ V_n = √(4 k T B R)।',
          'Signal-to-Noise Ratio (SNR): SNR = [[S|N]] = [[P_signal|P_noise]]। ডেসিবেলে **SNR_dB = 10 log₁₀([[S|N]])**। রিসিভারে সিগন্যাল শনাক্তকরণের জন্য SNR যত বেশি, মান তত ভালো।',
          'Noise Factor (F) ও Noise Figure (NF): কোনো নেটওয়ার্ক ইনপুট SNR-কে কত গুণ অবনতি ঘটায় তার পরিমাপ — **F = [[SNR_in|SNR_out]] = 1 + [[T_e|T_0]]** (রৈখিক স্কেলে সর্বদা F ≥ 1)। ডেসিবেলে **NF = 10 log₁₀(F)** dB (আদর্শ noiseless ডিভাইসে F = 1, NF = 0 dB)।',
          'Friis Cascade Noise Formula: একাধিক স্টেজ (Gain G_1, G_2, G_3... এবং Noise Factor F_1, F_2, F_3...) সিরিজে যুক্ত থাকলে মোট Noise Factor: **F_total = F_1 + [[F_2 − 1|G_1]] + [[F_3 − 1|G_1 G_2]] + ...**। এই সূত্রের মূল শিক্ষা: **প্রথম স্টেজের (LNA / RF Amplifier) Gain বেশি ও Noise Figure কম হতে হবে!**',
          'Equivalent Noise Temperature (T_e): স্যাটেলাইট ও মাইক্রোওয়েভ রিসিভারে কম নয়েজ বোঝাতে T_e = T_0 (F − 1) ব্যবহৃত হয় এবং ক্যাসকেডে **T_e,total = T_1 + [[T_2|G_1]] + [[T_3|G_1 G_2]] + ...**।'
        ]
      },
      {
        heading: 'Amplitude Modulation (AM / DSB-FC): Equation, Modulation Index, Sidebands & Power Efficiency',
        body: 'Standard AM বা DSB-FC (Double Sideband Full Carrier)-এ ক্যারিয়ার সিগন্যাল c(t) = A_c cos(2π f_c t)-এর অ্যামপ্লিটিউড মেসেজ সিগন্যাল m(t) = A_m cos(2π f_m t)-এর সাথে রৈখিকভাবে পরিবর্তিত হয়। ফলে মূল ক্যারিয়ারের পাশাপাশি Upper Sideband (USB) ও Lower Sideband (LSB) তৈরি হয়।',
        diagram: 'fig-cc-am-fm',
        bullets: [
          'Single-Tone AM Equation: **s(t) = A_c [1 + μ cos(ω_m t)] cos(ω_c t)** = A_c cos(ω_c t) + [[μ A_c|2]] cos(ω_c + ω_m)t + [[μ A_c|2]] cos(ω_c − ω_m)t। এখানে Carrier (f_c), USB (f_c + f_m) ও LSB (f_c − f_m) — মোট ৩টি কম্পোনেন্ট থাকে।',
          'Modulation Index (μ বা m_a): **μ = [[A_m|A_c]] = [[V_max − V_min|V_max + V_min]]** (শতকরায় প্রকাশ করলে %μ = μ × 100%)। μ < 1 হলে Under-modulation (সঠিক), μ = 1 হলে Critical/100% Modulation (সর্বোত্তম দক্ষতা), আর μ > 1 হলে **Over-modulation** (Phase Reversal ও Envelope Distortion ঘটে — Envelope Detector দিয়ে উদ্ধার করা যায় না!)।',
          'AM Bandwidth: মেসেজের সর্বোচ্চ ফ্রিকোয়েন্সি f_m হলে AM-এর প্রয়োজনীয় ব্যান্ডউইথ **BW_AM = f_USB − f_LSB = 2 f_m** (যেমন: 5 kHz অডিওর জন্য 10 kHz চ্যানেল)।',
          'Power Relations: ক্যারিয়ার পাওয়ার P_c = [[A_c²|2 R]], প্রতিটি সাইডব্যান্ড পাওয়ার P_USB = P_LSB = [[μ² P_c|4]], মোট সাইডব্যান্ড পাওয়ার P_SB = [[μ² P_c|2]]। অতএব মোট ট্রান্সমিটেড পাওয়ার **P_t = P_c (1 + [[μ²|2]])**।',
          'Transmission Efficiency (η): প্রকৃত তথ্য শুধু সাইডব্যান্ডে থাকে, ক্যারিয়ারে কোনো তথ্য নেই। তাই **η = [[P_SB|P_t]] = [[μ²|2 + μ²]]**। 100% মডুলেশনে (μ = 1) সর্বোচ্চ দক্ষতা মাত্র **33.33%** (অর্থাৎ দুই-তৃতীয়াংশ পাওয়ার ক্যারিয়ারে নষ্ট হয়!)।',
          'Antenna Current ও Multi-Tone AM: একই লোড R-এ I_t = I_c √(1 + [[μ²|2]])। একাধিক সাইন-ওয়েভ মেসেজ থাকলে মোট মডুলেশন সূচক **μ_t = √(μ_1² + μ_2² + μ_3² + ...)** (ডিস্টর্শন এড়াতে μ_t ≤ 1 হতে হবে)।'
        ]
      },
      {
        heading: 'Suppressed Carrier Systems: DSB-SC, SSB-SC (Filter/Phase-Shift/Weaver) & VSB',
        body: 'স্ট্যান্ডার্ড AM-এ 66.7% থেকে 100% পাওয়ার অপচয় হয় এবং 2 f_m ব্যান্ডউইথ লাগে। তথ্য-বহন না করা ক্যারিয়ার এবং একটি পুনরাবৃত্ত সাইডব্যান্ড বাদ দিয়ে DSB-SC, SSB-SC ও VSB উদ্ভাবন করা হয়েছে।',
        bullets: [
          'DSB-SC (Double Sideband Suppressed Carrier): s(t) = A_c m(t) cos(ω_c t) = [[A_c A_m|2]] [cos(ω_c + ω_m)t + cos(ω_c − ω_m)t]। ক্যারিয়ার না থাকায় μ = 1 এ **66.67% পাওয়ার সাশ্রয়** হয় (দক্ষতা η = 100%), কিন্তু ব্যান্ডউইথ আগের মতোই **2 f_m** থাকে। জেনারেশনে Balanced Modulator বা Ring Modulator ব্যবহৃত হয়।',
          'SSB-SC (Single Sideband Suppressed Carrier): যেকোনো একটি সাইডব্যান্ড (USB অথবা LSB) ও ক্যারিয়ার উভয়ই বাদ দেওয়া হয়। ব্যান্ডউইথ অর্ধেক (**BW_SSB = f_m**) এবং μ = 1 এ **83.33% পাওয়ার সাশ্রয়** হয় (P_t = [[P_c|4]] বনাম [[3 P_c|2]])। ভয়েস/HF মিলিটারি ও এভিয়েশন লিংকে অত্যন্ত জনপ্রিয়।',
          'SSB-SC জেনারেশনের ৩টি পদ্ধতি: (১) **Filter Method** (Balanced Modulator + Sharp BPF; খুব লো-ফ্রিকোয়েন্সি গ্যাপে কঠিন), (২) **Phase-Shift (Hartley) Method** (ম্যাসেজ ও ক্যারিয়ারের 90° Hilbert Transform; Wideband 90° ফেজ-শিফটার ডিজাইন কঠিন), (৩) **Weaver (Third) Method** (ডাবল কোয়াড্রেচার মডুলেশন; DC-এর কাছাকাছি সিগন্যালেও কার্যকর)।',
          'Coherent (Synchronous) Detection-এর প্রয়োজনীয়তা: DSB-SC ও SSB-SC-এর এনভেলপে মেসেজ সংরক্ষিত থাকে না বলে সাধারণ Envelope Detector কাজ করে না। রিসিভারে স্থানীয় অসিলেটর (LO)-কে ক্যারিয়ারের ফ্রিকোয়েন্সি ও ফেজের সাথে সিঙ্ক্রোনাইজ করতে হয় (Costas Loop বা Pilot Carrier)। ফেজ ত্রুটি φ হলে আউটপুট cos φ হারে কমে (φ = 90° হলে **Quadrature Null Effect** — আউটপুট শূন্য!)।',
          'VSB (Vestigial Sideband): টেলিভিশন ভিডিও সিগন্যালের মতো DC/নিম্ন ফ্রিকোয়েন্সি সমৃদ্ধ সিগন্যালে তীক্ষ্ণ SSB ফিল্টার বানানো অসম্ভব। তাই একটি পূর্ণ সাইডব্যান্ড ও অন্যটির একটি ক্ষুদ্র অংশ (Vestige) পাঠানো হয়। ব্যান্ডউইথ **BW_VSB = f_m + f_v** (Analog TV ভিডিওতে f_m = 4.2 MHz, f_v ≈ 0.75–1.25 MHz, মোট ভিডিও BW ≈ 5.5 MHz এবং অডিও সহ 6/7/8 MHz)।'
        ]
      },
      {
        heading: 'AM Modulators & Demodulators: Square-Law, Envelope Detector & Diagonal Clipping',
        body: 'কম-পাওয়ার ও বেশি-পাওয়ার AM তৈরির পদ্ধতি এবং প্র্যাকটিক্যাল Envelope Detector-এর RC টাইম-কনস্ট্যান্ট নকশা BCS/BUET লিখিত পরীক্ষায় অত্যন্ত গুরুত্বপূর্ণ।',
        bullets: [
          'Square-Law Modulator (Low-Level AM): ডায়োড বা FET-এর নন-লিনিয়ার অঞ্চল v_out = a_1 v_in + a_2 v_in² ব্যবহার করে [m(t) + c(t)] দিলে আউটপুটে 2 a_2 m(t) c(t) প্রোডাক্ট টার্ম তৈরি হয়; এরপর f_c কেন্দ্রিক Bandpass Filter দিলে AM পাওয়া যায়।',
          'Switching Modulator ও Ring Modulator: উচ্চ-অ্যামপ্লিটিউড ক্যারিয়ার ডায়োডকে সুইচের মতো ON/OFF করে DSB-FC (Switching) বা DSB-SC (Double Balanced Ring Modulator) তৈরি করে। Ring Modulator-এ ক্যারিয়ার ও মেসেজ উভয়ই আউটপুটে সম্পূর্ণ suppressed থাকে।',
          'High-Level Collector/Plate Modulated Class-C Amplifier: বাণিজ্যিক AM ব্রডকাস্ট ট্রান্সমিটারে ক্যারিয়ার শেষ স্টেজে উচ্চ-দক্ষ Class-C অ্যামপ্লিফায়ারের কালেক্টর সাপ্লাইয়ের সাথে অডিও ট্রান্সফর্মার দিয়ে যুক্ত করে মডুলেশন করা হয়। অডিও পাওয়ার চাহিদা = [[μ²|2]] P_c (100% এ P_c/2)।',
          'Envelope Detector (Diode + Parallel RC): বাণিজ্যিক AM রিসিভারে সবচেয়ে সস্তা ও জনপ্রিয় ডিমডুলেটর (কোনো স্থানীয় অসিলেটর লাগে না)। পজিটিভ পিকে ডায়োড চার্জ করে এবং পিকের মাঝে C, R দিয়ে ডিসচার্জ হয়।',
          'RC Time Constant শর্ত ও Diagonal Clipping: ক্যারিয়ার রিপল কমাতে RC ≫ [[1|f_c]] এবং এনভেলপের ঢাল অনুসরণ করতে **RC ≤ [[√(1 − μ²)|2π f_m μ]]** (প্রায় [[1|ω_m μ]])। যদি RC খুব বড় হয় তবে ডিসচার্জ ধীর হয়ে **Diagonal Clipping** ঘটে; আর RC খুব ছোট হলে অতিরিক্ত ক্যারিয়ার রিপল ঢুকে পড়ে।'
        ]
      },
      {
        heading: 'Superheterodyne Receiver: Block Diagram, IF Choice, Image Frequency & IRR',
        body: 'সাধারণ TRF (Tuned Radio Frequency) রিসিভারে প্রতিটি স্টেশনের জন্য ফিল্টারের Q ও ব্যান্ডউইথ স্থির রাখা অসম্ভব। Armstrong-এর Superheterodyne Receiver যেকোনো আগত স্টেশনকে (f_s) একটি স্থির Intermediate Frequency (f_IF)-এ রূপান্তর করে উচ্চ সিলেক্টিভিটি ও সেন্সিটিভিটি নিশ্চিত করে।',
        bullets: [
          'মূল ব্লক ডায়াগ্রাম: **RF Amplifier** (স্বল্প নয়েজ, ইমেজ রিজেকশন) → **Mixer + Local Oscillator (LO)** (Heterodyning) → **IF Amplifier** (স্থির f_IF, মূল গেইন ও সিলেক্টিভিটি) → **Detector** → **AF Amplifier** → Speaker। আধুনিক রিসিভারে AGC (Automatic Gain Control) ফেডিং কমাতে ব্যবহৃত হয়।',
          'স্ট্যান্ডার্ড IF ও LO টিউনিং: AM ব্রডকাস্ট (535–1605 kHz)-এর জন্য **f_IF = 455 kHz**; FM ব্রডকাস্ট (88–108 MHz)-এর জন্য **f_IF = 10.7 MHz**। সাধারণত High-Side Injection ব্যবহৃত হয়: **f_LO = f_s + f_IF** (যাতে LO-এর টিউনিং রেঞ্জ অনুপাত কম হয়)।',
          'Image Frequency (f_si): High-Side Injection-এ কাঙ্ক্ষিত f_s ছাড়াও আরেকটি অবাঞ্ছিত স্টেশন **f_si = f_s + 2 f_IF = f_LO + f_IF** একই মিক্সারে f_IF তৈরি করতে পারে! Low-Side Injection-এ f_si = f_s − 2 f_IF। মনে রাখো: IF স্টেজ ইমেজ ফ্রিকোয়েন্সিকে কখনোই আটকাতে পারে না — কেবল RF Amplifier-এর প্রি-সিলেক্টর টিউনড সার্কিটই পারে!',
          'Image Rejection Ratio (IRR): একটি সিঙ্গেল-টিউনড RF স্টেজের জন্য **IRR = √(1 + Q² ρ²)**, যেখানে **ρ = [[f_si|f_s]] − [[f_s|f_si]]** এবং Q = RF সার্কিটের Loaded Quality Factor। ডেসিবেলে IRR_dB = 20 log₁₀(IRR)।',
          'কেন খুব কম বা খুব বেশি f_IF সমস্যা?: f_IF খুব বেশি হলে সিলেক্টিভিটি কমে যায় ও হাই-ফ্রিকোয়েন্সি ট্র্যাকিং কঠিন হয়; আবার f_IF খুব কম হলে f_si কাঙ্ক্ষিত f_s-এর খুব কাছে চলে আসে ফলে ইমেজ রিজেকশন খারাপ হয় (সমাধান: **Double-Conversion Superheterodyne**!)।',
          'IF-এর সুবিধা: সব স্টেশনের সিলেক্টিভিটি, গেইন ও ব্যান্ডউইথ একই স্থির ফ্রিকোয়েন্সিতে ডিজাইন করা যায় এবং টিউনিংয়ে কেবল ৩টি গ্যাংড ক্যাপাসিটর লাগে। Fidelity মানে অডিও ব্যান্ডউইথের সঠিক পুনরুদ্ধার, Sensitivity মানে দুর্বলতম সিগন্যাল ধরার ক্ষমতা (μV), আর Selectivity মানে পাশের চ্যানেল বাতিলের ক্ষমতা।'
        ]
      },
      {
        heading: 'Angle Modulation (FM & PM): Carson’s Rule, NBFM vs WBFM, Pre-Emphasis & Armstrong Indirect FM',
        body: 'Angle Modulation-এ ক্যারিয়ারের অ্যামপ্লিটিউড ধ্রুব থাকে (Constant Envelope), কিন্তু মেসেজ অনুযায়ী ফ্রিকোয়েন্সি (FM) বা ফেজ (PM) পরিবর্তিত হয়। ফলে অ্যামপ্লিটিউড নয়েজের বিরুদ্ধে এটি অসাধারণ সুরক্ষা দেয় এবং পাওয়ার সর্বদা ধ্রুব থাকে।',
        bullets: [
          'FM বনাম PM সমীকরণ: **FM:** s_FM(t) = A_c cos[ω_c t + k_f ∫ m(t) dt] (ω_i = ω_c + k_f m(t)); **PM:** s_PM(t) = A_c cos[ω_c t + k_p m(t)] (Δφ = k_p m(t))। সাইনুসয়েডাল মেসেজে PM-এর β কেবল A_m-এর উপর নির্ভর করে, কিন্তু FM-এর **β = [[Δf|f_m]] = [[k_f A_m|2π f_m]]** — f_m-এর ব্যস্তানুপাতিক!',
          'Modulation Index (β) ও Frequency Deviation (Δf): Δf = [[k_f A_m|2π]] (Hz)। বাণিজ্যিক FM ব্রডকাস্টে সর্বোচ্চ **Δf_max = 75 kHz** ও f_m,max = 15 kHz ⇒ **Deviation Ratio D = 5**। টেলিভিশন সাউন্ড FM-এ Δf_max = 25 kHz।',
          'NBFM বনাম WBFM: **β ≪ 1** (সাধারণত β < 0.5 বা π/6) হলে Narrowband FM — এতে শুধু ক্যারিয়ার ও প্রথম জোড়া সাইডব্যান্ড থাকে (BW ≈ 2 f_m), তবে একটি সাইডব্যান্ডের ফেজ AM-এর তুলনায় 180° উল্টানো থাকে (অ্যামপ্লিটিউড কিছুটা পরিবর্তিত হয়)। **β ≥ 1** হলে Wideband FM — অসীম সংখ্যক Bessel Function J_n(β) সাইডব্যান্ড তৈরি হয়।',
          'Carson’s Rule (ব্যান্ডউইথ): 98% এর বেশি পাওয়ার ধারণকারী FM ব্যান্ডউইথ **BW_FM = 2(Δf + f_m) = 2 f_m (β + 1)**। বাণিজ্যিক FM-এ BW = 2(75 + 15) = **180 kHz** (গার্ড ব্যান্ডসহ স্ট্যান্ডার্ড চ্যানেল **200 kHz**)।',
          'FM-এর মোট পাওয়ার ও Bessel Identity: যেহেতু Σ J_n²(β) = 1, তাই FM-এ মোট ট্রান্সমিটেড পাওয়ার **P_t = P_c = [[A_c²|2 R]]** সর্বদা ধ্রুব (β-এর ওপর নির্ভর করে না; ক্যারিয়ারে কিছু নির্দিষ্ট β যেমন **2.405, 5.52, 8.65**-এ J_0(β) = 0 হয় অর্থাৎ **Carrier Null** ঘটে!)।',
          'Pre-Emphasis, De-Emphasis ও Armstrong Indirect FM: FM ডিমডুলেটরের (Discriminator) আউটপুট নয়েজ PSD ফ্রিকোয়েন্সির বর্গের (f²) সাথে বাড়ে — একে **Triangular Noise Spectrum** বলে। তাই ট্রান্সমিটারে উচ্চ অডিও ফ্রিকোয়েন্সি বুস্ট (**Pre-Emphasis**, HPF, τ = 75 μs US / 50 μs Europe) এবং রিসিভারে সমান হারে কমানো (**De-Emphasis**, LPF) হয়। স্থিতিশীল ক্রিস্টাল অসিলেটর দিয়ে WBFM বানাতে **Armstrong Indirect FM** ব্যবহৃত হয়: NBFM (Δf অতি ক্ষুদ্র) → Frequency Multiplier (×n) → Mixer → Multiplier (×m), যেখানে **Δf ও f_c উভয়ই n গুণ হয়, কিন্তু f_m অপরিবর্তিত থাকে**!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: Complete Comparison of Analog Modulation Schemes (AM, DSB-SC, SSB-SC, VSB, NBFM & WBFM)',
        headers: ['Parameter', 'AM (DSB-FC)', 'DSB-SC', 'SSB-SC', 'VSB', 'NBFM', 'WBFM'],
        rows: [
          ['Transmitted Signal', 'Carrier + USB + LSB', 'USB + LSB', 'USB or LSB only', '1 SB + Vestige', 'Carrier + 1st pair SB', 'Carrier + Many Bessel SB'],
          ['Bandwidth (BW)', '2 f_m', '2 f_m', 'f_m (minimum)', 'f_m + f_v', '2 f_m', '2(Δf + f_m) [Carson]'],
          ['Power Efficiency (μ=1)', '33.33% max', '100% (66.7% saved)', '100% (83.3% saved)', '~90–95%', 'Constant P_t = P_c', 'Constant P_t = P_c'],
          ['Carrier Power', 'P_c (wasted)', 'Zero (Suppressed)', 'Zero (Suppressed)', 'Optional Pilot', 'J_0²(β) P_c', 'Varies (Null at β=2.405)'],
          ['Modulator Circuit', 'Switching / Class-C', 'Balanced / Ring', 'Filter / Phase / Weaver', 'BM + Asymmetric Filter', 'Integrator + PM', 'Varactor / Armstrong'],
          ['Demodulator Circuit', 'Envelope Detector', 'Coherent (Costas)', 'Coherent (LO Sync)', 'Envelope / Coherent', 'Slope / PLL / Foster-Seeley', 'Limiter + Discriminator / PLL'],
          ['SNR Improvement (FoM)', 'μ² / (2 + μ²) ≤ 1/3', '1 (0 dB gain)', '1 (0 dB gain)', '< 1', 'Low', '3β²(β+1) [huge gain!]'],
          ['Circuit Complexity', 'Very Low (Cheapest)', 'Moderate', 'High (Strict LO sync)', 'Moderate–High', 'Moderate', 'High'],
          ['Primary Application', 'AM Broadcast (MW/SW)', 'Stereo Pilot / Telemetry', 'Aviation / Military HF', 'Analog TV Video', 'Police / Two-way Radio', 'FM Radio (88–108 MHz)']
        ]
      },
      {
        title: 'Table 1.2: Superheterodyne Receiver Standard Bands, Intermediate Frequencies & Performance Specs',
        headers: ['Service / Band', 'RF Tuning Range', 'Standard IF (f_IF)', 'Channel BW', 'Max Δf / f_m', 'Key Design Feature'],
        rows: [
          ['AM Medium Wave (MW)', '535 – 1605 kHz', '455 kHz', '10 kHz (9 kHz EU)', 'f_m = 4.5–5 kHz', 'High-side LO: 990–2060 kHz'],
          ['AM Short Wave (SW)', '3 – 30 MHz', '455 kHz / 1.6 MHz', '5–10 kHz', 'f_m = 2.5–5 kHz', 'Double conversion for IRR'],
          ['FM Broadcast (VHF)', '88 – 108 MHz', '10.7 MHz', '200 kHz', 'Δf = 75 kHz, f_m = 15 kHz', 'Pre/De-emphasis (50/75 μs)'],
          ['Analog TV (VHF/UHF)', '54 – 890 MHz', '45.75 MHz (Vid) / 41.25 (Aud)', '6 / 7 / 8 MHz', 'f_m = 4.2 MHz, Δf = 25 kHz', 'VSB Video + FM Audio'],
          ['Aviation VHF AM', '118 – 137 MHz', '10.7 / 21.4 MHz', '25 kHz / 8.33 kHz', 'AM Voice (f_m ≤ 3 kHz)', 'Why AM? No Capture Effect!'],
          ['Sensitivity Spec', 'Min RF for given SNR', 'Measured in μV or dBm', 'Set by RF/IF Gain & NF', 'Higher gain → better', 'LNA lowers overall F_total'],
          ['Selectivity Spec', 'Reject adjacent channel', 'Set by IF Filter Q', 'Shape Factor ≈ 1.2–2', 'Steep skirts desired', 'Ceramic / SAW / Crystal IF'],
          ['Fidelity Spec', 'Flat audio response', 'Avoid clipping sidebands', 'Needs adequate IF BW', 'Too narrow cuts highs', 'Trade-off with Selectivity'],
          ['Image Rejection (IRR)', 'f_si = f_s + 2 f_IF', 'Set by RF Pre-selector ONLY', 'IRR = √(1 + Q² ρ²)', 'IF stage cannot reject f_si', 'Higher f_IF pushes f_si away']
        ]
      },
      {
        title: 'Table 1.3: Noise Metrics, Modulation Index Effects & FM vs PM Behavioral Matrix',
        headers: ['Parameter / Change', 'Formula / Expression', 'AM Behavior', 'FM Behavior', 'PM Behavior', 'BCS / AE Exam Note'],
        rows: [
          ['Thermal Noise Power', 'N = k T B', 'White, flat PSD', 'Converted to f² at output', 'Flat PSD at output', 'k = 1.38×10⁻²³ J/K, T_0 = 290 K'],
          ['Noise Figure (dB)', 'NF = 10 log₁₀(SNR_in/SNR_out)', '≥ 0 dB', '≥ 0 dB', '≥ 0 dB', 'NF = 0 dB ⇒ F = 1, T_e = 0 K'],
          ['Cascade First Stage', 'F_tot = F_1 + (F_2−1)/G_1 + ...', 'LNA minimizes NF', 'LNA minimizes NF', 'LNA minimizes NF', 'Gain G_1 must be linear, not dB!'],
          ['Doubling Message A_m', 'Linear with A_m', 'μ doubles; P_t rises', 'Δf & β double; BW rises', 'β doubles; BW rises', 'FM/PM total power unchanged'],
          ['Doubling Message f_m', 'Dependent on modulation', 'μ fixed; BW doubles', 'Δf fixed; β halves!', 'β fixed; Δf doubles!', 'Favorite BUET/BTCL trap!'],
          ['Total Power P_t', 'Depends on envelope', 'P_c (1 + μ²/2)', 'Constant (= P_c)', 'Constant (= P_c)', 'FM wastes zero extra TX power'],
          ['Frequency Multiplier ×n', 'Mixer vs Multiplier', 'Distorts envelope', 'f_c→n f_c, Δf→n Δf, β→n β', 'f_c→n f_c, β→n β', 'f_m never changes!'],
          ['Mixer (Shift by f_LO)', 'Heterodyning', 'f_c→f_c±f_LO, BW fixed', 'f_c→f_c±f_LO, Δf fixed', 'f_c→f_c±f_LO, β fixed', 'Δf & f_m unchanged in mixer'],
          ['FM Threshold Effect', 'Limiter performance', 'No abrupt threshold', 'Sharp drop below ~10 dB', 'Sharp drop below ~10 dB', 'Capture Effect locks stronger FM']
        ]
      }
    ],
    formulas: [
      'Thermal Noise & SNR: N = k T B  |  V_n,rms = √(4 k T B R)  |  SNR_dB = 10 log₁₀([[S|N]])  (k = 1.38 × 10⁻²³ J/K, T_0 = 290 K)',
      'Noise Figure & Friis Cascade Formula: F = [[SNR_in|SNR_out]] = 1 + [[T_e|T_0]]  |  NF = 10 log₁₀(F) dB  |  F_total = F_1 + [[F_2 − 1|G_1]] + [[F_3 − 1|G_1 G_2]] + ...',
      'AM Modulation Index: μ = [[A_m|A_c]] = [[V_max − V_min|V_max + V_min]]  |  A_c = [[V_max + V_min|2]]  |  A_m = [[V_max − V_min|2]]',
      'AM Power, Antenna Current & Efficiency: P_t = P_c (1 + [[μ²|2]])  |  P_SB = [[μ² P_c|2]]  |  I_t = I_c √(1 + [[μ²|2]])  |  η = [[μ²|2 + μ²]] (max 33.33%)',
      'Multi-Tone AM & Envelope Detector Condition: μ_t = √(μ_1² + μ_2² + ... + μ_n²) ≤ 1  |  [[1|f_c]] ≪ RC ≤ [[√(1 − μ²)|2π f_m μ]]',
      'DSB-SC, SSB-SC & VSB Bandwidth / Power Saving: BW_DSB = 2 f_m (66.7% saved)  |  BW_SSB = f_m (83.3% saved at μ=1)  |  BW_VSB = f_m + f_v',
      'Superheterodyne Image Frequency & IRR: f_LO = f_s + f_IF  |  f_si = f_s + 2 f_IF  |  IRR = √(1 + Q² ρ²),  ρ = [[f_si|f_s]] − [[f_s|f_si]]',
      'FM & PM Modulation Index: β_FM = [[Δf|f_m]] = [[k_f A_m|2π f_m]]  |  β_PM = k_p A_m  |  Δf_PM = β_PM f_m = [[k_p A_m f_m|1]]',
      'Carson’s Rule & FM Bandwidth: BW_FM = 2(Δf + f_m) = 2 f_m (β + 1)  |  Commercial FM: Δf = 75 kHz, f_m = 15 kHz ⇒ BW = 180 kHz',
      'FM Frequency Multiplier vs Mixer (Armstrong): Multiplier ×n ⇒ f_c\' = n f_c, Δf\' = n Δf, β\' = n β, f_m\' = f_m  |  Mixer ⇒ only f_c shifts'
    ],
    workedExamples: [
      {
        title: 'Example 1.1: Cascaded Receiver Noise Figure & Equivalent Noise Temperature (Friis Formula)',
        problem: 'A 3-stage RF receiver front-end consists of: Stage 1 (LNA): G_1 = 15 dB, NF_1 = 2 dB; Stage 2 (Mixer): G_2 = 6 dB, NF_2 = 8 dB; Stage 3 (IF Amp): G_3 = 20 dB, NF_3 = 5 dB. Find (a) total linear Noise Factor F_total, (b) total Noise Figure NF_total in dB, and (c) equivalent input noise temperature T_e at T_0 = 290 K.',
        steps: `Given Data:
Stage 1 (LNA): G_1 = 15 dB, NF_1 = 2 dB
Stage 2 (Mixer): G_2 = 6 dB, NF_2 = 8 dB
Stage 3 (IF Amp): G_3 = 20 dB, NF_3 = 5 dB
Standard reference temperature, T_0 = 290 K

Step 1 (dB থেকে Linear অনুপাতে রূপান্তর):
F_1 = 10^(2/10) = 10^0.2 = 1.5849
G_1 = 10^(15/10) = 10^1.5 = 31.6228
F_2 = 10^(8/10) = 10^0.8 = 6.3096
G_2 = 10^(6/10) = 10^0.6 = 3.9811
F_3 = 10^(5/10) = 10^0.5 = 3.1623

Formula:
F_total = F_1 + [[F_2 − 1|G_1]] + [[F_3 − 1|G_1 G_2]]

Step 2 (Friis Cascade গণনা):
Stage 2 contribution = [[6.3096 − 1|31.6228]] = [[5.3096|31.6228]] = 0.1679
Stage 3 contribution = [[3.1623 − 1|31.6228 × 3.9811]] = [[2.1623|125.8935]] = 0.0172
F_total = 1.5849 + 0.1679 + 0.0172 = ==1.7700==

Step 3 (Total NF in dB ও T_e):
NF_total = 10 log₁₀(1.7700) = ==2.48 dB==
T_e = T_0 (F_total − 1) = 290 × (1.7700 − 1) = 290 × 0.7700 = ==223.3 K==

Answer: F_total = ==1.77==, NF_total = ==2.48 dB==, T_e = ==223.3 K==`,
        shortcut: 'সর্বদা আগে dB মানগুলো 10^(dB/10) দিয়ে linear-এ নাও! কখনোই সরাসরি dB মান Friis সূত্রে বসাবে না। খেয়াল করো উচ্চ গেইন G_1 = 31.62 থাকার ফলে Mixer-এর 8 dB নয়েজ কমে মাত্র 0.168-এ নেমে এসেছে!'
      },
      {
        title: 'Example 1.2: AM Envelope Analysis, Power Distribution, Antenna Current & Efficiency',
        problem: 'An AM transmitter delivers an unmodulated carrier power of 10 kW into a 50 Ω antenna. When modulated by a 4 kHz sinusoidal tone, the oscilloscope envelope shows V_max = 180 V and V_min = 60 V. Calculate: (a) modulation index μ, (b) total transmitted power P_t, (c) power in each sideband, (d) transmission efficiency η, (e) modulated antenna RMS current I_t, and (f) required bandwidth.',
        diagram: 'fig-cc-am-fm',
        steps: `Given Data:
Unmodulated carrier power, P_c = 10 kW = 10,000 W
Antenna resistance, R = 50 Ω
Message frequency, f_m = 4 kHz
Envelope peak-to-trough values: V_max = 180 V, V_min = 60 V

Step 1 (Modulation Index μ):
Formula: μ = [[V_max − V_min|V_max + V_min]]
μ = [[180 − 60|180 + 60]] = [[120|240]] = ==0.5 (50%)==

Step 2 (Total Power P_t & Sideband Power):
P_t = P_c (1 + [[μ²|2]]) = 10 × (1 + [[0.25|2]]) = 10 × 1.125 = ==11.25 kW==
Total sideband power, P_SB = P_t − P_c = 11.25 − 10 = 1.25 kW
Power in each sideband: P_USB = P_LSB = [[P_SB|2]] = [[1.25|2]] = ==0.625 kW== (625 W each)

Step 3 (Transmission Efficiency η):
η = [[μ²|2 + μ²]] × 100% = [[0.25|2 + 0.25]] × 100% = [[0.25|2.25]] × 100% = ==11.11%==

Step 4 (Unmodulated & Modulated Antenna RMS Current):
I_c = √([[P_c|R]]) = √([[10000|50]]) = √200 = 14.142 A
I_t = I_c √(1 + [[μ²|2]]) = 14.142 × √1.125 = 14.142 × 1.0607 = ==15.00 A==

Step 5 (Bandwidth):
BW = 2 f_m = 2 × 4 kHz = ==8 kHz==

Answer: μ = ==0.5==, P_t = ==11.25 kW==, P_USB = P_LSB = ==625 W==, η = ==11.11%==, I_t = ==15.00 A==, BW = ==8 kHz==`,
        shortcut: 'দ্রুত যাচাই: μ = 0.5 হলে P_t/P_c = 1.125 এবং η = 1/9 = 11.11%। মুখস্থ রাখো: μ = 1 ⇒ η = 33.33%, μ = 0.5 ⇒ η = 11.11%।'
      },
      {
        title: 'Example 1.3: Multi-Tone AM Modulation & DSB-SC / SSB-SC Power Saving',
        problem: 'A 20 kW carrier is simultaneously amplitude modulated by three sinusoidal tones with modulation indices μ_1 = 0.3, μ_2 = 0.4, and μ_3 = 0.5. Calculate (a) total effective modulation index μ_t, (b) total transmitted AM power P_t, and (c) percentage power saved if DSB-SC and SSB-SC are used instead (to transmit identical sideband intelligence power).',
        steps: `Given Data:
Carrier power, P_c = 20 kW
Modulation indices: μ_1 = 0.3, μ_2 = 0.4, μ_3 = 0.5

Step 1 (Total Modulation Index μ_t):
Formula: μ_t = √(μ_1² + μ_2² + μ_3²)
μ_t = √(0.3² + 0.4² + 0.5²) = √(0.09 + 0.16 + 0.25) = √0.50 = ==0.7071== (70.71% < 100%, তাই কোনো ওভার-মডুলেশন নেই!)

Step 2 (Total AM Power P_t ও Sideband Power P_SB):
P_t = P_c (1 + [[μ_t²|2]]) = 20 × (1 + [[0.50|2]]) = 20 × 1.25 = ==25.0 kW==
Total Sideband Power, P_SB = P_t − P_c = 25.0 − 20.0 = 5.0 kW

Step 3 (DSB-SC ও SSB-SC Power Saving):
DSB-SC transmits only both sidebands: P_DSB = P_SB = 5.0 kW
% Power saved (DSB-SC) = [[P_t − P_DSB|P_t]] × 100% = [[20.0|25.0]] × 100% = ==80.0%==

SSB-SC transmits only ONE sideband: P_SSB = [[P_SB|2]] = 2.5 kW
% Power saved (SSB-SC) = [[P_t − P_SSB|P_t]] × 100% = [[22.5|25.0]] × 100% = ==90.0%==

Answer: μ_t = ==0.7071==, P_t = ==25.0 kW==, DSB-SC Saving = ==80.0%==, SSB-SC Saving = ==90.0%==`,
        shortcut: 'সূত্রের ম্যাজিক: DSB-SC পাওয়ার সেভিং = 2/(2 + μ_t²) × 100% এবং SSB-SC পাওয়ার সেভিং = (2 + μ_t²/2)/(2 + μ_t²) × 100%। μ = 1 হলে DSB-SC = 66.67%, SSB-SC = 83.33%।'
      },
      {
        title: 'Example 1.4: Superheterodyne Receiver Image Frequency & Image Rejection Ratio (IRR)',
        problem: 'A standard AM superheterodyne receiver (f_IF = 455 kHz, high-side injection) is tuned to a station at f_s = 1200 kHz. Its RF pre-selector has a single tuned LC circuit with loaded quality factor Q = 50. Calculate: (a) local oscillator frequency f_LO, (b) image frequency f_si, (c) Image Rejection Ratio (IRR) in linear scale and dB, and (d) required Q if f_IF were lowered to 100 kHz to achieve the same IRR.',
        steps: `Given Data:
Signal frequency, f_s = 1200 kHz
Intermediate frequency, f_IF = 455 kHz (High-side injection)
RF tuned circuit loaded quality factor, Q = 50

Step 1 (Local Oscillator & Image Frequency):
f_LO = f_s + f_IF = 1200 + 455 = ==1655 kHz==
f_si = f_s + 2 f_IF = 1200 + 2(455) = 1200 + 910 = ==2110 kHz==

Step 2 (Image Rejection Ratio — IRR):
Formula: ρ = [[f_si|f_s]] − [[f_s|f_si]]
ρ = [[2110|1200]] − [[1200|2110]] = 1.7583 − 0.5687 = 1.1896
IRR = √(1 + Q² ρ²) = √(1 + 50² × 1.1896²) = √(1 + 2500 × 1.4152) = √3539.0 = ==59.49==
IRR_dB = 20 log₁₀(59.49) = ==35.49 dB==

Step 3 (Comparison if f_IF = 100 kHz):
New f_si\' = 1200 + 2(100) = 1400 kHz
ρ\' = [[1400|1200]] − [[1200|1400]] = 1.1667 − 0.8571 = 0.3095
To maintain Q\' ρ\' = Q ρ = 50 × 1.1896 = 59.48:
Q\' = [[59.48|0.3095]] = ==192.2== (প্রায় ৪ গুণ তীক্ষ্ণ কয়েল লাগবে!)

Answer: f_LO = ==1655 kHz==, f_si = ==2110 kHz==, IRR = ==59.49 (35.49 dB)==, Required Q\' = ==192.2==`,
        shortcut: 'খেয়াল রাখো: IRR একটি ভোল্টেজ অনুপাত বলে dB করতে 20 log₁₀(IRR) নিতে হয় (10 log₁₀ নয়!)। আর f_IF কমালে ρ কমে যায়, তাই একই ইমেজ রিজেকশন পেতে অনেক উচ্চ Q-এর কয়েল লাগে।'
      },
      {
        title: 'Example 1.5: FM Bandwidth (Carson’s Rule), Effect of Changing f_m & Armstrong Indirect FM',
        problem: 'Part (A): A sinusoidal message of amplitude 5 V and frequency 10 kHz frequency-modulates a 100 MHz carrier with frequency sensitivity k_f = 10 kHz/V. Find Δf, β, and Carson’s bandwidth BW. What happens to Δf, β, and BW if f_m is doubled to 20 kHz? Part (B): In an Armstrong indirect FM generator, f_c1 = 200 kHz, Δf_1 = 25 Hz, multiplier n_1 = 64, down-converter LO = 11.5 MHz (difference output), and multiplier n_2 = 48. Find final carrier f_c and deviation Δf.',
        steps: `Part (A) — Given Data:
A_m = 5 V, f_m = 10 kHz, k_f = 10 kHz/V, f_c = 100 MHz

Step 1 (Original Δf, β & Carson BW):
Δf = k_f × A_m = 10 kHz/V × 5 V = ==50 kHz==
β = [[Δf|f_m]] = [[50 kHz|10 kHz]] = ==5== (Wideband FM)
BW = 2(Δf + f_m) = 2(50 + 10) = ==120 kHz==

Step 2 (When f_m is doubled to 20 kHz — A_m fixed):
Δf\' = k_f A_m = ==50 kHz== (অপরিবর্তিত! FM-এ Δf শুধু A_m-এর উপর নির্ভর করে)
β\' = [[50|20]] = ==2.5== (অর্ধেক হয়ে যায়!)
BW\' = 2(50 + 20) = ==140 kHz== (20 kHz বৃদ্ধি পায়)

Part (B) — Armstrong Indirect FM Chain:
Step 3 (After Multiplier ×64):
f_c2 = 200 kHz × 64 = 12,800 kHz = 12.8 MHz
Δf_2 = 25 Hz × 64 = 1600 Hz = 1.6 kHz

Step 4 (After Mixer with LO = 11.5 MHz, lower sideband):
f_c3 = 12.8 MHz − 11.5 MHz = 1.3 MHz
Δf_3 = ==1.6 kHz== (Mixer কখনো Δf পরিবর্তন করে না!)

Step 5 (After Final Multiplier ×48):
f_c = 1.3 MHz × 48 = ==62.4 MHz== (যদি 10.7 MHz থেকে মিক্স হতো তবে ~100 MHz)
Δf = 1.6 kHz × 48 = ==76.8 kHz== (প্রায় বাণিজ্যিক FM মান 75 kHz!)

Answer: (A) Δf = ==50 kHz==, β = ==5==, BW = ==120 kHz==; f_m দ্বিগুণে Δf = ==50 kHz==, β = ==2.5==, BW = ==140 kHz==; (B) f_c = ==62.4 MHz==, Δf = ==76.8 kHz==`,
        shortcut: 'Armstrong শর্টকাট: কেবল Multiplier-এ (f_c, Δf) দুটোই গুণ হয়; Mixer-এ শুধু f_c যোগ/বিয়োগ হয়, Δf সর্বদা অপরিবর্তিত থাকে! আর পুরো চেইনে f_m অপরিবর্তিত!'
      }
    ],
    setterTraps: [
      'Friis Noise Formula dB ফাঁদ: পরীক্ষায় NF ও G সরাসরি dB-তে দেওয়া থাকে। কখনোই dB সংখ্যাগুলো সরাসরি সূত্রে বসাবে না — আগে F = 10^(NF/10) ও G = 10^(G_dB/10) করে linear অনুপাতে রূপান্তর করবে!',
      'AM Efficiency বনাম Modulation Index ফাঁদ: μ = 1 (100% modulation)-এ AM-এর মোট পাওয়ারের মাত্র 33.33% তথ্য-বহনকারী (sidebands), বাকি 66.67% ক্যারিয়ারে নষ্ট হয়। আর DSB-SC-তে 66.67% ও SSB-SC-তে 83.33% পাওয়ার সাশ্রয় হয় (μ = 1 ধরে)।',
      'Image Frequency ও IF Stage ফাঁদ: "IF অ্যামপ্লিফায়ারের সিলেক্টিভিটি বাড়ালে ইমেজ রিজেকশন বাড়ে" — এটি সম্পূর্ণ ভুল! ইমেজ ফ্রিকোয়েন্সি (f_si = f_s + 2 f_IF) মিক্সার পার হলে f_IF-এ রূপান্তরিত হয়ে যায়, তাই কেবল RF প্রি-সিলেক্টরই (টিউনড RF অ্যাম্প) একে আটকাতে পারে।',
      'FM-এ f_m দ্বিগুণ করার ফাঁদ: AM-এ BW = 2 f_m কিন্তু FM-এ Δf = k_f A_m / 2π (f_m-নিরপেক্ষ)। তাই f_m দ্বিগুণ করলে FM-এ Δf অপরিবর্তিত থাকে, β অর্ধেক হয় এবং Carson BW = 2(Δf + f_m) সামান্য বাড়ে; কিন্তু PM-এ β স্থির থাকে ও Δf দ্বিগুণ হয়!',
      'Armstrong Mixer ফাঁদ: Frequency Mixer (Local Oscillator দিয়ে শিফট) ক্যারিয়ার ফ্রিকোয়েন্সি f_c পরিবর্তন করে, কিন্তু Frequency Deviation Δf এবং Message Frequency f_m মোটেও পরিবর্তন করে না!',
      'Aviation VHF-এ কেন FM নয় AM ব্যবহার হয়?: Capture Effect-এর কারণে! FM-এ দুটি বিমান একসাথে কথা বললে কেবল শক্তিশালী সিগন্যাল শোনা যায় ও দুর্বল জরুরি কল (Mayday) সম্পূর্ণ চাপা পড়ে; AM-এ দুটি সিগন্যাল একসাথেই শোনা যায়।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Analog Communication সমস্যা ৩ ধাপে সমাধান করো: (১) মডুলেশন ধরন চেনো — AM হলে ক্যারিয়ার/সাইডব্যান্ড পাওয়ার ও Envelope (V_max, V_min), FM/PM হলে k_f বনাম k_p ও Carson Rule (2(Δf + f_m)), Receiver হলে আগে linear dB রূপান্তর বা f_LO = f_s + f_IF নির্ণয়; (২) প্রতিটি ব্লকের মধ্য দিয়ে ফ্রেমওয়ার্ক ট্রেস করো — Multiplier-এ (f_c, Δf, β) গুণ হয়, Mixer-এ শুধু f_c শিফট হয়, f_m কখনো বদলায় না; (৩) একক যাচাই করো — kHz বনাম MHz, linear বনাম dB, Voltage IRR (20 log₁₀) বনাম Power SNR (10 log₁₀)।',
    mcqs: [
      {
        q: 'For a 300 K resistor of 50 Ω over a 1 MHz bandwidth, thermal noise power N = kTB is approximately:',
        options: ['4.14 × 10⁻¹⁵ W', '4.14 × 10⁻¹⁸ W', '1.38 × 10⁻¹⁴ W', '2.07 × 10⁻¹⁵ W'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula: N = k T B\nk = 1.38 × 10⁻²³ J/K, T = 300 K, B = 10⁶ Hz\nN = 1.38 × 10⁻²³ × 300 × 10⁶ = ==4.14 × 10⁻¹⁵ W==\n(মনে রাখো: available noise power রোধ R-এর ওপর নির্ভর করে না!)'
      },
      {
        q: 'Which stage in a cascaded superheterodyne receiver dominates the overall Noise Figure (F_total)?',
        options: ['First stage (RF / LNA)', 'Mixer stage', 'IF Amplifier', 'Audio Power Amplifier'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Friis Formula:\nF_total = F_1 + [[F_2 − 1|G_1]] + [[F_3 − 1|G_1 G_2]] + ...\nপ্রথম স্টেজের নয়েজ ফ্যাক্টর F_1 সরাসরি যোগ হয় এবং পরের স্টেজগুলো G_1 দিয়ে ভাগ হয়ে কমে যায়। তাই ==First stage (RF / LNA)== সবচেয়ে গুরুত্বপূর্ণ।'
      },
      {
        q: 'An ideal noiseless amplifier has a linear Noise Factor (F) and Noise Figure (NF in dB) equal to:',
        options: ['F = 1, NF = 0 dB', 'F = 0, NF = 0 dB', 'F = 1, NF = 1 dB', 'F = 0, NF = −∞ dB'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula: F = [[SNR_in|SNR_out]]\nকোনো নয়েজ যোগ না হলে SNR_out = SNR_in\n∴ F = ==1== এবং NF = 10 log₁₀(1) = ==0 dB=='
      },
      {
        q: 'An AM wave has V_max = 120 V and V_min = 40 V. The modulation index μ is:',
        options: ['0.5', '0.33', '0.67', '0.75'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula: μ = [[V_max − V_min|V_max + V_min]]\nμ = [[120 − 40|120 + 40]] = [[80|160]] = ==0.5== (50%)'
      },
      {
        q: 'What is the maximum transmission efficiency of a standard AM (DSB-FC) wave without distortion?',
        options: ['33.33%', '50.0%', '66.67%', '100%'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Formula: η = [[μ²|2 + μ²]] × 100%\nডিস্টর্শনমুক্ত সর্বোচ্চ মডুলেশন μ = 1 হলে:\nη_max = [[1|2 + 1]] × 100% = ==33.33%=='
      },
      {
        q: 'A carrier of power 400 W is 100% amplitude modulated by a single sinusoid. The power in the Upper Sideband (USB) is:',
        options: ['100 W', '200 W', '50 W', '600 W'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'P_c = 400 W, μ = 1\nP_USB = [[μ² P_c|4]] = [[1 × 400|4]] = ==100 W==\n(এবং P_LSB = 100 W, P_SB = 200 W, P_t = 600 W)'
      },
      {
        q: 'When switching from 100% modulated standard AM to SSB-SC (same information power), the percentage power saved is:',
        options: ['83.33%', '66.67%', '50.0%', '75.0%'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'μ = 1 এ AM মোট পাওয়ার: P_t = [[3 P_c|2]]\nSSB-SC পাওয়ার (শুধু ১টি সাইডব্যান্ড): P_SSB = [[P_c|4]]\nসাশ্রয় = [[3/2 − 1/4|3/2]] × 100% = [[5/4|3/2]] × 100% = ==83.33%=='
      },
      {
        q: 'A carrier is modulated simultaneously by two tones with μ_1 = 0.6 and μ_2 = 0.8. The total effective modulation index is:',
        options: ['1.0', '1.4', '0.7', '0.48'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula: μ_t = √(μ_1² + μ_2²)\nμ_t = √(0.6² + 0.8²) = √(0.36 + 0.64) = √1 = ==1.0== (100%)'
      },
      {
        q: 'The Quadrature Null Effect occurs in synchronous (coherent) detection of DSB-SC when the local oscillator phase error φ is:',
        options: ['90°', '45°', '180°', '0°'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Coherent detector আউটপুট ∝ m(t) cos φ\nযখন φ = 90°, cos 90° = 0 ⇒ আউটপুট সম্পূর্ণ ==0== (Quadrature Null Effect)।'
      },
      {
        q: 'Vestigial Sideband (VSB) modulation is primarily used in analog TV video transmission because:',
        options: ['Video has significant DC/low-frequency components making sharp SSB filtering impractical', 'It needs zero bandwidth', 'It works with Class-C amplifiers only', 'It eliminates noise completely'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'ভিডিও সিগন্যালে DC ও অতি নিম্ন ফ্রিকোয়েন্সি থাকে। তাই শার্প SSB ফিল্টার তৈরি অসম্ভব; VSB ব্যবহারে ব্যান্ডউইথ BW = f_m + f_v থাকে ও ==DC/low-frequency== অক্ষত থাকে।'
      },
      {
        q: 'In an AM envelope detector, if the RC time constant is chosen too large compared to the message envelope rate, the distortion produced is called:',
        options: ['Diagonal clipping', 'Slope overload', 'Quadrature null', 'Aliasing'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'শর্ত: [[1|f_c]] ≪ RC ≤ [[√(1 − μ²)|2π f_m μ]]\nRC অতিরিক্ত বড় হলে ক্যাপাসিটর দ্রুত ডিসচার্জ হতে না পেরে ==Diagonal clipping== সৃষ্টি করে।'
      },
      {
        q: 'The standard Intermediate Frequency (f_IF) for commercial AM and FM broadcast receivers are respectively:',
        options: ['455 kHz and 10.7 MHz', '10.7 MHz and 455 kHz', '455 kHz and 4.5 MHz', '100 kHz and 10.7 MHz'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'আন্তর্জাতিক স্ট্যান্ডার্ড:\nAM ব্রডকাস্ট (MW): f_IF = ==455 kHz==\nFM ব্রডকাস্ট (88–108 MHz): f_IF = ==10.7 MHz=='
      },
      {
        q: 'An AM superheterodyne receiver (f_IF = 455 kHz, high-side injection) is tuned to 1000 kHz. Its image frequency is:',
        options: ['1910 kHz', '1455 kHz', '545 kHz', '910 kHz'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula (High-side): f_si = f_s + 2 f_IF\nf_si = 1000 + 2(455) = 1000 + 910 = ==1910 kHz=='
      },
      {
        q: 'In a superheterodyne receiver, image frequency rejection is achieved primarily by the:',
        options: ['RF amplifier / pre-selector tuned circuit', 'IF amplifier stages', 'Envelope detector', 'Audio amplifier'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'একবার মিক্সারে প্রবেশ করলে f_si ও f_s উভয়ই f_IF-এ রূপান্তরিত হয়, তাই IF স্টেজ আলাদা করতে পারে না। কেবল ==RF pre-selector== ইমেজ ফ্রিকোয়েন্সি বাতিল করে।'
      },
      {
        q: 'In a Frequency Modulated (FM) wave, if the modulating frequency f_m is doubled while keeping A_m constant, the frequency deviation Δf and modulation index β will:',
        options: ['Δf remains unchanged, β is halved', 'Both Δf and β double', 'Δf doubles, β remains unchanged', 'Both remain unchanged'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'FM-এ Δf = [[k_f A_m|2π]] (f_m-এর উপর নির্ভর করে না) ⇒ ==Δf অপরিবর্তিত==\nβ = [[Δf|f_m]] ⇒ f_m দ্বিগুণ হলে ==β অর্ধেক== হয়ে যায়।'
      },
      {
        q: 'For commercial FM broadcast with Δf_max = 75 kHz and f_m,max = 15 kHz, Carson’s Rule bandwidth is:',
        options: ['180 kHz', '150 kHz', '90 kHz', '300 kHz'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Carson’s Rule:\nBW = 2(Δf + f_m) = 2(75 + 15) = 2 × 90 = ==180 kHz==\n(গার্ড ব্যান্ডসহ চ্যানেল স্পেসিং 200 kHz।)'
      },
      {
        q: 'In an FM wave, carrier null (J_0(β) = 0, zero carrier power) first occurs at modulation index β equal to:',
        options: ['2.405', '1.0', '5.0', '3.1416'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Bessel Function J_0(β)-এর প্রথম শূন্যমান (Carrier Null) হয় β = ==2.405==-এ (দ্বিতীয়টি 5.52 ও তৃতীয়টি 8.65)।'
      },
      {
        q: 'Pre-emphasis in an FM transmitter is essentially a:',
        options: ['High-pass filter that boosts high-frequency audio components', 'Low-pass filter that attenuates high frequencies', 'Band-stop filter at 10.7 MHz', 'Voltage limiter circuit'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'FM ডিমডুলেটরের আউটপুট নয়েজ f²-এর সাথে বাড়ে (Triangular Noise)। তাই ট্রান্সমিটারে ==High-pass filter (Pre-emphasis)== দিয়ে উচ্চ অডিও ফ্রিকোয়েন্সি বুস্ট করা হয়।'
      },
      {
        q: 'When an FM signal with carrier f_c, deviation Δf, and message frequency f_m passes through a ×5 frequency multiplier, the output parameters are:',
        options: ['5 f_c, 5 Δf, and f_m', '5 f_c, Δf, and f_m', '5 f_c, 5 Δf, and 5 f_m', 'f_c, 5 Δf, and f_m'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Frequency Multiplier (×n)-এ ক্যারিয়ার ও ডেভিয়েশন উভয়ই n গুণ হয়, কিন্তু মেসেজ ফ্রিকোয়েন্সি f_m অপরিবর্তিত থাকে:\n∴ ==5 f_c, 5 Δf, এবং f_m==।'
      },
      {
        q: 'Why is AM preferred over FM for VHF aviation voice communication (118–137 MHz)?',
        options: ['To avoid the FM Capture Effect so weak distress calls are still heard', 'Because AM uses zero bandwidth', 'Because AM is completely immune to lightning noise', 'Because FM cannot operate above 100 MHz'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'FM-এ ==Capture Effect== থাকে — দুটি বিমান একসাথে ট্রান্সমিট করলে দুর্বল জরুরি কল সম্পূর্ণ চাপা পড়ে। AM-এ দুটি সিগন্যাল একসাথেই শোনা যায় এবং ব্যান্ডউইথও কম লাগে।'
      }
    ],
    written: [
      {
        q: 'Derive the expression for a standard single-tone AM wave, total transmitted power P_t = P_c(1 + μ²/2), and transmission efficiency η = μ²/(2 + μ²). Show that maximum efficiency is 33.33%. Also compare the power and bandwidth saved by DSB-SC and SSB-SC relative to 100% AM.',
        marks: '10 Marks • BCS Technical EEE 200 Written / PGCB AE',
        framework: '1. Write c(t) and m(t), derive s(t) with USB & LSB | 2. Find P_c, P_USB, P_LSB, P_t | 3. Derive η and evaluate μ=1 | 4. Compare DSB-SC (66.67% power) and SSB-SC (83.33% power, 50% BW).',
        diagram: 'fig-cc-am-fm',
        modelAnswer: `Step 1 (AM Wave Equation):
ধরি ক্যারিয়ার c(t) = A_c cos(ω_c t) এবং মেসেজ m(t) = A_m cos(ω_m t)।
AM ওয়েভ: s(t) = [A_c + A_m cos(ω_m t)] cos(ω_c t) = A_c [1 + μ cos(ω_m t)] cos(ω_c t), যেখানে μ = [[A_m|A_c]]।
ত্রিকোণমিতিক সূত্র cos A cos B = [[1|2]][cos(A+B) + cos(A−B)] বসালে:
s(t) = A_c cos(ω_c t) + [[μ A_c|2]] cos(ω_c + ω_m)t + [[μ A_c|2]] cos(ω_c − ω_m)t
এখানে ৩টি কম্পোনেন্ট: Carrier (f_c), USB (f_c + f_m) ও LSB (f_c − f_m)। ব্যান্ডউইথ BW_AM = 2 f_m।

Step 2 (Power Relations):
লোড রোধ R হলে প্রতিটি সাইনুসয়েডের গড় পাওয়ার = [[Amplitude²|2 R]]:
P_c = [[A_c²|2 R]]
P_USB = P_LSB = [[(μ A_c / 2)²|2 R]] = [[μ² A_c²|8 R]] = [[μ² P_c|4]]
Total sideband power, P_SB = P_USB + P_LSB = [[μ² P_c|2]]
Total AM power, P_t = P_c + P_SB = ==P_c (1 + [[μ²|2]])==

Step 3 (Transmission Efficiency):
η = [[P_SB|P_t]] = [[μ² P_c / 2|P_c (1 + μ² / 2)]] = ==[[μ²|2 + μ²]]==
ডিস্টর্শনমুক্ত সর্বোচ্চ মডুলেশন μ = 1 হলে:
η_max = [[1²|2 + 1²]] × 100% = ==33.33%== (বাকি 66.67% ক্যারিয়ারে অপচয় হয়!)

Step 4 (DSB-SC ও SSB-SC তুলনা at μ = 1):
• DSB-SC: ক্যারিয়ার বাদ, ব্যান্ডউইথ = 2 f_m (0% BW সাশ্রয়), পাওয়ার = [[P_c|2]] ⇒ পাওয়ার সাশ্রয় = [[3/2 − 1/2|3/2]] = ==66.67%==।
• SSB-SC: ক্যারিয়ার + ১টি সাইডব্যান্ড বাদ, ব্যান্ডউইথ = f_m (==50% BW সাশ্রয়==), পাওয়ার = [[P_c|4]] ⇒ পাওয়ার সাশ্রয় = [[3/2 − 1/4|3/2]] = ==83.33%==।`
      },
      {
        q: 'Draw the block diagram of an AM Superheterodyne Receiver and explain the function of each block. Define image frequency (f_si) and Image Rejection Ratio (IRR). Numerical: A receiver (f_IF = 455 kHz, high-side LO) tunes to 900 kHz with RF circuit Q = 60. Find f_LO, f_si, and IRR in dB.',
        marks: '10 Marks • BTCL AE / CAAB AE',
        framework: '1. Text block diagram (RF Amp → Mixer+LO → IF Amp → Detector → AF Amp + AGC) | 2. Explain IF=455 kHz rationale | 3. Define f_si & IRR formula | 4. Solve numerical cleanly.',
        modelAnswer: `Step 1 (Superheterodyne Receiver Block Diagram):
Antenna → [RF Amplifier (Pre-selector)] → [Mixer] → [IF Amplifier (455 kHz)] → [Envelope Detector] → [AF Amplifier] → Speaker
                                            ↑
                                    [Local Oscillator (f_LO)]
                                    (Detector থেকে AGC ফিডব্যাক → RF/IF Amp)

• RF Amplifier: দুর্বল সিগন্যাল বুস্ট করে, Noise Figure কমায় এবং Image Frequency বাতিল করে।
• Mixer + LO: f_LO = f_s + f_IF উৎপাদন করে আগত সিগন্যালকে স্থির f_IF = 455 kHz-এ নামায়।
• IF Amplifier: স্থির ফ্রিকোয়েন্সিতে মূল গেইন ও তীক্ষ্ণ সিলেক্টিভিটি প্রদান করে।
• Detector & AF Amp: অডিও এনভেলপ উদ্ধার করে স্পিকার চালানোর উপযোগী করে।

Step 2 (Image Frequency & IRR):
High-side injection-এ f_si = f_s + 2 f_IF = f_LO + f_IF। কারণ |f_si − f_LO| = f_IF। IF স্টেজ এটি বাতিল করতে পারে না; কেবল RF প্রি-সিলেক্টর পারে।
IRR = √(1 + Q² ρ²), যেখানে ρ = [[f_si|f_s]] − [[f_s|f_si]]।

Step 3 (Numerical Solution):
Given: f_s = 900 kHz, f_IF = 455 kHz, Q = 60
f_LO = 900 + 455 = ==1355 kHz==
f_si = 900 + 2(455) = ==1810 kHz==
ρ = [[1810|900]] − [[900|1810]] = 2.0111 − 0.4972 = 1.5139
IRR = √(1 + 60² × 1.5139²) = √(1 + 3600 × 2.2919) = √8251.7 = ==90.84==
IRR_dB = 20 log₁₀(90.84) = ==39.17 dB==`
      },
      {
        q: 'Distinguish clearly between Narrowband FM (NBFM) and Wideband FM (WBFM). State Carson’s Rule. Explain why Pre-emphasis and De-emphasis networks are needed in commercial FM broadcasting and derive the condition for distortion-free recovery (RC time constants).',
        marks: '10 Marks • BUET AE / BCS Technical EEE',
        framework: '1. Instantaneous frequency & β=Δf/f_m | 2. Compare NBFM (β<<1) vs WBFM (β≥1) | 3. State Carson rule with broadcast example | 4. Explain triangular noise PSD, Pre/De-emphasis HPF/LPF & H_p(f) H_d(f) = 1.',
        modelAnswer: `Step 1 (NBFM বনাম WBFM তুলনা):
FM সিগন্যাল: s_FM(t) = A_c cos[ω_c t + β sin(ω_m t)], যেখানে β = [[Δf|f_m]]।
• NBFM (β ≪ 1, সাধারণত < 0.5): cos(β sin ω_m t) ≈ 1 এবং sin(β sin ω_m t) ≈ β sin(ω_m t) বসিয়ে:
  s_NBFM(t) ≈ A_c cos(ω_c t) + [[β A_c|2]] cos(ω_c + ω_m)t − [[β A_c|2]] cos(ω_c − ω_m)t।
  ব্যান্ডউইথ ≈ 2 f_m; নয়েজ ইমিউনিটি কম।
• WBFM (β ≥ 1): Bessel ফাংশনের অসীম সাইডব্যান্ড থাকে — s_WBFM(t) = A_c Σ J_n(β) cos[(ω_c + n ω_m)t]। নয়েজ ইমিউনিটি অত্যন্ত বেশি (SNR gain ∝ β³), কিন্তু ব্যান্ডউইথ বড়।

Step 2 (Carson’s Rule):
98% বা তার বেশি সিগন্যাল পাওয়ার ধারণকারী প্রয়োজনীয় FM ব্যান্ডউইথ:
BW_FM = 2(Δf + f_m) = ==2 f_m (β + 1)==
বাণিজ্যিক FM (Δf = 75 kHz, f_m = 15 kHz): BW = 2(75 + 15) = ==180 kHz== (চ্যানেল 200 kHz)।

Step 3 (Pre-emphasis ও De-emphasis):
FM ডিমডুলেটর (Frequency Discriminator) ফ্রিকোয়েন্সির সাপেক্ষে ডিফারেন্সিয়েশন (d/dt) করে, ফলে আউটপুট নয়েজের Power Spectral Density:
S_no(f) ∝ ==f²== (Triangular Noise Spectrum — উচ্চ অডিও ফ্রিকোয়েন্সিতে নয়েজ অনেক বেশি, কিন্তু ভয়েস/মিউজিকের শক্তি কম!)।
• ট্রান্সমিটারে **Pre-emphasis** (HPF, τ = RC = 75 μs US / 50 μs EU): H_pe(f) = 1 + j [[f|f_1]] (f_1 = [[1|2π RC]] ≈ 2.1 kHz / 3.18 kHz) — উচ্চ ফ্রিকোয়েন্সি বুস্ট করে।
• রিসিভারে **De-emphasis** (LPF, একই τ): H_de(f) = [[1|1 + j(f / f_1)]] — উচ্চ ফ্রিকোয়েন্সি কমিয়ে মূল সিগন্যাল ফিরিয়ে আনে এবং একই সাথে নয়েজকে প্রবলভাবে দমন করে!
ডিস্টর্শনমুক্ত শর্ত: H_pe(f) × H_de(f) = ==1== (পুরো অডিও ব্যান্ডউইথে ফ্ল্যাট রেসপন্স)।`
      },
      {
        q: 'Derive Friis formula for the overall Noise Factor (F_total) of a three-stage cascaded receiver. A satellite receiver uses an LNA (G_1 = 20 dB, T_e1 = 50 K) followed by a waveguide loss of 2 dB (at 290 K) and a mixer/IF unit (NF_3 = 10 dB). Calculate overall equivalent noise temperature T_e,total and NF_total.',
        marks: '10 Marks • BUET AE / BTCL Satellite Link',
        framework: '1. Define F = (S_i/N_i)/(S_o/N_o) and excess noise (F−1)kTB | 2. Add noise powers referred to input to derive Friis formula | 3. Model passive attenuator L as G_2 = 1/L, F_2 = L | 4. Compute T_e,total and NF_total.',
        modelAnswer: `Step 1 (Derivation of Friis Formula):
প্রতিটি স্টেজের ইনপুটে তার নিজস্ব অতিরিক্ত নয়েজ N_added = (F_i − 1) k T_0 B।
৩-স্টেজ ক্যাসকেডের (G_1, G_2, G_3) আউটপুটে মোট নয়েজ:
N_out = G_1 G_2 G_3 N_in + (F_1 − 1) k T_0 B G_1 G_2 G_3 + (F_2 − 1) k T_0 B G_2 G_3 + (F_3 − 1) k T_0 B G_3
যেহেতু N_in = k T_0 B এবং S_out = G_1 G_2 G_3 S_in:
F_total = [[SNR_in|SNR_out]] = [[N_out|G_1 G_2 G_3 N_in]] = ==F_1 + [[F_2 − 1|G_1]] + [[F_3 − 1|G_1 G_2]]==

একইভাবে T_e = T_0 (F − 1) বসিয়ে:
T_e,total = ==T_1 + [[T_2|G_1]] + [[T_3|G_1 G_2]]==

Step 2 (Passive Attenuator মডেল ও মান রূপান্তর):
Stage 1 (LNA): G_1 = 10^(20/10) = 100, T_1 = 50 K
Stage 2 (Waveguide Loss L = 2 dB at 290 K):
L = 10^(2/10) = 1.5849 ⇒ G_2 = [[1|L]] = 0.6310
T_2 = (L − 1) T_0 = (1.5849 − 1) × 290 = 169.62 K
Stage 3 (Mixer/IF): F_3 = 10^(10/10) = 10 ⇒ T_3 = (10 − 1) × 290 = 2610 K

Step 3 (Total T_e ও NF_total গণনা):
T_e,total = 50 + [[169.62|100]] + [[2610|100 × 0.6310]]
= 50 + 1.696 + [[2610|63.10]] = 50 + 1.696 + 41.363 = ==93.06 K==
F_total = 1 + [[93.06|290]] = 1.3209
NF_total = 10 log₁₀(1.3209) = ==1.21 dB==`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 2: Sampling Theorem, Pulse Modulation (PCM/DM) & Information Theory (Entropy & Shannon Capacity)
  // =========================================================================
  {
    id: 'eee-cc-ch2-sampling-pcm-info',
    title: 'Chapter 2: Sampling Theorem, Pulse Modulation (PCM/DM) & Information Theory (Entropy & Shannon Capacity)',
    textbook: 'Simon Haykin (Ch. 4–5, 9) • B.P. Lathi (Ch. 6, 15) • George Kennedy • BCS Technical EEE 200 Written & BTCL / BUET AE',
    basicsBn: 'অ্যানালগ জগৎ (ভয়েস, ভিডিও, সেন্সর) থেকে ডিজিটাল জগতে (কম্পিউটার, ইন্টারনেট, 4G/5G) রূপান্তরের মূল সেতু হলো Sampling Theorem ও Pulse Code Modulation (PCM)। Nyquist শর্ত অনুযায়ী f_s ≥ 2 f_m হারে স্যাম্পলিং না করলে Aliasing ঘটে ও তথ্য স্থায়ীভাবে নষ্ট হয়। এরপর Quantization ও Binary Encoding করে PCM তৈরি করা হয়, যার বিখ্যাত সূত্র SQNR = 6.02 n + 1.76 dB (প্রতিটি অতিরিক্ত বিটে SNR প্রায় 6 dB বাড়ে!)। অন্যদিকে Claude Shannon-এর Information Theory (Entropy H, Huffman Coding, Shannon-Hartley Capacity C = B log₂(1 + S/N) ও Shannon Limit −1.59 dB) প্রতিটি আধুনিক কমিউনিকেশন লিংকের সর্বোচ্চ ডেটা রেট ও ত্রুটি সংশোধন ক্ষমতা নির্ধারণ করে দেয়।',
    sections: [
      {
        heading: 'Nyquist Sampling Theorem (Lowpass & Bandpass), Sampling Types & Aliasing',
        body: 'একটি ব্যান্ড-লিমিটেড কনটিনিউয়াস সিগন্যাল m(t)-কে তার বিচ্ছিন্ন স্যাম্পল থেকে হুবহু পুনরুদ্ধার করার মৌলিক নিয়মই হলো Nyquist-Shannon Sampling Theorem।',
        bullets: [
          'Lowpass Sampling Theorem: সর্বোচ্চ ফ্রিকোয়েন্সি f_m Hz (বা W Hz) বিশিষ্ট ব্যান্ড-লিমিটেড সিগন্যালকে সম্পূর্ণরূপে পুনরুদ্ধারের জন্য স্যাম্পলিং ফ্রিকোয়েন্সি **f_s ≥ 2 f_m** (Nyquist Rate = 2 f_m Hz, Nyquist Interval T_s = [[1|2 f_m]] s) হতে হবে। বাস্তবে শার্প ফিল্টার তৈরি কঠিন বলে **Oversampling** করা হয় (যেমন: টেলিফোন ভয়েস 300–3400 Hz-এর জন্য 8 kHz, অডিও CD 20 kHz-এর জন্য 44.1 kHz)।',
          'Aliasing ও Anti-Aliasing Filter: যদি f_s < 2 f_m হয়, তবে পার্শ্ববর্তী স্পেকট্রাল কপিগুলো (f_s ± f_m) পরস্পরের সাথে ওভারল্যাপ করে — একে **Aliasing** বা **Foldover Distortion** বলে। এটি প্রতিরোধে স্যাম্পলারের **আগেই** একটি Lowpass **Anti-Aliasing Filter** বসানো হয়।',
          'Bandpass Sampling Theorem: f_L থেকে f_H ব্যান্ডউইথ B = f_H − f_L বিশিষ্ট সিগন্যালের জন্য Nyquist Rate 2 f_H নয়, বরং অনেক কম হতে পারে! সূত্র: **f_s ≥ [[2 f_H|k]]**, যেখানে k = ⌊[[f_H|B]]⌋ (সর্বনিম্ন রেঞ্জ সর্বদা 2B ≤ f_s ≤ 4B)।',
          'Ideal (Instantaneous) Sampling: Impulse train দিয়ে গুণ করা হয়; পুনরুদ্ধারে আদর্শ LPF লাগে। বাস্তবে শূন্য-প্রস্থ ইমপালস তৈরি অসম্ভব।',
          'Natural Sampling: সসীম প্রস্থের পালস ট্রেন দিয়ে গুণ করা হয় (পালসের শীর্ষ মূল সিগন্যালের ঢাল অনুসরণ করে); স্পেকট্রামে কোনো অতিরিক্ত Aperture distortion হয় না।',
          'Flat-Top Sampling (Sample & Hold): প্রতিটি পালসের শীর্ষ সমতল থাকে (ADC-এর জন্য আবশ্যক)। কিন্তু এর ফ্রিকোয়েন্সি রেসপন্স sinc(f τ) দ্বারা গুণ হয় বলে উচ্চ ফ্রিকোয়েন্সি কিছুটা কমে যায় — একে **Aperture Effect** বলে; রিসিভারে [[1|sinc(f τ)]] **Equalizer** দিয়ে তা সংশোধন করা হয়।'
        ]
      },
      {
        heading: 'Analog Pulse Modulation: PAM, PWM (PDM) & PPM — Principles & Comparison',
        body: 'স্যাম্পলিংয়ের পর ডিজিটাল কোডিংয়ের আগে মেসেজ সিগন্যালের মান অনুযায়ী পালস ট্রেনের Amplitude, Width অথবা Position পরিবর্তন করলে অ্যানালগ পালস মডুলেশন পাওয়া যায়।',
        bullets: [
          'PAM (Pulse Amplitude Modulation): পালসের অ্যামপ্লিটিউড মেসেজ স্যাম্পলের সমানুপাতিক। এটি সরাসরি PCM-এর প্রথম ধাপ; TDM-এ ব্যবহৃত হয়। তবে অ্যামপ্লিটিউড-নির্ভর বলে **নয়েজ ইমিউনিটি সবচেয়ে কম**।',
          'PWM / PDM (Pulse Width / Duration Modulation): পালসের প্রস্থ মেসেজ অনুযায়ী পরিবর্তিত হয়, কিন্তু অ্যামপ্লিটিউড ধ্রুব থাকে। ফলে অ্যামপ্লিটিউড নয়েজের বিরুদ্ধে ভালো সুরক্ষা দেয় এবং মোটর কন্ট্রোল ও SMPS-এ ব্যাপক ব্যবহৃত হয়। তবে পালস প্রস্থ পরিবর্তনের কারণে **ট্রান্সমিটার পাওয়ার ধ্রুব থাকে না**।',
          'PPM (Pulse Position Modulation): স্থির অ্যামপ্লিটিউড ও স্থির প্রস্থের পালসের অবস্থান (টাইমিং) মেসেজ অনুযায়ী পরিবর্তিত হয়। PWM পালসের ট্রেইলিং এজ ডিফারেন্সিয়েট করে PPM বানানো যায়। এটি অ্যানালগ পালস মডুলেশনের মধ্যে **সর্বোচ্চ নয়েজ ইমিউনিটি ও সর্বনিম্ন ধ্রুব পাওয়ার** দেয়।',
          'ব্যান্ডউইথ তুলনা: PAM-এ পালসের প্রস্থ τ হলে BW ≥ [[1|2 τ]]; কিন্তু PWM ও PPM-এর ধারালো এজ ধরে রাখতে PAM-এর চেয়ে **অনেক বেশি ব্যান্ডউইথ** প্রয়োজন হয় (BW ∝ [[1|t_r]])।',
          'Synchronization: PPM ডিমডুলেট করতে রিসিভারে **কঠোর টাইমিং সিঙ্ক্রোনাইজেশন** লাগে (কিন্তু PWM ও PAM-এ আলাদা সিঙ্ক পালস বাধ্যতামূলক নয়)।'
        ]
      },
      {
        heading: 'Pulse Code Modulation (PCM): Quantization, SQNR = 6.02n + 1.76 dB & Bit Rate',
        body: 'PCM হলো প্রকৃত ডিজিটাল মডুলেশন যেখানে প্রতিটি অ্যানালগ স্যাম্পলকে সসীম সংখ্যক লেভেলে রাউন্ড-অফ (Quantization) করে n-বিট বাইনারি কোডওয়ার্ডে প্রকাশ করা হয়।',
        diagram: 'fig-cc-pcm-sampling',
        bullets: [
          'PCM-এর মূল ৩টি ট্রান্সমিটার ধাপ: **Sampling** (f_s ≥ 2 f_m) → **Quantization** (L = 2^n লেভেলে বিভক্ত) → **Binary Encoding** (n বিট/স্যাম্পল)। রিসিভারে **Regenerative Repeater** দীর্ঘ দূরত্বে নয়েজ জমা হতে না দিয়ে সিগন্যাল নতুন করে তৈরি করে (ডিজিটালের সবচেয়ে বড় সুবিধা!)।',
          'Uniform Quantization Step Size (Δ): পিক-টু-পিক রেঞ্জ V_pp = V_max − V_min (বাইপোলার −m_p থেকে +m_p হলে V_pp = 2 m_p) এবং L = 2^n লেভেল হলে **Δ = [[V_pp|L]] = [[2 m_p|2^n]]**। সর্বোচ্চ কোয়ান্টাইজেশন ত্রুটি |e_q|_max = [[Δ|2]]।',
          'Quantization Noise Power (N_q): ত্রুটি e_q যদি [−Δ/2, +Δ/2] ব্যবধানে ইউনিফর্মলি বণ্টিত থাকে, তবে গড়-বর্গ ত্রুটি (Mean Square Noise Power): **N_q = [[Δ²|12]]** (অপরিবর্তনীয় — একটি মৌলিক BCS/BUET ফর্মুলা!)।',
          'Signal-to-Quantization-Noise Ratio (SQNR): পূর্ণ-স্কেল সাইনুসয়েড m(t) = m_p sin(ω_m t)-এর গড় পাওয়ার S = [[m_p²|2]] হলে **SQNR = [[3|2]] L² = [[3|2]] × 2^(2n)**। ডেসিবেলে: **SQNR_dB = 6.02 n + 1.76 dB**! অর্থাৎ **প্রতিটি অতিরিক্ত বিট (n + 1) SQNR-কে প্রায় 6 dB (4 গুণ) উন্নত করে!**',
          'PCM Bit Rate ও Minimum Bandwidth: **R_b = n f_s** (bps)। আদর্শ Nyquist/sinc পালসের জন্য ন্যূনতম ব্যান্ডউইথ **BW_min = [[R_b|2]] = [[n f_s|2]] Hz** (বাস্তবে Raised Cosine-এ [[R_b(1 + α)|2]])।',
          'আন্তর্জাতিক টেলিফোন ভয়েস স্ট্যান্ডার্ড (G.711): ভয়েস ব্যান্ড 300–3400 Hz ⇒ f_s = **8 kHz**, L = 256 ⇒ n = **8 bits/sample** ⇒ **R_b = 8 × 8000 = 64 kbps (DS0 চ্যানেল)**!'
        ]
      },
      {
        heading: 'Companding (μ-Law & A-Law), DPCM & Delta Modulation (Slope Overload vs Granular Noise)',
        body: 'মানুষের কণ্ঠস্বর বেশিরভাগ সময় মৃদু (low amplitude) থাকে; ইউনিফর্ম কোয়ান্টাইজেশনে মৃদু শব্দের SQNR খুব খারাপ হয়। তাই নন-ইউনিফর্ম কোয়ান্টাইজেশন (Companding) ও ডিফারেন্সিয়াল কোডিং (DPCM/DM) ব্যবহৃত হয়।',
        bullets: [
          'Companding (Compressor + Expander): ট্রান্সমিটারে মৃদু সিগন্যালকে বড় করে ও বড় সিগন্যালকে চেপে দেয় (Logarithmic Compressor), ফলে দুর্বল শব্দের জন্য ক্ষুদ্র Δ ও সবল শব্দের জন্য বড় Δ তৈরি হয় — বিস্তৃত ডায়নামিক রেঞ্জে SQNR প্রায় ধ্রুব থাকে! রিসিভারে বিপরীত **Expander** লাগানো হয়।',
          'μ-Law বনাম A-Law স্ট্যান্ডার্ড: উত্তর আমেরিকা ও জাপান (T1) ব্যবহার করে **μ-Law (μ = 255)** — সূত্র y = [[ln(1 + μ∣x∣)|ln(1 + μ)]] sgn(x)। ইউরোপ ও বাংলাদেশসহ (E1) আন্তর্জাতিক ITU-T ব্যবহার করে **A-Law (A = 87.6)** (শূন্যের কাছে রৈখিক অঞ্চল থাকায় খুব কম ইনপুটে সামান্য ভালো)।',
          'DPCM (Differential PCM): সংলগ্ন স্যাম্পলগুলো পরস্পরের সাথে অত্যন্ত সম্পর্কযুক্ত (correlated)। তাই পুরো স্যাম্পল না পাঠিয়ে কেবল পার্থক্য e[n] = x[n] − x̂[n] কোয়ান্টাইজ করে পাঠানো হয় — এতে একই মানের জন্য PCM-এর চেয়ে 2–3 বিট/স্যাম্পল সাশ্রয় হয়।',
          'Delta Modulation (DM): এটি মাত্র **1-bit/sample** DPCM (অত্যন্ত সরল সার্কিট — কোনো জটিল এনকোডার লাগে না), কিন্তু অনেক বেশি ওভারস্যাম্পলিং (f_s ≫ 2 f_m) লাগে। আউটপুট কেবল +Δ বা −Δ ধাপে সিঁড়ির মতো (staircase) পরিবর্তিত হয়।',
          'Slope Overload Distortion: ইনপুট সিগন্যালের ঢাল যদি স্টেপ-রেটের চেয়ে বেশি হয় তবে DM সিগন্যালকে ধরতে পারে না! এড়ানোর শর্ত: **[[Δ|T_s]] = Δ f_s ≥ max |[[dm(t)|dt]]|**। সাইনুসয়েড m(t) = A_m sin(ω_m t)-এর জন্য **Δ f_s ≥ 2π f_m A_m** (বা সর্বোচ্চ নিরাপদ অ্যামপ্লিটিউড **A_m,max = [[Δ f_s|2π f_m]]**)।',
          'Granular (Hunting) Noise: সিগন্যাল সমতল বা খুব ধীর হলে DM আউটপুট +Δ ও −Δ-এর মাঝে দুলতে থাকে; Δ বড় হলে এই নয়েজ বাড়ে (N_q ≈ [[Δ²|3]] ওভারস্যাম্পল্ড ব্যান্ডে)। **Adaptive DM (ADM)** ঢাল অনুযায়ী Δ স্বয়ংক্রিয়ভাবে ছোট-বড় করে উভয় ত্রুটি কমায়!'
        ]
      },
      {
        heading: 'Information Theory: Self-Information, Entropy, Mutual Information & Source Coding',
        body: 'Claude Shannon (1948) তথ্যকে গাণিতিকভাবে সংজ্ঞায়িত করেন: যে ঘটনা যত অপ্রত্যাশিত (সম্ভাবনা P যত কম), তা ঘটলে তত বেশি তথ্য পাওয়া যায়!',
        bullets: [
          'Self-Information: সম্ভাবনা P বিশিষ্ট কোনো ঘটনার তথ্য পরিমাণ **I = log₂([[1|P]]) = −log₂(P) bits**। (যদি base-e হয় তবে একক nat, base-10 হলে hartley/dit; 1 nat = 1.443 bits)। নিশ্চিত ঘটনা P = 1 হলে I = 0 bits।',
          'Entropy (H — গড় তথ্য/সিম্বল): M টি সম্ভাব্য প্রতীকের (P_1, P_2, ..., P_M; Σ P_i = 1) গড় তথ্য: **H(X) = −Σ P_i log₂(P_i) bits/symbol**। সব প্রতীক সম-সম্ভাব্য হলে (P_i = 1/M) এন্ট্রপি সর্বোচ্চ: **H_max = log₂(M)**। Information Rate **R = r_s × H(X) bits/sec**।',
          'Joint, Conditional ও Mutual Information: **I(X; Y) = H(X) − H(X|Y) = H(Y) − H(Y|X)**। এখানে H(X|Y) হলো Equivocation (চ্যানেলে হারিয়ে যাওয়া তথ্য)। নয়েজলেস চ্যানেলে H(X|Y) = 0 ⇒ I(X; Y) = H(X)।',
          'Source Coding Theorem (Shannon’s 1st Theorem): একটি Discrete Memoryless Source-কে গড় কোডওয়ার্ড দৈর্ঘ্য **L_avg ≥ H(X)** রেখে ত্রুটিমুক্তভাবে এনকোড করা যায়। কোডিং দক্ষতা **η = [[H(X)|L_avg]] × 100%** ও Redundancy = 1 − η।',
          'Prefix-Free (Instantaneous) Code: কোনো কোডওয়ার্ড অন্য কোনো কোডওয়ার্ডের শুরু (prefix) হতে পারবে না; এটি নিশ্চিত করতে **Kraft Inequality**: Σ 2^(−l_i) ≤ 1 মেনে চলতে হয়।',
          'Huffman Coding (অপটিমাম সোর্স কোডিং): বারবার সর্বনিম্ন সম্ভাবনার ২টি প্রতীক যোগ করে বাইনারি ট্রি বানিয়ে বেশি সম্ভাবনার প্রতীকে ছোট কোড ও কম সম্ভাবনার প্রতীকে বড় কোড দেওয়া হয় — এটি সর্বদা ন্যূনতম L_avg (সর্বোচ্চ দক্ষতা) প্রদান করে!'
        ]
      },
      {
        heading: 'Shannon-Hartley Channel Capacity, Shannon Limit (−1.59 dB) & Error Control Coding',
        body: 'যেকোনো বাস্তব ব্যান্ড-লিমিটেড AWGN চ্যানেলে শূন্যের কাছাকাছি ত্রুটি হারে (arbitrarily low BER) সর্বোচ্চ যে ডেটা রেট পাঠানো সম্ভব, তা Shannon-Hartley উপপাদ্য দ্বারা নির্ধারিত।',
        bullets: [
          'Shannon-Hartley Theorem: ব্যান্ডউইথ B (Hz) ও Signal-to-Noise Ratio [[S|N]] (রৈখিক অনুপাত!) বিশিষ্ট AWGN চ্যানেলের সর্বোচ্চ ক্যাপাসিটি: **C = B log₂(1 + [[S|N]]) bps**। (চ্যানেল ব্যবহারের শর্ত: R_b ≤ C হলে নির্ভরযোগ্য ট্রান্সমিশন সম্ভব — Shannon’s 2nd Theorem)।',
          'Bandwidth-SNR Trade-off: C ধ্রুব রেখে ব্যান্ডউইথ B বাড়ালে কম SNR-এও একই ডেটা রেট পাঠানো যায় (যেমন Spread Spectrum/CDMA)। তবে **অসীম ব্যান্ডউইথ** দিলেও ক্যাপাসিটি অসীম হয় না! **lim (B→∞) C = 1.44 [[S|N_0]] bps** (যেখানে N = N_0 B)।',
          'Shannon Limit (E_b/N_0 ≥ −1.59 dB): C = R_b এবং S = E_b R_b বসালে [[E_b|N_0]] ≥ ln(2) = **0.693 ≈ −1.59 dB**! এর নিচে কোনো কোডিং স্কিমই পৃথিবীতে ত্রুটিমুক্ত কমিউনিকেশন করতে পারবে না (Turbo ও LDPC কোড এই সীমার মাত্র ~0.1 dB দূরে পৌঁছায়)।',
          'Binary Symmetric Channel (BSC) ক্যাপাসিটি: ক্রসওভার ত্রুটি সম্ভাবনা p হলে **C = 1 + p log₂(p) + (1 − p) log₂(1 − p) bits/use** (p = 0.5 হলে C = 0 — সম্পূর্ণ অকেজো চ্যানেল!)।',
          'Hamming Distance (d_min) ও Error Detection/Correction: দুটি বৈধ কোডওয়ার্ডের মধ্যে যতটি বিট অবস্থানে পার্থক্য থাকে তাকে Hamming Distance বলে। পুরো কোডের ন্যূনতম দূরত্ব d_min হলে: (১) ত্রুটি শনাক্তকরণ (**Error Detection**) ক্ষমতা **e_d = d_min − 1** বিট, (২) ত্রুটি সংশোধন (**Error Correction**) ক্ষমতা **t = ⌊[[d_min − 1|2]]⌋** বিট!',
          'Hamming Code (Single Error Correcting): k ডেটা বিটের সাথে r প্যারিটি বিট যোগ করে n = k + r তৈরি করতে শর্ত **2^r ≥ n + 1 = k + r + 1**। বিখ্যাত **(7, 4) Hamming Code**-এ k = 4, r = 3, d_min = 3 ⇒ **2-bit error detection** ও **1-bit error correction**! (CRC বহুল ব্যবহৃত বার্স্ট-ত্রুটি শনাক্তকরণ পদ্ধতি।)'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Sampling Techniques & Analog Pulse Modulation (PAM, PWM, PPM) Comparison',
        headers: ['Feature', 'Ideal Sampling', 'Natural Sampling', 'Flat-Top Sampling', 'PAM', 'PWM (PDM)', 'PPM'],
        rows: [
          ['Pulses / Carrier Varied', 'Impulse train', 'Finite pulse train', 'Sample & Hold flat pulse', 'Pulse Amplitude', 'Pulse Width / Duration', 'Pulse Position / Timing'],
          ['Practical Feasibility', 'Theoretical only', 'Practical', 'Standard for ADC/PCM', 'Used inside TDM/PCM', 'SMPS / Motor control', 'Optical / Telemetry'],
          ['Aperture Distortion', 'None', 'None', 'Yes (sinc roll-off)', 'Depends on flat-top', 'Minimal', 'Minimal'],
          ['Noise Immunity', 'N/A', 'N/A', 'N/A', 'Poor (like AM)', 'Good', 'Best (constant amp)'],
          ['Transmitted Power', 'N/A', 'N/A', 'N/A', 'Varies with message', 'Varies with width', 'Constant (lowest avg)'],
          ['Bandwidth Required', '≥ 2 f_m (baseband)', '≥ 1 / (2 τ)', '≥ 1 / (2 τ)', 'Low (≈ 1 / 2τ)', 'High (steep edges)', 'High (steep edges)'],
          ['Sync Requirement', 'Strict', 'Moderate', 'Moderate', 'Simple', 'Not strictly mandatory', 'Strict clock sync!'],
          ['Conversion Relation', 'Base reference', 'Gating switch', 'S&H + Equalizer', 'Direct first step', 'Ramp + Comparator', 'Differentiate PWM edge'],
          ['Nyquist Min Rate', '2 f_m (LP) / 2f_H/k (BP)', '≥ 2 f_m', '≥ 2 f_m', '≥ 2 f_m', '≥ 2 f_m', '≥ 2 f_m']
        ]
      },
      {
        title: 'Table 2.2: Digital Pulse Modulation Comparison — PCM, Companded PCM, DPCM, DM & ADM',
        headers: ['Parameter', 'Uniform PCM', 'Companded PCM (μ/A-law)', 'DPCM', 'Delta Modulation (DM)', 'Adaptive DM (ADM)'],
        rows: [
          ['Bits per Sample (n)', '4 – 16 bits (typ. 8)', '8 bits (log scale)', '4 – 6 bits', '1 bit/sample ONLY', '1 bit/sample'],
          ['Sampling Rate (f_s)', '≥ 2 f_m (8 kHz voice)', '8 kHz (G.711)', '≥ 2 f_m', 'f_s ≫ 2 f_m (oversampled)', 'Oversampled'],
          ['Quantization Levels (L)', '2^n', '256 (equiv. 12–13 linear)', '2^n (for error e[n])', '2 (+Δ, −Δ)', 'Adaptive ±Δ(t)'],
          ['Noise / Error Type', 'N_q = Δ²/12 (uniform)', 'Constant SNR across range', 'Lower N_q (prediction)', 'Slope Overload + Granular', 'Minimizes both errors'],
          ['SQNR Formula (Sine)', '6.02 n + 1.76 dB', '≈ 38–40 dB over 40 dB DR', '≈ +6 to +12 dB over PCM', '∝ f_s³ / (f_m² B)', 'Higher than DM'],
          ['Bit Rate (R_b)', 'n f_s (64 kbps voice)', '64 kbps (DS0)', 'Lower than PCM', 'f_s (1 × f_s)', 'f_s (moderate)'],
          ['Standard Example', 'CD Audio (16-bit, 44.1k)', 'μ=255 (US/T1), A=87.6 (EU/E1)', 'ADPCM (32 kbps G.726)', 'Voice telemetry', 'Military / CVSD'],
          ['Circuit Complexity', 'High (ADC/DAC)', 'High (Log table)', 'High (Predictor)', 'Very Low (Comparator+Int)', 'Moderate (Step logic)'],
          ['Repeater Performance', 'Excellent (Regenerative)', 'Excellent (Regenerative)', 'Excellent', 'Good', 'Very Good']
        ]
      },
      {
        title: 'Table 2.3: Information Theory, Channel Capacity & Error Control Coding Reference',
        headers: ['Concept / Metric', 'Mathematical Formula', 'Unit', 'Key Value / Limit', 'Physical Meaning / Exam Note'],
        rows: [
          ['Self-Information', 'I(x) = −log₂ P(x)', 'bits', 'P=1 ⇒ 0; P=0.5 ⇒ 1 bit', 'Rare event carries more information'],
          ['Entropy (H)', 'H = −Σ P_i log₂ P_i', 'bits/symbol', '0 ≤ H ≤ log₂ M', 'Max when all M symbols equiprobable'],
          ['Information Rate (R)', 'R = r_s × H', 'bps', 'Must satisfy R ≤ C', 'r_s = symbol rate (symbols/sec)'],
          ['Unit Conversions', '1 nat = 1.443 bits', 'bits / nat', '1 hartley = 3.322 bits', 'log₂(e) = 1.4427; log₂(10) = 3.3219'],
          ['Coding Efficiency', 'η = H(X) / L_avg', '%', 'Max = 100% (Red = 1−η)', 'Huffman achieves minimum L_avg'],
          ['Shannon-Hartley Cap.', 'C = B log₂(1 + S/N)', 'bps', 'S/N must be LINEAR!', 'Never plug SNR in dB directly!'],
          ['Infinite BW Limit', 'C_∞ = 1.4427 (S / N_0)', 'bps', 'Finite even if B → ∞', 'N_0 = single-sided noise PSD (W/Hz)'],
          ['Shannon Limit (E_b/N_0)', 'E_b / N_0 ≥ ln(2) = 0.693', 'dB', '−1.59 dB absolute floor', 'Zero-error impossible below −1.59 dB'],
          ['Hamming Distance d_min', 'Detect: d_min−1 | Corr: ⌊(d_min−1)/2⌋', 'bits', '(7,4) code: d_min=3', 'Detects 2 errors, corrects 1 error']
        ]
      }
    ],
    formulas: [
      'Nyquist Sampling (Lowpass & Bandpass): f_s ≥ 2 f_m (Lowpass)  |  f_s ≥ [[2 f_H|k]],  k = ⌊[[f_H|B]]⌋ (Bandpass, 2B ≤ f_s ≤ 4B)',
      'PCM Step Size & Quantization Noise: L = 2^n  |  Δ = [[V_pp|L]] = [[2 m_p|2^n]]  |  N_q = [[Δ²|12]]  |  |e_q|_max = [[Δ|2]]',
      'PCM SQNR (Full-Scale Sinusoid): SQNR = [[3|2]] L² = [[3|2]] × 2^(2n)  |  SQNR_dB = 6.02 n + 1.76 dB  (+6 dB per extra bit!)',
      'PCM Bit Rate & Min Bandwidth: R_b = n f_s  |  BW_min = [[n f_s|2]] Hz  |  G.711 Telephone Voice: 8 × 8 kHz = 64 kbps',
      'Delta Modulation (DM) No-Slope-Overload Condition: Δ f_s ≥ 2π f_m A_m  |  A_m,max = [[Δ f_s|2π f_m]]  |  DM N_q ≈ [[Δ² f_m|3 f_s]]',
      'Companding Laws: μ-law (μ = 255): y = [[ln(1 + μ∣x∣)|ln(1 + μ)]] sgn(x)  |  A-law (A = 87.6, ITU-T / E1 Europe-BD)',
      'Self-Information & Entropy: I = log₂([[1|P]]) bits  |  H = −Σ P_i log₂(P_i) bits/sym  |  R = r_s H  |  η = [[H|L_avg]]',
      'Mutual Information & BSC Capacity: I(X;Y) = H(X) − H(X|Y)  |  C_BSC = 1 + p log₂(p) + (1 − p) log₂(1 − p)',
      'Shannon-Hartley Capacity & Limit: C = B log₂(1 + [[S|N]]) bps  |  C_∞ = 1.44 [[S|N_0]]  |  [[E_b|N_0]] ≥ ln(2) = −1.59 dB',
      'Error Control (Hamming Code & Distance): 2^r ≥ k + r + 1  |  Detect: d_min − 1  |  Correct: ⌊[[d_min − 1|2]]⌋'
    ],
    workedExamples: [
      {
        title: 'Example 2.1: Nyquist Sampling Rate for Composite, Product & Bandpass Signals',
        problem: 'Find the minimum Nyquist sampling rate f_s for: (a) x_1(t) = 3 cos(100π t) + 10 sin(400π t) − 5 cos(1200π t), (b) x_2(t) = cos(200π t) × sin(600π t), and (c) a bandpass signal spanning 15 MHz to 20 MHz.',
        steps: `Part (a) — Composite Signal:
ω_1 = 100π ⇒ f_1 = [[100π|2π]] = 50 Hz
ω_2 = 400π ⇒ f_2 = 200 Hz
ω_3 = 1200π ⇒ f_3 = 600 Hz
সর্বোচ্চ ফ্রিকোয়েন্সি, f_m = max(50, 200, 600) = 600 Hz
Nyquist Rate: f_s = 2 f_m = 2 × 600 = ==1200 Hz==

Part (b) — Product Signal:
x_2(t) = cos(200π t) sin(600π t) = [[1|2]] [sin(800π t) + sin(400π t)]
(শর্টকাট নিয়ম: দুটি সিগন্যাল গুণ করলে f_m = f_1 + f_2 = 100 + 300 = 400 Hz!)
Nyquist Rate: f_s = 2 × 400 = ==800 Hz==

Part (c) — Bandpass Signal (15 MHz to 20 MHz):
f_L = 15 MHz, f_H = 20 MHz, B = f_H − f_L = 5 MHz
k = ⌊[[f_H|B]]⌋ = ⌊[[20|5]]⌋ = 4 (পূর্ণসংখ্যা!)
Minimum Bandpass Sampling Rate:
f_s,min = [[2 f_H|k]] = [[2 × 20|4]] = ==10 MHz== (= 2B!)
(খেয়াল করো: সাধারণ Lowpass নিয়মে 2 × 20 = 40 MHz লাগতো, Bandpass নিয়মে মাত্র 10 MHz লাগে!)

Answer: (a) ==1200 Hz==, (b) ==800 Hz==, (c) ==10 MHz==`,
        shortcut: 'দ্রুত নিয়ম: যোগ করলে f_m = max(f_i), গুণ করলে f_m = Σ f_i, আর sinc²(W t)-এ f_m = 2W! Bandpass সিগন্যালে f_H/B পূর্ণসংখ্যা হলে f_s,min = 2B।'
      },
      {
        title: 'Example 2.2: Complete PCM System Design (Quantization, SQNR, Bit Rate & Min BW)',
        problem: 'An analog voice signal limited to 4 kHz with peak-to-peak amplitude 10 V (−5 V to +5 V) is digitized using a uniform PCM system requiring a minimum SQNR of 45 dB for a full-scale sinusoid. Determine: (a) minimum bits/sample n and levels L, (b) actual SQNR, (c) step size Δ and quantization noise power N_q, and (d) minimum bit rate R_b and channel bandwidth BW_min when sampled at 25% above Nyquist rate.',
        diagram: 'fig-cc-pcm-sampling',
        steps: `Given Data:
f_m = 4 kHz, V_pp = 10 V (m_p = 5 V), Target SQNR ≥ 45 dB
Oversampling = 25% above Nyquist rate

Step 1 (Bits per sample n & Levels L):
Formula: SQNR_dB = 6.02 n + 1.76 ≥ 45
6.02 n ≥ 45 − 1.76 = 43.24
n ≥ [[43.24|6.02]] = 7.183
যেহেতু n পূর্ণসংখ্যা হতে হবে ⇒ রাউন্ড-আপ: n = ==8 bits/sample==
Levels: L = 2^8 = ==256 levels==

Step 2 (Actual SQNR with n = 8):
SQNR_actual = 6.02(8) + 1.76 = 48.16 + 1.76 = ==49.92 dB== (≈ 50 dB)

Step 3 (Step Size Δ & Noise Power N_q):
Δ = [[V_pp|L]] = [[10|256]] = ==0.03906 V== (39.06 mV)
N_q = [[Δ²|12]] = [[0.03906²|12]] = [[0.001526|12]] = ==1.272 × 10⁻⁴ W== (V²)

Step 4 (Sampling Rate, Bit Rate & Min BW):
Nyquist Rate = 2 f_m = 2 × 4 = 8 kHz
Actual f_s = 1.25 × 8 kHz = 10 kHz
Bit Rate: R_b = n f_s = 8 × 10,000 = ==80 kbps==
Minimum Bandwidth: BW_min = [[R_b|2]] = [[80 kHz|2]] = ==40 kHz==

Answer: n = ==8 bits== (L = ==256==), SQNR = ==49.92 dB==, Δ = ==39.06 mV==, N_q = ==1.272 × 10⁻⁴ V²==, R_b = ==80 kbps==, BW_min = ==40 kHz==`,
        shortcut: 'n বের করার সময় কখনোই নিচে রাউন্ড করবে না — 7.18 হলে সর্বদা 8 নিতে হবে, নতুবা টার্গেট SQNR পূরণ হবে না! (n = 8-এর জন্য 49.92 ≈ 50 dB মুখস্থ রাখো!)'
      },
      {
        title: 'Example 2.3: Delta Modulation — Avoiding Slope Overload Distortion & Finding Granular Noise',
        problem: 'A Delta Modulation (DM) system transmits a sinusoidal tone m(t) = A_m sin(2π f_m t) where f_m = 2 kHz. The step size is Δ = 0.25 V and the sampling rate is f_s = 40 kHz. Calculate: (a) maximum signal amplitude A_m,max to avoid slope overload distortion, and (b) output quantization (granular) noise power N_q inside a lowpass voice bandwidth of f_m = 2 kHz and corresponding SNR in dB.',
        steps: `Given Data:
Message frequency, f_m = 2 kHz = 2000 Hz
Step size, Δ = 0.25 V
Sampling frequency, f_s = 40 kHz = 40,000 Hz

Step 1 (Maximum Amplitude Without Slope Overload):
Condition: Δ f_s ≥ 2π f_m A_m
A_m,max = [[Δ f_s|2π f_m]]
A_m,max = [[0.25 × 40000|2π × 2000]] = [[10000|12566.37]] = ==0.7958 V== (≈ 0.80 V)

Step 2 (Granular Noise Power in Signal Band f_m):
Formula (filtered DM granular noise): N_q = [[Δ² f_m|3 f_s]]
N_q = [[0.25² × 2000|3 × 40000]] = [[0.0625 × 2000|120000]] = [[125|120000]] = ==1.042 × 10⁻³ V²==

Step 3 (Maximum Output Signal Power & SNR):
S_max = [[A_m,max²|2]] = [[0.7958²|2]] = [[0.6333|2]] = 0.3166 V²
SNR = [[S_max|N_q]] = [[0.3166|0.001042]] = 303.9
SNR_dB = 10 log₁₀(303.9) = ==24.83 dB==
(সূত্র দিয়ে যাচাই: SNR_max = [[3 f_s³|8π² f_m³]] = [[3 × 40³|8 × 9.8696 × 2³]] = [[192000|631.65]] = 303.97 ⇒ 24.83 dB!)

Answer: A_m,max = ==0.796 V==, N_q = ==1.042 × 10⁻³ V²==, SNR = ==24.83 dB==`,
        shortcut: 'DM-এর সোনালি সূত্র: A_m,max = Δ f_s / (2π f_m) এবং সর্বোচ্চ SNR_DM ∝ (f_s / f_m)³! অর্থাৎ f_s দ্বিগুণ করলে DM-এর SNR ৮ গুণ (9 dB) বাড়ে!'
      },
      {
        title: 'Example 2.4: Source Entropy, Information Rate, Huffman Coding & Efficiency',
        problem: 'A discrete memoryless source emits 5 symbols with probabilities P = {0.4, 0.2, 0.2, 0.1, 0.1} at a rate of 1000 symbols/sec. (a) Calculate the source entropy H and information rate R. (b) Construct an optimal binary Huffman code, find average codeword length L_avg, and compute coding efficiency η and redundancy.',
        steps: `Given Data:
Symbol probabilities: P_1 = 0.4, P_2 = 0.2, P_3 = 0.2, P_4 = 0.1, P_5 = 0.1 (Sum = 1.0)
Symbol rate, r_s = 1000 symbols/sec

Step 1 (Entropy H & Information Rate R):
H = −[0.4 log₂(0.4) + 2(0.2 log₂ 0.2) + 2(0.1 log₂ 0.1)]
log₂(0.4) = −1.3219, log₂(0.2) = −2.3219, log₂(0.1) = −3.3219
H = 0.4(1.3219) + 0.4(2.3219) + 0.2(3.3219)
= 0.5288 + 0.9288 + 0.6644 = ==2.122 bits/symbol==
Information Rate: R = r_s × H = 1000 × 2.122 = ==2122 bps==

Step 2 (Binary Huffman Code Tree Construction):
• ধাপ ক: সবচেয়ে ছোট দুটো (0.1, 0.1) যোগ ⇒ 0.2। তালিকা: {0.4, 0.2, 0.2, [0.2]}
• ধাপ খ: (0.2, [0.2]) যোগ ⇒ 0.4। তালিকা: {0.4, [0.4], 0.2}
• ধাপ গ: (0.2, [0.4]) যোগ ⇒ 0.6। তালিকা: {[0.6], 0.4}
• ধাপ ঘ: (0.4, [0.6]) যোগ ⇒ 1.0।

কোডওয়ার্ড ও দৈর্ঘ্য l_i:
P_1 = 0.4 → 0        (l_1 = 1 bit)
P_2 = 0.2 → 10       (l_2 = 2 bits)
P_3 = 0.2 → 110      (l_3 = 3 bits)
P_4 = 0.1 → 1110     (l_4 = 4 bits)
P_5 = 0.1 → 1111     (l_5 = 4 bits)

Step 3 (Average Length L_avg, Efficiency η & Redundancy):
L_avg = Σ P_i l_i = 0.4(1) + 0.2(2) + 0.2(3) + 0.1(4) + 0.1(4)
= 0.4 + 0.4 + 0.6 + 0.4 + 0.4 = ==2.20 bits/symbol==
(তুলনা: ফিক্সড-লেংথ কোডে ⌈log₂ 5⌉ = 3 bits/sym লাগত!)

Efficiency: η = [[H|L_avg]] × 100% = [[2.122|2.20]] × 100% = ==96.45%==
Redundancy = 100% − 96.45% = ==3.55%==

Answer: H = ==2.122 bits/sym==, R = ==2122 bps==, L_avg = ==2.20 bits/sym==, η = ==96.45%==`,
        shortcut: 'Kraft Inequality দিয়ে যাচাই করো: 2⁻¹ + 2⁻² + 2⁻³ + 2⁻⁴ + 2⁻⁴ = 0.5 + 0.25 + 0.125 + 0.0625 + 0.0625 = 1.000! যোগফল 1 হলেই কোডটি ১০০% সঠিক ও Prefix-free!'
      },
      {
        title: 'Example 2.5: Shannon-Hartley Channel Capacity, SNR Requirement & Hamming Code Design',
        problem: 'Part (A): A telephone channel has bandwidth B = 3.1 kHz and SNR = 30 dB. Calculate its maximum Shannon capacity C. If the bandwidth is widened to 10 kHz, what SNR (in dB) is needed to carry the same bit rate? Part (B): How many parity bits r are required to implement a single-error-correcting Hamming code for k = 11 data bits? If a block code has d_min = 5, find its detection and correction limits.',
        steps: `Part (A) — Shannon-Hartley Capacity:
Given: B_1 = 3.1 kHz = 3100 Hz, SNR_1 = 30 dB
Linear SNR_1 = 10^(30/10) = 1000
C = B_1 log₂(1 + SNR_1) = 3100 × log₂(1001)
যেহেতু log₂(1001) = [[log₁₀(1001)|log₁₀(2)]] = [[3.00043|0.30103]] = 9.9672:
C = 3100 × 9.9672 = ==30,898 bps== (≈ 30.90 kbps)

Same Capacity with B_2 = 10 kHz:
30,898 = 10,000 × log₂(1 + SNR_2)
log₂(1 + SNR_2) = 3.0898
1 + SNR_2 = 2^(3.0898) = 8.514
SNR_2 = 7.514
SNR_2(dB) = 10 log₁₀(7.514) = ==8.76 dB==
(দেখো! ব্যান্ডউইথ ~3.2× বাড়ালে SNR 30 dB থেকে কমে মাত্র 8.76 dB-তে নেমে এসেছে — 21.2 dB সাশ্রয়!)

Part (B) — Hamming Code & Distance:
Given k = 11 data bits; condition: 2^r ≥ k + r + 1
• r = 3: 2³ = 8 < 11 + 3 + 1 = 15 (অপর্যাপ্ত)
• r = 4: 2⁴ = 16 ≥ 11 + 4 + 1 = 16 (সঠিক!)
অতএব r = ==4 parity bits== ⇒ **(15, 11) Hamming Code**!

For d_min = 5:
Error detection capacity: e_d = d_min − 1 = 5 − 1 = ==4 bits==
Error correction capacity: t = ⌊[[d_min − 1|2]]⌋ = ⌊[[4|2]]⌋ = ==2 bits==

Answer: (A) C = ==30.90 kbps==, Required SNR_2 = ==8.76 dB==; (B) r = ==4 bits== (15,11), Detects ==4 bits==, Corrects ==2 bits==`,
        shortcut: 'দ্রুত মুখস্থ: log₂(1001) ≈ 10 (কারণ 2¹⁰ = 1024 ≈ 1000)। তাই SNR = 30 dB ⇒ C ≈ 10 × B! (যেমন: 3.1 kHz ⇒ ~31 kbps; এটাই পুরোনো V.90 56k ডায়াল-আপ মডেমের সীমা ছিল।)'
      }
    ],
    setterTraps: [
      'Shannon-Hartley dB ফাঁদ: পরীক্ষায় SNR = 30 dB দেওয়া থাকে — কখনোই C = B log₂(1 + 30) লিখবে না! আগে linear-এ নাও: S/N = 10^(30/10) = 1000, তারপর C = B log₂(1001) ≈ 10 B বের করো।',
      'Bandpass Sampling ফাঁদ: 15–20 MHz সিগন্যালের Nyquist Rate 2 × 20 = 40 MHz নয়! Bandpass সূত্র f_s ≥ 2 f_H / ⌊f_H/B⌋ দিয়ে মাত্র 10 MHz হয় (Lowpass ও Bandpass আলাদা করে প্রশ্ন পড়ো!)।',
      'PCM SQNR রাউন্ডিং ফাঁদ: SQNR = 6.02 n + 1.76 dB সূত্রে n = 7.18 এলে কখনোই 7 নেওয়া যাবে না — সর্বদা উপরে রাউন্ড করে n = 8 নিতে হবে!',
      'Infinite Bandwidth Capacity ফাঁদ: C = B log₂(1 + S/(N_0 B))-এ B → ∞ করলে C অসীম হয় না, বরং C_∞ = 1.4427 (S/N_0) সীমায় স্থির হয়ে যায় (কারণ B বাড়ার সাথে মোট নয়েজ N = N_0 B-ও বাড়ে!)।',
      'Delta Modulation (DM) দুটি বিপরীত ত্রুটি: Δ খুব ছোট হলে Slope Overload ঘটে, আর Δ খুব বড় হলে Granular Noise বাড়ে — পরীক্ষায় প্রায়ই উল্টো করে প্রশ্ন দেওয়া হয়!',
      'Hamming Distance Detection বনাম Correction: d_min = 3 মানে ৩টি ত্রুটি সংশোধন নয়! বরং d_min − 1 = 2 বিট detection এবং ⌊(3−1)/2⌋ = 1 বিট correction।'
    ],
    uncommonFramework: 'Sampling, PCM বা Information Theory-র যেকোনো নতুন অঙ্ক এলে ৩-ধাপে নামিয়ে আনো: (১) সিগন্যালের ধরন যাচাই — Lowpass নাকি Bandpass (sampling), PCM নাকি DM (quantization), Source নাকি Channel (entropy/capacity); (২) একক ও বেস পরিষ্কার রাখো — log₂ বনাম ln, dB বনাম linear S/N, bits/sym বনাম bps; (৩) বাস্তবসীমা পরীক্ষা করো — n সর্বদা ceil (রাউন্ড-আপ), L = 2^n, R_b ≤ C, এবং Kraft sum Σ 2^(−l_i) ≤ 1।',
    mcqs: [
      {
        q: 'The Nyquist sampling rate for the signal x(t) = 4 cos(50π t) + 2 sin(300π t) is:',
        options: ['300 Hz', '150 Hz', '600 Hz', '200 Hz'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'ω_1 = 50π ⇒ f_1 = 25 Hz; ω_2 = 300π ⇒ f_2 = 150 Hz\nf_m = max(25, 150) = 150 Hz\nNyquist Rate = 2 f_m = 2 × 150 = ==300 Hz=='
      },
      {
        q: 'To prevent aliasing before sampling an analog signal, which filter must be placed at the sampler input?',
        options: ['Low-pass anti-aliasing filter', 'High-pass filter', 'Band-stop notch filter', 'All-pass equalizer'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'f_m > f_s/2 ফ্রিকোয়েন্সি অংশগুলো বাদ দিতে স্যাম্পলারের আগেই একটি ==Low-pass anti-aliasing filter== ব্যবহার করা হয়।'
      },
      {
        q: 'Aperture effect distortion occurs in which type of sampling, and how is it compensated?',
        options: ['Flat-top sampling; compensated by a 1/sinc equalizer', 'Ideal sampling; no compensation needed', 'Natural sampling; compensated by differentiator', 'Bandpass sampling; compensated by limiter'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Sample-and-Hold বা ==Flat-top sampling==-এর পালস আকৃতির কারণে স্পেকট্রাম sinc(f τ) দ্বারা গুণ হয়; রিসিভারে ==1/sinc equalizer== দিয়ে তা সংশোধন করা হয়।'
      },
      {
        q: 'Which analog pulse modulation scheme offers the highest noise immunity and lowest constant average power?',
        options: ['PPM', 'PAM', 'PWM', 'All are identical'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: '==PPM (Pulse Position Modulation)==-এ পালসের অ্যামপ্লিটিউড ও প্রস্থ উভয়ই স্থির থাকে, তাই নয়েজ ইমিউনিটি সর্বোচ্চ এবং ট্রান্সমিটেড পাওয়ার সর্বনিম্ন ও ধ্রুব থাকে।'
      },
      {
        q: 'In uniform PCM with quantization step size Δ, the mean-square quantization noise power N_q is:',
        options: ['Δ² / 12', 'Δ² / 6', 'Δ² / 4', 'Δ / 2'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'কোয়ান্টাইজেশন ত্রুটি [−Δ/2, +Δ/2] ব্যবধানে ইউনিফর্মলি বণ্টিত থাকলে:\nN_q = [[1|Δ]] ∫ e² de = ==[[Δ²|12]]=='
      },
      {
        q: 'Increasing the word length of a uniform PCM encoder by 2 bits (from n to n + 2) improves the SQNR by approximately:',
        options: ['12 dB', '6 dB', '3 dB', '24 dB'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Formula: SQNR_dB = 6.02 n + 1.76 dB\nপ্রতি বিটে ≈ 6 dB বাড়ে ⇒ 2 বিটে উন্নতি = 2 × 6.02 ≈ ==12.04 dB (≈ 12 dB)==।'
      },
      {
        q: 'What is the bit rate of a standard ITU-T G.711 PCM digital voice (DS0) telephone channel?',
        options: ['64 kbps', '56 kbps', '32 kbps', '128 kbps'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'ভয়েস f_s = 8 kHz, n = 8 bits/sample:\nR_b = n f_s = 8 × 8,000 = ==64 kbps=='
      },
      {
        q: 'For a 10-bit uniform PCM system encoding a full-scale sinusoid, the SQNR is approximately:',
        options: ['61.96 dB', '49.92 dB', '55.94 dB', '60.00 dB'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'SQNR_dB = 6.02(10) + 1.76 = 60.20 + 1.76 = ==61.96 dB=='
      },
      {
        q: 'The standard companding parameter values for North American μ-law and European/ITU-T A-law are respectively:',
        options: ['μ = 255 and A = 87.6', 'μ = 87.6 and A = 255', 'μ = 100 and A = 100', 'μ = 128 and A = 256'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'আন্তর্জাতিক স্ট্যান্ডার্ড:\nT1 (North America/Japan): μ = ==255==\nE1 (Europe/Bangladesh/ITU-T): A = ==87.6=='
      },
      {
        q: 'In Delta Modulation (DM), slope overload distortion occurs when:',
        options: ['Step size Δ is too small or sampling rate f_s is too low for a steep signal', 'Step size Δ is too large for a flat signal', 'Signal amplitude is zero', 'Quantization levels exceed 256'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Slope overload এড়ানোর শর্ত: Δ f_s ≥ max |dm/dt|\nতাই Δ খুব ছোট বা f_s খুব কম হলে ==Slope overload== ঘটে (Δ খুব বড় হলে Granular noise হয়)।'
      },
      {
        q: 'A Delta Modulation system uses Δ = 0.1 V and f_s = 62.83 kHz. The maximum amplitude of a 1 kHz sine wave without slope overload is:',
        options: ['1.0 V', '0.5 V', '2.0 V', '6.28 V'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'A_m,max = [[Δ f_s|2π f_m]] = [[0.1 × 62830|2π × 1000]] = [[6283|6283.18]] ≈ ==1.0 V=='
      },
      {
        q: 'How many bits of self-information are gained when an event with probability P = 1/32 occurs?',
        options: ['5 bits', '4 bits', '6 bits', '32 bits'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'I = log₂([[1|P]]) = log₂(32) = log₂(2⁵) = ==5 bits=='
      },
      {
        q: 'A source produces 8 equally likely independent symbols. What is its entropy H?',
        options: ['3 bits/symbol', '8 bits/symbol', '2.5 bits/symbol', '1 bit/symbol'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'সম-সম্ভাব্য M প্রতীকের সর্বোচ্চ এন্ট্রপি:\nH_max = log₂(M) = log₂(8) = ==3 bits/symbol=='
      },
      {
        q: 'Which source coding algorithm guarantees an optimal (minimum average length) prefix-free binary code?',
        options: ['Huffman coding', 'Gray coding', 'NRZ coding', 'Differential coding'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '==Huffman coding== সর্বদা ন্যূনতম L_avg ও সর্বোচ্চ দক্ষতা η = H/L_avg প্রদান করে এবং এটি সম্পূর্ণ Prefix-free (Kraft inequality মেনে চলে)।'
      },
      {
        q: 'For an AWGN channel with bandwidth B = 4 kHz and SNR = 15 (linear), the Shannon-Hartley channel capacity is:',
        options: ['16 kbps', '12 kbps', '60 kbps', '32 kbps'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'C = B log₂(1 + S/N) = 4000 × log₂(1 + 15) = 4000 × log₂(16) = 4000 × 4 = ==16 kbps=='
      },
      {
        q: 'As the bandwidth B of an AWGN channel approaches infinity (with fixed signal power S and noise PSD N_0), the Shannon capacity approaches:',
        options: ['1.4427 (S / N_0)', 'Infinity', 'Zero', '0.693 (S / N_0)'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'lim (B→∞) B log₂(1 + [[S|N_0 B]]) = log₂(e) × [[S|N_0]] = ==1.4427 (S / N_0)== (সসীম সীমা!)'
      },
      {
        q: 'The theoretical Shannon Limit for minimum E_b/N_0 required for arbitrarily low error rate over an infinite-bandwidth AWGN channel is:',
        options: ['−1.59 dB', '0 dB', '+3.01 dB', '−3.01 dB'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Shannon Limit:\n[[E_b|N_0]] ≥ ln(2) = 0.693 ⇒ 10 log₁₀(0.693) = ==−1.59 dB=='
      },
      {
        q: 'The capacity of a Binary Symmetric Channel (BSC) with crossover error probability p = 0.5 is:',
        options: ['0 bits/use', '0.5 bits/use', '1 bit/use', '2 bits/use'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'C_BSC = 1 + p log₂(p) + (1 − p) log₂(1 − p)\np = 0.5 হলে 0.5(−1) + 0.5(−1) = −1 ⇒ C = 1 − 1 = ==0 bits/use== (আউটপুট সম্পূর্ণ র‍্যান্ডম!)'
      },
      {
        q: 'A linear block code has a minimum Hamming distance d_min = 7. How many bit errors can it detect and correct respectively?',
        options: ['Detect 6 errors, correct 3 errors', 'Detect 7 errors, correct 3 errors', 'Detect 6 errors, correct 6 errors', 'Detect 3 errors, correct 1 error'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'Detect: e_d = d_min − 1 = 7 − 1 = ==6 errors==\nCorrect: t = ⌊[[d_min − 1|2]]⌋ = ⌊[[6|2]]⌋ = ==3 errors=='
      },
      {
        q: 'In a (7, 4) single-error-correcting Hamming code, the number of data bits k and parity check bits r are:',
        options: ['k = 4, r = 3', 'k = 3, r = 4', 'k = 7, r = 4', 'k = 4, r = 7'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: '(n, k) = (7, 4) কোডে:\nডাটা বিট k = ==4==, প্যারিটি বিট r = n − k = 7 − 4 = ==3==\n(যাচাই: 2³ = 8 ≥ 7 + 1 = 8!)'
      }
    ],
    written: [
      {
        q: 'Derive the Signal-to-Quantization-Noise Ratio (SQNR) for a uniform PCM system transmitting a full-scale sinusoidal signal, showing SQNR_dB = 6.02 n + 1.76 dB. Also draw the PCM transmitter-receiver block diagram and briefly explain companding (μ-law and A-law).',
        marks: '10 Marks • BCS Technical EEE 200 Written / BTCL AE',
        framework: '1. Text block diagram (LPF→Sampler→Quantizer→Encoder→Channel/Repeater→Decoder→Reconst. LPF) | 2. Derive N_q = Δ²/12 via integral | 3. S = m_p²/2 & Δ = 2m_p/2^n | 4. Express in dB = 6.02n + 1.76 | 5. Explain μ-law (255) & A-law (87.6).',
        diagram: 'fig-cc-pcm-sampling',
        modelAnswer: `Step 1 (PCM Block Diagram):
TX: Analog Input → [Anti-Aliasing LPF] → [Sampler (f_s≥2f_m)] → [Quantizer (L=2^n)] → [Encoder (n-bit)] → Binary Stream
Channel: → [Regenerative Repeaters] →
RX: → [Decoder] → [Sample & Hold] → [Reconstruction LPF] → Analog Output

Step 2 (Quantization Noise Power N_q):
ধরি ধাপ প্রস্থ Δ = [[V_pp|L]] = [[2 m_p|2^n]]। ত্রুটি e যদি [−Δ/2, +Δ/2] ব্যবধানে সম-সম্ভাব্য হয়, তবে PDF f(e) = [[1|Δ]]:
N_q = E[e²] = [[1|Δ]] ∫ (from −Δ/2 to +Δ/2) e² de = [[1|Δ]] × [[e³|3]] = [[1|Δ]] × [[Δ³|12]] = ==[[Δ²|12]]==

Step 3 (SQNR Derivation for Full-Scale Sinusoid):
সাইনুসয়েড m(t) = m_p sin(ω_m t)-এর গড় পাওয়ার S = [[m_p²|2]]।
Δ = [[2 m_p|2^n]] বসালে N_q = [[4 m_p²|12 × 2^(2n)]] = [[m_p²|3 × 2^(2n)]]।
SQNR = [[S|N_q]] = [[m_p² / 2|m_p² / (3 × 2^(2n))]] = ==[[3|2]] × 2^(2n)==
ডেসিবেলে:
SQNR_dB = 10 log₁₀(1.5) + 20 n log₁₀(2) = 1.761 + 20 n (0.30103) = ==6.02 n + 1.76 dB==
(প্রতিটি অতিরিক্ত বিটে SQNR প্রায় 6 dB উন্নত হয়!)

Step 4 (Companding):
মৃদু ও জোরালো শব্দের জন্য সমান SQNR পেতে ট্রান্সমিটারে লগারিদমিক Compressor ও রিসিভারে Expander ব্যবহৃত হয়।
• μ-Law (μ = 255, উত্তর আমেরিকা/জাপান T1): y = [[ln(1 + μ∣x∣)|ln(1 + μ)]] sgn(x)
• A-Law (A = 87.6, ইউরোপ/বাংলাদেশ E1 ITU-T): শূন্যের কাছে রৈখিক ও বড় মানে লগারিদমিক।`
      },
      {
        q: 'State and explain the Nyquist Sampling Theorem. Distinguish between Ideal, Natural, and Flat-Top sampling. Explain the Aperture Effect and aliasing. Numerical: Find the minimum sampling rate for a bandpass signal spanning 22 MHz to 26 MHz.',
        marks: '10 Marks • BUET AE / PGCB AE',
        framework: '1. State sampling theorem (f_s ≥ 2f_m) & proof outline | 2. Compare Ideal, Natural & Flat-Top + Aperture effect | 3. Define aliasing & anti-aliasing LPF | 4. Solve bandpass k=⌊f_H/B⌋.',
        modelAnswer: `Step 1 (Nyquist-Shannon Sampling Theorem):
সর্বোচ্চ ফ্রিকোয়েন্সি f_m Hz বিশিষ্ট একটি রিয়েল ব্যান্ড-লিমিটেড সিগন্যাল m(t)-কে তার ইউনিফর্ম স্যাম্পল m(n T_s) থেকে সম্পূর্ণ নির্ভুলভাবে পুনরুদ্ধার করা সম্ভব, যদি ও কেবল যদি স্যাম্পলিং ফ্রিকোয়েন্সি:
f_s ≥ ==2 f_m== (T_s ≤ [[1|2 f_m]])।
স্যাম্পল্ড স্পেকট্রাম: M_s(f) = f_s Σ M(f − n f_s)। f_s ≥ 2 f_m হলে কপিগুলো আলাদা থাকে ও LPF দিয়ে M(f) হুবহু উদ্ধার হয়।

Step 2 (Sampling Types & Aperture Effect):
• Ideal Sampling: ডিরাক ইমপালস ট্রেন δ(t − nT_s); কোনো ডিস্টর্শন নেই কিন্তু বাস্তবে অসম্ভব।
• Natural Sampling: সসীম প্রস্থের পালস ট্রেন; পালসের মাথা মেসেজের ঢাল মেনে চলে, কোনো Aperture distortion নেই।
• Flat-Top Sampling (S&H): প্রতিটি পালসের শীর্ষ সমতল (ADC-র জন্য আবশ্যক)। আউটপুট স্পেকট্রাম sinc(f τ) দ্বারা গুণ হওয়ায় উচ্চ ফ্রিকোয়েন্সি কমে যায় — একে **Aperture Effect** বলে; রিসিভারে [[1|sinc(f τ)]] **Equalizer** দিয়ে সংশোধন করা হয়।

Step 3 (Aliasing):
f_s < 2 f_m হলে উচ্চ ফ্রিকোয়েন্সি নিম্ন ফ্রিকোয়েন্সির ছদ্মবেশ ধরে ওভারল্যাপ করে (Foldover distortion)। একে আটকাতে স্যাম্পলারের আগেই **Anti-Aliasing Lowpass Filter** বসাতে হয়।

Step 4 (Bandpass Numerical):
Given: f_L = 22 MHz, f_H = 26 MHz ⇒ B = f_H − f_L = 4 MHz
k = ⌊[[f_H|B]]⌋ = ⌊[[26|4]]⌋ = ⌊6.5⌋ = 6
f_s,min = [[2 f_H|k]] = [[2 × 26|6]] = [[52|6]] = ==8.67 MHz==`
      },
      {
        q: 'State Shannon’s Channel Capacity Theorem. Prove that as bandwidth B → ∞ for fixed signal power S and noise PSD N_0, channel capacity approaches the finite limit 1.4427(S/N_0), and derive the Shannon Limit E_b/N_0 = −1.59 dB.',
        marks: '10 Marks • BUET AE / BCS Technical EEE',
        framework: '1. State C = B log₂(1 + S/N) | 2. Substitute N = N_0 B and let x = S/(N_0 B) → 0 | 3. Use lim (1+x)^(1/x) = e to get 1.4427 S/N_0 | 4. Set C = R_b and S = E_b R_b to prove −1.59 dB.',
        modelAnswer: `Step 1 (Shannon-Hartley Theorem):
ব্যান্ডউইথ B (Hz) ও AWGN নয়েজ যুক্ত চ্যানেলে সর্বোচ্চ ত্রুটিমুক্ত ডেটা রেট (ক্যাপাসিটি):
C = ==B log₂(1 + [[S|N]])== = B log₂(1 + [[S|N_0 B]]) bps
এখানে N_0 = single-sided noise PSD (W/Hz)।

Step 2 (Infinite Bandwidth Limit Proof):
ধরি x = [[S|N_0 B]] ⇒ B = [[S|N_0 x]]। যখন B → ∞, তখন x → 0।
C_∞ = lim (x→0) [[S|N_0 x]] log₂(1 + x)
= [[S|N_0]] × lim (x→0) log₂[(1 + x)^(1/x)]
আমরা জানি lim (x→0) (1 + x)^(1/x) = e ≈ 2.71828।
অতএব:
C_∞ = [[S|N_0]] log₂(e) = [[S|N_0 ln(2)]] = ==1.4427 ([[S|N_0]]) bps==
(অর্থাৎ ব্যান্ডউইথ অসীম হলেও ক্যাপাসিটি সসীম!)

Step 3 (Shannon Limit E_b/N_0 = −1.59 dB):
নির্ভরযোগ্য ট্রান্সমিশনের জন্য R_b ≤ C_∞ এবং S = E_b R_b (যেখানে E_b = Energy per bit):
R_b ≤ [[E_b R_b|N_0 ln(2)]]
উভয় পক্ষ থেকে R_b বাদ দিলে:
[[E_b|N_0]] ≥ ln(2) = 0.69315
ডেসিবেলে:
([[E_b|N_0]])_dB ≥ 10 log₁₀(0.69315) = ==−1.59 dB==
(এর নিচে কোনো মডুলেশন বা এরর-কন্ট্রোল কোডিং দিয়েই শূন্য ত্রুটি সম্ভব নয়!)`
      },
      {
        q: 'Explain Slope Overload Distortion and Granular Noise in Delta Modulation (DM) and show how Adaptive Delta Modulation (ADM) overcomes them. Numerical: A DM system operates at f_s = 32 kHz with Δ = 0.2 V. Find the max amplitude of a 1 kHz sine wave without slope overload and the SNR if signal BW is 1 kHz.',
        marks: '10 Marks • CAAB AE / BTCL AE',
        framework: '1. DM staircase tracking principle | 2. Define Slope Overload & derive Δ/T_s ≥ 2πf_m A_m | 3. Define Granular Noise & ADM solution | 4. Solve numerical completely.',
        modelAnswer: `Step 1 (DM Working Principle):
Delta Modulation হলো 1-bit DPCM যেখানে প্রতিটি স্যাম্পলে ইনপুট বাড়লে ‘1’ (+Δ) এবং কমলে ‘0’ (−Δ) পাঠানো হয়। আউটপুট সিঁড়ির মতো (staircase) মূল সিগন্যাল অনুসরণ করে।

Step 2 (Slope Overload Distortion বনাম Granular Noise):
• **Slope Overload Distortion**: সিগন্যালের ঢাল যদি DM-এর সর্বোচ্চ পরিবর্তনের হার [[Δ|T_s]]-এর চেয়ে বেশি হয় তবে আউটপুট পিছিয়ে পড়ে। সাইনুসয়েড m(t) = A_m sin(2π f_m t)-এর সর্বোচ্চ ঢাল 2π f_m A_m। তাই এড়ানোর শর্ত:
  Δ f_s ≥ 2π f_m A_m ⇒ A_m ≤ ==[[Δ f_s|2π f_m]]==।
• **Granular (Idling) Noise**: সিগন্যাল সমতল হলে আউটপুট +Δ ও −Δ-এর মাঝে কাঁপতে থাকে। Δ বড় হলে এই নয়েজ বাড়ে (ফিল্টার্ড নয়েজ N_q ≈ [[Δ² f_m|3 f_s]])।
• **ADM (Adaptive Delta Modulation)**: পরপর একই বিট (111 বা 000) এলে বুঝতে পারে Slope Overload হচ্ছে → Δ বড় করে; আর 1010 এলে বুঝতে পারে Granular Noise হচ্ছে → Δ ছোট করে! ফলে উভয় ত্রুটি একই সাথে ন্যূনতম থাকে।

Step 3 (Numerical Solution):
Given: f_s = 32 kHz, Δ = 0.2 V, f_m = 1 kHz
A_m,max = [[Δ f_s|2π f_m]] = [[0.2 × 32000|2π × 1000]] = [[6400|6283.185]] = ==1.0186 V==
S_max = [[A_m,max²|2]] = [[1.0375|2]] = 0.5188 V²
N_q = [[Δ² f_m|3 f_s]] = [[0.04 × 1000|3 × 32000]] = [[40|96000]] = 4.167 × 10⁻⁴ V²
SNR = [[0.5188|0.0004167]] = 1245.0
SNR_dB = 10 log₁₀(1245.0) = ==30.95 dB==`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 3: Baseband Line Coding, Digital Bandpass Modulation (ASK/FSK/PSK/QAM) & Multiplexing/OFDM
  // =========================================================================
  {
    id: 'eee-cc-ch3-digital-mod-multiplexing',
    title: 'Chapter 3: Baseband Line Coding, Digital Bandpass Modulation (ASK/FSK/PSK/QAM) & Multiplexing/OFDM',
    textbook: 'Simon Haykin (Ch. 6–7) • B.P. Lathi (Ch. 7–8, 10) • Behrouz Forouzan • BCS Technical EEE 200 Written & BTCL / CAAB AE',
    basicsBn: 'ডিজিটাল বিট স্ট্রিম (0 ও 1) তারের মাধ্যমে পাঠাতে (যেমন Ethernet, T1/E1) Baseband Line Coding (NRZ, RZ, Manchester, Bipolar AMI) ব্যবহৃত হয়; আর বেতার, স্যাটেলাইট ও ফাইবারে উচ্চ-ফ্রিকোয়েন্সি ক্যারিয়ারে বসিয়ে পাঠাতে Digital Bandpass Modulation (ASK, FSK, BPSK, QPSK, M-ary QAM) ব্যবহৃত হয়। রিসিভারে সর্বোচ্চ SNR পাওয়ার জন্য Matched Filter (SNR_max = 2 E_b / N_0) ও Inter-Symbol Interference (ISI) এড়াতে Nyquist Raised Cosine পালস শেপিং অপরিহার্য। আধুনিক 4G/5G ও Wi-Fi-এর মূল ভিত্তি হলো 16-QAM/64-QAM/256-QAM এবং OFDM (Orthogonal Frequency Division Multiplexing), যা Cyclic Prefix ব্যবহার করে মাল্টিপাথ ISI সম্পূর্ণ নির্মূল করে।',
    sections: [
      {
        heading: 'Baseband Line Coding: NRZ, RZ, Bipolar AMI, Manchester & Spectral Characteristics',
        body: 'বাইনারি 1 ও 0-কে ভোল্টেজ লেভেল ও পালস আকারে প্রকাশ করাই হলো Line Coding। একটি আদর্শ লাইন কোডে শূন্য DC কম্পোনেন্ট, সহজ ক্লক রিকভারি (Self-Clocking), কম ব্যান্ডউইথ এবং বিল্ট-ইন ত্রুটি শনাক্তকরণ থাকা চাই।',
        bullets: [
          'Unipolar NRZ (ON-OFF): ‘1’ = +V, ‘0’ = 0। সার্কিট সবচেয়ে সরল, কিন্তু বড় **DC কম্পোনেন্ট** (AC-coupled লাইন/ট্রান্সফর্মারে চলে না!), ক্লক সিঙ্ক্রোনাইজেশন নেই ও দীর্ঘ ‘1’/‘0’-এ সিঙ্ক হারায়। নাল-টু-নাল ব্যান্ডউইথ = R_b Hz।',
          'Polar NRZ-L ও NRZ-I: ‘1’ = +V, ‘0’ = −V (Unipolar-এর চেয়ে **3 dB বেশি পাওয়ার দক্ষ**!)। DC গড় শূন্য (সম-সম্ভাব্য 0/1 হলে), কিন্তু দীর্ঘ একটানা বিটে ক্লক লস ঘটে। NRZ-I-তে ‘1’ এলে ট্রানজিশন হয় (USB/FDDI-তে বিট-স্টাফিংসহ ব্যবহৃত)।',
          'Polar RZ (Return to Zero): প্রতিটি বিটের মাঝপথে ভোল্টেজ শূন্যে ফিরে আসে। এতে **Self-Clocking** চমৎকার, কিন্তু পালস প্রস্থ অর্ধেক বলে ব্যান্ডউইথ **দ্বিগুণ (2 R_b)** লাগে ও ৩টি লেভেল (+V, 0, −V) প্রয়োজন।',
          'Bipolar AMI (Alternate Mark Inversion): ‘0’ = 0 V, আর পরপর ‘1’ গুলো পর্যায়ক্রমে **+V ও −V**! DC কম্পোনেন্ট **শূন্য**, ন্যূনতম ব্যান্ডউইথ (R_b/2, T1/E1-এ ব্যবহৃত!), এবং পরপর দুটি একই পোলারিটির ‘1’ এলে **বিল্ট-ইন ত্রুটি শনাক্ত** হয়। তবে দীর্ঘ শূন্য-স্ট্রিংয়ে সিঙ্ক হারায় (সমাধান: **HDB3** / **B8ZS** স্ক্র্যাম্বলিং!)।',
          'Manchester (Split-Phase) ও Differential Manchester: প্রতিটি বিটের **মাঝখানেই** বাধ্যতামূলক ট্রানজিশন থাকে — IEEE 802.3 Ethernet-এ (10BASE-T) ব্যবহৃত! IEEE কনভেনশন: ‘0’ = High→Low, ‘1’ = Low→High (বা Thomas-এ উল্টো)। **Zero DC** এবং **নিখুঁত Self-Clocking**, কিন্তু ব্যান্ডউইথ **দ্বিগুণ (2 R_b)**।'
        ]
      },
      {
        heading: 'Matched Filter, Correlator Receiver & Bit Error Probability (BER)',
        body: 'AWGN নয়েজের উপস্থিতিতে একটি বিট পালস s(t)-কে স্যাম্পলিং মুহূর্ত t = T_b-তে সর্বোচ্চ SNR-এ শনাক্ত করার গাণিতিকভাবে অপটিমাম রিসিভারই হলো Matched Filter (North Filter)।',
        bullets: [
          'Matched Filter Impulse Response: ইনপুট পালস s(t) (সময়কাল 0 থেকে T_b) হলে অপটিমাম ফিল্টারের ইমপালস রেসপন্স মূল পালসের সময়-উল্টানো (time-reversed) ও শিফটেড কপি: **h(t) = k s(T_b − t)**। ফ্রিকোয়েন্সি ডোমেইনে H(f) = k S*(f) e^(−j 2π f T_b)।',
          'Maximum Output SNR: একটি আশ্চর্যজনক উপপাদ্য! Matched Filter-এর সর্বোচ্চ আউটপুট SNR **পালসের আকারের ওপর নির্ভর করে না** — কেবল পালসের মোট শক্তি E_b এবং নয়েজ PSD N_0-এর অনুপাতের ওপর নির্ভর করে: **SNR_max = [[2 E_b|N_0]]** (যেখানে E_b = ∫ s²(t) dt)।',
          'Correlator Receiver সমতুল্যতা: s(t) দিয়ে গুণ করে 0 থেকে T_b পর্যন্ত ইন্টিগ্রেট (Integrate & Dump) করা এবং t = T_b-তে Matched Filter-এর আউটপুট স্যাম্পল করা **সম্পূর্ণ অভিন্ন** ফলাফল দেয়!',
          'Decision Threshold: সম-সম্ভাব্য বাইপোলার সিগন্যালের (±√E_b) অপটিমাম থ্রেশহোল্ড λ = 0; আর ইউনিপোলার OOK (0 ও +√E_b)-এর জন্য λ = [[√E_b|2]]।',
          'Q-Function ও BER: **BER_BPSK = Q(√([[2 E_b|N_0]])) = [[1|2]] erfc(√([[E_b|N_0]]))**। মনে রাখো: BPSK ও QPSK-এর BER সমীকরণ হুবহু একই (প্রতি বিট E_b/N_0 ভিত্তিতে!) — তাই 10⁻⁵ BER পেতে দুটোতেই ≈ **9.6 dB** লাগে।'
        ]
      },
      {
        heading: 'Inter-Symbol Interference (ISI), Nyquist Pulse Shaping, Raised Cosine & Eye Diagram',
        body: 'ব্যান্ড-লিমিটেড চ্যানেলের মধ্য দিয়ে ডিজিটাল পালস পাঠালে পালসগুলো সময় ডোমেইনে ছড়িয়ে পড়ে ও পাশের বিটের স্যাম্পলিং মুহূর্তে ঢুকে পড়ে — একেই Inter-Symbol Interference (ISI) বলে।',
        bullets: [
          'Nyquist Criterion for Zero ISI: আদর্শ স্যাম্পলিং মুহূর্ত t = n T_b-তে অন্য সব পালসের মান শূন্য হতে হলে p(n T_b) = 1 (n=0) এবং 0 (n≠0)। ফ্রিকোয়েন্সি ডোমেইনে: **Σ P(f − [[k|T_b]]) = T_b** (ধ্রুবক)।',
          'Ideal Nyquist (Sinc) Pulse: ন্যূনতম ব্যান্ডউইথ **BW_min = [[R_b|2]] = [[1|2 T_b]] Hz** (অর্থাৎ সর্বোচ্চ স্পেকট্রাল দক্ষতা 2 bits/s/Hz)। কিন্তু এর টেইল 1/t হারে ধীরে কমে বলে সামান্য টাইমিং জিটারেই ভয়াবহ ISI হয় ও Brick-wall ফিল্টার বাস্তবে অসম্ভব।',
          'Raised Cosine (RC) Filter: বাস্তবে রোল-অফ ফ্যাক্টর **α (0 ≤ α ≤ 1)** ব্যবহার করে স্পেকট্রামের ধার মসৃণ করা হয়। প্রয়োজনীয় ব্যান্ডউইথ: **BW = [[R_b (1 + α)|2]] = [[R_s (1 + α)|2]]** (বেসব্যান্ড); ব্যান্ডপাসে **BW_BP = R_s (1 + α)**। α = 0 হলে আদর্শ Nyquist (BW = R_b/2), α = 1 হলে ফুল রেইজড কোসাইন (BW = R_b)।',
          'Square-Root Raised Cosine (SRRC): ট্রান্সমিটারে √H_RC(f) ও রিসিভারে √H_RC(f) লাগালে একসাথে Matched Filtering + Zero ISI দুটোই একসাথে অর্জিত হয়!',
          'Eye Diagram (চোখ-চিত্র): অসিলোস্কোপে অসংখ্য রিসিভড সিম্বল ওভারলে করলে যে চোখের আকৃতি তৈরি হয়: **উল্লম্ব উন্মুক্ততা (Eye Opening)** = নয়েজ মার্জিন, **অনুভূমিক উন্মুক্ততা** = টাইমিং জিটার সহনশীলতা, **ঢাল (Slope)** = সিঙ্ক সেন্সিটিভিটি। চোখ বন্ধ হয়ে যাওয়া মানেই মারাত্মক ISI!'
        ]
      },
      {
        heading: 'Digital Bandpass Modulation: ASK (OOK), BFSK, BPSK & DPSK',
        body: 'বেতার ও অপটিক্যাল চ্যানেলে বেসব্যান্ড বিট পাঠানো যায় না বলে বিট অনুযায়ী ক্যারিয়ারের অ্যামপ্লিটিউড (ASK), ফ্রিকোয়েন্সি (FSK) অথবা ফেজ (PSK) পরিবর্তন করা হয়।',
        bullets: [
          'ASK / OOK (On-Off Keying): ‘1’ = A cos(ω_c t), ‘0’ = 0। নাল-টু-নাল ব্যান্ডউইথ **BW_ASK = 2 R_b** (RC হলে (1+α) R_b)। সার্কিট অতি সরল (অপটিক্যাল ফাইবারে IM/DD হিসেবে ব্যাপক ব্যবহৃত!), কিন্তু নয়েজ ও ফেডিংয়ে সবচেয়ে দুর্বল (Coherent BER = Q(√(E_b/N_0)) — BPSK থেকে **3 dB খারাপ**!)।',
          'BFSK (Binary Frequency Shift Keying): ‘1’ = f_1, ‘0’ = f_2 (পারস্পরিক অর্থোগোনাল হতে কোহেরেন্টে Δf_min = [[1|2 T_b]], নন-কোহেরেন্টে [[1|T_b]])। ব্যান্ডউইথ: **BW_BFSK = |f_1 − f_2| + 2 R_b = 2 Δf + 2 R_b**। কনস্ট্যান্ট এনভেলপ বলে নন-লিনিয়ার Class-C অ্যামপ্লিফায়ারে দক্ষ। Coherent BER = Q(√(E_b/N_0))।',
          'BPSK (Binary Phase Shift Keying): ‘1’ = 0° (+A cos ω_c t), ‘0’ = 180° (−A cos ω_c t) — Antipodal Signaling! ব্যান্ডউইথ **BW_BPSK = 2 R_b** (পাসব্যান্ডে; RC-এ (1+α)R_b)। বাইনারি মডুলেশনের মধ্যে **সর্বোচ্চ নয়েজ ইমিউনিটি** ও ন্যূনতম BER = Q(√(2 E_b/N_0))। কিন্তু রিসিভারে Costas Loop সিঙ্ক আবশ্যক ও 180° Phase Ambiguity হতে পারে।',
          'DPSK (Differential PSK): বিটগুলো পরম ফেজে নয় বরং **পূর্ববর্তী বিটের সাপেক্ষে ফেজ পরিবর্তনে** (যেমন ‘0’ = 180° শিফট, ‘1’ = অপরিবর্তিত) এনকোড করা হয়। ফলে রিসিভারে জটিল ক্যারিয়ার রিকভারি (LO) লাগে না (Non-coherent differential detector)! ত্রুটি প্রায়ই জোড়ায় ঘটে; BER = [[1|2]] e^(−E_b/N_0) (উচ্চ SNR-এ BPSK-এর মাত্র ~0.5–1 dB খারাপ)।',
          'কোহেরেন্ট বনাম নন-কোহেরেন্ট তুলনা: কোহেরেন্ট (BPSK/BFSK) রিসিভারে ফেজ-লকড ক্যারিয়ার লাগে বলে জটিল, কিন্তু নয়েজ পারফরম্যান্স 1–3 dB ভালো। নন-কোহেরেন্ট (ASK এনভেলপ, FSK এনভেলপ, DPSK) সরল ও সস্তা।'
        ]
      },
      {
        heading: 'M-ary Modulation: QPSK, OQPSK, 8-PSK, 16-QAM & 64-QAM Constellations',
        body: 'সীমিত বেতার ব্যান্ডউইথে ডেটা রেট বাড়াতে একাধিক বিট (k = log₂ M) একসাথে একটি সিম্বলে গ্রুপ করে পাঠানো হয় — একেই M-ary মডুলেশন বলে।',
        diagram: 'fig-cc-digital-constellation',
        bullets: [
          'Symbol Rate (Baud Rate) বনাম Bit Rate: M-ary স্কিমে প্রতিটি সিম্বল k = **log₂(M)** বিট বহন করে। তাই **R_s = [[R_b|log₂ M]]** (baud)। পাসব্যান্ড ব্যান্ডউইথ **BW ≈ R_s (1 + α) = [[R_b (1 + α)|log₂ M]]** — অর্থাৎ M বাড়ালে ব্যান্ডউইথ কমে ও **Spectral Efficiency η = [[R_b|BW]] = log₂(M)** bits/s/Hz বাড়ে!',
          'QPSK (Quadrature PSK, M = 4): ২টি অর্থোগোনাল ক্যারিয়ার (I = cos ω_c t ও Q = sin ω_c t) ব্যবহার করে **2 bits/symbol** পাঠায় (ফেজ 45°, 135°, 225°, 315°)। BPSK-এর **অর্ধেক ব্যান্ডউইথে** (BW = R_b) **একই BER** দেয়! Gray Coding ব্যবহার করলে পাশের সিম্বলে ভুল হলে মাত্র ১টি বিট ভুল হয়।',
          'OQPSK (Offset QPSK) ও π/4-QPSK: সাধারণ QPSK-এ একই সাথে I ও Q বদলালে **180° ফেজ জাম্প** হয় (এনভেলপ শূন্যে নামে, নন-লিনিয়ার অ্যামপ্লিফায়ারে স্পেকট্রাল রিগ্রোথ ঘটে!)। OQPSK-তে Q-চ্যানেল T_b পরিমাণ (অর্ধেক সিম্বল) বিলম্বিত করে সর্বোচ্চ ফেজ জাম্প **90°**-এ সীমাবদ্ধ রাখা হয় (মনে রাখো: GSM-এ **GMSK** কনস্ট্যান্ট এনভেলপ!)।',
          'M-ary PSK (8-PSK, 16-PSK): সব কনস্ট্যান্টলেশন পয়েন্ট একই বৃত্তে থাকে। ফলে কনস্ট্যান্ট এনভেলপ সুবিধা থাকলেও M > 8 হলে পয়েন্টগুলো খুব কাছাকাছি চলে আসে (ন্যূনতম দূরত্ব d_min = 2√E_s sin([[π|M]])) — তাই BER দ্রুত খারাপ হয় ও প্রচুর E_b/N_0 বাড়াতে হয়!',
          'M-ary QAM (16-QAM, 64-QAM, 256-QAM): অ্যামপ্লিটিউড ও ফেজ **উভয়ই** একসাথে পরিবর্তন করে বর্গাকার গ্রিডে পয়েন্ট সাজানো হয় (যেমন: 16-QAM = **4 bits/sym**, 64-QAM = **6 bits/sym**, 256-QAM = **8 bits/sym**)। একই M-এ PSK-এর চেয়ে QAM-এর কনস্ট্যান্টলেশন পয়েন্টগুলোর দূরত্ব অনেক বেশি — তাই **16-QAM, 16-PSK-এর চেয়ে প্রায় 4 dB বেশি পাওয়ার দক্ষ**! (4G/5G/Wi-Fi-এ ব্যবহৃত; তবে উচ্চ PAPR-এর জন্য লিনিয়ার PA লাগে।)'
        ]
      },
      {
        heading: 'Multiplexing (FDM/TDM/WDM), T1/E1 Hierarchy & Multiple Access (FDMA/TDMA/CDMA/OFDM)',
        body: 'একটি ভৌত চ্যানেল (ফাইবার, কো-এক্স বা বেতার স্পেকট্রাম) শত-হাজার গ্রাহকের মধ্যে দক্ষতার সাথে ভাগ করে নেওয়ার প্রযুক্তি হলো Multiplexing ও Multiple Access।',
        bullets: [
          'FDM, TDM ও WDM: **FDM** (অ্যানালগ, ব্যান্ডউইথকে ফ্রিকোয়েন্সি স্লট + Guard Band-এ ভাগ করে); **TDM** (ডিজিটাল, সময়কে টাইম স্লট + Sync Bit-এ ভাগ করে — Synchronous TDM-এ স্লট স্থির, Statistical TDM-এ ডাইনামিক); **WDM / DWDM** (অপটিক্যাল ফাইবারে ভিন্ন ভিন্ন তরঙ্গদৈর্ঘ্যের λ লেজার পাঠিয়ে Tbps ক্যাপাসিটি দেয়!)।',
          'T1 (North America) ও E1 (Europe/Bangladesh/BTCL) ডিজিটাল হায়ারার্কি: **T1 (DS1):** 24 ভয়েস চ্যানেল × 8 বিট + 1 ফ্রেমিং বিট = 193 bits/frame × 8000 frames/s = **1.544 Mbps** (μ-law)। **E1:** 32 টাইম স্লট (30 ভয়েস + TS0 Sync + TS16 Signaling) × 8 বিট = 256 bits/frame × 8000 frames/s = **2.048 Mbps** (A-law)।',
          'FDMA ও TDMA: FDMA-তে প্রতি গ্রাহক আলাদা ফ্রিকোয়েন্সি চ্যানেল পায় (1G AMPS)। TDMA-তে একই ফ্রিকোয়েন্সিতে প্রতি গ্রাহক আলাদা টাইম স্লট পায় (2G GSM: 8 স্লট/ক্যারিয়ার, 200 kHz চ্যানেল)।',
          'CDMA (Code Division Multiple Access — DSSS): সব গ্রাহক **একই সময়ে একই ব্যান্ডউইথে** অনন্য অর্থোগোনাল **PN Spreading Code** (Walsh code) নিয়ে ট্রান্সমিট করে! চিপ রেট R_c = 1/T_c, বিট রেট R_b = 1/T_b। **Processing Gain G_p = [[B_ss|R_b]] = [[R_c|R_b]] = [[T_b|T_c]]** (dB-তে 10 log₁₀ G_p)। ন্যারোব্যান্ড জ্যামিং ও ইন্টারফেয়ারেন্স G_p গুণে দমন হয়! (IS-95: R_c = 1.2288 Mcps, 3G UMTS: 3.84 Mcps)।',
          'OFDM (Orthogonal Frequency Division Multiplexing — 4G/5G/Wi-Fi): একটি উচ্চ-গতির চ্যানেলকে N টি সরু **অর্থোগোনাল সাব-ক্যারিয়ারে** ভাগ করা হয় যেখানে স্পেসিং **Δf = [[1|T_u]]** (ফ্রিকোয়েন্সি ডোমেইনে sinc পিকগুলো অন্য সাব-ক্যারিয়ারের শূন্যস্থানে পড়ে — কোনো Guard Band লাগে না!)। IFFT (TX) ও FFT (RX) দিয়ে ডিজিটালি বাস্তবায়িত হয়।',
          'Cyclic Prefix (CP) ও PAPR সমস্যা: মাল্টিপাথ ডিলে স্প্রেড τ_max-এর চেয়ে বড় দৈর্ঘ্যের **Cyclic Prefix (T_cp ≥ τ_max)** প্রতিটি OFDM সিম্বলের শুরুতে কপি করে দিলে **ISI ও ICI সম্পূর্ণ দূর হয়**! মোট সিম্বল সময় T_sym = T_u + T_cp। তবে OFDM-এর প্রধান অসুবিধা হলো উচ্চ **PAPR** (Peak-to-Average Power Ratio) ও ফ্রিকোয়েন্সি অফসেট সংবেদনশীলতা।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Baseband Line Coding Schemes Complete Comparison',
        headers: ['Line Code', 'Voltage Levels', 'DC Component', 'Clock Sync', 'Bandwidth (Null)', 'Error Detection', 'Primary Use'],
        rows: [
          ['Unipolar NRZ', '2 (0, +V)', 'High (Bad)', 'Poor', 'R_b', 'None', 'Short-distance TTL/CMOS'],
          ['Unipolar RZ', '2 (0, +V)', 'Present', 'Good (on 1s)', '2 R_b', 'None', 'Rarely used today'],
          ['Polar NRZ-L', '2 (−V, +V)', 'Zero (balanced)', 'Poor (long runs)', 'R_b (3 dB better)', 'None', 'RS-232 / Internal logic'],
          ['Polar NRZ-I', '2 (−V, +V)', 'Zero (balanced)', 'Moderate (on 1s)', 'R_b', 'None', 'USB (with bit stuffing)'],
          ['Polar RZ', '3 (−V, 0, +V)', 'Zero (balanced)', 'Excellent', '2 R_b', 'None', 'Special telemetry'],
          ['Bipolar AMI', '3 (−V, 0, +V)', 'Zero ALWAYS', 'Poor (long 0s)', 'R_b / 2 (Min!)', 'Built-in (violation)', 'T1/E1 (with B8ZS/HDB3)'],
          ['Manchester', '2 (−V, +V)', 'Zero ALWAYS', 'Excellent (Self)', '2 R_b', 'Built-in (no mid-edge)', 'IEEE 802.3 Ethernet (10M)'],
          ['Diff. Manchester', '2 (−V, +V)', 'Zero ALWAYS', 'Excellent (Self)', '2 R_b', 'Polarity-insensitive!', 'Token Ring (IEEE 802.5)'],
          ['HDB3 / B8ZS', '3 (−V, 0, +V)', 'Zero ALWAYS', 'Excellent', 'R_b / 2', 'Intentional violation', 'Commercial E1 / T1 trunks']
        ]
      },
      {
        title: 'Table 3.2: Digital Bandpass Modulation Schemes Comparison (ASK, FSK, PSK, QPSK, QAM)',
        headers: ['Scheme', 'Bits/Sym (k)', 'Min Passband BW (α=0)', 'Spectral Eff. (b/s/Hz)', 'Envelope', 'Coherent BER Formula', 'E_b/N_0 at 10⁻⁵ BER'],
        rows: [
          ['ASK / OOK', '1', 'R_b (Null: 2 R_b)', '1.0 (0.5 null)', 'Non-constant', 'Q(√(E_b / N_0))', '12.6 dB'],
          ['Coherent BFSK', '1', 'R_b + Δf (Null: 2R_b+2Δf)', '≤ 0.5', 'Constant', 'Q(√(E_b / N_0))', '12.6 dB'],
          ['Non-coh. BFSK', '1', '2 R_b (min Δf=R_b)', '≤ 0.5', 'Constant', '(1/2) e^(−E_b / 2N_0)', '13.4 dB'],
          ['BPSK', '1', 'R_b (Null: 2 R_b)', '1.0 (0.5 null)', 'Constant', 'Q(√(2 E_b / N_0))', '9.6 dB (Best binary!)'],
          ['DPSK', '1', 'R_b (Null: 2 R_b)', '1.0', 'Constant', '(1/2) e^(−E_b / N_0)', '10.3 dB'],
          ['QPSK (4-PSK)', '2', 'R_b / 2 (Null: R_b)', '2.0', 'Constant (180° jump)', 'Q(√(2 E_b / N_0))', '9.6 dB (2× BW eff!)'],
          ['8-PSK', '3', 'R_b / 3', '3.0', 'Constant', '≈ (2/3) Q(√(6 E_b/N_0) sin π/8)', '13.0 dB'],
          ['16-QAM', '4', 'R_b / 4', '4.0', 'Non-constant', '≈ (3/4) Q(√(0.8 E_b / N_0))', '13.4 dB (vs 17.5 16-PSK)'],
          ['64-QAM', '6', 'R_b / 6', '6.0', 'Non-constant', '≈ (7/12) Q(√(0.286 E_b/N_0))', '17.8 dB (Wi-Fi / 4G/5G)']
        ]
      },
      {
        title: 'Table 3.3: Multiplexing Standards (T1/E1/WDM) & Multiple Access Technologies (FDMA/TDMA/CDMA/OFDM)',
        headers: ['Technology', 'Resource Divided', 'Bit Rate / Key Spec', 'Guard / Overhead', 'Main Advantage', 'Main Limitation'],
        rows: [
          ['FDM', 'Frequency Spectrum', 'Analog carrier slots', 'Guard bands (Hz)', 'Simple analog hardware', 'Intermodulation, BW waste'],
          ['Synchronous TDM', 'Time Slots', 'Fixed round-robin', 'Sync / Framing bit', 'Deterministic delay', 'Empty slots wasted'],
          ['Statistical TDM', 'Time Slots (Dynamic)', 'On-demand allocation', 'Address header', 'High link utilization', 'Variable delay / buffering'],
          ['WDM / DWDM', 'Optical Wavelength λ', '10G–100G+ per λ (Tbps)', '0.4–0.8 nm spacing', 'Massive fiber capacity', 'Expensive optical filters'],
          ['T1 (DS1, US/JP)', '24 × 64 kbps + 1 bit', '1.544 Mbps (193 b/frame)', '8 kHz × 1 sync bit', 'μ-law North American std', '8 fewer voice ch than E1'],
          ['E1 (ITU/BD/BTCL)', '32 × 64 kbps (30 voice)', '2.048 Mbps (256 b/frame)', 'TS0 Sync, TS16 Signal', 'A-law international/BD std', 'Fixed 64k voice granularity'],
          ['FDMA / TDMA', 'Freq / Time (Users)', 'GSM: 200 kHz, 8 slots', 'Guard band / Guard time', 'Simple BS scheduling', 'Hard capacity limit'],
          ['CDMA (DSSS)', 'Orthogonal PN Code', 'G_p = R_c / R_b = B_ss / R_b', 'Power control critical', 'Soft capacity, anti-jam', 'Near-Far problem!'],
          ['OFDM (4G/5G/Wi-Fi)', 'Orthogonal Subcarriers', 'Δf = 1/T_u, IFFT/FFT', 'Cyclic Prefix T_cp ≥ τ_max', 'Eliminates multipath ISI', 'High PAPR, CFO sensitive']
        ]
      }
    ],
    formulas: [
      'Matched Filter Optimum Response & SNR: h(t) = k s(T_b − t)  |  SNR_max = [[2 E_b|N_0]]  (Independent of pulse shape!)',
      'Bit Error Probability (BER): BER_BPSK = BER_QPSK = Q(√([[2 E_b|N_0]]))  |  BER_ASK = BER_BFSK(coh) = Q(√([[E_b|N_0]]))',
      'Nyquist & Raised Cosine Bandwidth: BW_baseband = [[R_s (1 + α)|2]]  |  BW_passband = R_s (1 + α)  (0 ≤ α ≤ 1)',
      'M-ary Symbol Rate & Spectral Efficiency: R_s = [[R_b|log₂ M]]  |  η = [[R_b|BW]] = [[log₂ M|1 + α]] bits/s/Hz',
      'BFSK Minimum Tone Spacing & Bandwidth: Δf_coh = [[R_b|2]],  Δf_noncoh = R_b  |  BW_BFSK = 2 Δf + 2 R_b',
      'M-PSK Constellation Minimum Distance: d_min = 2 √E_s sin([[π|M]])  |  E_s = E_b log₂(M)',
      'T1 & E1 TDM Bit Rates: T1 = 8000 × (24 × 8 + 1) = 1.544 Mbps  |  E1 = 8000 × (32 × 8) = 2.048 Mbps',
      'CDMA Processing Gain & Capacity: G_p = [[B_ss|R_b]] = [[R_c|R_b]]  |  G_p(dB) = 10 log₁₀(G_p)  |  [[E_b|N_0]] = [[G_p|K − 1]]',
      'OFDM Subcarrier Spacing & Symbol Time: Δf = [[1|T_u]]  |  T_sym = T_u + T_cp  |  T_cp ≥ τ_max (delay spread)',
      'OFDM Raw Bit Rate (N_d data subcarriers): R_b = [[N_d × log₂(M) × code_rate|T_u + T_cp]] bps'
    ],
    workedExamples: [
      {
        title: 'Example 3.1: Matched Filter Output SNR & Raised Cosine Bandwidth',
        problem: 'A binary polar NRZ system transmits rectangular pulses of amplitude ±5 mV and bit duration T_b = 1 μs over an AWGN channel with two-sided noise PSD N_0/2 = 2 × 10⁻¹⁵ W/Hz (across 1 Ω normalized load). Find (a) energy per bit E_b, (b) maximum Matched Filter output SNR (linear & dB), and (c) passband bandwidth required if BPSK uses a Raised Cosine filter with roll-off α = 0.25.',
        steps: `Given Data:
Pulse amplitude, A = 5 mV = 5 × 10⁻³ V (R = 1 Ω normalized)
Bit duration, T_b = 1 μs = 10⁻⁶ s ⇒ Bit rate R_b = [[1|T_b]] = 1 Mbps
Two-sided noise PSD: [[N_0|2]] = 2 × 10⁻¹⁵ W/Hz ⇒ N_0 = 4 × 10⁻¹⁵ W/Hz
Roll-off factor, α = 0.25

Step 1 (Energy per bit E_b):
E_b = A² T_b = (5 × 10⁻³)² × 10⁻⁶ = 25 × 10⁻⁶ × 10⁻⁶ = ==2.5 × 10⁻¹¹ J==

Step 2 (Maximum Matched Filter SNR):
Formula: SNR_max = [[2 E_b|N_0]]
SNR_max = [[2 × 2.5 × 10⁻¹¹|4 × 10⁻¹⁵]] = [[5 × 10⁻¹¹|4 × 10⁻¹⁵]] = ==12,500==
(অ্যালাট চেক: এখানে 2.5×10⁻¹¹ / 4×10⁻¹⁵ = 6250 ⇒ ×2 = 12,500!)
SNR_max(dB) = 10 log₁₀(12,500) = ==40.97 dB==

Step 3 (Raised Cosine Passband Bandwidth):
For BPSK, R_s = R_b = 1 Mbaud
BW_BP = R_s (1 + α) = 1 × (1 + 0.25) = ==1.25 MHz==
(Baseband BW হতো [[R_b(1+α)|2]] = 625 kHz!)

Answer: E_b = ==2.5 × 10⁻¹¹ J==, SNR_max = ==12,500 (40.97 dB)==, Passband BW = ==1.25 MHz==`,
        shortcut: 'সবচেয়ে প্রিয় ফাঁদ: প্রশ্নে "Two-sided PSD N_0/2" দেওয়া থাকলে অবশ্যই ২ দিয়ে গুণ করে N_0 বের করবে! আর "Baseband" চাইলে R_s(1+α)/2, "Passband" চাইলে R_s(1+α)।'
      },
      {
        title: 'Example 3.2: BFSK vs BPSK vs QPSK Bandwidth & Tone Spacing Comparison',
        problem: 'A digital link transmits data at R_b = 100 kbps. Calculate the required transmission bandwidth for: (a) coherent BFSK with minimum orthogonal spacing, (b) non-coherent BFSK with mark = 1.2 MHz and space = 1.0 MHz, (c) BPSK (null-to-null and RC α = 0.4), and (d) QPSK (null-to-null and RC α = 0.4).',
        steps: `Given Data:
Bit rate, R_b = 100 kbps

Step 1 (Coherent BFSK — minimum orthogonal tone spacing):
Δf_min = [[R_b|2]] = 50 kHz ⇒ Null-to-null BW = Δf_min + 2 R_b = 50 + 200 = ==250 kHz==
(আদর্শ Nyquist অনুযায়ী BW_min = 2 Δf_min + R_b = 150–200 kHz; null-to-null মান 250 kHz!)

Step 2 (Non-coherent BFSK with f_1 = 1.2 MHz, f_2 = 1.0 MHz):
|f_1 − f_2| = 1.2 − 1.0 = 0.2 MHz = 200 kHz
BW = |f_1 − f_2| + 2 R_b = 200 + 2(100) = ==400 kHz==

Step 3 (BPSK — R_s = 100 kbaud):
Null-to-null BW = 2 R_b = ==200 kHz==
Raised Cosine (α = 0.4) Passband BW = R_s (1 + α) = 100 × 1.4 = ==140 kHz==

Step 4 (QPSK — 2 bits/sym, R_s = R_b/2 = 50 kbaud):
Null-to-null BW = 2 R_s = R_b = ==100 kHz== (BPSK-এর ঠিক অর্ধেক!)
Raised Cosine (α = 0.4) Passband BW = R_s (1 + α) = 50 × 1.4 = ==70 kHz==

Answer: (a) ==250 kHz==, (b) ==400 kHz==, (c) ==200 kHz / 140 kHz==, (d) ==100 kHz / 70 kHz==`,
        shortcut: 'স্বর্ণনিয়ম: একই R_b-এ Null-to-Null ব্যান্ডউইথ → BPSK = 2 R_b, QPSK = R_b, 8-PSK = 2 R_b/3, 16-QAM = R_b/2! RC α দিয়ে দিলে প্রতিটিকে (1+α)/2 দিয়ে গুণ করো!'
      },
      {
        title: 'Example 3.3: M-ary PSK vs 16-QAM Symbol Rate, Spectral Efficiency & Distance Ratio',
        problem: 'A microwave radio link has an available passband channel bandwidth of BW = 20 MHz and uses Raised Cosine pulse shaping with roll-off factor α = 0.25. (a) Find the maximum symbol rate R_s. (b) Determine the achievable bit rate R_b and spectral efficiency (bits/s/Hz) for QPSK, 8-PSK, 16-QAM, and 64-QAM. (c) Compare the minimum Euclidean distance d_min of 16-PSK versus 16-QAM for identical average symbol energy E_s.',
        diagram: 'fig-cc-digital-constellation',
        steps: `Given Data:
Passband BW = 20 MHz, Roll-off factor α = 0.25

Step 1 (Maximum Symbol Rate R_s):
Formula: BW = R_s (1 + α)
R_s = [[BW|1 + α]] = [[20 MHz|1 + 0.25]] = [[20|1.25]] = ==16 Mbaud== (16 Msymbols/s)

Step 2 (Bit Rate R_b = R_s × log₂ M & Spectral Efficiency η = R_b/BW):
• QPSK (M=4, k=2): R_b = 16 × 2 = ==32 Mbps== | η = [[32|20]] = ==1.60 bps/Hz==
• 8-PSK (M=8, k=3): R_b = 16 × 3 = ==48 Mbps== | η = [[48|20]] = ==2.40 bps/Hz==
• 16-QAM (M=16, k=4): R_b = 16 × 4 = ==64 Mbps== | η = [[64|20]] = ==3.20 bps/Hz==
• 64-QAM (M=64, k=6): R_b = 16 × 6 = ==96 Mbps== | η = [[96|20]] = ==4.80 bps/Hz==

Step 3 (16-PSK বনাম 16-QAM Minimum Distance Comparison at equal E_s):
• 16-PSK: d_min = 2 √E_s sin([[π|16]]) = 2 √E_s × 0.1951 = 0.3902 √E_s
• Square 16-QAM (points ±d/2, ±3d/2): Avg E_s = 2 × [[(d/2)² + (3d/2)²|2]] = 2.5 d² ⇒ d_min = √([[E_s|2.5]]) = 0.6325 √E_s
Power Gain Ratio: ([[d_QAM|d_PSK]])² = ([[0.6325|0.3902]])² = 1.621² = 2.628
In dB: 10 log₁₀(2.628) = ==+4.20 dB== (16-QAM 16-PSK-এর চেয়ে 4.2 dB কম পাওয়ারে একই BER দেয়!)

Answer: R_s = ==16 Mbaud==; R_b: QPSK = ==32 Mbps==, 8-PSK = ==48 Mbps==, 16-QAM = ==64 Mbps==, 64-QAM = ==96 Mbps==; 16-QAM gain = ==+4.20 dB==`,
        shortcut: '16-QAM-এ একই শক্তির জন্য 16-PSK-এর চেয়ে ~4.2 dB সুবিধা পাওয়া যায় — তাই আধুনিক 4G/5G/Wi-Fi কখনোই 16-PSK বা 64-PSK ব্যবহার করে না, সর্বদা QAM ব্যবহার করে!'
      },
      {
        title: 'Example 3.4: TDM Frame Rate, T1 & E1 Standard Bit Rates & Custom Multiplexer',
        problem: 'Part (A): Verify the exact bit rates of North American T1 and ITU-T/BTCL E1 PCM hierarchies. Part (B): Four analog signals — three band-limited to 2 kHz and one band-limited to 6 kHz — are sampled at their exact Nyquist rates, encoded into 8-bit PCM, and synchronously time-division multiplexed with 2 framing bits per frame. Find the minimum commutator speed, bits per frame, and output bit rate.',
        steps: `Part (A) — T1 & E1 Exact Bit Rates:
• T1 (DS1): f_s = 8000 Hz, 24 channels × 8 bits + 1 framing bit = 193 bits/frame
  R_b(T1) = 8000 × 193 = ==1,544,000 bps (1.544 Mbps)==
• E1 (BTCL / ITU-T): f_s = 8000 Hz, 32 time slots (30 voice + TS0 + TS16) × 8 bits = 256 bits/frame
  R_b(E1) = 8000 × 256 = ==2,048,000 bps (2.048 Mbps)==

Part (B) — Custom 4-Channel Synchronous TDM:
Nyquist Rates:
• Channels 1, 2, 3 (each 2 kHz): f_s = 2 × 2 = 4 kHz each (total 3 × 4 = 12k samples/s)
• Channel 4 (6 kHz): f_s = 2 × 6 = 12 kHz (12k samples/s)

Step 1 (Commutator Frame Rate — GCD of sampling rates):
Base frame rate, f_frame = GCD(4 kHz, 12 kHz) = ==4000 frames/sec==
প্রতি ফ্রেমে স্যাম্পল সংখ্যা: Ch1 = 1, Ch2 = 1, Ch3 = 1, Ch4 = [[12|4]] = 3 ⇒ মোট 6 স্যাম্পল/ফ্রেম!

Step 2 (Bits per Frame & Total Bit Rate):
Data bits/frame = 6 samples × 8 bits = 48 bits
Total bits/frame (with 2 framing bits) = 48 + 2 = ==50 bits/frame==
Output bit rate: R_b = 50 bits/frame × 4000 frames/s = ==200 kbps==
(যাচাই: (12k + 12k) × 8 + 2 × 4k = 192k + 8k = 200 kbps!)

Answer: (A) T1 = ==1.544 Mbps==, E1 = ==2.048 Mbps==; (B) f_frame = ==4000 frames/s==, ==50 bits/frame==, R_b = ==200 kbps==`,
        shortcut: 'Multi-rate TDM-এর দ্রুত সূত্র: মোট ডাটা রেট = Σ (f_si × n_i) + (framing_bits × GCD(f_si))। অঙ্কে সব চ্যানেলের স্যাম্পলিং রেট যোগ করলেই 90% কাজ শেষ!'
      },
      {
        title: 'Example 3.5: CDMA Processing Gain, User Capacity & OFDM Subcarrier / Cyclic Prefix Design',
        problem: 'Part (A): A DS-CDMA system transmits user data at R_b = 9.6 kbps using a chip rate of R_c = 1.2288 Mcps (IS-95 standard). Minimum required E_b/N_0 is 7 dB (≈ 5.0 linear). Find the Processing Gain G_p (linear & dB) and approximate maximum simultaneous users K (ignore thermal noise & voice activity). Part (B): An OFDM system operates with BW = 10 MHz, N = 64 total subcarriers (48 data subcarriers), 16-QAM, rate-3/4 coding, and cyclic prefix equal to 1/4 of useful symbol duration T_u. Find Δf, T_u, T_cp, total symbol duration T_sym, and net data bit rate.',
        steps: `Part (A) — DS-CDMA Processing Gain & Capacity:
R_b = 9.6 kbps, R_c = 1.2288 Mcps = 1228.8 kbps
G_p = [[R_c|R_b]] = [[1228.8|9.6]] = ==128==
G_p(dB) = 10 log₁₀(128) = ==21.07 dB==

For interference-limited CDMA (with perfect power control):
[[E_b|N_0]] = [[G_p|K − 1]] ⇒ K − 1 = [[G_p|E_b / N_0]] = [[128|5.0]] = 25.6
K = 1 + 25.6 = 26.6 ⇒ সর্বোচ্চ পূর্ণসংখ্যা: K = ==26 users==

Part (B) — OFDM Parameters:
Subcarrier spacing: Δf = [[BW|N]] = [[10 MHz|64]] = ==156.25 kHz==
Useful symbol duration: T_u = [[1|Δf]] = [[1|156.25 kHz]] = ==6.4 μs==
Cyclic Prefix duration: T_cp = [[T_u|4]] = [[6.4|4]] = ==1.6 μs==
Total OFDM symbol duration: T_sym = T_u + T_cp = 6.4 + 1.6 = ==8.0 μs==

Net coded data bits per OFDM symbol (48 data subcarriers, 16-QAM = 4 b/sym, code rate 3/4):
Bits/symbol = 48 × 4 × [[3|4]] = ==144 bits/symbol==
Net Data Bit Rate:
R_b = [[144 bits|8.0 μs]] = ==18.0 Mbps==

Answer: (A) G_p = ==128 (21.07 dB)==, K_max = ==26 users==; (B) Δf = ==156.25 kHz==, T_u = ==6.4 μs==, T_cp = ==1.6 μs==, T_sym = ==8.0 μs==, R_b = ==18.0 Mbps==`,
        shortcut: 'OFDM মনে রাখার সোনালি সূত্র: T_u = N / BW (কোনো ব্যান্ড-গ্যাপ নেই!) এবং T_sym = T_u + T_cp। আর CDMA-তে K ≤ 1 + G_p / (E_b/N_0) (floor করো!)।'
      }
    ],
    setterTraps: [
      'Matched Filter পালসের আকার ফাঁদ: "আয়তাকার পালসের বদলে ত্রিভুজাকার বা সাইন পালস ব্যবহার করলে Matched Filter-এর SNR_max কত গুণ বদলাবে?" উত্তর: শূন্য পরিবর্তন — SNR_max = 2 E_b / N_0 কেবল মোট শক্তির (E_b) ওপর নির্ভর করে!',
      'Two-Sided বনাম One-Sided Noise PSD ফাঁদ: অঙ্কে N_0/2 দেওয়া থাকলে ২ দিয়ে গুণ করে N_0 বের করবে; নতুবা SNR ঠিক দ্বিগুণ বা অর্ধেক ভুল হয়ে যাবে!',
      'Manchester বনাম Bipolar AMI ব্যান্ডউইথ ফাঁদ: Manchester-এর ক্লক সিঙ্ক নিখুঁত কিন্তু ব্যান্ডউইথ দ্বিগুণ (2 R_b); অন্যদিকে Bipolar AMI-এর ব্যান্ডউইথ সর্বনিম্ন (R_b/2) কিন্তু দীর্ঘ ‘0’ স্ট্রিংয়ে সিঙ্ক হারায়!',
      'QPSK বনাম BPSK BER ফাঁদ: QPSK-তে দ্বিগুণ ডেটা রেট যায় বলে অনেকে ভাবে BER খারাপ হবে — ভুল! একই E_b/N_0-তে QPSK এবং BPSK-এর BER সমীকরণ হুবহু একই: Q(√(2 E_b / N_0))!',
      '16-QAM বনাম 16-PSK ফাঁদ: একই ব্যান্ডউইথে ও একই M = 16-এ, QAM-এর গড় শক্তি অনেক দক্ষ (প্রায় 4.2 dB বেশি পাওয়ার দক্ষ!) — শুধু PSK-এর মতো কনস্ট্যান্ট এনভেলপ নেই।',
      'T1 বনাম E1 ফ্রেমিং ফাঁদ: T1-এ 24 চ্যানেল + 1 sync bit (193 bits → 1.544 Mbps), কিন্তু E1-এ 32 টাইম স্লটের মধ্যে 30 ভয়েস + TS0 (sync) + TS16 (signaling) = 256 bits → 2.048 Mbps (কোনো অতিরিক্ত 1 বিট নেই!)।'
    ],
    uncommonFramework: 'ডিজিটাল মডুলেশন বা মাল্টিপ্লেক্সিংয়ের যেকোনো অঙ্ক ৩-ধাপে সমাধান করো: (১) Bit Rate (R_b) ও Symbol Rate (R_s = R_b / log₂ M) আলাদা করো — সর্বদা R_s দিয়ে ব্যান্ডউইথ BW = R_s(1 + α) বের করো; (২) Noise ও SNR-এ নিশ্চিত করো মানটি E_b/N_0 নাকি E_s/N_0 (E_s = E_b log₂ M) এবং PSD single-sided (N_0) নাকি double-sided (N_0/2); (৩) TDM/CDMA/OFDM-এ ওভারহেড (ফ্রেমিং বিট, TS0/TS16, Cyclic Prefix T_cp) বাদ দিতে বা যোগ করতে ভুলবে না!',
    mcqs: [
      {
        q: 'Which baseband line coding technique guarantees zero DC component, built-in self-clocking at every bit interval, and is used in IEEE 802.3 Ethernet (10BASE-T)?',
        options: ['Manchester coding', 'Unipolar NRZ', 'Polar NRZ-L', 'Bipolar AMI'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: '==Manchester coding==-এ প্রতিটি বিটের মাঝখানে বাধ্যতামূলক ট্রানজিশন থাকে বলে Zero DC ও নিখুঁত Self-Clocking পাওয়া যায় (IEEE 802.3 Ethernet-এ ব্যবহৃত)।'
      },
      {
        q: 'Which line coding scheme requires the minimum bandwidth (R_b / 2) and provides inherent single-error detection via polarity violation?',
        options: ['Bipolar AMI', 'Manchester', 'Polar RZ', 'Unipolar NRZ'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '==Bipolar AMI==-এ ‘1’ গুলো পর্যায়ক্রমে +V ও −V হয়; তাই DC = 0, ব্যান্ডউইথ = ==R_b/2== এবং পরপর দুটি একই পোলারিটির ‘1’ এলে ত্রুটি ধরা পড়ে।'
      },
      {
        q: 'For an input pulse s(t) spanning 0 ≤ t ≤ T_b corrupted by AWGN, the impulse response of the optimum Matched Filter is:',
        options: ['h(t) = k s(T_b − t)', 'h(t) = k s(t + T_b)', 'h(t) = k s²(t)', 'h(t) = k / s(t)'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Matched Filter-এর ইমপালস রেসপন্স মূল পালসের time-reversed ও T_b-shifted রূপ: h(t) = ==k s(T_b − t)==।'
      },
      {
        q: 'The maximum signal-to-noise ratio (SNR_max) at the output of a Matched Filter depends on:',
        options: ['Only the ratio of signal energy E_b to noise PSD N_0', 'The exact pulse shape only', 'The carrier frequency only', 'The bandwidth B alone'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'SNR_max = ==[[2 E_b|N_0]]== — এটি পালসের আকারের ওপর নির্ভর করে না, কেবল ==E_b ও N_0-এর অনুপাতের== ওপর নির্ভর করে!'
      },
      {
        q: 'What is the baseband bandwidth of a Raised Cosine filter carrying symbol rate R_s = 1 Mbps with roll-off factor α = 0.5?',
        options: ['750 kHz', '1.5 MHz', '500 kHz', '1.0 MHz'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Baseband RC BW = [[R_s (1 + α)|2]] = [[1 × (1 + 0.5)|2]] = [[1.5|2]] = ==0.75 MHz (750 kHz)==\n(পাসব্যান্ড হলে 1.5 MHz হতো!)'
      },
      {
        q: 'In an Eye Diagram observed on an oscilloscope, the vertical eye opening directly indicates:',
        options: ['Noise margin against ISI and additive noise', 'Timing jitter tolerance', 'Exact carrier frequency', 'Bit rate in Mbps'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Eye Diagram-এর উল্লম্ব খোলা অংশ (Vertical Opening) ==Noise margin== নির্দেশ করে, আর অনুভূমিক অংশ Timing jitter সহনশীলতা নির্দেশ করে।'
      },
      {
        q: 'Which binary digital modulation technique offers the best BER performance (lowest E_b/N_0 requirement) in an AWGN channel?',
        options: ['BPSK', 'ASK (OOK)', 'Coherent BFSK', 'Non-coherent BFSK'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: '==BPSK== হলো Antipodal signaling — BER = Q(√(2 E_b/N_0)), যা ASK ও Coherent BFSK-এর তুলনায় **3 dB বেশি পাওয়ার দক্ষ**।'
      },
      {
        q: 'For the same bit error probability (BER) over AWGN, how does QPSK compare to BPSK in bandwidth and required E_b/N_0?',
        options: ['Half the bandwidth, same E_b/N_0', 'Double the bandwidth, 3 dB less E_b/N_0', 'Same bandwidth, 3 dB more E_b/N_0', 'Half the bandwidth, 6 dB more E_b/N_0'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'QPSK প্রতি সিম্বলে ২ বিট পাঠায় বলে ব্যান্ডউইথ ==অর্ধেক== লাগে; কিন্তু I ও Q অর্থোগোনাল হওয়ায় একই E_b/N_0-তে BER হুবহু ==BPSK-এর সমান== থাকে!'
      },
      {
        q: 'The primary advantage of Offset QPSK (OQPSK) over conventional QPSK is:',
        options: ['Maximum phase transition is limited to ±90° (avoiding 180° envelope zero-crossings)', 'It doubles the bit rate', 'It requires half the bandwidth', 'It needs no local oscillator'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'OQPSK-তে Q-চ্যানেল অর্ধ-সিম্বল বিলম্বিত হওয়ায় I ও Q একসাথে বদলায় না, ফলে সর্বোচ্চ ফেজ জাম্প ==±90°==-এ সীমাবদ্ধ থাকে।'
      },
      {
        q: 'The primary advantage of DPSK (Differential PSK) over coherent BPSK is that DPSK:',
        options: ['Eliminates the need for coherent carrier phase recovery at the receiver', 'Uses half the bandwidth of QPSK', 'Has 3 dB better BER than BPSK', 'Is immune to multipath fading'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '==DPSK==-এ বিট ফেজ পার্থক্যে এনকোড থাকে বলে রিসিভারে জটিল ক্যারিয়ার রিকভারি (Costas Loop) লাগে না।'
      },
      {
        q: 'What is the minimum frequency spacing Δf between the two tones of a coherent orthogonal BFSK system operating at bit rate R_b?',
        options: ['R_b / 2', 'R_b', '2 R_b', 'R_b / 4'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Coherent orthogonal BFSK: Δf_min = [[1|2 T_b]] = ==R_b / 2== (নন-কোহেরেন্ট BFSK হলে Δf_min = R_b)।'
      },
      {
        q: 'How many bits per symbol are transmitted by 16-QAM and 64-QAM respectively?',
        options: ['4 bits/symbol and 6 bits/symbol', '2 bits/symbol and 3 bits/symbol', '8 bits/symbol and 16 bits/symbol', '16 bits/symbol and 64 bits/symbol'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula: k = log₂(M)\n16-QAM: log₂(16) = ==4 bits/symbol==\n64-QAM: log₂(64) = ==6 bits/symbol=='
      },
      {
        q: 'Why is 16-QAM preferred over 16-PSK in modern LTE/5G and microwave links?',
        options: ['16-QAM has larger minimum distance between constellation points (≈ 4.2 dB power gain)', '16-QAM has a constant envelope', '16-QAM uses half the bandwidth of 16-PSK', '16-QAM works with envelope detectors'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'একই গড় শক্তিতে 16-QAM-এর কনস্ট্যান্টলেশন দূরত্ব বেশি হওয়ায় এটি 16-PSK-এর তুলনায় প্রায় ==4.2 dB বেশি পাওয়ার দক্ষ==।'
      },
      {
        q: 'In digital communications, Gray coding is applied to M-ary constellations (like QPSK/QAM) primarily to:',
        options: ['Ensure adjacent symbols differ by only 1 bit, minimizing BER for a given SER', 'Double the symbol rate', 'Eliminate the cyclic prefix', 'Remove DC bias'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '==Gray coding==-এ পাশাপাশি দুটি সিম্বলে মাত্র ১ বিট পার্থক্য থাকে, ফলে নয়েজের কারণে পাশের সিম্বলে গেলে BER ≈ SER / log₂(M) (ন্যূনতম) হয়!'
      },
      {
        q: 'The standard bit rates of North American T1 and European/ITU-T (BTCL) E1 PCM trunks are respectively:',
        options: ['1.544 Mbps and 2.048 Mbps', '2.048 Mbps and 1.544 Mbps', '1.024 Mbps and 2.048 Mbps', '1.544 Mbps and 3.088 Mbps'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'T1 (24 ch + 1 sync bit): 8000 × 193 = ==1.544 Mbps==\nE1 (32 time slots × 8 bits): 8000 × 256 = ==2.048 Mbps=='
      },
      {
        q: 'An E1 frame contains 32 time slots of 8 bits each. How many time slots carry actual user voice/data traffic?',
        options: ['30', '32', '24', '31'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'E1-এর ৩২টি স্লটের মধ্যে TS0 ব্যবহৃত হয় Framing/Sync-এ এবং TS16 ব্যবহৃত হয় Signaling-এ; বাকি ==30== টি স্লট ইউজার ভয়েস/ডেটা বহন করে।'
      },
      {
        q: 'In a Direct-Sequence CDMA system with chip rate R_c = 3.84 Mcps (UMTS) and data rate R_b = 15 kbps, the Processing Gain G_p is:',
        options: ['256 (24.08 dB)', '128 (21.07 dB)', '64 (18.06 dB)', '512 (27.09 dB)'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'G_p = [[R_c|R_b]] = [[3,840,000|15,000]] = ==256==\nG_p(dB) = 10 log₁₀(256) = ==24.08 dB=='
      },
      {
        q: 'The "Near-Far Problem" is a critical challenge in which multiple-access system, solved by strict fast power control?',
        options: ['CDMA', 'TDMA', 'FDMA', 'OFDMA'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: '==CDMA==-এ সব ইউজার একই ফ্রিকোয়েন্সিতে পাঠায়; টাওয়ারের কাছের মোবাইল শক্তিশালী সিগন্যাল পাঠালে দূরের ইউজার ডুবে যায় — একেই Near-Far Problem বলে।'
      },
      {
        q: 'In OFDM, the subcarrier spacing Δf for useful symbol duration T_u to maintain orthogonality is:',
        options: ['1 / T_u', '2 / T_u', '1 / (2 T_u)', '1 / (T_u + T_cp)'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'অর্থোগোনাল শর্ত অনুযায়ী প্রতিটি সাব-ক্যারিয়ারের স্পেসিং হতে হবে Δf = ==[[1|T_u]]== (যাতে অন্য সাব-ক্যারিয়ারের পিকে শূন্য থাকে)।'
      },
      {
        q: 'The primary purpose of prepending a Cyclic Prefix (CP) to every OFDM symbol is to:',
        options: ['Eliminate ISI and ICI caused by multipath delay spread', 'Increase transmit power by 3 dB', 'Replace error correction coding', 'Reduce the Peak-to-Average Power Ratio (PAPR)'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'মাল্টিপাথ ডিলে স্প্রেড τ_max ≤ T_cp হলে ==Cyclic Prefix== লিনিয়ার কনভোলিউশনকে সার্কুলার কনভোলিউশনে রূপান্তর করে ==ISI ও ICI সম্পূর্ণ দূর করে==।'
      }
    ],
    written: [
      {
        q: 'Derive the maximum output SNR of a Matched Filter, proving that SNR_max = 2 E_b / N_0 regardless of the input pulse shape. Draw the block diagram comparing Matched Filter and Correlator implementations.',
        marks: '10 Marks • BUET AE / BCS Technical EEE 200 Written',
        framework: '1. Signal y(T_b) = s_o(T_b) + n_o(T_b) | 2. Write SNR = |∫ S(f) H(f) e^(j2πfT_b) df|² / ((N_0/2) ∫ |H(f)|² df) | 3. Apply Cauchy-Schwarz inequality | 4. Prove H(f) = k S*(f) e^(−j2πfT_b) gives 2E_b/N_0.',
        modelAnswer: `Step 1 (System Model & Output SNR):
ইনপুট r(t) = s(t) + n(t), যেখানে n(t) AWGN (two-sided PSD = [[N_0|2]])।
t = T_b মুহূর্তে আউটপুট সিগন্যাল ও নয়েজ পাওয়ার:
s_o(T_b) = ∫ S(f) H(f) e^(j 2π f T_b) df
E[n_o²(t)] = [[N_0|2]] ∫ |H(f)|² df
অতএব:
(SNR)_out = [[∣∫ S(f) H(f) e^(j 2π f T_b) df∣²|(N_0 / 2) ∫ ∣H(f)∣² df]]

Step 2 (Applying Cauchy-Schwarz Inequality):
যেকোনো দুটি ফাংশনের জন্য ∣∫ A(f) B(f) df∣² ≤ (∫ ∣A(f)∣² df)(∫ ∣B(f)∣² df), যেখানে সমতা ঘটে যখন B(f) = k A*(f)।
এখানে A(f) = H(f) ও B(f) = S(f) e^(j 2π f T_b) ধরলে:
(SNR)_out ≤ [[(∫ ∣H(f)∣² df)(∫ ∣S(f)∣² df)|(N_0 / 2) ∫ ∣H(f)∣² df]] = [[2|N_0]] ∫ ∣S(f)∣² df

Parseval’s Theorem অনুযায়ী ∫ |S(f)|² df = ∫ s²(t) dt = E_b (Energy per bit)!
অতএব সর্বোচ্চ SNR:
SNR_max = ==[[2 E_b|N_0]]== (পালসের আকার নিরপেক্ষ!)

Step 3 (Optimum Filter Transfer Function & Impulse Response):
সমতার শর্ত: H_opt(f) = k S*(f) e^(−j 2π f T_b)
Inverse Fourier Transform নিলে:
h_opt(t) = ==k s(T_b − t)== (মূল পালসের সময়-উল্টানো ও শিফটেড রূপ!)

Step 4 (Matched Filter vs Correlator):
• Matched Filter: r(t) → [h(t) = s(T_b − t)] → [Sample at t = T_b] → Decision
• Correlator: r(t) → [× s(t)] → [Integrate 0 to T_b] → [Sample at t = T_b] → Decision
উভয়ই t = T_b মুহূর্তে সম্পূর্ণ অভিন্ন আউটপুট দেয়!`
      },
      {
        q: 'Sketch and explain the signal constellations of BPSK, QPSK, and 16-QAM. Compare them in terms of bits/symbol, bandwidth efficiency, phase ambiguity, envelope property, and power efficiency (E_b/N_0). Explain why OQPSK limits phase jumps to 90°.',
        marks: '10 Marks • BTCL AE / CAAB AE',
        framework: '1. Describe BPSK (1D, ±√E_b), QPSK (2D circle, 4 pts), 16-QAM (2D 4×4 square grid) | 2. Give comparison metrics table/bullets | 3. Explain OQPSK half-symbol Q-channel offset eliminating 180° transitions.',
        diagram: 'fig-cc-digital-constellation',
        modelAnswer: `Step 1 (Signal Constellations):
• **BPSK (M=2, 1-D):** s_i(t) = ±√E_b φ_1(t) — I-অক্ষে ২টি বিন্দু (+√E_b, 0) ও (−√E_b, 0)। ফেজ পার্থক্য 180°।
• **QPSK (M=4, 2-D):** ২টি অর্থোগোনাল বেসিস φ_1 (cos) ও φ_2 (sin)-এ ৪টি বিন্দু (±√(E_s/2), ±√(E_s/2)) — ফেজ 45°, 135°, 225°, 315°। Gray Coding: 00→01→11→10।
• **16-QAM (M=16, 2-D):** 4×4 বর্গাকার গ্রিডে ১৬টি বিন্দু (±d/2, ±3d/2)। অ্যামপ্লিটিউড ও ফেজ উভয়ই পরিবর্তিত হয়!

Step 2 (Comparative Analysis):
• Bits/symbol: BPSK = 1, QPSK = 2, 16-QAM = 4।
• Passband BW (α = 0): BPSK = R_b, QPSK = ==R_b/2==, 16-QAM = ==R_b/4==।
• Spectral Efficiency: BPSK = 1, QPSK = 2, 16-QAM = 4 bits/s/Hz।
• Envelope: BPSK ও QPSK কনস্ট্যান্ট এনভেলপ (Class-C PA উপযোগী), কিন্তু 16-QAM-এ উচ্চ PAPR থাকায় লিনিয়ার PA আবশ্যক।
• Power Efficiency (at BER = 10⁻⁵): BPSK = ==9.6 dB==, QPSK = ==9.6 dB== (সমান!), 16-QAM = ==13.4 dB== (কিন্তু 16-PSK-এর 17.5 dB থেকে 4.2 dB ভালো!)।

Step 3 (OQPSK — Limiting Phase Jumps to 90°):
সাধারণ QPSK-তে I ও Q উভয় বিট একসাথে পরিবর্তিত হলে সিগন্যাল মূলবিন্দু দিয়ে অতিক্রম করে **180° ফেজ জাম্প** ঘটায় — ফলে এনভেলপ শূন্যে নামে এবং নন-লিনিয়ার অ্যামপ্লিফায়ারে স্পেকট্রাল রিগ্রোথ হয়। OQPSK-তে Q-চ্যানেল ডেটাকে T_b = T_s/2 সময় পিছিয়ে দেওয়া হয়; ফলে একই মুহূর্তে কেবল I অথবা Q বদলাতে পারে — তাই সর্বোচ্চ ফেজ জাম্প ==±90°==-এ সীমাবদ্ধ থাকে!`
      },
      {
        q: 'Explain the principle of OFDM (Orthogonal Frequency Division Multiplexing) with transmitter/receiver block diagram (IFFT/FFT). Show mathematically why subcarriers spaced by Δf = 1/T_u are mutually orthogonal despite overlapping spectra, and explain the role of the Cyclic Prefix (CP).',
        marks: '10 Marks • BCS Technical EEE / BTCL AE',
        framework: '1. TX (S/P→QAM→IFFT→P/S→Add CP→DAC/RF) & RX inverse | 2. Prove ∫ e^(j2π(k−m)Δf t) dt = 0 over T_u when Δf = 1/T_u | 3. Explain CP length T_cp ≥ τ_max converting linear to circular convolution | 4. Note PAPR drawback.',
        modelAnswer: `Step 1 (OFDM Block Diagram):
TX: Bit Stream → [QAM Mapper] → [S/P] → [N-point IFFT] → [P/S] → [Add Cyclic Prefix] → [DAC + RF]
RX: RF → [ADC] → [Remove CP] → [S/P] → [N-point FFT] → [1-tap Equalizer] → [QAM Demapper]

Step 2 (Mathematical Proof of Subcarrier Orthogonality):
k-তম ও m-তম সাব-ক্যারিয়ার: φ_k(t) = e^(j 2π k Δf t) এবং φ_m(t) = e^(j 2π m Δf t), সময়কাল [0, T_u]।
তাদের Inner Product:
∫ (0 to T_u) φ_k(t) φ_m*(t) dt = ∫ (0 to T_u) e^(j 2π (k − m) Δf t) dt
যদি Δf = ==[[1|T_u]]== হয়, তবে k ≠ m এর জন্য (k − m) পূর্ণসংখ্যা হওয়ায় পুরো ব্যবধানে পূর্ণ সংখ্যক সাইকেল থাকে:
∫ (0 to T_u) e^(j 2π (k − m) t / T_u) dt = ==0== (k ≠ m), এবং ==T_u== (k = m)!
অর্থাৎ স্পেকট্রামগুলো 50% ওভারল্যাপ করা সত্ত্বেও পরস্পর কোনো ইন্টারফেয়ারেন্স (ICI) সৃষ্টি করে না — ফলে FDM-এর চেয়ে প্রায় **50% ব্যান্ডউইথ সাশ্রয়** হয়!

Step 3 (Role of Cyclic Prefix & Drawbacks):
প্রতিটি IFFT সিম্বলের শেষ T_cp অংশ সামনে কপি করে জুড়ে দেওয়া হয় (যেখানে **T_cp ≥ τ_max**, চ্যানেলের সর্বোচ্চ ডিলে স্প্রেড)।
• এর ফলে মাল্টিপাথ চ্যানেলের লিনিয়ার কনভোলিউশন ==Circular Convolution==-এ রূপান্তরিত হয় → FFT ডোমেইনে কেবল ১-ট্যাপ সাধারণ ইকুয়ালাইজার লাগে এবং **ISI ও ICI সম্পূর্ণ দূর হয়**!
• সীমাবদ্ধতা: (১) T_cp/(T_u + T_cp) পরিমাণ ব্যান্ডউইথ ও পাওয়ার ওভারহেড, (২) উচ্চ **PAPR** (Peak-to-Average Power Ratio), (৩) ক্যারিয়ার ফ্রিকোয়েন্সি অফসেটে (CFO) অর্থোগোনালিটি নষ্ট হওয়া।`
      },
      {
        q: 'Compare Unipolar NRZ, Polar NRZ, Bipolar AMI, and Manchester line coding schemes in terms of DC component, clock recovery, bandwidth, and error detection. Also explain the structure and bit-rate derivation of T1 and E1 TDM frames.',
        marks: '10 Marks • PGCB AE / BTCL AE',
        framework: '1. Compare 4 line codes across DC, clock sync, BW, error detection | 2. Explain HDB3/B8ZS fix for AMI | 3. Derive T1 (24×8+1 = 193 b → 1.544 Mbps) and E1 (32×8 = 256 b → 2.048 Mbps).',
        modelAnswer: `Step 1 (Line Coding Comparison):
• **Unipolar NRZ:** ‘1’=+V, ‘0’=0। DC কম্পোনেন্ট বেশি (ট্রান্সফর্মার/AC কাপলিংয়ে অযোগ্য), ক্লক রিকভারি দুর্বল, ব্যান্ডউইথ R_b, কোনো এরর ডিটেকশন নেই।
• **Polar NRZ-L:** ‘1’=+V, ‘0’=−V। Unipolar-এর চেয়ে 3 dB ভালো, সম-সম্ভাব্য 0/1 হলে DC = 0, দীর্ঘ একই বিটে ক্লক লস ঘটে, ব্যান্ডউইথ R_b।
• **Bipolar AMI:** ‘0’=0, ‘1’ পর্যায়ক্রমে +V/−V। DC সর্বদা ==0==, ব্যান্ডউইথ সর্বনিম্ন (==R_b/2==), পোলারিটি ভায়োলেশনে এরর ডিটেকশন আছে। দীর্ঘ ‘0’-এ ক্লক হারালে **B8ZS (T1)** বা **HDB3 (E1)** দিয়ে সমাধান করা হয়।
• **Manchester:** প্রতি বিটের মাঝপথে বাধ্যতামূলক ট্রানজিশন। DC সর্বদা ==0==, নিখুঁত **Self-Clocking**, বিল্ট-ইন ত্রুটি শনাক্তকরণ, তবে ব্যান্ডউইথ দ্বিগুণ (==2 R_b==)। Ethernet (10BASE-T)-এ ব্যবহৃত।

Step 2 (T1 ও E1 ডিজিটাল TDM হায়ারার্কি):
উভয়েই ভয়েস চ্যানেলের স্যাম্পলিং রেট f_s = 8000 Hz (T_frame = [[1|8000]] = 125 μs) এবং প্রতিটি ভয়েস স্লট = 8 bits (64 kbps DS0)।

• **T1 / DS1 (North America, Japan — μ-law):**
  24টি ভয়েস চ্যানেল × 8 bits = 192 bits + 1 framing/sync bit = **193 bits/frame**
  Bit Rate = 193 × 8000 = ==1.544 Mbps==

• **E1 (Europe, Bangladesh / BTCL, ITU-T — A-law):**
  32টি টাইম স্লট (TS0 = Framing/Sync, TS1–TS15 ও TS17–TS31 = 30 ভয়েস চ্যানেল, TS16 = Signaling) × 8 bits = **256 bits/frame**
  Bit Rate = 256 × 8000 = ==2.048 Mbps==`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 4: Optical Fiber, Antennas & Wave Propagation, Satellite Links & Cellular Mobile (1G–5G)
  // =========================================================================
  {
    id: 'eee-cc-ch4-optical-satellite-cellular',
    title: 'Chapter 4: Optical Fiber, Antennas & Wave Propagation, Satellite Links & Cellular Mobile (1G–5G)',
    textbook: 'Gerd Keiser (Optical Fiber) • C.A. Balanis / George Kennedy (Antennas & Satellite) • Theodore Rappaport (Wireless) • BCS Technical EEE 200 & BTCL / CAAB AE',
    basicsBn: 'আধুনিক বৈশ্বিক যোগাযোগের ৪টি প্রধান মাধ্যম হলো: (১) Optical Fiber (মহাসাগরীয় ও BTCL ব্যাকবোন — Total Internal Reflection, NA = √(n_1² − n_2²), Single-mode V < 2.405, 1550 nm-এ মাত্র 0.2 dB/km লস!), (২) Antennas & Wave Propagation (λ/2 Dipole, Effective Aperture A_e = λ²G/4π, Friis Transmission Equation, Line-of-Sight d = 4.12(√h_t + √h_r) km), (৩) Satellite Communications (GEO 35,786 km, C/Ku/Ka ব্যান্ড এবং বাংলাদেশের Bangabandhu-1 / Bangladesh Satellite-1, অবস্থান 119.1°E!), এবং (৪) Cellular Mobile Networks (হেক্সাগোনাল রিউস ক্লাস্টার N = i² + ij + j², Co-channel Reuse Ratio Q = √(3N), SIR ও 1G–5G বিবর্তন)। BCS Technical EEE 200 Written এবং BTCL, CAAB, PGCB ও BPDB পরীক্ষায় এই অধ্যায় থেকে প্রচুর সরাসরি অঙ্ক ও কনসেপ্ট প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Optical Fiber Physics: Total Internal Reflection, Critical Angle, NA & V-Number',
        body: 'অপটিক্যাল ফাইবার হলো কাঁচ বা সিলিকার তৈরি নলাকার ওয়েভগাইড যার কেন্দ্রীয় Core-এর প্রতিসরাঙ্ক (n_1) বাইরের Cladding-এর প্রতিসরাঙ্ক (n_2)-এর চেয়ে সামান্য বেশি (n_1 > n_2)। পূর্ণ অভ্যন্তরীণ প্রতিফলনের (TIR) মাধ্যমে আলো শত শত কিলোমিটার অতিক্রম করে।',
        diagram: 'fig-cc-fiber-cellular',
        bullets: [
          'Snell’s Law ও Critical Angle (θ_c): Core (n_1) থেকে Cladding (n_2)-এ যাওয়ার সময় n_1 sin θ_i = n_2 sin θ_r। যখন θ_r = 90°, তখন আপতন কোণই Critical Angle: **sin θ_c = [[n_2|n_1]]**। TIR ঘটার শর্ত: আপতন কোণ θ_i > θ_c (এবং অবশ্যই n_1 > n_2!)।',
          'Acceptance Angle (θ_a) ও Numerical Aperture (NA): ফাইবারের অক্ষের সাথে সর্বোচ্চ যে কোণে বাতাস (n_0 = 1) থেকে আলো ঢুকলে ভেতরে TIR ঘটবে তাই Acceptance Angle। **NA = sin θ_a = √(n_1² − n_2²) ≈ n_1 √(2 Δ)**, যেখানে Relative Refractive Index Difference **Δ = [[n_1 − n_2|n_1]]** (সাধারণত 0.2%–1%)। NA যত বড়, আলো সংগ্রহের ক্ষমতা তত বেশি!',
          'Normalized Frequency (V-Number): কোর ব্যাসার্ধ a ও আলোর তরঙ্গদৈর্ঘ্য λ হলে **V = [[2π a|λ]] NA = [[2π a|λ]] √(n_1² − n_2²)**।',
          'Single-Mode বনাম Multi-Mode শর্ত: Step-Index ফাইবারে **V < 2.405** হলে কেবল একটি মোড (HE_11 / LP_01) চলে — একে **Single-Mode Fiber (SMF)** বলে (কোর ব্যাস ~8–10 μm; দীর্ঘ দূরত্ব ও উচ্চ গতির জন্য সেরা!)। Cutoff Wavelength **λ_c = [[2π a NA|2.405]]** (λ > λ_c হলেই Single-Mode)।',
          'Number of Guided Modes (M): V ≫ 1 হলে Step-Index Multi-Mode ফাইবারে **M_step ≈ [[V²|2]]**; আর Graded-Index (Parabolic, α = 2) Multi-Mode ফাইবারে **M_graded ≈ [[V²|4]]** (কেন্দ্র থেকে প্রান্তের দিকে n ধীরে কমে বলে আলোকরশ্মি একই সময়ে পৌঁছায় — Modal Dispersion অনেক কম!)।'
        ]
      },
      {
        heading: 'Optical Fiber Attenuation Windows, Dispersion & Sources/Detectors (LED vs LASER, PIN vs APD)',
        body: 'ফাইবার লিংকের সর্বোচ্চ দূরত্ব নির্ধারিত হয় Attenuation (পাওয়ার লস, dB/km) দ্বারা এবং সর্বোচ্চ ডেটা রেট সীমাবদ্ধ হয় Dispersion (পালস ছড়িয়ে পড়া, ps/nm·km) দ্বারা।',
        bullets: [
          '৩টি প্রধান Optical Transmission Windows (Silica): **1st Window — 850 nm** (লস ≈ 2.5–3 dB/km, সস্তা LED/LAN), **2nd Window — 1310 nm** (লস ≈ 0.35 dB/km, **Zero Chromatic Dispersion**!), **3rd Window — 1550 nm** (লস সর্বনিম্ন ≈ **0.2 dB/km**, দীর্ঘ সাবমেরিন ও DWDM ব্যাকবোন; EDFA অ্যামপ্লিফায়ার সরাসরি 1550 nm-এ কাজ করে!)।',
          'Attenuation-এর কারণ: Rayleigh Scattering (∝ 1/λ⁴ — তাই λ বাড়ালে লস নাটকীয়ভাবে কমে!), OH⁻ Ion Absorption (1383 nm Water Peak), Bending Loss (Macro/Micro-bending), এবং Splice/Connector Loss (~0.05–0.5 dB প্রতিটি)।',
          'Dispersion (পালস বিস্তার ও ISI): (১) **Modal (Intermodal) Dispersion** — ভিন্ন ভিন্ন মোডের পথের দৈর্ঘ্য ভিন্ন হওয়ায় ঘটে; **Single-Mode ফাইবারে সম্পূর্ণ শূন্য!** (২) **Material Dispersion** — λ অনুযায়ী কাঁচের n পরিবর্তনের কারণে, (৩) **Waveguide Dispersion** — ফাইবার জ্যামিতির কারণে। (২)+(৩) = **Chromatic Dispersion** (1310 nm-এ শূন্য!)। (৪) **PMD** (Polarization Mode Dispersion — অতি উচ্চ গতির লিংকে)।',
          'LED বনাম LASER Diode (অপটিক্যাল সোর্স): **LED** অ-সুসংগত (incoherent), প্রশস্ত স্পেকট্রাল প্রস্থ (30–60 nm), সস্তা, তাপমাত্রা সহনশীল — স্বল্প দূরত্ব ও Multi-Mode-এ। **LD / LASER** সুসংগত (coherent), অত্যন্ত সরু স্পেকট্রাল প্রস্থ (0.1–2 nm), উচ্চ পাওয়ার ও Gbps গতি — দীর্ঘ দূরত্ব ও Single-Mode-এ!',
          'PIN বনাম APD (অপটিক্যাল ডিটেক্টর): **PIN Photodiode** সস্তা, কম বায়াস ভোল্টেজ (5–20 V), অভ্যন্তরীণ গেইন নেই (M = 1), কম নয়েজ। **APD (Avalanche Photodiode)** উচ্চ রিভার্স বায়াস (50–200 V) ব্যবহার করে অভ্যন্তরীণ Avalanche Gain (M = 10–100) দেয় — দীর্ঘ দূরত্বের দুর্বল সিগন্যালে উচ্চ সংবেদনশীলতা!'
        ]
      },
      {
        heading: 'Antennas Fundamentals: Dipole, Gain, Effective Aperture & Friis Transmission Equation',
        body: 'অ্যান্টেনা হলো এমন একটি ট্রান্সডিউসার যা ট্রান্সমিশন লাইনের Guided Wave-কে মুক্ত স্থানের Electromagnetic Wave-এ (এবং বিপরীতক্রমে) রূপান্তর করে।',
        bullets: [
          'Isotropic Radiator ও Directivity/Gain: **Isotropic** অ্যান্টেনা সব দিকে সমান শক্তি ছড়ায় (কাল্পনিক রেফারেন্স: D = 1 বা **0 dBi**)। Directivity D = [[U_max|U_avg]]; প্রকৃত Gain **G = η_r D** (যেখানে η_r = Radiation Efficiency = [[R_r|R_r + R_L]])। dBi বনাম dBd: **G_dBi = G_dBd + 2.15 dB**!',
          'Half-Wave Dipole (λ/2) ও Quarter-Wave Monopole (λ/4): Half-Wave Dipole-এর Radiation Resistance **R_r = 73 Ω**, Directivity **D = 1.64 (2.15 dBi)**, Beamwidth ≈ 78°। গ্রাউন্ড প্লেনের ওপর λ/4 Monopole-এর **R_r = 36.5 Ω** ও D = 3.28 (5.15 dBi)। (Hertzian short dipole: R_r = 80π²(dl/λ)², D = 1.5 = 1.76 dBi)।',
          'Effective Aperture (A_e): রিসিভিং অ্যান্টেনা যে কার্যকর ক্ষেত্রফল দিয়ে তরঙ্গ শক্তি সংগ্রহ করে: **A_e = [[λ² G|4π]]**। Parabolic Dish অ্যান্টেনার জন্য A_e = η_a A_phys = η_a [[π D²|4]] এবং Gain **G = η_a ([[π D|λ]])²** (যেখানে η_a ≈ 0.55–0.70)।',
          'Friis Transmission Equation (ফ্রি-স্পেস লিংক): দূরত্ব d-তে ট্রান্সমিটার পাওয়ার P_t, গেইন G_t, রিসিভার গেইন G_r হলে রিসিভড পাওয়ার: **P_r = P_t G_t G_r ([[λ|4π d]])²**। ডেসিবেলে: **P_r(dBm) = P_t(dBm) + G_t(dBi) + G_r(dBi) − FSPL(dB)**।',
          'Free-Space Path Loss (FSPL): **FSPL = ([[4π d|λ]])² = ([[4π d f|c]])²**। ডেসিবেলে (d in km, f in MHz): **FSPL(dB) = 32.45 + 20 log₁₀(d_km) + 20 log₁₀(f_MHz)**! (দূরত্ব বা ফ্রিকোয়েন্সি দ্বিগুণ হলে FSPL **6 dB** বাড়ে!)।'
        ]
      },
      {
        heading: 'Radio Wave Propagation: Ground, Sky (Ionosphere), Space Wave & Line-of-Sight (LOS)',
        body: 'ফ্রিকোয়েন্সি ভেদে রেডিও তরঙ্গ পৃথিবীর পৃষ্ঠ ঘেঁষে (Ground), আয়নমণ্ডল থেকে প্রতিফলিত হয়ে (Sky), অথবা সরাসরি সরলরেখায় (Space/LOS) চলাচল করে।',
        bullets: [
          'Ground (Surface) Wave (< 2–3 MHz, LF/MF): পৃথিবীর বক্রতা অনুসরণ করে; উল্লম্ব (Vertical) পোলারাইজেশন অপরিহার্য। AM ব্রডকাস্ট ও নৌ-যোগাযোগে ব্যবহৃত। ফ্রিকোয়েন্সি বাড়লে ভূমি-ক্ষয় দ্রুত বাড়ে।',
          'Sky Wave (3–30 MHz, HF): **Ionosphere**-এর (D, E, F_1, F_2 স্তর — বিশেষত F_2 রাতে সর্বোচ্চ প্রতিফলন দেয়!) মাধ্যমে প্রতিফলিত হয়ে হাজার কিমি অতিক্রম করে। Critical Frequency **f_c = 9 √N_max** (Hz, যেখানে N_max ইলেকট্রন ঘনত্ব /m³)।',
          'MUF ও Skip Distance: আপতন কোণ θ_i-এর জন্য **Maximum Usable Frequency (MUF) = f_c sec θ_i = [[f_c|cos θ_i]]**। Optimum Working Frequency (OWF) ≈ 0.85 × MUF। ভূ-পৃষ্ঠ তরঙ্গ শেষ ও প্রথম স্কাই ওয়েভ ফেরার মাঝে নিঃশব্দ এলাকা হলো **Skip Zone**।',
          'Space Wave / Line-of-Sight (VHF/UHF/Microwave, > 30 MHz): আয়নমণ্ডল ভেদ করে চলে যায় বলে সরাসরি দৃশ্যরেখা (LOS) লাগে। পৃথিবীর বায়ুমণ্ডলীয় প্রতিসরণ ধরে কার্যকর ব্যাসার্ধ k = 4/3 (≈ 8500 km)!',
          'Radio Horizon / LOS Distance সূত্র: ট্রান্সমিটার অ্যান্টেনার উচ্চতা h_t ও রিসিভারের উচ্চতা h_r (মিটারে) হলে সর্বোচ্চ রেডিও LOS দূরত্ব: **d_max = 4.12 (√h_t + √h_r) km** (কেবল জ্যামিতিক দিগন্ত হলে 3.57(√h_t + √h_r) km!)।',
          'Fresnel Zone Clearance: কেবল সরলরেখা ফাঁকা থাকাই যথেষ্ট নয় — ১ম Fresnel Zone-এর অন্তত **60% ফাঁকা** রাখতে হয় (ব্যাসার্ধ r_1 = √([[λ d_1 d_2|d_1 + d_2]])), নতুবা ডিফ্রাকশন লস ঘটে!'
        ]
      },
      {
        heading: 'Satellite Communications: Orbits, Frequency Bands, Link Budget & Bangabandhu-1 (119.1°E)',
        body: 'কৃত্রিম উপগ্রহ মহাকাশে অবস্থিত বিশাল রিপিটার যা ট্রান্সপন্ডার ব্যবহার করে দুর্বল Uplink সিগন্যাল গ্রহণ, ফ্রিকোয়েন্সি ডাউন-কনভার্ট ও অ্যামপ্লিফাই করে পৃথিবীতে Downlink হিসেবে পাঠায়।',
        bullets: [
          'GEO বনাম MEO বনাম LEO কক্ষপথ: **GEO (Geostationary):** বিষুবরেখা থেকে উচ্চতা **35,786 km** (ব্যাসার্ধ ~42,164 km), পর্যায়কাল 23h 56m 4s (আকাশে স্থির থাকে!), মাত্র **৩টি GEO স্যাটেলাইটে** প্রায় পুরো পৃথিবী কভার হয় (মেরু ছাড়া), রাউন্ড-ট্রিপ ডিলে ≈ **240–280 ms** (এক-মুখী ~120 ms)। **MEO:** 2,000–20,200 km (GPS)। **LEO:** 500–2,000 km (Starlink, লো লেটেন্সি ~20–40 ms)।',
          'Uplink বনাম Downlink ফ্রিকোয়েন্সি: সর্বদা **Uplink ফ্রিকোয়েন্সি > Downlink ফ্রিকোয়েন্সি**! কারণ: (১) বেশি ফ্রিকোয়েন্সিতে পাথ লস বেশি — যা শক্তিশালী আর্থ স্টেশন পুষিয়ে নিতে পারে, কিন্তু স্যাটেলাইটের সীমিত পাওয়ার পারে না; (২) স্যাটেলাইটে বড় রিসিভিং নয়, বরং ছোট ও দক্ষ ট্রান্সমিটিং ডিশ চাই। (C-band: 6/4 GHz, Ku-band: 14/12 GHz, Ka-band: 30/20 GHz)।',
          'Rain Fade: 10 GHz-এর উপরে (Ku ও Ka ব্যান্ডে) বৃষ্টির ফোঁটা মারাত্মক অ্যাটেনুয়েশন ঘটায় — বর্ষাকালে বাংলাদেশের মতো দেশে Ku ব্যান্ডে বেশি Link Margin ও C ব্যান্ডে উচ্চ নির্ভরযোগ্যতা থাকে।',
          'বাংলাদেশের প্রথম স্যাটেলাইট — **Bangabandhu-1 (Bangladesh Satellite-1)**: ১১ মে ২০১৮ সালে উৎক্ষেপণ (SpaceX Falcon 9), অরবিটাল অবস্থান **119.1° East (GEO)**, নির্মাতা Thales Alenia Space (Spacebus 4000B2), মোট **40টি ট্রান্সপন্ডার** (26টি Ku-band + 14টি C-band), আয়ুষ্কাল ১৫ বছর, গ্রাউন্ড স্টেশন গাজীপুর ও বেতবুনিয়া (রাঙামাটি)।',
          'Satellite Link Budget: **EIRP = P_t + G_t − L_t** (dBW); রিসিভার পারফরম্যান্স সূচক হলো **Figure of Merit G/T** (dB/K); Carrier-to-Noise Density: **[[C|N_0]] = EIRP − FSPL − L_misc + [[G|T]] − k** (যেখানে Boltzmann Constant k = **−228.6 dBW/K·Hz**!)। এবং **[[E_b|N_0]] = [[C|N_0]] − 10 log₁₀(R_b)**।'
        ]
      },
      {
        heading: 'Cellular Mobile Networks (1G–5G): Frequency Reuse, Cluster Size N, SIR & Erlang-B',
        body: 'সীমিত বেতার স্পেকট্রামে কোটি কোটি মোবাইল গ্রাহককে সেবা দিতে ভৌগোলিক এলাকাকে ষড়ভুজাকার (Hexagonal) সেলে ভাগ করে দূরবর্তী সেলে একই ফ্রিকোয়েন্সি পুনরায় ব্যবহার করা হয় — একেই Frequency Reuse বলে।',
        bullets: [
          'কেন ষড়ভুজাকার (Hexagon) সেল?: বৃত্তে ফাঁকা জায়গা থাকে (ওভারল্যাপ/গ্যাপ), ত্রিভুজ ও বর্গে ক্ষেত্রফল-ব্যাসার্ধ দক্ষতা কম; **ষড়ভুজ** কোনো ফাঁকা জায়গা না রেখেই বৃত্তের সবচেয়ে কাছাকাছি এবং কেন্দ্রে সর্বনিম্ন সংখ্যক সমদূরবর্তী প্রতিবেশী রাখে (6টি প্রথম-স্তর Co-channel interferer!)।',
          'Cluster Size (N) ও Co-Channel Reuse Ratio (Q): একটি ক্লাস্টারে কোনো ফ্রিকোয়েন্সি দুবার ব্যবহার হয় না। বৈধ ক্লাস্টার সাইজ: **N = i² + i j + j²** (i, j অ-ঋণাত্মক পূর্ণসংখ্যা ⇒ **N = 1, 3, 4, 7, 9, 12, 13, 19...**)। Co-channel কেন্দ্রদ্বয়ের দূরত্ব D ও সেল ব্যাসার্ধ R হলে: **Q = [[D|R]] = √(3 N)**!',
          'System Capacity ও Cell Splitting/Sectorization: মোট চ্যানেল S এবং ক্লাস্টার সাইজ N হলে প্রতি সেলে চ্যানেল k = S/N এবং M টি ক্লাস্টারে মোট ক্যাপাসিটি **C = M × S**। N ছোট করলে (যেমন 7 থেকে 4 বা 1) ক্যাপাসিটি বাড়ে কিন্তু **Co-Channel Interference (CCI)** বাড়ে! 120° **Sectorization** (৩ সেক্টর) ৬টি interferer কমিয়ে ২টিতে নামায় → SIR ~4.8 dB উন্নত হয়!',
          'Signal-to-Interference Ratio (SIR): Path loss exponent n (সাধারণত শহরে n = 3–4, ফ্রি-স্পেসে n = 2) ও প্রথম-স্তরের i_0 = 6টি co-channel সেলের জন্য: **SIR = [[1|i_0]] ([[D|R]])^n = [[(√(3 N))^n|6]]**। GSM-এ সাধারণত **N = 7** (Q = 4.58, n=4 হলে SIR ≈ 18.7 dB!)।',
          'Handoff (Handover) ও Trunking (Erlang-B): এক সেল থেকে অন্য সেলে যাওয়ার সময় কল না কাটার প্রক্রিয়া — **Hard Handoff** (Break-before-make, GSM) বনাম **Soft Handoff** (Make-before-break, CDMA/3G)। ট্রাফিক তীব্রতা **A = λ H** (Erlangs, যেখানে λ = কল হার, H = গড় স্থায়িত্ব); **Erlang-B** সূত্র ব্লকড-কল-ক্লিয়ার্ড সিস্টেমে কল ব্লকিং সম্ভাবনা (GoS) দেয়।',
          '1G থেকে 5G বিবর্তন: **1G** (AMPS, Analog FM/FDMA) → **2G** (GSM, Digital GMSK/TDMA, SMS, 900/1800 MHz) → **3G** (UMTS/WCDMA, CDMA, 2 Mbps) → **4G** (LTE, OFDMA/SC-FDMA, MIMO, All-IP, 100M–1 Gbps) → **5G** (NR, Massive MIMO, mmWave, Sub-6 GHz, < 1 ms latency, 10–20 Gbps)!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Optical Fiber Types, Transmission Windows & Sources / Detectors Comparison',
        headers: ['Category / Type', 'Core / Cladding (μm)', 'Key Spec / Window', 'Attenuation / Gain', 'Dispersion / BW', 'Primary Application'],
        rows: [
          ['Step-Index SMF', '8–10 / 125 μm', 'V < 2.405 (1 mode)', '0.2 dB/km @ 1550 nm', 'Zero Modal Dispersion!', 'Long-haul, Submarine, BTCL'],
          ['Step-Index MMF', '50–100 / 125 μm', 'V ≫ 2.405 (M ≈ V²/2)', '2.5–3 dB/km @ 850 nm', 'High Modal Dispersion', 'Short LAN (< 500 m)'],
          ['Graded-Index MMF', '50 or 62.5 / 125 μm', 'Parabolic n(r), M ≈ V²/4', '0.5–1 dB/km @ 1310 nm', 'Reduced Modal Disp.', 'Campus / Data center LAN'],
          ['1st Optical Window', '850 nm (NIR)', 'AlGaAs LED / VCSEL', '2.5 – 3.0 dB/km', 'High Rayleigh (∝ 1/λ⁴)', 'Short-range Multimode'],
          ['2nd Optical Window', '1310 nm', 'InGaAsP Laser / LED', '0.35 – 0.4 dB/km', 'Zero Chromatic Disp.!', 'Metro / Access networks'],
          ['3rd Optical Window', '1550 nm (C-band)', 'DFB Laser + EDFA', '0.18 – 0.22 dB/km (Min!)', 'Lowest Loss, DWDM', 'Submarine / Long-haul'],
          ['LED Optical Source', 'Incoherent', 'Spectral width 30–60 nm', 'Low power (−15 dBm)', 'Modulation < 200 Mbps', 'Cheap, MMF links'],
          ['LASER Diode (LD)', 'Coherent', 'Spectral width 0.1–2 nm', 'High power (0 to +10 dBm)', '10–100+ Gbps capable', 'SMF, Long-haul, DWDM'],
          ['PIN vs APD Detector', 'Photodiode (RX)', 'PIN (5–20 V) vs APD (100 V)', 'M = 1 vs M = 10–100', 'APD more sensitive', 'Short vs Long-haul RX']
        ]
      },
      {
        title: 'Table 4.2: Antennas, Wave Propagation Modes & Satellite Frequency Bands (L/S/C/X/Ku/Ka)',
        headers: ['Band / Antenna / Mode', 'Freq Range / Formula', 'Key Gain / R_r / Feature', 'Uplink / Downlink', 'Rain Fade / Loss', 'Typical Application'],
        rows: [
          ['Isotropic Radiator', 'Reference only', 'D = 1 (0 dBi), A_e = λ²/4π', 'N/A', 'Omni-directional', 'Gain baseline'],
          ['Half-Wave Dipole (λ/2)', 'Practical wire', 'R_r = 73 Ω, D = 1.64 (2.15 dBi)', 'N/A', 'BW ≈ 78° E-plane', 'FM/TV/VHF reference'],
          ['Quarter-Wave Monopole', 'λ/4 over ground', 'R_r = 36.5 Ω, D = 3.28 (5.15 dBi)', 'N/A', 'Half height of dipole', 'Mobile/AM broadcast mast'],
          ['Ground / Surface Wave', '< 2 – 3 MHz (LF/MF)', 'Follows earth curvature', 'Vertical polarization', 'High loss at high f', 'AM Radio, Maritime'],
          ['Sky Wave (Ionosphere)', '3 – 30 MHz (HF)', 'MUF = f_c sec θ_i', 'F_2 layer dominates', 'Skip zone exists', 'Shortwave, Military HF'],
          ['Space Wave (LOS)', '> 30 MHz (VHF/UHF/μW)', 'd = 4.12(√h_t + √h_r) km', '60% 1st Fresnel clear', 'FSPL ∝ (f d)²', 'FM, TV, Microwave, Mobile'],
          ['C-Band (Satellite)', '4 – 8 GHz', 'Very reliable in rain', '6 GHz Up / 4 GHz Down', 'Minimal rain fade!', 'TV uplink, BS-1 (14 ch)'],
          ['Ku-Band (Satellite)', '12 – 18 GHz', 'Smaller dish (0.6–1.2 m)', '14 GHz Up / 12 GHz Down', 'Moderate–High rain fade', 'DTH TV, BS-1 (26 ch)'],
          ['Ka-Band (Satellite)', '26.5 – 40 GHz', 'Very high bandwidth', '30 GHz Up / 20 GHz Down', 'Severe rain fade', 'High-throughput broadband']
        ]
      },
      {
        title: 'Table 4.3: Cellular Mobile Generations (1G to 5G NR) & Frequency Reuse Parameters',
        headers: ['Generation / Cluster', 'Era / Cluster Formula', 'Access Tech / Q = √(3N)', 'Peak Data Rate / SIR (n=4)', 'Modulation / Key Feature', 'Key Exam Fact'],
        rows: [
          ['1G (AMPS / NMT)', '1980s (Analog)', 'FDMA (30 kHz ch)', 'Voice only (Analog FM)', 'FM voice, no encryption', 'First commercial cellular'],
          ['2G (GSM / IS-95)', '1990s (Digital)', 'TDMA+FDMA / CDMA', '9.6 – 14.4 kbps (EDGE 384k)', 'GMSK (GSM), 200 kHz, 8 slots', 'SMS, SIM card, N=7 typ.'],
          ['3G (UMTS / WCDMA)', '2000s', 'WCDMA (5 MHz, 3.84 Mcps)', '2 – 42 Mbps (HSPA+)', 'QPSK/16-QAM, Soft handoff', 'Mobile broadband + Video'],
          ['4G (LTE / LTE-Adv)', '2010s', 'OFDMA (DL) / SC-FDMA (UL)', '100 Mbps – 1 Gbps', '64/256-QAM, MIMO, All-IP', 'VoLTE, 1.4–20 MHz ch'],
          ['5G (NR)', '2020s', 'OFDMA (Flexible SCS)', '10 – 20 Gbps, < 1 ms lat.', 'Massive MIMO, mmWave, Slice', 'eMBB, URLLC, mMTC'],
          ['Cluster N = 3', 'i=1, j=1 (1+1+1)', 'Q = √9 = 3.00', 'SIR = 3⁴/6 = 13.5 (11.3 dB)', 'High capacity, high CCI', 'Needs sectoring/CDMA'],
          ['Cluster N = 4', 'i=2, j=0 (4+0+0)', 'Q = √12 = 3.46', 'SIR = 12²/6 = 24 (13.8 dB)', 'Balanced reuse factor', 'Common in 120° sectored'],
          ['Cluster N = 7', 'i=2, j=1 (4+2+1)', 'Q = √21 = 4.58', 'SIR = 21²/6 = 73.5 (18.7 dB)', 'Classic GSM omni cluster', 'Exceeds 18 dB GSM target!'],
          ['Cluster N = 12', 'i=2, j=2 (4+4+4)', 'Q = √36 = 6.00', 'SIR = 36²/6 = 216 (23.3 dB)', 'Very low CCI, low cap.', 'Rural / legacy AMPS']
        ]
      }
    ],
    formulas: [
      'Optical Fiber Critical Angle & Numerical Aperture: sin θ_c = [[n_2|n_1]]  |  NA = sin θ_a = √(n_1² − n_2²) ≈ n_1 √(2 Δ),  Δ = [[n_1 − n_2|n_1]]',
      'Optical Fiber V-Number & Modes: V = [[2π a|λ]] NA  |  Single-Mode: V < 2.405  |  M_step ≈ [[V²|2]],  M_graded ≈ [[V²|4]]',
      'Optical Fiber Link Power Budget: P_TX − P_RX − Margin = α L + N_s L_s + N_c L_c  (dB)',
      'Antenna Gain, Aperture & dBi/dBd: G = η_r D  |  A_e = [[λ² G|4π]]  |  G_dish = η_a ([[π D|λ]])²  |  G_dBi = G_dBd + 2.15',
      'Friis Transmission & FSPL: P_r = P_t G_t G_r ([[λ|4π d]])²  |  FSPL_dB = 32.45 + 20 log₁₀(d_km) + 20 log₁₀(f_MHz)',
      'Ionospheric Sky Wave: f_c = 9 √N_max (Hz)  |  MUF = f_c sec θ_i = [[f_c|cos θ_i]]  |  OWF ≈ 0.85 MUF',
      'Radio Line-of-Sight (LOS) Range: d_max = 4.12 (√h_t + √h_r) km  (h_t, h_r in meters; k = 4/3 earth factor)',
      'Satellite Link Budget: EIRP = P_t + G_t − L_t (dBW)  |  [[C|N_0]] = EIRP − FSPL − L_m + [[G|T]] + 228.6  (dB-Hz)',
      'Cellular Reuse Cluster & Ratio: N = i² + ij + j²  |  Q = [[D|R]] = √(3 N)  |  Capacity: C = M × S',
      'Cellular Co-Channel SIR: SIR = [[Q^n|i_0]] = [[(√(3 N))^n|i_0]]  (i_0 = 6 omni, 2 for 120° sector, 1 for 60° sector)'
    ],
    workedExamples: [
      {
        title: 'Example 4.1: Step-Index Optical Fiber NA, Acceptance Angle, V-Number & Modes',
        problem: 'A step-index optical fiber has core refractive index n_1 = 1.48, cladding refractive index n_2 = 1.46, and core radius a = 25 μm (diameter 50 μm). It is operated at wavelength λ = 1300 nm. Calculate: (a) critical angle θ_c, (b) Numerical Aperture (NA) and acceptance angle θ_a in air, (c) normalized frequency V-number and number of guided modes M, and (d) maximum core radius required for single-mode operation at λ = 1300 nm.',
        diagram: 'fig-cc-fiber-cellular',
        steps: `Given Data:
Core index n_1 = 1.48, Cladding index n_2 = 1.46
Core radius a = 25 μm = 25 × 10⁻⁶ m
Operating wavelength λ = 1300 nm = 1.3 × 10⁻⁶ m

Step 1 (Critical Angle θ_c):
sin θ_c = [[n_2|n_1]] = [[1.46|1.48]] = 0.9865
θ_c = sin⁻¹(0.9865) = ==80.57°==

Step 2 (Numerical Aperture NA & Acceptance Angle θ_a):
NA = √(n_1² − n_2²) = √(1.48² − 1.46²) = √(2.1904 − 2.1316) = √0.0588 = ==0.2425==
Acceptance Angle (in air, n_0 = 1):
θ_a = sin⁻¹(NA) = sin⁻¹(0.2425) = ==14.03°== (Full acceptance cone = 28.06°)

Step 3 (V-Number & Guided Modes M):
V = [[2π a|λ]] × NA = [[2π × 25 × 10⁻⁶|1.3 × 10⁻⁶]] × 0.2425 = 120.83 × 0.2425 = ==29.30==
Since V = 29.30 ≫ 2.405 ⇒ এটি Multi-Mode Fiber!
Number of Modes (Step-Index):
M ≈ [[V²|2]] = [[29.30²|2]] = [[858.5|2]] ≈ ==429 modes==

Step 4 (Max Core Radius for Single-Mode Operation):
Condition: V < 2.405 ⇒ a_max = [[2.405 × λ|2π × NA]]
a_max = [[2.405 × 1.3|2π × 0.2425]] = [[3.1265|1.5237]] = ==2.05 μm== (Core diameter ≤ 4.10 μm!)

Answer: θ_c = ==80.57°==, NA = ==0.2425== (θ_a = ==14.03°==), V = ==29.30== (M ≈ ==429==), Single-mode a_max = ==2.05 μm==`,
        shortcut: 'দ্রুত যাচাই: n_1 − n_2 = 0.02 হলে Δ = 0.02/1.48 = 0.0135 ⇒ NA ≈ n_1 √(2Δ) = 1.48 × 0.1644 = 0.2433 (প্রায় হুবহু!).'
      },
      {
        title: 'Example 4.2: Optical Fiber Link Power Budget (Max Repeaterless Distance)',
        problem: 'A 1550 nm single-mode fiber link uses a LASER transmitter launching P_TX = +3 dBm and an APD receiver with sensitivity P_RX = −33 dBm. System design requires a safety margin of 6 dB. The fiber has attenuation α = 0.25 dB/km, splices occur every 4 km with 0.1 dB loss each, and there are 2 connectors each with 0.5 dB loss. Estimate the maximum repeaterless link length L.',
        steps: `Given Data:
P_TX = +3 dBm, P_RX = −33 dBm, System Margin = 6 dB
Fiber loss α = 0.25 dB/km
Connector loss = 2 × 0.5 dB = 1.0 dB
Splice loss = 0.1 dB every 4 km ⇒ effective splice loss rate = [[0.1|4]] = 0.025 dB/km

Step 1 (Available Loss Budget):
Total Power Budget = P_TX − P_RX = +3 − (−33) = ==36 dB==
Net Available Loss (after margin & connectors):
L_avail = 36 − 6 − 1.0 = ==29.0 dB==

Step 2 (Effective Attenuation per km):
α_eff = α_fiber + α_splice = 0.25 + 0.025 = ==0.275 dB/km==

Step 3 (Maximum Link Length L):
L_max = [[L_avail|α_eff]] = [[29.0|0.275]] = ==105.45 km==
(সঠিক যাচাই: 104 km-এ 25টি ফিউশন স্প্লাইস ⇒ 25 × 0.1 = 2.5 dB + 104 × 0.25 = 26.0 dB ⇒ মোট 28.5 dB ≤ 29.0 dB — একদম সঠিক!)

Answer: Total Budget = ==36 dB==, Max Repeaterless Distance = ==105.45 km== (conservative ≈ ==104 km==)`,
        shortcut: 'সাবধান: P_TX = +3 dBm ও P_RX = −33 dBm-এর পার্থক্য (+3) − (−33) = 36 dB (যোগফল নয়, বিয়োগফল!)। স্প্লাইস প্রতি x km হলে α_eff = α + (L_s / x) ধরে নিমেষেই উত্তর বের হয়!'
      },
      {
        title: 'Example 4.3: Friis Transmission Equation, FSPL & Effective Aperture',
        problem: 'A microwave point-to-point link operates at f = 6 GHz over a distance of d = 20 km. The transmitter feeds P_t = 10 W into an antenna of gain G_t = 30 dBi, and the receiving antenna has gain G_r = 25 dBi. Calculate: (a) wavelength λ, (b) Free-Space Path Loss (FSPL) in dB, (c) received power P_r in dBm and Watts, and (d) effective aperture A_e of the receiving antenna.',
        steps: `Given Data:
f = 6 GHz = 6000 MHz = 6 × 10⁹ Hz
d = 20 km = 20,000 m
P_t = 10 W ⇒ P_t(dBm) = 10 log₁₀(10,000 mW) = +40 dBm
G_t = 30 dBi, G_r = 25 dBi

Step 1 (Wavelength λ):
λ = [[c|f]] = [[3 × 10⁸|6 × 10⁹]] = ==0.05 m (5 cm)==

Step 2 (Free-Space Path Loss FSPL):
Formula: FSPL(dB) = 32.45 + 20 log₁₀(d_km) + 20 log₁₀(f_MHz)
FSPL(dB) = 32.45 + 20 log₁₀(20) + 20 log₁₀(6000)
= 32.45 + 20(1.3010) + 20(3.7782)
= 32.45 + 26.02 + 75.56 = ==134.03 dB==

Step 3 (Received Power P_r):
P_r(dBm) = P_t(dBm) + G_t(dBi) + G_r(dBi) − FSPL(dB)
= 40 + 30 + 25 − 134.03 = ==−39.03 dBm==
Watts-এ রূপান্তর: P_r = 10^((−39.03 − 30)/10) = 10^(−6.903) = ==1.25 × 10⁻⁷ W (0.125 μW)==

Step 4 (Effective Aperture A_e of Receiving Antenna):
Linear gain: G_r = 10^(25/10) = 316.23
A_e = [[λ² G_r|4π]] = [[0.05² × 316.23|4π]] = [[0.7906|12.5664]] = ==0.0629 m² (629 cm²)==

Answer: λ = ==5 cm==, FSPL = ==134.03 dB==, P_r = ==−39.03 dBm (0.125 μW)==, A_e = ==0.0629 m²==`,
        shortcut: '10 W = 40 dBm = 10 dBW! (সর্বদা dBm ও dBW গুলিয়ে ফেলা এড়াও: dBm = dBW + 30)। আর 6 GHz-এ λ = 5 cm (30/f_GHz cm)!'
      },
      {
        title: 'Example 4.4: Radio LOS Range & Bangabandhu-1 GEO Satellite Downlink Budget',
        problem: 'Part (A): A microwave TX antenna sits on a 100 m tower and the RX antenna is on a 36 m tower. Find the maximum radio Line-of-Sight (LOS) range d_max. Part (B): A Bangabandhu-1 (119.1°E) Ku-band transponder (f = 12 GHz, slant range d = 38,000 km) has EIRP = 50 dBW. The earth station has G/T = 20 dB/K, miscellaneous atmospheric/pointing loss L_m = 2.5 dB, and carries a digital carrier at R_b = 20 Mbps. Calculate FSPL, C/N_0, and E_b/N_0.',
        steps: `Part (A) — Radio Line-of-Sight (LOS) Range:
Given: h_t = 100 m, h_r = 36 m
Formula: d_max = 4.12 (√h_t + √h_r) km
d_max = 4.12 (√100 + √36) = 4.12 (10 + 6) = 4.12 × 16 = ==65.92 km==

Part (B) — Bangabandhu-1 Ku-Band Downlink Budget:
Given: f = 12 GHz = 12,000 MHz, d = 38,000 km, EIRP = 50 dBW, G/T = 20 dB/K, L_m = 2.5 dB, R_b = 20 Mbps

Step 1 (Downlink FSPL):
FSPL(dB) = 32.45 + 20 log₁₀(38,000) + 20 log₁₀(12,000)
= 32.45 + 20(4.5798) + 20(4.0792)
= 32.45 + 91.60 + 81.58 = ==205.63 dB==

Step 2 (Carrier-to-Noise Density C/N_0):
Formula: [[C|N_0]] = EIRP − FSPL − L_m + [[G|T]] − 10 log₁₀(k)
(এখানে −10 log₁₀(1.38 × 10⁻²³) = +228.6 dBW/K·Hz!)
[[C|N_0]] = 50 − 205.63 − 2.5 + 20 + 228.6 = ==90.47 dB-Hz==

Step 3 (Energy-per-Bit to Noise Density E_b/N_0):
10 log₁₀(R_b) = 10 log₁₀(20 × 10⁶) = 73.01 dB-Hz
[[E_b|N_0]] = [[C|N_0]] − 10 log₁₀(R_b) = 90.47 − 73.01 = ==17.46 dB==
(17.46 dB মানেই চমৎকার লিংক মার্জিন — QPSK/8-PSK-এর 9–10 dB প্রয়োজনের চেয়ে ~7 dB উপরে!)

Answer: (A) d_max = ==65.92 km==; (B) FSPL = ==205.63 dB==, C/N_0 = ==90.47 dB-Hz==, E_b/N_0 = ==17.46 dB==`,
        shortcut: 'GEO Ku-band (12 GHz, ~38,000 km) FSPL সর্বদা ~205.6 dB হয়! আর C-band (4 GHz) হলে প্রায় 9.5 dB কম (~196 dB) হয়! +228.6 সংখ্যাটা Satellite লিংক বাজেটের ম্যাজিক চাবি!'
      },
      {
        title: 'Example 4.5: Cellular Frequency Reuse Cluster, Reuse Ratio, SIR & Sectorization',
        problem: 'A cellular mobile network is allocated a total bandwidth of 25 MHz with 25 kHz simplex channels (paired FDD = 50 kHz per duplex channel). Path loss exponent is n = 4. Compare cluster sizes N = 7 (i = 2, j = 1) and N = 4 (i = 2, j = 0) by finding: (a) co-channel reuse ratio Q = D/R, (b) channels per cell, (c) total system capacity across 28 cells, and (d) worst-case omnidirectional SIR in dB (i_0 = 6) versus 120° sectoring (i_0 = 2) for N = 4.',
        steps: `Given Data:
Total BW = 25 MHz, Duplex channel BW = 50 kHz
Total duplex channels: S = [[25,000 kHz|50 kHz]] = ==500 channels==
Path loss exponent n = 4, Total cells in service area = 28

Step 1 (Cluster Size Verification & Reuse Ratio Q):
• N = 7 (i=2, j=1 ⇒ 2²+2·1+1² = 7): Q_7 = √(3 × 7) = √21 = ==4.583==
• N = 4 (i=2, j=0 ⇒ 2²+0+0 = 4): Q_4 = √(3 × 4) = √12 = ==3.464==

Step 2 (Channels per Cell & System Capacity over 28 cells):
• N = 7: k = [[500|7]] ≈ ==71 ch/cell== | Clusters M = [[28|7]] = 4 ⇒ Total Capacity = 4 × 500 = ==2000 ch==
• N = 4: k = [[500|4]] = ==125 ch/cell== | Clusters M = [[28|4]] = 7 ⇒ Total Capacity = 7 × 500 = ==3500 ch== (+75% ক্যাপাসিটি বৃদ্ধি!)

Step 3 (Worst-Case SIR in dB — Omni i_0 = 6):
Formula: SIR = [[Q^n|i_0]] = [[(3 N)^(n/2)|i_0]]
• N = 7 (Omni, i_0 = 6): SIR = [[21²|6]] = [[441|6]] = 73.50 ⇒ 10 log₁₀(73.50) = ==18.66 dB== (GSM টার্গেট 18 dB পূরণ করে!)
• N = 4 (Omni, i_0 = 6): SIR = [[12²|6]] = [[144|6]] = 24.00 ⇒ 10 log₁₀(24.00) = ==13.80 dB== (অপর্যাপ্ত!)

Step 4 (120° Sectoring on N = 4 — i_0 drops from 6 to 2):
SIR_sect = [[12²|2]] = [[144|2]] = 72.00 ⇒ 10 log₁₀(72.00) = ==18.57 dB== (+4.77 dB উন্নতি!)
(অর্থাৎ 120° সেক্টরিং করায় N = 4 ক্লাস্টারেই N = 7-এর সমান SIR এবং **75% বেশি ক্যাপাসিটি** পাওয়া গেল!)

Answer: N=7: Q = ==4.58==, Cap = ==2000 ch==, SIR = ==18.66 dB== | N=4: Q = ==3.46==, Cap = ==3500 ch==, SIR = ==13.80 dB (Omni)== / ==18.57 dB (120° sectored)==`,
        shortcut: '১২0° সেক্টরিং করলে i_0 ৬ থেকে কমে ২ হয় ⇒ SIR ঠিক ৩ গুণ (+4.77 dB) বাড়ে! এবং 60° সেক্টরিং করলে i_0 = 1 ⇒ SIR ঠিক ৬ গুণ (+7.78 dB) বাড়ে!'
      }
    ],
    setterTraps: [
      'Optical Fiber V-Number ফাঁদ: Single-Mode শর্ত হলো V < 2.405 (2.405 আসলে Bessel J_0(x)-এর প্রথম শূন্যমান!)। এবং সূত্র V = (2π a / λ) × NA-তে অবশ্যই radius (a) বসাবে, diameter (2a) নয়!',
      'Zero Loss বনাম Zero Dispersion উইন্ডো ফাঁদ: Silica ফাইবারে 1310 nm-এ Zero Chromatic Dispersion ঘটে, কিন্তু সর্বনিম্ন Attenuation (~0.2 dB/km) ঘটে 1550 nm-এ! (অনেকেই উল্টো করে ফেলে!)',
      'dBi বনাম dBd এবং dBm বনাম dBW ফাঁদ: 0 dBd (Half-Wave Dipole) = +2.15 dBi। আর dBm = dBW + 30 (1 W = 0 dBW = +30 dBm)। Friis সূত্রে সবসময় একই একক রাখো!',
      'Radio LOS বনাম Optical/Geometric Horizon ফাঁদ: বায়ুমণ্ডলীয় প্রতিসরণের জন্য কার্যকর পৃথিবী ব্যাসার্ধ k = 4/3 ধরে রেডিও LOS d = 4.12(√h_t + √h_r) km (শুধু জ্যামিতিক হলে 3.57 — পরীক্ষায় স্পষ্ট উল্লেখ না থাকলে 4.12 ধরবে!)।',
      'Satellite Uplink বনাম Downlink ফাঁদ: Uplink ফ্রিকোয়েন্সি সর্বদা Downlink-এর চেয়ে বেশি (6/4 GHz, 14/12 GHz, 30/20 GHz) — যাতে আর্থ স্টেশন বেশি লস পুষিয়ে নিতে পারে ও স্যাটেলাইটে কম পাওয়ার লাগে!',
      'Invalid Cellular Cluster Size N ফাঁদ: N = i² + ij + j² হতে হবে। তাই N = 1, 3, 4, 7, 9, 12, 13 বৈধ; কিন্তু N = 2, 5, 6, 8, 10 কখনোই বৈধ হেক্সাগোনাল ক্লাস্টার সাইজ হতে পারে না!'
    ],
    uncommonFramework: 'Optical, Antenna, Satellite বা Cellular-এর যেকোনো আনকমন অঙ্ক ৩-ধাপে নামিয়ে আনো: (১) জ্যামিতি ও প্যারামিটার বের করো — Fiber-এ a/λ/n_1/n_2 → NA → V; Antenna/Sat-এ λ = c/f → FSPL(dB) = 32.45 + 20 log₁₀ d_km + 20 log₁₀ f_MHz; Cellular-এ (i,j) → N → Q = √(3N); (২) সব পাওয়ার মানকে dB ডোমেইনে (dBm বা dBW) একরূপ করো (+228.6 শুধু dBW সিস্টেমে!); (৩) বাস্তবসীমা যাচাই করো — V < 2.405 (SMF), GEO d ≈ 36,000–40,000 km, valid N ∈ {1,3,4,7,9,12...} ও SIR লক্ষ্যমাত্রা ~18 dB!',
    mcqs: [
      {
        q: 'In an optical fiber, total internal reflection (TIR) requires:',
        options: ['n_1 > n_2 and angle of incidence θ_i > θ_c', 'n_1 < n_2 and θ_i < θ_c', 'n_1 = n_2', 'θ_i = 0° (normal incidence)'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'পূর্ণ অভ্যন্তরীণ প্রতিফলনের শর্ত: Core-এর প্রতিসরাঙ্ক Cladding-এর চেয়ে বেশি (==n_1 > n_2==) এবং আপতন কোণ Critical Angle-এর চেয়ে বড় (==θ_i > θ_c==)।'
      },
      {
        q: 'A step-index fiber has core index n_1 = 1.50 and cladding index n_2 = 1.48. Its Numerical Aperture (NA) is approximately:',
        options: ['0.244', '0.020', '0.141', '0.490'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula: NA = √(n_1² − n_2²)\n= √(1.50² − 1.48²) = √(2.25 − 2.1904) = √0.0596 = ==0.244=='
      },
      {
        q: 'The maximum normalized frequency (V-number) for a step-index optical fiber to support single-mode propagation is:',
        options: ['2.405', '1.000', '3.1416', '5.520'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Step-Index Single-Mode শর্ত: V < ==2.405== (Bessel Function J_0(V)-এর প্রথম শূন্যমান!)।'
      },
      {
        q: 'In standard silica optical fiber, minimum attenuation (~0.2 dB/km) and zero chromatic dispersion occur at which wavelengths respectively?',
        options: ['1550 nm and 1310 nm', '1310 nm and 1550 nm', '850 nm and 1310 nm', '1550 nm and 850 nm'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Silica ফাইবারে:\nসর্বনিম্ন Attenuation (~0.2 dB/km): ==1550 nm== (3rd Window)\nZero Chromatic Dispersion: ==1310 nm== (2nd Window)'
      },
      {
        q: 'Which type of dispersion is completely eliminated in a Single-Mode Optical Fiber (SMF)?',
        options: ['Intermodal (Modal) dispersion', 'Material dispersion', 'Waveguide dispersion', 'Polarization mode dispersion (PMD)'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Single-Mode ফাইবারে মাত্র একটিই মোড (LP_01) চলাচল করে বলে ==Intermodal (Modal) dispersion== সম্পূর্ণ শূন্য!'
      },
      {
        q: 'For long-haul high-speed single-mode DWDM optical links, the preferred source and detector pair is:',
        options: ['LASER diode and APD', 'LED and PIN photodiode', 'Incandescent lamp and LDR', 'LED and photovoltaic cell'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'দীর্ঘ দূরত্ব ও Gbps গতিতে সরু স্পেকট্রাম ও উচ্চ পাওয়ারের ==LASER diode== এবং অভ্যন্তরীণ Avalanche Gain যুক্ত ==APD== সেরা।'
      },
      {
        q: 'The radiation resistance R_r and directivity D of a standard resonant half-wave dipole (λ/2) antenna in free space are:',
        options: ['73 Ω and 1.64 (2.15 dBi)', '36.5 Ω and 3.28 (5.15 dBi)', '50 Ω and 1.0 (0 dBi)', '300 Ω and 2.15 (1.64 dBi)'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Half-Wave Dipole (λ/2):\nRadiation Resistance R_r = ==73 Ω==\nDirectivity D = ==1.64== (10 log₁₀ 1.64 = ==2.15 dBi==)'
      },
      {
        q: 'The effective aperture A_e of an antenna with power gain G operating at wavelength λ is given by:',
        options: ['λ² G / (4π)', '4π G / λ²', 'λ G / (2π)', 'π D² G / 4'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'মৌলিক অ্যান্টেনা সূত্র:\nA_e = ==[[λ² G|4π]]== (Isotropic হলে G=1 ⇒ A_e = λ²/4π)'
      },
      {
        q: 'In free-space propagation (Friis equation), if both the carrier frequency f and the distance d are doubled, the Free-Space Path Loss (FSPL) increases by:',
        options: ['12 dB', '6 dB', '3 dB', '24 dB'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'FSPL ∝ (f × d)²\nf দ্বিগুণ (+6 dB) এবং d দ্বিগুণ (+6 dB) ⇒ মোট বৃদ্ধি = 6 + 6 = ==12 dB== (16 গুণ!)'
      },
      {
        q: 'A transmitting antenna is 64 m high and a receiving antenna is 25 m high. The maximum radio line-of-sight (LOS) distance (k = 4/3) is approximately:',
        options: ['53.56 km', '46.41 km', '26.78 km', '89.00 km'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'd_max = 4.12 (√h_t + √h_r)\n= 4.12 (√64 + √25) = 4.12 (8 + 5) = 4.12 × 13 = ==53.56 km=='
      },
      {
        q: 'If the critical frequency of an ionospheric layer is f_c = 6 MHz and the angle of incidence is θ_i = 60°, the Maximum Usable Frequency (MUF) is:',
        options: ['12 MHz', '3 MHz', '6 MHz', '8.48 MHz'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Secant Law:\nMUF = f_c sec θ_i = [[f_c|cos 60°]] = [[6|0.5]] = ==12 MHz=='
      },
      {
        q: 'What is the approximate orbital altitude of a Geostationary (GEO) satellite above the Earth’s equator?',
        options: ['35,786 km', '20,200 km', '1,200 km', '42,164 km'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'GEO অরবিটের উচ্চতা ভূপৃষ্ঠ থেকে ==35,786 km== (পৃথিবীর কেন্দ্র থেকে ব্যাসার্ধ 42,164 km; ভুল করে ব্যাসার্ধ ও উচ্চতা গুলিয়ে ফেলো না!)।'
      },
      {
        q: 'What is the orbital slot position and total transponder count of Bangladesh’s first satellite, Bangabandhu-1 (Bangladesh Satellite-1)?',
        options: ['119.1° East, 40 transponders (26 Ku + 14 C)', '105.5° East, 36 transponders (24 Ku + 12 C)', '119.1° West, 40 transponders (14 Ku + 26 C)', '90.0° East, 24 transponders (Ku only)'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Bangabandhu-1 (Bangladesh Satellite-1):\nঅবস্থান: ==119.1° East== (GEO), মোট ==40 transponders== (26 Ku-band + 14 C-band), গ্রাউন্ড স্টেশন: গাজীপুর ও বেতবুনিয়া!'
      },
      {
        q: 'In satellite communications, why is the uplink frequency always higher than the downlink frequency (e.g., 6/4 GHz or 14/12 GHz)?',
        options: ['Higher path loss at higher frequency is easily compensated by the high-power earth station, while keeping satellite TX power low', 'Lower frequency cannot penetrate the atmosphere', 'To increase rain attenuation on uplink', 'Because antennas work only on uplink'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'উচ্চ ফ্রিকোয়েন্সিতে পাথ লস বেশি — যা শক্তিশালী ==আর্থ স্টেশন== সহজেই পুষিয়ে দেয়, আর নিম্ন ডাউনলিংক ফ্রিকোয়েন্সিতে স্যাটেলাইটের ==সীমিত পাওয়ার== সাশ্রয় হয়।'
      },
      {
        q: 'Which satellite frequency band suffers the LEAST rain fade attenuation, making it ideal for heavy monsoon regions like Bangladesh?',
        options: ['C-band (6/4 GHz)', 'Ku-band (14/12 GHz)', 'Ka-band (30/20 GHz)', 'V-band (50/40 GHz)'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'বৃষ্টির ফোঁটার আকারের তুলনায় তরঙ্গদৈর্ঘ্য বড় বলে ==C-band (6/4 GHz)==-এ Rain Fade সর্বনিম্ন।'
      },
      {
        q: 'Which of the following is NOT a valid hexagonal cellular frequency reuse cluster size (N = i² + ij + j²)?',
        options: ['N = 6', 'N = 7', 'N = 4', 'N = 12'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'বৈধ N = i² + ij + j²: (1,0)→1, (1,1)→3, (2,0)→4, (2,1)→7, (3,0)→9, (2,2)→12।\nকোনো পূর্ণসংখ্যা (i,j)-এর জন্যই N = ==6== পাওয়া যায় না!'
      },
      {
        q: 'For a cellular system with cluster size N = 7, the co-channel reuse ratio Q = D/R is:',
        options: ['4.58', '3.46', '3.00', '6.00'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula: Q = √(3 N)\nN = 7 হলে Q = √(3 × 7) = √21 = ==4.58=='
      },
      {
        q: 'When switching from omnidirectional antennas (6 first-tier interferers) to 120° sectorized antennas (2 interferers) with the same cluster size N, the SIR improves by approximately:',
        options: ['4.77 dB', '3.01 dB', '7.78 dB', '6.02 dB'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'interferer সংখ্যা 6 থেকে কমে 2 হওয়ায় SIR ঠিক [[6|2]] = 3 গুণ বাড়ে:\n10 log₁₀(3) = ==4.77 dB=='
      },
      {
        q: 'Which handoff mechanism is known as "make-before-break" and is characteristically used in CDMA (3G) networks?',
        options: ['Soft handoff', 'Hard handoff', 'Frequency handoff', 'Passive handoff'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: '==Soft handoff==-এ পুরোনো বেস স্টেশন ছাড়ার আগেই নতুন বেস স্টেশনের সাথে সংযোগ স্থাপিত হয় (Make-before-break — CDMA/3G)।'
      },
      {
        q: 'Which multiple-access schemes are used in 4G LTE Downlink and Uplink respectively?',
        options: ['OFDMA (Downlink) and SC-FDMA (Uplink)', 'TDMA and FDMA', 'CDMA and OFDMA', 'FDMA and TDMA'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '4G LTE-তে ডাউনলিংকে ==OFDMA== এবং মোবাইলের ব্যাটারি বাঁচাতে (কম PAPR) আপলিংকে ==SC-FDMA== ব্যবহৃত হয়।'
      }
    ],
    written: [
      {
        q: 'Derive the expressions for Critical Angle (θ_c), Acceptance Angle (θ_a), and Numerical Aperture (NA) of a step-index optical fiber from Snell’s Law. Explain the physical significance of V-number and distinguish between Single-Mode, Step-Index Multi-Mode, and Graded-Index Multi-Mode fibers.',
        marks: '10 Marks • BCS Technical EEE 200 Written / BTCL AE',
        framework: '1. Geometry ray entry air(n_0)→core(n_1)→cladding(n_2) | 2. Derive sin θ_c = n_2/n_1 | 3. Apply Snell law at end-face to prove NA = sin θ_a = √(n_1²−n_2²) ≈ n_1√(2Δ) | 4. Explain V < 2.405 & compare 3 fiber types.',
        diagram: 'fig-cc-fiber-cellular',
        modelAnswer: `Step 1 (Critical Angle θ_c Derivation):
Core (n_1) থেকে Cladding (n_2)-এ আপতন কোণ θ_c হলে প্রতিসরণ কোণ 90° হয়। Snell’s Law:
n_1 sin θ_c = n_2 sin 90° = n_2 ⇒ sin θ_c = ==[[n_2|n_1]]==
(TIR শর্ত: আপতন কোণ θ_i > θ_c এবং n_1 > n_2)।

Step 2 (Acceptance Angle θ_a & Numerical Aperture NA Derivation):
ফাইবারের প্রবেশমুখে বাতাস (n_0 = 1) থেকে θ_a কোণে আলো ঢুকে কোরে θ_r কোণে প্রতিসরিত হলে:
n_0 sin θ_a = n_1 sin θ_r
কোর-ক্ল্যাডিং সীমায় ঠিক Critical Angle হলে সমকোণী ত্রিভুজ থেকে θ_r = 90° − θ_c ⇒ sin θ_r = cos θ_c = √(1 − sin² θ_c) = √(1 − [[n_2²|n_1²]])।
মান বসালে:
NA = n_0 sin θ_a = n_1 √(1 − [[n_2²|n_1²]]) = ==√(n_1² − n_2²)==
ক্ষুদ্র পার্থক্য Δ = [[n_1 − n_2|n_1]] ≪ 1 হলে (n_1 + n_2 ≈ 2 n_1):
NA ≈ ==n_1 √(2 Δ)==

Step 3 (V-Number ও ৩ ধরনের ফাইবারের তুলনা):
V = [[2π a|λ]] NA। এটি ফাইবারে কয়টি আলোক মোড চলতে পারবে তা নির্ধারণ করে:
• **Single-Mode Step-Index (SMF):** V < ==2.405==, কোর 8–10 μm, মাত্র ১টি মোড (LP_01) ⇒ Modal Dispersion শূন্য! দীর্ঘ সাবমেরিন ও ব্যাকবোন লিংকে ব্যবহৃত।
• **Multi-Mode Step-Index (MMF):** V ≫ 2.405, কোর 50–100 μm, মোড সংখ্যা M ≈ [[V²|2]] ⇒ উচ্চ Modal Dispersion, কেবল স্বল্প দূরত্বে (< 500 m)।
• **Graded-Index Multi-Mode (GRIN):** কোর 50/62.5 μm, কেন্দ্র থেকে প্রান্তে n প্যারাবোলিকভাবে কমে (M ≈ [[V²|4]]) — বাইরের রশ্মি দ্রুত চলে বলে সব রশ্মি প্রায় একসাথে পৌঁছায় (ডিসপারশন অনেক কম!)।`
      },
      {
        q: 'Derive the Friis Transmission Equation for free-space radio communication and express Free-Space Path Loss (FSPL) in dB (d in km, f in MHz). Also state the physical significance of antenna effective aperture A_e and verify dBi vs dBd.',
        marks: '10 Marks • CAAB AE / PGCB AE',
        framework: '1. Power density S = P_t G_t / (4π d²) | 2. Multiply by RX effective aperture A_e = λ² G_r / (4π) | 3. Derive Friis formula & FSPL(dB) = 32.45 + 20 log(d_km) + 20 log(f_MHz) | 4. Show 0 dBd = 2.15 dBi.',
        modelAnswer: `Step 1 (Power Density at Distance d):
ট্রান্সমিটার পাওয়ার P_t ও গেইন G_t হলে দূরত্ব d-তে (দূরবর্তী ক্ষেত্র / Far-Field) আইসোট্রপিক গোলকের পৃষ্ঠে পাওয়ার ঘনত্ব:
S = [[P_t G_t|4π d²]] (W/m²)

Step 2 (Effective Aperture ও Received Power):
রিসিভিং অ্যান্টেনার কার্যকর সংগ্রহ ক্ষেত্রফল (Effective Aperture):
A_e = ==[[λ² G_r|4π]]== (m²)
অতএব রিসিভড পাওয়ার P_r = S × A_e:
P_r = ([[P_t G_t|4π d²]]) × ([[λ² G_r|4π]]) = ==P_t G_t G_r ([[λ|4π d]])²==
এটিই বিখ্যাত **Friis Transmission Equation**!

Step 3 (Free-Space Path Loss — FSPL in dB):
FSPL = ([[4π d|λ]])² = ([[4π d f|c]])²
d কে km (×10³), f কে MHz (×10⁶) ও c = 3 × 10⁸ m/s বসালে:
[[4π × 10³ × 10⁶|3 × 10⁸]] = [[40π|3]] = 41.888
FSPL(dB) = 20 log₁₀(41.888) + 20 log₁₀(d_km) + 20 log₁₀(f_MHz)
= ==32.45 + 20 log₁₀(d_km) + 20 log₁₀(f_MHz)== dB
অর্থাৎ: P_r(dBm) = P_t(dBm) + G_t(dBi) + G_r(dBi) − FSPL(dB)।

Step 4 (dBi বনাম dBd):
• dBi = Isotropic (D = 1, 0 dBi)-এর সাপেক্ষে গেইন।
• dBd = Half-Wave Dipole (D = 1.64, 2.15 dBi)-এর সাপেক্ষে গেইন।
∴ G_dBi = ==G_dBd + 2.15 dB==।`
      },
      {
        q: 'Explain the architecture of a GEO satellite communication link and list key specifications of Bangabandhu-1 (Bangladesh Satellite-1). Derive the satellite Carrier-to-Noise Density formula (C/N_0) and discuss why C-band resists rain fade better than Ku/Ka-band.',
        marks: '10 Marks • BTCL AE / BCS Technical EEE',
        framework: '1. GEO altitude 35,786 km, delay, 3-sat coverage & transponder | 2. List Bangabandhu-1 (119.1°E, 40 transponders, 26 Ku + 14 C, Gazipur/Betbunia) | 3. Derive C/N_0 = EIRP − FSPL − L_m + G/T + 228.6 | 4. Explain wavelength vs raindrop scattering.',
        modelAnswer: `Step 1 (GEO Satellite Architecture):
Geostationary Earth Orbit (GEO) বিষুবরেখার উপরে **35,786 km** উচ্চতায় (কক্ষপথ ব্যাসার্ধ 42,164 km) অবস্থান করে এবং পৃথিবীর আবর্তনকালের সাথে সিঙ্ক্রোনাইজড থাকায় আকাশে স্থির দেখায়। মাত্র **৩টি GEO স্যাটেলাইট** (120° ব্যবধানে) মেরু অঞ্চল ছাড়া সমগ্র পৃথিবী কভার করতে পারে। রাউন্ড-ট্রিপ প্রোপাগেশন ডিলে ≈ 240–280 ms। ট্রান্সপন্ডার Uplink গ্রহণ করে, LNA ও Mixer দিয়ে ডাউন-কনভার্ট (যেমন 6 GHz → 4 GHz) করে এবং HPA (TWTA/SSPA) দিয়ে পৃথিবীতে পাঠায়।

Step 2 (Bangabandhu-1 / Bangladesh Satellite-1 Specifications):
• উৎক্ষেপণ: ১১ মে ২০১৮ (SpaceX Falcon 9); নির্মাতা: Thales Alenia Space (Spacebus 4000B2)
• অরবিটাল অবস্থান: ==119.1° East (GEO)==
• ট্রান্সপন্ডার: মোট ==40টি== (==26টি Ku-band== + ==14টি C-band==)
• গ্রাউন্ড স্টেশন: গাজীপুর (প্রাথমিক) ও বেতবুনিয়া, রাঙামাটি (ব্যাকআপ)
• আয়ুষ্কাল: ১৫ বছর; DTH (Akash), ব্যাংকিং, টেলিমেডিসিন ও ব্রডকাস্টিংয়ে ব্যবহৃত।

Step 3 (Link Budget: C/N_0 Derivation):
রিসিভড ক্যারিয়ার পাওয়ার: C = P_t G_t G_r / (FSPL × L_m) = EIRP × G_r / (FSPL × L_m)
রিসিভার নয়েজ ডেনসিটি: N_0 = k T_sys (W/Hz)
অনুপাত নিলে: [[C|N_0]] = EIRP × [[1|FSPL × L_m]] × ([[G_r|T_sys]]) × [[1|k]]
ডেসিবেলে (−10 log₁₀(1.38 × 10⁻²³) = +228.6):
[[C|N_0]] (dB-Hz) = ==EIRP (dBW) − FSPL (dB) − L_m (dB) + [[G|T]] (dB/K) + 228.6==
এবং [[E_b|N_0]] = [[C|N_0]] − 10 log₁₀(R_b)।

Step 4 (C-band বনাম Ku/Ka-band Rain Fade):
10 GHz-এর নিচে (C-band: 6/4 GHz, λ ≈ 5–7.5 cm) বৃষ্টির ফোঁটার (1–4 mm) তুলনায় তরঙ্গদৈর্ঘ্য অনেক বড় হওয়ায় শোষণ ও বিক্ষেপণ নগণ্য। কিন্তু Ku (12–14 GHz) ও Ka (20–30 GHz, λ ≈ 1–1.5 cm) ব্যান্ডে তরঙ্গদৈর্ঘ্য বৃষ্টির ফোঁটার কাছাকাছি হওয়ায় প্রবল **Rain Fade** ঘটে!`
      },
      {
        q: 'Explain the concept of cellular frequency reuse using hexagonal geometry. Derive the relation Q = D/R = √(3N) for cluster size N = i² + ij + j², and show how worst-case Signal-to-Interference Ratio (SIR) depends on N, path loss exponent n, and sectorization (omni vs 120° vs 60°).',
        marks: '10 Marks • BCS Technical EEE 200 Written / BUET AE',
        framework: '1. Why hexagons & non-overlapping tiling | 2. Derive D = R√(3N) using 60° oblique axes (i, j) law of cosines | 3. Derive SIR = (√(3N))^n / i_0 | 4. Compare omni (6), 120° (2) & 60° (1) sectoring.',
        diagram: 'fig-cc-fiber-cellular',
        modelAnswer: `Step 1 (Hexagonal Geometry & Reuse Cluster):
বৃত্তে ফাঁকা স্থান থাকে, তাই একই ব্যাসার্ধের কোনো ফাঁকা না রেখে সমতল ঢাকতে ও কেন্দ্র থেকে সমদূরত্ব বজায় রাখতে **ষড়ভুজ (Hexagon)** ব্যবহৃত হয়। পার্শ্ববর্তী দুটি সেলের কেন্দ্রের দূরত্ব = √3 R (যেখানে R = ষড়ভুজের কেন্দ্র থেকে শীর্ষের দূরত্ব)।

Step 2 (Derivation of Reuse Distance D & Ratio Q):
একটি ক্লাস্টারে i ধাপ u-অক্ষে ও 60° কোণে v-অক্ষে j ধাপ গিয়ে পরবর্তী Co-channel সেলের কেন্দ্রে পৌঁছালে কোসাইন সূত্র অনুযায়ী:
D² = (i √3 R)² + (j √3 R)² + 2 (i √3 R)(j √3 R) cos 60°
যেহেতু cos 60° = [[1|2]]:
D² = 3 R² (i² + i j + j²)
মোট ক্লাস্টার সাইজ (ক্ষেত্রফলের অনুপাত): N = ==i² + i j + j²== (যেমন N = 1, 3, 4, 7, 9, 12...)।
অতএব:
D = R √(3 N) ⇒ **Co-channel Reuse Ratio:** Q = [[D|R]] = ==√(3 N)==

Step 3 (Worst-Case SIR ও Path Loss Exponent n):
প্রথম-স্তরে (First-tier) i_0 টি Co-channel ইন্টারফিয়ারিং বেস স্টেশন সমদূরত্ব D-তে থাকলে এবং প্রোপাগেশন লস ∝ d^(−n) হলে (মোবাইল সেল প্রান্তে R দূরত্বে):
SIR = [[S|I]] = [[R^(−n)|i_0 D^(−n)]] = [[1|i_0]] ([[D|R]])^n = ==[[(√(3 N))^n|i_0]]==

Step 4 (Sectorization-এর প্রভাব — N = 7, n = 4):
• **Omnidirectional (360°):** i_0 = 6 ⇒ SIR = [[21²|6]] = 73.5 ⇒ ==18.66 dB==
• **120° Sectoring (3 sectors/cell):** i_0 কমে ==2== ⇒ SIR = [[21²|2]] = 220.5 ⇒ ==23.43 dB== (+4.77 dB উন্নতি!)
• **60° Sectoring (6 sectors/cell):** i_0 কমে ==1== ⇒ SIR = [[21²|1]] = 441.0 ⇒ ==26.44 dB== (+7.78 dB উন্নতি!)
উচ্চ SIR পাওয়ায় ছোট N (যেমন N = 4 বা 3) ব্যবহার করে সিস্টেম ক্যাপাসিটি ব্যাপক বাড়ানো যায়!`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
