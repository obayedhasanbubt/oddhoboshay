// IT & CSE Book 1 of 4: Programming (C/C++/Java/Python), OOP & Data Structures / Algorithms
// Part 1 (Chapters 1–4 | BB Assistant Programmer, Combined Bank Officer IT, BUET CSE Govt IT, BCC / BTCL / PGCB / BPDB IT)
// Reference: Kernighan & Ritchie (The C Programming Language), Bjarne Stroustrup (C++), Herbert Schildt (Java), Mark Lutz (Python), CLRS (Introduction to Algorithms), Seymour Lipschutz (Schaum's Data Structures)

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: C/C++ Foundations, Process Memory Layout, Storage Classes, Bitwise, Pointers, Dynamic Memory & Struct/Union Padding
  // =========================================================================
  {
    id: 'it-dsa-ch1-c-memory-pointers',
    title: 'Chapter 1: C/C++ Memory Layout, Storage Classes, Bitwise Operators, Pointers & Struct/Union Padding',
    textbook: 'K&R (The C Programming Language) • Yashavant Kanetkar (Let Us C) • BB AP, Combined Bank IT & BUET CSE Govt IT',
    basicsBn: 'বাংলাদেশ ব্যাংক Assistant Programmer (AP), Combined Bank Officer (IT) এবং BUET পরিচালিত BCC/BTCL/PGCB/BPDB IT পরীক্ষার সবচেয়ে বেশি নম্বর আসে C/C++ মেমোরি লেআউট, Pointers, Storage Classes, Bitwise Operators, Dynamic Memory (`malloc`/`calloc`/`realloc`/`free`), এবং `struct` বনাম `union` প্যাডিং-নির্ভর Output Tracing থেকে। একটি প্রোগ্রাম চালানোর সময় RAM-এর ভেতরে সেটি Text (Code), Data, BSS, Heap এবং Stack সেগমেন্টে বিভক্ত হয়। Pointers সরাসরি মেমোরি অ্যাড্রেস নিয়ে কাজ করে বলে স্কেলড অ্যারিথমেটিক (`p + i`), ড্যাংলিং/ওয়াইল্ড পয়েন্টার, ও ডাইনামিক মেমোরি লিক না বুঝলে আউটপুট ট্রেসিংয়ে সহজেই ফাঁদে পড়তে হয়। এই অধ্যায়ে বাংলা ও ইংরেজি হাইব্রিড ব্যাখ্যাসহ প্রতিটি কোড ট্রেস, ফর্মুলা, প্যাডিং হিসাব এবং ২০টি পরীক্ষামুখী MCQ সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Process Memory Layout: Text, Data, BSS, Heap ↑ & Stack ↓ Activation Frames',
        body: 'যেকোনো কম্পাইলড C/C++ প্রোগ্রাম রানটাইমে একটি Process হিসেবে OS কর্তৃক লোড হলে তার ভার্চুয়াল অ্যাড্রেস স্পেস প্রধানত ৫টি সেগমেন্টে ভাগ হয়। Low Address থেকে High Address পর্যন্ত সাজানো এই কাঠামো না বুঝলে Stack Overflow, Segmentation Fault বা `static` ভ্যারিয়েবলের লাইফটাইম বোঝা সম্ভব নয়।',
        diagram: 'fig-it-memory-layout',
        bullets: [
          'Text (Code) Segment (Read-Only): কম্পাইলড মেশিন ইনস্ট্রাকশন ও string literal এখানে থাকে। এটি সাধারণত Read-Only ও Shareable, তাই `char *s = "abc"; s[0] = \'X\';` করলে Segmentation Fault ঘটে।',
          'Initialized Data Segment: শূন্য-নয় এমন প্রাথমিক মানযুক্ত (non-zero initialized) Global এবং `static` ভ্যারিয়েবল এখানে সংরক্ষিত থাকে (যেমন `static int count = 5;`)। এর লাইফটাইম পুরো প্রোগ্রাম জুড়ে।',
          'BSS (Block Started by Symbol) Segment: অ-প্রারম্ভিক (uninitialized) বা শূন্য-প্রারম্ভিক Global ও `static` ভ্যারিয়েবল এখানে থাকে। OS লোড হওয়ার সময় এগুলো স্বয়ংক্রিয়ভাবে **0** (পয়েন্টারের জন্য NULL) দিয়ে শুরু করে; এক্সিকিউটেবল ফাইলের সাইজ বাড়ায় না।',
          'Heap Segment (নিচ থেকে উপরে ↑ বৃদ্ধি পায়): `malloc`, `calloc`, `realloc` (C) এবং `new` (C++) দ্বারা রানটাইমে ডাইনামিক মেমোরি বরাদ্দ হয়। প্রোগ্রামার `free()` বা `delete` না করলে **Memory Leak** ঘটে। Stack-এর তুলনায় Heap অনেক বড়, কিন্তু অ্যালোকেশন তুলনামূলক ধীর।',
          'Stack Segment (উপর থেকে নিচে ↓ বৃদ্ধি পায়): প্রতিটি ফাংশন কলে একটি করে **Activation Frame (Stack Frame)** তৈরি হয় — এতে local ভ্যারিয়েবল, ফাংশন প্যারামিটার, return address ও saved registers থাকে। ফাংশন শেষ হলে ফ্রেম স্বয়ংক্রিয়ভাবে pop হয়ে যায়; গভীর বা ইনফিনিট রিকার্সনে **Stack Overflow** ঘটে।',
          'Command-Line Args & Environment: সর্বোচ্চ মেমোরি অ্যাড্রেসে `argc`, `argv`, এবং পরিবেশগত ভ্যারিয়েবল (environment variables) সংরক্ষিত থাকে।'
        ]
      },
      {
        heading: 'Storage Classes in C: auto, static, extern & register',
        body: 'Storage Class নির্ধারণ করে একটি ভ্যারিয়েবলের ৪টি বৈশিষ্ট্য: **Storage Location** (RAM নাকি CPU Register), **Default Initial Value**, **Scope** (কোথায় অ্যাক্সেসযোগ্য), এবং **Lifetime** (কতক্ষণ মেমোরিতে বেঁচে থাকে)।',
        bullets: [
          '`auto` (ডিফল্ট লোকাল): কেবল ফাংশন বা ব্লকের ভেতরে ব্যবহৃত হয়। অবস্থান Stack, ডিফল্ট মান **Garbage**, scope local, এবং ব্লক শেষ হলেই মুছে যায়।',
          '`static` (অবস্থান Data/BSS): ডিফল্ট মান সর্বদা **0** এবং lifetime **entire program**! Local `static` ভ্যারিয়েবল একবারই initialize হয় এবং ফাংশন কলগুলোর মাঝে মান ধরে রাখে (scope তবুও local)। Global `static` ভ্যারিয়েবল বা ফাংশনকে কেবল ওই একই সোর্স ফাইলে সীমাবদ্ধ রাখে (**Internal Linkage**)।',
          '`extern` (অবস্থান Data/BSS): এটি নতুন মেমোরি বরাদ্দ করে না (declaration, not definition), বরং অন্য ফাইলে বা নিচে সংজ্ঞায়িত global ভ্যারিয়েবলকে রেফার করে (**External Linkage**)। ডিফল্ট মান 0 ও lifetime পুরো প্রোগ্রাম।',
          '`register`: কম্পাইলারকে অনুরোধ করে যেন ভ্যারিয়েবলটি CPU Register-এ রাখা হয় দ্রুত অ্যাক্সেসের জন্য (যেমন লুপ কাউন্টার)। ডিফল্ট মান Garbage, scope local। **গুরুত্বপূর্ণ:** C-তে `register` ভ্যারিয়েবলের অ্যাড্রেস নেওয়া (`&x`) **Compile-Time Error**, কারণ রেজিস্টারের RAM অ্যাড্রেস নেই!',
          'C99/C11 Linkage ও `const`/`volatile`: `volatile` কম্পাইলার অপটিমাইজেশন বন্ধ করে (হার্ডওয়্যার রেজিস্টার ও ISR-এর জন্য), আর `const` রিড-অনলি বাধ্যবাধকতা দেয়। `static` ভ্যারিয়েবলকে কেবল constant expression দিয়েই C-তে initialize করা যায়।',
          'Exam Rule of Thumb: আউটপুট ট্রেসিংয়ে রিকার্সিভ ফাংশনের ভেতর `static int s = 0;` থাকলে unwinding-এর সময় প্রতিটি রিটার্ন ধাপে `s`-এর **সর্বশেষ (final)** মান যোগ হয়!'
        ]
      },
      {
        heading: 'Operator Precedence, Associativity, Sequence Points & Short-Circuit Logic',
        body: 'C/C++ আউটপুট ট্রেসিংয়ে প্রায় ৩০% ভুল হয় Precedence, Associativity এবং Short-Circuit Evaluation না মানার কারণে। যেমন `&&`-এর precedence `||`-এর চেয়ে বেশি, এবং `postfix ++`-এর precedence `prefix ++` ও dereference `*`-এর চেয়ে বেশি।',
        bullets: [
          'Postfix বনাম Prefix & Dereference: `++`/`--` (postfix) > unary (`++`, `--`, `*`, `&`, `!`, `~`, `sizeof`)। তাই `*p++` মানে `*(p++)` (প্রথমে মান রিড, তারপর পয়েন্টার আগানো), কিন্তু `(*p)++` মানে পয়েন্টকৃত মান ১ বাড়ানো, আর `++*p` মানে `++(*p)`।',
          'Short-Circuit Evaluation (`&&` ও `||`): `A && B`-তে A মিথ্যা (0) হলে B **কখনোই evaluate হয় না**! একইভাবে `A || B`-তে A সত্য (non-zero) হলে B **এড়িয়ে যায়**। যেমন `int x = 0, y = 5; if (x && ++y) {}` — এখানে `y` অপরিবর্তিত থাকে (5)!',
          'Assignment বনাম Equality ও Comma Operator: `=`-এর associativity Right-to-Left (যেমন `a = b = c = 5`) এবং এর precedence প্রায় সর্বনিম্ন — কেবল **Comma Operator (`,`)**-এর পরেই। Comma operator বাম থেকে ডানে evaluate করে **সর্বশেষ** এক্সপ্রেশনের মান ফেরত দেয়: `x = (a = 2, b = 5, a + b)` → `x = 7`।',
          'Ternary Operator (`?:`): Right-to-Left associative; একমাত্র ৩-অপারেন্ড অপারেটর। `a > b ? a : b`। এতে শর্ত অনুযায়ী কেবল নির্বাচিত শাখাই evaluate হয়।',
          '`sizeof` Compile-Time Behavior: সাধারণ টাইপের ক্ষেত্রে `sizeof` কম্পাইল-টাইম অপারেটর — এর ভেতরের সাইড-ইফেক্ট **কখনোই চলে না**! যেমন `int i = 5; printf("%zu", sizeof(i++));` — আউটপুট 4 হলেও `i` থাকে **5**!',
          'Undefined Behavior (Sequence Point): একই স্টেটমেন্টে কোনো ভ্যারিয়েবলকে একাধিকবার পরিবর্তন করা যেমন `i = i++ + ++i;` হলো **Undefined Behavior (UB)** — স্ট্যান্ডার্ড অনুযায়ী এর কোনো নির্দিষ্ট উত্তর নেই।'
        ]
      },
      {
        heading: 'Bitwise Operators & High-Yield Bit Manipulation Tricks',
        body: 'ব্যাংক ও সরকারি IT পরীক্ষায় দ্রুত লজিক্যাল ও পারফরম্যান্স সমস্যার জন্য Bitwise Operator (`&`, `|`, `^`, `~`, `<<`, `>>`) ব্যবহার করা হয়। মনে রাখবে: Bitwise অপারেটর কেবল **integer** টাইপে কাজ করে, `float`/`double`-এ নয়।',
        bullets: [
          'মৌলিক ৬টি অপারেটর: AND (`&`), OR (`|`), XOR (`^`), NOT (`~`), Left Shift (`<<`), Right Shift (`>>`)। Unsigned/positive সংখ্যার জন্য `x << k` = `x × 2^k` এবং `x >> k` = `⌊x / 2^k⌋`।',
          'XOR-এর জাদুকরী ধর্ম: `a ^ a = 0`, `a ^ 0 = a`, এবং commutative/associative। এর মাধ্যমে (১) টেম্পোরারি ভ্যারিয়েবল ছাড়া swap: `a ^= b; b ^= a; a ^= b;`, (২) জোড়ায় থাকা অ্যারে থেকে **একক অনুপস্থিত বা অনন্য সংখ্যা** `O(n)` সময় ও `O(1)` স্পেসে বের করা যায়।',
          'Power-of-2 চেক: ধনাত্মক পূর্ণসংখ্যা `n` ২-এর ঘাত কি না তা চেক করতে `n > 0 && (n & (n - 1)) == 0`। কারণ ২-এর ঘাতে ঠিক ১টি বিট `1` থাকে, আর `n - 1` করলে সেটি `0` ও পরের সব বিট `1` হয়।',
          'Single-Bit Operations (0-indexed bit `k`): Check: `(n >> k) & 1`; Set: `n | (1 << k)`; Clear: `n & ~(1 << k)`; Toggle: `n ^ (1 << k)`।',
          'Rightmost Set Bit ও Brian Kernighan Trick: `n & (n - 1)` সর্বডানের set bit মুছে দেয় — এই লুপ ঠিক ততবার চলে যতটি `1`-বিট আছে (`O(set bits)`)। আর `n & (-n)` (2’s complement ব্যবহারে) সর্বডানের set bit আলাদা (isolate) করে।',
          'Bitwise NOT (`~`) ট্র্যাপ: 2’s complement সিস্টেমে যেকোনো signed integer `x`-এর জন্য **`~x = −(x + 1)`**! যেমন `~5 = −6` এবং `~(-1) = 0`। এছাড়া precedence ফাঁদ: `==`-এর precedence `&`-এর চেয়ে বেশি! তাই সর্বদা `(n & 1) == 0` ব্র্যাকেটে লিখবে।'
        ]
      },
      {
        heading: 'Pointers, Pointer Arithmetic, Special Pointers & Function Pointers',
        body: 'Pointer হলো এমন একটি ভ্যারিয়েবল যা অন্য একটি ভ্যারিয়েবলের মেমোরি অ্যাড্রেস ধারণ করে। 32-bit সিস্টেমে যেকোনো টাইপের পয়েন্টারের সাইজ 4 bytes, আর 64-bit সিস্টেমে **8 bytes** (`char*`, `int*`, `double*` সবার সাইজ সমান!)।',
        bullets: [
          'Pointer Arithmetic (Scaled Addition): `p` যদি `T*` টাইপের পয়েন্টার হয়, তবে `p + i`-এর প্রকৃত অ্যাড্রেস হলো `Addr(p) + i × sizeof(T)`। দুটি একই অ্যারের পয়েন্টারের বিয়োগফল `q − p` দেয় **উপাদান সংখ্যা (element count)**, বাইট সংখ্যা নয়!',
          'Array Decay ও `a[i]` সমতা: C-তে `a[i]` কম্পাইলার কর্তৃক `*(a + i)` হিসেবে অনুদিত হয়; তাই `a[i] == *(a + i) == *(i + a) == i[a]` সবই বৈধ! তবে অ্যারের নাম `a` হলো constant pointer (modifiable lvalue নয়), তাই `a++` অবৈধ।',
          '`void*` (Generic Pointer): যেকোনো টাইপের অ্যাড্রেস রাখতে পারে, কিন্তু সরাসরি dereference (`*vp`) বা pointer arithmetic (`vp + 1`) করা **অবৈধ** — আগে উপযুক্ত টাইপে cast করতে হয় (যেমন `*(int*)vp`)। `malloc`/`calloc` `void*` ফেরত দেয়।',
          'NULL, Wild ও Dangling Pointer: **NULL pointer** কোনো বৈধ মেমোরিতে পয়েন্ট করে না (`(void*)0`)। **Wild pointer** হলো uninitialized local pointer (garbage অ্যাড্রেস)। **Dangling pointer** হলো সেই পয়েন্টার যার নির্দেশিত মেমোরি ইতিমধ্যেই `free()` হয়ে গেছে বা লোকাল ভ্যারিয়েবল স্কোপের বাইরে চলে গেছে — সমাধানে `free(p); p = NULL;`।',
          'Pointer to Constant বনাম Constant Pointer: `const int *p` (মান বদলানো যায় না, অ্যাড্রেস বদলানো যায়); `int * const p` (অ্যাড্রেস স্থির, মান বদলানো যায়); `const int * const p` (উভয়ই স্থির)। ডান থেকে বামে পড়ার নিয়ম (Clockwise/Right-Left Rule) ব্যবহার করো।',
          'Function Pointer ও Double Pointer: ফাংশন পয়েন্টার `int (*fp)(int, int) = add;` দিয়ে callback, dispatch table ও `qsort()`-এর comparator তৈরি হয়। `int **q = &p;` হলো pointer-to-pointer (`**q` সরাসরি মূল মান ফেরত দেয়)।'
        ]
      },
      {
        heading: 'Dynamic Memory Allocation (`malloc`/`calloc`/`realloc`/`free`) & `struct`/`union` Padding',
        body: 'রানটাইমে পরিবর্তনশীল ডেটার জন্য Heap মেমোরি ব্যবহৃত হয়। পাশাপাশি CPU ওয়ার্ড বাউন্ডারির সাথে মেলাতে কম্পাইলার `struct`-এর মেম্বারগুলোর মাঝে **Padding Byte** যোগ করে — যা আউটপুট ট্রেসিং ও `sizeof` প্রশ্নের সবচেয়ে জনপ্রিয় টপিক।',
        bullets: [
          '`malloc(size)`: একটি অ-প্রারম্ভিক (uninitialized — **garbage**) মেমোরি ব্লক বরাদ্দ করে `size` বাইটের এবং `void*` ফেরত দেয়; ব্যর্থ হলে `NULL`।',
          '`calloc(n, size)`: `n` টি উপাদানের প্রতিটি `size` বাইটের জন্য মোট `n × size` বাইট বরাদ্দ করে এবং সব বিট **zero-initialize (0)** করে! `malloc`-এর চেয়ে সামান্য ধীর।',
          '`realloc(ptr, new_size)`: পূর্ববর্তী বরাদ্দকৃত ব্লকের আকার বাড়ায় বা কমায় (পুরনো ডেটা সংরক্ষিত থাকে)। পর্যাপ্ত contiguous জায়গা না পেলে নতুন ব্লক নিয়ে ডেটা কপি করে ও পুরনোটি মুক্ত করে। `free(ptr)` মেমোরি ফেরত দেয়; double `free()` হলো Undefined Behavior!',
          'Struct Memory Alignment & Padding: প্রতিটি মেম্বার তার নিজস্ব alignment-এর গুণিতক অফসেটে বসে (যেমন `char`=1, `short`=2, `int`/`float`=4, `double`=8) এবং পুরো `struct`-এর মোট সাইজ তার **সর্বোচ্চ মেম্বার alignment**-এর গুণিতক হয়। মেম্বারগুলো **বড় থেকে ছোট** ক্রমে সাজালে প্যাডিং কমে যায়!',
          'Struct বনাম Union: `struct`-এ প্রতিটি মেম্বারের **আলাদা মেমোরি** থাকে (সাইজ ≥ মেম্বারদের যোগফল)। `union`-এ সব মেম্বার **একই মেমোরি শেয়ার** করে, তাই সাইজ = **সর্বোচ্চ মেম্বারের সাইজ** (alignment-এ রাউন্ড করা)। একই সময়ে কেবল একটি মেম্বার সক্রিয় থাকে।',
          'Endianness ও Bit-Fields: Little-Endian (x86/x64)-এ Least Significant Byte (LSB) সর্বনিম্ন অ্যাড্রেসে থাকে; Big-Endian (Network Byte Order)-এ MSB সর্বনিম্ন অ্যাড্রেসে থাকে। `union` দিয়ে Endianness চেক করা যায়: `union { int i; char c; } u = {1};` — `u.c == 1` হলে Little-Endian!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: C Process Memory Segments — Contents, Lifetime, Growth & Classic Faults',
        headers: ['Segment', 'Stored Contents', 'Growth / Permission', 'Lifetime', 'Default Value', 'Classic Bug / Fault'],
        rows: [
          ['Text / Code', 'Compiled instructions, string literals', 'Fixed, Read-Only (RX)', 'Entire process', 'Defined at compile', 'Segfault writing string literal'],
          ['Initialized Data', 'Global & static with non-zero init', 'Fixed, Read-Write (RW)', 'Entire process', 'Explicit init value', 'Large binary image size'],
          ['BSS', 'Uninitialized or 0-init global/static', 'Fixed, Read-Write (RW)', 'Entire process', 'Zero (0 / NULL)', 'Hidden shared mutable state'],
          ['Heap', 'malloc, calloc, realloc, new blocks', 'Grows Up ↑ (RW)', 'Until free() / exit', 'malloc=Garbage, calloc=0', 'Memory Leak, Dangling Ptr'],
          ['Stack', 'Local vars, params, return addr', 'Grows Down ↓ (RW)', 'Function call frame', 'Garbage (auto)', 'Stack Overflow (deep recursion)'],
          ['Args & Env', 'argc, argv[], environment strings', 'Top of user space', 'Entire process', 'Passed by OS exec', 'Buffer overflow in argv'],
          ['CPU Registers', 'register hint vars, SP, PC, flags', 'Hardware unit', 'Instruction / frame', 'Garbage', 'Cannot apply & operator'],
          ['ROData', 'const globals, format strings', 'Fixed, Read-Only (R)', 'Entire process', 'Compile-time literal', 'Const-cast UB on write']
        ]
      },
      {
        title: 'Table 1.2: C Storage Classes Comparison (auto, static, extern, register)',
        headers: ['Storage Class', 'Storage Location', 'Default Value', 'Scope', 'Lifetime', 'Key Exam Rule / Trap'],
        rows: [
          ['auto', 'Stack', 'Garbage', 'Local to block', 'End of block', 'Default for local variables'],
          ['static (local)', 'Data / BSS', 'Zero (0)', 'Local to block', 'Entire program', 'Initialized once; retains value'],
          ['static (global)', 'Data / BSS', 'Zero (0)', 'File-only (internal)', 'Entire program', 'Hides symbol from other .c files'],
          ['extern', 'Data / BSS', 'Zero (0)', 'Global (external)', 'Entire program', 'Declaration only; no allocation'],
          ['register', 'CPU Register (hint)', 'Garbage', 'Local to block', 'End of block', '&var is Compile-Time Error!'],
          ['typedef', 'Not a storage class', 'N/A', 'Block or file', 'Compile-time alias', 'Syntactically treated as storage'],
          ['const (qualifier)', 'ROData or Stack', 'Must initialize', 'Block / File / Global', 'Per storage class', 'Read-only, NOT always constant expr'],
          ['volatile (qualifier)', 'RAM / MMIO addr', 'Per storage class', 'Per storage class', 'Per storage class', 'Disables compiler caching/opt']
        ]
      },
      {
        title: 'Table 1.3: Dynamic Memory Functions, Special Pointers & Struct vs Union Summary',
        headers: ['Construct / Function', 'Syntax / Signature', 'Initialization', 'Memory / Size Rule', 'Failure / Hazard', 'Best Practice / Fix'],
        rows: [
          ['malloc()', 'void* malloc(size_t bytes)', 'Garbage (uninit)', 'Single contiguous block', 'Returns NULL on fail', 'Check NULL & free once'],
          ['calloc()', 'void* calloc(size_t n, size_t sz)', 'All bits Zero (0)', 'n × sz contiguous bytes', 'Overflow in n × sz', 'Ideal for zeroed arrays'],
          ['realloc()', 'void* realloc(void* p, size_t sz)', 'Old kept, new garbage', 'Resizes / moves block', 'Leak if p = realloc(p, ..)', 'Assign to temp pointer first'],
          ['free()', 'void free(void* p)', 'N/A (releases heap)', 'Returns block to heap', 'Double free = UB', 'Set p = NULL right after free'],
          ['NULL Pointer', 'int *p = NULL;', '0 / invalid address', 'sizeof(ptr) = 4 or 8 B', 'Dereference → Segfault', 'Guard before *p access'],
          ['Wild Pointer', 'int *p; (uninit)', 'Garbage address', 'Points to random RAM', 'Corrupts memory / crash', 'Always init to NULL'],
          ['Dangling Pointer', 'After free(p) or local ret', 'Freed / popped addr', 'Invalid target memory', 'Use-After-Free vuln', 'p = NULL; never return &local'],
          ['struct', 'struct S { T1 a; T2 b; };', 'Per-member', '≥ sum + alignment padding', 'Wasted padding bytes', 'Order fields largest → smallest'],
          ['union', 'union U { T1 a; T2 b; };', '1 active member', 'Max(sizeof(m)) aligned', 'Overwriting active field', 'Track active field via tag enum']
        ]
      }
    ],
    formulas: [
      {
        name: 'Pointer Arithmetic Effective Address',
        eq: 'Addr(p + i) = Addr(p) + i × sizeof(T)',
        note: 'Incrementing a pointer scales by the size of its pointed type T (e.g., +4 bytes for int*, +8 for double*).'
      },
      {
        name: 'Pointer Subtraction (Element Distance)',
        eq: 'q − p = [[Addr(q) − Addr(p)|sizeof(T)]]',
        note: 'Defined only when p and q point into the same array; yields number of elements, not raw bytes.'
      },
      {
        name: 'Array Subscript Equivalence',
        eq: 'a[i] = *(a + i) = *(i + a) = i[a]',
        note: 'Valid in C/C++ because array indexing is commutative pointer addition.'
      },
      {
        name: 'Bitwise Left & Right Shift Arithmetic',
        eq: 'x << k = x × 2^k   |   x >> k = ⌊[[x|2^k]]⌋',
        note: 'Exact for non-negative integers when no overflow occurs (signed negative right shift is implementation-defined).'
      },
      {
        name: '2’s Complement Bitwise NOT Identity',
        eq: '~x = −(x + 1)',
        note: 'In 2’s complement representation, flipping all bits negates x and subtracts 1 (e.g., ~5 = −6, ~0 = −1).'
      },
      {
        name: 'Power-of-Two & Rightmost Set Bit Identities',
        eq: 'isPow2(n): `n > 0 && (n & (n−1)) == 0`   |   LSBit(n) = `n & (−n)`',
        note: 'n & (n−1) clears the lowest set bit; runs in O(popcount) iterations.'
      },
      {
        name: 'Signed k-Bit Integer Range (2’s Complement)',
        eq: 'Range_signed = [−2^(k−1), 2^(k−1) − 1]   |   Range_unsigned = [0, 2^k − 1]',
        note: 'For 8-bit signed char: −128 to +127; for 32-bit int: −2,147,483,648 to +2,147,483,647.'
      },
      {
        name: 'Struct Padding Rule (Next Aligned Offset)',
        eq: 'pad = [[(align − (offset mod align)) mod align|1]]',
        note: 'Each member aligns to min(sizeof(member), pack); total sizeof(struct) is rounded up to max alignment.'
      },
      {
        name: 'Union Size Calculation',
        eq: 'sizeof(union U) = ceil_multiple(max(sizeof(m_i)), max_align)',
        note: 'All members share offset 0; size accommodates the largest member rounded to maximum member alignment.'
      },
      {
        name: 'Dynamic Memory Total Allocation',
        eq: 'Bytes_calloc = n × sizeof(T)   |   Total_Heap_Ptrs = [[Bytes|sizeof(T)]]',
        note: 'calloc(n, sizeof(T)) zero-initializes every byte; malloc(n * sizeof(T)) leaves contents indeterminate.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 1.1: C Output Tracing — Static Variable Inside Recursion',
        problem: 'Find the exact return value of `fun(3)` in the following C code:\n`int fun(int n) { static int s = 0; if (n <= 0) return 0; s += n; return fun(n - 1) + s; }`',
        steps: `Code:
\`int fun(int n) { static int s = 0; if (n <= 0) return 0; s += n; return fun(n - 1) + s; }\`

Given Data:
Initial call: \`fun(3)\`; \`static int s = 0\` (Data/BSS segment — একটিই shared copy!)

Step 1 (Winding / Recursive Descent):
• \`fun(3)\`: \`s = 0 + 3 = 3\`, অপেক্ষা করছে \`fun(2) + s\`-এর জন্য
• \`fun(2)\`: \`s = 3 + 2 = 5\`, অপেক্ষা করছে \`fun(1) + s\`-এর জন্য
• \`fun(1)\`: \`s = 5 + 1 = 6\`, অপেক্ষা করছে \`fun(0) + s\`-এর জন্য
• \`fun(0)\`: base case → returns \`0\` (এখন \`s\`-এর চূড়ান্ত মান ==6==!)

Step 2 (Unwinding — প্রতিটি রিটার্নে \`s\`-এর বর্তমান মান 6 ব্যবহৃত হবে!):
• \`fun(1)\` returns \`fun(0) + s = 0 + 6 = 6\`
• \`fun(2)\` returns \`fun(1) + s = 6 + 6 = 12\`
• \`fun(3)\` returns \`fun(2) + s = 12 + 6 = 18\`

Answer: ==18==`,
        shortcut: 'ভুল উত্তর ১২ (6+5+3 নয়: 6+5+3=14) এড়াতে মনে রাখো: `s` যেহেতু `static`, তাই ফেরার পথে (unwinding) `s`-এর পুরনো মান আর নেই — প্রতিবারই চূড়ান্ত মান `s = 6` যোগ হয়, অর্থাৎ `3 × 6 = 18`!'
      },
      {
        title: 'Example 1.2: Struct Memory Padding vs Reordering Optimization',
        problem: 'Assuming `char = 1 B`, `int = 4 B`, `double = 8 B` with natural alignment on a 64-bit compiler, compute `sizeof` for: (a) `struct A { char c1; int x; char c2; };`, (b) `struct B { char c1; double d; int x; };`, and (c) reordered `struct C { double d; int x; char c1; };`. Also compute `sizeof(union U)` with the same members `char, double, int`.',
        steps: `Given Data:
Alignment: \`char\` = 1 B, \`int\` = 4 B, \`double\` = 8 B

Step 1 (\`struct A { char c1; int x; char c2; };\`):
• \`c1\`: offset 0 (1 B) → পরবর্তী \`int x\`-এর জন্য alignment 4 → **3 B padding** (offset 1..3)
• \`x\`: offset 4..7 (4 B)
• \`c2\`: offset 8 (1 B) → max_align = 4, তাই মোট সাইজ 4-এর গুণিতক হতে হবে → **3 B tail padding** (offset 9..11)
• \`sizeof(struct A)\` = 9 + 3 = ==12 bytes==

Step 2 (\`struct B { char c1; double d; int x; };\`):
• \`c1\`: offset 0 (1 B) → \`double d\` alignment 8 → **7 B padding** (offset 1..7)
• \`d\`: offset 8..15 (8 B)
• \`x\`: offset 16..19 (4 B) → max_align = 8, তাই মোট সাইজ 8-এর গুণিতক হতে হবে → **4 B tail padding** (offset 20..23)
• \`sizeof(struct B)\` = 20 + 4 = ==24 bytes==

Step 3 (Reordered \`struct C { double d; int x; char c1; };\`):
• \`d\`: offset 0..7 (8 B), \`x\`: offset 8..11 (4 B), \`c1\`: offset 12 (1 B)
• max_align = 8 → **3 B tail padding** (offset 13..15)
• \`sizeof(struct C)\` = ==16 bytes== (8 bytes সাশ্রয়!)

Step 4 (\`union U { char c1; double d; int x; };\`):
• সব মেম্বার offset 0 শেয়ার করে। সর্বোচ্চ মেম্বার \`double\` = 8 B, alignment = 8।
• \`sizeof(union U)\` = ==8 bytes==

Answer: A = ==12 B==, B = ==24 B==, C = ==16 B==, U = ==8 B==`,
        shortcut: 'বড় থেকে ছোট (`double → int → char`) সাজালে struct padding সর্বনিম্ন হয়; এখানে 24 B কমে সরাসরি 16 B হয়ে গেছে!'
      },
      {
        title: 'Example 1.3: Pointer Arithmetic, Array Decay & Subtraction',
        problem: 'Given `int a[5] = {10, 20, 30, 40, 50};` starting at base address 2000 (with `sizeof(int) = 4`), let `int *p = a + 1; int *q = &a[4];`. Evaluate: (a) address stored in `p` and `q`, (b) `q - p`, (c) `*(p + 2) + p[-1]`, and (d) `2[a]`.',
        diagram: 'fig-it-memory-layout',
        steps: `Given Data:
Base address \`a = 2000\`, \`sizeof(int) = 4\`, \`a = {10, 20, 30, 40, 50}\`

Step 1 (Addresses of \`p\` and \`q\`):
Formula: \`Addr(a + i) = Addr(a) + i × sizeof(int)\`
• \`p = a + 1\` ⇒ \`2000 + 1 × 4\` = ==2004== (points to \`a[1] = 20\`)
• \`q = &a[4]\` ⇒ \`2000 + 4 × 4\` = ==2016== (points to \`a[4] = 50\`)

Step 2 (Pointer Difference \`q - p\`):
Formula: \`q - p = [[Addr(q) - Addr(p)|sizeof(int)]]\`
\`q - p = [[2016 - 2004|4]] = [[12|4]]\` = ==3== (elements, NOT 12 bytes!)

Step 3 (Evaluate \`*(p + 2) + p[-1]\`):
• \`p + 2\` points to \`a[1 + 2] = a[3] = 40\`
• \`p[-1] == *(p - 1)\` points to \`a[1 - 1] = a[0] = 10\`
• Sum = \`40 + 10\` = ==50==

Step 4 (Commutative Indexing \`2[a]\`):
• \`2[a] == *(2 + a) == *(a + 2) == a[2]\` = ==30==

Answer: p = ==2004==, q = ==2016==, q − p = ==3==, sum = ==50==, \`2[a]\` = ==30==`,
        shortcut: 'পয়েন্টার বিয়োগফল সবসময় index-এর পার্থক্য: `&a[4] - &a[1] = 4 − 1 = 3`!'
      },
      {
        title: 'Example 1.4: Bitwise Expressions & Brian Kernighan Set-Bit Count',
        problem: 'Evaluate for `a = 12`, `b = 10`: (a) `a & b`, (b) `a | b`, (c) `a ^ b`, (d) `~a` (32-bit 2’s complement), and (e) count the number of set bits in `n = 29` using `n = n & (n - 1)`.',
        steps: `Given Data:
\`a = 12 = (1100)_2\`, \`b = 10 = (1010)_2\`, \`n = 29 = (11101)_2\`

Step 1 (Bitwise AND, OR, XOR):
• \`a & b = (1100 & 1010)_2 = (1000)_2\` = ==8==
• \`a | b = (1100 | 1010)_2 = (1110)_2\` = ==14==
• \`a ^ b = (1100 ^ 1010)_2 = (0110)_2\` = ==6==

Step 2 (2’s Complement Bitwise NOT \`~a\`):
Formula: \`~x = -(x + 1)\`
\`~12 = -(12 + 1)\` = ==−13==

Step 3 (Count Set Bits in \`n = 29\` via Brian Kernighan):
• Iter 1: \`29 (11101) & 28 (11100) = 28 (11100)\` → count = 1
• Iter 2: \`28 (11100) & 27 (11011) = 24 (11000)\` → count = 2
• Iter 3: \`24 (11000) & 23 (10111) = 16 (10000)\` → count = 3
• Iter 4: \`16 (10000) & 15 (01111) = 0  (00000)\` → count = ==4== (লুপ বন্ধ!)

Answer: & = ==8==, | = ==14==, ^ = ==6==, ~a = ==−13==, set bits(29) = ==4==`,
        shortcut: 'দ্রুত চেক: `a | b + a & b = a + b`! দেখো: `14 + 8 = 22 = 12 + 10` (✓)! আর `a ^ b = (a | b) − (a & b) = 14 − 8 = 6`!'
      },
      {
        title: 'Example 1.5: Tricky `for` Loop with Static Function & Short-Circuit Evaluation',
        problem: 'Trace the output of the following C code:\n`int f() { static int x = 5; return --x; }`\n`int main() { for (f(); f(); f()) printf("%d ", f()); return 0; }`\nAnd also evaluate `y` after `int x = 0, y = 5; if (x && ++y) y += 10;`.',
        steps: `Given Data:
\`f()\` প্রতি কলে \`static int x\` (শুরু 5) ১ কমিয়ে নতুন মান return করে।

Step 1 (Trace \`for (init; cond; incr) body\`):
• Init \`f()\`: \`x\` হয় \`5 → 4\` (returns 4, ignored)
• Cond #1 \`f()\`: \`x\` হয় \`4 → 3\` (3 ≠ 0 → TRUE, লুপে ঢুকবে)
• Body \`printf\`: \`f()\` → \`x\` হয় \`3 → 2\` → প্রিন্ট করে ==2==
• Incr \`f()\`: \`x\` হয় \`2 → 1\` (ignored)
• Cond #2 \`f()\`: \`x\` হয় \`1 → 0\` (\`0 == FALSE\` → লুপ শেষ!)

Step 2 (Short-Circuit Evaluation):
\`int x = 0, y = 5; if (x && ++y) y += 10;\`
এখানে \`x = 0\` (FALSE) হওয়ায় \`&&\`-এর ডান পাশ \`++y\` **evaluate হয় না**!
তাই \`y\` অপরিবর্তিত থাকে = ==5==।

Answer: Loop output = ==2==, Short-circuit \`y\` = ==5==`,
        shortcut: '`for (init; cond; incr)` ক্রমটি হলো: `init → cond → body → incr → cond → body → ...`! প্রতিটি `f()` কল আলাদাভাবে গুনে নিলে কখনো ভুল হবে না।'
      }
    ],
    setterTraps: [
      'sizeof() Side-Effect Trap: sizeof(i++) (সাধারণ নন-VLA টাইপ) কম্পাইল-টাইমে নির্ধারিত হয়; তাই i-এর মান মোটেও বাড়ে না!',
      'Bitwise Precedence Trap: C-তে == এবং != অপারেটরের precedence &, ^, | অপারেটরের চেয়ে বেশি! তাই if (n & 1 == 0) আসলে if (n & (1 == 0)) হিসেবে পার্স হয় — সর্বদা (n & 1) == 0 লিখবে।',
      'String Literal vs Pointer sizeof Trap: 64-bit সিস্টেমে char *s = "HELLO"; হলে sizeof(s) = 8 (পয়েন্টারের সাইজ), sizeof("HELLO") = 6 (নাল টার্মিনেটরসহ), আর strlen(s) = 5!',
      'Pointer Difference Trap: দুটি int* পয়েন্টার q - p কখনো বাইট সংখ্যা দেয় না, বরং উপাদান সংখ্যা (bytes / sizeof(int)) দেয়!',
      'Dangling Pointer & Local Return Trap: ফাংশন থেকে লোকাল অটো ভ্যারিয়েবলের অ্যাড্রেস return &x; করা বা free(p) করার পর p ব্যবহার করা মারাত্মক Undefined Behavior (Use-After-Free)।',
      'realloc() Memory Leak Trap: কখনো সরাসরি p = realloc(p, new_size); লিখবে না — ব্যর্থ হয়ে NULL ফিরলে পুরনো ব্লকের ঠিকানাও হারিয়ে স্থায়ী Memory Leak হবে!'
    ],
    uncommonFramework: 'যেকোনো আনকমন C/C++ Output Tracing ও Memory সমস্যার ৪-ধাপ অ্যাটাক ফ্রেমওয়ার্ক: (১) Memory & Lifetime শনাক্ত করো — প্রতিটি ভ্যারিয়েবল Stack, Data/BSS, Heap নাকি ROData-তে আছে ও তার default মান (0 নাকি Garbage); (২) Precedence & Short-Circuit ট্রেস করো — প্রতিটি &&, ||, ?: এবং postfix/prefix অপারেটর ধাপে ধাপে টেবিলে লিখে মান আপডেট করো; (৩) Pointer/Struct অ্যাড্রেস ক্যালকুলেশন — Addr(p+i) = p + i*sizeof(T) এবং struct মেম্বারদের অফসেট alignment গুণিতকে সাজিয়ে tail padding যোগ করো; (৪) Boundary চেক — Null terminator, integer overflow, double-free, বা static unwinding-এ সর্বশেষ মান ব্যবহার নিশ্চিত করো।',
    mcqs: [
      {
        q: 'In which memory segment are uninitialized global and static variables stored in a C program?',
        options: ['Stack segment', 'Heap segment', 'BSS segment', 'Text (Code) segment'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'অ-প্রারম্ভিক (uninitialized) বা 0-initialized global ও `static` ভ্যারিয়েবল ==BSS (Block Started by Symbol)== সেগমেন্টে থাকে এবং OS লোডের সময় স্বয়ংক্রিয়ভাবে 0 দিয়ে শুরু হয়।'
      },
      {
        q: 'In which direction do Stack and Heap typically grow in a process virtual address space?',
        options: ['Both grow upward', 'Both grow downward', 'Heap grows upward (↑) and Stack grows downward (↓)', 'Heap grows downward (↓) and Stack grows upward (↑)'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'স্ট্যান্ডার্ড মেমোরি লেআউটে ==Heap ↑ (Low → High)== এবং ==Stack ↓ (High → Low)== পরস্পরের দিকে বৃদ্ধি পায়, মাঝের ফ্রি স্পেস শেয়ার করার জন্য।'
      },
      {
        q: 'Which C statement produces a compile-time error?',
        options: ['static int x = 5;', 'extern int y;', 'register int z = 3; int *p = &z;', 'const int c = 10;'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`register` ভ্যারিয়েবল CPU রেজিস্টারে থাকতে পারে যার কোনো RAM অ্যাড্রেস নেই; তাই C-তে `register` ভ্যারিয়েবলের অ্যাড্রেস নেওয়া (`&z`) ==Compile-Time Error==।'
      },
      {
        q: 'What is the output of: int x = 0, y = 10; if (x && ++y) printf("T"); printf("%d", y);',
        options: ['T11', '11', '10', 'T10'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`&&`-এর short-circuit নিয়মে বাম পাশ `x = 0` (FALSE) হওয়ায় ডান পাশ `++y` evaluate হয় না। ফলে `printf("T")` চলে না এবং `y` থাকে ==10==।'
      },
      {
        q: 'What is the value of `sizeof(i++)` if `int i = 5;` (assuming 4-byte int), and what is `i` afterward?',
        options: ['4 and 6', '4 and 5', '8 and 6', 'Compile error'],
        ans: 1,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: 'নন-VLA টাইপের জন্য `sizeof` একটি কম্পাইল-টাইম অপারেটর; এর ভেতরের `i++` রানটাইমে execute হয় না! তাই সাইজ ==4== এবং `i` থাকে ==5==।'
      },
      {
        q: 'What is the value of `~15` in a 32-bit 2’s complement system?',
        options: ['-15', '-16', '14', '0'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'Formula: `~x = −(x + 1)`\n`~15 = −(15 + 1)` = ==−16==।'
      },
      {
        q: 'Which bitwise expression checks whether a positive integer `n` is an exact power of 2?',
        options: ['(n & (n + 1)) == 0', '(n & (n - 1)) == 0', '(n | (n - 1)) == 0', '(n ^ (n - 1)) == 0'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '২-এর ঘাতে ঠিক একটি `1`-বিট থাকে; তাই `n - 1` করলে সব নিচের বিট `1` ও ওই বিট `0` হয়। ফলে ==`(n & (n - 1)) == 0`== (ধনাত্মক `n`-এর জন্য) সত্য হয়!'
      },
      {
        q: 'On a 64-bit system with natural alignment (char=1, int=4, double=8), what is `sizeof(struct { char a; int b; char c; })`?',
        options: ['6', '8', '12', '16'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`a` @0 (3B pad), `b` @4..7, `c` @8 (3B tail pad to multiple of 4)। মোট = `9 + 3` = ==12 bytes==।'
      },
      {
        q: 'What is `sizeof(union { char a; int b; double c; })` with char=1, int=4, double=8?',
        options: ['13', '16', '8', '4'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`union`-এ সব মেম্বার একই মেমোরি শেয়ার করে; তাই সাইজ হলো সর্বোচ্চ মেম্বারের সাইজ (`double`) = ==8 bytes==।'
      },
      {
        q: 'Which function dynamically allocates zero-initialized heap memory?',
        options: ['malloc()', 'calloc()', 'realloc()', 'alloca()'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '`calloc(n, size)` মোট `n × size` বাইট বরাদ্দ করে প্রতিটি বিট **0** দিয়ে শুরু করে (`malloc` garbage রাখে) → ==calloc()==।'
      },
      {
        q: 'A pointer that points to a memory location which has already been deallocated using `free()` is called a:',
        options: ['Wild pointer', 'NULL pointer', 'Dangling pointer', 'Void pointer'],
        ans: 2,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: 'মুক্ত (`free`) করা মেমোরিকে নির্দেশকারী পয়েন্টারকে ==Dangling pointer== বলে। সমাধানে `free(p); p = NULL;` করতে হয়।'
      },
      {
        q: 'Given `int a[] = {5, 10, 15, 20, 25}; int *p = a + 1; int *q = a + 4;`, what is `q - p` (sizeof(int) = 4)?',
        options: ['12', '3', '4', '15'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Formula: `q − p = [[Addr(q) − Addr(p)|sizeof(int)]] = [[12|4]]` = ==3== (উপাদান সংখ্যা)।'
      },
      {
        q: 'Which expression is NOT equivalent to `arr[3]` in standard C?',
        options: ['*(arr + 3)', '*(3 + arr)', '3[arr]', '&arr[3]'],
        ans: 3,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '`arr[3] == *(arr + 3) == *(3 + arr) == 3[arr]` মান দেয়; কিন্তু ==`&arr[3]`== দেয় ঠিকানা (address), মান নয়।'
      },
      {
        q: 'What does `const int *p;` declare in C/C++?',
        options: [
          'A constant pointer to a mutable int',
          'A mutable pointer to a constant int',
          'A constant pointer to a constant int',
          'Invalid syntax'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'ডান থেকে বামে পড়ো: `p` is a pointer to `int` that is `const` ⇒ ==mutable pointer to a constant int== (`*p = 5` অবৈধ, `p++` বৈধ)।'
      },
      {
        q: 'On a 64-bit machine, what are `sizeof(s)` and `strlen(s)` for `char *s = "BDIT";`?',
        options: ['5 and 4', '8 and 4', '4 and 4', '8 and 5'],
        ans: 1,
        tag: 'DESCO IT',
        examTag: 'DESCO IT',
        exp: '64-bit সিস্টেমে `char*` পয়েন্টারের সাইজ ==8 bytes== এবং `strlen("BDIT")` নাল বাদে অক্ষর সংখ্যা = ==4== (কিন্তু `sizeof("BDIT")` হতো 5)।'
      },
      {
        q: 'Which operation is ILLEGAL on a `void*` pointer `vp` in standard ISO C?',
        options: ['Assigning int* to vp', 'Comparing vp == NULL', 'Dereferencing *vp without casting', 'Casting (char*)vp'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`void*`-এর পয়েন্টকৃত টাইপের সাইজ অজানা বলে কাস্ট ছাড়া ==`*vp` dereference== বা pointer arithmetic (`vp + 1`) অবৈধ।'
      },
      {
        q: 'What does `int f(int n) { static int s = 0; if (n <= 0) return 0; s += n; return f(n - 1) + s; }` return for `f(4)`?',
        options: ['10', '20', '30', '40'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Winding: `s = 4 + 3 + 2 + 1 = 10` (`f(0) = 0`)। Unwinding-এ ৪টি রিটার্ন ধাপে প্রতিবার চূড়ান্ত `s = 10` যোগ হয়: `4 × 10` = ==40==!'
      },
      {
        q: 'Which declaration defines a function pointer `fp` pointing to a function taking two `int`s and returning an `int`?',
        options: ['int *fp(int, int);', 'int (*fp)(int, int);', 'int fp*(int, int);', 'int (fp*)(int, int);'],
        ans: 1,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: '`int *fp(int, int)` হলো ফাংশন যা `int*` ফেরত দেয়; আর ==`int (*fp)(int, int);`== হলো ফাংশন পয়েন্টার!'
      },
      {
        q: 'What is the output of `int x = 5; printf("%d", (x = 2, x + 3, x * 4));`?',
        options: ['2', '5', '8', '20'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'Comma operator বাম থেকে ডানে চলে ও শেষ মান ফেরত দেয়: `x = 2`, তারপর `2 + 3` (5, discarded), শেষে `2 * 4` = ==8==।'
      },
      {
        q: 'In an array where every element appears twice except one unique element, which bitwise operation finds the unique element in O(n) time and O(1) space?',
        options: ['Bitwise AND (&)', 'Bitwise OR (|)', 'Bitwise XOR (^)', 'Right Shift (>>)'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'XOR ধর্মে `a ^ a = 0` এবং `a ^ 0 = a`; সব উপাদান একত্রে XOR করলে জোড়াগুলো 0 হয়ে কেবল অনন্য উপাদানটি বাকি থাকে → ==Bitwise XOR (^)=='
      }
    ],
    written: [
      {
        q: 'Draw and explain the C/C++ process memory layout (Text, Data, BSS, Heap, Stack). Distinguish between `malloc()`, `calloc()`, `realloc()`, and `free()`. What are dangling pointer, wild pointer, and memory leak? Show how to prevent each in C.',
        marks: 15,
        diagram: 'fig-it-memory-layout',
        framework: '1. Explain all 5 memory segments (low→high addr, growth, lifetime, defaults) | 2. Compare malloc/calloc/realloc/free | 3. Define dangling, wild, memory leak with 2-line C fixes.',
        modelAnswer: `Step 1 (Process Memory Segments — Low → High Address):
• **Text/Code (Read-Only):** মেশিন কোড ও string literal; লিখতে গেলে Segfault।
• **Initialized Data:** non-zero global ও \`static\` ভ্যারিয়েবল (lifetime = পুরো প্রোগ্রাম)।
• **BSS:** uninitialized global/static — OS স্বয়ংক্রিয়ভাবে **0** করে দেয়।
• **Heap (↑):** \`malloc\`/\`calloc\`/\`realloc\`/\`new\` দ্বারা ডাইনামিক মেমোরি; প্রোগ্রামার মুক্ত করে।
• **Stack (↓):** প্রতিটি ফাংশন কলের Activation Frame (local, params, return addr)।

Step 2 (Dynamic Memory Functions):
• \`malloc(sz)\`: একক ব্লক, **garbage** মান, ব্যর্থ হলে \`NULL\`।
• \`calloc(n, sz)\`: \`n × sz\` বাইট, সব বিট **0**।
• \`realloc(p, new_sz)\`: ব্লকের আকার পরিবর্তন করে পুরনো ডেটা রাখে (নিরাপদ প্যাটার্ন: টেম্প পয়েন্টারে গ্রহণ)।
• \`free(p)\`: হিপ ব্লক ফেরত দেয়; double free হলো UB।

Step 3 (Pointer Bugs ও প্রতিরোধ):
• **Dangling Pointer:** \`free(p)\` করার পর পুরনো ঠিকানা রাখা → ফিক্স: \`free(p); p = NULL;\`
• **Wild Pointer:** uninitialized লোকাল পয়েন্টার → ফিক্স: ঘোষণার সময় \`int *p = NULL;\`
• **Memory Leak:** \`free()\` না করা বা পয়েন্টার হারানো → ফিক্স: প্রতিটি \`malloc\`-এর বিপরীতে \`free\` ও \`realloc\`-এ temp pointer ব্যবহার।`
      },
      {
        q: 'Compare `struct` and `union` in C with memory layout examples. Given `char = 1 B`, `int = 4 B`, `double = 8 B` (natural alignment), calculate `sizeof` of (i) `struct S1 { char a; double b; int c; char d; };`, (ii) reordered `struct S2` to minimize size, and (iii) `union U { char a; double b; int c; };`. Also write a 6-line C function to detect system Endianness using a `union`.',
        marks: 15,
        framework: '1. struct vs union key differences | 2. Offset-by-offset padding diagram for S1 and optimal S2 | 3. union size | 4. Little vs Big Endian C snippet.',
        modelAnswer: `Step 1 (\`struct\` বনাম \`union\`):
\`struct\`-এ প্রতিটি মেম্বারের আলাদা মেমোরি থাকে (সাইজ ≥ যোগফল + প্যাডিং)। \`union\`-এ সব মেম্বার offset 0 শেয়ার করে (সাইজ = সর্বোচ্চ মেম্বার, aligned) এবং একবারে ১টিই সক্রিয় থাকে।

Step 2 (\`S1\` এর অফসেট হিসাব):
• \`char a\`: 0 (1 B) + **7 B pad** (1..7)
• \`double b\`: 8..15 (8 B)
• \`int c\`: 16..19 (4 B)
• \`char d\`: 20 (1 B) + **3 B tail pad** (21..23 to multiple of max_align 8)
∴ \`sizeof(S1)\` = ==24 bytes==

Step 3 (Optimized \`S2 { double b; int c; char a; char d; };\`):
• \`b\`: 0..7 (8 B), \`c\`: 8..11 (4 B), \`a\`: 12 (1 B), \`d\`: 13 (1 B) + **2 B tail pad** (14..15)
∴ \`sizeof(S2)\` = ==16 bytes== (8 bytes সাশ্রয়!)

Step 4 (\`union U\` ও Endianness Check):
\`sizeof(U)\` = ==8 bytes== (max member \`double\`)।
Code: \`union { unsigned int i; unsigned char c; } u = {1};\`
\`if (u.c == 1) printf("Little-Endian"); else printf("Big-Endian");\`
(কারণ LSB = \`0x01\` সর্বনিম্ন ঠিকানায় থাকলে Little-Endian।)`
      },
      {
        q: 'Write clean C code (without using built-in library helpers or extra arrays) to: (a) swap two integers using XOR, (b) check whether `n` is a power of 2, (c) count set bits in `O(set bits)`, and (d) find the single unique element when all other elements appear twice.',
        marks: 10,
        framework: 'Write each bit-manipulation function cleanly using single-line inline backtick code with complexity note.',
        modelAnswer: `Step 1 (XOR Swap — guard against same address!):
\`void swapXOR(int *a, int *b) { if (a != b) { *a ^= *b; *b ^= *a; *a ^= *b; } }\`
(নোট: \`a == b\` হলে নিজের সাথে XOR করলে মান 0 হয়ে যায় — তাই গার্ড জরুরি!)

Step 2 (Power of 2 Check — \`O(1)\`):
\`int isPowerOfTwo(int n) { return (n > 0) && ((n & (n - 1)) == 0); }\`

Step 3 (Brian Kernighan Set-Bit Count — \`O(popcount)\`):
\`int countBits(unsigned int n) { int c = 0; while (n) { n &= (n - 1); c++; } return c; }\`

Step 4 (Unique Element Finder — \`O(n)\` time, \`O(1)\` space):
\`int findUnique(int a[], int n) { int x = 0; for (int i = 0; i < n; i++) x ^= a[i]; return x; }\`
(সব জোড়া \`k ^ k = 0\` হয়ে বাদ যায়, কেবল ==unique element== অবশিষ্ট থাকে।)`
      },
      {
        q: 'Explain the four C storage classes (`auto`, `static`, `extern`, `register`) in terms of storage location, default value, scope, and lifetime. Also trace step-by-step what a recursive function with a `static` counter returns, and write a function pointer example implementing a callback calculator.',
        marks: 10,
        framework: '1. Summarize 4 storage classes cleanly | 2. Trace recursive static unwinding | 3. Function pointer typedef + callback call.',
        modelAnswer: `Step 1 (Storage Classes সারসংক্ষেপ):
• \`auto\`: Stack | Garbage | Local block | Block end।
• \`static\`: Data/BSS | **0** | Local বা file-only | Entire program (একবারই init)।
• \`extern\`: Data/BSS | **0** | Global across files | Entire program (no new allocation)।
• \`register\`: CPU reg hint | Garbage | Local | Block end (\`&var\` Compile Error!)।

Step 2 (Recursive \`static\` Trace):
\`int g(int n) { static int c = 0; if (n <= 0) return 0; c++; return g(n - 1) + c; }\`
\`g(3)\` কলে descending ধাপে \`c\` হয় 1 → 2 → 3; base case \`g(0) = 0\`। Unwinding-এ প্রতিবার চূড়ান্ত \`c = 3\` যোগ হয়: \`0+3+3+3\` = ==9==!

Step 3 (Function Pointer Callback):
\`int add(int a, int b) { return a + b; }\`
\`int apply(int x, int y, int (*op)(int, int)) { return op(x, y); }\`
Call: \`int res = apply(7, 5, add);\` → ==12==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: OOP Pillars, C++ Virtual/Diamond, Java JVM/String Pool/Collections & Python 3 Essentials
  // =========================================================================
  {
    id: 'it-dsa-ch2-oop-cpp-java-python',
    title: 'Chapter 2: OOP Pillars, C++ vtable & Diamond Problem, Java JVM/Collections & Python 3 Essentials',
    textbook: 'E. Balagurusamy (C++/Java) • Herbert Schildt (Java Complete Reference) • Mark Lutz (Learning Python) • BB AP & Combined Bank IT',
    basicsBn: 'প্রোগ্রামিংয়ের পরবর্তী অপরিহার্য স্তম্ভ হলো Object-Oriented Programming (OOP) এবং তিনটি প্রধান ভাষা — **C++**, **Java** ও **Python 3**। BB Assistant Programmer, Combined Bank IT এবং BUET CSE সরকারি চাকরির পরীক্ষায় Encapsulation/Inheritance/Polymorphism/Abstraction, C++-এর `vtable`/`vptr` ও Diamond Problem (`virtual` inheritance), Java-এর JVM মেমোরি ও String Constant Pool (`==` বনাম `.equals()`), Collections Framework (`ArrayList` vs `LinkedList`, `HashMap` vs `Hashtable`), এবং Python 3-এর Mutability, Slicing, Decorators, Generators ও GIL থেকে ধারাবাহিক প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Four Pillars of OOP: Encapsulation, Inheritance, Polymorphism & Abstraction',
        body: 'OOP সফটওয়্যার ডিজাইনকে বাস্তব জগতের Object ও Class-এর মাধ্যমে মডুলার, পুনঃব্যবহারযোগ্য এবং নিরাপদ করে। এই চারটি মূলনীতি সরাসরি ইন্টারভিউ ও লিখিত পরীক্ষায় তুলনামূলকভাবে জিজ্ঞাসা করা হয়।',
        diagram: 'fig-it-oop-pillars',
        bullets: [
          'Encapsulation (তথ্য আড়াল ও বাঁধন): ডেটা (attributes) ও ফাংশন (methods)-কে একটি ক্লাসের ভেতরে বেঁধে রাখা এবং `private`/`protected` অ্যাক্সেস মডিফায়ার দিয়ে বাইরের সরাসরি অ্যাক্সেস বন্ধ করা (**Data Hiding**)। Getter/Setter-এ ভ্যালিডেশন যোগ করা যায়।',
          'Inheritance (IS-A সম্পর্ক ও পুনঃব্যবহার): একটি child/subclass প্যারেন্ট/superclass-এর বৈশিষ্ট্য উত্তরাধিকারসূত্রে পায়। প্রকারভেদ: Single, Multilevel, Hierarchical, Multiple (C++ সমর্থন করে; Java কেবল Interface দিয়ে), Hybrid। Composition (HAS-A) হলো loose coupling-এর জন্য উত্তম বিকল্প।',
          'Polymorphism — Compile-Time (Static Binding): **Method Overloading** (একই নাম, ভিন্ন প্যারামিটার সংখ্যা বা টাইপ — কেবল return type ভিন্ন হলে Overloading নয়!) এবং C++-এ **Operator Overloading**। কম্পাইলার কম্পাইল-টাইমেই কল ঠিক করে।',
          'Polymorphism — Run-Time (Dynamic Binding): **Method Overriding** (subclass প্যারেন্টের virtual/non-final মেথড পুনরায় সংজ্ঞায়িত করে)। C++-এ এটি `vptr` ও `vtable` দিয়ে, আর Java-তে স্বয়ংক্রিয় dynamic method dispatch দিয়ে রানটাইমে সমাধান হয়।',
          'Abstraction (জটিলতা গোপন): "কী করে" (interface/contract) দেখিয়ে "কীভাবে করে" (implementation) লুকিয়ে রাখা। এটি **Abstract Class** (আংশিক বা পূর্ণ অ্যাবস্ট্রাকশন) এবং **Interface** (পূর্ণ কন্ট্রাক্ট, একাধিক ইমপ্লিমেন্টেশন) দ্বারা অর্জিত হয়।',
          'Coupling বনাম Cohesion: ভালো OOP ডিজাইনের লক্ষ্য হলো **Low Coupling** (ক্লাসগুলোর পরস্পরের ওপর নির্ভরতা কম) এবং **High Cohesion** (একটি ক্লাস একটি সুনির্দিষ্ট দায়িত্ব ভালোভাবে পালন করে)।'
        ]
      },
      {
        heading: 'Abstract Class vs Interface, Constructors/Destructors & Shallow vs Deep Copy',
        body: 'OOP ডিজাইন ও C++/Java কোডিং প্রশ্নে Abstract Class বনাম Interface-এর পার্থক্য এবং অবজেক্ট কপির সময় Shallow Copy-র pointer-sharing বাগ অত্যন্ত গুরুত্বপূর্ণ।',
        bullets: [
          'Abstract Class: ইনস্ট্যান্সিয়েট (`new`) করা যায় না। এতে abstract এবং concrete উভয় মেথড, instance variable (যেকোনো অ্যাক্সেস মডিফায়ার), এবং **constructor** থাকতে পারে। একটি ক্লাস কেবল একটি Abstract Class `extends` করতে পারে (Java)।',
          'Interface: Java 8+ থেকে abstract মেথডের পাশাপাশি `default` ও `static` মেথড এবং Java 9+ থেকে `private` helper মেথড থাকতে পারে। এর সব ফিল্ড স্বয়ংক্রিয়ভাবে `public static final` (ধ্রুবক) এবং কোনো constructor থাকে না! একটি ক্লাস একাধিক Interface `implements` করতে পারে।',
          'Constructor ও Destructor: Constructor-এর নাম ক্লাসের মতো, **কোনো return type নেই**, অবজেক্ট তৈরির সময় স্বয়ংক্রিয়ভাবে চলে। Inheritance-এ প্যারেন্ট constructor আগে চলে, **Destructor বিপরীত ক্রমে (child → parent)** চলে! C++-এ বেস ক্লাস পয়েন্টার দিয়ে ডিলিট করলে memory leak এড়াতে **Virtual Destructor** অবশ্যই দিতে হয়।',
          'Shallow Copy বনাম Deep Copy: **Shallow Copy** (ডিফল্ট copy constructor) কেবল মেম্বার-বাই-মেম্বার মান কপি করে — ফলে দুটি অবজেক্টের pointer একই হিপ মেমোরিকে নির্দেশ করে (**double-free / aliasing বাগ**)! **Deep Copy** নতুন হিপ মেমোরি বরাদ্দ করে ডেটা আলাদাভাবে কপি করে।',
          'C++ Rule of Three / Five: যদি ক্লাসটি রিসোর্স (যেমন raw pointer) ম্যানেজ করে, তবে কাস্টম (১) Destructor, (২) Copy Constructor, (৩) Copy Assignment Operator (এবং C++11-এ Move Constructor ও Move Assignment) লেখা জরুরি।',
          'Static Constructor / Block & Access Specifiers: Java-তে `static { }` ব্লক ক্লাস লোডের সময় ঠিক একবার চলে। C++ default access: `class`-এ **private**, `struct`-এ **public**! Java default access: **package-private**।'
        ]
      },
      {
        heading: 'C++ OOP Deep Dive: `vtable`/`vptr`, Diamond Problem & Key Modifiers',
        body: 'C++ থেকে সরকারি IT পরীক্ষায় সবচেয়ে বেশি প্রশ্ন আসে `virtual` ফাংশন, `vtable`/`vptr` মেকানিজম, Diamond Problem এবং `friend`/`static`/`const` কীওয়ার্ড থেকে।',
        bullets: [
          'C++ `vtable` ও `vptr`: যে ক্লাসে অন্তত একটি `virtual` ফাংশন থাকে, কম্পাইলার সেই ক্লাসের জন্য একটি **Virtual Table (`vtable`)** (ফাংশন পয়েন্টারের অ্যারে) তৈরি করে এবং ওই ক্লাসের প্রতিটি অবজেক্টে একটি গোপন **`vptr`** (8 B on 64-bit) যোগ করে। তাই `virtual` মেথড থাকলে `sizeof(obj)` বেড়ে যায়!',
          'Pure Virtual Function: `virtual void draw() = 0;` — এটি ক্লাসকে **Abstract Class** বানায়। C++-এ আলাদা `interface` কীওয়ার্ড নেই; সব মেথড pure virtual হলেই সেটিকে Abstract Interface বলে।',
          'Diamond Problem ও `virtual` Inheritance: ক্লাস `B` ও `C` উভয়ই `A` থেকে inherit করলে এবং `D` উভয় `B, C` থেকে inherit করলে, `D`-এর ভেতরে `A`-এর **দুটি কপি** তৈরি হয় (**ambiguity error**)। সমাধান: `class B : virtual public A` এবং `class C : virtual public A` — তখন `D`-এ `A`-এর **ঠিক একটিই কপি** থাকে!',
          'Object Slicing: কোনো derived অবজেক্টকে value হিসেবে base অবজেক্টে assign করলে (`Base b = derived;`) derived অংশটি কেটে বাদ যায় — সমাধান: **reference বা pointer** (`Base &b = derived;` বা `Base *b = &derived;`) ব্যবহার করা।',
          '`friend`, `this` ও `static`: `friend` ফাংশন বা ক্লাস private/protected মেম্বার অ্যাক্সেস করতে পারে (friend সম্পর্ক **transitive বা inherited নয়**!)। `this` হলো বর্তমান অবজেক্টের hidden constant pointer। `static` মেম্বার ফাংশনের কোনো `this` pointer নেই এবং এটি কেবল `static` মেম্বার অ্যাক্সেস করতে পারে।',
          'যে মেথড `virtual` হতে পারে না: **Constructor** (`vptr` তখনো সেট হয়নি), **`static` ফাংশন** (অবজেক্টের ওপর নির্ভরশীল নয়), **`friend` ফাংশন**, এবং **inline** (কম্পাইল-টাইম) ডিসপ্যাচ।'
        ]
      },
      {
        heading: 'Java Architecture: JVM, Heap, String Constant Pool & Exception Handling',
        body: 'Java-এর "Write Once, Run Anywhere" ক্ষমতা আসে Bytecode (`.class`) এবং **JVM (Java Virtual Machine)** থেকে। পরীক্ষায় Stack vs Heap, String Pool এবং Checked vs Unchecked Exceptions প্রায়ই আসে।',
        bullets: [
          'JDK ⊃ JRE ⊃ JVM: **JVM** হলো Bytecode এক্সিকিউশন ইঞ্জিন (Class Loader, Runtime Data Areas, Execution Engine + JIT Compiler)। **JRE** = JVM + Core Libraries। **JDK** = JRE + Development Tools (`javac`, `jdb`, `jar`)।',
          'String Constant Pool (SCP) ও Immutability: Java-তে `String` হলো **Immutable** (নিরাপত্তা, থ্রেড-সেফটি ও হ্যাশ-ক্যাশিংয়ের জন্য)। `String s1 = "abc"; String s2 = "abc";` — উভয়ই String Pool-এর একই অবজেক্ট দেখায় (`s1 == s2` সত্য)। কিন্তু `String s3 = new String("abc");` হিপে নতুন অবজেক্ট বানায় (`s1 == s3` মিথ্যা, কিন্তু `s1.equals(s3)` সত্য)!',
          '`String` vs `StringBuilder` vs `StringBuffer`: `String` immutable (লুপে concatenation `O(n²)`)। `StringBuilder` mutable ও **non-synchronized** (দ্রুততম, single-thread)। `StringBuffer` mutable ও **synchronized** (thread-safe, তুলনামূলক ধীর)।',
          'Exception Hierarchy: মূল ক্লাস `Throwable` → দুটি শাখা: `Error` (সিস্টেম সমস্যা: `OutOfMemoryError`, `StackOverflowError`) ও `Exception`। **Checked Exceptions** (`IOException`, `SQLException`) কম্পাইল-টাইমে হ্যান্ডল করা বাধ্যতামূলক; **Unchecked Exceptions** (`RuntimeException`: `NullPointerException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException`) রানটাইমে ঘটে।',
          '`final`, `finally` ও `finalize()`: `final` কীওয়ার্ড (ধ্রুবক ভ্যারিয়েবল, ওভাররাইড-অযোগ্য মেথড, ইনহেরিট-অযোগ্য ক্লাস)। `finally` ব্লক exception হোক বা না হোক **সর্বদা চলে** (কেবল `System.exit()` বা JVM crash বাদে)। `finalize()` (Java 9-এ deprecated) Garbage Collection-এর আগে cleanup মেথড।',
          'Java Pass-by-Value নিয়ম: Java **সর্বদা Pass-by-Value**! অবজেক্ট পাস করার সময় অবজেক্টের **reference-এর কপি** পাস হয় — তাই অবজেক্টের ভেতরের ফিল্ড বদলানো যায়, কিন্তু মূল reference পুনরায় assign করলে বাইরে প্রভাব পড়ে না।'
        ]
      },
      {
        heading: 'Java Collections Framework: Complexity, Null Rules & Thread Safety',
        body: 'ডেটা স্ট্রাকচারের ব্যবহারিক রূপ হলো Java Collections Framework। BB AP ও ব্যাংক IT পরীক্ষায় `ArrayList` বনাম `LinkedList`, `HashMap` বনাম `Hashtable`/`ConcurrentHashMap` এবং `Set` বাস্তবায়নগুলো থেকে MCQ ও লিখিত প্রশ্ন আসে।',
        bullets: [
          '`ArrayList` বনাম `LinkedList`: `ArrayList` ডাইনামিক অ্যারে (random access **`O(1)`**, মাঝে insert/delete **`O(n)`**, capacity ~1.5× বাড়ে)। `LinkedList` doubly linked list (access `O(n)`, মাথা/লেজে insert/delete **`O(1)`**, বেশি মেমোরি খরচ)।',
          '`HashMap` অভ্যন্তরীণ কাজ: key-এর `hashCode()` → bucket index নির্ধারণ → collision হলে Java 8-এর আগে Linked List, এবং **Java 8+** এ bucket-এ ≥ 8টি উপাদান (এবং table capacity ≥ 64) হলে **Red-Black Tree (`O(log n)`)**-এ রূপান্তরিত হয়! Default capacity = 16, Load Factor = **0.75**।',
          '`HashMap` বনাম `Hashtable` বনাম `ConcurrentHashMap`: `HashMap` non-synchronized, **১টি `null` key** ও একাধিক `null` value অনুমোদন করে। `Hashtable` (legacy) synchronized, **কোনো `null` key বা value নয়**। `ConcurrentHashMap` আধুনিক thread-safe (bucket-level lock / CAS), `null` অনুমোদন করে না।',
          '`HashSet` vs `LinkedHashSet` vs `TreeSet`: `HashSet` (অ-ক্রমবদ্ধ, `O(1)` গড়, `HashMap`-এর ওপর নির্মিত), `LinkedHashSet` (insertion order রাখে), `TreeSet` (Red-Black Tree, **sorted order**, `O(log n)`, `null` অনুমোদন করে না)।',
          '`equals()` এবং `hashCode()` কন্ট্রাক্ট: দুটি অবজেক্ট `a.equals(b) == true` হলে অবশ্যই **`a.hashCode() == b.hashCode()`** হতে হবে! উল্টোটি সত্য হওয়া বাধ্যতামূলক নয় (hash collision)।',
          'Fail-Fast বনাম Fail-Safe Iterator: `ArrayList`/`HashMap`-এর iterator হলো **Fail-Fast** (iteration চলাকালীন বদলালে `ConcurrentModificationException`)। `CopyOnWriteArrayList`/`ConcurrentHashMap`-এর iterator হলো **Fail-Safe**।'
        ]
      },
      {
        heading: 'Python 3 Essentials: Data Types, Mutability, Comprehensions, Generators, Decorators & GIL',
        body: 'আধুনিক ডেটা সায়েন্স, অটোমেশন ও ব্যাংক IT পরীক্ষায় Python 3-এর সংক্ষিপ্ত কোড আউটপুট ট্রেসিং এবং GIL/Generator/Decorator ধারণা দ্রুত বাড়ছে।',
        bullets: [
          'Mutable বনাম Immutable Types: **Mutable:** `list`, `dict`, `set`, `bytearray`। **Immutable:** `int`, `float`, `str`, `tuple`, `frozenset`, `bytes`। **ফাঁদ:** ফাংশনের ডিফল্ট প্যারামিটারে কখনো mutable বস্তু (যেমন `def f(x=[]):`) দেবে না — সব কলে একই list শেয়ার হয়! সমাধানে `x=None`।',
          'Slicing (`seq[start:stop:step]`): `stop` ইনডেক্স **exclusive**। `s = "BANGLA"` হলে `s[::-1]` → `"ALGNAB"`, `s[1:5:2]` → `"AG"`। নেগেটিভ ইনডেক্স `-1` হলো শেষ উপাদান।',
          '`is` বনাম `==`: `==` চেক করে **value equality**, আর `is` চেক করে **object identity** (`id(a) == id(b)`)। CPython ছোট পূর্ণসংখ্যা (−5 থেকে 256) cache/intern করে, তাই `a = 256; b = 256; a is b` True কিন্তু বড় সংখ্যায় False হতে পারে! `None` চেক করতে সর্বদা `x is None`।',
          'Comprehensions & Generators: List comprehension `[x*x for x in range(5) if x % 2 == 0]` → `[0, 4, 16]` (সব মেমোরিতে একবারে রাখে)। Generator expression `(x*x for x in range(5))` ও **`yield`** ফাংশন **lazy evaluation** করে — একবারে একটিই মান তৈরি করে (`O(1)` মেমোরি!)।',
          'Decorators & Closures: Decorator হলো একটি higher-order function যা অন্য ফাংশনকে wrap করে তার আচরণ বাড়ায় (`@my_decorator` আসলে `fn = my_decorator(fn)`-এর syntactic sugar)। Closure ভেতরের ফাংশনে বাইরের স্কোপের মান ধরে রাখে।',
          'GIL (Global Interpreter Lock): CPython-এ একটি mutex লক যা নিশ্চিত করে যে একটি প্রসেসে এক মুহূর্তে **কেবল একটি থ্রেড** Python bytecode চালাবে। ফলে **CPU-bound** কাজে `threading` গতি বাড়ায় না (`multiprocessing` লাগে), তবে **I/O-bound** কাজে `threading`/`asyncio` দারুণ কার্যকর!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Abstract Class vs Interface (Java 8+ / C++ Perspective)',
        headers: ['Feature', 'Abstract Class', 'Interface (Java 8+)', 'Pure Virtual C++ Class', 'Exam Key Point'],
        rows: [
          ['Instantiation', 'Cannot instantiate', 'Cannot instantiate', 'Cannot instantiate', 'Both hold contracts'],
          ['Multiple Inheritance', 'Single only (extends)', 'Multiple (implements)', 'Multiple allowed', 'Diamond fix via Interface/virtual'],
          ['Variables / Fields', 'Any (mutable, static, final)', 'public static final only', 'Any data member', 'Interface has constants only'],
          ['Methods', 'Abstract + concrete', 'Abstract + default/static/private', 'Pure virtual (= 0) + concrete', 'Java 8 added default methods'],
          ['Constructors', 'Allowed (called by sub)', 'NOT allowed', 'Allowed', 'Chained via super()'],
          ['Access Modifiers', 'public, protected, private', 'public (default), private helper', 'public, protected, private', 'Abstract allows full encap'],
          ['Relationship', 'IS-A (shared base state)', 'CAN-DO (behavioral capability)', 'IS-A / Contract', 'Use interface for loose coupling'],
          ['Speed / Dispatch', 'Slightly faster (direct vptr)', 'Slightly extra lookup', 'vtable indirection', 'Negligible in modern JIT']
        ]
      },
      {
        title: 'Table 2.2: Java Collections Framework — Internal Structure, Ordering, Nulls & Complexity',
        headers: ['Collection Class', 'Backing Structure', 'Duplicates', 'Ordering', 'Null Key / Elem', 'Avg Get / Search / Insert', 'Thread-Safe'],
        rows: [
          ['ArrayList', 'Resizable Object[] (1.5×)', 'Yes', 'Insertion', 'Yes', 'O(1) / O(n) / O(1)* amort', 'No'],
          ['LinkedList', 'Doubly Linked List', 'Yes', 'Insertion', 'Yes', 'O(n) / O(n) / O(1) ends', 'No'],
          ['Vector', 'Resizable Object[] (2×)', 'Yes', 'Insertion', 'Yes', 'O(1) / O(n) / O(1)* amort', 'Yes (legacy)'],
          ['HashSet', 'HashMap (dummy val)', 'No', 'Unordered', '1 null', 'N/A / O(1) / O(1)', 'No'],
          ['LinkedHashSet', 'HashMap + Doubly LL', 'No', 'Insertion', '1 null', 'N/A / O(1) / O(1)', 'No'],
          ['TreeSet', 'Red-Black Tree', 'No', 'Sorted', 'No null', 'N/A / O(log n) / O(log n)', 'No'],
          ['HashMap', 'Array + LL / RB-Tree (≥8)', 'Keys: No', 'Unordered', '1 null key, N vals', 'O(1) / O(1) / O(1)', 'No'],
          ['Hashtable', 'Array + Linked List', 'Keys: No', 'Unordered', 'No null key/val', 'O(1) / O(1) / O(1)', 'Yes (legacy)'],
          ['ConcurrentHashMap', 'Bucket CAS + Node lock', 'Keys: No', 'Unordered', 'No null key/val', 'O(1) / O(1) / O(1)', 'Yes (modern)']
        ]
      },
      {
        title: 'Table 2.3: Python 3 Core Built-in Data Structures & Mutability Reference',
        headers: ['Type', 'Literal Example', 'Mutable?', 'Ordered? (3.7+)', 'Duplicates?', 'Avg Lookup (x in c)', 'Key Use Case'],
        rows: [
          ['list', '[1, 2, 3]', 'Yes', 'Yes', 'Yes', 'O(n)', 'Dynamic sequence'],
          ['tuple', '(1, 2, 3)', 'No', 'Yes', 'Yes', 'O(n)', 'Fixed record, dict key'],
          ['str', '"hello"', 'No', 'Yes', 'Yes', 'O(n·m) substr', 'Unicode text'],
          ['set', '{1, 2, 3}', 'Yes', 'No', 'No', 'O(1)', 'Unique ops (∪, ∩, −)'],
          ['frozenset', 'frozenset({1, 2})', 'No', 'No', 'No', 'O(1)', 'Immutable set / dict key'],
          ['dict', '{"a": 1, "b": 2}', 'Yes', 'Yes (insertion)', 'Keys: No', 'O(1)', 'Key-value hash map'],
          ['bytes', 'b"abc"', 'No', 'Yes', 'Yes', 'O(n)', 'Binary I/O / packets'],
          ['bytearray', 'bytearray(b"abc")', 'Yes', 'Yes', 'Yes', 'O(n)', 'Mutable binary buffer']
        ]
      }
    ],
    formulas: [
      {
        name: 'C++ Object Size with Virtual Table Pointer',
        eq: 'sizeof(Obj_virtual) = sizeof(data_members) + sizeof(vptr) + padding',
        note: 'Adding the first virtual function injects one vptr (typically 8 B on 64-bit, 4 B on 32-bit) per object.'
      },
      {
        name: 'HashMap Bucket Index Mapping',
        eq: 'index = hash(key) & (capacity − 1)',
        note: 'Fast bitwise mask works because Java HashMap enforces capacity to be a power of 2 (default 16).'
      },
      {
        name: 'HashMap Resize Threshold Formula',
        eq: 'threshold = capacity × loadFactor',
        note: 'Default: 16 × 0.75 = 12 entries; exceeding threshold doubles capacity to 32 and rehashes entries.'
      },
      {
        name: 'ArrayList Dynamic Growth Factor (Java)',
        eq: 'newCapacity = oldCapacity + (oldCapacity >> 1) ≈ 1.5 × oldCapacity',
        note: 'Starts at 10 on first add; amortizes append cost to O(1) with lower wasted space than 2× growth.'
      },
      {
        name: 'HashMap Java 8+ Worst-Case Lookup (Treeification)',
        eq: 'T_lookup(pre-Java8) = O(n)   |   T_lookup(Java8+, bin ≥ 8) = O(log n)',
        note: 'Bucket converts from linked list to Red-Black tree when bin size ≥ 8 and table capacity ≥ 64.'
      },
      {
        name: 'String Concatenation Loop Cost (Immutable vs Mutable)',
        eq: 'T_String_concat = Σ(k=1..n) k = [[n(n+1)|2]] = O(n²)   |   T_StringBuilder = O(n)',
        note: 'Repeated s += ch copies the whole string each iteration; StringBuilder appends in amortized O(1).'
      },
      {
        name: 'Python Slice Length Calculation',
        eq: 'len(seq[start:stop:step]) = max(0, ceil([[stop − start|step]]))',
        note: 'stop index is exclusive; negative step reverses traversal (e.g., s[::-1]).'
      },
      {
        name: 'Generator vs List Memory Footprint',
        eq: 'Space_list = O(n)   |   Space_generator = O(1)',
        note: 'Generators yield one item at a time on demand via __next__(), keeping stack frame state constant.'
      },
      {
        name: 'C++ Diamond Problem Subobject Count',
        eq: 'Copies_non_virtual = 2   |   Copies_virtual_inheritance = 1',
        note: 'virtual public Base collapses duplicate ancestor subobjects inside the most-derived class D.'
      },
      {
        name: 'Method Overloading Resolution Rule',
        eq: 'Signature = (MethodName, ParameterTypes, ParameterCount)',
        note: 'Return type alone is NOT part of the overloading signature in C++ or Java.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 2.1: C++ Output Trace — Virtual vs Non-Virtual Dispatch',
        problem: 'Trace the output of the following C++ snippet:\n`class Base { public: void f() { cout << "BF "; } virtual void g() { cout << "BG "; } };`\n`class Der : public Base { public: void f() { cout << "DF "; } void g() override { cout << "DG "; } };`\n`Base *p = new Der(); p->f(); p->g();`',
        steps: `Given Data:
Pointer static type = \`Base*\`, dynamic object type = \`Der\`
\`f()\` = **non-virtual** (static binding), \`g()\` = **virtual** (dynamic binding via \`vtable\`)

Step 1 (Call \`p->f()\`):
\`f()\` non-virtual হওয়ায় কম্পাইলার পয়েন্টারের static টাইপ (\`Base*\`) দেখে \`Base::f()\` বাইন্ড করে!
আউটপুট: ==BF ==

Step 2 (Call \`p->g()\`):
\`g()\` virtual হওয়ায় রানটাইমে অবজেক্টের \`vptr\` অনুসরণ করে \`Der\`-এর \`vtable\` থেকে \`Der::g()\` কল হয়!
আউটপুট: ==DG ==

Step 3 (Memory Leak Alert):
\`Base\`-এ \`virtual ~Base()\` না থাকলে \`delete p;\` কেবল \`Base\` ডিস্ট্রাক্টর কল করবে (Derived রিসোর্স লিক / UB)!

Answer: ==BF DG ==`,
        shortcut: 'Non-virtual → **Pointer type**; Virtual → **Actual object type** (vptr/vtable)!'
      },
      {
        title: 'Example 2.2: Java String Constant Pool (`==` vs `.equals()`)',
        problem: 'Trace the boolean output of:\n`String a = "BBIT"; String b = "BBIT"; String c = new String("BBIT"); String d = c.intern();`\nPrint: `(a == b), (a == c), (a.equals(c)), (a == d)`',
        steps: `Given Data:
Java String Constant Pool (SCP) ও Heap মেমোরি

Step 1 (Memory Allocation):
• \`a = "BBIT"\` → SCP-তে \`"BBIT"\` লিটারাল অবজেক্ট তৈরি করে (ধরি ref = @100)
• \`b = "BBIT"\` → SCP-তে আগেই আছে! একই ref @100 শেয়ার করে
• \`c = new String("BBIT")\` → \`new\` সর্বদা Heap-এ **নতুন** অবজেক্ট বানায় (ধরি ref = @200)
• \`d = c.intern()\` → SCP-এর ক্যানোনিকাল ref @100 ফেরত দেয়

Step 2 (Evaluate Comparisons):
• \`a == b\` → \`@100 == @100\` → ==true==
• \`a == c\` → \`@100 == @200\` → ==false==
• \`a.equals(c)\` → কনটেন্ট \`"BBIT"\` তুলনা → ==true==
• \`a == d\` → \`@100 == @100\` → ==true==

Answer: ==true, false, true, true==`,
        shortcut: 'Java-তে `==` তুলনা করে **reference address**, আর `.equals()` তুলনা করে **character content**! String তুলনায় কখনো `==` ব্যবহার করবে না।'
      },
      {
        title: 'Example 2.3: Java `try / catch / finally` Execution & HashMap Threshold',
        problem: 'Part (A): What does this Java method return?\n`static int test() { try { return 10; } catch (Exception e) { return 20; } finally { return 30; } }`\nPart (B): A Java `HashMap` is initialized with default capacity 16 and load factor 0.75. After inserting how many entries will it first resize, and what is the new capacity?',
        steps: `Part (A) — Trace \`try / catch / finally\`:
Step 1: \`try\` ব্লক \`10\` return করার প্রস্তুতি নেয়।
Step 2: রিটার্ন সম্পূর্ণ হওয়ার আগেই \`finally\` ব্লক **অবশ্যই** রান হয়!
Step 3: \`finally\`-এর \`return 30;\` পূর্বের \`10\`-কে override করে দেয় → returns ==30==।

Part (B) — HashMap Resize Calculation:
Formula: \`threshold = capacity × loadFactor\`
\`threshold = 16 × 0.75\` = ==12==
১২টি এন্ট্রি পর্যন্ত resize হয় না; **১৩তম এন্ট্রি** insert করার সময় capacity দ্বিগুণ হয়ে \`16 × 2\` = ==32== হয়!

Answer: Part (A) = ==30==, Part (B) = Resize on 13th entry (threshold ==12==) → new capacity ==32==`,
        shortcut: '`finally` ব্লকে কখনো `return` রাখা উচিত নয় কারণ এটি `try`-এর return ও exception উভয়ই গিলে ফেলে!'
      },
      {
        title: 'Example 2.4: Python 3 Mutable Default Argument & Slicing Trap',
        problem: 'Trace the output of:\n`def add(val, lst=[]): lst.append(val); return lst`\n`print(add(1)); print(add(2, [])); print(add(3))`\nAnd evaluate `s = "ALGORITHM"; print(s[1:7:2], s[::-2])`.',
        steps: `Step 1 (Mutable Default Argument Trap):
Python-এ ডিফল্ট প্যারামিটার \`lst=[]\` ফাংশন **সংজ্ঞায়িত হওয়ার সময় একবারই** তৈরি হয়!
• \`add(1)\` → ডিফল্ট list-এ \`1\` যোগ হয় → ==\`[1]\`==
• \`add(2, [])\` → **নতুন** \`[]\` পাঠানো হয়েছে (ডিফল্ট স্পর্শ হয়নি!) → ==\`[2]\`==
• \`add(3)\` → সেই পুরনো ডিফল্ট list \`[1]\`-এ \`3\` যোগ হয় → ==\`[1, 3]\`==

Step 2 (String Slicing \`s = "ALGORITHM"\`):
Indices: \`0:A, 1:L, 2:G, 3:O, 4:R, 5:I, 6:T, 7:H, 8:M\`
• \`s[1:7:2]\` → indices 1, 3, 5 → ==\`"LOI"\`==
• \`s[::-2]\` → উল্টো দিক থেকে প্রতি ২য় অক্ষর (8, 6, 4, 2, 0) → ==\`"MTRGA"\`==

Answer: List outputs = ==\`[1]\`, \`[2]\`, \`[1, 3]\`==; Slices = ==\`"LOI"\`, \`"MTRGA"\`==`,
        shortcut: 'Python-এ mutable default এড়াতে সর্বদা লিখবে: `def add(val, lst=None): if lst is None: lst = []`!'
      },
      {
        title: 'Example 2.5: C++ Diamond Problem Memory Layout & Constructor Call Order',
        problem: 'In a diamond hierarchy `class A`, `class B : virtual public A`, `class C : virtual public A`, `class D : public B, public C`, how many copies of `A` exist inside an object of `D`, and in what exact order are constructors and destructors called when `D obj;` is created and destroyed?',
        diagram: 'fig-it-oop-pillars',
        steps: `Given Data:
Virtual inheritance diamond: \`B\` ও \`C\` উভয়ই \`virtual public A\`

Step 1 (Copies of Base \`A\`):
\`virtual\` inheritance না থাকলে \`D\`-এর ভেতর \`A\`-এর ২টি কপি (অ্যাম্বিগুইটি এরর)। কিন্তু \`virtual\` থাকায় \`D\`-এর ভেতর \`A\`-এর ঠিক ==1টি শেয়ার্ড কপি== থাকে!

Step 2 (Constructor Call Order):
C++-এ **virtual base class সবার আগে** (most-derived class \`D\` কর্তৃক) নির্মিত হয়, তারপর বাম থেকে ডানে non-virtual bases, শেষে derived:
Constructor order: ==\`A() → B() → C() → D()\`==

Step 3 (Destructor Call Order — ঠিক বিপরীত!):
Destructor order: ==\`~D() → ~C() → ~B() → ~A()\`==

Answer: Copies of \`A\` = ==1== | Ctor: ==\`A→B→C→D\`== | Dtor: ==\`D→C→B→A\`==`,
        shortcut: 'Constructor সবসময় **Base → Derived** এবং Destructor ঠিক উল্টো **Derived → Base**!'
      }
    ],
    setterTraps: [
      'Return-Type Overloading Trap: কেবল return type ভিন্ন হলে (যেমন int f(int) বনাম double f(int)) সেটি Method Overloading নয় — সরাসরি Compile-Time Error!',
      'C++ Virtual Destructor Trap: Base* p = new Derived(); delete p; করলে বেস ক্লাসে virtual ~Base() না থাকলে Derived ডিস্ট্রাক্টর কল হয় না → Memory Leak ও Undefined Behavior!',
      'Java String == Trap: দুটি String-এর কনটেন্ট এক হলেও একটি new String() দিয়ে তৈরি হলে == false দেয়; সর্বদা .equals() ব্যবহার করবে।',
      'Java HashMap Null Trap: HashMap ১টি null key ও বহু null value নেয়, কিন্তু Hashtable ও ConcurrentHashMap কোনো null key বা value নেয় না (NullPointerException)!',
      'Python Mutable Default Trap: def f(a=[]): প্রতিটি কলে নতুন খালি list বানায় না, বরং একই list শেয়ার করে! সমাধানে a=None।',
      'Python GIL Threading Trap: CPython-এ মাল্টি-থ্রেডিং CPU-bound কাজ দ্রুত করে না (GIL এক সময়ে ১টি থ্রেডই চালায়) — CPU-bound কাজে multiprocessing ব্যবহার করতে হয়!'
    ],
    uncommonFramework: 'যেকোনো আনকমন OOP / C++ / Java / Python প্রশ্ন সমাধানের ৪-ধাপ কৌশল: (১) Language Model শনাক্ত করো — C++ (manual heap, vptr/vtable, virtual inheritance), Java (JVM, pass-by-value ref, SCP, GC), নাকি Python (everything is object, mutability, GIL); (২) Binding Time চেক করো — Compile-time (overloading, non-virtual, static) বনাম Runtime (overriding, virtual); (৩) Copy/Equality নিয়ম যাচাই করো — shallow vs deep copy, == বনাম .equals()/is; (৪) Lifecycle ক্রম নিশ্চিত করো — ctor (Base→Der), dtor (Der→Base), try→finally ও default arg persistence।',
    mcqs: [
      {
        q: 'Which OOP feature enables a subclass pointer/reference to invoke the overridden method of the actual runtime object?',
        options: ['Encapsulation', 'Compile-time polymorphism', 'Run-time polymorphism (Dynamic binding)', 'Composition'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Method overriding-এ রানটাইমে আসল অবজেক্টের মেথড কল হওয়ার প্রক্রিয়াকে ==Run-time polymorphism (Dynamic binding)== বলে (C++-এ `vtable`/`vptr`)।'
      },
      {
        q: 'Which of the following is NOT valid method overloading in Java or C++?',
        options: [
          'Different number of parameters',
          'Different parameter data types',
          'Different order of parameter types',
          'Different return type only'
        ],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Return type মেথড সিগনেচারের অংশ নয়; তাই কেবল ==different return type only== দিয়ে Overloading করা যায় না (Compile Error)।'
      },
      {
        q: 'How does C++ resolve ambiguity in the Diamond Problem of multiple inheritance?',
        options: ['Using final keyword', 'Using virtual inheritance', 'Using static base class', 'Using friend function'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`class B : virtual public A` ও `class C : virtual public A` লিখলে ==virtual inheritance==-এর ফলে `D`-তে `A`-এর কেবল ১টি শেয়ার্ড কপি থাকে।'
      },
      {
        q: 'Which C++ function CANNOT be declared `virtual`?',
        options: ['Destructor', 'Member function', 'Constructor', 'Overridden function'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Constructor== তৈরি হওয়ার আগে `vptr` ইনিশিয়ালাইজ হয় না, তাই constructor কখনো `virtual` হতে পারে না (তবে destructor অবশ্যই `virtual` হওয়া উচিত)।'
      },
      {
        q: 'If a C++ class has a single virtual function, what hidden pointer is added to every object instance?',
        options: ['this pointer', 'vptr', 'NULL pointer', 'smart pointer'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'Virtual ফাংশনযুক্ত ক্লাসের প্রতিটি অবজেক্টে কম্পাইলার একটি গোপন ==`vptr`== যোগ করে যা ক্লাসের `vtable`-কে নির্দেশ করে।'
      },
      {
        q: 'What bug commonly occurs when using default Shallow Copy on a C++ class owning a raw heap pointer?',
        options: ['Infinite recursion', 'Stack overflow', 'Double free / dangling pointer aliasing', 'Syntax error'],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: 'Shallow copy-তে দুটি অবজেক্ট একই হিপ ব্লকে পয়েন্ট করে; একটি destroy হলে অন্যটি dangling হয় এবং দ্বিতীয়টি destroy হলে ==Double free== ঘটে।'
      },
      {
        q: 'Which statement about a Java Interface (Java 8+) is TRUE?',
        options: [
          'It can have constructors',
          'All variables are implicitly public static final',
          'A class can implement only one interface',
          'It cannot have default methods'
        ],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Java interface-এর সব ফিল্ড স্বয়ংক্রিয়ভাবে ==`public static final`== (ধ্রুবক) এবং এতে কোনো constructor থাকে না।'
      },
      {
        q: 'In Java, what is the output of `String a = "IT"; String b = new String("IT"); System.out.println((a == b) + " " + a.equals(b));`?',
        options: ['true true', 'false true', 'true false', 'false false'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`a` আছে String Pool-এ আর `b` আছে Heap-এ নতুন অবজেক্ট হিসেবে; তাই `a == b` হলো `false`, কিন্তু কনটেন্ট এক বলে `a.equals(b)` হলো `true` → ==`false true`==।'
      },
      {
        q: 'Which Java class is mutable and fastest for string concatenation in a single-threaded loop?',
        options: ['String', 'StringBuffer', 'StringBuilder', 'CharSequence'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '`StringBuilder` mutable ও non-synchronized হওয়ায় single-thread লুপে ==`StringBuilder`== সবচেয়ে দ্রুত (`O(n)`)।'
      },
      {
        q: 'Which of the following is a Checked Exception in Java?',
        options: ['NullPointerException', 'ArithmeticException', 'IOException', 'ArrayIndexOutOfBoundsException'],
        ans: 2,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: '==`IOException`== (এবং `SQLException`) হলো Checked Exception যা কম্পাইল-টাইমে হ্যান্ডল করা বাধ্যতামূলক; বাকিগুলো `RuntimeException` (Unchecked)।'
      },
      {
        q: 'What is the default initial capacity and load factor of a Java `HashMap`?',
        options: ['Capacity 10, Load 0.50', 'Capacity 16, Load 0.75', 'Capacity 32, Load 0.75', 'Capacity 16, Load 1.00'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Java `HashMap`-এর default ==capacity = 16, load factor = 0.75== (threshold = `16 × 0.75 = 12`)।'
      },
      {
        q: 'Since Java 8, when a `HashMap` bucket accumulates 8 or more colliding nodes (and table capacity ≥ 64), it converts from a LinkedList into a:',
        options: ['Binary Heap', 'AVL Tree', 'Red-Black Tree', 'B+ Tree'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Hash collision-এ worst-case `O(n)` থেকে **`O(log n)`**-এ নামাতে Java 8+ ==Red-Black Tree== ব্যবহার করে।'
      },
      {
        q: 'Which Java collection allows at most ONE null key and is NOT thread-safe?',
        options: ['Hashtable', 'ConcurrentHashMap', 'HashMap', 'TreeMap'],
        ans: 2,
        tag: 'DESCO IT',
        examTag: 'DESCO IT',
        exp: '==`HashMap`== non-synchronized ও ১টি `null` key নেয় (`Hashtable`, `ConcurrentHashMap` এবং `TreeMap` null key নেয় না)।'
      },
      {
        q: 'What is the exact meaning of the `final` keyword when applied to a Java class?',
        options: ['Its objects are immutable', 'It cannot be subclassed (inherited)', 'It cannot have constructors', 'It is abstract'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Java-তে `final class` (যেমন `String`) ==cannot be inherited / extended==।'
      },
      {
        q: 'Which of the following Python 3 built-in types is IMMUTABLE?',
        options: ['list', 'dict', 'set', 'tuple'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`list`, `dict`, `set` mutable; কিন্তু ==`tuple`== (এবং `str`, `frozenset`, `int`) হলো immutable।'
      },
      {
        q: 'What is the output of `"PROGRAM"[1:6:2]` in Python 3?',
        options: ['"POR"', '"RGA"', '"RGM"', '"OAM"'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'Indices: `0:P, 1:R, 2:O, 3:G, 4:R, 5:A, 6:M`। `start=1, stop=6 (excl), step=2` ⇒ indices 1, 3, 5 = ==`"RGA"`==।'
      },
      {
        q: 'In Python, what is the primary difference between `is` and `==`?',
        options: [
          'They are identical',
          '`is` checks identity (memory id), while `==` checks value equality',
          '`is` checks value equality, while `==` checks type only',
          '`is` works only on numbers'
        ],
        ans: 1,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: '`==` মান সমতা (`__eq__`) যাচাই করে, আর `is` যাচাই করে দুটি নাম একই অবজেক্ট (`id(a) == id(b)`) নির্দেশ করে কি না → ==`is` checks identity, `==` checks value equality==।'
      },
      {
        q: 'What keyword turns a normal Python function into a lazy generator that yields values one at a time in O(1) extra memory?',
        options: ['return', 'async', 'yield', 'lambda'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '==`yield`== স্টেটমেন্ট ফাংশনের অবস্থা সংরক্ষণ করে একবারে একটি মান ফেরত দেয় ও পরবর্তী কলে সেখান থেকেই চালিয়ে যায়।'
      },
      {
        q: 'Why does standard CPython `threading` fail to speed up CPU-bound multi-core computations?',
        options: [
          'Python has no thread library',
          'Because of the Global Interpreter Lock (GIL)',
          'Because lists are immutable',
          'Because recursion is capped at 100'
        ],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'CPython-এর ==GIL (Global Interpreter Lock)== এক মুহূর্তে কেবল ১টি থ্রেডকে Python bytecode চালাতে দেয়; CPU-bound কাজে `multiprocessing` ব্যবহার করতে হয়।'
      },
      {
        q: 'In Java, which contract must hold between `equals()` and `hashCode()`?',
        options: [
          'If a.hashCode() == b.hashCode(), then a.equals(b) must be true',
          'If a.equals(b) is true, then a.hashCode() == b.hashCode() must hold',
          'They must return random values',
          'hashCode() must always be negative'
        ],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'নিয়ম: দুটি অবজেক্ট ==`a.equals(b)` হলে তাদের `hashCode()` অবশ্যই সমান হতে হবে==; উল্টোটি (hash collision) সম্ভব!'
      }
    ],
    written: [
      {
        q: 'Explain the 4 pillars of OOP with concise real-world/banking examples. Compare Method Overloading vs Method Overriding, and explain how C++ implements dynamic polymorphism using `vtable` and `vptr`. Also resolve the Diamond Problem using `virtual` inheritance.',
        marks: 15,
        diagram: 'fig-it-oop-pillars',
        framework: '1. 4 pillars with banking account example | 2. Overloading vs Overriding table | 3. vtable/vptr + why virtual dtor matters | 4. Diamond problem & virtual inheritance.',
        modelAnswer: `Step 1 (OOP-র ৪টি স্তম্ভ — Banking উদাহরণসহ):
• **Encapsulation:** \`Account\` ক্লাসে \`balance\` কে \`private\` রেখে কেবল \`deposit()\`/\`withdraw()\` দিয়ে পরিবর্তন।
• **Inheritance:** \`SavingsAccount\` ও \`CurrentAccount\` উভয়ই \`Account\` থেকে উত্তরাধিকারসূত্রে বৈশিষ্ট্য পায় (IS-A)।
• **Polymorphism:** \`calculateInterest()\` প্রতিটি সাবক্লাসে ভিন্নভাবে কাজ করে।
• **Abstraction:** ATM ইন্টারফেস শুধু \`withdraw()\` দেখায়, ভেতরের SQL/network লুকিয়ে রাখে।

Step 2 (Overloading বনাম Overriding):
Overloading = Compile-time, একই ক্লাস, ভিন্ন parameter list (static binding)। Overriding = Run-time, subclass-এ একই signature (dynamic binding)।

Step 3 (C++ \`vtable\` ও \`vptr\`):
কম্পাইলার প্রতিটি virtual-ফাংশনযুক্ত ক্লাসের জন্য ১টি \`vtable\` (function pointers অ্যারে) এবং প্রতিটি অবজেক্টে ১টি লুকানো \`vptr\` রাখে। \`basePtr->fn()\` কলে রানটাইমে \`vptr → vtable[slot]\` দেখে আসল সাবক্লাসের মেথড ডিসপ্যাচ হয়।

Step 4 (Diamond Problem সমাধান):
\`class B : virtual public A {};\` এবং \`class C : virtual public A {};\` — ফলে \`class D : public B, public C\`-তে \`A\`-এর ঠিক ==1টি কপি== থাকে ও ambiguity দূর হয়।`
      },
      {
        q: 'Differentiate between Abstract Class and Interface in Java (including Java 8+ updates). Compare `String`, `StringBuilder`, and `StringBuffer`, and explain the String Constant Pool with a code snippet showing `==` vs `.equals()`.',
        marks: 15,
        framework: '1. Abstract Class vs Interface (fields, methods, constructors, multiple inheritance) | 2. String vs StringBuilder vs StringBuffer | 3. SCP diagram/code trace.',
        modelAnswer: `Step 1 (Abstract Class vs Interface):
• **Abstract Class:** single inheritance (\`extends\`), constructors আছে, যেকোনো field/modifier, abstract + concrete মেথড।
• **Interface (Java 8+):** multiple inheritance (\`implements\`), constructor নেই, সব field \`public static final\`, abstract + \`default\`/\`static\`/\`private\` helper মেথড।

Step 2 (\`String\` vs \`StringBuilder\` vs \`StringBuffer\`):
• \`String\`: Immutable, লুপে concatenation \`O(n²)\`, SCP ব্যবহার করে।
• \`StringBuilder\`: Mutable, non-synchronized, **দ্রুততম** (\`O(n)\` single-thread)।
• \`StringBuffer\`: Mutable, synchronized, **thread-safe**।

Step 3 (String Constant Pool উদাহরণ):
\`String s1 = "JAVA"; String s2 = "JAVA"; String s3 = new String("JAVA");\`
• \`s1 == s2\` → ==true== (একই SCP reference)
• \`s1 == s3\` → ==false== (\`s3\` Heap-এ নতুন অবজেক্ট)
• \`s1.equals(s3)\` → ==true== (একই character content)`
      },
      {
        q: 'Explain the internal working of Java `HashMap` (hashing, bucket index, collision handling before and after Java 8, load factor, and resizing). Compare `HashMap`, `Hashtable`, and `ConcurrentHashMap`.',
        marks: 10,
        framework: '1. hashCode() → index = hash & (cap-1) | 2. LL → RB-Tree (≥8, cap ≥64) | 3. Load factor 0.75 & doubling | 4. 3-way comparison.',
        modelAnswer: `Step 1 (HashMap অভ্যন্তরীণ ধাপসমূহ):
1. \`key.hashCode()\` নিয়ে supplemental mixing করা হয়।
2. Bucket index = \`hash & (capacity − 1)\` (capacity সর্বদা 2-এর ঘাত, default = 16)।
3. **Collision Handling:** Java 8-এর আগে Linked List (\`O(n)\` worst-case)। **Java 8+** এ bucket-এ ≥ 8 নোড এবং capacity ≥ 64 হলে **Red-Black Tree** (\`O(log n)\` worst-case)-এ রূপান্তরিত হয়।
4. **Resizing:** \`threshold = 16 × 0.75 = 12\` পেরোলে ১৩তম এন্ট্রিতে capacity দ্বিগুণ (32) হয়ে rehash হয়।

Step 2 (তুলনা):
• \`HashMap\`: Non-synchronized | 1 null key, many null values | দ্রুততম।
• \`Hashtable\`: Legacy synchronized (পুরো table lock) | null নিষিদ্ধ | ধীর।
• \`ConcurrentHashMap\`: Modern thread-safe (bucket CAS + node lock) | null নিষিদ্ধ | উচ্চ concurrency।`
      },
      {
        q: 'In Python 3, explain (a) Mutable vs Immutable types with the mutable default argument pitfall, (b) Generators (`yield`) vs List Comprehensions in terms of memory, (c) Decorators, and (d) the GIL (Global Interpreter Lock) and its impact on multithreading vs multiprocessing.',
        marks: 10,
        framework: '1. Mutability list + default arg fix | 2. yield O(1) vs list O(n) | 3. Decorator 3-line wrapper | 4. GIL impact on CPU vs I/O tasks.',
        modelAnswer: `Step 1 (Mutability ও Default Argument ফাঁদ):
Mutable: \`list, dict, set\`; Immutable: \`int, str, tuple, frozenset\`।
\`def f(x, a=[]):\` লিখলে সব কলে একই \`a\` শেয়ার হয়। ফিক্স: \`def f(x, a=None): if a is None: a = []\`।

Step 2 (Generator বনাম List Comprehension):
List comprehension \`[x*x for x in range(N)]\` সব উপাদান RAM-এ রাখে (\`O(N)\` মেমোরি)। Generator \`(x*x for x in range(N))\` বা \`yield\` একবারে ১টি মান উৎপন্ন করে (**\`O(1)\` মেমোরি**, lazy evaluation)।

Step 3 (Decorator):
একটি ফাংশনকে wrap করে তার কোড না বদলে লগিং/টাইমিং যোগ করে:
\`def log(fn): return lambda *a: (print("call"), fn(*a))[1]\`

Step 4 (GIL-এর প্রভাব):
CPython-এর **GIL** এক মুহূর্তে কেবল ১টি থ্রেডকে bytecode চালাতে দেয়। তাই **CPU-bound** কাজে \`threading\` গতি বাড়ায় না (**\`multiprocessing\`** লাগে), কিন্তু **I/O-bound** কাজে (DB, HTTP) I/O wait-এ GIL ছাড়ে বলে \`threading\`/\`asyncio\` কার্যকর।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: Asymptotic Notations, Loop Analysis, Recurrences, Master Theorem & Amortized Analysis
  // =========================================================================
  {
    id: 'it-dsa-ch3-asymptotic-recurrence',
    title: 'Chapter 3: Asymptotic Notations, Loop Analysis, Master Theorem & Amortized Analysis',
    textbook: 'CLRS (Introduction to Algorithms, Ch. 3–4, 17) • Horowitz & Sahni • BB AP, BUET CSE Govt IT & Combined Bank IT',
    basicsBn: 'একটি অ্যালগরিদম ইনপুট সাইজ `n` বাড়ার সাথে কত দ্রুত বা ধীর হয় এবং কতটুকু অতিরিক্ত মেমোরি নেয় — তা মেশিন-নিরপেক্ষভাবে প্রকাশ করার ভাষাই হলো **Asymptotic Complexity Analysis** (`O`, `Ω`, `Θ`, `o`, `ω`)। BB AP, BUET CSE এবং Combined Bank IT পরীক্ষায় প্রতি বছর লুপের সময় জটিলতা (Harmonic, Geometric, Triangular, Log-Log), রিকার্সিভ ফাংশনের Recursion Stack Depth, **Master Theorem** (তিনটি কেস + Extended Case 2 `log^k n` ও তার ব্যতিক্রম), এবং Dynamic Array Doubling-এর **Amortized Analysis** থেকে সরাসরি গাণিতিক প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Asymptotic Notations: O, Ω, Θ, o, ω & Growth Rate Hierarchy',
        body: 'বড় ইনপুট `n ≥ n_0`-এর জন্য অ্যালগরিদমের বৃদ্ধি হার (growth rate) তুলনা করতে ৫টি অ্যাসিমপ্টোটিক নোটেশন ব্যবহৃত হয়। মনে রাখবে: `O`, `Ω`, `Θ` হলো যথাক্রমে ≤, ≥, = এর অনুরূপ, আর `o` ও `ω` হলো কঠোর (strict) `<` ও `>`।',
        diagram: 'fig-it-big-o-curves',
        bullets: [
          'Big-O (`O` — Upper Bound): `f(n) = O(g(n))` যদি এমন ধ্রুবক `c > 0, n_0 ≥ 1` থাকে যাতে সব `n ≥ n_0`-এর জন্য **`0 ≤ f(n) ≤ c · g(n)`** হয়। অর্থাৎ `f` কখনো `g`-এর চেয়ে দ্রুত বাড়ে না।',
          'Big-Omega (`Ω` — Lower Bound): `f(n) = Ω(g(n))` যদি **`0 ≤ c · g(n) ≤ f(n)`** হয় (সব `n ≥ n_0`)। যেমন comparison sorting-এর lower bound হলো **`Ω(n log n)`**।',
          'Big-Theta (`Θ` — Tight Bound): `f(n) = Θ(g(n))` যদি এবং কেবল যদি `f(n) = O(g(n))` **এবং** `f(n) = Ω(g(n))` (`c_1 g(n) ≤ f(n) ≤ c_2 g(n)`) হয়।',
          'Little-o (`o`) ও Little-ω (`ω`): `f(n) = o(g(n))` মানে `lim(n→∞) f(n)/g(n) = 0` (strictly slower, যেমন `n = o(n²)`, কিন্তু `n ≠ o(n)`)। আর `f(n) = ω(g(n))` মানে `lim(n→∞) f(n)/g(n) = ∞` (strictly faster)।',
          'মূল প্রবৃদ্ধি ক্রম (Growth Hierarchy): **`1 < log log n < log n < √n < n < n log n < n² < n³ < 2^n < n! < n^n`**।',
          'লিমিট টেস্ট (ল’হপিটাল / Stirling): দুটি ফাংশনের তুলনা করতে `L = lim(n→∞) f(n)/g(n)` বের করো: `L = 0 ⇒ f = o(g)`, `0 < L < ∞ ⇒ f = Θ(g)`, `L = ∞ ⇒ f = ω(g)`। (`n! ≈ √(2πn)(n/e)^n` ⇒ `log(n!) = Θ(n log n)`!)'
        ]
      },
      {
        heading: 'Best, Average & Worst Case Analysis (Big-O Is NOT Always Worst Case!)',
        body: 'অনেক পরীক্ষার্থী ভুল করে ভাবে Big-O মানেই Worst Case এবং Big-Ω মানেই Best Case। আসলে Best/Average/Worst হলো **ইনপুট বিন্যাস (input case)**, আর `O`/`Ω`/`Θ` হলো **গাণিতিক বাউন্ড (mathematical bound)**!',
        bullets: [
          'Linear Search: Best = `Θ(1)` (প্রথম উপাদানই লক্ষ্য), Average = `Θ(n)`, Worst = `Θ(n)` (শেষ উপাদান বা অনুপস্থিত)।',
          'Binary Search (sorted array): Best = `Θ(1)` (মাঝের উপাদান), Average = `Θ(log n)`, Worst = `Θ(log n)`।',
          'Quick Sort: Best/Average = `Θ(n log n)`, কিন্তু **Worst Case = `Θ(n²)`** (আগেই সাজানো অ্যারেতে প্রথম/শেষ উপাদান pivot নিলে)।',
          'Insertion Sort: Best = **`Θ(n)`** (ইতিমধ্যেই সাজানো অ্যারে — প্রায়-সাজানো ডেটায় অসাধারণ!), Worst/Average = `Θ(n²)`।',
          'Merge Sort ও Heap Sort: Best = Average = Worst = **`Θ(n log n)`** (ইনপুট-নিরপেক্ষ নিশ্চিত পারফরম্যান্স)।',
          'সঠিক বিবৃতি: আমরা যেকোনো কেসের (যেমন Worst Case) জন্যও `Ω` বা `O` বলতে পারি — যেমন "Insertion sort-এর worst-case সময় হলো `O(n²)` এবং `Ω(n²)` অর্থাৎ `Θ(n²)`"।'
        ]
      },
      {
        heading: 'Loop & Nested-Loop Complexity Patterns (Harmonic, Geometric, Triangular & Log-Log)',
        body: 'পরীক্ষার কোড-ভিত্তিক টাইম কমপ্লেক্সিটি প্রশ্নে বেশিরভাগ লুপই কয়েকটি সুনির্দিষ্ট গাণিতিক ধারায় (series) নেমে আসে। প্রতিটি ধারা সরাসরি চিনে নিলে ১০ সেকেন্ডেই নির্ভুল উত্তর পাওয়া যায়।',
        bullets: [
          'Triangular Dependent Loop: `for(i=1; i<=n; i++) for(j=1; j<=i; j++)` → `1 + 2 + ... + n = n(n+1)/2` = **`Θ(n²)`**।',
          'Harmonic Series Loop: `for(i=1; i<=n; i++) for(j=1; j<=n; j+=i)` → `n(1 + 1/2 + 1/3 + ... + 1/n) ≈ n ln n` = **`Θ(n log n)`**! (অনেকে ভুল করে `O(n²)` লেখে — এটি বিখ্যাত Sieve/Divisor প্যাটার্ন!)',
          'Geometric Outer + Linear Inner: `for(i=1; i<=n; i*=2) for(j=1; j<=i; j++)` → `1 + 2 + 4 + ... + n = 2n − 1` = **`Θ(n)`**! (বাইরে `log n` আর ভেতরে `n` নয়, কারণ `j` শুধু `i` পর্যন্ত চলে!)',
          'Square-Root Termination Loop: `for(i=1; i*i<=n; i++)` → `i ≤ √n` = **`Θ(√n)`**। একইভাবে `for(i=1; s<=n; i++) s += i;` → `i(i+1)/2 ≈ n ⇒ i ≈ √(2n)` = **`Θ(√n)`**!',
          'Log-Log Loop (Repeated Squaring / Root): `for(i=2; i<=n; i=i*i)` → `2^(2^k) = n ⇒ k = log₂ log₂ n` = **`Θ(log log n)`**!',
          'Sequential vs Independent Nested Loops: পরপর দুটি আলাদা লুপ `O(n) + O(m) = O(n + m)` = `O(max(n, m))`; কিন্তু nested লুপ `O(n) × O(m) = O(n · m)`।'
        ]
      },
      {
        heading: 'Space Complexity & Recursion Call-Stack Depth',
        body: 'মোট Space Complexity = **Input Space** + **Auxiliary Space** (অ্যালগরিদম কর্তৃক ব্যবহৃত অতিরিক্ত মেমোরি — সাধারণত পরীক্ষায় Auxiliary Space জিজ্ঞাসা করা হয়)। রিকার্সিভ অ্যালগরিদমে প্রতিটি সক্রিয় কল Stack-এ একটি Activation Frame দখল করে।',
        bullets: [
          'Linear Recursion (Factorial): `fact(n) → fact(n−1) → ... → 0` — এক সময়ে সর্বোচ্চ `n + 1` ফ্রেম ⇒ Auxiliary Space = **`O(n)`**।',
          'Binary Tree Recursion (Fibonacci): `fib(n) = fib(n−1) + fib(n−2)` — Time = **`O(2^n)`**, কিন্তু কল স্ট্যাকের সর্বোচ্চ গভীরতা কেবল বাম শাখার সমান ⇒ Auxiliary Space = **`O(n)`** (`O(2^n)` নয়! — বিশাল ফাঁদ!)।',
          'Divide-and-Conquer (Binary Search / Quick Sort): রিকার্সিভ Binary Search: Space = **`O(log n)`** (ইটারেটিভ হলে **`O(1)`**)। Quick Sort: গড় Space = `O(log n)`, worst-case = `O(n)`।',
          'Merge Sort Space: অ্যারের ক্ষেত্রে অস্থায়ী merge বাফার `O(n)` + স্ট্যাক `O(log n)` = **`O(n)`** (Linked List-এ `O(1)` বাফার, শুধু `O(log n)` স্ট্যাক)।',
          'In-Place Algorithm: অতিরিক্ত **`O(1)`** (বা কখনো `O(log n)` স্ট্যাক) মেমোরিতে কাজ করে — যেমন Bubble, Insertion, Selection, Heap Sort।',
          'Tail Recursion Optimization (TCO): রিকার্সিভ কলটি ফাংশনের **সর্বশেষ** অপারেশন হলে (`return f(n-1, acc*n);`) কম্পাইলার লুপে রূপান্তর করে স্ট্যাক **`O(1)`**-এ নামিয়ে আনতে পারে।'
        ]
      },
      {
        heading: 'Recurrence Relations: Substitution, Recursion Tree & Master Theorem (All 3 Cases + Extended)',
        body: 'Divide-and-Conquer অ্যালগরিদমের সময় `T(n) = a T(n/b) + f(n)` (`a ≥ 1`, `b > 1`) সমীকরণ সমাধানের তিনটি প্রধান পদ্ধতি: **Substitution** (অনুমান + induction), **Recursion Tree** (স্তরভিত্তিক খরচ যোগ), এবং দ্রুততম **Master Theorem**।',
        bullets: [
          'Master Theorem শর্ত ও `n^c`: `T(n) = a T(n/b) + f(n)`, যেখানে `a ≥ 1, b > 1`, `f(n)` ধনাত্মক এবং critical exponent **`c = log_b(a)`**। `f(n)`-কে `n^c`-এর সাথে **polynomially** (অর্থাৎ `n^ε` ফ্যাক্টরে) তুলনা করো!',
          'Case 1 (Leaves Dominate): যদি `f(n) = O(n^(c − ε))` হয় (কোনো `ε > 0`-এর জন্য), তবে **`T(n) = Θ(n^c)`**। (যেমন `2T(n/2) + 1 ⇒ c=1 ⇒ Θ(n)`; `3T(n/2) + n ⇒ c=log₂3≈1.585 ⇒ Θ(n^(log₂3))`)।',
          'Case 2 (All Levels Equal — Extended Form): যদি `f(n) = Θ(n^c log^k n)` হয় (যেখানে `k ≥ 0`), তবে **`T(n) = Θ(n^c log^(k+1) n)`**! (যেমন Merge Sort: `2T(n/2) + n`, `c=1, k=0 ⇒ Θ(n log n)`; `2T(n/2) + n log n`, `c=1, k=1 ⇒ Θ(n log² n)`)।',
          'Case 3 (Root Dominates): যদি `f(n) = Ω(n^(c + ε))` হয় এবং **regularity condition** `a f(n/b) ≤ δ f(n)` (`δ < 1`) মেনে চলে, তবে **`T(n) = Θ(f(n))`**। (যেমন `4T(n/2) + n³ ⇒ c=2 < 3 ⇒ Θ(n³)`)।',
          'Master Theorem কখন খাটে না (Gap Cases): (১) `a` ধ্রুবক নয় (যেমন `2^n T(n/2) + n`), (২) `b ≤ 1` বা `T(n − 1)` আকারের বিয়োগ-ভিত্তিক রিকারেন্স, (৩) `f(n)` ঋণাত্মক/অ-পলিনোমিয়াল গ্যাপে (যেমন **`2T(n/2) + n / log n`** — Case 1 ও 2-এর ফাঁক! উত্তর: Recursion Tree-তে **`Θ(n log log n)`**)।',
          'Change of Variable ট্রিক: **`T(n) = T(√n) + 1`** সমাধানে `n = 2^m` (অর্থাৎ `m = log₂ n`) বসাও → `S(m) = S(m/2) + 1 = Θ(log m)` = **`Θ(log log n)`**!'
        ]
      },
      {
        heading: 'Amortized Analysis: Aggregate, Accounting & Potential Methods',
        body: 'Worst-case বিশ্লেষণ কখনো কখনো অতিরঞ্জিত হতে পারে (যেমন ডাইনামিক অ্যারেতে মাঝেমধ্যে resize হয় `O(n)` খরচে, কিন্তু বাকি সব `push_back` মাত্র `O(1)`)। **Amortized Analysis** `m` টি ধারাবাহিক অপারেশনের **গড় worst-case খরচ** (প্রোবাবিলিটি ছাড়াই!) নির্ণয় করে।',
        bullets: [
          'Aggregate Method: `n` টি অপারেশনের **মোট** worst-case খরচ `T(n)` নির্ণয় করে `n` দিয়ে ভাগ করো: **Amortized Cost = `T(n) / n`**।',
          'Accounting (Banker’s) Method: প্রতিটি সস্তা অপারেশনে প্রকৃত খরচের চেয়ে সামান্য বেশি চার্জ করে **Credit** জমা রাখা হয়, যা পরবর্তীতে ব্যয়বহুল অপারেশন (যেমন resize/copy) পরিশোধ করে। শর্ত: মোট ক্রেডিট সর্বদা **≥ 0**!',
          'Potential (Physicist’s) Method: ডেটা স্ট্রাকচারের ওপর একটি Potential Function `Φ(D_i)` (যেখানে `Φ(D_0) = 0, Φ(D_i) ≥ 0`) সংজ্ঞায়িত করে `ĉ_i = c_i + Φ(D_i) − Φ(D_(i−1))` হিসাব করা হয়।',
          'Dynamic Array Doubling (e.g., C++ `vector` / Python `list`): capacity `1 → 2 → 4 → ... → 2^k` দ্বিগুণ হলে `n` টি append-এর মোট কপি খরচ `1 + 2 + 4 + ... < n`। মোট খরচ `< 2n` (বা `3n` Accounting-এ) ⇒ প্রতিটি append = **`O(1)` amortized**!',
          'কেন Fixed-Size (+k) বৃদ্ধি খারাপ?: প্রতিবার মাত্র ধ্রুবক `k` স্লট বাড়ালে `n` টি insert-এর মোট কপি খরচ `k + 2k + ... + n = Θ(n²/k)` ⇒ amortized **`Θ(n)`** (খুবই ধীর!)।',
          'অন্যান্য ক্লাসিক উদাহরণ: (১) **Multipop Stack** (`n` ops → `O(1)` amortized), (২) **Binary Counter Increment** (`k`-bit কাউন্টারে `n` বার increment করলে মোট বিট-ফ্লিপ `< 2n` → **`O(1)` amortized**!), (৩) **Two-Stack Queue** (প্রতিটি উপাদান সর্বোচ্চ ২ বার push ও ২ বার pop → `O(1)` amortized)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Asymptotic Notations Formal Definition & Analogy',
        headers: ['Notation', 'Bound Type', 'Formal Condition (∀ n ≥ n₀)', 'Limit Ratio L = lim f/g', 'Comparison Analogy', 'Classic Example'],
        rows: [
          ['O(g(n))', 'Asymptotic Upper', '0 ≤ f(n) ≤ c·g(n)', '0 ≤ L < ∞', 'f ≤ g', '3n + 5 = O(n²)'],
          ['Ω(g(n))', 'Asymptotic Lower', '0 ≤ c·g(n) ≤ f(n)', '0 < L ≤ ∞', 'f ≥ g', 'n² + n = Ω(n)'],
          ['Θ(g(n))', 'Tight (Both)', 'c₁·g(n) ≤ f(n) ≤ c₂·g(n)', '0 < L < ∞', 'f = g', '2n² + 3n = Θ(n²)'],
          ['o(g(n))', 'Strict Upper', '∀c>0, 0 ≤ f(n) < c·g(n)', 'L = 0', 'f < g', 'n = o(n²), n ≠ o(n)'],
          ['ω(g(n))', 'Strict Lower', '∀c>0, 0 ≤ c·g(n) < f(n)', 'L = ∞', 'f > g', 'n² = ω(n), n ≠ ω(n)'],
          ['log n vs n^ε', 'Log < Any Poly', 'lim (log n)/n^ε = 0 (ε>0)', 'L = 0', 'log n ≪ n^ε', 'log¹⁰⁰ n = o(n⁰·⁰¹)'],
          ['n^k vs c^n', 'Poly < Exponential', 'lim n^k / c^n = 0 (c>1)', 'L = 0', 'n^k ≪ c^n', 'n¹⁰⁰⁰ = o(1.01^n)'],
          ['2^n vs n!', 'Exp < Factorial', 'lim 2^n / n! = 0', 'L = 0', '2^n ≪ n!', 'log(n!) = Θ(n log n)']
        ]
      },
      {
        title: 'Table 3.2: High-Yield Loop Patterns & Recurrence Solutions Cheatsheet',
        headers: ['Loop / Recurrence Pattern', 'Underlying Sum / Method', 'Exact Time T(n)', 'Aux Space', 'Algorithm Example', 'Common Trap'],
        rows: [
          ['for(i=1; i≤n; i*=2)', 'Halving / Doubling', 'Θ(log n)', 'O(1)', 'Binary Search', 'Base of log is irrelevant in Θ'],
          ['for(i=2; i≤n; i=i*i)', '2^(2^k) = n', 'Θ(log log n)', 'O(1)', 'Interpolation/Exp search', 'Not O(log n)!'],
          ['for(i=1; i*i≤n; i++)', 'i ≤ √n', 'Θ(√n)', 'O(1)', 'Trial Primality Test', 'Same for sum s+=i ≤ n'],
          ['i:1..n, j:1..i', 'n(n+1)/2 (Triangular)', 'Θ(n²)', 'O(1)', 'Insertion/Bubble Sort', 'Half matrix still Θ(n²)'],
          ['i:1..n, j:1..n step i', 'n·Σ(1/i) (Harmonic)', 'Θ(n log n)', 'O(1)', 'Divisor Count / Sieve', 'Trap: NOT Θ(n²)!'],
          ['i:1..n (*=2), j:1..i', '1+2+4+...+n = 2n−1', 'Θ(n)', 'O(1)', 'Heapify / Doubling', 'Trap: NOT Θ(n log n)!'],
          ['T(n)=2T(n/2)+Θ(n)', 'Master Case 2 (k=0)', 'Θ(n log n)', 'O(n) / O(log n)', 'Merge Sort', 'k=0 adds one log n factor'],
          ['T(n)=3T(n/2)+Θ(n)', 'Master Case 1 (c=log₂3)', 'Θ(n^1.585)', 'O(log n)', 'Karatsuba Mult.', 'n^1.585 dominates n'],
          ['T(n)=2T(n/2)+n/log n', 'Recursion Tree (Gap!)', 'Θ(n log log n)', 'O(log n)', 'Master Gap Example', 'Master Theorem fails!'],
          ['T(n)=2T(n−1)+Θ(1)', 'Substitution (2^n−1)', 'Θ(2^n)', 'O(n)', 'Tower of Hanoi', 'Not O(n²)!']
        ]
      },
      {
        title: 'Table 3.3: Amortized Analysis — 3 Methods & Dynamic Data Structure Costs',
        headers: ['Method / Structure', 'Core Mechanism / Charge', 'Worst Single Op', 'Sequence Total (n ops)', 'Amortized Cost/Op', 'Exam Insight'],
        rows: [
          ['Aggregate Method', 'Total T(n) divided by n', 'Varies', 'Exact Σ c_i', 'T(n) / n', 'All ops get identical bound'],
          ['Accounting Method', 'Prepay credit ĉ_i ≥ c_i', 'Uses saved credit', 'Σ ĉ_i ≥ Σ c_i', 'Assigned ĉ_i', 'Credit must stay ≥ 0 always'],
          ['Potential Method', 'ĉ_i = c_i + Φ(D_i) − Φ(D_(i−1))', 'Drops Φ(D) sharply', 'Σ c_i + Φ_n − Φ_0', 'Telescoping ĉ_i', 'Requires Φ(D_i) ≥ Φ(D_0)'],
          ['Dynamic Array (×2)', 'Double cap when full', 'O(n) on resize', '< 3n total work', 'O(1)', 'Φ = 2·size − cap'],
          ['Dynamic Array (+k)', 'Add fixed k slots', 'O(n) every k ops', 'Θ(n² / k)', 'Θ(n)', 'Linear growth kills perf'],
          ['Multipop Stack', 'pop(min(k, top))', 'O(n) single multipop', '≤ 2n (push+pop)', 'O(1)', 'Each item popped ≤ 1 time'],
          ['Binary Counter (k-bit)', 'Flip trailing 1s to 0 + 1', 'O(k) when all 1s', '< 2n bit flips', 'O(1)', 'Bit i flips n/2^i times'],
          ['Two-Stack Queue', 'Lazy pour S1 → S2', 'O(n) on empty S2', '≤ 3n stack ops', 'O(1)', 'At most 1 transfer/item']
        ]
      }
    ],
    formulas: [
      {
        name: 'Master Theorem Critical Exponent & 3 Cases',
        eq: 'T(n) = a T([[n|b]]) + f(n),   c = log_b(a)   |   Case 1: Θ(n^c),  Case 2: Θ(n^c log^(k+1) n),  Case 3: Θ(f(n))',
        note: 'Requires a ≥ 1, b > 1, polynomial ε-gap for Cases 1/3, and regularity a·f(n/b) ≤ δ·f(n) for Case 3.'
      },
      {
        name: 'Arithmetic (Triangular) Series Sum',
        eq: 'Σ(i=1..n) i = [[n(n + 1)|2]] = Θ(n²)',
        note: 'Arises in selection/insertion/bubble sort and triangular nested loops.'
      },
      {
        name: 'Harmonic Series Asymptotic Sum',
        eq: 'H_n = Σ(i=1..n) [[1|i]] ≈ ln(n) + γ = Θ(log n)',
        note: 'Multiplying by outer n gives Θ(n log n) for divisor-stepping loops (j += i).'
      },
      {
        name: 'Geometric Series Sum (Doubling)',
        eq: 'Σ(i=0..k) r^i = [[r^(k+1) − 1|r − 1]]   |   Σ(i=0..log₂ n) 2^i = 2n − 1 = Θ(n)',
        note: 'Explains why dynamic array doubling costs < 2n copies and bottom-up heapify takes O(n).'
      },
      {
        name: 'Stirling’s Approximation (Log Factorial)',
        eq: 'log(n!) = Θ(n log n)   |   n! ≈ √(2πn) ([[n|e]])^n',
        note: 'Used to prove the Ω(n log n) comparison-based sorting lower bound.'
      },
      {
        name: 'Amortized Cost — Aggregate Method',
        eq: 'T_amortized = [[Σ(i=1..n) c_i|n]]',
        note: 'Deterministic average worst-case cost per operation over any valid sequence of length n.'
      },
      {
        name: 'Amortized Cost — Potential Method',
        eq: 'ĉ_i = c_i + Φ(D_i) − Φ(D_(i−1))   ⇒   Σ ĉ_i = Σ c_i + Φ(D_n) − Φ(D_0)',
        note: 'Valid upper bound whenever Φ(D_n) ≥ Φ(D_0) (commonly Φ(D_0) = 0 and Φ(D_i) ≥ 0).'
      },
      {
        name: 'Dynamic Array Doubling Potential',
        eq: 'Φ(D_i) = 2 · size_i − capacity_i',
        note: 'Equals 0 right after doubling and reaches size_i right before the next resize, paying for copying all items.'
      },
      {
        name: 'Fibonacci Recursive Time vs Space',
        eq: 'T(n) = T(n−1) + T(n−2) + O(1) = Θ(φ^n) ≈ O(1.618^n),   Space = O(n)',
        note: 'φ = (1 + √5)/2 ≈ 1.618; tight exponential bound is Θ(φ^n), which is O(2^n).'
      },
      {
        name: 'Nested Binary Counter Total Bit Flips',
        eq: 'Flips(n) = Σ(j=0..⌊log₂ n⌋) ⌊[[n|2^j]]⌋ < 2n = O(n)',
        note: 'Proves amortized O(1) increment cost per operation on a k-bit binary counter.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 3.1: Master Theorem — All 3 Cases + Extended Case 2',
        problem: 'Solve the following recurrences using the Master Theorem:\n(a) `T(n) = 4T(n/2) + n`, (b) `T(n) = 2T(n/2) + n log n`, (c) `T(n) = 4T(n/2) + n³`, and (d) `T(n) = 7T(n/2) + n²` (Strassen’s matrix multiplication).',
        diagram: 'fig-it-big-o-curves',
        steps: `Formula: \`T(n) = a T([[n|b]]) + f(n)\`, \`c = log_b(a)\`

Step 1 — (a) \`T(n) = 4T([[n|2]]) + n\`:
\`a = 4, b = 2 ⇒ c = log₂(4) = 2\`, \`n^c = n²\`
\`f(n) = n = O(n^(2 − 1))\` (ε = 1 > 0) → **Case 1**!
Result: ==\`Θ(n²)\`==

Step 2 — (b) \`T(n) = 2T([[n|2]]) + n log n\`:
\`a = 2, b = 2 ⇒ c = log₂(2) = 1\`, \`n^c = n\`
\`f(n) = n log¹ n = Θ(n^1 log^k n)\` with \`k = 1\` → **Extended Case 2**!
Result: \`Θ(n¹ log^(1+1) n)\` = ==\`Θ(n log² n)\`==

Step 3 — (c) \`T(n) = 4T([[n|2]]) + n³\`:
\`a = 4, b = 2 ⇒ c = 2\`, \`f(n) = n³ = Ω(n^(2 + 1))\` (ε = 1 > 0)
Regularity check: \`4 · ([[n|2]])³ = [[4n³|8]] = [[1|2]] n³ ≤ δ n³\` (\`δ = 1/2 < 1\` ✓) → **Case 3**!
Result: ==\`Θ(n³)\`==

Step 4 — (d) \`T(n) = 7T([[n|2]]) + n²\`:
\`a = 7, b = 2 ⇒ c = log₂(7) ≈ 2.807\`
\`f(n) = n² = O(n^(2.807 − 0.807))\` → **Case 1**!
Result: ==\`Θ(n^(log₂ 7)) ≈ Θ(n^2.81)\`==

Answer: (a) ==Θ(n²)==, (b) ==Θ(n log² n)==, (c) ==Θ(n³)==, (d) ==Θ(n^(log₂ 7))==`,
        shortcut: '`f(n)` আর `n^(log_b a)`-এর মধ্যে **যে বড়** সে-ই জিতবে! সমান হলে (অথবা `log^k n` গুণ থাকলে) শুধু একটি অতিরিক্ত `log n` গুণ করো!'
      },
      {
        title: 'Example 3.2: Master Theorem Gap Case & Change-of-Variable Recurrence',
        problem: 'Solve: (a) `T(n) = 2T(n/2) + n / log n` (Master Theorem gap case) and (b) `T(n) = T(√n) + 1`.',
        steps: `Part (a) — \`T(n) = 2T([[n|2]]) + [[n|log n]]\`:
Step 1: \`a = 2, b = 2 ⇒ n^(log₂ 2) = n\`। কিন্তু \`[[n|log n]]\` কোনো \`n^ε\` ফ্যাক্টরে \`n\`-এর চেয়ে ছোট নয় — তাই **Master Theorem খাটে না!**
Step 2 (Recursion Tree): Depth \`h = log₂ n\`।
• Level 0: \`[[n|log n]]\`
• Level 1: \`2 × [[n/2|log(n/2)]] = [[n|log n − 1]]\`
• Level \`i\`: \`[[n|log n − i]]\` (জন্য \`i = 0, 1, ..., log n − 1\`)
Step 3 (Sum all levels):
\`T(n) = n · Σ(j=1..log₂ n) [[1|j]] = n · H_(log n)\` = ==\`Θ(n log log n)\`==

Part (b) — \`T(n) = T(√n) + 1\`:
Step 1: ধরি \`n = 2^m\` (অর্থাৎ \`m = log₂ n\`), এবং \`S(m) = T(2^m)\`।
Step 2: \`√n = 2^(m/2)\` ⇒ \`S(m) = S([[m|2]]) + 1\`।
Step 3: Master Case 2 (\`a=1, b=2, c=0, k=0\`): \`S(m) = Θ(log m)\`।
Step 4: \`m = log₂ n\` বসিয়ে: \`T(n)\` = ==\`Θ(log log n)\`==

Answer: (a) ==Θ(n log log n)==, (b) ==Θ(log log n)==`,
        shortcut: 'ভগ্নাংশ `n / log n` দেখলেই `n · H_(log n) = Θ(n log log n)`! আর `√n` রিকারেন্স দেখলেই `n = 2^m` প্রতিস্থাপন করবে!'
      },
      {
        title: 'Example 3.3: Tricky Nested Loops — Harmonic vs Geometric Series',
        problem: 'Find the tight `Θ` time complexity of these three loops:\n(A) `for (i = 1; i <= n; i++) for (j = 1; j <= n; j += i) count++;`\n(B) `for (i = 1; i <= n; i *= 2) for (j = 1; j <= i; j++) count++;`\n(C) `for (i = 2; i <= n; i = i * i) count++;`',
        steps: `Step 1 — Loop (A) (Harmonic Series):
\`i = 1\`: \`n\` বার; \`i = 2\`: \`⌊n/2⌋\` বার; ...; \`i = n\`: \`1\` বার।
Total = \`n (1 + [[1|2]] + [[1|3]] + ... + [[1|n]]) = n · H_n ≈ n ln n\`
Result (A): ==\`Θ(n log n)\`==

Step 2 — Loop (B) (Geometric Series):
\`i = 1, 2, 4, 8, ..., 2^k\` (যেখানে \`2^k ≤ n\`)।
প্রতিটি \`i\`-তে ভেতরের লুপ চলে ঠিক \`i\` বার।
Total = \`1 + 2 + 4 + ... + n = 2n − 1\`
Result (B): ==\`Θ(n)\`==

Step 3 — Loop (C) (Repeated Squaring):
\`i\`-এর মানসমূহ: \`2^1, 2^2, 2^4, 2^8, ..., 2^(2^k)\`।
লুপ থামে যখন \`2^(2^k) > n ⇒ 2^k > log₂ n ⇒ k > log₂(log₂ n)\`।
Result (C): ==\`Θ(log log n)\`==

Answer: (A) ==Θ(n log n)==, (B) ==Θ(n)==, (C) ==Θ(log log n)==`,
        shortcut: 'ভেতরের লুপের ইনক্রিমেন্ট `j += i` → Harmonic (`n log n`); বাইরে `i *= 2` ও ভেতরে `j <= i` → Geometric (`n`); বাইরে `i = i * i` → `log log n`!'
      },
      {
        title: 'Example 3.4: Comparing Function Growth Rates & Tight Bounds',
        problem: 'Arrange these functions in strictly increasing order of asymptotic growth rate for large `n`:\n`f_1 = n^(log₂ n)`, `f_2 = n²`, `f_3 = 2^(log₂ n)`, `f_4 = (3/2)^n`, `f_5 = n!`, `f_6 = √n`, `f_7 = n log n`.',
        steps: `Step 1 (Simplify Hidden Forms):
• \`f_3 = 2^(log₂ n) = n\` (লগারিদমের মৌলিক সূত্র!)
• \`f_6 = √n = n^0.5\`

Step 2 (Compare Polynomials vs Quasi-Polynomial):
\`n^0.5 < n < n log n < n² < n^(log₂ n)\`
(কারণ \`log₂ n → ∞\` হওয়ায় \`n^(log₂ n)\` যেকোনো ধ্রুবক ঘাত \`n^k\`-কে অতিক্রম করে!)

Step 3 (Compare Exponential & Factorial):
\`n^(log₂ n) = 2^((log₂ n)²) < 2^(n · log₂(3/2)) = ([[3|2]])^n < n!\`
(কারণ বড় \`n\`-এ \`(log₂ n)² ≪ c·n\` এবং \`c^n ≪ n!\`)

Final Order:
==\`√n < 2^(log₂ n) (= n) < n log n < n² < n^(log₂ n) < (3/2)^n < n!\`==

Answer: ==\`f_6 < f_3 < f_7 < f_2 < f_1 < f_4 < f_5\`==`,
        shortcut: 'দুটো বিখ্যাত কৌশল: উভয় পাশে **`log`** নাও এবং **`2^(log₂ n) = n`** মনে রাখো!'
      },
      {
        title: 'Example 3.5: Amortized Analysis of Dynamic Array Doubling (Aggregate + Accounting)',
        problem: 'A dynamic array starts with capacity 1 and doubles its capacity whenever it is full. Compute the exact total number of element writes (inserts + copies) for `n = 9` consecutive `append()` operations, and prove the general amortized cost per `append()` is `O(1)`.',
        steps: `Step 1 (Exact Trace for \`n = 9\` appends):
• Append #1 (cap 1): 1 insert, 0 copy (total 1)
• Append #2 (full → cap 2): copy 1 + insert 1 = 2 (total 3)
• Append #3 (full → cap 4): copy 2 + insert 1 = 3 (total 6)
• Append #4 (cap 4): 1 insert (total 7)
• Append #5 (full → cap 8): copy 4 + insert 1 = 5 (total 12)
• Append #6, 7, 8 (cap 8): 3 inserts (total 15)
• Append #9 (full → cap 16): copy 8 + insert 1 = 9 (total ==24==)

Step 2 (General Aggregate Formula for \`n\` appends):
মোট insert খরচ = \`n\`
মোট copy খরচ = \`1 + 2 + 4 + ... + 2^⌊log₂(n−1)⌋ < 2n\` (জ্যামিতিক ধারা!)
মোট খরচ \`T(n) < n + 2n = 3n\` ⇒
\`T_amortized = [[T(n)|n]] < [[3n|n]]\` = ==\`3 = O(1)\`==!

Step 3 (Accounting Verification):
প্রতিটি append-এ **3 credits** চার্জ করো: 1 নিজের insert, 1 নিজের ভবিষ্যৎ copy, এবং 1 পূর্ববর্তী অর্ধেক ব্লকের একটি উপাদানের copy — তাই resize-এর সময় সব কপি আগেই পরিশোধিত থাকে!

Answer: Exact writes for \`n = 9\` = ==24== | Amortized cost = ==\`O(1)\`== (≤ 3 writes/op)`,
        shortcut: 'ডাবলিং অ্যারেতে `n` অপারেশনের কপি খরচ কখনোই `2n` ছাড়ায় না: `1 + 2 + 4 + ... + 8 = 15 < 18`, আর `9 + 15 = 24 ≤ 3 × 9 = 27`!'
      }
    ],
    setterTraps: [
      'Big-O vs Worst-Case Trap: Big-O মানেই Worst Case নয়! O হলো গাণিতিক upper bound (যেমন Insertion Sort-এর best case-ও O(n) এবং O(n²) উভয়ই সত্য)।',
      'Recursive Fibonacci Space Trap: fib(n) = fib(n−1) + fib(n−2)-এর Time O(2^n) কিন্তু Auxiliary Stack Space মাত্র O(n) — এক সময়ে একটিই root-to-leaf পথ স্ট্যাকে থাকে!',
      'Harmonic Loop Trap: for(i=1; i<=n; i++) for(j=1; j<=n; j+=i) দেখে অনেকে O(n²) লেখে; সঠিক উত্তর Θ(n log n)!',
      'Master Theorem Blind Trap: T(n) = 2T(n/2) + n/log n-এ Master Theorem খাটে না (polynomial ε gap নেই); সঠিক উত্তর Θ(n log log n)!',
      'Logarithm Base Trap: Big-O/Θ নোটেশনে log₂ n ও log₁₀ n ও ln n একই (ধ্রুবক গুণিতক ভিন্ন) — কিন্তু সূচকে 2^(log₂ n) = n আর 2^(log₃ n) = n^(log₃ 2) ভিন্ন!',
      'Dynamic Array +k Trap: capacity প্রতিবার fixed +10 করে বাড়ালে amortized cost O(1) থাকে না, বরং Θ(n) হয়ে যায়!'
    ],
    uncommonFramework: 'যেকোনো আনকমন Complexity & Recurrence সমস্যার ৪-ধাপ পদ্ধতি: (১) লুপ হলে প্রতিটি ভ্যারিয়েবল প্রতি ইটারেশনে কীভাবে বদলায় (linear +1, step +i, multiply *2, square i*i) লিখে যোগফলটিকে Arithmetic/Harmonic/Geometric ধারায় নামাও; (২) রিকারেন্স হলে প্রথমে Master Theorem (c = log_b a) টেস্ট করো — gap বা বিয়োগ-ভিত্তিক হলে Recursion Tree বা n = 2^m substitution ব্যবহার করো; (৩) Space Complexity-তে শুধু max call-stack depth + extra heap buffer যোগ করো; (৪) ধারাবাহিক অপারেশন ও occasional expensive resize দেখলেই Amortized Aggregate বা Potential পদ্ধতি প্রয়োগ করো।',
    mcqs: [
      {
        q: 'Which notation represents an asymptotically tight bound (both upper and lower)?',
        options: ['Big-O (O)', 'Big-Omega (Ω)', 'Big-Theta (Θ)', 'Little-o (o)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`f(n) = Θ(g(n))` মানে `c₁ g(n) ≤ f(n) ≤ c₂ g(n)` অর্থাৎ ==Big-Theta (Θ)== একই সাথে upper ও lower উভয় বাউন্ড দেয়।'
      },
      {
        q: 'Which function grows FASTEST asymptotically as n → ∞?',
        options: ['n^(log₂ n)', 'n^10', '2^(√n)', 'n log² n'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'সবগুলোর `log₂` নাও: `n^10 → 10 log n`, `n^(log n) → (log n)²`, `2^(√n) → √n`! বড় `n`-এ `√n` যেকোনো `(log n)^k`-কে ছাড়িয়ে যায় → ==`2^(√n)`==।'
      },
      {
        q: 'What is the value of `2^(log₂ n)` simplified asymptotically?',
        options: ['Θ(log n)', 'Θ(n)', 'Θ(n log n)', 'Θ(n²)'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'লগারিদমের মৌলিক অভেদ: `a^(log_a x) = x`, তাই `2^(log₂ n) = n` = ==`Θ(n)`==।'
      },
      {
        q: 'What is the time complexity of `for (i = 1; i <= n; i++) for (j = 1; j <= n; j += i) s++;`?',
        options: ['Θ(n)', 'Θ(n log n)', 'Θ(n√n)', 'Θ(n²)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Harmonic series: `n(1 + 1/2 + 1/3 + ... + 1/n) ≈ n ln n` = ==`Θ(n log n)`==।'
      },
      {
        q: 'What is the time complexity of `for (i = 1; i <= n; i *= 2) for (j = 1; j <= i; j++) s++;`?',
        options: ['Θ(n)', 'Θ(n log n)', 'Θ(log² n)', 'Θ(n²)'],
        ans: 0,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'Geometric series: `1 + 2 + 4 + ... + n = 2n − 1` = ==`Θ(n)`==।'
      },
      {
        q: 'What is the time complexity of `for (i = 2; i <= n; i = i * i) s++;`?',
        options: ['Θ(√n)', 'Θ(log n)', 'Θ(log log n)', 'Θ(1)'],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: '`k` ইটারেশন পরে `i = 2^(2^k)` হয়; `2^(2^k) = n ⇒ k = log₂(log₂ n)` = ==`Θ(log log n)`==।'
      },
      {
        q: 'What is the time complexity of `int s = 0; for (int i = 1; s <= n; i++) s += i;`?',
        options: ['Θ(n)', 'Θ(√n)', 'Θ(log n)', 'Θ(n²)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`s = i(i+1)/2 > n ⇒ i² > 2n ⇒ i = Θ(√n)` → ==`Θ(√n)`==।'
      },
      {
        q: 'What is the auxiliary space complexity of the naive recursive Fibonacci function `fib(n) = fib(n-1) + fib(n-2)`?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(2^n)'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Time হলো `O(2^n)`, কিন্তু কল স্ট্যাকের সর্বোচ্চ গভীরতা কেবল `n` (এক সময়ে ১টি শাখাই সক্রিয়) ⇒ Auxiliary Space = ==`O(n)`==।'
      },
      {
        q: 'Using the Master Theorem, solve `T(n) = 2T(n/2) + n`:',
        options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(log n)'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`a=2, b=2 ⇒ c=log₂2=1`, `f(n)=Θ(n^1 log^0 n)` → Master Case 2 ⇒ `Θ(n¹ log¹ n)` = ==`Θ(n log n)`==।'
      },
      {
        q: 'Solve `T(n) = 2T(n/2) + n log n` using the Extended Master Theorem:',
        options: ['Θ(n log n)', 'Θ(n log² n)', 'Θ(n²)', 'Θ(n² log n)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`c=log₂2=1`, `f(n)=Θ(n^1 log^1 n)` (`k=1`) → Extended Case 2 ⇒ `Θ(n log^(1+1) n)` = ==`Θ(n log² n)`==।'
      },
      {
        q: 'Solve `T(n) = 3T(n/2) + n` (Karatsuba-style recurrence):',
        options: ['Θ(n)', 'Θ(n log n)', 'Θ(n^(log₂ 3))', 'Θ(n²)'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`c = log₂ 3 ≈ 1.585 > 1`, তাই `f(n) = n = O(n^(c−ε))` → Master Case 1 ⇒ ==`Θ(n^(log₂ 3))`==।'
      },
      {
        q: 'Solve `T(n) = 4T(n/2) + n³`:',
        options: ['Θ(n²)', 'Θ(n² log n)', 'Θ(n³)', 'Θ(n³ log n)'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '`c = log₂ 4 = 2 < 3` এবং regularity `4(n/2)³ = n³/2 ≤ (1/2)n³` → Master Case 3 ⇒ ==`Θ(n³)`==।'
      },
      {
        q: 'Solve `T(n) = 2T(n/2) + n / log n`:',
        options: ['Θ(n)', 'Θ(n log n)', 'Θ(n log log n)', 'Θ(log n)'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Master Theorem-এর gap case! Recursion tree-তে প্রতিটি স্তর যোগ করলে `n · H_(log n)` = ==`Θ(n log log n)`==।'
      },
      {
        q: 'Solve `T(n) = T(√n) + 1`:',
        options: ['Θ(√n)', 'Θ(log n)', 'Θ(log log n)', 'Θ(1)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`n = 2^m` বসালে `S(m) = S(m/2) + 1 = Θ(log m)` এবং `m = log n` ⇒ ==`Θ(log log n)`==।'
      },
      {
        q: 'Solve `T(n) = 2T(n − 1) + 1` with `T(1) = 1` (Tower of Hanoi):',
        options: ['Θ(n)', 'Θ(n²)', 'Θ(2^n)', 'Θ(n!)'],
        ans: 2,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: 'Exact সমাধান `T(n) = 2^n − 1` = ==`Θ(2^n)`==।'
      },
      {
        q: 'What is the amortized cost per append() to a dynamic array that doubles its capacity when full?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        ans: 0,
        tag: 'DESCO IT',
        examTag: 'DESCO IT',
        exp: '`n` টি append-এ মোট কাজ `n + (1+2+4+...) < 3n` ⇒ প্রতি অপারেশনে amortized খরচ ==`O(1)`==।'
      },
      {
        q: 'If a dynamic array grows by a FIXED constant (+10 slots) each time it fills up, what is the amortized cost per append over n inserts?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(√n)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'প্রতি ১০টি insert-এ পুরো অ্যারে কপি হয় ⇒ মোট কাজ `Θ(n²/10)` ⇒ প্রতি অপারেশন ==`O(n)`== (খুব ধীর)।'
      },
      {
        q: 'Which asymptotic bound gives the minimum possible comparisons for any comparison-based sorting algorithm on n elements?',
        options: ['Ω(n)', 'Ω(n log n)', 'Θ(n²)', 'Ω(log n)'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'ডিসিশন ট্রিতে `n!` পাতা থাকায় উচ্চতা ≥ `log₂(n!)` = ==`Ω(n log n)`==।'
      },
      {
        q: 'What is the best-case time complexity of Insertion Sort when the input array is already sorted?',
        options: ['Θ(1)', 'Θ(log n)', 'Θ(n)', 'Θ(n²)'],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: 'আগেই সাজানো অ্যারেতে ভেতরের `while` লুপ একবারও ঢোকে না, শুধু `n − 1` টি তুলনা হয় → ==`Θ(n)`==।'
      },
      {
        q: 'In the Potential Method of amortized analysis, what must hold for `Φ(D_n)` relative to `Φ(D_0)` so that total amortized cost upper-bounds actual cost?',
        options: ['Φ(D_n) < Φ(D_0)', 'Φ(D_n) ≥ Φ(D_0)', 'Φ(D_n) = 0 always', 'Φ(D_n) = n²'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '`Σ ĉ_i = Σ c_i + Φ(D_n) − Φ(D_0)`। তাই `Σ ĉ_i ≥ Σ c_i` নিশ্চিত করতে ==`Φ(D_n) ≥ Φ(D_0)`== হতে হবে।'
      }
    ],
    written: [
      {
        q: 'Define the five asymptotic notations (`O`, `Ω`, `Θ`, `o`, `ω`) mathematically. Prove that `3n² + 5n + 2 = Θ(n²)`, and explain with an example why "Big-O" does not necessarily mean "worst-case".',
        marks: 10,
        diagram: 'fig-it-big-o-curves',
        framework: '1. Formal definitions of all 5 notations | 2. Find explicit c₁, c₂, n₀ for 3n² + 5n + 2 | 3. Clarify input case vs bound notation.',
        modelAnswer: `Step 1 (৫টি নোটেশনের গাণিতিক সংজ্ঞা):
• \`O(g)\`: \`∃ c>0, n₀: 0 ≤ f(n) ≤ c·g(n)\` (Upper bound)
• \`Ω(g)\`: \`∃ c>0, n₀: 0 ≤ c·g(n) ≤ f(n)\` (Lower bound)
• \`Θ(g)\`: \`∃ c₁,c₂>0, n₀: c₁·g(n) ≤ f(n) ≤ c₂·g(n)\` (Tight bound)
• \`o(g)\`: \`lim f(n)/g(n) = 0\`; \`ω(g)\`: \`lim f(n)/g(n) = ∞\`।

Step 2 (প্রমাণ: \`3n² + 5n + 2 = Θ(n²)\`):
সব \`n ≥ 1\`-এর জন্য:
• Lower bound: \`3n² + 5n + 2 ≥ 3n²\` ⇒ \`c₁ = 3, n₀ = 1\`।
• Upper bound: \`3n² + 5n + 2 ≤ 3n² + 5n² + 2n² = 10n²\` ⇒ \`c₂ = 10, n₀ = 1\`।
∴ \`3n² ≤ 3n² + 5n + 2 ≤ 10n²\` ⇒ ==\`Θ(n²)\`== (প্রমাণিত)।

Step 3 (Big-O ≠ Worst Case):
Best/Average/Worst হলো **ইনপুটের অবস্থা**, আর \`O\`/\`Ω\`/\`Θ\` হলো **বাউন্ডের ধরন**। যেমন: "Quick Sort-এর best case-এ সময় \`O(n log n)\` এবং worst case-এ সময় \`Ω(n²)\`।" `
      },
      {
        q: 'State the Master Theorem (including Extended Case 2) and its regularity condition. Solve: (i) `T(n) = 8T(n/2) + n²`, (ii) `T(n) = 4T(n/2) + n² log n`, (iii) `T(n) = 2T(n/2) + n²`, and (iv) `T(n) = 2T(n/2) + n / log n` (use Recursion Tree where Master Theorem fails).',
        marks: 15,
        framework: '1. State all 3 cases + regularity | 2. Solve (i)–(iii) cleanly with c = log_b(a) | 3. Solve (iv) via Recursion Tree summing H_(log n).',
        modelAnswer: `Step 1 (Master Theorem):
\`T(n) = aT([[n|b]]) + f(n)\` (\`a ≥ 1, b > 1\`), \`c = log_b(a)\`:
• Case 1: \`f(n) = O(n^(c−ε)) ⇒ Θ(n^c)\`
• Case 2 (Ext): \`f(n) = Θ(n^c log^k n) (k ≥ 0) ⇒ Θ(n^c log^(k+1) n)\`
• Case 3: \`f(n) = Ω(n^(c+ε))\` ও \`a·f(n/b) ≤ δ·f(n) (δ<1) ⇒ Θ(f(n))\`।

Step 2 (সমাধানসমূহ):
• (i) \`8T(n/2) + n²\`: \`c = log₂8 = 3\`, \`n² = O(n^(3−1))\` → Case 1 → ==\`Θ(n³)\`==
• (ii) \`4T(n/2) + n² log n\`: \`c = log₂4 = 2\`, \`k = 1\` → Ext Case 2 → ==\`Θ(n² log² n)\`==
• (iii) \`2T(n/2) + n²\`: \`c = 1 < 2\`, \`2(n/2)² = n²/2 ≤ (1/2)n²\` → Case 3 → ==\`Θ(n²)\`==
• (iv) \`2T(n/2) + n/log n\`: Master Theorem-এর gap! Recursion Tree-তে \`log₂ n\` স্তরে স্তর-খরচ \`[[n|log n − i]]\` → যোগফল \`n · H_(log n)\` = ==\`Θ(n log log n)\`==।`
      },
      {
        q: 'Analyze the amortized time complexity of dynamic array doubling (`push_back`) using (a) the Aggregate Method, (b) the Accounting Method, and (c) the Potential Method. Contrast briefly with fixed-increment growth (`+k`).',
        marks: 15,
        framework: '1. Aggregate sum < 3n | 2. Accounting 3-credit invariant | 3. Potential Φ = 2·size − cap for normal & resize steps | 4. +k yields Θ(n).',
        modelAnswer: `Step 1 (Aggregate Method):
\`n\` টি append-এ নিজস্ব insert খরচ \`n\`, এবং resize copy খরচ \`1 + 2 + 4 + ... + 2^⌊log₂(n−1)⌋ < 2n\`।
মোট খরচ \`T(n) < 3n ⇒ T_amortized = [[T(n)|n]] < 3\` = ==\`O(1)\`==।

Step 2 (Accounting Method):
প্রতিটি append-এ **3 credits** চার্জ: 1 বর্তমান insert, 1 নিজের ভবিষ্যৎ copy, এবং 1 পূর্ববর্তী অর্ধেক ব্লকের একটি উপাদানের copy। Resize-এ \`n/2\` নতুন উপাদানের জমানো \`n\` credits সব \`n\` কপি পরিশোধ করে (balance সর্বদা ≥ 0)!

Step 3 (Potential Method):
ধরি \`Φ_i = 2·size_i − cap_i\` (\`Φ_0 = 0, Φ_i ≥ 0\`)।
• Resize না হলে: \`c_i = 1, ΔΦ = 2 ⇒ ĉ_i = 1 + 2 = 3\`।
• Resize হলে (\`size = cap = m → 2m\`): \`c_i = m + 1\`, \`Φ_i = 2(m+1) − 2m = 2\`, \`Φ_(i−1) = m\` ⇒ \`ĉ_i = (m+1) + (2 − m) = 3\` = ==\`O(1)\`==!

Step 4 (Fixed +k Growth):
মোট copy খরচ = \`k + 2k + ... + n = Θ(n²/k)\` ⇒ প্রতি অপারেশন ==\`Θ(n)\`== (অত্যন্ত অকার্যকর)।`
      },
      {
        q: 'Determine the tight `Θ` time complexity (with step-by-step derivation) and auxiliary space complexity for: (a) naive recursive `fib(n)`, (b) Sieve-like loop `for(i=1;i<=n;i++) for(j=1;j<=n;j+=i)`, (c) `for(i=n;i>=1;i/=2) for(j=1;j<=i;j++)`, and (d) `T(n) = 2T(√n) + log n`.',
        marks: 10,
        framework: '1. Show exact recurrence/sum for each | 2. Give both Time Θ and Aux Space O | 3. Solve (d) via n = 2^m substitution.',
        modelAnswer: `Step 1 — (a) Naive Recursive \`fib(n)\`:
\`T(n) = T(n−1) + T(n−2) + O(1)\` → Time = ==\`Θ(φ^n)\`== (\`φ ≈ 1.618\`, অর্থাৎ \`O(2^n)\`); Aux Space (max call-stack depth) = ==\`O(n)\`==।

Step 2 — (b) Harmonic Loop:
\`Σ(i=1..n) ⌊[[n|i]]⌋ ≈ n ln n\` → Time = ==\`Θ(n log n)\`==; Aux Space = ==\`O(1)\`==।

Step 3 — (c) Decreasing Geometric Loop:
\`n + [[n|2]] + [[n|4]] + ... + 1 < 2n\` → Time = ==\`Θ(n)\`==; Aux Space = ==\`O(1)\`==।

Step 4 — (d) \`T(n) = 2T(√n) + log n\`:
\`n = 2^m\` (\`m = log n\`) বসালে: \`S(m) = 2S([[m|2]]) + m\` (Merge Sort আকার!)।
Master Case 2: \`S(m) = Θ(m log m)\` ⇒ \`T(n)\` = ==\`Θ(log n · log log n)\`==; Aux Space (stack) = ==\`O(log log n)\`==।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Arrays, Address Calculation, Sparse Matrices, Strings (KMP / Rabin-Karp) & Linked Lists
  // =========================================================================
  {
    id: 'it-dsa-ch4-arrays-strings-linkedlist',
    title: 'Chapter 4: Array Addressing, Sparse Matrices, Sliding Window, KMP/Rabin-Karp & Linked Lists',
    textbook: 'Seymour Lipschutz (Schaum’s Data Structures) • CLRS (Ch. 10, 32) • BB AP, Combined Bank IT & BUET CSE Govt IT',
    basicsBn: 'লিনিয়ার ডেটা স্ট্রাকচারের ভিত্তি হলো **Array**, **String** এবং **Linked List**। BUET CSE ও BB AP লিখিত পরীক্ষায় ২D/৩D অ্যারের **Row-Major ও Column-Major Address Calculation**, Sparse Matrix-এর **CSR/Triplet** উপস্থাপনা, **`O(n)`** অ্যারে টেকনিক (Two-Pointer, Sliding Window, Prefix Sum, **Kadane’s Algorithm**), স্ট্রিং ম্যাচিংয়ে **KMP LPS Prefix Table (`O(n + m)`)** ও **Rabin-Karp Rolling Hash**, এবং Linked List-এ **Floyd’s Tortoise & Hare Cycle Detection**, Middle Node ও **3-Pointer In-Place Reversal** হলো প্রতি বছরের নিশ্চিত নম্বর তোলার টপিক!',
    sections: [
      {
        heading: '1D / 2D / 3D Array Row-Major & Column-Major Address Calculation',
        body: 'Array হলো মেমোরিতে পাশাপাশি (contiguous) সংরক্ষিত একই টাইপের উপাদানের সংগ্রহ, যেখানে সূচক দিয়ে সরাসরি **`O(1)` Random Access** পাওয়া যায়। 2D/3D অ্যারে RAM-এ রৈখিকভাবে দুইভাবে সাজানো হয়: **Row-Major** (C, C++, Java, Python) এবং **Column-Major** (Fortran, MATLAB, R)।',
        bullets: [
          '1D Array ঠিকানা: বেস অ্যাড্রেস `B`, প্রতিটি উপাদানের সাইজ `w` বাইট, লোয়ার বাউন্ড `L` হলে **`Addr(A[i]) = B + w × (i − L)`**।',
          '2D Array Dimensions: `A[L_1..U_1][L_2..U_2]`-এর সারি সংখ্যা **`R = U_1 − L_1 + 1`** এবং কলাম সংখ্যা **`C = U_2 − L_2 + 1`**।',
          'Row-Major Order (C/C++/Java/Python): সারি অনুযায়ী পাশাপাশি সংরক্ষিত (ডানদিকের ইনডেক্স দ্রুত বদলায়): **`Addr(A[i][j]) = B + w × [(i − L_1) × C + (j − L_2)]`**।',
          'Column-Major Order (Fortran/MATLAB): কলাম অনুযায়ী সংরক্ষিত (বামদিকের ইনডেক্স দ্রুত বদলায়): **`Addr(A[i][j]) = B + w × [(j − L_2) × R + (i − L_1)]`**।',
          '3D Array (0-based `A[D_1][D_2][D_3]`): Row-Major: **`B + w × (i·D_2·D_3 + j·D_3 + k)`**; Column-Major: **`B + w × (k·D_1·D_2 + j·D_1 + i)`**।',
          'Cache Locality টিপ: Row-Major ভাষায় (C/Java/Python) বাইরের লুপে সারি `i` ও ভেতরের লুপে কলাম `j` চালালে **Spatial Locality** সর্বোচ্চ থাকে — ফলে কলাম-ভিত্তিক ট্রাভার্সালের চেয়ে অনেক দ্রুত কাজ করে!'
        ]
      },
      {
        heading: 'Sparse Matrices (Triplet / COO & CSR) & Triangular Matrix Mapping',
        body: 'যে ম্যাট্রিক্সের অধিকাংশ উপাদানই **শূন্য (0)** তাকে **Sparse Matrix** বলে। পুরো `R × C` জায়গা নষ্ট না করে কেবল অ-শূন্য (**`nnz`**) উপাদানগুলো সংরক্ষণ করাই দক্ষ পদ্ধতি।',
        bullets: [
          'Triplet (COO — Coordinate Format): প্রতিটি অ-শূন্য উপাদানের জন্য ৩টি মান `(row, col, value)` সংরক্ষণ করা হয়। সাধারণত `(nnz + 1) × 3` অ্যারে লাগে (প্রথম সারিতে `R, C, nnz`)। এটি লাভজনক যখন `3 × (nnz + 1) < R × C`।',
          'CSR (Compressed Sparse Row): ৩টি 1D অ্যারে ব্যবহৃত হয় — **`values[nnz]`** (অ-শূন্য মান), **`col_idx[nnz]`** (কলাম সূচক), এবং **`row_ptr[R + 1]`** (প্রতিটি সারির শুরু অফসেট; `row_ptr[R] = nnz`)। মোট সাইজ = **`2·nnz + R + 1`**! সারি-ভিত্তিক matrix-vector গুণনে অত্যন্ত দ্রুত।',
          'Lower Triangular Matrix (`n × n`, `i ≥ j`): অ-শূন্য উপাদানের সংখ্যা **`n(n+1)/2`**। 1-based Row-Major 1D সূচক: `k = i(i−1)/2 + j`।',
          'Upper Triangular Matrix (`n × n`, `i ≤ j`): অ-শূন্য উপাদান **`n(n+1)/2`**। 1-based Column-Major সূচক: `k = j(j−1)/2 + i`।',
          'Diagonal & Tridiagonal Matrix: Diagonal-এ কেবল `n` উপাদান (`A[i]` যেখানে `i == j`)। Tridiagonal-এ সর্বোচ্চ **`3n − 2`** উপাদান (`|i − j| ≤ 1`)।',
          'কখন CSR COO-কে হারায়?: বড় কিন্তু কম-ঘনত্বের ম্যাট্রিক্সে `R ≪ nnz` হলে `row_ptr` মাত্র `R+1` সাইজ নেয় বলে COO-এর `3·nnz` থেকে প্রায় 33% কম মেমোরি লাগে!'
        ]
      },
      {
        heading: 'O(n) Array Techniques: Two-Pointer, Sliding Window, Prefix Sum & Kadane’s Algorithm',
        body: 'কোডিং টেস্ট ও লিখিত পরীক্ষায় `O(n²)` ব্রুট-ফোর্সকে **`O(n)`** সময় ও `O(1)` স্পেসে নামিয়ে আনার ৪টি সর্বশ্রেষ্ঠ কৌশল হলো Two-Pointer, Sliding Window, Prefix Sum এবং Kadane’s Algorithm।',
        bullets: [
          'Two-Pointer Pattern: সাজানো অ্যারেতে Pair Sum (`l = 0, r = n−1`), Palindrome চেক, ও In-place Duplicate অপসারণ (slow/fast) **`O(n)`** সময় ও `O(1)` অতিরিক্ত স্পেসে সম্পন্ন হয়।',
          'Fixed & Variable Sliding Window: **Fixed** (ক-দৈর্ঘ্যের সর্বোচ্চ সাবঅ্যারে যোগফল): ডানে যোগ, বামে বিয়োগ (`O(n)`)। **Variable** (সবচেয়ে ছোট সাবঅ্যারে যার যোগফল ≥ `K`, ধনাত্মক সংখ্যা): `r` এগিয়ে window বাড়াও ও শর্ত পূরণে `l` এগিয়ে ছোট করো।',
          'Prefix Sum (`P[i]`): প্রি-প্রসেসিং **`O(n)`** (`P[0] = 0, P[i+1] = P[i] + a[i]`)। এরপর যেকোনো রেঞ্জ যোগফল **`sum(l..r) = P[r+1] − P[l]`** মাত্র **`O(1)`**-এ! (নেগেটিভ সংখ্যা থাকলেও Subarray Sum = K সমস্যায় HashMap + Prefix Sum = `O(n)`!)।',
          'Kadane’s Algorithm (Maximum Subarray Sum): `cur = max(a[i], cur + a[i]); best = max(best, cur);` — সময় **`O(n)`**, স্পেস **`O(1)`**! সব সংখ্যা ঋণাত্মক হলেও `cur = best = a[0]` দিয়ে শুরু করলে সঠিক সর্বোচ্চ (সবচেয়ে কম ঋণাত্মক) মান দেয়!',
          'Array Rotation (Reversal Trick): অ্যারে `k` ঘর ডানে ঘোরাতে (`k %= n`): (১) পুরো অ্যারে রিভার্স, (২) প্রথম `k` রিভার্স, (৩) বাকি `n − k` রিভার্স — সময় **`O(n)`**, স্পেস **`O(1)`**!',
          'Dutch National Flag (0, 1, 2 Sort): `low, mid, high` ৩টি পয়েন্টার দিয়ে এক পাসে (**`O(n)`**, `O(1)` স্পেস) সাজানো যায়।'
        ]
      },
      {
        heading: 'String Matching Algorithms: Naive, KMP (LPS Table) & Rabin-Karp Rolling Hash',
        body: 'দৈর্ঘ্য `n`-এর টেক্সট `T`-এ দৈর্ঘ্য `m`-এর প্যাটার্ন `P` খোঁজা হলো সার্চ ইঞ্জিন ও টেক্সট এডিটরের মূল সমস্যা। Naive পদ্ধতি worst-case-এ `O(nm)` হলেও **KMP** নিশ্চিত **`O(n + m)`** সময় দেয়!',
        bullets: [
          'Naive Matching: প্রতিটি পজিশন `0..n−m` থেকে অক্ষর মেলায়। Worst-case: **`O((n − m + 1) · m) = O(nm)`** (যেমন `T = "AAAA...AB"`, `P = "AAAB"`), স্পেস `O(1)`।',
          'KMP (Knuth-Morris-Pratt) মূলনীতি: ব্যর্থ হলে টেক্সট পয়েন্টার `i` **কখনোই পিছনে যায় না**! আগে থেকেই প্যাটার্নের **LPS (Longest Proper Prefix which is also Suffix)** অ্যারে তৈরি করা হয়। অমিল হলে `j = lps[j − 1]` করে প্যাটার্ন স্লাইড করা হয়।',
          'KMP Complexity: Preprocessing (LPS তৈরি) = `Θ(m)`, Matching = `Θ(n)` ⇒ **Worst-case নিশ্চিত `Θ(n + m)`** এবং অতিরিক্ত স্পেস **`Θ(m)`**!',
          'Proper Prefix শর্ত: LPS-এ পুরো সাবস্ট্রিং নিজেই নিজেকে গণনা করতে পারে না (তাই `lps[0]` সর্বদা **`0`**)। যেমন `"ABAB"`-এ proper prefix = `{"A","AB","ABA"}`, suffix = `{"B","AB","BAB"}` ⇒ **`lps[3] = 2`** (`"AB"`)!',
          'Rabin-Karp (Rolling Hash): প্যাটার্ন ও টেক্সট উইন্ডোর hash তুলনা করে (বেস `d = 256`, প্রাইম `q`): `h_next = (d × (h − T[i]·d^(m−1)) + T[i+m]) mod q` — উইন্ডো সরানো **`O(1)`**! Average/Best = **`O(n + m)`**, কিন্তু সব উইন্ডোতে hash collision (spurious hit) হলে Worst-case **`O(nm)`**।',
          'কখন কোনটি সেরা?: একক প্যাটার্ন নিশ্চিত worst-case → **KMP**; একাধিক সমান-দৈর্ঘ্যের প্যাটার্ন / plagiarism detection → **Rabin-Karp**; বহু প্যাটার্ন ডিকশনারি → **Aho-Corasick**।'
        ]
      },
      {
        heading: 'Singly, Doubly & Circular Linked Lists — Operations & Trade-offs',
        body: 'Linked List হলো নন-কনটিগুয়াস ডাইনামিক নোড চেইন। এতে মাঝখানে insert/delete করতে কোনো উপাদান shift করতে হয় না (পয়েন্টার জানলে **`O(1)`**), তবে random access নেই (**`O(n)`**)।',
        diagram: 'fig-it-linked-list',
        bullets: [
          'Singly Linked List (SLL): প্রতিটি নোডে `data` + `next` (১টি পয়েন্টার)। মাথা (`head`) থেকে Insert/Delete **`O(1)`**। কোনো প্রদত্ত নোডের ঠিক আগের নোড না জানলে তাকে delete করতে `O(n)` (তবে tail নয় এমন নোড হলে তার `next`-এর ডেটা কপি করে `next` bypass করা যায় `O(1)`-এ!)।',
          'Doubly Linked List (DLL): প্রতিটি নোডে `prev | data | next` (২টি পয়েন্টার — বেশি মেমোরি)। সুবিধা: **উভয় দিকে** ট্রাভার্সাল ও প্রদত্ত নোড পয়েন্টার `p` থাকলে **`O(1)`** সময়েই delete করা যায় (LRU Cache-এর মূল ভিত্তি!)।',
          'Circular Linked List (CLL): শেষ নোডের `next` হয় `NULL` নয় বরং **`head`**-কে নির্দেশ করে! `tail` পয়েন্টার রাখলে মাথা ও লেজ উভয় স্থানেই Insert **`O(1)`** হয় (Round-Robin CPU scheduling-এ আদর্শ)।',
          'Array বনাম Linked List Cache Performance: Array কনটিগুয়াস বলে CPU cache-এ দারুণ হিট করে; Linked List নোডগুলো হিপে ছড়িয়ে থাকে বলে cache miss বেশি হয় ও অতিরিক্ত পয়েন্টার মেমোরি লাগে।',
          'Header / Dummy Sentinel Node: শুরুর দিকে একটি dummy নোড রাখলে empty list ও `head` পরিবর্তনের বিশেষ `if` কেসগুলো দূর হয়।',
          'Edge Cases সতর্কতা: (১) Empty list (`head == NULL`), (২) একক নোড (`head->next == NULL`), (৩) মাথা ও লেজ অপারেশন, এবং (৪) Delete-এর সময় `free()` করার আগে `next` সংরক্ষণ!'
        ]
      },
      {
        heading: 'Classic Linked List Pointer Algorithms: Floyd’s Cycle, Middle Node & 3-Pointer Reversal',
        body: 'BB AP, BUET CSE এবং টেকনিক্যাল ইন্টারভিউয়ের ৩টি সবচেয়ে বিখ্যাত Linked List অ্যালগরিদমই চলে **`O(n)`** সময় ও **`O(1)`** অতিরিক্ত স্পেসে!',
        bullets: [
          '3-Pointer In-Place Reversal: `prev = NULL, curr = head`। প্রতি ধাপে: `next = curr->next; curr->next = prev; prev = curr; curr = next;`। শেষে `head = prev`! সময় **`O(n)`**, স্পেস **`O(1)`**। (রিকার্সিভ রিভার্সালে স্ট্যাক স্পেস `O(n)`!)।',
          'Middle Node (Slow & Fast Pointer): `slow = head, fast = head`। যতক্ষণ `fast != NULL && fast->next != NULL`, `slow` ১ ঘর ও `fast` ২ ঘর এগোবে। শেষে `slow` ঠিক মাঝের নোডে থাকে! (জোড় সংখ্যায় ২য় middle — ১ম middle চাইলে `fast->next && fast->next->next`)।',
          'Floyd’s Cycle Detection (Tortoise & Hare): `slow` ১ ধাপ ও `fast` ২ ধাপ এগোয়। লুপ থাকলে তাদের আপেক্ষিক গতি ১ নোড/ধাপ হওয়ায় তারা **নিশ্চিতভাবেই লুপের ভেতরে মিলিত হয়** (`O(n)` সময়, `O(1)` স্পেস — HashSet হলে `O(n)` স্পেস লাগত!)।',
          'Find Start Node of Cycle: `slow` ও `fast` যেখানে মিলিত হলো সেখান থেকে একটি পয়েন্টার `head`-এ ফিরিয়ে নাও; এবার **উভয়কে ১ ধাপ করে** এগোও — তারা ঠিক **লুপের শুরুর নোডে (entry point)** মিলিত হবে! (প্রমাণ: `L = k·C − x`, অর্থাৎ `head→entry` দূরত্ব ≡ `meet→entry` দূরত্ব mod লুপ দৈর্ঘ্য `C`!)।',
          'Remove N-th Node From End (One Pass): `fast`-কে আগে `n` ধাপ এগিয়ে দাও, তারপর `slow` ও `fast` একসাথে চালাও যতক্ষণ `fast->next != NULL`; তখন `slow` ঠিক ডিলিটযোগ্য নোডের আগের নোডে দাঁড়াবে!',
          'Intersection of Two SLL (Y-Shaped): দুটি পয়েন্টার `p = headA, q = headB`; যে `NULL`-এ পৌঁছায় তাকে অন্য লিস্টের `head`-এ পাঠাও — উভয়ে ঠিক **`lenA + lenB`** দূরত্ব অতিক্রম করে intersection-এ মিলিত হবে (`O(n+m)`, `O(1)`)!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Array vs Singly vs Doubly vs Circular Linked List — Operation Complexities',
        headers: ['Operation / Property', 'Dynamic Array', 'Singly LL (head)', 'Doubly LL (head+tail)', 'Circular LL (tail)'],
        rows: [
          ['Access i-th element', 'O(1)', 'O(n)', 'O(n)', 'O(n)'],
          ['Search unsorted value', 'O(n)', 'O(n)', 'O(n)', 'O(n)'],
          ['Insert at Beginning', 'O(n) shift', 'O(1)', 'O(1)', 'O(1)'],
          ['Insert at End', 'O(1) amortized', 'O(n) (O(1) w/ tail)', 'O(1)', 'O(1)'],
          ['Delete at Beginning', 'O(n) shift', 'O(1)', 'O(1)', 'O(1)'],
          ['Delete at End', 'O(1)', 'O(n)', 'O(1)', 'O(n)'],
          ['Delete given node ptr', 'N/A (shift O(n))', 'O(n) (prev needed)', 'O(1)', 'O(n)'],
          ['Reverse traversal', 'O(1) index step', 'No (O(n) stack)', 'Yes (prev ptr)', 'No'],
          ['Memory Overhead', 'Unused capacity', '1 ptr / node', '2 ptrs / node', '1 ptr / node'],
          ['CPU Cache Locality', 'Excellent', 'Poor', 'Poor', 'Poor']
        ]
      },
      {
        title: 'Table 4.2: String Matching Algorithms Comparison (Text length n, Pattern length m)',
        headers: ['Algorithm', 'Preprocess', 'Best / Avg Search', 'Worst Search', 'Extra Space', 'Key Mechanism & Ideal Use'],
        rows: [
          ['Naive / Brute Force', 'O(1)', 'O(n) / O(n)', 'O(n·m)', 'O(1)', 'Slide 1-by-1; tiny strings'],
          ['KMP', 'Θ(m)', 'Θ(n)', 'Θ(n + m)', 'Θ(m) (LPS)', 'No text backtrack; guaranteed linear'],
          ['Rabin-Karp', 'Θ(m)', 'O(n + m)', 'O(n·m)', 'O(1)', 'Rolling hash mod q; multi-pattern'],
          ['Boyer-Moore', 'O(m + Σ)', 'O(n / m) sublinear!', 'O(n·m)', 'O(m + Σ)', 'Right-to-left skip; text editors'],
          ['Z-Algorithm', 'Θ(n + m)', 'Θ(n + m)', 'Θ(n + m)', 'Θ(n + m)', 'Z[i] = LCP with prefix'],
          ['Aho-Corasick', 'O(Σm + Σ)', 'O(n + z)', 'O(n + z)', 'O(Σm · Σ)', 'Trie + failure links; multi-dict'],
          ['Suffix Array / Tree', 'O(n log n) / O(n)', 'O(m log n) / O(m)', 'O(m log n) / O(m)', 'O(n)', 'Static text, repeated queries'],
          ['Python `in` / Two-Way', 'O(m)', 'O(n)', 'O(n + m)', 'O(1)', 'Constant-space linear hybrid']
        ]
      },
      {
        title: 'Table 4.3: Sparse Matrix Formats & Special Matrix 1D Storage Summary',
        headers: ['Matrix Type / Format', 'Dimensions / Condition', 'Non-Zero Max (nnz)', 'Storage Required', 'Random Access', 'Primary Use Case'],
        rows: [
          ['Dense 2D Matrix', 'R × C (general)', 'R × C', 'R × C', 'O(1)', 'High density (>30% nnz)'],
          ['Triplet / COO', 'R × C (sparse)', 'nnz', '3 × (nnz + 1)', 'O(log nnz) / O(nnz)', 'Easy construction / append'],
          ['CSR (Row Compressed)', 'R × C (sparse)', 'nnz', '2·nnz + R + 1', 'O(log row_deg)', 'Fast SpMV (A·x) multiply'],
          ['CSC (Col Compressed)', 'R × C (sparse)', 'nnz', '2·nnz + C + 1', 'O(log col_deg)', 'Fast column slicing / solvers'],
          ['Diagonal Matrix', 'n × n (i == j)', 'n', 'n', 'O(1)', 'Eigen / scaling matrices'],
          ['Tridiagonal Matrix', 'n × n (|i − j| ≤ 1)', '3n − 2', '3n − 2', 'O(1)', 'ODE / cubic spline solvers'],
          ['Lower Triangular', 'n × n (i ≥ j)', 'n(n + 1) / 2', 'n(n + 1) / 2', 'O(1)', 'Cholesky / LU factor'],
          ['Symmetric Matrix', 'n × n (A[i][j]=A[j][i])', 'n(n + 1) / 2 unique', 'n(n + 1) / 2', 'O(1)', 'Graph adj. / covariance']
        ]
      }
    ],
    formulas: [
      {
        name: '1D Array Address Calculation',
        eq: 'Addr(A[i]) = B + w × (i − L)',
        note: 'B = base address, w = sizeof(element), L = lower index bound (0 in C/Java/Python).'
      },
      {
        name: '2D Array Row-Major Address (C/C++/Java/Python)',
        eq: 'Addr(A[i][j]) = B + w × [(i − L_1) × C + (j − L_2)]',
        note: 'C = U_2 − L_2 + 1 is the total number of columns; right-most index varies fastest.'
      },
      {
        name: '2D Array Column-Major Address (Fortran/MATLAB)',
        eq: 'Addr(A[i][j]) = B + w × [(j − L_2) × R + (i − L_1)]',
        note: 'R = U_1 − L_1 + 1 is the total number of rows; left-most index varies fastest.'
      },
      {
        name: '3D Array Row-Major Address (0-Based A[D₁][D₂][D₃])',
        eq: 'Addr(A[i][j][k]) = B + w × (i · D_2 · D_3 + j · D_3 + k)',
        note: 'For general bounds [L_1..U_1][L_2..U_2][L_3..U_3], replace i, j, k by (i−L_1), (j−L_2), (k−L_3).'
      },
      {
        name: 'CSR vs Triplet (COO) Sparse Storage',
        eq: 'Size_CSR = 2 · nnz + R + 1   |   Size_COO = 3 · (nnz + 1)',
        note: 'CSR saves memory over COO whenever R + 2 < nnz.'
      },
      {
        name: 'Lower Triangular Matrix Index (1-Based Row-Major)',
        eq: 'idx(i, j) = [[i(i − 1)|2]] + j   (for i ≥ j)',
        note: 'Total stored elements = n(n + 1) / 2; for 0-based use i(i + 1) / 2 + j.'
      },
      {
        name: 'Prefix Sum O(1) Range Query',
        eq: 'sum(l..r) = P[r + 1] − P[l]   (with P[0] = 0, P[k] = Σ(t=0..k−1) a[t])',
        note: 'O(n) preprocessing gives O(1) sum for any static contiguous subarray query.'
      },
      {
        name: 'Kadane’s Maximum Subarray Recurrence',
        eq: 'cur_i = max(a[i], cur_(i−1) + a[i])   |   best = max(best, cur_i)',
        note: 'Initialize cur = best = a[0] so all-negative arrays return the largest single element.'
      },
      {
        name: 'Rabin-Karp Rolling Hash Update',
        eq: 'h_(i+1) = (d · (h_i − T[i] · d^(m−1)) + T[i + m]) mod q',
        note: 'Shifts hash window in O(1) time; verify characters on hash match to reject spurious hits.'
      },
      {
        name: 'Floyd Cycle Entry Distance Identity',
        eq: 'L ≡ (k · C − x)   ⇒   d(head, entry) = d(meet, entry)  (mod C)',
        note: 'Where L = head-to-entry, C = cycle length, x = entry-to-meeting distance along cycle.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 4.1: 2D Array Row-Major & Column-Major Address Calculation (1-Based Bounds)',
        problem: 'A 2D array `A[1..10][1..15]` has base address `B = 500` and each element takes `w = 2 bytes`. Find the address of `A[4][7]` in both (a) Row-Major order and (b) Column-Major order. Also calculate `A[3][5]` for a 0-based `int A[10][20]` (`B = 1000`, `w = 4`).',
        steps: `Part (A) — \`A[1..10][1..15]\`, \`B = 500, w = 2\`, target \`A[4][7]\`:
Given: \`L_1 = 1, U_1 = 10 ⇒ R = 10 − 1 + 1 = 10\`; \`L_2 = 1, U_2 = 15 ⇒ C = 15 − 1 + 1 = 15\`।

Step 1 (Row-Major):
Formula: \`Addr(A[i][j]) = B + w × [(i − L_1) × C + (j − L_2)]\`
\`= 500 + 2 × [(4 − 1) × 15 + (7 − 1)] = 500 + 2 × (45 + 6) = 500 + 102\` = ==602==

Step 2 (Column-Major):
Formula: \`Addr(A[i][j]) = B + w × [(j − L_2) × R + (i − L_1)]\`
\`= 500 + 2 × [(7 − 1) × 10 + (4 − 1)] = 500 + 2 × (60 + 3) = 500 + 126\` = ==626==

Part (B) — \`int A[10][20]\` (0-based, \`B = 1000, w = 4\`, target \`A[3][5]\`):
• Row-Major: \`1000 + 4 × (3 × 20 + 5) = 1000 + 4 × 65\` = ==1260==
• Column-Major: \`1000 + 4 × (5 × 10 + 3) = 1000 + 4 × 53\` = ==1212==

Answer: Part (A): Row = ==602==, Col = ==626== | Part (B): Row = ==1260==, Col = ==1212==`,
        shortcut: 'সবচেয়ে বড় ভুল: Row-Major-এ গুণ করতে হবে **কলাম সংখ্যা `C`** দিয়ে (সারি `R` নয়!), আর Column-Major-এ **সারি সংখ্যা `R`** দিয়ে!'
      },
      {
        title: 'Example 4.2: KMP LPS (Longest Proper Prefix-Suffix) Prefix Table Construction',
        problem: 'Construct the KMP LPS (failure function) array step by step for the pattern `P = "ABABCABAB"`, and show what index `j` jumps to when a mismatch occurs after matching `j = 7` characters.',
        steps: `Given Pattern: \`P = "ABABCABAB"\` (length \`m = 9\`, indices 0..8)

Step 1 (Compute \`lps[i]\` for each index \`i\`):
• \`i = 0\` (\`"A"\`): proper prefix নেই ⇒ \`lps[0]\` = ==0==
• \`i = 1\` (\`"AB"\`): \`"A" ≠ "B"\` ⇒ \`lps[1]\` = ==0==
• \`i = 2\` (\`"ABA"\`): match \`"A"\` ⇒ \`lps[2]\` = ==1==
• \`i = 3\` (\`"ABAB"\`): match \`"AB"\` ⇒ \`lps[3]\` = ==2==
• \`i = 4\` (\`"ABABC"\`): \`'C'\` অমিল → fallback to 0 ⇒ \`lps[4]\` = ==0==
• \`i = 5\` (\`"ABABCA"\`): match \`"A"\` ⇒ \`lps[5]\` = ==1==
• \`i = 6\` (\`"ABABCAB"\`): match \`"AB"\` ⇒ \`lps[6]\` = ==2==
• \`i = 7\` (\`"ABABCABA"\`): match \`"ABA"\` ⇒ \`lps[7]\` = ==3==
• \`i = 8\` (\`"ABABCABAB"\`): match \`"ABAB"\` ⇒ \`lps[8]\` = ==4==

Step 2 (Mismatch Fallback at \`j = 7\`):
যখন \`j = 7\` অক্ষর মিলার পর \`P[7]\`-এ অমিল হয়:
\`j_new = lps[j − 1] = lps[6]\` = ==2== (অর্থাৎ \`"AB"\` পুনরায় না মিলিয়েই সরাসরি \`P[2]\` থেকে তুলনা চলবে!)

Answer: LPS = ==\`[0, 0, 1, 2, 0, 1, 2, 3, 4]\`==, Mismatch at j = 7 ⇒ j = ==2==`,
        shortcut: 'ভুল না করতে মনে রাখো: `j` তম অক্ষরে অমিল হলে ফলো-আপ সূচক সর্বদা **`lps[j − 1]`** (কখনোই `lps[j]` নয়)!'
      },
      {
        title: 'Example 4.3: Kadane’s Algorithm — Maximum Subarray Sum Trace',
        problem: 'Trace Kadane’s algorithm on `a = [-2, 1, -3, 4, -1, 2, 1, -5, 4]` to find the maximum contiguous subarray sum and the corresponding subarray indices.',
        steps: `Given Array: \`a = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\`
Init: \`cur = a[0] = -2\`, \`best = -2\`

Step 1 (Iteration Table — \`cur = max(a[i], cur + a[i])\`, \`best = max(best, cur)\`):
• \`i=1 (1)\`: \`cur = max(1, -2+1) = 1\`, \`best = 1\` (start=1)
• \`i=2 (-3)\`: \`cur = max(-3, 1-3) = -2\`, \`best = 1\`
• \`i=3 (4)\`: \`cur = max(4, -2+4) = 4\`, \`best = 4\` (start=3)
• \`i=4 (-1)\`: \`cur = max(-1, 4-1) = 3\`, \`best = 4\`
• \`i=5 (2)\`: \`cur = max(2, 3+2) = 5\`, \`best = 5\`
• \`i=6 (1)\`: \`cur = max(1, 5+1) = 6\`, \`best = ==6==\` (end=6)
• \`i=7 (-5)\`: \`cur = max(-5, 6-5) = 1\`, \`best = 6\`
• \`i=8 (4)\`: \`cur = max(4, 1+4) = 5\`, \`best = 6\`

Step 2 (Verify Subarray \`a[3..6]\`):
\`[4, -1, 2, 1]\` → যোগফল = \`4 − 1 + 2 + 1\` = ==6== ✓

Answer: Maximum Subarray Sum = ==6== (subarray \`[4, -1, 2, 1]\`, indices \`3..6\`)`,
        shortcut: 'যখনি আগের চলমান যোগফল `cur < 0` হয়ে যায়, তখন সেটিকে বর্জন করে বর্তমান `a[i]` থেকে নতুন সাবঅ্যারে শুরু করাই Kadane-এর মূলনীতি!'
      },
      {
        title: 'Example 4.4: 3-Pointer In-Place Singly Linked List Reversal Trace',
        problem: 'Trace the 3-pointer iterative algorithm reversing `10 → 20 → 30 → NULL` step-by-step and state the time and space complexity.',
        diagram: 'fig-it-linked-list',
        steps: `Initial State: \`prev = NULL\`, \`curr = 10\` (\`10 → 20 → 30 → NULL\`)

Step 1 (Iteration 1 — \`curr = 10\`):
• \`next = curr->next = 20\`
• \`curr->next = prev\` (\`10 → NULL\`)
• \`prev = 10\`, \`curr = 20\`

Step 2 (Iteration 2 — \`curr = 20\`):
• \`next = curr->next = 30\`
• \`curr->next = prev\` (\`20 → 10 → NULL\`)
• \`prev = 20\`, \`curr = 30\`

Step 3 (Iteration 3 — \`curr = 30\`):
• \`next = curr->next = NULL\`
• \`curr->next = prev\` (\`30 → 20 → 10 → NULL\`)
• \`prev = 30\`, \`curr = NULL\` (লুপ শেষ!)

Step 4 (Update Head):
\`head = prev = 30\` ⇒ ==\`30 → 20 → 10 → NULL\`==

Answer: ==\`30 → 20 → 10 → NULL\`== | Time: ==\`O(n)\`==, Extra Space: ==\`O(1)\`==`,
        shortcut: 'অর্ডারটি সবসময় ৪ লাইনে মুখস্থ রাখো: **`next` বাঁচাও → লিঙ্ক উল্টাও → `prev` এগোও → `curr` এগোও**!'
      },
      {
        title: 'Example 4.5: Floyd’s Cycle Entry Proof & Sparse Matrix CSR Savings',
        problem: 'Part (A): A linked list has prefix length `L = 3` (`head` to cycle entry) and cycle length `C = 5`. Verify that `slow` and `fast` meet inside the cycle and locate the cycle entry in `O(1)` space. Part (B): A `100 × 100` matrix has `nnz = 250` non-zero elements. Compare storage counts for Dense, Triplet (COO), and CSR formats.',
        steps: `Part (A) — Cycle \`0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → (back to 3)\`:
Step 1 (Detection Phase — \`slow +1, fast +2\` from node 0):
• t=1: \`slow=1, fast=2\`
• t=2: \`slow=2, fast=4\`
• t=3: \`slow=3, fast=6\`
• t=4: \`slow=4, fast=3\`
• t=5: \`slow=5, fast=5\` → **Meet at node ==5==!**

Step 2 (Entry Phase — \`p1 = 0 (head)\`, \`p2 = 5 (meet)\`, both \`+1\`):
• t=1: \`p1=1, p2=6\`
• t=2: \`p1=2, p2=7\`
• t=3: \`p1=3, p2=3\` → **Meet at cycle entry node ==3==!** ✓

Part (B) — Sparse Matrix Storage (\`R = 100, C = 100, nnz = 250\`):
• Dense: \`100 × 100\` = ==10,000== elements
• Triplet (COO): \`3 × (250 + 1)\` = ==753== elements (92.5% সাশ্রয়!)
• CSR: \`2 × 250 + 100 + 1 = 500 + 101\` = ==601== elements (94.0% সাশ্রয় — COO থেকে আরও ==152== কম!)

Answer: Cycle entry = node ==3== | Dense = ==10,000==, COO = ==753==, CSR = ==601==`,
        shortcut: 'সূত্রটি যাচাই করো: `d(5 → 3)` সাইকেলে দূরত্ব `2` এবং `d(0 → 3) = 3`, আর `3 ≡ −2 (mod 5)` — তাই `t = 3` ধাপে ঠিক এন্ট্রি নোড `3`-এ দেখা হবে!'
      }
    ],
    setterTraps: [
      'Row-Major vs Column-Major Multiplication Trap: Row-Major-এ কলাম সংখ্যা C দিয়ে (i−L₁)×C, আর Column-Major-এ সারি সংখ্যা R দিয়ে (j−L₂)×R গুণ করবে — উল্টো করলেই উত্তর ভুল!',
      'Lower-Bound Subtraction Trap: A[1..10][1..15] দিলে (i−1) ও (j−1) বিয়োগ করতে এবং R=10, C=15 নিতে ভুলবে না — 0-based মনে করলে পুরো ঠিকানা বদলে যাবে!',
      'KMP Mismatch Fallback Trap: P[j] না মিললে j = lps[j−1] করবে (lps[j] নয়!) এবং টেক্সট পয়েন্টার i কখনো পিছনে নেবে না!',
      'Kadane All-Negative Trap: best = 0 দিয়ে শুরু করলে [-5, -2, -8] অ্যারেতে ভুল উত্তর 0 আসবে! সর্বদা cur = best = a[0] দিয়ে শুরু করো (সঠিক উত্তর −2)।',
      'Rabin-Karp Worst-Case Trap: Rabin-Karp-এর গড় সময় O(n + m), কিন্তু অতিরিক্ত hash collision (spurious hit) হলে worst-case সময় O(n·m) — নিশ্চিত O(n + m) কেবল KMP দেয়!',
      'Singly LL Delete Head/Leak Trap: রিভার্সাল বা ডিলিট করার সময় curr->next বদলানোর আগে অবশ্যই next সংরক্ষণ করবে, এবং ডিলিট করা নোড free() করার আগে পয়েন্টার bypass করবে!'
    ],
    uncommonFramework: 'যেকোনো আনকমন Array / String / Linked List সমস্যার ৪-ধাপ কৌশল: (১) Address/Storage প্রশ্নে বাউন্ড [L..U], উপাদান সাইজ w ও মেজর অর্ডার (Row=C, Col=R) লিখে ফর্মুলা বসাও; (২) অ্যারে O(n²) হলে আগে ভাবো: Sorted ⇒ Two-Pointer, Contiguous sum/window ⇒ Sliding Window বা Prefix Sum (+HashMap), Max subarray ⇒ Kadane; (৩) স্ট্রিং ম্যাচিংয়ে অমিল এড়াতে LPS টেবিল বা Rolling Hash; (৪) Linked List-এ O(1) স্পেসে সমাধানের জন্য Slow/Fast (Floyd), 3-Pointer Reversal, অথবা Dummy Sentinel নোড ব্যবহার করো।',
    mcqs: [
      {
        q: 'In C (Row-Major order), an array `int A[10][20]` starts at base address 1000 with `sizeof(int) = 4`. What is the address of `A[3][5]`?',
        options: ['1212', '1260', '1240', '1140'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Row-Major: `1000 + 4 × (3 × 20 + 5) = 1000 + 4 × 65` = ==1260==।'
      },
      {
        q: 'For the same array `int A[10][20]` (B = 1000, w = 4), what is the address of `A[3][5]` in Column-Major order?',
        options: ['1212', '1260', '1200', '1220'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Column-Major: `1000 + 4 × (5 × 10 + 3) = 1000 + 4 × 53` = ==1212==।'
      },
      {
        q: 'A 2D array `A[1..10][1..15]` has base address 500 and element size 2 bytes. What is the Row-Major address of `A[4][7]`?',
        options: ['602', '626', '596', '606'],
        ans: 0,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`C = 15`. `500 + 2 × [(4−1)×15 + (7−1)] = 500 + 2 × 51` = ==602==।'
      },
      {
        q: 'Which programming language family stores 2D arrays in Column-Major order by default?',
        options: ['C and C++', 'Java and C#', 'Fortran and MATLAB', 'Python and JavaScript'],
        ans: 2,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'C/C++/Java/Python হলো Row-Major; আর ==Fortran এবং MATLAB== (এবং R) হলো Column-Major।'
      },
      {
        q: 'How many elements are needed to store an `R × C` sparse matrix with `nnz` non-zero values using CSR (Compressed Sparse Row) format?',
        options: ['3 × nnz', '2 × nnz + R + 1', 'R × C − nnz', 'nnz + R + C'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'CSR-এ `values[nnz]`, `col_idx[nnz]`, ও `row_ptr[R+1]` থাকে ⇒ মোট ==`2·nnz + R + 1`==।'
      },
      {
        q: 'What is the maximum number of non-zero elements in an `n × n` tridiagonal matrix?',
        options: ['n', '2n − 1', '3n − 2', 'n(n + 1) / 2'],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: 'Main diagonal (`n`) + upper diagonal (`n−1`) + lower diagonal (`n−1`) = ==`3n − 2`==।'
      },
      {
        q: 'What is the time and extra space complexity of Kadane’s algorithm for maximum subarray sum?',
        options: ['O(n log n) time, O(n) space', 'O(n) time, O(1) space', 'O(n²) time, O(1) space', 'O(n) time, O(n) space'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Kadane’s algorithm একক পাসে `cur` ও `best` আপডেট করে ⇒ ==`O(n)` time, `O(1)` space==।'
      },
      {
        q: 'On the array `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`, what maximum contiguous subarray sum does Kadane’s algorithm return?',
        options: ['5', '6', '7', '4'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সর্বোচ্চ সাবঅ্যারে `[4, -1, 2, 1]` ⇒ যোগফল = `4 − 1 + 2 + 1` = ==6==।'
      },
      {
        q: 'Using a precomputed Prefix Sum array `P`, how fast can you answer any range sum query `sum(l..r)`?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(r − l)'],
        ans: 0,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '`sum(l..r) = P[r + 1] − P[l]` — একটিমাত্র বিয়োগ ⇒ ==`O(1)`==।'
      },
      {
        q: 'What is the guaranteed worst-case time complexity of the KMP string matching algorithm (text n, pattern m)?',
        options: ['O(n · m)', 'Θ(n + m)', 'O(n log m)', 'O(m²)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'LPS preprocessing `Θ(m)` + matching `Θ(n)` (টেক্সট পয়েন্টার কখনো পিছনে যায় না) ⇒ ==`Θ(n + m)`==।'
      },
      {
        q: 'What is the KMP LPS (Longest Proper Prefix-Suffix) array for pattern `"ABABCABAB"`?',
        options: [
          '[0, 0, 1, 2, 0, 1, 2, 3, 4]',
          '[0, 0, 1, 2, 0, 1, 2, 3, 3]',
          '[0, 1, 2, 3, 0, 1, 2, 3, 4]',
          '[0, 0, 0, 1, 0, 1, 2, 3, 4]'
        ],
        ans: 0,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`"ABA"→1`, `"ABAB"→2`, `"ABABC"→0`, ..., `"ABABCABA"→3`, `"ABABCABAB"→4` ⇒ ==`[0, 0, 1, 2, 0, 1, 2, 3, 4]`==।'
      },
      {
        q: 'What is the KMP LPS array for pattern `"AAAA"`?',
        options: ['[1, 2, 3, 4]', '[0, 1, 2, 3]', '[0, 0, 1, 2]', '[0, 1, 1, 1]'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'Proper prefix হওয়ায় `lps[0] = 0`, তারপর `1, 2, 3` ⇒ ==`[0, 1, 2, 3]`==।'
      },
      {
        q: 'What is the worst-case time complexity of Rabin-Karp string matching when excessive hash collisions occur?',
        options: ['O(n + m)', 'O(n log m)', 'O(n · m)', 'O(m)'],
        ans: 2,
        tag: 'DESCO IT',
        examTag: 'DESCO IT',
        exp: 'প্রতিটি উইন্ডোতে spurious hit হলে অক্ষর-ভিত্তিক যাচাই করতে হয় ⇒ worst-case ==`O(n · m)`==।'
      },
      {
        q: 'In a Doubly Linked List, given a direct pointer `p` to an arbitrary middle node, what is the time complexity to delete `p`?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`p->prev->next = p->next; p->next->prev = p->prev; free(p);` — সরাসরি `prev` থাকায় ==`O(1)`==।'
      },
      {
        q: 'Which algorithm detects a cycle in a singly linked list in O(n) time and O(1) extra space?',
        options: ['Dijkstra’s Algorithm', 'Kadane’s Algorithm', 'Floyd’s Tortoise and Hare Algorithm', 'KMP Algorithm'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Slow (+1) ও Fast (+2) পয়েন্টার ব্যবহার করে ==Floyd’s Tortoise and Hare Algorithm== `O(n)` সময় ও `O(1)` স্পেসে লুপ শনাক্ত করে।'
      },
      {
        q: 'How many extra pointers (excluding `head`) are needed to iteratively reverse a singly linked list in-place?',
        options: ['1', '2', '3 (prev, curr, next)', 'n'],
        ans: 2,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: 'লিংক না হারিয়ে রিভার্স করতে ==`prev, curr, next` (3 pointers)== লাগে (`O(n)` সময়, `O(1)` স্পেস)।'
      },
      {
        q: 'To support both `insertAtHead()` and `insertAtTail()` in O(1) time in a Circular Singly Linked List, maintaining a single pointer to which node suffices?',
        options: ['head node', 'middle node', 'tail (last) node', 'second node'],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: '==`tail`== রাখলে `tail->next`-ই হলো `head`! তাই মাথা ও লেজ উভয় স্থানেই `O(1)` insert সম্ভব।'
      },
      {
        q: 'After Floyd’s `slow` and `fast` pointers meet inside a linked-list cycle, how do you locate the exact starting node of the cycle in O(1) space?',
        options: [
          'Reverse the entire list',
          'Reset one pointer to head and advance both 1 step at a time until they meet',
          'Advance fast by 3 steps and slow by 1 step',
          'Count total nodes using a stack'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`d(head, entry) ≡ d(meet, entry) (mod C)` হওয়ায় ==একটিকে head-এ নিয়ে উভয়কে ১ ধাপ করে চালালে== ঠিক entry নোডে মিলিত হয়!'
      },
      {
        q: 'Which data structure has superior CPU cache locality during sequential traversal?',
        options: ['Singly Linked List', 'Doubly Linked List', 'Contiguous Array', 'Circular Linked List'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '==Contiguous Array== মেমোরিতে পাশাপাশি থাকায় CPU cache-line prefetch সর্বোচ্চ কার্যকর হয়।'
      },
      {
        q: 'Which technique rotates an array of length `n` right by `k` positions in O(n) time and O(1) extra space?',
        options: ['Allocate a second array', 'Three in-place reversals (whole, first k, last n−k)', 'Bubble swap k times', 'Binary search'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`k %= n` করে ==তিনটি ইন-প্লেস রিভার্সাল== করলে `O(n)` সময় ও `O(1)` স্পেসে নিখুঁত রোটেশন সম্পন্ন হয়!'
      }
    ],
    written: [
      {
        q: 'Derive the Row-Major and Column-Major address formulas for a 2D array `A[L_1..U_1][L_2..U_2]`. Numerical: An array `A[2..11][3..17]` starts at base address `2000` with element size `4 bytes`. Calculate the address of `A[6][10]` in both orders. Also explain CSR sparse matrix storage with an example.',
        marks: 15,
        framework: '1. General 2D Row-Major & Column-Major formulas | 2. Substitute R=10, C=15, L₁=2, L₂=3 | 3. CSR 3 arrays with concrete count.',
        modelAnswer: `Step 1 (General 2D Formulas):
ধরি \`R = U₁ − L₁ + 1\` ও \`C = U₂ − L₂ + 1\`, বেস \`B\`, সাইজ \`w\`।
• Row-Major: \`Addr(A[i][j]) = B + w × [(i − L₁) × C + (j − L₂)]\`
• Column-Major: \`Addr(A[i][j]) = B + w × [(j − L₂) × R + (i − L₁)]\`

Step 2 (Numerical — \`A[2..11][3..17]\`, \`B = 2000, w = 4\`, \`A[6][10]\`):
\`R = 11 − 2 + 1 = 10\`, \`C = 17 − 3 + 1 = 15\`।
• Row-Major: \`2000 + 4 × [(6 − 2) × 15 + (10 − 3)] = 2000 + 4 × (60 + 7) = 2000 + 268\` = ==2268==
• Column-Major: \`2000 + 4 × [(10 − 3) × 10 + (6 − 2)] = 2000 + 4 × (70 + 4) = 2000 + 296\` = ==2296==

Step 3 (CSR Sparse Format):
তিনটি 1D অ্যারে: \`values[nnz]\`, \`col_idx[nnz]\`, \`row_ptr[R + 1]\`। মোট স্থান = \`2·nnz + R + 1\` (যেমন \`100×100, nnz=200\` ⇒ CSR = \`501\`, Dense = \`10,000\`, COO = \`603\`)।`
      },
      {
        q: 'Explain the KMP string matching algorithm and why it achieves guaranteed `Θ(n + m)` time. Build the LPS array for `P = "AABAACAABAA"` step by step, and compare KMP with Naive and Rabin-Karp algorithms.',
        marks: 15,
        framework: '1. Explain why text ptr never moves back | 2. Build LPS for AABAACAABAA | 3. 3-way comparison table.',
        modelAnswer: `Step 1 (KMP মূলনীতি):
Naive পদ্ধতি অমিল হলে টেক্সট পয়েন্টার \`i\` পিছনে নিয়ে \`O(nm)\` সময় নেয়। KMP প্যাটার্নের পূর্বগণনাকৃত **LPS (Longest Proper Prefix-Suffix)** ব্যবহার করে \`j = lps[j − 1]\` করে কেবল প্যাটার্ন স্লাইড করে; \`i\` কখনোই পিছনে যায় না → নিশ্চিত ==\`Θ(n + m)\`==!

Step 2 (LPS for \`"AABAACAABAA"\`, indices 0..10):
• \`0(A): 0\` | \`1(AA): 1\` | \`2(AAB): 0\` | \`3(AABA): 1\` | \`4(AABAA): 2\`
• \`5(AABAAC): 0\` | \`6(AABAACA): 1\` | \`7(AABAACAA): 2\` | \`8(AABAACAAB): 3\`
• \`9(AABAACAABA): 4\` | \`10(AABAACAABAA): 5\`
∴ LPS = ==\`[0, 1, 0, 1, 2, 0, 1, 2, 3, 4, 5]\`==

Step 3 (তুলনা):
• Naive: \`O(1)\` space, worst \`O(nm)\`।
• KMP: \`Θ(m)\` space, নিশ্চিত worst \`Θ(n + m)\` (single pattern সেরা)।
• Rabin-Karp: \`O(1)\` space, avg \`O(n + m)\`, worst \`O(nm)\` (rolling hash, multi-pattern সেরা)।`
      },
      {
        q: 'Write clean C code (with `O(n)` time and `O(1)` extra space) for: (a) iterative 3-pointer reversal of a Singly Linked List, (b) Floyd’s cycle detection & finding the cycle entry node, and (c) finding the middle node of a linked list.',
        marks: 10,
        diagram: 'fig-it-linked-list',
        framework: 'Write each function cleanly in inline single-line backticks with brief correctness proof.',
        modelAnswer: `Step 1 (3-Pointer In-Place Reverse — \`O(n)\`, \`O(1)\`):
\`Node* reverse(Node* head) { Node *p = NULL, *c = head, *nx; while (c) { nx = c->next; c->next = p; p = c; c = nx; } return p; }\`

Step 2 (Floyd Cycle Detect + Entry — \`O(n)\`, \`O(1)\`):
\`Node* detectEntry(Node* head) { Node *s = head, *f = head; while (f && f->next) { s = s->next; f = f->next->next; if (s == f) { s = head; while (s != f) { s = s->next; f = f->next; } return s; } } return NULL; }\`

Step 3 (Middle Node — \`O(n)\`, \`O(1)\`):
\`Node* middle(Node* head) { Node *s = head, *f = head; while (f && f->next) { s = s->next; f = f->next->next; } return s; }\`
(প্রমাণ: \`f\` যখন শেষ হয়, \`s\` ঠিক অর্ধেক দূরত্ব ==\`⌊n/2⌋\`== অতিক্রম করে।)`
      },
      {
        q: 'Explain Kadane’s Algorithm, Sliding Window, and Prefix Sum with one concrete problem and C code for each. Show why Kadane’s Algorithm handles all-negative arrays properly when initialized correctly.',
        marks: 10,
        framework: '1. Kadane + all-negative init | 2. Fixed sliding window max sum of size k | 3. Prefix Sum O(1) query.',
        modelAnswer: `Step 1 (Kadane’s Algorithm — \`O(n)\`, \`O(1)\`):
\`int maxSub(int a[], int n) { int cur = a[0], best = a[0]; for (int i = 1; i < n; i++) { cur = (a[i] > cur + a[i]) ? a[i] : (cur + a[i]); if (cur > best) best = cur; } return best; }\`
সব ঋণাত্মক হলে (যেমন \`[-5, -2, -8]\`) \`cur = best = a[0]\` থাকায় ভুল 0-এর বদলে সঠিক ==−2== ফেরত দেয়!

Step 2 (Fixed Sliding Window — size \`k\`, \`O(n)\`, \`O(1)\`):
প্রথম \`k\`-এর যোগফল \`w\`; এরপর প্রতি ধাপে \`w += a[i] - a[i - k];\` করে \`best = max(best, w)\` আপডেট।

Step 3 (Prefix Sum — \`O(n)\` build, \`O(1)\` query):
\`P[0] = 0; for (int i = 0; i < n; i++) P[i + 1] = P[i] + a[i];\`
যেকোনো \`sum(l..r)\` = ==\`P[r + 1] - P[l]\`==।`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;

