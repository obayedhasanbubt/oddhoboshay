// Bank & IBA Book 2 of 3: IBA & Bank Analytical Ability (Strictly English Medium)
// Part 1 (Chapters 1–4 | IBA DU, NSI AD, BB AD/AP, Combined Bank SO, Petrobangla)
// Reference: GMAT Official Guide, Manhattan GMAT Foundations, GRE Big Book, PowerScore CR Bible

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: Data Sufficiency Mastery
  // =========================================================================
  {
    id: 'iba-ch1-data-sufficiency-mastery',
    title: 'Chapter 1: Data Sufficiency Mastery (Value DS, Yes/No DS, Number Properties & Trap Avoidance)',
    textbook: 'Manhattan GMAT • GMAT Official Guide • IBA DU, NSI AD, BB AD/AP & Combined Bank SO',
    basicsBn: 'IBA DU, NSI AD, Bangladesh Bank AD এবং Combined Bank SO পরীক্ষায় Data Sufficiency (DS) হলো সবচেয়ে দ্রুত স্কোরিং কিন্তু সবচেয়ে বেশি ফাঁদযুক্ত অংশ। এখানে প্রশ্নের আসল উত্তর বের করা জরুরি নয়—বরং Statement (1) এবং Statement (2) আলাদাভাবে বা একসাথে একটি একক (unique) উত্তর বা নিশ্চিত "Yes/No" দিতে সক্ষম কি না, সেটিই যাচাই করতে হয়। মনে রাখবেন: Yes/No DS প্রশ্নে একটি নিশ্চিত "NO" মানেও ১০০% Sufficient! এই অধ্যায়ে GMAT 5-Option Code (A/B/C/D/E), AD/BCE Decision Grid, Algebra ও Number Properties-এর ক্লাসিক ফাঁদ (x²=16, 0, নেগেটিভ সংখ্যা, ভগ্নাংশ, নন-ইন্টিজার) এবং C-Trap এড়ানোর কৌশল সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'The 5-Option GMAT/IBA Code & AD/BCE Elimination Grid',
        body: 'Data Sufficiency does **not** ask you to waste time finishing arithmetic—it asks whether the provided statements allow you to determine a **unique** answer. Memorizing the universal 5-option code and applying the **AD/BCE Decision Grid** prevents careless mis-marking under severe exam pressure.',
        diagram: 'fig-iba-ds-grid',
        bullets: [
          'Universal 5-Option DS Code: **(A)** Statement (1) alone sufficient, (2) alone NOT sufficient; **(B)** Statement (2) alone sufficient, (1) alone NOT sufficient; **(C)** Both together sufficient, neither alone sufficient; **(D)** EACH statement alone sufficient; **(E)** Both together still NOT sufficient.',
          'How the AD / BCE Grid Works: Evaluate **Statement (1) first**. If Statement (1) IS sufficient, instantly eliminate B, C, and E — only **A or D** remain. If Statement (1) is NOT sufficient, instantly eliminate A and D — only **B, C, or E** remain.',
          'Complete Independence Rule: When testing Statement (2), **temporarily erase Statement (1)** from your mind! Importing a constraint from (1) while evaluating (2) is the #1 reason candidates wrongly pick B or D.',
          'When to Combine (1) + (2): Only merge both statements when you are already in the **BCE** branch AND Statement (2) failed on its own. Never merge statements if either statement already solved the question alone.',
          'Re-Read the Question Stem First: Before checking statements, rewrite the exact target (`Find x`? `Is x > 0`? `What is the ratio a/b`?) and list ALL given constraints (`integer`, `positive`, `distinct`, `prime`, `consecutive`). Missing the word "integer" flips sufficient into insufficient.',
          'Stop Computing as Soon as Uniqueness Is Proven: If `3x + 7 = 29`, do NOT waste 10 seconds computing `22/3` — verify it is a single linear equation in one unknown and mark it sufficient immediately.'
        ]
      },
      {
        heading: 'Value DS vs Yes/No DS: The Definite NO Law',
        body: 'Every Data Sufficiency problem falls into exactly one of two categories: **Value DS** (demands one exact number) or **Yes/No DS** (demands a definite truth value). Confusing "No" with "Insufficient" destroys accuracy on IBA and BB AD exams.',
        bullets: [
          'Value DS Standard: A statement is **sufficient** iff it yields **EXACTLY ONE** numerical value for the target expression. If two valid test cases produce different numbers (e.g., `x = 4` and `x = −4`), the statement is **insufficient**.',
          'Yes/No DS Standard: A statement is **sufficient** if it yields **ALWAYS YES** (100% of valid cases say Yes) OR **ALWAYS NO** (100% of valid cases say No).',
          'Definite NO = 100% Sufficient: Suppose the question asks "Is `x > 0`?" and Statement (1) gives `x = −5`. The answer is **DEFINITELY NO** — there is zero ambiguity, so Statement (1) is **100% SUFFICIENT**!',
          'The "Maybe" Verdict = Insufficient: A Yes/No statement fails **only** when one legal test case yields **YES** and another legal test case yields **NO** ("Sometimes Yes, Sometimes No"). Stop testing the instant you produce one YES and one NO.',
          'Equivalent Rephrasing Strategy: Rephrase complex Yes/No stems before touching statements. Example: "Is `xy > 0`?" rephrases to "Do `x` and `y` have the **same sign**?" Example: "Is `x^2 < x`?" rephrases to "Is `0 < x < 1`?"',
          'Hidden Value Inside Yes/No: Even if a statement does NOT tell you the exact value of `x`, it can still answer a Yes/No question! For instance, `x < −10` does not pinpoint `x`, yet it definitively answers "Is `x > 0`?" with a guaranteed NO.'
        ]
      },
      {
        heading: 'Algebra Traps: Even Exponents, Variable Cancellation & Linear Systems',
        body: 'Setters love algebraic equations that look determinable at first glance but actually hide multiple roots, cancelled zero solutions, or disguised **dependent equations**.',
        bullets: [
          'Even-Exponent Trap (`x^2 = 16`): Taking the square root gives **TWO** values: `x = +4` or `x = −4` (unless stem says `x > 0`). By contrast, an **odd exponent** (`x^3 = −64`) preserves sign and gives exactly ONE real root (`x = −4`).',
          'Never Divide by a Variable Without Checking Zero: Given `x^2 = 5x`, dividing by `x` wrongly deletes `x = 0`. Always rearrange to `x(x − 5) = 0`, revealing two solutions: `x = 0` or `x = 5`.',
          'Two Equations, Two Unknowns Check: Two linear equations determine `(x, y)` uniquely ONLY if they are **independent and consistent** (`[[a_1|a_2]] ≠ [[b_1|b_2]]`). A scalar multiple like `2x + 4y = 10` and `x + 2y = 5` is really ONE equation (insufficient).',
          'Linear Combination Shortcut ("Combo" Trap): One equation in two unknowns (`2x + 3y = 18`) cannot solve `x` or `y` separately, yet it **IS sufficient** to find `6x + 9y = 3(18) = 54` or `x + 1.5y = 9`. Always check if the target matches a multiple of the equation.',
          'Ratio vs Exact Value: Knowing `3x = 5y` (with `y ≠ 0`) is sufficient to find `[[x|y]] = [[5|3]]` or `[[2x + y|x − y]]`, even though neither `x` nor `y` is individually known. However, it is **insufficient** to find `x + y`.',
          'Quadratic Factor Uniqueness: If `x^2 − 7x + 12 = 0`, roots are `x = 3` or `4` (insufficient for Value DS unless restricted). Yet `x^2 − 6x + 9 = 0` factors to `(x − 3)^2 = 0`, giving a **unique** double root `x = 3` (sufficient!).'
        ]
      },
      {
        heading: 'Number Properties DS: Zero, Negatives, Fractions, Parity & Primes',
        body: 'In GMAT and IBA Data Sufficiency, assuming every variable is a positive integer is the fastest way to fall into a trap. Unless the stem explicitly restricts the domain, **test ALL five number zones** using the **FROZEN** checklist.',
        bullets: [
          'The **FROZEN** Test-Value Checklist: Before declaring a statement sufficient, test **F**ractions (`1/2, −1/2`), **R**oots/irrationals (`√2`), **O**ne (`1, −1`), **Z**ero (`0`), **E**xtreme large numbers (`100, −100`), and **N**egatives (`−2, −5`).',
          'Non-Integer Trap: If the stem says "Is `x` even?" and Statement (1) says `2x = 6` (`x = 3`, odd → Definite NO) vs Statement (1) says "`x/2` is an integer" (then `x` must be even integer!). Wait: if stem asks "Is `x` an integer?" and says `x + y = 5`, non-integers like `2.5 + 2.5 = 5` break uniqueness.',
          'Zero Special Properties: Zero is **even**, **neither positive nor negative**, an **integer**, and a multiple of every nonzero integer. Never forget `x = 0` when testing `x^2 ≥ 0` or `x × y = 0`.',
          'Fractions Between 0 and 1 Invert Power Order: For `0 < x < 1` (e.g., `x = 1/2`), higher powers get **smaller**: `x^3 < x^2 < x < √x`. For negative proper fractions (`−1 < x < 0`), `x < x^3 < 0 < x^2`.',
          'Prime Number Trap (`2` Is Even!): "If `p` and `q` are primes, is `p + q` even?" — NO guarantee, because `2` is the only even prime (`2 + 3 = 5` is odd, while `3 + 5 = 8` is even). Always test `p = 2`!',
          'Divisibility & Remainder Bounds: If `n` divided by `6` leaves remainder `r`, then `r ∈ {0, 1, 2, 3, 4, 5}`. Knowing "`n` is odd" narrows `r` to `{1, 3, 5}` — not unique unless combined with another divisor condition.'
        ]
      },
      {
        heading: 'Inequalities, Absolute Values & Sign-Analysis DS',
        body: 'Inequality DS questions punish anyone who multiplies by an unknown-sign variable. Translating inequalities into **number-line zones** and absolute values into **distance** makes sufficiency checks instantaneous.',
        bullets: [
          'Sign-Flip Rule: Multiplying or dividing an inequality by a **negative** number flips `<` to `>`. Never multiply both sides of `[[a|x]] > 1` by `x` unless you know the sign of `x` (instead split cases `x > 0` and `x < 0`).',
          'Absolute Value as Distance: Read `∣x − a∣ < r` as "the distance between `x` and `a` on the number line is strictly less than `r`," i.e., `a − r < x < a + r`. Example: `∣x − 3∣ < 2` gives `1 < x < 5` (immediately sufficient for "Is `x > 0`?").',
          'Integer Pinching Inside Inequalities: If `x` is an **integer** and `3 < x < 5`, then `x = 4` uniquely (SUFFICIENT!). Without the word "integer", infinitely many values like `3.5, 4.1, 4.9` fit (INSUFFICIENT).',
          'Adding vs Subtracting Inequalities: You may **ADD** two same-direction inequalities (`a > b` and `c > d ⇒ a + c > b + d`). You may **NEVER subtract** same-direction inequalities (`10 > 5` and `9 > 1` gives `1 < 4`!).',
          'Product Sign Analysis (`ab > 0`): Both `a` and `b` are positive OR both are negative (`ab > 0` does NOT imply `a > 0` individually!). Similarly, `a^2 b > 0` implies `b > 0` and `a ≠ 0`, while the sign of `a` remains completely unknown.',
          'Range Overlap for Yes/No: Suppose the question asks "Is `x > 5`?" and Statement (1) yields `x > 8`. Because the entire zone `(8, ∞)` lies inside `(5, ∞)`, answer is ALWAYS YES (sufficient). If Statement (1) yields `x < 4`, entire zone lies outside `(5, ∞)` → ALWAYS NO (sufficient). If it yields `x > 3`, zone crosses `5` → INSUFFICIENT.'
        ]
      },
      {
        heading: 'Geometry, Word Problems & Classic C-Trap Avoidance',
        body: 'In IBA DU and BB AD exams, the deadliest trap is the **C-Trap**: when combining both statements feels so satisfying and textbook-complete that you rush to pick **(C)** without noticing that **one statement alone was already sufficient**.',
        bullets: [
          'What Is the C-Trap? Example: "If `m` and `n` are integers, is `mn` even?" (1) `m` is even; (2) `n` is odd. Both together look neat, yet (1) alone ALREADY guarantees `mn` is even — correct answer is **(A)**, not (C)!',
          'How to Beat the C-Trap: Whenever (1) and (2) together solve a problem in 3 seconds and feel "too obvious", **stop for 5 seconds** and aggressively re-test whether (1) alone or (2) alone hides an algebraic rewrite, ratio, or domain constraint.',
          'Hidden Integer Constraint in Word Problems: Counts of **people, books, coins, or chairs** must be non-negative integers! A single equation like `7a + 5b = 29` with positive integers `a, b` has only **ONE** solution (`a = 2, b = 3`!) — sufficient despite looking like 1 equation in 2 unknowns.',
          'Percentage & Weighted Average Rule: To find the **exact dollar/Tk. amount**, you usually need at least one absolute quantity. To find a **ratio, percentage, or weighted average** between two groups, you only need the **ratio** of the two group sizes (`n_1 / n_2`), NOT actual headcounts.',
          'Overlapping Sets (2-Group Formula): `Total = A + B − (A ∩ B) + Neither`. If there is no "Neither" group (`Neither = 0`), knowing `Total`, `A`, and `B` determines `(A ∩ B)` immediately.',
          'Geometry Hidden Facts: For a circle, radius `r`, diameter `d`, circumference `2πr`, and area `πr^2` are ALL tied together — knowing **ANY one** determines all four! For an **equilateral** triangle or **square**, one side fixes perimeter, height, diagonal, and area. Remember: **never trust figures drawn not to scale** in DS.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: Standard GMAT/IBA 5-Option DS Code & AD/BCE Decision Matrix',
        headers: ['Code', 'Statement (1) Alone', 'Statement (2) Alone', 'Combined (1) + (2)', 'Elimination Branch'],
        rows: [
          ['A', 'Sufficient', 'NOT Sufficient', 'Not needed', 'AD branch → keep A'],
          ['B', 'NOT Sufficient', 'Sufficient', 'Not needed', 'BCE branch → keep B'],
          ['C', 'NOT Sufficient', 'NOT Sufficient', 'Sufficient', 'BCE branch → keep C'],
          ['D', 'Sufficient', 'Sufficient', 'Not needed', 'AD branch → keep D'],
          ['E', 'NOT Sufficient', 'NOT Sufficient', 'NOT Sufficient', 'BCE branch → keep E'],
          ['AD Check', 'Passes (unique / def. Yes or No)', 'Test independently (erase (1)!)', 'Never combine', 'Eliminate B, C, E'],
          ['BCE Check', 'Fails (2+ values or Yes & No)', 'Test independently', 'Combine only if (2) fails', 'Eliminate A, D'],
          ['Classic C-Trap', 'Actually passes after rewrite', 'Distractor / obvious', 'Looks too easy!', 'Recheck (1) & (2) solo']
        ]
      },
      {
        title: 'Table 1.2: Value DS vs Yes/No DS Sufficiency Verdict Reference',
        headers: ['Question Type', 'Sample Outcome of Statement', 'Verdict', 'Reason / Key Rule'],
        rows: [
          ['Value DS', 'x = 7 only', 'Sufficient', 'Single unique numerical value'],
          ['Value DS', 'x = 4 or x = −4', 'NOT Sufficient', 'Two distinct values violate uniqueness'],
          ['Value DS', 'x > 5 (even if infinite)', 'NOT Sufficient', 'Does not pinpoint one exact number'],
          ['Value DS', '7a + 5b = 29 (positive integers a, b)', 'Sufficient', 'Only (a=2, b=3) satisfies integer domain'],
          ['Yes/No DS', '100% of cases give YES', 'Sufficient', 'Definite YES — zero ambiguity'],
          ['Yes/No DS', '100% of cases give NO', 'Sufficient', 'Definite NO is 100% Sufficient!'],
          ['Yes/No DS', 'Case 1 → YES; Case 2 → NO', 'NOT Sufficient', 'Contradictory outcomes ("Maybe")'],
          ['Yes/No DS', 'x = −9 for stem "Is x > 0?"', 'Sufficient', 'Definite NO despite negative sign'],
          ['Yes/No DS', 'x = 0 for stem "Is x > 0?"', 'Sufficient', '0 is NOT positive → Definite NO']
        ]
      },
      {
        title: 'Table 1.3: Top 10 High-Frequency DS Traps & Counter-Moves',
        headers: ['Trap Name', 'Looks Like', 'Hidden Counterexample', 'Correct Verdict / Action'],
        rows: [
          ['Even Power', 'x^2 = 25 ⇒ Find x', 'x = +5 or x = −5', 'NOT sufficient unless sign given'],
          ['Variable Cancel', 'x^2 = 6x ⇒ Find x', 'x = 0 also satisfies!', 'Factor x(x − 6) = 0; never divide'],
          ['Dependent Pair', 'x + 2y = 5 and 3x + 6y = 15', 'Second is 3 × first equation', 'Only 1 equation → NOT sufficient'],
          ['Combo Miss', 'Find 4x + 6y from 2x + 3y = 11', '4x + 6y = 2(2x + 3y) = 22', 'SUFFICIENT without solving x or y'],
          ['Zero Ignored', 'Is xy > 0? given x^2 y > 0', 'x could be positive or negative', 'x is NOT guaranteed positive'],
          ['Non-Integer', 'If 2 < x < 4, find x', 'x = 2.5, 3.1, 3.9 all fit', 'NOT sufficient without "integer"'],
          ['Proper Fraction', 'Is x^2 > x? given x > 0', 'x = 1/2 gives 1/4 < 1/2', 'Test 0 < x < 1 before claiming Yes'],
          ['Even Prime 2', 'Is p + q even? (p, q primes)', '2 + 3 = 5 (odd) vs 3 + 5 = 8', 'Always test p = 2'],
          ['Inequality Sub', 'a > b, c > d ⇒ is a − c > b − d?', '10 > 5, 9 > 1 ⇒ 1 < 4', 'Never subtract same-direction ineq.'],
          ['C-Trap Rush', 'Is mn even? (1) m even (2) n odd', '(1) alone guarantees mn even', 'Answer (A), NOT (C)']
        ]
      }
    ],
    formulas: [
      {
        name: 'Linear System Unique-Solution Test',
        eq: '[[a_1|a_2]] ≠ [[b_1|b_2]]',
        note: 'Two equations a_1 x + b_1 y = c_1 and a_2 x + b_2 y = c_2 have a unique solution iff slopes differ.'
      },
      {
        name: 'Even vs Odd Exponent Rule',
        eq: 'x^2 = k (k > 0) ⇒ x = ±√k',
        note: 'Two solutions for even powers unless sign is restricted; odd power x^3 = k gives one real root.'
      },
      {
        name: 'Absolute Value Distance Inequality',
        eq: '∣x − a∣ < r ⇔ a − r < x < a + r',
        note: 'Read as distance from a on the number line strictly less than r (assuming r > 0).'
      },
      {
        name: 'Quadratic Uniqueness (Discriminant Zero)',
        eq: 'Δ = b^2 − 4ac = 0 ⇒ x = [[−b|2a]]',
        note: 'A quadratic yields a UNIQUE value in Value DS iff its discriminant equals zero (perfect square).'
      },
      {
        name: 'Linear Combination (Combo) Sufficiency',
        eq: 'px + qy = k ⇒ mpx + mqy = mk',
        note: 'Sufficient for any scalar multiple of the equation even when x and y are individually unknown.'
      },
      {
        name: 'Sum-Average Equivalence',
        eq: 'Average = [[Sum of n terms|n]]',
        note: 'Knowing any two of Average, Sum, and Count (n) uniquely determines the third.'
      },
      {
        name: 'Two-Group Weighted Average Ratio Rule',
        eq: 'W = [[n_1 A_1 + n_2 A_2|n_1 + n_2]] = [[r A_1 + A_2|r + 1]]',
        note: 'Here r = n_1 / n_2. Only the RATIO of group sizes is needed to find the weighted average.'
      },
      {
        name: 'Two-Set Inclusion–Exclusion Identity',
        eq: 'Total = n(A) + n(B) − n(A ∩ B) + Neither',
        note: 'In DS word problems, check carefully whether "Neither" is given as 0 or left unknown.'
      },
      {
        name: 'Circle Single-Parameter Coupling',
        eq: 'd = 2r,   C = 2πr,   A = πr^2',
        note: 'Knowing ANY one of r, d, C, or A (with r > 0) uniquely determines all remaining circle metrics.'
      },
      {
        name: 'Percentage Change Scale Rule',
        eq: '% Change = [[New − Old|Old]] × 100%',
        note: 'Depends strictly on the ratio New/Old; actual currency amounts are unnecessary for % questions.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 1.1: Yes/No DS — The "Definite NO" & Even-Power Trap',
        problem: 'Question: Is `x > 0`?\nStatement (1): `x^2 = 16`\nStatement (2): `x^3 = −64`\nSelect the correct GMAT/IBA DS code (`A, B, C, D, or E`).',
        diagram: 'fig-iba-ds-grid',
        steps: `Given:
• Target question: Is x > 0? (Yes/No DS — NO domain restriction on x)

Step 1 (Evaluate Statement 1 alone: x^2 = 16):
• Taking square root gives TWO roots: x = +4 OR x = −4.
• If x = +4 → "Is x > 0?" is YES.
• If x = −4 → "Is x > 0?" is NO.
• Mixed YES and NO ⇒ Statement (1) is NOT sufficient.
• AD/BCE Grid: Eliminate A and D. Remaining: B, C, E.

Step 2 (Evaluate Statement 2 alone: x^3 = −64 — erase Statement 1!):
• Odd exponent preserves sign uniquely: x = ∛(−64) = −4.
• Check target: "Is −4 > 0?" → DEFINITELY NO!
• Remember the Golden Rule: Definite NO is 100% SUFFICIENT!
• AD/BCE Grid: Since (2) alone suffices, eliminate C and E.

Answer: ==(B) Statement (2) alone is sufficient, but Statement (1) alone is not sufficient==`,
        shortcut: 'Even powers hide `±` (almost always a Yes/No trap), whereas odd powers lock down a single sign immediately — and a guaranteed **NO** earns full sufficiency!'
      },
      {
        title: 'Example 1.2: Value DS — Disguised Linear Combination (C-Trap Classic)',
        problem: 'Question: What is the value of `6a − 9b`?\nStatement (1): `2a − 3b = 14`\nStatement (2): `a + b = 17`',
        steps: `Given:
• Target question: Find the exact value of 6a − 9b (Value DS).

Step 1 (Inspect target before solving variables):
• Factor out 3: 6a − 9b = 3(2a − 3b).
• So we ONLY need the value of the combo (2a − 3b) — NOT individual values of a and b!

Step 2 (Evaluate Statement 1 alone: 2a − 3b = 14):
• Substitute directly: 6a − 9b = 3(14) = 42.
• Unique numerical value obtained ⇒ Statement (1) is SUFFICIENT!
• AD/BCE Grid: Eliminate B, C, E. Remaining: A or D.

Step 3 (Evaluate Statement 2 alone: a + b = 17 — ignore Statement 1!):
• Test (a, b) = (17, 0): 6(17) − 9(0) = 102.
• Test (a, b) = (10, 7): 6(10) − 9(7) = 60 − 63 = −3.
• Different values ⇒ Statement (2) is NOT sufficient.

Answer: ==(A) Statement (1) alone is sufficient, but Statement (2) alone is not sufficient==`,
        shortcut: 'Always **factor the target expression first**! Candidates who blindly solve the 2×2 system fall straight into the **C-Trap**.'
      },
      {
        title: 'Example 1.3: Number Properties DS — Fractions Between 0 and 1',
        problem: 'Question: If `x ≠ 0`, is `x^2 > x`?\nStatement (1): `x < 1`\nStatement (2): `x < 0`',
        steps: `Given:
• Target: Is x^2 > x? (given x ≠ 0)
• Rephrase target: x^2 − x > 0 ⇔ x(x − 1) > 0 ⇔ x < 0 OR x > 1.
• So the answer is NO ONLY when 0 < x < 1 (or x = 1).

Step 1 (Evaluate Statement 1 alone: x < 1):
• Test x = −2 (legal): x^2 = 4 > −2 → YES.
• Test x = [[1|2]] (legal): x^2 = [[1|4]] < [[1|2]] → NO.
• Both YES and NO occur ⇒ Statement (1) is NOT sufficient.
• AD/BCE Grid: Eliminate A and D. Remaining: B, C, E.

Step 2 (Evaluate Statement 2 alone: x < 0):
• Since x is negative, x^2 is ALWAYS positive (+), while x is ALWAYS negative (−).
• Positive > Negative is ALWAYS true (no matter whether x = −1/2 or x = −100)!
• Wait check x = −[[1|2]]: x^2 = [[1|4]] > −[[1|2]] → YES.
• Always YES ⇒ Statement (2) alone is SUFFICIENT!

Answer: ==(B) Statement (2) alone is sufficient, but Statement (1) alone is not sufficient==`,
        shortcut: 'Rephrasing `x^2 > x` into "`x` is outside `[0, 1]`" instantly tells you that `x < 0` guarantees YES while `x < 1` still straddles the `(0, 1)` danger zone.'
      },
      {
        title: 'Example 1.4: Word Problem DS — Hidden Integer Diophantine Uniqueness',
        problem: 'Question: A customer buys `a` pens at Tk. 7 each and `b` notebooks at Tk. 11 each (both `a ≥ 1` and `b ≥ 1`). How many notebooks did the customer buy?\nStatement (1): Total bill is Tk. 68.\nStatement (2): The customer bought more pens than notebooks (`a > b`).',
        steps: `Given:
• a, b are POSITIVE integers (counts of physical items!).
• Cost equation from Statement (1): 7a + 11b = 68.
• Target: Find the unique value of b.

Step 1 (Test Statement 1 alone: 7a + 11b = 68):
Enumerate ALL positive integer values of b such that 11b < 68 (so b ∈ {1, 2, 3, 4, 5}):
• b = 1 ⇒ 7a = 68 − 11 = 57 (not divisible by 7)
• b = 2 ⇒ 7a = 68 − 22 = 46 (not divisible by 7)
• b = 3 ⇒ 7a = 68 − 33 = 35 ⇒ a = 5 ✓
• b = 4 ⇒ 7a = 68 − 44 = 24 (not divisible by 7)
• b = 5 ⇒ 7a = 68 − 55 = 13 (not divisible by 7)
• b = 6 ⇒ 7a = 68 − 66 = 2 (not divisible by 7)
Only ONE valid pair exists: (a, b) = (5, 3) ⇒ b = 3 uniquely!
• Statement (1) alone is SUFFICIENT! (Eliminate B, C, E.)

Step 2 (Test Statement 2 alone: a > b — erase Statement 1!):
• Infinitely many pairs satisfy a > b (e.g., (2, 1) or (5, 3)).
• NOT sufficient.

Answer: ==(A) Statement (1) alone is sufficient, but Statement (2) alone is not sufficient==`,
        shortcut: 'This is the **#1 IBA C-Trap**: physical items (pens, notebooks, chairs, coins) restrict variables to positive integers — always check if `Ax + By = C` yields a single integer pair!'
      },
      {
        title: 'Example 1.5: Absolute Value & Inequality DS',
        problem: 'Question: Is `x > 2`?\nStatement (1): `∣x − 6∣ < 3`\nStatement (2): `x^2 > 4`',
        steps: `Given:
• Target: Is x > 2? (Yes/No DS)

Step 1 (Evaluate Statement 1 alone: ∣x − 6∣ < 3):
• Distance from 6 is strictly less than 3:
• 6 − 3 < x < 6 + 3 ⇒ 3 < x < 9.
• Every value in (3, 9) is strictly greater than 2 → ALWAYS YES!
• Statement (1) alone is SUFFICIENT. (Eliminate B, C, E.)

Step 2 (Evaluate Statement 2 alone: x^2 > 4):
• Taking square root: ∣x∣ > 2 ⇒ x > 2 OR x < −2.
• Test x = 3 → "Is 3 > 2?" YES.
• Test x = −3 → "Is −3 > 2?" NO.
• Mixed YES/NO ⇒ Statement (2) is NOT sufficient.

Answer: ==(A) Statement (1) alone is sufficient, but Statement (2) alone is not sufficient==`,
        shortcut: 'Translate `∣x − 6∣ < 3` visually on the number line as `[3 ... 9]` — the entire interval sits right of `2`, confirming sufficiency in 2 seconds.'
      }
    ],
    setterTraps: [
      'Trap 1 (Calling Definite NO "Insufficient"): Yes/No DS-এ নিশ্চিত "NO" মানেও ১০০% Sufficient! If Statement (1) proves x = −7 for "Is x > 0?", it IS sufficient.',
      'Trap 2 (Carrying Statement 1 Into Statement 2): While testing (2), mentally cover Statement (1) completely—otherwise you mistakenly hand out B or D.',
      'Trap 3 (Even-Power & Variable-Cancellation Blindness): x^2 = 9 yields ±3 (two values), and x^2 = 4x yields x = 0 OR 4 (never divide by x!).',
      'Trap 4 (Assuming Integer or Positive): Unless the stem explicitly states "integer" or "positive", always test 0, negative numbers, and fractions like 1/2 or −1/2.',
      'Trap 5 (The C-Trap Rush): One equation in two unknowns CAN be sufficient for a factored combo (e.g., 6x + 9y) or a positive-integer Diophantine word problem (7a + 11b = 68).',
      'Trap 6 (Non-Independent Equations & Subtracting Inequalities): Two scalar multiples (x + 2y = 5 and 2x + 4y = 10) count as ONE equation, and subtracting same-direction inequalities is mathematically illegal.'
    ],
    uncommonFramework: `IBA / BB AD Data Sufficiency 5-Step Attack Protocol:
1. Classify & Rephrase: Tag the stem as VALUE or YES/NO, underline every domain word (integer, positive, distinct, nonzero), and simplify algebraic stems (e.g., x^2 > x → x < 0 or x > 1).
2. Evaluate Statement (1) Solo: Test FROZEN edge cases (Fraction, Root, One, Zero, Extreme, Negative). Immediately lock into AD (if sufficient) or BCE (if not sufficient).
3. Wipe Slate & Test Statement (2) Solo: Pretend Statement (1) does not exist. Check ratios, factored combos, hidden integer limits, and definite NOs.
4. Combine Only in BCE Branch: Merge (1) + (2) ONLY when both solo checks failed. Check slope independence (a_1/a_2 ≠ b_1/b_2) and boundary overlap on a number line.
5. Run the 5-Second C-Trap Audit: Before bubbling (C), verify you did not miss a single-equation combo, an even/odd property, or a positive-integer Diophantine uniqueness constraint.`,
    mcqs: [
      {
        q: 'In the standard GMAT/IBA Data Sufficiency AD/BCE Grid, if Statement (1) alone IS sufficient to answer the question, which option codes remain possible?',
        options: ['A or D only', 'B, C, or E only', 'A, B, or D only', 'C or E only'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'If Statement (1) alone is sufficient, the answer is **(A)** if (2) fails alone, or **(D)** if (2) also succeeds alone. Hence eliminate B, C, E and keep ==A or D only==.'
      },
      {
        q: 'Question: Is k > 0? Statement (1): k = −9. Statement (2): k^2 = 81. Which DS verdict is correct?',
        options: ['(A) Statement (1) alone is sufficient, (2) is not', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient, neither alone is', '(E) Both together are still not sufficient'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Statement (1) fixes k = −9, answering "Is k > 0?" with a **Definite NO** — which IS 100% sufficient! Statement (2) gives k = +9 (YES) or k = −9 (NO), so NOT sufficient. Correct code: ==(A)==.'
      },
      {
        q: 'Question: What is the exact value of x? Statement (1): x^2 = 49. Statement (2): x > 0. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient, neither alone is', '(D) Each statement alone is sufficient'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Statement (1) gives x = +7 or −7 (two values → insufficient). Statement (2) gives infinitely many positive numbers (insufficient). Combined: x = +7 uniquely ⇒ ==(C)==.'
      },
      {
        q: 'Question: What is the value of x? Statement (1): x^3 = −27. Statement (2): x^2 = 9. Which DS verdict is correct?',
        options: ['(A) Statement (1) alone is sufficient, (2) is not', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient', '(D) Each statement alone is sufficient'],
        ans: 0,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Odd exponent preserves sign: x^3 = −27 yields uniquely x = −3 (sufficient). Even exponent x^2 = 9 yields x = +3 or −3 (insufficient). Correct code: ==(A)==.'
      },
      {
        q: 'Question: What is the value of 4x − 6y? Statement (1): 2x − 3y = 11. Statement (2): x + y = 5. Which DS verdict is correct?',
        options: ['(A) Statement (1) alone is sufficient, (2) is not', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient, neither alone is', '(E) Both together are insufficient'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Factor target: 4x − 6y = 2(2x − 3y). Statement (1) gives 2(11) = 22 uniquely (sufficient!). Statement (2) allows (5, 0) → 20 and (0, 5) → −30 (insufficient). Beware the C-trap! Answer: ==(A)==.'
      },
      {
        q: 'Question: What is the value of x + y? Statement (1): 2x + 4y = 16. Statement (2): 3x + 6y = 24. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient', '(E) Statements (1) and (2) together are insufficient'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Both statements simplify to the EXACT same single equation: x + 2y = 8! Test (x, y) = (8, 0) → x + y = 8, and (0, 4) → x + y = 4. Dependent equations cannot solve x + y ⇒ ==(E)==.'
      },
      {
        q: 'Question: If x is a real number, what is the value of x? Statement (1): x^2 = 8x. Statement (2): x ≠ 0. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient, neither alone is', '(E) Both together are insufficient'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Factor (1): x(x − 8) = 0 ⇒ x = 0 OR x = 8 (insufficient alone!). (2) says x ≠ 0 (insufficient alone). Combined: x = 8 uniquely ⇒ ==(C)==.'
      },
      {
        q: 'Question: Is the integer n even? Statement (1): 3n is even. Statement (2): n + 5 is odd. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient', '(D) Each statement alone is sufficient'],
        ans: 3,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Since 3 is odd, 3n is even ⇒ n MUST be even (YES — sufficient). Since 5 is odd, n + 5 is odd ⇒ n MUST be even (YES — sufficient). Both work independently ⇒ ==(D)==.'
      },
      {
        q: 'Question: If m and n are integers, is mn even? Statement (1): m is even. Statement (2): n is odd. Which DS verdict is correct?',
        options: ['(A) Statement (1) alone is sufficient, (2) is not', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient', '(D) Each statement alone is sufficient'],
        ans: 0,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'An even integer times ANY integer is ALWAYS even, so (1) alone guarantees mn is even (YES — sufficient). Under (2) alone (n odd), m = 2 → even (YES), m = 3 → odd (NO). Classic C-trap → ==(A)==.'
      },
      {
        q: 'Question: If p and q are prime numbers, is p + q even? Statement (1): p > 2. Statement (2): q > 2. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient, neither alone is', '(E) Both together are insufficient'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'With (1) alone, p = 3, q = 2 gives 5 (NO), while p = 3, q = 5 gives 8 (YES). Same failure for (2) alone. Combined: both p and q are odd primes, so odd + odd = even (ALWAYS YES) ⇒ ==(C)==.'
      },
      {
        q: 'Question: Is x^3 > x^2? Statement (1): x > 0. Statement (2): x > 1. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient', '(D) Each statement alone is sufficient'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Test proper fraction under (1): x = 1/2 gives 1/8 > 1/4 (NO), while x = 2 gives 8 > 4 (YES) → insufficient! Under (2): x > 1 ensures x^2(x − 1) > 0 always (YES) ⇒ ==(B)==.'
      },
      {
        q: 'Question: If a ≠ 0 and b ≠ 0, is a > b? Statement (1): a^2 > b^2. Statement (2): b < 0. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient', '(E) Both statements together are NOT sufficient'],
        ans: 3,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Combined test: let b = −2 (satisfies b < 0). Case 1: a = 3 (a^2 = 9 > 4) → 3 > −2 (YES). Case 2: a = −3 (a^2 = 9 > 4) → −3 > −2 (NO). Still contradictory ⇒ ==(E)==.'
      },
      {
        q: 'Question: Is x > 3? Statement (1): ∣x − 7∣ < 2. Statement (2): x < 10. Which DS verdict is correct?',
        options: ['(A) Statement (1) alone is sufficient, (2) is not', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient', '(E) Both together are insufficient'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Statement (1): ∣x − 7∣ < 2 ⇔ 5 < x < 9. Every value in (5, 9) exceeds 3 (ALWAYS YES — sufficient). Statement (2): x = 4 (YES) vs x = 1 (NO) → insufficient. Answer: ==(A)==.'
      },
      {
        q: 'Question: What is the exact value of the integer x? Statement (1): 4 < x < 6. Statement (2): x is odd. Which DS verdict is correct?',
        options: ['(A) Statement (1) alone is sufficient, (2) is not', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient', '(D) Each statement alone is sufficient'],
        ans: 0,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'Because the stem specifies **integer**, 4 < x < 6 pins x = 5 uniquely! Statement (2) gives infinitely many odd integers. Answer: ==(A)==.'
      },
      {
        q: 'Question: What is the ratio x / y (given x, y ≠ 0)? Statement (1): 3x = 7y. Statement (2): x + y = 20. Which DS verdict is correct?',
        options: ['(A) Statement (1) alone is sufficient, (2) is not', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient', '(D) Each statement alone is sufficient'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Statement (1) gives [[x|y]] = [[7|3]] directly without needing x or y individually (sufficient!). Statement (2) allows (10, 10) → ratio 1 and (15, 5) → ratio 3 (insufficient). Answer: ==(A)==.'
      },
      {
        q: 'Question: What is the area of a circle? Statement (1): Its circumference is 12π cm. Statement (2): Its diameter is 12 cm. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient', '(D) Each statement alone is sufficient'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'From (1): 2πr = 12π ⇒ r = 6 ⇒ Area = 36π cm^2 (sufficient). From (2): d = 12 ⇒ r = 6 ⇒ Area = 36π cm^2 (sufficient). Each statement alone suffices ⇒ ==(D)==.'
      },
      {
        q: 'Question: A class consists of boys and girls only. What is the class average score? Statement (1): Boys average 72 and girls average 80. Statement (2): The ratio of boys to girls is 3 : 1. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient, neither alone is', '(E) Both together are insufficient (actual counts missing)'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Weighted average = [[3(72) + 1(80)|3 + 1]] = [[216 + 80|4]] = [[296|4]] = 74. Actual headcounts are NOT needed — only the ratio! Neither works alone, both together work ⇒ ==(C)==.'
      },
      {
        q: 'Question: In a survey of 100 employees, how many drink both tea and coffee? Statement (1): 65 drink tea and 55 drink coffee. Statement (2): 10 drink neither tea nor coffee. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient, neither alone is', '(E) Both together are insufficient'],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Formula: Total = T + C − Both + Neither. Statement (1) alone leaves "Neither" unknown (Both could be 20 or 30). Statement (2) alone leaves T and C unknown. Together: 100 = 65 + 55 − Both + 10 ⇒ Both = 30 ⇒ ==(C)==.'
      },
      {
        q: 'Question: Is x^2 − y^2 = 0? Statement (1): x = −y. Statement (2): x − y = 0. Which DS verdict is correct?',
        options: ['(A) Only (1) is sufficient', '(B) Only (2) is sufficient', '(C) Both together are sufficient', '(D) Each statement alone is sufficient'],
        ans: 3,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Factor: x^2 − y^2 = (x − y)(x + y). Statement (1) gives x + y = 0 ⇒ product is 0 (ALWAYS YES). Statement (2) gives x − y = 0 ⇒ product is 0 (ALWAYS YES). Each statement alone suffices ⇒ ==(D)==.'
      },
      {
        q: 'Question: If c and d are positive integers, what is the value of d in 5c + 9d = 46 (Statement 1)? Statement (2): c > d. Which DS verdict is correct?',
        options: ['(A) Statement (1) alone is sufficient, (2) is not', '(B) Statement (2) alone is sufficient, (1) is not', '(C) Both together are sufficient', '(E) Both together are insufficient'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Test positive integers d = 1..5 in 5c + 9d = 46: d=1 → 5c=37; d=2 → 5c=28; d=3 → 5c=19; d=4 → 5c=10 ⇒ **c = 2, d = 4** ✓; d=5 → 5c=1. Unique solution under (1) alone! (2) alone fails ⇒ ==(A)==.'
      }
    ],
    written: [
      {
        q: 'Prove the sufficiency verdict (with explicit test cases and final GMAT/IBA code) for BOTH Yes/No DS problems: (a) "Is x > 0?" given (1) x^2 = 25 and (2) x^3 = −125. (b) "Is x/y > 0?" given (1) x − y > 0 and (2) xy > 0.',
        marks: 10,
        framework: '1. Rewrite each Yes/No stem in simplest logical form | 2. Test Statement (1) with legal counterexamples | 3. Erase (1) and test Statement (2) independently | 4. Conclude with AD/BCE grid and definite-NO justification.',
        modelAnswer: `Part (a): Target — Is x > 0?
• Statement (1): x^2 = 25 ⇒ x = +5 OR x = −5.
  - If x = +5 → YES; if x = −5 → NO. (Mixed ⇒ NOT sufficient.)
• Statement (2): x^3 = −125 ⇒ x = −5 uniquely (odd power preserves sign).
  - "Is −5 > 0?" → DEFINITELY NO.
  - Because a guaranteed NO resolves the question with zero ambiguity, Statement (2) IS 100% sufficient.
• Verdict (a): ==(B) Statement (2) alone is sufficient==

Part (b): Target — Is [[x|y]] > 0? (Rephrase: Do x and y share the same nonzero sign?)
• Statement (1): x − y > 0 (i.e., x > y).
  - Test (x, y) = (3, 1): [[3|1]] = 3 > 0 → YES.
  - Test (x, y) = (3, −1): [[3|−1]] = −3 < 0 → NO. (NOT sufficient.)
• Statement (2): xy > 0.
  - Product of two real numbers is positive iff BOTH are positive (+, +) or BOTH are negative (−, −).
  - In both cases, [[x|y]] > 0 is ALWAYS YES! (And y ≠ 0 automatically since xy > 0.)
• Verdict (b): ==(B) Statement (2) alone is sufficient==

Answer: (a) ==Code B==; (b) ==Code B==`
      },
      {
        q: 'Identify and formally defeat the C-Trap in the following two Value DS problems: (a) Find 10p − 15q given (1) 2p − 3q = 9 and (2) p + q = 12. (b) Find the number of deluxe tickets sold (Tk. 80 each) and regular tickets sold (Tk. 50 each), both at least 1, given (1) total revenue is Tk. 310 and (2) more regular tickets were sold than deluxe tickets.',
        marks: 10,
        framework: '1. Factor combo target or list integer domain bounds | 2. Test Statement (1) solo exhaustively | 3. Test Statement (2) solo ignoring (1) | 4. Explain explicitly why picking (C) is wrong.',
        modelAnswer: `Part (a): Target — 10p − 15q
• Rewrite target: 10p − 15q = 5(2p − 3q).
• Statement (1) alone: 2p − 3q = 9 ⇒ 10p − 15q = 5(9) = 45 (unique!).
  - Note: Individual values of p and q are NOT needed; the C-trap lures candidates into combining (1) and (2) to solve p and q separately.
• Statement (2) alone: p + q = 12.
  - Test (12, 0) → 120 vs (6, 6) → −30 (NOT sufficient).
• Verdict (a): ==(A)==, value = 45 (NOT C).

Part (b): Let d = deluxe tickets (d ≥ 1, integer), r = regular tickets (r ≥ 1, integer).
• Statement (1) alone: 80d + 50r = 310 ⇒ divide by 10: 8d + 5r = 31.
  Check every integer d ≥ 1 with 8d < 31 (so d ∈ {1, 2, 3}):
  - d = 1 ⇒ 5r = 31 − 8 = 23 (no integer r)
  - d = 2 ⇒ 5r = 31 − 16 = 15 ⇒ r = 3 ✓
  - d = 3 ⇒ 5r = 31 − 24 = 7 (no integer r)
  Only ONE integer solution exists: (d, r) = (2, 3)!
• Statement (2) alone: r > d gives infinitely many pairs (e.g., (1, 2), (2, 3)). NOT sufficient.
• Verdict (b): ==(A)==, d = 2 and r = 3 (NOT C).

Answer: Both problems defeat the C-Trap with ==Code A==.`
      },
      {
        q: 'Use the FROZEN number-properties protocol to determine sufficiency for: "If x is a real number, is x^3 − x > 0?" Statement (1): x > −1. Statement (2): ∣x∣ < 1. Prove why combining (1) + (2) still fails or succeeds.',
        marks: 10,
        framework: '1. Factor x^3 − x = x(x − 1)(x + 1) and map sign intervals on the number line | 2. Test Statement (1) across (−1, 0), 0, (0, 1), and (1, ∞) | 3. Test Statement (2) across (−1, 0), 0, and (0, 1) | 4. Evaluate (1) + (2) intersection.',
        modelAnswer: `Step 1 (Sign-chart factorization of target):
Target: Is x^3 − x > 0?
Factor: x(x − 1)(x + 1) > 0.
Critical points: −1, 0, +1. Sign by interval:
• x < −1: (−)(−)(−) = − (NO)
• −1 < x < 0: (−)(−)(+) = + (YES)
• x = 0 or ±1: 0 (NO)
• 0 < x < 1: (+)(−)(+) = − (NO)
• x > 1: (+)(+)(+) = + (YES)

Step 2 (Evaluate Statement 1 alone: x > −1):
• Test x = −[[1|2]] (in (−1, 0)): (−1/8) − (−1/2) = +[[3|8]] > 0 → YES.
• Test x = [[1|2]] (in (0, 1)): (1/8) − (1/2) = −[[3|8]] < 0 → NO.
• Verdict (1): NOT sufficient.

Step 3 (Evaluate Statement 2 alone: ∣x∣ < 1 ⇔ −1 < x < 1):
• Test x = −[[1|2]] → +[[3|8]] > 0 → YES.
• Test x = [[1|2]] → −[[3|8]] < 0 → NO.
• Test x = 0 → 0 (NOT > 0) → NO.
• Verdict (2): NOT sufficient.

Step 4 (Combine (1) + (2)):
• Intersection of (x > −1) and (−1 < x < 1) is STILL −1 < x < 1!
• Both x = −[[1|2]] (YES) and x = [[1|2]] (NO) survive inside (−1, 1).
• Combined Verdict: NOT sufficient.

Answer: ==(E) Statements (1) and (2) together are NOT sufficient==`
      },
      {
        q: 'A bank branch sells two loan products: SME Loans and Retail Loans. Write complete DS sufficiency proofs for: (a) "What is the overall weighted-average default rate?" given (1) SME default rate is 4% and Retail default rate is 2%, and (2) total SME loan volume is 1.5 times total Retail loan volume. (b) "What is the total amount of defaulted SME loans in Tk.?" using the exact same two statements.',
        marks: 10,
        framework: '1. Separate ratio/percentage target from absolute Tk. target | 2. Substitute ratio r = 1.5 into weighted-average formula | 3. Show scale invariance for (a) and scale ambiguity for (b).',
        modelAnswer: `Given Statements:
• Statement (1): d_SME = 4%, d_Ret = 2%.
• Statement (2): V_SME = 1.5 × V_Ret (ratio V_SME : V_Ret = 3 : 2).

Part (a): Overall weighted-average default rate (percentage target)
• Statement (1) alone: Without relative volumes, overall rate could lie anywhere strictly between 2% and 4%. NOT sufficient.
• Statement (2) alone: Without individual default rates, rate cannot be calculated. NOT sufficient.
• Combined (1) + (2):
  W = [[V_SME (4%) + V_Ret (2%)|V_SME + V_Ret]] = [[3(4%) + 2(2%)|3 + 2]] = [[12% + 4%|5]] = [[16%|5]] = ==3.2%==
• Verdict (a): ==(C) Both together are sufficient== (actual Tk. volume is unnecessary!).

Part (b): Total Tk. amount of defaulted SME loans (absolute currency target)
• Defaulted SME = 0.04 × V_SME.
• Even combining (1) + (2), we only know V_SME = 1.5 × V_Ret.
  - If V_Ret = Tk. 10 crore ⇒ V_SME = Tk. 15 crore ⇒ Default = Tk. 0.60 crore.
  - If V_Ret = Tk. 100 crore ⇒ V_SME = Tk. 150 crore ⇒ Default = Tk. 6.00 crore.
• Two distinct Tk. values survive ⇒ combined still NOT sufficient!
• Verdict (b): ==(E) Both together are NOT sufficient==

Answer: (a) ==Code C (3.2%)==; (b) ==Code E (missing absolute Tk. scale)==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Linear Ordering, Parallel Rows, Circular Seating & Floor/Grid Puzzles
  // =========================================================================
  {
    id: 'iba-ch2-linear-circular-seating',
    title: 'Chapter 2: Linear Ordering, Parallel Rows, Circular Seating, Floor & Multi-Attribute Grid Puzzles',
    textbook: 'R.S. Aggarwal Verbal & Non-Verbal Reasoning • GRE Big Book • IBA DU, NSI AD & BB AD',
    basicsBn: 'IBA DU, NSI AD, BB AD এবং Combined Bank SO-এর Analytical Ability সেকশনে Seating Arrangement ও Floor/Grid Puzzle থেকে নিয়মিত ১–২টি সম্পূর্ণ প্রশ্ন-সেট (৫–৮ নম্বর) এবং লিখিত Puzzle আসে। এখানে সবচেয়ে বড় ভুল হলো Facing North/Inward বনাম Facing South/Outward-এর Left/Right Flip গুলিয়ে ফেলা! মনে রাখবেন: বৃত্তে কেন্দ্রের দিকে (Inward) তাকালে বাম = ঘড়ির কাঁটার দিকে (Clockwise), আর বাইরের দিকে (Outward) তাকালে বাম = ঘড়ির কাঁটার বিপরীতে (Anti-clockwise)। এই অধ্যায়ে Linear Ordering, Parallel Rows, Circular/Square Seating, Mixed Facing, Building Floor Puzzle এবং Multi-Attribute Grid ধাপে ধাপে সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Linear Ordering, Ranking & Exact Slot-Chain Construction',
        body: 'Linear arrangement puzzles place `n` people or objects in a straight row (typically facing **North** unless stated otherwise). Winning fast means drawing fixed numbered slots (`1, 2, ..., n`) and anchoring **definite clues first** before floating blocks.',
        diagram: 'fig-iba-linear-circular',
        bullets: [
          'Standard Facing-North Convention: Slot `1` is the **extreme left (West)** end, and Slot `n` is the **extreme right (East)** end. "To the left of X" means smaller slot number; "to the right of X" means larger slot number.',
          'Crucial Wording — "Immediate" vs "To the Right Of": "**Immediately** to the right of A" fixes the adjacent slot (`pos(B) = pos(A) + 1`). Simply "to the right of A" allows ANY higher slot (`pos(B) > pos(A)`).',
          'Exact Gap Counting ("kth to the Left/Right"): "B sits **3rd to the right** of A" means `pos(B) = pos(A) + 3`, leaving **2 people** (`k − 1`) strictly between A and B — NOT 3 people!',
          'Absolute Ranking Formula: If a person is `L`-th from the left end and `R`-th from the right end of a row, total people `N = L + R − 1`. Subtract 1 so the person is not double-counted.',
          'Betweenness Without Direction: "Two people sit between A and B" allows **both** `A _ _ B` AND `B _ _ A`! Always record this as an undirected block (`∣pos(A) − pos(B)∣ = 3`) until another clue locks the order.',
          'The "Who / Which" vs "And / But" Pronoun Rule: "**A** sits left of **B**, **who** is next to **C**" — `who/which` always modifies the **immediately preceding person (B)**. By contrast, "**A** sits left of **B**, **and** is next to **C**" — `and/but/while` always refers back to the **subject (A)**!'
        ]
      },
      {
        heading: 'Double-Case Slot Splitting & Boundary Elimination',
        body: 'Strong analytical solvers never guess randomly and backtrack endlessly. When an anchor clue admits two valid placements (e.g., extreme end or flip block), split cleanly into **Case 1** and **Case 2** in parallel and kill the invalid branch on the next clue.',
        bullets: [
          'Clue Hierarchy (Process in This Order): (1) **Fixed-end / fixed-slot clues** ("E sits at an extreme end"), (2) **Rigid multi-slot blocks** (`A _ B`, `CD`), (3) **Exact count / relative clues**, (4) **Negative exclusions** ("F is not adjacent to A").',
          'When to Split Into Cases: Split ONLY on a tight binary choice (2 possibilities, max 3). If you are facing 5 possibilities, skip that clue temporarily and hook a more restrictive clue first.',
          'Longest Rigid Block First: A 4-slot block like `P _ Q R` inside a 6-seat row can start only at slot `1, 2,` or `3` — cutting search space by half immediately.',
          'Simultaneous Parallel Tracking: Write Case 1 directly above Case 2 with aligned slot numbers (`1 2 3 4 5 6`). Cross out an entire case with a clean `X` the instant ANY negative rule fails.',
          'Total Count Sanity Check: For **non-overlapping** rank positions (e.g., A is `L` from left, B is `R` from right, `m` people between them), `Total = L + R + m`. For **overlapping** positions (minimum total), `Total = L + R − m − 2`.',
          'End-of-Row Audit: Always re-verify every single sentence of the prompt against your finished arrangement before answering Question 1 — a single flipped adjacent pair ruins all 5 linked MCQs!'
        ]
      },
      {
        heading: 'Parallel Rows (North-Facing vs South-Facing Opposite Setup)',
        body: 'Parallel-row puzzles seat one row facing **South** (top row looking down) directly opposite another row facing **North** (bottom row looking up). Your left and right match the **North** row natively, and **invert completely** for the **South** row.',
        bullets: [
          'Bottom Row (Facing North): Left = **West (your left)**; Right = **East (your right)**. Increasing index moves left → right.',
          'Top Row (Facing South): Looking down at the page, their **RIGHT** is on **your left (West)**, and their **LEFT** is on **your right (East)**! Label `R ← S-Row → L` directly above the top row before reading clues.',
          'Opposite / Facing Directly: Column `i` of Row 1 always faces Column `i` of Row 2. "A faces the person sitting 2nd to the left of B" combines BOTH rows — decode B\'s row facing direction first!',
          'Diagonal Opposite Rule: Diagonally opposite means the **two opposite corners** — e.g., extreme-left end of Row 1 and extreme-right end of Row 2. Diagonal pairs never share the same column.',
          'Separate Row Membership Carefully: First list which group goes in Row 1 (e.g., `A, B, C, D` facing South) and which goes in Row 2 (`P, Q, R, S` facing North). Never accidentally slot a Row-2 person into Row 1.',
          'Double-Check Relative Left/Right in South Row: When a clue says "Q sits immediately to the **left** of P" (both facing South), place `P` first, then put `Q` to **your right** of `P`.'
        ]
      },
      {
        heading: 'Circular & Square Seating: Inward vs Outward Left/Right Flip',
        body: 'Circular seating removes "extreme ends", making **relative clockwise / anti-clockwise direction** everything. One flipped arrow turns a guaranteed 5/5 set into a 0/5 disaster.',
        bullets: [
          'Facing Center (Inward) Rule: Imagine sitting in the chair looking toward the table center — your **RIGHT** moves **Anti-Clockwise (ACW)**, and your **LEFT** moves **Clockwise (CW)**!',
          'Facing Outside (Outward) Rule: Looking away from the center flips BOTH directions — your **RIGHT** moves **Clockwise (CW)**, and your **LEFT** moves **Anti-Clockwise (ACW)**!',
          'Mixed Inward/Outward Strategy: Draw a small arrow at **every seat** (`↓` inward, `↑` outward). NEVER assume a seat faces inward unless the clue explicitly fixes its direction.',
          'First-Person Anchor Principle: Because a circle is rotationally symmetric, place the **most connected person** (usually facing center) at the **6 o\'clock (bottom)** seat — at 6 o\'clock facing center, their left/right matches your own body directly!',
          'Opposite Seat Formula (Even `n`): Directly opposite seat `i` is seat `(i + n/2) mod n` (for `n = 8`, seat 1 faces 5, 2 faces 6, 3 faces 7, 4 faces 8). Odd-sized circles (`n = 5, 7`) have **NO directly opposite seat**.',
          'Square & Rectangular Tables: For 8 people at a square table (4 corners + 4 middle edges), track seat **type** (`C` = corner, `E` = edge) alongside facing direction (`In` vs `Out`). Often corners face inward while edges face outward — tag every seat (`C-In`, `E-Out`) before solving!'
        ]
      },
      {
        heading: 'Floor, Building & Box-Stack Puzzles',
        body: 'Floor and vertical-stack puzzles map entities to numbered levels. The **ground floor is ALWAYS Floor 1** (topmost = `N`), unless a prompt explicitly defines a basement/ground = 0.',
        bullets: [
          'Draw Vertically Top-Down: Write Floor `N` at the **top** and Floor `1` at the **bottom** so phrases like "immediately above" (`floor + 1`), "below" (`< floor`), and "topmost" match visual intuition automatically.',
          'Between-Floor Arithmetic: "There are **2 floors** between A and B" means `∣floor(A) − floor(B)∣ = 3` (NOT 2!). Example: Floor `5` and Floor `2` have Floors `3` and `4` between them.',
          'Odd / Even Floor Clues: Always write `(O)` or `(E)` beside each floor label when clues mention "lives on an even-numbered floor" or "lives on an odd floor above Floor 3" (leaving only Floor 5 or 7, etc.).',
          'Vacant Floor Caution: In high-difficulty BB AD/IBA sets, one floor may be **vacant**! Distinguish carefully between "**2 floors** between A and B" (includes vacant floor!) vs "**2 persons** live between A and B" (excludes vacant floor!).',
          'Box / Book Stack Equivalence: Identical logic applies to vertical box stacks (bottom box = 1, top box = `N`), shelf puzzles, and stacked files — lock the **most restrictive gap clue** first.',
          'Negative Floor-Adjacency Rules: Mark `≠` exclusions directly inside each candidate row cell (e.g., `Floor 4: [not A, not C]`) so eliminations accumulate cleanly until only one candidate remains.'
        ]
      },
      {
        heading: 'Multi-Attribute Grid Puzzles (Person × City × Profession / Color)',
        body: 'Multi-attribute puzzles attach 2 or 3 variables (e.g., Person, Floor/Seat, Department, City) simultaneously. Combining a **slot table** with a concise **side-clue scratchpad** keeps every link visible without clutter.',
        bullets: [
          'Primary Spine Selection: Always use the **fixed ordered dimension** (Seat `1–6`, Floor `1–6`, Day `Mon–Sat`, or Position `1–7`) as your table\'s backbone rows/columns — NEVER use unordered people names as the main spine.',
          'Separate Positive Links from Negative Links: Write confirmed pairs cleanly (`B = Dhaka`, `HR = Floor 4`). List negative pairings in a dedicated margin column (`≠ IT`, `≠ Sylhet`) so you cross them out once assigned.',
          'Pair-Chaining Technique: Link partial clues across attributes (`A → IT`, `IT → Floor 3`, `Floor 3 → Red` immediately collapses to `A = IT = Floor 3 = Red`).',
          'Count-Balance Exhaustion: Once `n − 1` slots contain fixed attributes (e.g., 5 of 6 colors assigned), immediately assign the last remaining color to the lone open slot — do not leave obvious forced fills unrecorded.',
          'Exact Checkmark Matrix (When Unordered): If there is NO floor/day/seat order (pure matching: 4 officers × 4 cities × 4 cars), draw a crisp `L`-shaped triangular **cross-off grid** (`✓` for definite match, `×` for definite mismatch). Placing one `✓` auto-fills its entire row and column with `×`!',
          'Eliminate Unpaired Leftovers: When solving "Who sits between X and Y?" or "Which combination is correct?", cross-verify BOTH attributes inside the selected option — exam decoys often match Person right and City wrong!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Complete Directional Left/Right Mapping Cheat Sheet',
        headers: ['Layout & Facing', 'Seat / Position Orientation', 'Immediate LEFT Moves', 'Immediate RIGHT Moves'],
        rows: [
          ['Linear — Facing North', 'Standard row facing top of page', 'Toward West (index − 1)', 'Toward East (index + 1)'],
          ['Linear — Facing South', 'Row facing bottom of page', 'Toward East (index + 1)', 'Toward West (index − 1)'],
          ['Parallel Row — Top (South)', 'Upper row looking down', 'To YOUR right (index + 1)', 'To YOUR left (index − 1)'],
          ['Parallel Row — Bottom (North)', 'Lower row looking up', 'To YOUR left (index − 1)', 'To YOUR right (index + 1)'],
          ['Circular — Facing Center (In)', 'Looking inward at hub', 'Clockwise (CW)', 'Anti-Clockwise (ACW)'],
          ['Circular — Facing Outward (Out)', 'Looking away from hub', 'Anti-Clockwise (ACW)', 'Clockwise (CW)'],
          ['6 o\'clock Seat (Facing Center)', 'Best anchor seat on clock face', 'To YOUR left (7 o\'clock)', 'To YOUR right (5 o\'clock)'],
          ['12 o\'clock Seat (Facing Center)', 'Top seat on clock face', 'To YOUR right (1 o\'clock)', 'To YOUR left (11 o\'clock)']
        ]
      },
      {
        title: 'Table 2.2: Exact Seating Wording Decoder & Slot Formula',
        headers: ['Exam Phrase', 'Mathematical Meaning', 'People Strictly Between', 'Order Ambiguity?'],
        rows: [
          ['B is immediately right of A', 'pos(B) = pos(A) + 1', '0', 'Fixed'],
          ['B is immediately left of A', 'pos(B) = pos(A) − 1', '0', 'Fixed'],
          ['B is 2nd to the right of A', 'pos(B) = pos(A) + 2', '1', 'Fixed'],
          ['B is 3rd to the left of A', 'pos(B) = pos(A) − 3', '2', 'Fixed'],
          ['B sits adjacent to A', '∣pos(B) − pos(A)∣ = 1', '0', 'Two cases (L or R)'],
          ['2 people sit between A and B', '∣pos(B) − pos(A)∣ = 3', '2', 'Two cases (A..B or B..A)'],
          ['B sits to the right of A', 'pos(B) > pos(A)', '≥ 0 (variable)', 'Floating inequality'],
          ['A and B sit diagonally opposite', 'Opposite corners of row/rect', 'Max possible', 'Swap row/corner if unfixed'],
          ['A, who is next to C, is left of B', 'A next to C AND A left of B', '—', 'who = A (nearest noun)']
        ]
      },
      {
        title: 'Table 2.3: Puzzle Archetype Selection & Anchor-Clue Strategy',
        headers: ['Puzzle Type', 'Primary Spine to Draw', 'Best First Clue (Anchor)', 'Common Fatal Mistake'],
        rows: [
          ['Linear Row (1D)', 'Horizontal slots 1 .. N', 'Extreme-end or rigid block', 'Reading "3rd right" as 3 between'],
          ['Parallel Rows', 'Two stacked rows (S / N)', 'End-corner or opposite pair', 'Forgetting top row flips L/R'],
          ['Circular (Inward)', 'Clock-face circle + arrows', 'Seat 6 o\'clock (facing in)', 'Confusing CW with right!'],
          ['Circular (Mixed)', 'Circle + explicit In/Out arrows', 'Person with known facing + gap', 'Assuming unmentioned seat faces In'],
          ['Square Table', '4 Corner (C) + 4 Edge (E) slots', 'Corner/Edge + facing clue', 'Mixing corner seat with edge seat'],
          ['Floor / Building', 'Vertical stack N down to 1', 'Odd/even floor + exact gap', 'Starting ground floor at 0'],
          ['Vacant Floor Set', 'Vertical stack N down to 1', 'Vacant floor parity/bound', 'Equating floors between = people between'],
          ['Multi-Attribute', 'Slot table + side attribute list', 'Cross-linked 3-way clues', 'Matching one attribute, missing second']
        ]
      }
    ],
    formulas: [
      {
        name: 'Linear Total from Both Ends (Single Person)',
        eq: 'N = L + R − 1',
        note: 'If a person ranks L-th from left and R-th from right, subtract 1 to avoid double-counting.'
      },
      {
        name: 'Rank from Opposite End',
        eq: 'R = N − L + 1',
        note: 'Given total count N and position L from one end, add 1 after subtracting.'
      },
      {
        name: 'People Strictly Between Two Positions',
        eq: 'Between = ∣pos(A) − pos(B)∣ − 1',
        note: 'For Floor 5 and Floor 2, floors strictly between = ∣5 − 2∣ − 1 = 2 (Floors 3 and 4).'
      },
      {
        name: 'Non-Overlapping Total (Rank Separation)',
        eq: 'N_non = L + R + m',
        note: 'Used for maximum row size when m people sit strictly between A (L from left) and B (R from right).'
      },
      {
        name: 'Overlapping Total (Minimum Row Size)',
        eq: 'N_min = L + R − m − 2',
        note: 'Valid only when m < min(L, R) − 1; otherwise overlapping arrangement is impossible.'
      },
      {
        name: 'Distinct Linear Arrangements',
        eq: 'P_linear = n!',
        note: 'Number of distinct orders of n distinct persons along a straight line (endpoints matter).'
      },
      {
        name: 'Distinct Circular Arrangements (Inward)',
        eq: 'P_circular = (n − 1)!',
        note: 'Rotations are identical in a circle with no numbered seats, dividing n! by n.'
      },
      {
        name: 'Opposite Seat Index (Even Circle n)',
        eq: 'opp(i) = ((i − 1 + [[n|2]]) mod n) + 1',
        note: 'For n = 8: 1↔5, 2↔6, 3↔7, 4↔8. Odd circles have NO directly opposite seat.'
      },
      {
        name: 'Gap Distance for "k-th to Left / Right"',
        eq: '∣Δindex∣ = k,   Between = k − 1',
        note: 'Example: "4th to the right" advances index by 4 and places exactly 3 persons in between.'
      },
      {
        name: 'Floor-to-Floor Difference vs Vacant Floor',
        eq: '∣F_A − F_B∣ = (Persons between) + V + 1',
        note: 'Here V = 1 if the vacant floor lies strictly between A and B, else V = 0.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 2.1: 7-Person Linear Ordering (Facing North)',
        problem: 'Seven analysts — `A, B, C, D, E, F, G` — sit in a straight row facing **North** (Slots 1 to 7, left to right).\nRules:\n1. `D` sits at the exact center of the row.\n2. `A` sits immediately to the left of `D`.\n3. `B` sits 2nd to the right of `D`.\n4. `E` sits at one of the extreme ends, adjacent to `B`.\n5. `C` sits immediately to the left of `F`.\n6. `G` is NOT adjacent to `E`.\nFind the unique seating order from Slot 1 to Slot 7.',
        diagram: 'fig-iba-linear-circular',
        steps: `Given:
• 7 slots facing North: [1] [2] [3] [4] [5] [6] [7]

Step 1 (Place exact-center and anchored clues 1, 2, 3):
• Center of 7 = Slot 4 ⇒ D = 4
• A immediately left of D ⇒ A = 3
• B is 2nd right of D ⇒ B = 4 + 2 = 6
Grid: [_] [_] [A] [D] [_] [B] [_]

Step 2 (Apply Rule 4 — E at extreme end, adjacent to B):
• Extreme ends are Slot 1 and Slot 7. Only Slot 7 is adjacent to B (Slot 6)!
• Therefore E = 7.
Grid: [_] [_] [A] [D] [_] [B] [E]

Step 3 (Apply Rule 5 — rigid block [C F]):
• Remaining empty slots: 1, 2, and 5.
• Only adjacent pair of empty slots is (1, 2) ⇒ C = 1, F = 2.
• Only remaining person G fills Slot 5!

Step 4 (Verify Rule 6):
• G = 5, E = 7 ⇒ NOT adjacent ✓.
• Final Check: D=4 (center ✓), A=3 (imm. left D ✓), B=6 (2nd right D ✓), E=7 (end & adj B ✓), CF=(1,2) (✓).

Answer: ==C – F – A – D – G – B – E==`,
        shortcut: 'Always place the **center + rigid block (`[C F]`)** before guessing isolated letters — the lone open slot fills itself automatically.'
      },
      {
        title: 'Example 2.2: Parallel Rows (Top South vs Bottom North)',
        problem: 'Eight bankers sit in two parallel rows of 4 facing each other:\n• Top Row (facing **South**): `A, B, C, D`\n• Bottom Row (facing **North**): `P, Q, R, S`\nRules:\n1. `A` sits at the extreme **left end** of his row (facing South).\n2. `B` faces `Q`.\n3. `R` sits at the extreme **left end** of the North row.\n4. `D` sits immediately to the **right** of `C` (facing South), and `C` faces `S`.\n5. `P` sits immediately to the **right** of `Q`.\nFind the exact arrangement of both rows (left-to-right on the page, i.e., West → East).',
        steps: `Given (Always mark facing direction on page!):
• Top Row (South, page W → E): [1] [2] [3] [4]  (South RIGHT ← | → South LEFT)
• Bottom Row (North, page W → E): [1] [2] [3] [4]  (North LEFT ← | → North RIGHT)

Step 1 (Place extreme ends — Rules 1 and 3):
• A is at extreme LEFT of SOUTH row ⇒ page RIGHT end = Column 4! (A = Top-4)
• R is at extreme LEFT of NORTH row ⇒ page LEFT end = Column 1! (R = Bot-1)

Step 2 (Apply Rule 4 — D imm. right of C facing South):
• Facing South, "right of C" is toward page LEFT (West), so block on page is [D] [C]!
• Available columns in Top Row: 1, 2, 3.
• Thus (D, C) = (1, 2) OR (2, 3).

Step 3 (Cross-check with Rules 2 and 5):
• Empty Bottom slots: 2, 3, 4. Rule 5: [Q] [P] adjacent block (North row).
• Rule 2: B faces Q.
  - Try (D, C) = (1, 2): then Top-3 = B ⇒ Bot-3 = Q ⇒ Bot-4 = P (satisfies [Q][P]!), leaving Bot-2 = S.
    Check Rule 4 "C faces S": C = Top-2 faces S = Bot-2 ✓!
  - Check alternative (D, C) = (2, 3): then Top-1 = B ⇒ Bot-1 = Q, IMPOSSIBLE because R = Bot-1!

Step 4 (Final verification of all 5 rules):
• Top (W→E, facing South): D(1), C(2), B(3), A(4)
• Bot (W→E, facing North): R(1), S(2), Q(3), P(4)
• Check A = extreme South-left (Col 4) ✓, B faces Q (Col 3) ✓, R = extreme North-left (Col 1) ✓, D imm. South-right of C (Col 1 is West of Col 2) ✓, C faces S (Col 2) ✓, P imm. North-right of Q (Col 4) ✓.

Answer: Top (W→E): ==D – C – B – A== | Bottom (W→E): ==R – S – Q – P==`,
        shortcut: 'Write `R ← (S) → L` right above the top row! One glance stops you from placing `A` on the wrong end.'
      },
      {
        title: 'Example 2.3: 6-Person Circular Table (All Facing Center)',
        problem: 'Six officers — `P, Q, R, S, T, U` — sit around a circular table **facing the center** (seats numbered `1` to `6` clockwise, with Seat `1` at 6 o\'clock).\nRules:\n1. `P` sits at Seat `1` (6 o\'clock).\n2. `R` sits 2nd to the **left** of `P`.\n3. `T` sits **directly opposite** `P`.\n4. `Q` sits immediately to the **right** of `P`.\n5. `S` sits immediately to the **left** of `T`.\nFind the exact clockwise seating order starting from `P`.',
        steps: `Given (Facing Center: LEFT = Clockwise (+1), RIGHT = Anti-Clockwise (−1)):
• Seats CW: 1 → 2 → 3 → 4 → 5 → 6 → 1

Step 1 (Anchor P and directly opposite T):
• P = Seat 1
• Opposite of 1 in 6-seat circle = 1 + 3 = Seat 4 ⇒ T = Seat 4

Step 2 (Apply left/right CW/ACW clues):
• R is 2nd to the LEFT (CW) of P (1) ⇒ 1 + 2 = Seat 3 ⇒ R = Seat 3
• Q is immediately to the RIGHT (ACW) of P (1) ⇒ 1 − 1 = Seat 6 ⇒ Q = Seat 6
• S is immediately to the LEFT (CW) of T (4) ⇒ 4 + 1 = Seat 5 ⇒ S = Seat 5

Step 3 (Fill final seat):
• Only remaining seat is Seat 2 ⇒ U = Seat 2!

Step 4 (Full clockwise verification):
1: P | 2: U | 3: R | 4: T | 5: S | 6: Q
• R (3) is 2nd CW (left) of P (1) ✓
• T (4) is opposite P (1) ✓
• Q (6) is imm. ACW (right) of P (1) ✓
• S (5) is imm. CW (left) of T (4) ✓

Answer: Clockwise from P: ==P – U – R – T – S – Q==`,
        shortcut: 'Seat `1` at 6 o\'clock facing inward gives Clockwise = **Left** (+1) and Anti-Clockwise = **Right** (−1). Convert every verbal clue to `+` or `−` modular steps!'
      },
      {
        title: 'Example 2.4: Circular Table with Mixed Facing (Inward & Outward Flip)',
        problem: 'Six friends — `A, B, C, D, E, F` — sit around a circular table (seats `1–6` clockwise).\n• `A, C, E` face **Inward** (center); `B, D, F` face **Outward**.\nRules:\n1. `A` sits at Seat `1` (facing In).\n2. `B` sits 2nd to the **left** of `A`.\n3. `D` sits **directly opposite** `B`.\n4. `C` sits immediately to the **left** of `B` (remember B faces OUT!).\n5. `F` sits immediately to the **left** of `D` (remember D faces OUT!).\nDetermine the clockwise order `1 → 6`.',
        steps: `Given (Facing Rules):
• IN (A, C, E): LEFT = CW (+1), RIGHT = ACW (−1)
• OUT (B, D, F): LEFT = ACW (−1), RIGHT = CW (+1)

Step 1 (Place A, B, and opposite D):
• A = Seat 1 (IN)
• B is 2nd LEFT of A (IN ⇒ CW +2): Seat 1 + 2 = Seat 3 ⇒ B = Seat 3 (OUT)
• D is directly opposite B (3): Seat 3 + 3 = Seat 6 ⇒ D = Seat 6 (OUT)

Step 2 (Apply OUTWARD flipped rules for B and D):
• C is immediately LEFT of B (Seat 3, OUT ⇒ ACW −1): Seat 3 − 1 = Seat 2 ⇒ C = Seat 2 (IN)
• F is immediately LEFT of D (Seat 6, OUT ⇒ ACW −1): Seat 6 − 1 = Seat 5 ⇒ F = Seat 5 (OUT)

Step 3 (Fill final seat):
• Only empty seat is Seat 4 ⇒ E = Seat 4 (IN).

Step 4 (Full verification of all 5 rules):
1: A(In) | 2: C(In) | 3: B(Out) | 4: E(In) | 5: F(Out) | 6: D(Out)
• B (3) is 2nd CW (left) of A (1, In) ✓
• D (6) is opposite B (3) ✓
• C (2) is imm. ACW (left) of B (3, Out) ✓
• F (5) is imm. ACW (left) of D (6, Out) ✓

Answer: Clockwise order ==A – C – B – E – F – D==`,
        shortcut: 'Always write `IN: L=CW, R=ACW` and `OUT: L=ACW, R=CW` at the top — converting facing flips into `+1` and `−1` guarantees zero sign errors!'
      },
      {
        title: 'Example 2.5: 6-Floor Building Multi-Attribute Puzzle',
        problem: 'Six executives — `J, K, L, M, N, O` — live on Floors `1` to `6` (Ground = `1`, Top = `6`).\nRules:\n1. `K` lives on Floor `4`.\n2. Exactly `2` floors lie between `K` and `J`.\n3. `M` lives immediately above `N`.\n4. `L` lives on an **even-numbered** floor, strictly below `K`.\n5. `O` lives immediately above `L`.\nDetermine the exact floor assignment from Floor `6` down to Floor `1`.',
        steps: `Given:
• Vertical floors: 6 (top) down to 1 (ground)

Step 1 (Place anchor K and Rule 2 — 2 floors between K and J):
• K = Floor 4.
• ∣Floor(J) − 4∣ = 2 + 1 = 3 ⇒ Floor(J) = 1 OR 7. Since max floor is 6, J = Floor 1!
Stack so far: 6[_] 5[_] 4[K] 3[_] 2[_] 1[J]

Step 2 (Apply Rules 4 and 5 — L on even floor < 4, O immediately above L):
• The ONLY even floor strictly below Floor 4 is Floor 2 ⇒ L = Floor 2!
• O lives immediately above L ⇒ O = Floor 3!
Stack so far: 6[_] 5[_] 4[K] 3[O] 2[L] 1[J]

Step 3 (Apply Rule 3 — rigid block [M immediately above N]):
• Remaining empty floors are Floor 6 and Floor 5 ⇒ M = Floor 6, N = Floor 5!

Step 4 (Verification of all 5 rules):
6: M | 5: N | 4: K | 3: O | 2: L | 1: J
• K = 4 ✓ | 2 floors between K(4) & J(1): Floors 3, 2 ✓ | M above N (6 > 5) ✓
• L = 2 (even, < 4) ✓ | O = 3 (imm. above L) ✓

Answer: ==6:M, 5:N, 4:K, 3:O, 2:L, 1:J==`,
        shortcut: 'Write vertical floors `6 → 1` and immediately lock parity clues (`even floor < 4` = Floor `2` only) to collapse the entire building in 3 moves.'
      }
    ],
    setterTraps: [
      'Trap 1 ("kth Right" ≠ "k Between"): "B is 3rd to the right of A" puts exactly 2 persons (k − 1) between A and B — never 3!',
      'Trap 2 (Circular Left/Right Flip): Inward facing এ বাম = Clockwise এবং ডান = Anti-Clockwise; Outward facing হলে দুটোই উল্টে যায়!',
      'Trap 3 (Parallel Top-Row Flip): Top row facing South has its RIGHT on your left (West) and its LEFT on your right (East). Always label R ← S → L.',
      'Trap 4 ("Who/Which" vs "And/But"): "A sits left of B, who sits next to C" links B–C (nearest noun), NOT A–C.',
      'Trap 5 (Ground Floor Convention & Vacant Floor): Ground floor = 1 (unless prompt explicitly says 0). With a vacant floor, "2 floors between" includes the empty floor, whereas "2 persons between" skips it.',
      'Trap 6 (Ranking Double-Count): Combining L-th from left and R-th from right requires N = L + R − 1 (never forget the −1!).'
    ],
    uncommonFramework: `IBA / NSI AD / BB AD Seating & Floor Puzzle Attack Framework:
1. Build the Right Spine: Horizontal slots (1..N) for linear, stacked R←S→L / L←N→R rows for parallel, clock-face with explicit In/Out arrows for circular/square, vertical N→1 stack for floors.
2. Rank Clues Before Writing: Process (1) Fixed ends/floors/slots → (2) Rigid adjacent blocks → (3) Exact gaps → (4) Negative exclusions last.
3. Split Cleanly (Max 2–3 Cases): Never erase-and-guess on a single grid; align Case 1 and Case 2 vertically and cross out dead cases on the first rule violation.
4. Separate Pronoun & Facing Rules: Underline "who/which" vs "and/but", and translate every directional word into exact +1/−1 or CW/ACW arithmetic.
5. Mandatory 10-Second Verification: Check EVERY prompt rule from Rule 1 to the last rule against your finished diagram before answering even one MCQ.`,
    mcqs: [
      {
        q: 'In a straight row of students facing North, Rahim ranks 14th from the left end and 19th from the right end. How many students are in the row?',
        options: ['31', '32', '33', '34'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Total = L + R − 1 = 14 + 19 − 1 = ==32== students.'
      },
      {
        q: 'In a row of 45 candidates facing North, Karim is 17th from the left end. What is Karim’s exact position from the right end?',
        options: ['27th', '28th', '29th', '30th'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'Position from right = N − L + 1 = 45 − 17 + 1 = ==29th==.'
      },
      {
        q: 'In a linear row facing North, A sits 3rd to the left of B, and B sits 5th to the right of C. How many persons sit strictly between A and C?',
        options: ['0', '1', '2', '3'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Place C = 1. B = 1 + 5 = 6. A = 6 − 3 = 3. Persons strictly between A (3) and C (1) = ∣3 − 1∣ − 1 = ==1== (Slot 2).'
      },
      {
        q: 'Five people A, B, C, D, E sit facing North. C is at the extreme right end. B sits immediately left of C. A sits immediately right of D. E sits immediately left of D. Who sits in the exact middle (Slot 3)?',
        options: ['A', 'B', 'D', 'E'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'End anchors: C = 5, B = 4. Remaining slots 1–3 hold rigid block [E – D – A]: E = 1, D = 2, A = 3. Exact middle (Slot 3) is ==A==.'
      },
      {
        q: 'In a circular table of 8 seats facing the CENTER (numbered 1–8 clockwise), which seat lies 3rd to the LEFT of Seat 2?',
        options: ['Seat 4', 'Seat 5', 'Seat 6', 'Seat 7'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Facing center ⇒ LEFT moves **Clockwise (+1)**. Start at Seat 2 and advance +3 clockwise: 2 + 3 = ==Seat 5==.'
      },
      {
        q: 'In a circular table of 8 seats facing OUTWARD (numbered 1–8 clockwise), which seat lies 2nd to the RIGHT of Seat 7?',
        options: ['Seat 1', 'Seat 2', 'Seat 5', 'Seat 8'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Facing outward ⇒ RIGHT moves **Clockwise (+1)**. Advance +2 clockwise from Seat 7 (mod 8): 7 → 8 → ==Seat 1==.'
      },
      {
        q: 'Eight people sit around a circular table numbered 1–8 clockwise, all facing the center. Which seat is directly opposite Seat 3?',
        options: ['Seat 6', 'Seat 7', 'Seat 8', 'Seat 5'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'For even n = 8, opposite seat shifts by n/2 = 4: Seat 3 + 4 = ==Seat 7==.'
      },
      {
        q: 'In a circular arrangement of 7 people facing the center, how many people sit directly opposite any single given person?',
        options: ['0 (no directly opposite seat)', '1', '2', '3'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'An odd-numbered circle (n = 7) has **no** directly opposite seat! Across from any seat lies a gap between two seats ⇒ ==0==.'
      },
      {
        q: 'In a top parallel row facing South (columns 1–5 from West to East), if M sits in Column 3, which column is immediately to the RIGHT of M?',
        options: ['Column 1', 'Column 2', 'Column 4', 'Column 5'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Facing South flips L/R: RIGHT moves **West (page left, index − 1)**. Immediately right of Column 3 is ==Column 2==.'
      },
      {
        q: 'In two opposite 4-person rows (Top facing South, Bottom facing North, cols 1–4 W→E), P is at Top-Col 1. Which seat is diagonally opposite P?',
        options: ['Top-Col 4', 'Bottom-Col 1', 'Bottom-Col 4', 'Bottom-Col 2'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Diagonal opposite joins opposite rows AND opposite ends: Top-Col 1 faces diagonally across to ==Bottom-Col 4==.'
      },
      {
        q: 'In a row of 6 friends facing North, if A is 4th from the left and B is 5th from the right, how many distinct seats can separate A and B?',
        options: ['0 (adjacent)', '1', '2', '3'],
        ans: 1,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'Convert B to left-index: 6 − 5 + 1 = 2. Now A = 4 and B = 2. Seats strictly between = ∣4 − 2∣ − 1 = ==1== (Slot 3).'
      },
      {
        q: 'On a linear queue facing North, Nadia is 12th from the left and Tania is 15th from the right. If 4 people stand strictly between them, what is the MAXIMUM total number of people in the queue?',
        options: ['21', '27', '31', '35'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Maximum uses the **non-overlapping** formula: N_max = L + R + m = 12 + 15 + 4 = ==31==.'
      },
      {
        q: 'Using the same data (Nadia 12th from left, Tania 15th from right, 4 people strictly between them), what is the MINIMUM total number of people in the queue?',
        options: ['19', '21', '23', '25'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Check validity: m = 4 < min(12, 15) − 1 = 11 ✓. Minimum uses overlapping formula: N_min = L + R − m − 2 = 12 + 15 − 4 − 2 = ==21==.'
      },
      {
        q: 'Read the clue: "P sits immediately left of Q, who sits 2nd right of R" (all facing North). If R is at Slot 2, where does P sit?',
        options: ['Slot 1', 'Slot 3', 'Slot 4', 'Slot 5'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: '"Who" modifies the nearest noun (**Q**). Thus Q is 2nd right of R (2 + 2 = Slot 4). P is immediately left of Q (4 − 1) ⇒ ==Slot 3==.'
      },
      {
        q: 'Five floors (1 = ground, 5 = top) house P, Q, R, S, T. T lives on Floor 5. Exactly 2 floors lie between T and Q. S lives immediately above R. Who lives on Floor 1?',
        options: ['P', 'Q', 'R', 'S'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'T = 5. Two floors between T and Q ⇒ Q = 5 − 3 = 2. Remaining floors: 1, 3, 4. Rigid block [S above R] fits ONLY on (4, 3) ⇒ S = 4, R = 3. Lone floor 1 goes to ==P==.'
      },
      {
        q: 'Six boxes (bottom = 1, top = 6) are stacked vertically. Two boxes sit between X and Y, and Y is immediately above Z. If X is at position 6 (top), what position is Z?',
        options: ['1', '2', '3', '4'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'X = 6. Two boxes between X and Y ⇒ Y = 6 − 3 = 3. Y immediately above Z ⇒ Z = 3 − 1 = ==2==.'
      },
      {
        q: 'In how many distinct ways can 5 directors be seated around a circular conference table (rotations considered identical)?',
        options: ['24', '60', '120', '720'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Circular arrangements formula: (n − 1)! = (5 − 1)! = 4! = ==24==.'
      },
      {
        q: 'At a square table of 8 seats (4 corners facing IN, 4 middle edges facing OUT), seat numbering runs clockwise: C1, E2, C3, E4, C5, E6, C7, E8. Which seat sits immediately to the LEFT of E2?',
        options: ['C1', 'C3', 'E4', 'E8'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'E2 is an edge seat facing **OUTWARD** ⇒ LEFT moves **Anti-Clockwise (−1)**. Seat 2 − 1 = ==C1==.'
      },
      {
        q: 'In a 7-floor building where Floor 4 is VACANT, Executive A lives on Floor 6 and Executive B lives on Floor 2. How many **persons** live strictly between A and B?',
        options: ['1', '2', '3', '4'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Floors strictly between 6 and 2 are Floors 5, 4, and 3 (3 floors). Since Floor 4 is **vacant**, occupied floors (persons) = 3 − 1 = ==2==.'
      },
      {
        q: 'Four analysts (A, B, C, D) work in 4 distinct cities (Dhaka, Chattogram, Khulna, Rajshahi). A is not in Dhaka or Khulna. B is in Rajshahi. C is in Dhaka. Which city is A assigned to?',
        options: ['Chattogram', 'Dhaka', 'Khulna', 'Rajshahi'],
        ans: 0,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'B = Rajshahi and C = Dhaka leave only Chattogram and Khulna for A and D. Since A is not in Khulna, A = ==Chattogram== (and D = Khulna).'
      }
    ],
    written: [
      {
        q: 'Seven executives — A, B, C, D, E, F, G — sit in a straight row facing North (Slots 1–7). Rules: (1) A sits at Slot 1 or Slot 7; (2) Exactly 2 people sit between A and D; (3) F sits immediately right of D; (4) B sits immediately left of C; (5) G sits at Slot 2; (6) E does NOT sit adjacent to A. Find the UNIQUE valid seating order from Slot 1 to Slot 7 and prove why the other end-case fails.',
        marks: 10,
        framework: '1. Split cleanly into Case 1 (A = 1) and Case 2 (A = 7) | 2. Place G = 2 and D via gap rule | 3. Place rigid blocks [D – F] and [B – C] | 4. Filter by Rule 6 (E not adjacent to A).',
        modelAnswer: `Anchor: G = Slot 2 in both cases.

Case 2: A = Slot 7
• Rule 2 (2 between A and D): D = 7 − 3 = Slot 4.
• Rule 3 (F imm. right of D): F = Slot 5.
• Remaining empty slots: 1, 3, and 6.
• Rule 4 requires an adjacent pair [B – C], which is IMPOSSIBLE among slots {1, 3, 6}! Kill Case 2 ✗.

Case 1: A = Slot 1
• Rule 2 (2 between A and D): D = 1 + 3 = Slot 4.
• Rule 3 (F imm. right of D): F = Slot 5.
Grid: [A] [G] [_] [D] [F] [_] [_]
• Remaining empty slots: 3, 6, and 7.
• Rule 4 rigid pair [B – C] fits ONLY at (6, 7) ⇒ B = 6, C = 7.
• Lone remaining executive E takes Slot 3!

Step 3 (Verify ALL 6 rules):
Slots 1–7: A – G – E – D – F – B – C
• A = 1 (end) ✓ | 2 between A(1) & D(4): G, E ✓ | F(5) imm. right of D(4) ✓
• B(6) imm. left of C(7) ✓ | G = 2 ✓ | E(3) not adjacent to A(1) ✓

Answer: ==A – G – E – D – F – B – C== (Case A = 7 eliminated!)`
      },
      {
        q: 'Six officers — P, Q, R, S, T, U — sit around a circular table facing the center (Seats 1–6 clockwise). Rules: (1) P sits at Seat 1; (2) S sits 2nd to the right of P; (3) Q sits directly opposite S; (4) U sits immediately to the left of Q; (5) T is NOT adjacent to P. Determine the exact clockwise order 1 → 6, name the person directly opposite P, and verify all five rules.',
        marks: 10,
        framework: '1. Mark CW = LEFT (+1), ACW = RIGHT (−1) for inward facing | 2. Lock P, S, Q, U directly | 3. Use negative rule (T not adj P) to place T and R | 4. Audit every rule.',
        modelAnswer: `Given (Facing Center: LEFT = CW +1, RIGHT = ACW −1):

Step 1 (Anchor P = Seat 1 and place S):
• S is 2nd RIGHT (ACW −2) of P (1): 1 → 6 → 5 ⇒ S = Seat 5.

Step 2 (Place Q directly opposite S):
• Opposite of Seat 5 in 6-seat circle = Seat 5 − 3 = Seat 2 ⇒ Q = Seat 2.

Step 3 (Place U immediately LEFT of Q):
• LEFT = CW (+1) from Seat 2 ⇒ U = Seat 3.
Seated so far: 1[P], 2[Q], 3[U], 4[_], 5[S], 6[_].

Step 4 (Apply Rule 5 — T NOT adjacent to P):
• Remaining empty seats: Seat 4 and Seat 6.
• Seat 6 is adjacent to P (Seat 1), so T CANNOT take Seat 6 ⇒ T = Seat 4!
• Final remaining seat 6 goes to R ⇒ R = Seat 6.

Step 5 (Verification):
1: P | 2: Q | 3: U | 4: T | 5: S | 6: R
• Rule 1 (P = 1) ✓ | Rule 2 (S at 5 = 2nd ACW of P) ✓ | Rule 3 (Q at 2 opp S at 5) ✓
• Rule 4 (U at 3 imm. CW of Q) ✓ | Rule 5 (T at 4 not adj P) ✓
• Opposite P (Seat 1) = Seat 4 (**T**).

Answer: Clockwise order ==P – Q – U – T – S – R==; Opposite P = ==T==`
      },
      {
        q: 'Five executives — A, B, C, D, E — live on five floors (Floor 1 = Ground, Floor 5 = Top) and work in five departments (HR, IT, Audit, Risk, Tax). Clues: (1) A lives on Floor 5 and works in Audit. (2) The Risk officer lives on Floor 2. (3) C lives immediately above B. (4) D lives on Floor 1 and does not work in IT. (5) The Tax officer lives on Floor 3. (6) B does not work in Tax. Reconstruct the complete Floor–Executive–Department table.',
        marks: 10,
        framework: '1. Build 5-row vertical table (Floor 5 down to 1) | 2. Insert exact floor/dept anchors (A, D, Risk, Tax) | 3. Place rigid pair [C above B] on empty consecutive floors | 4. Finish departments by elimination.',
        modelAnswer: `Step 1 (Fill exact floor anchors):
• Floor 5: A | Audit
• Floor 4: _ | _
• Floor 3: _ | Tax
• Floor 2: _ | Risk
• Floor 1: D | _ (≠ IT)

Step 2 (Place rigid block [C immediately above B]):
• Remaining empty floors for executives: 4, 3, 2.
• Possible adjacent pairs (C, B): (4, 3) OR (3, 2).
• Rule 6 says B ≠ Tax (Floor 3), so (4, 3) is ILLEGAL ✗!
• Therefore C = Floor 3 (Tax), B = Floor 2 (Risk)!
• Lone remaining executive E takes Floor 4!

Step 3 (Assign remaining departments HR and IT to E and D):
• Rule 4 says D ≠ IT ⇒ D = HR, E = IT!

Complete Verified Table:
• Floor 5: **A | Audit**
• Floor 4: **E | IT**
• Floor 3: **C | Tax**
• Floor 2: **B | Risk**
• Floor 1: **D | HR**

Verification: All 6 clues satisfied with zero conflicts ✓.

Answer: ==5:A(Audit), 4:E(IT), 3:C(Tax), 2:B(Risk), 1:D(HR)==`
      },
      {
        q: 'Eight analysts sit in two parallel rows of 4 facing each other (Top Row facing South: A, B, C, D; Bottom Row facing North: P, Q, R, S; Columns 1–4 from West to East). Clues: (1) A sits at Top-Col 4. (2) R faces A. (3) B sits immediately to the right of A (facing South). (4) Q sits 2nd to the left of R (facing North). (5) D faces Q. (6) P sits at the extreme left end of the North row. Determine the complete layout of both rows.',
        marks: 10,
        framework: '1. Label R←S→L above top row and L←N→R below bottom row | 2. Fix A, R, P, Q, B deterministically | 3. Place D opposite Q and fill remaining seats C and S | 4. Audit every facing rule.',
        modelAnswer: `Directional Setup (W → E = Col 1 → Col 4):
• Top Row (South): RIGHT = West (−1), LEFT = East (+1)
• Bottom Row (North): LEFT = West (−1), RIGHT = East (+1)

Step 1 (Anchor A, R, P):
• A = Top-Col 4
• R faces A ⇒ R = Bot-Col 4
• P = extreme North-left ⇒ P = Bot-Col 1

Step 2 (Apply left/right clues 3 and 4):
• B is imm. RIGHT of A (South ⇒ West, Col 4 − 1) ⇒ B = Top-Col 3.
• Q is 2nd LEFT of R (North ⇒ West, Col 4 − 2) ⇒ Q = Bot-Col 2.

Step 3 (Apply Rule 5 and fill remaining seats):
• D faces Q (Col 2) ⇒ D = Top-Col 2.
• Remaining Top seat (Col 1) ⇒ C = Top-Col 1.
• Remaining Bottom seat (Col 3) ⇒ S = Bot-Col 3.

Step 4 (Verification of all 6 clues):
• Top (W → E, facing South): C(1), D(2), B(3), A(4)
• Bottom (W → E, facing North): P(1), Q(2), S(3), R(4)
• A=T4 ✓ | R faces A (Col 4) ✓ | B imm. South-right of A (Col 3) ✓
• Q 2nd North-left of R (Col 2) ✓ | D faces Q (Col 2) ✓ | P at Bot-Col 1 ✓

Answer: Top (W→E): ==C – D – B – A== | Bottom (W→E): ==P – Q – S – R==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: Grouping, Team Selection, Matching Matrices, Scheduling & Routing Puzzles
  // =========================================================================
  {
    id: 'iba-ch3-grouping-selection-scheduling',
    title: 'Chapter 3: Grouping, Team Selection, Matching Matrices, Scheduling & Routing Puzzles',
    textbook: 'GRE Big Book • PowerScore Logic Games Bible • IBA DU, NSI AD, BB AD & Combined Bank SO',
    basicsBn: 'GRE Big Book এবং IBA DU / NSI AD / Bangladesh Bank AD পরীক্ষায় Grouping (দল গঠন), Team Selection, Matching Matrix, Scheduling এবং Network/Routing Puzzle থেকে সবচেয়ে বড় লজিক্যাল গেমস সেটগুলো আসে। এখানে সবচেয়ে শক্তিশালী অস্ত্র হলো Contrapositive রূপান্তর: "If A → B" এর ঠিক সমতুল্য হলো "If ¬B → ¬A"। মনে রাখবেন, "Only if" মানে কিন্তু শর্তটি বিপরীত দিকে কাজ করে (A only if B অর্থ A → B, B → A নয়!)। এই অধ্যায়ে Contrapositive Chains, Biconditional, Mutual Exclusion, Distribution Splits, Matrix Cross-Off, Scheduling এবং Directed Routing সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Propositional Logic & Contrapositive Chains (A → B ≡ ¬B → ¬A)',
        body: 'Grouping and selection games hinge on translating English conditional sentences into **symbolic arrows** and instantly writing their **contrapositive**. A rule you fail to contrapose costs you half the deductions in the game.',
        diagram: 'fig-iba-grouping-sched',
        bullets: [
          'Core Conditional (`A → B`): Means "If `A` is selected, then `B` MUST be selected." Note that `B` can still be selected **without** `A` (never reverse an arrow!).',
          'The Golden Contrapositive (`¬B → ¬A`): Negate BOTH sides and reverse the arrow. Saying "`A → B`" is **100% logically identical** to saying "`¬B → ¬A`" (if `B` is OUT, then `A` MUST be OUT).',
          'Classic "Only If" Trap: "`A` is selected **only if** `B` is selected" means `A → B` (NOT `B → A`!). "Only `A`s are `B`s" means `B → A`. Memorize: **`only if` introduces the NECESSARY condition** (arrow target).',
          'Classic "Unless" Rule: "`A` is out **unless** `B` is in" translates cleanly by negating the `unless` clause into the trigger: **`¬B → ¬A`** (contrapositive: **`A → B`**).',
          'Chaining Transitivity: If `A → B` and `B → C`, link them immediately into `A → B → C` (and contrapositive `¬C → ¬B → ¬A`). One decision (`A` IN, or `C` OUT) triggers a 3-step domino!',
          'De Morgan Negations for Compound Rules: `¬(A AND B) ≡ (¬A OR ¬B)`. `¬(A OR B) ≡ (¬A AND ¬B)`. When contraposing "`A → (B AND C)`", write **`(¬B OR ¬C) → ¬A`** — flipping AND to OR is mandatory!'
        ]
      },
      {
        heading: 'Team Selection Rules: Biconditionals, Inclusive/Exclusive OR & Mutual Exclusion',
        body: 'Beyond simple one-way arrows, IBA and GRE Big Book committee problems combine four high-frequency binary connectors: **biconditionals**, **mutual exclusions**, **inclusive OR**, and **exclusive OR (XOR)**.',
        bullets: [
          'Biconditional (`A ↔ B`): "`A` is selected **if and only if** `B` is selected" (same as "`A` and `B` must serve together or neither"). Both arrows hold: `A → B` and `B → A` (so `¬A → ¬B` and `¬B → ¬A`).',
          'Mutual Exclusion (`A ↛ B`, i.e., `A` and `B` cannot both serve): Translates to **`A → ¬B`** AND **`B → ¬A`**. Crucial counting insight: out of `{A, B}`, **at most 1** can be IN (so at least 1 must be OUT!).',
          'Minimum-One ("Inclusive OR"): "At least one of `A` or `B` is selected" translates to **`¬A → B`** and **`¬B → A`**. Both `A` AND `B` together IS allowed unless prohibited elsewhere.',
          'Exactly-One ("Exclusive OR" / XOR): "Either `A` or `B`, **but not both**" fuses Minimum-One + Mutual Exclusion: **EXACTLY 1** of `{A, B}` is IN, and **EXACTLY 1** is OUT! Instant roster-count anchor!',
          'The Out-Group Counting Trick: In selecting `k` members from `n` total candidates, you leave **`(n − k)`** members **OUT**. Whenever `n − k` is tiny (e.g., choose 5 from 7 ⇒ only 2 OUT!), track the **OUT** slots first — mutual exclusions immediately fill the OUT list!',
          'Must-Be-True vs Could-Be-True Verification: For "**Must be true**", find ONE legal scenario that breaks the option to eliminate it. For "**Could be true**", find ONE legal scenario that satisfies all rules AND the option to prove it.'
        ]
      },
      {
        heading: 'Distribution & Numerical-Split Grouping (Exact Counts & Capacity)',
        body: 'Distribution games divide `n` items across `m` groups (teams, departments, vans, committees). Mapping every **valid numerical partition** before touching Question 1 eliminates impossible distributions in seconds.',
        bullets: [
          'Fixed vs Variable Group Sizes: Write exact slots when fixed (e.g., `Fin: _ _ _ | Ops: _ _ | Risk: _ _`). When variable ("at least 2 per department" for 7 items into 3 groups), list ALL possible size splits up front: only **`(3, 2, 2)`** permutations exist!',
          'Rigid Pair Capacity Rule: If `P` and `Q` must be in the **same group** (`[PQ]`), they immediately consume **2 slots** — forbidding them from any group with capacity `1` or with only `1` slot left!',
          'No-Together / Split Rule (`R ≠ S`): In a **2-group** distribution, `R ≠ S` forces **EXACTLY 1** in Group 1 and **1** in Group 2 (acting like a split block across both teams!).',
          'At-Most / At-Least Interaction: Combining "`A` has at least 2" and "`B` has at most 2" with total 7 into 3 groups (`A, B, C`) immediately bounds `C` (`C ≥ 1` etc.). Test extreme boundary values (`min` and `max`) to discover forced slots.',
          'Subgroup Parity & Representation: If a 4-member committee must include "at least 2 finance officers" and only 3 exist, write `Fin ∈ {2, 3}` and count complementary non-finance seats (`Non-Fin ∈ {2, 1}`).',
          'Cross-Rule Elimination (Double Contrapositive): If `X ∈ Team 1 → Y ∈ Team 2`, remember in a 3-team game that `Y ∉ Team 2` does NOT force `Y ∈ Team 1` — `Y` could be in Team 3!'
        ]
      },
      {
        heading: 'Matching & Attribute Matrix Puzzles (Elimination & Cross-Marking)',
        body: 'Unordered matching puzzles pair `n` entities across 2–4 attribute categories (e.g., Analysts × Cities × Sectors). A disciplined **matrix cross-off table** replaces messy verbal notes with instant forced deductions.',
        bullets: [
          'Matrix Construction (`✓` and `×`): Place the main subjects (`A, B, C, D`) as rows and attributes (`Cities`, `Sectors`, `Cars`) as grouped column blocks. Write `✓` for a confirmed match and `×` for an eliminated match.',
          'Auto-Fill Cross-Off Law: Every time you write `✓` in cell `(r, c)`, **immediately fill every other cell in row `r` and column `c` within that attribute block with `×`** (assuming 1-to-1 matching!).',
          'Singleton Detection: Scan every row and column after each clue — whenever only **ONE blank cell** remains in a row or column of an attribute block, write `✓` immediately and trigger its auto-fill cascade!',
          'Transitive Cross-Linking: If `A = City_X` and `City_X = Sector_Y`, copy every `×` and `✓` from `City_X` across to row `A` so `A = Sector_Y` locks immediately.',
          'Negative-Pair Filtering: Clues like "Neither A nor C is in Dhaka" place two crisp `×` marks directly in the Dhaka column — leaving only `{B, D}` immediately visible.',
          'Non-1-to-1 Exception Check: Check the prompt wording! If it says "each city is visited **at least once**" (not "exactly once"), a column may hold **two `✓` marks** — do NOT auto-cross the column in many-to-one games.'
        ]
      },
      {
        heading: 'Scheduling, Sequencing & Time-Slot Puzzles (Days, Shifts & Predecessors)',
        body: 'Scheduling games place events onto ordered time slots (`Mon–Sat`, `Shifts 1–6`, `Years 1–5`). Combining **relative predecessor chains** with **rigid adjacent blocks** reveals exact start/end ceilings immediately.',
        bullets: [
          'Predecessor Chain (`A → B → C` before-after arrows): Draw horizontal arrows for "strictly before" (`J → F → G`). Count **minimum items after `J`** (`F, G` = 2) so `J` can NEVER sit in the last 2 slots!',
          'Rigid Adjacent Block (`[FG]`): "F immediately before G" locks order AND adjacency (2 slots). "F and G are consecutive" (`[F/G]`) allows BOTH `FG` and `GF` — never lock the order without proof!',
          'Day-Gap Arithmetic: "Exactly 2 days pass between `A` and `B`" means `∣day(B) − day(A)∣ = 3` (e.g., Mon(1) and Thu(4) have Tue(2), Wed(3) between them).',
          'Repeated-Slot / Shift Scheduling: In a 3-day × 2-shift (Morning/Afternoon) schedule, number slots `1M, 1A, 2M, 2A, 3M, 3A` (linearizing 2D into 6 slots!) while marking day boundaries explicitly.',
          'Weekend / Off-Day Boundary: Check whether the prompt includes Friday/Saturday or skips a rest day. Mark rest days with a shaded `OFF` bar so adjacent-day rules never jump across a break by mistake.',
          'Before-and-After Fork Test: When a lone floating rule says "`K` is earlier than `L`", place the longest chains first, then drop the remaining pair `{K, L}` straight into the remaining empty slots in `K → L` order!'
        ]
      },
      {
        heading: 'Network, Routing & Flow Puzzles (GRE Big Book / IBA Classic Format)',
        body: 'Routing puzzles model **one-way streets, bus routes, mail relays, or data packets** between stations (`A, B, C, D, E, F`). Drawing a clean **directed graph** with arrowheads prevents illegal backward travel.',
        bullets: [
          'Directed vs Undirected Arrows: Draw single arrowheads (`A → B`) strictly for **one-way** links, and double arrowheads (`A ↔ B`) for **two-way** links. Never traverse a one-way arrow backward!',
          'Separate Graph Layout Visually: Place Source (`A`) on the **far left**, Destination (`F`) on the **far right**, and intermediate hubs vertically in the middle so every forward path reads cleanly left → right.',
          'Degree Auditing (In-Degree & Out-Degree): Count arrows **entering** (`in-deg`) and **leaving** (`out-deg`) each node. A node with `out-deg = 0` is a **dead-end sink**; a node with `in-deg = 0` can only serve as a **starting point**.',
          'Minimum-Stop vs Simple-Path Counting: A **simple path** never revisits any station. Shortest path (minimum edges/stops) is solved layer-by-layer (BFS): Layer 0 = `{A}`, Layer 1 = neighbors of `A`, Layer 2 = new unvisited neighbors, until reaching target!',
          'Mandatory Intermediate Hub / Forbidden Link: For "must pass through `C`", split the trip into `(A → C)` AND `(C → Target)`. For "link `B → D` is closed", mentally cross out that edge and re-run BFS.',
          'Cycle / Round-Trip Check: A round-trip `A → ... → A` exists iff you can travel from `A` to some hub AND follow directed return arrows back to `A` (watch carefully for isolated return arcs like `F → A`).'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Logical Condition Translation & Contrapositive Master Table',
        headers: ['English Rule Statement', 'Direct Symbolic Form', 'Exact Contrapositive', 'Common Mistranslation Trap'],
        rows: [
          ['If A is in, B is in', 'A → B', '¬B → ¬A', 'Wrongly assuming B → A'],
          ['A is in only if B is in', 'A → B', '¬B → ¬A', 'Flipping to B → A ("only if" = target!)'],
          ['If A is in, B is out', 'A → ¬B', 'B → ¬A', 'Thinking ¬A forces B in'],
          ['A is out unless B is in', '¬B → ¬A', 'A → B', 'Confusing "unless" with "only"'],
          ['A is in iff B is in', 'A ↔ B (both ways)', '¬A ↔ ¬B', 'Writing only one direction'],
          ['Neither A nor B is in', '¬A AND ¬B', 'Always both OUT', 'Treating as XOR'],
          ['A and B cannot both be in', 'A → ¬B (and B → ¬A)', 'At most 1 of {A, B}', 'Thinking exactly 1 must be in'],
          ['At least one of A, B is in', '¬A → B (and ¬B → A)', 'At least 1 of {A, B}', 'Forbidding BOTH A and B'],
          ['Either A or B, not both (XOR)', '(A ∧ ¬B) ∨ (¬A ∧ B)', 'Exactly 1 IN, 1 OUT', 'Allowing both IN or both OUT'],
          ['If A, then both B and C', 'A → (B ∧ C)', '(¬B ∨ ¬C) → ¬A', 'Leaving AND instead of OR!']
        ]
      },
      {
        title: 'Table 3.2: Numerical Distribution Partition Table (Min / Max Splits)',
        headers: ['Total Items', 'Groups', 'Constraint', 'All Valid Size Partitions (Unordered)'],
        rows: [
          ['6', '2', 'At least 2 each', '(4, 2), (3, 3)'],
          ['6', '3', 'At least 1 each', '(4, 1, 1), (3, 2, 1), (2, 2, 2)'],
          ['7', '2', 'At least 2 each', '(5, 2), (4, 3)'],
          ['7', '3', 'At least 2 each', '(3, 2, 2) — unique split!'],
          ['7', '3', 'At least 1 each, max 4', '(4, 2, 1), (3, 3, 1), (3, 2, 2)'],
          ['8', '3', 'At least 2 each', '(4, 2, 2), (3, 3, 2)'],
          ['9', '3', 'At least 2 each, distinct', '(4, 3, 2) — unique split!'],
          ['5', '2', 'Exactly 1 more in G1', 'G1 = 3, G2 = 2 (fixed)']
        ]
      },
      {
        title: 'Table 3.3: Scheduling, Matrix & Routing Constraint Decoder',
        headers: ['Puzzle Domain', 'Wording / Clue', 'Visual Notation', 'Key Deduction Speedup'],
        rows: [
          ['Scheduling', 'A strictly before B', 'A → B', 'A ≠ last slot; B ≠ first slot'],
          ['Scheduling', 'A immediately before B', '[A B] rigid block', 'Occupies 2 fixed adjacent slots'],
          ['Scheduling', 'A and B on consecutive days', '[A/B] flip block', 'Keep both AB and BA open'],
          ['Scheduling', '2 days strictly between A and B', '∣day(A) − day(B)∣ = 3', 'Do NOT confuse gap 2 with diff 2'],
          ['Matrix', 'One-to-one exact pairing', '✓ auto-crosses row & col', 'Hunt singleton blank cells'],
          ['Routing', 'One-way shuttle from X to Y', 'X → Y', 'Never reverse arrow!'],
          ['Routing', 'Two-way rail between X and Y', 'X ↔ Y', 'Counts as 1 edge in either direction'],
          ['Routing', 'Shortest route (fewest stops)', 'BFS layer expansion', 'Stops = edges; hubs = edges − 1']
        ]
      }
    ],
    formulas: [
      {
        name: 'Contrapositive Logical Equivalence',
        eq: '(A → B) ≡ (¬B → ¬A)',
        note: 'Reverse the arrow and negate both clauses; truth table is 100% identical.'
      },
      {
        name: 'Conditional-to-Disjunction Rewrite',
        eq: '(A → B) ≡ (¬A ∨ B)',
        note: 'Useful for converting conditional rules into fast either/or slot checks.'
      },
      {
        name: 'De Morgan Law (Negating AND)',
        eq: '¬(A ∧ B) ≡ (¬A ∨ ¬B)',
        note: 'Essential when contraposing "If X then (Y and Z)" into "(¬Y or ¬Z) → ¬X".'
      },
      {
        name: 'De Morgan Law (Negating OR)',
        eq: '¬(A ∨ B) ≡ (¬A ∧ ¬B)',
        note: 'Denying "either Y or Z" forces BOTH Y and Z to be false/out simultaneously.'
      },
      {
        name: 'Biconditional (If and Only If)',
        eq: '(A ↔ B) ≡ (A → B) ∧ (B → A)',
        note: 'Both entities are ALWAYS together in the same status (both IN or both OUT).'
      },
      {
        name: 'Exclusive OR (Exactly One Selected)',
        eq: 'A ⊕ B ≡ (A ∨ B) ∧ ¬(A ∧ B)',
        note: 'Guarantees EXACTLY 1 member in the IN-group and EXACTLY 1 member in the OUT-group.'
      },
      {
        name: 'Combinations (Unordered Team Selection)',
        eq: 'C(n, r) = [[n!|r!(n − r)!]]',
        note: 'Total raw ways to pick r committee members from n candidates before applying constraints.'
      },
      {
        name: 'OUT-Group Capacity Balance',
        eq: '∣IN∣ + ∣OUT∣ = n',
        note: 'Whenever OUT is small (e.g., n − r = 2), solve mutual exclusions inside OUT first!'
      },
      {
        name: 'Pigeonhole Minimum (Forced Overlap)',
        eq: 'Min in busiest group = ⌈[[Items|Groups]]⌉',
        note: 'Placing 7 tasks into 3 departments guarantees at least ⌈7/3⌉ = 3 tasks in one department.'
      },
      {
        name: 'Directed-Graph Handshake Law',
        eq: 'Σ in-deg(v) = Σ out-deg(v) = E',
        note: 'Sum of incoming arrows equals sum of outgoing arrows equals total directed edges E.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 3.1: 4-Member Committee Selection & "Must Be Selected" Proof',
        problem: 'A bank must select a **4-member** audit committee from 7 officers: `A, B, C, D, E, F, G`.\nRules:\n1. If `A` is selected, `B` must be selected (`A → B`).\n2. `C` is selected if and only if `D` is selected (`C ↔ D`).\n3. `E` and `F` cannot both be selected (`E ↛ F`).\n4. `B` and `G` cannot both be selected (`B ↛ G`).\nDetermine (a) ALL valid 4-member committees, and (b) which officer(s) MUST be selected on EVERY valid committee.',
        diagram: 'fig-iba-grouping-sched',
        steps: `Given:
• Choose 4 IN, leaving exactly 3 OUT from {A, B, C, D, E, F, G}.

Step 1 (Extract maximum IN count from mutual exclusions):
• Rule 3 (E ↛ F): at least 1 of {E, F} is OUT (at most 1 IN).
• Rule 4 (B ↛ G): at least 1 of {B, G} is OUT (at most 1 IN).
• Thus among the 5 officers {A, B, E, F, G}, AT MOST 3 can be selected!
  (Wait: max from {E,F} is 1, max from {B,G} is 1, plus A is 1 ⇒ 1 + 1 + 1 = 3 max!)

Step 2 (Apply Rule 2 — Biconditional C ↔ D):
• Suppose NEITHER C nor D is chosen (0 from {C, D}).
• Then we need ALL 4 members from {A, B, E, F, G} — IMPOSSIBLE because max is 3!
• Therefore **BOTH C and D MUST be selected** on every single valid committee!

Step 3 (Enumerate remaining 2 seats from {A, B, E, F, G}):
• Need 2 members satisfying A → B and not(B, G) and not(E, F):
  - Pair with A: Rule 1 forces B ⇒ {A, B} → Committee **ABCD** ✓
  - Pair with B (no A, no G): pick 1 of {E, F} ⇒ **BCDE**, **BCDF** ✓
  - Pair with G (no B, hence no A by ¬B → ¬A!): pick 1 of {E, F} ⇒ **CDEG**, **CDFG** ✓

Step 4 (Audit count):
• Exactly 5 valid committees: ABCD, BCDE, BCDF, CDEG, CDFG.
• Notice C and D appear in ALL 5 out of 5 committees!

Answer: (a) ==ABCD, BCDE, BCDF, CDEG, CDFG (5 teams)==; (b) ==C and D MUST serve==`,
        shortcut: 'Always count **mutual exclusions first**: two disjoint `↛` pairs strip `2` people automatically, capping `{A, B, E, F, G}` at `3` and forcing `{C, D}` IN instantly!'
      },
      {
        title: 'Example 3.2: 7-Task Department Distribution (Min 2 Per Dept)',
        problem: 'Seven tasks — `P, Q, R, S, T, U, V` — are distributed across 3 departments: **Finance (Fin)**, **Ops**, and **Risk**, with **at least 2 tasks** in each department.\nRules:\n1. `P` and `Q` must go to the **same** department.\n2. `R` and `S` cannot be in the same department.\n3. `T` is in **Fin**; `U` is in **Ops**; `R` is in **Fin**; `V` is in **Risk**.\n4. If `V` is in Risk, then `P` must be in **Ops**.\nFind the unique department assignment for all 7 tasks.',
        steps: `Given (Numerical Partition):
• 7 tasks into 3 departments with min 2 each ⇒ sizes MUST be a permutation of **(3, 2, 2)**!

Step 1 (Insert direct anchors from Rule 3):
• Fin: T, R (already 2 tasks!)
• Ops: U (1 task)
• Risk: V (1 task)
Remaining unassigned tasks: P, Q, S.

Step 2 (Trigger conditional Rule 4):
• Rule 3 puts V in Risk ⇒ Rule 4 triggers **P in Ops**!
• Rule 1 ties P and Q together ⇒ **Q in Ops**!
Updated counts:
• Fin: T, R (2)
• Ops: U, P, Q (3 — now FULL under 3-2-2 cap!)
• Risk: V (1 — needs 1 more!)

Step 3 (Assign last task S):
• Risk MUST have at least 2 tasks ⇒ **S goes to Risk**!

Step 4 (Verify all rules):
• Sizes: Ops = 3, Fin = 2, Risk = 2 (sum = 7, all ≥ 2 ✓)
• P, Q both in Ops ✓ | R (Fin) ≠ S (Risk) ✓ | T, R in Fin; U in Ops; V in Risk ✓

Answer: ==Fin: {R, T} | Ops: {P, Q, U} | Risk: {S, V}==`,
        shortcut: 'Write `(3, 2, 2)` at the top — the instant Ops hits **3**, every remaining task is forced into the under-filled department (`Risk`)!'
      },
      {
        title: 'Example 3.3: 4×4×4 Matching Matrix Puzzle (Unordered)',
        problem: 'Four analysts (`A, B, C, D`) are stationed in 4 distinct cities (`Dhaka, Chattogram, Khulna, Sylhet`) covering 4 distinct sectors (`IT, HR, Finance, Tax`).\nClues:\n1. `A` is in neither Dhaka nor Khulna.\n2. `B` is in Sylhet and covers **Tax**.\n3. `C` is in Dhaka and does NOT cover Finance.\n4. The **IT** analyst is stationed in Khulna.\n5. `A` does NOT cover HR.\nDetermine the exact `(City, Sector)` pair for every analyst.',
        steps: `Step 1 (Resolve Cities first via cross-off elimination):
• B = Sylhet (Clue 2)
• C = Dhaka (Clue 3)
• Remaining cities for A and D: Chattogram and Khulna.
• Clue 1: A ≠ Khulna ⇒ **A = Chattogram**, **D = Khulna**!

Step 2 (Link Clue 4 — IT = Khulna):
• Since D = Khulna, **D = IT**!

Step 3 (Resolve remaining Sectors: HR and Finance for A and C):
• B = Tax, D = IT ⇒ only HR and Finance remain for {A, C}.
• Clue 5: A ≠ HR ⇒ **A = Finance**!
• Clue 3 confirms C ≠ Finance ⇒ **C = HR** ✓!

Step 4 (Complete Verification):
• A: Chattogram, Finance | B: Sylhet, Tax | C: Dhaka, HR | D: Khulna, IT
• Every city distinct, every sector distinct, all 5 clues satisfied ✓.

Answer: ==A(Ctg, Fin), B(Sylhet, Tax), C(Dhaka, HR), D(Khulna, IT)==`,
        shortcut: 'Solve the **most-constrained attribute layer completely first** (`Cities`) — then cross-linked clues like `IT = Khulna` instantly crack the second layer!'
      },
      {
        title: 'Example 3.4: 6-Day Seminar Scheduling Puzzle (Mon–Sat)',
        problem: 'Six talks — `F, G, H, J, K, L` — are scheduled one per day from **Monday (1)** to **Saturday (6)**.\nRules:\n1. `F` is scheduled **immediately before** `G` (`[F G]`).\n2. `H` is scheduled on **Wednesday (3)** or **Thursday (4)**.\n3. `J` is scheduled **strictly before** `F` (`J → F`).\n4. `K` is scheduled on **Saturday (6)**.\n5. `L` is scheduled **immediately after** `H` (`[H L]`).\nFind the unique schedule from Monday (1) to Saturday (6).',
        steps: `Given:
• Days: 1(Mon) 2(Tue) 3(Wed) 4(Thu) 5(Fri) 6(Sat)
• Anchor: K = Day 6 (Rule 4)

Step 1 (Split cleanly on binary Rule 2 — H = Wed(3) or Thu(4)):
• Case 1: H = Day 3 ⇒ Rule 5 forces L = Day 4.
  Grid: 1[_] 2[_] 3[H] 4[L] 5[_] 6[K]
  Remaining empty days: {1, 2, 5}.
  Check Rule 3 + Rule 1 (J strictly before rigid pair [F G]):
  Requires J < F and G = F + 1!
  Among {1, 2, 5}, the ONLY adjacent pair is (1, 2) ⇒ F = 1, G = 2 — leaving NO day before F for J!
  Contradiction ⇒ Kill Case 1 ✗!

• Case 2: H = Day 4 ⇒ Rule 5 forces L = Day 5.
  Grid: 1[_] 2[_] 3[_] 4[H] 5[L] 6[K]
  Remaining empty days: {1, 2, 3}.
  Chain J < [F G] fits uniquely: **J = 1, F = 2, G = 3** ✓!

Step 2 (Verify all 5 rules):
• 1:J  2:F  3:G  4:H  5:L  6:K
• [F G] = (2,3) ✓ | H = 4 ✓ | J(1) < F(2) ✓ | K = 6 ✓ | [H L] = (4,5) ✓

Answer: ==Mon:J, Tue:F, Wed:G, Thu:H, Fri:L, Sat:K==`,
        shortcut: 'Chain `J → [F G]` requires **3 slots** with the last two consecutive — scanning Case 1 shows `{1, 2, 5}` breaks the chain in 2 seconds!'
      },
      {
        title: 'Example 3.5: Directed Station Routing & Shortest-Path Puzzle (GRE Big Book Style)',
        problem: 'A courier network connects 6 stations (`A, B, C, D, E, F`) with the following **strictly directed links**:\n• Two-way: `A ↔ B`\n• One-way: `A → C`, `B → C`, `B → D`, `C → D`, `C → E`, `D → F`, `E → F`, `F → A`\nDetermine (a) ALL simple paths (no repeated station) from `A` to `F`, and (b) the **minimum number of edges** required to travel from `A` to `F`.',
        steps: `Given (Adjacency List):
• A → {B, C}
• B → {A, C, D}
• C → {D, E}
• D → {F}
• E → {F}
• F → {A}  (return loop!)

Step 1 (Systematic DFS from A without repeating stations):
• Branch 1: A → B (do NOT bounce back to A!)
  - A → B → C → D → F  (4 edges) ✓
  - A → B → C → E → F  (4 edges) ✓
  - A → B → D → F      (3 edges) ✓
• Branch 2: A → C
  - A → C → D → F      (3 edges) ✓
  - A → C → E → F      (3 edges) ✓

Step 2 (BFS Shortest-Path Layer Verification):
• Layer 0 (0 edges): {A}
• Layer 1 (1 edge): {B, C}
• Layer 2 (2 edges): {D, E} (from B→D, C→D, C→E)
• Layer 3 (3 edges): {F} (from D→F, E→F)
No direct edge connects A, B, or C to F, so minimum edges = 3!

Answer: (a) ==5 simple paths== (A→B→D→F, A→C→D→F, A→C→E→F, A→B→C→D→F, A→B→C→E→F); (b) ==3 edges minimum==`,
        shortcut: 'For **minimum stops/edges**, never list long DFS paths — expand **BFS layers** (`0 → 1 → 2 → 3`) and stop the second the destination appears!'
      }
    ],
    setterTraps: [
      'Trap 1 (Reversing the Arrow — Mistaken Reversal): A → B কখনোই B → A বোঝায় না! Only ¬B → ¬A (contrapositive) is guaranteed.',
      'Trap 2 ("Only If" Misread): "A only if B" means A → B (B is necessary), NOT B → A. Check this word every single time!',
      'Trap 3 (De Morgan Slip in Contrapositive): The contrapositive of A → (B AND C) is (¬B OR ¬C) → ¬A — forgetting to flip AND into OR creates false deductions.',
      'Trap 4 (Confusing Inclusive OR with Exclusive OR): "At least one of A or B" allows BOTH A and B; only "either A or B, not both" forbids both.',
      'Trap 5 (Auto-Crossing Non-1-to-1 Matrices): Always verify whether each city/group gets "EXACTLY one" or "AT LEAST one" assignment before auto-filling × across a column.',
      'Trap 6 (Backtracking One-Way Routing Links): In directed graphs, F → A does NOT allow jumping straight from A to F!'
    ],
    uncommonFramework: `IBA / GRE Big Book Grouping, Scheduling & Routing 5-Step Framework:
1. Symbolize Every Rule + Contrapositive: Translate English directly into A → B / ¬B → ¬A, A ↔ B, A ↛ B, and A ⊕ B BEFORE reading Question 1.
2. Lock Sizes & OUT-Group First: Write valid size partitions (e.g., 3-2-2) and count OUT slots whenever mutual exclusions (↛) cap remaining capacity.
3. Build the Primary Visual Spine: Slot grid for scheduling, ✓/× cross-off matrix for matching, and left-to-right directed graph for routing.
4. Chain & Split Tightly: Fuse overlapping arrows (A → B → C) into single dominoes; split only on 2-option anchors and verify every candidate against ALL rules.
5. Disprove vs Prove Correctly: To kill a "Must Be True" option, construct ONE valid counterexample; to confirm a "Could Be True" option, construct ONE valid positive example.`,
    mcqs: [
      {
        q: 'Which statement is logically equivalent (exact contrapositive) to: "If the bank launches the app (L), then branch queues decline (Q)"?',
        options: ['If Q happens, then L happened', 'If Q does NOT happen, then L did NOT happen', 'If L does NOT happen, then Q does NOT happen', 'L and Q cannot both happen'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Contrapositive of L → Q reverses the arrow and negates both terms: ==¬Q → ¬L== ("If Q does not happen, then L did not happen").'
      },
      {
        q: 'Translate correctly into symbolic logic: "Analyst P joins the panel ONLY IF analyst Q joins the panel."',
        options: ['Q → P', 'P → Q', 'P ↔ Q', '¬P → ¬Q'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: '"Only if" introduces the **necessary condition** (arrow target). Thus "P only if Q" strictly equals ==P → Q== (contrapositive: ¬Q → ¬P).'
      },
      {
        q: 'What is the EXACT contrapositive of: "If R is selected, then BOTH S and T must be selected" (R → (S ∧ T))?',
        options: ['If S is out AND T is out, then R is out', 'If S is out OR T is out, then R is out', 'If R is out, then S or T is out', 'If S and T are both in, then R is in'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'By De Morgan’s law, ¬(S ∧ T) ≡ (¬S ∨ ¬T). Therefore contrapositive is ==(¬S ∨ ¬T) → ¬R== ("If S is out OR T is out, then R is out").'
      },
      {
        q: 'Translate into direct conditional form: "Candidate X is rejected unless Candidate Y withdraws."',
        options: ['If Y withdraws, X is rejected', 'If X is rejected, Y withdraws', 'If Y does NOT withdraw, X is rejected', 'If X is NOT rejected, Y does NOT withdraw'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Standard "unless" rule: negate the unless clause as the trigger ⇒ ==¬(Y withdraws) → (X rejected)==. Contrapositive: if X is NOT rejected, Y withdrew.'
      },
      {
        q: 'Given rules: A → B, B → ¬C, and D → C. If D is selected, which of the following MUST be true?',
        options: ['A is selected', 'B is selected', 'A and B are BOTH NOT selected', 'C is NOT selected'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Forward chain from D: D → C. Contrapositive of B → ¬C is C → ¬B. Contrapositive of A → B is ¬B → ¬A. Complete chain: D → C → ¬B → ¬A. Hence ==A and B are BOTH NOT selected==.'
      },
      {
        q: 'In selecting a 4-member team from {A, B, C, D, E, F}, rules state: "A and B cannot both serve" and "C and D cannot both serve." Which statement MUST be true?',
        options: ['A must be selected', 'E and F must BOTH be selected', 'Exactly 1 of {E, F} is selected', 'C must be selected'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'At most 1 can come from {A, B} and at most 1 from {C, D} (max 2 total). To reach 4 members, ALL remaining candidates must be picked ⇒ ==E and F must BOTH be selected==.'
      },
      {
        q: 'In a selection of 5 officers from 7 ({P, Q, R, S, T, U, V}), exactly 1 of {P, Q} serves, and R serves iff S serves. If T and U are BOTH excluded, what follows logically?',
        options: ['P, Q, R, S, and V all serve', 'Only R, S, and V serve (size 3)', 'No valid 5-member team exists', 'P, R, S, T, and V serve'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Count OUT slots: total 7, pick 5 ⇒ ONLY **2** OUT slots exist! Excluding both T and U fills BOTH OUT slots, leaving 5 IN = {P, Q, R, S, V} — which forces **both P and Q IN**, violating "exactly 1 of {P, Q}"! Hence ==no valid 5-member team exists==.'
      },
      {
        q: 'Using the committee in Example 3.1 (4 from A–G; A→B, C↔D, E↛F, B↛G), which of the following is a VALID 4-member committee?',
        options: ['A, B, C, E', 'A, C, D, G', 'B, C, D, E', 'B, E, F, G'],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Check options: (A) violates C↔D; (B) violates A→B; (D) violates E↛F and B↛G; **(C) BCDE** satisfies A→B (vacuously true), C↔D (both in), E↛F (only E), B↛G (only B) ⇒ ==B, C, D, E==.'
      },
      {
        q: 'Seven files are assigned to 3 cabinets such that every cabinet holds at least 2 files. What is the ONLY possible unordered distribution of cabinet sizes?',
        options: ['(4, 2, 1)', '(3, 3, 1)', '(3, 2, 2)', '(5, 1, 1)'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Minimum 2 per cabinet uses 2 + 2 + 2 = 6 files. The 7th file must raise one cabinet from 2 to 3 ⇒ ==(3, 2, 2)==.'
      },
      {
        q: 'Nine interns are divided into 3 teams of DISTINCT sizes, each having at least 2 interns. What must the three team sizes be?',
        options: ['(3, 3, 3)', '(4, 3, 2)', '(5, 2, 2)', '(4, 4, 1)'],
        ans: 1,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'Distinct integers ≥ 2 summing to 9: smallest possible three distinct integers ≥ 2 are 2 + 3 + 4 = 9 ⇒ ==(4, 3, 2)==.'
      },
      {
        q: 'In a 1-to-1 matching matrix of 4 bankers × 4 branches, putting a checkmark (✓) in row 2, column 3 immediately lets you place how many elimination marks (×) in that SAME 4×4 block?',
        options: ['3', '4', '6', '7'],
        ans: 2,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'Row 2 has 3 other cells and Column 3 has 3 other cells (disjoint). Total new × marks = 3 + 3 = ==6==.'
      },
      {
        q: 'If 13 projects are assigned across 4 teams, by the Pigeonhole Principle, the busiest team MUST handle AT LEAST how many projects?',
        options: ['3', '4', '5', '6'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Minimum in busiest team = ⌈[[13|4]]⌉ = ⌈3.25⌉ = ==4==.'
      },
      {
        q: 'Five tasks (P, Q, R, S, T) run one per day Mon(1)–Fri(5). If P is strictly before Q, Q is strictly before R, and R is strictly before S, which day is the LATEST possible day for P?',
        options: ['Mon (1)', 'Tue (2)', 'Wed (3)', 'Thu (4)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Chain P → Q → R → S requires 3 slots strictly AFTER P. Latest start in 5 days = 5 − 3 = ==Tue (Day 2)== (with Q=3, R=4, S=5, T=1).'
      },
      {
        q: 'In a 6-day schedule Mon(1)–Sat(6), Workshop X is separated from Workshop Y by EXACTLY 2 days. If X is on Tuesday (2), which day MUST Y be on?',
        options: ['Thursday (4)', 'Friday (5)', 'Saturday (6)', 'Wednesday (3)'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '2 days strictly between ⇒ ∣day(Y) − day(X)∣ = 2 + 1 = 3. From Day 2: 2 − 3 = −1 (invalid); 2 + 3 = ==Friday (Day 5)== (Wed & Thu lie between).'
      },
      {
        q: 'In a directed station network with edges A → B, B → C, A → C, C → D, B → D, what is the total number of simple paths from A to D?',
        options: ['2', '3', '4', '5'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Enumerate systematically: from A via B gives (1) A→B→D and (2) A→B→C→D (2 paths); from A via C gives (3) A→C→D (1 path). Total = ==3== simple paths.'
      },
      {
        q: 'Consider the directed network in Example 3.5 (A↔B, A→C, B→C, B→D, C→D, C→E, D→F, E→F, F→A). If link D → F is temporarily CLOSED, how many simple paths remain from A to F?',
        options: ['1', '2', '3', '4'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'With D→F closed, station F can ONLY be reached via E (since E→F is the sole remaining incoming edge). Paths reaching E from A: (1) A→C→E→F and (2) A→B→C→E→F ⇒ ==2 paths==.'
      },
      {
        q: 'In a directed network where Station K has in-degree 3 and out-degree 0, which role can Station K play?',
        options: ['Only a starting station', 'Only a final destination / dead-end sink', 'A two-way transfer hub', 'An isolated unreachable node'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'With out-degree = 0, no arrow leaves K, yet 3 arrows enter it. Thus K can serve ==only as a final destination / dead-end sink==.'
      },
      {
        q: 'In a 3-team game (Team 1, Team 2, Team 3), a rule says: "If X is in Team 1, then Y is in Team 2." Suppose Y is placed in Team 3. What MUST be true?',
        options: ['X is in Team 2', 'X is NOT in Team 1', 'X is in Team 3', 'Nothing can be concluded'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Y in Team 3 means ¬(Y in Team 2). By contrapositive of (X ∈ T1 → Y ∈ T2), we deduce ==X is NOT in Team 1== (X could be in Team 2 OR Team 3).'
      },
      {
        q: 'In how many distinct ways can a bank choose a 3-member subcommittee from 7 managers (ignoring extra constraints)?',
        options: ['21', '35', '42', '210'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Combinations formula: C(7, 3) = [[7 × 6 × 5|3 × 2 × 1]] = ==35==.'
      },
      {
        q: 'Four items (W, X, Y, Z) are assigned to 2 groups of 2 each. Rule: W and X must be in DIFFERENT groups, and Y must be with W. Who is paired with X?',
        options: ['W', 'Y', 'Z', 'Cannot be determined'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'Group 1 holds {W, Y} (size 2 — FULL). Since X ≠ W, X goes to Group 2 alongside the lone remaining item ==Z==.'
      }
    ],
    written: [
      {
        q: 'A 5-member policy panel is chosen from 8 specialists: A, B, C, D, E, F, G, H. Rules: (1) If A serves, B must serve (A → B). (2) C and D cannot both serve (C ↛ D). (3) E serves if and only if F serves (E ↔ F). (4) If G serves, then at least one of A or C must serve (G → A ∨ C). (5) Exactly one of {D, H} serves. Derive ALL contrapositives, enumerate EVERY valid 5-member panel, and verify whether "A and C can both serve without G".',
        marks: 10,
        framework: '1. Write all 5 rules + exact contrapositives | 2. Split cleanly on Rule 5 (D IN/H OUT vs H IN/D OUT) | 3. Inside each branch split on E↔F (both IN vs both OUT) | 4. Audit every candidate against Rules 1–5.',
        modelAnswer: `Rule Summary + Contrapositives:
• R1: A → B (¬B → ¬A) | R2: C → ¬D (D → ¬C) | R3: E ↔ F
• R4: G → (A ∨ C)  [contrapositive: (¬A ∧ ¬C) → ¬G]
• R5: D ⊕ H (exactly 1 IN, 1 OUT)

Branch 1: D is IN, H is OUT (R2 forces C OUT; need 4 more from {A, B, E, F, G}):
• Subcase 1a (E, F both IN): need 2 from {A, B, G}.
  - Pick A ⇒ R1 forces B: **{A, B, D, E, F}** ✓ (check R4: G out ✓).
  - Pick G (without A) ⇒ since C is also OUT, R4 fails! ✗.
  - Pick {B, G} ⇒ fails R4 (both A and C out)! ✗.
• Subcase 1b (E, F both OUT): need 4 from {A, B, G} — IMPOSSIBLE (only 3 candidates)! ✗.

Branch 2: H is IN, D is OUT (need 4 more from {A, B, C, E, F, G}):
• Subcase 2a (E, F both IN): need 2 from {A, B, C, G}.
  - With A ⇒ R1 forces B: **{A, B, E, F, H}** ✓.
  - Without A (pick 2 from {B, C, G}):
    • {B, C}: **{B, C, E, F, H}** ✓.
    • {C, G}: R4 passes (C is in), wait check R1 (A out ✓) → **{C, E, F, G, H}** ✓!
    • {B, G}: fails R4 (both A and C out)! ✗.
• Subcase 2b (E, F both OUT): need ALL 4 of {A, B, C, G}:
  - **{A, B, C, G, H}** ✓ (R1: A,B in ✓ | R2: D out ✓ | R3: E,F out ✓ | R4: A,C in ✓).

Verification of {C, E, F, G, H}: Count = 5, H in & D out ✓, C in & D out ✓, E & F in ✓, G in & C in ✓, A out ✓!

Answer: Exactly ==5 valid panels== — **ABDEF, ABEFH, BCEFH, CEFGH, ABCGH**. Can A and C serve without G? ==NO== (when E,F are out all 4 of {A,B,C,G} are forced, and when E,F are in, {A,B,C,E,F,H} would be 6 members!).`
      },
      {
        q: 'Six training courses — M, N, O, P, Q, R — are scheduled one per day from Monday (Day 1) to Saturday (Day 6). Rules: (1) M is immediately before N. (2) O is on Tuesday (2) or Thursday (4). (3) P is strictly after N. (4) Q is on Friday (5). (5) R is NOT on Monday (1). Find ALL valid schedules and determine which course(s) are strictly fixed across every valid schedule.',
        marks: 10,
        framework: '1. Lock Q = Day 5 | 2. Split on binary Rule 2 (O = 2 vs O = 4) | 3. Place rigid block [M N] leaving space for P > N | 4. Filter by R ≠ 1.',
        modelAnswer: `Anchor: Q = Day 5 (Fri).

Case 1: O = Day 2 (Tue)
• Slots: 1[_] 2[O] 3[_] 4[_] 5[Q] 6[_]
• Rigid block [M N] needs 2 adjacent empty slots ⇒ ONLY (3, 4) fits!
• M = 3, N = 4.
• Rule 3 (P strictly after N = 4): only Day 6 is empty after Day 4 ⇒ P = 6!
• Lone remaining slot Day 1 goes to R ⇒ R = 1.
• Check Rule 5 (R ≠ 1): CONTRADICTION! Kill Case 1 ✗.

Case 2: O = Day 4 (Thu)
• Slots: 1[_] 2[_] 3[_] 4[O] 5[Q] 6[_]
• Rigid block [M N] must sit in (1, 2) OR (2, 3):
  - Subcase 2a: (M, N) = (2, 3) ⇒ remaining slots {1, 6}. Rule 3 puts P = 6, forcing R = 1 (violates R ≠ 1 ✗!).
  - Subcase 2b: (M, N) = (1, 2) ⇒ remaining slots {3, 6} (both after N = 2, and neither is Day 1!).
    • Schedule 1: **1:M, 2:N, 3:P, 4:O, 5:Q, 6:R** ✓
    • Schedule 2: **1:M, 2:N, 3:R, 4:O, 5:Q, 6:P** ✓

Answer: ==2 valid schedules== (**M-N-P-O-Q-R** and **M-N-R-O-Q-P**). Strictly fixed positions: ==M=Mon, N=Tue, O=Thu, Q=Fri== (only P and R swap Wed/Sat!).`
      },
      {
        q: 'Five bank officers — P, Q, R, S, T — travel to 5 distinct districts (Dhaka, Bogura, Sylhet, Khulna, Barishal) using 5 distinct transport modes (Car, Train, Bus, Plane, Launch). Clues: (1) P goes to Dhaka, NOT by Bus or Launch. (2) The Train passenger goes to Bogura. (3) Q travels by Launch, NOT to Barishal. (4) R goes to Sylhet by Plane. (5) S travels by Bus. (6) T does NOT travel by Car. Build the complete 5×5×5 matrix and verify every clue.',
        marks: 10,
        framework: '1. Lock direct pairs (R: Sylhet/Plane, P: Dhaka, Q: Launch, S: Bus) | 2. Assign remaining modes by elimination (Car, Train) | 3. Link Train = Bogura | 4. Finish final two districts using Q ≠ Barishal.',
        modelAnswer: `Step 1 (Direct Mode Assignments):
• R = Plane (Clue 4)
• Q = Launch (Clue 3)
• S = Bus (Clue 5)
• Remaining modes for {P, T}: **Car** and **Train**.
• Clue 6 says T ≠ Car ⇒ **T = Train**, **P = Car**!
  (Check Clue 1: P ≠ Bus, P ≠ Launch ✓!)

Step 2 (District Assignments via Cross-Link):
• P = Dhaka (Clue 1)
• R = Sylhet (Clue 4)
• Clue 2 links Train → Bogura ⇒ since T = Train, **T = Bogura**!
• Remaining districts for {Q, S}: **Khulna** and **Barishal**.
• Clue 3 says Q ≠ Barishal ⇒ **Q = Khulna**, **S = Barishal**!

Complete Verified Solution Table:
• **P**: Dhaka | Car
• **Q**: Khulna | Launch
• **R**: Sylhet | Plane
• **S**: Barishal | Bus
• **T**: Bogura | Train

Verification: All 5 districts distinct ✓, all 5 modes distinct ✓, all 6 clues satisfied ✓.

Answer: ==P(Dhaka,Car), Q(Khulna,Launch), R(Sylhet,Plane), S(Barishal,Bus), T(Bogura,Train)==`
      },
      {
        q: 'In a regional courier network of 6 hubs (A, B, C, D, E, F), the directed links are: A ↔ B, A → C, B → C, B → D, C → D, C → E, D → F, E → F, and F → A. (a) Construct the full in-degree and out-degree table for all 6 hubs and verify the Handshake Law. (b) Prove which hub(s) form the shortest route from A to F. (c) Suppose the route must start at A, visit BOTH B and E exactly once, and finish at F without repeating any hub — identify the exact unique route.',
        marks: 10,
        framework: '1. Count incoming and outgoing arrows for each node | 2. Verify Σin = Σout = E | 3. Run BFS layers for shortest A → F | 4. Trace unique constraint path visiting B and E.',
        modelAnswer: `Part (a): In-Degree & Out-Degree Table (10 directed edges: A→B, B→A, A→C, B→C, B→D, C→D, C→E, D→F, E→F, F→A)
• Hub A: in-deg = 2 (from B, F) | out-deg = 2 (to B, C)
• Hub B: in-deg = 1 (from A)    | out-deg = 3 (to A, C, D)
• Hub C: in-deg = 2 (from A, B) | out-deg = 2 (to D, E)
• Hub D: in-deg = 2 (from B, C) | out-deg = 1 (to F)
• Hub E: in-deg = 1 (from C)    | out-deg = 1 (to F)
• Hub F: in-deg = 2 (from D, E) | out-deg = 1 (to A)
• Check Handshake Law: Σin = 2+1+2+2+1+2 = **10**; Σout = 2+3+2+1+1+1 = **10**; total edges E = **10** ✓!

Part (b): Shortest Route A → F (BFS layers)
• Layer 0: {A} | Layer 1: {B, C} | Layer 2: {D, E} | Layer 3: {F}
• All 3-edge optimal routes: **A → B → D → F**, **A → C → D → F**, **A → C → E → F** (2 intermediate hubs).

Part (c): Simple path A → ... → F visiting BOTH B and E
• Only incoming edge to E is **C → E**, and only outgoing edge from E is **E → F**.
• So the route MUST end with **C → E → F**!
• To visit B before C starting from A, the only legal prefix is **A → B → C**.
• Concatenating: ==A → B → C → E → F== (4 edges, 5 distinct hubs, unique!).

Answer: (a) ==Σin = Σout = E = 10==; (b) ==3 edges minimum==; (c) ==A → B → C → E → F==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Critical Reasoning — Argument Anatomy, Assumptions, Strengthen/Weaken, Evaluate & Boldface
  // =========================================================================
  {
    id: 'iba-ch4-critical-reasoning-assumptions',
    title: 'Chapter 4: Critical Reasoning — Argument Anatomy, Assumptions, Strengthen/Weaken, Evaluate & Boldface',
    textbook: 'PowerScore GMAT CR Bible • Manhattan GMAT Critical Reasoning • IBA DU, NSI AD & BB AD',
    basicsBn: 'IBA DU, NSI AD এবং Bangladesh Bank AD পরীক্ষায় Critical Reasoning (CR)-এ ভালো করতে হলে প্যাসেজ মুখস্থ নয়, বরং **Argument-এর কাঠামো** ধরতে হবে: Premise (প্রমাণ/তথ্য) + Hidden Assumption (লুকানো অনুমান) → Main Conclusion (মূল সিদ্ধান্ত)। মনে রাখবেন: Assumption প্রশ্নের সবচেয়ে নির্ভুল টেস্ট হলো **Negation Test** — কোনো অপশনকে "না" (Negate) করে দিলে যদি পুরো যুক্তিটি ধসে পড়ে, তবে সেটিই ১০০% সঠিক Necessary Assumption! আর Strengthen/Weaken প্রশ্নে Causal Fallacy (Alternative Cause, Reverse Causation), Sampling Bias ও Missing Baseline (শতকরা বনাম প্রকৃত সংখ্যা) ধরতে পারলেই উত্তর মুহূর্তেই স্পষ্ট হয়।',
    sections: [
      {
        heading: 'Argument Anatomy: Premise, Counter-Premise, Intermediate & Main Conclusion',
        body: 'Every Critical Reasoning passage is either a **fact set** (no conclusion — used for Inference/Paradox) or an **argument** (at least one premise supporting a main conclusion). Labeling every sentence BEFORE reading options prevents 80% of CR traps.',
        diagram: 'fig-iba-cr-structure',
        bullets: [
          'Premise (Evidence): The **supporting facts, data, or study findings** offered as reasons to believe the conclusion. Indicator words: `because`, `since`, `for`, `as shown by`, `given that`, `in light of`.',
          'Main Conclusion (Claim): The author\'s **primary point, recommendation, prediction, or opinion** — everything else exists to support or contrast with it! Indicator words: `therefore`, `thus`, `hence`, `consequently`, `should`, `must`, `clearly`.',
          'Intermediate (Sub-) Conclusion: A claim that is **supported by a premise**, yet simultaneously **supports the main conclusion** (`Premise → Sub-Conclusion → Main Conclusion`). Verify using the **"Why Test"**: ask "Why?" of each claim — the Main Conclusion answers NO other claim.',
          'Counter-Premise (Concession): A fact acknowledged by the author that seems to cut **against** the main conclusion — introduced by `although`, `even though`, `while`, `despite`, `granted that` — immediately followed by a pivot word (`however`, `yet`, `nevertheless`, `but`).',
          'Therefore Test: Insert the word `"THEREFORE,"` between two sentences `X` and `Y`. If "`X`, **therefore** `Y`" reads logically as author\'s intent, `X` is the Premise and `Y` is the Conclusion!',
          'Fact Set vs Argument: If a paragraph merely states 3–4 neutral facts with NO recommendation or judgment (common in **Inference** and **Resolve the Paradox** questions), do NOT invent a conclusion!'
        ]
      },
      {
        heading: 'Necessary Assumptions & The Golden Negation Test',
        body: 'An **assumption** is an **unstated, hidden bridge** that the author takes for granted in jumping from Premise to Conclusion. It is NOT a restatement of the premise and NOT a nice-to-have bonus fact — it is **strictly required** for the argument to survive.',
        bullets: [
          'Formula of an Argument: **`Premise + Hidden Assumption → Main Conclusion`**. Whenever the conclusion introduces a **brand-new term** absent from the premise (a "concept gap"), the right assumption connects the old term to the new term!',
          'What Makes an Assumption Necessary: An author does NOT need to prove every possible extreme — look for **defensive, moderate** statements (often using `not`, `at least`, `some`, `possible`, or ruling out a fatal counter-possibility).',
          'The Golden Negation Test (3 Steps): (1) Shortlist 2–3 contenders; (2) **Logically negate** the candidate answer (NOT just flip to opposite extreme — e.g., negate `all` to `not all`, `always` to `not always`, `can` to `cannot`); (3) Check whether the negated statement **destroys** the conclusion.',
          'Verdict Rule: If Negating Option X **kills/shatters** the conclusion (turns it into nonsense or fatally disconnects premise from conclusion), Option X is **100% the right Necessary Assumption**. If the argument survives the negation, ELIMINATE Option X!',
          'Common Necessary Assumption Types: (a) **Defender Assumption** (rules out an alternative cause/obstacle), (b) **Supporter / Bridge Assumption** (connects shifted terms between premise and conclusion), (c) **Feasibility Assumption** (a proposed plan will not backfire or face an absolute blocker).',
          'Trap — "Extreme Words" in Assumptions vs Strengthen: In **Necessary Assumption** questions, overly extreme answers (`ONLY`, `ALWAYS`, `ALL`, `MUST`, `NEVER`) are almost always WRONG because they are far too strong to be *required* — when negated ("not all"), the author\'s argument usually survives!'
        ]
      },
      {
        heading: 'Strengthen & Weaken: Causal Flaws, Alternative Cause & Reverse Causation',
        body: 'In **Strengthen** and **Weaken** questions, you are allowed to bring in **brand-new outside information** that hits the **hidden gap** between premise and conclusion. Most IBA/GMAT questions test **causal reasoning** (`X caused Y`).',
        bullets: [
          'Golden Rule of Premises: Accept every stated **premise** as 100% true! NEVER pick an option that merely contradicts a stated fact — attack or reinforce the **link from Premise to Conclusion**.',
          'Three Ways to WEAKEN a Causal Claim (`X caused Y`): (1) **Alternative Cause (`Z → Y`)** — another variable changed at the same time; (2) **Reverse Causation (`Y → X`)** — effect actually caused the alleged cause; (3) **No-Correlation / Counter-Case** — show `X` occurred WITHOUT `Y` (or `Y` occurred WITHOUT `X`)!',
          'Three Ways to STRENGTHEN a Causal Claim (`X caused Y`): (1) **Rule Out an Alternative Cause** (`Z` stayed constant); (2) **Rule Out Reverse Causation** (`X` clearly occurred before `Y`); (3) **Provide a Control Group / Matching Case** (`X` present → `Y` present, and `X` absent → `Y` absent)!',
          'Plan-Goal Arguments ("To achieve G, do P"): To **Weaken**, show plan `P` **fails to cause `G`**, triggers a **severe unintended side-effect**, or is **unworkable**. To **Strengthen**, rule out side-effects or cite a successful pilot test of `P`.',
          'Analogy Arguments ("Worked in City A, so will work in City B"): **Weaken** by exposing a **relevant difference** between City A and City B. **Strengthen** by confirming City A and City B are comparable on the key factor.',
          'Don\'t Confuse "Slight Impact" with "Destroys": An answer does NOT need to prove the conclusion 100% false to **Weaken** it (or 100% true to **Strengthen** it) — it only needs to shift the conclusion\'s **probability** meaningfully!'
        ]
      },
      {
        heading: 'Sampling Bias, Missing Baseline, Percentages vs Raw Counts & Scope Shifts',
        body: 'Statistical CR arguments love hiding denominator traps and non-representative samples. Spotting these four classic **quantitative logic flaws** turns long paragraphs into 15-second kills.',
        bullets: [
          'Missing Baseline (Raw Count vs Rate): "City X had 500 car accidents while City Y had 200, so City X has worse drivers." **Flaw:** Population / total miles driven (**denominator**) is missing! Raw count ≠ risk rate (`Rate = Count / Base`).',
          'Percentage vs Raw Number Trap: "Store A grew sales by 50%, while Store B grew by only 10%, so Store A added more Tk. revenue." **Flaw:** A 50% jump on Tk. 100 = Tk. 50, whereas 10% on Tk. 10,000 = Tk. 1,000! Never equate `% change` with absolute growth without base size.',
          'Unrepresentative / Biased Sample: Surveys of **volunteers, online respondents, loyal customers, or peak-hour commuters** fail to represent the general population (**self-selection bias** or **survivorship bias**).',
          'Survivorship Bias: Studying only **successful** banks or **still-open** restaurants to discover "why businesses thrive" ignores failed businesses that used the **exact same habits**!',
          'Part-to-Whole / Whole-to-Part Fallacy: Assuming that what is true of an **average/whole** holds for every **individual part** (or vice versa). Example: "Company average salary rose 15%, so every employee got richer" — false if one executive got a giant raise while juniors stagnated!',
          'Scope Shift Detection: Check the **subject, time frame, and metric** of the Premise vs Conclusion. Jumping from "`interest`" to "`purchases`", "`past decade`" to "`next decade`", or "`rural`" to "`national`" exposes the exact gap.'
        ]
      },
      {
        heading: 'Evaluate the Argument (Variance Test) & Resolve the Paradox',
        body: '**Evaluate** questions ask "Which question would be most useful to answer to evaluate the argument?" **Paradox/Discrepancy** questions present two seemingly contradictory facts and demand a single reconciling bridge.',
        bullets: [
          'Evaluate the Argument = Mini Strengthen/Weaken: The correct answer is a **pivotal question** whose two opposite answers (`YES` vs `NO`, or `High` vs `Low`) swing the conclusion in **opposite directions**!',
          'The Variance Test (Step-by-Step): For each option, ask: (1) If the answer is **YES**, does it strengthen (or weaken) the conclusion? (2) If the answer is **NO**, does it flip the effect the **other way**? If YES and NO both leave the conclusion unchanged → **ELIMINATE immediately**!',
          'What Evaluate Questions Target: Usually they ask about a **missing baseline/denominator**, an **uncontrolled comparison group**, a **hidden side-effect/cost**, or whether the **proposed plan actually targets the bottleneck**.',
          'Resolve the Paradox Anatomy: Two true facts (`Fact A` and `Fact B`) seem to clash (e.g., "Bank cut ATM fees, yet total fee revenue **rose**!"). Do NOT argue that either fact is false — **accept both 100%!**',
          'Paradox Winning Answer: Must introduce a **third reconciling fact** that makes `Fact A` AND `Fact B` comfortably coexist (e.g., "Lower fees attracted **3× more** non-bank ATM transactions, more than offsetting the per-use discount!").',
          'Paradox Trap: Wrong options explain only Fact A, only Fact B, widen the contradiction, or discuss an irrelevant time period.'
        ]
      },
      {
        heading: 'Boldface Role, Flaw-in-Reasoning & Strict Logical Inference',
        body: 'The final trio of IBA/GMAT CR question types tests pure structural precision: **Boldface Role** (mapping sentence function), **Flaw** (naming the reasoning error), and **Inference** (what MUST be true from the facts alone).',
        bullets: [
          'Boldface Role 3-Step Method: (1) Ignore the options completely; (2) Tag **every boldface** sentence as **Author\'s Main Conclusion**, **Intermediate Conclusion**, **Supporting Premise**, **Counter-Premise / Concession**, or **Opposing Viewpoint**; (3) Match **WHO holds the claim** (Author vs Critics) and **DIRECTION** (supports vs opposes Main Conclusion)!',
          'Boldface Fast-Elimination Check: Wrong answers routinely flip "evidence **supporting** the author\'s conclusion" into "evidence **challenged** by the author\'s conclusion." Check direction first to cut 2–3 choices instantly.',
          'Flaw-in-Reasoning Questions: Describe the **exact logical mistake** in abstract language (e.g., "mistakes a correlation for a causal relationship", "treats a necessary condition as sufficient", "generalizes from a biased sample", "confuses a percentage with an absolute quantity").',
          'Strict Inference ("Must Be True") Rule: **Do NOT extrapolate, assume, or add outside facts!** If a passage says "Most customers prefer mobile apps," you CANNOT infer "All customers own smartphones." Stick strictly inside the passage boundaries.',
          'Inference Scope Discipline: Valid inferences are typically **modest and cautious** (`some`, `may`, `at least one`, `not all`, `could`). Reject bold absolute words (`always`, `never`, `only`, `must`, `all`) unless the passage explicitly stated them!',
          'Avoid "Re-using Main Conclusion" Traps in Inference: Combine **two premise sentences** logically (e.g., `All A are B` + `No B are C` ⇒ `No A are C`) — authentic inferences often synthesize two facts directly.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Argument Indicator Words Decoder (Premise vs Conclusion vs Pivot)',
        headers: ['Role in Argument', 'Primary Signal Words', 'Structural Position', 'Role Example'],
        rows: [
          ['Premise (Evidence)', 'Because, since, for, given that', 'Supports a claim', 'Since NPLs fell 2%, profits rose'],
          ['Study / Fact Premise', 'Research shows, survey found, data indicate', 'Factual foundation', 'Survey found 70% use mobile apps'],
          ['Main Conclusion', 'Therefore, thus, hence, consequently', 'Ultimate author claim', 'Therefore, branch expansion should pause'],
          ['Recommendation Claim', 'Should, ought to, must, needs to', 'Prescription / advice', 'The bank should raise Tier-1 capital'],
          ['Counter-Premise', 'Although, even though, despite, while', 'Concedes opposing fact', 'Although fees rose, attrition stayed low'],
          ['Pivot to Main Claim', 'However, yet, nevertheless, but, still', 'Shifts back to author', 'However, digital costs offset losses'],
          ['Opposing Viewpoint', 'Critics argue, some claim, skeptics contend', 'Position author attacks', 'Critics claim cash will vanish soon'],
          ['Intermediate Conclusion', 'Thus... (followed by another Therefore)', 'Middle bridge claim', 'Demand grew; thus supply lagged; hence prices jumped'],
          ['Background Context', 'Historically, for decades, traditionally', 'Neutral scene-setter', 'Traditionally, banks relied on collateral']
        ]
      },
      {
        title: 'Table 4.2: Top 10 Classic CR Logical Fallacies & Exact Attack Strategies',
        headers: ['Fallacy Name', 'Core Error Signature', 'Sample Argument Clue', 'Winning Attack / Evaluation'],
        rows: [
          ['Post Hoc (Correlation ≠ Cause)', 'A happened before B ⇒ A caused B', 'Ad ran, then sales rose', 'Show alternative cause Z (holiday season)'],
          ['Reverse Causation', 'Confuses cause with effect', 'Sleepy workers make errors ⇒ errors cause sleepiness?', 'Swap arrow: Y actually caused X'],
          ['Alternative Cause', 'Ignores third factor Z causing Y', 'New CEO hired, profits soared', 'Market boom lifted all competitors'],
          ['Missing Baseline / Rate', 'Compares raw counts without denominator', 'City A has more crashes than B', 'Ask total vehicles / miles driven'],
          ['% vs Raw Number Trap', 'Equates % growth with absolute gain', 'Small firm grew 60% vs giant 10%', 'Check starting revenue base!'],
          ['Sampling / Selection Bias', 'Non-representative sample generalized', 'Airport survey represents all citizens', 'Sample excludes non-flyers'],
          ['Survivorship Bias', 'Ignores failures with same trait', 'All top CEOs wake at 5 AM', 'Count failed CEOs who also woke at 5 AM'],
          ['False Analogy', 'Compares dissimilar contexts', 'Metro succeeded in Tokyo, so in X', 'Highlight density / budget mismatch'],
          ['Part-to-Whole / Average', 'Assumes average applies to every item', 'Mean pay rose ⇒ all staff gained', 'Check skewness / outliers'],
          ['Necessary vs Sufficient', 'Treats prerequisite as guarantee', 'Degree required ⇒ degree guarantees job', 'Show degree holders who lack jobs']
        ]
      },
      {
        title: 'Table 4.3: Critical Reasoning Question-Type Playbook',
        headers: ['Question Type', 'Stem Keyword Cue', 'Outside Info Allowed?', 'Primary Solving Test'],
        rows: [
          ['Main Conclusion', 'main point / concludes that', 'NO', 'Therefore Test + Why Test'],
          ['Necessary Assumption', 'assumes / depends on / requires', 'NO (hidden link)', 'Golden Negation Test (shatters?)'],
          ['Strengthen', 'most strongly supports / strengthens', 'YES', 'Rule out alt. cause / confirm control'],
          ['Weaken', 'casts most serious doubt / weakens', 'YES', 'Introduce alt. cause / reverse / gap'],
          ['Evaluate Argument', 'most useful to know / determine', 'YES (question form)', 'Variance Test (YES vs NO flips!)'],
          ['Resolve Paradox', 'helps explain / reconcile discrepancy', 'YES', 'Accept BOTH facts; bridge clash'],
          ['Flaw in Reasoning', 'vulnerable to criticism / error is', 'NO', 'Name abstract gap (no extra proof)'],
          ['Inference', 'must be true / logically inferred', 'NO (strictly inside)', 'Eliminate new scope & extreme words']
        ]
      }
    ],
    formulas: [
      {
        name: 'Core Argument Structure Equation',
        eq: 'Premise + Hidden Assumption → Main Conclusion',
        note: 'Every valid argument hides at least one unstated bridge linking evidence to claim.'
      },
      {
        name: 'Golden Negation Test (Necessary Assumption)',
        eq: '¬(Option) Destroys Conclusion ⇔ Required Assumption',
        note: 'Negate minimally (e.g., all → not all; can → cannot) and check if the argument collapses.'
      },
      {
        name: 'Risk / Incidence Rate (Baseline Fix)',
        eq: 'Rate = [[Event Count|Total Exposure Base]]',
        note: 'Comparing raw counts without denominator (population, miles, transactions) commits the Baseline Fallacy.'
      },
      {
        name: 'Percentage Growth vs Absolute Change',
        eq: '% Change = [[New − Old|Old]] × 100%',
        note: 'A higher percentage on a tiny base can yield a far smaller absolute gain than a low % on a huge base.'
      },
      {
        name: 'Revenue Identity (Paradox Bridge)',
        eq: 'Total Revenue = Price × Volume',
        note: 'Cutting price can RAISE revenue whenever Volume growth exceeds the percentage price cut.'
      },
      {
        name: 'Profit Identity (Corporate Paradox)',
        eq: 'Profit = Total Revenue − Total Cost',
        note: 'Rising revenue can STILL yield falling profit if Total Cost grows faster than Revenue.'
      },
      {
        name: 'Causal Weaken Check (Alternative Cause)',
        eq: 'Z → Y (independent of X)',
        note: 'If external factor Z produces Y without X, the claimed link X → Y is severely weakened.'
      },
      {
        name: 'Reverse Causation Check',
        eq: 'Observed (X, Y) ⇒ Could Y → X?',
        note: 'Correlation shows co-occurrence only; never assume temporal or causal direction without proof.'
      },
      {
        name: 'Evaluate Variance Test',
        eq: 'Answer(YES) ↑   AND   Answer(NO) ↓',
        note: 'A true Evaluate question swings the conclusion opposite ways under its two extreme answers.'
      },
      {
        name: 'Net Probability / Expected Value Shift',
        eq: 'ΔP(Conclusion) > 0 (Strengthen) | < 0 (Weaken)',
        note: 'Outside evidence need NOT be 100% decisive — shifting probability meaningfully suffices.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 4.1: Argument Anatomy & Counter-Premise Mapping',
        problem: 'Read the argument:\n"(1) Although switching to cloud banking software requires a high upfront licensing fee, (2) IT downtime at pilot branches fell by 65% within six months. (3) Therefore, adopting the cloud platform will lower total operating expenses across all branches next year. (4) The bank should deploy it nationwide immediately."\nClassify sentences `(1)–(4)` by exact structural role.',
        diagram: 'fig-iba-cr-structure',
        steps: `Step 1 (Hunt indicator words):
• Sentence (1): "Although..." → Counter-Premise (concedes a drawback against the recommendation).
• Sentence (2): factual pilot metric → Supporting Premise (evidence).
• Sentence (3): "Therefore..." → Intermediate (Sub-) Conclusion (supported by 2, supports 4!).
• Sentence (4): "should deploy..." → **Main Conclusion** (final action recommendation).

Step 2 (Verify with the "Why Test"):
• Why should the bank deploy nationwide? → Because it will lower operating expenses (3).
• Why will it lower operating expenses? → Because downtime fell 65% (2).
• What about the high upfront fee (1)? → Acknowledged obstacle (Counter-Premise) the author deems outweighed.

Answer: ==(1) Counter-Premise | (2) Premise | (3) Intermediate Conclusion | (4) Main Conclusion==`,
        shortcut: 'When both "`Therefore`" and a **"`should` recommendation"** appear, the prescription ("should deploy") is almost always the **Main Conclusion**, and "`Therefore...`" is an Intermediate Conclusion!'
      },
      {
        title: 'Example 4.2: Necessary Assumption via the Golden Negation Test',
        problem: 'Argument: "After Central Bank mandated stricter capital ratios for commercial banks last year, corporate loan defaults dropped by 22%. Clearly, the stricter capital mandate was responsible for reducing corporate loan defaults."\nWhich hidden assumption is **necessary** for this conclusion?\n(A) Corporate loan defaults will fall another 22% next year.\n(B) The drop in corporate loan defaults was NOT caused solely by a simultaneous nationwide surge in export earnings.\n(C) All commercial banks supported the capital mandate.\n(D) Retail loan defaults also decreased last year.',
        steps: `Step 1 (Identify core causal claim):
• Premise: Stricter capital mandate happened → defaults fell 22%.
• Conclusion: Mandate **caused** the 22% drop.

Step 2 (Apply the Golden Negation Test to every candidate):
• Negate (A): "Defaults will NOT fall another 22% next year." → Does that wreck what caused *last year\'s* drop? NO! Eliminate (A).
• Negate (B): "The drop in defaults **WAS** caused solely by a simultaneous surge in export earnings." → If export earnings alone caused the drop, the capital mandate gets ZERO credit — the conclusion **COMPLETELY COLLAPSES**! ✓
• Negate (C): "Not all banks supported the mandate." → Irrelevant to its causal effect. Eliminate (C).
• Negate (D): "Retail defaults did NOT decrease." → Argument is strictly about *corporate* defaults. Eliminate (D).

Answer: ==(B) — Negating (B) supplies a sole alternative cause and destroys the causal conclusion==`,
        shortcut: 'For any causal argument (`X → Y`), the **#1 necessary assumption** rules out alternative causes (`Y` was not solely caused by `Z`)!'
      },
      {
        title: 'Example 4.3: Weaken — Reverse Causation vs Alternative Cause',
        problem: 'Argument: "Employees at FinCorp who spend more than two hours daily using the internal chat app receive significantly higher annual performance bonuses. Therefore, encouraging every employee to spend more time on the chat app will boost their performance bonuses."\nWhat is the strongest way to **weaken** this argument?',
        steps: `Step 1 (Map claimed causality):
• Author assumes: Heavy chat-app use (X) → Higher bonus (Y).

Step 2 (Check Reverse Causation & Common-Cause Confounder):
• **Reverse Causation (Y → X)**: High-performing senior staff assigned to complex, bonus-heavy cross-department projects naturally must spend more time coordinating on the chat app!
• **Common-Cause Confounder (Z → X and Z → Y)**: Project-lead role (Z) simultaneously requires heavy chat messaging AND pays higher bonuses.

Step 3 (Verify impact):
• Ordering junior clerks to chat idle hours on the app will NOT turn them into high-bonus project leads! The conclusion collapses.

Answer: ==High-performing leads handle complex collaborative projects that BOTH demand heavy chat use and earn higher bonuses (Reverse / Common-Cause Confounder)==`,
        shortcut: 'Whenever an argument recommends **forcing everyone to copy a habit of top performers**, immediately check whether **top performance causes the habit** instead!'
      },
      {
        title: 'Example 4.4: Evaluate the Argument — Missing Baseline Denominator',
        problem: 'Argument: "Last year, District X recorded 420 highway fatalities while neighboring District Y recorded only 180 highway fatalities. Therefore, District X’s highways are far more dangerous for motorists than District Y’s highways."\nIdentify the **most useful question** to answer in order to evaluate this conclusion, and run the **Variance Test**.',
        steps: `Step 1 (Detect the quantitative flaw):
• Raw counts compared: 420 vs 180 fatalities.
• Missing **denominator**: Total vehicle-kilometers driven (or registered traffic volume) in each district!

Step 2 (Formulate the pivotal Evaluate question):
• "How did total vehicle-kilometers driven in District X compare to total vehicle-kilometers driven in District Y last year?"

Step 3 (Run the Variance Test):
• Extreme Answer 1: District X had **5× more** vehicle-km driven than District Y ⇒ fatality rate in X is actually lower (420/5 = 84 vs 180/1 = 180) → **SHATTERS** conclusion!
• Extreme Answer 2: Both districts had **identical** vehicle-km driven ⇒ fatality *rate* in X is over **2.3× higher** → **STRONGLY CONFIRMS** conclusion!

Answer: ==Compare total vehicle-kilometers driven in District X vs District Y (raw counts cannot measure risk rate without the exposure baseline)==`,
        shortcut: 'Whenever you see **raw event counts** supporting a word like `"safer"`, `"more dangerous"`, `"more efficient"`, or `"more likely"`, hunt for the **denominator question**!'
      },
      {
        title: 'Example 4.5: Resolve the Paradox — Revenue Identity',
        problem: 'Paradox: "Last quarter, Apex Bank slashed its online wire-transfer fee by 40% to attract small merchants. Despite this steep fee cut, Apex Bank’s **total quarterly revenue from wire-transfer fees increased by 25%** compared to the previous quarter."\nExplain how both statements can simultaneously be 100% true.',
        steps: `Step 1 (Accept both facts 100%):
• Fact A: Fee per transfer (Price) dropped by 40% ⇒ New Price = 0.60 × P_old.
• Fact B: Total Fee Revenue rose by 25% ⇒ New Revenue = 1.25 × R_old.

Step 2 (Apply Revenue Identity: Revenue = Price × Volume):
• 1.25 × R_old = (0.60 × P_old) × V_new
• Solve for required volume multiplier:
  [[V_new|V_old]] = [[1.25|0.60]] = [[25|12]] ≈ 2.083 (over **108.3% increase** in transfer volume!)

Step 3 (Reconciling bridge):
• Transaction volume more than doubled (e.g., from 100,000 transfers to 210,000 transfers) as small merchants switched away from rival banks or informal channels — more than compensating for the 40% fee cut!

Answer: ==Transaction volume surged by more than 108% (over 2.08×), lifting Revenue = Price × Volume by 25% despite the 40% fee cut==`,
        shortcut: 'In **price-cut + revenue-up** paradoxes, calculate the exact breakeven volume factor (`[[1.25|0.60]] ≈ 2.08×`) to prove the bridge quantitatively!'
      }
    ],
    setterTraps: [
      'Trap 1 (Attacking a Stated Premise): Strengthen/Weaken-এ প্যাসেজের Premise কে কখনোই মিথ্যা বলা যায় না! Attack only the hidden link between Premise and Conclusion.',
      'Trap 2 (Over-Extreme Negation / Over-Strong Assumption): Necessary Assumption questions reject extreme words like "ALL", "ONLY", "ALWAYS" because negating them minimally ("not all") rarely kills the argument.',
      'Trap 3 (Equating Raw Counts with Rates): "More accidents" ≠ "more dangerous"; always verify the denominator (population, total loans, total miles driven).',
      'Trap 4 (Confusing "Strengthen" with "Necessary Assumption"): An extra helpful fact can strengthen an argument greatly without being *required* by the Negation Test.',
      'Trap 5 (Out-of-Scope Inference): Never bring outside common sense into a "Must Be True" inference question — if the passage says "some", never jump to "most" or "all".',
      'Trap 6 (Reversing Boldface Direction): Always tag who owns each boldface claim (Author vs Critic) AND whether it supports or opposes the Main Conclusion before reading answer choices.'
    ],
    uncommonFramework: `IBA / NSI AD / BB AD Critical Reasoning 5-Step Attack Framework:
1. Read the Question Stem FIRST: Tag the exact task (Assumption / Strengthen / Weaken / Evaluate / Paradox / Boldface / Flaw / Inference) before reading line 1 of the passage.
2. Deconstruct the Argument: Box the Main Conclusion (Why Test / Therefore Test), underline Premises, bracket Counter-Premises ("although / while").
3. Pre-Phrase the Gap: Ask "How did the author jump from Premise X to Conclusion Y?" Spot shifted terms, alternative causes, reverse causation, sampling bias, or missing baselines.
4. Apply the Exact Task Test: Negation Test (Assumption), Variance Test (Evaluate), Both-Facts-True Bridge (Paradox), Strict Text Boundary (Inference).
5. Ruthless Scope Audit: Eliminate choices containing wrong time frames, wrong target groups, or unstated extreme absolutes before choosing between the final two contenders.`,
    mcqs: [
      {
        q: 'In an argument, the sentence introduced by the word "although" immediately before the main recommendation typically functions as a:',
        options: ['Main Conclusion', 'Supporting Premise', 'Counter-Premise (Concession)', 'Hidden Assumption'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Words such as `although`, `even though`, `despite`, and `while` signal a ==Counter-Premise (Concession)== — a fact the author acknowledges even though it cuts against the conclusion.'
      },
      {
        q: 'Read: "Branch operating costs rose 12% due to rent hikes. Still, digital adoption slashed processing errors by half. Therefore, customer satisfaction will rise sharply next quarter." What is the Main Conclusion?',
        options: ['Branch operating costs rose 12%', 'Digital adoption slashed processing errors by half', 'Customer satisfaction will rise sharply next quarter', 'Rent hikes caused operating costs to rise'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Introduced by "Therefore" and supported by the preceding evidence, ==customer satisfaction will rise sharply next quarter== is the Main Conclusion.'
      },
      {
        q: 'To verify whether a candidate statement is a TRUE **Necessary Assumption** of an argument, which test is definitively decisive?',
        options: ['Add the option to the premise and check if the claim sounds nicer', 'Negate the option minimally and check if it destroys the conclusion', 'Check whether the option contains the word "always" or "all"', 'Check whether the option contradicts a stated premise'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'The **Golden Negation Test**: if minimally negating an option shatters or fatally undermines the conclusion, it is ==100% a required Necessary Assumption==.'
      },
      {
        q: 'Argument: "Since installing rooftop solar panels, Factory X cut its grid electricity bill by 30%. Thus, solar panels are saving Factory X significant money overall." Which hidden assumption is REQUIRED?',
        options: ['Factory X will install wind turbines next year', 'The amortized cost of buying and maintaining the solar panels does not exceed the 30% grid savings', 'All factories in the city installed solar panels', 'Grid electricity prices will double next decade'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Scope shift from "grid bill" to "overall money saved"! Negate (B): if panel purchase/maintenance costs exceed the grid savings, Factory X actually **loses** money overall — destroying the conclusion ⇒ ==(B)==.'
      },
      {
        q: 'Argument: "Every student who attends the weekend workshop scores above 80% on the mock test. Nadia scored 85% on the mock test. Therefore, Nadia must have attended the weekend workshop." What logical flaw does this commit?',
        options: ['Sampling bias', 'Confusing a sufficient condition with a necessary condition (affirming the consequent)', 'Missing statistical baseline', 'Equivocation of percentages'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Attending → >80% (sufficient). That does NOT imply >80% → attended (necessary)! Reversing the arrow commits ==confusing a sufficient condition with a necessary condition==.'
      },
      {
        q: 'Argument: "Bank Z launched a mobile app in January, and deposits rose 18% by December. Therefore, the mobile app caused the 18% deposit growth." Which statement MOST weakens this argument?',
        options: ['Bank Z’s mobile app received a 4.6-star rating online', 'In February, Bank Z raised its fixed-deposit interest rate to 3% above every competitor', 'Two rival banks did not launch mobile apps until June', 'Smartphone sales grew slightly in rural areas'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Option (B) introduces a powerful **alternative cause** (much higher deposit interest rate!) that explains the 18% deposit jump independently of the app ⇒ ==(B)==.'
      },
      {
        q: 'Argument: "Cities with more hospital beds per capita consistently report higher rates of chronic disease. Hence, building extra hospital beds causes chronic disease." Which flaw dominates this argument?',
        options: ['Reverse causation / confounding cause', 'False analogy', 'Survivorship bias', 'Percentage-base trap'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Cities with sicker/older populations build MORE hospital beds to meet existing demand! Treating the effect (beds) as the cause of disease commits ==reverse causation / confounding cause==.'
      },
      {
        q: 'A survey posted exclusively on a luxury mall’s social-media page finds that 88% of respondents prefer imported cars. The blogger concludes: "88% of all citizens prefer imported cars." Which flaw kills this claim?',
        options: ['Reverse causation', 'Self-selection / unrepresentative sampling bias', 'Post hoc ergo propter hoc', 'Ad hominem'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Luxury-mall social followers are dramatically wealthier and more import-oriented than the general public — classic ==self-selection / unrepresentative sampling bias==.'
      },
      {
        q: 'Argument: "Start-up Alpha boosted revenue by 100%, whereas Giant Corp boosted revenue by only 5%. Clearly, Start-up Alpha added more dollars in new revenue than Giant Corp." What error occurs?',
        options: ['Confusing percentage change with absolute revenue growth', 'Ignoring inflation', 'Reverse causation', 'False dilemma'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '100% of Tk. 1 million = Tk. 1 million, while 5% of Tk. 100 million = Tk. 5 million! The author commits ==confusing percentage change with absolute revenue growth==.'
      },
      {
        q: 'Argument: "Airline A had 120 delayed flights last year while Airline B had only 40. Therefore, Airline A is far less punctual than Airline B." Which question is MOST useful to evaluate this argument?',
        options: ['Which airline charges higher baggage fees?', 'How many total flights did Airline A and Airline B each operate last year?', 'When was Airline B founded?', 'Which airline offers better in-flight meals?'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Run the Variance Test: if Airline A flew 10× more total flights (10,000 vs 1,000), its delay *rate* (1.2%) beats Airline B (4.0%)! If both flew equal flights, A is worse. Hence ==total flights operated (denominator)==.'
      },
      {
        q: 'Argument: "After Company Q switched all staff to remote work, employee satisfaction rose 15%. Therefore, switching to remote work causes higher job satisfaction." Which statement MOST strengthens this conclusion?',
        options: ['Company Q also reduced daily working hours by two hours during the same period', 'Company Q’s sister branch, which kept identical pay and hours but stayed in-office, saw zero change in satisfaction over the same period', 'One manager at Company Q disliked video calls', 'Remote workers buy less office clothing'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Option (B) provides a clean **control group** (same pay/hours, stayed in-office → zero change), ruling out industry-wide alternative causes and directly ==strengthening the causal link==.'
      },
      {
        q: 'Paradox: "Although Metro Bank reduced its branch count by 20% over two years, the total number of customers opening new accounts at Metro Bank rose by 35%." Which fact best reconciles both statements?',
        options: ['Rival banks also closed several suburban branches', 'Metro Bank launched a 3-minute digital account-opening app that attracted thousands of new online customers', 'Operating rent decreased slightly at remaining branches', 'Existing customers withdrew more cash than before'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Both facts stay 100% true! Launching a frictionless ==digital account-opening app== bypasses physical branch closures and drives the 35% surge in new accounts.'
      },
      {
        q: 'Paradox: "EcoCorp increased total product sales by 30% this year, yet its net annual profit declined by 12%." Which fact resolves this discrepancy?',
        options: ['EcoCorp won a national sustainability award', 'Raw-material and shipping costs doubled, pushing total cost growth far past the 30% revenue gain', 'Competitors lowered their advertising budgets', 'Customer satisfaction ratings remained unchanged'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Profit = Revenue − Cost. Revenue rose 30%, yet if ==total costs spiked faster than revenue==, net profit falls 12% cleanly.'
      },
      {
        q: 'Read: "A researcher examined 20 surviving 100-year-old family banks and found all 20 invested heavily in government bonds. She concluded that heavy bond investment guarantees century-long bank survival." What fallacy is committed?',
        options: ['Survivorship bias', 'Reverse causation', 'Equivocation', 'Circular reasoning'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Checking only *surviving* banks completely ignores hundreds of *failed* banks that may have followed the exact same bond strategy — classic ==survivorship bias==.'
      },
      {
        q: 'Read: "All senior analysts hold CFA charters. Some CFA charterholders lead risk teams. No intern holds a CFA charter." Which inference MUST be true?',
        options: ['All risk-team leaders are senior analysts', 'No intern is a senior analyst', 'Most senior analysts lead risk teams', 'Some interns lead risk teams'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Combine two premises strictly: (1) Every senior analyst holds a CFA; (2) No intern holds a CFA. Therefore ==no intern is a senior analyst== (100% deductively forced!).'
      },
      {
        q: 'In a passage: "**Critics contend that automating loan approvals will alienate rural clients.** However, pilot tests in three districts showed faster turnaround and higher rural approval rates. **Therefore, automation will actually strengthen rural customer loyalty.**" What are the roles of the two bolded statements?',
        options: ['First is Main Conclusion; second is Premise', 'First is an opposing viewpoint challenged by the author; second is the author’s Main Conclusion', 'Both are supporting premises', 'First is supporting evidence; second is a counter-premise'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'First boldface ("Critics contend...") states a view the author refutes; second boldface ("Therefore...") delivers the author’s ultimate claim ⇒ ==opposing viewpoint vs author’s Main Conclusion==.'
      },
      {
        q: 'Argument: "City M cut traffic congestion by introducing a congestion toll. Therefore, City N will definitely cut its congestion by introducing an identical toll." What weakens this analogy MOST?',
        options: ['City M uses blue toll signs while City N uses green signs', 'Unlike City M, City N lacks any reliable public transit alternative for commuters leaving their cars at home', 'City N has a slightly larger population', 'Drivers in both cities dislike paying tolls'],
        ans: 1,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'An analogy collapses when you expose a **relevant structural difference**: without ==reliable public transit alternatives==, drivers in City N have no way to switch off roads!'
      },
      {
        q: 'Which phrasing is MOST typical of a valid, defensible **Inference ("Must Be True")** answer choice on IBA/GMAT CR?',
        options: ['"All firms must adopt this model immediately."', '"It is NEVER profitable to cut prices."', '"Some firms in the survey reported higher retention after introducing flexible hours."', '"The policy is guaranteed to eliminate turnover permanently."'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Valid inferences avoid extreme absolutes (`all`, `never`, `guaranteed`) and stay ==modest and strictly text-bounded== (`some`, `may`, `at least one`).'
      },
      {
        q: 'Argument: "The company’s average employee bonus jumped from Tk. 20,000 to Tk. 45,000 this year. Therefore, every employee received a significantly larger bonus." What exact error occurs?',
        options: ['Mean/average skewed by outliers (part-to-whole fallacy)', 'Reverse causation', 'Missing timeframe', 'Circular logic'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'A giant bonus to two executives can double the *mean* even while 95% of staff get zero raise! Assuming the average holds for every individual commits the ==mean/outlier (whole-to-part) fallacy==.'
      },
      {
        q: 'In an **Evaluate the Argument** question, you test an option by imagining its answer is "YES" vs "NO." When is that option the TRUE winning answer?',
        options: ['When YES strengthens and NO leaves the argument unchanged', 'When both YES and NO strongly weaken the argument', 'When YES swings the conclusion one way and NO swings it the opposite way', 'When the question asks about a distant historical fact'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'By the **Variance Test**, the winning Evaluate question is a two-way lever where ==YES swings the conclusion one way and NO swings it the opposite way==.'
      }
    ],
    written: [
      {
        q: 'Read the policy argument: "Although migrating core banking operations to a cloud vendor costs Tk. 18 crore upfront, two pilot branches cut system downtime by 70% and recovered Tk. 1.5 crore annually in emergency IT repairs. Therefore, nationwide migration will save the bank substantial money within three years. Consequently, the Board should approve full nationwide migration this quarter." (a) Label every clause by exact argument role. (b) Identify TWO distinct hidden assumptions and prove EACH via the Negation Test.',
        marks: 10,
        framework: '1. Map Counter-Premise, Premises, Intermediate Conclusion, and Main Conclusion | 2. Spot scope gaps (pilot → nationwide, 3-year payback vs Tk. 18 crore) | 3. Run explicit Negation Test on both assumptions.',
        modelAnswer: `Part (a): Structural Argument Anatomy
• Counter-Premise (Concession): "Although migrating core banking operations to a cloud vendor costs Tk. 18 crore upfront"
• Premise 1 (Pilot metric): "two pilot branches cut system downtime by 70%"
• Premise 2 (Pilot savings): "and recovered Tk. 1.5 crore annually in emergency IT repairs"
• Intermediate Conclusion: "Therefore, nationwide migration will save the bank substantial money within three years."
• Main Conclusion (Recommendation): "Consequently, the Board should approve full nationwide migration this quarter."

Part (b): Two Necessary Assumptions + Explicit Negation Test
• **Assumption 1 (Representativeness / Scale-Up):** The two pilot branches are representative of the bank's full branch network in downtime savings (so total annual savings across all branches will actually recoup the Tk. 18 crore upfront cost within 3 years).
  - *Negation Test:* "The two pilot branches were uniquely glitch-prone outliers, so nationwide annual savings fall far below Tk. 6 crore/year." → Result: Cannot recoup Tk. 18 crore in 3 years ⇒ **Main Conclusion collapses!** ✓
• **Assumption 2 (No Hidden Ongoing Cost Offset):** Recurring cloud-subscription, cybersecurity, and staff-retraining fees do NOT wipe out the emergency-repair savings.
  - *Negation Test:* "Annual cloud subscription and compliance costs exceed the annual emergency-repair savings." → Result: Migration produces a net LOSS, not savings ⇒ **Conclusion collapses!** ✓

Answer: ==1 Counter-Premise, 2 Premises, 1 Intermediate Conclusion, 1 Main Conclusion; both assumptions verified fatal under negation==`
      },
      {
        q: 'Critique the following statistical argument for a Bangladesh Bank AD analytical writing section: "Last year, Private Bank A reported 900 fraudulent digital transactions, whereas Private Bank B reported only 150. Meanwhile, Bank A’s digital volume grew by 80% while Bank B’s grew by 20%. Clearly, Bank A’s cybersecurity is far weaker than Bank B’s, and Bank A gained four times as many new digital transactions." Identify ALL distinct statistical fallacies, construct a concrete counterexample with numbers, and write 2 decisive Evaluate questions.',
        marks: 10,
        framework: '1. Flag Missing Baseline (raw fraud count vs fraud rate) | 2. Flag % Growth vs Raw Volume trap | 3. Insert numeric counterexample proving reversal | 4. State 2 Variance-Test Evaluate questions.',
        modelAnswer: `Step 1 (Expose Two Major Statistical Fallacies):
• **Fallacy 1 — Missing Baseline / Denominator Error:** Comparing raw fraud counts (900 vs 150) treats both banks as equal size. True cybersecurity risk = **Fraud Rate = [[Fraud Count|Total Digital Transactions]]**.
• **Fallacy 2 — Percentage vs Raw Volume Fallacy:** Comparing 80% vs 20% ignores starting transaction volume (old base). An 80% jump on a tiny base is smaller than a 20% jump on a giant base.

Step 2 (Concrete Numeric Counterexample Reversing BOTH Claims):
• Bank A: **1,000,000** total transactions (fraud rate = [[900|1,000,000]] = **0.09%**); grew 80% from ~555,556 (+444,444 transactions).
• Bank B: **100,000** total transactions (fraud rate = [[150|100,000]] = **0.15%** — 67% WORSE than Bank A!). And for the growth comparison, if Bank B had started at 5,000,000 transactions and grown 20% (+1,000,000 transactions), Bank B would actually have added **more than double** Bank A's new transactions!
• (Also check reporting bias: Bank A may simply detect and report a higher share of fraud!)

Step 3 (Two Decisive Evaluate Questions — Variance Test):
1. "What were the **total annual digital transaction counts** at Bank A and Bank B?" (Tests actual fraud rate.)
2. "What were the **prior-year starting digital transaction volumes** of both banks before growth?" (Tests actual absolute volume gained.)

Answer: ==Defeated via Baseline Fallacy + % vs Absolute Fallacy + Numeric Counterexample + 2 Evaluate Questions==`
      },
      {
        q: 'Analyze the causal argument: "Staff members who attend optional early-morning fitness classes at Metro Corp take 40% fewer sick days per year than staff who do not attend. Therefore, making the 6:30 AM fitness class mandatory for every employee will reduce company-wide sick leave by 40%." Write (a) 2 strong WEAKEN points (identifying exact causal fallacy type), (b) 2 strong STRENGTHEN points, and (c) 1 crisp Necessary Assumption.',
        marks: 10,
        framework: '1. Diagnose Self-Selection + Common-Cause / Reverse Causation | 2. Give 2 distinct Weaken angles | 3. Give 2 distinct Strengthen angles (control / pilot) | 4. State 1 defensive Necessary Assumption.',
        modelAnswer: `Core Causal Claim: Early-morning fitness class (X) → 40% fewer sick days (Y).

Part (a): Two Strong WEAKEN Points
1. **Reverse Causation / Self-Selection Bias:** Employees who are *already* young, healthy, and energetic voluntarily attend 6:30 AM classes — chronically ill or fatigued workers skip them. Thus good health causes attendance, not vice versa.
2. **Unintended Side-Effect / Forced-Policy Failure:** Making 6:30 AM attendance *mandatory* causes sleep deprivation, stress, and burnout among parents and long-distance commuters, which can actually **increase** sick leave!

Part (b): Two Strong STRENGTHEN Points
1. **Randomized / Matched Control Study:** A similar division randomly assigned previously non-exercising staff to the class and recorded a ~35% drop in sick leave versus a matched control group.
2. **Pre- vs Post-Program Baseline:** Employees who newly joined the class cut *their own* sick days by 38% compared to the 2 years before they began attending (eliminating innate health differences!).

Part (c): One Necessary Assumption
• Employees currently NOT attending the class will experience comparable health benefits (rather than sleep-loss backlash or zero response) if attendance becomes mandatory.

Answer: ==Balanced CR critique: 2 Weaken (self-selection + side-effect), 2 Strengthen (RCT + own-baseline), 1 Necessary Assumption==`
      },
      {
        q: 'Resolve the following corporate paradox quantitatively and qualitatively: "Over the past year, Horizon Telco slashed its average monthly data-plan price by 25% and simultaneously spent Tk. 12 crore more on tower maintenance. Yet Horizon Telco’s annual net profit rose from Tk. 40 crore to Tk. 52 crore." Show (a) the exact financial identity governing profit, (b) the minimum subscriber/volume surge required to bridge BOTH shocks, and (c) a concise 2-sentence paradox resolution suitable for an IBA written exam.',
        marks: 10,
        framework: '1. Write Profit = (Price × Volume) − Cost | 2. Quantify required revenue jump to add +Tk. 12 crore profit AND cover +Tk. 12 crore cost (+Tk. 24 crore revenue) | 3. Solve minimum volume factor with Price = 0.75 P_old.',
        modelAnswer: `Part (a): Financial Identity
• Profit = Total Revenue − Total Cost = (Price × Volume) − Total Cost.

Part (b): Quantitative Bridge (Assuming old revenue R_0 as baseline)
• Profit rose by: ΔProfit = 52 − 40 = **+Tk. 12 crore**.
• Maintenance cost rose by: ΔCost = **+Tk. 12 crore**.
• Required Total Revenue increase: ΔRevenue = ΔProfit + ΔCost = 12 + 12 = **+Tk. 24 crore**!
  (i.e., R_new = R_0 + 24, assuming no other costs fell.)
• Since new unit price P_new = 0.75 × P_old:
  0.75 × P_old × V_new = (P_old × V_old) + 24
  Minimum volume multiplier = [[1|0.75]] + [[24|0.75 R_0]] = **[[4|3]] + [[32|R_0]]** (strictly > **1.333×**, i.e., **> +33.3% subscriber/data-volume surge** plus extra volume to cover the Tk. 24 crore!).

Part (c): Concise IBA Written Paradox Resolution
• "The 25% price cut drove a massive surge in new subscribers and data usage—well above the 33.3% breakeven threshold—lifting total revenue by at least Tk. 24 crore over the prior year. Because the fixed infrastructure upgrades absorbed the extra volume at low marginal cost, this revenue surge more than covered the Tk. 12 crore maintenance hike and expanded net profit by Tk. 12 crore."

Answer: ==Requires > +33.3% volume growth (specifically V_new/V_old = 4/3 + 32/R_0) to absorb both the 25% price cut and +Tk. 12 crore cost hike==`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
