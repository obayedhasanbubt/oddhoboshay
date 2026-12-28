// Banking & Financial Knowledge — Part 3: Chapters 8 to 10 (Bank & IBA Book 3 of 3 — 25th & FINAL Book on অধ্যবসায়!)
// Strictly English Medium • Bangladesh Bank AD/AP • Combined Bank SO/Officer • Private Bank MTO • BIBM
// Reference: AAOIFI Shariah Standards, Bangladesh Bank Guidelines for Islamic Banking, MLPA 2012, FATF 40 Recs, IMF/World Bank Docs, Kieso Accounting, Past BB AD & Combined Bank SO Papers

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Islamic Banking, Shariah Modes, Sukuk, Takaful & BGIIB
  // =========================================================================
  {
    id: 'bf-ch8-islamic-banking-finance',
    title: 'Chapter 8: Islamic Banking, Shariah Finance Modes, Sukuk, Takaful & BGIIB',
    textbook: 'AAOIFI Shariah Standards • Bangladesh Bank Guidelines for Islamic Banking (2009 & updates) • Past BB AD & Bank SO Papers',
    basicsBn: 'বাংলাদেশ ব্যাংক এডি (BB AD), সমন্বিত ব্যাংক এসও/অফিসার এবং ইসলামী ব্যাংকগুলোর এমটিও পরীক্ষায় ইসলামী ব্যাংকিং থেকে প্রতি বছর নিশ্চিত প্রশ্ন আসে। এই অধ্যায়ে সুদমুক্ত শরিয়াহ মূলনীতি (Riba, Gharar, Maysir), মূল বিনিয়োগ মোড (Mudaraba, Musharaka, Diminishing Musharaka, Murabaha, Bai-Muajjal, Bai-Salam, Istisna, Ijara, Qard Hasan), তাকাফুল (Takaful), সুকুক (Sukuk) বনাম কনভেনশনাল বন্ড, এবং বাংলাদেশ ব্যাংকের শরিয়াহ কাঠামো ও ইসলামী মানি মার্কেট (BGIIB/BGIB ও BGIS) সম্পূর্ণ ইংরেজি মাধ্যমে নির্ভুলভাবে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Foundations of Islamic Finance & Core Shariah Prohibitions',
        body: 'Islamic banking operates on **Shariah-compliant, asset-backed, and risk-sharing** intermediation rather than lending money purely for time-based interest. Money is treated strictly as a medium of exchange and store of value — never as a commodity that generates money by itself. See Fig. BF8.1(a).',
        diagram: 'fig-bf-islamic-fintech',
        bullets: [
          '**Prohibition of Riba (Interest / Usury):** Any predetermined, guaranteed excess paid over the principal on a loan or debt — regardless of rate or purpose — is strictly prohibited (**Riba al-Nasiyah**). In barter/exchange of six specific ribawi commodities (gold, silver, wheat, barley, dates, salt), unequal weight or delayed settlement creates **Riba al-Fadl**.',
          '**Prohibition of Gharar (Excessive Uncertainty):** Contracts must clearly specify price, subject matter, quantity, quality, and delivery schedule. Ambiguous clauses or selling assets not yet owned/possessed (except permitted exceptions like Salam and Istisna) create invalid **Gharar**.',
          '**Prohibition of Maysir & Qimar (Gambling / Speculation):** Zero-sum games of pure chance, speculative derivatives with no underlying real-asset delivery, and conventional betting-like contracts are prohibited.',
          '**Asset-Backing & Real-Economy Link:** Every financing transaction must be anchored to a tangible, identifiable real asset, usufruct (right to use), or legitimate trade/manufacturing service. Credit cannot expand detached from real GDP.',
          '**Risk-Sharing Rule (Al-Ghunm bil-Ghurm):** Entitlement to profit (**al-ghunm**) is inseparable from exposure to genuine commercial loss (**al-ghurm**). Guaranteed fixed return with zero ownership risk violates Shariah.',
          '**Halal Activities & Ethical Screening:** Islamic banks cannot finance alcohol, gambling, pork, conventional interest-based banking/insurance, weapons proliferation, tobacco, or activities causing severe social/environmental harm (strongly aligned with ESG!).'
        ]
      },
      {
        heading: 'Equity & Partnership Modes: Mudaraba, Musharaka & Diminishing Musharaka',
        body: 'Partnership-based (**PLS — Profit and Loss Sharing**) contracts form the ideological core of Islamic finance because they replace fixed debt claims with equitable entrepreneurial risk sharing.',
        bullets: [
          '**Mudaraba (Trust / Silent Partnership):** One party (**Rabb-ul-Mal**, capital provider) contributes **100% of funds**, while the other (**Mudarib**, entrepreneur/manager) contributes **skill and labor**. Profit is shared by a **pre-agreed percentage ratio** (never a fixed Tk. amount or % of capital!). Financial loss is borne **100% by Rabb-ul-Mal** unless the Mudarib commits negligence, fraud, or breach of contract (**Ta’addi**).',
          '**Two Types of Mudaraba:** **Restricted Mudaraba (Al-Muqayyadah)** limits the Mudarib to a specific sector, asset, or region. **Unrestricted Mudaraba (Al-Mutlaqah)** lets the Mudarib invest across any Shariah-compliant venture — commonly used for Islamic bank **savings and term deposits**!',
          '**Two-Tier Mudaraba (Islamic Bank Intermediation):** Tier 1 connects depositors (Rabb-ul-Mal) to the bank (Mudarib); Tier 2 connects the bank (Rabb-ul-Mal) to business clients (Mudarib). Depositors are investment account holders, not guaranteed lenders.',
          '**Musharaka (Joint Venture Partnership):** **All partners contribute capital** (cash or valued kind) and may participate in management. **Profit** is shared by any **mutually agreed ratio** (can differ from capital share to reward active management), whereas **Loss MUST be shared strictly in exact capital contribution ratio!**',
          '**Diminishing Musharaka (Musharaka Mutanaqisa — HPSM):** Widely used in Bangladesh for **home, machinery, and vehicle finance** (often structured as **HPSM — Hire Purchase under Shirkatul Melk**). Bank and client co-own an asset; client pays (a) **rent** on the bank’s remaining ownership share plus (b) **unit buyout payments** to gradually reduce the bank’s share to 0%.',
          '**Key Exam Distinction:** In **Mudaraba**, capital comes from one side only (100% loss to capital owner); in **Musharaka**, capital comes from all partners (loss strictly pro-rata to equity); in **Diminishing Musharaka**, bank equity shrinks every period while rent falls correspondingly.'
        ]
      },
      {
        heading: 'Trade, Sale & Forward Contracts: Murabaha, Bai-Muajjal, Bai-Salam & Istisna',
        body: 'In practice, the majority of Islamic banks’ financing portfolios worldwide and in Bangladesh rely on **mark-up trade contracts** because they offer predictable cash flows while remaining anchored to genuine physical asset transfers.',
        bullets: [
          '**Murabaha (Cost-Plus Disclosed Markup Sale):** The bank purchases a specified commodity from a third-party seller, takes **actual or constructive possession and ownership risk**, and resells it to the client at **Acquisition Cost + Disclosed Markup**. Once agreed, the sale price **cannot be increased** for late payment!',
          '**Bai-Muajjal (Deferred Payment Credit Sale):** Ownership and goods are delivered **immediately (spot)** to the buyer, while payment is deferred to a future lump sum or installments. Unlike Murabaha, disclosing the original cost price is **not mandatory** in pure Bai-Muajjal (though Bangladeshi banks frequently disclose markup for transparency).',
          '**Bai-Salam (Spot Payment, Deferred Commodity Delivery):** Exact mirror image of Bai-Muajjal! Full price is paid **100% in advance (spot)** to fund agriculture or fungible raw-material production; standardized goods are delivered on a fixed future date. Prohibits gold/silver/currency as subject matter; prevents speculative reselling before delivery.',
          '**Istisna (Manufacturing / Construction Contract):** Used for **custom-made, non-fungible capital goods** (bridges, ships, power plants, factories, apartment complexes). Price is fixed upfront, **payment may be spot, staggered, or deferred** (more flexible than Bai-Salam!), and banks often use **Parallel Istisna** to subcontract actual construction.',
          '**Ownership & Risk Rule (Critical):** Under both Murabaha and Bai-Muajjal, a bank **cannot charge markup without first bearing ownership risk (even briefly)** between purchasing from the supplier and reselling to the client.',
          '**Late-Payment Penalty Rule:** Any compensatory penalty charged on a willfully defaulting client **MUST be credited to a separate Charity Account** (used for social welfare), **NOT recognized as bank profit/income** — preventing disguised Riba!'
        ]
      },
      {
        heading: 'Leasing, Benevolent & Agency Contracts: Ijara, Qard Hasan, Wadiah & Wakalah',
        body: 'Beyond equity and trade sales, Islamic banks deploy **usufruct-based leasing**, **purely charitable zero-cost loans**, and **fee-based agency/safekeeping** arrangements for treasury, deposits, and trade services.',
        bullets: [
          '**Ijara (Operating Lease):** Transfers the **usufruct (right to use)** an asset for a fixed rental without transferring ownership. **Major/structural maintenance and asset-loss insurance** belong to the **lessor (bank)**; routine operating costs belong to the lessee. Rent can only begin once the asset is delivered in usable condition!',
          '**Ijara wa Iqtina / Ijara Muntahia Bittamleek (Finance Lease Ending in Ownership):** Combines an Ijara lease with a separate unilateral **promise (Wa’d)** to transfer ownership at lease end via gift (**Hiba**) or nominal sale price — the two contracts must remain legally separate!',
          '**Qard Hasan (Benevolent Interest-Free Loan):** Lender receives **only the exact principal back** — zero interest or contractual gift (extra voluntary gift **Hiba** is allowed only if unpromised and non-customary). Banks may recover only **actual, verifiable administrative costs**.',
          '**Wadiah (Safekeeping / Custody Deposit):** Used heavily for **Al-Wadiah Current Accounts (AWCA)** in Bangladesh. Bank acts as custodian (**Amin**) guaranteeing principal return on demand, with permission to use funds (**Wadiah Yad Dhamanah**). Any extra return given to depositors is strictly discretionary (**Hiba**).',
          '**Wakalah (Agency Contract):** Client appoints the bank as agent (**Wakeel**) to execute a defined service — opening Letters of Credit, collecting bills, managing treasury pools, or underwriting **Takaful** — for a fixed or percentage **agency fee (Ujrah)**.',
          '**Kafalah & Hawalah:** **Kafalah** is a third-party guarantee (basis of Islamic Bank Guarantees / Performance Bonds for an administrative service fee, not interest); **Hawalah** is the transfer of debt liability from one debtor to another.'
        ]
      },
      {
        heading: 'Takaful (Islamic Insurance) & Sukuk vs Conventional Bonds',
        body: 'Islamic capital and risk-protection markets substitute **cooperative risk pooling (Takaful)** for conventional insurance and **asset-backed trust certificates (Sukuk)** for interest-bearing corporate and sovereign bonds.',
        bullets: [
          '**Takaful (Cooperative Mutual Risk Protection):** Removes Riba (investing premiums in bonds), Gharar (ambiguous payout), and Maysir (betting on loss) by pooling participants’ contributions as **Tabarru (donation)** inside a separate **Participants’ Takaful Fund (PTF)** managed by the operator under **Wakalah**, **Mudaraba**, or a **Hybrid model**.',
          '**Takaful Underwriting Surplus:** Unlike conventional insurers where unspent premiums become shareholder profit, net underwriting surplus in Takaful belongs to the **participants (policyholders)** (either rebated, carried forward, or shared per approved Shariah rules).',
          '**Sukuk (Islamic Investment Certificates):** Defined by AAOIFI as **certificates of equal value representing undivided shares in ownership of tangible assets, usufruct, services, or project equity**. Holders earn **asset rental (Ijara), trade markup (Murabaha), or profit (Mudaraba)** — NOT coupon interest!',
          '**Sukuk vs Conventional Bond — Legal Claim:** Bondholders are **creditors** holding a debt obligation of the issuer; **Sukuk holders are co-owners** (beneficial owners via an **SPV — Special Purpose Vehicle**) of the underlying asset pool.',
          '**Bangladesh Government Investment Sukuk (BGIS):** Launched in **2020** by Bangladesh Bank (acting as SPV on behalf of the Ministry of Finance) — including **Ijara** and **Istisna** sovereign Sukuk (e.g., Safe Water Supply Project, Primary Education Infrastructure) to fund development and absorb Islamic bank excess liquidity!',
          '**Sukuk Valuation & Risk:** Sukuk proceeds **cannot finance prohibited businesses**, redemption at maturity depends on the fair market/repurchase structure of the underlying asset (never guaranteed debt repayment disconnected from assets in pure equity Sukuk), and secondary-market tradability requires **≥ 51% tangible assets** (AAOIFI benchmark; tradable at market value).'
        ]
      },
      {
        heading: 'Bangladesh Bank Shariah Framework, Full-Fledged Islamic Banks & BGIIB',
        body: 'Bangladesh possesses one of South Asia’s largest dual banking systems, with full-fledged Islamic commercial banks alongside conventional banks operating **Islamic banking branches and windows** under unified central bank prudential oversight.',
        bullets: [
          '**Dual Regulatory Architecture:** Islamic banks in Bangladesh operate under the **Bank Company Act 1991 (amended)**, **Bangladesh Bank Order 1972**, and Bangladesh Bank’s **Guidelines for Conducting Islamic Banking (2009)**, with dual governance: Board/Regulatory compliance plus an independent **Shariah Supervisory Committee (SSC)**.',
          '**Role of Central Shariah Board & Shariah Audit:** Every Islamic bank/window must maintain a **qualified Shariah Supervisory Committee** (scholars + legal/banking experts) issuing Fatwas, approving new products, conducting annual **Shariah compliance audits**, and disclosing non-halal/suspense **Charity Account** transfers in audited financials.',
          '**Islamic CRR & SLR Differentiation:** Islamic banks maintain the **same Cash Reserve Requirement (CRR)** as conventional banks, but hold a **lower Statutory Liquidity Ratio (SLR)** (5.5% of total demand and time liabilities for Islamic banks vs 13% for conventional banks in Bangladesh — always verify latest BB Monetary Policy Circular!) because fewer sovereign Shariah-compliant liquid instruments exist.',
          '**BGIIB (Bangladesh Government Islamic Investment Bond — est. 2004):** Commonly referenced in exams as **BGIB/BGIIB**, this **Mudaraba-based Islamic money-market instrument** enables Islamic banks and individuals to park short-term surplus liquidity (**3-month and 6-month tenors**, non-tradable discount-free structure) and obtain emergency central bank liquidity against BGIIB collateral!',
          '**Islamic Interbank Fund Market (IIFM) & Mudaraba Interbank:** Because Islamic banks cannot borrow on the interest-bearing **Call Money Market**, BB operates the **Islamic Interbank Fund Market (IIFM)** and **Liquidity Support Facility (Islami Banks Liquidity Facility — IBLF / Mudaraba Liquidity Support)** using Shariah-compliant profit-sharing windows.',
          '**IDR vs ADR Distinction:** Conventional banks report **ADR (Advance-to-Deposit Ratio)**, whereas Islamic banks report **IDR (Investment-to-Deposit Ratio)** — typically carrying a slightly higher regulatory ceiling (e.g., 92% ceiling vs 87% for conventional banks under BB macroprudential circulars; verify live updates before exam!).'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: Core Islamic Finance Contracts — Structure, Profit Basis & Exam Keywords',
        headers: ['Contract', 'Category', 'Capital / Ownership', 'Profit / Return Basis', 'Typical BD Bank Use'],
        rows: [
          ['Mudaraba', 'Equity / PLS', '100% Rabb-ul-Mal; 0% Mudarib', 'Pre-agreed profit ratio; loss 100% investor', 'Savings/Term deposits, BGIIB'],
          ['Musharaka', 'Equity / PLS', 'All partners contribute capital', 'Agreed profit ratio; loss STRICTLY capital ratio', 'Corporate JVs, syndicate projects'],
          ['Diminishing Musharaka', 'Equity + Lease', 'Co-owned; bank share declines', 'Rent on bank share + unit buyout', 'Home finance (HPSM), machinery'],
          ['Murabaha', 'Trade / Sale', 'Bank buys & owns asset first', 'Disclosed cost + fixed markup', 'Working capital, import LC goods'],
          ['Bai-Muajjal', 'Trade / Sale', 'Spot goods delivery; deferred pay', 'Fixed deferred price (cost undisclosed opt.)', 'SME trade & commodity finance'],
          ['Bai-Salam', 'Forward Sale', '100% cash spot; deferred goods', 'Lower forward price vs spot market', 'Agriculture, crop & input finance'],
          ['Istisna', 'Manufacturing', 'Custom build; flexible payment', 'Fixed contract price (often parallel)', 'Infrastructure, ships, BGIS Sukuk'],
          ['Ijara', 'Lease (Usufruct)', 'Bank retains legal asset title', 'Fixed/benchmarked lease rental', 'Equipment, vehicles, Sovereign Sukuk'],
          ['Qard Hasan', 'Benevolent Loan', 'Lender advances principal only', 'Zero return (actual admin cost only)', 'Staff welfare, CSR, micro-support'],
          ['Wadiah / Wakalah', 'Custody / Agency', 'Bank holds asset / acts as agent', 'Discretionary Hiba / Fixed Ujrah fee', 'Current accounts, LC services, Takaful']
        ]
      },
      {
        title: 'Table 8.2: Sukuk vs Conventional Bonds — Critical Examination Comparison',
        headers: ['Feature', 'Conventional Bond', 'Sukuk (Islamic Certificate)'],
        rows: [
          ['Legal Nature', 'Debt obligation (IOU)', 'Undivided beneficial ownership in real asset'],
          ['Holder Status', 'Creditor of the issuer', 'Co-owner of underlying asset / usufruct / pool'],
          ['Return Mechanism', 'Predetermined coupon interest (Riba)', 'Rental (Ijara), markup, or profit share'],
          ['Underlying Asset Link', 'Not required (general credit)', 'Mandatory tangible asset, usufruct, or service'],
          ['Use of Proceeds', 'Unrestricted (any lawful corporate use)', 'Strictly Shariah-compliant (Halal) activities'],
          ['Price Sensitivity', 'Driven purely by interest rates & credit', 'Driven by asset cash flows, market value & risk'],
          ['Default Recovery', 'Claim as unsecured/secured creditor', 'Recourse to underlying asset pool / SPV'],
          ['Secondary Market Trade', 'Tradable freely (discount/premium)', 'Tradable if ≥ 51% tangible assets (AAOIFI)'],
          ['Issuer Vehicle', 'Direct corporate or treasury issue', 'Typically via Special Purpose Vehicle (SPV)'],
          ['Bangladesh Benchmark', 'BGTB (Treasury Bonds) & Corp Bonds', 'BGIS (Sovereign Sukuk, launched 2020)']
        ]
      },
      {
        title: 'Table 8.3: Islamic vs Conventional Banking Regulatory & Operational Terms (Bangladesh)',
        headers: ['Dimension', 'Conventional Bank', 'Islamic Bank / Window'],
        rows: [
          ['Core Asset Side Label', 'Loans and Advances', 'Investments (Murabaha / HPSM / Ijara)'],
          ['Core Return on Asset', 'Interest Income', 'Investment / Profit Income'],
          ['Depositor Relationship', 'Creditor–Debtor (fixed interest)', 'Investor–Mudarib (PLS) or Wadiah custodian'],
          ['Advance / Investment Ratio', 'ADR (lower ceiling)', 'IDR (slightly higher BB ceiling)'],
          ['SLR Benchmark (BB)', 'Higher (13% of NDTL ref.)', 'Lower (5.5% of NDTL ref. — check latest MPS)'],
          ['Default Penalty Accounting', 'Penal interest credited to P&L', 'Charity Account only (zero bank income)'],
          ['Interbank Liquidity Pool', 'Call Money / Repo / SDF / SLF', 'IIFM / BGIIB / Mudaraba Liquidity Facility'],
          ['Governance Oversight', 'Board + Audit + BB Inspection', 'Board + Audit + BB + Shariah Committee (SSC)'],
          ['Insurance Counterpart', 'Conventional Insurance (IDRA)', 'Takaful (Cooperative Tabarru Fund)']
        ]
      }
    ],
    formulas: [
      {
        name: 'Mudaraba Profit Distribution (Financial Loss = 100% Investor)',
        eq: 'Investor Profit = PSR_inv × P,   Mudarib Profit = PSR_mud × P   (Loss = 100% Rabb-ul-Mal)',
        note: 'PSR_inv + PSR_mud = 100%. Profit share CANNOT be a fixed Tk. sum or % of capital.'
      },
      {
        name: 'Musharaka Profit Share vs Mandatory Loss Ratio',
        eq: 'Profit_i = Agreed PSR_i × P,   Loss_i = [[Capital_i|Total Capital]] × L',
        note: 'Profit ratio may differ from capital share; LOSS ratio MUST equal exact equity share!'
      },
      {
        name: 'Diminishing Musharaka Annual Rent Share (Period t)',
        eq: 'Rent_Bank(t) = [[Bank Equity Remaining(t)|Total Asset Cost]] × Fair Total Rent',
        note: 'Total Periodic Payment = Rent_Bank(t) + Principal Unit Buyout; rent declines every cycle.'
      },
      {
        name: 'Murabaha Cost-Plus Deferred Sale Price',
        eq: 'Landed Cost = Purchase Price + Direct Costs,   Sale Price = Landed Cost × (1 + Markup%)',
        note: 'Markup must be disclosed clearly; final Sale Price is frozen once signed (no compounding).'
      },
      {
        name: 'Murabaha Equal Monthly Installment (EMI)',
        eq: 'Installment = [[Sale Price − Down Payment|Number of Months (N)]]',
        note: 'Zero compounding on unpaid balance; principal and profit amortize smoothly.'
      },
      {
        name: 'Simple Effective Annual Markup Check (Flat vs Reducing)',
        eq: 'Flat Markup Rate = [[Total Markup|Principal × Years]],   Approx. Effective ≈ [[2N|N + 1]] × Flat Rate',
        note: 'Used when comparing flat installment quotes with declining-balance benchmarks.'
      },
      {
        name: 'Sukuk Periodic Rental Distribution (Ijara Sukuk)',
        eq: 'Coupon-Equiv. Rent_t = Holding Value × [[Annual Lease Rate|Payments per Year (m)]]',
        note: 'Paid out of underlying SPV asset lease income — strictly asset-backed usufruct return.'
      },
      {
        name: 'BGIIB Indicative Mudaraba Return (Simple Basis)',
        eq: 'Profit = Principal × Annualized Profit Rate × [[Tenor Days|365]]',
        note: 'Actual payout depends on underlying Islamic banking pool realized earnings (PSR-linked).'
      },
      {
        name: 'Investment-to-Deposit Ratio (IDR — Islamic Bank)',
        eq: 'IDR (%) = [[Total Shariah Investments|Total Deposits + Eligible Borrowings]] × 100%',
        note: 'Islamic counterpart of conventional ADR; subject to BB macroprudential ceiling.'
      },
      {
        name: 'Takaful Net Underwriting Surplus',
        eq: 'Net Surplus = Tabarru Contributions − Wakalah Fee − Claims Paid − Reserves + Inv. Income',
        note: 'Positive surplus belongs to the Participants’ Takaful Fund (PTF), not solely shareholders.'
      }
    ],
    workedExamples: [
      {
        title: 'Mudaraba Profit vs Loss Allocation (Illustrative)',
        problem: 'Under an **unrestricted Mudaraba** contract, a Rabb-ul-Mal invests `Tk. 50,00,000` (50 lakh) with a Mudarib who contributes only entrepreneurial skill. The agreed Profit-Sharing Ratio (PSR) is **70% investor : 30% Mudarib**. Compute both parties’ outcomes under: **(a)** net profit of `Tk. 10,00,000`, and **(b)** business loss of `Tk. 6,00,000` (with zero negligence by the Mudarib).',
        steps: `Given Data (Illustrative):
Capital (Rabb-ul-Mal) = Tk. 50,00,000  |  Mudarib Cash Capital = Tk. 0
PSR: Investor = 70%,  Mudarib = 30%

Step 1 (Part a — Net Profit = Tk. 10,00,000):
Rabb-ul-Mal Share = 0.70 × 10,00,000 = ==Tk. 7,00,000==  (14% return on capital)
Mudarib Share = 0.30 × 10,00,000 = ==Tk. 3,00,000==
Check: 7,00,000 + 3,00,000 = 10,00,000 ✓

Step 2 (Part b — Business Loss = Tk. 6,00,000, No Negligence):
Under Shariah, financial loss follows CAPITAL contribution (100% : 0%).
Rabb-ul-Mal Loss = 1.00 × 6,00,000 = ==Tk. 6,00,000==  (Remaining Capital = Tk. 44,00,000)
Mudarib Financial Loss = ==Tk. 0==  (loses uncompensated labor & time only!)

Answer: (a) Investor ==Tk. 7,00,000==, Mudarib ==Tk. 3,00,000==;  (b) Investor bears ==Tk. 6,00,000== loss, Mudarib ==Tk. 0==.`,
        shortcut: 'Instant Trap Check: Even if PSR is 70:30, a Mudarib NEVER bears 30% of normal business loss! Financial loss is 100% on the capital provider unless Ta’addi (negligence) is proven.'
      },
      {
        title: 'Musharaka Joint Venture — Divergent Profit Ratio vs Equity Loss Rule',
        problem: 'An Islamic bank contributes `Tk. 60 lakh` and an entrepreneur contributes `Tk. 40 lakh` to a **Musharaka** textile venture (total capital = `Tk. 100 lakh`). Because the entrepreneur manages daily operations, the agreed PSR is **50% Bank : 50% Client**. Calculate each partner’s share if the venture earns: **(a)** profit of `Tk. 20 lakh`, and **(b)** loss of `Tk. 15 lakh`.',
        steps: `Given Data (Illustrative):
Bank Capital = Tk. 60 lakh (60%)  |  Client Capital = Tk. 40 lakh (40%)
Agreed Profit-Sharing Ratio (PSR) = 50% Bank : 50% Client

Step 1 (Part a — Profit = Tk. 20 lakh):
Shariah allows profit ratios to differ from capital ratios to reward management.
Bank Profit = 0.50 × 20 = ==Tk. 10.00 lakh==
Client Profit = 0.50 × 20 = ==Tk. 10.00 lakh==

Step 2 (Part b — Loss = Tk. 15 lakh):
Shariah MANDATES loss sharing strictly in EXACT capital contribution ratio (60% : 40%)!
Bank Loss = [[60|100]] × 15 = ==Tk. 9.00 lakh==  (remaining equity = Tk. 51 lakh)
Client Loss = [[40|100]] × 15 = ==Tk. 6.00 lakh==  (remaining equity = Tk. 34 lakh)

Check: 9 + 6 = 15 lakh ✓   |   51 + 34 = 85 lakh (100 − 15) ✓
Answer: (a) ==Tk. 10 lakh each==;  (b) Bank loss ==Tk. 9 lakh==, Client loss ==Tk. 6 lakh==.`,
        shortcut: 'Memorize the golden rule: "Musharaka Profit = Agreed Ratio; Musharaka Loss = Capital Ratio ONLY — zero exceptions!"'
      },
      {
        title: 'Diminishing Musharaka (HPSM) Home Finance Schedule — Years 1 & 2',
        problem: 'A buyer acquires an apartment worth `Tk. 1,00,00,000` (1 crore) via **Diminishing Musharaka**. The buyer puts down `20%` (`Tk. 20 lakh`) and the bank funds `80%` (`Tk. 80 lakh`), divided into **8 equal annual equity units** of `Tk. 10 lakh` each. The property’s agreed annual market rent is `Tk. 12,00,000`. Compute **(a)** Year 1 total payment, **(b)** Year 2 total payment, and **(c)** total rent earned by the bank over all 8 years.',
        steps: `Given Data (Illustrative):
Property Value = Tk. 1,00,00,000  |  Bank Initial Share = 80% (8 units × Tk. 10 lakh)
Fair Annual Market Rent = Tk. 12,00,000

Step 1 (Year 1 — Bank Owns 80%):
Bank Rent (Yr 1) = 0.80 × 12,00,000 = Tk. 9,60,000
Unit Buyout (Yr 1) = Tk. 10,00,000
Total Payment (Yr 1) = 9,60,000 + 10,00,000 = ==Tk. 19,60,000==

Step 2 (Year 2 — Bank Now Owns 70% = 7 Units):
Bank Rent (Yr 2) = 0.70 × 12,00,000 = Tk. 8,40,000  (drops Tk. 1,20,000/yr!)
Unit Buyout (Yr 2) = Tk. 10,00,000
Total Payment (Yr 2) = 8,40,000 + 10,00,000 = ==Tk. 18,40,000==

Step 3 (Total Rent Over Full 8-Year Term):
Ownership fractions: 0.8 + 0.7 + 0.6 + 0.5 + 0.4 + 0.3 + 0.2 + 0.1
Sum of arithmetic series = [[8 × (0.8 + 0.1)|2]] = 4 × 0.9 = 3.60
Total 8-Year Bank Rent = 3.60 × 12,00,000 = ==Tk. 43,20,000==
Total Client Outflow = 80,00,000 + 43,20,000 = Tk. 1,23,20,000

Answer: (a) ==Tk. 19,60,000==;  (b) ==Tk. 18,40,000==;  (c) ==Tk. 43,20,000==.`,
        shortcut: 'For equal unit buyouts over N years, the average ownership share equals [[first + last|2]]! Here average = (0.80 + 0.10)/2 = 0.45 ⇒ Total rent = 8 × 0.45 × 12,00,000 = Tk. 43.20 lakh.'
      },
      {
        title: 'Murabaha Cost-Plus Pricing & Monthly Installment Calculation',
        problem: 'A bank imports industrial machinery for a corporate client under **Murabaha** at a purchase invoice of `Tk. 40,00,000` plus direct freight and insurance of `Tk. 2,00,000`. The agreed disclosed **markup rate** is `12%` flat on landed cost for a `12-month` deferred repayment. Find **(a)** the total Murabaha sale price, **(b)** the bank’s disclosed markup profit, and **(c)** the equal monthly installment (no down payment).',
        steps: `Given Data (Illustrative):
Purchase Price = Tk. 40,00,000  |  Direct Freight/Insurance = Tk. 2,00,000
Disclosed Markup = 12% flat on Landed Cost  |  N = 12 months

Step 1 (Landed Acquisition Cost):
Landed Cost = 40,00,000 + 2,00,000 = Tk. 42,00,000

Step 2 (Markup Profit & Total Deferred Sale Price):
Markup Profit = 0.12 × 42,00,000 = ==Tk. 5,04,000==
Total Murabaha Sale Price = 42,00,000 + 5,04,000 = ==Tk. 47,04,000==

Step 3 (Equal Monthly Installment):
EMI = [[47,04,000|12]] = ==Tk. 3,92,000 per month==

Note: Approximate effective annual cost (since principal declines monthly) ≈ [[2 × 12|13]] × 12% = 22.15% p.a.
Answer: (a) ==Tk. 47,04,000==;  (b) ==Tk. 5,04,000==;  (c) ==Tk. 3,92,000/month==.`,
        shortcut: 'Always include direct acquisition costs (freight, customs duty, transit insurance) inside Landed Cost before multiplying by (1 + Markup%)!'
      },
      {
        title: 'Sovereign Ijara Sukuk Cash-Flow Valuation (5-Year Hold)',
        problem: 'An Islamic bank subscribes to `Tk. 50 crore` of a **5-year Sovereign Ijara Sukuk** (total issue `Tk. 1,000 crore`) paying semi-annual lease rentals at an annualized rate of `10.40%`. Find **(a)** ownership share of the SPV asset pool, **(b)** semi-annual rental inflow, and **(c)** total cumulative cash inflows over 5 years assuming par asset repurchase at maturity.',
        steps: `Given Data (Illustrative):
Bank Subscription = Tk. 50 crore  |  Total Issue = Tk. 1,000 crore
Annual Lease Rate = 10.40%  |  Frequency m = 2 (semi-annual)  |  Tenor = 5 yrs (10 periods)

Step 1 (Beneficial Ownership Share in SPV Asset):
Share = [[50|1,000]] × 100% = ==5.0%==

Step 2 (Semi-Annual Rental Payment):
Periodic Rate = [[10.40%|2]] = 5.20%
Semi-Annual Rent = 50 × 0.0520 = ==Tk. 2.60 crore==  (Annual = Tk. 5.20 crore)

Step 3 (Total 5-Year Cash Inflows):
Total Rentals (10 periods) = 10 × 2.60 = Tk. 26.00 crore
Asset Repurchase / Dissolution Amount = Tk. 50.00 crore
Cumulative Cash Inflow = 26.00 + 50.00 = ==Tk. 76.00 crore==

Answer: (a) ==5.0%==;  (b) ==Tk. 2.60 crore==;  (c) ==Tk. 76.00 crore==.`,
        shortcut: 'Remember: Unlike a bond coupon, the Tk. 2.60 crore semi-annual payment comes directly from the **lease rental of the underlying public asset** held by the SPV!'
      }
    ],
    setterTraps: [
      'Mudaraba Loss Trap: Even when the profit ratio is 70:30 or 60:40, a Mudarib NEVER bears 30% or 40% of normal financial loss — the capital provider (Rabb-ul-Mal) bears 100% unless negligence/fraud is proven!',
      'Musharaka Loss Ratio Trap: Shariah lets partners pick ANY profit ratio (e.g., 50:50), but LOSS must ALWAYS match exact capital contribution ratio (e.g., 60:40)! Exam setters love swapping the two!',
      'Bai-Salam vs Bai-Muajjal Reversal: Bai-Salam = 100% cash NOW, goods LATER (forward agri finance). Bai-Muajjal = goods NOW, cash LATER (deferred sale). Never flip them!',
      'Late-Payment Penalty Income Trap: Any penalty on overdue Murabaha installments goes to a Charity Account — it is STRICTLY forbidden to record it as bank profit/interest income!',
      'Istisna vs Bai-Salam Flexibility Trap: Bai-Salam mandates 100% FULL spot payment upfront for fungible goods; Istisna is for custom-built assets and ALLOWS staged/deferred payment!',
      'বাংলা সতর্কতা — ইসলামী ব্যাংকে সুকুক (Sukuk) হলো সম্পদ-ভিত্তিক মালিকানা সনদ (co-ownership), ঋণপত্র (debt/bond) নয়। আর বাংলাদেশ সরকারের BGIIB/BGIB মুদারাবা ভিত্তিক এবং BGIS (২০২০) ইজারা/ইস্তিসনা ভিত্তিক সুকুক!'
    ],
    uncommonFramework: `BB AD / Combined Bank SO — Chapter 8 Islamic Banking Written Attack Framework:
1. Define the Core Prohibition First: Anchor every answer in Riba (interest), Gharar (excessive uncertainty), Maysir (gambling), and asset-backed risk sharing (Al-Ghunm bil-Ghurm).
2. Classify the Exact Mode: State who contributes capital, who owns the asset, when title transfers, how profit is priced, AND who bears loss (especially Mudaraba vs Musharaka!).
3. Contrast With Conventional Banking: Build a crisp 3–5 row comparison (Legal Nature, Return Basis, Default Penalty, Balance-Sheet Term, Regulator/SSC).
4. Ground in Bangladesh Context: Cite Bank Company Act 1991, BB Guidelines for Islamic Banking (2009), Shariah Supervisory Committee (SSC), IDR vs ADR, BGIIB (2004), and BGIS Sovereign Sukuk (2020).`,
    mcqs: [
      {
        q: 'In Islamic finance, the Arabic term "Riba" strictly refers to:',
        options: ['Excessive contractual ambiguity', 'Interest or predetermined excess over loan principal', 'Speculative gambling games', 'Charitable endowment funds'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Riba prohibits any predetermined excess paid over debt principal without real asset risk. Gharar = ambiguity, Maysir = gambling. Answer: ==Interest or predetermined excess over loan principal==.'
      },
      {
        q: 'Which Shariah prohibition specifically forbids excessive contractual uncertainty regarding price, quantity, or delivery?',
        options: ['Gharar', 'Maysir', 'Riba', 'Tawarruq'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '==Gharar== means excessive uncertainty/ambiguity in contract terms; Maysir means gambling/chance.'
      },
      {
        q: 'Under a pure Mudaraba contract where Rabb-ul-Mal invests Tk. 40 lakh and Mudarib invests skill only (PSR = 60:40), who bears a normal business loss of Tk. 5 lakh?',
        options: ['Mudarib bears 40% (Tk. 2 lakh)', 'Both share 50:50', 'Rabb-ul-Mal bears 100% (Tk. 5 lakh)', 'Bank Charity Account bears it'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Absent negligence/misconduct, financial loss in Mudaraba is borne ==100% by the capital provider (Rabb-ul-Mal)==, while the Mudarib loses time and effort.'
      },
      {
        q: 'In a Musharaka joint venture where Partner A contributes 75% capital and Partner B contributes 25% capital with an agreed 60:40 profit ratio, how must a net LOSS of Tk. 8 lakh be shared?',
        options: ['60:40 (Tk. 4.8L : Tk. 3.2L)', '50:50 (Tk. 4L : Tk. 4L)', '100% by active partner', '75:25 (Tk. 6L : Tk. 2L)'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Musharaka losses MUST be shared strictly in exact capital ratio (75:25): 0.75 × 8 = Tk. 6L and 0.25 × 8 = Tk. 2L. Answer: ==75:25 (Tk. 6L : Tk. 2L)==.'
      },
      {
        q: 'A bank purchases goods at Tk. 20 lakh landed cost, takes ownership risk, and resells them to a client at Tk. 22.40 lakh (disclosed 12% markup) payable after 1 year. Which contract is this?',
        options: ['Murabaha', 'Bai-Salam', 'Qard Hasan', 'Wadiah'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Cost-plus sale with disclosed markup after bank ownership is ==Murabaha==.'
      },
      {
        q: 'Which Islamic financing contract involves 100% FULL cash payment upfront (spot) with deferred delivery of standardized agricultural goods?',
        options: ['Bai-Muajjal', 'Bai-Salam', 'Ijara', 'Wakalah'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Bai-Salam== = spot payment + deferred commodity delivery (exact reverse of Bai-Muajjal).'
      },
      {
        q: 'Which contract is specifically designed for custom-built infrastructure or manufacturing (such as ships or bridges) and permits staged or deferred payments?',
        options: ['Bai-Salam', 'Wadiah', 'Istisna', 'Hawalah'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: '==Istisna== finances manufactured/constructed non-fungible assets with flexible payment schedules (spot, installments, or deferred).'
      },
      {
        q: 'In Bangladesh, home financing where bank and buyer co-own the property and the buyer pays rent plus gradual unit buyout payments is called:',
        options: ['Bai-Salam', 'Qard Hasan', 'Tawarruq', 'Diminishing Musharaka (HPSM)'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '==Diminishing Musharaka (HPSM — Hire Purchase under Shirkatul Melk)== combines declining co-ownership, rent, and unit buyouts.'
      },
      {
        q: 'In a pure Ijara (Islamic operating lease), who is legally responsible for major structural maintenance and accidental asset loss (absent lessee negligence)?',
        options: ['The lessor (Islamic bank)', 'The lessee (client)', 'The government regulator', 'The raw-material supplier'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Ownership risk stays with the ==lessor (Islamic bank)==; therefore major structural maintenance and takaful/asset insurance belong to the lessor.'
      },
      {
        q: 'If a client willfully defaults on a Murabaha installment in an Islamic bank, any late-payment penalty collected MUST be:',
        options: ['Recorded as interest income', 'Transferred to a separate Charity Account', 'Added to shareholder dividends', 'Paid to the branch manager'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Islamic banks cannot profit from late-payment penalties; collected amounts go strictly to a ==separate Charity Account==.'
      },
      {
        q: 'Which contract forms the legal basis of an interest-free Al-Wadiah Current Account offering guaranteed principal return with discretionary Hiba?',
        options: ['Musharaka', 'Istisna', 'Wadiah (Yad Dhamanah)', 'Bai-Muajjal'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '==Wadiah (Yad Dhamanah)== is safekeeping with guarantee of principal return and optional discretionary gift (Hiba).'
      },
      {
        q: 'What is the Islamic banking equivalent of a zero-interest benevolent loan where only actual principal (plus verifiable admin cost) is repaid?',
        options: ['Murabaha', 'Wakalah', 'Kafalah', 'Qard Hasan'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '==Qard Hasan== literally means "goodly/benevolent loan" — zero interest, principal only.'
      },
      {
        q: 'In Takaful (Islamic insurance), participants’ risk-pool contributions are structured primarily as:',
        options: ['Tabarru (cooperative donation)', 'Fixed-interest deposits', 'Speculative options', 'Subordinated debt'],
        ans: 0,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Takaful pools contributions as ==Tabarru (donation)== into a separate Participants’ Takaful Fund (PTF) to eliminate Gharar and Maysir.'
      },
      {
        q: 'How does a Sukuk certificate fundamentally differ from a conventional corporate bond?',
        options: ['Sukuk pays fixed compound interest', 'Sukuk holders hold undivided ownership in underlying assets', 'Sukuk cannot be issued by sovereign governments', 'Sukuk always matures in 90 days'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Bondholders are creditors holding debt; ==Sukuk holders are co-owners of real assets/usufruct== via an SPV.'
      },
      {
        q: 'In which year did Bangladesh launch its first Sovereign Investment Sukuk (BGIS) through Bangladesh Bank?',
        options: ['2004', '2012', '2020', '2024'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'BGIIB began in 2004, whereas the first **Bangladesh Government Investment Sukuk (BGIS)** was launched in ==December 2020==.'
      },
      {
        q: 'On which Shariah mode is the Bangladesh Government Islamic Investment Bond (BGIIB / BGIB, est. 2004) structured?',
        options: ['Bai-Salam', 'Istisna', 'Qard Hasan', 'Mudaraba'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'BGIIB (often cited as BGIB) is a ==Mudaraba-based== Islamic money-market bond managing short-term bank liquidity.'
      },
      {
        q: 'Which balance-sheet ratio used by Islamic banks in Bangladesh corresponds to the conventional bank ADR (Advance-to-Deposit Ratio)?',
        options: ['IDR (Investment-to-Deposit Ratio)', 'NPL Ratio', 'CRAR', 'NIM'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Because Islamic banks call earning facilities "Investments" rather than "Loans/Advances", they monitor ==IDR (Investment-to-Deposit Ratio)==.'
      },
      {
        q: 'An illustrative 5-year Ijara Sukuk investment of Tk. 20 crore pays semi-annual lease rentals at 10% annualized rate. What is the single semi-annual rental payment?',
        options: ['Tk. 0.50 crore', 'Tk. 1.00 crore', 'Tk. 2.00 crore', 'Tk. 10.00 crore'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Periodic rate = 10% / 2 = 5%. Semi-annual rental = 20 × 0.05 = ==Tk. 1.00 crore==.'
      },
      {
        q: 'In an illustrative Murabaha transaction, landed cost is Tk. 30 lakh and disclosed markup is 15% flat over 1 year. What is the fixed deferred sale price?',
        options: ['Tk. 30.15 lakh', 'Tk. 31.50 lakh', 'Tk. 34.50 lakh', 'Tk. 35.00 lakh'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Sale Price = 30 × (1 + 0.15) = 30 + 4.50 = ==Tk. 34.50 lakh==.'
      },
      {
        q: 'Under Bangladesh Bank’s Shariah governance framework, which body inside every Islamic bank issues product Fatwas and conducts Shariah audits?',
        options: ['Credit Risk Committee', 'Monetary Policy Committee', 'Basel Implementation Cell', 'Shariah Supervisory Committee (SSC)'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'The independent ==Shariah Supervisory Committee (SSC)== reviews contracts, issues opinions, and oversees Shariah compliance audits.'
      }
    ],
    written: [
      {
        q: 'Compare Mudaraba and Musharaka across five core parameters (capital, management, profit sharing, loss bearing, and banking application), and illustrate with a numerical example (Tk. 80 lakh venture earning Tk. 16 lakh profit vs Tk. 10 lakh loss) where capital is 75% Bank : 25% Client under Musharaka with a 60:40 profit ratio.',
        marks: '10 Marks • BB AD / Combined Bank SO Written',
        framework: '1) Brief Shariah PLS intro -> 2) 5-point structured comparison -> 3) Step-by-step Musharaka profit vs loss math -> 4) Key exam takeaway.',
        modelAnswer: `**1. Shariah Foundation:** Both **Mudaraba** and **Musharaka** are Profit-and-Loss Sharing (PLS) equity contracts rooted in **Al-Ghunm bil-Ghurm** (profit entitlement requires real risk exposure) rather than interest (**Riba**).

**2. Core Comparison:**
• **Capital Contribution:** Mudaraba — **100%** by Rabb-ul-Mal (investor); Musharaka — **all partners** contribute capital.
• **Management:** Mudaraba — exclusively by Mudarib; Musharaka — joint or delegated to active partner(s).
• **Profit Sharing:** Both permit a **pre-agreed percentage ratio** (may deviate from capital ratio to reward active management).
• **Loss Bearing:** Mudaraba — **100% by Rabb-ul-Mal** (unless negligence/fraud); Musharaka — **STRICTLY pro-rata to capital share**.
• **Banking Application:** Mudaraba — savings/term deposits & BGIIB; Musharaka — corporate JVs, project syndicates & HPSM (Diminishing Musharaka).

**3. Illustrative Numerical (Musharaka — Tk. 80 lakh Total):**
Given: Bank = 75% (Tk. 60 lakh), Client = 25% (Tk. 20 lakh), Agreed PSR = 60% : 40%.
• **Case A (Profit = Tk. 16 lakh):** Uses agreed PSR (60:40).
  Bank Profit = 0.60 × 16 = ==Tk. 9.60 lakh==  |  Client Profit = 0.40 × 16 = ==Tk. 6.40 lakh==
• **Case B (Loss = Tk. 10 lakh):** MUST use capital ratio (75:25).
  Bank Loss = 0.75 × 10 = ==Tk. 7.50 lakh==  |  Client Loss = 0.25 × 10 = ==Tk. 2.50 lakh==

**4. Conclusion:** Confusing agreed profit ratios with mandatory equity-based loss ratios violates Shariah and invalidates the Musharaka contract.`
      },
      {
        q: 'What is a Sukuk? Explain clearly why Sukuk differs fundamentally from a conventional bond, and briefly discuss the strategic role of BGIS (Bangladesh Government Investment Sukuk) and BGIIB in Bangladesh’s money and capital markets.',
        marks: '10 Marks • BB AD / BIBM Focus Note',
        framework: '1) AAOIFI definition -> 2) 5 key Sukuk vs Bond distinctions -> 3) BGIIB (2004) short-term liquidity role -> 4) BGIS (2020) long-term infrastructure role.',
        modelAnswer: `**1. Definition of Sukuk:** According to AAOIFI, **Sukuk** are certificates of equal value representing **undivided shares in the ownership of tangible assets, usufruct, services, or equity of a specific project**. Rather than lending money for interest, investors fund an asset via a **Special Purpose Vehicle (SPV)** and earn lease rentals (**Ijara**), trade markups (**Murabaha**), or profit shares.

**2. Sukuk vs Conventional Bonds:**
• **Legal Claim:** Bondholders are **creditors** holding an IOU; Sukuk holders are **beneficial co-owners** of underlying assets.
• **Return Basis:** Bonds pay fixed coupon interest (**Riba**); Sukuk distributes asset-generated rentals or profit.
• **Use of Proceeds:** Sukuk proceeds must fund exclusively **Shariah-compliant (Halal)** activities.
• **Pricing & Risk:** Bonds track interest rates and issuer credit; Sukuk reflects underlying asset cash flows and ownership risk.
• **Tradability:** Under AAOIFI rules, secondary-market Sukuk trading requires a predominantly tangible asset backing (benchmark ≥ 51%).

**3. Strategic Role of BGIIB and BGIS in Bangladesh:**
• **BGIIB (2004 — Mudaraba Money Market):** Enables Islamic banks, which cannot trade conventional T-Bills or interest-bearing Call Money, to park surplus short-term funds (3–6 months) and meet SLR/emergency liquidity needs.
• **BGIS (2020 — Sovereign Sukuk):** Allows the Government of Bangladesh to mobilize low-cost, asset-backed long-term funds for flagship development projects (e.g., safe drinking water, rural infrastructure, primary education) while deepening the domestic Islamic capital market and offering banks an eligible high-quality liquid asset (HQLA).`
      },
      {
        q: 'Explain the mechanics of Diminishing Musharaka (HPSM) and compute the Year 1, Year 2, and Year 3 bank rent and total client payments on an illustrative Tk. 60 lakh vehicle purchase (client 25% equity = Tk. 15 lakh; bank 75% equity = Tk. 45 lakh split into 3 equal annual buyout units; annual fair rent = Tk. 8 lakh).',
        marks: '10 Marks • Private Bank MTO / BIBM Numerical',
        framework: '1) Define Diminishing Musharaka / HPSM (3 pillars) -> 2) Schedule table/steps for Years 1–3 -> 3) Verify total buyout & rent sum.',
        modelAnswer: `**1. Mechanics:** **Diminishing Musharaka (HPSM)** merges three legally distinct elements: (i) joint co-ownership (**Shirkatul Melk**), (ii) leasing of the bank’s share to the client (**Ijara**), and (iii) periodic unilateral buyout of bank equity units until the client owns **100%** of the asset.

**2. Illustrative 3-Year Payment Schedule:**
Given: Asset = Tk. 60 lakh  |  Bank Initial Share = 75% (Tk. 45 lakh = 3 units × Tk. 15 lakh)  |  Annual Rent = Tk. 8 lakh.

• **Year 1 (Bank Owns 75% = 45/60):**
  Rent = 0.75 × 8,00,000 = Tk. 6,00,000  |  Unit Buyout = Tk. 15,00,000
  Total Year 1 Payment = ==Tk. 21,00,000==

• **Year 2 (Bank Owns 50% = 30/60):**
  Rent = 0.50 × 8,00,000 = Tk. 4,00,000  |  Unit Buyout = Tk. 15,00,000
  Total Year 2 Payment = ==Tk. 19,00,000==

• **Year 3 (Bank Owns 25% = 15/60):**
  Rent = 0.25 × 8,00,000 = Tk. 2,00,000  |  Unit Buyout = Tk. 15,00,000
  Total Year 3 Payment = ==Tk. 17,00,000==

**3. Summary Check:**
Total Principal Repaid = 3 × 15,00,000 = ==Tk. 45,00,000== (client now owns 100%!).
Total Bank Rent Earned = 6 + 4 + 2 = ==Tk. 12,00,000==.
Total Client Payments = ==Tk. 57,00,000==.`
      },
      {
        q: 'Critically evaluate the core operational and governance challenges facing Islamic banking in Bangladesh (e.g., liquidity instruments, Shariah audit independence, asset concentration in Murabaha/Bai-Muajjal, and legal framework gaps) and propose 4 practical reforms.',
        marks: '10 Marks • BB AD Analytical Short Essay',
        framework: '1) Acknowledge scale & growth -> 2) Identify 4 core structural challenges -> 3) Map 4 concrete Bangladesh Bank / policy reforms.',
        modelAnswer: `Islamic banking has grown into a systemic pillar of Bangladesh’s financial sector, mobilizing substantial domestic deposits and promoting financial inclusion. However, rapid expansion without matching institutional infrastructure exposes four structural vulnerabilities.

**Key Challenges:**
1. **Heavy Reliance on Debt-Like Markups:** Instead of pure equity PLS (**Mudaraba/Musharaka**), portfolios cluster heavily in **Murabaha and Bai-Muajjal**, mirroring conventional credit risk while under-delivering genuine risk sharing.
2. **Shallow Liquidity & Treasury Tools:** Although **BGIIB** and **BGIS** improved liquidity options, secondary-market depth remains far thinner than conventional T-Bill/Repo markets.
3. **Shariah Governance & Audit Independence:** Because Shariah Supervisory Committees (SSCs) are often appointed and remunerated by individual banks, perceived conflicts of interest can weaken independent fatwa enforcement.
4. **Absence of a Standalone Islamic Banking Act:** Operating solely under general provisions of the **Bank Company Act 1991** plus regulatory guidelines leaves gray areas in dispute resolution and resolution/merger regimes.

**Practical Reforms:**
1. **Enact a Comprehensive Islamic Banking Act** defining Shariah governance, liquidation waterfalls, and Takaful linkages clearly.
2. **Establish a Centralized National Shariah Board** at Bangladesh Bank to harmonize fatwas and standardize product audits across all Islamic banks and windows.
3. **Deepen Tradable Money-Market Sukuk** (expanding sovereign BGIS and short-term Shariah liquidity instruments) to strengthen monetary policy transmission.
4. **Incentivize Genuine PLS Financing** for CMSMEs and green/agricultural ventures via targeted Bangladesh Bank refinance lines and standardized digital credit monitoring.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Digital Banking, National Payment Rails, Fintech, AML/CFT & ESG
  // =========================================================================
  {
    id: 'bf-ch9-digital-banking-payments-aml',
    title: 'Chapter 9: Digital Banking, Payment Rails, Fintech, AML/CFT (MLPA 2012) & Green ESG',
    textbook: 'Bangladesh Bank PSD Circulars • MLPA 2012 & BFIU Guidelines • FATF 40 Recommendations • BB Sustainable Finance Policy',
    basicsBn: 'বাংলাদেশ ব্যাংক এডি ও ব্যাংক এসও পরীক্ষার অন্যতম আধুনিক ও হাই-ইয়েল্ড অধ্যায় এটি। এখানে বাংলাদেশের ন্যাশনাল পেমেন্ট রেইল (BACH = BACPS + BEFTN, BD-RTGS, NPSB, BINIMOY, BanglaQR), MFS ও ডিজিটাল ব্যাংক, ফিনটেক (CBS, Open Banking, CBDC, ISO 20022), মানিলন্ডারিং প্রতিরোধ আইন ২০১২ (MLPA 2012), BFIU, FATF 40 Recs, CTR বনাম STR, এবং গ্রিন ব্যাংকিং/ESG ও সাইবার সিকিউরিটি সম্পূর্ণ ইংরেজি মাধ্যমে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Bangladesh National Payment Rails: BACH, BACPS, BEFTN, BD-RTGS & NPSB',
        body: 'Bangladesh Bank’s **Payment Systems Department (PSD)** operates the country’s interoperable digital clearing and settlement backbone, transforming paper-based settlements into automated electronic rails. See Fig. BF8.1(b).',
        diagram: 'fig-bf-islamic-fintech',
        bullets: [
          '**BACH (Bangladesh Automated Clearing House — est. 2010):** The umbrella automated clearing platform comprising **two distinct sub-systems**: **BACPS** (cheque clearing) and **BEFTN** (paperless electronic funds transfers).',
          '**BACPS (Bangladesh Automated Cheque Processing System):** Uses **Cheque Imaging and Truncation (CIT)** — scanned images replace physical cheques. Features **Regular Value** clearing (cheques below Tk. 5 lakh) and **High Value** clearing (cheques **Tk. 5,00,000 / Tk. 5 lakh and above**, faster same-day settlement).',
          '**BEFTN (Bangladesh Electronic Funds Transfer Network):** Batch-based, paperless **credit and debit** electronic clearing used for salaries, dividends, pensions, tax refunds, and utility mandates — **zero charge for customers** with **no upper transaction cap** (settlement runs in scheduled daily sessions).',
          '**BD-RTGS (Real-Time Gross Settlement — est. 2015):** Continuous, real-time, irrevocable **gross** (transaction-by-transaction, not netted!) interbank settlement in **BDT** (minimum **Tk. 1,00,000 / Tk. 1 lakh**, except government/VAT/customs/duty payments) and **designated foreign currencies** (USD, EUR, GBP, JPY, CAD, CNY — check BB PSD updates).',
          '**NPSB (National Payment Switch Bangladesh — est. 2012):** Interoperable retail switch connecting **ATM, POS, Internet Banking Fund Transfer (IBFT), and QR** networks across participating banks — enabling 24/7 card-to-card and bank-to-bank instant retail payments.',
          '**Cross-Border Messaging (SWIFT):** Domestic rails settle local currency; cross-border payment instructions and Letters of Credit travel globally over **SWIFT** (migrated/transitioning globally toward structured **ISO 20022** data standards).'
        ]
      },
      {
        heading: 'BINIMOY, BanglaQR, MFS, Agent Banking & Digital Banks',
        body: 'To accelerate cashless inclusion across urban and rural Bangladesh, Bangladesh Bank introduced interoperable platforms linking traditional banks, Mobile Financial Services (**MFS**), and digital-only banking licenses.',
        bullets: [
          '**BINIMOY (Interoperable Digital Transaction Platform — IDTP):** Launched in **November 2022** to allow seamless **Bank ↔ MFS ↔ PSP** transfers via simple virtual aliases (VIDs) and **Request-to-Pay (RTP)** functions (check live operational status/fees in latest BB PSD notices!).',
          '**BanglaQR:** Bangladesh Bank’s unified, **EMVCo-compliant national QR standard** enabling customers using any participating Bank App or MFS App to pay merchants by scanning a **single interoperable QR code** — eliminating merchant sticker clutter.',
          '**MFS (Mobile Financial Services — launched 2011):** Bank-led mobile wallet ecosystem (e.g., **bKash, Nagad** [postal/interim model], **Rocket, Upay, MCash**). Drives domestic P2P, salary disbursement, utility bills, merchant payments, and inbound remittances for millions of unbanked citizens.',
          '**Agent Banking (guidelines issued 2013):** Brings formal banking services (deposits, KYC, utility bills, remittances, small loans) to **rural/unbanked areas** via authorized third-party retail agents operating biometrically verified devices at far lower cost than brick-and-mortar branches.',
          '**Digital Banks (BB Guidelines 2023):** Branchless banks operating **solely via digital apps/platforms** (one physical headquarters only; no walk-in branches) with **minimum paid-up capital Tk. 125 crore** (illustrative statutory launch threshold — vs Tk. 500 crore for new traditional commercial banks!) and AI/data-driven retail/CMSME lending focus.',
          '**e-KYC (Electronic Know Your Customer):** Biometric / NID-linked instant digital onboarding (simplified & regular e-KYC tiers) introduced by **BFIU** in 2020, slashing account-opening time from days to minutes while lowering transaction-limit risks.'
        ]
      },
      {
        heading: 'Core Banking, Fintech, Open Banking, Blockchain, CBDC & ISO 20022',
        body: 'Modern banking exams routinely test emerging financial-technology vocabulary alongside legacy payment infrastructure.',
        bullets: [
          '**CBS (Core Banking Solution):** Centralized, real-time server platform interconnecting all bank branches so customers can deposit/withdraw/transact at **any branch ("anywhere banking")** with instant ledger updates.',
          '**Open Banking & APIs:** Secure, **customer-consented** data sharing through standardized **APIs (Application Programming Interfaces)** allowing licensed third-party fintech apps to aggregate accounts, score credit, or initiate payments.',
          '**Blockchain & Distributed Ledger Technology (DLT):** Decentralized, cryptographically chained, tamper-evident ledger shared across nodes — enabling near-instant trade-finance document tracking, smart contracts, and cross-border reconciliation.',
          '**CBDC (Central Bank Digital Currency):** Digital legal tender issued directly as a **liability of the central bank** (e.g., China’s e-CNY, India’s e-Rupee, pilot research globally including **Digital Taka** feasibility studies at BB) — fundamentally different from volatile, unbacked **cryptocurrencies** like Bitcoin!',
          '**ISO 20022:** Global XML/JSON **financial messaging standard** replacing legacy SWIFT MT formats with **richer, structured remittance/beneficiary data** — dramatically reducing AML false positives and enabling straight-through processing (STP).',
          '**RegTech & SupTech:** **RegTech** automates regulatory reporting, e-KYC, and transaction monitoring for commercial banks; **SupTech** helps central banks (like BB) detect systemic risk, anomalies, and market misconduct automatically.'
        ]
      },
      {
        heading: 'AML/CFT Framework: MLPA 2012, BFIU & Three Stages of Money Laundering',
        body: 'Anti-Money Laundering (**AML**) and Combating the Financing of Terrorism (**CFT**) protect banking integrity against illicit capital flows, corruption, fraud, and sanctions evasion.',
        bullets: [
          '**Statutory Foundation in Bangladesh:** **Money Laundering Prevention Act, 2012 (MLPA 2012, amended 2015)** and **Anti-Terrorism Act, 2009 (amended 2012 & 2013)** govern AML/CFT enforcement, predicate offences (27 listed categories under MLPA!), freezing orders, and severe imprisonment/fine penalties (e.g., up to 4–12 years imprisonment and fine double the involved property or Tk. 10 lakh, whichever is higher!).',
          '**BFIU (Bangladesh Financial Intelligence Unit):** Autonomous national central agency housed in Bangladesh Bank responsible for receiving, analyzing, and disseminating **CTR**, **STR**, and **SAR** intelligence; member of the global **Egmont Group** (2013) and founding member of **APG (Asia/Pacific Group on Money Laundering)**.',
          '**Stage 1 — Placement:** Physically introducing illicit cash ("dirty money") into the formal financial system — e.g., **smurfing/structuring** deposits below CTR limits, cash-intensive front businesses, or buying monetary instruments.',
          '**Stage 2 — Layering:** Creating complex webs of financial transactions (shell companies, wire hops across jurisdictions, crypto swaps, invoice juggling) to **sever the audit trail** and disguise original source.',
          '**Stage 3 — Integration:** Re-entering laundered funds into the legitimate economy as **apparently clean wealth** — real estate purchases, luxury assets, fake business profits, or capital-market equity.',
          '**Tipping-Off Prohibition (Strict Offence!):** Under MLPA 2012, bank staff are **STRICTLY forbidden** from alerting a customer that an STR/SAR has been filed or an investigation is underway — tipping off is a punishable criminal offence!'
        ]
      },
      {
        heading: 'CTR vs STR/SAR, FATF 40 Recommendations & Trade-Based Money Laundering (TBML)',
        body: 'Every bank officer — from MTO to BB AD — must distinguish **rule-based mandatory reporting (CTR)** from **risk-based analytical reporting (STR/SAR)** and recognize trade-based red flags.',
        bullets: [
          '**CTR (Cash Transaction Report):** Mandatory **threshold-based** monthly report submitted to BFIU (by the **21st of the following month**) covering any single cash deposit/withdrawal or **aggregate daily cash transactions in one account ≥ Tk. 10,00,000 (Tk. 10 lakh)** (or equivalent foreign currency).',
          '**STR / SAR (Suspicious Transaction / Activity Report):** **Risk-based** report filed when ANY transaction or attempted activity lacks apparent economic/lawful rationale — **NO minimum monetary threshold!** Must be submitted **immediately** upon reasonable suspicion without waiting for month-end.',
          '**FATF (Financial Action Task Force — est. 1989, Paris):** Global standard-setter created by the G7. Issues the **40 Recommendations** (international AML/CFT/CPF blueprint covering CDD, PEP screening, wire-transfer "Travel Rule", beneficial ownership, and DNFBPs) and maintains **Black List** (High-Risk Jurisdictions — Call for Action) and **Grey List** (Increased Monitoring).',
          '**CDD, EDD & PEPs:** **CDD (Customer Due Diligence)** verifies identity, beneficial owner, and purpose; **EDD (Enhanced Due Diligence)** applies mandatory senior-management approval and source-of-wealth checks to **PEPs (Politically Exposed Persons)**, high-risk countries, and correspondent banking.',
          '**TBML (Trade-Based Money Laundering):** Disguising illicit value transfer via international trade invoices — via **(1) Over-/Under-invoicing**, **(2) Multiple invoicing**, **(3) Over-/Under-shipment**, or **(4) Falsely described / phantom goods**. BB enforces **Guidelines for Prevention of TBML**!',
          '**Record Retention & CAMLCO:** Banks must retain KYC, CDD, and transaction records for **at least 5 years** after account closure/transaction end, and appoint a senior **CAMLCO (Chief Anti-Money Laundering Compliance Officer)** plus branch-level **BAMLCO**.'
        ]
      },
      {
        heading: 'Green Banking, Sustainable Finance (ESG) & Banking Cyber Resilience',
        body: 'Bangladesh Bank is recognized globally as a pioneer in **green central banking**, integrating climate-risk governance with rigorous IT/cyber-security defenses for digitized payment rails.',
        bullets: [
          '**Three Pillars of ESG:** **Environmental** (carbon footprint, renewables, ETPs, green buildings), **Social** (financial inclusion, gender equity, labor safety, CMSMEs), and **Governance** (board independence, ethics, AML transparency, anti-corruption).',
          '**Bangladesh Bank Sustainable Finance Policy (2020 & updates):** Distinguishes **Direct Green Finance** (100% pure green projects like solar, biogas, ETP, green brick kilns — BB benchmark target **5% of total term loans**) from broader **Sustainable Finance** (green + agriculture + CMSME + social housing — BB benchmark target **20% of net loans**; check latest SFD circulars!).',
          '**Environmental & Social Risk Management (ESRM) & Climate Risk Fund:** Banks must screen industrial loans using **ESRM checklists** (rating Low/Medium/High environmental risk) and allocate a share of CSR budgets to a dedicated **Climate Risk Fund** plus publish annual Green Banking disclosures.',
          '**Green Bonds, Refinance Schemes & Taxonomy:** BB operates dedicated low-cost **Green Transformation Fund (GTF)** and green refinance lines supporting RMG energy efficiency, effluent treatment plants (ETPs), and LEED-certified green factories (Bangladesh leads globally in LEED-certified garment plants!).',
          '**Core Cyber Threats in Banking:** **Phishing / Vishing / Smishing**, **Ransomware**, **ATM Skimming / Jackpotting**, **SQL Injection**, **DDoS**, **Credential Stuffing**, and **Business Email Compromise (BEC)** (recall the landmark 2016 Bangladesh Bank SWIFT cyber heist lesson!).',
          '**Cyber Resilience Controls & Metrics:** **Multi-Factor Authentication (MFA)**, **Zero-Trust Architecture**, **SIEM/SOC 24×7 monitoring**, **End-to-End Encryption (TLS 1.3 / AES-256)**, **PCI-DSS** for card security, **Data Center / Disaster Recovery (DR)** drills, **RTO (Recovery Time Objective)**, **RPO (Recovery Point Objective)**, and BB’s **ICT Security Guidelines**.'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: Bangladesh National Payment Rails — Comparison Matrix',
        headers: ['Payment Rail', 'Launch / Body', 'Settlement Type', 'Min / Max Limit (BDT)', 'Primary Use Case'],
        rows: [
          ['BACPS (Regular)', '2010 / BB-BACH', 'Batch (T+0 / T+1)', 'Below Tk. 5 lakh', 'Standard interbank paper cheque imaging'],
          ['BACPS (High Value)', '2010 / BB-BACH', 'Same-day batch', 'Tk. 5 lakh & above', 'Urgent high-value corporate cheques'],
          ['BEFTN', '2011 / BB-BACH', 'Batch (daily sessions)', 'No floor / No cap', 'Salaries, dividends, pensions (Tk. 0 fee)'],
          ['BD-RTGS', '2015 / BB-PSD', 'Real-Time Gross', 'Min Tk. 1L (excl. govt)', 'Large urgent BDT & 6 FX interbank transfers'],
          ['NPSB', '2012 / BB-PSD', 'Real-Time Retail', 'Bank-set retail limits', 'Interbank ATM, POS, IBFT & card switch'],
          ['BINIMOY (IDTP)', 'Nov 2022 / BB', 'Real-Time Alias', 'Per BB tier caps', 'Bank ↔ MFS ↔ PSP interoperable transfers'],
          ['BanglaQR', 'BB / EMVCo', 'Real-Time Retail', 'Per retail app limits', 'Single universal merchant QR code payments'],
          ['MFS', '2011 / Bank-led', 'Real-Time Wallet', 'Tiered daily/monthly', 'P2P, bills, cash-in/out, unbanked inclusion'],
          ['SWIFT / ISO 20022', 'Global Co-op', 'Cross-border msg', 'No system ceiling', 'International wire transfers & LC MT700']
        ]
      },
      {
        title: 'Table 9.2: CTR vs STR / SAR — Mandatory AML Reporting Distinctions',
        headers: ['Parameter', 'CTR (Cash Transaction Report)', 'STR / SAR (Suspicious Activity)'],
        rows: [
          ['Trigger Basis', 'Objective monetary threshold (rule-based)', 'Reasonable suspicion (risk-based judgment)'],
          ['BD Statutory Threshold', '≥ Tk. 10,00,000 cash in 1 acct / 1 day', 'NO minimum threshold (even Tk. 1!)'],
          ['Transaction Type', 'Cash deposit or withdrawal (incl. FCY eq.)', 'Any cash, wire, LC, trade, or attempted txn'],
          ['Submission Deadline', 'Monthly (by 21st of following month)', 'Immediately upon forming suspicion'],
          ['Receiving Authority', 'BFIU (goAML electronic portal)', 'BFIU (goAML electronic portal)'],
          ['Customer Notification', 'Normal routine bank record (no tip-off)', 'STRICTLY prohibited (tipping-off is a crime!)'],
          ['Structuring Example', 'Misses single-day ≥ Tk. 10L filter!', 'Caught directly as smurfing STR!'],
          ['Record Retention', 'Minimum 5 years (MLPA 2012)', 'Minimum 5 years after closure / STR'],
          ['Legal Safe Harbor', 'Protected good-faith reporting', 'Protected good-faith reporting under MLPA']
        ]
      },
      {
        title: 'Table 9.3: Key AML/CFT, TBML, Green Banking & Cyber Terms Reference',
        headers: ['Term / Acronym', 'Full Form / Law', 'Core Meaning / Exam Anchor'],
        rows: [
          ['MLPA 2012', 'Money Laundering Prevention Act', 'Amended 2015; 27 predicate offences; BFIU mandate'],
          ['BFIU', 'BD Financial Intelligence Unit', 'National FIU; Egmont Group (2013) & APG member'],
          ['FATF', 'Financial Action Task Force', 'Est. 1989 (Paris); 40 Recs; Black & Grey Lists'],
          ['PEP / EDD', 'Politically Exposed Person / EDD', 'Higher risk; requires senior approval & wealth check'],
          ['TBML', 'Trade-Based Money Laundering', 'Over/under-invoicing, phantom or multiple invoices'],
          ['CAMLCO / BAMLCO', 'Chief / Branch AML Officer', 'Dedicated AML compliance officers in every bank'],
          ['ESRM', 'Env. & Social Risk Management', 'Mandatory environmental scoring of industrial loans'],
          ['CBDC', 'Central Bank Digital Currency', 'Digital legal tender (liability of central bank)'],
          ['RTO / RPO', 'Recovery Time / Point Objective', 'Max tolerable downtime (RTO) & data loss (RPO)'],
          ['PCI-DSS', 'Payment Card Industry Data Sec.', 'Global encryption & security standard for card data']
        ]
      }
    ],
    formulas: [
      {
        name: 'BD-RTGS vs BEFTN & BACPS High-Value Thresholds',
        eq: 'RTGS Min (BDT) = Tk. 1,00,000,   BACPS High-Value ≥ Tk. 5,00,000,   BEFTN = Unlimited (Tk. 0 fee)',
        note: 'Government VAT/tax/customs/duty payments are exempt from the Tk. 1 lakh RTGS minimum.'
      },
      {
        name: 'MFS Cash-Out Charge & Effective Round-Trip Cost',
        eq: 'Cash-Out Fee = Amount × Charge%,   Effective Cost% = [[P2P Fee + Cash-Out Fee|Amount]] × 100%',
        note: 'App cash-out tiers are typically lower than USSD menu charges; check provider schedules.'
      },
      {
        name: 'CTR Single-Day Aggregate Trigger Rule (BFIU)',
        eq: 'CTR Triggered if  Σ Cash Deposits (1 day, 1 acct) ≥ Tk. 10,00,000  OR  Σ Cash Withdrawals ≥ Tk. 10,00,000',
        note: 'Multiple sub-threshold cash deposits on the SAME day still trigger CTR if their sum ≥ Tk. 10 lakh!'
      },
      {
        name: 'TBML Over-Invoicing Amount & Illicit Capital Outflow',
        eq: 'Over-Invoice (USD) = Declared Invoice − Fair Market Value,   Outflow (BDT) = Over-Invoice × FX Rate',
        note: 'Under-invoicing exports works identically in reverse to park export proceeds abroad!'
      },
      {
        name: 'Over-Invoicing Percentage Check (Red-Flag Deviation)',
        eq: 'Deviation (%) = [[∣Declared Unit Price − Fair Market Price∣|Fair Market Price]] × 100%',
        note: 'Large unexplained deviations (e.g., > 20–25%) trigger TBML EDD/STR review.'
      },
      {
        name: 'Direct Green Finance Ratio (BB Benchmark 5% of Term Loans)',
        eq: 'Direct Green Ratio = [[Direct Green Disbursement|Total Term Loan Disbursement]] × 100%',
        note: 'Verify live percentage threshold in the latest Bangladesh Bank Sustainable Finance circular.'
      },
      {
        name: 'Sustainable Finance Ratio (BB Benchmark 20% of Net Loans)',
        eq: 'Sustainable Finance Ratio = [[Total Sustainable Finance|Total Net Loan Disbursement]] × 100%',
        note: 'Encompasses Direct Green + eligible social, agri, and CMSME sustainable financing.'
      },
      {
        name: 'System Availability / SLA Downtime Calculation',
        eq: 'Max Annual Downtime (min) = (1 − Availability Fraction) × 525,600 min',
        note: '1 non-leap year = 365 × 24 × 60 = 525,600 min. At 99.95% uptime ⇒ max 262.8 min/year.'
      },
      {
        name: 'Digital Bank Minimum Paid-Up Capital Comparison',
        eq: 'Digital Bank Capital = Tk. 125 crore   vs   New Conventional Bank = Tk. 500 crore  ([[1|4]] ratio)',
        note: 'Reflects Bangladesh Bank 2023 Digital Bank Licensing Guidelines (branchless model).'
      },
      {
        name: 'MLPA 2012 Statutory Maximum Fine Benchmark',
        eq: 'Max Fine = max(2 × Value of Involved Property,  Tk. 10,00,000)',
        note: 'Paired with 4 to 12 years imprisonment and mandatory confiscation of laundered proceeds.'
      }
    ],
    workedExamples: [
      {
        title: 'Multi-Rail Payment Routing & Fee Optimization (Illustrative)',
        problem: 'A Dhaka corporate treasury must execute 4 domestic BDT payments today: (1) urgent interbank vendor settlement of `Tk. 2,50,000`, (2) bulk salary credit of `Tk. 45,000`, (3) rural unbanked contractor payout of `Tk. 20,000` cashed out via MFS USSD (`1.85%` illustrative fee), and (4) instant interbank card/app refund of `Tk. 15,000` via NPSB (`Tk. 10` illustrative cap). Identify the **correct rail** for each and compute total customer transaction cost.',
        steps: `Given Data (Illustrative Tariffs):
(1) Tk. 2,50,000 urgent interbank  |  (2) Tk. 45,000 salary
(3) Tk. 20,000 MFS cash-out (1.85%)  |  (4) Tk. 15,000 instant IBFT (Tk. 10 cap)

Step 1 (Select Optimal Rail & Compute Fee):
• (1) Tk. 2,50,000 ≥ Tk. 1,00,000 urgent ⇒ **BD-RTGS**  |  Fee (illustrative) = Tk. 100.00
• (2) Tk. 45,000 batch salary ⇒ **BEFTN**  |  Fee = Tk. 0.00
• (3) Tk. 20,000 rural cash-out ⇒ **MFS**  |  Fee = 20,000 × 0.0185 = Tk. 370.00
• (4) Tk. 15,000 instant retail ⇒ **NPSB (IBFT)**  |  Fee = Tk. 10.00

Step 2 (Total Transaction Cost):
Total Cost = 100 + 0 + 370 + 10 = ==Tk. 480.00==

Answer: Rails = ==BD-RTGS, BEFTN, MFS, NPSB==;  Total Fee = ==Tk. 480.00==.`,
        shortcut: 'Even though Tk. 2,50,000 is 12.5× larger than Tk. 20,000, the MFS percentage fee (Tk. 370) is 3.7× costlier than flat-fee RTGS (Tk. 100)!'
      },
      {
        title: 'MFS Cash-Out Fee & Effective Round-Trip Percentage',
        problem: 'A garment worker sends `Tk. 12,000` to her family via MFS (`Tk. 5` flat P2P fee). Compare the family’s withdrawal fee using **(a)** USSD cash-out at `1.85%` vs **(b)** MFS app cash-out at `1.49%` (illustrative tiers). Compute **(c)** total annual savings if this transfer occurs every month and **(d)** effective round-trip % cost under USSD.',
        steps: `Given Data (Illustrative):
Principal = Tk. 12,000  |  P2P Fee = Tk. 5
USSD Cash-Out = 1.85%  |  App Cash-Out = 1.49%

Step 1 (Part a & b — Single Cash-Out Fees):
USSD Fee = 12,000 × 0.0185 = ==Tk. 222.00==
App Fee = 12,000 × 0.0149 = ==Tk. 178.80==
Monthly Savings = 222.00 − 178.80 = Tk. 43.20

Step 2 (Part c — Annual Savings Over 12 Months):
Annual Savings = 12 × 43.20 = ==Tk. 518.40==

Step 3 (Part d — Effective Round-Trip Cost Under USSD):
Total Cost = 5.00 + 222.00 = Tk. 227.00
Effective % = [[227.00|12,000]] × 100% = ==1.89%== (1.8917%)

Answer: (a) ==Tk. 222.00==;  (b) ==Tk. 178.80==;  (c) ==Tk. 518.40/yr==;  (d) ==1.89%==.`,
        shortcut: 'Percentage difference: 1.85% − 1.49% = 0.36%. Over 12 × 12,000 = Tk. 1,44,000/yr ⇒ 0.0036 × 1,44,000 = Tk. 518.40 instantly!'
      },
      {
        title: 'AML Structuring ("Smurfing") vs CTR Threshold Detection',
        problem: 'An importer’s current account receives cash deposits of `Tk. 9,50,000` on Sunday, `Tk. 9,40,000` on Monday, and `Tk. 9,60,000` on Tuesday (all at three different branches). On Wednesday, the client receives a separate `Tk. 6,00,000` cash deposit in the morning and `Tk. 4,50,000` cash deposit in the afternoon. Determine **(a)** which day(s) trigger a mandatory **CTR**, **(b)** total 4-day cash volume, and **(c)** whether an **STR** is required.',
        steps: `Given Data (BFIU CTR Rule = ≥ Tk. 10,00,000 in 1 account in 1 day):
Sunday = Tk. 9,50,000  |  Monday = Tk. 9,40,000  |  Tuesday = Tk. 9,60,000
Wednesday = Tk. 6,00,000 + Tk. 4,50,000 = Tk. 10,50,000

Step 1 (Part a — CTR Check Day by Day):
• Sunday: 9.50L < 10.00L → No CTR
• Monday: 9.40L < 10.00L → No CTR
• Tuesday: 9.60L < 10.00L → No CTR
• Wednesday (aggregate same day!): 6.00L + 4.50L = **10.50L ≥ 10.00L** → ==CTR REQUIRED==!

Step 2 (Part b — Total 4-Day Cash Volume):
Total = 9.50 + 9.40 + 9.60 + 10.50 = ==Tk. 39,00,000== (Tk. 39 lakh)

Step 3 (Part c — STR Assessment):
Three consecutive days hovering just below Tk. 10 lakh across multiple branches is classic **structuring / smurfing (Placement stage)**.
Therefore: ==YES — Immediate STR filing to BFIU via goAML is REQUIRED (NO tipping-off!)==.

Answer: (a) ==Wednesday only (Tk. 10.50 lakh)==;  (b) ==Tk. 39,00,000==;  (c) ==YES — Immediate STR==.`,
        shortcut: 'CTR tracks **daily aggregate per account** (not per deposit slip!). Even 6L + 4.5L = 10.5L crosses the line!'
      },
      {
        title: 'TBML Over-Invoicing Capital-Flight Quantification',
        problem: 'During LC document scrutiny, a trade compliance officer inspects an import invoice for `10,000` industrial valves declared at `USD 18.00/unit` (total `USD 1,80,000`). International market benchmarking verifies fair market value at `USD 12.00/unit`. Using an illustrative exchange rate of `Tk. 120/USD`, compute **(a)** the price-deviation percentage, **(b)** total over-invoiced amount in USD, and **(c)** potential illicit capital outflow in BDT.',
        steps: `Given Data (Illustrative):
Units = 10,000  |  Declared Price = USD 18/unit  |  Fair Value = USD 12/unit
FX Rate = Tk. 120 / USD

Step 1 (Part a — Price Deviation Percentage):
Deviation % = [[18 − 12|12]] × 100% = [[6|12]] × 100% = ==50.0% over-invoiced==

Step 2 (Part b — Over-Invoiced Amount in USD):
Declared Total = 10,000 × 18 = USD 1,80,000
Fair Market Total = 10,000 × 12 = USD 1,20,000
Over-Invoice = 1,80,000 − 1,20,000 = ==USD 60,000==

Step 3 (Part c — Potential Illicit Outflow in BDT):
BDT Outflow = 60,000 × 120 = ==Tk. 72,00,000== (Tk. 72 lakh)

Answer: (a) ==50.0%==;  (b) ==USD 60,000==;  (c) ==Tk. 72,00,000== (escalate for TBML EDD/STR!).`,
        shortcut: 'Over-invoicing **imports** moves extra FX out of the country (capital flight); under-invoicing **exports** keeps extra FX *outside* the country!'
      },
      {
        title: 'ESG Green Finance Target Check & 99.95% Cyber SLA Downtime',
        problem: 'A commercial bank has total net loans of `Tk. 8,000 crore` and term loans of `Tk. 3,000 crore`. Current disbursements are `Tk. 1,720 crore` in Sustainable Finance (benchmark `20%` of net loans) and `Tk. 112.50 crore` in Direct Green Finance (benchmark `5%` of term loans). Meanwhile, its CBS uptime SLA is `99.95%`. Find **(a)** surplus/shortfall on both green benchmarks, and **(b)** maximum permissible annual CBS downtime in minutes.',
        steps: `Given Data (Illustrative Portfolio; BB Benchmarks):
Net Loans = Tk. 8,000 cr  |  Term Loans = Tk. 3,000 cr
Sustainable Actual = Tk. 1,720 cr  |  Direct Green Actual = Tk. 112.50 cr
SLA Uptime = 99.95%  |  Non-leap year = 365 × 24 × 60 = 525,600 min

Step 1 (Part a — Sustainable & Direct Green Gaps):
Sustainable Target (20%) = 0.20 × 8,000 = Tk. 1,600 cr
Actual = 1,720 cr (21.50%) ⇒ ==Surplus of Tk. 120 crore== ✓

Direct Green Target (5%) = 0.05 × 3,000 = Tk. 150 cr
Actual = 112.50 cr (3.75%) ⇒ ==Shortfall of Tk. 37.50 crore== ✗

Step 2 (Part b — Maximum Annual Downtime at 99.95%):
Downtime Fraction = 1 − 0.9995 = 0.0005
Max Downtime = 0.0005 × 525,600 = ==262.8 minutes/year== (≈ 4 hrs 22.8 min)

Answer: (a) Sustainable ==+Tk. 120 cr surplus==, Direct Green ==−Tk. 37.50 cr shortfall==;  (b) ==262.8 min/year==.`,
        shortcut: 'Memorize **99.9% = 525.6 min/yr (~8.76 hrs)**, so **99.95% = half = 262.8 min/yr**, and **99.99% = 52.56 min/yr**!'
      }
    ],
    setterTraps: [
      'BACH Sub-System Trap: BACH is NOT one product — it has TWO arms: BACPS (cheque imaging) and BEFTN (paperless EFT). Never equate BACH solely with cheques!',
      'BD-RTGS "Gross" vs "Net" Trap: RTGS settles transactions individually (gross) and immediately (real-time) — NOT netted in end-of-day batches like BACH!',
      'CTR vs STR Threshold Trap: CTR has a ≥ Tk. 10 lakh daily cash trigger per account; STR has ZERO minimum threshold and covers non-cash/trade/attempted transactions too!',
      'Tipping-Off Criminal Trap: Telling a loyal client "We paused this transfer because BFIU requires an STR" is NOT polite customer service — it is a criminal tipping-off offence under MLPA 2012!',
      'CBDC vs Cryptocurrency Trap: A CBDC is legal tender issued and backed by the central bank (centralized sovereign liability); Bitcoin is a decentralized, unbacked crypto-asset!',
      'বাংলা সতর্কতা — Placement হলো অবৈধ নগদ টাকা প্রথম ব্যাংকে ঢুকানো; Layering হলো লেনদেনের জাল বুনে উৎস আড়াল করা; আর Integration হলো সেই টাকা বৈধ সম্পদ (যেমন জমি/ব্যবসা) হিসেবে অর্থনীতিতে ফিরিয়ে আনা!'
    ],
    uncommonFramework: `BB AD / Combined Bank SO — Chapter 9 Digital Rails & AML/CFT Written Framework:
1. Payment Rails Question: Draw the distinction cleanly by Speed (real-time vs batch), Settlement (gross vs net), Instrument (cheque vs EFT vs card/QR), and Threshold (RTGS Tk. 1L / BACPS HV Tk. 5L / BEFTN unlimited).
2. AML/CFT Question: Anchor immediately to MLPA 2012 (amended 2015), ATA 2009, BFIU, and FATF 40 Recs; walk through Placement → Layering → Integration and CTR vs STR (plus zero tipping-off!).
3. TBML Question: Identify exact red flag (over/under-invoicing, multiple invoicing, phantom goods), show market-price benchmark math, and state EDD + goAML STR escalation.
4. ESG & Cyber Question: Pair BB Sustainable Finance ratios (Direct Green vs Sustainable) with layered cyber defense (MFA, encryption, SIEM/SOC, DR, RTO/RPO, ICT Security Guidelines).`,
    mcqs: [
      {
        q: 'Which two clearing platforms operate under the Bangladesh Automated Clearing House (BACH)?',
        options: ['BACPS and BEFTN', 'NPSB and BD-RTGS', 'BINIMOY and BanglaQR', 'SWIFT and MFS'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'BACH consists of ==BACPS== (cheque imaging) and ==BEFTN== (electronic funds transfer).'
      },
      {
        q: 'What is the minimum threshold for a High-Value cheque under BACPS same-day clearing in Bangladesh?',
        options: ['Tk. 1,00,000', 'Tk. 5,00,000', 'Tk. 10,00,000', 'Tk. 50,00,000'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Cheques of ==Tk. 5,00,000 (5 lakh) and above== clear through the BACPS High-Value session.'
      },
      {
        q: 'What is the minimum transaction limit for standard domestic BDT interbank transfers via BD-RTGS (excluding government/tax payments)?',
        options: ['Tk. 10,000', 'Tk. 50,000', 'Tk. 1,00,000', 'Tk. 5,00,000'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Standard BD-RTGS requires a minimum of ==Tk. 1,00,000 (1 lakh)== per transfer; govt VAT/tax/customs duties are exempt.'
      },
      {
        q: 'Which electronic payment rail in Bangladesh charges zero customer fee and has no upper transaction limit for batch salary credits?',
        options: ['MFS', 'NPSB', 'BACPS', 'BEFTN'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '==BEFTN== is Bangladesh’s batch credit/debit rail with zero fee and no upper limit, ideal for payroll and dividends.'
      },
      {
        q: 'In which year was the National Payment Switch Bangladesh (NPSB) launched to connect interbank ATM and POS networks?',
        options: ['2012', '2004', '2018', '2022'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '==NPSB== went live in **2012** (BD-RTGS launched in 2015; BINIMOY in Nov 2022).'
      },
      {
        q: 'What does the acronym BINIMOY represent in Bangladesh’s digital payment ecosystem?',
        options: ['Automated Cheque Scanning Machine', 'Interoperable Digital Transaction Platform (IDTP)', 'Bangladesh Credit Information Bureau', 'Central Bank Foreign Reserve Vault'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Launched in November 2022, BINIMOY is Bangladesh Bank’s ==Interoperable Digital Transaction Platform (IDTP)== connecting banks, MFS, and PSPs.'
      },
      {
        q: 'What is the standardized global QR merchant payment specification adopted by Bangladesh Bank under the name BanglaQR?',
        options: ['EMVCo standard', 'SWIFT MT103', 'SHA-512', 'Basel IV'],
        ans: 0,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '==BanglaQR== follows the **EMVCo** interoperable QR standard so any bank or MFS app can scan one merchant code.'
      },
      {
        q: 'Under Bangladesh Bank’s 2023 Digital Bank Licensing Guidelines, what is the minimum paid-up capital for a digital bank?',
        options: ['Tk. 50 crore', 'Tk. 125 crore', 'Tk. 250 crore', 'Tk. 500 crore'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Digital banks require ==Tk. 125 crore== minimum paid-up capital (one-fourth of Tk. 500 crore for new traditional commercial banks).'
      },
      {
        q: 'Which global XML/JSON financial messaging standard replaces legacy SWIFT MT formats with richer structured payment data?',
        options: ['HTTP 1.1', 'ASCII 9001', 'ISO 20022', 'UCP 600'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==ISO 20022== delivers structured, richer remittance and compliance data across cross-border and domestic payment rails.'
      },
      {
        q: 'Which statement accurately distinguishes a Central Bank Digital Currency (CBDC) from Bitcoin?',
        options: ['CBDC is decentralized with no issuer', 'CBDC relies purely on anonymous mining', 'CBDC has unlimited private supply', 'CBDC is sovereign digital legal tender issued by the central bank'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'A ==CBDC is direct legal tender backed as a central bank liability==, unlike volatile decentralized cryptocurrencies.'
      },
      {
        q: 'Which is the correct sequence of the three classic stages of money laundering?',
        options: ['Placement → Layering → Integration', 'Layering → Placement → Integration', 'Integration → Layering → Placement', 'Structuring → Clearing → Settlement'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Illicit cash first enters via ==Placement==, obscures its trail via ==Layering==, and re-emerges cleanly via ==Integration==.'
      },
      {
        q: 'Breaking a Tk. 25 lakh illicit cash sum into three separate Tk. 8.3 lakh deposits to dodge daily reporting triggers is known as:',
        options: ['Integration', 'Structuring (Smurfing)', 'Factoring', 'Syndication'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Splitting cash into sub-threshold slices to evade CTR filters is ==structuring (smurfing)== — a classic Placement red flag!'
      },
      {
        q: 'Under current BFIU instructions in Bangladesh, what is the single-day aggregate cash threshold per account that triggers a mandatory CTR?',
        options: ['Tk. 2,00,000', 'Tk. 5,00,000', 'Tk. 10,00,000', 'Tk. 25,00,000'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Cash deposits OR withdrawals aggregating ==Tk. 10,00,000 (10 lakh) or more== in a single account in one day trigger a monthly CTR.'
      },
      {
        q: 'What is the minimum monetary threshold required before a bank must file a Suspicious Transaction Report (STR) with BFIU?',
        options: ['Tk. 1,00,000', 'Tk. 5,00,000', 'Tk. 10,00,000', 'No minimum threshold'],
        ans: 3,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Unlike CTR, an STR is risk-based and has ==NO minimum threshold== — report immediately upon reasonable suspicion!'
      },
      {
        q: 'Which global body issues the 40 Recommendations setting international AML/CFT standards and maintains the Black & Grey Lists?',
        options: ['FATF', 'WTO', 'BIS', 'UNDP'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'The ==Financial Action Task Force (FATF)== (est. 1989, Paris) sets the global 40 Recommendations.'
      },
      {
        q: 'In international trade finance, over-invoicing imports is primarily used as a Trade-Based Money Laundering (TBML) technique to:',
        options: ['Lower customs import duty', 'Move excess foreign exchange out of the country', 'Delay bank cheque clearing', 'Earn BEFTN interest'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Declaring USD 18/unit instead of fair value USD 12/unit sends an extra USD 6/unit abroad through the banking channel — ==capital flight==!'
      },
      {
        q: 'Under the Money Laundering Prevention Act (MLPA) 2012 of Bangladesh, for how long must banks retain customer KYC and transaction records after account closure?',
        options: ['1 year', '3 years', 'At least 5 years', '15 years'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'MLPA 2012 mandates retaining KYC/CDD and transaction records for ==at least 5 years== after account closure or completion.'
      },
      {
        q: 'In Bangladesh Bank’s Sustainable Finance Policy, ESRM stands for:',
        options: ['Electronic Settlement Risk Mechanism', 'External Sovereign Rating Manual', 'Equity Swap Regulatory Model', 'Environmental and Social Risk Management'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '==ESRM (Environmental and Social Risk Management)== screens loan applicants for ecological and social risk exposure.'
      },
      {
        q: 'If an online Core Banking System (CBS) commits to 99.95% uptime across a standard 365-day year (525,600 minutes), what is the maximum permissible annual downtime?',
        options: ['262.8 minutes', '52.6 minutes', '525.6 minutes', '720.0 minutes'],
        ans: 0,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Downtime = (1 − 0.9995) × 525,600 = 0.0005 × 525,600 = ==262.8 minutes/year== (≈ 4 hr 23 min).'
      },
      {
        q: 'In banking disaster recovery planning, RPO (Recovery Point Objective) measures:',
        options: ['Maximum acceptable duration of system outage', 'Maximum acceptable amount of data loss measured in time', 'Number of physical bank branches offline', 'Annual software licensing cost'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '**RTO** = max tolerable downtime; ==RPO = max tolerable data loss== (back-up frequency window!).'
      }
    ],
    written: [
      {
        q: 'Draft a crisp comparison of BACPS, BEFTN, BD-RTGS, and NPSB, explaining clearly which payment rail you would recommend for (i) paying salaries to 1,200 factory staff, (ii) urgent Tk. 8 crore interbank bond settlement, (iii) settling a Tk. 12 lakh corporate cheque, and (iv) instant Tk. 18,000 retail POS/card transfer.',
        marks: '10 Marks • BB AD / Combined Bank SO Written',
        framework: '1) Define BACH vs PSD rails -> 2) Compare Speed, Settlement, Threshold, Fee -> 3) Assign exact rail to each of the 4 cases with justification.',
        modelAnswer: `**1. Overview:** Bangladesh Bank’s Payment Systems Department (PSD) operates a multi-tiered electronic payment architecture replacing slow manual clearing with automated batch (**BACH = BACPS + BEFTN**) and real-time (**BD-RTGS, NPSB**) rails.

**2. Optimal Rail Assignment:**
• **(i) 1,200 Factory Staff Salaries → BEFTN:** Paperless bulk-credit batch network with **zero customer fee** and **no transaction cap**, ideally built for high-volume recurring payroll.
• **(ii) Urgent Tk. 8 Crore Interbank Bond Settlement → BD-RTGS:** Continuous, irrevocable **real-time gross settlement** (exceeds Tk. 1 lakh floor) eliminates settlement lag and systemic counterparty risk.
• **(iii) Tk. 12 Lakh Corporate Cheque → BACPS (High-Value Clearing):** Because Tk. 12 lakh ≥ **Tk. 5 lakh**, it clears through the same-day **High-Value** Cheque Imaging & Truncation (CIT) session.
• **(iv) Instant Tk. 18,000 Retail Card/POS Transfer → NPSB:** Bangladesh’s 24/7 interoperable retail switch connects ATMs, POS terminals, and IBFT apps instantly across banks.

**3. Core Takeaway:** Selecting the right rail balances **urgency, settlement finality, ticket size, and transaction cost** across retail and wholesale segments.`
      },
      {
        q: 'Explain the three stages of Money Laundering and distinguish clearly between a CTR and an STR under Bangladesh’s MLPA 2012 and BFIU framework. Include a brief note on tipping-off and FATF 40 Recommendations.',
        marks: '10 Marks • BB AD / BIBM Compliance Answer',
        framework: '1) MLPA 2012 & BFIU anchor -> 2) Placement / Layering / Integration -> 3) CTR vs STR (threshold, timing, basis) -> 4) Tipping-off offence + FATF.',
        modelAnswer: `**1. Legal Framework:** In Bangladesh, AML/CFT enforcement is governed by the **Money Laundering Prevention Act, 2012 (amended 2015)** and the **Anti-Terrorism Act, 2009**, implemented by the **Bangladesh Financial Intelligence Unit (BFIU)** — an Egmont Group and APG member aligned with the **FATF 40 Recommendations**.

**2. Three Stages of Money Laundering:**
• **Placement:** Injecting illegal cash into the formal financial system (e.g., **smurfing/structuring** sub-threshold deposits or cash-intensive fronts).
• **Layering:** Masking the illicit trail through complex multi-jurisdiction wire hops, shell entities, or invoice manipulation.
• **Integration:** Re-introducing laundered funds as legitimate wealth (real estate, equity holdings, luxury purchases).

**3. CTR vs STR Distinctions:**
• **CTR (Cash Transaction Report):** Mandatory **threshold-based** monthly report (by 21st of next month) covering any account with **≥ Tk. 10,00,000** single-day cash deposits or withdrawals (aggregate).
• **STR (Suspicious Transaction Report):** **Risk-based** report covering any unusual transaction or attempt — **NO minimum monetary threshold** — filed **immediately** on the goAML portal.

**4. Tipping-Off & Global Link:** Alerting a client that an STR is filed or under probe (**tipping-off**) is a **punishable criminal offence** under MLPA 2012. Compliance with **FATF 40 Recs** (CDD, EDD on PEPs, beneficial ownership, Travel Rule) protects Bangladesh’s correspondent banking relationships worldwide.`
      },
      {
        q: 'Write a structured short note on Trade-Based Money Laundering (TBML) with a quantitative illustration showing how an import over-invoice of USD 40,000 drains domestic foreign-exchange reserves (use illustrative FX rate Tk. 120/USD). Suggest 4 bank-level preventive controls.',
        marks: '10 Marks • BB AD Trade & Foreign Exchange Written',
        framework: '1) Define TBML & 4 methods -> 2) Illustrative over-invoice math -> 3) Macro FX reserve harm -> 4) 4 practical bank-level controls.',
        modelAnswer: `**1. Definition & Core Methods:** **TBML** disguises the cross-border movement of illicit proceeds by exploiting legitimate international trade transactions and Letters of Credit. Four classic methods are: **(i) Over-/Under-invoicing**, **(ii) Multiple invoicing**, **(iii) Over-/Under-shipment**, and **(iv) Phantom / misdescribed goods**.

**2. Illustrative Calculation (Import Over-Invoicing):**
Suppose an importer opens an LC for **8,000 units** declared at **USD 20/unit** (USD 1,60,000), while verified fair market price is **USD 15/unit** (USD 1,20,000).
• Over-invoiced amount = 1,60,000 − 1,20,000 = ==USD 40,000== (33.33% above market!)
• At illustrative FX = Tk. 120/USD, hidden capital flight = 40,000 × 120 = ==Tk. 48,00,000==.
This directly drains official foreign-exchange reserves and feeds informal **hundi** channels.

**3. Four Bank-Level Preventive Controls:**
1. **Automated Price-Verification Tools:** Benchmark unit HS-code prices against global customs/commodity databases before issuing LCs.
2. **Third-Party Vessel & Dual-Use Screening:** Verify container tracking, bills of lading, and port-of-origin logs to catch phantom shipments.
3. **Enhanced Due Diligence (EDD) on Related Parties:** Flag buyer–seller ownership overlap or sudden unexplained shipment-volume spikes.
4. **CAMLCO / BFIU Escalation:** Reject unsubstantiated price deviations and file immediate **STRs** via goAML without tipping off the applicant.`
      },
      {
        q: 'How is Bangladesh Bank advancing Green Banking and ESG Finance alongside Cyber Resilience in an increasingly cashless banking system? Present a balanced policy overview.',
        marks: '10 Marks • Combined Bank SO / Focus Writing Note',
        framework: '1) Twin transition (Green + Digital) -> 2) BB Sustainable Finance / ESRM / Green Refinance -> 3) Digital threats & Cyber Resilience stack -> 4) Concluding synergy.',
        modelAnswer: `Modern central banking faces a twin transformation: **decarbonizing credit allocation** while **hardening digital payment infrastructure**. Bangladesh Bank has emerged as an early developing-economy leader in integrating both priorities.

**1. Green Banking & ESG Initiatives:**
• **Sustainable & Direct Green Finance Targets:** Commercial banks track both **Direct Green Finance** (renewable energy, ETPs, green brick kilns — benchmark 5% of term loans) and broader **Sustainable Finance** (benchmark 20% of net loans).
• **ESRM Screening & Climate Risk Fund:** Industrial loans undergo mandatory Environmental & Social Risk Management ratings, supported by dedicated CSR-funded climate-risk reserves.
• **Green Refinance & LEED Leadership:** Low-cost refinance windows such as the **Green Transformation Fund (GTF)** helped position Bangladesh’s RMG sector as a global leader in LEED-certified green factories.

**2. Cyber Resilience for Digital Rails:**
As **BD-RTGS, NPSB, MFS, BanglaQR, and Digital Banks** surge, attack surfaces widen (phishing, ransomware, BEC, ATM skimming, SWIFT-level threats). Bangladesh Bank enforces **ICT Security Guidelines** requiring **24×7 SIEM/SOC monitoring**, **Multi-Factor Authentication (MFA)**, **Zero-Trust segmentation**, **encrypted end-to-end messaging (TLS/AES)**, **PCI-DSS** compliance, and periodic **Disaster Recovery (DR)** drills anchored to strict **RTO/RPO** benchmarks.

**Conclusion:** Sustainable growth requires **both** climate-resilient balance sheets and cyber-resilient payment rails — protecting ordinary depositors’ trust alongside the planet.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: International Orgs, BD Economy, Quick Ratios & Focus/Viva Vault
  // =========================================================================
  {
    id: 'bf-ch10-intl-orgs-bd-economy-focus-vault',
    title: 'Chapter 10: International Orgs, BD Economy, Accounting Ratios & Focus Writing / Letter / Viva Vault',
    textbook: 'IMF & World Bank Handbooks • Bangladesh Economic Review • Kieso Financial Accounting • Past BB AD & Combined Bank SO Written Vault',
    basicsBn: 'অধ্যবসায় প্ল্যাটফর্মের ২৫তম ও চূড়ান্ত বইয়ের শেষ অধ্যায়! এখানে আন্তর্জাতিক আর্থিক প্রতিষ্ঠান (IMF/SDR, বিশ্বব্যাংকের ৫টি অঙ্গসংগঠন IBRD/IDA/IFC/MIGA/ICSID, ADB, AIIB, IsDB, NDB, WTO, BIS), বাংলাদেশের অর্থনীতির স্তম্ভ ও LDC উত্তরণ (নভেম্বর ২০২৬), দ্রুত আর্থিক অনুপাত (Current/Quick/D-E/Inventory Turnover/Break-Even/Depreciation), এবং বাংলাদেশ ব্যাংক এডি ও ব্যাংক এসও পরীক্ষার জন্য সম্পূর্ণ ইংরেজি Focus Writing Essay, Formal Business Letter ও Viva Master Vault একত্রে দেওয়া হলো।',
    sections: [
      {
        heading: 'Bretton Woods Institutions: IMF (SDR) & World Bank Group’s Five Arms',
        body: 'Established at the **1944 Bretton Woods Conference** (New Hampshire, USA), the **IMF** and **World Bank** remain the twin pillars of global macroeconomic stability and development financing. See Fig. BF7.1 and Fig. BF1.1.',
        diagram: 'fig-bf-macro-bop',
        bullets: [
          '**IMF (International Monetary Fund — HQ: Washington, D.C., 1945):** Safeguards **Balance of Payments (BoP)** stability, monitors exchange rates, publishes the World Economic Outlook (WEO), and provides conditional stabilization lending (e.g., **ECF / EFF / RSF**). Voting power depends on member **Quotas**.',
          '**SDR (Special Drawing Right — "Paper Gold", est. 1969):** IMF’s international **reserve asset** (NOT a standalone currency — a potential claim on freely usable member currencies!). Valued daily from a **5-currency basket** (2022–2027 review weights: **USD 43.38%, EUR 29.31%, CNY 12.28%, JPY 7.59%, GBP 7.44%**; CNY joined Oct 2016!).',
          '**World Bank Arm 1 — IBRD (1944):** Lends to creditworthy **middle-income** and developing governments on near-market terms (IBRD + IDA together form the core "World Bank").',
          '**World Bank Arm 2 — IDA (1960):** The "soft-loan window" providing **concessional, near-zero-interest long-term credits and grants** to the **poorest countries** (Bangladesh is historically one of IDA’s largest cumulative recipients!).',
          '**World Bank Arms 3, 4 & 5 — IFC, MIGA & ICSID:** **IFC (1956)** funds **private-sector** enterprises in developing nations; **MIGA (1988)** supplies **political-risk insurance** guarantees for FDI; **ICSID (1966)** resolves international **investor–state arbitration disputes**.'
        ]
      },
      {
        heading: 'Regional MDBs, Trade & Central-Bank Bodies: ADB, AIIB, IsDB, NDB, WTO & BIS',
        body: 'Beyond Bretton Woods, regional multilateral development banks (**MDBs**) and global regulatory/trade bodies shape infrastructure financing, Islamic trade, tariffs, and bank capital norms.',
        bullets: [
          '**ADB (Asian Development Bank — HQ: Manila, est. 1966):** Key Asia-Pacific infrastructure & climate financier; historically led by a Japanese president (major shareholders: Japan & USA). **Major lender to Bangladesh** (power, transport, education, urban resilience).',
          '**AIIB (Asian Infrastructure Investment Bank — HQ: Beijing, est. 2016):** China-initiated multilateral infrastructure bank prioritizing green connectivity, energy, and digital infrastructure across Asia and beyond (Bangladesh is a **founding member**!).',
          '**IsDB (Islamic Development Bank — HQ: Jeddah, est. 1975):** Shariah-compliant multilateral lender funding member states (OIC members including **Bangladesh**) via **Murabaha, Istisna, Ijara, and ITFC** energy/trade facilities.',
          '**NDB (New Development Bank — HQ: Shanghai, est. 2015):** Established by the **BRICS** bloc (Brazil, Russia, India, China, South Africa; expanded membership **including Bangladesh**, which joined in **2021**!).',
          '**WTO (World Trade Organization — HQ: Geneva, est. 1995):** Replaced **GATT (1947)** via the **Marrakesh Agreement (1994)** to police multilateral trade rules, tariffs, **MFN (Most-Favored Nation)**, and **National Treatment** principles (note Dispute Settlement Body).',
          '**BIS (Bank for International Settlements — HQ: Basel, est. 1930):** Often called the **"Central Bank of Central Banks"**! Hosts the **Basel Committee on Banking Supervision (BCBS)** — architect of **Basel I, II, and III** capital/liquidity accords!'
        ]
      },
      {
        heading: 'Bangladesh Economy Pillars, Financial Regulators & LDC Graduation (Nov 2026)',
        body: 'Bangladesh’s macroeconomic story blends export-led manufacturing resilience, remittance buffers, rural microfinance, and a historic transition out of **UN Least Developed Country (LDC)** status. See Fig. BF1.1.',
        diagram: 'fig-bf-financial-sys',
        bullets: [
          '**RMG (Ready-Made Garments):** Dominant merchandise export earner (**over 80%** of total exports), anchored by strong backward linkages in knitwear and global leadership in **LEED-certified green factories** — yet faces urgent **export diversification** imperatives (leather, pharma, ICT, agro-processing, jute).',
          '**Wage-Earner Remittances:** Lifeline of the **Current Account** and FX reserves (formal inflows incentivized by the **2.5% government cash incentive** benchmark — verify live updates!). Main corridors: Middle East (KSA, UAE), USA, UK, Malaysia, and EU.',
          '**Agriculture, CMSME & Rural Resilience:** Agriculture guarantees food security and absorbs ~40% of employment; **CMSMEs (Cottage, Micro, Small & Medium Enterprises)** power grassroots job creation and targeted BB refinance lines (especially women entrepreneurs).',
          '**Blue Economy & Demographic Dividend:** Maritime boundary settlements (**ITLOS 2012** with Myanmar; **PCA 2014** with India) opened vast Bay of Bengal prospects in fisheries, LNG/offshore energy, ports, and shipping. Over **half the population is working-age** — demanding skill upgrading!',
          '**Bangladesh LDC Graduation Schedule (24 November 2026):** Having met all **three UN CDP graduation criteria** (**GNI per capita, Human Assets Index [HAI], and Economic & Environmental Vulnerability Index [EVI]**) across two consecutive triennial reviews (2018 & 2021), Bangladesh is scheduled to graduate from LDC status on **24 November 2026** (always note any official UN transition updates in live current affairs!).',
          '**Post-Graduation Trade Reality:** Duty-free, quota-free (**DFQF**) access (e.g., EU **EBA** scheme — 3-year transition grace period post-graduation!) and TRIPS pharmaceutical waivers phase out gradually — demanding **productivity gains, FTAs/EPAs, GSP+ compliance, and stronger corporate governance**.'
        ]
      },
      {
        heading: 'Financial Accounting Quick Ratios: Liquidity, Solvency, Activity & Profitability',
        body: 'Bank MTO, Combined Bank SO, and BB AD written/MCQ papers routinely test corporate borrower credit-analysis ratios — memorize exact numerators, denominators, and interpretation traps!',
        bullets: [
          '**Liquidity Ratios (Short-Term Ability to Pay):** **Current Ratio** = [[Current Assets|Current Liabilities]] (rule of thumb ≈ 1.5–2.0×). **Quick (Acid-Test) Ratio** = [[CA − Inventory − Prepaids|CL]] (excludes illiquid inventory & prepaids; benchmark ≈ 1.0×!). **Cash Ratio** = [[Cash + Marketable Sec.|CL]].',
          '**Solvency / Leverage Ratios (Long-Term Debt Safety):** **Debt-to-Equity (D/E)** = [[Total Liabilities (or Interest Debt)|Shareholders’ Equity]] (always state which numerator convention!). **Debt Ratio** = [[Total Liabilities|Total Assets]]. **Times Interest Earned (TIE)** = [[EBIT|Interest Expense]].',
          '**Activity / Efficiency Ratios:** **Inventory Turnover** = [[COGS|Average Inventory]] (**NOT Sales!** — avoid exam trap!). **Receivables Turnover** = [[Net Credit Sales|Average AR]]. **Asset Turnover** = [[Net Sales|Average Total Assets]].',
          '**Cash Conversion Cycle (CCC):** `CCC = DIO + DSO − DPO`, where `DIO = 360 / Inv. Turnover`, `DSO = 360 / AR Turnover`, `DPO = 360 / AP Turnover` (use 365 if problem states 365-day year!). Lower/shorter CCC = faster cash recovery!',
          '**Profitability Ratios:** **Gross Margin** = [[Gross Profit|Sales]]; **Net Margin** = [[Net Income|Sales]]; **ROA** = [[Net Income|Avg. Total Assets]]; **ROE** = [[Net Income|Avg. Equity]] (**DuPont:** `ROE = Net Margin × Asset Turnover × Equity Multiplier`!).',
          '**Net Working Capital (NWC):** `NWC = Current Assets − Current Liabilities`. Positive NWC indicates short-term operational cushion; sudden spikes in Inventory/AR inside CA can mask cash distress!'
        ]
      },
      {
        heading: 'Break-Even Analysis & Depreciation Methods (Straight-Line vs DDB)',
        body: 'Project appraisal and corporate credit checks test **Cost–Volume–Profit (CVP / Break-Even)** thresholds and the **accounting/tax impact of depreciation methods**.',
        bullets: [
          '**Contribution Margin (CM):** `CM per unit = Selling Price (P) − Variable Cost per unit (V)`. **CM Ratio** = [[P − V|P]]. Contribution margin first pays Fixed Costs; every unit sold beyond break-even adds `CM` directly to operating profit!',
          '**Break-Even Point (BEP):** **BEP (units)** = [[Fixed Costs (FC)|P − V]]. **BEP (revenue)** = [[FC|CM Ratio]]. Always round BEP **UP** to the next whole unit if fractional!',
          '**Target Profit & Margin of Safety:** Units for Target Profit `π` = [[FC + π|P − V]]. **Margin of Safety (%)** = [[Actual Sales − BEP Sales|Actual Sales]] × 100% — measures how far sales can drop before incurring a loss!',
          '**Straight-Line Depreciation (SL):** Constant annual expense = [[Cost − Salvage Value|Useful Life (N)]]. Simple, predictable, matches uniform asset wear.',
          '**Double-Declining Balance (DDB — Accelerated):** Rate = [[2|N]]. Annual Depreciation = `DDB Rate × Beginning Book Value` (**ignores Salvage Value in the base**, yet **NEVER** depreciates ending Book Value below Salvage Value!). Higher early-year expense lowers Year-1 tax and boosts early operating cash flow!',
          '**Non-Cash Expense Rule:** Depreciation reduces **Accounting Net Income** and **Tax Paid**, but **does NOT reduce Operating Cash Flow** — always **ADD depreciation back** when calculating cash flow from operations (`OCF = Net Income + Depreciation + ΔWC adjustments`).'
        ]
      },
      {
        heading: 'BB AD / Combined Bank SO Focus Writing, Business Letter & Viva Master Vault',
        body: 'High-scoring bank written exams reward **structured clarity, verified policy anchors, crisp formal tone, and balanced argumentation** — plus confident, concise **Viva** delivery.',
        bullets: [
          '**Focus Writing 5-Paragraph Blueprint (20–30 Marks, 350–450 Words):** (1) Hook + thesis + context metric; (2) 2–3 core **strengths / drivers**; (3) 2–3 **structural challenges**; (4) **4–5 numbered concrete policy reforms** (mention BB, BSEC, NBR, ESG, digitization!); (5) Crisp forward-looking conclusion.',
          '**Formal Banking Business Letter Format (10–15 Marks):** Sender Ref/Date → Inside Address → **Salutation** → **Bold Subject Line** → Body (Purpose → Specific Request/Facts/Dates → Action Requested) → **Complimentary Close** (`Yours faithfully,` when Dear Sir/Madam; `Yours sincerely,` when named!) → Signature Block + Enclosures (`Encl.`).',
          '**Top 5 High-Yield Focus Writing Topics:** (1) LDC Graduation: Opportunities & Challenges; (2) Controlling Inflation & Monetary Policy Transmission; (3) Tackling Non-Performing Loans (NPLs) & Governance; (4) Cashless Digital Banking & Cybersecurity; (5) Export Diversification, Remittances & Blue Economy.',
          '**Viva Golden Rule (15–30 Seconds per Answer):** Answer **direct fact first**, add **1 sharp policy/current example**, and **stop cleanly** — never bluff unknown numbers! Acknowledge honestly ("Sir/Madam, I am not certain of the exact latest figure, though conceptually…").',
          '**Top Viva Question Clusters:** Personal/Subject Fit ("Why banking after your major?"); Current Monetary Policy (live Policy Repo, SDF, SLF, inflation, FX reserves, USD/BDT rate — **verify day before Viva!**); Banking Laws (BB Order 1972, Bank Company Act 1991, NI Act 1881, MLPA 2012, Artha Rin Adalat 2003).',
          '**Final Mindset for অধ্যবসায় Book 3:** Pair conceptual mastery from these **10 chapters** with **latest 1-month newspaper/BB MPS updates** right before your exam day — accuracy + composure beats guesswork every time!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: Major International Financial & Trade Organizations — Quick Facts',
        headers: ['Organization', 'Est. Year', 'Headquarters', 'Core Mandate / Key Exam Fact'],
        rows: [
          ['IMF', '1945 (BW ’44)', 'Washington, D.C.', 'BoP stability, SDR reserve asset, WEO report'],
          ['IBRD (WB Arm 1)', '1944', 'Washington, D.C.', 'Middle-income govt loans (market-linked)'],
          ['IDA (WB Arm 2)', '1960', 'Washington, D.C.', 'Poorest countries soft loans / grants'],
          ['IFC (WB Arm 3)', '1956', 'Washington, D.C.', 'Private-sector equity & debt finance'],
          ['MIGA (WB Arm 4)', '1988', 'Washington, D.C.', 'Political-risk insurance guarantees for FDI'],
          ['ICSID (WB Arm 5)', '1966', 'Washington, D.C.', 'Investor–state arbitration disputes'],
          ['ADB', '1966', 'Manila, Philippines', 'Asia-Pacific infrastructure & climate MDB'],
          ['AIIB', '2016', 'Beijing, China', 'Infrastructure MDB (BD is founding member)'],
          ['IsDB', '1975', 'Jeddah, KSA', 'Shariah-compliant OIC development bank'],
          ['NDB / WTO / BIS', '’15 / ’95 / ’30', 'Shanghai / Geneva / Basel', 'BRICS bank (BD ’21) / Trade / Basel accords']
        ]
      },
      {
        title: 'Table 10.2: IMF SDR 5-Currency Basket Weights (2022–2027 Review Period)',
        headers: ['Currency', 'ISO Code', 'Basket Weight (%)', 'Fixed Amount / SDR', 'Entry / Note'],
        rows: [
          ['US Dollar', 'USD', '43.38%', '0.57813', 'Original core reserve currency'],
          ['Euro', 'EUR', '29.31%', '0.37379', 'Replaced DEM & FRF (1999)'],
          ['Chinese Renminbi', 'CNY', '12.28%', '1.09930', 'Added 1 Oct 2016 (5th currency)'],
          ['Japanese Yen', 'JPY', '7.59%', '13.45200', 'Original Asia-Pacific anchor'],
          ['British Pound', 'GBP', '7.44%', '0.08087', 'Original core reserve currency'],
          ['Total Basket Sum', 'SDR (XDR)', '100.00%', '—', 'Reviewed every 5 years by IMF Board'],
          ['SDR Nature', 'Reserve Asset', '—', '—', 'Not a currency; claim on usable currencies'],
          ['Next Check Reminder', '2027 Review', '—', '—', 'Confirm updated weights after 2027 review']
        ]
      },
      {
        title: 'Table 10.3: Essential Corporate Credit & Financial Accounting Ratios',
        headers: ['Ratio Name', 'Category', 'Exact Formula', 'Healthy Signal / Trap'],
        rows: [
          ['Current Ratio', 'Liquidity', 'Current Assets / Current Liabilities', '1.5–2.0× (watch stale inventory)'],
          ['Quick (Acid-Test)', 'Liquidity', '(CA − Inv − Prepaids) / CL', '≥ 1.0× (stricter cash test)'],
          ['Cash Ratio', 'Liquidity', '(Cash + Marketable Sec.) / CL', 'Conservative immediate liquidity'],
          ['Debt-to-Equity (D/E)', 'Solvency', 'Total Liabilities / Equity (specify!)', 'Lower = safer cushion vs shocks'],
          ['Times Interest Earned', 'Coverage', 'EBIT / Interest Expense', 'Higher = safer debt service'],
          ['Inventory Turnover', 'Activity', 'COGS / Average Inventory', 'Use COGS, NEVER Sales!'],
          ['Days Inventory (DIO)', 'Activity', '360 / Inventory Turnover', 'Lower days = faster cash turn'],
          ['Cash Conversion Cycle', 'Efficiency', 'DIO + DSO − DPO', 'Shorter = stronger working capital'],
          ['Return on Equity (ROE)', 'Profitability', 'Net Income / Average Equity', 'DuPont: Margin × Turn × Lev.']
        ]
      }
    ],
    formulas: [
      {
        name: 'SDR Basket Value in USD (5-Currency Weighted Sum)',
        eq: 'Value_SDR(USD) = USD_amt + (EUR_amt × FX_EUR) + (CNY_amt × FX_CNY) + (JPY_amt × FX_JPY) + (GBP_amt × FX_GBP)',
        note: 'IMF publishes daily official SDR exchange rates using live London noon FX quotes.'
      },
      {
        name: 'Remittance Total BDT Proceeds (With 2.5% Incentive)',
        eq: 'Total BDT = (USD × FX Rate) × (1 + Incentive%)   =  Base BDT × 1.025',
        note: 'Effective rate = FX Rate × 1.025 (verify current government incentive circular before exam).'
      },
      {
        name: 'Current & Quick (Acid-Test) Ratios',
        eq: 'Current Ratio = [[Current Assets|Current Liabilities]],   Quick Ratio = [[CA − Inventory − Prepaids|Current Liabilities]]',
        note: 'Equivalently, Quick Ratio = (Cash + Marketable Securities + Accounts Receivable) / CL.'
      },
      {
        name: 'Debt-to-Equity (D/E) & Net Working Capital (NWC)',
        eq: 'D/E = [[Total Liabilities (or Total Debt)|Shareholders’ Equity]],   NWC = Current Assets − Current Liabilities',
        note: 'Always state clearly whether numerator uses Total Liabilities or Interest-Bearing Debt only.'
      },
      {
        name: 'Inventory Turnover & Days Inventory Outstanding (DIO)',
        eq: 'Inv. Turnover = [[COGS|Average Inventory]],   DIO = [[360|Inv. Turnover]]   (or 365)',
        note: 'Avg. Inventory = (Opening + Closing) / 2. Never divide Net Sales by Inventory!'
      },
      {
        name: 'Cash Conversion Cycle (CCC)',
        eq: 'CCC = DIO + DSO − DPO',
        note: 'DSO = 360 / (Credit Sales / Avg AR);  DPO = 360 / (COGS / Avg AP).'
      },
      {
        name: 'DuPont Identity (3-Factor ROE Decomposition)',
        eq: 'ROE = [[Net Income|Sales]] × [[Sales|Avg. Assets]] × [[Avg. Assets|Avg. Equity]]',
        note: 'Splits ROE into Profitability × Asset Efficiency × Financial Leverage.'
      },
      {
        name: 'Break-Even Point (Units & Revenue) + Target Profit',
        eq: 'BEP_units = [[FC|P − V]],   BEP_rev = [[FC|CM Ratio]],   Target Units = [[FC + π|P − V]]',
        note: 'CM Ratio = (P − V) / P. Always round fractional BEP units UP to whole units.'
      },
      {
        name: 'Margin of Safety Percentage',
        eq: 'MoS (%) = [[Actual Sales − BEP Sales|Actual Sales]] × 100%',
        note: 'Higher MoS indicates greater revenue drop buffer before operating losses begin.'
      },
      {
        name: 'Straight-Line (SL) vs Double-Declining Balance (DDB) Depreciation',
        eq: 'SL = [[Cost − Salvage|N]],   DDB_t = [[2|N]] × Book Value_(t−1)   (BV_end ≥ Salvage)',
        note: 'DDB ignores salvage in multiplication base but STOPS once Book Value hits Salvage Value.'
      }
    ],
    workedExamples: [
      {
        title: 'IMF SDR Basket Valuation & Tranche Conversion (Illustrative FX)',
        problem: 'Using the IMF’s official 2022–2027 fixed currency amounts per SDR (`USD 0.57813`, `EUR 0.37379`, `CNY 1.0993`, `JPY 13.452`, `GBP 0.08087`) and illustrative spot rates (`1 EUR = 1.08 USD`, `1 CNY = 0.14 USD`, `1 JPY = 0.0067 USD`, `1 GBP = 1.27 USD`), compute **(a)** the USD value of **1 SDR**, and **(b)** the USD equivalent of an **SDR 500 million** IMF loan tranche.',
        steps: `Given Data (Official 2022 Amounts; Illustrative Spot FX Rates):
USD = 0.57813 × 1.0000 = 0.578130
EUR = 0.37379 × 1.0800 = 0.403693
CNY = 1.09930 × 0.1400 = 0.153902
JPY = 13.4520 × 0.0067 = 0.090128
GBP = 0.08087 × 1.2700 = 0.102705

Step 1 (Part a — Sum Weighted Currency Components):
1 SDR = 0.578130 + 0.403693 + 0.153902 + 0.090128 + 0.102705
= ==USD 1.328558== (≈ ==USD 1.3286 per SDR==)

Step 2 (Part b — Convert SDR 500 Million Tranche):
USD Value = 500 × 1.328558 = ==USD 664.28 million==

Answer: (a) ==USD 1.3286 / SDR==;  (b) ==USD 664.28 million==.`,
        shortcut: 'Quick sanity check: USD alone (0.578) represents ≈ 43.5% of 1.3286, matching its official 43.38% basket weight closely!'
      },
      {
        title: 'Formal Remittance Proceeds (2.5% Incentive) & RMG Share',
        problem: 'A Bangladeshi expatriate remits `USD 2,000` through formal banking channels at an illustrative bank rate of `Tk. 120.00/USD`, eligible for the `2.5%` government cash incentive. Find **(a)** total BDT received and effective exchange rate. Separately, if illustrative total exports are `USD 44.50 billion` and RMG accounts for `USD 38.50 billion`, compute **(b)** RMG’s export share.',
        steps: `Given Data (Illustrative):
Remittance = USD 2,000  |  FX Rate = Tk. 120/USD  |  Incentive = 2.5%
RMG Exports = USD 38.50B  |  Total Exports = USD 44.50B

Step 1 (Part a — Remittance BDT & Effective Rate):
Base Proceeds = 2,000 × 120 = Tk. 2,40,000
2.5% Cash Incentive = 0.025 × 2,40,000 = Tk. 6,000
Total Received = 2,40,000 + 6,000 = ==Tk. 2,46,000==
Effective Rate = [[2,46,000|2,000]] = ==Tk. 123.00 / USD==

Step 2 (Part b — RMG Share of Total Merchandise Exports):
RMG Share = [[38.50|44.50]] × 100% = ==86.52%==

Answer: (a) ==Tk. 2,46,000 (Tk. 123.00/USD)==;  (b) ==86.52%==.`,
        shortcut: 'Direct Effective Rate = 120 × 1.025 = **Tk. 123.00/USD** in one mental step!'
      },
      {
        title: 'Corporate Liquidity & Solvency Ratios (Credit Appraisal Case)',
        problem: 'A borrowing company submits an illustrative balance sheet (in **Tk. crore**): Cash `120`, Marketable Securities `80`, Accounts Receivable `200`, Inventory `300`, Prepaid Expenses `40`, Current Liabilities `400`, Long-Term Debt `600`, Total Shareholders’ Equity `800`. Compute **(a)** Current Ratio, **(b)** Quick Ratio, **(c)** Cash Ratio, **(d)** NWC, and **(e)** Debt-to-Equity (Total Liabilities convention).',
        steps: `Given Data (Illustrative, Tk. crore):
Current Assets (CA) = 120 + 80 + 200 + 300 + 40 = 740
Current Liabilities (CL) = 400
Total Liabilities = CL + LT Debt = 400 + 600 = 1,000  |  Equity = 800

Step 1 (Liquidity Ratios):
• Current Ratio = [[740|400]] = ==1.85×==
• Quick Ratio = [[740 − 300 − 40|400]] = [[400|400]] = ==1.00×==
• Cash Ratio = [[120 + 80|400]] = [[200|400]] = ==0.50×==
• Net Working Capital (NWC) = 740 − 400 = ==Tk. 340 crore==

Step 2 (Solvency Ratio):
• D/E (Total Liabilities / Equity) = [[1,000|800]] = ==1.25×==

Answer: Current ==1.85×==, Quick ==1.00×==, Cash ==0.50×==, NWC ==Tk. 340 cr==, D/E ==1.25×==.`,
        shortcut: 'Check the Quick-Ratio shortcut: Quick Assets = Cash + MS + AR = 120 + 80 + 200 = 400 (faster than subtracting Inventory & Prepaids!).'
      },
      {
        title: 'Inventory Turnover, DIO, DSO, DPO & Cash Conversion Cycle',
        problem: 'Using illustrative annual data (360-day year): `COGS = Tk. 1,800 crore`, Opening Inventory `Tk. 260 cr`, Closing Inventory `Tk. 340 cr`, Net Credit Sales `Tk. 2,400 cr`, Avg. Accounts Receivable `Tk. 200 cr`, and Avg. Accounts Payable `Tk. 250 cr`. Calculate **(a)** Inventory Turnover, **(b)** DIO, **(c)** DSO, **(d)** DPO, and **(e)** Cash Conversion Cycle (CCC).',
        steps: `Given Data (Illustrative, 360-day year):
Avg. Inventory = [[260 + 340|2]] = Tk. 300 cr  |  COGS = Tk. 1,800 cr
Credit Sales = Tk. 2,400 cr  |  Avg. AR = Tk. 200 cr  |  Avg. AP = Tk. 250 cr

Step 1 (Activity Ratios & Days):
• Inventory Turnover = [[1,800|300]] = ==6.0×==  ⇒  DIO = [[360|6.0]] = ==60 days==
• AR Turnover = [[2,400|200]] = 12.0×  ⇒  DSO = [[360|12.0]] = ==30 days==
• AP Turnover = [[1,800|250]] = 7.2×  ⇒  DPO = [[360|7.2]] = ==50 days==

Step 2 (Cash Conversion Cycle):
CCC = DIO + DSO − DPO = 60 + 30 − 50 = ==40 days==

Answer: Turnover ==6.0×==, DIO ==60d==, DSO ==30d==, DPO ==50d==, CCC ==40 days==.`,
        shortcut: 'Remember the sign in CCC: Supplier credit (**DPO**) is **SUBTRACTED** because delaying supplier payment frees up your cash!'
      },
      {
        title: 'Break-Even CVP Analysis & SL vs Double-Declining Balance Depreciation',
        problem: '**(a)** A factory has Fixed Costs `Tk. 12,00,000`, Selling Price `Tk. 500/unit`, and Variable Cost `Tk. 300/unit`. Find Break-Even units, Break-Even revenue, units needed for `Tk. 4,00,000` target profit, and Margin of Safety at `8,000` units. **(b)** Separately, a machine costs `Tk. 10,00,000` (salvage `Tk. 1,00,000`, life `5 years`). Compare Year-2 ending **Book Value** under Straight-Line (SL) vs Double-Declining Balance (DDB).',
        steps: `Step 1 (Part a — Break-Even & Target Profit):
Contribution Margin (CM) = 500 − 300 = Tk. 200/unit  |  CM Ratio = [[200|500]] = 40%
• BEP (units) = [[12,00,000|200]] = ==6,000 units==
• BEP (revenue) = [[12,00,000|0.40]] = ==Tk. 30,00,000==
• Target Profit Units = [[12,00,000 + 4,00,000|200]] = ==8,000 units==
• Margin of Safety (at 8,000 units) = [[8,000 − 6,000|8,000]] × 100% = ==25.0%==

Step 2 (Part b — SL vs DDB Year-2 Ending Book Value):
• **Straight-Line (SL):** Annual Dep = [[10,00,000 − 1,00,000|5]] = Tk. 1,80,000/yr
  Year-2 Ending BV (SL) = 10,00,000 − (2 × 1,80,000) = ==Tk. 6,40,000==
• **Double-Declining Balance (DDB):** Rate = [[2|5]] = 40%
  Year-1 Dep = 0.40 × 10,00,000 = Tk. 4,00,000  ⇒  BV_1 = Tk. 6,00,000
  Year-2 Dep = 0.40 × 6,00,000 = Tk. 2,40,000  ⇒  BV_2 = ==Tk. 3,60,000==

Answer: (a) ==6,000 units, Tk. 30L, 8,000 units, 25% MoS==;  (b) SL BV ==Tk. 6,40,000==, DDB BV ==Tk. 3,60,000==.`,
        shortcut: 'Fast DDB Book-Value check: Multiply initial cost by (1 − rate)^t! Here 10,00,000 × (0.60)^2 = 10,00,000 × 0.36 = **Tk. 3,60,000** (just verify it stays ≥ salvage Tk. 1L!).'
      }
    ],
    setterTraps: [
      'World Bank vs World Bank Group Trap: "World Bank" = ONLY IBRD + IDA; "World Bank Group" = ALL 5 arms (IBRD, IDA, IFC, MIGA, ICSID)!',
      'SDR "Currency" Trap: SDR is NOT a standalone spendable currency — it is an international reserve asset valued off a 5-currency basket (USD, EUR, CNY, JPY, GBP)!',
      'Inventory Turnover Numerator Trap: Use COGS / Average Inventory, NEVER Sales / Average Inventory — sales include profit markup which distorts inventory turns!',
      'DDB Salvage-Value Trap: In Double-Declining Balance depreciation, do NOT subtract salvage value from Cost in Year 1 — multiply full Beginning Book Value by (2/N), stopping only when BV hits Salvage!',
      'Business Letter Salutation Trap: End with Yours faithfully, when starting with Dear Sir / Madam; end with Yours sincerely, when addressing a named recipient (e.g., Dear Mr. Rahman)!',
      'বাংলা সতর্কতা — বিশ্বব্যাংকের ৫টি অঙ্গ: IBRD (মধ্যম আয়), IDA (দরিদ্র দেশ/soft loan), IFC (বেসরকারি খাত), MIGA (রাজনৈতিক ঝুঁকি বীমা), এবং ICSID (বিনিয়োগ বিরোধ নিষ্পত্তি)। আর BIS (বাসেল) হলো Central Bank of Central Banks!'
    ],
    uncommonFramework: `BB AD / Combined Bank SO — Chapter 10 Master Exam & Viva Attack Framework:
1. International Orgs & LDC Questions: State Est. Year + HQ + exact mandate + Bangladesh’s relationship (e.g., IDA recipient, AIIB founding member, NDB 2021 member, Nov 2026 LDC graduation).
2. Ratio & CVP Numericals: Write exact formula BEFORE plugging numbers, label unit (×, %, days, Tk.), and add 1 concise managerial interpretation line (creditworthiness!).
3. Focus Writing Essays: Use a balanced 5-part architecture (Context/Thesis → Drivers → Bottlenecks → Actionable Reforms → Conclusion) anchored to realistic Bangladesh policy bodies.
4. Business Letters: Respect strict block formatting (Ref, Date, Inside Address, Subject, concise 3-paragraph body, matching Salutation/Close, Enclosures).`,
    mcqs: [
      {
        q: 'Which two institutions collectively comprise the core "World Bank" (as distinct from the wider 5-arm World Bank Group)?',
        options: ['IBRD and IDA', 'IFC and MIGA', 'IMF and WTO', 'IBRD and ICSID'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Core **World Bank** = ==IBRD + IDA==; World Bank **Group** adds IFC, MIGA, and ICSID.'
      },
      {
        q: 'Which arm of the World Bank Group specializes in providing political-risk insurance guarantees to encourage Foreign Direct Investment?',
        options: ['IDA', 'MIGA', 'IFC', 'ICSID'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '==MIGA (Multilateral Investment Guarantee Agency, 1988)== provides political-risk insurance for cross-border investors.'
      },
      {
        q: 'Which currency was the 5th and most recent addition to the IMF Special Drawing Right (SDR) basket in October 2016?',
        options: ['Indian Rupee (INR)', 'Japanese Yen (JPY)', 'Chinese Renminbi (CNY)', 'Swiss Franc (CHF)'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'The ==Chinese Renminbi (CNY)== entered the SDR basket on 1 October 2016 (12.28% weight under 2022–2027 review).'
      },
      {
        q: 'Which currency holds the largest weight (43.38%) in the IMF SDR 5-currency basket under the 2022–2027 review?',
        options: ['EUR', 'GBP', 'CNY', 'USD'],
        ans: 3,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: '==USD leads at 43.38%==, followed by EUR (29.31%), CNY (12.28%), JPY (7.59%), and GBP (7.44%).'
      },
      {
        q: 'Where is the headquarters of the Asian Development Bank (ADB, est. 1966)?',
        options: ['Manila, Philippines', 'Beijing, China', 'Tokyo, Japan', 'Bangkok, Thailand'],
        ans: 0,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'ADB HQ is in ==Manila, Philippines== (AIIB = Beijing; NDB = Shanghai; IsDB = Jeddah).'
      },
      {
        q: 'In which year did Bangladesh officially join the BRICS-established New Development Bank (NDB)?',
        options: ['2015', '2021', '2018', '2024'],
        ans: 1,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Bangladesh became a member of the ==New Development Bank (NDB) in 2021==.'
      },
      {
        q: 'Which international organization headquartered in Basel, Switzerland is nicknamed the "Central Bank of Central Banks" and hosts the Basel Committee?',
        options: ['IMF', 'WTO', 'BIS', 'OECD'],
        ans: 2,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'The ==Bank for International Settlements (BIS, est. 1930)== hosts the Basel Committee on Banking Supervision (BCBS).'
      },
      {
        q: 'Which landmark agreement established the World Trade Organization (WTO) effective 1 January 1995?',
        options: ['Bretton Woods Accord', 'Plaza Accord', 'Maastricht Treaty', 'Marrakesh Agreement'],
        ans: 3,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'The ==Marrakesh Agreement (1994)== replaced GATT (1947) with the WTO on 1 January 1995.'
      },
      {
        q: 'What are the three official UN CDP criteria required for Bangladesh’s scheduled LDC Graduation (24 November 2026)?',
        options: ['GNI per capita, HAI, and EVI', 'GDP growth, inflation, and exports', 'Literacy, life expectancy, and FX reserves', 'FDI, remittances, and tax-to-GDP'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'UN graduation criteria are ==GNI per capita, Human Assets Index (HAI), and Economic & Environmental Vulnerability Index (EVI)==.'
      },
      {
        q: 'Which international court delivered the 2012 maritime boundary ruling between Bangladesh and Myanmar unlocking Blue Economy resources?',
        options: ['ICJ', 'ITLOS', 'ICSID', 'ICC'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: '==ITLOS (International Tribunal for the Law of the Sea, Hamburg)== ruled on BD–Myanmar in 2012 (PCA ruled BD–India in 2014).'
      },
      {
        q: 'A firm reports Cash Tk. 80 cr, Marketable Sec. Tk. 20 cr, Receivables Tk. 100 cr, Inventory Tk. 200 cr, and Current Liabilities Tk. 200 cr. What is its Quick Ratio?',
        options: ['2.00×', '0.50×', '1.00×', '1.50×'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'Quick Assets = 80 + 20 + 100 = 200. Quick Ratio = 200 / 200 = ==1.00×== (excludes Inventory!).'
      },
      {
        q: 'Which numerator MUST be used to calculate Inventory Turnover Ratio accurately?',
        options: ['Net Credit Sales', 'Gross Profit', 'Operating Cash Flow', 'Cost of Goods Sold (COGS)'],
        ans: 3,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Inventory Turnover = ==COGS / Average Inventory== — using Sales mixes retail markup with cost-based inventory!'
      },
      {
        q: 'If a firm has DIO = 55 days, DSO = 35 days, and DPO = 40 days, what is its Cash Conversion Cycle (CCC)?',
        options: ['50 days', '60 days', '130 days', '20 days'],
        ans: 0,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'CCC = DIO + DSO − DPO = 55 + 35 − 40 = ==50 days==.'
      },
      {
        q: 'In the 3-factor DuPont identity, Return on Equity (ROE) equals Net Profit Margin × Asset Turnover × ______.',
        options: ['Current Ratio', 'Equity Multiplier (Assets / Equity)', 'Quick Ratio', 'Dividend Payout Ratio'],
        ans: 1,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'DuPont: ROE = (NI/Sales) × (Sales/Assets) × ==(Assets/Equity)==.'
      },
      {
        q: 'Fixed costs are Tk. 9,00,000, selling price is Tk. 600/unit, and variable cost is Tk. 300/unit. What is the Break-Even Point in units?',
        options: ['1,500 units', '2,000 units', '3,000 units', '4,500 units'],
        ans: 2,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'CM = 600 − 300 = Tk. 300/unit. BEP = 9,00,000 / 300 = ==3,000 units==.'
      },
      {
        q: 'A machine costs Tk. 5,00,000 with salvage value Tk. 50,000 and 5-year life. What is Year-1 depreciation under the Double-Declining Balance (DDB) method?',
        options: ['Tk. 90,000', 'Tk. 1,00,000', 'Tk. 1,80,000', 'Tk. 2,00,000'],
        ans: 3,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'DDB rate = 2 / 5 = 40%. Year-1 Dep = 0.40 × 5,00,000 (ignore salvage initially!) = ==Tk. 2,00,000==.'
      },
      {
        q: 'If an expatriate remits USD 1,000 formally at Tk. 120/USD (illustrative) plus a 2.5% cash incentive, what is the effective exchange rate received?',
        options: ['Tk. 123.00 / USD', 'Tk. 122.50 / USD', 'Tk. 120.25 / USD', 'Tk. 125.00 / USD'],
        ans: 0,
        tag: 'BB AD',
        examTag: 'BB AD',
        exp: 'Effective rate = 120 × 1.025 = ==Tk. 123.00 / USD== (total = Tk. 1,23,000).'
      },
      {
        q: 'In formal British/Bangladesh banking business correspondence, which complimentary close correctly matches the salutation "Dear Sir/Madam,"?',
        options: ['Yours truly,', 'Yours faithfully,', 'Yours sincerely,', 'Warmest regards,'],
        ans: 1,
        tag: 'Combined Bank SO',
        examTag: 'Combined Bank SO',
        exp: 'Rule: Dear Sir/Madam → ==Yours faithfully,== | Dear Mr./Ms. [Name] → Yours sincerely,.'
      },
      {
        q: 'A company sells 10,000 units when its Break-Even Point is 7,500 units. What is its Margin of Safety (%)?',
        options: ['20%', '33.3%', '25%', '75%'],
        ans: 2,
        tag: 'Private Bank MTO',
        examTag: 'Private Bank MTO',
        exp: 'MoS = [[10,000 − 7,500|10,000]] × 100% = [[2,500|10,000]] × 100% = ==25%==.'
      },
      {
        q: 'Which of the following statements about Depreciation in cash-flow analysis is TRUE?',
        options: ['Depreciation increases cash outflow each year', 'Depreciation reduces Gross Sales directly', 'Depreciation only applies to land', 'Depreciation is a non-cash expense added back to Net Income to compute Operating Cash Flow'],
        ans: 3,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Depreciation reduces taxable profit without spending cash today, so it is ==added back to Net Income in Operating Cash Flow== (and land is never depreciated!).'
      }
    ],
    written: [
      {
        q: 'FOCUS WRITING ESSAY 1 (Model Band-A Essay): Write an analytical essay on "Bangladesh’s LDC Graduation: Opportunities, Post-Graduation Challenges, and the Role of the Banking Sector." (Target ~380–420 words).',
        marks: '25 Marks • BB AD / Combined Bank SO Focus Writing',
        framework: '1) Historic milestone (Nov 2026, 3 UN criteria) -> 2) Strategic opportunities -> 3) Tariff/TRIPS/compliance challenges -> 4) Concrete banking & policy roadmap -> 5) Synthesis.',
        modelAnswer: `Bangladesh’s scheduled graduation from the United Nations’ Least Developed Country (LDC) category on **24 November 2026** marks one of the most defining economic milestones since independence. Having surpassed all three UN Committee for Development Policy (CDP) thresholds — **GNI per capita, Human Assets Index (HAI), and Economic and Environmental Vulnerability Index (EVI)** — across consecutive reviews, the nation now stands poised to shift from aid-reliant preference toward competitive, innovation-led growth.

The **opportunities** accompanying graduation are substantial. Enhanced sovereign credibility can attract higher-quality Foreign Direct Investment (FDI), lower long-term external borrowing spreads, and unlock deeper participation in global value chains. Graduating also catalyzes domestic institutional discipline, encouraging faster modernization across customs, tax administration, and financial governance.

Yet the **transition challenges** are equally formidable. Bangladesh will gradually lose **duty-free, quota-free (DFQF)** market privileges — most notably under the European Union’s Everything But Arms (EBA) scheme after its transition grace period — exposing an export basket still heavily concentrated in ready-made garments (RMG). Simultaneously, **TRIPS waivers** shielding the domestic pharmaceutical industry will expire, subsidized concessional loans will narrow, and global buyers will tighten **environmental, labor, and ESG compliance** standards.

In navigating these headwinds, the **banking sector** must serve as a proactive growth engine rather than a passive lender. First, commercial banks should pivot credit away from concentrated corporate borrowers toward **export diversification** — financing pharmaceuticals, light engineering, leather, agro-processing, ICT, and the **Blue Economy**. Second, strengthening **asset quality** by curbing non-performing loans (NPLs) and upholding Basel III capital buffers will lower the domestic cost of capital for exporters. Third, scaling **green finance** and energy-efficiency credit lines (complementing Bangladesh Bank’s refinance windows) will help factories satisfy EU carbon-border and sustainability mandates. Fourth, fully digitizing **trade finance, e-KYC, and AML/TBML compliance** will safeguard correspondent banking ties worldwide and channel formal remittances efficiently.

Ultimately, LDC graduation is not a finish line but a demanding test of resilience. By pairing bilateral trade diplomacy and workforce upskilling with a well-governed, solvent, and green banking sector, Bangladesh can convert the end of preferential tariffs into the beginning of durable, globally competitive prosperity.`
      },
      {
        q: 'FOCUS WRITING ESSAY 2 (Model Band-A Essay): Write a balanced analytical essay on "Building a Sound Banking Sector in Bangladesh: Combating Non-Performing Loans (NPLs) and Strengthening Corporate Governance." (Target ~380–420 words).',
        marks: '25 Marks • BB AD / BIBM Analytical Essay',
        framework: '1) Why trust & solvency matter -> 2) Root causes of NPLs -> 3) Macro economic costs -> 4) 5 structural governance & legal reforms -> 5) Conclusion.',
        modelAnswer: `A resilient banking sector forms the circulatory system of any developing economy, channeling household savings into productive investment and anchoring monetary stability. In Bangladesh, however, persistently elevated **non-performing loans (NPLs)**, governance lapses, and weak credit appraisal threaten both depositor confidence and long-term industrial financing. Restoring balance-sheet health is therefore the foremost macroeconomic imperative of the decade.

The roots of Bangladesh’s NPL burden are both **structural and behavioral**. On the origination side, inadequate **credit-risk appraisal**, collateral over-valuation, and excessive single-borrower exposure have allowed weak projects to absorb scarce deposits. On the governance side, related-party lending, board interference in management decisions, and repeated ad hoc rescheduling or write-off concessions have created severe **moral hazard** — penalizing disciplined borrowers while rewarding willful defaulters. Meanwhile, protracted litigation inside the **Artha Rin Adalat (Money Loan Court)** delays collateral recovery for years, eroding real asset values.

The economic cost extends far beyond individual bank balance sheets. High NPLs force banks to divert operating profits into **loan-loss provisions**, compress capital adequacy (**CRAR**), and drive up lending spreads for honest **CMSMEs, farmers, and young entrepreneurs**. Worse, impaired bank liquidity undermines **Bangladesh Bank’s monetary policy transmission**, making inflation harder to tame and raising borrowing costs across the entire economy.

Addressing this challenge requires decisive, coordinated reform on five fronts. First, **enforce strict central bank autonomy** and zero tolerance for directed or politically influenced lending. Second, **separate ownership from day-to-day management** via independent directors, fit-and-proper vetting, and transparent beneficial-ownership disclosures. Third, **strengthen legal recovery** by digitizing and expanding Artha Rin Adalat benches alongside an operational **Asset Management Company (AMC)** framework for distressed loans. Fourth, **adopt forward-looking IFRS 9 expected-credit-loss provisioning** and tie executive bonuses to **risk-adjusted returns** rather than raw loan growth. Fifth, link **willful defaulter registries** strictly to public tenders, credit access, and corporate directorships.

In conclusion, banking stability rests not on bigger balance sheets but on unshakeable **trust, accountability, and rule-based supervision**. By replacing forbearance with firm corporate governance and swift judicial recovery, Bangladesh can transform its banking sector into a pillar of inclusive, crisis-proof growth.`
      },
      {
        q: 'FORMAL BANKING BUSINESS LETTER: Draft a crisp, formal business letter from the Branch Manager, Padma Commercial Bank PLC, Motijheel Branch, Dhaka to the Managing Director, Meghna Textile Mills Ltd., Narayanganj, issuing a polite yet firm final reminder regarding an overdue Working Capital / CC (Hypo) installment of Tk. 25,00,000 (overdue by 65 days) and noting potential asset-classification implications.',
        marks: '15 Marks • Combined Bank SO / BB AD Business Letter',
        framework: '1) Letterhead, Ref & Date -> 2) Inside Address & Subject -> 3) Salutation -> 4) Polite facts + exact amount/deadline + classification warning -> 5) Matching close + Sign-off.',
        modelAnswer: `**PADMA COMMERCIAL BANK PLC**
Motijheel Corporate Branch, 42 Dilkusha C/A, Dhaka-1000
**Ref:** PCB/MTJ/CR/2026/418
**Date:** 28 December 2026

**The Managing Director**
Meghna Textile Mills Ltd.
BSCIC Industrial Area, Narayanganj-1400

**Subject: Final Reminder for Regularization of Overdue Working Capital Installment (A/C No. 0104-1210004892)**

Dear Sir,

We acknowledge and value the longstanding banking relationship between Meghna Textile Mills Ltd. and Padma Commercial Bank PLC. However, we wish to bring to your urgent attention that your quarterly working capital / CC (Hypo) obligation amounting to **Tk. 25,00,000 (Taka Twenty-Five Lakh only)**, originally due on **24 October 2026**, remains unpaid — now **65 days past due** as of the date of this letter.

As you are aware, under **Bangladesh Bank’s prudential Loan Classification and Provisioning guidelines**, continued non-payment beyond the prescribed grace window will compel us to downgrade the account’s classification status, restrict further credit disbursements (including LC opening limits), and report the revised status to the **Credit Information Bureau (CIB)**. We are keen to avoid any adverse impact on your company’s credit standing and ongoing export operations.

Accordingly, we kindly request you to deposit the overdue amount of **Tk. 25,00,000** — together with applicable accrued charges — **on or before 10 January 2027**. Should your company be experiencing temporary cash-flow timing mismatches, please contact our Credit Administration Desk within **five (5) working days** to discuss a documented repayment review.

We look forward to your prompt cooperation and continued valued partnership.

Yours faithfully,

[Signature]
**A. R. Chowdhury**
Vice President & Branch Manager
Padma Commercial Bank PLC, Motijheel Branch
Phone: +880-2-XXXX-XXXX | Email: manager.motijheel@padmabank.example

**Encl.:** Updated Account Statement (01 Jul – 28 Dec 2026)`
      },
      {
        q: 'VIVA MASTER VAULT (Top 6 Rapid-Fire BB AD / Bank SO Questions + Crisp 20-Second Model Answers): Provide tight, interview-ready answers covering (1) Why Central Banking / Banking?, (2) Policy Rate vs CRR/SLR, (3) Balance of Payments vs Balance of Trade, (4) Green Finance & Sukuk, (5) MLPA 2012 CTR vs STR, and (6) LDC Graduation Impact.',
        marks: '15 Marks • Viva Preparation Vault',
        framework: 'Keep every answer 2–3 spoken sentences: Direct Definition → Bangladesh Anchor → Crisp Finish. Zero rambling!',
        modelAnswer: `**Q1. Why do you want to join Bangladesh Bank / a Commercial Bank?**
"Sir/Madam, banking directly connects analytical rigor with real economic impact — from controlling inflation and safeguarding deposits to funding SMEs and exporters. My academic preparation and discipline equip me to serve with integrity, accuracy, and continuous learning."

**Q2. What is the difference between CRR, SLR, and the Policy Repo Rate?**
"CRR is cash held strictly at Bangladesh Bank (no interest), SLR covers liquid approved securities plus cash to protect liquidity, while the Policy Repo Rate anchors the Interest Rate Corridor (**SDF Floor → Repo → SLF Ceiling**) to signal inflation-fighting monetary policy."

**Q3. Balance of Trade vs Balance of Payments — which is broader?**
"Balance of Payments (BoP) is broader: Balance of Trade covers only goods exports minus imports, whereas BoP adds services, **remittances**, grants (Capital Account), and FDI/loans/portfolio flows (Financial Account) plus reserve changes."

**Q4. Why did Bangladesh introduce Sovereign Sukuk (BGIS)?**
"Conventional T-Bills and bonds are interest-based, so Islamic banks lacked long-term sovereign liquid assets. Launched in 2020, **BGIS** funds public infrastructure via asset-backed **Ijara/Istisna** contracts while giving Islamic banks compliant HQLA."

**Q5. Quick distinction between CTR and STR?**
"CTR is a **threshold-based** monthly report triggered by **≥ Tk. 10 lakh** single-day cash in one account. STR is **risk-based** with **no minimum threshold**, filed immediately to BFIU via goAML — and tipping off the customer is a crime under MLPA 2012."

**Q6. Biggest challenge after Bangladesh’s November 2026 LDC graduation?**
"Gradual loss of duty-free quota-free (**DFQF**) export preferences like EU EBA alongside TRIPS waivers. The solution is urgent **export diversification**, Free Trade Agreements, green compliance, and lower domestic financing costs via stronger bank governance."`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
