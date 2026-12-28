// Bank & IBA Book 3 of 3 (25th & FINAL Book on অধ্যবসায়!): Banking & Financial Knowledge (Strictly English Medium) — Part 2 (Chapters 5–7)
// Reference: Bank Company Act 1991 • Artha Rin Adalat 2003 • Basel III (BB RBCA Guidelines) • BSEC/DSE/CSE/CDBL • Mishkin • Ross/Westerfield/Jaffe • Mankiw • BB AD / Combined Bank SO / Private Bank MTO / BIBM

const CHAPTERS_5_TO_7 = [
  // =========================================================================
  // CHAPTER 5: Credit Management, Collateral, NPL, Basel III & CAMELS
  // =========================================================================
  {
    id: 'bf-ch5-credit-npl-basel-camels',
    title: 'Chapter 5: Credit Management, Collateral, NPL, Basel III & CAMELS',
    textbook: 'Bank Company Act 1991 • Artha Rin Adalat Ain 2003 • BB BRPD & RBCA Guidelines (Basel III) • Rose & Hudgins • BB AD / Combined Bank SO / BIBM',
    basicsBn: 'এই অধ্যায়টি ব্যাংকিং পরীক্ষার সবচেয়ে হাই-ইল্ড অংশ — **Credit, NPL, Basel III ও CAMELS**। চারটি সোনার নিয়ম মনে রাখুন: (১) **NPL = SS + DF + BL** (কখনও **SMA** যোগ করবেন না; SMA unclassified!); (২) **Basel III (বাংলাদেশ স্ট্যান্ডার্ড)**: `CET1 ≥ 4.5%`, `Tier-1 ≥ 6.0%`, `CRAR = 10.0% + 2.5% CCB = 12.5%`, `LCR ≥ 100%` (৩০ দিন), `NSFR > 100%` (১ বছর); (৩) **Security Charge**: অস্থাবর পণ্যে দখল ব্যাংক নিলে **Pledge**, দখল গ্রাহকের কাছে থাকলে **Hypothecation**, স্থাবর সম্পত্তিতে (জমি/বাড়ি) **Mortgage**; (৪) **CAMELS Rating**-এ `1 = সেরা (Strongest)` এবং `5 = সবচেয়ে দুর্বল`! *বি.দ্র.: BB সময়ে সময়ে Provisioning হার ও Overdue মেয়াদ সার্কুলারের মাধ্যমে হালনাগাদ করে — সর্বশেষ BRPD Circular দেখে নেবেন।*',
    sections: [
      {
        heading: 'Credit Appraisal & the 5 Cs of Credit',
        body: 'Sound lending is the core profit engine and the largest risk source for any commercial bank. Before sanctioning a credit facility, credit officers evaluate borrower willingness and repayment capacity systematically using the **5 Cs of Credit** framework alongside cash-flow projections and Credit Information Bureau (CIB) verification.',
        bullets: [
          '**Character (Willingness to Pay)**: Borrower integrity, past repayment track record, management reputation, litigation history, and clean **CIB** report. Character is the single hardest weakness to cure with extra collateral.',
          '**Capacity (Ability to Pay)**: Sufficiency and stability of operating cash flows relative to debt-service obligations, tested via **DSCR** (Debt Service Coverage Ratio = Net Operating Cash Flow / Total Debt Service; generally `> 1.25×` healthy).',
          '**Capital (Skin in the Game)**: Borrower equity stake, retained earnings, and net worth (`Debt-to-Equity` ratio). Strong equity absorbs business shocks before bank depositors suffer loss.',
          '**Collateral (Secondary Exit)**: Pledged, hypothecated, or mortgaged assets that cushion loss if primary cash flow fails. Sound banking **never** relies on collateral alone as the primary repayment source.',
          '**Conditions (Macro & Industry Environment)**: Loan purpose, sector cyclicality, interest-rate sensitivity, FX exposure, regulatory shifts, and competitive structure (e.g., RMG order flow or energy costs).',
          '**Credit Information Bureau (CIB)**: Established in **1992** inside Bangladesh Bank to maintain a centralized borrower database and prevent habitual defaulters from cycling across banks. Check the latest BB CIB Circular for the mandatory reporting threshold.'
        ]
      },
      {
        heading: 'Security Charges & Collateral Modes (Contract Act 1872 & TPA 1882)',
        body: 'A collateral asset protects a lender only when a legally enforceable **charge** is perfected over it. Under the **Contract Act 1872** and the **Transfer of Property Act 1882**, banks use distinct charge mechanisms depending on whether the security is **movable**, **immovable**, or an **actionable claim**—and whether possession transfers to the bank.',
        bullets: [
          '**Lien (Sec. 170–171, Contract Act 1872)**: Right to *retain* property/securities until dues are settled (no automatic right of sale unless statutory/contractual notice applies). A **Banker’s General Lien** covers securities deposited in ordinary banking course, *excluding* safe-custody items.',
          '**Pledge (Sec. 172, Contract Act 1872)**: Bailment of **movable goods** as security (e.g., gold, pledged commodities, warehoused inventory). **Possession transfers** to the bank (pledgee); **ownership remains** with the borrower (pledgor).',
          '**Hypothecation**: Equitable/floating charge over **movable assets** (e.g., shop inventory, machinery, receivables in Cash Credit accounts) where **neither ownership nor possession** transfers to the bank; the borrower holds goods as trustee.',
          '**Registered (Legal / Simple) Mortgage (TPA 1882)**: Charge over **immovable property** (land, buildings) created by a registered deed at the Sub-Registry Office. Carries highest legal enforceability in Bangladesh, though higher stamp duty and registration costs apply.',
          '**Equitable Mortgage (Deposit of Title Deeds)**: Created simply by depositing original title deeds with intent to secure debt in notified towns. Faster and lower-cost than registered mortgage, widely used for commercial facilities alongside a memorandum of deposit.',
          '**Assignment (Sec. 130, TPA 1882) & Guarantee (Sec. 126, Contract Act 1872)**: **Assignment** transfers *actionable claims* (life insurance policies, contractor bills, FDR proceeds). A **Guarantee** adds a third-party **Surety** with *secondary* liability if the principal debtor defaults (unlike *Indemnity*, which has 2 parties and *primary* liability).'
        ]
      },
      {
        heading: 'Loan Classification, Provisioning & Write-Off Rules',
        body: 'Loan Classification (CL) categorizes credit portfolios by overdue status and qualitative risk so banks set aside **loan-loss provisions** from profits before declaring dividends. *Regulatory timeliness note: Bangladesh Bank periodically updates exact overdue-month bands and general/specific provisioning percentages via BRPD Circulars (e.g., converging toward 90-day past-due international norms); always verify the latest BRPD Master Circular for exact current thresholds.*',
        bullets: [
          '**Unclassified Loans — STD & SMA**: **Standard (STD)** loans perform normally; **Special Mention Account (SMA)** signals early stress. **Crucial exam rule: SMA is NOT included in NPL!** Both carry **general provisions** (historically `1%` standard commercial, `0.25%` CMSME, `2%` consumer/credit card, `5%` SMA for general commercial loans under BB rules — verify latest circular).',
          '**Classified Loans (NPL) = SS + DF + BL**: **Sub-Standard (SS)** (historically `20%` specific provision on base; `5%` agri/micro), **Doubtful (DF)** (`50%` specific provision; `5%` agri/micro), and **Bad / Loss (BL)** (`100%` specific provision).',
          '**Base for Specific Provision**: Specific provision is **not** multiplied directly by raw loan outstanding! Formula: `Base = Outstanding Loan − Eligible Security (after haircut) − Interest Suspense`. Unrecovered accrued interest on classified loans goes to **Interest Suspense**, not P&L income.',
          '**Gross NPL vs Net NPL**: `Gross NPL%` measures total classified loans over total loans. `Net NPL%` deducts **specific provisions held** and **interest suspense** from both numerator and denominator, showing the remaining *unprovided* credit shock to equity.',
          '**Loan Write-Off Policy**: Accounting transfer of `100%`-provisioned **Bad/Loss (BL)** loans from the balance sheet to an off-balance-sheet memorandum account after satisfying BB aging/suit requirements (verify latest BB write-off circular). **Write-off does NOT waive legal recovery rights!**',
          '**Provision Coverage Ratio (PCR)**: `Specific Provisions Held / Gross NPL × 100%`. A higher PCR (e.g., `> 70%`) signals stronger balance-sheet resilience against unexpected collateral shortfalls.'
        ]
      },
      {
        heading: 'Artha Rin Adalat Ain 2003 & Legal Recovery Framework',
        body: 'To accelerate recovery of defaulted loans from borrowers without decades of ordinary civil litigation, Bangladesh enacted the **Artha Rin Adalat Ain 2003 (Money Loan Court Act 2003)**. Specialized Artha Rin courts hold exclusive jurisdiction over suits filed by scheduled banks and financial institutions to recover classified dues.',
        bullets: [
          '**Pre-Suit Auction Mandate (Sec. 12)**: Where immovable property is mortgaged or movable goods are pledged/hypothecated with power of sale, the bank generally must attempt to sell the security via transparent public auction *before* filing a suit to recover any residual balance.',
          '**Exclusivity & Summary Nature**: Only banks/FIs defined under the Act may file recovery suits here, helping unclog ordinary civil courts while streamlining decree issuance.',
          '**Appeal Deposit Requirement (Sec. 41)**: To curb frivolous appeals used to delay recovery, a judgment-debtor wishing to appeal an Artha Rin decree must deposit **50% of the decretal amount** (or furnish an approved bank guarantee where legally permitted) within the statutory window.',
          '**Alternative Dispute Resolution (ADR)**: Encourages mediated settlement through court-referred **mediation** before protracted trial or execution hearings, saving legal fees and preserving viable businesses.',
          '**Execution & Limitation Discipline**: Decrees must be put into execution promptly within statutory limitation periods (subject to court rules and amendments) to prevent time-barring of bank recovery claims.',
          '**Certificate / Rescheduling & Restructuring**: Alongside litigation, banks use BB-approved rescheduling (with down-payment criteria), exit schemes, and compromise settlements — though excessive evergreening masks true asset quality.'
        ]
      },
      {
        heading: 'Basel I, II & III Capital and Liquidity Accords',
        body: 'Drafted by the **Basel Committee on Banking Supervision (BCBS)** hosted at the **Bank for International Settlements (BIS)** in Basel, Switzerland, the Basel Accords harmonize bank solvency rules globally. Following the 2008 Global Financial Crisis, **Basel III** raised capital quality, added conservation buffers, and introduced binding **liquidity** and **leverage** ratios.',
        diagram: 'fig-bf-basel-camels',
        bullets: [
          '**Evolution — Basel I (1988) → II (2004) → III (2010)**: Basel I covered **credit risk only** (`8%` CAR). Basel II added **Market & Operational Risk** under **3 Pillars**: Pillar 1 (Min Capital), Pillar 2 (Supervisory Review / ICAAP & SREP), Pillar 3 (Market Discipline). Basel III added buffers + LCR/NSFR + Leverage Ratio.',
          '**Bangladesh Basel III Capital Stack (CRAR)**: **CET1** (Common Equity Tier-1: paid-up capital + retained earnings + statutory reserves) `≥ 4.5%`; **AT1** (perpetual non-cumulative instruments) brings **Tier-1 ≥ 6.0%**; **Tier-2** (subordinated debt, general provisions up to limit) up to `4.0%` brings **Min Total CRAR = 10.0%**.',
          '**Capital Conservation Buffer (CCB)**: `+2.5%` held purely in **CET1**, lifting the **total Bangladesh requirement to 12.5% of RWA** (note: global Basel III floor is `8% + 2.5% = 10.5%`, while Bangladesh Bank mandates `10% + 2.5% = 12.5%`). Breaching CCB restricts dividend/bonus payouts.',
          '**Countercyclical Buffer (CCyB) & Leverage Ratio**: **CCyB** (`0%–2.5%`) curbs excessive credit booms. The **Leverage Ratio** (`Tier-1 Capital / Total On- & Off-B/S Exposure`) is non-risk-weighted (global floor `3%`; Bangladesh Bank announced phased strengthening — check latest RBCA circular).',
          '**Liquidity Coverage Ratio (LCR ≥ 100%)**: Ensures enough unencumbered **HQLA** (High-Quality Liquid Assets: cash, excess reserves, govt T-Bills/T-Bonds) to survive a **30-day** severe liquidity stress scenario. Inflows are capped at **75% of gross outflows**.',
          '**Net Stable Funding Ratio (NSFR > 100%)**: Ensures long-term (**1-year**) structural asset-liability balance (`Available Stable Funding / Required Stable Funding > 100%`), curbing over-reliance on volatile short-term wholesale borrowing.'
        ]
      },
      {
        heading: 'CAMELS Supervisory Rating & Core Bank Financial Ratios',
        body: 'Central bank examiners summarize a bank’s overall soundness using the **CAMELS** composite rating system (**1 = Strongest**, **2 = Satisfactory**, **3 = Fair**, **4 = Marginal**, **5 = Unsatisfactory / Critically Weak**). Introduced in Bangladesh in **1994** (with **S** added subsequently), CAMELS integrates quantitative financial ratios with qualitative governance checks.',
        bullets: [
          '**C — Capital Adequacy**: Tracked via `CRAR`, `Tier-1 Ratio`, `CET1`, and `Leverage Ratio`. Absorbs unexpected credit/market losses without threatening depositors.',
          '**A — Asset Quality**: Tracked via `Gross NPL%`, `Net NPL%`, `PCR`, sector concentration, and Single Borrower Exposure compliance (Bank Company Act / BB circular caps total funded + non-funded exposure per borrower as a % of regulatory capital).',
          '**M — Management Efficiency**: Board oversight, internal control, compliance culture, `Cost-to-Income Ratio (CIR = Operating Exp / Operating Income)`, and **profit per employee** (lower CIR = higher efficiency).',
          '**E — Earnings**: `ROA = NPAT / Avg. Total Assets`, `ROE = NPAT / Avg. Equity`, `NIM = (Int. Inc − Int. Exp) / Avg. Earning Assets`, and `Interest Spread = Avg. Loan Yield − Avg. Deposit Cost`. **DuPont check:** `ROE = ROA × Equity Multiplier`.',
          '**L — Liquidity**: `ADR` (Advance-to-Deposit Ratio; conventional banks) or `IDPR` (Investment-to-Deposit Ratio; Islamic banks), `LCR`, `NSFR`, and `CASA Ratio` (Current + Savings share — higher CASA lowers funding cost!). Check latest BB circular for exact ADR/IDPR ceilings.',
          '**S — Sensitivity to Market Risk**: Vulnerability of earnings and economic value of equity to **interest-rate shifts** (repricing gap), **FX rate movements**, and **equity-price fluctuations**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 5.1: Five Legal Security Charges & Collateral Matrix',
        headers: ['Charge Mode', 'Governing Law', 'Asset Type', 'Possession', 'Ownership', 'Common Bank Credit Use'],
        rows: [
          ['Lien', 'Contract Act 1872 (Sec. 170–171)', 'Securities / goods in bank hands', 'Bank retains', 'Borrower', 'General banker lien on bailed securities'],
          ['Pledge', 'Contract Act 1872 (Sec. 172)', 'Movable goods (gold, crops)', 'Bank (Pledgee)', 'Borrower (Pledgor)', 'Gold loans, commodity/warehouse finance'],
          ['Hypothecation', 'Mercantile law / deed agreement', 'Movable (inventory, receivables)', 'Borrower (trustee)', 'Borrower', 'CC (Hypo), working capital, auto loans'],
          ['Registered Mortgage', 'TPA 1882 (Reg. Act 1908)', 'Immovable (land, buildings)', 'Borrower (simple)', 'Borrower', 'Term loans, industrial/project & home loans'],
          ['Equitable Mortgage', 'TPA 1882 (notified towns)', 'Immovable (title deeds)', 'Borrower (deeds held)', 'Borrower', 'Faster commercial loans w/ lower duty'],
          ['Usufructuary Mortgage', 'TPA 1882 (Sec. 58d)', 'Immovable (income-bearing)', 'Bank takes rent/use', 'Borrower', 'Rare; debt serviced from property usufruct'],
          ['Assignment', 'TPA 1882 (Sec. 130)', 'Actionable claims / receivables', 'Right transferred', 'Transferred to Bank', 'LIC policies, contractor bills, FDR proceeds'],
          ['Guarantee', 'Contract Act 1872 (Sec. 126)', 'Personal / corporate promise', 'N/A (3-party)', 'Surety secondary', 'Personal/parent-company credit support']
        ]
      },
      {
        title: 'Table 5.2: Bangladesh Loan Classification & Illustrative Provisioning Snapshot*',
        headers: ['Category', 'Status Group', 'Included in NPL?', 'Illustrative General/Spec. Rate*', 'Provision Base', 'Typical Income Treatment'],
        rows: [
          ['Standard (STD — General)', 'Unclassified', 'No', '1.0% (General)', 'Gross Outstanding', 'Accrual recognized in P&L'],
          ['Standard (CMSME)', 'Unclassified', 'No', '0.25% (General)', 'Gross Outstanding', 'Accrual recognized in P&L'],
          ['Standard (Consumer/Card)', 'Unclassified', 'No', '2.0% (General)', 'Gross Outstanding', 'Accrual recognized in P&L'],
          ['Special Mention (SMA)', 'Unclassified', 'No (Watchlist)', '5.0% (Commercial, illus.)', 'Gross Outstanding', 'Interest kept out of P&L in suspense'],
          ['Sub-Standard (SS)', 'Classified (NPL)', 'Yes', '20% (5% agri/micro)', 'Outst. − Elig. Sec. − IS', 'Transferred to Interest Suspense'],
          ['Doubtful (DF)', 'Classified (NPL)', 'Yes', '50% (5% agri/micro)', 'Outst. − Elig. Sec. − IS', 'Transferred to Interest Suspense'],
          ['Bad / Loss (BL)', 'Classified (NPL)', 'Yes', '100% (all sectors)', 'Outst. − Elig. Sec. − IS', 'Transferred to Interest Suspense'],
          ['Written-Off (WO)', 'Off-Balance Sheet', 'Removed from B/S', '100% pre-provisioned', 'Memo account only', 'Legal recovery rights stay alive']
        ]
      },
      {
        title: 'Table 5.3: Basel III Prudential Standards — Global vs Bangladesh Bank',
        headers: ['Ratio / Metric', 'Formula / Basis', 'Global Basel III Floor', 'Bangladesh Bank Rule', 'Risk Addressed', 'Key Exam Note'],
        rows: [
          ['CET1 Ratio', 'CET1 / RWA', '4.5%', '4.5%', 'Loss-absorbing equity', 'Purest capital (shares + reserves)'],
          ['Tier-1 Capital Ratio', '(CET1 + AT1) / RWA', '6.0%', '6.0%', 'Going-concern capital', 'Absorbs loss while operating'],
          ['Min Total CRAR (excl. CCB)', '(Tier-1 + Tier-2) / RWA', '8.0%', '10.0%', 'Total solvency cushion', 'BD is +2% stricter than global'],
          ['CCB (Conservation Buffer)', 'CET1 / RWA', '+2.5%', '+2.5%', 'Dividend brake buffer', 'Total BD CRAR = 12.5%'],
          ['CCyB (Countercyclical)', 'CET1 / RWA', '0% – 2.5%', '0% – 2.5% (discret.)', 'Credit boom cooling', 'Macroprudential tool'],
          ['Tier-2 Cap', 'Tier-2 / RWA', 'Up to 2.0% (base)', 'Up to 4.0%', 'Gone-concern capital', 'Subordinated debt, gen. prov.'],
          ['LCR (30-Day Stress)', 'HQLA / Net Cash Outflow', '≥ 100%', '≥ 100%', 'Short-term run risk', 'Inflows capped at 75% outflows'],
          ['NSFR (1-Year Structural)', 'ASF / RSF', '> 100%', '> 100%', 'Maturity mismatch', 'Stable long-term funding'],
          ['Leverage Ratio', 'Tier-1 / Total Exposure', '≥ 3.0%', '≥ 3.0% (phased ↑)*', 'Non-RWA backstop', 'Includes off-balance-sheet items']
        ]
      }
    ],
    formulas: [
      { name: 'Risk-Weighted Assets (Total RWA)', eq: 'RWA = RWA_credit + RWA_market + RWA_op', note: 'Credit risk weights in standardized approach: 0%, 20%, 50%, 100% (plus 125%–150% for high-risk/past-due).' },
      { name: 'Basel III CRAR (BD Target: 12.5%)', eq: 'CRAR = [[Tier-1 + Tier-2|Total RWA]] × 100%', note: 'Minimum 10.0% base + 2.5% CCB (in CET1) = 12.5% in Bangladesh.' },
      { name: 'Gross NPL Ratio', eq: 'Gross NPL% = [[SS + DF + BL|Total Loans & Advances]] × 100%', note: 'Never include SMA in the numerator!' },
      { name: 'Net NPL Ratio (BB Standard)', eq: 'Net NPL% = [[Gross NPL − Spec. Prov − IS|Total Loans − Spec. Prov − IS]] × 100%', note: 'IS = Interest Suspense; removes already-provided & suspended amounts.' },
      { name: 'Specific Provision Base', eq: 'Prov Base = Outstanding − Eligible Security (net) − IS', note: 'Multiply base by 20% (SS), 50% (DF), or 100% (BL) per latest BB circular.' },
      { name: 'Liquidity Coverage Ratio (LCR)', eq: 'LCR = [[HQLA|Outflows_30d − min(Inflows_30d, 0.75 × Outflows_30d)]] × 100%', note: 'Must remain ≥ 100% under 30-day stress.' },
      { name: 'Net Stable Funding Ratio (NSFR)', eq: 'NSFR = [[Available Stable Funding (ASF)|Required Stable Funding (RSF)]] × 100%', note: 'Must remain > 100% over a 1-year horizon.' },
      { name: 'Net Interest Margin (NIM)', eq: 'NIM = [[Interest Income − Interest Expense|Average Earning Assets]] × 100%', note: 'Measures core intermediation spread on earning assets.' },
      { name: 'DuPont Identity for Bank ROE', eq: 'ROE = ROA × [[Total Assets|Total Equity]] = [[NPAT|Assets]] × EM', note: 'Decomposes shareholder return into operating profitability and financial leverage.' },
      { name: 'Cost-to-Income & ADR Ratios', eq: 'CIR = [[Operating Exp|Operating Inc]] × 100%,   ADR = [[Total Advances|Total Deposits]] × 100%', note: 'Lower CIR = better efficiency; ADR must obey BB regulatory ceiling (IDPR for Islamic banks).' }
    ],
    workedExamples: [
      {
        title: 'Example 5.1: Basel III RWA, CET1, Tier-1 & Total CRAR Audit',
        problem: 'A Bangladeshi commercial bank holds: Cash & GoB T-Bills = `Tk. 500 cr` (`0%` risk weight), AAA Interbank Claims = `Tk. 300 cr` (`20%`), Residential Mortgages = `Tk. 400 cr` (`50%`), Corporate Loans = `Tk. 1,800 cr` (`100%`). Market RWA = `Tk. 140 cr` and Operational RWA = `Tk. 200 cr`. Regulatory capital: `CET1 = Tk. 180 cr`, `AT1 = Tk. 24 cr`, `Tier-2 = Tk. 72 cr`. Evaluate Basel III compliance against **Bangladesh Bank (12.5%)** standards.',
        diagram: 'fig-bf-basel-camels',
        steps: `Given:
On-balance-sheet assets = \`500 + 300 + 400 + 1,800 = Tk. 3,000 cr\`.
Market RWA = \`140 cr\`, Operational RWA = \`200 cr\`.
CET1 = \`180 cr\`, AT1 = \`24 cr\`, Tier-2 = \`72 cr\`.

Step 1 — Compute Credit RWA & Total RWA:
RWA_credit = (500 × 0) + (300 × 0.20) + (400 × 0.50) + (1,800 × 1.00)
= 0 + 60 + 200 + 1,800 = Tk. 2,060 cr.
Total RWA = 2,060 + 140 + 200 = **Tk. 2,400 cr**.

Step 2 — Compute Capital Ratios:
• CET1 Ratio = [[180|2,400]] × 100% = **7.50%** (Req ≥ 4.5% → PASS)
• Tier-1 Capital = 180 + 24 = 204 cr ⇒ Tier-1 Ratio = [[204|2,400]] × 100% = **8.50%** (Req ≥ 6.0% → PASS)
• Total Regulatory Capital = 204 + 72 = 276 cr ⇒ CRAR = [[276|2,400]] × 100% = **11.50%**.

Step 3 — Compare Against BD Basel III + CCB (12.5%):
Base Minimum (10.0%): 11.50% ≥ 10.0% → PASS.
With CCB (12.5%): 11.50% < 12.5% → **SHORTFALL of 1.00%**!
Shortfall in Taka = 0.01 × 2,400 = ==Tk. 24 cr== (must be raised in **CET1** because CCB is held in CET1!).

Answer: Total RWA = ==Tk. 2,400 cr==; CET1 = ==7.50%==; Tier-1 = ==8.50%==; CRAR = ==11.50%== (**fails 12.5% CCB target by Tk. 24 cr**).`,
        shortcut: 'Always compute Credit RWA first, then add Market + Operational RWA. Never forget `CCB (+2.5%)` must come from **CET1**, not Tier-2!'
      },
      {
        title: 'Example 5.2: LCR (with 75% Inflow Cap) & NSFR Compliance',
        problem: 'Under a 30-day stress test, Bank X holds `HQLA = Tk. 1,150 cr`. Expected 30-day cash outflows = `Tk. 1,600 cr` and expected 30-day cash inflows = `Tk. 1,400 cr` (Scenario A) vs `Tk. 600 cr` (Scenario B). Also, `ASF = Tk. 4,620 cr` and `RSF = Tk. 4,400 cr`. Compute LCR in both scenarios and NSFR.',
        steps: `Given:
HQLA = \`1,150 cr\`, Gross 30-day Outflows = \`1,600 cr\`.
75% Inflow Cap = 0.75 × 1,600 = **Tk. 1,200 cr**.

Step 1 — Scenario A (Inflows = 1,400 cr > Cap 1,200 cr):
Eligible Inflows = min(1,400, 1,200) = **1,200 cr**.
Net Cash Outflow = 1,600 − 1,200 = 400 cr.
LCR_A = [[1,150|400]] × 100% = ==287.50%== (PASS, ≥ 100%).

Step 2 — Scenario B (Inflows = 600 cr ≤ Cap 1,200 cr):
Eligible Inflows = min(600, 1,200) = **600 cr**.
Net Cash Outflow = 1,600 − 600 = 1,000 cr.
LCR_B = [[1,150|1,000]] × 100% = ==115.00%== (PASS, ≥ 100%).

Step 3 — Compute NSFR (1-Year Horizon):
NSFR = [[4,620|4,400]] × 100% = ==105.00%== (PASS, > 100%).

Answer: LCR_A = ==287.50%== (cap triggered!), LCR_B = ==115.00%==, NSFR = ==105.00%== (all compliant).`,
        shortcut: 'Spot the `75%` inflow cap! In exams, raw `Outflow − Inflow` can look tiny; Basel III floors net outflow at `25% × Gross Outflows`.'
      },
      {
        title: 'Example 5.3: Gross NPL, Specific Provision, Net NPL & PCR',
        problem: 'A bank has Total Loans = `Tk. 5,000 cr`: STD = `4,200`, SMA = `200`, SS = `150`, DF = `200`, BL = `250`. Eligible collateral (net of haircut): SS `50`, DF `60`, BL `50`. Interest Suspense (IS): SS `10`, DF `20`, BL `30`. Using illustrative rates (SS `20%`, DF `50%`, BL `100%`), compute Gross NPL%, Total Specific Provision, Net NPL%, and PCR.',
        steps: `Given:
Total Loans = \`5,000 cr\`. Unclassified = \`4,200 + 200 = 4,400 cr\` (STD + SMA).

Step 1 — Gross NPL & Gross NPL% (exclude SMA!):
Gross NPL = SS + DF + BL = 150 + 200 + 250 = **Tk. 600 cr**.
Gross NPL% = [[600|5,000]] × 100% = ==12.00%==.

Step 2 — Specific Provision Base & Provision Required:
• SS Base = 150 − 50 − 10 = 90 cr ⇒ Prov = 90 × 20% = **18 cr**.
• DF Base = 200 − 60 − 20 = 120 cr ⇒ Prov = 120 × 50% = **60 cr**.
• BL Base = 250 − 50 − 30 = 170 cr ⇒ Prov = 170 × 100% = **170 cr**.
Total Specific Provision = 18 + 60 + 170 = ==Tk. 248 cr==.
Total Interest Suspense = 10 + 20 + 30 = **Tk. 60 cr**.

Step 3 — Net NPL% & Provision Coverage Ratio (PCR):
Numerator = 600 − 248 − 60 = 292 cr.
Denominator = 5,000 − 248 − 60 = 4,692 cr.
Net NPL% = [[292|4,692]] × 100% ≈ ==6.22%==.
PCR = [[248|600]] × 100% ≈ ==41.33%==.

Answer: Gross NPL = ==12.00%==; Specific Provision = ==Tk. 248 cr==; Net NPL = ==6.22%==; PCR = ==41.33%==.`,
        shortcut: 'Three traps avoided at once: (1) exclude `SMA` from NPL; (2) subtract *both* collateral & IS before multiplying `20%/50%/100%`; (3) deduct `Prov + IS` from *both* top & bottom in Net NPL%.'
      },
      {
        title: 'Example 5.4: Bank Profitability, NIM, CIR & DuPont ROE Check',
        problem: 'Meghna Bank reports: Avg. Total Assets = `Tk. 20,000 cr`, Avg. Earning Assets = `Tk. 16,000 cr`, Avg. Equity = `Tk. 1,600 cr`, Interest Income = `Tk. 1,440 cr`, Interest Expense = `Tk. 800 cr`, Operating Income = `Tk. 900 cr`, Operating Expense = `Tk. 405 cr`, and NPAT = `Tk. 240 cr`. Compute `NIM`, `ROA`, `Equity Multiplier`, `ROE` (verify via DuPont!), and `CIR`.',
        steps: `Step 1 — Net Interest Margin (NIM):
NII = 1,440 − 800 = Tk. 640 cr.
NIM = [[640|16,000]] × 100% = ==4.00%==.

Step 2 — ROA & Equity Multiplier (EM):
ROA = [[240|20,000]] × 100% = ==1.20%==.
EM = [[20,000|1,600]] = ==12.5×==.

Step 3 — ROE & DuPont Cross-Check:
Direct ROE = [[240|1,600]] × 100% = ==15.00%==.
DuPont Check: ROA × EM = 1.20% × 12.5 = **15.00%** (exact match!).

Step 4 — Cost-to-Income Ratio (CIR):
CIR = [[405|900]] × 100% = ==45.00%== (healthy; below 50% benchmark!).

Answer: NIM = ==4.00%==, ROA = ==1.20%==, EM = ==12.5×==, ROE = ==15.00%==, CIR = ==45.00%==.`,
        shortcut: 'Remember: `NIM` divides by **Average Earning Assets** (not Total Assets), while `ROA` divides by **Average Total Assets**.'
      },
      {
        title: 'Example 5.5: ADR Lending Headroom & Basel III Leverage Ratio',
        problem: 'A conventional bank holds Deposits = `Tk. 10,000 cr` and Loans & Advances = `Tk. 8,200 cr`. Assume an illustrative BB ADR ceiling of `87%`. Separately, its Tier-1 Capital is `Tk. 420 cr`, On-Balance-Sheet Exposure is `Tk. 10,500 cr`, and Off-Balance-Sheet Credit-Equivalent Exposure is `Tk. 1,500 cr`. Compute current ADR, additional lending headroom, and Leverage Ratio.',
        steps: `Step 1 — Current ADR & Lending Headroom:
Current ADR = [[8,200|10,000]] × 100% = ==82.00%==.
Allowed Max Loans = 0.87 × 10,000 = Tk. 8,700 cr.
Additional Lending Headroom = 8,700 − 8,200 = ==Tk. 500 cr==.

Step 2 — Basel III Leverage Ratio (Non-Risk-Weighted):
Total Exposure = 10,500 + 1,500 = Tk. 12,000 cr.
Leverage Ratio = [[420|12,000]] × 100% = ==3.50%== (exceeds 3.0% global floor).

Answer: ADR = ==82.00%==; Lending Headroom = ==Tk. 500 cr==; Leverage Ratio = ==3.50%==.`,
        shortcut: 'Leverage Ratio ignores risk weights and *adds* off-balance-sheet items (LCs, guarantees converted to CCF exposure) to the denominator!'
      }
    ],
    setterTraps: [
      'SMA Trap: Special Mention Account (SMA) is an early-warning **unclassified** loan — it is **NEVER** part of Gross NPL (`NPL = SS + DF + BL`). বাংলা মনে রাখুন: SMA = সতর্কসংকেত, খেলাপি (NPL) নয়!',
      'Global vs Bangladesh Basel III CRAR: Global Basel III requires `8% + 2.5% = 10.5%`, whereas **Bangladesh Bank enforces `10% + 2.5% CCB = 12.5%`** (and CCB must be **CET1** equity, not Tier-2 debt!).',
      'Pledge vs Hypothecation Possession Flip: In **Pledge**, possession moves to the **bank**; in **Hypothecation**, possession stays with the **borrower**. Both cover *movable* goods — *immovable* property requires **Mortgage**.',
      'Write-Off Myth: Writing off a 100%-provisioned BL loan moves it off the balance sheet into a memo account, **it does NOT forgive the debt** — legal recovery suits continue!',
      'CAMELS Scale Reversal: Unlike school grades or stars, **CAMELS `1` = Strongest (Best)** and **`5` = Critically Weak (Worst)**. Lower **CIR** (Cost-to-Income) is also *better*.',
      'Provision Base Double-Count Error: Never apply `20% / 50% / 100%` directly to raw loan balance in written numericals — deduct **Eligible Collateral (net of haircut)** AND **Interest Suspense** first!'
    ],
    uncommonFramework: `1) Diagnose the credit or balance-sheet problem (Credit Appraisal vs Security Perfection vs Classification vs Capital/Liquidity vs Earnings)
2) Quote exact statutory anchor: Contract Act 1872 / TPA 1882 / Artha Rin Adalat Ain 2003 / Bank Company Act 1991 / Basel III (BB RBCA)
3) Show exact formula BEFORE substituting numbers (separate CET1, Tier-1, Tier-2, CCB; exclude SMA from NPL; deduct collateral & IS for provisions)
4) Note timeliness accurately where BB periodically revises provisioning rates, overdue periods, ADR ceilings, or CIB thresholds
5) Conclude with 3 concrete governance/policy remedies (CIB discipline, independent risk committee, cash-flow lending, swift ADR/Artha Rin execution)`,
    mcqs: [
      {
        q: 'Under Bangladesh Bank loan classification norms, which category is NOT included in Gross Non-Performing Loans (NPL)?',
        options: ['Sub-Standard (SS)', 'Doubtful (DF)', 'Special Mention Account (SMA)', 'Bad / Loss (BL)'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Recall the two main groups — Unclassified (`STD`, `SMA`) vs Classified/NPL (`SS`, `DF`, `BL`).\nStep 2: **SMA** is an early-warning watch account, still unclassified.\nAnswer: ==Special Mention Account (SMA)==.'
      },
      {
        q: 'Which of the 5 Cs of Credit evaluates a borrower’s integrity, willingness to repay, and CIB track record?',
        options: ['Capacity', 'Character', 'Capital', 'Conditions'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Map each C — **Character** = willingness/integrity, **Capacity** = cash-flow ability, **Capital** = borrower equity, **Collateral** = secondary asset, **Conditions** = macro/sector context.\nAnswer: ==Character==.'
      },
      {
        q: 'In which security charge over MOVABLE goods does possession remain with the borrower while the bank holds an equitable floating charge?',
        options: ['Pledge', 'Hypothecation', 'Lien', 'Registered Mortgage'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Pledge transfers possession of movable goods to the bank.\nStep 2: Mortgage covers *immovable* property.\nStep 3: Under **Hypothecation**, neither ownership nor possession leaves the borrower.\nAnswer: ==Hypothecation==.'
      },
      {
        q: 'Under Section 172 of the Contract Act 1872, bailment of goods as security for payment of a debt is legally termed:',
        options: ['Assignment', 'Mortgage', 'Pledge', 'Indemnity'],
        ans: 2,
        tag: 'BIBM / Officer',
        examTag: 'BIBM / Officer',
        exp: 'Step 1: Sec. 170–171 covers Lien; **Sec. 172** defines **Pledge** (pawn) — bailment of movable goods as debt security.\nAnswer: ==Pledge==.'
      },
      {
        q: 'Creating a charge over an immovable building simply by depositing original title deeds in a notified town is called:',
        options: ['Equitable Mortgage', 'Usufructuary Mortgage', 'Pledge', 'General Lien'],
        ans: 0,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: **Equitable Mortgage** (mortgage by deposit of title deeds) uses original ownership documents without full sub-registry deed registration in notified towns.\nAnswer: ==Equitable Mortgage==.'
      },
      {
        q: 'Which charge mode is most appropriate when a bank takes a life insurance policy or contractor receivable bill as collateral?',
        options: ['Pledge', 'Hypothecation', 'Assignment', 'Usufructuary Mortgage'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Policies and bills are *actionable claims* (intangible rights to money).\nStep 2: Actionable claims are transferred via **Assignment** (Sec. 130, TPA 1882).\nAnswer: ==Assignment==.'
      },
      {
        q: 'In what year was the Credit Information Bureau (CIB) established inside Bangladesh Bank?',
        options: ['1985', '1992', '1998', '2003'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Bangladesh Bank established **CIB in 1992** to track borrower credit histories and prevent serial defaults.\n(Note: 2003 is the Artha Rin Adalat Ain!)\nAnswer: ==1992==.'
      },
      {
        q: 'Under Section 41 of the Artha Rin Adalat Ain 2003, what percentage of the decretal amount must a judgment-debtor generally deposit to file an appeal?',
        options: ['10%', '25%', '50%', '100%'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Artha Rin Adalat Ain 2003 discourages stalling appeals by requiring a **50% deposit** of the decretal amount (or permitted bank guarantee).\nAnswer: ==50%==.'
      },
      {
        q: 'A bank has Total Loans = Tk. 4,000 cr (STD 3,300; SMA 200; SS 150; DF 150; BL 200). What is its Gross NPL Ratio?',
        options: ['17.5%', '12.5%', '15.0%', '10.0%'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Exclude STD and SMA!\nGross NPL = SS + DF + BL = 150 + 150 + 200 = 500 cr.\nStep 2: Ratio = [[500|4,000]] × 100% = ==12.5%==.\nAnswer: ==12.5%==.'
      },
      {
        q: 'A Sub-Standard (SS) loan has Outstanding = Tk. 100 cr, Eligible Collateral (after haircut) = Tk. 30 cr, and Interest Suspense = Tk. 10 cr. Using an illustrative 20% SS rate, how much specific provision is required?',
        options: ['Tk. 20 cr', 'Tk. 14 cr', 'Tk. 12 cr', 'Tk. 18 cr'],
        ans: 2,
        tag: 'BIBM / BB AD',
        examTag: 'BIBM / BB AD',
        exp: 'Step 1: Provision Base = Outstanding − Eligible Security − Interest Suspense = 100 − 30 − 10 = 60 cr.\nStep 2: Specific Provision = 60 × 20% = ==Tk. 12 cr==.\nAnswer: ==Tk. 12 cr==.'
      },
      {
        q: 'Which statement is TRUE when a bank writes off a 100%-provisioned Bad/Loss (BL) loan?',
        options: ['The borrower is legally freed from paying the debt', 'The loan moves off-balance-sheet while legal recovery rights continue', 'The bank must immediately pay a cash refund to depositors', 'The loan is reclassified as Standard (STD)'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: **Write-off** is strictly an *accounting* cleanup of fully provisioned BL loans to a memo ledger.\nStep 2: The bank retains **full legal claim** to recover the debt.\nAnswer: ==The loan moves off-balance-sheet while legal recovery rights continue==.'
      },
      {
        q: 'What is the minimum total CRAR INCLUDING Capital Conservation Buffer (CCB) mandated by Bangladesh Bank under Basel III?',
        options: ['8.0%', '10.0%', '10.5%', '12.5%'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Global Basel III = 8.0% + 2.5% = 10.5%.\nStep 2: **Bangladesh Bank** enforces 10.0% minimum base + 2.5% CCB = ==12.5%==.\nAnswer: ==12.5%==.'
      },
      {
        q: 'Under Basel III, the 2.5% Capital Conservation Buffer (CCB) must be maintained exclusively using which capital tier?',
        options: ['Tier-2 Subordinated Debt', 'Common Equity Tier-1 (CET1)', 'Additional Tier-1 (AT1) bonds', 'General Provision Reserves only'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Under Basel III, **CCB (+2.5%)** must be held in highest-quality **CET1** (bringing total CET1 + CCB to 7.0% of RWA).\nAnswer: ==Common Equity Tier-1 (CET1)==.'
      },
      {
        q: 'Under Basel II and III, "Supervisory Review Process" (ICAAP and SREP) corresponds to which Pillar?',
        options: ['Pillar 1', 'Pillar 2', 'Pillar 3', 'Pillar 4'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: **Pillar 1** = Minimum Capital Requirements; **Pillar 2** = Supervisory Review Process (ICAAP/SREP); **Pillar 3** = Market Discipline (disclosure).\nAnswer: ==Pillar 2==.'
      },
      {
        q: 'A bank holds HQLA = Tk. 480 cr, 30-day gross cash outflows = Tk. 600 cr, and expected inflows = Tk. 200 cr. What is its LCR?',
        options: ['80%', '100%', '120%', '150%'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Check 75% inflow cap: 0.75 × 600 = 450 cr. Since 200 ≤ 450, full 200 cr counts.\nStep 2: Net Outflow = 600 − 200 = 400 cr.\nStep 3: LCR = [[480|400]] × 100% = ==120%== (compliant ≥ 100%).\nAnswer: ==120%==.'
      },
      {
        q: 'Which Basel III ratio specifically measures a bank’s structural long-term (1-year) funding stability?',
        options: ['LCR', 'NSFR', 'CRAR', 'CASA Ratio'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: **LCR** = 30-day short-term liquidity (`≥ 100%`).\nStep 2: **NSFR** (Net Stable Funding Ratio) = 1-year structural stability (`ASF/RSF > 100%`).\nAnswer: ==NSFR==.'
      },
      {
        q: 'On the CAMELS supervisory rating scale, a bank receiving a composite rating of "1" is classified as:',
        options: ['Critically weak / near failure', 'Marginal performance', 'Fair with moderate risk', 'Strongest and fundamentally sound'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: CAMELS runs **1 (Best / Strongest)** to **5 (Worst / Unsatisfactory)**.\nAnswer: ==Strongest and fundamentally sound==.'
      },
      {
        q: 'Using the DuPont identity, if a bank has ROA = 1.4% and an Equity Multiplier (Assets / Equity) of 10×, what is its ROE?',
        options: ['7.14%', '10.0%', '11.4%', '14.0%'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: Apply DuPont: ROE = ROA × Equity Multiplier.\nStep 2: ROE = 1.4% × 10 = ==14.0%==.\nAnswer: ==14.0%==.'
      },
      {
        q: 'Bank Delta reports Interest Income = Tk. 1,000 cr, Interest Expense = Tk. 600 cr, Total Assets = Tk. 12,000 cr, and Average Earning Assets = Tk. 8,000 cr. What is its NIM?',
        options: ['3.33%', '5.00%', '7.50%', '8.33%'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Net Interest Income = 1,000 − 600 = 400 cr.\nStep 2: Divide by **Average Earning Assets** (not Total Assets!): NIM = [[400|8,000]] × 100% = ==5.00%==.\nAnswer: ==5.00%==.'
      },
      {
        q: 'In Islamic banking in Bangladesh, what is the Shariah-compliant counterpart to the conventional Advance-to-Deposit Ratio (ADR)?',
        options: ['SLR', 'IDPR (Investment-to-Deposit Ratio)', 'PCR', 'NSFR'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Islamic banks deploy funds via *investments* rather than interest-bearing loans/advances, so BB monitors **IDPR** (Investment-to-Deposit Ratio) alongside conventional ADR.\nAnswer: ==IDPR (Investment-to-Deposit Ratio)==.'
      }
    ],
    written: [
      {
        q: 'Case Study (Padma Commercial Bank PLC — Illustrative): Total Assets = Tk. 8,000 cr comprising Cash & GoB T-Bills Tk. 1,200 cr (0% RW), AAA Interbank Claims Tk. 800 cr (20%), Residential Mortgages Tk. 1,200 cr (50%), and Corporate Loans Tk. 4,800 cr (100%). Market RWA = Tk. 240 cr; Operational RWA = Tk. 200 cr. Capital: CET1 = Tk. 420 cr, AT1 = Tk. 60 cr, Tier-2 = Tk. 180 cr. Total Loans = Tk. 6,000 cr with SMA = Tk. 250 cr, SS = Tk. 180 cr, DF = Tk. 240 cr, BL = Tk. 300 cr, Total Specific Provision = Tk. 360 cr, and Interest Suspense = Tk. 90 cr. (a) Compute Total RWA, CET1%, Tier-1%, and CRAR vs Bangladesh Bank’s 12.5% mandate. (b) Compute Gross NPL% and Net NPL%. (c) Recommend 3 prioritized turnaround actions.',
        marks: 15,
        diagram: 'fig-bf-basel-camels',
        framework: '1) Compute Credit RWA + Market + Op RWA → 2) Evaluate CET1/Tier-1/CRAR vs 4.5%/6%/10%/12.5% → 3) Compute Gross & Net NPL (exclude SMA!) → 4) Give 3 concrete capital & NPL recovery actions',
        modelAnswer: `Step 1 — (a) Total Risk-Weighted Assets (RWA):
RWA_credit = (1,200 × 0) + (800 × 0.20) + (1,200 × 0.50) + (4,800 × 1.00)
= 0 + 160 + 600 + 4,800 = Tk. 5,560 cr.
Total RWA = 5,560 + 240 + 200 = **Tk. 6,000 cr**.

Step 2 — Capital Ratios vs BB Basel III Standards:
• CET1% = [[420|6,000]] × 100% = **7.00%** (Req ≥ 4.5% → PASS)
• Tier-1 = 420 + 60 = 480 cr ⇒ Tier-1% = [[480|6,000]] × 100% = **8.00%** (Req ≥ 6.0% → PASS)
• Total Reg. Capital = 480 + 180 = 660 cr ⇒ CRAR = [[660|6,000]] × 100% = **11.00%**.
• Verdict: Passes 10.0% base minimum, but **fails 12.5% CCB target by 1.50%** = 0.015 × 6,000 = ==Tk. 90 cr CET1 shortfall==!

Step 3 — (b) Gross NPL% & Net NPL%:
Gross NPL = SS + DF + BL = 180 + 240 + 300 = **Tk. 720 cr** (SMA of 250 cr excluded!).
Gross NPL% = [[720|6,000]] × 100% = ==12.00%==.
Prov + IS = 360 + 90 = 450 cr.
Net NPL% = [[720 − 450|6,000 − 450]] × 100% = [[270|5,550]] × 100% ≈ ==4.86%==.

Step 4 — (c) Three Prioritized Turnaround Actions:
1. **Conserve & Raise CET1 (Tk. 90+ cr)**: Suspend cash dividends/bonuses (as CCB breach rules mandate), retain earnings, and issue a rights share offer or bring strategic equity to restore CRAR above 12.5%.
2. **Optimize RWA & Aggressive NPL Recovery**: Pivot incremental lending toward SME/retail/GoB T-Bills (lower RW), enforce Artha Rin Adalat 2003 pre-suit auctions/ADR mediation on BL accounts, and stop evergreening.
3. **Provisioning & Credit Governance Overhaul**: Strengthen independent Credit Risk Management (CRM), enforce strict CIB screening, and align cash-flow monitoring to prevent SMA migration into SS/DF.

Answer: Total RWA = ==Tk. 6,000 cr==; CET1 = ==7.00%==; Tier-1 = ==8.00%==; CRAR = ==11.00%== (short by ==Tk. 90 cr== CET1); Gross NPL = ==12.00%==; Net NPL = ==4.86%==.`
      },
      {
        q: 'Focus Writing: Discuss the root causes of elevated Non-Performing Loans (NPLs) in Bangladesh’s banking sector, their macroeconomic consequences, and concrete institutional reforms required to reduce NPLs sustainably.',
        marks: 15,
        framework: '1) Brief context (bank-dominated financial system, NPL definition SS+DF+BL) → 2) 4 root causes (governance, appraisal, legal delays, policy leniency) → 3) 4 macro impacts (spreads, capital erosion, crowding-out, trust) → 4) 5 structural reforms',
        modelAnswer: `Introduction:
In a bank-dominated economy like Bangladesh, persistent Non-Performing Loans (NPLs = SS + DF + BL) act as a structural drag on investment, interest rates, and sovereign confidence. Beyond accounting percentages, elevated NPLs lock up scarce depositor savings and erode real economic growth.

Step 1 — Root Causes of Elevated NPLs:
• **Weak Corporate Governance & Connected Lending**: Weak independent directors, related-party borrowing, and board interference compromise objective credit risk decisions.
• **Collateral-Driven Instead of Cash-Flow Lending**: Over-reliance on inflated land valuations rather than verified **DSCR**, audited financials, and end-use monitoring invites diversion of funds.
• **Judicial Bottlenecks & Recovery Delays**: Prolonged writs/injunctions delay execution of **Artha Rin Adalat Ain 2003** decrees, lowering recovery incentives for wilful defaulters.
• **Repeated Rescheduling & Moral Hazard**: Frequent blanket rescheduling and waiver schemes reward habitual defaulters while penalizing honest borrowers.

Step 2 — Macroeconomic Consequences:
• **Higher Interest Rate Spreads**: Banks raise lending rates (or depress deposit rates) to subsidize provisioning costs, raising the cost of capital for productive SMEs.
• **Capital Erosion & Credit Crunch**: High specific provisions eat into profits and **CET1**, shrinking Basel III CRAR headroom and curbing legitimate private-sector credit.
• **Fiscal & Contingent Liability Risk**: Recapitalizing distressed state-owned banks diverts taxpayer revenue away from health, education, and ADP infrastructure.

Step 3 — Concrete Structural Reforms:
1. **Strict Wilful-Defaulter Enforcement & Independent Boards**: Enact transparent fit-and-proper tests for directors/CEOs, curb related-party exposure, and publish/penalize wilful defaulters (travel, credit, and registry restrictions).
2. **Fast-Track Legal & Asset Reconstruction Mechanism**: Expand Artha Rin benches, enforce mandatory ADR mediation timelines, and operationalize professionally governed **Asset Management Companies (AMCs)** for distressed debt resolution.
3. **End Unconditional Evergreening**: Enforce true international **90-day past-due** classification standards and full Interest Suspense transparency (per evolving BB BRPD roadmaps).
4. **Deepen Corporate Bond Market**: Shift long-term infrastructure/industrial borrowing from short-term bank deposits to **capital market bonds** to eliminate maturity mismatch.

Conclusion:
Sustainable NPL reduction requires replacing regulatory forbearance with credible governance, swift legal deterrence, and diversified long-term finance.`
      },
      {
        q: 'Compare and contrast Lien, Pledge, Hypothecation, Registered Mortgage, Equitable Mortgage, and Assignment. For each, specify the governing legal basis, type of asset, transfer of possession/ownership, and one practical banking product in Bangladesh.',
        marks: 10,
        framework: '1) Define charge perfection goal → 2) Structured point-by-point comparison of all 6 modes (Law, Asset, Possession, Ownership, Product) → 3) Conclude with risk ranking (Registered Mortgage & Pledge strongest vs Hypothecation weakest)',
        modelAnswer: `Concept:
A **security charge** creates a legally enforceable claim over collateral to serve as the bank’s secondary exit upon default. Choosing the wrong charge invalidates recovery in court.

Step 1 — Structured Comparison of Six Core Charge Modes:
• **Lien (Sec. 170–171, Contract Act 1872)**: Applies to goods/securities already in bank hands. *Possession*: stays with bank; *Ownership*: stays with borrower. Bank merely retains property until dues are paid. *Product*: Banker’s general lien over bailed securities (excludes safe-custody lockers).
• **Pledge (Sec. 172, Contract Act 1872)**: Covers **movable** goods. *Possession*: transfers to **bank (pledgee)**; *Ownership*: stays with borrower. High physical control, with statutory right of sale on notice. *Product*: Gold loans, pledged commodity/godown finance.
• **Hypothecation (Deed / Mercantile Law)**: Covers **movable** floating assets (stock-in-trade, receivables, machinery). *Possession*: stays with **borrower** (as trustee); *Ownership*: stays with borrower. Flexible but **highest diversion risk**! *Product*: Cash Credit (\`CC-Hypo\`), working capital, vehicle loans.
• **Registered (Simple/Legal) Mortgage (TPA 1882)**: Covers **immovable** property (land/building) via registered deed. *Possession & Ownership*: remain with borrower until default foreclosure. Highest legal enforceability in BD; higher stamp duty. *Product*: Industrial term loans, home loans.
• **Equitable Mortgage (TPA 1882 — notified towns)**: Covers **immovable** property via *deposit of original title deeds* + memorandum. Lower cost/faster than registered deed, though carries modest priority risk if original deeds are misrepresented. *Product*: Commercial credit lines in notified municipal cities.
• **Assignment (Sec. 130, TPA 1882)**: Covers **actionable claims** (intangible money rights). Legal title/right to collect transfers directly to the bank. *Product*: Life insurance policies, contractor bills, FDR proceeds.

Step 2 — Risk-Control Hierarchy:
From strongest physical/legal control to weakest: **FDR Lien / Pledge / Registered Mortgage** (strongest) → **Assignment / Equitable Mortgage** → **Hypothecation** (requires strict periodic stock inspection and insurance!).`
      },
      {
        q: 'Evaluate two banks using CAMELS principles: Bank A shows CRAR = 14.2%, Gross NPL = 3.1%, ROA = 1.5%, ROE = 15.0%, CIR = 42%, ADR = 81%. Bank B shows CRAR = 9.4%, Gross NPL = 14.8%, ROA = 0.5%, ROE = 14.5%, CIR = 71%, ADR = 91%. Explain the hidden ROE illusion in Bank B and determine which bank earns a stronger CAMELS rating.',
        marks: 10,
        framework: '1) Evaluate C, A, M, E, L metric by metric → 2) Compute Equity Multiplier = ROE / ROA for both banks to expose leverage illusion! → 3) Declare CAMELS winner with supervisory verdict',
        modelAnswer: `Step 1 — Side-by-Side CAMELS Diagnosis:
• **C (Capital Adequacy)**: Bank A (\`14.2%\`) comfortably beats BD’s \`12.5%\` (incl. CCB). Bank B (\`9.4%\`) breaches even the **10.0% base minimum** — undercapitalized!
• **A (Asset Quality)**: Bank A (\`3.1%\` NPL) is healthy; Bank B (\`14.8%\` NPL) signals severe credit deterioration and imminent provision shock.
• **M (Management Efficiency)**: Lower CIR is better. Bank A (\`42%\`) is lean and well-managed; Bank B (\`71%\`) suffers heavy overhead or weak revenue generation.
• **E (Earnings) — Exposing the Leverage Illusion!**
Check implied **Equity Multiplier (EM = ROE / ROA)**:
  - Bank A: EM = [[15.0%|1.5%]] = **10.0×** (sustainable, earnings-driven ROE!).
  - Bank B: EM = [[14.5%|0.5%]] = **29.0×** (dangerously thin equity buffer inflating ROE!).
Bank B looks nearly identical on headline ROE (\`14.5%\` vs \`15.0%\`), **purely because extreme leverage magnifies razor-thin 0.5% ROA into fragile equity returns**.
• **L (Liquidity)**: Bank A (\`81%\` ADR) preserves prudent liquidity buffer; Bank B (\`91%\` ADR) breaches typical ~87% conventional ADR norms — elevated run/funding stress!

Step 2 — Composite CAMELS Verdict:
Remember **\`1 = Strongest\`** and **\`5 = Worst\`**.
• **Bank A**: Strong composite rating (illustrative **1–2** — fundamentally sound).
• **Bank B**: Weak/critical composite rating (illustrative **4** — triggers prompt corrective action, capital injection, lending cap, and dividend freeze!).

Answer: ==Bank A== earns the dramatically stronger CAMELS rating; Bank B’s headline ROE (\`14.5%\`) masks a dangerous ==29.0× Equity Multiplier== leverage illusion.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: Financial Markets, Securities, Derivatives & Valuation Math
  // =========================================================================
  {
    id: 'bf-ch6-financial-markets-bonds-valuation',
    title: 'Chapter 6: Financial Markets, Bonds, Derivatives & Valuation Math',
    textbook: 'Bodie, Kane & Marcus (Investments) • Ross, Westerfield & Jaffe (Corp. Finance) • Mishkin • BSEC/DSE/CSE/CDBL • BB AD / Combined Bank SO / BIBM',
    basicsBn: 'এই অধ্যায়টি **Financial Markets ও Valuation Math**-এর সম্পূর্ণ গাইড। ৪টি মূল সূত্র হাতে-কলমে রাখুন: (১) **Money Market (< ১ বছর)** = Call Money, T-Bill, Repo, CP, CD বনাম **Capital Market (> ১ বছর)** = Stock, Bond, T-Bond, Mutual Fund, IPO; (২) **Bond Inverse Rule**: সুদের হার / YTM বাড়লে বন্ডের দাম **কমে**, এবং `YTM > Coupon%` হলে **Discount Bond** (`P < F`); (৩) **CAPM**: `E(R) = R_f + β(R_m − R_f)`; (৪) **Gordon Growth (DDM)**: `P_0 = D_1 / (k_e − g)` (লক্ষ্য রাখবেন `D_1 = D_0(1+g)` ব্যবহার করতে হবে, `D_0` নয়!)।',
    sections: [
      {
        heading: 'Money Market (< 1 Year) vs Capital Market (> 1 Year)',
        body: 'Financial markets channel savings from surplus units (households) to deficit units (firms, government). They are divided primarily by **original maturity** into the **Money Market** (short-term liquidity management, regulated mainly by **Bangladesh Bank**) and the **Capital Market** (long-term funding, regulated by **BSEC**).',
        bullets: [
          '**Call Money Market**: Ultra-short (usually overnight to 14-day) interbank market where banks lend/borrow excess reserves to meet CRR shortfalls. The call money rate is a key barometer of banking-system liquidity.',
          '**Treasury Bills (T-Bills)**: Short-term sovereign debt issued by Bangladesh Bank for the Government in **91-day, 182-day, and 364-day** tenors. Sold at a **discount** (zero-coupon); redeemed at par (eligible for SLR!).',
          '**Repo & Reverse Repo**: Collateralized repurchase agreements (typically overnight to 28 days) where banks sell T-Bills/T-Bonds with a promise to repurchase at a slightly higher price; primary monetary-policy transmission tool.',
          '**Commercial Paper (CP) & Certificate of Deposit (CD)**: **CP** is short-term *unsecured* promissory debt issued by blue-chip corporations for working capital; **CD** is a negotiable large-denomination time deposit issued by banks.',
          '**Banker’s Acceptance (BA)**: A time draft drawn on and *accepted* (guaranteed) by a commercial bank, heavily used in international trade finance (letter-of-credit transactions).',
          '**Primary vs Secondary Market**: In the **Primary Market**, issuers raise *new* capital directly (IPO, Rights Issue, BGTB auctions). In the **Secondary Market** (DSE/CSE), investors trade *existing* securities — providing liquidity and price discovery without adding new cash to the firm.'
        ]
      },
      {
        heading: 'Bangladesh Capital Market Architecture (BSEC, DSE, CSE & CDBL)',
        body: 'Long-term financing in Bangladesh rests on regulated exchanges, electronic depositories, and sovereign/corporate debt markets. Understanding institutional dates, indices, and equity issuance methods is essential for both MCQ and focus writing exams.',
        bullets: [
          '**BSEC (Bangladesh Securities and Exchange Commission)**: Apex statutory regulator established in **1993** (under BSEC Act 1993) to protect investors, enforce disclosure, regulate IPOs/mutual funds, and prevent market manipulation.',
          '**DSE & CSE Stock Exchanges**: **Dhaka Stock Exchange (DSE)** was incorporated in **1954** (as East Pakistan Stock Exchange; trading began 1956). Key indices: **DSEX** (broad market), **DS30** (top 30 blue-chips), **DSES** (Shariah index). **Chittagong Stock Exchange (CSE)** was founded in **1995** (indices include CSCX/CASPI).',
          '**CDBL (Central Depository Bangladesh Ltd)**: Established in **2000** to enable paperless, dematerialized electronic shareholding and settlement via **BO (Beneficiary Owner)** accounts.',
          '**IPO Methods — Fixed Price vs Book Building**: Under **Fixed Price**, shares are offered at par (Tk. 10) or approved fixed price. Under **Book Building**, eligible institutional investors bid competitively to discover a **cut-off price** before general public subscription (check latest BSEC Public Issue Rules for exact discount/quota bands!).',
          '**Rights Issue, Bonus Share & Stock Split**: A **Rights Issue** gives existing shareholders a *pre-emptive* option to buy new shares at a discount (raises fresh cash). A **Bonus Share** capitalizes retained earnings (no cash inflow, lowers EPS/price proportionally). A **Stock Split** multiplies share count while cutting face value proportionally.',
          '**Circuit Breaker & Settlement**: Exchanges enforce daily price-movement bands (**circuit breakers**) and T+2/regulatory settlement cycles to contain volatility and counterparty risk (verify latest BSEC/DSE notices for dynamic limits).'
        ]
      },
      {
        heading: 'Equities, Bonds, Mutual Funds & Derivative Instruments',
        body: 'Capital market investors allocate wealth across **equity**, **fixed income**, **pooled funds**, and **risk-management derivatives**. Each instrument trades off expected return, priority of claim in liquidation, and exposure to market volatility.',
        bullets: [
          '**Common vs Preferred Stock**: **Common shareholders** hold voting rights and residual claims after debt/preferred holders, earning variable dividends. **Preferred shareholders** receive fixed cumulative/non-cumulative dividends with priority over common stock, typically without voting rights (hybrid security).',
          '**Bonds, Debentures & BGTB**: **Bonds** are secured fixed-income debt; **Debentures** are generally unsecured corporate debt backed by issuer creditworthiness. In Bangladesh, **BGTBs** (Bangladesh Government Treasury Bonds) span **2, 5, 10, 15, and 20 years**. **Sukuk** is an asset-backed Shariah-compliant certificate.',
          '**Mutual Funds (Open-End vs Closed-End)**: Pooled vehicles managed by an Asset Management Company (AMC) with separate **Trustee** and **Custodian** oversight. **Closed-end** funds trade on DSE/CSE (often at a discount/premium to NAV); **Open-end** funds are bought/redeemed directly at **NAV** (`(Assets − Liabilities) / Total Units`).',
          '**Forwards vs Futures**: **Forwards** are customized **OTC** contracts (zero daily settlement, higher counterparty default risk). **Futures** are standardized, **exchange-traded** contracts cleared through a clearinghouse with daily **mark-to-market** margin settlement.',
          '**Options (Call & Put)**: A **Call option** grants the right (not obligation) to **buy**; a **Put option** grants the right to **sell** at a pre-set *strike price*. Buyers lose at most the **option premium**; sellers/writers bear asymmetric downside.',
          '**Swaps (IRS & Currency Swaps)**: Bilateral agreements to exchange future cash flows — e.g., an **Interest Rate Swap (IRS)** converts floating-rate debt into fixed-rate debt to hedge rate spikes, while a **Currency Swap** exchanges principal/interest across two currencies.'
        ]
      },
      {
        heading: 'Time Value of Money (TVM), Annuities & Capital Budgeting (NPV vs IRR)',
        body: 'The foundation of all financial valuation is **Time Value of Money (TVM)**: *one Taka today is worth more than one Taka tomorrow* because today’s money can earn interest, while inflation and uncertainty erode future sums. Firms apply TVM via **NPV** and **IRR** to decide which capital projects create shareholder wealth.',
        bullets: [
          '**Compounding & Discounting**: `FV = PV × (1 + r)^n` pushes cash *forward*; `PV = FV / (1 + r)^n` pulls cash *back*. **Rule of 72**: approximate years to double = `72 / r%` (e.g., at `12%`, money doubles in ≈ `6 years`).',
          '**Nominal vs Effective Annual Rate (EAR)**: When compounded `m` times/year, `EAR = (1 + i/m)^m − 1`. **Higher compounding frequency ⇒ strictly higher EAR** (e.g., `12%` quarterly = `12.55%` effective).',
          '**Annuity vs Perpetuity**: An **ordinary annuity** pays equal cash flow `PMT` at the *end* of each period (`Annuity Due` pays at the *beginning*, worth `(1 + r)×` more!). A **perpetuity** continues forever: `PV = PMT / r`.',
          '**Net Present Value (NPV)**: Sum of discounted inflows minus initial outlay (`C_0`). Decision rule: **Accept if `NPV > 0`** (project earns *more* than cost of capital and adds Taka value immediately!).',
          '**Internal Rate of Return (IRR)**: The exact discount rate that sets `NPV = 0`. Accept standalone projects if `IRR > Cost of Capital (WACC)`.',
          '**NPV vs IRR Conflict**: For **mutually exclusive** projects of different scale or cash-flow timing, **ALWAYS trust NPV** — IRR assumes interim cash flows are reinvested at the unrealistic IRR rate, whereas NPV assumes realistic reinvestment at `WACC`.'
        ]
      },
      {
        heading: 'Bond Valuation, Yield Measures & the Inverse Price–Yield Rule',
        body: 'A bond’s intrinsic price equals the **present value of all future coupon payments** plus the **present value of its face/par value at maturity**, discounted at the market’s required yield (**Yield to Maturity, YTM**). This produces the most tested relationship in finance: **bond prices and interest rates move inversely**.',
        diagram: 'fig-bf-capital-bond',
        bullets: [
          '**Par, Discount & Premium Triangle**: If `YTM = Coupon%` ⇒ **Par Bond** (`P = F`). If `YTM > Coupon%` ⇒ **Discount Bond** (`P < F`). If `YTM < Coupon%` ⇒ **Premium Bond** (`P > F`).',
          '**Why Inverse Movement Happens**: When market rates jump from `8%` to `11%`, an existing `8%` coupon bond becomes unattractive — its price must fall until its buyer earns `11%` total yield.',
          '**Current Yield vs YTM**: `Current Yield = Annual Coupon / Market Price` (ignores capital gain/loss at maturity!). **YTM** captures *both* coupon income *and* amortization of discount/premium over life `n`.',
          '**Duration & Interest-Rate Risk**: **Longer maturity** and **lower coupon** (especially **zero-coupon bonds**!) produce *higher duration* — meaning **sharper percentage price swings** whenever interest rates move.',
          '**Convexity**: The price–yield graph bends upward (convex!), so price *gains* from a `1%` yield drop exceed price *losses* from a `1%` yield rise.',
          '**Credit Ratings & Spread**: Higher default risk (lower credit rating, e.g., BBB vs AAA) demands a higher **credit spread** over risk-free BGTB yields.'
        ]
      },
      {
        heading: 'Equity Valuation Multiples, Gordon Growth (DDM) & CAPM',
        body: 'Unlike bonds, stocks have **no maturity date** and **no promised cash flows**. Analysts value equities via **relative multiples** (`P/E`, `P/B`, Dividend Yield), **fundamental Dividend Discount Models (Gordon Growth)**, and **risk-adjusted required return models (CAPM)**.',
        bullets: [
          '**EPS & P/E Ratio**: `EPS = (NPAT − Preferred Div) / Weighted Avg. Common Shares`. `P/E = Market Price / EPS` shows how many Taka investors pay per Taka of earnings (high P/E reflects growth expectations or overvaluation!).',
          '**Dividend Yield & Payout Ratio**: `Dividend Yield = D_1 / P_0`; `Payout Ratio = DPS / EPS`; `Retention Ratio b = 1 − Payout`. Sustainable growth rate **`g = ROE × b`**.',
          '**Gordon Growth Model (Constant DDM)**: `P_0 = D_1 / (k_e − g)` where `D_1 = D_0 × (1 + g)`. **Valid ONLY when `k_e > g`!** Always double-check whether an exam gives `D_0` (just paid) or `D_1` (next expected).',
          '**CAPM (Capital Asset Pricing Model)**: `E(R_i) = R_f + β_i (R_m − R_f)`. Links expected return to **systematic (market) risk `β`** only — *unsystematic (firm-specific)* risk earns zero premium because diversification eliminates it!',
          '**Interpreting Beta (`β`)**: `β = 0` (risk-free T-Bill), `β = 1.0` (matches market), `β > 1` (aggressive / amplifies market swings), `β < 1` (defensive, e.g., utilities/pharma).',
          '**Jensen’s Alpha (Stock Selection)**: `α = Expected/Actual Return − CAPM Required Return`. Positive `α > 0` ⇒ **Undervalued (Buy)**; negative `α < 0` ⇒ **Overvalued (Sell/Avoid)**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 6.1: Money Market vs Capital Market Comparison',
        headers: ['Dimension', 'Money Market', 'Capital Market'],
        rows: [
          ['Original Maturity', 'Short-term (< 1 year)', 'Long-term (> 1 year or perpetual)'],
          ['Primary Purpose', 'Liquidity & working capital', 'Fixed assets, growth & project finance'],
          ['Bangladesh Regulator', 'Bangladesh Bank (primarily)', 'BSEC (Securities & Exchange Commission)'],
          ['Core Instruments', 'Call Money, T-Bills, Repo, CP, CD, BA', 'Stocks, Corporate Bonds, BGTB, Sukuk, MF'],
          ['Risk & Volatility', 'Very low price & default risk', 'Moderate to high market/credit risk'],
          ['Expected Return', 'Lower, steady yield', 'Higher long-run return potential'],
          ['Trading Venue', 'Over-the-Counter (OTC) / interbank', 'Organized exchanges (DSE/CSE) + OTC bonds'],
          ['Key Participants', 'Banks, BB, Treasury, Blue-chip corps', 'Retail/institutional investors, AMCs, Firms']
        ]
      },
      {
        title: 'Table 6.2: Core Derivative Instruments at a Glance',
        headers: ['Derivative', 'Trading Venue', 'Standardized?', 'Obligation vs Right', 'Counterparty Risk', 'Primary Hedging Example'],
        rows: [
          ['Forward Contract', 'OTC (private bank)', 'No (customized)', 'Binding obligation', 'High (bilateral)', 'RMG exporter locks USD/BDT rate'],
          ['Futures Contract', 'Exchange-traded', 'Yes (lot/expiry)', 'Binding obligation', 'Very low (clearinghouse)', 'Airline hedges jet-fuel/oil prices'],
          ['Call Option', 'Exchange / OTC', 'Often yes', 'Right to BUY (buyer)', 'Low (exchange)', 'Importer caps upside FX cost'],
          ['Put Option', 'Exchange / OTC', 'Often yes', 'Right to SELL (buyer)', 'Low (exchange)', 'Investor sets floor on stock price'],
          ['Interest Rate Swap', 'OTC (dealer bank)', 'No (customized)', 'Exchange fixed ↔ float', 'Moderate (ISDA/CSA)', 'Firm fixes floating-rate loan cost'],
          ['Currency Swap', 'OTC (dealer bank)', 'No (customized)', 'Swap P+I across FX', 'Moderate', 'Multinational hedges foreign bond'],
          ['Spot Transaction', 'OTC / Exchange', 'Standard T+0/T+2', 'Immediate delivery', 'Minimal', 'Baseline non-derivative benchmark'],
          ['Option Writing (Short)', 'Exchange / OTC', 'Often yes', 'Obligation if exercised', 'Margin posted', 'Earns premium; asymmetric loss risk']
        ]
      },
      {
        title: 'Table 6.3: Bond Price–Yield Relationship & Equity Ratio Cheat Sheet',
        headers: ['Metric / Relationship', 'Condition / Formula', 'Market Interpretation', 'Common Exam Trap'],
        rows: [
          ['Par Bond', 'YTM = Coupon Rate', 'Market Price P = Face Value F', 'CY = Coupon% = YTM at par'],
          ['Discount Bond', 'YTM > Coupon Rate', 'Market Price P < Face Value F', 'CY > Coupon%, and YTM > CY'],
          ['Premium Bond', 'YTM < Coupon Rate', 'Market Price P > Face Value F', 'CY < Coupon%, and YTM < CY'],
          ['Zero-Coupon Bond', 'Coupon = 0% (e.g., T-Bill)', 'Always sells at Discount (P < F)', 'Highest duration for given maturity!'],
          ['Inverse Yield Rule', 'Interest Rate ↑ ⇒ P ↓', 'Long maturity drops sharper', 'Confusing coupon rate with YTM'],
          ['P/E Ratio', 'Price / EPS', 'Multiple paid per Tk. 1 profit', 'Low P/E ≠ automatically cheap'],
          ['Dividend Yield', 'D_1 / P_0', 'Cash income % from share', 'Using D_0 instead of D_1'],
          ['Beta (β)', 'Cov(R_i, R_m) / Var(R_m)', 'Systematic market sensitivity', 'β ignores diversifiable risk'],
          ['Mutual Fund NAV', '(Assets − Liab.) / Units', 'Intrinsic value per unit', 'Closed-end can trade below NAV']
        ]
      }
    ],
    formulas: [
      { name: 'Future Value & Present Value', eq: 'FV = PV (1 + r)^n,   PV = [[FV|(1 + r)^n]]', note: 'Core TVM identity; adjust r = i/m and n = m × t for sub-annual compounding.' },
      { name: 'Effective Annual Rate (EAR)', eq: 'EAR = (1 + [[i|m]])^m − 1', note: 'True annual compounded rate when nominal rate i compounds m times/year.' },
      { name: 'Ordinary Annuity & Perpetuity PV', eq: 'PV_A = PMT × [[1 − (1 + r)^−n|r]],   PV_perp = [[PMT|r]]', note: 'Multiply PV_A by (1 + r) to get an Annuity Due.' },
      { name: 'Net Present Value (NPV)', eq: 'NPV = ∑ [[CF_t|(1 + r)^t]] − C_0', note: 'Accept if NPV > 0; NPV always beats IRR in mutually exclusive conflicts.' },
      { name: 'Bond Intrinsic Price', eq: 'P_0 = C × [[1 − (1 + y)^−n|y]] + [[F|(1 + y)^n]]', note: 'C = coupon per period, F = face value, y = YTM per period.' },
      { name: 'Current Yield & Approx. YTM', eq: 'CY = [[C|P]],   YTM ≈ [[C + (F − P)/n|(F + P)/2]]', note: 'For Discount bond: YTM > CY > Coupon%. Opposite for Premium bond.' },
      { name: 'Earnings Per Share (EPS)', eq: 'EPS = [[NPAT − Preferred Dividend|Weighted Avg. Common Shares]]', note: 'Only common shares sit in denominator; deduct preferred dividends first.' },
      { name: 'P/E Ratio & Sustainable Growth', eq: 'P/E = [[P_0|EPS]],   g = ROE × (1 − Payout Ratio)', note: 'Link between retention policy and long-run dividend growth.' },
      { name: 'Gordon Growth Model (DDM)', eq: 'P_0 = [[D_1|k_e − g]] = [[D_0 (1 + g)|k_e − g]]', note: 'Valid ONLY when k_e > g. Rearrange to get cost of equity: k_e = D_1/P_0 + g.' },
      { name: 'CAPM Expected Return', eq: 'E(R_i) = R_f + β_i (R_m − R_f)', note: '(R_m − R_f) is the Equity Risk Premium; β measures systematic risk only.' }
    ],
    workedExamples: [
      {
        title: 'Example 6.1: TVM — Quarterly Compounding & Effective Annual Rate (EAR)',
        problem: 'An investor deposits `Tk. 50,000` in a fixed deposit earning `12%` nominal annual interest compounded **quarterly** for `3 years`. Compute (a) the maturity value `FV` and (b) the Effective Annual Rate (`EAR`).',
        steps: `Given:
PV = Tk. 50,000, nominal i = 12% = 0.12, m = 4 (quarterly), t = 3 years.
Periodic rate r = [[0.12|4]] = 0.03 (3% per quarter).
Total periods n = 4 × 3 = 12 quarters.

Step 1 — (a) Maturity Value (FV):
FV = 50,000 × (1.03)^12
Note: (1.03)^4 ≈ 1.125509; (1.03)^12 = (1.125509)^3 ≈ 1.425761.
FV = 50,000 × 1.425761 ≈ ==Tk. 71,288.04==.

Step 2 — (b) Effective Annual Rate (EAR):
EAR = (1 + [[0.12|4]])^4 − 1 = (1.03)^4 − 1
= 1.125509 − 1 ≈ ==12.55%==.

Answer: (a) FV ≈ ==Tk. 71,288.04==; (b) EAR ≈ ==12.55%==.`,
        shortcut: 'Spot check: annual compounding gives `12%`; quarterly adds ~`0.55%` more (`EAR = 12.55%`). Rule of 72 says money doubles in `72 / 12 ≈ 6 years`.'
      },
      {
        title: 'Example 6.2: Capital Budgeting — NPV & Profitability Index (PI)',
        problem: 'A bank evaluates a fintech upgrade requiring initial outlay `C_0 = Tk. 100,000` at a cost of capital `r = 10%`. Expected annual cash inflows are `Year 1: Tk. 40,000`, `Year 2: Tk. 50,000`, `Year 3: Tk. 45,000`. Compute `NPV`, `PI`, and recommend Accept or Reject.',
        steps: `Step 1 — Discount Each Cash Flow at 10%:
• Year 1 PV = [[40,000|1.10]] = Tk. 36,363.64
• Year 2 PV = [[50,000|1.10^2]] = [[50,000|1.21]] = Tk. 41,322.31
• Year 3 PV = [[45,000|1.10^3]] = [[45,000|1.331]] = Tk. 33,809.17

Step 2 — Total PV, NPV & PI:
Total PV of Inflows = 36,363.64 + 41,322.31 + 33,809.17 = Tk. 111,495.12.
NPV = 111,495.12 − 100,000 = ==+Tk. 11,495.12==.
PI = [[111,495.12|100,000]] ≈ ==1.115==.

Step 3 — Decision:
Since NPV > 0 (and PI > 1.0), **ACCEPT** the project (implies IRR > 10%!).

Answer: NPV = ==+Tk. 11,495.12==, PI ≈ ==1.115== → **ACCEPT**.`,
        shortcut: 'Quick powers of `1.1`: `1.1`, `1.21`, `1.331`, `1.4641` — memorize these four for 10% bank math!'
      },
      {
        title: 'Example 6.3: Bond Valuation, Current Yield & Approximate YTM',
        problem: '**(a)** A `3-year` corporate bond has Face Value `Tk. 1,000` and annual coupon `10%` (`Tk. 100`). If market required yield (`YTM`) is `12%`, find its intrinsic price. **(b)** A separate `5-year` bond (Face `Tk. 1,000`, annual coupon `8%` = `Tk. 80`) trades at `Tk. 920`. Find its **Current Yield** and **Approximate YTM**.',
        diagram: 'fig-bf-capital-bond',
        steps: `Part (a) — Exact Bond Price (12% YTM):
• Year 1 PV = [[100|1.12]] = Tk. 89.29
• Year 2 PV = [[100|1.12^2]] = [[100|1.2544]] = Tk. 79.72
• Year 3 PV = [[1,100|1.12^3]] = [[1,100|1.404928]] = Tk. 782.96
Bond Price P_0 = 89.29 + 79.72 + 782.96 = ==Tk. 951.96== (Discount bond, since YTM 12% > Coupon 10%!).

Part (b) — Current Yield & Approx. YTM:
Current Yield = [[80|920]] × 100% ≈ ==8.70%==.
Approx. YTM = [[80 + (1,000 − 920)/5|(1,000 + 920)/2]]
= [[80 + 16|960]] = [[96|960]] × 100% = ==10.00%==.
Order check (Discount bond): YTM (10.0%) > CY (8.70%) > Coupon (8.0%) — EXACT!

Answer: (a) P_0 ≈ ==Tk. 951.96==; (b) CY ≈ ==8.70%==, Approx. YTM = ==10.00%==.`,
        shortcut: 'Sanity-check EVERY bond answer using the triangle: Discount ⇒ `YTM > CY > C%`; Premium ⇒ `YTM < CY < C%`!'
      },
      {
        title: 'Example 6.4: Gordon Growth Model (DDM) & Implied P/E Multiple',
        problem: 'Apex Pharma just **paid** a dividend of `D_0 = Tk. 5.00` per share. Dividends are expected to grow constantly at `g = 6%` per year, and investors require `k_e = 14%`. Current `EPS` is `Tk. 8.00`. Calculate (a) next dividend `D_1`, (b) intrinsic stock price `P_0`, (c) Dividend Yield, and (d) implied `P/E` ratio.',
        steps: `Step 1 — (a) Compute D_1 (do NOT use D_0 directly!):
D_1 = D_0 × (1 + g) = 5.00 × 1.06 = ==Tk. 5.30==.

Step 2 — (b) Intrinsic Price via Gordon Growth:
P_0 = [[D_1|k_e − g]] = [[5.30|0.14 − 0.06]] = [[5.30|0.08]] = ==Tk. 66.25==.

Step 3 — (c) Dividend Yield & Cross-Check:
Dividend Yield = [[5.30|66.25]] × 100% = ==8.00%==.
Check: Total Return k_e = Div Yield + Growth = 8.00% + 6.00% = 14.00% (EXACT!).

Step 4 — (d) Implied P/E Ratio:
P/E = [[66.25|8.00]] ≈ ==8.28×==.

Answer: D_1 = ==Tk. 5.30==; P_0 = ==Tk. 66.25==; Div Yield = ==8.00%==; P/E ≈ ==8.28×==.`,
        shortcut: 'Read wording like a hawk: "just paid" = `D_0` (multiply by `1+g`); "expected next year" = already `D_1`!'
      },
      {
        title: 'Example 6.5: CAPM Expected Return & Jensen’s Alpha Valuation',
        problem: 'The risk-free BGTB/T-Bill proxy is `R_f = 9.0%` and expected market return (DSEX) is `R_m = 15.0%`. Stock X has a beta of `β = 1.25` and is forecasted by analysts to deliver `18.0%` over the next year. Find its CAPM required return, Jensen’s Alpha, and Buy/Sell signal.',
        steps: `Step 1 — Compute Market Risk Premium:
ERP = R_m − R_f = 15.0% − 9.0% = 6.0%.

Step 2 — Compute CAPM Required Return:
E(R_X) = 9.0% + 1.25 × 6.0% = 9.0% + 7.5% = ==16.50%==.

Step 3 — Compute Jensen’s Alpha & Verdict:
Alpha (α) = Forecast Return − Required Return = 18.0% − 16.5% = ==+1.50%==.
Since α > 0, Stock X offers *more* return than its risk demands ⇒ **UNDERVALUED (BUY)**!

Answer: CAPM Required Return = ==16.50%==; Alpha = ==+1.50%== (**Undervalued / BUY**).`,
        shortcut: 'Don’t confuse `R_m` (`15%`) with **Market Risk Premium** (`R_m − R_f = 6%`). Read carefully whether the prompt gives `R_m` or ERP!'
      }
    ],
    setterTraps: [
      'D_0 vs D_1 Gordon Trap: Words like *"just paid"* or *"last dividend"* mean **`D_0`** — multiply by `(1 + g)` first! Using `D_0` directly is the #1 equity valuation mistake.',
      'Bond Yield Ordering Trap: For a **Discount bond** (`P < F`), `YTM > Current Yield > Coupon%`. For a **Premium bond** (`P > F`), `YTM < Current Yield < Coupon%`.',
      'CAPM Risk-Premium Trap: Check whether the prompt gives **"market return `R_m`"** (subtract `R_f`!) or **"market risk premium `R_m − R_f`"** (do NOT subtract `R_f` twice!).',
      'Total Risk vs Beta Trap: CAPM prices **systematic (market) risk `β` ONLY** — firm-specific (unsystematic) risk is eliminated by diversification and earns **zero** risk premium.',
      'T-Bill vs T-Bond Mix-up: **T-Bills** (`91, 182, 364 days`) are *zero-coupon money market* instruments sold at a discount; **BGTBs** (`2–20 yrs`) are *coupon-bearing capital market* bonds.',
      'Option Buyer vs Seller Trap: Buying a **Put** gives the right to *sell* (profits when price drops), with loss capped at the **premium**. Writing/selling an option carries **obligation** and asymmetric downside!'
    ],
    uncommonFramework: `1) Classify the security/market cleanly (Money < 1yr vs Capital > 1yr; Primary vs Secondary; Debt vs Equity vs Derivative)
2) Cite Bangladesh institutional framework (BB for Money Market/BGTB; BSEC 1993, DSE 1954, CSE 1995, CDBL 2000 for Capital Market)
3) State exact valuation equation BEFORE calculating (TVM / NPV / Bond Price / DDM / CAPM) and verify sign/order sanity checks
4) Explain intuition in 1 crisp line (inverse yield rule, diversification kills unsystematic risk, NPV > IRR for scale conflicts)
5) Add practical BD reform/hedging insight (corporate bond deepening, forward FX hedge for exporters, Sukuk diversification)`,
    mcqs: [
      {
        q: 'Which of the following is a MONEY market instrument (original maturity under 1 year)?',
        options: ['10-year BGTB', '364-day Treasury Bill', 'Common Stock', 'Corporate Debenture (7-year)'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Money market = original maturity `< 1 year` (T-Bills: 91, 182, 364 days; Call Money; Repo; CP; CD).\nAnswer: ==364-day Treasury Bill==.'
      },
      {
        q: 'The Bangladesh Securities and Exchange Commission (BSEC) was established in which year?',
        options: ['1972', '1985', '1993', '2000'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Key BD capital market dates — DSE: **1954**; **BSEC: 1993**; CSE: **1995**; CDBL: **2000**.\nAnswer: ==1993==.'
      },
      {
        q: 'Which organization maintains electronic dematerialized BO (Beneficiary Owner) share accounts in Bangladesh?',
        options: ['BIBM', 'CDBL', 'CIB', 'SPARRSO'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: **CDBL** (Central Depository Bangladesh Ltd, est. 2000) operates paperless **BO accounts** for DSE/CSE trading.\nAnswer: ==CDBL==.'
      },
      {
        q: 'What is DSEX on the Dhaka Stock Exchange?',
        options: ['Blue-chip top 30 index', 'Broad market index', 'Shariah-compliant index', 'Government bond yield index'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: **DSEX** = broad benchmark index; **DS30** = top 30 blue-chips; **DSES** = Shariah index.\nAnswer: ==Broad market index==.'
      },
      {
        q: 'A 5-year bond carries an 8% annual coupon and trades at a market price BELOW par (Tk. 940 vs Tk. 1,000 face value). Which ordering MUST hold?',
        options: ['Coupon% > Current Yield > YTM', 'YTM > Current Yield > Coupon%', 'Current Yield > YTM > Coupon%', 'YTM = Current Yield = Coupon%'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Trading below par ⇒ **Discount Bond** (`P < F`).\nStep 2: Investors earn coupon *plus* capital gain at maturity, so **YTM > Current Yield > Coupon%**.\nAnswer: ==YTM > Current Yield > Coupon%==.'
      },
      {
        q: 'When market interest rates RISE sharply, which of the following bonds suffers the LARGEST percentage drop in price (same maturity & risk)?',
        options: ['12% coupon bond', '8% coupon bond', '5% coupon bond', 'Zero-coupon bond'],
        ans: 3,
        tag: 'BIBM / BB AD',
        examTag: 'BIBM / BB AD',
        exp: 'Step 1: Lower coupon = more cash pushed to maturity = **higher Duration** = higher interest-rate sensitivity.\nStep 2: A **zero-coupon bond** has the maximum duration (= maturity), so it drops sharpest!\nAnswer: ==Zero-coupon bond==.'
      },
      {
        q: 'A bond has face value Tk. 1,000, annual coupon 9% (Tk. 90), and market price Tk. 900. What is its Current Yield?',
        options: ['8.0%', '9.0%', '10.0%', '11.1%'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Current Yield = [[Annual Coupon|Market Price]] = [[90|900]] × 100% = ==10.0%==.\nAnswer: ==10.0%==.'
      },
      {
        q: 'A 4-year bond (Face Tk. 1,000, annual coupon Tk. 60) trades at Tk. 920. What is its Approximate YTM?',
        options: ['6.52%', '7.50%', '8.33%', '9.10%'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Approx YTM = [[C + (F − P)/n|(F + P)/2]] = [[60 + (1,000 − 920)/4|(1,000 + 920)/2]]\n= [[60 + 20|960]] = [[80|960]] × 100% = ==8.33%==.\nAnswer: ==8.33%==.'
      },
      {
        q: 'An RMG exporter wants to eliminate FX risk with a customized, private bank contract locking in a USD/BDT sale rate 90 days ahead. Which instrument fits?',
        options: ['Exchange-traded Call Option', 'OTC Forward Contract', 'Treasury Bill', 'Bonus Share'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: Customized, bilateral **OTC** agreements locking future FX prices are **Forward contracts**.\nAnswer: ==OTC Forward Contract==.'
      },
      {
        q: 'Which feature uniquely distinguishes Exchange-Traded FUTURES from OTC FORWARDS?',
        options: ['Used only for equities', 'Daily mark-to-market settlement via clearinghouse', 'Zero contract standardization', 'Higher bilateral default risk'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: **Futures** are standardized, exchange-traded, and cleared daily (**mark-to-market**), slashing counterparty risk relative to OTC forwards.\nAnswer: ==Daily mark-to-market settlement via clearinghouse==.'
      },
      {
        q: 'An investor who buys a PUT option on a stock holds:',
        options: ['The obligation to buy the stock', 'The right to buy the stock', 'The right to sell the stock at the strike price', 'The obligation to sell at market price'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: **Call** = right to buy; **Put** = right to **sell** (buyer never has an obligation, only pays premium!).\nAnswer: ==The right to sell the stock at the strike price==.'
      },
      {
        q: 'What is the Effective Annual Rate (EAR) of a 10% nominal interest rate compounded semi-annually?',
        options: ['10.00%', '10.25%', '10.50%', '11.00%'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: EAR = (1 + [[0.10|2]])^2 − 1 = (1.05)^2 − 1 = 1.1025 − 1 = ==10.25%==.\nAnswer: ==10.25%==.'
      },
      {
        q: 'Using the Rule of 72, approximately how long will Tk. 100,000 take to double at an annual compound rate of 9%?',
        options: ['6 years', '7 years', '8 years', '9 years'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Rule of 72: Years ≈ [[72|r%]] = [[72|9]] = ==8 years==.\nAnswer: ==8 years==.'
      },
      {
        q: 'When NPV and IRR give conflicting rankings for two MUTUALLY EXCLUSIVE projects of different sizes, which criterion should management follow?',
        options: ['Always pick higher IRR', 'Always pick higher NPV', 'Pick the shorter payback period', 'Flip a coin since both add equal wealth'],
        ans: 1,
        tag: 'BIBM / BB AD',
        examTag: 'BIBM / BB AD',
        exp: 'Step 1: **NPV** directly measures *absolute Taka wealth added* and assumes reinvestment at realistic cost of capital (`WACC`). Always prefer **NPV**!\nAnswer: ==Always pick higher NPV==.'
      },
      {
        q: 'A perpetual preferred share pays a constant annual dividend of Tk. 12. If investors require a 15% return, what is its intrinsic value?',
        options: ['Tk. 60', 'Tk. 75', 'Tk. 80', 'Tk. 180'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: Perpetuity formula: PV = [[PMT|r]] = [[12|0.15]] = ==Tk. 80==.\nAnswer: ==Tk. 80==.'
      },
      {
        q: 'If a firm’s expected NEXT dividend is D_1 = Tk. 4.00, required return k_e = 12%, and constant growth rate g = 7%, what is its Gordon Growth price?',
        options: ['Tk. 33.33', 'Tk. 57.14', 'Tk. 80.00', 'Tk. 85.60'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Already given `D_1 = 4.00` (do NOT multiply again!).\nP_0 = [[4.00|0.12 − 0.07]] = [[4.00|0.05]] = ==Tk. 80.00==.\nAnswer: ==Tk. 80.00==.'
      },
      {
        q: 'A stock just paid a dividend D_0 = Tk. 2.00, grows at 10% annually, and requires k_e = 15%. What is its intrinsic value?',
        options: ['Tk. 40.00', 'Tk. 44.00', 'Tk. 22.00', 'Tk. 13.33'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: D_1 = D_0 (1 + g) = 2.00 × 1.10 = Tk. 2.20.\nStep 2: P_0 = [[2.20|0.15 − 0.10]] = [[2.20|0.05]] = ==Tk. 44.00==.\nAnswer: ==Tk. 44.00==.'
      },
      {
        q: 'If Risk-Free Rate R_f = 8%, Market Risk Premium (R_m − R_f) = 6%, and stock Beta = 1.5, what is the CAPM expected return?',
        options: ['14.0%', '17.0%', '18.0%', '20.0%'],
        ans: 1,
        tag: 'BIBM / BB AD',
        examTag: 'BIBM / BB AD',
        exp: 'Step 1: Notice prompt already gave **Market Risk Premium** (`6%`), NOT `R_m`!\nE(R) = 8% + 1.5 × 6% = 8% + 9% = ==17.0%==.\nAnswer: ==17.0%==.'
      },
      {
        q: 'In CAPM theory, which type of risk is rewarded with a higher expected return?',
        options: ['Unsystematic firm-specific risk', 'Systematic (non-diversifiable market) risk', 'Total variance risk', 'Accounting audit risk'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Diversification removes unsystematic risk at zero cost, so markets reward **systematic risk (β)** ONLY.\nAnswer: ==Systematic (non-diversifiable market) risk==.'
      },
      {
        q: 'A closed-end mutual fund holds Total Assets = Tk. 150 cr, Liabilities = Tk. 10 cr, and 2 crore units outstanding. What is its Net Asset Value (NAV) per unit?',
        options: ['Tk. 65', 'Tk. 70', 'Tk. 75', 'Tk. 80'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: NAV = [[Total Assets − Liabilities|Total Units]] = [[150 − 10|2]] = [[140|2]] = ==Tk. 70== per unit.\nAnswer: ==Tk. 70==.'
      }
    ],
    written: [
      {
        q: 'Integrated Corporate Finance Case: Delta Manufacturing evaluates (a) a 3-year automation project costing Tk. 200,000 today with cash inflows of Tk. 80,000, Tk. 100,000, and Tk. 90,000 (discount rate 10%). (b) To fund it, Delta considers a 2-year Tk. 1,000 bond carrying a 10% annual coupon when market yield is 8% — find its issue price and classify it (par/discount/premium). (c) Compute Delta’s cost of equity via CAPM given R_f = 9%, R_m = 14%, and β = 1.2.',
        marks: 15,
        diagram: 'fig-bf-capital-bond',
        framework: '1) Discount 3 project cash flows at 10% → NPV & decision → 2) Price 2-year bond at 8% YTM & classify → 3) Compute CAPM cost of equity → 4) Brief synthesis',
        modelAnswer: `Step 1 — (a) Project NPV at 10%:
• PV_1 = [[80,000|1.10]] = Tk. 72,727.27
• PV_2 = [[100,000|1.21]] = Tk. 82,644.63
• PV_3 = [[90,000|1.331]] = Tk. 67,618.33
Total PV = 72,727.27 + 82,644.63 + 67,618.33 = Tk. 222,990.23.
NPV = 222,990.23 − 200,000 = ==+Tk. 22,990.23== > 0 ⇒ **ACCEPT project!**

Step 2 — (b) 2-Year Bond Issue Price (Coupon 10% = Tk. 100, YTM = 8%):
• PV_1 = [[100|1.08]] = Tk. 92.59
• PV_2 = [[1,100|1.08^2]] = [[1,100|1.1664]] = Tk. 943.07
Bond Price P_0 = 92.59 + 943.07 = ==Tk. 1,035.66==.
Since YTM (8%) < Coupon (10%), it sells as a **PREMIUM Bond** (\`P > F\`)!

Step 3 — (c) Cost of Equity via CAPM:
k_e = R_f + β(R_m − R_f) = 9% + 1.2(14% − 9%) = 9% + 6.0% = ==15.0%==.

Answer: (a) NPV = ==+Tk. 22,990.23== (Accept); (b) Bond Price = ==Tk. 1,035.66== (Premium); (c) Cost of Equity = ==15.0%==.`
      },
      {
        q: 'Focus Writing: Why is Bangladesh’s capital market—especially its corporate bond market—underdeveloped relative to the banking sector? Discuss structural bottlenecks and propose 5 actionable reforms to build a balanced financial system.',
        marks: 15,
        framework: '1) Bank-centric imbalance (maturity mismatch risk) → 2) 4 bottlenecks (supply, demand/institutions, governance/trust, tax & yield curve) → 3) 5 concrete BSEC/BB/NBR reforms → 4) Conclusion',
        modelAnswer: `Introduction:
Bangladesh relies overwhelmingly on **commercial banks** to finance both working capital *and* 10–15 year infrastructure projects — creating severe **maturity mismatch** and amplifying NPL concentration. A deep capital and corporate bond market provides the essential "spare tire" of finance.

Step 1 — Structural Bottlenecks:
• **Weak Supply of Quality Issuers**: Blue-chip conglomerates often prefer renegotiable bank loans over rigorous **BSEC** disclosure, credit-rating transparency, and dilution of family control.
• **Thin Institutional Investor Base**: Limited long-term domestic pools (pension funds, insurance funds, professionally managed mutual funds) leave retail investors dominating short-term speculative trading.
• **Illiquid Secondary Bond Market & Tax Friction**: High issuance/stamp costs, absence of active market-makers, and historically fragmented sovereign benchmark yield curves discourage secondary bond trading.
• **Governance & Investor Trust Deficit**: Past market crashes, weak enforcement against manipulation, and low dividend-transparency deter household savings from DSE/CSE.

Step 2 — Five Actionable Reforms:
1. **Standardize Sovereign Benchmark Yield Curve**: Ensure liquid, transparent electronic trading of **BGTBs** across 2–20 year maturities so corporate issuers can price risk spreads cleanly.
2. **Tax Parity & Lower Issuance Cost**: Rationalize stamp duties and grant targeted withholding-tax parity on listed corporate bonds and **Sukuk** vs bank FDRs/savings certificates.
3. **Mandate Large-Exposure Debt Diversification**: Encourage top-tier corporate borrowers hitting single-borrower limits to raise incremental long-term funds via listed bonds.
4. **Strengthen BSEC Enforcement & Corporate Governance**: Fast-track market-abuse penalties, independent audit oversight, and transparent **Book Building** IPO discovery.
5. **Grow Institutional Funds & Green/Sukuk Products**: Reform insurance/provident fund investment norms and expand **green bonds** and asset-backed **Sukuk** to unlock ethical and global ESG capital.

Conclusion:
Rebalancing finance from short-term bank loans toward long-term equities, corporate bonds, and Sukuk will stabilize banks, lower systemic NPL risk, and fund Bangladesh’s industrial transition.`
      },
      {
        q: 'Contrast the Money Market and Capital Market across 5 dimensions, then clearly explain Forwards, Futures, and Options—including one step-by-step FX hedging example showing how a Bangladeshi RMG exporter locks revenue against BDT appreciation.',
        marks: 10,
        framework: '1) 5-point Money vs Capital Market matrix → 2) Define Forward vs Futures vs Option (venue, clearing, obligation) → 3) Numerical RMG exporter hedge example',
        modelAnswer: `Step 1 — Money Market vs Capital Market (5 Dimensions):
1. **Maturity**: Money \`< 1 year\` vs Capital \`> 1 year\` / perpetual.
2. **Regulator**: Primarily **Bangladesh Bank** vs **BSEC**.
3. **Instruments**: Call Money, T-Bills (91/182/364d), Repo, CP, CD vs Stocks, Corporate Bonds, BGTBs, Mutual Funds, Sukuk.
4. **Risk/Return**: Low risk/modest yield vs higher volatility/higher long-run return.
5. **Economic Role**: Liquidity & monetary transmission vs long-term capital formation.

Step 2 — Core Derivatives:
• **Forward**: Customized, private **OTC** contract locking a future price (binding obligation; higher counterparty risk).
• **Futures**: Standardized, **exchange-traded** contract with daily **mark-to-market** margin via a clearinghouse (minimal default risk).
• **Options**: Grant the *buyer* the **right (not obligation)** to buy (**Call**) or sell (**Put**) at a strike price for a fixed premium.

Step 3 — RMG Exporter Forward Hedge Example (Illustrative):
An exporter expects **USD 1,000,000** in 90 days. Current spot = \`Tk. 120/USD\`. The bank quotes a 90-day forward sell rate of \`Tk. 121/USD\`.
• **Without hedge**: If BDT appreciates to \`Tk. 117/USD\`, proceeds drop to **Tk. 11.70 cr** (a \`Tk. 30 lakh\` shortfall vs today!).
• **With 90-day Forward**: Exporter locks **Tk. 121 × 1,000,000 = ==Tk. 12.10 cr==** guaranteed — completely eliminating downside FX uncertainty (saving \`Tk. 40 lakh\` vs unhedged \`11.70 cr\`!).`
      },
      {
        q: 'Prove the Inverse Bond Price–Yield Rule and Duration effect numerically: Compare (A) a 2-year 10% annual coupon bond (Face Tk. 1,000) and (B) a 2-year zero-coupon bond (Face Tk. 1,000). Calculate BOTH bond prices at YTM = 10% and again at YTM = 12%, then compute each bond’s exact percentage price drop.',
        marks: 10,
        framework: '1) Price Bond A & Bond B at 10% → 2) Reprice both at 12% → 3) Compute exact % drops → 4) Explain Duration insight in 2 lines',
        modelAnswer: `Step 1 — Prices at YTM = 10%:
• **Bond A (10% coupon, C = Tk. 100)**: Since YTM = Coupon%, **Par Bond**!
  Verify: [[100|1.10]] + [[1,100|1.21]] = 90.91 + 909.09 = **Tk. 1,000.00**.
• **Bond B (0% coupon)**:
  P_B(10%) = [[1,000|1.10^2]] = [[1,000|1.21]] = **Tk. 826.45**.

Step 2 — Reprice Both Bonds at YTM = 12%:
• **Bond A**: [[100|1.12]] + [[1,100|1.12^2]] = 89.29 + [[1,100|1.2544]] = 89.29 + 876.91 = **Tk. 966.20**.
• **Bond B**: P_B(12%) = [[1,000|1.2544]] = **Tk. 797.19**.

Step 3 — Percentage Price Drop (10% → 12% Yield Jump):
• Bond A drop = [[966.20 − 1,000.00|1,000.00]] × 100% = ==−3.38%==.
• Bond B drop = [[797.19 − 826.45|826.45]] × 100% = [[−29.26|826.45]] × 100% ≈ ==−3.54%==.

Step 4 — Duration Intuition:
Both bonds fall in price when yields rise (**Inverse Rule proven!**), yet the **zero-coupon bond (B)** drops **more sharply (−3.54% vs −3.38%)** because 100% of its cash arrives at Year 2 (higher *Macaulay Duration* = 2.0 yrs vs Bond A’s ~1.91 yrs!).`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: Macroeconomics, GDP, Inflation, Fiscal Policy, BoP & FX
  // =========================================================================
  {
    id: 'bf-ch7-macroeconomics-gdp-inflation-bop',
    title: 'Chapter 7: Macroeconomics, GDP, Inflation, Fiscal Policy & BoP',
    textbook: 'Mankiw (Macroeconomics) • Dornbusch, Fischer & Startz • Bangladesh Economic Review • IMF BPM6 • BB Annual Report • BB AD / Combined Bank SO / BIBM',
    basicsBn: 'এই অধ্যায়টি **Macroeconomics, BoP ও Exchange Rate**-এর সম্পূর্ণ ব্লুপ্রিন্ট। ৪টি কোর সমীকরণ মুখস্থ রাখুন: (১) **GDP = C + I + G + (X − M)** এবং **GNP = GDP + NFIA** (বাংলাদেশের জন্য Remittances/NFIA গুরুত্বপূর্ণ!); (২) **GDP Deflator = (Nom/Real) × 100** ও **Fisher: r ≈ i − π**; (৩) **BoP**: Current Account (Trade + Services + Primary + **Remittances/Secondary**) + Capital Account + Financial Account (FDI, Loans) + ΔReserves = 0; (৪) **Devaluation** = Fixed/Pegged ব্যবস্থায় নীতিগত অবমূল্যায়ন, **Depreciation** = Floating বাজারে চাহিদা-জোগানে পতন! *বি.দ্র.: macro/tax-to-GDP/CPI ভিত্তিবছরের সর্বশেষ পরিসংখ্যানের জন্য সাম্প্রতিক Bangladesh Economic Review দেখে নেবেন।*',
    sections: [
      {
        heading: 'National Income Accounting: GDP, GNP & the Deflator',
        body: 'Macroeconomic performance begins with **Gross Domestic Product (GDP)** — the total market value of all **final** goods and services produced **within a country’s geographic borders** during a given year. Distinguishing borders (**GDP**) from citizen ownership (**GNP**), and prices (**Nominal**) from real quantities (**Real**), prevents the classic traps tested in BB AD exams.',
        diagram: 'fig-bf-macro-bop',
        bullets: [
          '**Expenditure Approach**: `GDP = C + I + G + (X − M)` — Household Consumption (`C`) + Gross Private Investment (`I`, excl. financial stocks!) + Govt Spending on goods/services (`G`, excl. transfer payments like pensions!) + Net Exports (`X − M`).',
          '**GDP vs GNP (`NFIA`)**: `GNP = GDP + NFIA` (Net Factor Income from Abroad = factor income earned by citizens abroad minus foreign citizens’ income domestically). Remittances and overseas earnings keep GNP central for developing economies.',
          '**Exclusions from GDP**: Intermediate goods (prevents **double counting**!), secondhand resales, pure financial transactions (buying stocks/bonds), government transfer payments, and unpaid household/informal work.',
          '**NNP & National Income (NI)**: `NNP = GNP − Depreciation` (Capital Consumption Allowance). `NI = NNP − Indirect Business Taxes + Subsidies`.',
          '**Nominal GDP vs Real GDP**: **Nominal GDP** values output at *current-year* prices (inflated by price rises). **Real GDP** values output at *constant base-year* prices, capturing true physical volume growth.',
          '**GDP Deflator**: `(Nominal GDP / Real GDP) × 100`. Unlike CPI, the Deflator covers **all domestically produced goods** (excluding imports) with a *changing* basket reflecting current output weights.'
        ]
      },
      {
        heading: 'Inflation, CPI, Unemployment, Phillips Curve & Fisher Equation',
        body: 'Central banks live and breathe **price stability**. Understanding how **inflation** is measured, what triggers it (**Demand-Pull** vs **Cost-Push**), how it interacts with **unemployment**, and how it erodes **real interest rates** forms the bridge between monetary policy and banking exams.',
        bullets: [
          '**CPI vs WPI/PPI**: **CPI** (Consumer Price Index) measures a fixed household consumption basket (*Laspeyres index*; includes imports!). Note: BBS periodically rebases Bangladesh’s CPI basket (e.g., shifting base year to FY 2021–22) — check latest Bangladesh Economic Review for current weights. **WPI/PPI** tracks producer/wholesale input prices.',
          '**Demand-Pull vs Cost-Push Inflation**: **Demand-Pull** occurs when Aggregate Demand surges past capacity ("too much money chasing too few goods"). **Cost-Push** occurs when Aggregate Supply shifts left (energy/oil shocks, FX depreciation raising import costs, supply-chain bottlenecks).',
          '**Stagflation, Disinflation & Deflation**: **Stagflation** = *high inflation + stagnant GDP + rising unemployment* (classic cost-push shock). **Disinflation** = *slowing* positive inflation (e.g., `9% → 6%`). **Deflation** = *negative* inflation (`< 0%`, falling prices — risks debt-deflation!). **Hyperinflation** = `> 50%/month`.',
          '**Phillips Curve (Short Run vs Long Run)**: Short run shows an **inverse trade-off** between inflation and unemployment. In the long run, the curve is **vertical at NAIRU** (Natural Rate of Unemployment) — sustained money printing creates inflation without permanently lowering unemployment.',
          '**Unemployment Taxonomy**: **Frictional** (job-search transitions), **Structural** (skill/tech mismatch), **Cyclical** (recession downturn), **Seasonal** (harvest/tourism), and **Disguised Unemployment** (marginal productivity ≈ 0, common in rural agriculture).',
          '**Fisher Equation**: Exact `(1 + i) = (1 + r)(1 + π)`, approx **`r ≈ i − π`**. If your deposit pays `9%` nominal while inflation is `10%`, your **real return is roughly `−1%`** (savers lose purchasing power!).'
        ]
      },
      {
        heading: 'Fiscal Policy, Bangladesh Budget Structure & Crowding-Out',
        body: '**Fiscal Policy** uses government spending (`G`) and taxation (`T`) to steer aggregate demand, invest in public infrastructure, and redistribute income. In Bangladesh (Fiscal Year: **1 July – 30 June**), the annual budget is split into the **Revenue (Operating) Budget** and the **Development Budget (ADP)**.',
        bullets: [
          '**Expansionary vs Contractionary Fiscal Policy**: Expansionary (`G ↑` or `T ↓`) stimulates GDP during recessions; Contractionary (`G ↓` or `T ↑`) cools overheating demand and fiscal deficits.',
          '**Revenue Budget vs ADP**: The **Revenue Budget** funds salaries, pensions, subsidies, and debt interest; the **Annual Development Programme (ADP)** finances roads, power, schools, and hospitals via revenue surplus plus foreign loans/grants.',
          '**Bangladesh Tax Structure (NBR)**: Main revenue agency is the **National Board of Revenue (NBR)** — collecting **VAT** (largest indirect tax), **Income Tax** (direct), **Customs Duty**, and **Supplementary Duty**. Bangladesh’s **Tax-to-GDP ratio** has historically hovered near `7%–9%`, among the lowest in South Asia (verify latest Bangladesh Economic Review!).',
          '**Keynesian Spending vs Tax Multipliers**: Spending multiplier `k_G = 1 / (1 − MPC) = 1 / MPS`. Tax multiplier `k_T = −MPC / MPS`. **Crucial rule: `k_G > ∣k_T∣` by exactly 1!** Thus a balanced-budget increase (`ΔG = ΔT`) still raises GDP by `1 × ΔG`.',
          '**Crowding-Out Effect**: When government finances large deficits by borrowing heavily from **commercial banks**, excess credit demand drives up interest rates and **crowds out private-sector investment**.',
          '**Primary Deficit & Laffer Curve**: `Primary Deficit = Total Fiscal Deficit − Interest Payments` (isolates *current-year* fiscal discipline). The **Laffer Curve** shows excessively high tax rates can reduce total revenue via evasion and disincentives.'
        ]
      },
      {
        heading: 'Balance of Payments (BoP — IMF BPM6 Framework)',
        body: 'The **Balance of Payments (BoP)** is a systematic double-entry record of all economic transactions between a country’s residents and the rest of the world over a period. Under **IMF BPM6**, understanding how **trade deficits**, **remittances**, and **capital flows** sum to foreign exchange reserve changes is vital for BB AD exams.',
        bullets: [
          '**Current Account (CA)**: Tracks *real* flows — (1) **Goods Trade Balance (`X − M`)**, (2) **Services** (freight, IT, travel), (3) **Primary Income** (interest, dividends, repatriated profit), and (4) **Secondary Income** (workers’ **remittances** & personal transfers!).',
          '**Bangladesh’s Current Account Dynamic**: Historically runs a massive *merchandise trade deficit* (heavy energy/machinery/raw-material imports exceeding RMG-led exports), **substantially offset** by huge formal **remittance inflows** in Secondary Income.',
          '**Capital Account (KA)**: Usually small — records non-produced non-financial assets (patents/copyright transfers) and capital transfers (debt forgiveness, investment grants).',
          '**Financial Account (FA)**: Tracks *financial claims/liabilities* — **FDI** (long-term factory/equity stakes), **Portfolio Investment** (stocks/bonds), **Other Investment** (external loans, supplier trade credit), and **Reserve Assets**.',
          '**BoP Accounting Identity**: Conceptually, `Current Account + Capital Account + Financial Account (excl. reserves) + Errors & Omissions = Change in FX Reserves` (written `CA + KA + FA + ΔReserves = 0` under standard credit/debit sign convention).',
          '**Gross Reserves vs BPM6 Net Reserves**: Headline **Gross International Reserves** include certain contingent/earmarked assets; **IMF BPM6** reports stricter liquid usable reserves (often compared in months of prospective import cover — `3 months` is the classic minimum benchmark!).'
        ]
      },
      {
        heading: 'Exchange Rate Regimes, Devaluation, PPP & Trade Elasticities',
        body: 'An exchange rate is the price of one currency in terms of another. How a central bank manages that price shapes inflation, export competitiveness, external debt burden, and foreign-exchange reserve stability.',
        bullets: [
          '**Fixed vs Floating vs Crawling Peg**: Under a **Fixed/Pegged** regime, the central bank defends a target rate via FX reserves. Under a **Floating** regime, market supply/demand sets the rate (*managed/dirty float* allows smoothing interventions). Under a **Crawling Peg** (adopted by Bangladesh Bank in **May 2024** as a transition band), the rate adjusts incrementally around a central anchor (verify latest BB Forex Circular!).',
          '**Devaluation vs Depreciation**: **Devaluation / Revaluation** = *deliberate policy change* by the central bank under a **fixed/pegged** system. **Depreciation / Appreciation** = *market-driven movement* under a **floating** system.',
          '**Real Exchange Rate (RER)**: `RER = e × (P_for / P_dom)` (where `e` = domestic currency per 1 unit of foreign currency). Rising `RER` means domestic goods become **cheaper internationally** (higher export competitiveness!).',
          '**Purchasing Power Parity (PPP)**: Law of One Price across borders: `S_PPP = P_dom / P_for`. If actual market rate `e < S_PPP`, the domestic currency is **overvalued** (hurts exports, subsidizes imports!).',
          '**Marshall-Lerner Condition & J-Curve**: Depreciation improves the trade balance over time **only if** `∣E_X∣ + ∣E_M∣ > 1` (price elasticities of exports + imports). Initially, the balance often *worsens* before rising — the **J-Curve effect** (contracts are fixed in volume while import bills jump immediately!).',
          '**NEER vs REER**: **Nominal Effective Exchange Rate** weights bilateral rates by trading-partner shares; **Real Effective Exchange Rate (REER)** adjusts NEER for relative inflation differentials (`REER > 100` typically signals overvaluation).'
        ]
      },
      {
        heading: 'Bangladesh LDC Graduation: Criteria, Preferences & Transition Strategy',
        body: 'Graduating from the UN’s **Least Developed Country (LDC)** category marks a historic development milestone — but also replaces automatic tariff concessions and concessional aid with competitive market rules. Bangladesh met **all three** UN Committee for Development Policy (CDP) criteria ahead of its scheduled graduation (**24 November 2026**; check latest official UN/GoB updates on transition arrangements).',
        bullets: [
          '**3 UN CDP Graduation Criteria**: (1) **GNI per capita**, (2) **Human Assets Index (HAI)** (health/nutrition/education), and (3) **Economic & Environmental Vulnerability Index (EVI)**. Countries normally must meet **2 of 3** in two consecutive triennial reviews (or income-only threshold); **Bangladesh passed all 3!**',
          '**Loss of DFQF / EBA Tariff Preferences**: Post-graduation (after EU transition grace period), duty-free quota-free (**DFQF**) access under EU’s **Everything But Arms (EBA)** phases out — exposing RMG exports to MFN tariffs unless Bangladesh secures **GSP+** or bilateral FTAs/CEPAs.',
          '**TRIPS Pharma Patent Waiver Expiration**: Currently, LDC status grants pharmaceutical firms flexibility to produce patented drugs cheaply for domestic/export use. Graduation brings stricter **WTO TRIPS** intellectual-property compliance, requiring API (Active Pharmaceutical Ingredient) self-reliance.',
          '**Concessional ODA & Borrowing Costs**: Access to ultra-soft IDA/bilateral aid narrows over time, shifting external financing toward **blended finance, sovereign bonds, and commercial loans** with stricter debt-sustainability discipline.',
          '**Export Diversification Beyond RMG**: Heavy reliance (`>80%`) on ready-made garments heightens concentration risk — scaling **ICT/software, leather/footwear, light engineering, agro-processing, and pharmaceuticals** is vital.',
          '**Supply-Side Readiness**: Improving port/logistics efficiency, reliable energy, **NBR Tax-to-GDP** mobilization, and workforce upskilling offset lost tariff cushions sustainably.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 7.1: Key Macroeconomic Identities & Measurement Comparisons',
        headers: ['Concept', 'Formula / Scope', 'Includes Imports / NFIA?', 'Primary Analytical Use'],
        rows: [
          ['Nominal GDP', '∑ (P_current × Q_current)', 'Borders only; current prices', 'Headline economy size (includes inflation)'],
          ['Real GDP', '∑ (P_base × Q_current)', 'Borders only; constant prices', 'True physical growth rate'],
          ['GDP Deflator', '(Nom GDP / Real GDP) × 100', 'No imports; variable basket', 'Broad domestic price-level index'],
          ['CPI', 'Basket Cost_t / Base Cost × 100', 'Includes imports; fixed basket', 'Household cost-of-living inflation'],
          ['GNP', 'GDP + NFIA', 'Adds net overseas factor income', 'Citizen/resident-owned output'],
          ['NNP', 'GNP − Depreciation', 'Adjusts for capital wear/tear', 'Sustainable net national product'],
          ['Expenditure GDP', 'C + I + G + (X − M)', 'Subtracts imports M explicitly', 'Demand-side GDP decomposition'],
          ['Fisher Real Rate', 'r ≈ i − π (exact: (1+i)/(1+π)−1)', 'Adjusts nominal rate for CPI', 'True purchasing-power return'],
          ['Tax-to-GDP Ratio', '(Total Tax Revenue / GDP) × 100', 'Domestic fiscal base', 'Measures tax mobilization capacity']
        ]
      },
      {
        title: 'Table 7.2: Inflation & Unemployment Typology Matrix',
        headers: ['Type', 'Core Mechanism / Cause', 'Growth / Price Pattern', 'Primary Policy Cure'],
        rows: [
          ['Demand-Pull Inflation', 'Aggregate Demand > Capacity', 'High growth + rising prices', 'Contractionary monetary/fiscal policy'],
          ['Cost-Push Inflation', 'Supply shock (oil, FX, wages)', 'Falling growth + rising prices', 'Supply fixes, targeted easing, FX calm'],
          ['Stagflation', 'Severe cost-push shock', 'Stagnant GDP + High CPI + Unemp.', 'Tough trade-off; productivity reforms'],
          ['Disinflation', 'Falling positive inflation rate', 'e.g., 10% → 7% (prices still ↑)', 'Gradual credibility-backed tightening'],
          ['Deflation', 'Negative inflation (< 0%)', 'Prices falling; debt burden ↑', 'Aggressive easing & fiscal stimulus'],
          ['Hyperinflation', 'Uncontrolled money printing', '> 50% per month price surge', 'Fiscal anchor + currency reform'],
          ['Frictional Unemp.', 'Normal job-search transition', 'Brief, voluntary turnover', 'Better job-matching info portals'],
          ['Structural Unemp.', 'Skill/location/tech mismatch', 'Long-term persistent gap', 'Vocational training & reskilling'],
          ['Cyclical Unemp.', 'Business-cycle recession', 'Spikes during GDP contraction', 'Expansionary policy (G ↑, rates ↓)']
        ]
      },
      {
        title: 'Table 7.3: Balance of Payments (BoP) & Exchange Rate Regimes',
        headers: ['Component / Regime', 'Key Sub-Items / Mechanism', 'Currency Term / Effect', 'Bangladesh Relevance'],
        rows: [
          ['Goods Trade Balance', 'Merchandise Exports (X) − Imports (M)', 'Surplus / Deficit', 'Typically large deficit (RMG vs fuel/machinery)'],
          ['Services Balance', 'Shipping, IT/software, tourism', 'Net service earnings', 'Freight outflows > IT inflows'],
          ['Primary Income', 'FDI dividends, loan interest', 'Factor return flows', 'Net outflow (external debt servicing)'],
          ['Secondary Income', 'Workers’ remittances, grants', 'Unrequited transfers', 'Huge surplus — offsets trade deficit!'],
          ['Capital Account', 'Capital grants, debt forgiveness', 'Non-financial transfers', 'Small relative to CA/FA'],
          ['Financial Account', 'FDI, Portfolio, Loans, Trade Credit', 'Net asset/liability shift', 'Crucial for reserve accumulation'],
          ['Fixed / Pegged Regime', 'Central bank defends par rate', 'Devaluation / Revaluation', 'Requires large FX reserve cushion'],
          ['Floating Regime', 'Market supply & demand', 'Depreciation / Appreciation', 'Shock absorber; higher volatility'],
          ['Crawling Peg', 'Incremental band adjustments', 'Controlled flexibility', 'BD transition step (May 2024 onward)*']
        ]
      }
    ],
    formulas: [
      { name: 'GDP Expenditure Approach', eq: 'GDP = C + I + G + (X − M)', note: 'Exclude intermediate goods, secondhand sales, stocks, and transfer payments.' },
      { name: 'GNP & NNP Identities', eq: 'GNP = GDP + NFIA,   NNP = GNP − Depreciation', note: 'NFIA = Net Factor Income from Abroad.' },
      { name: 'GDP Deflator', eq: 'GDP Deflator = [[Nominal GDP|Real GDP]] × 100', note: 'Equals 100 in the base year.' },
      { name: 'CPI Inflation Rate', eq: 'π = [[CPI_t − CPI_(t−1)|CPI_(t−1)]] × 100%', note: 'Fixed consumer basket; measures household cost of living.' },
      { name: 'Fisher Real Interest Rate', eq: '1 + r = [[1 + i|1 + π]]   ⇒   r ≈ i − π', note: 'Exact form matters when inflation π or rate i is high (> 10%).' },
      { name: 'Keynesian Spending & Tax Multipliers', eq: 'k_G = [[1|1 − MPC]] = [[1|MPS]],   k_T = [[−MPC|MPS]]', note: 'Balanced-budget multiplier: k_G + k_T = 1.' },
      { name: 'Primary Fiscal Deficit', eq: 'Primary Deficit = Fiscal Deficit − Interest Payments', note: 'Shows deficit from *current-year* spending excluding past debt service.' },
      { name: 'BoP Overall Identity', eq: 'CA + KA + FA + E&O + ΔReserves = 0', note: 'With standard sign convention: deficit reduces reserves (drawn down).' },
      { name: 'Purchasing Power Parity (PPP)', eq: 'S_PPP = [[P_dom|P_for]]', note: 'If market rate e < S_PPP (Tk/USD), domestic currency is overvalued.' },
      { name: 'Real Exchange Rate (RER)', eq: 'RER = e × [[P_for|P_dom]]', note: 'e = BDT per USD; higher RER = stronger price competitiveness of exports.' }
    ],
    workedExamples: [
      {
        title: 'Example 7.1: Nominal GDP, Real GDP, Deflator & GNP',
        problem: 'A two-good economy produces only Rice and Garments. **Base Year (Year 0)**: Rice `100 kg @ Tk. 50`, Garments `50 pcs @ Tk. 200`. **Year 1**: Rice `110 kg @ Tk. 60`, Garments `60 pcs @ Tk. 220`. Net Factor Income from Abroad (`NFIA`) in Year 1 = `+Tk. 1,200`. Compute Year 1 **Nominal GDP**, **Real GDP**, **GDP Deflator**, **Real GDP growth**, and **Nominal GNP**.',
        steps: `Step 1 — Base Year (Year 0) Real = Nominal GDP:
GDP_0 = (100 × 50) + (50 × 200) = 5,000 + 10,000 = **Tk. 15,000**.

Step 2 — Year 1 Nominal GDP (Year 1 Prices × Year 1 Quantities):
Nom GDP_1 = (110 × 60) + (60 × 220) = 6,600 + 13,200 = ==Tk. 19,800==.

Step 3 — Year 1 Real GDP (Base Year 0 Prices × Year 1 Quantities):
Real GDP_1 = (110 × 50) + (60 × 200) = 5,500 + 12,000 = ==Tk. 17,500==.

Step 4 — GDP Deflator & Real Growth:
Deflator_1 = [[19,800|17,500]] × 100 ≈ ==113.14== (implied inflation ≈ **13.14%**!).
Real Growth = [[17,500 − 15,000|15,000]] × 100% = [[2,500|15,000]] × 100% ≈ ==16.67%==.

Step 5 — Year 1 Nominal GNP:
GNP_1 = Nom GDP_1 + NFIA = 19,800 + 1,200 = ==Tk. 21,000==.

Answer: Nom GDP = ==Tk. 19,800==; Real GDP = ==Tk. 17,500==; Deflator ≈ ==113.14==; Real Growth ≈ ==16.67%==; Nom GNP = ==Tk. 21,000==.`,
        shortcut: 'Check: Nominal growth = `19,800/15,000 − 1 = 32.0%` ≈ Real growth (`16.67%`) + Deflator inflation (`13.14%`) + cross term (`2.19%`)!'
      },
      {
        title: 'Example 7.2: Weighted CPI Inflation & Exact vs Approx. Fisher Rate',
        problem: 'A consumer basket has weight `60%` Food and `40%` Housing (base index = `100` each). Next year, Food price index rises to `110` and Housing index rises to `102.5`. If a bank FDR pays nominal interest `i = 9.5%`, compute (a) the CPI & inflation rate `π`, (b) approximate real rate, and (c) exact real interest rate.',
        steps: `Step 1 — (a) Weighted CPI & Inflation Rate:
CPI_1 = (0.60 × 110) + (0.40 × 102.5) = 66 + 41 = **107.0**.
Inflation Rate π = [[107.0 − 100.0|100.0]] × 100% = ==7.00%==.

Step 2 — (b) Approximate Fisher Real Rate:
r_approx = i − π = 9.5% − 7.0% = ==2.50%==.

Step 3 — (c) Exact Fisher Real Rate:
1 + r = [[1 + 0.095|1 + 0.070]] = [[1.095|1.070]] ≈ 1.023364
r_exact ≈ ==2.34%==.

Answer: CPI = ==107.0== (π = ==7.00%==); Approx real r = ==2.50%==; Exact real r ≈ ==2.34%==.`,
        shortcut: 'Notice `r_exact` (`2.34%`) is always slightly *lower* than `i − π` (`2.50%`) because inflation erodes the *interest* earned as well as principal!'
      },
      {
        title: 'Example 7.3: Keynesian Multipliers & Balanced-Budget Theorem',
        problem: 'In a simple closed economy with `MPC = 0.75`, compute (a) Spending Multiplier `k_G`, (b) Tax Multiplier `k_T`, (c) total GDP impact of `Tk. 200 cr` **new Govt spending** alone, and (d) net GDP impact if financed simultaneously by a `Tk. 200 cr` **lump-sum tax hike** (balanced budget!).',
        steps: `Given: MPC = 0.75 ⇒ MPS = 1 − 0.75 = 0.25.

Step 1 — (a) & (b) Multipliers:
k_G = [[1|MPS]] = [[1|0.25]] = ==4.0==.
k_T = [[−MPC|MPS]] = [[−0.75|0.25]] = ==−3.0==.

Step 2 — (c) Govt Spending Alone (ΔG = +200 cr):
ΔY = k_G × ΔG = 4 × 200 = ==+Tk. 800 cr==.

Step 3 — (d) Balanced-Budget Change (ΔG = +200 cr AND ΔT = +200 cr):
ΔY = (4 × 200) + (−3 × 200) = 800 − 600 = ==+Tk. 200 cr==!
(Confirms Balanced-Budget Multiplier: \`k_G + k_T = 4 − 3 = 1\`!)

Answer: k_G = ==4.0==; k_T = ==−3.0==; Spending alone = ==+Tk. 800 cr==; Balanced budget = ==+Tk. 200 cr==.`,
        shortcut: 'Regardless of MPC, `k_G + k_T` ALWAYS equals **+1** (for lump-sum taxes) because 100% of `ΔG` enters demand immediately, while households only cut spending by `MPC × ΔT`!'
      },
      {
        title: 'Example 7.4: Complete Balance of Payments (BoP) Ledger',
        problem: 'Country Z reports (USD billions): Merchandise Exports `45`, Merchandise Imports `65`, Net Services `−4`, Net Primary Income `−3`, Secondary Income (Remittances) `+24`, Capital Account `+1`, and Financial Account (FDI + loans) `+2`. Compute (a) Trade Balance, (b) Current Account Balance, and (c) FX Reserve Change. Repeat Reserve Change if Financial Account falls to `−1`.',
        diagram: 'fig-bf-macro-bop',
        steps: `Step 1 — (a) Merchandise Trade Balance:
Trade Balance = X − M = 45 − 65 = ==−USD 20B== (deficit).

Step 2 — (b) Current Account (CA) Balance:
CA = Trade + Services + Primary + Secondary
= (−20) + (−4) + (−3) + 24 = ==−USD 3B== (deficit!).
(Notice remittances of \`+24B\` erase most of the \`−27B\` goods/services/income gap!)

Step 3 — (c) Overall BoP & FX Reserve Change:
Case 1 (FA = +2B): Overall Balance = CA + KA + FA = (−3) + 1 + 2 = ==USD 0B== (reserves unchanged!).
Case 2 (FA = −1B): Overall Balance = (−3) + 1 + (−1) = ==−USD 3B== (**FX Reserves drawn down by USD 3B!**).

Answer: Trade Balance = ==−USD 20B==; CA = ==−USD 3B==; Reserve Change = ==USD 0B== (Case 1) / ==−USD 3B drawdown== (Case 2).`,
        shortcut: 'NEVER put workers’ **remittances** in the Financial Account — they sit in **Current Account → Secondary Income**!'
      },
      {
        title: 'Example 7.5: Purchasing Power Parity (PPP) & Real Exchange Rate (RER)',
        problem: 'A standard basket costs `Tk. 600` in Dhaka and `USD 5.00` in New York. (a) Compute the implied PPP exchange rate (`S_PPP`). (b) If the actual market exchange rate is `Tk. 110/USD`, is the Taka **overvalued or undervalued** relative to PPP, and what is the **Real Exchange Rate (RER)**?',
        steps: `Step 1 — (a) Implied PPP Exchange Rate:
S_PPP = [[P_BD|P_US]] = [[600|5]] = ==Tk. 120/USD==.

Step 2 — (b) Overvaluation Check (Market e = Tk. 110/USD):
At \`e = 110\`, USD 1 buys Tk. 110 (less than the PPP value of Tk. 120!).
So the **Taka is OVERVALUED** by [[120 − 110|110]] ≈ **9.09%** (USD buys fewer goods in Dhaka than New York!).
(Equivalently, USD is ~8.33% cheaper than PPP: \`(110−120)/120 = −8.33%\`.)

Step 3 — Real Exchange Rate (RER):
RER = e × [[P_US|P_BD]] = 110 × [[5|600]] = [[550|600]] ≈ ==0.917==.
Since \`RER < 1.0\`, Dhaka’s basket is relatively *more expensive* in USD terms — reducing export competitiveness!

Answer: S_PPP = ==Tk. 120/USD==; Taka is ==overvalued== vs PPP; RER ≈ ==0.917==.`,
        shortcut: 'Simple Big Mac check: convert Dhaka price to USD at market rate (`600 / 110 = USD 5.45 > USD 5.00`) → Dhaka costs more in USD → **Taka is overvalued!**'
      }
    ],
    setterTraps: [
      'GNP Remittance Trap: **GDP** counts production *within borders*; **GNP** adds *Net Factor Income from Abroad (`NFIA`)*. In BoP, workers’ **remittances** go into **Current Account (Secondary Income)** — NOT Capital/Financial Account!',
      'Transfer Payments Trap: Government pensions, social-safety cash transfers, and buying secondhand cars or stocks are **EXCLUDED** from `GDP` (no *new* final good/service produced!).',
      'Disinflation vs Deflation Trap: Falling from `9%` to `6%` inflation is **Disinflation** (prices still *rise*, just slower!). **Deflation** requires *negative* inflation (`< 0%`).',
      'Devaluation vs Depreciation Trap: **Devaluation** = official policy cut under a **Fixed/Pegged** regime; **Depreciation** = market-driven drop under a **Floating** regime.',
      'Deflator vs CPI Trap: **GDP Deflator** excludes *imports* and uses a *current-output* basket; **CPI** includes *imported consumer goods* and uses a *fixed* base basket.',
      'Balanced-Budget Multiplier Trap: Raising *both* `G` and lump-sum `T` by `Tk. 100 cr` does **NOT** leave GDP unchanged — net impact is **`+Tk. 100 cr`** (`k_G + k_T = 1`)!'
    ],
    uncommonFramework: `1) Anchor the macro identity clearly (Y = C+I+G+(X−M), Fisher r ≈ i−π, BoP CA+KA+FA+ΔR = 0, or RER/PPP)
2) Diagnose whether the shock is Demand-side (AD) vs Supply-side (AS/Cost-Push), Domestic vs External
3) Coordinate Monetary Policy (BB: policy rate, CRR/SLR, liquidity) + Fiscal Policy (GoB: ADP, NBR tax-to-GDP, subsidy targeting) + FX Policy (crawling peg, formal remittances)
4) Note Bangladesh structural context (LDC graduation Nov 2026, RMG concentration, low Tax-to-GDP, import-heavy trade deficit)
5) Cite latest Bangladesh Economic Review / BB Annual Report for dynamic annual indicators`,
    mcqs: [
      {
        q: 'Which of the following transactions IS included in this year’s GDP calculation?',
        options: ['Sale of a 5-year-old used car', 'Government pension payment to a retiree', 'Commission fee earned by a broker selling shares', 'Purchase of flour by a commercial bakery to make bread'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Exclude used goods (A), transfer payments (B), and intermediate goods (D — flour is double-counted inside bread!).\nStep 2: A broker’s **commission** pays for a *current-year service*, so it IS in GDP.\nAnswer: ==Commission fee earned by a broker selling shares==.'
      },
      {
        q: 'What is the exact algebraic link between GNP and GDP?',
        options: ['GNP = GDP − Depreciation', 'GNP = GDP + Net Factor Income from Abroad (NFIA)', 'GNP = GDP − Imports', 'GNP = GDP + Indirect Taxes'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: **GDP** = borders; **GNP** = citizen/resident ownership = `GDP + NFIA`.\nAnswer: ==GNP = GDP + Net Factor Income from Abroad (NFIA)==.'
      },
      {
        q: 'An economy records Nominal GDP = Tk. 240 billion and Real GDP = Tk. 200 billion. What is its GDP Deflator?',
        options: ['83.3', '100', '120', '140'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: GDP Deflator = [[Nominal GDP|Real GDP]] × 100 = [[240|200]] × 100 = ==120==.\nAnswer: ==120==.'
      },
      {
        q: 'Which statement accurately distinguishes the CPI from the GDP Deflator?',
        options: ['CPI excludes imports; Deflator includes imports', 'CPI uses a fixed household basket including imports; Deflator covers domestic output only', 'CPI covers only machinery; Deflator covers food only', 'They are mathematically identical in every country'],
        ans: 1,
        tag: 'BIBM / BB AD',
        examTag: 'BIBM / BB AD',
        exp: 'Step 1: **CPI** = fixed consumer basket (includes *imported* consumer goods); **GDP Deflator** = changing basket of *domestically produced* goods only.\nAnswer: ==CPI uses a fixed household basket including imports; Deflator covers domestic output only==.'
      },
      {
        q: 'When annual inflation drops from 10.5% to 7.2%, economists describe this phase as:',
        options: ['Deflation', 'Disinflation', 'Stagflation', 'Hyperinflation'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: Prices are *still rising* (`+7.2%`), just at a slower pace — that is **Disinflation** (not negative Deflation!).\nAnswer: ==Disinflation==.'
      },
      {
        q: 'Which combination defines "Stagflation"?',
        options: ['High growth + low inflation + low unemployment', 'Negative inflation + booming jobs', 'Stagnant/falling growth + high inflation + rising unemployment', 'Fixed exchange rate + zero trade'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: **Stagflation** = *stagnation + inflation* (high CPI + weak GDP + rising unemployment), classically triggered by a **cost-push supply shock**.\nAnswer: ==Stagnant/falling growth + high inflation + rising unemployment==.'
      },
      {
        q: 'The short-run Phillips Curve depicts which relationship?',
        options: ['Positive link between GDP and imports', 'Inverse trade-off between inflation and unemployment', 'Inverse link between taxes and exports', 'Vertical line linking money supply and real GDP'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Short-run **Phillips Curve** slopes downward — lower unemployment trades off against higher inflation (long-run curve is **vertical** at NAIRU).\nAnswer: ==Inverse trade-off between inflation and unemployment==.'
      },
      {
        q: 'A savings deposit pays a nominal interest rate of 8.5% while annual CPI inflation is 10.0%. Using the approximate Fisher Equation, what is the real interest rate?',
        options: ['+1.5%', '−1.5%', '+18.5%', '0.0%'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Fisher approx: r ≈ i − π = 8.5% − 10.0% = ==−1.5%== (purchasing power shrinks!).\nAnswer: ==−1.5%==.'
      },
      {
        q: 'Which type of unemployment arises when workers lose jobs due to automation or skills mismatch with new industries?',
        options: ['Frictional', 'Seasonal', 'Structural', 'Cyclical'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Skill/tech/geographic mismatch causes **Structural unemployment**; recessions cause *Cyclical*; job transitions cause *Frictional*.\nAnswer: ==Structural==.'
      },
      {
        q: 'If the Marginal Propensity to Consume (MPC) is 0.80, what is the Keynesian Government Spending Multiplier (k_G)?',
        options: ['1.25', '4.0', '5.0', '8.0'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: MPS = 1 − MPC = 1 − 0.80 = 0.20.\nStep 2: k_G = [[1|MPS]] = [[1|0.20]] = ==5.0==.\nAnswer: ==5.0==.'
      },
      {
        q: 'In the Balanced-Budget Multiplier theorem, increasing both government spending and lump-sum taxes by Tk. 150 cr changes equilibrium GDP by:',
        options: ['Tk. 0 cr', '+Tk. 150 cr', '−Tk. 150 cr', '+Tk. 300 cr'],
        ans: 1,
        tag: 'BIBM / BB AD',
        examTag: 'BIBM / BB AD',
        exp: 'Step 1: `k_G + k_T = 1` always! So ΔY = 1 × 150 = ==+Tk. 150 cr==.\nAnswer: ==+Tk. 150 cr==.'
      },
      {
        q: 'Heavy government borrowing from domestic commercial banks that pushes up interest rates and reduces private investment is called:',
        options: ['Liquidity Trap', 'Crowding-Out Effect', 'Laffer Curve Effect', 'Ricardian Equivalence'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Deficit financing competes with private borrowers for loanable funds → rates rise → private investment shrinks (**Crowding-Out Effect**).\nAnswer: ==Crowding-Out Effect==.'
      },
      {
        q: 'Primary Fiscal Deficit equals Total Fiscal Deficit minus which item?',
        options: ['ADP Development Spending', 'Interest Payments on past debt', 'Foreign Grants', 'VAT Revenue'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: **Primary Deficit** = Total Fiscal Deficit − **Interest Payments**.\nAnswer: ==Interest Payments on past debt==.'
      },
      {
        q: 'Under the IMF BPM6 Balance of Payments framework, workers’ remittances from abroad are recorded in the:',
        options: ['Financial Account (Other Investment)', 'Capital Account', 'Current Account (Secondary Income)', 'Trade Balance (Goods)'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Under BPM6, unrequited private transfers (**workers’ remittances**) sit in **Current Account → Secondary Income**.\nAnswer: ==Current Account (Secondary Income)==.'
      },
      {
        q: 'Country X has Merchandise Exports = USD 40B, Imports = USD 58B, Net Services = −USD 3B, Net Primary Income = −USD 2B, and Remittances = +USD 20B. What is its Current Account Balance?',
        options: ['−USD 18B', '−USD 3B', '+USD 2B', '−USD 23B'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: Trade Balance = 40 − 58 = −18B.\nStep 2: CA = −18 − 3 − 2 + 20 = ==−USD 3B==.\nAnswer: ==−USD 3B==.'
      },
      {
        q: 'A deliberate official reduction in the value of a domestic currency by the central bank under a FIXED/PEGGED exchange-rate regime is called:',
        options: ['Depreciation', 'Devaluation', 'Disinflation', 'Appreciation'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: Policy action under Fixed/Pegged = **Devaluation**; market-driven drop under Floating = *Depreciation*.\nAnswer: ==Devaluation==.'
      },
      {
        q: 'According to the Marshall-Lerner Condition, currency depreciation improves a country’s trade balance in the long run when:',
        options: ['∣E_X∣ + ∣E_M∣ < 1', '∣E_X∣ + ∣E_M∣ > 1', 'Exports exceed imports initially', 'Central bank doubles tariffs'],
        ans: 1,
        tag: 'BIBM / BB AD',
        examTag: 'BIBM / BB AD',
        exp: 'Step 1: **Marshall-Lerner** requires sum of absolute price elasticities of exports + imports to exceed 1 (**∣E_X∣ + ∣E_M∣ > 1**).\nAnswer: ==∣E_X∣ + ∣E_M∣ > 1==.'
      },
      {
        q: 'If a Big Mac costs Tk. 480 in Dhaka and USD 4.00 in New York, what is the implied Purchasing Power Parity (PPP) exchange rate?',
        options: ['Tk. 100/USD', 'Tk. 115/USD', 'Tk. 120/USD', 'Tk. 125/USD'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Step 1: S_PPP = [[P_BD|P_US]] = [[480|4]] = ==Tk. 120/USD==.\nAnswer: ==Tk. 120/USD==.'
      },
      {
        q: 'How many of the UN CDP’s three LDC graduation criteria did Bangladesh meet to qualify for scheduled graduation?',
        options: ['1 of 3', '2 of 3', 'All 3 (GNI per capita, HAI, EVI)', 'None (special exception)'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Step 1: UN CDP evaluates **GNI per capita**, **HAI** (Human Assets Index), and **EVI** (Economic & Environmental Vulnerability Index). Normally 2 of 3 suffice — **Bangladesh passed all 3!**\nAnswer: ==All 3 (GNI per capita, HAI, EVI)==.'
      },
      {
        q: 'The curve showing the relationship between tax rates and total government tax revenue—warning that excessively high rates can reduce collections—is the:',
        options: ['Phillips Curve', 'Lorenz Curve', 'Laffer Curve', 'J-Curve'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Step 1: **Laffer Curve** links tax rate to tax revenue (inverted U); Phillips = inflation vs unemp; Lorenz = inequality; J-Curve = trade balance after depreciation.\nAnswer: ==Laffer Curve==.'
      }
    ],
    written: [
      {
        q: 'Focus Writing: Analyze Bangladesh’s macroeconomic balancing challenge — simultaneously taming elevated inflation, rebuilding FX reserves, and sustaining GDP growth. Propose a coordinated Monetary, Fiscal, and Exchange-Rate policy package.',
        marks: 15,
        diagram: 'fig-bf-macro-bop',
        framework: '1) Define the 3-way policy trilemma/trade-off → 2) Monetary side (BB rate corridor, liquidity discipline) → 3) Fiscal side (NBR Tax-to-GDP, subsidy rationalization, curb crowding-out) → 4) External/FX side (crawling peg flexibility, formal remittance incentives, export diversification)',
        modelAnswer: `Introduction:
Controlling persistent **cost-push & demand-side inflation** while restoring **BPM6 foreign-exchange reserves** without triggering a sharp recession represents the central macroeconomic balancing act for Bangladesh’s policymakers. Tightening too aggressively slows jobs and investment; loosening too early reignites inflation and currency pressure.

Step 1 — Monetary Policy Pillar (Bangladesh Bank):
• Maintain **positive real policy rates** (Fisher link: \`r ≈ i − π\`) via the Interest Rate Corridor (**IRC**) so savers prefer BDT deposits over hoarding FX or commodities.
• Halt inflationary **high-powered money printing** (direct government devolvement onto central bank balance sheet).
• Restore banking governance and resolve NPLs so monetary transmission channels work efficiently.

Step 2 — Fiscal Policy Pillar (Government / NBR):
• Raise the historically low **Tax-to-GDP ratio** through automated VAT/income-tax compliance, broadening the direct-tax net, and curbing discretionary exemptions.
• Prioritize high-return **ADP projects** over unproductive outlays and shift untargeted subsidies to digital, targeted social safety nets for low-income households hit by food inflation.
• Lower bank-financed fiscal deficits to ease the **Crowding-Out Effect** on productive private SMEs.

Step 3 — External & Exchange-Rate Pillar:
• Transition orderly from rigid pegs toward a flexible, market-clearing exchange rate (building on the **crawling peg** band) to reduce overvaluation (\`RER\` realism) and boost exports.
• Curb illegal *hundi* channels via frictionless digital remittance rails, competitive official FX rates, and diaspora bond incentives.
• Promote FDI and non-RMG exports to diversify Current Account earnings ahead of **LDC graduation**.

Conclusion:
Price stability and FX reserve restoration are prerequisites—not obstacles—for durable, inclusive growth.`
      },
      {
        q: 'Quantitative Macro & BoP Problem (Illustrative, USD billions): A country records Household Consumption `C = 180`, Gross Private Investment `I = 55`, Govt Purchases `G = 45` (plus Transfer Payments `12` excluded from G), Merchandise Exports `X = 50`, Merchandise Imports `M = 70`, Net Services `−4`, Net Primary Income `−3`, Remittances (Secondary Income) `+25`, Capital Account `+1`, and Financial Account `+3`. Separately, Real GDP = `220` and NFIA = `+18`. Compute: (a) Nominal GDP, (b) Nominal GNP, (c) GDP Deflator, (d) Trade Balance, (e) Current Account Balance, and (f) Overall BoP Reserve Change.',
        marks: 15,
        framework: '1) Exclude transfer payments from GDP → 2) Compute Nom GDP, GNP & Deflator → 3) Compute Trade Balance, CA (include Remittances!) & Overall Reserve Change',
        modelAnswer: `Step 1 — (a) Nominal GDP (Exclude Transfer Payments of 12!):
GDP = C + I + G + (X − M)
= 180 + 55 + 45 + (50 − 70) = 280 − 20 = ==USD 260B==.

Step 2 — (b) Nominal GNP:
GNP = GDP + NFIA = 260 + 18 = ==USD 278B==.

Step 3 — (c) GDP Deflator (Real GDP = 220B):
Deflator = [[260|220]] × 100 ≈ ==118.18== (implies ~18.18% cumulative price rise vs base year!).

Step 4 — (d) Merchandise Trade Balance:
Trade Balance = X − M = 50 − 70 = ==−USD 20B== (deficit).

Step 5 — (e) Current Account (CA) Balance:
CA = Trade + Services + Primary + Secondary (Remittances)
= (−20) + (−4) + (−3) + 25 = ==−USD 2B== (narrow deficit!).

Step 6 — (f) Overall BoP Reserve Change:
ΔReserves = CA + KA + FA = (−2) + 1 + 3 = ==+USD 2B surplus (Reserves rise by USD 2B!)==.

Answer: Nom GDP = ==USD 260B==; GNP = ==USD 278B==; Deflator ≈ ==118.18==; Trade Bal = ==−USD 20B==; CA = ==−USD 2B==; Reserve Change = ==+USD 2B==.`
      },
      {
        q: 'Policy Note: Explain Bangladesh’s LDC Graduation criteria, the key post-graduation challenges (DFQF/EBA tariff cliff, TRIPS pharma patent rules, and concessional aid), and 4 strategic responses to sustain export competitiveness.',
        marks: 10,
        framework: '1) Name 3 UN CDP criteria (all 3 met!) & Nov 2026 scheduled date → 2) Explain 3 key post-graduation shocks → 3) 4 concrete diversification & competitiveness strategies',
        modelAnswer: `Step 1 — UN CDP Graduation Milestone:
Bangladesh qualified across **all three** UN Committee for Development Policy (**CDP**) criteria — **GNI per capita**, **Human Assets Index (HAI)**, and **Economic & Environmental Vulnerability Index (EVI)** (normally 2 of 3 suffice) — ahead of scheduled graduation on **24 November 2026** *(check latest official transition updates)*.

Step 2 — Three Core Post-Graduation Challenges:
1. **Tariff Cliff (Loss of DFQF / EBA)**: Duty-Free Quota-Free access to the EU and major markets transitions out after grace periods, exposing RMG exports (over \`80%\` of export basket) to MFN duties (~9%–12% unless **GSP+** or FTAs/CEPAs are negotiated).
2. **TRIPS Pharmaceutical Patent Compliance**: LDC flexibility allowing generic production of patented medicines expires — pushing domestic pharma firms to invest heavily in **API (Active Pharmaceutical Ingredient)** production and R&D compliance.
3. **Harder External Financing Terms**: Ultra-concessional ODA loans gradually tighten toward blended/commercial borrowing, demanding higher debt-service discipline and stronger sovereign credit ratings.

Step 3 — Four Strategic Responses:
• **Trade Diplomacy**: Secure **GSP+** (labor, environmental, governance compliance) plus bilateral **FTAs/CEPAs** with key Asian and European partners.
• **Export Diversification**: Scale IT/software services, leather/footwear, light engineering, agro-processing, and high-value technical textiles.
• **Logistics & Energy Efficiency**: Upgrade deep-sea port turnaround, customs digitization, and uninterrupted industrial power to lower cost-per-unit.
• **Domestic Revenue & Skill Upgrading**: Raise NBR Tax-to-GDP ratio and align TVET/STEM training with higher-value manufacturing.`
      },
      {
        q: 'Contrast Demand-Pull vs Cost-Push Inflation and explain why Cost-Push Stagflation creates a dilemma for central banks. Also compare Monetary Policy vs Fiscal Policy effectiveness—explaining the Crowding-Out Effect.',
        marks: 10,
        framework: '1) Contrast Demand-Pull (AD right) vs Cost-Push (AS left) → 2) Explain Stagflation policy dilemma → 3) Contrast Monetary vs Fiscal policy speed/channels + Crowding-Out',
        modelAnswer: `Step 1 — Demand-Pull vs Cost-Push Inflation:
• **Demand-Pull**: Aggregate Demand shifts right faster than productive capacity ("too much money chasing too few goods"). Output **rises** alongside prices. Cure: tighten money/raise rates (\`i ↑\`) or cut fiscal spending (\`G ↓\`).
• **Cost-Push**: Aggregate Supply shifts left due to oil/fuel spikes, currency depreciation raising import costs, or supply disruptions. Output **falls** while prices **rise** (**Stagflation**!).

Step 2 — The Stagflation Dilemma:
On the short-run **Phillips Curve**, policy faces a painful bind: raising interest rates tames inflation *but deepens unemployment/slowdown*; cutting rates boosts jobs *but worsens inflation*! Only **supply-side reforms** (energy efficiency, competition, logistics, targeted subsidies) shift AS back right sustainably.

Step 3 — Monetary vs Fiscal Policy & Crowding-Out:
• **Monetary Policy (Central Bank)**: Faster *decision & implementation* via policy rate (\`IRC\`), CRR/SLR, and OMO; hits interest-sensitive sectors quickly, though weaker inside liquidity traps or high-NPL banking systems.
• **Fiscal Policy (Government)**: Slower legislative lag, yet **directly** injects demand via ADP infrastructure and targeted transfers (multiplier \`k_G = 1/MPS\`).
• **Crowding-Out Risk**: When deficits are funded via heavy domestic bank borrowing, interest rates climb and **crowd out private-sector investment**, shrinking fiscal policy’s net multiplier!`
      }
    ]
  }
];

module.exports = CHAPTERS_5_TO_7;
