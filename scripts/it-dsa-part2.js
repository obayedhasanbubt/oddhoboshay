// Programming (C/C++/Java/Python), OOP & Data Structures / Algorithms — Part 2 (Chapters 5–7 | BB Assistant Programmer, Combined Bank Officer IT, BUET CSE Govt IT, BCC/BTCL/PGCB/BPDB IT)
// Reference: CLRS (Introduction to Algorithms), Mark Allen Weiss (Data Structures and Algorithm Analysis), Ellis Horowitz & Sartaj Sahni, Robert Sedgewick, Seymour Lipschutz (Schaum’s Outline of Data Structures)

const CHAPTERS_5_TO_7 = [
  // =========================================================================
  // CHAPTER 5: Stacks, Queues, Recursion & Expression Parsing
  // =========================================================================
  {
    id: 'it-dsa-ch5-stacks-queues-recursion',
    title: 'Chapter 5: Stacks, Queues, Recursion & Expression Parsing',
    textbook: 'CLRS (Ch. 10.1) • Mark Allen Weiss (Ch. 3) • Seymour Lipschutz (Ch. 6) • Horowitz & Sahni • BB AP / BUET CSE / Bank IT',
    basicsBn: 'রৈখিক ডেটা স্ট্রাকচারগুলোর (Linear Data Structures) মধ্যে Stack (LIFO — Last In First Out) এবং Queue (FIFO — First In First Out) সবচেয়ে বেশি ব্যবহারিক ও পরীক্ষায় গুরুত্বপূর্ণ। Array বা Linked List-এর ওপর কেবল প্রবেশ ও নির্গমনের সীমাবদ্ধতা (Access Discipline) আরোপ করেই এগুলো তৈরি হয়, ফলে প্রতিটি মৌলিক অপারেশন (push, pop, peek, enqueue, dequeue) O(1) সময়ে সম্পন্ন হয়। যেকোনো প্রোগ্রামের ফাংশন কল, রিকার্সন (Call Stack & Activation Record), কম্পাইলারের এক্সপ্রেশন পার্সিং (Infix → Postfix/Prefix), ব্র্যাকেট ভ্যালিডেশন, DFS এবং মনোটোনিক স্ট্যাকের পেছনে কাজ করে Stack; অন্যদিকে BFS, CPU Round-Robin Scheduling, Print Spooling ও Packet Buffering-এ কাজ করে Queue (বিশেষত Circular Queue)। BB Assistant Programmer, Combined Bank IT এবং BUET CSE সরকারি IT পরীক্ষায় Postfix/Prefix রূপান্তর ও মূল্যায়ন, Circular Queue শর্ত `(rear+1)%N`, Tower of Hanoi (`2ⁿ − 1`), Tail Recursion ও 2-Stack Queue ডিজাইন থেকে প্রতি বছর প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Stack ADT (Array & Linked List), Operations, Overflow & Underflow',
        body: 'Stack হলো একটি **LIFO (Last In, First Out)** ADT যেখানে ইনসার্ট (**push**) এবং ডিলিট (**pop**) উভয়ই কেবল এক প্রান্ত (**top**) দিয়ে ঘটে।',
        diagram: 'fig-it-stack-queue',
        bullets: [
          'Array-ভিত্তিক Stack (0-indexed, ধারণক্ষমতা N): শুরুতে `top = -1`। **Empty** শর্ত: `top == -1`; **Full (Overflow)** শর্ত: `top == N - 1`। `push(x)`: `stack[++top] = x`; `pop()`: `return stack[top--]` (সবই O(1)!)।',
          'Linked List-ভিত্তিক Stack: **Head** নোডকেই `top` ধরা হয়। `push` = Head-এ ইনসার্ট (**O(1)**), `pop` = Head ডিলিট (**O(1)**)। কোনো ফিক্সড সাইজ লিমিট নেই (কেবল Heap মেমোরি শেষ হলে Overflow), তবে প্রতিটি নোডে অতিরিক্ত একটি pointer ওভারহেড থাকে।',
          'Dynamic Array (e.g., C++ `vector` / Python `list`): সাইজ পূর্ণ হলে ধারণক্ষমতা দ্বিগুণ (2×) করে রি-অ্যালোকেশন করা হয়; ফলে `push`-এর Worst-case O(n) হলেও **Amortized Time Complexity O(1)**।',
          'মৌলিক অপারেশনসমূহের Complexity: `push`, `pop`, `peek/top`, `isEmpty`, `isFull`, `size` — সবকটিই **O(1)** সময় এবং অক্সিলিয়ারি স্পেস O(1)। নির্দিষ্ট একটি এলিমেন্ট সার্চ করতে O(n) সময় লাগে (এবং স্ট্যাক খালি করে আবার সাজাতে হয়)।',
          'উল্লেখযোগ্য প্রয়োগ: Undo/Redo (২টি স্ট্যাক), Browser Back/Forward (২টি স্ট্যাক), Balanced Parentheses, Infix→Postfix/Prefix, Backtracking, DFS এবং Compiler Syntax Parsing।',
          'Stack Permutation (Valid Pop Sequence): `1, 2, …, n` ক্রমে push করে প্রাপ্ত বৈধ pop sequence-এর সংখ্যা **n-তম Catalan Number** C_n = [[1|n+1]] C(2n, n)। যেমন n = 3 ⇒ 5টি বৈধ ক্রম (`3, 1, 2` অবৈধ কারণ 3 বের হওয়ার সময় 2, 1-এর ওপরে থাকে!)।'
        ]
      },
      {
        heading: 'Call Stack, Activation Records, Tail vs Non-Tail Recursion & Tower of Hanoi',
        body: 'প্রতিটি ফাংশন কল হলে অপারেটিং সিস্টেম রানটাইম **Call Stack**-এ একটি **Activation Record (Stack Frame)** তৈরি করে। রিকার্সন মূলত এই সিস্টেম স্ট্যাকেরই স্বয়ংক্রিয় ব্যবহার।',
        bullets: [
          'Activation Record (Stack Frame)-এর উপাদান: (১) Return Address (caller-এর পরের নির্দেশ), (২) Function Parameters/Arguments, (৩) Local Variables, (৪) Saved Registers / Frame Pointer (Base Pointer), এবং (৫) Dynamic/Static Link (Control/Access link) ও Return Value স্লট।',
          'Base Case ও Stack Overflow: রিকার্সনে সঠিক Base Case না থাকলে বা ডেপথ অতিরিক্ত বেশি হলে Call Stack পূর্ণ হয়ে **Stack Overflow Error** (Segmentation Fault / `RecursionError` — Python ডিফল্ট limit ≈ 1000) ঘটে।',
          'Non-Tail Recursion বনাম Tail Recursion: রিকার্সিভ কলটি ফাংশনের **সর্বশেষ অপারেশন** হলে (ফেরার পর আর কোনো গুণ/যোগ না থাকলে) তাকে **Tail Recursion** বলে। যেমন `return fact(n - 1, n * acc)` হলো Tail, কিন্তু `return n * fact(n - 1)` হলো **Non-Tail** (কারণ ফিরে এসে `n` দিয়ে গুণ করতে হয়!)।',
          'Tail Call Optimization (TCO): আধুনিক কম্পাইলার Tail Recursion-কে নতুন Stack Frame না বানিয়ে **O(1) স্পেসে লুপে (Jump)** রূপান্তর করতে পারে। C (`gcc -O2`) ও Scheme TCO সমর্থন করে, কিন্তু **Python ও Java বাইটকোড ডিফল্টভাবে TCO করে না**।',
          'Recursion বনাম Iteration: যেকোনো রিকার্সনকে একটি explicit Stack দিয়ে Iteration-এ রূপান্তর করা যায়। Iteration সাধারণত কম মেমোরি ও কম ফাংশন-কল ওভারহেড নেয়; তবে Tree/Graph DFS, Divide & Conquer ও Backtracking-এ Recursion বেশি স্বচ্ছ ও সংক্ষিপ্ত।',
          'Tower of Hanoi (3 Pegs, n Disks): রিকারেন্স **T(n) = 2 T(n − 1) + 1**, T(1) = 1 ⇒ ন্যূনতম মুভ সংখ্যা **T(n) = 2^n − 1**। সময় **O(2^n)**, কিন্তু Call Stack স্পেস কেবল **O(n)** (একসাথে সর্বোচ্চ nটি ফ্রেম স্ট্যাকে থাকে!)। n = 64 হলে 2^64 − 1 ≈ 1.84 × 10^19 মুভ।'
        ]
      },
      {
        heading: 'Infix → Postfix & Prefix Conversion (Precedence & Associativity)',
        body: 'মানুষ **Infix** (`A + B`) পড়তে অভ্যস্ত হলেও কম্পিউটার ব্র্যাকেট ও অগ্রাধিকার ঝামেলা ছাড়াই **Postfix (Reverse Polish Notation — RPN)** এবং **Prefix (Polish Notation)** একটিমাত্র স্ক্যানে O(n) সময়ে মূল্যায়ন করতে পারে।',
        bullets: [
          'অপারেটর Precedence ও Associativity (উচ্চ → নিম্ন): (১) ব্র্যাকেট `()` `[]` `{}`, (২) Exponent `^` (**Right-to-Left** associativity! তাই `2^3^2 = 2^(3^2) = 512`), (৩) `*`, `/`, `%` (Left-to-Right), (৪) `+`, `−` (Left-to-Right)।',
          'Infix → Postfix অ্যালগরিদম (Shunting-Yard): Operand এলে সরাসরি output-এ। `(` এলে stack-এ push। `)` এলে `(` না পাওয়া পর্যন্ত pop করে output-এ। Operator `op` এলে: stack top-এর precedence বেশি হলে **অথবা** সমান ও `op` **Left-Associative** হলে pop করে output-এ দাও; তারপর `op` push করো। শেষে বাকি সব pop করো।',
          'Right-Associative `^` নিয়ম (অতি গুরুত্বপূর্ণ ফাঁদ!): stack top-এ `^` থাকলে এবং নতুন `^` এলে **pop করবে না, বরং push করবে**! যেমন `A^B^C`-এর Postfix হলো `ABC^^` (ভুল: `AB^C^`)।',
          'Infix → Prefix (৩-ধাপের নির্ভুল ট্রিক): (১) পুরো Infix এক্সপ্রেশন উল্টে দাও এবং `(` ও `)` পরস্পর বদলে দাও, (২) উল্টানো স্ট্রিংয়ে Postfix অ্যালগরিদম চালাও — তবে **সমান precedence-এর ক্ষেত্রে Associativity নিয়ম উল্টে যায়** (`+ − * /` সমান হলে pop নয়, push; আর `^` সমান হলে pop!), (৩) প্রাপ্ত ফলাফল আবার উল্টে দাও।',
          'Postfix ও Prefix-এর সময় ও স্পেস: উভয় রূপান্তরে প্রতিটি টোকেন সর্বোচ্চ একবার push ও একবার pop হয় ⇒ Time **O(n)**, Auxiliary Stack Space **O(n)**।',
          'মূল্যায়ন (Evaluation) নিয়ম: **Postfix** স্ক্যান করো **বাম → ডান**; অপারেটর পেলে প্রথমে `b = pop()` (ডান অপারেন্ড), পরে `a = pop()` (বাম অপারেন্ড), তারপর `a op b` push করো! **Prefix** স্ক্যান করো **ডান → বাম**; অপারেটর পেলে প্রথমে `a = pop()` (বাম!), পরে `b = pop()` (ডান!), তারপর `a op b` push করো!'
        ]
      },
      {
        heading: 'Balanced Parentheses & Monotonic Stack Patterns',
        body: '**Monotonic Stack** হলো এমন একটি স্ট্যাক যার উপাদানগুলো সর্বদা Strictly/Non-Strictly ক্রমবর্ধমান বা হ্রাসমান থাকে। এটি অসংখ্য O(n²) অ্যারে সমস্যাকে **O(n)** সময়ে নামিয়ে আনে।',
        bullets: [
          'Balanced Parentheses ভ্যালিডেশন: `(`, `{`, `[` পেলে push করো; closing bracket পেলে stack খালি কি না বা top-এর জোড়া মিলেছে কি না যাচাই করে pop করো। স্ট্রিং শেষে stack খালি থাকলেই **Balanced** (Time O(n), Space O(n))।',
          'Next Greater Element (NGE): ডানদিকের প্রথম বড় উপাদান বের করতে একটি **Monotonic Decreasing Stack** (মান অথবা ইনডেক্স) ব্যবহার করো। বর্তমান উপাদান `arr[i]` stack top-এর চেয়ে বড় হলে pop করে `ans[topIdx] = arr[i]` সেট করো, শেষে `i` push করো।',
          'Stock Span Problem: প্রতিটি দিনের জন্য টানা পূর্ববর্তী কতটি দিনের দাম আজকের দামের `<=` ছিল, তা বের করতে **Monotonic Decreasing Stack** (ইনডেক্স স্টোর করে) ব্যবহার হয়: `span[i] = stack.empty() ? i + 1 : i - stack.top()`।',
          'Largest Rectangle in Histogram: একটি **Monotonic Increasing Stack** রাখো; অপেক্ষাকৃত ছোট বার এলে pop করো — ওই pop হওয়া বারটিই উচ্চতা `h = hist[top]`, প্রস্থ `w = stack.empty() ? i : i - stack.top() - 1`, ক্ষেত্রফল `h × w`।',
          'Amortized O(n) প্রমাণ: নেস্টেড `while` লুপ দেখে অনেকে ভুল করে O(n²) ভাবে! কিন্তু পুরো অ্যারে ট্রাভার্সালে প্রতিটি ইনডেক্স **ঠিক একবার push** এবং **সর্বোচ্চ একবার pop** হয় ⇒ মোট স্ট্যাক অপারেশন `≤ 2n` ⇒ **Time O(n)**!',
          'অন্যান্য পরীক্ষিত প্রয়োগ: Daily Temperatures, Trapping Rain Water (Monotonic Decreasing বা Two-Pointer), Remove K Digits এবং Min-Stack (`O(1)` সময়ে `getMin()` — দুটি স্ট্যাক অথবা এনকোডিং ট্রিক `2x − minVal`)।'
        ]
      },
      {
        heading: 'Queue ADT, Circular Queue & Double-Ended Queue (Deque)',
        body: 'Queue হলো একটি **FIFO (First In, First Out)** ADT যেখানে ইনসার্ট (**enqueue**) হয় **rear** প্রান্তে এবং ডিলিট (**dequeue**) হয় **front** প্রান্তে। সাধারণ Linear Array Queue-এর "False Full" সমস্যা দূর করতেই **Circular Queue** তৈরি করা হয়।',
        bullets: [
          'Linear Array Queue-এর সীমাবদ্ধতা: `rear == N - 1` হলেই Queue পূর্ণ দেখায় — এমনকি সামনে থেকে বহু উপাদান dequeue করে খালি করলেও (`front > 0`) সেই স্লটগুলো আর ব্যবহার করা যায় না (**False Overflow**)।',
          'Circular Queue (Modulo Wrap-Around): ইনডেক্স ঘুরিয়ে নিতে **modulo N** ব্যবহৃত হয়: `rear = (rear + 1) % N` এবং `front = (front + 1) % N`। সব অপারেশন (`enqueue`, `dequeue`, `peek`) **O(1)**।',
          'Full বনাম Empty শর্ত (ক্লাসিক ফাঁদ!): খালি ও পূর্ণ উভয় অবস্থায় `front == rear` হলে অস্পষ্টতা দেখা দেয়। তাই ২টি সমাধান: **(ক)** ১টি স্লট খালি রেখে **Full: `(rear + 1) % N == front`** (ব্যবহারযোগ্য ধারণক্ষমতা `N − 1`); অথবা **(খ)** আলাদা `count` ভ্যারিয়েবল রাখা (`Empty: count == 0`, `Full: count == N`, ব্যবহারযোগ্য ধারণক্ষমতা `N`)।',
          'Circular Queue-তে বর্তমান উপাদান সংখ্যা: সাধারণ ইনডেক্সে `size = (rear - front + N) % N` (যখন `front` প্রথম খালি/বৈধ স্লটে ও `rear` পরের ফাঁকা স্লটে); আর `front` ও `rear` উভয়ই বৈধ স্লটে থাকলে `(rear - front + N) % N + 1`।',
          'Linked List Queue: `front` (Head) ও `rear` (Tail) ২টি পয়েন্টার রাখলে `enqueue` (Tail-এ ইনসার্ট) ও `dequeue` (Head ডিলিট) উভয়ই **O(1)**। কেবল ১টি নোড ডিলিট করলে `rear = NULL` আপডেট করতে ভুলো না!',
          'Deque (Double-Ended Queue): উভয় প্রান্ত থেকেই ইনসার্ট ও ডিলিট O(1) — `pushFront`, `pushBack`, `popFront`, `popBack`। Doubly Linked List বা Circular Array দিয়ে বাস্তবায়িত; **Sliding Window Maximum** (Monotonic Deque, O(n)) ও Work-Stealing Scheduler-এ ব্যবহৃত।'
        ]
      },
      {
        heading: 'Priority Queue, Queue using 2 Stacks & Stack using 2 Queues',
        body: 'সাধারণ FIFO Queue-এর বদলে **অগ্রাধিকারের (Priority)** ভিত্তিতে ডিলিট করতে **Priority Queue** ব্যবহৃত হয়; আর সাক্ষাৎকার ও BUET লিখিত পরীক্ষায় Stack দিয়ে Queue ও Queue দিয়ে Stack বাস্তবায়ন অত্যন্ত জনপ্রিয়।',
        bullets: [
          'Priority Queue-এর বাস্তবায়ন তুলনা: (১) Unsorted Array — Insert O(1), Extract-Max O(n); (২) Sorted Array — Insert O(n), Extract-Max O(1); (৩) **Binary Heap** — Insert **O(log n)**, Extract-Max **O(log n)**, Peek **O(1)**, Build **O(n)** (সর্বোত্তম ব্যবহারিক পছন্দ!)।',
          'Queue using 2 Stacks (Method 1 — Amortized O(1)): `s1`-এ সবসময় **push** (`enqueue` = **O(1)**)। `dequeue` করার সময় `s2` খালি থাকলে `s1`-এর সব উপাদান pop করে `s2`-তে push করো, তারপর `s2.pop()`। প্রতিটি উপাদান `s1` থেকে `s2`-তে ঠিক একবারই যায় ⇒ **Amortized Dequeue O(1)** (Worst-case O(n))!',
          'Queue using 2 Stacks (Method 2 — Costly Enqueue): `enqueue`-এর সময় `s1 → s2`, নতুন উপাদান `s1`-এ push, তারপর `s2 → s1` ⇒ `enqueue` **O(n)**, কিন্তু `dequeue` ও `peek` গ্যারান্টিড **O(1)**।',
          'Stack using 2 Queues (`q1`, `q2`): Costly Push পদ্ধতিতে `q2`-তে নতুন `x` enqueue → `q1`-এর সব `q2`-তে transfer → `swap(q1, q2)` ⇒ `push` **O(n)**, `pop` **O(1)**। Costly Pop পদ্ধতিতে `push` **O(1)**, `pop` **O(n)** (শেষ ১টি বাদে সব সরানো)।',
          'Stack using **Single Queue** (Rotation Trick): `push(x)` করার সময় `x` enqueue করে পূর্ববর্তী `size − 1`টি উপাদান dequeue করে পেছনে enqueue করো ⇒ `push` **O(n)**, `pop` **O(1)**।',
          'অপারেটিং সিস্টেম ও নেটওয়ার্কে Queue: CPU **Round-Robin** Scheduling (Ready Queue), Disk I/O Queue, Printer Spooling, Router Packet Buffer (Tail-Drop / RED), Graph **BFS** এবং **Dijkstra / Prim / Huffman** (Priority Queue)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 5.1: Stack vs Queue vs Circular Queue vs Deque vs Priority Queue',
        headers: ['Structure', 'Discipline', 'Insert Time', 'Delete Time', 'Peek Time', 'Key Application'],
        rows: [
          ['Stack (Array/LL)', 'LIFO', 'O(1) at top', 'O(1) at top', 'O(1)', 'Call stack, DFS, Postfix eval'],
          ['Linear Array Queue', 'FIFO', 'O(1) at rear', 'O(1) at front', 'O(1)', 'Simple buffer (False Full issue)'],
          ['Circular Queue', 'FIFO (mod N)', 'O(1) wrap', 'O(1) wrap', 'O(1)', 'CPU Round-Robin, Ring Buffer'],
          ['Linked List Queue', 'FIFO', 'O(1) at tail', 'O(1) at head', 'O(1)', 'Dynamic job/print queue, BFS'],
          ['Deque (Circular/DLL)', 'Both ends', 'O(1) front/back', 'O(1) front/back', 'O(1)', 'Sliding Window Max, Stealing'],
          ['PQ (Unsorted Array)', 'Highest key', 'O(1)', 'O(n)', 'O(n)', 'Rarely extracted sets'],
          ['PQ (Sorted Array)', 'Highest key', 'O(n)', 'O(1)', 'O(1)', 'Frequent peeks, rare inserts'],
          ['PQ (Binary Heap)', 'Highest/Lowest', 'O(log n)', 'O(log n)', 'O(1)', 'Dijkstra, Prim, Huffman, OS']
        ]
      },
      {
        title: 'Table 5.2: Operator Precedence & Associativity for Infix Parsing',
        headers: ['Precedence', 'Operators', 'Associativity', 'On Equal Top (Postfix)', 'Example Meaning'],
        rows: [
          ['1 (Highest)', '( )  [ ]  { }', 'Inner-to-outer', 'Push ( / Pop until (', 'Overrides all operators'],
          ['2', 'Unary +, −, !, ~', 'Right-to-Left', 'Push without popping', '−(−x) evaluated inside-out'],
          ['3', '^  (Power / **)', 'Right-to-Left', 'Push (do NOT pop!)', '2^3^2 = 2^(3^2) = 512'],
          ['4', '*   /   %', 'Left-to-Right', 'Pop top, then push new', '12 / 3 * 2 = (12/3)*2 = 8'],
          ['5', '+   −', 'Left-to-Right', 'Pop top, then push new', '10 − 4 + 2 = (10−4)+2 = 8'],
          ['6', '<  <=  >  >=', 'Left-to-Right', 'Pop top, then push new', 'Relational comparisons'],
          ['7', '==   !=', 'Left-to-Right', 'Pop top, then push new', 'Equality checks'],
          ['8 (Lowest)', '&&  then  ||', 'Left-to-Right', 'Pop top, then push new', 'Logical AND binds before OR']
        ]
      },
      {
        title: 'Table 5.3: Queue-using-2-Stacks vs Stack-using-2-Queues & Recursion Bounds',
        headers: ['Variant / Problem', 'Push / Enqueue', 'Pop / Dequeue', 'Aux Space', 'Exam Note / Key Fact'],
        rows: [
          ['Queue via 2 Stacks (Lazy)', 'O(1)', 'Amortized O(1) / Worst O(n)', 'O(n)', 'Transfer s1→s2 only if s2 empty'],
          ['Queue via 2 Stacks (Eager)', 'O(n)', 'O(1) worst-case', 'O(n)', 'Always keeps front on s1 top'],
          ['Stack via 2 Queues (Eager)', 'O(n)', 'O(1)', 'O(n)', 'Push to q2, move q1→q2, swap'],
          ['Stack via 2 Queues (Lazy)', 'O(1)', 'O(n)', 'O(n)', 'Move n−1 items to q2 on pop'],
          ['Stack via 1 Queue', 'O(n)', 'O(1)', 'O(n)', 'Rotate n−1 items after push'],
          ['Tower of Hanoi (n disks)', '2^n − 1 moves', 'Time: O(2^n)', 'O(n) stack', 'T(n) = 2T(n−1) + 1'],
          ['Tail Recursion (w/ TCO)', 'O(1) frame reuse', 'Loop equivalent', 'O(1)', 'C gcc -O2 yes; Python/Java no'],
          ['Non-Tail Recursion', 'O(depth) frames', 'Unwind work done', 'O(depth)', 'e.g., return n * fact(n−1)']
        ]
      }
    ],
    formulas: [
      { name: 'Circular Queue Next Index', eq: 'next = (idx + 1) mod N  |  Full (1 empty slot): `(rear + 1) % N == front`', note: 'Wraps index around array size N' },
      { name: 'Circular Queue Current Size', eq: 'size = (rear − front + N) % N   (empty slot convention)', note: 'If count maintained: Full iff count = N' },
      { name: 'Tower of Hanoi Recurrence', eq: 'T(n) = 2 T(n − 1) + 1,  T(1) = 1  ⇒  T(n) = 2^n − 1', note: 'Time O(2^n); Call Stack Space O(n)' },
      { name: 'Valid Stack Permutations (Catalan)', eq: 'C_n = [[(2n)!|(n + 1)! n!]] = [[1|n + 1]] C(2n, n)', note: 'n=3 ⇒ 5, n=4 ⇒ 14 valid sequences' },
      { name: 'Min Stacks/Queues Transfer Count', eq: 'Total moves for n enq + m deq (2-stack queue) ≤ 3n', note: 'Amortized O(1) per operation' },
      { name: 'Array Stack Overflow / Underflow', eq: 'Empty: top = −1  |  Full: top = N − 1  |  Size = top + 1', note: '0-indexed array of capacity N' },
      { name: 'Histogram Rectangle Area', eq: 'Area = h × w,   w = i − stack_top − 1  (or i if empty)', note: 'Monotonic increasing index stack' },
      { name: 'Stock Span Formula', eq: 'span(i) = i − prevGreaterIdx   (or i + 1 if stack empty)', note: 'Monotonic decreasing index stack' },
      { name: 'Postfix Binary Operation Order', eq: 'b = pop(),  a = pop()  ⇒  push(a op b)', note: 'Order matters for −, /, %, ^!' },
      { name: 'Call Stack Memory Bound', eq: 'Total Stack Space = maxRecursionDepth × sizeof(Frame)', note: 'Tail call with TCO reduces depth to 1' }
    ],
    workedExamples: [
      {
        title: 'Example 5.1: Infix → Postfix Conversion with Right-Associative Power (^)',
        problem: 'Convert the infix expression `A + (B * C − (D / E ^ F) * G) * H` to Postfix (RPN) using a stack. Also show why `A ^ B ^ C` produces `ABC^^` instead of `AB^C^`.',
        diagram: 'fig-it-stack-queue',
        steps: `Given Infix: \`A + (B * C − (D / E ^ F) * G) * H\`

Step 1 (Scan Left → Right, tracking Stack & Output):
• \`A\` → Output: \`A\` | Stack: empty
• \`+\` → Stack: \`+\`
• \`(\` → Stack: \`+ (\`
• \`B\` → Output: \`AB\`
• \`*\` → Stack: \`+ ( *\`
• \`C\` → Output: \`ABC\`
• \`−\` → \`*\` ≥ \`−\` so pop \`*\`, push \`−\` → Output: \`ABC*\` | Stack: \`+ ( −\`
• \`(\` → Stack: \`+ ( − (\`
• \`D\` → Output: \`ABC*D\`
• \`/\` → Stack: \`+ ( − ( /\`
• \`E\` → Output: \`ABC*DE\`
• \`^\` → higher than \`/\`, push → Stack: \`+ ( − ( / ^\`
• \`F\` → Output: \`ABC*DEF\`
• \`)\` → pop until \`(\`: pop \`^\`, pop \`/\` → Output: \`ABC*DEF^/\` | Stack: \`+ ( −\`
• \`*\` → higher than \`−\`, push → Stack: \`+ ( − *\`
• \`G\` → Output: \`ABC*DEF^/G\`
• \`)\` → pop until \`(\`: pop \`*\`, pop \`−\` → Output: \`ABC*DEF^/G*−\` | Stack: \`+\`
• \`*\` → higher than \`+\`, push → Stack: \`+ *\`
• \`H\` → Output: \`ABC*DEF^/G*−H\`

Step 2 (End of Input — Pop All Remaining):
Pop \`*\`, then pop \`+\` → Output: \`ABC*DEF^/G*−H*+\`

Step 3 (Right-Associative \`^\` Check):
For \`A ^ B ^ C\`: when the second \`^\` arrives and stack top is \`^\`, because \`^\` is **right-associative**, we do **NOT** pop — we push! So both \`^\` pop at the end ⇒ ==\`ABC^^\`== (meaning \`A^(B^C)\`).

Answer: Postfix = ==\`ABC*DEF^/G*−H*+\`==`,
        shortcut: 'সমান অগ্রাধিকার হলে `+ − * /` pop করে push করো (Left-assoc), কিন্তু `^` হলে pop না করে সরাসরি push করো (Right-assoc)!'
      },
      {
        title: 'Example 5.2: Postfix & Prefix Expression Evaluation (Operand Order Check)',
        problem: 'Part (a): Evaluate the Postfix expression `6 2 3 + − 3 8 2 / + * 2 ^ 3 +`. Part (b): Evaluate the Prefix expression `− + * 2 3 * 5 4 9`.',
        steps: `Part (a) — Postfix (Scan Left → Right; pop b then a, compute \`a op b\`):
• Push \`6, 2, 3\` → Stack: [6, 2, 3]
• \`+\`: b=3, a=2 ⇒ \`2 + 3 = 5\` → Stack: [6, 5]
• \`−\`: b=5, a=6 ⇒ \`6 − 5 = 1\` → Stack: [1]
• Push \`3, 8, 2\` → Stack: [1, 3, 8, 2]
• \`/\`: b=2, a=8 ⇒ \`8 / 2 = 4\` → Stack: [1, 3, 4]
• \`+\`: b=4, a=3 ⇒ \`3 + 4 = 7\` → Stack: [1, 7]
• \`*\`: b=7, a=1 ⇒ \`1 * 7 = 7\` → Stack: [7]
• Push \`2\` → Stack: [7, 2]
• \`^\`: b=2, a=7 ⇒ \`7^2 = 49\` → Stack: [49]
• Push \`3\` → Stack: [49, 3]
• \`+\`: b=3, a=49 ⇒ \`49 + 3 = 52\` → Stack: [52]
Result (a): ==52==

Part (b) — Prefix (Scan Right → Left; pop a then b, compute \`a op b\`):
Tokens from right: \`9, 4, 5, *, 3, 2, *, +, −\`
• Push \`9, 4, 5\` → Stack: [9, 4, 5]
• \`*\`: a=5, b=4 ⇒ \`5 * 4 = 20\` → Stack: [9, 20]
• Push \`3, 2\` → Stack: [9, 20, 3, 2]
• \`*\`: a=2, b=3 ⇒ \`2 * 3 = 6\` → Stack: [9, 20, 6]
• \`+\`: a=6, b=20 ⇒ \`6 + 20 = 26\` → Stack: [9, 26]
• \`−\`: a=26, b=9 ⇒ \`26 − 9 = 17\` → Stack: [17]
Result (b): ==17==

Answer: (a) ==52==, (b) ==17==`,
        shortcut: 'ভুল এড়াতে মনে রাখো: Postfix-এ প্রথম pop = ডান (`b`), তাই `a − b = second − first`। Prefix-এ ডান থেকে স্ক্যান করে প্রথম pop = বাম (`a`), তাই `a − b = first − second`!'
      },
      {
        title: 'Example 5.3: Circular Queue (N = 5) Wrap-Around Trace',
        problem: 'A circular queue uses an array of size N = 5 with initial `front = 0`, `rear = 0` (leaving 1 slot empty so Full iff `(rear + 1) % 5 == front`). Trace: Enq(10), Enq(20), Enq(30), Enq(40), Enq(50), Deq(), Deq(), Enq(60), Enq(70). Report `front`, `rear`, and stored elements after the sequence.',
        steps: `Convention: enqueue writes to \`Q[rear]\` then \`rear = (rear + 1) % 5\`; dequeue reads \`Q[front]\` then \`front = (front + 1) % 5\`. Max capacity = \`N − 1 = 4\`.

Step 1 (Four Enqueues):
• Start: \`front = 0, rear = 0\` (Empty)
• Enq(10): \`Q[0]=10, rear=1\`
• Enq(20): \`Q[1]=20, rear=2\`
• Enq(30): \`Q[2]=30, rear=3\`
• Enq(40): \`Q[3]=40, rear=4\`

Step 2 (Attempt Enq(50)):
Check Full: \`(rear + 1) % 5 = (4 + 1) % 5 = 0 == front\` ⇒ **Queue Overflow!** (50 rejected, 4th slot kept as sentinel gap)

Step 3 (Two Dequeues):
• Deq() → returns \`10\`, \`front = (0 + 1) % 5 = 1\`
• Deq() → returns \`20\`, \`front = (1 + 1) % 5 = 2\`

Step 4 (Wrap-Around Enqueues):
• Enq(60): \`Q[4] = 60\`, \`rear = (4 + 1) % 5 = 0\` (wrapped to 0!)
• Enq(70): \`(0 + 1) % 5 = 1 ≠ front(2)\` ⇒ OK! \`Q[0] = 70\`, \`rear = 1\`

Step 5 (Final State Verification):
\`front = 2, rear = 1\`
Size = \`(1 − 2 + 5) % 5 = 4\` (Full again! \`(1 + 1) % 5 = 2 == front\`)
FIFO Order (starting from front=2): \`Q[2]=30, Q[3]=40, Q[4]=60, Q[0]=70\`

Answer: \`front = ==2==, rear = ==1==\`, Queue = ==[30, 40, 60, 70]== (50 caused Overflow)`,
        shortcut: 'Circular Queue-তে `front` ও `rear`-এর মধ্যে wrap-around থাকলেও `size = (rear − front + N) % N` সর্বদা নির্ভুল মান দেয়!'
      },
      {
        title: 'Example 5.4: Monotonic Stack — Next Greater Element & Largest Histogram Rectangle',
        problem: 'Part (a): Find the Next Greater Element (to the right) for `[4, 5, 2, 10, 8]` in O(n) using a monotonic stack. Part (b): Find the Largest Rectangle Area in Histogram `[2, 1, 5, 6, 2, 3]` in O(n).',
        steps: `Part (a) — Next Greater Element (Monotonic Decreasing Stack of indices):
Initialize \`ans = [−1, −1, −1, −1, −1]\`, Stack = []
• i=0 (val 4): push 0 → Stack: [0(4)]
• i=1 (val 5): 5 > 4 ⇒ pop 0, \`ans[0] = 5\`; push 1 → Stack: [1(5)]
• i=2 (val 2): 2 ≤ 5 ⇒ push 2 → Stack: [1(5), 2(2)]
• i=3 (val 10): 10 > 2 ⇒ pop 2, \`ans[2] = 10\`; 10 > 5 ⇒ pop 1, \`ans[1] = 10\`; push 3 → Stack: [3(10)]
• i=4 (val 8): 8 ≤ 10 ⇒ push 4 → Stack: [3(10), 4(8)]
Remaining indices (3, 4) have no greater element → stay \`−1\`.
Result (a): ==\`[5, 10, 10, −1, −1]\`==

Part (b) — Largest Rectangle in Histogram \`[2, 1, 5, 6, 2, 3]\` (Monotonic Increasing Stack, sentinel 0 at i=6):
• i=0 (h=2): push 0 → Stack: [0]
• i=1 (h=1): 1 < 2 ⇒ pop 0 (h=2, stack empty ⇒ w=1, area=2); push 1 → Stack: [1]
• i=2 (h=5): push 2 → Stack: [1, 2]
• i=3 (h=6): push 3 → Stack: [1, 2, 3]
• i=4 (h=2):
  – 2 < 6 ⇒ pop 3 (h=6, new top=2 ⇒ w = 4−2−1 = 1, area = 6)
  – 2 < 5 ⇒ pop 2 (h=5, new top=1 ⇒ w = 4−1−1 = 2, area = ==10==)
  – push 4 → Stack: [1, 4]
• i=5 (h=3): push 5 → Stack: [1, 4, 5]
• i=6 (sentinel h=0):
  – pop 5 (h=3, top=4 ⇒ w=1, area=3)
  – pop 4 (h=2, top=1 ⇒ w=6−1−1=4, area=8)
  – pop 1 (h=1, empty ⇒ w=6, area=6)
Max Area = max(2, 6, 10, 3, 8, 6) = ==10==

Answer: (a) ==\`[5, 10, 10, −1, −1]\`==, (b) Max Area = ==10== (bars 5 and 6, width 2 × height 5)`,
        shortcut: 'Histogram-এ শেষে একটি কাল্পনিক `0` উচ্চতার বার (sentinel) যোগ করলে স্ট্যাকের বাকি সব ইনডেক্স একই লুপেই pop হয়ে হিসাব শেষ হয়ে যায়!'
      },
      {
        title: 'Example 5.5: Tower of Hanoi (n = 4) Moves, Call Stack Depth & Tail Recursion',
        problem: 'For Tower of Hanoi with n = 4 disks, compute (a) the exact minimum number of moves, (b) the maximum number of active stack frames on the call stack at any instant, and (c) the disk moved on move #8 (the middle move). Also convert recursive factorial into a tail-recursive form.',
        steps: `Part (a) — Minimum Moves:
Formula: \`T(n) = 2^n − 1\`
For n = 4: \`T(4) = 2^4 − 1 = 16 − 1\` = ==15 moves==
Check recurrence: T(1)=1, T(2)=3, T(3)=7, T(4)=2(7)+1=15 ✓

Part (b) — Maximum Call Stack Depth:
Recurrence calls \`TOH(n−1)\` first, returns, prints 1 move, then calls \`TOH(n−1)\` again (the first frame is already popped before the second starts!).
So maximum simultaneous stack frames = \`n\` (or \`n + 1\` counting base case \`n == 0\`):
For n = 4 ⇒ Depth = ==4== (Space Complexity = **O(n)**, NOT O(2^n)!)

Part (c) — Move #8 (Middle Move):
The 15 moves consist of: 7 moves (\`T(3)\`) moving top 3 disks A → B, then **1 move (#8)** moving largest **Disk 4** from **A → C**, then 7 moves moving top 3 disks B → C.
Middle move (#8) = ==Disk 4: Source (A) → Destination (C)==

Tail-Recursive Factorial Conversion:
Non-Tail: \`fact(n): return 1 if n<=1 else n * fact(n-1)\` (multiplies AFTER return → needs O(n) frames)
Tail-Recursive: \`factTail(n, acc=1): return acc if n<=1 else factTail(n-1, n*acc)\` (last action is the recursive call → TCO reduces space to ==O(1)==)

Answer: (a) ==15==, (b) ==4 frames (O(n))==, (c) ==Disk 4 from A to C==`,
        shortcut: 'Tower of Hanoi-এর Time Complexity **O(2^n)** কিন্তু Auxiliary Call Stack Space কেবল **O(n)**! এবং ঠিক মধ্যবর্তী মুভে (2^(n−1)-তম মুভে) সর্ববৃহৎ ডিস্কটি Source → Destination-এ যায়।'
      }
    ],
    setterTraps: [
      'Tower of Hanoi স্পেস ফাঁদ: Time Complexity O(2^n) দেখে অনেকেই Space-ও O(2^n) দাগিয়ে দেয়! কিন্তু প্রথম রিকার্সিভ কল শেষ হয়ে পপ হওয়ার পর দ্বিতীয় কলটি শুরু হয়, তাই সর্বোচ্চ কল স্ট্যাক ডেপথ কেবল O(n)!',
      'Right-Associative Power (^) ফাঁদ: Infix → Postfix করার সময় stack-এর top-এ ^ থাকলে এবং নতুন ^ এলে pop করবে না, push করবে! তাই A^B^C-এর Postfix হবে ABC^^ (AB^C^ নয়)। এবং 2^3^2 = 512, 64 নয়!',
      'Postfix বনাম Prefix Pop Order ফাঁদ: Postfix মূল্যায়নে প্রথম pop হলো ডান অপারেন্ড (b), দ্বিতীয় pop বাম (a) — তাই বিয়োগ/ভাগ হবে (second − first)। Prefix-এ ডান থেকে স্ক্যান করলে প্রথম pop হলো বাম (a) — তাই (first − second)!',
      'Circular Queue Full শর্ত ফাঁদ: `rear == N - 1` হলো Linear Queue-এর শর্ত, Circular Queue-এর নয়! Circular Queue-তে 1 স্লট খালি রেখে Full হলো `(rear + 1) % N == front`, তখন ধারণক্ষমতা N−1 (N নয়)।',
      'Monotonic Stack Complexity ফাঁদ: `for` লুপের ভেতরে `while` লুপ দেখে পরীক্ষার্থীরা O(n²) লিখে ফেলে! প্রতিটি এলিমেন্ট একবার push ও সর্বোচ্চ একবার pop হয় বলে মোট কাজ ≤ 2n ⇒ Time O(n) amortized।',
      'Tail Recursion ও Java/Python ফাঁদ: Python এবং Java bytecode ডিফল্টভাবে Tail Call Optimization (TCO) করে না — তাই Tail-recursive লিখলেও বড় n-এ সেখানে StackOverflowError/RecursionError হয়!'
    ],
    uncommonFramework: 'যেকোনো আনকমন Stack/Queue/Recursion পরীক্ষামূলক সমস্যায় ৪ ধাপে এগোও: (১) অ্যাক্সেস প্যাটার্ন চেনো — শেষটি আগে দরকার (undo, nesting, backtrack, previous/next element) ⇒ Stack বা Monotonic Stack; ক্রম বজায় রাখা বা shortest-step level traversal ⇒ Queue/Deque; (২) এক্সপ্রেশন পার্সিংয়ে আগে Precedence ও Associativity (বিশেষত right-assoc `^`) লিখে নাও, তারপর স্ট্যাক ট্রেস টেবিল বানাও (Token | Stack | Output); (৩) Queue/Buffer সমস্যায় modulo N index wrap-around ও ১টি sentinel স্লট বনাম `count` কনভেনশন স্পষ্ট করে দাও; (৪) রিকার্সন প্রশ্নে Time (মোট কল নোড) এবং Space (সর্বোচ্চ একসাথে সক্রিয় ফ্রেম = গাছের উচ্চতা) আলাদা করে হিসাব করো, এবং প্রতিটি স্ট্যাক অপারেশনের amortized কস্ট যাচাই করো।',
    mcqs: [
      {
        q: 'Which of the following pop sequences CANNOT be obtained from a stack when pushing 1, 2, 3, 4 in order?',
        options: ['3, 4, 2, 1', '4, 3, 2, 1', '2, 4, 1, 3', '1, 3, 2, 4'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '2, 4, 1, 3 সম্ভব নয়: 2 বের হওয়ার পর 3 ও 4 push করে 4 বের করা হলো — তখন স্ট্যাকে [1, 3] থাকে (top = 3)। তাই 3-এর আগে 1 বের হতে পারে না! সঠিক উত্তর: ==2, 4, 1, 3=='
      },
      {
        q: 'The total number of valid stack permutations achievable by pushing 4 distinct elements in fixed order is:',
        options: ['12', '14', '16', '24'],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'Valid stack permutations = n-তম Catalan Number:\nC_4 = [[(2×4)!|(4+1)! × 4!]] = [[8!|5! × 4!]] = [[40320|120 × 24]] = [[336|24]] = ==14=='
      },
      {
        q: 'What is the postfix form of the infix expression A ^ B ^ C * D + E?',
        options: ['AB^C^D*E+', 'ABC^^D*E+', 'ABC^D^*E+', 'AB^CD^*E+'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`^` হলো Right-Associative ⇒ `A ^ B ^ C` = `A ^ (B ^ C)` → `ABC^^`।\nএরপর `* D` → `ABC^^D*`, শেষে `+ E` → ==`ABC^^D*E+`=='
      },
      {
        q: 'What is the value of the postfix expression: 5 3 + 6 2 / * 3 5 * + ?',
        options: ['39', '29', '41', '34'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ধাপ ১: `5 3 +` = 8\nধাপ ২: `6 2 /` = 3\nধাপ ৩: `8 3 *` = 24\nধাপ ৪: `3 5 *` = 15\nধাপ ৫: `24 15 +` = ==39=='
      },
      {
        q: 'Evaluate the prefix expression: − + 8 * 2 3 / 12 4.',
        options: ['11', '14', '17', '5'],
        ans: 0,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'ডান → বাম স্ক্যান:\n• `12 / 4 = 3`\n• `2 * 3 = 6`\n• `8 + 6 = 14`\n• `14 − 3` = ==11=='
      },
      {
        q: 'In a circular queue of array size N (leaving one slot empty to distinguish full from empty), the FULL condition is:',
        options: ['rear == N − 1', '(rear + 1) % N == front', 'rear == front', 'front == (rear − 1) % N'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '১টি স্লট খালি রাখলে `front == rear` মানে Empty, আর `rear`-এর ঠিক পরের মডিউলো স্লটটি `front` হলেই Full:\n==`(rear + 1) % N == front`=='
      },
      {
        q: 'The minimum number of moves required to solve the Tower of Hanoi problem with 5 disks (3 pegs) is:',
        options: ['15', '25', '31', '63'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সূত্র: T(n) = 2^n − 1\nT(5) = 2^5 − 1 = 32 − 1 = ==31=='
      },
      {
        q: 'What are the time and auxiliary space complexities of the standard recursive Tower of Hanoi algorithm for n disks?',
        options: ['Time O(2^n), Space O(2^n)', 'Time O(2^n), Space O(n)', 'Time O(n^2), Space O(n)', 'Time O(n log n), Space O(log n)'],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'মোট কল সংখ্যা = 2^(n+1) − 1 ⇒ Time = O(2^n)।\nতবে কল স্ট্যাকে একসাথে সর্বোচ্চ nটি ফ্রেম থাকে ⇒ Space = ==O(n)==।'
      },
      {
        q: 'Which of the following items is NOT stored inside a function’s Activation Record (Stack Frame) on the call stack?',
        options: ['Return address', 'Local variables', 'Function parameters', 'Dynamically allocated heap blocks (malloc/new)'],
        ans: 3,
        tag: 'PGCB/BPDB IT',
        examTag: 'PGCB/BPDB IT',
        exp: '`malloc`/`new` দ্বারা তৈরি অবজেক্টগুলো **Heap**-এ থাকে; Stack Frame-এ কেবল তার pointer থাকতে পারে, পুরো block-টি নয়। সঠিক উত্তর: ==Dynamically allocated heap blocks=='
      },
      {
        q: 'Which of the following statements about Tail Call Optimization (TCO) is TRUE?',
        options: [
          'It reduces time complexity from O(n) to O(log n)',
          'It allows a tail-recursive function to run in O(1) stack space by reusing the current frame',
          'Python’s CPython interpreter enables TCO by default',
          'return n * fact(n − 1) is tail-recursive'
        ],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'TCO বর্তমান Stack Frame পুনরায় ব্যবহার করে স্পেস O(n) থেকে ==O(1)== করে (Time অপরিবর্তিত O(n) থাকে)। Python TCO করে না এবং `n * fact(n−1)` হলো Non-Tail।'
      },
      {
        q: 'What is the amortized time complexity of Dequeue when implementing a FIFO Queue using 2 stacks (push always to s1; pop from s2, transferring s1→s2 only when s2 is empty)?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'প্রতিটি উপাদান একবার s1-এ push, একবার s1→s2 transfer, এবং একবার s2 থেকে pop হয় (মোট 3 ধাপ/উপাদান)।\nAmortized cost per dequeue = [[3n|n]] = ==O(1)== (যদিও worst-case একক dequeue O(n))।'
      },
      {
        q: 'To implement a Stack using 2 queues where pop() must be O(1), what is the worst-case time complexity of push()?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'নতুন উপাদানটি `q2`-তে রেখে `q1`-এর সব nটি উপাদান `q2`-তে স্থানান্তর করে swap করতে হয়, যাতে সর্বশেষ উপাদানটি সামনে থাকে ⇒ push() = ==O(n)==, pop() = O(1)।'
      },
      {
        q: 'A circular queue of size 7 has front = 5 and rear = 2 (next free slot convention). How many elements are currently in the queue?',
        options: ['3', '4', '5', '2'],
        ans: 1,
        tag: 'BCC/BTCL IT',
        examTag: 'BCC/BTCL IT',
        exp: 'সূত্র: size = (rear − front + N) % N\n= (2 − 5 + 7) % 7 = 4 % 7 = ==4== (স্লট 5, 6, 0, 1)।'
      },
      {
        q: 'Which data structure finds the Next Greater Element for every item in an array of length n in O(n) time?',
        options: ['Binary Heap', 'Monotonic Stack', 'Linear Queue', 'Adjacency Matrix'],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'একটি **Monotonic Decreasing Stack** ব্যবহার করে প্রতিটি উপাদান ঠিক একবার push ও সর্বোচ্চ একবার pop হয় ⇒ মোট সময় ==O(n)==।'
      },
      {
        q: 'What is the maximum area of a rectangle in the histogram with bar heights [2, 1, 5, 6, 2, 3]?',
        options: ['8', '9', '10', '12'],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'ইনডেক্স 2 ও 3-এ বারের উচ্চতা 5 ও 6 ⇒ সাধারণ উচ্চতা min(5, 6) = 5 এবং প্রস্থ = 2।\nArea = 5 × 2 = ==10=='
      },
      {
        q: 'Which of the following is the prefix form of (A + B) * (C − D)?',
        options: ['+AB*−CD', '*+AB−CD', 'AB+CD−*', '*+−ABCD'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`(A + B)` → `+AB`; `(C − D)` → `−CD`; দুটির মাঝে `*` সামনে বসবে ⇒ ==`*+AB−CD`=='
      },
      {
        q: 'What is the value of the arithmetic expression 2 ^ 3 ^ 2 in standard math and right-associative parsing?',
        options: ['64', '128', '512', '256'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Exponentiation (`^`) হলো Right-Associative:\n2^3^2 = 2^(3^2) = 2^9 = ==512== (ভুল: (2^3)^2 = 64)।'
      },
      {
        q: 'Which data structure is best suited for solving the Sliding Window Maximum problem on an array of size n and window k in O(n) time?',
        options: ['Stack', 'Circular Queue', 'Monotonic Deque', 'Unsorted Priority Queue'],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'উইন্ডো থেকে বেরিয়ে যাওয়া উপাদান front থেকে এবং নতুন উপাদানের চেয়ে ছোটগুলো back থেকে সরাতে **Monotonic Deque** লাগে ⇒ Time ==O(n)==।'
      },
      {
        q: 'The minimum number of stacks required to implement a FIFO queue (without recursion) is:',
        options: ['1', '2', '3', 'Depends on queue size'],
        ans: 1,
        tag: 'PGCB/BPDB IT',
        examTag: 'PGCB/BPDB IT',
        exp: 'LIFO-কে দুবার উল্টালে FIFO হয় — তাই ২টি স্ট্যাক (`s1`, `s2`) ন্যূনতম প্রয়োজন (রিকার্সন ছাড়া)। সঠিক উত্তর: ==2=='
      },
      {
        q: 'For balanced parenthesis checking on a string containing (, ), {, }, [, ] of length n, which case fails even though count of opening equals count of closing?',
        options: ['{[()]}', '()[]{}', '([)]', '((()))'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`([)]`-এ `(` ও `)` সমান এবং `[` ও `]` সমান, কিন্তু `)` আসার সময় stack-এর top-এ `[` থাকে — জোড়া মেলে না! তাই শুধু counter যথেষ্ট নয়, Stack জরুরি। উত্তর: ==`([)]`=='
      }
    ],
    written: [
      {
        q: 'Write the complete Shunting-Yard algorithm (step-by-step pseudocode) to convert an Infix expression (including parentheses and right-associative `^`) into Postfix form. Trace it step-by-step on `K + L - M * N + (O ^ P) * W / U / V * T + Q`.',
        marks: 15,
        diagram: 'fig-it-stack-queue',
        framework: '১) Precedence ও Associativity টেবিল → ২) Shunting-Yard Pseudocode (right-assoc `^` শর্তসহ) → ৩) পূর্ণ স্ট্যাক ট্রেস টেবিল → ৪) O(n) Time/Space বিশ্লেষণ',
        modelAnswer: `Step 1 (Precedence & Associativity Rules):
• \`^\` → prec = 3, **Right-Associative**
• \`*\`, \`/\` → prec = 2, Left-Associative
• \`+\`, \`−\` → prec = 1, Left-Associative

Step 2 (Pseudocode):
\`function infixToPostfix(expr):\`
  \`st = empty Stack; out = []\`
  \`for token in expr:\`
    \`if isOperand(token): out.append(token)\`
    \`else if token == '(': st.push(token)\`
    \`else if token == ')':\`
      \`while st.top() != '(': out.append(st.pop())\`
      \`st.pop()  // discard '('\`
    \`else:  // operator\`
      \`while !st.empty() and st.top() != '(' and\`
            \`(prec(st.top()) > prec(token) or (prec(st.top()) == prec(token) and token != '^')):\`
        \`out.append(st.pop())\`
      \`st.push(token)\`
  \`while !st.empty(): out.append(st.pop())\`
  \`return out\`

Step 3 (Key Trace Milestones on \`K + L − M * N + (O ^ P) * W / U / V * T + Q\`):
• After \`K + L\`: out = \`KL\`, st = \`+\`
• On \`−\`: pop \`+\`, push \`−\` → out = \`KL+\`, st = \`−\`
• After \`M * N\`: out = \`KL+MN\`, st = \`− *\`
• On \`+\`: pop \`*\`, pop \`−\`, push \`+\` → out = \`KL+MN*−\`, st = \`+\`
• After \`(O ^ P)\`: pop \`^\`, discard \`(\` → out = \`KL+MN*−OP^\`, st = \`+\`
• On \`* W\`: out = \`KL+MN*−OP^W\`, st = \`+ *\`
• On \`/ U\`: pop \`*\` (equal left-assoc), push \`/\` → out = \`KL+MN*−OP^W*\`, st = \`+ /\`
• On \`/ V\`: pop \`/\` (equal left-assoc), push \`/\` → out = \`KL+MN*−OP^W*U/\`, st = \`+ /\`
• On \`* T\`: pop \`/\`, push \`*\` → out = \`KL+MN*−OP^W*U/V/\`, st = \`+ *\`
• On \`+ Q\`: pop \`*\`, pop \`+\`, push \`+\` → out = \`KL+MN*−OP^W*U/V/T*+Q\`, st = \`+\`
• End: pop \`+\` → ==\`KL+MN*−OP^W*U/V/T*+Q+\`==

Step 4 (Complexity):
প্রতিটি টোকেন সর্বোচ্চ একবার push ও একবার pop ⇒ **Time: O(n), Space: O(n)**।`
      },
      {
        q: 'Design and implement a Queue using two Stacks (C/C++/Java/Python-style pseudocode) with Amortized O(1) Dequeue. Formally prove why a sequence of m enqueue and dequeue operations takes O(m) total time using the Potential or Accounting method.',
        marks: 10,
        framework: '১) ডেটা স্ট্রাকচার (`s1`, `s2`) → ২) `enqueue`, `dequeue`, `peek` কোড → ৩) FIFO সঠিকতা → ৪) Accounting Method দিয়ে Amortized O(1) প্রমাণ',
        modelAnswer: `Step 1 (Implementation — Lazy Transfer):
\`class MyQueue:\`
  \`s1 = Stack()   // inbox stack (for enqueue)\`
  \`s2 = Stack()   // outbox stack (for dequeue/peek)\`

  \`enqueue(x):\`
    \`s1.push(x)   // O(1)\`

  \`_transfer():\`
    \`if s2.empty():\`
      \`while !s1.empty(): s2.push(s1.pop())\`

  \`dequeue():\`
    \`_transfer()\`
    \`if s2.empty(): error "Underflow"\`
    \`return s2.pop()\`

  \`peek():\`
    \`_transfer()\`
    \`return s2.top()\`

Step 2 (FIFO Correctness):
\`s1\`-এ উপাদানগুলো (oldest bottom → newest top) থাকে। \`_transfer()\` চালালে ক্রমটি উল্টে \`s2\`-তে (oldest top → newest bottom) চলে যায়। ফলে \`s2.pop()\` সর্বদা সবচেয়ে পুরাতন উপাদান দেয়; আর \`s2\` খালি না হওয়া পর্যন্ত পুনরায় transfer না করায় আগের পুরাতনগুলোই আগে বের হয়!

Step 3 (Amortized O(1) Proof — Accounting Method):
প্রতিটি \`enqueue(x)\`-এ **3 credits** চার্জ করো:
• 1 credit: \`s1.push(x)\` পরিশোধে।
• 2 credits: \`x\`-এর ওপর সঞ্চিত (stored on element \`x\`)।
পরবর্তীতে যখন \`x\`-কে \`s1\` থেকে \`s2\`-তে সরানো হবে: 1 credit \`s1.pop()\`-এ এবং 1 credit \`s2.push()\`-এ খরচ হবে (ব্যালেন্স = 0)!
প্রতিটি \`dequeue()\`-এ **1 credit** চার্জ করো: \`s2.pop()\` পরিশোধে।
যেহেতু কোনো উপাদানের credit কখনো ঋণাত্মক হয় না, তাই mটি অপারেশনের মোট প্রকৃত খরচ **≤ 3m = O(m)**।
∴ Amortized cost per operation = [[O(m)|m]] = ==O(1)== ✓`
      },
      {
        q: 'What is a Circular Queue and why is it preferred over a Linear Array Queue? Implement `enqueue`, `dequeue`, `isFull`, `isEmpty`, and `size` for a Circular Queue of capacity N using a `count` variable as well as the `(N − 1)`-slot convention. Compare both.',
        marks: 10,
        framework: '১) False Overflow সমস্যা → ২) Modulo Wrap-around → ৩) `count` বনাম `1-empty-slot` কোড → ৪) তুলনামূলক সারসংক্ষেপ',
        modelAnswer: `Step 1 (Why Circular Queue?):
Linear Array Queue-তে \`rear == N − 1\` হলেই Overflow হয় — এমনকি সামনে থেকে অনেক dequeue হয়ে \`0 .. front−1\` খালি থাকলেও (**False Overflow**)। Circular Queue-তে \`% N\` wrap-around ব্যবহার করে খালি হওয়া সামনের স্লটগুলো পুনর্ব্যবহার করা হয়, ফলে প্রতিটি অপারেশন O(1) থাকে এবং মেমোরি নষ্ট হয় না।

Step 2 (Implementation A — Using \`count\` variable, Full capacity = N):
\`front = 0, rear = 0, count = 0\`
\`isEmpty(): return count == 0\`
\`isFull():  return count == N\`
\`size():    return count\`
\`enqueue(x):\`
  \`if isFull(): error "Overflow"\`
  \`Q[rear] = x; rear = (rear + 1) % N; count++\`
\`dequeue():\`
  \`if isEmpty(): error "Underflow"\`
  \`val = Q[front]; front = (front + 1) % N; count--; return val\`

Step 3 (Implementation B — 1 Sentinel Empty Slot, Usable capacity = N − 1):
\`isEmpty(): return front == rear\`
\`isFull():  return (rear + 1) % N == front\`
\`size():    return (rear − front + N) % N\`

Step 4 (Comparison):
• **Capacity**: \`count\` পদ্ধতিতে পূর্ণ Nটি স্লট ব্যবহার হয়; sentinel পদ্ধতিতে কেবল N − 1টি।
• **Thread Safety**: একক-প্রোডিউসার / একক-কনজিউমার (SPSC) lock-free ring buffer-এ **sentinel পদ্ধতি** ভালো, কারণ \`front\` ও \`rear\` আলাদা থ্রেড আপডেট করে (শেয়ার্ড \`count\`-এ race condition হয় না!)।`
      },
      {
        q: 'Explain the Monotonic Stack technique. Write an O(n) algorithm to solve the Largest Rectangle in Histogram problem, prove why its time complexity is O(n) despite having a nested while loop, and trace it on `[3, 1, 3, 2, 2]`.',
        marks: 15,
        framework: '১) Monotonic Stack ধারণা → ২) Algorithm (sentinel 0 সহ) → ৩) Amortized O(n) প্রমাণ → ৪) `[3, 1, 3, 2, 2]` পূর্ণ ট্রেস',
        modelAnswer: `Step 1 (Concept):
প্রতিটি বার \`h[k]\` সর্বোচ্চ কতটুকু প্রস্থে বিস্তৃত হতে পারে? বামদিকের প্রথম ছোট বার (\`L\`) এবং ডানদিকের প্রথম ছোট বার (\`R\`) পর্যন্ত ⇒ প্রস্থ \`w = R − L − 1\`। একটি **Monotonic Increasing Stack** (ইনডেক্স স্টোর করে) রাখলে যখনই বর্তমান \`h[i] < h[stack.top()]\`, তখন \`top\`-এর জন্য \`R = i\` এবং pop-এর পর নতুন \`stack.top()\`-ই হলো \`L\`!

Step 2 (Algorithm — Time O(n), Space O(n)):
\`function largestRectangle(heights):\`
  \`st = Stack(); maxArea = 0; n = heights.length\`
  \`for i from 0 to n:\`
    \`cur = (i == n) ? 0 : heights[i]   // sentinel 0 flushes stack\`
    \`while !st.empty() and cur < heights[st.top()]:\`
      \`h = heights[st.pop()]\`
      \`w = st.empty() ? i : i − st.top() − 1\`
      \`maxArea = max(maxArea, h * w)\`
    \`st.push(i)\`
  \`return maxArea\`

Step 3 (Proof of O(n) Time):
বাইরের লুপটি ঠিক \`n + 1\` বার চলে। প্রতিটি ইনডেক্স \`i ∈ {0..n}\` স্ট্যাকে **ঠিক একবার push** হয় এবং ভেতরের \`while\` লুপে **সর্বোচ্চ একবার pop** হয়। তাই পুরো অ্যালগরিদমে \`while\` লুপের মোট পুনরাবৃত্তি ≤ \`n + 1\` ⇒ মোট সময় **O(n)** (Aggregate Analysis)!

Step 4 (Trace on \`[3, 1, 3, 2, 2]\`, sentinel 0 at i = 5):
• i=0 (3): push 0 → st=[0]
• i=1 (1): 1<3 pop 0 (h=3, empty ⇒ w=1, area=3); push 1 → st=[1]
• i=2 (3): 3≥1 push 2 → st=[1, 2]
• i=3 (2): 2<3 pop 2 (h=3, top=1 ⇒ w=3−1−1=1, area=3); push 3 → st=[1, 3]
• i=4 (2): 2≥2 push 4 → st=[1, 3, 4]
• i=5 (sentinel 0):
  – pop 4 (h=2, top=3 ⇒ w=5−3−1=1, area=2)
  – pop 3 (h=2, top=1 ⇒ w=5−1−1=3, area= ==6==)
  – pop 1 (h=1, empty ⇒ w=5, area=5)

Answer: Largest Rectangle Area = ==6== (height 2 spanning indices 2..4, width 3)`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: Trees, BST, AVL, Red-Black, B/B+-Trees & Range Trees
  // =========================================================================
  {
    id: 'it-dsa-ch6-trees-bst-avl-btree',
    title: 'Chapter 6: Trees, BST, AVL, Red-Black, B/B+-Trees & Range Trees',
    textbook: 'CLRS (Ch. 12–13, 18) • Mark Allen Weiss (Ch. 4) • Silberschatz DBMS (Ch. 14 — B+ Tree) • BB AP / BUET CSE / Bank IT',
    basicsBn: 'Tree হলো একটি অ-রৈখিক (Non-Linear), Connected, Acyclic Graph যেখানে nটি নোডের ঠিক n − 1টি এজ এবং যেকোনো দুই নোডের মাঝে ঠিক একটি অনন্য পথ থাকে। ডাটাবেজ ইনডেক্সিং (B/B+-Tree), কম্পাইলার AST, OS ফাইল সিস্টেম, রাউটিং ও দ্রুত O(log n) সার্চ/আপডেটের (BST, AVL, Red-Black, Segment/Fenwick Tree) মূল ভিত্তিই হলো ট্রি। সরকারি IT ও BUET CSE পরীক্ষায় Binary Tree উপপাদ্য (L = I + 1, Catalan Number), Traversal থেকে অনন্য ট্রি পুনর্গঠন, BST Delete-এর ৩ কেস, AVL রোটেশন (LL/RR/LR/RL) ও ফিবোনাচ্চি ন্যূনতম নোড N(h), Red-Black উচ্চতা সীমা (2 log₂(n+1)) এবং B+-Tree রেঞ্জ কোয়েরি থেকে সবচেয়ে বেশি প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Binary Tree Theorems, Types & Catalan Number Counting',
        body: 'প্রতিটি নোডের সর্বোচ্চ ২টি চাইল্ড থাকলে তাকে **Binary Tree** বলে। এর গঠনগত উপপাদ্য ও গণনা সূত্র MCQ-তে সরাসরি ও বারবার আসে।',
        bullets: [
          'মৌলিক ট্রি উপপাদ্য: nটি নোডের যেকোনো ফ্রি ট্রিতে ঠিক **n − 1টি এজ** থাকে; রুট-যুক্ত ট্রিতে Root-এর depth = 0, Leaf-এর height = 0 (Edge-counting convention — পরীক্ষায় প্রদত্ত convention যাচাই করো!)।',
          'Full / Strict Binary Tree উপপাদ্য: যেকোনো Binary Tree-তে **L = I_2 + 1** (পাতার সংখ্যা = ঠিক ২ চাইল্ডবিশিষ্ট ইন্টারনাল নোড + ১)। আর **Full/Strict** ট্রিতে (০ বা ২ চাইল্ড) **L = I + 1** এবং মোট নোড n = 2L − 1 = 2I + 1।',
          'Full বনাম Complete বনাম Perfect বনাম Skewed: **Full** = প্রতি নোডে 0 বা 2 চাইল্ড; **Complete** = শেষ লেভেল বাদে সব পূর্ণ ও শেষ লেভেল বাম থেকে ডানে পূর্ণ (Heap এর উদাহরণ!); **Perfect** = সব ইন্টারনাল নোডের 2 চাইল্ড ও সব পাতা একই লেভেলে (`n = 2^(h+1) − 1`); **Skewed** = প্রতি নোডে 1 চাইল্ড (Linked List-এর মতো, `h = n − 1`)।',
          'উচ্চতা ও নোডের সীমা: উচ্চতা h হলে সর্বোচ্চ নোড **n_max = 2^(h+1) − 1** এবং সর্বনিম্ন নোড **n_min = h + 1**। উল্টোভাবে nটি নোডে সর্বনিম্ন উচ্চতা **h_min = ⌊log₂ n⌋** এবং সর্বোচ্চ উচ্চতা **h_max = n − 1**।',
          'Unlabeled Binary Trees / Distinct BSTs (Catalan Number): nটি নোড দিয়ে গঠিত কাঠামোগতভাবে ভিন্ন Binary Tree বা nটি ভিন্ন কী দিয়ে গঠিত BST সংখ্যা হলো **C_n = [[(2n)!|(n+1)! n!]]** (`C_0=1, C_1=1, C_2=2, C_3=5, C_4=14, C_5=42`)।',
          'Labeled Binary Trees: প্রতিটি কাঠামোতে nটি ভিন্ন লেবেল `n!` ভাবে বসানো যায় ⇒ মোট সংখ্যা = **n! × C_n**। (সর্বোচ্চ উচ্চতা বা Skewed BST-এর সংখ্যা = **2^(n−1)**।)'
        ]
      },
      {
        heading: 'Tree Traversals & Unique Tree Reconstruction',
        body: 'ট্রি ট্রাভার্সাল দুই শ্রেণির — **DFS** (Preorder, Inorder, Postorder) ও **BFS** (Level-Order)। সবগুলোর Time Complexity **O(n)**।',
        bullets: [
          '৪টি Traversal ক্রম: **Preorder (NLR)** = Root → Left → Right (কপি/সিরিয়ালাইজেশনে); **Inorder (LNR)** = Left → Root → Right (BST-তে Sorted output!); **Postorder (LRN)** = Left → Right → Root (ট্রি ডিলিট/Postfix AST); **Level-Order (BFS)** = Queue দিয়ে লেভেল বাই লেভেল।',
          'Auxiliary Space Complexity: DFS ট্রাভার্সালে Call Stack-এ সর্বোচ্চ **O(h)** স্পেস (Balanced: O(log n), Skewed: O(n))। BFS (Level-Order)-এ Queue-তে সর্বোচ্চ প্রস্থ **O(w)** স্পেস (Perfect tree-তে শেষ লেভেলে `n/2` নোড ⇒ **O(n)**!)। Morris Traversal-এ পয়েন্টার থ্রেডিং করে O(1) স্পেসে Inorder করা যায়।',
          'অনন্য ট্রি পুনর্গঠন নিয়ম (অতি জনপ্রিয় প্রশ্ন!): (১) **Inorder + Preorder** ⇒ **অনন্য (Unique)** Binary Tree; (২) **Inorder + Postorder** ⇒ **অনন্য** Binary Tree; (৩) **Inorder + Level-Order** ⇒ **অনন্য** Binary Tree।',
          'Preorder + Postorder ফাঁদ: সাধারণ Binary Tree-তে Preorder + Postorder থেকে **অনন্য ট্রি পাওয়া যায় না**! কেবল যদি ট্রিটি **Full/Strict Binary Tree** (প্রতি নোডে 0 বা 2 চাইল্ড) হয়, তবেই অনন্যভাবে পুনর্গঠন সম্ভব।',
          'পুনর্গঠন কৌশল: Preorder-এর **প্রথম** উপাদান (বা Postorder-এর **শেষ** উপাদান) হলো Root। তারপর Inorder-এ ওই Root খুঁজে বাম অংশকে Left Subtree ও ডান অংশকে Right Subtree হিসেবে রিকার্সিভলি ভাগ করো। (Hash map ব্যবহার করলে সময় **O(n)**, নয়তো O(n²)।)',
          'BST-এর বিশেষ সুবিধা: BST-তে কেবল **Preorder** (অথবা কেবল **Postorder**) দিলেই অনন্য BST পুনর্গঠন করা যায় — কারণ Inorder স্বয়ংক্রিয়ভাবেই কিগুলোর Sorted ক্রম!'
        ]
      },
      {
        heading: 'Binary Search Tree (BST): Operations & 3 Deletion Cases',
        body: 'BST-তে প্রতিটি নোডের বাম সাবট্রির সব মান `< key` এবং ডান সাবট্রির সব মান `> key`। এর ফলে **Inorder traversal সর্বদা Ascending Sorted** ক্রম দেয়।',
        diagram: 'fig-it-bst-avl',
        bullets: [
          'Search ও Insert: রুট থেকে তুলনা করে বামে (`<`) বা ডানে (`>`) যাও। সময় **O(h)** — Balanced হলে **O(log n)**, Skewed হলে (Sorted ইনপুট দিলে!) **O(n)**।',
          'Min ও Max নির্ণয়: **Min** = সবচেয়ে বামের নোড (`while left != NULL`); **Max** = সবচেয়ে ডানের নোড (`while right != NULL`)। সময় **O(h)**।',
          'Inorder Successor (পরবর্তী বড় নোড): যদি ডান সাবট্রি থাকে ⇒ ডান সাবট্রির **সর্বনিম্ন (leftmost)** নোড। না থাকলে ⇒ এমন প্রথম পূর্বপুরুষ (ancestor) যার বাম সাবট্রিতে বর্তমান নোডটি আছে।',
          'Delete — Case 1 (Leaf Node, 0 চাইল্ড): সরাসরি নোডটি মুক্ত করে প্যারেন্টের লিংক `NULL` করে দাও।',
          'Delete — Case 2 (1 চাইল্ড): নোডটিকে সরিয়ে তার একমাত্র চাইল্ডকে সরাসরি প্যারেন্টের সাথে যুক্ত করে দাও (বাইপাস)।',
          'Delete — Case 3 (2 চাইল্ড): নোডটির মান **Inorder Successor** (ডান সাবট্রির Min) অথবা **Inorder Predecessor** (বাম সাবট্রির Max) দিয়ে প্রতিস্থাপন করো, তারপর ওই Successor/Predecessor নোডটিকে ডিলিট করো (যার সর্বোচ্চ ১টি চাইল্ড থাকবে ⇒ Case 1 বা 2-এ পরিণত হয়!)।'
        ]
      },
      {
        heading: 'AVL Trees: Balance Factor, 4 Rotations & Fibonacci Min Nodes',
        body: '**AVL Tree** (Adelson-Velsky & Landis, 1962) হলো প্রথম Self-Balancing BST, যেখানে প্রতিটি নোডের Balance Factor সর্বদা `{−1, 0, +1}`-এর মধ্যে সীমাবদ্ধ থাকে।',
        bullets: [
          'Balance Factor (BF): **BF(x) = height(left) − height(right)** ∈ `{−1, 0, +1}`। ইনসার্ট বা ডিলিটের পর কোনো নোডের `∣BF∣ = 2` হলেই রোটেশন প্রয়োগ করতে হয় (প্রতিটি রোটেশন O(1))।',
          '৪টি Imbalance ও রোটেশন: (১) **LL** (`BF = +2`, বাম চাইল্ডের বামে ইনসার্ট) ⇒ **1 Right Rotate**; (২) **RR** (`BF = −2`, ডানের ডানে) ⇒ **1 Left Rotate**; (৩) **LR** (`BF = +2`, বামের ডানে) ⇒ **Left Rotate child, then Right Rotate node**; (৪) **RL** (`BF = −2`, ডানের বামে) ⇒ **Right Rotate child, then Left Rotate node**।',
          'Insertion বনাম Deletion রোটেশন সংখ্যা: AVL **Insert**-এ সর্বোচ্চ **1টি** একক বা যুগল রোটেশন লাগে (O(1) রোটেশন, কারণ উচ্চতা ঠিক আগের মানে ফিরে আসে)। কিন্তু **Delete**-এ রোটেশন রুট পর্যন্ত ছড়িয়ে পড়তে পারে ⇒ সর্বোচ্চ **O(log n)** রোটেশন!',
          'সর্বনিম্ন নোডের Fibonacci রিকারেন্স: উচ্চতা h (Leaf: `h = 0`, single node `N(0) = 1`, `N(1) = 2`) বিশিষ্ট AVL ট্রিতে সর্বনিম্ন নোড **N(h) = N(h − 1) + N(h − 2) + 1** = `F_(h+3) − 1` (`N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12, N(5)=20, N(6)=33`)।',
          'সর্বোচ্চ উচ্চতা সীমা: এই রিকারেন্স থেকে প্রমাণিত যে nটি নোডের AVL ট্রির উচ্চতা সর্বদা **h < 1.44 log₂(n + 2) − 0.328** ⇒ গ্যারান্টিড **O(log n)** Search, Insert ও Delete!',
          'ব্যবহারিক অবস্থান: Red-Black Tree-এর চেয়ে বেশি কঠোর ব্যালেন্স হওয়ায় **Lookup-heavy** অ্যাপ্লিকেশনে AVL দ্রুততর; তবে বারবার Insert/Delete হলে বেশি রোটেশন খরচ হয়।'
        ]
      },
      {
        heading: 'Red-Black Trees: 5 Rules, Height Bound & Comparison with AVL',
        body: '**Red-Black Tree** হলো প্রায়-ব্যালেন্সড BST (C++ `std::map`/`set`, Java `TreeMap`/`TreeSet`, Linux CFS Scheduler ও epoll-এ ব্যবহৃত)।',
        bullets: [
          'Red-Black Tree-এর ৫টি শর্ত (Invariants): (১) প্রতিটি নোড হয় **Red** না হয় **Black**; (২) **Root সর্বদা Black**; (৩) প্রতিটি **NIL (Leaf sentinel)** নোড **Black**; (৪) **Red নোডের কোনো Red চাইল্ড থাকতে পারবে না** (কোনো পরপর ২টি Red নেই); (৫) যেকোনো নোড থেকে তার সব নিচের NIL পাতায় যেতে **Black নোডের সংখ্যা (Black-Height `bh`) সমান**।',
          'Height Bound প্রমাণ (CLRS): Black-height `bh` হলে ন্যূনতম ইন্টারনাল নোড `n ≥ 2^(bh) − 1` ⇒ `bh ≤ log₂(n + 1)`। শর্ত (৪) অনুযায়ী কোনো পথেই অর্ধেকের বেশি Red থাকতে পারে না ⇒ `bh ≥ h / 2` ⇒ **h ≤ 2 log₂(n + 1)**!',
          'Insert ও Delete রোটেশন সীমা (AVL-এর ওপর বড় সুবিধা!): Red-Black **Insert**-এ সর্বোচ্চ **2টি রোটেশন** এবং **Delete**-এ সর্বোচ্চ **3টি রোটেশন** (বাকি সব O(log n) recoloring!)।',
          'AVL বনাম Red-Black তুলনা: AVL-এর উচ্চতা ≤ `1.44 log₂ n` (Read/Search দ্রুততর), RB-এর উচ্চতা ≤ `2 log₂ n` (Insert/Delete-এ কম রোটেশন, তাই General-purpose লাইব্রেরিতে RB পছন্দ করা হয়)।',
          'Black-Height ও রঙের সর্বোচ্চ/সর্বনিম্ন অনুপাত: রুট থেকে দীর্ঘতম পথ (Black-Red-Black-Red...) কখনোই সংক্ষিপ্ততম পথের (সব Black) **দ্বিগুণের (2×) বেশি** হতে পারে না।',
          'Search, Insert, Delete সবই Worst-case **O(log n)** এবং Extra Storage কেবল **1 bit/node** (color bit, AVL-এর height/BF-এর চেয়ে কম!)।'
        ]
      },
      {
        heading: 'B-Tree, B+-Tree (DB Indexing), Segment Tree & Fenwick Tree (BIT)',
        body: 'ডিস্ক-ভিত্তিক ডাটাবেজে উচ্চ fan-out দিয়ে ডিস্ক I/O কমাতে **B-Tree ও B+-Tree** ব্যবহৃত হয়; আর ডাইনামিক অ্যারের রেঞ্জ কোয়েরিতে **Segment Tree ও Fenwick Tree (BIT)** ব্যবহৃত হয়।',
        bullets: [
          'B-Tree (Minimum Degree `t ≥ 2`): একটি **m-way Balanced Search Tree** (max children `m = 2t`)। রুট বাদে প্রতি নোডে **keys: `[t − 1, 2t − 1]`** এবং **children: `[t, 2t]`**। সব পাতা ঠিক একই লেভেলে ⇒ উচ্চতা **h ≤ log_t([[n+1|2]]) = O(log_t n)** (যেমন `t = 500` হলে মাত্র 3–4 ডিস্ক I/O-তে কোটি রেকর্ড!)।',
          'B+-Tree (Database Indexing-এর রাজা — MySQL InnoDB, PostgreSQL): **সব ডেটা রেকর্ড/পয়েন্টার কেবল Leaf নোডে থাকে**; ইন্টারনাল নোডে শুধু routing keys থাকে (ফলে আরও বেশি fan-out ও কম উচ্চতা!)। এবং সব **Leaf নোড একটি Linked List-এ যুক্ত** থাকে ⇒ **Range Queries** (`WHERE age BETWEEN 20 AND 30`) অত্যন্ত দ্রুত O(log_t n + k)!',
          'B-Tree বনাম B+-Tree: B-Tree-তে কী ইন্টারনাল নোডেই পাওয়া গেলে একটু আগে সার্চ থামতে পারে, কিন্তু রেঞ্জ স্ক্যানে বারবার ইনঅর্ডার ট্রাভার্স করতে হয়। B+-Tree-তে সব কী পাতায় থাকে বলে সার্চ টাইম সুষম ও ডিলিটেশন সহজ।',
          'Segment Tree (Static Array, Range Queries + Updates): যেকোনো Associative অপারেশনের (Sum, Min, Max, GCD) জন্য **O(n)** Build, **O(log n)** Point/Range Update (Lazy Propagation সহ), **O(log n)** Range Query। অ্যারে সাইজ নিরাপদভাবে **`4n`** রাখা হয়।',
          'Fenwick Tree / Binary Indexed Tree (BIT): **Invertible** অপারেশনের (যেমন Prefix Sum, XOR) জন্য মাত্র **`n + 1`** স্পেসে (Segment Tree-এর ¼ মেমোরি!) কাজ করে। কোর ট্রিক: **Lowest Set Bit `LSB(i) = i & (−i)`** — Update: `i += i & (−i)`, Query: `i -= i & (−i)` (উভয়ই **O(log n)**)।',
          'Segment Tree বনাম BIT: Min/Max রেঞ্জ কোয়েরিতে (যা invertible নয়) সাধারণত **Segment Tree** ব্যবহৃত হয়; Prefix Sum ও inversion count-এ ছোট ও দ্রুত কোডের জন্য **BIT** সেরা!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 6.1: Binary Tree & Self-Balancing Tree Properties Comparison',
        headers: ['Tree Type', 'Height Bound', 'Search', 'Insert / Delete', 'Max Rotations (Ins/Del)', 'Primary Use Case'],
        rows: [
          ['General BST (Avg)', 'O(log n)', 'O(log n)', 'O(log n)', 'None', 'Random keys in memory'],
          ['BST (Worst / Skewed)', 'n − 1', 'O(n)', 'O(n)', 'None', 'Degenerates on sorted input'],
          ['AVL Tree', '≤ 1.44 log₂(n+2)', 'O(log n)', 'O(log n)', '1 (O(1)) / O(log n)', 'Read/lookup-heavy dictionaries'],
          ['Red-Black Tree', '≤ 2 log₂(n+1)', 'O(log n)', 'O(log n)', '2 / 3 (amortized O(1))', 'std::map, TreeMap, Linux CFS'],
          ['B-Tree (min deg t)', '≤ log_t((n+1)/2)', 'O(log_t n)', 'O(log_t n)', 'Split / Merge O(log n)', 'File systems, older DB indexes'],
          ['B+-Tree (order m)', 'O(log_m n)', 'O(log_m n)', 'O(log_m n)', 'Leaf splits + links', 'InnoDB/Postgres range queries'],
          ['Segment Tree', '⌈log₂ n⌉', 'O(log n) query', 'O(log n) update', 'N/A (4n array)', 'RMQ, Lazy range update'],
          ['Fenwick Tree (BIT)', '⌈log₂ n⌉', 'O(log n) prefix', 'O(log n) point', 'N/A (n+1 array)', 'Prefix sum, Inversion count']
        ]
      },
      {
        title: 'Table 6.2: AVL Minimum Nodes N(h) & Catalan Numbers C_n (Exam Quick Reference)',
        headers: ['Index h or n', 'AVL Min Nodes N(h)', 'Catalan C_n (BSTs)', 'Labeled BTs (n!·C_n)', 'Perfect BT Nodes (2^(h+1)−1)'],
        rows: [
          ['0', '1', '1', '1', '1'],
          ['1', '2', '1', '1', '3'],
          ['2', '4', '2', '4', '7'],
          ['3', '7', '5', '30', '15'],
          ['4', '12', '14', '336', '31'],
          ['5', '20', '42', '5040', '63'],
          ['6', '33', '132', '95040', '127'],
          ['7', '54', '429', '2162160', '255']
        ]
      },
      {
        title: 'Table 6.3: Tree Traversal Orders & Unique Reconstruction Rules',
        headers: ['Traversal / Pair', 'Visit Order / Status', 'Time', 'Aux Space', 'Special Property'],
        rows: [
          ['Preorder (DFS)', 'Node → Left → Right', 'O(n)', 'O(h)', 'First item = Root; copies tree'],
          ['Inorder (DFS)', 'Left → Node → Right', 'O(n)', 'O(h)', 'Sorted ascending order in BST'],
          ['Postorder (DFS)', 'Left → Right → Node', 'O(n)', 'O(h)', 'Last item = Root; frees/deletes'],
          ['Level-Order (BFS)', 'Level 0, 1, 2, … (Queue)', 'O(n)', 'O(w) ≤ O(n)', 'Shortest path in unweighted tree'],
          ['Morris Inorder', 'Threaded temp pointers', 'O(n)', 'O(1)', 'No stack or recursion needed!'],
          ['Inorder + Preorder', 'Unique Binary Tree', 'O(n)', 'O(n)', 'Always reconstructs uniquely'],
          ['Inorder + Postorder', 'Unique Binary Tree', 'O(n)', 'O(n)', 'Always reconstructs uniquely'],
          ['Preorder + Postorder', 'NOT unique in general', '—', '—', 'Unique ONLY if Full/Strict BT!']
        ]
      }
    ],
    formulas: [
      { name: 'Full / Strict Binary Tree Leaves', eq: 'L = I + 1   |   Total nodes: n = 2L − 1 = 2I + 1', note: 'General BT: L = I_2 + 1' },
      { name: 'Binary Tree Height Bounds', eq: 'h_min = ⌊log₂ n⌋   |   h_max = n − 1   |   n_max = 2^(h+1) − 1', note: 'Root at height 0 (edge count)' },
      { name: 'Catalan Number (Unlabeled BTs / BSTs)', eq: 'C_n = [[(2n)!|(n + 1)! n!]]   |   Labeled: n! × C_n', note: 'C_3=5, C_4=14, C_5=42' },
      { name: 'AVL Balance Factor', eq: 'BF(u) = height(u.left) − height(u.right) ∈ {−1, 0, +1}', note: '∣BF∣ = 2 triggers rotation' },
      { name: 'AVL Min Nodes Recurrence', eq: 'N(h) = N(h − 1) + N(h − 2) + 1,   N(0) = 1, N(1) = 2', note: 'N(h) = F_(h+3) − 1' },
      { name: 'AVL Height Upper Bound', eq: 'h < 1.44 log₂(n + 2) − 0.328', note: 'Stricter balance than RB tree' },
      { name: 'Red-Black Tree Height Bound', eq: 'n ≥ 2^(bh) − 1  ⇒  h ≤ 2 log₂(n + 1)', note: 'Longest path ≤ 2 × shortest path' },
      { name: 'B-Tree Height (min degree t)', eq: 'h ≤ log_t([[n + 1|2]])   |   Keys ∈ [t − 1, 2t − 1]', note: 'Children ∈ [t, 2t] (non-root)' },
      { name: 'Fenwick Tree (BIT) Bitwise Step', eq: 'LSB(i) = i & (−i)  |  Update: i += LSB(i)  |  Query: i −= LSB(i)', note: '1-indexed array of size n + 1' },
      { name: 'Number of Distinct Skewed BSTs', eq: 'Skewed BSTs on n distinct keys = 2^(n−1)', note: 'At each step choose min or max' }
    ],
    workedExamples: [
      {
        title: 'Example 6.1: Unique Binary Tree Reconstruction from Inorder + Preorder',
        problem: 'Given Preorder: `A, B, D, E, C, F, G` and Inorder: `D, B, E, A, F, C, G`. Reconstruct the unique Binary Tree and write its Postorder and Level-Order traversals.',
        steps: `Step 1 (Identify Root):
First element of Preorder = **A** → Root.
Split Inorder \`[D, B, E] | A | [F, C, G]\`:
• Left Subtree Inorder: \`[D, B, E]\` (3 nodes)
• Right Subtree Inorder: \`[F, C, G]\` (3 nodes)

Step 2 (Split Preorder by subtree sizes):
• Left Subtree Preorder: \`[B, D, E]\`
• Right Subtree Preorder: \`[C, F, G]\`

Step 3 (Recurse on Left Subtree):
Root = **B**. Split Inorder \`[D] | B | [E]\` ⇒ B.left = **D**, B.right = **E**.

Step 4 (Recurse on Right Subtree):
Root = **C**. Split Inorder \`[F] | C | [G]\` ⇒ C.left = **F**, C.right = **G**.

Resulting Tree:
Root \`A\`, children \`B\` (left) & \`C\` (right); \`B\` has \`D, E\`; \`C\` has \`F, G\` (a Perfect Binary Tree of height 2!).

Step 5 (Verify Postorder & Level-Order):
• Postorder (LRN): Left(\`D, E, B\`), Right(\`F, G, C\`), Root(\`A\`) ⇒ ==\`D, E, B, F, G, C, A\`==
• Level-Order (BFS): ==\`A, B, C, D, E, F, G\`==

Answer: Postorder = ==\`D, E, B, F, G, C, A\`==, Level-Order = ==\`A, B, C, D, E, F, G\`==`,
        shortcut: 'Preorder-এর প্রথম = Root (বাম→ডান); Postorder-এর শেষ = Root (ডান→বাম)। Inorder-এ Root খুঁজে দুভাগ করলেই বাকিটা স্বয়ংক্রিয়ভাবে বের হয়!'
      },
      {
        title: 'Example 6.2: BST Construction & Deleting a Node with 2 Children',
        problem: 'Insert keys `50, 30, 70, 20, 40, 60, 80, 35, 45` into an initially empty BST. Then delete `30` using the Inorder Successor and write the new Inorder and Preorder traversals.',
        diagram: 'fig-it-bst-avl',
        steps: `Step 1 (Construct BST):
• Root = \`50\`
• \`30\` → 50.left; \`70\` → 50.right
• \`20\` → 30.left; \`40\` → 30.right
• \`60\` → 70.left; \`80\` → 70.right
• \`35\` → 40.left; \`45\` → 40.right
Initial Inorder: \`20, 30, 35, 40, 45, 50, 60, 70, 80\` (strictly sorted ✓)

Step 2 (Delete \`30\` — Case 3: Two Children \`20\` and \`40\`):
Find **Inorder Successor** of \`30\` = leftmost node in right subtree rooted at \`40\`:
Go \`40 → 40.left = 35\` (no left child) ⇒ Successor = **35**.

Step 3 (Replace & Delete Successor):
• Copy \`35\` into node \`30\`.
• Delete original leaf \`35\` (40.left becomes \`NULL\`).

Step 4 (New Traversals):
• Inorder: ==\`20, 35, 40, 45, 50, 60, 70, 80\`== (still sorted ✓)
• Preorder: ==\`50, 35, 20, 40, 45, 70, 60, 80\`==

Answer: Replaced \`30\` with Inorder Successor ==\`35\`==; New Preorder = ==\`50, 35, 20, 40, 45, 70, 60, 80\`==`,
        shortcut: 'Delete 2-child নোড করার দ্রুত চেক: ডিলিট করার পর Inorder ট্রাভার্সালে কেবল মুছে ফেলা সংখ্যাটি বাদ যাবে, বাকি সব সংখ্যা ঠিক একই sorted ক্রমে থাকবে!'
      },
      {
        title: 'Example 6.3: AVL Tree Insertions Triggering LL, RR, LR & RL Rotations',
        problem: 'Insert keys `10, 20, 30, 15, 25, 22` into an initially empty AVL tree. Show each imbalance, its rotation type (LL/RR/LR/RL), and the final balanced tree.',
        steps: `Step 1 (Insert \`10, 20, 30\`):
10 (BF=−2) → 20 (BF=−1) → 30 (BF=0): **RR Imbalance** at \`10\`.
Apply **Left Rotate(10)** → Root = \`20\`, L = \`10\`, R = \`30\`. (All BF = 0 ✓)

Step 2 (Insert \`15\`):
\`15\` attaches to \`10.right\`. BF(10)=−1, BF(20)=+1, BF(30)=0. Balanced ✓

Step 3 (Insert \`25\`):
\`25\` attaches to \`30.left\`. BF(30)=+1, BF(20)=0. Balanced ✓

Step 4 (Insert \`22\`):
\`22\` attaches to \`25.left\`. Check ancestors upward:
• BF(25) = +1
• BF(30) = +2 (left child \`25\` has BF=+1) ⇒ **LL Imbalance** at \`30\`!
Apply **Right Rotate(30)**: subtree \`30\` becomes Root \`25\`, L = \`22\`, R = \`30\`.

Step 5 (Check Final Tree):
Root \`20\`: L = \`10\` (R = \`15\`), R = \`25\` (L = \`22\`, R = \`30\`).
Check BF of every node:
\`BF(20) = 2 − 2 = 0\`, \`BF(10) = −1\`, \`BF(25) = 0\`, \`BF(15)=BF(22)=BF(30)=0\`.
Inorder: ==\`10, 15, 20, 22, 25, 30\`== (Sorted ✓)

Answer: Rotations = ==RR at 10 (Left Rotate)==, then ==LL at 30 (Right Rotate)==; Final Preorder = ==\`20, 10, 15, 25, 22, 30\`==`,
        shortcut: 'LR/RL চেনার সবচেয়ে সহজ উপায়: অসন্তুলিত নোডের BF ও তার ভারী চাইল্ডের BF-এর চিহ্ন **একই** (+2, +1 বা −2, −1) হলে **একক রোটেশন** (LL/RR); **বিপরীত** (+2, −1 বা −2, +1) হলে **দ্বিগুণ রোটেশন** (LR/RL)!'
      },
      {
        title: 'Example 6.4: AVL Minimum Nodes, Max Height & Red-Black Height Bound',
        problem: 'Part (a): Find the minimum number of nodes required to construct an AVL tree of height h = 5 (single node has h = 0). Part (b): What is the maximum possible height of an AVL tree with 100 nodes? Compare with a Red-Black tree with 100 nodes.',
        steps: `Part (a) — Minimum Nodes in AVL of Height h = 5:
Recurrence: \`N(h) = N(h − 1) + N(h − 2) + 1\`
• \`N(0) = 1\`
• \`N(1) = 2\`
• \`N(2) = 2 + 1 + 1 = 4\`
• \`N(3) = 4 + 2 + 1 = 7\`
• \`N(4) = 7 + 4 + 1 = 12\`
• \`N(5) = 12 + 7 + 1\` = ==20 nodes==
Check next: \`N(6) = 20 + 12 + 1 = 33\`.

Part (b) — Maximum Height for n = 100 Nodes:
• **AVL Tree**: Continue \`N(h)\`:
  \`N(7) = 33 + 20 + 1 = 54\`
  \`N(8) = 54 + 33 + 1 = 88 ≤ 100\`
  \`N(9) = 88 + 54 + 1 = 143 > 100\`
  So exact maximum AVL height = ==8== (formula check: \`1.44 log₂(102) − 0.328 = 1.44 × 6.672 − 0.328 = 9.28\`, integer ≤ 8 ✓).
• **Red-Black Tree**: Upper bound \`h ≤ 2 log₂(n + 1)\` = \`2 × log₂(101) = 2 × 6.658 = 13.316\` ⇒ at most ==13==.

Answer: (a) ==20 nodes==, (b) Exact Max AVL height = ==8==, RB upper bound = ==13==`,
        shortcut: 'N(h) সিরিজটি মুখস্থ রাখো: 1, 2, 4, 7, 12, 20, 33, 54, 88, 143! পরীক্ষায় ১০ সেকেন্ডেই যেকোনো AVL height/node প্রশ্ন বের করে ফেলা যাবে।'
      },
      {
        title: 'Example 6.5: B-Tree Node Bounds & Fenwick Tree (BIT) LSB Trace',
        problem: 'Part (a): A B-Tree has minimum degree t = 4. Find the minimum and maximum keys and children per non-root node, and the maximum height for n = 1000 keys. Part (b): For a 1-indexed Fenwick Tree of size n = 8, list the exact indices visited for `update(3, +5)` and `prefixSum(7)`.',
        steps: `Part (a) — B-Tree (t = 4, so order m = 2t = 8):
• Min keys (non-root) = \`t − 1\` = ==3==; Max keys = \`2t − 1\` = ==7==
• Min children (non-root internal) = \`t\` = ==4==; Max children = \`2t\` = ==8==
• Max height: \`h ≤ log_t([[n + 1|2]]) = log_4(500.5) = [[ln 500.5|ln 4]] = [[6.2156|1.3863]] = 4.48\` ⇒ ==h ≤ 4==

Part (b) — Fenwick Tree (BIT, n = 8, LSB = \`i & (−i)\`):
\`update(3, +5)\` (add \`LSB(i)\` while \`i ≤ 8\`):
• \`i = 3 (0011₂)\` → \`LSB = 1\` → next \`3 + 1 = 4\`
• \`i = 4 (0100₂)\` → \`LSB = 4\` → next \`4 + 4 = 8\`
• \`i = 8 (1000₂)\` → \`LSB = 8\` → next \`16 > 8\` (stop!)
Visited for update(3): ==\`[3, 4, 8]\`==

\`prefixSum(7)\` (subtract \`LSB(i)\` while \`i > 0\`):
• \`i = 7 (0111₂)\` → \`LSB = 1\` → next \`7 − 1 = 6\`
• \`i = 6 (0110₂)\` → \`LSB = 2\` → next \`6 − 2 = 4\`
• \`i = 4 (0100₂)\` → \`LSB = 4\` → next \`4 − 4 = 0\` (stop!)
Visited for prefixSum(7): ==\`[7, 6, 4]\`== (sums \`BIT[7]+BIT[6]+BIT[4]\` covering \`[7..7]+[5..6]+[1..4] = [1..7]\` ✓)

Answer: (a) keys ==3–7==, children ==4–8==, h ≤ ==4==; (b) update: ==[3, 4, 8]==, query: ==[7, 6, 4]==`,
        shortcut: 'BIT-এ update মানে **উপরে ওঠা** (`i += i & −i`), আর query মানে **নিচে নামা** (`i -= i & −i`) — উভয় লুপই সর্বোচ্চ `⌊log₂ n⌋ + 1` ধাপে শেষ হয়!'
      }
    ],
    setterTraps: [
      'Height Convention ফাঁদ: কিছু বই (CLRS/Weiss) single-node ট্রির height = 0 (edges গণনা) ধরে, আবার কিছু বই (GeeksforGeeks) height = 1 (nodes গণনা) ধরে! তাই N(h) বা 2^(h+1)−1 সূত্র বসানোর আগে প্রশ্নে leaf height 0 না 1 বলা আছে দেখে নাও।',
      'Preorder + Postorder ফাঁদ: Inorder ছাড়া কেবল Preorder + Postorder দিলে সাধারণ Binary Tree অনন্যভাবে তৈরি হয় না! কেবল Full/Strict Binary Tree হলেই অনন্য হয়।',
      'AVL Delete রোটেশন ফাঁদ: AVL Insert-এ সর্বোচ্চ 1টি (single/double) রোটেশন লাগে, কিন্তু AVL Delete-এ রোটেশন রুট পর্যন্ত ছড়িয়ে সর্বোচ্চ O(log n) রোটেশন হতে পারে!',
      'Red-Black Tree-এর রং ফাঁদ: RB Tree-তে "Root Black", "Red-Red নেই", এবং "Equal Black-Height" আছে — কিন্তু কোনো পথে পরপর ২টি Black থাকা সম্পূর্ণ বৈধ (সব Black হলেও valid RB tree হতে পারে)!',
      'Complete বনাম Full Binary Tree ফাঁদ: Full/Strict মানে 0 বা 2 চাইল্ড (শেষ লেভেল অসম্পূর্ণ হতে পারে), আর Complete মানে শেষ লেভেল বাদে সব পূর্ণ ও শেষ লেভেল বাম থেকে ডানে পূর্ণ (1 চাইল্ডও থাকতে পারে!)।',
      'B-Tree বনাম B+-Tree ফাঁদ: B-Tree-তে রেকর্ড/পয়েন্টার ইন্টারনাল ও পাতা উভয় নোডেই থাকে; B+-Tree-তে সব ডেটা রেকর্ড কেবল পাতায় থাকে এবং পাতাগুলো Linked List-এ যুক্ত থাকে (তাই রেঞ্জ কোয়েরিতে B+-Tree সেরা)।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Tree / Indexing পরীক্ষামূলক সমস্যায় ৪ ধাপে এগোও: (১) ট্রির বৈশিষ্ট্য নির্ণয় করো — General BT, Full/Complete, BST, Balanced (AVL/RB), Disk-based (B/B+), নাকি Range Query (Segment/BIT); (২) রিকার্সিভ/কাউন্টিং প্রশ্নে বেস কেস (h = 0 vs h = 1) লিখে ছোট n = 1, 2, 3 দিয়ে যাচাই করো; (৩) Delete/Rotation প্রশ্নে অবশ্যই Inorder ক্রম অপরিবর্তিত আছে কি না পরীক্ষা করো (BST Property Check!); (৪) DB Indexing প্রশ্নে Block Size B দিয়ে order/fan-out `m` বের করো, তারপর `h = ⌈log_m N⌉` দিয়ে ডিস্ক I/O সংখ্যা নির্ণয় করো।',
    mcqs: [
      {
        q: 'In a full (strict) binary tree (every internal node has 2 children) with 15 internal nodes, how many leaf nodes are there?',
        options: ['14', '15', '16', '31'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Full Binary Tree উপপাদ্য: L = I + 1 = 15 + 1 = ==16== (মোট নোড = 15 + 16 = 31)।'
      },
      {
        q: 'How many structurally distinct binary search trees (BSTs) can be formed using 5 distinct keys?',
        options: ['24', '32', '42', '132'],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'Catalan Number: C_5 = [[10!|6! × 5!]] = [[3628800|720 × 120]] = [[5040|120]] = ==42=='
      },
      {
        q: 'Which pair of traversals does NOT uniquely determine a general binary tree?',
        options: ['Inorder and Preorder', 'Inorder and Postorder', 'Preorder and Postorder', 'Inorder and Level-Order'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Inorder না থাকলে বাম ও ডান সাবট্রি আলাদা করা যায় না। তাই সাধারণ Binary Tree-তে ==Preorder and Postorder== অনন্য নয় (কেবল Full BT হলে অনন্য)।'
      },
      {
        q: 'Which traversal of a Binary Search Tree (BST) always produces its keys in sorted ascending order?',
        options: ['Preorder', 'Inorder', 'Postorder', 'Level-Order'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'BST-তে Left < Root < Right ⇒ LNR অর্থাৎ ==Inorder== সর্বদা ascending sorted ক্রম দেয়।'
      },
      {
        q: 'If the Preorder of a BST is 10, 5, 1, 7, 40, 50, what is its Postorder traversal?',
        options: ['1, 7, 5, 50, 40, 10', '1, 5, 7, 40, 50, 10', '7, 1, 5, 50, 40, 10', '1, 7, 5, 40, 50, 10'],
        ans: 0,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'BST পুনর্গঠন: Root=10; Left=[5,1,7] ⇒ Post=`1, 7, 5`; Right=[40,50] ⇒ Post=`50, 40`।\nসম্পূর্ণ Postorder (LRN) = ==`1, 7, 5, 50, 40, 10`=='
      },
      {
        q: 'What is the minimum number of nodes in an AVL tree of height 4 (where a single-node tree has height 0)?',
        options: ['7', '10', '12', '15'],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'N(h) = N(h−1) + N(h−2) + 1:\nN(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4) = 7 + 4 + 1 = ==12=='
      },
      {
        q: 'In an AVL tree, when node u has Balance Factor +2 and its left child has Balance Factor −1, which rotation fixes the imbalance?',
        options: ['Single Right (LL)', 'Single Left (RR)', 'Left then Right (LR)', 'Right then Left (RL)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'BF(u) = +2 (left-heavy) ও BF(u.left) = −1 (right-heavy) ⇒ **LR Imbalance**। সমাধান: বাম চাইল্ডে Left Rotate, পরে u-তে Right Rotate (==LR==)।'
      },
      {
        q: 'What is the maximum number of rotations needed to rebalance an AVL tree after a single INSERT vs a single DELETE?',
        options: ['O(1) / O(1)', 'O(1) / O(log n)', 'O(log n) / O(1)', 'O(log n) / O(log n)'],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'AVL Insert-এ ১টি single/double রোটেশনেই উচ্চতা ঠিক হয় (**O(1)**); কিন্তু Delete-এ রোটেশন রুট পর্যন্ত যেতে পারে (**O(log n)**)। উত্তর: ==O(1) / O(log n)=='
      },
      {
        q: 'What is the worst-case height upper bound of a Red-Black Tree with n internal nodes?',
        options: ['log₂(n)', '1.44 log₂(n + 2)', '2 log₂(n + 1)', 'n − 1'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Black-height bh ≤ log₂(n+1) এবং কোনো পথেই পরপর ২টি Red না থাকায় h ≤ 2 bh ⇒ ==2 log₂(n + 1)==।'
      },
      {
        q: 'Which of the following is NOT a valid property of a Red-Black Tree?',
        options: [
          'The root is always black',
          'No two consecutive red nodes appear on any root-to-leaf path',
          'No two consecutive black nodes appear on any root-to-leaf path',
          'All paths from a node to descendant NIL leaves contain the same number of black nodes'
        ],
        ans: 2,
        tag: 'PGCB/BPDB IT',
        examTag: 'PGCB/BPDB IT',
        exp: 'পরপর ২টি Black নোড সম্পূর্ণ বৈধ! নিষিদ্ধ কেবল পরপর ২টি Red। তাই অসত্য উক্তিটি: ==No two consecutive black nodes=='
      },
      {
        q: 'When deleting a node with two children in a BST, it can be replaced by its:',
        options: ['Parent node', 'Root node', 'Inorder Successor or Inorder Predecessor', 'Level-order successor'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'BST শর্ত বজায় রেখে ২-চাইল্ড নোড ডিলিট করতে ==Inorder Successor== (ডানের Min) অথবা ==Inorder Predecessor== (বামের Max) দিয়ে প্রতিস্থাপন করতে হয়।'
      },
      {
        q: 'Why do relational database engines (like MySQL InnoDB and PostgreSQL) prefer B+-Trees over B-Trees for indexing?',
        options: [
          'B+-Trees use less memory for duplicate keys',
          'All records/pointers reside in linked leaf nodes, giving higher fan-out and fast range queries',
          'B+-Trees allow O(1) exact lookup without traversing from root',
          'B-Trees cannot support deletions'
        ],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'B+-Tree-এর ইন্টারনাল নোডে শুধু routing keys থাকায় fan-out বেশি ও উচ্চতা কম, আর পাতাগুলো Linked List-এ থাকায় **Range Queries** অত্যন্ত দ্রুত! উত্তর: ==linked leaf nodes & higher fan-out=='
      },
      {
        q: 'In a B-Tree of minimum degree t = 5, the minimum and maximum number of keys allowed in any non-root node are:',
        options: ['4 and 9', '5 and 10', '4 and 10', '5 and 9'],
        ans: 0,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'CLRS সংজ্ঞা অনুযায়ী non-root node keys ∈ [t − 1, 2t − 1] = [5 − 1, 10 − 1] = ==4 and 9=='
      },
      {
        q: 'What is the maximum number of nodes in a perfect binary tree of height h = 5 (root at height 0)?',
        options: ['31', '32', '63', '64'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সূত্র: n_max = 2^(h+1) − 1 = 2^6 − 1 = 64 − 1 = ==63=='
      },
      {
        q: 'What is the auxiliary space complexity of Level-Order (BFS) traversal on a perfect binary tree with n nodes?',
        options: ['O(1)', 'O(log n)', 'O(√n)', 'O(n)'],
        ans: 3,
        tag: 'BCC/BTCL IT',
        examTag: 'BCC/BTCL IT',
        exp: 'Perfect binary tree-এর শেষ লেভেলে ≈ [[n|2]]টি নোড থাকে, যা একই সময়ে Queue-তে অবস্থান করে ⇒ Space = ==O(n)==।'
      },
      {
        q: 'Which standard C++ STL / Java Collections container is typically implemented using a Red-Black Tree?',
        options: ['std::unordered_map / HashMap', 'std::map / TreeMap', 'std::priority_queue / PriorityQueue', 'std::deque / ArrayDeque'],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'সর্টেড কী-ভ্যালু ম্যাপ ==`std::map` / `TreeMap`== সর্বদা Red-Black Tree দিয়ে বাস্তবায়িত (HashMap = Hash Table, PriorityQueue = Binary Heap)।'
      },
      {
        q: 'What is the safe array size commonly allocated for a recursive Segment Tree built over an input array of length n?',
        options: ['n + 1', '2n', '4n', 'n log n'],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'n যদি 2-এর ঘাত না হয়, তবে শেষ লেভেলের ফাঁকা ইনডেক্সসহ নিরাপদ সর্বোচ্চ সীমা ==4n== (exact tight bound: 2·2^⌈log₂ n⌉ − 1 < 4n)।'
      },
      {
        q: 'In a 1-indexed Fenwick Tree (Binary Indexed Tree), which bitwise operation extracts the Lowest Set Bit to step between indices?',
        options: ['i & (i − 1)', 'i & (−i)', 'i | (i + 1)', 'i ^ (i >> 1)'],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'Two’s complement-এ ==`i & (−i)`== সর্বনিম্ন সেট বিট (LSB) বের করে। Update: `i += i & (−i)`, Query: `i -= i & (−i)`।'
      },
      {
        q: 'Which traversal technique visits a binary tree in O(n) time and O(1) extra space without recursion or a stack?',
        options: ['Iterative Inorder with stack', 'Level-order BFS', 'Morris Traversal', 'Postorder with 2 stacks'],
        ans: 2,
        tag: 'PGCB/BPDB IT',
        examTag: 'PGCB/BPDB IT',
        exp: '==Morris Traversal== অস্থায়ী threaded link (inorder predecessor-এর right pointer) তৈরি করে ও শেষে পুনরুদ্ধার করে O(1) স্পেসে Inorder সম্পন্ন করে।'
      },
      {
        q: 'How many skewed BSTs can be constructed from n distinct keys (height n − 1)?',
        options: ['n', 'n!', '2^(n−1)', 'C_n'],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'প্রথম n − 1টি ধাপে প্রতিবার বর্তমান রেঞ্জের Min অথবা Max বেছে নেওয়ার ২টি উপায় থাকে ⇒ মোট ==2^(n−1)==টি Skewed BST।'
      }
    ],
    written: [
      {
        q: 'Compare AVL Trees and Red-Black Trees across balance condition, maximum height, search/insert/delete complexity, and maximum rotations. Prove mathematically that the height of a Red-Black Tree with n internal nodes is at most `2 log₂(n + 1)`.',
        marks: 15,
        diagram: 'fig-it-bst-avl',
        framework: '১) ৫টি RB শর্ত → ২) Lemma: subtree rooted at x has ≥ 2^(bh(x)) − 1 internal nodes (Induction) → ৩) bh ≥ h/2 → ৪) h ≤ 2 log₂(n+1) → ৫) AVL vs RB তুলনা',
        modelAnswer: `Step 1 (Claim by Structural Induction — CLRS Lemma 13.1):
যেকোনো নোড x-কে রুট ধরে সাবট্রিতে কমপক্ষে **2^(bh(x)) − 1**টি ইন্টারনাল নোড থাকে, যেখানে \`bh(x)\` হলো x থেকে পাতা পর্যন্ত Black নোডের সংখ্যা (x বাদে)।
• **Base Case (height = 0)**: x একটি NIL leaf ⇒ \`bh(x) = 0\` ⇒ \`2^0 − 1 = 0\` internal nodes ✓
• **Inductive Step**: x-এর প্রতিটি চাইল্ডের black-height হয় \`bh(x)\` (চাইল্ড Red হলে) অথবা \`bh(x) − 1\` (চাইল্ড Black হলে)। উভয় ক্ষেত্রেই কমপক্ষে \`bh(x) − 1\`।
  তাই x-এর মোট ইন্টারনাল নোড ≥ \`(2^(bh−1) − 1) + (2^(bh−1) − 1) + 1 = 2^(bh) − 1\` ✓

Step 2 (Deriving Height Bound):
শর্ত (৪) অনুযায়ী (পরপর ২টি Red নোড নেই), রুট থেকে যেকোনো পাতার পথের **অর্ধেক নোডই কমপক্ষে Black** হতে হবে:
\`bh(root) ≥ [[h|2]]\`
রুট x-এ Lemma বসালে:
\`n ≥ 2^(bh) − 1 ≥ 2^(h/2) − 1\`
⇒ \`n + 1 ≥ 2^(h/2)\`
উভয় পাশে log₂ নিলে:
\`[[h|2]] ≤ log₂(n + 1)\` ⇒ ==\`h ≤ 2 log₂(n + 1)\`== ✓

Step 3 (AVL vs Red-Black Comparison):
• Balance: AVL \`∣h_L − h_R∣ ≤ 1\` (strict); RB \`maxPath ≤ 2 × minPath\` (relaxed)।
• Height: AVL ≤ \`1.44 log₂(n + 2)\`; RB ≤ \`2 log₂(n + 1)\`।
• Insert Rotations: AVL ≤ 1 (single/double); RB ≤ 2।
• Delete Rotations: AVL O(log n); RB ≤ 3 (amortized O(1))।
• Use Case: Read-heavy → **AVL**; Mixed insert/delete/lookup → **Red-Black** (\`std::map\`, \`TreeMap\`, Linux CFS)।`
      },
      {
        q: 'Write the BST Deletion algorithm covering all 3 cases (Leaf, 1 Child, 2 Children using Inorder Successor). Explain why Inorder Successor preserves the BST invariant and analyze the time complexity.',
        marks: 10,
        framework: '১) BST invariant → ২) ৩টি কেসের রিকার্সিভ কোড → ৩) কেন Inorder Successor বৈধ → ৪) Time/Space complexity',
        modelAnswer: `Step 1 (Recursive Algorithm):
\`function findMin(node):\`
  \`while node.left != NULL: node = node.left\`
  \`return node\`

\`function bstDelete(root, key):\`
  \`if root == NULL: return NULL\`
  \`if key < root.val:   root.left  = bstDelete(root.left, key)\`
  \`else if key > root.val: root.right = bstDelete(root.right, key)\`
  \`else:\`
    \`// Case 1 & 2: 0 or 1 child\`
    \`if root.left == NULL:  return root.right\`
    \`if root.right == NULL: return root.left\`
    \`// Case 3: 2 children — Inorder Successor\`
    \`succ = findMin(root.right)\`
    \`root.val = succ.val\`
    \`root.right = bstDelete(root.right, succ.val)\`
  \`return root\`

Step 2 (Why Inorder Successor Preserves BST Property?):
\`succ\` হলো ডান সাবট্রির **ক্ষুদ্রতম** মান। তাই:
• বাম সাবট্রির সব মান < পুরাতন \`root.val\` < \`succ.val\` ✓
• ডান সাবট্রির বাকি সব মান > \`succ.val\` ✓
• যেহেতু \`succ\`-এর কোনো বাম চাইল্ড নেই, তাই \`bstDelete(root.right, succ.val)\` সর্বদা **Case 1 বা 2**-এ পরিণত হয়ে সাথে সাথে শেষ হয়।

Step 3 (Complexity):
Time = **O(h)** (Balanced: O(log n), Skewed: O(n)); Call Stack Space = **O(h)**।`
      },
      {
        q: 'Explain the structural differences between a B-Tree and a B+-Tree. Given a disk block size of 4096 bytes, key size 12 bytes, block pointer 8 bytes, and record pointer 16 bytes, calculate the maximum order (fan-out p) of (a) an internal node of a B+-Tree, and (b) a leaf node of a B+-Tree.',
        marks: 10,
        framework: '১) B-Tree বনাম B+-Tree মূল পার্থক্য → ২) Internal node অসমতা: p·P_b + (p−1)·K ≤ B → ৩) Leaf node অসমতা: p_leaf·(K + P_r) + P_b ≤ B → ৪) চূড়ান্ত মান',
        modelAnswer: `Step 1 (B-Tree vs B+-Tree):
• **Record Pointers**: B-Tree-তে ইন্টারনাল ও পাতা উভয় নোডেই রেকর্ড পয়েন্টার থাকে; B+-Tree-তে **শুধু Leaf নোডে** থাকে।
• **Fan-out & Height**: রেকর্ড পয়েন্টার না থাকায় B+-Tree-এর ইন্টারনাল নোডে অনেক বেশি কী ধরে ⇒ বেশি fan-out, কম উচ্চতা ও কম ডিস্ক I/O।
• **Range Queries**: B+-Tree-এর সব পাতা Linked List-এ যুক্ত থাকে ⇒ \`BETWEEN\` বা \`ORDER BY\` স্ক্যান O(log_p N + k) সময়ে হয়।

Step 2 (Given Data):
Block size \`B = 4096\` bytes, Key \`K = 12\` bytes, Block ptr \`P_b = 8\` bytes, Record ptr \`P_r = 16\` bytes.

Step 3 (Part a — B+-Tree Internal Node Order \`p\`):
pটি ব্লক পয়েন্টার ও (p − 1)টি কী থাকে:
\`p · P_b + (p − 1) · K ≤ B\`
\`8p + 12(p − 1) ≤ 4096\`
\`20p − 12 ≤ 4096\` ⇒ \`20p ≤ 4108\` ⇒ \`p ≤ 205.4\`
∴ Max internal order **p = ==205==** (max 204 keys, 205 child pointers)

Step 4 (Part b — B+-Tree Leaf Node Capacity \`p_leaf\`):
প্রতিটি এন্ট্রিতে \`(K + P_r)\` এবং ১টি next-leaf block pointer \`P_b\`:
\`p_leaf · (K + P_r) + P_b ≤ B\`
\`p_leaf · (12 + 16) + 8 ≤ 4096\`
\`28 · p_leaf ≤ 4088\` ⇒ \`p_leaf ≤ 146.0\`
∴ Max leaf entries **p_leaf = ==146==** (একদম exact!)

Answer: Internal order ==205==, Leaf max entries ==146==`
      },
      {
        q: 'Construct the AVL Tree step-by-step by inserting the keys `50, 20, 60, 10, 8, 15, 32, 46, 11, 48` into an initially empty tree. Clearly mark the Balance Factor of the affected ancestor and the exact rotation (LL, RR, LR, or RL) performed at each rebalancing step.',
        marks: 15,
        framework: '১) প্রতি ইনসার্টের পর BF যাচাই → ২) রোটেশন নাম ও মধ্যবর্তী ট্রি → ৩) চূড়ান্ত ট্রির BF যাচাই ও Inorder/Preorder',
        modelAnswer: `Step 1 (Insert \`50, 20, 60, 10\`):
Root \`50\`: L=\`20\` (L=\`10\`), R=\`60\`. BF(50)=+1, BF(20)=+1. Balanced ✓

Step 2 (Insert \`8\`):
\`8\` attaches to \`10.left\`. BF(20) = +2, BF(10) = +1 ⇒ **LL Imbalance at 20**.
→ **Right Rotate(20)**: subtree becomes \`10\` (L=\`8\`, R=\`20\`). Tree: \`50(10(8,20), 60)\`. Balanced ✓

Step 3 (Insert \`15\`):
\`15\` attaches to \`20.left\`. Ancestors: BF(20)=+1, BF(10)=−1, **BF(50) = +2** (with BF(10) = −1) ⇒ **LR Imbalance at 50**!
→ **Left Rotate(10)** then **Right Rotate(50)**:
After LR(50): Root = **20**, L = \`10\` (L=\`8\`, R=\`15\`), R = \`50\` (R=\`60\`). All BF ∈ {−1, 0, +1} ✓

Step 4 (Insert \`32, 46\`):
\`32\` attaches to \`50.left\`; \`46\` attaches to \`32.right\`.
Check: BF(32) = −1, BF(50) = 1 − 0 = +1 (still balanced!), BF(20) = 0. Balanced ✓

Step 5 (Insert \`11\`):
\`11\` attaches to \`15.left\`. Check BF(15) = +1, BF(10) = −1, BF(20) = 0. Balanced ✓

Step 6 (Insert \`48\`):
\`48\` attaches to \`46.right\`. Check ancestors upward:
• BF(46) = −1
• **BF(32) = −2** (right child \`46\` has BF = −1) ⇒ **RR Imbalance at 32**!
→ **Left Rotate(32)**: subtree at \`50.left\` becomes **46** (L = \`32\`, R = \`48\`). All BF ∈ {−1, 0, +1} ✓

Final Check (All BF ∈ {−1, 0, +1}):
• Root: \`20\` (h_L=2, h_R=2, BF=0)
• L subtree: \`10\` (L=\`8\`, R=\`15(11,−)\`)
• R subtree: \`50\` (L=\`46(32,48)\`, R=\`60\`)
• Final Inorder: ==\`8, 10, 11, 15, 20, 32, 46, 48, 50, 60\`== (Sorted ✓)
• Final Preorder: ==\`20, 10, 8, 15, 11, 50, 46, 32, 48, 60\`==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: Heaps, Hashing, Tries & Probabilistic Data Structures
  // =========================================================================
  {
    id: 'it-dsa-ch7-heaps-hashing-tries',
    title: 'Chapter 7: Heaps, Hashing, Tries & Probabilistic Data Structures',
    textbook: 'CLRS (Ch. 6 & Ch. 11) • Mark Allen Weiss (Ch. 5–6) • Sedgewick (Algorithms) • BB AP / BUET CSE / Bank IT',
    basicsBn: 'সর্বাধিক/সর্বনিম্ন উপাদান তাৎক্ষণিক O(1) সময়ে পেতে ও Priority Queue চালাতে **Binary Heap**, গড় O(1) সময়ে কী-ভ্যালু সার্চ/ইনসার্ট করতে **Hash Table**, স্ট্রিং প্রেফিক্স/অটোকমপ্লিটের জন্য **Trie (Prefix Tree)**, এবং অতি-কম মেমোরিতে membership যাচাইয়ে **Bloom Filter** ব্যবহৃত হয়। বিশেষ করে **Build-Heap-এর O(n) প্রমাণ**, **Heap Sort**, **2-Heap Running Median**, **Linear/Quadratic Probing ও Double Hashing**-এর কলিশন রেজোলিউশন এবং **Load Factor (α = n/m)**-এর ওপর ভিত্তি করে Expected Search Cost সূত্রগুলো BB AP, Combined Bank IT ও BUET CSE পরীক্ষায় অত্যন্ত নিয়মিত ও উচ্চ-নম্বরধারী প্রশ্ন।',
    sections: [
      {
        heading: 'Binary Heap (Min/Max), Array Mappings & Heapify O(log n)',
        body: '**Binary Heap** হলো একটি **Complete Binary Tree** যা হিপ প্রোপার্টি মেনে চলে (Max-Heap: `parent ≥ children`; Min-Heap: `parent ≤ children`) এবং কোনো পয়েন্টার ছাড়াই সরাসরি অ্যারেতে সংরক্ষিত থাকে।',
        diagram: 'fig-it-heap-hash',
        bullets: [
          '0-Indexed Array ম্যাপিং (C/C++/Java/Python স্ট্যান্ডার্ড): Root = `0`; **Parent = `⌊(i − 1) / 2⌋`**, **Left = `2i + 1`**, **Right = `2i + 2`**। শেষ ইন্টারনাল নোড = **`⌊n / 2⌋ − 1`**; পাতাগুলো `⌊n / 2⌋` থেকে `n − 1` পর্যন্ত।',
          '1-Indexed Array ম্যাপিং (CLRS স্ট্যান্ডার্ড): Root = `1`; **Parent = `⌊i / 2⌋`**, **Left = `2i`**, **Right = `2i + 1`**। শেষ ইন্টারনাল নোড = **`⌊n / 2⌋`**; পাতাগুলো `⌊n / 2⌋ + 1` থেকে `n` পর্যন্ত।',
          'মৌলিক অপারেশনসমূহ: `getMax/getMin` = **O(1)** (`heap[0]`); `insert` (Sift-Up / Bubble-Up) = **O(log n)**; `extractMax/Min` (root ও শেষ উপাদান swap → size−1 → Sift-Down `Heapify(0)`) = **O(log n)**; `increaseKey`/`delete` = **O(log n)**।',
          'Arbitrary Search ও Min in Max-Heap: Max-Heap-এ **সর্বনিম্ন (Min)** উপাদান খুঁজতে হলে কেবল পাতাগুলো (`⌈n/2⌉`টি নোড) চেক করতে হয় ⇒ **O(n)** (O(1) বা O(log n) নয়!)। যেকোনো নির্বিচারে কী খোঁজাও **O(n)**।',
          'Max-Heapify (Sift-Down): ধরে নেওয়া হয় নোড `i`-এর বাম ও ডান সাবট্রি ইতোমধ্যেই হিপ। `i`, `left`, `right`-এর মধ্যে বৃহত্তমটির সাথে swap করে নিচে নেমে যায় ⇒ Time **O(height) = O(log n)**, Iterative Space **O(1)**।',
          'd-ary Heap: প্রতি নোডে dটি চাইল্ড থাকলে উচ্চতা `log_d n` (Insert দ্রুততর `O(log_d n)`), কিন্তু Extract-Max-এ প্রতিটি লেভেলে dটি চাইল্ড তুলনা করতে হয় ⇒ `O(d log_d n)`।'
        ]
      },
      {
        heading: 'Build-Heap O(n) Proof, Heap Sort, Top-K & Running Median',
        body: 'একে একে n বার Insert করে হিপ বানালে O(n log n) লাগে; কিন্তু **Bottom-Up Build-Heap** (`Heapify` চালিয়ে) মাত্র **O(n)** সময়ে সম্পন্ন হয়!',
        bullets: [
          'Build-Heap অ্যালগরিদম: পাতাগুলো (অর্ধেক নোড!) ইতোমধ্যেই 1-নোডের বৈধ হিপ। তাই `i = ⌊n/2⌋ − 1` থেকে `0` পর্যন্ত উল্টো ক্রমে `Heapify(i)` চালাও।',
          'O(n) গাণিতিক প্রমাণ (CLRS): উচ্চতা h-এ সর্বোচ্চ নোড সংখ্যা `≤ ⌈n / 2^(h+1)⌉` এবং প্রতিটিতে কাজ `O(h)`। তাই মোট কাজ `≤ n · Σ (h = 0 → ∞) [h / 2^(h+1)] = (n / 2) · Σ (h = 0 → ∞) (h / 2^h)`। যেহেতু জ্যামিতিক ধারার অন্তরক `Σ (h = 0 → ∞) h x^h = x / (1 − x)²`, `x = 1/2` বসালে যোগফল = **2** ⇒ মোট সময় = **O(n)**!',
          'Heap Sort: Build-Max-Heap `O(n)` + (n − 1) বার Root-কে শেষ উপাদানের সাথে swap করে `Heapify(0)` ⇒ Best / Average / **Worst Case = O(n log n)**। এটি **In-place (O(1) aux space)** কিন্তু **Unstable** (swap-এ সমান কী-এর ক্রম ভেঙে যায়) এবং দুর্বল cache locality-এর কারণে বাস্তবে Quick Sort থেকে একটু ধীর।',
          'Top-K Largest Elements (nটি থেকে Kটি বড়): আকার-**K** এর একটি **Min-Heap** রাখো! প্রতিটি নতুন উপাদান `x > minHeap.top()` হলে pop করে `x` push করো ⇒ Time **O(n log k)**, Space **O(k)** (Sort করার `O(n log n)`-এর চেয়ে অনেক ভালো যখন `k ≪ n`!)।',
          'K-th Largest / Merge K Sorted Lists: Kটি সর্টেড লিস্ট মার্জ করতে আকার-K Min-Heap লাগে ⇒ Time **O(N log k)**, Space **O(k)** (যেখানে N = মোট উপাদান)।',
          'Running Median (Data Stream — 2 Heaps): ছোট অর্ধাংশের জন্য **Max-Heap (`low`)** এবং বড় অর্ধাংশের জন্য **Min-Heap (`high`)** রাখো; সাইজ পার্থক্য `≤ 1` বজায় রাখো (`len(low) == len(high)` বা `len(low) == len(high) + 1`) ⇒ `addNum` = **O(log n)**, `findMedian` = **O(1)** (`low.top()` অথবা দুটির গড়)!'
        ]
      },
      {
        heading: 'Hash Functions, Load Factor & Universal Hashing',
        body: 'Hashing একটি বিশাল Universe থেকে কী `k`-কে একটি নির্দিষ্ট আকার `m`-এর টেবিল ইনডেক্সে (`0 .. m−1`) ম্যাপ করে গড় **O(1)** সময়ে Search, Insert ও Delete সুবিধা দেয়।',
        bullets: [
          'Load Factor (α): **α = [[n|m]]**, যেখানে n = সংরক্ষিত কী সংখ্যা এবং m = হ্যাশ টেবিলের বাকেট/স্লট সংখ্যা। Separate Chaining-এ `α > 1` হতে পারে; Open Addressing-এ সর্বদা **`α ≤ 1`**!',
          'Division Method: **`h(k) = k mod m`**। m হিসেবে **2-এর ঘাত** বা **10-এর ঘাত** নেবে না (নয়তো শুধু শেষ বিট/ডিজিট ব্যবহৃত হবে!) — বরং 2-এর ঘাত থেকে দূরে অবস্থিত একটি **Prime Number** নাও।',
          'Multiplication Method (Knuth): **`h(k) = ⌊m · (k A mod 1)⌋`**, যেখানে `0 < A < 1` (Knuth-এর সোনালি পছন্দ: **A ≈ (√5 − 1)/2 ≈ 0.6180339887**)। এর সুবিধা হলো `m`-এর মান গুরুত্বপূর্ণ নয় (সহজেই `m = 2^p` নেওয়া যায়!)।',
          'Mid-Square ও Folding Method: **Mid-Square**-এ `k²` করে মাঝের বিটগুলো নেওয়া হয়; **Folding**-এ কী-কে সমান খণ্ডে ভাগ করে যোগ করা হয় (সব ডিজিট সমানভাবে প্রভাব ফেলে)।',
          'Universal Hashing: কোনো নির্দিষ্ট ডিটারমিনিস্টিক হ্যাশ ফাংশনকে শত্রুতা করে Worst-case O(n) বানানো যায়। তাই রানটাইমে একটি হ্যাশ পরিবার `H` থেকে দৈবভাবে `h` বাছাই করা হয় যেখানে যেকোনো `x ≠ y`-এর জন্য **`Pr[h(x) = h(y)] ≤ [[1|m]]`** (ফলে expected chain length `≤ α`, **no input can consistently cause O(n)**!)।',
          'Cryptographic বনাম Non-Cryptographic Hash: Hash Table-এ **MurmurHash / xxHash / FNV-1a** (অতি দ্রুত, preimage resistance জরুরি নয়); পাসওয়ার্ড/ইন্টিগ্রিটিতে **SHA-256 / Argon2 / bcrypt**।'
        ]
      },
      {
        heading: 'Collision Resolution: Separate Chaining vs Open Addressing',
        body: 'Pigeonhole Principle অনুযায়ী দুটি ভিন্ন কী একই স্লটে ম্যাপ হলে (**Collision**) দুটি প্রধান কৌশল ব্যবহৃত হয়: **Separate Chaining** (টেবিলের বাইরে Linked List) ও **Open Addressing** (টেবিলের ভেতরেই অন্য ফাঁকা স্লট খোঁজা)।',
        bullets: [
          'Separate Chaining: প্রতিটি বাকেটে একটি Linked List (বা Java 8+ `HashMap`-এ চেইন দৈর্ঘ্য **> 8** ও ক্যাপাসিটি ≥ 64 হলে **Red-Black Tree** — worst-case `O(n)` থেকে `O(log n)`!)। ডিলিট সহজ, `α > 1` হলেও কাজ করে, তবে pointer মেমোরি ও cache miss বেশি।',
          'Open Addressing — Linear Probing: **`h(k, i) = (h′(k) + i) mod m`** (`i = 0, 1, …, m−1`)। চমৎকার cache locality, কিন্তু ভয়াবহ **Primary Clustering** তৈরি করে (দীর্ঘ লাগাতার পূর্ণ স্লটের ব্লক গঠিত হয় যা ক্রমাগত আরও দ্রুত বড় হয়!)।',
          'Open Addressing — Quadratic Probing: **`h(k, i) = (h′(k) + c_1 i + c_2 i²) mod m`**। Primary Clustering দূর করে, তবে একই প্রাথমিক হ্যাশ `h′(k)`-এর সব কী ঠিক একই প্রোব সিকোয়েন্স অনুসরণ করে ⇒ **Secondary Clustering**। (Prime `m` ও `α < 0.5` হলে `h′(k) + i² mod m` ফাঁকা স্লট খুঁজে পাওয়ার নিশ্চয়তা দেয়!)।',
          'Open Addressing — Double Hashing: **`h(k, i) = (h_1(k) + i · h_2(k)) mod m`**। Primary ও Secondary উভয় Clustering দূর করে (`m²`-এর কাছাকাছি স্বতন্ত্র প্রোব সিকোয়েন্স)। শর্ত: **`h_2(k) ≠ 0`** এবং **`gcd(h_2(k), m) = 1`** (সাধারণত prime `m` নিয়ে `h_2(k) = R − (k mod R)`, যেখানে `R < m` prime)।',
          'Open Addressing-এ Deletion (**Tombstone / Lazy Delete** ফাঁদ!): সরাসরি স্লট `EMPTY` করলে ওই স্লট পার হয়ে রাখা পরের কী-গুলোর সার্চ অকালে থেমে যাবে! তাই বিশেষ **`DELETED` (Tombstone)** চিহ্ন দিতে হয় — সার্চ এতে থামে না, কিন্তু নতুন ইনসার্ট পুনরায় ব্যবহার করতে পারে।',
          'Perfect Hashing (Static Key Set): কী সেট অপরিবর্তনীয় হলে ২-স্তরের Universal Hashing দিয়ে `O(n)` স্পেসে **Worst-case O(1)** সার্চ (০ কলিশন!) নিশ্চিত করা যায় (CLRS FKS scheme)।'
        ]
      },
      {
        heading: 'Expected Search Cost Formulas & Dynamic Rehashing',
        body: 'Uniform Hashing অনুমানে হ্যাশ টেবিলের পারফরম্যান্স সম্পূর্ণরূপে **Load Factor `α = n / m`**-এর ওপর নির্ভর করে। পরীক্ষার গাণিতিক MCQ-তে এই সূত্রগুলো সরাসরি আসে।',
        bullets: [
          'Separate Chaining (Expected Probes): **Unsuccessful Search = `1 + α`** (পুরো চেইন স্ক্যান + হেড অ্যাক্সেস); **Successful Search = `1 + [[α|2]]`** (গড়ে চেইনের অর্ধেক)। যেমন `α = 2` হলে সফল = 2, অসফল = 3।',
          'Open Addressing — Uniform / Double Hashing: **Unsuccessful Search ≤ `[[1|1 − α]]`**; **Successful Search ≤ `[[1|α]] ln([[1|1 − α]])`**। `α = 0.5` ⇒ অসফল ≤ 2, সফল ≤ 1.39; `α = 0.9` ⇒ অসফল ≤ 10!',
          'Open Addressing — Linear Probing (Knuth): **Unsuccessful = `[[1|2]] (1 + [[1|(1 − α)²]])`**; **Successful = `[[1|2]] (1 + [[1|1 − α]])`**। `α = 0.5` ⇒ অসফল = 2.5, সফল = 1.5; `α = 0.9` ⇒ অসফল = **50.5** (ক্লাস্টারিংয়ের ভয়াবহ প্রভাব!)।',
          'Dynamic Rehashing: টেবিল পূর্ণ হয়ে গেলে পারফরম্যান্স ধসে পড়ে। তাই `α` থ্রেশহোল্ড পার হলে (Java `HashMap`: **`α = 0.75`**, Open Addressing: **`α = 0.5–0.7`**) টেবিলের সাইজ **≈ `2m` (নিকটবর্তী Prime)** করে সব কী নতুন হ্যাশ ফাংশনে পুনরায় ইনসার্ট করা হয়।',
          'Rehashing-এর Amortized Complexity: একক rehash খরচ **O(n)** হলেও তা ঘটে প্রতি `n` ইনসার্টের পর একবার ⇒ Amortized Insert Cost = **O(1)** (এবং শ্রিংকিংয়ে `α < 0.25` হলে অর্ধেক করা হয় যাতে thrashing না হয়!)।',
          'Worst-case তুলনা: সব কী একই বাকেটে পড়লে (hash flooding attack) সাধারণ Chaining ও Open Addressing উভয়ই **O(n)** হয়ে যায়; Java 8+ Treeified bucket ও Randomized Universal Hashing এটি প্রতিরোধ করে।'
        ]
      },
      {
        heading: 'Trie (Prefix Tree) & Bloom Filter',
        body: 'স্ট্রিং কী-এর ক্ষেত্রে হ্যাশ টেবিল প্রেফিক্স সার্চ (`startsWith`) বা লিকজিকোগ্রাফিক অর্ডার দিতে পারে না — সেখানে **Trie** অপ্রতিদ্বন্দ্বী; আর বিশাল ডেটাসেটে "নিশ্চিতভাবে নেই / সম্ভবত আছে" চেক করতে **Bloom Filter** ব্যবহৃত হয়।',
        bullets: [
          'Trie (Prefix Tree) গঠন: প্রতিটি নোডে অক্ষর অনুযায়ী চাইল্ড ম্যাপ (ইংরেজি ছোটহাতের জন্য size 26 অ্যারে বা hash map) এবং **`isEndOfWord`** বুলিয়ান ফ্ল্যাগ থাকে। রুট খালি স্ট্রিং প্রতিনিধিত্ব করে; সাধারণ প্রেফিক্সগুলো একসাথে শেয়ার হয়।',
          'Trie Complexity: L দৈর্ঘ্যের স্ট্রিংয়ের জন্য **Insert, Search, Delete, Prefix (`startsWith`) সবই O(L)** (মোট শব্দের সংখ্যা `n`-এর ওপর নির্ভরশীল নয়!)। তবে Space বড়: **`O(Σ · N · L)`** (যেখানে Σ = বর্ণমালার সাইজ, N = শব্দ সংখ্যা)।',
          'Trie-এর বাস্তব প্রয়োগ: Search Engine **Autocomplete**, Spell Checker, Dictionary, **IP Routing (Longest Prefix Matching)**, T9 Predictive Text, ও Boggle/Word Search। (Compressed Trie / **Radix Tree** / Patricia Trie সিঙ্গেল-চাইল্ড পাথ মার্জ করে মেমোরি বাঁচায়।)',
          'Bloom Filter গঠন: একটি **`m`-বিটের Bit Array** (শুরুতে সব `0`) এবং **`k`টি স্বাধীন হ্যাশ ফাংশন**। Insert(`x`): প্রতিটি `h_i(x)` অবস্থানের বিট `1` করে দাও। Lookup(`x`): `k`টি বিটই `1` কি না চেক করো — **যেকোনো ১টি `0` হলে `x` নিশ্চিতভাবেই নেই!**',
          'False Positive বনাম False Negative (অতি গুরুত্বপূর্ণ!): Bloom Filter-এ **False Negative কখনোই হয় না (`0%`)**, কিন্তু হ্যাশ কলিশনের কারণে **False Positive হতে পারে**! False positive সম্ভাবনা: **`p ≈ (1 − e^(−kn/m))^k`**। সর্বোত্তম হ্যাশ সংখ্যা: **`k_opt = [[m|n]] ln 2 ≈ 0.693 [[m|n]]`**।',
          'Counting Bloom Filter ও ব্যবহার: সাধারণ Bloom Filter-এ বিট `0` করা যায় না বলে **Deletion সমর্থিত নয়** (কাউন্টার ব্যবহার করলে Counting Bloom Filter-এ ডিলিট সম্ভব)। ব্যবহার: Chrome Safe Browsing (malicious URLs), Cassandra/RocksDB SSTable disk-read avoidance, Medium read-article cache ও Web Crawler duplicate check।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 7.1: Binary Heap vs BST vs Hash Table vs Trie vs Bloom Filter',
        headers: ['Structure', 'Search', 'Insert', 'Delete', 'Min / Max / Prefix', 'Space / Caveat'],
        rows: [
          ['Binary Heap', 'O(n)', 'O(log n)', 'O(log n)', 'Top: O(1) (other: O(n))', 'O(n), no pointer overhead'],
          ['Balanced BST (AVL/RB)', 'O(log n)', 'O(log n)', 'O(log n)', 'Min/Max: O(log n), Sorted', 'O(n), 2–3 ptrs/node'],
          ['Hash Table (Chaining)', 'Avg O(1) / Worst O(n)', 'Avg O(1)', 'Avg O(1)', 'No ordering / No prefix', 'O(n + m), α can exceed 1'],
          ['Hash Table (Open Addr)', 'Avg O(1) / Worst O(n)', 'Avg O(1)', 'O(1) tombstone', 'No ordering / No prefix', 'O(m), requires α < 1'],
          ['Trie (Prefix Tree)', 'O(L)', 'O(L)', 'O(L)', 'Prefix: O(L + output)', 'High: O(Σ·N·L)'],
          ['Radix / Compressed Trie', 'O(L)', 'O(L)', 'O(L)', 'Longest Prefix Match', 'Saves single-child nodes'],
          ['Bloom Filter (m bits, k)', 'O(k) probabilistic', 'O(k)', 'NOT supported*', '0% FN, small FP rate', 'Tiny (~10 bits/key for 1% FP)'],
          ['2-Heap (Median Stream)', 'Median: O(1)', 'O(log n)', 'N/A', 'Dynamic median always', 'O(n), low=max, high=min']
        ]
      },
      {
        title: 'Table 7.2: Expected Number of Probes by Load Factor α (Standard Exam Values)',
        headers: ['Load Factor α', 'Chain (Unsucc: 1+α)', 'Chain (Succ: 1+α/2)', 'Linear (Unsucc)', 'Linear (Succ)', 'Double/Uniform (Unsucc)'],
        rows: [
          ['α = 0.25', '1.25', '1.125', '1.39', '1.17', '1.33'],
          ['α = 0.50', '1.50', '1.25', '2.50', '1.50', '2.00'],
          ['α = 0.70', '1.70', '1.35', '6.06', '2.17', '3.33'],
          ['α = 0.75', '1.75', '1.375', '8.50', '2.50', '4.00'],
          ['α = 0.80', '1.80', '1.40', '13.00', '3.00', '5.00'],
          ['α = 0.90', '1.90', '1.45', '50.50', '5.50', '10.00'],
          ['α = 0.95', '1.95', '1.475', '200.50', '10.50', '20.00'],
          ['α = 1.00', '2.00', '1.50', '∞ (Full!)', '—', '∞ (Full!)']
        ]
      },
      {
        title: 'Table 7.3: Collision Resolution Methods — Formulas, Clustering & Guarantees',
        headers: ['Method', 'Probe Formula h(k, i)', 'Clustering Type', 'α Limit', 'Key Requirement / Trap'],
        rows: [
          ['Separate Chaining', 'Bucket h(k) linked list', 'None', 'α > 1 allowed', 'Java 8+ treeifies if len > 8'],
          ['Linear Probing', '(h′(k) + i) mod m', 'Primary Clustering', 'α < 1 (keep ≤ 0.7)', 'Best cache locality, worst cluster'],
          ['Quadratic Probing', '(h′(k) + c₁i + c₂i²) mod m', 'Secondary Clustering', 'α < 0.5 safe', 'Prime m + α<0.5 ensures free slot'],
          ['Double Hashing', '(h₁(k) + i·h₂(k)) mod m', 'None (best OA)', 'α < 1', 'h₂(k) ≠ 0 and gcd(h₂(k), m) = 1'],
          ['Division Hash', 'k mod m', 'Depends on m', '—', 'Avoid m = 2^p or 10^p; pick prime'],
          ['Multiplication Hash', '⌊m · (kA mod 1)⌋', 'Uniform spread', '—', 'A ≈ 0.618; m = 2^p works fine'],
          ['Universal Hashing', 'Random h ∈ H', 'Worst-case immune', '—', 'Pr[h(x)=h(y)] ≤ 1/m'],
          ['Dynamic Rehashing', 'Double m → next prime', 'Resets α ≈ α/2', 'Trigger 0.75', 'Amortized O(1) insert; lazy delete']
        ]
      }
    ],
    formulas: [
      { name: '0-Indexed Binary Heap Mapping', eq: 'P = ⌊[[i − 1|2]]⌋   |   L = 2i + 1   |   R = 2i + 2', note: 'Last internal node: ⌊n/2⌋ − 1' },
      { name: '1-Indexed Binary Heap Mapping', eq: 'P = ⌊[[i|2]]⌋   |   L = 2i   |   R = 2i + 1', note: 'Last internal node: ⌊n/2⌋' },
      { name: 'Build-Heap Linear Proof Series', eq: 'T(n) ≤ [[n|2]] Σ (h = 0 → ∞) [[h|2^h]] = [[n|2]] × 2 = n  ⇒  O(n)', note: 'Exact bottom-up Heapify bound' },
      { name: 'Load Factor', eq: 'α = [[n|m]]', note: 'n = keys, m = table slots' },
      { name: 'Separate Chaining Probes', eq: 'Unsucc = 1 + α   |   Succ = 1 + [[α|2]]', note: 'Simple uniform hashing (SUHA)' },
      { name: 'Linear Probing Probes (Knuth)', eq: 'Unsucc = [[1|2]](1 + [[1|(1 − α)²]])   |   Succ = [[1|2]](1 + [[1|1 − α]])', note: 'Explodes as α → 1' },
      { name: 'Uniform Open Addressing Probes', eq: 'Unsucc ≤ [[1|1 − α]]   |   Succ ≤ [[1|α]] ln([[1|1 − α]])', note: 'Model for Double Hashing' },
      { name: 'Double Hashing Probe Sequence', eq: 'h(k, i) = (h_1(k) + i · h_2(k)) mod m', note: 'h_2(k) ≠ 0, gcd(h_2(k), m) = 1' },
      { name: 'Bloom Filter False Positive Rate', eq: 'p ≈ (1 − e^(−kn/m))^k   |   k_opt = [[m|n]] ln 2', note: '0% False Negative guaranteed!' },
      { name: 'Multiplication Hash (Knuth)', eq: 'h(k) = ⌊m (k A mod 1)⌋,   A = [[√5 − 1|2]] ≈ 0.618', note: 'Works well even for m = 2^p' }
    ],
    workedExamples: [
      {
        title: 'Example 7.1: Bottom-Up Build-Max-Heap on Unsorted Array (0-Indexed)',
        problem: 'Convert the array `A = [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]` (length n = 10, 0-indexed) into a Max-Heap using bottom-up `Build-Max-Heap`. Show the exact final array and perform one `Extract-Max`.',
        diagram: 'fig-it-heap-hash',
        steps: `Given: n = 10 ⇒ last internal node = \`⌊10 / 2⌋ − 1 = 4\`. We run \`Max-Heapify(i)\` for \`i = 4, 3, 2, 1, 0\`.

Step 1 (i = 4, val 16; children: L=9(7), no R):
\`16 ≥ 7\` → no change. \`A = [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]\`

Step 2 (i = 3, val 2; children: L=7(14), R=8(8)):
Max = \`14\` (idx 7) → swap \`A[3] ↔ A[7]\`.
\`A = [4, 1, 3, 14, 16, 9, 10, 2, 8, 7]\`

Step 3 (i = 2, val 3; children: L=5(9), R=6(10)):
Max = \`10\` (idx 6) → swap \`A[2] ↔ A[6]\`.
\`A = [4, 1, 10, 14, 16, 9, 3, 2, 8, 7]\`

Step 4 (i = 1, val 1; children: L=3(14), R=4(16)):
Swap \`A[1](1) ↔ A[4](16)\` → now at idx 4 (L=9(7)): swap \`A[4](1) ↔ A[9](7)\`.
\`A = [4, 16, 10, 14, 7, 9, 3, 2, 8, 1]\`

Step 5 (i = 0, val 4; children: L=1(16), R=2(10)):
• Swap \`A[0](4) ↔ A[1](16)\`
• At idx 1 (L=3(14), R=4(7)): swap \`A[1](4) ↔ A[3](14)\`
• At idx 3 (L=7(2), R=8(8)): swap \`A[3](4) ↔ A[8](8)\`
Final Max-Heap: ==\`[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]\`==

Step 6 (One \`Extract-Max\`):
Return \`16\`, move last element \`1\` to root → \`[1, 14, 10, 8, 7, 9, 3, 2, 4]\` (size=9), sift-down:
\`1↔14\` (idx 1) → \`1↔8\` (idx 3) → \`1↔4\` (idx 8) ⇒ ==\`[14, 8, 10, 4, 7, 9, 3, 2, 1]\`==

Answer: Max-Heap = ==\`[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]\`==; after Extract-Max = ==\`[14, 8, 10, 4, 7, 9, 3, 2, 1]\`==`,
        shortcut: 'যাচাই ট্রিক: প্রতিটি `i ∈ [0..4]`-এর জন্য `A[i] ≥ A[2i+1]` এবং `A[i] ≥ A[2i+2]` চেক করো — একটিও ভাঙলে কোথাও swap বাদ পড়েছে!'
      },
      {
        title: 'Example 7.2: Linear Probing vs Quadratic Probing vs Double Hashing Trace',
        problem: 'Insert keys `10, 22, 31, 4, 15, 28, 17, 88, 59` into a hash table of size m = 11 using: (a) Linear Probing (`h₁(k) = k mod 11`), (b) Quadratic Probing (`(h₁(k) + i²) mod 11`), and (c) Double Hashing (`h₂(k) = 1 + (k mod 10)`).',
        steps: `First compute \`h₁(k) = k mod 11\`:
10→10, 22→0, 31→9, 4→4, 15→4, 28→6, 17→6, 88→0, 59→4

Part (a) — Linear Probing \`(h₁(k) + i) mod 11\`:
• 10→[10], 22→[0], 31→[9], 4→[4]
• 15: h₁=4 (taken) → try **5** ✓
• 28→[6]
• 17: h₁=6 (taken) → try **7** ✓
• 88: h₁=0 (taken) → try **1** ✓
• 59: h₁=4,5,6,7 (all taken!) → **8** ✓ (Notice Primary Clustering at slots 4–9!)
Table (a): ==\`[22, 88, –, –, 4, 15, 28, 17, 59, 31, 10]\`== (Total collisions/extra probes = 7)

Part (b) — Quadratic Probing \`(h₁(k) + i²) mod 11\`:
• 10→[10], 22→[0], 31→[9], 4→[4]
• 15: 4+0=4(X) → 4+1=**5** ✓
• 28→[6]
• 17: 6+0=6(X) → 6+1=**7** ✓
• 88: 0+0=0(X) → 0+1=**1** ✓
• 59: 4+0=4(X), 4+1=5(X), 4+4=**8** ✓
Table (b): ==\`[22, 88, –, –, 4, 15, 28, 17, 59, 31, 10]\`==

Part (c) — Double Hashing \`(h₁(k) + i·h₂(k)) mod 11\`, \`h₂(k) = 1 + (k mod 10)\`:
• 10→[10], 22→[0], 31→[9], 4→[4]
• 15: h₁=4(X), h₂=1+5=6 ⇒ (4+6)%11=10(X), (4+12)%11=**5** ✓
• 28→[6]
• 17: h₁=6(X), h₂=1+7=8 ⇒ (6+8)%11=**3** ✓ (jumped away from cluster!)
• 88: h₁=0(X), h₂=1+8=9 ⇒ (0+9)%11=9(X), (0+18)%11=**7** ✓
• 59: h₁=4(X), h₂=1+9=10 ⇒ (4+10)%11=3(X), (4+20)%11=**2** ✓
Table (c): ==\`[22, –, 59, 17, 4, 15, 28, 88, –, 31, 10]\`== (slots broken cleanly, zero long cluster!)`,
        shortcut: 'Double Hashing-এ `h₂(k) = 1 + (k mod (m − 1))` নিলে `h₂` সর্বদা `[1, m − 1]` রেঞ্জে থাকে — কখনোই 0 হয় না এবং prime `m`-এর সাথে সহ-মৌলিক (coprime) থাকে!'
      },
      {
        title: 'Example 7.3: Expected Search Cost Calculation Across Collision Strategies',
        problem: 'A hash table of size m = 100 stores n = 75 keys (so Load Factor α = 0.75). Compute the expected number of probes for both Unsuccessful and Successful searches under: (a) Separate Chaining, (b) Linear Probing, and (c) Double Hashing / Uniform Open Addressing.',
        steps: `Given: \`n = 75, m = 100\` ⇒ \`α = [[75|100]] = 0.75\`, \`1 − α = 0.25\`.

Part (a) — Separate Chaining:
• Unsuccessful = \`1 + α = 1 + 0.75\` = ==1.75 probes==
• Successful = \`1 + [[α|2]] = 1 + 0.375\` = ==1.375 probes==

Part (b) — Linear Probing (Knuth):
• Unsuccessful = \`[[1|2]] (1 + [[1|(1 − α)²]]) = [[1|2]] (1 + [[1|0.0625]]) = [[1|2]] (1 + 16)\` = ==8.50 probes==
• Successful = \`[[1|2]] (1 + [[1|1 − α]]) = [[1|2]] (1 + 4)\` = ==2.50 probes==

Part (c) — Uniform Open Addressing / Double Hashing:
• Unsuccessful ≤ \`[[1|1 − α]] = [[1|0.25]]\` = ==4.00 probes==
• Successful ≤ \`[[1|α]] ln([[1|1 − α]]) = [[1|0.75]] ln(4) = [[1.3863|0.75]]\` = ==1.85 probes==

Answer: (a) Chaining: ==1.75 / 1.375==; (b) Linear: ==8.50 / 2.50==; (c) Double: ==4.00 / 1.85==`,
        shortcut: 'α = 0.75 হলেই Linear Probing-এর অসফল সার্চ (8.5) Double Hashing-এর দ্বিগুণের বেশি (4.0) এবং Chaining-এর প্রায় ৫ গুণ (1.75) হয়ে যায়!'
      },
      {
        title: 'Example 7.4: Running Median Stream Using 2 Heaps (Max-Heap + Min-Heap)',
        problem: 'Trace the 2-Heap Running Median algorithm as the stream `[5, 15, 1, 3, 2, 8]` arrives one number at a time. Report the contents of `low` (Max-Heap), `high` (Min-Heap), and the median after each insertion.',
        steps: `Invariant: \`low\` stores smaller half (Max-Heap), \`high\` stores larger half (Min-Heap); \`max(low) ≤ min(high)\` and \`len(low) − len(high) ∈ {0, 1}\`.

• Insert \`5\`: low=[5], high=[] → Median = ==5==
• Insert \`15\`: 15 > 5 ⇒ high=[15]; low=[5], high=[15] → Median = \`[[5 + 15|2]]\` = ==10==
• Insert \`1\`: 1 ≤ 5 ⇒ low=[5, 1], high=[15] → Median = \`low.top()\` = ==5==
• Insert \`3\`: 3 ≤ 5 ⇒ low=[5, 1, 3], rebalance move 5 → high: low=[3, 1], high=[5, 15] → Median = \`[[3 + 5|2]]\` = ==4==
• Insert \`2\`: 2 ≤ 3 ⇒ low=[3, 1, 2], high=[5, 15] → Median = \`low.top()\` = ==3==
• Insert \`8\`: 8 > 3 ⇒ high=[5, 8, 15], sizes 3 vs 3 ✓ → Median = \`[[3 + 5|2]]\` = ==4==

Check Final Sorted Stream: \`[1, 2, 3 | 5, 8, 15]\` ⇒ median = \`(3 + 5)/2 = 4\` ✓

Answer: Medians sequence = ==\`[5, 10, 5, 4, 3, 4]\`== (O(log n) per insert, O(1) median query)`,
        shortcut: 'সবসময় `low` হিপে আগে ঢোকাও → `low.top()`-কে `high`-এ পাঠাও → যদি `len(high) > len(low)` হয় তবে `high.top()` ফেরত `low`-এ আনো! মাত্র ৩ লাইনের বাগ-মুক্ত কোড!'
      },
      {
        title: 'Example 7.5: Bloom Filter Bit-Array Design (Optimal k & False Positive Rate)',
        problem: 'Design a Bloom Filter to store n = 1,000,000 URLs using m = 10,000,000 bits (~1.25 MB, i.e., 10 bits/key). Calculate (a) the optimal number of hash functions `k_opt`, and (b) the approximate False Positive Probability `p`.',
        steps: `Given Data:
\`n = 10^6\`, \`m = 10^7\` ⇒ \`[[m|n]] = 10\` bits per element.

Step 1 (Optimal Number of Hash Functions \`k_opt\`):
Formula: \`k_opt = [[m|n]] ln 2\`
\`k_opt = 10 × 0.69315 = 6.93\` ⇒ choose **k = ==7==**

Step 2 (Approximate False Positive Probability \`p\`):
Formula: \`p ≈ (1 − e^(−kn/m))^k\`
Exponent: \`−[[kn|m]] = −[[7|10]] = −0.7\`
\`e^(−0.7) ≈ 0.4966\`
\`1 − 0.4966 = 0.5034\`
\`p ≈ (0.5034)^7 ≈ 0.00819\` = ==0.82%==
(Quick sanity rule: ~9.6 bits/key gives ~1% FP; 10 bits/key gives ~0.82% FP ✓)

Step 3 (Memory Savings Check):
Storing 1M URLs (avg 60 bytes each) in a Hash Set requires **≥ 60 MB**; this Bloom Filter uses only **1.25 MB** (**48× smaller!**) with **0% false negatives**.

Answer: (a) \`k_opt = ==7==\`, (b) False Positive Rate ≈ ==0.82%== (0% False Negative)`,
        shortcut: 'দ্রুত হিসাবের রুল-অব-থাম্ব: প্রতি কী-তে **~9.6 বিট** দিলে False Positive ≈ 1% (`k ≈ 7`); প্রতি কী-তে আরও **4.8 বিট** বাড়ালে False Positive **10 গুণ** কমে যায়!'
      }
    ],
    setterTraps: [
      'Build-Heap Complexity ফাঁদ: nটি উপাদানে n বার Heapify দেখে অনেকেই O(n log n) দাগিয়ে দেয়! Bottom-up Build-Heap-এর সঠিক সময় O(n) (কারণ অর্ধেক নোড পাতা ও Σ h/2^h = 2)। কেবল n বার top-down Insert করলেই O(n log n)!',
      'Min in Max-Heap ফাঁদ: Max-Heap-এ Max পাওয়া যায় O(1)-এ, কিন্তু Min পাওয়া যায় না O(1) বা O(log n)-এ! Min পাতাগুলোর যেকোনো একটিতে থাকতে পারে ⇒ Ω(n) = O(n) সময় লাগে।',
      'Open Addressing-এ Delete ফাঁদ: Linear/Quadratic/Double probing-এ কোনো কী মুছে স্লটটি সরাসরি EMPTY করলে একই ক্লাস্টারে থাকা পরের কী-গুলো আর খুঁজে পাওয়া যাবে না! অবশ্যই DELETED (Tombstone) মার্কার দিতে হয়।',
      'Double Hashing শর্ত ফাঁদ: যদি কোনো কী-এর জন্য h₂(k) = 0 হয়, তবে সব প্রোব একই স্লটে আটকে অসীম লুপ (infinite loop) তৈরি হয়! আর gcd(h₂(k), m) > 1 হলে টেবিলের সব স্লট পরিদর্শিত হয় না।',
      'Heap Sort স্থিতিশীলতা ফাঁদ: Heap Sort Worst-case O(n log n) ও In-place হলেও এটি **Unstable** (সমান মানের আপেক্ষিক ক্রম নষ্ট করে)!',
      'Bloom Filter False Negative ফাঁদ: Bloom Filter-এ **False Positive** সম্ভব ("আছে" বললেও না থাকতে পারে), কিন্তু **False Negative কখনোই সম্ভব নয় (0%)** ("নেই" বললে নিশ্চিতভাবেই নেই!) — এবং সাধারণ Bloom Filter-এ Delete করা যায় না।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Heap / Hashing / Probabilistic সমস্যায় ৪ ধাপে এগোও: (১) কোয়েরি ধরন চেনো — dynamic min/max বা top-k/streaming median ⇒ Binary Heap (1-heap বা 2-heap); exact key lookup ⇒ Hash Table; prefix/autocomplete ⇒ Trie; huge set membership with tiny RAM ⇒ Bloom Filter; (২) Heap প্রশ্নে 0-indexed (2i+1, 2i+2) না 1-indexed (2i, 2i+1) তা আগে লিখে নাও; (৩) Hashing প্রশ্নে Load Factor α = n/m বের করে প্রোবিং সূত্র ও Tombstone/Rehashing শর্ত যাচাই করো; (৪) Probability/Bit প্রশ্নে মনে রাখো: Universal Hash ⇒ worst-case immunity; Bloom Filter ⇒ 0% FN, k_opt = (m/n) ln 2।',
    mcqs: [
      {
        q: 'In a 0-indexed binary heap stored in an array, the parent, left child, and right child of index i are:',
        options: [
          '⌊i/2⌋, 2i, 2i+1',
          '⌊(i−1)/2⌋, 2i+1, 2i+2',
          '⌊(i+1)/2⌋, 2i−1, 2i',
          '⌊(i−1)/2⌋, 2i, 2i+1'
        ],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '0-indexed array-তে Root=0, Left=1, Right=2 ⇒ ==`P = ⌊(i−1)/2⌋, L = 2i+1, R = 2i+2`==। (`⌊i/2⌋, 2i, 2i+1` হলো 1-indexed!)'
      },
      {
        q: 'What is the worst-case time complexity of building a Binary Max-Heap from an unsorted array of n elements using bottom-up Heapify?',
        options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n^2)'],
        ans: 0,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'উচ্চতা h-এর নোড সংখ্যা ≤ ⌈n/2^(h+1)⌉ ⇒ মোট কাজ ≤ [[n|2]] Σ (h/2^h) = [[n|2]] × 2 = n ⇒ ==O(n)==।'
      },
      {
        q: 'What is the time complexity of finding the MINIMUM element inside a Binary Max-Heap containing n distinct elements?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Max-Heap-এ সর্বনিম্ন উপাদানটি যেকোনো পাতায় (⌈n/2⌉টি) থাকতে পারে এবং পাতাগুলোর মধ্যে কোনো ক্রম নেই ⇒ সব পাতা দেখতে ==O(n)== লাগে।'
      },
      {
        q: 'Which of the following is TRUE about Heap Sort?',
        options: [
          'O(n log n) worst-case, O(1) auxiliary space, Unstable',
          'O(n log n) worst-case, O(n) auxiliary space, Stable',
          'O(n^2) worst-case, O(1) auxiliary space, Stable',
          'O(n log n) best-case, O(log n) auxiliary space, Stable'
        ],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Heap Sort সব ক্ষেত্রে O(n log n), ইন-প্লেস (O(1) extra space), কিন্তু দূরবর্তী swap-এর কারণে ==Unstable==।'
      },
      {
        q: 'To find the top K largest elements from an unsorted array of n elements (K ≪ n) most efficiently using a heap, you should use:',
        options: [
          'A Max-Heap of size n in O(n log n)',
          'A Min-Heap of size K in O(n log K)',
          'A Max-Heap of size K in O(n log K)',
          'A Min-Heap of size n in O(K log n)'
        ],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'আকার-K **Min-Heap** রাখলে top-এ বর্তমান Kতম বড়টি থাকে; এর চেয়ে বড় এলেই pop+push করে প্রতিবার O(log K) ⇒ মোট ==O(n log K)==।'
      },
      {
        q: 'In the 2-Heap Running Median algorithm, the two heaps used are:',
        options: [
          'Two Min-Heaps',
          'Two Max-Heaps',
          'Max-Heap for smaller half, Min-Heap for larger half',
          'Min-Heap for smaller half, Max-Heap for larger half'
        ],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'ছোট অর্ধাংশের সর্বোচ্চ ও বড় অর্ধাংশের সর্বনিম্ন উপাদান O(1)-এ পেতে ==Max-Heap (lower) + Min-Heap (upper)== দরকার।'
      },
      {
        q: 'In a hash table using Separate Chaining with load factor α = 2, the expected number of probes for an UNSUCCESSFUL search (under simple uniform hashing) is:',
        options: ['1.5', '2.0', '3.0', '4.0'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Separate Chaining অসফল সার্চ = 1 + α = 1 + 2 = ==3.0== (সফল সার্চ = 1 + α/2 = 2.0)।'
      },
      {
        q: 'Using Knuth’s formula for Linear Probing, what is the expected number of probes for an unsuccessful search when load factor α = 0.5?',
        options: ['1.5', '2.0', '2.5', '4.0'],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'সূত্র: [[1|2]](1 + [[1|(1 − α)²]]) = [[1|2]](1 + [[1|0.25]]) = [[1|2]](1 + 4) = ==2.5=='
      },
      {
        q: 'Which collision resolution technique suffers from Secondary Clustering (but NOT Primary Clustering)?',
        options: ['Separate Chaining', 'Linear Probing', 'Quadratic Probing', 'Double Hashing'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'একই প্রাথমিক হ্যাশ h′(k)-এর কী-গুলো একই quadratic offset অনুসরণ করে ⇒ ==Quadratic Probing== এ Secondary Clustering হয়।'
      },
      {
        q: 'For Double Hashing h(k, i) = (h₁(k) + i·h₂(k)) mod m to guarantee visiting all m slots of the table, which condition is mandatory?',
        options: [
          'h₂(k) must always be even',
          'h₂(k) must equal h₁(k)',
          'h₂(k) ≠ 0 and gcd(h₂(k), m) = 1',
          'm must be a power of 2'
        ],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'সব mটি স্লট পরিদর্শনের জন্য ==`h₂(k) ≠ 0` এবং `gcd(h₂(k), m) = 1`== (coprime) বাধ্যতামূলক।'
      },
      {
        q: 'Why must Open Addressing use a Tombstone (DELETED marker) instead of setting a deleted slot directly to EMPTY?',
        options: [
          'To keep track of load factor',
          'To avoid breaking probe chains for keys inserted later past that slot',
          'To reduce memory usage',
          'To allow α > 1'
        ],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সরাসরি EMPTY করলে ওই স্লট পার হয়ে ইনসার্ট করা পরবর্তী কী-গুলোর সার্চ অকালে থেমে "not found" ভুল উত্তর দেবে! তাই ==Tombstone== দরকার।'
      },
      {
        q: 'Which value of m is BEST for the Division Hash Method h(k) = k mod m?',
        options: ['A power of 2 (e.g., 1024)', 'A power of 10 (e.g., 1000)', 'A prime number not close to a power of 2', 'Any even composite number'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '2^p বা 10^p নিলে কেবল শেষ বিট/ডিজিট হ্যাশে ব্যবহৃত হয়। সেরা পছন্দ: ==A prime number not close to a power of 2==।'
      },
      {
        q: 'In Java 8+ HashMap, when a single bucket’s linked list exceeds a threshold (TREEIFY_THRESHOLD = 8) and table capacity ≥ 64, it converts into a:',
        options: ['Binary Min-Heap', 'Red-Black Tree', 'AVL Tree', 'Trie'],
        ans: 1,
        tag: 'PGCB/BPDB IT',
        examTag: 'PGCB/BPDB IT',
        exp: 'Java 8+ HashMap Worst-case O(n) কলিশন অ্যাটাক ঠেকাতে চেইনটিকে ==Red-Black Tree== (O(log n)) এ রূপান্তর করে।'
      },
      {
        q: 'What is the time complexity of searching whether any word with a given prefix of length L exists in a Trie containing N words?',
        options: ['O(1)', 'O(L)', 'O(log N)', 'O(N · L)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Trie-তে রুট থেকে প্রেফিক্সের Lটি অক্ষর ধরে নিচে নামলেই হয় — মোট শব্দ সংখ্যা N-এর ওপর নির্ভরশীল নয় ⇒ ==O(L)==।'
      },
      {
        q: 'Which statement about a standard Bloom Filter is ALWAYS TRUE?',
        options: [
          'It can produce False Negatives but never False Positives',
          'It can produce False Positives but never False Negatives',
          'It supports exact O(1) deletion natively',
          'It stores the actual keys in compressed form'
        ],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'কোনো বিট `0` হলে উপাদানটি নিশ্চিতভাবেই নেই (**0% False Negative**); সব বিট `1` হলে কলিশনের কারণে ভুলবশত "আছে" বলতে পারে (**False Positive সম্ভব**)।'
      },
      {
        q: 'For a Bloom Filter with m bits and n inserted elements, the optimal number of independent hash functions k that minimizes the false positive rate is:',
        options: ['k = m / n', 'k = (m / n) ln 2', 'k = (n / m) ln 2', 'k = √(m / n)'],
        ans: 1,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'ফস-পজিটিভ p = (1 − e^(−kn/m))^k মিনিমাইজ করলে পাওয়া যায় ==`k = (m / n) ln 2 ≈ 0.693 (m/n)`==।'
      },
      {
        q: 'Insert keys 12, 22, 32 into a hash table of size m = 10 using Linear Probing (h(k) = k mod 10). Where is key 32 placed?',
        options: ['Slot 2', 'Slot 3', 'Slot 4', 'Slot 5'],
        ans: 2,
        tag: 'BCC/BTCL IT',
        examTag: 'BCC/BTCL IT',
        exp: '12 mod 10 = 2 → slot 2;\n22 mod 10 = 2 (full) → slot 3;\n32 mod 10 = 2 (full), 3 (full) → ==Slot 4=='
      },
      {
        q: 'What is the amortized time complexity of inserting an element into a dynamically resizing Hash Table that doubles capacity and rehashes when α exceeds 0.75?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'প্রতিবার O(n) rehash ঘটলেও তার আগে Ω(n) সংখ্যক সাধারণ O(1) ইনসার্ট হয়ে থাকে ⇒ গড়/Amortized cost = [[O(n)|n]] = ==O(1)==।'
      },
      {
        q: 'In a Max-Heap represented as a 1-indexed array of n = 25 elements, the leaf nodes occupy indices:',
        options: ['12 to 25', '13 to 25', '14 to 25', '0 to 12'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '1-indexed হিপে শেষ ইন্টারনাল নোড = ⌊25/2⌋ = 12। তাই পাতাগুলো = ==13 to 25== (মোট 13টি পাতা)।'
      },
      {
        q: 'What is the exact value of the convergent series Σ (h = 0 → ∞) (h / 2^h) used in the Build-Heap O(n) proof?',
        options: ['1', '1.5', '2', '4'],
        ans: 2,
        tag: 'BUET CSE IT',
        examTag: 'BUET CSE IT',
        exp: 'Σ (h = 0 → ∞) h x^h = [[x|(1−x)²]]।\nx = [[1|2]] বসালে = [[0.5|0.25]] = ==2=='
      }
    ],
    written: [
      {
        q: 'Prove mathematically that the bottom-up `BUILD-MAX-HEAP` algorithm runs in linear time `O(n)`, not `O(n log n)`. Also write the pseudocode for `MAX-HEAPIFY` and `BUILD-MAX-HEAP` (0-indexed).',
        marks: 15,
        diagram: 'fig-it-heap-hash',
        framework: '১) `MAX-HEAPIFY` ও `BUILD-MAX-HEAP` কোড → ২) উচ্চতা h-এ নোড সংখ্যা ≤ ⌈n/2^(h+1)⌉ → ৩) Σ(h/2^h) = 2 প্রমাণ → ৪) O(n) উপসংহার',
        modelAnswer: `Step 1 (Pseudocode — 0-Indexed):
\`function maxHeapify(A, n, i):\`
  \`largest = i; L = 2*i + 1; R = 2*i + 2\`
  \`if L < n and A[L] > A[largest]: largest = L\`
  \`if R < n and A[R] > A[largest]: largest = R\`
  \`if largest != i:\`
    \`swap(A[i], A[largest])\`
    \`maxHeapify(A, n, largest)\`

\`function buildMaxHeap(A, n):\`
  \`for i from floor(n/2) − 1 down to 0:\`
    \`maxHeapify(A, n, i)\`

Step 2 (Exact Cost Bound — CLRS Theorem 6.3):
• একটি n-উপাদানের Complete Binary Tree-এর উচ্চতা \`⌊log₂ n⌋\`।
• উচ্চতা \`h\`-এ (পাতা = \`h=0\`) সর্বোচ্চ নোড সংখ্যা ≤ **⌈[[n|2^(h+1)]]⌉**।
• উচ্চতা \`h\`-এ থাকা প্রতিটি নোডে \`maxHeapify\` চালানোর সর্বোচ্চ সময় **O(h)**।
∴ মোট সময়:
\`T(n) ≤ Σ (h = 0 → ⌊log₂ n⌋) ⌈[[n|2^(h+1)]]⌉ · O(h) = O(n · Σ (h = 0 → ∞) [[h|2^h]])\`

Step 3 (Evaluating the Infinite Series):
জ্যামিতিক ধারা \`Σ (h = 0 → ∞) x^h = [[1|1 − x]]\` (∣x∣ < 1) কে x-এর সাপেক্ষে অন্তরীকরণ করে x গুণ করলে:
\`Σ (h = 0 → ∞) h x^h = [[x|(1 − x)²]]\`
\`x = [[1|2]]\` বসালে:
\`Σ (h = 0 → ∞) [[h|2^h]] = [[1/2|(1 − 1/2)²]] = [[1/2|1/4]] = 2\`

Step 4 (Conclusion):
\`T(n) ≤ O(n · 2)\` = ==**O(n)**== ✓
(সমান উচ্চতায় অধিকাংশ নোডই পাতা বা পাতার ঠিক ওপরে — তাই গড় কাজ ধ্রুবক!)`
      },
      {
        q: 'Compare Separate Chaining and Open Addressing (Linear Probing, Quadratic Probing, Double Hashing) on memory, cache performance, clustering, deletion, and behavior at high load factor. Given `m = 10`, `h₁(k) = k mod 10`, `h₂(k) = 7 − (k mod 7)`, insert `27, 17, 37, 47` using Double Hashing and show every probe.',
        marks: 10,
        framework: '১) ৪টি পদ্ধতির তুলনা → ২) Double Hashing সূত্র → ৩) `27, 17, 37, 47` পূর্ণ প্রোব ট্রেস → ৪) সতর্কতা (coprime শর্ত)',
        modelAnswer: `Step 1 (Comparison):
• **Separate Chaining**: α > 1 সম্ভব, সহজ ডিলিট, কোনো clustering নেই, তবে pointer মেমোরি ও cache miss বেশি।
• **Linear Probing**: সেরা cache locality, কিন্তু ভয়াবহ **Primary Clustering** (α = 0.9 ⇒ 50.5 অসফল প্রোব!)।
• **Quadratic Probing**: Primary clustering নেই, কিন্তু **Secondary Clustering**; prime \`m\` ও \`α < 0.5\` দরকার।
• **Double Hashing**: কোনো clustering নেই, সেরা Open Addressing; শর্ত \`h₂(k) ≠ 0\` এবং \`gcd(h₂(k), m) = 1\`।

Step 2 (Double Hashing Trace: \`m = 10, h₁(k) = k mod 10, h₂(k) = 7 − (k mod 7)\`):
• **Insert \`27\`**: \`h₁(27) = 7\` (empty) → ==Slot 7==
• **Insert \`17\`**: \`h₁(17) = 7\` (taken); \`h₂(17) = 7 − (17 mod 7) = 7 − 3 = 4\`
  – i=1: \`(7 + 4) mod 10 = 1\` (empty) → ==Slot 1==
• **Insert \`37\`**: \`h₁(37) = 7\` (taken); \`h₂(37) = 7 − (37 mod 7) = 7 − 2 = 5\`
  – i=1: \`(7 + 5) mod 10 = 2\` (empty) → ==Slot 2==
• **Insert \`47\`**: \`h₁(47) = 7\` (taken); \`h₂(47) = 7 − (47 mod 7) = 7 − 5 = 2\`
  – i=1: \`(7 + 2) mod 10 = 9\` (empty) → ==Slot 9==

Step 3 (Final Note on Coprimality):
এখানে \`m = 10\` (যৌগিক সংখ্যা) হওয়ায় \`h₂ = 2\` বা \`5\` পেলে সব স্লট ভিজিট হবে না (\`gcd(2, 10) = 2\`) — তাই বাস্তবে সর্বদা **Prime m** (যেমন 11, 13, …) নেওয়া উচিত!`
      },
      {
        q: 'Design a Trie (Prefix Tree) supporting `insert(word)`, `search(word)`, and `startsWith(prefix)` in `O(L)` time. Analyze its time and space complexity compared to a Hash Table, and briefly explain how a Radix (Compressed) Trie saves memory.',
        marks: 10,
        framework: '১) Node স্ট্রাকচার (`children`, `isEnd`) → ২) ৩টি ফাংশন কোড → ৩) Trie vs Hash Table → ৪) Radix Trie অপটিমাইজেশন',
        modelAnswer: `Step 1 (Trie Node & Methods — lowercase a–z):
\`class TrieNode:\`
  \`children = array[26] initialized to NULL\`
  \`isEnd = false\`

\`class Trie:\`
  \`root = new TrieNode()\`

  \`insert(word):\`
    \`cur = root\`
    \`for ch in word:\`
      \`idx = ch − 'a'\`
      \`if cur.children[idx] == NULL: cur.children[idx] = new TrieNode()\`
      \`cur = cur.children[idx]\`
    \`cur.isEnd = true\`

  \`search(word):\`
    \`node = _traverse(word)\`
    \`return node != NULL and node.isEnd\`

  \`startsWith(prefix):\`
    \`return _traverse(prefix) != NULL\`

  \`_traverse(str):\`
    \`cur = root\`
    \`for ch in str:\`
      \`idx = ch − 'a'\`
      \`if cur.children[idx] == NULL: return NULL\`
      \`cur = cur.children[idx]\`
    \`return cur\`

Step 2 (Complexity vs Hash Table):
• **Time**: Trie — \`insert/search/startsWith\` সবই নিশ্চিত **O(L)** (কলিশন নেই); Hash Table — \`insert/search\` গড় O(L) (হ্যাশ করতে L লাগে, worst-case কলিশন হতে পারে) কিন্তু **\`startsWith\` সমর্থন করে না** (O(N·L) স্ক্যান লাগে!)।
• **Space**: Trie **O(Σ · N · L)** (প্রতি নোডে 26টি পয়েন্টার!); Hash Table **O(N · L)** (অনেক কম)।

Step 3 (Radix / Compressed Trie):
যদি কোনো নোডের কেবল **১টি চাইল্ড** থাকে এবং সেটি শব্দের শেষ না হয়, তবে ওই শৃঙ্খলটিকে সংকুচিত করে একটি **multi-character edge label**-এ পরিণত করা হয় (যেমন \`c→a→t→e→r\` → \`"cater"\`), ফলে নোড সংখ্যা ও মেমোরি নাটকীয়ভাবে কমে যায়।`
      },
      {
        q: 'Explain the working principle of a Bloom Filter with a concrete diagram/trace. Derive the optimal number of hash functions `k_opt = (m/n) ln 2`, and explain why Bloom Filters have ZERO false negatives but possible false positives.',
        marks: 15,
        framework: '১) গঠন (m bits, k hashes) ও Insert/Query → ২) কেন 0% FN কিন্তু FP সম্ভব → ৩) `p ≈ (1 − e^(−kn/m))^k` ডেরিভেশন → ৪) `k_opt` প্রমাণ ও বাস্তব ব্যবহার',
        modelAnswer: `Step 1 (Working Principle):
• একটি **m-বিটের বিট অ্যারে** \`B[0..m−1]\` (শুরুতে সব \`0\`) এবং **kটি স্বাধীন ইউনিফর্ম হ্যাশ ফাংশন** \`h₁, …, h_k\`।
• **Insert(x)**: প্রতিটি \`i ∈ [1..k]\`-এর জন্য \`B[h_i(x)] = 1\` সেট করো।
• **Query(x)**: সব \`B[h_i(x)] == 1\` হলে বলো **"Possibly Present"**; যেকোনো ১টি \`0\` পেলেই বলো **"Definitely NOT Present"**।

Step 2 (Zero False Negatives vs Possible False Positives):
• **0% False Negative**: একবার \`x\` ইনসার্ট করলে তার kটি বিট \`1\` হয়ে যায় এবং সাধারণ Bloom Filter-এ কখনোই \`0\` করা হয় না। তাই পরে \`Query(x)\` করলে কখনোই \`0\` পাওয়া সম্ভব নয়!
• **False Positive সম্ভব**: অন্য অনেক উপাদান \`y₁, y₂, …\` ইনসার্ট করার ফলে কলিশনের মাধ্যমে \`x\`-এর kটি বিট সবকটিই \`1\` হয়ে যেতে পারে, যদিও \`x\` কখনো ইনসার্ট করা হয়নি!

Step 3 (False Positive Rate & \`k_opt\` Derivation):
১টি হ্যাশে কোনো নির্দিষ্ট বিট \`0\` থাকার সম্ভাবনা = \`1 − [[1|m]]\`।
nটি উপাদান (মোট \`kn\` বার বিট সেট) করার পর একটি বিট \`0\` থাকার সম্ভাবনা:
\`Pr[bit = 0] = (1 − [[1|m]])^(kn) ≈ e^(−kn/m)\`
∴ বিটটি \`1\` হওয়ার সম্ভাবনা ≈ \`1 − e^(−kn/m)\`।
অজানা কী \`x\`-এর সব kটি বিট \`1\` হওয়ার (False Positive) সম্ভাবনা:
==\`p ≈ (1 − e^(−kn/m))^k\`==

\`ln(p) = k · ln(1 − e^(−kn/m))\` কে \`k\`-এর সাপেক্ষে মিনিমাইজ করতে \`d/dk = 0\` বসালে এবং \`q = e^(−kn/m)\` ধরলে:
\`ln(1 − q) + [[q ln q|1 − q]] = 0\` ⇒ প্রতিসাম্য থেকে **\`q = [[1|2]]\`** (অর্থাৎ ঠিক অর্ধেক বিট \`1\` ও অর্ধেক \`0\`!)।
\`e^(−kn/m) = [[1|2]]\` ⇒ \`−[[kn|m]] = −ln 2\` ⇒ ==\`k_opt = [[m|n]] ln 2 ≈ 0.693 [[m|n]]\`== ✓

Step 4 (Real-World Uses):
Google Chrome Safe Browsing, Apache Cassandra / RocksDB SSTable ডিস্ক-লুকআপ এড়ানো, CDN cache filtering (one-hit-wonder filter) ও Web Crawler URL deduplication।`
      }
    ]
  }
];

module.exports = CHAPTERS_5_TO_7;
