// Electrical Measurements, Instrumentation, Electromagnetics & Signals — Part 2 (Chapters 5–7 | BCS Technical EEE 200 Written + BUET / PGCB / BPDB / DESCO / DPDC / BTCL AE)
// Reference: Matthew N.O. Sadiku (Elements of Electromagnetics), William Hayt & John Buck (Engineering Electromagnetics), David M. Pozar (Microwave Engineering), Alan V. Oppenheim & Alan S. Willsky (Signals & Systems), B.P. Lathi

const CHAPTERS_5_TO_7 = [
  // =========================================================================
  // CHAPTER 5: Magnetostatics, Faraday’s Law, Displacement Current & Maxwell’s Equations
  // =========================================================================
  {
    id: 'eee-ms-ch5-magnetostatics-maxwell',
    title: 'Chapter 5: Magnetostatics, Faraday’s Law, Displacement Current & Maxwell’s Equations',
    textbook: 'Matthew N.O. Sadiku (Ch. 7–9) • William Hayt & John Buck (Ch. 7–9) • David K. Cheng • BCS Technical EEE 200 Written & BUET / PGCB / BPDB AE',
    basicsBn: 'স্থির ও সমভাবে প্রবাহিত তড়িৎপ্রবাহ (Steady DC Current) চৌম্বকক্ষেত্র তৈরি করে — এটিই Magnetostatics-এর মূল ভিত্তি। Electrostatics-এর Coulomb ও Gauss সূত্রের অনুরূপ এখানে রয়েছে Biot-Savart Law ও Ampère’s Circuital Law (∮ H·dl = I_enc)। তবে স্থির তড়িৎক্ষেত্রের মতো চৌম্বকক্ষেত্র সংরক্ষণশীল (Conservative) নয়, এবং প্রকৃতিতে একক চৌম্বক মেরু (Magnetic Monopole) না থাকায় সর্বদা ∇·B = 0। পরবর্তীতে Michael Faraday দেখালেন সময়-পরিবর্তনশীল চৌম্বকক্ষেত্র তড়িৎক্ষেত্র তৈরি করে (Faraday’s Law), আর James Clerk Maxwell Displacement Current (J_d = ∂D/∂t) যোগ করে পূর্ণাঙ্গ Maxwell’s 4 Equations প্রতিষ্ঠা করলেন — যা ইলেকট্রোম্যাগনেটিক তরঙ্গ, ট্রান্সফরমার, মোটর, জেনারেটর ও অ্যান্টেনার সার্বজনীন ভিত্তি। BCS Technical EEE 200 Written এবং BUET, PGCB, BPDB, DESCO ও DPDC AE পরীক্ষায় Coaxial cable/Solenoid/Toroid-এ Ampère’s law, Lorentz force ও parallel busbar বল, magnetic boundary conditions এবং Maxwell’s equations-এর differential ও integral রূপ থেকে নিয়মিত প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Biot-Savart Law & Ampère’s Circuital Law (Infinite Wire, Coaxial Cable, Solenoid & Toroid)',
        body: 'যেকোনো জ্যামিতিক আকৃতির পরিবাহীর জন্য চৌম্বকক্ষেত্র তীব্রতা **H** নির্ণয়ের সার্বজনীন সূত্র হলো Biot-Savart Law; আর উচ্চ প্রতিসাম্য (Symmetry) থাকলে Ampère’s Circuital Law ব্যবহার করে কয়েক লাইনেই **H** বের করা যায়।',
        diagram: 'fig-em-electro-mag',
        bullets: [
          'Biot-Savart Law: একটি ক্ষুদ্র কারেন্ট এলিমেন্ট I dl থেকে **r** দূরত্বে উৎপন্ন চৌম্বকক্ষেত্র তীব্রতা **dH = [[I dl × a_R|4π R²]]** (A/m)। Surface current K হলে I dl → K dS এবং volume current J হলে I dl → J dv। এর একক A/m (মাধ্যম-নিরপেক্ষ!)।',
          'Ampère’s Circuital Law: যেকোনো বদ্ধ পথ (Amperian Loop) বরাবর **H**-এর লাইন ইন্টিগ্রাল ওই পথ দ্বারা আবদ্ধ মোট কারেন্টের সমান — **∮ H·dl = I_enc**। Stokes’ Theorem প্রয়োগ করলে ডিফারেনশিয়াল রূপ পাওয়া যায়: **∇ × H = J** (স্থির/স্ট্যাটিক ক্ষেত্রে)।',
          'Infinite Straight Wire: r লম্ব দূরত্বে **H = [[I|2π r]] a_φ** এবং B = [[μ₀ I|2π r]] a_φ। দুটি সসীম প্রান্তের তার (কোণ α_1, α_2) হলে H = [[I|4π ρ]] (sin α_2 − sin α_1) a_φ (অসীম হলে α_1 = −90°, α_2 = +90°)।',
          'Infinite Current Sheet: পৃষ্ঠ প্রবাহ ঘনত্ব **K** (A/m) হলে দূরত্ব-নিরপেক্ষ সুষম ক্ষেত্র তৈরি হয়: **H = [[1|2]] K × a_n** (তলের দুপাশে বিপরীত দিকে সমান ক্ষেত্র; দুটি সমান্তরাল বিপরীত শীটের মাঝে H = K, বাইরে H = 0)।',
          'Coaxial Cable (4টি অঞ্চল): ইনার ব্যাসার্ধ a, আউটারের ভেতরের ব্যাসার্ধ b ও বাইরের ব্যাসার্ধ c (+I ভেতরে, −I বাইরে) হলে: (১) r ≤ a: **H = [[I r|2π a²]]**, (২) a ≤ r ≤ b: **H = [[I|2π r]]**, (৩) b ≤ r ≤ c: **H = [[I|2π r]] [1 − [[r² − b²|c² − b²]]]**, (৪) r ≥ c: **H = 0** (বাইরে কোনো leakage field নেই — তাই RF কোএক্সিয়াল কেবল স্ব-শিল্ডেড!)।',
          'Solenoid ও Toroid: দীর্ঘ সোলেনয়েডের (প্রতি একক দৈর্ঘ্যে পাক n = N/l) ভেতরে সুষম ক্ষেত্র **H = n I = [[N I|l]]** (প্রান্তে অর্ধেক, অর্থাৎ [[n I|2]])। গড় ব্যাসার্ধ r_m-এর টরয়েডের কোরের ভেতরে **H = [[N I|2π r_m]]** এবং কোরের বাইরে শূন্য।'
        ]
      },
      {
        heading: 'Magnetic Flux Density (B = μH), Gauss’s Law for Magnetism & Magnetic Vector Potential (A)',
        body: 'চৌম্বক ফ্লাক্স ঘনত্ব **B** মাধ্যমের Permeability (**μ = μ₀ μ_r**) এর ওপর নির্ভর করে, যেখানে শূন্যস্থানে **μ₀ = 4π × 10⁻⁷ H/m**। যেহেতু প্রকৃতিতে বিচ্ছিন্ন চৌম্বক মেরু (Monopole) নেই, তাই ফ্লাক্স রেখাগুলো সর্বদা বদ্ধ লুপ (Closed Loop) গঠন করে।',
        bullets: [
          'B ও H-এর সম্পর্ক: রৈখিক ও সমদৈশিক মাধ্যমে **B = μ H = μ₀ μ_r H = μ₀ (H + M)**, যেখানে **M = χ_m H** হলো Magnetization vector এবং **μ_r = 1 + χ_m** (χ_m = Magnetic Susceptibility)। B-এর একক Tesla (T) = Wb/m² = N/(A·m)।',
          'Magnetic Flux (Φ): যেকোনো পৃষ্ঠ S দিয়ে অতিক্রান্ত মোট চৌম্বক ফ্লাক্স **Φ = ∫ B·dS** (Wb)। একক Maxwell (CGS): 1 Wb = 10⁸ Maxwell এবং 1 T = 10⁴ Gauss।',
          'Gauss’s Law for Magnetism (Maxwell’s 2nd Eq.): যেকোনো বদ্ধ পৃষ্ঠের মোট নিট চৌম্বক ফ্লাক্স শূন্য — **∮ B·dS = 0** এবং ডিফারেনশিয়াল রূপ **∇ · B = 0**। অর্থাৎ **B** একটি Solenoidal vector field (কোনো উৎস বা সিঙ্ক নেই)।',
          'Magnetic Scalar Potential (V_m): কেবল যে অঞ্চলে **J = 0** (কারেন্ট-মুক্ত অঞ্চল) সেখানে ∇ × H = 0 ⇒ H = −∇V_m সংজ্ঞায়িত করা যায়; কিন্তু V_m বহুমানবিশিষ্ট (Multi-valued) কারণ I_enc ≠ 0 হলে ∮ H·dl = I_enc।',
          'Magnetic Vector Potential (A): যেহেতু ∇·B = 0, তাই যেকোনো অঞ্চলেই (J ≠ 0 হলেও!) **B = ∇ × A** সংজ্ঞায়িত করা যায়। এর ফলে Φ = ∮ A·dl এবং একক Wb/m। Coulomb Gauge (∇·A = 0) শর্তে Poisson সমীকরণ হলো **∇² A = −μ J**।'
        ]
      },
      {
        heading: 'Lorentz Force, Force Between Parallel Conductors, Magnetic Dipole & Torque',
        body: 'তড়িৎ ও চৌম্বকক্ষেত্রের মধ্যে গতিশীল চার্জের ওপর প্রযুক্ত মোট বলকে Lorentz Force বলে — যা বৈদ্যুতিক মোটর, CRT, Mass Spectrometer, Hall Sensor ও সার্কিট ব্রেকারের শর্ট-সার্কিট বল হিসাবের ভিত্তি।',
        bullets: [
          'Lorentz Force Equation: **F = q (E + v × B)** (N)। চৌম্বক বল **F_m = q (v × B)** সর্বদা বেগ **v**-এর লম্ব, তাই চৌম্বকক্ষেত্র গতিশীল চার্জের ওপর কোনো কাজ করে না (W = 0; কেবল দিক পরিবর্তন করে, গতিশক্তি অপরিবর্তিত থাকে!)।',
          'Force on Current-Carrying Conductor: সুষম ক্ষেত্র **B**-এ L দৈর্ঘ্যের সোজা পরিবাহীর ওপর বল **F = I (L × B)** = **B I L sin θ**। একটি বদ্ধ লুপকে সুষম **B** ক্ষেত্রে রাখলে নিট বল শূন্য (F_net = 0), কিন্তু টর্ক তৈরি হয়!',
          'Force Between Two Parallel Conductors: d দূরত্বে অবস্থিত দুটি দীর্ঘ সমান্তরাল তারে I_1 ও I_2 প্রবাহ থাকলে প্রতি একক দৈর্ঘ্যে বল **[[F|l]] = [[μ₀ I_1 I_2|2π d]]** (N/m)। **একই দিকে প্রবাহ ⇒ আকর্ষণ (Attraction)**; **বিপরীত দিকে প্রবাহ ⇒ বিকর্ষণ (Repulsion)** (সাবস্টেশনের বাসবারে শর্ট-সার্কিট ফল্টের সময় বিপুল বিকর্ষণ বল কাজ করে!)।',
          'SI একক Ampere-এর ধ্রুপদী সংজ্ঞা: শূন্যস্থানে 1 m দূরত্বে দুটি অসীম সমান্তরাল তারে সমান কারেন্ট প্রবাহিত হয়ে যদি প্রতি মিটারে 2 × 10⁻⁷ N বল তৈরি হয়, তবে সেই প্রবাহ 1 A।',
          'Magnetic Dipole Moment ও Torque: ক্ষেত্রফল S এবং পাকসংখ্যা N বিশিষ্ট কারেন্ট লুপের ম্যাগনেটিক ডাইপোল মোমেন্ট **m = N I S a_n** (A·m²)। সুষম চৌম্বকক্ষেত্রে টর্ক **T = m × B** ⇒ মান **T = N B I S sin θ**, যেখানে **θ হলো B এবং লুপের অভিলম্ব (a_n)-এর মধ্যবর্তী কোণ** (লুপের তলের সাথে কোণ α হলে θ = 90° − α!)।'
        ]
      },
      {
        heading: 'Magnetic Materials (Dia/Para/Ferro), Boundary Conditions & Magnetic Energy Density',
        body: 'ভিন্ন Permeability (μ_1 ও μ_2) বিশিষ্ট দুটি মাধ্যমের বিভেদতলে চৌম্বকক্ষেত্রের আচরণ Magnetic Boundary Conditions দ্বারা নির্ধারিত হয় — যা ট্রান্সফরমার কোর, এয়ার-গ্যাপ ও ম্যাগনেটিক শিল্ডিং ডিজাইনে অপরিহার্য।',
        bullets: [
          'চৌম্বক পদার্থের ৩ শ্রেণি: (১) **Diamagnetic** (Cu, Ag, Bi, পানি): χ_m সামান্য ঋণাত্মক (~−10⁻⁵), μ_r < 1; (২) **Paramagnetic** (Al, O₂, Pt): χ_m সামান্য ধনাত্মক (~10⁻⁵–10⁻³), μ_r > 1; (৩) **Ferromagnetic** (Fe, Ni, Co, Silicon Steel): χ_m ≫ 1, μ_r ~ 10³–10⁵, ডোমেইন গঠন ও Hysteresis লুপ প্রদর্শন করে (Curie তাপমাত্রার ওপরে Paramagnetic হয়ে যায়)।',
          'Normal Boundary Condition: Gauss’s law (∮ B·dS = 0) থেকে ক্ষুদ্র পিলবক্স নিলে স্বাভাবিক উপাংশ সর্বদা অবিচ্ছিন্ন — **B_n1 = B_n2** ⇒ **μ_1 H_n1 = μ_2 H_n2**।',
          'Tangential Boundary Condition: Ampère’s law (∮ H·dl = I_enc) থেকে ক্ষুদ্র আয়তাকার লুপ নিলে স্পর্শক উপাংশে পৃষ্ঠ প্রবাহ **K**-এর সমান লাফ থাকে — **(H_1 − H_2) × a_n12 = K** বা মান আকারে **H_t1 − H_t2 = K**। সাধারণ অ-পরিবাহী/ফেরাইট তলে (K = 0): **H_t1 = H_t2** ⇒ **[[B_t1|μ_1]] = [[B_t2|μ_2]]**।',
          'Magnetic Refraction Law (K = 0): বিভেদতলের অভিলম্বের সাথে কোণ θ_1 ও θ_2 হলে **[[tan θ_1|tan θ_2]] = [[μ_1|μ_2]] = [[μ_r1|μ_r2]]**। অর্থাৎ বায়ু (μ_r1 = 1) থেকে উচ্চ-μ লৌহ কোরে (μ_r2 ≫ 1) ফ্লাক্স ঢুকলে রেখাগুলো প্রায় অভিলম্বের দিকে (θ_1 ≈ 0°) বেঁকে যায় (air gap-এ ফ্লাক্স লম্বভাবে বের হয়)।',
          'Self ও Mutual Inductance: Self-Inductance **L = [[N Φ|I]]** (H); Coaxial cable-এর প্রতি মিটার অভ্যন্তরীণ বাদে বাহ্যিক L′ = [[μ₀|2π]] ln([[b|a]]) H/m (অভ্যন্তরীণ L_int′ = [[μ₀|8π]] = 0.05 μH/m!)। Solenoid: L = [[μ N² A|l]]; Toroid: L = [[μ N² A|2π r_m]]। Mutual inductance M = k √(L_1 L_2), যেখানে 0 ≤ k ≤ 1।',
          'Magnetic Energy & Energy Density: ইনডাক্টরে সঞ্চিত শক্তি **W_m = [[1|2]] L I²** এবং প্রতি একক আয়তনে চৌম্বক শক্তি ঘনত্ব **w_m = [[1|2]] B·H = [[1|2]] μ H² = [[B²|2 μ]]** (J/m³)। এয়ার-গ্যাপেই (μ_0 ক্ষুদ্র বলে) সবচেয়ে বেশি শক্তি সঞ্চিত হয়!'
        ]
      },
      {
        heading: 'Faraday’s Law, Lenz’s Law, Transformer EMF vs Motional EMF & Eddy Currents',
        body: 'স্থির অবস্থায় তড়িৎ ও চৌম্বকক্ষেত্র পরস্পর নিরপেক্ষ; কিন্তু **সময়ের সাথে চৌম্বক ফ্লাক্স পরিবর্তিত হলে** আবিষ্ট ভোল্টেজ (EMF) তৈরি হয় — এটিই জেনারেটর, ট্রান্সফরমার ও ইন্ডাকশন মোটরের প্রাণ।',
        bullets: [
          'Faraday’s Law ও Lenz’s Law: **e = −N [[dΦ|dt]] = −[[dλ|dt]]** (V), যেখানে λ = NΦ হলো Flux Linkage। ঋণাত্মক চিহ্নটি Lenz’s Law নির্দেশ করে — আবিষ্ট কারেন্ট এমন দিকে প্রবাহিত হয় যাতে তা নিজের সৃষ্টির কারণ (ফ্লাক্স পরিবর্তন)-কে বাধা দেয় (শক্তি সংরক্ষণশীলতা!)।',
          'Transformer EMF (স্থির লুপ, সময়-পরিবর্তনশীল B): **V_t = −∫_S [[∂B|∂t]] · dS**। এখানে ডিফারেনশিয়াল রূপ (Maxwell’s 3rd Eq.): **∇ × E = −[[∂B|∂t]]**। সময়-পরিবর্তনশীল ক্ষেত্রে E আর সংরক্ষণশীল নয় (∮ E·dl ≠ 0)!',
          'Motional EMF (স্থির B, গতিশীল পরিবাহী): v বেগে চলমান L দৈর্ঘ্যের পরিবাহীতে **V_m = ∮ (v × B) · dl**। সরলরৈখিক লম্ব গতির ক্ষেত্রে **e_m = B L v sin θ** (Right-hand rule দিয়ে দিক নির্ণয় — Fleming’s Right-Hand Rule!)।',
          'মোট আবিষ্ট EMF (সাধারণ রূপ): লুপ চলমান ও B সময়-পরিবর্তনশীল উভয়ই হলে **e_total = −∫_S [[∂B|∂t]] · dS + ∮ (v × B) · dl**।',
          'Eddy Current ও Lamination: সলিড ধাতব কোরে AC ফ্লাক্স পরিবর্তিত হলে বদ্ধ ঘূর্ণায়মান প্রবাহ (Eddy Current) উৎপন্ন হয়, যার ক্ষতি P_e ∝ B_m² f² t²। তাই ট্রান্সফরমার ও মোটর কোর পাতলা সিলিকন স্টিল ল্যামিনেশন (0.35–0.5 mm) দিয়ে তৈরি করা হয়।',
          'Betatron / Rotating Coil Generator: ω কৌণিক বেগে সুষম B ক্ষেত্রে N পাকের A ক্ষেত্রফলের কয়েল ঘুরলে e(t) = N B A ω sin(ω t), অর্থাৎ শীর্ষ EMF **E_max = N B A ω**।'
        ]
      },
      {
        heading: 'Displacement Current (J_d = ∂D/∂t) & Complete Maxwell’s 4 Equations (Static vs Time-Varying)',
        body: 'Ampère’s law (∇ × H = J)-এর ডাইভারজেন্স নিলে ∇·(∇ × H) = 0, কিন্তু সময়-পরিবর্তনশীল ক্ষেত্রে Continuity Equation বলে **∇ · J = −[[∂ρ_v|∂t]] ≠ 0**! এই মৌলিক গাণিতিক অসঙ্গতি দূর করতে Maxwell **Displacement Current Density J_d = [[∂D|∂t]]** যোগ করেন।',
        diagram: 'fig-em-maxwell-wave',
        bullets: [
          'Displacement Current প্রমাণ: Gauss’s law (ρ_v = ∇·D) Continuity equation-এ বসালে ∇·J + [[∂|∂t]](∇·D) = 0 ⇒ **∇·(J + [[∂D|∂t]]) = 0**। তাই সংশোধিত Ampère-Maxwell সমীকরণ: **∇ × H = J + [[∂D|∂t]] = J_c + J_d**।',
          'ক্যাপাসিটর প্লেটের মাঝে I_d: একটি ক্যাপাসিটরে তারের ভেতর Conduction current I_c = C [[dV|dt]] চলে; আর ডাইইলেকট্রিকের ভেতর (J_c = 0 হলেও!) **I_d = ∫_S [[∂D|∂t]] · dS = A ε [[d(V/d)|dt]] = C [[dV|dt]] = I_c**। অর্থাৎ AC সার্কিটে কারেন্ট অবিচ্ছিন্ন থাকে!',
          'J_c বনাম J_d অনুপাত: σ পরিবাহিতা ও ε পারমিটিভিটি যুক্ত মাধ্যমে সাইনুসয়েডাল ক্ষেত্র (ω) হলে **[[∣J_c∣|∣J_d∣]] = [[σ|ω ε]]**। σ ≫ ωε হলে **Good Conductor**; σ ≪ ωε হলে **Good Dielectric**।',
          'Maxwell’s 4 Equations (Differential রূপ — মুখস্থ!): (১) **∇·D = ρ_v** (Gauss-E), (২) **∇·B = 0** (Gauss-M), (৩) **∇ × E = −[[∂B|∂t]]** (Faraday), (৪) **∇ × H = J + [[∂D|∂t]]** (Ampère-Maxwell)।',
          'Constitutive Relations (মাধ্যমের সমীকরণ): **D = ε E**, **B = μ H**, **J = σ E** (Ohm’s Law in point form)। শূন্যস্থানে (ρ_v = 0, J = 0) সমীকরণ ৩ ও ৪ পরস্পর যুক্ত হয়ে EM তরঙ্গ তৈরি করে!',
          'Integral রূপ (উপপাদ্যসহ): Gauss ও Divergence Theorem দিয়ে (১) **∮ D·dS = Q_enc**, (২) **∮ B·dS = 0**; Stokes’ Theorem দিয়ে (৩) **∮ E·dl = −[[dΦ|dt]]**, (৪) **∮ H·dl = I_c + ∫ [[∂D|∂t]]·dS**।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 5.1: Complete Maxwell’s 4 Equations — Static vs Time-Varying (Differential & Integral Forms)',
        headers: ['Law / Name', 'Static Differential', 'Time-Varying Differential', 'Time-Varying Integral', 'Physical Significance'],
        rows: [
          ['Gauss’s Law (Electric)', '∇ · D = ρ_v', '∇ · D = ρ_v', '∮ D·dS = Q_enc', 'Charge is the source/sink of electric flux'],
          ['Gauss’s Law (Magnetic)', '∇ · B = 0', '∇ · B = 0', '∮ B·dS = 0', 'No magnetic monopoles; B lines always close'],
          ['Faraday’s Law', '∇ × E = 0', '∇ × E = −∂B/∂t', '∮ E·dl = −dΦ/dt', 'Changing B induces circulating non-conservative E'],
          ['Ampère-Maxwell Law', '∇ × H = J', '∇ × H = J + ∂D/∂t', '∮ H·dl = I_enc + ∫(∂D/∂t)·dS', 'Both J and changing D produce circulating H'],
          ['Continuity Equation', '∇ · J = 0', '∇ · J = −∂ρ_v/∂t', '∮ J·dS = −dQ_enc/dt', 'Conservation of electric charge'],
          ['Point Ohm’s Law', 'J = σ E', 'J = σ E', 'V = I R (lumped)', 'Conduction current proportional to E'],
          ['Electric Constitutive', 'D = ε E', 'D = ε E', 'C = Q/V (lumped)', 'Permittivity ε = ε₀ ε_r links D and E'],
          ['Magnetic Constitutive', 'B = μ H', 'B = μ H', 'L = NΦ/I (lumped)', 'Permeability μ = μ₀ μ_r links B and H']
        ]
      },
      {
        title: 'Table 5.2: Standard Magnetostatic Field Formulas (Ampère’s & Biot-Savart Applications)',
        headers: ['Current Geometry', 'Region / Condition', 'Field Intensity H (A/m)', 'Flux Density B (T)', 'Inductance / Note'],
        rows: [
          ['Infinite Straight Wire', 'Distance r > 0', 'I / (2πr) a_φ', 'μ₀ I / (2πr) a_φ', 'Concentric circular loops'],
          ['Finite Straight Wire', 'Ends at α_1, α_2', '[I / (4πρ)] (sin α_2 − sin α_1)', 'μ₀ H', 'Circular loop center: I/(2a)'],
          ['Infinite Current Sheet', 'Density K (A/m)', '(1/2) K × a_n', 'μ₀ H', 'Independent of distance!'],
          ['Coaxial Cable (Core)', '0 ≤ r ≤ a', 'I r / (2π a²) a_φ', 'μ₀ I r / (2π a²) a_φ', 'L_int′ = μ₀/(8π) = 50 nH/m'],
          ['Coaxial Cable (Gap)', 'a ≤ r ≤ b', 'I / (2π r) a_φ', 'μ₀ I / (2π r) a_φ', 'L_ext′ = (μ₀/2π) ln(b/a) H/m'],
          ['Coaxial Cable (Outer)', 'r ≥ c (shielded)', '0', '0', 'Zero external interference'],
          ['Long Solenoid (n=N/l)', 'Inside (center / end)', 'n I  (end: n I / 2)', 'μ n I', 'L = μ N² A / l (uniform inside)'],
          ['Toroid (mean r_m)', 'Inside / Outside core', 'N I / (2π r_m)  (out: 0)', 'μ N I / (2π r_m)', 'L = μ N² A / (2π r_m)'],
          ['Circular Loop (radius a)', 'Axis at distance z', 'I a² / [2(a² + z²)^(3/2)]', 'μ₀ H', 'At center (z=0): H = I/(2a)']
        ]
      },
      {
        title: 'Table 5.3: Electrostatics vs Magnetostatics Duality & Magnetic Material Classes',
        headers: ['Property / Parameter', 'Electrostatics', 'Magnetostatics', 'Diamagnetic / Para', 'Ferromagnetic (Core)'],
        rows: [
          ['Primary Source', 'Static charge q, ρ_v', 'Steady current I, J', 'Electron orbital / spin', 'Magnetic domains'],
          ['Field Pair', 'E (V/m), D = εE (C/m²)', 'H (A/m), B = μH (T)', 'Weak induced M', 'Huge spontaneous M'],
          ['Curl & Divergence', '∇×E = 0, ∇·D = ρ_v', '∇×H = J, ∇·B = 0', 'Linear, no hysteresis', 'Nonlinear, B-H hysteresis'],
          ['Energy Density', 'w_e = (1/2) ε E² (J/m³)', 'w_m = (1/2) μ H² (J/m³)', 'Very low μ_r ≈ 1', 'High w_m in air-gap'],
          ['Normal Boundary', 'D_n1 − D_n2 = ρ_s', 'B_n1 = B_n2', 'Almost unrefracted', 'Enters core nearly normal'],
          ['Tangential Boundary', 'E_t1 = E_t2', 'H_t1 − H_t2 = K', 'μ_r < 1 (dia), > 1 (para)', 'μ_r = 10³ to 10⁵'],
          ['Force Law', 'F = q E', 'F = q(v × B) = I(L × B)', 'Repelled (dia) / Weakly attr.', 'Strongly attracted'],
          ['Fundamental Constant', 'ε₀ = 8.854 × 10⁻¹² F/m', 'μ₀ = 4π × 10⁻⁷ H/m', 'Examples: Bi, Cu / Al, O₂', 'Examples: Fe, Ni, Si-Steel']
        ]
      }
    ],
    formulas: [
      { name: 'Biot-Savart Law', eq: 'dH = [[I dl × a_R|4π R²]]  (A/m)  |  Loop center: H = [[I|2 a]]', note: 'Universal law for steady DC currents' },
      { name: 'Ampère’s Circuital Law', eq: '∮ H · dl = I_enc  |  Static: ∇ × H = J  |  Wire: H = [[I|2π r]]', note: 'Use for symmetric geometries' },
      { name: 'Coaxial Cable, Solenoid & Toroid', eq: 'Coax (a<r<b): H = [[I|2π r]]  |  Solenoid: H = n I  |  Toroid: H = [[N I|2π r_m]]', note: 'Outside coax & toroid: H = 0' },
      { name: 'Flux Density & Vector Potential', eq: 'B = μ₀ μ_r H = μ₀ (H + M)  |  B = ∇ × A  |  Φ = ∫ B · dS = ∮ A · dl', note: 'μ₀ = 4π × 10⁻⁷ H/m; ∇·B = 0' },
      { name: 'Lorentz Force & Conductor Force', eq: 'F = q (E + v × B)  |  F = I (L × B)  |  Parallel: [[F|l]] = [[μ₀ I_1 I_2|2π d]]', note: 'Same dir ⇒ attract; opp ⇒ repel' },
      { name: 'Magnetic Dipole & Torque', eq: 'm = N I S a_n  (A·m²)  |  T = m × B  |  T = N B I S sin θ', note: 'θ = angle between B and loop normal' },
      { name: 'Magnetic Boundary Conditions', eq: 'B_n1 = B_n2  |  H_t1 − H_t2 = K  |  K = 0 ⇒ [[tan θ_1|tan θ_2]] = [[μ_1|μ_2]]', note: 'Refraction toward normal in air' },
      { name: 'Inductance & Magnetic Energy', eq: 'L = [[N Φ|I]]  |  W_m = [[1|2]] L I²  |  w_m = [[1|2]] μ H² = [[B²|2 μ]]', note: 'Coax L_ext′ = (μ₀/2π) ln(b/a)' },
      { name: 'Faraday’s & Lenz’s Law', eq: 'e = −N [[dΦ|dt]] = −∫ [[∂B|∂t]] · dS + ∮ (v × B) · dl  |  e_m = B L v', note: 'Transformer + Motional EMF' },
      { name: 'Displacement Current & Maxwell', eq: 'J_d = [[∂D|∂t]]  |  ∇ × E = −[[∂B|∂t]]  |  ∇ × H = J + [[∂D|∂t]]  |  [[∣J_c∣|∣J_d∣]] = [[σ|ω ε]]', note: 'Completes Maxwell’s 4 equations' }
    ],
    workedExamples: [
      {
        title: 'Example 5.1: Ampère’s Law — Infinite Wire & 4-Region Coaxial Cable Field',
        problem: 'Part (a): Find H and B at a perpendicular distance of 2 cm from a long straight conductor carrying 10 A DC. Part (b): A coaxial cable has inner conductor radius a = 2 mm, outer conductor inner radius b = 6 mm, and outer radius c = 8 mm. It carries +5 A along the inner conductor and −5 A along the outer shield. Find H at r = 1 mm, 4 mm, 7 mm, and 10 mm.',
        diagram: 'fig-em-electro-mag',
        steps: `Part (a) — Given Data:
I = 10 A, r = 2 cm = 0.02 m, μ₀ = 4π × 10⁻⁷ H/m

Formula: H = [[I|2π r]],  B = μ₀ H

Step 1:
H = [[10|2π × 0.02]] = [[10|0.12566]] = ==79.58 A/m==
B = 4π × 10⁻⁷ × [[10|2π × 0.02]] = [[2 × 10⁻⁷ × 10|0.02]] = ==100 μT== (1.0 Gauss)

Part (b) — Coaxial Cable (I = 5 A, a = 2 mm, b = 6 mm, c = 8 mm):

Step 2 (r = 1 mm < a, inside inner conductor):
I_enc = I × [[r²|a²]] = 5 × [[1²|2²]] = 1.25 A
H = [[1.25|2π × 0.001]] = ==198.94 A/m==

Step 3 (r = 4 mm, between a and b):
I_enc = 5 A (entire inner current)
H = [[5|2π × 0.004]] = ==198.94 A/m==

Step 4 (r = 7 mm, inside outer conductor b < r < c):
I_enc = 5 × [1 − [[r² − b²|c² − b²]]] = 5 × [1 − [[49 − 36|64 − 36]]] = 5 × [[15|28]] = 2.6786 A
H = [[2.6786|2π × 0.007]] = ==60.90 A/m==

Step 5 (r = 10 mm > c, outside cable):
I_enc = +5 A − 5 A = 0 ⇒ H = ==0 A/m==

Answer: (a) H = ==79.58 A/m==, B = ==100 μT==; (b) H = ==198.94 A/m==, ==198.94 A/m==, ==60.90 A/m==, ==0 A/m==`,
        shortcut: 'কোএক্সিয়াল কেবলে r = a/2 ও r = 2a বিন্দুতে H একই মানের হয় (কারণ r/a² = 1/(2a))! আর r ≥ c হলে নিট আবদ্ধ কারেন্ট শূন্য বলে H = 0।'
      },
      {
        title: 'Example 5.2: Toroid Magnetic Field, Flux, Inductance & Energy Density',
        problem: 'A toroid of mean radius r_m = 10 cm and cross-sectional area A = 4 cm² is tightly wound with N = 500 turns carrying I = 2 A. Calculate H, B, Φ, self-inductance L, stored energy W_m, and energy density w_m for (a) air core (μ_r = 1), and (b) iron core (μ_r = 500).',
        steps: `Given Data:
r_m = 10 cm = 0.10 m,  A = 4 cm² = 4 × 10⁻⁴ m²,  N = 500,  I = 2 A
Mean magnetic path length, l_m = 2π r_m = 0.2π = 0.62832 m

Part (a) — Air Core (μ_r = 1):
Step 1 (Field Intensity H & Flux Density B):
H = [[N I|2π r_m]] = [[500 × 2|0.62832]] = ==1591.55 A/m==
B = μ₀ H = 4π × 10⁻⁷ × [[1000|0.2π]] = ==2.00 mT==

Step 2 (Flux Φ & Self-Inductance L):
Φ = B A = 2 × 10⁻³ × 4 × 10⁻⁴ = ==0.80 μWb==
L = [[N Φ|I]] = [[500 × 0.80 × 10⁻⁶|2]] = ==200 μH== (0.20 mH)

Step 3 (Energy W_m & Energy Density w_m):
W_m = [[1|2]] L I² = [[1|2]] × 200 × 10⁻⁶ × 2² = ==0.40 mJ==
w_m = [[1|2]] μ₀ H² = [[1|2]] × 4π × 10⁻⁷ × 1591.55² = ==1.592 J/m³==
Check: w_m × (l_m A) = 1.59155 × 0.62832 × 4 × 10⁻⁴ = 0.40 mJ ✓

Part (b) — Iron Core (μ_r = 500):
H = ==1591.55 A/m== (অপরিবর্তিত! H মাধ্যম-নিরপেক্ষ)
B = 500 × 2.00 mT = ==1.00 T==
L = 500 × 0.20 mH = ==100 mH==
W_m = 500 × 0.40 mJ = ==0.20 J==

Answer: (a) H = ==1591.55 A/m==, B = ==2.00 mT==, L = ==200 μH==, W_m = ==0.40 mJ==, w_m = ==1.592 J/m³==; (b) L = ==100 mH==, B = ==1.00 T==, W_m = ==0.20 J==`,
        shortcut: 'টরয়েডে H = NI/(2πr_m) সবসময় μ-নিরপেক্ষ! কেবল μ_r গুণ করে দিলে B, Φ, L এবং W_m সরাসরি μ_r গুণ হয়ে যায়!'
      },
      {
        title: 'Example 5.3: Force Between Parallel Busbars & Torque on a Current Loop (Angle Trap!)',
        problem: 'Part (a): Two long parallel substation busbars of length 5 m are spaced 10 cm apart and carry 200 A and 150 A in opposite directions. Find the force per unit length, total force, and its nature. Part (b): A 20-turn rectangular coil (10 cm × 5 cm) carries 4 A in a uniform magnetic field B = 0.5 T. The PLANE of the coil makes an angle of 30° with B. Find the magnetic dipole moment m and torque T.',
        steps: `Part (a) — Parallel Busbars:
Given Data: l = 5 m, d = 10 cm = 0.10 m, I_1 = 200 A, I_2 = 150 A (opposite directions)

Formula: [[F|l]] = [[μ₀ I_1 I_2|2π d]]

Step 1:
[[F|l]] = [[4π × 10⁻⁷ × 200 × 150|2π × 0.10]] = [[2 × 10⁻⁷ × 30000|0.10]] = ==0.06 N/m==
Total Force, F = 0.06 × 5 = ==0.30 N== (বিপরীত দিকে প্রবাহ ⇒ **Repulsive / বিকর্ষণ বল**)

Part (b) — Torque on Rectangular Coil:
Given Data: N = 20, A = 0.10 × 0.05 = 0.005 m², I = 4 A, B = 0.5 T
Plane angle with B: α = 30° ⇒ Normal angle with B: θ = 90° − 30° = 60°!

Step 2 (Dipole Moment m):
m = N I A = 20 × 4 × 0.005 = ==0.40 A·m²==

Step 3 (Torque T):
T = m B sin θ = 0.40 × 0.5 × sin 60° = 0.20 × 0.8660 = ==0.1732 N·m==
(Note: T = N B I A cos α একই মান দেয়: cos 30° = sin 60° = 0.8660!)

Answer: (a) F/l = ==0.06 N/m==, F = ==0.30 N (repulsive)==; (b) m = ==0.40 A·m²==, T = ==0.1732 N·m==`,
        shortcut: 'ফাঁদ থেকে বাঁচো: প্রশ্নে "plane makes angle α with B" বললে T = NBIA cos α (অর্থাৎ θ = 90° − α); আর "normal makes angle θ with B" বললে T = NBIA sin θ!'
      },
      {
        title: 'Example 5.4: Magnetic Boundary Conditions & Field Refraction (Air–Ferrite Interface)',
        problem: 'The plane z = 0 separates air (z > 0, μ_r1 = 1) from ferrite (z < 0, μ_r2 = 5) with no surface current (K = 0). If the magnetic flux density in air is B_1 = 2 a_x − 3 a_y + 4 a_z mT, find (a) B_2 in ferrite, (b) H_1 and H_2, and (c) the refraction angles θ_1 and θ_2 with the normal.',
        steps: `Given Data:
Region 1 (air, z > 0): μ_r1 = 1, B_1 = (2 a_x − 3 a_y + 4 a_z) mT
Region 2 (ferrite, z < 0): μ_r2 = 5, K = 0
Boundary normal: a_n = a_z

Step 1 (Normal Component — Continuity of B_n):
B_n1 = 4 a_z mT ⇒ B_n2 = B_n1 = ==4 a_z mT==

Step 2 (Tangential Component — Continuity of H_t since K = 0):
B_t1 = (2 a_x − 3 a_y) mT
H_t1 = [[B_t1|μ₀]] = [[(2 a_x − 3 a_y) × 10⁻³|4π × 10⁻⁷]] = (1591.55 a_x − 2387.32 a_y) A/m
H_t2 = H_t1 = ==(1591.55 a_x − 2387.32 a_y) A/m==
B_t2 = μ_r2 μ₀ H_t2 = 5 × B_t1 = ==(10 a_x − 15 a_y) mT==

Step 3 (Total Vectors B_2, H_1 & H_2):
B_2 = ==(10 a_x − 15 a_y + 4 a_z) mT==
H_n1 = [[4 × 10⁻³|4π × 10⁻⁷]] = 3183.10 A/m ⇒ H_n2 = [[H_n1|5]] = 636.62 A/m
H_1 = (1591.55 a_x − 2387.32 a_y + 3183.10 a_z) A/m
H_2 = (1591.55 a_x − 2387.32 a_y + 636.62 a_z) A/m

Step 4 (Angles θ_1 & θ_2 with Normal a_z):
tan θ_1 = [[∣B_t1∣|B_n1]] = [[√(2² + 3²)|4]] = [[√13|4]] = 0.9014 ⇒ θ_1 = ==42.03°==
tan θ_2 = [[∣B_t2∣|B_n2]] = [[5√13|4]] = 4.5069 ⇒ θ_2 = ==77.49°==
Verification: [[tan θ_2|tan θ_1]] = [[4.5069|0.9014]] = 5.00 = [[μ_r2|μ_r1]] ✓

Answer: B_2 = ==(10 a_x − 15 a_y + 4 a_z) mT==, θ_1 = ==42.03°==, θ_2 = ==77.49°==`,
        shortcut: 'K = 0 হলে দ্রুত ট্রিক: B_2-এর normal উপাংশ অপরিবর্তিত থাকে (×1), আর tangential উপাংশ (μ_r2/μ_r1) গুণ হয়! H_2-এর tangential অপরিবর্তিত, আর normal ভাগ হয়!'
      },
      {
        title: 'Example 5.5: Faraday’s Law (Transformer & Motional EMF) & Displacement Current Verification',
        problem: 'Part (a): A 10-turn circular coil of radius 0.2 m lies perpendicular to a time-varying field B(t) = 0.05 cos(100π t) T. Find the peak induced EMF. Part (b): A 0.5 m metal rod moves at 4 m/s perpendicular to a uniform 0.8 T field. Find the motional EMF. Part (c): A parallel-plate capacitor (A = 50 cm², d = 2 mm, ε_r = 4) carries V(t) = 100 sin(2π × 10⁶ t) V. Find peak J_d and peak displacement current I_d, and verify with conduction current I_c = C dV/dt.',
        steps: `Part (a) — Transformer EMF:
N = 10, r = 0.2 m ⇒ A = π(0.2)² = 0.04π m², ω = 100π rad/s, B_0 = 0.05 T
e(t) = −N A [[dB|dt]] = N A B_0 ω sin(ω t)
E_max = 10 × 0.04π × 0.05 × 100π = 2 π² = ==19.74 V==

Part (b) — Motional EMF:
B = 0.8 T, l = 0.5 m, v = 4 m/s (mutually perpendicular)
e_m = B l v = 0.8 × 0.5 × 4 = ==1.60 V==

Part (c) — Displacement Current in Capacitor:
A = 50 × 10⁻⁴ m² = 5 × 10⁻³ m², d = 2 × 10⁻³ m, ε_r = 4, f = 1 MHz (ω = 2π × 10⁶ rad/s)
E_0 = [[V_0|d]] = [[100|0.002]] = 5 × 10⁴ V/m
J_d,max = ε₀ ε_r ω E_0 = 8.854 × 10⁻¹² × 4 × 2π × 10⁶ × 5 × 10⁴ = ==11.13 A/m²==
I_d,max = J_d,max × A = 11.126 × 5 × 10⁻³ = ==55.63 mA==

Verification via Conduction Current:
C = [[ε₀ ε_r A|d]] = [[8.854 × 10⁻¹² × 4 × 5 × 10⁻³|2 × 10⁻³]] = 88.54 pF
I_c,max = ω C V_0 = 2π × 10⁶ × 88.54 × 10⁻¹² × 100 = ==55.63 mA== (Exact match! I_d = I_c ✓)

Answer: (a) E_max = ==19.74 V==; (b) e_m = ==1.60 V==; (c) J_d,max = ==11.13 A/m²==, I_d,max = ==55.63 mA==`,
        shortcut: 'ক্যাপাসিটরে ডাইইলেকট্রিকের ভেতরে J_c = 0 হলেও I_d = I_c = ω C V_0! তাই AC তে ক্যাপাসিটরের ভেতর দিয়ে Displacement Current-এর কারণেই সার্কিট পূর্ণ থাকে।'
      }
    ],
    setterTraps: [
      'চৌম্বক বল কোনো কাজ করে না: F_m = q(v × B) সর্বদা বেগ v-এর লম্ব। তাই এটি চার্জের গতির দিক পরিবর্তন করে, কিন্তু দ্রুতি বা গতিশক্তি মোটেও বাড়ায় না (Work Done = 0)!',
      'সমান্তরাল তারের আকর্ষণ-বিকর্ষণ ফাঁদ: দুটি সমান্তরাল তারে একই দিকে কারেন্ট গেলে আকর্ষণ হয় (বিপরীত চার্জের মতো নয়!) এবং বিপরীত দিকে কারেন্ট গেলে বিকর্ষণ হয়। সাবস্টেশনে 3-phase ফল্টে প্রচণ্ড বিকর্ষণ বল হয়!',
      'টর্ক কোণ (Angle) ফাঁদ: T = NBIA sin θ সূত্রে θ হলো ক্ষেত্র B এবং লুপের অভিলম্বের (Normal) মধ্যবর্তী কোণ। যদি প্রশ্ন বলে "কয়েলের তল (plane) ক্ষেত্রের সাথে 30° কোণে", তবে θ = 90° − 30° = 60° বসাতে হবে!',
      'Magnetic Refraction ফাঁদ: B_n1 = B_n2 এবং K = 0 হলে tan θ_1 / tan θ_2 = μ_r1 / μ_r2 (Snell-এর সাথে গুলিয়ে ফেলো না!)। বায়ু থেকে লোহায় ঢোকার সময় বায়ুতে কোণ ক্ষুদ্র (লম্বভাবে ঢোকে), লোহার ভেতরে কোণ বড় হতে পারে।',
      'H বনাম B মাধ্যম নির্ভরতা: Ampère’s law দিয়ে পাওয়া H = NI/(2πr) বা H = I/(2πr) সম্পূর্ণ মাধ্যম-নিরপেক্ষ (μ থাকে না)। কেবল B = μH মাধ্যমের পারমিয়াবিলিটি μ-এর ওপর নির্ভর করে!',
      'স্থির বনাম সময়-পরিবর্তনশীল Maxwell ফাঁদ: স্ট্যাটিক ক্ষেত্রে ∇×E = 0 (Conservative), কিন্তু সময়-পরিবর্তনশীল ক্ষেত্রে ∇×E = −∂B/∂t (Non-conservative) এবং ∇×H = J + ∂D/∂t। Displacement Current বাদ দিলে EM তরঙ্গ অস্তিত্বহীন হয়ে যায়!'
    ],
    uncommonFramework: 'যেকোনো আনকমন Magnetostatics / Maxwell সমস্যায় ৪ ধাপে এগিয়ে যাও: (১) প্রতিসাম্য (Symmetry) চেনো — অসীম তার/কোএক্সিয়াল/টরয়েড হলে Ampère (∮ H·dl = I_enc), অ-প্রতিসাম্য হলে Biot-Savart; (২) মাধ্যম ও বিভেদতল চেনো — আগে H বের করো (মাধ্যম-নিরপেক্ষ), পরে B = μH বসাও; বিভেদতলে B_n1 = B_n2 এবং H_t1 − H_t2 = K ব্যবহার করো; (৩) সময়-পরিবর্তনশীল কি না দেখো — ∂B/∂t থাকলে Transformer EMF (−N dΦ/dt), বেগ v থাকলে Motional EMF (Blv), আর ক্যাপাসিটর/উচ্চ ফ্রিকোয়েন্সিতে J_d = ∂D/∂t = ωεE; (৪) ডান-হাত নিয়ম ও একক যাচাই করো — cm→m, mT→T, μ₀ = 4π×10⁻⁷ H/m, আর θ কোণটি plane না normal-এর সাথে তা অবশ্যই পরীক্ষা করো।',
    mcqs: [
      {
        q: 'The SI unit of Magnetic Field Intensity (H) is:',
        options: ['A/m', 'Tesla (T)', 'Wb/m²', 'Wb'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Ampère’s Law: ∮ H · dl = I_enc ⇒ [H] = [[A|m]] = ==A/m==\n(Tesla বা Wb/m² হলো B-এর একক, আর Wb হলো ফ্লাক্স Φ-এর একক।)'
      },
      {
        q: 'A long straight wire carries 20 A DC. The magnetic field intensity H at a radial distance of 5 cm is:',
        options: ['63.66 A/m', '127.32 A/m', '31.83 A/m', '100 A/m'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Formula: H = [[I|2π r]]\nI = 20 A, r = 0.05 m\nH = [[20|2π × 0.05]] = [[200|π]] = ==63.66 A/m=='
      },
      {
        q: 'Inside a long tightly wound solenoid with n turns per meter carrying current I, the magnetic field intensity H at the center is:',
        options: ['n I', 'n I / 2', 'μ₀ n I', 'n I / (2π)'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Ampère’s Law দিয়ে দীর্ঘ সোলেনয়েডের ভেতরে সুষম ক্ষেত্র:\nH = ==n I== (প্রান্তে [[n I|2]] এবং B = μ₀ n I)'
      },
      {
        q: 'For a coaxial cable carrying +I on the inner conductor (radius a) and −I on the outer shield (inner radius b, outer radius c), the magnetic field H for r > c is:',
        options: ['Zero', 'I / (2πr)', 'I / (2πc)', 'I r / (2πa²)'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'r > c হলে Amperian লুপের ভেতর আবদ্ধ মোট কারেন্ট:\nI_enc = +I − I = 0 ⇒ ∮ H · dl = 0 ⇒ H = ==Zero=='
      },
      {
        q: 'Which Maxwell’s equation proves mathematically that magnetic monopoles do NOT exist?',
        options: ['∇ · B = 0', '∇ · D = ρ_v', '∇ × E = −∂B/∂t', '∇ × H = J + ∂D/∂t'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Gauss’s law for magnetism: **∇ · B = 0** (∮ B · dS = 0)\nএর অর্থ কোনো বদ্ধ পৃষ্ঠ থেকে নিট চৌম্বক ফ্লাক্স বের হয় না — একক চৌম্বক মেরুর অস্তিত্ব নেই! উত্তর: ∇ · B = ==0=='
      },
      {
        q: 'The magnetic vector potential A is related to the magnetic flux density B by:',
        options: ['B = ∇ × A', 'B = −∇ A', 'B = ∇ · A', 'A = ∇ × B'],
        ans: 0,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'যেহেতু যেকোনো ভেক্টরের curl-এর divergence শূন্য [∇·(∇ × A) = 0] এবং ∇·B = 0,\nতাই **B = ==∇ × A==**'
      },
      {
        q: 'A charge q enters a uniform magnetic field B with velocity v perpendicular to B. The work done by the magnetic force is:',
        options: ['Zero', 'q v B d', '(1/2) m v²', 'q v² B'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Lorentz magnetic force F_m = q (v × B) সর্বদা বেগ v-এর লম্ব।\n∴ Power P = F_m · v = 0 ⇒ Work done = ==Zero=='
      },
      {
        q: 'Two parallel conductors separated by 1 m carry currents in opposite directions. The force between them is:',
        options: ['Repulsive', 'Attractive', 'Zero', 'Tangential'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'সমান্তরাল তারে একই দিকে প্রবাহ ⇒ আকর্ষণ;\nবিপরীত দিকে প্রবাহ ⇒ ==Repulsive== (বিকর্ষণ বল, F/l = [[μ₀ I_1 I_2|2π d]])'
      },
      {
        q: 'Two parallel wires 20 cm apart carry 10 A each in the same direction. The force per meter length is:',
        options: ['1 × 10⁻⁴ N/m', '2 × 10⁻⁴ N/m', '5 × 10⁻⁵ N/m', '4 × 10⁻⁴ N/m'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula: [[F|l]] = [[μ₀ I_1 I_2|2π d]]\n= [[2 × 10⁻⁷ × 10 × 10|0.20]] = [[2 × 10⁻⁵|0.20]] = ==1 × 10⁻⁴ N/m== (attractive)'
      },
      {
        q: 'A current loop of magnetic moment m = 0.5 A·m² lies with its PLANE parallel to a uniform field B = 0.4 T. The torque on the loop is:',
        options: ['0.20 N·m', '0 N·m', '0.10 N·m', '0.40 N·m'],
        ans: 0,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'কয়েলের তল B-এর সমান্তরাল ⇒ অভিলম্ব B-এর সাথে θ = 90° কোণে!\nT = m B sin 90° = 0.5 × 0.4 × 1 = ==0.20 N·m== (সর্বোচ্চ টর্ক!)'
      },
      {
        q: 'For a ferromagnetic material like silicon steel, relative permeability μ_r is:',
        options: ['Much greater than 1 (10³–10⁵)', 'Slightly less than 1', 'Slightly greater than 1', 'Exactly equal to 1'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Diamagnetic: μ_r < 1; Paramagnetic: μ_r ≈ 1⁺;\nFerromagnetic: μ_r ==Much greater than 1 (10³–10⁵)=='
      },
      {
        q: 'At the boundary between two magnetic media with surface current density K = 0, which pair is always continuous?',
        options: ['B_n and H_t', 'H_n and B_t', 'B_n and B_t', 'H_n and H_t'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Maxwell’s boundary conditions (K = 0):\nB_n1 = B_n2 এবং H_t1 = H_t2 ⇒ ==B_n and H_t== সর্বদা অবিচ্ছিন্ন।'
      },
      {
        q: 'At a current-free interface between air (μ_r1 = 1) and iron (μ_r2 = 100), if a magnetic field line enters iron at θ_2 = 85° from normal, the angle θ_1 in air is given by:',
        options: ['tan θ_1 = (1/100) tan 85° ≈ 6.5°', 'tan θ_1 = 100 tan 85°', 'sin θ_1 = (1/100) sin 85°', 'θ_1 = 85°'],
        ans: 0,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'Refraction law: [[tan θ_1|tan θ_2]] = [[μ_r1|μ_r2]] = [[1|100]]\n∴ tan θ_1 = [[tan 85°|100]] = [[11.43|100]] = 0.1143 ⇒ θ_1 ≈ ==6.5°=='
      },
      {
        q: 'The magnetic energy density w_m in a linear medium of permeability μ is:',
        options: ['(1/2) μ H²', 'μ H²', '(1/2) B² μ', '(1/2) H² / μ'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Formula: w_m = [[1|2]] B · H = ==[[1|2]] μ H²== = [[B²|2 μ]] (J/m³)'
      },
      {
        q: 'If the magnetic flux through a 100-turn coil changes uniformly from 0.2 mWb to 0.6 mWb in 4 ms, the magnitude of induced EMF is:',
        options: ['10 V', '1 V', '100 V', '4 V'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Faraday’s Law: ∣e∣ = N [[ΔΦ|Δt]]\n= 100 × [[(0.6 − 0.2) × 10⁻³|4 × 10⁻³]] = 100 × 0.1 = ==10 V=='
      },
      {
        q: 'A conductor of length 0.4 m moves at 5 m/s perpendicular to a 0.5 T magnetic field. The motional EMF induced is:',
        options: ['1.0 V', '2.0 V', '0.5 V', '4.0 V'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Formula: e_m = B l v sin 90°\n= 0.5 × 0.4 × 5 = ==1.0 V=='
      },
      {
        q: 'Why did Maxwell introduce the displacement current term ∂D/∂t in Ampère’s law?',
        options: ['To satisfy the continuity equation (charge conservation)', 'To eliminate magnetic monopoles', 'To model eddy current losses', 'To account for conductor resistance'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: '∇·(∇×H) = 0 কিন্তু সময়-পরিবর্তনশীল ক্ষেত্রে ∇·J = −[[∂ρ_v|∂t]] ≠ 0।\nতাই ==continuity equation== রক্ষার্থে ∇×H = J + [[∂D|∂t]] প্রবর্তন করেন।'
      },
      {
        q: 'In a medium with conductivity σ = 4 S/m and ε_r = 81 at angular frequency ω = 10⁸ rad/s, the ratio ∣J_c∣/∣J_d∣ is approximately:',
        options: ['55.8 (Good Conductor)', '0.018 (Good Dielectric)', '1.0 (Quasi-conductor)', '5580'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'ω ε = 10⁸ × 81 × 8.854 × 10⁻¹² = 0.07172 S/m\n[[∣J_c∣|∣J_d∣]] = [[σ|ω ε]] = [[4|0.07172]] = ==55.8== (≫ 1 ⇒ Good Conductor!)'
      },
      {
        q: 'The differential form of Faraday’s law in a time-varying electromagnetic field is:',
        options: ['∇ × E = −∂B/∂t', '∇ × E = ∂B/∂t', '∇ × E = 0', '∇ · E = −∂B/∂t'],
        ans: 0,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'Stokes’ Theorem অনুযায়ী ∮ E·dl = −∫ [[∂B|∂t]]·dS থেকে সরাসরি পাওয়া যায়:\n∇ × E = ==−[[∂B|∂t]]=='
      },
      {
        q: 'The negative sign in Faraday’s law e = −N (dΦ/dt) represents:',
        options: ['Lenz’s Law (conservation of energy)', 'Biot-Savart Law', 'Ampère’s Law', 'Gauss’s Law'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'ঋণাত্মক চিহ্নটি ==Lenz’s Law== নির্দেশ করে — আবিষ্ট EMF তার উৎপত্তির কারণ (ফ্লাক্স পরিবর্তন)-কে বাধা দেয়, যা শক্তি সংরক্ষণশীলতা নিশ্চিত করে।'
      }
    ],
    written: [
      {
        q: 'State and write all four Maxwell’s equations in both differential and integral forms for time-varying electromagnetic fields. Starting from the continuity equation, derive why Maxwell introduced the displacement current density J_d = ∂D/∂t, and explain physically how current flows through a capacitor dielectric.',
        marks: 15,
        framework: '১) ৪টি সমীকরণের টেবিল (Differential + Integral + Name) → ২) ∇·(∇×H) = 0 বনাম Continuity eq. → ৩) J_d = ∂D/∂t ডেরিভেশন → ৪) ক্যাপাসিটরে I_d = I_c প্রমাণ',
        modelAnswer: `Step 1 (Maxwell’s 4 Equations — Time-Varying Fields):
1. Gauss’s Law (Electric):
   Differential: ∇ · D = ρ_v   |   Integral: ∮ D · dS = Q_enc
2. Gauss’s Law (Magnetic):
   Differential: ∇ · B = 0   |   Integral: ∮ B · dS = 0
3. Faraday’s Law:
   Differential: ∇ × E = −[[∂B|∂t]]   |   Integral: ∮ E · dl = −[[dΦ|dt]]
4. Ampère-Maxwell Law:
   Differential: ∇ × H = J + [[∂D|∂t]]   |   Integral: ∮ H · dl = I_c + ∫ [[∂D|∂t]] · dS
(Constitutive relations: D = ε E, B = μ H, J = σ E)

Step 2 (Derivation of Displacement Current J_d):
Static Ampère’s law হলো ∇ × H = J। উভয় পাশে Divergence নিলে ভেক্টর অভেদ অনুযায়ী:
∇ · (∇ × H) = 0 ⇒ ∇ · J = 0
কিন্তু সময়-পরিবর্তনশীল ক্ষেত্রে চার্জ সংরক্ষণশীলতা (Continuity Equation) বলে:
∇ · J = −[[∂ρ_v|∂t]] ≠ 0  (অসঙ্গতি!)
Gauss’s law (ρ_v = ∇ · D) বসালে:
∇ · J = −[[∂|∂t]] (∇ · D) ⇒ ∇ · (J + [[∂D|∂t]]) = 0
∴ J-এর স্থলে (J + J_d) বসাতে হবে, যেখানে **J_d = [[∂D|∂t]]** (Displacement Current Density)।
Result: ∇ × H = J + [[∂D|∂t]] ✓

Step 3 (Physical Explanation in Capacitor):
একটি সমান্তরাল-পাত ক্যাপাসিটরে (A, d, ε) AC ভোল্টেজ V(t) দিলে পরিবাহী তারে I_c = C [[dV|dt]] প্রবাহিত হয়। প্লেটের মধ্যবর্তী ডাইইলেকট্রিকে মুক্ত ইলেকট্রন না থাকায় J_c = 0, কিন্তু সময়-পরিবর্তনশীল তড়িৎক্ষেত্র E(t) = V(t)/d বিদ্যমান।
I_d = ∫_S [[∂D|∂t]] · dS = A ε [[d|dt]] ([[V(t)|d]]) = ([[ε A|d]]) [[dV|dt]] = C [[dV|dt]] = ==I_c==
অতএব ক্যাপাসিটরের ভেতর দিয়ে পরিবর্তনশীল ইলেকট্রিক ফ্লাক্সের মাধ্যমে কারেন্ট অবিচ্ছিন্ন থাকে!`
      },
      {
        q: 'Apply Ampère’s Circuital Law to derive the magnetic field intensity H in all four regions of an infinitely long coaxial cable (inner radius a, outer inner radius b, outer radius c, carrying +I and −I). Also derive the external self-inductance per unit length L_ext′ and compute it for a = 1 mm, b = 4 mm in air.',
        marks: 15,
        diagram: 'fig-em-electro-mag',
        framework: '১) প্রতিসাম্য ও Amperian loop → ২) ৪টি অঞ্চলে H ডেরিভেশন (0≤r≤a, a≤r≤b, b≤r≤c, r≥c) → ৩) L_ext′ = (μ₀/2π) ln(b/a) → ৪) সংখ্যাত্মক মান',
        modelAnswer: `Step 1 (Symmetry & Amperian Loop):
অসীম দীর্ঘ কোএক্সিয়াল কেবলের অক্ষ z বরাবর থাকলে নলাকার প্রতিসাম্য (Cylindrical Symmetry) অনুযায়ী H = H_φ a_φ। r ব্যাসার্ধের বৃত্তাকার Amperian লুপে:
∮ H · dl = H_φ (2π r) = I_enc

Step 2 (Four Regions):
(i) Inside inner conductor (0 ≤ r ≤ a):
Uniform current density J_1 = [[I|π a²]] ⇒ I_enc = J_1 (π r²) = I [[r²|a²]]
∴ H_φ = ==[[I r|2π a²]]== (A/m)

(ii) Dielectric space (a ≤ r ≤ b):
I_enc = +I
∴ H_φ = ==[[I|2π r]]== (A/m)

(iii) Inside outer conductor (b ≤ r ≤ c):
Current density J_2 = [[−I|π(c² − b²)]]
I_enc = I − I [[r² − b²|c² − b²]] = I [[c² − r²|c² − b²]]
∴ H_φ = ==[[I|2π r]] [[c² − r²|c² − b²]]== (A/m)

(iv) Outside cable (r ≥ c):
I_enc = +I − I = 0 ⇒ H_φ = ==0== (সম্পূর্ণ শিল্ডেড!)

Step 3 (External Inductance per Unit Length L_ext′):
l দৈর্ঘ্যে ডাইইলেকট্রিক অঞ্চল (a ≤ r ≤ b)-এর ফ্লাক্স:
Φ = ∫_a^b B_φ l dr = ∫_a^b [[μ₀ I|2π r]] l dr = [[μ₀ I l|2π]] ln([[b|a]])
∴ L_ext′ = [[Φ|I l]] = ==[[μ₀|2π]] ln([[b|a]])== H/m

Step 4 (Numerical Calculation: a = 1 mm, b = 4 mm):
L_ext′ = [[4π × 10⁻⁷|2π]] ln([[4|1]]) = 2 × 10⁻⁷ × 1.3863 = ==0.2773 μH/m== (277.3 nH/m)

Answer: L_ext′ = ==0.2773 μH/m==`
      },
      {
        q: 'Distinguish clearly between Transformer EMF and Motional EMF using Faraday’s Law. A metal rod of length l = 0.6 m moves along two parallel conducting rails (closed by a 4 Ω resistor) at constant velocity v = 8 m/s perpendicular to a uniform magnetic field B = 0.5 T. Calculate (a) induced motional EMF, (b) induced current, (c) magnetic braking force required to maintain constant velocity, and (d) verify mechanical power equals electrical power.',
        marks: 10,
        framework: '১) Transformer vs Motional EMF সংজ্ঞা ও সূত্র → ২) e = Blv → ৩) I = e/R → ৪) F = BIl → ৫) P_mech = Fv বনাম P_elec = I²R যাচাই',
        modelAnswer: `Step 1 (Transformer EMF vs Motional EMF):
Faraday’s Law-এর পূর্ণাঙ্গ রূপ:
e_total = −∫_S [[∂B|∂t]] · dS + ∮ (v × B) · dl
• **Transformer EMF**: লুপ স্থির (v = 0), কিন্তু B সময়ের সাথে পরিবর্তিত হয় (∂B/∂t ≠ 0)। উদাহরণ: ট্রান্সফরমার।
• **Motional EMF**: ক্ষেত্র B স্থির (∂B/∂t = 0), কিন্তু পরিবাহী v বেগে চলে। উদাহরণ: DC জেনারেটর।

Given Data: l = 0.6 m, R = 4 Ω, v = 8 m/s, B = 0.5 T

Step 2 (Induced Motional EMF):
e = B l v = 0.5 × 0.6 × 8 = ==2.40 V==

Step 3 (Induced Current):
I = [[e|R]] = [[2.40|4]] = ==0.60 A==

Step 4 (Magnetic Braking Force):
Lenz’s law অনুসারে পরিবাহীর ওপর গতির বিপরীতে বল কাজ করে:
F_mag = B I l = 0.5 × 0.60 × 0.6 = ==0.18 N==
তাই ধ্রুব বেগ বজায় রাখতে বাহ্যিক বল F_ext = 0.18 N প্রয়োগ করতে হবে।

Step 5 (Power Conservation Check):
Mechanical Power Input: P_mech = F_ext × v = 0.18 × 8 = ==1.44 W==
Electrical Power Dissipated: P_elec = I² R = (0.60)² × 4 = 0.36 × 4 = ==1.44 W==
∴ P_mech = P_elec = 1.44 W (শক্তি সংরক্ষণশীলতা প্রমাণিত ✓)`
      },
      {
        q: 'Derive the magnetic boundary conditions B_n1 = B_n2 and (H_1 − H_2) × a_n12 = K at the interface of two media of permeabilities μ_1 and μ_2. If region 1 (y > 0, μ_r1 = 2) has B_1 = 3 a_x + 4 a_y mT and a surface current K = 500 a_z A/m flows at y = 0, determine H_2 and B_2 in region 2 (y < 0, μ_r2 = 6).',
        marks: 15,
        framework: '১) Pillbox → B_n1 = B_n2 → ২) Rectangular Amperian loop → (H_1−H_2)×a_n12 = K → ৩) Vector cross-product সাইন চেক → ৪) H_2 ও B_2 নির্ণয়',
        modelAnswer: `Step 1 (Normal Boundary Condition):
বিভেদতলকে ঘিরে অতি ক্ষুদ্র উচ্চতা Δh → 0 বিশিষ্ট একটি পিলবক্সে Gauss’s law (∮ B · dS = 0) প্রয়োগ করলে পাশের তলগুলোর ফ্লাক্স শূন্য হয়:
B_n1 ΔS − B_n2 ΔS = 0 ⇒ **B_n1 = B_n2**

Step 2 (Tangential Boundary Condition):
বিভেদতলকে ঘিরে Δw দৈর্ঘ্য ও Δh → 0 প্রস্থের আয়তাকার Amperian লুপে Ampère’s law (∮ H · dl = I_enc) প্রয়োগ করলে:
(H_t1 − H_t2) Δw = K_n Δw ⇒ **H_t1 − H_t2 = K_n**
ভেক্টর রূপে (a_n12 = Region 2 থেকে Region 1 অভিমুখী অভিলম্ব):
**(H_1 − H_2) × a_n12 = K**  (বা H_t1 − H_t2 = a_n12 × K)

Step 3 (Numerical Solution):
Given Data:
Region 1 (y > 0): μ_r1 = 2, B_1 = (3 a_x + 4 a_y) mT
Region 2 (y < 0): μ_r2 = 6, K = 500 a_z A/m
Normal from Region 2 to Region 1: a_n12 = +a_y

Normal component:
B_n2 = B_n1 = 4 a_y mT
H_n2 = [[B_n2|μ_r2 μ₀]] = [[4 × 10⁻³|6 × 4π × 10⁻⁷]] = ==530.52 A/m== (a_y দিক)

Tangential component in Region 1:
H_t1 = [[B_t1|μ_r1 μ₀]] = [[3 × 10⁻³|2 × 4π × 10⁻⁷]] a_x = 1193.66 a_x A/m

Apply (H_1 − H_2) × a_y = K = 500 a_z:
যেহেতু a_x × a_y = +a_z, তাই:
(H_x1 − H_x2) a_z = 500 a_z ⇒ H_x2 = 1193.66 − 500 = ==693.66 A/m==

Step 4 (Final Vectors H_2 & B_2):
H_2 = ==(693.66 a_x + 530.52 a_y) A/m==
B_x2 = μ_r2 μ₀ H_x2 = 6 × 4π × 10⁻⁷ × 693.66 = 5.230 mT
B_2 = ==(5.23 a_x + 4.00 a_y) mT==

Answer: H_2 = ==(693.66 a_x + 530.52 a_y) A/m==, B_2 = ==(5.23 a_x + 4.00 a_y) mT==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: EM Wave Propagation, Skin Depth, Poynting Vector, RF Transmission Lines & Waveguides
  // =========================================================================
  {
    id: 'eee-ms-ch6-em-waves-rf-lines',
    title: 'Chapter 6: EM Wave Propagation, Skin Depth, Poynting Vector, RF Transmission Lines & Waveguides',
    textbook: 'Matthew N.O. Sadiku (Ch. 10–12) • David M. Pozar (Microwave Engineering) • David K. Cheng • BCS Technical EEE 200 Written & BUET / BTCL / PGCB AE',
    basicsBn: 'Maxwell’s equations একত্রিত করলে তড়িৎ ও চৌম্বকক্ষেত্রের জন্য Helmholtz Wave Equation পাওয়া যায় — যা প্রমাণ করে আলো, রেডিও, মাইক্রোওয়েভ ও অপটিক্যাল সিগন্যাল সবই অনুপ্রস্থ তড়িৎচৌম্বক তরঙ্গ (Transverse Electromagnetic / TEM Wave), যেখানে **E ⊥ H ⊥ k**। এই অধ্যায়ে আমরা শিখব কীভাবে EM তরঙ্গ শূন্যস্থান, Lossless/Lossy ডাইইলেকট্রিক ও Good Conductor-এর ভেতর দিয়ে চলে (Skin Depth δ = 1/√(πfμσ), Intrinsic Impedance η₀ = 120π ≈ 377 Ω, Poynting Vector P = E × H), কীভাবে বিভেদতলে প্রতিফলিত ও প্রতিসরিত হয় (Γ, τ ও Brewster Angle), এবং কীভাবে RF Transmission Line (Z₀, Γ, VSWR, Quarter-Wave Transformer Z_q = √(Z₀Z_L), Smith Chart) ও Rectangular Waveguide (TE₁₀ Cutoff f_c = c/(2a)) কাজ করে। BCS Technical EEE 200 Written এবং BUET, BTCL, CAAB, PGCB ও BPDB AE পরীক্ষায় VSWR/Γ/Z_q, Skin Depth, Poynting power ও TE₁₀ cutoff সবচেয়ে বেশি আসে।',
    sections: [
      {
        heading: 'EM Wave Equation, Uniform Plane Waves & Propagation Constant (γ = α + jβ)',
        body: 'উৎসমুক্ত মাধ্যমে (ρ_v = 0) Phasor রূপে Maxwell-এর কার্ল সমীকরণদ্বয় (**∇ × E = −jωμ H**, **∇ × H = (σ + jωε) E**) একত্রিত করলে Vector Helmholtz Equation পাওয়া যায়: **∇² E − γ² E = 0**।',
        diagram: 'fig-em-maxwell-wave',
        bullets: [
          'Propagation Constant (γ): **γ = α + jβ = √[jωμ (σ + jωε)]** (m⁻¹)। এখানে **α** = Attenuation Constant (Np/m; 1 Np = 8.686 dB) এবং **β** = Phase Constant (rad/m; β = [[2π|λ]])।',
          'Uniform Plane Wave (+z অভিমুখী): **E(z,t) = E_0 e^(−αz) cos(ωt − βz) a_x** এবং **H(z,t) = [[E_0|∣η∣]] e^(−αz) cos(ωt − βz − θ_η) a_y**। এখানে **E**, **H** এবং প্রোপাগেশন দিক **k (a_z)** সর্বদা পরস্পর লম্ব (**TEM wave**)!',
          'Phase Velocity ও Wavelength: **v_p = [[ω|β]] = λ f**। শূন্যস্থানে v_p = c = [[1|√(μ₀ ε₀)]] ≈ 3 × 10⁸ m/s; আর লসলেস ডাইইলেকট্রিকে **v_p = [[1|√(μ ε)]] = [[c|√(μ_r ε_r)]]**।',
          'Intrinsic Impedance (η): E ও H-এর অনুপাত **η = [[E|H]] = √([[jωμ|σ + jωε]])** (Ω)। শূন্যস্থানে বিশুদ্ধ বাস্তব **η₀ = √([[μ₀|ε₀]]) = 120π ≈ 376.99 ≈ 377 Ω** (E এবং H একই ফেজে থাকে!)।',
          'Loss Tangent (tan δ): **tan δ = [[∣J_c∣|∣J_d∣]] = [[σ|ω ε]]**। Lossless মাধ্যম (σ = 0): tan δ = 0, α = 0, β = ω√(με)। Low-loss ডাইইলেকট্রিক (σ ≪ ωε): α ≈ [[σ|2]]√([[μ|ε]]), β ≈ ω√(με), η ≈ √([[μ|ε]])।',
          'Good Conductor (σ ≫ ωε): **α = β ≈ √(π f μ σ)** এবং **η = (1 + j) [[1|σ δ]] = √([[ω μ|σ]]) ∠45°**! অর্থাৎ সুপরিবাহীতে **E, H অপেক্ষা 45° অগ্রগামী (leads by 45°)** থাকে।'
        ]
      },
      {
        heading: 'Skin Depth (δ), Surface Resistance, Poynting Vector & Polarization',
        body: 'উচ্চ ফ্রিকোয়েন্সিতে কারেন্ট ও EM তরঙ্গ পরিবাহীর গভীরে ঢুকতে পারে না — পৃষ্ঠের অতি ক্ষুদ্র স্তরে সীমাবদ্ধ থাকে। এটিই Skin Effect। অন্যদিকে Poynting Theorem তরঙ্গের শক্তি প্রবাহের হার (W/m²) নির্দেশ করে।',
        bullets: [
          'Skin Depth (δ): যে গভীরতায় তরঙ্গের অ্যামপ্লিটিউড পৃষ্ঠের মানের **1/e ≈ 0.368 (36.8%)**-এ নেমে আসে — **δ = [[1|α]] = [[1|√(π f μ σ)]]** (m)। ফ্রিকোয়েন্সি যত বাড়ে, δ তত কমে (তামায় 50 Hz-এ 9.35 mm, 1 MHz-এ 66 μm, 10 GHz-এ মাত্র 0.66 μm!)।',
          'AC Surface Resistance (R_s): উচ্চ ফ্রিকোয়েন্সিতে পরিবাহীর কার্যকর পুরুত্ব δ ধরা হয়; তাই প্রতি বর্গক্ষেত্রে (Ω/sq) রোধ **R_s = [[1|σ δ]] = √([[π f μ|σ]])** (অর্থাৎ R_AC ∝ √f!)।',
          'Poynting Vector (P): তাৎক্ষণিক শক্তি প্রবাহ ঘনত্ব **P = E × H** (W/m²)। Time-Average Poynting Vector (গড় পাওয়ার ডেনসিটি): **P_avg = [[1|2]] Re(E × H*)**।',
          'লসলেস মাধ্যমে P_avg: **P_avg = [[E_0²|2 η]] a_k = [[1|2]] η H_0² a_k** (W/m²)। লসি মাধ্যমে এটি e^(−2αz) হারে দ্রুত ক্ষয় হয় (পাওয়ার বর্গের সমানুপাতিক বলে সূচকে −2αz!)।',
          'Polarization (মেরুকরণ): সময়ের সাথে **E** ভেক্টরের শীর্ষবিন্দু যে জ্যামিতিক পথ আঁকে তা-ই পোলারাইজেশন — (১) **Linear** (E_x, E_y এর ফেজ পার্থক্য 0° বা 180°), (২) **Circular** (∣E_x∣ = ∣E_y∣ এবং ফেজ পার্থক্য ±90°), (৩) **Elliptical** (বাকি সব ক্ষেত্রে)।',
          'হাত-নিয়ম (RHCP / LHCP): IEEE নিয়ম অনুযায়ী +z দিকে চলমান তরঙ্গের ক্ষেত্রে বৃদ্ধাঙ্গুলি +z-এ রাখলে আঙুল যেদিকে ঘোরে সেদিকে E ঘুরলে Right-Hand Circular Polarization (RHCP)। স্যাটেলাইট ও GPS-এ Faraday rotation এড়াতে Circular Polarization ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Normal & Oblique Incidence: Reflection (Γ), Transmission (τ), TIR & Brewster Angle',
        body: 'যখন একটি EM তরঙ্গ একটি মাধ্যম (η_1, ε_1) থেকে অন্য মাধ্যমে (η_2, ε_2) প্রবেশ করে, তখন ইম্পিডেন্স অমিলের কারণে কিছু অংশ প্রতিফলিত (Reflected) ও বাকি অংশ প্রতিসরিত (Transmitted) হয়।',
        bullets: [
          'Normal Incidence (লম্ব আপতন): Reflection coefficient **Γ = [[E_r0|E_i0]] = [[η_2 − η_1|η_2 + η_1]]** এবং Transmission coefficient **τ = [[E_t0|E_i0]] = [[2 η_2|η_2 + η_1]] = 1 + Γ**।',
          'পাওয়ার ভারসাম্য (Lossless): প্রতিফলিত পাওয়ার অনুপাত R = ∣Γ∣² এবং প্রতিসরিত পাওয়ার অনুপাত T = [[η_1|η_2]] ∣τ∣² = **1 − ∣Γ∣²**। PEC (Perfect Conductor, η_2 = 0)-তে আপতিত হলে **Γ = −1, τ = 0** (সম্পূর্ণ প্রতিফলন ও Standing Wave তৈরি হয়; প্রথম নাল থেকে λ/4 দূরত্বে E সর্বোচ্চ!)।',
          'Snell’s Law (তির্যক আপতন): θ_r = θ_i এবং **n_1 sin θ_i = n_2 sin θ_t**, যেখানে প্রতিসরাঙ্ক n = √(μ_r ε_r)।',
          'Total Internal Reflection (TIR): ঘনতর মাধ্যম (n_1 > n_2) থেকে হালকা মাধ্যমে যাওয়ার সময় আপতন কোণ Critical Angle **θ_c = sin⁻¹([[n_2|n_1]])**-এর চেয়ে বড় হলে 100% প্রতিফলন ঘটে (Optical Fiber-এর মূলনীতি!)।',
          'Brewster Angle (Polarizing Angle θ_B): অ-চৌম্বকীয় মাধ্যমে (μ_1 = μ_2) সমান্তরাল পোলারাইজড (TM/Parallel) তরঙ্গের জন্য এমন একটি বিশেষ কোণ আছে যেখানে প্রতিফলন **শূন্য (Γ_∥ = 0)** হয়: **tan θ_B = √([[ε_2|ε_1]]) = [[n_2|n_1]]**। (Perpendicular/TE তরঙ্গের জন্য কোনো Brewster angle নেই!)।',
          'θ_B-এর বৈশিষ্ট্য: Brewster কোণে প্রতিফলিত ও প্রতিসরিত রশ্মি পরস্পর লম্ব (**θ_B + θ_t = 90°**)। লেজার উইন্ডো ও অ্যান্টি-গ্লেয়ার গ্লাসে এই নীতি ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'RF Transmission Lines: Telegrapher’s Equations, Z₀, Γ, VSWR & Return Loss',
        body: 'যেখানে তারের দৈর্ঘ্য সিগন্যালের তরঙ্গদৈর্ঘ্যের (λ) তুলনায় নগণ্য নয় (সাধারণত l ≥ λ/10 বা λ/20), সেখানে সাধারণ KVL/KCL কাজ করে না — Distributed R, L, G, C মডেল (Transmission Line Theory) ব্যবহার করতে হয়।',
        diagram: 'fig-em-txline-smith',
        bullets: [
          'Telegrapher’s Parameters: সাধারণ লসি লাইনে **Z₀ = √([[R + jωL|G + jωC]])** এবং **γ = √[(R + jωL)(G + jωC)]**। **Lossless লাইনে (R = G = 0):** **Z₀ = √([[L|C]])** (বিশুদ্ধ বাস্তব Ω!), α = 0, β = ω√(LC) = [[2π|λ]], v_p = [[1|√(LC)]]।',
          'Heaviside Distortionless Line শর্ত: **[[R|L]] = [[G|C]]** হলে α = √(RG) (ফ্রিকোয়েন্সি-নিরপেক্ষ!) এবং v_p = 1/√(LC) (ধ্রুব) ⇒ সিগন্যালে কোনো Phase/Attenuation Distortion হয় না!',
          'Voltage Reflection Coefficient (লোডে): **Γ_L = [[V⁻|V⁺]] = [[Z_L − Z₀|Z_L + Z₀]]** (সর্বদা ∣Γ∣ ≤ 1)। Matched load (Z_L = Z₀) ⇒ Γ = 0; Short circuit (Z_L = 0) ⇒ Γ = −1; Open circuit (Z_L = ∞) ⇒ Γ = +1।',
          'VSWR (Voltage Standing Wave Ratio): **S = VSWR = [[V_max|V_min]] = [[1 + ∣Γ∣|1 − ∣Γ∣]]** এবং উল্টোটি **∣Γ∣ = [[S − 1|S + 1]]**। রেঞ্জ সর্বদা **1 ≤ VSWR ≤ ∞** (Matched = 1, Open/Short = ∞)।',
          'Return Loss (RL) ও Mismatch Loss (ML): **RL = −20 log₁₀(∣Γ∣)** dB (RL যত বেশি, ম্যাচিং তত ভালো!)। প্রতিফলিত পাওয়ার = ∣Γ∣² P_inc, সরবরাহকৃত পাওয়ার = (1 − ∣Γ∣²) P_inc, তাই **ML = −10 log₁₀(1 − ∣Γ∣²)** dB।',
          'লোডের কাছ থেকে l দূরত্বে ইনপুট ইম্পিডেন্স (Lossless): **Z_in(l) = Z₀ [[Z_L + j Z₀ tan(βl)|Z₀ + j Z_L tan(βl)]]**। (Power line-এ ABCD, আর RF-এ Z_in একই হাইপারবোলিক/ট্যান সূত্র!)'
        ]
      },
      {
        heading: 'Special RF Line Lengths, Quarter-Wave Transformer & Smith Chart Essentials',
        body: 'নির্দিষ্ট দৈর্ঘ্যের লসলেস লাইন (λ/4, λ/2) ও Smith Chart দিয়ে জটিল ইম্পিডেন্স ম্যাচিং জটিল গণনা ছাড়াই চোখের পলকে করা যায়।',
        bullets: [
          'Quarter-Wave Line (l = λ/4, βl = π/2): **Z_in = [[Z₀²|Z_L]]** (Impedance Inverter!)। Short-circuited λ/4 stub = **Open Circuit (∞)**; Open-circuited λ/4 stub = **Short Circuit (0)**! (RF চোক/বাইপাস ফিল্টারে ব্যবহৃত)।',
          'Half-Wave Line (l = λ/2, βl = π): **Z_in = Z_L** (Impedance Repeater — প্রতি λ/2 দূরত্বে একই ইম্পিডেন্স ফিরে আসে!)।',
          'Short & Open Stub Reactance: Short stub: **Z_in = j Z₀ tan(βl)** (l < λ/4 ⇒ Inductive; λ/4 < l < λ/2 ⇒ Capacitive)। Open stub: **Z_in = −j Z₀ cot(βl)** (l < λ/4 ⇒ Capacitive)।',
          'Quarter-Wave Impedance Transformer: বাস্তব লোড Z_L-কে Z₀ লাইনে ম্যাচ করতে λ/4 দৈর্ঘ্যের একটি লাইন যুক্ত করা হয় যার বৈশিষ্ট্য ইম্পিডেন্স **Z_q = √(Z₀ Z_L)**। এটি ন্যারো-ব্যান্ড ম্যাচিং (নির্দিষ্ট ফ্রিকোয়েন্সিতে Γ = 0)।',
          'Smith Chart (মৌলিক নিয়মাবলি): এটি Γ-plane-এর ওপর অঙ্কিত normalized impedance **z = Z/Z₀ = r + jx** চার্ট। কেন্দ্র = **Matched load (1 + j0, Γ = 0, VSWR = 1)**; বাম প্রান্ত = **Short (0, Γ = −1)**; ডান প্রান্ত = **Open (∞, Γ = +1)**।',
          'Smith Chart ঘূর্ণন ও চক্র: ঘড়ির কাঁটার দিকে (Clockwise) ঘুরলে **Toward Generator (WTG)**; বিপরীতে **Toward Load**। একটি পূর্ণ 360° ঘূর্ণন = **λ/2** (180° ঘূর্ণন = λ/4 ⇒ Z থেকে Y অ্যাডমিটেন্সে যেতে 180° ঘুরতে হয়!)। ধ্রুব ∣Γ∣ বৃত্তের ডান প্রান্তে রিয়েল অক্ষের ছেদবিন্দুই সরাসরি **VSWR**!'
        ]
      },
      {
        heading: 'Rectangular Waveguides: TE_mn, TM_mn Modes, TE₁₀ Cutoff & Group/Phase Velocity',
        body: 'গিগাহার্জ (GHz) মাইক্রোওয়েভ ফ্রিকোয়েন্সিতে কোএক্সিয়াল কেবলের ডাইইলেকট্রিক ও কন্ডাক্টর লস খুব বেড়ে যায়। তাই ভেতরে ফাঁপা ধাতব নল (Rectangular Waveguide, প্রস্থ a > উচ্চতা b) ব্যবহৃত হয় — এটি একটি **High-Pass Filter** যার নিচে কোনো তরঙ্গ চলে না!',
        bullets: [
          'TEM মোড অসম্ভব: একক ফাঁপা পরিবাহীর ভেতরে TEM (E_z = H_z = 0) তরঙ্গ চলতে পারে না (কেবল দুটি পৃথক পরিবাহী থাকলেই TEM সম্ভব)। তাই Waveguide-এ কেবল **TE (Transverse Electric, E_z = 0)** এবং **TM (Transverse Magnetic, H_z = 0)** মোড চলে।',
          'Cutoff Frequency (f_c,mn): মাত্রা a × b (a > b) ও অভ্যন্তরীণ মাধ্যমে বেগ u = c/√(μ_r ε_r) হলে: **f_c,mn = [[u|2]] √([[m|a]]² + [[n|b]]²)**। (TE-তে m, n ≥ 0 কিন্তু উভয়ই 0 নয়; TM-তে m ≥ 1, n ≥ 1 — তাই TM₁₀ বা TM₀₁ অসম্ভব!)।',
          'Dominant Mode (TE₁₀): যে মোডের cutoff frequency সর্বনিম্ন, তা-ই Dominant Mode। যেহেতু a > b, তাই **TE₁₀** (m=1, n=0): **f_c,10 = [[c|2 a]]** (এয়ার-ফিল্ড) এবং **λ_c = 2 a**! (WR-90 X-band: a = 2.286 cm ⇒ f_c = 6.56 GHz)।',
          'Propagation ও Guide Wavelength (f > f_c): f < f_c হলে তরঙ্গ ক্ষয়প্রাপ্ত হয় (Evanescent mode, α > 0)। f > f_c হলে **λ_g = [[λ₀|√(1 − (f_c/f)²)]]** (সর্বদা λ_g > λ₀!)।',
          'Phase বনাম Group Velocity: **v_p = [[u|√(1 − (f_c/f)²)]] > c** (তথ্য বহন করে না, শুধু ফেজ ফ্রন্ট!) এবং **v_g = u √(1 − (f_c/f)²) < c** (প্রকৃত শক্তি ও সিগন্যাল বেগ!)। সর্বদা **v_p × v_g = u²** (= c² বায়ুতে)।',
          'Waveguide Impedance: **Z_TE = [[η|√(1 − (f_c/f)²)]] > η** এবং **Z_TM = η √(1 − (f_c/f)²) < η**। (Cutoff f = f_c বিন্দুতে Z_TE = ∞ ও Z_TM = 0!)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 6.1: EM Wave Parameters Across Four Propagation Media',
        headers: ['Parameter', 'Free Space (σ=0)', 'Lossless Dielectric', 'Low-Loss Dielectric (σ≪ωε)', 'Good Conductor (σ≫ωε)'],
        rows: [
          ['Loss Tangent (tan δ)', '0', '0', 'σ / (ωε) ≪ 1', 'σ / (ωε) ≫ 1'],
          ['Attenuation Const (α)', '0', '0', '≈ (σ/2) √(μ/ε)', '≈ √(π f μ σ) = 1/δ'],
          ['Phase Const (β)', 'ω √(μ₀ε₀) = ω/c', 'ω √(με)', '≈ ω √(με)', '≈ √(π f μ σ) = 1/δ'],
          ['Intrinsic Impedance (η)', '120π ≈ 377 Ω', '√(μ/ε) (real)', '≈ √(μ/ε) [1 + j σ/(2ωε)]', '√(ωμ/σ) ∠45°'],
          ['Phase Velocity (v_p)', 'c = 3 × 10⁸ m/s', 'c / √(μ_r ε_r)', '≈ c / √(μ_r ε_r)', '√(2ω / μσ) = ω δ'],
          ['E–H Phase Angle (θ_η)', '0° (in phase)', '0° (in phase)', '≈ (1/2) tan δ (tiny)', '45° (E leads H!)'],
          ['Skin Depth (δ)', '∞', '∞', '≈ (2/σ) √(ε/μ)', '1 / √(π f μ σ)'],
          ['Avg Power Density', 'E₀² / (2 η₀)', 'E₀² / (2 η)', '[E₀²/(2∣η∣)] e^(−2αz) cos θ_η', 'Decays rapidly as e^(−2z/δ)']
        ]
      },
      {
        title: 'Table 6.2: RF Transmission Line Special Terminations, Lengths & Smith Chart Locations',
        headers: ['Case / Condition', 'Reflection Γ', 'VSWR', 'Input Impedance Z_in', 'Smith Chart Position / Note'],
        rows: [
          ['Matched Load (Z_L = Z₀)', '0', '1 (ideal)', 'Z₀ (all lengths)', 'Exact center (1 + j0)'],
          ['Short Circuit (Z_L = 0)', '−1 (∠180°)', '∞', 'j Z₀ tan(βl)', 'Leftmost edge (r=0, x=0)'],
          ['Open Circuit (Z_L = ∞)', '+1 (∠0°)', '∞', '−j Z₀ cot(βl)', 'Rightmost edge (r=∞, x=∞)'],
          ['Quarter-Wave (l = λ/4)', '−Γ_L', 'Unchanged', 'Z₀² / Z_L (inverter)', '180° rotation on Smith chart'],
          ['Half-Wave (l = λ/2)', '+Γ_L', 'Unchanged', 'Z_L (repeater)', 'Full 360° circle return'],
          ['Shorted λ/4 Stub', '−1', '∞', '∞ (Open circuit!)', 'Used as RF choke / filter'],
          ['Opened λ/4 Stub', '+1', '∞', '0 (Short circuit!)', 'Used as notch / ground'],
          ['VSWR = 2 Load (Z₀=50Ω)', '∣Γ∣ = 1/3', '2.0', 'Z_L = 100 Ω or 25 Ω', 'RL = 9.54 dB, 11.1% reflected'],
          ['VSWR = 3 Load (Z₀=50Ω)', '∣Γ∣ = 1/2', '3.0', 'Z_L = 150 Ω or 16.7 Ω', 'RL = 6.02 dB, 25% reflected']
        ]
      },
      {
        title: 'Table 6.3: Rectangular Waveguide Mode Properties (a > b) vs Coaxial Transmission Line',
        headers: ['Property', 'Coaxial Line (TEM)', 'Waveguide TE₁₀ (Dominant)', 'Waveguide TE₂₀ / TE₀₁', 'Waveguide TM₁₁'],
        rows: [
          ['Longitudinal Fields', 'E_z = 0, H_z = 0', 'E_z = 0, H_z ≠ 0', 'E_z = 0, H_z ≠ 0', 'E_z ≠ 0, H_z = 0'],
          ['Cutoff Freq f_c (air)', '0 (works at DC!)', 'c / (2a) [lowest!]', 'c / a  or  c / (2b)', '(c/2) √(1/a² + 1/b²)'],
          ['Cutoff Wavelength λ_c', '∞', '2 a', 'a  or  2 b', '2 ab / √(a² + b²)'],
          ['Filter Characteristic', 'All-pass (DC to GHz)', 'High-pass (f > f_c)', 'Higher order mode', 'Lowest TM mode!'],
          ['Phase Velocity v_p', 'c / √ε_r', 'c / √(1−(f_c/f)²) > c', '> c', '> c'],
          ['Group Velocity v_g', 'c / √ε_r', 'c √(1−(f_c/f)²) < c', '< c', '< c'],
          ['Wave Impedance Z_w', 'Z₀ = √(L/C)', 'η / √(1−(f_c/f)²) > η', '> η', 'η √(1−(f_c/f)²) < η'],
          ['Power Loss at GHz', 'High (dielectric+skin)', 'Very Low (air-filled)', 'Higher attenuation', 'Higher attenuation']
        ]
      }
    ],
    formulas: [
      { name: 'Propagation Constant & Intrinsic Z', eq: 'γ = α + jβ = √[jωμ (σ + jωε)]  |  η = √([[jωμ|σ + jωε]])  |  η₀ = 120π ≈ 377 Ω', note: 'Free space c = 1/√(μ₀ε₀) = 3×10⁸ m/s' },
      { name: 'Skin Depth & Surface Resistance', eq: 'δ = [[1|√(π f μ σ)]]  |  R_s = [[1|σ δ]] = √([[π f μ|σ]])  (Ω/sq)', note: 'Good conductor: α = β = 1/δ, θ_η = 45°' },
      { name: 'Poynting Vector & Avg Power', eq: 'P = E × H  |  P_avg = [[1|2]] Re(E × H*) = [[E₀²|2 η]]  (W/m²)', note: 'Attenuates as e^(−2αz)' },
      { name: 'Normal Incidence Γ & τ', eq: 'Γ = [[η_2 − η_1|η_2 + η_1]]  |  τ = [[2 η_2|η_2 + η_1]] = 1 + Γ  |  R = ∣Γ∣², T = 1 − ∣Γ∣²', note: 'PEC (η_2 = 0) ⇒ Γ = −1, τ = 0' },
      { name: 'Snell, Critical & Brewster Angle', eq: 'n_1 sin θ_i = n_2 sin θ_t  |  sin θ_c = [[n_2|n_1]]  |  tan θ_B = √([[ε_2|ε_1]])', note: 'Brewster Γ_∥ = 0; θ_B + θ_t = 90°' },
      { name: 'Tx Line Z₀ & Distortionless Cond.', eq: 'Z₀ = √([[R + jωL|G + jωC]])  |  Lossless: Z₀ = √([[L|C]])  |  [[R|L]] = [[G|C]]', note: 'v_p = 1/√(LC) for lossless/Heaviside' },
      { name: 'Reflection, VSWR & Return Loss', eq: 'Γ = [[Z_L − Z₀|Z_L + Z₀]]  |  VSWR = [[1 + ∣Γ∣|1 − ∣Γ∣]]  |  RL = −20 log₁₀(∣Γ∣) dB', note: '∣Γ∣ = (S−1)/(S+1); 1 ≤ S ≤ ∞' },
      { name: 'Tx Line Input Impedance', eq: 'Z_in = Z₀ [[Z_L + j Z₀ tan(βl)|Z₀ + j Z_L tan(βl)]]  |  λ/4: Z_in = [[Z₀²|Z_L]]', note: 'λ/2 line repeats Z_in = Z_L' },
      { name: 'Quarter-Wave Transformer', eq: 'Z_q = √(Z₀ Z_L)  |  Length l = [[λ|4]] = [[λ₀|4 √ε_r]]', note: 'Matches resistive load at single f' },
      { name: 'Waveguide Cutoff & Velocities', eq: 'f_c,mn = [[u|2]] √([[m|a]]² + [[n|b]]²)  |  TE₁₀: f_c = [[c|2 a]]  |  v_p v_g = u²', note: 'λ_g = λ₀ / √(1 − (f_c/f)²)' }
    ],
    workedExamples: [
      {
        title: 'Example 6.1: Lossy Dielectric — Loss Tangent, α, β, η, v_p & λ',
        problem: 'A uniform plane wave at f = 1 GHz propagates through a non-magnetic lossy dielectric with ε_r = 4 and σ = 0.01 S/m. Classify the medium and calculate α, β, intrinsic impedance η, phase velocity v_p, and wavelength λ.',
        diagram: 'fig-em-maxwell-wave',
        steps: `Given Data:
f = 1 GHz = 10⁹ Hz (ω = 2π × 10⁹ rad/s), ε_r = 4, μ_r = 1, σ = 0.01 S/m
ε = ε₀ ε_r = 4 × 8.854 × 10⁻¹² = 3.5416 × 10⁻¹¹ F/m

Step 1 (Loss Tangent Classification):
ω ε = 2π × 10⁹ × 3.5416 × 10⁻¹¹ = 0.22253 S/m
tan δ = [[σ|ω ε]] = [[0.01|0.22253]] = ==0.04494== (≪ 1 ⇒ **Low-Loss Dielectric!**)

Step 2 (Attenuation Constant α & Phase Constant β):
√([[μ|ε]]) = [[η₀|√ε_r]] = [[376.99|2]] = 188.50 Ω
α ≈ [[σ|2]] √([[μ|ε]]) = [[0.01|2]] × 188.50 = ==0.9425 Np/m== (8.19 dB/m)
β ≈ ω √(μ ε) = [[ω √ε_r|c]] = [[2π × 10⁹ × 2|3 × 10⁸]] = ==41.89 rad/m==

Step 3 (Intrinsic Impedance η, Velocity v_p & Wavelength λ):
η ≈ √([[μ|ε]]) [1 + j [[tan δ|2]]] = 188.50 (1 + j 0.0225) ≈ ==188.55 ∠1.29° Ω==
v_p = [[ω|β]] = [[c|√ε_r]] = [[3 × 10⁸|2]] = ==1.50 × 10⁸ m/s==
λ = [[2π|β]] = [[v_p|f]] = [[1.50 × 10⁸|10⁹]] = ==15.0 cm==

Answer: tan δ = ==0.0449== (low-loss), α = ==0.9425 Np/m==, β = ==41.89 rad/m==, η ≈ ==188.5 Ω==, v_p = ==1.50 × 10⁸ m/s==, λ = ==15.0 cm==`,
        shortcut: 'সবসময় প্রথমেই tan δ = σ/(ωε) বের করবে! tan δ < 0.1 হলে Low-loss শর্টকাট (α ≈ (σ/2)√(μ/ε), β ≈ ω√(με)) ৯৯.৯% নির্ভুল উত্তর দেয়।'
      },
      {
        title: 'Example 6.2: Skin Depth & Surface Resistance of Copper Across Frequency Bands',
        problem: 'Copper has conductivity σ = 5.8 × 10⁷ S/m and μ_r = 1. Calculate the skin depth δ at (a) 50 Hz (power grid), (b) 1 MHz (AM radio), and (c) 10 GHz (X-band microwave). Also find the AC surface resistance R_s at 10 GHz.',
        steps: `Given Data:
σ = 5.8 × 10⁷ S/m, μ = μ₀ = 4π × 10⁻⁷ H/m

Formula: δ = [[1|√(π f μ σ)]]

Step 1 (Constant Factor):
π μ₀ σ = π × 4π × 10⁻⁷ × 5.8 × 10⁷ = 228.975 s/m²
√(π μ₀ σ) = 15.132 ⇒ δ = [[0.06609|√f]] m

Step 2 (At f = 50 Hz — Power Frequency):
δ_50 = [[0.06609|√50]] = [[0.06609|7.071]] = 9.35 × 10⁻³ m = ==9.35 mm==

Step 3 (At f = 1 MHz — RF):
δ_1M = [[0.06609|10³]] = 6.61 × 10⁻⁵ m = ==66.1 μm==

Step 4 (At f = 10 GHz — Microwave):
δ_10G = [[0.06609|10⁵]] = 6.61 × 10⁻⁷ m = ==0.661 μm==

Step 5 (Surface Resistance R_s at 10 GHz):
R_s = [[1|σ δ]] = [[1|5.8 × 10⁷ × 6.609 × 10⁻⁷]] = [[1|38.33]] = ==26.1 mΩ/sq==

Answer: δ(50 Hz) = ==9.35 mm==, δ(1 MHz) = ==66.1 μm==, δ(10 GHz) = ==0.661 μm==, R_s(10 GHz) = ==26.1 mΩ/sq==`,
        shortcut: 'তামার (Copper) গোল্ডেন নাম্বার মনে রাখো: δ_Cu ≈ 66 / √f_MHz (μm)! 1 MHz-এ 66 μm, 100 MHz-এ 6.6 μm, 10 GHz-এ 0.66 μm — প্রতি 100× ফ্রিকোয়েন্সি বৃদ্ধিতে δ 10 গুণ কমে!'
      },
      {
        title: 'Example 6.3: Poynting Vector, Normal Incidence Reflection & Brewster Angle',
        problem: 'A uniform plane wave in free space has electric field peak amplitude E_0 = 100 V/m. It strikes a semi-infinite lossless dielectric slab (ε_r2 = 9, μ_r2 = 1) normally. Find: (a) magnetic field peak H_0 and incident average power density P_avg, (b) reflection Γ and transmission τ coefficients, (c) reflected & transmitted power densities, and (d) the Brewster angle θ_B for oblique parallel-polarized incidence.',
        steps: `Given Data:
Free space: η_1 = η₀ = 120π = 376.99 Ω, ε_r1 = 1
Dielectric: ε_r2 = 9, μ_r2 = 1 ⇒ η_2 = [[η₀|√9]] = [[η₀|3]] = 125.66 Ω
E_0 = 100 V/m

Step 1 (H_0 & Incident Power Density):
H_0 = [[E_0|η₀]] = [[100|376.99]] = ==0.2653 A/m==
P_avg,i = [[E_0²|2 η₀]] = [[10000|2 × 376.99]] = ==13.26 W/m²==

Step 2 (Reflection Γ & Transmission τ):
Γ = [[η_2 − η_1|η_2 + η_1]] = [[125.66 − 376.99|125.66 + 376.99]] = [[−251.33|502.65]] = ==−0.50==
τ = 1 + Γ = 1 − 0.50 = ==+0.50==

Step 3 (Reflected & Transmitted Power Densities):
P_avg,r = ∣Γ∣² P_avg,i = (0.5)² × 13.26 = ==3.32 W/m²== (25% reflected)
P_avg,t = (1 − ∣Γ∣²) P_avg,i = 0.75 × 13.26 = ==9.95 W/m²== (75% transmitted)
Check: 3.32 + 9.95 = 13.27 W/m² (round-off match ✓)

Step 4 (Brewster Angle θ_B):
tan θ_B = √([[ε_r2|ε_r1]]) = √9 = 3.0 ⇒ θ_B = tan⁻¹(3) = ==71.57°==

Answer: H_0 = ==0.2653 A/m==, P_avg,i = ==13.26 W/m²==, Γ = ==−0.50==, τ = ==0.50==, P_r = ==3.32 W/m²==, P_t = ==9.95 W/m²==, θ_B = ==71.57°==`,
        shortcut: 'μ_r1 = μ_r2 = 1 হলে Γ = (1 − √ε_r)/(1 + √ε_r)! এখানে √9 = 3 ⇒ Γ = (1−3)/(1+3) = −0.5, ∣Γ∣² = 25% প্রতিফলন।'
      },
      {
        title: 'Example 6.4: RF Transmission Line — Γ, VSWR, Return Loss & Quarter-Wave Transformer',
        problem: 'A 50 Ω lossless coaxial line feeds a purely resistive antenna load Z_L = 150 Ω at f = 300 MHz. Calculate: (a) Γ and VSWR, (b) Return Loss (dB) and % reflected/delivered power, (c) input impedance at l = λ/4 and l = λ/2 from the load, and (d) required characteristic impedance Z_q and physical length (for air and ε_r = 4) of a quarter-wave transformer.',
        diagram: 'fig-em-txline-smith',
        steps: `Given Data:
Z₀ = 50 Ω, Z_L = 150 Ω, f = 300 MHz ⇒ λ₀ = [[c|f]] = [[3 × 10⁸|3 × 10⁸]] = 1.00 m

Step 1 (Γ & VSWR):
Γ = [[Z_L − Z₀|Z_L + Z₀]] = [[150 − 50|150 + 50]] = [[100|200]] = ==+0.50==
VSWR = [[1 + ∣Γ∣|1 − ∣Γ∣]] = [[1 + 0.50|1 − 0.50]] = [[1.5|0.5]] = ==3.0==

Step 2 (Return Loss & Power):
RL = −20 log₁₀(0.50) = ==6.02 dB==
Reflected power = ∣Γ∣² = 0.25 = ==25%==
Delivered power = 1 − ∣Γ∣² = 0.75 = ==75%== (Mismatch loss = −10 log₁₀(0.75) = 1.25 dB)

Step 3 (Input Impedance at λ/4 & λ/2):
At l = λ/4: Z_in = [[Z₀²|Z_L]] = [[50²|150]] = [[2500|150]] = ==16.67 Ω==
At l = λ/2: Z_in = Z_L = ==150 Ω==

Step 4 (Quarter-Wave Transformer Design):
Z_q = √(Z₀ Z_L) = √(50 × 150) = √7500 = ==86.60 Ω==
Physical length (air, ε_r = 1): l_q = [[λ₀|4]] = ==0.25 m== (25 cm)
Physical length (ε_r = 4): l_q = [[λ₀|4 √4]] = [[1.0|8]] = ==0.125 m== (12.5 cm)

Answer: Γ = ==0.50==, VSWR = ==3.0==, RL = ==6.02 dB==, Z_q = ==86.60 Ω==, l_q(air) = ==25 cm==`,
        shortcut: 'বাস্তব লোডের জন্য VSWR = max(Z_L/Z₀, Z₀/Z_L)! এখানে 150/50 = 3.0! এক সেকেন্ডে VSWR বের করার সেরা শর্টকাট!'
      },
      {
        title: 'Example 6.5: Rectangular Waveguide (WR-90) — TE₁₀ Cutoff, λ_g, v_p, v_g & Wave Impedance',
        problem: 'An air-filled X-band rectangular waveguide (WR-90) has inner dimensions a = 2.286 cm and b = 1.016 cm. Find: (a) cutoff frequencies of TE₁₀, TE₂₀, and TE₀₁ modes (and single-mode band), and (b) at f = 10 GHz, calculate λ₀, guide wavelength λ_g, phase velocity v_p, group velocity v_g, and wave impedance Z_TE.',
        steps: `Given Data:
a = 2.286 cm = 0.02286 m, b = 1.016 cm = 0.01016 m, air (u = c = 3 × 10⁸ m/s), f = 10 GHz

Step 1 (Cutoff Frequencies):
TE₁₀ (Dominant): f_c,10 = [[c|2 a]] = [[3 × 10⁸|2 × 0.02286]] = ==6.562 GHz==
TE₂₀: f_c,20 = 2 f_c,10 = ==13.123 GHz==
TE₀₁: f_c,01 = [[c|2 b]] = [[3 × 10⁸|2 × 0.01016]] = ==14.764 GHz==
Single-mode TE₁₀ band: ==6.562 GHz – 13.123 GHz== (standard X-band: 8.2–12.4 GHz!)

Step 2 (Operating Factor at f = 10 GHz):
[[f_c,10|f]] = [[6.562|10]] = 0.6562
K = √(1 − ([[f_c,10|f]])²) = √(1 − 0.4306) = √0.5694 = 0.7546

Step 3 (Wavelengths, Velocities & Wave Impedance):
λ₀ = [[c|f]] = [[3 × 10⁸|10¹⁰]] = ==3.00 cm==
λ_g = [[λ₀|K]] = [[3.00|0.7546]] = ==3.976 cm== (λ_g > λ₀ ✓)
v_p = [[c|K]] = [[3 × 10⁸|0.7546]] = ==3.976 × 10⁸ m/s== (> c ✓)
v_g = c × K = 3 × 10⁸ × 0.7546 = ==2.264 × 10⁸ m/s== (< c ✓)
Check: v_p × v_g = 3.976 × 2.264 × 10¹⁶ = 9.00 × 10¹⁶ = c² ✓
Z_TE = [[η₀|K]] = [[376.99|0.7546]] = ==499.6 Ω==

Answer: f_c,10 = ==6.562 GHz==, λ_g = ==3.976 cm==, v_p = ==3.976 × 10⁸ m/s==, v_g = ==2.264 × 10⁸ m/s==, Z_TE = ==499.6 Ω==`,
        shortcut: 'Waveguide-এ f_c ও f দিলে আগে শুধু K = √(1 − (f_c/f)²) বের করো! তারপর λ_g = λ₀/K, v_p = c/K, v_g = cK, Z_TE = η₀/K — সব এক লাইনে বেরিয়ে যাবে!'
      }
    ],
    setterTraps: [
      'Good Conductor-এ E ও H-এর ফেজ ফাঁদ: শূন্যস্থান ও লসলেস ডাইইলেকট্রিকে E ও H একই ফেজে (0°)। কিন্তু Good Conductor-এ η = √(ωμ/σ) ∠45°, তাই E ক্ষেত্র H অপেক্ষা 45° অগ্রগামী (leads by 45°)!',
      'Poynting Power Attenuation ফাঁদ: E ও H ক্ষয়প্রাপ্ত হয় e^(−αz) হারে, কিন্তু পাওয়ার ঘনত্ব P_avg ∝ E² বলে তা e^(−2αz) হারে (দ্বিগুণ সূচকে!) ক্ষয়প্রাপ্ত হয়।',
      'Brewster Angle শুধুমাত্র Parallel Polarization-এর জন্য: অ-চৌম্বকীয় মাধ্যমে (μ_1 = μ_2) tan θ_B = √(ε_2/ε_1) শুধুমাত্র TM/Parallel polarization-এ Γ_∥ = 0 দেয়। Perpendicular (TE) তরঙ্গের জন্য কোনো Brewster angle নেই!',
      'Return Loss ও VSWR সাইন ফাঁদ: ∣Γ∣ ≤ 1 বলে log₁₀(∣Γ∣) ঋণাত্মক; তাই Return Loss = −20 log₁₀(∣Γ∣) সর্বদা ধনাত্মক (dB)। আর VSWR সর্বদা 1 থেকে ∞-এর মধ্যে থাকে (কখনো 1-এর কম নয়!)।',
      'Quarter-Wave Transformer ও Complex Load ফাঁদ: Z_q = √(Z₀ Z_L) সরাসরি কেবল বাস্তব (Resistive) লোডের জন্য প্রযোজ্য। লোডে jX রিঅ্যাক্টেন্স থাকলে আগে stub বা নির্দিষ্ট দৈর্ঘ্যের লাইন দিয়ে জটিল লোডটিকে বাস্তব বানাতে হয়!',
      'Waveguide-এ v_p > c কিন্তু আপেক্ষিকতা লঙ্ঘিত হয় না: Waveguide-এ Phase velocity v_p = c/√(1−(f_c/f)²) আলোর চেয়ে বেশি হলেও কোনো তথ্য বা শক্তি c-এর চেয়ে দ্রুত চলে না — শক্তি চলে Group velocity v_g = c√(1−(f_c/f)²) < c বেগে!'
    ],
    uncommonFramework: 'যেকোনো আনকমন EM Wave / RF / Waveguide সমস্যায় এই ৪-ধাপ অনুসরণ করো: (১) মাধ্যম বা লাইন শনাক্ত করো — Plane wave হলে আগে tan δ = σ/(ωε) চেক করে Lossless / Low-loss / Good conductor বেছে নাও; Tx line হলে βl (in radians বা fractions of λ) বের করো; Waveguide হলে f > f_c কি না যাচাই করো; (২) মূল অনুপাত তৈরি করো — Wave-এ η ও Γ; Tx line-এ Γ = (Z_L−Z₀)/(Z_L+Z₀) ও VSWR; Waveguide-এ K = √(1−(f_c/f)²); (৩) বিশেষ দৈর্ঘ্য/কোণ মনে রাখো — λ/4 = inverter (Z₀²/Z_L), λ/2 = repeater (Z_L), θ_B = tan⁻¹(√(ε_2/ε_1)); (৪) ফিজিক্যাল স্যানিটি চেক দাও — ∣Γ∣ ≤ 1, VSWR ≥ 1, R + T = 1, v_p v_g = c², λ_g > λ₀।',
    mcqs: [
      {
        q: 'The intrinsic impedance of free space (η₀ = √(μ₀/ε₀)) is approximately:',
        options: ['377 Ω (120π Ω)', '50 Ω', '75 Ω', '188.5 Ω'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'η₀ = √([[μ₀|ε₀]]) = √([[4π × 10⁻⁷|8.854 × 10⁻¹²]]) = 120π ≈ ==377 Ω=='
      },
      {
        q: 'In a uniform plane EM wave propagating in +z direction with E along +x, the H field points along:',
        options: ['+y', '−y', '+z', '−x'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Poynting direction a_k = a_E × a_H।\na_x × a_y = +a_z ⇒ H points along ==+y==।'
      },
      {
        q: 'In a good conductor, the electric field E leads the magnetic field H in phase by:',
        options: ['45°', '0°', '90°', '180°'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Good conductor-এ η = √([[ω μ|σ]]) ∠45°\n∴ [[E|H]] = ∣η∣ ∠45° ⇒ E leads H by ==45°=='
      },
      {
        q: 'If the frequency of an EM wave in a good conductor is quadrupled (4×), the skin depth δ becomes:',
        options: ['Half (δ/2)', 'One-fourth (δ/4)', 'Double (2δ)', 'Unchanged'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Formula: δ = [[1|√(π f μ σ)]] ∝ [[1|√f]]\nf চার গুণ হলে δ = [[δ|√4]] = ==Half (δ/2)=='
      },
      {
        q: 'A plane wave in free space has peak electric field E₀ = 60 V/m. The time-average power density P_avg is approximately:',
        options: ['4.77 W/m²', '9.55 W/m²', '1.59 W/m²', '12.0 W/m²'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'Formula: P_avg = [[E₀²|2 η₀]] = [[60²|2 × 377]] = [[3600|754]] = ==4.77 W/m²=='
      },
      {
        q: 'If a wave traveling in medium 1 (η₁ = 100 Ω) strikes medium 2 (η₂ = 300 Ω) normally, the reflection coefficient Γ is:',
        options: ['+0.5', '−0.5', '+0.75', '+1.5'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula: Γ = [[η_2 − η_1|η_2 + η_1]] = [[300 − 100|300 + 100]] = [[200|400]] = ==+0.5=='
      },
      {
        q: 'A plane wave in air strikes glass (ε_r = 4, μ_r = 1). The Brewster angle θ_B for zero reflection of parallel polarization is:',
        options: ['63.43°', '45.0°', '26.57°', '30.0°'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'tan θ_B = √([[ε_2|ε_1]]) = √4 = 2.0 ⇒ θ_B = tan⁻¹(2) = ==63.43°=='
      },
      {
        q: 'At the Brewster angle, the angle between the reflected ray and the transmitted (refracted) ray is:',
        options: ['90°', '0°', '45°', '180°'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'θ_B + θ_t = ==90°== (প্রতিফলিত ও প্রতিসরিত রশ্মি পরস্পর লম্ব হয়!)'
      },
      {
        q: 'A lossless transmission line has L = 250 nH/m and C = 100 pF/m. Its characteristic impedance Z₀ is:',
        options: ['50 Ω', '75 Ω', '100 Ω', '25 Ω'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Formula: Z₀ = √([[L|C]]) = √([[250 × 10⁻⁹|100 × 10⁻¹²]]) = √2500 = ==50 Ω=='
      },
      {
        q: 'The Heaviside condition for a distortionless transmission line is:',
        options: ['R / L = G / C', 'R C = G L', 'R L = G C', 'R + G = L + C'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Distortionless condition: **R / L = ==G / C==** (এতে α = √(RG) ফ্রিকোয়েন্সি-নিরপেক্ষ হয়!)'
      },
      {
        q: 'If a 50 Ω line is terminated in a 100 Ω resistive load, the VSWR is:',
        options: ['2.0', '0.5', '1.5', '3.0'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Γ = [[100 − 50|100 + 50]] = [[1|3]]\nVSWR = [[1 + 1/3|1 − 1/3]] = [[4/3|2/3]] = ==2.0=='
      },
      {
        q: 'A transmission line has a VSWR of 3. The magnitude of reflection coefficient ∣Γ∣ and percentage reflected power are:',
        options: ['0.5 and 25%', '0.5 and 50%', '0.33 and 11.1%', '0.67 and 44.4%'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '∣Γ∣ = [[S − 1|S + 1]] = [[3 − 1|3 + 1]] = ==0.5==\nReflected power = ∣Γ∣² = (0.5)² = ==25%=='
      },
      {
        q: 'A short-circuited lossless transmission line of length λ/4 behaves as:',
        options: ['An open circuit (∞ impedance)', 'A short circuit (0 impedance)', 'A resistor equal to Z₀', 'An inductor'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'Z_in = j Z₀ tan([[2π|λ]] · [[λ|4]]) = j Z₀ tan(90°) = ==∞ (Open circuit!)=='
      },
      {
        q: 'To match a 200 Ω resistive antenna to a 50 Ω feeder using a quarter-wave transformer, the required impedance Z_q is:',
        options: ['100 Ω', '125 Ω', '75 Ω', '141.4 Ω'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'Formula: Z_q = √(Z₀ Z_L) = √(50 × 200) = √10000 = ==100 Ω=='
      },
      {
        q: 'On a Smith Chart, a full 360° clockwise rotation corresponds to moving toward the generator by a distance of:',
        options: ['λ / 2', 'λ / 4', 'λ', 'λ / 8'],
        ans: 0,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'Γ(l) = Γ_L e^(−j 2βl); 2βl = 2π ⇒ βl = π ⇒ l = ==λ / 2=='
      },
      {
        q: 'If the Return Loss of a matched antenna port is 20 dB, the magnitude of reflection coefficient ∣Γ∣ is:',
        options: ['0.1', '0.01', '0.2', '0.5'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'RL = −20 log₁₀(∣Γ∣) = 20 dB ⇒ log₁₀(∣Γ∣) = −1 ⇒ ∣Γ∣ = ==0.1== (মাত্র 1% পাওয়ার প্রতিফলিত!)'
      },
      {
        q: 'For an air-filled rectangular waveguide with a = 3 cm and b = 1.5 cm, the dominant TE₁₀ cutoff frequency is:',
        options: ['5.0 GHz', '10.0 GHz', '2.5 GHz', '15.0 GHz'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula: f_c,10 = [[c|2 a]] = [[3 × 10⁸|2 × 0.03]] = [[3 × 10⁸|0.06]] = ==5.0 GHz=='
      },
      {
        q: 'Which mode CANNOT propagate inside a hollow single-conductor rectangular waveguide?',
        options: ['TEM mode', 'TE₁₀ mode', 'TE₂₀ mode', 'TM₁₁ mode'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'একক ফাঁপা পরিবাহীর ভেতরে স্থির চার্জবিহীন ∇²Φ = 0 হলে কোনো বিভব পার্থক্য থাকে না, তাই ==TEM mode== অসম্ভব!'
      },
      {
        q: 'In an air-filled rectangular waveguide above cutoff, the product of phase velocity (v_p) and group velocity (v_g) is:',
        options: ['c²', 'c', 'c / 2', '2 c²'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'v_p = [[c|K]] এবং v_g = c K ⇒ v_p × v_g = ==c²== (যেখানে K = √(1 − (f_c/f)²))'
      },
      {
        q: 'The lowest possible Transverse Magnetic (TM) mode in a rectangular waveguide is:',
        options: ['TM₁₁', 'TM₁₀', 'TM₀₁', 'TM₀₀'],
        ans: 0,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'TM মোডে H_z = 0 এবং E_z ∝ sin(mπx/a) sin(nπy/b)।\nm = 0 বা n = 0 হলে E_z ≡ 0! তাই সর্বনিম্ন TM মোড হলো ==TM₁₁==।'
      }
    ],
    written: [
      {
        q: 'Starting from Maxwell’s curl equations in a source-free lossy medium (σ, μ, ε), derive the Helmholtz wave equation for the electric field E. Define propagation constant γ = α + jβ and intrinsic impedance η, and simplify all parameters for (a) free space, (b) low-loss dielectric, and (c) good conductor (including skin depth δ).',
        marks: 15,
        diagram: 'fig-em-maxwell-wave',
        framework: '১) Phasor Maxwell curl eqs. → ২) Take curl of Faraday eq. & substitute → ৩) γ² = jωμ(σ+jωε) → ৪) ৩টি মাধ্যমের সরলীকরণ ও δ = 1/√(πfμσ)',
        modelAnswer: `Step 1 (Phasor Maxwell Equations, ρ_v = 0):
∇ × E = −jωμ H   ...(1)
∇ × H = (σ + jωε) E   ...(2)
এবং ∇ · E = 0 (উৎসমুক্ত সমদৈশিক মাধ্যমে)।

Step 2 (Helmholtz Equation Derivation):
(1) নং সমীকরণের উভয় পাশে Curl নিয়ে (2) বসালে:
∇ × (∇ × E) = −jωμ (∇ × H) = −jωμ (σ + jωε) E
ভেক্টর অভেদ ∇ × (∇ × E) = ∇(∇ · E) − ∇² E প্রয়োগ করে (যেখানে ∇ · E = 0):
−∇² E = −jωμ (σ + jωε) E ⇒ **∇² E − γ² E = 0**

Step 3 (Propagation Constant & Intrinsic Impedance):
γ = α + jβ = √[jωμ (σ + jωε)]  (Np/m, rad/m)
η = √([[jωμ|σ + jωε]])  (Ω)

Step 4 (Three Special Media):
(a) Free Space (σ = 0, μ₀, ε₀):
α = 0, β = ω√(μ₀ε₀) = ω/c, v_p = c = 3 × 10⁸ m/s, η₀ = √(μ₀/ε₀) = 120π ≈ ==377 Ω==

(b) Low-Loss Dielectric (σ ≪ ωε):
γ = jω√(με) √(1 − j [[σ|ωε]]) ≈ jω√(με) (1 − j [[σ|2ωε]])
∴ α ≈ ==[[σ|2]] √([[μ|ε]])==,  β ≈ ==ω √(μ ε)==,  η ≈ √([[μ|ε]])

(c) Good Conductor (σ ≫ ωε):
γ ≈ √(jωμσ) = (1 + j) √([[ωμσ|2]]) = (1 + j) √(π f μ σ)
∴ α = β = √(π f μ σ),  Skin depth **δ = [[1|α]] = [[1|√(π f μ σ)]]**,
η ≈ √([[ωμ|σ]]) ∠45° (E leads H by 45° ✓)`
      },
      {
        q: 'Define Poynting Vector and state Poynting’s Theorem. A plane wave in a lossless medium (ε_r = 4, μ_r = 1) has E = 120 cos(2π × 10⁹ t − β z) a_x V/m and strikes free space normally at z = 0. Find (a) incident, reflected, and transmitted electric fields, (b) reflection Γ and transmission τ, and (c) verify that incident average power equals reflected plus transmitted average power.',
        marks: 10,
        framework: '১) P = E × H ও শক্তি সংরক্ষণশীলতা → ২) η₁ = 188.5 Ω, η₂ = 377 Ω → ৩) Γ = (η₂−η₁)/(η₂+η₁) = +1/3 → ৪) P_i = P_r + P_t যাচাই',
        modelAnswer: `Step 1 (Poynting Vector & Theorem):
P = E × H (W/m²) হলো প্রতি একক ক্ষেত্রফলে তাৎক্ষণিক শক্তি প্রবাহ। Poynting’s Theorem বলে: কোনো আয়তনে প্রবাহিত মোট তড়িৎচৌম্বক শক্তির হার = ওহমিক অপচয় (∫ σE² dv) + সঞ্চিত তড়িৎ ও চৌম্বক শক্তির পরিবর্তনের হার।

Step 2 (Intrinsic Impedances):
Medium 1 (ε_r1 = 4, μ_r1 = 1): η_1 = [[η₀|√4]] = [[376.99|2]] = ==188.50 Ω==
Medium 2 (Free space): η_2 = η₀ = ==376.99 Ω==

Step 3 (Γ, τ & Wave Amplitudes):
Γ = [[η_2 − η_1|η_2 + η_1]] = [[376.99 − 188.50|376.99 + 188.50]] = [[1|3]] = ==+0.3333==
τ = 1 + Γ = [[4|3]] = ==+1.3333==
Incident: E_i0 = 120 V/m
Reflected: E_r0 = Γ E_i0 = [[1|3]] × 120 = ==40 V/m==
Transmitted: E_t0 = τ E_i0 = [[4|3]] × 120 = ==160 V/m==

Step 4 (Power Conservation Check):
P_i = [[E_i0²|2 η_1]] = [[120²|2 × 188.50]] = ==38.20 W/m²==
P_r = [[E_r0²|2 η_1]] = [[40²|2 × 188.50]] = ==4.24 W/m²==
P_t = [[E_t0²|2 η_2]] = [[160²|2 × 376.99]] = ==33.95 W/m²==
Check: P_r + P_t = 4.24 + 33.95 = ==38.19 W/m²== ≈ P_i (Exact power conservation ✓)`
      },
      {
        q: 'A 50 Ω lossless transmission line is terminated in a complex load Z_L = (100 + j 50) Ω. Calculate (a) load reflection coefficient Γ_L (magnitude and angle), (b) VSWR, (c) input impedance Z_in at a distance l = λ/8 from the load, and (d) explain how a quarter-wave transformer can match a purely resistive load Z_R = 200 Ω to the 50 Ω line.',
        marks: 15,
        diagram: 'fig-em-txline-smith',
        framework: '১) Γ_L = (Z_L−Z₀)/(Z_L+Z₀) → ২) VSWR = (1+∣Γ∣)/(1−∣Γ∣) → ৩) βl = π/4 বসিয়ে Z_in → ৪) Z_q = √(Z₀ Z_R)',
        modelAnswer: `Given Data:
Z₀ = 50 Ω,  Z_L = 100 + j 50 Ω,  l = λ/8

Step 1 (Complex Reflection Coefficient Γ_L):
Γ_L = [[Z_L − Z₀|Z_L + Z₀]] = [[(100 + j50) − 50|(100 + j50) + 50]] = [[50 + j50|150 + j50]]
Numerator: 50 + j50 = 70.71 ∠45.0°
Denominator: 150 + j50 = 158.11 ∠18.43°
Γ_L = [[70.71|158.11]] ∠(45.0° − 18.43°) = ==0.4472 ∠26.57°==

Step 2 (VSWR):
VSWR = [[1 + ∣Γ_L∣|1 − ∣Γ_L∣]] = [[1 + 0.4472|1 − 0.4472]] = [[1.4472|0.5528]] = ==2.618==

Step 3 (Input Impedance at l = λ/8):
β l = [[2π|λ]] × [[λ|8]] = [[π|4]] ⇒ tan(βl) = 1.0
Z_in = Z₀ [[Z_L + j Z₀ tan(βl)|Z₀ + j Z_L tan(βl)]] = 50 [[(100 + j50) + j50|50 + j(100 + j50)]]
Numerator: 100 + j100
Denominator: 50 + j100 − 50 = j100
Z_in = 50 [[100 + j100|j100]] = 50 (1 − j) = ==(50 − j 50) Ω==
(লক্ষ্য করো: l = λ/8-এ রিয়েল পার্ট 50 Ω হয়ে গেছে — কেবল +j50 Ω ইন্ডাক্টিভ ম্যাচিং দিলেই পুরো সিস্টেম ম্যাচড!)

Step 4 (Quarter-Wave Transformer for Z_R = 200 Ω):
Z₀ ও Z_R-এর মাঝে λ/4 দৈর্ঘ্যের একটি লাইন বসালে Z_in = Z_q² / Z_R = Z₀ শর্তে:
Z_q = √(Z₀ Z_R) = √(50 × 200) = ==100 Ω==
(এতে Γ = 0, VSWR = 1 — 100% পাওয়ার স্থানান্তর নিশ্চিত হয়!)`
      },
      {
        q: 'State the general cutoff frequency formula f_c,mn for a rectangular waveguide of dimensions a × b (a > b). Explain why TE₁₀ is called the dominant mode and why TEM mode cannot exist. For an air-filled waveguide with a = 4 cm, b = 2 cm operating at f = 5 GHz, find (a) f_c for TE₁₀, TE₂₀, TE₀₁, and TM₁₁, (b) dominant operating bandwidth, and (c) guide wavelength λ_g, phase velocity v_p, group velocity v_g, and wave impedance Z_TE.',
        marks: 15,
        framework: '১) f_c,mn সূত্র ও TEM না থাকার কারণ → ২) ৪টি মোডের cutoff হিসাব → ৩) একক-মোড ব্যান্ড → ৪) K = √(1−(f_c/f)²) দিয়ে λ_g, v_p, v_g, Z_TE',
        modelAnswer: `Step 1 (Cutoff Formula & Mode Theory):
f_c,mn = [[u|2]] √([[m|a]]² + [[n|b]]²),  যেখানে u = [[c|√(μ_r ε_r)]]
• **Dominant Mode (TE₁₀)**: যেহেতু a > b, তাই সর্বনিম্ন cutoff হলো m = 1, n = 0 ⇒ f_c,10 = c/(2a)।
• **TEM অসম্ভব কেন?**: একক ফাঁপা পরিবাহীর অভ্যন্তরে E_z = H_z = 0 হলে ∮ E·dl = 0 এবং বদ্ধ পৃষ্ঠে বিভব সর্বদা ধ্রুব হয় ⇒ E ≡ 0 (কোনো TEM তরঙ্গ সম্ভব নয়!)।

Step 2 (Cutoff Frequencies for a = 4 cm, b = 2 cm, air):
TE₁₀: f_c,10 = [[3 × 10⁸|2 × 0.04]] = ==3.75 GHz==
TE₂₀: f_c,20 = [[3 × 10⁸|0.04]] = ==7.50 GHz==
TE₀₁: f_c,01 = [[3 × 10⁸|2 × 0.02]] = ==7.50 GHz==
TM₁₁: f_c,11 = 1.5 × 10⁸ √([[1|0.04]]² + [[1|0.02]]²) = 1.5 × 10⁸ √(625 + 2500) = 1.5 × 10⁸ × 55.902 = ==8.385 GHz==

Step 3 (Single-Mode TE₁₀ Bandwidth):
==3.75 GHz < f < 7.50 GHz== (কারণ a = 2b হওয়ায় TE₂₀ ও TE₀₁ একসাথে 7.50 GHz-এ শুরু হয়!)

Step 4 (Parameters at f = 5 GHz):
[[f_c,10|f]] = [[3.75|5.00]] = 0.75
K = √(1 − 0.75²) = √(1 − 0.5625) = √0.4375 = 0.6614
Free-space λ₀ = [[3 × 10⁸|5 × 10⁹]] = 6.00 cm
λ_g = [[λ₀|K]] = [[6.00|0.6614]] = ==9.07 cm==
v_p = [[c|K]] = [[3 × 10⁸|0.6614]] = ==4.536 × 10⁸ m/s==
v_g = c × K = 3 × 10⁸ × 0.6614 = ==1.984 × 10⁸ m/s==
Z_TE = [[η₀|K]] = [[376.99|0.6614]] = ==570.0 Ω==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: Signals Classification, Elementary Signals, System Properties & LTI Convolution
  // =========================================================================
  {
    id: 'eee-ms-ch7-signals-lti-convolution',
    title: 'Chapter 7: Signals Classification, Elementary Signals, System Properties & LTI Convolution',
    textbook: 'Alan V. Oppenheim & Alan S. Willsky (Ch. 1–2) • B.P. Lathi (Linear Systems & Signals) • Simon Haykin • BCS Technical EEE 200 Written & BUET / BTCL / DPDC AE',
    basicsBn: 'Signals & Systems হলো আধুনিক কমিউনিকেশন, কন্ট্রোল, DSP ও পাওয়ার সিস্টেম প্রোটেকশনের গাণিতিক ভাষা। একটি ভোল্টেজ, কারেন্ট, অডিও বা সেন্সর ডেটাকে সময়ের ফাংশন x(t) (Continuous-Time) বা x[n] (Discrete-Time) হিসেবে প্রকাশ করা হয়। এই অধ্যায়ে আমরা শিখব সিগন্যালের মৌলিক শ্রেণিবিভাগ (Periodic/Aperiodic শর্ত, Even/Odd বিভাজন, Energy বনাম Power সিগন্যাল), মৌলিক টেস্ট সিগন্যালসমূহ (Impulse δ(t)-এর sifting ও scaling, Unit Step u(t), Ramp r(t)), সময়-রূপান্তরের সঠিক ক্রম (Shifting → Scaling → Reversal), সিস্টেমের ৬টি মৌলিক ধর্ম (Memoryless, Causal, Linear, Time-Invariant, BIBO Stable, Invertible), এবং LTI সিস্টেমের প্রাণ — **Convolution Integral ও Convolution Sum**। BCS Technical EEE 200 Written এবং BUET, BTCL, DPDC ও DESCO AE পরীক্ষায় DT/CT Periodicity, Energy/Power হিসাব, δ(at) scaling, System Property যাচাই, এবং Tabular/Graphical Convolution থেকে প্রায় প্রতি বছর সরাসরি প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Signal Classifications: CT vs DT, Periodic vs Aperiodic, Even/Odd & Energy vs Power',
        body: 'যে কোনো বিশ্লেষণ শুরুর আগে সিগন্যালটি Continuous না Discrete, Periodic না Aperiodic, এবং Energy না Power তা নিখুঁতভাবে শনাক্ত করতে হয় — নইলে ভুল টুল (Fourier Series বনাম Transform) প্রয়োগ হয়ে যায়।',
        bullets: [
          'Continuous-Time (CT) বনাম Discrete-Time (DT): CT সিগন্যাল x(t) প্রতিটি বাস্তব সময় t-এর জন্য সংজ্ঞায়িত; DT সিগন্যাল x[n] শুধু পূর্ণসংখ্যা n-এর জন্য সংজ্ঞায়িত।',
          'Periodicity শর্ত (CT বনাম DT): CT-তে x(t + T) = x(t) যেখানে T₀ = [[2π|ω₀]]। দুটি পিরিয়ডিক সিগন্যালের যোগফল পিরিয়ডিক হবে **যদি এবং কেবল যদি [[T_1|T_2]] একটি মূলদ (Rational) সংখ্যা হয়**, তখন T₀ = LCM(T_1, T_2)। কিন্তু **DT-তে** x[n] = e^(j ω₀ n) পিরিয়ডিক হবে কেবল যদি **[[ω₀|2π]] = [[m|N]]** (মূলদ অনুপাত!) হয়; তখন fundamental period **N₀ = সর্বনিম্ন ধনাত্মক পূর্ণসংখ্যা N** (cos(2n) DT-তে Aperiodic!)।',
          'Even & Odd Decomposition: যেকোনো সিগন্যালকে অনন্যভাবে একটি জোড় (Even) ও একটি বিজোড় (Odd) অংশে ভাগ করা যায়: **x_e(t) = [[x(t) + x(−t)|2]]** এবং **x_o(t) = [[x(t) − x(−t)|2]]** (x_e(−t) = x_e(t), x_o(−t) = −x_o(t), এবং x_o(0) = 0!)। প্রতিসম সীমায় ∫(−a to a) x_o(t) dt = 0।',
          'Energy Signal: মোট শক্তি **E = ∫(−∞ to ∞) ∣x(t)∣² dt** (DT: **Σ ∣x[n]∣²**)। যদি **0 < E < ∞** হয় তবে তা Energy Signal এবং এর গড় পাওয়ার সর্বদা **P = 0** (উদাহরণ: e^(−at) u(t), rectangular pulse, (0.5)^n u[n])।',
          'Power Signal: গড় পাওয়ার **P = lim(T→∞) [[1|2T]] ∫(−T to T) ∣x(t)∣² dt** (পিরিয়ডিকে [[1|T₀]] ∫(T₀) ∣x(t)∣² dt)। যদি **0 < P < ∞** হয় তবে তা Power Signal এবং এর মোট শক্তি **E = ∞** (উদাহরণ: A cos(ω₀t) ⇒ P = [[A²|2]], DC A ⇒ P = A², unit step u(t) ⇒ P = 0.5)।',
          'Neither Energy nor Power: একটি সিগন্যাল কখনোই একইসাথে Energy ও Power হতে পারে না, তবে **উভয়ই না** হতে পারে! যেমন: Ramp r(t) = t u(t), growing exponential e^(+at) u(t) (E = ∞ এবং P = ∞)।'
        ]
      },
      {
        heading: 'Elementary Signals: Unit Impulse δ(t), Unit Step u(t), Unit Ramp r(t) & Key Properties',
        body: 'যে কোনো জটিল সিগন্যালকে ওজনযুক্ত Impulse বা Step সিগন্যালের সমষ্টি হিসেবে ভাঙা যায় — তাই LTI সিস্টেম বিশ্লেষণে δ(t), u(t) ও r(t) হলো মূল বিল্ডিং ব্লক।',
        bullets: [
          'Continuous Unit Impulse (Dirac Delta δ(t)): t ≠ 0-তে δ(t) = 0 এবং মোট ক্ষেত্রফল **∫(−∞ to ∞) δ(t) dt = 1**। (Discrete Unit Sample: δ[n] = 1 যখন n = 0, অন্যথায় 0)।',
          'Sifting Property (সবচেয়ে ব্যবহৃত!): **∫(−∞ to ∞) f(t) δ(t − t₀) dt = f(t₀)**। গুণফল ধর্ম: f(t) δ(t − t₀) = f(t₀) δ(t − t₀)। (DT: Σ x[k] δ[n − k] = x[n])।',
          'Time-Scaling Property (BUET প্রিয় ফাঁদ!): **δ(a t) = [[1|∣a∣]] δ(t)** এবং **δ(a t + b) = [[1|∣a∣]] δ(t + [[b|a]])**! (অবশ্যই পরম মান ∣a∣ নেবে — ঋণাত্মক −1 নয়; δ(−t) = δ(t) একটি Even সিগন্যাল!)।',
          'Unit Step u(t) ও Relationship: t ≥ 0-তে u(t) = 1, t < 0-তে 0। এদের ক্যালকুলাস সম্পর্ক: **δ(t) = [[d u(t)|dt]]**, **u(t) = [[d r(t)|dt]] = ∫(−∞ to t) δ(τ) dτ**, এবং **r(t) = t u(t) = ∫(−∞ to t) u(τ) dτ**।',
          'Discrete সম্পর্ক: δ[n] = u[n] − u[n − 1] (First Difference) এবং u[n] = Σ(k=−∞ to n) δ[k] (Running Sum)।',
          'Signum & Rectangular Pulse: sgn(t) = 2 u(t) − 1 (+1 for t>0, −1 for t<0); rect(t/τ) = u(t + τ/2) − u(t − τ/2) (মোট প্রস্থ τ, ক্ষেত্রফল τ)।'
        ]
      },
      {
        heading: 'Independent Variable Operations: Time Shifting, Scaling & Reversal (Precedence Rule!)',
        body: 'যেকোনো যৌগিক রূপান্তর **y(t) = x(a t + b)** আঁকার সময় ক্রমের সামান্য ভুলেই পুরো গ্রাফ ও সীমা ভুল হয়ে যায়। সর্বদা সঠিক Precedence Rule মেনে কাজ করতে হয়।',
        bullets: [
          'Time Shifting: x(t − t₀) মানে **t₀ পরিমাণ ডানে** (Delay / Lag); x(t + t₀) মানে **t₀ পরিমাণ বামে** (Advance / Lead)। (DT-তেও একই: x[n − 2] = 2 স্যাম্পল ডানে)।',
          'Time Scaling: x(a t) যেখানে **∣a∣ > 1** ⇒ সময়-অক্ষে **সংকোচন (Compression by a)**; **0 < ∣a∣ < 1** ⇒ **প্রসারণ (Expansion by 1/a)**। (গুরুত্বপূর্ণ: DT-তে x[2n] কে Decimation/Downsampling বলে, কিছু ডেটা হারিয়ে যায়!)।',
          'Time Reversal (Folding): x(−t) মানে y-অক্ষের সাপেক্ষে প্রতিফলন (Mirror image)।',
          'সঠিক Precedence Rule — x(a t + b): **ধাপ ১: আগে Shift (t → t + b)** করে x(t + b) আঁকো; **ধাপ ২: পরে Scale/Reverse (t → a t)** করে x(a t + b) আঁকো!',
          'বিকল্প পদ্ধতি (Factoring Out a): **x(a t + b) = x[a (t + [[b|a]])]** — এতে **আগে Scale (a t)** করে পরে **b/a পরিমাণ Shift** করতে হয়! (সর্বদা Shift-first পদ্ধতি সবচেয়ে সহজ ও ত্রুটিমুক্ত!)।',
          'দ্রুত সীমানা যাচাই: মূল x(t) যদি [t_1, t_2] ইন্টারভালে থাকে, তবে x(at + b)-এর নতুন সীমা সরাসরি **t_1 ≤ a t + b ≤ t_2** অসমতা সমাধান করলেই ১০০% নির্ভুলভাবে পাওয়া যায়!'
        ]
      },
      {
        heading: 'System Properties: Memoryless, Causal, Linear, Time-Invariant, BIBO Stable & Invertible',
        body: 'সিস্টেম হলো এমন একটি অপারেটর T যা ইনপুট x(t)-কে আউটপুট y(t) = T{x(t)}-এ রূপান্তর করে। সিস্টেমের ৬টি মৌলিক ধর্ম লিখিত পরীক্ষায় প্রমাণসহ চাওয়া হয়।',
        bullets: [
          'Memoryless (Static) বনাম Dynamic: যদি যেকোনো মুহূর্তে y(t_0) কেবল বর্তমান ইনপুট **x(t_0)**-এর ওপর নির্ভর করে (কোনো অতীত বা ভবিষ্যৎ মান নয়), তবে তা Memoryless (যেমন: y(t) = 3x(t) + x²(t); রোধক)। ক্যাপাসিটর/ইন্ডাক্টর, ইন্টিগ্রেটর বা y(t) = x(t−1) হলো Dynamic (Memoryযুক্ত)।',
          'Causal বনাম Non-Causal: আউটপুট y(t_0) যদি কেবল **বর্তমান ও অতীত** ইনপুটের (t ≤ t_0) ওপর নির্ভর করে তবে Causal। ভবিষ্যৎ মান (যেমন x(t+1), x(2t) for t>0, বা x(−t)) লাগলেই **Non-Causal**! (বাস্তব রিয়েল-টাইম সিস্টেম সর্বদা Causal হতে হয়)।',
          'Linearity (Superposition): অবশ্যই ২টি শর্ত একসাথে মানতে হবে — Homogeneity + Additivity ⇒ **T{a x_1 + b x_2} = a T{x_1} + b T{x_2}**। (গোল্ডেন চেক: **Zero-in → Zero-out!** তাই y(t) = 2x(t) + 5 একটি **Non-linear** affine সিস্টেম!)।',
          'Time-Invariance (TI): ইনপুটকে t₀ পরিমাণ সরালে আউটপুটও ঠিক t₀ পরিমাণ সরবে — **y_1(t) = T{x(t − t₀)} ≡ y(t − t₀)**। যদি সমীকরণে সময়ের সহগ **t** সরাসরি গুণ থাকে (t x(t)) বা স্কেলিং থাকে (x(2t), x(−t)), তবে তা **Time-Variant**!',
          'BIBO Stability: যেকোনো Bounded Input (∣x(t)∣ ≤ B_x < ∞)-এর জন্য যদি আউটপুটও Bounded (∣y(t)∣ ≤ B_y < ∞) থাকে তবে সিস্টেমটি BIBO Stable। উদাহরণ: y(t) = sin(x(t)) Stable; কিন্তু y(t) = ∫(−∞ to t) x(τ) dτ (ইন্টিগ্রেটর!) বা y(t) = t x(t) **Unstable**!',
          'Invertibility: ভিন্ন ইনপুটের জন্য সর্বদা ভিন্ন আউটপুট (One-to-One) পাওয়া গেলে Invertible (অর্থাৎ বিপরীত সিস্টেম H⁻¹ বিদ্যমান)। উদাহরণ: y(t) = 3x(t) ও y(t) = x(t−2) Invertible; কিন্তু y(t) = x²(t) বা y(t) = ∣x(t)∣ **Non-invertible** (sign হারিয়ে যায়!)।'
        ]
      },
      {
        heading: 'LTI Systems & Convolution Integral / Sum: Derivation, Properties & Methods',
        body: 'Linear Time-Invariant (LTI) সিস্টেমকে সম্পূর্ণরূপে বর্ণনা করে এর একটিমাত্র ফাংশন — **Impulse Response h(t)** (অথবা h[n]), অর্থাৎ δ(t) ইনপুট দিলে যা আউটপুট আসে। যেকোনো আর্বিট্রারি ইনপুটের আউটপুট সরাসরি **Convolution** দিয়ে নির্ণয় করা যায়!',
        diagram: 'fig-sig-lti-conv',
        bullets: [
          'Convolution Integral (CT): **y(t) = x(t) * h(t) = ∫(−∞ to ∞) x(τ) h(t − τ) dτ = ∫(−∞ to ∞) h(τ) x(t − τ) dτ**।',
          'Convolution Sum (DT): **y[n] = x[n] * h[n] = Σ(k=−∞ to ∞) x[k] h[n − k] = Σ(k=−∞ to ∞) h[k] x[n − k]**।',
          'বীজগাণিতিক ধর্মাবলি: (১) **Commutative:** x * h = h * x; (২) **Associative:** (x * h_1) * h_2 = x * (h_1 * h_2) (ক্যাসকেড সংযোগ ⇒ h_eq = h_1 * h_2!); (৩) **Distributive:** x * (h_1 + h_2) = x * h_1 + x * h_2 (সমান্তরাল সংযোগ ⇒ h_eq = h_1 + h_2!); (৪) **Identity:** x(t) * δ(t − t₀) = x(t − t₀)!',
          'সসীম দৈর্ঘ্যের শর্টকাট (BUET/BTCL প্রিয়!): x[n] যদি [n_1, n_2] (দৈর্ঘ্য L_x) ও h[n] যদি [m_1, m_2] (দৈর্ঘ্য L_h)-এ সংজ্ঞায়িত হয়, তবে y[n] শুরু হবে **n_1 + m_1**, শেষ হবে **n_2 + m_2**, এবং মোট দৈর্ঘ্য **L_y = L_x + L_h − 1**! (CT-তেও T_y = T_x + T_h!)।',
          'Sum-Check যাচাই (কনভোলিউশন ভুল ধরা!): সর্বদা **Σ y[n] = (Σ x[n]) × (Σ h[n])**! পরীক্ষার হলে ১০ সেকেন্ডে নিজের উত্তর ঠিক আছে কি না মিলিয়ে নিতে পারবে!',
          'Step Response s(t): ইনপুট u(t) দিলে আউটপুট **s(t) = ∫(−∞ to t) h(τ) dτ** (DT: s[n] = Σ(k=−∞ to n) h[k]) ⇒ উল্টোভাবে **h(t) = [[d s(t)|dt]]** এবং **h[n] = s[n] − s[n − 1]**!'
        ]
      },
      {
        heading: 'LTI System Properties Directly from Impulse Response h(t) / h[n]',
        body: 'LTI সিস্টেমে বারবার ইনপুট বসিয়ে পরীক্ষা করার দরকার নেই — কেবল **h(t)** বা **h[n]** দেখেই সিস্টেমের Memoryless, Causality, BIBO Stability ও Invertibility তাৎক্ষণিকভাবে বলে দেওয়া যায়!',
        bullets: [
          'Memoryless LTI: CT-তে **h(t) = K δ(t)** (মূলবিন্দু ছাড়া সর্বত্র শূন্য); DT-তে **h[n] = K δ[n]** (n ≠ 0-তে শূন্য)।',
          'Causal LTI: CT-তে **h(t) = 0 সকল t < 0-এর জন্য**; DT-তে **h[n] = 0 সকল n < 0-এর জন্য**। (যেমন h(t) = e^(−2t) u(t) Causal, কিন্তু e^(−2∣t∣) Non-causal!)।',
          'BIBO Stable LTI (Absolute Integrability/Summability): CT-তে **∫(−∞ to ∞) ∣h(t)∣ dt < ∞**; DT-তে **Σ(n=−∞ to ∞) ∣h[n]∣ < ∞**। (গোল্ডেন নিয়ম: h(t) = e^(−at) u(t) স্ট্যাবল যদি a > 0; h[n] = r^n u[n] স্ট্যাবল যদি **∣r∣ < 1**!)।',
          'Causal + Stable একসাথে: উদাহরণস্বরূপ h(t) = u(t) (ইন্টিগ্রেটর) Causal কিন্তু **Unstable** (∫₀^∞ 1 dt = ∞); h(t) = e^(−2∣t∣) Non-causal কিন্তু **Stable** (∫ = 1 < ∞)!',
          'Invertible LTI: একটি inverse impulse response h_inv(t) থাকবে যেন **h(t) * h_inv(t) = δ(t)** (যেমন ডেরিভেটিভ ও ইন্টিগ্রেটর পরস্পর inverse!)।',
          'Graphical Convolution ৪টি ধাপ: (১) x(τ) ও h(τ) আঁকো; (২) h(−τ) Fold করো; (৩) t পরিমাণ ডানে সরিয়ে h(t − τ) বানাও; (৪) Overlap অঞ্চল অনুযায়ী প্রতিটি কেসের ইন্টিগ্রাল বের করো (দুটি সমান প্রস্থের আয়তাকার পালসের কনভোলিউশন = **ত্রিভুজ**, অসমান প্রস্থ হলে = **ট্রাপিজয়েড**!)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 7.1: Signal Classifications & Quick Test Criteria (CT vs DT)',
        headers: ['Signal Type', 'Continuous-Time (CT) Rule', 'Discrete-Time (DT) Rule', 'Classic Example', 'Exam Note / Trap'],
        rows: [
          ['Periodic', 'x(t + T₀) = x(t); T₁/T₂ rational', 'ω₀ / (2π) = m / N (rational!)', 'cos(4πt), cos(πn/4)', 'cos(2n) is Aperiodic in DT!'],
          ['Aperiodic', 'Ratio of periods irrational', 'ω₀ / (2π) irrational', 'cos(2t) + sin(πt), e^(−t)u(t)', 'All decaying exponentials'],
          ['Even Signal', 'x(−t) = x(t)', 'x[−n] = x[n]', 'cos(ωt), t², δ(t), e^(−∣t∣)', 'Symmetric about y-axis'],
          ['Odd Signal', 'x(−t) = −x(t)', 'x[−n] = −x[n]', 'sin(ωt), t³, sgn(t)', 'Always x_o(0) = 0!'],
          ['Energy Signal', '0 < ∫∣x(t)∣² dt < ∞ (P = 0)', '0 < Σ∣x[n]∣² < ∞ (P = 0)', 'e^(−at)u(t), rect(t), (0.5)^n u[n]', 'Finite duration bounded ⇒ Energy'],
          ['Power Signal', '0 < avg ∫∣x(t)∣² dt < ∞ (E = ∞)', '0 < avg Σ∣x[n]∣² < ∞ (E = ∞)', 'A cos(ωt) [P=A²/2], u(t) [P=0.5]', 'All non-zero periodic ⇒ Power'],
          ['Neither E nor P', 'E = ∞ AND P = ∞', 'E = ∞ AND P = ∞', 't u(t), e^(+t) u(t)', 'Unbounded growing signals'],
          ['Causal Signal', 'x(t) = 0 for t < 0', 'x[n] = 0 for n < 0', 'e^(−2t) u(t), u[n]', 'Zero for negative time']
        ]
      },
      {
        title: 'Table 7.2: Common Systems — Complete 6-Property Classification Matrix',
        headers: ['System Equation', 'Memoryless?', 'Causal?', 'Linear?', 'Time-Inv.?', 'BIBO Stable?', 'Invertible?'],
        rows: [
          ['y(t) = 3 x(t)', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes (x = y/3)'],
          ['y(t) = 2 x(t) + 5', 'Yes', 'Yes', 'NO (offset!)', 'Yes', 'Yes', 'Yes'],
          ['y(t) = x²(t)', 'Yes', 'Yes', 'NO', 'Yes', 'Yes', 'NO (± sign lost)'],
          ['y(t) = t x(t)', 'Yes', 'Yes', 'Yes', 'NO (factor t)', 'NO (t → ∞)', 'NO (at t=0)'],
          ['y(t) = x(t − 3)', 'NO (delay)', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes (shift +3)'],
          ['y(t) = x(t + 2)', 'NO (adv.)', 'NO (future!)', 'Yes', 'Yes', 'Yes', 'Yes (shift −2)'],
          ['y(t) = x(2 t)', 'NO', 'NO (t > 0)', 'Yes', 'NO (scaling)', 'Yes', 'Yes (CT only)'],
          ['y(t) = ∫(−∞ to t) x(τ) dτ', 'NO', 'Yes', 'Yes', 'Yes', 'NO (step→ramp)', 'Yes (diff.)'],
          ['y(t) = sin(x(t))', 'Yes', 'Yes', 'NO', 'Yes', 'Yes (∣y∣≤1)', 'NO (periodic)']
        ]
      },
      {
        title: 'Table 7.3: Essential Convolution Pairs & LTI Impulse Response Rules',
        headers: ['Input x(t) / x[n]', 'Impulse Response h(t) / h[n]', 'Output y = x * h', 'Key Property / Check'],
        rows: [
          ['x(t)', 'δ(t − t₀)', 'x(t − t₀)', 'Shifting (Identity) property'],
          ['x(t)', 'u(t)', '∫(−∞ to t) x(τ) dτ', 'Running integrator'],
          ['u(t)', 'u(t)', 't u(t) = r(t)', 'Unit ramp'],
          ['e^(−at) u(t)', 'e^(−bt) u(t)  (a ≠ b)', '[1/(b−a)] [e^(−at) − e^(−bt)] u(t)', 'Causal & stable if a, b > 0'],
          ['e^(−at) u(t)', 'e^(−at) u(t)  (a = b)', 't e^(−at) u(t)', 'Repeated pole response'],
          ['rect(t/T)', 'rect(t/T)', 'Triangle (base 2T, peak T)', 'Equal-width pulses'],
          ['u[n]', 'u[n]', '(n + 1) u[n]', 'DT unit ramp'],
          ['a^n u[n]', 'u[n]  (∣a∣ < 1)', '[(1 − a^(n+1))/(1 − a)] u[n]', 'Step response of 1st-order IIR'],
          ['Len L_x', 'Len L_h', 'Len L_y = L_x + L_h − 1', 'Σy = (Σx)(Σh) quick check!']
        ]
      }
    ],
    formulas: [
      { name: 'Fundamental Period (CT & DT)', eq: 'CT: T₀ = [[2π|ω₀]]  |  DT: [[ω₀|2π]] = [[m|N₀]]  (m, N₀ ∈ ℤ, coprime)', note: 'Sum periodic iff T₁/T₂ is rational' },
      { name: 'Even & Odd Decomposition', eq: 'x_e(t) = [[x(t) + x(−t)|2]]  |  x_o(t) = [[x(t) − x(−t)|2]]', note: 'x(t) = x_e(t) + x_o(t); x_o(0) = 0' },
      { name: 'Signal Energy & Average Power', eq: 'E = ∫(−∞ to ∞) ∣x(t)∣² dt  |  P = lim(T→∞) [[1|2T]] ∫(−T to T) ∣x(t)∣² dt', note: 'Energy: 0<E<∞, P=0; Power: 0<P<∞, E=∞' },
      { name: 'Impulse Sifting & Scaling', eq: '∫ f(t) δ(t − t₀) dt = f(t₀)  |  δ(a t + b) = [[1|∣a∣]] δ(t + [[b|a]])', note: 'Always take absolute value ∣a∣!' },
      { name: 'Step, Impulse & Ramp Links', eq: 'δ(t) = [[du(t)|dt]]  |  u(t) = [[dr(t)|dt]]  |  δ[n] = u[n] − u[n − 1]', note: 'CT derivative ↔ DT first difference' },
      { name: 'Time Transformation Precedence', eq: 'y(t) = x(a t + b) = x[a (t + [[b|a]])]', note: 'Shift by b first, then scale/reverse by a' },
      { name: 'Convolution Integral & Sum', eq: 'y(t) = ∫(−∞ to ∞) x(τ) h(t − τ) dτ  |  y[n] = Σ(k=−∞ to ∞) x[k] h[n − k]', note: 'Commutative, associative, distributive' },
      { name: 'Finite Convolution Length & Sum', eq: 'L_y = L_x + L_h − 1  |  Σ y[n] = (Σ x[n]) (Σ h[n])', note: 'Start = n_1 + m_1; End = n_2 + m_2' },
      { name: 'LTI Causality & BIBO Stability', eq: 'Causal: h(t) = 0 (t < 0)  |  Stable: ∫(−∞ to ∞) ∣h(t)∣ dt < ∞  (DT: Σ∣h[n]∣ < ∞)', note: 'r^n u[n] stable iff ∣r∣ < 1' },
      { name: 'Step & Impulse Response Link', eq: 's(t) = ∫(−∞ to t) h(τ) dτ  |  h(t) = [[ds(t)|dt]]  |  h[n] = s[n] − s[n − 1]', note: 's[n] = Σ(k=−∞ to n) h[k]' }
    ],
    workedExamples: [
      {
        title: 'Example 7.1: Periodicity (CT vs DT) & Even/Odd Signal Decomposition',
        problem: 'Part (a): Test periodicity and find fundamental period if periodic: (i) x_1(t) = 3 cos(4π t) + 5 sin(6π t), (ii) x_2(t) = cos(2t) + sin(πt), (iii) x_3[n] = cos(πn/4) + sin(3πn/8), (iv) x_4[n] = cos(2n). Part (b): Find the even and odd parts of x(t) = 2 + 3t + 4t².',
        steps: `Part (a) — Periodicity Check:

Step 1 (x_1(t) = 3 cos(4πt) + 5 sin(6πt)):
T_1 = [[2π|4π]] = [[1|2]] s,  T_2 = [[2π|6π]] = [[1|3]] s
Ratio [[T_1|T_2]] = [[3|2]] (Rational ⇒ **Periodic!**)
T₀ = LCM([[1|2]], [[1|3]]) = [[LCM(1,1)|GCD(2,3)]] = ==1.0 s==

Step 2 (x_2(t) = cos(2t) + sin(πt)):
T_1 = [[2π|2]] = π s,  T_2 = [[2π|π]] = 2 s
Ratio [[T_1|T_2]] = [[π|2]] (Irrational ⇒ ==Aperiodic!==)

Step 3 (x_3[n] = cos(πn/4) + sin(3πn/8)):
[[ω_1|2π]] = [[1|8]] ⇒ N_1 = 8;  [[ω_2|2π]] = [[3|16]] ⇒ N_2 = 16
N₀ = LCM(8, 16) = ==16 samples== (**Periodic!**)

Step 4 (x_4[n] = cos(2n)):
[[ω₀|2π]] = [[2|2π]] = [[1|π]] (Irrational ⇒ ==Aperiodic in DT!==)

Part (b) — Even & Odd Decomposition of x(t) = 2 + 3t + 4t²:
x(−t) = 2 − 3t + 4t²
x_e(t) = [[x(t) + x(−t)|2]] = ==2 + 4t²== (even powers!)
x_o(t) = [[x(t) − x(−t)|2]] = ==3t== (odd powers!)

Answer: (i) T₀ = ==1.0 s==, (ii) ==Aperiodic==, (iii) N₀ = ==16==, (iv) ==Aperiodic==; x_e(t) = ==2 + 4t²==, x_o(t) = ==3t==`,
        shortcut: 'ভগ্নাংশের LCM = LCM(লব) / GCD(হর)! আর বহুপদী ফাংশনে জোড় ঘাতের পদগুলো সরাসরি x_e(t) এবং বিজোড় ঘাতের পদগুলো সরাসরি x_o(t)!'
      },
      {
        title: 'Example 7.2: Energy vs Power Signal Classification (5 Classic Cases)',
        problem: 'Classify each signal as an Energy signal, Power signal, or Neither, and compute its energy E or average power P: (a) x_1(t) = 4 e^(−2t) u(t), (b) x_2(t) = 6 cos(10t + π/6), (c) x_3(t) = u(t), (d) x_4(t) = t u(t), (e) x_5[n] = (0.5)^n u[n].',
        steps: `Step 1 — x_1(t) = 4 e^(−2t) u(t):
E = ∫₀^∞ (4 e^(−2t))² dt = 16 ∫₀^∞ e^(−4t) dt = 16 × [[1|4]] = ==4 J==
0 < E < ∞ ⇒ **Energy Signal** (P = 0)

Step 2 — x_2(t) = 6 cos(10t + π/6):
Sinusoid of amplitude A = 6 (phase shift does not affect power!)
P = [[A²|2]] = [[36|2]] = ==18 W==
0 < P < ∞ ⇒ **Power Signal** (E = ∞)

Step 3 — x_3(t) = u(t):
P = lim(T→∞) [[1|2T]] ∫₀^T 1² dt = lim(T→∞) [[T|2T]] = ==0.5 W==
0 < P < ∞ ⇒ **Power Signal** (E = ∞)

Step 4 — x_4(t) = t u(t) (Unit Ramp):
E = ∫₀^∞ t² dt = ∞
P = lim(T→∞) [[1|2T]] ∫₀^T t² dt = lim(T→∞) [[T²|6]] = ∞
⇒ **Neither Energy nor Power Signal!**

Step 5 — x_5[n] = (0.5)^n u[n]:
E = Σ(n=0 to ∞) (0.25)^n = [[1|1 − 0.25]] = [[4|3]] = ==1.333==
0 < E < ∞ ⇒ **Energy Signal** (P = 0)

Answer: (a) Energy, E = ==4 J==; (b) Power, P = ==18 W==; (c) Power, P = ==0.5 W==; (d) ==Neither==; (e) Energy, E = ==4/3==`,
        shortcut: 'দ্রুত নিয়ম: সাইনুসয়েড cos(ωt+φ) ⇒ সর্বদা Power (A²/2); Unit Step u(t) ⇒ Power (0.5); Decaying exponential (t≥0) ⇒ Energy; Ramp t u(t) ⇒ Neither!'
      },
      {
        title: 'Example 7.3: Impulse Sifting, Scaling & Signal Transformation Precedence',
        problem: 'Evaluate: (a) I_1 = ∫(−∞ to ∞) (t² + 3t + 5) δ(t − 2) dt, and (b) I_2 = ∫(−∞ to ∞) e^(−t) δ(2t − 6) dt. Part (c): If x(t) is non-zero only on 0 ≤ t ≤ 4, find the exact support interval of y(t) = x(−2t + 4) using the precedence rule and verify algebraically.',
        steps: `Part (a) — Sifting Property:
Formula: ∫(−∞ to ∞) f(t) δ(t − t₀) dt = f(t₀)
Here t₀ = 2 ⇒ I_1 = 2² + 3(2) + 5 = 4 + 6 + 5 = ==15==

Part (b) — Scaling + Sifting:
Formula: δ(a t − b) = [[1|∣a∣]] δ(t − [[b|a]])
δ(2t − 6) = [[1|2]] δ(t − 3)
I_2 = [[1|2]] ∫(−∞ to ∞) e^(−t) δ(t − 3) dt = [[1|2]] e^(−3) = 0.5 × 0.04979 = ==0.02489==

Part (c) — Transformation Precedence for y(t) = x(−2t + 4):
Step 1 (Shift first: t → t + 4):
x(t) on [0, 4] ⇒ x(t + 4) shifts LEFT by 4 ⇒ support is [−4, 0]

Step 2 (Scale & Reverse: t → −2t):
Divide endpoints by −2 (and swap order due to reversal!):
[[0|−2]] = 0,  [[−4|−2]] = 2 ⇒ new support is ==[0, 2]==

Algebraic Verification:
0 ≤ −2t + 4 ≤ 4 ⇒ −4 ≤ −2t ≤ 0 ⇒ 0 ≤ t ≤ 2 ✓

Answer: (a) I_1 = ==15==; (b) I_2 = ==0.02489==; (c) Support = ==[0, 2]==`,
        shortcut: 'যেকোনো x(at + b)-এর নতুন সীমা বের করতে কখনো আন্দাজ করবে না — সরাসরি t_1 ≤ at + b ≤ t_2 অসমতা সমাধান করলেই ১০০% সঠিক সীমা বের হয়!'
      },
      {
        title: 'Example 7.4: System Properties & LTI Impulse Response Stability/Causality',
        problem: 'Part (a): Determine Memoryless, Causal, Linear, Time-Invariant, and BIBO Stable properties for (i) y(t) = t x(t) and (ii) y(t) = x(2t). Part (b): Test Causality and BIBO Stability for LTI systems with impulse responses: (i) h_1(t) = e^(−3t) u(t), (ii) h_2(t) = e^(−2∣t∣), (iii) h_3(t) = e^(2t) u(t), and (iv) h_4[n] = (0.8)^n u[n].',
        diagram: 'fig-sig-lti-conv',
        steps: `Part (a) — Input-Output Systems:
(i) y(t) = t x(t):
• Memoryless: **Yes** (only depends on x at present t)
• Causal: **Yes**
• Linear: **Yes** (t[ax_1+bx_2] = a[tx_1] + b[tx_2])
• Time-Invariant: **NO** (explicit factor t ⇒ y_1(t) = t x(t−t₀) ≠ (t−t₀) x(t−t₀))
• BIBO Stable: **NO** (if x(t) = 1 bounded, y(t) = t → ∞ as t → ∞!)

(ii) y(t) = x(2t):
• Memoryless: **NO** (at t = 1, needs x(2))
• Causal: **NO** (needs future input for t > 0)
• Linear: **Yes**
• Time-Invariant: **NO** (time scaling is always time-variant!)
• BIBO Stable: **Yes** (∣y(t)∣ = ∣x(2t)∣ ≤ B_x)

Part (b) — LTI Systems from h(t) / h[n]:
(i) h_1(t) = e^(−3t) u(t):
h_1(t) = 0 for t < 0 ⇒ **Causal**;  ∫₀^∞ e^(−3t) dt = [[1|3]] < ∞ ⇒ **BIBO Stable**

(ii) h_2(t) = e^(−2∣t∣):
h_2(t) ≠ 0 for t < 0 ⇒ **Non-Causal**;  ∫(−∞ to ∞) e^(−2∣t∣) dt = 2 × [[1|2]] = 1 < ∞ ⇒ **BIBO Stable**

(iii) h_3(t) = e^(2t) u(t):
h_3(t) = 0 for t < 0 ⇒ **Causal**;  ∫₀^∞ e^(2t) dt = ∞ ⇒ **UNSTABLE**

(iv) h_4[n] = (0.8)^n u[n]:
h_4[n] = 0 for n < 0 ⇒ **Causal**;  Σ₀^∞ (0.8)^n = [[1|1 − 0.8]] = ==5 < ∞== ⇒ **BIBO Stable**

Answer: h_1 & h_4 = ==Causal & Stable==; h_2 = ==Non-causal & Stable==; h_3 = ==Causal & Unstable==`,
        shortcut: 'গোল্ডেন শর্টকাট: সমীকরণে কেবল t গুণ থাকলেই System Time-Variant এবং প্রায়ই Unstable! আর h[n] = r^n u[n] স্ট্যাবল হবে কেবল ∣r∣ < 1 হলে!'
      },
      {
        title: 'Example 7.5: Discrete-Time Tabular Convolution & Continuous-Time Exponential Convolution',
        problem: 'Part (a): Compute the linear convolution y[n] = x[n] * h[n] where x[n] = {1, 2, 3} starting at n = 0, and h[n] = {2, −1, 1, 2} starting at n = −1. Verify length and sum-check. Part (b): Compute the CT convolution y(t) = x(t) * h(t) for x(t) = e^(−2t) u(t) and h(t) = e^(−4t) u(t), and find the peak value.',
        steps: `Part (a) — Discrete-Time Convolution:
x[n]: indices [0, 2], length L_x = 3
h[n]: indices [−1, 2], length L_h = 4
Output length: L_y = L_x + L_h − 1 = 3 + 4 − 1 = ==6==
Start index: 0 + (−1) = ==−1==,  End index: 2 + 2 = ==4==

Step 1 (Tabular Multiply & Anti-Diagonal Sum):
Row x = 1:   [  2,  −1,   1,   2 ]
Row x = 2:       [   4,  −2,   2,   4 ]
Row x = 3:           [   6,  −3,   3,   6 ]

Sum columns:
• n = −1: 2 = ==2==
• n =  0: −1 + 4 = ==3==
• n =  1: 1 − 2 + 6 = ==5==
• n =  2: 2 + 2 − 3 = ==1==
• n =  3: 4 + 3 = ==7==
• n =  4: 6 = ==6==

y[n] = =={2, 3, 5, 1, 7, 6}==  (origin arrow ↑ at n = 0, value 3!)

Step 2 (Sum-Check Verification):
(Σ x[n]) × (Σ h[n]) = (1+2+3) × (2−1+1+2) = 6 × 4 = 24
Σ y[n] = 2 + 3 + 5 + 1 + 7 + 6 = 24 ✓ (100% নির্ভুল!)

Part (b) — Continuous-Time Convolution:
For t < 0: y(t) = 0 (both signals causal!)
For t ≥ 0:
y(t) = ∫₀^t e^(−2τ) e^(−4(t − τ)) dτ = e^(−4t) ∫₀^t e^(2τ) dτ
= e^(−4t) [ [[e^(2t) − 1|2]] ] = ==0.5 [e^(−2t) − e^(−4t)] u(t)==

Peak time (dy/dt = 0):
−2 e^(−2t_p) + 4 e^(−4t_p) = 0 ⇒ e^(2t_p) = 2 ⇒ t_p = [[ln 2|2]] = ==0.3466 s==
y_max = 0.5 [0.5 − 0.25] = ==0.125==

Answer: (a) y[n] = =={2, 3↑, 5, 1, 7, 6}==; (b) y(t) = ==0.5[e^(−2t) − e^(−4t)] u(t)==, y_max = ==0.125==`,
        shortcut: 'DT কনভোলিউশন করার পর পরীক্ষার হলে অবশ্যই ১০ সেকেন্ডের Sum-Check দেবে: Σ y = (Σ x)(Σ h)! এক সংখ্যার যোগের ভুলও সঙ্গে সঙ্গে ধরা পড়বে!'
      }
    ],
    setterTraps: [
      'DT-তে cos(2n) Aperiodic ফাঁদ: CT-তে cos(2t) অবশ্যই পিরিয়ডিক (T₀ = π s)। কিন্তু Discrete-Time-এ ω₀/(2π) = 1/π একটি অমূলদ সংখ্যা বলে cos(2n) কখনোই পুনরাবৃত্ত হয় না — এটি Aperiodic!',
      'Impulse Scaling-এ ঋণাত্মক চিহ্ন ফাঁদ: δ(−2t) ≠ −(1/2)δ(t)! সূত্রটি হলো δ(at) = (1/∣a∣)δ(t), তাই সর্বদা পরম মান ∣a∣ নিতে হয়: δ(−2t) = +(1/2) δ(t)।',
      'y(t) = 2x(t) + 5 একটি NON-LINEAR সিস্টেম: দেখতে y = mx + c সরলরেখা হলেও Zero-input → Zero-output শর্ত লঙ্ঘন করে (x = 0 দিলে y = 5 ≠ 0)! তাই এটি Affine, কিন্তু Linear নয়।',
      'y(t) = t x(t) ও y(t) = ∫ x(τ) dτ স্ট্যাবিলিটি ফাঁদ: y(t) = t x(t) Memoryless ও Linear হলেও Unstable (t→∞)। আবার ইন্টিগ্রেটর Causal ও Linear হলেও Unstable (বাউন্ডেড u(t) দিলে আনবাউন্ডেড ramp t u(t) দেয়!)।',
      'Causal বনাম Memoryless গুলিয়ে ফেলা: সব Memoryless সিস্টেম অবশ্যই Causal, কিন্তু সব Causal সিস্টেম Memoryless নয়! (যেমন y(t) = x(t − 1) Causal, তবে Dynamic/Memoryযুক্ত)।',
      'Convolution Origin (n = 0) ভুলে যাওয়া: y[n]-এর সংখ্যাগুলো ঠিক বের করেও অনেকে n = 0-এর তীরচিহ্ন (arrow) দিতে ভুলে যায়! মনে রাখো: y শুরু হয় (x-এর start + h-এর start) ইনডেক্সে।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Signals & LTI সমস্যায় ৪ ধাপে এগিয়ে যাও: (১) ডোমেইন ও ক্লাস চেনো — CT না DT? DT পিরিয়ডিসিটিতে ω₀/(2π) মূলদ কি না চেক করো; Energy হলে 0<E<∞, Power হলে 0<P<∞; (২) রূপান্তর ও ইম্পালসে শৃঙ্খলা রাখো — x(at+b)-এর সীমা সরাসরি অসমতা t₁ ≤ at+b ≤ t₂ থেকে বের করো; δ(at+b) এ 1/∣a∣ বসাও; (৩) সিস্টেম ধর্ম প্রমাণে কাউন্টার-এক্সাম্পল ধরো — Linearity-তে আগে zero-in চেক করো, TI-তে t গুণ আছে কি না দেখো, BIBO-তে u(t) বা 1 দিয়ে দেখো; (৪) কনভোলিউশনে শুরুতেই দৈর্ঘ্য L_x + L_h − 1 ও start index (n₁+m₁) নির্ধারণ করো এবং শেষে Σy = (Σx)(Σh) দিয়ে যাচাই করো।',
    mcqs: [
      {
        q: 'The discrete-time signal x[n] = cos(2n) is:',
        options: ['Aperiodic', 'Periodic with N = π', 'Periodic with N = 2', 'Periodic with N = 2π'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'DT periodicity শর্ত: [[ω₀|2π]] = [[2|2π]] = [[1|π]]\nযা অমূলদ (Irrational)! তাই cos(2n) হলো ==Aperiodic==।'
      },
      {
        q: 'The fundamental period of x(t) = 2 cos(3πt) + 4 sin(5πt) is:',
        options: ['2.0 s', '1.0 s', '0.5 s', '1/15 s'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'T_1 = [[2π|3π]] = [[2|3]] s,  T_2 = [[2π|5π]] = [[2|5]] s\nT₀ = LCM([[2|3]], [[2|5]]) = [[LCM(2,2)|GCD(3,5)]] = [[2|1]] = ==2.0 s=='
      },
      {
        q: 'The fundamental period of the discrete-time signal x[n] = e^(j 3πn / 5) is:',
        options: ['10', '5', '3', '6'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: '[[ω₀|2π]] = [[3π/5|2π]] = [[3|10]] (coprime!)\nসুতরাং fundamental period N₀ = ==10=='
      },
      {
        q: 'For ANY odd signal x_o(t), its value at the origin t = 0 is always:',
        options: ['0', '1', '−1', 'Undefined'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Odd শর্ত: x_o(−t) = −x_o(t); t = 0 বসালে x_o(0) = −x_o(0) ⇒ 2 x_o(0) = 0 ⇒ x_o(0) = ==0=='
      },
      {
        q: 'The signal x(t) = 4 sin(100π t + π/4) is classified as:',
        options: ['Power signal with P = 8 W', 'Energy signal with E = 8 J', 'Power signal with P = 16 W', 'Neither energy nor power'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'Sinusoid ⇒ Power signal: P = [[A²|2]] = [[4²|2]] = [[16|2]] = ==8 W=='
      },
      {
        q: 'The total energy of the causal decaying exponential x(t) = e^(−5t) u(t) is:',
        options: ['0.1 J', '0.2 J', '0.5 J', '∞'],
        ans: 0,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'E = ∫₀^∞ e^(−10t) dt = [[1|10]] = ==0.1 J== (Energy Signal!)'
      },
      {
        q: 'The unit ramp signal x(t) = t u(t) is classified as:',
        options: ['Neither energy nor power signal', 'Energy signal', 'Power signal', 'Periodic signal'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 't u(t)-এর ক্ষেত্রে E = ∞ এবং P = lim(T→∞) [[T²|6]] = ∞।\nতাই এটি ==Neither energy nor power signal==।'
      },
      {
        q: 'The scaled Dirac delta function δ(−4t) is equal to:',
        options: ['(1/4) δ(t)', '−(1/4) δ(t)', '4 δ(t)', '−4 δ(t)'],
        ans: 0,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'Scaling property: δ(a t) = [[1|∣a∣]] δ(t)\nএখানে ∣a∣ = ∣−4∣ = 4 ⇒ ==(1/4) δ(t)=='
      },
      {
        q: 'The value of the integral ∫(−∞ to ∞) (t³ + 2t + 1) δ(t − 2) dt is:',
        options: ['13', '9', '5', '1'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'Sifting property: t = 2 বসালে:\n2³ + 2(2) + 1 = 8 + 4 + 1 = ==13=='
      },
      {
        q: 'The derivative of the continuous-time unit step function u(t) is:',
        options: ['Unit impulse δ(t)', 'Unit ramp r(t)', 'Signum sgn(t)', 'Zero'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'মৌলিক সম্পর্ক: [[d u(t)|dt]] = ==δ(t)== (এবং ∫(−∞ to t) δ(τ) dτ = u(t))'
      },
      {
        q: 'If x(t) is non-zero for 2 ≤ t ≤ 6, then x(2t) is non-zero for:',
        options: ['1 ≤ t ≤ 3', '4 ≤ t ≤ 12', '2 ≤ t ≤ 6', '0 ≤ t ≤ 4'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: '2 ≤ 2t ≤ 6 ⇒ 2 দিয়ে ভাগ করলে ==1 ≤ t ≤ 3== (Compression by factor 2!)'
      },
      {
        q: 'The system described by y(t) = 3 x(t) + 4 is:',
        options: ['Non-linear, time-invariant, causal, memoryless', 'Linear, time-invariant, causal, memoryless', 'Linear, time-variant, causal', 'Non-linear, non-causal'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 'x = 0 দিলে y = 4 ≠ 0 (Zero-in Zero-out ব্যর্থ) ⇒ ==Non-linear==; বাকি সব ধর্ম (TI, causal, memoryless) সিদ্ধ।'
      },
      {
        q: 'The system y(t) = x(t − 2) + x(t + 1) is:',
        options: ['Linear, time-invariant, non-causal', 'Linear, time-invariant, causal', 'Non-linear, time-invariant, non-causal', 'Linear, time-variant, causal'],
        ans: 0,
        examTag: 'PGCB AE',
        tag: 'PGCB AE',
        exp: 'x(t + 1) ভবিষ্যৎ ইনপুট প্রয়োজন করে ⇒ ==Non-causal==; আর এটি অবশ্যই Linear ও Time-Invariant।'
      },
      {
        q: 'Which of the following systems is BIBO UNSTABLE?',
        options: ['y(t) = t x(t)', 'y(t) = cos(x(t))', 'y(t) = x(t − 5)', 'y(t) = e^(−∣x(t)∣)'],
        ans: 0,
        examTag: 'DPDC AE',
        tag: 'DPDC AE',
        exp: 'Bounded ইনপুট x(t) = 1 দিলে y(t) = t → ∞ (যখন t → ∞)!\nতাই **y(t) = ==t x(t)==** BIBO Unstable।'
      },
      {
        q: 'If x[n] has length 5 and h[n] has length 4, the length of their linear convolution y[n] = x[n] * h[n] is:',
        options: ['8', '9', '20', '7'],
        ans: 0,
        examTag: 'BCS Tech EEE',
        tag: 'BCS Tech EEE',
        exp: 'Formula: L_y = L_x + L_h − 1 = 5 + 4 − 1 = ==8=='
      },
      {
        q: 'The convolution of u[n] with u[n] equals:',
        options: ['(n + 1) u[n]', 'n u[n]', 'u[n]', '2 u[n]'],
        ans: 0,
        examTag: 'BTCL AE',
        tag: 'BTCL AE',
        exp: 'y[n] = Σ(k=0 to n) 1 = ==(n + 1) u[n]== (n = 0-এ মান 1, n = 1-এ 2, ...)'
      },
      {
        q: 'The convolution x(t) * δ(t − 5) equals:',
        options: ['x(t − 5)', 'x(t + 5)', '5 x(t)', 'x(5)'],
        ans: 0,
        examTag: 'CAAB AE',
        tag: 'CAAB AE',
        exp: 'Identity/Shifting property: x(t) * δ(t − t₀) = ==x(t − 5)=='
      },
      {
        q: 'An LTI system with impulse response h(t) = e^(−2∣t∣) is:',
        options: ['Non-causal and BIBO stable', 'Causal and BIBO stable', 'Non-causal and unstable', 'Causal and unstable'],
        ans: 0,
        examTag: 'BUET AE',
        tag: 'BUET AE',
        exp: 't < 0-এ h(t) ≠ 0 ⇒ Non-causal;\n∫(−∞ to ∞) e^(−2∣t∣) dt = 2 × [[1|2]] = 1 < ∞ ⇒ BIBO Stable।\n∴ ==Non-causal and BIBO stable=='
      },
      {
        q: 'For what range of real constant a is the discrete-time causal LTI system h[n] = a^n u[n] BIBO stable?',
        options: ['∣a∣ < 1', 'a < 1', '0 < a ≤ 1', 'a > 0'],
        ans: 0,
        examTag: 'DESCO AE',
        tag: 'DESCO AE',
        exp: 'BIBO Stability: Σ(n=0 to ∞) ∣a∣^n = [[1|1 − ∣a∣]] < ∞ ⇔ ==∣a∣ < 1=='
      },
      {
        q: 'Two LTI systems with impulse responses h₁[n] and h₂[n] are connected in cascade (series). The overall impulse response is:',
        options: ['h₁[n] * h₂[n]', 'h₁[n] + h₂[n]', 'h₁[n] × h₂[n]', 'h₁[n] / h₂[n]'],
        ans: 0,
        examTag: 'BPDB AE',
        tag: 'BPDB AE',
        exp: 'Associative property অনুযায়ী ক্যাসকেড (সিরিজ) LTI সিস্টেমের সমতুল্য ইম্পালস রেসপন্স হলো কনভোলিউশন ==h₁[n] * h₂[n]== (আর সমান্তরালে যোগফল h₁ + h₂)।'
      }
    ],
    written: [
      {
        q: 'Distinguish between Energy Signals and Power Signals with mathematical definitions. Classify and compute the energy or average power of: (a) x₁(t) = 3 e^(−4t) u(t), (b) x₂(t) = 10 sin(5t + π/3), (c) x₃(t) = rect(t/2), and (d) x₄(t) = 2 t u(t). Also find the even and odd components of x(t) = e^(−t) u(t).',
        marks: 15,
        framework: '১) E ও P সংজ্ঞা (0<E<∞ vs 0<P<∞) → ২) ৪টি সিগন্যালের ধাপে ধাপে ইন্টিগ্রেশন → ৩) e^(−t) u(t)-এর জোড় ও বিজোড় অংশ',
        modelAnswer: `Step 1 (Definitions):
• **Energy Signal**: 0 < E = ∫(−∞ to ∞) ∣x(t)∣² dt < ∞ (অনিবার্যভাবে P = 0)।
• **Power Signal**: 0 < P = lim(T→∞) [[1|2T]] ∫(−T to T) ∣x(t)∣² dt < ∞ (অনিবার্যভাবে E = ∞)।

Step 2 (Classification & Computation):
(a) x₁(t) = 3 e^(−4t) u(t):
E = ∫₀^∞ 9 e^(−8t) dt = [[9|8]] = ==1.125 J== ⇒ **Energy Signal** (P = 0)

(b) x₂(t) = 10 sin(5t + π/3):
P = [[A²|2]] = [[100|2]] = ==50 W== ⇒ **Power Signal** (E = ∞)

(c) x₃(t) = rect(t/2) (amplitude 1 for −1 ≤ t ≤ 1):
E = ∫(−1 to 1) 1² dt = ==2 J== ⇒ **Energy Signal** (P = 0)

(d) x₄(t) = 2 t u(t):
E = ∫₀^∞ 4t² dt = ∞;  P = lim(T→∞) [[1|2T]] ∫₀^T 4t² dt = lim(T→∞) [[2 T²|3]] = ∞
⇒ **Neither Energy nor Power Signal!**

Step 3 (Even & Odd Parts of x(t) = e^(−t) u(t)):
x(−t) = e^(t) u(−t)
x_e(t) = [[e^(−t) u(t) + e^(t) u(−t)|2]] = ==[[1|2]] e^(−∣t∣)==
x_o(t) = [[e^(−t) u(t) − e^(t) u(−t)|2]] = ==[[1|2]] sgn(t) e^(−∣t∣)==`
      },
      {
        q: 'Define the six fundamental system properties: Memoryless, Causal, Linear, Time-Invariant, BIBO Stable, and Invertible. Rigorously test all six properties for the following two systems: (a) y(t) = 2 x(t − 3) + 5, and (b) y[n] = n x[n].',
        marks: 15,
        framework: '১) ৬টি ধর্মের সংক্ষিপ্ত গাণিতিক শর্ত → ২) (a)-এর প্রতিটি ধর্ম প্রমাণ/কাউন্টার-এক্সাম্পল → ৩) (b)-এর প্রতিটি ধর্ম প্রমাণ/কাউন্টার-এক্সাম্পল',
        modelAnswer: `Step 1 (System (a): y(t) = 2 x(t − 3) + 5):
• **Memoryless?**: NO — t মুহূর্তে অতীত মান x(t − 3) লাগে (Dynamic)।
• **Causal?**: YES — কেবল অতীত ইনপুট (t − 3 < t) ব্যবহৃত।
• **Linear?**: NO — x(t) = 0 দিলে y(t) = 5 ≠ 0 (Zero-in Zero-out শর্ত লঙ্ঘিত; Affine system)।
• **Time-Invariant?**:
  Shifted input x₁(t) = x(t − t₀) ⇒ y₁(t) = 2 x(t − t₀ − 3) + 5
  Shifted output y(t − t₀) = 2 x((t − t₀) − 3) + 5 ≡ y₁(t) ⇒ **YES (Time-Invariant!)**
• **BIBO Stable?**: ∣x(t)∣ ≤ B ⇒ ∣y(t)∣ ≤ 2B + 5 < ∞ ⇒ **YES**
• **Invertible?**: x(t) = [[y(t + 3) − 5|2]] (একক বিপরীত সমীকরণ বিদ্যমান!) ⇒ **YES**

Step 2 (System (b): y[n] = n x[n]):
• **Memoryless?**: YES — কেবল বর্তমান n-এর x[n] লাগে।
• **Causal?**: YES
• **Linear?**: n(a x₁[n] + b x₂[n]) = a (n x₁[n]) + b (n x₂[n]) ⇒ **YES**
• **Time-Invariant?**:
  y₁[n] = n x[n − n₀], কিন্তু y[n − n₀] = (n − n₀) x[n − n₀] ≠ y₁[n] ⇒ **NO (Time-Variant!)**
• **BIBO Stable?**: x[n] = 1 (bounded) দিলে y[n] = n → ∞ ⇒ **NO (Unstable!)**
• **Invertible?**: n = 0-তে y[0] = 0 × x[0] = 0 (সকল x[0]-এর মান হারিয়ে যায়!) ⇒ **NO**`
      },
      {
        q: 'Perform the graphical continuous-time convolution y(t) = x(t) * h(t) for two rectangular pulses: x(t) = 1 for 0 ≤ t ≤ 2 (0 elsewhere) and h(t) = 1 for 0 ≤ t ≤ 4 (0 elsewhere). Clearly show every time interval, evaluate each integral, sketch the resulting trapezoidal shape, and verify the area property.',
        marks: 10,
        diagram: 'fig-sig-lti-conv',
        framework: '১) x(τ) ও h(t−τ) সীমা নির্ধারণ (t থেকে t−4) → ২) ৫টি কেস (t<0, 0≤t<2, 2≤t<4, 4≤t≤6, t>6) → ৩) Area check: Area(y) = Area(x)·Area(h)',
        modelAnswer: `Step 1 (Setup):
x(τ) = 1 for 0 ≤ τ ≤ 2 (দৈর্ঘ্য 2, ক্ষেত্রফল A_x = 2)
h(t − τ) = 1 for 0 ≤ t − τ ≤ 4 ⇒ **(t − 4) ≤ τ ≤ t** (দৈর্ঘ্য 4, ক্ষেত্রফল A_h = 4)
মোট সাপোর্ট: [0 + 0, 2 + 4] = [0, 6] (দৈর্ঘ্য 6)!

Step 2 (Five Time Intervals):
1. **t < 0**: কোনো overlap নেই ⇒ y(t) = ==0==
2. **0 ≤ t < 2** (প্রবেশ করছে): overlap [0, t]
   y(t) = ∫₀^t 1 dτ = ==t==  (0 থেকে 2 পর্যন্ত রৈখিকভাবে বাড়ে)
3. **2 ≤ t < 4** (পূর্ণ overlap!): overlap [0, 2]
   y(t) = ∫₀^2 1 dτ = ==2==  (সমান্তরাল শীর্ষ!)
4. **4 ≤ t ≤ 6** (বেরিয়ে যাচ্ছে): overlap [t − 4, 2]
   y(t) = ∫(t−4 to 2) 1 dτ = ==6 − t==  (2 থেকে 0 পর্যন্ত রৈখিকভাবে কমে)
5. **t > 6**: কোনো overlap নেই ⇒ y(t) = ==0==

Step 3 (Shape & Area Verification):
y(t) একটি **ট্রাপিজয়েড** যার নিচের ভূমি 6, উপরের সমান্তরাল বাহু 2 এবং উচ্চতা 2।
Area(y) = [[1|2]] (6 + 2) × 2 = ==8==
Check: Area(x) × Area(h) = 2 × 4 = ==8== (Exact match ✓)`
      },
      {
        q: 'An LTI discrete-time system has impulse response h[n] = (1/2)^n u[n] − (1/4)^n u[n − 1]. (a) Test whether the system is causal and BIBO stable (calculate the upper bound on Σ∣h[n]∣). (b) Compute the system’s step response s[n] = h[n] * u[n]. (c) Find the output y[n] for the first 4 samples (n = 0, 1, 2, 3) when input is x[n] = {2, 1} starting at n = 0.',
        marks: 15,
        framework: '১) h[n] = 0 (n<0) → Causal → ২) Triangle inequality দিয়ে Σ∣h[n]∣ < ∞ → ৩) Geometric sum দিয়ে step response s[n] → ৪) কনভোলিউশন y[n]',
        modelAnswer: `Step 1 (Causality):
u[n] = 0 এবং u[n − 1] = 0 সকল n < 0-এর জন্য ⇒ h[n] = 0 (n < 0)
∴ সিস্টেমটি **Causal**।

Step 2 (BIBO Stability):
Σ(n=−∞ to ∞) ∣h[n]∣ ≤ Σ(n=0 to ∞) ([[1|2]])^n + Σ(n=1 to ∞) ([[1|4]])^n
First sum: [[1|1 − 1/2]] = 2.00
Second sum: [[1/4|1 − 1/4]] = [[1|3]] = 0.3333
∴ Σ ∣h[n]∣ ≤ 2 + [[1|3]] = ==[[7|3]] ≈ 2.333 < ∞==
(অর্থাৎ সিস্টেমটি নিঃসন্দেহে **BIBO Stable!**)

Step 3 (Step Response s[n] = Σ(k=0 to n) h[k]):
• For n < 0: s[n] = 0
• For n = 0: s[0] = h[0] = ([[1|2]])^0 − 0 = ==1==
• For n ≥ 1:
  s[n] = Σ(k=0 to n) ([[1|2]])^k − Σ(k=1 to n) ([[1|4]])^k
  = [[1 − (1/2)^(n+1)|1 − 1/2]] − [[1/4 − (1/4)^(n+1)|1 − 1/4]]
  = ==[2 − ([[1|2]])^n − [[1|3]] (1 − ([[1|4]])^n)] u[n]==  (n ≥ 1)
  Steady-state value (n → ∞): s[∞] = 2 − [[1|3]] = ==[[5|3]] ≈ 1.667==

Step 4 (First 4 Samples of h[n] & Output y[n] for x[n] = {2, 1}):
h[0] = 1
h[1] = 0.5 − 0.25 = 0.25
h[2] = 0.25 − 0.0625 = 0.1875
h[3] = 0.125 − 0.015625 = 0.109375

যেহেতু y[n] = 2 h[n] + 1 h[n − 1]:
• y[0] = 2(1) = ==2.000==
• y[1] = 2(0.25) + 1(1) = ==1.500==
• y[2] = 2(0.1875) + 1(0.25) = ==0.625==
• y[3] = 2(0.109375) + 1(0.1875) = ==0.40625==`
      }
    ]
  }
];

module.exports = CHAPTERS_5_TO_7;
