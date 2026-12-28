// Bank & IBA Book 1 of 3: Bank Math Master (Strictly English Medium)
// Part 1 (Chapters 1–4 | Bangladesh Bank AD/AP, Combined Bank SO/Officer, Private Bank MTO, IBA DU)
// Reference: R.S. Aggarwal (Quantitative Aptitude), Barron's/Manhattan GMAT, BIBM & BB AD Past Papers

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: Number System, Divisibility, LCM & HCF, Surds, Cyclicity & Remainder Theorem
  // =========================================================================
  {
    id: 'bm-ch1-numbers-lcm-simplification',
    title: 'Chapter 1: Number System, Divisibility, LCM & HCF, Simplification, Cyclicity & Remainders',
    textbook: 'R.S. Aggarwal • Manhattan GMAT • BB AD/AP, Combined Bank SO, MTO & IBA DU',
    basicsBn: 'বাংলাদেশ ব্যাংক AD, Combined Bank SO, Private Bank MTO ও IBA পরীক্ষায় Number System হলো সবচেয়ে উচ্চ-রিটার্ন ভিত্তি অধ্যায়। এখানে সংখ্যার শ্রেণিবিন্যাস (Prime, Co-prime, Rational/Irrational), 2–11 ও যৌগিক বিভাজ্যতা (72, 88, 99), LCM × HCF = a × b ও ভগ্নাংশের LCM/HCF, Remainder-ভিত্তিক LCM/HCF সমস্যা, Surds ও Indices সরলীকরণ, Unit Digit Cyclicity, n!-এ Trailing Zeros গণনা এবং Remainder Theorem (Negative Remainder ও Fermat/Euler shortcut) থেকে সরাসরি MCQ ও ১০ নম্বরের লিখিত প্রশ্ন আসে। এই অধ্যায়ে সম্পূর্ণ ইংরেজি মাধ্যমে ৬টি গভীর সেকশন, ৩টি রেফারেন্স টেবিল, ১০টি মূল সূত্র, ৫টি ধাপে ধাপে সমাধানকৃত উদাহরণ, ৬টি পরীক্ষকের ফাঁদ, ২০টি যাচাইকৃত ইংরেজি MCQ এবং ৪টি লিখিত প্রশ্ন সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Number Classification, Prime Tests & Factor Counting',
        body: 'Every quantitative bank exam opens with properties of integers. Distinguishing **prime**, **composite**, **co-prime**, **rational**, and **irrational** numbers—and counting factors rapidly via prime factorization—saves critical seconds in both MCQs and written proofs.',
        bullets: [
          'Core Number Sets: Natural numbers `N = {1, 2, 3, ...}`, Whole numbers `W = {0, 1, 2, ...}`, Integers `Z = {..., −2, −1, 0, 1, 2, ...}`. Zero is an **even integer** that is neither positive nor negative.',
          'Prime & Composite Rules: **2** is the only even prime and the smallest prime. **1** is neither prime nor composite. There are **25 primes** below 100 (15 below 50 and 10 between 50 and 100). Every prime `p > 3` has the form `6k ± 1` (necessary, not sufficient—e.g., 25 and 35 are composite).',
          'Primality Test (√n Rule): To test whether `n` is prime, divide only by primes `p ≤ √n`. Example: for 197, `√197 ≈ 14.03`, so test primes `2, 3, 5, 7, 11, 13`. None divides 197, hence 197 is prime.',
          'Co-Prime (Relatively Prime): Two integers `a` and `b` are co-prime iff `HCF(a, b) = 1`. Neither number needs to be prime—for example, `8` and `15` are both composite yet co-prime.',
          'Total Number of Factors: If `N = p^a × q^b × r^c` (distinct primes), then Total Factors = `(a + 1)(b + 1)(c + 1)`. Odd factors exclude powers of `2`. Perfect squares always have an **odd** number of total factors.',
          'Sum of Factors & Rational Check: Sum of all factors = `((p^(a+1) − 1)/(p − 1)) × ((q^(b+1) − 1)/(q − 1)) × ...`. Terminating decimals have reduced denominators of the form `2^m × 5^n` only; all other reduced fractions repeat.'
        ]
      },
      {
        heading: 'Divisibility Rules (2 to 11) & Composite Divisors (72, 88, 99)',
        body: 'In BB AD and IBA questions, missing digits (`x`, `y`) inside 7- to 10-digit numbers are almost always tested via composite divisors factored into **co-prime pairs** such as `72 = 8 × 9`, `88 = 8 × 11`, and `99 = 9 × 11`.',
        diagram: 'fig-bm-number-div',
        bullets: [
          'Powers of 2 (`2, 4, 8, 16`): A number is divisible by `2^k` iff the number formed by its **last k digits** is divisible by `2^k`. Thus check last 1 digit for `2`, last 2 digits for `4`, and last 3 digits for `8`.',
          'Digit-Sum Rules (`3` and `9`): Divisible by `3` (or `9`) iff the **sum of digits** is divisible by `3` (or `9`). Crucial property: `N ≡ Sum of Digits (mod 9)`, which instantly gives the remainder when divided by 9.',
          'Divisibility by `6`, `12`, `15`, `18`: Always factor into **co-prime** divisors: `6 = 2 × 3`, `12 = 4 × 3`, `15 = 3 × 5`, `18 = 2 × 9`. Never test non-co-prime pairs like `4 × 6` for `24` (use `3 × 8` instead).',
          'Divisibility by `11`: Take the alternating sum from right to left (sum of digits in **odd places** minus sum of digits in **even places**). The number is divisible by 11 iff this difference is `0` or a multiple of `11`.',
          'Composite Divisors (`72, 88, 99`): For `72 = 8 × 9`, solve `y` FIRST using the last 3 digits (divisible by `8`), then solve `x` using digit sum (divisible by `9`). For `88 = 8 × 11`, fix `y` with `8` first, then `x` with `11`.',
          'Divisibility by `7` & `13` (Osculator): Subtract `2 × (last digit)` from the remaining truncated number; repeat for `7`. Example: `343 → 34 − 2(3) = 28`, divisible by 7. For `13`, add `4 × (last digit)` instead.'
        ]
      },
      {
        heading: 'LCM & HCF: Fundamental Properties, Fractions & Remainder Cases',
        body: 'LCM (Least Common Multiple) answers **simultaneous timing / bell-ringing / minimum common container** problems, while HCF/GCD (Highest Common Factor) answers **largest equal tile / equal grouping / maximum common measure** problems.',
        bullets: [
          'Two-Number Golden Identity: `LCM(a, b) × HCF(a, b) = a × b`. **Warning:** This identity holds ONLY for **two** positive integers. For three numbers, `LCM(a, b, c) × HCF(a, b, c) ≠ a × b × c` in general.',
          'Pairing via Co-Prime Multipliers: If `HCF(a, b) = h`, write `a = hx` and `b = hy` where `HCF(x, y) = 1`. Then `LCM = hxy`, `a + b = h(x + y)`, and valid pairs correspond ONLY to co-prime `(x, y)` pairs.',
          'LCM & HCF of Fractions (Always Reduce First!): `LCM = [[LCM(Numerators)|HCF(Denominators)]]` and `HCF = [[HCF(Numerators)|LCM(Denominators)]]`. Failing to simplify fractions like `6/9` to `2/3` first is a classic setter trap.',
          'LCM Remainder Case 1 (Same Remainder `r`): Least number leaving remainder `r` when divided by `a, b, c` is `LCM(a, b, c) × k + r`. For `k = 1`, least positive solution (> divisors) is `LCM + r`.',
          'LCM Remainder Case 2 (Constant Deficit `d`): If remainders are `r_1, r_2, r_3` such that `a − r_1 = b − r_2 = c − r_3 = d`, then the number is `LCM(a, b, c) × k − d`.',
          'HCF Remainder Cases: Largest divisor leaving remainders `r_1, r_2, r_3` from `a, b, c` is `HCF(a − r_1, b − r_2, c − r_3)`. Largest divisor leaving the **same unknown remainder** from `a, b, c` is `HCF(∣a − b∣, ∣b − c∣, ∣c − a∣)`.'
        ]
      },
      {
        heading: 'Surds, Indices & Decimal Simplification Shortcuts',
        body: 'Simplification problems in Combined Bank SO and Private Bank MTO tests reward instant recognition of algebraic identities, laws of exponents, rationalization, and recurring-decimal conversion rather than brute-force multiplication.',
        bullets: [
          'Core Index Laws (base `a > 0`): `a^m × a^n = a^(m+n)`, `a^m / a^n = a^(m−n)`, `(a^m)^n = a^(mn)`, `a^0 = 1`, `a^(−n) = [[1|a^n]]`, and `a^(m/n) = (ⁿ√a)^m`. Beware: `(a^m)^n ≠ a^(m^n)`.',
          'Rationalizing Denominators: Multiply numerator and denominator by the conjugate. For `[[1|√a + √b]]`, multiplying by `[[√a − √b|√a − √b]]` gives `[[√a − √b|a − b]]`. When `a − b = 1` (e.g., `√5 + 2`), the reciprocal is simply `√5 − 2`.',
          'Comparing Surds: To compare `√2, ∛3, ∜4`, take the LCM of root indices (`LCM(2, 3, 4) = 12`) and raise each to the 12th power: `2^6 = 64`, `3^4 = 81`, `4^3 = 64`. Thus `∛3` is strictly largest.',
          'Nested Square Roots: If `x = √(n(n+1) + √(n(n+1) + ...))` to infinity, then `x = n + 1` (larger consecutive factor). If minus signs repeat, `x = n` (smaller factor). Example: `√(12 + √(12 + ...)) = 4`.',
          'Recurring Decimals to Fractions: Pure recurring `0.abc... = [[abc|999]]`. Mixed recurring `0.ab(c)... = [[abc − ab|900]]` (one `9` per repeating digit, one `0` per non-repeating digit after the decimal point).',
          'Algebraic Simplification Templates: Recognize `[[a^3 + b^3|a^2 − ab + b^2]] = a + b`, `[[a^3 − b^3|a^2 + ab + b^2]] = a − b`, and `[[(a+b)^2 − (a−b)^2|ab]] = 4` to evaluate messy 4-digit decimal expressions in under 5 seconds.'
        ]
      },
      {
        heading: 'Unit Digit Cyclicity & Trailing Zeros in Factorials (n!)',
        body: 'Two signature speed topics in IBA DU and BB AD exams are finding the **last digit** of giant powers like `7^253 × 3^148` and counting **trailing zeros** (or highest power of a prime `p`) in `n!`.',
        bullets: [
          'Cycle 1 Digits (`0, 1, 5, 6`): Any positive integer power of a number ending in `0, 1, 5,` or `6` always ends in **the same digit** (`0, 1, 5,` or `6` respectively).',
          'Cycle 2 Digits (`4` and `9`): `4^odd → 4`, `4^even → 6`. Similarly, `9^odd → 9`, `9^even → 1`. No division by 4 is needed—check only parity of the exponent.',
          'Cycle 4 Digits (`2, 3, 7, 8`): The unit digits repeat every **4** powers. Divide the exponent `k` by `4` and take remainder `r`: if `r = 0`, **replace `r` with `4`** (NEVER `0`!). For `2`: `2, 4, 8, 6`; for `3`: `3, 9, 7, 1`; for `7`: `7, 9, 3, 1`; for `8`: `8, 4, 2, 6`.',
          'Legendre’s Formula (Highest Power of Prime `p` in `n!`): `E_p(n!) = ⌊[[n|p]]⌋ + ⌊[[n|p^2]]⌋ + ⌊[[n|p^3]]⌋ + ...` until `p^k > n`. Each successive term is simply the integer quotient of the previous term divided by `p`.',
          'Trailing Zeros in `n!`: Every trailing zero requires one pair `(2 × 5)`. In `n!`, factors of `2` always far outnumber factors of `5`, so trailing zeros = **`E_5(n!)`**. Example: `100! → 20 + 4 = 24` trailing zeros.',
          'Highest Power of Composite Divisor in `n!`: Factor into primes and take the **limiting (minimum)** count. Example: for `10` use `min(E_2, E_5) = E_5`. For `12 = 2^2 × 3`, compute `min(⌊E_2/2⌋, E_3)`.'
        ]
      },
      {
        heading: 'Remainder Theorem, Negative Remainders & Modular Shortcuts',
        body: 'Computing remainders of expressions such as `(17^45 + 19) ÷ 18` or `2^100 ÷ 7` becomes effortless once you replace large bases with their **smallest magnitude remainders** (positive or negative) modulo the divisor.',
        bullets: [
          'Fundamental Congruence Rules: `(A + B) mod m = ((A mod m) + (B mod m)) mod m` and `(A × B) mod m = ((A mod m) × (B mod m)) mod m`. You may reduce terms before adding, multiplying, or raising to powers.',
          'Negative Remainder Technique: If `A ÷ m` leaves positive remainder `r`, it also leaves negative remainder `r − m`. Example: `17 ≡ −1 (mod 18)`, so `17^45 ≡ (−1)^45 = −1 ≡ 17 (mod 18)`. Always convert a negative final answer back by adding `m`.',
          'Binomial Divisibility Identities: `(a^n − b^n)` is ALWAYS divisible by `(a − b)` for all positive integers `n`, and by `(a + b)` when `n` is **even**. `(a^n + b^n)` is divisible by `(a + b)` when `n` is **odd**.',
          'Fermat’s Little Theorem: If `p` is prime and `HCF(a, p) = 1`, then `a^(p−1) ≡ 1 (mod p)`. Thus `2^6 ≡ 1 (mod 7)`, enabling instant reduction of exponents modulo `(p − 1)`.',
          'Power-Cycle Pattern for Non-Prime Divisors: When `m` is composite, find the smallest `k` such that `a^k ≡ 1` or `−1 (mod m)`. Example: `2^3 = 8 ≡ 1 (mod 7)`, so `2^100 = (2^3)^33 × 2 ≡ 1 × 2 = 2 (mod 7)`.',
          'Common Factor Cancellation Trap: Never cancel a factor `g` from both dividend and divisor without multiplying the final remainder back by `g`! Example: `(2 × 5) mod 6 → 2 × (5 mod 3) = 2 × 2 = 4`, NOT `2`.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: Complete Divisibility Rules Reference (2 to 11 & Composite Divisors)',
        headers: ['Divisor', 'Test Rule', 'Quick Example', 'Verified?', 'Exam Trap to Avoid'],
        rows: [
          ['2', 'Last digit is even (0, 2, 4, 6, 8)', '4,738 → last digit 8', 'Yes', '0 is an even digit'],
          ['3', 'Sum of digits divisible by 3', '5,142 → 5+1+4+2 = 12', 'Yes', 'Check remainder via digit sum'],
          ['4', 'Last 2 digits divisible by 4', '9,324 → 24 ÷ 4 = 6', 'Yes', '00 at end is divisible by 4'],
          ['5', 'Last digit is 0 or 5', '8,765 → ends in 5', 'Yes', 'Remainder = last digit mod 5'],
          ['6', 'Divisible by both 2 AND 3', '2,514 → even & sum 12', 'Yes', '2 and 3 must both pass'],
          ['7', 'Truncated − 2 × (last digit) ÷ 7', '343 → 34 − 6 = 28', 'Yes', 'Repeat for large integers'],
          ['8', 'Last 3 digits divisible by 8', '71,248 → 248 ÷ 8 = 31', 'Yes', '000 at end is divisible by 8'],
          ['9', 'Sum of digits divisible by 9', '8,469 → sum = 27', 'Yes', 'Digital root = remainder mod 9'],
          ['11', '∣Odd-pos sum − Even-pos sum∣ ÷ 11', '91,828 → (9+8+8)−(1+2)=22', 'Yes', 'Difference 0 also passes'],
          ['72 / 88 / 99', 'Factor into co-primes (8×9, 8×11, 9×11)', 'Solve 8 rule before 9/11', 'Yes', 'Never use non-co-prime pairs']
        ]
      },
      {
        title: 'Table 1.2: Unit Digit Cyclicity Chart (Digits 0–9)',
        headers: ['Last Digit', 'Cycle Length', 'r = 1', 'r = 2', 'r = 3', 'r = 0 (use 4)'],
        rows: [
          ['0', '1', '0', '0', '0', '0'],
          ['1', '1', '1', '1', '1', '1'],
          ['2', '4', '2', '4', '8', '6'],
          ['3', '4', '3', '9', '7', '1'],
          ['4', '2', '4', '6', '4', '6'],
          ['5', '1', '5', '5', '5', '5'],
          ['6', '1', '6', '6', '6', '6'],
          ['7', '4', '7', '9', '3', '1'],
          ['8', '4', '8', '4', '2', '6'],
          ['9', '2', '9', '1', '9', '1']
        ]
      },
      {
        title: 'Table 1.3: LCM & HCF Word Problem Pattern Decoder',
        headers: ['Problem Wording', 'Operation', 'Standard Formula', 'Sample Trigger Case'],
        rows: [
          ['Bells / lights ring together again', 'LCM', 'LCM(t_1, t_2, t_3)', 'Intervals 6, 8, 12 s → 24 s'],
          ['Least number divisible by a, b, c', 'LCM', 'LCM(a, b, c)', 'Multiple of 12, 15, 18 → 180'],
          ['Least number leaving same rem. r', 'LCM', 'LCM(a, b, c) + r', 'Rem. 3 from 12, 15 → 63'],
          ['Least number with constant gap d', 'LCM', 'LCM(a, b, c) − d', 'd = a − r_1 = b − r_2'],
          ['Least n-digit multiple of a, b, c', 'LCM', 'Smallest multiple ≥ 10^(n−1)', 'Add (LCM − rem.) to 10^(n−1)'],
          ['Largest equal container / tile size', 'HCF', 'HCF(L, B)', 'Floor 18×24 m → 6×6 m tile'],
          ['Largest divisor leaving rem. r_1, r_2', 'HCF', 'HCF(a − r_1, b − r_2)', 'Subtract remainders FIRST'],
          ['Largest divisor leaving SAME rem.', 'HCF', 'HCF(∣a−b∣, ∣b−c∣, ∣c−a∣)', 'Unknown remainder cancels out'],
          ['LCM / HCF of fractions (reduced)', 'Both', 'Num rule / opposite Den rule', 'Reduce 6/9 → 2/3 BEFORE formula']
        ]
      }
    ],
    formulas: [
      {
        name: 'LCM × HCF Two-Number Identity',
        eq: 'LCM(a, b) × HCF(a, b) = a × b',
        note: 'Valid strictly for TWO positive integers a and b; fails in general for 3 or more numbers.'
      },
      {
        name: 'LCM of Fractions (in lowest terms)',
        eq: 'LCM = [[LCM(Numerators)|HCF(Denominators)]]',
        note: 'Always reduce every fraction to simplest form before applying numerator/denominator rules.'
      },
      {
        name: 'HCF of Fractions (in lowest terms)',
        eq: 'HCF = [[HCF(Numerators)|LCM(Denominators)]]',
        note: 'Resulting fraction divides every given fraction with an exact integer quotient.'
      },
      {
        name: 'Total Number of Positive Factors',
        eq: 'd(N) = (a + 1)(b + 1)(c + 1)',
        note: 'For prime factorization N = p^a × q^b × r^c. Odd factors omit the power of 2 factor (a + 1).'
      },
      {
        name: 'Sum of All Positive Factors',
        eq: 'σ(N) = [[p^(a+1) − 1|p − 1]] × [[q^(b+1) − 1|q − 1]]',
        note: 'Extend multiplicatively for every distinct prime factor in the factorization of N.'
      },
      {
        name: 'Legendre’s Formula (Power of Prime p in n!)',
        eq: 'E_p(n!) = ⌊[[n|p]]⌋ + ⌊[[n|p^2]]⌋ + ⌊[[n|p^3]]⌋ + ...',
        note: 'Terminate as soon as p^k > n. For trailing zeros in n!, set p = 5.'
      },
      {
        name: 'Pure Recurring Decimal to Fraction',
        eq: '0.abc... = [[abc|999]]',
        note: 'Place as many 9s in the denominator as there are repeating digits in the block.'
      },
      {
        name: 'Mixed Recurring Decimal to Fraction',
        eq: '0.ab(c)... = [[abc − ab|900]]',
        note: 'Subtract the non-repeating prefix; denominator has one 9 per repeating digit and one 0 per non-repeating digit.'
      },
      {
        name: 'Conjugate Rationalization (Square Roots)',
        eq: '[[1|√a + √b]] = [[√a − √b|a − b]]',
        note: 'If a − b = 1 (e.g., √10 + 3), the reciprocal equals the conjugate directly.'
      },
      {
        name: 'Fermat’s Little Theorem (Remainder Shortcut)',
        eq: 'a^(p−1) ≡ 1 (mod p)',
        note: 'Holds whenever p is prime and HCF(a, p) = 1. Reduce exponent modulo (p − 1).'
      }
    ],
    workedExamples: [
      {
        title: 'Example 1.1: Missing Digits for Divisibility by 88',
        problem: 'If the 8-digit number `2074x4y2` is completely divisible by `88`, find the maximum possible value of `(5x + 3y)`.',
        steps: `Given Data:
• 8-digit number: 2074x4y2, divisible by 88
• Co-prime factorization: 88 = 8 × 11 (HCF(8, 11) = 1)

Step 1 (Apply divisibility by 8 to last 3 digits 4y2):
Test y = 0 to 9 so that 4y2 is divisible by 8:
• y = 3 → 432 ÷ 8 = 54 ✓
• y = 7 → 472 ÷ 8 = 59 ✓
(Other values fail: 402, 412, 422, 442, 452, 462, 482, 492 leave non-zero remainders.)

Step 2 (Apply divisibility by 11 to 2 0 7 4 x 4 y 2):
• Sum of odd positions (from right: 2, 4, 4, 0) = 2 + 4 + 4 + 0 = 10
• Sum of even positions (from right: y, x, 7, 2) = x + y + 9
• Difference = (x + y + 9) − 10 = x + y − 1
For divisibility by 11, x + y − 1 = 0 or 11 ⇒ x + y = 1 or x + y = 12.

Step 3 (Check valid (x, y) pairs to maximize 5x + 3y):
• If y = 3: x + 3 = 1 (x = −2, invalid); x + 3 = 12 ⇒ x = 9 ✓
  → 5(9) + 3(3) = 45 + 9 = 54
• If y = 7: x + 7 = 12 ⇒ x = 5 ✓
  → 5(5) + 3(7) = 25 + 21 = 46

Answer: Maximum value of (5x + 3y) = ==54==`,
        shortcut: 'For `88 = 8 × 11` or `72 = 8 × 9`, always fix the last digit(s) with `8` FIRST to isolate at most 2–3 choices for `y`, then solve `x` linearly using `9` or `11`.'
      },
      {
        title: 'Example 1.2: LCM with Constant Deficit & 4-Digit Range',
        problem: 'Find the greatest 4-digit number which, when divided by `12, 18, 21,` and `28`, leaves remainders `7, 13, 16,` and `23` respectively.',
        steps: `Given Data:
• Divisors: 12, 18, 21, 28
• Remainders: 7, 13, 16, 23

Step 1 (Verify constant deficit d):
• 12 − 7 = 5, 18 − 13 = 5, 21 − 16 = 5, 28 − 23 = 5
• Constant deficit: d = 5

Step 2 (Find LCM of divisors):
• 12 = 2^2 × 3
• 18 = 2 × 3^2
• 21 = 3 × 7
• 28 = 2^2 × 7
• LCM = 2^2 × 3^2 × 7 = 4 × 9 × 7 = 252

Step 3 (Find largest 4-digit number of the form 252k − 5):
• Greatest 4-digit integer is 9999.
• 9999 ÷ 252 = 39 remainder 171 (since 252 × 39 = 9828).
• Greatest 4-digit multiple of 252 = 9828.
• Subtract deficit d = 5: 9828 − 5 = 9823.

Verification: 9823 = 252(38) + 247; 9823 mod 12 = 7, mod 18 = 13, mod 21 = 16, mod 28 = 23 ✓

Answer: ==9823==`,
        shortcut: 'When every divisor minus its remainder equals the same deficit `d`, remember: subtract `d` from the LCM multiple (NEVER add `d`). Also check if `9828 + 252 − 5 = 10075` exceeds 4 digits—it does.'
      },
      {
        title: 'Example 1.3: Unit Digit of a Compound Power Expression',
        problem: 'Find the unit digit of `N = 137^253 × 24^129 + 93^48 − 18^36`.',
        steps: `Given Data:
• N = 137^253 × 24^129 + 93^48 − 18^36
Only base unit digits matter: 7^253 × 4^129 + 3^48 − 8^36.

Step 1 (Evaluate each unit digit via cyclicity):
• 7^253: cycle 4; 253 mod 4 = 1 ⇒ 7^1 → unit digit 7
• 4^129: cycle 2; 129 is odd ⇒ unit digit 4
• 3^48: cycle 4; 48 mod 4 = 0 ⇒ replace 0 with 4 ⇒ 3^4 = 81 → unit digit 1
• 8^36: cycle 4; 36 mod 4 = 0 ⇒ replace 0 with 4 ⇒ 8^4 = 4096 → unit digit 6

Step 2 (Combine carefully—borrow 10 if subtracting a larger digit!):
• Product term: 7 × 4 = 28 → unit digit 8
• Sum + difference: 8 + 1 − 6 = 3

Answer: Unit digit = ==3==`,
        shortcut: 'For subtraction expressions like `1 − 6`, add `10` to get `11 − 6 = 5` (never write a negative unit digit!). Here `8 + 1 = 9`, and `9 − 6 = 3` directly.'
      },
      {
        title: 'Example 1.4: Trailing Zeros & Highest Power of 12 in 125!',
        problem: 'Determine (a) the exact number of trailing zeros in `125!`, and (b) the highest integer `k` such that `12^k` completely divides `125!`.',
        steps: `Given Data:
• n = 125, evaluate E_p(125!) using Legendre's formula.

Step 1 (Part a — Trailing Zeros = E_5(125!)):
• E_5(125!) = ⌊[[125|5]]⌋ + ⌊[[125|25]]⌋ + ⌊[[125|125]]⌋
• = 25 + 5 + 1 = ==31==

Step 2 (Part b — Highest power of 12 = 2^2 × 3):
• E_2(125!) = ⌊[[125|2]]⌋ + ⌊[[125|4]]⌋ + ⌊[[125|8]]⌋ + ⌊[[125|16]]⌋ + ⌊[[125|32]]⌋ + ⌊[[125|64]]⌋
• = 62 + 31 + 15 + 7 + 3 + 1 = 119
• Number of 2^2 pairs = ⌊[[119|2]]⌋ = 59
• E_3(125!) = ⌊[[125|3]]⌋ + ⌊[[125|9]]⌋ + ⌊[[125|27]]⌋ + ⌊[[125|81]]⌋
• = 41 + 13 + 4 + 1 = 59
• Limiting factor: k = min(59, 59) = ==59==

Answer: (a) ==31 trailing zeros==; (b) ==k = 59==`,
        shortcut: 'Never blindly assume the larger prime always limits! Compute BOTH prime-power capacities (`⌊E_2/2⌋ = 59` and `E_3 = 59`)—here they tie exactly at 59.'
      },
      {
        title: 'Example 1.5: Remainder Theorem with Negative Remainder & Fermat',
        problem: 'Find the remainder when (a) `(17^200 + 23)` is divided by `18`, and (b) `3^100` is divided by `13`.',
        steps: `Part (a): (17^200 + 23) ÷ 18
• 17 ≡ −1 (mod 18) ⇒ 17^200 ≡ (−1)^200 = +1 (mod 18)
• 23 ≡ 5 (mod 18)
• Total remainder ≡ 1 + 5 = ==6==

Part (b): 3^100 ÷ 13
Formula: Fermat's Little Theorem (13 is prime, HCF(3, 13) = 1)
• 3^(13−1) = 3^12 ≡ 1 (mod 13)
• Even faster check: 3^3 = 27 ≡ 1 (mod 13)!
• Write 100 = 3 × 33 + 1
• 3^100 = (3^3)^33 × 3^1 ≡ 1^33 × 3 = ==3== (mod 13)

Verification via Fermat: 100 = 12 × 8 + 4 ⇒ 3^4 = 81 = 13 × 6 + 3 ⇒ remainder ==3== ✓

Answer: (a) ==6==; (b) ==3==`,
        shortcut: 'Always hunt for a small power giving `+1` or `−1` modulo the divisor (`3^3 = 27 ≡ 1 mod 13` beats `3^12 ≡ 1 mod 13` in speed!).'
      }
    ],
    setterTraps: [
      'Trap 1 (LCM × HCF = Product for 3 Numbers): Only valid for TWO integers! For 3 numbers, e.g., (2, 4, 6), LCM = 12, HCF = 2, so LCM × HCF = 24 ≠ 48.',
      'Trap 2 (Remainder 0 in Unit Digit Cyclicity): When exponent k is divisible by 4 (e.g., 2^20), NEVER evaluate 2^0 = 1! Replace remainder 0 with 4: 2^4 = 16 → unit digit 6.',
      'Trap 3 (Unreduced Fractions in LCM/HCF): Before applying LCM(Num)/HCF(Den), reduce fractions like 6/9 → 2/3 and 10/15 → 2/3; otherwise answers blow up incorrectly.',
      'Trap 4 (Is 1 Prime? Is 0 Even?): 1 is NEITHER prime nor composite; 2 is the ONLY even prime; 0 IS an even integer (neither positive nor negative).',
      'Trap 5 (Cancelling Common Factor in Remainders): In (10) mod 6, cancelling 2 gives 5 mod 3 = 2, which is WRONG unless you multiply back by 2 → 4.',
      'Trap 6 (HCF Unknown Same Remainder): When asked for the largest divisor leaving the "same remainder" from a, b, c without naming it, take HCF of pairwise differences — NOT HCF(a, b, c).'
    ],
    uncommonFramework: `Uncommon Number Theory / Written Attack Framework (BB AD / Combined Bank SO / BIBM):
1. Prime Factorize First: Immediately decompose numbers into p^a × q^b × r^c to expose factors, divisibility, LCM/HCF, and trailing zeros.
2. Convert Words to Modular Conditions: Translate "leaves remainder r" into N = k × divisor + r, and "same deficit d" into N = LCM × k − d.
3. Enforce Co-Prime Splitting: Factor large composite divisors (72 = 8 × 9, 88 = 8 × 11, 99 = 9 × 11, 36 = 4 × 9) into co-prime pairs before solving digits.
4. Bound Before Finalizing: For "greatest 4-digit" or "least 5-digit" problems, compute the quotient against the boundary and explicitly verify the final candidate satisfies every condition.
5. Keep Negative Remainders Positive: State the final remainder strictly in the range 0 ≤ r < divisor (if negative, add the divisor once).`,
    mcqs: [
      {
        q: 'How many prime numbers exist between 1 and 100 inclusive?',
        options: ['24', '25', '26', '27'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'There are exactly 15 primes below 50 and 10 primes between 50 and 100 (53, 59, 61, 67, 71, 73, 79, 83, 89, 97). Total = 15 + 10 = ==25==.'
      },
      {
        q: 'Which of the following pairs of numbers is co-prime (relatively prime)?',
        options: ['(14, 21)', '(15, 28)', '(12, 18)', '(21, 33)'],
        ans: 1,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'Prime factors: 15 = 3 × 5 and 28 = 2^2 × 7. They share no common prime factor, so HCF(15, 28) = ==1== (co-prime). The others share 7, 6, and 3 respectively.'
      },
      {
        q: 'What is the total number of positive factors of 360?',
        options: ['18', '20', '24', '28'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Factorize: 360 = 36 × 10 = 2^3 × 3^2 × 5^1. Total positive factors = (3 + 1)(2 + 1)(1 + 1) = 4 × 3 × 2 = ==24==.'
      },
      {
        q: 'If the 7-digit number 5432x19 is divisible by 9, what is the value of digit x?',
        options: ['1', '2', '3', '4'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Sum of digits = 5 + 4 + 3 + 2 + x + 1 + 9 = 24 + x. The nearest multiple of 9 above 24 is 27, so x = 27 − 24 = ==3==.'
      },
      {
        q: 'For the 6-digit number 47y825 to be divisible by 11, what must be the value of digit y?',
        options: ['1', '3', '5', '7'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'From right: odd places sum = 5 + 8 + 7 = 20; even places sum = 2 + y + 4 = 6 + y. Difference = 20 − (6 + y) = 14 − y. For divisibility by 11, 14 − y = 11 ⇒ y = ==3==.'
      },
      {
        q: 'The LCM and HCF of two positive integers are 144 and 12 respectively. If one number is 36, what is the other number?',
        options: ['36', '42', '48', '60'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'Using LCM × HCF = a × b: Other number = [[144 × 12|36]] = 4 × 12 = ==48==.'
      },
      {
        q: 'What is the LCM of the fractions 2/3, 4/9, and 5/6?',
        options: ['1/18', '20/3', '10/3', '20/9'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'All fractions are already in lowest terms. LCM = [[LCM(2, 4, 5)|HCF(3, 9, 6)]] = [[20|3]] = ==20/3==.'
      },
      {
        q: 'What is the HCF of the fractions 4/5, 6/25, and 8/15?',
        options: ['2/75', '2/25', '4/75', '24/5'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'All fractions are reduced. HCF = [[HCF(4, 6, 8)|LCM(5, 25, 15)]] = [[2|75]] = ==2/75==.'
      },
      {
        q: 'Find the greatest number that divides 43, 91, and 183 leaving the SAME remainder in each case.',
        options: ['4', '6', '8', '12'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Pairwise differences: 91 − 43 = 48, 183 − 91 = 92, 183 − 43 = 140. Now HCF(48, 92, 140): 48 = 4 × 12, 92 = 4 × 23, 140 = 4 × 35 ⇒ HCF = ==4==.'
      },
      {
        q: 'Three traffic lights change every 48 seconds, 72 seconds, and 108 seconds respectively. If they change simultaneously at 8:00:00 AM, when will they next change together?',
        options: ['8:05:12 AM', '8:06:24 AM', '8:07:12 AM', '8:08:00 AM'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'LCM(48, 72, 108): 48 = 2^4 × 3, 72 = 2^3 × 3^2, 108 = 2^2 × 3^3 ⇒ LCM = 2^4 × 3^3 = 16 × 27 = 432 seconds = 7 min 12 sec. Next time: ==8:07:12 AM==.'
      },
      {
        q: 'What is the least positive integer which, when divided by 12, 15, 20, and 24, leaves a remainder of 4 in each case?',
        options: ['116', '120', '124', '144'],
        ans: 2,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'LCM(12, 15, 20, 24) = 120. Least integer leaving remainder 4 in each case = 120 + 4 = ==124==.'
      },
      {
        q: 'What is the unit digit of 7^95?',
        options: ['1', '3', '7', '9'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Digit 7 has cycle length 4: (7, 9, 3, 1). Divide 95 by 4: 95 = 4 × 23 + 3 (remainder 3). Hence unit digit of 7^95 matches 7^3 = 343 ⇒ ==3==.'
      },
      {
        q: 'What is the unit digit of 2^40?',
        options: ['2', '4', '6', '8'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Digit 2 has cycle length 4: (2, 4, 8, 6). Since 40 mod 4 = 0, replace remainder 0 with 4: 2^4 = 16 ⇒ unit digit ==6==.'
      },
      {
        q: 'How many trailing zeros are there at the end of 100! (100 factorial)?',
        options: ['20', '22', '24', '25'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Trailing zeros = E_5(100!) = ⌊[[100|5]]⌋ + ⌊[[100|25]]⌋ = 20 + 4 = ==24==.'
      },
      {
        q: 'What is the remainder when 19^100 is divided by 20?',
        options: ['1', '9', '18', '19'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Using negative remainder: 19 ≡ −1 (mod 20). Raising to even power 100: (−1)^100 = ==1== (mod 20).'
      },
      {
        q: 'What is the remainder when 2^31 is divided by 7?',
        options: ['1', '2', '4', '6'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Notice 2^3 = 8 ≡ 1 (mod 7). Write 31 = 3 × 10 + 1 ⇒ 2^31 = (2^3)^10 × 2^1 ≡ 1^10 × 2 = ==2== (mod 7).'
      },
      {
        q: 'Simplify the infinite nested radical: √(20 + √(20 + √(20 + ...)))',
        options: ['4', '5', '6', '20'],
        ans: 1,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'Factor 20 into consecutive integers: 20 = 4 × 5. With plus signs, the limit equals the larger factor: x^2 − x − 20 = 0 ⇒ (x − 5)(x + 4) = 0 ⇒ x = ==5==.'
      },
      {
        q: 'Which of the following surds is the largest?',
        options: ['√2', '∛3', '∜4', 'All are equal'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'LCM of indices (2, 3, 4) is 12. Raise each to the 12th power: (√2)^12 = 2^6 = 64, (∛3)^12 = 3^4 = 81, (∜4)^12 = 4^3 = 64. Largest is ==∛3==.'
      },
      {
        q: 'Express the mixed recurring decimal 0.27777... as a fraction in lowest terms.',
        options: ['5/18', '25/99', '7/25', '27/90'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Using mixed recurring rule: 0.2(7)... = [[27 − 2|90]] = [[25|90]] = ==5/18==.'
      },
      {
        q: 'How many unordered pairs of positive integers (a, b) exist such that their HCF is 13 and their sum a + b is 130?',
        options: ['1', '2', '3', '4'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Write a = 13x, b = 13y with HCF(x, y) = 1. Then 13(x + y) = 130 ⇒ x + y = 10. Positive unordered pairs summing to 10: (1, 9), (2, 8), (3, 7), (4, 6), (5, 5). Only ==(1, 9) and (3, 7)== are co-prime ⇒ ==2 pairs==.'
      }
    ],
    written: [
      {
        q: 'The sum of two positive integers is 156 and their HCF is 12. (a) Find all possible unordered pairs of such numbers. (b) If the difference between the two numbers is 60, determine the exact numbers and their LCM.',
        marks: 10,
        framework: '1. Substitute a = 12x, b = 12y with HCF(x, y) = 1 | 2. List all pairs with x + y = 13 and filter co-primes | 3. Solve x − y = 5 simultaneously and compute LCM.',
        modelAnswer: `Given Data:
• a + b = 156, HCF(a, b) = 12

Step 1 (Form co-prime equation):
Let a = 12x and b = 12y, where x and y are positive integers with HCF(x, y) = 1.
12x + 12y = 156 ⇒ x + y = [[156|12]] = 13

Step 2 (Enumerate all unordered positive co-prime pairs):
Possible pairs (x, y) with x + y = 13 (x ≤ y):
(1, 12), (2, 11), (3, 10), (4, 9), (5, 8), (6, 7).
Since 13 is prime, ALL 6 pairs satisfy HCF(x, y) = 1!
• Pairs (a, b) = 12(x, y):
  (12, 144), (24, 132), (36, 120), (48, 108), (60, 96), (72, 84) ⇒ ==6 possible pairs==

Step 3 (Apply difference condition b − a = 60):
12(y − x) = 60 ⇒ y − x = 5
With x + y = 13 and y − x = 5:
2y = 18 ⇒ y = 9; x = 4 (check HCF(4, 9) = 1 ✓)
• Numbers: a = 12 × 4 = ==48== and b = 12 × 9 = ==108==
• LCM = [[48 × 108|12]] = 4 × 108 = ==432==

Answer: (a) ==6 pairs==; (b) Numbers ==48 and 108==, LCM ==432==`
      },
      {
        q: 'A rectangular hall measures 18.72 m in length and 13.20 m in breadth. It is to be paved completely with identical square marble tiles of the largest possible size without cutting any tile. Find (a) the side length of each tile in cm, (b) the minimum number of tiles required, and (c) the total cost if each tile costs Tk. 145.',
        marks: 10,
        framework: '1. Convert dimensions to cm (1872 cm, 1320 cm) | 2. Find tile side = HCF(1872, 1320) | 3. Compute (L/s) × (B/s) tiles and multiply by Tk. 145.',
        modelAnswer: `Given Data:
• Length L = 18.72 m = 1872 cm
• Breadth B = 13.20 m = 1320 cm
• Cost per tile = Tk. 145

Step 1 (Largest square tile side = HCF(1872, 1320)):
Euclidean algorithm:
• 1872 = 1320 × 1 + 552
• 1320 = 552 × 2 + 216
• 552 = 216 × 2 + 120
• 216 = 120 × 1 + 96
• 120 = 96 × 1 + 24
• 96 = 24 × 4 + 0
∴ Side of each square tile = ==24 cm==

Step 2 (Minimum number of square tiles):
• Tiles along length = [[1872|24]] = 78
• Tiles along breadth = [[1320|24]] = 55
• Total tiles = 78 × 55 = ==4,290 tiles==

Step 3 (Total paving cost):
• Total cost = 4,290 × Tk. 145 = ==Tk. 622,050==

Answer: (a) ==24 cm==; (b) ==4,290 tiles==; (c) ==Tk. 622,050==`
      },
      {
        q: 'Find the smallest 5-digit number that leaves remainders 5, 8, 11, and 17 when divided by 8, 11, 14, and 20 respectively. Verify your answer for every divisor.',
        marks: 10,
        framework: '1. Confirm constant deficit d = 3 across all divisors | 2. Compute LCM(8, 11, 14, 20) | 3. Find least multiple ≥ 10,000 + d and subtract d; verify all 4 remainders.',
        modelAnswer: `Given Data:
• Divisors: 8, 11, 14, 20
• Remainders: 5, 8, 11, 17

Step 1 (Check constant deficit d):
• 8 − 5 = 3, 11 − 8 = 3, 14 − 11 = 3, 20 − 17 = 3
• Constant deficit d = 3

Step 2 (Compute LCM(8, 11, 14, 20)):
• 8 = 2^3, 11 = 11, 14 = 2 × 7, 20 = 2^2 × 5
• LCM = 2^3 × 5 × 7 × 11 = 8 × 385 = 3,080

Step 3 (Find smallest 5-digit number N = 3,080k − 3 ≥ 10,000):
• 3,080k ≥ 10,003 ⇒ k ≥ [[10,003|3,080]] ≈ 3.2477
• Smallest integer k = 4
• N = 3,080 × 4 − 3 = 12,320 − 3 = ==12,317==

Step 4 (Verification):
• 12,317 ÷ 8 = 1,539 rem. 5 ✓
• 12,317 ÷ 11 = 1,119 rem. 8 ✓
• 12,317 ÷ 14 = 879 rem. 11 ✓
• 12,317 ÷ 20 = 615 rem. 17 ✓

Answer: ==12,317==`
      },
      {
        q: 'If x = (√5 + √3) / (√5 − √3) and y = (√5 − √3) / (√5 + √3), show complete rationalization and evaluate (a) x + y, (b) x^2 + y^2, and (c) x^3 + y^3.',
        marks: 10,
        framework: '1. Rationalize x and y using conjugate multiplication | 2. Note xy = 1 directly | 3. Apply algebraic identities for x^2 + y^2 and x^3 + y^3.',
        modelAnswer: `Given Data:
• x = [[√5 + √3|√5 − √3]],   y = [[√5 − √3|√5 + √3]]

Step 1 (Rationalize x and y):
• x = [[(√5 + √3)^2|5 − 3]] = [[5 + 2√15 + 3|2]] = [[8 + 2√15|2]] = 4 + √15
• y = [[(√5 − √3)^2|5 − 3]] = [[8 − 2√15|2]] = 4 − √15
• Product: xy = (4 + √15)(4 − √15) = 16 − 15 = 1

Step 2 (Evaluate x + y):
• x + y = (4 + √15) + (4 − √15) = ==8==

Step 3 (Evaluate x^2 + y^2):
• x^2 + y^2 = (x + y)^2 − 2xy = 8^2 − 2(1) = 64 − 2 = ==62==

Step 4 (Evaluate x^3 + y^3):
• x^3 + y^3 = (x + y)^3 − 3xy(x + y) = 8^3 − 3(1)(8) = 512 − 24 = ==488==

Answer: (a) ==8==; (b) ==62==; (c) ==488==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Percentage, Base Shifting, Successive Change, Elections & Venn Word Problems
  // =========================================================================
  {
    id: 'bm-ch2-percentage-election-venn',
    title: 'Chapter 2: Percentage, Base Shifting, Successive Change, Elections, Tax & Venn Problems',
    textbook: 'R.S. Aggarwal • Manhattan GMAT • BB AD/AP, Combined Bank SO, MTO & IBA DU',
    basicsBn: 'শতকরা (Percentage) হলো পুরো Bank Math-এর প্রাণ—Profit-Loss, SI-CI, Data Interpretation এবং Mixture সব অধ্যায়েই এর সরাসরি ব্যবহার। এই অধ্যায়ে Fraction ↔ Percentage স্পিড চার্ট, Price-Consumption Base Shifting (`R/(100+R)`), Successive % Change ও জনসংখ্যা/অবচয়, Election ভোটার সমস্যা (Total বনাম Valid Votes), Tax/Commission/Income-Expense-Saving এবং ২-সেট ও ৩-সেট Pass-Fail Venn Diagram ওয়ার্ড প্রবলেম সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Fraction-to-Percentage Speed Mastery & Percentage Equivalence',
        body: 'Top scorers in IBA and BB AD exams rarely write `/100` for benchmark percentages. Converting percentages directly into reduced fractions turns 3-line multiplication into a 2-second mental ratio.',
        diagram: 'fig-bm-pct-chain',
        bullets: [
          'Reciprocal Core Set: `1/2 = 50%`, `1/3 = 33.33%`, `1/4 = 25%`, `1/5 = 20%`, `1/6 = 16.67%`, `1/7 = 14.28%`, `1/8 = 12.5%`, `1/9 = 11.11%`, `1/10 = 10%`, `1/11 = 9.09%`, `1/12 = 8.33%`.',
          'High-Yield Multiples: `3/8 = 37.5%`, `5/8 = 62.5%`, `7/8 = 87.5%`, `2/3 = 66.67%`, `5/6 = 83.33%`, `3/7 = 42.86%`, `4/7 = 57.14%`. Example: `62.5% of 640 = [[5|8]] × 640 = 400`.',
          'Commutative Reversal Trick: `x% of y = y% of x`. Thus `16% of 25 = 25% of 16 = 4`, and `48% of 50 = 50% of 48 = 24`.',
          'Meaning of "X% more than Y" vs "X% of Y": "`120` is `20%` more than `100`", whereas "`120` is `120%` of `100`". Always verify the **base after the word `of` or `than`**.',
          'Percentage Point vs Relative % Change: Rising from `20%` to `25%` is an increase of **5 percentage points**, NOT 5%—the relative percentage increase is `[[25 − 20|20]] × 100% = 25%`.',
          'Split Decomposition for Awkward %: Break `37% of 400` into `(30% + 5% + 2%)`, or `98% of 250` into `100% − 2% = 250 − 5 = 245`.'
        ]
      },
      {
        heading: 'Base Shifting: Price–Consumption & Inverse Proportionality',
        body: 'Whenever expenditure stays constant (`Expenditure = Price × Consumption = constant`), Price and Consumption are **inversely proportional**—meaning a rise of `+R%` does NOT cancel with `−R%`.',
        bullets: [
          'Increase-to-Decrease Offset: If `A` is `R%` **more** than `B`, then `B` is `[[R|100 + R]] × 100%` **less** than `A`. Equivalently, in fraction terms: `+[[1|n]] ⇒ −[[1|n + 1]]` (e.g., `+25% (+1/4) ⇒ −20% (−1/5)`).',
          'Decrease-to-Increase Offset: If `A` is `R%` **less** than `B`, then `B` is `[[R|100 − R]] × 100%` **more** than `A`. Fraction form: `−[[1|n]] ⇒ +[[1|n − 1]]` (e.g., `−20% (−1/5) ⇒ +25% (+1/4)`).',
          'Fixed-Budget Price-Quantity Word Problem: If price drops by `20%` allowing `4 kg` extra for `Tk. 800`, then `20%` of `800 = Tk. 160` buys `4 kg` ⇒ **Reduced (new) price** = `Tk. 40/kg`, and **Original price** = `[[40|0.80]] = Tk. 50/kg`.',
          'Partial Expenditure Adjustment: If price rises `+25%` (`× 5/4`) and a family allows expenditure to rise only `+10%` (`× 11/10`), then new consumption = `[[11/10|5/4]] = [[44|50]] = 88%` → **12% cut**.',
          'Geometric Area Invariance: If rectangle length increases by `+25%`, breadth must decrease by `20%` to keep area unchanged (`Length × Breadth = constant`).',
          'Denominator Always = Original Base: `Percentage Change = [[New − Old|Old]] × 100%`. For "how much less than `A`", `A` goes in the denominator.'
        ]
      },
      {
        heading: 'Successive Percentage Change, Population Growth & Depreciation',
        body: 'Sequential percentage updates—discounts, taxes, inflation, population growth, and machine depreciation—compound multiplicatively rather than adding linearly.',
        bullets: [
          'Two-Step Formula: Net % change after `x%` followed by `y%` is `x + y + [[xy|100]]` (use `+` for increase, `−` for decrease). Order does not matter (commutative).',
          'Equal Up-and-Down Trap: Increasing by `+x%` then decreasing by `−x%` (in either order) ALWAYS yields a net decrease of **`[[x^2|100]]%`**. Example: `+20%` then `−20%` ⇒ `−4%`.',
          'Multiplier Chain for 3+ Steps: Multiply successive factors `(1 ± r_1/100)(1 ± r_2/100)(1 ± r_3/100)`. Example: `+20%, +25%, −10%` ⇒ `1.20 × 1.25 × 0.90 = 1.35` ⇒ `+35%` net.',
          'Population Growth Model: Future population `P_n = P_0 × (1 + [[r|100]])^n`. Past population `n` years ago = `[[P_0|(1 + r/100)^n]]`.',
          'Variable Annual Rates: If a town grows `10%` in year 1, falls `20%` in year 2, and grows `25%` in year 3, final = `P_0 × 1.10 × 0.80 × 1.25 = 1.10 P_0` (`+10%`).',
          'Straight-Line vs Reducing-Balance Depreciation: Bank exams default to **reducing balance** `V_n = P(1 − [[r|100]])^n` unless "straight-line" is explicitly stated.'
        ]
      },
      {
        heading: 'Election & Voter Problems (Total vs Cast vs Valid Votes)',
        body: 'Election word problems are staples of BB AD written papers because setters disguise whether a percentage refers to the **Total Voter List**, **Total Votes Cast**, or **Valid Votes**.',
        bullets: [
          'Three-Tier Voter Funnel: `Total Enrolled Voters → (− Did Not Vote) → Votes Cast → (− Invalid Votes) → Valid Votes → Winner + Loser`. Draw this funnel vertically on every written solution.',
          'Two-Candidate Margin Rule: If the winner secures `w%` of **valid votes**, the loser gets `(100 − w)%`, so the winning margin is **`(2w − 100)%` of valid votes**. Example: `58% vs 42%` ⇒ margin = `16%`.',
          'Fixed Invalid Count Variant: When invalid votes are a flat number (e.g., `120 votes invalid`) rather than a percentage, solve backward from valid votes OR define Total Voters = `100x` and write `(cast − 120)`.',
          'Percentage of Total List vs Valid Votes: If a question says "winner received `48%` of the **total voter list** and beat the opponent by `1,100` votes" while `10%` did not vote, then total cast = `90%`, so opponent got `90% − 48% = 42%` and margin = `6%` of total list!',
          'Un-cast + Invalid Both Present: Multiply remaining percentages sequentially when each applies to the *previous* stage: `Valid = Total × (1 − absent%) × (1 − invalid%)`.',
          'Re-checking Candidate Sum: Always verify that `Winner + Loser = Valid` (and `Valid + Invalid = Cast`, `Cast + Absent = Total`).'
        ]
      },
      {
        heading: 'Tax, Commission, Income–Expenditure–Saving & Marks Problems',
        body: 'Practical finance scenarios—income tax, sales commission, household savings, and exam pass-mark thresholds—combine percentage shifts with linear equations.',
        bullets: [
          'Passing Marks Golden Equation: If Student A scores `a%` and fails by `f` marks, while Student B scores `b%` and exceeds the pass mark by `s` marks, then `(b − a)% of Max Marks = f + s`. Thus `Max Marks = [[100(f + s)|b − a]]`.',
          'Income = Expenditure + Saving: When income and expenditure shift by different percentages, fix initial values cleanly (`Income = 100`, `Expense = 80`, `Saving = 20`) instead of messy fractions.',
          'Net Income & Tax Rate Swap: When `Tax + Net Income = Gross Income` (constant), a `p%` increase in **tax amount** causes an equal absolute decrease in **net income**. Hence `p% × Tax = q% × Net Income` ⇒ `Tax / Net = q / p`!',
          'Commission with Bonus Slab: If a salesman gets `r%` commission up to `T` sales and `(r + b)%` bonus above `T`, treat the total as `(r + b)%` of ALL sales minus the missing `b%` on the base slab `T`.',
          '"Of the Remainder" Spending Trap: Spending `20%` on rent and then `25%` of the **remainder** on food leaves `0.80 × 0.75 = 0.60 = 60%` (NOT `100 − 45 = 55%`).',
          'Error Percentage in Multiplication: If a student multiplies by `[[3|5]]` instead of `[[5|3]]`, use LCM of denominators (`15`) as the test number: correct = `25`, wrong = `9`, error = `[[16|25]] × 100% = 64%`.'
        ]
      },
      {
        heading: '2-Set & 3-Set Pass–Fail Venn Diagram Word Problems',
        body: 'Venn diagrams solve overlapping percentages (passed English / Math, read newspapers, drink tea/coffee) visually and prevent double-counting the intersection.',
        diagram: 'fig-math-venn-prob',
        bullets: [
          '2-Set Inclusion–Exclusion: `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)`. Also `Total = Only A + Only B + Both + Neither`.',
          'Complement Conversion (Pass ↔ Fail): If `x%` failed in Subject A, `y%` failed in Subject B, and `z%` failed in **both**, then `% Failed at least one = x + y − z`, and **`% Passed BOTH = 100 − (x + y − z)`**.',
          'Consistent Basis Rule: Never plug "Passed A" and "Failed Both" directly into the same inclusion-exclusion formula! Convert ALL three regions to the same attribute (either all **Passed** or all **Failed**) first.',
          'Only-A & Only-B Identities: `Only A = n(A) − n(A ∩ B)` and `Only B = n(B) − n(A ∩ B)`. Total "exactly one" = `n(A) + n(B) − 2 n(A ∩ B)`.',
          '3-Set Inclusion–Exclusion: `n(A ∪ B ∪ C) = Σn(A) − Σn(A ∩ B) + n(A ∩ B ∩ C)`. When working from inside out on a 3-circle Venn diagram, fill the **center triple overlap `A ∩ B ∩ C` FIRST**.',
          '"Exact Two" vs "At Least Two" in 3 Sets: Region labels `a, b, c` (only 1), `x, y, z` (exactly 2), `k` (all 3): `Σn(A ∩ B) = (x + y + z) + 3k`, so **exactly two** = `Σn(A ∩ B) − 3k` and **at least two** = `Σn(A ∩ B) − 2k`.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: High-Speed Fraction ↔ Percentage Conversion Ladder',
        headers: ['Fraction', 'Exact %', 'Decimal', 'Useful Multiple', 'Multiple %'],
        rows: [
          ['1/2', '50%', '0.500', '3/2', '150%'],
          ['1/3', '33.33%', '0.333', '2/3', '66.67%'],
          ['1/4', '25%', '0.250', '3/4', '75%'],
          ['1/5', '20%', '0.200', '4/5', '80%'],
          ['1/6', '16.67%', '0.167', '5/6', '83.33%'],
          ['1/7', '14.28%', '0.143', '3/7', '42.86%'],
          ['1/8', '12.5%', '0.125', '3/8', '37.5%'],
          ['1/9', '11.11%', '0.111', '4/9', '44.44%'],
          ['1/11', '9.09%', '0.091', '5/11', '45.45%'],
          ['1/12', '8.33%', '0.083', '5/12', '41.67%']
        ]
      },
      {
        title: 'Table 2.2: Base-Shifting Offset Table (Keeping Expenditure / Area Constant)',
        headers: ['If A Increases by', 'Fraction Increase', 'Cut B by (Fraction)', 'Cut B by (%)', 'If A Drops by', 'Raise B by (%)'],
        rows: [
          ['10%', '+1/10', '−1/11', '9.09%', '−10%', '+11.11%'],
          ['11.11%', '+1/9', '−1/10', '10.00%', '−11.11%', '+12.50%'],
          ['12.5%', '+1/8', '−1/9', '11.11%', '−12.5%', '+14.29%'],
          ['14.29%', '+1/7', '−1/8', '12.50%', '−14.29%', '+16.67%'],
          ['16.67%', '+1/6', '−1/7', '14.29%', '−16.67%', '+20.00%'],
          ['20%', '+1/5', '−1/6', '16.67%', '−20%', '+25.00%'],
          ['25%', '+1/4', '−1/5', '20.00%', '−25%', '+33.33%'],
          ['33.33%', '+1/3', '−1/4', '25.00%', '−33.33%', '+50.00%'],
          ['50%', '+1/2', '−1/3', '33.33%', '−50%', '+100.00%'],
          ['100%', '+1/1', '−1/2', '50.00%', '−60%', '+150.00%']
        ]
      },
      {
        title: 'Table 2.3: 2-Set & 3-Set Venn Diagram Region Formulas',
        headers: ['Region / Quantity', 'Formula', 'Exam Wording Equivalent'],
        rows: [
          ['2-Set Union', 'n(A) + n(B) − n(A ∩ B)', 'Passed at least one subject'],
          ['Only A (2-set)', 'n(A) − n(A ∩ B)', 'Passed A but failed B'],
          ['Only B (2-set)', 'n(B) − n(A ∩ B)', 'Passed B but failed A'],
          ['Exactly one (2-set)', 'n(A) + n(B) − 2n(A ∩ B)', 'Passed only one of the two'],
          ['Neither (2-set)', 'U − n(A ∪ B)', 'Failed both subjects'],
          ['Pass BOTH (from Fail %)', '100% − (F_A + F_B − F_both)', 'Given fail rates, asked pass both'],
          ['3-Set Union', 'Σn(A) − Σn(A ∩ B) + n(A ∩ B ∩ C)', 'Reads at least one of 3 papers'],
          ['Exactly two (3-set)', 'Σn(A ∩ B) − 3n(A ∩ B ∩ C)', 'Likes strictly 2 products'],
          ['At least two (3-set)', 'Σn(A ∩ B) − 2n(A ∩ B ∩ C)', 'Likes 2 or all 3 products']
        ]
      }
    ],
    formulas: [
      {
        name: 'Relative Percentage Change',
        eq: '% Change = [[New − Original|Original]] × 100%',
        note: 'Always divide by the ORIGINAL baseline value (the value after "from" or "than").'
      },
      {
        name: 'Base-Shift Reduction (Price Up R%)',
        eq: 'Consumption Cut % = [[R|100 + R]] × 100%',
        note: 'Keeps total expenditure constant when unit price increases by R%.'
      },
      {
        name: 'Base-Shift Increase (Price Down R%)',
        eq: 'Consumption Rise % = [[R|100 − R]] × 100%',
        note: 'Keeps total expenditure constant when unit price falls by R%.'
      },
      {
        name: 'Successive Two-Step Net % Change',
        eq: 'Net % = x + y + [[xy|100]]',
        note: 'Insert negative signs for decreases; order of x and y does not affect the result.'
      },
      {
        name: 'Equal +x% Then −x% Net Change',
        eq: 'Net % = −[[x^2|100]]%',
        note: 'Always produces a net DECREASE regardless of whether +x% or −x% occurs first.'
      },
      {
        name: 'Compound Population Growth',
        eq: 'P_n = P_0 (1 + [[r|100]])^n',
        note: 'For depreciation or decline, replace + with −; for past population, divide by the factor.'
      },
      {
        name: 'Two-Candidate Election Margin',
        eq: 'Margin % = (2w − 100)%',
        note: 'Where w% is the winner share of valid votes. Valid votes = Margin / (Margin%).'
      },
      {
        name: 'Exam Passing Marks Threshold',
        eq: 'Max Marks = [[100(f + s)|b − a]]',
        note: 'Student A gets a% (fails by f); Student B gets b% (exceeds pass mark by s).'
      },
      {
        name: '2-Set Inclusion–Exclusion Identity',
        eq: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
        note: 'All three terms must describe the SAME attribute (all Pass or all Fail).'
      },
      {
        name: '3-Set Inclusion–Exclusion Identity',
        eq: 'n(A ∪ B ∪ C) = Σn(A) − Σn(A ∩ B) + n(A ∩ B ∩ C)',
        note: 'Σn(A ∩ B) counts pairwise intersections including the central triple region 3 times.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 2.1: Fixed-Budget Price Drop & Original Price',
        problem: 'A `20%` reduction in the price of sugar enables a buyer to purchase `5 kg` more sugar for `Tk. 1,200`. Find (a) the reduced price per kg, and (b) the original price per kg.',
        steps: `Given Data:
• Price reduction = 20% = [[1|5]]
• Total budget = Tk. 1,200
• Extra quantity obtained = 5 kg

Step 1 (Direct money-saved method for reduced price):
Money saved at original price = 20% of Tk. 1,200 = 0.20 × 1,200 = Tk. 240.
This Tk. 240 buys the extra 5 kg at the NEW (reduced) price!
• Reduced price per kg = [[240|5]] = ==Tk. 48/kg==

Step 2 (Recover original price):
Reduced price is 80% (or [[4|5]]) of original price P_0:
0.80 × P_0 = 48 ⇒ P_0 = [[48|0.80]] = ==Tk. 60/kg==

Verification: At Tk. 60/kg, Tk. 1,200 buys 20 kg. At Tk. 48/kg, Tk. 1,200 buys 25 kg. Extra = 5 kg ✓

Answer: Reduced = ==Tk. 48/kg==, Original = ==Tk. 60/kg==`,
        shortcut: 'Remember: `(Price drop % × Total Budget) ÷ Extra Quantity` ALWAYS gives the **NEW (reduced) price** first—never mistake it for the original price!'
      },
      {
        title: 'Example 2.2: Multi-Tier Election Problem (Absent + Invalid Votes)',
        problem: 'In a union election between two candidates, `10%` of the registered voters did not cast their votes, and `10%` of the votes cast were declared invalid. The winner secured `54%` of the valid votes and won by a majority of `1,620` votes. Find the total number of registered voters.',
        steps: `Given Data:
• Did not vote = 10% ⇒ Cast = 90% of Total
• Invalid = 10% of cast ⇒ Valid = 90% of cast
• Winner = 54% of valid ⇒ Loser = 46% of valid
• Margin = 1,620 votes

Step 1 (Express valid votes as a fraction of Total Voters T):
Valid votes = T × 0.90 × 0.90 = 0.81 T

Step 2 (Set up winning margin equation):
Margin % of valid votes = 54% − 46% = 8% = 0.08
0.08 × (0.81 T) = 1,620
0.0648 T = 1,620
T = [[1,620|0.0648]] = [[1,620 × 10,000|648]] = [[16,200,000|648]] = ==25,000==

Verification: Cast = 22,500; Valid = 20,250; Winner = 10,935; Loser = 9,315; Margin = 10,935 − 9,315 = 1,620 ✓

Answer: Total registered voters = ==25,000==`,
        shortcut: 'Chain multipliers directly: `T × 0.90 × 0.90 × (0.54 − 0.46) = 1,620` solves any percentage-based election funnel in a single line!'
      },
      {
        title: 'Example 2.3: Income–Expenditure–Saving Shift',
        problem: 'A banker spends `75%` of his monthly income. His income increases by `20%`, and he increases his expenditure by `10%`. By what percentage do his monthly savings increase?',
        steps: `Given Data:
• Initial Expense = 75% of Income ⇒ Saving = 25% of Income
• Income change = +20%, Expense change = +10%

Step 1 (Assume clean base Income = 100):
• Old Income = 100, Old Expense = 75, Old Saving = 25

Step 2 (Compute new figures):
• New Income = 100 × 1.20 = 120
• New Expense = 75 × 1.10 = 82.5
• New Saving = 120 − 82.5 = 37.5

Step 3 (Compute % increase in saving):
% Increase = [[37.5 − 25|25]] × 100% = [[12.5|25]] × 100% = ==50%==

Answer: Savings increase by ==50%==`,
        shortcut: 'Ratio shortcut (Income : Exp : Sav = 4 : 3 : 1): `4(+20%) = 3(+10%) + 1(s%)` ⇒ `80 = 30 + s` ⇒ `s = 50%` mentally!'
      },
      {
        title: 'Example 2.4: Income Tax Rate & Net Income Swap',
        problem: 'If the income tax rate is increased by `19%`, a man’s net income decreases by `6%`. Find the original rate of income tax.',
        steps: `Given Data:
• Gross Income G = Tax + Net Income (constant)
• ΔTax = +19% of Tax
• ΔNet = −6% of Net Income

Step 1 (Equate absolute magnitudes since Gross is fixed):
19% × Tax = 6% × Net Income
[[Tax|Net Income]] = [[6|19]]

Step 2 (Compute tax rate on Gross Income):
Gross Income parts = 6 + 19 = 25
Tax Rate = [[6|25]] × 100% = ==24%==

Verification: Gross = 100, Tax = 24, Net = 76. If Tax rises 19%, ΔTax = +4.56, so Net falls by 4.56/76 = 6% ✓

Answer: Original income tax rate = ==24%==`,
        shortcut: 'Direct formula when tax rises `p%` and net income drops `q%`: **`Tax Rate = [[q|p + q]] × 100%`** = `[[6|19 + 6]] × 100% = 24%`!'
      },
      {
        title: 'Example 2.5: 2-Set Pass–Fail Venn Word Problem',
        problem: 'In a bank recruitment test, `65%` of candidates passed in Quantitative Aptitude, `58%` passed in English, and `20%` failed in BOTH subjects. If `344` candidates passed in both subjects, how many candidates appeared in total?',
        steps: `Given Data:
• Passed Quant = 65% ⇒ Failed Quant = 35%
• Passed English = 58% ⇒ Failed English = 42%
• Failed BOTH = 20%
• Count who passed BOTH = 344

Step 1 (Convert everything to a consistent FAIL basis):
• Failed at least one = F_Q + F_E − F_both
• = 35% + 42% − 20% = 57%

Step 2 (Find % who passed BOTH):
• Passed BOTH = 100% − 57% = 43%

Step 3 (Solve for Total Candidates T):
43% of T = 344
T = [[344 × 100|43]] = 8 × 100 = ==800==

Verification (Pass basis): n(Q ∪ E) = 100% − 20% = 80%. Passed both = 65 + 58 − 80 = 43% ✓

Answer: Total candidates = ==800==`,
        shortcut: 'Instant check: `Passed Both % = P_1 + P_2 + F_both − 100%` = `65 + 58 + 20 − 100 = 43%`!'
      }
    ],
    setterTraps: [
      'Trap 1 (+20% Followed by −20% Equals 0%? — NO!): Base shifts upward after +20%, so −20% hits a larger number; net change is ALWAYS −(20²/100)% = −4%.',
      'Trap 2 ("Of the Remainder" vs "Of Total"): Spending 20% on rent and 30% of the REMAINDER on food leaves 0.80 × 0.70 = 56%, NOT 50%!',
      'Trap 3 (Mixing Pass % and Fail % in Venn): Never plug Passed A, Passed B, and Failed Both directly as n(A) + n(B) − n(A ∩ B). Convert all three to the same basis first.',
      'Trap 4 (Election Base Ambiguity): Check carefully whether the winner share is "% of Total Voters", "% of Votes Cast", or "% of Valid Votes"—these produce completely different margins.',
      'Trap 5 (Percentage Point vs % Change): A bank interest rate jumping from 8% to 10% increases by 2 percentage points, which is a 25% relative increase (NOT 2%).',
      'Trap 6 (New Price vs Original Price): In price-drop extra-quantity problems, `(Drop% × Budget) / Extra Qty` gives the NEW (reduced) price; divide by (1 − Drop%) to get the original price.'
    ],
    uncommonFramework: `Uncommon Percentage / Election / Venn Attack Framework (BB AD / BIBM Written):
1. Anchor the Base (100 or T): Explicitly state what 100% represents at every line (Total Voters, Cast Votes, Valid Votes, Gross Income, or Original Price).
2. Chain Successive Multipliers: Use (1 ± r/100) sequentially whenever percentages apply "of the remainder" or "year over year"—avoid additive shortcuts.
3. Align Venn Attributes: Convert all sets to either strictly PASS or strictly FAIL before applying Inclusion–Exclusion, and draw labeled circles for 10-mark written clarity.
4. Separate Fixed Counts from Percentages: In elections with fixed invalid votes (e.g., 250 invalid), define Total = T and solve one clean linear equation.
5. Verify with Back-Substitution: Plug the final answer back into the problem text to confirm every margin, count, and remainder matches exactly.`,
    mcqs: [
      {
        q: 'What is 37.5% of 480 plus 62.5% of 320?',
        options: ['340', '360', '380', '400'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Use fractions: 37.5% = 3/8 and 62.5% = 5/8. (3/8 × 480) + (5/8 × 320) = 180 + 200 = ==380==.'
      },
      {
        q: 'If A is 25% more than B, by what percentage is B less than A?',
        options: ['16.67%', '20%', '22.5%', '25%'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Base-shifting formula: [[25|100 + 25]] × 100% = [[25|125]] × 100% = ==20%==.'
      },
      {
        q: 'The price of cooking oil increases by 20%. By what percentage must a household reduce its consumption so that total expenditure on oil remains unchanged?',
        options: ['14.28%', '16.67%', '18.50%', '20%'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Cut % = [[20|120]] × 100% = [[1|6]] × 100% = ==16.67%==.'
      },
      {
        q: 'A shopkeeper increases the price of an article by 30% and later reduces it by 30%. What is the overall percentage change?',
        options: ['No change (0%)', '6% decrease', '9% decrease', '9% increase'],
        ans: 2,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'Equal +x% then −x% always yields a net loss of [[x^2|100]]% = [[30^2|100]]% = ==9% decrease==.'
      },
      {
        q: 'If the length of a rectangle increases by 20% and its breadth decreases by 10%, what is the percentage change in its area?',
        options: ['+8%', '+10%', '+12%', '−8%'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Successive formula: +20 − 10 + [[20 × (−10)|100]] = 10 − 2 = ==+8%==.'
      },
      {
        q: 'A machine worth Tk. 50,000 depreciates at 10% per annum (reducing balance). What will be its value after 2 years?',
        options: ['Tk. 40,000', 'Tk. 40,500', 'Tk. 41,000', 'Tk. 42,500'],
        ans: 1,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'V_2 = 50,000 × (1 − 0.10)^2 = 50,000 × 0.81 = ==Tk. 40,500==.'
      },
      {
        q: 'The population of a town increases by 10% in the first year and 20% in the second year. If the present population is 20,000, what will it be after 2 years?',
        options: ['24,000', '25,800', '26,000', '26,400'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'P_2 = 20,000 × 1.10 × 1.20 = 20,000 × 1.32 = ==26,400==.'
      },
      {
        q: 'A price drop of 25% enables a customer to buy 2 kg more rice for Tk. 240. What is the ORIGINAL price per kg?',
        options: ['Tk. 30', 'Tk. 36', 'Tk. 40', 'Tk. 45'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '25% of 240 = Tk. 60 buys 2 kg ⇒ New price = Tk. 30/kg (75% of original). Original price = [[30|0.75]] = ==Tk. 40==.'
      },
      {
        q: 'In an exam, a candidate scores 30% and fails by 40 marks, while another candidate scores 45% and gets 20 marks more than the passing mark. What are the maximum marks?',
        options: ['300', '350', '400', '450'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Max Marks = [[100(f + s)|b − a]] = [[100(40 + 20)|45 − 30]] = [[6,000|15]] = ==400==.'
      },
      {
        q: 'Using the data in an exam where 30% fails by 40 and 45% passes by 20 (Max = 400), what is the passing percentage?',
        options: ['35%', '38%', '40%', '42%'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Pass marks = 30% of 400 + 40 = 120 + 40 = 160. Passing % = [[160|400]] × 100% = ==40%==.'
      },
      {
        q: 'In a two-candidate election where all votes are valid, the winner receives 56% of votes and wins by 1,440 votes. How many total votes were cast?',
        options: ['10,000', '11,200', '12,000', '14,400'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Margin = 56% − 44% = 12%. Thus 12% of Total = 1,440 ⇒ Total = [[1,440 × 100|12]] = ==12,000==.'
      },
      {
        q: 'A man spends 20% of his income on rent, 25% of the REMAINDER on food, and 20% of the remaining on transport. What percentage of his income is left?',
        options: ['35%', '42%', '45%', '48%'],
        ans: 3,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Multiply remaining fractions: 0.80 × 0.75 × 0.80 = 0.60 × 0.80 = 0.48 = ==48%==.'
      },
      {
        q: 'A student multiplied a number by 3/5 instead of 5/3. What is the percentage error in the calculation?',
        options: ['36%', '48%', '56%', '64%'],
        ans: 3,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'Pick test number = LCM(5, 3) = 15. True result = 25; wrong result = 9. Error % = [[25 − 9|25]] × 100% = [[16|25]] × 100% = ==64%==.'
      },
      {
        q: 'A salesman receives 9% commission on total sales plus a bonus of 1% on sales exceeding Tk. 20,000. If his total earnings are Tk. 6,800, what were his total sales?',
        options: ['Tk. 65,000', 'Tk. 68,000', 'Tk. 70,000', 'Tk. 72,000'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Give 1% extra bonus on the first Tk. 20,000 (= Tk. 200). Then flat 10% on total sales = 6,800 + 200 = Tk. 7,000 ⇒ Total Sales = ==Tk. 70,000==.'
      },
      {
        q: 'If income tax rises by 17%, net income falls by 3%. What is the original income tax rate?',
        options: ['12%', '15%', '17%', '20%'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Tax / Net = 3 / 17 ⇒ Tax Rate = [[3|17 + 3]] × 100% = [[3|20]] × 100% = ==15%==.'
      },
      {
        q: 'In an exam, 70% passed in English, 65% passed in Math, and 15% failed in both. What percentage passed in BOTH subjects?',
        options: ['45%', '50%', '55%', '60%'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Passed at least one = 100% − 15% = 85%. Passed both = 70% + 65% − 85% = ==50%==.'
      },
      {
        q: 'In a class of 120 students, 70 study Economics, 60 study Finance, and 25 study BOTH. How many study NEITHER subject?',
        options: ['10', '15', '20', '25'],
        ans: 1,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'n(E ∪ F) = 70 + 60 − 25 = 105. Neither = 120 − 105 = ==15==.'
      },
      {
        q: 'If 60% of a number is added to 80, the result is the number itself. What is the number?',
        options: ['160', '180', '200', '240'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: '40% of x = 80 ⇒ x = [[80 × 100|40]] = ==200==.'
      },
      {
        q: 'If the side of a square increases by 20%, what is the percentage increase in its area?',
        options: ['20%', '40%', '44%', '48%'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Area ~ side^2: 20 + 20 + [[20 × 20|100]] = 40 + 4 = ==44%==.'
      },
      {
        q: 'The value of a car drops from Tk. 1,600,000 to Tk. 1,296,000 in 2 years under reducing-balance depreciation. What is the annual depreciation rate?',
        options: ['8%', '10%', '12%', '15%'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '(1 − r/100)^2 = [[1,296,000|1,600,000]] = [[81|100]] ⇒ 1 − r/100 = [[9|10]] ⇒ r = ==10%==.'
      }
    ],
    written: [
      {
        q: 'In a municipal election between two candidates, 20% of the registered voters did not cast their votes, and 600 of the cast votes were declared invalid. The winning candidate received 60% of the valid votes and defeated the rival by 1,200 votes. Find (a) the total valid votes, (b) total votes cast, and (c) the total number of registered voters.',
        marks: 10,
        framework: '1. Find valid votes from margin (60% − 40% = 20%) | 2. Add 600 invalid votes to get cast votes | 3. Divide by 0.80 to recover total registered voters.',
        modelAnswer: `Given Data:
• Non-voters = 20% ⇒ Votes cast = 80% of Total (T)
• Invalid votes = 600 (fixed count)
• Winner share = 60% of valid votes ⇒ Loser share = 40%
• Winning margin = 1,200 votes

Step 1 (Total valid votes V):
Margin % of valid votes = 60% − 40% = 20%
0.20 × V = 1,200
V = [[1,200|0.20]] = ==6,000 valid votes==

Step 2 (Total votes cast C):
C = Valid + Invalid = 6,000 + 600 = ==6,600 votes cast==

Step 3 (Total registered voters T):
0.80 × T = 6,600
T = [[6,600|0.80]] = ==8,250 registered voters==

Verification: Non-voters = 1,650; Cast = 6,600; Valid = 6,000; Winner = 3,600; Loser = 2,400; Margin = 1,200 ✓

Answer: (a) ==6,000==; (b) ==6,600==; (c) ==8,250==`
      },
      {
        q: 'A survey of 200 bank customers found that 110 use Internet Banking (I), 90 use Mobile Banking (M), and 80 use ATM Cards (A). Further, 40 use both I and M, 35 use both M and A, 30 use both I and A, and 20 use all three services. Find how many customers use (a) at least one service, (b) none of the three, (c) strictly ONE service, and (d) strictly TWO services.',
        marks: 10,
        framework: '1. Apply 3-set inclusion-exclusion | 2. Fill Venn diagram from center (20) outward | 3. Sum disjoint single-only and double-only regions.',
        modelAnswer: `Given Data:
• U = 200; n(I) = 110, n(M) = 90, n(A) = 80
• n(I ∩ M) = 40, n(M ∩ A) = 35, n(I ∩ A) = 30
• n(I ∩ M ∩ A) = 20

Step 1 (Fill disjoint regions from inside out):
• All three = 20
• Only (I and M) = 40 − 20 = 20
• Only (M and A) = 35 − 20 = 15
• Only (I and A) = 30 − 20 = 10
• Only I = 110 − (20 + 10 + 20) = 60
• Only M = 90 − (20 + 15 + 20) = 35
• Only A = 80 − (10 + 15 + 20) = 35

Step 2 (Answer each part):
(a) At least one = 110 + 90 + 80 − (40 + 35 + 30) + 20 = 280 − 105 + 20 = ==195==
(b) None of the three = 200 − 195 = ==5==
(c) Strictly ONE = 60 + 35 + 35 = ==130==
(d) Strictly TWO = 20 + 15 + 10 = ==45==

Check: 130 + 45 + 20 + 5 = 200 ✓

Answer: (a) ==195==; (b) ==5==; (c) ==130==; (d) ==45==`
      },
      {
        q: 'Mr. Karim spends 20% of his monthly salary on house rent, 25% of the remaining on groceries, and 30% of what is left thereafter on children’s education. If he deposits the remaining Tk. 16,800 in a bank savings account, find his monthly salary and exact expenditure under each heading.',
        marks: 10,
        framework: '1. Chain remaining multipliers (0.80 × 0.75 × 0.70) | 2. Equate final fraction to Tk. 16,800 | 3. Compute each absolute heading and verify sum.',
        modelAnswer: `Given Data:
• Rent = 20% of total (80% remains)
• Groceries = 25% of remainder (75% remains)
• Education = 30% of new remainder (70% remains)
• Final Savings = Tk. 16,800

Step 1 (Compute fraction saved):
Fraction remaining = 0.80 × 0.75 × 0.70 = 0.60 × 0.70 = 0.42 (42%)

Step 2 (Find monthly salary S):
0.42 × S = 16,800
S = [[16,800|0.42]] = ==Tk. 40,000==

Step 3 (Breakdown of monthly salary):
• House Rent = 20% of 40,000 = ==Tk. 8,000== (Remaining: Tk. 32,000)
• Groceries = 25% of 32,000 = ==Tk. 8,000== (Remaining: Tk. 24,000)
• Education = 30% of 24,000 = ==Tk. 7,200== (Remaining: Tk. 16,800)

Check: 8,000 + 8,000 + 7,200 + 16,800 = Tk. 40,000 ✓

Answer: Salary = ==Tk. 40,000== (Rent Tk. 8,000, Groceries Tk. 8,000, Education Tk. 7,200)`
      },
      {
        q: 'When the price of wheat rises by 25%, a family raises its monthly wheat budget by only 10%. (a) By what percentage must the family cut its monthly wheat consumption? (b) If the original monthly consumption was 40 kg at Tk. 50/kg, calculate the new consumption, new price, and new total expenditure.',
        marks: 10,
        framework: '1. Relate Expenditure = Price × Consumption with multipliers | 2. Find % reduction in consumption | 3. Compute exact kg and Tk. figures.',
        modelAnswer: `Given Data:
• New Price = 1.25 × Old Price
• New Expenditure = 1.10 × Old Expenditure
• Original: Q_0 = 40 kg, P_0 = Tk. 50/kg ⇒ E_0 = Tk. 2,000

Step 1 (Percentage change in consumption):
New Consumption / Old Consumption = [[1.10|1.25]] = [[110|125]] = [[22|25]] = 0.88 (88%)
• Required reduction = 100% − 88% = ==12% cut==

Step 2 (Exact new quantities):
• New Price = 50 × 1.25 = ==Tk. 62.50/kg==
• New Consumption = 40 × 0.88 = ==35.2 kg==
• New Expenditure = 2,000 × 1.10 = ==Tk. 2,200==

Verification: 35.2 kg × Tk. 62.50/kg = Tk. 2,200 ✓

Answer: (a) ==12% cut==; (b) ==35.2 kg at Tk. 62.50/kg (Total Tk. 2,200)==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: Profit, Loss, Discount, Markup, Dishonest Dealer & Partial Sales
  // =========================================================================
  {
    id: 'bm-ch3-profit-loss-discount-dealer',
    title: 'Chapter 3: Profit & Loss, Marked Price, Discounts, Dishonest Dealers & Equal SP Trap',
    textbook: 'R.S. Aggarwal • Manhattan GMAT • BB AD/AP, Combined Bank SO, MTO & IBA DU',
    basicsBn: 'লাভ-ক্ষতি ও ছাড় (Profit, Loss & Discount) প্রতিটি ব্যাংক ও IBA পরীক্ষায় সবচেয়ে নিশ্চিত নম্বরের অধ্যায়। এই অধ্যায়ে CP–MP–SP Golden Chain (`CP/MP = (100 − D)/(100 + P)`), Successive Discounts ও Equivalent Single Discount, Buy-X-Get-Y-Free কার্যকর ছাড়, Dishonest Dealer / False Weight সমস্যা, Equal Selling Price Trap (`x²/100 %` ক্ষতি), আংশিক বিক্রয় (Partial Sales) এবং Cost-Price Shift সমীকরণ সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'The CP–MP–SP Golden Chain & Profit/Loss Fundamentals',
        body: 'Every Profit, Loss, and Discount question operates on three price anchors: **Cost Price (CP)**, **Marked / List Price (MP)**, and **Selling Price (SP)**. Confusing which anchor serves as the 100% denominator is the single most common exam error.',
        diagram: 'fig-math-profit-discount',
        bullets: [
          'Profit & Loss Always on CP (Default): `Profit = SP − CP`, `Loss = CP − SP`, `Profit % = [[SP − CP|CP]] × 100%`, `Loss % = [[CP − SP|CP]] × 100%`. (Include transport/repair overheads inside effective **CP**.)',
          'Markup Always on CP: `MP = CP × (1 + [[M|100]])`. Markup is the seller’s upward adjustment from purchase cost to tag price.',
          'Discount Always on MP: `Discount = MP − SP`, `Discount % = [[MP − SP|MP]] × 100%`. Thus `SP = MP × (1 − [[D|100]])`.',
          'The Golden CP/MP Ratio: Equating `SP = CP(100 + P)/100 = MP(100 − D)/100` directly yields **`[[CP|MP]] = [[100 − D|100 + P]]`**. (For a loss of `L%`, replace `+ P` with `− L`.)',
          'Profit % on SP vs Profit % on CP: If a seller earns `20%` profit **calculated on SP**, write `SP = 100`, `Profit = 20`, `CP = 80` ⇒ actual profit on CP = `[[20|80]] × 100% = 25%`.',
          'Linking Markup, Discount & Profit via Successive %: Net profit `P% = M − D − [[M × D|100]]`. Example: mark up `+40%`, allow `−20%` discount ⇒ `P = 40 − 20 − 8 = +12%`.'
        ]
      },
      {
        heading: 'Successive Discounts & "Buy X, Get Y Free" Effective Discounts',
        body: 'Retail promotions stack multiple discounts or bundle free units. Adding two discounts like `20% + 10% = 30%` is ALWAYS wrong because the second discount applies to the *reduced* tag price.',
        bullets: [
          'Equivalent Single Discount (2 steps): `D_eq = d_1 + d_2 − [[d_1 × d_2|100]]`. Example: `20%` and `10%` successive discounts equal `20 + 10 − 2 = 28%` (buyer pays `0.80 × 0.90 = 0.72`).',
          'Three or More Successive Discounts: Chain remaining factors directly: `D_eq = 1 − (1 − d_1/100)(1 − d_2/100)(1 − d_3/100)`. Order of discounts **never changes** the final price.',
          'Comparing Discount Offers (Customer vs Seller): For the **same sum** of discount percentages (e.g., `30% + 10%` vs `20% + 20%`), the pair with the **largest difference** (i.e., largest single discount) gives the **highest** effective discount (better for customer)!',
          '"Buy X, Get Y Free" Formula: Total items handed over = `X + Y`; items given free = `Y`. Effective discount = **`[[Y|X + Y]] × 100%`**. Example: "Buy 3, Get 1 Free" = `[[1|4]] × 100% = 25%` off.',
          'Combined Free-Items + Cash Discount: For "Buy 4, Get 1 Free, plus an extra `10%` off", chain multipliers: paid fraction = `[[4|5]] × 0.90 = 0.72` ⇒ effective discount = **`28%`**.',
          'Cashback / Flat Coupon on MP: Subtract the flat coupon AFTER applying percentage discounts unless the question specifies "before discount".'
        ]
      },
      {
        heading: 'CP of M Articles = SP of N Articles & Quantity-Based Tricks',
        body: 'When money is fixed and item quantities change—such as "CP of 20 pens equals SP of 16 pens" or "bought 6 lemons for Tk. 10, sold 4 for Tk. 10"—converting to a **per-unit price** or **LCM quantity** guarantees 100% accuracy.',
        bullets: [
          'Classic Ratio Formula: If `CP of M articles = SP of N articles`, then `[[SP|CP]] = [[M|N]]`, so **`Profit/Loss % = [[M − N|N]] × 100%`** (profit if `M > N`, loss if `M < N`).',
          'Two-Rate Buy/Sell (LCM Quantity Method): Bought `a` items for `Tk. p`, sold `b` items for `Tk. q`. Cross-multiply or equalize quantity to `LCM(a, b)`: `CP = b × p`, `SP = a × q` ⇒ `P/L % = [[aq − bp|bp]] × 100%`.',
          'Fixed-Count Profit Expression: "By selling `33 m` of cloth, a trader gains the **SP of `11 m`**." Write `Gain = SP(33) − CP(33) = SP(11)` ⇒ `SP(22) = CP(33)` ⇒ `Profit % = [[11|22]] × 100% = 50%` (NOT `11/33`!).',
          'Gain/Loss Measured in CP Instead: "By selling `33 m`, gains the **CP of `11 m`**." Here denominator IS `33`: `Profit % = [[11|33]] × 100% = 33.33%`.',
          'Target Profit Count Problem: "By selling `12` oranges for `Tk. 60`, a vendor loses `25%`. How many for `Tk. 100` to gain `25%`?" Keep money ratio and profit ratio aligned: `[[SP_1|Qty_1 × (1−L)]] = [[SP_2|Qty_2 × (1+P)]]`.',
          'Zero-Confusion Check: Always verify whether the question quotes gain/loss as a fraction of **SP** or **CP** before choosing the denominator.'
        ]
      },
      {
        heading: 'Dishonest Dealer & False Weight Multipliers',
        body: 'Dishonest shopkeeper problems are favorites in BB AD and IBA tests. Treat **every trick as a `(SP / CP)` multiplier**—and remember that giving less weight multiplies the seller’s effective gain factor.',
        bullets: [
          'Core False Weight Formula: Suppose a dealer sells at cost price but uses a false weight `W_false` instead of `W_true`. Then money received is for `W_true`, cost incurred is only for `W_false`: **`Gain % = [[W_true − W_false|W_false]] × 100%`**.',
          'Example (900 g for 1 kg): `Gain % = [[1000 − 900|900]] × 100% = 11.11%` (NEVER `10%`!). Always divide by the **actual weight delivered (`W_false`)**.',
          'Cheating While Both Buying & Selling: If a dealer takes `a%` extra while **buying** (pays for 1000 g, receives `1000 + 10a` g) and gives `b%` less while **selling** (claims 1000 g, delivers `1000 − 10b` g), multiply the factors: **`[[SP|CP]] = [[100 + a|100 − b]]`**.',
          'Combining Markup / Loss with False Weight: Claimed `20%` profit (`× 1.20`) AND uses `800 g` for `1000 g` (`× 1000/800 = 1.25`): Net factor = `1.20 × 1.25 = 1.50` ⇒ **`+50%` profit!**',
          'Fake "At Loss" Salesman: Claims to sell at `10%` loss (`× 0.90`) while giving `20%` less weight (`× 100/80 = 1.25`): Net factor = `0.90 × 1.25 = 1.125` ⇒ actually **gains `+12.5%`!**',
          'Adulteration with Free Water: Adding `25%` free water to pure milk (sold at CP) yields `Gain % = 25%`. If mixed milk is sold at `p%` markup, multiply `(1 + water/milk) × (1 + p/100)`.'
        ]
      },
      {
        heading: 'Equal Selling Price Trap vs Equal Cost Price Case',
        body: 'Comparing two articles bought or sold together requires instant identification of whether **CPs are equal** or **SPs are equal**—the outcome reverses completely.',
        bullets: [
          'Equal CP, One `+x%`, One `−x%`: Total profit = `0`, total loss = `0` ⇒ **NO PROFIT, NO LOSS (`0%`)**. Example: buy 2 shirts at `Tk. 1,000` each; sell at `+20%` and `−20%` ⇒ SPs `1,200 + 800 = 2,000 = CP`.',
          'Equal SP, One `+x%`, One `−x%`: **ALWAYS a net LOSS of `[[x^2|100]]%`!** Example: sell 2 watches at `Tk. 1,200` each, one at `+20%` (`CP = 1,000`) and one at `−20%` (`CP = 1,500`). Total `CP = 2,500`, Total `SP = 2,400`, Loss = `Tk. 100` (`4%`).',
          'Absolute Loss Shortcut for Equal SP: If each item sells at `SP` (so Total `SP = 2 × SP`), then **`Absolute Loss = [[2 × SP|(100/x)^2 − 1]]`**. For `x = 20%`, `(100/20)^2 − 1 = 24`, so Loss = `2,400 / 24 = Tk. 100`.',
          'General Unequal `x%` Profit and `y%` Loss at Equal SP: Net % = `[[100(x − y) − 2xy|200 + x − y]]`. Positive result = net profit; negative = net loss.',
          'Ratio of Total SP to Total CP: Note that Equal-SP `+x% / −x%` is mathematically identical to successive `+x%` followed by `−x%` on total capital.',
          'Word-Problem Sanity Check: Whenever total SP is given and percentages are equal opposite, **eliminate "no profit, no loss"** immediately!'
        ]
      },
      {
        heading: 'Partial Sales, Weighted Average Profit & Cost-Price Shift Problems',
        body: 'High-mark BB AD written questions split inventory into fractional lots sold at different margins, or hypothesize simultaneous shifts in both CP and SP.',
        bullets: [
          'Weighted Average Profit %: If fractions `f_1, f_2, f_3` (summing to `1`) of stock sell at profit/loss rates `p_1, p_2, p_3`, overall profit % = **`f_1 p_1 + f_2 p_2 + f_3 p_3`** (use negative sign for loss).',
          'Solving Missing Lot Margin: Total stock `1`, sell `[[1|3]]` at `15%` profit and `[[1|4]]` at `20%` profit. To earn `18%` overall, remaining `[[5|12]]` must satisfy `[[1|3]](15) + [[1|4]](20) + [[5|12]]p = 18` ⇒ `p = 19.2%`.',
          'Two-Equation SP Difference Method: "Sold at `12%` profit; had it been sold for `Tk. 90` more, profit would be `18%`." Difference `(18% − 12%) = 6%` of CP = `Tk. 90` ⇒ `CP = Tk. 1,500`.',
          'CP & SP Simultaneous Shift: "Bought at `10%` less and sold for `Tk. 50` less, gains `20%` instead of `10%`." Set `CP_1 = 100x`, `SP_1 = 110x`, `CP_2 = 90x`, `SP_2 = 90x × 1.20 = 108x`. Difference `110x − 108x = 2x = 50` ⇒ `x = 25` ⇒ `CP_1 = Tk. 2,500`.',
          'Spoiled / Unsold Stock Adjustment: If `20%` of perishable goods spoil, effective CP per surviving good rises by `[[100|80]] = 1.25×` (`+25%`). Recover target overall profit on the **original total investment**, not just surviving goods.',
          'Break-Even Check: Always compute `Total Revenue = Sum of (Qty_i × SP_i)` and subtract `Total Cost` (including damaged stock) to verify written answers.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Profit, Loss, Markup & Discount Anchor Rules',
        headers: ['Term', 'Base (100%)', 'Core Formula', 'Common Exam Mistake'],
        rows: [
          ['Profit %', 'Cost Price (CP)', '(SP − CP) / CP × 100%', 'Dividing by SP instead of CP'],
          ['Loss %', 'Cost Price (CP)', '(CP − SP) / CP × 100%', 'Omitting repair/freight in CP'],
          ['Markup %', 'Cost Price (CP)', '(MP − CP) / CP × 100%', 'Applying discount to CP'],
          ['Discount %', 'Marked Price (MP)', '(MP − SP) / MP × 100%', 'Adding successive discounts'],
          ['Golden Ratio', 'CP vs MP', 'CP / MP = (100 − D) / (100 + P)', 'Swapping numerator & denominator'],
          ['Profit % on SP', 'Selling Price (SP)', 'Real P% = p / (100 − p) × 100%', 'Treating SP-profit as CP-profit'],
          ['Buy X, Get Y Free', 'Total (X + Y)', 'Y / (X + Y) × 100%', 'Using Y / X instead of Y / (X + Y)'],
          ['False Weight', 'Actual weight W_false', '(W_true − W_false) / W_false × 100%', 'Dividing by W_true (1000 g)'],
          ['Equal SP (±x%)', 'Total CP', 'Always Loss = (x^2 / 100)%', 'Choosing "No profit, no loss"']
        ]
      },
      {
        title: 'Table 3.2: Equivalent Single Discount for Common Successive Pairs',
        headers: ['Discount 1 (d_1)', 'Discount 2 (d_2)', 'Remaining Multiplier', 'Equivalent Single Discount', 'Naive Sum (Wrong!)'],
        rows: [
          ['10%', '10%', '0.90 × 0.90 = 0.810', '19.0%', '20%'],
          ['20%', '10%', '0.80 × 0.90 = 0.720', '28.0%', '30%'],
          ['20%', '15%', '0.80 × 0.85 = 0.680', '32.0%', '35%'],
          ['20%', '20%', '0.80 × 0.80 = 0.640', '36.0%', '40%'],
          ['25%', '20%', '0.75 × 0.80 = 0.600', '40.0%', '45%'],
          ['30%', '10%', '0.70 × 0.90 = 0.630', '37.0%', '40%'],
          ['30%', '20%', '0.70 × 0.80 = 0.560', '44.0%', '50%'],
          ['40%', '10%', '0.60 × 0.90 = 0.540', '46.0%', '50%'],
          ['50%', '50%', '0.50 × 0.50 = 0.250', '75.0%', '100%']
        ]
      },
      {
        title: 'Table 3.3: Dishonest Dealer Multiplier Reference',
        headers: ['Dealer Action', 'SP / CP Multiplier', 'Net Profit / Loss %', 'Interpretation'],
        rows: [
          ['Uses 900 g for 1 kg at CP', '1000 / 900 = 1.1111', '+11.11% profit', 'Exact gain is 1/9'],
          ['Uses 800 g for 1 kg at CP', '1000 / 800 = 1.2500', '+25.00% profit', 'Exact gain is 1/4'],
          ['Uses 750 g for 1 kg at CP', '1000 / 750 = 1.3333', '+33.33% profit', 'Exact gain is 1/3'],
          ['+10% buying & −10% selling wt', '110 / 90 = 1.2222', '+22.22% profit', 'NOT 20% (denominator 90)'],
          ['+20% markup & 800 g / 1 kg', '1.20 × 1.25 = 1.5000', '+50.00% profit', 'Multiply factors sequentially'],
          ['−10% claimed loss & 800 g / 1 kg', '0.90 × 1.25 = 1.1250', '+12.50% profit', 'Still profits despite discount'],
          ['−20% claimed loss & 900 g / 1 kg', '0.80 × 1.1111 = 0.8889', '−11.11% loss', 'False weight fails to recover loss'],
          ['Adds 20% free water at CP', '1.20 / 1.00 = 1.2000', '+20.00% profit', 'Direct free-volume boost']
        ]
      }
    ],
    formulas: [
      {
        name: 'Golden CP-to-MP Ratio',
        eq: '[[CP|MP]] = [[100 − D|100 + P]]',
        note: 'Connects Discount D% (on MP) and Profit P% (on CP) in one step. For loss L%, use (100 − L).'
      },
      {
        name: 'Markup–Discount–Profit Chain',
        eq: 'P = M − D − [[M × D|100]]',
        note: 'M = markup % on CP, D = discount % on MP, P = resulting net profit % on CP.'
      },
      {
        name: 'Equivalent Single Discount (2 Successive)',
        eq: 'D_eq = d_1 + d_2 − [[d_1 × d_2|100]]',
        note: 'Always strictly smaller than the naive sum d_1 + d_2.'
      },
      {
        name: 'Buy X, Get Y Free Effective Discount',
        eq: 'D_eff = [[Y|X + Y]] × 100%',
        note: 'Denominator is TOTAL items taken home (paid + free).'
      },
      {
        name: 'Article-Count Equivalence (CP of M = SP of N)',
        eq: 'Profit/Loss % = [[M − N|N]] × 100%',
        note: 'Positive = profit (M > N); negative = loss (M < N).'
      },
      {
        name: 'False Weight Profit Formula',
        eq: 'Gain % = [[W_true − W_false|W_false]] × 100%',
        note: 'Always divide by the true weight ACTUALLY handed over to the customer.'
      },
      {
        name: 'Combined Buying & Selling Cheat Factor',
        eq: '[[SP|CP]] = [[100 + a|100 − b]] × (1 ± [[p|100]])',
        note: 'a% extra taken while buying, b% less given while selling, ±p% declared markup/loss.'
      },
      {
        name: 'Equal SP Trap (+x% Profit, −x% Loss)',
        eq: 'Net Loss % = [[x^2|100]]%',
        note: 'Holds ONLY when the two Selling Prices (SP) are equal—never when CPs are equal.'
      },
      {
        name: 'Absolute Loss for Equal SP Trap',
        eq: 'Loss = [[2 × SP|(100/x)^2 − 1]]',
        note: 'Gives exact currency loss immediately without computing individual CPs.'
      },
      {
        name: 'Weighted Average Profit (Partial Stock)',
        eq: 'P_avg = f_1 p_1 + f_2 p_2 + f_3 p_3',
        note: 'Where f_1 + f_2 + f_3 = 1 are stock fractions; assign minus signs to loss rates.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 3.1: Golden Ratio CP–MP–SP Problem',
        problem: 'A trader wants to earn a net profit of `20%` after allowing a discount of `10%` on the marked price. (a) By what percentage above the cost price must he mark his goods? (b) If the cost price is `Tk. 750`, find the marked price and selling price.',
        steps: `Given Data:
• Target Profit P = 20%
• Discount allowed D = 10%
• Cost Price CP = Tk. 750

Step 1 (Apply Golden CP/MP ratio):
[[CP|MP]] = [[100 − D|100 + P]] = [[100 − 10|100 + 20]] = [[90|120]] = [[3|4]]

Step 2 (Find required markup % above CP):
Markup % = [[4 − 3|3]] × 100% = [[1|3]] × 100% = ==33.33%==

Step 3 (Find MP and SP for CP = Tk. 750):
• MP = [[4|3]] × 750 = ==Tk. 1,000==
• SP = 90% of MP = 0.90 × 1,000 = ==Tk. 900==
Verification: Profit = 900 − 750 = Tk. 150 = 20% of 750 ✓

Answer: Markup = ==33.33%==, MP = ==Tk. 1,000==, SP = ==Tk. 900==`,
        shortcut: 'Never mark up by `20 + 10 = 30%`! Use `CP : MP = (100 − D) : (100 + P) = 90 : 120 = 3 : 4` ⇒ exact markup `33.33%` in 3 seconds.'
      },
      {
        title: 'Example 3.2: Dishonest Dealer Combining Markup & False Weight',
        problem: 'A dishonest grocer claims to sell rice at a `10%` loss on cost price, but he secretly uses a `750 g` weight instead of a `1 kg` (`1000 g`) weight. What is his actual net profit or loss percentage?',
        steps: `Given Data:
• Declared price factor = 1 − 0.10 = 0.90 (10% loss claimed)
• True weight = 1000 g, False weight delivered = 750 g

Step 1 (Compute weight cheat multiplier):
Weight factor = [[W_true|W_false]] = [[1000|750]] = [[4|3]]

Step 2 (Combine both multipliers):
Net [[SP|CP]] = 0.90 × [[4|3]] = [[9|10]] × [[4|3]] = [[36|30]] = [[6|5]] = 1.20

Step 3 (Extract actual profit %):
Actual Profit % = (1.20 − 1) × 100% = ==+20% profit==

Answer: Actual net profit = ==20%==`,
        shortcut: 'For every dishonest-dealer problem, just multiply: `Declared Price Factor × (True Weight / False Weight)`. Subtract `1` and multiply by `100`.'
      },
      {
        title: 'Example 3.3: Equal Selling Price Trap with Absolute Loss',
        problem: 'A dealer sells two smartphones for `Tk. 24,000` each. On the first phone he gains `20%`, and on the second he loses `20%`. Find (a) his overall profit or loss percentage, and (b) the exact loss amount in Taka.',
        steps: `Given Data:
• SP_1 = SP_2 = Tk. 24,000 ⇒ Total SP = Tk. 48,000
• Gain on 1st = +20%, Loss on 2nd = −20%

Step 1 (Calculate individual Cost Prices):
• CP_1 = [[24,000|1.20]] = Tk. 20,000
• CP_2 = [[24,000|0.80]] = Tk. 30,000
• Total CP = 20,000 + 30,000 = Tk. 50,000

Step 2 (Compute net loss and percentage):
• Net Loss = 50,000 − 48,000 = ==Tk. 2,000==
• Loss % = [[2,000|50,000]] × 100% = ==4% loss==

Shortcut Verification:
• Loss % = [[20^2|100]]% = 4% ✓
• Loss = [[2 × 24,000|(100/20)^2 − 1]] = [[48,000|24]] = Tk. 2,000 ✓

Answer: ==4% loss (Tk. 2,000)==`,
        shortcut: 'With `x = 20%`, `Total SP` is `96%` of `Total CP`, so `Loss = 4% = (4/96) × Total SP = 48,000 / 24 = Tk. 2,000`!'
      },
      {
        title: 'Example 3.4: Simultaneous CP and SP Shift Equation',
        problem: 'A merchant sells an item at a `20%` profit. If he had bought it for `10%` less and sold it for `Tk. 18` less, he would have gained `30%`. Find the original cost price of the item.',
        steps: `Given Data:
• Let original CP = 100x
• Original SP = 120x (20% profit)
• Hypothetical CP_2 = 90x (10% less)
• Hypothetical SP_2 = 120x − 18
• Hypothetical profit = 30% on CP_2

Step 1 (Compute hypothetical SP_2 from 30% profit on 90x):
SP_2 = 90x × 1.30 = 117x

Step 2 (Equate the two expressions for SP_2):
120x − 18 = 117x
3x = 18 ⇒ x = 6

Step 3 (Recover original CP):
CP = 100x = 100 × 6 = ==Tk. 600==

Verification: Old SP = 720. New CP = 540, New SP = 702. Gain = 162/540 = 30% ✓

Answer: Original Cost Price = ==Tk. 600==`,
        shortcut: 'Setting `CP = 100x` eliminates every fraction: `120x − (90x × 1.30) = 3x = 18` ⇒ `100x = 600`!'
      },
      {
        title: 'Example 3.5: Partial Stock Sales with Target Overall Profit',
        problem: 'A wholesaler buys goods worth `Tk. 60,000`. He sells `[[1|3]]` of the stock at a `10%` loss and `[[2|5]]` of the stock at a `15%` profit. At what profit percentage must he sell the remaining stock to achieve an overall profit of `12%`?',
        steps: `Given Data:
• Lot 1: f_1 = [[1|3]], p_1 = −10%
• Lot 2: f_2 = [[2|5]], p_2 = +15%
• Target overall profit P_avg = +12%

Step 1 (Find remaining fraction f_3):
f_3 = 1 − ([[1|3]] + [[2|5]]) = 1 − [[5 + 6|15]] = 1 − [[11|15]] = [[4|15]]

Step 2 (Apply weighted average profit equation):
[[1|3]](−10) + [[2|5]](15) + [[4|15]](p_3) = 12
−[[10|3]] + 6 + [[4|15]] p_3 = 12
Multiply entire equation by 15:
−50 + 90 + 4 p_3 = 180
40 + 4 p_3 = 180 ⇒ 4 p_3 = 140 ⇒ p_3 = ==35%==

Check on Tk. 60,000: Lot 1 (20k): −2,000; Lot 2 (24k): +3,600; Lot 3 (16k): +5,600. Total = +7,200 = 12% of 60,000 ✓

Answer: Remaining stock must be sold at ==35% profit==`,
        shortcut: 'The total CP (`Tk. 60,000`) is unnecessary for finding `p_3`! Scale all lot weights by `LCM(3, 5) = 15`: `(5, 6, 4)` units with total target `15 × 12 = 180`.'
      }
    ],
    setterTraps: [
      'Trap 1 (Equal SP vs Equal CP): Equal SP with +x% and −x% ALWAYS loses (x²/100)%. Equal CP with +x% and −x% yields 0% (no profit, no loss).',
      'Trap 2 (Adding Successive Discounts): Two discounts of 20% and 10% do NOT equal 30%—they equal 28% because the second 10% hits the remaining 80%.',
      'Trap 3 (False Weight Denominator): Using 900 g instead of 1000 g yields 100/900 = 11.11% profit, NOT 10%!',
      'Trap 4 (Buy X, Get Y Free Denominator): "Buy 4, Get 1 Free" is 1/5 = 20% discount, NOT 1/4 = 25%!',
      'Trap 5 (Profit Measured on SP): "By selling 25 pens, gains the SP of 5 pens" means CP = 20 pens, so profit % = 5/20 = 25% (NOT 5/25 = 20%).',
      'Trap 6 (Overhead Expenses Ignored): Repair, freight, and packaging costs MUST be added to purchase price to form true CP before calculating profit or loss %.'
    ],
    uncommonFramework: `Uncommon Profit, Loss & Discount Attack Framework (BB AD / Combined Bank SO Written):
1. Anchor CP = 100x Immediately: Whenever absolute cost is unknown, assign CP = 100x so markups, discounts, and profit shifts remain integer-clean.
2. Separate Marked Price from Cost Price: Never add markup and subtract discount blindly—use CP / MP = (100 − D) / (100 + P) or multiply SP/CP ratios sequentially.
3. Convert Physical Cheats to Ratios: For false weights, free items, or adulteration, write (Value Received / Value Actually Costed) as one clean multiplier.
4. Keep Weighted Averages Normalized: For partial-lot sales, replace fractions with integer unit counts (using LCM of denominators) before summing profit contributions.
5. Cross-Check with Absolute Currency: On 10-mark written problems, recompute Total CP and Total SP in Taka and verify Profit = SP − CP.`,
    mcqs: [
      {
        q: 'An article is bought for Tk. 800, and Tk. 200 is spent on repairs. If it is sold for Tk. 1,250, what is the profit percentage?',
        options: ['20%', '25%', '30%', '56.25%'],
        ans: 1,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'True CP = 800 + 200 = Tk. 1,000. Profit = 1,250 − 1,000 = Tk. 250. Profit % = [[250|1,000]] × 100% = ==25%==.'
      },
      {
        q: 'If the cost price of 15 tables equals the selling price of 12 tables, what is the profit percentage?',
        options: ['20%', '25%', '30%', '33.33%'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Profit % = [[M − N|N]] × 100% = [[15 − 12|12]] × 100% = [[3|12]] × 100% = ==25%==.'
      },
      {
        q: 'A single discount equivalent to two successive discounts of 20% and 15% is:',
        options: ['32%', '34%', '35%', '36%'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'D_eq = 20 + 15 − [[20 × 15|100]] = 35 − 3 = ==32%==.'
      },
      {
        q: 'What is the effective discount percentage on a "Buy 4, Get 1 Free" promotional offer?',
        options: ['16.67%', '20%', '25%', '30%'],
        ans: 1,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'Total items taken home = 4 + 1 = 5; free items = 1. Effective discount = [[1|5]] × 100% = ==20%==.'
      },
      {
        q: 'A shopkeeper marks his goods 40% above cost price and allows a 25% discount. What is his net profit percentage?',
        options: ['5%', '10%', '12%', '15%'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'P = M − D − [[MD|100]] = 40 − 25 − [[40 × 25|100]] = 15 − 10 = ==5%==.'
      },
      {
        q: 'A trader gains 20% after giving a 20% discount on the marked price. If the cost price is Tk. 400, what is the marked price?',
        options: ['Tk. 500', 'Tk. 560', 'Tk. 600', 'Tk. 640'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Golden ratio: [[CP|MP]] = [[100 − 20|100 + 20]] = [[80|120]] = [[2|3]]. Thus MP = [[3|2]] × 400 = ==Tk. 600==.'
      },
      {
        q: 'A dishonest dealer claims to sell at cost price but uses a 900 g weight instead of 1 kg. What is his actual gain percentage?',
        options: ['9.09%', '10%', '11.11%', '12.5%'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Gain % = [[1000 − 900|900]] × 100% = [[100|900]] × 100% = ==11.11%==.'
      },
      {
        q: 'A man sells two horses for Tk. 19,800 each. He gains 10% on one and loses 10% on the other. What is his overall result?',
        options: ['No profit, no loss', '1% profit', '1% loss', '2% loss'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Equal SP with ±x% always yields a net loss of [[x^2|100]]% = [[10^2|100]]% = ==1% loss==.'
      },
      {
        q: 'A merchant earns a profit of 25% calculated on the SELLING PRICE. What is his true profit percentage on cost price?',
        options: ['20%', '25%', '30%', '33.33%'],
        ans: 3,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Let SP = 100, Profit = 25 ⇒ CP = 75. True profit % on CP = [[25|75]] × 100% = ==33.33%==.'
      },
      {
        q: 'By selling 33 meters of cloth, a shopkeeper gains an amount equal to the SELLING PRICE of 11 meters. Find his gain percentage.',
        options: ['25%', '33.33%', '40%', '50%'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Gain = SP(33) − CP(33) = SP(11) ⇒ CP(33) = SP(22). Gain % = [[11|22]] × 100% = ==50%==.'
      },
      {
        q: 'A vendor buys lemons at 6 for Tk. 10 and sells them at 4 for Tk. 10. What is his profit percentage?',
        options: ['33.33%', '40%', '50%', '66.67%'],
        ans: 2,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'Equalize quantity to LCM(6, 4) = 12: CP of 12 = Tk. 20; SP of 12 = Tk. 30. Profit % = [[30 − 20|20]] × 100% = ==50%==.'
      },
      {
        q: 'The difference between selling a chair at 15% profit and at 8% loss is Tk. 460. What is the cost price of the chair?',
        options: ['Tk. 1,800', 'Tk. 2,000', 'Tk. 2,200', 'Tk. 2,500'],
        ans: 1,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'Span = 15% − (−8%) = 23% of CP = Tk. 460 ⇒ CP = [[460 × 100|23]] = ==Tk. 2,000==.'
      },
      {
        q: 'By selling an item for Tk. 720, a trader incurs a loss of 20%. At what price must he sell it to make a 25% profit?',
        options: ['Tk. 1,050', 'Tk. 1,100', 'Tk. 1,125', 'Tk. 1,200'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'CP = [[720|0.80]] = Tk. 900. Target SP = 900 × 1.25 = ==Tk. 1,125==.'
      },
      {
        q: 'A dishonest trader cheats by 10% while buying AND by 10% while selling (in weight). What is his actual net profit percentage?',
        options: ['20%', '21%', '22.22%', '25%'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Buying 1100 g for price of 1000 g and giving 900 g as 1000 g: SP/CP = [[110|90]] = [[11|9]]. Gain % = [[2|9]] × 100% = ==22.22%==.'
      },
      {
        q: 'Which of the following successive discount offers gives the MAXIMUM discount to a customer?',
        options: ['20% and 20%', '25% and 15%', '30% and 10%', 'All are identical'],
        ans: 2,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'Effective discounts: (20,20) → 36%; (25,15) → 36.25%; (30,10) → ==37%==. Largest spread gives the maximum effective discount.'
      },
      {
        q: 'A milkman mixes 20% free water into pure milk and sells the mixture at the cost price of pure milk. What is his profit percentage?',
        options: ['16.67%', '20%', '22.5%', '25%'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '100 L pure milk + 20 L free water = 120 L sold at CP of 100 L ⇒ Profit % = [[20|100]] × 100% = ==20%==.'
      },
      {
        q: 'When two articles are BOUGHT at the same cost price (Tk. 1,500 each) and sold at 20% profit and 20% loss respectively, what is the overall result?',
        options: ['4% loss', '2% loss', 'No profit, no loss', '4% profit'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Equal CP (NOT equal SP): SPs are 1,800 + 1,200 = 3,000 = Total CP (3,000) ⇒ ==No profit, no loss==.'
      },
      {
        q: 'A shopkeeper gives "Buy 3, Get 1 Free" plus an additional 20% cash discount. What is the net effective discount?',
        options: ['35%', '40%', '45%', '50%'],
        ans: 1,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Paid fraction = [[3|4]] × 0.80 = 0.60 ⇒ Effective discount = 1 − 0.60 = ==40%==.'
      },
      {
        q: 'A bookseller buys 100 books for Tk. 20,000. He sells 40 books at 25% profit and the remaining 60 books at 10% profit. What is his overall profit percentage?',
        options: ['14%', '16%', '17.5%', '18%'],
        ans: 1,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'Weighted average: 0.40(25%) + 0.60(10%) = 10% + 6% = ==16%==.'
      },
      {
        q: 'By selling 12 oranges for Tk. 60, a vendor loses 25%. How many oranges must he sell for Tk. 100 to earn a 25% profit?',
        options: ['8', '10', '12', '15'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'SP per orange at 25% loss = Tk. 5 (75% of CP) ⇒ CP per orange = [[5|0.75]] = [[20|3]] Tk. Target SP per orange at 25% profit = [[20|3]] × 1.25 = [[25|3]] Tk. Oranges for Tk. 100 = [[100|25/3]] = ==12==.'
      }
    ],
    written: [
      {
        q: 'A retailer marks a smart TV 50% above its cost price. He allows a first discount of 20% and then a festive discount of 10% on the discounted price. Despite this, he earns a net profit of Tk. 1,600. Find (a) the cost price, (b) the marked price, (c) the final selling price, and (d) the net profit percentage.',
        marks: 10,
        framework: '1. Assign CP = 100x and MP = 150x | 2. Multiply successive discounts (0.80 × 0.90) to get SP = 108x | 3. Equate 8x = Tk. 1,600 and compute all required values.',
        modelAnswer: `Given Data:
• Let CP = 100x
• Markup = +50% ⇒ MP = 150x
• Successive discounts = 20% and 10%
• Net profit = Tk. 1,600

Step 1 (Compute Selling Price in terms of x):
SP = 150x × (1 − 0.20) × (1 − 0.10)
SP = 150x × 0.80 × 0.90 = 150x × 0.72 = 108x

Step 2 (Find x and net profit %):
Profit = SP − CP = 108x − 100x = 8x
• Net Profit % = [[8x|100x]] × 100% = ==8%==
Given 8x = 1,600 ⇒ x = [[1,600|8]] = 200

Step 3 (Compute exact price values):
• Cost Price (CP) = 100 × 200 = ==Tk. 20,000==
• Marked Price (MP) = 150 × 200 = ==Tk. 30,000==
• Selling Price (SP) = 108 × 200 = ==Tk. 21,600==

Verification: Discount 1 = 6,000 (→ 24,000); Discount 2 = 2,400 (→ 21,600); Profit = 1,600 (8%) ✓

Answer: CP = ==Tk. 20,000==, MP = ==Tk. 30,000==, SP = ==Tk. 21,600==, Profit = ==8%==`
      },
      {
        q: 'A shopkeeper buys two refrigerators for a combined total cost of Tk. 70,000. He sells the first at a profit of 20% and the second at a loss of 15%, yet overall he neither gains nor loses any money (0% net profit). Find (a) the cost price of each refrigerator, and (b) the selling price of each refrigerator.',
        marks: 10,
        framework: '1. Since net P/L = 0, profit on first equals loss on second | 2. Derive ratio CP_1 : CP_2 = 15 : 20 = 3 : 4 | 3. Split Tk. 70,000 in the ratio 3 : 4 and compute both SPs.',
        modelAnswer: `Given Data:
• CP_1 + CP_2 = Tk. 70,000
• Profit on Refrigerator 1 = 20%; Loss on Refrigerator 2 = 15%
• Overall profit/loss = 0 (Total Profit = Total Loss)

Step 1 (Equate absolute profit and loss):
20% of CP_1 = 15% of CP_2
[[CP_1|CP_2]] = [[15|20]] = [[3|4]]

Step 2 (Solve for CP_1 and CP_2):
Sum of ratio parts = 3 + 4 = 7
• CP_1 = [[3|7]] × 70,000 = ==Tk. 30,000==
• CP_2 = [[4|7]] × 70,000 = ==Tk. 40,000==

Step 3 (Compute selling prices):
• SP_1 = 1.20 × 30,000 = ==Tk. 36,000==
• SP_2 = 0.85 × 40,000 = ==Tk. 34,000==

Verification: SP_1 + SP_2 = 36,000 + 34,000 = Tk. 70,000 = Total CP ✓

Answer: CP = ==Tk. 30,000 & Tk. 40,000==; SP = ==Tk. 36,000 & Tk. 34,000==`
      },
      {
        q: 'A fruit vendor bought 100 kg of mangoes at Tk. 80/kg. During transport, 20% of the mangoes spoiled and became unsellable. He wants to make an overall profit of 20% on his total investment. If he sells half of the good mangoes at Tk. 110/kg, at what price per kg must he sell the remaining good mangoes?',
        marks: 10,
        framework: '1. Find Total CP and target Total Revenue (1.20 × CP) | 2. Calculate surviving mangoes (80 kg) | 3. Subtract revenue from first 40 kg and divide remainder by 40 kg.',
        modelAnswer: `Given Data:
• Bought: 100 kg at Tk. 80/kg ⇒ Total CP = Tk. 8,000
• Spoiled: 20% of 100 kg = 20 kg ⇒ Good mangoes = 80 kg
• Target overall profit = 20% on total CP

Step 1 (Compute target total revenue):
Target Total SP = 8,000 × 1.20 = Tk. 9,600

Step 2 (Revenue from first half of good mangoes):
• Half of 80 kg = 40 kg sold at Tk. 110/kg
• Revenue_1 = 40 × 110 = Tk. 4,400

Step 3 (Required price for remaining 40 kg):
• Remaining revenue needed = 9,600 − 4,400 = Tk. 5,200
• Required SP per kg = [[5,200|40]] = ==Tk. 130/kg==

Verification: 4,400 + 5,200 = Tk. 9,600; Profit = 9,600 − 8,000 = Tk. 1,600 = 20% of 8,000 ✓

Answer: ==Tk. 130/kg==`
      },
      {
        q: 'A merchant sold a watch at a profit of 15%. Had he bought it for 10% less and sold it for Tk. 65 more, he would have gained 35%. Find (a) the original cost price, (b) the original selling price, and (c) the hypothetical cost and selling prices.',
        marks: 10,
        framework: '1. Let original CP = 100x, SP = 115x | 2. Compute new CP = 90x and new SP = 90x × 1.35 = 121.5x | 3. Equate 121.5x − 115x = 65 and verify.',
        modelAnswer: `Given Data:
• Let original CP = 100x
• Original profit = 15% ⇒ Original SP = 115x
• Hypothetical CP_2 = 90% of 100x = 90x
• Hypothetical profit = 35% on CP_2

Step 1 (Find hypothetical SP_2):
SP_2 = 90x × 1.35 = 121.5x

Step 2 (Form equation using Tk. 65 difference):
SP_2 − SP_1 = 65
121.5x − 115x = 65
6.5x = 65 ⇒ x = [[65|6.5]] = 10

Step 3 (Compute all exact prices):
• Original CP = 100 × 10 = ==Tk. 1,000==
• Original SP = 115 × 10 = ==Tk. 1,150==
• New CP = 90 × 10 = ==Tk. 900==
• New SP = 121.5 × 10 = ==Tk. 1,215==

Verification: 1,215 − 1,150 = Tk. 65 ✓; Gain % = (1,215 − 900) / 900 = 315 / 900 = 35% ✓

Answer: CP = ==Tk. 1,000==, SP = ==Tk. 1,150==, New CP = ==Tk. 900==, New SP = ==Tk. 1,215==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Simple Interest, Compound Interest, CI−SI Diff, Installments & EAR
  // =========================================================================
  {
    id: 'bm-ch4-si-ci-installments',
    title: 'Chapter 4: Simple Interest, Compound Interest, CI–SI Difference, Installments & EAR',
    textbook: 'R.S. Aggarwal • Manhattan GMAT • BB AD/AP, Combined Bank SO, MTO & IBA DU',
    basicsBn: 'সরল ও চক্রবৃদ্ধি মুনাফা (SI & CI) ব্যাংকিং পরীক্ষার মূল ভিত্তি—এমন কোনো BB AD বা Combined Bank SO লিখিত পরীক্ষা নেই যেখানে CI−SI পার্থক্য, Half-Yearly/Quarterly compounding, Variable rate বা Installment/EAR থেকে প্রশ্ন আসেনি। এই অধ্যায়ে Simple Interest ও Doubling নিয়ম, Compound Interest (Annual/Half-Yearly/Quarterly), ২-বছর ও ৩-বছরের `CI − SI` পার্থক্য সূত্র, Variable Annual Rates, Equal Installments (SI ও CI Present Value) এবং Effective Annual Rate (EAR) সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Simple Interest (SI) Fundamentals & Doubling / Multiplying Rules',
        body: 'Under **Simple Interest**, interest accrues strictly on the **original Principal (`P`)** every year—never on previously earned interest. This makes the accumulated amount grow linearly.',
        bullets: [
          'Core SI Formula: `SI = [[P × r × t|100]]`, where `P` = principal, `r` = annual interest rate (%), and `t` = time in **years**. Total Amount `A = P + SI = P(1 + [[rt|100]])`.',
          'Converting Time Units Accurately: Months → divide by `12`; Days → divide by `365` (standard non-leap year in BB AD unless `360` or leap year is specified). Remember: exclude the deposit day or count `(end − start)` days.',
          'Multiplying Sum Rule (N-Times in T Years): If a sum becomes **`N` times** itself in `T` years at SI, earned interest is `(N − 1)P`. Hence **`r × T = 100(N − 1)`**, and time to become `M` times is **`T_2 = [[M − 1|N − 1]] × T_1`**.',
          'Common Doubling Trap: "Doubles in 8 years → triples in how many years?" Interest earned doubles (`1P → 2P`), NOT total amount! So `T_2 = [[3 − 1|2 − 1]] × 8 = 16` years (NOT 12 years!).',
          'Two-Amount Difference Trick: If an amount grows to `A_1` in `t_1` years and `A_2` in `t_2` years at SI, then annual SI = `[[A_2 − A_1|t_2 − t_1]]`, and `P = A_1 − (t_1 × annual SI)`.',
          'Average Rate via Alligation: When a total sum is lent partly at `r_1%` and partly at `r_2%` earning overall interest rate `r_avg%`, split the principal in the ratio **`∣r_2 − r_avg∣ : ∣r_avg − r_1∣`**.'
        ]
      },
      {
        heading: 'Compound Interest (CI): Annual, Half-Yearly & Quarterly Compounding',
        body: 'Under **Compound Interest**, earned interest is added back to the principal at the end of each compounding period—so future interest earns **interest on interest**, producing exponential growth.',
        diagram: 'fig-math-si-ci',
        bullets: [
          'Annual Compounding Formula: `A = P(1 + [[r|100]])^n`, and `CI = A − P = P[(1 + [[r|100]])^n − 1]`.',
          'Half-Yearly (Semi-Annual) Compounding: Halve the rate (`r/2`) and double the periods (`2n`): `A = P(1 + [[r|200]])^(2n)`.',
          'Quarterly Compounding: Quarter the rate (`r/4`) and quadruple the periods (`4n`): `A = P(1 + [[r|400]])^(4n)`. For monthly compounding, use `r/12` and `12n`.',
          'Fractional Time Period (`n + f` years, Annual Compounding): Raise the integer years exponentially and apply SI to the leftover fraction `f`: **`A = P(1 + [[r|100]])^n × (1 + [[f × r|100]])`**.',
          'CI Doubling / Multiplying Rule (Exponential!): If a sum becomes `N` times in `T` years under CI, then it becomes **`N^k` times in `k × T` years**! Example: doubles in 5 years ⇒ `2^3 = 8` times in `3 × 5 = 15` years.',
          'Recovering Rate from Consecutive CI Amounts: Ratio of two consecutive years’ amounts equals the growth factor: `[[A_(n+1)|A_n]] = 1 + [[r|100]]`. Subtract `1` and multiply by `100` to find `r%` immediately.'
        ]
      },
      {
        heading: '2-Year & 3-Year CI − SI Difference (Highest-Yield Exam Topic)',
        body: 'The single most frequently tested formula in BB AD, Combined Bank SO, and IBA quantitative sections is the exact gap between Compound Interest and Simple Interest over 2 years and 3 years.',
        bullets: [
          'Year 1 Equality: For annual compounding, **`CI_1 = SI_1`** identically—the difference in Year 1 is always `0`.',
          '2-Year CI − SI Difference: `CI − SI = P([[r|100]])^2`. Why? It is simply the **1-year interest earned on Year 1’s interest** (`[[SI_1 × r|100]]`)!',
          'Reverse Shortcut (`r` from 2-Yr CI & SI): If 2-year `CI` and 2-year `SI` are given directly, then `SI_1 = SI / 2` and **`r = [[2(CI − SI)|SI]] × 100%`**—no need to find `P` first!',
          '3-Year CI − SI Difference: **`CI − SI = P([[r|100]])^2 (3 + [[r|100]])`**, or equivalently `P([[r|100]])^2 × [[300 + r|100]]`.',
          'Ratio of 3-Yr Difference to 2-Yr Difference: Divide the two formulas: **`[[D_3|D_2]] = 3 + [[r|100]]`** ⇒ solve `r` in 3 seconds whenever both differences are given!',
          'Effective 2-Year CI Rate (Successive %): Treat CI rate `r%` over 2 years as successive `+r%` then `+r%`: `CI_2% = 2r + [[r^2|100]]`, while `SI_2% = 2r`—the difference is transparently **`[[r^2|100]]%`**.'
        ]
      },
      {
        heading: 'Variable Annual Rates & Mixed SI/CI Comparisons',
        body: 'Real-world banking loans and treasury bonds change interest rates across years. Handling variable annual rates requires chaining multipliers rather than averaging rates linearly.',
        bullets: [
          'Variable Annual CI Formula: If rates for Years 1, 2, 3 are `r_1%, r_2%, r_3%`, then **`A = P(1 + [[r_1|100]])(1 + [[r_2|100]])(1 + [[r_3|100]])`**.',
          'Geometric vs Arithmetic Mean Note: Chaining `(1.10)(1.20) = 1.32` gives `32%` total growth—notice a constant `15%` average rate gives `1.15^2 = 1.3225` (`32.25%`), slightly higher!',
          'Mixed SI & CI Lending Problem: When a trader borrows at SI (`r_1%`) and re-lends the same sum at CI (`r_2%`), net profit equals `CI(r_2) − SI(r_1)`. Compute both clearly from the same `P`.',
          'Half-Yearly CI vs Annual SI over 1 Year: At nominal rate `r%`, half-yearly CI beats annual SI by `P([[r|200]])^2`—identical to the 2-year difference formula at half the rate!',
          'Rule of 72 (Rapid Estimation): Approximate doubling time at annual CI rate `r%` is `T ≈ [[72|r]]` years (e.g., at `9%`, money roughly doubles in `8` years). Use ONLY for fast sanity checks—compute exact logs/powers in written exams.',
          'Present Value Discounting: To guarantee a future lump sum `F` after `n` years at CI rate `r%`, deposit **`PV = [[F|(1 + r/100)^n]]`** today.'
        ]
      },
      {
        heading: 'Equal Installments (Simple Interest & Compound Interest Present Value)',
        body: 'Installment problems test loan repayment and EMI intuition. Always distinguish **SI installments** (future-value maturity balance) from **CI installments** (sum of discounted present values).',
        bullets: [
          'CI Equal Installment Formula (Loan Amortization): A loan `P` repaid in `n` equal annual installments `X` at CI rate `r%` satisfies **`P = [[X|(1 + R)]] + [[X|(1 + R)^2]] + ... + [[X|(1 + R)^n]]`**, where `R = r/100`.',
          'Closed-Form CI Installment (EMI): Using geometric progression sum, **`X = [[P × R(1 + R)^n|(1 + R)^n − 1]]`**. For 2 equal annual installments, multiplying by `(1 + R)^2` simplifies directly to `P(1 + R)^2 = X(2 + R)`.',
          'Quick Ratio Trick for 2-Yr CI Installments: At `r = 10%` (`10 → 11`): Year 1 ratio `10 : 11`, Year 2 ratio `100 : 121`. Match installment `121` by multiplying Year 1 by `11`: `(110 + 100) = 210` loan parts vs `121` each installment!',
          'SI Equal Installment (Due Debt Discharge): What annual payment `X` clears a debt `A` due after `n` years at SI rate `r%`? Sum the matured values of each payment: **`A = nX + [[rX|100]] × [[n(n − 1)|2]]`**.',
          'Watch the Wording ("Due After n Years" vs "Borrowed Today"): "Debt of `A` **due in** `n` years" uses the SI future-value formula above. "Loan of `P` **borrowed today** at CI" uses Present Value discounting!',
          'Total Interest Paid in Installments: `Total Interest = (n × X) − Principal Borrowed`. This is a favorite quick follow-up part in BB AD 10-mark written problems.'
        ]
      },
      {
        heading: 'Effective Annual Rate (EAR) & Nominal Rate Conversions',
        body: 'Banks advertise a **Nominal Annual Rate (APR)** such as `12% compounded monthly`, while the borrower actually pays a higher **Effective Annual Rate (EAR)** because interest compounds inside the year.',
        bullets: [
          'Standard EAR Formula: If nominal rate is `r%` (`R = r/100`) compounded **`m` times per year**, then **`EAR = (1 + [[R|m]])^m − 1`**. Express as a percentage by multiplying by `100%`.',
          'Key Compounding Frequencies: Annual `m = 1` (`EAR = r%`), Half-yearly `m = 2`, Quarterly `m = 4`, Monthly `m = 12`, Daily `m = 365`. Higher `m` strictly increases `EAR`!',
          'Benchmark Check at `12%` Nominal: Annual = `12.00%`; Semi-annual = `(1.06)^2 − 1 = 12.36%`; Quarterly = `(1.03)^4 − 1 = 12.55%`; Monthly = `(1.01)^12 − 1 = 12.68%`.',
          'Continuous Compounding Upper Bound: As `m → ∞`, `EAR = e^R − 1`. At `12%` nominal, continuous compounding gives `e^0.12 − 1 ≈ 12.75%`.',
          'Comparing Two Bank Deposit Offers: Convert both advertised schemes (e.g., `10%` annual vs `9.8%` quarterly) into **EAR** over 1 year before declaring which yields higher return.',
          'Effective Rate from 2-Year Growth: If a principal grows `21%` in 2 years compounded annually, `(1 + R)^2 = 1.21` ⇒ `1 + R = 1.10` ⇒ `r = 10%` p.a.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Simple Interest vs Compound Interest — Complete Comparison',
        headers: ['Feature', 'Simple Interest (SI)', 'Compound Interest (CI)', 'Exam Implication'],
        rows: [
          ['Interest Base', 'Original Principal P only', 'Principal + accumulated interest', 'CI > SI for all n > 1 (r > 0)'],
          ['Year 1 Interest', 'P × r / 100', 'P × r / 100 (annual)', 'CI_1 = SI_1 identically'],
          ['Growth Pattern', 'Linear (Arithmetic Prog.)', 'Exponential (Geometric Prog.)', 'Use AP for SI, GP for CI'],
          ['Amount Formula', 'P(1 + rt / 100)', 'P(1 + r / 100)^n', 'Check compounding frequency m'],
          ['Doubling → Tripling', 'Doubles in T → Triples in 2T', 'Doubles in T → 4× in 2T', 'NEVER mix SI & CI multiplying rules'],
          ['2-Yr Difference', '0 baseline', 'P(r / 100)^2', 'Directly equals r% of Year-1 SI'],
          ['3-Yr Difference', '0 baseline', 'P(r / 100)^2 (3 + r / 100)', 'D_3 / D_2 = 3 + r / 100'],
          ['Effective Rate', 'Same as nominal APR', 'Higher when m ≥ 2', 'EAR = (1 + R/m)^m − 1'],
          ['Installment Model', 'Future value discharge', 'Discounted Present Value sum', 'Verify "due in n yrs" vs "loan"']
        ]
      },
      {
        title: 'Table 4.2: Compounding Frequency Multipliers & Nominal 12% EAR Ladder',
        headers: ['Compounding Mode', 'Periods / Yr (m)', 'Rate per Period', 'Total Periods (n yrs)', 'EAR at 12% Nominal'],
        rows: [
          ['Annual', '1', 'r%', 'n', '12.00%'],
          ['Half-Yearly (Semi-Annual)', '2', 'r / 2 %', '2n', '12.36%'],
          ['Quarterly', '4', 'r / 4 %', '4n', '12.55%'],
          ['Bi-Monthly (every 2 mo)', '6', 'r / 6 %', '6n', '12.62%'],
          ['Monthly', '12', 'r / 12 %', '12n', '12.68%'],
          ['Half-Yearly at 10% Nom.', '2', '5%', '2n', '10.25%'],
          ['Quarterly at 8% Nom.', '4', '2%', '4n', '8.24%'],
          ['Half-Yearly at 20% Nom.', '2', '10%', '2n', '21.00%']
        ]
      },
      {
        title: 'Table 4.3: 2-Year CI % and (CI − SI) % Quick Lookup Table',
        headers: ['Annual Rate r', '2-Yr SI % (2r)', '2-Yr CI % (2r + r^2/100)', '2-Yr Diff % (r^2/100)', '3-Yr Diff Factor D_3/P'],
        rows: [
          ['4%', '8.00%', '8.16%', '0.16%', '0.004864'],
          ['5%', '10.00%', '10.25%', '0.25%', '0.007625'],
          ['6%', '12.00%', '12.36%', '0.36%', '0.011016'],
          ['8%', '16.00%', '16.64%', '0.64%', '0.019712'],
          ['10%', '20.00%', '21.00%', '1.00%', '0.031000'],
          ['12%', '24.00%', '25.44%', '1.44%', '0.044928'],
          ['15%', '30.00%', '32.25%', '2.25%', '0.070875'],
          ['20%', '40.00%', '44.00%', '4.00%', '0.128000'],
          ['25%', '50.00%', '56.25%', '6.25%', '0.203125']
        ]
      }
    ],
    formulas: [
      {
        name: 'Simple Interest & Amount',
        eq: 'SI = [[P × r × t|100]]   |   A = P(1 + [[r × t|100]])',
        note: 'Always express time t in years (months ÷ 12, days ÷ 365).'
      },
      {
        name: 'SI Multiplying-Sum Rule',
        eq: '[[T_2|T_1]] = [[M − 1|N − 1]]',
        note: 'If sum becomes N times in T_1 years at SI, it becomes M times in T_2 years.'
      },
      {
        name: 'Compound Amount (m Times per Year)',
        eq: 'A = P(1 + [[r|100 × m]])^(m × n)',
        note: 'Set m = 1 (annual), m = 2 (half-yearly), m = 4 (quarterly), m = 12 (monthly).'
      },
      {
        name: 'CI Multiplying-Sum Rule',
        eq: 'N^k times in (k × T) years',
        note: 'If a sum doubles in T years under CI, it becomes 4× in 2T and 8× in 3T years.'
      },
      {
        name: '2-Year CI − SI Difference',
        eq: 'D_2 = CI − SI = P([[r|100]])^2',
        note: 'Valid for annual compounding over exactly 2 years (or half-yearly over 1 year at rate r/2).'
      },
      {
        name: '3-Year CI − SI Difference',
        eq: 'D_3 = P([[r|100]])^2 (3 + [[r|100]])',
        note: 'Ratio shortcut: D_3 / D_2 = 3 + r/100 finds r% instantly when both differences are given.'
      },
      {
        name: 'Rate from 2-Year CI & SI Totals',
        eq: 'r = [[2(CI − SI)|SI]] × 100%',
        note: 'Bypasses principal P completely; derived from (CI − SI) = (r/100) × (SI/2).'
      },
      {
        name: 'Variable Annual CI Rates',
        eq: 'A = P(1 + [[r_1|100]])(1 + [[r_2|100]])(1 + [[r_3|100]])',
        note: 'Chain one factor per year when interest rates change annually.'
      },
      {
        name: 'CI Equal Annual Installment (Loan P)',
        eq: 'P = [[X|(1 + R)]] + [[X|(1 + R)^2]] + ... + [[X|(1 + R)^n]]',
        note: 'Here R = r/100 and X is the equal year-end payment discharging principal + interest.'
      },
      {
        name: 'Effective Annual Rate (EAR)',
        eq: 'EAR = (1 + [[R|m]])^m − 1',
        note: 'Converts nominal APR (R = r/100) compounded m times yearly into true annual yield.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 4.1: 2-Year & 3-Year CI − SI Difference to Find Rate & Principal',
        problem: 'On a certain sum of money lent at the same annual rate of interest, the difference between Compound Interest and Simple Interest for `2 years` is `Tk. 64`, and for `3 years` is `Tk. 200`. Find (a) the annual rate of interest `r`, and (b) the principal `P`.',
        steps: `Given Data:
• 2-year difference D_2 = Tk. 64
• 3-year difference D_3 = Tk. 200

Step 1 (Divide D_3 by D_2 to find r directly):
[[D_3|D_2]] = 3 + [[r|100]]
[[200|64]] = 3 + [[r|100]]
3.125 = 3 + [[r|100]] ⇒ [[r|100]] = 0.125 ⇒ r = ==12.5%==

Step 2 (Substitute r = 12.5% = 1/8 into D_2):
D_2 = P([[1|8]])^2 = [[P|64]] = 64
P = 64 × 64 = ==Tk. 4,096==

Verification:
• Year 1 SI = 4,096 × 1/8 = 512.
• D_2 = 512 × 1/8 = Tk. 64 ✓
• D_3 = 64 × (3 + 1/8) = 64 × 25/8 = Tk. 200 ✓

Answer: Rate = ==12.5%==, Principal = ==Tk. 4,096==`,
        shortcut: 'Remember: `D_3 − 3 D_2` is literally the interest on `D_2`! Here `200 − 192 = 8`, so `r = (8/64) × 100% = 12.5%`!'
      },
      {
        title: 'Example 4.2: Half-Yearly vs Annual Compounding Difference',
        problem: 'Calculate the difference between the compound interest on `Tk. 40,000` for `1 year` at `10%` per annum when compounded (a) **annually**, and (b) **half-yearly**.',
        steps: `Given Data:
• Principal P = Tk. 40,000
• Nominal rate r = 10% p.a., Time t = 1 year

Step 1 (Annual compounding):
• CI_annual = 40,000 × 0.10 = Tk. 4,000

Step 2 (Half-yearly compounding: r/2 = 5%, m×n = 2 periods):
• A = 40,000 × (1.05)^2 = 40,000 × 1.1025 = Tk. 44,100
• CI_half = 44,100 − 40,000 = Tk. 4,100

Step 3 (Compute difference):
• Difference = 4,100 − 4,000 = ==Tk. 100==

Shortcut Check: Difference = P([[r|200]])^2 = 40,000 × (0.05)^2 = 40,000 × 0.0025 = Tk. 100 ✓

Answer: ==Tk. 100== (CI_annual = Tk. 4,000; CI_half = Tk. 4,100)`,
        shortcut: 'Over 1 year, half-yearly CI exceeds annual CI by **`P × (r/200)^2`**—here just `0.25%` of `40,000 = Tk. 100`!'
      },
      {
        title: 'Example 4.3: Equal Annual Installments Under Compound Interest',
        problem: 'A businessman borrows `Tk. 21,000` at `10%` per annum compound interest and agrees to repay it in **2 equal annual installments** paid at the end of each year. Find (a) the amount of each installment, and (b) the total interest paid.',
        steps: `Given Data:
• Loan P = Tk. 21,000
• Rate R = 10% = 0.10 (1 + R = 1.1 = [[11|10]])
• Number of equal installments n = 2

Step 1 (Set up Present Value equation):
P = [[X|1.1]] + [[X|(1.1)^2]]
21,000 = X([[10|11]] + [[100|121]]) = X([[110 + 100|121]]) = X([[210|121]])

Step 2 (Solve for each equal installment X):
X = 21,000 × [[121|210]] = 100 × 121 = ==Tk. 12,100==

Step 3 (Compute total interest paid):
• Total paid = 2 × 12,100 = Tk. 24,200
• Total interest = 24,200 − 21,000 = ==Tk. 3,200==

Verification (Amortization Table):
• End Yr 1: 21,000 × 1.10 − 12,100 = 23,100 − 12,100 = 11,000
• End Yr 2: 11,000 × 1.10 − 12,100 = 12,100 − 12,100 = 0 ✓

Answer: Installment = ==Tk. 12,100==, Total interest = ==Tk. 3,200==`,
        shortcut: 'Ratio method for `10%` (`10 : 11`): Yr 1 `(110 : 121)` + Yr 2 `(100 : 121)` ⇒ Loan `210` units matches installment `121` units!'
      },
      {
        title: 'Example 4.4: Variable Annual Rates Over 3 Years',
        problem: 'A sum of `Tk. 50,000` is invested at compound interest with rates of `8%` in the 1st year, `10%` in the 2nd year, and `12%` in the 3rd year. Find the final amount and total compound interest earned.',
        steps: `Given Data:
• P = Tk. 50,000
• r_1 = 8%, r_2 = 10%, r_3 = 12%

Step 1 (Chain annual compounding multipliers):
A = 50,000 × 1.08 × 1.10 × 1.12
• After Yr 1: 50,000 × 1.08 = Tk. 54,000
• After Yr 2: 54,000 × 1.10 = Tk. 59,400
• After Yr 3: 59,400 × 1.12 = ==Tk. 66,528==

Step 2 (Compute total compound interest):
CI = A − P = 66,528 − 50,000 = ==Tk. 16,528==

Answer: Amount = ==Tk. 66,528==, Total CI = ==Tk. 16,528==`,
        shortcut: 'Compute year-by-year incrementally (`50k → +4k → 54k → +5.4k → 59.4k → +7.128k → 66.528k`) to avoid multiplying 3 long decimals!'
      },
      {
        title: 'Example 4.5: Comparing Two Bank Deposit Schemes Using EAR',
        problem: 'Bank A offers `10%` nominal interest per annum compounded **half-yearly**, while Bank B offers `9.8%` nominal interest per annum compounded **quarterly**. Calculate the Effective Annual Rate (EAR) of both banks and identify the better deposit option.',
        steps: `Formula: EAR = (1 + [[R|m]])^m − 1

Step 1 (Bank A: R = 0.10, m = 2):
• EAR_A = (1 + [[0.10|2]])^2 − 1 = (1.05)^2 − 1
• = 1.1025 − 1 = 0.1025 = ==10.25%==

Step 2 (Bank B: R = 0.098, m = 4):
• Rate per quarter = [[0.098|4]] = 0.0245
• (1.0245)^2 = 1.04960025
• (1.0245)^4 = (1.04960025)^2 ≈ 1.101661
• EAR_B = 1.101661 − 1 = 0.101661 = ==10.17%==

Step 3 (Compare yields):
10.25% > 10.17% ⇒ **Bank A** is better by ≈ 0.08% (8 basis points).

Answer: Bank A ==10.25%==, Bank B ==10.17%== → Choose ==Bank A==`,
        shortcut: 'Square twice (`x → x^2 → x^4`) to evaluate quarterly EAR without logarithms or scientific calculators!'
      }
    ],
    setterTraps: [
      'Trap 1 (Doubling vs Tripling at SI vs CI): Doubles in 6 years → triples in 12 years at SI (additive interest), but becomes 4× in 12 years and 8× in 18 years at CI (multiplicative).',
      'Trap 2 (Half-Yearly / Quarterly Rate Mistake): Always divide rate r by m AND multiply years n by m—forgetting either half destroys the answer completely.',
      'Trap 3 (CI_1 ≠ SI_1? — FALSE!): Under annual compounding, Year-1 CI equals Year-1 SI identically. The difference starts in Year 2.',
      'Trap 4 (3-Year Diff = 3 × 2-Year Diff? — NO!): D_3 = D_2 × (3 + r/100)—there is an extra interest-on-interest-on-interest term D_2 × (r/100)!',
      'Trap 5 (SI vs CI Installment Confusion): "Loan borrowed today at CI" uses Present Value discounting; "Debt due after n years at SI" sums matured payments.',
      'Trap 6 (Fractional Year Under CI): For 2.5 years compounded annually, compute (1 + R)^2 × (1 + 0.5R)—do NOT forget simple interest on the fractional half-year!'
    ],
    uncommonFramework: `Uncommon SI / CI / Installment Attack Framework (BB AD / Combined Bank SO Written):
1. Identify the Interest Regime Immediately: State explicitly whether interest is SI, annual CI, semi-annual/quarterly CI, or variable rate—and list effective (r/m, m×n).
2. Leverage Year-by-Year Differences: Whenever CI and SI appear together, write D_2 = P(r/100)^2 and D_3 = D_2(3 + r/100) to avoid expanding cubic binomials.
3. Draw a Timeline for Installments: Place Year 0 loan P on the left and equal payments X at Years 1, 2, ..., n; discount each X back to Year 0 (CI) or carry forward to Year n (SI).
4. Verify with an Amortization Table: On 10-mark written EMI/installment problems, show the year-end balance hitting EXACTLY 0 to guarantee full marks.
5. Normalize via EAR for Scheme Comparisons: Convert competing nominal rates to 1-year EAR before concluding which bank/bond yields more.`,
    mcqs: [
      {
        q: 'What is the simple interest on Tk. 8,000 for 3 years at 7.5% per annum?',
        options: ['Tk. 1,600', 'Tk. 1,750', 'Tk. 1,800', 'Tk. 2,000'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'SI = [[8,000 × 7.5 × 3|100]] = 80 × 22.5 = ==Tk. 1,800==.'
      },
      {
        q: 'A sum of money doubles itself in 8 years at simple interest. In how many years will it triple itself at the same rate?',
        options: ['12 years', '14 years', '16 years', '24 years'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'SI rule: T_2 = [[M − 1|N − 1]] × T_1 = [[3 − 1|2 − 1]] × 8 = 2 × 8 = ==16 years==.'
      },
      {
        q: 'A sum of money doubles itself in 5 years at compound interest (annual). In how many years will it become 8 times itself?',
        options: ['15 years', '20 years', '25 years', '40 years'],
        ans: 0,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: '8 = 2^3 ⇒ time = 3 × 5 = ==15 years==.'
      },
      {
        q: 'What is the compound interest on Tk. 10,000 for 2 years at 10% per annum compounded annually?',
        options: ['Tk. 2,000', 'Tk. 2,100', 'Tk. 2,200', 'Tk. 2,210'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'A = 10,000 × (1.10)^2 = Tk. 12,100. CI = 12,100 − 10,000 = ==Tk. 2,100==.'
      },
      {
        q: 'What is the difference between compound interest and simple interest on Tk. 5,000 for 2 years at 8% per annum?',
        options: ['Tk. 24', 'Tk. 30', 'Tk. 32', 'Tk. 40'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'D_2 = P([[r|100]])^2 = 5,000 × (0.08)^2 = 5,000 × 0.0064 = ==Tk. 32==.'
      },
      {
        q: 'If the difference between CI and SI on a sum at 10% p.a. for 2 years is Tk. 150, what is the principal sum?',
        options: ['Tk. 12,000', 'Tk. 14,000', 'Tk. 15,000', 'Tk. 18,000'],
        ans: 2,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'D_2 = P(0.10)^2 = 0.01 P = 150 ⇒ P = [[150|0.01]] = ==Tk. 15,000==.'
      },
      {
        q: 'For a certain sum, the 2-year SI is Tk. 400 and the 2-year CI is Tk. 420. What is the annual interest rate?',
        options: ['5%', '8%', '10%', '12%'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'r = [[2(CI − SI)|SI]] × 100% = [[2(20)|400]] × 100% = ==10%==.'
      },
      {
        q: 'What is the difference between CI and SI on Tk. 10,000 for 3 years at 10% per annum?',
        options: ['Tk. 300', 'Tk. 310', 'Tk. 320', 'Tk. 331'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'D_3 = P(0.10)^2(3 + 0.10) = 10,000 × 0.01 × 3.1 = ==Tk. 310==.'
      },
      {
        q: 'A sum at simple interest amounts to Tk. 1,200 in 2 years and Tk. 1,500 in 5 years. What is the principal?',
        options: ['Tk. 900', 'Tk. 950', 'Tk. 1,000', 'Tk. 1,050'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'SI for 3 years = 1,500 − 1,200 = Tk. 300 ⇒ 1-year SI = Tk. 100. Principal = 1,200 − 2(100) = ==Tk. 1,000==.'
      },
      {
        q: 'A sum at compound interest amounts to Tk. 2,420 in 2 years and Tk. 2,662 in 3 years. What is the annual rate of interest?',
        options: ['8%', '10%', '11%', '12%'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Growth factor = [[2,662|2,420]] = 1.10 ⇒ r = (1.10 − 1) × 100% = ==10%==.'
      },
      {
        q: 'What is the compound amount of Tk. 16,000 after 9 months at 20% per annum compounded QUARTERLY?',
        options: ['Tk. 18,400', 'Tk. 18,522', 'Tk. 18,600', 'Tk. 19,200'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Quarterly rate = 20/4 = 5%; 9 months = 3 quarters. A = 16,000 × (1.05)^3 = 16,000 × 1.157625 = ==Tk. 18,522==.'
      },
      {
        q: 'What is the Effective Annual Rate (EAR) equivalent to a nominal rate of 10% p.a. compounded half-yearly?',
        options: ['10.00%', '10.25%', '10.50%', '10.75%'],
        ans: 1,
        tag: 'MTO',
        examTag: 'MTO',
        exp: 'EAR = (1 + 0.05)^2 − 1 = 1.1025 − 1 = ==10.25%==.'
      },
      {
        q: 'What is the Effective Annual Rate (EAR) of 12% nominal compounded semi-annually?',
        options: ['12.00%', '12.24%', '12.36%', '12.55%'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'EAR = (1 + 0.06)^2 − 1 = 1.1236 − 1 = ==12.36%==.'
      },
      {
        q: 'A man lends Tk. 10,000 in two parts: one at 8% p.a. and the rest at 12% p.a. (SI). If his total annual interest is Tk. 960, how much was lent at 8%?',
        options: ['Tk. 4,000', 'Tk. 5,000', 'Tk. 6,000', 'Tk. 6,500'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: 'Average rate = 960/10,000 = 9.6%. By alligation: (12 − 9.6) : (9.6 − 8) = 2.4 : 1.6 = 3 : 2. Sum at 8% = [[3|5]] × 10,000 = ==Tk. 6,000==.'
      },
      {
        q: 'Find the compound interest on Tk. 10,000 for 2.5 years at 10% per annum compounded annually.',
        options: ['Tk. 2,500', 'Tk. 2,605', 'Tk. 2,705', 'Tk. 2,750'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'A = 10,000 × (1.10)^2 × (1 + 0.5 × 0.10) = 12,100 × 1.05 = Tk. 12,705. CI = 12,705 − 10,000 = ==Tk. 2,705==.'
      },
      {
        q: 'What equal annual installment discharges a loan of Tk. 10,500 borrowed at 10% p.a. CI in 2 equal annual installments?',
        options: ['Tk. 5,775', 'Tk. 6,000', 'Tk. 6,050', 'Tk. 6,250'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '10,500 = X(210/121) ⇒ X = 10,500 × [[121|210]] = 50 × 121 = ==Tk. 6,050==.'
      },
      {
        q: 'What annual payment will discharge a debt of Tk. 6,450 due in 4 years at 5% simple interest?',
        options: ['Tk. 1,400', 'Tk. 1,500', 'Tk. 1,550', 'Tk. 1,600'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Due debt = nX + (rX/100) × n(n−1)/2 = 4X + 0.05X × 6 = 4.30X = 6,450 ⇒ X = [[6,450|4.30]] = ==Tk. 1,500==.'
      },
      {
        q: 'At what annual simple interest rate will Tk. 4,500 yield Tk. 1,350 interest in 3 years?',
        options: ['8%', '9%', '10%', '12%'],
        ans: 2,
        tag: 'Combined Bank Officer',
        examTag: 'Combined Bank Officer',
        exp: 'r = [[100 × SI|P × t]] = [[100 × 1,350|4,500 × 3]] = [[135,000|13,500]] = ==10%==.'
      },
      {
        q: 'In how many years will Tk. 2,000 amount to Tk. 2,420 at 10% p.a. compound interest (annual)?',
        options: ['1.5 years', '2 years', '2.5 years', '3 years'],
        ans: 1,
        tag: 'MTO',
        examTag: 'MTO',
        exp: '(1.10)^n = [[2,420|2,000]] = 1.21 = (1.10)^2 ⇒ n = ==2 years==.'
      },
      {
        q: 'If the ratio of 3-year CI − SI difference to 2-year CI − SI difference on a sum is 16 : 5, what is the annual rate of interest?',
        options: ['10%', '15%', '20%', '25%'],
        ans: 2,
        tag: 'IBA DU',
        examTag: 'IBA DU',
        exp: '[[D_3|D_2]] = 3 + [[r|100]] = [[16|5]] = 3.2 ⇒ [[r|100]] = 0.2 ⇒ r = ==20%==.'
      }
    ],
    written: [
      {
        q: 'The difference between the compound interest and simple interest on a certain sum of money for 3 years at 10% per annum is Tk. 930. (a) Find the principal sum. (b) Calculate the total CI and SI over 3 years. (c) Determine what the compound interest would have been over the first 1.5 years if compounded half-yearly at the same nominal rate.',
        marks: 10,
        framework: '1. Apply D_3 = P(r/100)^2(3 + r/100) to find P | 2. Compute 3-year SI and CI separately | 3. Set rate = 5%, periods = 3 for half-yearly CI over 1.5 years.',
        modelAnswer: `Given Data:
• r = 10% p.a., n = 3 years, D_3 = Tk. 930

Step 1 (Find principal P):
D_3 = P([[10|100]])^2 (3 + [[10|100]]) = P × 0.01 × 3.1 = 0.031 P
0.031 P = 930 ⇒ P = [[930|0.031]] = ==Tk. 30,000==

Step 2 (Compute 3-year SI and CI):
• SI = [[30,000 × 10 × 3|100]] = ==Tk. 9,000==
• A_3 = 30,000 × (1.10)^3 = 30,000 × 1.331 = Tk. 39,930
• CI = 39,930 − 30,000 = ==Tk. 9,930== (Check: 9,930 − 9,000 = Tk. 930 ✓)

Step 3 (1.5 years compounded half-yearly: rate = 5%, periods = 3):
• A = 30,000 × (1.05)^3 = 30,000 × 1.157625 = Tk. 34,728.75
• CI_half = 34,728.75 − 30,000 = ==Tk. 4,728.75==

Answer: (a) ==Tk. 30,000==; (b) SI ==Tk. 9,000==, CI ==Tk. 9,930==; (c) ==Tk. 4,728.75==`
      },
      {
        q: 'A woman invested a total of Tk. 50,000 in two fixed deposits: Scheme A pays 8% p.a. simple interest, and Scheme B pays 10% p.a. compound interest (compounded annually). After 2 years, she receives a combined total interest of Tk. 9,600. Find how much she invested in each scheme.',
        marks: 10,
        framework: '1. Let Scheme A = x, Scheme B = 50,000 − x | 2. Write 2-year SI% = 16% and 2-year CI% = 21% | 3. Solve linear equation 0.16x + 0.21(50,000 − x) = 9,600.',
        modelAnswer: `Given Data:
• Total invested = Tk. 50,000
• Scheme A (SI, 8%, 2 yrs) → total interest % = 16%
• Scheme B (CI, 10%, 2 yrs) → total interest % = (1.10)^2 − 1 = 21%
• Combined 2-year interest = Tk. 9,600

Step 1 (Set up linear equation):
Let x = amount in Scheme A; then (50,000 − x) = amount in Scheme B.
0.16x + 0.21(50,000 − x) = 9,600
0.16x + 10,500 − 0.21x = 9,600
−0.05x = −900
x = [[900|0.05]] = ==Tk. 18,000==

Step 2 (Find Scheme B investment):
Scheme B = 50,000 − 18,000 = ==Tk. 32,000==

Verification:
• Scheme A interest = 16% of 18,000 = Tk. 2,880
• Scheme B interest = 21% of 32,000 = Tk. 6,720
• Total = 2,880 + 6,720 = Tk. 9,600 ✓

Answer: Scheme A = ==Tk. 18,000==; Scheme B = ==Tk. 32,000==`
      },
      {
        q: 'A small enterprise takes a bank loan of Tk. 33,100 at 10% per annum compound interest, to be repaid in 3 equal annual installments at the end of Years 1, 2, and 3. (a) Find the amount of each annual installment. (b) Prepare a 3-year loan amortization schedule verifying the balance becomes zero. (c) Find the total interest paid.',
        marks: 10,
        framework: '1. Sum discounted PV terms X/1.1 + X/1.21 + X/1.331 = 33,100 | 2. Solve X cleanly | 3. Build year-by-year amortization table ending at 0.',
        modelAnswer: `Given Data:
• Loan P = Tk. 33,100, Rate R = 10% = 0.10, n = 3 equal installments

Step 1 (Set up Present Value equation):
33,100 = [[X|1.1]] + [[X|(1.1)^2]] + [[X|(1.1)^3]]
33,100 = X([[1000|1100]] + [[1000|1210]] + [[1000|1331]])
Note: [[1|1.1]] = [[1210|1331]], [[1|1.21]] = [[1100|1331]], [[1|1.331]] = [[1000|1331]]
33,100 = X([[1210 + 1100 + 1000|1331]]) = X([[3310|1331]])
X = 33,100 × [[1331|3310]] = 10 × 1,331 = ==Tk. 13,310==

Step 2 (3-Year Amortization Verification):
• Year 1: Opening = 33,100; Interest = 3,310; Payment = 13,310; Closing = 23,100
• Year 2: Opening = 23,100; Interest = 2,310; Payment = 13,310; Closing = 12,100
• Year 3: Opening = 12,100; Interest = 1,210; Payment = 13,310; Closing = ==0== ✓

Step 3 (Total interest paid):
• Total repaid = 3 × 13,310 = Tk. 39,930
• Total interest = 39,930 − 33,100 = ==Tk. 6,830== (Check: 3,310 + 2,310 + 1,210 = 6,830 ✓)

Answer: Installment = ==Tk. 13,310==; Total interest = ==Tk. 6,830==`
      },
      {
        q: 'An investor deposits Tk. 100,000 for 3 years in a corporate bond that offers variable annual compound interest rates of 6% in Year 1, 8% in Year 2, and 10% in Year 3. (a) Find the maturity value and total interest earned. (b) Find the constant equivalent annual compound rate (Effective Annual Growth Rate, approximately) that produces the same maturity value.',
        marks: 10,
        framework: '1. Multiply P × 1.06 × 1.08 × 1.10 step by step | 2. Subtract P for total interest | 3. Compute (A/P)^(1/3) − 1 and verify by cubing.',
        modelAnswer: `Given Data:
• P = Tk. 100,000
• Annual rates: r_1 = 6%, r_2 = 8%, r_3 = 10%

Step 1 (Compute maturity value A):
• End of Year 1 = 100,000 × 1.06 = Tk. 106,000
• End of Year 2 = 106,000 × 1.08 = Tk. 114,480
• End of Year 3 = 114,480 × 1.10 = ==Tk. 125,928==

Step 2 (Total compound interest):
CI = 125,928 − 100,000 = ==Tk. 25,928==

Step 3 (Equivalent constant annual compound rate r_eq):
(1 + r_eq)^3 = [[125,928|100,000]] = 1.25928
Test 8.0%: (1.08)^3 = 1.259712 (slightly above 1.25928)
Test 7.99%: (1.0799)^3 ≈ 1.25936
Test 7.988%: (1.07988)^3 ≈ 1.25929
∴ r_eq ≈ ==7.99% p.a.== (Notice geometric mean 7.99% < arithmetic mean 8.00%!)

Answer: (a) Maturity = ==Tk. 125,928==, CI = ==Tk. 25,928==; (b) Equivalent rate ≈ ==7.99% p.a.==`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
