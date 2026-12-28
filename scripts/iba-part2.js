// Bank & IBA Book 2 of 3: IBA & Bank Analytical Ability (Strictly English Medium) — Part 2 (Chapters 5–7)
// Reference: GMAT Official Guide (CR), Manhattan Prep CR, LSAT Logic Games & LR, R.S. Aggarwal (Verbal & Non-Verbal Reasoning), IBA DU / NSI AD / BB AD / Combined Bank SO / Petrobangla

const CHAPTERS_5_TO_7 = [
  // =========================================================================
  // CHAPTER 5: Must-Be-True Inference, Logical Flaws, Paradox & Parallel Reasoning
  // =========================================================================
  {
    id: 'iba-ch5-inference-flaws-paradox',
    title: 'Chapter 5: Inference, Paradox, Logical Flaws & Parallel Reasoning',
    textbook: 'GMAT Official Guide (CR) • Manhattan Prep CR • LSAT Logical Reasoning • IBA DU / NSI AD / BB AD',
    basicsBn: 'IBA ও ব্যাংক পরীক্ষার Critical Reasoning-এর দ্বিতীয় স্তম্ভ হলো **Inference, Paradox, Logical Flaws ও Parallel Reasoning**। এখানে মূল চারটি নিয়ম মনে রাখলেই ৯০% প্রশ্ন ভুলমুক্ত হবে: (১) **Must-Be-True Inference**-এ **Conservative Scope Rule** মেনে চলুন — `all, never, only, always` জাতীয় চরম শব্দ বাদ দিন, `some, may, at least one` জাতীয় নিরাপদ বাক্য বেছে নিন; (২) **Resolve the Paradox**-এ দুটি সত্য তথ্যকে **একসাথে সত্য রেখে** তৃতীয় একটি যুক্তি খুঁজে বের করুন (কোনো একটিকে অস্বীকার করবেন না!); (৩) **Logical Flaws**-এ জনপ্রিয় ফাঁদ যেমন *Base-Rate Neglect*, *Simpson’s Paradox*, *False Dilemma*, *Equivocation*, *Composition/Division* ধরতে শিখুন; (৪) **Parallel Reasoning**-এ বিষয়বস্তু নয়, বরং যুক্তির **গঠন (skeleton: P→Q, ¬Q⇒¬P)** হুবহু মিলিয়ে দেখুন!',
    sections: [
      {
        heading: 'Argument Anatomy & Must-Be-True Inference (Conservative Scope)',
        body: 'Unlike Strengthen, Weaken, or Assumption questions—which ask you to introduce *new* external facts—a **Must-Be-True (MBT) Inference** question treats the passage as 100% true and asks what **strictly follows** from those premises alone. A valid inference never stretches beyond the author’s evidence.',
        diagram: 'fig-iba-cr-structure',
        bullets: [
          '**Zero-New-Info Rule**: A valid inference is a logical recombination or restatement of given premises. If an option introduces a brand-new recommendation, prediction, or causal explanation not anchored in the text, eliminate it immediately.',
          '**Conservative Language Wins**: Prefer cautious, defensible quantifiers (`some`, `sometimes`, `may`, `at least one`, `not all`) over extreme absolutes (`all`, `none`, `only`, `never`, `always`, `must`, `solely`, `best`).',
          '**Scope-Shift Elimination**: Watch for subtle jumps from `most` to `all`, `many` to `most`, `some` to `many`, `correlation` to `causation`, or `a sample` to `the entire population`.',
          '**Could-Be-True vs Must-Be-True**: An option that is merely *consistent* with the passage fails MBT. Test every finalist by asking: *"Can I construct a scenario where all premises remain true, yet this option is FALSE?"* If yes, eliminate it.',
          '**Quantitative Combinations (Most + Most)**: If `most A are B` (>50%) and `most A are C` (>50%), then **at least some B are C** (because the two majorities inside `A` must overlap!). By contrast, `some A are B` + `some B are C` guarantees **zero** overlap.',
          '**Inference vs Main Conclusion**: Do not confuse a broad summary slogan with a strictly entailed deduction. In IBA passages, the correct MBT choice often looks surprisingly narrow and boring.'
        ]
      },
      {
        heading: 'Resolve / Explain the Paradox (Reconciling Two True Facts)',
        body: 'Paradox (or *Discrepancy*) questions present **two seemingly contradictory facts**—both explicitly stated as true—and ask you to supply a third fact that allows **both facts to coexist harmoniously**. Common contrast triggers include *yet, however, surprisingly, nevertheless, although, despite*.',
        bullets: [
          '**Preserve Both Sides**: Never pick an option that denies, minimizes, or contradicts either Fact 1 or Fact 2. The correct explanation must explain why Fact 1 **and** Fact 2 are simultaneously true.',
          '**Distinguish Two-Sided vs One-Sided Options**: A trap option often explains only Fact 1 (e.g., why sales grew) without addressing Fact 2 (why profit still fell). Always verify that the option bridges the **exact tension** between both clauses.',
          '**Profit = Revenue − Cost / Rate vs Volume**: When a paradox contrasts two percentages or totals, suspect a **hidden denominator, unit cost, or mix shift** (e.g., ticket price rose while volume dropped, or revenue rose while overhead spiked faster).',
          '**Third-Factor / Composition Shift**: Often the population changed between time periods (e.g., safety features were added yet accidents rose because drivers took riskier maneuvers, or average salary fell even though nobody got a pay cut because many low-paid interns were hired).',
          '**Self-Selection & Survivorship Bias**: Surprising survey results frequently stem from who responds or survives (e.g., older airplanes appear safer in records only because defective ones were retired years earlier).',
          '**Reconciliation Test**: Insert the candidate choice between Fact 1 and Fact 2 with the word *"because"*. If the resulting sentence removes the surprise smoothly, you have the winner.'
        ]
      },
      {
        heading: 'Classic Informal Logical Flaws & Rhetorical Fallacies',
        body: 'Flaw questions ask you to diagnose *how* an argument fails logically. Rather than relying on intuition, classify the error into standard formal or informal fallacy templates—IBA DU and NSI AD routinely recycle the exact same 10 patterns across banking, policy, and business contexts.',
        bullets: [
          '**Ad Hominem (Personal Attack)**: Rejecting a claim by attacking the speaker’s character, motive, wealth, or background instead of evaluating the evidence (e.g., *"Ignore Dr. Karim’s warning about debt; he himself took a car loan."*).',
          '**Straw Man**: Distorting, exaggerating, or oversimplifying an opponent’s position to make it easier to knock down (e.g., *"She opposes expanding one highway, so she wants to ban all vehicles."*).',
          '**Circular Reasoning (Begging the Question)**: Using the conclusion itself—often disguised in synonyms—as a premise to prove the conclusion (e.g., *"This policy is optimal because it is the best available choice."*).',
          '**False Dilemma (Either-Or Fallacy)**: Presenting only two extreme options when viable middle grounds or third alternatives exist (e.g., *"Either raise taxes 30% or shut down every public hospital."*).',
          '**Equivocation (Word-Shift Fallacy)**: Using the same word or phrase in two **different senses** within one argument (e.g., *"A feather is light; what is light cannot be dark; so a feather cannot be dark."*).',
          '**Hasty Generalization & Unrepresentative Sample**: Drawing a sweeping conclusion about an entire population from a tiny, self-selected, or biased sample (e.g., polling 12 shoppers outside a luxury mall to estimate national spending).'
        ]
      },
      {
        heading: 'Part-to-Whole, Causal & Scope Flaws',
        body: 'Beyond rhetorical attacks, high-difficulty IBA and BB AD passages embed subtle structural errors involving **group-versus-individual properties**, **causal direction**, and **burden-of-proof reversals**. Recognizing these pairs prevents misreading abstract answer choices.',
        bullets: [
          '**Fallacy of Composition (Part → Whole)**: Assuming that what is true of each individual part must be true of the entire group (e.g., *"Each player on the team is a superstar, so the team must win the championship."* — ignores teamwork!).',
          '**Fallacy of Division (Whole → Part)**: Assuming that what is true of the whole group must hold for every single member (e.g., *"That bank earns record profits, so every branch must be profitable."*).',
          '**Post Hoc / Correlation ≠ Causation**: Assuming that because Event B followed Event A (or correlated with A), A caused B. Always check for **reverse causation** (`B → A`) or a **common third cause** (`Z → A` and `Z → B`).',
          '**Appeal to Ignorance (Absence of Evidence)**: Concluding a claim is **true** merely because no one disproved it—or **false** merely because no one proved it (e.g., *"No audit found fraud yet, so fraud is impossible."*).',
          '**Tu Quoque (Hypocrisy Fallacy)**: Dismissing someone’s advice because their own behavior fails to match it. Even a smoker can validly prove that smoking harms lungs.',
          '**Slippery Slope & Confusing Necessary vs Sufficient**: Claiming one modest step inevitably triggers an extreme catastrophe, or mistaking a *required* condition (`only if`) for a *guarantee* (`if`).'
        ]
      },
      {
        heading: 'Quantitative Flaws: Base-Rate Neglect & Simpson’s Paradox',
        body: 'Because IBA and Bangladesh Bank tests blend English reasoning with numerical literacy, **statistical flaws** appear constantly in both MCQs and analytical written exams. Two pitfalls dominate: ignoring the **base rate** (prior probability) and reversing conclusions across **aggregated vs stratified groups**.',
        bullets: [
          '**Base-Rate Neglect**: Judging probability solely from a test’s accuracy (`90%`) while ignoring how rare the underlying event is (`1%` prevalence). Even with a `5%` false-positive rate, most positive results from a rare-disease screen are **false alarms**!',
          '**Bayes Check Formula**: `P(Event | Positive) = True Positives / (True Positives + False Positives)`. Always construct a concrete `10,000`-person table to defeat intuition traps in under 30 seconds.',
          '**Numbers vs Percentages Confusion**: A `50%` drop in one branch and a `50%` rise in another do **not** cancel out if their starting bases differ; similarly, doubling from `2` to `4` is a `100%` jump on a tiny base.',
          '**Simpson’s Paradox**: A trend or winner appearing in **every individual subgroup** completely **reverses** when the subgroups are combined into one overall total! This happens whenever group sizes/weights are severely imbalanced.',
          '**Denominator & Per-Capita Neglect**: Comparing total bank defaults across districts without dividing by total loans issued confuses sheer size with riskiness.',
          '**Regression to the Mean**: Extreme outliers naturally drift closer to average on the next measurement purely by chance—crediting an intervention for that rebound is a classic causal flaw.'
        ]
      },
      {
        heading: 'Parallel Reasoning & Principle Application',
        body: '**Parallel Reasoning** questions ask you to match the exact **logical blueprint** (not the topic!) of a stimulus argument. **Principle Application** questions ask you either to extract a general governing rule from a case or to apply a given rule cleanly to a new scenario.',
        bullets: [
          '**Abstract into Symbols First**: Replace nouns with letters (`A, B, C`). For example, *"All export banks are regulated; Delta Bank is not regulated; hence Delta Bank is not an export bank"* becomes `All E are R; ¬R(D) ⇒ ¬E(D)` (valid Modus Tollens).',
          '**4-Point Parallel Checklist**: Match (1) **Validity** (valid matches valid; flawed matches flawed!), (2) **Conclusion force** (`must`, `probably`, `should`, `cannot`), (3) **Quantifiers** (`all`, `most`, `some`, `none`), and (4) **Logical connectors** (`and/or`, `if/only if`, negation placement).',
          '**Ignore Surface Topic Decoys**: Test setters deliberately place an option sharing the stimulus’s *subject matter* (e.g., banks or medicine) with a **wrong structure**—treat topic similarity as a red flag.',
          '**Parallel Flaw Rule**: If the stimulus commits *Affirming the Consequent* (`P → Q, Q ⊢ P`), reject every logically valid option immediately and pick the choice committing the exact same **converse error**.',
          '**Principle Matching (Sufficient vs Necessary)**: Read whether the principle gives a *sufficient* trigger (*"Whenever X happens, Y is justified"*) or a *necessary* hurdle (*"Y is justified ONLY IF X holds"*). Never reverse the arrow!',
          '**Complete Coverage Check**: In Principle Application, verify that the chosen situation satisfies **every** clause connected by `AND` (missing even one disqualifies the option).'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 5.1: Must-Be-True Quantifier & Scope Strength Matrix',
        headers: ['Language Type', 'Examples in Options', 'MBT Verdict', 'Key Logical Implication'],
        rows: [
          ['Absolute Positive', 'all, always, every, exclusively', 'Usually Eliminate', 'Requires 100% proof with zero exceptions'],
          ['Absolute Negative', 'none, never, impossible, no', 'Usually Eliminate', 'One counterexample destroys it'],
          ['Superlative / Unique', 'only, solely, best, most effective', 'High-Risk Trap', 'Passage rarely rules out all alternatives'],
          ['Value / Action Claim', 'should, ought to, must enact', 'Trap in MBT', 'Facts alone cannot prove a recommendation'],
          ['Strong Majority', 'most, the majority of (>50%)', 'Needs Exact Proof', 'Most A are B + Most A are C ⇒ Some B are C'],
          ['Moderate Frequency', 'often, typically, likely, generally', 'Test Carefully', 'Must match premise probability wording'],
          ['Existential Safe', 'some, at least one, sometimes', 'Often Correct', 'True whenever 1 or more cases exist'],
          ['Possibility Safe', 'may, might, can, not necessarily', 'Often Correct', 'Safely avoids overclaiming beyond text'],
          ['Negated Universal', 'not all, not every, not always', 'Equivalent to Some Not', 'Needs just a single exception to hold']
        ]
      },
      {
        title: 'Table 5.2: Top 10 Logical Flaws & Instant Recognition Triggers',
        headers: ['Flaw / Fallacy', 'Core Structural Error', 'Spot-the-Clue Signal', 'Classic Quick Example'],
        rows: [
          ['Ad Hominem', 'Attacks arguer, not claim', 'Ignores data; cites motive/flaw', 'Rejecting a budget because author is rich'],
          ['Straw Man', 'Distorts opposing view', 'Extreme parody of mild claim', 'Less tax ⇒ wants zero public roads'],
          ['Circular Reasoning', 'Premise assumes conclusion', 'Synonyms repeat main claim', 'Fair law because it treats all fairly'],
          ['False Dilemma', 'Only 2 extreme choices', 'Either X or Y (ignores Z)', 'Expand factory or go bankrupt'],
          ['Equivocation', 'Shifts meaning of one term', 'Same word, 2 definitions', 'Law of gravity vs legal statute'],
          ['Hasty Generalization', 'Too small / biased sample', 'A few cases ⇒ all cases', '3 complaints ⇒ bad bank overall'],
          ['Composition', 'Part property ⇒ Whole', 'Each member ⇒ whole team', 'All cheap parts ⇒ cheap jet'],
          ['Division', 'Whole property ⇒ Part', 'Group avg ⇒ every member', 'Rich city ⇒ every resident rich'],
          ['Base-Rate Neglect', 'Ignores prior prevalence', 'Accuracy% without rarity%', '90% test ⇒ 90% sick probability'],
          ['Simpson’s Paradox', 'Aggregate flips subgroups', 'Unbalanced group weights', 'Beats in A & B, loses combined']
        ]
      },
      {
        title: 'Table 5.3: Question-Type Attack Playbook (CR Part 2)',
        headers: ['Question Type', 'Goal / Task', 'New Info Allowed?', 'Primary Elimination Test'],
        rows: [
          ['Must-Be-True (MBT)', 'Deduce what strictly follows', 'No (strictly closed)', 'Can premises be true & option false?'],
          ['Most Strongly Supported', 'Find best-backed soft inference', 'No (minimal leap)', 'Eliminate extreme & out-of-scope claims'],
          ['Resolve the Paradox', 'Reconcile 2 true surprises', 'Yes (bridging fact)', 'Reject options denying Fact 1 or Fact 2'],
          ['Identify the Flaw', 'Name the reasoning mistake', 'No (diagnose error)', 'Check every clause matches argument text'],
          ['Parallel Reasoning', 'Match valid/flawed skeleton', 'N/A (match structure)', 'Match validity, force, quantifier, links'],
          ['Parallel Flaw', 'Match exact same error', 'N/A (match flaw)', 'Drop all valid choices immediately'],
          ['Principle (Extract)', 'Derive general rule from case', 'Yes (abstract rule)', 'Must stay broad yet cover key tension'],
          ['Principle (Apply)', 'Apply stated rule to case', 'Yes (new scenario)', 'Check ALL necessary/AND conditions'],
          ['Point at Issue', 'Find exact Yes vs No clash', 'No (both must address)', 'Speaker 1 says Yes, Speaker 2 says No']
        ]
      }
    ],
    formulas: [
      { name: 'Bayes Posterior (Base-Rate Rule)', eq: 'P(D ∣ +) = [[P(+)_true|P(+)_true + P(+)_false]] = [[p × s|p × s + (1 − p) × f]]', note: 'p = prevalence (base rate), s = sensitivity, f = false-positive rate.' },
      { name: 'False-Positive Rate Link', eq: 'f = 1 − Specificity', note: '95% specificity means 5% of healthy individuals still test positive.' },
      { name: 'Combined Weighted Rate (Simpson’s Check)', eq: 'R_total = [[n_1 r_1 + n_2 r_2|n_1 + n_2]]', note: 'Aggregate rate can invert subgroup winners when n_1 and n_2 differ sharply.' },
      { name: 'Simpson’s Paradox Condition', eq: 'r_A1 > r_B1  and  r_A2 > r_B2,  yet  R_A < R_B', note: 'Requires heavily skewed subgroup weights between A and B.' },
      { name: 'Most-Plus-Most Overlap Lower Bound', eq: 'n(B ∩ C) ≥ n(B) + n(C) − n(A) > 0', note: 'When B, C ⊆ A and both exceed 50% of A, overlap is guaranteed.' },
      { name: 'Percentage Point vs Relative %', eq: 'Rel% = [[New − Old|Old]] × 100%', note: 'Rising from 2% to 4% is +2 percentage points, or +100% relative.' },
      { name: 'Total Profit Reconciliation', eq: 'Profit = (Price − Unit Cost) × Volume − Fixed Cost', note: 'Primary lens for business paradoxes where sales rise but profit drops.' },
      { name: 'Rate vs Volume Decomposition', eq: 'Total Events = Event Rate × Exposure Base', note: 'More total crashes can coexist with safer cars if total miles surge.' },
      { name: 'Expected Value Check', eq: 'EV = p × Gain − (1 − p) × Loss', note: 'Defeats flawed arguments citing only huge payoff while ignoring low probability p.' },
      { name: 'Part-to-Whole Sample Ratio', eq: 'Coverage = [[Sample Size|Population Size]]', note: 'Small unrepresentative samples fuel hasty generalization errors.' }
    ],
    workedExamples: [
      {
        title: 'Example 5.1: Must-Be-True Inference (Most + Most Overlap)',
        problem: 'At Horizon Bank, more than `60%` of senior analysts hold a CFA charter, and more than `55%` of senior analysts speak fluent French. Every senior analyst who holds a CFA charter receives an annual research stipend. Which statement MUST be true?',
        diagram: 'fig-iba-cr-structure',
        steps: `Given:
Let total senior analysts = \`100\` (for concrete testing).
• CFA holders > \`60\` (so at least \`61\`).
• Fluent French speakers > \`55\` (so at least \`56\`).
• All CFA holders receive a research stipend.

Rule:
Apply the overlap lower-bound formula: \`n(B ∩ C) ≥ n(B) + n(C) − n(A)\`.

Step 1 — Check minimum overlap between CFA and French:
Minimum overlap = \`61 + 56 − 100 = 17\` (at least \`15%\` strictly!).
So at least some senior analysts both hold a CFA charter AND speak French.

Step 2 — Chain the universal premise:
Since *every* CFA holder receives a research stipend, those overlapping analysts (CFA + French) MUST also receive the research stipend.

Step 3 — Test extreme decoys:
• *"Most French-speaking analysts hold a CFA charter"* → FALSE possible! (Out of \`56\` French speakers, as few as \`17\` could hold CFA, which is only ~\`30%\`.)
• *"Only CFA holders receive stipends"* → Unstated scope jump!

Answer: ==At least some senior analysts who speak fluent French receive an annual research stipend.==`,
        shortcut: 'Convert percentages to a group of `100`: `60% + 55% − 100% = 15%` must overlap! Immediately reject any choice using "most" or "only" for the reverse link.'
      },
      {
        title: 'Example 5.2: Resolve the Paradox (Rising Rate vs Falling Total)',
        problem: 'Between 2023 and 2025, Metro Transit increased the frequency of safety inspections on its buses and reduced the *accident rate per million kilometers* by `30%`. Surprisingly, the *total number of bus accidents* reported by Metro Transit *increased* by `12%` over the same period. Identify the fact that best resolves this paradox.',
        steps: `Given:
• Fact 1: Accident rate per million km fell by \`30%\` (\`0.70 × old rate\`).
• Fact 2: Total accidents rose by \`12%\` (\`1.12 × old total\`).

Rule:
Use \`Total Accidents = Accident Rate × Total Kilometers Driven\`.
Both facts remain simultaneously true if the hidden exposure base (\`km driven\`) expanded sharply!

Step 1 — Compute required expansion in kilometers driven:
Let old rate = \`r\`, old distance = \`d\`, old accidents = \`r × d\`.
New accidents = \`(0.70 r) × d_new = 1.12 (r × d)\`.

Step 2 — Solve for [[d_new|d]]:
[[d_new|d]] = [[1.12|0.70]] = 1.60  ⇒  \`+60%\` increase in kilometers!

Step 3 — Evaluate candidate explanations:
• *"Inspections were poorly funded"* → Contradicts Fact 1 (rate fell 30%).
• *"Metro Transit expanded its network, increasing total bus kilometers driven by 60%"* → Explains BOTH Fact 1 and Fact 2 mathematically!

Answer: ==Metro Transit expanded its routes so that total kilometers driven increased by 60%.==`,
        shortcut: 'Whenever a **rate drops** while the **total rises**, immediately hunt for an option showing the **denominator (volume/distance/population)** grew even faster: `1.12 / 0.70 = 1.60` (+60%).'
      },
      {
        title: 'Example 5.3: Diagnosing a Subtle Logical Flaw (Composition vs Equivocation)',
        problem: 'Argument: *"Every single policy proposed by the committee is affordable on its own, costing less than 0.5% of the annual budget. Therefore, implementing all 40 proposed policies simultaneously will easily be affordable for the ministry."* Identify the exact logical flaw and show why the conclusion fails.',
        steps: `Given:
• Premise: Each of \`40\` individual policies costs \`< 0.5%\` of the annual budget.
• Conclusion: All \`40\` policies together are easily affordable.

Rule:
Check whether a property of *each individual part* safely transfers to the *sum of all parts*.

Step 1 — Quantify the hidden sum:
Suppose each policy costs \`0.45%\` of the budget (individually affordable!).
Combined cost = \`40 × 0.45% = 18%\` of the entire annual budget!
(Even closer to the limit, \`40 × 0.49% = 19.6%\`—a massive discretionary burden!)

Step 2 — Name the structural error:
Individual affordability does NOT guarantee collective affordability when items compete for the same finite budget pool.
This is the classic **Fallacy of Composition** (part-to-whole error).

Answer: ==Fallacy of Composition — assuming that what holds for each policy individually must hold for all 40 policies combined.==`,
        shortcut: 'Spot the trigger: *"each/every individual X is ... ⇒ therefore the entire group/combination is ..."*. That jump from part to whole is almost always **Composition**!'
      },
      {
        title: 'Example 5.4: Base-Rate Neglect Using a 10,000-Person Table',
        problem: 'A rare fraud pattern occurs in `1%` of bank transactions (`1` in `100`). An automated AI detector catches `90%` of fraudulent transactions (sensitivity = `90%`) and falsely flags `5%` of legitimate transactions (false-positive rate = `5%`). If a transaction is flagged by the AI, what is the actual probability that it is genuinely fraudulent?',
        steps: `Given:
• Prevalence \`p = 1% = 0.01\`
• Sensitivity \`s = 90% = 0.90\`
• False-positive rate \`f = 5% = 0.05\`
Assume \`10,000\` total transactions.

Rule:
Bayes Posterior: \`P(Fraud ∣ Flagged) = [[True Positives|True Positives + False Positives]]\`

Step 1 — Split the 10,000 transactions:
• Truly fraudulent = \`1% × 10,000 = 100\`
• Truly legitimate = \`99% × 10,000 = 9,900\`

Step 2 — Apply AI flag rates to each group:
• True Positives (fraud flagged) = \`90% × 100 = 90\`
• False Positives (legit flagged) = \`5% × 9,900 = 495\`
• Total Flagged = \`90 + 495 = 585\`

Step 3 — Compute posterior probability:
P(Fraud ∣ Flagged) = [[90|585]] = [[2|13]] ≈ 15.38%

Answer: ==[[2|13]] (approximately 15.38%)== — NOT 90%!`,
        shortcut: 'Never pick `90%`! Multiply `10,000` mentally: `90` real hits vs `495` false alarms ⇒ `90 / 585 ≈ 15.4%`. Rare events swamp even sharp detectors with false positives.'
      },
      {
        title: 'Example 5.5: Simpson’s Paradox Verification & Parallel Reasoning',
        problem: 'Two job-training programs report placement rates:\n• Program A: Freshers `18/20` (`90%`), Experienced `20/80` (`25%`).\n• Program B: Freshers `40/50` (`80%`), Experienced `10/50` (`20%`).\nShow how Program B achieves a higher *overall* placement rate despite performing worse in *both* categories, and state the flaw in claiming *"Program B is better overall."*',
        steps: `Given:
Program A: \`18/20\` freshers + \`20/80\` experienced (total = \`100\` trainees).
Program B: \`40/50\` freshers + \`10/50\` experienced (total = \`100\` trainees).

Rule:
Compare subgroup rates AND overall weighted rate: \`R_total = [[Total Placed|Total Trainees]]\`.

Step 1 — Verify subgroup winner:
• Freshers: Program A = \`90%\` vs Program B = \`80%\` (A wins!)
• Experienced: Program A = \`25%\` vs Program B = \`20%\` (A wins!)

Step 2 — Compute overall combined placement rates:
• Program A: [[18 + 20|20 + 80]] = [[38|100]] = 38%
• Program B: [[40 + 10|50 + 50]] = [[50|100]] = 50%

Step 3 — Identify the structural paradox:
Program A’s trainee pool is \`80%\` experienced candidates (the harder group to place), whereas Program B’s pool is \`50%\` freshers (the easier group to place).
The skewed trainee mix flips the ranking in aggregate.

Answer: ==Program B wins overall (50% vs 38%) despite losing both subgroups (Simpson’s Paradox caused by skewed candidate mix).==`,
        shortcut: 'Before trusting any aggregate average, check **group weights**! Here A carries `80%` weight in the low-rate category while B carries only `50%`—classic Simpson’s Paradox!'
      }
    ],
    setterTraps: [
      'Extreme-Word MBT Trap: In Must-Be-True questions, choices containing `all`, `never`, `always`, `only`, or `must` are wrong roughly 85% of the time unless directly quoted by an absolute premise (বাংলা সতর্কতা: `সব/কখনোই না/একমাত্র` থাকলে দুবার যাচাই করুন!).',
      'One-Sided Paradox Trap: An option that brilliantly explains Fact 1 while silently ignoring Fact 2—or worse, claiming Fact 2 was miscounted—never resolves a true paradox.',
      'Reversing `Most` Statements: *"Most bankers read newspapers"* does NOT imply *"Most newspaper readers are bankers"*! That classic reversal fails whenever the newspaper group is vastly larger than bankers.',
      'Base-Rate Confusion: Confusing `P(Positive | Disease) = 90%` with `P(Disease | Positive)` is called the *prosecutor’s fallacy*—it routinely traps candidates in IBA and BB AD data-interpretation arguments.',
      'Topic-Match Decoy in Parallel Reasoning: Options sharing the exact same subject (e.g., inflation, doctors, banks) are frequently deliberate structural mismatches. Strip nouns to `A, B, C` before choosing.',
      'Simpson’s Paradox Aggregate Trap: Concluding Branch X outperforms Branch Y purely from a higher combined success rate ignores confounding subgroup proportions (e.g., easy vs risky applicants).'
    ],
    uncommonFramework: '5-Step Attack Framework for Unseen IBA / NSI AD Written Analytical Reasoning (Ch. 5):\n1) Separate Structure from Story: Underline the Conclusion, bracket every Premise, and circle scope qualifiers (`most`, `some`, `only`, `rate`, `total`).\n2) Test Inference Strictness: For MBT prompts, verify every noun and quantifier inside your conclusion is 100% entailed with zero outside assumptions.\n3) Diagnose Paradoxes Quantitatively: Write the governing equation (`Profit = Rev − Cost`, `Total = Rate × Base`, or weighted average) to pinpoint the missing third variable.\n4) Classify the Flaw Explicitly: Name the fallacy (e.g., Base-Rate Neglect, Simpson’s Paradox, Composition, False Dilemma) AND state a concrete counterexample proving premises can be true while conclusion is false.\n5) Re-verify Parallel Structure: Map both arguments into symbols (`All A are B; ¬B ⇒ ¬A`) and confirm validity status, quantifier strength, and connector logic align identically.',
    mcqs: [
      {
        q: 'Premises: All export-oriented textile mills comply with ISO standards. Some ISO-compliant factories in Gazipur receive green financing. Which statement MUST be true?',
        options: [
          'All export-oriented textile mills receive green financing.',
          'Some factories in Gazipur are export-oriented textile mills.',
          'Some factories receiving green financing comply with ISO standards.',
          'No non-export factory receives green financing.'
        ],
        ans: 2,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Given: *Some ISO-compliant factories in Gazipur receive green financing.* Converting this `Some X are Y` statement gives `Some Y are X`: ==Some factories receiving green financing comply with ISO standards.== Options (A), (B), and (D) force unstated overlaps.'
      },
      {
        q: 'Most senior auditors at Apex Firm have a CPA license, and most senior auditors at Apex Firm speak English fluently. Which MUST follow?',
        options: [
          'All CPA holders speak English fluently.',
          'Most fluent English speakers at Apex Firm have a CPA license.',
          'At least one senior auditor holds a CPA license and speaks English fluently.',
          'No senior auditor lacks both skills.'
        ],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Two majorities (`> 50%` each) drawn from the same finite group (`senior auditors`) must overlap by at least `1` member. Thus ==at least one senior auditor holds a CPA license and speaks English fluently.== Option (D) fails because with `51%` holding CPA and `51%` speaking English (maximum union `100%`, minimum union `51%`), up to `49%` could lack both skills!'
      },
      {
        q: 'Every branch manager who exceeded the Q4 deposit target was invited to the Dhaka summit. Tariq was not invited to the Dhaka summit. Which MUST be true?',
        options: [
          'Tariq is not a branch manager.',
          'If Tariq is a branch manager, he did not exceed the Q4 deposit target.',
          'Tariq exceeded the target in Q3 instead.',
          'Only branch managers who exceeded the target attended the summit.'
        ],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Rule: `(Branch Manager ∧ Exceeded Q4) → Invited`. Contrapositive of `¬Invited` is `¬(Branch Manager ∧ Exceeded Q4) ≡ ¬Branch Manager ∨ ¬Exceeded Q4`, which equals: ==If Tariq is a branch manager, he did not exceed the Q4 deposit target.== Option (A) ignores he might be a manager who missed the target.'
      },
      {
        q: 'A survey showed that readers who own more than 50 books earn higher average incomes than readers who own fewer than 10 books. Which inference is SAFEST (most conservative)?',
        options: [
          'Buying more than 50 books directly causes income to rise.',
          'Every person owning 50+ books earns more than every person owning fewer than 10 books.',
          'In the surveyed group, owning more than 50 books is associated with higher average income.',
          'People earning lower incomes should spend their savings on books.'
        ],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'MBT rejects causal leaps (A), universal absolutes (B), and policy recommendations (D). Only the conservative restatement strictly follows: ==In the surveyed group, owning more than 50 books is associated with higher average income.=='
      },
      {
        q: 'Airline X raised its average ticket fare by 20% last year and carried 15% fewer passengers than the previous year. Yet Airline X’s total passenger ticket revenue rose slightly. Which best resolves this paradox?',
        options: [
          'Competing airlines lowered their fares slightly last year.',
          'Fuel prices dropped dramatically during the year.',
          'Revenue equals fare times passengers, and 1.20 × 0.85 equals 1.02 (+2% net revenue).',
          'Passengers preferred direct flights over connecting routes.'
        ],
        ans: 2,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Check the math: `New Revenue = 1.20 × 0.85 × Old Revenue = 1.02 × Old Revenue`, a **`+2%` gain**! Fuel prices affect *profit*, not *ticket revenue*. Hence ==Revenue equals fare times passengers, and 1.20 × 0.85 equals 1.02 (+2% net revenue).=='
      },
      {
        q: 'A city introduced mandatory helmets for cyclists, and the severity of head injuries per crash fell sharply. However, total cycling-related hospitalizations rose 18% the following year. Which best explains both facts?',
        options: [
          'Helmets were actually defective in most crashes.',
          'Total number of people cycling doubled that year, greatly increasing total crash exposure.',
          'Hospitals started refusing to treat minor bicycle scrapes.',
          'Most motorists obeyed lower speed limits.'
        ],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Per-crash injury severity fell, yet total hospitalizations rose. Both remain true if total cyclists—and hence total crashes—surged sharply. Option (A) contradicts the premise. Correct answer: ==Total number of people cycling doubled that year, greatly increasing total crash exposure.=='
      },
      {
        q: 'Even though Delta Bank gave zero raises and cut zero jobs during 2025, its average employee salary fell by 12% by December 2025. Which resolves this paradox?',
        options: [
          'Inflation eroded employees’ real purchasing power by 12%.',
          'Several senior vice presidents resigned and were replaced by a large cohort of entry-level interns.',
          'Delta Bank earned lower net interest income in 2025.',
          'A rival bank raised salaries across the industry.'
        ],
        ans: 1,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'A nominal average can fall without cutting any existing employee’s pay if the *composition* shifts downward (replacing high earners or hiring many junior staff). Thus ==Several senior vice presidents resigned and were replaced by a large cohort of entry-level interns.=='
      },
      {
        q: 'Despite introducing high-efficiency LED streetlights that use 50% less electricity per bulb, Town M’s total streetlight electricity bill remained unchanged. Which explains this?',
        options: [
          'Town M doubled the total number of streetlights across newly built neighborhoods.',
          'LED bulbs last five times longer than older sodium bulbs.',
          'Electricity bills are paid quarterly instead of monthly.',
          'Shopkeepers also switched to LED signage.'
        ],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '`Total Power = Bulbs × Watts per Bulb`. Halving watts (`0.5×`) while doubling bulb count (`2×`) yields `2 × 0.5 = 1.0`—unchanged bill! Hence ==Town M doubled the total number of streetlights across newly built neighborhoods.=='
      },
      {
        q: '"We should reject economist Rahman’s proposal to cut corporate subsidies because Rahman owns shares in two foreign funds." Which logical fallacy is committed?',
        options: ['Straw Man', 'False Dilemma', 'Equivocation', 'Ad Hominem'],
        ans: 3,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'The speaker dismisses the economic merits of Rahman’s proposal solely by attacking his personal financial ties/motive—the textbook definition of ==Ad Hominem==.'
      },
      {
        q: '"Senator Khan argues we should pause building one new coal plant until emissions filters are tested. Clearly, Senator Khan wants to throw the entire nation back into the dark ages without electricity." This is an example of:',
        options: ['Circular Reasoning', 'Slippery Slope', 'Division', 'Straw Man'],
        ans: 3,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Pausing *one* plant for testing is wildly exaggerated into wanting *zero electricity nationwide* to make it easy to mock. That distortion of an opponent’s position is a ==Straw Man==.'
      },
      {
        q: '"Either we eliminate all import tariffs immediately or our manufacturing sector will collapse completely." Which fallacy appears here?',
        options: ['False Dilemma', 'Composition', 'Hasty Generalization', 'Equivocation'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Forcing only two extreme possibilities while ignoring gradual reductions, targeted tariffs, or subsidies is a ==False Dilemma==.'
      },
      {
        q: '"All financial regulations serve the public interest because they are rules specifically designed to benefit society." This argument commits:',
        options: ['Ad Hominem', 'Circular Reasoning', 'Post Hoc Ergo Propter Hoc', 'Tu Quoque'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '"Serve the public interest" and "benefit society" mean essentially the same thing—the conclusion is simply restated as its own premise. That is ==Circular Reasoning== (begging the question).'
      },
      {
        q: '"Banks must be safe places to store cash, and a riverbank is a bank; therefore, storing cash on a riverbank is safe." This error is:',
        options: ['Equivocation', 'False Dilemma', 'Division', 'Composition'],
        ans: 0,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'The word *bank* shifts meaning from "financial institution" to "edge of a river" mid-argument. Exploiting dual word meanings is ==Equivocation==.'
      },
      {
        q: '"Every individual violinist in the orchestra plays brilliantly alone; therefore, the orchestra as a whole must deliver a flawless symphony." Which flaw occurs?',
        options: ['Fallacy of Division', 'Base-Rate Neglect', 'Ad Hominem', 'Fallacy of Composition'],
        ans: 3,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Inferring a property of the *whole ensemble* (coordination, harmony) from properties of each *individual part* commits the ==Fallacy of Composition==.'
      },
      {
        q: '"Zenith Conglomerate posted Tk. 500 crore in annual profit, so its rural branch in Sylhet must be profitable." This argument commits:',
        options: ['Fallacy of Composition', 'Circular Reasoning', 'Straw Man', 'Fallacy of Division'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Reversing Composition—assuming a property of the *whole company* must apply to *every single branch*—is the ==Fallacy of Division==.'
      },
      {
        q: 'A disease affects 2% of a population of 1,000 people. A test correctly detects 95% of sick people (19 of 20) and falsely flags 10% of healthy people (98 of 980). If a randomly tested person gets a positive result, what is the approximate probability they actually have the disease?',
        options: ['95.0%', '50.0%', '2.0%', '16.2%'],
        ans: 3,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'True positives = `19`. False positives = `98`. Total positives = `19 + 98 = 117`.\n`P(Sick ∣ +)` = [[19|117]] ≈ `0.1624` = ==16.2%==.\nAssuming `95%` is classic base-rate neglect!'
      },
      {
        q: 'Consider promotion rates in two departments:\nDept A: Junior 9/10 (90%), Senior 10/40 (25%).\nDept B: Junior 32/40 (80%), Senior 2/10 (20%).\nWhich statement is TRUE?',
        options: [
          'Dept A wins both ranks (90% > 80%, 25% > 20%), yet Dept B has a higher overall rate (68% vs 38%).',
          'Dept A has a higher promotion rate in both ranks AND overall.',
          'Dept B has a higher promotion rate in both junior and senior ranks.',
          'Both departments have identical overall promotion rates (50%).'
        ],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Dept A overall = [[9 + 10|10 + 40]] = [[19|50]] = `38%`.\nDept B overall = [[32 + 2|40 + 10]] = [[34|50]] = `68%`.\nClassic Simpson’s Paradox: ==Dept A wins both ranks (90% > 80%, 25% > 20%), yet Dept B has a higher overall rate (68% vs 38%).=='
      },
      {
        q: 'Stimulus: "If a shipment clears customs on time, the warehouse dispatches it immediately. This shipment was NOT dispatched immediately. Therefore, it did not clear customs on time." Which parallels this reasoning?',
        options: [
          'If it rains, the pitch gets wet. The pitch is wet. So it rained.',
          'If a loan defaults, collateral is seized. Collateral was not seized. So the loan did not default.',
          'If a loan defaults, collateral is seized. The loan did not default. So collateral was not seized.',
          'All bonds carry interest. This asset is a stock. So it carries no interest.'
        ],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Stimulus form: `P → Q; ¬Q ⊢ ¬P` (valid Modus Tollens).\n(A) is Affirming the Consequent (invalid). (C) is Denying the Antecedent (invalid).\n(B) is exact Modus Tollens: ==If a loan defaults, collateral is seized. Collateral was not seized. So the loan did not default.=='
      },
      {
        q: 'Stimulus (Flawed): "Every student who studies rigorously passes the exam. Rafiq passed the exam. Therefore, Rafiq studied rigorously." Which option commits the EXACT same flaw?',
        options: [
          'If inflation spikes, the central bank raises rates. The central bank raised rates; therefore, inflation spiked.',
          'If inflation spikes, the central bank raises rates. Rates were not raised; therefore, inflation did not spike.',
          'All commercial banks report quarterly. Sonali Bank is a commercial bank; therefore, it reports quarterly.',
          'If a firm invests in R&D, innovation rises. This firm cut R&D; therefore, innovation fell.'
        ],
        ans: 0,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Stimulus commits *Affirming the Consequent* (`P → Q; Q ⊢ P`). Options (B) and (C) are valid; (D) is Denying the Antecedent. Only (A) commits the exact same converse error: ==If inflation spikes, the central bank raises rates. The central bank raised rates; therefore, inflation spiked.=='
      },
      {
        q: 'Principle: "A bank may waive a late-payment penalty ONLY IF the customer notifies the branch before the due date AND maintains a zero-default record for the prior 12 months." Which action strictly conforms to this principle?',
        options: [
          'Waiving the penalty for a customer with a clean 12-month record who called two days after the due date.',
          'Waiving the penalty for a customer who notified the branch before the due date despite missing one payment 6 months ago.',
          'Refusing to waive the penalty for a customer who notified the branch early but had one default 8 months ago.',
          'Waiving the penalty for every VIP account holder automatically.'
        ],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Because both conditions are linked by `AND` as necessary requirements (`only if`), failing *either* condition forbids a waiver. In (C), the customer failed the clean 12-month record, so refusing the waiver conforms strictly: ==Refusing to waive the penalty for a customer who notified the branch early but had one default 8 months ago.=='
      }
    ],
    written: [
      {
        q: 'Critique the following editorial claim: "In 2025, Region X saw 40% more corporate cybersecurity breaches reported than Region Y. Clearly, companies in Region X have far weaker digital security systems than those in Region Y." Identify at least three distinct logical/statistical flaws and suggest what additional data is required before drawing a valid conclusion.',
        marks: 10,
        framework: '1) State core conclusion vs premise → 2) Expose 3 distinct flaws (Denominator/Base, Reporting Bias, Severity/Definition) → 3) List required normalizing metrics → 4) Conclude neutrally',
        modelAnswer: `Core Argument Breakdown:
• Premise: Region X had \`40%\` more *reported* breaches than Region Y in 2025.
• Conclusion: Region X has *far weaker* digital security systems.

Step 1 — Flaw 1: Denominator / Exposure-Base Neglect:
The claim compares **raw counts** instead of **breach rates per 1,000 companies** (or per million transactions). If Region X hosts \`3×\` more businesses or online transactions than Region Y, having \`40%\` more breaches actually reflects a *lower* breach rate!

Step 2 — Flaw 2: Reporting Bias & Detection Paradox:
The premise measures ***reported*** breaches, not *actual* breaches. If Region X enforces stricter mandatory disclosure laws and uses superior monitoring software, it will *detect and report* far more incidents—even if its underlying defenses are stronger than Region Y’s.

Step 3 — Flaw 3: Severity & Composition Blindness:
Not all breaches are equivalent. Region X’s count might include minor blocked phishing attempts, whereas Region Y’s smaller count might consist of catastrophic core-banking ransomware attacks.

Step 4 — Required Additional Data:
• Total registered firms / digital transaction volume in each region (for per-capita normalization).
• Standardized definition of a "breach" and identical disclosure rules across both regions.
• Financial loss and downtime per incident (severity metrics).

Answer: ==The claim is invalid due to base/denominator neglect, mandatory reporting bias, and unadjusted severity differences.==`
      },
      {
        q: 'A nationwide fintech platform launched two features in 2024: Instant Micro-Loans and Automated Savings. Surprisingly, average revenue per active user (ARPU) fell from Tk. 420 to Tk. 360 even though total company revenue increased by 35%. Propose three logically distinct, non-contradictory explanations that resolve this paradox, illustrating one with an exact numerical example.',
        marks: 10,
        framework: '1) Define ARPU = Total Revenue / Active Users → 2) Prove user growth can outpace revenue growth → 3) Offer 2 additional structural explanations (mix/pricing/lag) → 4) Verify arithmetic',
        modelAnswer: `Governing Equation:
ARPU = [[Total Revenue|Active Users]]

Given:
• Old ARPU = \`Tk. 420\`, New ARPU = \`Tk. 360\` (\`−14.3%\`)
• Total Revenue rose by \`+35%\` (\`1.35×\`)

Step 1 — Explanation 1: User Base Grew Faster Than Revenue (Numerical Proof):
Suppose in 2023 there were \`100,000\` active users.
Old Revenue = \`100,000 × 420 = Tk. 4.20 crore\`.
In 2024, New Revenue = \`1.35 × 4.20 = Tk. 5.67 crore\`.
For ARPU to drop to \`Tk. 360\`:
New Users = [[56,700,000|360]] = 157,500 users (+57.5% growth!).
Thus rapid acquisition of new users outpaced total revenue growth.

Step 2 — Explanation 2: Cohort Mix / Lower-Tier Adoption:
The newly acquired \`57,500\` users may primarily be rural micro-savers transacting small amounts (averaging about \`Tk. 256/year\`) while existing users kept spending \`Tk. 420/year\` (check: \`100,000 × 420 + 57,500 × 255.65 ≈ Tk. 5.67 crore\`).

Step 3 — Explanation 3: Promotional Fee Waivers / Deferred Interest:
To drive sign-ups for Automated Savings, the platform waived fees for the first six months, depressing short-term revenue per user even as total volume surged.

Answer: ==Both facts reconcile seamlessly because a +57.5% surge in active users (yielding 157,500 users) combined with +35% revenue lowers ARPU from Tk. 420 to Tk. 360.==`
      },
      {
        q: 'Two loan officers at a commercial bank are being evaluated on approval rates:\n• Officer A approved 80/100 small-business loans (80%) and 10/50 large corporate loans (20%).\n• Officer B approved 35/40 small-business loans (87.5%) and 40/160 large corporate loans (25%).\nManagement plans to promote Officer A because of a higher overall approval rate. Evaluate management’s decision using Simpson’s Paradox calculations and write a concise recommendation.',
        marks: 10,
        framework: '1) Compute exact subgroup rates → 2) Compute exact combined rates → 3) Identify portfolio weight skew → 4) Deliver fair analytical recommendation',
        modelAnswer: `Given:
Officer A: Small = \`80/100\`, Large = \`10/50\` (Total = \`150\` applications).
Officer B: Small = \`35/40\`, Large = \`40/160\` (Total = \`200\` applications).

Step 1 — Compare Subgroup Approval Rates:
• Small-business loans: Officer A = \`80.0%\` vs Officer B = \`87.5%\` (Officer B wins by \`+7.5\` pp).
• Large corporate loans: Officer A = \`20.0%\` vs Officer B = \`25.0%\` (Officer B wins by \`+5.0\` pp).

Step 2 — Compare Combined Overall Approval Rates:
• Officer A overall = [[80 + 10|100 + 50]] = [[90|150]] = 60.0%
• Officer B overall = [[35 + 40|40 + 160]] = [[75|200]] = 37.5%

Step 3 — Diagnose the Skew (Simpson’s Paradox):
Officer A’s portfolio was \`66.7%\` small loans (easy-to-approve category), whereas Officer B’s portfolio was \`80.0%\` large corporate loans (stringent, low-approval category).
Aggregating unadjusted totals penalizes Officer B solely for handling tougher assignments.

Step 4 — Management Recommendation:
Do NOT promote solely on overall approval rate. Evaluate both officers using **stratified (category-adjusted) rates**, *and* inspect downstream **default/NPL rates** (since high approval rate without credit quality hurts the bank).

Answer: ==Management’s decision commits Simpson’s Paradox: Officer B outperformed A in both loan categories (87.5% vs 80%, and 25% vs 20%) despite a lower aggregate rate (37.5% vs 60%).==`
      },
      {
        q: 'Analyze the following argument for structural validity and construct a completely different Parallel Reasoning example (using a banking or public-policy scenario) that preserves its exact logical form:\n"All sovereign green bonds issued since 2022 require third-party environmental audits. This bond carries a third-party environmental audit. Therefore, it must be a sovereign green bond issued since 2022."',
        marks: 10,
        framework: '1) Symbolize premises & conclusion → 2) Judge validity & name the flaw → 3) Give a concrete counterexample → 4) Write an exact topic-shifted parallel example',
        modelAnswer: `Step 1 — Symbolize the Logical Structure:
Let \`P\` = "is a sovereign green bond issued since 2022"
Let \`Q\` = "requires/carries a third-party environmental audit"
• Premise 1: \`P → Q\` (All P are Q)
• Premise 2: \`Q\` (This bond is Q)
• Conclusion: \`∴ P\` (Therefore, this bond is P)

Step 2 — Evaluate Validity & Name the Flaw:
This argument is **LOGICALLY INVALID**.
It commits the formal fallacy of **Affirming the Consequent** (mistaking a *necessary* condition \`Q\` for a *sufficient* condition!).

Step 3 — Counterexample:
A *corporate* green bond or a *municipal* water bond could also carry a third-party environmental audit without being a *sovereign* green bond issued since 2022.

Step 4 — Parallel Reasoning Construction (Banking Policy):
"All licensed microfinance branches submit quarterly audited reports. Branch K submitted a quarterly audited report. Therefore, Branch K must be a licensed microfinance branch."
Structure check: \`P → Q; Q ⊢ P\` — exact match! (Counterexample: a commercial bank branch also submits quarterly audited reports.)

Answer: ==Invalid — Affirming the Consequent (P → Q; Q ⊢ P). A topic-shifted parallel commits the exact same converse error.==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: Propositional Logic, Categorical Syllogisms & Statement Reasoning
  // =========================================================================
  {
    id: 'iba-ch6-propositional-logic-syllogisms',
    title: 'Chapter 6: Propositional Logic, Syllogisms & Statement Reasoning',
    textbook: 'Rosen (Discrete Math Ch. 1) • Hurley (A Concise Intro to Logic) • R.S. Aggarwal (Verbal Reasoning) • IBA DU / BB AD',
    basicsBn: 'এই অধ্যায়টি হলো Analytical Logic-এর **নিখুঁত গাণিতিক কোর**—একবার নিয়মগুলো আয়ত্ত হলে অনুমানের কোনো সুযোগ থাকে না! তিনটি স্তম্ভ: (১) **Propositional Logic**-এ `"only if"` (`P → Q`), `"unless"` (`¬Q → P`), **Contrapositive** (`P → Q ≡ ¬Q → ¬P`), এবং **De Morgan’s Laws** (`¬(P ∧ Q) ≡ ¬P ∨ ¬Q`); (২) **Categorical Syllogisms**-এ `A/E/I/O` চার ধরনের বিবৃতি ও **Minimum-Overlap Venn Diagram**—মনে রাখবেন `All A are B + Some B are C` থেকে `Some A are C` **নিশ্চিত হয় না!**; আর **Either-Or** এর জন্য তিনটি শর্ত (দুটোই এককভাবে মিথ্যা/অনিশ্চিত, একই subject-predicate, এক Affirmative + এক Negative, কিন্তু `All + No` কখনোই Either-Or নয়!); (৩) **Statement–Assumption, Conclusion ও Course of Action**-এ চরম ভাষা এড়িয়ে বাস্তবসম্মত ও সরাসরি প্রাসঙ্গিক উত্তর বেছে নেওয়া।',
    sections: [
      {
        heading: 'Propositional Logic: Conditionals, Necessary vs Sufficient & Contrapositive',
        body: 'In IBA DU, NSI AD, and Bangladesh Bank analytical sections, English conditional clues disguise formal **if–then** implications (`P → Q`). Translating English triggers into symbolic arrows immediately eliminates guesswork and reveals hidden valid deductions.',
        diagram: 'fig-iba-logic-syllogism',
        bullets: [
          '**Sufficient vs Necessary (`P → Q`)**: `P` is the **sufficient** condition (guarantee/trigger), and `Q` is the **necessary** condition (requirement). Think: *"If it is a tiger (`P`), then it is a mammal (`Q`)."* Being a tiger guarantees mammal; being a mammal is required.',
          '**English Trigger Translations**: `"If P, Q"`, `"Q if P"`, `"Whenever P, Q"`, `"All P are Q"`, and `"P is sufficient for Q"` ALL translate to **`P → Q`**. Meanwhile, **`"P only if Q"`**, `"P requires Q"`, and `"Q is necessary for P"` ALSO translate to **`P → Q`** (`only if` introduces the arrow’s HEAD!).',
          '**The Contrapositive Rule (ALWAYS Valid)**: `P → Q` is **100% logically equivalent** to **`¬Q → ¬P`** (flip both sides AND negate both sides). If `P → Q` is true, `¬Q → ¬P` MUST be true.',
          '**Forbidden Reversals (Converse & Inverse)**: Neither the **Converse** (`Q → P`) nor the **Inverse** (`¬P → ¬Q`) follows from `P → Q`! (Wait: Converse and Inverse are contrapositives of *each other*, so if one is true, both are true—just never automatically from `P → Q`.)',
          '**Unless Rule (`P unless Q`)**: Replace `"unless"` with **`"if not"`**: `P unless Q` ≡ **`¬Q → P`** ≡ **`¬P → Q`** ≡ **`P ∨ Q`**. Example: *"You fail unless you study"* ≡ *"If you do not study, you fail."*',
          '**Biconditional (`P ↔ Q`)**: `"P if and only if Q"` (`P iff Q`, `"P is necessary and sufficient for Q"`) locks both directions: **`(P → Q) ∧ (Q → P)`**. Whenever `P` is false, `Q` MUST also be false!'
        ]
      },
      {
        heading: 'Compound Equivalences, De Morgan’s Laws & Inference Rules',
        body: 'Complex analytical puzzles negate entire conditions containing `AND` (`∧`) and `OR` (`∨`). Mastering **De Morgan’s Laws**, the **negation of a conditional**, and the four core **rules of inference** solves multi-clue chains in seconds.',
        bullets: [
          '**De Morgan’s First Law**: `¬(P ∧ Q) ≡ ¬P ∨ ¬Q`. Negating `"both A and B"` gives `"NOT A, OR NOT B"` (at least one fails—NOT necessarily both!).',
          '**De Morgan’s Second Law**: `¬(P ∨ Q) ≡ ¬P ∧ ¬Q`. Negating `"either A or B"` gives `"NEITHER A NOR B"` (both must fail!).',
          '**Negation of a Conditional**: `¬(P → Q) ≡ P ∧ ¬Q`. A promise `"If you pass, I will pay you"` is broken in **only ONE case**: you *passed* (`P` true) AND I *did not pay* (`Q` false)!',
          '**Material Implication (Arrow-to-OR)**: `P → Q ≡ ¬P ∨ Q`. Useful for converting stubborn `"either...or"` statements directly into chains (`¬A ∨ B` becomes `A → B`).',
          '**Modus Ponens & Modus Tollens**: Valid deduction pair! **MP**: `P → Q, P ⊢ Q`. **MT**: `P → Q, ¬Q ⊢ ¬P`. Watch out for impostors: **Affirming the Consequent** (`P → Q, Q ⊢ P`) and **Denying the Antecedent** (`P → Q, ¬P ⊢ ¬Q`) are **INVALID**!',
          '**Chain & Disjunctive Rules**: **Hypothetical Syllogism** chains arrows: `P → Q, Q → R ⊢ P → R`. **Disjunctive Syllogism** eliminates one branch of an OR: `P ∨ Q, ¬P ⊢ Q`.'
        ]
      },
      {
        heading: 'Categorical Syllogisms: A, E, I, O Statements & Conversion',
        body: 'Classical **categorical syllogisms** appear in virtually every Combined Bank SO, BB AD, and NSI AD prelims paper. Every statement belongs to one of four standard forms (**A, E, I, O**), each with strict rules on valid immediate **conversion** and term **distribution**.',
        bullets: [
          '**A — Universal Affirmative (`All S are P`)**: Entire circle `S` sits inside `P`. `S` is distributed; `P` is undistributed. Valid conversion: **ONLY** `Some P are S` (never `All P are S`!).',
          '**E — Universal Negative (`No S is P`)**: Circles `S` and `P` are completely disjoint. Both `S` and `P` are distributed. Symmetric conversion: **`No P is S`** (AND implies `Some S are not P`!).',
          '**I — Particular Affirmative (`Some S are P`)**: At least one element sits in `S ∩ P`. Neither term is distributed. Symmetric conversion: **`Some P are S`**.',
          '**O — Particular Negative (`Some S are not P`)**: At least one element of `S` sits outside `P`. `P` is distributed; `S` is undistributed. **NO valid simple conversion** (`Some P are not S` does NOT follow!).',
          '**Logic Word Mapping**: Treat `"Every / Each / Only B are A"` carefully! Note: **`"Only B are A"`** reverses to **`"All A are B"`** (a notorious trap!). Treat `"At least one / Few / Most / 70% / Almost all"` as **`Some`**. Treat `"Hardly / Seldom / Rarely / Few (without a)"` carefully as **`Some...not`** in formal exam rules unless otherwise specified.',
          '**Two Negative Premises Rule**: From `No A is B` + `No B is C` (`E + E`), or `E + O`, or `O + O`, **ZERO definite conclusion** can ever connect `A` and `C`!'
        ]
      },
      {
        heading: 'Minimum-Overlap Venn Method & Classic Syllogism Traps',
        body: 'Instead of memorizing 256 mood-and-figure codes, draw the **minimum-overlap Venn diagram**—the diagram that creates the *fewest* unforced intersections. Any conclusion that fails in even ONE valid diagram is **FALSE** (does not definitely follow).',
        bullets: [
          '**Classic `All + Some` Trap**: `All A are B` + `Some B are C` ⇒ draw `C` touching ONLY the outer `B` ring (avoiding `A`). Thus **`Some A are C` does NOT definitely follow!**',
          '**Classic `Some + Some` Trap**: `Some A are B` + `Some B are C` ⇒ draw `A` and `C` completely separated on opposite sides of `B`. ZERO definite `A–C` link exists!',
          '**Valid `Some + All` Chain**: `Some A are B` + `All B are C` ⇒ the shared `A∩B` dot is trapped inside `B`, which lies entirely inside `C`! Therefore **`Some A are C` MUST follow!**',
          '**Classic `All + No` Chain**: `All A are B` + `No B is C` ⇒ since `A` is locked inside `B` and `C` cannot touch `B`, **`No A is C` (and `No C is A`) MUST follow!**',
          '**Classic `Some + No` Deduction**: `Some A are B` + `No B is C` ⇒ the shared `A∩B` element can NEVER enter `C`. Therefore **`Some A are not C` MUST follow!** (Do NOT overclaim `No A is C` or `Some C are not A`!)',
          '**Restatement & Possibility Rule**: In bank exams, a *restatement* of a premise is usually valid only in pure logic unless a specific exam states "restatements excluded"; meanwhile, a **`"is a possibility"`** conclusion is **TRUE** if there exists *at least one* valid Venn diagram showing it without breaking any premise!'
        ]
      },
      {
        heading: 'Either–Or Complementary Pairs in Syllogisms',
        body: 'One of the highest-scoring traps in Combined Bank SO and BB AD exams is choosing **"Neither follows"** when the correct answer is **"Either I or II follows."** Checking a strict 3-condition checklist guarantees 100% accuracy.',
        bullets: [
          '**Condition 1 — Both Individually Indefinite**: Both Conclusion I and Conclusion II MUST fail to definitely follow on their own when tested with minimum-overlap Venn diagrams.',
          '**Condition 2 — Same Two Terms**: Both conclusions must involve the **same subject and predicate terms** (note: for `I + E` and `I + I_neg`, reversed order like `Some A are C` / `No C is A` is valid because `I` and `E` convert symmetrically!).',
          '**Condition 3 — Valid Complementary Pair**: One conclusion MUST be **affirmative** (`All / Some`) and the other **negative** (`No / Some not`). Exactly THREE pairs qualify: **`I + E`** (`Some + No`), **`I + O`** (`Some + Some not`), and **`A + O`** (`All + Some not`).',
          '**Order Warning for `A + O` & `I + O`**: For `Some A are C` / `Some C are not A`, be careful—because **`O` (`Some not`) is NOT reversible**, `All A are C` + `Some C are not A` is **NOT** a complementary pair! Keep terms aligned (`A` then `C`)!',
          '**The Deadly `A + E` Trap (`All + No`)**: **`All A are C` and `No A is C` are CONTRARIES—NOT Either–Or!** Why? Because the reality could be *"Some A are C and some A are not C"*, making **BOTH** `All` and `No` simultaneously FALSE!',
          '**Definite Contradiction Test**: Ask: *"Can I draw a valid diagram where I is FALSE and II is ALSO FALSE?"* If YES, the answer is **"Neither"**; if NO (one must always hold), the answer is **"Either I or II follows"**!'
        ]
      },
      {
        heading: 'Statement–Conclusion, Statement–Assumption & Course of Action',
        body: 'Bank prelims and IBA analytical sections test practical reasoning through three compact formats: **Statement–Conclusion** (what logically follows), **Statement–Assumption** (what is silently taken for granted), and **Course of Action** (what practical step solves the problem without creating new harm).',
        bullets: [
          '**Statement–Conclusion (Direct Proof)**: Treat the statement as the entire universe. Accept a conclusion ONLY if it is a direct logical consequence of the statement—ignore real-world general knowledge that isn’t backed by the text.',
          '**Statement–Assumption (Implicit Belief)**: An assumption is **unstated** yet **necessary** for the statement to make sense (if negated, the statement collapses!). Public notices, ads, and warnings *always* assume people read them and might respond.',
          '**Red-Flag Words in Assumptions**: Eliminate assumptions that use `only`, `all`, `every`, `best`, `definitely`, or repeat the statement verbatim (*restatements are NOT unstated assumptions!*).',
          '**Course of Action (Problem–Solution Fit)**: A valid course of action must (1) **directly address** the stated problem, (2) be **practically feasible** and legally proportional, and (3) **NOT cause a worse side effect** (e.g., firing every employee to stop one thief fails!).',
          '**Two-Step Practicality Test**: For serious issues, *investigation / fact-finding* before harsh punishment, or *awareness + enforcement* combined, is generally strong; extreme, harsh, or unrelated measures fail.',
          '**Independent Action Check**: Two valid courses of action can *both* follow simultaneously—do NOT pick "Either I or II" merely because both are good ideas, unless they are mutually exclusive!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 6.1: Propositional Logic English-to-Symbol Translation Map',
        headers: ['English Phrasing', 'Symbolic Form', 'Valid Contrapositive', 'Common Illegal Trap'],
        rows: [
          ['If P, then Q', 'P → Q', '¬Q → ¬P', 'Q → P (converse)'],
          ['Q if P', 'P → Q', '¬Q → ¬P', '¬P → ¬Q (inverse)'],
          ['P only if Q', 'P → Q', '¬Q → ¬P', 'Q → P (reversing arrow!)'],
          ['Q is necessary for P', 'P → Q', '¬Q → ¬P', 'Q → P (necessary ≠ sufficient)'],
          ['P is sufficient for Q', 'P → Q', '¬Q → ¬P', '¬P → ¬Q'],
          ['P unless Q', '¬Q → P  (≡ P ∨ Q)', '¬P → Q', 'Q → ¬P (wrong!)'],
          ['No P is Q', 'P → ¬Q', 'Q → ¬P', 'Allowing P ∧ Q together'],
          ['Not both P and Q', '¬(P ∧ Q) ≡ ¬P ∨ ¬Q', 'P → ¬Q', 'Assuming ¬P ∧ ¬Q'],
          ['Neither P nor Q', '¬(P ∨ Q) ≡ ¬P ∧ ¬Q', 'Both false', 'Assuming only one fails'],
          ['P if and only if Q', 'P ↔ Q', '¬P ↔ ¬Q', 'Splitting only one way']
        ]
      },
      {
        title: 'Table 6.2: Categorical Syllogism Statements (A, E, I, O) & Conversion',
        headers: ['Type', 'Standard Form', 'Distributed Term(s)', 'Valid Conversion', 'Implied Definite Sub-Statement'],
        rows: [
          ['A', 'All S are P', 'Subject (S) only', 'Some P are S', 'Some S are P (if S non-empty)'],
          ['E', 'No S is P', 'Both S and P', 'No P is S', 'Some S are not P; Some P are not S'],
          ['I', 'Some S are P', 'Neither S nor P', 'Some P are S', 'At least 1 element in S ∩ P'],
          ['O', 'Some S are not P', 'Predicate (P) only', 'NO valid conversion', 'Cannot conclude Some P are not S'],
          ['Rule', 'All A are B + All B are C', 'B cancels middle', 'All A are C', 'Some C are A'],
          ['Rule', 'All A are B + No B is C', 'B cancels middle', 'No A is C', 'No C is A; Some A are not C'],
          ['Rule', 'Some A are B + All B are C', 'B links overlap', 'Some A are C', 'Some C are A'],
          ['Rule', 'Some A are B + No B is C', 'B locks dot out', 'Some A are not C', 'Cannot deduce Some C are not A'],
          ['Trap', 'All A are B + Some B are C', 'B undistributed!', 'NO definite A–C', 'Either-Or pair test needed'],
          ['Trap', 'Some A are B + Some B are C', 'B undistributed!', 'NO definite A–C', 'Zero forced overlap']
        ]
      },
      {
        title: 'Table 6.3: Either–Or Complementary Pairs vs Invalid Look-Alikes',
        headers: ['Pair', 'Conclusion I', 'Conclusion II', 'Valid Either–Or?', 'Reason'],
        rows: [
          ['I + E', 'Some A are C', 'No A is C', 'YES', 'Exact contradictories (always 1 true)'],
          ['I + E (rev)', 'Some A are C', 'No C is A', 'YES', 'No C is A ≡ No A is C'],
          ['I + O', 'Some A are C', 'Some A are not C', 'YES', 'Every A either is C or is not C'],
          ['A + O', 'All A are C', 'Some A are not C', 'YES', 'Exact contradictories'],
          ['A + E', 'All A are C', 'No A is C', 'NO (Trap!)', 'Both can be false when only some A are C'],
          ['I + O (rev)', 'Some A are C', 'Some C are not A', 'NO (Trap!)', 'O is not reversible; both can be false'],
          ['A + O (rev)', 'All A are C', 'Some C are not A', 'NO (Trap!)', 'All A⊂C allows extra C outside A'],
          ['I + I', 'Some A are C', 'Some A are D', 'NO', 'Same polarity (both affirmative)'],
          ['E + O', 'No A is C', 'Some A are not C', 'NO', 'Same polarity (both negative)']
        ]
      }
    ],
    formulas: [
      { name: 'Contrapositive Equivalence', eq: '(P → Q)  ≡  (¬Q → ¬P)', note: 'Always valid; converse (Q→P) and inverse (¬P→¬Q) are NOT.' },
      { name: 'Material Implication (Arrow to OR)', eq: '(P → Q)  ≡  (¬P ∨ Q)', note: 'False ONLY when P = True and Q = False.' },
      { name: 'Negation of Conditional', eq: '¬(P → Q)  ≡  (P ∧ ¬Q)', note: 'Exact single condition that breaks an if–then promise.' },
      { name: 'Unless Rule', eq: '(P unless Q)  ≡  (¬Q → P)  ≡  (P ∨ Q)', note: 'Think: "unless" = "if not".' },
      { name: 'De Morgan’s Law 1 (NOT AND)', eq: '¬(P ∧ Q)  ≡  (¬P ∨ ¬Q)', note: 'At least one component fails.' },
      { name: 'De Morgan’s Law 2 (NOT OR)', eq: '¬(P ∨ Q)  ≡  (¬P ∧ ¬Q)', note: 'Both components fail (neither–nor).' },
      { name: 'Biconditional Equivalence', eq: '(P ↔ Q)  ≡  (P → Q) ∧ (Q → P)', note: 'Both sides share identical truth values (TT or FF).' },
      { name: 'Modus Ponens & Tollens', eq: '(P → Q, P) ⊢ Q   and   (P → Q, ¬Q) ⊢ ¬P', note: 'Two core valid deduction rules in IBA puzzles.' },
      { name: 'Distributive Law', eq: 'P ∨ (Q ∧ R)  ≡  (P ∨ Q) ∧ (P ∨ R)', note: 'Useful when simplifying nested policy conditions.' },
      { name: 'Exportation Law', eq: '(P → (Q → R))  ≡  ((P ∧ Q) → R)', note: 'Combines chained sufficient triggers into one AND rule.' }
    ],
    workedExamples: [
      {
        title: 'Example 6.1: Multi-Step Conditional Chain & Contrapositive',
        problem: 'Rules at a bank:\n1. An applicant is approved (`A`) **only if** their credit score is high (`C`).\n2. Unless the applicant provides collateral (`L`), their credit score is not high (`¬C`).\n3. If the bank waives the fee (`W`), the applicant is approved (`A`).\nIf an applicant does **not** provide collateral (`¬L`), what MUST be true about `C`, `A`, and `W`?',
        diagram: 'fig-iba-logic-syllogism',
        steps: `Given:
Rule 1: \`A only if C\` ⇒ \`A → C\`
Rule 2: \`¬C unless L\` ⇒ \`¬L → ¬C\`
Rule 3: \`If W, then A\` ⇒ \`W → A\`
Observed fact: \`¬L\` (no collateral provided).

Rule:
Chain Modus Ponens (\`P → Q, P ⊢ Q\`) and Contrapositives (\`P → Q ≡ ¬Q → ¬P\`).

Step 1 — Form contrapositives of Rules 1 and 3:
• Rule 1 contrapositive: \`¬C → ¬A\`
• Rule 3 contrapositive: \`¬A → ¬W\`

Step 2 — Assemble the full chain starting from \`¬L\`:
\`¬L → ¬C → ¬A → ¬W\`

Step 3 — Apply observed fact \`¬L\`:
From \`¬L\`, we deduce: \`¬C\`, \`¬A\`, and \`¬W\`.

Answer: ==Credit score is not high (¬C), applicant is NOT approved (¬A), and fee is NOT waived (¬W).==`,
        shortcut: 'Flip rules immediately at the arrow: `¬L → ¬C`, `A → C` flips to `¬C → ¬A`, `W → A` flips to `¬A → ¬W`. One straight chain: `¬L → ¬C → ¬A → ¬W`!'
      },
      {
        title: 'Example 6.2: Negating Compound Conditions via De Morgan’s Laws',
        problem: 'Policy: *"A branch qualifies for the Excellence Award only if it achieves both zero audit errors (`E`) and either 20% deposit growth (`D`) or 15% SME loan growth (`S`)."* Express the **exact condition** under which a branch definitely does **NOT** qualify.',
        steps: `Given:
Policy: \`Q → (E ∧ (D ∨ S))\`
We want the sufficient trigger for \`¬Q\`.

Rule:
Use Contrapositive (\`¬(E ∧ (D ∨ S)) → ¬Q\`) and apply De Morgan’s Laws twice.

Step 1 — Negate the outer \`AND\` using De Morgan 1:
\`¬(E ∧ (D ∨ S)) ≡ ¬E ∨ ¬(D ∨ S)\`

Step 2 — Negate the inner \`OR\` using De Morgan 2:
\`¬(D ∨ S) ≡ ¬D ∧ ¬S\`

Step 3 — Combine cleanly:
\`(¬E ∨ (¬D ∧ ¬S)) → ¬Q\`

Plain English check:
A branch fails if it has *at least one audit error*, **OR** if it fails *both* deposit growth *and* SME loan growth.

Answer: ==¬E ∨ (¬D ∧ ¬S) → ¬Q (at least one audit error, OR missing both deposit growth and SME loan growth).==`,
        shortcut: 'Memorize the swap: negating flips **`AND ↔ OR`** and puts **`¬`** on every single letter!'
      },
      {
        title: 'Example 6.3: Syllogism Minimum-Overlap Test & Either–Or Detection',
        problem: 'Statements:\n1. All laptops (`L`) are gadgets (`G`).\n2. Some gadgets (`G`) are waterproof (`W`).\nConclusions:\nI. Some laptops are waterproof.\nII. No laptop is waterproof.\nIII. Some gadgets are laptops.\nDetermine which conclusions follow.',
        steps: `Given:
• \`All L are G\` (draw circle \`L\` completely inside \`G\`).
• \`Some G are W\` (draw circle \`W\` intersecting \`G\`).

Rule:
Draw the **minimum-overlap diagram** first, then test all 3 conclusions, and check Either–Or criteria for any failed pair.

Step 1 — Test Conclusion III (\`Some G are L\`):
Because \`L\` lies entirely inside \`G\` (standard non-empty assumption), the region \`L\` is automatically inside \`G\`.
⇒ **III DEFINITELY follows.**

Step 2 — Test Conclusions I and II independently:
• Diagram 1 (minimum overlap): \`W\` overlaps only the outer ring \`G \\ L\`. Here **I is FALSE**, **II is TRUE**.
• Diagram 2 (maximum overlap): \`W\` overlaps inside \`L\`. Here **I is TRUE**, **II is FALSE**.
⇒ Neither I nor II definitely follows on its own.

Step 3 — Apply Either–Or Checklist to I + II:
1. Both indefinite? YES.
2. Same subject & predicate (\`L\`, \`W\`)? YES.
3. Valid complementary pair? \`I + E\` (\`Some L are W\` + \`No L is W\`) = YES!

Answer: ==Conclusion III AND either Conclusion I or II follow.==`,
        shortcut: 'Classic IBA double-play: `All L are G` instantly validates `Some G are L` (III), while `Some L are W` + `No L is W` form an unbreakable `I + E` Either–Or pair!'
      },
      {
        title: 'Example 6.4: Truth-Table Verification of `¬(P → Q) ≡ P ∧ ¬Q`',
        problem: 'A manager promises: *"If our team finishes the audit early (`P`), everyone receives a bonus (`Q`)."* Build the 4-row truth table for `P → Q`, `¬(P → Q)`, and `P ∧ ¬Q` to identify the **unique** scenario where the manager broke the promise.',
        steps: `Given:
Propositions \`P\` (audit finished early) and \`Q\` (bonus received).

Rule:
A conditional \`P → Q\` is FALSE only when antecedent \`P = T\` and consequent \`Q = F\`.

Step 1 — Evaluate all 4 combinations (\`T = True, F = False\`):
• Row 1 (\`P=T, Q=T\`): \`P→Q = T\`  |  \`¬(P→Q) = F\`  |  \`P ∧ ¬Q = F\`
• Row 2 (\`P=T, Q=F\`): \`P→Q = F\`  |  \`¬(P→Q) = T\`  |  \`P ∧ ¬Q = T\`
• Row 3 (\`P=F, Q=T\`): \`P→Q = T\`  |  \`¬(P→Q) = F\`  |  \`P ∧ ¬Q = F\`
• Row 4 (\`P=F, Q=F\`): \`P→Q = T\`  |  \`¬(P→Q) = F\`  |  \`P ∧ ¬Q = F\`

Step 2 — Compare final two columns:
Every single row matches identically (\`F, T, F, F\`)!
Thus \`¬(P → Q) ≡ P ∧ ¬Q\` is a tautological equivalence.

Answer: ==The promise is broken ONLY in Row 2: the team finished early (P = T) AND did not receive a bonus (Q = F).==`,
        shortcut: 'Never say the negation of `If P then Q` is `If P then ¬Q`! To break a promise, you need `P` to happen AND `Q` to fail (`P ∧ ¬Q`).'
      },
      {
        title: 'Example 6.5: Statement–Assumption & Course of Action Analysis',
        problem: 'Statement: *"Heavy monsoon rains have flooded three major commercial districts in Dhaka, forcing bank branches to suspend cash clearing for two days."* Evaluate:\n• Assumption I: Bank cash clearing depends at least partly on physical mobility or power/infrastructure disrupted by severe flooding.\n• Assumption II: Every bank in Dhaka should permanently close its physical branches.\n• Course of Action A: Activate digital/interbank backup clearing centers in unaffected zones and notify customers via SMS.\n• Course of Action B: Terminate all branch managers in the three flooded districts.',
        steps: `Given:
Flooding forced a 2-day suspension of cash clearing in three Dhaka districts.

Rule:
• Assumptions must be **unstated & necessary** (if negated, statement breaks).
• Courses of Action must be **relevant, proportional, and non-destructive**.

Step 1 — Test Assumption I via Negation:
Negate I: *"Cash clearing is completely unaffected by flood-related infrastructure disruption."*
That breaks the stated cause-effect link directly! ⇒ **Assumption I is IMPLICIT.**

Step 2 — Test Assumption II:
Extreme, permanent policy unsupported by a 2-day weather event. ⇒ **Assumption II is NOT implicit.**

Step 3 — Evaluate Courses of Action A & B:
• Action A directly restores continuity without harm and keeps customers informed. ⇒ **VALID.**
• Action B punishes managers for a natural disaster—disproportionate and fails to restore clearing! ⇒ **INVALID.**

Answer: ==Only Assumption I is implicit, and only Course of Action A follows.==`,
        shortcut: 'Apply the **proportionality filter**: natural/external shocks justify *contingency & communication*, never extreme permanent shutdowns or scapegoating!'
      }
    ],
    setterTraps: [
      '`"P only if Q"` Reversal Trap: Candidates instinctively write `Q → P`! Wrong—**`"only if"` always points the arrow toward `Q` (`P → Q`)**! Think: *"You pass ONLY IF you get 40%"* means `Pass → ≥40%`, NOT `≥40% → Pass` (বাংলা সতর্কতা: `only if`-এর পরের অংশটাই সবসময় Arrow-র মাথায় বসে!).',
      'Converse / Inverse Trap: From *"If you deposit Tk. 1 lakh, you get a free card"*, you CANNOT conclude that cardholders deposited Tk. 1 lakh (`Q → P`), nor that non-depositors get no card (`¬P → ¬Q`). Only `No card → Did not deposit Tk. 1 lakh` holds!',
      '`All + No` False Either–Or Trap: `All A are C` and `No A is C` are **NOT** a valid Either–Or pair! Both become FALSE whenever *some* A are C and *some* A are not C.',
      'Reversing `Some Not` (`O` statement): `Some A are not B` does **NOT** imply `Some B are not A`! Test with `A = Animals, B = Dogs`: *"Some animals are not dogs"* is TRUE, yet *"Some dogs are not animals"* is FALSE!',
      '`"Only A are B"` Conversion Trap: In syllogisms, `"Only engineers are managers"` translates to **`"All managers are engineers"`** (`B ⊆ A`), NOT `"All engineers are managers"`!',
      'Restatement-as-Assumption Trap: In Statement–Assumption items, a choice that simply paraphrases the statement itself is NOT an *unstated* assumption—reject verbatim echoes.'
    ],
    uncommonFramework: '5-Step Attack Framework for Unseen Formal Logic & Syllogism Problems (Ch. 6):\n1) Translate Every Clue Symbolically: Convert `if`, `only if`, `unless`, `no`, `neither/nor` into pure arrows (`→`) and negations (`¬`). Never trust raw English wording.\n2) Write All Contrapositives Immediately: Underneath every `P → Q`, scribble `¬Q → ¬P` so hidden chains jump off the page visually.\n3) Test Syllogisms via Minimum Overlap: Draw the *smallest possible* intersection allowed by the premises. If a conclusion breaks in even one legal sketch, reject it.\n4) Run the 3-Point Either–Or Audit: Whenever two conclusions fail individually and share terms (`A, C`), verify (i) valid pair (`I+E`, `I+O`, or `A+O`), (ii) NOT `A+E`, and (iii) `O` term order unchanged.\n5) Filter Practical Reasoning: Apply the **Negation Test** to Assumptions, **Direct Proof** to Conclusions, and **Feasibility + Proportionality** to Courses of Action.',
    mcqs: [
      {
        q: 'Which statement is logically equivalent to: "You can sit for the IBA interview only if you clear the written test"?',
        options: [
          'If you clear the written test, you can sit for the IBA interview.',
          'If you do not clear the written test, you cannot sit for the IBA interview.',
          'If you do not sit for the IBA interview, you did not clear the written test.',
          'Clearing the written test guarantees selection in the interview.'
        ],
        ans: 1,
        tag: 'IBA',
        examTag: 'IBA',
        exp: '`I only if W` translates to `I → W`. Its exact valid contrapositive is `¬W → ¬I`: ==If you do not clear the written test, you cannot sit for the IBA interview.== Option (A) is the invalid converse; (C) is the invalid inverse.'
      },
      {
        q: 'Which statement is logically equivalent to: "The loan will be rejected unless the borrower submits audited accounts"?',
        options: [
          'If the borrower submits audited accounts, the loan will be approved.',
          'If the borrower does not submit audited accounts, the loan will be rejected.',
          'If the loan is rejected, the borrower did not submit audited accounts.',
          'The loan will be rejected even if audited accounts are submitted.'
        ],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Replace `unless` with `if not`: `R unless S` ≡ `¬S → R` = ==If the borrower does not submit audited accounts, the loan will be rejected.== Option (A) incorrectly guarantees approval.'
      },
      {
        q: 'What is the logical negation of the statement: "The candidate passed Quant AND passed Verbal"?',
        options: [
          'The candidate failed Quant AND failed Verbal.',
          'The candidate failed Quant OR failed Verbal (or both).',
          'The candidate passed Quant OR failed Verbal.',
          'If the candidate passed Quant, they failed Verbal.'
        ],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'By De Morgan’s First Law: `¬(Q ∧ V) ≡ ¬Q ∨ ¬V` = ==The candidate failed Quant OR failed Verbal (or both).== Option (A) is too strong!'
      },
      {
        q: 'What is the exact negation of the promise: "If the GDP exceeds 6%, the central bank will tighten rates"?',
        options: [
          'If the GDP does not exceed 6%, the central bank will not tighten rates.',
          'If the GDP exceeds 6%, the central bank will not tighten rates.',
          'The GDP did not exceed 6% AND the central bank tightened rates.',
          'The GDP exceeded 6% AND the central bank did not tighten rates.'
        ],
        ans: 3,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'A conditional `P → Q` is negated by `¬(P → Q) ≡ P ∧ ¬Q`. Thus the promise is false iff ==The GDP exceeded 6% AND the central bank did not tighten rates.=='
      },
      {
        q: 'Given: (1) P → Q, (2) Q → ¬R, (3) R is TRUE. Which MUST follow?',
        options: ['P is TRUE', 'Q is TRUE', 'Both P and Q are TRUE', 'P is FALSE'],
        ans: 3,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Chaining (1) and (2): `P → ¬R`. Contrapositive: `R → ¬P`. Since `R = TRUE`, Modus Ponens gives `¬P` (and `¬Q`). Therefore ==P is FALSE.=='
      },
      {
        q: 'Given: "Either the server crashed (S) or the fiber link broke (F)." Later we learn the server did NOT crash (¬S). Which valid rule gives the conclusion?',
        options: [
          'Disjunctive Syllogism ⇒ F is true',
          'Modus Tollens ⇒ S is true',
          'Affirming the Consequent ⇒ F is false',
          'De Morgan’s Law ⇒ neither occurred'
        ],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'From `S ∨ F` and `¬S`, eliminating one branch of a disjunction forces the other branch to be true by ==Disjunctive Syllogism ⇒ F is true.=='
      },
      {
        q: 'Which statement is a tautology (always TRUE regardless of P and Q)?',
        options: [
          '(P → Q) ↔ (¬P ∨ Q)',
          '(P → Q) ↔ (Q → P)',
          '¬(P ∨ Q) ↔ (¬P ∨ ¬Q)',
          '(P ∧ Q) → ¬P'
        ],
        ans: 0,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'By material implication, `P → Q` and `¬P ∨ Q` share identical truth values `(T, F, T, T)` across all 4 rows `(TT, TF, FT, FF)`. Therefore ==(P → Q) ↔ (¬P ∨ Q)== is a tautology.'
      },
      {
        q: 'Which statement accurately translates: "Only certified analysts can sign off on derivative audits"?',
        options: [
          'All certified analysts sign off on derivative audits.',
          'Anyone who signs off on a derivative audit must be a certified analyst.',
          'If someone is not signing off on derivative audits, they are not certified.',
          'Some non-certified analysts can sign off on derivative audits.'
        ],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '`Only C are S` converts to `All S are C` (`S → C`): ==Anyone who signs off on a derivative audit must be a certified analyst.== Option (A) reverses the subset!'
      },
      {
        q: 'Statements: All pens are books. Some books are tables. Which conclusion DEFINITELY follows?',
        options: [
          'Some tables are books.',
          'Some pens are tables.',
          'All pens are tables.',
          'No pen is a table.'
        ],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '`All + Some` gives NO definite link between Pens and Tables (eliminating A, B, D). However, converting `Some books are tables` directly yields ==Some tables are books.=='
      },
      {
        q: 'Statements: Some doctors are athletes. All athletes are disciplined. Which conclusion DEFINITELY follows?',
        options: [
          'Some doctors are disciplined.',
          'All doctors are disciplined.',
          'All disciplined people are athletes.',
          'No doctor is disciplined.'
        ],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'The overlapping `Doctors ∩ Athletes` group sits completely inside `Athletes`, which sits completely inside `Disciplined`. Hence ==Some doctors are disciplined.=='
      },
      {
        q: 'Statements: All roses are flowers. No flower is a stone. Which conclusion DEFINITELY follows?',
        options: [
          'Some roses are stones.',
          'No rose is a stone.',
          'All flowers are roses.',
          'Some stones are flowers.'
        ],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Circle `Roses` lies inside `Flowers`, and `Flowers` has zero overlap with `Stones`. Therefore ==No rose is a stone.=='
      },
      {
        q: 'Statements: Some bankers are runners. No runner is lazy. Which conclusion DEFINITELY follows?',
        options: [
          'No banker is lazy.',
          'Some lazy people are not bankers.',
          'Some bankers are not lazy.',
          'All bankers are lazy.'
        ],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'The shared `Bankers ∩ Runners` elements can never be lazy (since no runner is lazy). Thus ==Some bankers are not lazy.== (Note: option B cannot be deduced because `O` does not reverse!)'
      },
      {
        q: 'Statements: Some phones are tablets. Some tablets are cameras. Conclusions: I. Some phones are cameras. II. No phone is a camera. Choose the correct option.',
        options: [
          'Only I follows',
          'Only II follows',
          'Either I or II follows',
          'Neither I nor II follows'
        ],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '`Some + Some` gives NO definite phone–camera link, so I and II fail individually. Both share terms (`phones`, `cameras`) and form the complementary `I + E` pair (`Some + No`). Thus ==Either I or II follows.=='
      },
      {
        q: 'Statements: Some apples are mangoes. Some mangoes are oranges. Conclusions: I. All apples are oranges. II. No apple is an orange. Choose the correct option.',
        options: [
          'Only I follows',
          'Only II follows',
          'Either I or II follows',
          'Neither I nor II follows'
        ],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Both I (`A`) and II (`E`) fail individually. Watch the trap: **`A + E` (`All + No`) is NOT a complementary Either–Or pair!** Both can be false simultaneously when *only some* apples are oranges. Hence ==Neither I nor II follows.=='
      },
      {
        q: 'Statements: No car is a ship. No ship is a train. Conclusions: I. No car is a train. II. Some trains are cars. Choose the correct option.',
        options: [
          'Only I follows',
          'Only II follows',
          'Either I or II follows',
          'Neither I nor II follows'
        ],
        ans: 2,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Two negative premises (`E + E`) yield NO definite car–train link. Yet I (`No car is a train`) and II (`Some trains are cars` ≡ `Some cars are trains`) form a valid `E + I` complementary pair! Hence ==Either I or II follows.=='
      },
      {
        q: 'Which statement converts validly from "Some officers are not accountants"?',
        options: [
          'Some accountants are not officers.',
          'No accountant is an officer.',
          'All accountants are officers.',
          'None of the above converts validly.'
        ],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'An **O-type** statement (`Some S are not P`) has **NO valid simple conversion**! (A counterexample: `Officers = Bankers`, `Accountants = Tax Accountants ⊂ Bankers`—some bankers aren’t tax accountants, yet ALL tax accountants are bankers.) Thus ==None of the above converts validly.=='
      },
      {
        q: 'From which pair of premises can a valid universal conclusion "All A are C" be deduced?',
        options: [
          'Some A are B; All B are C',
          'All A are B; Some B are C',
          'All A are B; All B are C',
          'All B are A; All B are C'
        ],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Only transitive chain `A ⊆ B` and `B ⊆ C` forces `A ⊆ C` (==All A are B; All B are C==). Option (A) yields only `Some A are C`; (D) yields only `Some A are C` (if B non-empty).'
      },
      {
        q: 'Statement: "Warning: Trespassers will be prosecuted — Port Authority." Which assumption is strictly IMPLICIT?',
        options: [
          'People generally read public warnings and understand the word "prosecuted."',
          'Trespassers have already stolen cargo from the port.',
          'Every citizen plans to trespass at the port.',
          'Warnings never prevent trespassing.'
        ],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Putting up a public warning only makes sense under the unstated assumption that ==People generally read public warnings and understand the word "prosecuted."== Options (B) and (C) are unstated extremes; (D) contradicts the sign’s purpose.'
      },
      {
        q: 'Statement: "Due to a sudden rumor on social media, depositors queued outside Branch X demanding immediate cash withdrawals." Which is the MOST appropriate course of action?',
        options: [
          'Shut down the bank permanently across the country.',
          'Arrest every depositor standing in the queue.',
          'Stop publishing annual audited balance sheets.',
          'Issue an immediate verified press/SMS clarification, ensure adequate cash liquidity at Branch X, and alert regulators.'
        ],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Bank runs fueled by rumors require calm transparency, liquidity readiness, and regulatory coordination—proportional and effective: ==Issue an immediate verified press/SMS clarification, ensure adequate cash liquidity at Branch X, and alert regulators.=='
      },
      {
        q: 'Statement: "Company Z raised its minimum product warranty from 1 year to 3 years without increasing price." Which conclusion directly follows?',
        options: [
          'Company Z’s profits will double next year.',
          'Company Z now offers a longer minimum warranty period at the same price.',
          'Every rival company will go bankrupt within 3 years.',
          'Company Z’s products never break.'
        ],
        ans: 1,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'A direct statement–conclusion avoids predicting profits (A), rivals’ collapse (C), or absolute perfection (D). Only ==Company Z now offers a longer minimum warranty period at the same price.== follows strictly.'
      }
    ],
    written: [
      {
        q: 'Translate the following four banking compliance rules into symbolic propositional logic and determine all items that MUST be true if Transaction T is flagged for manual review (M = True):\n• Rule 1: Transaction T is flagged for manual review (M) only if it exceeds Tk. 10 lakh (E) or involves a foreign wire (F).\n• Rule 2: If it involves a foreign wire (F), the compliance officer signs off (S).\n• Rule 3: Unless the sender is pre-verified (V), the compliance officer does NOT sign off (¬S).\n• Rule 4: In reality, Transaction T does NOT exceed Tk. 10 lakh (¬E).',
        marks: 10,
        framework: '1) Symbolize all 4 rules → 2) Eliminate branch via Disjunctive Syllogism → 3) Chain Modus Ponens & Contrapositive → 4) Summarize truth values cleanly',
        modelAnswer: `Given Symbols:
\`M\` = Flagged for review, \`E\` = Exceeds Tk. 10 lakh, \`F\` = Foreign wire, \`S\` = Officer signs off, \`V\` = Sender pre-verified.
Observed: \`M = True\`, \`¬E\` (\`E = False\`).

Step 1 — Translate Rules into Propositional Logic:
• Rule 1: \`M → (E ∨ F)\`  ("only if" puts arrow toward \`E ∨ F\`)
• Rule 2: \`F → S\`
• Rule 3: \`¬S unless V\` ≡ \`¬V → ¬S\`  (Contrapositive: \`S → V\`)
• Rule 4: \`¬E\`

Step 2 — Deduce \`F\` via Modus Ponens & Disjunctive Syllogism:
From \`M → (E ∨ F)\` and \`M\`, conclude \`E ∨ F\`.
Combining \`E ∨ F\` with \`¬E\`, Disjunctive Syllogism forces: **\`F = True\`**.

Step 3 — Chain Forward Through Rules 2 and 3:
• From \`F → S\` and \`F\`: **\`S = True\`** (Modus Ponens).
• From \`S → V\` (contrapositive of \`¬V → ¬S\`) and \`S\`: **\`V = True\`** (Modus Ponens).

Answer: ==MUST be true: Foreign wire (F = T), Officer signs off (S = T), and Sender is pre-verified (V = T), alongside given M = T and E = F.==`
      },
      {
        q: 'Use truth tables to prove De Morgan’s Law: ¬(P ∧ Q) ≡ (¬P ∨ ¬Q) AND disprove the common student mistake ¬(P ∧ Q) ≡ (¬P ∧ ¬Q). State the exact rows where the mistaken equivalence fails.',
        marks: 10,
        framework: '1) List all 4 truth assignments (TT, TF, FT, FF) → 2) Compute columns for ¬(P∧Q), ¬P∨¬Q, ¬P∧¬Q → 3) Confirm exact match vs mismatch rows → 4) Conclude with plain-English banking example',
        modelAnswer: `Given:
Two propositions \`P\` and \`Q\` with \`2^2 = 4\` truth combinations (\`T = True, F = False\`).

Step 1 — Construct Complete 4-Row Truth Table:
• Row 1 (\`P=T, Q=T\`): \`P∧Q=T\` | \`¬(P∧Q)=F\` | \`¬P∨¬Q=F\` | \`¬P∧¬Q=F\`
• Row 2 (\`P=T, Q=F\`): \`P∧Q=F\` | \`¬(P∧Q)=T\` | \`¬P∨¬Q=T\` | \`¬P∧¬Q=F\` (FAIL!)
• Row 3 (\`P=F, Q=T\`): \`P∧Q=F\` | \`¬(P∧Q)=T\` | \`¬P∨¬Q=T\` | \`¬P∧¬Q=F\` (FAIL!)
• Row 4 (\`P=F, Q=F\`): \`P∧Q=F\` | \`¬(P∧Q)=T\` | \`¬P∨¬Q=T\` | \`¬P∧¬Q=T\`

Step 2 — Verify De Morgan’s Law:
Columns \`¬(P ∧ Q)\` and \`¬P ∨ ¬Q\` are identical across ALL 4 rows: \`(F, T, T, T)\`!
Hence **\`¬(P ∧ Q) ≡ (¬P ∨ ¬Q)\`** is formally PROVED.

Step 3 — Disprove Mistaken Form:
\`¬(P ∧ Q)\` gives \`T\` in Rows 2 and 3, whereas \`¬P ∧ ¬Q\` gives \`F\` in both rows!
Banking example: Failing *"both KYC verified and valid NID"* does NOT mean both failed—missing *just one* (Row 2 or Row 3) already fails the requirement.

Answer: ==De Morgan’s Law holds across all 4 rows (F, T, T, T); ¬P ∧ ¬Q fails on Rows 2 (T, F) and 3 (F, T).==`
      },
      {
        q: 'Solve the following syllogism problem rigorously using Venn diagrams (describe both minimum-overlap and maximum-overlap cases):\nStatements:\n1. All engineers (E) are graduates (G).\n2. Some graduates (G) are bankers (B).\n3. No banker (B) is lazy (L).\nEvaluate ALL four conclusions: (I) Some graduates are not lazy, (II) Some engineers are bankers, (III) No engineer is a banker, (IV) Some bankers are not engineers.',
        marks: 10,
        diagram: 'fig-iba-logic-syllogism',
        framework: '1) Place nested circle E⊂G → 2) Draw B intersecting G (disjoint from L) → 3) Test each conclusion across min/max overlap → 4) Check valid Either–Or pair',
        modelAnswer: `Given Statements:
1. \`All E are G\` (\`E ⊆ G\`).
2. \`Some G are B\` (\`G ∩ B ≠ ∅\`).
3. \`No B is L\` (\`B ∩ L = ∅\`).

Step 1 — Evaluate Conclusion (I): "Some graduates are not lazy"
From (2), at least one element \`x\` lies in \`G ∩ B\`.
From (3), since \`x ∈ B\`, \`x ∉ L\`.
Thus \`x\` is a graduate who is NOT lazy in EVERY valid diagram! ⇒ **(I) DEFINITELY FOLLOWS.**

Step 2 — Evaluate Conclusions (II) and (III):
• Min-overlap diagram: \`B\` touches only \`G \\ E\`. Here (II) is FALSE and (III) is TRUE.
• Max-overlap diagram: \`B\` overlaps inside \`E\`. Here (II) is TRUE and (III) is FALSE.
Neither holds alone, yet (II) \`Some E are B\` and (III) \`No E is B\` form a complementary **\`I + E\` pair**! ⇒ **Either (II) or (III) follows.**

Step 3 — Evaluate Conclusion (IV): "Some bankers are not engineers"
In a valid diagram where \`B\` sits completely inside \`E\` (since \`E ⊂ G\`, all B inside E still satisfies \`Some G are B\`), **ZERO** bankers remain outside \`E\`! ⇒ **(IV) does NOT definitely follow.**

Answer: ==Conclusion (I) AND either (II) or (III) follow; Conclusion (IV) does not definitely follow.==`
      },
      {
        q: 'Public Notice: "Due to rising road accidents involving unlicensed e-rickshaws, the city corporation will confiscate unregistered vehicles starting next month and launch a subsidized registration drive at all ward offices." Write a structured analytical response listing (a) two strictly implicit assumptions, (b) one non-implicit extreme assumption trap, and (c) two valid follow-up courses of action.',
        marks: 10,
        framework: '1) Apply Negation Test for 2 implicit assumptions → 2) Identify an extreme/unsupported trap → 3) Propose 2 feasible, proportional follow-up actions',
        modelAnswer: `Given Notice:
City corporation links rising accidents to unlicensed e-rickshaws and announces (1) confiscation starting next month + (2) subsidized ward-level registration.

Step 1 — (a) Two Implicit Assumptions (Negation Test Passed):
1. **Enforcement reduces risk / incentivizes compliance**: At least some unlicensed operators will respond to confiscation deadlines and subsidy incentives by registering legally. (If negated, both policies become pointless.)
2. **Operational readiness at ward offices**: Ward offices have—or can establish—basic capacity to process registrations within the one-month grace period. (If negated, offering ward-level registration makes no sense.)

Step 2 — (b) Non-Implicit Extreme Trap:
• *"Every road accident in the city is caused solely by e-rickshaws."* → EXTREME scope jump! Unlicensed e-rickshaws are *linked to rising accidents*, not the sole cause of every crash.

Step 3 — (c) Two Valid Follow-Up Courses of Action:
1. Run targeted public awareness announcements (banners, local radio, operator unions) clearly stating the deadline, subsidy fee, and required safety checklist (brakes, lights).
2. Publish a transparent weekly dashboard tracking registered vehicles, accident counts, and confiscated units to measure policy effectiveness and prevent corruption.

Answer: ==Implicit: compliance response & ward-office capacity; Trap: "all accidents caused solely by e-rickshaws"; Follow-ups: public awareness campaign + transparent safety/registration tracking.==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: Coding-Decoding, Number & Letter Series, Blood Relations & Direction Sense
  // =========================================================================
  {
    id: 'iba-ch7-coding-series-blood-direction',
    title: 'Chapter 7: Coding-Decoding, Series, Blood Relations & Direction Sense',
    textbook: 'R.S. Aggarwal (Verbal & Non-Verbal Reasoning) • Kiran Bank Reasoning • BB AD / Combined Bank SO / NSI AD / IBA',
    basicsBn: 'এই অধ্যায়টি হলো ব্যাংক ও IBA প্রিলির **সর্বোচ্চ মার্কস-বুস্টার (speed marks)**—১০০% অ্যাকুরেসি তোলা যায়! চারটি হাতিয়ার মুখস্থ রাখুন: (১) **Coding-Decoding**-এ **`EJOTY` (5–10–15–20–25)** পজিশন, **Reverse Pair `A↔Z` (যোগফল = 27)**, alternating shift (`+1, −2, +3, −4`), substitution ও binary encoding; (২) **Number & Letter Series**-এ **Differences → 2nd Differences**, alternating sub-series, square/cube ± 1 (`n²±1, n³±1`), prime gaps ও Fibonacci চেক; (৩) **Blood Relations**-এ **Family Tree চিহ্ন (`□` পুরুষ, `○` নারী, `═` বিবাহিত, `─` ভাইবোন, `│` প্রজন্ম)** আর `"Pointing to"` প্রশ্নে নিজেকে দিয়ে উল্টো দিকে ভাঙা; (৪) **Direction Sense**-এ **8-Point Compass**, **L/R Rotation Cancel**, **Pythagoras `√(Δx²+Δy²)`** আর **Morning Shadow → West / Evening Shadow → East** নিয়ম!',
    sections: [
      {
        heading: 'Coding-Decoding: Caesar Shift, Reverse Alphabet & Alternating Patterns',
        body: 'Coding-decoding questions hide a deterministic mapping between plaintext and ciphertext. Memorizing **`EJOTY`** anchor positions and the **Reverse Sum = 27** rule cuts decoding time from 60 seconds down to 10 seconds.',
        bullets: [
          '**EJOTY Anchor Grid**: `E = 5, J = 10, O = 15, T = 20, Y = 25`. To locate `R`, count `2` back from `T(20)` → **`R = 18`**. To locate `M`, count `3` past `J(10)` → **`M = 13`**.',
          '**Opposite / Reverse Letter Pair (`Sum = 27`)**: Every letter’s mirror partner satisfies **`Pos(Letter) + Pos(Opposite) = 27`**. Shortcuts: `A↔Z (1+26)`, `B↔Y (BY)`, `C↔X (CX)`, `D↔W (DW)`, `E↔V (EV)`, `F↔U (FU)`, `G↔T (GT)`, `H↔S (HS)`, `I↔R (IR)`, `J↔Q (JQ)`, `K↔P (KP)`, `L↔O (LO)`, `M↔N (MN)`.',
          '**Uniform Caesar Shift & Wrap-Around**: Every letter shifts by a fixed `+k` or `−k` modulo `26` (wrapping past `Z → A` and before `A → Z`). Example: `Z + 3 = C` because `(26 + 3) − 26 = 3`.',
          '**Progressive & Alternating Shifts**: Check variable shifts like **`+1, +2, +3, +4...`** or **`+2, −1, +2, −1...`**. Always write numeric differences directly underneath the paired letters so patterns pop out immediately.',
          '**Word-Reversal / Split-Swap Coding**: Sometimes no shift occurs—letters are reversed completely, swapped in pairs (`ABCD → BADC`), or split in half and reversed separately (`BANKER → NABREK`).',
          '**Vowel–Consonant Hybrid Rule**: Watch for asymmetric rules such as *"shift vowels by `+1` and consonants by `−1`"* or *"replace vowels with `1, 2, 3, 4, 5`"*—check vowels first when uniform shifts fail.'
        ]
      },
      {
        heading: 'Number, Matrix, Substitution & Binary Coding',
        body: 'Beyond letter-to-letter shifts, Combined Bank SO and BB AD papers test **letter-to-number**, **sentence-substitution**, **row-column matrix**, and **binary symbol** coding schemes.',
        bullets: [
          '**Letter-to-Number Sum & Weighted Codes**: Compute the direct sum (`CAT = 3 + 1 + 20 = 24`), reverse sum (`CAT = 24 + 26 + 7 = 57`), `Sum × Length`, `Sum ÷ Length`, or digit-sum reduction (`M = 13 → 1+3 = 4`).',
          '**Chinese / Sentence Substitution Coding**: Compare pairs of coded sentences to isolate common words and cancel matching code tokens! Example: `"sky is blue" = "la ti mo"`, `"blue sea" = "mo ra"` ⇒ `"blue" = "mo"`.',
          '**Symbol Re-assignment (`"called"` vs `"means"`)**: Be eagle-eyed with phrasing! If *"white is called blue, blue is called red"*, what is the color of milk? Milk is *white* → **called `blue`** (stop immediately at the FIRST jump, never chain further!).',
          '**Matrix Coding (Row–Column Order)**: Verify whether the question defines **`Row–Column`** (`23` = Row 2, Col 3) or `Column–Row`. Always eliminate wrong options from the **LAST letter** first—it usually kills 3 options fastest!',
          '**Binary / Two-Symbol Coding (`@` / `#`, `0` / `1`)**: Convert symbols directly to binary bits (`1` and `0`), read left-to-right using powers of 2 (`32, 16, 8, 4, 2, 1`), and verify the exact arithmetic expression.',
          '**Direct Letter Substitution**: When a letter’s code stays identical across two unrelated words (`BANK → @#%&`, `NEAR → %^#*` ⇒ `N = %`, `A = #`), simply copy each symbol position directly.'
        ]
      },
      {
        heading: 'Number Series: Differences, Primes, Powers, Fibonacci & Wrong-Term',
        body: 'Every number series yields quickly to a disciplined **30-second diagnostic tree**: scan jump size first (small steady jumps → difference; explosive jumps → multiplication/powers; zigzag → alternating).',
        bullets: [
          '**First & Second Differences**: Write gaps between adjacent terms. If the first-difference row isn’t obvious, take the **second difference** (constant 2nd diff = quadratic `an² + bn + c`; constant 3rd diff = cubic!).',
          '**Multiplication + Offset (`×k ± c`)**: Rapidly growing series usually follow `×2 + 1`, `×3 − 2`, or `×1.5`, `×2`, `×2.5`, `×3` (fractional multipliers show odd-to-even smoothing like `10, 15, 30, 75, 225`).',
          '**Square, Cube & Near-Power Templates**: Memorize **`n² ± 1`** (`0, 3, 8, 15, 24, 35, 48...`), **`n³ ± 1`** (`0, 7, 26, 63, 124, 215...`), **`n³ − n`** (`0, 6, 24, 60, 120, 210...`), and **`n² + n`** (`2, 6, 12, 20, 30, 42...`).',
          '**Prime Number Traps**: Watch for **`2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31`**! Note **`2`** is prime (and **`1`** is NOT prime, **`9`** and **`15`** are NOT prime!). Prime differences trip up candidates who assume odd numbers.',
          '**Alternating & Fibonacci Series**: If values rise and fall irregularly, split into **odd-index terms** (`1st, 3rd, 5th...`) and **even-index terms** (`2nd, 4th, 6th...`). Also check **Fibonacci-style**: `T_n = T_(n−1) + T_(n−2)`.',
          '**Wrong-Term Detection Rule**: One bad term poisons **TWO adjacent differences**! Look for the two neighboring gaps that break the pattern—the element shared right between those two corrupted gaps is the wrong term.'
        ]
      },
      {
        heading: 'Letter Series, Alphanumeric Triplets & Repeated Block Series',
        body: 'Letter series operate on exact numeric positions (`A = 1` to `Z = 26`). Convert letters to numbers immediately instead of reciting the alphabet on your fingers.',
        bullets: [
          '**Single-Letter & Multi-Letter Triplets**: Decode **1st letters across all terms** first (`A, D, G, J` → `+3`), then 2nd letters, then 3rd. Often checking just the 1st and last letters identifies the unique MCQ option.',
          '**Alphanumeric Hybrid Series**: Treat digits and letters as **independent parallel tracks** (`A2Z, C4X, E8V, G16T` → `+2`, `×2`, `−2`). Check whether the digit equals the **sum or difference** of the letters’ positions!',
          '**Continuous Repeating Pattern (`a_bc_a_bc`)**: Count **total characters INCLUDING blanks**! Factor that length (e.g., `12 = 3×4` or `4×3`, `15 = 3×5`, `16 = 4×4`, `20 = 4×5`) and split into equal blocks to read the repeating template immediately.',
          '**Cyclic / Growing Block Patterns**: If equal blocks fail, check **growing/cyclic blocks** like `a / ab / abc / abcd` or `aa / bbb / cccc` or `abc / bca / cab`.',
          '**Vowel / Mirror Symmetry Series**: Occasional IBA tricks list only vowels (`A, E, I, O, U`), letters with vertical mirror symmetry (`A, H, I, M, O, T, U, V, W, X, Y`), or alphabetical reverses (`Z, Y, X`).',
          '**Wrap-Around Discipline**: Remember `Z = 26`, so `27 ≡ A (1)`, `28 ≡ B (2)`, `0 ≡ Z (26)`, `−1 ≡ Y (25)`. Always apply `mod 26` cleanly!'
        ]
      },
      {
        heading: 'Blood Relations: Family Tree, Coded Relations & Pointing-to-Photo',
        body: 'Never solve blood-relation chains inside your head—**gender ambiguity** and **generation drift** create effortless traps. Use a crisp 5-symbol family tree diagram (`□` Male, `○` Female, `═` Married, `─` Sibling, `│` Next Gen) every single time.',
        diagram: 'fig-iba-blood-direction',
        bullets: [
          '**5-Symbol Family Tree Standard**: `□` = Male, `○` = Female, `═` = Married couple (same row), `─` = Sibling (same row), `│` = Parent above Child (one row down). Keep generations strictly aligned horizontally!',
          '**Gender-Never-Assumed Rule**: Never assume a person’s gender from their **name** (e.g., *Kiran, Shuvo, Pinky, Alex*)! Only explicit words (`he, she, son, daughter, father, mother, husband, wife, brother, sister`) fix gender.',
          '**Symmetric Sibling vs In-Law Traps**: If `A` is `B`’s *husband*, `B` is automatically `A`’s *wife*. If `X` is `Y`’s *brother*, `Y` could still be `X`’s *brother* OR *sister*! Distinguish **Paternal** (father’s side) vs **Maternal** (mother’s side) carefully.',
          '**Pointing-to-Photo ("Back-to-Front" Anchor)**: Replace **`"my"`** with the speaker’s actual gender/name, then break phrases at every **`"of"`** starting from **`"my ..."`** and walking backward! Phrase *"The only son of my father"* = **the speaker himself** (if male) or **the speaker’s brother** (if female)!',
          '**Coded Relations (`A + B`, `A × B`)**: First check **directionality**! Notice whether `A − B` means *"`A` is the father of `B`"* (forward) or *"`B` is the father of `A`"* (backward—huge trap!).',
          '**Fast Elimination for Coded MCQs**: Use (1) **Gender Filter** (e.g., if `M` must be male/father, eliminate any option where `M` stands at the end without a gender clue or has a female operator) and (2) **Generation Gap Filter** (`Parent = +1, Sibling/Spouse = 0, Child = −1`, sum must match target relation!).'
        ]
      },
      {
        heading: 'Direction Sense: 8-Point Compass, Pythagoras, Turns & Shadow Rule',
        body: 'Direction sense combines **2D coordinate vectors** with **relative rotations** and **solar shadows**. Tracking `(x, y)` coordinates where North = `+y`, South = `−y`, East = `+x`, West = `−x` eliminates spatial confusion completely.',
        bullets: [
          '**8-Point Compass & 45° Sectors**: Four cardinal axes (`N, E, S, W`) separated by `90°`, four intercardinal diagonals (`NE, SE, SW, NW`) at `45°` midway. Note **`Left = −90° (anticlockwise)`** and **`Right = +90° (clockwise)`**.',
          '**Fast Left–Right Cancellation**: When asked *only* for the **final facing direction**, cancel every `L + R` pair! Remaining `2L` or `2R` = **opposite direction** (`180°`); `4L` or `4R` = **same direction** (`0°`); `3R ≡ 1L` and `3L ≡ 1R`.',
          '**Vector Method & Shortest Distance**: Sum all East–West moves into **`Δx = E − W`** and North–South moves into **`Δy = N − S`**. Shortest (displacement) distance = **`√(Δx² + Δy²)`**, while total distance walked = sum of all magnitudes!',
          '**Classic Exam Pythagorean Triples**: Memorize `(3, 4, 5)`, `(6, 8, 10)`, `(5, 12, 13)`, `(8, 15, 17)`, `(7, 24, 25)`, and `(9, 12, 15)` to compute hypotenuses in 2 seconds without squaring.',
          '**Direction Phrase Trap (`A from B` vs `B from A`)**: *"How far and in which direction is the END point FROM the START point?"* Always place your compass origin AT the word right after **`"FROM"`**!',
          '**Morning & Evening Shadow Rule**: Sun rises in the **East** (morning) → ALL shadows fall to the **West**. Sun sets in the **West** (evening) → ALL shadows fall to the **East**. At **12:00 noon**, the sun is overhead → **no horizontal shadow**! Shortcut: **Morning facing North ⇒ shadow to LEFT**; facing South ⇒ shadow to RIGHT (flip both in the evening!).'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 7.1: Alphabet Positions (EJOTY) & Reverse Opposite Pairs (Sum = 27)',
        headers: ['Letter', 'Forward Pos', 'Opposite', 'Opposite Pos', 'Sum Check', 'Memory Hook'],
        rows: [
          ['A', '1', 'Z', '26', '27', 'A–Z'],
          ['C', '3', 'X', '24', '27', 'CX'],
          ['E', '5', 'V', '22', '27', 'EV (EJOTY = 5)'],
          ['G', '7', 'T', '20', '27', 'GT Road'],
          ['H', '8', 'S', '19', '27', 'High School'],
          ['J', '10', 'Q', '17', '27', 'JQ (EJOTY = 10)'],
          ['K', '11', 'P', '16', '27', 'KP'],
          ['L', '12', 'O', '15', '27', 'LO (EJOTY = 15)'],
          ['M', '13', 'N', '14', '27', 'MN (Exact Middle)'],
          ['Y', '25', 'B', '2', '27', 'BY (EJOTY = 25)']
        ]
      },
      {
        title: 'Table 7.2: Blood Relation Family Tree Symbols & Generation Gaps',
        headers: ['Relation / Symbol', 'Notation', 'Generation Gap', 'Gender Definite?', 'Key Exam Caution'],
        rows: [
          ['Male / Female', '□  /  ○', '0', 'Yes (M / F)', 'Never infer gender from name alone'],
          ['Married Couple', 'A ═ B', '0', 'Opposite (trad.)', 'Husband ↔ Wife implies both genders'],
          ['Siblings', 'A ─ B', '0', 'Only if stated', 'Brother of Y leaves Y’s gender unknown'],
          ['Father / Mother', '↑ +1 row', '+1', 'Yes (M / F)', 'Distinguish paternal vs maternal'],
          ['Son / Daughter', '↓ −1 row', '−1', 'Yes (M / F)', 'Check "only son" vs "only child"'],
          ['Grandparent', '↑↑ +2 rows', '+2', 'Yes (M / F)', 'Father’s father vs Mother’s father'],
          ['Uncle / Aunt', 'Sibling of ↑', '+1', 'Yes (M / F)', 'Includes maternal uncle & in-laws'],
          ['Nephew / Niece', 'Child of ─', '−1', 'Yes (M / F)', 'Check brother’s vs sister’s child'],
          ['Brother-/Sister-in-law', 'Spouse’s ─', '0', 'Yes (M / F)', 'Could also be sibling’s spouse']
        ]
      },
      {
        title: 'Table 7.3: Morning & Evening Shadow Direction Lookup Table',
        headers: ['Time of Day', 'Sun Position', 'Shadow Falls Toward', 'Person Facing', 'Shadow Side (Relative)'],
        rows: [
          ['Morning (Sunrise)', 'East', 'West', 'North', 'To person’s LEFT'],
          ['Morning (Sunrise)', 'East', 'West', 'South', 'To person’s RIGHT'],
          ['Morning (Sunrise)', 'East', 'West', 'East', 'Behind the person'],
          ['Morning (Sunrise)', 'East', 'West', 'West', 'In front of the person'],
          ['Evening (Sunset)', 'West', 'East', 'North', 'To person’s RIGHT'],
          ['Evening (Sunset)', 'West', 'East', 'South', 'To person’s LEFT'],
          ['Evening (Sunset)', 'West', 'East', 'East', 'In front of the person'],
          ['Evening (Sunset)', 'West', 'East', 'West', 'Behind the person'],
          ['Noon (12:00 PM)', 'Overhead', 'None (at feet)', 'Any direction', 'No horizontal shadow']
        ]
      }
    ],
    formulas: [
      { name: 'Reverse Opposite Letter Rule', eq: 'Pos(Letter) + Pos(Opposite) = 27', note: 'Opposite letter index = 27 − k (e.g., C=3 ⇒ X=24).' },
      { name: 'Caesar Cipher Wrap-Around', eq: 'C = ((P − 1 + k) mod 26) + 1', note: 'Maps A=1..Z=26 cleanly around Z → A for shift +k.' },
      { name: 'Constant Second Difference', eq: 'T_n = a n^2 + b n + c', note: 'Whenever Δ² is constant, the series is purely quadratic.' },
      { name: 'Classic Near-Power Templates', eq: 'n^2 ± 1,   n^3 ± 1,   n^2 + n,   n^3 − n', note: 'Covers >60% of BB AD and IBA missing-term items.' },
      { name: 'Fibonacci Recurrence', eq: 'T_n = T_(n−1) + T_(n−2)', note: 'Check sum of previous two (or three for Tribonacci) terms.' },
      { name: 'Repeating Block Factorization', eq: 'L = m × b', note: 'Total length L (including blanks) splits into m blocks of size b.' },
      { name: 'Generation Gap Check (Coded)', eq: 'ΔG = G(Target) − G(Start)', note: 'Parent=+1, Sibling/Spouse=0, Child=−1; eliminates wrong trees fast.' },
      { name: 'Direction Vector Displacement', eq: 'd = √(Δx^2 + Δy^2)', note: 'Δx = East − West; Δy = North − South (shortest straight-line distance).' },
      { name: 'Rotation Turn Net Angle', eq: 'θ_net = 90° × (R − L) + (45° diagonal turns)', note: 'Net ±360° restores original heading; ±180° reverses it.' },
      { name: 'Solar Shadow Direction', eq: 'Morning: West (L if N);  Evening: East (R if N)', note: 'Shadow always points directly opposite the sun’s compass bearing.' }
    ],
    workedExamples: [
      {
        title: 'Example 7.1: Reverse Pair + Alternating Shift Coding',
        problem: 'In two separate bank ciphers:\n(a) If **`BANK`** is coded as **`YZMP`** (mirror pair), decode **`CASH`**.\n(b) If **`BANK`** is coded as **`CZPI`** (progressive alternating shift), encode **`LOAN`** using the same rule.',
        steps: `Part (a) — Reverse Alphabet Pair (\`Sum = 27\`):
Given: \`B(2) → Y(25)\`, \`A(1) → Z(26)\`, \`N(14) → M(13)\`, \`K(11) → P(16)\`.
Check sums: \`2+25=27\`, \`1+26=27\`, \`14+13=27\`, \`11+16=27\`!

Step 1 — Decode \`CASH\` via \`27 − Pos\`:
• \`C(3) → 27 − 3 = 24 → X\`
• \`A(1) → 27 − 1 = 26 → Z\`
• \`S(19) → 27 − 19 = 8 → H\`
• \`H(8) → 27 − 8 = 19 → S\`
Part (a) result: **\`XZHS\`**.

Part (b) — Alternating Shift (\`+1, −1, +2, −2\`):
Verify \`BANK → CZPI\`:
• \`B(2) + 1 = 3 → C\`
• \`A(1) − 1 = 0 ≡ 26 → Z\` (wrap around!)
• \`N(14) + 2 = 16 → P\`
• \`K(11) − 2 = 9 → I\`

Step 2 — Encode \`LOAN\` with \`+1, −1, +2, −2\`:
• \`L(12) + 1 = 13 → M\`
• \`O(15) − 1 = 14 → N\`
• \`A(1) + 2 = 3 → C\`
• \`N(14) − 2 = 12 → L\`

Answer: (a) ==XZHS==, (b) ==MNCL==.`,
        shortcut: 'Always write positions directly below letters! If opposite sums equal `27`, it’s pure mirror coding; otherwise inspect `Code − Plain` differences (`+1, −1, +2, −2`).'
      },
      {
        title: 'Example 7.2: Wrong-Term Detection Using Differences & Second Differences',
        problem: 'Find the **wrong term** in the number series: `3, 7, 15, 29, 43, 63, 87` and state what term should replace it.',
        steps: `Given:
Series: \`3, 7, 15, 29, 43, 63, 87\`

Rule:
Compute first differences (\`Δ_1\`). A single wrong term corrupts **two adjacent differences** while leaving their sum unchanged!

Step 1 — Compute observed first differences:
\`7 − 3 = 4\`
\`15 − 7 = 8\`
\`29 − 15 = 14\`  (suspicious!)
\`43 − 29 = 14\`  (suspicious!)
\`63 − 43 = 20\`
\`87 − 63 = 24\`

Step 2 — Inspect intact difference pattern:
\`4, 8, [?, ?], 20, 24\`
Notice constant step **\`+4\`** (second difference = \`4\`)!
Missing differences MUST be **\`12\`** and **\`16\`**!
Check sum invariant: \`12 + 16 = 28 = 14 + 14\` (exact match!).

Step 3 — Recompute the corrupted term:
\`15 + 12 = 27\` (and check next: \`27 + 16 = 43\`!).

Answer: Wrong term is ==29== (should be ==27==).`,
        shortcut: 'Look for the **twin broken gaps** (`14, 14` between `8` and `20`). Their sum is `28 = 12 + 16`, pinning the error right on the number sitting between them (`29 → 27`)!'
      },
      {
        title: 'Example 7.3: Repeating Block Letter Series & Number-Letter Hybrid',
        problem: '(a) Fill the blanks to complete the continuous repeating letter series: `a _ c d _ b c d a _ c d`.\n(b) Find the missing term: `B2Y, E6V, H12S, K20P, ?`.',
        steps: `Part (a) — Block Factorization:
Count total positions in \`a _ c d _ b c d a _ c d\`:
Total length = \`12\` characters.
Try factoring \`12 = 3 × 4\` (3 blocks of 4 letters):
• Block 1: \`a _ c d\`
• Block 2: \`_ b c d\`
• Block 3: \`a _ c d\`

Step 1 — Overlay identical columns to fill blanks:
Pos 1 = \`a\`, Pos 2 = \`b\`, Pos 3 = \`c\`, Pos 4 = \`d\`.
Repeating block is **\`abcd\`** → missing letters in order: **\`b, a, b\`**.

Part (b) — Independent Track Decoding (\`B2Y, E6V, H12S, K20P, ?\`):
• **1st Letter**: \`B(2), E(5), H(8), K(11)\` → \`+3\` ⇒ next = \`14\` (**\`N\`**).
• **Number**: \`2, 6, 12, 20\` → gaps \`+4, +6, +8\` (\`n^2 + n\`) ⇒ next = \`20 + 10 = 30\` (**\`30\`**).
• **3rd Letter**: Opposite of 1st! \`N(14)\` opposite = \`27 − 14 = 13\` (**\`M\`**).

Answer: (a) ==b, a, b== (block \`abcd\`), (b) ==N30M==.`,
        shortcut: 'Always count total length (including blanks) first! `12` characters screams `3×4` or `4×3`. Overlay the blocks vertically and read the blanks effortlessly!'
      },
      {
        title: 'Example 7.4: Coded Blood Relation & Pointing-to-Photo Breakdown',
        problem: '(a) If `A + B` means *"A is the brother of B"*, `A − B` means *"A is the mother of B"*, and `A × B` means *"A is the husband of B"*, how is **`P`** related to **`S`** in **`P × Q − R + S`**?\n(b) Pointing to a man in a photograph, Nusrat (female) says: *"His mother is the only daughter of my father."* How is the man related to Nusrat?',
        diagram: 'fig-iba-blood-direction',
        steps: `Part (a) — Coded Relation Tree (\`P × Q − R + S\`):
Step 1 — Decode pairwise from left to right:
• \`P × Q\`: \`P\` (□) is husband of \`Q\` (○). ⇒ \`P ═ Q\` (Generation 0).
• \`Q − R\`: \`Q\` (○) is mother of \`R\`. ⇒ \`R\` is child of \`P ═ Q\` (Generation −1).
• \`R + S\`: \`R\` (□) is brother of \`S\` (gender unknown). ⇒ \`R ─ S\` (same row −1).

Step 2 — Read relation from \`P\` to \`S\`:
Since \`S\` is \`R\`’s sibling, \`S\` is also a child of \`P ═ Q\`.
And \`P\` is male (□) ⇒ **\`P\` is the Father of \`S\`**.

Part (b) — Pointing-to-Photo (Back-to-Front):
Statement: *"His mother is the only daughter of my father."*
• *"my father"* = Nusrat’s father.
• *"the only daughter of my father"* = **Nusrat herself** (since Nusrat is female!).
• Replace in sentence: *"His mother is **Nusrat**."*
⇒ The man is Nusrat’s **Son**.

Answer: (a) ==Father==, (b) ==Son==.`,
        shortcut: 'Generation check for (a): `×(0) + −(+1) + +(0) = +1` (male) ⇒ **Father**! In pointing questions, collapse *"only daughter of my father"* directly into *"me"* when speaker is female!'
      },
      {
        title: 'Example 7.5: Direction Sense Vector Distance & Morning Shadow Puzzle',
        problem: '(a) Rina walks `8 km` East, turns left and walks `6 km`, turns left again and walks `16 km`, and finally turns left and walks `12 km`. Find her **shortest distance** and **direction FROM her starting point**.\n(b) One morning after sunrise, Karim and Hasan stand facing each other. If Hasan’s shadow falls **exactly to Karim’s right**, which direction is **Karim facing**?',
        diagram: 'fig-iba-blood-direction',
        steps: `Part (a) — 2D Coordinate Vector Method:
Start at origin \`(0, 0)\`. Assign: East=\`+x\`, West=\`−x\`, North=\`+y\`, South=\`−y\`.

Step 1 — Track each leg and heading (Left = 90° anticlockwise):
• Leg 1: \`8 km\` East ⇒ \`(8, 0)\` (facing East)
• Leg 2: Left = North, \`6 km\` ⇒ \`(8, 6)\` (facing North)
• Leg 3: Left = West, \`16 km\` ⇒ \`(−8, 6)\` (facing West)
• Leg 4: Left = South, \`12 km\` ⇒ \`(−8, −6)\` (facing South)

Step 2 — Compute displacement vector from Start \`(0, 0)\`:
\`Δx = −8\` (\`8 km\` West), \`Δy = −6\` (\`6 km\` South).
Shortest distance = √((−8)^2 + (−6)^2) = √(64 + 36) = √100 = 10 km.
Quadrant: \`(−, −)\` = **South-West**.

Part (b) — Morning Shadow Rule:
In the morning, Sun is in the **East** ⇒ ALL shadows fall to the **West**.
Given: Shadow falls to **Karim’s RIGHT**.
So **Karim’s RIGHT = West**.
Stand facing **South** → your right hand points **West**!
(Check: Facing North ⇒ right is East; facing South ⇒ right is West.)

Answer: (a) ==10 km South-West==, (b) ==South==.`,
        shortcut: 'Combine opposing legs instantly: `E − W = 8 − 16 = −8`, `N − S = 6 − 12 = −6` ⇒ triple `(6, 8, 10)` = **`10 km South-West`**! Morning shadow = West; right = West ⇒ facing **South**!'
      }
    ],
    setterTraps: [
      'Reverse-Alphabet Sum-26 vs Sum-27 Trap: Mirror pairs (`A↔Z`, `C↔X`) always sum to **`27`**, NOT `26`! Subtracting from `26` shifts every decoded letter off by 1.',
      '"Is Called" Chaining Trap: *"If water is called food, food is called tree, tree is called sky — what do we drink?"* Answer is **`food`** (stop at the FIRST substitution!). Never chain `water → food → tree → sky`!',
      'Prime vs Odd Trap in Series: When gaps read `2, 3, 5, 7, 11`, the next gap is **`13`** (prime), NOT `9`—and `1` is NOT a prime number (বাংলা সতর্কতা: `9` মৌলিক নয়, আর `2` একমাত্র জোড় মৌলিক সংখ্যা!).',
      'Wrong-Term Neighbor Trap: Remember one wrong term corrupts **two consecutive gaps** whose sum stays intact—don’t blame the endpoint next to a single odd gap!',
      'Name-Gender Assumption Trap: In Blood Relations, never guess gender from names like *Suman, Kiran, Robin,* or *Alex*. If gender isn’t proved by relation words (`son/mother/wife`), mark it unknown (`?`) and watch for `"Cannot be determined"`!',
      '`"FROM"` Reference-Point Trap: *"Direction of A from B"* places the compass center at **`B`**, whereas *"Direction of B from A"* reverses the answer by 180°! Read the preposition twice.'
    ],
    uncommonFramework: '5-Step Attack Framework for Unseen Analytical Puzzles (Ch. 7):\n1) Coding-Decoding: Write `1..26` numbers directly below letters (`EJOTY`!). Test uniform shift → opposite sum `27` → alternating/progressive shift → vowel/consonant split → reversal/pair-swap.\n2) Series & Wrong-Term: Compute 1st differences → 2nd differences → multiplication/offset (`×k ± c`) → alternating odd/even split → near-powers (`n²±1, n³±1`) → primes.\n3) Repeated Letter Blocks: Count total length INCLUDING blanks, factor (`12 = 3×4`, `15 = 3×5`, `16 = 4×4`), and align blocks vertically to read every blank.\n4) Blood Relations: Draw a crisp horizontal-generation family tree (`□, ○, ═, ─, │`). For coded options, eliminate via **Gender Filter** + **Generation Gap Sum** first!\n5) Direction Sense: Use `(Δx, Δy)` Cartesian coordinates for shortest distance (`√(Δx² + Δy²)`), cancel `L/R` pairs for final heading, and fix morning shadow = West / evening shadow = East.',
    mcqs: [
      {
        q: 'In a certain code, each letter is shifted +3 forward (with Z wrapping to C). How is "BANK" coded?',
        options: ['EDQN', 'DCQN', 'EDQM', 'ECPN'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Shift `+3`:\n`B(2) + 3 = 5 (E)`, `A(1) + 3 = 4 (D)`, `N(14) + 3 = 17 (Q)`, `K(11) + 3 = 14 (N)`.\nResult = ==EDQN==.'
      },
      {
        q: 'Using the Reverse Alphabet code (A↔Z, B↔Y, ... sum = 27), how is "GOLD" coded?',
        options: ['SKOW', 'TLOV', 'UMOW', 'TLOW'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Apply `27 − Pos`:\n`G(7) → 20 (T)`, `O(15) → 12 (L)`, `L(12) → 15 (O)`, `D(4) → 23 (W)`.\nResult = ==TLOW==.'
      },
      {
        q: 'In a code, "MATH" is written as "NBVJ" (+1, +1, +2, +2). How is "BANK" coded using the exact same shift pattern?',
        options: ['CBPN', 'CBPL', 'CCPM', 'CBPM'],
        ans: 3,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Apply `+1, +1, +2, +2`:\n`B(2)+1 = C`, `A(1)+1 = B`, `N(14)+2 = P`, `K(11)+2 = M`.\nResult = ==CBPM==.'
      },
      {
        q: 'If A=1, B=2, ..., Z=26, and "CAT" = 24, "DOG" = 26, what is the code for "BANK"?',
        options: ['26', '32', '30', '28'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Check pattern: `CAT = 3+1+20 = 24`; `DOG = 4+15+7 = 26`.\nFor `BANK`: `2 + 1 + 14 + 11` = ==28==.'
      },
      {
        q: 'In a substitution code, "white is called blue", "blue is called red", "red is called yellow", and "yellow is called green". What is the color of human blood in this code?',
        options: ['blue', 'red', 'yellow', 'green'],
        ans: 2,
        tag: 'Petrobangla',
        examTag: 'Petrobangla',
        exp: 'Human blood is actually *red*. Stop at the FIRST substitution: `"red is called yellow"` ⇒ ==yellow==.'
      },
      {
        q: 'In a sentence code: "good bank rate" = "ka lo mi", "high bank profit" = "mi ta zu", "good profit" = "ka ta". What is the code for "rate"?',
        options: ['ka', 'zu', 'mi', 'lo'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Sentences 1 & 2 share `bank` ⇒ `mi`.\nSentences 1 & 3 share `good` ⇒ `ka`.\nRemaining in Sentence 1: `rate` = ==lo==.'
      },
      {
        q: 'In a binary code, 1 is written as # and 0 is written as @. What decimal value does #@#@@ represent?',
        options: ['18', '20', '22', '24'],
        ans: 1,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Convert `#=1, @=0`: `#@#@@ = 10100_2`.\nEvaluate: `16 + 0 + 4 + 0 + 0` = ==20==.'
      },
      {
        q: 'Find the next number in the series: 2, 6, 12, 20, 30, 42, ?',
        options: ['52', '54', '56', '60'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Pattern is `n^2 + n` (differences `+4, +6, +8, +10, +12`): next gap is `+14`.\n`42 + 14` = ==56== (check `7^2 + 7 = 56`).'
      },
      {
        q: 'Find the next number in the series: 5, 7, 10, 15, 22, 33, ?',
        options: ['44', '45', '46', '48'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'First differences are **prime numbers**: `2, 3, 5, 7, 11`.\nNext prime difference is **`13`**.\n`33 + 13` = ==46==.'
      },
      {
        q: 'Find the missing term in the series: 3, 8, 18, 38, 78, ?',
        options: ['148', '156', '158', '160'],
        ans: 2,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Rule: `T_n = 2 × T_(n−1) + 2` (or gaps `+5, +10, +20, +40, +80`).\n`78 × 2 + 2 = 156 + 2` = ==158==.'
      },
      {
        q: 'Find the next term in the alternating series: 10, 18, 15, 24, 20, 30, ?',
        options: ['25', '35', '36', '28'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Split into two tracks:\n• Odd terms: `10, 15, 20, ?` (`+5`) ⇒ ==25==.\n• Even terms: `18, 24, 30` (`+6`).'
      },
      {
        q: 'Find the WRONG term in the series: 4, 9, 19, 39, 77, 159',
        options: ['9', '19', '39', '77'],
        ans: 3,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'Pattern is `×2 + 1`: `4×2+1=9`, `9×2+1=19`, `19×2+1=39`, `39×2+1=79` (not `77`!), `79×2+1=159`.\nWrong term = ==77==.'
      },
      {
        q: 'Find the next term in the letter series: ADG, CFI, EHK, ?',
        options: ['GJM', 'GKM', 'FJM', 'GJL'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Each letter shifts **`+2`** across terms:\n• 1st: `A(1), C(3), E(5)` → `G(7)`\n• 2nd: `D(4), F(6), H(8)` → `J(10)`\n• 3rd: `G(7), I(9), K(11)` → `M(13)`\nNext term = ==GJM==.'
      },
      {
        q: 'Fill in the blanks to complete the repeating series: a b _ d a _ c d _ b c _',
        options: ['c, b, a, d', 'c, a, b, d', 'b, c, a, d', 'c, b, d, a'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Total length = `12 = 3 × 4`. Split into 3 blocks: `ab_d | a_cd | _bc_`.\nMatching column-by-column gives repeating block `abcd`.\nBlanks in order = ==c, b, a, d==.'
      },
      {
        q: 'Pointing to a woman, Farhan (male) says: "She is the daughter of the only son of my grandfather." How is the woman related to Farhan?',
        options: ['Mother', 'Sister', 'Aunt', 'Cousin'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '"Only son of my grandfather" = Farhan’s **father** (assuming paternal grandfather with one son).\n"Daughter of my father" = Farhan’s ==Sister==.'
      },
      {
        q: 'A is B’s sister. C is B’s mother. D is C’s father. E is D’s mother. How is A related to D?',
        options: ['Grandmother', 'Granddaughter', 'Daughter', 'Grandfather'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '`D` is `C`’s father; `C` is mother of `B` and `A` (since `A` is `B`’s sister, so `A` is female).\nThus `A` is `D`’s daughter’s daughter = ==Granddaughter==.'
      },
      {
        q: 'If A + B means "A is the father of B", A − B means "A is the sister of B", and A × B means "A is the mother of B", which expression shows that "P is the maternal uncle of R"?',
        options: ['P + Q − R', 'P − Q × R', 'Cannot be formed (no brother operator)', 'P × Q + R'],
        ans: 2,
        tag: 'IBA',
        examTag: 'IBA',
        exp: 'To be *maternal uncle*, `P` must be the **brother** of `R`’s mother (`Q`). None of `+` (father), `−` (sister), or `×` (mother) defines "is the brother of" (nor can a male sibling of `Q` be fixed without a father/husband/brother link). Hence ==Cannot be formed (no brother operator)==.'
      },
      {
        q: 'A man starts facing North. He turns 90° clockwise, then 180° anticlockwise, then 270° clockwise, and finally 90° anticlockwise. Which direction is he facing now?',
        options: ['North', 'East', 'South', 'West'],
        ans: 1,
        tag: 'NSI AD',
        examTag: 'NSI AD',
        exp: 'Clockwise = `+`, Anticlockwise = `−`.\nNet turn = `+90 − 180 + 270 − 90 = +90°` (90° clockwise from North) = ==East==.'
      },
      {
        q: 'Rahim walks 5 km North, then turns East and walks 12 km. What is his shortest distance and direction FROM the starting point?',
        options: ['13 km North-West', '13 km North-East', '17 km North-East', '13 km South-East'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Displacement vector: `(Δx, Δy) = (+12, +5)`.\nDistance = `√(12^2 + 5^2) = √169 = 13 km`.\nDirection from origin `(+, +)` = ==13 km North-East==.'
      },
      {
        q: 'One evening just before sunset, two friends Sara and Mitu stood talking face to face. If Sara’s shadow fell strictly to Mitu’s RIGHT, which direction was Mitu facing?',
        options: ['North', 'South', 'East', 'West'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'At sunset (evening), the Sun is in the **West** ⇒ ALL shadows fall to the **East**.\nGiven shadow is to **Mitu’s RIGHT** ⇒ Mitu’s right = East.\nThe person whose right hand points East is facing ==North==.'
      }
    ],
    written: [
      {
        q: 'A financial institution encrypts 5-letter client codes using a two-step cipher:\nStep 1: Replace each letter with its **Reverse Alphabet Partner** (A↔Z, sum = 27).\nStep 2: Shift odd-positioned letters (1st, 3rd, 5th) forward by +2 and even-positioned letters (2nd, 4th) backward by −1 (wrapping modulo 26).\n(a) Encrypt the word **TRADE**.\n(b) Verify your algorithm by writing the inverse decryption rule and recovering **TRADE** from your ciphertext.',
        marks: 10,
        framework: '1) Write forward positions (1–26) → 2) Apply mirror (27−p) → 3) Apply alternating shift (+2, −1, +2, −1, +2) → 4) Invert Step 2 then Step 1 to verify',
        modelAnswer: `Given Word: \`TRADE\`
Positions: \`T = 20, R = 18, A = 1, D = 4, E = 5\`.

Step 1 — Reverse Alphabet Partner (\`27 − Pos\`):
• \`T(20) → 7 (G)\`
• \`R(18) → 9 (I)\`
• \`A(1) → 26 (Z)\`
• \`D(4) → 23 (W)\`
• \`E(5) → 22 (V)\`
Intermediate string: **\`GIZWV\`**.

Step 2 — Position-Based Shift (\`+2, −1, +2, −1, +2\` mod 26):
• 1st: \`G(7) + 2 = 9 → I\`
• 2nd: \`I(9) − 1 = 8 → H\`
• 3rd: \`Z(26) + 2 = 28 ≡ 2 → B\` (wrap around!)
• 4th: \`W(23) − 1 = 22 → V\`
• 5th: \`V(22) + 2 = 24 → X\`
Ciphertext = **\`IHBVX\`**.

Step 3 — Inverse Decryption Rule (Reverse Order!):
First undo Step 2 (\`−2, +1, −2, +1, −2\` mod 26):
\`I(9)−2 = G(7)\`, \`H(8)+1 = I(9)\`, \`B(2)−2 = 0 ≡ Z(26)\`, \`V(22)+1 = W(23)\`, \`X(24)−2 = V(22)\` → **\`GIZWV\`**.
Next undo Step 1 (\`27 − Pos\`, self-inverse!):
\`G→T, I→R, Z→A, W→D, V→E\` → **\`TRADE\`** (exact recovery!).

Answer: (a) ==IHBVX==; (b) inverse rule undoes shift first (\`−2, +1, −2, +1, −2\`), then applies \`27 − Pos\`, recovering ==TRADE==.`
      },
      {
        q: 'Analyze the following series containing ONE wrong term: **5, 11, 21, 35, 55, 75, 101**. Identify the wrong term, prove the exact closed-form nth-term formula `T_n` governing the corrected series, and calculate `T_12`.',
        marks: 10,
        framework: '1) List 1st differences → 2) Spot corrupted neighbor pair & verify sum invariant → 3) Compute constant 2nd difference → 4) Derive T_n = an² + bn + c and evaluate T_12',
        modelAnswer: `Given Series:
\`5, 11, 21, 35, 55, 75, 101\`

Step 1 — Compute First Differences (\`Δ_1\`):
\`11−5 = 6\`, \`21−11 = 10\`, \`35−21 = 14\`, \`55−35 = 20\`, \`75−55 = 20\`, \`101−75 = 26\`.

Step 2 — Spot Twin Broken Gaps:
Intact differences: \`6, 10, 14, [?, ?], 26\` (constant step **\`+4\`**!).
Expected missing gaps: **\`18\`** and **\`22\`** (check sum: \`18 + 22 = 40 = 20 + 20\`!).
Corrected 5th term: \`35 + 18 = 53\` (check: \`53 + 22 = 75\`!).
Wrong term = **\`55\`** (should be **\`53\`**).

Step 3 — Derive Closed-Form Formula (\`Δ_2 = 4 = 2a ⇒ a = 2\`):
Let \`T_n = 2n^2 + bn + c\`.
• \`n = 1\`: \`2(1) + b + c = 5 ⇒ b + c = 3\`
• \`n = 2\`: \`2(4) + 2b + c = 11 ⇒ 2b + c = 3\`
Subtract: \`b = 0 ⇒ c = 3\`.
Formula: **\`T_n = 2n^2 + 3\`**!
Verify: \`n=1→5, n=2→11, n=3→21, n=4→35, n=5→53, n=6→75, n=7→101\`.

Step 4 — Evaluate \`T_12\`:
T_12 = 2 × (12^2) + 3 = 2 × 144 + 3 = 288 + 3 = 291.

Answer: Wrong term is ==55== (replace with ==53==); formula is ==T_n = 2n^2 + 3==; ==T_12 = 291==.`
      },
      {
        q: 'In a three-generation family of 7 members (A, B, C, D, E, F, G), there are exactly two married couples and zero single parents:\n• A is the father of C, and B is A’s wife.\n• C is the only son of A.\n• D is the daughter of C.\n• E is the wife of C.\n• F is the sister of C.\n• G is the brother of D.\nConstruct the complete family tree and determine: (i) How is B related to G? (ii) How is F related to E? (iii) How is G related to F? (iv) Total male vs female count.',
        marks: 10,
        diagram: 'fig-iba-blood-direction',
        framework: '1) Place couples horizontally (═) by generation → 2) Link children vertically (│) → 3) Verify count (7 members, 2 couples, 0 single parents) → 4) Answer all 4 sub-parts',
        modelAnswer: `Given Constraints (7 members, 2 married couples, 0 single parents):
• Generation +1 (Couples row 1): **\`A(□) ═ B(○)\`**
• Generation 0 (Children of A & B): **\`C(□) ─ F(○)\`**, and Couple 2: **\`C(□) ═ E(○)\`**
• Generation −1 (Children of C & E): **\`D(○) ─ G(□)\`**

Step 1 — Verify Every Single Clue:
• \`A\` is father of \`C\`, \`B\` is \`A\`’s wife → YES.
• \`C\` is only son of \`A\` (so \`F\` is daughter) → YES.
• \`D\` is daughter of \`C\`, \`G\` is brother of \`D\` (son of \`C ═ E\`) → YES.
• \`E\` is wife of \`C\`, \`F\` is sister of \`C\` → YES.
• Exact count: \`A, B, C, D, E, F, G = 7\`; Couples = \`2\` (\`A═B\`, \`C═E\`); Single parents = \`0\`.

Step 2 — Answer Each Relationship Query:
(i) \`B\` to \`G\`: \`B\` is mother of \`C\`, and \`G\` is son of \`C\` ⇒ **Paternal Grandmother**.
(ii) \`F\` to \`E\`: \`F\` is sister of \`E\`’s husband \`C\` ⇒ **Sister-in-law**.
(iii) \`G\` to \`F\`: \`G\` is son of \`F\`’s brother \`C\` ⇒ **Nephew**.
(iv) Gender count: Males = \`{A, C, G}\` (**3**); Females = \`{B, D, E, F}\` (**4**).

Answer: (i) ==Paternal Grandmother==, (ii) ==Sister-in-law==, (iii) ==Nephew==, (iv) ==3 Males, 4 Females==.`
      },
      {
        q: 'A courier van starts from Depot O, drives 10 km North to A, turns East and drives 15 km to B, turns South and drives 22 km to C, turns West and drives 24 km to D, and finally turns North and drives 24 km to E. However, there is a direct diagonal highway connecting O to E. (a) Find the **exact coordinates** of each stop relative to O(0, 0). (b) Compute the **total distance driven** vs the **shortest straight-line highway distance OE**. (c) State the exact compass direction of **E from O** AND **O from E**.',
        marks: 10,
        diagram: 'fig-iba-blood-direction',
        framework: '1) Track (x, y) coordinates leg by leg → 2) Sum absolute legs for road distance → 3) Apply Pythagoras for OE → 4) Check both "from" directions',
        modelAnswer: `Given Coordinates:
Origin \`O = (0, 0)\`. Convention: East = \`+x\`, West = \`−x\`, North = \`+y\`, South = \`−y\`.

Step 1 — (a) Coordinates of Every Stop:
• \`O\` = \`(0, 0)\`
• \`A\` (\`10 km\` N) = \`(0, +10)\`
• \`B\` (\`15 km\` E) = \`(15, 10)\`
• \`C\` (\`22 km\` S) = \`(15, −12)\`
• \`D\` (\`24 km\` W) = \`(−9, −12)\`
• \`E\` (\`24 km\` N) = **\`(−9, +12)\`**

Vector cross-check:
• Total East–West: \`Δx = +15 − 24 = −9 km\` (\`9 km\` West).
• Total North–South: \`Δy = +10 − 22 + 24 = +12 km\` (\`12 km\` North).

Step 2 — (b) Total Distance vs Shortest Distance:
• Total road distance driven = \`10 + 15 + 22 + 24 + 24 = 95 km\`.
• Shortest distance \`OE\` = √((−9)^2 + 12^2) = √(81 + 144) = √225 = **\`15 km\`**.
(Distance saved by direct highway = \`95 − 15 = 80 km\`!)

Step 3 — (c) Compass Directions (Check Preposition "FROM"):
• **E from O**: Vector from \`O(0,0)\` to \`E(−9,+12)\` is \`(−, +)\` ⇒ **North-West**.
• **O from E**: Reverse vector from \`E(−9,+12)\` to \`O(0,0)\` is \`(+, −)\` ⇒ **South-East**.

Answer: (a) ==O(0,0), A(0,10), B(15,10), C(15,−12), D(−9,−12), E(−9,12)==; (b) Total = ==95 km==, Shortest OE = ==15 km==; (c) E from O = ==North-West==, O from E = ==South-East==.`
      }
    ]
  }
];

module.exports = CHAPTERS_5_TO_7;
