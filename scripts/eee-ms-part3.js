// Electrical Measurements, Instrumentation, Electromagnetics & Signals — Part 3: Chapters 8 to 10 (Book 6 of 6)
// BCS Technical EEE 200 Written + BUET / PGCB / BPDB / DESCO / DPDC / BTCL AE
// Reference: A.V. Oppenheim & A.S. Willsky, B.P. Lathi, Proakis & Manolakis, S.O. Kasap, B.L. Theraja

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Fourier Series, CTFT, ESD/PSD, Sampling & DFT/FFT
  // =========================================================================
  {
    id: 'eee-ms-ch8-fourier-series-transform',
    title: 'Chapter 8: Fourier Series, Continuous-Time Fourier Transform (CTFT), ESD/PSD, Sampling & DFT/FFT',
    textbook: 'Oppenheim & Willsky (Ch. 3, 4 & 7) • B.P. Lathi (Ch. 6–8) • Proakis & Manolakis (Ch. 6–8) • BCS Technical EEE 200 Written & BUET / BTCL / PGCB AE',
    basicsBn: 'ফুরিয়ার বিশ্লেষণ (Fourier Analysis) হলো টাইম-ডোমেইন সিগন্যালকে ফ্রিকোয়েন্সি-ডোমেইনে দেখার সবচেয়ে শক্তিশালী গাণিতিক চশমা। যেকোনো পর্যায়বৃত্ত (Periodic) সিগন্যালকে অসীম সংখ্যক সাইন-কোসাইন বা কমপ্লেক্স এক্সপোনেনশিয়াল হারমোনিকের সমষ্টি হিসেবে প্রকাশ করার পদ্ধতি হলো Fourier Series (CTFS), আর অপর্যায়বৃত্ত (Aperiodic) শক্তি/পাওয়ার সিগন্যালকে নিরবচ্ছিন্ন স্পেকট্রামে রূপান্তরের পদ্ধতি হলো Continuous-Time Fourier Transform (CTFT)। ইলেকট্রিক্যাল ইঞ্জিনিয়ারিংয়ে পাওয়ার সিস্টেম হারমোনিক্স (THD), অ্যানালগ/ডিজিটাল ফিল্টার ডিজাইন, কমিউনিকেশন মডুলেশন, ESD/PSD এবং ADC-এর Nyquist Sampling Theorem (f_s ≥ 2 f_m) ও Aliasing বোঝার জন্য এই অধ্যায় অপরিহার্য। BCS Technical EEE 200 Written এবং BUET, BTCL, PGCB ও BPDB AE পরীক্ষায় Symmetry দেখে হারমোনিক বাদ দেওয়া, Parseval Power/Energy গণনা, rect-sinc Duality, Undersampling Alias Frequency এবং DFT/FFT জটিলতার (N² বনাম (N/2) log₂ N) তুলনা থেকে প্রতি বছরই সরাসরি প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Trigonometric & Complex Exponential Fourier Series, Dirichlet Conditions & Waveform Symmetry',
        body: 'মৌলিক পর্যায়কাল T_0 ও মৌলিক কৌণিক কম্পাঙ্ক ω_0 = [[2π|T_0]] বিশিষ্ট যেকোনো পর্যায়বৃত্ত সিগন্যাল x(t)-কে হারমোনিক ফ্রিকোয়েন্সি nω_0-এর রৈখিক সমষ্টি হিসেবে লেখা যায়। তবে এই সিরিজ কনভার্জ করার জন্য তিনটি Dirichlet শর্ত পূরণ হতে হয়।',
        bullets: [
          'Trigonometric Fourier Series: **x(t) = a_0 + Σ [a_n cos(nω_0 t) + b_n sin(nω_0 t)]** (n = 1 থেকে ∞)। সহগসমূহ: a_0 = [[1|T_0]] ∫ x(t) dt (DC গড় মান), a_n = [[2|T_0]] ∫ x(t) cos(nω_0 t) dt, b_n = [[2|T_0]] ∫ x(t) sin(nω_0 t) dt। (মনে রাখো: কোনো বইয়ে [[a_0|2]] লেখা হয়, তখন a_0 = [[2|T_0]] ∫ x(t) dt হয় — সূত্র দুটো একই!)',
          'Complex Exponential Fourier Series: **x(t) = Σ c_n e^(jnω_0 t)** (n = −∞ থেকে +∞), যেখানে **c_n = [[1|T_0]] ∫ x(t) e^(−jnω_0 t) dt**। বাস্তব সিগন্যালের জন্য c_−n = c_n* (Conjugate Symmetry) এবং সহগের সম্পর্ক: c_0 = a_0, **c_n = [[a_n − j b_n|2]]**, c_−n = [[a_n + j b_n|2]], ∣c_n∣ = [[√(a_n² + b_n²)|2]]।',
          'Dirichlet-এর ৩টি শর্ত (Sufficient Conditions): এক পর্যায়কাল T_0-এর মধ্যে x(t)-এর (১) **Absolute Integrability** (∫ ∣x(t)∣ dt < ∞), (২) **সসীম সংখ্যক Maxima ও Minima**, এবং (৩) **সসীম সংখ্যক Finite Discontinuity** থাকতে হবে। ডিসকন্টিনিউটি বিন্দুতে সিরিজটি বাম ও ডান সীমার গড় মান [[x(t⁺) + x(t⁻)|2]]-এ কনভার্জ করে।',
          'Even Symmetry (জোড় প্রতিসাম্য — x(−t) = x(t)): কেবল DC ও **Cosine পদ** (a_0, a_n) থাকে; **b_n = 0** এবং c_n বাস্তব ও জোড় হয়। যেমন: cos(ω_0 t), ফুল-ওয়েভ রেকটিফায়ার আউটপুট, মূলবিন্দুতে কেন্দ্রিক স্কয়ার/ট্রায়াঙ্গুলার ওয়েভ।',
          'Odd Symmetry (বিজোড় প্রতিসাম্য — x(−t) = −x(t)): কেবল **Sine পদ** (b_n) থাকে; **a_0 = 0, a_n = 0** এবং c_n বিশুদ্ধ কাল্পনিক ও বিজোড় হয়। যেমন: sin(ω_0 t), মূলবিন্দুতে শূন্য-ক্রসিং স্কয়ার ওয়েভ বা সটুথ ওয়েভ।',
          'Half-Wave Symmetry (অর্ধ-তরঙ্গ প্রতিসাম্য — x(t ± T_0/2) = −x(t)): এতে **a_0 = 0** এবং **সকল জোড় হারমোনিক (n = 2, 4, 6...) শূন্য** হয় — কেবল **বিজোড় হারমোনিক (n = 1, 3, 5...)** উপস্থিত থাকে! (এটি Even বা Odd-এর সাথে মিললে Quarter-Wave Symmetry হয় এবং কেবল অর্ধ-চক্রের অর্ধেক, অর্থাৎ [[T_0|4]]-এ ইন্টিগ্রেশন করলেই চলে।)'
        ]
      },
      {
        heading: 'Parseval’s Power Theorem, Line Spectra & Gibbs Phenomenon',
        body: 'পর্যায়বৃত্ত সিগন্যাল হলো **Power Signal** — এর মোট শক্তি অসীম কিন্তু গড় পাওয়ার সসীম। Parseval-এর পাওয়ার উপপাদ্য টাইম-ডোমেইন ও ফ্রিকোয়েন্সি-ডোমেইনের গড় পাওয়ারের নিখুঁত সমতা স্থাপন করে এবং ইঞ্জিনিয়ারিংয়ে RMS ও THD নির্ণয়ে সরাসরি ব্যবহৃত হয়।',
        bullets: [
          'Parseval’s Power Theorem (Trigonometric রূপ): **P_avg = [[1|T_0]] ∫ ∣x(t)∣² dt = a_0² + [[1|2]] Σ (a_n² + b_n²)**। অর্থাৎ মোট গড় পাওয়ার = DC পাওয়ার + প্রতিটি হারমোনিক কম্পোনেন্টের RMS বর্গের সমষ্টি!',
          'Parseval’s Power Theorem (Exponential রূপ): **P_avg = Σ ∣c_n∣²** (n = −∞ থেকে +∞) = ∣c_0∣² + 2 Σ ∣c_n∣² (n = 1 থেকে ∞, বাস্তব সিগন্যালের জন্য)।',
          'RMS মান ও THD (Total Harmonic Distortion): যেকোনো নন-সাইনুসয়েডাল ভোল্টেজের **V_rms = √(P_avg) = √(V_0² + V_1,rms² + V_2,rms² + ...)** এবং **%THD = [[√(V_2,rms² + V_3,rms² + ...)|V_1,rms]] × 100%**। পাওয়ার ইলেকট্রনিক্স ও গ্রিড কোয়ালিটিতে IEEE-519 স্ট্যান্ডার্ড THD সীমা বেঁধে দেয়।',
          'Line Spectrum (Discrete Spectrum): পর্যায়বৃত্ত সিগন্যালের স্পেকট্রাম কেবল ω = nω_0 বিচ্ছিন্ন বিন্দুগুলোতে ইম্পালস বা রেখা হিসেবে থাকে (Double-sided Magnitude ∣c_n∣ জোড় এবং Phase ∠c_n বিজোড়)।',
          'Roll-off Rate (স্মুথনেসের সাথে সহগের ক্ষয়): সিগন্যালে ডিসকন্টিনিউটি থাকলে (যেমন স্কয়ার ওয়েভ) সহগ **[[1|n]]** হারে ধীর গতিতে কমে; সিগন্যাল ধারাবাহিক কিন্তু ঢালে ডিসকন্টিনিউটি থাকলে (ট্রায়াঙ্গুলার ওয়েভ) সহগ **[[1|n²]]** হারে দ্রুত কমে!',
          'Gibbs Phenomenon: স্কয়ার ওয়েভের মতো জাম্প ডিসকন্টিনিউটিযুক্ত সিগন্যালকে সসীম সংখ্যক হারমোনিক (N) দিয়ে পুনর্গঠন করলে ডিসকন্টিনিউটির ঠিক পাশে একটি **~9% (সঠিক মান 8.95%) ওভারশুট স্পাইক** সর্বদা থেকে যায়। N → ∞ করলেও পিকের উচ্চতা কমে না, কেবল প্রস্থ শূন্যের দিকে সঙ্কুচিত হয়!'
        ]
      },
      {
        heading: 'Continuous-Time Fourier Transform (CTFT) & Essential Transform Pairs',
        body: 'পর্যায়কাল T_0 → ∞ করে দিলে বিচ্ছিন্ন লাইন স্পেকট্রাম একটানা (Continuous) ফ্রিকোয়েন্সি ফাংশন X(ω)-এ পরিণত হয়। এটাই Continuous-Time Fourier Transform (CTFT) — যা অপর্যায়বৃত্ত সিগন্যালের ফ্রিকোয়েন্সি কনটেন্ট বিশ্লেষণ ও LTI সিস্টেমের Frequency Response H(ω) নির্ণয়ে ব্যবহৃত হয়।',
        diagram: 'fig-sig-fourier-z',
        bullets: [
          'Analysis (Forward) ও Synthesis (Inverse) সমীকরণ: **X(ω) = ∫ x(t) e^(−jωt) dt** এবং **x(t) = [[1|2π]] ∫ X(ω) e^(jωt) dω** (উভয় ইন্টিগ্রাল −∞ থেকে +∞)। হার্টজ ফর্ম (f)-এ কোনো [[1|2π]] ফ্যাক্টর থাকে না: X(f) = ∫ x(t) e^(−j2πft) dt এবং x(t) = ∫ X(f) e^(j2πft) df!',
          'Impulse ও Constant জোড়া: **δ(t) ↔ 1** (ইম্পালসে সকল ফ্রিকোয়েন্সি সমান শক্তিতে বিদ্যমান — White Spectrum) এবং বিপরীতক্রমে **1 ↔ 2π δ(ω) = δ(f)** (DC সিগন্যালের সমস্ত শক্তি শুধু ω = 0 তে)।',
          'Causal Exponential ও Unit Step: **e^(−at) u(t) ↔ [[1|a + jω]]** (a > 0; এর ম্যাগনিটিউড [[1|√(a² + ω²)]] ও ফেজ −tan^-1(ω/a))। Unit Step **u(t) ↔ π δ(ω) + [[1|jω]]** (কারণ DC গড় মান 1/2!) এবং Signum **sgn(t) ↔ [[2|jω]]**।',
          'Rectangular Pulse ও Sinc জোড়া: **rect([[t|τ]]) ↔ τ sinc(fτ) = τ [[sin(ωτ/2)|ωτ/2]]**। এখানে প্রথম শূন্য-ক্রসিং (Null) ঘটে **f = ±[[1|τ]]** অর্থাৎ ω = ±[[2π|τ]]-এ! টাইমে পালস যত সরু (τ ছোট), ফ্রিকোয়েন্সিতে sinc তত চওড়া (ব্যান্ডউইথ বেশি)।',
          'Sinusoidal Signals: Euler সূত্র প্রয়োগে **cos(ω_0 t) ↔ π [δ(ω − ω_0) + δ(ω + ω_0)]** এবং **sin(ω_0 t) ↔ jπ [δ(ω + ω_0) − δ(ω − ω_0)]** (চিহ্ন লক্ষ্য রাখো: δ(ω + ω_0) পজিটিভ ও δ(ω − ω_0) নেগেটিভ!)।',
          'Gaussian Pulse: **e^(−at²) ↔ √([[π|a]]) e^(−ω²/(4a))** — একমাত্র গাণিতিক ফাংশন যার ফুরিয়ার ট্রান্সফর্ম নিজেই একই আকৃতির Gaussian (সর্বনিম্ন Time-Bandwidth গুণফল Δt·Δf = [[1|4π]])।'
        ]
      },
      {
        heading: 'CTFT Properties: Shift, Scaling, Differentiation, Integration, Convolution & Duality',
        body: 'প্রতিটি সমস্যায় ইন্টিগ্রেশন না করে ফুরিয়ার ট্রান্সফর্মের মৌলিক ধর্মগুলো ব্যবহার করে সেকেন্ডের মধ্যেই জটিল সিগন্যালের স্পেকট্রাম ও LTI সিস্টেমের রেসপন্স বের করা যায়।',
        bullets: [
          'Linearity ও Time/Frequency Shifting: **a x_1(t) + b x_2(t) ↔ a X_1(ω) + b X_2(ω)**। **Time Shift:** x(t − t_0) ↔ **e^(−jωt_0) X(ω)** (ম্যাগনিটিউড অপরিবর্তিত থাকে, কেবল ফেজে −ωt_0 লিনিয়ার শিফট যোগ হয়!)। **Frequency Shift (Modulation):** e^(jω_0 t) x(t) ↔ **X(ω − ω_0)** এবং x(t) cos(ω_0 t) ↔ [[1|2]] [X(ω − ω_0) + X(ω + ω_0)]।',
          'Time Scaling ও Time Reversal: **x(at) ↔ [[1|∣a∣]] X([[ω|a]])**। টাইমে সিগন্যাল সংকুচিত করলে (∣a∣ > 1) ফ্রিকোয়েন্সিতে প্রসারিত হয় এবং উল্টোটাও সত্য (Time-Bandwidth Reciprocity!)। বিশেষ ক্ষেত্র a = −1: x(−t) ↔ X(−ω)।',
          'Time Differentiation ও Integration: **[[dx(t)|dt]] ↔ jω X(ω)** (হাই-ফ্রিকোয়েন্সি বুস্ট করে — যেমন HPF); সাধারণভাবে d^n x/dt^n ↔ (jω)^n X(ω)। **Integration:** ∫ x(τ) dτ (−∞ থেকে t) ↔ **[[X(ω)|jω]] + π X(0) δ(ω)** (X(0) ≠ 0 হলে ইম্পালস পদ ভুলবে না!)।',
          'Frequency Differentiation (Moment Property): **(−jt) x(t) ↔ [[dX(ω)|dω]]**, অর্থাৎ **t x(t) ↔ j [[dX(ω)|dω]]**। যেমন t e^(−at) u(t) ↔ [[1|(a + jω)²]]।',
          'Convolution ↔ Multiplication (DSP ও কমিউনিকেশনের প্রাণ!): টাইম-ডোমেইন কনভোলিউশন ফ্রিকোয়েন্সিতে সাধারণ গুণ: **x(t) * h(t) ↔ X(ω) H(ω)**; এবং টাইমে গুণ করলে ফ্রিকোয়েন্সিতে কনভোলিউশন: **x(t) y(t) ↔ [[1|2π]] [X(ω) * Y(ω)]**।',
          'Duality (Symmetry) Property: যদি x(t) ↔ X(ω) হয়, তবে **X(t) ↔ 2π x(−ω)** (অথবা হার্টজ ফর্মে X(t) ↔ x(−f))! এর ফলেই rect ↔ sinc থেকে সরাসরি **sinc(2Wt) ↔ [[1|2W]] rect([[f|2W]])** (আদর্শ Low-Pass Filter) পাওয়া যায়!'
        ]
      },
      {
        heading: 'Energy Spectral Density (ESD), Power Spectral Density (PSD) & Parseval’s Energy Theorem',
        body: 'কোনো এনার্জি সিগন্যালের মোট শক্তি বা পাওয়ার সিগন্যালের মোট গড় পাওয়ার কোন ফ্রিকোয়েন্সি ব্যান্ডে কতটুকু কেন্দ্রীভূত আছে, তা পরিমাপের জন্য ESD ও PSD ব্যবহৃত হয়।',
        bullets: [
          'Parseval’s Energy Theorem: এনার্জি সিগন্যাল x(t)-এর মোট শক্তি **E = ∫ ∣x(t)∣² dt = [[1|2π]] ∫ ∣X(ω)∣² dω = ∫ ∣X(f)∣² df** (সব ইন্টিগ্রাল −∞ থেকে +∞)।',
          'Energy Spectral Density (ESD): **Ψ_x(ω) = ∣X(ω)∣²** (একক: J/(rad/s)) অথবা **Ψ_x(f) = ∣X(f)∣²** (একক: J/Hz)। এটি সর্বদা অ-ঋণাত্মক ও বাস্তব সিগন্যালের জন্য জোড় ফাংশন। ফিল্টার আউটপুটে ESD: **Ψ_y(ω) = ∣H(ω)∣² Ψ_x(ω)**।',
          'Wiener-Khinchin Theorem (Autocorrelation সম্পর্ক): এনার্জি সিগন্যালের Autocorrelation R_xx(τ) ও ESD পরস্পরের ফুরিয়ার ট্রান্সফর্ম জোড়া: **R_xx(τ) ↔ Ψ_x(ω) = ∣X(ω)∣²**। পাওয়ার সিগন্যালের জন্য **R_xx(τ) ↔ S_xx(ω) (PSD)**!',
          'Power Spectral Density (PSD): পর্যায়বৃত্ত বা র‍্যান্ডম পাওয়ার সিগন্যালের জন্য **S_xx(ω) = lim (T→∞) [[∣X_T(ω)∣²|T]]** (একক: W/Hz)। মোট গড় পাওয়ার P = R_xx(0) = [[1|2π]] ∫ S_xx(ω) dω এবং ফিল্টার আউটপুটে **S_yy(ω) = ∣H(ω)∣² S_xx(ω)**।',
          'White Noise-এর PSD: আদর্শ থার্মাল/হোয়াইট নয়েজের PSD সব ফ্রিকোয়েন্সিতে সমান ধ্রুবক **S_nn(f) = [[N_0|2]]** (Double-sided, W/Hz), আর এর Autocorrelation হলো মূলবিন্দুতে ইম্পালস **R_nn(τ) = [[N_0|2]] δ(τ)**।',
          'Effective / 99% Energy Bandwidth: যেহেতু e^(−at) u(t)-এর মতো সিগন্যাল অসীম ব্যান্ডউইথের হয়, তাই ব্যবহারিকভাবে একটি নির্দিষ্ট ফ্রিকোয়েন্সি ব্যান্ড −W থেকে +W-এর মধ্যে মোট শক্তির শতকরা অংশ **[[E_W|E_total]] = [[1|π E_total]] ∫ ∣X(ω)∣² dω** (0 থেকে W পর্যন্ত) দিয়ে পরিমাপ করা হয়।'
        ]
      },
      {
        heading: 'Nyquist Sampling Theorem, Aliasing, DTFT & DFT/FFT Complexity Basics',
        body: 'অবিচ্ছিন্ন অ্যানালগ সিগন্যালকে ডিজিটাল প্রসেসরে (DSP / মাইক্রোকন্ট্রোলার) নেওয়ার সেতুবন্ধন হলো Sampling, এবং কম্পিউটারে ফ্রিকোয়েন্সি স্পেকট্রাম গণনার অ্যালগরিদম হলো DFT ও FFT।',
        bullets: [
          'Nyquist-Shannon Sampling Theorem: সর্বোচ্চ ফ্রিকোয়েন্সি f_m (ω_m) সীমাবদ্ধ (Bandlimited) কোনো সিগন্যালকে কোনো তথ্য না হারিয়ে নিখুঁতভাবে পুনরুদ্ধার করতে হলে স্যাম্পলিং রেট অবশ্যই **f_s ≥ 2 f_m** (বা ω_s ≥ 2 ω_m) হতে হবে। এখানে **f_N = 2 f_m** হলো **Nyquist Rate** এবং **T_N = [[1|2 f_m]]** হলো **Nyquist Interval**।',
          'Sampling-এর স্পেকট্রাল প্রভাব ও Aliasing: ইমপালস ট্রেইন দিয়ে স্যাম্পলিং করলে মূল স্পেকট্রাম X(f) প্রতি f_s পরপর পুনরাবৃত্ত হয়: **X_s(f) = f_s Σ X(f − k f_s)**। যদি **f_s < 2 f_m (Undersampling)** হয়, তবে পাশের স্পেকট্রামগুলো পরস্পর ওভারল্যাপ করে — একে **Aliasing** বলে। এতে উচ্চ ফ্রিকোয়েন্সি f ছদ্মবেশে নিম্ন ফ্রিকোয়েন্সি **f_alias = ∣f − k f_s∣ ≤ [[f_s|2]]** রূপে ধরা পড়ে!',
          'Anti-Aliasing Filter ও Reconstruction: স্যাম্পলিংয়ের আগে অবাঞ্ছিত f > f_s/2 অংশ ছেঁটে ফেলার জন্য একটি অ্যানালগ লো-পাস **Anti-Aliasing Filter** ব্যবহার করা হয় (বাস্তবে ট্রানজিশন ব্যান্ড রাখার জন্য কিছুটা Oversampling করা হয় — যেমন ভয়েস 3.4 kHz হলেও টেলিফোনে **f_s = 8 kHz**, অডিও 20 kHz হলেও CD-তে **f_s = 44.1 kHz**!)।',
          'DTFT (Discrete-Time Fourier Transform): অপর্যায়বৃত্ত বিচ্ছিন্ন সিগন্যাল x[n]-এর জন্য **X(e^(jΩ)) = Σ x[n] e^(−jΩn)**। এর অন্যতম প্রধান বৈশিষ্ট্য: **এটি ফ্রিকোয়েন্সি Ω-এ সর্বদা 2π পর্যায়বৃত্ত!** (তাই কেবল −π থেকে +π দেখলেই চলে।)',
          'DFT (Discrete Fourier Transform): কম্পিউটারে সীমিত দৈর্ঘ্য N-এর সিগন্যালের জন্য DTFT-এর Nটি সমান-দূরত্বের স্যাম্পল নেওয়া হয়: **X[k] = Σ x[n] W_N^(kn)** (n = 0..N−1, Twiddle Factor **W_N = e^(−j2π/N)**)। ফ্রিকোয়েন্সি রেজোলিউশন **Δf = [[f_s|N]] = [[1|T_w]]** (যেখানে T_w হলো উইন্ডো সময়কাল; রেজোলিউশন ভালো করতে N বা T_w বাড়াতে হয় — শুধু জিরো-প্যাডিং স্পেকট্রাম স্মুথ করে, প্রকৃত রেজোলিউশন বাড়ায় না!)।',
          'FFT (Fast Fourier Transform — Cooley-Tukey Radix-2): সরাসরি N-পয়েন্ট DFT করতে **N² Complex Multiplication** ও N(N−1) Addition লাগে, অর্থাৎ জটিলতা **O(N²)**। কিন্তু W_N-এর Periodicity ও Symmetry ব্যবহার করে Radix-2 FFT মাত্র **[[N|2]] log₂ N Complex Multiplication** ও N log₂ N Addition-এ একই উত্তর দেয় — জটিলতা **O(N log₂ N)**! (N = 1024 হলে প্রায় **205 গুণ দ্রুত**!)'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: Fourier Series Symmetry Conditions, Integrals & Harmonic Content',
        headers: ['Symmetry Type', 'Mathematical Condition', 'a_0 (DC)', 'a_n (Cos)', 'b_n (Sin)', 'Harmonics Present & Example'],
        rows: [
          ['No Symmetry', 'General periodic x(t)', 'May exist', 'Present', 'Present', 'All harmonics (n = 1,2,3...); general distorted wave'],
          ['Even (Cosine)', 'x(−t) = x(t)', 'May exist', 'Present', 'Zero', 'DC + cosines only; cos(ω_0 t), full-wave rectifier'],
          ['Odd (Sine)', 'x(−t) = −x(t)', 'Zero', 'Zero', 'Present', 'Sines only; sin(ω_0 t), zero-cross square/sawtooth'],
          ['Half-Wave (HWS)', 'x(t ± T_0/2) = −x(t)', 'Zero', 'Odd n only', 'Odd n only', 'NO even harmonics! (n = 1,3,5...); AC power waves'],
          ['Even + Half-Wave', 'x(−t)=x(t) & x(t+T_0/2)=−x(t)', 'Zero', 'Odd n only', 'Zero', 'Odd cosines only (quarter-wave); centered square'],
          ['Odd + Half-Wave', 'x(−t)=−x(t) & x(t+T_0/2)=−x(t)', 'Zero', 'Zero', 'Odd n only', 'Odd sines only (quarter-wave); standard square wave'],
          ['Hidden Symmetry', 'x(t) − DC is even/odd/HWS', 'a_0 ≠ 0', 'Follows AC', 'Follows AC', 'Removing DC reveals pure symmetry (e.g. unipolar pulse)'],
          ['Jump Discontinuity', 'Step jump in x(t)', 'Depends', '∝ 1/n', '∝ 1/n', 'Slow roll-off; Gibbs ~9% overshoot (square/sawtooth)'],
          ['Slope Discontinuity', 'Continuous x(t), jump in dx/dt', 'Depends', '∝ 1/n²', '∝ 1/n²', 'Fast roll-off; triangular / full-wave rectified sine']
        ]
      },
      {
        title: 'Table 8.2: Essential CTFT Transform Pairs & Fundamental Properties',
        headers: ['Time-Domain Signal / Operation', 'Fourier Transform X(ω)', 'Fourier Transform X(f)', 'Key Condition / Note', 'BCS / BUET Exam Tip'],
        rows: [
          ['δ(t) (Unit Impulse)', '1', '1', 'Flat all-frequency spectrum', 'Basis of impulse response H(ω)'],
          ['1 (Constant DC)', '2π δ(ω)', 'δ(f)', 'Energy only at ω = 0', 'Watch the 2π factor in ω form!'],
          ['e^(−at) u(t)', '1 / (a + jω)', '1 / (a + j2πf)', 'a > 0 (causal decaying)', '3-dB BW is ω = a rad/s'],
          ['e^(−a∣t∣)', '2a / (a² + ω²)', '2a / (a² + 4π²f²)', 'a > 0 (two-sided even)', 'Purely real & positive X(ω)'],
          ['u(t) (Unit Step)', 'π δ(ω) + 1/(jω)', '(1/2)δ(f) + 1/(j2πf)', 'Since u(t) = 0.5 + 0.5 sgn(t)', 'Often missed πδ(ω) term!'],
          ['rect(t / τ)', 'τ sinc(ωτ / 2π)', 'τ sinc(fτ)', 'First null at f = ±1/τ', 'Duality gives ideal LPF!'],
          ['cos(ω_0 t)', 'π[δ(ω−ω_0)+δ(ω+ω_0)]', '0.5[δ(f−f_0)+δ(f+f_0)]', 'Pure real impulses', 'Symmetric even line pair'],
          ['sin(ω_0 t)', 'jπ[δ(ω+ω_0)−δ(ω−ω_0)]', '0.5j[δ(f+f_0)−δ(f−f_0)]', 'Pure imaginary odd impulses', 'Note +ω_0 has MINUS sign!'],
          ['x(t − t_0) (Time Shift)', 'e^(−jωt_0) X(ω)', 'e^(−j2πft_0) X(f)', '∣X(ω)∣ unchanged', 'Adds linear phase delay −ωt_0'],
          ['x(t) * h(t) (Convolution)', 'X(ω) H(ω)', 'X(f) H(f)', 'Time conv ↔ Freq mult', 'Freq conv needs 1/(2π) in ω form']
        ]
      },
      {
        title: 'Table 8.3: Comparison of Fourier Representations & Practical Sampling Standards',
        headers: ['Representation / Standard', 'Time Domain', 'Frequency Domain', 'Formula / Key Metric', 'Application / Exam Fact'],
        rows: [
          ['CTFS (Fourier Series)', 'Continuous & Periodic (T_0)', 'Discrete & Aperiodic (nω_0)', 'c_n = (1/T_0) ∫ x(t)e^(−jnω_0 t)dt', 'Harmonics, THD, power waves'],
          ['CTFT (Fourier Transform)', 'Continuous & Aperiodic', 'Continuous & Aperiodic (ω)', 'X(ω) = ∫ x(t)e^(−jωt)dt', 'Analog filters, AM/FM, ESD'],
          ['DTFS (Discrete FS)', 'Discrete & Periodic (N)', 'Discrete & Periodic (N)', 'c_k = (1/N) Σ x[n]e^(−j2πkn/N)', 'Periodic discrete sequences'],
          ['DTFT', 'Discrete & Aperiodic', 'Continuous & Periodic (2π)', 'X(e^jΩ) = Σ x[n]e^(−jΩn)', 'Digital filter H(e^jΩ) analysis'],
          ['DFT (Direct)', 'Finite length N', 'Finite length N (k=0..N−1)', 'N² complex mults, O(N²)', 'Δf = f_s / N = 1 / T_w'],
          ['FFT (Radix-2 DIT/DIF)', 'Finite length N = 2^m', 'Finite length N (k=0..N−1)', '(N/2) log₂ N complex mults', 'O(N log₂ N); exact same output as DFT'],
          ['Telephone Voice Sampling', 'f_m = 3.4 kHz (4 kHz BW)', 'Nyquist f_N = 8 kHz', 'Standard f_s = 8 kHz (64 kbps)', '8-bit μ-law/A-law PCM'],
          ['CD Audio Sampling', 'f_m = 20 kHz', 'Nyquist f_N = 40 kHz', 'Standard f_s = 44.1 kHz', 'Extra 4.1 kHz guard band for LPF'],
          ['Bandwidth of Operations', 'x(t)y(t), x²(t), x(at)', 'BW rules', 'BW(xy)=BW_x+BW_y; BW(x²)=2BW_x', 'x(at) scales Nyquist rate by ∣a∣!']
        ]
      }
    ],
    formulas: [
      {
        name: 'Trigonometric & Exponential Fourier Series Coefficients',
        eq: 'x(t) = a_0 + Σ [a_n cos(nω_0 t) + b_n sin(nω_0 t)] = Σ c_n e^(jnω_0 t),   c_n = [[1|T_0]] ∫ x(t) e^(−jnω_0 t) dt = [[a_n − j b_n|2]]',
        note: 'Fundamental ω_0 = 2π/T_0; real signals satisfy c_−n = c_n*.'
      },
      {
        name: 'Parseval’s Power Theorem & THD (Periodic Signals)',
        eq: 'P_avg = a_0² + [[1|2]] Σ (a_n² + b_n²) = Σ ∣c_n∣² = V_rms²,   %THD = [[√(V_2² + V_3² + ...)|V_1]] × 100%',
        note: 'Harmonic RMS values V_n = √(a_n² + b_n²)/√2.'
      },
      {
        name: 'CTFT Analysis & Synthesis Pair (Angular Frequency ω)',
        eq: 'X(ω) = ∫ x(t) e^(−jωt) dt,     x(t) = [[1|2π]] ∫ X(ω) e^(jωt) dω',
        note: 'In Hz form (f = ω/2π), no 1/(2π) factor appears in the inverse transform.'
      },
      {
        name: 'Rectangular Pulse ↔ Sinc Transform Pair',
        eq: 'A rect([[t|τ]])  ↔  A τ sinc(f τ) = A τ [[sin(ω τ / 2)|ω τ / 2]]',
        note: 'Main-lobe first null at f = ±1/τ; DC value X(0) = Aτ (area of pulse).'
      },
      {
        name: 'CTFT Scaling, Time-Shift & Duality Rules',
        eq: 'x(at) ↔ [[1|∣a∣]] X([[ω|a]]),   x(t − t_0) ↔ e^(−jωt_0) X(ω),   X(t) ↔ 2π x(−ω)',
        note: 'Compression in time (∣a∣ > 1) causes expansion in frequency.'
      },
      {
        name: 'CTFT Convolution & Multiplication Properties',
        eq: 'x(t) * h(t) ↔ X(ω) H(ω),     x(t) y(t) ↔ [[1|2π]] [X(ω) * Y(ω)]',
        note: 'Forms the basis of LTI filtering and amplitude modulation.'
      },
      {
        name: 'Parseval’s Energy Theorem & ESD/PSD Relations',
        eq: 'E = ∫ ∣x(t)∣² dt = [[1|2π]] ∫ ∣X(ω)∣² dω = ∫ Ψ_x(f) df,   Ψ_y(ω) = ∣H(ω)∣² Ψ_x(ω),   S_yy(ω) = ∣H(ω)∣² S_xx(ω)',
        note: 'Wiener-Khinchin: R_xx(τ) ↔ Ψ_x(ω) (energy) or S_xx(ω) (power).'
      },
      {
        name: 'Nyquist Sampling Rate & Alias Frequency',
        eq: 'f_s ≥ f_N = 2 f_m,   T_s ≤ [[1|2 f_m]],   f_alias = ∣f − k f_s∣ ≤ [[f_s|2]]',
        note: 'Choose integer k so f_alias lands in [0, f_s/2].'
      },
      {
        name: 'DTFT & N-Point DFT Definition',
        eq: 'X(e^(jΩ)) = Σ x[n] e^(−jΩn),   X[k] = Σ x[n] W_N^(kn),   W_N = e^(−j2π/N),   Δf = [[f_s|N]] = [[1|T_w]]',
        note: 'DTFT is 2π-periodic in Ω; zero-padding interpolates but does not improve Δf.'
      },
      {
        name: 'DFT vs Radix-2 FFT Computational Complexity',
        eq: 'DFT: N² mults, N(N−1) adds [O(N²)]   |   FFT: [[N|2]] log₂ N mults, N log₂ N adds [O(N log₂ N)]',
        note: 'Speedup factor = 2N / log₂ N (≈ 204.8× for N = 1024).'
      }
    ],
    workedExamples: [
      {
        title: 'Fourier Series Coefficients & Harmonic Power of a Symmetrical Square Wave',
        problem: 'A symmetrical odd square wave v(t) has peak amplitude A = 10 V (+10 V for 0 < t < T_0/2 and −10 V for T_0/2 < t < T_0) and period T_0 = 2 ms. Using symmetry, find a_0, a_n, b_n, the fundamental/3rd/5th harmonic amplitudes, total average power across a 1 Ω resistor, and percentage of power contained in the first three odd harmonics (n = 1, 3, 5).',
        steps: `Given Data:
Peak amplitude, A = 10 V
Period, T_0 = 2 ms ⇒ Fundamental frequency, f_0 = [[1|T_0]] = [[1|0.002]] = 500 Hz
Load resistance, R = 1 Ω

Step 1 (Symmetry Check):
Since v(−t) = −v(t) (Odd) and v(t + T_0/2) = −v(t) (Half-Wave Symmetric):
a_0 = ==0==,   a_n = ==0== (for all n),   b_n = ==0== (for all even n = 2, 4, 6...)

Step 2 (Odd Sine Coefficient b_n):
Formula: b_n = [[4|T_0]] ∫₀^(T₀/2) A sin(nω_0 t) dt = [[2A|nπ]] [1 − cos(nπ)]
For odd n, cos(nπ) = −1 ⇒ b_n = [[4A|nπ]] = [[40|nπ]] V
• n = 1 (500 Hz):  b_1 = [[40|π]] = ==12.732 V==
• n = 3 (1500 Hz): b_3 = [[40|3π]] = ==4.244 V==
• n = 5 (2500 Hz): b_5 = [[40|5π]] = ==2.546 V==

Step 3 (Total Power & Individual Harmonic Powers across R = 1 Ω):
Total average power (time domain): P_total = [[1|T_0]] ∫ 10² dt = A² = 10² = ==100 W==
By Parseval's Power Theorem, P_n = [[b_n²|2]]:
• P_1 = [[12.732²|2]] = [[162.11|2]] = ==81.06 W== (81.06% of total!)
• P_3 = [[4.244²|2]] = [[18.01|2]] = ==9.01 W== (9.01% of total)
• P_5 = [[2.546²|2]] = [[6.48|2]] = ==3.24 W== (3.24% of total)

Step 4 (Combined Power Percentage for n = 1, 3, 5):
P_(1+3+5) = 81.06 + 9.01 + 3.24 = ==93.31 W== (==93.31%== of total power)

Answer: a_0 = 0, a_n = 0, b_n = ==40/(nπ) V== (odd n); P_total = ==100 W==; P_1+P_3+P_5 = ==93.31 W (93.31%)==`,
        shortcut: 'Odd square wave-এর ম্যাজিক অনুপাত: মোট পাওয়ারের 8/π² = 81.06% একাই 1st harmonic-এ থাকে, 90.06% থাকে (1+3)-এ এবং 93.31% থাকে (1+3+5)-এ!'
      },
      {
        title: 'Complex Exponential Coefficients & Parseval Power of a Multi-Tone Periodic Signal',
        problem: 'A periodic voltage signal is given by x(t) = 6 + 8 cos(100πt) + 6 sin(200πt) − 4 cos(300πt) V. Find (a) fundamental frequency f_0, (b) all non-zero complex exponential Fourier series coefficients c_n, (c) total average power (in 1 Ω) using Parseval’s theorem, (d) DC power vs AC power, and (e) RMS value of x(t).',
        steps: `Given Data:
x(t) = 6 + 8 cos(100πt) + 6 sin(200πt) − 4 cos(300πt)

Step 1 (Fundamental Frequency ω_0 & f_0):
Harmonic angular frequencies are 100π, 200π, 300π rad/s.
GCD = ω_0 = 100π rad/s ⇒ f_0 = [[ω_0|2π]] = [[100π|2π]] = ==50 Hz== (T_0 = 20 ms)

Step 2 (Euler Expansion to Find c_n):
Use cos θ = [[e^(jθ) + e^(−jθ)|2]] and sin θ = [[e^(jθ) − e^(−jθ)|2j]]:
x(t) = 6 + 4[e^(j100πt) + e^(−j100πt)] − j3[e^(j200πt) − e^(−j200πt)] − 2[e^(j300πt) + e^(−j300πt)]
Reading off coefficients of e^(jnω_0 t):
• c_0 = ==6==
• c_1 = ==4==,   c_−1 = ==4==
• c_2 = ==−j3==, c_−2 = ==+j3==  (∣c_±2∣ = 3)
• c_3 = ==−2==,  c_−3 = ==−2==  (∣c_±3∣ = 2)

Step 3 (Parseval’s Power Theorem):
Formula: P_total = Σ ∣c_n∣² = ∣c_0∣² + 2(∣c_1∣² + ∣c_2∣² + ∣c_3∣²)
P_DC = 6² = ==36 W==
P_AC = 2 × (4² + 3² + 2²) = 2 × (16 + 9 + 4) = 2 × 29 = ==58 W==
P_total = 36 + 58 = ==94 W==

Cross-check (Trigonometric): P = 6² + [[8²|2]] + [[6²|2]] + [[(−4)²|2]] = 36 + 32 + 18 + 8 = 94 W ✓

Step 4 (RMS Value):
V_rms = √P_total = √94 = ==9.695 V==

Answer: f_0 = ==50 Hz==, P_DC = ==36 W==, P_AC = ==58 W==, P_total = ==94 W==, V_rms = ==9.695 V==`,
        shortcut: 'সাইন/কোসাইনের অ্যাম্প্লিটিউড থেকে সরাসরি পাওয়ার: প্রতিটি সাইনুসয়েডের পাওয়ার = A²/2 এবং DC পাওয়ার = A_0² — ফ্রিকোয়েন্সি বা ফেজ যাই হোক পাওয়ারে প্রভাব পড়ে না (যদি ফ্রিকোয়েন্সিগুলো ভিন্ন হয়)!'
      },
      {
        title: 'CTFT Energy, Parseval’s Energy Theorem & Rectangular-to-Sinc Spectrum',
        problem: 'Part (A): For x(t) = e^(−2t) u(t), find X(ω), total signal energy E, and the percentage of energy contained within the band ∣ω∣ ≤ 2 rad/s. Part (B): For a rectangular pulse p(t) = 5 rect(t / 4 ms), find the DC spectral value X(0), first spectral null frequency f_null, and total energy E_p.',
        diagram: 'fig-sig-fourier-z',
        steps: `Part (A) — Exponential Signal x(t) = e^(−2t) u(t):
Step 1 (CTFT & ESD):
Formula: e^(−at) u(t) ↔ [[1|a + jω]]  (here a = 2)
X(ω) = ==[[1|2 + jω]]==
ESD: Ψ_x(ω) = ∣X(ω)∣² = [[1|4 + ω²]]

Step 2 (Total Energy via Time Domain):
E = ∫₀^∞ (e^(−2t))² dt = ∫₀^∞ e^(−4t) dt = [[1|4]] = ==0.25 J==

Step 3 (Energy Inside ∣ω∣ ≤ 2 rad/s via Parseval):
E_band = [[1|2π]] ∫_(−2)^(+2) [[1|4 + ω²]] dω = [[1|π]] ∫₀^2 [[1|2² + ω²]] dω
= [[1|π]] × [[1|2]] [tan^-1([[ω|2]])]₀^2 = [[1|2π]] × tan^-1(1) = [[1|2π]] × [[π|4]] = [[1|8]] = ==0.125 J==
Percentage = [[0.125|0.25]] × 100% = ==50.0%==

Part (B) — Rectangular Pulse p(t) = 5 rect(t / τ), τ = 4 ms:
Step 4 (Sinc Spectrum & Key Features):
P(f) = A τ sinc(fτ) = 5 × 0.004 sinc(0.004 f) = 0.02 sinc(0.004 f)
DC value: X(0) = A τ = 5 × 0.004 = ==0.02 V·s==
First null: fτ = 1 ⇒ f_null = [[1|τ]] = [[1|0.004]] = ==250 Hz==
Total energy: E_p = ∫ A² dt = A² τ = 25 × 0.004 = ==0.10 J==

Answer: (A) E = ==0.25 J==, Energy in ∣ω∣ ≤ 2 rad/s = ==50.0%==; (B) X(0) = ==0.02 V·s==, f_null = ==250 Hz==, E_p = ==0.10 J==`,
        shortcut: 'মনে রাখার মতো BCS শর্টকাট: e^(−at) u(t)-এর মোট শক্তি সর্বদা 1/(2a) এবং এর 50% শক্তি থাকে ∣ω∣ ≤ a (অর্থাৎ 3-dB ব্যান্ডউইথ)-এর ভেতরে!'
      },
      {
        title: 'Nyquist Sampling Rate, Aliasing Frequency & Nonlinear Signal Bandwidth',
        problem: 'A composite signal is given by x(t) = 3 cos(1000πt) + 5 sin(3000πt) − 2 cos(7000πt). (a) Find the Nyquist rate f_N and Nyquist interval T_N. (b) If x(t) is sampled at f_s = 5000 Hz, determine all frequencies appearing at the output of an ideal LPF with cutoff f_c = f_s/2 = 2500 Hz. (c) Find the Nyquist rate of y(t) = x²(t) and z(t) = cos(200πt) sin(600πt).',
        steps: `Given Data:
x(t) = 3 cos(1000πt) + 5 sin(3000πt) − 2 cos(7000πt)

Step 1 (Extract Component Frequencies using ω = 2πf):
• f_1 = [[1000π|2π]] = 500 Hz
• f_2 = [[3000π|2π]] = 1500 Hz
• f_3 = [[7000π|2π]] = 3500 Hz
Maximum frequency: f_m = 3500 Hz

Step 2 (Nyquist Rate & Nyquist Interval):
f_N = 2 f_m = 2 × 3500 = ==7000 Hz== (7 kHz)
T_N = [[1|f_N]] = [[1|7000]] = ==0.1429 ms== (142.86 μs)

Step 3 (Undersampling at f_s = 5000 Hz → Aliasing Check):
LPF cutoff (folding frequency): [[f_s|2]] = 2500 Hz
• f_1 = 500 Hz < 2500 Hz ⇒ Preserved as ==500 Hz==
• f_2 = 1500 Hz < 2500 Hz ⇒ Preserved as ==1500 Hz==
• f_3 = 3500 Hz > 2500 Hz ⇒ ALIASING! f_alias = ∣f_3 − f_s∣ = ∣3500 − 5000∣ = ==1500 Hz==
Output frequencies present: ==500 Hz== and ==1500 Hz== (note: 3500 Hz folds onto 1500 Hz and distorts it!)

Step 4 (Nyquist Rate of y(t) = x²(t) and z(t) = cos(200πt) sin(600πt)):
• Squaring doubles max frequency: f_m(y) = 2 f_m = 7000 Hz ⇒ f_N(y) = 2 × 7000 = ==14,000 Hz==
• For z(t): product has frequencies ∣300 − 100∣ = 200 Hz and 300 + 100 = 400 Hz ⇒ f_m(z) = 400 Hz ⇒ f_N(z) = 2 × 400 = ==800 Hz==

Answer: f_N = ==7000 Hz==, T_N = ==0.1429 ms==; Aliased freq = ==1500 Hz==; f_N(x²) = ==14 kHz==; f_N(z) = ==800 Hz==`,
        shortcut: 'Alias শর্টকাট: f_s = 5 kHz হলে 2.5 kHz এর উপরের যেকোনো ফ্রিকোয়েন্সিকে f_s − f করে (অথবা আয়নার মতো 2.5 kHz বরাবর ভাঁজ করে) 0–2.5 kHz এর ভেতরে নামিয়ে আনো!'
      },
      {
        title: 'DFT Frequency Resolution, Record Duration & Radix-2 FFT Speedup Comparison',
        problem: 'A DSP spectrum analyzer samples a vibration signal at f_s = 8192 Hz and collects N = 1024 samples for spectral analysis. Calculate: (a) window duration T_w, (b) DFT frequency bin spacing (resolution) Δf, (c) frequency represented by bin k = 25, (d) number of complex multiplications required by Direct DFT vs Radix-2 FFT, and (e) the FFT computational speedup ratio.',
        steps: `Given Data:
Sampling frequency, f_s = 8192 Hz
DFT length, N = 1024 = 2^10 (so log₂ N = 10)

Step 1 (Record / Window Duration T_w):
Formula: T_w = N T_s = [[N|f_s]]
T_w = [[1024|8192]] = ==0.125 s== (125 ms)

Step 2 (Frequency Resolution / Bin Spacing Δf):
Formula: Δf = [[f_s|N]] = [[1|T_w]]
Δf = [[8192|1024]] = ==8 Hz==

Step 3 (Frequency at Bin k = 25):
Formula: f_k = k × Δf
f_25 = 25 × 8 = ==200 Hz==

Step 4 (Direct DFT vs Radix-2 FFT Complex Multiplications):
Direct DFT: M_DFT = N² = 1024² = ==1,048,576== complex multiplications
Radix-2 FFT: M_FFT = [[N|2]] log₂ N = [[1024|2]] × 10 = 512 × 10 = ==5,120== complex multiplications

Step 5 (Speedup Ratio):
Speedup = [[M_DFT|M_FFT]] = [[N²|(N/2) log₂ N]] = [[2N|log₂ N]] = [[2048|10]] = ==204.8×==

Answer: T_w = ==0.125 s==, Δf = ==8 Hz==, f_25 = ==200 Hz==, M_DFT = ==1,048,576==, M_FFT = ==5,120==, Speedup = ==204.8×==`,
        shortcut: 'দ্রুত রেজোলিউশন নিয়ম: f_s = 8192 ও N = 1024 হলে দুই সংখ্যা ভাগ করেই Δf = 8 Hz! আর FFT speedup সূত্র সর্বদা 2N / log₂ N।'
      }
    ],
    setterTraps: [
      'Fourier Series-এ Half-Wave Symmetry ফাঁদ: x(t ± T_0/2) = −x(t) হলে কেবল জোড় হারমোনিক (n = 2, 4, 6...) নয়, DC উপাদান a_0-ও অবশ্যই শূন্য হয়! তবে unipolar পালসে DC বিয়োগ করার পর HWS থাকতে পারে।',
      'sin(ω_0 t)-এর CTFT চিহ্ন ফাঁদ: cos(ω_0 t) ↔ π[δ(ω−ω_0)+δ(ω+ω_0)], কিন্তু sin(ω_0 t) ↔ jπ[δ(ω+ω_0)−δ(ω−ω_0)]! এখানে δ(ω−ω_0)-এর সামনে মাইনাস চিহ্ন থাকে (কারণ 1/(2j) = −j/2)।',
      'u(t)-এর CTFT ফাঁদ: অনেকেই u(t) ↔ 1/(jω) লিখে ভুল করে! সঠিক জোড়া হলো u(t) ↔ π δ(ω) + 1/(jω), কারণ u(t)-এর গড় মান (DC component) 1/2।',
      'Zero-Padding বনাম Resolution ফাঁদ: একটি সসীম সিগন্যালে শূন্য যোগ করে (Zero-Padding) N বাড়ালে DFT স্পেকট্রাম শুধু মসৃণ (interpolated) দেখায় — দুটি কাছাকাছি ফ্রিকোয়েন্সি আলাদা করার প্রকৃত রেজোলিউশন Δf = 1/T_w বাড়ে না; এর জন্য প্রকৃত ডেটার সময়কাল T_w বাড়াতে হয়!',
      'x(t) এর Nyquist বনাম x²(t) বা x(2t) ফাঁদ: x(t)-এর সর্বোচ্চ ফ্রিকোয়েন্সি f_m হলে x(2t)-এর Nyquist rate হয় 4 f_m (দ্বিগুণ), x(t/2)-এর হয় f_m (অর্ধেক), আর x²(t)-এর হয় 4 f_m (গুণফলে ব্যান্ডউইথ যোগ হয়)!',
      'Parseval-এ 1/(2π) ফ্যাক্টর ফাঁদ: ω-ফর্মে E = (1/2π) ∫ ∣X(ω)∣² dω (ভাগ 2π থাকে), কিন্তু হার্টজ f-ফর্মে E = ∫ ∣X(f)∣² df (কোনো 2π থাকে না!)।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Fourier / Sampling সমস্যা ৪ ধাপে সমাধান করো: (১) সিগন্যাল চেনো — Periodic হলে CTFS (আগে Even/Odd/HWS ও DC চেক করো), Aperiodic হলে CTFT, Discrete হলে DTFT/DFT; (২) সরাসরি ইন্টিগ্রেশন এড়িয়ে প্রপার্টি ব্যবহার করো — Shift, Scaling, Differentiation, Convolution ও Duality; (৩) শক্তি/পাওয়ার চাইলে Parseval প্রয়োগ করো (ω-ফর্মে 1/2π ভুলবে না!); (৪) Sampling প্রশ্নে আগে প্রতিটি উপাদানের f = ω/(2π) বের করে f_max নির্ধারণ করো, তারপর f_N = 2 f_max এবং Aliasing হলে ∣f − k f_s∣ ≤ f_s/2 যাচাই করো।',
    mcqs: [
      {
        q: 'Which harmonics are absent in a periodic waveform satisfying half-wave symmetry x(t + T_0/2) = −x(t)?',
        options: ['Even harmonics and DC component', 'Odd harmonics only', 'Cosine terms only', 'Sine terms only'],
        ans: 0,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'Half-Wave Symmetry x(t ± T_0/2) = −x(t) হলে ধনাত্মক ও ঋণাত্মক অর্ধ-চক্রের ক্ষেত্রফল পরস্পরকে বাতিল করে (a_0 = 0) এবং সব জোড় হারমোনিক শূন্য হয়।\nসঠিক উত্তর: ==Even harmonics and DC component==।'
      },
      {
        q: 'If a periodic function is both odd and half-wave symmetric, which trigonometric Fourier coefficients survive?',
        options: ['a_0 only', 'a_n for even n', 'b_n for odd n only', 'a_n and b_n for odd n'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'Odd symmetry ⇒ a_0 = 0, a_n = 0 (কেবল b_n থাকে)।\nHalf-wave symmetry ⇒ জোড় n শূন্য (কেবল বিজোড় n থাকে)।\nদুটি একসাথে ⇒ ==b_n for odd n only==।'
      },
      {
        q: 'For a symmetrical odd square wave of amplitude ±A, the amplitude of the 3rd harmonic relative to the fundamental is:',
        options: ['1/9', '1/3', '1/2', '3'],
        ans: 1,
        tag: 'PGCB AE',
        examTag: 'PGCB AE',
        exp: 'Formula: b_n = [[4A|nπ]] (odd n)\n[[b_3|b_1]] = [[4A/(3π)|4A/π]] = ==1/3==\n(মনে রাখো: পাওয়ারের অনুপাত হবে (1/3)² = 1/9, কিন্তু অ্যামপ্লিটিউডের অনুপাত 1/3!)'
      },
      {
        q: 'The persistent ~9% overshoot near a jump discontinuity when approximating a square wave with finitely many Fourier terms is called:',
        options: ['Aliasing', 'Gibbs Phenomenon', 'Spectral Leakage', 'Picket-Fence Effect'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'সসীম হারমোনিক (N) দিয়ে ডিসকন্টিনিউয়াস সিগন্যাল পুনর্গঠন করলে জাম্পের পাশে ~8.95% (প্রায় 9%) ওভারশুট স্থায়ী থাকে। একে ==Gibbs Phenomenon== বলে।'
      },
      {
        q: 'The total average power (in 1 Ω) of x(t) = 3 + 4 cos(10t) + 4 sin(20t) is:',
        options: ['17 W', '25 W', '41 W', '33 W'],
        ans: 1,
        tag: 'BPDB AE',
        examTag: 'BPDB AE',
        exp: 'Parseval Power Theorem:\nP = A_0² + [[A_1²|2]] + [[A_2²|2]] = 3² + [[4²|2]] + [[4²|2]] = 9 + 8 + 8 = ==25 W=='
      },
      {
        q: 'What is the Fourier transform of the constant DC signal x(t) = 1 in angular frequency ω?',
        options: ['δ(ω)', '2π δ(ω)', '1/(jω)', 'π δ(ω)'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'Inverse CTFT check: [[1|2π]] ∫ 2π δ(ω) e^(jωt) dω = e^0 = 1।\nসুতরাং 1 ↔ ==2π δ(ω)== (কিন্তু হার্টজ ফর্মে 1 ↔ δ(f))।'
      },
      {
        q: 'The continuous-time Fourier transform of the unit step function u(t) is:',
        options: ['1/(jω)', '2/(jω)', 'π δ(ω) + 1/(jω)', '2π δ(ω) + 1/(jω)'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'যেহেতু u(t) = [[1|2]] + [[1|2]] sgn(t), এবং 1 ↔ 2π δ(ω), sgn(t) ↔ [[2|jω]]:\nU(ω) = [[2π δ(ω)|2]] + [[2|2 jω]] = ==π δ(ω) + 1/(jω)==।'
      },
      {
        q: 'For the energy signal x(t) = e^(−3t) u(t), the total signal energy E is:',
        options: ['1/3 J', '1/6 J', '1/9 J', '2/3 J'],
        ans: 1,
        tag: 'BTCL AE',
        examTag: 'BTCL AE',
        exp: 'Formula: E = ∫₀^∞ ∣e^(−at)∣² dt = ∫₀^∞ e^(−2at) dt = [[1|2a]]\nএখানে a = 3 ⇒ E = [[1|2 × 3]] = ==1/6 J=='
      },
      {
        q: 'A rectangular pulse p(t) = rect(t / 2 ms) has its first zero crossing (spectral null) in the frequency domain at:',
        options: ['250 Hz', '500 Hz', '1000 Hz', '2000 Hz'],
        ans: 1,
        tag: 'DESCO AE',
        examTag: 'DESCO AE',
        exp: 'Formula: rect([[t|τ]]) ↔ τ sinc(fτ)\nপ্রথম শূন্য (null) ঘটে fτ = 1 ⇒ f = [[1|τ]] = [[1|0.002]] = ==500 Hz=='
      },
      {
        q: 'If x(t) has Fourier transform X(ω), then the Fourier transform of x(4t) is:',
        options: ['4 X(4ω)', '(1/4) X(ω/4)', '(1/4) X(4ω)', '4 X(ω/4)'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'Time Scaling Property: x(at) ↔ [[1|∣a∣]] X([[ω|a]])\na = 4 বসালে ⇒ ==(1/4) X(ω/4)==।'
      },
      {
        q: 'Time shifting a signal x(t) to x(t − t_0) affects its Fourier spectrum X(ω) by:',
        options: ['Changing magnitude only', 'Adding a linear phase term −ωt_0 while keeping magnitude unchanged', 'Shifting the spectrum along ω', 'Doubling the bandwidth'],
        ans: 1,
        tag: 'PGCB AE',
        examTag: 'PGCB AE',
        exp: 'Time Shift Property: x(t − t_0) ↔ e^(−jωt_0) X(ω)\nযেহেতু ∣e^(−jωt_0)∣ = 1, তাই ম্যাগনিটিউড অপরিবর্তিত থাকে এবং ফেজে −ωt_0 যোগ হয় ⇒ ==Adding a linear phase term −ωt_0 while keeping magnitude unchanged==।'
      },
      {
        q: 'If x(t) ↔ X(ω) and y(t) ↔ Y(ω), the Fourier transform of the product x(t) y(t) in angular frequency ω is:',
        options: ['X(ω) Y(ω)', 'X(ω) * Y(ω)', '(1/2π) [X(ω) * Y(ω)]', '2π [X(ω) * Y(ω)]'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'Modulation / Multiplication Property:\nটাইমে কনভোলিউশন ↔ ফ্রিকোয়েন্সিতে গুণ, এবং টাইমে গুণ ↔ ==(1/2π) [X(ω) * Y(ω)]==।'
      },
      {
        q: 'Which theorem states that the Power Spectral Density (PSD) and the Autocorrelation function R_xx(τ) form a Fourier transform pair?',
        options: ['Parseval Theorem', 'Wiener-Khinchin Theorem', 'Nyquist Theorem', 'Dirichlet Theorem'],
        ans: 1,
        tag: 'BTCL AE',
        examTag: 'BTCL AE',
        exp: 'R_xx(τ) ↔ S_xx(ω) (পাওয়ার সিগন্যাল) এবং R_xx(τ) ↔ ∣X(ω)∣² (এনার্জি সিগন্যাল) — এই মৌলিক সম্পর্কটি ==Wiener-Khinchin Theorem== নামে পরিচিত।'
      },
      {
        q: 'The Nyquist sampling rate for x(t) = 10 cos(2000πt) + 5 sin(5000πt) is:',
        options: ['2500 Hz', '5000 Hz', '7000 Hz', '10000 Hz'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'f_1 = [[2000π|2π]] = 1000 Hz,  f_2 = [[5000π|2π]] = 2500 Hz\nf_m = max(1000, 2500) = 2500 Hz\nNyquist Rate: f_N = 2 f_m = 2 × 2500 = ==5000 Hz=='
      },
      {
        q: 'A 4 kHz sinusoidal signal is sampled at 6 kHz. What aliased frequency appears after an ideal LPF with cutoff 3 kHz?',
        options: ['1 kHz', '2 kHz', '3 kHz', '4 kHz'],
        ans: 1,
        tag: 'DPDC AE',
        examTag: 'DPDC AE',
        exp: 'Formula: f_alias = ∣f − f_s∣\nf_alias = ∣4 − 6∣ = ==2 kHz== (যেহেতু 2 kHz ≤ f_s/2 = 3 kHz)'
      },
      {
        q: 'If a signal x(t) is bandlimited to 5 kHz, the Nyquist sampling rate of x²(t) is:',
        options: ['5 kHz', '10 kHz', '20 kHz', '25 kHz'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'টাইমে x²(t) = x(t)·x(t) ফ্রিকোয়েন্সিতে স্ব-কনভোলিউশন ঘটায়, তাই সর্বোচ্চ ফ্রিকোয়েন্সি দ্বিগুণ হয়: f_m(x²) = 2 × 5 = 10 kHz।\nNyquist Rate: f_N = 2 × 10 = ==20 kHz=='
      },
      {
        q: 'The frequency spectrum X(e^jΩ) of the Discrete-Time Fourier Transform (DTFT) is always:',
        options: ['Aperiodic and discrete', 'Periodic with period 2π and continuous', 'Periodic with period π and discrete', 'Aperiodic and continuous'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'টাইম-ডোমেইনে ডিসক্রিট (স্যাম্পলড) সিগন্যালের স্পেকট্রাম ফ্রিকোয়েন্সি-ডোমেইনে সর্বদা 2π পর্যায়বৃত্ত ও নিরবচ্ছিন্ন হয় ⇒ ==Periodic with period 2π and continuous==।'
      },
      {
        q: 'A 256-point DFT is computed for a signal sampled at 5120 Hz. What is the frequency spacing Δf between adjacent DFT bins?',
        options: ['5 Hz', '10 Hz', '20 Hz', '40 Hz'],
        ans: 2,
        tag: 'PGCB AE',
        examTag: 'PGCB AE',
        exp: 'Formula: Δf = [[f_s|N]]\nΔf = [[5120|256]] = ==20 Hz=='
      },
      {
        q: 'How many complex multiplications are required to compute a 64-point Radix-2 FFT compared to a direct 64-point DFT?',
        options: ['192 vs 4096', '384 vs 4096', '64 vs 4096', '128 vs 2048'],
        ans: 0,
        tag: 'BTCL AE',
        examTag: 'BTCL AE',
        exp: 'N = 64 = 2^6 ⇒ log₂ N = 6\nDirect DFT: N² = 64² = ==4096==\nRadix-2 FFT: [[N|2]] log₂ N = 32 × 6 = ==192==\nসঠিক উত্তর: ==192 vs 4096== (21.33× speedup!)'
      },
      {
        q: 'The standard sampling rate used in digital PSTN telephone voice systems (for 300–3400 Hz speech) is:',
        options: ['4 kHz', '8 kHz', '16 kHz', '44.1 kHz'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'ভয়েস ব্যান্ডউইথ 4 kHz (গার্ড ব্যান্ডসহ) হওয়ায় Nyquist রেট 2 × 4 = ==8 kHz==; প্রতিটি স্যাম্পল 8-bit হলে বিটরেট 8 kHz × 8 = 64 kbps (DS0 চ্যানেল)।'
      }
    ],
    written: [
      {
        q: 'Define Dirichlet conditions and waveform symmetries in Fourier Series. Derive the exponential Fourier series coefficients c_n for a periodic rectangular pulse train of amplitude A, pulse width τ, and period T_0. Show that its envelope follows a sinc function and locate its first null frequency.',
        marks: '15 Marks • BCS Tech EEE',
        framework: '1) Dirichlet 3 conditions & symmetry table summary -> 2) Define c_n integral over [−τ/2, +τ/2] -> 3) Evaluate and convert to sin(x)/x (sinc) -> 4) State DC value c_0, envelope & null at n = T_0/τ.',
        modelAnswer: `1. Dirichlet Conditions (পর্যাপ্ত শর্ত):
এক পর্যায়কাল T_0-এ x(t)-কে (i) Absolute integrable (∫ ∣x(t)∣ dt < ∞), (ii) সসীম সংখ্যক maxima/minima এবং (iii) সসীম সংখ্যক finite discontinuity বিশিষ্ট হতে হবে।

2. Symmetry Rules (সংক্ষেপে):
• Even (x(−t)=x(t)): b_n = 0 (কেবল DC ও cosine)
• Odd (x(−t)=−x(t)): a_0 = a_n = 0 (কেবল sine)
• Half-Wave (x(t±T_0/2)=−x(t)): a_0 = 0 এবং সব জোড় হারমোনিক শূন্য।

3. Derivation of c_n for Pulse Train (amplitude A, width τ centered at t = 0, period T_0):
Formula: c_n = [[1|T_0]] ∫_(−τ/2)^(+τ/2) A e^(−jnω_0 t) dt
Step 1 (n = 0, DC term):
c_0 = [[1|T_0]] ∫_(−τ/2)^(+τ/2) A dt = ==[[A τ|T_0]]== (Duty cycle d = τ/T_0 হলে c_0 = A d)

Step 2 (n ≠ 0):
c_n = [[A|T_0]] [ [[e^(−jnω_0 t)|−jnω_0]] ]_(−τ/2)^(+τ/2)
= [[A|n ω_0 T_0]] × [[e^(jnω_0 τ/2) − e^(−jnω_0 τ/2)|j]]
= [[2 A|n ω_0 T_0]] sin([[n ω_0 τ|2]])

Step 3 (Substitute ω_0 T_0 = 2π):
c_n = [[A|nπ]] sin([[nπτ|T_0]]) = [[A τ|T_0]] × [[sin(nπτ/T_0)|nπτ/T_0]]
∴ c_n = ==[[A τ|T_0]] sinc([[n τ|T_0]])==

4. First Spectral Null (প্রথম শূন্য-ক্রসিং):
sin(nπτ/T_0) = 0 যখন [[nπτ|T_0]] = π ⇒ n = [[T_0|τ]]
অর্থাৎ প্রকৃত ফ্রিকোয়েন্সিতে: f_null = n f_0 = [[T_0|τ]] × [[1|T_0]] = ==[[1|τ]]== (T_0 এর ওপর নির্ভরশীল নয়!)`
      },
      {
        q: 'State and prove Parseval’s Energy Theorem using CTFT. For a causal first-order RC low-pass filter with impulse response h(t) = (1/RC) e^(−t/RC) u(t), find the fraction of output energy passing below the 3-dB cutoff frequency ω_c = 1/RC when excited by a unit impulse δ(t).',
        marks: '10 Marks • BUET AE',
        diagram: 'fig-sig-fourier-z',
        framework: '1) Proof of Parseval Energy Theorem via inverse CTFT -> 2) Find H(ω) for RC LPF -> 3) Compute total energy E_total -> 4) Integrate ESD over [−ω_c, +ω_c] and take ratio.',
        modelAnswer: `1. Statement & Proof of Parseval’s Energy Theorem:
E = ∫ ∣x(t)∣² dt = [[1|2π]] ∫ ∣X(ω)∣² dω
Proof:
E = ∫ x(t) x*(t) dt = ∫ x(t) [ [[1|2π]] ∫ X*(ω) e^(−jωt) dω ] dt
ইন্টিগ্রেশনের ক্রম বদলে:
E = [[1|2π]] ∫ X*(ω) [ ∫ x(t) e^(−jωt) dt ] dω = [[1|2π]] ∫ X*(ω) X(ω) dω = ==[[1|2π]] ∫ ∣X(ω)∣² dω== ✓

2. Unit Impulse Response Energy of RC Low-Pass Filter:
Given: x(t) = δ(t) ⇒ y(t) = h(t) = a e^(−at) u(t), যেখানে a = [[1|RC]] = ω_c
Frequency response: H(ω) = [[a|a + jω]]
ESD: Ψ_y(ω) = ∣H(ω)∣² = [[a²|a² + ω²]]

Step 1 (Total Output Energy):
E_total = ∫₀^∞ a² e^(−2at) dt = a² × [[1|2a]] = ==[[a|2]]==

Step 2 (Energy within ∣ω∣ ≤ ω_c = a):
E_pass = [[1|2π]] ∫_(−a)^(+a) [[a²|a² + ω²]] dω = [[a²|π]] ∫₀^a [[1|a² + ω²]] dω
= [[a²|π]] × [[1|a]] [tan^-1([[ω|a]])]₀^a = [[a|π]] × [[π|4]] = ==[[a|4]]==

Step 3 (Fraction of Energy):
Fraction = [[E_pass|E_total]] = [[a/4|a/2]] = ==0.50 (50%)==`
      },
      {
        q: 'State the Nyquist-Shannon Sampling Theorem and derive the impulse-sampled spectrum X_s(f). Explain Aliasing with a neat conceptual description, describe how an Anti-Aliasing Filter prevents it, and calculate the Nyquist rate and aliased frequency for x(t) = 2 cos(800πt) + 4 cos(2400πt) sampled at f_s = 1600 Hz.',
        marks: '15 Marks • BCS Tech EEE',
        framework: '1) Exact theorem statement -> 2) Multiply x(t) by impulse train s(t) and take CTFT -> 3) Contrast f_s ≥ 2f_m vs f_s < 2f_m (aliasing + anti-aliasing LPF) -> 4) Solve numerical.',
        modelAnswer: `1. Nyquist-Shannon Sampling Theorem:
সর্বোচ্চ ফ্রিকোয়েন্সি f_m সীমাবদ্ধ (Bandlimited) কোনো সিগন্যাল x(t)-কে কোনো তথ্য না হারিয়ে পুনরুদ্ধার করা সম্ভব যদি এবং কেবল যদি স্যাম্পলিং রেট f_s ≥ 2 f_m হয়। এখানে f_N = 2 f_m হলো Nyquist Rate।

2. Spectrum of Impulse-Sampled Signal:
x_s(t) = x(t) · Σ δ(t − nT_s)
Fourier Series of impulse train: s(t) = [[1|T_s]] Σ e^(j2πn f_s t)  (যেখানে f_s = 1/T_s)
অতএব X_s(f) = F{x(t) s(t)} = ==f_s Σ X(f − n f_s)==
অর্থাৎ মূল স্পেকট্রাম X(f) প্রতি f_s পরপর পুনরাবৃত্ত হয়।

3. Aliasing & Anti-Aliasing Filter:
• যদি f_s ≥ 2 f_m হয়, তবে পুনরাবৃত্ত স্পেকট্রামগুলো আলাদা থাকে — আদর্শ LPF (cutoff f_s/2) দিলে মূল x(t) নিখুঁতভাবে ফিরে আসে।
• যদি f_s < 2 f_m হয়, তবে পাশের স্পেকট্রামগুলো ওভারল্যাপ করে (Aliasing), ফলে উচ্চ ফ্রিকোয়েন্সি f ছদ্মবেশে নিম্ন ফ্রিকোয়েন্সি ∣f − k f_s∣ রূপে মিশে যায় এবং তা আর আলাদা করা সম্ভব নয়।
• প্রতিরোধ: ADC-এর আগেই একটি অ্যানালগ লো-পাস Anti-Aliasing Filter বসিয়ে f ≥ f_s/2 উপাদানগুলো কেটে দেওয়া হয়।

4. Numerical Solution:
x(t) = 2 cos(800πt) + 4 cos(2400πt)
f_1 = [[800π|2π]] = 400 Hz,   f_2 = [[2400π|2π]] = 1200 Hz
Max frequency f_m = 1200 Hz ⇒ Nyquist Rate f_N = 2 × 1200 = ==2400 Hz==
Sampled at f_s = 1600 Hz (folding freq f_s/2 = 800 Hz):
• 400 Hz < 800 Hz ⇒ Preserved as ==400 Hz==
• 1200 Hz > 800 Hz ⇒ Aliases to ∣1200 − 1600∣ = ==400 Hz==
(দুটি উপাদানই 400 Hz-এ মিলে চরম বিকৃতি ঘটাবে!)`
      },
      {
        q: 'Compare CTFS, CTFT, DTFT, and DFT. Explain the Decimation-in-Time (DIT) Radix-2 FFT principle, why it reduces complexity from O(N²) to O(N log₂ N), and calculate the DFT resolution, minimum data window length, and FFT speedup ratio required to resolve two tones at 1000 Hz and 1005 Hz sampled at f_s = 10,240 Hz using a power-of-2 N.',
        marks: '10 Marks • PGCB / BTCL AE',
        framework: '1) Structured 4-way comparison (time/freq periodicity & continuity) -> 2) DIT FFT even/odd split + butterfly twiddle factor -> 3) Required Δf ≤ 5 Hz -> 4) Smallest N = 2^m, T_w & speedup.',
        modelAnswer: `1. Comparison (CTFS vs CTFT vs DTFT vs DFT):
• CTFS: Continuous & Periodic time → Discrete & Aperiodic freq.
• CTFT: Continuous & Aperiodic time → Continuous & Aperiodic freq.
• DTFT: Discrete & Aperiodic time → Continuous & 2π-Periodic freq.
• DFT: Finite N discrete samples → Finite N discrete frequency bins.

2. Radix-2 DIT FFT Principle:
N-দৈর্ঘ্যের সিকোয়েন্সকে জোড় (x[2m]) ও বিজোড় (x[2m+1]) দুটি N/2-পয়েন্ট DFT-তে ভাগ করা হয়:
X[k] = G[k] + W_N^k H[k],   X[k + N/2] = G[k] − W_N^k H[k]
(W_N = e^(−j2π/N)-এর Symmetry W_N^(k+N/2) = −W_N^k ও Periodicity ব্যবহার করে একটি বাটারফ্লাইয়ে ২টি আউটপুট পাওয়া যায়!)। log₂ N ধাপে প্রতিটি ধাপে N/2 বাটারফ্লাই থাকায় মোট complex multiplications N² থেকে কমে ==(N/2) log₂ N== হয়।

3. Numerical Design:
Given: f_1 = 1000 Hz, f_2 = 1005 Hz ⇒ Required Δf ≤ 1005 − 1000 = ==5 Hz==
f_s = 10,240 Hz
Formula: Δf = [[f_s|N]] ≤ 5 ⇒ N ≥ [[10240|5]] = ==2048==
Nearest power of 2: N = ==2048== (= 2^11, log₂ N = 11)
Actual resolution: Δf = [[10240|2048]] = ==5.0 Hz==
Minimum window length: T_w = [[N|f_s]] = [[2048|10240]] = ==0.20 s== (200 ms)
DFT mults: 2048² = 4,194,304
FFT mults: 1024 × 11 = ==11,264==
Speedup ratio: [[2N|log₂ N]] = [[4096|11]] = ==372.36×==`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 9: Bilateral & Unilateral Laplace Transform, ROC, IVT/FVT & Z-Transform
  // =========================================================================
  {
    id: 'eee-ms-ch9-laplace-z-transform',
    title: 'Chapter 9: Bilateral & Unilateral Laplace Transform, ROC, IVT/FVT, Z-Transform & Difference Equations',
    textbook: 'Oppenheim & Willsky (Ch. 9–10) • B.P. Lathi (Ch. 4–5) • Proakis & Manolakis (Ch. 3) • BCS Technical EEE 200 Written & BUET / PGCB / BPDB AE',
    basicsBn: 'ফুরিয়ার ট্রান্সফর্ম যেখানে কেবল স্থিতিশীল ও সীমাবদ্ধ সিগন্যালে কাজ করে, সেখানে Laplace Transform (অবিচ্ছিন্ন সিস্টেমের জন্য) ও Z-Transform (বিচ্ছিন্ন বা ডিজিটাল সিস্টেমের জন্য) কমপ্লেক্স ডোমেইনে (s = σ + jω এবং z = r e^(jΩ)) অস্থিতিশীল, ক্রমবর্ধমান ও প্রাথমিক শর্তযুক্ত (Non-zero initial condition) সিস্টেমকেও অনায়াসে বিশ্লেষণ করে! মনে রাখো: Laplace ও Z-Transform-এ কেবল বীজগাণিতিক রাশি X(s) বা X(z) যথেষ্ট নয় — তার সাথে **Region of Convergence (ROC)** উল্লেখ না করলে টাইম-ডোমেইন সিগন্যাল অদ্বিতীয় (Unique) হয় না! BCS Technical EEE 200 Written এবং BUET, PGCB, BPDB ও BTCL AE পরীক্ষায় s-প্লেন ROC (jω-অক্ষ অন্তর্ভুক্তি ↔ BIBO Stability), Initial/Final Value Theorem-এর শর্ত (FVT পোল-ফাঁদ!), Partial Fraction দ্বারা Differential/Difference সমীকরণ সমাধান এবং Z-প্লেনের Unit Circle ∣z∣ = 1 স্থিতিশীলতার নিয়ম থেকে প্রতি বছরই সরাসরি প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Bilateral & Unilateral Laplace Transform, s-Plane Poles/Zeros & Convergence Condition',
        body: 'Laplace Transform একটি টাইম-ডোমেইন সিগন্যাল x(t)-কে বাস্তব ও কাল্পনিক অংশযুক্ত কমপ্লেক্স ফ্রিকোয়েন্সি s = σ + jω ডোমেইনে রূপান্তরিত করে — যেখানে ইন্টিগ্রাল-ডিফারেনশিয়াল সমীকরণগুলো সাধারণ বীজগাণিতিক সমীকরণে পরিণত হয়।',
        bullets: [
          'Bilateral (Two-Sided) Laplace Transform: **X(s) = ∫ x(t) e^(−st) dt** (−∞ থেকে +∞)। এখানে বাস্তব অংশ σ-এর কারণে e^(−σt) ড্যাম্পিং ফ্যাক্টর যুক্ত হয়, যা x(t)-কে ফুরিয়ার ট্রান্সফর্মের মতো একীভূত (Converge) করতে সাহায্য করে — ফলে **X(s) = F{x(t) e^(−σt)}**!',
          'Unilateral (One-Sided) Laplace Transform: **X_+(s) = ∫₀⁻^∞ x(t) e^(−st) dt** (সার্কিট ও কন্ট্রোল সিস্টেমে সর্বাধিক ব্যবহৃত)। নিম্নসীমা **0⁻** নেওয়ার ফলে t = 0 তে থাকা ইম্পালস δ(t) ও প্রাথমিক শর্ত (y(0⁻), y′(0⁻)) নিখুঁতভাবে অন্তর্ভুক্ত হয়।',
          'Inverse Laplace Transform (Bromwich Integral): x(t) = [[1|2πj]] ∫_(σ−j∞)^(σ+j∞) X(s) e^(st) ds। বাস্তবে ইঞ্জিনিয়াররা **Partial Fraction Expansion** ও স্ট্যান্ডার্ড পেয়ার টেবিল দিয়েই x(t) নির্ণয় করেন।',
          'Poles ও Zeros: র‍্যাশনাল ফাংশন X(s) = [[N(s)|D(s)]]-এ যে s মানগুলোর জন্য লব N(s) = 0 হয় সেগুলো **Zeros** (চিহ্ন: ○), আর যে s মানগুলোর জন্য হর D(s) = 0 হয় সেগুলো **Poles** (চিহ্ন: ×)। পোল-ই সিস্টেমের ন্যাচারাল রেসপন্স (e^(p_k t)) ও কনভার্জেন্স সীমা নির্ধারণ করে!',
          'CTFT-এর সাথে সম্পর্ক: যদি কোনো সিগন্যালের ROC-তে কাল্পনিক অক্ষ (**jω-axis, অর্থাৎ σ = 0**) অন্তর্ভুক্ত থাকে, তবে কেবল s = jω বসিয়েই সরাসরি CTFT পাওয়া যায়: **X(ω) = X(s)∣_(s = jω)**!',
          'কেন Bilateral-এ ROC বাধ্যতামূলক?: e^(−at) u(t) এবং −e^(−at) u(−t) — এই সম্পূর্ণ ভিন্ন দুটি সিগন্যালের বীজগাণিতিক ল্যাপ্লাস রাশি একই: [[1|s + a]]! কেবল ROC (Re(s) > −a বনাম Re(s) < −a) বলে দেয় আসল সিগন্যাল কোনটি।'
        ]
      },
      {
        heading: 'Region of Convergence (ROC) Properties, Causality & BIBO Stability in s-Plane',
        body: 's-প্লেনে σ = Re(s)-এর যে মানগুলোর জন্য ল্যাপ্লাস ইন্টিগ্রাল সীমিত (Absolute Integrable) থাকে, সেই অঞ্চলকে Region of Convergence (ROC) বলে। ROC কখনোই কোনো পোলকে অন্তর্ভুক্ত করতে পারে না।',
        bullets: [
          'মৌলিক জ্যামিতিক নিয়ম: s-প্লেনে ROC সর্বদা **jω-অক্ষের সমান্তরাল উল্লম্ব স্ট্রিপ (Vertical Strips)** নিয়ে গঠিত (অর্থাৎ কেবল σ = Re(s)-এর ওপর নির্ভর করে, ω-এর ওপর নয়)। এবং **ROC কোনো পোল (×) ধারণ করে না**; এটি সর্বদা পোল দ্বারা সীমাবদ্ধ বা অসীম পর্যন্ত বিস্তৃত।',
          'Finite-Duration সিগন্যাল: যদি x(t) সীমিত সময়সীমায় আবদ্ধ ও অ্যাবসোলিউট ইন্টিগ্রেবল হয়, তবে এর ROC হলো **সমগ্র s-প্লেন** (অথবা s = 0/∞ বাদে পুরো প্লেন)।',
          'Right-Sided (Causal) সিগন্যাল: ROC হলো **সবচেয়ে ডানদিকের পোলের ডান পাশে** — অর্থাৎ **Re(s) > σ_max** (একটি Right Half-Plane)।',
          'Left-Sided (Anti-Causal) সিগন্যাল: ROC হলো **সবচেয়ে বামদিকের পোলের বাম পাশে** — অর্থাৎ **Re(s) < σ_min** (একটি Left Half-Plane)।',
          'Two-Sided সিগন্যাল: যদি কোনো ROC থাকে তবে তা দুটি পোলের মধ্যবর্তী একটি **উল্লম্ব ফালি (Vertical Strip: σ_1 < Re(s) < σ_2)** হয় (যদি σ_1 ≥ σ_2 হয় তবে কোনো ROC থাকে না — ল্যাপ্লাস ট্রান্সফর্ম অস্তিত্বহীন!)।',
          'Causality বনাম BIBO Stability শর্ত (BCS/BUET গোল্ডেন রুল!): একটি LTI সিস্টেম **BIBO Stable ⇔ ROC-এর ভেতরে jω-অক্ষ (Re(s) = 0) অবস্থিত**। আর একটি **Causal ও Rational** LTI সিস্টেম BIBO Stable হবে যদি এবং কেবল যদি **সকল পোল বাম অর্ধ-তলে (Open Left Half-Plane: Re(p_k) < 0) থাকে**!'
        ]
      },
      {
        heading: 'Key Laplace Transform Pairs, Properties & Unilateral Differentiation Rule',
        body: 'ল্যাপ্লাস ট্রান্সফর্মের বৈশিষ্ট্যগুলো ব্যবহার করে ডিফারেনশিয়াল সমীকরণকে নিমেষেই বীজগাণিতিক সমীকরণে রূপান্তর করে সমাধান করা যায় এবং সার্কিট/কন্ট্রোল সিস্টেমের ট্রান্সফার ফাংশন H(s) বের করা হয়।',
        bullets: [
          'মৌলিক জোড়াসমূহ: δ(t) ↔ **1** (সব s); u(t) ↔ **[[1|s]]** (Re(s) > 0); t u(t) ↔ **[[1|s²]]**; t^n u(t) ↔ **[[n!|s^(n+1)]]**; e^(−at) u(t) ↔ **[[1|s + a]]** (Re(s) > −a); t^n e^(−at) u(t) ↔ **[[n!|(s + a)^(n+1)]]**।',
          'ত্রিকোণমিতিক ও ড্যাম্পড জোড়া: cos(ω_0 t) u(t) ↔ **[[s|s² + ω_0²]]**; sin(ω_0 t) u(t) ↔ **[[ω_0|s² + ω_0²]]**; e^(−at) cos(ω_0 t) u(t) ↔ **[[s + a|(s + a)² + ω_0²]]**; e^(−at) sin(ω_0 t) u(t) ↔ **[[ω_0|(s + a)² + ω_0²]]**।',
          'Time Shift ও Frequency (s-Domain) Shift: x(t − t_0) u(t − t_0) ↔ **e^(−s t_0) X(s)** (t_0 ≥ 0); Frequency shift: **e^(s_0 t) x(t) ↔ X(s − s_0)** (এতে ROCও Re(s_0) পরিমাণ শিফট হয়!)।',
          'Time Scaling ও Convolution: x(at) ↔ **[[1|∣a∣]] X([[s|a]])** (a > 0 হলে ROCও a গুণ স্কেল হয়)। Convolution: **x(t) * h(t) ↔ X(s) H(s)** (যেখানে ROC অন্তত ROC_x ∩ ROC_h)।',
          'Unilateral Time Differentiation (প্রাথমিক শর্তসহ!): **L{[[dx|dt]]} = s X(s) − x(0⁻)** এবং দ্বিতীয় ডেরিভেটিভ **L{[[d²x|dt²]]} = s² X(s) − s x(0⁻) − x′(0⁻)**। এর ফলেই সার্কিট বা যান্ত্রিক সিস্টেমের Zero-Input ও Zero-State রেসপন্স একসাথে বের হয়!',
          'Unilateral Integration ও s-Differentiation: L{∫₀⁻^t x(τ) dτ} = **[[X(s)|s]]** এবং **t x(t) ↔ −[[dX(s)|ds]]** (মাইনাস চিহ্নটি খেয়াল রাখো!)।'
        ]
      },
      {
        heading: 'Initial Value Theorem (IVT), Final Value Theorem (FVT) & Partial Fraction Expansion',
        body: 'পুরো ইনভার্স ল্যাপ্লাস না করেই t = 0⁺ এবং t → ∞ মুহূর্তে সিগন্যালের মান জানার দুটি অবিশ্বাস্য শর্টকাট হলো IVT ও FVT। কিন্তু এদের প্রয়োগ-শর্ত না মানলে BCS/BUET পরীক্ষায় সরাসরি নেগেটিভ নম্বর হয়!',
        bullets: [
          'Initial Value Theorem (IVT): **x(0⁺) = lim (s→∞) [s X(s)]**। শর্ত: X(s) অবশ্যই **Strictly Proper** হতে হবে (লবের ঘাত < হরের ঘাত), অর্থাৎ t = 0 তে কোনো δ(t) বা δ′(t) থাকা যাবে না (থাকলে আগে আলাদা করতে হবে!)।',
          'Final Value Theorem (FVT): **x(∞) = lim (s→0) [s X(s)]**। **অতি গুরুত্বপূর্ণ শর্ত:** **s X(s)-এর সকল পোল অবশ্যই বাম অর্ধ-তলে (Open LHP: Re(p_k) < 0) থাকতে হবে!**',
          'FVT কখন সম্পূর্ণ অবৈধ (INVALID)?: যদি X(s)-এর কোনো পোল **ডান অর্ধ-তলে (RHP)** থাকে (যেমন s = +2 ⇒ e^(+2t) → ∞), অথবা **কাল্পনিক অক্ষে (jω-axis)** থাকে (যেমন s = ±j3 ⇒ cos(3t) দুলতে থাকে!), অথবা মূলে **একাধিক পোল** থাকে (যেমন [[1|s²]] ⇒ র‍্যাম্প t → ∞) — তবে FVT সরাসরি **মিথ্যা উত্তর দেয়!**',
          'Partial Fraction — Distinct Real Poles: X(s) = [[N(s)|(s−p_1)(s−p_2)...]] = Σ [[A_k|s − p_k]], যেখানে **Heaviside Cover-Up Rule**: **A_k = (s − p_k) X(s) ∣_(s = p_k)**।',
          'Partial Fraction — Repeated Poles: (s − p)^m ফ্যাক্টর থাকলে [[B_1|s−p]] + [[B_2|(s−p)²]] + ... + [[B_m|(s−p)^m]] ধরে গুণ-তুলনা বা ডেরিভেটিভ **B_(m−k) = [[1|k!]] [[d^k|ds^k]] [(s−p)^m X(s)] ∣_(s = p)** ব্যবহার করো।',
          'Improper Rational Function: যদি লবের ঘাত ≥ হরের ঘাত হয়, তবে আগে **Long Polynomial Division** করে ভাগফল আলাদা করো (যা δ(t), δ′(t) তৈরি করে), তারপর Proper অংশে Partial Fraction করো।'
        ]
      },
      {
        heading: 'Z-Transform Fundamentals: Bilateral/Unilateral Definitions, Pairs & Key Properties',
        body: 'ডিসক্রিট-টাইম সিগন্যাল ও ডিজিটাল ফিল্টার/কন্ট্রোলারের জন্য Laplace Transform-এর সরাসরি অনুরূপ হলো Z-Transform, যেখানে কমপ্লেক্স চলক **z = r e^(jΩ)**। s-প্লেন থেকে z-প্লেন ম্যাপিং সম্পর্ক হলো **z = e^(sT_s)**।',
        bullets: [
          'Bilateral ও Unilateral Z-Transform: **X(z) = Σ x[n] z^(−n)** (Bilateral: n = −∞..+∞; Unilateral: n = 0..+∞)। এটি x[n]-এর DTFT X(e^(jΩ)) ও এক্সপোনেনশিয়াল ওয়েটিং r^(−n)-এর সমন্বয়: **X(r e^(jΩ)) = DTFT{x[n] r^(−n)}**।',
          'মৌলিক Z-Transform জোড়া: **δ[n] ↔ 1** (সব z); **δ[n − k] ↔ z^(−k)** (k > 0, z ≠ 0); **u[n] ↔ [[1|1 − z^(−1)]] = [[z|z − 1]]** (ROC: ∣z∣ > 1)।',
          'Causal ও Anti-Causal Exponential জোড়া: **a^n u[n] ↔ [[1|1 − a z^(−1)]] = [[z|z − a]]** (ROC: **∣z∣ > ∣a∣**); **−a^n u[−n − 1] ↔ [[1|1 − a z^(−1)]]** (ROC: **∣z∣ < ∣a∣** — একই X(z), ভিন্ন ROC!)।',
          'অন্যান্য গুরুত্বপূর্ণ জোড়া: **n a^n u[n] ↔ [[a z^(−1)|(1 − a z^(−1))²]]** (∣z∣ > ∣a∣); cos(Ω_0 n) u[n] ↔ **[[1 − z^(−1) cos Ω_0|1 − 2 z^(−1) cos Ω_0 + z^(−2)]]**; sin(Ω_0 n) u[n] ↔ **[[z^(−1) sin Ω_0|1 − 2 z^(−1) cos Ω_0 + z^(−2)]]**।',
          'Time Shift (Bilateral বনাম Unilateral — পরীক্ষার প্রাণ!): Bilateral-এ x[n − k] ↔ **z^(−k) X(z)**। কিন্তু **Unilateral Z-Transform**-এ প্রাথমিক শর্ত যুক্ত হয়: **Z_+{x[n − 1]} = z^(−1) X_+(z) + x[−1]** এবং **Z_+{x[n − 2]} = z^(−2) X_+(z) + x[−1] z^(−1) + x[−2]**!',
          'অন্যান্য প্রপার্টি: **Z-Scaling:** a^n x[n] ↔ X(z/a); **Differentiation in z:** n x[n] ↔ **−z [[dX(z)|dz]]**; **Convolution:** x[n] * h[n] ↔ X(z) H(z); **IVT:** x[0] = lim (z→∞) X(z) (causal); **FVT:** x[∞] = lim (z→1) (1 − z^(−1)) X(z) (সব পোল ∣z∣ < 1 ও কেবল সরল পোল z = 1 অনুমোদিত!)।'
        ]
      },
      {
        heading: 'Z-Plane ROC, Unit Circle ∣z∣ = 1, Stability (∣p_k∣ < 1), Inverse Z & Difference Equations',
        body: 's-প্লেনের jω-অক্ষ **z = e^(sT_s)** ম্যাপিংয়ে z-প্লেনের **Unit Circle (∣z∣ = 1)**-এ পরিণত হয়, আর বাম অর্ধ-তল (LHP: Re(s) < 0) রূপান্তরিত হয় **Unit Circle-এর ভেতরের অঞ্চলে (∣z∣ < 1)**!',
        diagram: 'fig-sig-fourier-z',
        bullets: [
          'Z-Plane ROC-এর জ্যামিতি: ROC হলো মূলবিন্দু-কেন্দ্রিক **বৃত্তাকার রিং বা অ্যানুলাস (r_1 < ∣z∣ < r_2)** যা কোনো পোল ধারণ করে না। Causal/Right-sided: **সবচেয়ে বাইরের পোলের বাইরে (∣z∣ > r_max)**; Anti-causal/Left-sided: **সবচেয়ে ভেতরের পোলের ভেতরে (∣z∣ < r_min)**; Two-sided: দুটি পোলের মাঝখানের রিং।',
          'DTFT অস্তিত্ব ও BIBO Stability: ROC-এর ভেতরে **Unit Circle (∣z∣ = 1)** অন্তর্ভুক্ত থাকলেই কেবল DTFT X(e^(jΩ)) = X(z)∣_(z = e^(jΩ)) অস্তিত্বশীল হয় এবং LTI সিস্টেমটি **BIBO Stable** হয়!',
          'Causal ও Stable ডিসক্রিট সিস্টেমের স্বর্ণসূত্র: একটি Causal ও Rational ডিসক্রিট LTI সিস্টেম BIBO Stable হবে যদি এবং কেবল যদি **এর সকল পোল Unit Circle-এর কঠোরভাবে ভেতরে থাকে (∣p_k∣ < 1)**! (পোল ∣p∣ = 1 তে থাকলে মার্জিনাল/অসিলেটরি, ∣p∣ > 1 হলে অস্থিতিশীল!)।',
          'Inverse Z-Transform — Partial Fraction পদ্ধতি: প্রথমে সাধারণত **[[X(z)|z]]** আকারে নিয়ে (z^(−1) ফর্মে সরাসরি!) A/(1 − p_k z^(−1)) পদে ভাঙো; এরপর **ROC অনুযায়ী** সিদ্ধান্ত নাও — যে পোলের ∣p_k∣ ROC-এর ভেতরের সীমায় (বাইরের দিকে) তা **Right-sided (+p_k^n u[n])**, আর যে পোলের ∣p_k∣ বাইরের সীমায় (ভেতরের দিকে) তা **Left-sided (−p_k^n u[−n−1])**!',
          'Inverse Z-Transform — Power Series (Long Division) পদ্ধতি: **Causal (ROC: ∣z∣ > r_max)** হলে X(z) = h[0] + h[1] z^(−1) + h[2] z^(−2) + ... (z-এর ঘাত অধঃক্রমে ভাগ); আর **Anti-causal (ROC: ∣z∣ < r_min)** হলে ধনাত্মক ঘাত z^1, z^2, ... আকারে সাজাতে হবে!',
          'Difference Equation সমাধান: N-ক্রমের ডিফারেন্স সমীকরণ Σ a_k y[n−k] = Σ b_m x[n−m]-এ Unilateral Z-Transform প্রয়োগ করে প্রাথমিক শর্ত (y[−1], y[−2]...) বসাও, Y_+(z) আলাদা করো, Partial Fraction করে y[n] বের করো এবং n = 0, 1, 2 বসিয়ে মূল সমীকরণে যাচাই করো!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: Essential Laplace Transform Pairs & Regions of Convergence (ROC)',
        headers: ['Time-Domain Signal x(t)', 'Laplace Transform X(s)', 'ROC', 'Key Property / Exam Note'],
        rows: [
          ['δ(t) (Unit Impulse)', '1', 'All s (entire plane)', 'Identity element for convolution'],
          ['δ(t − t_0)', 'e^(−s t_0)', 'All s', 'Pure delay line in s-domain'],
          ['u(t) (Unit Step)', '1 / s', 'Re(s) > 0', 'One pole at origin (marginal)'],
          ['t u(t) (Unit Ramp)', '1 / s²', 'Re(s) > 0', 'Double pole at origin (FVT invalid!)'],
          ['t^n u(t) / n!', '1 / s^(n+1)', 'Re(s) > 0', 'Multiply by n! for t^n u(t)'],
          ['e^(−at) u(t)', '1 / (s + a)', 'Re(s) > −a', 'Causal; stable iff Re(a) > 0'],
          ['−e^(−at) u(−t)', '1 / (s + a)', 'Re(s) < −a', 'Anti-causal; same X(s), left ROC!'],
          ['t e^(−at) u(t)', '1 / (s + a)²', 'Re(s) > −a', 'Critically damped double pole'],
          ['cos(ω_0 t) u(t)', 's / (s² + ω_0²)', 'Re(s) > 0', 'Poles at ±jω_0 (undamped)'],
          ['e^(−at) sin(ω_0 t) u(t)', 'ω_0 / [(s + a)² + ω_0²]', 'Re(s) > −a', 'Underdamped oscillatory decay']
        ]
      },
      {
        title: 'Table 9.2: Laplace (s-Plane) vs Z-Transform (z-Plane) ROC, Causality & Stability Matrix',
        headers: ['Property / Condition', 'Continuous-Time (s-Plane)', 'Discrete-Time (z-Plane)', 'Mapping Relation z = e^(sT_s)', 'Exam Verdict'],
        rows: [
          ['Variable Definition', 's = σ + jω', 'z = r e^(jΩ)', 'r = e^(σT_s), Ω = ωT_s', 'Primary strip: −π ≤ Ω ≤ π'],
          ['Stability Boundary', 'jω-axis (σ = Re(s) = 0)', 'Unit Circle (∣z∣ = 1)', 'σ = 0 ⇒ r = e^0 = 1', 'Boundary for Fourier transform!'],
          ['Stable Pole Region', 'Open LHP (Re(s) < 0)', 'Inside Unit Circle (∣z∣ < 1)', 'σ < 0 ⇒ r < 1', 'Decaying transient response'],
          ['Unstable Pole Region', 'Open RHP (Re(s) > 0)', 'Outside Unit Circle (∣z∣ > 1)', 'σ > 0 ⇒ r > 1', 'Growing exponential blow-up'],
          ['ROC Geometry', 'Vertical strips parallel to jω', 'Concentric rings centered at 0', 'Vertical line → Circle', 'ROC never contains any poles'],
          ['Right-Sided ROC', 'Re(s) > σ_max', '∣z∣ > r_max (include ∞ if causal)', 'Outside rightmost pole', 'Causal iff ROC right/outside'],
          ['Left-Sided ROC', 'Re(s) < σ_min', '∣z∣ < r_min (include 0 if anti-causal)', 'Inside leftmost pole', 'Anti-causal iff ROC left/inside'],
          ['BIBO Stability Test', 'jω-axis strictly inside ROC', 'Unit circle ∣z∣ = 1 inside ROC', 'FT exists iff BIBO stable', 'Applies to non-causal systems too!'],
          ['Causal + Stable Test', 'All poles in Re(s) < 0', 'All poles in ∣z∣ < 1', 'Check pole magnitudes!', 'Most asked BCS/BUET rule!']
        ]
      },
      {
        title: 'Table 9.3: Essential Z-Transform Pairs & Properties Reference',
        headers: ['Sequence x[n] / Operation', 'Z-Transform X(z)', 'ROC', 'Important Exam Note'],
        rows: [
          ['δ[n]', '1', 'All z', 'Impulse response of identity system'],
          ['δ[n − k] (k > 0)', 'z^(−k)', 'All z except 0', 'Unit delay operator z^(−1)'],
          ['u[n]', '1 / (1 − z^(−1)) = z / (z − 1)', '∣z∣ > 1', 'Pole at z = +1 (marginal)'],
          ['a^n u[n]', '1 / (1 − a z^(−1)) = z / (z − a)', '∣z∣ > ∣a∣', 'Stable causal iff ∣a∣ < 1'],
          ['−a^n u[−n − 1]', '1 / (1 − a z^(−1)) = z / (z − a)', '∣z∣ < ∣a∣', 'Anti-causal twin of a^n u[n]!'],
          ['n a^n u[n]', 'a z^(−1) / (1 − a z^(−1))²', '∣z∣ > ∣a∣', 'From −z dX/dz differentiation'],
          ['cos(Ω_0 n) u[n]', '(1 − z^(−1) cos Ω_0)/(1 − 2z^(−1) cos Ω_0 + z^(−2))', '∣z∣ > 1', 'Complex conjugate poles on ∣z∣=1'],
          ['x[n − 1] (Unilateral!)', 'z^(−1) X_+(z) + x[−1]', 'Same as X_+', 'Must include initial value x[−1]!'],
          ['a^n x[n] (z-Scaling)', 'X(z / a)', '∣a∣·R_1 < ∣z∣ < ∣a∣·R_2', 'Scales pole radius by ∣a∣'],
          ['x[n] * h[n] (Convolution)', 'X(z) H(z)', 'At least ROC_x ∩ ROC_h', 'Pole-zero cancel can widen ROC']
        ]
      }
    ],
    formulas: [
      {
        name: 'Bilateral & Unilateral Laplace Transform Definitions',
        eq: 'X(s) = ∫_(−∞)^∞ x(t) e^(−st) dt,     X_+(s) = ∫_(0⁻)^∞ x(t) e^(−st) dt   (s = σ + jω)',
        note: 'Lower limit 0⁻ captures impulses and initial conditions at t = 0.'
      },
      {
        name: 'Unilateral Laplace Differentiation Property (Initial Conditions)',
        eq: 'L{[[dx|dt]]} = s X(s) − x(0⁻),     L{[[d²x|dt²]]} = s² X(s) − s x(0⁻) − x′(0⁻)',
        note: 'Foundation for solving ODEs and RLC circuits with stored energy.'
      },
      {
        name: 'Laplace Initial Value Theorem (IVT) & Final Value Theorem (FVT)',
        eq: 'x(0⁺) = lim_(s→∞) [s X(s)],     x(∞) = lim_(s→0) [s X(s)]',
        note: 'FVT valid ONLY if all poles of s X(s) lie strictly in Re(s) < 0!'
      },
      {
        name: 'Causal Exponential & Damped Sinusoid Laplace Pairs',
        eq: 'e^(−at) u(t) ↔ [[1|s + a]],   e^(−at) cos(ω_0 t) u(t) ↔ [[s + a|(s + a)² + ω_0²]],   e^(−at) sin(ω_0 t) u(t) ↔ [[ω_0|(s + a)² + ω_0²]]',
        note: 'All have right-sided ROC: Re(s) > −a.'
      },
      {
        name: 'Bilateral & Unilateral Z-Transform Definitions',
        eq: 'X(z) = Σ_(n=−∞)^∞ x[n] z^(−n),     X_+(z) = Σ_(n=0)^∞ x[n] z^(−n)   (z = r e^(jΩ))',
        note: 'Reduces to DTFT on the unit circle z = e^(jΩ) when unit circle ∈ ROC.'
      },
      {
        name: 'Causal vs Anti-Causal Z-Transform Twin Pair',
        eq: 'a^n u[n] ↔ [[1|1 − a z^(−1)]] (∣z∣ > ∣a∣),     −a^n u[−n−1] ↔ [[1|1 − a z^(−1)]] (∣z∣ < ∣a∣)',
        note: 'Identical rational function; ROC alone determines time-domain causality.'
      },
      {
        name: 'Unilateral Z-Transform Time-Shift (Difference Equations)',
        eq: 'Z_+{x[n − 1]} = z^(−1) X_+(z) + x[−1],     Z_+{x[n − 2]} = z^(−2) X_+(z) + x[−1] z^(−1) + x[−2]',
        note: 'Essential for solving difference equations with non-zero initial states.'
      },
      {
        name: 'Z-Transform IVT & FVT (Causal Sequences)',
        eq: 'x[0] = lim_(z→∞) X(z),     x[∞] = lim_(z→1) [(1 − z^(−1)) X(z)]',
        note: 'FVT valid ONLY if all poles of (1 − z^(−1)) X(z) lie strictly inside ∣z∣ < 1.'
      },
      {
        name: 's-Plane to z-Plane Mapping Relation',
        eq: 'z = e^(s T_s) = e^(σ T_s) · e^(j ω T_s)   ⇒   ∣z∣ = e^(σ T_s),   Ω = ω T_s',
        note: 'Maps LHP → ∣z∣ < 1, jω-axis → ∣z∣ = 1, RHP → ∣z∣ > 1.'
      },
      {
        name: 'BIBO Stability & Causality Master Criteria',
        eq: 's-Plane Causal+Stable: Re(p_k) < 0   |   z-Plane Causal+Stable: ∣p_k∣ < 1   |   General Stable: jω-axis (or ∣z∣=1) ∈ ROC',
        note: 'One-line golden rule for all continuous and discrete LTI systems.'
      }
    ],
    workedExamples: [
      {
        title: 'Two-Sided Laplace Transform, Poles, ROC Strip & BIBO Stability Check',
        problem: 'Find the bilateral Laplace transform X(s), pole-zero locations, and Region of Convergence (ROC) for x(t) = e^(−2t) u(t) + e^(3t) u(−t). Determine whether x(t) is causal, whether its CTFT exists, and whether an LTI system with impulse response h(t) = x(t) is BIBO stable.',
        steps: `Given Data:
x(t) = x_1(t) + x_2(t) = e^(−2t) u(t) + e^(3t) u(−t)

Step 1 (Transform Each Component & Its ROC):
• Causal part x_1(t) = e^(−2t) u(t) ⇒ X_1(s) = [[1|s + 2]],   ROC_1: Re(s) > −2
• Anti-causal part x_2(t) = e^(3t) u(−t) = −[−e^(3t) u(−t)]
  Using −e^(−at) u(−t) ↔ [[1|s + a]] with a = −3:
  X_2(s) = [[−1|s − 3]],   ROC_2: Re(s) < 3

Step 2 (Combine X(s) & Intersect ROCs):
X(s) = [[1|s + 2]] − [[1|s − 3]] = [[(s − 3) − (s + 2)|(s + 2)(s − 3)]] = ==[[−5|(s + 2)(s − 3)]]==
ROC = ROC_1 ∩ ROC_2 = ==−2 < Re(s) < 3== (Vertical strip between poles!)

Step 3 (Poles & Zeros):
Finite Zeros: None
Poles: s = ==−2== and s = ==+3==

Step 4 (Causality, CTFT & BIBO Stability):
• Causality: Two-sided (u(−t) present) ⇒ ==Non-causal==
• CTFT Existence: Does jω-axis (Re(s) = 0) lie inside −2 < Re(s) < 3? YES (−2 < 0 < 3) ⇒ ==CTFT exists!==
• BIBO Stability: Since jω-axis lies strictly inside ROC ⇒ ==BIBO Stable!==

Answer: X(s) = ==−5 / [(s + 2)(s − 3)]==, ROC: ==−2 < Re(s) < 3==, ==Non-causal but BIBO Stable==`,
        shortcut: 'লক্ষ্য করো: পোল s = +3 ডান অর্ধ-তলে থাকা সত্ত্বেও সিস্টেমটি STABLE — কারণ এটি Non-causal (ROC-তে jω-অক্ষ আছে)! পোল-দেখে-অস্থিতিশীল বলার আগে সর্বদা ROC/Causality যাচাই করো!'
      },
      {
        title: 'Laplace Initial Value Theorem (IVT) & Final Value Theorem (FVT) — Valid & Trap Cases',
        problem: 'Part (A): Given X_1(s) = (5s + 20) / [s(s² + 4s + 8)], find x_1(0⁺) and x_1(∞) using IVT and FVT (verify pole condition!). Part (B): Can FVT be applied to X_2(s) = (2s + 1) / (s² + 9)? Explain rigorously and find lim_(t→∞) x_2(t).',
        steps: `Part (A) — X_1(s) = [[5s + 20|s(s² + 4s + 8)]]:
Step 1 (Check IVT Condition & Compute x_1(0⁺)):
Degree of numerator (1) < Degree of denominator (3) ⇒ Strictly proper ✓
x_1(0⁺) = lim_(s→∞) [s X_1(s)] = lim_(s→∞) [[5s + 20|s² + 4s + 8]] = ==0==
(লক্ষ্য করো: s কাটা যাওয়ার পর লবের ঘাত 1 < হরের ঘাত 2 হওয়ায় s → ∞-এ সীমা শূন্যে নামে!)

Step 2 (Check FVT Pole Condition & Compute x_1(∞)):
s X_1(s) = [[5s + 20|s² + 4s + 8]]
Find poles of s X_1(s): s² + 4s + 8 = 0 ⇒ s = [[−4 ± √(16 − 32)|2]] = ==−2 ± j2==
Both poles have Re(s) = −2 < 0 (strictly in Open LHP) ⇒ FVT is ==VALID== ✓
x_1(∞) = lim_(s→0) [[5s + 20|s² + 4s + 8]] = [[20|8]] = ==2.5==

Part (B) — Trap Case X_2(s) = [[2s + 1|s² + 9]]:
Step 3 (Check Poles of s X_2(s)):
s X_2(s) = [[s(2s + 1)|s² + 9]]
Poles are s = ==±j3== (lying ON the imaginary jω-axis, NOT in Open LHP!)
⇒ FVT is ==INVALID (DO NOT apply!)==
Blindly plugging s = 0 would wrongly give 0!
Actual inverse Laplace: x_2(t) = [2 cos(3t) + [[1|3]] sin(3t)] u(t)
⇒ Sustained oscillation, so lim_(t→∞) x_2(t) ==does not exist (oscillates permanently)==!

Answer: (A) x_1(0⁺) = ==0==, x_1(∞) = ==2.5==; (B) FVT ==INVALID== (poles at ±j3, limit does not exist)`,
        shortcut: 'FVT-এর আগে সর্বদা এক সেকেন্ড থেমে s X(s)-এর হর = 0 চেক করো! jω-অক্ষ বা RHP-তে একটি পোল থাকলেই FVT বাতিল!'
      },
      {
        title: 'Solving Second-Order Differential Equation with Non-Zero Initial Conditions via Laplace',
        problem: 'Solve the linear differential equation y″(t) + 5 y′(t) + 6 y(t) = 2 u(t) subject to initial conditions y(0⁻) = 1 and y′(0⁻) = −1 using the unilateral Laplace transform. Verify y(0⁺), y′(0⁺), and y(∞).',
        steps: `Given Data:
ODE: y″(t) + 5 y′(t) + 6 y(t) = 2 u(t)
Initial conditions: y(0⁻) = 1,  y′(0⁻) = −1

Step 1 (Take Unilateral Laplace Transform):
[s² Y(s) − s y(0⁻) − y′(0⁻)] + 5 [s Y(s) − y(0⁻)] + 6 Y(s) = [[2|s]]
Substitute y(0⁻) = 1 and y′(0⁻) = −1:
[s² Y(s) − s + 1] + 5 [s Y(s) − 1] + 6 Y(s) = [[2|s]]
(s² + 5s + 6) Y(s) − s − 4 = [[2|s]]

Step 2 (Solve Algebraically for Y(s)):
(s + 2)(s + 3) Y(s) = s + 4 + [[2|s]] = [[s² + 4s + 2|s]]
Y(s) = [[s² + 4s + 2|s(s + 2)(s + 3)]]

Step 3 (Partial Fraction Expansion via Heaviside Cover-Up):
Y(s) = [[A|s]] + [[B|s + 2]] + [[C|s + 3]]
• A = [[0 + 0 + 2|(2)(3)]] = [[2|6]] = ==[[1|3]]==
• B = [[(−2)² + 4(−2) + 2|(−2)(1)]] = [[4 − 8 + 2|−2]] = [[−2|−2]] = ==1==
• C = [[(−3)² + 4(−3) + 2|(−3)(−1)]] = [[9 − 12 + 2|3]] = [[−1|3]] = ==−[[1|3]]==

Step 4 (Inverse Laplace Transform):
y(t) = ==([[1|3]] + e^(−2t) − [[1|3]] e^(−3t)) u(t)==

Step 5 (Verification of Initial & Final Values):
• y(0⁺) = [[1|3]] + 1 − [[1|3]] = ==1== (= y(0⁻) ✓)
• y′(t) = −2 e^(−2t) + e^(−3t) ⇒ y′(0⁺) = −2 + 1 = ==−1== (= y′(0⁻) ✓)
• y(∞) = ==[[1|3]]== (Matches FVT: lim s Y(s) = 2/6 = 1/3 ✓)

Answer: y(t) = ==([[1|3]] + e^(−2t) − [[1|3]] e^(−3t)) u(t)==`,
        shortcut: 'যেকোনো ODE সমাধান করার পর শেষে t = 0⁺ বসিয়ে y(0⁺) ও y′(0⁺) মিলিয়ে নাও — ১০ সেকেন্ডেই নিশ্চিত হয়ে যাবে পুরো অংক ১০০% নির্ভুল!'
      },
      {
        title: 'Inverse Bilateral Z-Transform for All Three Possible ROCs (Causal, Stable & Anti-Causal)',
        problem: 'Given X(z) = 1 / [(1 − 0.5 z^(−1))(1 − 2 z^(−1))], perform partial fraction expansion and determine the time-domain sequence x[n] for ALL three possible ROCs: (a) ∣z∣ > 2, (b) 0.5 < ∣z∣ < 2, and (c) ∣z∣ < 0.5. State causality and BIBO stability for each case.',
        diagram: 'fig-sig-fourier-z',
        steps: `Given Data:
X(z) = [[1|(1 − 0.5 z^(−1))(1 − 2 z^(−1))]]
Poles: z = ==0.5== and z = ==2== (in terms of z^(−1): let w = z^(−1) for easy cover-up!)

Step 1 (Partial Fraction in z^(−1) Form):
X(z) = [[A|1 − 0.5 z^(−1)]] + [[B|1 − 2 z^(−1)]]
• Set z^(−1) = 2 (for A): A = [[1|1 − 2(2)]] = [[1|−3]] = ==−[[1|3]]==
• Set z^(−1) = 0.5 (for B): B = [[1|1 − 0.5(0.5)]] = [[1|0.75]] = ==[[4|3]]==
So: X(z) = [[−1/3|1 − 0.5 z^(−1)]] + [[4/3|1 − 2 z^(−1)]]

Step 2 (Case a — ROC: ∣z∣ > 2, Outside Both Poles):
Both terms are right-sided (causal):
x[n] = ==[−[[1|3]] (0.5)^n + [[4|3]] (2)^n] u[n]==
Status: ==Causal, Unstable== (unit circle ∣z∣ = 1 is NOT in ROC; pole at 2 is outside!)

Step 3 (Case b — ROC: 0.5 < ∣z∣ < 2, Annular Ring):
• Pole 0.5 is inside ROC inner boundary ⇒ Right-sided: −[[1|3]] (0.5)^n u[n]
• Pole 2 is outside ROC outer boundary ⇒ Left-sided: −[[4|3]] (2)^n u[−n − 1]
x[n] = ==−[[1|3]] (0.5)^n u[n] − [[4|3]] (2)^n u[−n − 1]==
Status: ==Non-causal, BIBO STABLE== (unit circle ∣z∣ = 1 IS inside 0.5 < ∣z∣ < 2!)

Step 4 (Case c — ROC: ∣z∣ < 0.5, Inside Both Poles):
Both terms are left-sided (anti-causal):
x[n] = ==[[1|3]] (0.5)^n u[−n − 1] − [[4|3]] (2)^n u[−n − 1]==
Status: ==Anti-causal, Unstable== (unit circle NOT in ROC!)

Answer: (a) ==Causal Unstable==; (b) ==Non-causal STABLE==; (c) ==Anti-causal Unstable==`,
        shortcut: 'z-প্লেন রিং নিয়ম: যে পোল ROC-এর ভেতরের বৃত্তে থাকে তার টার্ম u[n] (প্লাস), আর যে পোল ROC-এর বাইরের বৃত্তে থাকে তার টার্ম −u[−n−1] (মাইনাস)!'
      },
      {
        title: 'Solving a Discrete-Time Difference Equation Using Unilateral Z-Transform',
        problem: 'Solve the first-order difference equation y[n] − 0.5 y[n − 1] = (0.25)^n u[n] with initial condition y[−1] = 2 using the unilateral Z-transform. Verify your closed-form solution for n = 0, 1, and 2 by direct recursion.',
        steps: `Given Data:
Difference Equation: y[n] − 0.5 y[n − 1] = (0.25)^n u[n]
Initial condition: y[−1] = 2

Step 1 (Take Unilateral Z-Transform):
Use Z_+{y[n − 1]} = z^(−1) Y(z) + y[−1] and Z_+{(0.25)^n u[n]} = [[1|1 − 0.25 z^(−1)]]:
Y(z) − 0.5 {z^(−1) Y(z) + y[−1]} = [[1|1 − 0.25 z^(−1)]]
Substitute y[−1] = 2 (note 0.5 × 2 = 1):
(1 − 0.5 z^(−1)) Y(z) − 1 = [[1|1 − 0.25 z^(−1)]]

Step 2 (Isolate Y(z) into ZIR + ZSR):
Y(z) = [[1|1 − 0.5 z^(−1)]] + [[1|(1 − 0.5 z^(−1))(1 − 0.25 z^(−1))]]
(First term = Zero-Input Response; second term = Zero-State Response)

Step 3 (Partial Fractions on Second Term):
[[1|(1 − 0.5 z^(−1))(1 − 0.25 z^(−1))]] = [[A|1 − 0.5 z^(−1)]] + [[B|1 − 0.25 z^(−1)]]
• Set z^(−1) = 2: A = [[1|1 − 0.25(2)]] = [[1|0.5]] = ==2==
• Set z^(−1) = 4: B = [[1|1 − 0.5(4)]] = [[1|−1]] = ==−1==
Combine with ZIR:
Y(z) = [[1 + 2|1 − 0.5 z^(−1)]] − [[1|1 − 0.25 z^(−1)]] = ==[[3|1 − 0.5 z^(−1)]] − [[1|1 − 0.25 z^(−1)]]==

Step 4 (Inverse Z-Transform — Causal):
y[n] = ==[3 (0.5)^n − (0.25)^n] u[n]==

Step 5 (Direct Recursion Verification):
• n = 0: Formula = 3(1) − 1 = ==2== | Recursion = 0.5(2) + 1 = ==2== ✓
• n = 1: Formula = 3(0.5) − 0.25 = ==1.25== | Recursion = 0.5(2) + 0.25 = ==1.25== ✓
• n = 2: Formula = 3(0.25) − 0.0625 = ==0.6875== | Recursion = 0.5(1.25) + 0.0625 = ==0.6875== ✓

Answer: y[n] = ==[3 (0.5)^n − (0.25)^n] u[n]==`,
        shortcut: 'সবসময় প্রথম ৩টি স্যাম্পল (n = 0, 1, 2) মূল সমীকরণে রিকার্সন করে মিলিয়ে নাও — ভুল হওয়ার সম্ভাবনা শূন্যে নেমে আসবে!'
      }
    ],
    setterTraps: [
      'FVT Blind Substitution ফাঁদ: X(s) = 1/(s² + 4) বা (s+1)/(s²−1)-এ না ভেবে s→0 বসিয়ে x(∞) = 0 লেখা মারাত্মক ভুল! s X(s)-এর কোনো পোল RHP বা jω-অক্ষে থাকলে FVT সম্পূর্ণ অবৈধ।',
      'ROC ছাড়া ইনভার্স ফাঁদ: 1/(s+a) মানেই e^(−at) u(t) নয়, আর 1/(1 − a z^(−1)) মানেই a^n u[n] নয় — ROC বামদিকে বা ভেতরে থাকলে উত্তর হবে −e^(−at) u(−t) বা −a^n u[−n−1]!',
      'Non-Causal Stability ফাঁদ: "ডান অর্ধ-তলে (s = +2) বা ইউনিট সার্কেলের বাইরে (z = 2) পোল থাকলে সিস্টেম অবশ্যই অস্থিতিশীল" — এটি কেবল CAUSAL সিস্টেমের জন্য সত্য! Non-causal / দুই-পাশের সিস্টেমে ROC-তে jω-অক্ষ (বা ∣z∣ = 1) থাকলে সেটি সম্পূর্ণ BIBO Stable হয়!',
      'IVT-তে Improper Function ফাঁদ: X(s) = (2s + 3)/(s + 1)-এ সরাসরি lim s X(s) বসালে ∞ আসবে! আগে Long Division করে X(s) = 2 + 1/(s + 1) লেখো (2 δ(t) আলাদা করো), তারপর Proper অংশে IVT দিয়ে x(0⁺) = 1 পাও।',
      'Unilateral Z-Transform Shift চিহ্ন ফাঁদ: Z_+{x[n − 1]} = z^(−1) X_+(z) + x[−1] (এখানে PLUS x[−1]!), অথচ Laplace-এ L{dx/dt} = s X(s) − x(0⁻) (এখানে MINUS x(0⁻)!) — এই চিহ্ন উল্টে দেওয়া পরীক্ষায় সবচেয়ে সাধারণ ভুল!',
      'Z-Plane ও s-Plane কনফিউশন: Continuous সিস্টেমে Stable পোল Re(s) < 0 (নেগেটিভ রিয়েল পার্ট, s = −0.5 স্থিতিশীল কিন্তু s = +0.5 অস্থিতিশীল); Discrete সিস্টেমে Stable পোল ∣z∣ < 1 (ম্যাগনিটিউড 1 এর কম, তাই z = −0.5 ও z = +0.5 দুটোই স্থিতিশীল!)'
    ],
    uncommonFramework: 'যেকোনো আনকমন Laplace / Z-Transform সমস্যা ৪ ধাপে সমাধান করো: (১) Bilateral নাকি Unilateral তা চিহ্নিত করো (প্রাথমিক শর্ত থাকলে অবশ্যই Unilateral); (২) আগে পোলগুলো বের করে s-প্লেন (jω-অক্ষের সাপেক্ষে) বা z-প্লেনে (Unit Circle ∣z∣ = 1-এর সাপেক্ষে) আঁকো; (৩) Causality ও Stability মন্তব্যের আগে সর্বদা ROC-তে jω-অক্ষ বা ∣z∣ = 1 আছে কি না এবং FVT-এর আগে সব পোল LHP / ∣z∣ < 1-এ আছে কি না যাচাই করো; (৪) Partial Fraction-এ Cover-Up ব্যবহার করো এবং শেষে t = 0⁺ / t → ∞ বা n = 0, 1, 2 বসিয়ে উত্তর ক্রস-চেক করো।',
    mcqs: [
      {
        q: 'Which statement about the Region of Convergence (ROC) of a Laplace transform is ALWAYS true?',
        options: ['The ROC always includes the jω-axis', 'The ROC can contain simple poles but not double poles', 'The ROC never contains any poles', 'The ROC is a circle centered at the origin'],
        ans: 2,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'পোল বিন্দুতে X(s) অসীম (∞) হয়ে যায় বলে কনভার্জেন্স অসম্ভব। তাই s-প্লেন বা z-প্লেনে ==The ROC never contains any poles==।'
      },
      {
        q: 'A causal rational continuous-time LTI system is BIBO stable if and only if all its poles lie in the:',
        options: ['Right half of the s-plane', 'Open left half of the s-plane (Re(s) < 0)', 'On the jω-axis', 'Inside the unit circle'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'Causal সিস্টেমের ROC হলো সবচেয়ে ডানদিকের পোলের ডান পাশে (Re(s) > σ_max)। BIBO স্থিতিশীলতার জন্য jω-অক্ষ ROC-তে থাকতে হলে σ_max < 0 অর্থাৎ সব পোল ==Open left half of the s-plane (Re(s) < 0)==-এ থাকতে হবে।'
      },
      {
        q: 'The Laplace transform of x(t) = e^(−4t) u(t) along with its ROC is:',
        options: ['1/(s − 4), Re(s) > 4', '1/(s + 4), Re(s) > −4', '1/(s + 4), Re(s) < −4', 's/(s + 4), Re(s) > −4'],
        ans: 1,
        tag: 'BPDB AE',
        examTag: 'BPDB AE',
        exp: 'Standard pair: e^(−at) u(t) ↔ [[1|s + a]] with right-sided ROC: Re(s) > −a।\nএখানে a = 4 ⇒ ==1/(s + 4), Re(s) > −4==।'
      },
      {
        q: 'If X(s) = 1 / (s + 5) has ROC Re(s) < −5, then the corresponding time-domain signal x(t) is:',
        options: ['e^(−5t) u(t)', '−e^(−5t) u(t)', '−e^(−5t) u(−t)', 'e^(5t) u(−t)'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'বাম-পাশের ROC (Re(s) < −5) মানেই এটি Anti-causal (u(−t)) সিগন্যাল।\nStandard twin pair: −e^(−at) u(−t) ↔ [[1|s + a]], Re(s) < −a ⇒ ==−e^(−5t) u(−t)==।'
      },
      {
        q: 'The continuous-time Fourier transform X(ω) can be obtained directly as X(s) evaluated at s = jω if and only if:',
        options: ['All zeros are in the LHP', 'The signal is causal', 'The jω-axis is included inside the ROC', 'The system is minimum-phase'],
        ans: 2,
        tag: 'PGCB AE',
        examTag: 'PGCB AE',
        exp: 's = σ + jω তে σ = 0 বসালেই CTFT পাওয়া যায়; তাই সিস্টেম কনভার্জ করার জন্য অবশ্যই ==The jω-axis is included inside the ROC== হতে হবে।'
      },
      {
        q: 'Using the Initial Value Theorem, what is x(0⁺) for X(s) = (4s + 10) / [s² + 6s + 8]?',
        options: ['0', '1.25', '4', '10'],
        ans: 2,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'Strictly proper check: লবের ঘাত (1) < হরের ঘাত (2) ✓\nFormula: x(0⁺) = lim_(s→∞) [s X(s)] = lim_(s→∞) [[4s² + 10s|s² + 6s + 8]] = ==4=='
      },
      {
        q: 'For X(s) = (3s + 12) / [s(s² + 3s + 6)], the final value x(∞) is:',
        options: ['0', '2', '3', 'Does not exist'],
        ans: 1,
        tag: 'DESCO AE',
        examTag: 'DESCO AE',
        exp: 's X(s) = [[3s + 12|s² + 3s + 6]]।\nহর s² + 3s + 6 = 0 ⇒ সব পোল LHP-তে (Re(s) = −1.5 < 0), তাই FVT বৈধ!\nx(∞) = lim_(s→0) [[3s + 12|s² + 3s + 6]] = [[12|6]] = ==2=='
      },
      {
        q: 'The Final Value Theorem CANNOT be applied to which of the following Laplace transforms?',
        options: ['5 / [s(s + 2)]', '1 / (s + 3)²', '1 / (s² + 4)', '(s + 1) / [s(s² + 2s + 5)]'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: '1/(s² + 4)-এর পোল s = ±j2 (কাল্পনিক jω-অক্ষের ওপর!)। তাই এর বিপরীত ল্যাপ্লাস 0.5 sin(2t) চিরকাল দুলতে থাকে এবং FVT প্রয়োগ করা যায় না ⇒ ==1 / (s² + 4)==।'
      },
      {
        q: 'What is the unilateral Laplace transform of d²y(t)/dt²?',
        options: ['s² Y(s)', 's² Y(s) − s y(0⁻) − y′(0⁻)', 's² Y(s) + s y(0⁻) + y′(0⁻)', 's² Y(s) − y(0⁻)'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'প্রথম ডেরিভেটিভ: s Y(s) − y(0⁻)। পুনরায় প্রয়োগে:\nL{d²y/dt²} = ==s² Y(s) − s y(0⁻) − y′(0⁻)==।'
      },
      {
        q: 'The Laplace transform of t e^(−3t) u(t) is:',
        options: ['1 / (s + 3)', '1 / (s + 3)²', '3 / (s + 3)²', 's / (s + 3)²'],
        ans: 1,
        tag: 'DPDC AE',
        examTag: 'DPDC AE',
        exp: 's-Differentiation Rule: t x(t) ↔ −[[dX(s)|ds]]\nX(s) = (s + 3)^(−1) ⇒ −[[d|ds]](s + 3)^(−1) = ==1 / (s + 3)²=='
      },
      {
        q: 'A causal discrete-time LTI system with system function H(z) is BIBO stable if and only if:',
        options: ['All zeros lie inside ∣z∣ < 1', 'All poles lie strictly inside the unit circle ∣z∣ < 1', 'All poles lie on the unit circle ∣z∣ = 1', 'All poles lie in Re(z) < 0'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'z = e^(sT_s) ম্যাপিংয়ে s-প্লেনের LHP রূপান্তরিত হয় z-প্লেনের ইউনিট সার্কেলের ভেতরে (∣z∣ < 1)। তাই Causal + Stable শর্ত: ==All poles lie strictly inside the unit circle ∣z∣ < 1==।'
      },
      {
        q: 'Which of the following discrete-time poles corresponds to a STABLE causal system?',
        options: ['z = −0.8', 'z = 1.0', 'z = −1.2', 'z = 0.8 + j0.8'],
        ans: 0,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'প্রতিটি পোলের ম্যাগনিটিউড পরীক্ষা করো:\n• ∣−0.8∣ = 0.8 < 1 (Stable! ✓)\n• ∣1.0∣ = 1.0 (Marginal)\n• ∣−1.2∣ = 1.2 > 1 (Unstable)\n• ∣0.8 + j0.8∣ = √(0.64 + 0.64) = 1.131 > 1 (Unstable)\nসঠিক উত্তর: z = ==−0.8==।'
      },
      {
        q: 'The Z-transform of x[n] = (0.5)^n u[n] with its ROC is:',
        options: ['1 / (1 − 0.5 z^(−1)), ∣z∣ > 0.5', '1 / (1 − 0.5 z^(−1)), ∣z∣ < 0.5', '1 / (1 + 0.5 z^(−1)), ∣z∣ > 0.5', 'z / (z − 0.5), ∣z∣ < 0.5'],
        ans: 0,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'Standard pair: a^n u[n] ↔ [[1|1 − a z^(−1)]], ROC: ∣z∣ > ∣a∣।\na = 0.5 ⇒ ==1 / (1 − 0.5 z^(−1)), ∣z∣ > 0.5==।'
      },
      {
        q: 'The sequence x[n] = −(3)^n u[−n − 1] has Z-transform and ROC:',
        options: ['1 / (1 − 3 z^(−1)), ∣z∣ > 3', '1 / (1 − 3 z^(−1)), ∣z∣ < 3', '−1 / (1 − 3 z^(−1)), ∣z∣ < 3', '1 / (1 + 3 z^(−1)), ∣z∣ < 3'],
        ans: 1,
        tag: 'BTCL AE',
        examTag: 'BTCL AE',
        exp: 'Anti-causal twin pair: −a^n u[−n − 1] ↔ [[1|1 − a z^(−1)]], ROC: ∣z∣ < ∣a∣।\na = 3 ⇒ ==1 / (1 − 3 z^(−1)), ∣z∣ < 3==।'
      },
      {
        q: 'A non-causal discrete-time system has poles at z = 0.4 and z = 2.5. For the system to be BIBO stable, its ROC must be:',
        options: ['∣z∣ > 2.5', '∣z∣ < 0.4', '0.4 < ∣z∣ < 2.5', '∣z∣ > 0.4'],
        ans: 2,
        tag: 'PGCB AE',
        examTag: 'PGCB AE',
        exp: 'BIBO স্থিতিশীলতার জন্য Unit Circle (∣z∣ = 1) অবশ্যই ROC-তে থাকতে হবে।\nযেহেতু 0.4 < 1 < 2.5, তাই একমাত্র স্থিতিশীল ROC হলো ==0.4 < ∣z∣ < 2.5==।'
      },
      {
        q: 'Under the s-to-z mapping z = e^(sT_s), the left half of the s-plane maps to which region of the z-plane?',
        options: ['Outside the unit circle (∣z∣ > 1)', 'On the unit circle (∣z∣ = 1)', 'Inside the unit circle (∣z∣ < 1)', 'Left half of the z-plane'],
        ans: 2,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: '∣z∣ = e^(σT_s)। বাম অর্ধ-তলে σ < 0 হওয়ায় e^(σT_s) < 1 ⇒ ==Inside the unit circle (∣z∣ < 1)==।'
      },
      {
        q: 'What is the unilateral Z-transform of the delayed sequence y[n − 1]?',
        options: ['z^(−1) Y_+(z)', 'z^(−1) Y_+(z) − y[−1]', 'z^(−1) Y_+(z) + y[−1]', 'z Y_+(z) − y[0]'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'Σ_(n=0)^∞ y[n−1] z^(−n) = y[−1] + Σ_(m=0)^∞ y[m] z^(−(m+1)) = ==z^(−1) Y_+(z) + y[−1]==।'
      },
      {
        q: 'Using the Z-transform Initial Value Theorem, what is x[0] for X(z) = (2z² + 3z) / (z² − 0.5z + 0.1)?',
        options: ['0', '2', '3', '5'],
        ans: 1,
        tag: 'BPDB AE',
        examTag: 'BPDB AE',
        exp: 'Formula: x[0] = lim_(z→∞) X(z)\nlim_(z→∞) [[2z² + 3z|z² − 0.5z + 0.1]] = [[2|1]] = ==2=='
      },
      {
        q: 'What is the Z-transform of the causal unit ramp sequence x[n] = n u[n]?',
        options: ['1 / (1 − z^(−1))', 'z^(−1) / (1 − z^(−1))²', 'z / (z − 1)', '1 / (z − 1)²'],
        ans: 1,
        tag: 'DESCO AE',
        examTag: 'DESCO AE',
        exp: 'Differentiation property: n x[n] ↔ −z [[dX(z)|dz]]\nএখানে u[n] ↔ z/(z−1) ⇒ −z × [[−1|(z−1)²]] = [[z|(z−1)²]] = ==z^(−1) / (1 − z^(−1))²=='
      },
      {
        q: 'For a causal system with H(z) = 1 / (1 − 0.5 z^(−1)), the DC gain (at Ω = 0, i.e. z = 1) is:',
        options: ['0.5', '1', '2', '∞'],
        ans: 2,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'DC কম্পাঙ্ক Ω = 0 মানে z = e^(j0) = 1।\nH(1) = [[1|1 − 0.5(1)]] = [[1|0.5]] = ==2=='
      }
    ],
    written: [
      {
        q: 'List the fundamental properties of the Region of Convergence (ROC) in the Laplace transform. Distinguish clearly between Causality and BIBO Stability for continuous-time LTI systems, and explain with a mathematical counter-example why a system with a right-half-plane pole can still be BIBO stable.',
        marks: '10 Marks • BCS Tech EEE',
        framework: '1) 5 concise ROC properties -> 2) Exact definitions of Causality (h(t)=0 for t<0) and BIBO Stability (jω-axis ∈ ROC) -> 3) Counter-example h(t) = −e^(+2t) u(−t) with ROC Re(s) < 2.',
        modelAnswer: `1. Fundamental ROC Properties (s-Plane):
• ROC সর্বদা jω-অক্ষের সমান্তরাল উল্লম্ব স্ট্রিপ (Vertical Strips) নিয়ে গঠিত।
• ROC কখনোই কোনো পোল ধারণ করে না।
• Right-sided (causal) সিগন্যালের ROC: Re(s) > σ_max (সবচেয়ে ডান পোলের ডানে)।
• Left-sided (anti-causal) সিগন্যালের ROC: Re(s) < σ_min (সবচেয়ে বাম পোলের বামে)।
• Two-sided সিগন্যালের ROC (থাকলে): দুটি পোলের মাঝখানের ফালি σ_1 < Re(s) < σ_2।

2. Causality vs BIBO Stability:
• Causality: h(t) = 0 for t < 0 (ROC right-sided)।
• BIBO Stability: ∫ ∣h(t)∣ dt < ∞ ⇔ **jω-অক্ষ (Re(s) = 0) অবশ্যই ROC-এর ভেতরে থাকতে হবে**।
• কেবল যখন সিস্টেমটি Causal ও Rational হয়, তখনই Stability-এর শর্ত দাঁড়ায় "সব পোল Re(s) < 0 (Open LHP)-এ"।

3. Counter-Example (RHP Pole Yet BIBO Stable!):
ধরি, একটি **Anti-causal** সিস্টেমের ইম্পালস রেসপন্স:
h(t) = −e^(+2t) u(−t)
• Laplace Transform: H(s) = [[1|s − 2]], যার পোল **s = +2 (ডান অর্ধ-তলে!)**
• ROC: **Re(s) < 2** (বাম অর্ধ-তল ও jω-অক্ষ অন্তর্ভুক্ত!)
• Absolute integrability check: ∫_(−∞)^0 ∣−e^(2t)∣ dt = [ [[e^(2t)|2]] ]_(−∞)^0 = ==0.5 < ∞==!
⇒ অতএব পোল RHP-তে থাকা সত্ত্বেও সিস্টেমটি সম্পূর্ণ **==BIBO Stable==** (তবে Non-causal)।`
      },
      {
        q: 'Find the zero-state and zero-input response of a series RLC circuit governed by i″(t) + 4 i′(t) + 3 i(t) = 6 e^(−2t) u(t), with initial conditions i(0⁻) = 2 A and i′(0⁻) = −2 A/s, using the unilateral Laplace transform. Verify i(0⁺), i′(0⁺), and i(∞).',
        marks: '15 Marks • BCS Tech EEE / BUET AE',
        framework: '1) Apply unilateral Laplace with i(0⁻), i′(0⁻) -> 2) Explicitly separate I_ZIR(s) and I_ZSR(s) -> 3) Partial fractions via Cover-Up -> 4) Combine & verify initial/final values.',
        modelAnswer: `Given Data:
i″(t) + 4 i′(t) + 3 i(t) = 6 e^(−2t) u(t),   i(0⁻) = 2 A,   i′(0⁻) = −2 A/s

Step 1 (Unilateral Laplace Transform):
[s² I(s) − s(2) − (−2)] + 4 [s I(s) − 2] + 3 I(s) = [[6|s + 2]]
(s² + 4s + 3) I(s) − 2s − 6 = [[6|s + 2]]
Factor: s² + 4s + 3 = (s + 1)(s + 3)

Step 2 (Separate Zero-Input & Zero-State Response):
I(s) = I_ZIR(s) + I_ZSR(s)
• I_ZIR(s) = [[2s + 6|(s + 1)(s + 3)]] = [[2(s + 3)|(s + 1)(s + 3)]] = ==[[2|s + 1]]==
  ⇒ i_ZIR(t) = ==2 e^(−t) u(t) A==
• I_ZSR(s) = [[6|(s + 1)(s + 2)(s + 3)]]
  Partial Fractions:
  - A (at s = −1): [[6|(1)(2)]] = ==3==
  - B (at s = −2): [[6|(−1)(1)]] = ==−6==
  - C (at s = −3): [[6|(−2)(−1)]] = ==3==
  ⇒ i_ZSR(t) = ==(3 e^(−t) − 6 e^(−2t) + 3 e^(−3t)) u(t) A==

Step 3 (Total Response):
i(t) = i_ZIR(t) + i_ZSR(t) = ==(5 e^(−t) − 6 e^(−2t) + 3 e^(−3t)) u(t) A==

Step 4 (Verification):
• i(0⁺) = 5 − 6 + 3 = ==2 A== (= i(0⁻) ✓)
• i′(t) = −5 e^(−t) + 12 e^(−2t) − 9 e^(−3t) ⇒ i′(0⁺) = −5 + 12 − 9 = ==−2 A/s== (= i′(0⁻) ✓)
• i(∞) = ==0 A== (সব পোল −1, −2, −3 বাম অর্ধ-তলে ✓)`
      },
      {
        q: 'Derive the relationship between the s-plane and the z-plane via z = e^(sT_s). Sketch/describe the exact mapping of the jω-axis, LHP, RHP, and horizontal constant-frequency strips. Explain why all poles of a causal discrete-time system must lie strictly inside ∣z∣ < 1 for BIBO stability.',
        marks: '10 Marks • PGCB / BPDB AE',
        diagram: 'fig-sig-fourier-z',
        framework: '1) Write s = σ + jω and substitute into z = e^(sT_s) -> 2) Compute magnitude r = e^(σT_s) and angle Ω = ωT_s -> 3) Tabulate/list 4 region mappings -> 4) Prove absolute summability Σ ∣h[n]∣ < ∞ iff ∣p_k∣ < 1.',
        modelAnswer: `1. Derivation of Mapping:
Sampling an analog signal at period T_s gives poles related by z = e^(s T_s)।
Substitute s = σ + jω:
z = e^((σ + jω) T_s) = e^(σ T_s) · e^(j ω T_s) = r e^(jΩ)
Hence: **Magnitude r = ∣z∣ = e^(σ T_s)** এবং **Angle Ω = ω T_s**।

2. Exact Geometric Mapping of s-Plane → z-Plane:
• **jω-axis (σ = 0):** ∣z∣ = e^0 = ==1 (Unit Circle)==।
• **Open LHP (σ < 0):** ∣z∣ = e^(σT_s) < 1 ⇒ ==Inside the Unit Circle (∣z∣ < 1)==।
• **Open RHP (σ > 0):** ∣z∣ = e^(σT_s) > 1 ⇒ ==Outside the Unit Circle (∣z∣ > 1)==।
• **Primary Horizontal Strip (−ω_s/2 ≤ ω ≤ +ω_s/2):** Ω ∈ [−π, +π] — পুরো ইউনিট সার্কেলে একবার ঘুরে আসে; অন্যান্য স্ট্রিপ প্রতি 2π পরপর পুনরাবৃত্ত হয় (Aliasing!)।

3. Proof of Causal BIBO Stability (∣p_k∣ < 1):
একটি causal সিস্টেমের ইম্পালস রেসপন্স h[n] = Σ A_k (p_k)^n u[n]।
BIBO Stability শর্ত: Σ_(n=0)^∞ ∣h[n]∣ < ∞।
জ্যামিতিক সিরিজ Σ_(n=0)^∞ ∣p_k∣^n = [[1|1 − ∣p_k∣]] কনভার্জ করে **যদি এবং কেবল যদি ∣p_k∣ < 1 হয়!** (অন্যথায় ∣p_k∣ ≥ 1 হলে সিরিজটি অসীমে যায়।)`
      },
      {
        q: 'A causal discrete-time LTI system is described by y[n] − 0.7 y[n − 1] + 0.1 y[n − 2] = x[n]. Find (a) the system transfer function H(z), (b) poles, zeros, and ROC, (c) whether the system is BIBO stable, (d) the unit-impulse response h[n], and (e) the step response y_step[n] for zero initial conditions.',
        marks: '15 Marks • BCS Tech EEE',
        framework: '1) Z-transform to get H(z) -> 2) Factor denominator to locate poles 0.5 and 0.2 -> 3) Check ∣p_k∣ < 1 for stability -> 4) Partial fractions for h[n] -> 5) Multiply by 1/(1−z^(−1)) for step response y_step[n].',
        modelAnswer: `Given Data:
y[n] − 0.7 y[n − 1] + 0.1 y[n − 2] = x[n]  (Causal, zero initial conditions)

Step 1 (Transfer Function H(z)):
(1 − 0.7 z^(−1) + 0.1 z^(−2)) Y(z) = X(z)
Factor: (1 − 0.5 z^(−1))(1 − 0.2 z^(−1)) = 1 − 0.7 z^(−1) + 0.1 z^(−2)
H(z) = [[Y(z)|X(z)]] = ==[[1|(1 − 0.5 z^(−1))(1 − 0.2 z^(−1))]]== = ==[[z²|(z − 0.5)(z − 0.2)]]==

Step 2 (Poles, Zeros & ROC):
• Zeros: z = ==0, 0== (double zero at origin)
• Poles: z = ==0.5== and z = ==0.2==
• Causal ROC: ==∣z∣ > 0.5== (outside outermost pole)

Step 3 (BIBO Stability):
Since both poles satisfy ∣p_k∣ < 1 (0.5 < 1 এবং 0.2 < 1), unit circle ∣z∣ = 1 lies inside ROC ⇒ ==BIBO Stable!==

Step 4 (Impulse Response h[n]):
H(z) = [[A|1 − 0.5 z^(−1)]] + [[B|1 − 0.2 z^(−1)]]
• A (at z^(−1) = 2): [[1|1 − 0.2(2)]] = [[1|0.6]] = ==[[5|3]]==
• B (at z^(−1) = 5): [[1|1 − 0.5(5)]] = [[1|−1.5]] = ==−[[2|3]]==
h[n] = ==[[[5|3]] (0.5)^n − [[2|3]] (0.2)^n] u[n]==

Step 5 (Step Response y_step[n]):
Y(z) = H(z) × [[1|1 − z^(−1)]] = [[C|1 − z^(−1)]] + [[D|1 − 0.5 z^(−1)]] + [[E|1 − 0.2 z^(−1)]]
• C (at z^(−1) = 1): [[1|(0.5)(0.8)]] = [[1|0.4]] = ==2.5==
• D (at z^(−1) = 2): [[1|(−1)(0.6)]] = ==−[[5|3]]==
• E (at z^(−1) = 5): [[1|(−4)(−1.5)]] = [[1|6]] = ==[[1|6]]==
y_step[n] = ==[2.5 − [[5|3]] (0.5)^n + [[1|6]] (0.2)^n] u[n]==
(Check n = 0: 2.5 − 1.667 + 0.167 = 1.0 = h[0] ✓; n → ∞: 2.5 = H(1) ✓)`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 10: Electrical Engineering Materials, BCS Tech 200 Strategy & 6-Book Grand Vault
  // =========================================================================
  {
    id: 'eee-ms-ch10-bcs-tech-200-grand-vault',
    title: 'Chapter 10: Electrical Engineering Materials, BCS Technical EEE 200 Strategy & 6-Book Grand Formula Vault',
    textbook: 'S.O. Kasap / A.J. Dekker (Electrical Engineering Materials) • B.L. Theraja (Vol. 1–4) • BCS Technical EEE 200 Syllabus • PGCB / BPDB / DESCO / DPDC / BTCL / BUET AE Vault',
    basicsBn: 'এই অধ্যায়টি হলো আমাদের ৬টি বই (মোট ৬০টি অধ্যায়, ৩৬০টি সেকশন, ১৮০টি টেবিল, ৬০০টি সূত্র, ৩০০টি Theraja ম্যাথ, ১২০০টি MCQ ও ২৪০টি লিখিত প্রশ্ন)-এর চূড়ান্ত গ্র্যান্ড ভল্ট (Grand Finale)! এখানে দুটি অতি গুরুত্বপূর্ণ অংশ একত্র করা হয়েছে: (১) **Electrical Engineering Materials** — যা ট্রান্সফরমার কোর (CRGO সিলিকন স্টিল), হাই-ভোল্টেজ ইনসুলেটর, ক্যাপাসিটর ডাই-ইলেকট্রিক, সুপারকন্ডাক্টিং ম্যাগনেট ও ক্রিস্টাল অসিলেটরের (Piezoelectric) ভিত্তি; এবং (২) **BCS Technical EEE 200 Marks (Paper I: 100 + Paper II: 100) পূর্ণাঙ্গ সিলেবাস কৌশল, ৬-বই ক্রস-রেফারেন্স মাস্টার ফর্মুলা ভল্ট ও বাংলাদেশের পাওয়ার/টেলিকম সেক্টর AE (PGCB, BPDB, DESCO, DPDC, BREB, BTCL, BUET) রিটেন ও ভাইভা ব্লুপ্রিন্ট**। পরীক্ষার শেষ সপ্তাহে কেবল এই অধ্যায় ও আগের অধ্যায়ের সূত্র-টেবিল রিভিশন দিলেই পুরো ইইই সিলেবাস হাতের মুঠোয় থাকবে!',
    sections: [
      {
        heading: 'Conductors, Semiconductors & Insulators: Energy Band Gaps, Mobility & Temperature Coefficient',
        body: 'কঠিন পদার্থের বিদ্যুৎ পরিবাহিতা নির্ধারিত হয় এর Valence Band ও Conduction Band-এর মধ্যবর্তী নিষিদ্ধ শক্তি-ব্যবধান **Energy Band Gap (E_g)**, মুক্ত ইলেকট্রন ঘনত্ব n এবং ড্রিফট মোবিলিটি μ-এর ওপর ভিত্তি করে।',
        bullets: [
          'Conductors (পরিবাহী — E_g = 0 eV, Overlapping Bands): কক্ষ তাপমাত্রায় বিপুল মুক্ত ইলেকট্রন (~10²⁸ m⁻³) থাকে; পরিবাহিতা **σ ≈ 10⁷–10⁸ S/m** (সেরা: Silver 6.3×10⁷, Copper 5.8×10⁷, Gold 4.5×10⁷, Aluminium 3.5×10⁷ S/m)। তাপমাত্রা বাড়ালে ল্যাটিস ভাইব্রেশন বাড়ে বলে রোধ বৃদ্ধি পায় (**Positive α**: Cu-এর α_20 = 0.00393 /°C)।',
          'Semiconductors (অর্ধপরিবাহী — E_g ≈ 0.67–1.43 eV): 300 K-এ **Germanium (Ge): 0.67 eV**, **Silicon (Si): 1.12 eV**, **Gallium Arsenide (GaAs): 1.42 eV** (LED ও উচ্চগতির RF-এ সেরা), **SiC: ~3.26 eV** ও **GaN: ~3.4 eV** (Wide-bandgap EV/Power Electronics!)। তাপমাত্রা বাড়ালে ক্যারিয়্যার ঘনত্ব দ্রুত বাড়ে বলে রোধ কমে (**Negative α**)।',
          'Insulators (অন্তরক — E_g > 3–5 eV): যেমন Diamond (~5.5 eV), SiO₂ (~9 eV), Mica, Porcelain, Glass, SF₆ গ্যাস। এদের পরিবাহিতা অতি ক্ষুদ্র (σ ≈ 10⁻¹⁰–10⁻¹⁸ S/m), কিন্তু অতি উচ্চ ইলেকট্রিক ফিল্ডে Dielectric Breakdown ঘটতে পারে।',
          'Drift Velocity ও Conductivity সমীকরণ: **v_d = μ E**, কারেন্ট ঘনত্ব **J = σ E = q (n μ_n + p μ_p) E**। বিশুদ্ধ (Intrinsic) সেমিকন্ডাক্টরে n = p = n_i ⇒ **σ_i = q n_i (μ_n + μ_p)**। Si-এর ক্ষেত্রে μ_n ≈ 1350 cm²/V·s ও μ_p ≈ 480 cm²/V·s (ইলেকট্রন হোলের চেয়ে ~2.8 গুণ দ্রুত!)।',
          'Temperature Dependence of Resistance: **R_T = R_0 [1 + α_0 (T − T_0)]** এবং অ্যালয়ে (Manganin, Constantan, Nichrome) α প্রায় শূন্য হওয়ায় স্ট্যান্ডার্ড শান্ট ও রেজিস্টর তৈরিতে ব্যবহৃত হয়; আর Nichrome-এর উচ্চ রোধাঙ্ক ও অক্সিডেশন-প্রতিরোধ ক্ষমতার কারণে হিটিং এলিমেন্টে ব্যবহৃত হয়।',
          'Skin Effect ও হাই-ভোল্টেজ কন্ডাক্টর: AC-তে কারেন্ট কন্ডাক্টরের পৃষ্ঠে জমা হয় (Skin Depth **δ = √([[2|ω μ σ]])**; 50 Hz Cu-এ δ ≈ 9.3 mm)। ওভারহেড লাইনে তামার চেয়ে সস্তা ও হালকা বলে **ACSR (Aluminium Conductor Steel Reinforced)** ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Dielectric Materials: Polarization, Dielectric Strength, Breakdown & Loss Tangent (tan δ)',
        body: 'ডাই-ইলেকট্রিক হলো এমন অন্তরক যা ইলেকট্রিক ফিল্ড প্রয়োগে পোলারাইজড হয়ে চার্জ ও শক্তি সঞ্চয় করে (C = [[ε_0 ε_r A|d]]) — এটি ক্যাপাসিটর, হাই-ভোল্টেজ কেবল, বুশিং ও ট্রান্সফরমার ইনসুলেশনের মূল উপাদান।',
        bullets: [
          '৪ ধরনের Polarization প্রক্রিয়া: (১) **Electronic Polarization** (সব পদার্থে বিদ্যমান, অপটিক্যাল ফ্রিকোয়েন্সি ~10¹⁵ Hz পর্যন্ত কাজ করে, তাপমাত্রা-নিরপেক্ষ!), (২) **Ionic Polarization** (NaCl জাতীয় আয়নিক ক্রিস্টালে, IR ~10¹³ Hz পর্যন্ত), (৩) **Orientational (Dipolar) Polarization** (জল বা পোলার অণুতে, MHz–GHz, তাপমাত্রা বাড়লে কমে!), (৪) **Interfacial (Space-Charge) Polarization** (মাল্টি-লেয়ার ইনসুলেশনে, নিম্ন ফ্রিকোয়েন্সি < kHz)।',
          'Relative Permittivity (ε_r) ও Dielectric Constant: শূন্যস্থান 1, বায়ু 1.0006, Transformer Oil ~2.2, XLPE ~2.3, Paper ~3.5, Glass ~4–7, Mica ~6, Porcelain ~6, Distilled Water ~80, **BaTiO₃ (Ferroelectric) > 1000–10,000!**',
          'Dielectric Strength (E_br, একক kV/mm বা kV/cm): যে সর্বোচ্চ বৈদ্যুতিক ক্ষেত্র পর্যন্ত ইনসুলেটর ব্রেকডাউন ছাড়া টেকে — বায়ু **30 kV/cm (peak) / 21.2 kV/cm (rms)**, SF₆ গ্যাস বায়ুর **2.5–3 গুণ**, Transformer Oil ~10–15 kV/mm, Porcelain ~20 kV/mm, XLPE ~20–40 kV/mm, Mica ~60–100 kV/mm।',
          'Loss Tangent (tan δ) ও Dielectric Loss: আদর্শ ক্যাপাসিটরে কারেন্ট ভোল্টেজের 90° আগে থাকে; বাস্তব ডাই-ইলেকট্রিকে ক্ষুদ্র লস অ্যাঙ্গেল δ থাকে ⇒ **tan δ = [[I_R|I_C]] = [[1|ω R_p C]] = ω C R_s** (প্রায় Power Factor cos θ)। মোট ডাই-ইলেকট্রিক লস: **P_loss = V² ω C tan δ** (একক W)! (উচ্চ ভোল্টেজ ও উচ্চ ফ্রিকোয়েন্সিতে XLPE/Polyethylene সেরা কারণ tan δ < 0.0005!)।',
          'Dielectric Breakdown-এর প্রকারভেদ: (১) **Intrinsic (Electronic) Breakdown** (অতি উচ্চ ফিল্ড ~10⁸ V/m), (২) **Thermal Breakdown** (AC লস P_loss > তাপ নির্গমন — ভোল্টেজ ও তাপমাত্রা বাড়লে ত্বরান্বিত!), (৩) **Electrochemical / Partial Discharge (Treeing)** (ভয়েড বা আর্দ্রতায় দীর্ঘমেয়াদী ক্ষয় — HV কেবলে প্রধান শত্রু!)।',
          'Transformer Oil ও Solid Insulation Class: IEC অনুযায়ী তাপমাত্রা সহনশীলতা ক্লাস — **Y (90°C), A (105°C, Oil-paper), E (120°C), B (130°C), F (155°C), H (180°C, Silicone/Nomex), C (>180°C, Mica/Ceramic)**। ট্রান্সফরমার অয়েলের BDV পরীক্ষা করা হয় 2.5 mm গ্যাপে (সন্তোষজনক > 30–40 kV rms)!'
        ]
      },
      {
        heading: 'Magnetic Materials: Dia/Para/Ferro/Ferri/Antiferro & Hysteresis/Eddy Current Losses',
        body: 'চৌম্বকীয় প্রবণতা **χ_m = μ_r − 1** এবং B = μ_0 μ_r H = μ_0 (H + M) সম্পর্কের ভিত্তিতে পদার্থকে ৫ শ্রেণিতে ভাগ করা হয়। ট্রান্সফরমার, জেনারেটর ও মোটরের দক্ষতা সরাসরি কোর ম্যাটেরিয়ালের Hysteresis ও Eddy Current লসের ওপর নির্ভর করে।',
        bullets: [
          'Diamagnetic (χ_m < 0, অতি ক্ষুদ্র, যেমন −10⁻⁵): μ_r < 1; বাহ্যিক ফিল্ডকে সামান্য বিকর্ষণ করে (তাপমাত্রা-নিরপেক্ষ)। উদাহরণ: **Copper, Silver, Gold, Bismuth, Water, Superconductors (আদর্শ ডায়াম্যাগনেট χ_m = −1!)**।',
          'Paramagnetic (χ_m > 0, অতি ক্ষুদ্র, ~10⁻⁵–10⁻³): μ_r > 1; বাহ্যিক ফিল্ডে দুর্বলভাবে আকৃষ্ট হয়, **Curie Law (χ_m = C / T)** মেনে চলে। উদাহরণ: **Aluminium, Platinum, Oxygen, Sodium**।',
          'Ferromagnetic (χ_m ≫ 1, μ_r = 10²–10⁶): **Magnetic Domain** থাকার কারণে তীব্র আকর্ষণ ও Spontaneous Magnetization দেখায়; **Curie Temperature (T_c)**-এর ওপরে (যেমন Fe: 770°C, Ni: 358°C, Co: 1120°C) Paramagnetic হয়ে যায়! উদাহরণ: **Iron, Nickel, Cobalt, Silicon Steel (CRGO)**।',
          'Antiferromagnetic ও Ferrimagnetic (Ferrites): Antiferromagnetic (MnO, Cr, FeO)-এ পাশের ডাইপোল সমান ও বিপরীত হওয়ায় নেট M = 0 (Néel Temperature T_N)। **Ferrimagnetic / Ferrites** (Fe₃O₄, Mn-Zn/Ni-Zn Ferrite)-এ অসমান বিপরীত ডাইপোল থাকে এবং এদের **রোধাঙ্ক অত্যন্ত বেশি (10⁶–10⁸ Ω·m)** বলে MHz–GHz রেডিও ট্রান্সফরমার ও SMPS কোরে Eddy Current লস প্রায় শূন্য!',
          'Soft বনাম Hard Magnetic Materials (B-H Loop): **Soft** (CRGO Silicon Steel, Permalloy, Ferrite) — **সরু B-H লুপ**, নিম্ন Coercivity (H_c), উচ্চ μ_r ও কম Hysteresis লস → **ট্রান্সফরমার, মোটর, জেনারেটর কোর**। **Hard** (Alnico, NdFeB, SmCo, Carbon Steel) — **প্রশস্ত B-H লুপ**, উচ্চ Retentivity (B_r) ও উচ্চ H_c → **স্থায়ী চুম্বক (PMDC, BLDC, PMMC)**!',
          'Core Loss (Steinmetz সূত্র): **Hysteresis Loss P_h = η B_m^1.6 f V** (সিলিকন 3–4% মেশালে η কমে) এবং **Eddy Current Loss P_e = K_e B_m² f² t² V** (পাতলা 0.35–0.5 mm Lamination ব্যবহার করলে t² হারে কমে!)। মোট কোর লস: **P_core = A f + B f²** (ধ্রুব B_m-এ)।'
        ]
      },
      {
        heading: 'Superconductors (T_c, H_c, Meissner Effect), Piezoelectric & Ferroelectric Materials',
        body: 'আধুনিক পাওয়ার ইলেকট্রনিক্স, MRI ম্যাগনেট, কোয়ান্টাম কম্পিউটিং এবং সূক্ষ্ম সেন্সর ও অসিলেটর সার্কিটে সুপারকন্ডাক্টর, পিজোইলেকট্রিক ও ফেরোইলেকট্রিক পদার্থ অপরিহার্য।',
        diagram: 'fig-ms-pmmc-mi',
        bullets: [
          'Superconductivity ও Critical Temperature (T_c): একটি নির্দিষ্ট নিম্ন তাপমাত্রা **T_c**-এর নিচে DC বৈদ্যুতিক রোধ সম্পূর্ণ শূন্য (ρ = 0) হয়ে যায় (1911 সালে Kamerlingh Onnes পারদ Hg-এ 4.2 K-এ আবিষ্কার করেন; Pb: 7.2 K, Nb: 9.2 K, NbTi: 9.8 K, YBCO হাই-T_c: 93 K — তরল নাইট্রোজেন 77 K-এর ওপরে!)।',
          'Meissner Effect (Perfect Diamagnetism): সুপারকন্ডাক্টর কেবল শূন্য রোধের আদর্শ পরিবাহী নয় — T < T_c হলে এটি ভেতর থেকে **সমস্ত চৌম্বক ফ্লাক্স বাইরে বের করে দেয় (B = 0, χ_m = −1, μ_r = 0)**! এটিই ম্যাগলেভ ট্রেনের ভাসমান (Levitation) কৌশলের মূল ভিত্তি।',
          'Critical Magnetic Field (H_c) ও Silsbee’s Rule: তাপমাত্রা বাড়লে সহনশীল চৌম্বক ক্ষেত্র কমে: **H_c(T) = H_c(0) [1 − ([[T|T_c]])²]**। **Silsbee’s Rule:** তারে নিজস্ব কারেন্টের কারণে সৃষ্ট পৃষ্ঠের ফিল্ড H_c অতিক্রম করলেই সুপারকন্ডাক্টিভিটি নষ্ট হয় — সর্বোচ্চ ক্রিটিক্যাল কারেন্ট **I_c = 2π r H_c = π d H_c**।',
          'Type-I বনাম Type-II Superconductors: **Type-I** (বিশুদ্ধ ধাতু: Hg, Pb, Sn — Soft) একটি মাত্র H_c-তে হঠাৎ স্বাভাবিক হয়। **Type-II** (অ্যালয়/সিরামিক: NbTi, Nb₃Sn, YBCO — Hard) দুটি সীমা **H_c1 ও H_c2** রাখে এবং অতি উচ্চ চৌম্বক ক্ষেত্র (10–30 T) সহ্য করতে পারে বলে **MRI, LHC ও ফিউশন রিঅ্যাক্টর ম্যাগনেটে** ব্যবহৃত হয়।',
          'Piezoelectric Materials (যান্ত্রিক চাপ ↔ বৈদ্যুতিক ভোল্টেজ): অ-প্রতিসম (Non-centrosymmetric) ক্রিস্টাল যেমন **Quartz (SiO₂), Rochelle Salt, Barium Titanate (BaTiO₃), PZT**। যান্ত্রিক চাপ দিলে ভোল্টেজ তৈরি হয় (Direct Effect — মাইক্রোফোন, অ্যাক্সেলেরোমিটার, লাইটার) এবং ভোল্টেজ দিলে কম্পন হয় (Converse Effect — **উচ্চ-স্থিতিশীল ক্রিস্টাল অসিলেটর**, আল্ট্রাসনিক ট্রান্সডিউসার!)।',
          'Ferroelectric Materials: বাহ্যিক ইলেকট্রিক ফিল্ড ছাড়াই এদের স্বতঃস্ফূর্ত পোলারাইজেশন (Spontaneous Polarization) ও **P-E Hysteresis Loop** থাকে (Curie Temp-এর নিচে)। উদাহরণ: **BaTiO₃, KNbO₃, PZT, Rochelle Salt** — উচ্চ-ক্যাপাসিট্যান্স সিরামিক ক্যাপাসিটর ও নন-ভোলাটাইল FeRAM মেমোরিতে ব্যবহৃত হয় (প্রতিটি ফেরোইলেকট্রিক পদার্থ পিজোইলেকট্রিক, কিন্তু সব পিজোইলেকট্রিক ফেরোইলেকট্রিক নয়!)।'
        ]
      },
      {
        heading: 'BCS Technical EEE 200 Marks Complete Syllabus Strategy (Paper I: 100 + Paper II: 100)',
        body: 'বিসিএস (কারিগরি/প্রফেশনাল) EEE ক্যাডারে মোট **২০০ নম্বরের লিখিত পরীক্ষা** (১০০ + ১০০ = ৪ ঘণ্টা + ৪ ঘণ্টা অথবা নির্ধারিত দুটি পত্রে) সাফল্যের চাবিকাঠি হলো সময় ব্যবস্থাপনা, পরিচ্ছন্ন ডায়াগ্রাম এবং সূত্র-ভিত্তিক ধাপে ধাপে উপস্থাপনা।',
        bullets: [
          'Paper I (100 Marks — Core Foundations): (১) **Electrical Circuits (DC & AC, 3-Phase, Resonance, Two-Port)** ~25–30 নম্বর; (২) **Electromagnetics & Transmission Lines** ~15–20 নম্বর; (৩) **Electrical Machines (Transformer, DC, Induction, Synchronous)** ~25–35 নম্বর; (৪) **Measurements, Instrumentation & Materials** ~15–20 নম্বর।',
          'Paper II (100 Marks — Power, Electronics, Comm & Signals): (১) **Power Systems (Generation, Transmission, Load Flow, Faults, Stability & Switchgear/Protection)** ~30–35 নম্বর; (২) **Analog/Digital Electronics & Power Electronics** ~25–30 নম্বর; (৩) **Control Systems & Signals (Fourier/Laplace/Z)** ~20–25 নম্বর; (৪) **Communication Systems & Microprocessor 8085** ~15–20 নম্বর।',
          'সময় ব্যবস্থাপনা সূত্র (Golden Rule): ২৪০ মিনিটে ১০০ নম্বর (অর্থাৎ **প্রতি ১ নম্বরে ২.৪ মিনিট** — যদি একটি পত্রে ১০০ নম্বর ও ৪ ঘণ্টা হয়; অথবা ৩ ঘণ্টা হলে ১.৮ মিনিট/নম্বর!)। শুরুতে ১০–১৫ মিনিট সব প্রশ্ন পড়ে সবচেয়ে সহজ/গাণিতিক প্রশ্ন আগে উত্তর করো — **অংকে পূর্ণ নম্বর (10/10) পাওয়া যায়, বর্ণনায় নয়!**',
          'পূর্ণ নম্বর পাওয়ার ৫-ধাপ উপস্থাপনা (Theraja Standard): (১) পরিষ্কার **Circuit / Phasor / Block Diagram** (২) **Given Data** এককসহ (৩) **Formula** স্পষ্টভাবে বক্স করে (৪) প্রতিটি ধাপের মান বসানো ও একক রূপান্তর (kV→V, MHz→Hz, dB→linear!) (৫) চূড়ান্ত **Answer বক্স + ১ লাইনের ফিজিক্যাল যাচাই/ব্যাখ্যা**!',
          'হ্যান্ডবুক রিভিশন রুটিন (শেষ ৩০ দিন): প্রতিটি বইয়ের **১০টি মাস্টার ফর্মুলা + ৩টি তুলনা টেবিল + ৬টি Setter Traps** প্রতি সপ্তাহে একবার ঝালাই করো; প্রতিদিন ন্যূনতম ৫টি লিখিত অংক ক্যালকুলেটরসহ ঘড়ি ধরে সমাধান করো।'
        ]
      },
      {
        heading: '6-Book Cross-Reference Strategy & Power Sector AE (PGCB/BPDB/DESCO/DPDC/BTCL/BUET) Blueprint',
        body: 'বাংলাদেশের সব সরকারি পাওয়ার ও টেলিকম সেক্টর Assistant Engineer (AE) নিয়োগ পরীক্ষা মূলত **BUET / MIST / DUET** প্যাটার্নে হয় — যেখানে ৬০–৭০% গাণিতিক লিখিত (Mathematical Written) এবং ৩০–৪০% কনসেপচুয়াল/MCQ প্রশ্ন থাকে।',
        diagram: 'fig-sig-fourier-z',
        bullets: [
          'Book 1 (Circuits — DC/AC/Transient/Resonance/Two-Port): যেকোনো AE পরীক্ষার প্রবেশদ্বার! Thevenin/Norton, Nodal/Mesh, Max Power Transfer, RC/RL Transient, 3-Phase Balanced/Unbalanced ও RLC Resonance থেকে প্রতি পরীক্ষায় ১–২টি বাধ্যতামূলক প্রশ্ন থাকে।',
          'Book 2 (Electrical Machines): Transformer (Efficiency, Voltage Regulation, OC/SC, Parallel, Auto, Vector Group), Induction Motor (Slip, Torque, Power Flow, Starting), Synchronous (Alternator Regulation, V-Curve, Short-Circuit Ratio) ও DC Motor Speed/Torque।',
          'Book 3 (Power Systems & Protection): **PGCB/BPDB/DESCO/DPDC-এর সর্বোচ্চ ওজন!** Per-Unit System, Fault Analysis (Symmetrical Components, SLG/LL/3φ), Sag/String Efficiency/Cable Grading, Load Curve/Economic Dispatch, Equal Area Criterion, CT/PT Differential Relay ও Distance Relay (Zone 1/2/3)।',
          'Book 4 (Electronics & Power Electronics): BJT/MOSFET Biasing, Op-Amp (Inverting, Non-inverting, Summing, Integrator, Active Filter), Zener Regulator, Digital Logic/K-Map/Flip-Flop/Counter, SCR Rectifiers, Buck/Boost Choppers & PWM Inverters।',
          'Book 5 (Communication, Control & 8085): **BTCL/CAAB ও BUET-এর প্রিয়!** AM/FM/Carson Rule, PCM/Sampling/Shannon Capacity, Block Diagram/SFG (Mason), Routh-Hurwitz, Root Locus, Bode/Nyquist (GM/PM), PID/State-Space (Controllability/Observability) এবং 8085 Timing/Interrupt/Assembly।',
          'Book 6 (Measurements, EM, Signals & Materials): PMMC/MI Shunt-Multiplier, 2-Wattmeter, Bridges (Wheatstone/Kelvin/Maxwell/Schering/Wien), CT/PT Error, CRO/LVDT/Strain Gauge, Maxwell/Skin Depth/VSWR/Smith Chart, Fourier/Nyquist/FFT, Laplace/Z-Transform ROC ও Engineering Materials। **ভাইভা টিপস:** বাংলাদেশের বর্তমান গ্রিড (400 kV/230 kV/132 kV PGCB ব্যাকবোন, 50 Hz, Ruppur Nuclear, Payra/Matarbari/Rampal, Solar Rooftop, Smart Grid/SCADA ও নিজের B.Sc. থিসিস!) সম্পর্কে আপডেট থাকো।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: Electrical Engineering Materials — Band Gap, Dielectric & Magnetic Classification',
        headers: ['Material Class / Example', 'Key Metric / Value', 'Temp Effect', 'Primary Property', 'Core EEE Application'],
        rows: [
          ['Copper / Silver (Conductor)', 'E_g = 0 eV; σ ≈ 5.8–6.3×10⁷ S/m', 'R rises (+α)', 'Ultra-low resistivity', 'Windings, busbars, cables'],
          ['ACSR (Overhead Line)', 'Al outer + Steel core', 'Sag rises w/ T', 'Light + high tensile strength', '132/230/400 kV HV lines'],
          ['Silicon / Ge / GaAs (Semi)', 'E_g = 1.12 / 0.67 / 1.42 eV', 'R drops (−α)', 'Controlled doping conductivity', 'Diodes, BJT, MOSFET, ICs'],
          ['SiC / GaN (Wide-Bandgap)', 'E_g = 3.26 / 3.4 eV', 'High T_j (>200°C)', 'High breakdown & speed', 'EV inverters, fast chargers'],
          ['XLPE / Mica / SF₆ (Insulator)', 'E_br ≈ 20–100 kV/mm; tan δ low', 'Class Y–C rated', 'High dielectric strength', 'HV cables, GIS, bushings'],
          ['Diamagnetic (Cu, Bi, Water)', 'χ_m < 0 (~−10⁻⁵); μ_r < 1', 'Independent', 'Weakly repelled by B-field', 'Shielding, superconductors'],
          ['Paramagnetic (Al, Pt, O₂)', 'χ_m > 0 (~10⁻⁵–10⁻³); μ_r > 1', 'χ_m = C/T (Curie)', 'Weakly attracted by B-field', 'Cryogenics, specialty alloys'],
          ['Soft Ferro (CRGO Si-Steel)', 'High μ_r, low H_c, narrow B-H', 'T_c ≈ 770°C (Fe)', 'Ultra-low hysteresis loss', 'Transformer & motor cores'],
          ['Hard Ferro (NdFeB, Alnico)', 'High B_r, high H_c, wide B-H', 'Demag above T_c', 'Strong permanent flux', 'PMMC meters, BLDC motors'],
          ['Ferrites (Mn-Zn, Ni-Zn)', 'ρ ≈ 10⁶–10⁸ Ω·m; Ferrimagnetic', 'T_c ≈ 150–300°C', 'Near-zero eddy current loss', 'SMPS & RF cores (kHz–GHz)']
        ]
      },
      {
        title: 'Table 10.2: BCS Technical EEE 200 Marks (Paper I + Paper II) Weightage & 6-Book Cross-Reference',
        headers: ['Paper & Subject Cluster', 'Approx. Marks', 'Book Ref', 'Highest-Yield Exam Topics', 'Guaranteed Numerical Type'],
        rows: [
          ['Paper I: DC & AC Circuits', '25–30', 'Book 1 (Ch 1–10)', 'Thevenin, Nodal, RLC Resonance, 3φ', 'Equiv. circuit, transient, Q/BW'],
          ['Paper I: Electrical Machines', '25–35', 'Book 2 (Ch 1–10)', 'Transformer, IM, Sync, DC Motor', 'OC/SC η & VR, torque-slip, V-curve'],
          ['Paper I: EM & Tx Lines', '15–20', 'Book 6 (Ch 5–6)', 'Maxwell, Skin Depth, VSWR, Smith', 'Z_0, Γ, VSWR, stub matching'],
          ['Paper I: Measurements & Mat.', '15–20', 'Book 6 (Ch 1–4,10)', 'PMMC/MI, Wattmeter, Bridges, Core', 'Shunt/mult, 2-watt PF, Steinmetz'],
          ['Paper II: Power Systems & Prot.', '30–35', 'Book 3 (Ch 1–10)', 'PU, Faults, Sag, Load Flow, Relays', 'SLG/3φ fault, string η, Zone 1–3'],
          ['Paper II: Analog & Digital Elec.', '15–20', 'Book 4 (Ch 1–7)', 'BJT/FET, Op-Amp, Zener, K-Map, FF', 'Bias point, Op-Amp gain, counters'],
          ['Paper II: Power Electronics', '10–12', 'Book 4 (Ch 8–10)', 'SCR, Controlled Rect, Chopper, Inv', 'Firing angle α, buck/boost V_o'],
          ['Paper II: Control Systems', '12–15', 'Book 5 (Ch 5–8)', 'Routh, Root Locus, Bode, PID, SS', 'K_cr, ζ/M_p/t_s, GM/PM, Q_c/Q_o'],
          ['Paper II: Signals & Transforms', '8–10', 'Book 6 (Ch 7–9)', 'Conv, Fourier, Nyquist, Laplace, Z', 'Parseval, alias freq, IVT/FVT, ROC'],
          ['Paper II: Comm & 8085/8086', '12–15', 'Book 5 (Ch 1–4,9–10)', 'AM/FM, PCM, Fiber, 8085 Assembly', 'Carson BW, Shannon C, delay loop']
        ]
      },
      {
        title: 'Table 10.3: Bangladesh Power & Telecom Sector AE Written & Viva Focus Blueprint',
        headers: ['Organization (Grade 9 AE)', 'Exam Taker / Pattern', 'Top Written Priority Areas', 'Typical Question Mix', 'Top Viva Topics to Prepare'],
        rows: [
          ['PGCB (Grid Company)', 'BUET / MIST pattern', 'Tx Lines, PU, Faults, Relays, Stability', '70% Written Math + 30% MCQ', '400/230/132 kV grid, SF₆ GIS, SCADA'],
          ['BPDB (Power Dev. Board)', 'BUET / DUET pattern', 'Generation, Transformer, Protection, IM', '65% Math + 35% Theory/MCQ', 'Plant heat rate, CCGT, Ruppur NPP'],
          ['DESCO / DPDC (Dhaka Dist.)', 'BUET / MIST / IBA', 'Distribution, Cables, PF, Sub-station', '60% EEE Math + 40% Non-Tech', 'RMU, XLPE, system loss, smart meter'],
          ['WZPDCL / NESCO / BREB', 'BUET / RUET / KUET', '3φ Circuits, Transformer, Sag, Tariff', '60% EEE + 40% Bangla/Eng/GK', 'AVR, OLTC, earthing, prepaid meter'],
          ['Petrobangla / Gas Co.', 'BUET / MIST pattern', 'Machines, Instrumentation, Control, PE', '65% Core EEE + 35% General', 'PLC/DCS, 4–20 mA, explosion-proof'],
          ['BTCL / CAAB (Telecom/Av.)', 'BUET / MIST pattern', 'AM/FM, PCM, Fiber, EM, Signals, 8085', '70% Comm/Elec + 30% GK/Eng', 'DWDM, 4G/5G, radar, ILS/VHF AM'],
          ['BPSC (BCS Tech EEE)', 'Full 200 Written', 'ALL 6 Books + Materials + Derivation', '100% Descriptive + Analytical', 'National grid policy, SDG-7, thesis'],
          ['Engineering Viva Rules', 'Technical + HR Panel', 'Honesty, basics, clear diagrams', '3–5 rapid core concepts', 'Say "I am not sure" vs bluffing!'],
          ['Common Viva Rapid-Fire', 'Classic 30-sec Qs', 'Transf. DC ban, CT open, Buchholz', 'Safety & physical intuition', 'PF penalty, earth vs neutral, NGR']
        ]
      }
    ],
    formulas: [
      {
        name: 'Materials: Conductivity, Drift Velocity & Temp-Resistance Law',
        eq: 'σ = q (n μ_n + p μ_p),   J = σ E,   R_T = R_0 [1 + α_0 (T − T_0)],   δ = √([[2|ω μ σ]])',
        note: 'Metals have +α (R rises with T); intrinsic semiconductors have −α.'
      },
      {
        name: 'Materials: Dielectric Loss, Steinmetz Core Loss & Superconductor H_c',
        eq: 'P_loss = V² ω C tan δ   |   P_h = η B_m^1.6 f V,   P_e = K_e B_m² f² t² V   |   H_c(T) = H_c(0)[1 − ([[T|T_c]])²]',
        note: 'Silsbee critical current for round superconducting wire: I_c = π d H_c.'
      },
      {
        name: 'Book 1 Vault — Circuits (Thevenin, Max Power, Resonance & 3-Phase)',
        eq: 'P_max = [[V_th²|4 R_th]]   |   ω_0 = [[1|√(LC)]],   Q = [[ω_0 L|R]],   BW = [[ω_0|Q]]   |   P_3φ = √3 V_L I_L cos φ',
        note: 'For complex Z_th, maximum power transfer requires Z_L = Z_th*.'
      },
      {
        name: 'Book 2 Vault — Machines (Transformer, IM & Synchronous)',
        eq: 'E_rms = 4.44 f N φ_m,   VR ≈ [[I(R_eq cos φ ± X_eq sin φ)|V_2]]   |   N_s = [[120 f|P]],   s = [[N_s − N|N_s]]   |   P_m = (1 − s) P_g',
        note: 'Max transformer efficiency occurs when copper loss P_cu = core loss P_i.'
      },
      {
        name: 'Book 3 Vault — Power Systems (PU, Faults, Sag & Equal Area)',
        eq: 'Z_new = Z_old ([[kV_old|kV_new]])² ([[MVA_new|MVA_old]])   |   Sag S = [[w L²|8 T]]   |   I_f,SLG = [[3 E_a|Z_1 + Z_2 + Z_0 + 3 Z_f]]',
        note: 'In Zone-1 distance relay, set reach to 80% of line impedance (t = 0 s).'
      },
      {
        name: 'Book 4 Vault — Analog/Digital & Power Electronics',
        eq: 'A_v,inv = −[[R_f|R_1]],   A_v,non = 1 + [[R_f|R_1]]   |   V_o,buck = D V_s,   V_o,boost = [[V_s|1 − D]]   |   V_dc,1φ-full = [[2 V_m|π]] cos α',
        note: 'Ideal Op-Amp golden rules: V_+ = V_− and I_+ = I_− = 0.'
      },
      {
        name: 'Book 5 Vault — Communication & Shannon Capacity',
        eq: 'η_AM = [[μ²|2 + μ²]],   BW_FM = 2(Δf + f_m)   |   C = B log₂(1 + SNR) bps   |   f_si = f_s + 2 f_IF',
        note: 'AM max efficiency is 33.33% at μ = 1; FM commercial BW = 180 kHz.'
      },
      {
        name: 'Book 5 Vault — Control Systems & State-Space',
        eq: '%OS = e^(−π ζ / √(1 − ζ²)) × 100%,   t_s(2%) = [[4|ζ ω_n]]   |   G(s) = C(sI − A)^(−1)B + D   |   Q_c = [B  AB ...]',
        note: 'Mason gain formula: T = (1/Δ) Σ P_k Δ_k; Kalman test: rank(Q_c) = n.'
      },
      {
        name: 'Book 6 Vault — Measurements, Bridges & EM Waves',
        eq: 'R_sh = [[R_m|m − 1]],   R_se = R_m (m − 1)   |   tan φ = √3 [[W_1 − W_2|W_1 + W_2]]   |   VSWR = [[1 + ∣Γ∣|1 − ∣Γ∣]]',
        note: 'Zero-loss line: Z_0 = √(L/C), v = 1/√(LC); free-space η_0 = 120π Ω ≈ 377 Ω.'
      },
      {
        name: 'Book 6 Vault — Signals, Fourier, Nyquist, Laplace & Z-Transform',
        eq: 'P_avg = Σ ∣c_n∣²,   f_s ≥ 2 f_m,   FFT = [[N|2]] log₂ N   |   s-Stable: Re(p_k) < 0   |   z-Stable: ∣p_k∣ < 1',
        note: 'Always check ROC for jω-axis (s-plane) or unit circle ∣z∣ = 1 (z-plane).'
      }
    ],
    workedExamples: [
      {
        title: 'Copper Conductor Resistance-Temperature & Intrinsic Silicon Conductivity Calculation',
        problem: 'Part (A): A copper winding has length L = 100 m and cross-section A = 2.5 mm². Given resistivity ρ_20 = 1.72 × 10⁻⁸ Ω·m and temperature coefficient α_20 = 0.00393 /°C, find its resistance at 20°C and at operating temperature 75°C. Part (B): Calculate the intrinsic conductivity σ_i and resistivity ρ_i of pure Silicon at 300 K given n_i = 1.5 × 10¹⁰ cm⁻³, μ_n = 1350 cm²/V·s, μ_p = 480 cm²/V·s, and q = 1.6 × 10⁻¹⁹ C.',
        steps: `Part (A) — Copper Winding Resistance:
Given Data:
L = 100 m,  A = 2.5 mm² = 2.5 × 10⁻⁶ m²
ρ_20 = 1.72 × 10⁻⁸ Ω·m,  α_20 = 0.00393 /°C,  ΔT = 75 − 20 = 55°C

Step 1 (Resistance at 20°C):
Formula: R_20 = [[ρ_20 L|A]]
R_20 = [[1.72 × 10⁻⁸ × 100|2.5 × 10⁻⁶]] = [[1.72 × 10⁻⁶|2.5 × 10⁻⁶]] = ==0.6880 Ω==

Step 2 (Resistance at 75°C):
Formula: R_75 = R_20 [1 + α_20 (T − 20)]
R_75 = 0.6880 × [1 + 0.00393 × 55] = 0.6880 × [1 + 0.21615] = 0.6880 × 1.21615 = ==0.8367 Ω==

Part (B) — Intrinsic Silicon at 300 K:
Formula: σ_i = q n_i (μ_n + μ_p)
Step 3 (Compute σ_i & ρ_i):
μ_n + μ_p = 1350 + 480 = 1830 cm²/V·s
σ_i = (1.6 × 10⁻¹⁹) × (1.5 × 10¹⁰) × 1830 = ==4.392 × 10⁻⁶ S/cm==
ρ_i = [[1|σ_i]] = [[1|4.392 × 10⁻⁶]] = ==2.277 × 10⁵ Ω·cm== (227.7 kΩ·cm)

Answer: R_20 = ==0.6880 Ω==, R_75 = ==0.8367 Ω==; σ_i = ==4.392 × 10⁻⁶ S/cm==, ρ_i = ==2.277 × 10⁵ Ω·cm==`,
        shortcut: 'কক্ষ তাপমাত্রা 20°C থেকে 75°C-এ উঠলে তামার রোধ প্রায় 21.6% বেড়ে যায় (তাই ট্রান্সফরমার/মোটরে ফুল-লোড কপার লস অবশ্যই 75°C রেফারেন্সে হিসাব করতে হয়!)।'
      },
      {
        title: 'Dielectric Loss, Reactance & Power Dissipation in a High-Voltage Capacitor',
        problem: 'A 10 μF power-factor correction capacitor operates on an 11 kV (rms), 50 Hz system. If the insulating dielectric has a loss tangent tan δ = 0.004, calculate (a) capacitive reactance X_C, (b) equivalent series resistance (ESR), (c) reactive power Q_C supplied, and (d) dielectric power loss P_loss.',
        steps: `Given Data:
C = 10 μF = 10 × 10⁻⁶ F,   V = 11 kV = 11,000 V (rms)
f = 50 Hz ⇒ ω = 2πf = 100π = 314.159 rad/s
Loss tangent, tan δ = 0.004

Step 1 (Capacitive Reactance X_C):
Formula: X_C = [[1|ω C]]
X_C = [[1|314.159 × 10 × 10⁻⁶]] = [[1|3.14159 × 10⁻³]] = ==318.31 Ω==

Step 2 (Equivalent Series Resistance ESR):
Formula: tan δ = [[R_s|X_C]] = ω C R_s
R_s = X_C × tan δ = 318.31 × 0.004 = ==1.273 Ω==

Step 3 (Reactive Power Q_C):
Q_C = V² ω C = (11,000)² × 314.159 × 10⁻⁵ = 1.21 × 10⁸ × 3.14159 × 10⁻³ = ==380.13 kVAR==

Step 4 (Dielectric Power Loss P_loss):
Formula: P_loss = V² ω C tan δ = Q_C × tan δ
P_loss = 380,133 × 0.004 = ==1,520.53 W== (==1.52 kW==)

Answer: X_C = ==318.31 Ω==, ESR = ==1.273 Ω==, Q_C = ==380.13 kVAR==, P_loss = ==1.52 kW==`,
        shortcut: 'সুপার শর্টকাট: P_loss = Q_C × tan δ! অর্থাৎ 380 kVAR ক্যাপাসিটরে tan δ = 0.004 হলে সরাসরি 380 × 4 = 1520 W তাপ উৎপন্ন হয়!'
      },
      {
        title: 'Separation of Hysteresis & Eddy Current Losses (Steinmetz Core Loss Separation)',
        problem: 'A transformer core tested at constant maximum flux density B_m = 1.0 T exhibits a total core loss of 400 W at 50 Hz and 504 W at 60 Hz. Determine (a) the hysteresis and eddy current loss coefficients A and B, (b) individual losses P_h and P_e at 50 Hz, and (c) the total core loss at 25 Hz (with the same B_m = 1.0 T).',
        steps: `Given Data (constant B_m = 1.0 T):
At f_1 = 50 Hz: P_1 = 400 W
At f_2 = 60 Hz: P_2 = 504 W

Formula:
P_core = P_h + P_e = A f + B f²   ⇒   [[P_core|f]] = A + B f  (straight line!)

Step 1 (Form Two Linear Equations):
• At f_1 = 50 Hz: [[400|50]] = 8.0 = A + 50 B   --- (1)
• At f_2 = 60 Hz: [[504|60]] = 8.4 = A + 60 B   --- (2)

Step 2 (Solve for Coefficients B and A):
Subtract (1) from (2):
(8.4 − 8.0) = (60 − 50) B  ⇒  0.4 = 10 B  ⇒  B = ==0.04 W/Hz²==
Substitute B = 0.04 into (1):
A = 8.0 − 50(0.04) = 8.0 − 2.0 = ==6.0 W/Hz==

Step 3 (Individual Losses at 50 Hz):
• Hysteresis loss: P_h(50) = A f_1 = 6.0 × 50 = ==300 W== (75% of total)
• Eddy current loss: P_e(50) = B f_1² = 0.04 × 50² = 0.04 × 2500 = ==100 W== (25% of total)
Check: 300 + 100 = 400 W ✓

Step 4 (Total Core Loss at 25 Hz):
P_h(25) = 6.0 × 25 = 150 W
P_e(25) = 0.04 × 25² = 0.04 × 625 = 25 W
P_total(25) = 150 + 25 = ==175 W==

Answer: A = ==6.0 W/Hz==, B = ==0.04 W/Hz²==; at 50 Hz: P_h = ==300 W==, P_e = ==100 W==; at 25 Hz: P_total = ==175 W==`,
        shortcut: 'কোর লস আলাদা করার ১০-সেকেন্ড শর্টকাট: সবসময় আগে P/f বের করো! P/f বনাম f একটি সরলরেখা, যার ঢাল (slope) = B এবং y-ছেদক = A।'
      },
      {
        title: 'Superconductor Critical Magnetic Field & Critical Current (Silsbee’s Rule)',
        problem: 'Lead (Pb) has a critical temperature T_c = 7.2 K and a zero-temperature critical magnetic field H_c(0) = 6.5 × 10⁴ A/m. Calculate (a) the critical magnetic field H_c at liquid helium temperature T = 4.2 K, and (b) the maximum critical current I_c that a 2 mm diameter lead wire can carry at 4.2 K without losing superconductivity.',
        steps: `Given Data:
T_c = 7.2 K,   H_c(0) = 6.5 × 10⁴ A/m
Operating temperature, T = 4.2 K
Wire diameter, d = 2 mm = 2 × 10⁻³ m (radius r = 1 × 10⁻³ m)

Step 1 (Critical Magnetic Field H_c at 4.2 K):
Formula: H_c(T) = H_c(0) [1 − ([[T|T_c]])²]
Ratio: [[T|T_c]] = [[4.2|7.2]] = [[7|12]] = 0.58333
([[T|T_c]])² = [[49|144]] = 0.34028
1 − 0.34028 = 0.65972
H_c(4.2 K) = 6.5 × 10⁴ × 0.65972 = ==4.288 × 10⁴ A/m== (42,882 A/m)

Step 2 (Maximum Critical Current via Silsbee’s Rule):
Magnetic field on surface of cylindrical wire carrying I: H = [[I|2π r]] = [[I|π d]]
At quench threshold H = H_c:
I_c = π d H_c = π × (2 × 10⁻³) × 42,881.9 = ==269.44 A==

Answer: H_c(4.2 K) = ==4.288 × 10⁴ A/m==, Critical Current I_c = ==269.44 A==`,
        shortcut: 'Silsbee সূত্র: তারের ব্যাস d দিলে I_c = π d H_c, ব্যাসার্ধ r দিলে I_c = 2π r H_c। মনে রাখো, 4.2 K (তরল হিলিয়াম)-এ Pb-এর H_c প্রায় 0 K-এর 66%!'
      },
      {
        title: 'Cross-Book Grand Integration Check (Transformer + CT + Sampling + Control)',
        problem: 'A single integrated BCS Tech 200 warm-up problem spanning 4 books: (a) [Book 2] A 100 kVA transformer has core loss 1.2 kW and full-load copper loss 1.8 kW; find the kVA load for maximum efficiency. (b) [Book 6-Ch1] A 400/5 A CT feeds a 1000 Hz harmonics analyzer; what is the secondary current at 320 A primary? (c) [Book 6-Ch8] What minimum Nyquist sampling rate is needed to capture up to the 7th harmonic of a 50 Hz grid? (d) [Book 5] If a control loop has ζ = 0.5 and ω_n = 8 rad/s, find the 2% settling time t_s.',
        diagram: 'fig-ms-pmmc-mi',
        steps: `Step 1 — [Book 2: Machines] Load for Maximum Transformer Efficiency:
Formula: S_max = S_FL × √([[P_i|P_cu,FL]])
S_max = 100 × √([[1.2|1.8]]) = 100 × √(0.6667) = 100 × 0.8165 = ==81.65 kVA==

Step 2 — [Book 6: Measurements] CT Secondary Current:
Ratio: K_n = [[400|5]] = 80
I_sec = [[I_pri|K_n]] = [[320|80]] = ==4.0 A==

Step 3 — [Book 6: Signals & Nyquist] Sampling Rate for 7th Harmonic of 50 Hz Grid:
7th harmonic frequency: f_m = 7 × 50 Hz = 350 Hz
Nyquist Rate: f_N = 2 f_m = 2 × 350 = ==700 Hz== (Practical analyzers sample ≥ 1.6–10 kHz!)

Step 4 — [Book 5: Control Systems] 2% Settling Time:
Formula: t_s(2%) = [[4|ζ ω_n]]
t_s = [[4|0.5 × 8]] = [[4|4]] = ==1.0 s==

Answer: (a) ==81.65 kVA==; (b) ==4.0 A==; (c) ==700 Hz==; (d) ==1.0 s==`,
        shortcut: 'BCS Tech 200 ও PGCB পরীক্ষায় একই বড় প্রশ্নের (a)(b)(c) অংশে ভিন্ন বইয়ের ছোট সূত্র মিলিয়ে দেওয়া হয় — এই ৪টি সূত্র মাথায় থাকলে প্রতিটি অংশ ২ মিনিটেই শেষ!'
      }
    ],
    setterTraps: [
      'Energy Band Gap ও Temperature Coefficient ফাঁদ: তাপমাত্রা বাড়ালে পরিবাহীর রোধ বাড়ে (+α), কিন্তু সেমিকন্ডাক্টরের রোধ কমে (−α)! তাই Si/Ge-এর ক্ষেত্রে 300 K-এর মান (1.12 eV ও 0.67 eV) উল্টে ফেলবে না।',
      'Ferromagnetic বনাম Ferrimagnetic (Ferrite) ফাঁদ: "হাই-ফ্রিকোয়েন্সি (100 kHz SMPS) ট্রান্সফরমারে কোন কোর সেরা?" — কখনোই CRGO সিলিকন স্টিল নয়! এর রোধাঙ্ক কম বলে Eddy লস মারাত্মক হবে; সঠিক উত্তর সর্বদা Ferrite (যার রোধাঙ্ক 10⁶–10⁸ Ω·m)!',
      'Lamination Thickness ও Eddy Loss ফাঁদ: ল্যামিনেশনের পুরুত্ব অর্ধেক করলে Eddy current loss অর্ধেক নয় — বরং এক-চতুর্থাংশ (1/4) হয়! কারণ P_e ∝ t² (বর্গের সমানুপাতিক)। কিন্তু Hysteresis loss অপরিবর্তিত থাকে!',
      'Meissner Effect ফাঁদ: আদর্শ পরিবাহী (Perfect Conductor, ρ = 0) কেবল ভেতরের ফ্লাক্সের পরিবর্তন আটকায় (dB/dt = 0); কিন্তু সুপারকন্ডাক্টর T < T_c হলে আগের থাকা ফ্লাক্সও বাইরে ঠেলে বের করে দেয় (B = 0, χ_m = −1) — এটাই Meissner Effect!',
      'Piezoelectric বনাম Ferroelectric ফাঁদ: সব Ferroelectric পদার্থই Piezoelectric (যেমন BaTiO₃, PZT), কিন্তু সব Piezoelectric পদার্থ Ferroelectric নয় (যেমন Quartz — SiO₂ পিজোইলেকট্রিক, কিন্তু এর P-E হিস্টেরেসিস লুপ নেই!)।',
      'BCS Written-এ একক ও 2.5 mm BDV ফাঁদ: ট্রান্সফরমার অয়েল টেস্টে ইলেকট্রোড গ্যাপ 2.5 mm (4 mm নয়), আর BCS লিখিত পরীক্ষায় dB মান সরাসরি Friis/Link বাজেটে বসানো, kVA-কে W ভাবা বা rms-কে peak ভাবা সবচেয়ে বড় নম্বর-কাটা ফাঁদ!'
    ],
    uncommonFramework: 'যেকোনো আনকমন Materials বা Multi-Book BCS Tech 200 প্রশ্ন ৪ ধাপে সমাধান করো: (১) সাব-সিস্টেম চিহ্নিত করো — Conductor/Semi/Dielectric/Magnetic/Superconductor নাকি Circuits/Machines/Power/Electronics/Control/Signals; (২) সঠিক ফিজিক্যাল মেকানিজম ও সূত্র বসাও (লস হলে P_h ∝ f B_m^1.6 ও P_e ∝ f² B_m² t², ডাই-ইলেকট্রিক হলে P = V²ωC tan δ, সুপারকন্ডাক্টরে H_c(T) = H_c(0)[1−(T/T_c)²]); (৩) ইউনিট ও রেফারেন্স যাচাই করো (cm বনাম m, eV বনাম J, rms বনাম peak, linear বনাম dB); (৪) ১ লাইনে বাস্তব অ্যাপ্লিকেশন (যেমন "তাই SMPS-এ Ferrite" বা "তাই 75°C-এ রেজিস্ট্যান্স") যুক্ত করলে পরীক্ষক পূর্ণ নম্বর দেন!',
    mcqs: [
      {
        q: 'The approximate energy band gap (E_g) of Silicon (Si) and Germanium (Ge) at 300 K are respectively:',
        options: ['0.67 eV and 1.12 eV', '1.12 eV and 0.67 eV', '1.42 eV and 1.12 eV', '3.26 eV and 1.42 eV'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: '300 K তাপমাত্রায় Silicon (Si) = ==1.12 eV== এবং Germanium (Ge) = ==0.67 eV== (GaAs = 1.42 eV, SiC = 3.26 eV)।'
      },
      {
        q: 'Which wide-bandgap semiconductor is most widely replacing Silicon in high-voltage EV traction inverters?',
        options: ['Germanium (Ge)', 'Selenium (Se)', 'Silicon Carbide (SiC)', 'Indium Antimonide (InSb)'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'SiC-এর ব্যান্ডগ্যাপ ~3.26 eV (Si-এর প্রায় ৩ গুণ), ব্রেকডাউন ফিল্ড ~10 গুণ বেশি ও তাপ পরিবাহিতা অনেক উচ্চ। তাই EV ইনভার্টারে ==Silicon Carbide (SiC)== ব্যবহৃত হয়।'
      },
      {
        q: 'Which material is preferred for precision standard resistors and meter shunts because of its near-zero temperature coefficient of resistance?',
        options: ['Copper', 'Aluminium', 'Manganin', 'Tungsten'],
        ans: 2,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'Manganin (Cu-Mn-Ni অ্যালয়)-এর রোধের তাপমাত্রা সহগ α ≈ 0.00001 /°C (প্রায় শূন্য) এবং কপারের সাথে থার্মাল EMF অতি ক্ষুদ্র ⇒ ==Manganin==।'
      },
      {
        q: 'Which dielectric polarization mechanism remains active even at optical frequencies (~10¹⁵ Hz) and is independent of temperature?',
        options: ['Electronic polarization', 'Ionic polarization', 'Orientational (dipolar) polarization', 'Interfacial polarization'],
        ans: 0,
        tag: 'PGCB AE',
        examTag: 'PGCB AE',
        exp: 'ইলেকট্রন ক্লাউডের ভর অতি নগণ্য হওয়ায় ==Electronic polarization== ~10¹⁵ Hz পর্যন্ত কাজ করে এবং তাপমাত্রার ওপর নির্ভর করে না।'
      },
      {
        q: 'If the lamination thickness of a transformer core is reduced to half (t/2), the eddy current loss becomes:',
        options: ['Half (1/2)', 'One-fourth (1/4)', 'One-eighth (1/8)', 'Unchanged'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'Formula: P_e = K_e B_m² f² t² V\nপুরুত্ব t → t/2 হলে (1/2)² = ==One-fourth (1/4)== হয়ে যায়!'
      },
      {
        q: 'Why are Ferrite cores preferred over CRGO silicon steel in high-frequency SMPS transformers (50 kHz – 500 kHz)?',
        options: ['Higher saturation flux density', 'Extremely high electrical resistivity minimizing eddy loss', 'Higher Curie temperature', 'Lower mechanical brittleness'],
        ans: 1,
        tag: 'BPDB AE',
        examTag: 'BPDB AE',
        exp: 'উচ্চ ফ্রিকোয়েন্সিতে P_e ∝ f²/ρ হওয়ায় লৌহ কোরে বিপুল লস হয়। Ferrites-এর রোধাঙ্ক 10⁶–10⁸ Ω·m ⇒ ==Extremely high electrical resistivity minimizing eddy loss==।'
      },
      {
        q: 'Above the Curie temperature (T_c), a ferromagnetic material like Iron (770°C) behaves as a:',
        options: ['Diamagnetic material', 'Paramagnetic material', 'Superconductor', 'Ferrimagnetic material'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'তাপীয় কম্পন ডোমেইন বিন্যাস ভেঙে দেয়, ফলে Curie তাপমাত্রার ওপরে ফেরোম্যাগনেটিক পদার্থ ==Paramagnetic material==-এ রূপান্তরিত হয়।'
      },
      {
        q: 'A material with negative magnetic susceptibility (χ_m = −1) and zero internal magnetic flux density (B = 0) exhibits the:',
        options: ['Curie Effect', 'Hall Effect', 'Meissner Effect', 'Seebeck Effect'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'T < T_c তাপমাত্রায় সুপারকন্ডাক্টরের ভেতর থেকে সম্পূর্ণ চৌম্বক ফ্লাক্স বিতাড়িত হওয়াকে ==Meissner Effect== (আদর্শ ডায়াম্যাগনেটিজম, χ_m = −1) বলে।'
      },
      {
        q: 'Which of the following is piezoelectric but NOT ferroelectric (no spontaneous P-E hysteresis loop)?',
        options: ['Barium Titanate (BaTiO₃)', 'PZT', 'Quartz (SiO₂)', 'Rochelle Salt'],
        ans: 2,
        tag: 'BTCL AE',
        examTag: 'BTCL AE',
        exp: 'সব Ferroelectric পদার্থ পিজোইলেকট্রিক, কিন্তু ==Quartz (SiO₂)== কেবল পিজোইলেকট্রিক — এটি ফেরোইলেকট্রিক নয়!'
      },
      {
        q: 'According to IEC insulation classes, Class F insulation can safely withstand a maximum hot-spot temperature of:',
        options: ['105°C', '130°C', '155°C', '180°C'],
        ans: 2,
        tag: 'DESCO AE',
        examTag: 'DESCO AE',
        exp: 'ক্রমটি মুখস্থ রাখো: Y(90°C) – A(105°C) – E(120°C) – B(130°C) – ==F(155°C)== – H(180°C) – C(>180°C)।'
      },
      {
        q: 'A dielectric operates at 10 kV (rms), 50 Hz, with capacitance C = 5 μF and loss tangent tan δ = 0.002. The approximate dielectric power loss is:',
        options: ['31.4 W', '314.2 W', '628.3 W', '1570.8 W'],
        ans: 1,
        tag: 'DPDC AE',
        examTag: 'DPDC AE',
        exp: 'Formula: P_loss = V² ω C tan δ\nω = 2π(50) = 314.16 rad/s\nP_loss = (10⁴)² × 314.16 × 5 × 10⁻⁶ × 0.002 = 10⁸ × 3.1416 × 10⁻⁶ = ==314.2 W=='
      },
      {
        q: 'In a transformer core, if maximum flux density B_m increases from 1.2 T to 1.5 T and frequency increases from 50 Hz to 60 Hz, the eddy current loss increases by a factor of:',
        options: ['1.50', '1.71', '2.25', '2.50'],
        ans: 2,
        tag: 'BUET AE',
        examTag: 'BUET AE',
        exp: 'Formula: P_e ∝ B_m² f² = (B_m f)²\n[[P_e2|P_e1]] = ([[1.5 × 60|1.2 × 50]])² = ([[90|60]])² = (1.5)² = ==2.25=='
      },
      {
        q: 'Which type of superconductor can tolerate extremely high magnetic fields (10–30 T) and is therefore used in MRI magnets?',
        options: ['Type-I (pure Lead)', 'Type-I (pure Mercury)', 'Type-II (NbTi / Nb₃Sn / YBCO)', 'Diamagnetic Copper'],
        ans: 2,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'দুটি ক্রিটিক্যাল ফিল্ড (H_c1 ও H_c2) থাকার কারণে ==Type-II (NbTi / Nb₃Sn / YBCO)== অতি উচ্চ চৌম্বক ক্ষেত্রেও সুপারকন্ডাক্টিং থাকে (MRI, LHC)।'
      },
      {
        q: '[Book 1 Vault] In a series RLC circuit with R = 10 Ω, L = 100 mH, and C = 10 μF, the resonant frequency f_0 is approximately:',
        options: ['50 Hz', '159.2 Hz', '318.3 Hz', '1000 Hz'],
        ans: 1,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'ω_0 = [[1|√(LC)]] = [[1|√(0.1 × 10⁻⁵)]] = [[1|10⁻³]] = 1000 rad/s\nf_0 = [[ω_0|2π]] = [[1000|2π]] = ==159.2 Hz=='
      },
      {
        q: '[Book 2 Vault] A 4-pole, 50 Hz three-phase induction motor runs at 1440 RPM. Its percentage slip is:',
        options: ['2%', '4%', '5%', '6%'],
        ans: 1,
        tag: 'PGCB AE',
        examTag: 'PGCB AE',
        exp: 'N_s = [[120 f|P]] = [[120 × 50|4]] = 1500 RPM\n%s = [[N_s − N|N_s]] × 100% = [[1500 − 1440|1500]] × 100% = [[60|1500]] × 100% = ==4%=='
      },
      {
        q: '[Book 3 Vault] For an overhead transmission line of length L = 200 m, conductor weight w = 10 N/m, and horizontal tension T = 20,000 N, the sag is:',
        options: ['1.0 m', '2.5 m', '5.0 m', '10.0 m'],
        ans: 1,
        tag: 'BPDB AE',
        examTag: 'BPDB AE',
        exp: 'Formula: S = [[w L²|8 T]]\nS = [[10 × 200²|8 × 20,000]] = [[400,000|160,000]] = ==2.5 m=='
      },
      {
        q: '[Book 4 Vault] An ideal DC-DC Buck converter with input 48 V operates at duty cycle D = 0.25 (continuous conduction). The output voltage is:',
        options: ['12 V', '36 V', '64 V', '192 V'],
        ans: 0,
        tag: 'DESCO AE',
        examTag: 'DESCO AE',
        exp: 'Formula: V_o = D V_s (Buck)\nV_o = 0.25 × 48 = ==12 V==\n(তুলনা: Boost হলে V_o = 48/(1−0.25) = 64 V!)'
      },
      {
        q: '[Book 5 Vault] According to Shannon’s channel capacity theorem, a 4 kHz channel with SNR = 31 (linear) can support a maximum error-free bit rate of:',
        options: ['12 kbps', '16 kbps', '20 kbps', '24 kbps'],
        ans: 2,
        tag: 'BTCL AE',
        examTag: 'BTCL AE',
        exp: 'Formula: C = B log₂(1 + SNR)\nC = 4000 × log₂(1 + 31) = 4000 × log₂(32) = 4000 × 5 = ==20 kbps=='
      },
      {
        q: '[Book 6 Vault] Why must the secondary of a Current Transformer (CT) NEVER be left open-circuited while the primary carries load current?',
        options: ['Primary fuse will immediately blow', 'Extremely high induced voltage and severe core saturation/heating occur', 'Secondary current becomes infinite', 'Power factor drops to zero'],
        ans: 1,
        tag: 'PGCB AE',
        examTag: 'PGCB AE',
        exp: 'CT সেকেন্ডারি ওপেন থাকলে counter-MMF শূন্য হয়; ফলে পুরো প্রাইমারি কারেন্ট ম্যাগনেটাইজিং কারেন্ট হয়ে কোরকে মারাত্মকভাবে স্যাচুরেট করে এবং সেকেন্ডারিতে হাজার ভোল্টের বিপজ্জনক ভোল্টেজ তৈরি হয় ⇒ ==Extremely high induced voltage and severe core saturation/heating occur==।'
      },
      {
        q: 'In the BCS Technical EEE 200 Written exam, what is the highest standard nominal voltage level of Bangladesh’s PGCB national transmission grid backbone?',
        options: ['132 kV', '230 kV', '400 kV', '765 kV'],
        ans: 2,
        tag: 'BCS Tech EEE',
        examTag: 'BCS Tech EEE',
        exp: 'বাংলাদেশের জাতীয় গ্রিড PGCB-এর সর্বোচ্চ চালু ট্রান্সমিশন ভোল্টেজ স্তর হলো ==400 kV== (পায়রা/মাতারবাড়ী/রামপাল/রূপপুর ইভাকুয়েশন লাইন; প্রচলিত ব্যাকবোন 400/230/132 kV, 50 Hz)।'
      }
    ],
    written: [
      {
        q: 'Classify magnetic materials into Diamagnetic, Paramagnetic, Ferromagnetic, Antiferromagnetic, and Ferrimagnetic with examples and susceptibility ranges. Compare Soft vs Hard magnetic materials using their B-H hysteresis loops, and derive/explain how lamination and silicon addition reduce transformer core losses.',
        marks: '15 Marks • BCS Tech EEE',
        framework: '1) 5-class summary with χ_m, μ_r, T_c/T_N & examples -> 2) Soft vs Hard B-H loop comparison (H_c, B_r, area) -> 3) Steinmetz P_h & P_e formulas + role of 3–4% Si & 0.35–0.5 mm laminations.',
        modelAnswer: `1. Classification of Magnetic Materials:
• **Diamagnetic:** χ_m < 0 (~−10⁻⁵), μ_r < 1, তাপমাত্রা-নিরপেক্ষ; ফ্লাক্সকে বিকর্ষণ করে (Cu, Bi, Water, Superconductor χ_m = −1)।
• **Paramagnetic:** χ_m > 0 (~10⁻⁵–10⁻³), μ_r > 1, Curie Law χ_m = C/T মানে (Al, Pt, O₂)।
• **Ferromagnetic:** χ_m ≫ 1 (μ_r = 10²–10⁶), ডোমেইন থাকে, T_c-এর নিচে তীব্র আকর্ষণ (Fe, Ni, Co, CRGO Si-Steel)।
• **Antiferromagnetic:** পাশের ডাইপোল সমান ও বিপরীত (নেট M = 0), Néel Temp T_N (MnO, Cr)।
• **Ferrimagnetic (Ferrites):** অসমান বিপরীত ডাইপোল, উচ্চ রোধাঙ্ক 10⁶–10⁸ Ω·m (Fe₃O₄, Mn-Zn/Ni-Zn Ferrite)।

2. Soft vs Hard Magnetic Materials (B-H Loop):
• **Soft (CRGO Steel, Ferrite):** সরু B-H লুপ, ক্ষুদ্র H_c, উচ্চ μ_r, অতি কম হিস্টেরেসিস লস → ট্রান্সফরমার/মোটর/জেনারেটর কোর।
• **Hard (Alnico, NdFeB):** প্রশস্ত B-H লুপ, উচ্চ B_r ও উচ্চ H_c, বড় (BH)_max → স্থায়ী চুম্বক (PMMC, BLDC)।

3. Core Loss Reduction Mechanisms:
• **Hysteresis Loss:** P_h = η B_m^1.6 f V। লোহায় **3–4% Silicon** মেশালে (CRGO) ডোমেইন দেয়ালের চলাচল সহজ হয়, η কমে এবং B-H লুপ সরু হয় (পাশাপাশি রোধাঙ্ক ~4× বেড়ে P_e-ও কমে!)।
• **Eddy Current Loss:** P_e = K_e B_m² f² t² V। সলিড কোরের বদলে ভার্নিশ-অন্তরিত **0.35–0.5 mm পাতলা Lamination** ব্যবহার করলে P_e ∝ t² হারে নাটকীয়ভাবে হ্রাস পায়!`
      },
      {
        q: 'Explain the Meissner Effect and prove how it distinguishes a superconductor from an ideal zero-resistance conductor. Discuss Type-I vs Type-II superconductors, and calculate the critical magnetic field and critical current for a 1.5 mm diameter superconducting wire at 4.0 K if T_c = 8.0 K and H_c(0) = 8 × 10⁴ A/m.',
        marks: '10 Marks • BUET AE',
        framework: '1) Contrast perfect conductor (dB/dt = 0) vs Meissner (B = 0, χ_m = −1) -> 2) Type-I vs Type-II (H_c1, H_c2, vortex state, MRI) -> 3) Plug into H_c(T) and Silsbee I_c = π d H_c.',
        modelAnswer: `1. Meissner Effect vs Perfect Conductor:
• **Perfect Conductor (ρ = 0):** Ohm's law অনুযায়ী E = 0 ⇒ Faraday's law ∂B/∂t = −∇×E = 0 ⇒ কেবল **ফ্লাক্সের পরিবর্তন** আটকায় (আগে ঢুকে থাকা ফ্লাক্স ভেতরেই বন্দী থাকে)।
• **Superconductor (Meissner Effect, 1933):** T < T_c হলে পূর্বাবস্থায় ফ্লাক্স থাকলেও তা **ভেতর থেকে সম্পূর্ণ বাইরে ঠেলে বের করে দেয়** — অর্থাৎ সর্বদা **B = 0, χ_m = −1, μ_r = 0** (প্রকৃত তাপগতীয় অবস্থা)।

2. Type-I vs Type-II Superconductors:
• **Type-I (Hg, Pb, Sn):** একটি মাত্র ক্রিটিক্যাল ফিল্ড H_c (< 0.2 T); হঠাৎ স্বাভাবিক অবস্থায় ফেরে।
• **Type-II (NbTi, Nb₃Sn, YBCO):** দুটি সীমা H_c1 ও H_c2 (10–30 T পর্যন্ত); মধ্যবর্তী Mixed/Vortex অবস্থায় সুপারকন্ডাক্টিভিটি ধরে রাখে → **MRI, Maglev ও কণা-ত্বরক ম্যাগনেট**।

3. Numerical Calculation:
Given: T_c = 8.0 K,  T = 4.0 K,  H_c(0) = 8 × 10⁴ A/m,  d = 1.5 mm = 1.5 × 10⁻³ m
Step 1: H_c(4.0 K) = 8 × 10⁴ × [1 − ([[4.0|8.0]])²] = 8 × 10⁴ × (1 − 0.25) = ==6.0 × 10⁴ A/m==
Step 2 (Silsbee's Rule): I_c = π d H_c = π × (1.5 × 10⁻³) × (6.0 × 10⁴) = 90π = ==282.74 A==`
      },
      {
        q: 'Present a complete, actionable preparation and exam-hall execution blueprint for the BCS Technical EEE 200 Written Exam (Paper I: 100 + Paper II: 100), including topic prioritization across all 6 books, time-allocation strategy, diagram/unit discipline, and how to maximize score on unseen analytical problems.',
        marks: '15 Marks • BCS Tech Strategy',
        diagram: 'fig-sig-fourier-z',
        framework: '1) Paper I vs Paper II mark breakdown across 6 books -> 2) High-yield numerical priority -> 3) Exam-hall time budget & 5-step answer format -> 4) 30-day revision cycle & unseen-problem attack.',
        modelAnswer: `1. Paper I (100 Marks) & Paper II (100 Marks) Priority Map:
• **Paper I (Core):** Machines (30), Circuits (28), EM & Tx Lines (18), Measurements & Materials (24)।
• **Paper II (Systems):** Power Systems & Protection (32), Analog/Digital/Power Electronics (26), Control & Signals (22), Communication & 8085 (20)।

2. High-Yield 80/20 Rule (যেখানে ৬০% নম্বর নিশ্চিত!):
আগে আয়ত্ত করো: Thevenin/3φ/Resonance, Transformer OC-SC/IM Torque-Slip, Per-Unit/Faults/Distance Relay, Op-Amp/BJT/Buck-Boost, AM-FM/PCM, Routh/Root Locus/Bode/PID, PMMC/2-Wattmeter/Bridges, Fourier/Nyquist/Laplace-Z ROC।

3. Exam-Hall Time Allocation & 5-Step Theraja Presentation:
• ২৪০ মিনিটে ১০০ নম্বর = **২.৪ মিনিট/নম্বর** (১০ নম্বরের অংকে ২২ মিনিট ব্যয়, ২ মিনিট রিভিশন!)।
• প্রথমে প্রথম ১০ মিনিট প্রশ্নপত্র স্ক্যান করে সর্বোচ্চ-আত্মবিশ্বাসী গাণিতিক প্রশ্ন আগে লেখো।
• প্রতিটি উত্তরে ৫টি স্তম্ভ: (i) পরিষ্কার পেন্সিল/কলম ডায়াগ্রাম, (ii) Given Data এককসহ, (iii) সূত্র বক্স, (iv) ধাপে ধাপে প্রতিস্থাপন ও একক রূপান্তর (dB↔linear, kV↔V, rms↔peak), (v) চূড়ান্ত উত্তর বক্স + ১ লাইনের ফিজিক্যাল অর্থ!

4. Uncommon Question Attack:
কমন না পড়লেও প্রশ্ন ছেড়ে আসবে না — সংশ্লিষ্ট মূল সূত্র, ব্লক ডায়াগ্রাম, সীমা শর্ত (boundary condition) ও যৌক্তিক অনুমান (assumption) স্পষ্টভাবে লিখে শুরু করলে আংশিক ও উচ্চ নম্বর নিশ্চিত পাওয়া যায়!`
      },
      {
        q: 'You are appearing for a Power Sector Assistant Engineer (PGCB / BPDB / DESCO) written-plus-viva board. Answer these 4 classic rapid-fire engineering questions with concise, textbook-accurate physics and formulas: (a) Why is a transformer rated in kVA instead of kW? (b) Why must a CT secondary never be open-circuited while a PT secondary must never be short-circuited? (c) Why do transmission lines use high voltage and ACSR conductors? (d) What is the function of Buchholz relay and breather silica gel in a power transformer?',
        marks: '10 Marks • PGCB / BPDB / DESCO Viva & Written',
        diagram: 'fig-ms-pmmc-mi',
        framework: 'Structured crisp answers for (a), (b), (c), (d) — each stating the core law, physical mechanism, and practical safety consequence.',
        modelAnswer: `(a) Why Transformer is Rated in kVA (not kW):
ট্রান্সফরমারের দুটি প্রধান লস — **Copper Loss (I²R)** নির্ভর করে কেবল কারেন্ট (I)-এর ওপর এবং **Core Loss (P_i)** নির্ভর করে কেবল ভোল্টেজ ও ফ্রিকোয়েন্সি (V, f)-এর ওপর। উভয় লসই লোডের পাওয়ার ফ্যাক্টর (cos φ)-এর ওপর **নির্ভরশীল নয়**! তাই তাপমাত্রা বৃদ্ধির সীমা V × I অর্থাৎ ==kVA== দিয়ে নির্ধারিত হয়।

(b) CT Open-Circuit Ban vs PT Short-Circuit Ban:
• **CT Secondary Open:** সেকেন্ডারি counter-MMF শূন্য হওয়ায় পুরো প্রাইমারি কারেন্ট ম্যাগনেটাইজিং কারেন্ট হয়ে যায় ⇒ চরম কোর স্যাচুরেশন, অতিরিক্ত তাপ ও সেকেন্ডারিতে হাজার ভোল্টের প্রাণঘাতী ভোল্টেজ! (তাই মেইনটেন্যান্সে আগে শর্ট করো।)
• **PT Secondary Short:** প্রাইমারিতে নির্দিষ্ট সিস্টেম ভোল্টেজ থাকায় শর্ট সার্কিটে অতি বিপুল কারেন্ট প্রবাহিত হয়ে PT উইন্ডিং মুহূর্তে পুড়ে যাবে!

(c) High Voltage & ACSR in Transmission Lines:
• সমান পাওয়ার P-এর জন্য I = [[P|√3 V cos φ]] এবং লাইন লস P_loss = 3 I² R ∝ [[1|V²]] — তাই **ভোল্টেজ n গুণ বাড়ালে লাইন লস n² গুণ কমে** (যেমন 400 kV লাইনে 132 kV-এর তুলনায় লস ~9 গুণ কম!)।
• **ACSR (Aluminium Conductor Steel Reinforced):** বাইরের Al স্তর হালকা, সস্তা ও AC স্কিন ইফেক্টে কারেন্ট বহন করে; ভেতরের Steel কোর উচ্চ টান (tensile strength) দিয়ে দীর্ঘ স্প্যান ও কম Sag নিশ্চিত করে।

(d) Buchholz Relay & Breather Silica Gel:
• **Buchholz Relay (Gas-actuated):** কেবল অয়েল-ইমার্সড ট্রান্সফরমারে প্রধান ট্যাঙ্ক ও কনজারভেটরের মাঝের পাইপে থাকে (7°–9° কোণে)। মৃদু অভ্যন্তরীণ ত্রুটিতে গ্যাস জমে **Alarm** দেয় এবং বড় শর্ট-সার্কিট/অয়েল সার্জে **Trip** করে!
• **Breather Silica Gel:** শ্বাস-প্রশ্বাসে আগত বাতাস থেকে আর্দ্রতা শোষণ করে ট্রান্সফরমার অয়েলের BDV বজায় রাখে — **শুকনো অবস্থায় নীল (Blue)** এবং আর্দ্রতায় ভিজে গেলে **গোলাপি (Pink)** হয় (হিট দিয়ে পুনরায় ব্যবহারযোগ্য)।`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
