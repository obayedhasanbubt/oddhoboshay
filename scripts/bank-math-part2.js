// Bank & IBA Book 1 of 3: Bank Math Master (Strictly English Medium) — Part 2 (Chapters 5–7)
// Reference: R.S. Aggarwal (Quantitative Aptitude), Khairul's Bank Math, BB AD/AP, Combined Bank SO/Officer, Private Bank MTO, IBA Past Papers

const CHAPTERS_5_TO_7 = [
  // =========================================================================
  // CHAPTER 5: Ratio & Proportion, Partnership, Average, Mixture & Alligation
  // =========================================================================
  {
    id: 'bm-ch5-ratio-partnership-mixture-avg',
    title: 'Chapter 5: Ratio & Proportion, Partnership, Average, Mixture & Alligation',
    textbook: 'R.S. Aggarwal (Ch. 6, 12, 13, 20) • Khairul’s Bank Math • BB AD / Combined Bank SO / IBA',
    basicsBn: 'ব্যাংক ও IBA পরীক্ষায় **Ratio, Partnership, Average ও Mixture/Alligation** হলো Arithmetic সেকশনের সবচেয়ে হাই-ইল্ড চার্টব্লাস্টার। এখানে চারটি মূল গোল্ডেন আইডিয়া জানলেই ৮০% অঙ্ক ৩০ সেকেন্ডে নেমে যাবে: (১) **Ratio & Proportion**-এ কমন টার্ম সমান করে কম্পাউন্ড রেশিও ও Income–Expense-এ **Cross-Multiplication**; (২) **Partnership**-এ **Profit ∝ Capital × Time** (অবশ্যই একই একক — মাস/বছর! আর Active Partner-এর বেতন আগে মোট লাভ থেকে বাদ!); (৩) **Average**-এ **Sum = Average × Count** ও Deviation/Replacement শর্টকাট; (৪) **Mixture & Alligation**-এ একক উপাদান যোগ করলে **অন্য উপাদানটি স্থির থাকে**, ক্রস-ডায়াগ্রাম `(D − M) : (M − C)`, এবং বারবার প্রতিস্থাপনে **Pure Left = V(1 − x/V)^n**।',
    sections: [
      {
        heading: 'Ratio, Proportion, Compounding & Coin Ratio Problems',
        body: 'A **ratio** `a : b` compares two quantities of the **same kind and same unit**, while a **proportion** `a : b :: c : d` states that two ratios are equal (`ad = bc`, product of extremes equals product of means). Bank exams heavily test ratio chaining, proportional division, and coin denomination problems.',
        bullets: [
          '**Combining Ratios (Bridge Method)**: To merge `A : B` and `B : C` into `A : B : C`, equalize the common term `B` using `LCM`. For `A : B = 2 : 3` and `B : C = 4 : 5`, scale to `B = 12` to get `A : B : C = 8 : 12 : 15`.',
          '**Compound, Duplicate & Sub-duplicate Ratios**: Compound ratio of `a:b` and `c:d` is `ac : bd`. Duplicate = `a^2 : b^2`, Triplicate = `a^3 : b^3`, Sub-duplicate = `√a : √b`, Sub-triplicate = `∛a : ∛b`.',
          '**Mean, Third & Fourth Proportional**: Fourth proportional to `a, b, c` is [[bc|a]]. Third proportional to `a, b` is [[b^2|a]]. Mean proportional between `a` and `b` is `√(ab)`.',
          '**Componendo & Dividendo**: If [[a|b]] = [[c|d]], then [[a + b|a − b]] = [[c + d|c − d]]. This shortcut rapidly collapses fractional ratio equations in IBA and BB AD prelims.',
          '**Coin Ratio Value Conversion**: Always convert **number ratio** to **value ratio in Taka** before equating to total money. E.g., `Tk. 1`, `50-paisa`, and `25-paisa` coins in ratio `5 : 6 : 8` contribute value proportional to `5×1 : 6×0.5 : 8×0.25 = 5 : 3 : 2`.',
          '**Total Sum Invariant (Internal Transfer)**: When one person gives an amount `k` to another inside a closed group, the **sum of their shares never changes** — only individual terms shift. Always equalize total ratio units before subtracting.'
        ]
      },
      {
        heading: 'Income–Expense–Savings & Cross-Multiplication Method',
        body: 'When both incomes and expenses are given as ratios and each person saves a fixed amount (equal or unequal), writing two linear equations wastes precious seconds. The **cross-multiplication ratio method** solves such BB AD and Combined Bank problems in under 15 seconds.',
        bullets: [
          '**Equal Difference Case**: If `Income = a : b` and `Expense = c : d` with equal saving `S`, check whether `a − c = b − d`. If equal, that common unit gap equals `S` directly! E.g., `5 : 3` and `3 : 1` each drop by `2` units = `S`.',
          '**Cross-Multiplication Rule (General Case)**: If `a x − c y = S_1` and `b x − d y = S_2`, then **`1` income unit** = [[∣c S_2 − d S_1∣|∣a d − b c∣]]. Always use the **difference** of cross-products when signs match.',
          '**Opposite-Sign Saving/Deficit Trap**: If one person saves `+S_1` and the other has a deficit `−S_2` (negative saving), use signed values in `∣c S_2 − d S_1∣`, which becomes a **sum** of magnitudes (`c∣S_2∣ + d S_1`).',
          '**Income-to-Expense Scale Ratio**: Never subtract raw expense ratio units directly from income ratio units (`5 − 9`) because their base multipliers (`x` and `y`) differ!',
          '**Adding/Subtracting Fixed Quantities to Make a Ratio**: If two numbers in ratio `a : b` become `c : d` after adding `k` to both, solve `(a x + k) / (b x + k) = c / d` or apply the exact same cross-multiplication trick with `S_1 = S_2 = k`.',
          '**Age & Salary Ratio Check**: Always verify the final income values by subtracting the stated savings and checking that the resulting expense ratio reduces back to `c : d`.'
        ]
      },
      {
        heading: 'Partnership: Simple, Compound, Active/Sleeping & Mid-Year Changes',
        body: 'In a business partnership, profit (or loss) at the end of an accounting period is always shared in proportion to the **effective capital** — the product of **money invested** and **time duration** for which it remained in the business.',
        diagram: 'fig-bm-ratio-mix',
        bullets: [
          '**Simple vs Compound Partnership**: When all partners invest for the **same time**, profit ratio equals capital ratio (`C_1 : C_2 : C_3`). When durations differ, profit ratio equals **capital-time products**: `(C_1 × T_1) : (C_2 × T_2) : (C_3 × T_3)`.',
          '**Same Time Unit Discipline**: Convert every duration into the **same unit** (usually months) before multiplying. Mixing `1 year` with `8 months` without writing `12` and `8` destroys the entire ratio.',
          '**Mid-Year Capital Addition / Withdrawal**: Split each partner’s timeline into constant-capital blocks and sum the capital-months. E.g., `Tk. 40,000` for `4` months then `Tk. 30,000` for `8` months = `40,000×4 + 30,000×8 = 400,000` capital-months.',
          '**Active (Working) vs Sleeping (Dormant) Partner**: A working partner’s fixed salary, commission, or percentage management fee is **deducted from total profit FIRST**. Only the **remaining net profit** is distributed in the capital-time ratio.',
          '**Finding Missing Entry Time**: If B joins `m` months after A (so B stays `12 − m` months), set `(C_A × 12) / (C_B × (12 − m)) = P_A / P_B`. Be careful whether the question asks **"after how many months B joined"** (`m`) or **"for how many months B invested"** (`12 − m`)!',
          '**Charity / Tax Deduction Before Split**: If `x%` of total profit goes to charity or reserve before distribution, scale total profit by `(1 − x/100)` first; conversely, if A’s net share is given, divide by `(1 − x/100)` to recover total gross profit.'
        ]
      },
      {
        heading: 'Average: Weighted Average, Replacement, Wrong Entry & Deviation',
        body: 'The **arithmetic mean (average)** redistributes a total equally across all items: `Average = Sum / Count`. Instead of multiplying huge numbers, top bank scorers track **net surplus/deficit (deviation)** relative to a base average.',
        bullets: [
          '**Weighted Average**: When combining groups of sizes `n_1, n_2, ...` with averages `A_1, A_2, ...`, combined average is [[n_1 A_1 + n_2 A_2 + ...|n_1 + n_2 + ...]] — **never** the simple average `(A_1 + A_2) / 2` unless `n_1 = n_2`!',
          '**Replacement Shortcut**: When one item of value `Old` is replaced by `New` in a group of `n` items causing the average to rise by `d`, then **`New = Old + n × d`** (and `Old − n × d` if the average drops).',
          '**Wrong Entry Correction**: `True Sum = Wrong Sum − Wrong Value + Correct Value`. Therefore, True Average = Wrong Average + [[Correct − Wrong|n]].',
          '**Joining / Leaving a Group**: When a new member joins a group of `n` (making `n + 1`) and raises the average from `A` to `A + d`, the newcomer’s value is **`A + (n + 1) × d`** (equivalently `Old_Avg + New_Count × ΔAvg`).',
          '**Consecutive Numbers Symmetry**: For any **arithmetic progression** (including consecutive integers, odds, evens, or multiples), the average equals both the **middle term** and [[First + Last|2]].',
          '**Common Overlap Trap**: If the average of `11` numbers is `A`, first `6` average `A_1`, and last `6` average `A_2`, the **6th (middle) number** is counted twice: **`6th = 6(A_1 + A_2) − 11A`**.'
        ]
      },
      {
        heading: 'Batting Average, Bowling Average & Age-Group Shifts',
        body: 'Cricket statistics are perennial favorites in Bangladesh Bank AD, Combined Bank SO, and IBA exams because **batting** and **bowling** averages move in opposite qualitative directions: a *higher* batting average is better, whereas a *lower* bowling average is better.',
        bullets: [
          '**Batting Average Formula**: `Batting Avg = Total Runs Scored / Total Completed Innings` (or outs in cricket rules; in standard bank math problems, treat stated innings as denominator unless "not out" is explicitly mentioned).',
          '**Sudden Jump in Batting Average**: If scoring `R` runs in the `n`-th inning raises the average by `d` (to new average `A_new`), then `A_old = R − n × d` and `A_new = R − (n − 1) × d`.',
          '**Not-Out Inning Rule**: If a batsman plays `10` innings and remains not out twice, runs are divided by **`8`** (dismissals), not `10` — check wording carefully.',
          '**Bowling Average Formula**: `Bowling Avg = Total Runs Conceded / Total Wickets Taken`. Crucially, a bowler’s average **improves when it DECREASES** (fewer runs per wicket)!',
          '**Bowling Average Equation**: If a bowler with average `a` over `w` wickets takes `k` wickets for `r` runs in the next match and his average improves (decreases) by `d`, solve: `a × w + r = (a − d) × (w + k)`.',
          '**Alligation for Bowling Average**: Treat pre-match bowling average `a` and current-match rate `r / k` as two prices, and target average `a − d` as the mean — the ratio gives **`w : k` (old wickets : new wickets)** instantly!'
        ]
      },
      {
        heading: 'Mixture, Rule of Alligation, Vessel Mixing & Repeated Replacement',
        body: 'Mixture problems test how concentrations shift when components are added, two mixtures are combined, or a portion is repeatedly drawn and replaced. Using the **invariant component** and the **Alligation cross-diagram** avoids messy algebra.',
        diagram: 'fig-math-alligation-work',
        bullets: [
          '**Rule of Alligation (Cross-Diagram)**: When mixing a cheaper ingredient (unit value `C`) and a dearer ingredient (`D`) to achieve mean value `M` (where `C ≤ M ≤ D`), their quantity ratio is **`Qty(C) : Qty(D) = (D − M) : (M − C)`**.',
          '**Same-Basis Rule in Alligation**: All three numbers (`C, D, M`) MUST share the **exact same basis** — all **Cost Price (CP)**, all **% milk**, or all **% water**. Never mix Selling Price (SP) with CP; first convert CP = [[SP × 100|100 + Profit%]]!',
          '**Adding Only One Component (Constant Other)**: If **water** is added to a milk-water mixture, the **absolute quantity of milk stays FIXED**. Set `Old_Milk% × Old_Vol = New_Milk% × New_Vol` to find the added water in one line.',
          '**Mixing Two Vessels of Equal/Different Volumes**: For mixing `V_1` of vessel 1 (fraction `p_1` milk) and `V_2` of vessel 2 (fraction `p_2` milk), final milk fraction is [[V_1 p_1 + V_2 p_2|V_1 + V_2]]. When volumes are **equal**, equalize ratio-sums first, then add term by term.',
          '**Repeated Removal & Replacement**: Starting with `V` units of pure liquid, drawing `x` units and replacing with water `n` times leaves **Pure Remaining = V × (1 − [[x|V]])^n**. Therefore, Pure : Total = (1 − [[x|V]])^n and `Pure : Water = (V − x)^n : (V^n − (V − x)^n)`.',
          '**Replacement on an Already-Mixed Vessel**: If the vessel initially holds `P_0` pure milk inside total volume `V`, after `n` cycles of replacing `x` units with water, **Pure Left = P_0 × (1 − [[x|V]])^n** (multiply by `P_0`, not `V`!).'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 5.1: Essential Ratio, Proportion & Partnership Formulas',
        headers: ['Concept', 'Setup / Condition', 'Key Formula / Rule', 'Typical Exam Shortcut'],
        rows: [
          ['Ratio Merging', 'A:B = p:q, B:C = r:s', 'A:B:C = pr : qr : qs', 'Equalize common term B via LCM'],
          ['Compound Ratio', 'a:b and c:d', 'ac : bd', 'Multiply antecedents & consequents'],
          ['Duplicate / Triplicate', 'Base ratio a:b', 'a²:b² and a³:b³', 'Watch squared units in area problems'],
          ['Mean Proportional', 'Between a and b', '√(ab)', 'Quickly check perfect-square pairs'],
          ['Third Proportional', 'To a and b', 'b² / a', 'Solve a : b = b : x'],
          ['Fourth Proportional', 'To a, b, c', 'bc / a', 'Product of means = product of extremes'],
          ['Componendo-Dividendo', 'a / b = c / d', '(a+b)/(a−b) = (c+d)/(c−d)', 'Isolates x from (x+k)/(x−k)'],
          ['Cross-Multiplication', 'a x − c y = S₁, b x − d y = S₂', 'x = ∣c S₂ − d S₁∣ / ∣ad − bc∣', 'Income-expense in 15 seconds'],
          ['Simple Partnership', 'Same time T for all', 'P₁ : P₂ = C₁ : C₂', 'Profit directly follows capital ratio'],
          ['Compound Partnership', 'Different times T₁, T₂', 'P₁ : P₂ = C₁T₁ : C₂T₂', 'Convert all times to months first']
        ]
      },
      {
        title: 'Table 5.2: Average Shortcuts & Special Case Rules',
        headers: ['Scenario', 'Given Change', 'Direct Formula', 'Critical Watch-Out'],
        rows: [
          ['Basic Average', 'Sum S, count n', 'Avg = S / n', 'Never average averages directly'],
          ['Weighted Average', 'Groups (n₁, A₁), (n₂, A₂)', '(n₁A₁ + n₂A₂) / (n₁ + n₂)', 'Equal weight only when n₁ = n₂'],
          ['New Member Joins', 'n items avg A → n+1 avg A+d', 'New = A + (n + 1)d', 'Use (n+1), not n, for new count'],
          ['Member Leaves', 'n items avg A → n−1 avg A+d', 'Left = A − (n − 1)d', 'Leaving raises avg ⇒ left < A'],
          ['Item Replaced', 'n items, avg rises by d', 'New − Old = n × d', 'Group size n remains unchanged'],
          ['Wrong Entry Fixed', 'Wrong w read as actual c', 'ΔAvg = (c − w) / n', 'Add positive if true > misread'],
          ['Consecutive AP', 'First F, last L', 'Avg = (F + L) / 2', 'Equals median for any AP'],
          ['Batting Average', 'n-th score R raises avg by d', 'A_old = R − nd; A_new = R − (n−1)d', 'Exclude not-out innings if stated'],
          ['Bowling Average', 'w wkts avg a; takes k for r', '(aw + r) / (w + k) = a_new', 'Improvement means avg DECREASES'],
          ['Overlapping Term', 'Total N, first k, last N−k+1', 'Mid = S_first + S_last − S_total', 'Middle term was counted twice']
        ]
      },
      {
        title: 'Table 5.3: Mixture, Alligation & Repeated Replacement Matrix',
        headers: ['Problem Type', 'What Stays Constant', 'Alligation / Algebraic Rule', 'Classic Bank Exam Trap'],
        rows: [
          ['Mix 2 Prices (C, D → M)', 'Total cost value', 'Qty(C):Qty(D) = (D−M) : (M−C)', 'Convert SP to CP before diagram'],
          ['Water at Tk. 0 in Milk', 'Milk cost', 'Water:Milk = (CP_milk−M) : M', 'Profit x% selling at CP ⇒ W:M = x:100'],
          ['Adding Water Only', 'Pure milk volume', 'M₁% × V₁ = M₂% × V₂', 'Do not equate % values directly'],
          ['Adding Pure Milk Only', 'Water volume', 'W₁% × V₁ = W₂% × V₂', 'Solve for V₂, then added = V₂ − V₁'],
          ['Mixing Equal Vessels', 'Each vessel vol = V', 'Average of milk fractions', 'Equalize ratio-sum totals first'],
          ['Mixing Unequal Vessels', 'Combined vol V₁+V₂', '(V₁p₁ + V₂p₂) / (V₁ + V₂)', 'Weight by vessel volumes'],
          ['Replace x L × n (pure)', 'Total vol V unchanged', 'Pure Left = V × (1 − x/V)ⁿ', 'Count "2 more times" ⇒ n = 3!'],
          ['Replace x L × n (mixed)', 'Total vol V unchanged', 'Pure Left = P₀ × (1 − x/V)ⁿ', 'Start with P₀, NOT total V'],
          ['Find Replaced Vol x', 'Pure/Total = (1−x/V)ⁿ', 'x = V × (1 − ⁿ√(Pure/Total))', 'Read total cycle count n carefully'],
          ['Alligation on Avg/Rate', 'Weighted sum', 'n₁:n₂ = ∣A₂−A∣ : ∣A−A₁∣', 'Ratio gives counts/weights (not sum)']
        ]
      }
    ],
    formulas: [
      { name: 'Compound & Proportional Division', eq: 'A_share = [[a|a + b + c]] × Total', note: 'Always simplify a:b:c to lowest integers first.' },
      { name: 'Fourth & Mean Proportional', eq: 'x_4 = [[bc|a]],   x_mean = √(ab)', note: 'For a : b :: c : x_4 and a : x_mean :: x_mean : b.' },
      { name: 'Componendo–Dividendo', eq: '[[a|b]] = [[c|d]]  ⇒  [[a + b|a − b]] = [[c + d|c − d]]', note: 'Instant solver for symmetric linear ratios.' },
      { name: 'Cross-Multiplication (Income–Expense)', eq: 'x = [[∣c S_2 − d S_1∣|∣ad − bc∣]]', note: 'Finds 1 unit of income for a x − c y = S_1, b x − d y = S_2.' },
      { name: 'Partnership Profit Split', eq: 'P_1 : P_2 = (C_1 × T_1) : (C_2 × T_2)', note: 'Deduct working-partner salary FIRST; keep T in months.' },
      { name: 'Weighted Average', eq: 'A_avg = [[n_1 A_1 + n_2 A_2 + ... + n_k A_k|n_1 + n_2 + ... + n_k]]', note: 'Exact mean across unequal group sizes.' },
      { name: 'Replacement Shift Formula', eq: 'New = Old + n × (ΔAvg)', note: 'ΔAvg is positive when average increases, negative when it drops.' },
      { name: 'Wrong Entry Correction', eq: 'A_true = A_wrong + [[True − Misread|n]]', note: 'Handles multiple wrong entries via ΣTrue − ΣMisread.' },
      { name: 'Rule of Alligation', eq: '[[Qty_C|Qty_D]] = [[D − M|M − C]]', note: 'C ≤ M ≤ D; all three values must share the same basis (CP or %).' },
      { name: 'Repeated Replacement Formula', eq: 'Pure_Left = V × (1 − [[x|V]])^n', note: 'Pure volume remaining after n cycles of replacing x out of V.' }
    ],
    workedExamples: [
      {
        title: 'Example 5.1: Income–Expense Cross-Multiplication Method',
        problem: 'The monthly incomes of A and B are in the ratio `5 : 3`, and their monthly expenses are in the ratio `9 : 5`. If each saves `Tk. 2,600` per month, find the monthly income of A and B.',
        steps: `Given Data:
Income ratio = \`5 : 3\` (let incomes be \`5x\` and \`3x\`)
Expense ratio = \`9 : 5\`
Savings: \`S_1 = Tk. 2,600\`, \`S_2 = Tk. 2,600\`

Formula:
1 income unit \`x\` = [[∣c S_2 − d S_1∣|∣ad − bc∣]]

Step 1 — Compute cross-product of ratio terms:
∣(5 × 5) − (3 × 9)∣ = ∣25 − 27∣ = 2

Step 2 — Compute cross-product with savings:
∣(9 × 2,600) − (5 × 2,600)∣ = 2,600 × (9 − 5) = 2,600 × 4 = 10,400

Step 3 — Solve for 1 unit \`x\` and incomes:
x = [[10,400|2]] = 5,200
A’s income = \`5 × 5,200 = Tk. 26,000\`
B’s income = \`3 × 5,200 = Tk. 15,600\`

Check: Expenses are \`23,400\` and \`13,000\`; ratio = [[23,400|13,000]] = [[9|5]] (exact!).

Answer: A = ==Tk. 26,000==, B = ==Tk. 15,600==.`,
        shortcut: 'When both savings are equal (`S`), simplify numerator to `S × ∣c − d∣` = `2,600 × 4 = 10,400`, divide by `∣25 − 27∣ = 2` ⇒ `x = 5,200` in 8 seconds!'
      },
      {
        title: 'Example 5.2: Coin Ratio & Total Value Conversion',
        problem: 'A bag contains `Tk. 1`, `50-paisa`, and `25-paisa` coins in the ratio `5 : 6 : 8`. If the total value of the money in the bag is `Tk. 210`, find the number of coins of each type and the total coin count.',
        steps: `Given Data:
Denominations: \`Tk. 1\`, \`Tk. 0.50\`, \`Tk. 0.25\`
Count ratio = \`5 : 6 : 8\`
Total value = \`Tk. 210\`

Formula:
Total Value = \`(Count × Denomination in Tk.)\` summed over all types

Step 1 — Write count of coins in terms of \`k\`:
\`Tk. 1\` coins = \`5k\`, \`50-paisa\` coins = \`6k\`, \`25-paisa\` coins = \`8k\`

Step 2 — Convert counts into Taka values:
Value = \`5k(1) + 6k(0.50) + 8k(0.25) = 5k + 3k + 2k = 10k\`

Step 3 — Equate to total value \`Tk. 210\`:
10k = 210 ⇒ k = [[210|10]] = 21

Step 4 — Find each coin count:
• \`Tk. 1\` coins = \`5 × 21 = 105\` (worth \`Tk. 105\`)
• \`50-paisa\` coins = \`6 × 21 = 126\` (worth \`Tk. 63\`)
• \`25-paisa\` coins = \`8 × 21 = 168\` (worth \`Tk. 42\`)
• Total coins = \`105 + 126 + 168 = 399\`

Answer: \`105\`, \`126\`, \`168\` coins (Total = ==399 coins==).`,
        shortcut: 'Never divide `210` by `5 + 6 + 8 = 19`! Value sum is `5 + 3 + 2 = 10`, so `k = 21`, total coins = `19 × 21 = 399`.'
      },
      {
        title: 'Example 5.3: Partnership with Active Salary & Mid-Year Capital Changes',
        problem: 'A and B start a business investing `Tk. 40,000` and `Tk. 60,000` respectively. A is an active partner and receives a salary of `Tk. 1,500` per month from the annual profit. After `4` months, A withdraws `Tk. 10,000`, and after `6` months from the start, B adds `Tk. 20,000`. If the total profit at the end of the year is `Tk. 142,000`, find the total amount received by A and by B.',
        diagram: 'fig-bm-ratio-mix',
        steps: `Given Data:
Total annual profit = \`Tk. 142,000\`, Period = \`12 months\`
A’s active salary = \`Tk. 1,500/month\`
A: \`40,000\` for \`4 mo\`, then \`30,000\` for \`8 mo\`
B: \`60,000\` for \`6 mo\`, then \`80,000\` for \`6 mo\`

Formula:
Remaining Profit = \`Total Profit − Annual Salary\`
Profit Ratio = \`(Sum of Capital × Months)_A : (Sum of Capital × Months)_B\`

Step 1 — Deduct active partner A’s annual salary FIRST:
Annual salary of A = \`1,500 × 12 = Tk. 18,000\`
Distributable profit = \`142,000 − 18,000 = Tk. 124,000\`

Step 2 — Calculate effective capital-months:
A = \`(40,000 × 4) + (30,000 × 8) = 160,000 + 240,000 = 400,000\`
B = \`(60,000 × 6) + (80,000 × 6) = 360,000 + 480,000 = 840,000\`

Step 3 — Simplify ratio:
A : B = \`400,000 : 840,000 = 40 : 84 = 10 : 21\` (sum = \`31\` units)

Step 4 — Split distributable profit \`Tk. 124,000\`:
1 unit = [[124,000|31]] = Tk. 4,000
A’s profit share = \`10 × 4,000 = Tk. 40,000\`
A’s total received = \`40,000 + 18,000 = Tk. 58,000\`
B’s total received = \`21 × 4,000 = Tk. 84,000\`

Answer: A receives ==Tk. 58,000==, B receives ==Tk. 84,000==.`,
        shortcut: 'Drop common zeros (`0000`) immediately: A = `4×4 + 3×8 = 40`, B = `6×6 + 8×6 = 84` ⇒ `10 : 21`!'
      },
      {
        title: 'Example 5.4: Batting Average Jump & Wrong Entry Correction',
        problem: '(a) A batsman scores `87` runs in his `17th` inning and thereby increases his average by `3` runs. What is his new average? (b) The average of `20` numbers was calculated as `45`. Later it was found that two numbers `64` and `85` were misread as `46` and `23`. Find the correct average.',
        steps: `Part (a) — Batting Average:
Given Data: \`17th\` inning score = \`87\`, increase in average \`d = +3\`.
Let average after \`16\` innings be \`x\`.
Formula: \`Total Runs after 17 = 16x + 87 = 17(x + 3)\`

Step 1 — Solve for old average \`x\`:
\`16x + 87 = 17x + 51\`
⇒ \`x = 87 − 51 = 36\`

Step 2 — Find new average after \`17\` innings:
New Avg = \`36 + 3\` = ==39==
(Check: \`16 × 36 + 87 = 576 + 87 = 663 = 17 × 39\`).

Part (b) — Wrong Entry Correction:
Given Data: \`n = 20\`, \`A_wrong = 45\`, True = \`64, 85\`, Misread = \`46, 23\`.
Formula: A_true = A_wrong + [[ΣTrue − ΣMisread|n]]

Step 3 — Find net discrepancy:
\`ΣTrue = 64 + 85 = 149\`
\`ΣMisread = 46 + 23 = 69\`
Net error = \`149 − 69 = +80\`

Step 4 — Correct the average:
A_true = 45 + [[80|20]] = 45 + 4 = ==49==

Answer: (a) New batting average = ==39==; (b) Correct average = ==49==.`,
        shortcut: 'Part (a): `New Avg = R − (n − 1)d = 87 − 16×3 = 39`! Part (b): Only divide the difference `+80` by `20` — never compute `20 × 45 = 900`!'
      },
      {
        title: 'Example 5.5: Repeated Removal & Replacement of Pure Liquid',
        problem: 'A container holds `80 L` of pure milk. From this container, `8 L` of milk is taken out and replaced by water. This process is repeated `2` more times. How much pure milk is left in the container, and what is the final ratio of milk to water?',
        steps: `Given Data:
Initial pure milk \`V = 80 L\`
Replaced each time \`x = 8 L\`
Number of operations \`n = 1 + 2 = 3\` (crucial: "repeated 2 more times"!)

Formula:
Pure Remaining = V × (1 − [[x|V]])^n

Step 1 — Calculate retention factor per cycle:
1 − [[8|80]] = 1 − [[1|10]] = [[9|10]] = 0.9

Step 2 — Raise retention factor to power \`n = 3\`:
([[9|10]])^3 = [[729|1000]] = 0.729

Step 3 — Compute remaining pure milk:
Pure Milk = 80 × [[729|1000]] = [[58,320|1000]] = ==58.32 L==

Step 4 — Compute water and ratio:
Water = \`80 − 58.32 = 21.68 L\`
Milk : Water = \`729 : (1000 − 729)\` = ==729 : 271==

Answer: Pure milk left = ==58.32 L==, final Milk : Water ratio = ==729 : 271==.`,
        shortcut: 'Since `8 / 80 = 1/10`, each cycle keeps `9/10`. After 3 cycles, fraction is `729/1000`, so ratio Milk : Water is immediately `729 : (1000 − 729) = 729 : 271`!'
      }
    ],
    setterTraps: [
      'Repeated Replacement "more times" trap: "8 L drawn and replaced, repeated 2 MORE times" means **n = 3** (not n = 2)! Always read whether total operations or *additional* operations are stated (বাংলা সতর্কতা: "আরও ২ বার" মানে মোট ৩ বার!).',
      'Active Partner Salary Order trap: Never split total profit first and add salary later — you MUST **deduct the active partner’s salary/commission FIRST**, then divide only the remaining profit in the capital-time ratio.',
      'Alligation SP vs CP Basis trap: Mixing milk at CP and selling the mixture at CP with 25% profit works directly as `W : M = 25 : 100 = 1 : 4`. If the question states a **different Selling Price**, ALWAYS convert SP to CP before drawing the Alligation cross!',
      'Averaging Averages trap: Going at 40 km/h and returning at 60 km/h, or combining two classes of unequal sizes — never take `(A₁ + A₂)/2`! Always use **Weighted Average** (or `2xy/(x+y)` for equal distances).',
      'Partnership Time Wording trap: Check whether the question asks **"after how many months did B join?"** (`12 − t`) or **"for how many months did B invest?"** (`t`). Many candidates solve `t = 8` correctly and mistakenly tick `8` instead of `4`!',
      'Bowling Average Direction trap: "Bowling average improves by 0.5" means the average **DECREASES** by 0.5 (`a_new = a_old − 0.5`), whereas batting improvement **INCREASES** the average!'
    ],
    uncommonFramework: '5-Step Attack Framework for Unseen Bank Written Problems (Ch. 5):\n1) Ratio/Income–Expense: Identify the **invariant quantity** (total sum, age/share difference, or constant saving). Label multipliers `x, y` cleanly or show cross-multiplication verification.\n2) Partnership: Draw a quick month-by-month capital line (`0→4→12`), deduct any salary/charity/tax FIRST, convert all durations to months, and state the final requested quantity (share vs total including salary; months invested vs months after start).\n3) Average/Cricket: Anchor on `Total Sum = Average × Count`. Check for "not out" innings in batting, decreasing direction in bowling, and whether group size becomes `n`, `n+1`, or `n−1`.\n4) Mixture/Vessel: Track the **component NOT being added** (`Milk = constant` when adding water). For vessel-mixing, write exact fraction of milk per vessel and weight by volume.\n5) Repeated Replacement: Distinguish starting with pure liquid (`V`) vs already-mixed liquid (`P₀`), count total cycles `n` carefully, and verify final `Milk + Water = V`.',
    mcqs: [
      {
        q: 'If A : B = 3 : 4 and B : C = 6 : 7, what is A : B : C?',
        options: ['3 : 4 : 7', '9 : 12 : 14', '6 : 12 : 14', '9 : 8 : 14'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Common term is `B` (`4` and `6`). `LCM(4, 6) = 12`.\nScale `A : B = 3 : 4` by `3` ⇒ `9 : 12`.\nScale `B : C = 6 : 7` by `2` ⇒ `12 : 14`.\nCombining gives ==9 : 12 : 14==.'
      },
      {
        q: 'What is the fourth proportional to 6, 8, and 15?',
        options: ['18', '20', '22', '24'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Fourth proportional x = [[b × c|a]] = [[8 × 15|6]] = [[120|6]] = ==20==.'
      },
      {
        q: 'The mean proportional between 9 and 16 is:',
        options: ['11', '12', '12.5', '14'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Mean proportional = `√(a × b) = √(9 × 16) = √144` = ==12==.'
      },
      {
        q: 'If (x + 5) / (x − 5) = 3 / 2, what is the value of x?',
        options: ['15', '20', '25', '30'],
        ans: 2,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'By Componendo–Dividendo: [[2x|10]] = [[3 + 2|3 − 2]] = [[5|1]].\n⇒ [[x|5]] = 5 ⇒ `x` = ==25==.\n(Check: `30 / 20 = 3 / 2`.)'
      },
      {
        q: 'A bag has Tk. 1, 50-paisa, and 25-paisa coins in the ratio 2 : 3 : 4 totaling Tk. 180. How many 50-paisa coins are in the bag?',
        options: ['80', '100', '120', '160'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Value in Tk.: `2k(1) + 3k(0.5) + 4k(0.25) = 2k + 1.5k + k = 4.5k`.\n`4.5k = 180 ⇒ k = 40`.\n`50-paisa` coins = `3 × 40` = ==120==.'
      },
      {
        q: 'Monthly incomes of P and Q are in ratio 4 : 3 and expenses in ratio 3 : 2. If each saves Tk. 6,000, what is P’s income?',
        options: ['Tk. 18,000', 'Tk. 20,000', 'Tk. 24,000', 'Tk. 30,000'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Notice both ratio drops are equal: `4 − 3 = 1` and `3 − 2 = 1`.\nSo `1 unit = Tk. 6,000`.\nP’s income = `4 × 6,000` = ==Tk. 24,000==.'
      },
      {
        q: 'Two numbers are in the ratio 3 : 5. If 9 is subtracted from each, the new ratio is 12 : 23. What is the smaller number?',
        options: ['27', '33', '49', '55'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Let numbers be `3x` and `5x`.\n[[3x − 9|5x − 9]] = [[12|23]]\n⇒ `69x − 207 = 60x − 108` ⇒ `9x = 99` ⇒ `x = 11`.\nSmaller number = `3 × 11` = ==33==.'
      },
      {
        q: 'A invests Tk. 35,000 for 12 months and B invests Tk. 45,000 for 8 months. Out of a profit of Tk. 52,000, what is A’s share?',
        options: ['Tk. 24,000', 'Tk. 26,000', 'Tk. 28,000', 'Tk. 30,000'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'Profit ratio `A : B = (35 × 12) : (45 × 8) = 420 : 360 = 7 : 6` (sum = `13`).\nA’s share = [[7|13]] × 52,000 = `7 × 4,000` = ==Tk. 28,000==.'
      },
      {
        q: 'A starts a business with Tk. 50,000. After some months, B joins with Tk. 75,000. If the annual profit is shared equally between them, after how many months did B join?',
        options: ['3 months', '4 months', '6 months', '8 months'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'For equal annual profit, capital-months must be equal:\n`50,000 × 12 = 75,000 × t`\n⇒ `t` = [[600,000|75,000]] = `8 months` invested.\nSo B joined after `12 − 8` = ==4 months==.'
      },
      {
        q: 'A starts a business with Tk. 60,000. After some months, B joins with Tk. 90,000. If annual profit is divided in ratio 4 : 3, after how many months did B join?',
        options: ['4 months', '6 months', '8 months', '9 months'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Let B stay for `t` months.\n[[60,000 × 12|90,000 × t]] = [[4|3]] ⇒ [[8|t]] = [[4|3]] ⇒ `t = 6` months.\nSo B joined after `12 − 6` = ==6 months==.'
      },
      {
        q: 'A and B invest in ratio 5 : 4. A is active and gets 10% of total profit as salary first; remaining profit is split in ratio 5 : 4. If total profit is Tk. 90,000, what does A receive in total?',
        options: ['Tk. 45,000', 'Tk. 50,000', 'Tk. 54,000', 'Tk. 55,000'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'A’s salary = `10%` of `90,000 = Tk. 9,000`.\nRemaining = `90,000 − 9,000 = Tk. 81,000`.\nA’s profit share = [[5|9]] × 81,000 = `45,000`.\nTotal for A = `9,000 + 45,000` = ==Tk. 54,000==.'
      },
      {
        q: 'The average of 12 numbers is 25. If one number is excluded, the average becomes 23. What is the excluded number?',
        options: ['45', '47', '49', '51'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Excluded number = `Old Sum − New Sum = (12 × 25) − (11 × 23) = 300 − 253` = ==47==.\nShortcut: `25 + 11 × 2 = 47`.'
      },
      {
        q: 'Average weight of 8 men increases by 1.5 kg when one man weighing 65 kg is replaced by a new man. What is the new man’s weight?',
        options: ['71 kg', '75 kg', '77 kg', '80 kg'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'New weight = `Old + n × ΔAvg = 65 + (8 × 1.5) = 65 + 12` = ==77 kg==.'
      },
      {
        q: 'The average of 11 results is 50. Average of the first 6 is 49 and that of the last 6 is 52. Find the 6th result.',
        options: ['52', '54', '56', '58'],
        ans: 2,
        tag: 'IBA',
        examTag: 'IBA',
        exp: '`6th` result = `Sum(first 6) + Sum(last 6) − Sum(all 11)`\n= `(6 × 49) + (6 × 52) − (11 × 50) = 294 + 312 − 550` = ==56==.'
      },
      {
        q: 'A batsman’s average in 10 innings is 32. How many runs must he score in his 11th inning to raise his average to 36?',
        options: ['68', '72', '76', '80'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'Required runs = `(11 × 36) − (10 × 32) = 396 − 320` = ==76==.\nShortcut: `32 + 11 × 4 = 76`.'
      },
      {
        q: 'A bowler has an average of 12.4 runs per wicket. He takes 5 wickets for 26 runs in his next match, improving his average by 0.4. How many wickets had he taken before the match?',
        options: ['75', '80', '85', '90'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'New average = `12.4 − 0.4 = 12.0`.\nLet old wickets = `w`.\n`12.4w + 26 = 12(w + 5) = 12w + 60`\n⇒ `0.4w = 34` ⇒ `w` = [[34|0.4]] = ==85==.'
      },
      {
        q: 'In what ratio must rice at Tk. 60/kg be mixed with rice at Tk. 80/kg so that the mixture is worth Tk. 68/kg?',
        options: ['2 : 3', '3 : 2', '4 : 3', '3 : 4'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'By Rule of Alligation:\n`Qty(60) : Qty(80) = (80 − 68) : (68 − 60) = 12 : 8` = ==3 : 2==.'
      },
      {
        q: 'In what ratio must water be mixed with milk to gain 25% by selling the mixture at cost price?',
        options: ['1 : 3', '1 : 4', '1 : 5', '2 : 5'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Selling at CP yields `25%` gain purely from free water!\nSo `Water : Milk = 25 : 100` = ==1 : 4==.'
      },
      {
        q: 'A 60 L mixture contains milk and water in the ratio 2 : 1. How much water must be added to change the ratio to 1 : 2?',
        options: ['30 L', '45 L', '60 L', '75 L'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Initial: Milk = [[2|3]] × 60 = `40 L`, Water = `20 L`.\nAdding water leaves Milk FIXED at `40 L`.\nFor new ratio `1 : 2`, Water must be `2 × 40 = 80 L`.\nWater to add = `80 − 20` = ==60 L==.'
      },
      {
        q: 'A cask contains 40 L of pure wine. 4 L is withdrawn and replaced with water; this is done once more. How much wine remains?',
        options: ['32.0 L', '32.4 L', '32.8 L', '33.2 L'],
        ans: 1,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Total operations `n = 2`.\nWine left = 40 × (1 − [[4|40]])^2 = 40 × ([[9|10]])^2 = 40 × 0.81 = ==32.4 L==.'
      }
    ],
    written: [
      {
        q: 'The incomes of X and Y are in the ratio 3 : 2 and their expenditures are in the ratio 5 : 3. If X saves Tk. 10,000 and Y saves Tk. 8,000 per month, find their monthly incomes and expenditures.',
        marks: 10,
        framework: '1) Define incomes (3x, 2x) and expenditures (5y, 3y) → 2) Form two linear equations → 3) Solve by elimination → 4) Verify savings and ratios',
        modelAnswer: `Given Data:
Income ratio X : Y = \`3 : 2\`; Expenditure ratio X : Y = \`5 : 3\`
Savings: X = \`Tk. 10,000\`, Y = \`Tk. 8,000\`

Step 1 — Form equations:
Let monthly incomes be \`3x\` and \`2x\`, and expenditures be \`5y\` and \`3y\`.
(i) \`3x − 5y = 10,000\`
(ii) \`2x − 3y = 8,000\`

Step 2 — Eliminate \`y\`:
Multiply (i) by \`3\`: \`9x − 15y = 30,000\`
Multiply (ii) by \`5\`: \`10x − 15y = 40,000\`
Subtract the first from the second:
\`x = 40,000 − 30,000 = 10,000\`

Step 3 — Find \`y\`:
Substitute \`x = 10,000\` in (ii):
\`20,000 − 3y = 8,000 ⇒ 3y = 12,000 ⇒ y = 4,000\`

Step 4 — Compute incomes and expenditures:
• X’s income = \`3 × 10,000 = Tk. 30,000\`; expenditure = \`5 × 4,000 = Tk. 20,000\` (saving = \`10,000\`)
• Y’s income = \`2 × 10,000 = Tk. 20,000\`; expenditure = \`3 × 4,000 = Tk. 12,000\` (saving = \`8,000\`)

Answer: Incomes = ==Tk. 30,000 and Tk. 20,000==; Expenditures = ==Tk. 20,000 and Tk. 12,000==.`
      },
      {
        q: 'A, B, and C enter into a partnership with capitals Tk. 50,000, Tk. 60,000, and Tk. 40,000 respectively. A is the managing partner and gets 12% of total annual profit as salary. After 4 months, C adds Tk. 30,000, while after 6 months, B withdraws Tk. 20,000. If total profit at year end is Tk. 200,000, calculate the exact share received by each partner.',
        marks: 10,
        diagram: 'fig-bm-ratio-mix',
        framework: '1) Deduct 12% salary for A FIRST → 2) Compute capital-months for A, B, C → 3) Reduce ratio → 4) Split net profit and add A’s salary back',
        modelAnswer: `Given Data:
Total profit = \`Tk. 200,000\`; A’s salary = \`12%\` of profit.
A: \`50,000\` for \`12 mo\`.
B: \`60,000\` for \`6 mo\`, then \`40,000\` for \`6 mo\`.
C: \`40,000\` for \`4 mo\`, then \`70,000\` for \`8 mo\`.

Step 1 — Deduct A’s management salary FIRST:
A’s salary = \`0.12 × 200,000 = Tk. 24,000\`
Distributable profit = \`200,000 − 24,000 = Tk. 176,000\`

Step 2 — Calculate effective capital-months:
A = \`50,000 × 12 = 600,000\`
B = \`(60,000 × 6) + (40,000 × 6) = 360,000 + 240,000 = 600,000\`
C = \`(40,000 × 4) + (70,000 × 8) = 160,000 + 560,000 = 720,000\`

Step 3 — Simplify ratio:
A : B : C = \`600,000 : 600,000 : 720,000 = 5 : 5 : 6\` (sum = \`16\` units)

Step 4 — Split distributable profit \`Tk. 176,000\`:
1 unit = [[176,000|16]] = Tk. 11,000
• A’s profit share = \`5 × 11,000 = Tk. 55,000\`; A’s total = \`24,000 + 55,000\` = ==Tk. 79,000==
• B’s total = \`5 × 11,000\` = ==Tk. 55,000==
• C’s total = \`6 × 11,000\` = ==Tk. 66,000==

Check Sum: \`79,000 + 55,000 + 66,000 = 200,000\` (exact!).

Answer: A = ==Tk. 79,000==, B = ==Tk. 55,000==, C = ==Tk. 66,000==.`
      },
      {
        q: 'Two vessels A and B contain milk and water mixed in the ratios 5 : 2 and 7 : 6 respectively. Find the ratio in which these two mixtures should be mixed to obtain a new mixture containing milk and water in the ratio 8 : 5.',
        marks: 10,
        diagram: 'fig-math-alligation-work',
        framework: '1) Convert each ratio to milk fraction (same denominator!) → 2) Apply Rule of Alligation cross → 3) Simplify resulting fraction ratio → 4) Cross-check using weighted average',
        modelAnswer: `Given Data:
Vessel A milk fraction = [[5|5 + 2]] = [[5|7]]
Vessel B milk fraction = [[7|7 + 6]] = [[7|13]]
Target mixture milk fraction = [[8|8 + 5]] = [[8|13]]

Formula:
By Rule of Alligation, \`Qty(A) : Qty(B) = (Mean − B) : (A − Mean)\` (since [[5|7]] > [[8|13]] > [[7|13]]).

Step 1 — Compute absolute differences:
• \`Mean − B\` = [[8|13]] − [[7|13]] = [[1|13]]
• \`A − Mean\` = [[5|7]] − [[8|13]] = [[65 − 56|91]] = [[9|91]]

Step 2 — Take the ratio and simplify:
\`Qty(A) : Qty(B)\` = [[1|13]] : [[9|91]]
Multiply both sides by \`91\`:
= \`7 : 9\`

Step 3 — Verification:
From \`7 L\` of A: milk = \`5 L\`, water = \`2 L\`.
From \`9 L\` of B: milk = [[63|13]], water = [[54|13]].
Total milk = 5 + [[63|13]] = [[128|13]]; Total water = 2 + [[54|13]] = [[80|13]].
Milk : Water = \`128 : 80 = 8 : 5\` (exact!).

Answer: Mix Vessel A and Vessel B in the ratio ==7 : 9==.`
      },
      {
        q: 'A vessel of 100 L capacity is filled with pure acid. 20 L of acid is drawn out and replaced by water. This operation is repeated twice more (3 operations in total). (a) Find the exact volume of pure acid left and the final acid-to-water ratio. (b) If a second 100 L vessel starts with 64% acid and undergoes 20 L replacement twice, find its final acid percentage.',
        marks: 10,
        framework: '1) Apply V(1−x/V)^n for pure vessel → 2) Compute final acid:water ratio → 3) Apply P₀(1−x/V)^n for pre-mixed vessel → 4) Contrast the two formulas',
        modelAnswer: `Part (a) — Pure Acid Vessel (\`V = 100 L, x = 20 L, n = 3\`):
Formula: Acid_Left = V × (1 − [[x|V]])^n

Step 1 — Compute retention factor:
1 − [[20|100]] = [[4|5]] = 0.8

Step 2 — Apply 3 operations:
Acid Left = 100 × ([[4|5]])^3 = 100 × [[64|125]] = ==51.2 L==
Water = \`100 − 51.2 = 48.8 L\`
Acid : Water = \`64 : (125 − 64)\` = ==64 : 61==

Part (b) — Pre-Mixed Vessel (\`V = 100 L, P_0 = 64 L, x = 20 L, n = 2\`):
Formula: Acid_Left = P_0 × (1 − [[x|V]])^n (start with \`P_0 = 64\`, NOT \`100\`!)

Step 3 — Apply 2 operations:
Acid Left = 64 × ([[4|5]])^2 = 64 × [[16|25]] = [[1,024|25]] = \`40.96 L\`
Since total volume is \`100 L\`, final acid concentration = ==40.96%==

Answer: (a) ==51.2 L== acid, ratio ==64 : 61==; (b) ==40.96%== acid.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: Time & Work, Pipes & Cisterns, MDH Chain Rule & Wages
  // =========================================================================
  {
    id: 'bm-ch6-time-work-pipes-wages',
    title: 'Chapter 6: Time & Work, Pipes & Cisterns, MDH Chain Rule & Wages',
    textbook: 'R.S. Aggarwal (Ch. 15, 16) • Khairul’s Bank Math • BB AD / Combined Bank SO / IBA',
    basicsBn: 'Traditional ভগ্নাংশ পদ্ধতি (`1/12 + 1/15`) পরীক্ষার হলে সময় নষ্ট ও যোগ-বিয়োগে ভুল করায়! তাই **Time & Work ও Pipes & Cisterns**-এ ব্যাংকের টপারদের একমাত্র হাতিয়ার হলো **LCM Total-Work Unit Method** — মোট কাজকে সময়ের `LCM` ধরে নিলে প্রতিটি কর্মীর/পাইপের দৈনিক কাজ **পূর্ণসংখ্যা (Integer Efficiency)** হয়ে যায়! **Pipes & Cisterns**-এ শুধু Inlet = `+` আর Outlet/Leak = `−`। সাথে **Efficiency ∝ 1/Time**, **Alternate-Day Cycle**, **MDH Chain Rule** (`M₁D₁H₁/W₁ = M₂D₂H₂/W₂`), **AND বনাম OR** এবং **Wages ∝ Work Done** (কখনো দিনসংখ্যা নয়!) জানলেই এই অধ্যায় থেকে ১০০% মার্কস নিশ্চিত।',
    sections: [
      {
        heading: 'LCM Total-Work Unit Method & Basic Combined Rates',
        body: 'Instead of computing messy reciprocal sums like `1/12 + 1/15 + 1/20`, set **Total Work = LCM of all individual times**. Every worker’s daily output becomes a clean positive integer called **efficiency (units/day)**.',
        diagram: 'fig-bm-work-pipes',
        bullets: [
          '**3-Step LCM Recipe**: (1) Take `W = LCM(T_A, T_B, T_C)`; (2) Find rates `E_A = W/T_A`, `E_B = W/T_B`, `E_C = W/T_C`; (3) Time together = `W / (E_A + E_B + E_C)`.',
          '**Two-Worker Instant Formula**: For quick 2-worker problems, T_together = [[ab|a + b]]. If `A+B` take `x` days and `A` alone takes `y` days, then `B` alone takes [[xy|y − x]].',
          '**Pairwise Sum Pattern (A+B, B+C, C+A)**: Adding all three daily rates yields **`2(A + B + C)`**. Divide by `2` to get `(A + B + C)`’s rate; then subtract each pair rate to isolate `A`, `B`, or `C` alone!',
          '**Partial Work Scaling**: If A finishes [[3|5]] of a work in `12` days, A’s full-work time is 12 × [[5|3]] = 20 days (multiply by the **reciprocal** of the fraction completed).',
          '**Remaining Work Tracking**: In multi-phase problems, subtract each phase’s units (`rate × days`) from total `W`, then divide the leftover units by the active team’s combined rate.',
          '**Zero-Fraction Advantage**: Even if you pick any *multiple* of the LCM as total work (e.g., `120` instead of `60`), every rate scales proportionally and the final time answer stays identical.'
        ]
      },
      {
        heading: 'Efficiency Ratio & Inverse Relationship with Time',
        body: 'Efficiency (work rate per unit time) and time taken to finish a fixed job are **inversely proportional** (`Efficiency × Time = Total Work = Constant`). Mastering percentage-efficiency wording eliminates the #1 bank-exam misreading trap.',
        bullets: [
          '**Inverse Ratio Rule**: If `Efficiency(A) : Efficiency(B) = p : q`, then `Time(A) : Time(B) = q : p` (only swap directly for **two** workers!).',
          '**Three-Worker Inverse Rule**: If `E_A : E_B : E_C = 2 : 3 : 4`, their time ratio is `1/2 : 1/3 : 1/4`, NOT `4 : 3 : 2`! Multiply by `LCM(2,3,4) = 12` to get **`6 : 4 : 3`**.',
          '**"Twice as Efficient" vs "200% More Efficient"**: "A is twice as efficient as B" ⇒ `E_A = 2 E_B` (`2 : 1`). "A is **200% more** efficient than B" ⇒ `E_A = (1 + 2) E_B = 3 E_B` (`3 : 1`)! Read "more" with extreme care.',
          '**"40% More Efficient" Conversion**: `E_A : E_B = 140 : 100 = 7 : 5`, so `T_A : T_B = 5 : 7`. Time difference of `2` units lets you find actual times immediately.',
          '**Total Work from Combined Time & Efficiency Ratio**: If `E_A : E_B = 5 : 4` and together they finish in `20` days, Total Work = `(5 + 4) × 20 = 180` units. So A alone takes `180/5 = 36` days and B takes `180/4 = 45` days.',
          '**A Takes x Days Less Than B**: If A is `k` times as fast as B and takes `d` days less, then `(k − 1)` ratio units = `d`, giving `T_A = d / (k − 1)` and `T_B = k × d / (k − 1)`.'
        ]
      },
      {
        heading: 'Leaving Before/After Completion & Alternate-Day Work Cycles',
        body: 'Two signature twists in BB AD and IBA exams are **(a) workers leaving mid-job** and **(b) workers taking turns on alternate days**. Both stay effortlessly clean inside the LCM framework.',
        bullets: [
          '**Leaving AFTER `k` Days**: Subtract the work done during the first `k` days from `W`. Divide the remaining work by the rate of the workers who stay until completion.',
          '**Leaving `k` Days BEFORE Completion (Ghost-Work Trick!)**: Instead of splitting the timeline backwards, pretend the departing worker **stayed for those last `k` days** — **ADD** `E_depart × k` to Total Work (or remaining work) and divide by ALL workers’ combined rate! This gives the total days directly.',
          '**Combining Both Types**: If A leaves after `d_1` days (subtract A’s work `E_A × d_1` from start) and B leaves `d_2` days before completion (add B’s ghost work `E_B × d_2`), carefully verify B’s total working days ≥ `0`.',
          '**Alternate-Day Cycle Method**: Compute work done in **one full cycle** (e.g., 2 days: A then B; or 3 days: A, B, C). Divide `W` by cycle output using **integer floor division** `q = ⌊W / cycle_work⌋`.',
          '**CRITICAL Remainder Rule**: After `q` complete cycles, **DO NOT divide the remainder by the cycle average**! Simulate the leftover work **day-by-day in exact turn order** (starting with whoever begins day 1).',
          '**Negative-Rate Alternate Cycles (Pipe Twist!)**: For alternate-hour **Fill (+) and Empty (−)** pipes, stop the cycle simulation **one fill-stroke short of full** (`W − Fill_rate`)! Once the tank hits full during a fill hour, the outlet never gets another turn to pull it back down.'
        ]
      },
      {
        heading: 'MDH Chain Rule, Contractor Delays & Food Provisions',
        body: 'When problems scale up or down workers (`M`), days (`D`), daily hours (`H`), efficiency (`E`), and work quantity (`W`), use the universal **MDH Chain Rule**: [[M_1 D_1 H_1 E_1|W_1]] = [[M_2 D_2 H_2 E_2|W_2]].',
        bullets: [
          '**Numerator vs Denominator Check**: Everything that **increases** output (`Men, Days, Hours, Efficiency`) sits in the **numerator**; the **Work itself** (`length, area, toys made, food eaten, walls built`) sits in the **denominator**!',
          '**Mixed Units Consistency**: Make sure units match on both sides — e.g., if `W_1` is in meters of road and `W_2` is in kilometers, convert both to meters.',
          '**Contractor "Extra Men" Problems**: Isolate the **remaining uncompleted work**! If `M` men worked `d_1` days out of deadline `D`, and `(M + ΔM)` men finish the rest in `d_2` days, remaining work = `(M + ΔM) × d_2`. Original `M` men would have taken `(M + ΔM) × d_2 / M` days.',
          '**Garrison / Hostel Food Provisions**: Total rations = `Initial_Men × Remaining_Days`. After `d` days, remaining food = `Initial_Men × (Total_Days − d)`. Divide by the new headcount (`Initial ± Change`) to find how long remaining food lasts.',
          '**Wages / Consumption Denominator Trap**: Total money paid or food cost behaves like **Work (`W`)** in the denominator: [[M_1 D_1|Wages_1]] = [[M_2 D_2|Wages_2]].',
          '**Sequential Join/Leave Contractor Timeline**: Track cumulative **man-days** (`Σ M_i × D_i`) and equate it to total required man-days `M × D`.'
        ]
      },
      {
        heading: 'Men–Women–Boys Equivalence (AND vs OR) & Work–Wages',
        body: 'Bank examiners love testing the logical distinction between **"OR"** (alternatives of equal total capacity) and **"AND"** (combined team working together). Similarly, **Work & Wages** tests whether you split pay by **actual work done** rather than time spent.',
        bullets: [
          '**"OR" Means Equivalence**: "`4` men **OR** `6` women finish in `20` days" means `4M = 6W` (i.e., **`2M = 3W`**). Convert the entire target team into one common unit (usually the smallest: women or boys) and apply `M_1 D_1 = M_2 D_2`.',
          '**"AND" Means Simultaneous Linear Equations**: "`2` men **AND** `3` women finish in `10` days; `3` men **AND** `2` women finish in `8` days" means `(2M + 3W) × 10 = (3M + 2W) × 8`. Solve for the ratio **`M : W`**, compute Total Work, then divide by the target team!',
          '**Shortcut for Converting `OR → AND`**: If `a` men OR `b` women take `D` days, then `x` men AND `y` women take [[D|(x/a) + (y/b)]] days! (Compute denominator carefully: `x/a + y/b`.)',
          '**Golden Rule of Work & Wages**: Money is divided strictly in proportion to **TOTAL WORK DONE**, **never** simply by days worked (unless all workers work together for the entire job, in which case ratio simplifies to **efficiency ratio**!).',
          '**Different Durations Wage Split**: If A (rate `E_A`) works `d_A` days and B (rate `E_B`) works `d_B` days, wages split in ratio **`(E_A × d_A) : (E_B × d_B)`**.',
          '**Paying an Outside Helper**: If A and B hire C to finish together in `d` days, C’s share of total wage = **Total Wage × [[Work done by C|Total Work]]** = `Total Wage × (d / T_C)`.'
        ]
      },
      {
        heading: 'Pipes & Cisterns: Inlets, Outlets, Leaks & Fractional Fills',
        body: 'Pipes & Cisterns uses the **exact same LCM Total-Work engine** as Time & Work with one simple sign convention: **Inlet (filling) pipes are POSITIVE (`+`)**, and **Outlet / Leak (emptying) pipes are NEGATIVE (`−`)**.',
        bullets: [
          '**Net Rate Sign Rule**: If net rate `E_in − E_out > 0`, the cistern **fills**; if `< 0`, an already-filled/partially-filled cistern **empties** at speed `∣Net Rate∣`.',
          '**Finding Leak Time**: If an inlet fills in `x` hrs alone, and takes `y` hrs (`y > x`) with a leak, leak alone empties the full tank in [[xy|y − x]] hrs.',
          '**Leak Active on Part of Tank**: Always read carefully whether the question asks to empty a **full** tank, a **half-full** tank, or the **current water volume** (`Vol_current / E_leak`).',
          '**Capacity in Liters from Drain Rate**: If a leak drains `k` L/min and takes `T` minutes alone to empty the full tank, **Tank Capacity = `k × T` liters**! (Verify units match: L/min × min, L/hr × hr.)',
          '**Alternate-Hour Filling & Emptying Trap**: Suppose inlet `+a` and outlet `−b` open on alternate hours starting with inlet. Stop cycle count before the tank exceeds **`Capacity − a`**, because on the next fill hour it reaches full and the task ends immediately!',
          '**Pipe Diameter / Flow Rate Scaling**: Volume flow rate of a circular pipe is proportional to **`diameter^2` (`r^2`)**, NOT diameter! Doubling pipe diameter **quadruples (`4×`)** the filling rate and cuts fill time to **`1/4`**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 6.1: Time & Work LCM Shortcuts & Key Algebraic Relations',
        headers: ['Case', 'Given Information', 'Formula / LCM Rule', 'Exam Tip'],
        rows: [
          ['2 Workers Together', 'A takes a, B takes b', 'T = ab / (a + b)', 'Use LCM if 3+ workers'],
          ['Find 2nd Worker', 'A+B take x, A takes y', 'T_B = xy / (y − x)', 'Ensure y > x'],
          ['Pairwise Rates', 'A+B, B+C, C+A given', 'E(A+B+C) = Sum / 2', 'Never forget to divide by 2!'],
          ['Leave After k Days', 'A leaves after k days', 'Rem = W − k(E_A + ...)', 'Divide Rem by remaining rates'],
          ['Leave k Days Before', 'A leaves k days before end', 'T = (W + k × E_A) / E_all', 'Add ghost work of leaver'],
          ['Efficiency Ratio (2)', 'E_A : E_B = p : q', 'T_A : T_B = q : p', 'Swap only for 2 workers'],
          ['Efficiency Ratio (3)', 'E_A : E_B : E_C = 2:3:4', 'T_A:T_B:T_C = 6 : 4 : 3', 'Take LCM of rates for inverses'],
          ['x% More Efficient', 'A is 25% more efficient', 'E_A : E_B = 125:100 = 5:4', 'T_A : T_B = 4 : 5'],
          ['Wages (Same Time)', 'Work together full job', 'Wage ratio = E_A : E_B', 'Same as inverse time ratio'],
          ['Wages (Diff. Time)', 'A works d_A, B works d_B', 'Wage = (E_A·d_A):(E_B·d_B)', 'Wages ∝ actual work done']
        ]
      },
      {
        title: 'Table 6.2: MDH Chain Rule & Men–Women–Boys Equivalence Patterns',
        headers: ['Pattern', 'Equation', 'What to Convert / Track', 'Common Pitfall'],
        rows: [
          ['Basic MDH', 'M₁D₁H₁ / W₁ = M₂D₂H₂ / W₂', 'Put work W in denominator', 'Mixing hours & days'],
          ['With Efficiency', 'M₁D₁H₁E₁ / W₁ = M₂D₂H₂E₂ / W₂', 'Multiply E in numerator', 'Confusing "more" vs "times"'],
          ['Contractor Extra Men', 'Rem = (M + ΔM) × d_rem', 'Extra delay = (ΔM × d_rem)/M', 'Using total days instead of rem'],
          ['Food Provisions', 'M₁ × (D − d) = M₂ × D_new', 'Remaining food only!', 'Forgetting days d already elapsed'],
          ['OR Equivalence', 'aM = bW = cB', 'Express all in 1 unit (e.g., B)', 'Treating OR as AND'],
          ['AND Team Equations', '(a₁M+b₁W)D₁ = (a₂M+b₂W)D₂', 'Solve M : W ratio first', 'Skipping Total Work calculation'],
          ['OR → AND Shortcut', 'aM or bW in D days', 'T = D / (x/a + y/b)', 'Invert denominator cleanly'],
          ['Cost / Wage as Work', 'M₁D₁ / Cost₁ = M₂D₂ / Cost₂', 'Cost/wages in denominator', 'Putting wages in numerator'],
          ['Fraction of Job', 'f_1 done in d_1 days', 'Full time = d_1 / f_1', 'Leaving answer as partial days'],
          ['Pipe Diameter Flow', 'Flow ∝ d² (cross-section)', 'Time ∝ 1 / d²', 'Assuming Flow ∝ diameter']
        ]
      },
      {
        title: 'Table 6.3: Pipes & Cisterns Sign Rules & Special Scenarios',
        headers: ['Pipe Scenario', 'Sign / Rate Expression', 'Time / Capacity Formula', 'Key Trap to Avoid'],
        rows: [
          ['Two Inlets (+, +)', 'E = +E₁ + E₂', 'T = LCM / (E₁ + E₂)', 'Check min vs hr units'],
          ['Inlet + Outlet (+, −)', 'E = +E₁ − E₂', 'T = LCM / (E₁ − E₂)', 'If E₁ < E₂, tank empties'],
          ['Inlet + Leak', 'Leak = E_in − E_net', 'T_leak = xy / (y − x)', 'y is always slower time > x'],
          ['Full Tank + Leak Cap.', 'Drain rate k L/min', 'Cap = k × T_leak (liters)', 'Convert hr to min if k is L/min'],
          ['Open/Close Mid-Way', 'Phase 1 + Phase 2 = W', 'Subtract Phase 1 fill first', 'Check if tank partly full initially'],
          ['Alternate Fill/Empty', '2-hr cycle = +a − b', 'Stop cycles at ≥ W − a', 'Do NOT overshoot last fill turn!'],
          ['Half/Three-Quarter Fill', 'Target = f × LCM', 'Time = (f × W) / E_net', 'Match exact target fraction'],
          ['Two Inlets + 1 Outlet', 'E = +E₁ + E₂ − E₃', 'T = LCM / (E₁ + E₂ − E₃)', 'Outlet opens later ⇒ 2 phases'],
          ['Emptying Existing Water', 'Vol = f × W', 'T_empty = (f × W) / ∣E_net∣', 'Empty only present water, not W'],
          ['Relative Pipe Speeds', 'Pipe A is 3× Pipe B', 'E_A = 3, E_B = 1', 'A fills in 1/3 time of B']
        ]
      }
    ],
    formulas: [
      { name: 'Two-Worker Combined Time', eq: 'T_AB = [[a × b|a + b]]', note: 'Fastest formula when exactly two workers/inlets operate.' },
      { name: 'Missing Worker / Leak Time', eq: 'T_B = [[x × y|y − x]]', note: 'x = combined time (inlet+net), y = single worker (or inlet alone).' },
      { name: 'Pairwise Work Rate', eq: 'E_(A+B+C) = [[E_(AB) + E_(BC) + E_(CA)|2]]', note: 'Each worker appears twice across the three pairs.' },
      { name: 'Ghost-Work Formula (Leave Before End)', eq: 'T_total = [[W + k × E_leaver|E_all]]', note: 'Add back the units the early leaver missed in the final k days.' },
      { name: 'Inverse Efficiency Law', eq: '[[E_A|E_B]] = [[T_B|T_A]]', note: 'For 3 workers: T_A : T_B : T_C = (1/E_A) : (1/E_B) : (1/E_C).' },
      { name: 'MDH Universal Chain Rule', eq: '[[M_1 D_1 H_1 E_1|W_1]] = [[M_2 D_2 H_2 E_2|W_2]]', note: 'Work, area, output, and wages always sit in the denominator.' },
      { name: 'OR-to-AND Direct Shortcut', eq: 'T = [[D|(x/a) + (y/b)]]', note: 'When a men OR b women take D days; find x men AND y women.' },
      { name: 'Work & Wages Split', eq: 'Wage_A : Wage_B = (E_A × d_A) : (E_B × d_B)', note: 'Always proportional to actual units of work contributed.' },
      { name: 'Pipe Flow vs Diameter', eq: '[[Flow_1|Flow_2]] = ([[d_1|d_2]])^2', note: 'Cross-sectional area scales with square of diameter.' },
      { name: 'Cistern Capacity from Leak Rate', eq: 'Capacity = k_drain × T_leak', note: 'Ensure k_drain and T_leak share identical time units.' }
    ],
    workedExamples: [
      {
        title: 'Example 6.1: LCM Method with Workers Leaving After & Before Completion',
        problem: 'A, B, and C can complete a job in `12`, `15`, and `20` days respectively. All three start working together. After `3` days, A leaves the job, and B leaves `1` day before the completion of the job. In how many total days is the entire work completed?',
        diagram: 'fig-bm-work-pipes',
        steps: `Given Data:
Individual times: A = \`12 days\`, B = \`15 days\`, C = \`20 days\`
A leaves after \`3 days\`; B leaves \`1 day\` before completion.

Step 1 — Set Total Work = LCM(12, 15, 20):
\`W = 60 units\`
Daily efficiencies:
• \`E_A\` = [[60|12]] = \`5 units/day\`
• \`E_B\` = [[60|15]] = \`4 units/day\`
• \`E_C\` = [[60|20]] = \`3 units/day\`

Step 2 — Subtract Phase 1 (all 3 work for 3 days):
Work done = \`3 × (5 + 4 + 3) = 3 × 12 = 36 units\`
Remaining work = \`60 − 36 = 24 units\`

Step 3 — Apply Ghost-Work trick for B leaving 1 day early:
Remaining team is \`B + C\` (rate = \`4 + 3 = 7 units/day\`).
Add B’s missed last day (\`4 × 1 = 4 units\`):
Adjusted remaining work = \`24 + 4 = 28 units\`
Days after Phase 1 = [[28|7]] = \`4 days\`

Step 4 — Total completion time & verification:
Total time = \`3 + 4\` = ==7 days==
(Check: Days 1–3: A+B+C = \`36\`; Days 4–6: B+C = \`3×7 = 21\`; Day 7: C = \`3\`; Total = \`36 + 21 + 3 = 60\`!)

Answer: The entire work is completed in ==7 days==.`,
        shortcut: 'Leave **after** `k` days ⇒ **subtract**; leave **before** `k` days ⇒ **add** ghost work! Here `(60 − 36 + 4) / 7 = 4`, plus initial `3` = `7` days.'
      },
      {
        title: 'Example 6.2: Alternate-Day Work Cycle',
        problem: 'A alone can complete a piece of work in `12` days and B alone in `18` days. If they work on alternate days starting with A on Day 1, in how many days will the work be finished?',
        steps: `Given Data:
A = \`12 days\`, B = \`18 days\`, Alternate days starting with A.

Step 1 — LCM Total Work & Rates:
\`W = LCM(12, 18) = 36 units\`
\`E_A\` = [[36|12]] = \`3 units/day\`, \`E_B\` = [[36|18]] = \`2 units/day\`

Step 2 — Define 1 complete cycle (2 days):
Day 1 (A) + Day 2 (B) = \`3 + 2 = 5 units\` per \`2-day cycle\`.

Step 3 — Run full integer cycles:
Full cycles = \`⌊36 / 5⌋ = 7 cycles\`
Days elapsed = \`7 × 2 = 14 days\`
Work completed = \`7 × 5 = 35 units\`
Remaining work = \`36 − 35 = 1 unit\`

Step 4 — Finish remaining work in exact turn order:
Day 15 is **A’s turn** (rate = \`3 units/day\`).
Time for A to do \`1 unit\` = [[1|3]] day.
Total time = 14 + [[1|3]] = ==14 [[1|3]] days==

Answer: ==14 [[1|3]] days== (or [[43|3]] days).`,
        shortcut: 'Never divide `36` by average `2.5` (`14.4` days — WRONG!). Always simulate the leftover `1` unit on the next starter’s exact rate (`1/3`, giving `14 1/3`).'
      },
      {
        title: 'Example 6.3: MDH Chain Rule — Contractor Hiring Extra Men',
        problem: 'A contractor undertook to finish a project in `40` days and employed `100` men. After `35` days, he employed `100` additional men and completed the work exactly on time. If he had NOT employed the additional men, how many days behind schedule would the work have been finished?',
        steps: `Given Data:
Deadline = \`40 days\`; Initial men = \`100\`
After \`35 days\`, remaining deadline = \`40 − 35 = 5 days\`.
Total men during last \`5 days\` = \`100 + 100 = 200 men\`.

Formula:
Remaining Work = \`M_1 × D_1 = M_2 × D_2\`

Step 1 — Quantify remaining work in man-days:
Remaining work = \`200 men × 5 days = 1,000 man-days\`

Step 2 — Days required by original \`100\` men:
D_original = [[1,000|100]] = 10 days

Step 3 — Calculate delay behind schedule:
Delay = \`10 − 5\` = ==5 days==

Answer: The work would have finished ==5 days== behind schedule.`,
        shortcut: 'The extra `100` men worked `5` days — matching the original `100` men’s exact count — so without them, those `100` men need an extra `5` days!'
      },
      {
        title: 'Example 6.4: Men–Women–Boys Equivalence (OR → AND Conversion)',
        problem: '`4` men OR `6` women OR `12` boys can finish a work in `30` days. In how many days can `6` men, `3` women, and `6` boys working together finish the same work?',
        steps: `Given Data:
\`4M = 6W = 12B\` each finish in \`30 days\`.
Target team = \`6M + 3W + 6B\`.

Step 1 — Express everything in terms of the smallest unit (boys, \`B\`):
• \`4M = 12B ⇒ 1M = 3B\`
• \`6W = 12B ⇒ 1W = 2B\`

Step 2 — Compute Total Work in boy-days:
\`Total Work = 12B × 30 days = 360 boy-days\`

Step 3 — Convert the target team into boys:
\`6M + 3W + 6B = 6(3B) + 3(2B) + 6B = 18B + 6B + 6B = 30B\`

Step 4 — Find days required:
Days = [[360|30]] = ==12 days==

Answer: ==12 days==.`,
        shortcut: 'OR→AND formula works for 3 groups too: [[30|(6/4) + (3/6) + (6/12)]] = [[30|1.5 + 0.5 + 0.5]] = [[30|2.5]] = **12 days**!'
      },
      {
        title: 'Example 6.5: Pipes & Cisterns with Waste Pipe & Leak Time',
        problem: '(a) Pipe A fills a tank in `15` min, Pipe B fills in `20` min, and waste Pipe C empties the full tank in `30` min. If A and B run for `4` min and then C is also opened, find the total time to fill the tank. (b) An inlet fills a tank in `10` hrs, but due to a bottom leak it takes `12` hrs. How long will the leak alone take to empty the full tank?',
        steps: `Part (a) — Three-Pipe Two-Phase Fill:
Given Data: A = \`+15 min\`, B = \`+20 min\`, C = \`−30 min\`.

Step 1 — LCM Tank Capacity & Signed Rates:
\`W = LCM(15, 20, 30) = 60 units\`
\`E_A = +4\`, \`E_B = +3\`, \`E_C = −2\` units/min.

Step 2 — Phase 1 (A + B open for 4 min):
Filled = \`4 × (4 + 3) = 28 units\`
Remaining = \`60 − 28 = 32 units\`

Step 3 — Phase 2 (A + B + C all open):
Net rate = \`+4 + 3 − 2 = +5 units/min\`
Time for Phase 2 = [[32|5]] = \`6.4 min = 6 min 24 sec\`

Total time = \`4 min + 6 min 24 sec\` = ==10 min 24 sec==

Part (b) — Leak Time:
Formula: T_leak = [[x × y|y − x]] (or LCM: \`LCM(10, 12) = 60\`; Inlet \`+6\`, Net \`+5\` ⇒ Leak = \`−1\` u/hr).
T_leak = [[10 × 12|12 − 10]] = [[120|2]] = ==60 hours==

Answer: (a) ==10 min 24 sec==; (b) ==60 hours==.`,
        shortcut: 'Convert decimal minutes cleanly: `0.4 min = 0.4 × 60 = 24 sec` (NOT `40 sec`!).'
      }
    ],
    setterTraps: [
      'Wages by Days Trap: Never split payment by number of days worked when workers have different speeds! Wages ALWAYS split by **total work done (`E × days`)**.',
      'Alternate-Day Cycle Average Trap: Dividing remaining work by average output per day gives wrong fractions! Always complete **integer full cycles** first, then step through the remainder day-by-day in exact turn order.',
      'Alternate Fill/Empty Overshoot Trap: When an inlet (`+a`) and outlet (`−b`) alternate hours, NEVER divide full capacity `W` by `(a − b)`! Stop cycles at **`W − a`** so the final fill hour tops off the tank immediately (বাংলা সতর্কতা: শেষ ভরাট ঘণ্টার পর আউটলেট আর চলবে না!)।',
      '"Twice as Fast" vs "200% More Efficient" Trap: "Twice as fast" = `2 : 1`, whereas "200% more efficient" = `(100 + 200) : 100 = 3 : 1`! Similarly, "50% more efficient" = `3 : 2`.',
      'Decimal Minutes Conversion Trap: `6.4 minutes` is **`6 min 24 sec`**, NOT `6 min 40 sec`! Multiply fractional minutes by `60`.',
      'Pipe Diameter Scaling Trap: Doubling a pipe’s diameter makes it **`4×` faster** (area ∝ `d²`), NOT `2×` faster!'
    ],
    uncommonFramework: '5-Step Attack Framework for Unseen Work & Pipes Written Problems (Ch. 6):\n1) Pick `W = LCM` of all given times so every rate is a clean signed integer (`+` fill/work, `−` leak/destroy).\n2) For mid-way join/leave timelines, draw a simple horizontal phase bar (`[0→t₁] [t₁→t₂] [t₂→T]`) and write the active rates inside each segment — sum of phase works must equal `W`.\n3) For MDH / contractor / food provisions, isolate **remaining work** or **remaining rations** BEFORE setting `M₁D₁H₁/W₁ = M₂D₂H₂/W₂`.\n4) For Men–Women–Boys, immediately classify as **OR** (direct equivalence `aM = bW`) or **AND** (simultaneous equations yielding `M : W`).\n5) For Wages, list each worker’s exact units completed and check that the sum of shares equals the total contract amount.',
    mcqs: [
      {
        q: 'A can finish a work in 15 days and B in 30 days. Working together, in how many days will they finish it?',
        options: ['8 days', '10 days', '12 days', '15 days'],
        ans: 1,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'Using T = [[ab|a + b]] = [[15 × 30|15 + 30]] = [[450|45]] = ==10 days==.'
      },
      {
        q: 'A and B together can finish a job in 12 days, while A alone takes 20 days. In how many days can B alone finish it?',
        options: ['24 days', '28 days', '30 days', '32 days'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'T_B = [[xy|y − x]] = [[12 × 20|20 − 12]] = [[240|8]] = ==30 days==.'
      },
      {
        q: 'A and B finish a job in 12 days, B and C in 15 days, and C and A in 20 days. In how many days can all three together finish it?',
        options: ['8 days', '10 days', '12 days', '20 days'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '`LCM(12, 15, 20) = 60` units.\nRates: `A+B = 5`, `B+C = 4`, `C+A = 3`.\n`2(A+B+C) = 12 ⇒ A+B+C = 6` u/day.\nTime = [[60|6]] = ==10 days==.'
      },
      {
        q: 'A is twice as efficient as B and together they finish a work in 18 days. In how many days can A alone finish the work?',
        options: ['24 days', '27 days', '36 days', '54 days'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Efficiency `A : B = 2 : 1` (combined = `3` u/day).\nTotal Work = `3 × 18 = 54` units.\nA alone = [[54|2]] = ==27 days==.'
      },
      {
        q: 'If A is 50% more efficient than B and B alone takes 30 days, how many days will A alone take?',
        options: ['15 days', '18 days', '20 days', '22 days'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '`E_A : E_B = 150 : 100 = 3 : 2`.\nTime ratio `T_A : T_B = 2 : 3`.\nSince `3` units = `30` days (`1 unit = 10`), `T_A = 2 × 10` = ==20 days==.'
      },
      {
        q: 'Efficiency ratios of A, B, and C are 2 : 3 : 4. What is the ratio of time taken by them to finish the same work?',
        options: ['4 : 3 : 2', '6 : 4 : 3', '3 : 2 : 1', '12 : 8 : 6'],
        ans: 1,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Time ratio = [[1|2]] : [[1|3]] : [[1|4]].\nMultiply by `LCM(2, 3, 4) = 12` ⇒ ==6 : 4 : 3==.'
      },
      {
        q: 'A can do a job in 20 days and B in 30 days. Both start together, but A leaves 5 days before completion. Total days taken is:',
        options: ['12 days', '14 days', '15 days', '16 days'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '`LCM(20, 30) = 60` (`E_A = 3, E_B = 2`).\nGhost-Work: add A’s missed `5` days (`5 × 3 = 15`).\nTotal days = [[60 + 15|3 + 2]] = [[75|5]] = ==15 days==.'
      },
      {
        q: 'A can finish a task in 10 days and B in 15 days. Working on alternate days starting with A, in how many days is the work completed?',
        options: ['11 days', '12 days', '12.5 days', '13 days'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '`LCM(10, 15) = 30` (`E_A = 3, E_B = 2`).\n`2-day cycle = 5` units.\nExact cycles = [[30|5]] = `6` cycles = `6 × 2` = ==12 days==.'
      },
      {
        q: 'A completes 3/5 of a work in 12 days. How many more days does he need to complete the remaining work?',
        options: ['6 days', '8 days', '10 days', '20 days'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Remaining work = 1 − [[3|5]] = [[2|5]].\n`3` parts take `12` days ⇒ `1` part takes `4` days.\nRemaining `2` parts take `2 × 4` = ==8 days==.'
      },
      {
        q: 'If 18 men working 6 hours a day finish a job in 20 days, how many days will 12 men working 9 hours a day take?',
        options: ['15 days', '18 days', '20 days', '24 days'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'By MDH Rule: `18 × 6 × 20 = 12 × 9 × D`.\n`D` = [[2,160|108]] = ==20 days==.'
      },
      {
        q: 'If 15 weavers weave 120 carpets in 10 days, how many carpets will 25 weavers weave in 6 days?',
        options: ['100', '120', '140', '160'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'By MDH: [[15 × 10|120]] = [[25 × 6|W_2]] ⇒ [[150|120]] = [[150|W_2]].\nTherefore `W_2` = ==120== carpets!'
      },
      {
        q: 'A fort has food for 400 soldiers for 30 days. After 10 days, 100 soldiers leave. How many days will the remaining food last for the remaining soldiers?',
        options: ['24 days', '25 days', '26.67 days', '28 days'],
        ans: 2,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'After `10` days, remaining food = `400 × (30 − 10) = 8,000` soldier-days.\nRemaining soldiers = `400 − 100 = 300`.\nDays = [[8,000|300]] = [[80|3]] ≈ ==26.67 days==.'
      },
      {
        q: 'If 3 men OR 5 women can reap a field in 43 days, in how many days can 5 men AND 6 women reap it?',
        options: ['12 days', '15 days', '18 days', '21 days'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Using OR→AND shortcut:\n`(5/3) + (6/5)` = [[25 + 18|15]] = [[43|15]].\n`T = 43 ÷` [[43|15]] = [[43 × 15|43]] = ==15 days==.'
      },
      {
        q: 'A and B undertake a job for Tk. 6,000. A alone takes 12 days, B alone takes 15 days. With C’s help they finish in 5 days. What is C’s share?',
        options: ['Tk. 1,200', 'Tk. 1,500', 'Tk. 1,800', 'Tk. 2,000'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '`LCM(12, 15, 5) = 60` (`A=5, B=4, A+B+C=12`).\nSo `C = 12 − 5 − 4 = 3` u/day.\nRatio `A:B:C = 5:4:3` (sum = `12`).\nC’s share = [[3|12]] × 6,000 = ==Tk. 1,500==.'
      },
      {
        q: 'Pipe A fills a tank in 12 hours and Pipe B fills it in 18 hours. Waste Pipe C empties it in 36 hours. If all three open together, how long to fill the tank?',
        options: ['8 hours', '9 hours', '10 hours', '12 hours'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '`LCM(12, 18, 36) = 36` units.\nRates: `A = +3, B = +2, C = −1`.\nNet = `+4` u/hr ⇒ Time = [[36|4]] = ==9 hours==.'
      },
      {
        q: 'An inlet pipe fills a cistern in 8 hours, but due to a leak it takes 10 hours to fill. How long will the leak take to empty the full cistern alone?',
        options: ['20 hours', '32 hours', '40 hours', '48 hours'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'T_leak = [[xy|y − x]] = [[8 × 10|10 − 8]] = [[80|2]] = ==40 hours==.'
      },
      {
        q: 'Pipe A fills a tank in 6 hours and Pipe B empties it in 9 hours. If both are opened simultaneously when the tank is empty, how long to fill half the tank?',
        options: ['6 hours', '9 hours', '12 hours', '18 hours'],
        ans: 1,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: '`LCM(6, 9) = 18` units (`A=+3, B=−2`, net=`+1` u/hr).\nHalf tank = `9` units.\nTime = [[9|1]] = ==9 hours==.'
      },
      {
        q: 'A leak empties a full tank in 10 hours. An inlet pouring 4 L/min is turned on, and now the tank empties in 15 hours. What is the capacity of the tank?',
        options: ['4,800 L', '6,000 L', '7,200 L', '8,400 L'],
        ans: 2,
        tag: 'IBA',
        examTag: 'IBA',
        exp: '`LCM(10, 15) = 30` units.\nLeak = `−3` u/hr; Net = `−2` u/hr ⇒ Inlet = `+1` u/hr.\nSo inlet alone fills in `30` hrs = `30 × 60 = 1,800 min`.\nCapacity = `4 L/min × 1,800 min` = ==7,200 L==.'
      },
      {
        q: 'Pipe A fills a tank in 4 hours and Pipe B empties it in 6 hours. Starting with A, they open on alternate hours. In how many hours will the tank first be full?',
        options: ['19 hours', '20 hours', '21 hours', '24 hours'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '`LCM(4, 6) = 12` (`A = +3, B = −2`).\n`2-hr cycle = +1` unit. Stop at `12 − 3 = 9` units!\n`9` cycles = `18` hrs → `9` units filled.\nHour `19` (A fills `+3`): `9 + 3 = 12` (FULL!).\nAnswer = ==19 hours==.'
      },
      {
        q: 'If pipe P has twice the diameter of pipe Q, and both together fill a cistern in 12 minutes, how long does pipe P alone take?',
        options: ['15 minutes', '16 minutes', '18 minutes', '24 minutes'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Flow ∝ `d^2`, so `E_P : E_Q = 2^2 : 1^2 = 4 : 1` (combined = `5`).\nTotal work = `5 × 12 = 60` units.\nPipe P alone = [[60|4]] = ==15 minutes==.'
      }
    ],
    written: [
      {
        q: 'A and B can complete a project in 18 days and 24 days respectively, while C can complete it in 36 days. All three start together. After 4 days A leaves, and B leaves 3 days before the project finishes. (a) In how many total days is the project finished? (b) If the total contract fee is Tk. 72,000, find each person’s exact wage share.',
        marks: 10,
        diagram: 'fig-bm-work-pipes',
        framework: '1) LCM = 72 units → 2) Phase 1 (4 days all 3) → 3) Ghost-work trick for B leaving 3 days early → 4) Compute exact units contributed by A, B, C and split Tk. 72,000',
        modelAnswer: `Given Data:
A = \`18 d\`, B = \`24 d\`, C = \`36 d\`; Contract fee = \`Tk. 72,000\`.

Step 1 — LCM Total Work & Rates:
\`W = LCM(18, 24, 36) = 72 units\`
\`E_A = 4\`, \`E_B = 3\`, \`E_C = 2\` units/day.

Step 2 — Phase 1 (Days 1–4, A+B+C):
Work done = \`4 × (4 + 3 + 2) = 4 × 9 = 36 units\`.
Remaining = \`72 − 36 = 36 units\`.

Step 3 — Remaining days (Ghost-Work for B leaving 3 days early):
B+C rate = \`3 + 2 = 5 units/day\`.
Add B’s missed \`3 days\` (\`3 × 3 = 9 units\`):
Adjusted remaining = \`36 + 9 = 45 units\`
Days after Phase 1 = [[45|5]] = \`9 days\`
Total time = \`4 + 9\` = ==13 days==

Step 4 — Split Tk. 72,000 strictly by work done:
• A worked \`4 days\`: \`4 × 4 = 16 units\`
• B worked \`13 − 3 = 10 days\`: \`10 × 3 = 30 units\`
• C worked \`13 days\`: \`13 × 2 = 26 units\`
(Check: \`16 + 30 + 26 = 72 units\` — exact!)
Since \`72 units = Tk. 72,000\`, each unit pays \`Tk. 1,000\`!
• A = ==Tk. 16,000==, B = ==Tk. 30,000==, C = ==Tk. 26,000==

Answer: (a) ==13 days==; (b) A = ==Tk. 16,000==, B = ==Tk. 30,000==, C = ==Tk. 26,000==.`
      },
      {
        q: '4 men and 6 women can finish a work in 8 days, while 3 men and 7 women can finish the same work in 10 days. (a) Find the efficiency ratio of 1 man to 1 woman. (b) In how many days will 10 women working together finish the work?',
        marks: 10,
        framework: '1) Equate Total Work expressions → 2) Solve M : W ratio → 3) Compute Total Work in integer units → 4) Divide by 10 women’s rate',
        modelAnswer: `Given Data:
\`(4M + 6W) × 8 = (3M + 7W) × 10 = Total Work\`

Step 1 — Expand and find efficiency ratio \`M : W\`:
\`32M + 48W = 30M + 70W\`
\`2M = 22W ⇒ M = 11W\`
Efficiency ratio \`M : W\` = ==11 : 1==

Step 2 — Calculate Total Work (setting \`M = 11, W = 1\`):
\`Total Work = [4(11) + 6(1)] × 8 = (44 + 6) × 8 = 50 × 8 = 400 units\`
(Check: \`[3(11) + 7(1)] × 10 = 40 × 10 = 400 units\`!)

Step 3 — Time for \`10\` women:
Rate of \`10\` women = \`10 × 1 = 10 units/day\`
Days = [[400|10]] = ==40 days==

Answer: (a) \`M : W\` = ==11 : 1==; (b) ==40 days==.`
      },
      {
        q: 'A contractor agrees to build a 12 km road in 350 days and employs 45 men. After 200 days, he discovers that only 4.5 km of the road is completed. How many extra men must he employ to finish the remaining road exactly on schedule?',
        marks: 10,
        framework: '1) Identify completed vs remaining work and days → 2) Apply MDH Chain Rule M₁D₁/W₁ = M₂D₂/W₂ → 3) Subtract original 45 men to report EXTRA men',
        modelAnswer: `Given Data:
Total road = \`12 km\`, Deadline = \`350 days\`.
Phase 1: \`M_1 = 45 men\`, \`D_1 = 200 days\`, \`W_1 = 4.5 km\`.
Remaining: \`D_2 = 350 − 200 = 150 days\`, \`W_2 = 12 − 4.5 = 7.5 km\`.

Formula:
[[M_1 D_1|W_1]] = [[M_2 D_2|W_2]]

Step 1 — Substitute values:
[[45 × 200|4.5]] = [[M_2 × 150|7.5]]

Step 2 — Simplify both sides:
LHS = [[9,000|4.5]] = \`2,000\`
RHS = \`20 × M_2\`

Step 3 — Solve for \`M_2\` and extra men:
\`20 M_2 = 2,000 ⇒ M_2 = 100 men\`
Extra men required = \`100 − 45\` = ==55 extra men==

Answer: He must employ ==55 extra men==.`
      },
      {
        q: 'Two pipes A and B can fill a cistern in 20 minutes and 30 minutes respectively. There is a third outlet pipe C at the bottom. Initially A and B are opened together; when the cistern should have been full, it is noticed that C had been accidentally left open. Pipe C is then closed immediately, and the cistern takes an extra 3 minutes to become completely full. In how many minutes can pipe C alone empty the full cistern?',
        marks: 10,
        framework: '1) Find time A+B alone would take (12 min) → 2) Realize water missing at 12 min equals 3 min of (A+B) → 3) That missing water = 12 min of C draining → 4) Compute C’s full-tank empty time',
        modelAnswer: `Given Data:
Inlet A = \`20 min\`, Inlet B = \`30 min\`.
Extra time after closing C = \`3 min\`.

Step 1 — LCM Tank Capacity & Inlet Rates:
\`W = LCM(20, 30) = 60 units\`
\`E_A = +3 u/min\`, \`E_B = +2 u/min\` ⇒ \`E_(A+B) = +5 u/min\`.

Step 2 — Time A and B should have taken (without C):
T_expected = [[60|5]] = 12 minutes

Step 3 — Compute total water drained by C during those 12 minutes:
The **extra 3 minutes** of \`A + B\` filling simply replaces exactly what C drained during the \`12 minutes\`!
Water drained by C in \`12 min\` = \`3 × 5 = 15 units\`

Step 4 — Find C’s drain rate and full-tank empty time:
E_C = [[15|12]] = 1.25 units/min
Time for C alone to empty \`60 units\` = [[60|1.25]] = ==48 minutes==

Answer: Pipe C alone can empty the full cistern in ==48 minutes==.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: Time, Speed & Distance, Trains, Boats & Streams, Races & Tracks
  // =========================================================================
  {
    id: 'bm-ch7-tsd-trains-boats-races',
    title: 'Chapter 7: Time, Speed & Distance, Trains, Boats & Streams, Races & Circular Tracks',
    textbook: 'R.S. Aggarwal (Ch. 17, 18, 19, 25) • Khairul’s Bank Math • BB AD / Combined Bank SO / IBA',
    basicsBn: 'এই অধ্যায়ে পুরো খেলাটি একটি সমীকরণের ওপর দাঁড়িয়ে — **`Distance = Speed × Time`**, আর ইউনিট কনভার্সনে **`km/h × (5/18) = m/s`**! এর সাথে ৪টি সুপার-টুল শিখলে Train, Boat, Race সবই পানি: (১) সমান দূরত্বে গড় গতি **`2xy/(x+y)`** এবং Early/Late শর্টকাট **`(S₁S₂ / ∣S₁−S₂∣) × Δt`**; (২) **Relative Speed** (বিপরীত দিকে **`+`**, একই দিকে **`−`**) ও ট্রেনের দৈর্ঘ্য যোগ; (৩) **Boats & Streams**: **`B = (D+U)/2`**, **`S = (D−U)/2`**; (৪) **Circular Track**: প্রথম দেখা = `C / S_rel`, শুরুর বিন্দুতে দেখা = `LCM(C/S₁, C/S₂)`, আর ভিন্ন মিলন বিন্দুর সংখ্যা = সহজ অনুপাতে `∣a−b∣` (একই) বা `a+b` (বিপরীত)।',
    sections: [
      {
        heading: 'Speed–Distance–Time Fundamentals, Unit Conversion & Average Speed',
        body: 'Every problem in Chapter 7 obeys `D = S × T`. Before substituting any numbers, lock all quantities into a single consistent system: either **(km, km/h, hr)** or **(m, m/s, s)**.',
        bullets: [
          '**Instant Unit Conversions**: `km/h → m/s`: multiply by **`5/18`**; `m/s → km/h`: multiply by **`18/5`**. Memorize multiples of `18`: `18 km/h = 5 m/s`, `36 = 10`, `54 = 15`, `72 = 20`, `90 = 25`, `108 = 30 m/s`.',
          '**Inverse Ratio Rule**: When **distance is constant**, `Speed ∝ 1 / Time`. If speed changes to `p/q` of usual speed, time becomes `q/p` of usual time — change in time is **`∣q − p∣ / p`** of usual time.',
          '**Average Speed (General Formula)**: Always **`Total Distance / Total Time`** — NEVER the arithmetic mean `(x + y)/2` unless travel *times* are equal!',
          '**Equal-Distance Two-Speed Shortcut**: For going at `x` and returning at `y` (equal distance), Average Speed = **Harmonic Mean = [[2xy|x + y]]**. For three equal stretches: [[3xyz|xy + yz + zx]].',
          '**Equal-Time Shortcut**: Only when a traveler moves at `x` and `y` for **equal time durations**, Average Speed = `(x + y) / 2`.',
          '**Speed Excluding vs Including Stoppages**: Stoppage time per hour (in minutes) = **[[S_excl − S_incl|S_excl]] × 60** min/hr!'
        ]
      },
      {
        heading: 'Early/Late Arrival, Delayed Start & Police–Thief Chase',
        body: 'When a traveler changes speed between two commutes and arrives early or late, equating the distance yields a classic one-line formula that dominates BB AD and Private Bank MTO prelims.',
        bullets: [
          '**Early / Late Distance Formula**: D = [[S_1 S_2|∣S_1 − S_2∣]] × Δt, where `Δt` is expressed in **hours** (divide minutes by `60`!).',
          '**Computing `Δt` Correctly**: Late + Early ⇒ **ADD** (`Δt = t_1 + t_2`); both Late or both Early ⇒ **SUBTRACT** (`Δt = ∣t_1 − t_2∣`).',
          '**Fractional Speed Change Shortcut**: "Walking at `p/q` of usual speed makes him `k` min late" (with `p < q`): Usual Time = [[p|q − p]] × k minutes! E.g., `3/4` speed, `20 min` late ⇒ `3/(4−3) × 20 = 60 min`.',
          '**Relative Speed Basics**: Moving in **opposite directions** (toward or away from each other): `S_rel = S_1 + S_2`. Moving in the **same direction** (chase/overtake): `S_rel = ∣S_1 − S_2∣`.',
          '**Police–Thief Chase Formula**: First find the **head-start distance** `d = S_thief × Δt_lead` created before the chaser begins. Time to catch = **`d / (S_police − S_thief)`**; distance from start = `S_police × T_catch`.',
          '**Meeting Point Product Rule**: If A and B start simultaneously from opposite ends, meet, and then take `t_A` and `t_B` more hours to finish, their speed ratio is **[[S_A|S_B]] = √([[t_B|t_A]])** and meeting time from start was **`√(t_A × t_B)`**!'
        ]
      },
      {
        heading: 'Train Problems: Poles, Platforms, Tunnels & Moving Trains',
        body: 'Trains have significant length (`L`), so crossing is measured from the moment the **engine’s front enters** until the **last bogie’s tail clears**. Therefore, **total distance crossed** is the sum of the train’s length and the obstacle’s length.',
        diagram: 'fig-bm-train-circular',
        bullets: [
          '**Crossing a Point Object (Pole / Tree / Standing Man)**: Object length ≈ `0`, so `Distance = L_train` and `T = L / S`.',
          '**Crossing a Platform / Bridge / Tunnel**: `Distance = L_train + L_platform` and `T = (L + P) / S`. (Make sure `L, P` are in **meters** and `S` in **m/s**!)',
          '**Same Train, Two Platforms Shortcut**: Crossing platform `P_1` in `t_1` s and `P_2` in `t_2` s gives train speed instantly: **S = [[∣P_1 − P_2∣|∣t_1 − t_2∣]]** m/s, then `L = S × t_1 − P_1`.',
          '**Two Trains Moving in Opposite Directions**: T = [[L_1 + L_2|S_1 + S_2]]. (Lengths **ALWAYS add**, regardless of direction!)',
          '**Two Trains Moving in Same Direction (Overtake)**: T = [[L_1 + L_2|∣S_1 − S_2∣]].',
          '**Man Sitting INSIDE a Moving Train**: To cross a *passenger* seated in Train B, Train A only needs to clear its **own length `L_A`** (NOT `L_A + L_B`!): T = [[L_A|S_rel]]!'
        ]
      },
      {
        heading: 'Boats & Streams: Upstream, Downstream & Round Trips',
        body: 'Water current acts as an assisting or opposing speed vector. Once you translate downstream (`D`) and upstream (`U`) speeds, every boat problem becomes simple arithmetic.',
        diagram: 'fig-math-alligation-work',
        bullets: [
          '**Core Vector Equations**: Downstream (with current): **`D = B + S`**. Upstream (against current): **`U = B − S`**, where `B` = boat speed in still water and `S` = stream/current speed (`B > S` always!).',
          '**Recovery Formulas**: Adding/subtracting gives **B = [[D + U|2]]** and **S = [[D − U|2]]**. Notice `D − U = 2S` (speed drop from downstream to upstream is **twice** the stream speed!).',
          '**Round-Trip Distance Formula**: If a boat rows distance `d` downstream and back upstream in total time `T`: **T = [[d|B + S]] + [[d|B − S]] = [[2 B d|B^2 − S^2]]** ⇒ **d = [[T (B^2 − S^2)|2 B]]**.',
          '**Upstream vs Downstream Time Ratio**: For fixed distance, if upstream takes `n` times longer than downstream (`t_U = n × t_D`), then **[[B|S]] = [[n + 1|n − 1]]** (instant Componendo–Dividendo!).',
          '**Floating Object / Log Drift**: A hat or wooden log dropped into a river has `B = 0`, so it drifts downstream strictly at stream speed `S` regardless of how fast the rower leaves it.',
          '**Simultaneous Upstream/Downstream Equations**: Problems like "`30 km` up + `44 km` down = `10 hr`" solve fastest by letting `u = 1/U`, `d = 1/D` (or testing clean integer divisors of `30, 40` and `44, 55`!).'
        ]
      },
      {
        heading: 'Linear Races, Head-Starts & Dead Heats',
        body: 'Races test ratios of distances covered in **equal time**, where **"beats by distance"** and **"beats by time"** are two ways of stating the same performance gap.',
        bullets: [
          '**Interpreting "A beats B by `x` meters"**: In a race of length `L`, when A finishes (`L`), B has run **`L − x`**. Thus **`S_A : S_B = L : (L − x)`**.',
          '**Interpreting "A gives B a start of `x` meters"**: Both finish simultaneously (`dead heat`) if B starts `x` m ahead, so A runs `L` while B runs `L − x`. Same ratio: `S_A : S_B = L : (L − x)`.',
          '**Transitive / Chaining Race Beats**: If A beats B by `100 m` and B beats C by `100 m` in a `1000 m` race, A beats C by **`190 m`** (NOT `200 m`!), because `S_A : S_B : S_C = 100 : 90 : 81`.',
          '**Beating by Distance AND Time Together**: If "A beats B by `x` meters OR `t` seconds" in an `L`-meter race, **B’s speed = [[x|t]] m/s**! Then B’s total race time = `L / S_B`, and A’s time = `T_B − t`.',
          '**Finding Race Length from Double Comparison**: When comparing three runners with `A` beating `B` by `d_1` and `C` by `d_2`, equate `S_B / S_C = (L − d_1) / (L − d_2)` to the given finish ratio `(L − d_3) / L` and solve for `L`.',
          '**Dead Heat Definition**: A race ends in a **dead heat** when both competitors cross the finish line at the **exact same instant** (`T_A = T_B`).'
        ]
      },
      {
        heading: 'Circular Track Meetings: First Meet, At Start & Distinct Points',
        body: 'Circular track questions appear heavily in IBA and Bangladesh Bank AD exams. Separate the three distinct questions examiners ask: **(1) first meeting anywhere**, **(2) first meeting back at the starting point**, and **(3) total distinct meeting points**.',
        bullets: [
          '**1st Meeting Anywhere on Track (Len `C`)**: Time = **[[C|S_rel]]**, where `S_rel = ∣S_1 − S_2∣` (same direction) and `S_rel = S_1 + S_2` (opposite direction).',
          '**1st Meeting at the STARTING Point (Any Direction)**: Regardless of direction, runners return to start every `t_1 = C / S_1`, `t_2 = C / S_2`, ... seconds. Together at start = **`LCM(t_1, t_2, ...)`**!',
          '**Fraction LCM Formula**: LCM([[a|b]], [[c|d]]) = [[LCM(a, c)|HCF(b, d)]] (reduce each fraction to lowest terms first!).',
          '**Number of DISTINCT Meeting Points (2 Runners)**: First reduce speed ratio `S_1 : S_2` to lowest integer terms **`a : b`**. Moving in the **same direction** ⇒ **`∣a − b∣`** distinct points; **opposite directions** ⇒ **`a + b`** distinct points!',
          '**Meeting Count in `T` Seconds**: Simply compute `⌊T / T_first_meet⌋` to count how many meetings occur inside a fixed race duration `T`.',
          '**3-Runner Starting-Point Meet**: Simply extend to `LCM(C/S_1, C/S_2, C/S_3)` — or use relative-speed pair LCM `LCM(C/∣S_1−S_2∣, C/∣S_2−S_3∣)` for simultaneous meeting *anywhere*!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 7.1: Speed–Distance–Time & Conversion Reference',
        headers: ['km/h', 'm/s (×5/18)', 'Formula / Shortcut', 'When to Apply'],
        rows: [
          ['18 km/h', '5 m/s', 'Avg Speed = 2xy / (x+y)', '2 equal distances'],
          ['36 km/h', '10 m/s', 'Avg Speed = Total D / Total T', 'Unequal distances/times'],
          ['45 km/h', '12.5 m/s', 'D = [S₁S₂ / ∣S₁−S₂∣] × Δt', 'Early/late arrival (Δt in hr)'],
          ['54 km/h', '15 m/s', 'T_usual = [p / ∣q−p∣] × k', 'Moving at p/q of usual speed'],
          ['60 km/h', '16.67 m/s', 'Stoppage = [(S_ex−S_in)/S_ex]×60', 'Minutes halted per hour'],
          ['72 km/h', '20 m/s', 'S_rel = S₁ + S₂', 'Opposite direction motion'],
          ['90 km/h', '25 m/s', 'S_rel = ∣S₁ − S₂∣', 'Same direction chase/overtake'],
          ['108 km/h', '30 m/s', 'T_catch = Head-Start / S_rel', 'Police–thief chase'],
          ['126 km/h', '35 m/s', 'S_A / S_B = √(t_B / t_A)', 'Post-meeting finish times'],
          ['144 km/h', '40 m/s', 'T_meet = √(t_A × t_B)', 'Time until meeting']
        ]
      },
      {
        title: 'Table 7.2: Trains Crossing & Boats & Streams Master Table',
        headers: ['Scenario', 'Effective Distance', 'Speed Used', 'Formula'],
        rows: [
          ['Train vs Pole / Tree', 'L_train', 'S_train', 'T = L / S'],
          ['Train vs Platform / Bridge', 'L_train + P', 'S_train', 'T = (L + P) / S'],
          ['Train vs Walking Man (Opp.)', 'L_train', 'S_train + S_man', 'T = L / (S_T + S_M)'],
          ['Train vs Walking Man (Same)', 'L_train', '∣S_train − S_man∣', 'T = L / ∣S_T − S_M∣'],
          ['2 Trains Opposite', 'L₁ + L₂', 'S₁ + S₂', 'T = (L₁+L₂)/(S₁+S₂)'],
          ['2 Trains Same Direction', 'L₁ + L₂', '∣S₁ − S₂∣', 'T = (L₁+L₂)/∣S₁−S₂∣'],
          ['Man Inside Moving Train', 'L_crossing only!', 'S_rel', 'T = L_A / S_rel'],
          ['Boat Downstream / Upstream', 'Given distance d', 'D = B+S, U = B−S', 'B=(D+U)/2, S=(D−U)/2'],
          ['Boat Round Trip (total T)', '2d (d each way)', 'D and U', 'd = T(B²−S²) / (2B)'],
          ['Boat Time Ratio t_U = n·t_D', 'Fixed distance d', 'B and S', 'B / S = (n + 1) / (n − 1)']
        ]
      },
      {
        title: 'Table 7.3: Linear Races & Circular Track Summary (Track Length C)',
        headers: ['Problem Question', 'Direction', 'Formula (Reduced Ratio a : b)', 'Exam Watch-Out'],
        rows: [
          ['A beats B by x m (race L)', 'Same', 'S_A : S_B = L : (L − x)', 'Chain ratios via compounding'],
          ['A beats B by x m or t s', 'Same', 'S_B = x / t m/s', 'A’s time = (L/S_B) − t'],
          ['Chained 3-runner race', 'Same', 'S_A:S_B:S_C = product chain', '100m + 100m ≠ 200m!'],
          ['1st meet anywhere', 'Same', 'T = C / ∣S₁ − S₂∣', 'Track length C in meters'],
          ['1st meet anywhere', 'Opposite', 'T = C / (S₁ + S₂)', 'Add speeds first'],
          ['1st meet at START point', 'Same or Opp.', 'T = LCM(C/S₁, C/S₂)', 'Independent of direction!'],
          ['1st meet at START (3 runners)', 'Any', 'T = LCM(t₁, t₂, t₃)', 'Reduce fractions before LCM'],
          ['Distinct meeting points', 'Same', '∣a − b∣ points', 'Reduce S₁:S₂ to lowest terms'],
          ['Distinct meeting points', 'Opposite', 'a + b points', 'Includes starting point'],
          ['Total meets in time T', 'Either', '⌊T / T_1st_meet⌋', 'Check if t=0 start counts']
        ]
      }
    ],
    formulas: [
      { name: 'Speed Unit Conversion', eq: 'S_(m/s) = S_(km/h) × [[5|18]]', note: 'Reverse: S_(km/h) = S_(m/s) × (18/5).' },
      { name: 'Equal-Distance Average Speed', eq: 'V_avg = [[2xy|x + y]]', note: 'Harmonic mean — valid ONLY when both distances are equal.' },
      { name: 'Early / Late Arrival Distance', eq: 'D = [[S_1 S_2|∣S_1 − S_2∣]] × Δt', note: 'Δt in hours: add late+early; subtract same labels.' },
      { name: 'Stoppage Time per Hour', eq: 'Stoppage = [[S_excl − S_incl|S_excl]] × 60', note: 'Gives minutes stopped per hour of journey.' },
      { name: 'Train Crossing (Opposite / Same)', eq: 'T = [[L_1 + L_2|S_1 ± S_2]]', note: 'Use + for opposite direction, ∣S_1 − S_2∣ for same direction.' },
      { name: 'Post-Meeting Speed Ratio', eq: '[[S_A|S_B]] = √([[t_B|t_A]])', note: 't_A, t_B are times taken after meeting each other.' },
      { name: 'Boat & Stream Recovery', eq: 'B = [[D + U|2]],   S = [[D − U|2]]', note: 'D = B + S (downstream), U = B − S (upstream).' },
      { name: 'Boat Round-Trip Distance', eq: 'd = [[T (B^2 − S^2)|2 B]]', note: 'One-way distance when total round-trip time is T.' },
      { name: 'Circular Track: First Meet Anywhere', eq: 'T_meet = [[C|S_rel]]', note: 'S_rel = S_1 + S_2 (opposite) or ∣S_1 − S_2∣ (same).' },
      { name: 'Circular Track: Meet at Starting Point', eq: 'T_start = LCM([[C|S_1]], [[C|S_2]])', note: 'Identical formula for both same and opposite directions.' }
    ],
    workedExamples: [
      {
        title: 'Example 7.1: Early / Late Arrival Distance & Usual Time',
        problem: 'Walking at `4 km/h`, a student reaches his college `15` minutes late. The next day, walking at `5 km/h`, he reaches `9` minutes early. Find the distance to his college and his usual time of travel.',
        steps: `Given Data:
\`S_1 = 4 km/h\` (\`15 min late\`), \`S_2 = 5 km/h\` (\`9 min early\`).

Formula:
D = [[S_1 × S_2|∣S_1 − S_2∣]] × Δt (with \`Δt\` in hours)

Step 1 — Compute time gap \`Δt\`:
Opposite labels (late + early) ⇒ **ADD**:
\`Δt = 15 + 9 = 24 minutes\` = [[24|60]] hr = [[2|5]] hr

Step 2 — Calculate distance \`D\`:
D = [[4 × 5|5 − 4]] × [[2|5]] = [[20|1]] × [[2|5]] = ==8 km==

Step 3 — Find usual travel time:
Time at \`4 km/h\` = [[8|4]] hr = \`2 hr = 120 min\`.
Since that is \`15 min\` late:
Usual time = \`120 − 15\` = ==105 min (1 hr 45 min)==
(Check at \`5 km/h\`: [[8|5]] hr = \`96 min\`, which is \`105 − 96 = 9 min\` early!)

Answer: Distance = ==8 km==, usual time = ==1 hr 45 min==.`,
        shortcut: 'Opposite labels (late/early) ⇒ ADD minutes (`24 min = 2/5 hr`); same labels ⇒ SUBTRACT. Distance = `20 × 2/5 = 8 km`!'
      },
      {
        title: 'Example 7.2: Trains Crossing Each Other & Crossing a Platform',
        problem: 'Train A (`180 m`, `54 km/h`) and Train B (`220 m`, `90 km/h`) run on parallel tracks. Find the time taken to cross each other completely when moving in (a) opposite directions, and (b) the same direction. Also find (c) how long Train A takes to cross a `270 m` platform.',
        diagram: 'fig-bm-train-circular',
        steps: `Given Data:
Train A: \`L_1 = 180 m\`, \`S_1 = 54 km/h\`
Train B: \`L_2 = 220 m\`, \`S_2 = 90 km/h\`
Platform length: \`P = 270 m\`

Step 1 — Convert speeds to m/s (multiply by [[5|18]]):
S_1 = 54 × [[5|18]] = 15 m/s
S_2 = 90 × [[5|18]] = 25 m/s
Total train length = \`L_1 + L_2 = 180 + 220 = 400 m\`.

Step 2 — (a) Opposite direction crossing:
\`S_rel = 15 + 25 = 40 m/s\`
T_opp = [[400|40]] = ==10 seconds==

Step 3 — (b) Same direction overtaking:
\`S_rel = 25 − 15 = 10 m/s\`
T_same = [[400|10]] = ==40 seconds==

Step 4 — (c) Train A crossing a \`270 m\` platform:
Distance = \`180 + 270 = 450 m\`
T_plat = [[450|15]] = ==30 seconds==

Answer: (a) ==10 s==, (b) ==40 s==, (c) ==30 s==.`,
        shortcut: 'Memorize `54 = 15 m/s` and `90 = 25 m/s` — all three answers drop out without writing `× 5/18`!'
      },
      {
        title: 'Example 7.3: Boats & Streams — Simultaneous Upstream/Downstream Equations',
        problem: 'A boat goes `30 km` upstream and `44 km` downstream in `10` hours. In `13` hours, it can go `40 km` upstream and `55 km` downstream. Determine the speed of the boat in still water and the speed of the stream.',
        diagram: 'fig-math-alligation-work',
        steps: `Given Data:
Case 1: [[30|U]] + [[44|D]] = 10
Case 2: [[40|U]] + [[55|D]] = 13

Step 1 — Substitute x = [[1|U]] and y = [[1|D]]:
(i) \`30x + 44y = 10\`
(ii) \`40x + 55y = 13\`

Step 2 — Eliminate \`x\` (multiply (i) by \`4\`, (ii) by \`3\`):
\`120x + 176y = 40\`
\`120x + 165y = 39\`
Subtract: 11y = 1 ⇒ y = [[1|11]] ⇒ D = 11 km/h

Step 3 — Solve for \`x\` and \`U\`:
Substitute \`D = 11\` into (i):
[[30|U]] + [[44|11]] = 10 ⇒ [[30|U]] + 4 = 10 ⇒ [[30|U]] = 6 ⇒ U = 5 km/h

Step 4 — Recover boat speed \`B\` and stream speed \`S\`:
B = [[11 + 5|2]] = ==8 km/h==
S = [[11 − 5|2]] = ==3 km/h==

Answer: Boat speed = ==8 km/h==, Stream speed = ==3 km/h==.`,
        shortcut: 'Quick prelim hack: Look at `HCF(44, 55) = 11` → try `D = 11`! Leaves `4 hr` downstream in Case 1, so `30 / U = 6 ⇒ U = 5` (check Case 2: `40/5 + 55/11 = 8 + 5 = 13` ✓!).'
      },
      {
        title: 'Example 7.4: Chained 3-Runner Race & Distance/Time Beat',
        problem: '(a) In a `1000 m` race, A beats B by `100 m` and B beats C by `100 m`. By how many meters does A beat C? (b) In another `1000 m` race, A beats B by `100 m` or `20 seconds`. Find A’s time to finish the race.',
        steps: `Part (a) — Chained Race:
Given Data: In \`1000 m\`: A beats B by \`100 m\`; B beats C by \`100 m\`.

Step 1 — Write pairwise speed ratios:
\`S_A : S_B = 1000 : 900 = 10 : 9\`
\`S_B : S_C = 1000 : 900 = 10 : 9\`

Step 2 — Combine via common term \`B\` (\`LCM(9, 10) = 90\`):
\`S_A : S_B : S_C = 100 : 90 : 81\`

Step 3 — Scale to \`A = 1000 m\`:
When A runs \`1000 m\`, C runs \`810 m\`.
A beats C by \`1000 − 810\` = ==190 m== (NOT \`200 m\`!).

Part (b) — Beat by Distance OR Time:
\`B\` covers the last \`100 m\` in \`20 s\` ⇒ S_B = [[100|20]] = \`5 m/s\`.
B’s total time for \`1000 m\` = [[1000|5]] = \`200 s\`.
A’s time = \`200 − 20\` = ==180 seconds (3 minutes)==

Answer: (a) ==190 m==; (b) ==180 s (3 min)==.`,
        shortcut: 'Part (a): Successive drops like percentages! `1000 × 0.9 × 0.9 = 810` ⇒ gap = `1000 − 810 = 190 m`!'
      },
      {
        title: 'Example 7.5: Circular Track — First Meet, At Start & Distinct Points',
        problem: 'A and B start simultaneously from the same point on a `1200 m` circular track running at `18 km/h` and `27 km/h` respectively. Find: (a) time to meet for the first time anywhere (same and opposite directions), (b) time to meet for the first time at the starting point, and (c) number of distinct meeting points in both directions.',
        steps: `Given Data:
Track length \`C = 1200 m\`.
\`S_A = 18 km/h = 5 m/s\`, \`S_B = 27 km/h = 7.5 m/s\`.

Step 1 — (a) First meeting anywhere (\`C / S_rel\`):
• Same direction: \`S_rel = 7.5 − 5 = 2.5 m/s\`
  T_same = [[1200|2.5]] = ==480 s (8 min)==
• Opposite direction: \`S_rel = 7.5 + 5 = 12.5 m/s\`
  T_opp = [[1200|12.5]] = ==96 s (1 min 36 s)==

Step 2 — (b) First meeting at STARTING point:
Lap time of A = [[1200|5]] = \`240 s\`.
Lap time of B = [[1200|7.5]] = \`160 s\`.
\`T_start = LCM(240, 160)\` = ==480 s (8 min)== (same for either direction!)

Step 3 — (c) Number of distinct meeting points:
Reduce speed ratio to lowest integers: \`5 : 7.5 = 2 : 3\` (\`a = 2, b = 3\`).
• Same direction: \`∣3 − 2∣\` = ==1 distinct point== (always the start!)
• Opposite direction: \`2 + 3\` = ==5 distinct points== (spaced \`240 m\` apart)

Answer: (a) ==8 min== (same), ==1 min 36 s== (opp.); (b) ==8 min==; (c) ==1== (same), ==5== (opp.).`,
        shortcut: 'Always reduce `S_A : S_B` to **lowest integers** (`2 : 3`, NOT `18 : 27`!) before computing `∣a − b∣` or `a + b` distinct points!'
      }
    ],
    setterTraps: [
      'Average Speed (x+y)/2 Trap: Going at 40 km/h and returning at 60 km/h is **`2×40×60 / 100 = 48 km/h`**, NOT `50 km/h`! The simple mean works only when *times* are equal, not *distances*.',
      'Same-Direction Train Length Trap: When Train A overtakes Train B, lengths **STILL ADD** (`L₁ + L₂`) — only speeds subtract (`∣S₁ − S₂∣`)! Exception: crossing a **passenger seated inside** Train B uses `L_A` only.',
      'Chained Race Addition Trap: "A beats B by 100 m and B beats C by 100 m" in a 1000 m race does NOT mean A beats C by 200 m — the true gap is **`190 m`** (compound ratio `100 : 90 : 81`)!',
      'Early/Late Δt Unit Trap: Forgetting to divide `Δt` (in minutes) by `60` multiplies the distance by `60×`! Always convert `Δt` to hours when speeds are in km/h.',
      'Circular Track Ratio Reduction Trap: Distinct meeting points use `∣a − b∣` or `a + b` ONLY after reducing `S₁ : S₂` to **coprime integers** (`18 : 27 → 2 : 3`, giving `1` and `5`, NOT `9` and `45`)!',
      'Upstream vs Downstream Speed Drop Trap: `D − U = 2S` (NOT `S`!) — subtracting upstream from downstream gives **twice** the current speed (বাংলা সতর্কতা: `S = (D − U)/2`)।'
    ],
    uncommonFramework: '5-Step Attack Framework for Unseen TSD, Train, Boat & Track Written Problems (Ch. 7):\n1) First lock a **single unit system** (`km, km/h, hr` OR `m, m/s, s`) at the top of the solution before writing any equation.\n2) Draw a quick linear/circular arrow sketch showing lengths (`L₁, L₂`), directions (`→ ←` or `→ →`), head-starts, and reference instant (`t = 0`).\n3) For multi-leg journeys, compute `Time` per leg separately and apply `Avg Speed = Total Distance / Total Time`.\n4) For Boats & Streams, explicitly define `B` and `S` (or `D = B+S, U = B−S`) and check that your final answer satisfies `B > S > 0`.\n5) For Circular Tracks, cleanly separate `1st meet anywhere` (`C/S_rel`), `1st meet at start` (`LCM(C/S₁, C/S₂)`), and `distinct meeting points` (reduced coprime ratio `a:b`).',
    mcqs: [
      {
        q: 'Convert 72 km/h into meters per second (m/s).',
        options: ['15 m/s', '18 m/s', '20 m/s', '25 m/s'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: '72 × [[5|18]] = 4 × 5 = ==20 m/s==.'
      },
      {
        q: 'A car travels from A to B at 40 km/h and returns from B to A at 60 km/h. What is its average speed for the entire round trip?',
        options: ['45 km/h', '48 km/h', '50 km/h', '52 km/h'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Equal distances ⇒ Harmonic Mean:\n`V_avg` = [[2 × 40 × 60|40 + 60]] = [[4,800|100]] = ==48 km/h==.'
      },
      {
        q: 'Excluding stoppages, a bus runs at 54 km/h; including stoppages, it runs at 45 km/h. For how many minutes does the bus stop per hour?',
        options: ['6 min', '9 min', '10 min', '12 min'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Stoppage = [[54 − 45|54]] × 60 = [[9|54]] × 60 = [[1|6]] × 60 = ==10 min==.'
      },
      {
        q: 'Walking at 3/4 of his usual speed, a man reaches his office 20 minutes late. What is his usual travel time?',
        options: ['40 min', '60 min', '75 min', '80 min'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Speed ratio = `3 : 4` ⇒ Time ratio = `4 : 3`.\nDifference `1` unit = `20 min`.\nUsual time (`3` units) = `3 × 20` = ==60 min==.'
      },
      {
        q: 'A cyclist rides at 10 km/h and arrives 12 min late; at 12 km/h he arrives 3 min late. What is the distance?',
        options: ['6 km', '9 km', '12 km', '15 km'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Same labels (both late) ⇒ SUBTRACT:\n`Δt = 12 − 3 = 9 min` = [[9|60]] hr = [[3|20]] hr.\n`D` = [[10 × 12|12 − 10]] × [[3|20]] = 60 × [[3|20]] = ==9 km==.'
      },
      {
        q: 'A thief steals a car at 2:00 PM at 40 km/h. The owner discovers it at 2:30 PM and chases at 50 km/h. At what time does the owner catch the thief?',
        options: ['4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'],
        ans: 1,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Head start in `0.5 hr` = `40 × 0.5 = 20 km`.\n`S_rel = 50 − 40 = 10 km/h`.\nChase time = [[20|10]] = `2 hours`.\n`2:30 PM + 2 hrs` = ==4:30 PM==.'
      },
      {
        q: 'Two cars start simultaneously from A and B toward each other. After meeting, they take 9 hours and 16 hours respectively to reach B and A. Find the ratio of their speeds.',
        options: ['3 : 4', '4 : 3', '9 : 16', '16 : 9'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '[[S_A|S_B]] = √([[t_B|t_A]]) = √([[16|9]]) = ==4 : 3==.'
      },
      {
        q: 'A 150 m long train running at 54 km/h crosses an electric pole in:',
        options: ['8 s', '10 s', '12 s', '15 s'],
        ans: 1,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'S = 54 × [[5|18]] = 15 m/s.\n`T` = [[150|15]] = ==10 s==.'
      },
      {
        q: 'A 200 m long train crosses a 300 m platform in 25 seconds. What is the train’s speed in km/h?',
        options: ['54 km/h', '60 km/h', '72 km/h', '90 km/h'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '`Total D = 200 + 300 = 500 m`.\n`S` = [[500|25]] = `20 m/s`.\nIn km/h: 20 × [[18|5]] = ==72 km/h==.'
      },
      {
        q: 'A train crosses a 240 m platform in 24 s and a 120 m bridge in 16 s. What is the length of the train?',
        options: ['100 m', '120 m', '150 m', '180 m'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '`S` = [[240 − 120|24 − 16]] = [[120|8]] = `15 m/s`.\nIn `16 s` it covers `16 × 15 = 240 m` = `L + 120`.\n⇒ `L = 240 − 120` = ==120 m==.'
      },
      {
        q: 'Two trains of lengths 140 m and 160 m travel in opposite directions at 60 km/h and 48 km/h. In how many seconds do they cross each other?',
        options: ['8 s', '10 s', '12 s', '15 s'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '`L_1 + L_2 = 140 + 160 = 300 m`.\nS_rel = 60 + 48 = 108 km/h = 108 × [[5|18]] = 30 m/s.\n`T` = [[300|30]] = ==10 s==.'
      },
      {
        q: 'A fast train (180 m, 72 km/h) passes a passenger sitting inside a slower train (200 m, 36 km/h) moving in the same direction. Time taken is:',
        options: ['18 s', '20 s', '36 s', '38 s'],
        ans: 0,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Crossing a **passenger** inside ⇒ use only fast train’s length `180 m`!\n`S_rel = 72 − 36 = 36 km/h = 10 m/s`.\n`T` = [[180|10]] = ==18 s==.'
      },
      {
        q: 'A boat rows 18 km downstream in 2 hours and 12 km upstream in 3 hours. Find the speed of the stream.',
        options: ['2 km/h', '2.5 km/h', '3 km/h', '3.5 km/h'],
        ans: 1,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: '`D = 18 / 2 = 9 km/h`; `U = 12 / 3 = 4 km/h`.\n`S` = [[9 − 4|2]] = [[5|2]] = ==2.5 km/h==.'
      },
      {
        q: 'A swimmer’s speed in still water is 9 km/h and the river flows at 3 km/h. If a round trip takes 3 hours total, how far is the destination one-way?',
        options: ['9 km', '10 km', '12 km', '15 km'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '`d` = [[T(B^2 − S^2)|2B]] = [[3 × (81 − 9)|2 × 9]] = [[3 × 72|18]] = ==12 km==.\n(Check: `12/12 + 12/6 = 1 + 2 = 3 hr`.)'
      },
      {
        q: 'A boat takes twice as long to row upstream as to row downstream over the same distance. What is the ratio of boat speed to stream speed?',
        options: ['2 : 1', '3 : 1', '4 : 1', '3 : 2'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '`t_U = 2 t_D ⇒ n = 2`.\n[[B|S]] = [[n + 1|n − 1]] = [[2 + 1|2 − 1]] = ==3 : 1==.'
      },
      {
        q: 'In a 500 m race, A beats B by 50 m and C by 140 m. In a 450 m race, by how many meters will B beat C?',
        options: ['80 m', '90 m', '100 m', '108 m'],
        ans: 1,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'When A runs `500`, B runs `450` and C runs `360`!\nSo in a **`450 m`** race, when B finishes (`450`), C has run `360`.\nB beats C by `450 − 360` = ==90 m==.'
      },
      {
        q: 'In a 1 km race, A beats B by 40 m or 8 seconds. How long does A take to finish the 1 km race?',
        options: ['180 s', '192 s', '200 s', '208 s'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'S_B = [[40|8]] = 5 m/s.\nB’s total time = [[1000|5]] = `200 s`.\nA’s time = `200 − 8` = ==192 s==.'
      },
      {
        q: 'Two runners start together in the same direction on a 600 m circular track at 6 m/s and 9 m/s. When will they meet for the first time anywhere on the track?',
        options: ['100 s', '150 s', '200 s', '300 s'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '`S_rel = 9 − 6 = 3 m/s`.\n`T_first` = [[600|3]] = ==200 s==.'
      },
      {
        q: 'Two runners start together on a 400 m track at 4 m/s and 5 m/s. After how many seconds will they first meet again at the starting point?',
        options: ['100 s', '200 s', '320 s', '400 s'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Lap times: t_1 = [[400|4]] = 100 s, t_2 = [[400|5]] = 80 s.\n`LCM(100, 80)` = ==400 s==.'
      },
      {
        q: 'Two cyclists ride in opposite directions around a circular track with speeds in the ratio 3 : 5. At how many distinct points on the track will they meet?',
        options: ['2 points', '3 points', '5 points', '8 points'],
        ans: 3,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Speed ratio `3 : 5` is already in lowest integer terms.\nOpposite direction distinct points = `3 + 5` = ==8 points==.'
      }
    ],
    written: [
      {
        q: 'A train leaves Dhaka for Chattogram at 6:00 AM at 60 km/h. Another express train leaves Dhaka for Chattogram at 7:30 AM at 90 km/h on a parallel track. (a) At what time and distance from Dhaka will the express train overtake the first train? (b) If the distance between Dhaka and Chattogram is 320 km, how much earlier will the express train reach Chattogram?',
        marks: 10,
        framework: '1) Compute head-start distance at 7:30 AM → 2) Divide by relative speed (same dir) → 3) Compute catch time & distance → 4) Compute arrival times at Chattogram for both trains',
        modelAnswer: `Given Data:
Train 1: starts \`6:00 AM\`, \`S_1 = 60 km/h\`.
Train 2: starts \`7:30 AM\`, \`S_2 = 90 km/h\`.
Route distance = \`320 km\`.

Part (a) — Overtaking Time & Distance:
Step 1 — Head start accumulated by \`7:30 AM\` (\`1.5 hr\`):
Head-start distance = \`60 × 1.5 = 90 km\`.

Step 2 — Relative speed (same direction):
\`S_rel = 90 − 60 = 30 km/h\`.
Catch-up time after \`7:30 AM\` = [[90|30]] = \`3 hours\`.

Step 3 — Clock time & distance from Dhaka:
Time = \`7:30 AM + 3 hr\` = ==10:30 AM==
Distance = \`90 × 3\` = ==270 km from Dhaka==
(Check: Train 1 runs \`4.5 hr × 60 = 270 km\`!)

Part (b) — Arrival Time Difference at Chattogram (\`320 km\`):
• Train 1 travel time = [[320|60]] = \`5 hr 20 min\` ⇒ arrives \`6:00 AM + 5:20\` = \`11:20 AM\`.
• Train 2 travel time = [[320|90]] = \`3 hr 33 min 20 sec\` ⇒ arrives \`7:30 AM + 3:33:20\` = \`11:03:20 AM\`.
Lead time = \`11:20:00 − 11:03:20\` = ==16 min 40 sec earlier==

Answer: (a) ==10:30 AM==, ==270 km== from Dhaka; (b) ==16 min 40 sec earlier==.`
      },
      {
        q: 'Two trains A and B of lengths 240 m and 160 m take 10 seconds to cross each other when running in opposite directions, and 40 seconds when running in the same direction. Find the speed of each train in km/h.',
        marks: 10,
        diagram: 'fig-bm-train-circular',
        framework: '1) Total crossing distance L₁+L₂ = 400 m in both cases → 2) Find S₁+S₂ and S₁−S₂ in m/s → 3) Recover S₁, S₂ by adding/subtracting → 4) Convert to km/h (×18/5)',
        modelAnswer: `Given Data:
\`L_1 = 240 m\`, \`L_2 = 160 m\` ⇒ Total distance \`L = 240 + 160 = 400 m\`.
Opposite time = \`10 s\`; Same direction time = \`40 s\`.

Step 1 — Form relative speed equations (in m/s):
(i) \`S_1 + S_2\` = [[400|10]] = \`40 m/s\`
(ii) \`S_1 − S_2\` = [[400|40]] = \`10 m/s\` (assuming \`S_1 > S_2\`)

Step 2 — Solve for \`S_1\` and \`S_2\` in m/s:
• \`S_1\` = [[40 + 10|2]] = \`25 m/s\`
• \`S_2\` = [[40 − 10|2]] = \`15 m/s\`

Step 3 — Convert speeds to km/h (multiply by [[18|5]]):
• S_1 = 25 × [[18|5]] = ==90 km/h==
• S_2 = 15 × [[18|5]] = ==54 km/h==

Answer: Faster train = ==90 km/h==, Slower train = ==54 km/h==.`
      },
      {
        q: 'A motorboat whose speed in still water is 15 km/h travels 30 km downstream and returns upstream to the starting point in a total time of 4 hours 30 minutes. Find the exact speed of the stream.',
        marks: 10,
        diagram: 'fig-math-alligation-work',
        framework: '1) Write total time equation in hours (4.5 = 9/2) → 2) Use round-trip formula d = T(B²−S²)/(2B) → 3) Solve directly for S² → 4) Take positive root',
        modelAnswer: `Given Data:
Boat speed \`B = 15 km/h\`, One-way distance \`d = 30 km\`.
Total round-trip time T = 4 hr 30 min = 4.5 hr = [[9|2]] hr.

Formula:
[[30|15 + S]] + [[30|15 − S]] = [[9|2]]  (equivalently d = [[T(B^2 − S^2)|2B]])

Step 1 — Substitute into the round-trip formula:
30 = [[9 (15^2 − S^2)|2 × (2 × 15)]]
⇒ 30 = [[9 (225 − S^2)|60]]

Step 2 — Cross-multiply and simplify:
\`9 (225 − S^2) = 1,800\`
\`225 − S^2\` = [[1,800|9]] = \`200\`

Step 3 — Solve for \`S\`:
\`S^2 = 225 − 200 = 25\`
Since speed is positive, \`S = √25\` = ==5 km/h==

Verification: Downstream = \`30 / (15+5) = 1.5 hr\`; Upstream = \`30 / (15−5) = 3 hr\`; Total = \`4.5 hr\`!

Answer: Speed of the stream = ==5 km/h==.`
      },
      {
        q: 'Three runners A, B, and C start simultaneously from the same point on a 1,800 m circular track running in the same direction at speeds of 6 m/s, 9 m/s, and 12 m/s respectively. Find: (a) when all three will meet for the first time at the starting point, (b) when all three will meet for the first time anywhere on the track, and (c) how many laps each completes before meeting at the starting point.',
        marks: 10,
        framework: '1) Compute lap times t₁, t₂, t₃ → 2) LCM gives first meet at starting point → 3) Compute pairwise catch-up times (C/∣S_i−S_j∣) and take LCM for meeting anywhere → 4) Divide start-meet time by lap times',
        modelAnswer: `Given Data:
Track length \`C = 1,800 m\`.
Speeds: \`S_A = 6 m/s\`, \`S_B = 9 m/s\`, \`S_C = 12 m/s\`.

Part (a) — First meeting at the STARTING point:
Lap times:
• \`t_A\` = [[1,800|6]] = \`300 s\`
• \`t_B\` = [[1,800|9]] = \`200 s\`
• \`t_C\` = [[1,800|12]] = \`150 s\`
\`T_start = LCM(300, 200, 150)\` = ==600 s (10 minutes)==

Part (b) — First meeting ANYWHERE on the track:
Pairwise catch-up times (same direction):
• \`B\` catches \`A\` every [[1,800|9 − 6]] = [[1,800|3]] = \`600 s\`
• \`C\` catches \`B\` every [[1,800|12 − 9]] = [[1,800|3]] = \`600 s\`
\`T_anywhere = LCM(600, 600)\` = ==600 s (10 minutes)==
(Here the first anywhere-meeting coincides with the starting point!)

Part (c) — Laps completed in \`600 s\`:
• A: [[600|300]] = ==2 laps==
• B: [[600|200]] = ==3 laps==
• C: [[600|150]] = ==4 laps==

Answer: (a) ==10 min==; (b) ==10 min==; (c) A = ==2==, B = ==3==, C = ==4 laps==.`
      }
    ]
  }
];

module.exports = CHAPTERS_5_TO_7;
