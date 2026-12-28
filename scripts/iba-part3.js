// IBA & Bank Analytical Ability — Part 3: Chapters 8 to 10 (Bank & IBA Book 2 of 3 — FINAL PART)
// Strictly English Medium • IBA MBA/BBA • NSI AD • BB AD/AP • Combined Bank SO • Petrobangla
// Reference: GMAT Official Guide, R.S. Aggarwal (Verbal & Non-Verbal Reasoning), Manhattan Prep SC/RC, Arun Sharma, Past IBA & BB AD Papers

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Clocks, Calendars, Painted Cubes, Dice, Ranking & Logical Venn
  // =========================================================================
  {
    id: 'iba-ch8-clocks-calendars-cubes-venn',
    title: 'Chapter 8: Clocks, Calendars, Cubes, Dice, Ranking & Logical Venn Diagrams',
    textbook: 'R.S. Aggarwal (Non-Verbal & Analytical Reasoning) • Arun Sharma • Past IBA MBA/BBA, NSI AD & BB AD Papers',
    basicsBn: 'আইবিএ (IBA), এনএসআই এডি (NSI AD), বাংলাদেশ ব্যাংক এডি ও পেট্রোবাংলা পরীক্ষায় ঘড়ি (Clocks), ক্যালেন্ডার (Calendars), রঙ করা ঘনক ও ছক্কা (Painted Cubes & Dice), ক্রম ও অবস্থান (Ranking/Order) এবং লজিক্যাল ভেনচিত্র (Venn Diagrams) থেকে প্রতি বছর নিশ্চিত প্রশ্ন আসে। এই অধ্যায়ে θ = ∣30H − 5.5M∣, ঘড়ির ০°/৯০°/১৮০° সংখ্যা, অড-ডেজ (Odd Days) ও ÷৪০০ লিপ-ইয়ার নিয়ম, n×n×n ঘনকের ৩/২/১/০ তল রঙিন সূত্র এবং L + R − 1 র‍্যাংকিং ফর্মুলা সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে যাতে দ্রুত ও নির্ভুলভাবে উত্তর করতে পারেন।',
    sections: [
      {
        heading: 'Clock Hand Speeds, Angle Formula & Reflex Angle Distinction',
        body: 'A standard analog clock is a 360° circle divided into 12 hour marks (30° per hour sector) and 60 minute ticks (6° per minute tick). Both hands move continuously, so never treat the hour hand as frozen on an integer hour! See Fig. IB8.1(a).',
        diagram: 'fig-iba-clock-calendar',
        bullets: [
          '**Fundamental Hand Speeds:** The minute hand covers 360° in 60 min (**6°/min**). The hour hand covers 360° in 12 hours = 720 min (**0.5°/min**, or 30°/hr). Their relative speed is **5.5°/min = [[11|2]]°/min**.',
          '**Universal Angle Formula:** At H hours and M minutes, raw angular gap is **θ = ∣30H − 5.5M∣** (use H = 0 for 12:xx). Because two hands split 360° into two angles, the **smaller (acute/obtuse) angle** is `min(θ, 360° − θ)` and the **reflex angle** is `max(θ, 360° − θ)`.',
          '**Quick Mental Split:** Compute `30H` first, subtract `5H` from `0.5M`, or calculate `5M + [[M|2]]`. Example at 4:40: `30(4) = 120°`, `5.5(40) = 220°`, so θ = ∣120 − 220∣ = **100°** (reflex = **260°**).',
          '**Exact Time for Target Angle α:** Set `30H − 5.5M = ±α`, yielding **M = [[2|11]](30H ± α)**. Always keep only solutions where `0 ≤ M < 60`; there are normally **two** valid times per hour except near boundary hours (12, 6, 3, 9).',
          '**Clock Face Symmetry:** For any non-zero angle α ≤ 180°, the hour hand moves α° in **2α minutes** and the minute hand moves α° in **[[α|6]] minutes**. In 1 hour (60 min), the minute hand gains **55 minute spaces** over the hour hand.',
          '**Minute-Space Conversion Rule:** 1 minute space = 6°. To gain 1 minute space, the minute hand needs **[[12|11]] minutes** (≈ 1 min 5.45 s). Multiply spaces to gain by [[12|11]] to get exact clock time instantly!'
        ]
      },
      {
        heading: 'Coincidence (0°), Straight Lines (180°), Right Angles (90°) & Faulty/Mirror Clocks',
        body: 'IBA and NSI AD love testing how many times hands align over 12h or 24h windows, plus faulty clocks that gain or lose time and mirror/water-image reflections.',
        bullets: [
          '**0° (Coincidence / Together):** Happens **11 times in 12 hours** and **22 times in 24 hours** (missing once between 11:00 and 1:00 because both share the single 12:00 coincidence). Exact gap between consecutive coincidences = **[[720|11]] = 65 [[5|11]] min**.',
          '**180° (Opposite / Straight Line Apart):** Happens **11 times in 12 hours** and **22 times in 24 hours** (shared once at 6:00 between 5:00 and 7:00). Total "straight line" (either 0° or 180°) = **22 times in 12 hours** and **44 times in 24 hours**.',
          '**90° (Right Angles / Perpendicular):** Happens **22 times in 12 hours** and **44 times in 24 hours** (between 2:00–4:00 there are 3 instead of 4 because 3:00 is shared; similarly 3 between 8:00–10:00 because 9:00 is shared).',
          '**Faulty Clock (Coincidence Interval Test):** If a clock’s hands coincide every T minutes: when T < 65 [[5|11]], the clock is **fast (gains)**; when T > 65 [[5|11]], it is **slow (loses)**. Gain/loss in 24 hours (1440 min) = **[[(720/11 − T)|T]] × 1440 min**.',
          '**Correct Time vs Faulty Clock Ratio:** If a watch gains g min every 24h, its clock-minutes run faster in ratio **(1440 + g) : 1440**. True time elapsed = Faulty elapsed × [[1440|1440 + g]]. Reverse to **(1440 − g)** for a losing clock.',
          '**Mirror & Water Images:** For a **mirror image**, subtract time from **11:60** (for 1:00–10:59) or **23:60** (for 11:00–12:59, treating 12:xx as 00:xx). For the standard exam **water-image approximation**, subtract from **18:30** (if M ≤ 30) or **17:90** (if M > 30).'
        ]
      },
      {
        heading: 'Calendars: Odd Days, Century Leap Trap & Day-of-Week Calculation',
        body: 'Calendar puzzles reduce every date difference modulo 7 because adding 7 days always returns the exact same weekday. The remainder after dividing total days by 7 is called **Odd Days**. See Fig. IB8.1(b).',
        bullets: [
          '**Ordinary vs Leap Year:** An ordinary year has 365 days = 52 weeks + **1 odd day**. A leap year has 366 days = 52 weeks + **2 odd days** (because February has 29 days).',
          '**The ÷400 Century Leap-Year Trap:** A non-century year is leap if divisible by 4 (e.g., 2024, 1996). A **century year** (ending in 00) is leap **ONLY if divisible by 400**! Thus 1600, 2000, and 2400 are leap years, while **1700, 1800, 1900, and 2100 are NOT leap years**.',
          '**Century Odd-Day Cycle:** 100 years (76 ord + 24 leap) = 124 odd days ≡ **5 odd days**. Therefore: **100 yrs = 5**, **200 yrs = 3**, **300 yrs = 1**, **400 yrs = 0** (the extra +1 leap day in the 400th year makes 4×5+1 = 21 ≡ 0).',
          '**Day Code Mapping (Gregorian Anchor):** 0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday. Always count **completed years** (Target Year − 1) plus days elapsed in the target year.',
          '**Last Day of a Century Rule:** Because century odd days cycle through 5, 3, 1, 0, the **last day of any century** (Dec 31 of 100, 200, 300, 400…) can ONLY be **Friday, Wednesday, Monday, or Sunday** — it can **NEVER** be Tuesday, Thursday, or Saturday!',
          '**Calendar Repetition Shortcuts (+6 / +11 / +28):** Provided no non-leap century year (like 2100) sits inside the jump: a **Leap year** repeats after **+28 years**; **Leap + 1** repeats after **+6 years**; **Leap + 2** and **Leap + 3** each repeat after **+11 years**!'
        ]
      },
      {
        heading: 'Painted Cubes, Cuboid Cuts & Minimum Cuts / Maximum Pieces',
        body: 'Imagine slicing a solid painted `n × n × n` cube into `n^3` identical unit cubes. Every smaller cube inherits paint only from the outer faces it touches — corners touch 3, edges touch 2, face-centers touch 1, and buried interior cubes touch 0.',
        bullets: [
          '**Single Cube Partition Formulas (n ≥ 2):** **3-face painted (corners) = 8**; **2-face painted (edges) = 12(n − 2)**; **1-face painted (face centers) = 6(n − 2)^2**; **0-face painted (unpainted core) = (n − 2)^3**. Always verify their sum equals **n^3**!',
          '**At-Least / At-Most Phrasing:** "At least 2 faces painted" = 3-face + 2-face = **8 + 12(n − 2)**. "At most 1 face painted" = 1-face + 0-face. Never confuse "exactly 2" with "at least 2"!',
          '**Painted Cuboid (a × b × c, with a, b, c ≥ 2):** 3-face = **8**; 2-face = **4[(a−2) + (b−2) + (c−2)]**; 1-face = **2[(a−2)(b−2) + (b−2)(c−2) + (c−2)(a−2)]**; 0-face = **(a−2)(b−2)(c−2)**.',
          '**Partial / Adjacent Face Painting:** When only 2 opposite faces are painted, 3-face and 2-face cubes drop to **0**. When 2 adjacent faces are painted, only the 1 shared edge gives 2-face cubes (**n** cubes if full edge length n!). Always sketch the 3D corner/edge directly for non-uniform paint.',
          '**Minimum Cuts for N Identical Pieces:** Express `N = p × q × r` with integers as close to equal as possible (near `N^(1/3)`). Minimum straight cuts = **(p − 1) + (q − 1) + (r − 1) = p + q + r − 3**.',
          '**Maximum Pieces from k Straight Cuts:** Split `k = x + y + z` along the 3 orthogonal axes as evenly as possible (differences ≤ 1). Maximum identical pieces = **(x + 1)(y + 1)(z + 1)**!'
        ]
      },
      {
        heading: 'Standard Dice, General Dice & Open-Die Folding Nets',
        body: 'Dice problems test 3D spatial visualization without requiring any drawing tools once you memorize the opposite-face rules for standard, general, and unfolded nets.',
        bullets: [
          '**Standard Die (Unambiguous Opposite Sum = 7):** On a standard casino die, **opposite faces always sum to 7**: `1 ↔ 6`, `2 ↔ 5`, `3 ↔ 4`. No two opposite faces can ever be visible simultaneously in one view.',
          '**Testing Standard vs General Die:** Examine any single view showing 3 adjacent faces. If ANY pair of visible adjacent faces sums to 7 (e.g., 2 and 5 shown together), it is **NOT** a standard die — it is a **general die**.',
          '**General Die — One Common Face Rule:** Given two views sharing exactly 1 common symbol/number X, list the 3 visible faces **clockwise starting from X** in both views. Corresponding positions are exact opposites, and X opposes the **missing 6th symbol**!',
          '**General Die — Two Common Faces Rule:** Given two views sharing exactly 2 common faces (say A and B), the remaining two non-common faces (one from each view) are **guaranteed opposites** of each other!',
          '**Open-Die Straight-Line Rule (Skip One):** In any unfolded net, two faces separated by **exactly one face** along a straight horizontal or vertical strip are **opposite** to each other.',
          '**Z-Rule (L-Turn Shortcut) for Open Nets:** When a face has no skip-one partner in a straight line, trace a **Z-shape** of 3-step span (one step across, one step down/up, one step across) — the two ends of the Z fold onto opposite faces!'
        ]
      },
      {
        heading: 'Ranking/Order Puzzles & Logical Venn Diagrams (2-Set & 3-Set)',
        body: 'Linear ranking questions frequently disguise simple boundary offsets (`±1` traps), while logical Venn diagrams combine pure set algebra (`n(A∪B∪C)`) with qualitative categorical reasoning ("All A are B, some B are C"). See Fig. GM10.1.',
        diagram: 'fig-math-venn-prob',
        bullets: [
          '**Core Ranking Equation:** For one person at position `L` from left (top) and `R` from right (bottom), **Total = L + R − 1**. Conversely, opposite-end position = **(Total − Given) + 1** (do not drop the +1!).',
          '**Strictly Between Two Persons:** If A is at rank `a` and B at rank `b` from the **same end**, people strictly between them = **∣a − b∣ − 1**. If given from opposite ends (`L` and `R`), in the **non-overlap (max)** case Total = `L + R + k`; in the **overlap (min)** case Total = `L + R − k − 2` (valid only if Total ≥ `max(L, R)`!).',
          '**Position-Swap Shortcut:** If A (originally `L_1` from left) and B (originally `R_1` from right) swap places and A’s new position becomes `L_2` from left, then **Total = L_2 + R_1 − 1**, shift = `L_2 − L_1`, and B’s new position from right = `R_1 + (L_2 − L_1)`.',
          '**2-Set Venn Formula:** `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)`. Also, **Only A** = `n(A) − n(A ∩ B)` and **Exactly One** = `n(A) + n(B) − 2 n(A ∩ B)`. Total = `n(A ∪ B) + Neither`.',
          '**3-Set Inclusion–Exclusion:** `n(A ∪ B ∪ C) = Σn(A) − Σn(A ∩ B) + n(A ∩ B ∩ C)`. When filling a 3-circle diagram, **ALWAYS fill the center triple intersection FIRST**, then peel pairwise-only regions (`AB − ABC`), then outer single-only regions!',
          '**Qualitative Venn Classification:** Test 3 nouns pairwise for universal inclusion ("All"), partial overlap ("Some"), or total exclusion ("No"). Example: *Doctors, Surgeons, Tennis Players* → Surgeons completely inside Doctors; Tennis Players partially overlaps **both**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: Clock Hand Alignments, Frequencies & Special Reference Times',
        headers: ['Condition / Angle', 'In 12 Hours', 'In 24 Hours', 'Shared Boundary / Shortcut Rule'],
        rows: [
          ['Coincidence (0°)', '11 times', '22 times', 'Shared once at 12:00 (11:00–1:00)'],
          ['Opposite (180°)', '11 times', '22 times', 'Shared once at 6:00 (5:00–7:00)'],
          ['Straight Line (0° or 180°)', '22 times', '44 times', 'Sum of 0° and 180° counts'],
          ['Right Angle (90°)', '22 times', '44 times', 'Shared at 3:00 and 9:00'],
          ['Any Other Angle (1°–179°)', '22 times', '44 times', 'Twice every hour (except exact boundary)'],
          ['Interval Between 0° Meets', '65 5/11 min', '720/11 min', 'T < 65 5/11 ⇒ Fast; T > 65 5/11 ⇒ Slow'],
          ['Mirror Image Rule', '11:60 − H:M', '23:60 − H:M', 'Use 23:60 for 11:00–12:59'],
          ['Water Image (Approx.)', '18:30 − H:M', '17:90 − H:M', 'Use 17:90 when M > 30'],
          ['1 Minute Space Gained', '12/11 min', '1 min 5.45 s', 'Relative speed = 55 spaces / 60 min']
        ]
      },
      {
        title: 'Table 8.2: Calendar Odd-Day Reference, Month Codes & Repetition Rules',
        headers: ['Item / Span', 'Total Days', 'Odd Days (mod 7)', 'Key Exam Fact / Trap'],
        rows: [
          ['Ordinary Year (365 days)', '365', '1', 'Jan 1 and Dec 31 fall on SAME weekday'],
          ['Leap Year (366 days)', '366', '2', 'Dec 31 is +1 weekday after Jan 1'],
          ['100 Completed Years', '36,524', '5', 'Last day of 1st century = Friday'],
          ['200 Completed Years', '73,048', '3', 'Last day of 2nd century = Wednesday'],
          ['300 Completed Years', '109,572', '1', 'Last day of 3rd century = Monday'],
          ['400 Completed Years', '146,097', '0', 'Last day of 4th century = Sunday'],
          ['Months with 31 Days', '31', '3', 'Jan, Mar, May, Jul, Aug, Oct, Dec'],
          ['Months with 30 Days', '30', '2', 'Apr, Jun, Sep, Nov'],
          ['Leap / L+1 / L+2 / L+3 Repeat', '—', '—', 'Add +28 / +6 / +11 / +11 yrs (no skipped 00!)']
        ]
      },
      {
        title: 'Table 8.3: Painted Cube Partition Summary (n × n × n Cut into n^3 Unit Cubes)',
        headers: ['Side n', 'Total (n^3)', '3-Face (8)', '2-Face 12(n−2)', '1-Face 6(n−2)^2', '0-Face (n−2)^3'],
        rows: [
          ['n = 2', '8', '8', '0', '0', '0'],
          ['n = 3', '27', '8', '12', '6', '1'],
          ['n = 4', '64', '8', '24', '24', '8'],
          ['n = 5', '125', '8', '36', '54', '27'],
          ['n = 6', '216', '8', '48', '96', '64'],
          ['n = 7', '343', '8', '60', '150', '125'],
          ['n = 8', '512', '8', '72', '216', '216'],
          ['n = 10', '1,000', '8', '96', '384', '512']
        ]
      }
    ],
    formulas: [
      {
        name: 'Clock Hand Angle & Reflex Angle',
        eq: 'θ = ∣30H − 5.5M∣,   θ_small = min(θ, 360° − θ),   θ_reflex = max(θ, 360° − θ)',
        note: 'Use H = 0 for 12:xx. Reflex angle always lies strictly between 180° and 360°.'
      },
      {
        name: 'Minute Value for Exact Target Angle α',
        eq: 'M = [[2|11]](30H ± α)   (valid only when 0 ≤ M < 60)',
        note: 'For 0° set α = 0; for 180° set α = 180; for right angles set α = 90.'
      },
      {
        name: 'Coincidence Interval & Faulty Clock 24-Hour Error',
        eq: 'T_true = [[720|11]] = 65 [[5|11]] min,   Error_24h = [[720/11 − T|T]] × 1440 min',
        note: 'Positive result means clock is FAST (gains); negative means SLOW (loses).'
      },
      {
        name: 'True Elapsed Time from Gaining/Losing Clock',
        eq: 'True Time = Faulty Elapsed × [[1440|1440 ± g]]',
        note: 'Use +g if clock gains g min per 24h; use −g if it loses g min per 24h.'
      },
      {
        name: 'Mirror & Water Image Clock Reflections',
        eq: 'Mirror = 11:60 − H:M  (or 23:60 − H:M),   Water ≈ 18:30 − H:M  (or 17:90 − H:M)',
        note: 'Use 23:60 for 11:00–12:59 mirror times; use 17:90 when minutes M > 30 for water.'
      },
      {
        name: 'Calendar Century Odd-Day Cycle',
        eq: '100 yrs ≡ 5,   200 yrs ≡ 3,   300 yrs ≡ 1,   400 yrs ≡ 0  (mod 7)',
        note: 'Century year is leap ONLY if divisible by 400 (2000 yes; 1900, 2100 no).'
      },
      {
        name: 'Painted Cube (n × n × n) Face Counts',
        eq: '3-face = 8,   2-face = 12(n − 2),   1-face = 6(n − 2)^2,   0-face = (n − 2)^3',
        note: 'Valid for all integers n ≥ 2; always check sum equals n^3.'
      },
      {
        name: 'Painted Cuboid (a × b × c) Face Counts',
        eq: '2-face = 4(a+b+c−6),   1-face = 2[(a−2)(b−2)+(b−2)(c−2)+(c−2)(a−2)],   0-face = (a−2)(b−2)(c−2)',
        note: 'Requires a, b, c ≥ 2; corners (3-face) remain constant at 8.'
      },
      {
        name: 'Ranking Total, Overlap & Swap Identities',
        eq: 'Total = L + R − 1,   Max(k between) = L + R + k,   Min(k between) = L + R − k − 2',
        note: 'Minimum overlap requires L + R − k − 2 ≥ max(L, R).'
      },
      {
        name: '3-Set Inclusion–Exclusion & Exact Counts',
        eq: 'n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C),   Exact 1 = Σn(A) − 2Σn(A∩B) + 3n(A∩B∩C)',
        note: 'Exact 2 = Σn(A∩B) − 3n(A∩B∩C). Always fill the triple overlap first!'
      }
    ],
    workedExamples: [
      {
        title: 'Reflex Angle & Exact Right-Angle Time Between 4 and 5',
        problem: 'Find (a) the **reflex angle** between the clock hands at `4:40`, and (b) the exact time(s) between `4:00` and `5:00` when the hands form a `90°` right angle.',
        steps: `Given Data:
Part (a): H = 4, M = 40
Part (b): H = 4, α = 90°

Formula:
θ = ∣30H − 5.5M∣,   M = [[2|11]](30H ± α)

Step 1 (Part a — Angle at 4:40):
θ = ∣30(4) − 5.5(40)∣ = ∣120 − 220∣ = 100°
Reflex angle = 360° − 100° = ==260°==

Step 2 (Part b — Two Right-Angle Moments):
30H = 30(4) = 120°
Case 1 (−90°): M_1 = [[2|11]](120 − 90) = [[60|11]] = ==5 [[5|11]] min past 4==
Case 2 (+90°): M_2 = [[2|11]](120 + 90) = [[420|11]] = ==38 [[2|11]] min past 4==

Step 3 (Verify Both Bounds):
0 ≤ 5 [[5|11]] < 60 ✓   and   0 ≤ 38 [[2|11]] < 60 ✓
Answer: (a) ==260°==;  (b) ==4:05 [[5|11]]== and ==4:38 [[2|11]]==`,
        shortcut: 'For any H:M problem asking for REFLEX angle, immediately check whether θ < 180° — if so, subtract θ from 360°!'
      },
      {
        title: 'Faulty Clock Coinciding Every 64 Minutes',
        problem: 'The minute and hour hands of a faulty clock coincide every `64 minutes` of its own dial time. How much does this clock gain or lose in `24 hours`?',
        steps: `Given Data:
True coincidence interval T_true = [[720|11]] = 65 [[5|11]] min
Measured interval T = 64 min
Duration = 24 hours = 1,440 min

Formula:
Error_24h = [[T_true − T|T]] × 1,440 min

Step 1 (Compare Against True Interval):
64 < 65 [[5|11]] ⇒ Hands meet TOO SOON ⇒ Clock is **FAST (gains time)**!
Gap per cycle = [[720|11]] − 64 = [[720 − 704|11]] = [[16|11]] min

Step 2 (Scale to 24 Hours = 1,440 Min):
Gain in 24h = [[16/11|64]] × 1,440 = [[1|44]] × 1,440 = [[360|11]] = ==32 [[8|11]] minutes==

Answer: ==Gains 32 [[8|11]] minutes per day==`,
        shortcut: 'Memorize the benchmark: 64-min coincidence ⇒ gains 32 [[8|11]] min/day; 66-min coincidence ⇒ loses [[1,440|121]] = 11 [[109|121]] min/day. Always plug into the exact fraction.'
      },
      {
        title: 'Exact Day of the Week — Historical Date via Odd Days',
        problem: 'Determine the exact day of the week on **16 December 1971** using the Gregorian Odd-Day method.',
        steps: `Given Data:
Target date: 16 December 1971
Completed years prior to 1971 = 1970 years

Step 1 (Break 1970 Completed Years into Centuries + Remainder):
1970 = 1600 + 300 + 70
• 1600 yrs (multiple of 400) = 0 odd days
• 300 yrs = 1 odd day
• 70 yrs: leap years = floor([[70|4]]) = 17; ordinary = 70 − 17 = 53
  Odd days in 70 yrs = 17(2) + 53(1) = 34 + 53 = 87 ≡ 87 mod 7 = 3 odd days
Total for 1970 completed years = 0 + 1 + 3 = 4 odd days

Step 2 (Days Elapsed in 1971 — Ordinary Year):
Jan(3) + Feb(0) + Mar(3) + Apr(2) + May(3) + Jun(2) + Jul(3) + Aug(3) + Sep(2) + Oct(3) + Nov(2) + Dec 16(2)
Sum of remainders = 3+0+3+2+3+2+3+3+2+3+2+2 = 28 ≡ 0 odd days

Step 3 (Combine & Map Weekday):
Total odd days = 4 + 0 = 4
Code: 0=Sun, 1=Mon, 2=Tue, 3=Wed, **4=Thursday**, 5=Fri, 6=Sat
Answer: ==Thursday==`,
        shortcut: 'For any 1900s date, memorize 1900 completed years = 1 odd day! Add year y + floor(y/4) + month odd days + date, then take mod 7.'
      },
      {
        title: 'Painted Cuboid (5 × 4 × 3) Slicing Breakdown',
        problem: 'A wooden cuboid measuring `5 cm × 4 cm × 3 cm` is painted red on all six faces and sliced into `1 cm × 1 cm × 1 cm` unit cubes. Find (a) total cuts required, (b) cubes with 3, 2, 1, and 0 faces painted, and verify the total.',
        steps: `Given Data:
a = 5,  b = 4,  c = 3

Step 1 (Total Straight Cuts & Total Unit Cubes):
Cuts = (5 − 1) + (4 − 1) + (3 − 1) = 4 + 3 + 2 = ==9 cuts==
Total cubes = 5 × 4 × 3 = 60 unit cubes

Step 2 (Compute Each Paint Count):
• 3 faces painted (corners) = ==8==
• 2 faces painted (edges) = 4[(5−2) + (4−2) + (3−2)] = 4[3 + 2 + 1] = ==24==
• 1 face painted (face interiors) = 2[(3)(2) + (2)(1) + (1)(3)] = 2[6 + 2 + 3] = ==22==
• 0 faces painted (buried core) = (5−2)(4−2)(3−2) = 3 × 2 × 1 = ==6==

Step 3 (Verification Sum):
8 + 24 + 22 + 6 = 60 ✓
Answer: ==9 cuts; 3-face = 8, 2-face = 24, 1-face = 22, 0-face = 6==`,
        shortcut: 'If any dimension equals 2 (e.g., 5×4×2), the interior core immediately becomes 0 because (2−2) = 0!'
      },
      {
        title: 'Minimum vs Maximum Students in a Ranking Overlap Puzzle',
        problem: 'In a queue of exam candidates, Farhana is `14th` from the front and Tareq is `17th` from the back. There are exactly `5` candidates standing between them. Find (a) the **maximum** possible number of candidates, and (b) the **minimum** possible number of candidates.',
        steps: `Given Data:
L = 14 (Farhana from front)
R = 17 (Tareq from back)
k = 5 (strictly between them)

Formula:
Max (no overlap) = L + R + k
Min (overlap) = L + R − k − 2   (valid if ≥ max(L, R))

Step 1 (Maximum — Farhana Before Tareq):
Max Total = 14 + 17 + 5 = ==36 candidates==

Step 2 (Minimum — Tareq Before Farhana, Overlap):
Min Total = 14 + 17 − 5 − 2 = ==24 candidates==

Step 3 (Validity Check on Minimum):
Is 24 ≥ max(14, 17) = 17? YES ✓
In a queue of 24: Farhana = 14th from front; Tareq = (24 − 17) + 1 = 8th from front.
Candidates strictly between 8th and 14th: {9, 10, 11, 12, 13} → 5 candidates ✓
Answer: ==Maximum = 36,  Minimum = 24==`,
        shortcut: 'Always remember the **−2** in the overlap formula because both A and B are double-counted in L + R!'
      }
    ],
    setterTraps: [
      'Reflex Angle Trap: At 2:30, ∣30(2) − 5.5(30)∣ = 105° is the SMALLER angle — if the prompt says "reflex angle", you MUST answer 360° − 105° = 255°!',
      'Century Leap-Year Trap: 1900 and 2100 are divisible by 4, yet they are NOT leap years because century years must be divisible by 400! Always double-check Feb 29 across 1900/2100.',
      '12-Hour Clock Count Trap: Hands form 0° only 11 times (not 12) in 12 hours, and 90° only 22 times (not 24), because boundary positions 12, 6, 3, and 9 are shared between adjacent hours!',
      'Minimum Ranking Overlap Validity Trap: L + R − k − 2 is ONLY valid when it is ≥ max(L, R). If k is too large (e.g., L=10, R=10, k=10 ⇒ 10+10−10−2 = 8 < 10), overlap is IMPOSSIBLE and only the max case exists!',
      'Painted Cube "At Least" Trap: Asking for "at least 2 faces painted" means BOTH 2-face AND 3-face cubes → 12(n−2) + 8, NOT just 12(n−2)!',
      'বাংলা সতর্কতা — ছক্কার দুটি চিত্রে ২টি তল এক (common) থাকলে বাকি ২টি তল সরাসরি পরস্পরের বিপরীত! আর ১টি তল এক থাকলে ঘড়ির কাঁটার দিকে (clockwise) ঘুরে সাজালেই ৩ জোড়া বিপরীত পাওয়া যায়।'
    ],
    uncommonFramework: `IBA / NSI AD / BB AD — Chapter 8 Analytical Visualization Written Framework:
1. Clocks: State H (0 for 12:xx) and M explicitly, apply θ = ∣30H − 5.5M∣, and state whether the question asks for acute/obtuse or reflex. For faulty clocks, always anchor to 720/11 min.
2. Calendars: Decompose completed years into (400k + century + remaining), verify leap-year ÷400 rule, tally month odd days in order, and verify final weekday via mod 7 mapping.
3. Painted Cubes/Cuboids: Write n (or a,b,c), compute total cuts & total unit cubes FIRST, list 3/2/1/0 counts separately, and add them as a mandatory self-check!
4. Ranking & Venn: Sketch a quick 1D line (mark overlaps explicitly) or 3-circle Venn filling center ABC FIRST before peeling outer regions.`,
    mcqs: [
      {
        q: 'What is the smaller angle between the hour and minute hands of a clock at 3:40?',
        options: ['130°', '120°', '140°', '150°'],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'θ = ∣30(3) − 5.5(40)∣ = ∣90 − 220∣ = ==130°== (already < 180°).'
      },
      {
        q: 'What is the REFLEX angle between the hands of a clock at 10:25?',
        options: ['162.5°', '197.5°', '202.5°', '212.5°'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'θ = ∣30(10) − 5.5(25)∣ = ∣300 − 137.5∣ = 162.5°. Reflex angle = 360° − 162.5° = ==197.5°==.'
      },
      {
        q: 'How many times are the hands of a clock in a straight line (either coinciding OR pointing in opposite directions) during a full 24-hour day?',
        options: ['22', '24', '44', '48'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'In 24 hours, hands coincide (0°) 22 times and are opposite (180°) 22 times. Total straight-line alignments = 22 + 22 = ==44==.'
      },
      {
        q: 'If a clock shows 8:15 in a plane mirror, what is the actual time shown by the clock?',
        options: ['2:45', '3:55', '4:45', '3:45'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Mirror formula: Actual time = 11:60 − 8:15 = ==3:45==.'
      },
      {
        q: 'At what exact time between 2:00 and 3:00 do the minute and hour hands of a clock coincide (0°)?',
        options: ['2:10 10/11', '2:10', '2:11 1/11', '2:12'],
        ans: 0,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'M = [[2|11]](30 × 2) = [[120|11]] = 10 [[10|11]] min. Exact time = ==2:10 10/11==.'
      },
      {
        q: 'A clock is set correctly at 8:00 AM. It gains 10 minutes every 24 hours. What is the true time when this clock indicates 1:00 PM on the following day?',
        options: ['12:50 PM', '12:48 PM', '12:45 PM', '12:52 PM'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Faulty elapsed from 8:00 AM Day 1 to 1:00 PM Day 2 = 29 hours. True time = 29 × [[1440|1450]] = 29 × [[144|145]] = [[144|5]] = 28.8 hours = 28 h 48 min. Adding to 8:00 AM gives ==12:48 PM==.'
      },
      {
        q: 'Which of the following years is NOT a leap year under the Gregorian calendar?',
        options: ['1600', '2000', '1900', '2400'],
        ans: 2,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'Century years must be divisible by 400 to be leap years. 1900 ÷ 400 = 4.75 (not integer), so ==1900== is NOT a leap year.'
      },
      {
        q: 'What day of the week was 26 March 1971?',
        options: ['Wednesday', 'Thursday', 'Saturday', 'Friday'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '1970 completed yrs = 1600(0) + 300(1) + 70(17 leap + 53 ord = 87 ≡ 3) = 4 odd days. In 1971: Jan(3)+Feb(0)+Mar 26(5) = 8 ≡ 1 odd day. Total = 4 + 1 = 5 → ==Friday==.'
      },
      {
        q: 'If 15 August 2024 was a Thursday, what day of the week was 15 August 2025?',
        options: ['Friday', 'Thursday', 'Saturday', 'Sunday'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Between 15 Aug 2024 and 15 Aug 2025, February 2025 has only 28 days (not a leap day!), so there are 365 days = +1 odd day. Thursday + 1 = ==Friday==.'
      },
      {
        q: 'Which of the following weekdays can NEVER be the last day of a Gregorian century (31 December of 100, 200, 300, 400, ...)?',
        options: ['Monday', 'Thursday', 'Wednesday', 'Friday'],
        ans: 1,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Century odd-day remainders cycle through 5 (Fri), 3 (Wed), 1 (Mon), 0 (Sun). Therefore ==Thursday== (as well as Tuesday and Saturday) can never be the last day of a century.'
      },
      {
        q: 'The calendar for the year 2025 will be completely identical to the calendar of which upcoming year?',
        options: ['2030', '2032', '2031', '2036'],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: '2025 is Leap + 1 (since 2024 is leap). A Leap + 1 year repeats after +6 years (with no skipped century year): 2025 + 6 = ==2031==. (Odd days: 1+1+1+2+1+1 = 7 ≡ 0!)'
      },
      {
        q: 'A solid cube is painted blue on all six faces and cut into 125 identical smaller cubes. How many of the smaller cubes have EXACTLY TWO faces painted?',
        options: ['24', '54', '48', '36'],
        ans: 3,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'n^3 = 125 ⇒ n = 5. Two-face painted cubes = 12(n − 2) = 12(5 − 2) = 12 × 3 = ==36==.'
      },
      {
        q: 'Using the same 5 × 5 × 5 fully painted cube (125 unit cubes), how many smaller cubes have AT LEAST TWO faces painted?',
        options: ['44', '40', '36', '54'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'At least 2 faces = (2-face) + (3-face) = 12(5 − 2) + 8 = 36 + 8 = ==44==.'
      },
      {
        q: 'What is the MINIMUM number of straight cuts needed to divide a large cube into 60 identical smaller cuboids?',
        options: ['8', '9', '10', '11'],
        ans: 1,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Factor 60 as evenly as possible into 3 integers: 60 = 5 × 4 × 3. Minimum cuts = (5 − 1) + (4 − 1) + (3 − 1) = 4 + 3 + 2 = ==9==.'
      },
      {
        q: 'What is the MAXIMUM number of identical pieces obtainable from a solid cube using exactly 10 straight cuts?',
        options: ['64', '72', '80', '84'],
        ans: 2,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'Split 10 cuts as evenly as possible along 3 orthogonal axes: 10 = 4 + 3 + 3. Maximum pieces = (4 + 1)(3 + 1)(3 + 1) = 5 × 4 × 4 = ==80==.'
      },
      {
        q: 'Two views of a general die show faces {2, 3, 5} and {2, 4, 6}, with 2 on top in both and reading clockwise: View 1 is (2, 3, 5) and View 2 is (2, 4, 6). Which face is opposite to 3?',
        options: ['1', '6', '5', '4'],
        ans: 3,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'With 1 common face (2), align clockwise sequences: View 1 = (2, 3, 5); View 2 = (2, 4, 6). Matching positions give 3 ↔ ==4==, 5 ↔ 6, and 2 ↔ 1.'
      },
      {
        q: 'In a class of 42 students, Rafi ranks 16th from the top. What is his rank from the bottom?',
        options: ['27th', '26th', '25th', '28th'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Rank from bottom = (Total − Top) + 1 = (42 − 16) + 1 = 26 + 1 = ==27th==.'
      },
      {
        q: 'In a row facing north, Nadia is 12th from the left and Priya is 18th from the right. After they swap places, Nadia becomes 21st from the left. How many people are in the row?',
        options: ['37', '38', '39', '40'],
        ans: 1,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'After swap, Nadia occupies Priya’s original seat (18th from right), which is also 21st from left. Total = L_2 + R_1 − 1 = 21 + 18 − 1 = ==38==.'
      },
      {
        q: 'In a survey of 100 analysts, 65 use Python, 50 use SQL, and 10 use neither. How many analysts use EXACTLY ONE of the two tools?',
        options: ['55', '60', '65', '70'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Union n(P ∪ S) = 100 − 10 = 90. Both n(P ∩ S) = 65 + 50 − 90 = 25. Exactly one = n(P) + n(S) − 2n(P ∩ S) = 115 − 50 = ==65==.'
      },
      {
        q: 'In a 3-sport club of 90 members, every member plays at least one sport: 45 play Cricket, 40 play Football, 35 play Tennis, 15 play C&F, 12 play F&T, and 10 play C&T. How many play ALL THREE sports?',
        options: ['5', '6', '8', '7'],
        ans: 3,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Using n(C ∪ F ∪ T) = Σn(A) − Σn(A ∩ B) + n(C ∩ F ∩ T): 90 = (45 + 40 + 35) − (15 + 12 + 10) + x ⇒ 90 = 120 − 37 + x ⇒ 90 = 83 + x ⇒ x = ==7==.'
      }
    ],
    written: [
      {
        q: 'A faulty wall clock runs uniformly slow, losing 4 minutes every 24 hours. It is set to the correct time at 6:00 AM on Monday, 1 March 2027. (a) What exact time does the faulty clock display when the true time is 6:00 PM on Thursday, 4 March 2027? (b) At what true clock time later on Friday, 5 March 2027 will the clock be exactly 17 minutes behind true time?',
        marks: '10 Marks • IBA MBA / NSI AD Written',
        framework: '1) Convert true elapsed hours -> 2) Apply loss ratio (1436/1440) for (a) -> 3) Use inverse rate (4 min / 24 h = 1 min / 6 h) for (b).',
        modelAnswer: `Given Data:
Clock loses g = 4 min per 24 true hours
Rate of loss = [[4|24]] = [[1|6]] min per true hour
True-to-Faulty clock ratio = 1,440 : 1,436 = 360 : 359

Step 1 (Part a — Elapsed True Time from Mon 6:00 AM to Thu 6:00 PM):
Mon 6 AM to Thu 6 AM = 3 × 24 = 72 hours
Thu 6 AM to Thu 6 PM = 12 hours
Total true elapsed time = 72 + 12 = 84 hours
Total time lost = 84 × [[1|6]] = 14 minutes
Displayed faulty time = 6:00 PM − 14 min = ==5:46 PM (Thursday, 4 March 2027)==

Step 2 (Part b — True Hours Needed to Fall 17 Minutes Behind):
At [[1|6]] min lost per true hour, losing 17 min takes:
True elapsed = 17 × 6 = 102 hours
102 hours = 4 days + 6 hours
Add to Monday 6:00 AM: +4 days = Friday 6:00 AM; +6 hours = ==12:00 PM (Noon), Friday 5 March 2027==

Final Answer: (a) ==5:46 PM, Thu 4 March 2027==;  (b) ==12:00 PM (Noon), Fri 5 March 2027==.`
      },
      {
        q: 'Prove mathematically using the Gregorian Odd-Day method why the calendar year 2026 repeats in 2037 (and NOT in 2032), and verify which day of the week 1 January 2037 falls on given that 1 January 2026 was a Thursday.',
        marks: '10 Marks • BB AD / NSI AD Analytical Proof',
        framework: '1) Recall identical-calendar conditions (same Jan 1 weekday AND same leap status) -> 2) Accumulate year-by-year odd days -> 3) Show 2032 fails leap/mod-7 check and 2037 passes both.',
        modelAnswer: `Concept:
Two calendars are completely identical if and only if:
(1) Both years share the same leap-year status (both ordinary or both leap), AND
(2) The cumulative odd days between them is a multiple of 7 (≡ 0 mod 7).

Step 1 (Yearly Odd-Day Accumulation from 2026):
• 2026 (ord): +1  → Jan 1, 2027 = Fri (cum = 1)
• 2027 (ord): +1  → Jan 1, 2028 = Sat (cum = 2)
• 2028 (leap): +2 → Jan 1, 2029 = Mon (cum = 4)
• 2029 (ord): +1  → Jan 1, 2030 = Tue (cum = 5)
• 2030 (ord): +1  → Jan 1, 2031 = Wed (cum = 6)
• 2031 (ord): +1  → Jan 1, 2032 = Thu (cum = 7 ≡ 0)

Step 2 (Why 2032 Fails):
Although Jan 1, 2032 is also a Thursday (cum = 7), **2032 is a LEAP year** while 2026 is ordinary — calendars diverge from 29 February onward!

Step 3 (Continue Accumulation to 2037):
• 2032 (leap): +2 → Jan 1, 2033 = Sat (cum = 9)
• 2033 (ord): +1  → Jan 1, 2034 = Sun (cum = 10)
• 2034 (ord): +1  → Jan 1, 2035 = Mon (cum = 11)
• 2035 (ord): +1  → Jan 1, 2036 = Tue (cum = 12)
• 2036 (leap): +2 → Jan 1, 2037 = **Thursday** (cum = 14 ≡ 0)

Both conditions hold: 2037 is ordinary (matches 2026) AND cum = 14 ≡ 0 (mod 7).
Final Answer: ==2026 repeats in 2037; 1 January 2037 is Thursday==.`
      },
      {
        q: 'A solid cube of side 6 cm is painted as follows: two opposite faces are painted Red, two adjacent remaining faces are painted Blue, and the final two faces are left Unpainted. It is sliced into 216 identical 1 cm unit cubes. Determine how many unit cubes have: (a) both Red and Blue paint, (b) ONLY Red paint, (c) ONLY Blue paint, and (d) NO paint at all.',
        marks: '10 Marks • IBA MBA Spatial Puzzle Written',
        framework: '1) Visualize 6 faces (Top/Bottom = Red, Front/Right = Blue, Back/Left = Unpainted) -> 2) Classify edges shared by R–B, R–U, B–U -> 3) Count face interiors and verify total = 216.',
        modelAnswer: `Given Data:
Cube size: n = 6  ⇒  Total unit cubes = 6^3 = 216
Face assignment: Top & Bottom = Red (R); Front & Right = Blue (B); Back & Left = Unpainted (U)

Step 1 (Part a — Both Red and Blue):
Red meets Blue along 4 horizontal edges (Top-Front, Top-Right, Bottom-Front, Bottom-Right).
Each edge has 6 unit cubes, and the Front-Right vertical corners are shared only by R, B, B (still both R and B!).
Count on Top layer (Front ∪ Right strip) = 6 + 6 − 1 = 11 cubes
Count on Bottom layer (Front ∪ Right strip) = 6 + 6 − 1 = 11 cubes
Total with BOTH Red & Blue = 11 + 11 = ==22 cubes==

Step 2 (Part b — ONLY Red):
Each Red face has 6 × 6 = 36 unit cubes. Excluding the Front edge (6) and Right edge (6) which touch Blue (overlap = 1 corner):
Excluded per Red face = 11 cubes
ONLY Red per face = 36 − 11 = 25 cubes
Across 2 Red faces = 2 × 25 = ==50 cubes==

Step 3 (Part c — ONLY Blue):
The two Blue faces (Front & Right) meet Red on Top & Bottom rows (2 rows excluded ⇒ 4 middle rows remain!).
Each middle row on Front (6 wide) + Right (6 wide) shares 1 vertical corner column: 6 + 6 − 1 = 11 cubes per row.
Total ONLY Blue = 4 × 11 = ==44 cubes==

Step 4 (Part d — NO Paint at All):
Remove Top/Bottom (Red) → height drops from 6 to 4.
Remove Front/Right (Blue) → width drops from 6 to 5 and depth drops from 6 to 5!
Unpainted cubes = 4 × 5 × 5 = ==100 cubes==

Verification Sum:
(R & B) + (Only R) + (Only B) + (None) = 22 + 50 + 44 + 100 = 216 ✓
Final Answer: (a) ==22==,  (b) ==50==,  (c) ==44==,  (d) ==100==.`
      },
      {
        q: 'In a cohort of 150 Bank & IBA applicants, 85 prepare for Quant (Q), 75 for Verbal (V), and 60 for Analytical Puzzles (A). Exactly 35 prepare for Q & V, 30 for V & A, 25 for Q & A, and 15 prepare for all three. (a) How many prepare for NONE? (b) How many prepare for EXACTLY TWO sections? (c) How many prepare for EXACTLY ONE section? (d) What is the probability a random applicant prepares for AT LEAST TWO sections?',
        marks: '10 Marks • BB AD / Combined Bank Written',
        framework: '1) Place center triple overlap (15) -> 2) Compute pairwise-only regions -> 3) Compute single-only regions -> 4) Verify sum against 150 & derive probability.',
        modelAnswer: `Given Data:
Total n(U) = 150
n(Q) = 85,  n(V) = 75,  n(A) = 60
n(Q∩V) = 35,  n(V∩A) = 30,  n(Q∩A) = 25,  n(Q∩V∩A) = 15

Step 1 (Fill Inner & Pairwise-Only Regions):
• All three (Q∩V∩A) = 15
• Q & V only = 35 − 15 = 20
• V & A only = 30 − 15 = 15
• Q & A only = 25 − 15 = 10

Step 2 (Part b — Exactly Two Sections):
20 + 15 + 10 = ==45 applicants==

Step 3 (Fill Single-Only & Part c — Exactly One Section):
• Q only = 85 − (20 + 10 + 15) = 40
• V only = 75 − (20 + 15 + 15) = 25
• A only = 60 − (15 + 10 + 15) = 20
Exactly one = 40 + 25 + 20 = ==85 applicants==

Step 4 (Part a — Union & None):
n(Q ∪ V ∪ A) = 85 + 45 + 15 = 145
(Check via formula: 220 − 90 + 15 = 145 ✓)
None = 150 − 145 = ==5 applicants==

Step 5 (Part d — Probability of At Least Two Sections):
At least two = (Exactly 2) + (All 3) = 45 + 15 = 60
P(at least two) = [[60|150]] = ==[[2|5]] (40%)==

Final Answer: (a) ==5==,  (b) ==45==,  (c) ==85==,  (d) ==[[2|5]] (40%)==.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: IBA/GMAT Sentence Correction, Idioms, Analogies & Double-Blanks
  // =========================================================================
  {
    id: 'iba-ch9-iba-sentence-correction-vocab',
    title: 'Chapter 9: IBA/GMAT Sentence Correction, Idioms, Analogies & Double-Blank Completion',
    textbook: 'Manhattan Prep Sentence Correction • GMAT Official Guide • Barrons GRE/IBA Verbal • Past IBA MBA/BBA & BB AD Papers',
    basicsBn: 'আইবিএ (IBA) ও বাংলাদেশ ব্যাংক এডি পরীক্ষায় Verbal বা English অংশে সবচেয়ে নির্ভুল নম্বর তোলার জায়গা হলো Sentence Correction (SC), Idioms, Analogies এবং Double-Blank Sentence Completion। এই অধ্যায়ে GMAT-মানের ৫-পয়েন্ট SC চেকলিস্ট (SVA, Modifiers, Parallelism, Pronoun/Tense, Comparisons), হাই-ফ্রিকোয়েন্সি ইডিয়ম জোড়া, অ্যানালজির Bridge Sentence কৌশল এবং ডাবল-ব্ল্যাংকের লজিক্যাল পিভট শনাক্তকরণ সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Subject–Verb Agreement (SVA) & Stripping the Core Sentence Skeleton',
        body: 'IBA and GMAT test-makers bury subjects under long prepositional phrases and additive clauses. Always mentally cross out modifiers between the subject and main verb to expose the bare `Subject → Verb` core! See Fig. IB9.1(a).',
        diagram: 'fig-iba-rc-sc-map',
        bullets: [
          '**Additive Phrases Are NOT "And":** Phrases such as *along with*, *together with*, *as well as*, *in addition to*, *accompanied by*, and *including* NEVER make a singular subject plural. "The CEO, along with three directors, **is** attending."',
          '**Or / Nor Proximity Rule:** In *either A or B* and *neither A nor B*, the verb agrees strictly with the **closer subject (B)**. "Neither the analysts nor the **manager was** informed." / "Neither the manager nor the **analysts were** informed."',
          '**The Number Of vs A Number Of:** **The number of** + plural noun takes a **SINGULAR** verb (refers to a single count). **A number of** + plural noun takes a **PLURAL** verb (means "several").',
          '**Indefinite Pronouns & "Each/Every":** *Each, every, either, neither, everyone, somebody, nobody, nothing, much* are ALWAYS **singular**! Even if *each* follows a plural noun ("Each of the proposals **is** strong"; "Every bank and branch **has** complied").',
          '**Collective Nouns & Units:** In GMAT/IBA usage, collective nouns (*committee, jury, team, board, government, audience*) take a **singular** verb when acting as one unit. Amounts of money, time, or distance take a **singular** verb ("Fifty million taka **is** insufficient").',
          '**Inverted Sentences & SANAM Pronouns:** When a sentence opens with a prepositional phrase or *there/here*, locate the true subject **after** the verb ("Among the documents **were** two unsigned contracts"). For *Some, Any, None, All, Most*, check the noun inside the *of*-phrase ("Most of the data **is** clean"; "Most of the files **are** ready").'
        ]
      },
      {
        heading: 'Modifiers: Dangling, Misplaced & Essential vs Non-Essential Clauses',
        body: 'A modifier describes another word or clause. On the IBA exam, the #1 high-speed elimination trigger is an **opening participial modifier** followed by a comma — whatever comes immediately AFTER the comma MUST be the logical doer!',
        bullets: [
          '**Dangling Opening Modifier Rule:** "**Having audited the ledger**, *the discrepancy* surfaced" is **WRONG** (a discrepancy cannot audit!). Fix: "**Having audited the ledger**, *the inspector* uncovered the discrepancy."',
          '**Touch Rule for Noun Modifiers:** Place relative clauses (*who, which, that*) and participial phrases as close as possible to the noun they modify. Never wedge a verb or another noun between them unless no ambiguity exists.',
          '**Which vs That (Non-Essential vs Essential):** Use **comma + which** to add removable extra info about the immediately preceding noun. Use **that** (no comma) for essential, identifying info. Use **who/whom** for people, NEVER *which*!',
          '**Comma + -ing (Result / Simultaneous Action):** Unlike *which* (modifies only a noun), **comma + -ing** at the end of a clause modifies the **entire preceding clause** and expresses a simultaneous action or inevitable result ("The central bank raised rates, **curbing** inflation").',
          '**Misplaced Adverbs (Only, Almost, Nearly, Just):** Place limiting adverbs right before the word they restrict. Compare: "He **only** lost Tk. 500" (did nothing else) vs "He lost **only** Tk. 500" (merely that amount).',
          '**Appositives & Abstract Summaries:** Rename complex ideas cleanly using an abstract noun appositive (*a move that, a policy that, a trend indicating*) rather than letting a bare *which* refer vaguely to a whole previous clause!'
        ]
      },
      {
        heading: 'Parallelism, Correlative Conjunctions & Structural Symmetry',
        body: 'Parallelism demands that elements playing the same grammatical role share the **identical grammatical form** — noun with noun, gerund with gerund, infinitive with infinitive, clause with clause.',
        bullets: [
          '**Open Parallel Lists:** Always match all items in *A, B, and C*. Wrong: "The policy aims to boost growth, curb inflation, and **reducing** debt." Right: "...to boost growth, curb inflation, and **reduce** debt."',
          '**Correlative Conjunction Pairs (Check Placement!):** Match what follows EACH half of **not only X but also Y**, **either X or Y**, **neither X nor Y**, **both X and Y**. Wrong: "He **both** visited Dhaka **and** Chattogram." Right: "He visited **both** Dhaka **and** Chattogram."',
          '**Repeating Structural Markers:** If the opening item uses *that*, *to*, or a preposition (*in, by, for*), repeat it whenever omission causes ambiguity ("She believes **that** rates will fall and **that** credit will expand").',
          '**Comparing Actions vs Nouns:** Never pair a concrete noun with a gerund phrase or clause. Right: "The bank rewards **efficiency** and **innovation**" (noun + noun) — NOT "efficiency and **being innovative**."',
          '**Parallel Verbs Without Repeating "to":** After a shared opening *to*, either keep bare infinitives (*to plan, execute, and review*) OR repeat *to* before every single verb (*to plan, to execute, and to review*) — NEVER mix!',
          '**Linking Verbs as Symmetry Mirrors:** Verbs like *be, become, seem, appear, remain* join parallel elements ("To analyze risk is **to protect** capital").'
        ]
      },
      {
        heading: 'Verb Tense, Mandative Subjunctive & Conditional Architectures',
        body: 'IBA tests timeline clarity rather than obscure tense names. Whenever a sentence describes two past events, a hypothetical wish, or an official mandate, verify the exact tense pairing!',
        bullets: [
          '**Past Perfect (had + V3) Sequencing:** Use *had + V3* ONLY to mark the **earlier** of two completed past actions (e.g., "Before the merger **closed**, the auditors **had flagged** the deficit"). Do NOT use *had + V3* when only one past event exists or with words like *before/after* that already make order crystal clear unless emphasis is needed.',
          '**Present Perfect vs Simple Past:** Use **has/have + V3** for actions continuing into the present or with unspecified past time (*since 2020, so far, recently*). Use **simple past** whenever a finished past timestamp appears (*in 2021, last year, yesterday*).',
          '**Mandative Subjunctive (Bossy Verbs):** After *demand, insist, recommend, require, suggest, mandate, propose, essential, vital, imperative* + **that**, ALWAYS use the **bare base verb** (even for singular subjects or past context!): "The regulator mandated that every branch **submit** (NOT *submits/submitted*) the report."',
          '**Hypothetical Subjunctive ("Were"):** For contrary-to-fact wishes or conditions, use **were** for ALL subjects ("If the policy **were** enacted today..."). Never write *If I was* in formal IBA/GMAT writing!',
          '**Four Conditional Blueprints:** **Zero (fact):** `If + present, present`; **First (real future):** `If + present, will + base`; **Second (unreal present):** `If + past (were), would + base`; **Third (unreal past):** `If + had V3, would have V3`.',
          '**No "Would" Inside the If-Clause:** Standard formal English NEVER writes *If he would have studied...* — keep **had studied** inside the if-clause and put **would have passed** in the result clause!'
        ]
      },
      {
        heading: 'Pronoun Clarity, Comparisons & Conciseness / Redundancy',
        body: 'Even a grammatically singular verb fails if a pronoun points to two possible nouns or compares an apple to an orange. Use **logic + elimination** to spot comparison and wordiness traps immediately.',
        bullets: [
          '**One Unambiguous Antecedent:** Every pronoun (*it, its, they, their, he, she*) must refer clearly to **one exact noun**. Wrong: "When the bank sued the firm, **it** froze assets." Fix by repeating the noun: "...**the bank** froze assets."',
          '**This / That / Which Orphan Trap:** Avoid starting a sentence with a bare **This** referring to a whole previous paragraph! Always add a summary noun: "**This decision**", "**This shift**", or "**This finding**".',
          '**Like vs As (Comparison Core):** Use **LIKE** + **noun / pronoun** (similarity: "*Like* Dhaka, Kolkata faces congestion"). Use **AS** + **clause (Subject + Verb)** or to mean "in the role of" ("*As* the CEO predicted, profits rose"). Use **such as** — NOT *like* — to introduce examples!',
          '**Logical Comparisons (that of / those of):** Compare **apples to apples**! Wrong: "The GDP of Bangladesh is higher than **Sri Lanka**" (GDP vs country!). Right: "...higher than **that of** Sri Lanka." Plural: "...deposits are larger than **those of** peer banks."',
          '**Countable vs Uncountable Pairs:** Use **fewer / many / number of** for countable nouns (*fewer errors, many branches*). Use **less / much / amount of** for uncountable nouns (*less risk, much liquidity*). Use **between** for 2 items; **among** for 3+.',
          '**Surgical Redundancy Cuts:** Eliminate doubled meanings immediately: *revert back → revert; repeat again → repeat; advance planning → planning; reason is because → reason is that; period of ten years → ten years; rise up → rise*.'
        ]
      },
      {
        heading: 'Analytical Idioms, Analogies (Bridge Sentences) & Double-Blank Completion',
        body: 'Vocabulary on IBA exams rewards **precision of logical relationship** rather than obscure memorized definitions. Pair clean idiom recognition with tight bridge sentences and structural pivot clues.',
        bullets: [
          '**High-Frequency Idiom Discrimination:** Memorize exact prepositions: *credit X **with** Y* (achievement), *attribute X **to** Y*, *distinguish X **from** Y*, *consider X Y* (NO *as/to be*!), *regard X **as** Y*, *prohibit X **from** doing*, *forbid X **to** do*, *different **from*** (never *different than* in formal prose!).',
          '**Bridge Sentence Method for Analogies:** Before glancing at options, link the stem pair `A : B` in a **short, specific, active-voice sentence** (e.g., `SCALPEL : SURGEON` → "A scalpel is the precise cutting tool used by a surgeon"). Test every choice inside that EXACT sentence.',
          '**Watch Word Order & Part of Speech:** Check direction (`Tool : User` ≠ `User : Tool`) and match grammatical category (`Adj : Noun` matches `Adj : Noun`). When two answers fit loosely, **tighten your bridge sentence** (add degree, intent, or necessity).',
          '**Exploit Secondary Meanings:** IBA analogies love secondary definitions: *table* (verb: postpone), *sanction* (approve OR penalize), *temper* (moderate), *harbor* (hold secretly), *check* (restrain), *flag* (grow weak).',
          '**Double-Blank Pivot Clues:** Classify the sentence’s logic FIRST using signal words: **Contrast** (*although, yet, whereas, despite, paradoxically*) → opposite charges (+/−); **Support/Parallel** (*moreover, similarly, indeed, thus, colon/semicolon*) → same charge (+/+ or −/−).',
          '**Never Fall for One-Blank Traps:** Test the **more constrained blank FIRST** to eliminate 2–3 choices instantly, then verify the remaining pair fits **both tone AND exact collocation** inside the complete sentence.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: Top 10 IBA / GMAT Sentence Correction Trigger Rules',
        headers: ['Error Type', 'Wrong Example', 'Corrected Form', 'Fast Detection Trigger'],
        rows: [
          ['SVA (Additive)', 'The CEO, with aides, are here.', 'The CEO, with aides, is here.', 'Ignore "with/along with/as well as"'],
          ['SVA (Neither/Nor)', 'Neither Ray nor his peers is ready.', 'Neither Ray nor his peers are ready.', 'Verb matches CLOSER noun'],
          ['SVA (Number of)', 'The number of loans have risen.', 'The number of loans has risen.', 'The number = singular; A number = plural'],
          ['Dangling Modifier', 'Running late, the bus was missed.', 'Running late, he missed the bus.', 'Opening phrase must touch its doer'],
          ['Parallelism', 'She likes to read, jog, and swimming.', 'She likes to read, jog, and swim.', 'Keep identical grammatical shapes'],
          ['Correlative Pair', 'Both he is smart and diligent.', 'He is both smart and diligent.', 'Check exact slot after both / not only'],
          ['Subjunctive Mood', 'They demanded that he pays now.', 'They demanded that he pay now.', 'Bossy verb + that + bare base verb'],
          ['Like vs As', 'Do it like I instructed you.', 'Do it as I instructed you.', 'Clause (S+V) requires AS, not LIKE'],
          ['Illogical Comparison', 'My score is higher than Rahim.', 'My score is higher than Rahim’s.', 'Compare score to score, not person'],
          ['Wordiness / Redundancy', 'The reason is because it rained.', 'The reason is that it rained.', 'Never write "reason is because"']
        ]
      },
      {
        title: 'Table 9.2: High-Frequency Analytical Idiom Pairs (Correct vs Wrong)',
        headers: ['Correct Idiom', 'Avoid / Wrong Form', 'Core Meaning / Usage Note', 'Example Clue'],
        rows: [
          ['between A and B', 'between A to B / among (2)', 'Strictly for TWO items', 'between Dhaka and Sylhet'],
          ['different from', 'different than / different to', 'Standard formal comparison', 'different from last year’s'],
          ['consider X Y', 'consider X as Y / to be Y', 'Zero connector needed', 'consider him qualified'],
          ['regard X as Y', 'regard X to be Y', 'Must keep "as"', 'regard this as vital'],
          ['distinguish X from Y', 'distinguish X and Y', 'Use "between X and Y" for pairs', 'distinguish fact from rumor'],
          ['prefer X to Y', 'prefer X than Y / over Y', 'Always pair with "to"', 'prefer quality to speed'],
          ['not only X but also Y', 'not only X but Y also (weak)', 'Strict parallel slot match', 'not only fast but also accurate'],
          ['so + adj + that', 'so + adj + as to (wordy)', 'Cause leading to result clause', 'so steep that sales fell'],
          ['prohibit X from -ing', 'prohibit X to do', 'Compare: forbid X to do', 'prohibit staff from sharing'],
          ['twice as many X as Y', 'twice more X than Y', 'Use "as many/much... as"', 'twice as many branches as in 2015']
        ]
      },
      {
        title: 'Table 9.3: Core Analogy Relationship Types & Bridge Templates',
        headers: ['Relationship Type', 'Classic Stem Pair', 'Precise Bridge Sentence', 'Exam Watchout'],
        rows: [
          ['Degree / Intensity', 'ANNOY : INFURIATE', 'To infuriate is to annoy to an extreme degree.', 'Check lesser → greater vs reverse'],
          ['Tool : Purpose / User', 'CHISEL : SCULPT', 'A chisel is a tool used to sculpt.', 'Match specificity of action'],
          ['Lack / Absence', 'ANEMIC : BLOOD', 'Anemic means deficient in blood.', 'Look for negative prefixes'],
          ['Cause : Effect', 'FATIGUE : YAWN', 'Fatigue commonly triggers a yawn.', 'Check inevitable vs merely possible'],
          ['Worker : Workplace', 'CURATOR : MUSEUM', 'A curator manages a museum.', 'Distinguish job vs raw material'],
          ['Antonym / Contrast', 'TACITURN : LOQUACIOUS', 'Taciturn is the exact opposite of loquacious.', 'Verify identical part of speech'],
          ['Part : Whole', 'CHAPTER : NOVEL', 'A chapter is a structural division of a novel.', 'Check defining vs optional part'],
          ['Symbol : Concept', 'WHITE FLAG : SURRENDER', 'A white flag conventionally symbolizes surrender.', 'Watch cultural/legal symbols'],
          ['Mitigation / Remedy', 'ANALGESIC : PAIN', 'An analgesic relieves or reduces pain.', 'Check cures vs merely masks']
        ]
      }
    ],
    formulas: [
      {
        name: 'SVA Core Stripping Rule',
        eq: 'True Subject  [ignore , additive phrase ,  /  of-phrase]  →  Main Verb',
        note: 'Additive phrases (along with, as well as, together with) never alter verb number.'
      },
      {
        name: 'Proximity Agreement (Neither / Either)',
        eq: 'Neither A nor B  →  Verb agrees with B   (the closer noun)',
        note: 'Always place the plural noun second when stylistic ordering is available.'
      },
      {
        name: 'Modifier Touch Rule (Opening Participial)',
        eq: '[Opening -ing / -ed Modifier],  +  [Logical Doer / Subject]  +  Verb',
        note: 'If the noun right after the comma cannot perform the opening action, eliminate!'
      },
      {
        name: 'Correlative Parallelism Template',
        eq: 'not only [X]  but also [Y]   |   both [X]  and [Y]   (Form(X) = Form(Y))',
        note: 'Shift the correlative trigger right before X so both halves carry equal weight.'
      },
      {
        name: 'Mandative Subjunctive Syntax',
        eq: 'Demand / Insist / Recommend / Essential  +  that  +  Subject  +  Base Verb (V_0)',
        note: 'Never add -s, -ed, or should — e.g., "recommended that she attend".'
      },
      {
        name: 'Four Conditional Verb Pairings',
        eq: '0: Pres→Pres  |  1: Pres→Will+V_0  |  2: Past(were)→Would+V_0  |  3: Had+V_3→Would have+V_3',
        note: 'Never place "would" inside the standard formal if-clause.'
      },
      {
        name: 'Comparison Connector Split (Like vs As)',
        eq: 'LIKE  +  Noun / Pronoun   |   AS  +  Clause (Subject + Verb)',
        note: 'Use "such as" (never "like") when listing concrete illustrative examples.'
      },
      {
        name: 'Logical Noun-Substitute Comparison',
        eq: 'Singular Noun  ↔  that of   |   Plural Noun  ↔  those of',
        note: 'Prevents comparing a metric (GDP, rate, policy) directly against a country or firm.'
      },
      {
        name: 'Analogy Bridge Test Equation',
        eq: 'Bridge(A, B)  ≡  Bridge(C, D)   with identical Order & Part of Speech',
        note: 'If two options fit, tighten the bridge with degree, intent, or necessity.'
      },
      {
        name: 'Double-Blank Polarity Pivot Rule',
        eq: 'Contrast Pivot ⇒ Charge(B_1) = −Charge(B_2)   |   Support Pivot ⇒ Charge(B_1) = +Charge(B_2)',
        note: 'Solve the more restrictive blank first; eliminate half-right pairs strictly.'
      }
    ],
    workedExamples: [
      {
        title: 'Multi-Error GMAT/IBA Sentence Correction Elimination',
        problem: 'Choose the best replacement for the underlined segment:\n*Neither the branch manager nor the junior analysts, along with the regional auditor, **was aware that the policy required each officer to review, assess, and updating** the risk log.*',
        steps: `Step 1 (Check SVA — Proximity Rule):
Core structure: "Neither [singular: manager] nor [plural: analysts] ... verb"
Parenthetical "along with the regional auditor" is an additive distractor — IGNORE it!
Closer subject = **analysts** (plural) ⇒ verb must be **were aware** (eliminate "was aware").

Step 2 (Check Parallelism in List):
"...to review (base), assess (base), and updating (-ing)" → BROKEN parallelism!
Fix all three to base infinitives: "...to review, assess, and **update** the risk log."

Step 3 (Verify "Each Officer"):
"each officer" is singular, followed by infinitive "to review, assess, and update" — grammatically clean!

Answer: ==were aware that the policy required each officer to review, assess, and update==`,
        shortcut: 'Spot two independent splits (was/were AND updating/update) — each split wipes out 2 options in under 10 seconds!'
      },
      {
        title: 'Dangling Modifier + Illogical Comparison Fix',
        problem: 'Diagnose both grammatical errors and rewrite cleanly:\n*Published in 2024, **the economists found that the central bank’s inflation model performed better than rival emerging economies.***',
        steps: `Step 1 (Test Opening Modifier):
"Published in 2024," MUST touch what was published — the **central bank’s inflation model** (NOT "the economists"!).

Step 2 (Test Comparison Symmetry):
"...performed better than **rival emerging economies**" compares a *model* to entire *economies* (illogical!).
Since **model** is singular, insert **that of**: "...better than **that of** rival emerging economies."

Step 3 (Check Clean Rewrite):
"Published in 2024, **the central bank’s inflation model** outperformed **that of** rival emerging economies."
Answer: ==Published in 2024, the central bank’s inflation model outperformed that of rival emerging economies.==`,
        shortcut: 'Match pronoun number strictly to the noun being compared: singular ("model") → **that of**; plural ("models") → **those of**!'
      },
      {
        title: 'Mandative Subjunctive & Idiom Split',
        problem: 'Select the error-free option:\n*(A) The board insisted that the CFO is resigning and forbade him to access client files.*\n*(B) The board insisted that the CFO resign and forbade him to access client files.*\n*(C) The board insisted that the CFO resign and forbade him from accessing client files.*',
        steps: `Step 1 (Check Mandative Subjunctive):
Trigger verb: **insisted that** ⇒ requires bare base verb **resign** (eliminate A: "is resigning").

Step 2 (Check "Forbid" vs "Prohibit" Idiom):
• **forbid** X **to** + base verb ("forbade him **to access**") ✓
• **prohibit** X **from** + -ing ("prohibited him **from accessing**") ✓
So (C) mismatches "forbade ... from accessing" — WRONG!

Step 3 (Confirm Option B):
"insisted that the CFO resign" (subjunctive ✓) + "forbade him to access" (idiom ✓).
Answer: ==(B) The board insisted that the CFO resign and forbade him to access client files.==`,
        shortcut: 'Memorize the exact duo: **FORBID → TO do** vs **PROHIBIT → FROM doing**!'
      },
      {
        title: 'Analogy Bridge Sentence Refinement',
        problem: 'Solve the analogy `EPHEMERAL : PERMANENCE` from:\n*(A) fragile : strength  (B) verbose : brevity  (C) lucrative : profit  (D) stagnant : stillness*',
        steps: `Step 1 (Classify Parts of Speech):
Stem = **Adjective : Noun** (*ephemeral* = adj, *permanence* = noun). All choices match Adj : Noun.

Step 2 (Form Exact Bridge Sentence):
"Something that is **ephemeral** (lasting a very short time) inherently **lacks permanence**."

Step 3 (Test Each Choice in the Bridge):
• (A) Something **fragile** lacks **strength** (closely related, physical toughness — keep temporarily!).
• (B) Something **verbose** (using too many words) inherently **lacks brevity** (conciseness — direct conceptual antonym pair! Keep!).
• (C) Something **lucrative** HAS profit (wrong polarity — eliminate).
• (D) Something **stagnant** HAS stillness (wrong polarity — eliminate).

Step 4 (Tighten the Bridge Between A & B):
*ephemeral* vs *permanence* describes **exact definitional negation** ("lasting briefly" = not "lasting permanently"). Similarly, *verbose* = not *brevity* (exact direct antonym noun!). *Fragile* denotes easily broken rather than strictly lacking force/strength.
Answer: ==(B) verbose : brevity==`,
        shortcut: 'When two pairs survive the first bridge, test exact **definitional negation** (X literally means "not Y")!'
      },
      {
        title: 'Double-Blank Completion via Contrast Pivot',
        problem: 'Fill both blanks:\n*Although the director’s public remarks sounded ______, internal memos revealed a deeply ______ assessment of the merger’s short-term liquidity risks.*\n*(A) sanguine ... bleak  (B) dour ... pessimistic  (C) candid ... transparent  (D) hesitant ... buoyant*',
        steps: `Step 1 (Locate Pivot Signal):
Opening word **Although** establishes a **CONTRAST pivot** between public remarks (Blank 1) and internal memos (Blank 2).
Therefore Charge(Blank 1) = **− Charge(Blank 2)**.

Step 2 (Eliminate Same-Charge Pairs):
• (B) dour (−) ... pessimistic (−) → same charge → ELIMINATE!
• (C) candid (+) ... transparent (+) → same charge → ELIMINATE!

Step 3 (Check Exact Context Fit on Survivors):
Context phrase after Blank 2 = "short-term liquidity **risks**" — an alarming internal view should be **negative (−)**!
• (A) **sanguine** (cheerfully optimistic, +) ... **bleak** (gloomy/discouraging, −) → matches tone AND contrast ✓
• (D) hesitant (−) ... buoyant (cheerful, +) → illogical to feel "buoyant" about liquidity risks → ELIMINATE!
Answer: ==(A) sanguine ... bleak==`,
        shortcut: 'The word **sanguine** (optimistic, NOT bloody!) is one of IBA’s all-time favorite vocabulary traps!'
      }
    ],
    setterTraps: [
      'Additive Phrase SVA Trap: "The report, together with its appendices, are due" is WRONG — ignore everything inside commas after "together with/along with/as well as" and pick "is"!',
      'Dangling Opening Modifier Trap: Always check the VERY FIRST noun after the comma! "Using advanced software, the errors were caught" fails because errors cannot use software.',
      '"Like" vs "Such As" / "As" Trap: Never use "like" to introduce a clause (S + V) or concrete examples in formal IBA/GMAT questions — use "as" for clauses and "such as" for examples.',
      '"Consider X as Y" Redundancy Trap: Formal English says "consider him qualified" (NO "as" and NO "to be"), whereas "regard him as qualified" REQUIRES "as"!',
      'One-Blank Analogy/Completion Trap: Never select a double-blank choice just because Blank 1 sounds impressive! Both blanks must obey the pivot polarity (+/−) AND collocation.',
      'বাংলা সতর্কতা — "Neither A nor B" বা "Either A or B" থাকলে সবসময় ভার্বের ঠিক কাছের Subject (B) অনুযায়ী singular/plural ঠিক করুন; আর "The number of" মানে সর্বদা singular, কিন্তু "A number of" মানে সর্বদা plural!'
    ],
    uncommonFramework: `IBA / BB AD / NSI AD — Chapter 9 Verbal Editing & Completion Written Framework:
1. Strip the Core First: Cross out prepositional phrases, appositives, and additive clauses to isolate Subject + Verb + Object.
2. Run the 5-Point SC Scan in Order: (1) SVA -> (2) Modifiers -> (3) Parallelism -> (4) Pronoun/Tense/Subjunctive -> (5) Comparisons/Idioms/Conciseness.
3. For Written Error-Correction Tasks: State the exact rule name, quote the faulty phrase, provide the corrected phrase, and verify zero new errors were introduced.
4. For Vocabulary/Double-Blanks: Lock pivot signals (although/yet vs moreover/thus) BEFORE reading choices, and write a tight active-voice Bridge Sentence for every analogy.`,
    mcqs: [
      {
        q: 'The managing director, accompanied by four senior vice presidents, _____ scheduled to address the press conference tomorrow.',
        options: ['is', 'are', 'were', 'have been'],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: '"Accompanied by four senior vice presidents" is an additive phrase and does NOT affect verb number. Core singular subject "The managing director" requires ==is==.'
      },
      {
        q: 'Neither the quarterly audit findings nor the revised compliance guideline _____ sufficient to reassure foreign investors.',
        options: ['are', 'is', 'were', 'have been'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Under the nor-proximity rule, the verb agrees with the closer subject "the revised compliance guideline" (singular), taking ==is==.'
      },
      {
        q: 'Choose the grammatically CORRECT sentence regarding "number of".',
        options: [
          'The number of mobile-banking accounts have doubled since 2020.',
          'A number of rural branches has closed during the restructuring.',
          'The number of digital transactions has surged dramatically.',
          'A number of policy reforms was announced on Tuesday.'
        ],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: '"The number of" refers to a single count → SINGULAR verb (**has**). "A number of" means "several" → PLURAL verb (**have/were**). Only ==The number of digital transactions has surged dramatically.== is correct.'
      },
      {
        q: 'Identify the sentence that is FREE of any dangling or misplaced modifier.',
        options: [
          'Reviewing the loan application, several missing signatures were noticed.',
          'After completing the five-year forecast, the board approved the expansion.',
          'Exhausted by the marathon session, the coffee tasted bitter to the analysts.',
          'Having revised the tax schedule, revenues are expected to climb rapidly.'
        ],
        ans: 1,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'In (A), signatures cannot review; in (C), coffee cannot be exhausted; in (D), revenues cannot revise. Only ==After completing the five-year forecast, the board approved the expansion.== places the logical doer ("the board") right after the comma.'
      },
      {
        q: 'Select the sentence with FLAWLESS parallelism.',
        options: [
          'The new fintech app promises faster transfers, lower fees, and to improve security.',
          'The new fintech app promises not only faster transfers but also lower fees.',
          'The new fintech app not only promises faster transfers but also lower fees.',
          'The new fintech app promises both faster transfers as well as lower fees.'
        ],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '"Not only X but also Y" requires identical forms right after each marker: "not only **faster transfers** (noun phrase) but also **lower fees** (noun phrase)". Option (C) misplaces "not only" before the verb, and (D) pairs "both" with "as well as" incorrectly. Answer: ==(B)==.'
      },
      {
        q: 'The regulator mandated that every commercial bank _____ its capital-adequacy ratio before the end of the quarter.',
        options: ['publishes', 'will publish', 'published', 'publish'],
        ans: 3,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'After the mandative subjunctive trigger "mandated that", use the bare base verb (V_0) regardless of singular subject or past main verb: ==publish==.'
      },
      {
        q: 'If the central bank _____ the benchmark rate six months earlier, inflation would have stabilized much sooner.',
        options: ['had raised', 'raised', 'would raise', 'would have raised'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Third conditional (unreal past): `If + past perfect (had + V_3), would have + V_3`. Never place "would" inside the if-clause. Correct verb: ==had raised==.'
      },
      {
        q: 'Choose the sentence with the most LOGICAL and grammatically correct comparison.',
        options: [
          'The export growth of Bangladesh outpaced Vietnam last fiscal year.',
          'The export growth of Bangladesh outpaced that of Vietnam last fiscal year.',
          'The export growth of Bangladesh outpaced those of Vietnam last fiscal year.',
          'The export growth of Bangladesh outpaced like Vietnam did last fiscal year.'
        ],
        ans: 1,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'You must compare "export growth" (singular noun) to the export growth **of Vietnam** — NOT to the country itself! Singular substitute = **that of**. Answer: ==The export growth of Bangladesh outpaced that of Vietnam last fiscal year.=='
      },
      {
        q: 'Select the correct connector to complete: "_____ several emerging-market peers, the local currency remained remarkably resilient, just _____ analysts had forecast."',
        options: ['As ... like', 'Such as ... like', 'Like ... as', 'As ... as'],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Before a noun phrase ("several emerging-market peers") use **Like**; before a full clause ("analysts had forecast") use **as**. Answer: ==Like ... as==.'
      },
      {
        q: 'Which option demonstrates the most CONCISE and redundancy-free formal English?',
        options: [
          'The main reason the project stalled is because of insufficient advance planning.',
          'The reason the project stalled is that planning was insufficient.',
          'In my personal opinion, I think we should repeat the audit test again.',
          'The committee decided to revert back to its original prior policy.'
        ],
        ans: 1,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: '(A) has "reason is because" + "advance planning"; (C) has "personal opinion/I think" + "repeat again"; (D) has "revert back" + "original prior". Only ==The reason the project stalled is that planning was insufficient.== is clean and idiomatic.'
      },
      {
        q: 'Select the idiomatic completion: "Economists distinguish short-term liquidity shocks _____ structural solvency crises, and they prohibit banks _____ concealing bad loans."',
        options: ['and ... to', 'from ... to', 'to ... from', 'from ... from'],
        ans: 3,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'Exact GMAT/IBA idioms: **distinguish X from Y** and **prohibit X from -ing**. Answer: ==from ... from==.'
      },
      {
        q: 'Choose the best sentence regarding "fewer/less" and "between/among".',
        options: [
          'There are fewer complaints this month between the two regional hubs.',
          'There are less complaints this month among the two regional hubs.',
          'There are less complaints this month between the two regional hubs.',
          'There are fewer complaints this month among the two regional hubs.'
        ],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '"Complaints" is countable → **fewer**; "two regional hubs" → **between**. Answer: ==There are fewer complaints this month between the two regional hubs.=='
      },
      {
        q: 'Identify the idiomatic error in: "Most investors regard the merger as a prudent move and consider the valuation to be fair."',
        options: [
          '"regard the merger as" should be "regard the merger to be"',
          '"Most investors" should take singular "regards"',
          '"consider the valuation to be fair" should be "consider the valuation fair"',
          'There is no error in the sentence'
        ],
        ans: 2,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Formal GMAT/IBA idiom: **regard X as Y** is correct, while **consider X Y** takes NO "to be" or "as". Therefore ==consider the valuation fair== fixes the only error.'
      },
      {
        q: 'ANALOGY — SCALPEL : SURGEON ::',
        options: ['canvas : painter', 'blueprint : building', 'patient : hospital', 'gavel : judge'],
        ans: 3,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'Bridge: "A **scalpel** is a handheld tool characteristically wielded by a **surgeon** in their profession." Likewise, a **gavel** is a handheld tool wielded by a **judge**. (Canvas is a surface, not a tool.) Answer: ==gavel : judge==.'
      },
      {
        q: 'ANALOGY — DROUGHT : FAMINE ::',
        options: ['negligence : accident', 'vaccine : infection', 'recession : prosperity', 'library : volume'],
        ans: 0,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Bridge: "Prolonged **drought** frequently acts as a direct cause resulting in **famine**." Likewise, **negligence** frequently causes an **accident**. Answer: ==negligence : accident==.'
      },
      {
        q: 'ANALOGY — LACONIC : WORDS ::',
        options: ['affluent : assets', 'verbose : syllables', 'frugal : money', 'agile : speed'],
        ans: 2,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Bridge: "A **laconic** person is sparing/economical in the use of **words**." Likewise, a **frugal** person is sparing/economical in the use of **money**. Answer: ==frugal : money==.'
      },
      {
        q: 'ANALOGY — PALLIATIVE : SYMPTOM ::',
        options: ['catalyst : reaction', 'archive : record', 'microscope : specimen', 'tourniquet : bleeding'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Bridge: "A **palliative** alleviates or temporarily controls a **symptom** (without curing the root cause)." Likewise, a **tourniquet** checks/controls **bleeding**. Answer: ==tourniquet : bleeding==.'
      },
      {
        q: 'Far from being ______ by the sudden tariff hike, the export consortium responded with a ______ strategy that captured two new European markets within a year.',
        options: ['daunted ... resilient', 'emboldened ... timid', 'heartened ... reckless', 'indifferent ... hesitant'],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: '"Far from being X" sets up a CONTRAST pivot against the positive outcome ("captured two new markets"). So X must be negative (**daunted** = intimidated) and Blank 2 positive (**resilient** = adaptable/strong). Answer: ==daunted ... resilient==.'
      },
      {
        q: 'The CFO’s tone during the earnings call was deliberately ______; rather than issuing bold forecasts, she offered ______ projections hedged with careful caveats.',
        options: ['effusive ... sweeping', 'belligerent ... buoyant', 'measured ... tentative', 'candid ... reckless'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Semicolon + "rather than issuing bold forecasts" signals SUPPORT for cautious language in both blanks. **measured** (restrained/careful) and **tentative** (provisional/hedged) align seamlessly. Answer: ==measured ... tentative==.'
      },
      {
        q: 'Because the whistleblower’s documents were ______ by independent auditors, the committee could no longer dismiss the allegations as merely ______.',
        options: ['refuted ... credible', 'fabricated ... baseless', 'obscured ... factual', 'corroborated ... spurious'],
        ans: 3,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: '"Because" + "could no longer dismiss" means auditors CONFIRMED the documents (**corroborated**), so the allegations could not be called false/fake (**spurious**). Answer: ==corroborated ... spurious==.'
      }
    ],
    written: [
      {
        q: 'Read the following paragraph containing FIVE distinct GMAT/IBA grammatical errors. Rewrite the entire paragraph cleanly and list each error with its exact grammatical rule:\n"Neither the credit officer nor the risk analysts, together with the compliance head, was prepared for the surge in defaults. Reviewing the portfolio, several unverified collateral deeds surfaced. The committee demanded that the branch submits a revised audit and to strengthen internal controls. Ultimately, the default rate of the regional branches remained far lower than national competitors."',
        marks: '10 Marks • IBA MBA / BB AD Editing Written',
        framework: '1) Scan sentence by sentence -> 2) Tag all 5 errors (SVA, Dangling Modifier, Subjunctive, Parallelism, Comparison) -> 3) Present clean rewritten paragraph + numbered error table.',
        modelAnswer: `Five Errors Diagnosed & Rules:
1. **SVA (Proximity + Additive Phrase):** "was prepared" → **"were prepared"**
   Ignore "together with the compliance head"; with *neither A nor B*, verb matches closer plural noun *risk analysts*.
2. **Dangling Opening Modifier:** "Reviewing the portfolio, several unverified collateral deeds surfaced." → **"Reviewing the portfolio, the team uncovered several unverified collateral deeds."** (Deeds cannot review a portfolio!)
3. **Mandative Subjunctive:** "demanded that the branch submits" → **"demanded that the branch submit"** (Bare base verb after *demand that*.)
4. **Parallelism:** "...a revised audit and to strengthen internal controls" → **"...a revised audit and a plan to strengthen internal controls"** (or better: "...demanded that the branch **submit** a revised audit and **strengthen** internal controls" — parallel base verbs!)
5. **Illogical Comparison:** "lower than national competitors" → **"lower than that of national competitors"** (Compare *default rate* to *default rate* using singular *that of*.)

Clean Rewritten Paragraph:
"Neither the credit officer nor the risk analysts, together with the compliance head, **were** prepared for the surge in defaults. Reviewing the portfolio, **the investigators uncovered** several unverified collateral deeds. The committee demanded that the branch **submit** a revised audit and **strengthen** internal controls. Ultimately, the default rate of the regional branches remained far lower than **that of** national competitors."`
      },
      {
        q: 'Explain the exact difference between the pairs (a) *like* vs *as*, (b) *consider X Y* vs *regard X as Y*, (c) *fewer* vs *less*, and (d) *which* vs *that*, providing one original banking/economics sentence demonstrating correct usage for EACH word (8 sentences total).',
        marks: '8 Marks • BB AD / Combined Bank Verbal Written',
        framework: '1) State the precise syntactic rule for each pair -> 2) Write one crisp, domain-authentic banking sentence per word -> 3) Avoid vague generic examples.',
        modelAnswer: `(a) **like** (before noun/pronoun) vs **as** (before clause or role):
• *Like* Singapore, Hong Kong maintains a strict regulatory framework for capital buffers.
• The treasury desk hedged currency exposure *as* the chief economist had recommended.

(b) **consider X Y** (no connector) vs **regard X as Y** (requires *as*):
• Analysts *consider* the revised Basel framework essential for systemic stability.
• Central bankers *regard* digital public infrastructure *as* a catalyst for financial inclusion.

(c) **fewer** (countable nouns) vs **less** (uncountable/mass nouns):
• Automated KYC verification produced *fewer* onboarding errors across urban branches.
• Holding diversified sovereign bonds exposes a lender to *less* market volatility.

(d) **which** (comma + non-essential extra info) vs **that** (no comma + essential restricting info):
• The remittance incentive, *which* was introduced in 2019, boosted official banking inflows.
• Loans *that* remain overdue for ninety days are classified as non-performing assets.`
      },
      {
        q: 'For each of the following three IBA-style analogy stems, (1) write an exact, active-voice Bridge Sentence, (2) identify the relationship category, and (3) construct a SECOND original analogy pair matching the exact same bridge:\n(a) MITIGATE : SEVERITY   (b) ICONOCLAST : TRADITION   (c) PROLIX : CONCISENESS',
        marks: '9 Marks • IBA MBA Verbal Reasoning Written',
        framework: '1) Define both stem words accurately -> 2) Build a tight, unambiguous bridge -> 3) Supply an original pair verifying identical part of speech & order.',
        modelAnswer: `(a) **MITIGATE : SEVERITY** (Verb : Noun)
• Relationship: Reduction / Remedy
• Bridge: "To *mitigate* is to lessen or soften the *severity* of something negative."
• Matching Original Pair: **SOOTHE : AGITATION** (or **ASSUAGE : GRIEF** — "To assuage is to lessen grief.")

(b) **ICONOCLAST : TRADITION** (Noun : Noun)
• Relationship: Person Who Attacks / Opposes Concept
• Bridge: "An *iconoclast* is a person who actively challenges or attacks cherished *tradition*."
• Matching Original Pair: **REBEL : AUTHORITY** (or **DISSIDENT : ORTHODOXY** — identical ideological opposition!)

(c) **PROLIX : CONCISENESS** (Adjective : Noun)
• Relationship: Lack / Definitional Absence
• Bridge: "Something that is *prolix* (tediously wordy) inherently lacks *conciseness*."
• Matching Original Pair: **EPHEMERAL : DURABILITY** (or **TURBULENT : SERENITY** — adj lacking defining noun!)`
      },
      {
        q: 'Rewrite the following bloated corporate memo into a crisp, authoritative executive paragraph of UNDER 55 words while preserving every essential fact:\n"In my personal opinion, I think that the main reason why our digital loan app experienced a period of time with fewer customer approvals is because the system needed to revert back to manual review processes. It is essential that all branch officers must repeat the verification step again and submit the final end result by Friday."',
        marks: '8 Marks • Petrobangla / BB AD Executive Writing',
        framework: '1) Strip every redundancy ("personal opinion/I think", "reason why... because", "period of time", "revert back", "repeat again", "final end result") -> 2) Apply mandative subjunctive ("essential that... submit") -> 3) Verify word count < 55 words.',
        modelAnswer: `Redundancies Eliminated:
• "In my personal opinion, I think" → omitted (executive voice)
• "main reason why... is because" → "stalled because" / "declined because"
• "period of time with" → omitted
• "revert back" → "reverted"
• "essential that all branch officers must" → mandative subjunctive "essential that all officers **repeat**"
• "repeat ... again" → "repeat"; "final end result" → "results"

Crisp Executive Rewrite (38 words):
"Digital loan approvals declined because the system temporarily reverted to manual review. It is essential that all branch officers repeat the verification step and submit the results by Friday so normal turnaround times resume promptly."

Word Count Check: ==38 words== (well under 55-word cap; zero meaning lost; zero redundancies!).`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Reading Comprehension, AWA Essays & Exam-Hall Strategy Vault
  // =========================================================================
  {
    id: 'iba-ch10-reading-comp-analytical-writing-vault',
    title: 'Chapter 10: Reading Comprehension, Analytical Writing (AWA) & Exam-Hall Strategy Vault',
    textbook: 'GMAT Official Guide (RC & AWA) • Manhattan Prep Reading Comp • BB AD / NSI AD / Petrobangla Past Papers',
    basicsBn: 'চূড়ান্ত সাফল্যের জন্য শুধু জানলেই চলে না — পরীক্ষা-হলে সঠিক কৌশল, নেগেটিভ মার্কিংয়ের Expected Value (EV) হিসাব এবং সময় বণ্টনই (Time Allocation) নির্ধারণ করে আপনি কাট-অফ পার করবেন কি না! এই সমাপ্তি অধ্যায়ে থাকছে IBA/BB AD Reading Comprehension-এর Active Passage Mapping, ৬-ব্যান্ড Analytical Writing Assessment (AWA Argument Critique ও Issue Essay) পূর্ণাঙ্গ মডেল রচনাসহ, এবং NSI AD, পেট্রোবাংলা, BB AD ও IBA পরীক্ষার সেকশনাল কাট-অফ ও নেগেটিভ মার্কিং EV ভল্ট।',
    sections: [
      {
        heading: 'IBA & BB AD Reading Comprehension: Active Passage Mapping',
        body: 'Dense economics, science, or policy passages punish word-for-word memorization. Top scorers read **structurally**: tracking *why* each paragraph exists, not memorizing every number! See Fig. IB9.1(b).',
        diagram: 'fig-iba-rc-sc-map',
        bullets: [
          '**30-Second Paragraph Map:** After each paragraph, jot a **5-to-7-word mental/margin tag**: `¶1: Conventional view + flaw`, `¶2: Author’s study evidence`, `¶3: Exception/caveat`, `¶4: Policy implication`. This builds an instant GPS for Detail questions!',
          '**Pivot Words Mark the Thesis:** Slow down whenever you hit contrast or concession words: **however, yet, nevertheless, nonetheless, albeit, although, whereas, in contrast, paradoxically, rather**. The author’s true viewpoint almost ALWAYS sits *right after* a pivot!',
          '**Separate Author’s Voice from Quoted Views:** Track attribution strictly! Phrases like *Critics argue*, *Traditionally, scholars assumed*, or *Supporters contend* represent **other people’s opinions** — NEVER assume the author endorses them unless a positive marker confirms it.',
          '**Read First & Last Sentences with Extra Care:** Opening sentences reveal topic and scope; closing sentences frequently deliver the **conclusion, synthesis, or author’s measured caveat**.',
          '**Skip Technical Jargon Details on Pass 1:** When a paragraph lists five biochemical enzymes or three bond-pricing equations, simply note "details explaining mechanism X" and return ONLY if a specific Detail question asks for them!',
          '**Ideal Pacing Budget:** Spend **~2.5 minutes** mapping a 350-word passage and **~45–60 seconds per question** — rushing the passage in 45 seconds forces wasteful rereading on every single question.'
        ]
      },
      {
        heading: 'RC Question Archetypes & Surgical Trap Elimination',
        body: 'Right answers in IBA and GMAT Reading Comprehension are notoriously **cautious, paraphrased, and strictly bound to passage text**. Learning the 5 classic distractor traps lets you eliminate wrong choices with confidence.',
        bullets: [
          '**Main Idea / Primary Purpose:** Test EVERY word of the answer choice against ALL paragraphs! A choice summarizing only ¶2 is a **Too-Narrow trap**; one claiming broader global policy is a **Too-Broad trap**. Match the main verb accurately (*evaluate, qualify, critique, explain*, NOT *prove conclusively* unless absolute!).',
          '**Specific Detail ("According to the passage"):** Always **go back to the exact line** using your paragraph map — never trust memory alone! The correct option closely paraphrases the text without adding outside assumptions.',
          '**Inference ("Must be true / Implies"):** A valid inference is a **tiny, airtight logical step** beyond stated facts (zero wild leaps!). Ask: "Could this choice be FALSE if the passage is 100% true?" If YES, eliminate it.',
          '**Author’s Tone & Attitude:** Formal academic authors are almost always **measured, analytical, cautiously optimistic, skeptical, or mildly critical** — almost NEVER *hysterical, outraged, ecstatic, indifferent, or dogmatically dismissive*!',
          '**Function ("Why does the author mention X?"):** Read 1–2 sentences **before** the target phrase to locate the claim X supports, illustrates, qualifies, or refutes. Function asks *why*, never *what*!',
          '**The 5 Classic RC Traps:** **(1) Extreme Language** (*always, never, only, solely, completely*); **(2) Distortion/Twist** (uses real passage keywords in an altered relationship); **(3) Reversal** (flips cause & effect or author vs critic); **(4) Out of Scope** (sounds true in real life, never stated in text); **(5) Half-Right / Half-Wrong** (first half verbatim, last 3 words fatal!).'
        ]
      },
      {
        heading: 'Analytical Writing Assessment (AWA): Argument Critique 6-Band Blueprint',
        body: 'In an **Argument Critique** (used in IBA MBA, GMAT, and senior corporate MTO assessments), you are NOT asked whether you agree with the conclusion — you are asked to **evaluate how logically sound the argument’s evidence is**!',
        bullets: [
          '**Golden Rule — Attack the Reasoning, Not the Topic:** Never say "In my opinion, the company should launch the product anyway." Instead write: "The memo’s conclusion rests on **three unsubstantiated assumptions** that weaken its logical validity."',
          '**The 6 Universal Logical Flaws to Hunt:** **(1) Correlation ≠ Causation** (event A preceded B ≠ A caused B); **(2) Unrepresentative / Small Sample** (survey of 1 suburb ≠ nationwide behavior); **(3) False Analogy** (City X succeeded ≠ City Y matches conditions); **(4) "All Things Equal" Fallacy** (ignores inflation, rivals, macro shifts); **(5) Unstated Cost / Downside** (revenue rose ≠ profit rose!); **(6) Ambiguous Term** ("success", "popular", "affordable" left undefined).',
          '**5-Paragraph 6-Band Structure (25–30 min):** **¶1 Intro** (restate argument’s claim + state thesis: flawed due to X, Y, Z); **¶2 Flaw 1** (quote premise → explain logical gap → give concrete counter-scenario); **¶3 Flaw 2**; **¶4 Flaw 3**; **¶5 Conclusion** (specify what exact evidence would *repair* or strengthen the argument!).',
          '**Strong Analytical Signposts:** Use precise evaluative diction: *presumes without warrant, conflates correlation with causation, extrapolates prematurely, omits counterfactual costs, remains equivocal*.',
          '**Provide Concrete Counter-Scenarios:** Never merely label a flaw! Give a sharp 2-line alternative explanation (e.g., "Sales may have risen simply due to seasonal holiday demand or a competitor’s supply outage").',
          '**Strengthening Suggestions Earn Band 6:** Dedicating the final paragraph to **actionable evidence needed** (e.g., controlled pilot study, net-margin audit, inflation-adjusted baseline) signals executive-grade critical thinking.'
        ]
      },
      {
        heading: 'Analytical Issue Essay & BB AD Focus Writing: 6-Band Architecture',
        body: 'Unlike an Argument Critique, an **Issue Essay** (or BB AD Focus Writing) asks you to take a **reasoned, nuanced stance** on a policy, economic, or societal debate and defend it with structured evidence.',
        bullets: [
          '**Qualified Thesis Beats Blind Extremes:** Instead of "Technology destroys all jobs," write a **nuanced Band-6 thesis**: "While automation displaces routine clerical roles in the short term, targeted reskilling and regulatory safeguards enable it to expand overall productivity and financial inclusion."',
          '**PEEL Body Paragraph Formula:** Every body paragraph follows **P**oint (clear topic sentence) → **E**vidence (concrete macro, Bangladesh/global banking, or historical example) → **E**xplanation (how it proves the thesis) → **L**ink (bridge to next paragraph or thesis).',
          '**Steel-Man Counterargument + Rebuttal:** Dedicate **one full body paragraph (¶4)** to stating the **strongest opposing viewpoint** fairly ("Critics legitimately warn that…"), then rebut or qualify it with a concrete safeguard or broader perspective!',
          '**High-Impact Evidence Bank (Zero Made-Up Fake Stats!):** Never invent exact percentages (e.g., "73.4% of banks failed"). Use credible, verifiable real-world concepts: *bKash/Nagad MFS expansion, agent banking, Bangladesh Bank Basel III/MPS tools, remittance incentives, East Asian export transformation, 2008 subprime crisis*.',
          '**Vary Sentence Rhythm & Vocabulary:** Mix crisp punchy sentences (10–14 words) with well-controlled complex sentences (22–30 words). Precision (*alleviate, catalyze, exacerbate, mitigate, equitable, pragmatic*) outperforms stiff archaic jargon.',
          '**25-Minute Execution Split:** **3 min** outline (thesis + 2 supporting points + 1 counterargument) → **19 min** draft cleanly → **3 min** proofread specifically for SVA, comma splices, missing articles, and abrupt transitions!'
        ]
      },
      {
        heading: 'Negative-Marking Expected Value (EV), Guessing Math & Section Cut-Off Strategy',
        body: 'Just as the GMAT Data Sufficiency grid enforces disciplined binary elimination (see Fig. IB1.1), exam-hall guessing should obey **strict Expected Value (EV) probability math** — never gut panic!',
        diagram: 'fig-iba-ds-grid',
        bullets: [
          '**General Expected Value Formula:** For a question awarding **+R** marks if right, deducting **−P** marks if wrong, and with **k** remaining plausible options after elimination: **EV = [[1|k]](R) − [[k − 1|k]](P) = [[R − (k − 1)P|k]]**. Guess ONLY whenever **EV > 0**!',
          '**Break-Even Probability Rule:** Guessing becomes profitable whenever your true confidence exceeds p* = [[P|R + P]]! For standard **−0.25** penalty (R=1, P=0.25), p* = [[0.25|1.25]] = **20%**! For harsh **−0.50** penalty (R=1, P=0.50), p* = [[0.50|1.50]] = **33.3%**!',
          '**Blind Guessing Reality Check (4-option MCQ):** Under **−0.25** penalty with 4 options, blind guessing gives EV = [[1−3(0.25)|4]] = **+0.0625** (tiny positive!). Eliminate **1** option (k=3) → EV jumps to **+0.167**! Eliminate **2** options (k=2) → EV explodes to **+0.375**!',
          '**5-Option IBA / Bank Trap (−0.25 Penalty):** With 5 options blindly (k=5), EV = [[1−4(0.25)|5]] = **0.00 (pure zero + added variance!)**. Never guess blindly on 5-option MCQs — eliminate **at least 1** option (EV = +0.0625) or **2** options (EV = +0.167)!',
          '**Harsh −0.50 Penalty Rule (e.g., some NSI/Specialist exams):** With 4 options blindly, EV = [[1−3(0.5)|4]] = **−0.125 (LOSS!)**. Eliminating 1 (k=3) gives EV = **0.00**. You MUST eliminate **2 options (k=2)** to achieve positive EV = **+0.25**!',
          '**Sectional Cut-Off Survival Override (IBA / BB AD):** Because IBA rejects candidates who score below the **minimum sectional cut-off** (even with a huge total score!), allocate protected minutes to your *weakest* section FIRST or mid-exam so you safely clear its minimum floor!'
        ]
      },
      {
        heading: 'NSI AD, Petrobangla, BB AD & IBA Time-Allocation & Exam-Hall Vault',
        body: 'Most strong candidates lose exams not from knowledge gaps, but from burning 12 minutes on one ego-driven puzzle and leaving 15 easy questions unseen. Use this battle-tested two-pass vault.',
        bullets: [
          '**The 2-Pass Triage Rule (Round 1 / Round 2):** On **Pass 1**, solve ONLY sub-60-second sure-shot questions; star (`★`) medium 90-second items; skip (`×`) ugly 3-minute traps immediately! On **Pass 2**, harvest starred items; in the final 3 minutes, apply your EV guessing rule.',
          '**60-Minute Sprint (IBA / BB AD 70–80 MCQ Style):** Reserve ~2–3 min per RC passage, ~30–40 s per Vocab/SC, ~60–75 s per Quant/Puzzle. **Hard stop at 90 seconds** on any single Quant question unless 80% complete!',
          '**90–120 Minute Combined Written + MCQ Split:** Never steal time from **Analytical Writing / Focus Writing** — incomplete essays lose disproportionate rubric marks (often −30% to −50%!). Lock fixed start-bell checkpoints on your watch.',
          '**Bubble-Sheet Batching & Misalignment Shield:** Mark answers on the question booklet per page (5–8 items), then transfer neatly to the OMR sheet **saying "Q23 = C" silently**, double-checking question numbers at every **multiple of 5** to prevent cascading row-shift disasters!',
          '**48-Hour Peak Readiness Protocol:** Zero heavy new topics in the final 24 hours; review only your **Error Log**, **Formula Sheet**, **10 Core Idioms**, and **2-Line AWA Flaw Templates**; protect 7.5 hours of sleep before exam day.',
          '**Post-Mock Error-Log Loop (Real Rank Multiplier):** After every full mock, categorize every mistake into one of 4 buckets: **(C) Concept Gap**, **(S) Silly/Calculation Error**, **(T) Time-Trap**, or **(G) Bad Guess**. Cut **(S)** and **(T)** first — they deliver the fastest score jump in 2 weeks!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: RC Question Types, Signal Phrases, Strategy & Top Distractor Trap',
        headers: ['Question Type', 'Common Signal Phrase', 'Winning Strategy', 'Most Common Trap'],
        rows: [
          ['Main Idea / Purpose', 'primary purpose / mainly concerned', 'Combine all ¶ tags; match main verb', 'Too narrow (single ¶) or too broad'],
          ['Specific Detail', 'according to the passage / states', 'Verify exact line; match paraphrase', 'Twisted relationship / wrong noun'],
          ['Inference', 'implies / can be inferred / suggests', 'Make smallest airtight logical step', 'Wild leap / real-world assumption'],
          ['Author’s Tone', 'attitude toward / tone of the passage', 'Check adjectives & pivot qualifiers', 'Extreme emotion (outrage/ecstatic)'],
          ['Function / Role', 'mentions X in order to', 'Read 1–2 lines BEFORE mention X', 'Answers WHAT instead of WHY'],
          ['Strengthen / Weaken', 'would most undermine / support', 'Target central assumption/evidence', 'Irrelevant / opposite direction'],
          ['Logical Structure', 'organization of the passage', 'Trace ¶1→¶2→¶3 flow verb by verb', 'Swaps order of counter vs thesis'],
          ['Title Selection', 'most appropriate title', 'Capture full scope + author’s stance', 'Catchy phrase missing half the text']
        ]
      },
      {
        title: 'Table 10.2: AWA Argument Critique — Flaw Dictionary & Fix Suggestions',
        headers: ['Logical Flaw', 'Classic Prompt Clue', 'How to Critique (Analytical Angle)', 'Evidence That Repairs It'],
        rows: [
          ['Correlation = Causation', '"After policy X, metric Y rose"', 'Alternative cause (season, macro, rival)', 'Controlled A/B or before–after diff'],
          ['Small / Biased Sample', '"Survey of 50 online buyers"', 'Non-representative of target group', 'Large randomized stratified sample'],
          ['False Analogy', '"Worked in City A, so will in B"', 'Hidden structural/income/law differences', 'Verify matching baseline demographics'],
          ['All-Things-Equal Fallacy', '"Past 3 yrs grew, so next will"', 'Ignores inflation, recession, regulation', 'Forward stress-test & sensitivity model'],
          ['Revenue ≠ Profit', '"Ad campaign raised sales 20%"', 'Omits campaign & unit variable costs', 'Net margin / ROI audit statement'],
          ['Ambiguous Term', '"affordable / popular / successful"', 'Subjective buzzword masks real data', 'Define metric numerically (Tk., % share)'],
          ['Self-Selection Bias', '"Callers complained / praised"', 'Only extreme opinions respond', 'Mandatory or random customer polling'],
          ['Either–Or Dilemma', '"Must cut staff OR go bankrupt"', 'Ignores refinancing, pricing, phasing', 'Evaluate intermediate hybrid options'],
          ['Circular Assumption', '"True because experts agree"', 'Unverified authority / missing proof', 'Cite independent peer-reviewed data']
        ]
      },
      {
        title: 'Table 10.3: Negative-Marking Expected Value (EV) & Pacing Strategy Vault',
        headers: ['Penalty Scheme (R = +1)', 'Options (k)', 'Break-Even p*', 'EV (Blind)', 'EV (1 Out)', 'EV (2 Out)', 'Exam Action Rule'],
        rows: [
          ['−0.25 (4-option)', '4', '20.0%', '+0.063', '+0.167', '+0.375', 'Always guess when ≥1 eliminated'],
          ['−0.25 (5-option IBA)', '5', '20.0%', '0.000', '+0.063', '+0.167', 'Eliminate ≥1 before guessing!'],
          ['−0.20 (5-option)', '5', '16.7%', '+0.040', '+0.100', '+0.200', 'Slight positive edge even blind'],
          ['−0.33 (4-option)', '4', '25.0%', '0.000', '+0.111', '+0.333', 'Need ≥1 eliminated for edge'],
          ['−0.50 (4-option Harsh)', '4', '33.3%', '−0.125', '0.000', '+0.250', 'NEVER blind guess! Need ≥2 out'],
          ['−0.50 (5-option Harsh)', '5', '33.3%', '−0.200', '−0.125', '0.000', 'Need ≥3 eliminated (k=2 ⇒ +0.25)'],
          ['0.00 (No Negative)', '4 or 5', '0.0%', '+0.25 / +0.20', '+0.33 / +0.25', '+0.50 / +0.33', 'NEVER leave ANY bubble blank!'],
          ['−0.25 (2-mark, P=0.50)', '4', '20.0%', '+0.125', '+0.333', '+0.750', 'Scales 2×; protect time on high-value']
        ]
      }
    ],
    formulas: [
      {
        name: 'Expected Value (EV) of an Educated Guess',
        eq: 'EV = [[1|k]](R) − [[k − 1|k]](P) = [[R − (k − 1)P|k]]',
        note: 'R = reward for correct, P = positive penalty magnitude, k = remaining options.'
      },
      {
        name: 'Break-Even Confidence Probability (p*)',
        eq: 'p* = [[P|R + P]]   (guess strictly when your true accuracy p > p*)',
        note: 'For R = 1, P = 0.25 → p* = 20%; for R = 1, P = 0.50 → p* = 33.3%.'
      },
      {
        name: 'Net Exam Score Formula',
        eq: 'Net Score = (C × R) − (W × P),   where Attempted = C + W',
        note: 'C = correct count, W = wrong count; unanswered items contribute 0.'
      },
      {
        name: 'Effective Accuracy Needed for Target Score T',
        eq: 'p_target = [[T/A + P|R + P]]   (for A attempted questions)',
        note: 'Higher attempt volume lowers required accuracy slightly only if EV of marginal guesses > 0.'
      },
      {
        name: 'EV Gain from Eliminating One Option (4 → 3)',
        eq: 'ΔEV = EV(k=3) − EV(k=4) = [[R + P|12]]',
        note: 'For R=1, P=0.25, crossing out one wrong option adds +0.104 marks per question!'
      },
      {
        name: 'Time-Per-Question Pacing Formula',
        eq: 't_avg = [[Total Minutes × 60|Total Items]] − Buffer',
        note: 'Keep a 5–8% OMR + final-sweep buffer (e.g., 5 min out of 60 min).'
      },
      {
        name: 'RC Optimal Time Split per Passage',
        eq: 'T_passage = T_map (≈2.5 min) + n_Q × 0.85 min',
        note: 'A 4-question passage targets ≈ 5.9 minutes total; cap at 7 minutes.'
      },
      {
        name: 'AWA / Essay 25-Minute Execution Split',
        eq: 'T_essay = 3 min (Outline) + 19 min (Draft) + 3 min (Proofread)',
        note: 'Never skip the 3-minute outline or 3-minute SVA/punctuation proofread.'
      },
      {
        name: 'Marginal Section Cut-Off Buffer Rule',
        eq: 'Safe Attempt Floor = [[Cut-Off + 1.5σ|p_expected × R − (1 − p_expected) × P]]',
        note: 'Target at least 20–25% cushion above historical sectional cut-offs.'
      },
      {
        name: 'Mock Accuracy-Efficiency Index (AEI)',
        eq: 'AEI = [[Net Score|Total Possible]] × [[Correct|Attempted]]',
        note: 'Balances raw score with disciplined precision; track rising trend across mocks.'
      }
    ],
    workedExamples: [
      {
        title: 'Negative-Marking EV Comparison: −0.25 vs −0.50 Penalty',
        problem: 'On a 4-option exam (`R = +1`), suppose you have `12` remaining hard questions where you successfully eliminated **1 wrong choice** (`k = 3` remaining each). Compare expected net marks gained by guessing all 12 versus skipping all 12 under: (a) **−0.25** penalty (BB AD / IBA), and (b) **−0.50** penalty (harsh specialist exam).',
        steps: `Given Data:
R = 1,  k = 3 remaining choices,  n = 12 questions

Formula:
EV_per_Q = [[R − (k − 1)P|k]],   Total EV = n × EV_per_Q

Step 1 (Part a — Standard −0.25 Penalty):
EV_per_Q = [[1 − 2(0.25)|3]] = [[1 − 0.50|3]] = [[0.50|3]] = +[[1|6]] ≈ +0.1667 marks
Total EV across 12 Qs = 12 × [[1|6]] = ==+2.0 marks gained== (vs 0 for skipping!)

Step 2 (Part b — Harsh −0.50 Penalty):
EV_per_Q = [[1 − 2(0.50)|3]] = [[1 − 1.00|3]] = ==0.00 marks==
Total EV across 12 Qs = 0.00 (pure zero gain + unnecessary variance risk!)

Step 3 (Bonus — What if k = 2 Under −0.50?):
EV_per_Q = [[1 − 1(0.50)|2]] = +0.25 ⇒ 12 × 0.25 = ==+3.0 marks gained==

Answer: (a) ==Guess all 12 (EV = +2.0 marks)==;  (b) ==Skip at k = 3 (EV = 0.0); guess ONLY at k = 2==`,
        shortcut: 'Memorize the golden cutoff: **−0.25 penalty → eliminate 1**; **−0.50 penalty → eliminate 2**!'
      },
      {
        title: '5-Option IBA MCQ Guessing Decision & Net Score Check',
        problem: 'An IBA mock has `80` 5-option MCQs (`+1` right, `−0.25` wrong). A candidate answers `54` confidently (90% accuracy), leaves `16` untouched blindly, and eliminates **2 wrong options** on the remaining `10` questions (`k = 3`). Compute expected Net Score with vs without guessing those 10.',
        steps: `Given Data:
54 confident Qs: expected correct = 0.90 × 54 = 48.6,  wrong = 5.4
10 narrowed Qs: k = 3 remaining (P = 0.25, R = 1)
16 blind Qs: k = 5 remaining

Step 1 (Net Score From 54 Confident Qs):
Score_54 = 48.6(1) − 5.4(0.25) = 48.6 − 1.35 = ==47.25 marks==

Step 2 (Expected Gain From 10 Narrowed Qs at k = 3):
EV_per_Q = [[1 − 2(0.25)|3]] = [[1|6]] ≈ +0.1667
Gain_10 = 10 × [[1|6]] = [[10|6]] = ==+1.67 marks==

Step 3 (Why Skip 16 Blind Qs at k = 5):
EV_blind = [[1 − 4(0.25)|5]] = [[0|5]] = 0.00 marks (zero reward, high downside variance!)

Step 4 (Total Expected Score):
47.25 + 1.67 = ==48.92 marks==
Answer: ==47.25 (skip 10) vs 48.92 (guess 10 narrowed, skip 16 blind)==`,
        shortcut: 'On a 5-option −0.25 exam, blind guessing earns literally 0.00 — put your final 2 minutes into crossing out 1–2 absurd options instead!'
      },
      {
        title: 'Mini RC Passage Mapping & Inference Verification',
        problem: 'Read this 90-word excerpt:\n*"While early microfinance studies celebrated near-universal repayment rates as proof of poverty alleviation, subsequent longitudinal audits paint a subtler picture. Borrowers frequently met weekly deadlines by rotating short-term loans across competing lenders—a practice that masked liquidity strain rather than building durable assets. Nevertheless, microcredit did shield many rural households from catastrophic medical shocks when paired with basic savings accounts."*\nMap the passage and answer: *What is the author’s primary attitude toward microfinance?*',
        steps: `Step 1 (Identify Structural Pivot Words):
• Opening **"While..."** → signals early praise is about to be qualified!
• Mid **"subsequent audits paint a subtler picture"** → core critique (debt cycling masks strain).
• Closing **"Nevertheless..."** → balanced concession (effective buffer against shocks *when paired with savings*).

Step 2 (Write 1-Line Passage Map):
Early praise → Debt-rotation critique → Qualified benefit (with savings).

Step 3 (Synthesize Tone & Answer):
Author neither rejects microfinance outright nor celebrates it blindly!
Answer: ==Cautiously analytical / measured and balanced (acknowledges limitations while recognizing conditional benefits)==`,
        shortcut: 'Whenever a paragraph contains BOTH **While** AND **Nevertheless**, the correct tone choice is almost always **balanced / qualified / nuanced**!'
      },
      {
        title: 'AWA Argument Flaw Dissection (Fast 3-Minute Outline)',
        problem: 'Outline the 3 strongest logical flaws in this prompt:\n*"Two years ago, Alpha Bank redesigned its lobby at the Banani branch with coffee lounges and tablets. Since then, total deposits at Banani rose 28%. Therefore, Alpha Bank should spend Tk. 120 crore remodeling all 60 nationwide branches to boost bank-wide profitability."*',
        steps: `Step 1 (Isolate Conclusion & Premise):
Premise: Banani lobby remodeled → deposits rose 28% in 2 yrs.
Conclusion: Spend Tk. 120 crore remodeling ALL 60 branches → higher bank-wide **profitability**.

Step 2 (Tag 3 Distinct Logical Flaws):
• **Flaw 1 (Correlation ≠ Causation):** Deposit growth may stem from higher interest rates, new corporate clients opening nearby, or national remittance growth — NOT coffee lounges!
• **Flaw 2 (False Analogy / Unrepresentative Branch):** Banani is an affluent urban hub; rural and semi-urban branches have entirely different customer preferences and footfall.
• **Flaw 3 (Deposits/Revenue ≠ Profitability):** Spending **Tk. 120 crore** (Tk. 2 crore/branch) ignores renovation depreciation, upkeep costs, interest expense on deposits, and payback period!

Step 3 (Evidence Needed to Repair):
Controlled pilot across diverse branch tiers + net ROI analysis isolating non-design deposit drivers.
Answer: ==Three flaws: Correlation≠Causation, Unrepresentative Branch (Banani), and Deposits≠Net Profit (omits Tk. 120 cr cost).==`,
        shortcut: 'Whenever a prompt switches silently from "sales/deposits/revenue" to "profitability", hit the **missing cost** flaw immediately!'
      },
      {
        title: '90-Minute Combined Exam Time-Allocation Blueprint',
        problem: 'Design an optimal minute-by-minute pacing plan for a `90-minute` exam containing **60 MCQs** (20 Quant, 20 Verbal/RC, 20 Analytical Puzzles; `+1 / −0.25`) plus **1 Analytical Essay** (20 marks).',
        steps: `Given Data:
Total time = 90 minutes
Sections: 20 Quant + 20 Verbal/RC + 20 Analytical + 1 Essay (20 marks)

Step 1 (Protect the Written Essay FIRST in Budget):
Allocate **22 minutes** fixed to the Essay (3 min outline + 16 min draft + 3 min proofread).
Remaining time for 60 MCQs = 90 − 22 = **68 minutes**

Step 2 (Split 68 MCQ Minutes by Cognitive Load):
• Verbal / SC / 1–2 short RC: **18 minutes** (~54 s/Q)
• Quant (2-pass triage): **23 minutes** (~69 s/Q; hard cap 90 s on Pass 1)
• Analytical Puzzles (grouping/seating/DS): **22 minutes** (~66 s/Q)
• Final OMR Check + EV Narrowed Guessing Sweep: **5 minutes**

Step 3 (Verification Sum):
18 + 23 + 22 + 5 + 22 = ==90 minutes exact== ✓
Answer: ==Verbal 18 m | Quant 23 m | Analytical 22 m | OMR/EV Sweep 5 m | Essay 22 m==`,
        shortcut: 'Always set a **hard wall-clock alarm checkpoint** (e.g., Minute 68 = STOP MCQs and begin Essay!).'
      }
    ],
    setterTraps: [
      'RC Half-Right / Half-Wrong Trap: Choices often begin with 8 exact words copied from ¶2 and slip in a fatal exaggeration ("solely responsible", "completely eliminates") in the final 3 words!',
      'AWA "Agree/Disagree" Trap: Writing a passionate essay agreeing or disagreeing with the topic instead of evaluating the *flaws in the evidence* instantly caps an Argument Critique at Band 2–3!',
      'Blind Guessing Trap on Harsh Penalty Exams: On a 4-option −0.50 exam, guessing blindly loses −0.125 marks per question — NEVER treat −0.50 like −0.25!',
      'Sectional Cut-Off Neglect Trap: Scoring 90% in Quant while failing the English minimum floor by 1 mark disqualifies your entire IBA paper! Never starve your weakest section.',
      'Fake-Precision Statistic Trap in Essays: Examiners immediately distrust invented numbers like "78.6% of Bangladeshi banks collapsed in 2022" — use verifiable qualitative trends and mechanisms instead!',
      'বাংলা সতর্কতা — OMR শিটে দাগানোর সময় একসাথে পুরো প্রশ্নপত্র শেষে দাগাবেন না; প্রতি পৃষ্ঠা (৫–৮টি প্রশ্ন) শেষ করেই OMR-এ তুলুন এবং প্রতি ৫ নম্বর প্রশ্নে সিরিয়াল মিলিয়ে নিন!'
    ],
    uncommonFramework: `IBA / NSI AD / BB AD / Petrobangla — Chapter 10 Final Exam-Hall Master Protocol:
1. Reading Comprehension: Map ¶ tags in 2.5 min -> Track pivots (however/yet/nevertheless) -> Separate author from critics -> Eliminate extreme/out-of-scope/reversal traps.
2. AWA Argument Critique: Summarize claim -> Attack 3 logical flaws with counter-scenarios (NO personal opinion on topic!) -> Recommend specific evidence to fix the argument.
3. Issue / Focus Essay: 3-min outline (qualified thesis + 2 PEEL proofs + 1 steel-man counterargument/rebuttal) -> 19-min draft -> 3-min grammar/SVA proofread.
4. EV & Triage Law: Two-pass MCQ sweep -> Hard 90-s cap -> Guess iff p > P/(R+P) (−0.25: ≥1 out; −0.50: ≥2 out) -> Guard sectional cut-off floors & keep 5-min OMR buffer!`,
    mcqs: [
      {
        q: 'Which of the following transition words in an RC passage MOST reliably signals that the author is about to introduce a contrast or qualify a previously stated claim?',
        options: ['Nevertheless', 'Consequently', 'Moreover', 'Similarly'],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: '*Moreover*, *consequently*, and *similarly* continue or reinforce the prior direction. ==Nevertheless== signals a concession/contrast pivot where the author’s nuance often sits.'
      },
      {
        q: 'In Reading Comprehension, which answer-choice phrasing is a classic "Extreme Language" distractor trap when the passage is balanced and academic?',
        options: ['suggests that', 'is solely responsible for', 'partially explains', 'may contribute to'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Measured academic prose rarely proves single absolute causation. ==is solely responsible for== overstates the claim and is usually eliminated first.'
      },
      {
        q: 'Read the excerpt: "Proponents claim cashless transit saves commuters time; yet field trials show card-tap failures added delays during peak hours until backup scanners were installed." The author’s primary tone is best described as:',
        options: ['indignant and hostile', 'ecstatically supportive', 'measured and skeptical', 'completely indifferent'],
        ans: 2,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'The author neutrally cites proponents’ claim alongside empirical peak-hour failures and a practical fix — classic ==measured and skeptical== tone.'
      },
      {
        q: 'An RC question asks: "The author mentions the 1997 Asian financial crisis primarily in order to..." What is the best strategy to answer this question?',
        options: [
          'Summarize every date and country listed about 1997',
          'Select the most dramatic statement about global recessions',
          'Choose whichever option mentions the exact word "crisis"',
          'Read the 1–2 sentences immediately BEFORE the mention to identify the claim it supports or qualifies'
        ],
        ans: 3,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Function questions ask **WHY** a detail appears, not WHAT it is. Always inspect the claim immediately preceding (or framing) the example. Answer: ==Read the 1–2 sentences immediately BEFORE the mention to identify the claim it supports or qualifies==.'
      },
      {
        q: 'A valid Inference answer on an IBA/GMAT Reading Comprehension test must satisfy which criterion?',
        options: [
          'It follows necessarily from stated facts with minimal logical leap',
          'It uses the boldest possible prediction about future policy',
          'It reflects common real-world knowledge even if unmentioned in the text',
          'It repeats a quote word-for-word from the final sentence'
        ],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'An inference must be strictly entailed by the passage text — no outside facts and no wild leaps. Answer: ==It follows necessarily from stated facts with minimal logical leap==.'
      },
      {
        q: 'A bank memo states: "After introducing free coffee in our Gulshan lobby, quarterly deposits jumped 22%. Therefore, coffee lounges directly caused higher deposits." Which logical flaw is MOST central?',
        options: ['Circular reasoning', 'Correlation mistaken for causation', 'Ad hominem attack', 'Equivocation on "coffee"'],
        ans: 1,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Temporal sequence (A happened before B) does NOT prove A caused B — macro rates, seasonality, or marketing could explain the jump. Answer: ==Correlation mistaken for causation==.'
      },
      {
        q: 'A survey asks 40 luxury-mall shoppers whether Dhaka should double public bus fares to cut traffic; 85% say yes. Applying this result to the entire city commits which error?',
        options: ['False dichotomy', 'Missing cost audit', 'Unrepresentative sample bias', 'Appeal to emotion'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Luxury-mall patrons rarely rely on public buses, so a sample of 40 drastically fails to represent Dhaka’s commuters. Answer: ==Unrepresentative sample bias==.'
      },
      {
        q: 'A retailer argues: "Our online ad campaign lifted gross revenue by Tk. 15 lakh; therefore, the campaign was highly profitable." Which missing piece of evidence MOST weakens this conclusion?',
        options: [
          'Whether the ads used blue or green graphics',
          'Whether rival retailers also run television commercials',
          'How many followers the retailer has on a photo app',
          'The total cost of the ad campaign and unit production expenses'
        ],
        ans: 3,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Gross revenue ≠ profit! If the campaign cost Tk. 20 lakh, the firm lost money. Answer: ==The total cost of the ad campaign and unit production expenses==.'
      },
      {
        q: 'Which of the following tasks should you NEVER do in the opening paragraph of an AWA Argument Critique essay?',
        options: [
          'Deliver a passionate personal opinion on whether the topic itself is morally good or bad',
          'Preview two or three logical gaps undermining the reasoning',
          'Restate the author’s conclusion in neutral language',
          'Note that specific evidence is needed to evaluate the claim'
        ],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'An Argument Critique grades your evaluation of the *reasoning*, NOT your personal stance on the policy topic! Doing so drastically lowers your score. Answer: ==Deliver a passionate personal opinion on whether the topic itself is morally good or bad==.'
      },
      {
        q: 'Why does including a concise counterargument and rebuttal strengthen a Band-6 Issue Essay?',
        options: [
          'It proves the writer cannot decide which side to support',
          'It demonstrates intellectual maturity by anticipating and addressing the strongest objection',
          'It pads the essay to meet a minimum word count',
          'It replaces the need for concrete supporting examples'
        ],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Steel-manning the strongest opposing concern and rebutting it shows balanced, rigorous analysis rather than one-sided dogma. Answer: ==It demonstrates intellectual maturity by anticipating and addressing the strongest objection==.'
      },
      {
        q: 'On a standard MCQ exam awarding +1 for correct and −0.25 for incorrect answers, what is the break-even probability p* needed for guessing to have positive Expected Value?',
        options: ['15%', '25%', '20%', '33.3%'],
        ans: 2,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Break-even p* = [[P|R + P]] = [[0.25|1 + 0.25]] = [[0.25|1.25]] = ==20%==.'
      },
      {
        q: 'On a HARSH specialist exam awarding +1 for correct and −0.50 for wrong answers, what is the break-even accuracy p* required before guessing pays off?',
        options: ['20%', '25%', '50%', '33.3%'],
        ans: 3,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Break-even p* = [[0.50|1 + 0.50]] = [[0.50|1.50]] = [[1|3]] ≈ ==33.3%==.'
      },
      {
        q: 'What is the Expected Value (EV) of a BLIND guess on a 5-option IBA MCQ with +1 correct and −0.25 wrong?',
        options: ['0.00', '−0.05', '−0.25', '+0.0625'],
        ans: 0,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'EV = [[1|5]](1) − [[4|5]](0.25) = 0.20 − 0.20 = ==0.00== (zero expected gain, pure variance risk!).'
      },
      {
        q: 'On a 4-option MCQ (+1 / −0.25), what is the Expected Value of guessing AFTER eliminating exactly 2 wrong options (k = 2 remaining)?',
        options: ['+0.125', '+0.375', '+0.250', '+0.500'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'EV = [[1|2]](1) − [[1|2]](0.25) = 0.50 − 0.125 = ==+0.375== marks per question!'
      },
      {
        q: 'On a 4-option exam with a −0.50 penalty, what happens mathematically if you blindly guess all 8 unanswered questions at the final bell?',
        options: ['Expect +1.0 mark', 'Expect 0.0 mark', 'Expect −1.0 mark', 'Expect −2.0 marks'],
        ans: 2,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'EV per blind guess = [[1|4]](1) − [[3|4]](0.50) = 0.25 − 0.375 = −0.125. Across 8 questions: 8 × (−0.125) = ==−1.0 mark==!'
      },
      {
        q: 'A candidate takes an 80-MCQ exam (+1 / −0.25), answers 60 correctly, answers 12 incorrectly, and leaves 8 blank. What is the candidate’s Net Score?',
        options: ['55', '56', '58', '57'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Net Score = (60 × 1) − (12 × 0.25) = 60 − 3 = ==57==.'
      },
      {
        q: 'On an IBA exam with 5 options (+1 / −0.25), eliminating 1 wrong option (moving from k = 5 to k = 4) increases EV per question from 0.00 to:',
        options: ['+0.0625', '+0.025', '+0.10', '+0.125'],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'At k = 4: EV = [[1|4]](1) − [[3|4]](0.25) = 0.25 − 0.1875 = ==+0.0625== marks per question.'
      },
      {
        q: 'In an exam enforcing strict sectional cut-offs (e.g., IBA MBA), which behavior is MOST likely to disqualify an otherwise strong candidate?',
        options: [
          'Skipping 3 ultra-hard Quant questions on Pass 1',
          'Spending 20 extra minutes chasing perfection in Quant while leaving the weak English section under-attempted',
          'Batching OMR bubbles every 5–8 questions',
          'Checking the 3-minute outline before drafting the essay'
        ],
        ans: 1,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Falling even 1 mark below a mandatory sectional cut-off causes automatic disqualification regardless of total score. Answer: ==Spending 20 extra minutes chasing perfection in Quant while leaving the weak English section under-attempted==.'
      },
      {
        q: 'If you have 60 minutes to complete 72 MCQs AND want a 6-minute OMR/review buffer, roughly how many seconds per question is your average working budget?',
        options: ['35 seconds', '50 seconds', '45 seconds', '60 seconds'],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Active time = 60 − 6 = 54 minutes = 3,240 seconds. Budget per question = [[3,240|72]] = ==45 seconds==.'
      },
      {
        q: 'Which post-mock review habit yields the FASTEST score improvement during the final two weeks before an exam?',
        options: [
          'Taking two extra unreviewed mocks every single day',
          'Memorizing full essays written by other candidates word-for-word',
          'Re-reading only the chapters where you already score above 90%',
          'Tagging every miss as Concept, Silly, Time-Trap, or Bad Guess and eliminating Silly & Time-Trap leaks first'
        ],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Systematic error-logging isolates preventable leaks (careless arithmetic and poor triage), which convert immediately into extra marks. Answer: ==Tagging every miss as Concept, Silly, Time-Trap, or Bad Guess and eliminating Silly & Time-Trap leaks first==.'
      }
    ],
    written: [
      {
        q: 'AWA ARGUMENT CRITIQUE (Band-6 Model Essay Task): Evaluate the logical reasoning of the following argument:\n"Two years ago, MetroMart opened its flagship 24-hour supermarket in Uttara, staffed with self-checkout kiosks and a specialty bakery. Since then, monthly sales at the Uttara store have grown 34%. To reverse declining nationwide earnings, MetroMart should immediately convert all 45 of its regional stores into 24-hour formats with bakeries and self-checkout kiosks."',
        marks: '20 Marks • IBA MBA / GMAT AWA Model Essay',
        framework: '1) Restate claim + thesis (3 flaws) -> 2) Flaw 1: Correlation ≠ Causation -> 3) Flaw 2: False Analogy (Uttara vs regional) -> 4) Flaw 3: Sales ≠ Net Earnings/Cost omitted -> 5) Evidence needed to repair.',
        modelAnswer: `The memorandum concludes that MetroMart should immediately convert all 45 regional stores into 24-hour supermarkets equipped with specialty bakeries and self-checkout kiosks to reverse declining nationwide earnings. While the 34% sales increase at the Uttara flagship sounds encouraging, the recommendation rests on three serious logical flaws that prevent it from standing as a sound corporate decision.

First, the argument conflates **correlation with causation**. Simply because monthly sales rose after introducing 24-hour hours, kiosks, and a bakery does not establish that those renovations *caused* the surge. Over the past two years, Uttara experienced rapid residential growth, new metro-rail commuter footfall, and general consumer-price inflation—any of which could explain higher nominal revenue independently. Moreover, the memo bundles three distinct interventions together; even if the redesign drove growth, management cannot determine whether the bakery, late-night hours, or kiosks generated the lift—or whether one feature actually dragged performance down.

Second, extrapolating from a single affluent flagship to **45 diverse regional stores commits a false analogy**. Uttara’s customer profile—high disposable income, dual-earner households, and late-night urban traffic—differs sharply from smaller district towns where footfall vanishes after 9:00 PM and shoppers may hesitate to adopt unassisted self-checkout technology. A model tailored to one metro neighborhood may sit underutilized elsewhere while driving up shrinkage or customer frustration.

Third, and most critically, the memo **equates gross sales with net earnings**. The stated goal is reversing *declining earnings*, yet the proposal omits every cost variable: overnight utilities and security staffing, bakery ingredient spoilage, kiosk capital expenditure, and maintenance fees. If operating a 24-hour store raises costs by 45% to capture 34% more revenue, expansion will accelerate losses rather than reverse them.

In conclusion, the proposal is premature. Before committing nationwide capital, MetroMart should run a **controlled pilot** across a representative tier of regional stores, isolate each feature’s incremental impact, and audit **net operating margin** adjusted for inflation and local demographics. Only such evidence can justify scaling the flagship experiment.`
      },
      {
        q: 'ANALYTICAL ISSUE ESSAY (Band-6 Model Essay Task): Discuss the extent to which you agree or disagree with the following statement:\n"Rapid automation and artificial intelligence in commercial banking pose a greater threat to employment and financial equity than the efficiency benefits they deliver."',
        marks: '20 Marks • IBA MBA / BB AD Focus Writing Model Essay',
        framework: '1) Nuanced qualified thesis -> 2) Body 1: Real disruption & exclusion risks -> 3) Body 2: Efficiency, inclusion & risk-reduction gains -> 4) Steel-man counterargument + targeted policy solution -> 5) Synthesis.',
        modelAnswer: `Rapid automation and artificial intelligence (AI) are reshaping commercial banking faster than any shift since the arrival of core banking software. Critics warn that algorithmic credit scoring and automated service desks erode middle-class employment and widen the digital divide. While these disruption risks are genuine and merit firm regulation, I contend that—**when paired with targeted reskilling and inclusive design**—automation’s long-term gains in efficiency, accuracy, and financial inclusion substantially outweigh its threats.

Admittedly, short-term dislocation is real. Routine roles such as cash tallying, manual voucher reconciliation, and repetitive call-center inquiries are increasingly handled by software bots at a fraction of prior cost. Simultaneously, poorly audited credit algorithms risk embedding historical biases against women entrepreneurs, informal micro-merchants, or rural borrowers who lack formal paper trails. Treating technology as an unregulated shortcut would indeed deepen inequality.

Yet evaluating only the transition cost overlooks transformative benefits already visible across developing economies. Automated mobile-financial-service (MFS) rails, instant e-KYC verification, and agent-banking platforms have brought millions of previously unbanked rural citizens—including garment workers and remittance recipients—into formal banking at virtually zero marginal transaction cost. Faster anomaly-detection engines also flag money-laundering networks and fraudulent transfers in milliseconds, protecting ordinary depositors and strengthening systemic stability far better than manual sampling ever could.

Moreover, historical banking transitions demonstrate that **automation reallocates labor rather than permanently extinguishing it**. When ATMs spread globally in the late twentieth century, banks did not eliminate branch jobs; instead, lower per-branch operating costs enabled lenders to open more community hubs staffed by relationship advisors, compliance officers, and SME consultants. The decisive variable is not whether AI replaces tasks, but whether banks and regulators invest proactively in workforce retraining, algorithmic transparency audits, and offline-accessible grievance channels for less digitally literate citizens.

Ultimately, dismissing banking automation because of unmanaged transition risks would sacrifice faster credit access, safer payment rails, and broader inclusion. The prudent path is neither blind technophilia nor defensive resistance, but **governed adoption**: pairing digital efficiency with human oversight, fair-lending audits, and continuous worker reskilling so technology expands opportunity across society.`
      },
      {
        q: 'READING COMPREHENSION SHORT-ANSWER SET: Read the passage carefully and answer all 4 questions concisely in your own words:\n"Central banks in emerging markets increasingly confront a policy trilemma when global interest rates surge. Tightening domestic rates defends the exchange rate and curbs imported inflation, yet simultaneously raises borrowing costs for small enterprises already recovering from supply shocks. Conversely, holding rates artificially low shields short-term growth while inviting capital flight and reserve depletion. Consequently, many policymakers now deploy hybrid toolkits—pairing modest rate adjustments with targeted liquidity windows for priority exporters and stricter macroprudential limits on speculative credit—acknowledging that no single blunt instrument resolves competing stability objectives simultaneously."',
        marks: '12 Marks • BB AD / Combined Bank Analytical Written',
        framework: '1) Answer each question directly in 1–2 crisp sentences -> 2) Paraphrase instead of copying blindly -> 3) Cite structural pivot words for Function/Tone.',
        modelAnswer: `**(a) Main Idea (3 marks):**
When global rates rise, emerging-market central banks face painful trade-offs between currency defense and domestic growth, prompting them to adopt combined policy tools rather than relying solely on interest rates.

**(b) Exact Trade-off of Both Extreme Policies (3 marks):**
Raising rates aggressively protects the currency and dampens imported inflation, but makes credit costlier for struggling small businesses; keeping rates too low supports near-term growth, but risks capital outflows and shrinking foreign-exchange reserves.

**(c) Valid Inference About Single-Instrument Policy (3 marks):**
One can validly infer that relying exclusively on a uniform benchmark interest rate is insufficient to stabilize inflation, reserves, and SME employment at the same time during global tightening cycles.

**(d) Function of "Consequently" & Author’s Tone (3 marks):**
"Consequently" transitions from the problem’s competing constraints to the practical policy response (hybrid toolkits). The author’s tone is **objective, analytical, and pragmatic**.`
      },
      {
        q: 'EXAM-HALL STRATEGY & EV OPTIMIZATION PROBLEM: On a 100-MCQ NSI AD / BB AD exam (+1 right, −0.25 wrong, 4 options, 60 min total, minimum sectional cut-off = 12/25 in English), a candidate finishes Pass 1 at Minute 44 with 68 attempted (58 right, 10 wrong), 14 starred (6 Quant, 8 English where 2 options are eliminated on every one), and 18 completely hard unseen/blind items. Calculate: (a) Current Pass-1 Net Score, (b) Expected Net Gain if the candidate spends the next 12 minutes carefully solving/guessing the 14 starred items (assuming k = 2 remaining on the 8 English items and 65% success on 6 Quant items), (c) Expected Gain from blind-guessing the 18 remaining items, and (d) Strategic recommendation regarding the 4-minute OMR/buffer!',
        marks: '10 Marks • Analytical Decision Modeling Written',
        framework: '1) Compute Pass-1 baseline -> 2) Evaluate EV separately for English (k=2) & Quant (p=0.65) -> 3) Compute blind-guess EV (k=4) -> 4) Factor sectional cut-off & OMR safety.',
        modelAnswer: `Given Data:
Pass 1 (at 44 min): C = 58,  W = 10  (R = +1, P = 0.25, k_total = 4)
Starred 14 items: 8 English (k = 2 remaining ⇒ p = 0.50); 6 Quant (p = 0.65)
Blind 18 items: k = 4 remaining (p = 0.25)

Step 1 (Part a — Pass-1 Net Score):
Net_Pass1 = (58 × 1) − (10 × 0.25) = 58 − 2.50 = ==55.50 marks==

Step 2 (Part b — Expected Gain on 14 Starred Items):
• 8 English (k = 2, p = 0.50): EV_each = [[1 − 1(0.25)|2]] = +0.375
  Gain_Eng = 8 × 0.375 = ==+3.00 marks==
• 6 Quant (p = 0.65, 1 − p = 0.35): EV_each = 0.65(1) − 0.35(0.25) = 0.65 − 0.0875 = +0.5625
  Gain_Quant = 6 × 0.5625 = ==+3.375 marks==
Total Starred Gain = 3.00 + 3.375 = ==+6.375 marks==  (New Expected Total = 61.875)

Step 3 (Part c — Expected Gain on 18 Blind Items, k = 4):
EV_blind_each = [[1 − 3(0.25)|4]] = +0.0625
Total Blind Gain = 18 × 0.0625 = ==+1.125 marks==  (low edge, high downside variance!)

Step 4 (Part d — Final 4-Minute OMR & Cut-Off Recommendation):
1. Secure the **8 narrowed English items FIRST** (+3.00 expected AND directly reinforces the mandatory 12/25 English sectional cut-off!).
2. Finish the **6 Quant items** (+3.375 expected).
3. Spend the final **4 minutes** strictly verifying OMR alignment at every multiple of 5! Only mark blind guesses in the last 60 seconds if zero OMR errors remain and extra +1.125 expected value beats risk preference.
Final Answer: (a) ==55.50==,  (b) ==+6.375==,  (c) ==+1.125==,  (d) ==Prioritize 8 English + 6 Quant + 4-min OMR verification==.`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
