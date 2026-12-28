// Bank & IBA Book 3 of 3 (25th & FINAL Book on অধ্যবসায়!): Banking & Financial Knowledge (Strictly English Medium)
// Part 1 (Chapters 1–4 | Bangladesh Bank AD/AP, Combined Bank SO/Officer, Private Bank MTO, BIBM)
// Reference: BB Order 1972 (P.O. 127), Bank Company Act 1991 (Amended 2023), Finance Company Act 2023, NI Act 1881, UCP 600, Incoterms 2020

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: Bangladesh Financial System, Central Banking & Bank Company Act
  // =========================================================================
  {
    id: 'bf-ch1-central-banking-bb',
    title: 'Chapter 1: Bangladesh Financial System, Central Banking, BB Order 1972 & Bank Company Act',
    textbook: 'Bangladesh Bank Order 1972 (P.O. 127) • Bank Company Act 1991 (2023 Amend.) • Mishkin • BIBM',
    basicsBn: 'Bangladesh Bank AD/AP, Combined Bank SO এবং Private Bank MTO পরীক্ষায় প্রথম ভিত্তি-অধ্যায় থেকেই ১০–১৫% প্রশ্ন আসে। এই অধ্যায়ে বাংলাদেশের Financial System-এর ৪টি প্রধান নিয়ন্ত্রক সংস্থা (BB, BSEC, IDRA, MRA), Scheduled বনাম Non-Scheduled Bank, Finance Company Act 2023 (পূর্বের Financial Institutions Act 1993 বাতিল করে), Bangladesh Bank Order 1972 (P.O. 127), কেন্দ্রীয় ব্যাংকের মূল কার্যাবলি (Note Issue, Lender of Last Resort, Banker to Government, FX Reserves), Bank Company Act 1991-এর ২০২৩ সালের সংশোধনী (পরিচালক মেয়াদ ১২ বছর, এক পরিবারের সর্বোচ্চ ৩ জন, Willful Defaulter বিধান) এবং Financial Inclusion (MFS, Agent Banking, RTGS, BEFTN, NPSB) সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে। মনে রাখবেন: ব্যাংক সংখ্যা ও নীতি-সুদহার সময়ে সময়ে BB-র নতুন সার্কুলার/MPS অনুযায়ী হালনাগাদ হয়।',
    sections: [
      {
        heading: 'Architecture of the Bangladesh Financial System & 4 Core Regulators',
        body: 'The financial system of Bangladesh channels funds from **surplus units** (household savers, corporations, expatriates) to **deficit units** (investors, SMEs, government) through two complementary channels: the **indirect (bank-based) finance** route and the **direct (capital-market) finance** route. Statutory oversight is divided across **four apex regulators** plus specialized supporting bodies.',
        diagram: 'fig-bf-financial-sys',
        bullets: [
          'Bangladesh Bank (BB) — Money Market & Banking Regulator: Established under **Bangladesh Bank Order 1972 (P.O. 127)** to regulate all scheduled banks, non-scheduled banks, finance companies (NBFIs), Mobile Financial Services (MFS), Payment System Operators (PSOs), Payment Service Providers (PSPs), and the foreign exchange market.',
          'BSEC — Capital Market Regulator: The **Bangladesh Securities and Exchange Commission** (established 1993 under the Securities and Exchange Commission Act 1993) regulates **DSE**, **CSE**, **CDBL** (Central Depository Bangladesh Limited), brokerage houses, merchant banks, mutual funds, and corporate bond/equity issuances.',
          'IDRA — Insurance Regulator: The **Insurance Development and Regulatory Authority** (formed under the **IDRA Act 2010**, replacing the former Department of Insurance) supervises all life and non-life (general) insurance companies in Bangladesh.',
          'MRA — Microfinance Regulator: The **Microcredit Regulatory Authority** (created under the **MRA Act 2006**) licenses and supervises NGO-MFIs operating microcredit programs nationwide. *Exam trap:* **Grameen Bank** operates under its own statute (Grameen Bank Act 2013), not as an MRA-licensed NGO-MFI.',
          'Bangladesh Financial Intelligence Unit (BFIU): Operates inside Bangladesh Bank under the **Money Laundering Prevention Act 2012** (amended 2015) and **Anti-Terrorism Act 2009** as the central agency receiving STRs (Suspicious Transaction Reports) and CTRs (Cash Transaction Reports).',
          'Supporting Market Institutions: **RJSC** (Registrar of Joint Stock Companies and Firms) handles company incorporation and charges; **ICAB/FRC** (Financial Reporting Council under Financial Reporting Act 2015) oversees audit and accounting standards; **BB Credit Information Bureau (CIB)** tracks borrower credit histories across lenders.'
        ]
      },
      {
        heading: 'Scheduled vs Non-Scheduled Banks & Finance Companies (NBFIs)',
        body: 'Under the **Bangladesh Bank Order 1972** and **Bank Company Act 1991**, banks are legally bifurcated into **Scheduled Banks** (listed in the Second Schedule of P.O. 127) and **Non-Scheduled Banks**. Non-Bank Financial Institutions (NBFIs) are now legally designated as **Finance Companies** under the **Finance Company Act 2023**.',
        bullets: [
          'Scheduled Banks (Full-Fledged Commercial Mandate): Authorized to accept demand and time deposits, issue cheque books, participate in BB clearing/RTGS, and conduct foreign exchange business (if holding an AD licence). Canonical structure includes **SOCBs** (State-Owned Commercial Banks, e.g., Sonali, Janata, Agrani, Rupali, BASIC, BDBL), **SBs** (Specialized Development Banks: BKB, RAKUB, Probashi Kollyan Bank), **PCBs** (Conventional + Shariah-based Islamic Private Commercial Banks — largest segment), and **FCBs** (Foreign Commercial Banks). *Timeliness note:* Check BB website for the exact live count after recent mergers/approvals.',
          'Non-Scheduled Banks (Special-Purpose Mandate): Established under separate Acts for narrow socio-economic objectives (e.g., **Ansar VDP Unnayan Bank**, **Karmasangsthan Bank**, **Grameen Bank**, **Jubilee Bank**, **Palli Sanchay Bank**). They cannot perform all general commercial banking functions or join routine clearing on the same basis as scheduled banks.',
          'Finance Companies / NBFIs (Finance Company Act 2023): Repealed the earlier **Financial Institutions Act 1993**. Regulated by BB’s Department of Financial Institutions and Markets (**DFIM**). Focus on leasing, housing finance, factoring, venture capital, merchant banking, and long-term industrial credit.',
          'Core Statutory Difference — Banks vs Finance Companies: Finance Companies **CANNOT** accept demand deposits payable by cheque, **CANNOT** issue cheque books, and **CANNOT** directly open conventional international trade LCs or hold foreign exchange AD licences on the same footing as banks (they rely on term deposits and wholesale funding).',
          'Islamic vs Conventional PCBs: Conventional PCBs operate on **interest (Riba)** as debtor–creditor intermediaries, whereas Islamic PCBs operate under **Shariah profit-and-loss sharing (PLS)**, trade-based mark-up (**Murabaha / Bai-Muajjal**), leasing (**Ijara**), and partnership (**Musharaka / Mudaraba**) contracts.',
          'Cooperative & Rural Credit Entities: Credit unions and cooperative societies registered under the Cooperative Societies Act fall outside the scheduled bank umbrella; BB strictly warns against unauthorized deposit-taking by unregulated entities.'
        ]
      },
      {
        heading: 'Bangladesh Bank Order 1972 (P.O. 127) & Central Bank Governance',
        body: 'Bangladesh Bank was formally created by **President’s Order No. 127 of 1972**, promulgated on **31 October 1972** with retrospective legal effect from **16 December 1971** (the "appointed day"). It took over the former Dhaka office assets and liabilities of the State Bank of Pakistan.',
        bullets: [
          'Statutory Preamble & Mandate (BB Order 1972): Regulate the issue of currency and keeping of reserves; manage the monetary and credit system to stabilize **monetary value** (inflation control); preserve par value of the **Taka**; promote high output, employment, and real income growth consistent with national policy.',
          'Board of Directors Composition: The Governor serves as **ex-officio Chairman**, supported by Deputy Governor(s), senior government secretaries (Finance, Economic Relations/related ministries as designated), and eminent economists/bankers/industry experts appointed by the Government (9-member board structure under the Order as amended).',
          'Governor Appointment & Autonomy: Appointed by the Government of Bangladesh under Article 10 of P.O. 127. Key amendment history (Bangladesh Bank (Amendment) Act 2003) strengthened operational autonomy for monetary policy formulation via the **Monetary Policy Committee (MPC)** and formal coordination with the Ministry of Finance.',
          'Authorized & Paid-Up Capital: Historically established as a wholly **state-owned** central bank (not privately listed). Profits after statutory allocations, reserves, and expenses are transferred to the Government consolidated fund as **non-tax revenue**.',
          'Regulatory vs Developmental Role: Beyond textbook stabilization, BB performs strong **developmental central banking** in a developing economy — running SME/green-finance refinance schemes, agricultural credit targets, credit guarantee schemes (CGS), and financial literacy drives.',
          'Statutory Power Over Scheduled Banks: Under P.O. 127 (especially **Article 36–37**) and the Bank Company Act 1991, BB can schedule or deschedule banks, fix **CRR** and **SLR**, conduct on-site/off-site inspections, appoint observers, remove directors/CEOs for misconduct, and trigger bank amalgamation.'
        ]
      },
      {
        heading: 'Core Central Banking Functions: Note Issue, LoLR, Banker to Govt & FX',
        body: 'Every central bank performs a distinct set of non-profit public-interest functions that commercial banks **cannot** perform. Exam questions frequently test the exact division of note-issue authority between **BB** and the **Ministry of Finance**.',
        bullets: [
          'Monopoly of Note Issue (Minimum Reserve / Proportional Backing): BB holds the **exclusive legal right** to issue bank notes of **Tk. 10, Tk. 20, Tk. 50, Tk. 100, Tk. 200, Tk. 500, and Tk. 1,000** (signed by the **Governor**). **Government Notes & Coins** (**Tk. 1, Tk. 2, and Tk. 5** notes/coins) are issued by the **Ministry of Finance** (signed by the **Finance Secretary**) and placed into circulation via BB. Every BB note must be backed in the **Issue Department** by approved assets: gold coin/bullion, silver bullion, SDRs, approved foreign exchange, and Government securities.',
          'Lender of Last Resort (LoLR — Bagehot’s Rule): When a **solvent but temporarily illiquid** scheduled bank faces sudden deposit withdrawals and cannot borrow in the interbank call money market, BB supplies emergency liquidity against eligible collateral (historically lending **freely, against good collateral, at a penalty rate** to curb moral hazard). *Distinction:* Central banks should **not** blindly bail out fundamentally **insolvent** banks without restructuring.',
          'Banker, Agent & Fiscal Advisor to the Government: BB maintains the **Government’s Treasury Single Account (TSA)**, receives taxes/revenues, pays public expenditures, manages public debt via primary auctions of **T-Bills (91/182/364 days)** and **BGTBs (2/5/10/15/20 years)**, and provides short-term **Ways and Means Advances (WMA)** to bridge seasonal cash mismatches.',
          'Banker to Banks & Clearinghouse: Holds commercial banks’ statutory **CRR** balances, provides emergency repo/SLF liquidity, and operates national clearing & settlement systems (**BACPS, BEFTN, RTGS, NPSB**).',
          'Custodian of Foreign Exchange Reserves: Manages Bangladesh’s official gross and net (**BPM6-compliant**) FX reserves in USD, EUR, GBP, JPY, CNY, gold, and SDRs; regulates cross-border remittances and trade payments under the **Foreign Exchange Regulation Act (FERA) 1947**.',
          'Supervisory & Financial Stability Role: Conducts risk-based supervision (RBS), **CAMELS** rating, **stress testing**, publishes the annual **Financial Stability Report (FSR)**, and administers the **Deposit Insurance Trust Fund (DITF)** under the Bank Deposit Insurance Act 2000.'
        ]
      },
      {
        heading: 'Bank Company Act 1991 & Key 2023 Amendments',
        body: 'The **Bank Company Act 1991** (Act No. 14 of 1991) is the primary statute governing incorporation, licensing, corporate governance, capital, reserves, loans, and resolution of banks operating in Bangladesh. Major reforms were enacted through the **Bank Company (Amendment) Act 2023**.',
        bullets: [
          'Family Director Cap Reduced (2023 Amend.): Reduced the maximum number of directors from a **single family** sitting simultaneously on a private bank’s board from **4** (set in 2018) down to **3 members**.',
          'Director Consecutive Tenure Extended (2023 Amend.): Under amended **Section 15AA**, maximum continuous tenure of a bank director was extended from **9 years** (2018 rule; earlier 6 years) to **12 consecutive years**, followed by a mandatory **3-year cooling-off period** before returning.',
          'Willful Defaulter Regime (Sections 5 & 27Kha, 2023 Amend.): Formally defines a **willful defaulter** as a borrower who fails to repay **despite financial capacity**, obtains loans via **fraud/forgery**, or **diverts funds** from the sanctioned purpose. Banks must identify and report willful defaulters to BB (with a 30-day appeal window); non-reporting banks face fines of **Tk. 50 lakh to Tk. 1 crore**.',
          'Penalties on Willful Defaulters: Barred from becoming a **director** of any bank/FI (**plus 5 years** even after removal from the list!), restricted from foreign travel, new trade licenses, RJSC company registration, and stock-market listing.',
          'Statutory Reserve Transfer (Section 24): Every bank incorporated in Bangladesh must transfer **not less than 20% of annual net profit** (before declaring dividend) to its **Statutory Reserve Fund** until the reserve equals its **paid-up capital**.',
          'Minimum Capital, Insider Lending & Amalgamation: Section 13 mandates minimum paid-up capital/reserve thresholds as prescribed by BB; Section 26B sets **single-borrower exposure limits** (revised by BB BRPD circulars); Section 27 restricts insider/director-linked loans without full collateral and board disclosure; Section 49/77 grants BB explicit authority to arrange **restructuring, mergers, or amalgamation** of weak banks.'
        ]
      },
      {
        heading: 'Financial Inclusion, Agent Banking, MFS & Payment Infrastructure',
        body: 'Bangladesh is a global benchmark in digital financial inclusion driven by **BB’s Payment Systems Department (PSD)** and financial inclusion regulations. High-yield Bank SO and BB AD exams routinely test payment-rail acronyms, transaction limits, and **No-Frill Accounts (NFAs)**.',
        bullets: [
          'BACPS (Bangladesh Automated Cheque Processing System): Launched in **2010**; replaced physical paper cheque movement with **Cheque Imaging & Truncation (CIT)**, slashing clearing time from days to **same-day / next-day (T+0 / T+1)**.',
          'BEFTN (Bangladesh Electronic Funds Transfer Network): Launched in **2011**; batch-based (non-instant, T+0/T+1) credit/debit network for salaries, pensions, utility bills, dividends, and bulk disbursements.',
          'RTGS (Real-Time Gross Settlement): Launched in **2015**; **instant, transaction-by-transaction, irrevocable** settlement for **high-value** interbank and customer transfers (minimum threshold e.g., Tk. 1,00,000 for local currency customer transfers, subject to BB circular updates) plus multi-currency FX settlements.',
          'NPSB (National Payment Switch Bangladesh): Launched in **2012**; interoperable retail switch linking ATMs, POS terminals, and Internet Banking Fund Transfers (**IBFT**) across banks in real time.',
          'MFS & Agent Banking: **MFS** (first launched 2011; bank-led model — e.g., bKash, Rocket, Nagad* postal linkage, Upay) connects millions of unbanked citizens; **Agent Banking** (guidelines issued 2013) enables scheduled banks to deliver cash-in/out, remittance, and small-loan services via biometric **third-party agents** at rural outlets.',
          'No-Frill Accounts (NFAs) & Bangla QR: **Tk. 10 / Tk. 50 / Tk. 100** accounts for farmers, RMG workers, social-safety-net beneficiaries, and school students require **zero minimum balance** and zero maintenance fees; **Bangla QR** unifies merchant QR payments and **IDTP (Binimoy)** aims for cross-platform wallet/bank interoperability.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: Core Financial Regulators & Key Statutory Bodies of Bangladesh',
        headers: ['Institution', 'Enabling Law / Year', 'Core Sector Supervised', 'Key Market Entities / Instruments'],
        rows: [
          ['Bangladesh Bank (BB)', 'BB Order 1972 (P.O. 127)', 'Banking, Money Market & FX', 'Scheduled/Non-Scheduled Banks, Finance Cos., MFS, PSO/PSP'],
          ['BSEC', 'SEC Act 1993', 'Capital / Securities Market', 'DSE, CSE, CDBL, Mutual Funds, Merchant Banks, Brokers'],
          ['IDRA', 'IDRA Act 2010', 'Insurance Sector', 'Life & Non-Life Insurance Companies, Takaful Operators'],
          ['MRA', 'MRA Act 2006', 'NGO Microfinance Sector', 'Licensed NGO-MFIs (excludes Grameen Bank)'],
          ['BFIU', 'MLPA 2012 (Amend. 2015)', 'AML / CFT Intelligence', 'STRs, CTRs, Sanctions Screening across all reporting orgs'],
          ['FRC', 'Financial Reporting Act 2015', 'Audit & Accounting Quality', 'Public Interest Entities (PIEs), IFRS/IAS Compliance'],
          ['RJSC', 'Companies Act 1994', 'Corporate Registration', 'Limited Companies, Partnerships, Charge Registration'],
          ['CIB (under BB)', 'BB Order 1972 (Art. 43)', 'Credit History Database', 'Borrower Exposure, NPL/Default Status, Willful Defaulters']
        ]
      },
      {
        title: 'Table 1.2: Classification of Banks & Financial Institutions in Bangladesh',
        headers: ['Category', 'Ownership / Legal Basis', 'Can Issue Cheques?', 'Primary Mandate / Examples'],
        rows: [
          ['SOCBs', 'State-owned (Companies Act)', 'Yes (Demand Dep.)', 'Full commercial banking (Sonali, Janata, Agrani, Rupali, BASIC, BDBL)'],
          ['SBs / SDBs', 'State-owned (Special Acts)', 'Yes (Scheduled)', 'Agriculture & targeted sectors (BKB, RAKUB, Probashi Kollyan Bank)'],
          ['Conventional PCBs', 'Private domestic (BCA 1991)', 'Yes (Demand Dep.)', 'Interest-based commercial, retail, SME & corporate banking'],
          ['Islamic PCBs', 'Private domestic (Shariah)', 'Yes (Demand Dep.)', 'PLS / trade mark-up banking (Islami Bank BD, Al-Arafah, Shahjalal, etc.)'],
          ['FCBs', 'Incorporated abroad', 'Yes (Demand Dep.)', 'Branch operations of global banks (SCB, HSBC, Citibank NA, etc.)'],
          ['Non-Scheduled Banks', 'Separate Special Acts', 'Restricted / No full', 'Narrow mandate (Ansar VDP, Karmasangsthan, Grameen, Palli Sanchay)'],
          ['Finance Cos. (NBFIs)', 'Finance Company Act 2023', 'No (Term Dep. only)', 'Leasing, housing, factoring, term finance (IDLC, IPDC, DBH, etc.)'],
          ['NGO-MFIs', 'MRA Act 2006', 'No', 'Collateral-free microcredit & micro-savings (BRAC, ASA, TMSS)'],
          ['MFS Providers', 'Bank-led (PSD Guidelines)', 'No (e-Wallet)', 'Mobile payments, P2P, remittance & utility bills (bKash, Rocket, Upay)']
        ]
      },
      {
        title: 'Table 1.3: Bank Company Act 1991 — Key Provisions & 2023 Amendment Changes',
        headers: ['Governance / Legal Area', 'Prior Rule (2018 Amend.)', 'Bank Company (Amend.) Act 2023', 'Exam / Compliance Impact'],
        rows: [
          ['Family Directors Cap', 'Up to 4 members per family', 'Max 3 members per family', 'Tightens single-family board dominance'],
          ['Director Max Tenure', '9 consecutive years', '12 consecutive years', 'Section 15AA; 3-yr cooling-off period after'],
          ['Willful Defaulter Rule', 'No separate statutory tag', 'Defined in Sec 5 & 27Kha', 'Capacity-to-pay + non-repay / fraud / diversion'],
          ['Defaulter Board Ban', 'Regular defaulter bar', 'Barred + 5 yrs post-removal', 'Disqualified from any bank/FI directorship'],
          ['Bank Non-Reporting Fine', 'Not specifically fixed', 'Tk. 50 lakh to Tk. 1 crore', 'Penalty if bank conceals willful defaulters'],
          ['Statutory Reserve (Sec 24)', '20% of net profit p.a.', 'Unchanged (20% until = Paid-Up)', 'Mandatory transfer before dividend payout'],
          ['Bank Merger / Resolution', 'Voluntary / limited', 'Expanded BB intervention', 'Enables restructuring of weak banks'],
          ['Single-Borrower Limit', 'Governed by BRPD circular', 'Enforced with stricter oversight', '15% funded + 10% non-funded = 25% cap (base ref.)']
        ]
      }
    ],
    formulas: [
      {
        name: 'FX Reserve Import Cover (Months)',
        eq: 'Import Cover = [[Gross / Net FX Reserves|Average Monthly Import Bill]]',
        note: 'Standard IMF benchmark considers 3+ months of imports as minimum adequacy; BPM6 separates encumbered assets.'
      },
      {
        name: 'Guidotti–Greenspan Reserve Ratio',
        eq: 'Reserve Adequacy Ratio = [[Official FX Reserves|Short-Term External Debt (≤ 1 yr)]]',
        note: 'Rule of thumb target is at least 1.0 (100%), ensuring a country can weather a 1-year sudden stop in capital inflows.'
      },
      {
        name: 'Single-Borrower Exposure Limit (Total)',
        eq: 'Max Total Exposure = r_total × Total Eligible Capital',
        note: 'Illustrative canonical BRPD ceiling: 25% total (15% funded + 10% non-funded); check latest BB circular for live tweaks.'
      },
      {
        name: 'Statutory Reserve Annual Transfer (Sec 24)',
        eq: 'Transfer_t = min(0.20 × Net Profit_t,  Paid-Up Capital − Reserve_(t−1))',
        note: 'Under Bank Company Act 1991 Sec 24, at least 20% of net profit transfers until Statutory Reserve equals Paid-Up Capital.'
      },
      {
        name: 'Total Currency Issued Decomposition',
        eq: 'Total Currency = BB Bank Notes (Tk. 10–1,000) + Govt Notes & Coins (Tk. 1–5)',
        note: 'BB notes carry Governor signature; Govt notes carry Finance Secretary signature.'
      },
      {
        name: 'Issue Department Asset-Backing Identity',
        eq: 'Total Notes Issued = Gold + Silver + Approved FX + SDRs + Govt Securities',
        note: 'BB Issue Department liabilities (notes in circulation + banking dept notes) must exactly match qualifying assets.'
      },
      {
        name: 'Market Concentration Index (HHI)',
        eq: 'HHI = ∑ s_i^2',
        note: 'Sum of squared percentage market shares (max 10,000 = pure monopoly). Below 1,500 = unconcentrated; above 2,500 = high.'
      },
      {
        name: 'Bank Branch Density (per 100,000 Adults)',
        eq: 'Branch Density = [[Total Bank Branches|Adult Population]] × 100,000',
        note: 'Core IMF/BB Financial Access Survey metric tracking physical banking outreach.'
      },
      {
        name: 'Deposit Market Share',
        eq: 'Market Share_i = [[Deposits of Bank i|Total Banking System Deposits]] × 100%',
        note: 'Used to compare SOCB, PCB, FCB, and SB structural shares in Bangladesh Bank annual reports.'
      },
      {
        name: 'Net Foreign Exchange Reserve (BPM6 Simplified)',
        eq: 'NIR (BPM6) = Gross Reserves − ACU Dues − Encumbered/Committed FX Liabilities',
        note: 'Excludes non-convertible/locked loans and short-term FX swaps such as EDF/GTF placements per IMF BPM6 standard.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 1.1: FX Reserve Adequacy — Import Cover & BPM6 Net Reserve',
        problem: '*(Illustrative figures)* Suppose a central bank reports **Gross FX Reserves of USD 25.2 billion**, short-term **ACU payment dues of USD 1.4 billion**, and **encumbered/earmarked domestic fund placements of USD 2.2 billion**. Average monthly merchandise imports equal **USD 5.4 billion**. Compute **(a) BPM6-adjusted Net Reserves** and **(b) Import Cover in months** (both gross and net).',
        diagram: 'fig-bf-financial-sys',
        steps: `Given (Illustrative Data):
• Gross FX Reserves = USD 25.2 billion
• ACU Dues = USD 1.4 billion; Encumbered FX = USD 2.2 billion
• Average Monthly Imports = USD 5.4 billion

Step 1 (Compute BPM6-adjusted Net FX Reserves):
NIR = 25.2 − 1.4 − 2.2 = 21.6 billion USD

Step 2 (Compute Gross vs Net Import Cover):
Gross Cover = [[25.2|5.4]] = 4.67 months
Net Cover (BPM6) = [[21.6|5.4]] = 4.00 months

Step 3 (Benchmark Assessment):
• Both exceed the classic 3.0-month IMF adequacy floor, though the 0.67-month gap highlights why policy analysts focus on Net Reserves (BPM6) rather than headline Gross Reserves.

Answer: ==NIR = USD 21.6B; Net Import Cover = 4.00 months (Gross = 4.67 months)==`,
        shortcut: 'Always subtract **both** ACU payables and encumbered/illiquid domestic FX placements before dividing by monthly imports — exam traps quote Gross Reserves when asking for true BPM6 import cover.'
      },
      {
        title: 'Example 1.2: Single-Borrower Exposure Limit (Funded vs Non-Funded)',
        problem: '*(Illustrative BRPD benchmark)* A commercial bank has **Total Eligible Capital (Tier 1 + Tier 2) of Tk. 800 crore**. Under a **25% single-borrower limit (max 15% funded + 10% non-funded)**, calculate the maximum permissible **funded loan**, **non-funded exposure (LC/BG)**, and **total exposure**. If a borrower already holds **Tk. 95 crore** in funded term loans and **Tk. 110 crore** in Letters of Credit, check compliance.',
        steps: `Given:
• Total Eligible Capital = Tk. 800 crore
• Canonical Caps: Funded ≤ 15%; Total (Funded + Non-Funded) ≤ 25%

Step 1 (Calculate Statutory Ceilings):
Max Funded = 0.15 × 800 = Tk. 120 crore
Max Total = 0.25 × 800 = Tk. 200 crore
(Pure non-funded allowance if funded is maxed = 200 − 120 = Tk. 80 crore)

Step 2 (Audit Existing Borrower Exposure):
• Existing Funded = Tk. 95 crore (≤ Tk. 120 crore → COMPLIANT; headroom = Tk. 25 crore)
• Existing Total = 95 + 110 = Tk. 205 crore (> Tk. 200 crore → BREACH by Tk. 5 crore!)

Step 3 (Regulatory Action):
• Even though funded exposure is below 15%, **total combined exposure exceeds 25%** by Tk. 5 crore. The bank must seek prior BB exemption or reduce non-funded exposure/syndicate the excess.

Answer: ==Max Funded = Tk. 120 cr, Max Total = Tk. 200 cr; Status = Total BREACH by Tk. 5 cr==`,
        shortcut: 'Check **both** limits independently: funded alone can never exceed 15%, and funded + non-funded together can never exceed 25% (even if funded is under 15%).'
      },
      {
        title: 'Example 1.3: Bank Company Act Section 24 — Statutory Reserve Transfer',
        problem: '*(Illustrative)* Padma Commercial Bank PLC has **Paid-Up Capital of Tk. 500 crore** and an opening **Statutory Reserve of Tk. 482 crore**. For the fiscal year, the bank earns a **Net Profit of Tk. 120 crore** before dividend declaration. How much **must** be transferred to the Statutory Reserve under Section 24 of the Bank Company Act 1991, and what profit remains distributable?',
        steps: `Given:
• Paid-Up Capital = Tk. 500 crore
• Opening Statutory Reserve = Tk. 482 crore
• Gap remaining to reach Paid-Up Capital = 500 − 482 = Tk. 18 crore
• Current Year Net Profit = Tk. 120 crore

Step 1 (Compute Standard 20% Transfer):
20% of Net Profit = 0.20 × 120 = Tk. 24 crore

Step 2 (Apply Paid-Up Capital Ceiling Cap):
Required Minimum Transfer = min(24, 18) = Tk. 18 crore
• Once the Statutory Reserve hits Tk. 500 crore (= Paid-Up Capital), further mandatory 20% transfers stop (though banks may optionally retain more).

Step 3 (Profit Available for Distribution / Other Reserves):
Remaining Profit = 120 − 18 = Tk. 102 crore

Answer: ==Mandatory Transfer = Tk. 18 crore; Remaining Distributable Profit = Tk. 102 crore==`,
        shortcut: 'Careful! Examiners love setting the gap **smaller** than `20% × Net Profit`. You only transfer the amount needed to equal Paid-Up Capital!'
      },
      {
        title: 'Example 1.4: BB Issue Department Balance Sheet & Note Backing',
        problem: '*(Illustrative)* Bangladesh Bank’s Issue Department shows total notes in circulation of **Tk. 2,75,000 crore** and notes held in the Banking Department of **Tk. 5,000 crore**. Qualifying assets include **Gold = Tk. 12,000 crore**, **Approved Foreign Exchange = Tk. 1,98,000 crore**, and **Silver/SDRs = Tk. 15,000 crore**. Find the required value of **Government of Bangladesh Securities** held in the Issue Department.',
        steps: `Given:
• Notes in Circulation = Tk. 2,75,000 crore
• Notes in Banking Department = Tk. 5,000 crore

Step 1 (Total Issue Department Liabilities):
Total Notes Issued = 2,75,000 + 5,000 = Tk. 2,80,000 crore

Step 2 (Sum Non-Security Backing Assets):
Gold + Approved FX + Silver/SDRs = 12,000 + 1,98,000 + 15,000 = Tk. 2,25,000 crore

Step 3 (Solve Balancing Government Securities):
Govt Securities = 2,80,000 − 2,25,000 = Tk. 55,000 crore

Verification:
12,000 + 1,98,000 + 15,000 + 55,000 = 2,80,000 crore (Exact balance!)

Answer: ==Tk. 55,000 crore in Government Securities==`,
        shortcut: 'Remember: **Total Notes Issued = Notes in Circulation + Notes Held in Banking Department** (just like a balance sheet identity: Assets = Liabilities).'
      },
      {
        title: 'Example 1.5: Banking Sector Concentration — Herfindahl–Hirschman Index (HHI)',
        problem: '*(Illustrative)* A small economy has **5 scheduled banks** with deposit market shares of **35%, 25%, 20%, 12%, and 8%**. Compute the **HHI** and classify whether the banking sector is **unconcentrated (< 1,500)**, **moderately concentrated (1,500–2,500)**, or **highly concentrated (> 2,500)**.',
        steps: `Given Market Shares (%):
• s_1 = 35, s_2 = 25, s_3 = 20, s_4 = 12, s_5 = 8
• Check sum: 35 + 25 + 20 + 12 + 8 = 100% ✓

Step 1 (Square Each Market Share):
• 35^2 = 1,225
• 25^2 = 625
• 20^2 = 400
• 12^2 = 144
• 8^2 = 64

Step 2 (Sum Squares for HHI):
HHI = 1,225 + 625 + 400 + 144 + 64 = 2,458

Step 3 (Classify Concentration):
• Since 1,500 ≤ 2,458 ≤ 2,500, the market sits near the upper edge of **Moderately Concentrated** (just 42 points shy of Highly Concentrated!).

Answer: ==HHI = 2,458 (Moderately Concentrated)==`,
        shortcut: 'Always square percentage points **as whole numbers** (use `35^2`, NOT `0.35^2`) so your HHI falls on the standard **0 to 10,000** regulatory scale.'
      }
    ],
    setterTraps: [
      'Trap 1 (Tk. 1, 2, 5 Notes vs Bank Notes): পরীক্ষায় প্রায়ই আসে “কে Tk. 2 নোটে স্বাক্ষর করেন?” — সঠিক উত্তর **Finance Secretary** (Ministry of Finance), Governor নন! BB issues Tk. 10 to Tk. 1,000 notes.',
      'Trap 2 (Grameen Bank Regulator): Grameen Bank is NOT regulated by MRA as an NGO-MFI — it operates under its own statute (Grameen Bank Act 2013).',
      'Trap 3 (2023 Bank Company Act Family Cap vs Tenure): Many candidates swap the numbers — 2023 Amendment **REDUCED** family directors (4 → 3) while **EXTENDING** consecutive tenure (9 → 12 years)!',
      'Trap 4 (Finance Company Act 2023 Name Change): The old Financial Institutions Act 1993 has been **repealed** by Finance Company Act 2023; NBFIs cannot issue cheques or take demand deposits.',
      'Trap 5 (Lender of Last Resort Misconception): Under Bagehot’s Rule, BB acts as LoLR to **solvent but illiquid** banks — NOT to permanently insolvent institutions.',
      'Trap 6 (Promulgation vs Effective Date of P.O. 127): BB Order 1972 was **promulgated on 31 October 1972**, but given **retrospective effect from 16 December 1971**.'
    ],
    uncommonFramework: `BB AD / BIBM Written Answer Framework — Financial Architecture & Banking Law:
1. Anchor the Statute First: Name the exact Act, section, and year (e.g., P.O. 127 of 1972, Bank Company Act 1991 amended 2023, Finance Company Act 2023).
2. Classify Institution & Regulator Clearly: Draw a crisp 4-box hierarchy (BB / BSEC / IDRA / MRA) and note exceptions (Grameen Bank, BFIU).
3. Distinguish Structural Principle vs Live Rate: Always separate permanent law from periodically updated BB circulars/MPS figures.
4. Quantify With Illustrative Worked Checks: Back every policy claim with a quick numerical ratio (BPM6 import cover, 20% Sec 24 reserve, or 25% exposure check).
5. End With Macroeconomic / Financial Stability Implications: Connect governance reforms (e.g., willful defaulter curbs) to lower NPLs, stronger depositor confidence, and faster monetary transmission.`,
    mcqs: [
      {
        q: 'Under which legal instrument was Bangladesh Bank established as the central bank of Bangladesh?',
        options: ['Bank Company Act 1991', 'Finance Company Act 2023', 'State Bank Continuation Ordinance 1971', 'Bangladesh Bank Order 1972 (P.O. No. 127)'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Bangladesh Bank was created by **President’s Order No. 127 of 1972**, promulgated 31 October 1972 with retrospective effect from 16 December 1971 ⇒ ==Bangladesh Bank Order 1972 (P.O. No. 127)==.'
      },
      {
        q: 'Which regulator oversees life and non-life insurance companies in Bangladesh?',
        options: ['IDRA', 'BSEC', 'MRA', 'Bangladesh Bank (DFIM)'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'The **Insurance Development and Regulatory Authority (IDRA)**, formed under the IDRA Act 2010, supervises life and general insurance companies ⇒ ==IDRA==.'
      },
      {
        q: 'Who signs the Tk. 2 and Tk. 5 Government currency notes issued in Bangladesh?',
        options: ['Governor of Bangladesh Bank', 'Senior Deputy Governor of BB', 'Comptroller and Auditor General', 'Finance Secretary, Ministry of Finance'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Tk. 1, Tk. 2, and Tk. 5 are **Government Notes/Coins** issued by the Ministry of Finance and bear the signature of the **Finance Secretary**, whereas Tk. 10–1,000 bank notes are signed by the BB Governor ⇒ ==Finance Secretary==.'
      },
      {
        q: 'Under the Bank Company (Amendment) Act 2023, what is the maximum number of members from a single family allowed on a private bank’s board simultaneously?',
        options: ['3 members', '2 members', '4 members', '5 members'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'The 2023 amendment **reduced** the single-family director cap from 4 (2018 rule) to **3 members** ⇒ ==3 members==.'
      },
      {
        q: 'Under the Bank Company (Amendment) Act 2023 (Section 15AA), how many consecutive years may a bank director serve before a mandatory 3-year cooling-off period?',
        options: ['6 years', '9 years', '15 years', '12 years'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Consecutive tenure was raised from 9 years (2018) to **12 consecutive years** under the 2023 amendment ⇒ ==12 years==.'
      },
      {
        q: 'Which statute repealed and replaced the Financial Institutions Act 1993 to govern NBFIs in Bangladesh?',
        options: ['Finance Company Act 2023', 'Bank Company (Amend.) Act 2023', 'Microcredit Regulatory Act 2022', 'Capital Market Act 2023'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'The **Finance Company Act 2023** repealed the Financial Institutions Act 1993 and re-designated NBFIs as Finance Companies ⇒ ==Finance Company Act 2023==.'
      },
      {
        q: 'Which of the following is NOT permitted for a Finance Company (NBFI) in Bangladesh?',
        options: ['Issuing cheque books against demand deposits', 'Accepting fixed-term deposits', 'Providing equipment leasing', 'Financing residential housing'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Only scheduled banks can take **demand deposits payable by cheque**. Finance Companies rely on term deposits and wholesale funds ⇒ ==Issuing cheque books against demand deposits==.'
      },
      {
        q: 'Which bank in Bangladesh is categorized as a Non-Scheduled Bank rather than a Scheduled Bank?',
        options: ['Rajshahi Krishi Unnayan Bank (RAKUB)', 'Probashi Kollyan Bank', 'Bangladesh Development Bank PLC (BDBL)', 'Ansar VDP Unnayan Bank'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'RAKUB and Probashi Kollyan Bank are scheduled Specialized Banks, and BDBL is a scheduled SOCB. **Ansar VDP Unnayan Bank** is a **Non-Scheduled Bank** ⇒ ==Ansar VDP Unnayan Bank==.'
      },
      {
        q: 'What is the penalty range imposed on a commercial bank under the Bank Company (Amendment) Act 2023 if it fails to report willful defaulters to Bangladesh Bank?',
        options: ['Tk. 5 lakh to Tk. 20 lakh', 'Tk. 50 lakh to Tk. 1 crore', 'Tk. 25 lakh to Tk. 50 lakh', 'Tk. 2 crore to Tk. 5 crore'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Under the 2023 willful defaulter provisions, banks concealing or failing to report willful defaulters face fines of **Tk. 50 lakh to Tk. 1 crore** ⇒ ==Tk. 50 lakh to Tk. 1 crore==.'
      },
      {
        q: 'How many years must a cleared willful defaulter wait after removal from the defaulter list before becoming eligible to serve as a bank director?',
        options: ['2 years', '3 years', '7 years', '5 years'],
        ans: 3,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'The 2023 amendment disqualifies willful defaulters from directorship for **5 years** even after their name is dropped from the list ⇒ ==5 years==.'
      },
      {
        q: 'Under Section 24 of the Bank Company Act 1991, what minimum percentage of annual net profit must be transferred to the Statutory Reserve Fund until it equals paid-up capital?',
        options: ['10%', '15%', '20%', '25%'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Section 24 mandates transferring at least **20% of net profit** before dividends until Statutory Reserve equals Paid-Up Capital ⇒ ==20%==.'
      },
      {
        q: 'Which payment infrastructure launched by Bangladesh Bank in 2015 settles high-value interbank transactions instantaneously on a gross, irrevocable basis?',
        options: ['BACPS', 'BEFTN', 'RTGS', 'NPSB'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '**RTGS (Real-Time Gross Settlement)** settles high-value transfers individually and irrevocably in real time; BEFTN is batch-based, BACPS clears cheques, and NPSB handles retail cards/ATMs ⇒ ==RTGS==.'
      },
      {
        q: 'BACPS (launched 2010) transformed cheque clearing in Bangladesh primarily through which technology?',
        options: ['Blockchain settlement', 'Cheque Imaging & Truncation (CIT)', 'Biometric voice verification', 'Manual courier pouches'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '**Cheque Imaging & Truncation (CIT)** sends digital images instead of physical paper cheques across clearing zones ⇒ ==Cheque Imaging & Truncation (CIT)==.'
      },
      {
        q: 'According to Bagehot’s classic principle, when should a central bank act as Lender of Last Resort (LoLR)?',
        options: ['To buy equities of bankrupt firms', 'To lend freely to solvent but temporarily illiquid banks against good collateral at a penalty rate', 'To offer zero-interest unsecured loans to all banks permanently', 'To guarantee stock market profits'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Bagehot’s Rule prevents panic runs while limiting moral hazard: **solvent + illiquid + good collateral + penalty rate** ⇒ ==lend freely to solvent but temporarily illiquid banks against good collateral at a penalty rate==.'
      },
      {
        q: 'Which agency serves as Bangladesh’s central financial intelligence unit receiving STRs and CTRs to combat money laundering?',
        options: ['BSEC', 'MRA', 'BFIU', 'RJSC'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '**BFIU (Bangladesh Financial Intelligence Unit)** operates inside BB under MLPA 2012 (amended 2015) and Anti-Terrorism Act 2009 ⇒ ==BFIU==.'
      },
      {
        q: 'Which microfinance institution operates under its own specific Act rather than being licensed by MRA as an NGO-MFI?',
        options: ['BRAC', 'ASA', 'Grameen Bank', 'TMSS'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '**Grameen Bank** is governed by its own statute (Grameen Bank Act 2013), whereas BRAC, ASA, and TMSS are MRA-licensed NGO-MFIs ⇒ ==Grameen Bank==.'
      },
      {
        q: 'A country has Net FX Reserves (BPM6) of USD 18.0 billion and average monthly imports of USD 4.5 billion. What is its import cover?',
        options: ['2.5 months', '3.0 months', '4.0 months', '5.0 months'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Import Cover = [[18.0|4.5]] = **4.0 months** ⇒ ==4.0 months==.'
      },
      {
        q: 'A scheduled bank holds Total Eligible Capital of Tk. 600 crore. Under an illustrative 25% total single-borrower limit (max 15% funded), what is the maximum funded loan to one borrower?',
        options: ['Tk. 60 crore', 'Tk. 90 crore', 'Tk. 120 crore', 'Tk. 150 crore'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Max Funded = 15% × 600 = **Tk. 90 crore** (total combined max = 25% × 600 = Tk. 150 crore) ⇒ ==Tk. 90 crore==.'
      },
      {
        q: 'What is the retrospective effective date ("appointed day") of the Bangladesh Bank Order 1972 (P.O. 127)?',
        options: ['26 March 1971', '16 December 1971', '10 January 1972', '31 October 1972'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Although promulgated on **31 October 1972**, P.O. 127 took retrospective effect from **16 December 1971** ⇒ ==16 December 1971==.'
      },
      {
        q: 'Which central bank market tool helps centralize the Government of Bangladesh’s cash balances to reduce idle float across ministries?',
        options: ['Treasury Single Account (TSA)', 'Commercial Paper Market', 'Call Money Ceiling', 'Margin Requirement'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'The **Treasury Single Account (TSA)** maintained at Bangladesh Bank consolidates government receipts and disbursements to improve cash and debt management ⇒ ==Treasury Single Account (TSA)==.'
      }
    ],
    written: [
      {
        q: 'Explain the regulatory architecture of the Bangladesh financial system with a neat diagram showing the four apex regulators (BB, BSEC, IDRA, MRA). Distinguish clearly between (a) Scheduled vs Non-Scheduled Banks and (b) Commercial Banks vs Finance Companies under the Finance Company Act 2023.',
        marks: 15,
        diagram: 'fig-bf-financial-sys',
        framework: '1. Draw/reference 4-regulator architecture (BB, BSEC, IDRA, MRA) + enabling laws | 2. Compare Scheduled vs Non-Scheduled Banks (P.O. 127 Second Schedule, clearing, mandate) | 3. Compare Banks vs Finance Companies under Finance Company Act 2023 (cheque/demand deposit ban, DFIM, leasing/term focus).',
        modelAnswer: `1. Regulatory Architecture of Bangladesh:
• Bangladesh Bank (BB — P.O. 127 of 1972): Regulates banks, finance companies (DFIM), MFS, PSO/PSPs, and FX market; also hosts BFIU (MLPA 2012) and CIB.
• BSEC (SEC Act 1993): Supervises DSE, CSE, CDBL, mutual funds, corporate equities/bonds, and merchant banks.
• IDRA (IDRA Act 2010): Supervises life and non-life insurance and takaful firms.
• MRA (MRA Act 2006): Licenses and supervises NGO-MFIs (excluding Grameen Bank, which operates under its own 2013 Act).

2. Scheduled vs Non-Scheduled Banks:
• Scheduled Banks are listed in the Second Schedule of BB Order 1972, perform full commercial banking (demand + time deposits, cheque books, RTGS/BACPS clearing, FX AD licences if approved), and comprise SOCBs, SBs, PCBs (Conventional & Islamic), and FCBs.
• Non-Scheduled Banks are established under separate Acts for narrow social objectives (e.g., Ansar VDP Unnayan Bank, Karmasangsthan Bank, Palli Sanchay Bank) and cannot perform all general commercial banking operations.

3. Commercial Banks vs Finance Companies (Finance Company Act 2023):
• Repealed the Financial Institutions Act 1993, introducing stricter governance, fit-and-proper rules, and BB merger powers.
• Banks accept **demand deposits payable by cheque** and run payment clearing; Finance Companies are legally **barred from taking demand deposits or issuing cheque books**, funding themselves via term deposits and wholesale borrowings to provide leasing, housing, factoring, and long-term finance.

Answer: ==Four specialized statutory regulators anchor a bank-dominated financial system where cheque-issuing deposit-taking remains exclusive to scheduled banks.==`
      },
      {
        q: 'Critically evaluate the major governance reforms introduced by the Bank Company (Amendment) Act 2023, focusing on (a) family director caps, (b) consecutive director tenure, and (c) the statutory willful defaulter regime. Discuss one positive impact and one governance risk.',
        marks: 15,
        framework: '1. State the exact 2018 vs 2023 numbers accurately | 2. Detail Sections 5 & 27Kha willful defaulter definition, penalties & 5-year board ban | 3. Present balanced evaluation: discipline benefit vs entrenchment risk.',
        modelAnswer: `Key Reforms Under the Bank Company (Amendment) Act 2023:
1. Family Representation Cap (Tightened):
• Reduced the maximum simultaneous board seats held by members of a **single family** from **4** (2018 rule) to **3 members**, curbing excessive family concentration in private bank governance.

2. Consecutive Director Tenure (Extended — Sec 15AA):
• Extended maximum continuous directorship from **9 years** to **12 consecutive years**, followed by a mandatory **3-year cooling-off period** before re-appointment.

3. Statutory Willful Defaulter Regime (Sections 5 & 27Kha):
• Definition: A borrower who (i) fails to repay **despite financial capacity**, (ii) obtains loans through **fraud/misrepresentation**, or (iii) **diverts loan funds** away from sanctioned use.
• Bank Obligation: Must identify and report willful defaulters to BB (after allowing a 30-day appeal). Non-reporting banks face fines of **Tk. 50 lakh to Tk. 1 crore**.
• Sanctions: Permanent bar from bank/FI directorships (**plus 5 years** even after removal from the list), plus restrictions on foreign travel, trade licenses, RJSC company registration, and stock-exchange listing.

Balanced Evaluation:
• Positive Impact: Creates legal teeth against strategic default, improving credit discipline and protecting depositors’ funds.
• Governance Risk: Allowing 12 consecutive years on a board weakens independent rotation and can entrench insider influence — requiring vigorous fit-and-proper enforcement by Bangladesh Bank.

Answer: ==The 2023 Amendment strengthens anti-default enforcement and trims family caps (4→3), yet balancing its 12-year tenure extension demands strict central bank supervision.==`
      },
      {
        q: 'Case Study (Illustrative Reserve & Exposure Audit): Horizon Bank PLC holds Total Eligible Capital of Tk. 1,000 crore, Paid-Up Capital of Tk. 600 crore, opening Statutory Reserve of Tk. 575 crore, and current-year Net Profit of Tk. 160 crore. A single conglomerate holds Tk. 140 crore in funded loans and seeks an additional Tk. 125 crore in non-funded LCs/BGs. Using an illustrative 25% total / 15% funded exposure ceiling, advise management on (a) Sec 24 Statutory Reserve transfer and (b) single-borrower compliance.',
        marks: 10,
        framework: '1. Calculate 20% profit vs remaining Statutory Reserve gap | 2. Calculate funded & total single-borrower ceilings | 3. Identify exact Tk. breach and propose compliant structuring (syndication / cash margin).',
        modelAnswer: `Part (a): Section 24 Statutory Reserve Transfer
• 20% of Net Profit = 0.20 × 160 = Tk. 32 crore.
• Remaining Gap to Paid-Up Capital = 600 − 575 = Tk. 25 crore.
• Mandatory Transfer = min(32, 25) = ==Tk. 25 crore==
• Remaining Profit (available for dividend/general reserve) = 160 − 25 = Tk. 135 crore.

Part (b): Single-Borrower Exposure Audit (Capital = Tk. 1,000 crore)
• Funded Limit (15%) = 0.15 × 1,000 = Tk. 150 crore.
  - Current Funded = Tk. 140 crore ≤ Tk. 150 crore (Headroom = Tk. 10 crore → COMPLIANT).
• Total Combined Limit (25%) = 0.25 × 1,000 = Tk. 250 crore.
  - Proposed Total = 140 + 125 = Tk. 265 crore > Tk. 250 crore → **BREACH by Tk. 15 crore**!

Advisory Recommendation:
• Approve only **Tk. 110 crore** of the new non-funded facility directly (140 + 110 = Tk. 250 crore), and **syndicate the excess Tk. 15 crore** with partner banks or obtain **100% cash-margin / eligible government security** cover / BB prior approval per applicable BRPD guidelines.

Answer: ==Transfer Tk. 25 cr to Statutory Reserve; reduce/syndicate excess non-funded LC/BG by Tk. 15 cr.==`
      },
      {
        q: 'How do Bangladesh Bank’s four modern payment rails (BACPS, BEFTN, RTGS, NPSB) alongside MFS and Agent Banking advance financial inclusion and monetary efficiency? Provide one practical banking use case for each rail.',
        marks: 10,
        framework: '1. Contrast settlement mode (batch vs real-time), launch year, and ticket size across BACPS, BEFTN, RTGS, NPSB | 2. Link MFS & Agent Banking to rural/unbanked reach | 3. Connect faster digital payments to lower cash currency-ratio (c) and stronger monetary transmission.',
        modelAnswer: `Core Payment Infrastructure & Use Cases:
1. BACPS (2010 — Cheque Imaging & Truncation): Replaces physical cheque transport with digital images (T+0/T+1 clearing). *Use case:* Clearing a supplier’s commercial cheque across Dhaka and Chattogram.
2. BEFTN (2011 — Batch Electronic Credit/Debit): Cost-effective bulk settlement (non-instant). *Use case:* Monthly payroll disbursement, pensions, and corporate dividends.
3. RTGS (2015 — Real-Time Gross Settlement): Instant, individual, irrevocable settlement for high-value transactions (plus FX). *Use case:* Interbank treasury settlement or urgent Tk. 50 lakh corporate property payment.
4. NPSB (2012 — Retail Interoperable Switch): Real-time ATM, POS, and Internet Banking Fund Transfers (IBFT). *Use case:* Instant interbank card purchase or mobile app transfer.
5. MFS (2011) & Agent Banking (2013): Bring biometric accounts, inward remittances, and No-Frill Accounts (Tk. 10/50/100) to rural and low-income citizens without expensive brick-and-mortar branches.

Macroeconomic & Monetary Efficiency Link:
• Lowering idle clearing float and encouraging digital balances reduces the public’s **currency-to-deposit ratio (c)**, raises the effective **money multiplier**, improves tax/transparency trails, and strengthens BB’s interest-rate transmission.

Answer: ==Integrated digital payment rails convert cash-heavy savings into formal deposits while cutting settlement time and systemic liquidity risk.==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Monetary Policy, Money Supply, Multiplier & Interest Rate Corridor
  // =========================================================================
  {
    id: 'bf-ch2-monetary-policy-liquidity',
    title: 'Chapter 2: Monetary Policy, Money Supply (M0–M3), Money Multiplier & Interest Rate Corridor',
    textbook: 'Mishkin Economics of Money, Banking & Financial Markets • BB Monetary Policy Statement (MPS)',
    basicsBn: 'Bangladesh Bank AD ও Combined Bank SO পরীক্ষায় Monetary Policy থেকে সবচেয়ে বেশি গাণিতিক ও কনসেপচুয়াল প্রশ্ন আসে। এই অধ্যায়ে Monetary Policy-র লক্ষ্য, Money Supply (M0, M1, M2, M3), Velocity (MV = PY), Money Multiplier (m = 1/CRR ও cash drain সহ (1+c)/(CRR+c)), Quantitative Tools (Repo, SDF Floor, SLF Ceiling — Interest Rate Corridor, CRR, SLR, OMO, Bank Rate) বনাম Qualitative Tools (Margin, Moral Suasion, Credit Rationing) এবং Monetary-Fiscal Policy Mix সাজানো হয়েছে। বিশেষ সতর্কতা: Repo/SDF/SLF/CRR/SLR-এর লাইভ বেসিস পয়েন্ট (bps) সময়ে সময়ে পরিবর্তিত হয়—তাই কাঠামোগত নিয়ম শিখুন এবং পরীক্ষার আগে সর্বশেষ BB MPS দেখুন!',
    sections: [
      {
        heading: 'Monetary Policy Objectives, Transmission Channels & Policy Stance',
        body: 'Monetary policy is the central bank’s deliberate management of **short-term interest rates, money supply, and banking-system liquidity** to achieve macroeconomic goals. Bangladesh Bank formally publishes a **semi-annual Monetary Policy Statement (MPS)** (typically **January–June** and **July–December**).',
        diagram: 'fig-bf-monetary-irc',
        bullets: [
          'Core Macroeconomic Objectives: (1) **Price stability / inflation control** (primary anchor), (2) **Sustainable GDP growth & employment**, (3) **Exchange-rate stability & external-sector balance (BoP)**, and (4) **Financial-sector stability**.',
          'Contractionary ("Hawkish / Tight") Stance: Used to fight **demand-pull inflation** or FX depreciation pressure — raises policy Repo rate, tightens liquidity via OMO/BB Bills, and slows private-sector credit growth.',
          'Expansionary ("Dovish / Accommodative") Stance: Used during **recession or growth slowdown** — lowers policy rate, injects liquidity via Repo/refinance lines, and encourages borrowing and investment.',
          '4 Key Transmission Channels: (1) **Interest-rate channel** (cost of borrowing/saving), (2) **Credit/bank-lending channel** (loanable funds supply), (3) **Exchange-rate channel** (higher domestic rates attract inflows → Taka stabilizes → lower import inflation), and (4) **Expectations channel** (credible central bank anchors wage/price setting).',
          'Modern Shift — Monetary Targeting to Interest-Rate Targeting: Historically BB relied heavily on **Broad Money (M2)** targets; modern MPS frameworks transition toward an **Interest Rate Corridor (IRC)** anchored around the overnight interbank call money rate.',
          'Inside vs Outside Recognition Lags: Monetary policy has a **short inside lag** (MPC meets quickly without parliamentary vote) compared to fiscal policy, but a **long, variable outside lag** (6–18 months for rate hikes to cool CPI inflation).'
        ]
      },
      {
        heading: 'Monetary Aggregates (M0, M1, M2, M3) & Quantity Theory of Money',
        body: 'Central banks classify money strictly by **liquidity** (ease and zero-loss speed of converting an asset into a medium of exchange). Knowing exactly which deposit sits in **M0, M1, M2, and M3** is a guaranteed BB AD MCQ.',
        bullets: [
          'M0 — Reserve Money / High-Powered Money (Monetary Base, H): `Currency in Circulation + Bank Reserves held at BB (CRR + Excess Reserves) + Other Deposits at BB`. Represents the **central bank’s balance-sheet liability** and the raw seed of credit creation.',
          'M1 — Narrow Money (Highest Spending Liquidity): `Currency Outside Banks + Demand Deposits (Current Accounts & demand portion of Savings)`. Notice it **excludes** vault cash sitting inside commercial banks to avoid double counting!',
          'M2 — Broad Money (Core BB Policy Benchmark): `M1 + Time Deposits (FDR / SND / term portion of Savings)`. Measures total spending power held by the public inside the **scheduled banking system**.',
          'M3 — Total Liquid Assets (Broadest Domestic Aggregate): `M2 + Post Office Savings Deposits + National Savings Certificates (Sanchayapatra) / Treasury instruments held by non-bank public` (exact line items vary slightly by country convention; always remember M3 adds **non-bank liquid savings**).',
          'Equation of Exchange (`MV = PY`): Links money supply (`M`) and **income velocity** (`V`) to **nominal GDP** (`P × Y`). Under the Classical **Quantity Theory**, if `V` and real output `Y` are fixed in the long run, inflation tracks money-supply growth **one-for-one**.',
          'Fisher Effect (`1 + i = (1 + r)(1 + π)`): Distinguishes the **nominal interest rate (`i`)** observed in bank contracts from the **real interest rate (`r`)** earned in purchasing power after subtracting expected inflation (`π`).'
        ]
      },
      {
        heading: 'Fractional Reserve Banking, Deposit Creation & Money Multiplier',
        body: 'Commercial banks do not keep 100% of deposits locked in vaults — under **fractional reserve banking**, they hold a statutory fraction (**CRR**) and lend the rest. When borrowers spend those loans and recipients redeposit them, the banking system creates **multiple rounds of derivative deposits**.',
        diagram: 'fig-bf-money-mult',
        bullets: [
          'Simple Deposit Multiplier (`m = 1 / CRR`): Assumes **zero cash leakage** (`c = 0`) and **zero excess reserves** (`e = 0`). If `CRR = 10%`, an initial Tk. 1,000 deposit generates up to `Tk. 1,000 × (1/0.10) = Tk. 10,000` in total deposits (`Tk. 9,000` new loans).',
          'Cash-Drain Multiplier (`m = (1 + c) / (CRR + c)`): Households hold cash equal to fraction `c = Currency / Deposits`. Every taka withdrawn in cash **leaks out** of the banking re-deposit chain, sharply reducing the real-world multiplier!',
          'Generalized Money Multiplier (`m = (1 + c) / (r_d + e + c)`): Also incorporates **bank excess reserves (`e = Excess Reserves / Deposits`)**. During financial panics or uncertainty, banks hoard excess reserves (`e ↑`), collapsing the multiplier even when the central bank prints massive `M0`!',
          'Primary vs Derivative Deposits: A customer depositing physical cash creates a **primary deposit** (does not change `M1` immediately — just shifts cash to bank deposit). When a bank grants a loan credited to a borrower’s account, it creates a **derivative deposit** (expands `M1` and `M2`!).',
          'Geometric Series Derivation: Total Deposits = `D_0 × [1 + (1 − r) + (1 − r)^2 + ...] = D_0 / r` (since `∣1 − r∣ < 1`).',
          'Crucial Exam Note on CRR vs SLR in Multiplier: Textbooks use `r = CRR` (cash held at BB / reserves) for the standard base-to-deposit multiplier; **SLR** ties up funds in approved **interest-bearing liquid govt securities**, affecting banks’ loanable cash mix.'
        ]
      },
      {
        heading: 'Quantitative (General) Tools & Interest Rate Corridor (IRC)',
        body: 'Quantitative tools alter the **overall volume and cost** of credit across the entire economy indiscriminately. Bangladesh Bank operates an **Interest Rate Corridor (IRC)** to steer the overnight interbank **call money rate** close to its policy target. *(Always verify live bps in the latest BB MPS!)*',
        bullets: [
          'Policy Rate (Repo — Target Center): The **Repurchase Agreement** rate at which BB **injects short-term liquidity** into banks against T-Bills/T-Bonds collateral. Raising Repo signals tightening; lowering Repo signals easing.',
          'SDF Floor (Standing Deposit Facility / Reverse Repo): The **lower bound** of the IRC. Commercial banks park **surplus overnight cash** at BB earning the SDF rate. No rational bank will lend in the interbank call money market *below* the SDF floor!',
          'SLF Ceiling (Standing Lending Facility): The **upper bound** of the IRC (above Policy Repo). Cash-short banks borrow overnight from BB against eligible collateral at SLF. No bank will pay *above* SLF in the call money market!',
          'CRR (Cash Reserve Ratio): Mandatory percentage of **Net Demand and Time Liabilities (NDTL)** kept strictly as **interest-free cash** at Bangladesh Bank (maintained on **bi-weekly average** + daily minimum rules per BB circular). *Lowest-yield, highest-impact* quantitative tool.',
          'SLR (Statutory Liquidity Ratio): Mandatory percentage of NDTL held in **unencumbered liquid assets** (cash in vault, excess CRR, T-Bills, BGTBs, Sukuk/approved securities). Notice **Islamic banks** typically face a lower SLR requirement than conventional banks due to limited Shariah-compliant liquid securities!',
          'OMO (Open Market Operations) & Bank Rate: **OMO** buys/sells T-Bills, BGTBs, and **Bangladesh Bank Bills** in the market to absorb or inject high-powered money (`M0`). **Bank Rate** is the statutory discount/penalty rate referenced in legal fines and long-term lending (historically far less active than Repo/IRC for daily steering).'
        ]
      },
      {
        heading: 'Qualitative (Selective) Monetary Policy Tools',
        body: 'When inflation is concentrated in specific speculative sectors (e.g., luxury real estate, margin equities, non-essential imports) rather than the entire economy, raising CRR or Repo blindly hurts productive agriculture and SMEs. Central banks then deploy **Qualitative (Selective) Tools**.',
        bullets: [
          'Margin Requirements (LTV Caps): BB fixes the minimum **down-payment / cash margin** on collateralized loans or **Import LCs** (e.g., requiring 75%–100% LC cash margin on luxury cars/non-essentials to curb FX outflow without hurting food/fuel imports).',
          'Credit Rationing / Sectoral Ceilings: Setting **maximum quotas** on lending to speculative sectors or **minimum mandatory floors** (e.g., required share of total loans allocated to **agriculture** or **CMSMEs**).',
          'Regulation of Consumer Credit: Tightening instalment tenors or minimum down payments on auto loans, credit cards, and consumer durables to cool household demand.',
          'Moral Suasion: Informal persuasion, speeches, Governor–MD meetings, and advisory letters urging bank CEOs to follow prudent FX pricing, curb hoarding, or voluntarily prioritize productive lending.',
          'Direct Action & Publicity: Statutory penalties, suspension of refinance access, or refusal to rediscount bills for banks violating BB directives — plus publishing **compliance/NPL rankings** to exert market discipline.',
          'Targeted Refinance Schemes: Lower-cost funding lines earmarked strictly for **green finance, solar irrigation, startups, women entrepreneurs**, and export diversification (combining developmental goals with selective credit control).'
        ]
      },
      {
        heading: 'Monetary vs Fiscal Policy Mix, Crowding Out & Liquidity Trap',
        body: 'Macroeconomic stability requires tight coordination between **Bangladesh Bank (Monetary Policy)** and the **Ministry of Finance (Fiscal Policy)**. Conflicts between the two — such as high fiscal deficits financed by central bank printing — undermine inflation targets.',
        bullets: [
          'Monetary vs Fiscal Authorities: **Monetary Policy** is controlled by the **Central Bank** (interest rates, money supply, CRR/SLF); **Fiscal Policy** is controlled by the **Government / Parliament** (taxation `T`, public spending `G`, budget deficit financing).',
          'Crowding Out Effect: Heavy government borrowing from commercial banks via high-yield T-Bills/BGTBs drives up market interest rates, **squeezing out private-sector investment**.',
          'Monetizing the Deficit (Devolvement Risk): When the central bank directly buys unsold govt bonds ("printing money" / devolvement), **Reserve Money (`M0`) surges directly**, fueling persistent inflation.',
          'Keynesian Liquidity Trap: At **near-zero nominal interest rates**, cash and short-term bonds become near-perfect substitutes. Printing extra money fails to lower rates or boost investment — making **expansionary fiscal policy** the dominant tool.',
          'Classical vs Keynesian Policy View: **Monetarists (Friedman)** argue inflation is *"always and everywhere a monetary phenomenon"* and favor steady rule-based money growth; **Keynesians** emphasize fiscal multipliers during demand shocks.',
          'Policy Mix Matrix: Fighting **high inflation + budget deficit** calls for *tight monetary + tight fiscal*; fighting **recession** calls for *easy monetary + expansionary fiscal*; stimulating investment while controlling deficit uses *easy monetary + tight fiscal*.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Monetary Aggregates (M0–M3) — Components & Relative Liquidity',
        headers: ['Aggregate', 'Formula / Key Components', 'Held By', 'Liquidity & Policy Role'],
        rows: [
          ['M0 (Base / H)', 'Currency in Circulation + Bank Reserves at BB + Other BB Dep.', 'Public & Banks', 'Central bank liability; seed of multiplier'],
          ['Currency Outside Banks', 'Total Notes & Coins Issued − Vault Cash of Banks', 'Non-bank Public', 'Most liquid asset; part of M1'],
          ['Demand Deposits', 'Current Account + Demand portion of Savings Deposits', 'Public at Banks', 'Chequeable; directly spends like cash'],
          ['M1 (Narrow Money)', 'Currency Outside Banks + Demand Deposits', 'Non-bank Public', 'Pure medium-of-exchange measure'],
          ['Time Deposits', 'FDR, DPS, SND & Term portion of Savings Deposits', 'Public at Banks', 'Less liquid; earns higher interest'],
          ['M2 (Broad Money)', 'M1 + Time Deposits inside Scheduled Banks', 'Non-bank Public', 'Core BB monetary program benchmark'],
          ['Non-Bank Savings', 'Post Office Savings + Sanchayapatra (NSCs)', 'Non-bank Public', 'Near-money sovereign retail savings'],
          ['M3 (Total Liquidity)', 'M2 + Non-Bank Liquid Savings Instruments', 'Non-bank Public', 'Broadest domestic liquidity tracking']
        ]
      },
      {
        title: 'Table 2.2: Quantitative vs Qualitative Monetary Policy Tools (Tightening vs Easing)',
        headers: ['Tool', 'Category', 'To Fight Inflation (Tight)', 'To Fight Recession (Easy)'],
        rows: [
          ['Policy Rate (Repo)', 'Quantitative', 'Raise Repo rate', 'Cut Repo rate'],
          ['SDF (Reverse Repo)', 'Quantitative', 'Raise floor to absorb cash', 'Cut floor to discourage hoarding'],
          ['SLF (Ceiling)', 'Quantitative', 'Raise upper borrowing bound', 'Cut upper borrowing bound'],
          ['CRR (Cash at BB)', 'Quantitative', 'Raise CRR (cuts multiplier)', 'Cut CRR (frees loanable cash)'],
          ['SLR (Liquid Assets)', 'Quantitative', 'Raise SLR requirement', 'Cut SLR requirement'],
          ['OMO / BB Bills', 'Quantitative', 'Sell T-Bills/BB Bills (drain M0)', 'Buy T-Bills (inject M0)'],
          ['Bank Rate', 'Quantitative', 'Raise statutory discount rate', 'Lower statutory discount rate'],
          ['LC / Loan Margin', 'Qualitative', 'Raise down-payment / margin %', 'Lower margin %'],
          ['Moral Suasion', 'Qualitative', 'Urge credit & FX restraint', 'Encourage SME/growth lending']
        ]
      },
      {
        title: 'Table 2.3: Interest Rate Corridor (IRC) Structure & Money Supply Mechanics',
        headers: ['Corridor Component', 'Direction of Cash Flow', 'Collateral Required', 'Key Anchor / Exam Rule'],
        rows: [
          ['SLF Ceiling (Upper)', 'BB → Commercial Bank', 'Eligible T-Bills/T-Bonds', 'Caps spikes in interbank call rate'],
          ['Policy Repo (Center)', 'BB → Commercial Bank', 'Eligible Govt Securities', 'Primary monetary-stance signal'],
          ['Interbank Call Money', 'Surplus Bank → Deficit Bank', 'Unsecured (mostly)', 'Market target stays inside corridor'],
          ['SDF Floor (Lower)', 'Commercial Bank → BB', 'Govt sec. reverse repo', 'Prevents call rate collapsing below floor'],
          ['Symmetric Corridor', 'SLF = Repo + s; SDF = Repo − s', 'Symmetric spread (±bps)', 'Equal band above & below Policy Rate'],
          ['Asymmetric Corridor', 'Different upper/lower spreads', 'Policy-dependent', 'Nudges call rate toward floor or ceiling'],
          ['Live Rate Rule', 'Revised in semi-annual MPS', 'Check latest BB circular', 'Never memorize stale bps without date!'],
          ['Overnight Tenor', '1-day (or weekend roll)', 'Short-term liquidity', 'Acts on bank reserve balances immediately']
        ]
      }
    ],
    formulas: [
      {
        name: 'Simple Money Multiplier',
        eq: 'm_simple = [[1|CRR]]',
        note: 'Assumes zero cash drain (c = 0) and zero excess reserves (e = 0); CRR expressed as a decimal.'
      },
      {
        name: 'Multiplier With Public Cash Drain',
        eq: 'm = [[1 + c|CRR + c]]',
        note: 'Here c = Currency / Deposits held by public. Notice m rises when c falls (digital payments!).'
      },
      {
        name: 'Generalized Money Multiplier',
        eq: 'm_gen = [[1 + c|r_d + e + c]]',
        note: 'Includes required reserve ratio r_d, excess reserve ratio e = ER/D, and currency-deposit ratio c = C/D.'
      },
      {
        name: 'Broad Money Supply Identity',
        eq: 'M2 = m × M0 (Monetary Base)',
        note: 'Links high-powered central bank reserve money (M0) directly to broad money supply (M2).'
      },
      {
        name: 'Equation of Exchange (Quantity Theory)',
        eq: 'M × V = P × Y',
        note: 'Money supply × Velocity = Price level × Real GDP (Nominal GDP). Growth approx: g_M + g_V ≈ π + g_Y.'
      },
      {
        name: 'Exact Price Level Growth (Inflation)',
        eq: '1 + π = [[(1 + g_M)(1 + g_V)|1 + g_Y]]',
        note: 'Exact multiplicative relation; avoids rounding errors of linear approximation when rates are large.'
      },
      {
        name: 'Exact & Approximate Fisher Equation',
        eq: '1 + i = (1 + r)(1 + π)   ⇒   r ≈ i − π',
        note: 'Connects nominal interest rate (i), real interest rate (r), and expected inflation (π).'
      },
      {
        name: 'Interest Rate Corridor (Symmetric)',
        eq: 'SLF = Repo + s,   SDF = Repo − s,   Width = 2s',
        note: 'Overnight call money rate fluctuates inside the band [SDF, SLF] around Policy Repo.'
      },
      {
        name: 'Overnight Repo / Call Money Interest Cost',
        eq: 'Interest = Principal × r_annual × [[d|365]]',
        note: 'Money-market convention uses ACT/365 (check contract if ACT/360 applies for USD SOFR instruments).'
      },
      {
        name: 'Loanable Excess Reserves',
        eq: 'ER = Total Reserves − Required CRR = Total Reserves − (CRR × NDTL)',
        note: 'Only excess reserves (ER) can fund fresh bank loans without borrowing in call money / SLF.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 2.1: Simple vs Real-World Money Multiplier (Cash Drain Effect)',
        problem: '*(Illustrative rates)* Assume the statutory **CRR = 4%**, banks hold **zero excess reserves (e = 0)**, and the public maintains a **currency-to-deposit ratio `c = 0.16`**. If Bangladesh Bank injects **Tk. 500 crore** of new Reserve Money (`ΔM0`) via an open market purchase, calculate **(a) simple multiplier**, **(b) real-world multiplier with cash drain**, and **(c) total M2 expansion** under each.',
        diagram: 'fig-bf-money-mult',
        steps: `Given:
• CRR = 0.04; c = 0.16; e = 0; ΔM0 = Tk. 500 crore

Step 1 (Simple Multiplier — No Cash Drain):
m_simple = [[1|0.04]] = 25.00
ΔM_simple = 25.00 × 500 = Tk. 12,500 crore

Step 2 (Real-World Multiplier — With Cash Drain c = 0.16):
m_real = [[1 + 0.16|0.04 + 0.16]] = [[1.16|0.20]] = 5.80
ΔM_real = 5.80 × 500 = Tk. 2,900 crore

Step 3 (Policy Insight):
• Cash hoarding shrinks the multiplier from **25.00 down to 5.80** — over **76% smaller**! (Check: if banks also held excess reserves e = 0.05, m drops further to [[1.16|0.25]] = 4.64.)

Answer: ==Simple m = 25 (Tk. 12,500 cr); With Cash Drain m = 5.80 (Tk. 2,900 cr)==`,
        shortcut: 'Always write `c` and `CRR` in **decimals** (4% = `0.04`, NOT `4`) before plugging into `[[1 + c|CRR + c]]`!'
      },
      {
        title: 'Example 2.2: Statutory CRR, SLR & Free Loanable Funds on NDTL',
        problem: '*(Illustrative)* A conventional scheduled bank holds **NDTL (Net Demand and Time Liabilities) of Tk. 10,000 crore**. Assume illustrative requirements: **CRR = 4%** (cash at BB, 0% interest) and **SLR = 13%** (approved liquid govt securities, separate from CRR). How much must be held in CRR, SLR, and how much remains **available for commercial loans**?',
        steps: `Given:
• NDTL = Tk. 10,000 crore
• CRR = 4% (illustrative); SLR = 13% (illustrative, separate from CRR)

Step 1 (Calculate Statutory Locks):
Required CRR = 0.04 × 10,000 = Tk. 400 crore (earns 0% at BB)
Required SLR = 0.13 × 10,000 = Tk. 1,300 crore (held in T-Bills/BGTBs/cash in vault)

Step 2 (Total Statutory Reserve Requirement):
Total Statutory Lock = 400 + 1,300 = Tk. 1,700 crore (17% of NDTL)

Step 3 (Net Funds Available for Commercial Lending):
Loanable Portion = 10,000 − 1,700 = Tk. 8,300 crore (83% of NDTL)
(Note: In practice, the bank also adheres to BB’s maximum Advance-to-Deposit Ratio, ADR.)

Answer: ==CRR = Tk. 400 cr; SLR = Tk. 1,300 cr; Available = Tk. 8,300 cr==`,
        shortcut: 'Remember: **CRR is interest-free cash at BB**, while **SLR is held in liquid earning govt securities** (T-Bills/BGTBs) + vault cash — both are computed on NDTL.'
      },
      {
        title: 'Example 2.3: Quantity Theory of Money (MV = PY) — Exact vs Approx Inflation',
        problem: 'Suppose broad money supply (`M`) grows by **12%**, real GDP (`Y`) grows by **5%**, and income velocity of money (`V`) remains **constant** (`g_V = 0%`). Compute **(a) the exact inflation rate (`π`)** and **(b) the linear approximation**.',
        steps: `Given:
• g_M = 0.12; g_Y = 0.05; g_V = 0

Step 1 (Exact Multiplicative Formula):
1 + π = [[(1 + 0.12)(1 + 0)|1 + 0.05]] = [[1.12|1.05]] = 1.066667
π_exact = (1.066667 − 1) × 100% = 6.67%

Step 2 (Linear Approximation):
π_approx = g_M + g_V − g_Y = 12% + 0% − 5% = 7.00%

Step 3 (Difference Check):
• The linear rule overstates exact inflation by 0.33 percentage points (7.00% − 6.67%).

Answer: ==Exact Inflation = 6.67% (Approx = 7.00%)==`,
        shortcut: 'On BIBM/BB AD written exams, **always show the exact fraction** `[[1.12|1.05]] − 1 = 6.67%` and mention the `7%` quick estimate!'
      },
      {
        title: 'Example 2.4: Fisher Equation — Exact Real Return on a Bank Deposit',
        problem: 'A depositor places Tk. 5,00,000 in a 1-year FDR paying a **nominal interest rate of 11.5%**. If CPI inflation averages **6.2%** over that year, calculate **(a) the exact real interest rate** and **(b) the approximate real interest rate**. Is the depositor gaining or losing purchasing power?',
        steps: `Given:
• i = 0.115 (11.5%); π = 0.062 (6.2%)

Step 1 (Exact Fisher Equation):
1 + r = [[1 + i|1 + π]] = [[1.115|1.062]] = 1.049906
r_exact = (1.049906 − 1) × 100% = 4.99%

Step 2 (Approximate Fisher Formula):
r_approx = i − π = 11.5% − 6.2% = 5.30%

Step 3 (Purchasing Power Verdict):
• Because i > π, the real interest rate is **positive (+4.99%)** — the depositor gains purchasing power! (Taxes on interest income reduce the after-tax real return further.)

Answer: ==Exact Real Rate = 4.99% (Approx = 5.30%) — Positive real return==`,
        shortcut: 'Note that when inflation is **higher** than the nominal FDR rate (`π > i`), the real return turns **negative** and savers quietly lose purchasing power.'
      },
      {
        title: 'Example 2.5: Interest Rate Corridor (IRC) Width & 3-Day Repo Cost',
        problem: '*(Illustrative MPS rates)* Suppose Bangladesh Bank sets a symmetric IRC with **Policy Repo = 9.50%**, **SDF Floor = 8.00%**, and **SLF Ceiling = 11.00%**. **(a)** What is the corridor half-spread and total width in basis points (bps)? **(b)** If a commercial bank borrows **Tk. 200 crore** via Repo for **3 days** (ACT/365 basis), how much interest does it owe BB?',
        diagram: 'fig-bf-monetary-irc',
        steps: `Given (Illustrative IRC):
• SLF = 11.00%; Policy Repo = 9.50%; SDF = 8.00%
• Principal = Tk. 200 crore; Tenor = 3 days (ACT/365)

Step 1 (Corridor Spread & Width in bps):
• Recall 1% = 100 basis points (bps).
• Half-spread (s) = 11.00% − 9.50% = 1.50% = 150 bps (and 9.50% − 8.00% = 150 bps).
• Total Width = 11.00% − 8.00% = 3.00% = 300 bps.

Step 2 (3-Day Repo Interest Cost):
Interest = 200 × 0.095 × [[3|365]] crore
= [[57|365]] crore = 0.156164 crore
Convert to Lakh (× 100): 15.62 lakh (Tk. 15,61,644)

Answer: ==Half-spread = ±150 bps (Width = 300 bps); 3-Day Repo Interest ≈ Tk. 15.62 lakh==`,
        shortcut: 'Master basis-point math: **100 bps = 1.00%**, **50 bps = 0.50%**, **25 bps = 0.25%**. And on money-market loans, convert crore to lakh by multiplying by **100** (`0.15616 cr = Tk. 15.62 lakh`)!'
      }
    ],
    setterTraps: [
      'Trap 1 (Vault Cash Inside M1): পরীক্ষায় প্রায়ই ভুল হয়—ব্যাংকের ভল্টে থাকা নগদ টাকা (Vault Cash) **M1-এর অংশ নয়**! Only currency **outside banks** enters M1 to prevent double counting.',
      'Trap 2 (Repo vs SDF/Reverse Repo Direction): **Repo INJECTS liquidity** (BB buys securities temporarily, lends cash to banks); **SDF / Reverse Repo ABSORBS liquidity** (banks park excess cash at BB).',
      'Trap 3 (Higher CRR = Higher or Lower Multiplier?): Raising CRR **shrinks** the money multiplier (`1/CRR` falls) — contractionary! Cutting CRR **expands** money supply.',
      'Trap 4 (IRC Floor vs Ceiling Swap): **SDF** is always the **FLOOR** (lower bound), and **SLF** is always the **CEILING** (upper bound) — never reverse them!',
      'Trap 5 (Linear vs Exact Fisher / MV=PY): When `g_M = 12%` and `g_Y = 5%`, `12 − 5 = 7%` is only an **approximation**; exact growth is `(1.12/1.05 − 1) = 6.67%`.',
      'Trap 6 (Quoting Live Policy Rates as Permanent Law): Never write a static Repo/SLF/CRR bps rate without noting "illustrative — check latest BB MPS", since rates shift every policy cycle!'
    ],
    uncommonFramework: `BB AD / Combined Bank SO Monetary Policy Essay Blueprint:
1. Diagnose the Macro Problem First: Specify whether inflation is demand-pull, cost-push (imported/FX), or deficit-monetized — rate hikes treat demand-pull best, not supply shocks alone.
2. Map the Tool to the IRC Diagram: Place SLF Ceiling, Policy Repo, Interbank Call Rate, and SDF Floor visually, distinguishing Quantitative vs Selective tools.
3. Trace the Transmission Chain Step-by-Step: Policy Rate ↑ → Call Money ↑ → Lending/Deposit Rates ↑ → Credit Growth ↓ + FX Inflow ↑ → Aggregate Demand & Inflation ↓ (note 6–18 month lag!).
4. Show Quantitative Backing: Cite m = (1+c)/(CRR+c), MV = PY, or Fisher exact real rate (even with clearly labeled illustrative inputs).
5. Flag Policy Coordination & Structural Friction: Mention fiscal deficits/crowding out, NPLs blunting rate transmission, and informal cash leakage (c).`,
    mcqs: [
      {
        q: 'In Bangladesh Bank’s Interest Rate Corridor (IRC), which rate serves as the LOWER bound (floor) for overnight interbank call money rates?',
        options: ['Bank Rate', 'SLF (Standing Lending Facility)', 'Call Money Ceiling', 'SDF (Standing Deposit Facility)'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Banks can park excess cash at BB at the **SDF (Reverse Repo) floor**, so no bank will lend overnight below SDF ⇒ ==SDF (Standing Deposit Facility)==.'
      },
      {
        q: 'Which rate acts as the UPPER bound (ceiling) of the Interest Rate Corridor?',
        options: ['SLF Rate', 'SDF Rate', 'CRR', '91-Day T-Bill Cut-Off'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Cash-short banks can borrow overnight from BB at the **SLF (Standing Lending Facility) ceiling**, capping interbank spikes ⇒ ==SLF Rate==.'
      },
      {
        q: 'Which item is EXCLUDED from Narrow Money (M1) to avoid double counting?',
        options: ['Currency held by households', 'Current account deposits', 'Demand portion of savings deposits', 'Vault cash held inside commercial banks'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'M1 = Currency **outside banks** + Demand deposits. **Vault cash inside commercial banks** is part of M0 reserves, NOT M1 ⇒ ==Vault cash held inside commercial banks==.'
      },
      {
        q: 'What distinguishes Broad Money (M2) from Narrow Money (M1)?',
        options: ['Time deposits (FDR, SND, term portion of savings)', 'Government bonds held by foreigners', 'Commercial banks’ paid-up capital', 'Gold reserves at BB'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '**M2 = M1 + Time Deposits** held in the scheduled banking system ⇒ ==Time deposits (FDR, SND, term portion of savings)==.'
      },
      {
        q: 'If CRR = 5% (0.05) with zero cash drain and zero excess reserves, what is the simple money multiplier?',
        options: ['5', '10', '25', '20'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'm = [[1|CRR]] = [[1|0.05]] = **20** ⇒ ==20==.'
      },
      {
        q: 'If CRR = 4% (0.04) and public currency-to-deposit ratio c = 0.21 (with e = 0), what is the real-world money multiplier?',
        options: ['4.84', '4.00', '5.00', '25.00'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'm = [[1 + c|CRR + c]] = [[1 + 0.21|0.04 + 0.21]] = [[1.21|0.25]] = **4.84** ⇒ ==4.84==.'
      },
      {
        q: 'When Bangladesh Bank sells Treasury Bills or BB Bills in an Open Market Operation (OMO), what happens immediately to Reserve Money (M0)?',
        options: ['M0 increases', 'M0 stays unchanged', 'CRR automatically drops to zero', 'M0 decreases (liquidity absorbed)'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Selling securities pulls cash out of the banking system into BB, **shrinking M0** and tightening liquidity ⇒ ==M0 decreases (liquidity absorbed)==.'
      },
      {
        q: 'Which of the following is a QUALITATIVE (selective) monetary policy tool?',
        options: ['Cash Reserve Ratio (CRR)', 'Open Market Operations (OMO)', 'Import LC Cash Margin Requirement', 'Policy Repo Rate'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'CRR, OMO, and Repo are economy-wide quantitative tools. **LC Margin Requirements** target specific products/sectors selectively ⇒ ==Import LC Cash Margin Requirement==.'
      },
      {
        q: 'Suppose a central bank increases its Policy Repo rate by 75 basis points (bps). By how many percentage points did it rise?',
        options: ['0.75%', '0.075%', '7.5%', '75%'],
        ans: 0,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '100 bps = 1.00%, so 75 bps = [[75|100]]% = **0.75 percentage points** ⇒ ==0.75%==.'
      },
      {
        q: 'In the Quantity Theory of Money (MV = PY), if M grows 10%, Y grows 4%, and V is constant, what is the EXACT inflation rate?',
        options: ['5.77%', '6.00%', '6.25%', '14.40%'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '1 + π = [[1.10|1.04]] = 1.05769 ⇒ π = **5.77%** (linear approx is 6.00%) ⇒ ==5.77%==.'
      },
      {
        q: 'A 1-year deposit pays 9.0% nominal interest while inflation is 10.0%. Using the exact Fisher equation, what is the real interest rate?',
        options: ['+1.00%', '−1.00%', '−1.10%', '−0.91%'],
        ans: 3,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '1 + r = [[1.09|1.10]] = 0.99091 ⇒ r = −0.00909 = **−0.91%** (negative real return!) ⇒ ==−0.91%==.'
      },
      {
        q: 'What does the term "Crowding Out Effect" describe in macroeconomics?',
        options: ['Excess bank branches reducing rural deposits', 'Heavy government borrowing pushing up interest rates and squeezing out private investment', 'Exporters exiting foreign markets due to subsidies', 'High cash hoarding in commercial vaults'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'When government deficits absorb limited domestic savings, interest rates rise and **private-sector capital expenditure gets crowded out** ⇒ ==Heavy government borrowing pushing up interest rates and squeezing out private investment==.'
      },
      {
        q: 'In a classic Keynesian "Liquidity Trap", which policy becomes much more effective at stimulating output?',
        options: ['Cutting nominal rates further below zero', 'Increasing CRR sharply', 'Expansionary fiscal policy (government spending)', 'Selling BB Bills via OMO'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'At near-zero interest rates, extra money is simply hoarded rather than lent out; **expansionary fiscal policy** injects direct aggregate demand ⇒ ==Expansionary fiscal policy (government spending)==.'
      },
      {
        q: 'A commercial bank borrows Tk. 100 crore via Repo at 8.76% p.a. for 5 days (ACT/365). What is the exact interest payable?',
        options: ['Tk. 10.00 lakh', 'Tk. 12.00 lakh', 'Tk. 14.50 lakh', 'Tk. 18.00 lakh'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Interest = 100 × 0.0876 × [[5|365]] crore = [[43.8|365]] crore = 0.12 crore = **Tk. 12.00 lakh** ⇒ ==Tk. 12.00 lakh==.'
      },
      {
        q: 'If households permanently shift from physical cash toward mobile banking and debit cards, what happens to the currency-to-deposit ratio (c) and the money multiplier (m)?',
        options: ['c rises, m rises', 'c falls, m rises', 'c falls, m falls', 'Both remain completely unchanged'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Digital payments reduce cash leakage (**c falls**), leaving more funds inside banks to multiply (**m rises**) ⇒ ==c falls, m rises==.'
      },
      {
        q: 'Which statement accurately contrasts CRR and SLR in Bangladesh?',
        options: ['CRR earns high market interest; SLR earns zero', 'CRR is held in cash at BB (0% interest); SLR is held in liquid assets like T-Bills/BGTBs', 'SLR applies only to foreign banks', 'CRR is computed on bank equity while SLR is on assets'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Both are computed on **NDTL**; **CRR** is interest-free cash parked at BB, whereas **SLR** holds liquid earning securities (T-Bills/BGTBs) + cash in vault ⇒ ==CRR is held in cash at BB (0% interest); SLR is held in liquid assets like T-Bills/BGTBs==.'
      },
      {
        q: 'What is meant by "Moral Suasion" in central banking?',
        options: ['Mandatory imprisonment for bank directors', 'Direct seizure of bank shares', 'Informal persuasion and advisory guidance from the central bank to commercial banks', 'Automatic tax surcharge on bank profits'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '**Moral suasion** uses the central bank’s authority and reputation to informally guide banks’ lending, pricing, or FX behavior without formal statute ⇒ ==Informal persuasion and advisory guidance from the central bank to commercial banks==.'
      },
      {
        q: 'If a bank has NDTL of Tk. 4,000 crore, CRR = 4%, and currently holds Tk. 190 crore cash at BB, how much Excess Reserve does it hold?',
        options: ['Tk. 10 crore', 'Tk. 20 crore', 'Tk. 30 crore', 'Tk. 40 crore'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Required CRR = 0.04 × 4,000 = Tk. 160 crore. Excess Reserve = 190 − 160 = **Tk. 30 crore** ⇒ ==Tk. 30 crore==.'
      },
      {
        q: 'How often does Bangladesh Bank formally announce its Monetary Policy Statement (MPS)?',
        options: ['Monthly', 'Quarterly', 'Semi-annually (twice a year)', 'Once every two years'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'BB traditionally releases its **Monetary Policy Statement (MPS) twice a year** (for Jan–Jun and Jul–Dec cycles) ⇒ ==Semi-annually (twice a year)==.'
      },
      {
        q: 'When a commercial bank creates a new loan by crediting the borrower’s current account, what kind of deposit is created?',
        options: ['Primary deposit', 'Derivative (secondary) deposit', 'Sinking fund deposit', 'Escrow treasury deposit'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Loans credited to borrower accounts create **derivative deposits**, directly expanding M1 and M2 ("loans create deposits") ⇒ ==Derivative (secondary) deposit==.'
      }
    ],
    written: [
      {
        q: 'With the help of the Interest Rate Corridor (IRC) diagram, explain how Bangladesh Bank manages the overnight interbank call money rate using Policy Repo, SDF (Reverse Repo), and SLF. Contrast Quantitative and Qualitative monetary policy tools in combating imported vs demand-pull inflation.',
        marks: 15,
        diagram: 'fig-bf-monetary-irc',
        framework: '1. Draw/label SLF Ceiling, Policy Repo, Interbank Call Rate & SDF Floor | 2. Explain arbitrage mechanism keeping call rate inside band | 3. Contrast Quantitative (Repo, CRR, SLR, OMO) vs Qualitative (LC margin, rationing, moral suasion) | 4. Note live bps must be checked in latest BB MPS.',
        modelAnswer: `1. Interest Rate Corridor (IRC) Mechanics:
• **Policy Rate (Repo — Center):** Target anchor signaling BB’s monetary stance (BB injects short-term liquidity against T-Bills/T-Bonds).
• **SDF Floor (Lower Bound):** Overnight deposit window where surplus banks park cash with BB. No bank lends in the call money market *below* SDF.
• **SLF Ceiling (Upper Bound):** Overnight lending window where deficit banks borrow from BB against collateral. No bank borrows in the call money market *above* SLF.
• Result: Profit-seeking arbitrage traps the volatile **interbank call money rate** firmly inside [SDF, SLF] around the Policy Repo. *(Always verify exact live bps from the latest BB MPS.)*

2. Quantitative vs Qualitative Tools for Inflation Types:
• **Demand-Pull Inflation** (excess aggregate demand): Best fought using **Quantitative tools** — raising Policy Repo/SDF/SLF, selling T-Bills/BB Bills via OMO, or raising CRR to compress the money multiplier (m = (1+c)/(CRR+c)).
• **Imported / Sectoral Inflation** (luxury imports, FX drain, hoarding): Broad rate hikes can damage productive SMEs and agriculture. **Qualitative (selective) tools** excel here — e.g., **75%–100% LC cash margins** on non-essential imports, sectoral credit caps, moral suasion, and targeted refinance lines for domestic food/energy production.

Answer: ==The IRC stabilizes short-term money-market rates, while pairing quantitative tightening with selective LC/credit controls tames inflation without choking essential output.==`
      },
      {
        q: 'Derive mathematically why the real-world money multiplier falls below 1/CRR. Using illustrative parameters (CRR = 4%, currency-deposit ratio c = 0.20, excess reserve ratio e = 0.01), compute (a) the simple multiplier, (b) the generalized multiplier, and (c) total M2 generated from ΔM0 = Tk. 1,000 crore. Explain two policy steps that raise the multiplier without cutting CRR.',
        marks: 15,
        diagram: 'fig-bf-money-mult',
        framework: '1. Define M0 = C + R and M = C + D | 2. Divide numerator & denominator by D to derive m = (1+c)/(r_d + e + c) | 3. Compute numerical parts cleanly | 4. Give 2 realistic policy levers lowering c or e.',
        modelAnswer: `Step 1 (Algebraic Derivation):
• Broad Money: M = C + D = (c + 1) D, where c = [[C|D]].
• Monetary Base: M0 = C + R_req + ER = (c + r_d + e) D, where r_d = CRR and e = [[ER|D]].
• Dividing M by M0:
m = [[M|M0]] = [[(1 + c) D|(r_d + e + c) D]] = [[1 + c|r_d + e + c]]
When c = 0 and e = 0, this collapses to the textbook simple multiplier [[1|CRR]].

Step 2 (Illustrative Computation — ΔM0 = Tk. 1,000 crore):
• (a) Simple Multiplier: [[1|0.04]] = **25.00** (potential M = Tk. 25,000 crore).
• (b) Generalized Multiplier: [[1 + 0.20|0.04 + 0.01 + 0.20]] = [[1.20|0.25]] = **4.80**.
• (c) Actual M2 Generated: 4.80 × 1,000 = ==Tk. 4,800 crore== (80.8% lower than simple potential!).

Step 3 (Two Policy Levers Raising m Without Cutting CRR):
1. **Expand Digital Payments & MFS/Agent Banking:** Cuts public cash hoarding (**c ↓**), keeping money inside deposit accounts to re-lend.
2. **Strengthen Interbank Liquidity & Payment Settlement (RTGS/IRC):** Reduces precautionary bank hoarding of excess reserves (**e ↓**).

Answer: ==Simple m = 25.00 vs Generalized m = 4.80 (ΔM2 = Tk. 4,800 crore); lowering c and e boosts credit transmission.==`
      },
      {
        q: 'Case Study (Fiscal–Monetary Conflict): A developing economy faces 9.5% inflation, a widening fiscal deficit of 6% of GDP, and falling FX reserves. The Finance Ministry borrows heavily by devolving unsold Treasury Bonds onto the Central Bank while the Central Bank raises its Policy Repo rate. Analyze this policy contradiction and prescribe a coordinated Monetary–Fiscal Policy Mix.',
        marks: 10,
        framework: '1. Explain how bond devolvement expands M0 directly (monetizing deficit) | 2. Contrast with contractionary Repo hike (push-pull contradiction) | 3. Address crowding out & FX channel | 4. Prescribe coordinated fiscal consolidation + market-based borrowing + tight credible MPS.',
        modelAnswer: `Diagnosis of Policy Contradiction:
• **Devolvement onto the Central Bank** injects fresh **high-powered Reserve Money (M0)** directly into government accounts ("printing money"), multiplying into M2 and **fueling inflation and Taka depreciation**.
• Simultaneously raising the **Policy Repo rate** tries to drain demand and defend the currency — leaving the central bank stepping on the **brake** while the Treasury slams the **accelerator**!

Secondary Risks:
• Shifting borrowing strictly to commercial banks avoids M0 printing but risks **crowding out** private-sector SME/industrial investment through soaring T-Bill/BGTB yields.

Coordinated Monetary–Fiscal Mix Prescription:
1. **Stop Central Bank Deficit Monetization:** Fund deficits solely from market-clearing T-Bill/BGTB auctions, non-bank institutional investors, and concessional external financing.
2. **Fiscal Consolidation:** Rationalize non-essential subsidies, broaden direct-tax (NBR) collection, and prioritize high-multiplier infrastructure completions.
3. **Credible Tight MPS & Flexible FX:** Keep real interest rates **positive** (i > π) inside a disciplined IRC to anchor inflation expectations, encourage remittances, and restore FX reserves.

Answer: ==Coordinated fiscal restraint plus market-based debt issuance is essential so monetary tightening succeeds without choking private credit.==`
      },
      {
        q: 'Differentiate M0, M1, M2, and M3 in terms of components, liquidity, and policy usefulness. Compute M1, M2, and M3 from the following illustrative data (Tk. crore): Currency Issued = 3,00,000; Bank Vault Cash = 20,000; Demand Deposits = 1,80,000; Bank Reserves at BB = 55,000; Time Deposits (FDR/DPS/Term) = 14,50,000; Non-Bank Post Office & Sanchayapatra = 3,90,000.',
        marks: 10,
        framework: '1. Separate Currency Outside Banks (Issued − Vault Cash) | 2. Compute M0, M1, M2, M3 cleanly step-by-step | 3. Note which aggregate is BB’s primary intermediate benchmark.',
        modelAnswer: `Step 1 (Currency Outside Banks):
Currency Outside Banks = 3,00,000 − 20,000 = Tk. 2,80,000 crore
*(Vault cash is held by commercial banks, NOT the non-bank public — exclude from M1!)*

Step 2 (Compute Aggregates — Tk. crore):
• **M0 (Reserve Money)** = Currency in Circulation (3,00,000) + Reserves at BB (55,000) = **3,55,000** *(note: total notes held outside BB plus banks' BB deposits; vault cash is part of currency in circulation).*
• **M1 (Narrow Money)** = Currency Outside Banks (2,80,000) + Demand Deposits (1,80,000) = ==4,60,000==
• **M2 (Broad Money)** = M1 (4,60,000) + Time Deposits (14,50,000) = ==19,10,000==
• **M3 (Total Liquidity)** = M2 (19,10,000) + Non-Bank Liquid Savings (3,90,000) = ==23,00,000==

Policy Usefulness Summary:
• **M0** measures the central bank’s direct footprint; **M1** tracks immediate transactions; **M2** serves as BB’s core broad-money program metric; **M3** monitors total household/corporate near-money liquidity including sovereign savings certificates.

Answer: ==M0 = Tk. 3,55,000 cr; M1 = Tk. 4,60,000 cr; M2 = Tk. 19,10,000 cr; M3 = Tk. 23,00,000 cr==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: Commercial Banking, Balance Sheet, Banker–Customer Law & KYC
  // =========================================================================
  {
    id: 'bf-ch3-commercial-banking-law',
    title: 'Chapter 3: Commercial Banking, Balance Sheet, Deposit Products, Banker–Customer Law & KYC',
    textbook: 'Tannan’s Banking Law & Practice • Shekhar & Shekhar • Contract Act 1872 • BFIU KYC Guidelines',
    basicsBn: 'Combined Bank SO, BB AD ও Private Bank MTO পরীক্ষায় Banker–Customer Law থেকে প্রতিবারই সরাসরি প্রশ্ন আসে! এখানে মনে রাখার সোনালি সূত্র: **Deposit = ব্যাংকের Liability**, আর **Loan = ব্যাংকের Asset**! এই অধ্যায়ে Bank Balance Sheet (`Assets = Liabilities + Equity`), Deposit Products (Current, Savings, SND, FDR, DPS ও CASA Cost of Funds), Banker–Customer Legal Relationships (Debtor–Creditor, Bailor–Bailee, Agent, Trustee, Pledger), Banker’s Rights (General Lien — Sec 171 Contract Act, Right of Set-Off, Clayton’s Rule), Duties (Secrecy — **Tournier’s 4 Exceptions**, Honouring Cheques), Garnishee Order ও KYC/e-KYC/AML সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Commercial Bank Balance Sheet, Earnings Assets & Off-Balance-Sheet Items',
        body: 'Unlike a manufacturing firm whose inventory and factories dominate assets, a commercial bank is a **highly leveraged financial intermediary** holding mostly **financial assets** funded predominantly by **customer deposits**.',
        diagram: 'fig-bf-money-mult',
        bullets: [
          'Fundamental Accounting Identity: `Assets = Liabilities + Shareholders’ Equity`. Typical banks carry **8–12× financial leverage** (Equity is roughly 8%–12% of total assets, compared to 40%–60% for industrial firms).',
          'Why Deposits Are Liabilities & Loans Are Assets: A customer deposit represents cash the bank **owes back** to the depositor → **Liability**. A disbursed loan represents a contractual claim to receive principal + interest → **Asset**.',
          'Asset Liquidity Hierarchy (Most → Least Liquid): (1) **Primary Reserves** (cash in vault + CRR balances at BB), (2) **Secondary Reserves** (T-Bills, BGTBs, reverse repo/call money lent), (3) **Earning Loans & Advances** (highest yield, least liquid, biggest balance-sheet line), (4) **Fixed Assets** (branches, ATMs, IT servers).',
          'Liabilities & Funding Mix: **Core Deposits** (Current, Savings, SND, FDR, DPS — lowest cost & stickiest funding), **Wholesale Borrowings** (call money, Repo/SLF, subordinated Tier-2 bonds, offshore lines), and **Shareholders’ Equity** (Paid-Up Capital, Statutory Reserve, Retained Earnings).',
          'Off-Balance-Sheet (OBS) Contingent Items: **Letters of Credit (LCs)**, **Bank Guarantees (BGs)**, **Forward FX Contracts**, and **undrawn credit commitments** do not sit on the balance sheet until triggered, yet they generate **fee/commission income** AND carry **credit risk** (converted to RWA under Basel III!).',
          'Bank Profitability Chain: `ROE = ROA × Equity Multiplier (Assets / Equity)`. **Net Interest Margin (NIM)** measures core spread profitability per taka of **earning assets**.'
        ]
      },
      {
        heading: 'Deposit Products: CASA, SND, FDR, DPS & Cost-of-Funds Dynamics',
        body: 'Managing **cost of funds** separates highly profitable banks from weak ones. Banks aggressively chase **CASA deposits** (**Current Account + Savings Account**) to fund higher-yielding corporate and retail loans cheaply.',
        bullets: [
          'Current Deposit (CD / Demand Account): Designed for businesses with **unlimited daily transactions**, **0% interest**, full cheque/OD access, and instant withdrawal on demand. Cheapest funding source for banks!',
          'Savings Bank Deposit (SB): Targeted at individuals/households; pays modest interest (typically computed on daily/monthly minimum balance), allows cheques, and carries reasonable withdrawal frequency limits.',
          'Special Notice Deposit (SND): Short-term corporate/institutional interest-bearing deposit requiring **prior notice** (typically **7 to 30 days**) before large withdrawals; bridges idle corporate cash between payroll and vendor payments.',
          'Fixed Deposit Receipt (FDR / Term Deposit): Lump-sum deposit locked for a fixed tenor (**1, 3, 6, 12, 24, 36 months**) paying **highest retail interest**. Strictly **non-negotiable** receipt (cannot be endorsed to third parties via cheque), though eligible as **loan collateral (SOD/lien)**.',
          'Deposit Pension Scheme (DPS / Recurring Deposit): Monthly fixed instalment savings plan (e.g., 3, 5, 7, 10 years) building **compound wealth** for salaried households and students — provides banks predictable long-term sticky funding.',
          'Foreign Currency (FC), NRB & NFAs: **RFCD** (Resident Foreign Currency Deposit), **NFCD** (Non-Resident FC), **FC Accounts**, and **Tk. 10/50/100 No-Frill Accounts (NFAs)** expand funding diversity and remittance channels.'
        ]
      },
      {
        heading: 'Banker–Customer Legal Relationships Across Transactions',
        body: 'The legal relationship between a banker and customer is **not static** — it **switches instantly** depending on which service the customer is using. Identifying the exact primary pair (who is Debtor vs Creditor, Bailor vs Bailee, etc.) is one of the highest-frequency Bank SO/BB AD questions.',
        bullets: [
          'General Deposit Account (Banker = DEBTOR, Customer = CREDITOR): When you deposit Tk. 10,000, ownership of those physical notes passes to the bank, which merely **owes** you Tk. 10,000 on demand! Unlike a normal debt, the **creditor (customer) must demand repayment** at the right branch during banking hours.',
          'Loan / Overdraft Account (Banker = CREDITOR, Customer = DEBTOR): The polarity flips completely — the customer owes principal plus interest to the bank.',
          'Safe Custody of Valuables (Banker = BAILEE, Customer = BAILOR): Leaving sealed envelopes, wills, or jewellery packages for **safe custody** creates a **Bailment** (Indian/BD **Contract Act 1872, Sec 148**). The bank holds possession *only*, **never ownership**, and must return the **exact same item**!',
          'Safe Deposit Locker (Banker = LESSOR, Customer = LESSEE): Renting a vault locker creates a **landlord–tenant (Lessor–Lessee)** lease relationship (dual key control); generally the bank does **not** know the contents inside.',
          'Collection of Cheques, Standing Orders & Bill Payments (Banker = AGENT, Customer = PRINCIPAL): Acting on customer mandate to collect dividend warrants, pay utility bills, or execute remittances creates an agency relationship.',
          'Trust / Escrow & Pledged Collateral: Managing earmarked funds for minors/insolvent estates makes Banker = **Trustee** (Customer = **Beneficiary**). Handing over shares/goods as security for a loan makes Customer = **Pledger (Pawnor)** and Banker = **Pledgee (Pawnee)**; **Hypothecation** leaves possession with the borrower!'
        ]
      },
      {
        heading: 'Banker’s Rights: General Lien, Set-Off, Appropriation & Clayton’s Rule',
        body: 'Banking law grants banks powerful implied and statutory rights to recover dues **without rushing to court**, balanced by strict rules prohibiting misuse of earmarked or trust funds.',
        bullets: [
          'Right of General Lien (Section 171, Contract Act 1872): Allows a banker to **retain goods/securities** bailed in the ordinary course of banking until **all general debts** due from the customer are cleared — **UNLESS** there is a contract to the contrary! *Crucial exception:* **NO lien** on **safe custody items**, **locker contents**, **specific-purpose deposits**, or **trust accounts**.',
          'Lien vs Pledge vs Hypothecation vs Mortgage: **Lien** = right to *retain* possession (usually **no automatic right of sale** without notice, though banker’s lien is considered an *implied pledge* for negotiable securities!). **Pledge** = possession transferred + right to sell after notice (movable). **Hypothecation** = possession *stays* with borrower (inventory/vehicles). **Mortgage** = transfer of interest in **immovable** property (land/building).',
          'Right of Set-Off (Combining Accounts): Allows a bank to **merge two or more accounts held in the same name and same right** (debiting a credit balance to clear an overdue debit balance). Conditions: (1) Debts must be **certain, mutual, and currently due** (not future/contingent!), (2) **same capacity/right** (cannot set off a **trust** account or joint account against a personal debt!).',
          'Right of Appropriation (Contract Act 1872, Sec 59–61): When a debtor owing *multiple* debts makes a partial payment: (1) **Debtor’s express direction** governs first (**Sec 59**); (2) if silent, **Creditor (bank)** may apply it to any lawful debt including time-barred debt (**Sec 60**); (3) if neither chooses, payment discharges debts **in chronological order** (**Sec 61**).',
          'Clayton’s Rule (Devaynes v Noble, 1816 — Running Accounts): In an active running **Current / Cash Credit / Overdraft** account, **"first money in pays the first money out" (FIFO)**. Crucial exam trap: On the **death or insolvency of a partner / guarantor**, the bank MUST **STOP / BREAK the account** immediately — otherwise new deposits erase the dead partner’s old debt while new withdrawals create *unsecured* debt against surviving partners only!',
          'Right to Charge Interest, Commission & Incidental Fees: Banks possess an implied right to charge reasonable agreed **compound interest, ledger fees, and service commissions** as disclosed in their **Schedule of Charges (SOC)**.'
        ]
      },
      {
        heading: 'Banker’s Duties: Secrecy (Tournier’s 4 Exceptions) & Honouring Cheques',
        body: 'The banker’s two foundational duties — **maintaining customer secrecy** and **honouring properly drawn cheques** — carry severe civil damages and reputational penalties when breached.',
        bullets: [
          'Statutory Duty of Secrecy (Tournier v National Provincial Bank, 1924): Extends **even after an account is closed**, covering balances, transactions, securities, and creditworthiness obtained in the banking relationship.',
          'Tournier’s 4 Classic Exceptions (Memorize ALL 4!): (1) **Compulsion by Law** (Court order, BB/BFIU/NBR statutory notice, Police/ACC investigation under proper order), (2) **Duty to the Public** (e.g., treason, national security threat, war), (3) **Bank’s Own Interest** (suing a defaulting borrower to recover a loan — naming exact amount owed), (4) **Express or Implied Consent of the Customer** (e.g., giving a credit reference at customer’s request).',
          'Duty to Honour Cheques (NI Act 1881, Sec 31): Mandatory iff: (1) **sufficient clear funds** exist, (2) cheque is **properly drawn** (date, words = figures, valid signature), (3) presented within **validity period (6 months in BD)** during banking hours, and (4) **no legal bar** (stop payment, death, insolvency, garnishee order).',
          'Wrongful Dishonour ("Smaller the Cheque, Larger the Damages!"): If a bank mistakenly bounces a **trader/business customer’s** cheque despite sufficient funds, courts award **substantial/exemplary damages** for loss of commercial reputation — even without proving exact loss!',
          'When Bank MUST Refuse Payment (Duty to Dishonour): Customer **countermand / stop-payment** written order, notice of **customer’s death**, **insolvency / bankruptcy** petition, **insanity**, **Garnishee / Attachment Order**, reported **lost/stolen** cheque, or **material alteration** without full drawer signature.',
          'Stale vs Post-Dated Cheques: A **stale cheque** (older than **6 months** from issue date in Bangladesh) is returned unpaid; a **post-dated cheque** (dated in the future) must NOT be paid before the stated date — paying early exposes the bank to liability if drawer stops payment or goes bankrupt before that date.'
        ]
      },
      {
        heading: 'Garnishee Orders, Attachment Orders, KYC/e-KYC & AML/CFT',
        body: 'Legal freeze orders and **Anti-Money Laundering / Combating Financing of Terrorism (AML/CFT)** rules sit at the heart of modern bank operations compliance in Bangladesh.',
        bullets: [
          'Garnishee Order (Court Freeze — Civil Procedure Code): Court order issued at the request of a **judgment creditor** directing a bank (**garnishee**) to **freeze and attach funds** owed to the **judgment debtor**. Served in two stages: **Order Nisi** (freezes account & asks bank to show cause) → **Order Absolute** (commands payment to court).',
          'Garnishee Scope & Priority Trap: Attaches **only clear credit balances existing at the exact moment of service** (does *not* attach **future deposits**, **joint accounts** for one person’s debt, **trust accounts**, or **undrawn OD limits**!). Crucially, the bank’s **Right of Set-Off** for matured debts **takes priority over** a Garnishee Order!',
          'Tax / NBR Attachment Order vs Garnishee Order: An **Attachment Order** issued by the **Income Tax authority (NBR)** attaches *not only* existing balances *but also* **subsequent future deposits** arriving in the account until tax arrears are paid!',
          'KYC & Customer Due Diligence (CDD / EDD / e-KYC): **Know Your Customer** verifies identity (NID/Passport), address, source of funds, and **Transaction Profile (TP)** (`Expected Monthly Deposits/Withdrawals`). High-risk accounts and **PEPs (Politically Exposed Persons)** require **Enhanced Due Diligence (EDD)** and senior management approval.',
          'e-KYC Guidelines (Bangladesh Bank / BFIU): Paperless digital onboarding verifying live photo + NID against **Election Commission database** via OCR/biometrics — categorized into **Simplified e-KYC** (low-value caps) and **Regular e-KYC**.',
          'STR vs CTR Reporting (MLPA 2012): **CTR (Cash Transaction Report)** is **objective / threshold-based** (automatic report for cash deposits/withdrawals ≥ **Tk. 10 lakh** in a single account in a single day — submitted monthly to BFIU!). **STR (Suspicious Transaction Report)** is **judgment-based** (NO minimum amount — even Tk. 5,000 if behavior contradicts TP; submitted **immediately**!). *Strict rule:* **NEVER tip off** the customer about an STR!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Commercial Bank Balance Sheet & Off-Balance-Sheet Structure',
        headers: ['Side / Category', 'Line Item', 'Liquidity / Yield Profile', 'Key Exam Classification'],
        rows: [
          ['Asset (Primary Res.)', 'Cash in Vault + CRR at BB', 'Highest liquidity / 0% yield', 'Statutory reserve anchor'],
          ['Asset (Secondary Res.)', 'T-Bills, BGTBs, Call Money Lent', 'High liquidity / moderate yield', 'Counts toward SLR'],
          ['Asset (Core Earning)', 'Loans & Advances (Corp/SME/Ret)', 'Lowest liquidity / highest yield', 'Largest asset line (creates NPL risk)'],
          ['Asset (Fixed)', 'Premises, ATMs, Core Banking IT', 'Illiquid / non-earning', 'Fixed operational base'],
          ['Liability (Low Cost)', 'Current & Savings Dep. (CASA)', 'Volatile/sticky / 0–3% cost', 'Bank OWES depositors!'],
          ['Liability (High Cost)', 'FDR, DPS & Term Deposits', 'Predictable / higher cost', 'Main stable funding pool'],
          ['Liability (Wholesale)', 'Borrowings (Repo, Call, Tier-2)', 'Rate-sensitive / market cost', 'Bridges liquidity gaps'],
          ['Shareholders’ Equity', 'Paid-Up Cap + Stat. Res. + Ret. Earn.', 'Permanent loss absorber', 'Typically 8–12% of Assets'],
          ['Off-Balance-Sheet', 'Letters of Credit (LC) & Guarantees', 'Fee income / contingent', 'Converted to RWA for Basel III'],
          ['Off-Balance-Sheet', 'Forward FX & Undrawn Credit Lines', 'Hedging / fee income', 'Not shown in Assets = Liab + Eq']
        ]
      },
      {
        title: 'Table 3.2: Commercial Bank Deposit Products Comparison Matrix',
        headers: ['Product', 'Target Customer', 'Interest Level', 'Key Features / Restrictions'],
        rows: [
          ['Current Deposit (CD)', 'Businesses / Corporates', '0% (No interest)', 'Unlimited transactions; OD facility; core CASA'],
          ['Savings Deposit (SB)', 'Individuals / Households', 'Low–Moderate', 'Limited frequent withdrawals; part of CASA'],
          ['SND (Short Notice)', 'Corporates / Institutions', 'Low–Moderate', 'Requires 7–30 days prior withdrawal notice'],
          ['FDR (Fixed / Term)', 'Individuals / Firms', 'Highest retail', 'Fixed tenor; non-negotiable receipt; SOD collateral'],
          ['DPS (Recurring)', 'Salaried / Small Savers', 'High (compound)', 'Fixed monthly instalments over 3–10 years'],
          ['RFCD / NFCD', 'Travellers / Expatriates', 'FC Benchmark', 'Foreign currency denominated; hedges Taka risk'],
          ['No-Frill (Tk. 10/50/100)', 'Farmers / Unbanked', 'Standard SB', 'Zero minimum balance & zero service fees'],
          ['School / Student A/C', 'Minors (via guardian)', 'SB + Incentives', 'Financial literacy & future banking pipeline']
        ]
      },
      {
        title: 'Table 3.3: Banker–Customer Legal Relationships & Priority Rights',
        headers: ['Transaction / Service', 'Banker’s Role', 'Customer’s Role', 'General Lien Allowed?'],
        rows: [
          ['Cash Deposit (CD/SB/FDR)', 'Debtor', 'Creditor', 'N/A (Set-Off applies)'],
          ['Bank Loan / Overdraft', 'Creditor', 'Debtor', 'Yes (on general securities)'],
          ['Safe Custody (Sealed Box)', 'Bailee', 'Bailor', 'NO (Sec 171 exception!)'],
          ['Safe Deposit Locker', 'Lessor', 'Lessee', 'NO (landlord–tenant lease)'],
          ['Cheque / Bill Collection', 'Agent', 'Principal', 'Yes (on proceeds if general)'],
          ['Standing Order / Remittance', 'Agent', 'Principal', 'NO (specific mandate)'],
          ['Trust / Escrow Account', 'Trustee', 'Beneficiary', 'NO (fiduciary separation!)'],
          ['Pledged Goods / Shares', 'Pledgee (Pawnee)', 'Pledger (Pawnor)', 'Specific/implied right to sell'],
          ['Garnishee Order Service', 'Garnishee', 'Judgment Debtor', 'Set-Off beats Garnishee!']
        ]
      }
    ],
    formulas: [
      {
        name: 'Bank Balance Sheet Identity',
        eq: 'Total Assets = Total Liabilities + Shareholders’ Equity',
        note: 'Deposits are liabilities; loans and T-Bills are assets; LCs/BGs sit off-balance-sheet.'
      },
      {
        name: 'CASA Ratio',
        eq: 'CASA Ratio = [[Current Deposits + Savings Deposits|Total Deposits]] × 100%',
        note: 'Higher CASA ratio lowers weighted-average cost of funds and shields NIM during rate hikes.'
      },
      {
        name: 'Weighted-Average Cost of Deposits (WACD)',
        eq: 'WACD = ∑ (w_i × r_i)',
        note: 'Where w_i is the share of deposit type i in total deposits and r_i is its annual interest cost.'
      },
      {
        name: 'Net Interest Income (NII)',
        eq: 'NII = Interest Income − Interest Expense',
        note: 'Core operating margin of a commercial bank before fees, provisions, and operating costs.'
      },
      {
        name: 'Net Interest Margin (NIM)',
        eq: 'NIM = [[Net Interest Income|Average Earning Assets]] × 100%',
        note: 'Key bank profitability ratio; excludes non-earning fixed assets and cash-in-vault.'
      },
      {
        name: 'Net Interest Spread',
        eq: 'Spread = [[Interest Income|Earning Assets]] − [[Interest Expense|Interest-Bearing Liabilities]]',
        note: 'Differs from NIM whenever Earning Assets ≠ Interest-Bearing Liabilities (due to equity/0% current deps).'
      },
      {
        name: 'Equity Multiplier (Financial Leverage)',
        eq: 'EM = [[Total Assets|Total Equity]]',
        note: 'Connects ROA to ROE directly: ROE = ROA × EM.'
      },
      {
        name: 'Advance-to-Deposit Ratio (ADR)',
        eq: 'ADR = [[Total Loans & Advances|Total Deposits]] × 100%',
        note: 'Regulated ceiling by BB to prevent aggressive illiquidity (separate caps for conventional vs Islamic banks).'
      },
      {
        name: 'FDR Compound Maturity Value',
        eq: 'A = P (1 + [[r|m]])^(m × t)',
        note: 'P = principal, r = annual nominal rate, m = compounding frequency per year (e.g., 4 quarterly), t = years.'
      },
      {
        name: 'DPS Recurring Deposit Future Value (Annuity Due)',
        eq: 'FV = R × [[(1 + i)^n − 1|i]] × (1 + i)',
        note: 'Used when monthly instalment R is deposited at the START of each month for n months at monthly rate i = r/12.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 3.1: Balance Sheet Identity, Equity Multiplier & DuPont ROE Link',
        problem: '*(Illustrative)* Meghna Bank PLC holds **Total Assets of Tk. 5,000 crore**, funded by **Customer Deposits of Tk. 4,100 crore** and **Wholesale Borrowings of Tk. 400 crore**. Annual **Net Profit after Tax is Tk. 60 crore**. Compute **(a) Shareholders’ Equity**, **(b) Equity Multiplier (EM)**, **(c) ROA**, and **(d) ROE**.',
        diagram: 'fig-bf-money-mult',
        steps: `Given:
• Total Assets = Tk. 5,000 cr
• Liabilities = Deposits (4,100) + Borrowings (400) = Tk. 4,500 cr
• Net Income = Tk. 60 cr

Step 1 (Shareholders’ Equity):
Equity = Assets − Liabilities = 5,000 − 4,500 = Tk. 500 crore

Step 2 (Equity Multiplier — Leverage):
EM = [[5,000|500]] = 10.0×

Step 3 (ROA & ROE):
ROA = [[60|5,000]] × 100% = 1.20%
ROE = [[60|500]] × 100% = 12.00%
(Check DuPont: ROA × EM = 1.20% × 10 = 12.00% ✓)

Answer: ==Equity = Tk. 500 cr; EM = 10×; ROA = 1.20%; ROE = 12.00%==`,
        shortcut: 'Notice why banks earn **12%–15% ROE** from a tiny **1.0%–1.5% ROA**: massive **10× leverage** amplifies both profits **and** loan-loss shocks!'
      },
      {
        title: 'Example 3.2: CASA Ratio & Weighted-Average Cost of Deposits (WACD)',
        problem: '*(Illustrative)* A bank’s Tk. 2,000 crore deposit book consists of **Current Deposits = Tk. 300 cr (0%)**, **Savings Deposits = Tk. 700 cr (3.0%)**, and **FDR/Term Deposits = Tk. 1,000 cr (9.0%)**. Compute **(a) CASA Ratio**, **(b) Annual Interest Cost**, and **(c) WACD**. If the bank shifts Tk. 200 cr from FDR into Current Deposits, find the new WACD.',
        steps: `Given:
• Total Deposits = 300 + 700 + 1,000 = Tk. 2,000 cr

Step 1 (CASA Ratio):
CASA = [[300 + 700|2,000]] × 100% = [[1,000|2,000]] × 100% = 50.0%

Step 2 (Current WACD):
Annual Interest = (300 × 0) + (700 × 0.03) + (1,000 × 0.09)
= 0 + 21 + 90 = Tk. 111 crore
WACD = [[111|2,000]] × 100% = 5.55%

Step 3 (Shift Tk. 200 cr from 9% FDR to 0% Current):
• New Annual Savings = 200 × 0.09 = Tk. 18 crore
• New Interest = 111 − 18 = Tk. 93 crore
• New WACD = [[93|2,000]] × 100% = 4.65% (saves 90 bps instantly!)

Answer: ==CASA = 50%; Initial WACD = 5.55%; New WACD = 4.65% (saves Tk. 18 cr/yr)==`,
        shortcut: 'Every **10% shift** of total deposits from 9% FDR to 0% Current cuts WACD by **0.90% (90 bps)** straight to the bottom line!'
      },
      {
        title: 'Example 3.3: Net Interest Margin (NIM) vs Net Interest Spread',
        problem: '*(Illustrative)* Surma Bank reports **Average Earning Assets = Tk. 4,000 crore** yielding **10.50%**, and **Interest-Bearing Liabilities = Tk. 3,600 crore** costing **6.00%** (the Tk. 400 cr gap is funded by interest-free equity & current accounts). Calculate **(a) NII**, **(b) Interest Spread**, and **(c) NIM**. Explain why NIM exceeds Spread.',
        steps: `Given:
• Earning Assets = Tk. 4,000 cr @ 10.50%
• Interest-Bearing Liabilities = Tk. 3,600 cr @ 6.00%

Step 1 (Net Interest Income):
Interest Income = 4,000 × 0.105 = Tk. 420 crore
Interest Expense = 3,600 × 0.060 = Tk. 216 crore
NII = 420 − 216 = Tk. 204 crore

Step 2 (Spread vs NIM):
Interest Spread = 10.50% − 6.00% = 4.50%
NIM = [[204|4,000]] × 100% = 5.10%

Step 3 (Why NIM > Spread by 60 bps?):
• Because Tk. 400 cr (10% of Earning Assets) is **free funding** (0% interest)!
• Check bonus: 10% × 6.00% = 0.60% (60 bps) → 4.50% + 0.60% = 5.10% ✓

Answer: ==NII = Tk. 204 cr; Spread = 4.50%; NIM = 5.10%==`,
        shortcut: 'Remember: **NIM > Spread** whenever a bank funds earning assets partially with **free equity or 0% Current Deposits**.'
      },
      {
        title: 'Example 3.4: Clayton’s Rule (FIFO Appropriation) in a Running Account',
        problem: 'Mr. Karim holds a running **Cash Credit / Current** account with the following chronological entries: **Jan 1:** Overdraft (Debit) Tk. 40,000; **Jan 10:** Overdraft (Debit) Tk. 30,000; **Jan 15:** Deposit (Credit) Tk. 50,000; **Jan 20:** Overdraft (Debit) Tk. 25,000. On Jan 12, Partner B gave notice of **death**. If the bank **forgot to break the account**, what portion of the **old pre-Jan 12 debt** remains unpaid by Jan 20 under **Clayton’s Rule**?',
        steps: `Given (Account NOT broken on Jan 12):
• Pre-death debits (old partnership debt):
  - Debt 1 (Jan 1): Tk. 40,000
  - Debt 2 (Jan 10): Tk. 30,000 (Total old debt = Tk. 70,000)

Step 1 (Apply Jan 15 Credit of Tk. 50,000 via FIFO):
• First pays off Debt 1 (Jan 1): Tk. 40,000 → **FULLY EXTINGUISHED** (remaining credit = Tk. 10,000).
• Next applies Tk. 10,000 toward Debt 2 (Jan 10): 30,000 − 10,000 = Tk. 20,000 left!

Step 2 (Record Jan 20 New Debit of Tk. 25,000):
• Total balance owed now = 20,000 + 25,000 = Tk. 45,000.
• HOWEVER, under Clayton’s Rule, **Partner B’s estate is liable ONLY for the Tk. 20,000** old balance! The new Tk. 25,000 is chargeable **only to surviving partners**.

Answer: ==Old Debt Remaining = Tk. 20,000 (Tk. 50,000 wiped out by FIFO deposit)==`,
        shortcut: 'This proves why banks **MUST instantly freeze ("break") the running account** on death/insolvency of a partner or guarantor and route new business through a separate fresh account!'
      },
      {
        title: 'Example 3.5: Garnishee Order vs Banker’s Right of Set-Off Priority',
        problem: 'A bank receives a court **Garnishee Order Nisi for Tk. 2,00,000** against customer Mr. Rahman at **11:00 AM**. At that exact moment, Mr. Rahman’s Current Account holds **Tk. 2,50,000** clear balance, and he owes the bank a **matured, overdue personal loan of Tk. 90,000**. Later at **2:00 PM**, Mr. Rahman deposits **Tk. 60,000** in cash. Determine **(a)** how much the bank retains under **Set-Off**, **(b)** how much is **attached** by the Garnishee Order, and **(c)** the status of the 2:00 PM deposit.',
        steps: `Given at 11:00 AM (Moment of Service):
• Current Account Clear Balance = Tk. 2,50,000
• Overdue Matured Loan = Tk. 90,000 (certain & currently due!)
• Garnishee Order = Tk. 2,00,000

Step 1 (Apply Right of Set-Off FIRST — Takes Priority!):
• Because the Tk. 90,000 loan is **already matured and due** (same right/name), Set-Off supersedes the Garnishee Order.
• Bank retains: Tk. 90,000 (loan fully cleared).
• Remaining free balance = 2,50,000 − 90,000 = Tk. 1,60,000.

Step 2 (Apply Garnishee Order Nisi):
• Order asks for Tk. 2,00,000, so the ENTIRE remaining **Tk. 1,60,000** is attached/frozen! (Tk. 40,000 shortfall remains unsatisfied.)

Step 3 (Treatment of 2:00 PM Subsequent Deposit of Tk. 60,000):
• A **Garnishee Order does NOT attach future deposits** received after service!
• Therefore, the Tk. 60,000 cash deposit is **NOT attached** (contrast: an **NBR Tax Attachment Order** *would* attach subsequent deposits!).

Answer: ==Set-Off = Tk. 90,000; Attached = Tk. 1,60,000; 2:00 PM Deposit (Tk. 60,000) = NOT Attached==`,
        shortcut: 'Priority golden rule: **Matured Banker’s Set-Off > Garnishee Order > Subsequent Normal Cheques**, and **Garnishee = snapshot at service time** (never captures later deposits)!'
      }
    ],
    setterTraps: [
      'Trap 1 (Debtor–Creditor Reversal): সাধারণ মানুষ ভাবে ব্যাংক সবসময় Creditor—ভুল! When you **deposit money**, **Bank = DEBTOR** and **Customer = CREDITOR**. It flips only when the bank gives you a loan!',
      'Trap 2 (Safe Custody vs Locker Relationship): Safe Custody (sealed packet) = **Bailor–Bailee** (NO lien!). Safe Deposit Locker = **Lessor–Lessee** (landlord–tenant, NO lien!).',
      'Trap 3 (Garnishee vs Tax Attachment Order): A **court Garnishee Order** attaches ONLY the balance existing **at the moment of service**; an **NBR Tax Attachment Order** also captures **subsequent future deposits**!',
      'Trap 4 (CTR vs STR Threshold): **CTR** has a fixed threshold (**≥ Tk. 10 lakh** cash in 1 day per account); **STR** has **NO minimum taka threshold** — even Tk. 2,000 if suspicious, and **NEVER tip off** the customer!',
      'Trap 5 (Hypothecation vs Pledge Possession): In **Pledge**, possession shifts to the bank; in **Hypothecation**, **possession stays with the borrower** (e.g., working-capital inventory or vehicles).',
      'Trap 6 (Set-Off on Future/Joint/Trust Debts): Right of Set-Off applies **only to certain, matured, mutual debts** in the **same capacity** — NEVER touch a trust account or a joint account for one holder’s personal loan!'
    ],
    uncommonFramework: `BIBM / Combined Bank SO Legal Case-Study Attack Framework:
1. Identify the Exact Legal Pair: Label Banker–Customer relationship first (Debtor–Creditor / Bailee–Bailor / Lessor–Lessee / Agent–Principal / Trustee–Beneficiary).
2. Cite the Controlling Case or Statute: Contract Act 1872 Sec 171 (Lien), Sec 59–61 (Appropriation), Clayton’s Rule (1816), Tournier v National Provincial Bank (1924), NI Act 1881 Sec 31, MLPA 2012.
3. Run the Exception / Priority Test: Check whether Safe Custody/Trust bars Lien, whether Set-Off beats Garnishee, or whether a Tournier exception legally authorizes disclosure.
4. Separate Timing Explicitly: Stamp exact dates/hours (before vs after service of Garnishee Order or death of partner).
5. Conclude With Actionable Bank Compliance Advice: Tell the branch manager *precisely* what to pay, freeze, break, report (STR/CTR to BFIU), or disclose — zero vagueness!`,
    mcqs: [
      {
        q: 'When a customer deposits cash into a regular Savings Account, what is the primary legal relationship between the bank and the customer?',
        options: ['Debtor and Creditor', 'Creditor and Debtor', 'Lessor and Lessee', 'Bailee and Bailor'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'The bank owes deposited money back on demand, so **Bank = Debtor** and **Customer = Creditor** ⇒ ==Debtor and Creditor==.'
      },
      {
        q: 'When a customer rents a Safe Deposit Locker at a bank branch, what legal relationship is created?',
        options: ['Lessor and Lessee', 'Bailor and Bailee', 'Pledger and Pledgee', 'Trustee and Beneficiary'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'A locker rental leases physical vault space under dual keys, creating a **Lessor (Bank) – Lessee (Customer)** relationship ⇒ ==Lessor and Lessee==.'
      },
      {
        q: 'Leaving a sealed jewellery box with a bank purely for safe custody creates which legal relationship?',
        options: ['Debtor and Creditor', 'Agent and Principal', 'Lessor and Lessee', 'Bailor and Bailee'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Under **Section 148 of the Contract Act 1872**, safe custody transfers possession without ownership → **Customer = Bailor, Bank = Bailee** ⇒ ==Bailor and Bailee==.'
      },
      {
        q: 'Under Section 171 of the Contract Act 1872, on which item can a bank NOT exercise its Right of General Lien?',
        options: ['Items deposited strictly for Safe Custody', 'Share certificates left for general security', 'Proceeds of general bills collected', 'Unrestricted commercial negotiable instruments'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'General lien is **barred** on **safe custody items**, lockers, specific-purpose deposits, and trust accounts ⇒ ==Items deposited strictly for Safe Custody==.'
      },
      {
        q: 'Which landmark 1924 legal case established the banker’s duty of secrecy and its four exceptions?',
        options: ['Devaynes v Noble (Clayton’s Case)', 'Salomon v Salomon & Co.', 'Donoghue v Stevenson', 'Tournier v National Provincial and Union Bank of England'],
        ans: 3,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '**Tournier v National Provincial Bank (1924)** established the banker’s secrecy duty plus **4 exceptions**: law compulsion, public duty, bank’s interest, and customer consent ⇒ ==Tournier v National Provincial and Union Bank of England==.'
      },
      {
        q: 'Which of the following is NOT one of Tournier’s 4 recognized exceptions to banker–customer secrecy?',
        options: ['Curiosity of a business competitor asking for a client’s balance', 'Compulsion by law (court/statutory order)', 'Duty to the public (national security)', 'Express or implied consent of the customer'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'The 4 exceptions are law compulsion, public duty, bank’s own interest, and customer consent — **never** a competitor’s inquiry ⇒ ==Curiosity of a business competitor asking for a client’s balance==.'
      },
      {
        q: 'Why must a bank immediately "break" (freeze) a partnership’s running Cash Credit account upon notice of a partner’s death?',
        options: ['To earn double interest immediately', 'To transfer funds to BSEC automatically', 'Because Garnishee Order forces it', 'To stop Clayton’s Rule (FIFO) from wiping out the deceased partner’s estate liability via new deposits'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Under **Clayton’s Rule (FIFO)**, subsequent deposits pay off old pre-death debits first while new withdrawals become recoverable only from surviving partners ⇒ ==To stop Clayton’s Rule (FIFO) from wiping out the deceased partner’s estate liability via new deposits==.'
      },
      {
        q: 'Which characteristic distinguishes a Hypothecation charge from a Pledge?',
        options: ['Under Hypothecation, possession of movable goods stays with the borrower', 'Hypothecation applies only to land/buildings', 'Pledge applies only to immovable property', 'Hypothecation prohibits all commercial loans'],
        ans: 0,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Both cover movable goods: **Pledge** transfers possession to the bank, whereas **Hypothecation** leaves physical possession with the borrower ⇒ ==Under Hypothecation, possession of movable goods stays with the borrower==.'
      },
      {
        q: 'A bank receives a court Garnishee Order for Tk. 1,50,000 when the customer’s balance is Tk. 2,00,000 and an overdue matured loan of Tk. 80,000 is unpaid. How much does the Garnishee Order attach?',
        options: ['Tk. 2,00,000', 'Tk. 1,50,000', 'Tk. 1,20,000', 'Tk. 80,000'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Bank exercises **Set-Off first** for the matured Tk. 80,000 loan, leaving 2,00,000 − 80,000 = **Tk. 1,20,000** attached by the Garnishee Order ⇒ ==Tk. 1,20,000==.'
      },
      {
        q: 'How does an NBR Tax Attachment Order differ from a standard court Garnishee Order?',
        options: ['Tax Attachment ignores existing balances', 'Garnishee Order applies only to FDRs', 'Tax Attachment requires customer consent', 'Tax Attachment also captures subsequent future deposits until tax arrears clear'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'A court Garnishee Order is a snapshot at service time; an **NBR Tax Attachment Order** captures **both existing and future deposits** ⇒ ==Tax Attachment also captures subsequent future deposits until tax arrears clear==.'
      },
      {
        q: 'Which statement accurately contrasts CTR (Cash Transaction Report) and STR (Suspicious Transaction Report) under BFIU rules?',
        options: ['CTR has no threshold; STR triggers at Tk. 10 lakh', 'CTR is threshold-based (≥ Tk. 10 lakh single-day cash per account); STR has NO minimum threshold', 'Both require tipping off the customer immediately', 'Neither is submitted to BFIU'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '**CTR ≥ Tk. 10 lakh** cash in a single day/account (objective rule); **STR** is judgment-based with **zero minimum amount** and strict **no-tipping-off** rule ⇒ ==CTR is threshold-based (≥ Tk. 10 lakh single-day cash per account); STR has NO minimum threshold==.'
      },
      {
        q: 'What is the legal maximum validity period of a cheque from its issue date in Bangladesh before it becomes "stale"?',
        options: ['3 months', '6 months', '9 months', '12 months'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'In Bangladesh, a cheque becomes **stale** and unpaid after **6 months** from the date written on it ⇒ ==6 months==.'
      },
      {
        q: 'If a bank wrongfully dishonours a business trader’s cheque despite sufficient clear funds, legal doctrine holds:',
        options: ['Zero damages apply unless the cheque exceeds Tk. 1 lakh', 'Smaller the cheque, larger the damages (substantial exemplary damages for reputation)', 'Only nominal Tk. 100 fine applies', 'The customer loses the account permanently'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Bouncing a small cheque damages a trader’s credit disproportionately: courts follow **"smaller the cheque, larger the damages"** ⇒ ==Smaller the cheque, larger the damages==.'
      },
      {
        q: 'Which deposit account sits on the Bank’s Balance Sheet as an ASSET?',
        options: ['Current Deposit', 'Fixed Deposit Receipt (FDR)', 'Deposit Pension Scheme (DPS)', 'None — all customer deposits are Liabilities'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Every customer deposit (CD, SB, SND, FDR, DPS) represents money owed to customers — hence a **Liability**, never an asset ⇒ ==None — all customer deposits are Liabilities==.'
      },
      {
        q: 'A bank has Current Deposits = Tk. 400 cr, Savings Deposits = Tk. 800 cr, and Term/FDR = Tk. 1,800 cr. What is its CASA Ratio?',
        options: ['25%', '33.3%', '40%', '60%'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Total = 400 + 800 + 1,800 = 3,000 cr. CASA = [[400 + 800|3,000]] × 100% = [[1,200|3,000]] × 100% = **40%** ⇒ ==40%==.'
      },
      {
        q: 'A bank has ROA = 1.15% and Equity Multiplier = 12×. What is its Return on Equity (ROE)?',
        options: ['10.4%', '12.0%', '13.8%', '15.2%'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'ROE = ROA × EM = 1.15% × 12 = **13.8%** ⇒ ==13.8%==.'
      },
      {
        q: 'Net Interest Income (NII) is Tk. 180 crore on Average Earning Assets of Tk. 3,000 crore. What is the bank’s Net Interest Margin (NIM)?',
        options: ['4.5%', '5.0%', '6.0%', '7.5%'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'NIM = [[180|3,000]] × 100% = **6.0%** ⇒ ==6.0%==.'
      },
      {
        q: 'Which of the following is an OFF-Balance-Sheet (OBS) item for a commercial bank?',
        options: ['Cash in Vault', 'Agricultural Term Loan', 'Issued Bank Guarantee / Letter of Credit', 'Savings Deposits'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Issued **LCs and Bank Guarantees** are contingent commitments earning fee income outside `Assets = Liab + Equity` until invoked ⇒ ==Issued Bank Guarantee / Letter of Credit==.'
      },
      {
        q: 'What does "Enhanced Due Diligence (EDD)" under KYC/AML specifically target?',
        options: ['All Tk. 10 farmer accounts', 'High-risk customers such as Politically Exposed Persons (PEPs) and complex cross-border clients', 'Only government salary accounts', 'ATM balance inquiries'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '**EDD** requires deeper source-of-wealth checks and senior management sign-off for high-risk profiles including **PEPs** ⇒ ==High-risk customers such as Politically Exposed Persons (PEPs) and complex cross-border clients==.'
      },
      {
        q: 'Which account requires a corporate depositor to give prior notice (commonly 7–30 days) before making large withdrawals?',
        options: ['Current Deposit', 'SND (Special Notice Deposit)', 'Demand Draft', 'School Savings Account'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '**SND (Special Notice Deposit)** pays interest on short-term corporate cash subject to prior notice before withdrawal ⇒ ==SND (Special Notice Deposit)==.'
      }
    ],
    written: [
      {
        q: 'Analyze the dual legal roles of a banker using concrete examples across (a) Deposit vs Loan, (b) Safe Custody vs Safe Deposit Locker, and (c) Pledge vs Hypothecation. Explain the four exceptions to banker’s secrecy laid down in Tournier v National Provincial Bank (1924).',
        marks: 15,
        framework: '1. State exact polarity for all 3 pairs clearly | 2. Link Contract Act 1872 (Sec 148 & Sec 171) where applicable | 3. List and briefly illustrate all 4 Tournier secrecy exceptions + confidentiality after account closure.',
        modelAnswer: `1. Switching Legal Relationships:
• **(a) Deposit vs Loan:** Cash deposit makes **Bank = Debtor / Customer = Creditor** (bank owns cash, owes sum on demand). A loan reverses this to **Bank = Creditor / Customer = Debtor**.
• **(b) Safe Custody vs Locker:** Safe custody of sealed packets = **Bailee (Bank) / Bailor (Customer)** under Contract Act Sec 148 (**no General Lien**). Locker rental = **Lessor (Bank) / Lessee (Customer)** lease contract (**no possession knowledge, no Lien**).
• **(c) Pledge vs Hypothecation:** Both secure movable goods. In **Pledge**, possession shifts to the bank with sale right after notice. In **Hypothecation**, possession stays with the borrower (e.g., working-capital stock).

2. Tournier’s 4 Exceptions to Secrecy (1924):
Secrecy extends even **after account closure**, except under:
1. **Compulsion by Law:** Court order, BB/BFIU/ACC statutory notice.
2. **Duty to the Public:** Threats to national security or wartime trading with the enemy.
3. **Bank’s Own Interest:** Disclosing exact overdue amount when suing a defaulter or enforcing a guarantee.
4. **Express or Implied Consent of Customer:** Giving a bank credit reference or sharing status with a customer-authorized auditor.

Answer: ==A banker’s legal role changes transaction-by-transaction, and confidentiality yields only to Tournier’s four strictly bounded exceptions.==`
      },
      {
        q: 'Legal Case Study: On Monday at 10:30 AM, Branch Manager of Apex Bank receives a Court Garnishee Order Nisi for Tk. 3,00,000 against Mr. Alam. At 10:30 AM, Mr. Alam holds: (i) Individual Current A/C = Tk. 2,80,000; (ii) Joint A/C with wife = Tk. 2,00,000; (iii) Matured overdue personal loan = Tk. 1,00,000; (iv) Unmatured car loan due next year = Tk. 1,50,000. At 1:00 PM, Mr. Alam deposits Tk. 90,000 cash. State exactly what amount is frozen, retained, and untouched, justifying every decision legally.',
        marks: 10,
        framework: '1. Evaluate Set-Off for matured vs unmatured loans | 2. Exclude joint account (no mutuality/same right) | 3. Freeze exact post-set-off individual balance | 4. Rule out 1:00 PM subsequent deposit (contrast briefly with NBR Tax Attachment).',
        modelAnswer: `Decision & Legal Reasoning:
1. **Matured Overdue Loan (Tk. 1,00,000):** Right of **Set-Off takes priority over a Garnishee Order** for debts already **certain and currently due**. Bank retains **Tk. 1,00,000** immediately.
2. **Unmatured Car Loan (Tk. 1,50,000):** **NO Set-Off allowed!** Future/not-yet-due debts cannot be set off against present balances.
3. **Individual Current A/C Remainder:** Tk. 2,80,000 − Tk. 1,00,000 = ==Tk. 1,80,000 frozen/attached== by the Garnishee Order Nisi (leaving Tk. 1,20,000 of the Tk. 3,00,000 order unsatisfied).
4. **Joint A/C With Wife (Tk. 2,00,000):** **UNTOUCHED (Tk. 0 attached)** — lacks the same-name/same-right requirement; a single spouse’s debt cannot attach a joint account.
5. **1:00 PM Cash Deposit (Tk. 90,000):** **UNTOUCHED (Tk. 0 attached)** — a court Garnishee Order applies only as a snapshot at service time (unlike an **NBR Tax Attachment Order**, which captures future deposits too).

Answer: ==Retained (Set-Off) = Tk. 1,00,000; Frozen (Garnishee) = Tk. 1,80,000; Untouched = Tk. 2,00,000 Joint A/C + Tk. 90,000 New Deposit.==`
      },
      {
        q: 'Balance Sheet & Profitability Case Study (Illustrative): Bengal Bank PLC has Total Assets Tk. 8,000 cr (Earning Assets Tk. 6,800 cr @ 10.2%), Deposits Tk. 6,400 cr (Current Tk. 960 cr @ 0%, Savings Tk. 1,920 cr @ 3.0%, FDR Tk. 3,520 cr @ 8.5%), Borrowings Tk. 800 cr @ 9.0%, and Equity Tk. 800 cr. Operating costs & tax equal Tk. 150 cr. Calculate (a) CASA Ratio, (b) WACD, (c) NII & NIM, and (d) ROA & ROE.',
        marks: 10,
        diagram: 'fig-bf-money-mult',
        framework: '1. Verify Assets = Deposits + Borrowings + Equity | 2. Compute CASA & weighted deposit interest | 3. Add borrowing interest to get NII & NIM | 4. Subtract Tk. 150 cr for Net Profit, then ROA & ROE.',
        modelAnswer: `Check Identity: 6,400 + 800 + 800 = 8,000 cr ✓

(a) CASA Ratio:
CASA = [[960 + 1,920|6,400]] × 100% = [[2,880|6,400]] × 100% = ==45.00%==

(b) Weighted-Average Cost of Deposits (WACD):
Deposit Interest = (960 × 0) + (1,920 × 0.03) + (3,520 × 0.085)
= 0 + 57.60 + 299.20 = Tk. 356.80 cr
WACD = [[356.80|6,400]] × 100% = ==5.575%==

(c) NII & NIM:
Interest Income = 6,800 × 0.102 = Tk. 693.60 cr
Borrowing Interest = 800 × 0.09 = Tk. 72.00 cr
Total Interest Expense = 356.80 + 72.00 = Tk. 428.80 cr
NII = 693.60 − 428.80 = ==Tk. 264.80 cr==
NIM = [[264.80|6,800]] × 100% = ==3.89%==

(d) Net Income, ROA & ROE:
Net Profit = 264.80 − 150.00 = Tk. 114.80 cr
ROA = [[114.80|8,000]] × 100% = ==1.435%==
ROE = [[114.80|800]] × 100% = ==14.35%== (Check: 1.435% × 10 EM = 14.35% ✓)

Answer: ==CASA 45%, WACD 5.58%, NII Tk. 264.8 cr, NIM 3.89%, ROA 1.44%, ROE 14.35%==`
      },
      {
        q: 'Distinguish between KYC, CDD, EDD, and e-KYC under BFIU guidelines in Bangladesh. A newly opened student account (declared monthly income Tk. 15,000) suddenly receives Tk. 18 lakh in cash deposits from three unknown districts and immediately transfers Tk. 17.5 lakh abroad/via MFS. Identify the exact AML red flags, CTR/STR obligations, and the "no tipping-off" rule.',
        marks: 10,
        framework: '1. Define KYC / CDD / EDD / e-KYC cleanly | 2. Contrast CTR (≥ Tk. 10 lakh) vs STR (no threshold) | 3. List red flags (TP mismatch, layering, rapid pass-through) | 4. Prescribe exact BFIU reporting & secrecy action.',
        modelAnswer: `1. KYC Framework Hierarchy:
• **KYC (Know Your Customer):** Holistic onboarding & monitoring framework (NID verification, source of funds, Transaction Profile/TP).
• **CDD (Customer Due Diligence):** Standard baseline verification for normal-risk accounts.
• **EDD (Enhanced Due Diligence):** Stricter source-of-wealth checks and senior approval for **high-risk clients / PEPs**.
• **e-KYC:** Digital onboarding verifying live photo & NID against EC database (Simplified low-cap vs Regular e-KYC).

2. Red Flags Identified:
• Severe **Transaction Profile (TP) mismatch** (Tk. 18 lakh vs Tk. 15,000 declared monthly income!).
• Geographic dispersion (unknown third-party cash deposits from 3 districts).
• Classic **placement → layering / rapid pass-through** (Tk. 17.5 lakh pushed out immediately leaving minimal balance).

3. Mandatory AML Compliance Actions (MLPA 2012):
• **CTR (Cash Transaction Report):** Triggered automatically because single-day cash ≥ **Tk. 10 lakh** (if deposited on one day) — submitted monthly to **BFIU**.
• **STR (Suspicious Transaction Report):** MUST be filed **immediately** with **BFIU** via the bank’s **CAMLCO** (no minimum amount required!).
• **No Tipping-Off Rule:** Staff are **strictly prohibited by law** from informing, warning, or hinting to the student or third parties that an STR is being filed or investigated!

Answer: ==File immediate STR (plus CTR if ≥ Tk. 10 lakh same-day cash) to BFIU via CAMLCO while strictly obeying the statutory no-tipping-off ban.==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Negotiable Instruments Act 1881, Letter of Credit (UCP 600) & Trade Finance
  // =========================================================================
  {
    id: 'bf-ch4-negotiable-lc-trade-finance',
    title: 'Chapter 4: Negotiable Instruments Act 1881, Letter of Credit (UCP 600), Incoterms 2020 & SWIFT',
    textbook: 'NI Act 1881 • ICC UCP 600 (2007) • Incoterms 2020 • BIBM Foreign Exchange & Trade Finance',
    basicsBn: 'বাংলাদেশের যেকোনো ব্যাংক (BB AD, Combined Bank SO, MTO, BIBM) পরীক্ষায় **NI Act 1881 (Section 138 চেক ডিসঅনার সহ)** এবং **Letter of Credit (UCP 600)** সবচেয়ে গুরুত্বপূর্ণ ও বাস্তবমুখী অধ্যায়! মনে রাখবেন UCP 600-এর মূলমন্ত্র: **“Banks deal in DOCUMENTS only, NOT in goods or services!”** আর Section 138 চেক ডিসঅনারের সময়সীমা **৩০–৩০–১ (Notice 30 দিন → Grace 30 দিন → Case Filing 1 মাস)** এবং সর্বোচ্চ শাস্তি **১ বছরের কারাদণ্ড বা চেকের ৩ গুণ জরিমানা**! এই অধ্যায়ে PN/BoE/Cheque, Crossing, Endorsement, HDC, UCP 600, Back-to-Back/Standby/Revolving/Red Clause LC, Shipping Documents, Incoterms 2020 (EXW/FOB/CFR/CIF/DPU/DDP) ও SWIFT MT700 সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Negotiable Instruments Act 1881: PN, BoE & Cheque Fundamentals',
        body: 'The **Negotiable Instruments Act 1881** governs transferable written promises and orders to pay money. A true negotiable instrument confers **better title** on a *Holder in Due Course* (free from prior defects) via simple delivery (bearer) or endorsement + delivery (order).',
        bullets: [
          'Promissory Note (PN — Section 4): Unconditional written **PROMISE** to pay a certain sum of money to (or to the order of) a specified person or bearer. **2 parties:** **Maker** (debtor) and **Payee** (creditor). Does **not** require acceptance; **cannot** be made payable to bearer on demand (central bank note monopoly!).',
          'Bill of Exchange (BoE — Section 5): Unconditional written **ORDER** signed by the drawer directing a specific person (drawee) to pay a certain sum. **3 parties:** **Drawer** (creditor/seller), **Drawee/Acceptor** (debtor/buyer), and **Payee**. Usance bills require **acceptance** + **3 days of grace** (*no grace days* on demand/at-sight bills!).',
          'Cheque (Section 6): Special **Bill of Exchange** drawn ONLY on a **specified banker** and ALWAYS **payable on demand**. Does **not** require acceptance or grace days, **can be crossed**, and expires (**stale**) after **6 months** in Bangladesh.',
          'Negotiability Exception — FDR & Money Receipts: An **FDR (Fixed Deposit Receipt)** is marked *"Not Transferable / Not Negotiable"* — it is **NOT** a negotiable instrument (cannot pass free title via endorsement!).',
          'Essential Legal Traits: (1) Written & signed, (2) **Unconditional** promise/order, (3) **Certain sum** of money only, (4) Definite payee/bearer, and (5) Presumption of **consideration** (Sec 118).',
          'Holder (Sec 8) vs Holder in Due Course (HDC — Sec 9): A **Holder** merely has lawful possession and right to receive payment. An **HDC** acquires the instrument **(i) for valuable consideration**, **(ii) before maturity**, and **(iii) in good faith without notice of defect** — gaining title **free from prior defects** (even if a prior holder stole a bearer cheque!).'
        ]
      },
      {
        heading: 'Cheque Crossing, Endorsement Types & Material Alteration',
        body: 'Crossing protects a cheque against theft or wrongful encashment over the counter by forcing payment **exclusively through a bank account**. Endorsement transfers ownership of an **order** instrument to a new payee.',
        bullets: [
          'Open (Uncrossed) vs Crossed Cheque: An **open cheque** can be cashed directly across the bank counter; a **crossed cheque** bears two parallel transverse lines and **can only be credited to a bank account**.',
          'General Crossing vs Special Crossing: **General Crossing** (two parallel lines, with/without *" & Co."*) = payable through **any** bank. **Special Crossing** (names a specific bank, e.g., *"Sonali Bank PLC"*) = payable **only through that named bank**.',
          '"Account Payee Only" vs "Not Negotiable": **"A/C Payee Only"** is a strict directive to the collecting bank to credit **ONLY the named payee’s account** (ends practical transferability). **"Not Negotiable"** removes *negotiability* (transferee gets *no better title* than transferor — *"nemo dat quod non habet"*) while keeping the cheque *transferable*!',
          'Major Types of Endorsement: **Blank/General** (signature only — turns *order* into *bearer*!), **Special/Full** (names endorsee), **Restrictive** (*"Pay X only"* — stops further transfer), **Sans Recourse** (endorser avoids liability if dishonoured), and **Conditional / Facultative**.',
          'Material Alteration (Section 87): Any unauthorized change affecting **date, amount, payee name, crossing, or interest rate** voids the instrument against prior parties who did not consent — unless authenticated by the **drawer’s full signature**.',
          'Paying vs Collecting Banker Statutory Protection: Paying bank is protected on **good-faith payment in due course** (**Sec 85**); collecting bank is protected against conversion **iff** it collects a **crossed cheque in good faith and without negligence** for a **KYC-verified customer** (**Sec 131**).'
        ]
      },
      {
        heading: 'Dishonour of Cheques & Section 138 NI Act 1881 Criminal Procedure',
        body: 'Under **Section 138 of the NI Act 1881** (as applicable in Bangladesh), bouncing a cheque for **insufficient funds** or **exceeding arrangement** is a **criminal offense** carrying strict statutory deadlines. Memorize the exact **30 – 30 – 1 Month** clock!',
        bullets: [
          'Step 1 — Presentation & Return Memo: Cheque must be presented within its **6-month validity**; on dishonour, the bank issues a formal **Cheque Return Memo** stating the reason (e.g., *"Insufficient Funds"*).',
          'Step 2 — 30-Day Written Demand Notice: The payee/holder **must serve a written demand notice** to the drawer **within 30 days** of receiving the bank’s dishonour information.',
          'Step 3 — 30-Day Payment Grace Period: The drawer gets **30 days from receipt of the notice** to settle the cheque amount. If paid, **no offense survives**! If unpaid, the *cause of action* crystallizes on Day 31.',
          'Step 4 — 1-Month Court Filing Window: The payee must file the criminal complaint in the competent court (Session Judge trial / Magistrate filing) **within 1 month** from expiry of the 30-day grace period.',
          'Statutory Penalty (Sec 138): Conviction carries **imprisonment up to 1 year**, OR a **fine up to 3 times (thrice) the cheque amount**, OR **both**! Realized fines compensate the complainant up to the cheque’s face value.',
          'Mandatory Appeal Pre-Deposit (Sec 138A): To file an appeal against a Sec 138 conviction, the convicted drawer must deposit **not less than 50% of the dishonoured cheque amount** in court!'
        ]
      },
      {
        heading: 'Documentary Letter of Credit (UCP 600): Parties & Core Principles',
        body: 'International trade suffers from **trust asymmetry**: exporters refuse to ship before payment, and importers refuse to pay before receiving goods. A **Documentary Letter of Credit (LC)**, governed by the **ICC’s UCP 600** (effective **1 July 2007**, 39 Articles), solves this by substituting **bank creditworthiness** for buyer creditworthiness.',
        diagram: 'fig-bf-lc-trade',
        bullets: [
          '4 Core Parties to an LC: (1) **Applicant** (Importer / Buyer), (2) **Issuing / Opening Bank** (Buyer’s bank — assumes primary payment liability!), (3) **Beneficiary** (Exporter / Seller), and (4) **Advising Bank** (Seller’s country bank — authenticates LC without payment undertaking). Optional: **Confirming Bank** (adds *second* payment guarantee!), **Negotiating Bank**, **Reimbursing Bank**.',
          'Golden Rule 1 — Autonomy / Independence Principle (UCP 600 Art. 4): An LC is a **separate transaction** from the underlying sales contract. Even if goods arrive defective, the Issuing Bank **must pay** if the **documents comply** — buyer disputes are settled separately!',
          'Golden Rule 2 — Doctrine of Strict Compliance / Documents Only (Art. 5): **"Banks deal with documents, and not with goods, services, or performance."** Even minor spelling/quantity/port discrepancies entitle a bank to reject documents.',
          '5-Banking-Day Rule (UCP 600 Art. 14(b)): Issuing, confirming, or nominated banks have a **maximum of 5 banking days** following the day of presentation to determine if documents constitute a **complying presentation** (*"reasonable time"* from UCP 500 was replaced by a hard 5 days!).',
          'Discrepancy Options & Waiver: When documents have discrepancies, the bank can: (1) refuse and issue a single **refusal notice** (Art. 16), (2) seek **Applicant’s waiver** (bank still retains discretion!), or (3) negotiate **"under reserve"**.',
          'Bangladesh Trade Controls: Importers open LCs via authorized dealers (**AD banks**) backed by **IRC (Import Registration Certificate)**, **LCA** / **EXP** forms, and **BB’s Online Import/Export Monitoring System**.'
        ]
      },
      {
        heading: 'Specialized Types of Letters of Credit (UCP 600 / ISP98)',
        body: 'Exporters, RMG manufacturers, and infrastructure contractors choose tailored LC structures depending on **credit terms, cash-flow timing, and sovereign risk**.',
        bullets: [
          'Revocable vs Irrevocable LC (UCP 600 Art. 3): Under **UCP 600**, **ALL LCs are irrevocable by default** — cannot be amended or cancelled without consent of Issuing Bank, Confirming Bank (if any), and Beneficiary! (Revocable LCs are obsolete under UCP 600.)',
          'Confirmed vs Unconfirmed LC: **Confirmed LC** adds an independent payment undertaking by a **Confirming Bank** (usually in the exporter’s country), shielding the exporter from **both Issuing Bank failure AND importer-country sovereign/FX risk**.',
          'Sight LC vs Usance (Deferred) LC: **Sight LC** pays immediately upon complying presentation. **Usance / Deferred LC** (commonly **90/120/180 days** from B/L date) grants the importer trade credit; exporter can cash out early via **Bill Discounting / UPAS** (**Usance Payable at Sight**).',
          'Back-to-Back (BTB) LC: Backbone of **Bangladesh’s RMG sector!** Exporter pledges a **Master Export LC** to its bank to open a **local/foreign BTB Import LC** for buying raw yarn, fabrics, and accessories (typical limit ~**70%–75% of Master LC net FOB value**).',
          'Red Clause & Green Clause LC: **Red Clause LC** (*packing credit*) allows the exporter to draw **unsecured pre-shipment cash advances** (historically typed in red ink). **Green Clause LC** adds **warehouse storage** insurance/receipt collateral before shipment.',
          'Revolving, Transferable & Standby LC (SBLC): **Revolving LC** automatically reinstates its value for repeat shipments; **Transferable LC** (Art. 38) allows the *first beneficiary* (middleman) to transfer credit **once only** to a second supplier; **Standby LC (SBLC — ISP98/UCP 600)** acts as a **default performance guarantee** triggered only if the applicant fails!'
        ]
      },
      {
        heading: 'Shipping Documents, Incoterms 2020 & SWIFT Messaging',
        body: 'Executing a clean LC demands exact harmony across shipping documents, **ICC Incoterms 2020** (defining **cost vs risk transfer points**), and encrypted **SWIFT** messages between banks.',
        bullets: [
          'Bill of Lading (B/L — Sea) vs Airway Bill (AWB — Air): **Clean On-Board B/L** is the **MOST critical** trade document because it serves **3 legal roles**: (1) Receipt of goods, (2) Evidence of contract of carriage, and (3) **Document of Title** (*negotiable if drawn "to order"*!). **AWB / Railway Receipt** is **NOT** a negotiable document of title.',
          'Other Essential Trade Documents: **Commercial Invoice** (must match LC currency, value & goods description exactly), **Packing List** (weights/cartons), **Certificate of Origin (COO)** (unlocks GSP/tariff relief — e.g., EPB/Chamber), **Insurance Policy/Certificate** (often **110% of CIF**), and **Inspection/Phytosanitary Certificate**.',
          'Incoterms 2020 (11 Rules — ICC): **7 Any-Mode Rules** (`EXW, FCA, CPT, CIP, DAP, DPU, DDP` — note **DPU** *Delivered at Place Unloaded* replaced DAT in 2020!) + **4 Sea/Inland Waterway Rules** (`FAS, FOB, CFR, CIF`).',
          'EXW vs FOB vs CFR vs CIF vs DDP: **EXW** = minimum seller obligation (factory gate); **FOB** (*Free On Board*) = risk transfers **on board vessel** at loading port; **CFR** = seller pays freight to destination port (**risk STILL transfers at loading port!**); **CIF** = CFR + minimum marine insurance (**ICC Clause C**; CIP 2020 mandates higher **Clause A**!); **DDP** = maximum seller obligation (clears import duty at buyer’s door!).',
          'Core SWIFT MT7xx & MT1xx Codes: **SWIFT** (Society for Worldwide Interbank Financial Telecommunication, HQ **La Hulpe, Belgium**) sends authenticated financial messages (**MT700** = Issue Documentary Credit; **MT707** = Amendment; **MT710** = Advice of third-bank LC; **MT730** = Acknowledgement; **MT750** = Discrepancy Advice; **MT103** = Single Customer Credit Transfer).',
          'ISO 20022 Modernization: Global SWIFT cross-border payments are migrating from legacy **MT** format toward structured XML **ISO 20022 (`MX`)** messages for richer AML/compliance data.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Promissory Note vs Bill of Exchange vs Cheque (NI Act 1881)',
        headers: ['Feature', 'Promissory Note (Sec 4)', 'Bill of Exchange (Sec 5)', 'Cheque (Sec 6)'],
        rows: [
          ['Nature', 'Unconditional PROMISE', 'Unconditional ORDER', 'Unconditional ORDER on Bank'],
          ['Parties', '2 (Maker, Payee)', '3 (Drawer, Drawee, Payee)', '3 (Drawer, Bank, Payee)'],
          ['Drawee Identity', 'N/A (Maker pays)', 'Any specified person/firm', 'ONLY a specified Banker'],
          ['Acceptance Needed?', 'No', 'Yes (for usance bills)', 'No'],
          ['Payable on Demand?', 'Not bearer on demand', 'Can be sight or usance', 'ALWAYS on demand'],
          ['Crossing Allowed?', 'No', 'No', 'Yes (General/Special/A/C Payee)'],
          ['3 Days of Grace?', 'Yes (if time/usance)', 'Yes (if time/usance)', 'NO grace days'],
          ['Stale Period (BD)', 'Limitation law applies', 'Maturity governs', '6 months from issue date'],
          ['Sec 138 Criminal Case?', 'No', 'No (civil remedy)', 'YES (1 yr / 3× fine)']
        ]
      },
      {
        title: 'Table 4.2: Major Types of Letters of Credit (UCP 600 / ISP98)',
        headers: ['LC Type', 'Key Mechanism', 'Primary Risk Mitigated', 'Common Bangladesh Use Case'],
        rows: [
          ['Irrevocable LC', 'Default under UCP 600 Art. 3', 'Unilateral cancellation', 'All standard import/export LCs'],
          ['Confirmed LC', '2nd bank adds payment guarantee', 'Issuing bank & country risk', 'High-risk / emerging-market exports'],
          ['Sight LC', 'Immediate pay on complying docs', 'Seller cash-flow delay', 'Urgent raw materials / commodities'],
          ['Usance / Deferred LC', 'Pays after 90/120/180 days', 'Buyer working-capital gap', 'Industrial machinery / yarn imports'],
          ['Back-to-Back (BTB)', 'Backed by Master Export LC', 'Exporter working capital', 'RMG yarn, fabric & accessories'],
          ['UPAS LC', 'Supplier paid at sight; buyer later', 'Combines seller speed & credit', 'Power, capital goods, textile inputs'],
          ['Revolving LC', 'Auto-renews value/period', 'Repeat LC opening costs', 'Ongoing monthly raw-material orders'],
          ['Red / Green Clause', 'Pre-shipment cash / warehouse adv.', 'Pre-shipment liquidity', 'Agricultural / seasonal exports'],
          ['Standby LC (SBLC)', 'Pays ONLY on applicant default', 'Performance / contract default', 'EPC contracts & cross-border BGs']
        ]
      },
      {
        title: 'Table 4.3: Incoterms 2020 — Key Rules, Transport Mode & Risk Transfer',
        headers: ['Incoterm', 'Mode', 'Who Pays Freight & Ins.?', 'Exact Point Risk Transfers'],
        rows: [
          ['EXW (Ex Works)', 'Any Mode', 'Buyer pays ALL', 'Seller’s factory / premises gate'],
          ['FCA (Free Carrier)', 'Any Mode', 'Buyer pays main freight', 'Handed to buyer’s carrier at place'],
          ['CPT', 'Any Mode', 'Seller pays freight only', 'Handed to first carrier (NOT dest.!)'],
          ['CIP', 'Any Mode', 'Seller freight + Clause A Ins.', 'Handed to first carrier (high ins.)'],
          ['DAP', 'Any Mode', 'Seller to named dest.', 'Arriving ready to unload at dest.'],
          ['DPU (ex-DAT)', 'Any Mode', 'Seller incl. unloading', 'Unloaded at destination terminal'],
          ['DDP', 'Any Mode', 'Seller pays ALL + duties', 'Buyer’s door, import-duty cleared'],
          ['FAS', 'Sea / Inland', 'Buyer loads & ships', 'Alongside vessel at load port'],
          ['FOB', 'Sea / Inland', 'Buyer pays sea freight', 'On board vessel at loading port'],
          ['CFR / CIF', 'Sea / Inland', 'Seller freight (+ Clause C Ins.)', 'STILL on board at LOADING port!']
        ]
      }
    ],
    formulas: [
      {
        name: 'Banker’s Discount (BD) on a Bill of Exchange',
        eq: 'BD = Face Value × r × t = [[F × r × d|365]]',
        note: 'Simple interest charged on the FULL face value F for unexpired days d (or months/12).'
      },
      {
        name: 'Present Value / True Discount (TD)',
        eq: 'PV = [[F|1 + r × t]],    TD = F − PV = [[BD|1 + r × t]]',
        note: 'TD is true interest on Present Value (PV); BD is always slightly larger than TD.'
      },
      {
        name: 'Banker’s Gain (BG)',
        eq: 'BG = BD − TD = TD × r × t = [[BD^2|F]]',
        note: 'Exact extra profit earned by the bank from discounting on Face Value instead of Present Value.'
      },
      {
        name: 'Cash Proceeds to Exporter (Discounted Bill)',
        eq: 'Net Proceeds = F − BD − Bank Commission',
        note: 'Amount actually credited to the exporter upon early discounting of a usance bill.'
      },
      {
        name: 'CIF Invoice Value',
        eq: 'CIF = FOB + Ocean Freight + Marine Insurance',
        note: 'In Bangladesh customs practice, typical LC marine insurance is often valued at 110% of CIF or policy premium.'
      },
      {
        name: 'Back-to-Back (BTB) LC Maximum Limit',
        eq: 'Max BTB Limit = k × Net FOB Value of Master Export LC',
        note: 'Net FOB = Master Export LC − Freight − Insurance − Buying Commission; typical cap k = 70%–75%.'
      },
      {
        name: 'LC Opening Margin Deposit',
        eq: 'Margin Deposit = Margin % × (LC Value × BC Selling Rate)',
        note: 'Remaining balance (100% − Margin %) is settled upon shipping-document retirement or financed via LTR.'
      },
      {
        name: 'Total Landed Import Cost (Sequential Duty Formula)',
        eq: 'Landed = AV + CD + RD + SD + VAT + AIT + AT + Clearing',
        note: 'Assessed Value (AV) builds sequentially: VAT applies on (AV + CD + RD + SD), creating compounding tax burden.'
      },
      {
        name: 'Annualized Cost of Forgoing Supplier Trade Discount',
        eq: 'EAR_simple = [[d|1 − d]] × [[365|Net Days − Disc Days]]',
        note: 'For standard credit terms "d/disc_days net N", compare against bank loan / LTR rate.'
      },
      {
        name: 'Section 138 Maximum Fine Exposure',
        eq: 'Max Fine = 3 × Dishonoured Cheque Face Value',
        note: 'Plus up to 1 year imprisonment (or both); appeal requires mandatory ≥ 50% pre-deposit (Sec 138A).'
      }
    ],
    workedExamples: [
      {
        title: 'Example 4.1: Banker’s Discount, True Discount & Banker’s Gain',
        problem: 'An exporter presents a **Tk. 1,03,000** usance Bill of Exchange maturing in **4 months** for discounting at **9% p.a.** Compute **(a) Banker’s Discount (BD)**, **(b) Present Value (PV)**, **(c) True Discount (TD)**, and **(d) Banker’s Gain (BG)**.',
        steps: `Given:
• Face Value (F) = Tk. 1,03,000
• Rate (r) = 0.09 (9% p.a.); Time (t) = [[4|12]] = [[1|3]] year
• Product r × t = 0.09 × [[1|3]] = 0.03 (3%)

Step 1 (Banker’s Discount):
BD = 1,03,000 × 0.03 = Tk. 3,090

Step 2 (Present Value & True Discount):
PV = [[1,03,000|1 + 0.03]] = [[1,03,000|1.03]] = Tk. 1,00,000
TD = 1,03,000 − 1,00,000 = Tk. 3,000

Step 3 (Banker’s Gain — Verify Both Formulas!):
BG = BD − TD = 3,090 − 3,000 = Tk. 90
Check: TD × r × t = 3,000 × 0.03 = Tk. 90 ✓

Step 4 (Cash Proceeds to Exporter):
Proceeds = 1,03,000 − 3,090 = Tk. 99,910

Answer: ==BD = Tk. 3,090; TD = Tk. 3,000; BG = Tk. 90; Proceeds = Tk. 99,910==`,
        shortcut: 'Memorize the golden shortcut: **`BG = TD × (r × t)`**! Here `3%` of `Tk. 3,000` instantly yields `Tk. 90` in 2 seconds!'
      },
      {
        title: 'Example 4.2: CIF Valuation & Sequential Customs Import Duties (Illustrative)',
        problem: '*(Illustrative rates & FX)* An importer buys machinery at **FOB USD 50,000**. Ocean freight is **USD 4,000** and marine insurance is **USD 600**. Exchange rate is **Tk. 120/USD**. Illustrative sequential taxes on Assessable Value (AV = CIF) are: **CD = 10%**, **VAT = 15% (applied on AV + CD)**, and **AIT = 5% (applied on AV)**. Compute **(a) CIF in Tk.** and **(b) Total Customs Duties & Total Landed Cost** (excluding port charges).',
        diagram: 'fig-bf-lc-trade',
        steps: `Given:
• FOB = USD 50,000; Freight = USD 4,000; Insurance = USD 600
• FX Rate = Tk. 120 / USD

Step 1 (CIF Value in USD & Tk.):
CIF (USD) = 50,000 + 4,000 + 600 = USD 54,600
CIF / AV (Tk.) = 54,600 × 120 = Tk. 65,52,000

Step 2 (Sequential Duty Calculation):
• CD (10% of AV) = 0.10 × 65,52,000 = Tk. 6,55,200
• VAT Base = AV + CD = 65,52,000 + 6,55,200 = Tk. 72,07,200
• VAT (15% of VAT Base) = 0.15 × 72,07,200 = Tk. 10,81,080
• AIT (5% of AV) = 0.05 × 65,52,000 = Tk. 3,27,600

Step 3 (Total Duty & Landed Cost):
Total Taxes = 6,55,200 + 10,81,080 + 3,27,600 = Tk. 20,63,880
Total Landed Cost = 65,52,000 + 20,63,880 = Tk. 86,15,880

Answer: ==CIF = Tk. 65,52,000; Taxes = Tk. 20,63,880; Landed Cost = Tk. 86,15,880==`,
        shortcut: 'Classic customs trap: **VAT compounds ON TOP of `(AV + CD + RD + SD)`**, NOT on AV alone — whereas AIT applies directly on AV!'
      },
      {
        title: 'Example 4.3: RMG Back-to-Back (BTB) LC Financing Limit',
        problem: 'A Dhaka RMG exporter receives a **Master Export LC (CIF) of USD 2,00,000**. Ocean freight and insurance total **USD 10,000**, and buying-house commission is **USD 5,000** (deducted to find Net FOB). If the exporter’s bank permits **70% BTB LC financing** on Net FOB value, calculate the **maximum BTB LC limit** (for importing yarn/fabric) and minimum **local value addition**.',
        steps: `Given:
• Master Export LC (CIF) = USD 2,00,000
• Freight + Insurance = USD 10,000; Buying Commission = USD 5,000
• Allowed BTB Ratio = 70%

Step 1 (Compute Net FOB Value):
Net FOB = 2,00,000 − 10,000 − 5,000 = USD 1,85,000

Step 2 (Maximum BTB LC Opening Limit):
Max BTB = 0.70 × 1,85,000 = USD 1,29,500

Step 3 (Minimum Implied Value Addition on Net FOB):
Local Value Addition = 1,85,000 − 1,29,500 = USD 55,500 (30%!)

Answer: ==Net FOB = USD 1,85,000; Max BTB LC = USD 1,29,500; Value Add = USD 55,500==`,
        shortcut: 'Never multiply 70% directly by the gross **CIF** Master LC! Always deduct **freight, insurance, and buying commission** first to isolate Net FOB.'
      },
      {
        title: 'Example 4.4: Importer LC Cash Margin & BC Selling Settlement',
        problem: '*(Illustrative FX)* An importer opens a Sight LC of **USD 80,000** at a **25% cash margin** with **0.40% LC opening commission** (charged on full LC value). Bank’s **BC Selling Rate** is **Tk. 120.50/USD**. Calculate **(a) cash margin deposited at opening**, **(b) LC opening commission**, and **(c) balance payable upon document retirement** (assuming same FX rate).',
        steps: `Given:
• LC Value = USD 80,000; BC Selling Rate = Tk. 120.50/USD
• Margin = 25%; Commission = 0.40%

Step 1 (Total LC Value in BDT):
LC Value (BDT) = 80,000 × 120.50 = Tk. 96,40,000

Step 2 (Cash Margin & Opening Commission):
Cash Margin (25%) = 0.25 × 96,40,000 = Tk. 24,10,000
Opening Commission (0.40%) = 0.004 × 96,40,000 = Tk. 38,560

Step 3 (Balance Payable on Document Retirement):
Balance (75%) = 96,40,000 − 24,10,000 = Tk. 72,30,000

Answer: ==Margin = Tk. 24,10,000; Commission = Tk. 38,560; Retirement Balance = Tk. 72,30,000==`,
        shortcut: 'Remember FX bank rates: **BC Selling** applies to **imports** (bank *sells* USD to importer at the higher rate!), while **TT Clean / OD Buying** applies to **exports/remittances** (bank *buys* USD at the lower rate!).'
      },
      {
        title: 'Example 4.5: Section 138 NI Act 1881 — Statutory Clock & Penalties',
        problem: 'A supplier receives a bank Return Memo on **10 March** dishonouring a **Tk. 8,50,000** cheque for *"Insufficient Funds"*. The supplier serves written demand notice on **2 April**, which the drawer receives on **5 April**. Determine: **(a)** was the notice timely, **(b)** last date for drawer to pay without offense, **(c)** last date to file court complaint, **(d)** maximum fine under Sec 138, and **(e)** minimum appeal pre-deposit under Sec 138A.',
        steps: `Given:
• Return Memo Date = 10 March; Cheque = Tk. 8,50,000
• Notice Served = 2 April; Received by Drawer = 5 April

Step 1 (Check 30-Day Notice Deadline):
• 10 March + 30 days = **9 April**. Notice sent 2 April (23 days) → **TIMELY ✓**.

Step 2 (30-Day Drawer Grace Period):
• Runs from **RECEIPT** date (5 April)!
• 5 April + 30 days = **5 May** (last day to pay and extinguish liability).

Step 3 (1-Month Court Filing Window):
• Cause of action arises **6 May**.
• Filing deadline = within **1 month** → **5 June**.

Step 4 (Max Criminal Penalty & Appeal Deposit):
• Max Imprisonment = **1 year** (or both).
• Max Fine = 3 × 8,50,000 = Tk. 25,50,000
• Mandatory Appeal Pre-Deposit (Sec 138A, 50% of cheque value) = 0.50 × 8,50,000 = Tk. 4,25,000

Answer: ==Timely ✓; Pay by 5 May; File by 5 June; Max Fine = Tk. 25,50,000; Appeal Deposit = Tk. 4,25,000==`,
        shortcut: 'Memorize **30–30–1–1–3×–50%**: 30d Notice → 30d Grace (from *receipt!*) → 1m Filing → 1yr Jail → 3× Fine → 50% Appeal Deposit!'
      }
    ],
    setterTraps: [
      'Trap 1 (CFR / CIF Risk Transfer Point!): পরীক্ষার সবচেয়ে প্রিয় ফাঁদ—**CIF**-এ বিক্রেতা freight ও insurance দিলেও **ঝুঁকি (Risk) destination port-এ নয়, LOADING PORT-এ জাহাজে ওঠানোর মুহূর্তেই ক্রেতার কাছে স্থানান্তরিত হয়**!',
      'Trap 2 ("Not Negotiable" ≠ "Non-Transferable"): **"Not Negotiable"** ক্রসিং থাকলে চেক *transfer* করা যায়, কিন্তু প্রাপক আগের ব্যক্তির চেয়ে ভালো স্বত্ব (better title) পায় না! আর **"Account Payee Only"** কেবল নির্দিষ্ট প্রাপকের অ্যাকাউন্টেই জমা দিতে বাধ্য করে।',
      'Trap 3 (UCP 600 — Documents Only!): পণ্য খারাপ বা কম এলেও যদি **Documents compliant** হয়, Issuing Bank পেমেন্ট দিতে বাধ্য! (Art. 4 & 5 Autonomy Principle).',
      'Trap 4 (FDR Is NOT a Negotiable Instrument): Fixed Deposit Receipt (FDR) হস্তান্তরযোগ্য বা Negotiable নয় — একে চেকের মতো Endorse করা যায় না।',
      'Trap 5 (UCP 600 5-Banking-Day Rule vs Old "Reasonable Time"): UCP 500 বলেছিল "reasonable time (7 days)"; **UCP 600 Art. 14(b)** কঠোরভাবে **maximum 5 banking days** নির্ধারণ করেছে!',
      'Trap 6 (Sec 138 Grace Period Start Date): ৩০ দিনের Grace Period নোটিশ পাঠানোর দিন থেকে নয় — বরং **drawer-এর নোটিশ RECEIPT-এর তারিখ** থেকে গণনা শুরু হয়!'
    ],
    uncommonFramework: `BB AD / BIBM Trade Finance & NI Act Written Blueprint:
1. Quote the Controlling Convention/Act: Cite NI Act 1881 (Sec 4/5/6/8/9/85/131/138/138A), UCP 600 (Art. 3, 4, 5, 14b, 16, 38), or Incoterms 2020 (11 rules, DPU replacing DAT).
2. Draw/Trace the 4-Party LC Flow: Applicant → Issuing Bank → (MT700) → Advising/Confirming Bank → Beneficiary → Shipment/B/L → Docs vs Payment.
3. Highlight Document & Title Distinctions: Contrast negotiable **Bill of Lading** vs non-negotiable **Airway Bill**; contrast **FOB vs CFR vs CIF** risk transfer point explicitly.
4. Compute Trade Math Cleanly: Show Net FOB deduction before BTB %, sequential VAT compounding on (AV + CD), or BD/TD/BG verification step-by-step.
5. Note FX Rate Selection: Always specify **BC Selling** for imports vs **TT Clean / OD Buying** for exports so bankers know you understand real-world treasury desks.`,
    mcqs: [
      {
        q: 'Which international rule set published by the ICC currently governs Documentary Letters of Credit worldwide?',
        options: ['URC 522', 'Incoterms 2010', 'Basel III', 'UCP 600'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '**UCP 600** (Uniform Customs and Practice for Documentary Credits, effective 1 July 2007, 39 Articles) governs LCs. URC 522 governs documentary collections ⇒ ==UCP 600==.'
      },
      {
        q: 'Under UCP 600 Article 14(b), what is the MAXIMUM number of banking days an issuing or confirming bank has to examine presented LC documents?',
        options: ['5 banking days', '3 banking days', '7 banking days', '10 calendar days'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'UCP 600 replaced "reasonable time" with a strict ceiling of **5 banking days** following the day of presentation ⇒ ==5 banking days==.'
      },
      {
        q: 'Which SWIFT message type is used by an Issuing Bank to transmit a new Documentary Letter of Credit to an Advising Bank?',
        options: ['MT103', 'MT202', 'MT707', 'MT700'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '**MT700** = Issue of a Documentary Credit; **MT707** = Amendment; **MT103** = Single customer credit transfer ⇒ ==MT700==.'
      },
      {
        q: 'Under the CIF (Cost, Insurance and Freight) Incoterm 2020, EXACTLY when does risk of loss transfer from seller to buyer?',
        options: ['When goods are loaded on board the vessel at the PORT OF SHIPMENT', 'When goods clear customs at buyer’s factory', 'When goods arrive at the destination port', 'When the importer opens the LC'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Classic Incoterms trap: under **CFR and CIF**, seller pays freight/insurance to destination, yet **risk transfers on board the vessel at the loading port** ⇒ ==When goods are loaded on board the vessel at the PORT OF SHIPMENT==.'
      },
      {
        q: 'Which Incoterm 2020 rule replaced DAT (Delivered At Terminal) from Incoterms 2010?',
        options: ['DAP', 'DDP', 'FCA', 'DPU'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '**DPU (Delivered at Place Unloaded)** replaced DAT in Incoterms 2020 — the only Incoterm requiring seller to unload goods at destination ⇒ ==DPU==.'
      },
      {
        q: 'Which shipping document serves simultaneously as a receipt of goods, contract of carriage, AND negotiable Document of Title?',
        options: ['Commercial Invoice', 'Packing List', 'Airway Bill (AWB)', 'Clean On-Board Bill of Lading (B/L)'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Only a **Bill of Lading (B/L)** functions as a transferable **Document of Title** (AWB is non-negotiable) ⇒ ==Clean On-Board Bill of Lading (B/L)==.'
      },
      {
        q: 'Under UCP 600 Article 3, every Letter of Credit is presumed to be which type unless explicitly stated otherwise?',
        options: ['Revocable', 'Irrevocable', 'Transferable', 'Back-to-Back'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'UCP 600 declares **every LC is irrevocable** by default — revocable LCs are dropped from UCP 600 ⇒ ==Irrevocable==.'
      },
      {
        q: 'Which specialized LC allows an RMG exporter to pledge a Master Export LC to open a local/foreign import LC for raw yarn and fabrics?',
        options: ['Red Clause LC', 'Back-to-Back (BTB) LC', 'Revolving LC', 'Standby LC'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Bangladesh’s RMG industry runs heavily on **Back-to-Back (BTB) LCs** opened against Master Export LCs ⇒ ==Back-to-Back (BTB) LC==.'
      },
      {
        q: 'Which LC permits the exporter to obtain an unsecured pre-shipment cash advance (packing credit) before shipping goods?',
        options: ['Green Clause LC', 'Red Clause LC', 'Usance LC', 'Transferable LC'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '**Red Clause LC** permits pre-shipment cash advance (packing credit). Green Clause adds warehouse storage collateral ⇒ ==Red Clause LC==.'
      },
      {
        q: 'Under UCP 600, if shipped goods are defective but ALL presented documents strictly match the LC terms, what must the Issuing Bank do?',
        options: ['Refuse payment until goods are inspected', 'Pay/honour the complying presentation (banks deal in documents only)', 'Cut the invoice value by 50%', 'Return documents to customs'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '**UCP 600 Art. 4 & 5:** Banks deal strictly in **documents, not goods** — complying documents must be honoured regardless of contract disputes ⇒ ==Pay/honour the complying presentation==.'
      },
      {
        q: 'Under Section 138 of the NI Act 1881 in Bangladesh, what is the MAXIMUM criminal fine that a court may impose on a convicted cheque-dishonour drawer?',
        options: ['Equal to cheque amount', 'Twice the cheque amount', 'Thrice (3×) the cheque amount', 'Five times the cheque amount'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Section 138 prescribes **up to 1 year imprisonment**, OR **fine up to 3× the cheque amount**, OR both ⇒ ==Thrice (3×) the cheque amount==.'
      },
      {
        q: 'Under Section 138 NI Act 1881, within how many days must the payee send written demand notice after receiving the bank’s cheque dishonour info?',
        options: ['15 days', '30 days', '45 days', '60 days'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'The statutory clock is **30 days** notice → **30 days** drawer grace from receipt → **1 month** court complaint ⇒ ==30 days==.'
      },
      {
        q: 'What mandatory pre-deposit is required under Section 138A of the NI Act 1881 to file an appeal against a cheque-dishonour conviction?',
        options: ['10% of cheque value', '25% of cheque value', '50% of cheque value', '100% of fine amount'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Section 138A requires depositing **at least 50% of the dishonoured cheque amount** in court to maintain an appeal ⇒ ==50% of cheque value==.'
      },
      {
        q: 'Which of the following is NOT a Negotiable Instrument under the NI Act 1881?',
        options: ['Promissory Note', 'Bill of Exchange', 'Cheque', 'Fixed Deposit Receipt (FDR)'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'PN, BoE, and Cheque are the three classic NIs. An **FDR** is marked "Not Transferable" and is NOT negotiable ⇒ ==Fixed Deposit Receipt (FDR)==.'
      },
      {
        q: 'What is the legal effect of adding the words "Not Negotiable" to a crossed cheque?',
        options: ['The cheque becomes completely worthless', 'It cannot be transferred even once', 'It remains transferable, but a transferee acquires no better title than the transferor', 'It can be cashed over the counter in cash'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '"Not Negotiable" preserves transferability while stripping the HDC privilege (*nemo dat quod non habet*) ⇒ ==It remains transferable, but a transferee acquires no better title than the transferor==.'
      },
      {
        q: 'How many "days of grace" are allowed on a Demand Cheque or an At-Sight Bill of Exchange?',
        options: ['0 days', '3 days', '7 days', '15 days'],
        ans: 0,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'The **3 days of grace** apply ONLY to **usance / time** bills and notes — **zero** grace days apply to demand cheques or sight bills ⇒ ==0 days==.'
      },
      {
        q: 'Which exchange rate does a commercial bank in Bangladesh apply when an IMPORTER retires LC documents to pay a foreign supplier?',
        options: ['TT Clean Buying Rate', 'OD Buying Rate', 'BC Selling Rate', 'Cash Buying Rate'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'For imports, the bank **sells** foreign currency to the importer → **BC Selling Rate** (always higher than buying rates!) ⇒ ==BC Selling Rate==.'
      },
      {
        q: 'A bill of exchange has Face Value Tk. 1,05,000, rate 10% p.a., and 6 months to maturity. What is the True Discount (TD) and Banker’s Discount (BD)?',
        options: ['TD = Tk. 5,000; BD = Tk. 5,250', 'TD = Tk. 5,250; BD = Tk. 5,000', 'TD = Tk. 4,800; BD = Tk. 5,000', 'TD = Tk. 5,000; BD = Tk. 5,500'],
        ans: 0,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'r×t = 0.10 × 0.5 = 0.05. BD = 1,05,000 × 0.05 = **Tk. 5,250**. PV = [[1,05,000|1.05]] = 1,00,000 ⇒ TD = **Tk. 5,000** (BG = Tk. 250) ⇒ ==TD = Tk. 5,000; BD = Tk. 5,250==.'
      },
      {
        q: 'An RMG exporter’s Master Export LC (CIF) is USD 1,50,000 with freight/insurance of USD 10,000. At a 75% BTB LC limit on Net FOB, what is the maximum BTB LC value?',
        options: ['USD 1,05,000', 'USD 1,12,500', 'USD 1,20,000', 'USD 1,40,000'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Net FOB = 1,50,000 − 10,000 = USD 1,40,000. Max BTB = 0.75 × 1,40,000 = **USD 1,05,000** ⇒ ==USD 1,05,000==.'
      },
      {
        q: 'Which international organization runs the global SWIFT interbank messaging network?',
        options: ['IMF (Washington, DC)', 'BIS (Basel, Switzerland)', 'SWIFT Cooperative (La Hulpe, Belgium)', 'World Bank (Washington, DC)'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '**SWIFT** is a member-owned global messaging cooperative headquartered in **La Hulpe, Belgium** ⇒ ==SWIFT Cooperative (La Hulpe, Belgium)==.'
      }
    ],
    written: [
      {
        q: 'Illustrate the 4-party mechanics of a Documentary Letter of Credit (UCP 600) with SWIFT MT700 flow. Explain (a) the Autonomy / Independence Principle (Art. 4), (b) the 5-Banking-Day Rule (Art. 14b), and (c) why RMG exporters rely heavily on Back-to-Back (BTB) and Confirmed LCs.',
        marks: 15,
        diagram: 'fig-bf-lc-trade',
        framework: '1. Trace exact 4-party sequence (Applicant, Issuing, Advising/Confirming, Beneficiary) | 2. Cite Art. 4, Art. 5 & Art. 14(b) accurately | 3. Link BTB LC to Net FOB working-capital financing & Confirmed LC to country-risk mitigation.',
        modelAnswer: `1. 4-Party Documentary LC Flow (UCP 600):
• Step 1: Importer (**Applicant**) and Exporter (**Beneficiary**) sign a sales contract specifying LC settlement.
• Step 2: Importer’s bank (**Issuing Bank**) opens an **Irrevocable LC** (default, Art. 3) via **SWIFT MT700** sent to Exporter’s bank (**Advising Bank**).
• Step 3: Beneficiary ships goods, obtains a **Clean On-Board Bill of Lading (B/L)**, invoice, packing list, and COO, and presents documents to the bank.
• Step 4: Upon complying presentation, bank pays/accepts and forwards documents to Issuing Bank; Issuing Bank collects from Applicant and releases B/L so goods clear customs.

2. Core UCP 600 Principles:
• **Independence / Autonomy (Art. 4 & 5):** The LC stands completely separate from the underlying sales contract — **"banks deal in documents only, not goods."**
• **5-Banking-Day Rule (Art. 14b):** Banks have strictly **at most 5 banking days** after presentation to verify strict compliance or issue a single refusal notice (Art. 16).

3. Why BTB & Confirmed LCs Matter:
• **Back-to-Back (BTB) LC:** Enables Bangladesh RMG exporters to import raw yarn/accessories (~70%–75% of Net FOB) using a foreign buyer’s **Master Export LC** as collateral — slashing working-capital strain.
• **Confirmed LC:** Adds a **Confirming Bank’s** independent undertaking, protecting exporters against **both** Issuing Bank default and foreign sovereign/FX transfer restrictions.

Answer: ==UCP 600 replaces mutual trade distrust with bank-backed documentary certainty under strict 5-day examination rules.==`
      },
      {
        q: 'Compare EXW, FOB, CFR, CIF, DPU, and DDP under Incoterms 2020 with emphasis on freight, marine insurance, and the exact point of risk transfer. Why do many import officers mistakenly assume risk shifts at destination port under CIF?',
        marks: 10,
        framework: '1. Contrast 7 Any-Mode vs 4 Sea/Inland rules (highlight DPU replacing DAT) | 2. Give crisp cost vs risk matrix across all 6 terms | 3. Pinpoint the CFR/CIF "two critical points" misconception (cost ends at destination port, risk ends at loading port!).',
        modelAnswer: `Comparison of Key Incoterms 2020 Rules:
• **EXW (Any Mode):** Buyer bears *all* costs & risks right from seller’s factory gate.
• **FOB (Sea/Inland):** Seller clears export & loads goods on vessel at **loading port**; buyer pays main sea freight & insurance; **risk shifts on board at loading port**.
• **CFR (Sea/Inland):** Seller pays ocean freight to **destination port**, buyer insures; **risk STILL shifts on board at loading port**.
• **CIF (Sea/Inland):** Same as CFR + seller buys minimum **marine insurance (ICC Clause C)** for buyer; **risk STILL shifts on board at loading port**.
• **DPU (Any Mode — replaced DAT in 2020):** Seller pays freight & bears risk until goods are **unloaded** at named destination terminal.
• **DDP (Any Mode):** Maximum seller duty — pays all freight, risk, **and import customs duties** right to buyer’s door.

The Classic CIF Misconception ("Two Critical Points"):
• Beginners confuse **cost transfer** with **risk transfer**. In **C-group rules (CFR, CIF, CPT, CIP)**, the two split apart: the **cost point** lies at the *destination port*, while the **risk point** stays back at the *loading port*! Thus, if cargo sinks mid-ocean under CIF, the **buyer** files the marine insurance claim (not the seller!).

Answer: ==Under CFR and CIF, seller pays to destination, yet buyer assumes transit risk the instant goods board the vessel at shipment port.==`
      },
      {
        q: 'Trade Finance Numerical Case Study (Illustrative): A Bangladesh firm imports industrial parts at FOB USD 60,000, Ocean Freight USD 5,000, and Marine Insurance USD 1,000 (BC Selling Rate Tk. 120/USD). Import LC margin is 30% and commission is 0.50%. Illustrative customs duties on AV (= CIF) are CD 15%, VAT 15% (on AV + CD), and AIT 5% (on AV). Compute (a) LC margin & commission at opening, (b) balance at retirement, (c) total customs taxes, and (d) total landed cost (excluding port/clearing charges).',
        marks: 10,
        framework: '1. Calculate CIF in USD then BDT at BC Selling Rate | 2. Split 30% opening margin vs 70% retirement + 0.50% commission | 3. Compute CD, compounded VAT (on AV+CD), and AIT | 4. Sum total landed cost.',
        modelAnswer: `Step 1 (CIF Valuation in USD & BDT):
CIF (USD) = 60,000 + 5,000 + 1,000 = USD 66,000
CIF / AV (BDT) = 66,000 × 120 = Tk. 79,20,000

Step 2 (LC Margin, Commission & Retirement Balance):
• Cash Margin (30%) = 0.30 × 79,20,000 = ==Tk. 23,76,000==
• Opening Commission (0.50%) = 0.005 × 79,20,000 = ==Tk. 39,600==
• Retirement Balance (70%) = 79,20,000 − 23,76,000 = ==Tk. 55,44,000==

Step 3 (Sequential Customs Duties — Illustrative):
• CD (15% of AV) = 0.15 × 79,20,000 = Tk. 11,88,000
• VAT Base = AV + CD = 79,20,000 + 11,88,000 = Tk. 91,08,000
• VAT (15% of VAT Base) = 0.15 × 91,08,000 = Tk. 13,66,200
• AIT (5% of AV) = 0.05 × 79,20,000 = Tk. 3,96,000
• Total Customs Taxes = 11,88,000 + 13,66,200 + 3,96,000 = ==Tk. 29,50,200==

Step 4 (Total Landed Cost incl. LC Commission):
Landed Cost = 79,20,000 + 29,50,200 + 39,600 = ==Tk. 1,09,09,800== (Tk. 1,08,70,200 excl. LC comm.)

Answer: ==Margin Tk. 23,76,000; Taxes Tk. 29,50,200; Landed Cost (incl. comm.) Tk. 1,09,09,800==`
      },
      {
        q: 'Distinguish between a Holder (Sec 8) and a Holder in Due Course (Sec 9) under the NI Act 1881. Then map out the complete criminal enforcement timeline and penalties under Sections 138 and 138A when a Tk. 12,00,000 cheque bounces for insufficient funds, explaining the legal impact of "Account Payee Only" vs "Not Negotiable" crossings.',
        marks: 10,
        framework: '1. Contrast Holder vs HDC (3 criteria: consideration, before maturity, good faith) | 2. Lay out Sec 138 30–30–1m timeline, 1-yr jail / 3× fine & Sec 138A 50% appeal deposit | 3. Contrast "A/C Payee Only" vs "Not Negotiable".',
        modelAnswer: `1. Holder (Sec 8) vs Holder in Due Course (HDC — Sec 9):
• **Holder:** Lawfully possesses an instrument and can claim payment, but takes it subject to prior defects.
• **HDC:** Acquires it **(i) for valuable consideration**, **(ii) before maturity**, and **(iii) in good faith without notice of defect**. An HDC gains a **title purged of prior equities/defects** (e.g., stolen bearer cheque passed innocently).

2. Section 138 & 138A Criminal Timeline (Cheque = Tk. 12,00,000):
• Present cheque within **6 months** → receive Bank Return Memo.
• **Notice (≤ 30 days):** Payee sends written demand notice within 30 days of dishonour info.
• **Grace Period (30 days):** Drawer gets 30 days *from receipt of notice* to pay (if paid, zero offense).
• **Court Complaint (≤ 1 month):** File criminal complaint within 1 month after the 30-day grace expires.
• **Penalty (Sec 138):** Up to **1 year imprisonment**, OR fine up to **3× = Tk. 36,00,000**, OR both.
• **Appeal Pre-Deposit (Sec 138A):** Convicted drawer must deposit **≥ 50% = Tk. 6,00,000** in court to appeal.

3. Crossing Distinction:
• **"Account Payee Only":** Directs collecting bank to credit **only the named payee’s account** (ends practical circulation).
• **"Not Negotiable":** Keeps cheque *transferable*, but strips HDC protection — transferee gets **no better title** than transferor.

Answer: ==Sec 138 enforces 30–30–1m deadlines with up to 1 yr jail / Tk. 36 lakh max fine and Tk. 6 lakh appeal pre-deposit.==`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
