// Operating Systems, Computer Architecture, Software Engineering & Web Tech — Part 3: Chapters 8 to 10 (IT & CSE Book 4 of 4 — FINAL IT Book)
// BB Assistant Programmer • Combined Bank Officer (IT) • BUET CSE Govt IT • BIBM • BTCL • BCC
// Reference: Pressman & Maxim (Software Engineering), Sommerville (SE), Gamma et al. (GoF Design Patterns), Robert C. Martin (Clean Architecture / SOLID), Fowler (UML Distilled), Chacon & Straub (Pro Git), MDN Web Docs, ECMAScript Spec, W3C WCAG 2.2

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Software Design, Cohesion/Coupling, SOLID, UML 2.5 & GoF Patterns
  // =========================================================================
  {
    id: 'it-os-ch8-design-uml-solid-patterns',
    title: 'Chapter 8: Software Design, Cohesion/Coupling, SOLID, UML 2.5 & GoF Design Patterns',
    textbook: 'Pressman (Ch. 8–12) • Sommerville (Ch. 6–7) • GoF Design Patterns • Robert C. Martin (SOLID) • Fowler (UML 2.5 Distilled) • BB AP / Bank IT / BUET CSE',
    basicsBn: 'সফটওয়্যার ইঞ্জিনিয়ারিংয়ে একটি সিস্টেম কেবল কাজ করলেই যথেষ্ট নয় — সেটি যেন সহজে বোঝা যায়, পরিবর্তন করা যায়, টেস্ট করা যায় এবং বছরের পর বছর ব্যাংকিং বা এন্টারপ্রাইজ লোডে টিকে থাকে, তার জন্যই দরকার মজবুত Software Design! এই অধ্যায়ের মূল মন্ত্র একটাই: High Cohesion (একটি মডিউলের ভেতরের কাজগুলো একই লক্ষ্যে দৃঢ়ভাবে যুক্ত) এবং Low Coupling (একটি মডিউল অন্য মডিউলের ওপর ন্যূনতম নির্ভরশীল)। এরপর আমরা অবজেক্ট-ওরিয়েন্টেড ডিজাইনের ৫টি সোনালি নীতি SOLID (SRP, OCP, LSP, ISP, DIP), সফটওয়্যার ব্লুপ্রিন্ট আঁকার সর্বজনীন ভাষা UML 2.5 (Class, Use Case, Sequence, Activity, State; এবং Association বনাম Aggregation বনাম Composition বনাম Inheritance বনাম Realization), বারবার আসা ডিজাইন সমস্যার পরীক্ষিত সমাধান ১১টি মূল GoF Design Pattern (Creational, Structural, Behavioral) এবং আধুনিক Architectural Patterns (MVC/MVVM, Layered, Monolith বনাম Microservices, Event-Driven) একদম পরীক্ষামুখী সারণি, সূত্র ও উদাহরণসহ শিখব।',
    sections: [
      {
        heading: 'Modularity, Information Hiding, Cohesion (7 Levels) & Coupling (6 Levels)',
        body: 'ভালো সফটওয়্যার আর্কিটেকচার বড় সমস্যাকে স্বাধীন ছোট মডিউলে ভাগ করে (Modularity) এবং প্রতিটি মডিউলের অভ্যন্তরীণ ডেটা ও বাস্তবায়ন বাইরের জগৎ থেকে গোপন রাখে (Information Hiding — David Parnas)। ডিজাইনের গুণমান মাপার দুটি প্রধান মাপকাঠি হলো Cohesion ও Coupling।',
        diagram: 'fig-se-uml-patterns',
        bullets: [
          '**High Cohesion (Best → Worst, ৭ স্তর):** (1) **Functional** (সর্বোত্তম — একক সুনির্দিষ্ট কাজ, যেমন `computeEMI()`), (2) **Sequential** (এক ধাপের আউটপুট পরের ধাপের ইনপুট), (3) **Communicational** (একই ডেটা সেটের ওপর কাজ), (4) **Procedural** (একই ধাপে/অর্ডারে চলা), (5) **Temporal** (একই সময়ে চলা, যেমন `init()`/`shutdown()`), (6) **Logical** (একই ক্যাটাগরির কিন্তু ভিন্ন কাজ, যেমন সব I/O), (7) **Coincidental** (সবচেয়ে খারাপ — এলোমেলো সম্পর্কহীন কাজ)।',
          '**Low Coupling (Best → Worst, ৬ স্তর):** (1) **Data Coupling** (সর্বোত্তম — কেবল সাধারণ প্রিমিটিভ/প্রয়োজনীয় প্যারামিটার আদান-প্রদান), (2) **Stamp (Data-Structured) Coupling** (পুরো struct/object পাঠানো যখন কেবল ১–২টি ফিল্ড দরকার), (3) **Control Coupling** (ফ্ল্যাগ/কন্ট্রোল সিগন্যাল পাঠিয়ে অন্য মডিউলের লজিক নিয়ন্ত্রণ), (4) **External Coupling** (শেয়ার্ড এক্সটার্নাল ফরম্যাট/প্রোটোকল/ডিভাইস নির্ভরতা), (5) **Common Coupling** (গ্লোবাল ভ্যারিয়েবল শেয়ার করা — বাগ ছড়ায়!), (6) **Content (Pathological) Coupling** (সবচেয়ে খারাপ — অন্য মডিউলের ভেতরের ডেটা বা কোডে সরাসরি হাত দেওয়া বা `goto`)।',
          '**Message Coupling** কখনো কখনো Data Coupling-এর চেয়েও ভালো (শূন্য প্যারামিটার বা শুধুমাত্র মেসেজ কল) হিসেবে আধুনিক ক্লাসিফিকেশনে উল্লেখ করা হয়; পরীক্ষার প্রশ্নে সাধারণত ৭টি Cohesion ও ৬টি Coupling স্তরের ক্রমই চাওয়া হয়।',
          '**Information Hiding (Parnas):** মডিউলের ইন্টারফেস স্থির রেখে ভেতরের ডেটা স্ট্রাকচার/অ্যালগরিদম বদলালেও বাকি সিস্টেম ভেঙে পড়ে না — এটি `private` ফিল্ড ও `public` API/method দিয়ে অর্জিত হয়।',
          '**Fan-in বনাম Fan-out:** **Fan-in** = কতটি অন্য মডিউল এই মডিউলকে কল করে (উচ্চ Fan-in মানে ভালো reuse, যেমন utility logger); **Fan-out** = এই মডিউল কতটি অন্য মডিউলকে কল করে (উচ্চ Fan-out মানে জটিলতা ও উচ্চ Coupling — সতর্কতার সংকেত!)।',
          '**Rule of Thumb:** যেকোনো Refactoring বা ব্যাংকিং কোর সিস্টেম ডিজাইনের লক্ষ্য — **Maximize Cohesion (Functional), Minimize Coupling (Data), Keep Fan-out Low (≤ 5–7)** এবং উচ্চ Fan-in ইউটিলিটি reuse নিশ্চিত করা।'
        ]
      },
      {
        heading: 'The SOLID Principles of Object-Oriented Design',
        body: 'Robert C. Martin (Uncle Bob) প্রস্তাবিত SOLID হলো ৫টি মৌলিক OOP ডিজাইন নীতি, যা কোডকে নমনীয়, টেস্টযোগ্য ও পরিবর্তন-বান্ধব রাখে এবং BB AP / BUET CSE লিখিত ও ভাইভা পরীক্ষার অতি প্রিয় টপিক।',
        bullets: [
          '**S — Single Responsibility Principle (SRP):** "A class should have one, and only one, reason to change." অর্থাৎ `Invoice` ক্লাস শুধু হিসাব রাখবে; PDF প্রিন্ট ও DB সেভ করার জন্য আলাদা `InvoicePrinter` ও `InvoiceRepository` থাকবে।',
          '**O — Open/Closed Principle (OCP):** সফটওয়্যার **extension-এর জন্য খোলা, কিন্তু modification-এর জন্য বন্ধ** থাকবে। নতুন পেমেন্ট গেটওয়ে (যেমন bKash/Nagad/RTGS) যোগ করতে পুরনো `if-else` কোড না বদলে নতুন ক্লাস `PaymentGateway` ইন্টারফেস ইমপ্লিমেন্ট করবে।',
          '**L — Liskov Substitution Principle (LSP):** সাবক্লাস অবজেক্টকে সুপারক্লাস অবজেক্টের জায়গায় বসালে প্রোগ্রামের সঠিকতা নষ্ট হবে না। ক্লাসিক ভঙ্গ: `Square extends Rectangle` (যেখানে `setWidth()` উচ্চতাও বদলে দেয়!), অথবা `Ostrich extends Bird` যেখানে `fly()` এক্সেপশন ছোড়ে!',
          '**I — Interface Segregation Principle (ISP):** ক্লায়েন্টকে কখনোই এমন কোনো মেথড ইমপ্লিমেন্ট করতে বাধ্য করা যাবে না যা সে ব্যবহার করে না। একটি বিশাল "Fat Interface" (`Worker`: `code()`, `cook()`, `drive()`) ভেঙে ছোট ছোট Role Interface (`Workable`, `Feedable`) বানাও।',
          '**D — Dependency Inversion Principle (DIP):** উচ্চ-স্তরের মডিউল (যেমন `TransferService`) নিম্ন-স্তরের কনক্রিট মডিউলের (যেমন `MySQLRepo`) ওপর নয় — **উভয়ই Abstraction/Interface-এর (`AccountRepository`) ওপর নির্ভর করবে**। এটি **Dependency Injection (DI)** দিয়ে বাস্তবায়িত হয়।',
          '**SOLID বনাম DRY / KISS / YAGNI:** **DRY** (Don’t Repeat Yourself — ডুপ্লিকেট লজিক এড়াও), **KISS** (Keep It Simple, Stupid), **YAGNI** (You Aren’t Gonna Need It — অপ্রয়োজনীয় ফিউচার-প্রুফ জটিলতা এড়াও)।'
        ]
      },
      {
        heading: 'UML 2.5 Diagrams: Structural vs Behavioral & Class Relationships',
        body: 'UML 2.5 (Unified Modeling Language) ১৪টি ডায়াগ্রামকে ২টি মূল ভাগে ভাগ করে — **Structural Diagrams** (স্ট্যাটিক গঠন) ও **Behavioral Diagrams** (ডায়নামিক আচরণ)। Fig. SE8.1(a)-এ ক্লাস ডায়াগ্রামের মূল সম্পর্কগুলো দেখানো হয়েছে।',
        bullets: [
          '**৫টি সর্বাধিক পরীক্ষিত UML ডায়াগ্রাম:** (1) **Class** (Structural — ক্লাস, অ্যাট্রিবিউট, মেথড, visibility `+`/`-`/`#`/`~`, সম্পর্ক), (2) **Use Case** (Behavioral — Actor ও System-এর ফাংশনাল স্কোপ, `<<include>>` বাধ্যতামূলক বনাম `<<extend>>` ঐচ্ছিক), (3) **Sequence** (Interaction/Behavioral — সময়ের ক্রমে lifeline-এ মেসেজ আদান-প্রদান), (4) **Activity** (Behavioral — ফ্লোচার্টের মতো ওয়ার্কফ্লো, Fork/Join ও Decision), (5) **State Machine** (Behavioral — একটি অবজেক্টের অবস্থা পরিবর্তন, যেমন Order: `Pending → Paid → Shipped`)।',
          '**Association (`───` বা `──>`):** সাধারণ সম্পর্ক ("uses-a" বা "knows-a"), যেখানে উভয় ক্লাস স্বাধীনভাবে বেঁচে থাকে (যেমন `Doctor ─── Patient`)। Multiplicity (`1`, `0..1`, `1..*`, `*`) লিংকের উভয় প্রান্তে বসে।',
          '**Aggregation (`◇───`, ফাঁপা ডায়মন্ড — Weak HAS-A):** "Part-of" সম্পর্ক, কিন্তু অংশটি পুরো অবজেক্ট ছাড়াও **স্বাধীনভাবে টিকে থাকতে পারে** (যেমন `Department ◇─── Professor` — বিভাগ বন্ধ হলেও অধ্যাপক জীবিত/স্বাধীন থাকেন!)। ডায়মন্ড সবসময় **Whole** পাশে বসে।',
          '**Composition (`◆───`, ভরাট ডায়মন্ড — Strong HAS-A):** মালিকানাসহ দৃঢ় জীবনচক্র নির্ভরতা — পুরো অবজেক্ট ধ্বংস হলে অংশও **সাথে সাথে ধ্বংস হয়ে যায়** (যেমন `House ◆─── Room`, `BankAccount ◆─── TransactionLedgerEntry`)।',
          '**Inheritance / Generalization (`───▷`, সলিড লাইন + ফাঁপা ত্রিভুজ — IS-A):** সাবক্লাস সুপারক্লাসের বৈশিষ্ট্য উত্তরাধিকারসূত্রে পায় (যেমন `SavingsAccount ───▷ BankAccount`)।',
          '**Realization (`- - -▷`, ড্যাশড লাইন + ফাঁপা ত্রিভুজ) ও Dependency (`- - ->`):** ক্লাস যখন কোনো **Interface** ইমপ্লিমেন্ট করে তখন Realization ব্যবহৃত হয় (যেমন `BkashPayment - - -▷ PaymentGateway`); আর একটি মেথড প্যারামিটার বা লোকাল ভ্যারিয়েবলে ক্ষণস্থায়ীভাবে অন্য ক্লাস ব্যবহার করলে তা **Dependency** (`- - ->`)।'
        ]
      },
      {
        heading: 'GoF Design Patterns I — Creational & Structural Patterns',
        body: 'Gang of Four (Gamma, Helm, Johnson, Vlissides — 1994) মোট **২৩টি** ক্লাসিক OOP ডিজাইন প্যাটার্নকে ৩ ভাগে ভাগ করেছেন: **Creational (5)**, **Structural (7)** এবং **Behavioral (11)**। নিচে সবচেয়ে গুরুত্বপূর্ণ Creational ও Structural প্যাটার্নগুলো দেওয়া হলো।',
        bullets: [
          '**Singleton (Creational):** একটি ক্লাসের **একমাত্র ১টি ইনস্ট্যান্স** নিশ্চিত করে এবং গ্লোবাল এক্সেস পয়েন্ট দেয় (যেমন DB Connection Pool, Logger, Config Manager)। থ্রেড-সেফ করতে Double-Checked Locking বা Enum ব্যবহৃত হয়।',
          '**Factory Method (Creational):** অবজেক্ট তৈরির সিদ্ধান্ত সাবক্লাসের ওপর ছেড়ে দেয় যাতে ক্লায়েন্ট কনক্রিট ক্লাস না জেনে ইন্টারফেস দিয়ে অবজেক্ট পায় (যেমন `PaymentFactory.create("NAGAD")`)।',
          '**Abstract Factory (Creational):** পরস্পর সম্পর্কিত **একটি সম্পূর্ণ পরিবার (Family)** অবজেক্ট তৈরি করে কনক্রিট ক্লাস উল্লেখ না করেই (যেমন Cross-platform UI: `WindowsButton + WindowsCheckbox` বনাম `MacButton + MacCheckbox`)।',
          '**Builder (Creational):** অনেক অপশনাল প্যারামিটারসহ জটিল অবজেক্ট ধাপে ধাপে নির্মাণ করে (যেমন `LoanRequest.builder().amount(500000).tenure(36).build()`), "Telescoping Constructor" এড়ায়।',
          '**Adapter (Structural — Wrapper):** দুটি অসামঞ্জস্যপূর্ণ ইন্টারফেসকে একত্রে কাজ করতে বাধ্য করে (যেমন লিগ্যাসি XML ব্যাংকিং API-কে আধুনিক JSON ইন্টারফেসে রূপান্তর)। **Decorator (Structural):** সাবক্লাস না বানিয়েই রানটাইমে অবজেক্টে নতুন আচরণ স্তরে স্তরে যোগ করে (যেমন Java `BufferedInputStream(new FileInputStream())`, Logging/Encryption wrapper)।',
          '**Facade (Structural) বনাম Proxy (Structural):** **Facade** জটিল সাবসিস্টেমের ওপর একটি সরল একক ইন্টারফেস দেয় (যেমন `fundTransfer()` ভেতরে KYC, Balance, Ledger ও SMS সার্ভিস ডাকে)। **Proxy** একই ইন্টারফেস রেখে **অ্যাক্সেস কন্ট্রোল, ক্যাশিং বা লেজি লোডিং** ঘটায় (Security/Virtual/Remote Proxy)!'
        ]
      },
      {
        heading: 'GoF Design Patterns II — Behavioral Patterns & Pattern Selection',
        body: 'Behavioral প্যাটার্নগুলো অবজেক্টদের মধ্যকার যোগাযোগ, দায়িত্ব বণ্টন ও অ্যালগরিদম পরিবর্তনকে পরিষ্কারভাবে পরিচালনা করে। পরীক্ষায় প্রায়ই "কোন সমস্যায় কোন প্যাটার্ন?" ধরনের প্রশ্ন আসে।',
        bullets: [
          '**Observer (Behavioral — Pub/Sub):** একটি **Subject**-এর অবস্থা বদলালে তার সব নিবন্ধিত **Observer** স্বয়ংক্রিয়ভাবে নোটিফাইড হয় (One-to-Many dependency)। উদাহরণ: লেনদেন সম্পন্ন হলে SMS, Email, Fraud-Check ও Audit সার্ভিসকে একসাথে নোটিফাই করা; UI ইভেন্ট লিসেনার।',
          '**Strategy (Behavioral):** একই কাজের একাধিক অ্যালগরিদম আলাদা ক্লাসে রেখে রানটাইমে সহজেই বদলানো যায় (যেমন Checkout-এ `CardStrategy`, `BkashStrategy`, `RTGSStrategy`, বা `QuickSort` বনাম `MergeSort`) — এটি বিশাল `if-else` বাদ দিয়ে **OCP** বাস্তবায়ন করে!',
          '**Command (Behavioral):** একটি রিকোয়েস্টকে অবজেক্ট হিসেবে এনক্যাপসুলেট করে — ফলে **Undo/Redo**, **Queue/Schedule**, Macro ও Transaction Log তৈরি সহজ হয় (যেমন টেক্সট এডিটর Undo বা ব্যাংকিং ATM কমান্ড)।',
          '**Observer vs Strategy vs Command (Quick Distinction):** Observer = **event broadcast** (1 → N); Strategy = **interchangeable algorithm** (1 task, N ways); Command = **encapsulated action** (queue/undo/log)।',
          '**Decorator vs Adapter vs Proxy vs Facade (Structural Trap-Buster):** **Adapter** = interface *বদলায়*; **Decorator** = নতুন behavior *যোগ করে* (একই interface); **Proxy** = access *নিয়ন্ত্রণ করে* (একই interface); **Facade** = জটিল subsystem *সহজ করে* (নতুন সরল interface)।',
          '**Factory Method vs Abstract Factory vs Builder:** Factory Method = *একটি* অবজেক্ট তৈরি; Abstract Factory = সম্পর্কিত *পরিবার* তৈরি; Builder = বহু অপশনাল ফিল্ডসহ *ধাপে ধাপে* একটি জটিল অবজেক্ট তৈরি।'
        ]
      },
      {
        heading: 'Architectural Patterns: Layered, MVC/MVVM, Monolith vs Microservices & Event-Driven',
        body: 'ক্লাস-স্তরের ডিজাইন প্যাটার্নের ওপরে পুরো সিস্টেমের কাঠামো নির্ধারণ করে Architectural Pattern। সরকারি ব্যাংক ও আধুনিক ক্লাউড সিস্টেমে স্কেলেবিলিটি, ফল্ট-আইসোলেশন ও মেইনটেনেবিলিটি বিবেচনায় এগুলো বেছে নেওয়া হয়।',
        bullets: [
          '**Layered (N-Tier) Architecture:** কাজকে অনুভূমিক স্তরে ভাগ করে — **Presentation Tier** (UI) → **Business Logic / Service Tier** → **Persistence / Data Access Tier** → **Database**। প্রতিটি স্তর শুধু ঠিক তার নিচের স্তরের সাথে কথা বলে (Strict Layering)।',
          '**MVC (Model–View–Controller):** **Model** = ডেটা ও বিজনেস লজিক; **View** = UI প্রেজেন্টেশন; **Controller** = ইউজার ইনপুট নিয়ে Model আপডেট ও View নির্বাচন করে (উদাহরণ: Spring MVC, Django MTV, Laravel)।',
          '**MVVM (Model–View–ViewModel):** আধুনিক ফ্রন্টএন্ড/মোবাইল (React/Vue/Angular/Flutter/WPF)-এ View সরাসরি Model না চিনে **ViewModel**-এর সাথে **Two-way Data Binding** করে — ফলে UI টেস্ট করা অনেক সহজ হয়।',
          '**Monolithic Architecture:** পুরো অ্যাপ (UI + Auth + Loan + Payments) একক কোডবেস ও একক ডিপ্লয়মেন্ট ইউনিট — শুরুতে তৈরি, ডিবাগ ও ACID ট্রানজ্যাকশন সহজ, কিন্তু স্কেল করা কঠিন ও এক বাগে পুরো অ্যাপ ডাউন হতে পারে।',
          '**Microservices Architecture:** স্বাধীন ছোট ছোট সার্ভিস (প্রতিটির **নিজস্ব DB** — Database-per-Service!), REST/gRPC/Kafka-তে যোগাযোগ করে। সুবিধা: স্বাধীন স্কেলিং, টেকনোলজি স্বাধীনতা ও fault isolation; অসুবিধা: নেটওয়ার্ক লেটেন্সি, **Distributed Tracing**, Eventual Consistency (**Saga Pattern**) ও জটিল DevOps!',
          '**Event-Driven Architecture (EDA):** Producer ইভেন্ট প্রকাশ করে Message Broker-এ (Apache Kafka, RabbitMQ); Consumer-রা **Asynchronous** ভাবে তা প্রসেস করে — ফলে উচ্চ থ্রুপুট, Loose Temporal Coupling ও স্পাইক-লোড সহনশীলতা পাওয়া যায় (যেমন রিয়েল-টাইম ফ্রড ডিটেকশন ও পেমেন্ট নোটিফিকেশন)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: Cohesion (7 Levels) vs Coupling (6 Levels) — Exam Ranking & Examples',
        headers: ['Rank (Best→Worst)', 'Cohesion Level', 'Cohesion Example', 'Coupling Level', 'Coupling Example'],
        rows: [
          ['1 (Best)', 'Functional', 'Single exact task: calcTax()', 'Data Coupling', 'Passing primitive (id, amt)'],
          ['2', 'Sequential', 'Output of step 1 feeds step 2', 'Stamp Coupling', 'Passing full User struct'],
          ['3', 'Communicational', 'Read & validate same Record', 'Control Coupling', 'Passing flag mode=true'],
          ['4', 'Procedural', 'Check PIN then eject card', 'External Coupling', 'Shared XML/protocol format'],
          ['5', 'Temporal', 'initDB() + loadLog() at boot', 'Common Coupling', 'Shared global mutable var'],
          ['6', 'Logical', 'All input routines grouped', 'Content Coupling', 'Reading another module private'],
          ['7 (Worst)', 'Coincidental', 'Unrelated helper mish-mash', '— (N/A; 6 classic levels)', 'Worst: goto into module'],
          ['Goal', 'HIGH (Functional)', 'One reason to change (SRP)', 'LOW (Data Coupling)', 'Minimal inter-module impact']
        ]
      },
      {
        title: 'Table 8.2: UML 2.5 Class Relationships & Core Diagrams Reference',
        headers: ['Relationship / Diagram', 'Notation / Category', 'Semantic Meaning', 'Lifetime Dependency', 'Classic Banking Example'],
        rows: [
          ['Association', 'Solid line (───)', 'Uses-a / Knows-a', 'Independent', 'Customer ─── Branch'],
          ['Aggregation', 'Hollow diamond (◇───)', 'Weak HAS-A (whole-part)', 'Part survives whole!', 'Bank ◇─── Employee'],
          ['Composition', 'Filled diamond (◆───)', 'Strong HAS-A (owns)', 'Part dies with whole!', 'Account ◆─── LedgerLine'],
          ['Inheritance', 'Solid + hollow tri (───▷)', 'IS-A (Generalization)', 'Static class hierarchy', 'Savings ───▷ Account'],
          ['Realization', 'Dashed + hollow tri (- - -▷)', 'Implements Interface', 'Contract fulfillment', 'Bkash - - -▷ IPayment'],
          ['Dependency', 'Dashed arrow (- - ->)', 'Temporary Uses-a', 'Method param / local', 'Service - - -> Logger'],
          ['Use Case Diagram', 'Behavioral (UML)', 'Actors & functional scope', '<<include>> vs <<extend>>', 'ATM Withdraw Use Cases'],
          ['Sequence Diagram', 'Behavioral (Interaction)', 'Time-ordered messages', 'Lifelines & activation bars', 'OTP Verify API Flow'],
          ['State Machine', 'Behavioral (UML)', 'Object states & transitions', 'Guards & events [paid]', 'Loan: Draft→Approved→Closed']
        ]
      },
      {
        title: 'Table 8.3: High-Yield GoF Design Patterns (11 Must-Know Patterns) Summary',
        headers: ['Pattern', 'Family', 'Core Intent', 'Real-World / Java / Web Example', 'Key Trap / Distinction'],
        rows: [
          ['Singleton', 'Creational', 'Ensure exactly 1 instance', 'Logger, DB Connection Pool', 'Thread-safety needed!'],
          ['Factory / Abstract', 'Creational', 'Create 1 product or family', 'PaymentFactory / Win-Mac UI', '1 object vs related family'],
          ['Builder', 'Creational', 'Step-by-step complex object', 'StringBuilder, HTTP Request', 'Solves telescoping ctor'],
          ['Adapter', 'Structural', 'Convert incompatible iface', 'XML-to-JSON legacy wrapper', 'Changes interface!'],
          ['Decorator', 'Structural', 'Add behavior dynamically', 'Java BufferedInputStream', 'Same interface, adds layer'],
          ['Facade', 'Structural', 'Simple entry to subsystem', 'FundTransferFacade.send()', 'Hides multi-service chaos'],
          ['Proxy', 'Structural', 'Control access / cache / lazy', 'ORM lazy load, API Gateway', 'Same interface, gates access'],
          ['Observer', 'Behavioral', '1-to-N change broadcast', 'DOM events, SMS/Email alert', 'Pub/Sub loose coupling'],
          ['Strategy', 'Behavioral', 'Swap algorithm at runtime', 'Comparator, Payment method', 'Replaces if-else (OCP)'],
          ['Command', 'Behavioral', 'Wrap request as object', 'Undo/Redo, Job Queue, ATM', 'Enables log/undo/retry']
        ]
      }
    ],
    formulas: [
      {
        name: 'Information Flow Complexity (Henry–Kafura Metric)',
        eq: 'IFC(M) = Length(M) × (Fan_in(M) × Fan_out(M))^2',
        note: 'High Fan-in × Fan-out squared flags over-coupled, defect-prone God modules.'
      },
      {
        name: 'Total Pairwise Module Communication Paths',
        eq: 'L_max = [[n(n − 1)|2]]',
        note: 'Brooks’s Law: adding modules/people scales communication edges quadratically O(n²).'
      },
      {
        name: 'Efferent & Afferent Coupling — Package Instability (Robert C. Martin)',
        eq: 'I = [[C_e|C_a + C_e]]   (0 ≤ I ≤ 1)',
        note: 'C_a = incoming (Afferent), C_e = outgoing (Efferent); I = 0 maximally stable, I = 1 unstable.'
      },
      {
        name: 'Package Abstractness Metric',
        eq: 'A = [[N_a|N_c]]   (0 ≤ A ≤ 1)',
        note: 'N_a = abstract classes + interfaces, N_c = total classes in package.'
      },
      {
        name: 'Distance from the Main Sequence (Balanced Design)',
        eq: 'D = ∣A + I − 1∣   (ideal: D → 0)',
        note: 'Measures DIP balance: avoid Zone of Pain (concrete+stable) & Zone of Uselessness (abstract+unstable).'
      },
      {
        name: 'LCOM4 (Lack of Cohesion of Methods — Ideal Value)',
        eq: 'LCOM4 = connected components of method–field graph   (ideal = 1)',
        note: 'LCOM4 ≥ 2 signals a class doing multiple unrelated jobs → split per SRP!'
      },
      {
        name: 'Depth of Inheritance Tree (DIT — CK Suite)',
        eq: 'DIT(C) = max path length from class C to root',
        note: 'CK guideline: keep DIT moderate (typically ≤ 5); deep trees hurt understandability.'
      },
      {
        name: 'Response For a Class (RFC — CK Suite)',
        eq: 'RFC(C) = ∣M_local∣ + ∣M_called∣',
        note: 'Higher RFC implies larger testing effort and higher coupling complexity.'
      },
      {
        name: 'Modularity Efficiency Ratio (Design Balance)',
        eq: 'C_total(n) = C_mod(n) + C_int(n)   (minimum at optimal n*)',
        note: 'Too few modules = huge per-module cost; too many = exploding integration overhead.'
      },
      {
        name: 'Microservices Availability Drop Without Fallback (Serial Chain)',
        eq: 'A_chain = ∏ A_i = A^k',
        note: 'Synchronous chain of k services multiplies failure risk → use timeouts, Circuit Breaker & async queues!'
      }
    ],
    workedExamples: [
      {
        title: 'Henry–Kafura Information Flow Complexity (IFC) Module Risk Audit',
        problem: 'Two modules in a Core Banking system are analyzed: Module A (`PaymentProcessor`) has `Length = 120 LOC`, `Fan_in = 4`, `Fan_out = 5`. Module B (`CurrencyUtil`) has `Length = 40 LOC`, `Fan_in = 10`, `Fan_out = 1`. Compute `IFC` for both and explain which module requires refactoring first.',
        steps: `Given Data:
Module A: Length = 120, Fan_in = 4, Fan_out = 5
Module B: Length = 40, Fan_in = 10, Fan_out = 1

Formula:
IFC(M) = Length(M) × (Fan_in(M) × Fan_out(M))^2

Step 1 (Module A — PaymentProcessor):
Fan_in × Fan_out = 4 × 5 = 20
IFC(A) = 120 × 20^2 = 120 × 400 = ==48,000==

Step 2 (Module B — CurrencyUtil):
Fan_in × Fan_out = 10 × 1 = 10
IFC(B) = 40 × 10^2 = 40 × 100 = ==4,000==

Step 3 (Comparison & Refactoring Decision):
Ratio = [[48,000|4,000]] = ==12× higher complexity in Module A!==
Module B has high Fan-in (good reuse!) with Fan-out = 1 (pure leaf utility).
Answer: Refactor ==Module A (PaymentProcessor)== first by decomposing its outgoing dependencies.`,
        shortcut: 'উচ্চ Fan-in + কম Fan-out = স্বাস্থ্যকর Utility মডিউল; উচ্চ Fan-out + বড় Length = রিফ্যাক্টরের ১ নম্বর প্রার্থী!'
      },
      {
        title: 'Package Instability (I), Abstractness (A) & Main Sequence Distance (D)',
        problem: 'A Java banking package `com.bank.loan` has `10` total classes, of which `3` are abstract/interfaces. `2` external classes depend on this package (`C_a = 2`), while this package depends on `8` external classes (`C_e = 8`). Calculate `I`, `A`, and distance from the Main Sequence `D`, and interpret the design health.',
        steps: `Given Data:
N_c = 10,  N_a = 3,  C_a = 2,  C_e = 8

Step 1 (Instability I):
I = [[C_e|C_a + C_e]] = [[8|2 + 8]] = [[8|10]] = ==0.80== (Mostly unstable — volatile layer)

Step 2 (Abstractness A):
A = [[N_a|N_c]] = [[3|10]] = ==0.30==

Step 3 (Distance from Main Sequence D):
D = ∣A + I − 1∣ = ∣0.30 + 0.80 − 1∣ = ∣0.10∣ = ==0.10==

Step 4 (Interpretation):
Since D = 0.10 (very close to 0), ==com.bank.loan is well-balanced near the Main Sequence== (unstable concrete business logic — easy to change safely).`,
        shortcut: 'I = 0 + A = 0 (Concrete Stable) = Zone of Pain; I = 1 + A = 1 (Abstract Unstable) = Zone of Uselessness; A + I ≈ 1 হলেই আদর্শ!'
      },
      {
        title: 'Classifying Real-World Refactorings: Identifying SOLID Violations',
        problem: 'Inspect this banking scenario: `class LoanService` creates `new MySQLRepo()` directly inside its constructor, computes EMI, formats PDF receipts, and uses `if (type == "CAR") ... else if (type == "HOME") ...` for interest calculation. Identify EVERY violated SOLID principle and prescribe the exact GoF pattern fix.',
        steps: `Step 1 (Analyze Responsibility — SRP):
LoanService handles EMI math + DB persistence + PDF rendering → 3 reasons to change!
Fix: Split into LoanCalculator, LoanRepository, and ReceiptPrinter.

Step 2 (Analyze Conditionals — OCP):
Adding "AGRI" loan requires editing LoanService if-else chain!
Fix: Define InterestStrategy interface + ==Strategy Pattern== (Car/Home/Agri classes).

Step 3 (Analyze Dependency — DIP):
new MySQLRepo() hard-codes a concrete low-level DB module!
Fix: Inject ILoanRepository abstraction via constructor (**Dependency Injection**).

Answer: Violates ==SRP, OCP, and DIP==; refactor using clean separation, ==Strategy Pattern==, and constructor DI.`,
        shortcut: 'একাধিক কাজ = SRP ভঙ্গ; বারবার if-else যোগ = OCP ভঙ্গ; সরাসরি new ConcreteDB() = DIP ভঙ্গ!'
      },
      {
        title: 'UML 2.5 Relationship Classification for a Banking Domain Model',
        problem: 'Classify each pair as **Association**, **Aggregation**, **Composition**, **Inheritance**, or **Realization**, specifying multiplicity and diamond/arrow placement: (a) `BankAccount` and `TransactionEntry`, (b) `Department` and `Officer`, (c) `CurrentAccount` and `BankAccount`, (d) `NagadGateway` and `PaymentProcessor` (interface), (e) `Customer` and `Branch`.',
        steps: `Step 1 (Evaluate Lifetime & Contract):
• (a) TransactionEntry cannot exist without its owning BankAccount → ==Composition (◆─── on BankAccount side), 1 to 0..*==
• (b) Officer can transfer or exist even if Department dissolves → ==Aggregation (◇─── on Department side), 1 to 1..*==
• (c) CurrentAccount IS-A specialized BankAccount → ==Inheritance (───▷ pointing to BankAccount)==
• (d) NagadGateway implements PaymentProcessor interface → ==Realization (- - -▷ pointing to PaymentProcessor)==
• (e) Customer banks at a Branch; both live independently → ==Association (───), * to 1==

Check: ডায়মন্ড সবসময় Whole পাশে; ত্রিভুজ সবসময় Parent/Interface পাশে!`,
        shortcut: 'ধ্বংস হলে অংশও শেষ = ◆ (Composition); অংশ বাঁচে = ◇ (Aggregation); IS-A = ───▷; Interface = - - -▷।'
      },
      {
        title: 'Microservices Synchronous Chain Reliability vs Circuit Breaker Design',
        problem: 'A single Checkout request synchronously calls `5` microservices in series (`Auth → Cart → Inventory → Payment → Notification`), each having `99.0%` availability (`A = 0.99`). Compute the end-to-end availability, annual downtime (`525,600 min/yr`), and show how converting `Notification` to async Kafka + reducing sync depth to `4` improves availability.',
        steps: `Given Data:
A = 0.99 per service,  Minutes/year = 365 × 24 × 60 = 525,600 min

Step 1 (5 Synchronous Services in Series):
A_5 = 0.99^5 = 0.95099 ≈ ==95.10%==
Annual downtime = (1 − 0.95099) × 525,600 = 0.04901 × 525,600 ≈ ==25,759 min/yr (~429 hours!)==

Step 2 (Convert Notification to Async Event-Driven — 4 Sync Services):
A_4 = 0.99^4 = 0.96060 ≈ ==96.06%==
Annual downtime = (1 − 0.96060) × 525,600 ≈ ==20,711 min/yr (~345 hours)==

Step 3 (Improvement):
Saved downtime = 25,759 − 20,711 = ==5,048 min/yr (~84.1 hours/yr!)==
Plus: adding 2× redundancy per service lifts each to 1 − 0.01^2 = 0.9999 → 0.9999^4 ≈ ==99.96% (~210 min/yr)==!`,
        shortcut: 'প্রতিটি অতিরিক্ত sync সার্ভিস চেইনের সামগ্রিক Availability দ্রুত কমায় — তাই non-critical কাজ Kafka/Queue-এ async রাখো!'
      }
    ],
    setterTraps: [
      'Cohesion সবসময় HIGH (Functional সেরা) এবং Coupling সবসময় LOW (Data সেরা) হতে হয় — পরীক্ষায় উল্টো করে "High Coupling, Low Cohesion" লেখা থাকে, সাবধান!',
      'Aggregation (ফাঁপা ◇) ও Composition (ভরাট ◆) দুটোই HAS-A সম্পর্ক, কিন্তু Composition-এ Parent ধ্বংস হলে Child-ও ধ্বংস হয়; ডায়মন্ড সবসময় Whole/Parent পাশে বসে!',
      'UML Class Diagram-এ Inheritance সলিড লাইন (───▷) কিন্তু Interface Realization ড্যাশড লাইন (- - -▷) — দুটিই ফাঁপা ত্রিভুজ ব্যবহার করে!',
      'Adapter ইন্টারফেস পরিবর্তন করে, Decorator ও Proxy ইন্টারফেস একই রাখে (Decorator নতুন আচরণ যোগ করে, Proxy অ্যাক্সেস নিয়ন্ত্রণ করে), আর Facade জটিল সাবসিস্টেমের সরল ইন্টারফেস দেয়!',
      'Square extends Rectangle হলো Liskov Substitution Principle (LSP)-এর সবচেয়ে বিখ্যাত লঙ্ঘন — কারণ গাণিতিক IS-A সবসময় behavioral OOP IS-A নয়!',
      'Use Case ডায়াগ্রামে <<include>> হলো বাধ্যতামূলক (Base → Included), কিন্তু <<extend>> হলো ঐচ্ছিক শর্তাধীন (Extending → Base তীরের দিক উল্টো!)!'
    ],
    uncommonFramework: `BB AP / Bank IT / BUET CSE — Chapter 8 Software Design, UML & Patterns Written Attack Framework:
1. State Design Goal: Open with High Cohesion (Functional) + Low Coupling (Data) + Parnas Information Hiding.
2. Map Principles & Trade-offs: Cite exact SOLID letters violated/applied (SRP/OCP/LSP/ISP/DIP) and justify chosen GoF Pattern (family + intent + banking example).
3. Sketch Clean UML Notation: Specify diagram type (Class/Sequence/Use Case/State), multiplicities (1, 0..*, *), exact arrows (───▷, - - -▷, ◇───, ◆───).
4. Quantify Architecture Quality: Mention Fan-in/Fan-out, Instability I = Ce/(Ca+Ce), or Monolith vs Microservices fault-isolation & Saga/Event-Driven trade-offs.`,
    mcqs: [
      {
        q: 'Which level of cohesion is considered the BEST and most desirable in modular software design?',
        options: ['Coincidental Cohesion', 'Logical Cohesion', 'Temporal Cohesion', 'Functional Cohesion'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '৭টি Cohesion স্তরের মধ্যে ==Functional Cohesion== সর্বোত্তম — এখানে মডিউলের প্রতিটি লাইন একটি মাত্র সুনির্দিষ্ট কাজ সম্পন্ন করে।'
      },
      {
        q: 'Which type of coupling occurs when one module directly modifies the internal data or code of another module?',
        options: ['Data Coupling', 'Stamp Coupling', 'Content Coupling', 'Control Coupling'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Content (Pathological) Coupling== হলো সবচেয়ে খারাপ Coupling — এতে এক মডিউল অন্য মডিউলের ভেতরের ডেটা/কোডে সরাসরি হস্তক্ষেপ করে।'
      },
      {
        q: 'Passing an entire Customer record to a function that only needs the customer’s phone number is an example of:',
        options: ['Data Coupling', 'Stamp Coupling', 'Common Coupling', 'External Coupling'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'পুরো ডেটা স্ট্রাকচার/অবজেক্ট পাঠানো অথচ তার সামান্য অংশই ব্যবহার করাকে ==Stamp (Data-Structured) Coupling== বলে।'
      },
      {
        q: 'What does the "L" in SOLID principles stand for?',
        options: ['Loose Coupling Principle', 'Liskov Substitution Principle', 'Layered Isolation Principle', 'Lazy Initialization Principle'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'SOLID = SRP, OCP, ==LSP (Liskov Substitution Principle)==, ISP, DIP — সাবক্লাস যেন সুপারক্লাসের স্থলে নির্বিঘ্নে ব্যবহৃত হতে পারে।'
      },
      {
        q: 'Which SOLID principle states that classes should be open for extension but closed for modification?',
        options: ['SRP', 'OCP', 'ISP', 'DIP'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Open/Closed Principle (OCP)== অনুযায়ী নতুন ফিচার যোগ করতে পুরনো পরীক্ষিত কোড না বদলে ইন্টারফেস/সাবক্লাস দিয়ে এক্সটেন্ড করতে হয়।'
      },
      {
        q: 'High-level banking services depending on an IAccountRepository interface rather than a concrete OracleRepository class directly applies which principle?',
        options: ['Dependency Inversion Principle (DIP)', 'Coincidental Cohesion', 'Temporal Coupling', 'Control Coupling'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==DIP== বলে উচ্চ-স্তরের ও নিম্ন-স্তরের উভয় মডিউলই Abstraction/Interface-এর ওপর নির্ভর করবে (Dependency Injection-এর মাধ্যমে)।'
      },
      {
        q: 'Why is "Square extends Rectangle" commonly cited as a classic OOP design violation?',
        options: ['It breaks Encapsulation', 'It violates Liskov Substitution Principle (LSP)', 'It uses multiple inheritance', 'It forces Static Binding'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '`Square`-এ প্রস্থ বদলালে উচ্চতাও বদলে যায়, যা `Rectangle`-এর behavioral contract ভাঙে — তাই এটি ==LSP== লঙ্ঘনের ক্লাসিক উদাহরণ।'
      },
      {
        q: 'In UML 2.5 Class Diagrams, what does a FILLED diamond (◆───) represent?',
        options: ['Weak Aggregation', 'Strong Composition (lifecycle ownership)', 'Interface Realization', 'Simple Dependency'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ভরাট ডায়মন্ড (`◆───`) মানে ==Composition== (Strong HAS-A) — Whole ধ্বংস হলে Part-ও ধ্বংস হয়ে যায়; ফাঁপা ডায়মন্ড (`◇───`) হলো Aggregation।'
      },
      {
        q: 'Which UML arrow notation indicates that a class implements an interface (Realization)?',
        options: ['Solid line with hollow triangle', 'Dashed line with hollow triangle', 'Solid line with filled diamond', 'Solid line with open arrow'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Realization== দেখানো হয় ড্যাশড লাইন ও ফাঁপা ত্রিভুজ (`- - -▷`) দিয়ে; সলিড লাইন ও ফাঁপা ত্রিভুজ হলো Inheritance।'
      },
      {
        q: 'In a UML Use Case diagram, which relationship represents a MANDATORY shared behavior invoked every time the base use case runs?',
        options: ['<<extend>>', '<<include>>', 'Generalization', 'Composition'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==`<<include>>`== বাধ্যতামূলক (Base → Included), আর `<<extend>>` হলো ঐচ্ছিক শর্তাধীন আচরণ (Extending → Base)।'
      },
      {
        q: 'Which UML behavioral diagram BEST illustrates time-ordered message exchanges between a Browser, API Gateway, and Database?',
        options: ['Class Diagram', 'Deployment Diagram', 'Sequence Diagram', 'Package Diagram'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সময়ের ক্রমে (উপর থেকে নিচে) অবজেক্ট/লাইফলাইনের মধ্যে মেসেজ আদান-প্রদান দেখাতে ==Sequence Diagram== সবচেয়ে উপযুক্ত।'
      },
      {
        q: 'Which GoF design pattern guarantees that a class has only ONE instance and provides a global point of access to it?',
        options: ['Prototype', 'Singleton', 'Adapter', 'Command'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Singleton== (Creational) নিশ্চিত করে পুরো অ্যাপে ক্লাসের কেবল একটিই ইনস্ট্যান্স থাকবে (যেমন Logger বা DB Connection Pool)।'
      },
      {
        q: 'Which GoF pattern allows incompatible legacy XML APIs to work seamlessly with a modern JSON client interface?',
        options: ['Observer', 'Adapter', 'Builder', 'Strategy'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Adapter== (Structural) দুটি অসামঞ্জস্যপূর্ণ ইন্টারফেসকে রূপান্তর করে একত্রে কাজ করার উপযোগী করে।'
      },
      {
        q: 'Which Structural GoF pattern provides a single simplified interface over a complex multi-service banking transfer subsystem?',
        options: ['Decorator', 'Proxy', 'Facade', 'Bridge'],
        ans: 2,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '==Facade== জটিল সাবসিস্টেমের (KYC, Balance, Ledger, SMS) সামনে একটি সরল একক ইন্টারফেস দেয়।'
      },
      {
        q: 'A stock-ticker system notifies SMS, Mobile App, and Email alerts automatically whenever a price changes. Which pattern is this?',
        options: ['Factory Method', 'Observer', 'Singleton', 'Builder'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'একটি Subject-এর অবস্থা বদলালে নিবন্ধিত সব Subscriber স্বয়ংক্রিয়ভাবে নোটিফাইড হওয়াকে ==Observer Pattern== (Behavioral) বলে।'
      },
      {
        q: 'Which GoF pattern is ideal for switching between bKash, Card, and RTGS fee-calculation algorithms at runtime without giant if-else blocks?',
        options: ['Strategy', 'Memento', 'Flyweight', 'Singleton'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==Strategy Pattern== বিভিন্ন অ্যালগরিদম আলাদা ক্লাসে এনক্যাপসুলেট করে রানটাইমে বদলানো সহজ করে এবং OCP মেনে চলে।'
      },
      {
        q: 'Which GoF pattern wraps requests as objects to support Undo/Redo stacks, queuing, and transaction logging?',
        options: ['Facade', 'Adapter', 'Command', 'Abstract Factory'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Command Pattern== প্রতিটি অপারেশনকে অবজেক্ট বানায়, ফলে Undo/Redo, job queue ও audit logging সহজ হয়।'
      },
      {
        q: 'In Robert C. Martin’s package metrics, a package with C_a = 10 incoming and C_e = 0 outgoing dependencies has Instability I equal to:',
        options: ['0 (maximally stable)', '0.5', '1 (maximally unstable)', '10'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সূত্র: `I = C_e / (C_a + C_e) = 0 / (10 + 0) =` ==0== — কেউ এর ওপর নির্ভরশীল বলে এটি পরিবর্তন করা কঠিন, তাই এটি maximally stable!'
      },
      {
        q: 'How many total GoF design patterns exist across Creational, Structural, and Behavioral families?',
        options: ['15 (5+5+5)', '20 (4+7+9)', '23 (5+7+11)', '24 (6+8+10)'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Gang of Four বইয়ে মোট ==23টি== প্যাটার্ন আছে: Creational **5**, Structural **7**, এবং Behavioral **11**!'
      },
      {
        q: 'What is a major operational challenge of migrating from a Monolith to Microservices?',
        options: ['Elimination of all network latency', 'Single shared table simplifies joins', 'Distributed transactions, network latency, and tracing complexity', 'No need for CI/CD automation'],
        ans: 2,
        tag: 'BCC',
        examTag: 'BCC',
        exp: 'মাইক্রোসার্ভিসে স্বাধীন স্কেলিং মিললেও ==distributed transactions (Saga), নেটওয়ার্ক লেটেন্সি, eventual consistency ও tracing== বড় চ্যালেঞ্জ!'
      }
    ],
    written: [
      {
        q: 'Explain the concepts of Cohesion and Coupling in software design. Rank all 7 levels of Cohesion and all 6 levels of Coupling from best to worst with one concise example for each, and explain why High Cohesion + Low Coupling lowers maintenance cost.',
        marks: '10 Marks • BB AP',
        framework: '1) Define Cohesion & Coupling -> 2) Ranked 7 Cohesion levels -> 3) Ranked 6 Coupling levels -> 4) Maintenance impact + Fan-in/Fan-out note.',
        modelAnswer: `1. Definitions:
• **Cohesion:** Degree to which elements **inside** a single module belong together to serve one clear purpose (**goal: HIGH**).
• **Coupling:** Degree of interdependence **between** distinct modules (**goal: LOW**).

2. Seven Levels of Cohesion (Best → Worst):
1. **Functional** — single well-defined task (\`calculateEMI()\`).
2. **Sequential** — output of step 1 is input to step 2.
3. **Communicational** — functions operate on the same data record.
4. **Procedural** — steps executed in a fixed sequence.
5. **Temporal** — executed at the same time (e.g., \`bootInit()\`).
6. **Logical** — similar category but selected via flag (all I/O).
7. **Coincidental** — unrelated routines grouped arbitrarily (worst!).

3. Six Levels of Coupling (Best → Worst):
1. **Data** — passing only required primitive parameters.
2. **Stamp** — passing a whole struct when only 1 field is used.
3. **Control** — passing flags to steer callee logic.
4. **External** — shared external format/device/protocol.
5. **Common** — sharing mutable global variables.
6. **Content** — directly modifying another module’s internals (worst!).

4. Why It Lowers Maintenance Cost:
When a business rule changes, ==Functional Cohesion== isolates edits to 1 module, and ==Data Coupling== stops ripple-effect bugs across neighbors — cutting regression testing cost and enabling safe parallel development!`
      },
      {
        q: 'Define each of the five SOLID design principles with a concrete banking or e-commerce example showing how violating the principle hurts maintainability and how applying it fixes the design.',
        marks: '10 Marks • BUET CSE',
        framework: '1) One-line rule per letter (S, O, L, I, D) -> 2) Bad violation example -> 3) Clean refactored fix.',
        modelAnswer: `1. **SRP (Single Responsibility):** One class, one reason to change.
• *Violation:* \`AccountService\` computes interest, writes SQL, and emails PDFs.
• *Fix:* Split into \`InterestCalculator\`, \`AccountRepository\`, and \`StatementMailer\`.

2. **OCP (Open/Closed):** Open for extension, closed for modification.
• *Violation:* Editing a growing \`if-else\` chain for every new payment rail (bKash/Nagad/RTGS).
• *Fix:* Define \`IPaymentGateway\` and add new classes implementing it without altering checkout code.

3. **LSP (Liskov Substitution):** Subtypes must be safely substitutable for base types.
• *Violation:* \`Square extends Rectangle\` or \`FixedDeposit extends WithdrawableAccount\` throwing exceptions.
• *Fix:* Separate hierarchies (\`Shape\`, or \`DepositAccount\` vs \`WithdrawableAccount\`).

4. **ISP (Interface Segregation):** Prefer many small role-specific interfaces over one fat interface.
• *Violation:* \`IBankAccount\` forcing read-only accounts to stub \`withdraw()\`.
• *Fix:* Split into \`Readable\`, \`Depositable\`, and \`Withdrawable\`.

5. **DIP (Dependency Inversion):** Depend on abstractions, not concretions.
• *Violation:* \`TransferService\` instantiating \`new OracleRepo()\` directly.
• *Fix:* Constructor-inject \`IAccountRepository\` so Oracle/PostgreSQL/Mock DBs swap cleanly for testing!`
      },
      {
        q: 'Draw/describe a UML 2.5 Class Diagram for a Core Banking System (Customer, BankAccount, SavingsAccount, CurrentAccount, Transaction, IPaymentGateway, BkashGateway). Clearly distinguish Association, Aggregation, Composition, Inheritance, and Realization.',
        marks: '10 Marks • Combined Bank IT',
        diagram: 'fig-se-uml-patterns',
        framework: '1) Class attributes/methods & visibility (+, -, #) -> 2) 5 relationships with exact UML arrows & multiplicities -> 3) Brief Sequence note for Fund Transfer.',
        modelAnswer: `1. Core Classes (Visibility: \`+\` public, \`-\` private, \`#\` protected):
• \`Customer (-id, -name, -nid; +openAccount())\`
• \`BankAccount (#accNo, #balance; +deposit(), +withdraw())\`
• \`SavingsAccount (-interestRate; +applyInterest())\`, \`CurrentAccount (-overdraftLimit)\`
• \`Transaction (-txId, -amount, -ts)\`
• \`<<interface>> IPaymentGateway (+pay(amt))\` & \`BkashGateway (+pay(amt))\`

2. Exact UML 2.5 Relationships (Fig. SE8.1a):
• **Association (\`───\`):** \`Customer (1) ─── (1..*) BankAccount\` (both persist independently).
• **Aggregation (\`◇───\`):** \`Branch (1) ◇─── (*) Customer\` (if a branch closes, customers move/survive).
• **Composition (\`◆───\`):** \`BankAccount (1) ◆─── (0..*) Transaction\` (ledger entries belong strictly to account lifecycle).
• **Inheritance (\`───▷\`):** \`SavingsAccount ───▷ BankAccount\` and \`CurrentAccount ───▷ BankAccount\` (IS-A).
• **Realization (\`- - -▷\`):** \`BkashGateway - - -▷ IPaymentGateway\` (interface contract).

3. Bonus Note — Dependency (\`- - ->\`): \`TransferService - - -> IPaymentGateway\` during method execution.`
      },
      {
        q: 'Compare Monolithic vs Microservices vs Event-Driven Architectures. Recommend a suitable design for a national digital banking platform using at least 4 GoF Design Patterns (Singleton, Factory, Facade, Observer/Strategy) mapped to concrete banking modules.',
        marks: '10 Marks • BIBM / Master Architecture',
        framework: '1) Architecture comparison (scaling, DB, consistency, ops) -> 2) Hybrid recommendation -> 3) Map 4+ GoF patterns directly to modules.',
        modelAnswer: `1. Architecture Comparison:
• **Monolith:** Single deployable + shared DB → fast initial build & easy ACID tx, but hard independent scaling & shared failure domain.
• **Microservices:** Domain services with **Database-per-Service** → independent scaling & fault isolation, but needs API Gateway, **Saga pattern**, Distributed Tracing & strong CI/CD.
• **Event-Driven (EDA):** Async Kafka/RabbitMQ brokers → decouples spikes (alerts, fraud scoring, analytics) and boosts resilience.

2. Recommended Hybrid Banking Blueprint + GoF Pattern Mapping:
• **Core Transfer API** → **Facade Pattern** (\`TransferFacade\` orchestrates KYC check, balance lock, debit/credit, audit in one simple endpoint).
• **Payment Rail Integration** → **Strategy + Factory Method** (\`PaymentFactory\` returns \`BkashStrategy\`, \`NagadStrategy\`, or \`RTGSStrategy\` at runtime — pure OCP!).
• **Post-Transaction Alerts & Fraud Scoring** → **Observer / Pub-Sub over Kafka** (transaction event triggers SMS, Email, Push, and AML Fraud consumers asynchronously).
• **Legacy CBS / National Switch Bridge** → **Adapter Pattern** (translates modern REST/JSON to ISO 8583 / XML).
• **Shared Config / Connection Pool** → **Singleton Pattern** (thread-safe single pool per service instance).

Result: ==High Cohesion, Low Coupling, independent scaling== for peak Eid/salary-day traffic, and strict core ledger consistency!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Software Testing, Metrics, Maintenance, CMMI, COCOMO I, FP & Git
  // =========================================================================
  {
    id: 'it-os-ch9-testing-metrics-cocomo-git',
    title: 'Chapter 9: Software Testing, Metrics, Maintenance, ISO 25010/CMMI, COCOMO I, FP & Git',
    textbook: 'Pressman (Ch. 17–24, 29–30) • Sommerville (Ch. 8–9, 23–25) • Boehm (COCOMO I) • Albrecht (Function Points) • Chacon (Pro Git) • BB AP / Bank IT / BUET CSE',
    basicsBn: 'সফটওয়্যার তৈরি করলেই প্রকল্প শেষ হয় না — বরং আসল চ্যালেঞ্জ হলো ত্রুটি (Bug) খুঁজে বের করা, সঠিক খরচ ও সময় অনুমান করা, কোডের গুণমান মাপা, নিরাপদে ভার্সন কন্ট্রোল করা এবং ডেলিভারির পর বছরের পর বছর মেইনটেইন করা! এই অধ্যায়ে আমরা Testing-এর পুরো পিরামিড (Unit → Integration → System → UAT, Regression বনাম Smoke/Sanity), Black-Box (Equivalence Partitioning, BVA `4n+1`/`6n+1`, Decision Table) বনাম White-Box (Statement/Branch/Path, McCabe Cyclomatic Complexity `V(G) = E − N + 2 = P + 1`), ৪ ধরনের Maintenance, ISO 25010 ও CMMI Levels 1–5, পরীক্ষায় সবচেয়ে বেশি অঙ্ক আসা দুটি মডেল COCOMO I ও Function Point Analysis (FP), এবং আধুনিক DevOps-এর মেরুদণ্ড Git Internals (`add`, `commit`, `fetch`, `pull`, `merge`, `rebase`, `cherry-pick`, `reset`, `revert`) ও CI/CD পাইপলাইন পুঙ্খানুপুঙ্খভাবে আয়ত্ত করব।',
    sections: [
      {
        heading: 'Software Testing Levels, Verification vs Validation & Regression/Smoke/Sanity',
        body: 'Testing-এর উদ্দেশ্য হলো "সফটওয়্যারে বাগ নেই তা প্রমাণ করা" নয়, বরং "লুকানো ত্রুটি খুঁজে বের করা" (Myers)। Fig. SE9.1(a)-এ দ্রুত ও সস্তা Unit টেস্টের ভিত্তির ওপর নির্মিত Testing Pyramid দেখানো হয়েছে।',
        diagram: 'fig-se-testing-git',
        bullets: [
          '**Verification বনাম Validation (Boehm):** **Verification** = *"Are we building the product right?"* (স্পেসিফিকেশন মিল — Review, Inspection, Walkthrough — **Static**); **Validation** = *"Are we building the right product?"* (ব্যবহারকারীর আসল প্রয়োজন পূরণ — সফটওয়্যার চালিয়ে চেক — **Dynamic**)।',
          '**৪টি মূল টেস্টিং স্তর:** (1) **Unit Testing** (একক ফাংশন/ক্লাস, ডেভেলপার চালায়, সবচেয়ে দ্রুত ও বেশি), (2) **Integration Testing** (মডিউলগুলোর সংযোগ — **Top-Down** ব্যবহার করে **Stub** [ডামি সাবমডিউল], আর **Bottom-Up** ব্যবহার করে **Driver** [ডামি কলার]; Big-Bang ঝুঁকিপূর্ণ; Sandwich = হাইব্রিড!), (3) **System Testing** (সম্পূর্ণ ইন্টিগ্রেটেড সিস্টেম — Functional + Load/Stress/Security/Performance), (4) **UAT / Acceptance Testing** (**Alpha** = ডেভেলপারের সাইটে অভ্যন্তরীণ টেস্টার; **Beta** = বাস্তব গ্রাহকের পরিবেশে সীমিত রিলিজ!)।',
          '**Regression Testing:** কোনো বাগ ফিক্স বা নতুন ফিচার যোগ করার পর **আগের কাজ করা ফিচারগুলো ভেঙে গেল কিনা** তা আবার টেস্ট করা (অটোমেটেড CI/CD-তে প্রতিবার চালানো হয়)।',
          '**Smoke Testing vs Sanity Testing:** **Smoke Test** ("Build Verification Test") = বিল্ডটা চালু হয় কিনা তার *প্রশস্ত কিন্তু অগভীর* চেক (পাস না করলে রিজেক্ট!)। **Sanity Test** = ছোট বাগ ফিক্সের পর শুধু নির্দিষ্ট ফাংশনটি ঠিক আছে কিনা তার *সংকীর্ণ কিন্তু গভীর* চেক (সাধারণত আনডকুমেন্টেড/দ্রুত)।',
          '**Error vs Fault (Defect/Bug) vs Failure:** **Error** = মানুষের ভুল (ডেভেলপারের ভুল লজিক); **Fault/Bug** = কোডের ভেতর ত্রুটিপূর্ণ স্টেটমেন্ট; **Failure** = রানটাইমে প্রত্যাশিত ও প্রকৃত আউটপুটের অমিল!',
          '**Testing Pyramid Ratio (Rule of Thumb):** ভিত্তি **Unit (~70%)** → মধ্যভাগ **Integration (~20%)** → শীর্ষ **E2E/UI (~10%)** — উল্টো "Ice-Cream Cone" পিরামিড ধীর ও ভঙ্গুর হয়!'
        ]
      },
      {
        heading: 'Black-Box vs White-Box Testing & McCabe Cyclomatic Complexity',
        body: 'কোডের ভেতরের গঠন না দেখে ইনপুট-আউটপুট পরীক্ষা করলে তা **Black-Box (Functional)**; আর সোর্স কোড ও কন্ট্রোল ফ্লো গ্রাফ (CFG) দেখে প্রতিটি পাথ পরীক্ষা করলে তা **White-Box (Structural/Glass-Box)** টেস্টিং।',
        bullets: [
          '**Equivalence Partitioning (EP):** ইনপুট ডোমেইনকে এমন শ্রেণিতে ভাগ করা যেখানে প্রতি শ্রেণির সব মান একই আচরণ করবে (যেমন বয়স `18–60` হলে ১টি বৈধ `35` ও ২টি অবৈধ `<18` যেমন `10`, `>60` যেমন `70`) — ন্যূনতম টেস্ট কেসে সর্বোচ্চ কভারেজ!',
          '**Boundary Value Analysis (BVA):** বেশিরভাগ বাগ সীমার প্রান্তে ঘটে (`<` বনাম `≤`)! `n` স্বাধীন ইনপুট ভ্যারিয়েবলের জন্য: স্ট্যান্ডার্ড BVA = **`4n + 1`** (min, min+, nom, max−, max), Robust BVA = **`6n + 1`** (min− ও max+ সহ), Worst-Case = **`5^n`**, Robust Worst-Case = **`7^n`**।',
          '**Decision Table Testing (Cause–Effect):** বহু শর্তের জটিল ব্যবসায়িক নিয়মের জন্য (`2^k` কম্বিনেশন) সারণি বানিয়ে প্রতিটি রুল টেস্ট করা (যেমন ব্যাংকিং লোন অনুমোদন: Credit Score, Income, Collateral)। Error Guessing ও State Transition অন্যান্য Black-Box কৌশল।',
          '**White-Box Coverage Hierarchy:** **Statement Coverage** (প্রতিটি লাইন ≥১ বার) ⊂ **Branch/Decision Coverage** (প্রতিটি `if`/loop-এর True ও False উভয় শাখা) ⊂ **Condition Coverage** (কম্পাউন্ড কন্ডিশনের প্রতিটি atomic boolean) ⊂ **Path Coverage** (সব স্বাধীন পাথ — সবচেয়ে শক্তিশালী!)।',
          '**McCabe Cyclomatic Complexity `V(G)`:** একটি প্রোগ্রামের কন্ট্রোল ফ্লো গ্রাফে (CFG) মোট **স্বাধীন (linearly independent) পাথের সংখ্যা**। সূত্র: **`V(G) = E − N + 2`**, **`V(G) = P + 1`** (predicate node `P` = `if`, `while`, `for`, `case`, short-circuit `&&`/`||`), অথবা **`V(G) = R`** (প্ল্যানার গ্রাফে আবদ্ধ + বাইরের মোট region)। `c` টি disconnected component হলে `V(G) = E − N + 2c`!',
          '**Complexity Risk Thresholds (NIST/McCabe):** `V(G) = 1–10` = সহজ/কম ঝুঁকি; `11–20` = মধ্যম; `21–50` = উচ্চ ঝুঁকি (রিফ্যাক্টর দরকার); `> 50` = টেস্ট-অযোগ্য! (একটি মডিউলে **`V(G)` = Basis Path Testing-এ ন্যূনতম স্বাধীন টেস্ট কেসের সংখ্যা**।)'
        ]
      },
      {
        heading: 'Software Maintenance (4 Types), ISO 25010 Quality & CMMI Levels 1–5',
        body: 'বাস্তব সফটওয়্যারের মোট জীবনচক্র খরচের **60–80%** চলে যায় ডেলিভারির পর মেইনটেন্যান্সে! তাই কোন ধরনের পরিবর্তন কীভাবে শ্রেণিবদ্ধ হয় এবং একটি প্রতিষ্ঠানের প্রসেস পরিপক্বতা (CMMI) কীভাবে মাপা হয় তা পরীক্ষার হট টপিক।',
        bullets: [
          '**৪ ধরনের Software Maintenance (Lientz–Swanson):** (1) **Corrective (~20%)** — ডেলিভারির পর পাওয়া বাগ/ত্রুটি ফিক্স করা; (2) **Adaptive (~25%)** — নতুন OS, DB ভার্সন, হার্ডওয়্যার বা সরকারি আইন/ট্যাক্স পরিবর্তনের সাথে মানিয়ে নেওয়া; (3) **Perfective (~50%, সবচেয়ে বড়!)** — নতুন ফিচার যোগ, পারফরম্যান্স/UI উন্নত করা; (4) **Preventive (~5%)** — ভবিষ্যতের বাগ ঠেকাতে রিফ্যাক্টরিং, ডকুমেন্টেশন ও কোড ক্লিনআপ (Software Re-engineering)।',
          '**Reverse Engineering vs Forward Engineering:** বিদ্যমান কোড থেকে ডিজাইন/আর্কিটেকচার উদ্ধার করা = **Reverse Engineering**; সেটি সংস্কার করে নতুন পরিষ্কার সিস্টেম তৈরি = **Re-engineering**; আর একদম শূন্য থেকে ডিজাইন → কোড = **Forward Engineering**।',
          '**ISO/IEC 25010 (ISO 9126-এর আধুনিক উত্তরসূরি):** সফটওয়্যার প্রোডাক্ট কোয়ালিটির **৮টি প্রধান বৈশিষ্ট্য** — Functional Suitability, Performance Efficiency, Compatibility, Usability, Reliability, Security, Maintainability, Portability (2023 আপডেটে Safety যোগ হয়েছে)।',
          '**CMMI (Capability Maturity Model Integration) — ৫টি স্তর:** **Level 1: Initial** (অনিয়মিত, অ্যাড-হক, ব্যক্তির বীরত্বের ওপর নির্ভরশীল — "heroic effort"), **Level 2: Managed** (বেসিক প্রজেক্ট প্ল্যানিং ও ট্র্যাকিং, পুনরাবৃত্তিযোগ্য সাফল্য), **Level 3: Defined** (পুরো প্রতিষ্ঠানে মানক ডকুমেন্টেড প্রসেস — proactive!)।',
          '**CMMI স্তর ৪ ও ৫:** **Level 4: Quantitatively Managed** (পরিসংখ্যানগত মেট্রিক্স ও কোয়ালিটি কন্ট্রোল চার্ট দিয়ে পরিমাপ ও নিয়ন্ত্রণ), **Level 5: Optimizing** (নিরবচ্ছিন্ন প্রসেস উন্নতি, উদ্ভাবন ও ত্রুটির মূল কারণ দূর করা)।',
          '**QA বনাম QC:** **QA (Quality Assurance)** = *Process-oriented, Preventive* (যেমন CMMI, কোডিং স্ট্যান্ডার্ড, অডিট); **QC (Quality Control)** = *Product-oriented, Detective* (যেমন Testing, Inspection, বাগ ধরা)।'
        ]
      },
      {
        heading: 'Software Cost Estimation: COCOMO I (Basic & Intermediate)',
        body: 'Barry Boehm (1981) প্রস্তাবিত **COCOMO I (Constructive Cost Model)** ঐতিহাসিক প্রজেক্ট ডেটার ওপর ভিত্তি করে সফটওয়্যারের আকার (`KLOC` = হাজার লাইন কোড) থেকে প্রচেষ্টা (**Effort**, person-months), সময় (**Duration**, months) ও টিম সাইজ নির্ণয় করে।',
        bullets: [
          '**৩টি প্রজেক্ট মোড:** (1) **Organic** (ছোট, পরিচিত টিম, সহজ বিজনেস অ্যাপ, `< 50 KLOC`), (2) **Semi-Detached** (মাঝারি আকার, অভিজ্ঞ ও নতুন মেশানো টিম, `50–300 KLOC`), (3) **Embedded** (হার্ডওয়্যার/রিয়েল-টাইম/কড়া সেফটি-ক্রিটিক্যাল, যেমন ব্যাংকিং সুইচ, মেডিকেল/এভিয়েশন)।',
          '**Basic COCOMO I সূত্রাবলি:** **`E = a · (KLOC)^b`** (Person-Months), **`D = c · E^d`** (Months), Average Staff **`SS = E / D`** (Persons), Productivity **`P = KLOC / E`** (KLOC/PM)।',
          '**অবশ্যই মুখস্থ রাখা ধ্রুবক সারণি `(a, b, c, d)`:** Organic: **`(2.4, 1.05, 2.5, 0.38)`**; Semi-Detached: **`(3.0, 1.12, 2.5, 0.35)`**; Embedded: **`(3.6, 1.20, 2.5, 0.32)`**। লক্ষ্য করো: সব মোডেই **`c = 2.5`**!',
          '**Intermediate COCOMO I:** `15`টি Cost Drivers (Product, Hardware, Personnel, Project — যেমন `RELY`, `CPLX`, `ACAP`, `TOOL`) গুণ করে **EAF (Effort Adjustment Factor)** বের করা হয়; **`E_adj = a · (KLOC)^b × EAF`** (সাধারণত EAF `0.9–1.4`)।',
          '**LOC-এর সীমাবদ্ধতা:** প্রোগ্রামিং ভাষা-নির্ভর (একই ফিচারে Assembly-এ বেশি লাইন, Python-এ কম!), প্রজেক্টের শুরুতে অনুমান করা কঠিন এবং রিকোয়ারমেন্ট ডকুমেন্টে সরাসরি LOC থাকে না।',
          '**COCOMO II (আধুনিক উত্তরসূরি):** Reuse, COTS, Agile/Object Points, Function Points ও পরিবর্তিত স্কোপ (Application Composition, Early Design, Post-Architecture) বিবেচনা করে।'
        ]
      },
      {
        heading: 'Function Point Analysis (FPA — Albrecht Method) & Reliability Metrics',
        body: 'LOC-এর ভাষা-নির্ভরশীলতা দূর করতে Allan Albrecht (IBM, 1979) **Function Points (FP)** প্রবর্তন করেন, যা ব্যবহারকারীর দৃষ্টিকোণ থেকে সিস্টেমের কার্যকারিতা (functionality) পরিমাপ করে।',
        bullets: [
          '**৫টি Functional Component (Information Domain):** (1) **EI** (External Inputs — ফর্ম/ডেটা এন্ট্রি, ওজন: **3 / 4 / 6**), (2) **EO** (External Outputs — হিসাবকৃত রিপোর্ট/চার্ট, ওজন: **4 / 5 / 7**), (3) **EQ** (External Inquiries — হিসাব ছাড়া সরাসরি লুকআপ, ওজন: **3 / 4 / 6**), (4) **ILF** (Internal Logical Files — অ্যাপের ভেতরের টেবিল, ওজন: **7 / 10 / 15**), (5) **EIF** (External Interface Files — বাইরের অ্যাপের শেয়ার্ড ডেটা, ওজন: **5 / 7 / 10**)।',
          '**Unadjusted Function Points (`UFP`):** প্রতিটি কম্পোনেন্টের সংখ্যা × (Low / Average / High) ওজনের যোগফল = **`UFP = Σ (Count_ij × Weight_ij)`**।',
          '**Value Adjustment Factor (`VAF`) ও চূড়ান্ত `FP`:** ১৪টি General System Characteristics (`F_i`, প্রতিটি `0–5` স্কেলে, মোট **`ΣF_i = 0–70`**) ব্যবহার করে **`VAF = 0.65 + 0.01 × ΣF_i`** (তাই `VAF` সীমা **`0.65` থেকে `1.35`**!)। চূড়ান্ত **`FP = UFP × VAF`**।',
          '**Language Gearing (FP → LOC):** একই `FP`-কে ভাষার গুণক দিয়ে LOC-এ রূপান্তর করা যায় (আনুমানিক: C ≈ `128 LOC/FP`, Java ≈ `53 LOC/FP`, Python ≈ `25–30 LOC/FP`)।',
          '**Defect Removal Efficiency (`DRE`):** **`DRE = E / (E + D)`** — `E` = রিলিজের *আগে* ধরা বাগ, `D` = রিলিজের *পরে* গ্রাহকের ধরা বাগ (`DRE → 1` বা `100%` মানে সেরা টেস্টিং!)।',
          '**Reliability & Availability:** **`MTBF = MTTF + MTTR`** (ব্যর্থতার মধ্যবর্তী গড় সময় = কাজ করার গড় সময় + মেরামতের গড় সময়); **`Availability = MTBF / (MTBF + MTTR)`** (বা `MTTF / (MTTF + MTTR)`); **`Defect Density = Defects / KLOC`** (বা `Defects / FP`)।'
        ]
      },
      {
        heading: 'Git Internals (4 Areas, Core Commands, Merge vs Rebase) & CI/CD Pipelines',
        body: 'Git হলো Linus Torvalds নির্মিত Distributed Version Control System (DVCS), যেখানে প্রতিটি ডেভেলপারের মেশিনে পুরো রিপোজিটরির ইতিহাস ও SHA-1/SHA-256 কনটেন্ট-অ্যাড্রেসড অবজেক্ট গ্রাফ (Blob, Tree, Commit, Tag) থাকে। Fig. SE9.1(b)-এ ৪টি ধাপ দেখানো হয়েছে।',
        bullets: [
          '**Git-এর ৪টি অঞ্চল:** **Working Directory** (এডিট করা ফাইল) → `git add` → **Staging Area / Index** (পরের কমিটের ড্রাফট) → `git commit` → **Local Repository** (`.git` অবজেক্ট স্টোর) → `git push` → **Remote Repository** (GitHub/GitLab)।',
          '**`fetch` বনাম `pull`:** `git fetch` কেবল রিমোটের নতুন কমিটগুলো লোকাল remote-tracking ব্রাঞ্চে ডাউনলোড করে (**working tree নিরাপদ রাখে**); আর **`git pull = git fetch + git merge`** (অথবা `--rebase`) সরাসরি বর্তমান ব্রাঞ্চে মার্জ করে দেয়!',
          '**`merge` বনাম `rebase`:** `git merge` দুটি ব্রাঞ্চ মিলিয়ে একটি নতুন **Merge Commit** তৈরি করে (ইতিহাস অক্ষুণ্ণ রাখে — শেয়ার্ড `main` ব্রাঞ্চের জন্য নিরাপদ)। `git rebase` বর্তমান ব্রাঞ্চের কমিটগুলোকে টার্গেট ব্রাঞ্চের ডগায় **পুনরায় প্রয়োগ (replay)** করে একদম **রৈখিক (linear) ইতিহাস** বানায়, কিন্তু **কমিট SHA বদলে দেয়** — তাই **কখনোই শেয়ার্ড/পাবলিক ব্রাঞ্চে `rebase` করবে না!**',
          '**`cherry-pick`, `reset`, `revert`:** `git cherry-pick <sha>` = অন্য ব্রাঞ্চের নির্দিষ্ট ১টি কমিট তুলে আনা। **`git revert <sha>`** = পুরনো কমিট মুছে না ফেলে উল্টো নতুন কমিট তৈরি করে (**shared ব্রাঞ্চে নিরাপদ!**)। **`git reset`** = `HEAD` পিছে নিয়ে ইতিহাস বদলায় — `--soft` (শুধু HEAD, staged থাকে), `--mixed` (ডিফল্ট: HEAD + staging রিসেট, working dir অক্ষুণ্ণ), `--hard` (তিনটিই মুছে যায় — বিপজ্জনক!)।',
          '**Branching Strategies:** **GitFlow** (`main`, `develop`, `feature/*`, `release/*`, `hotfix/*` — নির্ধারিত রিলিজ ব্যাংকিং সফটওয়্যারে উপযোগী) বনাম **Trunk-Based Development** (ছোট শর্ট-লিভড ব্রাঞ্চ + Feature Flags — দ্রুত CI/CD-তে সেরা)।',
          '**CI/CD (Continuous Integration / Delivery / Deployment):** প্রতিটি `git push`/PR-এ স্বয়ংক্রিয় Build → Unit/Integration Test → Lint/SAST/SCA Security Scan (**CI**) → Staging আর্টিফ্যাক্ট তৈরি (**Continuous Delivery**, ম্যানুয়াল অ্যাপ্রুভাল) বা সরাসরি প্রোডাকশনে অটো-রিলিজ (**Continuous Deployment** — Blue-Green / Canary Strategy)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: Black-Box vs White-Box Testing & Special Test Types Comparison',
        headers: ['Test Type / Method', 'Category', 'Knowledge Needed', 'Core Formula / Mechanism', 'Primary Goal / Best For'],
        rows: [
          ['Equivalence Partitioning', 'Black-Box', 'Input specs only', '1 sample per valid/invalid class', 'Cut redundant input tests'],
          ['Boundary Value (BVA)', 'Black-Box', 'Min/Max limits', '4n + 1 (std) / 6n + 1 (robust)', 'Catch off-by-one (< vs ≤)'],
          ['Decision Table', 'Black-Box', 'Business rules', 'Up to 2^k condition combos', 'Complex rule combinations'],
          ['Statement Coverage', 'White-Box', 'Source code', 'Executed lines / total lines', 'Minimum dead-code check'],
          ['Branch Coverage', 'White-Box', 'Control flow', 'Every True & False branch', 'Stronger than Statement'],
          ['Basis Path Testing', 'White-Box', 'CFG (E, N, P)', 'V(G) = E − N + 2 = P + 1', 'Independent path coverage'],
          ['Regression Testing', 'Change-Related', 'Prior test suite', 'Automated re-run on change', 'Ensure old features intact'],
          ['Smoke Testing', 'Build Check', 'Core flows', 'Wide & shallow health check', 'Accept/reject new build'],
          ['Sanity Testing', 'Fix Verification', 'Changed module', 'Narrow & deep focused check', 'Verify specific bug fix']
        ]
      },
      {
        title: 'Table 9.2: COCOMO I Constants & Function Point (FP) Complexity Weights',
        headers: ['COCOMO Mode / FP Item', 'Param a / Low', 'Param b / Avg', 'Param c / High', 'Param d / Typical Scope'],
        rows: [
          ['COCOMO: Organic', 'a = 2.4', 'b = 1.05', 'c = 2.5', 'd = 0.38 (< 50 KLOC, simple)'],
          ['COCOMO: Semi-Detached', 'a = 3.0', 'b = 1.12', 'c = 2.5', 'd = 0.35 (50–300 KLOC, mixed)'],
          ['COCOMO: Embedded', 'a = 3.6', 'b = 1.20', 'c = 2.5', 'd = 0.32 (tight HW / RT / critical)'],
          ['FP: External Input (EI)', '3 (Low)', '4 (Avg)', '6 (High)', 'User forms, entry screens'],
          ['FP: External Output (EO)', '4 (Low)', '5 (Avg)', '7 (High)', 'Calculated reports, receipts'],
          ['FP: External Inquiry (EQ)', '3 (Low)', '4 (Avg)', '6 (High)', 'Direct search / lookup'],
          ['FP: Internal Logical File (ILF)', '7 (Low)', '10 (Avg)', '15 (High)', 'App-owned DB tables/entities'],
          ['FP: External Interface (EIF)', '5 (Low)', '7 (Avg)', '10 (High)', 'Read-only external DB/API']
        ]
      },
      {
        title: 'Table 9.3: Git Essential Commands, Reset Modes & Safe Collaboration Rules',
        headers: ['Git Command', 'Areas Affected', 'Rewrites History?', 'Shared Branch Safe?', 'Primary Purpose'],
        rows: [
          ['git add <file>', 'Working → Staging', 'No', 'Yes (local)', 'Stage changes for next commit'],
          ['git commit -m', 'Staging → Local Repo', 'No', 'Yes (new SHA)', 'Create permanent snapshot'],
          ['git fetch', 'Remote → Remote-track', 'No', 'Yes (100% safe)', 'Download without merging'],
          ['git pull', 'Remote → Local + WD', 'No (merge)', 'Yes', 'Equivalent to fetch + merge'],
          ['git merge <br>', 'Target ← Source', 'No', 'Yes (recommended)', 'Join branches w/ merge commit'],
          ['git rebase <br>', 'Replays commits', 'YES (new SHAs)', 'NO (local only!)', 'Create clean linear history'],
          ['git cherry-pick <sha>', 'Copies 1 commit', 'No (new copy)', 'Yes', 'Apply single hotfix commit'],
          ['git revert <sha>', 'Adds inverse commit', 'No (safe undo!)', 'Yes (recommended)', 'Safely undo pushed commit'],
          ['git reset --soft', 'Moves HEAD only', 'YES', 'NO (local only)', 'Uncommit; keep staged'],
          ['git reset --hard', 'HEAD + Index + WD', 'YES (destructive!)', 'NO (loses work!)', 'Discard all uncommitted edits']
        ]
      }
    ],
    formulas: [
      {
        name: 'McCabe Cyclomatic Complexity (3 Equivalent Forms)',
        eq: 'V(G) = E − N + 2 = P + 1 = R',
        note: 'E = edges, N = nodes, P = decision/predicate nodes, R = planar regions (incl. outer).'
      },
      {
        name: 'Cyclomatic Complexity for c Disconnected Components',
        eq: 'V(G) = E − N + 2c = P + c',
        note: 'Used when measuring a collection of c separate functions/call subgraphs simultaneously.'
      },
      {
        name: 'Boundary Value Analysis (BVA) Test Case Counts (n Inputs)',
        eq: 'Std = 4n + 1,   Robust = 6n + 1,   Worst = 5^n,   Robust Worst = 7^n',
        note: 'Single-fault assumption gives linear 4n+1 / 6n+1; multi-fault gives exponential 5^n / 7^n.'
      },
      {
        name: 'Basic COCOMO I Effort (Person-Months)',
        eq: 'E = a · (KLOC)^b   (Intermediate: E_adj = E × EAF)',
        note: 'Organic (2.4, 1.05), Semi-Detached (3.0, 1.12), Embedded (3.6, 1.20); EAF = product of 15 drivers.'
      },
      {
        name: 'COCOMO I Development Time, Team Size & Productivity',
        eq: 'D = c · E^d,   SS = [[E|D]],   P = [[KLOC|E]]',
        note: 'c = 2.5 for all modes; d = 0.38 (Org), 0.35 (Semi), 0.32 (Emb); SS in persons, P in KLOC/PM.'
      },
      {
        name: 'Function Point (FP) & Value Adjustment Factor (VAF)',
        eq: 'FP = UFP × VAF,   VAF = 0.65 + 0.01 × ΣF_i',
        note: '14 GSC factors (0–5 each, ΣF_i ∈ [0, 70]) ⇒ VAF ∈ [0.65, 1.35] (±35% adjustment).'
      },
      {
        name: 'Defect Removal Efficiency (DRE)',
        eq: 'DRE = [[E|E + D]] × 100%',
        note: 'E = defects caught before delivery; D = defects found by users after delivery.'
      },
      {
        name: 'Defect Density (Quality Normalization)',
        eq: 'DD = [[Total Defects|Size (KLOC or FP)]]',
        note: 'Allows fair comparison between small and large modules regardless of absolute bug count.'
      },
      {
        name: 'Reliability: MTBF & Steady-State Availability',
        eq: 'MTBF = MTTF + MTTR,   A = [[MTTF|MTTF + MTTR]]',
        note: 'MTTF = Mean Time To Failure, MTTR = Mean Time To Repair; 99.99% = 52.56 min/yr downtime.'
      },
      {
        name: 'Software Maintenance Effort Share (Industry Classic)',
        eq: 'Perfective ≈ 50%,   Adaptive ≈ 25%,   Corrective ≈ 20%,   Preventive ≈ 5%',
        note: 'Total post-delivery maintenance consumes 60–80% of entire lifecycle software cost!'
      }
    ],
    workedExamples: [
      {
        title: 'McCabe Cyclomatic Complexity V(G) — CFG & Source Code Verification',
        problem: 'A banking withdrawal function contains `1` `while` loop, `1` simple `if`, and `1` compound `if (a && b)` statement. Its drawn CFG has `N = 9` nodes and `E = 12` edges, partitioning the plane into `R = 5` regions (including the outer region). Compute `V(G)` by ALL three McCabe formulas and state the minimum basis-path test cases required.',
        steps: `Given Data:
N = 9,  E = 12,  R = 5
Predicates: while (1) + simple if (1) + compound (a && b → 2 atomic decisions) ⇒ P = 4

Method 1 (Edges & Nodes):
V(G) = E − N + 2 = 12 − 9 + 2 = ==5==

Method 2 (Predicate Nodes):
V(G) = P + 1 = 4 + 1 = ==5==

Method 3 (Planar Regions):
V(G) = R = ==5==

Check: All three formulas match exactly!
Answer: ==V(G) = 5== ⇒ Minimum ==5 linearly independent basis-path test cases== (low risk: 1–10).`,
        shortcut: 'মনে রাখো: `&&` বা `||` প্রতিটি শর্ট-সার্কিট অপারেটর `P`-এর মান +1 বাড়ায়! আর `E − N + 2 = P + 1 = R` না মিললে আঁকা ভুল!'
      },
      {
        title: 'Boundary Value Analysis (BVA) & Equivalence Partitioning Count',
        problem: 'A loan eligibility form accepts `3` independent numeric inputs: Age `[18, 60]`, Salary `[20000, 500000]`, and Tenure `[1, 30]` years. Calculate the exact number of test cases required under (a) Standard BVA, (b) Robust BVA, (c) Worst-Case BVA, and (d) Robust Worst-Case BVA.',
        steps: `Given Data:
n = 3 independent input variables

Step 1 (Standard BVA — single-fault, valid boundaries only):
4n + 1 = 4(3) + 1 = ==13 test cases==
(e.g., Age: 18, 19, 39, 59, 60 while keeping Salary & Tenure at nominal!)

Step 2 (Robust BVA — single-fault + just outside min−, max+):
6n + 1 = 6(3) + 1 = ==19 test cases==
(adds 17, 61 for Age; 19999, 500001 for Salary; 0, 31 for Tenure)

Step 3 (Worst-Case BVA — multi-fault combinations):
5^n = 5^3 = ==125 test cases==

Step 4 (Robust Worst-Case BVA):
7^n = 7^3 = ==343 test cases==`,
        shortcut: 'n ইনপুট → ৪টেস্ট+১ (Std), ৬+১ (Robust), ৫^n (Worst), ৭^n (Robust Worst)। এখানে +1 হলো সব ইনপুট একসাথে nominal!'
      },
      {
        title: 'COCOMO I (Basic & Intermediate) Full Project Estimation',
        problem: 'A Semi-Detached banking portal is estimated at `50 KLOC` (`a = 3.0`, `b = 1.12`, `c = 2.5`, `d = 0.35`). (a) Compute Basic Effort `E`, Development Time `D`, Average Staff `SS`, and Productivity `P`. (b) Recalculate `E_adj`, `D_adj`, and `SS_adj` for Intermediate COCOMO if 3 active cost drivers are `RELY = 1.15`, `ACAP = 0.85`, `CPLX = 1.07` (all others = `1.00`).',
        steps: `Given Data:
Mode = Semi-Detached,  KLOC = 50,  a = 3.0,  b = 1.12,  c = 2.5,  d = 0.35

Part (a) — Basic COCOMO I:
E = 3.0 × 50^1.12 = 3.0 × 79.956 ≈ ==239.87 Person-Months==
D = 2.5 × (239.87)^0.35 = 2.5 × 6.807 ≈ ==17.02 Months==
SS = [[E|D]] = [[239.87|17.02]] ≈ ==14.09 Persons (~14–15 developers)==
P = [[KLOC|E]] = [[50|239.87]] ≈ ==0.2085 KLOC/PM (≈ 209 LOC/PM)==

Part (b) — Intermediate COCOMO I:
EAF = 1.15 × 0.85 × 1.07 = ==1.0459==
E_adj = 239.87 × 1.0459 ≈ ==250.88 Person-Months==
D_adj = 2.5 × (250.88)^0.35 ≈ ==17.29 Months==
SS_adj = [[250.88|17.29]] ≈ ==14.51 Persons==`,
        shortcut: 'ক্যালকুলেটরে `50^1.12` আগে বের করে `a` দিয়ে গুণ করো — এরপর `E` বদলে গেলেও `D = 2.5 × E^0.35` দিয়ে একইভাবে সময় ও `SS = E/D` পাবে!'
      },
      {
        title: 'Function Point (FP) Calculation & Java/C LOC Conversion',
        problem: 'An e-KYC banking module has: `4` Average External Inputs (`EI`, w=4), `5` High External Outputs (`EO`, w=7), `3` Low External Inquiries (`EQ`, w=3), `2` Average Internal Logical Files (`ILF`, w=10), and `1` High External Interface File (`EIF`, w=10). If the 14 GSC factors sum to `ΣF_i = 42`, compute `UFP`, `VAF`, `FP`, and estimated LOC in **Java (`53 LOC/FP`)** vs **C (`128 LOC/FP`)**.',
        steps: `Step 1 (Unadjusted Function Points — UFP):
EI:  4 × 4  = 16
EO:  5 × 7  = 35
EQ:  3 × 3  = 9
ILF: 2 × 10 = 20
EIF: 1 × 10 = 10
UFP = 16 + 35 + 9 + 20 + 10 = ==90==

Step 2 (Value Adjustment Factor — VAF):
VAF = 0.65 + 0.01 × ΣF_i = 0.65 + 0.01 × 42 = 0.65 + 0.42 = ==1.07==

Step 3 (Final Adjusted Function Points — FP):
FP = UFP × VAF = 90 × 1.07 = ==96.30 Function Points==

Step 4 (Estimated Source Code Size):
Java: 96.30 × 53 ≈ ==5,104 LOC (~5.1 KLOC)==
C:    96.30 × 128 ≈ ==12,326 LOC (~12.3 KLOC)==`,
        shortcut: 'VAF সবসময় `0.65` (যখন ΣF_i = 0) থেকে `1.35` (যখন ΣF_i = 70)-এর মধ্যে থাকবে — এই সীমার বাইরে গেলে হিসাবে ভুল আছে!'
      },
      {
        title: 'Defect Removal Efficiency (DRE) & System Availability Evaluation',
        problem: 'During development of a mobile banking update, QA detected `E = 90` defects before release. In the first quarter post-release, customers reported `D = 10` defects. Meanwhile, the server ran with `MTTF = 480 hours` and `MTTR = 20 hours`. Compute `DRE`, `MTBF`, and steady-state `Availability`.',
        steps: `Given Data:
E = 90,  D = 10,  MTTF = 480 h,  MTTR = 20 h

Step 1 (Defect Removal Efficiency — DRE):
DRE = [[E|E + D]] × 100% = [[90|90 + 10]] × 100% = [[90|100]] × 100% = ==90.0%==

Step 2 (Mean Time Between Failures — MTBF):
MTBF = MTTF + MTTR = 480 + 20 = ==500 hours==

Step 3 (Steady-State Availability — A):
A = [[MTTF|MTTF + MTTR]] = [[480|500]] = ==0.96 = 96.00%==
(সতর্কতা: ব্যাংকিং প্রোডাকশনের জন্য 96% অত্যন্ত খারাপ — লক্ষ্য অন্তত 99.95%–99.99%!)`,
        shortcut: 'DRE-এ হরে সবসময় (আগের বাগ + পরের বাগ) = মোট বাগ থাকে; আর MTBF = MTTF + MTTR!'
      }
    ],
    setterTraps: [
      'Top-Down Integration Testing ব্যবহার করে Stub (ডামি সাবমডিউল/নিচের মডিউল); আর Bottom-Up ব্যবহার করে Driver (ডামি কলার/উপরের মডিউল) — পরীক্ষায় প্রায়ই উল্টো করে দেয়!',
      'Smoke Test হলো প্রশস্ত ও অগভীর (পুরো বিল্ড চালু হয় কিনা); Sanity Test হলো সংকীর্ণ ও গভীর (নির্দিষ্ট বাগ ফিক্স ঠিক হলো কিনা)!',
      'McCabe Cyclomatic Complexity-এ V(G) = E − N + 2 = P + 1, যেখানে compound শর্ত `if (x && y)` কিন্তু ২টি predicate node (P += 2) হিসেবে গণ্য হয় (short-circuit)!',
      'COCOMO I-এর সব মোডেই `c = 2.5` অপরিবর্তিত থাকে — কেবল a, b, d বদলায়! Organic (2.4, 1.05, 0.38), Semi-Detached (3.0, 1.12, 0.35), Embedded (3.6, 1.20, 0.32)!',
      'Function Point VAF = 0.65 + 0.01 × ΣF_i — যখন ΣF_i = 35 (প্রতিটি গড় 2.5), তখন VAF ঠিক 1.00 এবং FP = UFP! মনে রেখো, ILF (7/10/15) > EIF (5/7/10)!',
      'Git-এ `git revert` শেয়ার্ড ব্রাঞ্চে নিরাপদ (নতুন উল্টো কমিট বানায়), কিন্তু `git rebase` ও `git reset --hard` ইতিহাস বদলায় বা আনকমিটেড কাজ মুছে দেয়!'
    ],
    uncommonFramework: `BB AP / Bank IT / BUET CSE — Chapter 9 Testing, Estimation & Git Written Attack Framework:
1. Classify Method / Level: State exact testing level/type (Black vs White, Verification vs Validation) or Maintenance category (Corrective/Adaptive/Perfective/Preventive).
2. Show Exact Formula First: Write V(G) = E − N + 2 = P + 1, BVA 4n+1/6n+1, COCOMO E = a(KLOC)^b, FP = UFP × (0.65 + 0.01 ΣF_i), or DRE = E/(E+D).
3. Step-by-Step Arithmetic & Diagram: Sketch tiny CFG / Git 4-stage flow if asked, substitute every number clearly, and highlight final boxed/bold value with units (PM, months, %, test cases).
4. Engineering Interpretation: Close with risk threshold (e.g., V(G) ≤ 10 manageable, 96% availability unacceptable for banks, avoid rebase on shared main).`,
    mcqs: [
      {
        q: 'Which statement BEST captures the difference between Verification and Validation?',
        options: ['Verification is dynamic; Validation is static', 'Verification checks "Are we building the product right?"; Validation checks "Are we building the right product?"', 'Both are performed only by customers', 'Verification runs only after deployment'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Verification== = static স্পেসিফিকেশন মিল ("building the product right?"); ==Validation== = dynamic সফটওয়্যার চালিয়ে গ্রাহক-প্রয়োজন যাচাই ("building the right product?")!'
      },
      {
        q: 'Top-Down integration testing replaces missing lower-level modules using:',
        options: ['Drivers', 'Stubs', 'Compilers', 'Profilers'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Top-Down টেস্টিংয়ে নিচের মডিউল না থাকলে ==Stub== (ডামি কলকৃত ফাংশন) ব্যবহৃত হয়; Bottom-Up-এ ব্যবহৃত হয় **Driver**!'
      },
      {
        q: 'Which testing is performed by real end-users in their OWN environment before final general release?',
        options: ['Unit Testing', 'Alpha Testing', 'Beta Testing', 'Mutation Testing'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Beta Testing== বাস্তব গ্রাহকের পরিবেশে করা হয়; Alpha Testing হয় ডেভেলপারের নিজের সাইটে অভ্যন্তরীণ টেস্টারদের দ্বারা।'
      },
      {
        q: 'Re-running existing tests after a code change to ensure previously working features were NOT broken is called:',
        options: ['Smoke Testing', 'Regression Testing', 'Stress Testing', 'Alpha Testing'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'কোড বদলের পর পুরনো ফিচার অক্ষুণ্ণ আছে কিনা যাচাই করাকে ==Regression Testing== বলে।'
      },
      {
        q: 'For n = 4 independent input variables, how many test cases does Standard Boundary Value Analysis (BVA) require?',
        options: ['9', '17', '25', '625'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Standard BVA সূত্র = `4n + 1 = 4(4) + 1 =` ==17==। (Robust = `6(4)+1 = 25`, Worst-case = `5^4 = 625`।)'
      },
      {
        q: 'A control flow graph (CFG) has N = 8 nodes and E = 11 edges. What is McCabe’s Cyclomatic Complexity V(G)?',
        options: ['3', '4', '5', '6'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`V(G) = E − N + 2 = 11 − 8 + 2 =` ==5== স্বাধীন পাথ!'
      },
      {
        q: 'A function has 3 simple if statements, 1 while loop, and no logical &&/|| operators. What is its minimum number of basis-path test cases?',
        options: ['3', '4', '5', '6'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Predicate node `P = 3 + 1 = 4` ⇒ `V(G) = P + 1 = 4 + 1 =` ==5==।'
      },
      {
        q: 'Which White-Box coverage criterion is strictly stronger than Statement Coverage?',
        options: ['Equivalence Partitioning', 'Branch (Decision) Coverage', 'Error Guessing', 'Smoke Coverage'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Branch (Decision) Coverage== প্রতিটি `if`/loop-এর True এবং False উভয় শাখা পরীক্ষা করে — ১০০% Branch Coverage ⇒ ১০০% Statement Coverage!'
      },
      {
        q: 'Which type of software maintenance accounts for the LARGEST share (~50%) of maintenance effort?',
        options: ['Corrective', 'Adaptive', 'Perfective', 'Preventive'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Perfective Maintenance (~50%)== (নতুন ফিচার যোগ, পারফরম্যান্স/UI উন্নয়ন) সবচেয়ে বড় অংশ; এরপর Adaptive (~25%), Corrective (~20%) ও Preventive (~5%)।'
      },
      {
        q: 'Modifying a payroll system solely to comply with a newly passed government tax law is an example of:',
        options: ['Corrective Maintenance', 'Adaptive Maintenance', 'Preventive Maintenance', 'Reverse Engineering'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'বাহ্যিক পরিবেশ (নতুন OS, হার্ডওয়্যার বা সরকারি আইন) পরিবর্তনের সাথে মানিয়ে নেওয়া হলো ==Adaptive Maintenance==!'
      },
      {
        q: 'At which CMMI maturity level are processes measured and controlled using statistical and quantitative techniques?',
        options: ['Level 2 (Managed)', 'Level 3 (Defined)', 'Level 4 (Quantitatively Managed)', 'Level 5 (Optimizing)'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'CMMI **Level 4** (==Quantitatively Managed==)-এ পরিসংখ্যানগত মেট্রিক্সে প্রসেস নিয়ন্ত্রণ হয়; Level 5 হলো continuous Optimizing।'
      },
      {
        q: 'Which ISO standard defines the modern 8-characteristic software product quality model (replacing ISO 9126)?',
        options: ['ISO/IEC 25010', 'ISO 9001 only', 'ISO/IEC 27001', 'IEEE 802.11'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==ISO/IEC 25010== হলো আধুনিক সফটওয়্যার প্রোডাক্ট কোয়ালিটি মানক (Functional Suitability, Performance, Compatibility, Usability, Reliability, Security, Maintainability, Portability)।'
      },
      {
        q: 'In Basic COCOMO I, what is the value of coefficient "c" in the development-time formula D = c · E^d across ALL three modes?',
        options: ['1.05', '2.4', '2.5', '3.6'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Organic, Semi-Detached ও Embedded — তিনটি মোডেই সময়-সূত্রের ধ্রুবক **`c =` ==2.5==**!'
      },
      {
        q: 'Using Basic COCOMO I Organic mode (a = 2.4, b = 1.05), what is the approximate effort for a 32 KLOC project?',
        options: ['32.0 PM', '76.8 PM', '91.3 PM', '180.5 PM'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`E = 2.4 × 32^1.05 = 2.4 × 38.055 ≈` ==91.33 Person-Months==!'
      },
      {
        q: 'What is the valid range of the Value Adjustment Factor (VAF) in Albrecht’s Function Point Analysis?',
        options: ['0.00 to 1.00', '0.50 to 1.50', '0.65 to 1.35', '0.80 to 1.20'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`VAF = 0.65 + 0.01 × ΣF_i`, যেখানে `0 ≤ ΣF_i ≤ 70` ⇒ **`VAF ∈` ==[0.65, 1.35]==**!'
      },
      {
        q: 'In Function Point Analysis, if UFP = 77 and all 14 GSC factors sum to 35, what is the adjusted FP?',
        options: ['50.05', '77.00', '103.95', '112.00'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`VAF = 0.65 + 0.01 × 35 = 1.00` ⇒ `FP = 77 × 1.00 =` ==77.00==!'
      },
      {
        q: 'A team finds 180 bugs before release and customers find 20 bugs after release. What is the Defect Removal Efficiency (DRE)?',
        options: ['80%', '88.9%', '90%', '95%'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`DRE = E / (E + D) = 180 / (180 + 20) = 180 / 200 =` ==90%==!'
      },
      {
        q: 'Which Git command is strictly equivalent to running "git fetch" followed by "git merge"?',
        options: ['git push', 'git pull', 'git rebase', 'git checkout'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==`git pull`== = `git fetch` (ডাউনলোড) + `git merge` (বর্তমান ব্রাঞ্চে যুক্ত করা)!'
      },
      {
        q: 'Which Git command safely undoes a commit that has ALREADY been pushed to a shared main branch without rewriting history?',
        options: ['git reset --hard', 'git revert <sha>', 'git rebase -i', 'git clean -fd'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==`git revert <sha>`== পুরনো কমিট মুছে না ফেলে উল্টো নতুন কমিট তৈরি করে — তাই শেয়ার্ড/পাবলিক ব্রাঞ্চে ১০০% নিরাপদ!'
      },
      {
        q: 'Why should you NEVER run "git rebase" on a public branch shared by multiple developers?',
        options: ['It deletes the .git directory', 'It rewrites commit hashes/history, causing diverging branches for collaborators', 'It disables GitHub Actions', 'It converts Git to SVN'],
        ans: 1,
        tag: 'BCC',
        examTag: 'BCC',
        exp: '==`git rebase`== কমিটগুলোকে পুনরায় প্লে করে **নতুন SHA তৈরি করে** (ইতিহাস বদলে দেয়), ফলে সহকর্মীদের লোকাল ব্রাঞ্চে জটিল conflict সৃষ্টি হয়!'
      }
    ],
    written: [
      {
        q: 'Differentiate between Black-Box and White-Box testing. Given a withdrawal validation function with 2 nested ifs and 1 while loop (where one if uses `amount > 0 && amount <= balance`), draw/describe its CFG, compute McCabe Cyclomatic Complexity V(G), and list the exact BVA test cases for `amount` in `[100, 50000]`.',
        marks: '10 Marks • BB AP',
        diagram: 'fig-se-testing-git',
        framework: '1) Black-Box vs White-Box table -> 2) Predicate count P (incl. &&) & V(G) = P + 1 -> 3) Std BVA (5 values) & Robust BVA (7 values).',
        modelAnswer: `1. Black-Box vs White-Box:
• **Black-Box (Functional):** Tests input/output against specs without reading code (EP, BVA, Decision Table).
• **White-Box (Structural):** Tests internal code paths & logic via CFG (Statement, Branch, Basis Path).

2. McCabe Cyclomatic Complexity \`V(G)\`:
• \`while\` loop = 1 predicate
• Simple outer \`if\` = 1 predicate
• Compound \`if (amount > 0 && amount <= balance)\` = **2 atomic predicates** (short-circuit \`&&\`)
• Total predicates \`P = 1 + 1 + 2 = 4\`
• \`V(G) = P + 1 = 4 + 1 =\` ==5 independent basis paths== (need ≥5 White-Box test cases!).

3. Boundary Value Analysis for \`amount ∈ [100, 50000]\` (\`n = 1\`):
• **Standard BVA (\`4n + 1 = 5\` values):** \`100 (min), 101 (min+), 25000 (nominal), 49999 (max−), 50000 (max)\`.
• **Robust BVA (\`6n + 1 = 7\` values):** Add \`99 (min−)\` and \`50001 (max+)\` (must be rejected cleanly!).`
      },
      {
        q: 'State Basic COCOMO I formulas and project mode constants. Estimate Effort, Development Time, Average Team Size, and Productivity for a 100 KLOC Organic project AND contrast it with a 100 KLOC Embedded project.',
        marks: '10 Marks • BUET CSE',
        framework: '1) Formulas & (a,b,c,d) constants -> 2) Full Organic 100 KLOC calculation -> 3) Full Embedded 100 KLOC calculation -> 4) Brief comparison explaining why Embedded costs ~3× more.',
        modelAnswer: `1. Basic COCOMO I Formulas & Constants:
• \`E = a · (KLOC)^b\` (PM),  \`D = c · E^d\` (mo),  \`SS = E / D\`,  \`P = KLOC / E\`.
• **Organic:** \`(2.4, 1.05, 2.5, 0.38)\`   |   **Embedded:** \`(3.6, 1.20, 2.5, 0.32)\`.

2. 100 KLOC **Organic** Project:
• \`E = 2.4 × 100^1.05 = 2.4 × 125.89 ≈\` ==302.14 PM==
• \`D = 2.5 × (302.14)^0.38 ≈\` ==21.90 Months==
• \`SS = 302.14 / 21.90 ≈\` ==13.80 Persons==  |  \`P ≈ 0.3310 KLOC/PM\`

3. 100 KLOC **Embedded** Project:
• \`E = 3.6 × 100^1.20 = 3.6 × 251.19 ≈\` ==904.28 PM==
• \`D = 2.5 × (904.28)^0.32 ≈\` ==22.08 Months==
• \`SS = 904.28 / 22.08 ≈\` ==40.96 Persons==  |  \`P ≈ 0.1106 KLOC/PM\`

Takeaway: Tight hardware/real-time/safety constraints make Embedded require ==~3.0× more effort and team size== in roughly the same calendar time!`
      },
      {
        q: 'Explain Albrecht’s Function Point Analysis (FPA) and its advantages over LOC. Describe all 5 information-domain components and contrast CMMI Levels 1–5 with the 4 Software Maintenance categories.',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) Why FP beats LOC -> 2) 5 components (EI/EO/EQ/ILF/EIF) & VAF formula -> 3) CMMI 1–5 ladder -> 4) 4 Maintenance types with % shares.',
        modelAnswer: `1. Function Point Analysis (FPA) vs LOC:
• **Advantage:** FP measures **user-visible functionality** early at requirements stage and is **language-independent** (unlike LOC, which penalizes concise languages like Python).
• **5 Components:** **EI** (Inputs: 3/4/6), **EO** (Calculated Outputs: 4/5/7), **EQ** (Direct Inquiries: 3/4/6), **ILF** (Internal Files: 7/10/15), **EIF** (External Interfaces: 5/7/10).
• \`FP = UFP × VAF\`, where \`VAF = 0.65 + 0.01 × ΣF_i\` (\`0.65–1.35\`).

2. CMMI Maturity Levels (1 → 5):
• **L1 Initial:** Ad-hoc, chaotic, hero-dependent.
• **L2 Managed:** Basic project tracking, repeatable budgets/schedules.
• **L3 Defined:** Standardized org-wide documented processes.
• **L4 Quantitatively Managed:** Statistical process control & metrics.
• **L5 Optimizing:** Continuous improvement & defect prevention.

3. Four Software Maintenance Categories:
• **Perfective (~50%):** Enhancements, UI & performance upgrades.
• **Adaptive (~25%):** New OS, DB, cloud, or regulatory/tax changes.
• **Corrective (~20%):** Fixing post-release bugs.
• **Preventive (~5%):** Refactoring & re-engineering to prevent future defects.`
      },
      {
        q: 'Explain Git’s 4-stage architecture and clearly distinguish (a) `fetch` vs `pull`, (b) `merge` vs `rebase`, and (c) `reset` (--soft/--mixed/--hard) vs `revert`. Outline a complete Bank-grade CI/CD pipeline.',
        marks: '10 Marks • BIBM / DevOps',
        framework: '1) 4 areas (WD → Staging → Local → Remote) -> 2) Exact pairs (a), (b), (c) -> 3) 6-stage CI/CD pipeline with gates.',
        modelAnswer: `1. Git 4-Stage Workflow (Fig. SE9.1b):
**Working Directory** —(\`git add\`)→ **Staging Area (Index)** —(\`git commit\`)→ **Local Repo (\`.git\`)** —(\`git push\`)→ **Remote (GitHub/GitLab)**.

2. Key Git Command Comparisons:
• **(a) \`fetch\` vs \`pull\`:** \`fetch\` updates remote-tracking refs safely *without* changing local branch; \`pull = fetch + merge\` (directly integrates).
• **(b) \`merge\` vs \`rebase\`:** \`merge\` preserves full branching history with a merge commit (**safe on shared branches**); \`rebase\` replays commits onto target tip for linear history (**rewrites SHAs — local branches only!**).
• **(c) \`reset\` vs \`revert\`:** \`reset\` moves \`HEAD\` backward (\`--soft\`: keeps staged; \`--mixed\`: unstages; \`--hard\`: discards everything!). \`revert <sha>\` appends an **inverse commit** — safe on pushed branches!

3. Bank-Grade CI/CD Pipeline:
1. **Commit & PR Gate:** Branch protection + mandatory peer review.
2. **Build & Unit Tests:** Fast automated tests + coverage gate.
3. **Security Scans (Shift-Left):** SAST, secret scan, SCA dependency check.
4. **Staging Deploy + Integration/DAST:** Automated regression & OWASP checks.
5. **Approval Gate:** Change Advisory Board sign-off (Continuous Delivery).
6. **Production Release:** **Blue-Green / Canary** rollout + automated health rollback!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Web Tech, CSS3, JS Internals, Event Loop, APIs & 4-Book IT Vault
  // =========================================================================
  {
    id: 'it-os-ch10-web-tech-js-apis-it-vault',
    title: 'Chapter 10: Web Tech, CSS3, JS Internals, Event Loop, APIs & 4-Book IT Master Vault',
    textbook: 'MDN Web Docs • ECMAScript Spec • W3C HTML5/CSS3/WCAG 2.2 • Fielding (REST) • Complete 4-Book IT & CSE Master Formula Vault (DSA + DBMS + Networks + OS/Arch/SE/Web)',
    basicsBn: 'IT & CSE চারটি বইয়ের শেষ ও সবচেয়ে ব্যবহারিক অধ্যায়ে স্বাগতম! আধুনিক ব্যাংকিং পোর্টাল, সরকারি ই-সার্ভিস ও ফিনটেক অ্যাপ — সবই চলে Web Stack-এর ওপর: গঠন দেয় Semantic HTML5 ও Accessibility, সৌন্দর্য ও লেআউট দেয় CSS3 Box Model, Flexbox/Grid ও Specificity, আর প্রাণ ও অ্যাসিঙ্ক্রোনাস শক্তি দেয় JavaScript (Hoisting/TDZ, Closures, Prototypes, `==` বনাম `===`, Promises/`async-await` এবং Single-Threaded Event Loop)। পাশাপাশি আমরা Browser Storage, JSON/XML, REST বনাম GraphQL বনাম WebSockets বনাম SSE এবং SPA বনাম SSR/CSR তুলনা শিখব। আর অধ্যায়ের শেষে থাকছে তোমার পুরো **৪টি IT & CSE বইয়ের (DSA + DBMS + Networks + OS/Arch/SE/Web)** একক **Master Formula Vault** ও **BB AP / Bank IT / BUET CSE Written ও Viva Blueprint** — পরীক্ষার আগের রাতে রিভিশনের জন্য একদম সোনার খনি!',
    sections: [
      {
        heading: 'HTML5 Semantic DOM, Web Accessibility (WCAG/ARIA) & CSS3 Box Model',
        body: 'Semantic HTML5 কেবল চোখে দেখার জন্য নয় — সার্চ ইঞ্জিন (SEO), স্ক্রিন রিডার ও কীবোর্ড নেভিগেশনের জন্য পেজের অর্থ বোঝায়। আর CSS3 Box Model প্রতিটি এলিমেন্টের আসল রেন্ডারকৃত প্রস্থ/উচ্চতা নির্ধারণ করে (Fig. WB10.1b)।',
        diagram: 'fig-web-dom-eventloop',
        bullets: [
          '**HTML5 Semantic Landmarks:** `<header>`, `<nav>`, `<main>` (প্রতি পেজে ১টি!), `<article>` (স্বাধীন কনটেন্ট), `<section>` (থিমেটিক গ্রুপ), `<aside>` (সাইডবার), `<footer>`, `<figure>`/`<figcaption>`। অপ্রয়োজনীয় `<div>`-soup এড়িয়ে এগুলো ব্যবহার করলে DOM পরিষ্কার ও accessible হয়।',
          '**Accessibility (a11y — WCAG 2.2 ও ARIA):** ৪টি নীতি (**POUR**: Perceivable, Operable, Understandable, Robust)। নিয়ম: প্রতিটি `<img>`-এ অর্থবহ `alt`, ফর্ম ইনপুটে `<label for="...">`, হেডিং ক্রম (`h1` → `h2` → `h3`), রঙের কনট্রাস্ট (`≥ 4.5:1`), কীবোর্ড ফোকাস ও `aria-label`/`role` কেবল যখন নেটিভ HTML যথেষ্ট নয়! (**Rule #1 of ARIA: Use native HTML first.**)',
          '**DOM (Document Object Model):** HTML পার্স করে ব্রাউজার একটি **Tree** বানায়; JavaScript (`document.querySelector`, `addEventListener`) দিয়ে ডায়নামিকভাবে DOM বদলানো যায়। **Event Bubbling** (ভেতর থেকে বাইরে, ডিফল্ট) বনাম **Event Capturing** (বাইরে থেকে ভেতরে) এবং **Event Delegation** (প্যারেন্টে ১টি লিসেনার)।',
          '**CSS3 Box Model (`content-box` বনাম `border-box`):** ডিফল্ট **`content-box`**: `Rendered Width = width + pad_L + pad_R + bdr_L + bdr_R` (এবং margin আলাদা বাইরে!)। আধুনিক মানক **`box-sizing: border-box`**: `width`-এর ভেতরেই padding ও border অন্তর্ভুক্ত থাকে — তাই লেআউট কখনোই ভেঙে যায় না!',
          '**Flexbox (1D) বনাম CSS Grid (2D):** **Flexbox** = একক অক্ষে (row *অথবা* column) অ্যালাইনমেন্ট (`justify-content`, `align-items`, `flex-grow`); **CSS Grid** = একই সাথে row *এবং* column (2D) পেজ লেআউট (`grid-template-columns: repeat(3, 1fr)`, `gap`)।',
          '**CSS Specificity Tuple `(a, b, c)`:** **`a`** = ID selector (`#nav`), **`b`** = Class (`.btn`), Attribute (`[type="text"]`), Pseudo-class (`:hover`), **`c`** = Element (`div`, `p`), Pseudo-element (`::before`)। Inline `style="..."` সবার ওপরে (`1,0,0,0`), আর `!important` পুরো ক্যাসকেড ওভাররাইড করে (সতর্কভাবে ব্যবহার করো!)। **ডান থেকে বামে নয় — বাম থেকে ডামে তুলনা হয় (`(1,0,0) > (0,12,5)`)!**'
        ]
      },
      {
        heading: 'JavaScript Internals I — Scope, Hoisting, TDZ, Closures, Prototypes & Equality',
        body: 'JavaScript-এর সূক্ষ্ম ইন্টারনাল আচরণগুলো BB AP, Bank IT ও BUET CSE MCQ এবং আউটপুট-ট্রেসিং প্রশ্নের সবচেয়ে বড় ফাঁদ! প্রতিটি নিয়ম Node.js-এ যাচাইকৃত।',
        bullets: [
          '**`var` বনাম `let` বনাম `const`:** `var` = **function-scoped**, redeclare করা যায়, **hoisted ও `undefined` দিয়ে initialized**। `let` ও `const` = **block-scoped (`{}`)**, redeclare নিষিদ্ধ, hoisted হলেও **TDZ (Temporal Dead Zone)**-এ থাকে — ডিক্লেয়ারেশনের আগে এক্সেস করলে **`ReferenceError`** দেয়! (`const`-এ reassignment নিষিদ্ধ, কিন্তু অবজেক্টের *property* mutate করা যায়!)।',
          '**Closures:** একটি ইনার ফাংশন যখন তার আউটার ফাংশন রিটার্ন করার পরও আউটার স্কোপের ভ্যারিয়েবল মনে রাখে, তাকে **Closure** বলে! ব্যবহার: প্রাইভেট স্টেট/ডেটা হাইডিং, memoization, currying, event handler। ক্লাসিক লুপ ফাঁদ: `for (var i=0; i<3; i++)` + `setTimeout` প্রিন্ট করে **`3, 3, 3`**, কিন্তু **`let`** ব্যবহারে প্রিন্ট করে **`0, 1, 2`**!',
          '**Prototypes & Inheritance:** JS ক্লাস-ভিত্তিক নয় বরং **Prototype-based** ভাষা (`class` কেবল syntactic sugar!)। প্রোপার্টি খোঁজা হয় **Prototype Chain** ধরে: `obj → Obj.prototype → Object.prototype → null`।',
          '**`==` (Abstract Equality) বনাম `===` (Strict Equality):** **`==`** তুলনার আগে **type coercion** করে (তাই `0 == "0"` → `true`, `0 == false` → `true`, `"" == false` → `true`, `null == undefined` → `true`, `[] == false` → `true`!)। **`===`** কোনো coercion করে না (type + value দুটোই মিলতে হবে — `0 === "0"` → `false`, `null === undefined` → `false`)। **সবসময় `===` ব্যবহার করো!**',
          '**Special JS Quirks (Exam Gold!):** `typeof null` → **`"object"`** (ঐতিহাসিক বাগ!), `typeof NaN` → **`"number"`**, `NaN == NaN` ও `NaN === NaN` উভয়ই **`false`** (চেক করতে `Number.isNaN()`!), `"5" - 3` → **`2`** (numeric), কিন্তু `"5" + 3` → **`"53"`** (string concat!)।',
          '**`this` Binding ও Arrow Functions:** সাধারণ ফাংশনে `this` নির্ধারিত হয় **call-site** দেখে (dot call, `call`/`apply`/`bind`, `new`); কিন্তু **Arrow Function (`=>`)**-এর নিজস্ব `this` নেই — এটি lexical parent স্কোপ থেকে `this` ধার করে!'
        ]
      },
      {
        heading: 'JavaScript Internals II — Promises, async/await & Single-Threaded Event Loop',
        body: 'JavaScript একক থ্রেডে (Single Call Stack) চলে কিন্তু ব্রাউজারের Web APIs/libuv ও **Event Loop**-এর মাধ্যমে কখনো ব্লক না করে হাজারো নেটওয়ার্ক I/O একসাথে চালায় (Fig. WB10.1a)।',
        bullets: [
          '**Promise-এর ৩টি অবস্থা:** **`Pending`** → **`Fulfilled`** (resolved with value) অথবা **`Rejected`** (reason error) — এক বার settled হলে আর বদলায় না! Combinators: `Promise.all` (একটা fail হলে সব fail), `Promise.allSettled` (সব ফলাফল), `Promise.race` (প্রথম settled), `Promise.any` (প্রথম fulfilled)।',
          '**`async` / `await`:** Promises-এর ওপর পরিষ্কার syntactic sugar। `async` ফাংশন সবসময় একটি **Promise** রিটার্ন করে; `await`-এর পরের কোডটি **Microtask Queue**-তে শিডিউল হয় — মূল থ্রেড কখনোই ফ্রিজ হয় না!',
          '**Event Loop অগ্রাধিকার ক্রম (GOLD RULE):** (1) প্রথমে পুরো **Synchronous Call Stack** খালি হবে; (2) এরপর **Microtask Queue** সম্পূর্ণ খালি না হওয়া পর্যন্ত চলবে (`Promise.then/catch/finally`, `await` continuation, `queueMicrotask`, Node `process.nextTick`); (3) তারপর **Macrotask (Callback) Queue** থেকে **মাত্র ১টি** টাস্ক চলবে (`setTimeout`, `setInterval`, DOM I/O, `setImmediate`) — তারপর আবার Microtask চেক!',
          '**Microtask Starvation ঝুঁকি:** একটি Microtask যদি অনন্তকাল নতুন Microtask কিউ করে যায়, তবে ব্রাউজার রেন্ডারিং ও `setTimeout` **কখনোই** চালানোর সুযোগ পাবে না!',
          '**Classic Async Order Trap:** `console.log(1); setTimeout(() => log(2), 0); Promise.resolve().then(() => log(3)); log(4);` ⇒ আউটপুট **`1, 4, 3, 2`** (০ ms হলেও `setTimeout` হলো Macrotask, তাই `Promise` আগে চলে!)।',
          '**Error Handling:** `async/await`-এ ত্রুটি ধরতে `try { ... } catch (err) { ... }` ব্যবহার করো; Promise chain-এ শেষে `.catch(...)` রাখো যাতে unhandled rejection না ঘটে।'
        ]
      },
      {
        heading: 'Browser Storage, Data Formats (JSON vs XML) & APIs (REST, GraphQL, WS, SSE)',
        body: 'ক্লায়েন্টে স্টেট ধরে রাখা এবং ক্লায়েন্ট ↔ সার্ভারের মধ্যে দ্রুত ডেটা বিনিময় আধুনিক ওয়েব ও ব্যাংকিং API আর্কিটেকচারের প্রাণকেন্দ্র।',
        bullets: [
          '**Browser Storage (Same-Origin Policy):** **`localStorage`** (~5–10 MB, স্থায়ী — ট্যাব বন্ধ করলেও থাকে, সার্ভারে অটো যায় না); **`sessionStorage`** (~5 MB, শুধু সেই ট্যাব/সেশন পর্যন্ত); **`Cookies`** (~4 KB, `Expires`/`Max-Age` থাকে, **প্রতিটি HTTP রিকোয়েস্টে অটো সার্ভারে যায়** — `HttpOnly` দিলে JS XSS থেকে রক্ষা পায়, `Secure` = শুধু HTTPS, `SameSite=Lax/Strict` = CSRF রোধ!)। (বড় বাইনারি/অফলাইন ডেটার জন্য **IndexedDB**।)',
          '**JSON বনাম XML:** **JSON** (হালকা, কম ব্যান্ডউইথ, JS-নেটিভ, REST API-এর মানক, কোনো comments বা schema-in-tag নেই); **XML** (ট্যাগ-ভারী, XSD স্কিমা, XPath/XSLT, namespaces, SOAP ও ব্যাংকিং ISO 20022-এ এখনো ব্যবহৃত)।',
          '**REST (Representational State Transfer):** Resource-ভিত্তিক (`/api/v1/accounts/42`), **Stateless**, HTTP verbs (`GET` idempotent/safe, `PUT` idempotent replace, `PATCH` partial, `DELETE` idempotent, `POST` create **non-idempotent**!), স্ট্যাটাস কোড (`200`, `201`, `204`, `301`, `400`, `401 Unauthenticated`, `403 Forbidden`, `404`, `429 Rate Limit`, `500`, `503`)।',
          '**GraphQL:** **একক endpoint** (`POST /graphql`); ক্লায়েন্ট ঠিক যা দরকার তাই চায় — REST-এর **Over-fetching** (অতিরিক্ত ডেটা) ও **Under-fetching** (একাধিক রাউন্ড-ট্রিপ) সমস্যার সমাধান! ট্রেড-অফ: HTTP ক্যাশিং ও query-depth DoS রক্ষা কঠিন।',
          '**WebSockets বনাম SSE (Server-Sent Events):** **WebSocket (`wss://`)** = **Full-duplex দ্বিমুখী** চিরস্থায়ী TCP সংযোগ (চ্যাট, ট্রেডিং টিকার, লাইভ গেম)। **SSE (`text/event-stream`)** = সাধারণ HTTP-এর ওপর **একমুখী (Server → Client)** স্ট্রিম, অটো-রিকানেক্ট বিল্ট-ইন (লাইভ নোটিফিকেশন, AI স্ট্রিমিং, পেমেন্ট স্ট্যাটাস)।',
          '**CORS (Cross-Origin Resource Sharing):** ভিন্ন origin (`scheme + host + port` আলাদা) থেকে fetch করতে ব্রাউজার সার্ভারের `Access-Control-Allow-Origin` হেডার যাচাই করে — এটি **সার্ভার-সাইড সিকিউরিটি নয়**, বরং ব্রাউজারের ব্যবহারকারী-সুরক্ষা নীতি!'
        ]
      },
      {
        heading: 'Rendering Architectures: CSR/SPA vs SSR vs SSG vs Hydration & Performance',
        body: 'ওয়েব পেজ কোথায় রেন্ডার হবে (ব্রাউজার বনাম সার্ভার বনাম বিল্ড টাইম) তা পেজের গতি, SEO এবং ব্যাংকিং পোর্টালের নিরাপত্তায় সরাসরি প্রভাব ফেলে।',
        bullets: [
          '**CSR / SPA (Client-Side Rendering / Single Page App):** সার্ভার খালি HTML + বড় JS বান্ডেল পাঠায়; ব্রাউজার ডেটা এনে DOM তৈরি করে (React/Vue/Angular)। সুবিধা: রিচ অ্যাপ-সদৃশ নেভিগেশন ও কম সার্ভার রেন্ডারিং; অসুবিধা: ধীর **First Contentful Paint (FCP)** এবং দুর্বল প্রাথমিক SEO।',
          '**SSR (Server-Side Rendering):** প্রতিটি রিকোয়েস্টে সার্ভার পূর্ণ HTML তৈরি করে পাঠায় (Next.js, Django, Spring Thymeleaf)। সুবিধা: দ্রুত প্রাথমিক প্রদর্শন ও **চমৎকার SEO**; এরপর **Hydration** চালিয়ে JS ইন্টারঅ্যাক্টিভিটি যুক্ত হয়। অসুবিধা: বেশি সার্ভার CPU ও TTFB।',
          '**SSG (Static Site Generation) & ISR:** বিল্ড সময়েই HTML তৈরি করে **CDN Edge**-এ রাখা হয় — সবচেয়ে দ্রুত (ms-স্তরে!) ও নিরাপদ (ডকুমেন্টেশন, ব্লগ, ব্যাংকিং প্রোডাক্ট পেজ)। **ISR** নির্দিষ্ট সময় পরপর পেজ ব্যাকগ্রাউন্ডে রিফ্রেশ করে।',
          '**Core Web Vitals (Google):** **`LCP`** (Largest Contentful Paint ≤ **2.5 s** — লোডিং), **`INP`** (Interaction to Next Paint ≤ **200 ms** — ইন্টারঅ্যাক্টিভিটি), **`CLS`** (Cumulative Layout Shift ≤ **0.1** — ভিজ্যুয়াল স্থিতিশীলতা)।',
          '**Browser Storage Security Rule:** কখনোই `localStorage`-এ দীর্ঘমেয়াদি সিক্রেট/পাসওয়ার্ড বা আন-প্রোটেক্টেড JWT রাখবে না (XSS হলে চুরি!) — সংবেদনশীল সেশন টোকেন রাখো **`HttpOnly + Secure + SameSite=Strict`** কুকিতে!',
          '**Script Loading (`defer` vs `async`):** সাধারণ `<script>` HTML পার্সিং থামিয়ে দেয়। **`async`** = প্যারালাল ডাউনলোড করে ডাউনলোড শেষেই রান (ক্রম অনিশ্চিত — Analytics); **`defer`** = প্যারালাল ডাউনলোড করে **HTML পার্সিং শেষে সঠিক ক্রমে** রান (অ্যাপ স্ক্রিপ্টের জন্য সেরা!)।'
        ]
      },
      {
        heading: 'Complete 4-Book IT & CSE Master Formula Vault & Govt IT Viva Blueprint',
        body: 'নিচে পুরো ৪টি বইয়ের (**DSA • DBMS • Networks • OS/Arch/SE/Web**) সর্বাধিক পরীক্ষিত সূত্রের সারাংশ ও **BB Assistant Programmer / Combined Bank Officer IT / BUET CSE / BIBM** লিখিত ও ভাইভা কৌশল একসাথে সংকলিত হলো।',
        bullets: [
          '**Book 1 (DSA & Complexity):** Master Theorem `T(n) = aT(n/b) + f(n)` (`n^(log_b a)` বনাম `f(n)`); Binary Tree max nodes `2^(h+1) − 1`, leaves = `n₂ + 1`; Array `Addr[i] = B + i·w`; BST/AVL/RB height `O(log n)`; Sorting: Merge/Heap `O(n log n)`, Quick avg `O(n log n)` worst `O(n²)`; Dijkstra `(V+E) log V` (no neg weights), BFS/DFS `O(V+E)`, DP knapsack `O(nW)`।',
          '**Book 2 (DBMS, SQL & Transactions):** B+-Tree order `p·P_b + (p−1)·K ≤ B`; Blocking factor `bfr = ⌊B / R⌋`; SQL order `FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`; Normalization `1NF → 2NF (no partial) → 3NF (no transitive) → BCNF (superkey left)`; Serializability = acyclic precedence graph; 2PL guarantees conflict-serializability (not deadlock-free!); CAP theorem (CP vs AP during partition)।',
          '**Book 3 (Networks, Security & Cloud):** Delays `d_tot = d_proc + d_queue + L/R + d/s`; Nyquist `2B log₂ M`, Shannon `B log₂(1 + SNR)`; CSMA/CD `L/R ≥ 2·d_prop`; CIDR usable hosts **`2^(32−p) − 2`**; TCP Utilization `U = W / (1 + 2a)`; RSA `n=pq, φ=(p−1)(q−1), ed ≡ 1 (mod φ)`; TLS 1.3 `1 RTT` (+PFS), Availability `A = MTBF/(MTBF+MTTR)`, Series `∏A_i`, Parallel `1 − ∏(1−A_i)`।',
          '**Book 4 (OS, Arch, SE & Web):** Amdahl `S = 1 / ((1−f) + f/N)`; CPU Time `IC × CPI × T_c`; AMAT `h·t_c + (1−h)·t_m`; Pipelining `k + n − 1` cycles; Virtual Mem EAT `(1−p)·t_m + p·t_pf`; Banker’s `Need = Max − Alloc`; McCabe `V(G) = E − N + 2 = P + 1`; COCOMO `E = a(KLOC)^b, D = cE^d`; FP `UFP × (0.65 + 0.01 ΣF_i)`; JS Event Loop: **Sync → ALL Microtasks → 1 Macrotask**।',
          '**Written Exam Time & Presentation Blueprint (100 Marks):** (1) **Always write Formula/Definition first** (partial marks নিশ্চিত!), (2) **Tiny ASCII/block diagram আঁকো** (OSI, 3-schema, UML, CFG, Pipeline, Event Loop), (3) **Units & Boxed Final Answer** দাও (`ms`, `PM`, `KLOC`, `Mbps`, `bits`), (4) **Bank Context জুড়ে দাও** (ACID ledger, BB ICT guidelines, TLS 1.3, Zero Trust, 3-2-1-1-0 backup)।',
          '**Viva Board High-Probability Questions (BB AP / Bank IT):** "Describe what happens when you type `https://bb.org.bd` in a browser" (DNS → TCP 3-way → TLS 1.3 → HTTP/2–3 → Render + Event Loop); "Difference between `POST` vs `PUT`, `401` vs `403`, `DELETE` vs `TRUNCATE` vs `DROP`, Process vs Thread, TCP vs UDP, `==` vs `===`, Monolith vs Microservices"; এবং বাস্তব ব্যাংকিং সাইবার নিরাপত্তার ১–২টি উদাহরণ প্রস্তুত রাখো!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: Browser Storage & Web Communication Protocols Matrix',
        headers: ['Technology', 'Capacity / Scope', 'Lifetime / Direction', 'Sent Auto w/ HTTP?', 'Best Use Case & Security'],
        rows: [
          ['localStorage', '~5–10 MB / origin', 'Persistent (manual clear)', 'No (JS only)', 'UI theme/prefs (no secrets!)'],
          ['sessionStorage', '~5 MB / origin+tab', 'Tab close wipes it', 'No (JS only)', 'Multi-step form wizard state'],
          ['Cookie (HttpOnly)', '~4 KB / domain', 'Expires / Max-Age', 'YES (every req!)', 'Secure session ID (CSRF: SameSite)'],
          ['IndexedDB', '100s MB (async)', 'Persistent', 'No (JS only)', 'Offline web app / PWA cache'],
          ['REST API', 'JSON over HTTP', 'Stateless Req → Resp', 'HTTP verbs + codes', 'CRUD banking APIs, caching'],
          ['GraphQL', 'JSON (1 endpoint)', 'Client-shaped Query', 'Usually POST /graphql', 'Fixes over/under-fetching'],
          ['WebSockets (wss)', 'Full-duplex TCP', 'Bidirectional persistent', 'WS upgrade (101)', 'Chat, live FX/stock ticker'],
          ['SSE', 'Text/event-stream', 'Unidirectional Srv → Cli', 'Long-lived HTTP GET', 'Live alerts, AI token stream'],
          ['gRPC (HTTP/2)', 'Binary Protobuf', 'Unary + streaming', 'Multiplexed HTTP/2', 'Fast internal microservices']
        ]
      },
      {
        title: 'Table 10.2: JavaScript `var` / `let` / `const`, Coercion & Equality Cheatsheet',
        headers: ['Expression / Feature', 'var / == Behavior', 'let / const / === Behavior', 'Actual JS Output', 'Exam Trap Note'],
        rows: [
          ['Scope', 'Function-scoped', 'Block-scoped ({ ... })', 'if/for leaks var!', 'Use let/const always'],
          ['Hoisting (pre-decl)', 'Initialized undefined', 'TDZ → ReferenceError', 'var→undef, let→Err', 'Both hoisted! TDZ blocks'],
          ['for-loop + setTimeout', 'Logs 3, 3, 3', 'Logs 0, 1, 2 (let)', '3,3,3 vs 0,1,2', 'Classic closure trap!'],
          ['0 vs "0"', '0 == "0" → true', '0 === "0" → false', 'true vs false', '== coerces string→num'],
          ['null vs undefined', 'null == undefined → true', 'null === undefined → false', 'true vs false', 'Special ECMAScript rule'],
          ['NaN vs NaN', 'NaN == NaN → false', 'NaN === NaN → false', 'false vs false', 'Use Number.isNaN(x)!'],
          ['typeof null / typeof NaN', 'Legacy quirk / IEEE-754', 'Use === null check', '"object" / "number"', 'Top MCQ favorite!'],
          ['"5" - 3 vs "5" + 3', 'Minus coerces number', 'Plus concatenates string', '2 vs "53"', 'Binary + favors string'],
          ['[] == false / true+true', 'ToPrimitive → 0 == 0', 'Strict [] === false → false', 'true / 2', 'Objects coerce via valueOf']
        ]
      },
      {
        title: 'Table 10.3: Complete 4-Book IT & CSE Master Formula Vault (Quick Night-Before Review)',
        headers: ['Book & Domain', 'Core Topic', 'High-Yield Formula / Complexity', 'Key Constant / Rule', 'Primary Exam Target'],
        rows: [
          ['Book 1: DSA', 'Master Theorem / Sort', 'T(n)=aT(n/b)+f(n); Merge O(n log n)', 'Quick worst O(n²); BFS O(V+E)', 'BUET CSE / BB AP'],
          ['Book 1: DSA', 'Trees & Addressing', 'Max nodes 2^(h+1)−1; Row-maj B+i·w', 'AVL height ≤ 1.44 log₂n', 'Combined Bank IT'],
          ['Book 2: DBMS', 'Storage & B+-Tree', 'bfr=⌊B/R⌋; p·P_b+(p−1)K ≤ B', '3NF vs BCNF; acyclic = serial', 'BB AP / BUET CSE'],
          ['Book 2: DBMS', 'SQL Exec & ACID', 'FROM→WHERE→GROUP→HAVING→SELECT', '2PL: serial, not deadlock-free', 'Bank IT Written'],
          ['Book 3: Networks', 'Shannon / Nyquist / CIDR', 'C=B log₂(1+SNR); Hosts=2^(32−p)−2', 'CSMA/CD L/R ≥ 2·d_prop', 'BTCL / BB AP'],
          ['Book 3: Security', 'RSA / TLS 1.3 / Avail', 'ed≡1(mod φ); A=MTBF/(MTBF+MTTR)', 'TLS 1.3 = 1 RTT + PFS', 'BB AP / BCC'],
          ['Book 4: Arch/OS', 'Amdahl / AMAT / Pipe', 'S=1/((1−f)+f/N); h·t_c+(1−h)·t_m', 'Pipe = k+n−1; Need=Max−Alloc', 'BUET CSE / BB AP'],
          ['Book 4: SE', 'McCabe / BVA / COCOMO', 'V(G)=E−N+2=P+1; E=a(KLOC)^b', 'BVA 4n+1; VAF 0.65–1.35', 'BB AP / Bank IT'],
          ['Book 4: Web', 'Box Model & Event Loop', 'content-box adds pad+bdr; (a,b,c)', 'Sync → Microtask → Macrotask', 'Bank IT / BIBM']
        ]
      }
    ],
    formulas: [
      {
        name: 'CSS Box Model — content-box Total Width (Default)',
        eq: 'W_rendered = W_content + pad_L + pad_R + bdr_L + bdr_R',
        note: 'Add margin_L + margin_R to get total horizontal layout footprint occupied in flow.'
      },
      {
        name: 'CSS Box Model — border-box Inner Content Width',
        eq: 'W_content = W_declared − (pad_L + pad_R + bdr_L + bdr_R)',
        note: 'With box-sizing: border-box, declared width equals visible border-edge width!'
      },
      {
        name: 'CSS Selector Specificity Comparison Tuple',
        eq: 'Spec = (a_ID, b_class/attr/pseudo-cls, c_elem/pseudo-elem)',
        note: 'Compare lexicographically left-to-right (inline style = (1,0,0,0) overrides all rules without !important).'
      },
      {
        name: 'JavaScript Event Loop Execution Order',
        eq: 'Call Stack (Sync) → ALL Microtasks (Promise/await) → 1 Macrotask (Timer/I/O)',
        note: 'Browser checks and drains the entire microtask queue again after EVERY single macrotask!'
      },
      {
        name: 'Core Web Vitals Passing Thresholds (75th Percentile)',
        eq: 'LCP ≤ 2.5 s,   INP ≤ 200 ms,   CLS ≤ 0.1',
        note: 'Loading speed (LCP), responsiveness (INP), and visual layout stability (CLS).'
      },
      {
        name: 'WCAG 2.2 Minimum Text Contrast Ratio',
        eq: 'CR = [[L₁ + 0.05|L₂ + 0.05]] ≥ 4.5:1 (normal),   ≥ 3:1 (large)',
        note: 'L₁ = relative luminance of lighter color, L₂ = darker color (range 1:1 to 21:1).'
      },
      {
        name: 'Master Vault — Amdahl’s Law & CPU Execution Time (Book 4)',
        eq: 'S = [[1|(1 − f) + f / N]],   T_CPU = IC × CPI × T_c = [[IC × CPI|f_clk]]',
        note: 'As N → ∞, maximum speedup is strictly capped by 1 / (1 − f) (serial bottleneck).'
      },
      {
        name: 'Master Vault — Effective Memory Access Time & Availability (Books 3 & 4)',
        eq: 'AMAT = t_hit + (1 − h) · t_miss,   A = [[MTBF|MTBF + MTTR]]',
        note: 'Applies cleanly to L1/L2 cache, TLB/page-fault EAT, and high-availability HA clusters.'
      },
      {
        name: 'Master Vault — Shannon Capacity & Usable CIDR Hosts (Book 3)',
        eq: 'C = B · log₂(1 + SNR),   Hosts = 2^(32 − p) − 2',
        note: 'Subtract network & broadcast IDs for /p IPv4 subnets (/31 RFC 3021 point-to-point exception).'
      },
      {
        name: 'Master Vault — Cyclomatic Complexity, COCOMO & FP (Book 4 SE)',
        eq: 'V(G) = E − N + 2 = P + 1,   E = a(KLOC)^b,   FP = UFP × (0.65 + 0.01 ΣF_i)',
        note: 'The 3 most frequently tested software engineering numerical formulas in Bangladesh Govt IT exams!'
      }
    ],
    workedExamples: [
      {
        title: 'CSS3 Box Model Widths: `content-box` vs `border-box` Comparison',
        problem: 'A card element has `width: 200px`, `padding: 20px` (all sides), `border: 5px solid` (all sides), and `margin: 15px` (all sides). Calculate the **inner content width**, **visible rendered box width** (up to border edge), and **total layout footprint** (including margins) for both (a) `content-box` and (b) `border-box`.',
        steps: `Given Data:
width = 200 px,  pad_L = pad_R = 20 px,  bdr_L = bdr_R = 5 px,  m_L = m_R = 15 px
pad_total = 40 px,  bdr_total = 10 px,  margin_total = 30 px

Part (a) — Default content-box:
Content width = ==200 px==
Visible rendered width = 200 + 40 + 10 = ==250 px==
Total horizontal layout footprint = 250 + 30 = ==280 px==

Part (b) — Modern border-box:
Visible rendered width = ==200 px== (includes padding + border!)
Inner content width = 200 − 40 − 10 = ==150 px==
Total horizontal layout footprint = 200 + 30 = ==230 px==`,
        shortcut: 'content-box-এ padding+border বাইরে যোগ হয় (বক্স ফুলে যায়); border-box-এ ভেতর থেকে বাদ যায় (বক্স স্থির 200px থাকে)!'
      },
      {
        title: 'CSS Specificity Tuple Calculation & Winning Rule Selection',
        problem: 'Three CSS rules target the same `<a id="pay" class="btn primary active" href="#">Pay</a>` element: (1) `#pay.btn:hover`, (2) `div ul li a.btn.primary.active`, and (3) `header nav#pay a.primary`. Compute each selector’s `(a, b, c)` specificity tuple and determine which color wins.',
        steps: `Rule (1): \`#pay.btn:hover\` (color: crimson)
• a (IDs): 1 (\`#pay\`)
• b (classes / attrs / pseudo-classes): 2 (\`.btn\`, \`:hover\`)
• c (elements / pseudo-elements): 0
⇒ Tuple = ==(1, 2, 0)==

Rule (2): \`div ul li a.btn.primary.active\` (color: navy)
• a (IDs): 0
• b (classes): 3 (\`.btn\`, \`.primary\`, \`.active\`)
• c (elements): 4 (\`div\`, \`ul\`, \`li\`, \`a\`)
⇒ Tuple = ==(0, 3, 4)==

Rule (3): \`header nav#pay a.primary\` (color: teal)
• a (IDs): 1 (\`#pay\`)
• b (classes): 1 (\`.primary\`)
• c (elements): 3 (\`header\`, \`nav\`, \`a\`)
⇒ Tuple = ==(1, 1, 3)==

Compare left-to-right: (1, 2, 0) > (1, 1, 3) > (0, 3, 4)
Answer: ==Rule (1) wins (crimson)== — even 10 classes can never beat 1 ID!`,
        shortcut: 'সবসময় `(ID, Class/Attr/:pseudo, Element/::pseudo)` বাম থেকে ডানে তুলনা করো — carry কখনোই হয় না (`(1,0,0) > (0,99,99)`)!'
      },
      {
        title: 'JavaScript Event Loop Output Trace (Nested Microtasks vs Macrotask)',
        problem: 'Predict the EXACT console output (verified in Node.js) of:\n`log("1"); setTimeout(() => log("2"), 0); Promise.resolve().then(() => { log("3"); Promise.resolve().then(() => log("4")); }).then(() => log("5")); log("6");`',
        steps: `Step 1 (Synchronous Call Stack Runs First):
• Executes \`log("1")\` → Output: **1**
• Registers \`setTimeout\` callback \`"2"\` in **Macrotask Queue**: [\`"2"\`]
• Queues outer Promise \`.then\` callback \`T1\` in **Microtask Queue**: [\`T1\`]
• Executes \`log("6")\` → Output: **6**

Step 2 (Drain ALL Microtasks Before Any Macrotask!):
• Dequeues \`T1\`: runs \`log("3")\` → Output: **3**
  - Queues inner Promise \`.then\` \`"4"\` into Microtask Queue: [\`"4"\`]
  - \`T1\` finishes returning \`undefined\`, which resolves outer chain & queues \`"5"\`: [\`"4"\`, \`"5"\`]
• Dequeues \`"4"\` → Output: **4**
• Dequeues \`"5"\` → Output: **5** (Microtask queue now EMPTY!)

Step 3 (Next Macrotask):
• Dequeues \`"2"\` from Macrotask Queue → Output: **2**

Final Answer: ==1 6 3 4 5 2==`,
        shortcut: 'নিয়ম: সব Sync → সব Microtask (FIFO, নতুন যুক্ত হওয়াগুলোসহ!) → তারপরই প্রথম Macrotask (`setTimeout`)!'
      },
      {
        title: '`async/await` + Promise + `setTimeout` Output Trace & `var` vs `let` Closure',
        problem: 'Trace the exact output of both snippets (Node.js verified):\n(a) `async function foo(){ log("A"); await Promise.resolve(); log("B"); } log("C"); foo(); setTimeout(()=>log("D"),0); Promise.resolve().then(()=>log("E")); log("F");`\n(b) `for(var i=0;i<3;i++) setTimeout(()=>log(i),0);` vs `for(let j=0;j<3;j++) setTimeout(()=>log(j),0);`',
        steps: `Part (a) — async/await Ordering:
• Sync: \`log("C")\` → **C**
• Calls \`foo()\`: body BEFORE \`await\` runs **synchronously!** \`log("A")\` → **A**
• \`await Promise.resolve()\` suspends \`foo\`, queues \`log("B")\` as Microtask #1: [\`"B"\`]
• \`setTimeout\` queues \`"D"\` as Macrotask: [\`"D"\`]
• \`Promise.resolve().then\` queues \`"E"\` as Microtask #2: [\`"B"\`, \`"E"\`]
• Sync: \`log("F")\` → **F**
• Drain Microtasks: **B**, then **E**
• Run Macrotask: **D**
Answer (a): ==C A F B E D==

Part (b) — Closure Loop Variable:
• \`var i\` shares ONE function-scoped binding; after loop ends \`i = 3\` ⇒ prints ==3, 3, 3==
• \`let j\` creates a NEW block-scoped binding per iteration ⇒ prints ==0, 1, 2==`,
        shortcut: '`await`-এর আগের লাইনগুলো synchronous! শুধু `await`-এর পরের লাইনগুলোই Microtask Queue-তে যায়!'
      },
      {
        title: 'Complete Cross-Book End-to-End Request Latency (Full Web + Network + DB + OS)',
        problem: 'When a user hits `https://bank.gov.bd/balance`, the request incurs: DNS cache hit (`0 ms`), TCP+TLS 1.3 handshake (`2 × RTT`, `RTT = 30 ms`), HTTP GET + response (`1 × RTT`), backend DB query hitting cache (`90%` hit @ `2 ms`, miss @ `32 ms`), and JSON parse + DOM paint (`10 ms`). Compute expected total Time-to-Render!',
        steps: `Step 1 (Network Transport — Book 3):
TCP (1 RTT) + TLS 1.3 (1 RTT) + HTTP GET/Resp (1 RTT) = 3 × 30 ms = ==90 ms==

Step 2 (Backend DB AMAT — Books 2 & 4):
AMAT_DB = 0.90 × 2 ms + 0.10 × 32 ms = 1.8 + 3.2 = ==5.0 ms==

Step 3 (Browser Parse & Paint — Book 4 Web):
Render time = ==10 ms==

Step 4 (Total End-to-End Expected Latency):
T_total = 90 + 5.0 + 10 = ==105 ms==
(LCP 0.105 s ≪ 2.5 s target — চমৎকার UX! TLS 1.2 হলে আরও +30 ms বেড়ে 135 ms হতো!)`,
        shortcut: 'ব্যাংকিং সিস্টেম ডিজাইন প্রশ্নে DNS + TCP/TLS + DB AMAT + Render আলাদা আলাদা যোগ করে দেখালে পূর্ণ নম্বর নিশ্চিত!'
      }
    ],
    setterTraps: [
      'CSS Box Model-এ ডিফল্ট box-sizing হলো content-box (width-এর বাইরে padding ও border যোগ হয়!) — border-box নয়!',
      'CSS Specificity কখনো দশমিকে carry হয় না! ১০টি বা ১০০টি class থাকলেও (0, 100, 0) একটি মাত্র ID (1, 0, 0)-এর কাছে হেরে যায়!',
      'JavaScript-এ `typeof null === "object"`, `typeof NaN === "number"`, এবং `NaN === NaN` হলো FALSE! চেক করতে `Number.isNaN(x)` ব্যবহার করো!',
      'setTimeout(fn, 0) কখনোই Promise.then()-এর আগে চলে না! Event Loop সবসময় Sync → সব Microtasks → ১টি Macrotask ক্রমে চলে!',
      'HTTP status 401 Unauthorized মানে আসলে "Unauthenticated" (লগইন করোনি / টোকেন নেই), আর 403 Forbidden মানে "Authorized নও" (পরিচয় আছে, পারমিশন নেই)!',
      'localStorage কখনোই প্রতিটি HTTP রিকোয়েস্টে সার্ভারে যায় না (Cookie যায়!), কিন্তু XSS অ্যাটাকের মাধ্যমে JS দিয়ে localStorage চুরি করা যায় — তাই HttpOnly Cookie নিরাপদ!'
    ],
    uncommonFramework: `BB AP / Bank IT / BUET CSE / BIBM — Chapter 10 & Final 4-Book Capstone Written Blueprint:
1. Full-Stack Request Trace: Trace URL entry end-to-end across all 4 books — DNS/CIDR/TCP/TLS 1.3 (Book 3) → REST/API Gateway/OAuth+PKCE (Books 3 & 4) → Microservice/SOLID/GoF + SQL Index/ACID (Books 2 & 4) → OS/Cache AMAT (Book 4) → CSR/SSR + DOM + Event Loop (Book 4).
2. Security Checkpoints: Explicitly cite XSS (HttpOnly/CSP), CSRF (SameSite), SQLi (prepared statements), CORS, TLS 1.3 PFS, and BB ICT compliance.
3. Exact Quantitative Proof: Show at least 1 exact calculation (Box Model, Specificity, Event Loop trace, Latency/AMAT, COCOMO, FP, or Availability).
4. Viva-Ready Crisp Distinctions: Keep clean 2-column contrasts ready (` + '`==` vs `===`' + `, ` + '`var` vs `let`/`const`' + `, ` + '`POST` vs `PUT`' + `, ` + '`401` vs `403`' + `, ` + '`SPA` vs `SSR`' + `, ` + '`REST` vs `GraphQL`' + `).`,
    mcqs: [
      {
        q: 'Which HTML5 element should wrap the unique dominant primary content of a web page for proper semantics and accessibility?',
        options: ['<div>', '<main>', '<aside>', '<span>'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'প্রতিটি পেজের প্রধান অনন্য কনটেন্টের জন্য **`<main>`** ল্যান্ডমার্ক ব্যবহৃত হয় (স্ক্রিন রিডার ও SEO-র জন্য অত্যন্ত গুরুত্বপূর্ণ)।'
      },
      {
        q: 'With default CSS box-sizing (content-box), what is the visible rendered width of a div with width: 200px, padding: 15px, border: 5px, and margin: 10px?',
        options: ['200px', '220px', '240px', '260px'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`content-box`-এ: `200 + 2(15) + 2(5) = 200 + 30 + 10 =` ==240px==! (মার্জিন `20px` বক্সের বাইরে থাকে।)'
      },
      {
        q: 'Which CSS selector has the HIGHEST specificity?',
        options: ['div ul li a.nav.active', '#header .nav', 'header nav a:hover', 'body main section p::first-line'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`#header .nav` এর Specificity **`(1, 1, 0)`**, যা যেকোনো ID-বিহীন সিলেক্টরকে (যেমন `(0, 2, 4)`) অনায়াসে হারায়!'
      },
      {
        q: 'Which layout module is specifically designed for TWO-dimensional (simultaneous rows AND columns) CSS layouts?',
        options: ['Flexbox', 'CSS Grid', 'float', 'inline-block'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==CSS Grid== হলো 2D লেআউট সিস্টেম (rows + columns একসাথে); Flexbox হলো 1D (row *অথবা* column)।'
      },
      {
        q: 'What happens if you access a `let` or `const` variable before its declaration line in the same block?',
        options: ['It returns undefined', 'It returns null', 'It throws a ReferenceError (Temporal Dead Zone)', 'It returns 0'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`let` ও `const` hoisted হলেও ডিক্লেয়ারেশনের আগে **Temporal Dead Zone (TDZ)**-এ থাকে — এক্সেস করলে ==`ReferenceError`== দেয়!'
      },
      {
        q: 'What is logged by: for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); } ?',
        options: ['0, 1, 2', '1, 2, 3', '3, 3, 3', 'undefined, undefined, undefined'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`var` হলো function-scoped — লুপ শেষে `i = 3` হয়ে যায়, তাই তিনটি কলব্যাকই ==`3, 3, 3`== প্রিন্ট করে! (`let` হলে `0, 1, 2`!)'
      },
      {
        q: 'Which of these JavaScript expressions evaluates to `true`?',
        options: ['0 === "0"', 'null === undefined', 'NaN === NaN', 'null == undefined'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'ECMAScript স্পেক অনুযায়ী **`null == undefined`** ==`true`==; বাকি তিনটি (`0 === "0"`, `null === undefined`, `NaN === NaN`) সবই `false`!'
      },
      {
        q: 'What does `typeof null` return in JavaScript?',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'JS-এর প্রথম সংস্করণের ঐতিহাসিক বাগের কারণে `typeof null` রিটার্ন করে ==`"object"`==!'
      },
      {
        q: 'What are the exact outputs of `"5" - 3` and `"5" + 3` in JavaScript respectively?',
        options: ['2 and 8', '"53" and 2', '2 and "53"', 'NaN and "53"'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`-` অপারেটর স্ট্রিংকে সংখ্যায় রূপান্তর করে (`"5" - 3 =` ==2==), আর `+` স্ট্রিং পেলে concat করে (`"5" + 3 =` =="53"==)!'
      },
      {
        q: 'What is the output of: console.log("1"); setTimeout(() => console.log("2"), 0); Promise.resolve().then(() => console.log("3")); console.log("4"); ?',
        options: ['1, 2, 3, 4', '1, 4, 2, 3', '1, 4, 3, 2', '3, 1, 4, 2'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Event Loop ক্রম: Sync (**1, 4**) → Microtask (**3** — Promise) → Macrotask (**2** — `setTimeout`) ⇒ ==`1, 4, 3, 2`==!'
      },
      {
        q: 'Inside an `async` function, where is the code immediately AFTER an `await` expression scheduled?',
        options: ['Macrotask queue', 'Microtask queue', 'New OS kernel thread', 'Local storage'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`await`-এর আগের অংশ চলে synchronously, আর পরের অংশটুকু ==Microtask Queue==-তে শিডিউল হয়!'
      },
      {
        q: 'Which browser storage mechanism is AUTOMATICALLY sent to the server with every matching HTTP request?',
        options: ['localStorage', 'sessionStorage', 'Cookies', 'IndexedDB'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'কেবল ==Cookies== (`Cookie:` হেডারে) প্রতিটি ম্যাচিং HTTP রিকোয়েস্টে স্বয়ংক্রিয়ভাবে সার্ভারে যায়; `localStorage`/`sessionStorage` যায় না!'
      },
      {
        q: 'Which cookie flag prevents client-side JavaScript (document.cookie) from reading a session cookie, mitigating XSS token theft?',
        options: ['SameSite', 'HttpOnly', 'Max-Age', 'Domain'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==`HttpOnly`== ফ্ল্যাগ JS থেকে কুকি পড়া বন্ধ করে XSS চুরি ঠেকায়; `SameSite` ঠেকায় CSRF, আর `Secure` বাধ্যতামূলক করে HTTPS!'
      },
      {
        q: 'Which HTTP status code specifically indicates "Authenticated, but NOT authorized to access this resource"?',
        options: ['400 Bad Request', '401 Unauthorized', '403 Forbidden', '404 Not Found'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**401** = পরিচয় যাচাই হয়নি (Unauthenticated); **403** = ==Forbidden== (পরিচয় আছে কিন্তু অনুমোদন/পারমিশন নেই)!'
      },
      {
        q: 'Which HTTP verb is NOT idempotent according to RFC 9110?',
        options: ['GET', 'PUT', 'POST', 'DELETE'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==`POST`== **non-idempotent** — একই `POST /transfer` দুইবার পাঠালে দুটি লেনদেন তৈরি হতে পারে! (`GET`, `PUT`, `DELETE` হলো idempotent।)'
      },
      {
        q: 'What primary REST limitation does GraphQL solve by letting clients request the exact fields they need from a single endpoint?',
        options: ['Lack of TLS encryption', 'Over-fetching and under-fetching', 'Browser cookie size limit', 'CSS box-model overflow'],
        ans: 1,
        tag: 'BCC',
        examTag: 'BCC',
        exp: '==GraphQL== একক endpoint থেকে কেবল প্রয়োজনীয় ফিল্ড এনে REST-এর **over-fetching ও under-fetching** সমস্যার সমাধান করে!'
      },
      {
        q: 'Which real-time web protocol provides FULL-DUPLEX (bidirectional) persistent communication over a single TCP connection?',
        options: ['REST polling', 'WebSockets (wss://)', 'Server-Sent Events (SSE)', 'Static HTML'],
        ans: 1,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '==WebSockets== পূর্ণ দ্বিমুখী (Client ↔ Server); SSE কেবল একমুখী (Server → Client HTTP stream)।'
      },
      {
        q: 'Which script attribute downloads JavaScript in parallel with HTML parsing and executes scripts IN ORDER only after HTML parsing finishes?',
        options: ['async', 'defer', 'nomodule', 'crossorigin'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==`defer`== HTML পার্সিং শেষে সঠিক ক্রমে রান করে (অ্যাপ স্ক্রিপ্টে সেরা); `async` ডাউনলোড শেষেই ক্রম না মেনে রান করে!'
      },
      {
        q: 'Which rendering strategy typically gives the BEST initial SEO and fastest Time-to-First-HTML for dynamic per-user pages?',
        options: ['Pure Client-Side Rendering (CSR / SPA)', 'Server-Side Rendering (SSR)', 'Empty HTML + 5 MB JS bundle', 'Disable JavaScript entirely'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==SSR== সার্ভারেই পূর্ণ HTML তৈরি করে পাঠায় — ফলে সার্চ ইঞ্জিন ও ব্যবহারকারী প্রথম পিক্সেল দ্রুত দেখতে পায়!'
      },
      {
        q: 'From the 4-Book Master Vault: A system spends 80% of runtime in parallelizable code (f = 0.8) on N = 4 cores. By Amdahl’s Law, what is the maximum speedup?',
        options: ['2.0×', '2.5×', '3.2×', '4.0×'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Amdahl’s Law: `S = 1 / ((1 − 0.8) + 0.8/4) = 1 / (0.2 + 0.2) = 1 / 0.4 =` ==2.5×==!'
      }
    ],
    written: [
      {
        q: 'Explain the JavaScript Single-Threaded Event Loop (Call Stack, Web APIs, Microtask Queue, Macrotask Queue). Trace the exact output of a combined `async/await` + `Promise` + `setTimeout` snippet and explain why `let` fixes the classic `for (var i = 0; i < 3; i++)` closure bug.',
        marks: '10 Marks • BUET CSE',
        diagram: 'fig-web-dom-eventloop',
        framework: '1) Single-threaded Event Loop model (Fig. WB10.1a) -> 2) Exact step-by-step trace -> 3) var vs let closure explanation.',
        modelAnswer: `1. JavaScript Event Loop Priority (Fig. WB10.1a):
• Single **Call Stack** runs all synchronous JS to completion.
• Async timers/network calls are offloaded to **Web APIs / libuv**.
• Exact drain order: **Sync Stack → ALL Microtasks (\`Promise.then\`, \`await\`, \`queueMicrotask\`) → 1 Macrotask (\`setTimeout\`, I/O)** → repeat!

2. Verified Trace (Node.js):
\`async function foo(){ log("A"); await Promise.resolve(); log("B"); }\`
\`log("C"); foo(); setTimeout(()=>log("D"),0); Promise.resolve().then(()=>log("E")); log("F");\`
• Sync runs: **C**, enters \`foo\` and runs **A** (stops at \`await\`, queues **B**), registers **D** (macro), queues **E** (micro), logs **F**.
• Microtasks drain: **B**, then **E**.
• Next Macrotask: **D**.
• Exact Output: ==\`C A F B E D\`==

3. \`var\` vs \`let\` Closure Fix:
• \`var\` is **function-scoped** — all 3 timeout callbacks close over the *same* \`i\`, which equals \`3\` when timers run ⇒ ==\`3, 3, 3\`==.
• \`let\` is **block-scoped** — JS creates a *fresh lexical binding* per loop iteration ⇒ ==\`0, 1, 2\`==!`
      },
      {
        q: 'Compare `localStorage`, `sessionStorage`, and `Cookies` (incl. `HttpOnly`, `Secure`, `SameSite`). Then contrast **REST vs GraphQL vs WebSockets vs Server-Sent Events (SSE)** for a modern digital banking dashboard.',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) Browser storage table (size, scope, auto-send, XSS/CSRF) -> 2) API comparison (REST, GraphQL, WS, SSE) -> 3) Banking choice per feature.',
        modelAnswer: `1. Browser Storage Comparison:
• **\`localStorage\` (~5–10 MB):** Persistent, JS-only, NOT auto-sent → UI theme/preferences (never store sensitive session tokens due to XSS!).
• **\`sessionStorage\` (~5 MB):** Tab-scoped, JS-only → temporary multi-step form drafts.
• **\`Cookies\` (~4 KB):** Sent automatically on every matching HTTP request → **ideal for session IDs** when hardened with **\`HttpOnly\`** (blocks JS XSS), **\`Secure\`** (HTTPS only), and **\`SameSite=Strict/Lax\`** (blocks CSRF)!

2. API & Real-Time Protocols for a Banking Dashboard:
• **REST:** Stateless CRUD (\`GET/POST/PUT/DELETE\`), HTTP caching, standard for **fund transfers, accounts, statements**.
• **GraphQL:** Single endpoint letting mobile apps fetch exact fields (solves **over/under-fetching** on slow networks).
• **WebSockets (\`wss://\`):** Full-duplex bidirectional persistent TCP → ideal for **live customer support chat or FX trading desks**.
• **SSE (\`text/event-stream\`):** Lightweight unidirectional server→client stream w/ auto-reconnect → ideal for **real-time transaction status & fraud alerts**!`
      },
      {
        q: 'Explain the CSS3 Box Model (`content-box` vs `border-box`), Specificity `(a, b, c)`, and CSR/SPA vs SSR vs SSG rendering strategies. Solve: a `300px` box has `padding: 16px`, `border: 4px`, `margin: 10px` — compute rendered width under both modes.',
        marks: '10 Marks • BB AP / BIBM',
        framework: '1) Box model formula + numerical solve -> 2) Specificity tuple rules -> 3) CSR/SPA vs SSR vs SSG trade-offs & Core Web Vitals.',
        modelAnswer: `1. CSS3 Box Model Solution (\`width = 300px, pad = 16px, bdr = 4px, margin = 10px\`):
• **\`content-box\` (default):**
  - Visible rendered width = \`300 + 2(16) + 2(4) =\` ==340 px== (layout w/ margin = \`360 px\`).
• **\`border-box\` (recommended):**
  - Visible rendered width = ==300 px== (inner content shrinks to \`300 − 32 − 8 =\` ==260 px==; layout w/ margin = \`320 px\`).

2. CSS Specificity Tuple \`(a, b, c)\`:
• \`a\` = ID count, \`b\` = class/attribute/pseudo-class, \`c\` = element/pseudo-element.
• Compared left-to-right (e.g., \`(1,0,0) > (0,15,4)\`). Inline \`style\` adds a leading 4th slot \`(1,0,0,0)\`.

3. Rendering Strategies & Core Web Vitals:
• **CSR / SPA:** Rich app-like UX, slow initial FCP & weaker SEO (auth dashboards).
• **SSR:** Server renders full HTML per request → fast FCP & **best SEO** (dynamic public portals).
• **SSG / ISR:** Pre-built static HTML on CDN → ultra-fast & secure (product info, docs).
• **Targets:** \`LCP ≤ 2.5 s\`, \`INP ≤ 200 ms\`, \`CLS ≤ 0.1\`.`
      },
      {
        q: '[FINAL 4-BOOK CAPSTONE] Trace end-to-end what happens when a customer submits a Tk 50,000 Fund Transfer on a Bangladesh bank web portal — integrating Book 1 (DSA), Book 2 (DBMS), Book 3 (Networks & Security), and Book 4 (OS, Arch, SE & Web Tech).',
        marks: '10 Marks • Master IT Capstone (BB AP / Bank IT / BUET CSE / BIBM)',
        framework: '1) Browser & Web (HTML/JS/Event Loop/CORS/Cookies) -> 2) Network & Security (DNS/TCP/TLS 1.3/WAF/OAuth2+PKCE) -> 3) Backend SE/Design/OS (Facade/Strategy/Threads/Cache) -> 4) DBMS & DR (ACID/2PL/WAL/B+-Tree/Replica/Audit).',
        modelAnswer: `1. **Web Client Layer (Book 4 Ch. 10):**
• Form validated via semantic HTML5; JS \`async/await\` submits non-blocking **\`POST /api/v1/transfers\`** (idempotency key prevents double-debit!) with \`HttpOnly + Secure + SameSite=Strict\` session cookie / Bearer token.
• Event Loop awaits Promise response without freezing the UI.

2. **Network & Cyber Security Layer (Book 3 Ch. 1–10):**
• **DNS** resolves IP → **TCP 3-way (1 RTT)** + **TLS 1.3 (1 RTT, ECDHE PFS, AES-256-GCM)** → **WAF / Rate Limiter / Zero Trust PEP** verifies **OAuth 2.0 + OIDC + MFA (TOTP/FIDO2)**.

3. **Backend Architecture, OS & DSA Layer (Books 1 & 4):**
• API Gateway routes to K8s Pod; **Facade Pattern** coordinates transfer while **Strategy + Factory** selects BEFTN/NPSB/RTGS rail.
• **O(log n)** B-Tree / **O(1)** Hash lookup checks fraud/limits; OS thread pool & cache minimize latency (AMAT); Kafka **Observer/Pub-Sub** asynchronously fires SMS/Email/AML alerts.

4. **DBMS, Consistency & Resilience Layer (Book 2 & Book 3 Ch. 10):**
• **ACID Transaction** under **Strict 2PL** locks sender/receiver rows in deterministic order (prevents **deadlocks**!), writes **WAL (ARIES)** before commit, updates **B+-Tree** indexes, replicates synchronously to **DR Hot Site** (**RPO ≈ 0**), and stores immutable audit logs per **Bangladesh Bank ICT Security Guidelines**!`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
