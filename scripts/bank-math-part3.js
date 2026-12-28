// Bank Math Master — Part 3: Chapters 8 to 10 (Bank & IBA Book 1 of 3 — FINAL PART)
// Strictly English Medium • BB AD/AP • Combined Bank SO/Officer • Private Bank MTO • IBA MBA/BBA
// Reference: GMAT Official Guide, R.S. Aggarwal (Quantitative Aptitude), Arun Sharma, S. Chand, Past BB AD & Combined Bank Papers

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Algebra, Word Problems, Ages, Quadratics, Inequalities & Series
  // =========================================================================
  {
    id: 'bm-ch8-algebra-equations-ages-series',
    title: 'Chapter 8: Algebra, Word Problems, Ages, Quadratics, Inequalities & AP/GP Series',
    textbook: 'R.S. Aggarwal (Ch. 8, 12, 13, 18) • GMAT Quant Algebra Guide • BB AD / Combined Bank SO / IBA MBA',
    basicsBn: 'ব্যাংক ও আইবিএ (IBA) প্রিলিমিনারি এবং লিখিত পরীক্ষার সবচেয়ে স্কোরিং অধ্যায়গুলোর একটি হলো বীজগণিত ও সমীকরণভিত্তিক শব্দ-সমস্যা (Algebra & Word Problems)। মূল কৌশল হলো ইংরেজি প্রশ্নটিকে ধাপে ধাপে সঠিক গাণিতিক সমীকরণে অনুবাদ করা — দুই অঙ্কের সংখ্যা (10x + y), ভগ্নাংশ, টিকিট/কয়েন, বয়স সংক্রান্ত অনুপাতের স্থির পার্থক্য (Age Difference Invariant), দ্বিঘাত সমীকরণের মূলের যোগফল ও গুণফল (Vieta’s Formulas), পরম মান ও অসমতা (Absolute Value & Inequalities), এবং সমান্তর/গুণোত্তর ধারা (AP/GP Progressions)। প্রতিটি সূত্র ও শর্টকাট ইংরেজি মাধ্যমে সাজানো হয়েছে যাতে পরীক্ষার হলে দ্রুত সমাধান করতে পারেন।',
    sections: [
      {
        heading: 'Translating Bank Word Problems into Linear & Simultaneous Equations',
        body: 'In Bangladesh Bank AD and IBA exams, nearly half of the algebra written problems are standard English word problems disguised as banking, ticketing, digit, or fraction scenarios. Always define variables explicitly before forming equations.',
        bullets: [
          '**Two-Digit Number Identity:** If tens digit is x and units digit is y, original number N = 10x + y and reversed number R = 10y + x. Their sum is always **11(x + y)** (divisible by 11) and their positive difference is always **9∣x − y∣** (divisible by 9).',
          '**Fraction Problems:** Represent an unknown fraction as [[x|y]]. Translate wording carefully — "numerator increased by 20% and denominator decreased by 25%" becomes [[1.2x|0.75y]] = [[8x|5y]], never add 20 and subtract 25 literally unless units are stated.',
          '**Tickets, Coins & Heads-Legs System:** For n total items split into two types with values v_1 and v_2 totaling T, form x + y = n and v_1 x + v_2 y = T. Shortcut (Assumption Method): If all n were cheaper type v_1, extra value is T − n v_1, so count of dearer type y = [[T − n v_1|v_2 − v_1]].',
          '**Coin Ratio Conversion:** When coins of 50-paisa, Tk. 1, and Tk. 2 are in count ratio a : b : c, convert to **value ratio** 0.5a : 1b : 2c before equating to total Tk. Conversely, when **value ratio** is given, divide by face value to get count ratio.',
          '**Elimination vs Substitution:** In simultaneous equations ax + by = c and dx + ey = f, multiply to equalize the smaller coefficient and eliminate it. For symmetric systems (e.g., 19x + 23y = 65 and 23x + 19y = 61), **add both** to get (x + y) and **subtract both** to get (x − y) in seconds!',
          '**Consistency Conditions (Zero/Infinite Solutions):** Two lines a_1 x + b_1 y = c_1 and a_2 x + b_2 y = c_2 have a **unique solution** if [[a_1|a_2]] ≠ [[b_1|b_2]], **no solution (parallel)** if [[a_1|a_2]] = [[b_1|b_2]] ≠ [[c_1|c_2]], and **infinitely many solutions (coincident)** if [[a_1|a_2]] = [[b_1|b_2]] = [[c_1|c_2]].'
        ]
      },
      {
        heading: 'Problems on Ages & the Ratio Difference Invariant',
        body: 'The single most powerful mental shortcut for age problems is the **Difference Invariant**: as time advances by k years for both people, their ages increase by k, so **(A − B) NEVER changes** across past, present, or future! See Fig. BM8.1(a).',
        diagram: 'fig-bm-algebra-age',
        bullets: [
          '**Equalizing Ratio Gaps:** Suppose ratio k years ago was p : q (gap = p − q) and ratio m years hence is r : s (gap = r − s). Scale both ratios by LCM of gaps so the new ratio gaps match. Then the shift in either person’s unit count equals **(k + m) years**!',
          '**Average Age Shortcut:** When a person of age A_new joins a group of n people whose average age increases by d, A_new = Old Avg + (n + 1)d. When a person leaves and average changes by d, Age_left = Old Avg − (n − 1)d (if average increased, person leaving was younger).',
          '**Sum Shift Rule:** For a family of n members, total age increases by **n × t** after t years (and decreases by n × t before t years). Never forget to multiply t by the number of members **n**!',
          '**Child Born Mid-Timeline Trap:** If the average age of a couple 5 years ago was 23, their present sum is 2 × (23 + 5) = 56. If present average including 1 child is 20, total is 3 × 20 = 60, so child’s age is 60 − 56 = 4 years.',
          '**Product-of-Ages Factoring:** When asked "product of ages is 180 and difference is 3," factor 180 quickly into two numbers 3 apart (12 × 15 = 180) instead of expanding a full quadratic in MCQ exams.',
          '**Phrasing Watch ("Times Older Than" vs "Times as Old As"):** "A is 3 times **as old as** B" means A = 3B. Strictly in classic GMAT/IBA phrasing, "A is 3 times **older than** B" can mean A = B + 3B = 4B — however, some older subcontinental bank texts write A = 3B, so check option divisibility carefully!'
        ]
      },
      {
        heading: 'Quadratic Equations, Discriminant & Vieta’s Root Identities',
        body: 'A standard quadratic equation ax^2 + bx + c = 0 (a ≠ 0) appears directly in IBA Quantitative, BB AD, and Combined Bank SO exams — especially questions asking for symmetric expressions of roots α and β without actually solving for the roots.',
        bullets: [
          '**Quadratic Formula & Completing the Square:** Roots are x = [[−b ± √(b^2 − 4ac)|2a]]. Factoring quickly uses split-the-middle-term: find two numbers whose product is (a × c) and sum is b.',
          '**Discriminant Δ = b^2 − 4ac (Nature of Roots):** If Δ > 0 and perfect square → **real, rational, unequal**; if Δ > 0 and not a square → **real, irrational, conjugate pairs**; if Δ = 0 → **real and equal** (perfect square trinomial); if Δ < 0 → **no real roots (complex conjugates)**.',
          '**Vieta’s Formulas (Core Exam Tool):** Sum of roots **α + β = [[−b|a]]** and product of roots **αβ = [[c|a]]**. For a monic quadratic (a = 1), the equation is directly **x^2 − (Sum)x + (Product) = 0**.',
          '**Difference of Roots:** Avoid computing √Δ blindly inside every step — remember **∣α − β∣ = [[√(b^2 − 4ac)|∣a∣]] = √((α + β)^2 − 4αβ)**.',
          '**Sign of Roots Without Solving:** If αβ > 0 and α + β > 0 → **both positive**; if αβ > 0 and α + β < 0 → **both negative**; if αβ < 0 → **opposite signs** (larger magnitude matches sign of −b/a).',
          '**Quick Transformed Equations:** If original roots are α, β: equation for **reciprocal roots** ([[1|α]], [[1|β]]) simply **reverses coefficients** to cx^2 + bx + a = 0! For **negated roots** (−α, −β), flip the sign of the middle term: ax^2 − bx + c = 0.'
        ]
      },
      {
        heading: 'Algebraic Identities & High-Speed Simplification Hacks',
        body: 'Bank MCQs love expressions like x + [[1|x]] = k asking for x^2 + [[1|x^2]], x^3 + [[1|x^3]], or x^5 + [[1|x^5]]. Memorizing the power-jump table saves 90 seconds per problem.',
        bullets: [
          '**Square Jump Identities:** If x + [[1|x]] = k, then **x^2 + [[1|x^2]] = k^2 − 2**. If x − [[1|x]] = k, then **x^2 + [[1|x^2]] = k^2 + 2**.',
          '**Bridge Between Plus and Minus:** (x + [[1|x]])^2 − (x − [[1|x]])^2 = 4. So knowing either one instantly gives the other via √(k^2 ± 4).',
          '**Cube Jump Identities:** If x + [[1|x]] = k, then **x^3 + [[1|x^3]] = k^3 − 3k**. If x − [[1|x]] = k, then **x^3 − [[1|x^3]] = k^3 + 3k**.',
          '**Fourth & Fifth Power Jumps:** Compute x^4 + [[1|x^4]] = (x^2 + [[1|x^2]])^2 − 2. For x^5 + [[1|x^5]], multiply (x^2 + [[1|x^2]])(x^3 + [[1|x^3]]) and subtract (x + [[1|x]]).',
          '**Conditional Zero-Sum Cubic Identity:** If **a + b + c = 0**, then **a^3 + b^3 + c^3 = 3abc**! Frequently tested with cyclic expressions like (x − y)^3 + (y − z)^3 + (z − x)^3 = 3(x − y)(y − z)(z − x).',
          '**Minimum Value of AM–GM Pair:** For any positive real x > 0, **x + [[1|x]] ≥ 2** (minimum 2 occurs at x = 1), and for x < 0, x + [[1|x]] ≤ −2. This immediately eliminates impossible MCQ options!'
        ]
      },
      {
        heading: 'Linear Inequalities, Quadratic Inequalities & Absolute Value',
        body: 'IBA MBA and Bank Data Sufficiency questions heavily test sign reversals, wavy-curve intervals for quadratics, and distance interpretation of absolute value ∣x − a∣.',
        bullets: [
          '**The Golden Flip Rule:** Adding or subtracting any number preserves the inequality sign. Multiplying or dividing by a **negative number flips** the sign (< becomes >, ≤ becomes ≥). NEVER divide both sides by an unknown variable x unless you know x > 0 or x < 0!',
          '**Squaring Inequality Caution:** Never square both sides blindly if negatives are allowed! Example: −5 < 3 is true, but 25 < 9 is FALSE. Safe rule: compare ∣x∣ first, or take cases.',
          '**Quadratic Wavy-Curve Method:** To solve (x − p)(x − q) < 0 with p < q, the solution is the **inside interval (p, q)**. To solve (x − p)(x − q) > 0, the solution is the **outside union (−∞, p) ∪ (q, ∞)**.',
          '**Absolute Value as Distance:** ∣x − a∣ represents the distance between x and a on the number line. Therefore **∣x − a∣ ≤ d ⇔ a − d ≤ x ≤ a + d** (closed interval centered at a with radius d).',
          '**Greater-Than Absolute Value:** **∣x − a∣ ≥ d ⇔ x ≤ a − d OR x ≥ a + d** (two outer rays). Note that ∣expr∣ < negative has **NO solution**, whereas ∣expr∣ > negative is true for **ALL real numbers**.',
          '**Triangle Inequality & Critical Points:** ∣a + b∣ ≤ ∣a∣ + ∣b∣. For equations like ∣x − 2∣ + ∣x − 6∣ = k, the **minimum value** of the sum is the distance between roots = ∣6 − 2∣ = 4, achieved for every x in [2, 6]!'
        ]
      },
      {
        heading: 'Arithmetic Progression (AP), Geometric Progression (GP) & Bank Saving Series',
        body: 'Installment deposits, annual salary increments, bouncing balls, and sum-of-integers questions all map cleanly onto AP (constant difference d) or GP (constant ratio r).',
        bullets: [
          '**AP Core Formulas:** For a, a + d, a + 2d, ..., the nth term is **T_n = a + (n − 1)d**. Sum of first n terms is **S_n = [[n|2]](2a + (n − 1)d) = n × [[First + Last|2]] = n × Average**!',
          '**Count of Terms in Any Range:** Number of terms from A to B inclusive stepping by d is **n = [[Last − First|d]] + 1**. Forgetting the **+1** is the most common off-by-one trap in Bank exams!',
          '**AP Selection Trick:** Pick 3 terms in AP as **(a − d, a, a + d)** so the sum equals 3a and immediately solves a! Pick 4 terms as (a − 3d, a − d, a + d, a + 3d).',
          '**GP Core Formulas:** For a, ar, ar^2, ..., the nth term is **T_n = a r^(n−1)**. Finite sum is **S_n = [[a(r^n − 1)|r − 1]]** (for r > 1) or **[[a(1 − r^n)|1 − r]]** (for r < 1).',
          '**Infinite GP (Bouncing Ball / Repeating Decimals):** When **∣r∣ < 1**, sum to infinity converges to **S_∞ = [[a|1 − r]]**. For a ball dropped from height H rebounding to fraction r each bounce, total vertical distance = **H + 2H([[r|1 − r]]) = H([[1 + r|1 − r]])**!',
          '**Bank Saving / Sum of Special Series:** Use Σn = [[n(n + 1)|2]], Σn^2 = [[n(n + 1)(2n + 1)|6]], Σn^3 = ([[n(n + 1)|2]])^2, sum of first n odd numbers = **n^2**, and sum of first n even numbers = **n(n + 1)**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: High-Frequency Bank Word Problem Translation Dictionary',
        headers: ['English Statement', 'Algebraic Form', 'Key Algebraic Property / Shortcut', 'Exam Category'],
        rows: [
          ['Two-digit number (tens x, units y)', '10x + y', 'Reversed = 10y + x; Diff = 9∣x − y∣', 'BB AD / SO'],
          ['Sum of original & reversed digits', '(10x+y) + (10y+x)', 'Always equals 11(x + y)', 'Combined Bank'],
          ['x exceeds y by 20% of y', 'x = 1.2y', 'Equivalently x − y = 0.2y', 'IBA MBA'],
          ['A is 4 times as old as B', 'A = 4B', 'After t yrs: (A+t) and (B+t)', 'Bank Officer'],
          ['Difference between ages of A & B', 'A − B = constant', 'Invariant across ALL timelines', 'BB AD / MTO'],
          ['n tickets costing v_1 & v_2, total T', 'x+y=n, v_1x+v_2y=T', 'Dearer y = (T − n·v_1)/(v_2 − v_1)', 'Private MTO'],
          ['k consecutive integers starting at a', 'a, a+1, ..., a+k−1', 'Sum = k × (average = middle)', 'IBA / Bank'],
          ['k consecutive even/odd integers', 'a, a+2, ..., a+2k−2', 'Average = (First + Last)/2', 'Combined Bank'],
          ['Numerator +p%, denominator −q%', '(1+p/100)x / (1−q/100)y', 'Multiply original fraction directly', 'BB AD Written']
        ]
      },
      {
        title: 'Table 8.2: Quadratic Discriminant & Vieta’s Root Classification Guide',
        headers: ['Condition on Coefficients / Δ', 'Nature of Roots', 'Sign / Relation Check', 'Fast Exam Action'],
        rows: [
          ['Δ = b^2 − 4ac > 0, perfect square', 'Real, rational, distinct', 'Clean integer or fraction roots', 'Factor directly'],
          ['Δ = b^2 − 4ac > 0, non-square', 'Real, irrational, distinct', 'Conjugate pair: p ± √q', 'Use quadratic formula'],
          ['Δ = b^2 − 4ac = 0', 'Real, equal (double root)', 'Both roots = −b / (2a)', 'Perfect square trinomial'],
          ['Δ = b^2 − 4ac < 0', 'No real roots (complex)', 'Graph never touches x-axis', 'Eliminate real options'],
          ['c / a > 0 and −b / a > 0', 'Both roots positive', 'Product > 0, Sum > 0', 'Sign test shortcut'],
          ['c / a > 0 and −b / a < 0', 'Both roots negative', 'Product > 0, Sum < 0', 'Sign test shortcut'],
          ['c / a < 0', 'Opposite signs', 'One (+), one (−)', 'Larger magnitude = sign(−b/a)'],
          ['Reciprocal roots (1/α, 1/β)', 'cx^2 + bx + a = 0', 'Swap coefficients a and c', 'Zero calculation!']
        ]
      },
      {
        title: 'Table 8.3: AP, GP & Special Finite Series Master Summary',
        headers: ['Series Type', 'General / nth Term', 'Sum Formula (S_n)', 'Classic Bank Exam Trigger'],
        rows: [
          ['Arithmetic Progression (AP)', 'a + (n − 1)d', '(n/2)[2a + (n − 1)d]', 'Monthly saving + fixed rise'],
          ['AP Using First & Last Term', 'L = a + (n − 1)d', 'n × (a + L) / 2', 'Sum of integers 101 to 300'],
          ['Geometric Progression (GP)', 'a · r^(n−1)', 'a(r^n − 1) / (r − 1)  (r > 1)', 'Bonus doubles every month'],
          ['Infinite GP (∣r∣ < 1)', 'a · r^(n−1)', 'a / (1 − r)', '0.333... or bouncing ball'],
          ['First n Natural Numbers', 'n', 'n(n + 1) / 2', 'Triangular rows / seats'],
          ['First n Odd Numbers', '2n − 1', 'n^2', '1 + 3 + 5 + ... + 19 = 100'],
          ['First n Even Numbers', '2n', 'n(n + 1)', '2 + 4 + 6 + ... + 20 = 110'],
          ['Sum of First n Squares', 'n^2', 'n(n + 1)(2n + 1) / 6', 'IBA pattern / stack blocks'],
          ['Sum of First n Cubes', 'n^3', '[n(n + 1) / 2]^2', 'Fast cube summation']
        ]
      }
    ],
    formulas: [
      {
        name: 'Two-Digit Number & Reversal Identities',
        eq: 'N = 10x + y,   R = 10y + x   ⇒   N + R = 11(x + y),   ∣N − R∣ = 9∣x − y∣',
        note: 'Difference of a two-digit number and its reversal is always a multiple of 9.'
      },
      {
        name: 'Quadratic Formula & Discriminant',
        eq: 'x = [[−b ± √(b^2 − 4ac)|2a]],   Δ = b^2 − 4ac',
        note: 'Δ > 0 two real roots; Δ = 0 equal roots; Δ < 0 no real roots.'
      },
      {
        name: 'Vieta’s Formulas & Root Difference',
        eq: 'α + β = [[−b|a]],   αβ = [[c|a]],   ∣α − β∣ = [[√(b^2 − 4ac)|∣a∣]]',
        note: 'Compute symmetric root expressions without factoring the quadratic.'
      },
      {
        name: 'Quadratic Sum of Squares & Cubes of Roots',
        eq: 'α^2 + β^2 = (α + β)^2 − 2αβ,   α^3 + β^3 = (α + β)^3 − 3αβ(α + β)',
        note: 'Universal identities used heavily in BB AD & Combined Bank algebra MCQs.'
      },
      {
        name: 'Reciprocal Power Identities (Square & Cube Jump)',
        eq: 'x + [[1|x]] = k   ⇒   x^2 + [[1|x^2]] = k^2 − 2,   x^3 + [[1|x^3]] = k^3 − 3k',
        note: 'For x − 1/x = k, flip the signs: x^2 + 1/x^2 = k^2 + 2 and x^3 − 1/x^3 = k^3 + 3k.'
      },
      {
        name: 'Zero-Sum Conditional Cubic Identity',
        eq: 'a + b + c = 0   ⇒   a^3 + b^3 + c^3 = 3abc',
        note: 'Applies whenever cyclic difference terms sum to zero.'
      },
      {
        name: 'Absolute Value Interval Equivalences',
        eq: '∣x − a∣ ≤ d   ⇔   a − d ≤ x ≤ a + d   |   ∣x − a∣ ≥ d   ⇔   x ≤ a − d  or  x ≥ a + d',
        note: 'Valid for d ≥ 0; visualize a as center and d as radius on the number line.'
      },
      {
        name: 'Arithmetic Progression (AP) nth Term & Sum',
        eq: 'T_n = a + (n − 1)d,   S_n = [[n|2]](2a + (n − 1)d) = n × [[a + L|2]]',
        note: 'Count of terms in inclusive range: n = (L − a)/d + 1.'
      },
      {
        name: 'Geometric Progression (GP) Finite & Infinite Sum',
        eq: 'T_n = a r^(n−1),   S_n = [[a(r^n − 1)|r − 1]] (r ≠ 1),   S_∞ = [[a|1 − r]] (∣r∣ < 1)',
        note: 'Use S_n = a(1 − r^n)/(1 − r) when 0 < r < 1 to keep numerator and denominator positive.'
      },
      {
        name: 'Bouncing Ball Total Vertical Distance',
        eq: 'D_total = H × [[1 + r|1 − r]]   (initial drop H, rebound ratio r < 1)',
        note: 'Counts initial drop H once plus every subsequent up-and-down rebound pair twice.'
      }
    ],
    workedExamples: [
      {
        title: 'Two-Digit Number Reversal Word Problem',
        problem: 'The sum of the digits of a two-digit number is `11`. When the digits are reversed, the new number is `27` less than the original number. Find the original number.',
        steps: `Given Data:
Original number = 10x + y  (x = tens digit, y = units digit)
Reversed number = 10y + x
x + y = 11   ...(1)

Formula:
Original − Reversed = 9(x − y)

Step 1 (Form Second Equation):
(10x + y) − (10y + x) = 27
9(x − y) = 27
x − y = [[27|9]] = 3   ...(2)

Step 2 (Solve Simultaneously):
Adding (1) and (2): 2x = 14 ⇒ x = 7
Substitute into (1): 7 + y = 11 ⇒ y = 4

Step 3 (Verify):
Original = 74, Reversed = 47, Difference = 74 − 47 = 27 ✓
Answer: ==74==`,
        shortcut: 'Divide reversal difference by 9 to get digit gap immediately: 27/9 = 3. Then x = (11+3)/2 = 7, y = (11−3)/2 = 4 → 74!'
      },
      {
        title: 'Ages Problem via the Ratio Difference Invariant',
        problem: 'Six years ago, the ratio of the ages of Rahim and Karim was `3 : 2`. Four years from now, the ratio of their ages will be `8 : 7`. Find their present ages.',
        steps: `Given Data:
6 years ago: Rahim : Karim = 3 : 2   (ratio gap = 3 − 2 = 1)
4 years hence: Rahim : Karim = 8 : 7   (ratio gap = 8 − 7 = 1)
Total time elapsed = 6 + 4 = 10 years

Formula:
Age Difference Invariant: Equal ratio gaps mean equal unit shifts represent actual years elapsed.

Step 1 (Find Value of 1 Ratio Unit):
Shift in Rahim’s units = 8 − 3 = 5 units
Shift in Karim’s units = 7 − 2 = 5 units
5 units = 10 years ⇒ 1 unit = [[10|5]] = 2 years

Step 2 (Compute Ages 6 Years Ago & Present):
6 years ago: Rahim = 3 × 2 = 6 yrs,  Karim = 2 × 2 = 4 yrs
Present ages: Rahim = 6 + 6 = 12 yrs,  Karim = 4 + 6 = 10 yrs

Step 3 (Verify 4 Years Hence):
Rahim = 16, Karim = 14 ⇒ 16 : 14 = 8 : 7 ✓
Answer: ==Rahim = 12 years, Karim = 10 years==`,
        shortcut: 'When both ratio gaps match, divide total timeline jump (6+4=10) by unit jump (8−3=5) to get 1 unit = 2 yrs in 5 seconds!'
      },
      {
        title: 'Vieta’s Formulas & Symmetric Expressions of Roots',
        problem: 'If α and β are the roots of the quadratic equation 2x^2 − 7x + 3 = 0, find (a) α^2 + β^2, (b) [[1|α]] + [[1|β]], and (c) α^3 + β^3, and write the quadratic equation whose roots are [[1|α]] and [[1|β]].',
        steps: `Given Data:
a = 2,  b = −7,  c = 3

Formula:
α + β = [[−b|a]],   αβ = [[c|a]]

Step 1 (Sum & Product of Roots):
α + β = [[7|2]],   αβ = [[3|2]]

Step 2 (Part a — α^2 + β^2):
α^2 + β^2 = (α + β)^2 − 2αβ = ([[7|2]])^2 − 2([[3|2]]) = [[49|4]] − 3 = [[37|4]] = ==9.25==

Step 3 (Part b — 1/α + 1/β):
[[1|α]] + [[1|β]] = [[α + β|αβ]] = [[7/2|3/2]] = ==[[7|3]]==

Step 4 (Part c — α^3 + β^3):
α^3 + β^3 = (α + β)^3 − 3αβ(α + β) = [[343|8]] − 3([[3|2]])([[7|2]]) = [[343|8]] − [[126|8]] = [[217|8]] = ==27.125==

Step 5 (Reciprocal Root Equation):
Swap coefficients a and c: 3x^2 − 7x + 2 = 0
Answer: (a) ==[[37|4]]==, (b) ==[[7|3]]==, (c) ==[[217|8]]==, Equation: ==3x^2 − 7x + 2 = 0==`,
        shortcut: 'Never compute individual roots for symmetric questions; always reverse coefficients (a ↔ c) to get the reciprocal equation!'
      },
      {
        title: 'Absolute Value & Quadratic Inequality Combined Range',
        problem: 'Find the count and sum of all integers x that simultaneously satisfy `∣2x − 5∣ ≤ 7` and `x^2 − 8x + 12 < 0`.',
        steps: `Given Data:
Inequality (1): ∣2x − 5∣ ≤ 7
Inequality (2): x^2 − 8x + 12 < 0

Step 1 (Solve Absolute Value Inequality):
−7 ≤ 2x − 5 ≤ 7
Add 5 to all parts: −2 ≤ 2x ≤ 12
Divide by 2: −1 ≤ x ≤ 6

Step 2 (Solve Quadratic Inequality):
Factor: (x − 2)(x − 6) < 0
Inside interval between roots 2 and 6: 2 < x < 6

Step 3 (Find Overlap & Integers):
Intersection of [−1, 6] and (2, 6) is (2, 6)
Strict inequality excludes 2 and 6 ⇒ integers are {3, 4, 5}
Count = 3,  Sum = 3 + 4 + 5 = 12
Answer: ==3 integers (3, 4, 5); Sum = 12==`,
        shortcut: 'Quadratic "< 0" selects strictly BETWEEN the roots (2, 6); always check whether endpoints are excluded!'
      },
      {
        title: 'AP Monthly Savings Plan vs GP Bonus Series',
        problem: 'A bank officer saves `Tk. 2,000` in Month 1 and increases her monthly deposit by `Tk. 500` each subsequent month for `12` months. Meanwhile, a separate GP reward pays `Tk. 100` in Month 1 and doubles every month for `10` months. Find the total amount from each scheme.',
        steps: `Given Data:
AP Scheme: a = 2,000,  d = 500,  n = 12
GP Scheme: a = 100,  r = 2,  n = 10

Formula:
AP: T_n = a + (n − 1)d,   S_n = [[n|2]](a + T_n)
GP: S_n = [[a(r^n − 1)|r − 1]]

Step 1 (AP Month 12 Deposit & Total):
T_12 = 2,000 + (12 − 1) × 500 = 2,000 + 5,500 = Tk. 7,500
S_12 = [[12|2]](2,000 + 7,500) = 6 × 9,500 = ==Tk. 57,000==

Step 2 (GP 10-Month Total):
2^10 = 1,024
S_10 = [[100 × (1,024 − 1)|2 − 1]] = 100 × 1,023 = ==Tk. 102,300==

Answer: ==AP Total = Tk. 57,000;  GP Total = Tk. 102,300==`,
        shortcut: 'Memorize 2^10 = 1,024! Geometric doubling overtakes arithmetic growth dramatically after Month 8.'
      }
    ],
    setterTraps: [
      'Dividing an inequality by a variable x (e.g., x^2 > 3x ⇒ x > 3) loses negative solutions! Always move terms to one side and factor: x(x − 3) > 0 ⇒ x < 0 OR x > 3.',
      'Off-by-one term count trap: The number of integers from 10 to 50 inclusive is (50 − 10) + 1 = 41, NOT 40! Same rule applies to AP term counts: n = (L − a)/d + 1.',
      'Equal-gap trap in Age Ratios: You CANNOT subtract raw ratio numbers from two different years unless the gap (A − B) is scaled to be IDENTICAL in both ratios first!',
      'Bouncing Ball Trap: Total distance is NOT just H/(1 − r)! After the first drop H, every rebound goes BOTH UP AND DOWN, so use H × (1 + r)/(1 − r).',
      'Absolute value trap: ∣x − 4∣ = −3 has NO solution — never blindly write x − 4 = ±(−3)! Always confirm the RHS is non-negative first.',
      'বাংলা সতর্কতা — "Sum of 5 consecutive odd integers is 125" হলে মাঝের (3rd) সংখ্যাটিই গড় = 25; প্রথমটি 21 এবং বড়টি 29 — সমীকরণ না সাজিয়েই মুহূর্তে উত্তর মেলে!'
    ],
    uncommonFramework: `BB AD / Combined Bank SO / IBA — Chapter 8 Algebra Written Attack Framework:
1. Define Variables Clearly: Write "Let x = tens digit (or Rahim's present age), y = units digit..." before touching numbers.
2. Convert Language to Equations: Number each equation (i), (ii) cleanly — Bank examiners award step marks for correct setup even if minor arithmetic slips later!
3. Choose Fastest Method: Use Elimination/Symmetric Add-Subtract for linear pairs; Vieta's identities (α+β, αβ) for roots; Equalized-Gap Scaling or explicit timeline (t−k, t, t+k) for ages.
4. Always Back-Substitute & State Units: Plug final values back into the ORIGINAL English sentence (especially checking strict vs inclusive inequalities and Tk./years units).`,
    mcqs: [
      {
        q: 'The sum of the digits of a two-digit number is 13. If the digits are reversed, the new number is 27 greater than the original number. What is the original number?',
        options: ['49', '58', '85', '94'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Since reversed is larger, y − x = [[27|9]] = 3 and x + y = 13. Adding gives 2y = 16 ⇒ y = 8, x = 5. Original number = ==58== (check: 85 − 58 = 27).'
      },
      {
        q: 'Five years ago, the ratio of ages of a father and his son was 5 : 1. Five years from now, the ratio will be 3 : 1. What is the father’s present age?',
        options: ['45 years', '50 years', '55 years', '60 years'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '5 yrs ago gap = 5 − 1 = 4; 5 yrs hence gap = 3 − 1 = 2. Scale 3 : 1 by 2 → 6 : 2 (gap = 4). Shift = 6 − 5 = 1 unit = 5 + 5 = 10 yrs. 5 yrs ago father = 5 × 10 = 50 ⇒ present = ==55 years==.'
      },
      {
        q: 'For what value of k will the linear system 2x + 3y = 7 and 6x + ky = 20 have NO solution?',
        options: ['9', '10', '12', '15'],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'No solution requires [[a_1|a_2]] = [[b_1|b_2]] ≠ [[c_1|c_2]]. Setting [[2|6]] = [[3|k]] gives k = ==9== (and [[7|20]] ≠ [[1|3]], confirming parallel lines).'
      },
      {
        q: 'If x + 1/x = 5, what is the value of x^2 + 1/x^2?',
        options: ['19', '21', '23', '25'],
        ans: 2,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'Using x^2 + [[1|x^2]] = (x + [[1|x]])^2 − 2 = 5^2 − 2 = 25 − 2 = ==23==.'
      },
      {
        q: 'If x − 1/x = 4, what is the value of x^3 − 1/x^3?',
        options: ['52', '64', '70', '76'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Using x^3 − [[1|x^3]] = k^3 + 3k = 4^3 + 3(4) = 64 + 12 = ==76==.'
      },
      {
        q: 'For what value of k does the quadratic equation x^2 − kx + 16 = 0 have two real and EQUAL roots?',
        options: ['±4', '±8', '±12', '±16'],
        ans: 1,
        tag: 'Combined Bank',
        examTag: 'Combined Bank',
        exp: 'Equal roots require Δ = b^2 − 4ac = 0 ⇒ k^2 − 4(1)(16) = 0 ⇒ k^2 = 64 ⇒ k = ==±8==.'
      },
      {
        q: 'If α and β are the roots of x^2 − 6x + 5 = 0, what is the value of α^2 + β^2?',
        options: ['26', '30', '36', '46'],
        ans: 0,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'α + β = 6 and αβ = 5. Then α^2 + β^2 = (α + β)^2 − 2αβ = 36 − 10 = ==26== (roots are 1 and 5: 1 + 25 = 26).'
      },
      {
        q: 'What is the quadratic equation whose roots are 3 and −5?',
        options: ['x^2 − 2x − 15 = 0', 'x^2 + 2x − 15 = 0', 'x^2 + 2x + 15 = 0', 'x^2 − 8x + 15 = 0'],
        ans: 1,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'Sum = 3 + (−5) = −2; Product = 3 × (−5) = −15. Equation x^2 − (Sum)x + (Product) = 0 ⇒ ==x^2 + 2x − 15 = 0==.'
      },
      {
        q: 'If a + b + c = 0, what is the value of a^2/(bc) + b^2/(ca) + c^2/(ab)?',
        options: ['−3', '0', '1', '3'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Combine over common denominator abc: [[a^3 + b^3 + c^3|abc]]. Since a + b + c = 0, a^3 + b^3 + c^3 = 3abc ⇒ [[3abc|abc]] = ==3==.'
      },
      {
        q: 'How many integers satisfy the inequality ∣x − 3∣ < 4?',
        options: ['6', '7', '8', '9'],
        ans: 1,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: '−4 < x − 3 < 4 ⇒ −1 < x < 7. Integers strictly between −1 and 7 are {0, 1, 2, 3, 4, 5, 6} → ==7 integers==.'
      },
      {
        q: 'What is the solution set for the quadratic inequality x^2 − 3x − 10 > 0?',
        options: ['−2 < x < 5', 'x < −2 or x > 5', 'x < −5 or x > 2', '−5 < x < 2'],
        ans: 1,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Factor: (x − 5)(x + 2) > 0. Positive product occurs OUTSIDE the roots −2 and 5 ⇒ ==x < −2 or x > 5==.'
      },
      {
        q: 'A parking lot contains cars (4 wheels) and motorcycles (2 wheels). If there are 40 vehicles and 130 wheels in total, how many cars are there?',
        options: ['25', '27', '28', '30'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Assumption shortcut: if all 40 were motorcycles, wheels = 80. Excess wheels = 130 − 80 = 50. Cars = [[50|4 − 2]] = ==25==.'
      },
      {
        q: 'A bag has Tk. 1, Tk. 2, and Tk. 5 coins in the count ratio 3 : 4 : 2. If the total value is Tk. 168, how many Tk. 5 coins are in the bag?',
        options: ['12', '16', '20', '24'],
        ans: 1,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'Value of 1 set = 3(1) + 4(2) + 2(5) = 3 + 8 + 10 = Tk. 21. Number of sets = [[168|21]] = 8. Tk. 5 coins = 2 × 8 = ==16==.'
      },
      {
        q: 'The average age of 4 brothers is 15 years. When their father is included, the average age increases by 5 years. What is the father’s age?',
        options: ['40 years', '42 years', '45 years', '48 years'],
        ans: 0,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'New age = Old Avg + (n + 1) × rise = 15 + 5 × 5 = 15 + 25 = ==40 years== (check: 5 × 20 − 4 × 15 = 100 − 60 = 40).'
      },
      {
        q: 'What is the 20th term of the Arithmetic Progression 7, 11, 15, 19, ...?',
        options: ['71', '75', '79', '83'],
        ans: 3,
        tag: 'Combined Bank',
        examTag: 'Combined Bank',
        exp: 'a = 7, d = 4, n = 20. T_20 = a + (n − 1)d = 7 + 19 × 4 = 7 + 76 = ==83==.'
      },
      {
        q: 'What is the sum of all multiples of 4 between 10 and 90 inclusive?',
        options: ['880', '920', '960', '1,000'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'First = 12, Last = 88, d = 4. Count n = [[88 − 12|4]] + 1 = 20. Sum = n × [[12 + 88|2]] = 20 × 50 = ==1,000==.'
      },
      {
        q: 'In a Geometric Progression, the first term is 3 and the common ratio is 2. What is the sum of the first 6 terms?',
        options: ['96', '186', '189', '192'],
        ans: 2,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'S_6 = [[3(2^6 − 1)|2 − 1]] = 3 × (64 − 1) = 3 × 63 = ==189==.'
      },
      {
        q: 'A ball is dropped from a height of 12 meters and rebounds to 2/3 of its previous height on every bounce. What is the total vertical distance it travels before coming to rest?',
        options: ['36 m', '48 m', '60 m', '72 m'],
        ans: 2,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'D_total = H × [[1 + r|1 − r]] = 12 × [[1 + 2/3|1 − 2/3]] = 12 × [[5/3|1/3]] = 12 × 5 = ==60 m==.'
      },
      {
        q: 'What is the minimum value of x + 1/x for any positive real number x > 0?',
        options: ['2', '3', '4', '5'],
        ans: 0,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'By AM–GM inequality, [[x + 1/x|2]] ≥ √(x · [[1|x]]) = 1 ⇒ x + [[1|x]] ≥ ==2== (equality holds at x = 1).'
      },
      {
        q: 'The sum of 5 consecutive odd integers is 135. What is the largest of these five integers?',
        options: ['25', '27', '29', '31'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Middle (3rd) integer = average = [[135|5]] = 27. Sequence is 23, 25, 27, 29, 31 ⇒ largest = ==31==.'
      }
    ],
    written: [
      {
        q: 'A fraction becomes 1/2 when 1 is subtracted from its numerator, and it becomes 1/3 when 8 is added to its denominator. Find the original fraction, and then determine what the fraction becomes if its numerator is increased by 20% and denominator is decreased by 25%.',
        marks: '10 Marks • BB AD Written',
        framework: '1) Define fraction x/y -> 2) Form two linear equations -> 3) Solve by elimination -> 4) Apply percentage changes & reduce.',
        modelAnswer: `Step 1 (Define Variable & Form Equations):
Let the original fraction be [[x|y]].
Condition 1: [[x − 1|y]] = [[1|2]]  ⇒  2x − 2 = y  ⇒  2x − y = 2   ...(1)
Condition 2: [[x|y + 8]] = [[1|3]]  ⇒  3x = y + 8  ⇒  3x − y = 8   ...(2)

Step 2 (Solve Simultaneously):
Subtract (1) from (2):
(3x − y) − (2x − y) = 8 − 2  ⇒  x = 6
Substitute x = 6 into (1):
2(6) − y = 2  ⇒  y = 10
So original fraction = [[6|10]] (reduced form [[3|5]]). Verify with unreduced [[6|10]]: [[6 − 1|10]] = [[5|10]] = [[1|2]] ✓, and [[6|10 + 8]] = [[6|18]] = [[1|3]] ✓.

Step 3 (Apply Percentage Adjustments):
New numerator = 6 × 1.20 = 7.2
New denominator = 10 × 0.75 = 7.5
New fraction = [[7.2|7.5]] = [[72|75]] = ==[[24|25]]==

Final Answer: Original fraction = ==[[6|10]] (or [[3|5]])==; Modified fraction = ==[[24|25]]==`
      },
      {
        q: 'Ten years ago, the age of a mother was three times the age of her daughter. Ten years hence, the mother’s age will be twice that of her daughter. Find their present ages, and determine after how many more years from today the ratio of their ages will become 5 : 3.',
        marks: '10 Marks • Combined Bank SO Written',
        framework: '1) Define present ages M, D -> 2) Set up past and future equations -> 3) Solve M & D -> 4) Solve (M+t)/(D+t) = 5/3.',
        modelAnswer: `Step 1 (Define Variables & Form Equations):
Let present ages be M (mother) and D (daughter).
10 years ago: M − 10 = 3(D − 10)  ⇒  M = 3D − 20   ...(1)
10 years hence: M + 10 = 2(D + 10)  ⇒  M = 2D + 10   ...(2)

Step 2 (Solve for Present Ages):
Equate (1) and (2):
3D − 20 = 2D + 10  ⇒  D = 30 years
Substitute into (2):
M = 2(30) + 10 = 70 years
Check: 10 yrs ago (60, 20) → 3:1 ✓;  10 yrs hence (80, 40) → 2:1 ✓

Step 3 (Find Years t for Ratio 5 : 3):
[[70 + t|30 + t]] = [[5|3]]
3(70 + t) = 5(30 + t)
210 + 3t = 150 + 5t
2t = 60  ⇒  t = ==30 years==
Check: (70+30)/(30+30) = 100/60 = 5 : 3 ✓

Final Answer: Present ages are ==70 and 30 years==; ratio becomes 5 : 3 after ==30 more years==.`
      },
      {
        q: 'A bank sold 250 tickets for a financial literacy seminar. VIP tickets cost Tk. 500 each and General tickets cost Tk. 200 each. If total revenue collected was Tk. 80,000, find how many tickets of each type were sold. Also find the break-even average ticket price if total seminar cost was Tk. 70,000.',
        marks: '10 Marks • Private Bank MTO / BIBM',
        framework: '1) Define VIP = x, General = y -> 2) Total count & total revenue equations -> 3) Solve x, y -> 4) Compute break-even average.',
        modelAnswer: `Step 1 (Form Simultaneous Equations):
Let VIP tickets = x and General tickets = y.
x + y = 250   ...(1)
500x + 200y = 80,000   ...(2)

Step 2 (Simplify & Eliminate):
Divide equation (2) by 100: 5x + 2y = 800   ...(3)
Multiply equation (1) by 2: 2x + 2y = 500   ...(4)
Subtract (4) from (3):
3x = 300  ⇒  x = 100 VIP tickets
Substitute into (1): y = 250 − 100 = 150 General tickets

Step 3 (Verify Revenue):
100 × 500 + 150 × 200 = 50,000 + 30,000 = Tk. 80,000 ✓

Step 4 (Break-Even Average Ticket Price):
Break-even avg = [[Total Cost|Total Tickets]] = [[70,000|250]] = ==Tk. 280 per ticket==

Final Answer: ==100 VIP tickets and 150 General tickets==; Break-even average price = ==Tk. 280==.`
      },
      {
        q: 'An employee repays a personal loan of Tk. 65,000 in monthly installments forming an Arithmetic Progression. If the first installment is Tk. 2,000 and each subsequent installment increases by Tk. 500, how many months will it take to clear the full loan, and what is the value of the final installment?',
        marks: '10 Marks • BB AD Written',
        framework: '1) Identify AP (a, d, S_n) -> 2) Form quadratic in n -> 3) Factor & reject negative root -> 4) Compute T_n.',
        modelAnswer: `Given Data:
S_n = 65,000,   a = 2,000,   d = 500

Step 1 (Set Up AP Sum Equation):
S_n = [[n|2]][2a + (n − 1)d]
65,000 = [[n|2]][4,000 + 500(n − 1)]
130,000 = n(3,500 + 500n)
Divide both sides by 500:
260 = n(7 + n)
n^2 + 7n − 260 = 0

Step 2 (Factor the Quadratic):
Find factors of −260 summing to +7: (+20) × (−13) = −260
(n + 20)(n − 13) = 0
n = 13  or  n = −20 (rejected since months cannot be negative)

Step 3 (Find Final Installment T_13):
T_13 = a + (13 − 1)d = 2,000 + 12 × 500 = 2,000 + 6,000 = ==Tk. 8,000==
Check: S_13 = (13/2)(2,000 + 8,000) = 6.5 × 10,000 = Tk. 65,000 ✓

Final Answer: ==13 months==; Final installment = ==Tk. 8,000==.`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 9: Geometry, Mensuration (2D & 3D) & Coordinate Geometry
  // =========================================================================
  {
    id: 'bm-ch9-geometry-mensuration-coord',
    title: 'Chapter 9: Geometry, 2D/3D Mensuration & Coordinate Geometry',
    textbook: 'R.S. Aggarwal (Ch. 23, 24) • GMAT Quant Geometry Guide • BB AD / Combined Bank SO / IBA MBA',
    basicsBn: 'ব্যাংক ও আইবিএ পরীক্ষায় জ্যামিতি ও পরিমিতি (Geometry & Mensuration) থেকে প্রতি বছরই সরাসরি সূত্রভিত্তিক ও চিত্রভিত্তিক প্রশ্ন আসে। এই অধ্যায়ে রেখা-কোণ ও বহুভুজ (Lines, Angles & Polygons), ত্রিভুজ (Heron’s Formula, Pythagoras Triplets, Similar Triangles), চতুর্ভুজ ও বাগানের রাস্তা (Garden Path Around Rectangle, Rhombus, Trapezium), বৃত্ত (Arc, Sector, Chord, Tangent, Concentric Ring), ত্রিমাত্রিক পরিমিতি (Cube, Cuboid, Cylinder, Cone, Sphere, Melting & Recasting আয়তন সংরক্ষণ), এবং স্থানাঙ্ক জ্যামিতি (Distance, Midpoint, Slope, Line Equation) একদম পরীক্ষামুখী সারণি, সূত্র ও সমাধানসহ ইংরেজি মাধ্যমে উপস্থাপন করা হয়েছে।',
    sections: [
      {
        heading: 'Lines, Angles, Parallel Transversals & Polygons',
        body: 'Fast angle chasing in bank exams relies on recognizing supplementary/complementary pairs, parallel-line transversals (Z, F, and C shapes), and interior/exterior polygon formulas.',
        bullets: [
          '**Complementary & Supplementary Angles:** Two angles are **complementary** if their sum is **90°** and **supplementary** if their sum is **180°**. Vertically opposite angles formed by intersecting lines are always equal.',
          '**Parallel Lines Cut by a Transversal:** Corresponding angles (F-shape) are equal, alternate interior angles (Z-shape) are equal, and co-interior (consecutive interior, C-shape) angles sum to **180°**.',
          '**Regular Polygon Exterior Angle Hack:** Sum of ALL exterior angles of ANY convex polygon (regardless of n!) is ALWAYS **360°**. Therefore each exterior angle of a regular n-gon is **[[360°|n]]**, and each interior angle is **180° − [[360°|n]]**!',
          '**Sum of Interior Angles:** For any n-sided polygon, interior angle sum = **(n − 2) × 180°**. Remember instant benchmarks: Triangle = 180°, Quadrilateral = 360°, Pentagon = 540°, Hexagon = 720°, Octagon = 1,080°.',
          '**Number of Diagonals:** An n-sided polygon has **[[n(n − 3)|2]]** diagonals (e.g., Rectangle = 2, Pentagon = 5, Hexagon = 9, Octagon = 20).',
          '**Clock Hand Angle Shortcut:** Angle between hour and minute hand at H:M is **∣30H − 5.5M∣** (take 360° − θ if reflex angle is excluded). At 3:00 → 90°; at 3:30 → ∣90 − 165∣ = 75°!'
        ]
      },
      {
        heading: 'Triangles: Heron’s Formula, Pythagorean Triplets, Similarity & Circles',
        body: 'Triangles form the backbone of 2D geometry. Memorizing key Pythagorean triplets and similarity scaling rules eliminates tedious square roots in MCQ exams.',
        bullets: [
          '**Triangle Inequality Theorem:** Sum of any two sides must be **strictly greater** than the third side, and difference strictly smaller: **∣a − b∣ < c < a + b**. If given sides 3, 4, 8, NO triangle exists!',
          '**Core Pythagorean Triplets (Must Memorize):** **(3, 4, 5)**, **(5, 12, 13)**, **(8, 15, 17)**, **(7, 24, 25)**, **(9, 40, 41)**, and **(20, 21, 29)** — plus ALL positive multiples (e.g., 6, 8, 10; 9, 12, 15; 15, 36, 39)!',
          '**Special Right Triangles:** For **45°–45°–90°**, sides are **1 : 1 : √2**. For **30°–60°–90°**, sides are **1 : √3 : 2**. For an **equilateral triangle** of side a: height h = [[√3|2]]a and Area = [[√3|4]]a^2.',
          '**Heron’s Formula (Scalene Triangle):** Given sides a, b, c, semi-perimeter **s = [[a + b + c|2]]**, Area = **√(s(s − a)(s − b)(s − c))**. Classic exam triangle: (13, 14, 15) → s = 21 → Area = 84!',
          '**Similar Triangles Area Scaling:** If two similar triangles have side ratio a : b, their perimeter/height/median ratio is also **a : b**, while their **Area ratio is a^2 : b^2**! (For 3D similar solids, Volume ratio is a^3 : b^3.)',
          '**Inradius (r) & Circumradius (R):** For ANY triangle, **r = [[Area|s]]** and **R = [[abc|4 × Area]]**. For a right triangle (legs a, b; hypotenuse c): **r = [[a + b − c|2]]** and **R = [[c|2]]**! For equilateral (side a): R = [[a|√3]], r = [[a|2√3]] (always R = 2r).'
        ]
      },
      {
        heading: 'Quadrilaterals, Rectangular Garden Paths & Inscribed Square-Circle',
        body: 'Bangladesh Bank AD written exams repeatedly test rectangular garden path problems (uniform border inside/outside, or crossroads), cost of carpeting/fencing, and square-circle shaded areas. See Fig. BM9.1(a)–(b).',
        diagram: 'fig-bm-geom-mens',
        bullets: [
          '**Rectangle Path Outside (Width w):** For garden L × B with uniform path w **outside**, outer dimensions are (L + 2w) × (B + 2w), so **Path Area = 2w(L + B + 2w)**.',
          '**Rectangle Path Inside (Width w):** With uniform path w **inside**, inner dimensions are (L − 2w) × (B − 2w), so **Path Area = 2w(L + B − 2w)**.',
          '**Two Perpendicular Crossroads:** One road along L and one along B (both width w) overlap in a central w × w square, so **Road Area = w(L + B − w)**. Never double-count the center square!',
          '**Rhombus & Trapezium:** Rhombus (all 4 sides equal, diagonals bisect at 90°): **Area = [[1|2]] d_1 d_2**, side a = [[1|2]]√(d_1^2 + d_2^2). Trapezium (parallel sides a, b; height h): **Area = [[1|2]](a + b)h**.',
          '**Square Diagonal & Inscribed/Circumscribed Circle:** Diagonal of square side a is d = a√2, and **Area = a^2 = [[d^2|2]]**. Inscribed circle has diameter d = a (r = [[a|2]]); circumscribed circle has diameter d = a√2 (R = [[a√2|2]]) — area ratio Outer : Square : Inner = **2π : 4 : π** (or Outer = 2 × Inner)!',
          '**Diagonal Fencing / Minimum Tiles:** Maximum square tile size to pave an L × B floor exactly is **side = HCF(L, B)**; minimum number of tiles = [[L × B|HCF^2]].'
        ]
      },
      {
        heading: 'Circles: Arc, Sector, Segment, Chords, Tangents & Concentric Rings',
        body: 'Circle questions blend central angles, tangents perpendicular to radii, and concentric ring (track/washers) area differences. Always keep π symbolic until the final step unless π = [[22|7]] cancels cleanly with a multiple of 7!',
        bullets: [
          '**Arc Length & Sector Area (Central Angle θ°):** Arc **s = [[θ|360°]] × 2πr** and Sector Area **A_sec = [[θ|360°]] × πr^2 = [[1|2]] × r × s**. Area of minor **Segment** = Sector Area − Triangle Area ([[1|2]] r^2 sin θ).',
          '**Concentric Ring (Circular Track/Path):** Between outer radius R and inner radius r, **Ring Area = π(R^2 − r^2) = π(R + r)(R − r)**. Using difference of squares makes mental calculation instant!',
          '**Wheel Revolutions Shortcut:** Distance covered in N revolutions = **N × 2πr**. So number of revolutions N = [[Total Distance|2πr]] — always convert km/m/cm to the SAME unit first!',
          '**Inscribed Angle & Semicircle Theorems:** Angle at the center is **twice** the angle at the circumference subtended by the same arc. Any angle inscribed in a **semicircle** is always **90°**! Opposite angles of a cyclic quadrilateral sum to **180°**.',
          '**Chord & Perpendicular Bisector:** A perpendicular from the center bisects any chord (length c). By Pythagoras: **r^2 = d^2 + ([[c|2]])^2**, where d is distance of chord from center.',
          '**Tangent Properties:** A tangent is always **perpendicular (90°)** to the radius at the point of contact. Two tangents from an external point P to the same circle have **equal length** (PA = PB).'
        ]
      },
      {
        heading: '3D Mensuration: Solids, Melting/Recasting & % Change in Area/Volume',
        body: '3D problems in Combined Bank SO and IBA exams center on two themes: **Volume Conservation** when melting/recasting solids (Fig. BM9.1c) and **Successive Percentage Change** in dimensions.',
        bullets: [
          '**Cube & Cuboid:** Cube (edge a): Volume = a^3, Total Surface Area (TSA) = 6a^2, Space Diagonal = **a√3**. Cuboid (L × B × H): Volume = LBH, TSA = 2(LB + BH + HL), Lateral (4 walls) = 2H(L + B), Space Diagonal = **√(L^2 + B^2 + H^2)** (longest rod in a room!).',
          '**Right Circular Cylinder:** Volume = **πr^2 h**, Curved Surface Area (CSA) = **2πrh**, TSA = **2πr(r + h)**. Hollow pipe volume = πh(R^2 − r^2).',
          '**Right Circular Cone:** Slant height **l = √(r^2 + h^2)**, Volume = **[[1|3]]πr^2 h** (exactly one-third of a same-base/height cylinder!), CSA = **πrl**, TSA = **πr(l + r)**.',
          '**Sphere & Hemisphere:** Sphere: Volume = **[[4|3]]πr^3**, Surface Area = **4πr^2**. Solid Hemisphere: Volume = **[[2|3]]πr^3**, CSA = 2πr^2, **TSA = 3πr^2** (do NOT forget the flat circular base πr^2!).',
          '**Melting & Recasting Conservation Law:** When a large solid is melted into n identical small solids, **total volume is unchanged** (ignore minor waste unless specified): **n = [[V_big|V_small]]**. Cancel π immediately before multiplying!',
          '**% Change in Area / Volume Shortcut:** If length changes by x% and breadth by y%, 2D Area changes by **(x + y + [[xy|100]])%**. For uniform scaling of ALL dimensions by p%, multiply factor k = 1 + [[p|100]]: Area changes by **(k^2 − 1) × 100%**, Volume changes by **(k^3 − 1) × 100%**!'
        ]
      },
      {
        heading: 'Coordinate Geometry: Distance, Midpoint, Section, Slope & Lines',
        body: 'IBA MBA and newer BB AD exams routinely include 2–3 fast coordinate geometry questions testing line slopes, perpendicularity, collinearity, and area of a triangle given 3 vertices.',
        bullets: [
          '**Distance & Midpoint Formula:** Between A(x_1, y_1) and B(x_2, y_2): Distance **d = √((x_2 − x_1)^2 + (y_2 − y_1)^2)**; Midpoint **M = ([[x_1 + x_2|2]], [[y_1 + y_2|2]])**. Internal section ratio m : n gives ([[mx_2 + nx_1|m + n]], [[my_2 + ny_1|m + n]]).',
          '**Slope (Gradient) m:** **m = [[y_2 − y_1|x_2 − x_1]]**. Horizontal line: m = 0; Vertical line: undefined. Slope-intercept form **y = mx + c** gives slope m and y-intercept c directly.',
          '**Parallel & Perpendicular Lines:** Two lines are **parallel** iff **m_1 = m_2** (and different intercepts). Two non-vertical lines are **perpendicular** iff **m_1 × m_2 = −1** (negative reciprocal!).',
          '**Standard Forms of a Line:** Point-slope: **y − y_1 = m(x − x_1)**. Intercept form: **[[x|a]] + [[y|b]] = 1** (x-intercept = a, y-intercept = b; area of triangle with axes = [[1|2]]∣ab∣!). For general form Ax + By + C = 0, slope m = [[−A|B]].',
          '**Perpendicular Distance from Point to Line:** Distance from (x_0, y_0) to Ax + By + C = 0 is **d = [[∣Ax_0 + By_0 + C∣|√(A^2 + B^2)]]**. Also used for distance between parallel lines: [[∣C_1 − C_2∣|√(A^2 + B^2)]].',
          '**Area of Triangle from 3 Vertices:** Area = **[[1|2]]∣x_1(y_2 − y_3) + x_2(y_3 − y_1) + x_3(y_1 − y_2)∣**. Three points are **collinear** iff this Area = 0 (equivalently, slope AB = slope BC)!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: 2D Plane Figures — Area, Perimeter & Key Shortcuts',
        headers: ['Figure', 'Area Formula', 'Perimeter / Boundary', 'Special Exam Property'],
        rows: [
          ['Rectangle (L × B)', 'L × B', '2(L + B)', 'Diagonal = √(L^2 + B^2)'],
          ['Square (side a, diag d)', 'a^2 = d^2 / 2', '4a', 'Diagonal d = a√2'],
          ['Parallelogram (base b, ht h)', 'b × h', '2(a + b)', 'Opposite angles equal'],
          ['Rhombus (diag d_1, d_2)', '(1/2) · d_1 · d_2', '4a = 2√(d_1^2 + d_2^2)', 'Diagonals bisect at 90°'],
          ['Trapezium (parallel a, b)', '(1/2)(a + b) · h', 'Sum of all 4 sides', 'Median = (a + b) / 2'],
          ['Equilateral Triangle (a)', '(√3 / 4) · a^2', '3a', 'Height = (√3 / 2)a'],
          ['Scalene Triangle (a, b, c)', '√[s(s−a)(s−b)(s−c)]', 'a + b + c  (s = P/2)', 'r = Area/s, R = abc/(4·Area)'],
          ['Circle (radius r)', 'πr^2', '2πr', 'Arc = (θ/360)2πr'],
          ['Concentric Ring (R, r)', 'π(R^2 − r^2)', '2π(R + r)', 'Factor as π(R+r)(R−r)']
        ]
      },
      {
        title: 'Table 9.2: 3D Solids — Volume, Curved/Lateral Area & Total Surface Area',
        headers: ['3D Solid', 'Volume', 'Lateral / Curved SA', 'Total Surface Area (TSA)'],
        rows: [
          ['Cube (edge a)', 'a^3', '4a^2', '6a^2'],
          ['Cuboid (L × B × H)', 'L · B · H', '2H(L + B)  (4 walls)', '2(LB + BH + HL)'],
          ['Right Cylinder (r, h)', 'πr^2 h', '2πrh', '2πr(r + h)'],
          ['Hollow Cylinder (R, r, h)', 'π(R^2 − r^2)h', '2π(R + r)h', '2π(R+r)(h + R − r)'],
          ['Right Cone (r, h, l)', '(1/3)πr^2 h', 'πrl   (l = √(r^2+h^2))', 'πr(l + r)'],
          ['Sphere (radius r)', '(4/3)πr^3', '4πr^2', '4πr^2'],
          ['Solid Hemisphere (r)', '(2/3)πr^3', '2πr^2', '3πr^2  (includes flat base!)'],
          ['Hollow Sphere Shell (R, r)', '(4/3)π(R^3 − r^3)', '—', 'Outer: 4πR^2, Inner: 4πr^2']
        ]
      },
      {
        title: 'Table 9.3: Must-Memorize Polygon & Pythagorean Quick Reference',
        headers: ['Polygon / Concept', 'Sides (n)', 'Interior Angle Sum', 'Each Regular Int / Ext', 'Diagonals n(n−3)/2'],
        rows: [
          ['Triangle', '3', '180°', '60° / 120°', '0'],
          ['Quadrilateral', '4', '360°', '90° / 90°', '2'],
          ['Pentagon', '5', '540°', '108° / 72°', '5'],
          ['Hexagon', '6', '720°', '120° / 60°', '9'],
          ['Heptagon', '7', '900°', '128.57° / 51.43°', '14'],
          ['Octagon', '8', '1,080°', '135° / 45°', '20'],
          ['Nonagon', '9', '1,260°', '140° / 40°', '27'],
          ['Decagon', '10', '1,440°', '144° / 36°', '35'],
          ['Dodecagon', '12', '1,800°', '150° / 30°', '54']
        ]
      }
    ],
    formulas: [
      {
        name: 'Regular Polygon Interior, Exterior & Diagonals',
        eq: 'Int Sum = (n − 2)180°,   Ext_reg = [[360°|n]],   Diagonals = [[n(n − 3)|2]]',
        note: 'Exterior angles of any convex polygon always sum to 360°.'
      },
      {
        name: 'Heron’s Formula, Inradius & Circumradius',
        eq: 'A = √(s(s − a)(s − b)(s − c)),   r = [[A|s]],   R = [[abc|4A]]',
        note: 'Semi-perimeter s = (a + b + c)/2; for right triangles r = (a + b − c)/2 and R = c/2.'
      },
      {
        name: 'Equilateral Triangle Height & Area',
        eq: 'h = [[√3|2]]a,   A = [[√3|4]]a^2,   R = [[a|√3]],   r = [[a|2√3]]',
        note: 'Regular hexagon area = 6 × (√3/4)a^2 = (3√3/2)a^2.'
      },
      {
        name: 'Uniform Rectangular Garden Path & Crossroads',
        eq: 'A_out = 2w(L + B + 2w),   A_in = 2w(L + B − 2w),   A_cross = w(L + B − w)',
        note: 'Use (+) for path outside, (−) for path inside, and subtract w^2 overlap for crossroads.'
      },
      {
        name: 'Circle Arc Length, Sector Area & Concentric Ring',
        eq: 's = [[θ|360°]]2πr,   A_sec = [[θ|360°]]πr^2 = [[rs|2]],   A_ring = π(R^2 − r^2)',
        note: 'Segment Area = A_sec − (1/2)r^2 sin θ.'
      },
      {
        name: 'Cylinder, Cone & Sphere Volume Triad',
        eq: 'V_cyl = πr^2 h,   V_cone = [[1|3]]πr^2 h,   V_sphere = [[4|3]]πr^3',
        note: 'For same base radius r and height h = 2r: Cone : Hemisphere : Cylinder = 1 : 2 : 3!'
      },
      {
        name: 'Melting & Recasting Conservation Law',
        eq: 'n = [[V_original|V_single new]]   (total metal volume conserved)',
        note: 'Always cancel π and convert all radii/heights to the same unit (cm or m) first.'
      },
      {
        name: 'Successive % Change in 2D Area / Uniform Scaling',
        eq: 'ΔA% = x + y + [[xy|100]],   Uniform k = 1 + [[p|100]] ⇒ ΔV% = (k^3 − 1) × 100%',
        note: 'For a cube/sphere, 10% radius/edge rise raises Area by 21% and Volume by 33.1%!'
      },
      {
        name: 'Coordinate Distance, Midpoint & Line Slope',
        eq: 'd = √((x_2 − x_1)^2 + (y_2 − y_1)^2),   M = ([[x_1 + x_2|2]], [[y_1 + y_2|2]]),   m = [[y_2 − y_1|x_2 − x_1]]',
        note: 'Parallel: m_1 = m_2; Perpendicular: m_1 × m_2 = −1.'
      },
      {
        name: 'Point-to-Line Distance & Triangle Area (Vertices)',
        eq: 'd = [[∣Ax_0 + By_0 + C∣|√(A^2 + B^2)]],   A = [[1|2]]∣x_1(y_2 − y_3) + x_2(y_3 − y_1) + x_3(y_1 − y_2)∣',
        note: 'Area = 0 confirms three points are collinear.'
      }
    ],
    workedExamples: [
      {
        title: 'Rectangular Garden with Uniform Outer Path & Paving Cost',
        problem: 'A rectangular garden is `30 m` long and `20 m` wide. A uniform gravel path of width `2 m` is constructed ALL AROUND the outside of the garden. Find the area of the path and the total cost of paving it at `Tk. 250` per square meter.',
        steps: `Given Data:
L = 30 m,   B = 20 m,   path width w = 2 m,   rate = Tk. 250 / m^2

Formula:
Outer Path Area = 2w(L + B + 2w)

Step 1 (Verify via Outer Minus Inner Rectangle):
Outer length = 30 + 2(2) = 34 m
Outer width  = 20 + 2(2) = 24 m
Outer Area = 34 × 24 = 816 m^2
Garden Area = 30 × 20 = 600 m^2
Path Area = 816 − 600 = ==216 m^2==

Step 2 (Shortcut Check):
2w(L + B + 2w) = 4 × (30 + 20 + 4) = 4 × 54 = 216 m^2 ✓

Step 3 (Total Paving Cost):
Cost = 216 × 250 = ==Tk. 54,000==

Answer: Path Area = ==216 m^2==; Total Paving Cost = ==Tk. 54,000==`,
        shortcut: 'Multiply 216 × 250 instantly as (216/4) × 1,000 = 54 × 1,000 = Tk. 54,000!'
      },
      {
        title: 'Heron’s Formula, Inradius (r) & Circumradius (R) of a Triangle',
        problem: 'The sides of a triangular plot are `13 cm`, `14 cm`, and `15 cm`. Compute its exact area, inradius `r`, and circumradius `R`.',
        steps: `Given Data:
a = 13 cm,   b = 14 cm,   c = 15 cm

Formula:
s = [[a + b + c|2]],   A = √(s(s − a)(s − b)(s − c)),   r = [[A|s]],   R = [[abc|4A]]

Step 1 (Semi-Perimeter & Area):
s = [[13 + 14 + 15|2]] = [[42|2]] = 21 cm
s − a = 8,   s − b = 7,   s − c = 6
A = √(21 × 8 × 7 × 6) = √(7,056) = ==84 cm^2==

Step 2 (Inradius r):
r = [[84|21]] = ==4 cm==

Step 3 (Circumradius R):
R = [[13 × 14 × 15|4 × 84]] = [[2,730|336]] = [[65|8]] = ==8.125 cm==

Answer: Area = ==84 cm^2==,  Inradius = ==4 cm==,  Circumradius = ==8.125 cm==`,
        shortcut: 'Factor inside the square root instead of multiplying to 7,056: (3×7)×(8)×(7)×(2×3) = 3^2 × 7^2 × 4^2 ⇒ 3 × 7 × 4 = 84!'
      },
      {
        title: 'Circle Arc Length, Sector Area & Minor Segment Area',
        problem: 'A circular lawn has radius 14 cm. A sector subtends a central angle of 90° at the center. Using π = [[22|7]], find the arc length, sector area, and area of the corresponding minor segment.',
        steps: `Given Data:
r = 14 cm,   θ = 90°,   π = [[22|7]]

Formula:
s = [[θ|360°]] × 2πr,   A_sec = [[θ|360°]] × πr^2,   A_seg = A_sec − [[1|2]]r^2 sin θ

Step 1 (Arc Length):
s = [[90|360]] × 2 × [[22|7]] × 14 = [[1|4]] × 88 = ==22 cm==

Step 2 (Sector Area):
A_sec = [[1|4]] × [[22|7]] × 14 × 14 = [[1|4]] × 616 = ==154 cm^2==

Step 3 (Minor Segment Area):
Triangle Area = [[1|2]] × 14 × 14 × sin 90° = 98 cm^2
A_seg = 154 − 98 = ==56 cm^2==

Answer: Arc = ==22 cm==,  Sector Area = ==154 cm^2==,  Minor Segment Area = ==56 cm^2==`,
        shortcut: 'For θ = 90° and π = 22/7, segment area simplifies instantly to (2/7)r^2 = (2/7) × 196 = 56 cm^2!'
      },
      {
        title: '3D Melting & Recasting: Sphere into Identical Right Cones',
        problem: 'A solid metallic sphere of radius `6 cm` is melted and recast into identical small solid cones, each of base radius `2 cm` and height `3 cm`. Assuming no wastage, how many cones are formed?',
        steps: `Given Data:
Sphere: R = 6 cm
Each Cone: r = 2 cm,   h = 3 cm

Formula:
V_sphere = [[4|3]]πR^3,   V_cone = [[1|3]]πr^2 h,   n = [[V_sphere|V_cone]]

Step 1 (Compute Volumes Keeping π Symbolic):
V_sphere = [[4|3]] × π × 6^3 = [[4|3]] × π × 216 = 288π cm^3
V_cone = [[1|3]] × π × 2^2 × 3 = 4π cm^3

Step 2 (Divide to Find Count n):
n = [[288π|4π]] = ==72 cones==

Answer: ==72 identical cones==`,
        shortcut: 'Cancel (1/3)π immediately! Just compute n = (4 × 6^3) / (2^2 × 3) = (4 × 216) / 12 = 72.'
      },
      {
        title: 'Coordinate Geometry: Distance, Midpoint & Perpendicular Bisector',
        problem: 'Given two points `A(2, 3)` and `B(8, 11)`, find (a) the distance AB, (b) midpoint M, (c) slope of AB, and (d) the equation of the perpendicular bisector of segment AB.',
        steps: `Given Data:
A(x_1, y_1) = (2, 3),   B(x_2, y_2) = (8, 11)

Step 1 (Distance AB):
d = √((8 − 2)^2 + (11 − 3)^2) = √(6^2 + 8^2) = √(36 + 64) = ==10 units==

Step 2 (Midpoint M):
M = ([[2 + 8|2]], [[3 + 11|2]]) = ==(5, 7)==

Step 3 (Slope of AB & Perpendicular Slope):
m_AB = [[11 − 3|8 − 2]] = [[8|6]] = ==[[4|3]]==
Since m_AB × m_⊥ = −1, perpendicular slope m_⊥ = ==−[[3|4]]==

Step 4 (Equation of Perpendicular Bisector through M(5, 7)):
y − 7 = −[[3|4]](x − 5)
4(y − 7) = −3(x − 5)
4y − 28 = −3x + 15
==3x + 4y = 43==

Check M(5, 7): 3(5) + 4(7) = 15 + 28 = 43 ✓
Answer: (a) ==10==,  (b) ==(5, 7)==,  (c) ==[[4|3]]==,  (d) ==3x + 4y = 43==`,
        shortcut: 'Spot the (6, 8, 10) Pythagorean triplet immediately from Δx = 6 and Δy = 8! Swap coeffs & flip middle sign for perpendicular line.'
      }
    ],
    setterTraps: [
      'Solid Hemisphere TSA Trap: Curved Surface Area is 2πr^2, NOT TSA! Adding the flat circular base gives Total Surface Area = 3πr^2.',
      'Area vs Side Scaling Trap: If a triangle’s sides DOUBLE (2×), its area becomes 4× (NOT 2×!), and a cube’s volume becomes 8×!',
      'Unit Mismatch Trap: Mixing cm and m (e.g., wheel radius 35 cm covering 11 km) ruins answers instantly — convert everything to ONE unit first (11 km = 11,000 m = 1,100,000 cm).',
      'Crossroads Overlap Trap: Two perpendicular paths of width w across L × B cover w(L + B − w), NOT w(L + B) — subtract the shared center square w^2!',
      'Diameter vs Radius Trap: Exam questions frequently give the DIAMETER (e.g., "circular tank of diameter 14 m") — halve it to r = 7 m BEFORE substituting into πr^2!',
      'বাংলা সতর্কতা — "Length +20%, Breadth −20%" হলে আয়তন অপরিবর্তিত থাকে না! বরং (20 − 20 − 400/100)% = −4% (৪% কমে যায়)!'
    ],
    uncommonFramework: `BB AD / Combined Bank SO / IBA — Chapter 9 Geometry & Mensuration Written Attack Framework:
1. Draw & Label a Quick Neat Sketch: Mark L, B, w, r, h, and right angles cleanly on your answer sheet — prevents inside vs outside path mistakes!
2. Standardize Units Immediately: Convert all lengths to the same unit (meters or centimeters) on Line 1 before any multiplication.
3. Keep π Symbolic Until Cancellation: Cancel π on both sides in melting/recasting ratios; substitute π = 22/7 only when a factor of 7 appears!
4. State Formula First & Double-Check Asked Quantity: Verify whether the prompt asks for TSA vs CSA, Diameter vs Radius, Path Area vs Total Outer Area, or Total Cost.`,
    mcqs: [
      {
        q: 'What is the measure of each interior angle of a regular octagon (8 sides)?',
        options: ['135°', '140°', '144°', '150°'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Each exterior angle = [[360°|8]] = 45°. Therefore each interior angle = 180° − 45° = ==135°==.'
      },
      {
        q: 'How many diagonals does a regular hexagon (6 sides) have?',
        options: ['4', '5', '6', '9'],
        ans: 3,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'Diagonals = [[n(n − 3)|2]] = [[6 × 3|2]] = ==9==.'
      },
      {
        q: 'Which of the following triplets CANNOT form the sides of a triangle?',
        options: ['5, 12, 13', '7, 9, 15', '4, 5, 10', '8, 15, 17'],
        ans: 2,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'Triangle inequality requires sum of two shorter sides > longest side. For 4, 5, 10: 4 + 5 = 9 < 10 ⇒ ==impossible!=='
      },
      {
        q: 'What is the area of an equilateral triangle with side length 8 cm?',
        options: ['16√3 cm^2', '24√3 cm^2', '32√3 cm^2', '64√3 cm^2'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Area = [[√3|4]]a^2 = [[√3|4]] × 64 = ==16√3 cm^2==.'
      },
      {
        q: 'Two similar triangles have corresponding sides in the ratio 3 : 5. What is the ratio of their areas?',
        options: ['3 : 5', '6 : 10', '8 : 20', '9 : 25'],
        ans: 3,
        tag: 'Combined Bank',
        examTag: 'Combined Bank',
        exp: 'For similar 2D figures, Area ratio = (side ratio)^2 = 3^2 : 5^2 = ==9 : 25==.'
      },
      {
        q: 'A right-angled triangle has legs 6 cm and 8 cm. What is its inradius r?',
        options: ['2 cm', '2.5 cm', '3 cm', '4 cm'],
        ans: 0,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Hypotenuse c = 10 cm (6-8-10 triplet). Right triangle inradius r = [[a + b − c|2]] = [[6 + 8 − 10|2]] = ==2 cm==.'
      },
      {
        q: 'A rectangular room is 12 m long and 8 m wide. Two perpendicular paths each 2 m wide run through the middle parallel to its sides. What is the total area of the paths?',
        options: ['32 m^2', '36 m^2', '40 m^2', '44 m^2'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Crossroads Area = w(L + B − w) = 2 × (12 + 8 − 2) = 2 × 18 = ==36 m^2==.'
      },
      {
        q: 'The diagonals of a rhombus measure 16 cm and 12 cm. What is the perimeter of the rhombus?',
        options: ['28 cm', '40 cm', '48 cm', '56 cm'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Half-diagonals are 8 cm and 6 cm meeting at 90°. Side a = √(8^2 + 6^2) = 10 cm. Perimeter = 4 × 10 = ==40 cm==.'
      },
      {
        q: 'What is the area of a trapezium whose parallel sides are 14 cm and 22 cm and perpendicular height is 10 cm?',
        options: ['140 cm^2', '160 cm^2', '180 cm^2', '220 cm^2'],
        ans: 2,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'Area = [[1|2]](a + b)h = [[1|2]](14 + 22)(10) = 18 × 10 = ==180 cm^2==.'
      },
      {
        q: 'If the length of a rectangle increases by 20% and its width decreases by 20%, what is the net change in its area?',
        options: ['No change', '4% increase', '4% decrease', '2% decrease'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Net % change = x + y + [[xy|100]] = 20 − 20 + [[20 × (−20)|100]] = −4% ⇒ ==4% decrease==.'
      },
      {
        q: 'A circle is inscribed inside a square of side 14 cm. What is the area of the circle? (Use π = 22/7)',
        options: ['154 cm^2', '176 cm^2', '196 cm^2', '616 cm^2'],
        ans: 0,
        tag: 'Combined Bank',
        examTag: 'Combined Bank',
        exp: 'Inscribed circle diameter = side = 14 cm ⇒ r = 7 cm. Area = [[22|7]] × 7 × 7 = ==154 cm^2==.'
      },
      {
        q: 'A circular wheel has a radius of 35 cm. How many complete revolutions will it make to travel 220 meters? (Use π = 22/7)',
        options: ['50', '100', '150', '200'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Circumference = 2 × [[22|7]] × 35 = 220 cm = 2.2 m. Revolutions = [[220|2.2]] = ==100==.'
      },
      {
        q: 'What is the area of a concentric circular ring between an outer radius of 10 cm and an inner radius of 6 cm?',
        options: ['16π cm^2', '32π cm^2', '48π cm^2', '64π cm^2'],
        ans: 3,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Ring Area = π(R^2 − r^2) = π(100 − 36) = ==64π cm^2== (fast check: π(10+6)(10−6) = 64π).'
      },
      {
        q: 'What is the length of the longest straight rod that can fit inside a rectangular box measuring 12 m × 4 m × 3 m?',
        options: ['12 m', '13 m', '14 m', '15 m'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Space diagonal = √(12^2 + 4^2 + 3^2) = √(144 + 16 + 9) = √169 = ==13 m==.'
      },
      {
        q: 'What is the Total Surface Area (TSA) of a solid hemisphere of radius 7 cm? (Use π = 22/7)',
        options: ['308 cm^2', '462 cm^2', '616 cm^2', '924 cm^2'],
        ans: 1,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'Solid hemisphere TSA = 3πr^2 = 3 × [[22|7]] × 49 = 3 × 154 = ==462 cm^2== (do NOT use 2πr^2!).'
      },
      {
        q: 'A solid cone and a cylinder have the same base radius and the same height. If the cylinder’s volume is 90 cm^3, what is the cone’s volume?',
        options: ['15 cm^3', '30 cm^3', '45 cm^3', '60 cm^3'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'V_cone = [[1|3]] V_cylinder = [[90|3]] = ==30 cm^3==.'
      },
      {
        q: 'If the radius of a sphere increases by 10%, by what percentage does its volume increase?',
        options: ['10%', '21%', '30%', '33.1%'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Scale factor k = 1.10 ⇒ k^3 = 1.10^3 = 1.331 ⇒ volume increases by (1.331 − 1) × 100% = ==33.1%==.'
      },
      {
        q: 'How many small cubes of edge 2 cm can be cut from a large solid cube of edge 8 cm?',
        options: ['64', '96', '128', '256'],
        ans: 0,
        tag: 'Combined Bank',
        examTag: 'Combined Bank',
        exp: 'n = [[8^3|2^3]] = ([[8|2]])^3 = 4^3 = ==64 cubes==.'
      },
      {
        q: 'A line passes through (1, 2) and is perpendicular to the line y = 2x + 5. What is its slope?',
        options: ['2', '−2', '1/2', '−1/2'],
        ans: 3,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'Given slope m_1 = 2. For perpendicular lines, m_1 × m_2 = −1 ⇒ m_2 = ==−[[1|2]]==.'
      },
      {
        q: 'What is the perpendicular distance from the point (3, 4) to the line 3x + 4y − 5 = 0?',
        options: ['2 units', '3 units', '4 units', '5 units'],
        ans: 2,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'd = [[∣3(3) + 4(4) − 5∣|√(3^2 + 4^2)]] = [[∣9 + 16 − 5∣|5]] = [[20|5]] = ==4 units==.'
      }
    ],
    written: [
      {
        q: 'A rectangular park measuring 50 m by 30 m has a uniform concrete walkway of width 3 m constructed INSIDE along all four sides, and the remaining inner grassy lawn is watered at Tk. 15 per m^2. Find (a) the area of the inner lawn, (b) the area of the concrete walkway, (c) the cost of paving the walkway at Tk. 400 per m^2, and (d) the total cost of paving plus watering.',
        marks: '10 Marks • BB AD Written',
        framework: '1) Inner dimensions = L−2w, B−2w -> 2) Inner lawn area -> 3) Walkway = Total − Inner -> 4) Sum paving & watering costs.',
        modelAnswer: `Given Data:
Outer park: L = 50 m,  B = 30 m,  Inner path width w = 3 m

Step 1 (Total Park Area & Inner Lawn Area):
Total park area = 50 × 30 = 1,500 m^2
Inner lawn length = 50 − 2(3) = 44 m
Inner lawn width  = 30 − 2(3) = 24 m
(a) Inner lawn area = 44 × 24 = ==1,056 m^2==

Step 2 (Walkway Area):
(b) Walkway area = 1,500 − 1,056 = ==444 m^2==
(Check formula: 2w(L + B − 2w) = 6 × (50 + 30 − 6) = 6 × 74 = 444 m^2 ✓)

Step 3 (Individual & Total Costs):
(c) Paving cost = 444 × Tk. 400 = ==Tk. 177,600==
Watering cost = 1,056 × Tk. 15 = Tk. 15,840
(d) Total cost = 177,600 + 15,840 = ==Tk. 193,440==

Final Answer: (a) ==1,056 m^2==,  (b) ==444 m^2==,  (c) ==Tk. 177,600==,  (d) ==Tk. 193,440==.`
      },
      {
        q: 'A solid cylindrical iron pillar has a base radius of 7 cm and a height of 20 cm. It is melted down completely and recast into a number of solid spherical balls, each of diameter 7 cm. Find (a) the volume of the cylinder, (b) the number of complete balls formed (with leftover volume), and (c) the total surface area of all complete balls combined. (Use π = 22/7)',
        marks: '10 Marks • Combined Bank SO Written',
        framework: '1) Convert diameter to radius -> 2) Compute V_cyl & V_ball -> 3) Divide V_cyl / V_ball -> 4) Compute leftover volume & combined TSA.',
        modelAnswer: `Given Data:
Cylinder: R = 7 cm,   h = 20 cm
Sphere ball: diameter = 7 cm ⇒ r = [[7|2]] = 3.5 cm,   π = [[22|7]]

Step 1 (Volume of Cylinder):
V_cyl = πR^2 h = [[22|7]] × 7 × 7 × 20 = 22 × 140 = ==3,080 cm^3==

Step 2 (Volume of One Sphere & Count n):
V_ball = [[4|3]]πr^3 = [[4|3]] × [[22|7]] × [[7|2]] × [[7|2]] × [[7|2]] = [[539|3]] cm^3
n = [[3,080|539/3]] = [[9,240|539]] = [[120|7]] ≈ 17.14
⇒ ==17 complete spherical balls==
Leftover volume = 3,080 − 17 × [[539|3]] = [[9,240 − 9,163|3]] = [[77|3]] ≈ ==25.67 cm^3==

Step 3 (Combined Total Surface Area of 17 Complete Balls):
Surface area of 1 ball = 4πr^2 = 4 × [[22|7]] × [[7|2]] × [[7|2]] = 154 cm^2
Combined TSA = 17 × 154 = ==2,618 cm^2==

Final Answer: (a) ==3,080 cm^3==,  (b) ==17 complete balls== (leftover [[77|3]] ≈ 25.67 cm^3),  (c) ==2,618 cm^2==.`
      },
      {
        q: 'A circular running track surrounds a circular park whose circumference is 264 m. If the track is uniformly 7 m wide everywhere, calculate (a) the inner and outer radii, (b) the area of the running track, and (c) the cost of leveling the track at Tk. 50 per m^2. (Use π = 22/7)',
        marks: '10 Marks • Private Bank MTO / BIBM',
        framework: '1) Use 2πr = 264 to find r -> 2) Outer R = r + 7 -> 3) Ring area π(R^2 − r^2) = π(R+r)(R−r) -> 4) Multiply by rate.',
        modelAnswer: `Given Data:
Inner circumference = 264 m,   track width w = 7 m,   rate = Tk. 50 / m^2,   π = [[22|7]]

Step 1 (Find Inner Radius r & Outer Radius R):
2 × [[22|7]] × r = 264
[[44|7]]r = 264  ⇒  r = [[264 × 7|44]] = 6 × 7 = 42 m
Outer radius R = 42 + 7 = 49 m
(a) ==r = 42 m,  R = 49 m==

Step 2 (Area of the Running Track):
A_track = π(R^2 − r^2) = π(R + r)(R − r)
= [[22|7]] × (49 + 42) × (49 − 42)
= [[22|7]] × 91 × 7
= 22 × 91 = ==2,002 m^2==

Step 3 (Cost of Leveling):
(c) Cost = 2,002 × 50 = ==Tk. 100,100==

Final Answer: (a) ==r = 42 m, R = 49 m==,  (b) ==2,002 m^2==,  (c) ==Tk. 100,100==.`
      },
      {
        q: 'In the coordinate plane, three vertices of a triangle are A(1, 2), B(5, 2), and C(5, 5). Verify that ΔABC is right-angled, calculate its area, find its perimeter, and determine the coordinates of the circumcenter and exact length of the circumradius.',
        marks: '10 Marks • IBA / BB AD Written',
        framework: '1) Compute side lengths AB, BC, AC -> 2) Verify Pythagoras -> 3) Area & Perimeter -> 4) Circumcenter = midpoint of hypotenuse.',
        modelAnswer: `Given Data:
A(1, 2),   B(5, 2),   C(5, 5)

Step 1 (Compute Three Side Lengths):
AB = √((5 − 1)^2 + (2 − 2)^2) = √16 = 4 units
BC = √((5 − 5)^2 + (5 − 2)^2) = √9 = 3 units
AC = √((5 − 1)^2 + (5 − 2)^2) = √(16 + 9) = √25 = 5 units

Step 2 (Verify Right-Angled Property):
AB^2 + BC^2 = 4^2 + 3^2 = 16 + 9 = 25 = AC^2 ✓
Hence ΔABC is right-angled at ==B(5, 2)== with hypotenuse AC.

Step 3 (Area & Perimeter):
Area = [[1|2]] × AB × BC = [[1|2]] × 4 × 3 = ==6 sq. units==
Perimeter = 4 + 3 + 5 = ==12 units==

Step 4 (Circumcenter & Circumradius):
For any right triangle, the circumcenter is the midpoint of the hypotenuse AC:
Circumcenter M = ([[1 + 5|2]], [[2 + 5|2]]) = ==(3, 3.5)==
Circumradius R = [[AC|2]] = [[5|2]] = ==2.5 units==

Final Answer: Right-angled at B; Area = ==6 sq. units==, Perimeter = ==12 units==, Circumcenter = ==(3, 3.5)==, R = ==2.5 units==.`
      }
    ]
  },
  // =========================================================================
  // CHAPTER 10: Counting, Probability, Data Interpretation & Written Math Vault
  // =========================================================================
  {
    id: 'bm-ch10-counting-prob-di-written-vault',
    title: 'Chapter 10: Counting, Probability, Data Interpretation & BB AD Written Vault',
    textbook: 'R.S. Aggarwal (Ch. 30, 31, 36–39) • GMAT Quant & DI Guide • BB AD / Combined Bank SO / BIBM',
    basicsBn: 'ব্যাংক ও আইবিএ (IBA) পরীক্ষার চূড়ান্ত ও সবচেয়ে হাই-ইল্ড অধ্যায় হলো বিন্যাস-সমাবেশ (Permutations & Combinations), সম্ভাব্যতা (Probability), ডেটা ইন্টারপ্রিটেশন (Data Interpretation — Table, Pie 360° ↔ 100%, Bar/Line, YoY Growth %, CAGR) এবং Bangladesh Bank AD / Combined Bank 60–70 নম্বরের লিখিত গণিত কৌশল ভল্ট! এই অধ্যায়ে প্রতিটি সূত্র, ভেনচিত্র/সমাবেশের পার্থক্য, "At Least One" শর্টকাট, তাস-ছক্কা-বল সম্ভাব্যতা এবং লিখিত পরীক্ষায় পুরো নম্বর পাওয়ার ধাপে ধাপে উপস্থাপনা কৌশল সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Fundamental Counting Principle, Permutations & Word Arrangements',
        body: 'Counting errors happen when candidates confuse **AND (multiply)** with **OR (add)**, or confuse **arranging (order matters)** with **selecting (order does not matter)**. Master the word-arrangement template first — it appears almost every year!',
        bullets: [
          '**Multiplication (AND) vs Addition (OR):** If Task A has m ways **AND** Task B has n ways, total ways = **m × n**. If Task A has m ways **OR** mutually exclusive Task B has n ways, total ways = **m + n**.',
          '**Factorials to Memorize:** 0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5,040, 8! = 40,320. Instant knowledge of factorials saves precious exam seconds.',
          '**Permutations (Order MATTERS):** Arranging r distinct objects from n distinct objects gives **ⁿPᵣ = [[n!|(n − r)!]]**. When arranging ALL n objects: n! ways. Watch for digit-forming rules (e.g., 0 CANNOT sit in the leading position; even numbers restrict the last digit).',
          '**Words with Repeated Letters:** For a word of n letters where letters repeat p, q, r times, distinct arrangements = **[[n!|p! · q! · r!]]**. Example: `APPLE` (5 letters, P twice) = [[5!|2!]] = 60.',
          '**Vowels ALWAYS Together (Super-Letter Block):** Tie all v vowels into **1 super-letter**. Arrange (consonants + 1 block) = (n − v + 1)! ways, then multiply by internal arrangements of the v vowels (**v!**). Divide by duplicate factorials as needed.',
          '**Vowels NEVER Together (Complementary / Gap Method):** For 2 vowels, ALWAYS use **Total − Together**! For 3+ vowels where NO two vowels may be adjacent, place all c consonants first (c! ways), leaving **(c + 1) gaps**, then place v vowels in **^(c+1)P_v** ways!'
        ]
      },
      {
        heading: 'Combinations, Circular Arrangements, Handshakes & Committees',
        body: 'Whenever changing the order of chosen items creates the SAME group (a team, committee, lottery ticket, or handshake), order does NOT matter — use **Combinations ⁿCᵣ**. Compare ⁿPᵣ, ⁿCᵣ, and 2-set Venn diagram logic in Fig. GM10.1.',
        diagram: 'fig-math-venn-prob',
        bullets: [
          '**Combination Formula & Symmetry Shortcut:** **ⁿCᵣ = [[n!|r!(n − r)!]] = [[ⁿPᵣ|r!]]**. Always exploit symmetry **ⁿCᵣ = ⁿC_(n−r)** (e.g., ¹⁰C₈ = ¹⁰C₂ = [[10 × 9|2]] = 45)! Also ⁿC₀ = ⁿCₙ = 1 and ⁿC₁ = n.',
          '**Circular Permutations:** Arranging n distinct people around a round table has **(n − 1)!** ways (one seat fixed to remove rotation duplicates). For a **necklace / garland** where flipping gives the same arrangement, divide by 2: **[[(n − 1)!|2]]**.',
          '**Handshakes, Matches & Polygons:** Total handshakes or single round-robin league matches among n participants = **ⁿC₂ = [[n(n − 1)|2]]**. Double round-robin (home & away) = n(n − 1). Number of straight lines from n points (no 3 collinear) = ⁿC₂; triangles = ⁿC₃.',
          '**Committees with "At Least" / "At Most":** Break into disjoint valid cases and **ADD** them — OR compute **Total − Invalid Cases** whenever invalid cases are fewer! (e.g., "at least 1 woman" = Total − All Men).',
          '**Particular Person Always Included / Excluded:** From n candidates choosing r: if 1 specific person is **always included**, choose remaining (r − 1) from (n − 1) → **^(n−1)C_(r−1)**. If **always excluded**, choose r from (n − 1) → **^(n−1)C_r**.',
          '**Total Non-Empty Subsets / Selections:** From n distinct items, total ways to choose 1 or more = **2^n − 1** (each item is either taken or skipped, minus the empty choice).'
        ]
      },
      {
        heading: 'Probability: Classical, "At Least One", Replacement & Conditional',
        body: 'Bank exam probability combines counting with fractions strictly bounded in **[0, 1]**. For multi-step draws ("with" vs "without" replacement), verify whether the denominator shrinks by 1 on each subsequent draw!',
        bullets: [
          '**Classical Definition & Complement Rule:** **P(E) = [[Favorable Outcomes|Total Equally Likely Outcomes]]**. Always satisfy 0 ≤ P(E) ≤ 1 and **P(not E) = 1 − P(E)**. The single fastest Bank MCQ hack is **P(at least one) = 1 − P(none)**!',
          '**Union & Mutually Exclusive Events:** **P(A ∪ B) = P(A) + P(B) − P(A ∩ B)**. If A and B cannot happen together (mutually exclusive), P(A ∩ B) = 0. If independent, **P(A ∩ B) = P(A) × P(B)**.',
          '**Coins & Dice Benchmarks:** n fair coins give **2^n** outcomes (2 coins: 4; 3 coins: 8). Two fair dice give **36** outcomes; sums follow the symmetric pyramid **1–2–3–4–5–6–5–4–3–2–1** for sums 2 through 12 (most common sum is **7** with probability [[6|36]] = [[1|6]]!).',
          '**Standard 52-Card Deck Quick Facts:** 4 suits (13 each: Spades & Clubs = **26 Black**; Hearts & Diamonds = **26 Red**). **12 Face Cards** (4 J, 4 Q, 4 K) + 4 Aces (non-face in standard bank problems unless stated otherwise) + 36 number cards (2–10).',
          '**With vs Without Replacement:** Drawing 2 balls **with replacement** keeps denominator n × n (independent). Drawing **without replacement** shrinks denominator to n × (n − 1) — equivalent to **ⁿC₂** in the denominator! Remember to multiply by **2!** if order of distinct colors (e.g., "one red and one blue") is NOT fixed.',
          '**Conditional Probability & Odds:** Probability of A given B occurred is **P(A ∣ B) = [[P(A ∩ B)|P(B)]]** (shrink the sample space to event B ONLY!). **Odds in favor** = a : b means P(E) = [[a|a + b]]; **Odds against** = b : a means P(not E) = [[b|a + b]].'
        ]
      },
      {
        heading: 'Data Interpretation (DI): Tables, Pie Charts, YoY Growth % & CAGR',
        body: 'Data Interpretation carries 10–20 marks in IBA and private bank MTO exams, and is increasingly appearing in combined bank exams. Speed comes from approximation, pie-angle shortcuts, and recognizing base values cleanly. See Fig. BM10.1(a).',
        diagram: 'fig-bm-prob-di',
        bullets: [
          '**Pie Chart Master Conversion (360° ↔ 100%):** **1% = 3.6°** and **1° = [[5|18]]%**. Memorize instant anchors: 5% = 18°, 10% = 36°, 12.5% = 45°, 20% = 72°, 25% = 90°, 33.33% = 120°, 50% = 180°!',
          '**Pie Percentage Ratio Hack:** When comparing two slices of the **SAME pie chart**, NEVER convert either slice to Tk. or absolute value — take the ratio of their percentages or central angles directly!',
          '**YoY (Year-on-Year) Growth % & % Difference:** **YoY Growth % = [[New − Old|Old]] × 100%**. Always divide by the **OLD / BASE** value (the value after the words "than", "of", or "from") — never by the New value!',
          '**Percentage Change vs Percentage Point Change:** Rising from 10% to 15% is a **+5 percentage point** jump, NOT a +5% jump! The actual **percentage increase** is [[15 − 10|10]] × 100% = **+50%** — a favorite IBA/BB AD DI trap!',
          '**Compound Annual Growth Rate (CAGR):** Over n compounding intervals (note: 2020 to 2024 is **n = 4 years**, NOT 5!), **CAGR = ([[Ending Value|Beginning Value]])^(1/n) − 1**. Verify quickly by forward-compounding the closest option!',
          '**Fast Fraction-to-Percent Estimation:** Use benchmark splits to avoid long division: [[1|6]] ≈ 16.67%, [[1|7]] ≈ 14.29%, [[1|8]] = 12.5%, [[1|9]] ≈ 11.11%, [[1|11]] ≈ 9.09%, [[1|12]] ≈ 8.33%.'
        ]
      },
      {
        heading: 'BB AD & Combined Bank 60–70 Mark Written Math Speed Vault',
        body: 'In Bangladesh Bank AD (often 70 marks = 7 questions × 10 marks) and Combined Bank SO (50–60 marks) written exams, knowing the math is only half the battle — **time budgeting, presentation, and step-mark protection** decide who makes the final merit list.',
        bullets: [
          '**The 2-Pass Time Budget (70 Marks in ~45–50 Min):** Spend **1 minute scanning** all problems; rank them Easy (E), Medium (M), Hard (H). Complete **ALL Easy problems first (~6 min each)** to bank 40+ guaranteed marks before touching tricky ones!',
          '**The Mandatory 4-Line Setup (Step-Mark Insurance):** Even if you run low on time, ALWAYS write: (1) **"Let x = ..."**, (2) **Core equation/formula**, (3) **Simplified algebraic line**, (4) **Boxed/underlined final value with exact unit (Tk., %, km/h, m^2, yrs)**.',
          '**Mental Arithmetic Without Calculator:** Most BB AD / Combined Bank written exams **prohibit calculators**! Split multiplications (e.g., 48 × 25 = 12 × 100 = 1,200), cancel common factors BEFORE multiplying fractions, and use 10%/5%/1% splits for percentages.',
          '**When Stuck at Minute 5 — Pivot Strategy:** Never sink 15 minutes into one 10-mark problem while leaving two 10-mark problems blank! Draw a clean line, move to the next question, and return with fresh eyes at the end.',
          '**Avoiding Silly Sign & Unit Errors:** Underline the EXACT target sentence ("find the **difference**," "how many **more** years," "selling price **per unit**," "cost of **fencing** vs **area**"). Half of all lost marks come from answering an intermediate variable x instead of the asked quantity!',
          '**Quick Reverse Sanity Check (20 Seconds):** Plug final answers back into the original word problem — check if totals match, percentages stay reasonable, speeds/ages stay positive, and probabilities lie inside [0, 1].'
        ]
      },
      {
        heading: 'Mixed Exam Mastery: Choosing the Right Tool in 10 Seconds',
        body: 'Real Bank & IBA papers never label which chapter a question belongs to. Use this diagnostic trigger checklist to lock onto the right formula inside 10 seconds of reading the prompt.',
        bullets: [
          '**Signal "Different ways to arrange / seat / code / PIN" →** Permutation (ⁿPᵣ) or factorial with repeated letters (n! / p!q!) or circular (n − 1)!. Order changes the outcome!',
          '**Signal "Select / form a committee / choose / handshakes / matches" →** Combination (ⁿCᵣ). Order does NOT change the outcome!',
          '**Signal "At least one" / "No two together" / "Not all same" →** Immediately test **Complement Rule: Total − Opposite** before grinding through 4–5 cases!',
          '**Signal "Given that..." / "If the drawn card is known to be red..." →** Conditional Probability! **Shrink the denominator** to only the outcomes matching the given condition.',
          '**Signal "Average growth per year from Year 1 to Year 5" →** CAGR = (End/Start)^(1/4) − 1 (remember: **5 years inclusive = 4 growth intervals!**).',
          '**Signal "What percent MORE than..." vs "What percent OF..." →** "OF" uses [[A|B]] × 100%; "MORE/LESS than" uses [[∣A − B∣|B]] × 100% — never mix the two!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: Permutation (ⁿPᵣ) vs Combination (ⁿCᵣ) — Instant Decision Matrix',
        headers: ['Scenario / Keyword', 'Order Matters?', 'Formula', 'Concrete Example', 'Answer'],
        rows: [
          ['Arrange r from n distinct items', 'YES', 'n! / (n − r)!', '3 medals among 8 runners', '8×7×6 = 336'],
          ['Select r from n distinct items', 'NO', 'n! / [r!(n − r)!]', '3-member team from 8', '56'],
          ['Word with repeated letters', 'YES', 'n! / (p! · q! · r!)', 'Arrange letters of BANK', '4! = 24'],
          ['Vowels always together', 'YES', '(n−v+1)! × v! / dup!', 'Vowels together in CAT', '2! × 1! = 2'],
          ['Circular table seating', 'YES (relative)', '(n − 1)!', '6 people at round table', '5! = 120'],
          ['Beads in a necklace/garland', 'YES (flip=same)', '(n − 1)! / 2', '6 beads on a necklace', '60'],
          ['Handshakes / single matches', 'NO', 'ⁿC₂ = n(n − 1) / 2', '10 players meet once', '45'],
          ['Diagonals of n-gon', 'NO', 'ⁿC₂ − n = n(n−3)/2', 'Octagon diagonals', '20'],
          ['Non-empty subsets of n items', 'NO', '2^n − 1', 'Select ≥1 of 4 books', '15']
        ]
      },
      {
        title: 'Table 10.2: Dice Sums, Deck of 52 Cards & Complementary Probability Benchmarks',
        headers: ['Experiment / Event', 'Sample Space', 'Favorable Count', 'Exact Probability', 'Decimal / %'],
        rows: [
          ['2 coins: at least 1 head', '4', '3 (HH, HT, TH)', '3/4', '75.0%'],
          ['3 coins: exactly 2 heads', '8', '3 (HHT, HTH, THH)', '3/8', '37.5%'],
          ['2 dice: sum = 7', '36', '6', '1/6', '16.67%'],
          ['2 dice: sum = 8 or sum = 6', '36', '5 each', '5/36', '13.89%'],
          ['2 dice: sum > 9 (10, 11, 12)', '36', '3 + 2 + 1 = 6', '1/6', '16.67%'],
          ['52 cards: 1 Ace', '52', '4', '1/13', '7.69%'],
          ['52 cards: 1 Face Card (J/Q/K)', '52', '12', '3/13', '23.08%'],
          ['52 cards: 1 Red King', '52', '2', '1/26', '3.85%'],
          ['52 cards: 2 Aces (no replace)', '1,326', '6 (⁴C₂)', '1/221', '0.45%']
        ]
      },
      {
        title: 'Table 10.3: Pie Chart Conversion (360° ↔ 100%) & DI Fraction Shortcuts',
        headers: ['Percentage (%)', 'Central Angle (°)', 'Exact Fraction', 'Decimal Factor', 'Mental Multiplier Hack'],
        rows: [
          ['5%', '18°', '1/20', '0.05', 'Half of 10%'],
          ['10%', '36°', '1/10', '0.10', 'Shift decimal 1 left'],
          ['12.5%', '45°', '1/8', '0.125', 'Divide by 8'],
          ['16.67%', '60°', '1/6', '0.1667', 'Divide by 6'],
          ['20%', '72°', '1/5', '0.20', 'Divide by 5'],
          ['25%', '90°', '1/4', '0.25', 'Divide by 4 (quarter)'],
          ['33.33%', '120°', '1/3', '0.3333', 'Divide by 3'],
          ['37.5%', '135°', '3/8', '0.375', '3 × (divide by 8)'],
          ['50%', '180°', '1/2', '0.50', 'Exact half'],
          ['75%', '270°', '3/4', '0.75', '3/4 or subtract 25%']
        ]
      }
    ],
    formulas: [
      {
        name: 'Permutations & Repeated-Letter Arrangements',
        eq: 'ⁿPᵣ = [[n!|(n − r)!]],   Repeated Words = [[n!|p! · q! · r!]]',
        note: 'Order matters; divide by factorials of identical letter counts.'
      },
      {
        name: 'Combinations & Symmetry Property',
        eq: 'ⁿCᵣ = [[n!|r!(n − r)!]] = [[ⁿPᵣ|r!]],   ⁿCᵣ = ⁿC_(n−r)',
        note: 'Use symmetry (e.g., 12C10 = 12C2 = 66) for fast calculation.'
      },
      {
        name: 'Circular Arrangements & Handshakes',
        eq: 'Round Table = (n − 1)!,   Necklace = [[(n − 1)!|2]],   Handshakes = [[n(n − 1)|2]]',
        note: 'Necklace divides by 2 because clockwise and anticlockwise flips are identical.'
      },
      {
        name: 'Classical & Complementary ("At Least One") Probability',
        eq: 'P(E) = [[n(E)|n(S)]],   P(at least one) = 1 − P(none)',
        note: 'Always bounded by 0 ≤ P(E) ≤ 1; complement rule saves massive time.'
      },
      {
        name: 'Addition Rule (Union) & Independent Multiplication',
        eq: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B),   Independent: P(A ∩ B) = P(A) × P(B)',
        note: 'For mutually exclusive events, P(A ∩ B) = 0.'
      },
      {
        name: 'Conditional Probability & Bayes-Lite Ratio',
        eq: 'P(A ∣ B) = [[P(A ∩ B)|P(B)]] = [[n(A ∩ B)|n(B)]]',
        note: 'Restrict your sample space strictly to outcomes satisfying condition B.'
      },
      {
        name: 'Odds in Favor & Odds Against Conversion',
        eq: 'Odds in favor a : b ⇒ P(E) = [[a|a + b]],   Odds against b : a ⇒ P(E) = [[a|a + b]]',
        note: 'Never write a/b as probability — always divide by total parts (a + b)!'
      },
      {
        name: 'Pie Chart Degree-to-Percent Conversion',
        eq: 'θ = P% × 3.6°,   P% = [[θ|3.6°]] = θ × [[5|18]]',
        note: 'Full circle = 360° = 100%; compare slices directly by angle or % without scaling!'
      },
      {
        name: 'YoY Growth Rate & Percentage Difference',
        eq: 'YoY % = [[New − Old|Old]] × 100%,   % of B = [[A|B]] × 100%',
        note: 'Be careful: percentage POINTS (15% − 10% = 5 pp) differ from % growth (+50%).'
      },
      {
        name: 'Compound Annual Growth Rate (CAGR)',
        eq: 'CAGR = ([[Ending Value|Beginning Value]])^(1/n) − 1',
        note: 'Here n = number of compounding intervals (End Year − Start Year).'
      }
    ],
    workedExamples: [
      {
        title: 'Word Arrangements with Repeated Letters: "BANKING"',
        problem: 'In how many distinct ways can the letters of the word `BANKING` be arranged (a) in total, (b) with both vowels always together, and (c) with both vowels NEVER together?',
        steps: `Given Data:
Word = BANKING  →  7 letters total
Repeated letters: N appears 2 times (others distinct)
Vowels: A, I (2 distinct vowels)
Consonants: B, N, N, K, G (5 letters, N repeated twice)

Step 1 (Total Distinct Arrangements):
Total = [[7!|2!]] = [[5,040|2]] = ==2,520 ways==

Step 2 (Vowels Always Together):
Tie (AI) into 1 super-letter → objects to arrange = 5 consonants + 1 block = 6 objects (N repeated twice)
Outer arrangements = [[6!|2!]] = [[720|2]] = 360
Internal arrangements of (A, I) = 2! = 2
Together = 360 × 2 = ==720 ways==

Step 3 (Vowels NEVER Together):
Never Together = Total − Together = 2,520 − 720 = ==1,800 ways==

Answer: (a) ==2,520==,  (b) ==720==,  (c) ==1,800==`,
        shortcut: 'Always tie vowels into 1 block first, then subtract from total — works cleanly whenever there are exactly 2 vowels!'
      },
      {
        title: 'Committee Selection: "At Least 2 Women" (Disjoint Cases + Complement)',
        problem: 'A committee of `4` members is to be formed from `6` men and `5` women. In how many ways can it be formed so that the committee includes **at least 2 women**?',
        steps: `Given Data:
Men = 6,   Women = 5,   Total people = 11,   Committee size = 4

Step 1 (Method 1 — Valid Disjoint Cases):
• Case 1 (2W, 2M): ⁵C₂ × ⁶C₂ = 10 × 15 = 150
• Case 2 (3W, 1M): ⁵C₃ × ⁶C₁ = 10 × 6 = 60
• Case 3 (4W, 0M): ⁵C₄ × ⁶C₀ = 5 × 1 = 5
Total valid = 150 + 60 + 5 = ==215 ways==

Step 2 (Method 2 — Complementary Cross-Check):
Unrestricted committees = ¹¹C₄ = [[11 × 10 × 9 × 8|24]] = 330
Invalid (0W, 4M) = ⁶C₄ = 15
Invalid (1W, 3M) = ⁵C₁ × ⁶C₃ = 5 × 20 = 100
Valid = 330 − (15 + 100) = 330 − 115 = ==215 ways== ✓

Answer: ==215 ways==`,
        shortcut: 'Always cross-check committees using both methods on 10-mark written problems — takes 20 seconds and guarantees 100% accuracy!'
      },
      {
        title: 'Probability Without Replacement & "At Least One" Rule',
        problem: 'A bag contains `4` red, `5` blue, and `3` green balls. Two balls are drawn at random **without replacement**. Find the probability of drawing (a) both red, (b) one red and one blue, and (c) at least one green ball.',
        steps: `Given Data:
Red = 4,   Blue = 5,   Green = 3,   Total = 12 balls
Total ways to choose 2 balls = ¹²C₂ = [[12 × 11|2]] = 66

Step 1 (Part a — Both Red):
P(both red) = [[⁴C₂|¹²C₂]] = [[6|66]] = ==[[1|11]]==
(Check sequential: [[4|12]] × [[3|11]] = [[12|132]] = [[1|11]] ✓)

Step 2 (Part b — One Red and One Blue):
P(1R, 1B) = [[⁴C₁ × ⁵C₁|¹²C₂]] = [[4 × 5|66]] = [[20|66]] = ==[[10|33]]==
(Check sequential: 2 × [[4|12]] × [[5|11]] = [[40|132]] = [[10|33]] ✓)

Step 3 (Part c — At Least One Green):
Non-green balls = 4 + 5 = 9
P(no green) = [[⁹C₂|¹²C₂]] = [[36|66]] = [[6|11]]
P(at least 1 green) = 1 − [[6|11]] = ==[[5|11]]==

Answer: (a) ==[[1|11]]==,  (b) ==[[10|33]]==,  (c) ==[[5|11]]==`,
        shortcut: 'Notice using combinations (ⁿCᵣ) automatically avoids forgetting the ×2! order factor for "one red and one blue"!'
      },
      {
        title: 'Conditional Probability with Two Fair Dice',
        problem: 'Two fair six-sided dice are rolled simultaneously. Given that the **sum of the two faces is strictly greater than 8**, what is the probability that **at least one die shows a 6**?',
        steps: `Given Data:
Let B = {sum > 8} = {sum ∈ {9, 10, 11, 12}}
Let A = {at least one die shows 6}

Formula:
P(A ∣ B) = [[n(A ∩ B)|n(B)]]

Step 1 (List All Outcomes in Reduced Sample Space B):
• Sum 9:  (3,6), (4,5), (5,4), (6,3)  → 4 outcomes
• Sum 10: (4,6), (5,5), (6,4)         → 3 outcomes
• Sum 11: (5,6), (6,5)                → 2 outcomes
• Sum 12: (6,6)                       → 1 outcome
Total n(B) = 4 + 3 + 2 + 1 = 10 outcomes

Step 2 (Count Outcomes in B Having at Least One 6):
(3,6), (6,3), (4,6), (6,4), (5,6), (6,5), (6,6) → n(A ∩ B) = 7 outcomes

Step 3 (Compute Conditional Probability):
P(A ∣ B) = [[7|10]] = ==0.70==

Answer: ==[[7|10]] (or 0.70 / 70%)==`,
        shortcut: 'In conditional probability, NEVER divide by 36! Shrink the denominator straight to n(B) = 10.'
      },
      {
        title: 'Data Interpretation: Pie Chart Budget, YoY Growth & 2-Year CAGR',
        problem: 'A bank allocates its annual budget of `Tk. 2,400 crore` across 5 sectors: Loans `35%`, Branches `25%`, IT & Digital `15%`, Reserves `15%`, and HR `10%`. Find (a) the central angle and amount for Loans, (b) the ratio and difference between Branches and IT, and (c) the YoY growth and 2-year CAGR if revenue grew from `Tk. 500 crore` (2022) to `Tk. 550 crore` (2023) to `Tk. 605 crore` (2024).',
        steps: `Given Data:
Total Budget = Tk. 2,400 crore
Revenue: 2022 = 500,  2023 = 550,  2024 = 605 crore

Step 1 (Part a — Loans Angle & Allocation):
Central angle = 35 × 3.6° = ==126°==
Loans amount = [[35|100]] × 2,400 = 35 × 24 = ==Tk. 840 crore==

Step 2 (Part b — Branches vs IT Ratio & Difference):
Ratio = 25% : 15% = ==5 : 3== (no Tk. conversion needed!)
Difference = (25% − 15%) × 2,400 = 10% × 2,400 = ==Tk. 240 crore==

Step 3 (Part c — YoY Growth & 2-Year CAGR):
YoY 2022→2023 = [[550 − 500|500]] × 100% = +10%
YoY 2023→2024 = [[605 − 550|550]] × 100% = +10%
2-Year CAGR = ([[605|500]])^(1/2) − 1 = √1.21 − 1 = 1.10 − 1 = ==10%==

Answer: (a) ==126°, Tk. 840 crore==;  (b) ==5 : 3, Tk. 240 crore==;  (c) ==YoY = 10% each year, CAGR = 10%==`,
        shortcut: 'For any pie chart difference/ratio, subtract or divide the percentages FIRST — only multiply by total budget once!'
      }
    ],
    setterTraps: [
      'Odds vs Probability Trap: "Odds in favor of winning are 3 : 5" means P(win) = 3/(3 + 5) = 3/8, NOT 3/5! Probability can never use only the ratio parts separately.',
      'Card Deck Trap: Aces are NOT counted as Face Cards in standard bank/GMAT problems! Face cards = J, Q, K only (12 cards total).',
      'Without-Replacement Order Trap: Drawing 1 red and 1 blue sequentially is NOT (R/N) × (B/(N−1)) — you must include BOTH orders (RB + BR), multiplying by 2!',
      'Pie Chart Base Trap: Never compute percentage growth from Year 1 to Year 2 using the bigger number as denominator; ALWAYS divide by the OLD (starting) year!',
      'CAGR Interval Trap: From 2020 to 2024 spans 5 calendar years, but ONLY n = 2024 − 2020 = 4 compounding growth intervals — never raise to 1/5!',
      'বাংলা সতর্কতা — ২-সেট ভেনচিত্রে "neither A nor B" বাদ না দিলে বা "only A" বনাম "A" গুলিয়ে ফেললে পুরো উত্তর ভুল হয়; সবসময় সবার আগে মাঝের অংশ n(A ∩ B) বসাবে!'
    ],
    uncommonFramework: `BB AD / Combined Bank 60–70 Mark Written Math Speed & Presentation Master Vault:
1. Scan & Rank (First 60 Seconds): Label every question E (Easy), M (Medium), or H (Hard). Solve ALL Easy ones first to lock in 40+ marks cleanly!
2. Standard Written Layout: Write "Given Data:", "Let x = ...", numbered equations, clean vertical "=" steps, and double-underline final answer with exact units (Tk., %, yrs, m^2, ways).
3. Protect Step Marks & Time Budget: Never spend >8 minutes on one 10-mark question during Pass 1. If arithmetic stalls, show complete setup, pivot, and return in Pass 2.
4. Calculator-Free Verification: Cancel common factors before multiplying, keep fractions exact until the last line, and sanity-check every final answer against the prompt wording!`,
    mcqs: [
      {
        q: 'In how many distinct ways can the letters of the word "BANK" be arranged?',
        options: ['12', '16', '24', '36'],
        ans: 2,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'All 4 letters (B, A, N, K) are distinct, so arrangements = 4! = 4 × 3 × 2 × 1 = ==24==.'
      },
      {
        q: 'In how many distinct ways can the letters of the word "APPLE" be arranged?',
        options: ['30', '60', '120', '240'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '5 letters with P repeated twice: [[5!|2!]] = [[120|2]] = ==60==.'
      },
      {
        q: 'In how many ways can the letters of "LEADER" be arranged so that all vowels always come together?',
        options: ['72', '108', '144', '216'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Vowels are (E, A, E) — 3 letters with E twice. Tie into 1 block → (L, D, R, [EAE]) = 4! = 24 ways. Internal vowel ways = [[3!|2!]] = 3. Total = 24 × 3 = ==72==.'
      },
      {
        q: 'In how many ways can 6 executives be seated around a circular conference table?',
        options: ['60', '120', '360', '720'],
        ans: 1,
        tag: 'IBA BBA',
        examTag: 'IBA BBA',
        exp: 'Circular permutation of n distinct people = (n − 1)! = (6 − 1)! = 5! = ==120==.'
      },
      {
        q: 'At a bank summit, 12 managers shake hands with each other exactly once. How many total handshakes take place?',
        options: ['60', '66', '72', '132'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Handshakes = ¹²C₂ = [[12 × 11|2]] = ==66==.'
      },
      {
        q: 'How many different 3-digit numbers can be formed from the digits 1, 2, 3, 4, 5 without repetition?',
        options: ['60', '72', '120', '125'],
        ans: 0,
        tag: 'Combined Bank',
        examTag: 'Combined Bank',
        exp: 'Order matters: ⁵P₃ = 5 × 4 × 3 = ==60==.'
      },
      {
        q: 'In how many ways can a committee of 3 be chosen from 7 candidates?',
        options: ['21', '35', '70', '210'],
        ans: 1,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'Order does not matter: ⁷C₃ = [[7 × 6 × 5|3 × 2 × 1]] = ==35==.'
      },
      {
        q: 'If ⁿC₂ = 45, what is the value of n?',
        options: ['7', '8', '9', '10'],
        ans: 3,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: '[[n(n − 1)|2]] = 45 ⇒ n(n − 1) = 90 = 10 × 9 ⇒ n = ==10==.'
      },
      {
        q: 'Three fair coins are tossed simultaneously. What is the probability of getting at least one head?',
        options: ['1/2', '5/8', '3/4', '7/8'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Complement rule: P(at least 1H) = 1 − P(all tails) = 1 − ([[1|2]])^3 = 1 − [[1|8]] = ==[[7|8]]==.'
      },
      {
        q: 'When two fair dice are rolled together, what is the probability that the sum of the numbers is 8?',
        options: ['1/12', '1/9', '1/8', '5/36'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Favorable pairs: (2,6),(3,5),(4,4),(5,3),(6,2) = 5 outcomes out of 36 ⇒ ==[[5|36]]==.'
      },
      {
        q: 'A single card is drawn at random from a standard 52-card deck. What is the probability that it is a face card (J, Q, or K)?',
        options: ['3/13', '4/13', '3/8', '1/2'],
        ans: 0,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Standard deck has 12 face cards (4 J + 4 Q + 4 K). P = [[12|52]] = ==[[3|13]]==.'
      },
      {
        q: 'A bag contains 3 white and 5 black balls. One ball is drawn at random. What is the probability that it is NOT white?',
        options: ['3/8', '1/2', '5/8', '2/5'],
        ans: 2,
        tag: 'Bank Officer',
        examTag: 'Bank Officer',
        exp: 'Total balls = 8; non-white (black) = 5 ⇒ P(not white) = ==[[5|8]]==.'
      },
      {
        q: 'The odds in favor of Team A winning a match are 3 : 5. What is the probability that Team A wins?',
        options: ['3/5', '3/8', '5/8', '2/5'],
        ans: 1,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Odds a : b in favor gives P(win) = [[a|a + b]] = [[3|3 + 5]] = ==[[3|8]]==.'
      },
      {
        q: 'A bag has 2 red and 4 blue balls. If 2 balls are drawn WITH replacement, what is the probability that both are red?',
        options: ['1/15', '1/9', '1/6', '4/15'],
        ans: 1,
        tag: 'Combined Bank',
        examTag: 'Combined Bank',
        exp: 'With replacement keeps denominator 6 both times: [[2|6]] × [[2|6]] = [[1|3]] × [[1|3]] = ==[[1|9]]==.'
      },
      {
        q: 'If the probability that A solves a puzzle is 1/2 and that B solves it independently is 1/3, what is the probability that at least one of them solves it?',
        options: ['1/6', '1/2', '2/3', '5/6'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'P(at least one) = 1 − P(both fail) = 1 − ([[1|2]] × [[2|3]]) = 1 − [[1|3]] = ==[[2|3]]==.'
      },
      {
        q: 'In a class of 60 students, 35 play cricket, 30 play football, and 15 play both. How many students play NEITHER game?',
        options: ['10', '15', '20', '25'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'n(C ∪ F) = 35 + 30 − 15 = 50. Neither = 60 − 50 = ==10 students==.'
      },
      {
        q: 'In a pie chart representing total bank deposits, a sector accounts for 15% of deposits. What is its central angle?',
        options: ['45°', '50°', '54°', '60°'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '1% = 3.6° ⇒ 15 × 3.6° = ==54°==.'
      },
      {
        q: 'A bank branch’s non-performing loan (NPL) ratio rose from 8% in 2023 to 12% in 2024. What was the percentage INCREASE (not percentage point change) in the NPL ratio?',
        options: ['4%', '33.3%', '40%', '50%'],
        ans: 3,
        tag: 'IBA MBA',
        examTag: 'IBA MBA',
        exp: 'Jump = 4 percentage points. Relative % increase = [[12 − 8|8]] × 100% = [[4|8]] × 100% = ==50%==.'
      },
      {
        q: 'If annual profits grew from Tk. 100 crore in 2021 to Tk. 133.1 crore in 2024, what is the Compound Annual Growth Rate (CAGR)?',
        options: ['10%', '11%', '11.03%', '33.1%'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Intervals n = 2024 − 2021 = 3. Ratio = [[133.1|100]] = 1.331 = 1.1^3 ⇒ CAGR = 1.1 − 1 = ==10%==.'
      },
      {
        q: 'A pie chart sector has a central angle of 72°. What percentage of the total does this sector represent?',
        options: ['12%', '15%', '18%', '20%'],
        ans: 3,
        tag: 'Combined Bank',
        examTag: 'Combined Bank',
        exp: 'P% = [[72°|360°]] × 100% = [[1|5]] × 100% = ==20%==.'
      }
    ],
    written: [
      {
        q: 'A team of 5 bank analysts is to be selected from 6 senior analysts and 4 junior analysts. Calculate the number of ways the team can be formed if (a) there is no restriction, (b) there must be exactly 3 senior and 2 junior analysts, (c) there must be at least 3 senior analysts, and (d) what is the probability that a randomly selected 5-person team contains at least 3 senior analysts?',
        marks: '10 Marks • BB AD Written',
        framework: '1) Total = 10C5 -> 2) Exact 3S+2J -> 3) Sum disjoint cases (3S, 4S, 5S) -> 4) Divide valid by total.',
        modelAnswer: `Given Data:
Senior analysts = 6,   Junior analysts = 4,   Total = 10,   Team size = 5

Step 1 (Part a — Unrestricted Selection):
Total ways = ¹⁰C₅ = [[10 × 9 × 8 × 7 × 6|120]] = ==252 ways==

Step 2 (Part b — Exactly 3 Senior & 2 Junior):
Ways = ⁶C₃ × ⁴C₂ = 20 × 6 = ==120 ways==

Step 3 (Part c — At Least 3 Senior):
• 3S, 2J: ⁶C₃ × ⁴C₂ = 20 × 6 = 120
• 4S, 1J: ⁶C₄ × ⁴C₁ = 15 × 4 = 60
• 5S, 0J: ⁶C₅ × ⁴C₀ = 6 × 1 = 6
Total valid = 120 + 60 + 6 = ==186 ways==

Step 4 (Part d — Probability of At Least 3 Senior):
P(≥ 3S) = [[186|252]] = [[31|42]] ≈ ==73.81%==

Final Answer: (a) ==252==,  (b) ==120==,  (c) ==186==,  (d) ==[[31|42]] (≈ 73.81%)==.`
      },
      {
        q: 'Two boxes A and B contain colored tokens. Box A contains 3 red and 5 blue tokens; Box B contains 4 red and 2 blue tokens. One box is selected at random (equally likely), and then one token is drawn from it. Find (a) the probability that the drawn token is red, and (b) given that the drawn token is red, the probability that it came from Box B.',
        marks: '10 Marks • Combined Bank SO Written',
        framework: '1) Law of Total Probability for P(Red) -> 2) Apply Bayes’ Theorem P(B|Red) = P(B∩Red)/P(Red).',
        modelAnswer: `Given Data:
P(A) = [[1|2]],   P(Red ∣ A) = [[3|8]]
P(B) = [[1|2]],   P(Red ∣ B) = [[4|6]] = [[2|3]]

Step 1 (Part a — Law of Total Probability):
P(Red) = P(A)P(Red ∣ A) + P(B)P(Red ∣ B)
= [[1|2]] × [[3|8]] + [[1|2]] × [[2|3]]
= [[3|16]] + [[1|3]] = [[9 + 16|48]] = ==[[25|48]]==

Step 2 (Part b — Conditional Probability via Bayes’ Theorem):
P(B ∣ Red) = [[P(B)P(Red ∣ B)|P(Red)]] = [[1/3|25/48]] = [[1|3]] × [[48|25]] = ==[[16|25]]== (64%)

Check: P(A ∣ Red) = [[9/48|25/48]] = [[9|25]], and [[9|25]] + [[16|25]] = 1 ✓

Final Answer: (a) P(Red) = ==[[25|48]]==;  (b) P(Box B ∣ Red) = ==[[16|25]] (64%)==.`
      },
      {
        q: 'Study the annual revenue data (in Tk. crore) of a commercial bank: Year 2021 = 400, Year 2022 = 480, Year 2023 = 528, Year 2024 = 532.4. Note that in 2024, Corporate Banking contributed 40%, Retail 35%, Treasury 15%, and Cards 10% of revenue. Compute (a) YoY growth % for 2022 and 2023, (b) overall % growth from 2021 to 2024, (c) central angle & revenue of Retail in 2024, and (d) difference between Corporate and Treasury revenue in 2024.',
        marks: '10 Marks • Private Bank MTO / IBA',
        framework: '1) YoY = (New−Old)/Old × 100 -> 2) Total % growth (2021→2024) -> 3) Retail angle & value -> 4) Difference via (40%−15%) × Total.',
        modelAnswer: `Given Data:
Revenue: 2021 = 400,  2022 = 480,  2023 = 528,  2024 = 532.4 (Tk. crore)

Step 1 (Part a — YoY Growth Rates):
YoY (2021→2022) = [[480 − 400|400]] × 100% = [[80|400]] × 100% = ==20%==
YoY (2022→2023) = [[528 − 480|480]] × 100% = [[48|480]] × 100% = ==10%==

Step 2 (Part b — Overall Growth 2021→2024):
Overall % = [[532.4 − 400|400]] × 100% = [[132.4|400]] × 100% = ==33.1%==

Step 3 (Part c — Retail Sector Angle & 2024 Amount):
Central angle = 35 × 3.6° = ==126°==
Retail revenue = 0.35 × 532.4 = ==Tk. 186.34 crore==

Step 4 (Part d — Corporate vs Treasury Difference):
Share gap = 40% − 15% = 25% = [[1|4]]
Difference = [[532.4|4]] = ==Tk. 133.1 crore==

Final Answer: (a) ==20%, 10%==;  (b) ==33.1%==;  (c) ==126°, Tk. 186.34 crore==;  (d) ==Tk. 133.1 crore==.`
      },
      {
        q: 'In a class of 120 bank exam candidates, 70 study Quantitative Aptitude (Q), 65 study English (E), and 45 study Analytical Ability (A). Furthermore, 30 study Q and E, 25 study E and A, 20 study Q and A, and 10 study all three subjects. Using the 3-set Inclusion–Exclusion Principle, find how many candidates study (a) at least one subject, (b) none of the three subjects, (c) ONLY Quantitative Aptitude, and (d) the probability that a randomly selected candidate studies exactly one subject.',
        marks: '10 Marks • BB AD / BIBM Written',
        framework: '1) Fill inner triple intersection first (10) -> 2) Peel pairwise-only overlaps -> 3) Solve each "only" region -> 4) Sum & compute probability.',
        modelAnswer: `Given Data:
Total n(U) = 120,  n(Q) = 70,  n(E) = 65,  n(A) = 45
n(Q ∩ E) = 30,  n(E ∩ A) = 25,  n(Q ∩ A) = 20,  n(Q ∩ E ∩ A) = 10

Step 1 (Part a — At Least One Subject via Inclusion–Exclusion):
n(Q ∪ E ∪ A) = (70 + 65 + 45) − (30 + 25 + 20) + 10
= 180 − 75 + 10 = ==115 candidates==

Step 2 (Part b — None of the Three):
None = 120 − 115 = ==5 candidates==

Step 3 (Peel Pairwise-Only & Single-Only Regions):
• Q & E only = 30 − 10 = 20
• E & A only = 25 − 10 = 15
• Q & A only = 20 − 10 = 10
• (c) Q ONLY = 70 − (20 + 10 + 10) = ==30 candidates==
• E ONLY = 65 − (20 + 15 + 10) = 20 candidates
• A ONLY = 45 − (10 + 15 + 10) = 10 candidates
Check sum: (30 + 20 + 10) + (20 + 15 + 10) + 10 = 60 + 45 + 10 = 115 ✓

Step 4 (Part d — Probability of Exactly One Subject):
Exactly one = 30 + 20 + 10 = 60
P(exactly one) = [[60|120]] = ==[[1|2]] (50%)==

Final Answer: (a) ==115==,  (b) ==5==,  (c) ==30==,  (d) ==[[1|2]] (50%)==.`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
