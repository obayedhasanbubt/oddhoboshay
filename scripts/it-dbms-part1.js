// IT & CSE Book 2 of 4: DBMS, SQL Queries, Normalization & Transactions
// Part 1 (Chapters 1–4 | BB Assistant Programmer, Combined Bank Officer IT, BIBM, BUET CSE Govt IT)
// Reference: Silberschatz, Korth & Sudarshan (Database System Concepts), Elmasri & Navathe (Fundamentals of Database Systems), Ramakrishnan & Gehrke (DBMS), C. J. Date

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: DBMS Architecture, Data Independence, Data Models & ER/EER Modeling
  // =========================================================================
  {
    id: 'it-dbms-ch1-arch-er-modeling',
    title: 'Chapter 1: DBMS Architecture, 3-Schema Independence, Data Models & ER/EER Modeling',
    textbook: 'Korth & Sudarshan (Database System Concepts) • Elmasri & Navathe • BB AP, Combined Bank IT, BIBM & BUET CSE Govt IT',
    basicsBn: 'বাংলাদেশ ব্যাংক Assistant Programmer (AP), Combined Bank Officer (IT), BIBM এবং BUET CSE সরকারি IT পরীক্ষার DBMS অংশের ভিত্তি শুরু হয় ANSI-SPARC 3-Schema Architecture, Logical ও Physical Data Independence, এবং ER/EER Modeling থেকে Relational Table রূপান্তর নিয়ম দিয়ে। ফাইল সিস্টেমের Redundancy, Inconsistency, Isolation এবং Atomicity সমস্যাগুলো কীভাবে DBMS সমাধান করে, তা লিখিত পরীক্ষায় বারবার আসে। পরীক্ষায় সবচেয়ে বেশি নম্বর মেলে Entity-Relationship ডায়াগ্রামের Strong/Weak Entity, Cardinality Ratio, Total/Partial Participation, ISA Specialization এবং ER-to-Relational Mapping-এ ন্যূনতম টেবিল সংখ্যা নির্ণয়ের অঙ্কগুলো থেকে। এই অধ্যায়ে বাংলা ও ইংরেজি হাইব্রিড ব্যাখ্যাসহ ৬টি কোর সেকশন, ৩টি রেফারেন্স টেবিল, ১০টি সূত্র/ম্যাপিং বিধি, ৫টি সমাধানকৃত উদাহরণ, ২০টি যাচাইকৃত MCQ এবং ৪টি লিখিত প্রশ্ন সাজানো হয়েছে।',
    sections: [
      {
        heading: 'File Processing System vs DBMS & Core Advantages',
        body: 'ঐতিহ্যবাহী File Processing System-এ প্রতিটি অ্যাপ্লিকেশন আলাদা আলাদা ডেটা ফাইল তৈরি ও পরিচালনা করে, ফলে একই তথ্য একাধিক ফাইলে জমে মারাত্মক অসামঞ্জস্য তৈরি হয়। DBMS (Database Management System) কেন্দ্রীয়ভাবে ডেটা সংরক্ষণ, নিরাপত্তা, কনকারেন্সি ও রিকভারি নিয়ন্ত্রণ করে।',
        bullets: [
          'Data Redundancy & Inconsistency: ফাইল সিস্টেমে গ্রাহকের ঠিকানা সেভিংস ও লোন উভয় ফাইলে থাকলে একটিতে আপডেট করলে অন্যটিতে পুরনো তথ্য থেকে যায় (**Update Anomaly / Inconsistency**); DBMS normalization ও foreign key দ্বারা তা কমায়।',
          'Data Isolation & Difficulty in Accessing Data: ফাইলগুলো ভিন্ন ফরম্যাটে (CSV, binary, fixed-width) ছড়ানো থাকে বলে নতুন রিপোর্ট আনতে প্রতিবার আলাদা প্রোগ্রাম লিখতে হয়; DBMS-এ একটি ঘোষণামূলক ভাষা (**SQL**) দিয়েই যেকোনো কুয়েরি করা যায়।',
          'Atomicity Problem (All-or-Nothing): ব্যাংক ট্রান্সফারে ডেবিট সফল কিন্তু ক্রেডিট ব্যর্থ হলে ফাইল সিস্টেমে টাকা হারিয়ে যায়; DBMS-এর **Transaction Manager** নিশ্চিত করে লেনদেন সম্পূর্ণ হবে নতুবা পুরোপুরি Rollback হবে।',
          'Integrity Constraints: ফাইল সিস্টেমে ব্যালেন্স ঋণাত্মক না হওয়ার মতো নিয়ম প্রোগ্রাম কোডে লুকানো থাকে; DBMS সরাসরি স্কীমায় `CHECK`, `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE` প্রয়োগ করে।',
          'Concurrent Access Anomalies: একাধিক ব্যাংক টেলার একই অ্যাকাউন্টে একসাথে টাকা তুললে Lost Update ঘটে; DBMS-এর **Concurrency Control (Locking/MVCC)** ও Isolation লেভেল তা প্রতিরোধ করে।',
          'Security & Access Control: ফাইল সিস্টেমে সব ডেটার ওপর সূক্ষ্ম ভিউ-ভিত্তিক অনুমতি দেওয়া কঠিন; DBMS রোল, ভিউ (`VIEW`) ও `GRANT`/`REVOKE` দ্বারা column/row স্তরের নিরাপত্তা নিশ্চিত করে।'
        ]
      },
      {
        heading: 'ANSI-SPARC 3-Schema Architecture & Logical vs Physical Data Independence',
        body: 'ডাটাবেস সিস্টেমের বিমূর্ততা (abstraction) ও নমনীয়তা বজায় রাখতে ANSI-SPARC স্থাপত্যে ডাটাবেসকে ৩টি স্তরে ভাগ করা হয়। প্রতিটি স্তরের পরিবর্তন যেন ওপরের স্তরকে প্রভাবিত না করে — এই ক্ষমতাকেই Data Independence বলে।',
        diagram: 'fig-db-3schema-arch',
        bullets: [
          'External Level (View Level — একাধিক স্কীমা): শেষ ব্যবহারকারী বা অ্যাপ্লিকেশন প্রোগ্রামের জন্য কাস্টমাইজড ভিউ। যেমন ব্যাংক গ্রাহক কেবল নিজের অ্যাকাউন্ট ব্যালেন্স দেখে, কিন্তু অন্য গ্রাহকের বা ব্যাংকের অভ্যন্তরীণ অডিট টেবিল দেখে না।',
          'Conceptual Level (Logical Level — ঠিক ১টি স্কীমা): সমগ্র ডাটাবেসের সামগ্রিক যৌক্তিক কাঠামো — সব Entity, Attribute, Relationship, Data Type ও Integrity Constraint এখানে বর্ণিত থাকে; ফিজিক্যাল স্টোরেজ ডিটেইল লুকানো থাকে।',
          'Internal Level (Physical Level — ঠিক ১টি স্কীমা): ডিস্কে ডেটা আসলে কীভাবে বাইট, পেজ, ব্লক, ফাইল অর্গানাইজেশন (Heap/Sorted/Hash), কম্প্রেশন, এনক্রিপশন ও B+ Tree ইনডেক্স হিসেবে সংরক্ষিত তা নির্ধারণ করে।',
          'Physical Data Independence: Internal (Physical) স্কীমা পরিবর্তন করলেও (যেমন নতুন B+ Tree ইনডেক্স যোগ, RAID/SSD স্থানান্তর, হ্যাশিং থেকে সর্টেড ফাইলে যাওয়া) Conceptual বা External স্কীমা পরিবর্তন করতে **হয় না**! এটি অর্জন করা তুলনামূলক **সহজ**।',
          'Logical Data Independence: Conceptual (Logical) স্কীমা পরিবর্তন করলেও (যেমন টেবিলে নতুন কলাম যোগ, টেবিল বিভাজন/মার্জ) বিদ্যমান External View ও অ্যাপ্লিকেশন কোড পরিবর্তন করতে **হয় না**! এটি অর্জন করা **কঠিন** (কারণ অ্যাপ্লিকেশনগুলো লজিক্যাল কাঠামোর ওপর সরাসরি নির্ভরশীল)।',
          'Database Schema vs Instance (State): **Schema** হলো ডাটাবেসের কাঠামো/নকশা (Intension — কদাচিৎ পরিবর্তিত হয়); **Instance** হলো একটি নির্দিষ্ট মুহূর্তে ডাটাবেসে সঞ্চিত প্রকৃত ডেটার স্ন্যাপশট (Extension — প্রতিটি `INSERT`/`UPDATE`/`DELETE`-এ পরিবর্তিত হয়)।'
        ]
      },
      {
        heading: 'Database Architecture, Data Dictionary & Data Models Taxonomy',
        body: 'ডাটাবেস সিস্টেমকে ক্লায়েন্ট-সার্ভার টায়ার অনুযায়ী (1-Tier, 2-Tier, 3-Tier) এবং ডেটা উপস্থাপনার মডেল অনুযায়ী (Hierarchical, Network, Relational, Object-Oriented, NoSQL) শ্রেণিবদ্ধ করা হয়।',
        bullets: [
          'System Catalog (Data Dictionary): ডাটাবেসের **Metadata** (ডেটা সম্পর্কে ডেটা) সংরক্ষণ করে — টেবিলের নাম, কলাম টাইপ, কনস্ট্রেইন্ট, ইনডেক্স, ভিউ ও ব্যবহারকারীর অধিকার। কুয়েরি কম্পাইলার এটি যাচাই করে।',
          'DBMS Core Components: Query Processor (DDL Interpreter, DML Compiler, Query Optimizer), Storage Manager (Buffer Manager, File Manager, Authorization/Integrity Manager), এবং Transaction Manager (Concurrency Control + Recovery Manager)।',
          'Hierarchical Model (IMS): ট্রি-ভিত্তিক (Parent-Child) **1:N** কাঠামো; প্রতিটি চাইল্ডের ঠিক ১টি প্যারেন্ট থাকে। ফলে **M:N** সম্পর্ক সরাসরি দেখানো যায় না (পুনরাবৃত্তি বা ভার্চুয়াল পয়েন্টার লাগে)।',
          'Network Model (CODASYL): ডাইরেক্টেড গ্রাফ-ভিত্তিক; একটি রেকর্ড একাধিক প্যারেন্ট (owner) রাখতে পারে, তাই **M:N** সম্পর্ক সহজ। তবে প্রোগ্রামিং জটিল ও পয়েন্টার-নির্ভর।',
          'Relational Model (E. F. Codd, 1970): ডেটা ২ডি টেবিল (**Relation**), সারি (**Tuple**) ও কলাম (**Attribute**) আকারে থাকে। শক্তিশালী গাণিতিক ভিত্তি (Set Theory + Predicate Logic) ও Data Independence দেয়।',
          '3-Tier Web Architecture & NoSQL: আধুনিক ব্যাংকিংয়ে Client (UI) → Application Server (Business Logic) → Database Server (3-Tier) ব্যবহৃত হয়। অসংগঠিত বা বৃহৎ স্কেলের জন্য NoSQL (Key-Value: Redis, Document: MongoDB, Column-Family: Cassandra, Graph: Neo4j) ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'ER Modeling Foundations: Entities, Attributes & Notations (Chen vs Crow’s Foot)',
        body: 'Conceptual ডাটাবেস ডিজাইনের সবচেয়ে জনপ্রিয় ভিজ্যুয়াল মডেল হলো Entity-Relationship (ER) মডেল (Peter Chen, 1976)। পরীক্ষায় প্রতিটি চিহ্নের অর্থ ও Attribute-এর ধরন থেকে সরাসরি MCQ ও ড্রয়িং প্রশ্ন আসে।',
        diagram: 'fig-db-er-notation',
        bullets: [
          'Strong Entity Set (একক আয়তক্ষেত্র): যার নিজস্ব **Primary Key** আছে এবং অন্য কোনো এনটিটির ওপর অস্তিত্বের জন্য নির্ভরশীল নয় (যেমন `Customer`, `Account`, `Employee`)।',
          'Weak Entity Set (দ্বৈত আয়তক্ষেত্র): যার নিজস্ব সম্পূর্ণ Primary Key নেই; এটি একটি **Owner (Identifying) Entity**-এর ওপর অস্তিত্বের জন্য নির্ভরশীল। এর Partial Key (**Discriminator**) ড্যাশড আন্ডারলাইন দিয়ে চিহ্নিত হয়, এবং Identifying Relationship থাকে **দ্বৈত রম্বসে** (যেমন `Dependent` relies on `Employee`)।',
          'Key Attribute (আন্ডারলাইন) ও Simple/Composite Attribute: প্রতিটি এনটিটিকে অনন্যভাবে চিহ্নিত করে Key Attribute। অবিভাজ্য মান হলো **Simple/Atomic** (`Salary`), আর বিভাজ্য মান হলো **Composite** (`Name` → `First`, `Middle`, `Last` বা `Address`) — ER-এ এগুলো parent ওভালের সাথে যুক্ত চাইল্ড ওভালে থাকে।',
          'Single-Valued vs Multivalued Attribute (দ্বৈত ওভাল): একজন ব্যক্তির ঠিক ১টি জন্মতারিখ থাকে (**Single-Valued**), কিন্তু একাধিক ফোন নম্বর বা ডিগ্রি থাকতে পারে (**Multivalued**, ডাবল ওভাল)। ম্যাপিংয়ের সময় প্রতিটি Multivalued Attribute-এর জন্য **আলাদা টেবিল** বানাতে হয়!',
          'Derived Attribute (ড্যাশড ওভাল): অন্য সংরক্ষিত অ্যাট্রিবিউট থেকে গণনা করে পাওয়া যায় (যেমন `DOB` থেকে `Age`, বা `Loan_Items` থেকে `Total_Balance`)। সাধারণত এটি টেবিলে কলাম হিসেবে সংরক্ষণ করা হয় না।',
          'Degree of Relationship: কতটি Entity Set একটি রিলেশনশিপে যুক্ত — **Unary/Recursive** (ডিগ্রি 1, যেমন `Employee supervises Employee`), **Binary** (ডিগ্রি 2, সবচেয়ে সাধারণ), এবং **Ternary** (ডিগ্রি 3, যেমন `Supplier–Part–Project`)। Relationship-এর নিজস্ব **Descriptive Attribute**-ও থাকতে পারে (যেমন `Works_On`-এ `Hours`)।'
        ]
      },
      {
        heading: 'Mapping Cardinalities, Participation Constraints & EER Concepts (ISA, Aggregation)',
        body: 'রিলেশনশিপ কতভাবে এনটিটিগুলোকে যুক্ত করতে পারে তা Cardinality ও Participation নির্ধারণ করে। Enhanced ER (EER) মডেলে OOP-ধাঁচের Specialization, Generalization এবং Aggregation যোগ করা হয়।',
        bullets: [
          'Mapping Cardinalities: **1:1** (`Department`–`Manager`), **1:N** (`Department`–`Employee`), **N:1** (`Employee`–`Department`), এবং **M:N** (`Student`–`Course`)। চেন নোটেশনে **অ্যারো (`→`)** মানে `at most one` (1-side) এবং **সাধারণ লাইন (`—`)** মানে `many` (N-side)।',
          'Total vs Partial Participation: **Total Participation (Double Line `═`)** মানে ওই এনটিটি সেটের **প্রতিটি** ইনস্ট্যান্সকে অবশ্যই রিলেশনশিপে অংশ নিতে হবে (min cardinality ≥ 1, যেমন প্রতিটি `Loan` অবশ্যই কোনো `Customer`-এর সাথে যুক্ত)। **Partial Participation (Single Line `—`)** মানে কিছু ইনস্ট্যান্স অংশ নাও নিতে পারে (min cardinality = 0)।',
          'Structural `(min, max)` Notation (Elmasri & Navathe): এনটিটি পাশে লেখা `(min, max)` বলে দেয় প্রতিটি ইনস্ট্যান্স কমপক্ষে `min` ও সর্বোচ্চ `max` বার অংশ নেবে। `(1, 1)` = total & 1-side; `(0, 1)` = partial & 1-side; `(1, N)` = total & many; `(0, N)` = partial & many।',
          'Specialization (Top-Down) vs Generalization (Bottom-Up): **Specialization** হলো একটি সুপারক্লাস (`Account`) থেকে সাবক্লাস (`Savings_Account`, `Checking_Account`) তৈরি। **Generalization** হলো একাধিক সাবক্লাস (`Car`, `Truck`) থেকে সাধারণ বৈশিষ্ট্য নিয়ে সুপারক্লাস (`Vehicle`) তৈরি। সাবক্লাস সুপারক্লাসের সব attribute ও key **inherit** করে।',
          'ISA Constraints (Disjointness & Completeness): **Disjoint (`d`)** মানে একটি এনটিটি সর্বোচ্চ ১টি সাবক্লাসে থাকতে পারে; **Overlapping (`o`)** মানে একাধিক সাবক্লাসে থাকতে পারে। **Total** (double line) মানে সুপারক্লাসের প্রতিটি সদস্য কোনো না কোনো সাবক্লাসে থাকবেই; **Partial** (single line) মানে নাও থাকতে পারে।',
          'Aggregation: সাধারণ ER মডেলে একটি Relationship-এর ওপর আরেকটি Relationship আঁকা যায় না! **Aggregation** পুরো `(Entity–Relationship–Entity)` অংশটিকে একটি উচ্চতর বিমূর্ত এনটিটি হিসেবে বক্সে ঘিরে তার ওপর নতুন রিলেশনশিপ তৈরি করতে দেয় (যেমন `Employee–Works_On–Project` এর ওপর `Manages` বা `Monitors`)।'
        ]
      },
      {
        heading: 'Complete ER-to-Relational Table Mapping Rules (Minimum Tables Formulas)',
        body: 'ব্যাংক ও BUET CSE পরীক্ষায় সবচেয়ে নিয়মিত অঙ্ক হলো একটি ER ডায়াগ্রাম দিয়ে জিজ্ঞেস করা — **ন্যূনতম কতটি টেবিল (minimum number of relations) লাগবে?** নিচের ৭টি প্রমিত নিয়ম মুখস্থ রাখলে কোনো ম্যাপিং প্রশ্ন কখনো ভুল হবে না।',
        bullets: [
          'Rule 1 (Strong Entity Set): প্রতিটি Strong Entity-র জন্য ১টি টেবিল; Composite অ্যাট্রিবিউটকে ফ্ল্যাট করে কেবল leaf (simple) কলামগুলো রাখবে; Derived অ্যাট্রিবিউট বাদ যাবে।',
          'Rule 2 (Weak Entity Set): প্রতিটি Weak Entity `W`-এর জন্য ১টি টেবিল; এতে `W`-এর অ্যাট্রিবিউট + Owner Entity `E`-এর **Primary Key** (Foreign Key হিসেবে) যোগ হবে। `W`-এর PK = `(PK(E), Partial_Key(W))`। Identifying Relationship আলাদা টেবিল **লাগে না**!',
          'Rule 3 (Binary 1:1 Relationship): দুই পক্ষের **যেকোনো একটি Total Participation** হলে সেই Total-পক্ষের টেবিলে অন্য পক্ষের PK-কে FK হিসেবে মার্জ করো → মোট **2 টেবিল**। উভয় পক্ষ **Total** হলে একীভূত করে **1 টেবিল**-ও সম্ভব! উভয় পক্ষ **Partial** হলে NULL এড়াতে আলাদা রিলেশনশিপ টেবিল → **3 টেবিল** (NULL অনুমোদিত হলে ন্যূনতম **2 টেবিল**)।',
          'Rule 4 (Binary 1:N / N:1 Relationship): রিলেশনশিপটি সর্বদা **N-side (many side)** টেবিলে মার্জ করো (1-side-এর PK-কে FK হিসেবে এবং রিলেশনশিপের descriptive attribute যোগ করো) → মোট **2 টেবিল**! (সতর্কতা: 1-side-এ মার্জ করলে মাল্টিভ্যালুড/রিডানড্যান্সি তৈরি হবে!) তবে যদি N-side-এ Partial participation থাকে ও অনেক NULL এড়াতে চাও, তবে বিকল্পভাবে 3য় টেবিল বানানো হয়।',
          'Rule 5 (Binary M:N & Ternary Relationship): কখনো মার্জ করা যায় না! সর্বদা **নতুন একটি জংশন/অ্যাসোসিয়েটিভ টেবিল** বানাতে হবে → Binary M:N-এ মোট **3 টেবিল**। নতুন টেবিলের PK = `(PK(E1), PK(E2))` (Composite Key) + রিলেশনশিপের নিজস্ব attribute।',
          'Rule 6 (Multivalued Attribute & ISA Mapping): প্রতিটি **Multivalued Attribute** `M`-এর জন্য অতিরিক্ত **+1 টেবিল** `(PK(E), M)` (উভয়ই মিলে PK)। **ISA Specialization**: (ক) Superclass + Subclass টেবিল (সব ক্ষেত্রে কাজ করে — `1 + k` টেবিল), (খ) কেবল Subclass টেবিল (কেবল Total + Disjoint হলে — `k` টেবিল, কোনো NULL নেই), (গ) একক বড় টেবিল + `type` ফ্ল্যাগ (NULL তৈরি হয় — `1` টেবিল)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: ANSI-SPARC 3-Schema Architecture — Levels, Responsibilities & Data Independence',
        headers: ['Schema Level', 'Also Known As', 'Count per DB', 'What It Describes', 'Primary Users', 'Change Example / Independence'],
        rows: [
          ['External Level', 'View / Sub-schema', 'Multiple (0..n)', 'Tailored user views, hidden cols', 'End users, Apps, Devs', 'Adds custom view without changing DB'],
          ['Conceptual Level', 'Logical Schema', 'Exactly 1', 'All tables, types, keys, constraints', 'DBA, System Architect', 'Logical DI shields External views'],
          ['Internal Level', 'Physical Schema', 'Exactly 1', 'Files, blocks, B+ tree, hashing', 'DBA, Storage Engine', 'Physical DI shields Conceptual level'],
          ['Ext ↔ Concept Map', 'View Mapping', 'Per external view', 'Maps view cols to logical tables', 'Query Parser / Engine', 'Harder to maintain on schema split'],
          ['Concept ↔ Int Map', 'Logical-Phys Map', '1 global mapping', 'Maps tables to disk pages/indexes', 'Storage Manager', 'Easier to change index / RAID'],
          ['Metadata Catalog', 'Data Dictionary', '1 system catalog', 'Schema definitions & privileges', 'DBMS Internals, DBA', 'Updated on every DDL statement'],
          ['Schema (Intension)', 'DB Design / Blueprint', 'Static structure', 'Structure & constraints definition', 'Architect / DBA', 'Changes rarely (DDL migrations)'],
          ['Instance (Extension)', 'DB State / Snapshot', 'Changes per tx', 'Actual rows stored at time t', 'Applications & Users', 'Changes on every INSERT/UPDATE']
        ]
      },
      {
        title: 'Table 1.2: ER & EER Diagram Notations, Symbols & Relational Mapping Summary',
        headers: ['ER / EER Construct', 'Chen Notation Symbol', 'Key / Constraint Meaning', 'Min New Table?', 'Primary Key Rule', 'Classic Bank Example'],
        rows: [
          ['Strong Entity', 'Single rectangle', 'Independent existence with PK', '1 table', 'Own Key Attribute', 'Customer, Account, Branch'],
          ['Weak Entity', 'Double rectangle', 'Depends on Owner entity', '1 table', 'PK(Owner) + Partial Key', 'Loan_Payment, Dependent'],
          ['Identifying Rel.', 'Double diamond', 'Connects Weak to Owner entity', '0 (merged in Weak)', 'No separate table', 'Account–Has–Transaction'],
          ['Key Attribute', 'Underlined oval', 'Uniquely identifies entity', '0 (column)', 'PRIMARY KEY constraint', 'Account_No, Emp_ID'],
          ['Partial Key', 'Dashed-underline oval', 'Unique only within same Owner', '0 (column in Weak)', 'Part of Composite PK', 'Payment_No, Dependent_Name'],
          ['Composite Attr.', 'Tree of ovals', 'Divisible into sub-attributes', '0 (leaf cols only)', 'Flatten leaves as cols', 'Name (First, Mid, Last)'],
          ['Multivalued Attr.', 'Double oval', 'Multiple values per entity', '+1 separate table', 'PK(Entity) + Attr value', 'Customer Phone_Numbers'],
          ['Derived Attr.', 'Dashed oval', 'Computed from stored values', '0 (not stored)', 'Compute via query/view', 'Age from DOB, Balance'],
          ['Total Participation', 'Double line', 'Every instance must participate', '0 (enforces NOT NULL)', 'FK NOT NULL (+ triggers)', 'Loan must have Customer'],
          ['ISA Specialization', 'Triangle (ISA)', 'Subtype inherits supertype', '1, k, or 1+k tables', 'Shared PK = Superclass PK', 'Account → Savings / Current']
        ]
      },
      {
        title: 'Table 1.3: ER-to-Relational Minimum Table Rules for Binary, Unary & Ternary Relationships',
        headers: ['Relationship Pattern', 'Participation', 'Merge Direction', 'Min Tables (No NULL)', 'Min Tables (NULL OK)', 'Resulting Relationship Table PK'],
        rows: [
          ['Binary 1:1', 'Both Partial', 'Separate table R', '3 tables', '2 tables', 'PK(E1) or PK(E2) (either unique)'],
          ['Binary 1:1', 'One Side Total', 'Merge into Total side', '2 tables', '2 tables', 'Merged; FK NOT NULL + UNIQUE'],
          ['Binary 1:1', 'Both Total', 'Combine E1 + E2 + R', '1 table', '1 table', 'PK(E1) (or PK(E2) as Alt Key)'],
          ['Binary 1:N', 'N-side Total', 'Merge into N-side', '2 tables', '2 tables', 'Merged; 1-side PK added as FK'],
          ['Binary 1:N', 'N-side Partial', 'Separate R or N-side', '3 tables', '2 tables', 'PK(N-side) in R if separate'],
          ['Binary M:N', 'Any participation', 'Always separate R', '3 tables', '3 tables', 'Composite: (PK(E1), PK(E2))'],
          ['Weak + Owner (1:N)', 'Weak is always Total', 'Merge into Weak table', '2 tables', '2 tables', '(PK(Owner), Partial_Key)'],
          ['Recursive 1:N', 'Same entity twice', 'Self-referencing FK', '1 table', '1 table', 'PK(E); FK mgr_id → E(PK)'],
          ['Recursive M:N', 'Same entity twice', 'Self-junction table', '2 tables', '2 tables', '(PK_parent, PK_child)'],
          ['Ternary M:N:P', '3 entities linked', 'Always separate R', '4 tables', '4 tables', '(PK(E1), PK(E2), PK(E3))']
        ]
      }
    ],
    formulas: [
      {
        name: 'Binary M:N Relationship Minimum Tables',
        eq: 'T_min(M:N) = 2 + 1 = 3',
        note: 'Two strong entities plus one mandatory junction table whose PK is (PK(E1), PK(E2)).'
      },
      {
        name: 'Binary 1:N Relationship Minimum Tables (Total N-side)',
        eq: 'T_min(1:N) = 2   (merge R into N-side)',
        note: 'Place the 1-side Primary Key as a Foreign Key inside the N-side table; if N-side is partial and NULLs are forbidden, use 3 tables.'
      },
      {
        name: 'Binary 1:1 Relationship Minimum Tables',
        eq: 'T_min(1:1) = 1 (both total)  |  2 (one total)  |  3 (both partial, no NULL)',
        note: 'With NULLs allowed, two tables suffice even for partial-partial 1:1; exam questions usually ask strict minimum without losing constraints.'
      },
      {
        name: 'Multivalued Attributes Table Count',
        eq: 'T_total = T_entities + T_rels + N_multivalued',
        note: 'Every multivalued attribute (double oval) spawns exactly one extra table with PK = (owner PK, attribute value).'
      },
      {
        name: 'Weak Entity Composite Primary Key',
        eq: 'PK(Weak) = PK(Owner) ∪ Discriminator(Weak)',
        note: 'Owner PK acts simultaneously as Foreign Key (ON DELETE CASCADE) and part of the Weak entity’s Primary Key.'
      },
      {
        name: 'Ternary Relationship Minimum Tables (M:N:P)',
        eq: 'T_min(M:N:P) = 3 + 1 = 4',
        note: 'All three entities plus one relationship table with composite PK (PK(E1), PK(E2), PK(E3)).'
      },
      {
        name: 'k-Way Relationship Degree',
        eq: 'deg(R) = k   (Unary: k=1, Binary: k=2, Ternary: k=3)',
        note: 'Degree of a relationship is the number of participating entity roles (not the number of attributes!).'
      },
      {
        name: 'ISA Specialization Mapping (k Subclasses)',
        eq: 'T_ISA = 1 + k (general)  |  k (total & disjoint)  |  1 (single table)',
        note: 'Superclass+Subclass works for all four combinations of (Total/Partial × Disjoint/Overlapping).'
      },
      {
        name: 'Max Participation Cardinality Check',
        eq: 'Ratio(A:B) = max_A : max_B   where `(min, max)` sits beside each entity',
        note: 'Watch carefully: in Elmasri (min, max) notation, (1, 1) on Employee means each Employee works for 1 Dept, while (1, N) on Dept means each Dept has many Employees!'
      },
      {
        name: 'Schema Mapping Overhead Ratio',
        eq: 'Avg_Rows_Junction = [[∣E_1∣ × ∣E_2∣ × d|1]]',
        note: 'Where d is relationship density (0 ≤ d ≤ 1); sparse M:N relationships stay compact in a separate junction table.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 1.1: Minimum Tables for Classic Company ER Diagram (Elmasri & Navathe)',
        problem: 'Find the minimum number of relational tables required for the following ER schema without creating NULL-heavy redundant tables: Strong entities `Department` (with multivalued `Locations`), `Employee` (with recursive 1:N `Supervises`), and `Project`. Weak entity `Dependent` (owned by `Employee`). Relationships: `Works_For` (N:1, `Employee` total → `Department`), `Manages` (1:1, `Department` total → `Employee`), `Controls` (1:N, `Department` → `Project` total), and `Works_On` (M:N, `Employee` ↔ `Project`, attribute `Hours`).',
        diagram: 'fig-db-er-notation',
        steps: `Given Data:
• Strong entities: \`Department\`, \`Employee\`, \`Project\` (3 tables)
• Multivalued attr: \`Department.Locations\` (+1 table)
• Weak entity: \`Dependent\` owned by \`Employee\` (+1 table)
• Relationships: \`Works_For\` (N:1), \`Manages\` (1:1, Dept total), \`Controls\` (1:N, Project total), \`Works_On\` (M:N), \`Supervises\` (recursive 1:N)

Step 1 (Merge 1:1 and 1:N Relationships into Existing Tables):
• \`Manages\` (1:1, \`Department\` total) → merge into \`Department\` (add \`mgr_ssn\`, \`mgr_start_date\`) → ==0 new tables==
• \`Works_For\` (N:1, \`Employee\` is N-side) → merge into \`Employee\` (add \`dno\`) → ==0 new tables==
• \`Supervises\` (recursive 1:N) → self-FK \`super_ssn\` inside \`Employee\` → ==0 new tables==
• \`Controls\` (1:N, \`Project\` is N-side) → merge into \`Project\` (add \`dnum\`) → ==0 new tables==

Step 2 (Separate Mandatory Tables for M:N, Weak, and Multivalued):
• \`Works_On\` (M:N) → cannot merge → ==+1 table== (\`essn\`, \`pno\`, \`hours\`)
• \`Dependent\` (Weak + Identifying Rel.) → ==+1 table== (\`essn\`, \`dep_name\`, ...)
• \`Dept_Locations\` (Multivalued attr) → ==+1 table== (\`dnumber\`, \`dlocation\`)

Step 3 (Total Minimum Table Count):
\`Total = 3 (Strong) + 1 (M:N) + 1 (Weak) + 1 (Multivalued)\` = ==6 tables==

Answer: ==6 tables== (\`Employee\`, \`Department\`, \`Dept_Locations\`, \`Project\`, \`Works_On\`, \`Dependent\`)`,
        shortcut: 'দ্রুত গণনা সূত্র: `Strong + Weak + M:N + Multivalued` = `3 + 1 + 1 + 1 = 6`! সব 1:1 (total একপাশ), 1:N, recursive 1:N ও Identifying Relationship **0**টি নতুন টেবিল নেয়!'
      },
      {
        title: 'Example 1.2: Identifying Logical vs Physical Data Independence Scenarios',
        problem: 'Classify each of the following 5 database changes as Physical Data Independence (PDI), Logical Data Independence (LDI), or Neither: (a) Adding a B+ Tree index on `Account.branch_id`, (b) Moving data files from HDD to SSD RAID-10, (c) Splitting `Customer` table into `Customer_Core` and `Customer_KYC` while keeping a View intact, (d) Adding a new non-null column `nid_no` to `Customer`, (e) Renaming a UI button label in the web frontend.',
        diagram: 'fig-db-3schema-arch',
        steps: `Given Data:
ANSI-SPARC 3-Schema rule:
• Internal (Physical) change hidden from Conceptual = **PDI**
• Conceptual (Logical) change hidden from External Views = **LDI**

Step 1 (Analyze Each Scenario):
• (a) Adding B+ Tree index → Internal storage optimization; Conceptual table schema unchanged ⇒ ==Physical Data Independence (PDI)==
• (b) Moving HDD → SSD RAID-10 → Internal file placement change; SQL queries untouched ⇒ ==Physical Data Independence (PDI)==
• (c) Splitting table while preserving View → Conceptual schema modified; External View shields apps ⇒ ==Logical Data Independence (LDI)==
• (d) Adding column \`nid_no\` to base table → Conceptual schema modified; existing External views unaffected ⇒ ==Logical Data Independence (LDI)==
• (e) Renaming UI button → Presentation layer only (outside DBMS 3-schema) ⇒ ==Neither==

Answer: (a) ==PDI==, (b) ==PDI==, (c) ==LDI==, (d) ==LDI==, (e) ==Neither==`,
        shortcut: 'মনে রাখো: **"কিভাবে ডিস্কে রাখা"** (Index/Hash/Sort/RAID/Compression) = Physical DI; **"টেবিল/কলাম গঠন"** (Split/Merge/Add column/Add table) = Logical DI!'
      },
      {
        title: 'Example 1.3: Minimum Tables with Partial-Partial 1:1 & Composite/Derived Attributes',
        problem: 'An ER diagram has 2 strong entities `Author(author_id, name{first, last}, age_derived, phones{})` and `Book(isbn, title)`. They are linked by a 1:1 relationship `Endorses` with **partial participation on both sides** (neither side is guaranteed to participate). Determine the minimum number of tables (a) if avoiding NULL foreign keys strictly, and (b) if nullable foreign keys are allowed. Also identify the exact columns of every table.',
        steps: `Given Data:
• \`Author\`: \`author_id\` (PK), \`name\` (composite: \`first\`, \`last\`), \`age\` (derived), \`phones\` (multivalued)
• \`Book\`: \`isbn\` (PK), \`title\`
• \`Endorses\`: 1:1, **both sides partial**

Step 1 (Handle Attributes of \`Author\`):
• Composite \`name\` → flattened to \`first_name\`, \`last_name\` (0 extra tables)
• Derived \`age\` → excluded from base table (computed from DOB) (0 extra tables)
• Multivalued \`phones\` → ==+1 table==: \`Author_Phone(author_id, phone)\` with PK = \`(author_id, phone)\`

Step 2 (Case a — Strict, No NULL Foreign Keys):
• Since both sides of 1:1 \`Endorses\` are partial, merging introduces NULLs.
• Create separate table \`Endorses(author_id, isbn)\` with \`author_id\` PK and \`isbn\` UNIQUE (or vice versa).
• Tables: \`Author\`, \`Author_Phone\`, \`Book\`, \`Endorses\` = ==4 tables==

Step 3 (Case b — Nullable FK Allowed):
• Merge \`Endorses\` into either \`Author\` (add nullable UNIQUE \`endorsed_isbn\`) or \`Book\` (add nullable UNIQUE \`endorsed_author_id\`).
• Tables: \`Author\`, \`Author_Phone\`, \`Book\` = ==3 tables==

Answer: Strictly (no NULL) = ==4 tables==; Nullable FK allowed = ==3 tables==`,
        shortcut: 'পরীক্ষায় “strictly without NULLs” বা Korth প্রমিত উত্তর চাইলে **Partial-Partial 1:1 = 3 tables** (এখানে +1 multivalued = **4**); শুধু “absolute minimum” চাইলে **2** (+1 multivalued = **3**)।'
      },
      {
        title: 'Example 1.4: Minimum Tables for a Total-Total 1:1 & Weak Entity Hierarchy',
        problem: 'Consider `Customer(cid, name)` and `Credit_Profile(score, limit)` related by a 1:1 relationship `Has_Profile` with **total participation on both sides**. Additionally, `Credit_Profile` owns a weak entity `Alert(alert_seq, message)` via identifying relationship `Triggers`. Compute the minimum number of tables and write the Primary Key of each table.',
        steps: `Given Data:
• \`Customer\` ↔ \`Has_Profile\` (1:1, **both total**) ↔ \`Credit_Profile\`
• Weak entity \`Alert\` (discriminator \`alert_seq\`) owned by \`Credit_Profile\`

Step 1 (Merge Total-Total 1:1 Relationship):
• Because every \`Customer\` has exactly one \`Credit_Profile\` AND every \`Credit_Profile\` belongs to exactly one \`Customer\`, both entities merge seamlessly with \`Has_Profile\` into **1 table**!
• Table 1: \`Customer_Profile(cid, name, score, limit)\`, PK = \`cid\`

Step 2 (Map Weak Entity \`Alert\`):
• \`Triggers\` merges into \`Alert\`. Owner’s PK (\`cid\`) becomes both FK and part of \`Alert\`’s PK.
• Table 2: \`Alert(cid, alert_seq, message)\`, PK = \`(cid, alert_seq)\`, FK \`cid → Customer_Profile(cid) ON DELETE CASCADE\`

Step 3 (Total Minimum Tables):
\`Total = 1 (merged strong) + 1 (weak)\` = ==2 tables==

Answer: ==2 tables== (\`Customer_Profile\` with PK \`cid\`, \`Alert\` with PK \`(cid, alert_seq)\`)`,
        shortcut: 'উভয় পক্ষ Total 1:1 হলে দুটি Strong Entity **১টি টেবিলেই** মিলিয়ে দেওয়া যায় — এতে JOIN খরচ শূন্য ও কোনো NULL থাকে না!'
      },
      {
        title: 'Example 1.5: ISA Specialization Mapping Trade-Off Analysis',
        problem: 'A bank models `Account(acct_no, balance)` specialized into `Savings(interest_rate)` and `Current(overdraft_limit)`. If the specialization is **Total and Disjoint**, compare all three EER-to-Relational mapping strategies in terms of: (a) table count, (b) NULL values, (c) redundancy, and (d) query speed for listing all accounts.',
        steps: `Given Data:
Superclass: \`Account(acct_no, balance)\`; Subclasses: \`Savings(interest_rate)\`, \`Current(overdraft_limit)\` (Total + Disjoint)

Step 1 (Strategy 1 — Superclass + Subclass Tables):
• \`Account(acct_no, balance)\`, \`Savings(acct_no, interest_rate)\`, \`Current(acct_no, overdraft_limit)\`
• Tables = ==3== | NULLs = **Zero** | Redundancy = **Zero** | List all accounts = Fast (scan \`Account\`), but details need **JOIN**.

Step 2 (Strategy 2 — Subclass Tables Only; Valid ONLY for Total & Disjoint!):
• \`Savings(acct_no, balance, interest_rate)\`, \`Current(acct_no, balance, overdraft_limit)\`
• Tables = ==2== | NULLs = **Zero** | Redundancy = **Zero** | List all accounts = needs \`UNION\`.

Step 3 (Strategy 3 — Single Table with Type Discriminator):
• \`Account(acct_no, balance, acct_type, interest_rate, overdraft_limit)\`
• Tables = ==1== | NULLs = **High** (Savings row has \`overdraft_limit = NULL\`) | List all accounts = **Fastest** (no JOIN, no UNION).

Answer: General safe = ==3 tables==; Zero-NULL minimal (Total+Disjoint) = ==2 tables==; Single-table (with NULLs) = ==1 table==`,
        shortcut: 'পরীক্ষার ফাঁদ: Strategy 2 (subclass-only) **Overlap** হলে ডেটা ডুপ্লিকেট করে ও **Partial** হলে সদস্য হারায় — তাই এটি কেবল **Total + Disjoint**-এই নিখুঁত!'
      }
    ],
    setterTraps: [
      'Logical vs Physical DI Trap: অনেকেই ভাবেন Index যোগ করা Logical Data Independence! ভুল — B+ Tree বা Hash index যোগ, কম্প্রেশন ও স্টোরেজ মুভ হলো Physical Data Independence (এবং এটি অর্জন করা সহজ, Logical DI কঠিন)।',
      'Weak Entity PK Trap: Weak Entity-র Partial Key (Discriminator) কখনোই এককভাবে Primary Key হতে পারে না; সর্বদা Owner Entity-র PK + Partial Key মিলে Composite PK হয়!',
      '1:N Merge Direction Trap: 1:N রিলেশনশিপ কখনোই 1-side টেবিলে মার্জ করা হয় না; সর্বদা N-side (many side) টেবিলে 1-side-এর PK-কে Foreign Key হিসেবে যোগ করতে হয়!',
      'Multivalued Attribute Trap: Multivalued attribute (দ্বৈত ওভাল)-কে কখনো কমা-সেপারেটেড স্ট্রিং হিসেবে একই কলামে রাখা যায় না (1NF লঙ্ঘন!); এর জন্য বাধ্যতামূলকভাবে +1 আলাদা টেবিল বানাতে হয়।',
      'Derived Attribute & Relationship Degree Trap: Derived attribute (ড্যাশড ওভাল) সাধারণত টেবিলে স্টোর করা হয় না। আর Relationship-এর Degree হলো অংশগ্রহণকারী Entity-র সংখ্যা, Attribute-এর সংখ্যা নয়!',
      'Total Participation Double Line Trap: একটি ER মডেলে Total Participation মানে প্রতিটি instance-কে অংশ নিতে হবে (FK NOT NULL); কিন্তু কেবলমাত্র FK constraint থাকলেই Total Participation নিশ্চিত হয় না (nullable FK থাকতে পারে)!'
    ],
    uncommonFramework: 'যেকোনো আনকমন ER/EER-to-Relational Mapping বা Architecture প্রশ্নের ৪-ধাপ অ্যাটাক ফ্রেমওয়ার্ক: (১) উপাদান গণনা করো — Strong Entities (S), Weak Entities (W), Multivalued Attrs (MV), M:N/Ternary Rels (M), এবং ISA সাবক্লাস (k) আলাদা তালিকায় লেখো; (২) 1:1 ও 1:N মার্জ সিদ্ধান্ত নাও — 1:N সর্বদা N-side-এ, 1:1 টোটাল সাইডে (উভয় partial হলে NULL নীতি চেক করো), recursive 1:N একই টেবিলে, Weak Identifying Rel. Weak টেবিলে শূন্য অতিরিক্ত টেবিলে মার্জ করো; (৩) প্রতিটি টেবিলের Primary Key ও Foreign Key উল্লেখ করো (Weak = Owner PK + Discriminator; M:N = উভয় PK; MV = Owner PK + Attr); (৪) Data Independence বা 3-Schema প্রশ্ন হলে পরিবর্তিত স্তর (Internal vs Conceptual) শনাক্ত করে ওপরের কোন স্তরটি সুরক্ষিত থাকল তা স্পষ্টভাবে লেখো।',
    mcqs: [
      {
        q: 'In the ANSI-SPARC 3-schema architecture, how many Conceptual (Logical) schemas exist for a single database?',
        options: ['Zero', 'Exactly one', 'One per user group', 'One per table'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ANSI-SPARC স্থাপত্যে External View **একাধিক** হতে পারে, কিন্তু একটি ডাটাবেসের জন্য ==Conceptual (Logical) Schema ঠিক ১টি== এবং Internal (Physical) Schemaও ঠিক ১টি থাকে।'
      },
      {
        q: 'Adding a B+ Tree index to an existing table without rewriting application queries is an example of:',
        options: ['Logical data independence', 'Physical data independence', 'View independence', 'External abstraction'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'ইনডেক্স যোগ করা Internal (Physical) স্তরের পরিবর্তন, যা Conceptual ও External স্তরকে প্রভাবিত করে না → ==Physical data independence==।'
      },
      {
        q: 'Which type of data independence is generally MORE difficult to achieve in a DBMS?',
        options: ['Physical data independence', 'Logical data independence', 'Hardware independence', 'Storage independence'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'অ্যাপ্লিকেশন ও ভিউগুলো সরাসরি Conceptual (Logical) গঠনের ওপর নির্ভরশীল হওয়ায় টেবিল বিভাজন/কলাম পরিবর্তন লুকিয়ে রাখা ==Logical data independence== অর্জন করা বেশি কঠিন।'
      },
      {
        q: 'The collection of information (rows) stored in a database at a particular moment is called a:',
        options: ['Database schema', 'Database instance (state)', 'Intension', 'Data dictionary'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'ডিজাইন/কাঠামোকে বলে **Schema (Intension)**, আর নির্দিষ্ট মুহূর্তে সঞ্চিত প্রকৃত ডেটাকে বলে ==Database instance (Extension / State)==।'
      },
      {
        q: 'Which system component stores metadata such as table names, column types, constraints, and user privileges?',
        options: ['Buffer Pool', 'Data Dictionary (System Catalog)', 'Recovery Log', 'Lock Table'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Metadata (ডেটা সম্পর্কে ডেটা) সংরক্ষিত থাকে ==Data Dictionary (System Catalog)==-এ।'
      },
      {
        q: 'In an ER diagram, a double rectangle represents a:',
        options: ['Strong entity set', 'Weak entity set', 'Multivalued attribute', 'Derived attribute'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Chen নোটেশনে **ডাবল আয়তক্ষেত্র** = ==Weak entity set==, ডাবল রম্বস = Identifying relationship, ডাবল ওভাল = Multivalued attribute।'
      },
      {
        q: 'How is a multivalued attribute represented in a standard ER diagram?',
        options: ['Dashed oval', 'Double oval', 'Underlined oval', 'Double rectangle'],
        ans: 1,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: 'একটি এনটিটির একাধিক মান থাকতে পারলে (যেমন একাধিক ফোন নম্বর) তাকে ==Double oval== দিয়ে দেখানো হয় এবং ম্যাপিংয়ে আলাদা টেবিল লাগে।'
      },
      {
        q: 'What does a dashed oval indicate in an ER diagram?',
        options: ['Key attribute', 'Composite attribute', 'Derived attribute', 'Foreign key'],
        ans: 2,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'অন্য সংরক্ষিত অ্যাট্রিবিউট থেকে গণনাযোগ্য অ্যাট্রিবিউটকে (যেমন `DOB` থেকে `Age`) ==Derived attribute== বলে, যা ড্যাশড ওভালে আঁকা হয়।'
      },
      {
        q: 'In an ER diagram, total participation of an entity set in a relationship is shown by a:',
        options: ['Dashed line', 'Arrow', 'Double line', 'Dotted diamond'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'এনটিটি সেটের প্রতিটি ইনস্ট্যান্সকে অবশ্যই রিলেশনশিপে অংশ নিতে হলে তা ==Double line== দ্বারা দেখানো হয়।'
      },
      {
        q: 'What is the minimum number of tables required to represent a binary M:N relationship between two strong entities?',
        options: ['1', '2', '3', '4'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Formula: `T_min(M:N) = 2 (entities) + 1 (junction table)` = ==3 tables==।'
      },
      {
        q: 'When converting a binary 1:N relationship (with total participation on the N-side) to relations, the 1-side primary key is placed:',
        options: [
          'As a foreign key in the N-side table',
          'As a foreign key in the 1-side table',
          'Only in a mandatory third table',
          'As a multivalued attribute'
        ],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'রিডানড্যান্সি ও মাল্টিভ্যালুড কলাম এড়াতে সর্বদা 1-side-এর PK-কে ==N-side টেবিলে Foreign Key== হিসেবে রাখা হয়।'
      },
      {
        q: 'How is the Primary Key of a weak entity set formed during ER-to-relational mapping?',
        options: [
          'Partial key alone',
          'Owner entity primary key alone',
          'Composite of Owner entity PK and Weak entity partial key (discriminator)',
          'Always an auto-increment surrogate key only'
        ],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Formula: `PK(Weak) = PK(Owner) ∪ Discriminator(Weak)` → ==Composite of Owner PK and partial key==।'
      },
      {
        q: 'What is the minimum number of tables needed for two strong entities connected by a 1:1 relationship with TOTAL participation on BOTH sides?',
        options: ['1', '2', '3', '4'],
        ans: 0,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'উভয় পক্ষ Total 1:1 হলে দুটি Strong Entity ও রিলেশনশিপকে কোনো NULL ছাড়াই ==1টি টেবিলে== একীভূত করা যায়!'
      },
      {
        q: 'Which ER construct allows a relationship set itself to participate in another relationship set?',
        options: ['Specialization', 'Generalization', 'Aggregation', 'Weakening'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ER মডেলে Relationship-এর ওপর সরাসরি Relationship আঁকা যায় না; ==Aggregation== পুরো `(Entity–Rel–Entity)` গ্রুপকে একটি উচ্চতর এনটিটি বানিয়ে সেটি সম্ভব করে।'
      },
      {
        q: 'A binary relationship `Supervises` connecting `Employee` to `Employee` (degree 1) is called a:',
        options: ['Ternary relationship', 'Unary / Recursive relationship', 'Weak relationship', 'Identifying relationship'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'একই এনটিটি সেট ভিন্ন রোলে (Supervisor, Subordinate) নিজের সাথে যুক্ত হলে তাকে ==Unary / Recursive relationship== বলে (1:N হলে 1টি টেবিলেই self-FK)।'
      },
      {
        q: 'Which legacy database model organizes records strictly as a tree (single parent per child) and struggles with direct M:N relationships?',
        options: ['Relational Model', 'Network Model', 'Hierarchical Model', 'Graph Model'],
        ans: 2,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: '==Hierarchical Model== (যেমন IBM IMS) ট্রি কাঠামো অনুসরণ করে যেখানে প্রতিটি চাইল্ডের ঠিক ১টি প্যারেন্ট থাকে; M:N সম্পর্ক সরাসরি দেখানো যায় না।'
      },
      {
        q: 'A strong entity `Student` has a multivalued attribute `Skills` and a composite attribute `Address(city, zip)`. How many tables are needed strictly to map `Student` alone?',
        options: ['1', '2', '3', '4'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Composite `Address` ফ্ল্যাট হয়ে `Student` টেবিলেই কলাম হয় (`city`, `zip`), কিন্তু Multivalued `Skills`-এর জন্য +1 আলাদা টেবিল লাগে → `1 + 1` = ==2 tables==।'
      },
      {
        q: 'Which EER-to-relational mapping strategy creates ONLY subclass tables (no superclass table) without losing entities or duplicating data?',
        options: [
          'Partial and Overlapping',
          'Partial and Disjoint',
          'Total and Overlapping',
          'Total and Disjoint'
        ],
        ans: 3,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'কেবল সাবক্লাস টেবিল পদ্ধতিতে **Total** নিশ্চিত করে কেউ বাদ যাবে না এবং **Disjoint** নিশ্চিত করে কেউ ডুপ্লিকেট হবে না → ==Total and Disjoint==।'
      },
      {
        q: 'If a strong entity schema has 2 strong entities, 1 weak entity (owned by one of them), 1 M:N relationship, and 1 multivalued attribute, what is the minimum number of tables?',
        options: ['4', '5', '6', '7'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Formula: `Strong(2) + Weak(1) + M:N(1) + Multivalued(1)` = ==5 tables== (Identifying relationship আলাদা টেবিল নেয় না)।'
      },
      {
        q: 'Which term describes the bottom-up design process of combining multiple similar entity sets (`Savings`, `Current`) into a higher-level entity set (`Account`)?',
        options: ['Specialization', 'Generalization', 'Normalization', 'Denormalization'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'একাধিক সাবক্লাস থেকে সাধারণ বৈশিষ্ট্য নিয়ে সুপারক্লাস তৈরির **Bottom-Up** প্রক্রিয়া হলো ==Generalization== (আর Top-Down হলো Specialization)।'
      }
    ],
    written: [
      {
        q: 'Draw and explain the ANSI-SPARC 3-Schema Architecture of a DBMS. Clearly distinguish between Physical Data Independence and Logical Data Independence with real banking examples, and explain why Logical Data Independence is harder to achieve.',
        marks: 15,
        diagram: 'fig-db-3schema-arch',
        framework: '1. Explain External, Conceptual, and Internal levels + counts | 2. Define Schema vs Instance | 3. Contrast Physical DI vs Logical DI with banking examples | 4. Explain difficulty of LDI.',
        modelAnswer: `Step 1 (ANSI-SPARC 3টি স্তর):
• **External Level (View — একাধিক):** প্রতিটি ব্যবহারকারীর কাস্টম ভিউ (যেমন গ্রাহক কেবল নিজের স্টেটমেন্ট দেখেন; HR কর্মকর্তা ব্যালেন্স দেখেন না)।
• **Conceptual Level (Logical — ঠিক ১টি):** পুরো ব্যাংকের সব টেবিল (\`Customer\`, \`Account\`, \`Loan\`), ডেটা টাইপ, PK/FK ও বিজনেস কনস্ট্রেইন্ট; ফিজিক্যাল ডিটেইল লুকানো থাকে।
• **Internal Level (Physical — ঠিক ১টি):** ডিস্ক পেজ, ফাইল অর্গানাইজেশন, B+ Tree ইনডেক্স, কম্প্রেশন ও RAID বিন্যাস।

Step 2 (Schema বনাম Instance):
**Schema (Intension)** হলো ডাটাবেসের স্থায়ী কাঠামো; **Instance (Extension)** হলো নির্দিষ্ট মুহূর্তে টেবিলে থাকা প্রকৃত সারিগুলো।

Step 3 (Physical বনাম Logical Data Independence):
• **Physical DI:** Internal স্তর পরিবর্তন (যেমন \`Account_No\`-তে B+ Tree যোগ বা HDD → NVMe SSD স্থানান্তর) করলেও Conceptual ও External স্তর অপরিবর্তিত থাকে।
• **Logical DI:** Conceptual স্তর পরিবর্তন (যেমন \`Customer\` টেবিলকে \`Customer_Basic\` ও \`Customer_KYC\`-এ ভাগ করা বা নতুন কলাম যোগ) করলেও বিদ্যমান External View ও অ্যাপ্লিকেশন কোড অপরিবর্তিত থাকে।

Step 4 (কেন Logical DI কঠিন):
অ্যাপ্লিকেশন প্রোগ্রামগুলো সরাসরি টেবিল ও কলামের যৌক্তিক কাঠামোর ওপর নির্ভরশীল; তাই টেবিল ভাঙা-গড়া করলে ভিউ-টু-লজিক্যাল ম্যাপিং ও আপডেট রুল বজায় রাখা অত্যন্ত জটিল → ফলে ==Logical DI অর্জন করা তুলনামূলক বেশি কঠিন==।`
      },
      {
        q: 'Compare the traditional File Processing System with a DBMS across six key criteria (Redundancy, Isolation, Atomicity, Integrity, Concurrency, Security). Illustrate how a bank fund transfer exposes the Atomicity and Concurrency flaws of file systems.',
        marks: 10,
        framework: '1. Six structured points comparing File System vs DBMS | 2. Concrete bank transfer example for Atomicity & Lost Update concurrency.',
        modelAnswer: `Step 1 (৬টি মূল তুলনা):
• **Redundancy & Inconsistency:** ফাইল সিস্টেমে একই ঠিকানা বহু ফাইলে ডুপ্লিকেট হয়ে অসামঞ্জস্য তৈরি করে; DBMS Normalization ও FK দ্বারা নিয়ন্ত্রণ করে।
• **Data Isolation:** ফাইল ভিন্ন ফরম্যাটে ছড়ানো থাকায় নতুন রিপোর্টে নতুন কোড লাগে; DBMS-এ একক SQL কুয়েরি কাজ করে।
• **Atomicity:** ফাইল সিস্টেমে ক্র্যাশে আংশিক আপডেট থেকে যায়; DBMS-এর Transaction Manager **All-or-Nothing** নিশ্চিত করে।
• **Integrity Constraints:** ফাইল সিস্টেমে নিয়ম কোডে হার্ডকোড করা; DBMS স্কীমায় \`CHECK\`, \`PK\`, \`FK\`, \`UNIQUE\` কার্যকর করে।
• **Concurrency:** ফাইল সিস্টেমে লকিং দুর্বল; DBMS-এর 2PL/MVCC আইসোলেশন নিশ্চিত করে।
• **Security:** ফাইল সিস্টেমে সূক্ষ্ম পারমিশন কঠিন; DBMS ভিউ + \`GRANT\`/\`REVOKE\` দেয়।

Step 2 (ব্যাংক ট্রান্সফার উদাহরণ):
অ্যাকাউন্ট A থেকে B-তে ৳5,000 পাঠানোর সময় **Debit(A)** সফল কিন্তু পাওয়ার ফেইলারে **Credit(B)** না হলে ফাইল সিস্টেমে ৳5,000 উধাও (**Atomicity failure**)। আবার একই সময় দুটি ATM থেকে A অ্যাকাউন্টে টাকা তুললে একটি আপডেট হারিয়ে যেতে পারে (**Lost Update / Concurrency anomaly**)। DBMS **WAL + Locking** দিয়ে উভয় ঝুঁকি নির্মূল করে।`
      },
      {
        q: 'Design an ER diagram description for a University Course Registration System (Student, Instructor, Department, Course, Section, Enrollment with grade, Prerequisite recursive M:N) and convert it into the minimum number of normalized relational tables showing every Primary Key and Foreign Key.',
        marks: 15,
        diagram: 'fig-db-er-notation',
        framework: '1. Identify strong/weak entities, cardinalities & participation | 2. Apply ER-to-Relational rules step-by-step | 3. List every resulting table with PK & FK.',
        modelAnswer: `Step 1 (Entities ও Relationships):
• Strong Entities: \`Department\`, \`Instructor\`, \`Student\`, \`Course\`
• Weak Entity: \`Section\` (partial key \`sec_id\`, \`semester\`, \`year\`; owner \`Course\`)
• Relationships: \`Dept_Inst\` (1:N), \`Dept_Student\` (1:N), \`Dept_Course\` (1:N), \`Teaches\` (1:N: Instructor → Section বা M:N), \`Takes\` (M:N: Student ↔ Section, attr \`grade\`), \`Prereq\` (Recursive M:N on \`Course\`)।

Step 2 (ন্যূনতম টেবিলসমূহ — PK/FK সহ):
• \`Department(\`==dept_id==\`, name, building)\`
• \`Instructor(\`==inst_id==\`, name, salary, dept_id [FK → Department])\`
• \`Student(\`==stud_id==\`, name, tot_cred, dept_id [FK → Department])\`
• \`Course(\`==course_id==\`, title, credits, dept_id [FK → Department])\`
• \`Section(\`==course_id, sec_id, semester, year==\`, inst_id [FK → Instructor])\` (Weak entity: PK = owner PK + discriminator)
• \`Takes(\`==stud_id, course_id, sec_id, semester, year==\`, grade)\` (M:N junction)
• \`Prereq(\`==course_id, prereq_id==\`)\` (Recursive M:N, উভয় FK → \`Course\`)

Answer: মোট ==7টি টেবিল== (সব 1:N রিলেশনশিপ N-side-এ মার্জ হয়েছে; কোনো NULL রিডানড্যান্সি নেই)।`
      },
      {
        q: 'State all ER-to-Relational mapping rules for: (a) Strong entity with composite, derived & multivalued attributes, (b) Weak entity & identifying relationship, (c) Binary 1:1 (all 3 participation cases), (d) Binary 1:N, (e) Binary M:N, and (f) Ternary relationship. Show why a binary 1:N relationship must be merged into the N-side.',
        marks: 10,
        framework: '1. Present rules (a)-(f) cleanly with PK/FK rules | 2. Give a concrete 2-row counterexample proving why merging 1:N into 1-side violates 1NF.',
        modelAnswer: `Step 1 (প্রমিত রূপান্তর নিয়মসমূহ):
• **(a) Strong Entity:** ১টি টেবিল; Composite-এর কেবল leaf কলাম; Derived বাদ; প্রতিটি Multivalued-এর জন্য **+1 আলাদা টেবিল** \`(PK, val)\`।
• **(b) Weak Entity:** ১টি টেবিল (Identifying Rel. মার্জড); PK = \`(PK(Owner), Partial_Key)\`, \`ON DELETE CASCADE\`।
• **(c) Binary 1:1:** উভয় Total = **1 টেবিল**; একপাশ Total = **2 টেবিল** (Total-এ FK); উভয় Partial = **3 টেবিল** (NULL এড়াতে)।
• **(d) Binary 1:N:** **2 টেবিল** — 1-side-এর PK-কে N-side-এ FK হিসেবে রাখো।
• **(e) Binary M:N:** **3 টেবিল** — নতুন জংশন টেবিলের PK = \`(PK(E1), PK(E2))\`।
• **(f) Ternary (M:N:P):** **4 টেবিল** — নতুন টেবিলের PK = \`(PK(E1), PK(E2), PK(E3))\`।

Step 2 (কেন 1:N-কে 1-side-এ মার্জ করা যায় না):
ধরো 1টি \`Department\` (D10)-এ 3 জন \`Employee\` (E1, E2, E3)। \`Department\` টেবিলে \`emp_id\` রাখলে এক ঘরে \`{E1, E2, E3}\` (Multivalued → **1NF লঙ্ঘন!**) অথবা D10-এর সারি ৩ বার ডুপ্লিকেট হবে (**Redundancy + Update Anomaly**)। কিন্তু N-side (\`Employee\`)-এ \`dept_id\` রাখলে প্রতিটি কর্মীর ঠিক ১টি \`dept_id\` (Atomic মান) থাকে!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Relational Model, Integrity Constraints, Keys Hierarchy, Relational Algebra & Calculus
  // =========================================================================
  {
    id: 'it-dbms-ch2-relational-algebra-calculus',
    title: 'Chapter 2: Relational Model, Keys Hierarchy, Integrity Constraints, Relational Algebra & Calculus',
    textbook: 'Korth & Sudarshan • Elmasri & Navathe • Ramakrishnan & Gehrke • BB AP, Combined Bank IT & BUET CSE Govt IT',
    basicsBn: 'Relational Model-এর গাণিতিক শক্তি এসেছে Set Theory এবং First-Order Predicate Logic থেকে। এই অধ্যায়ে Degree বনাম Cardinality, Keys-এর সম্পূর্ণ স্তরবিন্যাস (Superkey, Candidate Key, Primary Key, Alternate Key, Foreign Key, Surrogate Key), এবং Domain/Entity/Referential Integrity Constraints (ON DELETE CASCADE / SET NULL / RESTRICT) বিস্তারিতভাবে শেখানো হয়েছে। এরপর Procedural ভাষা Relational Algebra-র প্রতিটি অপারেটর (Selection σ, Projection π, Rename ρ, Set Ops ∪/∩/−, Cartesian Product ×, Theta/Equi/Natural/Outer Joins এবং সবচেয়ে গুরুত্বপূর্ণ Division ÷) এবং Non-Procedural ভাষা Tuple/Domain Relational Calculus (TRC/DRC) ও Safe Expressions সহজ বাংলা ও ইংরেজি উদাহরণসহ সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Relational Model Fundamentals: Degree, Cardinality, Domain & Relation Properties',
        body: 'E. F. Codd প্রবর্তিত Relational Model-এ প্রতিটি ডেটাবেস টেবিলকে গাণিতিকভাবে একটি **Relation** বলা হয়, যা একাধিক Domain-এর Cartesian Product-এর একটি উপসেট (`R ⊆ D1 × D2 × ... × Dn`)।',
        bullets: [
          'Relation, Tuple ও Attribute: একটি টেবিল = **Relation**, একটি সারি = **Tuple**, এবং একটি কলাম = **Attribute**। প্রতিটি Attribute-এর অনুমোদিত পারমাণবিক মানের সেটকে **Domain** বলে (যেমন `Salary ∈ {positive decimals}` )।',
          'Degree (Arity) বনাম Cardinality: একটি Relation-এ মোট কলাম সংখ্যা = **Degree (Arity)** (স্থায়ী/কদাচিৎ বদলায়)। মোট সারি (Tuple) সংখ্যা = **Cardinality** (প্রতিটি `INSERT`/`DELETE`-এ বদলায়)। মনে রাখার শর্টকাট: `Degree = Columns`, `Cardinality = Rows`!',
          'Relation Schema vs Instance: `R(A1:D1, A2:D2, ..., An:Dn)` হলো Schema (নাম, কলাম ও ডোমেইন); আর বর্তমান `m` টি টাপলের সেট হলো Relation Instance (`∣R∣ = m`)।',
          'No Duplicate Tuples (Set Property): খাঁটি গাণিতিক Relation একটি **Set**, তাই দুটি সম্পূর্ণ অভিন্ন সারি থাকতে পারে না! (বাস্তব SQL টেবিল **Bag / Multiset** হওয়ায় `PRIMARY KEY` না দিলে ডুপ্লিকেট থাকতে পারে।)',
          'Order Independence & Atomicity: Relation-এ সারির ক্রম ও কলামের ক্রম **অপ্রাসঙ্গিক (irrelevant)**। প্রতিটি সেলের মান অবশ্যই **Atomic (অবিভাজ্য)** হতে হবে — কোনো অ্যারে বা নেস্টেড টেবিল নয় (First Normal Form)।',
          'NULL Value Semantics: `NULL` মানে শূন্য (`0`) বা ফাঁকা স্ট্রিং (`""`) নয়; বরং **"Unknown / Missing / Not Applicable"**। এটি ৩-মানযুক্ত লজিক (TRUE, FALSE, UNKNOWN) তৈরি করে।'
        ]
      },
      {
        heading: 'Keys Hierarchy: Superkey, Candidate, Primary, Alternate, Foreign, Composite & Surrogate',
        body: 'টাপল শনাক্তকরণ ও টেবিলগুলোর মধ্যে সম্পর্ক বজায় রাখতে Keys অপরিহার্য। ব্যাংক IT ও BUET CSE পরীক্ষায় Superkey সংখ্যা গণনা এবং Candidate Key চিহ্নিতকরণ অত্যন্ত জনপ্রিয় প্রশ্ন।',
        bullets: [
          'Superkey (SK): এক বা একাধিক অ্যাট্রিবিউটের যেকোনো সেট যা একটি Relation-এর প্রতিটি টাপলকে অনন্যভাবে শনাক্ত করে। এতে অপ্রয়োজনীয় (redundant) অতিরিক্ত অ্যাট্রিবিউট থাকতে পারে! (যেমন `{nid}` যদি SK হয়, তবে `{nid, name}`-ও SK)।',
          'Candidate Key (CK): একটি **Minimal Superkey** — অর্থাৎ যার কোনো প্রকৃত উপসেট (proper subset) Superkey নয়! একটি Relation-এ **একাধিক** Candidate Key থাকতে পারে (যেমন `{nid}`, `{passport_no}`, `{email}`)।',
          'Primary Key (PK): ডাটাবেস ডিজাইনার কর্তৃক নির্বাচিত **ঠিক ১টি** Candidate Key যা টেবিলের প্রধান শনাক্তকারী। এটি অবশ্যই **UNIQUE এবং NOT NULL** হবে (Entity Integrity)।',
          'Alternate Key (Secondary Key): নির্বাচিত Primary Key বাদে অবশিষ্ট সব Candidate Key-কে **Alternate Key** বলে (`AK = CK − {PK}`)। যেমন `{nid}` PK হলে `{email}` ও `{passport_no}` হলো Alternate Key।',
          'Foreign Key (FK): এক টেবিলের একটি অ্যাট্রিবিউট (বা সেট) যা অন্য (বা একই!) টেবিলের **Primary Key (বা Candidate Key/UNIQUE)**-কে রেফারেন্স করে। সতর্কতা: FK-এর মান ডুপ্লিকেট হতে পারে এবং `NULL`-ও হতে পারে (যদি `NOT NULL` না দেওয়া হয়)!',
          'Composite Key, Prime Attribute ও Surrogate Key: একাধিক কলাম মিলে গঠিত Key হলো **Composite Key**। যেকোনো Candidate Key-এর অন্তর্ভুক্ত অ্যাট্রিবিউট হলো **Prime Attribute** (বাকিগুলো **Non-Prime**)। কৃত্রিমভাবে তৈরি সিস্টেম Key (যেমন `UUID`, `AUTO_INCREMENT id`) হলো **Surrogate Key** — এটি কখনো পরিবর্তন হয় না।'
        ]
      },
      {
        heading: 'Integrity Constraints & Referential Actions (CASCADE, SET NULL, RESTRICT)',
        body: 'ডাটাবেস যেন কখনো অবৈধ বা অসামঞ্জস্যপূর্ণ অবস্থায় না পৌঁছায়, সেজন্য ৪ ধরনের Integrity Constraint প্রয়োগ করা হয়।',
        bullets: [
          'Domain Integrity: প্রতিটি কলামের মান তার নির্দিষ্ট ডেটা টাইপ, রেঞ্জ ও ফরম্যাটের মধ্যে থাকতে হবে (`INT`, `NOT NULL`, `CHECK (salary > 0)`, `DEFAULT`)।',
          'Entity Integrity Constraint: কোনো **Primary Key (বা Composite PK-এর কোনো অংশ!) কখনোই `NULL` হতে পারবে না!** কারণ `NULL` মান দিয়ে টাপল অনন্যভাবে শনাক্ত করা যায় না।',
          'Referential Integrity Constraint: Referencing (Child) টেবিলের Foreign Key মান হয় Referenced (Parent) টেবিলের কোনো **বিদ্যমান PK মানের** সাথে মিলবে, নতুবা **`NULL`** হবে।',
          'On Delete/Update `RESTRICT` / `NO ACTION` (ডিফল্ট): প্যারেন্ট সারিটি কোনো চাইল্ড সারি দ্বারা রেফারেন্সড থাকলে প্যারেন্ট মুছতে/আপডেট করতে **বাধা দেয় (error)** — সবচেয়ে নিরাপদ ব্যাংকিং ডিফল্ট!',
          'On Delete/Update `CASCADE`: প্যারেন্ট সারি মুছলে বা PK আপডেট হলে স্বয়ংক্রিয়ভাবে সংশ্লিষ্ট **সব চাইল্ড সারিও** মুছে যাবে বা আপডেট হবে। (ভুল করে `Department` মুছলে পুরো ডিপার্টমেন্টের `Employee` মুছে যাওয়ার ঝুঁকি!)',
          'On Delete/Update `SET NULL` ও `SET DEFAULT`: প্যারেন্ট মুছলে চাইল্ডের FK কলামে স্বয়ংক্রিয়ভাবে **`NULL`** (nullable হলে) বা একটি ডিফল্ট মান বসে — চাইল্ড সারি অক্ষত থাকে।'
        ]
      },
      {
        heading: 'Relational Algebra Fundamentals: Core Unary & Binary Set Operators (σ, π, ρ, ∪, ∩, −, ×)',
        body: 'Relational Algebra (RA) হলো একটি **Procedural** কুয়েরি ভাষা — এটি কেবল "কী চাই" নয়, বরং "কীভাবে গণনা করতে হবে" সেই অপারেটরের ক্রম বর্ণনা করে। কুয়েরি অপটিমাইজার অভ্যন্তরীণভাবে SQL-কে RA ট্রি-তে রূপান্তর করে!',
        diagram: 'fig-db-rel-algebra',
        bullets: [
          'Selection `σ_p(R)` (Horizontal Subset): শর্ত `p` সত্য এমন **সারিগুলো** বাছাই করে। ডিগ্রি অপরিবর্তিত (`deg(R)`), সারি সংখ্যা `0 ≤ card ≤ ∣R∣`। কমিউটেটিভ: `σ_p1(σ_p2(R)) = σ_p2(σ_p1(R))`।',
          'Projection `π_L(R)` (Vertical Subset): তালিকা `L`-এর **কলামগুলো** বাছাই করে এবং **স্বয়ংক্রিয়ভাবে ডুপ্লিকেট টাপল মুছে দেয়**! (SQL `SELECT DISTINCT L FROM R`-এর সমতুল্য, শুধু `SELECT` নয়!)।',
          'Rename `ρ_x(R)` বা `ρ_x(A1,...,An)(R)`: রিলেশন ও কলামের নাম পরিবর্তন করে — Self-join-এর জন্য অপরিহার্য।',
          'Set Union `R ∪ S`, Intersection `R ∩ S` & Difference `R − S`: এগুলো কেবল **Union-Compatible** রিলেশনে প্রযোজ্য — (১) একই **Degree** (কলাম সংখ্যা সমান) এবং (২) অনুরূপ কলামের **Domain সামঞ্জস্যপূর্ণ**। (মনে রেখো: `R ∩ S = R − (R − S)`!)।',
          'Fundamental (Minimal) 6 Operators vs Derived Operators: কেবল ৬টি মৌলিক অপারেটর (`σ, π, ρ, ∪, −, ×`) দিয়ে সব RA কুয়েরি লেখা যায়। আর `∩`, সব ধরনের **Join (`⋈`)**, ও **Division (`÷`)** হলো **Derived Operators**।',
          'Cartesian Product `R × S`: `R`-এর প্রতিটি টাপলের সাথে `S`-এর প্রতিটি টাপল জোড়া লাগায়। ডিগ্রি = `deg(R) + deg(S)`, কার্ডিনালিটি = `∣R∣ × ∣S∣`। এর সাথে `σ` যোগ করলেই Join তৈরি হয়!'
        ]
      },
      {
        heading: 'Joins & Division Operator (`÷`): Universal Quantification ("FOR ALL")',
        body: 'পরীক্ষায় সবচেয়ে সূক্ষ্ম ও উচ্চ-নম্বরের Relational Algebra প্রশ্ন আসে Join-এর প্রকারভেদ, Outers Joins এবং **Division (`R ÷ S`)** অপারেটর থেকে।',
        bullets: [
          'Theta Join `R ⋈_θ S`: `σ_θ(R × S)`-এর সমতুল্য, যেখানে `θ` হলো যেকোনো তুলনামূলক শর্ত (`<, ≤, >, ≥, ≠, =`)। শর্তে কেবল **`=`** থাকলে তাকে **Equi-Join** বলে (এতে উভয় টেবিলের সমান কলাম দুবারই থাকে)।',
          'Natural Join `R ⋈ S` (Default): সমনামের সব কলামের ওপর Equi-Join করে এবং ডুপ্লিকেট কলাম **একবারই রাখে**! কোনো সাধারণ কলাম না থাকলে এটি `R × S` (Cartesian Product)-এ পরিণত হয়!',
          'Outer Joins (`⟕`, `⟖`, `⟗`): আনম্যাচড টাপল হারানো ঠেকাতে অ-মিলে যাওয়া কলামে **`NULL`** বসিয়ে রাখে — **Left Outer (`R ⟕ S`)**, **Right Outer (`R ⟖ S`)**, ও **Full Outer (`R ⟗ S`)**।',
          'Semi-Join (`R ⋉ S`) & Anti-Join (`R ▷ S`): `R ⋉ S = π_R(R ⋈ S)` কেবল `R`-এর সেই সারিগুলো ফেরত দেয় যাদের `S`-এ ম্যাচ আছে (ডিস্ট্রিবিউটেড DB-তে নেটওয়ার্ক ট্রাফিক কমায়); Anti-Join ফেরত দেয় যাদের ম্যাচ **নেই**।',
          'Division Operator `R(A, B) ÷ S(B)`: **"For ALL"** বা সর্বজনীন কুয়েরির জন্য ব্যবহৃত হয় (যেমন *"যে গ্রাহকের ব্যাংকের **সব** শাখায় অ্যাকাউন্ট আছে"*)! এর ফলাফল হলো `A`-এর সেই মানগুলো যা `S`-এর **প্রতিটি** `b ∈ S`-এর সাথে জোড়া বেঁধে `R`-এ উপস্থিত আছে।',
          'Division Identity (5 Core Ops দিয়ে প্রকাশ): `R ÷ S = π_A(R) − π_A((π_A(R) × S) − R)`! এই সূত্রটি BUET CSE ও BB AP লিখিত পরীক্ষায় সরাসরি প্রমাণ/প্রয়োগ করতে আসে!'
        ]
      },
      {
        heading: 'Tuple & Domain Relational Calculus (TRC, DRC), Safety & Expressive Power',
        body: 'Relational Calculus হলো **Non-Procedural (Declarative)** ভাষা — এখানে কেবল *"কী ফলাফল চাই"* তা Predicate Logic (`∀`, `∃`, `¬`, `∧`, `∨`, `→`) দিয়ে বলা হয়, কীভাবে খুঁজবে তা বলা হয় না।',
        bullets: [
          'Tuple Relational Calculus (TRC): `{ t | P(t) }`, যেখানে `t` হলো একটি **tuple variable** এবং `P(t)` হলো লজিক্যাল সূত্র। যেমন `Salary > 50000` কর্মীদের নাম: `{ t | ∃e ∈ Employee (e.salary > 50000 ∧ t.name = e.name) }`। (SQL-এর ভিত্তি হলো TRC!)',
          'Domain Relational Calculus (DRC): `{ <x1, x2, ..., xn> | P(x1, x2, ..., xn) }`, যেখানে `xi` হলো ব্যক্তিগত **domain/attribute variable**। (Query-By-Example / QBE-এর ভিত্তি হলো DRC!)',
          'Free vs Bound Variables: `∃` বা `∀` কোয়ান্টিফায়ার দ্বারা আবদ্ধ ভ্যারিয়েবল হলো **Bound**, এবং বাকিগুলো **Free**। একটি কুয়েরি ফর্মুলায় কেবল আউটপুটে প্রকাশিত ভ্যারিয়েবলগুলোই Free থাকে।',
          'Universal Quantifier Conversion: `∀x P(x) ≡ ¬∃x (¬P(x))` এবং ইমপ্লিকেশন `A → B ≡ ¬A ∨ B`। SQL-এ সরাসরি `∀` নেই বলে ডাবল `NOT EXISTS` দিয়েই "FOR ALL" কুয়েরি লেখা হয়!',
          'Unsafe vs Safe Expressions: `{ t | ¬(t ∈ Employee) }` একটি **Unsafe Expression** — কারণ এটি অসীম (infinite) সংখ্যক টাপল ফেরত দিতে পারে যা ডাটাবেসেই নেই! **Safe Expression** নিশ্চিত করে যে প্রতিটি আউটপুট মান অবশ্যই ফর্মুলার **Active Domain `dom(φ)`**-এর অন্তর্ভুক্ত (সসীম ফলাফল)।',
          'Codd’s Theorem (Relational Completeness): **Relational Algebra ≡ Safe TRC ≡ Safe DRC** — এদের প্রকাশক্ষমতা (expressive power) সম্পূর্ণ সমান! তবে খাঁটি RA/TRC-তে Aggregate (`SUM`, `AVG`), Grouping, বা **Transitive Closure** (Recursive query যেমন `ancestor`) প্রকাশ করা **যায় না**!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Complete Keys Hierarchy & Integrity Role in Relational Databases',
        headers: ['Key Type', 'Minimality', 'Duplicates Allowed?', 'NULL Allowed?', 'Count per Table', 'Primary Purpose'],
        rows: [
          ['Superkey (SK)', 'Not required', 'No (unique tuple)', 'Not for PK basis', '1 to 2^n − 1 (many)', 'Any identifying column set'],
          ['Candidate Key (CK)', 'Yes (minimal SK)', 'No', 'No (if chosen PK)', '≥ 1 (one or more)', 'Pool of minimal unique IDs'],
          ['Primary Key (PK)', 'Yes (1 chosen CK)', 'No (strict)', 'No (Entity Integrity)', 'Exactly 1', 'Main tuple identifier & index'],
          ['Alternate Key (AK)', 'Yes (CK − PK)', 'No (UNIQUE)', 'Usually No / 1 NULL', '0 or more', 'Backup unique constraint'],
          ['Foreign Key (FK)', 'Matches ref. key', 'Yes (1:N allowed)', 'Yes (unless NOT NULL)', '0 or more', 'Enforces Referential Integrity'],
          ['Composite Key', 'Depends (if CK)', 'No', 'No part can be NULL', '0 or more', 'Multi-column identifier'],
          ['Surrogate Key', 'Yes (single col)', 'No', 'No', '0 or 1 (design choice)', 'Immutable system ID (UUID/seq)'],
          ['Prime Attribute', 'Member of any CK', 'Independently Yes', 'No (in PK)', '1 to n columns', 'Critical for 2NF/3NF/BCNF checks']
        ]
      },
      {
        title: 'Table 2.2: Relational Algebra Operators — Symbol, Type, Output Degree & Cardinality Bounds',
        headers: ['Operator', 'Symbol', 'Category', 'Output Degree', 'Min Rows (∣R∣=m, ∣S∣=n)', 'Max Rows'],
        rows: [
          ['Selection', 'σ_p(R)', 'Fundamental Unary', 'deg(R)', '0', 'm'],
          ['Projection', 'π_L(R)', 'Fundamental Unary', '∣L∣', '1 (if m>0) else 0', 'm (deduplicated)'],
          ['Rename', 'ρ_x(R)', 'Fundamental Unary', 'deg(R)', 'm', 'm'],
          ['Union', 'R ∪ S', 'Fundamental Binary', 'deg(R) = deg(S)', 'max(m, n)', 'm + n'],
          ['Difference', 'R − S', 'Fundamental Binary', 'deg(R) = deg(S)', 'max(0, m − n)', 'm'],
          ['Cartesian Product', 'R × S', 'Fundamental Binary', 'deg(R) + deg(S)', 'm × n', 'm × n'],
          ['Intersection', 'R ∩ S', 'Derived Binary', 'deg(R) = deg(S)', '0', 'min(m, n)'],
          ['Natural Join', 'R ⋈ S', 'Derived Binary', 'a + b − ∣common∣', '0', 'm × n'],
          ['Left Outer Join', 'R ⟕ S', 'Extended Binary', 'a + b − ∣common∣', 'm', 'm × n'],
          ['Division', 'R(A,B) ÷ S(B)', 'Derived Binary', 'deg(R) − deg(S)', '0', '⌊m / n⌋ (if n>0)']
        ]
      },
      {
        title: 'Table 2.3: Referential Integrity Actions (ON DELETE / ON UPDATE) & RA vs TRC vs DRC Comparison',
        headers: ['Feature / Action', 'Parent Deleted Behavior', 'Child Table Impact', 'Safety / Risk Profile', 'Classic Bank / Exam Use Case', 'SQL / Logic Keyword'],
        rows: [
          ['RESTRICT / NO ACTION', 'Rejects delete if ref exists', 'Unchanged (error raised)', 'Safest default', 'Cannot delete Branch w/ Accounts', 'ON DELETE RESTRICT'],
          ['CASCADE', 'Deletes parent row', 'Auto-deletes matching children', 'High accidental-loss risk', 'Delete Loan → delete Loan_Alerts', 'ON DELETE CASCADE'],
          ['SET NULL', 'Deletes parent row', 'Sets child FK = NULL', 'Requires nullable FK', 'Emp leaves → mgr_id = NULL', 'ON DELETE SET NULL'],
          ['SET DEFAULT', 'Deletes parent row', 'Sets child FK = default', 'Default must exist in Parent', 'Reassign tickets to Default_Queue', 'ON DELETE SET DEFAULT'],
          ['Relational Algebra', 'Procedural query tree', 'Operator sequence', 'Query optimizer IR', 'π, σ, ⋈, ÷ optimizations', 'How to compute'],
          ['TRC', 'Non-procedural tuples', 'Tuple variable t', 'Basis of SQL', 'Safe { t | P(t) }', 'What to retrieve (tuples)'],
          ['DRC', 'Non-procedural attrs', 'Domain variables x_i', 'Basis of QBE', 'Safe { <x,y> | P(x,y) }', 'What to retrieve (values)'],
          ['Unsafe Calculus', 'Unbounded output risk', 'Infinite tuples possible', 'Forbidden in real DBMS', '{ t | ¬(t ∈ Emp) }', 'Violates Active Domain']
        ]
      }
    ],
    formulas: [
      {
        name: 'Max Superkeys with Single-Column Candidate Key',
        eq: 'N_SK = 2^(n − 1)   (for n attributes, 1 single-col CK)',
        note: 'Every subset of the remaining (n − 1) attributes combined with the CK forms a valid Superkey.'
      },
      {
        name: 'Inclusion-Exclusion Superkeys with Two Single-Column CKs',
        eq: 'N_SK = 2^(n − 1) + 2^(n − 1) − 2^(n − 2) = 3 × 2^(n − 2)',
        note: 'Subtracts the double-counted superkeys that contain BOTH candidate keys (n ≥ 2).'
      },
      {
        name: 'Max Superkeys with One Composite Candidate Key of Size k',
        eq: 'N_SK = 2^(n − k)',
        note: 'All remaining (n − k) attributes can independently be included or excluded.'
      },
      {
        name: 'Cartesian Product Degree & Cardinality',
        eq: 'deg(R × S) = deg(R) + deg(S)   |   ∣R × S∣ = ∣R∣ × ∣S∣',
        note: 'Always multiplies row counts unconditionally — missing JOIN ON creates catastrophic blowup.'
      },
      {
        name: 'Natural Join Cardinality (FK → PK, No NULLs)',
        eq: '∣R ⋈ S∣ = ∣R∣   (if R.fk references S.pk and R.fk ≠ NULL)',
        note: 'Every row of R matches exactly 1 row of S; general unconstrained Natural Join ranges from 0 to ∣R∣ × ∣S∣.'
      },
      {
        name: 'Set Intersection via Difference',
        eq: 'R ∩ S = R − (R − S)',
        note: 'Proves Intersection is a derived operator built from Fundamental Set Difference.'
      },
      {
        name: 'Division Operator Quotient (5 Fundamental Ops)',
        eq: 'R(A, B) ÷ S(B) = π_A(R) − π_A((π_A(R) × S) − R)',
        note: 'Computes every A paired with ALL B values in S; maximum output rows = ⌊∣R∣ / ∣S∣⌋ when ∣S∣ > 0.'
      },
      {
        name: 'Theta Join Equivalence',
        eq: 'R ⋈_θ S = σ_θ(R × S)',
        note: 'Equi-join uses equality (=); Natural join further removes duplicate identically-named columns.'
      },
      {
        name: 'Outer Join Cardinality Bounds',
        eq: '∣R ⟕ S∣ ≥ ∣R∣   |   ∣R ⟖ S∣ ≥ ∣S∣   |   ∣R ⟗ S∣ ≥ max(∣R∣, ∣S∣)',
        note: 'Maximum cardinality for all three outer joins can still reach ∣R∣ × ∣S∣ if keys repeat heavily.'
      },
      {
        name: 'Universal Quantifier Negation Equivalence (TRC/SQL)',
        eq: '∀x P(x) ≡ ¬∃x (¬P(x))',
        note: 'Directly translates "for all" statements into SQL double NOT EXISTS queries.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 2.1: Counting Superkeys with Inclusion-Exclusion',
        problem: 'A relation `R(A, B, C, D, E)` has `n = 5` attributes. Find the exact number of Superkeys in each independent case: (a) Only CK is `{A}`, (b) Only CK is `{A, B}`, (c) CKs are `{A}` and `{B}`, (d) CKs are `{A, B}` and `{A, C}`.',
        steps: `Given Data:
Total attributes \`n = 5\` (\`A, B, C, D, E\`)

Step 1 (Case a — Single CK \`{A}\`, size \`k = 1\`):
\`N_SK = 2^(5 − 1) = 2^4\` = ==16==

Step 2 (Case b — Single Composite CK \`{A, B}\`, size \`k = 2\`):
\`N_SK = 2^(5 − 2) = 2^3\` = ==8==

Step 3 (Case c — Two CKs \`{A}\` and \`{B}\`):
Inclusion-Exclusion: \`∣SK(A) ∪ SK(B)∣ = ∣SK(A)∣ + ∣SK(B)∣ − ∣SK(AB)∣\`
\`= 2^4 + 2^4 − 2^3 = 16 + 16 − 8\` = ==24==

Step 4 (Case d — Two Overlapping CKs \`{A, B}\` and \`{A, C}\`):
Union of both CKs is \`{A, B, C}\` (size 3)!
\`= ∣SK(AB)∣ + ∣SK(AC)∣ − ∣SK(ABC)∣ = 2^(5−2) + 2^(5−2) − 2^(5−3)\`
\`= 8 + 8 − 4\` = ==12==

Answer: (a) ==16==, (b) ==8==, (c) ==24==, (d) ==12==`,
        shortcut: 'সূত্রটি সর্বদা মনে রাখো: ২টি CK `X` ও `Y`-এর সুপারকি = `2^(n−∣X∣) + 2^(n−∣Y∣) − 2^(n−∣X∪Y∣)`! কখনো `∣X∣ + ∣Y∣` নিবে না — ওভারল্যাপ হলে **Union** নিতে হয়!'
      },
      {
        title: 'Example 2.2: Step-by-Step Relational Algebra Division (`R ÷ S`)',
        problem: 'Given `Enrollment(stud_id, course_id)` = `{(S1, C1), (S1, C2), (S1, C3), (S2, C1), (S2, C3), (S3, C1), (S3, C2)}` and `Core(course_id)` = `{(C1), (C2)}`, compute `Enrollment ÷ Core` using the 5 fundamental operators formula.',
        diagram: 'fig-db-rel-algebra',
        steps: `Given Data:
\`R = Enrollment\` (7 tuples), \`S = Core = {C1, C2}\` (2 tuples)
Formula: \`R ÷ S = π_stud_id(R) − π_stud_id((π_stud_id(R) × S) − R)\`

Step 1 (All Candidate Students \`π_stud_id(R)\`):
\`T1 = {S1, S2, S3}\`

Step 2 (All Required Pairs \`T1 × S\`):
\`T2 = {(S1,C1), (S1,C2), (S2,C1), (S2,C2), (S3,C1), (S3,C2)}\` (6 pairs)

Step 3 (Missing Pairs \`T2 − R\`):
\`T3 = {(S2, C2)}\` (শুধু S2-এর C2 করা হয়নি!)

Step 4 (Disqualified Students \`π_stud_id(T3)\`):
\`T4 = {S2}\`

Step 5 (Subtract Disqualified from All Candidates \`T1 − T4\`):
\`{S1, S2, S3} − {S2}\` = =={S1, S3}==

Check: \`S1\` has C1, C2, C3 (✓ contains C1 & C2); \`S2\` lacks C2 (✗); \`S3\` has C1, C2 (✓).
Max possible bound check: \`⌊[[∣R∣|∣S∣]]⌋ = ⌊[[7|2]]⌋ = 3 ≥ 2\` (✓).

Answer: \`Enrollment ÷ Core\` = =={S1, S3}==`,
        shortcut: 'দ্রুত পদ্ধতি: প্রতিটি `stud_id`-এর জন্য চেক করো তার কোর্স সেটটি `S = {C1, C2}`-এর **Superset** কি না! এখানে `S1 ⊇ {C1,C2}` ও `S3 ⊇ {C1,C2}`, তাই সরাসরি `{S1, S3}`!'
      },
      {
        title: 'Example 2.3: Join & Set Operator Row Count Bounds',
        problem: 'Relation `R(a, b)` has `m = 10` rows and `S(b, c)` has `n = 4` rows. Attribute `b` is unique (non-null PK) in `S` and a nullable FK in `R` (where 2 rows of `R` have `b = NULL`). Find exact row counts for: (a) `R × S`, (b) `R ⋈ S` (Natural Join), (c) `R ⟕ S` (Left Outer), (d) `R ⟖ S` (Right Outer) assuming 3 of 4 rows in `S` are referenced by `R`.',
        steps: `Given Data:
\`∣R∣ = 10\` (8 non-null FKs matching 3 distinct keys of \`S\`, 2 rows with \`b = NULL\`)
\`∣S∣ = 4\` (3 matched, 1 unmatched)

Step 1 (Cartesian Product \`R × S\`):
\`10 × 4\` = ==40 rows== (degree = 4: \`a, R.b, S.b, c\`)

Step 2 (Natural Join \`R ⋈ S\`):
\`NULL\` কখনো ম্যাচ করে না! কেবল 8টি non-null FK সারি \`S\`-এর ঠিক ১টি করে সারির সাথে মিলে।
\`∣R ⋈ S∣\` = ==8 rows== (degree = 3: \`a, b, c\`)

Step 3 (Left Outer Join \`R ⟕ S\`):
8 matched rows + 2 unmatched \`R\` rows (with \`c = NULL\`) = ==10 rows==

Step 4 (Right Outer Join \`R ⟖ S\`):
8 matched rows + 1 unmatched \`S\` row (with \`a = NULL\`) = ==9 rows==

Answer: (a) ==40==, (b) ==8==, (c) ==10==, (d) ==9==`,
        shortcut: 'সূত্র: `∣R ⟕ S∣ = ∣matched∣ + ∣unmatched R∣`, আর `∣R ⟖ S∣ = ∣matched∣ + ∣unmatched S∣`! এখানে `8+2=10` ও `8+1=9`!'
      },
      {
        title: 'Example 2.4: Translating English Query into RA, TRC & DRC',
        problem: 'Given `Customer(cid, cname, city)` and `Account(ano, cid, branch, balance)`, write the query *"Find the names of customers who live in Dhaka AND have an account balance > 50000"* in (a) Relational Algebra, (b) Safe TRC, and (c) Safe DRC.',
        steps: `Given Data:
Schemas: \`Customer(cid, cname, city)\`, \`Account(ano, cid, branch, balance)\`

Step 1 (Relational Algebra — Push Selection Down Early!):
\`π_cname( σ_city='Dhaka'(Customer) ⋈ σ_balance>50000(Account) )\`
(এখানে প্রাকৃতিক জয়েন \`cid\` কলামে ঘটে; আগেই \`σ\` প্রয়োগ করায় মধ্যবর্তী টাপল কমে যায়!)

Step 2 (Tuple Relational Calculus — TRC):
\`{ t | ∃c ∈ Customer ∃a ∈ Account (c.city = 'Dhaka' ∧ a.balance > 50000 ∧ c.cid = a.cid ∧ t.cname = c.cname) }\`

Step 3 (Domain Relational Calculus — DRC):
\`{ <cn> | ∃id ∃ct ∃an ∃br ∃bal ( <id, cn, ct> ∈ Customer ∧ <an, id, br, bal> ∈ Account ∧ ct = 'Dhaka' ∧ bal > 50000 ) }\`

Answer: All 3 languages return the identical ==set of Dhaka customer names with balance > 50000==`,
        shortcut: 'TRC-তে ভ্যারিয়েবল হলো পুরো সারি (`c`, `a`), আর DRC-তে প্রতিটি কলামের জন্য আলাদা ভ্যারিয়েবল (`id, cn, ct, ...`) — লিখিত পরীক্ষায় `∃` কোয়ান্টিফায়ার বাদ দিলে Unsafe হয়ে নম্বর কাটা যায়!'
      },
      {
        title: 'Example 2.5: Referential Integrity Cascade vs Restrict Trace',
        problem: 'Parent `Branch(bcode PK)` has `{B1, B2}`. Child `Account(ano PK, bcode FK)` has `{(A1, B1), (A2, B1), (A3, B2)}` and Child `Loan(lno PK, bcode FK)` has `{(L1, B1)}`. Trace the exact result of executing `DELETE FROM Branch WHERE bcode = \'B1\';` under: (a) `RESTRICT`, (b) `CASCADE` on both, and (c) `SET NULL` on `Account` and `CASCADE` on `Loan`.',
        steps: `Given Data:
\`Branch = {B1, B2}\`, \`Account = {(A1, B1), (A2, B1), (A3, B2)}\`, \`Loan = {(L1, B1)}\`

Step 1 (Under \`RESTRICT\`):
\`B1\` is referenced by \`A1, A2\` and \`L1\` → operation **aborted (ERROR)**!
Remaining: \`Branch = 2\`, \`Account = 3\`, \`Loan = 1\` (কোনো পরিবর্তন নেই!)

Step 2 (Under \`CASCADE\` on both):
Deleting \`B1\` cascades to delete \`(A1, B1)\`, \`(A2, B1)\`, and \`(L1, B1)\`!
Remaining: \`Branch = {B2}\` (1), \`Account = {(A3, B2)}\` (1), \`Loan = ∅\` (0)

Step 3 (Under \`SET NULL\` on \`Account\` & \`CASCADE\` on \`Loan\`):
\`B1\` deleted; \`A1, A2\` survive with \`bcode = NULL\`; \`L1\` is deleted!
Remaining: \`Branch = 1\`, \`Account = 3\` (2 have \`NULL\`), \`Loan = 0\`

Answer: (a) ==ERROR (2, 3, 1)==, (b) ==(1, 1, 0)==, (c) ==(1, 3, 0)==`,
        shortcut: 'ব্যাংক কোর সিস্টেমে কখনোই Financial টেবিলে `ON DELETE CASCADE` ব্যবহার করা হয় না — সর্বদা **`RESTRICT`** বা Soft Delete (`is_active = 0`) ব্যবহৃত হয়!'
      }
    ],
    setterTraps: [
      'Relational Algebra Projection Duplicate Trap: RA-এর Projection `π_L(R)` স্বয়ংক্রিয়ভাবে ডুপ্লিকেট টাপল মুছে দেয় (Set semantics)! কিন্তু SQL-এর `SELECT L FROM R` ডুপ্লিকেট রাখে — তাই সমতুল্য SQL হলো `SELECT DISTINCT L FROM R`!',
      'Natural Join No-Common-Attribute Trap: দুটি টেবিলে কোনো সমনামের কলাম না থাকলে Natural Join `R ⋈ S` এরর দেয় না, বরং নীরবে Cartesian Product `R × S` রিটার্ন করে!',
      'Composite PK NULL Trap: Entity Integrity অনুযায়ী শুধু পুরো Composite PK নয়, এর কোনো **একটি কলামও** `NULL` হতে পারবে না! কিন্তু Foreign Key-তে `NULL` অনুমোদিত (যদি `NOT NULL` না থাকে)।',
      'Degree vs Cardinality Trap: Degree = কলাম সংখ্যা (Arity), Cardinality = সারি সংখ্যা (Tuples)। `R × S`-এ Degree **যোগ** হয় (`a + b`), Cardinality **গুণ** হয় (`m × n`)!',
      'Overlapping Candidate Keys Superkey Count Trap: `{A,B}` ও `{A,C}` দুটি CK হলে ছেদ অংশের সাইজ `∣AB ∪ AC∣ = 3`, `4` নয়! তাই বিয়োগ করতে হয় `2^(n−3)`, `2^(n−4)` নয়।',
      'Safe vs Unsafe Calculus Trap: TRC-তে `{ t | ¬(t ∈ R) }` দেখতে সাধারণ মনে হলেও এটি **Unsafe** (অসীম আউটপুট)। এবং খাঁটি RA/TRC/DRC-তে `AVG`/`SUM`/`GROUP BY` বা Recursive Transitive Closure লেখা যায় না!'
    ],
    uncommonFramework: 'যেকোনো আনকমন Relational Algebra, Keys বা Calculus সমস্যার ৪-ধাপ অ্যাটাক ফ্রেমওয়ার্ক: (১) স্কীমা ও সীমা শনাক্ত করো — Degree, Cardinality, PK/FK ও NULL আছে কি না তা লিখে ফেলো; (২) সঠিক অপারেটর বেছে নাও — সারি ফিল্টার (`σ`), কলাম + deduplicate (`π`), সব শর্ত/Universal ("for all" → `÷`), অ-মিলে যাওয়া সারি রক্ষা (`⟕`/`⟖`/`⟗`), নাম বদল (`ρ`); (৩) কার্ডিনালিটি ও ডুপ্লিকেট যাচাই করো — `σ` এর পর কত সারি, `π` ডুপ্লিকেট কাটল কি না, `×` নাকি Natural Join (`∣common∣`); (৪) Calculus প্রশ্ন হলে Free/Bound ভ্যারিয়েবল, `∃`/`∀` এবং Active Domain Safety চেক করো।',
    mcqs: [
      {
        q: 'In the Relational Model, the number of attributes (columns) in a relation is called its:',
        options: ['Cardinality', 'Degree (Arity)', 'Domain', 'Tuple count'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'কলাম সংখ্যা = ==Degree (Arity)== এবং সারি সংখ্যা = Cardinality।'
      },
      {
        q: 'Which constraint guarantees that NO attribute of a Primary Key (including any part of a composite PK) can hold a NULL value?',
        options: ['Domain Integrity', 'Entity Integrity', 'Referential Integrity', 'Semantic Integrity'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Entity Integrity Constraint== বাধ্যতামূলক করে যে PK বা তার কোনো অংশ কখনোই `NULL` হবে না।'
      },
      {
        q: 'A minimal superkey is formally defined as a:',
        options: ['Foreign Key', 'Surrogate Key', 'Candidate Key', 'Secondary Key'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'যার কোনো প্রকৃত উপসেট Superkey নয় এমন ন্যূনতম Superkey-কে ==Candidate Key== বলে।'
      },
      {
        q: 'Can a Foreign Key column contain duplicate values or NULL values (assuming no extra UNIQUE/NOT NULL constraints)?',
        options: [
          'Neither duplicates nor NULLs',
          'Duplicates allowed, NULLs forbidden',
          'NULLs allowed, duplicates forbidden',
          'Both duplicates and NULLs are allowed'
        ],
        ans: 3,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '1:N সম্পর্কে বহু চাইল্ড একই প্যারেন্টকে রেফার করে (duplicate OK), এবং partial participation-এ FK `NULL` হতে পারে → ==Both duplicates and NULLs are allowed==।'
      },
      {
        q: 'A relation R(A, B, C, D) has only one candidate key {A}. How many superkeys does R have?',
        options: ['4', '8', '15', '16'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Formula: `N_SK = 2^(n − k) = 2^(4 − 1) = 2^3` = ==8==।'
      },
      {
        q: 'A relation R(A, B, C, D) has two candidate keys {A} and {B}. How many superkeys does R have?',
        options: ['8', '10', '12', '16'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Inclusion-Exclusion: `2^(4−1) + 2^(4−1) − 2^(4−2) = 8 + 8 − 4` = ==12==।'
      },
      {
        q: 'Which of the following is NOT one of the 6 fundamental (primitive) operators of classic Relational Algebra?',
        options: ['Selection (σ)', 'Projection (π)', 'Set Difference (−)', 'Set Intersection (∩)'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '৬টি মৌলিক অপারেটর হলো `σ, π, ρ, ∪, −, ×`। ==Set Intersection (∩)== একটি **Derived** অপারেটর (`R ∩ S = R − (R − S)`)।'
      },
      {
        q: 'Which SQL query is strictly equivalent to the Relational Algebra expression `π_city(Customer)`?',
        options: [
          'SELECT city FROM Customer;',
          'SELECT DISTINCT city FROM Customer;',
          'SELECT ALL city FROM Customer;',
          'SELECT COUNT(city) FROM Customer;'
        ],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'RA-এর Projection `π` স্বয়ংক্রিয়ভাবে ডুপ্লিকেট টাপল মুছে দেয় (Set semantics); তাই সঠিক সমতুল্য ==`SELECT DISTINCT city FROM Customer;`=='
      },
      {
        q: 'Two relations R and S are said to be union-compatible when:',
        options: [
          'They have the same number of rows',
          'They share the same Primary Key name',
          'They have the same degree and compatible corresponding domains',
          'They belong to the same tablespace'
        ],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: '`∪`, `∩`, `−`-এর জন্য উভয় রিলেশনের **সমান কলাম সংখ্যা (degree)** এবং অনুরূপ কলামের **সামঞ্জস্যপূর্ণ ডোমেইন** থাকতে হবে।'
      },
      {
        q: 'If relation R has degree 3 and 5 rows, and S has degree 4 and 6 rows, what are the degree and cardinality of `R × S`?',
        options: ['Degree 7, Cardinality 11', 'Degree 12, Cardinality 30', 'Degree 7, Cardinality 30', 'Degree 12, Cardinality 11'],
        ans: 2,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '`deg(R × S) = 3 + 4 = 7` এবং `∣R × S∣ = 5 × 6 = 30` → ==Degree 7, Cardinality 30==।'
      },
      {
        q: 'What does a Natural Join `R ⋈ S` produce when R and S have NO common attribute names?',
        options: ['An empty relation', 'A syntax error', 'The Cartesian product R × S', 'Only NULL rows'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'সাধারণ কলাম না থাকলে শর্ত `θ` শূন্য-সত্য (vacuously true) হয়, তাই Natural Join ==`R × S` (Cartesian Product)== ফেরত দেয়!'
      },
      {
        q: 'Which Relational Algebra operator directly answers "FOR ALL" queries (e.g., customers with accounts at ALL branches)?',
        options: ['Intersection (∩)', 'Natural Join (⋈)', 'Division (÷)', 'Anti-Join (▷)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সর্বজনীন কোয়ান্টিফিকেশন ("FOR ALL") প্রকাশে ==Division (`÷`)== অপারেটর ব্যবহৃত হয়।'
      },
      {
        q: 'If `∣R(A, B)∣ = 15` and `∣S(B)∣ = 4`, what is the MAXIMUM possible number of tuples in `R ÷ S`?',
        options: ['0', '3', '4', '11'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Formula: `max(∣R ÷ S∣) = ⌊[[∣R∣|∣S∣]]⌋ = ⌊[[15|4]]⌋` = ==3==।'
      },
      {
        q: 'What is the minimum possible number of tuples in a Left Outer Join `R ⟕ S` if `∣R∣ = 12` and `∣S∣ = 20`?',
        options: ['0', '12', '20', '32'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`R ⟕ S` বাম টেবিল `R`-এর **সব** টাপল সংরক্ষণ করে (ম্যাচ না হলে `NULL`সহ) → ন্যূনতম `∣R∣` = ==12==।'
      },
      {
        q: 'Which referential integrity action automatically deletes matching child rows when a parent row is deleted?',
        options: ['ON DELETE RESTRICT', 'ON DELETE SET NULL', 'ON DELETE CASCADE', 'ON DELETE NO ACTION'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==`ON DELETE CASCADE`== প্যারেন্ট মুছলে স্বয়ংক্রিয়ভাবে সংশ্লিষ্ট সব চাইল্ড সারিও মুছে ফেলে।'
      },
      {
        q: 'Which query language is non-procedural and uses tuple variables `{ t | P(t) }`, serving as the theoretical foundation of SQL?',
        options: ['Relational Algebra', 'Tuple Relational Calculus (TRC)', 'Domain Relational Calculus (DRC)', 'QBE'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'SQL-এর গাণিতিক ভিত্তি হলো ==Tuple Relational Calculus (TRC)==; QBE-এর ভিত্তি DRC এবং অপটিমাইজারের ভিত্তি RA।'
      },
      {
        q: 'The TRC expression `{ t | ¬(t ∈ Employee) }` is rejected in real DBMSs because it is:',
        options: ['Procedurally invalid', 'An unsafe expression producing potentially infinite tuples', 'Missing a projection', 'Violating union compatibility'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`Employee`-এ নেই এমন সম্ভাব্য টাপল সংখ্যা অসীম — এটি ==unsafe expression== কারণ Active Domain সীমাবদ্ধ নয়।'
      },
      {
        q: 'According to Codd’s Theorem, pure Relational Algebra has the EXACT same expressive power as:',
        options: [
          'Full SQL including Recursion and Aggregates',
          'Safe TRC and Safe DRC',
          'Unrestricted (Unsafe) TRC',
          'Turing Machines'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Codd’s Theorem: ==RA ≡ Safe TRC ≡ Safe DRC==। খাঁটি RA/TRC-তে Aggregate বা Recursion নেই।'
      },
      {
        q: 'Given R = {1, 2, 3, 4} and S = {3, 4, 5}, what is `R − (R − S)`?',
        options: ['{1, 2}', '{5}', '{3, 4}', '{1, 2, 3, 4, 5}'],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: '`R − S = {1, 2}`; এরপর `R − {1, 2} = {3, 4}` (যা `R ∩ S`-এর সমান) → =={3, 4}==।'
      },
      {
        q: 'Which operation CANNOT be expressed in basic Relational Algebra (without extensions)?',
        options: ['Set Intersection', 'Natural Join', 'Division', 'Transitive Closure (recursive supervisor chain)'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'মৌলিক RA-তে ফিক্সড-পয়েন্ট বা লুপ নেই বলে অনির্দিষ্ট গভীরতার ==Transitive Closure (recursive chain)== প্রকাশ করা যায় না।'
      }
    ],
    written: [
      {
        q: 'Define Superkey, Candidate Key, Primary Key, Alternate Key, Foreign Key, and Surrogate Key with a banking schema example. State the three fundamental integrity constraints and explain all four referential integrity actions (`RESTRICT`, `CASCADE`, `SET NULL`, `SET DEFAULT`).',
        marks: 15,
        framework: '1. Define all 6 keys clearly using Account/Customer example | 2. State Domain, Entity & Referential Integrity | 3. Contrast all 4 ON DELETE/UPDATE actions with banking safety note.',
        modelAnswer: `Step 1 (৬টি Key — \`Customer(cid, nid, email, name)\` ও \`Account(ano, cid, branch)\`):
• **Superkey:** অনন্যভাবে শনাক্ত করে এমন যেকোনো সেট (যেমন \`{cid}\`, \`{cid, name}\`, \`{nid, email}\`)।
• **Candidate Key:** ন্যূনতম Superkey — \`{cid}\`, \`{nid}\`, \`{email}\`।
• **Primary Key:** নির্বাচিত ঠিক ১টি CK (যেমন \`cid\`) — UNIQUE ও NOT NULL।
• **Alternate Key:** PK বাদে বাকি CK (\`nid\`, \`email\`)।
• **Foreign Key:** \`Account.cid\` যা \`Customer.cid\`-কে রেফার করে (ডুপ্লিকেট/NULL অনুমোদিত)।
• **Surrogate Key:** কৃত্রিম অপরিবর্তনীয় ID (যেমন \`AUTO_INCREMENT\` বা \`UUID\`)।

Step 2 (৩টি Integrity Constraint):
• **Domain:** অনুমোদিত ডেটা টাইপ/রেঞ্জ (\`CHECK (balance >= 0)\`)।
• **Entity:** PK (বা Composite PK-এর কোনো অংশ) কখনো \`NULL\` হবে না।
• **Referential:** চাইল্ড FK মান প্যারেন্টে বিদ্যমান থাকবে অথবা \`NULL\` হবে।

Step 3 (Referential Actions):
• \`RESTRICT\` (ব্যাংকিং ডিফল্ট): চাইল্ড থাকলে প্যারেন্ট ডিলিট ব্লক করে।
• \`CASCADE\`: প্যারেন্ট মুছলে সব চাইল্ডও মুছে যায় (অত্যন্ত ঝুঁকিপূর্ণ!)।
• \`SET NULL\`: প্যারেন্ট মুছলে চাইল্ড FK = \`NULL\`।
• \`SET DEFAULT\`: প্যারেন্ট মুছলে চাইল্ড FK ডিফল্ট মানে সেট হয়।`
      },
      {
        q: 'Given schemas `Depositor(cid, ano)`, `Account(ano, bname, balance)`, and `Branch(bname, city)`, write Relational Algebra expressions for: (a) Customers living/banking in Dhaka branches with balance > 100000, (b) Customers who have accounts at ALL branches in Dhaka, (c) Customers who have accounts in Dhaka OR Chittagong, and (d) Customers who have NO account in Chittagong.',
        marks: 15,
        diagram: 'fig-db-rel-algebra',
        framework: 'Use clean σ, π, ⋈, ÷, ∪, − notation and justify Division for part (b) and Set Difference for part (d).',
        modelAnswer: `Step 1 (a — Dhaka শাখায় balance > 100000 গ্রাহক):
\`π_cid( Depositor ⋈ σ_balance>100000(Account) ⋈ σ_city='Dhaka'(Branch) )\`

Step 2 (b — Dhaka-র **সব** শাখায় অ্যাকাউন্টধারী গ্রাহক — Division):
\`D_Cust = π_cid,bname(Depositor ⋈ Account)\`
\`D_Branches = π_bname(σ_city='Dhaka'(Branch))\`
∴ Result = ==\`D_Cust ÷ D_Branches\`==

Step 3 (c — Dhaka **অথবা** Chittagong শাখায় অ্যাকাউন্ট):
\`π_cid(Depositor ⋈ Account ⋈ σ_city='Dhaka' ∨ city='Chittagong'(Branch))\`

Step 4 (d — Chittagong-এ কোনো অ্যাকাউন্ট **নেই**):
\`All = π_cid(Depositor)\`
\`Ctg = π_cid(Depositor ⋈ Account ⋈ σ_city='Chittagong'(Branch))\`
∴ Result = ==\`All − Ctg\`==`
      },
      {
        q: 'Derive the Division operator `R(A, B) ÷ S(B)` using only the 5 fundamental Relational Algebra operators (`π`, `×`, `−`). Demonstrate its execution step-by-step on a small bank-loan table where `R` maps `(customer, loan_type)` and `S` lists `{Home, Auto}`.',
        marks: 10,
        framework: '1. Write exact formula | 2. Explain intuition of each sub-expression | 3. Trace on concrete 5-row R and 2-row S.',
        modelAnswer: `Step 1 (সূত্র — কেবল \`π, ×, −\` ব্যবহারে):
==\`R ÷ S = π_A(R) − π_A( (π_A(R) × S) − R )\`==

Step 2 (স্বজ্ঞাত ব্যাখ্যা):
• \`π_A(R)\`: সম্ভাব্য সব \`A\` মান (candidates)।
• \`π_A(R) × S\`: প্রতিটি প্রার্থী যদি \`S\`-এর সব মানের সাথে যুক্ত থাকত, তবে যে জোড়াগুলো থাকা উচিত ছিল।
• \`(π_A(R) × S) − R\`: বাস্তবে যে জোড়াগুলো **অনুপস্থিত**!
• \`π_A(...)\`: অযোগ্য (অন্তত ১টি মিসিং) \`A\` মানসমূহ — সব প্রার্থী থেকে এদের বাদ দিলেই ==Qualified A== পাওয়া যায়!

Step 3 (উদাহরণ ট্রেস):
\`R = {(C1, Home), (C1, Auto), (C1, Edu), (C2, Home), (C3, Auto)}\`, \`S = {Home, Auto}\`
• \`π_A(R) = {C1, C2, C3}\`
• Missing \`(π_A(R) × S) − R = {(C2, Auto), (C3, Home)}\`
• Disqualified = \`{C2, C3}\`
• Result = \`{C1, C2, C3} − {C2, C3}\` = =={C1}==`
      },
      {
        q: 'Compare Relational Algebra, Tuple Relational Calculus (TRC), and Domain Relational Calculus (DRC). What is meant by a "Safe Expression" in calculus? Give one safe and one unsafe TRC example, and briefly explain Codd’s Theorem.',
        marks: 10,
        framework: '1. Compare procedural vs non-procedural & tuple vs domain vars | 2. Define Active Domain & Safety | 3. Safe vs Unsafe TRC examples | 4. State Codd’s Theorem + limits.',
        modelAnswer: `Step 1 (RA বনাম TRC বনাম DRC):
• **RA:** Procedural ("কীভাবে"), অপারেটর ট্রি (\`σ, π, ⋈, ÷\`), কুয়েরি অপটিমাইজারে ব্যবহৃত।
• **TRC:** Non-Procedural ("কী"), Tuple variable \`{ t | P(t) }\`, SQL-এর ভিত্তি।
• **DRC:** Non-Procedural ("কী"), Domain/Column variable \`{ <x1..xn> | P }\`, QBE-এর ভিত্তি।

Step 2 (Safe Expression ও Active Domain):
একটি ক্যালকুলাস এক্সপ্রেশনকে **Safe** বলা হয় যদি এর প্রতিটি আউটপুট মান অবশ্যই ফর্মুলা ও ডাটাবেসের সসীম **Active Domain \`dom(φ)\`**-এর অন্তর্ভুক্ত হয় — ফলে ফলাফল সর্বদা সসীম!
• **Safe TRC:** \`{ t | t ∈ Account ∧ t.balance > 50000 }\` (সীমিত সারি)।
• **Unsafe TRC:** \`{ t | ¬(t ∈ Account) }\` (অসীম সম্ভাব্য অ্যাকাউন্ট — অগ্রহণযোগ্য!)।

Step 3 (Codd’s Theorem):
Codd প্রমাণ করেন **RA ≡ Safe TRC ≡ Safe DRC** (প্রকাশক্ষমতা সমান)। যে ভাষা RA-র সব অপারেশন প্রকাশ করতে পারে তাকে **Relationally Complete** বলে — তবে এতে Aggregate বা Recursion অন্তর্ভুক্ত নয়।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: SQL Command Families, Logical Execution Order, NULL Logic, Aggregates, Joins & Set Operations
  // =========================================================================
  {
    id: 'it-dbms-ch3-sql-ddl-dml-joins',
    title: 'Chapter 3: SQL Foundations — DDL/DML/DCL/TCL, Execution Order, Aggregates, NULL Logic, Joins & Set Ops',
    textbook: 'Korth & Sudarshan • Elmasri & Navathe • Ben Forta / Beaulieu (Learning SQL) • BB AP, Combined Bank IT & BIBM',
    basicsBn: 'বাংলাদেশ ব্যাংক Assistant Programmer, Combined Bank Officer (IT) এবং BIBM-এর সবচেয়ে নম্বর-ভারী অংশ হলো SQL! DDL, DML, DQL, DCL ও TCL কমান্ডের সুনির্দিষ্ট পার্থক্য, বিশেষ করে DELETE বনাম TRUNCATE বনাম DROP-এর রোলব্যাক/ট্রিগার/স্লো-ফাস্ট আচরণ প্রায় প্রতি পরীক্ষাতেই আসে। আরও বেশি নম্বর আসে SQL-এর প্রকৃত Logical Query Execution Order (FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT), WHERE বনাম HAVING-এর পার্থক্য, Aggregates ও Three-Valued NULL Logic (TRUE, FALSE, UNKNOWN), সব ধরনের JOIN-এর সঠিক সারি সংখ্যা নির্ণয় (NULL কখনো JOIN-এ ম্যাচ করে না!) এবং UNION বনাম UNION ALL থেকে।',
    sections: [
      {
        heading: 'SQL Command Families (DDL, DML, DQL, DCL, TCL) & Constraints',
        body: 'ANSI/ISO স্ট্যান্ডার্ড SQL-কে কাজের ধরন অনুযায়ী ৫টি কমান্ড পরিবারে ভাগ করা হয়। প্রতিটি কমান্ড স্বয়ংক্রিয়ভাবে Commit (auto-commit) হয় নাকি Rollback করা যায় — এটি ব্যাংক IT পরীক্ষার অন্যতম প্রিয় প্রশ্ন।',
        bullets: [
          'DDL (Data Definition Language): ডাটাবেস স্কীমা বা কাঠামো তৈরি/বদল/মুছতে ব্যবহৃত হয় — `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`। বেশিরভাগ RDBMS-এ (যেমন MySQL, Oracle) DDL হলো **Implicit Auto-Commit** (Rollback করা যায় না; তবে PostgreSQL ও SQL Server-এ DDL-ও ট্রানজ্যাকশনাল!)।',
          'DML (Data Manipulation Language): টেবিলের **সারি (data rows)** পরিবর্তনে ব্যবহৃত হয় — `INSERT`, `UPDATE`, `DELETE`, `MERGE`। এগুলো **Non-Auto-Commit** (ট্রানজ্যাকশনের ভেতর `ROLLBACK` করা যায়) এবং `ON INSERT/UPDATE/DELETE` ট্রিগার চালায়।',
          'DQL (Data Query Language): ডেটা পুনরুদ্ধারে ব্যবহৃত হয় — `SELECT` (কখনো কখনো DML-এর অংশ হিসেবেও ধরা হয়)। এটি ডেটা পরিবর্তন করে না।',
          'DCL (Data Control Language): অ্যাক্সেস অধিকার ও নিরাপত্তা নিয়ন্ত্রণে ব্যবহৃত হয় — `GRANT` (অনুমতি দেওয়া) এবং `REVOKE` (অনুমতি বাতিল করা)।',
          'TCL (Transaction Control Language): DML পরিবর্তনগুলো স্থায়ী বা বাতিল করে — `COMMIT`, `ROLLBACK`, `SAVEPOINT`, `SET TRANSACTION`।',
          'SQL Column/Table Constraints: `PRIMARY KEY` (UNIQUE + NOT NULL), `FOREIGN KEY` (Referential), `UNIQUE` (ডুপ্লিকেট নিষিদ্ধ), `NOT NULL`, `CHECK (balance >= 0)`, এবং `DEFAULT`।'
        ]
      },
      {
        heading: 'DELETE vs TRUNCATE vs DROP: Deep Comparison & Rollback Behavior',
        body: 'তিনটি কমান্ডই ডেটা অপসারণ করে, কিন্তু তাদের অভ্যন্তরীণ মেকানিজম, লগিং, ট্রিগার, স্পেস রিলিজ এবং রোলব্যাক আচরণ সম্পূর্ণ ভিন্ন!',
        bullets: [
          '`DELETE` (DML): শর্তসাপেক্ষ (`WHERE`) বা সব সারি **একটি একটি করে** মুছে ফেলে এবং প্রতিটি সারির জন্য Undo/Redo লগ লিখে। **ধীরগতির**, `DELETE` ট্রিগার চালায়, টেবিল কাঠামো/কনস্ট্রেইন্ট অক্ষত থাকে, `AUTO_INCREMENT`/`IDENTITY` রিসেট হয় **না**, এবং `ROLLBACK` সম্ভব!',
          '`TRUNCATE` (DDL): শর্ত (`WHERE`) নেওয়া যায় **না** — ডেটা পেজগুলোকে একসাথে ডি-অ্যালোকেট করে সব সারি মুহূর্তেই মুছে ফেলে। **অত্যন্ত দ্রুত**, রো-লেভেল ট্রিগার চালায় **না** (MySQL/Oracle), `IDENTITY`/`AUTO_INCREMENT` রিসেট হয়, টেবিল কাঠামো অক্ষত থাকে; Oracle/MySQL-এ auto-commit (PostgreSQL/SQL Server-এ Rollback-যোগ্য!)।',
          '`DROP` (DDL): পুরো টেবিলের ডেটা + **স্কীমা/স্ট্রাকচার + ইনডেক্স + কনস্ট্রেইন্ট + ট্রিগার + পারমিশন** ডিকশনারি থেকে স্থায়ীভাবে মুছে ফেলে! `DROP` করার পর `INSERT` করতে গেলে "table does not exist" এরর দেয়।',
          'Foreign Key Constraint Trap: কোনো প্যারেন্ট টেবিলকে অন্য টেবিলের FK রেফার করলে `TRUNCATE TABLE parent;` প্রায়ই **ব্লক (ERROR)** হয়, যদিও চাইল্ড টেবিল ফাঁকা থাকে! (সমাধানে `DELETE` বা FK সাময়িক ড্রপ)।',
          'High-Water Mark (HWM) ও ডিস্ক স্পেস: `DELETE` সাধারণত টেবিলের High-Water Mark কমায় না (ফলে ফ্রি স্পেস পুনরায় পূর্ণ স্ক্যানে খরচ হয়); `TRUNCATE` HWM রিসেট করে এবং ডিস্ক স্পেস OS/tablespace-এ ফেরত দেয়।',
          'Exam Quick Check: কোনটি সবচেয়ে দ্রুত সব সারি মুছে টেবিল কাঠামো রাখে? ==`TRUNCATE`==! কোনটিতে `WHERE` কাজ করে ও ট্রিগার ফায়ার হয়? ==`DELETE`==! কোনটি স্কীমাই মুছে ফেলে? ==`DROP`==!'
        ]
      },
      {
        heading: 'SQL Logical Query Execution Order & WHERE vs HAVING',
        body: 'আমরা SQL লিখি `SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT`, কিন্তু SQL ইঞ্জিন মোটেও এই ক্রমে সেটি চালায় না! এই প্রকৃত ক্রম না জানলে Alias ব্যবহারের এরর ও `WHERE` বনাম `HAVING` প্রশ্নে নিশ্চিত ভুল হবে।',
        bullets: [
          'প্রকৃত ৮-ধাপ Logical Execution Order: **1. `FROM` / `JOIN` (ও `ON`) → 2. `WHERE` → 3. `GROUP BY` → 4. `HAVING` → 5. `SELECT` (ও Aggregate) → 6. `DISTINCT` → 7. `ORDER BY` → 8. `LIMIT` / `OFFSET` (`TOP` / `FETCH`)**।',
          'কেন `WHERE`-এ Column Alias কাজ করে না? কারণ `WHERE` (ধাপ ২) চলে `SELECT` (ধাপ ৫)-এর **আগে**! কিন্তু `ORDER BY` (ধাপ ৭) চলে `SELECT`-এর **পরে**, তাই `ORDER BY` ক্লজে Alias বৈধ!',
          '`WHERE` বনাম `HAVING`: `WHERE` **গ্রুপিংয়ের আগে** ব্যক্তিগত সারি (individual rows) ফিল্টার করে — এতে Aggregate ফাংশন (`COUNT`, `SUM`, `AVG`) ব্যবহার করা **অবৈধ**! `HAVING` **গ্রুপিংয়ের পরে** গ্রুপগুলোকে ফিল্টার করে — এতে Aggregate শর্ত ব্যবহৃত হয়।',
          'Performance Golden Rule: নন-অ্যাগ্রিগেট শর্ত (যেমন `dept = \'IT\'` বা `year = 2025`) সর্বদা **`WHERE`-এ** রাখো, `HAVING`-এ নয় — এতে গ্রুপিংয়ের আগেই অপ্রয়োজনীয় সারি বাদ পড়ে কুয়েরি অনেক দ্রুত হয়!',
          '`GROUP BY` Rule (Strict SQL Mode): `SELECT` ক্লজে কোনো কলাম থাকলে সেটি অবশ্যই হয় **`GROUP BY`-তে** থাকতে হবে, নতুবা একটি **Aggregate Function**-এর ভেতর থাকতে হবে (যেমন `SELECT dept, MAX(sal) FROM emp GROUP BY dept`)।',
          '`SELECT DISTINCT` + `ORDER BY` Rule: স্ট্যান্ডার্ড SQL-এ `DISTINCT` থাকলে `ORDER BY` ক্লজে কেবল `SELECT`-এ উপস্থিত কলাম/এক্সপ্রেশনই দেওয়া যায় (কারণ ডুপ্লিকেট বাদ পড়ায় অ-প্রদর্শিত কলামের মান অস্পষ্ট!)।'
        ]
      },
      {
        heading: 'Aggregate Functions, GROUP BY & Three-Valued NULL Logic',
        body: 'SQL-এর `NULL` হলো **"অজানা / অনুপস্থিত"** মান; এটি শূন্য (`0`) বা ফাঁকা স্ট্রিং (`""`) নয়। এই একটি কারণে SQL-এ প্রচলিত ২-মান লজিকের বদলে **Three-Valued Logic (3VL: TRUE, FALSE, UNKNOWN)** কাজ করে!',
        bullets: [
          'Three-Valued Logic Rules: `NULL = NULL` → **`UNKNOWN`** (TRUE নয়!), `NULL != 5` → **`UNKNOWN`**, `NULL + 10` → **`NULL`**! `WHERE` ক্লজ কেবল সেই সারি ফেরত দেয় যার শর্ত **`TRUE`** (FALSE ও UNKNOWN উভয়ই বাদ পড়ে!)। তাই সর্বদা **`IS NULL`** ও **`IS NOT NULL`** ব্যবহার করতে হবে।',
          '3VL Truth Table শর্টকাট (`TRUE=1, UNKNOWN=0.5, FALSE=0`): **`A AND B = min(A, B)`** (`TRUE AND UNKNOWN = UNKNOWN`, `FALSE AND UNKNOWN = FALSE`); **`A OR B = max(A, B)`** (`TRUE OR UNKNOWN = TRUE`, `FALSE OR UNKNOWN = UNKNOWN`); **`NOT UNKNOWN = UNKNOWN`**!',
          '`COUNT(*)` বনাম `COUNT(col)` বনাম `COUNT(DISTINCT col)`: `COUNT(*)` (বা `COUNT(1)`) **সব সারি গোনে** (`NULL`সহ!)। `COUNT(col)` কেবল **non-NULL** মান গোনে। `COUNT(DISTINCT col)` অনন্য non-NULL মান গোনে।',
          '`SUM`, `AVG`, `MIN`, `MAX` ও `NULL`: সব স্ট্যান্ডার্ড Aggregate ফাংশন **`NULL` মানকে সম্পূর্ণ উপেক্ষা করে**! ফলে `AVG(sal)` হলো `SUM(sal) / COUNT(sal)` (মোট non-NULL সারি দিয়ে ভাগ), কখনোই `COUNT(*)` দিয়ে নয়! (সব মান `NULL` বা টেবিল খালি হলে: `COUNT` দেয় **`0`**, কিন্তু `SUM/AVG/MIN/MAX` দেয় **`NULL`**!)।',
          'NULL-Safe Functions: `COALESCE(a, b, c)` প্রথম non-NULL মান ফেরত দেয় (ANSI স্ট্যান্ডার্ড)। `NULLIF(a, b)` দুটি সমান হলে `NULL` ফেরত দেয় (যেমন `a / NULLIF(b, 0)` দিয়ে divide-by-zero ঠেকানো!)।',
          'Pattern Matching (`LIKE`) & Wildcards: `%` মানে **0 বা ততোধিক অক্ষর**, `_` মানে **ঠিক ১টি অক্ষর** (যেমন `LIKE \'A_%\'` = কমপক্ষে ২ অক্ষর যা `A` দিয়ে শুরু)। `BETWEEN a AND b` সর্বদা **Inclusive** (`a ≤ x ≤ b`)।'
        ]
      },
      {
        heading: 'All SQL Joins Visualized: INNER, LEFT, RIGHT, FULL OUTER, CROSS, NATURAL & SELF',
        body: 'একাধিক নরমালাইজড টেবিল থেকে তথ্য একত্র করতে JOIN ব্যবহৃত হয়। পরীক্ষার সবচেয়ে সাধারণ ট্র্যাপ হলো **ডুপ্লিকেট কী (multiple matches)** এবং **`NULL` কী কখনো ম্যাচ না করা**!',
        diagram: 'fig-db-sql-joins',
        bullets: [
          '`INNER JOIN`: কেবল সেই জোড়াগুলো ফেরত দেয় যেখানে `ON` শর্ত **`TRUE`** (উভয় টেবিলে ম্যাচ আছে; `NULL` কখনো ম্যাচ করে না)।',
          '`LEFT OUTER JOIN` (`LEFT JOIN`): বাম টেবিলের **সব** সারি রাখে; ডান টেবিলে ম্যাচ না থাকলে ডান কলামগুলো **`NULL`** হয়। (ব্যাংক পরীক্ষায় *"যে গ্রাহকের কোনো লোন নেই"* খুঁজতে `LEFT JOIN ... WHERE L.loan_id IS NULL` — অর্থাৎ Anti-Join প্যাটার্ন!)।',
          '`RIGHT OUTER JOIN` (`RIGHT JOIN`): ডান টেবিলের **সব** সারি রাখে; বাম টেবিলে ম্যাচ না থাকলে বাম কলামগুলো **`NULL`** হয়।',
          '`FULL OUTER JOIN`: উভয় টেবিলের ম্যাচড + আনম্যাচড **সব** সারি রাখে (যেদিকে মিল নেই সেদিকে `NULL`)। (MySQL-এ সরাসরি নেই — `LEFT JOIN UNION RIGHT JOIN` দিয়ে করা হয়!)।',
          '`CROSS JOIN`: দুটি টেবিলের **Cartesian Product** (`m × n` সারি); কোনো `ON` শর্ত থাকে না।',
          '`SELF JOIN` ও `ON` বনাম `WHERE` Trap: একই টেবিলকে দুটি alias দিয়ে জয়েন করা হলো **SELF JOIN** (যেমন Employee ও তার Manager)। **`LEFT JOIN`-এর ফাঁদ:** ডান টেবিলের শর্ত `WHERE` ক্লজে দিলে `NULL` সারিগুলো বাদ পড়ে **LEFT JOIN নীরবে INNER JOIN হয়ে যায়!** তাই ডান টেবিলের ফিল্টার সর্বদা **`ON` ক্লজে** রাখতে হয়!'
        ]
      },
      {
        heading: 'SQL Set Operations: UNION, UNION ALL, INTERSECT, EXCEPT & Sorting Rules',
        body: 'দুটি `SELECT` স্টেটমেন্টের ফলাফলকে উল্লম্বভাবে (row-wise) জোড়া লাগাতে বা তুলনা করতে Set Operations ব্যবহৃত হয়। দুটি কুয়েরিতেই **সমান কলাম সংখ্যা** ও সামঞ্জস্যপূর্ণ ডেটা টাইপ থাকতে হবে।',
        bullets: [
          '`UNION` (Distinct): দুটি ফলাফল একত্র করে এবং **স্বয়ংক্রিয়ভাবে ডুপ্লিকেট সারি মুছে দেয়** (সর্ট/হ্যাশ খরচ লাগে)। আউটপুট কলামের নাম নেওয়া হয় **প্রথম `SELECT`** থেকে!',
          '`UNION ALL`: ডুপ্লিকেট না কেটেই সব সারি রাখে — **`UNION`-এর চেয়ে অনেক দ্রুত**! নিশ্চিত ডুপ্লিকেট না থাকলে বা ডুপ্লিকেট চাইলে সর্বদা `UNION ALL` ব্যবহার করা উচিত।',
          '`INTERSECT`: কেবল উভয় ফলাফলে বিদ্যমান সাধারণ (common) সারিগুলো ফেরত দেয় (ডুপ্লিকেট বাদ দেয়; `INTERSECT ALL` মাল্টিসেট মিনিমাম count রাখে)।',
          '`EXCEPT` (`MINUS` in Oracle): প্রথম `SELECT`-এ আছে কিন্তু দ্বিতীয় `SELECT`-এ **নেই** এমন সারিগুলো ফেরত দেয় (`A − B`)। Order গুরুত্বপূর্ণ (`A EXCEPT B ≠ B EXCEPT A`)!',
          'Set Ops ও `NULL` প্যারাডক্স (অতি গুরুত্বপূর্ণ!): সাধারণ `WHERE`/`JOIN` শর্তে `NULL = NULL` হলো **UNKNOWN** (ম্যাচ করে না), কিন্তু **`UNION`, `INTERSECT`, `EXCEPT` এবং `GROUP BY` / `DISTINCT`-এ দুটি `NULL`-কে সমান (NOT DISTINCT) হিসেবে ধরা হয়!** তাই দুটি টেবিলে `NULL` থাকলে `UNION` তা **একবারই** রাখে!',
          '`ORDER BY` with Set Ops: `ORDER BY` ক্লজ কেবল সম্পূর্ণ সেট অপারেশনের **একেবারে শেষে** একবারই লেখা যায় এবং তা প্রথম `SELECT`-এর কলাম নাম/পজিশন ব্যবহার করে।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: DELETE vs TRUNCATE vs DROP — Comprehensive Exam Matrix',
        headers: ['Property', 'DELETE', 'TRUNCATE', 'DROP', 'Exam Note / Trap', 'SQL Family'],
        rows: [
          ['Command Type', 'DML', 'DDL', 'DDL', 'Most RDBMS auto-commit DDL', 'DML vs DDL'],
          ['WHERE Clause', 'Allowed', 'NOT allowed', 'NOT allowed', 'Partial delete only via DELETE', 'Filtering'],
          ['Speed / Performance', 'Slow (row-by-row)', 'Very fast (page dealloc)', 'Very fast (metadata)', 'Huge log overhead in DELETE', 'Logging'],
          ['Rollback Support', 'Yes (standard tx)', 'No (MySQL/Oracle)*', 'No (MySQL/Oracle)*', '*PG & SQL Server allow tx DDL', 'TCL Interaction'],
          ['Triggers Fired?', 'Yes (row triggers)', 'No (row triggers)', 'No', 'Audit triggers miss TRUNCATE', 'Side Effects'],
          ['Table Structure', 'Preserved', 'Preserved', 'Permanently Removed', 'DROP deletes indexes/grants too', 'Schema Impact'],
          ['IDENTITY / Auto-Inc', 'NOT reset', 'Reset to seed (1)', 'Table gone', 'Next insert starts at 1 after TRUNC', 'Sequence'],
          ['FK Parent Reference', 'Allowed if child empty', 'Often blocked (ERROR)', 'Blocked unless CASCADE', 'Safety lock on parent tables', 'Referential']
        ]
      },
      {
        title: 'Table 3.2: SQL Logical Execution Order, Aggregate NULL Behavior & 3VL Truth Table',
        headers: ['Step / Expression', 'Clause / Logic Case', 'Evaluates To / Order', 'Alias Allowed?', 'Aggregates Allowed?', 'Classic Exam Trap'],
        rows: [
          ['Step 1', 'FROM / JOIN / ON', 'Produces working set', 'Table aliases only', 'No', 'ON filters BEFORE outer nulls'],
          ['Step 2', 'WHERE', 'Filters individual rows', 'NO (runs before SELECT)', 'NO (use HAVING)', 'NULL evaluates to UNKNOWN'],
          ['Step 3', 'GROUP BY', 'Forms groups (NULL=NULL)', 'No (ANSI strict)', 'No', 'Two NULLs group TOGETHER!'],
          ['Step 4', 'HAVING', 'Filters formed groups', 'No (ANSI strict)', 'YES', 'Non-agg filters hurt speed here'],
          ['Step 5', 'SELECT', 'Computes cols & aliases', 'Defines aliases', 'YES', 'Evaluates expressions'],
          ['Step 6', 'DISTINCT', 'Removes duplicate rows', 'Yes', 'Yes', 'Treats multiple NULLs as equal'],
          ['Step 7', 'ORDER BY', 'Sorts final output', 'YES', 'YES', 'NULL placement varies by DBMS'],
          ['Step 8', 'LIMIT / OFFSET', 'Slices top N rows', 'N/A', 'N/A', 'Always runs LAST'],
          ['3VL: AND', 'FALSE AND UNKNOWN', 'FALSE', 'N/A', 'N/A', 'TRUE AND UNKNOWN = UNKNOWN'],
          ['3VL: OR', 'TRUE OR UNKNOWN', 'TRUE', 'N/A', 'N/A', 'FALSE OR UNKNOWN = UNKNOWN']
        ]
      },
      {
        title: 'Table 3.3: SQL Joins & Set Operators Behavior (Including NULL Handling)',
        headers: ['Operation', 'Preserves Left Unmatched?', 'Preserves Right Unmatched?', 'NULL = NULL Matches?', 'Duplicates Kept?', 'Result Size (∣A∣=m, ∣B∣=n)'],
        rows: [
          ['INNER JOIN', 'No', 'No', 'NO (UNKNOWN)', 'Yes (multiplicative)', '0 to m × n'],
          ['LEFT OUTER JOIN', 'Yes (pad NULL)', 'No', 'NO (UNKNOWN)', 'Yes (multiplicative)', 'm to m × n'],
          ['RIGHT OUTER JOIN', 'No', 'Yes (pad NULL)', 'NO (UNKNOWN)', 'Yes (multiplicative)', 'n to m × n'],
          ['FULL OUTER JOIN', 'Yes (pad NULL)', 'Yes (pad NULL)', 'NO (UNKNOWN)', 'Yes (multiplicative)', 'max(m,n) to m × n'],
          ['CROSS JOIN', 'All pairs', 'All pairs', 'N/A (no condition)', 'Yes', 'Exactly m × n'],
          ['SELF JOIN', 'Depends (INNER/LEFT)', 'Depends', 'NO (UNKNOWN)', 'Yes', '0 to m²'],
          ['UNION', 'Combined', 'Combined', 'YES (deduped as 1)', 'NO (deduplicated)', 'max(distinct) to m + n'],
          ['UNION ALL', 'Combined', 'Combined', 'All kept as-is', 'YES', 'Exactly m + n'],
          ['INTERSECT', 'Only common', 'Only common', 'YES (matches NULL)', 'NO (deduplicated)', '0 to min(m, n)'],
          ['EXCEPT / MINUS', 'Only A not in B', 'No', 'YES (NULL cancels NULL)', 'NO (deduplicated)', '0 to m']
        ]
      }
    ],
    formulas: [
      {
        name: 'SQL AVG() Exact Definition with NULLs',
        eq: 'AVG(col) = [[SUM(col)|COUNT(col)]]   (ignores NULL rows!)',
        note: 'Never divide by COUNT(*); use AVG(COALESCE(col, 0)) if NULLs must be treated as zero.'
      },
      {
        name: 'COUNT(*) vs COUNT(col) Identity',
        eq: 'COUNT(∗) = COUNT(col) + COUNT(rows where col IS NULL)',
        note: 'Every NULL row contributes 1 to COUNT(*) and 0 to COUNT(col).'
      },
      {
        name: '3VL Logic Min/Max Encoding (F=0, U=0.5, T=1)',
        eq: 'AND = min(a, b)   |   OR = max(a, b)   |   NOT(a) = 1 − a',
        note: 'Instantly resolves any nested NULL predicate: TRUE OR UNKNOWN = max(1, 0.5) = 1 (TRUE).'
      },
      {
        name: 'CROSS JOIN Exact Row Count',
        eq: '∣A × B∣ = ∣A∣ × ∣B∣',
        note: 'Unconditional Cartesian product multiplies row counts even when NULLs are present.'
      },
      {
        name: 'INNER JOIN Match Count (Key Frequency Sum)',
        eq: '∣A ⋈ B∣ = Σ_(k ≠ NULL) freq_A(k) × freq_B(k)',
        note: 'NULL keys are excluded completely because NULL = NULL evaluates to UNKNOWN.'
      },
      {
        name: 'LEFT OUTER JOIN Exact Row Count',
        eq: '∣A ⟕ B∣ = ∣A ⋈ B∣ + ∣Unmatched(A)∣',
        note: 'Includes every unmatched left row (including rows with NULL join keys) padded with NULLs.'
      },
      {
        name: 'FULL OUTER JOIN Exact Row Count',
        eq: '∣A ⟗ B∣ = ∣A ⋈ B∣ + ∣Unmatched(A)∣ + ∣Unmatched(B)∣',
        note: 'Also equals ∣A ⟕ B∣ + ∣A ⟖ B∣ − ∣A ⋈ B∣.'
      },
      {
        name: 'UNION ALL vs UNION Size Relation',
        eq: '∣A UNION ALL B∣ = ∣A∣ + ∣B∣   ≥   ∣A UNION B∣',
        note: 'Equality holds only when A and B are individually duplicate-free and completely disjoint.'
      },
      {
        name: 'Empty Table / All-NULL Aggregate Outputs',
        eq: 'COUNT(∗) = 0   |   SUM = NULL   |   AVG = NULL   |   MIN = NULL   |   MAX = NULL',
        note: 'Crucial exam trap: SUM of zero rows returns NULL, NOT 0 (wrap with COALESCE if 0 is needed).'
      },
      {
        name: 'NULL-Safe Division Guard',
        eq: 'Safe_Ratio = [[num|NULLIF(den, 0)]]',
        note: 'Returns NULL instead of throwing a Divide-by-Zero runtime error when den = 0.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 3.1: Exact Row Counts for ALL SQL Joins with Duplicates & NULLs',
        problem: 'Table `A` has single column `k` with 5 rows: `[1, 1, 2, 3, NULL]`. Table `B` has single column `k` with 5 rows: `[1, 2, 2, 4, NULL]`. Calculate the exact number of rows returned by: (a) `INNER JOIN`, (b) `LEFT OUTER JOIN`, (c) `RIGHT OUTER JOIN`, (d) `FULL OUTER JOIN`, (e) `CROSS JOIN`, (f) `UNION ALL`, and (g) `UNION` — all joining `ON A.k = B.k`.',
        diagram: 'fig-db-sql-joins',
        steps: `Given Data:
\`A = [1, 1, 2, 3, NULL]\` (5 rows) | \`B = [1, 2, 2, 4, NULL]\` (5 rows)

Step 1 (Frequency Match for Non-NULL Keys — \`NULL\` NEVER matches in JOIN!):
• Key \`1\`: \`freq_A(1) = 2\`, \`freq_B(1) = 1\` → \`2 × 1 = 2\` rows
• Key \`2\`: \`freq_A(2) = 1\`, \`freq_B(2) = 2\` → \`1 × 2 = 2\` rows
• Keys \`3, 4, NULL\`: 0 matches in \`ON A.k = B.k\`!
• \`INNER JOIN\` = \`2 + 2\` = ==4 rows==

Step 2 (Outer Joins — Add Unmatched Rows):
• Unmatched in \`A\`: \`3\` (1) and \`NULL\` (1) → **2 rows**
• Unmatched in \`B\`: \`4\` (1) and \`NULL\` (1) → **2 rows**
• \`LEFT OUTER JOIN\` = \`4 + 2\` = ==6 rows==
• \`RIGHT OUTER JOIN\` = \`4 + 2\` = ==6 rows==
• \`FULL OUTER JOIN\` = \`4 + 2 + 2\` = ==8 rows==

Step 3 (CROSS JOIN & Set Operations):
• \`CROSS JOIN\` = \`5 × 5\` = ==25 rows==
• \`UNION ALL\` = \`5 + 5\` = ==10 rows==
• \`UNION\` (distinct — treats both \`NULL\`s as equal!): \`{1, 2, 3, 4, NULL}\` = ==5 rows==

Answer: INNER= ==4==, LEFT= ==6==, RIGHT= ==6==, FULL= ==8==, CROSS= ==25==, UNION ALL= ==10==, UNION= ==5==`,
        shortcut: 'সবচেয়ে বড় ২টি ফাঁদ: (১) **`JOIN`-এ `NULL = NULL` ম্যাচ করে না** (তাই দুদিকের `NULL` আলাদা আনম্যাচড সারি হয়ে যোগ হয়!), (২) **`UNION`-এ `NULL = NULL` সমান ধরা হয়** (তাই ২টি `NULL` মিলে ১টিই থাকে!)।'
      },
      {
        title: 'Example 3.2: Aggregate Functions with NULL Values (`COUNT`, `SUM`, `AVG`)',
        problem: 'Table `Emp(id, sal)` has 5 rows: `(1, 100), (2, 200), (3, NULL), (4, 300), (5, NULL)`. Compute: (a) `COUNT(*)`, (b) `COUNT(sal)`, (c) `SUM(sal)`, (d) `AVG(sal)`, (e) `AVG(COALESCE(sal, 0))`, and (f) `SUM(sal) / COUNT(*)`.',
        steps: `Given Data:
\`sal = [100, 200, NULL, 300, NULL]\` (total 5 rows, 3 non-NULL, 2 NULL)

Step 1 (Counts):
• \`COUNT(*)\` = ==5== (counts ALL rows including NULLs)
• \`COUNT(sal)\` = ==3== (ignores both NULL rows)

Step 2 (Sum & Standard SQL Avg):
• \`SUM(sal)\` = \`100 + 200 + 300\` = ==600==
• \`AVG(sal)\` = \`[[SUM(sal)|COUNT(sal)]] = [[600|3]]\` = ==200== (NOT 120!)

Step 3 (Treating NULL as Zero vs Manual Division):
• \`AVG(COALESCE(sal, 0))\` = \`[[100 + 200 + 0 + 300 + 0|5]] = [[600|5]]\` = ==120==
• \`SUM(sal) / COUNT(*)\` = \`[[600|5]]\` = ==120==

Answer: COUNT(*)= ==5==, COUNT(sal)= ==3==, SUM= ==600==, AVG(sal)= ==200==, AVG(COALESCE)= ==120==`,
        shortcut: 'ব্যাংকিং অডিট রিপোর্টে ভুল এড়াতে মনে রাখো: `AVG(bonus)` সবসময় **`SUM / COUNT(non-NULL)`** দেয়; NULL বোনাস মানে 0 ধরতে হলে অবশ্যই `COALESCE(bonus, 0)` লিখতে হবে!'
      },
      {
        title: 'Example 3.3: Three-Valued Logic (3VL) Predicate Evaluation',
        problem: 'Evaluate each SQL predicate when `a = 10`, `b = NULL`, `c = 5`: (a) `a = 10 OR b = 5`, (b) `a = 99 OR b = 5`, (c) `a = 99 AND b = 5`, (d) `a = 10 AND b = 5`, (e) `NOT (b = NULL)`. Which ones return the row in a `WHERE` clause?',
        steps: `Given Data:
\`a = 10, b = NULL, c = 5\` (Encoding: \`F=0, U=0.5, T=1\`)

Step 1 (Evaluate Atomic Conditions):
• \`a = 10\` → **TRUE (1)** | \`a = 99\` → **FALSE (0)**
• \`b = 5\` → **UNKNOWN (0.5)** | \`b = NULL\` → **UNKNOWN (0.5)**

Step 2 (Apply 3VL Rules):
• (a) \`TRUE OR UNKNOWN = max(1, 0.5) = 1\` → ==TRUE== (row **returned**!)
• (b) \`FALSE OR UNKNOWN = max(0, 0.5) = 0.5\` → ==UNKNOWN== (row **dropped**!)
• (c) \`FALSE AND UNKNOWN = min(0, 0.5) = 0\` → ==FALSE== (row **dropped**!)
• (d) \`TRUE AND UNKNOWN = min(1, 0.5) = 0.5\` → ==UNKNOWN== (row **dropped**!)
• (e) \`NOT (UNKNOWN) = 1 − 0.5 = 0.5\` → ==UNKNOWN== (row **dropped**!)

Answer: Only **(a)** returns ==TRUE== and outputs the row!`,
        shortcut: 'মাত্র ২টি শর্ট-সার্কিট নিয়ম মনে রাখো: **`TRUE OR anything = TRUE`** এবং **`FALSE AND anything = FALSE`**; অন্য সব UNKNOWN-সংবলিত এক্সপ্রেশনই UNKNOWN হয়!'
      },
      {
        title: 'Example 3.4: Debugging the Classic `LEFT JOIN` + `WHERE` Trap',
        problem: 'A bank wants ALL customers along with their active loans (`status = \'ACTIVE\'`). An engineer wrote:\n`SELECT c.cid, l.loan_id FROM Customer c LEFT JOIN Loan l ON c.cid = l.cid WHERE l.status = \'ACTIVE\';`\nExplain why customers with NO loans vanished, and write the corrected query.',
        steps: `Given Data:
Customer \`C1\` has active loan \`L1\`. Customer \`C2\` has NO loans.

Step 1 (Trace the Buggy Query):
• \`LEFT JOIN\` produces: \`(C1, L1, 'ACTIVE')\` and \`(C2, NULL, NULL)\`.
• Next, \`WHERE l.status = 'ACTIVE'\` runs:
  - Row 1: \`'ACTIVE' = 'ACTIVE'\` → **TRUE** (kept)
  - Row 2: \`NULL = 'ACTIVE'\` → **UNKNOWN** (DROPPED!)
• ফলাফল: \`LEFT JOIN\` নীরবে ==\`INNER JOIN\`==-এ পরিণত হলো!

Step 2 (Corrected Query — Move Right-Table Filter into \`ON\`):
\`SELECT c.cid, l.loan_id FROM Customer c LEFT JOIN Loan l ON c.cid = l.cid AND l.status = 'ACTIVE';\`
• Now Row 2 (\`C2\`) stays unmatched and outputs \`(C2, NULL)\`!

Answer: Fix by moving \`l.status = 'ACTIVE'\` from \`WHERE\` into the ==\`ON\` clause==!`,
        shortcut: 'গোল্ডেন রুল: `LEFT JOIN`-এ ডান টেবিলের শর্ত **`ON`**-এ লিখলে আনম্যাচড বাম সারি টিকে থাকে; **`WHERE`**-এ লিখলে (যদি `IS NULL` না দাও) তা `INNER JOIN` হয়ে যায়!'
      },
      {
        title: 'Example 3.5: Spotting the Execution Order Alias Bug & Fixing with GROUP BY/HAVING',
        problem: 'Find the bug in:\n`SELECT dept, SUM(sal) AS total_sal FROM Emp WHERE total_sal > 100000 AND status = \'ACTIVE\' GROUP BY dept ORDER BY total_sal DESC;`\nRewrite the valid, optimal SQL query.',
        steps: `Given Data:
Logical order: \`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY\`

Step 1 (Spot BOTH Errors in \`WHERE\`):
• Error 1: \`total_sal\` হলো \`SELECT\` (ধাপ ৫)-এ তৈরি **alias**, তাই \`WHERE\` (ধাপ ২) একে চেনে না!
• Error 2: \`SUM(sal)\` একটি **Aggregate** ফাংশন, যা \`WHERE\` ক্লজে লেখা অবৈধ (গ্রুপিংই হয়নি!)।

Step 2 (Optimal Corrected Query):
• Keep row filter \`status = 'ACTIVE'\` in \`WHERE\` (runs early → fast!).
• Move aggregate filter \`SUM(sal) > 100000\` to \`HAVING\`!
\`SELECT dept, SUM(sal) AS total_sal FROM Emp WHERE status = 'ACTIVE' GROUP BY dept HAVING SUM(sal) > 100000 ORDER BY total_sal DESC;\`
(নোট: \`ORDER BY total_sal\` সম্পূর্ণ বৈধ, কারণ \`ORDER BY\` ধাপ ৭-এ চলে!)

Answer: Move \`SUM(sal) > 100000\` into ==\`HAVING\`==; keep \`status = 'ACTIVE'\` in ==\`WHERE\`==!`,
        shortcut: '`WHERE` = **আগে** (row filter, no alias, no aggregate); `HAVING` = **পরে** (group filter, aggregate OK); `ORDER BY` = **সবার শেষে** (alias OK)!'
      }
    ],
    setterTraps: [
      'WHERE Alias & Aggregate Trap: SQL-এ SELECT-এ দেওয়া alias কখনোই WHERE-এ ব্যবহার করা যায় না (কারণ WHERE আগে চলে!), কিন্তু ORDER BY-তে ব্যবহার করা যায় (কারণ ORDER BY পরে চলে!)।',
      'AVG() with NULL Trap: AVG(col) কখনোই NULL সারিকে ০ হিসেবে ধরে না — এটি কেবল non-NULL সংখ্যা দিয়ে ভাগ করে! ৫টি সারিতে ২টি NULL থাকলে হর হয় 3, 5 নয়।',
      'JOIN vs UNION NULL Paradox Trap: INNER/LEFT/FULL JOIN-এ NULL = NULL হলো UNKNOWN (ম্যাচ করে না!), কিন্তু UNION, INTERSECT, EXCEPT, DISTINCT ও GROUP BY-তে দুটি NULL-কে সমান ধরা হয়!',
      'LEFT JOIN WHERE Trap: LEFT JOIN-এর পর ডান টেবিলের কলামের ওপর WHERE R.col = \'X\' দিলে আনম্যাচড NULL সারি বাদ পড়ে LEFT JOIN আসলে INNER JOIN হয়ে যায়! ফিল্টারটি ON ক্লজে রাখো।',
      'DELETE vs TRUNCATE Rollback & Trigger Trap: TRUNCATE সাধারণত DDL হওয়ায় WHERE নেয় না, row trigger চালায় না, auto-increment রিসেট করে এবং MySQL/Oracle-এ rollback হয় না! (DELETE ধীর কিন্তু WHERE ও trigger সমর্থন করে)।',
      'SUM() on Empty Result Trap: ফাঁকা টেবিলে COUNT(*) দেয় 0, কিন্তু SUM(x), AVG(x), MIN(x), MAX(x) দেয় NULL (0 নয়!)।'
    ],
    uncommonFramework: 'যেকোনো আনকমন SQL আউটপুট ট্রেস বা কুয়েরি-ডিবাগিং সমস্যার ৪-ধাপ অ্যাটাক ফ্রেমওয়ার্ক: (১) প্রকৃত Execution Order-এ সাজাও (`FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`); (২) প্রতিটি শর্তে NULL চেক করো — `=`/`!=` হলে UNKNOWN, `IS NULL` হলে TRUE/FALSE, `AND=min`, `OR=max`, এবং JOIN-এ NULL আনম্যাচড থাকে কিন্তু GROUP BY/UNION-এ NULL একত্র হয়; (৩) ডুপ্লিকেট কী থাকলে JOIN-এর গুণফল (`freq_A × freq_B`) আলাদা করে গুনে নাও; (৪) Aggregate চেক করো — `COUNT(*)` সব সারি, `COUNT(col)`/`SUM`/`AVG` NULL বাদ দেয়, এবং ফাঁকা গ্রুপে SUM/AVG = NULL!',
    mcqs: [
      {
        q: 'Which SQL command family includes `GRANT` and `REVOKE`?',
        options: ['DDL', 'DML', 'DCL', 'TCL'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`GRANT` ও `REVOKE` হলো ==DCL (Data Control Language)== কমান্ড যা ব্যবহারকারীর অনুমতি নিয়ন্ত্রণ করে।'
      },
      {
        q: 'Which SQL command removes all rows from a table quickly, resets identity/auto-increment counters, does NOT accept a WHERE clause, and preserves the table structure?',
        options: ['DELETE', 'TRUNCATE', 'DROP', 'REVOKE'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==`TRUNCATE`== (DDL) পেজ ডি-অ্যালোকেশন করে সব সারি দ্রুত মুছে দেয়, identity রিসেট করে ও কাঠামো অক্ষত রাখে (`WHERE` নেয় না)।'
      },
      {
        q: 'What is the correct logical execution order of the core SQL clauses?',
        options: [
          'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
          'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
          'FROM → GROUP BY → WHERE → HAVING → SELECT → ORDER BY',
          'WHERE → FROM → GROUP BY → SELECT → HAVING → ORDER BY'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'প্রকৃত ক্রম: ==`FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT`=='
      },
      {
        q: 'Why does referencing a `SELECT` column alias inside a `WHERE` clause produce an error in standard SQL?',
        options: [
          'Aliases are only allowed for numeric columns',
          'WHERE executes logically BEFORE SELECT',
          'WHERE only supports uppercase names',
          'Aliases require GROUP BY first'
        ],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '`WHERE` (ধাপ ২) চলে `SELECT` (ধাপ ৫)-এর **আগে** — তখন alias তৈরিই হয়নি! তাই কেবল `ORDER BY` (ধাপ ৭)-এ alias বৈধ।'
      },
      {
        q: 'Which clause filters GROUPS AFTER `GROUP BY` has been applied?',
        options: ['WHERE', 'ON', 'HAVING', 'DISTINCT'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`WHERE` ব্যক্তিগত সারি (গ্রুপিংয়ের আগে) ফিল্টার করে, আর ==`HAVING`== গ্রুপ (গ্রুপিংয়ের পরে) ফিল্টার করে।'
      },
      {
        q: 'A table `Scores(val)` contains 5 rows: `10, 20, NULL, 30, NULL`. What do `COUNT(*)` and `AVG(val)` return?',
        options: ['5 and 12', '3 and 20', '5 and 20', '3 and 12'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`COUNT(*)` সব সারি গোনে = ==5==; `AVG(val) = (10+20+30) / 3 = 60 / 3` = ==20== (NULL উপেক্ষিত হয়!)।'
      },
      {
        q: 'What does `SELECT SUM(salary) FROM Employee;` return when `Employee` has ZERO rows?',
        options: ['0', 'NULL', '-1', 'Syntax error'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'ফাঁকা টেবিলে `COUNT(*)` দেয় `0`, কিন্তু `SUM`, `AVG`, `MIN`, `MAX` সর্বদা ==`NULL`== দেয়!'
      },
      {
        q: 'In SQL three-valued logic (3VL), what does the expression `NULL = NULL` evaluate to?',
        options: ['TRUE', 'FALSE', 'UNKNOWN', '0'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'SQL-এ অজানা মানের সমতাও অজানা → `NULL = NULL` দেয় ==`UNKNOWN`== (তাই সর্বদা `IS NULL` ব্যবহার করতে হয়)।'
      },
      {
        q: 'In SQL 3VL, what do `FALSE AND UNKNOWN` and `TRUE OR UNKNOWN` evaluate to, respectively?',
        options: ['UNKNOWN and UNKNOWN', 'FALSE and TRUE', 'FALSE and UNKNOWN', 'UNKNOWN and TRUE'],
        ans: 1,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: '`min(0, 0.5) = 0` → ==`FALSE`==; `max(1, 0.5) = 1` → ==`TRUE`==!'
      },
      {
        q: 'Table A has `[1, 1, 2, NULL]` and Table B has `[1, 2, 2, NULL]`. How many rows does `A INNER JOIN B ON A.k = B.k` return?',
        options: ['2', '4', '5', '6'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Key `1`: `2 × 1 = 2`; Key `2`: `1 × 2 = 2`; `NULL` ম্যাচ করে না! মোট = `2 + 2` = ==4 rows==।'
      },
      {
        q: 'For the same tables A = `[1, 1, 2, NULL]` and B = `[1, 2, 2, NULL]`, how many rows does `A LEFT OUTER JOIN B ON A.k = B.k` return?',
        options: ['4', '5', '6', '8'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '4টি INNER ম্যাচ + বাম টেবিলের 1টি আনম্যাচড `NULL` সারি = ==5 rows==।'
      },
      {
        q: 'Which statement about `UNION` vs `UNION ALL` is TRUE?',
        options: [
          'UNION ALL is slower because it sorts rows',
          'UNION removes duplicates and treats two NULLs as equal',
          'UNION preserves duplicate rows',
          'UNION ALL requires identical table names'
        ],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==`UNION`== ডুপ্লিকেট বাদ দেয় এবং দুটি `NULL`-কে সমান ধরে ১বার রাখে; `UNION ALL` দ্রুত কারণ ডুপ্লিকেট কাটে না।'
      },
      {
        q: 'If a `LEFT JOIN` includes a filter `WHERE right_table.status = \'ACTIVE\'`, what happens to unmatched left rows?',
        options: [
          'They are preserved with status = NULL',
          'They are filtered out, turning the LEFT JOIN into an INNER JOIN',
          'A runtime error is thrown',
          'They get status = ACTIVE automatically'
        ],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '`NULL = \'ACTIVE\'` → `UNKNOWN` হওয়ায় `WHERE` আনম্যাচড সারিগুলো বাদ দেয় → ফলে ==LEFT JOIN পরিণত হয় INNER JOIN-এ==!'
      },
      {
        q: 'Which SQL wildcard pattern in `LIKE` matches strings starting with `B` that have EXACTLY 4 characters?',
        options: ['B%', 'B___', 'B__', 'B_*'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'প্রতিটি `_` ঠিক ১টি অক্ষর বোঝায়; `B` + ৩টি `_` = ==`B___`== (ঠিক ৪ অক্ষর)।'
      },
      {
        q: 'What does `NULLIF(10, 10)` return in standard SQL?',
        options: ['10', '0', 'NULL', 'FALSE'],
        ans: 2,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'দুটি আর্গুমেন্ট সমান হলে `NULLIF(a, b)` ==`NULL`== ফেরত দেয় (অসমান হলে প্রথমটি `a` দেয়)।'
      },
      {
        q: 'Which SQL set operator returns rows present in the first query but NOT in the second query (called `MINUS` in Oracle)?',
        options: ['UNION', 'INTERSECT', 'EXCEPT', 'CROSS JOIN'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`A − B` (Set Difference) হলো ANSI SQL-এ ==`EXCEPT`== (Oracle-এ `MINUS`)।'
      },
      {
        q: 'How does `GROUP BY col` handle multiple rows where `col` is `NULL`?',
        options: [
          'Ignores all NULL rows',
          'Puts each NULL row into its own separate group',
          'Groups ALL NULL rows together into a single NULL group',
          'Raises a constraint error'
        ],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`GROUP BY` ও `DISTINCT` ক্লজে সব `NULL` মানকে ==একই একক NULL গ্রুপে== একত্র করা হয়!'
      },
      {
        q: 'Table `Customer` has 12 rows and Table `Branch` has 5 rows. How many rows does `SELECT * FROM Customer CROSS JOIN Branch;` return?',
        options: ['12', '17', '60', '5'],
        ans: 2,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: '`CROSS JOIN` = Cartesian product = `12 × 5` = ==60 rows==।'
      },
      {
        q: 'What is the meaning of `x BETWEEN 10 AND 20` in SQL?',
        options: ['10 < x < 20', '10 <= x <= 20', '10 <= x < 20', '10 < x <= 20'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'SQL-এ `BETWEEN` সর্বদা উভয় প্রান্ত অন্তর্ভুক্ত (**inclusive**) → ==`10 <= x <= 20`=='
      },
      {
        q: 'Which SQL command saves the current transaction’s DML changes permanently to the database?',
        options: ['SAVEPOINT', 'COMMIT', 'GRANT', 'TRUNCATE'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==`COMMIT`== (TCL) বর্তমান ট্রানজ্যাকশনের সব পরিবর্তন স্থায়ীভাবে সংরক্ষণ করে।'
      }
    ],
    written: [
      {
        q: 'Compare `DELETE`, `TRUNCATE`, and `DROP` across at least six technical dimensions (SQL family, WHERE support, triggers, logging/speed, rollback, schema & identity reset). Explain which command a bank should use to purge old archived log rows from a live table and why.',
        marks: 10,
        framework: '1. Clean 6-point comparison of DELETE vs TRUNCATE vs DROP | 2. Practical banking justification with WHERE & auditability.',
        modelAnswer: `Step 1 (৬টি মূল তুলনা):
• **Command Family:** \`DELETE\` = DML; \`TRUNCATE\` ও \`DROP\` = DDL।
• **WHERE Support:** কেবল \`DELETE\`-এ শর্ত দেওয়া যায়; বাকি দুটিতে নয়।
• **Speed & Logging:** \`DELETE\` ধীর (প্রতি সারির লগ); \`TRUNCATE\` দ্রুত (পেজ ডি-অ্যালোকেশন); \`DROP\` মেটাডেটা মুছে দেয়।
• **Rollback:** \`DELETE\` সর্বদা rollback-যোগ্য; MySQL/Oracle-এ \`TRUNCATE\`/\`DROP\` auto-commit (PG/SQL Server-এ ট্রানজ্যাকশনাল)।
• **Triggers:** কেবল \`DELETE\` row-level audit ট্রিগার ফায়ার করে।
• **Schema & Identity:** \`DELETE\`-এ কাঠামো থাকে ও identity রিসেট হয় না; \`TRUNCATE\`-এ কাঠামো থাকে ও identity রিসেট হয়; \`DROP\` পুরো টেবিল মুছে ফেলে।

Step 2 (ব্যাংকের লাইভ টেবিলের জন্য সুপারিশ):
নির্দিষ্ট তারিখের পুরনো লগ (\`WHERE log_date < '2020-01-01'\`) মুছতে অবশ্যই ==\`DELETE\`== (ব্যাচ করে) ব্যবহার করতে হবে — যাতে নতুন সারি নিরাপদ থাকে, ট্রিগার/অডিট চলে এবং ভুল হলে \`ROLLBACK\` করা যায়। (বৃহৎ লগ আর্কাইভে সাধারণত Partition \`DROP\` ব্যবহৃত হয়)।`
      },
      {
        q: 'Explain the exact logical query execution order of SQL (`FROM` through `LIMIT`). Using this order, justify: (a) why column aliases fail in `WHERE` but work in `ORDER BY`, (b) why `WHERE` cannot contain `SUM()`/`COUNT()`, and (c) why non-aggregate filters belong in `WHERE` instead of `HAVING`.',
        marks: 10,
        framework: '1. List all 8 logical stages in order | 2. Justify (a), (b), (c) directly referencing stage numbers.',
        modelAnswer: `Step 1 (৮টি Logical Execution ধাপ):
\`1. FROM/JOIN/ON → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. SELECT → 6. DISTINCT → 7. ORDER BY → 8. LIMIT/OFFSET\`

Step 2 (৩টি যুক্তির প্রমাণ):
• **(a) Alias Error:** \`SELECT\`-এর alias তৈরি হয় **ধাপ ৫**-এ; তাই \`WHERE\` (**ধাপ ২**) একে চেনে না। কিন্তু \`ORDER BY\` (**ধাপ ৭**) চলে \`SELECT\`-এর পরে, তাই সেখানে alias বৈধ!
• **(b) Aggregate in WHERE:** \`SUM()\`/\`COUNT()\`-এর মতো অ্যাগ্রিগেট গণনার জন্য গ্রুপ তৈরি হওয়া দরকার (**ধাপ ৩**)। \`WHERE\` (**ধাপ ২**) চলে গ্রুপিংয়ের আগে — তাই অবৈধ!
• **(c) WHERE vs HAVING Speed:** নন-অ্যাগ্রিগেট শর্ত (যেমন \`branch = 'Motijheel'\`) \`WHERE\`-এ রাখলে **ধাপ ২**-তেই অপ্রয়োজনীয় সারি বাদ পড়ে, ফলে গ্রুপ করার ডেটা অনেক কমে গিয়ে কুয়েরি দ্রুত হয়।`
      },
      {
        q: 'Consider schemas `Branch(bname, city)`, `Account(ano, bname, balance)`, `Customer(cid, cname, city)`, and `Depositor(cid, ano)`. Write clean SQL queries for: (a) Total balance per city where total balance exceeds 500000 (sorted DESC), (b) All customers who have NO account (using LEFT JOIN anti-join), (c) Customers who hold accounts in both Dhaka AND Sylhet branches (using INTERSECT or GROUP BY/HAVING), and (d) Average account balance treating NULL balances as 0.',
        marks: 15,
        diagram: 'fig-db-sql-joins',
        framework: 'Write syntactically correct ANSI SQL for (a)-(d) and briefly note why HAVING/COALESCE/IS NULL is used.',
        modelAnswer: `Step 1 (a — শহরভিত্তিক মোট ব্যালেন্স > 500000):
\`SELECT b.city, SUM(a.balance) AS total_bal FROM Branch b JOIN Account a ON b.bname = a.bname GROUP BY b.city HAVING SUM(a.balance) > 500000 ORDER BY total_bal DESC;\`

Step 2 (b — কোনো অ্যাকাউন্ট নেই এমন গ্রাহক — Anti-Join):
\`SELECT c.cid, c.cname FROM Customer c LEFT JOIN Depositor d ON c.cid = d.cid WHERE d.ano IS NULL;\`

Step 3 (c — Dhaka এবং Sylhet উভয় শহরে অ্যাকাউন্টধারী গ্রাহক):
\`SELECT d.cid FROM Depositor d JOIN Account a ON d.ano = a.ano JOIN Branch b ON a.bname = b.bname WHERE b.city = 'Dhaka' INTERSECT SELECT d.cid FROM Depositor d JOIN Account a ON d.ano = a.ano JOIN Branch b ON a.bname = b.bname WHERE b.city = 'Sylhet';\`

Step 4 (d — NULL-কে 0 ধরে গড় ব্যালেন্স):
\`SELECT AVG(COALESCE(balance, 0)) AS avg_bal_zero FROM Account;\``
      },
      {
        q: 'Explain SQL’s Three-Valued Logic (3VL) with the truth table for `AND`, `OR`, and `NOT`. Then contrast how `NULL` behaves inside: (i) `INNER JOIN` vs `LEFT JOIN`, (ii) `COUNT(*)` vs `COUNT(col)` vs `AVG(col)`, and (iii) `UNION` vs `GROUP BY`.',
        marks: 15,
        framework: '1. Show 3VL rules (TRUE/FALSE/UNKNOWN) | 2. Explain (i), (ii), (iii) with short concrete numbers.',
        modelAnswer: `Step 1 (Three-Valued Logic — \`F=0, U=0.5, T=1\`):
• \`AND = min(a, b)\`: \`FALSE AND UNKNOWN = FALSE\`, \`TRUE AND UNKNOWN = UNKNOWN\`।
• \`OR = max(a, b)\`: \`TRUE OR UNKNOWN = TRUE\`, \`FALSE OR UNKNOWN = UNKNOWN\`।
• \`NOT UNKNOWN = UNKNOWN\`। (\`WHERE\` কেবল \`TRUE\` সারি রাখে; \`IS NULL\` ব্যবহার বাধ্যতামূলক!)

Step 2 (NULL-এর আচরণ ৩টি ক্ষেত্রে):
• **(i) JOINs:** \`ON A.k = B.k\` শর্তে \`NULL = NULL\` → \`UNKNOWN\`, তাই \`INNER JOIN\`-এ NULL ম্যাচ করে **না**; কিন্তু \`LEFT JOIN\` বাম টেবিলের NULL সারিকে আনম্যাচড রেখেই ফেরত দেয়!
• **(ii) Aggregates:** \`[10, NULL, 20]\`-এ \`COUNT(*) = 3\`, \`COUNT(col) = 2\`, \`AVG(col) = 30/2 = 15\` (NULL উপেক্ষিত; ফাঁকা টেবিলে \`SUM = NULL\`)।
• **(iii) UNION ও GROUP BY:** সাধারণ তুলনার বিপরীতে \`UNION\`, \`INTERSECT\`, \`EXCEPT\`, \`DISTINCT\` ও \`GROUP BY\` সব \`NULL\` মানকে ==সমান== ধরে একত্র করে!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Subqueries, Classic Bank IT Queries, CTEs, Window Functions, Views, Procedures & Triggers
  // =========================================================================
  {
    id: 'it-dbms-ch4-sql-subqueries-views-window',
    title: 'Chapter 4: Subqueries, Classic Bank IT Queries, CTEs, Window Functions, Views, Procedures & Triggers',
    textbook: 'Korth & Sudarshan • Itzik Ben-Gan (T-SQL Fundamentals) • BB AP, Combined Bank Officer IT, BIBM & BUET CSE Govt IT',
    basicsBn: 'বাংলাদেশ ব্যাংক Assistant Programmer, Combined Bank Officer (IT) এবং BUET CSE লিখিত পরীক্ষায় বাস্তব SQL কুয়েরি লেখার প্রশ্ন প্রায় সবসময় আসে এই অধ্যায় থেকে! Nested বনাম Correlated Subquery, ভয়ংকর NOT IN NULL Trap, ক্লাসিক ব্যাংক IT কুয়েরি (Nth Highest Salary ৩ উপায়ে, Dept-wise Top-N, Duplicate Row Detection ও Deletion, Employee vs Manager), Common Table Expressions (WITH ও Recursive CTE), Window Functions (ROW_NUMBER, RANK, DENSE_RANK, LEAD/LAG, Running Totals), Views (Simple vs Complex vs Materialized), এবং Stored Procedures, Functions, Cursors ও Triggers — সবকিছুই এখানে প্রমিত SQL ও সমাধানকৃত ট্রেসসহ দেওয়া হলো।',
    sections: [
      {
        heading: 'Nested vs Correlated Subqueries & The Infamous `NOT IN` NULL Trap',
        body: 'একটি SQL কুয়েরির ভেতরে আরেকটি `SELECT` থাকলে তাকে Subquery বলে। Outer কুয়েরির ওপর নির্ভরশীলতা আছে কি না — তার ভিত্তিতে এটি ২ প্রকার, আর `NOT IN` ব্যবহারে একটি ভয়াবহ `NULL` ফাঁদ লুকিয়ে থাকে!',
        diagram: 'fig-db-rel-algebra',
        bullets: [
          'Non-Correlated (Nested) Subquery: ভেতরের কুয়েরিটি বাইরের কুয়েরির কোনো কলামের ওপর নির্ভর করে **না**; এটি একবারই execute হয় এবং এর ফলাফল বাইরের কুয়েরিতে পাস হয় (যেমন `WHERE sal > (SELECT AVG(sal) FROM Emp)`)।',
          'Correlated Subquery: ভেতরের কুয়েরিটি বাইরের কুয়েরির প্রতিটি সারির কলাম রেফার করে — তাই যৌক্তিকভাবে বাইরের **প্রতিটি সারির জন্য ১ বার করে** চলে (যেমন নিজ ডিপার্টমেন্টের গড়ের চেয়ে বেশি বেতন: `WHERE e.sal > (SELECT AVG(sal) FROM Emp WHERE dept = e.dept)`)।',
          'Set Comparison Operators (`IN`, `ANY`, `ALL`): `x > ALL (10, 20)` মানে `x > 20` (**সর্বোচ্চের চেয়ে বড়** — `MAX`); `x > ANY (10, 20)` মানে `x > 10` (**সর্বনিম্নের চেয়ে বড়** — `MIN`); `= ANY` হলো `IN`-এর সমান, আর `<> ALL` হলো `NOT IN`-এর সমান!',
          '`EXISTS` / `NOT EXISTS`: কেবল **Boolean (TRUE/FALSE)** চেক করে যে ভেতরের সাবকুয়েরিতে অন্তত ১টি সারি আছে কি না — কোনো কলাম রিটার্ন করে না (`SELECT 1 ...` যথেষ্ট) এবং প্রথম ম্যাচ পেলেই **short-circuit** করে থেমে যায়!',
          'The Infamous `NOT IN` NULL Trap: যদি সাবকুয়েরির ফলাফলে একটিও **`NULL`** থাকে, তবে `WHERE id NOT IN (2, NULL)` পরিণত হয় `id != 2 AND id != NULL` ⇒ `TRUE AND UNKNOWN` ⇒ **`UNKNOWN`**! ফলে **পুরো কুয়েরিটি সর্বদা 0টি সারি (empty set) রিটার্ন করে!**',
          'Safe Fix: `NOT IN`-এর বদলে সর্বদা **`NOT EXISTS`** অথবা **`LEFT JOIN ... WHERE ... IS NULL`** ব্যবহার করো, নতুবা সাবকুয়েরিতে স্পষ্টভাবে **`WHERE col IS NOT NULL`** দাও!'
        ]
      },
      {
        heading: 'Classic Bank IT SQL Patterns: Nth Highest Salary, Top-N, Duplicates & Hierarchy',
        body: 'BB AP ও Combined Bank IT লিখিত পরীক্ষায় ৪টি ক্লাসিক কুয়েরি বারবার ঘুরিয়ে ফিরিয়ে আসে। প্রতিটি প্যাটার্ন একবার আয়ত্ত করে নিলে পরীক্ষায় পূর্ণ নম্বর নিশ্চিত।',
        bullets: [
          'Nth Highest Salary — Method 1 (`DENSE_RANK` — আধুনিক ও টাই-নিরাপদ!): `WITH r AS (SELECT sal, DENSE_RANK() OVER (ORDER BY sal DESC) AS dr FROM Emp) SELECT DISTINCT sal FROM r WHERE dr = N;` (সব DBMS-এ নির্ভুল ও দ্রুত!)।',
          'Nth Highest Salary — Method 2 (Correlated Subquery — যেকোনো DBMS!): `SELECT DISTINCT e1.sal FROM Emp e1 WHERE N - 1 = (SELECT COUNT(DISTINCT e2.sal) FROM Emp e2 WHERE e2.sal > e1.sal);` (যেমন 2nd highest-এ `N - 1 = 1` জন কর্মী তার চেয়ে বেশি বেতন পায়!)।',
          'Nth Highest Salary — Method 3 (`LIMIT`/`OFFSET` — MySQL/PG): `SELECT DISTINCT sal FROM Emp ORDER BY sal DESC LIMIT 1 OFFSET N-1;` (সতর্কতা: `DISTINCT` না দিলে ডুপ্লিকেট বেতনে ভুল উত্তর আসে!)।',
          'Duplicate Row Detection: `SELECT email, COUNT(*) FROM Customer GROUP BY email HAVING COUNT(*) > 1;` — যেসব ইমেইল ২ বা ততোধিকবার আছে তা দেখায়।',
          'Duplicate Row Deletion (Keep Lowest `id`): `DELETE FROM Customer WHERE id NOT IN (SELECT MIN(id) FROM Customer GROUP BY email);` (অথবা `ROW_NUMBER() OVER (PARTITION BY email ORDER BY id)` ব্যবহার করে `rn > 1` মুছে ফেলা — বড় টেবিলে সুপার ফাস্ট!)।',
          'Employees Earning More Than Their Manager (Self-Join): `SELECT e.name FROM Emp e JOIN Emp m ON e.mgr_id = m.id WHERE e.sal > m.sal;` — আর *"যারা কারও ম্যানেজার"* খুঁজতে `EXISTS (SELECT 1 FROM Emp e WHERE e.mgr_id = m.id)`।'
        ]
      },
      {
        heading: 'Common Table Expressions (CTEs): Non-Recursive & Recursive `WITH` Queries',
        body: 'SQL:1999-এ প্রবর্তিত CTE (`WITH cte_name AS (...)`) জটিল নেস্টেড সাবকুয়েরিকে পরিষ্কার, পাঠযোগ্য এবং মডুলার ধাপে ভেঙে দেয় — এবং **Recursive CTE** খাঁটি Relational Algebra-র সীমাবদ্ধতা (Transitive Closure!) অতিক্রম করে।',
        bullets: [
          'Non-Recursive CTE সিনট্যাক্স: `WITH HighSal AS (SELECT * FROM Emp WHERE sal > 80000) SELECT dept, COUNT(*) FROM HighSal GROUP BY dept;` — কেবল **ওই একটি স্টেটমেন্টের** ভেতরেই দৃশ্যমান (টেবিল তৈরি করে না)।',
          'Multiple Chained CTEs: একটি `WITH`-এ কমা দিয়ে একাধিক CTE লেখা যায় এবং পরের CTE আগেরটিকে রেফার করতে পারে (যেমন `WITH A AS (...), B AS (SELECT * FROM A ...) SELECT * FROM B;`)।',
          'CTE vs Subquery vs Temp Table vs View: Subquery পড়তে জটিল; CTE পাঠযোগ্য ও একই কুয়েরিতে একাধিকবার রেফার করা যায়; Temp Table (`#temp`) session জুড়ে টিকে থাকে ও ইনডেক্স করা যায়; View স্থায়ীভাবে Data Dictionary-তে সংরক্ষিত থাকে।',
          'Recursive CTE Structure (Transitive Closure): এতে অবশ্যই ২টি অংশ `UNION ALL` দিয়ে যুক্ত থাকে — (১) **Anchor Member** (base case, যেমন CEO যেখানে `mgr_id IS NULL`), এবং (২) **Recursive Member** (যা CTE-টিকে নিজেকেই রেফার করে প্রতি ধাপে নিচের স্তর আনে)।',
          'Org Chart / Bill of Materials / Graph Path: `WITH RECURSIVE Org AS (SELECT id, mgr_id, 1 AS lvl FROM Emp WHERE mgr_id IS NULL UNION ALL SELECT e.id, e.mgr_id, o.lvl + 1 FROM Emp e JOIN Org o ON e.mgr_id = o.id) SELECT * FROM Org;`।',
          'Cycle Protection & Termination: ডেটায় চক্র (A → B → A) থাকলে Recursive CTE ইনফিনিট লুপে চলে যায়; প্রতিরোধে গভীরতার সীমা (`WHERE o.lvl < 10`) বা PostgreSQL/Oracle-এর `CYCLE` ক্লজ ব্যবহার করা হয়।'
        ]
      },
      {
        heading: 'Window Functions: `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LEAD/LAG` & Running Totals',
        body: 'সাধারণ `GROUP BY` সারিগুলোকে সংকুচিত (collapse) করে ১টি সারিতে নামায়; কিন্তু **Window Function (`OVER (...)`)** প্রতিটি সারি অক্ষত রেখেই তার ওপর র্যাংক, রানিং টোটাল বা আগের/পরের সারির তুলনা গণনা করে!',
        diagram: 'fig-db-sql-joins',
        bullets: [
          'Core Syntax: `func() OVER (PARTITION BY dept ORDER BY sal DESC ROWS BETWEEN ...)` — `PARTITION BY` হলো সারি-না-কমানো গ্রুপিং, আর `ORDER BY` নির্ধারণ করে উইন্ডোর ভেতরের ক্রম।',
          '`ROW_NUMBER()` (1, 2, 3, 4, 5): সমান মান (tie) থাকলেও প্রতি সারিকে জোর করে **অনন্য ক্রমিক নম্বর** দেয় — Dept-wise Top-1 ও Deduplication-এ সেরা!',
          '`RANK()` (1, 2, 2, 4, 5): টাই হলে সমান র্যাংক দেয় এবং **পরবর্তী সংখ্যাগুলো এড়িয়ে (gap) যায়**! (অলিম্পিক মেডেল র্যাংকিং: দুজন সিলভার হলে পরবর্তীজন ৪র্থ)।',
          '`DENSE_RANK()` (1, 2, 2, 3, 4): টাই হলে সমান র্যাংক দেয় এবং **কোনো ফাঁক (gap) রাখে না**! **Nth Highest Salary**-এর জন্য এটিই সবচেয়ে নিরাপদ ফাংশন!',
          '`LAG()` ও `LEAD()`: একই কুয়েরিতে সেলফ-জয়েন ছাড়াই আগের (`LAG(col, 1, 0)`) বা পরের (`LEAD(col, 1)`) সারির মান আনে — মাসিক ব্যালেন্স পরিবর্তন (`bal - LAG(bal)`) ও গ্রোথ (%) হিসাবের জন্য অপরিহার্য!',
          'Running Total & `WHERE` Restriction: `SUM(amt) OVER (ORDER BY tx_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`। **জরুরি ফাঁদ:** Window Function **`WHERE` বা `GROUP BY`-এ লেখা যায় না!** (কারণ এটি `SELECT` ধাপে চলে!) ফিল্টার করতে CTE বা Subquery দিয়ে মুড়ে দাও।'
        ]
      },
      {
        heading: 'Views: Simple vs Complex vs Materialized Views & Updatability Rules',
        body: 'View হলো একটি **Virtual Table** যা কোনো `SELECT` কুয়েরির ওপর ভিত্তি করে তৈরি হয়। সাধারণ View নিজে ডেটা স্টোর করে না (কেবল কুয়েরি ডেফিনিশন Data Dictionary-তে রাখে), তবে **Materialized View** ফলাফল ডিস্কে ক্যাশ করে রাখে!',
        bullets: [
          'Views-এর প্রধান সুবিধা: (১) **নিরাপত্তা** (সংবেদনশীল কলাম যেমন `salary`, `nid` লুকানো), (২) **জটিলতা লুকানো** (৫-টেবিল জয়েনকে এক নামে প্রকাশ), (৩) **Logical Data Independence** (বেস টেবিল ভাঙলেও ভিউ অক্ষত)।',
          'Simple View (Updatable): একটিই বেস টেবিল থেকে তৈরি; এতে `GROUP BY`, `DISTINCT`, Aggregate, `UNION`, বা Window Function থাকে **না** এবং `NOT NULL` কলাম বাদ যায় না → এর ওপর `INSERT`/`UPDATE`/`DELETE` সাধারণত **অনুমোদিত**!',
          'Complex View (Non-Updatable): একাধিক টেবিলের `JOIN`, `GROUP BY`, `HAVING`, `DISTINCT`, `UNION` বা Aggregate ধারণ করে → সাধারণত **Read-Only** (আপডেট করতে `INSTEAD OF` ট্রিগার লাগে)।',
          '`WITH CHECK OPTION`: ভিউয়ের মাধ্যমে এমন `INSERT` বা `UPDATE` ব্লক করে যা ভিউয়ের নিজস্ব `WHERE` শর্ত লঙ্ঘন করে (যেমন `Dhaka_Customers` ভিউয়ে `city = \'Sylhet\'` ইনসার্ট করা ঠেকায়!)।',
          'Materialized View (Indexed View): সাধারণ ভিউ প্রতিবার বেস টেবিল স্ক্যান করে; **Materialized View** ফলাফল **শারীরিকভাবে ডিস্কে সংরক্ষণ করে** (OLAP/ড্যাশবোর্ডে সুপার ফাস্ট!) — তবে বেস ডেটা বদলালে **`REFRESH`** (ON COMMIT বা ON DEMAND) করতে হয়।',
          'Drop Base Table Impact: বেস টেবিল ড্রপ বা কলাম রিনেম হলে সাধারণ ভিউ অকার্যকর (invalid) হয়ে যায় (`DROP VIEW` করতে হয়)।'
        ]
      },
      {
        heading: 'Stored Procedures, User-Defined Functions, Cursors & Triggers',
        body: 'বিজনেস লজিক, অডিটিং এবং ব্যাচ প্রসেসিং সরাসরি ডাটাবেস সার্ভারে চালানোর জন্য PL/SQL (Oracle) বা T-SQL (SQL Server) / PL/pgSQL প্রোগ্রামিং অবজেক্ট ব্যবহৃত হয়।',
        bullets: [
          'Stored Procedure (SP): প্রি-কম্পাইলড SQL ব্লক যা `EXEC`/`CALL` দিয়ে চালানো হয়; **0, 1 বা একাধিক মান** (`IN`, `OUT`, `INOUT`) ফেরত দিতে পারে, `DML` ও `COMMIT`/`ROLLBACK` করতে পারে, কিন্তু সাধারণ `SELECT`-এর ভেতর কল করা যায় **না**!',
          'User-Defined Function (UDF): বাধ্যতামূলকভাবে **ঠিক ১টি মান** (scalar বা table) `RETURN` করে, `SELECT`/`WHERE` ক্লজের ভেতর ব্যবহার করা যায়, কিন্তু সাধারণত ডাটাবেসের অবস্থা পরিবর্তন (side-effect DML বা `COMMIT`) করতে পারে **না**!',
          'Triggers (Event-Driven): কোনো টেবিলে `INSERT`, `UPDATE`, `DELETE` ঘটলে **স্বয়ংক্রিয়ভাবে** চলে। টাইমিং: **`BEFORE`** (ভ্যালিডেশন/ডেটা পরিবর্তন), **`AFTER`** (অডিট লগ লেখা), **`INSTEAD OF`** (কমপ্লেক্স ভিউ আপডেট)। স্কোপ: **`FOR EACH ROW`** (প্রতি সারিতে ১বার — `NEW`/`OLD` অ্যাক্সেস) বনাম **`FOR EACH STATEMENT`** (পুরো কমান্ডে ১বার)।',
          'Trigger Infinite Recursion Risk: `AFTER UPDATE` ট্রিগার যদি আবার একই টেবিলে `UPDATE` চালায়, তবে অসীম লুপ (Mutating Table error / recursion limit) ঘটতে পারে!',
          'Cursors (Row-by-Row Processing): SQL সাধারণত Set-based; যখন অনিবার্যভাবে একটি একটি সারি লুপ করে প্রক্রিয়া করতে হয় তখন Cursor ব্যবহৃত হয়। জীবনচক্র: **`DECLARE → OPEN → FETCH (loop) → CLOSE → DEALLOCATE`**। (বড় ডেটায় ধীর — সম্ভব হলে Set-based SQL/Window Function ব্যবহার করো!)।',
          'SQL Injection Prevention: ডাইনামিক SQL স্ট্রিং কনক্যাটেনেশন (`"WHERE u=\'" + input + "\'"`) মারাত্মক ঝুঁকিপূর্ণ! সর্বদা **Parameterized Queries / Prepared Statements** ব্যবহার করো।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Ranking Window Functions Compared on Salaries [90k, 80k, 80k, 70k, 60k]',
        headers: ['Function', 'Rank for 90k', 'Rank for 80k (#1)', 'Rank for 80k (#2)', 'Rank for 70k', 'Best Exam / Prod Use Case'],
        rows: [
          ['ROW_NUMBER()', '1', '2', '3', '4', 'Strict Top-1 per dept / Dedup'],
          ['RANK()', '1', '2', '2', '4 (gap!)', 'Competition / Olympic rank'],
          ['DENSE_RANK()', '1', '2', '2', '3 (no gap)', 'Nth Highest Salary (tie-safe)'],
          ['NTILE(2)', '1', '1', '1', '2', 'Quartiles / Percentiles'],
          ['LAG(sal, 1)', 'NULL', '90k', '80k', '80k', 'Compare with previous row'],
          ['LEAD(sal, 1)', '80k', '80k', '70k', '60k', 'Compare with next row'],
          ['SUM() OVER (DESC)', '90k', '170k', '250k', '320k', 'Running total (ROWS frame)'],
          ['AVG() OVER ()', '76k', '76k', '76k', '76k', 'Row vs global average']
        ]
      },
      {
        title: 'Table 4.2: Stored Procedure vs User-Defined Function vs Trigger vs Cursor',
        headers: ['Feature', 'Stored Procedure', 'Function (UDF)', 'Trigger', 'Cursor', 'Exam Key Point'],
        rows: [
          ['How Invoked', 'Explicit CALL / EXEC', 'Inside SELECT / WHERE', 'Auto on DML event', 'Loop inside proc/block', 'Trigger cannot be called directly'],
          ['Return Value', '0, 1, or many (OUT)', 'MUST return 1 value', 'None (void)', 'Fetches 1 row at a time', 'Function mandatory RETURN'],
          ['DML Allowed?', 'Yes (INS/UPD/DEL)', 'No (read-only rule)', 'Yes (watch recursion)', 'Used for row logic', 'Pure UDF avoids side effects'],
          ['TCL (COMMIT)?', 'Yes', 'No', 'No (part of caller tx)', 'Depends on outer block', 'Trigger rolls back w/ statement'],
          ['In SELECT Clause?', 'No', 'YES', 'No', 'No', 'SELECT dbo.fn_tax(sal)'],
          ['IN/OUT Params', 'IN, OUT, INOUT', 'IN only (standard)', 'NEW / OLD pseudorecs', 'Query params', 'Trigger uses :NEW and :OLD'],
          ['Performance', 'High (compiled plan)', 'Row-wise overhead', 'Adds latency to DML', 'Slowest (RBAR)', 'Avoid cursors on huge sets'],
          ['Best Use Case', 'Fund transfer workflow', 'Tax/EMI calculation', 'Audit log & validation', 'Legacy complex billing', 'Parameterized SP stops SQLi']
        ]
      },
      {
        title: 'Table 4.3: View Types & Subquery Operator Comparison',
        headers: ['Construct', 'Stores Data on Disk?', 'Updatable?', 'Handles NULL Safely?', 'Performance / Refresh', 'Key Constraint / Rule'],
        rows: [
          ['Simple View', 'No (query only)', 'Yes (single table)', 'Standard SQL', 'Evaluated every query', 'No GROUP BY/DISTINCT/JOIN'],
          ['Complex View', 'No (query only)', 'No (read-only)', 'Standard SQL', 'Evaluated every query', 'INSTEAD OF trigger to update'],
          ['Materialized View', 'Yes (cached copy)', 'Usually read-only', 'Standard SQL', 'Fast read; needs REFRESH', 'Best for OLAP/BI dashboards'],
          ['WITH CHECK OPTION', 'No (constraint on view)', 'Checked on DML', 'Standard SQL', 'Negligible overhead', 'Rejects rows outside WHERE'],
          ['IN (subquery)', 'N/A', 'N/A', 'Yes (returns matches)', 'Good for small lists', 'Equal to = ANY(...)'],
          ['NOT IN (subquery)', 'N/A', 'N/A', 'NO! (NULL → 0 rows!)', 'Dangerous if nullable', 'Filter IS NOT NULL or avoid'],
          ['EXISTS / NOT EXISTS', 'N/A', 'N/A', 'YES (100% safe!)', 'Fast (short-circuits)', 'Tests existence only'],
          ['> ALL / > ANY', 'N/A', 'N/A', 'ALL fails on NULL', 'Compare w/ MAX / MIN', 'ALL=every, ANY=at least one']
        ]
      }
    ],
    formulas: [
      {
        name: 'Correlated Subquery Condition for Nth Highest Salary',
        eq: 'N − 1 = COUNT(DISTINCT e2.sal)   where e2.sal > e1.sal',
        note: 'For 2nd highest (N = 2), exactly 1 distinct salary must be strictly greater than e1.sal.'
      },
      {
        name: 'NOT IN NULL Expansion Law',
        eq: 'x NOT IN (a, NULL) ≡ (x ≠ a) ∧ (x ≠ NULL) ≡ (x ≠ a) ∧ UNKNOWN',
        note: 'Yields FALSE (if x = a) or UNKNOWN (if x ≠ a) — NEVER TRUE, hence 0 rows returned!'
      },
      {
        name: 'ALL & ANY Aggregate Equivalence (Non-Empty, No NULLs)',
        eq: 'x > ALL(S) ≡ x > MAX(S)   |   x > ANY(S) ≡ x > MIN(S)',
        note: 'Careful: if S is empty, x > ALL(∅) is TRUE (vacuous truth) while x > ANY(∅) is FALSE!'
      },
      {
        name: 'DENSE_RANK vs RANK Gap Relation',
        eq: 'DENSE_RANK(x) ≤ RANK(x) ≤ ROW_NUMBER(x)',
        note: 'All three equal when there are no ties in the ORDER BY column.'
      },
      {
        name: 'Running Balance via Window Function',
        eq: 'RunBal_t = Σ_(i=1..t) Amt_i = SUM(Amt) OVER (ORDER BY tx_date)',
        note: 'Use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW to avoid tie-grouping jumps (RANGE default!).'
      },
      {
        name: 'Period-over-Period Growth Using LAG()',
        eq: 'Growth% = [[Curr − LAG(Curr, 1)|NULLIF(LAG(Curr, 1), 0)]] × 100',
        note: 'LAG avoids an expensive self-join; NULLIF guards against divide-by-zero.'
      },
      {
        name: 'Recursive CTE Structure',
        eq: 'CTE = Anchor UNION ALL Recursive(CTE)',
        note: 'Runs iteratively until the recursive member produces zero new rows (fixpoint reached).'
      },
      {
        name: 'LIMIT/OFFSET Pagination Formula (Page p, Size k)',
        eq: 'OFFSET = (p − 1) × k   |   LIMIT = k',
        note: 'Page 3 with 20 rows/page skips (3 − 1) × 20 = 40 rows and fetches 20 rows.'
      },
      {
        name: 'Duplicate Group Count',
        eq: 'Excess_Rows = Σ_(g: count > 1) (COUNT_g − 1)',
        note: 'Exact number of redundant rows removed during deduplication keeping 1 row per group.'
      },
      {
        name: 'Correlated Subquery Worst-Case Naive Cost',
        eq: 'Ops_naive = ∣Outer∣ × ∣Inner∣',
        note: 'Index the correlated join column or rewrite as JOIN/Window to reduce to O(n log n) or O(n).'
      }
    ],
    workedExamples: [
      {
        title: 'Example 4.1: Tracing the Infamous `NOT IN` NULL Trap',
        problem: 'Table `Emp(id)` = `[1, 2, 3, 4]`. Table `Mgr(mgr_id)` = `[2, NULL]`. Find the exact output of: (a) `SELECT id FROM Emp WHERE id NOT IN (SELECT mgr_id FROM Mgr);`, (b) `SELECT id FROM Emp WHERE id NOT IN (SELECT mgr_id FROM Mgr WHERE mgr_id IS NOT NULL);`, and (c) `SELECT id FROM Emp e WHERE NOT EXISTS (SELECT 1 FROM Mgr m WHERE m.mgr_id = e.id);`.',
        steps: `Given Data:
\`Emp = [1, 2, 3, 4]\` | \`Mgr = [2, NULL]\`

Step 1 (Query a — \`NOT IN (2, NULL)\`):
• \`id = 1\`: \`1 != 2 AND 1 != NULL\` → \`TRUE AND UNKNOWN\` → **UNKNOWN** (dropped!)
• \`id = 2\`: \`2 != 2 AND 2 != NULL\` → \`FALSE AND UNKNOWN\` → **FALSE** (dropped!)
• \`id = 3\`: \`TRUE AND UNKNOWN\` → **UNKNOWN** (dropped!)
• \`id = 4\`: \`TRUE AND UNKNOWN\` → **UNKNOWN** (dropped!)
Result = ==0 rows (empty set!)==

Step 2 (Query b — Filter \`IS NOT NULL\` inside subquery):
Subquery returns \`[2]\` only.
Result = =={1, 3, 4} (3 rows)==

Step 3 (Query c — \`NOT EXISTS\`):
• \`e.id = 2\`: inner finds \`m.mgr_id = 2\` → \`EXISTS = TRUE\` → \`NOT EXISTS = FALSE\` (dropped)
• \`e.id = 1, 3, 4\`: inner compares \`m.mgr_id = 1\`: \`2=1\` (FALSE), \`NULL=1\` (UNKNOWN) → inner returns 0 rows → \`EXISTS = FALSE\` → \`NOT EXISTS = TRUE\` (kept!)
Result = =={1, 3, 4} (3 rows)==

Answer: (a) ==0 rows==, (b) =={1, 3, 4}==, (c) =={1, 3, 4}==`,
        shortcut: 'পরীক্ষায় `NOT IN` দেখলেই সবার আগে চেক করো সাবকুয়েরিতে `NULL` আসতে পারে কি না! ১টি `NULL` থাকলেই উত্তর চোখ বন্ধ করে **0 rows**!'
      },
      {
        title: 'Example 4.2: Window Ranking Functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`) & Nth Highest',
        problem: 'Given `Emp(name, dept, sal)`: `(A, IT, 90000), (B, IT, 80000), (C, IT, 80000), (D, IT, 70000), (E, IT, 60000)`. Compute `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` ordered by `sal DESC`. Which employees are returned for 3rd highest salary under each function?',
        steps: `Given Data:
Salaries DESC: \`A: 90k, B: 80k, C: 80k, D: 70k, E: 60k\`

Step 1 (Compute All Three Functions):
• \`A (90k)\`: ROW_NUMBER = **1**, RANK = **1**, DENSE_RANK = **1**
• \`B (80k)\`: ROW_NUMBER = **2**, RANK = **2**, DENSE_RANK = **2**
• \`C (80k)\`: ROW_NUMBER = **3**, RANK = **2**, DENSE_RANK = **2** (tie!)
• \`D (70k)\`: ROW_NUMBER = **4**, RANK = **4** (skips 3!), DENSE_RANK = **3** (no gap!)
• \`E (60k)\`: ROW_NUMBER = **5**, RANK = **5**, DENSE_RANK = **4**

Step 2 (Compare Filter \`= 3\`):
• \`ROW_NUMBER() = 3\` → returns **C (80k)** (WRONG for 3rd highest distinct!)
• \`RANK() = 3\` → returns **0 rows** (because rank 3 was skipped!)
• \`DENSE_RANK() = 3\` → returns ==D (70k)== (EXACT 3rd highest distinct salary!)

Answer: Always use ==\`DENSE_RANK()\`== for Nth highest salary (here ==D, 70000==)!`,
        shortcut: 'মনে রাখো: `ROW_NUMBER` = কখনো টাই না (`1,2,3,4,5`); `RANK` = গ্যাপ থাকে (`1,2,2,4,5`); `DENSE_RANK` = ঘন/কোনো গ্যাপ নেই (`1,2,2,3,4`)!'
      },
      {
        title: 'Example 4.3: Department-Wise Top-2 Salaries Using CTE + Window Function',
        problem: 'Write a single clean SQL query to find the **top 2 highest distinct salaries** (including ties) in EACH department from `Emp(emp_id, name, dept_id, salary)`. Explain why you cannot write `DENSE_RANK() <= 2` inside `WHERE` directly.',
        steps: `Given Data:
Table: \`Emp(emp_id, name, dept_id, salary)\`

Step 1 (Why \`WHERE DENSE_RANK() ...\` Fails):
Window functions execute during the **\`SELECT\`** stage (Step 5), which runs **AFTER** \`WHERE\` (Step 2) and \`HAVING\` (Step 4). Therefore, filtering directly on a window function requires wrapping it in a **CTE** or **Derived Table**!

Step 2 (Clean CTE Solution):
\`WITH RankedEmp AS ( SELECT emp_id, name, dept_id, salary, DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dr FROM Emp ) SELECT dept_id, name, salary FROM RankedEmp WHERE dr <= 2 ORDER BY dept_id, salary DESC;\`

Step 3 (Verify Behavior):
• \`PARTITION BY dept_id\` resets the ranking counter to \`1\` for each department.
• \`dr <= 2\` returns all ties in the top 2 distinct salary tiers! (If you strictly want at most 2 *rows* per dept, replace \`DENSE_RANK()\` with \`ROW_NUMBER()\`.)

Answer: Wrap ==\`DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC)\`== in a CTE, then filter ==\`WHERE dr <= 2\`==!`,
        shortcut: 'পরীক্ষায় "Top-N per Group" দেখলেই টেমপ্লেট: `WITH r AS (SELECT ..., DENSE_RANK() OVER (PARTITION BY grp ORDER BY val DESC) AS rk FROM T) SELECT * FROM r WHERE rk <= N;`!'
      },
      {
        title: 'Example 4.4: 2nd Highest Salary — Comparing 3 Classic Methods on Ties & Edge Cases',
        problem: 'Evaluate 3 classic SQL queries for **2nd highest salary** on (Case A) `[50000, 50000, 40000]`, (Case B) `[50000]`, and (Case C) `[50000, NULL, 40000]`.',
        steps: `Given Data:
• Case A: \`[50000, 50000, 40000]\` (tie at top)
• Case B: \`[50000]\` (only 1 salary)
• Case C: \`[50000, NULL, 40000]\` (contains NULL)

Step 1 (Method 1 — Nested \`MAX\`):
\`SELECT MAX(sal) FROM Emp WHERE sal < (SELECT MAX(sal) FROM Emp);\`
• Case A: \`< 50000\` → \`MAX(40000)\` = ==40000== (✓)
• Case B: \`< 50000\` → empty → \`MAX\` = ==NULL== (✓)
• Case C: \`NULL < 50000\` is UNKNOWN (ignored) → ==40000== (✓)

Step 2 (Method 2 — Correlated Subquery):
\`SELECT DISTINCT e1.sal FROM Emp e1 WHERE 1 = (SELECT COUNT(DISTINCT e2.sal) FROM Emp e2 WHERE e2.sal > e1.sal);\`
• Case A: for \`40000\`, strictly greater distinct is \`{50000}\` (count=1) → ==40000== (✓)
• Case B: 0 rows (wrap in scalar subquery if NULL desired)
• Case C: ignores NULL automatically → ==40000== (✓)

Step 3 (Method 3 — \`LIMIT 1 OFFSET 1\` with \`DISTINCT\`):
\`SELECT DISTINCT sal FROM Emp ORDER BY sal DESC LIMIT 1 OFFSET 1;\`
• Case A: **WITH \`DISTINCT\`** → ==40000== (✓) | **WITHOUT \`DISTINCT\`** → \`50000\` (✗ BUG!)
• Case C: Watch out — \`ORDER BY sal DESC\` puts \`NULL\` **FIRST** in PostgreSQL/Oracle unless \`NULLS LAST\` is specified!

Answer: All 3 return ==40000== when written properly; \`MAX\`/< or \`DENSE_RANK\` handles NULLs & ties cleanly!`,
        shortcut: '2nd highest-এর সবচেয়ে ছোট ও নির্ভুল কুয়েরি: `SELECT MAX(sal) FROM Emp WHERE sal < (SELECT MAX(sal) FROM Emp);` — এটি ১-লাইন ও NULL/Tie-নিরাপদ!'
      },
      {
        title: 'Example 4.5: Recursive CTE Trace for Organizational Reporting Hierarchy',
        problem: 'Given `Emp(id, name, mgr_id)`: `(1, CEO, NULL), (2, CTO, 1), (3, CFO, 1), (4, Lead, 2), (5, Dev, 4)`. Trace every iteration of a Recursive CTE computing each employee’s level below the CEO (CEO = level 1).',
        steps: `Given Data:
Query: \`WITH RECURSIVE Org AS ( SELECT id, name, 1 AS lvl FROM Emp WHERE mgr_id IS NULL UNION ALL SELECT e.id, e.name, o.lvl + 1 FROM Emp e JOIN Org o ON e.mgr_id = o.id ) SELECT * FROM Org;\`

Step 1 (Anchor Member — Iteration 0):
Matches \`mgr_id IS NULL\` → \`{(1, CEO, lvl=1)}\` (1 row)

Step 2 (Recursive Member — Iteration 1, joining \`lvl = 1\`):
Matches \`mgr_id = 1\` → \`{(2, CTO, lvl=2), (3, CFO, lvl=2)}\` (2 rows)

Step 3 (Recursive Member — Iteration 2, joining \`lvl = 2\`):
Matches \`mgr_id IN (2, 3)\` → \`{(4, Lead, lvl=3)}\` (1 row)

Step 4 (Recursive Member — Iteration 3, joining \`lvl = 3\`):
Matches \`mgr_id = 4\` → \`{(5, Dev, lvl=4)}\` (1 row)

Step 5 (Iteration 4 — Termination):
No employee has \`mgr_id = 5\` → 0 rows → **loop terminates!**

Answer: ==5 rows total== with depths: CEO=1, CTO=2, CFO=2, Lead=3, Dev=4`,
        shortcut: 'Recursive CTE-তে অবশ্যই **`UNION ALL`** (বা `UNION` cycle-safe করার জন্য) থাকে; `Anchor` একবার চলে, আর `Recursive` ধাপ খালি ফলাফল না আসা পর্যন্ত চলে!'
      }
    ],
    setterTraps: [
      'NOT IN NULL Trap: সাবকুয়েরির আউটপুটে ১টিও NULL থাকলে `WHERE x NOT IN (subquery)` সর্বদা 0টি সারি রিটার্ন করে! সর্বদা `NOT EXISTS` বা `IS NOT NULL` গার্ড দাও।',
      'Window Function in WHERE Trap: `SELECT ... WHERE ROW_NUMBER() OVER (...) = 1` সরাসরি Syntax/Logical Error! কারণ Window Function ধাপ ৫ (`SELECT`)-এ চলে — তাই CTE বা Subquery দিয়ে মুড়ে বাইরে `WHERE` লিখো।',
      'RANK vs DENSE_RANK Gap Trap: Nth Highest Salary-তে `RANK()` দিলে টাই-এর পরের সংখ্যা skip হয় (যেমন 3rd highest = 0 rows!) — সর্বদা `DENSE_RANK()` ব্যবহার করো!',
      'OFFSET Without DISTINCT Trap: `SELECT sal FROM Emp ORDER BY sal DESC LIMIT 1 OFFSET 1` — শীর্ষ বেতনে দুজন থাকলে এটি ২য় সর্বোচ্চ নয়, বরং আবারও ১ম সর্বোচ্চ বেতনই দেয়!',
      'Procedure vs Function in SELECT Trap: Stored Procedure-কে `SELECT sp_calc(x) FROM T` এভাবে কল করা যায় না এবং Function সাধারণত `COMMIT` বা DML চালাতে পারে না!',
      'Simple vs Complex View Update Trap: যেকোনো View-তে `GROUP BY`, `DISTINCT`, `JOIN` বা Aggregate থাকলে সেটি সরাসরি `INSERT`/`UPDATE`-যোগ্য নয় (`INSTEAD OF` ট্রিগার না থাকলে)!'
    ],
    uncommonFramework: 'যেকোনো আনকমন SQL কোয়েরি রাইটিং (BB AP / Combined Bank IT / BUET CSE) প্রশ্নের ৪-ধাপ অ্যাটাক ফ্রেমওয়ার্ক: (১) আউটপুট গ্র্যানুলারিটি নির্ধারণ করো — প্রতি সারি (Window/CTE), প্রতি গ্রুপ (GROUP BY), নাকি অনুপস্থিত ম্যাচ (LEFT JOIN IS NULL / NOT EXISTS); (২) এজ কেস ও NULL গার্ড দাও — `NOT IN` বাদ দিয়ে `NOT EXISTS`, টাই হলে `DENSE_RANK`, ফাঁকা বা ০ হর হলে `COALESCE`/`NULLIF`, ডুপ্লিকেট থাকলে `DISTINCT`; (৩) ক্রম ও হায়ারার্কি হলে সঠিক টুল বাছো — আগের/পরের সারি তুলনা (`LAG`/`LEAD`), রানিং টোটাল (`SUM OVER`), ট্রি/অর্গ চার্ট (`WITH RECURSIVE`); (৪) ছোট ৩–৫ সারির কাল্পনিক টেবিলে মান বসিয়ে ম্যানুয়ালি ড্রাই-রান করে উত্তর নিশ্চিত করো!',
    mcqs: [
      {
        q: 'Table `A(id)` = `[1, 2, 3, 4]` and `B(id)` = `[2, NULL]`. How many rows does `SELECT id FROM A WHERE id NOT IN (SELECT id FROM B);` return?',
        options: ['3', '2', '1', '0'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`id NOT IN (2, NULL)` ≡ `id != 2 AND id != NULL` → `TRUE AND UNKNOWN` = `UNKNOWN` (বা `FALSE`)! ফলে ==0 rows== রিটার্ন হয়!'
      },
      {
        q: 'Which construct safely avoids the `NOT IN` NULL trap without needing an extra `IS NOT NULL` filter?',
        options: ['!= ANY', 'NOT EXISTS', '!= ALL', 'HAVING COUNT(*)'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '==`NOT EXISTS`== (বা `LEFT JOIN ... WHERE right.pk IS NULL`) কেবল ম্যাচিং সারির অস্তিত্ব চেক করে — NULL-এ কখনো ভেঙে পড়ে না!'
      },
      {
        q: 'For salaries `[100, 90, 90, 80]`, what values does `DENSE_RANK() OVER (ORDER BY sal DESC)` assign?',
        options: ['1, 2, 3, 4', '1, 2, 2, 4', '1, 2, 2, 3', '1, 1, 2, 3'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`DENSE_RANK()` টাই হলে সমান র্যাংক দেয় ও কোনো সংখ্যা এড়ায় না → ==`1, 2, 2, 3`== (`RANK()` দিত `1, 2, 2, 4`)।'
      },
      {
        q: 'Which ranking function produces gaps after ties (e.g., `1, 2, 2, 4`)?',
        options: ['ROW_NUMBER()', 'RANK()', 'DENSE_RANK()', 'NTILE()'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==`RANK()`== টাইয়ের পর স্কিপ/গ্যাপ তৈরি করে (`1, 2, 2, 4`)।'
      },
      {
        q: 'Which SQL query accurately returns the 2nd highest salary even when multiple employees tie for the highest salary?',
        options: [
          'SELECT sal FROM Emp ORDER BY sal DESC LIMIT 1 OFFSET 1;',
          'SELECT MAX(sal) FROM Emp WHERE sal < (SELECT MAX(sal) FROM Emp);',
          'SELECT MIN(sal) FROM Emp WHERE sal < (SELECT MAX(sal) FROM Emp);',
          'SELECT sal FROM Emp WHERE sal = MAX(sal) - 1;'
        ],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==`SELECT MAX(sal) FROM Emp WHERE sal < (SELECT MAX(sal) FROM Emp);`== সর্বোচ্চ বেতনের চেয়ে কম বেতনগুলোর সর্বোচ্চটি দেয় (টাই ও NULL-নিরাপদ!)।'
      },
      {
        q: 'In SQL, what is `x > ALL (10, 20, 30)` logically equivalent to (assuming no NULLs)?',
        options: ['x > 10', 'x > 20', 'x > 30', 'x = 30'],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: '`ALL` মানে সবার চেয়ে বড় → `x > MAX(10, 20, 30)` অর্থাৎ ==`x > 30`=='
      },
      {
        q: 'Which operator is equivalent to `IN` in standard SQL?',
        options: ['= ALL', '= ANY', 'EXISTS', 'BETWEEN'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'তালিকার যেকোনো একটির সাথে সমান ⇒ `IN` ≡ ==`= ANY`== (আর `NOT IN` ≡ `<> ALL`)।'
      },
      {
        q: 'Where can a Window Function such as `ROW_NUMBER() OVER (...)` NOT be placed directly?',
        options: ['SELECT list', 'ORDER BY clause', 'WHERE clause', 'Inside a CTE definition'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Window Function `SELECT` ধাপে গণনা হয় — তাই ==`WHERE` clause== (বা `GROUP BY`/`HAVING`)-এ সরাসরি ব্যবহার অবৈধ!'
      },
      {
        q: 'Which window function retrieves the value from the PREVIOUS row within a partition without using a self-join?',
        options: ['LEAD()', 'LAG()', 'FIRST_VALUE()', 'NTILE()'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==`LAG()`== আগের সারির মান আনে; `LEAD()` পরের সারির মান আনে।'
      },
      {
        q: 'Which feature allows SQL to express recursive / transitive closure queries such as finding an entire employee reporting tree?',
        options: ['Simple View', 'Recursive CTE (WITH RECURSIVE)', 'DISTINCT', 'HAVING'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Anchor + Recursive মেম্বারযুক্ত ==`WITH RECURSIVE` CTE== গ্রাফ/হায়ারার্কি/Transitive Closure প্রকাশ করে।'
      },
      {
        q: 'Which statement accurately describes a standard (non-materialized) SQL View?',
        options: [
          'It physically copies all table rows onto disk',
          'It is a virtual table storing only the query definition',
          'It cannot be used for security',
          'It automatically creates a B+ Tree index'
        ],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সাধারণ ভিউ হলো ==Virtual Table== — কোনো ডেটা ডিস্কে কপি করে না, কেবল কুয়েরি ডেফিনিশন রাখে।'
      },
      {
        q: 'A view that physically caches its query result on disk for fast analytical reads and must be refreshed when base data changes is called a:',
        options: ['Simple View', 'Inline View', 'Materialized View', 'Read-only Alias'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Materialized View== (SQL Server-এ Indexed View) ফলাফল ডিস্কে সংরক্ষণ করে ও `REFRESH` করতে হয়।'
      },
      {
        q: 'What does `WITH CHECK OPTION` enforce on an updatable SQL view?',
        options: [
          'Prevents SELECT without a password',
          'Rejects INSERT/UPDATE rows that do not satisfy the view’s WHERE clause',
          'Encrypts view output',
          'Converts the view into a materialized view'
        ],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '==`WITH CHECK OPTION`== নিশ্চিত করে যে ভিউ দিয়ে যোগ বা আপডেট করা সারি অবশ্যই ভিউয়ের `WHERE` শর্ত মেনে চলবে।'
      },
      {
        q: 'Which of the following is TRUE about a User-Defined Function (UDF) compared to a Stored Procedure?',
        options: [
          'A UDF can execute COMMIT and ROLLBACK freely',
          'A UDF MUST return a value and can be called inside a SELECT clause',
          'A Stored Procedure can be called directly in a WHERE clause',
          'A UDF cannot accept input parameters'
        ],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==UDF অবশ্যই ১টি মান return করে এবং `SELECT`/`WHERE` ক্লজে ব্যবহার করা যায়== (কিন্তু সাধারণত `COMMIT`/DML নিষিদ্ধ)।'
      },
      {
        q: 'Which type of trigger executes automatically to allow updates on a complex (multi-table join) view?',
        options: ['BEFORE INSERT', 'AFTER UPDATE', 'INSTEAD OF', 'ON TRUNCATE'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'কমপ্লেক্স ভিউয়ের ওপর DML এলে ভিউর বদলে ==`INSTEAD OF`== ট্রিগার চলে বেস টেবিলগুলোতে কাস্টম আপডেট ঘটায়।'
      },
      {
        q: 'What is the correct lifecycle order of an explicit SQL Cursor?',
        options: [
          'OPEN → DECLARE → FETCH → CLOSE',
          'DECLARE → OPEN → FETCH → CLOSE → DEALLOCATE',
          'FETCH → OPEN → DECLARE → CLOSE',
          'DECLARE → FETCH → OPEN → DEALLOCATE'
        ],
        ans: 1,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: 'সঠিক ক্রম: ==`DECLARE → OPEN → FETCH → CLOSE → DEALLOCATE`=='
      },
      {
        q: 'Which SQL query detects duplicate email addresses in a `Customer` table?',
        options: [
          'SELECT email FROM Customer WHERE COUNT(*) > 1;',
          'SELECT email, COUNT(*) FROM Customer GROUP BY email HAVING COUNT(*) > 1;',
          'SELECT DISTINCT email FROM Customer;',
          'SELECT email FROM Customer ORDER BY email DESC;'
        ],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'গ্রুপ করে অ্যাগ্রিগেট ফিল্টার: ==`GROUP BY email HAVING COUNT(*) > 1`=='
      },
      {
        q: 'In a correlated subquery, how often is the inner query logically evaluated?',
        options: [
          'Only once before the outer query starts',
          'Once for each candidate row of the outer query',
          'Only once after the outer query finishes',
          'Never (it is skipped by the optimizer)'
        ],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'বাইরের কলাম রেফার করার কারণে Correlated Subquery যৌক্তিকভাবে ==বাইরের প্রতিটি সারির জন্য ১ বার== চলে।'
      },
      {
        q: 'Which defense is the gold standard against SQL Injection attacks in banking applications?',
        options: [
          'Hiding SQL errors from HTML',
          'Using Parameterized Queries / Prepared Statements',
          'Converting input to uppercase',
          'Using Views instead of tables'
        ],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Parameterized Queries / Prepared Statements== কোড ও ইউজার ডেটা সম্পূর্ণ আলাদা করে — ফলে SQL Injection অসম্ভব হয়!'
      },
      {
        q: 'Given `Emp(id, name, mgr_id, sal)`, which query finds employees who earn MORE than their own manager?',
        options: [
          'SELECT e.name FROM Emp e JOIN Emp m ON e.id = m.mgr_id WHERE e.sal > m.sal;',
          'SELECT e.name FROM Emp e JOIN Emp m ON e.mgr_id = m.id WHERE e.sal > m.sal;',
          'SELECT name FROM Emp WHERE sal > MAX(sal);',
          'SELECT name FROM Emp WHERE mgr_id IS NULL;'
        ],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'কর্মী `e`-এর ম্যানেজার হলো `m` যেখানে ==`e.mgr_id = m.id`==; এরপর শর্ত `e.sal > m.sal`!'
      }
    ],
    written: [
      {
        q: 'Write SQL queries for the following four classic Bangladesh Bank Assistant Programmer problems on table `Emp(emp_id, name, dept, salary, mgr_id, email)`: (a) 3rd highest distinct salary (using DENSE_RANK), (b) Highest-paid employee(s) in each department, (c) Delete duplicate rows keeping the lowest `emp_id` per `email`, and (d) List all employees earning more than their manager.',
        marks: 20,
        framework: 'Write exact ANSI SQL using CTEs, DENSE_RANK, ROW_NUMBER/MIN, and Self-Join. Briefly note why each handles ties/duplicates cleanly.',
        modelAnswer: `Step 1 (a — 3rd Highest Distinct Salary — tie-safe):
\`WITH r AS (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS dr FROM Emp) SELECT DISTINCT salary FROM r WHERE dr = 3;\`

Step 2 (b — Dept-wise Highest-Paid Employees — includes ties):
\`WITH r AS (SELECT dept, name, salary, DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS dr FROM Emp) SELECT dept, name, salary FROM r WHERE dr = 1;\`

Step 3 (c — Delete Duplicate Emails Keeping Lowest \`emp_id\`):
\`DELETE FROM Emp WHERE emp_id NOT IN (SELECT MIN(emp_id) FROM Emp GROUP BY email);\`
(বিকল্প Window পদ্ধতি — নিরাপদ ও দ্রুত: \`WITH d AS (SELECT emp_id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY emp_id) AS rn FROM Emp) DELETE FROM Emp WHERE emp_id IN (SELECT emp_id FROM d WHERE rn > 1);\`)

Step 4 (d — Employees Earning More Than Their Manager — Self-Join):
\`SELECT e.name, e.salary, m.name AS manager, m.salary AS mgr_sal FROM Emp e JOIN Emp m ON e.mgr_id = m.id WHERE e.salary > m.salary;\``
      },
      {
        q: 'Distinguish between Nested (Non-Correlated) and Correlated subqueries with examples. Prove with a concrete 4-row trace why `WHERE id NOT IN (SELECT mgr_id FROM Emp)` returns ZERO rows if even one `mgr_id` is `NULL`, and show two safe rewrites.',
        marks: 10,
        framework: '1. Contrast Nested vs Correlated execution frequency + 1 SQL each | 2. Concrete 3VL trace proving 0 rows for NOT IN | 3. Two safe fixes (IS NOT NULL & NOT EXISTS).',
        modelAnswer: `Step 1 (Nested বনাম Correlated Subquery):
• **Nested:** বাইরের কুয়েরির ওপর নির্ভরশীল নয়, একবারই চলে (যেমন \`SELECT name FROM Emp WHERE sal > (SELECT AVG(sal) FROM Emp);\`)।
• **Correlated:** বাইরের কলাম রেফার করে, প্রতি সারির জন্য ১ বার চলে (যেমন \`SELECT e.name FROM Emp e WHERE e.sal > (SELECT AVG(sal) FROM Emp WHERE dept = e.dept);\`)।

Step 2 (\`NOT IN\` NULL Trap ট্রেস):
ধরো \`id ∈ {1,2,3,4}\` ও \`mgr_id ∈ {2, NULL}\`:
\`1 NOT IN (2, NULL)\` ≡ \`(1 != 2) AND (1 != NULL)\` ≡ \`TRUE AND UNKNOWN\` = **UNKNOWN** (বাদ!)।
\`2 NOT IN (2, NULL)\` ≡ \`FALSE AND UNKNOWN\` = **FALSE** (বাদ!)।
একইভাবে 3 ও 4-ও বাদ → ফলাফল ==0 rows==!

Step 3 (২টি নিরাপদ সমাধান):
• Fix 1: \`WHERE id NOT IN (SELECT mgr_id FROM Emp WHERE mgr_id IS NOT NULL)\`
• Fix 2 (Best): \`WHERE NOT EXISTS (SELECT 1 FROM Emp m WHERE m.mgr_id = e.id)\``
      },
      {
        q: 'Explain SQL Window Functions vs `GROUP BY`. Compare `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` using a 5-row example with ties. Also write a query using `LAG()` and `SUM() OVER` to display each bank transaction’s previous amount, delta, and running account balance.',
        marks: 15,
        diagram: 'fig-db-sql-joins',
        framework: '1. GROUP BY collapses vs Window preserves rows | 2. Tie example comparing all 3 ranking functions | 3. Write Tx running balance + LAG delta query.',
        modelAnswer: `Step 1 (Window Function বনাম GROUP BY):
\`GROUP BY\` সারিগুলোকে সংকুচিত (collapse) করে প্রতি গ্রুপে ১টি সারি বানায়; **Window Function (\`OVER (...)\`)** প্রতিটি মূল সারি অক্ষত রেখেই সমষ্টি/র্যাংক গণনা করে। (নোট: Window Function \`WHERE\`-এ বসে না!)

Step 2 (টাই-সহ তুলনা — \`[90k, 80k, 80k, 70k, 60k]\`):
• \`ROW_NUMBER()\`: ==1, 2, 3, 4, 5== (টাই মানে না)
• \`RANK()\`: ==1, 2, 2, 4, 5== (৩ স্কিপ করে)
• \`DENSE_RANK()\`: ==1, 2, 2, 3, 4== (কোনো গ্যাপ নেই — Nth Highest-এ সেরা)

Step 3 (Running Balance ও Previous Delta — \`BankTx(tx_id, acct_no, tx_date, amt)\`):
\`SELECT tx_id, tx_date, amt, LAG(amt, 1, 0) OVER (PARTITION BY acct_no ORDER BY tx_date, tx_id) AS prev_amt, amt - LAG(amt, 1, 0) OVER (PARTITION BY acct_no ORDER BY tx_date, tx_id) AS delta, SUM(amt) OVER (PARTITION BY acct_no ORDER BY tx_date, tx_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_bal FROM BankTx;\``
      },
      {
        q: 'Compare Simple Views, Complex Views, and Materialized Views (including `WITH CHECK OPTION`). Then compare Stored Procedures, User-Defined Functions, Triggers, and Cursors in a banking core database context.',
        marks: 15,
        framework: '1. Contrast 3 view types + updatability & REFRESH | 2. Contrast SP, UDF, Trigger, Cursor with one concrete banking example for each.',
        modelAnswer: `Step 1 (Simple vs Complex vs Materialized View):
• **Simple View:** একক বেস টেবিল, কোনো \`JOIN\`/\`GROUP BY\`/Aggregate নেই → সাধারণত **updatable** (\`WITH CHECK OPTION\` দিলে \`WHERE\` শর্ত লঙ্ঘনকারী DML ব্লক হয়)।
• **Complex View:** একাধিক টেবিল/Aggregate/DISTINCT → ডেটা সংরক্ষণ করে না, সাধারণত **read-only** (\`INSTEAD OF\` ট্রিগার ছাড়া)।
• **Materialized View:** ফলাফল **ডিস্কে ক্যাশ করে** রাখে (BI/অ্যানালিটিক্সে দ্রুত রিড); বেস টেবিল আপডেট হলে \`REFRESH\` দরকার হয়।

Step 2 (প্রোগ্রামাবল DB অবজেক্ট ও ব্যাংকিং ব্যবহার):
• **Stored Procedure:** একাধিক IN/OUT প্যারামিটার ও \`COMMIT\`/\`ROLLBACK\` সমর্থন করে → *ব্যাংক ফান্ড ট্রান্সফার ওয়ার্কফ্লো*।
• **Function (UDF):** ঠিক ১টি মান return করে, \`SELECT\`-এ কলযোগ্য (DML নিষিদ্ধ) → *লোনের EMI বা ভ্যাট হিসাব*।
• **Trigger:** DML-এ স্বয়ংক্রিয়ভাবে চলে (\`BEFORE\`/\`AFTER\`/\`INSTEAD OF\`, \`:NEW\`/\`:OLD\`) → *ব্যালেন্স পরিবর্তনের অডিট লগ তৈরি*।
• **Cursor:** রো-বাই-রো লুপ (\`DECLARE → OPEN → FETCH → CLOSE → DEALLOCATE\`) → *জটিল লিগ্যাসি মাসিক স্টেটমেন্ট জেনারেটর* (বড় ডেটায় Set-based SQL-ই উত্তম)।`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
