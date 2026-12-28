// Programming (C/C++/Java/Python), OOP & Data Structures / Algorithms — Part 3: Chapters 8 to 10 (IT & CSE Book 1 of 4)
// BB Assistant Programmer • Combined Bank Officer (IT) • BUET CSE Govt IT • BCC / BTCL / PGCB / BPDB IT
// Reference: Cormen et al. (CLRS), Seymour Lipschutz, Horowitz-Sahni-Rajasekaran, Kleinberg & Tardos

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: Sorting, Searching & Divide-and-Conquer Algorithms
  // =========================================================================
  {
    id: 'it-dsa-ch8-sorting-searching-dnc',
    title: 'Chapter 8: Sorting, Searching & Divide-and-Conquer Algorithms',
    textbook: 'CLRS (Ch. 2, 6, 7 & 8) • Seymour Lipschutz (Ch. 9) • Horowitz-Sahni-Rajasekaran (Ch. 3) • BB AP / Bank IT / BUET CSE Govt IT',
    basicsBn: 'সর্টিং (Sorting) ও সার্চিং (Searching) হলো কম্পিউটার সায়েন্স ও অ্যালগরিদমের সবচেয়ে ভিত্তিমূলক অধ্যায়। একটি অগোছালো ডেটা সেটে কোনো মান খুঁজতে Linear Search-এ O(n) সময় লাগে, কিন্তু ডেটা সাজানো (Sorted) থাকলে Binary Search দিয়ে মাত্র O(log n) সময়ে — অর্থাৎ ১০ লক্ষ উপাদানের মধ্য থেকেও সর্বোচ্চ ২০টি তুলনায় — মানটি খুঁজে বের করা যায়! একইভাবে, Divide-and-Conquer (ভাগ করো ও জয় করো) কৌশলের মাধ্যমে Merge Sort ও Quick Sort জটিল O(n²) সমস্যাকে O(n log n)-এ নামিয়ে আনে। আবার Decision Tree প্রমাণ দেখায় যে কেবল তুলনার মাধ্যমে (Comparison-based) কোনো অ্যালগরিদমই Ω(n log n)-এর চেয়ে দ্রুত হতে পারে না — কিন্তু Counting, Radix ও Bucket Sort তুলনা এড়িয়ে বিশেষ শর্তে O(n) সময়ে কাজ করে! BB Assistant Programmer, Combined Bank Officer (IT) এবং BUET CSE Govt IT পরীক্ষায় Stability, In-place বৈশিষ্ট্য, Best/Avg/Worst জটিলতা, Lomuto বনাম Hoare partition, Inversion Count এবং Counting/Radix Sort-এর স্টেপ-ট্রেস থেকে প্রতি বছর একাধিক প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Searching Algorithms: Linear, Binary (incl. Binary Search on Answer), Interpolation & Ternary Search',
        body: 'সার্চিং অ্যালগরিদম নির্ধারণ করে কোনো অ্যারে বা সার্চ স্পেসে লক্ষ্য মান (key) কত দ্রুত খুঁজে পাওয়া যাবে। ডেটা সাজানো আছে কি না এবং ডিস্ট্রিবিউশন সমান (uniform) কি না তার ওপর অ্যালগরিদম নির্বাচন নির্ভর করে।',
        bullets: [
          'Linear Search (Sequential Search): সাজানো বা অসাজানো যেকোনো অ্যারে/লিংকড লিস্টে কাজ করে। Best `O(1)`, Avg/Worst `O(n)`, Space `O(1)`। Sentinel Linear Search লুপের বাউন্ডারি চেক বাদ দিয়ে কনস্ট্যান্ট ফ্যাক্টর কমায় কিন্তু অ্যাসিম্পটোটিক জটিলতা `O(n)`-ই থাকে।',
          'Binary Search (Sorted Array): প্রতি ধাপে সার্চ স্পেস অর্ধেক করে: `T(n) = T(n/2) + O(1) ⇒ O(log n)`। ইটারেটিভ সংস্করণে Space `O(1)`, রিকার্সিভে `O(log n)` কল স্ট্যাক। **Integer Overflow এড়াতে** `mid = (low + high) / 2`-এর বদলে সর্বদা `mid = low + (high - low) / 2` লিখতে হয়! সর্বোচ্চ তুলনা সংখ্যা ⌊log₂ n⌋ + 1।',
          'Lower Bound ও Upper Bound: ডুপ্লিকেট উপাদানযুক্ত সর্টেড অ্যারেতে **Lower Bound** প্রথম সূচক দেয় যেখানে `a[i] >= key`, আর **Upper Bound** প্রথম সূচক দেয় যেখানে `a[i] > key`। কোনো মানের মোট পুনরাবৃত্তি সংখ্যা = `upper_bound(key) - lower_bound(key)` — উভয়ই `O(log n)`!',
          'Binary Search on Answer (Parametric Search): যখন সরাসরি অ্যারে নয় বরং একটি **Monotonic Predicate** `P(x)` (যেমন: F, F, F, T, T, T) থাকে, তখন উত্তর পরিসর `[lo, hi]`-এর ওপর বাইনারি সার্চ চালিয়ে ন্যূনতম বা সর্বোচ্চ বৈধ মান বের করা যায় (যেমন: Book Allocation, Aggressive Cows, Koko Eating Bananas) — জটিলতা `O(T_check × log(Range))`।',
          'Interpolation Search: সর্টেড ও **Uniformly Distributed** ডেটায় ফোনবুকের মতো আনুমানিক অবস্থান হিসাব করে: `pos = low + ((key - a[low]) * (high - low)) / (a[high] - a[low])`। Average `O(log log n)` (অতি দ্রুত!), কিন্তু অত্যন্ত অসম (skewed/exponential) ডেটায় Worst `O(n)`! (লক্ষ্য রাখো: `a[high] == a[low]` হলে ভাগ শূন্য এড়াতে আলাদা চেক জরুরি।)',
          'Ternary Search: **Unimodal** ফাংশনের (যেমন প্রথমে বেড়ে পরে কমে) সর্বোচ্চ বা সর্বনিম্ন মান খুঁজতে সার্চ স্পেস ৩ ভাগ করে: `T(n) = T(2n/3) + O(1) ⇒ O(log₃ n)`। তবে সাধারণ সর্টেড অ্যারেতে Binary Search-এর তুলনায় **বেশি তুলনা লাগে** (2 log₂ n বনাম 4 log₃ n ≈ 2.52 log₂ n), তাই সর্টেড সার্চে Binary Search-ই সর্বদা শ্রেয়!'
        ]
      },
      {
        heading: 'Elementary & Gap-Based Comparison Sorts: Bubble, Selection, Insertion & Shell Sort',
        body: 'ছোট অ্যারে (n ≤ 32) বা প্রায় সাজানো (nearly sorted) ডেটার জন্য সাধারণ O(n²) সর্টগুলো অত্যন্ত কার্যকর এবং এদের অতিরিক্ত মেমোরি মাত্র O(1)। বিশেষত Insertion Sort আধুনিক হাইব্রিড সর্টের (Timsort, Introsort) ভেতরে ব্যবহৃত হয়।',
        bullets: [
          'Bubble Sort: পাশাপাশি উপাদান তুলনা ও সোয়াপ করে প্রতি পাসে সবচেয়ে বড় মানটি শেষে পাঠায়। `swapped` ফ্ল্যাগ যোগ করলে Best `O(n)` (আগেই সর্টেড হলে), Avg/Worst `O(n²)`। এটি **Stable** ও **In-place**; মোট সোয়াপ সংখ্যা ঠিক অ্যারের **Inversion Count**-এর সমান (সর্বোচ্চ [[n(n − 1)|2]])!',
          'Selection Sort: প্রতি পাসে অসাজানো অংশ থেকে ন্যূনতম মান খুঁজে সামনে আনে। Best/Avg/Worst **সবক্ষেত্রেই `O(n²)`** (`n(n−1)/2` তুলনা), কিন্তু **মোট সোয়াপ সর্বোচ্চ `n − 1`টি** — তাই মেমোরি রাইট ব্যয়বহুল হলে (যেমন EEPROM/Flash) এটি ভালো। এটি **In-place** কিন্তু **Unstable** (দূরবর্তী সোয়াপ সমান মানের আপেক্ষিক ক্রম ভাঙে, যেমন `[4a, 2, 4b, 1]`)!',
          'Insertion Sort: তাসের মতো প্রতিটি নতুন উপাদানকে বাম পাশের সর্টেড অংশে সঠিক স্থানে বসায়। Best `O(n)` (সর্টেড অ্যারেতে মাত্র `n − 1` তুলনা!), Avg/Worst `O(n²)`, সঠিক জটিলতা **O(n + Inv)**। এটি **Stable**, **In-place**, **Adaptive** ও **Online** (ডেটা স্ট্রিম এলেই সাজাতে পারে)।',
          'Shell Sort (Diminishing Increment Sort): Insertion Sort-এর দূরবর্তী সোয়াপ-সমস্যা দূর করতে একটি গ্যাপ `gap` নিয়ে সাব-অ্যারে সাজায় এবং ধীরে ধীরে `gap = 1`-এ আনে। **In-place** কিন্তু **Unstable**। গ্যাপ সিকোয়েন্স অনুযায়ী জটিলতা: Shell (`n/2^k`) Worst `O(n²)`; Knuth (`(3^k − 1)/2`) Worst `O(n^(3/2))`; Ciura গ্যাপ প্র্যাকটিক্যালি অত্যন্ত দ্রুত।',
          'Stability-এর প্রকৃত অর্থ: যদি দুটি সমান key-যুক্ত রেকর্ড `(R₁, k)` ও `(R₂, k)` মূল অ্যারেতে `R₁` আগে থাকে এবং সর্টের পরও **সর্বদা `R₁` আগে থাকে**, তবে সর্টটি **Stable**। Multi-key সর্টিংয়ে (যেমন প্রথমে নাম পরে বিভাগ) Stability অপরিহার্য!',
          'In-Place ও Adaptive বৈশিষ্ট্য: অতিরিক্ত সহায়ক মেমোরি `O(1)` (বা রিকার্সন স্ট্যাক `O(log n)` পর্যন্ত কিছু বইয়ে গণ্য) হলে **In-place**। ইনপুট আগে থেকেই আংশিক সাজানো থাকলে দ্রুত কাজ করার ক্ষমতাকে **Adaptive** বলে (যেমন Optimized Bubble, Insertion, Timsort — কিন্তু Selection ও Merge নয়)।'
        ]
      },
      {
        heading: 'Merge Sort, Divide-and-Conquer Paradigm & Inversion Count',
        body: 'Merge Sort হলো Divide-and-Conquer কৌশলের সবচেয়ে বিশুদ্ধ উদাহরণ: অ্যারেটিকে অর্ধেক ভাগ করো (Divide), প্রতিটি অর্ধেক রিকার্সিভলি সাজাও (Conquer), এবং দুটি সর্টেড অর্ধেক রৈখিক সময়ে একীভূত করো (Combine)। এর জটিলতা ইনপুট যাই হোক না কেন সর্বদা নিশ্চয়তাসহ Θ(n log n)।',
        diagram: 'fig-it-sorting-tree',
        bullets: [
          'Recursion Tree ও Master Theorem: প্রতি স্তরে দুটি অর্ধেক সমস্যা ও মোট `cn` মার্জ খরচ ⇒ `T(n) = 2T(n/2) + cn`। এখানে `a = 2, b = 2, f(n) = Θ(n) = Θ(n^(log_2 2))` ⇒ Master Theorem Case 2 অনুযায়ী Best/Avg/Worst সবক্ষেত্রেই **Θ(n log n)**। গাছের মোট স্তর log₂ n + 1 (`fig-it-sorting-tree`)।',
          'Stability ও Auxiliary Space: মার্জ করার সময় সমান উপাদান এলে **বাম অর্ধেকের উপাদানটি আগে** নিলে (`<=` শর্ত) Merge Sort **Stable** থাকে। অ্যারের ক্ষেত্রে এটি **In-place নয়** — `O(n)` সহায়ক অ্যারে লাগে; তবে **Linked List** সর্টিংয়ে কোনো এক্সট্রা নোড লাগে না (`O(1)` ডেটা স্পেস + `O(log n)` স্ট্যাক)!',
          'Inversion Count (`O(n log n)`): `(i, j)` জোড়াকে Inversion বলে যদি `i < j` কিন্তু `a[i] > a[j]`। মার্জ ধাপে যখন ডান অর্ধেকের `R[j]` < বাম অর্ধেকের `L[i]` হয়, তখন `L[i..mid]`-এর বাকি **`(mid - i + 1)`**টি উপাদানের প্রত্যেকেই `R[j]`-এর সাথে একটি Inversion তৈরি করে! (সর্টেড অ্যারেতে Inversion = 0; বিপরীত সর্টেডে = [[n(n − 1)|2]]।)',
          'External Sorting (বড় ফাইলের জন্য): ডেটা RAM-এ না ধরলে (যেমন 100 GB লগ ফাইল 1 GB RAM-এ) সেটিকে সর্টেড Run-এ ভেঙে ডিস্কে রাখা হয় এবং **K-way Merge** (Min-Heap ব্যবহার করে `O(N log K)`) দিয়ে একটি সর্টেড ফাইল তৈরি করা হয়।',
          'Divide-and-Conquer-এর ৩ ধাপ: (১) Divide — মূল সমস্যাকে স্বাধীন ছোট সমস্যায় ভাগ; (২) Conquer — বেস কেস না আসা পর্যন্ত রিকার্সিভ সমাধান; (৩) Combine — সাব-সমস্যাগুলোর উত্তর জোড়া লাগানো। (লক্ষ্য রাখো: D&C-এর সাব-প্রবলেমগুলো **অ-ওভারল্যাপিং**; ওভারল্যাপ করলে DP লাগে!)',
          'Bottom-Up Iterative Merge Sort: রিকার্সন স্ট্যাক বাদ দিয়ে `width = 1, 2, 4, 8...` ধরে জোড়ায় জোড়ায় মার্জ করা যায়; টাইম `O(n log n)` এবং স্ট্যাক ওভারহেড শূন্য (কিন্তু `O(n)` বাফার স্পেস তবুও লাগে)।'
        ]
      },
      {
        heading: 'Quick Sort (Lomuto vs Hoare Partition), Randomized Pivot & Quickselect',
        body: 'Quick Sort হলো বাস্তবে সবচেয়ে দ্রুত সাধারণ-উদ্দেশ্য সর্টিং অ্যালগরিদমগুলোর একটি — কারণ এর ক্যাশ লোকালিটি অসাধারণ এবং এটি সম্পূর্ণ In-place। তবে এর পারফরম্যান্স সম্পূর্ণ নির্ভর করে Pivot নির্বাচনের ওপর।',
        bullets: [
          'Lomuto Partition Scheme: সাধারণত শেষ উপাদান `pivot = a[high]` ধরে একটি ইনডেক্স `i` দিয়ে ছোট উপাদানগুলো বামে জড়ো করে এবং শেষে `pivot`-কে তার **চূড়ান্ত সর্টেড স্থানে** (`i + 1`) বসায়। কোড সহজ, কিন্তু সব উপাদান সমান হলেও **`O(n²)`** আচরণ করে এবং Hoare-এর তুলনায় গড়ে প্রায় ৩ গুণ বেশি সোয়াপ করে।',
          'Hoare Partition Scheme: দুই প্রান্ত থেকে দুটি পয়েন্টার (`i` ও `j`) পরস্পরের দিকে আসে এবং ভুল পাশের উপাদানগুলো সোয়াপ করে; এটি সূচক `j` রিটার্ন করে যেখানে বামের সব মান `<= pivot` এবং ডানের সব মান `>= pivot` (তবে **পিভটটি নিজে `j`-তে নাও থাকতে পারে**!)। সমান উপাদানের অ্যারেতেও ভারসাম্যপূর্ণ বিভাজন দেয় ও অনেক দ্রুত চলে।',
          'Best, Average ও Worst Case: পিভট প্রতিবার মাঝামাঝি পড়লে `T(n) = 2T(n/2) + cn ⇒ O(n log n)` (এমনকি `9:1` অনুপাতে ভাঙলেও `O(n log n)`!)। কিন্তু অ্যারে আগেই সর্টেড/রিভার্স-সর্টেড হলে ও শেষ/প্রথম উপাদান পিভট নিলে এক পাশে `n − 1` ও অন্য পাশে `0` ⇒ `T(n) = T(n − 1) + cn ⇒` **Worst `O(n²)`**!',
          'Space Complexity ও Tail-Call Optimization: গড় কল স্ট্যাক `O(log n)`, কিন্তু Worst Case-এ স্ট্যাক **`O(n)`** হতে পারে! **ছোট পার্টিশনে আগে রিকার্সন** ও বড় পার্টিশনে লুপ (Tail Recursion Elimination) চালালে Worst Case-এও স্ট্যাক গভীরতা গ্যারান্টিসহ **`O(log n)`** থাকে।',
          'Randomized Quick Sort ও 3-Way Partition: এলোমেলো (random) পিভট বা Median-of-Three নিলে কোনো নির্দিষ্ট ইনপুটই সর্বদা খারাপ ফল দিতে পারে না — Expected Time **`O(n log n)`**। প্রচুর ডুপ্লিকেট থাকলে **Dutch National Flag (3-Way Partition)** সমান মানগুলো মাঝে রেখে `O(n)`-এর কাছাকাছি কাজ করে।',
          'Quickselect (k-th Smallest/Largest): Quick Sort-এর মতোই পিভট পার্টিশন করে কেবল **যে অর্ধেকে `k` আছে** সেদিকেই যায়! ⇒ `T(n) = T(n/2) + cn ⇒` **Average `O(n)`**, Worst `O(n²)`। আর **BFPRT (Median-of-Medians)** পিভট ব্যবহার করলে **Worst-case `O(n)`** গ্যারান্টিড!'
        ]
      },
      {
        heading: 'Heap Sort, Hybrid Sorts & Comparison-Sort Lower Bound Ω(n log n)',
        body: 'Merge Sort-এর O(n) এক্সট্রা স্পেস এবং Quick Sort-এর O(n²) ওয়ার্স্ট-কেস — দুটো সমস্যাই একসাথে দূর করে Heap Sort। পাশাপাশি Decision Tree মডেল আমাদের শেখায় যে তুলনামূলক সর্টিংয়ের মৌলিক গতিসীমা কোথায়।',
        bullets: [
          'Heap Sort (2-Phase): (১) **Build-Max-Heap** (Floyd-এর bottom-up পদ্ধতি, `i = ⌊n/2⌋ − 1` থেকে `0` পর্যন্ত heapify): দেখতে `O(n log n)` মনে হলেও গাণিতিক যোগফল **মোট `O(n)`!** (২) **Extract-Max** লুপ `n − 1` বার (`a[0]` ও `a[i]` সোয়াপ করে `heapify(0, i)`): `(n − 1) × O(log n) = O(n log n)`।',
          'Heap Sort বৈশিষ্ট্য: Best/Avg/Worst সবক্ষেত্রেই **নিশ্চিত `O(n log n)`**, সম্পূর্ণ **In-place `O(1)` স্পেস**, কিন্তু **Unstable**। বাস্তবে অ্যারেতে দূর-দূরান্তে জাম্প করায় ক্যাশ মিস বেশি হয় — তাই একই `O(n log n)` হলেও বাস্তব মেশিনে Quick Sort প্রায় ২–৩ গুণ দ্রুত চলে।',
          'Decision Tree Lower Bound প্রমাণ: `n`টি ভিন্ন উপাদানের মোট সম্ভাব্য পারমিউটেশন (সর্টেড ফলাফল) হলো **`n!`**। প্রতিটি তুলনা (`a[i] <= a[j]`) একটি বাইনারি সিদ্ধান্ত (২টি শাখা)। উচ্চতা `h`-এর একটি বাইনারি গাছে সর্বোচ্চ `2^h`টি পাতা থাকতে পারে ⇒ `2^h ≥ n! ⇒ h ≥ log₂(n!)`। Stirling আসন্নমান প্রয়োগে `h = Ω(n log n)`!',
          'সকল Comparison Sort-এর সীমা: Bubble, Selection, Insertion, Shell, Merge, Quick, Heap — এদের কেউই Worst Case (এমনকি Average Case!)-এ **`Ω(n log n)`-এর নিচে নামতে পারে না**। (তবে `n`টি উপাদান `0` থেকে `n − 1` হলে বা সীমিত রেঞ্জ হলে নন-কম্পারিজন সর্ট দিয়ে ভাঙা যায়!)।',
          'Introsort (C++ `std::sort`): Quick Sort দিয়ে শুরু করে; রিকার্সন গভীরতা **`2⌊log₂ n⌋`** অতিক্রম করলে **Heap Sort**-এ সুইচ করে (যাতে `O(n²)` না হয়!) এবং সাব-অ্যারের আকার ছোট (`≤ 16`) হলে **Insertion Sort** চালায় ⇒ দ্রুত + `O(n log n)` Worst-case গ্যারান্টি + `O(log n)` স্ট্যাক (Unstable)।',
          'Timsort (Python `sorted()` / Java Objects): বাস্তব ডেটার প্রাকৃতিক সর্টেড রান (`minrun`) খুঁজে **Insertion Sort** ও **Merge Sort**-এর সমন্বয়ে সাজায় ⇒ Best **`O(n)`**, Avg/Worst **`O(n log n)`**, Space `O(n)` এবং **Stable**!'
        ]
      },
      {
        heading: 'Non-Comparison (Linear-Time) Sorts: Counting, Radix & Bucket Sort',
        body: 'যখন ইনপুট উপাদানগুলো সম্পর্কে অতিরিক্ত তথ্য জানা থাকে (যেমন নির্দিষ্ট পরিসরের পূর্ণসংখ্যা বা সমানভাবে বণ্টিত ভগ্নাংশ), তখন উপাদান দুটির তুলনা (`<` বা `>`) না করেই Ω(n log n) সীমা ভেঙে রৈখিক সময়ে O(n) সর্ট করা সম্ভব।',
        bullets: [
          'Counting Sort: যদি `n`টি অ-ঋণাত্মক পূর্ণসংখ্যা `0` থেকে `k` পরিসরে থাকে, তবে `count[0..k]` ফ্রিকোয়েন্সি অ্যারে বানিয়ে **Prefix Sum** বের করা হয়। Time **`O(n + k)`**, Space **`O(n + k)`**। এটি কেবল `k = O(n)` হলেই ব্যবহারিক; `k = 10⁹` হলে মেমোরি নষ্ট হয়!',
          'Counting Sort Stability ট্রিক: আউটপুট অ্যারে ভরার সময় মূল অ্যারেতে অবশ্যই **ডান থেকে বামে** (`i = n − 1` down to `0`) লুপ চালাতে হয় (`out[count[a[i]] - 1] = a[i]; count[a[i]]--;`)। বাম থেকে ডানে গেলে সর্টটি হয়ে যাবে **Unstable**, যা Radix Sort-কে ভেঙে দেবে!',
          'Radix Sort (LSD — Least Significant Digit): সংখ্যাগুলোকে এককের ঘর থেকে সর্বোচ্চ `d`টি ঘর (digit) ধরে প্রতিটি ঘরে একটি **Stable** সাব-সর্ট (সাধারণত Counting Sort) চালায়। Time **`O(d(n + k))`**, Space `O(n + k)`, **Stable**। `d` ধ্রুবক ও বেস `k = n` ধরলে **`O(n)`**! (নেগেটিভ সংখ্যা হলে অফসেট যোগ বা আলাদা ভাগ করতে হয়।)',
          'MSD Radix Sort বনাম LSD Radix Sort: LSD সবচেয়ে ডানের ঘর থেকে শুরু করে এবং প্রতিটি ধাপে Stability আবশ্যক; MSD বামের ঘর থেকে রিকার্সিভলি ভাগ করে (স্ট্রিং/ডিকশনারি সর্টে ভালো ও শর্ট-সার্কিট সম্ভব), তবে স্ট্যাক ও বাকেট ওভারহেড বেশি।',
          'Bucket Sort: `[0, 1)` পরিসরে **Uniformly Distributed** ফ্লোটিং-পয়েন্ট ডেটাকে `n`টি সমান বাকেটে ভাগ করে প্রতিটি বাকেট Insertion Sort দিয়ে সাজায় ও জোড়া লাগায়। Average **`O(n)`**, Space `O(n + k)`, (Insertion Sort ব্যবহার করলে **Stable**), কিন্তু সব ডেটা একই বাকেটে পড়লে Worst **`O(n²)`**!',
          'পরীক্ষার Golden Decision Rule: সাধারণ ইনপুট + Stability চাই ⇒ **Merge/Timsort**; দ্রুত ও In-place চাই ⇒ **Quick/Introsort**; Worst-case `O(n log n)` + `O(1)` স্পেস ⇒ **Heap Sort**; প্রায় সাজানো ডেটা ⇒ **Insertion Sort**; ছোট রেঞ্জ পূর্ণসংখ্যা ⇒ **Counting Sort**; বড় ফিক্সড-দৈর্ঘ্য ইন্টিজার/স্ট্রিং ⇒ **Radix Sort**!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: Complete Sorting Algorithms Complexity, Space, Stability & Method Matrix',
        headers: ['Algorithm', 'Best Time', 'Average Time', 'Worst Time', 'Aux Space', 'Stable?', 'In-Place?'],
        rows: [
          ['Bubble Sort (flag)', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes', 'Yes'],
          ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No', 'Yes'],
          ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes', 'Yes'],
          ['Shell Sort (Knuth)', 'O(n log n)', 'O(n^(5/4))', 'O(n^(3/2))', 'O(1)', 'No', 'Yes'],
          ['Merge Sort (Array)', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes', 'No'],
          ['Quick Sort (std)', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)–O(n)', 'No', 'Yes'],
          ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No', 'Yes'],
          ['Counting Sort', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'Yes', 'No'],
          ['Radix Sort (LSD)', 'O(d(n + k))', 'O(d(n + k))', 'O(d(n + k))', 'O(n + k)', 'Yes', 'No'],
          ['Bucket Sort', 'O(n + k)', 'O(n + k)', 'O(n²)', 'O(n + k)', 'Yes*', 'No']
        ]
      },
      {
        title: 'Table 8.2: Searching Algorithms Comparison, Preconditions & Use-Cases',
        headers: ['Algorithm', 'Sorted Needed?', 'Best', 'Average', 'Worst', 'Aux Space', 'Primary Exam Use-Case'],
        rows: [
          ['Linear Search', 'No', 'O(1)', 'O(n)', 'O(n)', 'O(1)', 'Unsorted array or linked list'],
          ['Sentinel Linear', 'No', 'O(1)', 'O(n)', 'O(n)', 'O(1)', 'Eliminates loop bounds check'],
          ['Binary (Iterative)', 'Yes', 'O(1)', 'O(log n)', 'O(log n)', 'O(1)', 'Standard sorted array search'],
          ['Binary (Recursive)', 'Yes', 'O(1)', 'O(log n)', 'O(log n)', 'O(log n)', 'Conceptual / divide-and-conquer'],
          ['Binary on Answer', 'Monotonic P(x)', 'O(T)', 'O(T log R)', 'O(T log R)', 'O(1)', 'Minimax / capacity optimization'],
          ['Jump Search', 'Yes', 'O(1)', 'O(√n)', 'O(√n)', 'O(1)', 'Backward jumps costly (block √n)'],
          ['Interpolation', 'Yes + Uniform', 'O(1)', 'O(log log n)', 'O(n)', 'O(1)', 'Uniformly distributed large keys'],
          ['Ternary Search', 'Unimodal', 'O(1)', 'O(log₃ n)', 'O(log₃ n)', 'O(1)', 'Peak/valley of unimodal function']
        ]
      },
      {
        title: 'Table 8.3: Quick Sort Partition Schemes, Selection & Practical Hybrid Sorts',
        headers: ['Technique', 'Core Mechanism', 'Time Complexity', 'Space', 'Key Exam Property'],
        rows: [
          ['Lomuto Partition', 'Single scan, pivot = a[high]', 'O(n) per pass', 'O(1)', 'Simpler; O(n²) on all-equal keys'],
          ['Hoare Partition', 'Two pointers inward', 'O(n) per pass', 'O(1)', '~3× fewer swaps; pivot may move'],
          ['3-Way (Dutch Flag)', '< pivot, == pivot, > pivot', 'O(n) on few keys', 'O(1)', 'Best when many duplicate keys'],
          ['Randomized Quick', 'Uniform random pivot', 'O(n log n) exp.', 'O(log n) exp.', 'No fixed adversary worst input'],
          ['Quickselect', 'Recurse on one side only', 'O(n) avg / O(n²) w.', 'O(1) iter.', 'k-th smallest without full sort'],
          ['BFPRT (Med-of-Med)', 'Groups of 5 pivot', 'O(n) worst-case', 'O(log n)', 'Theoretical worst-case linear'],
          ['Timsort', 'Natural runs + Merge + Ins', 'O(n) best / O(n log n)', 'O(n)', 'Stable; Python & Java objects'],
          ['Introsort', 'Quick + Heap + Insertion', 'O(n log n) worst', 'O(log n)', 'Unstable; C++ std::sort engine']
        ]
      }
    ],
    formulas: [
      {
        name: 'Binary Search Recurrence & Max Comparisons',
        eq: 'T(n) = T([[n|2]]) + c ⇒ C_max = ⌊log₂ n⌋ + 1',
        note: 'For n = 1,000,000 sorted elements, max comparisons = 20.'
      },
      {
        name: 'Overflow-Safe Binary Search Midpoint',
        eq: 'mid = low + [[high − low|2]]',
        note: 'Avoids signed 32-bit overflow that (low + high) / 2 can cause.'
      },
      {
        name: 'Interpolation Search Probe Position',
        eq: 'pos = low + [[(key − A_low)(high − low)|A_high − A_low]]',
        note: 'Requires A_high ≠ A_low; O(log log n) avg on uniform data.'
      },
      {
        name: 'Merge Sort Recurrence (Master Theorem Case 2)',
        eq: 'T(n) = 2T([[n|2]]) + cn = cn(log₂ n + 1) = Θ(n log n)',
        note: 'Same time complexity in Best, Average, and Worst cases.'
      },
      {
        name: 'Quick Sort Worst-Case Recurrence',
        eq: 'T(n) = T(n − 1) + cn = [[cn(n + 1)|2]] = Θ(n²)',
        note: 'Occurs when pivot is always min or max element.'
      },
      {
        name: 'Quickselect Average-Case Recurrence',
        eq: 'T(n) = T([[n|2]]) + cn ≤ 2cn = Θ(n)',
        note: 'Geometric series n + n/2 + n/4 + ... converges to 2n.'
      },
      {
        name: 'Maximum Inversions in an n-Element Array',
        eq: 'Inv_max = [[n(n − 1)|2]]',
        note: 'Achieved by strictly reverse-sorted array; equals Bubble Sort max swaps.'
      },
      {
        name: 'Comparison Sort Decision Tree Lower Bound',
        eq: 'h ≥ log₂(n!) ≈ n log₂ n − 1.44n = Ω(n log n)',
        note: 'By Stirling approximation; binary tree needs at least n! leaves.'
      },
      {
        name: 'Radix Sort Time & Digit Count',
        eq: 'T_radix = O(d(n + k)),  d = ⌊log_k M⌋ + 1',
        note: 'M is max key value, k is radix/base; sub-sort MUST be stable.'
      },
      {
        name: 'Build-Max-Heap Linear Time Bound (Floyd)',
        eq: 'Σ (h = 0..⌊log₂ n⌋) ⌈[[n|2^(h+1)]]⌉ · O(h) = O(n)',
        note: 'Most nodes lie near leaves with height h = 0 or 1.'
      }
    ],
    workedExamples: [
      {
        title: 'Binary Search Overflow-Safe Trace & Comparison Count vs Interpolation Search',
        problem: 'In the sorted array `a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]` (`n = 10`), trace (a) Iterative Binary Search for `key = 80` showing `low`, `high`, `mid`, and exact comparison count; (b) Interpolation Search for `key = 80`. Also state the max comparisons for `n = 1024`.',
        steps: `Given Data:
Array \`a\` (0-indexed): \`[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]\`, \`n = 10\`, \`key = 80\`

Step 1 (Iterative Binary Search Trace):
• Iteration 1: \`low = 0, high = 9\` ⇒ \`mid = 0 + (9 − 0)/2 = 4\`, \`a[4] = 50 < 80\` ⇒ set \`low = 5\`
• Iteration 2: \`low = 5, high = 9\` ⇒ \`mid = 5 + (9 − 5)/2 = 7\`, \`a[7] = 80 == 80\` ⇒ **FOUND at index 7!**
Total probes (iterations) = ==2==

Step 2 (Interpolation Search Probe):
Formula: pos = low + [[(key − A_low)(high − low)|A_high − A_low]]
pos = 0 + [[(80 − 10)(9 − 0)|100 − 10]] = [[70 × 9|90]] = [[630|90]] = ==7==
Check \`a[7] = 80 == 80\` ⇒ **FOUND in just ==1== probe!** (uniform distribution!)

Step 3 (Worst-Case Comparisons for \`n = 1024\`):
C_max = ⌊log₂ 1024⌋ + 1 = 10 + 1 = ==11 comparisons==

Answer: Binary Search finds 80 at index ==7== in ==2 probes==; Interpolation Search finds it in ==1 probe==; Max probes for n = 1024 is ==11==.`,
        shortcut: 'Uniformly spaced ডেটায় (যেমন সমান্তর ধারা) Interpolation Search মাত্র ==1 probe==-এই উত্তর পেয়ে যায়! আর `n = 2^k` হলে Binary Search-এর worst case সর্বদা `k + 1`।'
      },
      {
        title: 'Merge Sort Recursion Split & Exact Inversion Count Calculation',
        problem: 'Count the exact number of inversions `(i < j and a[i] > a[j])` in the array `a = [8, 4, 2, 1, 5, 3]` using the Merge Sort Divide-and-Conquer technique, and list all cross-inversions during each merge step.',
        diagram: 'fig-it-sorting-tree',
        steps: `Given Data:
\`a = [8, 4, 2, 1, 5, 3]\`, \`n = 6\` (Max possible inversions = [[6 × 5|2]] = 15)

Step 1 (Divide into Two Halves):
Left half \`L = [8, 4, 2]\`,   Right half \`R = [1, 5, 3]\`

Step 2 (Solve Left Half \`[8, 4, 2]\`):
• \`[8]\` and \`[4]\` ⇒ \`4 < 8\` ⇒ **1 inversion**: \`(8,4)\` → merged \`[4, 8]\`
• \`[4, 8]\` and \`[2]\` ⇒ \`2 < 4\` (so \`2\` is smaller than both \`4\` and \`8\`) ⇒ **2 inversions**: \`(4,2), (8,2)\` → merged \`[2, 4, 8]\`
Left total = 1 + 2 = ==3 inversions==

Step 3 (Solve Right Half \`[1, 5, 3]\`):
• \`[1]\` and \`[5]\` ⇒ \`1 < 5\` ⇒ **0 inversions** → merged \`[1, 5]\`
• \`[1, 5]\` and \`[3]\` ⇒ \`1 < 3\`, then \`3 < 5\` ⇒ **1 inversion**: \`(5,3)\` → merged \`[1, 3, 5]\`
Right total = 0 + 1 = ==1 inversion==

Step 4 (Merge \`[2, 4, 8]\` and \`[1, 3, 5]\` & Count Cross-Inversions):
• Compare \`2\` vs \`1\`: take \`1\` (smaller than ALL 3 remaining in L: \`2, 4, 8\`) ⇒ **+3**: \`(2,1), (4,1), (8,1)\`
• Compare \`2\` vs \`3\`: take \`2\` ⇒ +0
• Compare \`4\` vs \`3\`: take \`3\` (smaller than \`4, 8\`) ⇒ **+2**: \`(4,3), (8,3)\`
• Compare \`4\` vs \`5\`: take \`4\` ⇒ +0
• Compare \`8\` vs \`5\`: take \`5\` (smaller than \`8\`) ⇒ **+1**: \`(8,5)\`
• Take remaining \`8\` ⇒ +0
Cross total = 3 + 2 + 1 = ==6 inversions==

Step 5 (Total Inversion Count & Sorted Result):
Total Inversions = 3 + 1 + 6 = ==10==
Final sorted array = \`[1, 2, 3, 4, 5, 8]\`

Answer: Total inversions = ==10== (out of max 15). Sorted array = ==[1, 2, 3, 4, 5, 8]==.`,
        shortcut: 'মার্জ ধাপে ডান পাশের `R[j]` ছোট হলেই `L`-এ যতটি উপাদান বাকি আছে (`mid − i + 1`) সবকটি একসাথে যোগ করো — এটাই `O(n log n)` ম্যাজিক!'
      },
      {
        title: 'Quick Sort Lomuto vs Hoare Partition Trace (Step-by-Step)',
        problem: 'Trace (a) Lomuto Partition (`pivot = a[high]`) on `a = [10, 7, 8, 9, 1, 5]` and find the final pivot index; (b) trace Hoare Partition (`pivot = a[low]`) on `b = [10, 7, 8, 9, 1, 5]` and compare swap counts.',
        steps: `Given Data:
Array = \`[10, 7, 8, 9, 1, 5]\` (indices \`0..5\`)

Part (a) — Lomuto Partition (\`pivot = a[5] = 5\`, initialize \`i = -1\`):
• \`j = 0\`: \`10 <= 5\`? No
• \`j = 1\`: \`7 <= 5\`? No
• \`j = 2\`: \`8 <= 5\`? No
• \`j = 3\`: \`9 <= 5\`? No
• \`j = 4\`: \`1 <= 5\`? **Yes!** \`i = 0\`, swap \`a[0]\` & \`a[4]\` → \`[1, 7, 8, 9, 10, 5]\`
• Final pivot placement: swap \`a[i+1] = a[1]\` & \`a[5]\` → **\`[1, 5, 8, 9, 10, 7]\`**
Returned pivot index = ==1== (\`5\` is in its exact final sorted position!), Swaps = ==2==

Part (b) — Hoare Partition (\`pivot = b[0] = 10\`, initialize \`i = -1, j = 6\`):
• Loop 1: \`i\` stops at \`0\` (\`b[0]=10 >= 10\`); \`j\` stops at \`5\` (\`b[5]=5 <= 10\`). \`i < j\` ⇒ swap \`b[0]\` & \`b[5]\` → **\`[5, 7, 8, 9, 1, 10]\`**
• Loop 2: \`i\` advances through \`7, 8, 9, 1\` and stops at \`5\` (\`b[5]=10 >= 10\`); \`j\` stops at \`4\` (\`b[4]=1 <= 10\`). Now \`i (5) >= j (4)\` ⇒ **STOP!**
Returned partition index \`j\` = ==4== (left \`[5, 7, 8, 9, 1]\` all \`<= 10\`, right \`[10]\` all \`>= 10\`), Swaps = ==1==

Note: Hoare partition-এ পরের রিকার্সন কল হয় \`(low, j)\` ও \`(j+1, high)\`, যেখানে Lomuto-তে হয় \`(low, p-1)\` ও \`(p+1, high)\`!

Answer: Lomuto → \`[1, 5, 8, 9, 10, 7]\`, pivot index ==1== (2 swaps); Hoare → \`[5, 7, 8, 9, 1, 10]\`, split index ==4== (1 swap).`,
        shortcut: 'Lomuto-তে `p` ফিক্সড তাই `p`-কে বাদ দিয়ে `(low, p−1)` ও `(p+1, high)`; Hoare-এ `j` ফিক্সড নয় তাই `(low, j)` ও `(j+1, high)` — এটাই পরীক্ষার সবচেয়ে কমন কোড-ট্র্যাপ!'
      },
      {
        title: 'Counting Sort Full Trace (Frequency, Prefix Sum & Stable Right-to-Left Output)',
        problem: 'Sort the integer array `a = [4, 2, 2, 8, 3, 3, 1]` (`n = 7, k = 8`) using Counting Sort. Show (a) raw frequency array, (b) cumulative prefix-sum array, and (c) stable output placement traversing right-to-left.',
        steps: `Given Data:
\`a = [4, 2, 2, 8, 3, 3, 1]\`, \`n = 7\`, value range \`1..8\` (\`k = 8\`)

Step 1 (Raw Frequency Count Array \`count[1..8]\`):
• \`1\` appears 1×, \`2\` appears 2×, \`3\` appears 2×, \`4\` appears 1×, \`5..7\` appear 0×, \`8\` appears 1×
\`count\` (indices \`1..8\`) = \`[1, 2, 2, 1, 0, 0, 0, 1]\`

Step 2 (Cumulative Prefix Sum \`count[i] += count[i - 1]\`):
\`count[1] = 1\`, \`count[2] = 1+2 = 3\`, \`count[3] = 3+2 = 5\`, \`count[4] = 5+1 = 6\`, \`count[5..7] = 6\`, \`count[8] = 6+1 = 7\`
\`prefix\` (indices \`1..8\`) = **\`[1, 3, 5, 6, 6, 6, 6, 7]\`**
(Meaning: value \`3\` ends at 1-based position 5, i.e., 0-based index 4!)

Step 3 (Stable Output Placement — Iterate \`i = 6\` down to \`0\`):
• \`i = 6, val = 1\`: \`count[1] = 1\` ⇒ \`out[0] = 1\`, dec \`count[1] → 0\`
• \`i = 5, val = 3\`: \`count[3] = 5\` ⇒ \`out[4] = 3\`, dec \`count[3] → 4\`
• \`i = 4, val = 3\`: \`count[3] = 4\` ⇒ \`out[3] = 3\`, dec \`count[3] → 3\` (earlier \`3\` stays left of later \`3\` ⇒ **STABLE!**)
• \`i = 3, val = 8\`: \`count[8] = 7\` ⇒ \`out[6] = 8\`, dec \`count[8] → 6\`
• \`i = 2, val = 2\`: \`count[2] = 3\` ⇒ \`out[2] = 2\`, dec \`count[2] → 2\`
• \`i = 1, val = 2\`: \`count[2] = 2\` ⇒ \`out[1] = 2\`, dec \`count[2] → 1\`
• \`i = 0, val = 4\`: \`count[4] = 6\` ⇒ \`out[5] = 4\`, dec \`count[4] → 5\`

Answer: Raw count \`[1,2,2,1,0,0,0,1]\`; Prefix sum \`[1,3,5,6,6,6,6,7]\`; Sorted stable output = ==[1, 2, 2, 3, 3, 4, 8]==.`,
        shortcut: 'Radix Sort-এ যদি ডান-থেকে-বামে লুপ না চালিয়ে বাম-থেকে-ডানে চালাও, তবে Stability নষ্ট হয়ে আগের ঘরের সর্ট উল্টে যাবে!'
      },
      {
        title: 'Decision Tree Lower Bound for Small n & Heap Sort vs Quickselect Complexity',
        problem: '(a) Find the theoretical minimum number of comparisons required in the worst case by ANY comparison sort to sort `n = 4`, `n = 5`, and `n = 6` distinct elements. (b) Given an unsorted array of `n = 1,000,000` elements, compare the time complexity of finding the median via Merge Sort vs Quickselect.',
        steps: `Part (a) — Decision Tree Lower Bound (h ≥ ⌈log₂(n!)⌉):
• For \`n = 4\`: \`4! = 24\`. Check powers of 2: \`2^4 = 16 < 24 ≤ 32 = 2^5\` ⇒ **h_min = ==5 comparisons==**
• For \`n = 5\`: \`5! = 120\`. Check powers of 2: \`2^6 = 64 < 120 ≤ 128 = 2^7\` ⇒ **h_min = ==7 comparisons==**
• For \`n = 6\`: \`6! = 720\`. Check powers of 2: \`2^9 = 512 < 720 ≤ 1024 = 2^10\` ⇒ **h_min = ==10 comparisons==**
(Remarkable fact: exact worst-case comparison-optimal Merge-Insertion sort achieves 5, 7, and 10 comparisons for n = 4, 5, 6!)

Part (b) — Finding the Median of \`n = 10^6\` Unsorted Elements:
• **Via Merge Sort:** full sort \`n log₂ n ≈ 10^6 × 20 = 2 × 10^7\` ops, Space \`O(n)\` (\`O(n log n)\` time).
• **Via Quickselect:** single-side partition ≈ \`2n\` to \`3.4n\` ops (\`≈ 2–3.4 × 10^6\`), Space \`O(1)\` iterative (\`O(n)\` average time).
Speedup ≈ [[20|3]] ≈ **6×–10× faster**! (Guaranteed \`O(n)\` worst-case possible via BFPRT Median-of-Medians.)

Answer: Minimum worst-case comparisons for n = 4, 5, 6 are ==5, 7, 10==; Quickselect finds median in ==O(n) avg== (vs O(n log n) for sorting).`,
        shortcut: 'ছোট `n`-এর জন্য `⌈log₂(n!)⌉` মনে রাখো: `n=3 → 3`, `n=4 → 5`, `n=5 → 7`, `n=6 → 10` — BUET ও BB AP পরীক্ষায় সরাসরি আসে!'
      }
    ],
    setterTraps: [
      'Trap 1 — Selection Sort Stability & Best Case: অনেকেই মনে করে Selection Sort সর্টেড অ্যারেতে O(n) সময় নেয় বা এটি Stable — সম্পূর্ণ ভুল! এটি সবক্ষেত্রেই O(n²) এবং দূরবর্তী সোয়াপের কারণে Unstable। (তবে সোয়াপ সংখ্যা সর্বনিম্ন: সর্বোচ্চ n−1!)',
      'Trap 2 — Merge Sort on Arrays vs Linked Lists: অ্যারেতে Merge Sort করতে O(n) অতিরিক্ত মেমোরি লাগে (In-place নয়), কিন্তু Linked List-এ কেবল পয়েন্টার রিলিংক করে O(1) ডেটা স্পেসেই Merge Sort করা যায় (ও কোনো র‍্যান্ডম অ্যাক্সেস না লাগায় Linked List-এর সেরা সর্ট!)।',
      'Trap 3 — Quick Sort Worst Case vs Heap Sort: সাধারণ Quick Sort সর্টেড অ্যারেতে (যদি first/last element পিভট হয়) O(n²) হয়ে যায় এবং স্ট্যাকও O(n) লাগে। Heap Sort সবক্ষেত্রেই O(n log n) ও O(1) স্পেস — কিন্তু এটি Unstable ও ক্যাশ-ফ্রেন্ডলি নয়।',
      'Trap 4 — Ternary Search vs Binary Search: "Ternary Search অ্যারে ৩ ভাগ করে, তাই সর্টেড অ্যারেতে Binary Search-এর চেয়ে দ্রুত" — ভুল! প্রতি ধাপে ২টি তুলনা লাগে বলে মোট তুলনা 4 log₃ n ≈ 2.52 log₂ n, যা Binary Search-এর 2 log₂ n-এর চেয়ে বেশি!',
      'Trap 5 — Radix Sort-এ Unstable Sub-Sort: Radix Sort-এর ভেতরে Quick Sort বা Heap Sort বসালে অ্যালগরিদমটি ভুল উত্তর দেবে! LSD Radix Sort সঠিক হওয়ার জন্য প্রতিটি ঘরের সাব-সর্ট অবশ্যই Stable হতে হবে (তাই Counting Sort লাগে ও আউটপুট লুপ ডান থেকে বামে চলে)।',
      'Trap 6 — Build-Heap Complexity: "n/2টি নোডে heapify(log n) চালালে Build-Heap O(n log n)" — এটি একটি অসতর্ক ঊর্ধ্বসীমা; নিখুঁত জটিলতা (tight bound) হলো O(n)!'
    ],
    uncommonFramework: `BB AP / Bank IT / BUET CSE — Sorting & Searching Attack Framework:
1) Check Preconditions FIRST: Is array sorted? Uniformly distributed? Many duplicates? Integer keys in small range k? Linked list vs array?
2) Stability Check: Ask "Could a swap jump over an equal key?" (Selection, Shell, Quick, Heap = NO; Bubble, Insertion, Merge, Counting, Radix, Tim = YES).
3) Partition Index Check: For Quick Sort traces, verify Lomuto (pivot fixed at p) vs Hoare (pivot NOT necessarily fixed at j) BEFORE recursing!
4) Tight Recurrence Check: Solve with Master Theorem or Recursion Tree; remember Build-Heap = O(n) and Quickselect avg = O(n).
5) Non-Comparison Edge Check: Counting/Radix break Ω(n log n) ONLY when keys are integers/fixed-length strings with small k or d; if k = n², Counting Sort is O(n²), NOT O(n)!`,
    mcqs: [
      {
        q: 'Which sorting algorithm performs the minimum number of swaps (at most n − 1) in the worst case?',
        options: ['Bubble Sort', 'Insertion Sort', 'Selection Sort', 'Quick Sort'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'প্রতিটি আউটার লুপ ইটারেশনে ==Selection Sort== কেবল একবারই সোয়াপ করে ⇒ সর্বোচ্চ ==n − 1 swaps==। (তাই Flash/EEPROM মেমোরিতে রাইট কমাতে এটি সেরা, যদিও তুলনা O(n²)।)'
      },
      {
        q: 'Which of the following sorting algorithms has O(n) time complexity in the best case when the input array is already sorted?',
        options: ['Selection Sort', 'Merge Sort', 'Heap Sort', 'Insertion Sort'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'আগে থেকেই সর্টেড অ্যারেতে ==Insertion Sort== প্রতিটি উপাদানের জন্য কেবল ১টি তুলনা করে (`n − 1` তুলনা, 0 শিফট) ⇒ Best Case ==O(n)==। Selection/Merge/Heap সবক্ষেত্রেই অন্তত Ω(n log n) বা Ω(n²) নেয়।'
      },
      {
        q: 'In the worst case, the time complexity of Quick Sort with last-element pivot on an already sorted array of n distinct elements is:',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সর্টেড অ্যারেতে শেষ উপাদান সর্বদা সর্বোচ্চ হওয়ায় পার্টিশন `(n−1, 0)` অনুপাতে ভাঙে ⇒ `T(n) = T(n−1) + cn =` ==O(n²)==।'
      },
      {
        q: 'What is the theoretical lower bound on the worst-case number of comparisons required by ANY comparison-based sorting algorithm?',
        options: ['Ω(n)', 'Ω(n log n)', 'Ω(n²)', 'Ω(log n)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Decision Tree-তে `n!`টি পাতা থাকতে হয় ⇒ উচ্চতা `h ≥ log₂(n!) =` ==Ω(n log n)== (Stirling আসন্নমান)।'
      },
      {
        q: 'Which of the following sorting algorithms is NOT stable in its standard implementation?',
        options: ['Merge Sort', 'Insertion Sort', 'Heap Sort', 'Counting Sort'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '==Heap Sort== রুট ও শেষ পাতার মধ্যে দূরবর্তী সোয়াপ করে সমান মানের আপেক্ষিক ক্রম নষ্ট করে ⇒ এটি **Unstable**।'
      },
      {
        q: 'What is the tight time complexity of building a Binary Max-Heap from an unsorted array of n elements using Floyd bottom-up heapify?',
        options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'বেশিরভাগ নোড গাছের নিচের স্তরে (ক্ষুদ্র উচ্চতা `h`) থাকায় `Σ (n/2^(h+1)) · O(h)` যোগফল কনভার্জ করে ==O(n)==-এ!'
      },
      {
        q: 'To guarantee that LSD Radix Sort produces a correct sorted result, the intermediate digit-by-digit sorting algorithm MUST be:',
        options: ['In-place', 'Stable', 'Recursive', 'Comparison-based'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'উচ্চতর ঘরে সাজানোর সময় সমান অঙ্কযুক্ত সংখ্যার আগের নিম্নতর ঘরের ক্রম ঠিক রাখতে সাব-সর্টটি অবশ্যই ==Stable== হতে হবে (যেমন Counting Sort)।'
      },
      {
        q: 'Which sorting algorithm is universally preferred for sorting a Singly Linked List in O(n log n) time with O(1) extra node space?',
        options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Counting Sort'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'লিংকড লিস্টে র‍্যান্ডম অ্যাক্সেস `O(n)` হওয়ায় Heap/Quick অসুবিধাজনক; ==Merge Sort== কেবল পয়েন্টার ঘুরিয়ে `O(n log n)` সময় ও `O(1)` ডেটা স্পেসে স্থিতিশীলভাবে সর্ট করে!'
      },
      {
        q: 'What is the exact number of inversions in the array [5, 4, 3, 2, 1]?',
        options: ['4', '5', '10', '15'],
        ans: 2,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: 'বিপরীত সর্টেড `n = 5` অ্যারেতে প্রতিটি জোড়াই Inversion: [[n(n − 1)|2]] = [[5 × 4|2]] = ==10==।'
      },
      {
        q: 'If an array has 1,000,000 sorted integers, what is the maximum number of comparisons required by Binary Search to confirm a key is absent?',
        options: ['10', '20', '32', '1000'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`2^19 = 524,288 < 1,000,000 < 1,048,576 = 2^20` ⇒ ⌊log₂ 10^6⌋ + 1 = 19 + 1 = ==20 comparisons==।'
      },
      {
        q: 'The average-case time complexity of Interpolation Search on a sorted array with uniformly distributed keys is:',
        options: ['O(1)', 'O(log log n)', 'O(log n)', 'O(√n)'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সমানভাবে বণ্টিত (uniform) সর্টেড ডেটায় ==Interpolation Search==-এর গড় জটিলতা ==O(log log n)== (অসম ডেটায় Worst `O(n)`)।'
      },
      {
        q: 'In C/Java, why is `mid = low + (high - low) / 2` preferred over `mid = (low + high) / 2` in Binary Search?',
        options: ['It is faster at CPU level', 'It avoids signed integer overflow when low + high exceeds INT_MAX', 'It handles unsorted arrays', 'It makes recursion tail-recursive'],
        ans: 1,
        tag: 'BCC IT',
        examTag: 'BCC IT',
        exp: 'বড় অ্যারেতে `low + high` করলে 32-bit signed integer `INT_MAX` অতিক্রম করে নেগেটিভ হয়ে যেতে পারে! `low + (high - low) / 2` সেই ==overflow এড়ায়==।'
      },
      {
        q: 'What is the average-case time complexity of Quickselect to find the k-th smallest element in an unsorted array of n elements?',
        options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Quickselect কেবল একটি অর্ধেকেই রিকার্স করে: `T(n) = T(n/2) + cn ≤ 2cn =` ==O(n)== গড় সময় (Worst `O(n²)`; BFPRT-এ Worst-ও `O(n)`)।'
      },
      {
        q: 'What is the time complexity of Counting Sort when n elements are integers in the range 0 to k?',
        options: ['O(n log n)', 'O(n + k)', 'O(n × k)', 'O(k log n)'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'ফ্রিকোয়েন্সি গণনায় `O(n)`, প্রিফিক্স সামে `O(k)` এবং আউটপুট অ্যারে ভরতে `O(n)` ⇒ মোট ==O(n + k)==।'
      },
      {
        q: 'Which minimum number of comparisons is mathematically needed in the worst case to sort 5 distinct elements by comparisons alone?',
        options: ['5', '6', '7', '8'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`5! = 120` ⇒ `2^6 = 64 < 120 ≤ 128 = 2^7` ⇒ `⌈log₂(5!)⌉ =` ==7 comparisons==।'
      },
      {
        q: 'Which three algorithms are combined inside C++ STL `std::sort` (Introsort)?',
        options: ['Merge, Bubble, Radix', 'Quick, Heap, Insertion', 'Quick, Merge, Counting', 'Shell, Heap, Selection'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Introsort== শুরুতে **Quick Sort** চালায়, গভীরতা `2⌊log₂ n⌋` ছাড়ালে **Heap Sort**-এ সুইচ করে ও ছোট সাব-অ্যারেতে **Insertion Sort** চালায়!'
      },
      {
        q: 'What is the recurrence relation of Merge Sort and its solution?',
        options: ['T(n) = T(n/2) + O(n) ⇒ O(n)', 'T(n) = 2T(n/2) + O(1) ⇒ O(n)', 'T(n) = 2T(n/2) + O(n) ⇒ O(n log n)', 'T(n) = T(n−1) + O(n) ⇒ O(n²)'],
        ans: 2,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: '২টি অর্ধেক রিকার্সন + রৈখিক মার্জ ⇒ `T(n) = 2T(n/2) + O(n)` ⇒ Master Theorem Case 2 অনুযায়ী ==O(n log n)==।'
      },
      {
        q: 'Why is Binary Search generally preferred over Ternary Search when searching a sorted array for a target key?',
        options: ['Ternary Search cannot handle negative numbers', 'Binary Search performs fewer total comparisons in the worst case', 'Ternary Search requires O(n) extra space', 'Binary Search works on unsorted arrays'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Ternary Search প্রতি ধাপে ২টি তুলনা করে ⇒ Worst `4 log₃ n ≈ 2.52 log₂ n`, যা Binary Search-এর `2 log₂ n`-এর চেয়ে ==বেশি তুলনা== করে!'
      },
      {
        q: 'In Hoare partition scheme, after partition returns index j, which statement is ALWAYS true?',
        options: ['The pivot is guaranteed to sit at index j', 'All elements in low..j are ≤ all elements in j+1..high', 'Subarray j+1..high is completely sorted', 'The array is strictly ascending'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Hoare partition-এ পিভটটি নিজে `j`-তে নাও থাকতে পারে, কিন্তু বাম অংশ (`low..j`)-এর প্রতিটি মান ডান অংশ (`j+1..high`)-এর প্রতিটি মানের চেয়ে ==ছোট বা সমান== হয়!'
      },
      {
        q: 'Sorting n integers in the range 0 to n² − 1 using LSD Radix Sort with base k = n takes how much time?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'বেস `k = n` হলে `0..n²−1` সংখ্যায় মাত্র `d = 2`টি ডিজিট লাগে! ⇒ `T = O(d(n + k)) = O(2(n + n)) =` ==O(n)==! (অন্যদিকে সরাসরি Counting Sort নিলে `O(n²)` হতো!)'
      }
    ],
    written: [
      {
        q: 'Write complete, bug-free C/C++ code for Merge Sort and explain how to modify it to count the total number of inversions in O(n log n) time. Derive its time and space complexity using the recursion tree method.',
        marks: '15 Marks • BB AP / BUET CSE',
        diagram: 'fig-it-sorting-tree',
        framework: '1) mergeSort() & merge() with <= for stability -> 2) Single-line inversion increment (mid - i + 1) -> 3) Recursion tree sum = cn(log₂n + 1) = Θ(n log n) & O(n) aux space.',
        modelAnswer: `1. Merge Sort with Inversion Count (C/C++):
• \`long long mergeCount(int a[], int tmp[], int lo, int mid, int hi) {\`
• \`  int i = lo, j = mid + 1, k = lo; long long inv = 0;\`
• \`  while (i <= mid && j <= hi) {\`
• \`    if (a[i] <= a[j]) tmp[k++] = a[i++];\`  (Note: \`<=\` preserves stability!)
• \`    else { tmp[k++] = a[j++]; inv += (mid - i + 1); }\`  (Cross-inversions!)
• \`  }\`
• \`  while (i <= mid) tmp[k++] = a[i++];\`
• \`  while (j <= hi) tmp[k++] = a[j++];\`
• \`  for (i = lo; i <= hi; i++) a[i] = tmp[i];\`
• \`  return inv;\`
• \`}\`
• \`long long mergeSortInv(int a[], int tmp[], int lo, int hi) {\`
• \`  if (lo >= hi) return 0;\`
• \`  int mid = lo + (hi - lo) / 2;\`
• \`  return mergeSortInv(a, tmp, lo, mid) + mergeSortInv(a, tmp, mid + 1, hi) + mergeCount(a, tmp, lo, mid, hi);\`
• \`}\`

2. Complexity Derivation (Recursion Tree — Fig. IT8.1):
Recurrence: T(n) = 2T([[n|2]]) + cn
• Level 0: 1 problem of size n ⇒ cost \`cn\`
• Level 1: 2 problems of size n/2 ⇒ cost \`2(cn/2) = cn\`
• Level k: \`2^k\` problems of size \`n/2^k\` ⇒ cost \`cn\`
Total levels = log₂ n + 1 ⇒ **Time = \`cn(log₂ n + 1)\` = ==Θ(n log n)==** (Best/Avg/Worst).
**Aux Space = ==O(n)==** (temporary buffer \`tmp\`) + \`O(log n)\` recursion stack.`
      },
      {
        q: 'Compare Lomuto and Hoare partition schemes in Quick Sort. Write pseudocode/C code for randomized Quick Sort, explain why the worst case is O(n²), and show how tail-call optimization guarantees O(log n) worst-case stack space.',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) Side-by-side comparison (pointers, swaps, pivot position, recursion bounds) -> 2) Randomized pivot C snippet -> 3) Worst-case recurrence + recurse-on-smaller-half rule.',
        modelAnswer: `1. Lomuto vs Hoare Comparison:
• **Lomuto:** 1 boundary index \`i\`, pivot = \`a[hi]\`, puts pivot at its **exact final slot \`p\`**, recurses on \`(lo, p-1)\` & \`(p+1, hi)\`. Simpler, ~3× more swaps, degrades to \`O(n²)\` on all-equal arrays.
• **Hoare:** 2 inward pointers \`i, j\`, pivot = \`a[lo]\`, pivot **may move** (not fixed at \`j\`), recurses on \`(lo, j)\` & \`(j+1, hi)\`. Much faster & handles equal keys smoothly.

2. Randomized Quick Sort with O(log n) Stack (C):
• \`int randPartition(int a[], int lo, int hi) {\`
• \`  int r = lo + rand() % (hi - lo + 1); swap(a[r], a[hi]);\`
• \`  int pivot = a[hi], i = lo - 1;\`
• \`  for (int j = lo; j < hi; j++) if (a[j] <= pivot) swap(a[++i], a[j]);\`
• \`  swap(a[i + 1], a[hi]); return i + 1;\`
• \`}\`
• \`void quickSort(int a[], int lo, int hi) {\`
• \`  while (lo < hi) {\`
• \`    int p = randPartition(a, lo, hi);\`
• \`    if (p - lo < hi - p) { quickSort(a, lo, p - 1); lo = p + 1; }\`
• \`    else { quickSort(a, p + 1, hi); hi = p - 1; }\`
• \`  }\`
• \`}\`

3. Worst-Case Time & Guaranteed Stack Depth:
Unbalanced \`(n−1, 0)\` split ⇒ \`T(n) = T(n−1) + cn =\` ==O(n²)==.
Always recursing on the **smaller** subarray (and iterating on the larger) cuts problem size by at least half per stack frame ⇒ **Worst-case stack = ==O(log n)==**!`
      },
      {
        q: 'Prove using the Decision Tree model that any comparison-based sorting algorithm requires Ω(n log n) comparisons in the worst case. Then explain how Counting Sort and Radix Sort bypass this lower bound, stating all assumptions and exact complexities.',
        marks: '10 Marks • BUET CSE',
        framework: '1) Binary decision tree definition (internal nodes = comparisons, leaves = n! permutations) -> 2) 2^h ≥ n! + Stirling -> 3) Counting/Radix non-comparison argument + assumptions.',
        modelAnswer: `1. Decision Tree Lower Bound Proof:
• Consider any comparison sort on \`n\` distinct elements. Every possible execution path forms a **binary decision tree** where each internal node represents a comparison (\`a_i <= a_j\`) with 2 outcomes (Yes/No), and each leaf outputs a valid permutation.
• Since there are **\`n!\`** possible distinct input permutations, the tree must have **at least \`n!\` leaves** (\`L ≥ n!\`).
• A binary tree of height \`h\` has at most \`2^h\` leaves (\`L ≤ 2^h\`).
• Combining: \`2^h ≥ n! ⇒ h ≥ log₂(n!)\`.
• By Stirling's approximation \`n! > (n/e)^n\`:
  \`h ≥ n log₂(n/e) = n log₂ n − n log₂ e =\` ==Ω(n log n)==
(Notice: \`h\` is the longest root-to-leaf path, i.e., the **worst-case** number of comparisons!)

2. Bypassing Ω(n log n) via Non-Comparison Sorts:
• **Key Insight:** Counting & Radix Sort do NOT compare keys against each other; instead they use key values as **array indices** (address calculation).
• **Counting Sort:** Assumes integer keys in \`[0..k]\`. Time & Space = ==O(n + k)==. Stable when filling output right-to-left.
• **Radix Sort (LSD):** Assumes fixed-width \`d\`-digit keys in base \`k\` and uses a **stable** sub-sort per digit. Time = ==O(d(n + k))==. When \`d\` is constant and \`k = O(n)\`, total time is **linear ==O(n)==**!`
      },
      {
        q: 'Write an iterative Binary Search function in C/Python that finds the FIRST occurrence (lower bound) of a target key in a sorted array with duplicates, avoiding integer overflow. Then demonstrate Binary Search on Answer with a short real exam problem (minimum ship capacity / book allocation idea).',
        marks: '10 Marks • BB AP / BCC IT',
        framework: '1) Overflow-safe lower-bound loop tracking ans = mid, hi = mid - 1 -> 2) Define monotonic predicate canShip(cap) -> 3) Show search range [max(w), sum(w)] and O(n log S) time.',
        modelAnswer: `1. First Occurrence (Lower Bound) in C:
• \`int firstOccurrence(int a[], int n, int key) {\`
• \`  int lo = 0, hi = n - 1, ans = -1;\`
• \`  while (lo <= hi) {\`
• \`    int mid = lo + (hi - lo) / 2;\`  (prevents overflow!)
• \`    if (a[mid] == key) { ans = mid; hi = mid - 1; }\`  (keep searching LEFT!)
• \`    else if (a[mid] < key) lo = mid + 1;\`
• \`    else hi = mid - 1;\`
• \`  }\`
• \`  return ans;\`
• \`}\`
Time = ==O(log n)==, Space = ==O(1)==. (Similarly, for last occurrence set \`lo = mid + 1\` on match!)

2. Binary Search on Answer — Ship Packages in D Days:
• **Problem:** Given weights \`w[0..n-1]\` (in order) and \`D\` days, find the **minimum ship capacity \`C\`** to ship all packages within \`D\` days.
• **Monotonicity:** If capacity \`C\` works, every \`C' > C\` also works (\`F, F, ..., F, T, T, ..., T\`).
• **Search Bounds:** \`lo = max(w)\`, \`hi = sum(w)\`.
• **Predicate \`canShip(C)\` (\`O(n)\` greedy):** Accumulate weights day-by-day; start a new day when sum exceeds \`C\`; return \`days <= D\`.
• **Loop:** If \`canShip(mid)\` is true, record \`ans = mid; hi = mid - 1;\`, else \`lo = mid + 1\`.
• **Total Complexity:** ==O(n log(sum(w) − max(w)))== time, ==O(1)== space!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Graphs, BFS/DFS, MST, Shortest Paths & Network Flows
  // =========================================================================
  {
    id: 'it-dsa-ch9-graphs-shortest-mst',
    title: 'Chapter 9: Graphs, BFS/DFS, MST, Shortest Paths & Euler/Hamilton Circuits',
    textbook: 'CLRS (Ch. 22, 23, 24 & 25) • Seymour Lipschutz (Ch. 8) • Kleinberg & Tardos (Ch. 3 & 4) • BB AP / Bank IT / BUET CSE Govt IT',
    basicsBn: 'রিয়েল-ওয়ার্ল্ডের নেটওয়ার্ক — ইন্টারনেট রাউটিং, গুগল ম্যাপের সবচেয়ে ছোট পথ, সোশ্যাল নেটওয়ার্ক, টাস্ক ডিপেন্ডেন্সি বা বিদ্যুৎ ট্রান্সমিশন গ্রিড — সবকিছুই গাণিতিকভাবে Graph G = (V, E) দিয়ে মডেল করা হয়! একটি গ্রাফ মেমোরিতে রাখার দুটি প্রধান উপায় হলো Adjacency Matrix O(V²) ও Adjacency List O(V+E)। এরপর BFS (Queue) লেভেল-বাই-লেভেল ট্রাভার্স করে আনওয়েটেড সবচেয়ে ছোট পথ দেয়, আর DFS (Stack/Recursion) সাইকেল, Topological Sort, Strongly Connected Components (SCC) এবং Bridges/Articulation Points বের করে। ওয়েটেড গ্রাফে খরচ কমাতে Minimum Spanning Tree (Prim ও Kruskal + DSU) এবং উৎস থেকে দূরত্ব বের করতে Dijkstra (অ-ঋণাত্মক ওজন), Bellman-Ford (ঋণাত্মক ওজন ও সাইকেল শনাক্তকরণ) ও Floyd-Warshall (সব-জোড়া) ব্যবহৃত হয়। BB AP, Combined Bank IT এবং BUET CSE পরীক্ষায় প্রায় প্রতিটি লিখিত ও MCQ প্রশ্নেই এই অধ্যায় থেকে সরাসরি ট্রেস বা জটিলতা জানতে চাওয়া হয়।',
    sections: [
      {
        heading: 'Graph Terminology, Types & Representations (Matrix vs List + Handshaking Lemma)',
        body: 'একটি গ্রাফ G = (V, E) গঠিত হয় ভার্টেক্স (Node) সেট V এবং এজ (Edge) সেট E নিয়ে। গ্রাফটি স্পার্স (কম এজ) নাকি ডেন্স (প্রায় V² এজ) — তার ওপর ভিত্তি করেই রিপ্রেজেন্টেশন ও অ্যালগরিদম বেছে নিতে হয়।',
        bullets: [
          'মৌলিক প্রকারভেদ: **Undirected vs Directed (Digraph)**, **Weighted vs Unweighted**, **Simple Graph** (কোনো self-loop বা parallel edge নেই), **Complete Graph `K_n`** (সর্বোচ্চ [[n(n − 1)|2]] এজ), **DAG** (Directed Acyclic Graph) এবং **Tree** (সংযুক্ত ও সাইকেলমুক্ত গ্রাফ, ঠিক `∣V∣ − 1` এজ)।',
          'Handshaking Lemma (Undirected): সকল ভার্টেক্সের ডিগ্রির যোগফল মোট এজের দ্বিগুণ: **`Σ deg(v) = 2∣E∣`**। এর সবচেয়ে গুরুত্বপূর্ণ উপপাদ্য: **বিজোড় ডিগ্রিযুক্ত ভার্টেক্সের সংখ্যা সর্বদা জোড় (Even)!** Directed গ্রাফে: `Σ indeg(v) = Σ outdeg(v) = ∣E∣`।',
          'Bipartite Graph: ভার্টেক্স সেট `V`-কে দুটি বিচ্ছিন্ন সেট `U, W`-এ ভাগ করা যায় যাতে প্রতিটি এজ কেবল `U` ও `W`-এর মাঝে থাকে। একটি গ্রাফ Bipartite **iff এতে কোনো বিজোড় দৈর্ঘ্যের সাইকেল (Odd Cycle) নেই!** (সর্বোচ্চ এজ `∣E∣_max = ⌊V²/4⌋`; `K_(m,n)`-এ `m × n` এজ)।',
          'Adjacency Matrix (`V × V` 2D অ্যারে): Space **`O(V²)`**; দুটি নোডের মধ্যে এজ আছে কি না তা যাচাই করতে **`O(1)`**, কিন্তু একটি নোডের সব প্রতিবেশী ঘুরতে **`O(V)`**। **Dense Graph** (`∣E∣ ≈ V²`)-এর জন্য আদর্শ। (অনির্দেশিত গ্রাফের ম্যাট্রিক্স সর্বদা প্রতিসম / symmetric!)।',
          'Adjacency List (প্রতিটি নোডের লিংকড লিস্ট/ভেক্টর): Space **`O(V + E)`**; প্রতিবেশী ঘুরতে **`O(deg(v))`**, তবে নির্দিষ্ট এজ `(u, v)` যাচাই করতে `O(deg(u))`। **Sparse Graph** (`∣E∣ ≪ V²`)-এর জন্য মানসম্মত পছন্দ (BFS/DFS `O(V + E)` দেয়)।',
          'Edge List ও Sparse Matrix: Edge List কেবল `(u, v, w)` টাপলের তালিকা — Space `O(E)`, **Kruskal** ও **Bellman-Ford**-এ সরাসরি ব্যবহৃত হয়। (বিশেষ তথ্য: `n`টি লেবেলযুক্ত নোডে মোট `2^(n(n−1)/2)`টি সিম্পল অনির্দেশিত গ্রাফ এবং `n^(n−2)`টি স্প্যানিং ট্রি — **Cayley Formula**!)'
        ]
      },
      {
        heading: 'Breadth-First Search (BFS): Queue, Unweighted Shortest Path & Bipartite Check',
        body: 'BFS একটি উৎস নোড `s` থেকে শুরু করে ঢেউয়ের মতো লেভেল-বাই-লেভেল (দূরত্ব 0, 1, 2, ...) সব পৌঁছানোযোগ্য নোড পরিদর্শন করে। এটি FIFO **Queue** ব্যবহার করে এবং এর জটিলতা Adjacency List-এ O(V + E)।',
        diagram: 'fig-it-graph-bfs-dfs',
        bullets: [
          'BFS অ্যালগরিদম ও জটিলতা: নোড enqueue করার **সাথে সাথেই** `visited[v] = true` করতে হয় (dequeue করার সময় নয়, নাহলে ডুপ্লিকেট ঢুকবে!)। Adjacency List-এ **`O(V + E)`**, Matrix-এ **`O(V²)`**, Space **`O(V)`**।',
          'Unweighted Shortest Path: সব এজের ওজন সমান (বা 1) হলে BFS প্রথম যে স্তরে `v`-কে পায়, সেটিই `s` থেকে `v`-এর **সর্বনিম্ন এজ-সংখ্যাযুক্ত সবচেয়ে ছোট পথ!** (ওজন ভিন্ন হলে BFS ব্যর্থ হয়; তখন Dijkstra লাগে!)।',
          '0-1 BFS (Deque Optimization): যদি এজের ওজন কেবল **`0` অথবা `1`** হয়, তবে Dijkstra (`O(E log V)`)-এর বদলে একটি **Deque** দিয়ে `O(V + E)`-তেই shortest path পাওয়া যায়: ওজন `0` হলে সামনে (`push_front`), ওজন `1` হলে শেষে (`push_back`) যোগ করো!',
          'Bipartite Graph Check (2-Coloring): BFS (বা DFS) চালিয়ে উৎসকে রঙ `0` দাও এবং প্রতিবেশীকে বিপরীত রঙ `1 − color[u]` দাও। যদি কখনো এমন এজ `(u, v)` মেলে যেখানে **`color[u] == color[v]`**, তবে বিজোড় সাইকেল আছে ⇒ গ্রাফটি **Bipartite নয়!**',
          'Connected Components ও Multi-Source BFS: প্রতিটি অ-পরিদর্শিত নোড থেকে BFS/DFS চালালে মোট কম্পোনেন্ট সংখ্যা মেলে। আবার একাধিক উৎস (যেমন Rotten Oranges / Closest Hospital) একসাথে শুরুতে Queue-তে পুশ করলে **`O(V + E)`**-তেই সর্বনিকটবর্তী দূরত্ব বের হয়।',
          'BFS Tree বৈশিষ্ট্য (Undirected): BFS-এ কেবল Tree Edge ও Cross Edge থাকে (কোনো **Back Edge** নেই যা একই লেভেলের বেশি দূরে যায় — ক্রস এজ কেবল একই লেভেল বা ±1 লেভেলে থাকে!)।'
        ]
      },
      {
        heading: 'Depth-First Search (DFS): Timestamps, Edge Classification & Cycle Detection',
        body: 'DFS যত গভীরে যাওয়া যায় তত গভীরে গিয়ে ডেড-এন্ড হলে ফিরে আসে (Backtrack)। এটি **Recursion বা explicit Stack** ব্যবহার করে; জটিলতা Adjacency List-এ O(V + E) এবং Matrix-এ O(V²)।',
        bullets: [
          'Coloring ও Timestamps: শুরুতে সব নোড **White** (অপরিদর্শিত); প্রবেশে **Gray** (রিকার্সন স্ট্যাকে আছে, `disc[u] = ++time`); শেষ করে বেরোলে **Black** (`finish[u] = ++time`)। **Parenthesis Theorem:** যেকোনো দুটি নোডের ইন্টারভাল `[disc, finish]` হয় সম্পূর্ণ বিচ্ছিন্ন, নাহলে একটি আরেকটির ভেতরে সম্পূর্ণ আবদ্ধ!',
          'Directed DFS-এ ৪ ধরনের এজ: (১) **Tree Edge** (`v` White — নতুন আবিষ্কার); (২) **Back Edge** (`v` Gray — পূর্বপুরুষের দিকে ফিরে যায়); (৩) **Forward Edge** (`v` Black ও `disc[u] < disc[v]` — বংশধরের দিকে); (৪) **Cross Edge** (`v` Black ও `disc[u] > disc[v]` — অন্য শাখায়)।',
          'Undirected DFS-এ কেবল ২ ধরনের এজ: **Tree Edge** এবং **Back Edge** — কোনো Forward বা Cross Edge থাকে না!',
          'Cycle Detection (Directed vs Undirected): **Directed গ্রাফে** সাইকেল আছে **iff DFS-এ অন্তত একটি Back Edge (Gray নোডের এজ) পাওয়া যায়!** (কেবল `visited[v]` দেখলে ভুল হবে — Cross Edge-ও visited থাকে!)। **Undirected গ্রাফে** `visited[v] && v != parent[u]` হলেই সাইকেল আছে (অথবা DSU ব্যবহার করো)।',
          'White-Path Theorem: DFS ফরেস্টে `v` হবে `u`-এর বংশধর **iff** `disc[u]` সময়ে `u` থেকে `v` পর্যন্ত সম্পূর্ণ সাদা (White) নোড দিয়ে তৈরি একটি পথ বিদ্যমান ছিল।',
          'Maze / Flood-Fill ও Shortest Path Warning: DFS সংযোগ, সাইকেল ও কম্পোনেন্ট বের করতে সেরা, কিন্তু আনওয়েটেড গ্রাফেও DFS **সবচেয়ে ছোট পথ নিশ্চিত করে না!** (shortest path চাইলেই BFS!)'
        ]
      },
      {
        heading: 'Topological Sort, Strongly Connected Components (SCC), Bridges & Articulation Points',
        body: 'DAG-এ কাজ সম্পাদনের ক্রম (যেমন কোর্স প্রি-রিকুইজিট বা বিল্ড সিস্টেম), ডাইরেক্টেড গ্রাফের পারস্পরিক সংযুক্ত ক্লাস্টার এবং নেটওয়ার্কের একক-ব্যর্থতার বিন্দু (single point of failure) — সবই `O(V + E)` DFS/BFS দিয়ে নির্ণয় করা যায়।',
        bullets: [
          'Topological Sort (কেবল **DAG**-এ সম্ভব!): প্রতিটি এজ `u → v`-এর জন্য `u` অবশ্যই লিনিয়ার ক্রমে `v`-এর আগে থাকে। কোনো গ্রাফে Topological Order থাকা **iff সেটি সাইকেলমুক্ত (DAG)**; ক্রমটি সাধারণত **অদ্বিতীয় নয়**!',
          'Kahn’s Algorithm (BFS ভিত্তিক Topo Sort): সব নোডের `in-degree` হিসাব করে `in-degree == 0` নোডগুলো Queue-তে দাও; পপ করে আউটপুটে লেখো ও প্রতিবেশীর `in-degree` ১ কমাও। শেষে যদি `output.size() < V` হয়, তবে গ্রাফে নিশ্চিত **Cycle আছে!** জটিলতা `O(V + E)`।',
          'DFS Topological Sort: DFS চলাকালীন প্রতিটি নোড শেষ (Black) হওয়ার সাথে সাথে **Stack-এ পুশ** করো (অর্থাৎ **`finish[u]`-এর অবরোহী ক্রম**!)। যদি কোনো Back Edge মেলে তবে সাইকেল আছে (Topo অসম্ভব)। জটিলতা `O(V + E)`।',
          'Strongly Connected Components (SCC — Directed): এমন সর্বোচ্চ সাব-গ্রাফ যেখানে প্রতিটি নোড `u` থেকে `v` এবং `v` থেকে `u`-তে যাওয়া যায়। **Kosaraju’s Algorithm:** (১) DFS finish-time stack, (২) সব এজ উল্টে Transpose `G^T` বানাও, (৩) স্ট্যাক ক্রমে `G^T`-তে DFS — **2 DFS, `O(V + E)`**। **Tarjan’s Algorithm:** মাত্র **1 DFS** + `disc`/`low` + active stack, **`O(V + E)`**!',
          'Bridge (Cut Edge) ও Articulation Point (Cut Vertex): যে এজ বা ভার্টেক্স মুছলে অনির্দেশিত গ্রাফের **Connected Component সংখ্যা বেড়ে যায়**। DFS লো-লিংক (`low[u]` = `u`-এর সাবট্রি থেকে সর্বোচ্চ ১টি ব্যাক এজ দিয়ে পৌঁছানো সর্বনিম্ন `disc`):',
          'Tarjan Condition (`O(V + E)`): এজ `(u, v)` একটি **Bridge** iff **`low[v] > disc[u]`**। আর ভার্টেক্স `u` একটি **Articulation Point** iff (ক) `u` DFS রুট ও তার **≥ 2টি DFS চাইল্ড** আছে, অথবা (খ) `u` রুট নয় এবং কোনো চাইল্ড `v`-এর জন্য **`low[v] >= disc[u]`**!'
        ]
      },
      {
        heading: 'Minimum Spanning Tree (MST): Kruskal, Prim & Disjoint Set Union (DSU)',
        body: 'একটি সংযুক্ত ও ওয়েটেড অনির্দেশিত গ্রাফের সব `∣V∣`টি নোডকে সাইকেল ছাড়াই ঠিক `∣V∣ − 1`টি এজ দিয়ে সর্বনিম্ন মোট ওজনে যুক্ত করার গাছই হলো MST (যেমন ফাইবার অপটিক কেবল বা পাওয়ার লাইন বিছানো)।',
        bullets: [
          'Cut Property ও Cycle Property: যেকোনো কাট (cut) পার করা সর্বনিম্ন ওজনের এজ (light edge) একটি MST-তে থাকবেই (**Cut Property**)। আবার যেকোনো সাইকেলের সর্বোচ্চ ওজনের এজটি কোনো MST-তে থাকবে না (যদি ওজন অদ্বিতীয় হয় — **Cycle Property**)।',
          'Uniqueness শর্ত: গ্রাফের **সকল এজের ওজন পরস্পর ভিন্ন (distinct)** হলে MST সর্বদা **অদ্বিতীয় (Unique)**! সমান ওজন থাকলে একাধিক MST থাকতে পারে (তবে মোট ওজন সর্বদা সমান)।',
          'Kruskal’s Algorithm (Greedy, Edge-centric): সব এজ ওজনের আরোহী ক্রমে সর্ট করো (`O(E log E)`), তারপর প্রতিটি এজ `(u, v)` নাও যদি `find(u) != find(v)` (সাইকেল না করে) এবং `union(u, v)` করো; `V − 1`টি এজ হলেই থামো। **Sparse গ্রাফের** জন্য সেরা; জটিলতা **`O(E log E)`** (বা `O(E log V)`)।',
          'Disjoint Set Union (DSU / Union-Find): **Path Compression** (`parent[x] = find(parent[x])`) + **Union by Rank/Size** একত্রে ব্যবহার করলে `m`টি অপারেশনের মোট amortized জটিলতা **`O(m · α(V))`** — যেখানে `α` হলো **Inverse Ackermann Function** (ব্যবহারিক যেকোনো `V ≤ 10^80`-এর জন্য **`α(V) ≤ 4`**, প্রায় `O(1)`!)।',
          'Prim’s Algorithm (Greedy, Vertex-centric): একটি স্টার্ট নোড থেকে শুরু করে বর্তমান গাছের সাথে যুক্ত **সর্বনিম্ন ওজনের এজ** যোগ করে গাছ বাড়ায়। Binary Heap + Adj List: **`O((V + E) log V)`**; Adj Matrix + Linear scan: **`O(V²)`** (Dense গ্রাফের জন্য সেরা!); Fibonacci Heap: `O(E + V log V)`।',
          'গুরুত্বপূর্ণ সতর্কতা — MST ≠ Shortest Path Tree: MST পুরো নেটওয়ার্কের **মোট এজ ওজন** কমায়, কিন্তু একটি উৎস থেকে কোনো নির্দিষ্ট নোডের দূরত্ব সর্বনিম্ন নাও করতে পারে! (যেমন ত্রিভুজ `A-B(4), A-C(4), B-C(1)` — `A` থেকে MST হলো `A-B, B-C` মোট ওজন `5`, কিন্তু `A→C` দূরত্ব `5 > 4`!)'
        ]
      },
      {
        heading: 'Shortest Paths (Dijkstra, Bellman-Ford, Floyd-Warshall) & Euler/Hamilton Circuits',
        body: 'ওয়েটেড গ্রাফে এক উৎস থেকে সব নোড (Single-Source) বা সব জোড়ার (All-Pairs) ন্যূনতম পথ নির্ণয়ের অ্যালগরিদম নির্ভর করে ঋণাত্মক ওজন (negative edge weights) ও সাইকেল আছে কি না তার ওপর।',
        bullets: [
          'Dijkstra’s Algorithm (Greedy, SSSP): **কেবল অ-ঋণাত্মক ওজন (`w ≥ 0`)**-এ সঠিক! Min-Heap + Adj List: **`O((V + E) log V)`**; Array + Matrix: `O(V²)`। **ঋণাত্মক এজ থাকলে ব্যর্থ হয়** কারণ একবার পপ/ফাইনাল করা নোডকে এটি পুনরায় রিলাক্স করে না! (কোনো ধ্রুবক যোগ করে নেগেটিভ ওজন পজিটিভ করা যায় **না** — বেশি এজযুক্ত পথ বেশি ভারী হয়ে যায়!)।',
          'Bellman-Ford Algorithm (DP, SSSP): **ঋণাত্মক এজ ওজন সমর্থন করে!** সব `∣E∣`টি এজকে ঠিক **`∣V∣ − 1` বার** রিলাক্স করে (`O(VE)`) — কারণ যেকোনো সরল পথে সর্বোচ্চ `V − 1`টি এজ থাকে। এরপর **`V`-তম পাসেও** কোনো দূরত্ব কমলে নিশ্চিত **Negative-Weight Cycle** রয়েছে! (কিন্তু নেগেটিভ সাইকেল থাকলে সংক্ষিপ্ততম পথ অসংজ্ঞায়িত `−∞`)।',
          'DAG Shortest Path (`O(V + E)`): গ্রাফটি DAG হলে প্রথমে Topological Sort করে ক্রমান্বয়ে এজ রিলাক্স করলেই **ঋণাত্মক ওজন থাকলেও** মাত্র `O(V + E)` সময়ে সবচেয়ে ছোট পথ (ও **Longest Path** চিহ্ন উল্টে!) পাওয়া যায়!',
          'Floyd-Warshall (DP, All-Pairs Shortest Path): প্রতিটি মধ্যবর্তী নোড `k = 1..V` ধরে আপডেট: `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`। Time **`O(V³)`**, Space **`O(V²)`**। ঋণাত্মক এজ চলে; লুপ শেষে কোনো ডায়াগোনাল **`d[i][i] < 0`** হলে Negative Cycle বিদ্যমান!',
          'Eulerian Path ও Circuit (সব **এজ** ঠিক একবার ব্যবহার): সংযুক্ত অনির্দেশিত গ্রাফে — **Eulerian Circuit** আছে iff **সকল ভার্টেক্সের ডিগ্রি জোড় (0 odd)**; **Eulerian Path** (খোলা) আছে iff **ঠিক ২টি ভার্টেক্সের ডিগ্রি বিজোড়** (শুরু ও শেষ বিন্দু)। Directed গ্রাফে: Circuit iff `in == out` সব নোডে। চেক ও নির্মাণ: `O(V + E)` (**Hierholzer’s Algorithm**)।',
          'Hamiltonian Path ও Cycle (সব **ভার্টেক্স** ঠিক একবার ব্যবহার): সাধারণ গ্রাফে এর কোনো সহজ ডিগ্রি-শর্ত নেই — এটি একটি বিখ্যাত **NP-Complete** সমস্যা (এর ওয়েটেড অপটিমাইজেশন সংস্করণই হলো Traveling Salesman Problem — TSP)! (বিপরীতে Eulerian `P`-তে!)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: Graph Representations Comparison (Adjacency Matrix vs List vs Edge List)',
        headers: ['Operation / Property', 'Adjacency Matrix', 'Adjacency List', 'Edge List'],
        rows: [
          ['Space Complexity', 'O(V²)', 'O(V + E)', 'O(E)'],
          ['Check if edge (u, v) exists', 'O(1)', 'O(deg(u))', 'O(E)'],
          ['Iterate all neighbors of u', 'O(V)', 'O(deg(u))', 'O(E)'],
          ['Add an edge (u, v)', 'O(1)', 'O(1)', 'O(1)'],
          ['Remove an edge (u, v)', 'O(1)', 'O(deg(u))', 'O(E)'],
          ['BFS / DFS total time', 'O(V²)', 'O(V + E)', 'O(VE)'],
          ['Best suited graph type', 'Dense (E ≈ V²)', 'Sparse (E ≪ V²)', 'Kruskal / Bellman-Ford'],
          ['Symmetric for Undirected?', 'Yes (A = Aᵀ)', 'Both u→v & v→u stored', 'Single record (u, v, w)']
        ]
      },
      {
        title: 'Table 9.2: Master Graph Algorithms Complexity, Data Structure & Constraints Matrix',
        headers: ['Algorithm', 'Problem Solved', 'Data Structure', 'Time (List)', 'Negative Wt?', 'Category'],
        rows: [
          ['BFS', 'Unweighted SSSP / Bipartite', 'FIFO Queue', 'O(V + E)', 'Unwt only', 'Traversal'],
          ['0-1 BFS', 'SSSP with w ∈ {0, 1}', 'Deque', 'O(V + E)', 'No (0 or 1)', 'Traversal'],
          ['DFS', 'Cycles / Components / Low-link', 'Stack / Recursion', 'O(V + E)', 'N/A', 'Traversal'],
          ['Kahn / DFS Topo', 'DAG Linear Ordering', 'Queue / Stack', 'O(V + E)', 'N/A (DAG)', 'DAG'],
          ['Kosaraju / Tarjan', 'Strongly Connected Comp.', 'Stack (2 / 1 DFS)', 'O(V + E)', 'N/A', 'Directed'],
          ['Kruskal MST', 'Minimum Spanning Tree', 'Sort + DSU', 'O(E log E)', 'Yes (no cycle issue)', 'Greedy'],
          ['Prim MST', 'Minimum Spanning Tree', 'Min-Heap', 'O((V+E) log V)', 'Yes', 'Greedy'],
          ['Dijkstra SSSP', 'Single-Source Shortest Path', 'Min-Heap (PQ)', 'O((V+E) log V)', 'NO (fails!)', 'Greedy'],
          ['Bellman-Ford', 'SSSP + Neg Cycle Detect', 'Edge Relaxation', 'O(VE)', 'YES (detects)', 'DP'],
          ['Floyd-Warshall', 'All-Pairs Shortest Path', '2D Matrix DP', 'O(V³)', 'YES (d[i][i]<0)', 'DP']
        ]
      },
      {
        title: 'Table 9.3: Graph Properties, Edge Types, Eulerian vs Hamiltonian & Cycle Detection',
        headers: ['Concept / Test', 'Graph Type', 'Exact Necessary & Sufficient Condition', 'Algorithm / Cost'],
        rows: [
          ['Cycle Detection', 'Undirected', 'Visited neighbor v ≠ parent (or DSU same root)', 'DFS / DSU — O(V + E)'],
          ['Cycle Detection', 'Directed', 'DFS finds a Back Edge (to Gray node) / Kahn < V', 'DFS / Kahn — O(V + E)'],
          ['Bipartite Check', 'Undirected', 'No odd-length cycle (2-colorable)', 'BFS / DFS — O(V + E)'],
          ['Tree Check', 'Undirected', 'Connected AND ∣E∣ = ∣V∣ − 1 (or acyclic + V−1)', 'DFS / DSU — O(V + E)'],
          ['Bridge (Cut Edge)', 'Undirected', 'DFS tree edge (u,v) with low[v] > disc[u]', 'Tarjan — O(V + E)'],
          ['Articulation Point', 'Undirected', 'Root w/ ≥2 children OR non-root low[v] ≥ disc[u]', 'Tarjan — O(V + E)'],
          ['Eulerian Circuit', 'Undirected (Conn)', 'ALL vertices have even degree (0 odd)', 'Hierholzer — O(V + E)'],
          ['Hamiltonian Cycle', 'General Graph', 'Visits every vertex exactly once (no simple rule)', 'NP-Complete (Backtrack)']
        ]
      }
    ],
    formulas: [
      {
        name: 'Handshaking Lemma (Undirected Graph)',
        eq: 'Σ deg(v) = 2∣E∣',
        note: 'Number of odd-degree vertices is always EVEN.'
      },
      {
        name: 'Edges in Complete Simple Graph K_n',
        eq: '∣E∣ = [[n(n − 1)|2]]',
        note: 'For directed complete graph (no self-loops): n(n − 1).'
      },
      {
        name: 'Directed Graph Degree Sum',
        eq: 'Σ deg⁻(v) = Σ deg⁺(v) = ∣E∣',
        note: 'Sum of in-degrees equals sum of out-degrees equals total edges.'
      },
      {
        name: 'Edges in Any Spanning Tree / MST',
        eq: '∣E_T∣ = ∣V∣ − 1',
        note: 'Adding any single edge creates exactly one cycle.'
      },
      {
        name: 'Edge Relaxation Step (Dijkstra / Bellman-Ford)',
        eq: 'd_v = min(d_v, d_u + w(u, v))',
        note: 'Core update rule for all shortest-path algorithms.'
      },
      {
        name: 'Bellman-Ford Outer Relaxation Work',
        eq: 'T_BF = (∣V∣ − 1) × ∣E∣ = O(VE)',
        note: 'Plus 1 extra pass over E edges to detect negative-weight cycles.'
      },
      {
        name: 'Floyd-Warshall All-Pairs DP Recurrence',
        eq: 'd_ij = min(d_ij, d_ik + d_kj),  k = 1..V',
        note: 'Negative cycle exists iff d_ii < 0 for any vertex i after loop.'
      },
      {
        name: 'DSU Amortized Time (Path Compression + Rank)',
        eq: 'T_m = O(m · α(V)),  α(V) ≤ 4',
        note: 'Inverse Ackermann function α(V) is practically constant.'
      },
      {
        name: 'Maximum Edges in a Bipartite Graph',
        eq: '∣E∣_max = ⌊[[V²|4]]⌋',
        note: 'Achieved when partitions are balanced: ⌊V/2⌋ and ⌈V/2⌉.'
      },
      {
        name: 'Cayley Formula (Labeled Spanning Trees in K_n)',
        eq: 'T(K_n) = n^(n − 2)',
        note: 'For n = 4 labeled vertices, there are 4² = 16 distinct spanning trees.'
      }
    ],
    workedExamples: [
      {
        title: 'Handshaking Lemma, Max Bipartite Edges & Degree Sequence Feasibility',
        problem: '(a) An undirected simple graph has 15 edges and every vertex has degree 3; find the number of vertices. (b) Can a graph exist with degree sequence `(4, 3, 3, 2, 1)`? (c) Find the maximum number of edges in a simple Bipartite graph with `V = 9` vertices.',
        steps: `Part (a) — Number of Vertices via Handshaking Lemma:
Formula: Σ deg(v) = 2∣E∣
Here each vertex has degree 3 and \`∣E∣ = 15\`:
3V = 2 × 15 = 30 ⇒ V = [[30|3]] = ==10 vertices==

Part (b) — Feasibility of Degree Sequence \`(4, 3, 3, 2, 1)\`:
Sum of degrees = 4 + 3 + 3 + 2 + 1 = **13 (ODD!)**
By Handshaking Lemma, \`Σ deg(v) = 2∣E∣\` MUST be EVEN (and number of odd-degree vertices here is 3: \`3, 3, 1\`, which is odd!).
⇒ **==NO==, such a graph cannot exist!**

Part (c) — Maximum Edges in a Bipartite Graph with \`V = 9\`:
Formula: ∣E∣_max = ⌊[[V²|4]]⌋ = ⌊[[81|4]]⌋ = ⌊20.25⌋ = ==20 edges==
Cross-check: split 9 = 4 + 5 ⇒ \`∣K_(4,5)∣ = 4 × 5 = 20\` edges ✓

Answer: (a) ==10 vertices==; (b) ==Impossible== (odd sum 13); (c) ==20 edges==.`,
        shortcut: 'ডিগ্রি সিকোয়েন্স দেখেই প্রথমে **বিজোড় সংখ্যাগুলো গুনে নাও** — বিজোড় সংখ্যার কাউন্ট বিজোড় হলেই গ্রাফ অসম্ভব (আর `⌊V²/4⌋` সর্বদা জোড় বা বিজোড় উভয় V-এর জন্যই সঠিক!)।'
      },
      {
        title: 'BFS Shortest Paths & Directed DFS Edge Classification (Tree/Back/Forward/Cross)',
        problem: 'Consider the directed graph with vertices `A, B, C, D` and edges: `A→B, A→C, B→D, C→D, D→A, B→C` (neighbors in alphabetical order). Starting at `A`, find (a) BFS distance from `A`, (b) DFS discovery/finish times, and (c) classify all 6 edges.',
        steps: `Given Data:
Adj List: \`A: [B, C]\`, \`B: [C, D]\`, \`C: [D]\`, \`D: [A]\`

Part (a) — BFS from \`A\`:
• Queue \`[A]\`, \`dist[A] = 0\`
• Pop \`A\` → visit \`B\` (\`dist = 1\`), \`C\` (\`dist = 1\`); Queue \`[B, C]\`
• Pop \`B\` → \`C\` visited, visit \`D\` (\`dist = 2\`); Queue \`[C, D]\`
• Pop \`C, D\` → all neighbors visited.
Shortest unweighted distances: ==A:0, B:1, C:1, D:2==

Part (b) — DFS from \`A\` (Alphabetical order):
• Enter \`A\`: \`d[A] = 1\` (Gray)
  • Tree \`A→B\`: Enter \`B\`: \`d[B] = 2\` (Gray)
    • Tree \`B→C\`: Enter \`C\`: \`d[C] = 3\` (Gray)
      • Tree \`C→D\`: Enter \`D\`: \`d[D] = 4\` (Gray)
        • Edge \`D→A\`: \`A\` is **Gray** ⇒ **Back Edge!**
      • Finish \`D\`: \`f[D] = 5\` (Black)
    • Finish \`C\`: \`f[C] = 6\` (Black)
    • Edge \`B→D\`: \`D\` is Black & \`d[B] (2) < d[D] (4)\` ⇒ **Forward Edge!**
  • Finish \`B\`: \`f[B] = 7\` (Black)
  • Edge \`A→C\`: \`C\` is Black & \`d[A] (1) < d[C] (3)\` ⇒ **Forward Edge!**
• Finish \`A\`: \`f[A] = 8\` (Black)

Part (c) — Edge Classification Summary:
• **Tree Edges (3):** \`A→B, B→C, C→D\`
• **Back Edge (1):** \`D→A\` (confirms a **CYCLE** \`A→B→C→D→A\` exists!)
• **Forward Edges (2):** \`B→D, A→C\`
• **Cross Edges (0):** None

Answer: BFS distances ==A=0, B=1, C=1, D=2==; DFS contains ==1 Back Edge (D→A)==, so NOT a DAG (cannot be topologically sorted)!`,
        shortcut: 'DFS-এ একটি এজ `(u, v)` দেখেই চেনো: `v` **White** = Tree; `v` **Gray** = Back (সাইকেল!); `v` **Black & `d[u] < d[v]`** = Forward; `v` **Black & `d[u] > d[v]`** = Cross!'
      },
      {
        title: 'Kruskal’s MST (with DSU) & Prim’s MST on Fig. IT9.1 Weighted Graph',
        problem: 'For the undirected weighted graph in Fig. IT9.1 (`V = 5`: `A, B, C, D, E`; `E = 6`: `A-B:2, A-C:4, B-C:5, B-D:3, C-D:1, D-E:2`), find the Minimum Spanning Tree step-by-step using (a) Kruskal’s algorithm with DSU and (b) Prim’s algorithm starting from `A`.',
        diagram: 'fig-it-graph-bfs-dfs',
        steps: `Given Data:
\`V = 5\` ⇒ MST must contain exactly \`V − 1 = 4\` edges.

Part (a) — Kruskal’s Algorithm (Sort Edges Ascending):
Sorted edges: \`C-D(1), A-B(2), D-E(2), B-D(3), A-C(4), B-C(5)\`
Initially DSU sets: \`{A}, {B}, {C}, {D}, {E}\`
• Edge \`C-D (1)\`: \`find(C) ≠ find(D)\` ⇒ **ADD** → sets \`{A}, {B}, {C,D}, {E}\` (total = 1)
• Edge \`A-B (2)\`: \`find(A) ≠ find(B)\` ⇒ **ADD** → sets \`{A,B}, {C,D}, {E}\` (total = 3)
• Edge \`D-E (2)\`: \`find(D) ≠ find(E)\` ⇒ **ADD** → sets \`{A,B}, {C,D,E}\` (total = 5)
• Edge \`B-D (3)\`: \`find(B) ≠ find(D)\` ⇒ **ADD** → sets \`{A,B,C,D,E}\` (total = ==8==)
4 edges reached ⇒ **STOP!** (Note: \`A-C\` and \`B-C\` would form cycles and are skipped.)

Part (b) — Prim’s Algorithm (Starting from Vertex \`A\`):
• Start \`MST = {A}\`. Cut edges: \`A-B(2), A-C(4)\` → pick **\`A-B(2)\`** (\`MST = {A,B}\`, cost = 2)
• Cut edges: \`B-D(3), A-C(4), B-C(5)\` → pick **\`B-D(3)\`** (\`MST = {A,B,D}\`, cost = 5)
• Cut edges: \`D-C(1), D-E(2), A-C(4), B-C(5)\` → pick **\`C-D(1)\`** (\`MST = {A,B,C,D}\`, cost = 6)
• Cut edges: \`D-E(2)\` (note \`A-C, B-C\` internal now) → pick **\`D-E(2)\`** (\`MST = {A,B,C,D,E}\`, cost = ==8==)

Answer: Both Kruskal and Prim yield MST edges =={C-D(1), A-B(2), D-E(2), B-D(3)}== with Total Minimum Weight = ==8==.`,
        shortcut: 'Kruskal বনাম Prim দ্রুত চেক: **Sparse** গ্রাফে `E` কম ⇒ Kruskal (`E log E`); **Dense** গ্রাফে `E ≈ V²` ⇒ Prim with matrix (`V²`)!'
      },
      {
        title: 'Dijkstra’s Shortest Path Trace & Negative-Edge Failure Counterexample',
        problem: '(a) Run Dijkstra’s algorithm starting from vertex `A` on the Fig. IT9.1 graph (`A-B:2, A-C:4, B-C:5, B-D:3, C-D:1, D-E:2`). (b) Construct a 3-node directed graph showing why Dijkstra fails with a negative edge.',
        steps: `Part (a) — Dijkstra from Source \`A\`:
Initialize: \`dist = {A:0, B:∞, C:∞, D:∞, E:∞}\`, \`Visited = {}\`
• Pop **\`A (0)\`**: relax \`B → 0+2 = 2\`, \`C → 0+4 = 4\`. \`dist = {A:0, B:2, C:4, D:∞, E:∞}\`
• Pop **\`B (2)\`**: relax \`C → min(4, 2+5) = 4\` (no change), \`D → 2+3 = 5\`. \`dist = {A:0, B:2, C:4, D:5, E:∞}\`
• Pop **\`C (4)\`**: relax \`D → min(5, 4+1) = 5\` (tie!). \`dist = {A:0, B:2, C:4, D:5, E:∞}\`
• Pop **\`D (5)\`**: relax \`E → 5+2 = 7\`. \`dist = {A:0, B:2, C:4, D:5, E:7}\`
• Pop **\`E (7)\`**: no unvisited neighbors left.
Final Shortest Distances: ==A=0, B=2, C=4, D=5, E=7== (Two shortest paths to D: \`A→B→D\` and \`A→C→D\`, both length 5!)

Part (b) — Why Dijkstra Fails with Negative Edges (3-Node Counterexample):
Edges: \`S→A (2)\`, \`S→B (5)\`, \`B→A (−10)\`
• **Dijkstra** pops \`S(0)\` → sets \`A=2, B=5\`. Next pops **\`A(2)\`** and **LOCKS \`dist[A] = 2\` permanently!**
• Then pops \`B(5)\` → sees path \`S→B→A\` of length \`5 + (−10) = −5\`, which is **less than 2**, but Dijkstra refuses to update locked \`A\`!
• **True shortest path to A** = ==−5== (found correctly by **Bellman-Ford**!).

Answer: Dijkstra distances from A: ==A:0, B:2, C:4, D:5, E:7==. Negative-edge counterexample gives wrong \`2\` instead of ==−5==.`,
        shortcut: 'নেগেটিভ এজ থাকলেই কোনো ঝুঁকি নয় — **Bellman-Ford** (অথবা DAG হলে Topo Sort + Relax `O(V+E)`) ব্যবহার করো! কনস্ট্যান্ট যোগ করে Dijkstra চালানো কখনোই কাজ করে না!'
      },
      {
        title: 'Floyd-Warshall All-Pairs Shortest Path Matrix Update (3-Vertex Directed Graph)',
        problem: 'Given the 3-vertex directed weighted graph with initial distance matrix `D⁰` (`1→2: 4, 1→3: 11, 2→1: 6, 2→3: 2, 3→1: 3`, no edge `3→2`), compute `D¹`, `D²`, and `D³` using Floyd-Warshall algorithm.',
        steps: `Given Data (Initial Matrix \`D⁰\`):
Row 1: \`[0, 4, 11]\`
Row 2: \`[6, 0, 2]\`
Row 3: \`[3, ∞, 0]\`

Step 1 (Intermediate vertex \`k = 1\`):
Check \`d[i][1] + d[1][j]\` for \`i, j ≠ 1\`:
• \`d[3][2] = min(∞, d[3][1] + d[1][2]) = min(∞, 3 + 4) =\` ==7==
• \`d[2][3] = min(2, 6 + 11) = 2\` (unchanged)
\`D¹\`: Row 1 \`[0, 4, 11]\`, Row 2 \`[6, 0, 2]\`, Row 3 **\`[3, 7, 0]\`**

Step 2 (Intermediate vertex \`k = 2\`):
Check \`d[i][2] + d[2][j]\` for \`i, j ≠ 2\`:
• \`d[1][3] = min(11, d[1][2] + d[2][3]) = min(11, 4 + 2) =\` ==6==
• \`d[3][1] = min(3, 7 + 6) = 3\` (unchanged)
\`D²\`: Row 1 **\`[0, 4, 6]\`**, Row 2 \`[6, 0, 2]\`, Row 3 \`[3, 7, 0]\`

Step 3 (Intermediate vertex \`k = 3\`):
Check \`d[i][3] + d[3][j]\` for \`i, j ≠ 3\`:
• \`d[2][1] = min(6, d[2][3] + d[3][1]) = min(6, 2 + 3) =\` ==5==
• \`d[1][2] = min(4, 6 + 7) = 4\` (unchanged)
\`D³\` (Final All-Pairs Matrix):
Row 1: ==[0, 4, 6]==
Row 2: ==[5, 0, 2]==
Row 3: ==[3, 7, 0]==
Check diagonals: \`0, 0, 0\` (all \`≥ 0\`) ⇒ **No negative-weight cycle!**

Answer: Final \`D³\` = ==[0, 4, 6] / [5, 0, 2] / [3, 7, 0]== (note \`d[2][1]\` drops from 6 to 5 via path \`2→3→1\`, and \`d[1][3]\` drops from 11 to 6 via \`1→2→3\`).`,
        shortcut: 'Floyd-Warshall লুপের ক্রম ভুলবে না: সর্বদা **`k` সবার বাইরের লুপে** (`for k ... for i ... for j ...`), নাহলে মধ্যবর্তী পথগুলো মিস হবে!'
      }
    ],
    setterTraps: [
      'Trap 1 — Adding a Constant to Fix Negative Edges in Dijkstra: "সব এজে +M যোগ করে Dijkstra চালিয়ে পরে বিয়োগ করো" — সম্পূর্ণ ভুল! কারণ 1-এজ পথ +M বাড়ে কিন্তু 3-এজ পথ +3M বাড়ে, ফলে সঠিক সংক্ষিপ্ততম পথ বদলে যায়!',
      'Trap 2 — Directed Cycle Check with Simple Visited Flag: ডাইরেক্টেড গ্রাফে কেবল visited[v] == true দেখেই সাইকেল বলা ভুল (Forward/Cross Edge-ও visited থাকে!) — অবশ্যই recursion stack / Gray state চেক করতে হবে!',
      'Trap 3 — MST vs Shortest Path Tree: MST ও Shortest Path Tree এক নয়! একটি উৎসের জন্য MST-এর পথটি সাধারণত সবচেয়ে ছোট পথ হয় না (Prim ও Dijkstra-র রিলাক্স শর্ত ভিন্ন: Prim দেখে শুধু edge w, আর Dijkstra দেখে dist[u] + w!)।',
      'Trap 4 — Floyd-Warshall Loop Order: i, j, k ক্রমে লুপ লিখলে Floyd-Warshall ভুল উত্তর দেয়! মধ্যবর্তী নোড k অবশ্যই সর্ববহিঃস্থ (outermost) লুপে থাকতে হবে।',
      'Trap 5 — Eulerian vs Hamiltonian Confusion: Eulerian (সব এজ একবার) চেক করতে O(V+E) সময় লাগে (ডিগ্রি জোড় কি না!), কিন্তু Hamiltonian (সব ভার্টেক্স একবার) একটি NP-Complete সমস্যা!',
      'Trap 6 — BFS Enqueue vs Dequeue Marking: BFS-এ নোডটি dequeue করার সময় visited=true করলে একই নোড Queue-তে বহুবার ঢুকে পারফরম্যান্স ও মেমোরি নষ্ট করে; সর্বদা enqueue করার সাথে সাথেই visited=true করতে হয়!'
    ],
    uncommonFramework: `BB AP / Bank IT / BUET CSE — Graph Problem Attack Framework:
1) Identify Graph Properties: Directed or Undirected? Weighted or Unweighted? Negative weights? Sparse (Adj List) vs Dense (Adj Matrix)?
2) Shortest Path Selector:
   - Unweighted -> BFS O(V + E)
   - Weights in {0, 1} -> 0-1 BFS (Deque) O(V + E)
   - DAG (any weight) -> Topo Sort + Relax O(V + E)
   - Non-negative weights -> Dijkstra O((V+E) log V)
   - Negative weights / Neg cycle check -> Bellman-Ford O(VE)
   - All-pairs (small V <= 400) -> Floyd-Warshall O(V³)
3) Spanning Tree Selector: Sparse -> Kruskal + DSU; Dense -> Prim O(V²). Remember MST needs exactly V - 1 edges.
4) Structural Query: Cycles (Back edge vs parent check), Ordering (Kahn / finish-time), Clusters (Kosaraju / Tarjan SCC), Critical links (low-link Bridges & AP).`,
    mcqs: [
      {
        q: 'In any undirected graph, the sum of degrees of all vertices is always equal to:',
        options: ['∣V∣', '∣E∣', '2∣E∣', '∣V∣ − 1'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Handshaking Lemma অনুযায়ী প্রতিটি এজ ২টি ভার্টেক্সের ডিগ্রি ১ করে বাড়ায় ⇒ `Σ deg(v) =` ==2∣E∣==।'
      },
      {
        q: 'Which data structure is used internally to implement standard Breadth-First Search (BFS)?',
        options: ['Stack (LIFO)', 'Queue (FIFO)', 'Min-Heap', 'Disjoint Set Union'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'লেভেল-বাই-লেভেল ট্রাভার্স করতে প্রথম আগত নোডকে আগে প্রসেস করতে হয় ⇒ ==Queue (FIFO)==।'
      },
      {
        q: 'For an unweighted connected graph, which algorithm guarantees finding the shortest path (fewest edges) from a source to all other vertices?',
        options: ['DFS', 'BFS', 'Kruskal', 'Prim'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'আনওয়েটেড গ্রাফে ==BFS== দূরত্ব `0, 1, 2, ...` ক্রমে এগোয় বলে প্রথম আবিষ্কারের পথটিই সর্বনিম্ন এজ-সংখ্যাযুক্ত সবচেয়ে ছোট পথ!'
      },
      {
        q: 'A directed graph has a cycle if and only if a Depth-First Search (DFS) traversal encounters at least one:',
        options: ['Tree Edge', 'Forward Edge', 'Cross Edge', 'Back Edge'],
        ans: 3,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'রিকার্সন স্ট্যাকে থাকা (Gray) পূর্বপুরুষের দিকে ফিরে যাওয়া ==Back Edge== থাকাই ডাইরেক্টেড গ্রাফে সাইকেল থাকার আবশ্যিক ও পর্যাপ্ত শর্ত।'
      },
      {
        q: 'Topological Sorting is strictly defined only for which class of graphs?',
        options: ['Complete Undirected Graphs', 'Bipartite Graphs', 'Directed Acyclic Graphs (DAGs)', 'Eulerian Graphs'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সাইকেল থাকলে কোন নোড আগে আসবে তা নির্ধারণ করা অসম্ভব; কেবল ==DAG (Directed Acyclic Graph)==-এরই Topological Ordering থাকে।'
      },
      {
        q: 'Dijkstra’s shortest-path algorithm can produce INCORRECT results when the graph contains:',
        options: ['Cycles of positive weight', 'Disconnected components', 'Negative-weight edges', 'Parallel edges'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Greedy পদ্ধতিতে একবার ফাইনাল করা নোড আর আপডেট না করায় ==Negative-weight edges== থাকলে Dijkstra ভুল উত্তর দেয়! (তখন Bellman-Ford লাগে।)'
      },
      {
        q: 'What is the time complexity of Bellman-Ford algorithm on a graph with V vertices and E edges?',
        options: ['O(V + E)', 'O((V + E) log V)', 'O(VE)', 'O(V³)'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সব `E`টি এজ `V − 1` বার রিলাক্স করা হয় ⇒ `(V − 1) × E =` ==O(VE)==।'
      },
      {
        q: 'How do you detect a negative-weight cycle after running the Floyd-Warshall algorithm?',
        options: ['Check if any edge weight is negative', 'Check if any diagonal entry d[i][i] < 0', 'Check if the matrix is asymmetric', 'Check if any entry is ∞'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'কোনো নোড `i` থেকে শুরু করে আবার `i`-তে ফিরে আসার মোট দূরত্ব শূন্যের চেয়ে কম হলে (`d[i][i] < 0`) গ্রাফে নিশ্চিত ==Negative-weight cycle== আছে!'
      },
      {
        q: 'What is the time complexity of Floyd-Warshall All-Pairs Shortest Path algorithm and its space complexity?',
        options: ['O(V²) time, O(V) space', 'O(V³) time, O(V²) space', 'O(VE) time, O(V²) space', 'O(V² log V) time, O(V²) space'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '৩টি নেস্টেড লুপ `k, i, j = 1..V` এবং একটি `V × V` ম্যাট্রিক্স ⇒ ==O(V³) time, O(V²) space==।'
      },
      {
        q: 'Which data structure makes Kruskal’s MST algorithm efficiently detect cycles in near-constant amortized time per edge?',
        options: ['FIFO Queue', 'Disjoint Set Union (Union-Find)', 'AVL Tree', 'Adjacency Matrix'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Path Compression + Union by Rank সহ ==DSU (Union-Find)== প্রতি অপারেশনে `O(α(V)) ≈ O(1)` সময়ে `find(u) == find(v)` চেক করে!'
      },
      {
        q: 'What is the space complexity of representing a graph with V vertices and E edges using an Adjacency Matrix vs Adjacency List?',
        options: ['O(V + E) vs O(V²)', 'O(V²) vs O(V + E)', 'O(E) vs O(V²)', 'O(V²) vs O(VE)'],
        ans: 1,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: 'ম্যাট্রিক্সে সর্বদা `V × V` ঘর লাগে ⇒ ==O(V²)==; আর লিস্টে প্রতিটি ভার্টেক্স ও এজ সংরক্ষণ হয় ⇒ ==O(V + E)==।'
      },
      {
        q: 'An undirected connected graph is Bipartite if and only if it contains NO:',
        options: ['Even-length cycle', 'Odd-length cycle', 'Self-loops only', 'Vertices of degree > 2'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '২টি রঙে গ্রাফ রঙ করতে গেলে ==Odd-length cycle== থাকলে দুটি পাশাপাশি নোড একই রঙ পেয়ে যায় ⇒ Bipartite **iff** কোনো বিজোড় সাইকেল নেই!'
      },
      {
        q: 'A connected undirected graph has an Eulerian Circuit (closed Euler tour) if and only if:',
        options: ['It has exactly two vertices of odd degree', 'Every vertex has an even degree', 'It contains no cycles', 'It is a complete graph'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'যে নোডেই ঢুকবে তা থেকে বের হতে হবে (জোড়ায় জোড়ায় এজ) ⇒ ==Every vertex has an even degree==! (ঠিক ২টি বিজোড় হলে খোলা Eulerian Path।)'
      },
      {
        q: 'How many edges are in a complete simple undirected graph K_8 with 8 vertices?',
        options: ['16', '28', '56', '64'],
        ans: 1,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: 'Formula: `∣E∣ = [[n(n − 1)|2]] = [[8 × 7|2]] =` ==28==।'
      },
      {
        q: 'If all edge weights in a connected undirected weighted graph are strictly distinct, how many Minimum Spanning Trees does the graph have?',
        options: ['Zero', 'Exactly one (unique)', 'Exactly V − 1', 'At least two'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সব এজের ওজন পরস্পর ভিন্ন হলে Cut ও Cycle Property অনুযায়ী MST সর্বদা ==Exactly one (unique)==!'
      },
      {
        q: 'In Tarjan’s algorithm on an undirected graph, a DFS tree edge (u, v) is a Bridge (cut edge) if and only if:',
        options: ['low[v] < disc[u]', 'low[v] == disc[u]', 'low[v] > disc[u]', 'disc[v] < disc[u]'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`v`-এর সাবট্রি থেকে `u` বা `u`-এর উপরে যাওয়ার কোনো ব্যাক এজ না থাকলে (`low[v] > disc[u]`) এজ `(u, v)` কাটলেই গ্রাফ বিচ্ছিন্ন হয় ⇒ ==Bridge==!'
      },
      {
        q: 'How many DFS traversals does Kosaraju’s algorithm perform to find all Strongly Connected Components (SCCs) in a directed graph?',
        options: ['1 DFS', '2 DFS', 'V DFS', 'E DFS'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Kosaraju== **2টি DFS** চালায় (১মটি মূল গ্রাফে finish-time স্ট্যাকের জন্য, ২য়টি ট্রান্সপোজ গ্রাফ `G^T`-তে)। Tarjan মাত্র 1 DFS-এ একই কাজ করে!'
      },
      {
        q: 'Which algorithm finds shortest paths in O(V + E) time when all edge weights are strictly either 0 or 1?',
        options: ['Standard Dijkstra with Array', 'Bellman-Ford', '0-1 BFS using a Deque', 'Floyd-Warshall'],
        ans: 2,
        tag: 'BCC IT',
        examTag: 'BCC IT',
        exp: 'ওজন `0` হলে Deque-এর সামনে ও `1` হলে পেছনে পুশ করে ==0-1 BFS== মাত্র `O(V + E)` সময়ে সবচেয়ে ছোট পথ দেয়!'
      },
      {
        q: 'According to Cayley’s formula, how many distinct labeled spanning trees exist in a complete graph K_4 (4 vertices)?',
        options: ['4', '8', '16', '24'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Cayley’s Formula: `n^(n − 2) = 4^(4 − 2) = 4² =` ==16==।'
      },
      {
        q: 'Finding whether a general undirected graph contains a Hamiltonian Cycle belongs to which complexity class?',
        options: ['P (solvable in O(V + E))', 'Constant time O(1)', 'NP-Complete', 'Undecidable'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Eulerian Cycle `P`-তে হলেও ==Hamiltonian Cycle== (প্রতিটি ভার্টেক্স ঠিক একবার) হলো একটি ক্লাসিক ==NP-Complete== সমস্যা!'
      }
    ],
    written: [
      {
        q: 'Compare BFS and DFS across data structure, time/space complexity, shortest-path guarantee, edge types, and real-world applications. Write clean C/C++ code for Kahn’s Topological Sort algorithm and show how it detects a cycle in a directed graph.',
        marks: '15 Marks • BB AP / BUET CSE',
        diagram: 'fig-it-graph-bfs-dfs',
        framework: '1) Structured BFS vs DFS comparison -> 2) Kahn algorithm logic (in-degree, queue, decrement) -> 3) Clean C/C++ code + cycle condition (order.size() < V).',
        modelAnswer: `1. BFS vs DFS Comparison:
• **Data Structure:** BFS uses **Queue (FIFO)**; DFS uses **Stack (LIFO) / Recursion**.
• **Time & Space:** Both **\`O(V + E)\`** (Adj List) / \`O(V²)\` (Matrix); Space \`O(V)\`.
• **Shortest Path:** BFS guarantees shortest path in **unweighted** graphs; DFS does **NOT**.
• **Directed Edge Types:** BFS has Tree & Cross edges; DFS has Tree, Back, Forward, Cross edges.
• **Applications:** BFS → shortest hops, bipartite check, multi-source spread; DFS → cycle detection, topological sort, SCC, bridges/AP, maze backtracking.

2. Kahn’s Topological Sort with Cycle Detection (C++):
• \`vector<int> kahnTopo(int V, vector<vector<int>>& adj) {\`
• \`  vector<int> indeg(V, 0), order; queue<int> q;\`
• \`  for (int u = 0; u < V; u++) for (int v : adj[u]) indeg[v]++;\`
• \`  for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);\`
• \`  while (!q.empty()) {\`
• \`    int u = q.front(); q.pop(); order.push_back(u);\`
• \`    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);\`
• \`  }\`
• \`  if ((int)order.size() < V) return {};\`  (Empty ⇒ **CYCLE detected!**)
• \`  return order;\`
• \`}\`
**Why cycle detection works:** Every node inside a cycle always has \`indeg >= 1\` from its predecessor in the cycle, so it can **never** enter the queue ⇒ \`order.size() < V\`! Complexity = ==O(V + E)==.`
      },
      {
        q: 'Compare Prim’s and Kruskal’s MST algorithms (approach, data structures, complexity, best graph density). Explain Disjoint Set Union (DSU) with Path Compression and Union by Rank, and state its amortized time complexity.',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) Prim (vertex-centric, heap/matrix) vs Kruskal (edge-centric, sort + DSU) -> 2) DSU C snippet showing both optimizations -> 3) O(m α(n)) note.',
        modelAnswer: `1. Prim vs Kruskal:
• **Strategy:** **Kruskal** sorts all edges ascending & adds safe edges globally (may form a forest before merging); **Prim** grows a single connected tree outward from a start vertex.
• **Data Structures:** Kruskal → Sort + **DSU**; Prim → **Min-Heap (PQ)** or Array (dense).
• **Complexity:** Kruskal = **\`O(E log E)\`** (best for **Sparse**); Prim = **\`O((V+E) log V)\`** heap or **\`O(V²)\`** array (best for **Dense**).
• Both require greedy Cut Property and produce total weight optimal MST with **\`V − 1\`** edges.

2. Disjoint Set Union (DSU) in C/C++:
• \`int find(int x) {\`
• \`  return (parent[x] == x) ? x : (parent[x] = find(parent[x]));\`  (Path Compression!)
• \`}\`
• \`bool unite(int a, int b) {\`
• \`  a = find(a); b = find(b); if (a == b) return false;\`  (Cycle!)
• \`  if (rankArr[a] < rankArr[b]) swap(a, b);\`  (Union by Rank!)
• \`  parent[b] = a; if (rankArr[a] == rankArr[b]) rankArr[a]++;\`
• \`  return true;\`
• \`}\`
**Amortized Complexity:** \`m\` operations on \`n\` elements take ==O(m · α(n))== where \`α(n)\` is the Inverse Ackermann function (\`α(n) ≤ 4\` practically ⇒ near constant!).`
      },
      {
        q: 'Write clean pseudocode/C code for Dijkstra’s algorithm (using Min-Heap) and Bellman-Ford algorithm. Compare when each should be used, and prove briefly why Bellman-Ford detects negative-weight cycles on the V-th pass.',
        marks: '15 Marks • BUET CSE',
        framework: '1) Dijkstra PQ snippet (lazy deletion check `d > dist[u]`) -> 2) Bellman-Ford V-1 passes + V-th check -> 3) Proof by max edges in a simple path (V-1) -> 4) Use-case table.',
        modelAnswer: `1. Dijkstra with Min-Heap (C++ — non-negative weights \`w >= 0\`):
• \`priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;\`
• \`dist.assign(V, INF); dist[src] = 0; pq.push({0, src});\`
• \`while (!pq.empty()) {\`
• \`  auto [d, u] = pq.top(); pq.pop();\`
• \`  if (d > dist[u]) continue;\`  (skip stale entry!)
• \`  for (auto [v, w] : adj[u]) {\`
• \`    if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pq.push({dist[v], v}); }\`
• \`  }\`
• \`}\`   Time = ==O((V + E) log V)==.

2. Bellman-Ford (supports negative weights):
• \`dist.assign(V, INF); dist[src] = 0;\`
• \`for (int i = 1; i <= V - 1; i++)\`
• \`  for (auto [u, v, w] : edges)\`
• \`    if (dist[u] != INF && dist[u] + w < dist[v]) dist[v] = dist[u] + w;\`
• \`for (auto [u, v, w] : edges)\`
• \`  if (dist[u] != INF && dist[u] + w < dist[v]) return NEG_CYCLE;\`
Time = ==O(VE)==.

3. Why V-th Pass Detects Negative Cycle:
Any shortest **simple** path (without repeated vertices) contains at most **\`V − 1\` edges**. By induction, after \`k\` relaxation passes every shortest path of \`≤ k\` edges is finalized. Thus, after \`V − 1\` passes all finite shortest distances MUST have converged. If any edge still relaxes on the **\`V\`-th pass**, a shorter path exists with \`≥ V\` edges — by the **Pigeonhole Principle**, it repeats a vertex and forms a reachable **negative-weight cycle**!`
      },
      {
        q: 'Distinguish between Strongly Connected Components (SCC), Articulation Points, and Bridges. Briefly explain how Tarjan’s single-DFS algorithm finds Bridges in O(V + E) time, and compare Eulerian Circuits vs Hamiltonian Cycles.',
        marks: '10 Marks • PGCB / BTCL / BUET CSE',
        framework: '1) Exact definitions -> 2) Tarjan disc/low rule (bridge vs AP, special root case) -> 3) Eulerian (edges, P) vs Hamiltonian (vertices, NP-Complete).',
        modelAnswer: `1. Structural Definitions:
• **SCC (Directed):** Maximal subset of vertices where every pair \`(u, v)\` has paths \`u →* v\` AND \`v →* u\`.
• **Articulation Point / Cut Vertex (Undirected):** Vertex whose removal (with incident edges) increases the number of connected components.
• **Bridge / Cut Edge (Undirected):** Edge whose removal increases the number of connected components.

2. Tarjan’s Single-DFS Bridge Detection (\`O(V + E)\`):
Maintain discovery time \`disc[u]\` and lowest reachable discovery time \`low[u]\`.
• For each neighbor \`v\` of \`u\` (ignore \`v == parent\`):
  - If \`v\` unvisited: recurse DFS(\`v, u\`), then \`low[u] = min(low[u], low[v])\`. If **\`low[v] > disc[u]\`**, then **\`(u, v)\` is a Bridge!**
  - If \`v\` already visited (Back Edge): \`low[u] = min(low[u], disc[v])\`.
(For **Articulation Point**: non-root \`u\` qualifies if \`low[v] >= disc[u]\`, and root qualifies if DFS children \`>= 2\`.)

3. Eulerian Circuit vs Hamiltonian Cycle:
• **Eulerian Circuit:** Uses every **EDGE** exactly once. Condition (connected undirected): **all vertices have even degree**. Polynomial time ==O(V + E)== (Hierholzer).
• **Hamiltonian Cycle:** Visits every **VERTEX** exactly once. No simple necessary-and-sufficient degree rule. **==NP-Complete==** (optimization version = TSP).`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Greedy, Dynamic Programming, Backtracking & NP-Completeness
  // =========================================================================
  {
    id: 'it-dsa-ch10-greedy-dp-backtracking-np',
    title: 'Chapter 10: Greedy, Dynamic Programming, Backtracking & P vs NP Complexity',
    textbook: 'CLRS (Ch. 15, 16 & 34) • Horowitz-Sahni-Rajasekaran (Ch. 4, 5, 7 & 11) • Kleinberg & Tardos (Ch. 4, 6 & 8) • BB AP / BUET CSE',
    basicsBn: 'কঠিন অপটিমাইজেশন ও ডিসিশন সমস্যা সমাধানের তিনটি মূল স্তম্ভ হলো **Greedy**, **Dynamic Programming (DP)** এবং **Backtracking / Branch-and-Bound**। Greedy প্রতিটি ধাপে স্থানীয়ভাবে সেরা সিদ্ধান্ত নেয় ও কখনো পেছনে ফিরে দেখে না — ফলে অতি দ্রুত কাজ করে (Activity Selection, Fractional Knapsack, Huffman Coding), তবে সব সমস্যায় সঠিক উত্তর দেয় না (যেমন 0/1 Knapsack বা সাধারণ Coin Change!)। অন্যদিকে DP **Optimal Substructure + Overlapping Subproblems** কাজে লাগিয়ে প্রতিটি সাব-সমস্যা একবারই সমাধান ও সংরক্ষণ করে — যেমন 0/1 Knapsack O(nW), LCS O(mn), LIS O(n log n) ও Matrix Chain Multiplication O(n³)। যেখানে বহুপদী (Polynomial) কোনো অ্যালগরিদমই জানা নেই (যেমন N-Queens, Graph Coloring, TSP), সেখানে Pruning সহ Backtracking/B&B চলে — আর তাত্ত্বিক দিক থেকে এই সমস্যাগুলোই আমাদের নিয়ে যায় কম্পিউটার সায়েন্সের সবচেয়ে বিখ্যাত অমীমাংসিত প্রশ্নে: **P vs NP** (Cook-Levin SAT, NP-Complete বনাম NP-Hard)!',
    sections: [
      {
        heading: 'Greedy Strategy: Activity Selection, Fractional Knapsack, Job Sequencing & Counterexample',
        body: 'Greedy অ্যালগরিদম কাজ করে দুটি শর্ত পূরণ হলে: **Greedy Choice Property** (স্থানীয় সেরা পছন্দই বৈশ্বিক সেরা উত্তরের অংশ) এবং **Optimal Substructure**। এটি কখনো আগের সিদ্ধান্ত বাতিল (backtrack) করে না।',
        bullets: [
          'Activity Selection (Interval Scheduling): সর্বোচ্চ সংখ্যক অ-ওভারল্যাপিং কাজ বেছে নিতে কাজগুলোকে অবশ্যই **Earliest Finish Time (সমাপ্তির সময়)**-এর আরোহী ক্রমে সর্ট করতে হবে! (শুরুর সময় বা সবচেয়ে ছোট দৈর্ঘ্য ধরে নিলে **ভুল উত্তর** আসে!)। Time **`O(n log n)`**, Space `O(1)`।',
          'Fractional Knapsack: বস্তু ভেঙে অংশ নেওয়া যায় বলে **`ratio = value / weight`**-এর অবরোহী ক্রমে সাজিয়ে নেওয়া সর্বদা **Optimal**! Time **`O(n log n)`**। (কিন্তু বস্তু ভাঙা না গেলে — অর্থাৎ **0/1 Knapsack**-এ — Greedy সম্পূর্ণ ব্যর্থ হয়; তখন DP লাগে!)।',
          'Job Sequencing with Deadlines: প্রতিটি কাজের সময় ১ একক, একটি ডেডলাইন ও লাভ (profit) আছে। লাভের **অবরোহী ক্রমে** সর্ট করে প্রতিটি কাজকে তার ডেডলাইন `d`-এর মধ্যে **সর্বশেষ খালি স্লটে** বসাও! Time `O(n²)` সাধারণ লুপে, আর **DSU** দিয়ে **`O(n log n)`**!',
          'Optimal Merge Pattern: একাধিক সর্টেড ফাইলকে একবারে ২টি করে জোড়া লাগাতে মোট খরচ সর্বনিম্ন করতে প্রতি ধাপে **সবচেয়ে ছোট ২টি ফাইল** মার্জ করো (Min-Heap, **`O(n log n)`** — গঠনগতভাবে Huffman Coding-এর মতোই!)।',
          'Coin Change — Greedy Counterexample (পরীক্ষার প্রিয়!): ইউএস/বাংলাদেশি স্ট্যান্ডার্ড মুদ্রায় Greedy কাজ করলেও, যদি কয়েন হয় **`{1, 3, 4}`** এবং লক্ষ্য হয় **`6`**: Greedy নেবে `4 + 1 + 1` (**3টি কয়েন**), কিন্তু আসল সেরা উত্তর হলো **`3 + 3` (2টি কয়েন)!**',
          'Matroid / Proof Tip: Greedy সঠিক কি না তা প্রমাণে **Exchange Argument** ব্যবহৃত হয় — দেখানো হয় যে যেকোনো কাল্পনিক সেরা সমাধান থেকে Greedy-র প্রথম পছন্দটি বদলে নিলে মান খারাপ হয় না।'
        ]
      },
      {
        heading: 'Huffman Coding: Optimal Prefix-Free Variable-Length Compression',
        body: 'ফিক্সড-লেন্থ কোডিংয়ে (যেমন ASCII 8-bit) সব অক্ষর সমান বিট নেয়, কিন্তু বাস্তবে ‘e’ বা স্পেস অনেক বেশি আসে আর ‘z’ কম। Huffman Coding বেশি আসা অক্ষরকে ছোট বিট এবং কম আসা অক্ষরকে বড় বিট দিয়ে **লসলেস (lossless) ও সর্বনিম্ন গড় বিট** নিশ্চিত করে।',
        bullets: [
          'Prefix-Free Property (Prefix Code): কোনো অক্ষরের কোডওয়ার্ডই অন্য কোনো অক্ষরের কোডওয়ার্ডের **প্রিফিক্স (শুরু অংশ) নয়**! এর ফলে ডিকোডিংয়ে কোনো সেপারেটর লাগে না এবং বাইনারি গাছের **কেবল পাতা (Leaf)** গুলোতেই অক্ষর থাকে।',
          'Huffman Greedy Algorithm: সব অক্ষর `(freq)` একটি **Min-Heap**-এ রাখো। যতক্ষণ হিপে > 1টি নোড থাকে, সবচেয়ে ছোট ফ্রিকোয়েন্সির ২টি নোড `x, y` পপ করে `z.freq = x.freq + y.freq` প্যারেন্ট তৈরি করে হিপে পুশ করো। বাম শাখায় `0`, ডান শাখায় `1` বসাও।',
          'জটিলতা ও গাছের আকার: `n`টি ভিন্ন অক্ষরের জন্য `n − 1`টি মার্জ ⇒ প্রতিটি অপারেশন `O(log n)` ⇒ মোট সময় **`O(n log n)`**। (অক্ষরগুলো আগে থেকেই সর্টেড থাকলে ২টি Queue দিয়ে **`O(n)`**!)। Huffman গাছ একটি **Full Binary Tree** (মোট `2n − 1`টি নোড)।',
          'মোট বিট ও গড় কোড দৈর্ঘ্য: মোট এনকোডেড বিট **`B = Σ f_i × d_i`** (যা গাছের সকল অভ্যন্তরীণ নোডের মানের যোগফলেরও সমান!)। গড় বিট/অক্ষর **`L_avg = Σ p_i × d_i`** এবং Fixed-length-এ প্রতি অক্ষর `⌈log₂ n⌉` বিট লাগে।',
          'Shannon Entropy নিম্নসীমা: যেকোনো Prefix-free লসলেস কোডের গড় দৈর্ঘ্য কখনো শ্যানন এনট্রপি `H = −Σ p_i log₂ p_i`-এর চেয়ে কম হতে পারে না (`H ≤ L_avg < H + 1`)।',
          'পরীক্ষার গুরুত্বপূর্ণ বৈশিষ্ট্য: সমান ফ্রিকোয়েন্সির টাই ব্রেকিংয়ের কারণে **বিট স্ট্রিংগুলো ভিন্ন হতে পারে**, কিন্তু **মোট এনকোডেড বিট সংখ্যা `B` সর্বদা অনন্য ও সর্বনিম্ন (Optimal)**! (এটি কেবল স্ট্যাটিক ফ্রিকোয়েন্সি জানা থাকলে চলে; ZIP/DEFLATE-এ LZ77 + Huffman ব্যবহৃত হয়।)'
        ]
      },
      {
        heading: 'Dynamic Programming Foundations & Classic Knapsack DP',
        body: 'যে সমস্যায় একই ছোট সাব-সমস্যা বারবার পুনর্গণনা হয় (Overlapping Subproblems) এবং বড় সমস্যার সেরা উত্তর ছোট সাব-সমস্যার সেরা উত্তর দিয়ে গঠিত (Optimal Substructure), সেখানেই DP এক্সপোনেনশিয়াল সময়কে পলিনোমিয়ালে নামিয়ে আনে।',
        diagram: 'fig-it-dp-table',
        bullets: [
          'DP-এর ২টি অপরিহার্য শর্ত: (১) **Optimal Substructure** (সাব-প্রবলেমের অপটিমাল উত্তর → মূল অপটিমাল উত্তর); (২) **Overlapping Subproblems** (একই স্টেট বহুবার আসে — D&C-তে ওভারল্যাপ থাকে না, যেমন Merge Sort!)।',
          'Top-Down (Memoization) বনাম Bottom-Up (Tabulation): **Memoization** রিকার্সিভ + ক্যাশ টেবিল (কেবল প্রয়োজনীয় স্টেট হিসাব করে, কল স্ট্যাক ওভারহেড আছে); **Tabulation** ইটারেটিভ টেবিল পূরণ (কোনো স্ট্যাক ওভারফ্লো ঝুঁকি নেই এবং সহজে স্পেস অপটিমাইজ করা যায়!)।',
          'Fibonacci উদাহরণ: সাধারণ রিকার্সন **`O(2^n)`** (এক্সপোনেনশিয়াল!) → DP মেমো/ট্যাবুলেশন **`O(n)` সময়, `O(n)` স্পেস** → কেবল শেষ ২টি মান রাখলে **`O(n)` সময়, `O(1)` স্পেস**! (Matrix Exponentiation দিয়ে `O(log n)`!)।',
          '0/1 Knapsack (`fig-it-dp-table`): প্রতিটি বস্তু হয় পুরোপুরি নাও (1) নাহয় বাদ দাও (0)। স্টেট: `dp[i][w]` = প্রথম `i`টি বস্তু ও ক্ষমতা `w` দিয়ে সর্বোচ্চ লাভ: `max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])`। Time **`O(nW)`**, Space **`O(nW)`** (1D অপটিমাইজেশনে **`O(W)`**!)।',
          'কেন `O(nW)` হলো **Pseudo-Polynomial**?: ইনপুটের আকার বিটে মাপলে `W` লিখতে মাত্র `b = ⌈log₂ W⌉` বিট লাগে ⇒ `W = 2^b` ⇒ প্রকৃত ইনপুট দৈর্ঘ্যে সময় **`O(n × 2^b)`** (এক্সপোনেনশিয়াল!)। তাই 0/1 Knapsack (ডিসিশন) আসলে **Weakly NP-Complete**!',
          'Space-Optimization Loop Direction ট্রিক (BB AP ফেভারিট!): 1D `dp[W]` অ্যারেতে **0/1 Knapsack**-এ অবশ্যই **পেছন থেকে সামনে** (`w = W` down to `wt`) লুপ চালাতে হয় (যাতে একই বস্তু দুবার না নেওয়া হয়!)। আর **Unbounded Knapsack / Coin Change (min coins)**-এ **সামনে থেকে পেছনে** (`w = wt` up to `W`)!'
        ]
      },
      {
        heading: 'Sequence, String & Interval DP: LCS, LIS, Edit Distance & Matrix Chain Multiplication',
        body: 'স্ট্রিং ম্যাচিং, বায়োইনফরমেটিক্স (`diff` টুল / DNA অ্যালাইনমেন্ট) এবং কম্পাইলার/ডাটাবেস কুয়েরি অপটিমাইজেশনের ভিত্তি হলো 2D Sequence ও Interval Dynamic Programming।',
        bullets: [
          'LCS (Longest Common Subsequence): Subsequence-এ উপাদান **পাশাপাশি থাকা আবশ্যক নয়** (Substring-এ পাশাপাশি থাকতে হয়!)। অক্ষর মিললে `dp[i][j] = 1 + dp[i-1][j-1]`, না মিললে `max(dp[i-1][j], dp[i][j-1])`। Time **`O(mn)`**, Space `O(mn)` (দৈর্ঘ্যের জন্য `O(min(m, n))`)।',
          'LIS (Longest Increasing Subsequence): ক্লাসিক DP-তে **`O(n²)`**। কিন্তু **Patience Sorting (`tails[]` + Binary Search)** কৌশলে মাত্র **`O(n log n)`** সময়ে সঠিক দৈর্ঘ্য পাওয়া যায়! (মনে রাখো: `tails[]` নিজে সর্বদা আসল LIS নাও হতে পারে, কেবল এর দৈর্ঘ্যটি সঠিক!)।',
          'Edit Distance (Levenshtein Distance): স্ট্রিং `A`-কে `B`-তে রূপান্তরের ন্যূনতম **Insert, Delete, Replace** অপারেশন সংখ্যা। মিললে `dp[i-1][j-1]`; না মিললে **`1 + min(ins, del, rep)`**। Time **`O(mn)`**, Space `O(mn)` (বানান সংশোধন ও `git diff`-এ ব্যবহৃত)।',
          'Matrix Chain Multiplication (MCM — Interval DP): `n`টি ম্যাট্রিক্স গুণের ক্রম (parenthesization) নির্ণয় যাতে **মোট স্কেলার গুণ** সর্বনিম্ন হয়! মাত্রা `p[0..n]` হলে `m[i][j] = min (i ≤ k < j) { m[i][k] + m[k+1][j] + p[i-1]·p[k]·p[j] }`। Time **`O(n³)`**, Space **`O(n²)`**!',
          'Catalan Number ও MCM ব্র্যাকেট বিন্যাস: `n`টি ম্যাট্রিক্স গুণ করার মোট সম্ভাব্য ব্র্যাকেট বিন্যাস হলো `(n − 1)`-তম **Catalan Number** `C_(n−1) = [[(2n − 2)!|n!(n − 1)!]]` (যা `Ω(4^n / n^(3/2))` এক্সপোনেনশিয়াল — তাই ব্রুট-ফোর্স অসম্ভব!)।',
          'Floyd-Warshall ও Optimal BST: দুটোই বিখ্যাত DP! **Optimal BST** (নির্দিষ্ট সার্চ ফ্রিকোয়েন্সিতে সর্বনিম্ন গড় সার্চ খরচ) জটিলতা সাধারণ DP-তে `O(n³)` (Knuth optimization-এ `O(n²)`)।'
        ]
      },
      {
        heading: 'Backtracking & Branch-and-Bound: N-Queens, Subset Sum & Graph Coloring',
        body: 'যখন কোনো সমস্যা পলিনোমিয়ালে সমাধান করা যায় না এবং সব বৈধ সমাধান (বা সেরা সমাধান) খুঁজতে হয়, তখন State-Space Tree-তে **Pruning (অকার্যকর শাখা ছেঁটে ফেলা)** সহ সার্চ চালানোই হলো Backtracking ও Branch-and-Bound।',
        bullets: [
          'Backtracking (DFS + Feasibility Pruning): ধাপে ধাপে আংশিক সমাধান তৈরি করে; কোনো শর্ত ভাঙলেই (bounding constraint ব্যর্থ) পুরো সাবট্রি বাদ দিয়ে **আগের ধাপে ফিরে আসে (Undo)**। মূলত **Feasibility / All-Solutions** সমস্যায় ব্যবহৃত (যেমন Sudoku, N-Queens)।',
          'N-Queens Problem: `n × n` চেসবোর্ডে `n`টি রাণী বসাও যাতে কেউ কাউকে আক্রমণ না করে। প্রতিটি কলাম চেক ও কর্ণ চেক: একই **main diagonal** ⇒ `(r - c)` সমান; একই **anti-diagonal** ⇒ `(r + c)` সমান! Worst **`O(n!)`**। বিখ্যাত মান: `n = 2, 3` ⇒ **0 সমাধান**, `n = 4` ⇒ **2 সমাধান**, `n = 8` ⇒ **92 সমাধান**!',
          'Subset Sum ও m-Graph Coloring: **Subset Sum** (একটি সেটের উপ-সেটের যোগফল `S` কি না) — Include/Exclude + বাকি যোগফল প্রুনিং (DP-তে `O(nS)` pseudo-poly)। **m-Graph Coloring** — `m`টি রঙে পাশাপাশি নোড ভিন্ন রঙ (backtracking `O(m^V)`; `m ≥ 3` ডিসিশন ভার্সন **NP-Complete**, `m = 2` হলো Bipartite check **`O(V+E)`**!)।',
          'Branch-and-Bound (B&B — Optimization Pruning): এটি মূলত **Optimization** সমস্যার জন্য (যেমন 0/1 Knapsack ও **TSP**)। প্রতিটি নোডে একটি **Upper Bound** (সর্বোচ্চ সম্ভাব্য লাভ) বা **Lower Bound** (সর্বনিম্ন সম্ভাব্য খরচ) হিসাব করে বর্তমান সেরা উত্তর (`best`)-এর চেয়ে খারাপ হলে সেই শাখা কেটে দেয়!',
          'Backtracking বনাম Branch-and-Bound: Backtracking সাধারণত **DFS** ব্যবহার করে এবং **Constraint Satisfaction** দেখে; B&B ব্যবহার করে **BFS / Best-First (Priority Queue / LC-Search)** এবং **Objective Bound** দেখে সেরা সমাধানের দিকে আগে এগোয়!',
          'Practical Example (0/1 Knapsack B&B): প্রতিটি নোডে **Fractional Knapsack** চালিয়ে Upper Bound হিসাব করা হয় — যদি সেই বাউন্ড বর্তমান প্রাপ্ত 0/1 সেরা লাভের চেয়ে ছোট বা সমান হয়, তবে সাবট্রিটি সাথে সাথে Prune করা হয়!'
        ]
      },
      {
        heading: 'P vs NP, NP-Complete, NP-Hard & BB AP / BUET CSE Written Coding Blueprint',
        body: 'তাত্ত্বিক কম্পিউটার সায়েন্সের সবচেয়ে গুরুত্বপূর্ণ প্রশ্ন হলো: যে সমস্যার **উত্তর দ্রুত যাচাই (Verify)** করা যায়, তা কি **দ্রুত সমাধানও (Solve)** করা যায়? (`P = NP?` — মিলেনিয়াম প্রাইজ সমস্যা, এখন পর্যন্ত `P ≠ NP` বিশ্বাস করা হয় কিন্তু অপ্রমাণিত!)।',
        diagram: 'fig-it-dp-table',
        bullets: [
          'Class **P** (Polynomial Time): যে **Decision** (Yes/No) সমস্যাগুলো Deterministic Turing Machine দিয়ে `O(n^k)` সময়ে **সমাধান** করা যায়। উদাহরণ: Sorting, Binary Search, MST, Dijkstra, 2-SAT, Bipartite Check, Matrix Multiplication।',
          'Class **NP** (Nondeterministic Polynomial Time): যে **Decision** সমস্যাগুলোর একটি প্রদত্ত উত্তর (Certificate/Witness) **`O(n^k)` সময়ে যাচাই (Verify)** করা যায়। (সতর্কতা: **NP মানে "Not Polynomial" নয়!** এবং সর্বদা **`P ⊆ NP`**!)।',
          'Polynomial Reduction (`A ≤_p B`): সমস্যা `A`-কে `O(n^k)` সময়ে সমস্যা `B`-তে রূপান্তর করা গেলে `B` অন্তত `A`-এর মতোই কঠিন। ফলে **`B ∈ P ⇒ A ∈ P`**, এবং **`A` NP-Hard ⇒ `B` NP-Hard**! (সতর্কতা: রিডাকশনের দিক ভুল করো না — **জানা NP-Complete সমস্যা `A` থেকে নতুন সমস্যা `B`-তে রিডিউস করতে হয়!**)',
          'NP-Hard বনাম NP-Complete (`fig-it-dp-table`): **NP-Hard** = `NP`-এর **প্রতিটি** সমস্যা এতে পলি-টাইমে রিডিউস হয় (এটি `NP`-এর ভেতরে নাও থাকতে পারে — যেমন **Halting Problem** হলো Undecidable ও NP-Hard!)। **NP-Complete = `NP ∩ NP-Hard`** (যদি কোনো **একটি** NP-Complete সমস্যা `P`-তে চলে আসে, তবে **`P = NP`** হয়ে যাবে!)।',
          'Cook-Levin Theorem (1971) ও Karp’s Classics: প্রথম প্রমাণিত NP-Complete সমস্যা হলো **Boolean SAT** (Cook-Levin)। এরপর রিডাকশন শৃঙ্খল: `SAT ≤_p 3-SAT ≤_p Clique ≤_p Vertex Cover ≤_p Hamiltonian Cycle ≤_p TSP (Decision)` এবং `Subset Sum, 0/1 Knapsack (Decision), Graph 3-Coloring`! (লক্ষ্য রাখো: **2-SAT ∈ P**, কিন্তু **3-SAT ∈ NPC**!)।',
          'BB AP / Combined Bank IT / BUET CSE Written Coding Blueprint: (১) প্রথমে **Constraints** দেখে জটিলতা লক্ষ্য ঠিক করো (`n ≤ 20` ⇒ Backtracking/Bitmask, `n ≤ 10³` ⇒ `O(n²)` DP, `n ≤ 10⁵` ⇒ `O(n log n)` Greedy/BS/LIS, `n ≤ 10⁶` ⇒ `O(n)`), (২) **Edge Cases** লেখো (`n=0, 1`, নেগেটিভ, ডুপ্লিকেট, ওভারফ্লো), (৩) **Dry Run Table** দেখাও (DP টেবিল / স্ট্যাক ট্রেস), (৪) শেষে **Time & Space Complexity** এক লাইনে বক্স করে দাও!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: Algorithm Design Paradigms Comparison',
        headers: ['Paradigm', 'Subproblems', 'Backtracks?', 'Optimality', 'Typical Time', 'Classic Examples'],
        rows: [
          ['Divide & Conquer', 'Independent (disjoint)', 'No', 'Exact', 'O(n log n)', 'Merge Sort, Quick Sort, Binary Search'],
          ['Greedy', 'Single local choice', 'No', 'Only w/ GCP', 'O(n log n)', 'Activity Sel., Fractional KS, Huffman, MST'],
          ['Dynamic Programming', 'Overlapping + Opt Sub', 'No (table)', 'Always exact', 'O(n²)–O(n³)', '0/1 Knapsack, LCS, MCM, Edit Dist.'],
          ['Backtracking', 'State-space tree (DFS)', 'Yes (undo)', 'All / feasible', 'O(k^n) / O(n!)', 'N-Queens, Sudoku, Subset Sum, Coloring'],
          ['Branch & Bound', 'State-space + Bound', 'Yes (prune)', 'Exact optimal', 'Exp (pruned)', 'TSP, 0/1 Knapsack B&B, Job Assignment'],
          ['Brute Force', 'All candidates', 'Exhaustive', 'Always exact', 'O(2^n) / O(n!)', 'Naive TSP, Naive Subset Sum'],
          ['Randomized', 'Random choices', 'No', 'High prob.', 'Expected poly', 'Randomized Quick Sort, Karger Min-Cut'],
          ['Two Pointers / SW', 'Monotonic window', 'No', 'Exact', 'O(n)', 'Max subarray, Container Most Water']
        ]
      },
      {
        title: 'Table 10.2: Classic Greedy & Dynamic Programming Problems — Time, Space & Strategy',
        headers: ['Problem', 'Paradigm', 'Key Criterion / State', 'Time', 'Space', 'Exam Trap / Note'],
        rows: [
          ['Activity Selection', 'Greedy', 'Earliest finish time', 'O(n log n)', 'O(1)', 'Start time / shortest fails!'],
          ['Fractional Knapsack', 'Greedy', 'Max value/weight ratio', 'O(n log n)', 'O(1)', 'Allows splitting items'],
          ['Job Sequencing', 'Greedy', 'Max profit, latest slot', 'O(n²)/O(n log n)', 'O(n)', 'DSU speeds up slot lookup'],
          ['Huffman Coding', 'Greedy', 'Min-Heap merge 2 smallest', 'O(n log n)', 'O(n)', 'Prefix-free full binary tree'],
          ['Fibonacci (n-th)', 'DP', 'F(n)=F(n−1)+F(n−2)', 'O(n)', 'O(1)', 'Naive recursion is O(2^n)!'],
          ['0/1 Knapsack', 'DP', 'dp[i][w] take or skip', 'O(nW)', 'O(W) opt', 'Pseudo-poly! Backward 1D loop'],
          ['Unbounded Knapsack', 'DP', 'Reuse items freely', 'O(nW)', 'O(W)', 'Forward 1D loop!'],
          ['LCS', 'DP', 'Match +1 diag else max', 'O(mn)', 'O(min(m,n))', 'Not contiguous (vs substring)'],
          ['LIS (Optimal)', 'DP + BS', 'tails[] patience sorting', 'O(n log n)', 'O(n)', 'Standard DP is O(n²)'],
          ['Matrix Chain Mult.', 'Interval DP', 'Split k in [i..j−1]', 'O(n³)', 'O(n²)', 'Catalan count of parenthesizations']
        ]
      },
      {
        title: 'Table 10.3: Computational Complexity Classes (P, NP, NP-Complete, NP-Hard)',
        headers: ['Problem', 'Version', 'Complexity Class', 'Known Best / Key Fact'],
        rows: [
          ['Sorting / MST / Dijkstra', 'Search / Opt', 'P', 'O(n log n) / O((V+E) log V)'],
          ['Eulerian Circuit', 'Decision', 'P', 'All degrees even — O(V + E)'],
          ['2-SAT / 2-Coloring', 'Decision', 'P', 'Linear time O(V + E) (SCC / BFS)'],
          ['Boolean SAT (Cook-Levin)', 'Decision', 'NP-Complete', 'First proven NP-Complete (1971)'],
          ['3-SAT', 'Decision', 'NP-Complete', '3 literals per clause; hub of reductions'],
          ['Clique / Vertex Cover', 'Decision', 'NP-Complete', 'Reduced from 3-SAT (Karp 1972)'],
          ['Hamiltonian Cycle / TSP', 'Decision', 'NP-Complete', 'Optimization TSP is NP-Hard'],
          ['0/1 Knapsack / Subset Sum', 'Decision', 'NP-Complete (Weak)', 'Pseudo-poly DP O(nW) exists!'],
          ['Halting Problem', 'Decision', 'NP-Hard (Undecidable)', 'NOT in NP! No algorithm exists']
        ]
      }
    ],
    formulas: [
      {
        name: 'Huffman Total Encoded Bits',
        eq: 'B = Σ (f_i × d_i) = Σ internal_node_weights',
        note: 'Fixed-length needs N × ⌈log₂ n⌉ bits for N total chars, n alphabet.'
      },
      {
        name: 'Fractional Knapsack Profit-to-Weight Ratio',
        eq: 'r_i = [[v_i|w_i]]',
        note: 'Sort items descending by r_i for globally optimal fractional fill.'
      },
      {
        name: 'Fibonacci DP Recurrence',
        eq: 'F_n = F_(n−1) + F_(n−2),  F_0 = 0, F_1 = 1',
        note: 'Naive recursion O(2^n); DP O(n) time & O(1) space.'
      },
      {
        name: '0/1 Knapsack DP Transition (wt_i ≤ w)',
        eq: 'K(i, w) = max(K(i − 1, w),  v_i + K(i − 1, w − wt_i))',
        note: 'Time O(nW) is pseudo-polynomial; W = 2^b where b is input bits.'
      },
      {
        name: 'LCS Recurrence (Character Match / Mismatch)',
        eq: 'L(i, j) = 1 + L(i − 1, j − 1)  if X_i = Y_j,  else max(L(i−1,j), L(i,j−1))',
        note: 'Time O(mn); reconstruct string by walking backwards from L(m, n).'
      },
      {
        name: 'Edit Distance (Levenshtein) Mismatch Transition',
        eq: 'E(i, j) = 1 + min(E(i, j−1),  E(i−1, j),  E(i−1, j−1))',
        note: 'Represents Insert, Delete, and Replace operations respectively.'
      },
      {
        name: 'Matrix Chain Multiplication Cost Recurrence',
        eq: 'm(i, j) = min(m(i, k) + m(k + 1, j) + p_(i−1) p_k p_j)',
        note: 'Matrix A_i has dimensions p_(i−1) × p_i; solve by chain length 2..n.'
      },
      {
        name: 'Catalan Number (MCM Parenthesizations of n Matrices)',
        eq: 'C_(n − 1) = [[(2n − 2)!|n!(n − 1)!]]',
        note: 'For n = 4 matrices, C_3 = 5 possible parenthesizations.'
      },
      {
        name: '0/1 Knapsack Pseudo-Polynomial Time (Bit Length b)',
        eq: 'T = O(nW) = O(n × 2^b),  b = ⌈log₂ W⌉',
        note: 'Exponential in the number of bits needed to encode capacity W.'
      },
      {
        name: 'NP-Completeness Formal Definition',
        eq: 'L ∈ NPC ⇔ (L ∈ NP) ∧ (∀ A ∈ NP, A ≤_p L)',
        note: 'Also equivalent to: L ∈ NP AND (known NPC problem B ≤_p L).'
      }
    ],
    workedExamples: [
      {
        title: 'Activity Selection, Fractional vs 0/1 Knapsack & Coin Change Greedy Counterexample',
        problem: '(a) Given activities `(start, finish)`: `A(1,4), B(3,5), C(0,6), D(5,7), E(8,9), F(5,9)`, find max non-overlapping activities. (b) For capacity `W = 50` and items `(w=10,v=60), (w=20,v=100), (w=30,v=120)`, compare Fractional Knapsack vs 0/1 Knapsack. (c) Show Greedy failure for coins `{1, 3, 4}`, target `6`.',
        steps: `Part (a) — Activity Selection (Sort by Earliest Finish Time):
Already sorted: \`A(1,4), B(3,5), C(0,6), D(5,7), E(8,9), F(5,9)\`
• Pick **\`A(1,4)\`** (last finish = 4)
• Skip \`B(3,5)\` (\`3 < 4\`), Skip \`C(0,6)\` (\`0 < 4\`)
• Pick **\`D(5,7)\`** (\`5 ≥ 4\`, last finish = 7)
• Pick **\`E(8,9)\`** (\`8 ≥ 7\`, last finish = 9); Skip \`F(5,9)\` (\`5 < 7\`)
Max activities = ==3 ({A, D, E})==

Part (b) — Fractional vs 0/1 Knapsack (\`W = 50\`):
Value/weight ratios: Item1 = \`60/10 = 6\`, Item2 = \`100/20 = 5\`, Item3 = \`120/30 = 4\`
• **Fractional (Greedy):** Take Item1 (\`w=10, v=60\`), Item2 (\`w=20, v=100\`), and \`[[20|30]]\` of Item3 (\`v = [[2|3]] × 120 = 80\`).
  Total = 60 + 100 + 80 = ==240==
• **0/1 Knapsack:** Greedy (Item1 + Item2) gives \`w=30, v=160\` (leaves 20 unused!). **Optimal DP** picks Item2 + Item3: \`w = 20+30 = 50\`, \`v = 100+120 =\` ==220==!

Part (c) — Coin Change Greedy Counterexample (\`{1, 3, 4}\`, Target \`6\`):
• Greedy picks \`4\`, then \`1\`, then \`1\` ⇒ **3 coins (\`4 + 1 + 1\`)**
• Optimal DP picks \`3 + 3\` ⇒ **==2 coins==**!

Answer: (a) ==3 activities {A, D, E}==; (b) Fractional ==240== vs 0/1 Optimal ==220== (Greedy fails at 160!); (c) ==2 coins (3+3)== beats Greedy 3 coins.`,
        shortcut: 'Fractional Knapsack-এ Greedy = **সর্বদা সঠিক**; কিন্তু 0/1 Knapsack ও `{1,3,4}` Coin Change-এ Greedy = **সাব-অপটিমাল** — এই ৩টি উদাহরণই পরীক্ষার ক্লাসিক প্রশ্ন!'
      },
      {
        title: 'Huffman Coding Tree Construction, Codewords & Exact Compression Ratio (CLRS)',
        problem: 'Construct an optimal Huffman code for the 6 characters with frequencies: `A:5, B:9, C:12, D:13, E:16, F:45` (total 100 characters). Calculate total encoded bits, average bits/char, and percentage space saved compared to fixed-length coding.',
        steps: `Given Data:
\`A:5, B:9, C:12, D:13, E:16, F:45\` (\`n = 6\` symbols, \`N = 100\` total chars)

Step 1 (Min-Heap Merging — Always Combine 2 Smallest):
1. Merge \`A(5) + B(9)\` = **\`N₁(14)\`** → Heap: \`{C:12, D:13, N₁:14, E:16, F:45}\`
2. Merge \`C(12) + D(13)\` = **\`N₂(25)\`** → Heap: \`{N₁:14, E:16, N₂:25, F:45}\`
3. Merge \`N₁(14) + E(16)\` = **\`N₃(30)\`** → Heap: \`{N₂:25, N₃:30, F:45}\`
4. Merge \`N₂(25) + N₃(30)\` = **\`N₄(55)\`** → Heap: \`{F:45, N₄:55}\`
5. Merge \`F(45) + N₄(55)\` = **\`Root(100)\`**

Step 2 (Assign 0 = Left / Smaller, 1 = Right / Larger):
• \`F\`: **\`0\`** (1 bit)
• \`C\`: **\`100\`** (3 bits)
• \`D\`: **\`101\`** (3 bits)
• \`A\`: **\`1100\`** (4 bits)
• \`B\`: **\`1101\`** (4 bits)
• \`E\`: **\`111\`** (3 bits)

Step 3 (Total Bits & Verification via Internal Nodes):
B = 45×1 + 12×3 + 13×3 + 5×4 + 9×4 + 16×3
  = 45 + 36 + 39 + 20 + 36 + 48 = ==224 bits==
Cross-check (sum of internal nodes): \`14 + 25 + 30 + 55 + 100 = 224 bits\` ✓
Average code length: L_avg = [[224|100]] = ==2.24 bits/char==

Step 4 (Compression vs Fixed-Length Coding):
Fixed-length needs \`⌈log₂ 6⌉ = 3 bits/char\` ⇒ \`100 × 3 = 300 bits\`
Savings = [[300 − 224|300]] × 100% = [[76|300]] × 100% = ==25.33%==

Answer: Total Huffman bits = ==224 bits== (==2.24 bits/char==), saving ==25.33%== over 3-bit fixed encoding.`,
        shortcut: 'দ্রুত পরীক্ষা চেক: Huffman-এর মোট বিট = **সব ইন্টারনাল মার্জ নোডের যোগফল** (`14+25+30+55+100 = 224`) — পুরো কোডওয়ার্ড না লিখেও ৫ সেকেন্ডে এমসিকিউ মিলিয়ে নেওয়া যায়!'
      },
      {
        title: '0/1 Knapsack Complete Bottom-Up DP Table & Selected Items Backtrack',
        problem: 'Solve the 0/1 Knapsack problem for capacity `W = 5` and 4 items: Item 1 `(wt=2, val=3)`, Item 2 `(wt=3, val=4)`, Item 3 `(wt=4, val=5)`, Item 4 `(wt=5, val=6)`. Build the full DP table `dp[0..4][0..5]` and identify which items are selected.',
        diagram: 'fig-it-dp-table',
        steps: `Given Data:
\`W = 5\`, \`n = 4\`: \`(2,3), (3,4), (4,5), (5,6)\`
Recurrence: \`dp[i][w] = max(dp[i-1][w], val_i + dp[i-1][w - wt_i])\` if \`wt_i <= w\`

Step 1 (Fill DP Table Row by Row — Columns \`w = 0, 1, 2, 3, 4, 5\`):
• \`i = 0\` (no items):           \`[0, 0, 0, 0, 0, 0]\`
• \`i = 1\` (\`wt=2, val=3\`):      \`[0, 0, 3, 3, 3, 3]\`   (matches Fig. IT10.1!)
• \`i = 2\` (\`wt=3, val=4\`):      \`[0, 0, 3, 4, 4, 7]\`   (at \`w=5\`: \`max(3, 4 + dp[1][2]=4+3=7) = 7\`)
• \`i = 3\` (\`wt=4, val=5\`):      \`[0, 0, 3, 4, 5, 7]\`   (at \`w=4\`: \`max(4, 5+0)=5\`; at \`w=5\`: \`max(7, 5+0)=7\`)
• \`i = 4\` (\`wt=5, val=6\`):      \`[0, 0, 3, 4, 5, 7]\`   (at \`w=5\`: \`max(7, 6+0)=7\`)

Maximum Achievable Value = \`dp[4][5]\` = ==7==

Step 2 (Backtrack Selected Items from \`dp[4][5] = 7\`):
• \`dp[4][5] == dp[3][5]\` (\`7 == 7\`) ⇒ Item 4 **NOT taken**
• \`dp[3][5] == dp[2][5]\` (\`7 == 7\`) ⇒ Item 3 **NOT taken**
• \`dp[2][5] != dp[1][5]\` (7 ≠ 3) ⇒ **Item 2 TAKEN** (\`wt=3, val=4\`), remaining \`w = 5 − 3 = 2\`
• \`dp[1][2] != dp[0][2]\` (3 ≠ 0) ⇒ **Item 1 TAKEN** (\`wt=2, val=3\`), remaining \`w = 2 − 2 = 0\`

Answer: Maximum value = ==7== by selecting ==Items {1, 2}== (total weight \`2 + 3 = 5\`, value \`3 + 4 = 7\`).`,
        shortcut: 'ব্যাকট্র্যাকিং রুল এক লাইনে: **`dp[i][w] != dp[i−1][w]` হলেই `i`-তম বস্তু নেওয়া হয়েছে**, তারপর `w -= wt[i]` করো; সমান হলে বাদ দাও!'
      },
      {
        title: 'Longest Common Subsequence (LCS) DP Length & Reconstruction (CLRS Classic)',
        problem: 'Find the length and an actual Longest Common Subsequence (LCS) of strings `X = "ABCBDAB"` (`m = 7`) and `Y = "BDCAB"` (`n = 5`) using Dynamic Programming.',
        steps: `Given Data:
\`X = "ABCBDAB"\` (\`m = 7\`), \`Y = "BDCAB"\` (\`n = 5\`)

Step 1 (Fill DP Table — Columns: \`ε, B, D, C, A, B\`):
• \`i=0 (ε)\`: \`[0, 0, 0, 0, 0, 0]\`
• \`i=1 (A)\`: \`[0, 0, 0, 0, 1, 1]\`  (\`A==A\` at col 4)
• \`i=2 (B)\`: \`[0, 1, 1, 1, 1, 2]\`  (\`B==B\` at cols 1, 5)
• \`i=3 (C)\`: \`[0, 1, 1, 2, 2, 2]\`  (\`C==C\` at col 3)
• \`i=4 (B)\`: \`[0, 1, 1, 2, 2, 3]\`  (\`B==B\` at col 5)
• \`i=5 (D)\`: \`[0, 1, 2, 2, 2, 3]\`  (\`D==D\` at col 2)
• \`i=6 (A)\`: \`[0, 1, 2, 2, 3, 3]\`  (\`A==A\` at col 4)
• \`i=7 (B)\`: \`[0, 1, 2, 2, 3, 4]\`  (\`B==B\` at col 5 → **\`dp[7][5] = 4\`**!)

Step 2 (Backtrack from \`(7, 5)\`):
• \`(7,5)\`: \`X[7]='B' == Y[5]='B'\` ⇒ record **\`'B'\`**, go diagonal \`(6,4)\`
• \`(6,4)\`: \`X[6]='A' == Y[4]='A'\` ⇒ record **\`'A'\`**, go diagonal \`(5,3)\`
• \`(5,3)\`: \`'D' ≠ 'C'\`, \`dp[4][3]=2 == dp[5][2]=2\` ⇒ go UP \`(4,3)\`
• \`(4,3)\`: \`'B' ≠ 'C'\`, \`dp[3][3]=2 > dp[4][2]=1\` ⇒ go UP \`(3,3)\`
• \`(3,3)\`: \`X[3]='C' == Y[3]='C'\` ⇒ record **\`'C'\`**, go diagonal \`(2,2)\`
• \`(2,2)\`: \`'B' ≠ 'D'\`, \`dp[1][2]=0 < dp[2][1]=1\` ⇒ go LEFT \`(2,1)\`
• \`(2,1)\`: \`X[2]='B' == Y[1]='B'\` ⇒ record **\`'B'\`**, go diagonal \`(1,0)\` → STOP!
Reverse recorded chars: **\`"BCAB"\`** (Other valid LCSs of length 4: \`"BDAB"\`, \`"BCBA"\`.)

Answer: LCS length = ==4==, one optimal LCS = =="BCAB"==.`,
        shortcut: 'সতর্কতা: **Longest Common Subsequence** (`"BCAB"`, বিচ্ছিন্ন হতে পারে) আর **Longest Common Substring** (`"AB"`, অবশ্যই টানা হতে হবে, mismatch হলে `dp[i][j] = 0`!) — দুটো গুলিয়ে ফেলবে না!'
      },
      {
        title: 'Matrix Chain Multiplication (MCM) Optimal Parenthesization & Scalar Ops',
        problem: 'Find the minimum number of scalar multiplications and the optimal parenthesization to multiply 4 matrices `A₁(10×30)`, `A₂(30×5)`, `A₃(5×60)`, and `A₄(60×10)` (`p = [10, 30, 5, 60, 10]`).',
        steps: `Given Data:
Dimensions array \`p = [10, 30, 5, 60, 10]\` ⇒ \`n = 4\` matrices.
Base case (length 1): \`m[1][1] = m[2][2] = m[3][3] = m[4][4] = 0\`

Step 1 (Chain Length \`len = 2\`):
• \`m[1][2] = 10 × 30 × 5\` = ==1500==  (\`s[1][2] = 1\`)
• \`m[2][3] = 30 × 5 × 60\` = ==9000==  (\`s[2][3] = 2\`)
• \`m[3][4] = 5 × 60 × 10\` = ==3000==  (\`s[3][4] = 3\`)

Step 2 (Chain Length \`len = 3\`):
• \`m[1][3]\`:
  - \`k = 1\`: \`m[1][1] + m[2][3] + 10×30×60 = 0 + 9000 + 18000 = 27000\`
  - \`k = 2\`: \`m[1][2] + m[3][3] + 10×5×60 = 1500 + 0 + 3000 =\` **==4500==** (\`s[1][3] = 2\`)
• \`m[2][4]\`:
  - \`k = 2\`: \`m[2][2] + m[3][4] + 30×5×10 = 0 + 3000 + 1500 =\` **==4500==** (\`s[2][4] = 2\`)
  - \`k = 3\`: \`m[2][3] + m[4][4] + 30×60×10 = 9000 + 0 + 18000 = 27000\`

Step 3 (Chain Length \`len = 4\` — Final Answer \`m[1][4]\`):
• \`k = 1\`: \`m[1][1] + m[2][4] + 10×30×10 = 0 + 4500 + 3000 = 7500\`
• \`k = 2\`: \`m[1][2] + m[3][4] + 10×5×10 = 1500 + 3000 + 500 =\` **==5000==** (\`s[1][4] = 2\`)
• \`k = 3\`: \`m[1][3] + m[4][4] + 10×60×10 = 4500 + 0 + 6000 = 10500\`

Step 4 (Optimal Parenthesization from \`s[1][4] = 2\`):
Split at \`k = 2\` ⇒ **\`(A₁ A₂)(A₃ A₄)\`**
Verification: \`A₁A₂\` (10×5) costs \`1500\`; \`A₃A₄\` (5×10) costs \`3000\`; final \`(10×5)(5×10)\` costs \`500\` ⇒ Total = ==5000==! (Compare naive left-to-right \`(((A₁A₂)A₃)A₄)\` = \`1500 + 3000 + 6000 = 10500\` — **2.1× slower!**)

Answer: Minimum scalar multiplications = ==5000==, optimal parenthesization = ==(A₁ A₂)(A₃ A₄)==.`,
        shortcut: 'Interval DP-এ **সবসময় `len = 2, 3, ..., n` (ডায়াগোনাল বরাবর)** পূরণ করতে হয় — সাধারণ রো-বাই-রো লুপে `m[k+1][j]` তখনো তৈরি হয়নি!'
      }
    ],
    setterTraps: [
      'Trap 1 — Activity Selection Heuristic Trap: Activity Selection-এ Earliest Start Time বা Shortest Duration ধরে Greedy করলে ভুল উত্তর আসে! একমাত্র Earliest Finish Time সর্বদা অপটিমাল।',
      'Trap 2 — 0/1 vs Fractional Knapsack Confusion: Profit/Weight অনুপাতে সাজিয়ে Greedy চালালে কেবল Fractional Knapsack-এ সঠিক উত্তর আসে; 0/1 Knapsack-এ এটি সম্পূর্ণ ব্যর্থ হতে পারে!',
      'Trap 3 — NP Meaning Trap: NP মানে কখনোই "Non-Polynomial" নয়! এর সঠিক পূর্ণরূপ Nondeterministic Polynomial Time (অর্থাৎ যার সমাধান Polynomial সময়ে যাচাই করা যায়)। তাই P ⊆ NP!',
      'Trap 4 — NP-Hard vs NP-Complete: প্রতিটি NP-Complete সমস্যা NP-Hard, কিন্তু প্রতিটি NP-Hard সমস্যা NP-Complete নয় (যেমন Halting Problem Undecidable ও NP-Hard, কিন্তু এটি NP-তে নেই!)।',
      'Trap 5 — Polynomial Reduction Direction: নতুন সমস্যা B-কে NP-Complete প্রমাণ করতে হলে অবশ্যই পরিচিত NP-Complete সমস্যা A থেকে B-তে রিডিউস করতে হবে (A ≤_p B), উল্টো B ≤_p A দেখালে কিছুই প্রমাণ হয় না!',
      'Trap 6 — 0/1 Knapsack O(nW) is NOT Strongly Polynomial: অনেকেই মনে করে O(nW) মানেই 0/1 Knapsack ক্লাস P-তে আছে! ভুল — W ইনপুট সংখ্যার মান, এর বিট-দৈর্ঘ্য নয়; তাই এটি Pseudo-Polynomial এবং 0/1 Knapsack (Decision) আসলে NP-Complete!'
    ],
    uncommonFramework: `BB AP / Bank IT / BUET CSE — Greedy / DP / Complexity Attack Framework:
1) Test Greedy FIRST with a tiny counterexample (e.g., coins {1,3,4} for target 6, or 0/1 Knapsack W=50). If a counterexample breaks it, switch to DP!
2) Define DP State & Base Case clearly BEFORE writing code: (i) What does dp[i][j] mean in plain English? (ii) Transition formula, (iii) Evaluation order (forward vs backward for 1D Knapsack; diagonal len=2..n for Interval DP).
3) Always Verify Complexity against Constraints: O(n log n) Greedy/LIS; O(nW) pseudo-poly DP; O(mn) string DP; O(n³) MCM; O(n!) Backtracking (small n).
4) NP-Completeness Exam Check: Ask (a) Is it a Decision problem? (b) Can a given witness be verified in poly-time (∈ NP)? (c) Can we reduce a KNOWN NPC problem (3-SAT / Vertex Cover / Clique) TO it?`,
    mcqs: [
      {
        q: 'Which greedy criterion guarantees an optimal solution for the classic Activity Selection problem?',
        options: ['Earliest start time', 'Shortest duration', 'Earliest finish time', 'Latest start time'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সবচেয়ে আগে শেষ হওয়া কাজটি বেছে নিলে বাকি কাজের জন্য সর্বোচ্চ সময় খালি থাকে ⇒ ==Earliest finish time== সর্বদা অপটিমাল!'
      },
      {
        q: 'For which of the following problems does the Greedy algorithm FAIL to guarantee an optimal solution?',
        options: ['Fractional Knapsack', 'Huffman Coding', '0/1 Knapsack', 'Activity Selection'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'বস্তু ভাঙা না যাওয়ায় ==0/1 Knapsack==-এ `value/weight` ভিত্তিক Greedy ব্যর্থ হয়; এর জন্য DP (`O(nW)`) লাগে!'
      },
      {
        q: 'What is the time complexity of building a Huffman Coding tree for n distinct characters using a Binary Min-Heap?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2^n)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`n − 1` বার ২টি `extractMin` ও ১টি `insert` (প্রতিটি `O(log n)`) ⇒ মোট ==O(n log n)==।'
      },
      {
        q: 'Which property ensures that a variable-length Huffman code can be uniquely decoded without any delimiter between codewords?',
        options: ['Fixed-length property', 'Prefix-free property', 'Hash collision property', 'Monotonic property'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'কোনো কোডওয়ার্ড অন্য কোনো কোডওয়ার্ডের শুরু অংশ (prefix) না হওয়ায় (সব অক্ষর পাতায় থাকে) ==Prefix-free property== নিখুঁত ডিকোডিং নিশ্চিত করে!'
      },
      {
        q: 'The two fundamental properties required for a problem to be solved efficiently using Dynamic Programming are:',
        options: ['Greedy Choice & Stability', 'Optimal Substructure & Overlapping Subproblems', 'Disjoint Subproblems & Randomization', 'Prefix Freedom & Monotonicity'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'DP-এর মূল দুই স্তম্ভ হলো ==Optimal Substructure & Overlapping Subproblems== (D&C-তে সাব-সমস্যাগুলো ওভারল্যাপ করে না!)।'
      },
      {
        q: 'Why is the O(nW) DP complexity of the 0/1 Knapsack problem called "pseudo-polynomial"?',
        options: ['It uses random numbers', 'It is polynomial in the numeric value of W, not in the bit-length log₂ W of W', 'It only works for prime weights', 'It fails on odd n'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'ইনপুটে `W` লিখতে `b = ⌈log₂ W⌉` বিট লাগে ⇒ `W = 2^b` ⇒ `O(nW) = O(n × 2^b)`, যা বিট-দৈর্ঘ্যে এক্সপোনেনশিয়াল (==pseudo-polynomial==)!'
      },
      {
        q: 'What is the time complexity of the standard DP algorithm for Longest Common Subsequence (LCS) of strings of lengths m and n?',
        options: ['O(m + n)', 'O(m log n)', 'O(mn)', 'O(m² n)'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'একটি `(m + 1) × (n + 1)` টেবিলের প্রতিটি ঘর `O(1)` সময়ে পূরণ হয় ⇒ ==O(mn)==।'
      },
      {
        q: 'What is the optimal known time complexity to compute the length of the Longest Increasing Subsequence (LIS) of an array of n elements?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(n³)'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'ক্লাসিক DP `O(n²)` হলেও Patience Sorting (`tails[]` + Binary Search) ব্যবহার করে মাত্র ==O(n log n)== সময়ে LIS দৈর্ঘ্য পাওয়া যায়!'
      },
      {
        q: 'What is the time complexity of the Matrix Chain Multiplication DP algorithm for a chain of n matrices?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(n³)'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`O(n²)`টি টেবিল ঘরের প্রতিটিতে সর্বোচ্চ `n`টি স্প্লিট `k` পরীক্ষা করা হয় ⇒ ==O(n³)==।'
      },
      {
        q: 'What does the complexity class NP stand for?',
        options: ['Non-Polynomial', 'Nondeterministic Polynomial time', 'Natural Problem', 'Nearly Polynomial'],
        ans: 1,
        tag: 'PGCB IT',
        examTag: 'PGCB IT',
        exp: 'অতি সাধারণ ভুল ধারণা দূর করো: NP মানে ==Nondeterministic Polynomial time== (যে সমস্যার উত্তর পলি-টাইমে যাচাই করা যায়), "Non-Polynomial" নয়!'
      },
      {
        q: 'Which problem was the VERY FIRST problem proved to be NP-Complete (by the Cook-Levin theorem, 1971)?',
        options: ['Traveling Salesman Problem', 'Boolean Satisfiability (SAT)', 'Halting Problem', 'Matrix Chain Multiplication'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '1971 সালে Cook-Levin উপপাদ্য প্রথম প্রমাণ করে যে ==Boolean Satisfiability (SAT)== হলো একটি NP-Complete সমস্যা!'
      },
      {
        q: 'Which of the following statements accurately describes the relationship between NP-Complete (NPC) and NP-Hard?',
        options: ['NPC and NP-Hard are completely disjoint', 'NPC = NP ∩ NP-Hard (every NPC problem is NP-Hard)', 'Every NP-Hard problem is guaranteed to be in NP', 'P = NP-Hard'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সঠিক ভেন চিত্র (`fig-it-dp-table`): ==NPC = NP ∩ NP-Hard==। প্রতিটি NPC সমস্যাই NP-Hard, কিন্তু Halting Problem-এর মতো কিছু NP-Hard সমস্যা NP-এর বাইরে!'
      },
      {
        q: 'Which of the following problems is famously solvable in polynomial time (Class P), unlike its generalized version?',
        options: ['3-SAT', '2-SAT', '3-Coloring', 'Hamiltonian Cycle'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==2-SAT== (প্রতি ক্লজে ২টি লিটারেল) SCC দিয়ে `O(V + E)` সময়ে সমাধানযোগ্য (`P`-তে), অথচ `3-SAT` হলো NP-Complete!'
      },
      {
        q: 'Which problem is NP-Hard AND undecidable (therefore NOT in NP)?',
        options: ['Clique', 'Vertex Cover', 'Halting Problem', 'Subset Sum'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Halting Problem==-এর কোনো অ্যালগরিদমই নেই (Undecidable), এবং এটি অন্তত NP-এর সব সমস্যার সমান কঠিন ⇒ **NP-Hard কিন্তু NP নয়!**'
      },
      {
        q: 'If you want to optimize 0/1 Knapsack to use a 1D array `dp[0..W]`, which loop direction MUST the inner capacity loop run in?',
        options: ['From w = 0 up to W', 'From w = W down to wt[i]', 'Random order', 'From w = 1 to n'],
        ans: 1,
        tag: 'BCC IT',
        examTag: 'BCC IT',
        exp: 'একই বস্তু একাধিকবার গণনা না করতে 0/1 Knapsack-এ অবশ্যই **পেছন থেকে সামনে** (`w = W` down to `wt[i]`) লুপ চালাতে হয়! (সামনে থেকে গেলে Unbounded Knapsack হয়ে যায়।)'
      },
      {
        q: 'For coin denominations {1, 3, 4} and target amount 6, the Greedy algorithm returns how many coins vs the Optimal DP solution?',
        options: ['Greedy 2, Optimal 2', 'Greedy 3, Optimal 2', 'Greedy 4, Optimal 3', 'Greedy 3, Optimal 1'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Greedy নেয় `4 + 1 + 1` (**3 coins**), আর DP নেয় `3 + 3` (**2 coins**) ⇒ ==Greedy 3, Optimal 2==!'
      },
      {
        q: 'How many distinct valid solutions exist for the classic 4-Queens problem (and the 8-Queens problem)?',
        options: ['1 and 64', '2 and 92', '4 and 92', '2 and 88'],
        ans: 1,
        tag: 'BPDB IT',
        examTag: 'BPDB IT',
        exp: 'N-Queens-এর বিখ্যাত মান: `n=1 → 1`, `n=2,3 → 0`, **`n=4 → 2`**, **`n=8 → 92`** ⇒ ==2 and 92==!'
      },
      {
        q: 'To prove that a new decision problem B ∈ NP is NP-Complete, which polynomial-time reduction must you establish using a known NP-Complete problem A?',
        options: ['B ≤_p A', 'A ≤_p B', 'B ∈ P', 'A ∈ P'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'প্রমাণ করতে হবে যে পরিচিত কঠিন সমস্যা `A` আসলে `B`-এর চেয়ে সহজ বা সমান কঠিন ⇒ ==A ≤_p B== (রিডাকশন `A` থেকে `B`-তে!)।'
      },
      {
        q: 'How many distinct parenthesizations exist for multiplying a chain of 4 matrices (Catalan number C_3)?',
        options: ['4', '5', '6', '14'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`C_3 = [[(2×4 − 2)!|4! × 3!]] = [[6!|24 × 6]] = [[720|144]] =` ==5==!'
      },
      {
        q: 'What is the key operational difference between Backtracking and Branch-and-Bound?',
        options: ['Backtracking only works on graphs', 'Backtracking typically uses DFS for feasibility, while Branch-and-Bound uses Best-First/BFS with cost bounds for optimization', 'Branch-and-Bound never prunes any node', 'Backtracking runs in guaranteed O(n log n)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Backtracking== সাধারণত **DFS** চালিয়ে বৈধ সমাধান (feasibility) খোঁজে; ==Branch-and-Bound== **Best-First/PQ** ও Upper/Lower Bound দিয়ে অপটিমাল সমাধান খোঁজে!'
      }
    ],
    written: [
      {
        q: 'Differentiate between Greedy Strategy and Dynamic Programming with examples. Write clean C/C++ code for 0/1 Knapsack using (a) 2D DP table O(nW) space, and (b) space-optimized 1D array O(W) space, explaining why the inner loop runs backward.',
        marks: '15 Marks • BB AP / BUET CSE',
        diagram: 'fig-it-dp-table',
        framework: '1) Greedy vs DP table (choice, backtrack, optimality, example) -> 2) 2D DP code -> 3) 1D backward loop code + exact reason why forward fails (double counting).',
        modelAnswer: `1. Greedy vs Dynamic Programming:
• **Greedy:** Makes one locally optimal choice per step, never reconsiders subproblems (no table), fast (\`O(n log n)\`), optimal **only** if Greedy Choice Property holds (Fractional Knapsack, Huffman, Activity Selection).
• **DP:** Solves all overlapping subproblems bottom-up/memoized, combines sub-results via Optimal Substructure, always optimal (0/1 Knapsack, LCS, MCM, Coin Change).

2. 0/1 Knapsack — 2D DP (C++):
• \`int knap2D(int W, vector<int>& wt, vector<int>& val, int n) {\`
• \`  vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));\`
• \`  for (int i = 1; i <= n; i++)\`
• \`    for (int w = 0; w <= W; w++) {\`
• \`      dp[i][w] = dp[i - 1][w];\`
• \`      if (wt[i - 1] <= w) dp[i][w] = max(dp[i][w], val[i - 1] + dp[i - 1][w - wt[i - 1]]);\`
• \`    }\`
• \`  return dp[n][W];\`
• \`}\`   Time = ==O(nW)==, Space = ==O(nW)==.

3. Space-Optimized 1D DP (C++):
• \`int knap1D(int W, vector<int>& wt, vector<int>& val, int n) {\`
• \`  vector<int> dp(W + 1, 0);\`
• \`  for (int i = 0; i < n; i++)\`
• \`    for (int w = W; w >= wt[i]; w--)\`  (BACKWARD!)
• \`      dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);\`
• \`  return dp[W];\`
• \`}\`   Time = ==O(nW)==, Space = ==O(W)==.
**Why backward?** At capacity \`w\`, reading \`dp[w - wt[i]]\` must reflect **row \`i − 1\`** (before item \`i\` was considered). Running forward would overwrite \`dp[w - wt[i]]\` during iteration \`i\`, allowing item \`i\` to be picked **multiple times** (Unbounded Knapsack!).`
      },
      {
        q: 'Define P, NP, NP-Complete, and NP-Hard formally with clear examples. Explain polynomial-time reduction (A ≤_p B) and its exact direction when proving a problem NP-Complete, and state the implication if any single NP-Complete problem were solved in polynomial time.',
        marks: '10 Marks • BUET CSE / BB AP',
        framework: '1) Exact definitions + Venn hierarchy -> 2) Reduction definition + transitive rule + direction warning -> 3) Cook-Levin chain + P = NP implication.',
        modelAnswer: `1. Formal Complexity Class Definitions (Decision Problems):
• **P:** Solvable by a deterministic Turing machine in polynomial time \`O(n^k)\`. Examples: Sorting, MST, Dijkstra, 2-SAT, Bipartite Check.
• **NP:** A candidate solution (certificate/witness) can be **verified** in polynomial time \`O(n^k)\`. Always **\`P ⊆ NP\`** (note: NP = *Nondeterministic Polynomial*, NOT "Non-Polynomial"). Examples: SAT, Sudoku, Clique, Graph 3-Coloring.
• **NP-Hard:** A problem \`L\` such that **every** problem \`A ∈ NP\` reduces to \`L\` in polynomial time (\`A ≤_p L\`). Need NOT belong to NP (e.g., **Halting Problem** is undecidable & NP-Hard; optimization TSP is NP-Hard).
• **NP-Complete (NPC):** \`L ∈ NP\` **AND** \`L ∈ NP-Hard\` (**\`NPC = NP ∩ NP-Hard\`**). Examples: SAT (Cook-Levin, 1971), 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, Subset Sum, 0/1 Knapsack (Decision).

2. Polynomial-Time Reduction (\`A ≤_p B\`):
Exists a poly-time computable function \`f\` such that \`x ∈ A ⇔ f(x) ∈ B\`.
• If \`B ∈ P\`, then \`A ∈ P\`. Contrapositively, if \`A\` is hard, \`B\` is **at least as hard**.
• **To prove \`B ∈ NPC\`:** (i) Show \`B ∈ NP\` (poly-time verifier); (ii) Reduce a **known** NPC problem \`A\` **TO** \`B\` (**\`A ≤_p B\`**, NOT \`B ≤_p A\`!).

3. Consequence if any \`L ∈ NPC\` is in \`P\`:
Since every \`A ∈ NP\` satisfies \`A ≤_p L\`, solving \`L\` in poly-time would solve **every** problem in NP in poly-time ⇒ **\`==P = NP==\`** (revolutionizing cryptography, optimization, and mathematics!).`
      },
      {
        q: 'Write Backtracking code/pseudocode for the N-Queens problem and explain the O(1) diagonal conflict-checking arrays. Compare Backtracking with Branch-and-Bound using the 0/1 Knapsack problem.',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) N-Queens row-by-row backtracking with col[], diag1[r-c+n], diag2[r+c] -> 2) Backtracking vs B&B (search order, bound function, Knapsack fractional UB pruning).',
        modelAnswer: `1. N-Queens Backtracking with O(1) Conflict Arrays (C++):
• Notice: on an \`n × n\` board, cells on the same **main diagonal** share \`(r - c)\` (shifted by \`+ n - 1\` for non-negative index), and cells on the same **anti-diagonal** share \`(r + c)\`.
• \`void solve(int r, int n) {\`
• \`  if (r == n) { count++; return; }\`
• \`  for (int c = 0; c < n; c++) {\`
• \`    if (col[c] || d1[r - c + n - 1] || d2[r + c]) continue;\`  (O(1) prune!)
• \`    col[c] = d1[r - c + n - 1] = d2[r + c] = 1;\`
• \`    solve(r + 1, n);\`
• \`    col[c] = d1[r - c + n - 1] = d2[r + c] = 0;\`  (backtrack / undo!)
• \`  }\`
• \`}\`
Worst-case complexity: **\`O(n!)\`** (4-Queens = 2 solutions, 8-Queens = 92 solutions).

2. Backtracking vs Branch-and-Bound (0/1 Knapsack):
• **Backtracking:** Uses **DFS**; prunes infeasible branches (\`currentWeight > W\`) or branches violating constraints. Primarily for **feasibility / all solutions**.
• **Branch-and-Bound:** Uses **BFS / Best-First (Priority Queue)**; computes an optimistic **Upper Bound** using **Fractional Knapsack** on remaining items. If \`upperBound <= bestProfitFound\`, the entire subtree is pruned immediately! Primarily for **optimal value**.`
      },
      {
        q: 'Present a complete exam-hall written coding & output-trace blueprint for BB Assistant Programmer, Combined Bank Officer (IT), and BUET CSE Govt IT exams. Include (a) input-constraint to complexity mapping, (b) top 6 classic coding patterns to master, (c) edge-case checklist, and (d) how to earn maximum partial credit on unseen problems.',
        marks: '15 Marks • BB AP / Bank IT / BUET CSE Strategy',
        framework: '1) Constraint → target Big-O table -> 2) High-yield coding archetypes (pointers, DS, graphs, DP) -> 3) Bug-prevention edge cases -> 4) 5-part structured written answer presentation.',
        modelAnswer: `1. Constraint-to-Complexity Radar (for ~10^8 ops/sec):
• \`n ≤ 20\` ⇒ \`O(2^n)\` / \`O(n!)\` Backtracking or Bitmask DP
• \`n ≤ 400\` ⇒ \`O(n³)\` Floyd-Warshall / Matrix Chain Multiplication
• \`n ≤ 5,000\` ⇒ \`O(n²)\` DP (LCS / Edit Dist / 0/1 Knapsack) or nested loops
• \`n ≤ 200,000\` ⇒ \`O(n log n)\` Sorting, Binary Search, Heap, Dijkstra, Kruskal, LIS
• \`n ≤ 10^6+\` ⇒ \`O(n)\` Two Pointers, Sliding Window, Prefix Sum, Hashing, BFS/DFS

2. Top 6 Must-Master Written Coding Archetypes:
• **Arrays & Strings:** Binary Search (lower/upper bound, on answer), Two Pointers, Kadane’s Max Subarray, Anagram/Frequency Hash.
• **Sorting & Selection:** Merge Sort (+ Inversion Count), Quick Sort partition, Counting/Radix trace.
• **Linear & Tree DS:** Reverse Linked List, Cycle Detection (Floyd slow/fast), Balanced Parentheses (Stack), BST/AVL/Heap ops & traversals.
• **Graphs:** BFS shortest hops, DFS cycle/topo (Kahn), Dijkstra, Kruskal + DSU.
• **Greedy & DP:** Activity Selection, Huffman trace, 0/1 Knapsack, LCS, LIS (\`O(n log n)\`).
• **C/Java/Python Output Traces:** Pointer arithmetic, \`static\`/\`final\`/mutable default args, recursion call tree, OOP polymorphism/virtual dispatch.

3. Pre-Submit Edge-Case Checklist:
• Empty/single input (\`n = 0, 1\`), negative numbers, duplicates, integer overflow (\`mid = lo + (hi - lo)/2\`, use \`long long\`), disconnected graph, base case termination!

4. Maximizing Marks on Unseen Written Questions:
Always write in 5 clean blocks: **(i) Core Idea / Observation** → **(ii) Clean Pseudocode / C Code** → **(iii) Small Dry-Run / DP Table Trace** → **(iv) Time & Space Complexity** → **(v) 1-line Edge Case Note**!`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
