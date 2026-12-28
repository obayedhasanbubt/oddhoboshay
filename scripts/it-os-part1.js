// IT & CSE Book 4 of 4 (FINAL IT Book): Operating Systems, Computer Architecture, Software Engineering & Web Tech
// Part 1 (Chapters 1–4 | BB Assistant Programmer, Combined Bank Officer IT, BUET CSE Govt IT, BIBM)
// Reference: Silberschatz, Galvin & Gagne (Operating System Concepts), Tanenbaum (Modern Operating Systems), Stallings (OS: Internals & Design Principles)

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: OS Architecture, Dual Mode, Processes, fork(), IPC & Threads
  // =========================================================================
  {
    id: 'it-os-ch1-os-processes-threads',
    title: 'Chapter 1: OS Architecture, System Calls, Processes, fork(), IPC & Multithreading',
    textbook: 'Silberschatz, Galvin & Gagne • Tanenbaum • Stallings • BB AP, Combined Bank IT, BIBM & BUET CSE Govt IT',
    basicsBn: 'বাংলাদেশ ব্যাংক Assistant Programmer (AP), Combined Bank Officer (IT), BIBM এবং BUET CSE সরকারি IT পরীক্ষায় Operating System-এর ভিত্তি শুরু হয় OS-এর ধরন (Batch, Multiprogramming, Time-Sharing, RTOS, Microkernel বনাম Monolithic), Dual-Mode Operation ও System Call, প্রসেসের 5-State ও 7-State মডেল, PCB ও Context Switch Overhead, এবং অত্যন্ত জনপ্রিয় fork() প্রসেস-গণনা (2ⁿ), Zombie ও Orphan প্রসেস, IPC (Shared Memory বনাম Message Passing) এবং User/Kernel Threads (1:1, M:1, M:N) দিয়ে। লিখিত ও MCQ উভয় অংশেই fork() ট্রি ট্রেসিং, Thread-এর shared বনাম private মেমোরি এবং Context Switch Efficiency নিয়মিত আসে। এই অধ্যায়ে ৬টি গভীর সেকশন, ৩টি রেফারেন্স টেবিল, ১০টি সূত্র, ৫টি সমাধানকৃত উদাহরণ, ৬টি পরীক্ষকের ফাঁদ, ২০টি যাচাইকৃত MCQ এবং ৪টি লিখিত প্রশ্ন সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Operating System Types & Kernel Architectures (Monolithic vs Microkernel)',
        body: 'Operating System (OS) হলো হার্ডওয়্যার ও ব্যবহারকারী অ্যাপ্লিকেশনের মধ্যবর্তী রিসোর্স ম্যানেজার ও কন্ট্রোল প্রোগ্রাম। কাজের ধরন অনুযায়ী OS-এর বিবর্তন এবং কার্নেলের ভেতর সার্ভিসগুলো কীভাবে সাজানো থাকে তা পরীক্ষায় নিয়মিত পার্থক্য প্রশ্ন হিসেবে আসে।',
        bullets: [
          'Batch OS (লিগ্যাসি): একই ধরনের কাজ (Job) একত্র করে ব্যাচে চালানো হয়; CPU ও ইউজারের সরাসরি ইন্টারঅ্যাকশন নেই। I/O চলাকালীন CPU অলস থাকে (কম Utilization)।',
          'Multiprogramming OS: মেমোরিতে একসাথে একাধিক প্রসেস রাখা হয়। একটি প্রসেস I/O অপেক্ষায় গেলে OS সাথে সাথে CPU অন্য Ready প্রসেসকে দেয় — মূল লক্ষ্য **CPU Utilization সর্বোচ্চ করা**।',
          'Time-Sharing (Multitasking) OS: Multiprogramming-এর আধুনিক রূপ; প্রতিটি প্রসেসকে খুব ছোট **Time Quantum (ms)** দিয়ে দ্রুত সুইচ করা হয়। মূল লক্ষ্য **Response Time কমানো** এবং ইন্টারঅ্যাক্টিভ অভিজ্ঞতা দেওয়া।',
          'Real-Time OS (Hard vs Soft RTOS): **Hard RTOS** (এয়ারক্রাফট/পেসমেকার/ABS ব্রেক)-এ ডেডলাইন মিস করা মানে সিস্টেমের সম্পূর্ণ ব্যর্থতা (fatal)। **Soft RTOS** (ভিডিও স্ট্রিমিং/VoIP)-এ মাঝেমধ্যে ডেডলাইন মিস হলে মান কমে, কিন্তু সিস্টেম ভেঙে পড়ে না।',
          'Monolithic Kernel vs Microkernel: **Monolithic** (Linux, ঐতিহ্যবাহী Unix)-এ File System, Device Driver, Scheduling সবই Kernel Space-এ থাকে — **দ্রুতগতির**, কিন্তু একটি ড্রাইভার ক্র্যাশ করলে পুরো OS ক্র্যাশ হতে পারে। **Microkernel** (Mach, QNX, Minix)-এ কার্নেলে কেবল ন্যূনতম IPC, Scheduling ও বেসিক মেমোরি থাকে; বাকি সার্ভিস User Space-এ চলে — **অধিক নিরাপদ ও মডুলার**, কিন্তু বারবার IPC ও Context Switch-এর কারণে অপেক্ষাকৃত ধীর।',
          'Hybrid & Layered Kernel: **Windows NT** ও **macOS (XNU)** হলো Hybrid — Microkernel-এর মডুলার ডিজাইনের সাথে পারফরম্যান্সের জন্য কিছু সার্ভিস Kernel Space-এ রাখে। **Distributed OS** একাধিক ফিজিক্যাল মেশিনকে ইউজারের কাছে একক সিস্টেম (Single System Image) হিসেবে দেখায়।'
        ]
      },
      {
        heading: 'Dual-Mode Operation, Hardware Protection, Interrupts & System Calls',
        body: 'কোনো ভুল বা ক্ষতিকর ইউজার প্রোগ্রাম যেন সরাসরি হার্ডওয়্যার বা OS-এর মেমোরি নষ্ট করতে না পারে, সেজন্য CPU হার্ডওয়্যার লেভেলে অন্তত দুটি মোড সমর্থন করে এবং প্রতিটি প্রিভিলেজড কাজের জন্য OS-এর কাছে **System Call** করতে হয়।',
        bullets: [
          'Dual-Mode & Mode Bit: CPU-তে একটি হার্ডওয়্যার **Mode Bit** থাকে — `0 = Kernel Mode (Supervisor/Privileged)` এবং `1 = User Mode`। বুট করার সময় OS Kernel Mode-এ শুরু হয়; ইউজার প্রোগ্রাম চালানোর আগে বিট `1` করে দেয়।',
          'Privileged Instructions: I/O কন্ট্রোল, Interrupt enable/disable, Timer সেট করা, Page Table পরিবর্তন এবং `HALT` — এসব নির্দেশ কেবল **Kernel Mode (`bit = 0`)**-এ চলে। User Mode-এ চালালে হার্ডওয়্যার **Trap (Exception)** জেনারেট করে OS-কে জানায়।',
          'Interrupt vs Trap vs System Call: **Interrupt** হলো হার্ডওয়্যার-উৎপন্ন *Asynchronous* সিগন্যাল (কীবোর্ড/ডিস্ক/টাইমার)। **Trap/Exception** হলো সফটওয়্যার-উৎপন্ন *Synchronous* ইভেন্ট (divide-by-zero, page fault)। **System Call** হলো ইউজার প্রোগ্রামের স্বেচ্ছায় Kernel সার্ভিস চাওয়ার নিরাপদ দরজা (`syscall` / `int 0x80`)।',
          'System Call Categories (৫টি): (1) **Process Control** (`fork`, `exec`, `wait`, `exit`), (2) **File Management** (`open`, `read`, `write`, `close`), (3) **Device Management** (`ioctl`), (4) **Information Maintenance** (`getpid`, `time`), (5) **Communication** (`pipe`, `shmget`, `socket`)।',
          'API বনাম System Call: প্রোগ্রামার সাধারণত উচ্চস্তরের **API** (যেমন POSIX `printf()`, Win32 `CreateProcess()`) কল করে; ভেতরে C লাইব্রেরি (glibc) সেটিকে লো-লেভেল System Call-এ (`write()`) অনুবাদ করে।',
          'Timer Interrupt & Protection: কোনো প্রোগ্রাম যেন অনন্ত লুপ (`while(1)`) চালিয়ে CPU আটকে রাখতে না পারে, সেজন্য OS প্রতি নির্দিষ্ট সময় পরপর হার্ডওয়্যার **Timer Interrupt** ব্যবহার করে নিয়ন্ত্রণ ফিরে পায়।'
        ]
      },
      {
        heading: 'Process Concepts, Memory Layout, 5-State & 7-State Models',
        body: 'ডিস্কে থাকা একটি নিষ্ক্রিয় ফাইল হলো **Program (Passive entity)**; সেটি মেমোরিতে লোড হয়ে চলতে শুরু করলে তাকে **Process (Active entity)** বলে। জীবনচক্রে একটি প্রসেস বিভিন্ন স্টেটের মধ্য দিয়ে যায়।',
        diagram: 'fig-os-process-states',
        bullets: [
          'Process Memory Layout (৪টি সেকশন): (1) **Text (Code)** — নির্বাহযোগ্য নির্দেশ (read-only), (2) **Data** — global ও static ভেরিয়েবল (Initialized Data + Uninitialized BSS), (3) **Heap** — ডায়নামিক মেমোরি (`malloc`/`new`, নিচ থেকে **উপরের দিকে** বাড়ে), (4) **Stack** — ফাংশন প্যারামিটার, রিটার্ন অ্যাড্রেস ও লোকাল ভেরিয়েবল (উপর থেকে **নিচের দিকে** বাড়ে)।',
          '5-State Process Model: **New** (সৃষ্টি হচ্ছে) → **Ready** (CPU-এর অপেক্ষায় RAM-এ) ⇄ **Running** (CPU-তে চলছে) → **Terminated** (সম্পন্ন)। I/O বা ইভেন্ট দরকার হলে Running → **Waiting (Blocked)**, এবং I/O শেষ হলে সরাসরি Running নয়, বরং **Ready**-তে ফিরে যায়!',
          'গুরুত্বপূর্ণ অসঙ্গতি (অবৈধ ট্রানজিশন): একটি প্রসেস **Waiting থেকে সরাসরি Running**-এ বা **New থেকে সরাসরি Running**-এ যেতে পারে না — সর্বদা Ready কিউ হয়ে যেতে হয়।',
          '7-State Model (Medium-Term Scheduler / Swapping): মেমোরি পূর্ণ হলে OS কিছু প্রসেসকে RAM থেকে ডিস্কে (Swap Space) পাঠায় — একে **Suspend Ready** ও **Suspend Blocked** বলে। Waiting প্রসেসকে ডিস্কে পাঠালে Suspend Blocked; I/O শেষ হলে সেটি ডিস্কে থেকেই **Suspend Ready**-তে আসে।',
          'Degree of Multiprogramming: একসাথে মেমোরিতে (RAM-এ) থাকা মোট প্রসেসের সংখ্যা। এটি নিয়ন্ত্রণ করে **Long-Term Scheduler (Job Scheduler)**; আর Swap-in/Swap-out করে নিয়ন্ত্রণ করে **Medium-Term Scheduler**।',
          'Process Creation Tree: ইউনিক্স/লিনাক্সে **init / systemd (PID 1)** হলো সকল ইউজার প্রসেসের আদি পিতা (root ancestor)। প্রতিটি প্রসেসের অনন্য **PID** এবং প্যারেন্ট প্রসেসের **PPID** থাকে।'
        ]
      },
      {
        heading: 'PCB, Context Switching Overhead & fork() / exec() / wait()',
        body: 'একটি প্রসেস থামিয়ে অন্য প্রসেস চালানোর সময় OS-কে পুরো অবস্থা সংরক্ষণ ও পুনরুদ্ধার করতে হয়। Unix-এ `fork()` সিস্টেম কল দিয়ে নতুন প্রসেস তৈরি হয় — যা সরকারি IT পরীক্ষায় সবচেয়ে প্রিয় ট্রেসিং প্রশ্ন!',
        bullets: [
          'Process Control Block (PCB / `task_struct`): প্রতিটি প্রসেসের "পরিচয়পত্র"। এতে থাকে: Process State, **Program Counter (PC)**, CPU Registers, **PID/PPID**, Scheduling Info (priority, queue pointers), Memory Info (Page Table base/limit), Accounting Info ও Open File List।',
          'Context Switch Overhead: Running প্রসেস `P₀`-এর রেজিস্টার/PC তার PCB-তে সেভ করে `P₁`-এর PCB থেকে লোড করা। Context switch-এর সময় CPU **কোনো উপকারী কাজ করে না (pure overhead)**! অতিরিক্ত TLB ফ্লাশ ও ক্যাশ মিস আরও বিলম্ব বাড়ায়।',
          '`fork()` System Call ও Copy-on-Write (COW): `fork()` প্যারেন্টের একটি প্রায় হুবহু ক্লোন চাইল্ড তৈরি করে। এটি **১ বার কল হয়, কিন্তু ২ বার রিটার্ন করে!** প্যারেন্ট পায় **চাইল্ডের PID (> 0)**, চাইল্ড পায় **`0`**, আর ব্যর্থ হলে প্যারেন্ট পায় **`−1`**। আধুনিক Linux **Copy-on-Write (COW)** ব্যবহার করে পেজ শেয়ার করে যতক্ষণ না কেউ লেখে।',
          '`n`টি ধারাবাহিক `fork()`: কোনো শর্ত ছাড়া পরপর `n` বার `fork()` কল করলে (যেমন লুপে `n` বার) মোট প্রসেস হয় **`2ⁿ`** টি এবং নতুন চাইল্ড প্রসেস হয় **`2ⁿ − 1`** টি! (কারণ প্যারেন্ট ও চাইল্ড উভয়ই পরবর্তী `fork()` চালায়)।',
          '`exec()` ও `wait()`: `exec()` (যেমন `execvp`) বর্তমান প্রসেসের অ্যাড্রেস স্পেস **নতুন প্রোগ্রাম দিয়ে সম্পূর্ণ প্রতিস্থাপন করে** (PID একই থাকে; সফল হলে আর রিটার্ন করে না!)। `wait()` প্যারেন্টকে থামিয়ে রাখে যতক্ষণ না চাইল্ড শেষ হয় এবং চাইল্ডের exit status সংগ্রহ করে।',
          'Zombie বনাম Orphan Process: চাইল্ড শেষ হয়ে গেছে কিন্তু প্যারেন্ট এখনো `wait()` কল করে তার exit status পড়েনি → **Zombie (`defunct`) প্রসেস** (PCB এন্ট্রি মেমোরিতে থেকে যায়!)। বিপরীতে, চাইল্ড চলাকালীনই প্যারেন্ট শেষ হয়ে গেলে চাইল্ডটি হয় **Orphan প্রসেস** — তখন **`init` / `systemd` (PID 1)** তাকে দত্তক (adopt) নেয় ও `wait()` করে পরিষ্কার করে!'
        ]
      },
      {
        heading: 'Inter-Process Communication (IPC): Shared Memory vs Message Passing',
        body: 'Independent প্রসেস অন্যের ডেটা প্রভাবিত করে না, কিন্তু **Cooperating** প্রসেসকে তথ্য আদান-প্রদান ও কাজের সমন্বয় করতে হয় **IPC**-এর মাধ্যমে।',
        bullets: [
          'Shared Memory (SM) মডেল: দুই বা ততোধিক প্রসেস একটি সাধারণ মেমোরি অঞ্চল শেয়ার করে (`shmget`/`mmap`)। কেবল সেটআপের সময় System Call লাগে; এরপর সাধারণ মেমোরি read/write হওয়ায় **অত্যন্ত দ্রুতগতির**।',
          'Shared Memory-এর সীমাবদ্ধতা: OS স্বয়ংক্রিয় সিঙ্ক্রোনাইজেশন দেয় না — প্রোগ্রামারকে নিজে **Mutex/Semaphore** দিয়ে Race Condition ঠেকাতে হয়। ডিস্ট্রিবিউটেড সিস্টেমে (ভিন্ন কম্পিউটারে) সরাসরি কাজ করে না।',
          'Message Passing (MP) মডেল: প্রসেসগুলো `send(message)` ও `receive(message)` অপারেশনের মাধ্যমে Kernel-এর মধ্য দিয়ে কথা বলে। এটি **ডিস্ট্রিবিউটেড নেটওয়ার্কের জন্য আদর্শ** এবং ছোট ডেটার জন্য নিরাপদ ও সহজ।',
          'MP-এর সীমাবদ্ধতা: প্রতিটি মেসেজে **System Call ও Kernel Copy overhead** থাকে, তাই বড় ডেটার জন্য Shared Memory-এর চেয়ে ধীর।',
          'Pipes (Anonymous vs Named FIFO): Unix **Anonymous Pipe (`|`)** একমুখী (unidirectional) ও কেবল **সম্পর্কিত (parent-child)** প্রসেসের মধ্যে কাজ করে। **Named Pipe (FIFO)** ফাইল সিস্টেমে নাম রাখে, তাই সম্পর্কহীন প্রসেসও যোগাযোগ করতে পারে।',
          'Synchronous (Blocking) vs Asynchronous (Non-blocking) IPC: **Zero-capacity** বাফারে (Rendezvous) প্রেরক ও প্রাপক উভয়ই ব্লক হয়। **Bounded-capacity** বাফারে বাফার পূর্ণ থাকলে প্রেরক ব্লক হয়; খালি থাকলে প্রাপক ব্লক হয়।'
        ]
      },
      {
        heading: 'Threads vs Processes & Multithreading Models (1:1, M:1, M:N)',
        body: 'আধুনিক OS-এ রিসোর্স মালিকানার একক হলো **Process**, আর CPU নির্বাহের (scheduling) ক্ষুদ্রতম একক হলো **Thread (Lightweight Process — LWP)**।',
        bullets: [
          'Shared বনাম Private (সর্বোচ্চ পরীক্ষিত প্রশ্ন!): একই প্রসেসের সব Thread **শেয়ার করে**: Code (Text), Data (Global/Static), **Heap**, এবং Open Files/Signals। প্রতিটি Thread-এর **নিজস্ব (Private)** থাকে: Thread ID, **Program Counter (PC)**, **CPU Registers**, এবং **Stack**!',
          'Multithreading-এর ৪টি সুবিধা: (1) **Responsiveness** (UI থ্রেড সচল থাকে), (2) **Resource Sharing** (সহজে shared memory), (3) **Economy** (প্রসেস তৈরির চেয়ে অনেক দ্রুত ও কম মেমোরি), (4) **Scalability** (মাল্টিকোর CPU-তে প্রকৃত Parallelism)।',
          'User-Level Threads (ULT) বনাম Kernel-Level Threads (KLT): **ULT** ইউজার লাইব্রেরিতে পরিচালিত — সুইচ অত্যন্ত দ্রুত (কোনো System Call নয়), কিন্তু একটি থ্রেড ব্লকিং I/O কল করলে **পুরো প্রসেস ব্লক** হয় এবং মাল্টিকোরে parallelism মেলে না। **KLT** OS কার্নেল নিজে শিডিউল করে — একটি ব্লক হলে অন্যটি চলে ও মাল্টিকোর ব্যবহার হয়, কিন্তু Context Switch অপেক্ষাকৃত ধীর।',
          'Many-to-One (`M:1`): অনেক ULT একটি KLT-তে ম্যাপ হয় (Green Threads)। একটি ব্লক করলে সব ব্লক! মাল্টিকোর স্কেলিং নেই।',
          'One-to-One (`1:1`): প্রতিটি ULT-এর জন্য একটি আলাদা KLT (Linux `pthread`, Windows)। প্রকৃত Concurrency ও মাল্টিকোর স্কেলিং দেয়, তবে অতিরিক্ত থ্রেড তৈরিতে কার্নেল ওভারহেড বাড়ে — **বর্তমানে সবচেয়ে প্রচলিত মডেল!**',
          'Many-to-Many (`M:N`) & Two-Level Model: `M` টি ULT কে `N` টি KLT (`N ≤ M`)-এ ম্যাপ করা হয়। উচ্চ কনকারেন্সি ও কম ওভারহেড — কিন্তু বাস্তবায়ন জটিল (Solaris পুরনো সংস্করণ, Go runtime-এর goroutines কনসেপচুয়ালি M:N)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: Comparison of Operating System Types & Kernel Architectures',
        headers: ['OS / Architecture', 'Primary Goal', 'CPU Switching', 'Failure / Security', 'Key Strength', 'Classic Example'],
        rows: [
          ['Batch OS', 'Job grouping', 'None (sequential)', 'Low isolation', 'Minimal operator effort', 'IBM OS/360'],
          ['Multiprogramming', 'Max CPU utilization', 'On I/O or exit', 'Memory protected', 'Hides I/O latency', 'Early Mainframe OS'],
          ['Time-Sharing', 'Min response time', 'Timer quantum (ms)', 'User-level isolation', 'Interactive multi-user', 'UNIX, Linux, Windows'],
          ['Hard RTOS', 'Strict deadline', 'Preemptive priority', 'Miss = system failure', 'Deterministic latency', 'VxWorks, QNX (avionics)'],
          ['Soft RTOS', 'Best-effort deadline', 'Priority scheduling', 'Miss = quality drop', 'Multimedia friendly', 'Streaming / VoIP stacks'],
          ['Monolithic Kernel', 'Max raw speed', 'Direct kernel calls', '1 driver bug = crash', 'Low IPC overhead', 'Linux, FreeBSD'],
          ['Microkernel', 'Security & modularity', 'User-space IPC', 'Isolated service faults', 'Easy to extend/verify', 'Mach, QNX, Minix 3'],
          ['Hybrid Kernel', 'Speed + modularity', 'Selective in-kernel', 'Moderate isolation', 'Balanced design', 'Windows NT, macOS XNU'],
          ['Distributed OS', 'Single system image', 'Network messaging', 'Partial failure tolerant', 'Transparent pooling', 'Amoeba, Plan 9']
        ]
      },
      {
        title: 'Table 1.2: Process vs Thread — Complete Side-by-Side Comparison',
        headers: ['Dimension', 'Process (Heavyweight)', 'Thread (Lightweight / LWP)', 'Multithreading Impact'],
        rows: [
          ['Definition', 'Program in execution', 'Execution path inside process', '1 process ≥ 1 thread'],
          ['Address Space', 'Separate isolated space', 'Shared within parent process', 'Faster data exchange'],
          ['Code / Data / Heap', 'Private per process', 'Shared by sibling threads', 'Needs Mutex/Semaphore'],
          ['Stack / Regs / PC', 'Private per process', 'Private per thread', 'Prevents call corruption'],
          ['Open Files / Signals', 'Private file descriptor table', 'Shared file descriptors', 'Close carefully in MT'],
          ['Creation Cost', 'High (PCB + page tables)', 'Low (TCB + small stack)', '10–30× faster creation'],
          ['Context Switch', 'Slow (TLB flush + caches)', 'Fast (same page table)', 'Lower switch latency'],
          ['Communication', 'IPC (Pipe/Shm/Socket)', 'Direct shared variables', 'Race condition risk'],
          ['Crash Impact', 'Isolated from other apps', 'Can crash entire process', 'Need robust error handling']
        ]
      },
      {
        title: 'Table 1.3: Core POSIX System Calls & Multithreading Mapping Models',
        headers: ['Call / Model', 'Category', 'Return / Mapping', 'Blocking Behavior', 'Key Exam Trap', 'Real-World Note'],
        rows: [
          ['fork()', 'Process creation', 'Parent: child PID; Child: 0', 'Non-blocking', '2^n total for n calls', 'Uses Copy-on-Write'],
          ['exec() family', 'Program replace', 'No return on success', 'Replaces image', 'PID stays unchanged', 'Called after fork()'],
          ['wait() / waitpid()', 'Child reaping', 'Returns terminated PID', 'Blocks until exit', 'Prevents Zombie proc', 'Reads exit status'],
          ['exit() / _exit()', 'Termination', 'Does not return', 'Releases RAM', 'PCB stays if Zombie', 'Orphan adopted by PID 1'],
          ['pipe() / mkfifo()', 'IPC channel', 'fd[0]=read, fd[1]=write', 'Blocks if empty/full', 'Unidirectional only', 'Shell | uses pipe()'],
          ['M:1 Thread Model', 'ULT → KLT', 'Many user to 1 kernel', '1 block freezes ALL', 'No multicore parallel', 'Green threads (legacy)'],
          ['1:1 Thread Model', 'ULT → KLT', '1 user to 1 kernel', 'Only caller blocks', 'Kernel limit on count', 'Linux NPTL, Windows'],
          ['M:N Thread Model', 'ULT → KLT', 'Many user to N kernel', 'Flexible scheduling', 'Complex implementation', 'Go M:N scheduler']
        ]
      }
    ],
    formulas: [
      {
        name: 'Total Processes after n Unconditional fork() Calls',
        eq: 'N_total = 2^n   |   N_children = 2^n − 1',
        note: 'Applies when every process executes all n fork() calls (no conditional branches, exec, or exit).'
      },
      {
        name: 'CPU Utilization with I/O Wait Probability p (n Processes)',
        eq: 'CPU_Util = 1 − p^n',
        note: 'If each process spends fraction p of time waiting on I/O independently, p^n is probability ALL n processes wait simultaneously.'
      },
      {
        name: 'Context Switch Overhead Fraction',
        eq: 'Overhead = [[s|q + s]]   |   Efficiency = [[q|q + s]]',
        note: 'q = effective execution burst (time quantum), s = context switch time spent saving/loading PCB & flushing cache.'
      },
      {
        name: 'Multiprogramming Degree for Target Utilization U',
        eq: 'n ≥ [[ln(1 − U)|ln(p)]]',
        note: 'Derived from 1 − p^n ≥ U; take ceiling to obtain the minimum integer number of processes in RAM.'
      },
      {
        name: 'Amdahl’s Law for Multicore Thread Speedup',
        eq: 'Speedup(N) = [[1|(1 − P) + P / N]]',
        note: 'P = parallelizable fraction of code, N = number of CPU cores; serial portion (1 − P) caps maximum speedup at 1/(1 − P).'
      },
      {
        name: 'User-Thread Stack Memory Footprint',
        eq: 'Total_Stack = T × S_thread',
        note: 'T = number of active threads, S_thread = private stack size per thread (commonly 1 MB–8 MB on 64-bit Linux/Windows).'
      },
      {
        name: 'System Call Round-Trip Time',
        eq: 'T_syscall = T_trap + T_kernel_work + T_return',
        note: 'User → Kernel mode switch, service execution, and Kernel → User mode return.'
      },
      {
        name: 'Process Turnaround Throughput (Simple Batch)',
        eq: 'Throughput = [[Completed_Processes|Total_Elapsed_Time]]',
        note: 'Measured in processes per second (or jobs per hour) for system productivity.'
      },
      {
        name: 'Effective CPU Time per Process (Single-Core RR Overhead)',
        eq: 'T_eff = [[q|q + s]] × T_total',
        note: 'Out of total wall time T_total, fraction s/(q+s) is lost exclusively to context switches.'
      },
      {
        name: 'Minimum Free RAM for n Concurrent Processes',
        eq: 'RAM_needed = RAM_OS + n × (S_avg_proc)',
        note: 'Determines the practical upper bound on the degree of multiprogramming before swapping/thrashing starts.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 1.1: Conditional fork() with Logical Operators (fork() && fork() || fork())',
        problem: 'A C program executes the single statement `fork() && fork() || fork();` starting from one parent process `P₀`. Ignoring errors, calculate the exact total number of processes (including `P₀`) and the number of newly created child processes. Also compute the result for `if (fork() == 0) fork(); fork();`.',
        steps: `Part (a): \`fork() && fork() || fork();\`
Remember C short-circuit rules: \`&&\` runs RHS only if LHS is non-zero (parent); \`||\` runs RHS only if LHS is \`0\` (child).
• **1st \`fork()\`:** \`P₀\` creates \`P₁\`.
  - \`P₀\` gets PID > 0 (true) ⇒ MUST evaluate 2nd \`fork()\`.
  - \`P₁\` gets \`0\` (false) ⇒ \`&&\` short-circuits to \`0\` (false) ⇒ MUST evaluate 3rd \`fork()\`.
• **2nd \`fork()\` (by \`P₀\` only):** \`P₀\` creates \`P₂\`.
  - \`P₀\` gets PID > 0 (true) ⇒ \`&&\` is true ⇒ \`||\` short-circuits (STOP!).
  - \`P₂\` gets \`0\` (false) ⇒ \`&&\` is false ⇒ MUST evaluate 3rd \`fork()\`.
• **3rd \`fork()\` (by \`P₁\` and \`P₂\`):**
  - \`P₁\` creates \`P₃\`.
  - \`P₂\` creates \`P₄\`.
• Total processes: {P₀, P₁, P₂, P₃, P₄} = ==5 processes== (==4 children==).

Part (b): \`if (fork() == 0) fork(); fork();\`
• 1st \`fork()\`: \`P₀\` creates \`P₁\`. Only \`P₁\` enters the \`if\` block (\`== 0\`) and creates \`P₂\`.
• Now active: {P₀, P₁, P₂} (3 processes).
• Final unconditional \`fork()\` doubles all 3 ⇒ 3 × 2 = ==6 processes== (==5 children==).

Answer: (a) ==5 total (4 children)==; (b) ==6 total (5 children)==`,
        shortcut: 'লজিক্যাল `fork()` ট্রেসিংয়ের নিয়ম: **`&&`**-এর ডানদিকে শুধু **Parent (>0)** যায়, আর **`||`**-এর ডানদিকে শুধু **false ফলাফল** যায় — ছোট একটি ট্রি আঁকলেই ১০ সেকেন্ডে ১০০% নির্ভুল উত্তর!'
      },
      {
        title: 'Example 1.2: CPU Utilization Under Multiprogramming (1 − p^n)',
        problem: 'A system has processes that each spend `80%` of their time waiting for I/O (`p = 0.8`). Calculate (a) CPU utilization with `n = 1`, `n = 3`, and `n = 5` concurrent processes, and (b) the minimum number of processes needed to achieve at least `90%` CPU utilization.',
        steps: `Given Data:
• I/O wait probability per process: p = 0.8

Step 1 (CPU Utilization = 1 − p^n):
• n = 1: 1 − 0.8¹ = 1 − 0.80 = ==20%==
• n = 3: 1 − 0.8³ = 1 − 0.512 = ==48.8%==
• n = 5: 1 − 0.8⁵ = 1 − 0.32768 = ==67.23%==

Step 2 (Minimum n for CPU Utilization ≥ 90%):
1 − 0.8^n ≥ 0.90 ⇒ 0.8^n ≤ 0.10
n ≥ [[ln(0.10)|ln(0.80)]] = [[−2.3026|−0.2231]] = 10.32
Take ceiling (must be integer process count): n = ==11 processes==
Check: 1 − 0.8¹⁰ = 89.26% (< 90%), while 1 − 0.8¹¹ = ==91.41% (≥ 90%)==

Answer: (a) ==20%, 48.8%, 67.23%==; (b) ==11 processes==`,
        shortcut: 'সূত্রটি সরাসরি মনে রাখো: `CPU Utilization = 1 − p^n`। সবসময় `ceiling` নাও — এখানে `10.32` মানে **11** (10 নিলে 89.26% হবে, যা 90%-এর নিচে!)।'
      },
      {
        title: 'Example 1.3: Context Switch Overhead & Effective CPU Efficiency',
        problem: 'A time-sharing OS uses a Round Robin quantum `q = 20 ms`. Each context switch (saving/restoring PCB + TLB flush) takes `s = 1 ms`. Compute (a) percentage CPU overhead and efficiency. (b) If the OS designer shrinks the quantum to `q = 4 ms` for snappier UI response, what happens to the overhead percentage?',
        steps: `Case (a): q = 20 ms, s = 1 ms
• Overhead = [[s|q + s]] = [[1|20 + 1]] = [[1|21]] = 0.04762 = ==4.76%==
• Efficiency = [[q|q + s]] = [[20|21]] = 0.95238 = ==95.24%==

Case (b): q = 4 ms, s = 1 ms
• Overhead = [[1|4 + 1]] = [[1|5]] = ==20.0%==
• Efficiency = [[4|5]] = ==80.0%==

Conclusion: Quantum ৫ গুণ কমালে UI রেসপন্স দ্রুত হয় ঠিকই, কিন্তু Context Switch অপচয় \`4.76%\` থেকে বেড়ে ==20%== হয়ে যায় (৪ গুণ বেশি)!

Answer: (a) ==4.76% overhead (95.24% eff.)==; (b) ==20% overhead (80% eff.)==`,
        shortcut: 'অনেকেই ভুলে `s/q` লেখে! সঠিক হর সর্বদা **`q + s`** (কারণ এক সাইকেলে `q` কাজ + `s` সুইচ সময় লাগে)।'
      },
      {
        title: 'Example 1.4: Counting printf("Hello") Output Across Loop fork()',
        problem: 'How many times is `Hello` printed by the code: `for (int i = 0; i < 4; i++) { fork(); } printf("Hello\\n");`? What if `printf("Hello\\n");` is placed INSIDE the loop (after `fork()`) assuming stdout is unbuffered (`fflush(stdout)`)?',
        steps: `Part (a): \`printf\` OUTSIDE the loop
• Loop runs 4 times: \`i = 0, 1, 2, 3\`.
• Unconditional \`fork()\` creates: N = 2⁴ = ==16 total processes== (1 parent + 15 children).
• Each process executes \`printf\` once after the loop ⇒ ==16 times==.

Part (b): \`printf\` INSIDE the loop (after \`fork()\`, unbuffered)
• Iteration \`i = 0\`: 1 proc forks → 2 procs → prints **2** times.
• Iteration \`i = 1\`: 2 procs fork → 4 procs → prints **4** times.
• Iteration \`i = 2\`: 4 procs fork → 8 procs → prints **8** times.
• Iteration \`i = 3\`: 8 procs fork → 16 procs → prints **16** times.
• Total prints = 2 + 4 + 8 + 16 = 2(2⁴ − 1) = ==30 times==.

Answer: (a) ==16 times==; (b) ==30 times==`,
        shortcut: 'লুপের বাইরে `printf` = **`2ⁿ`**; লুপের ভেতরে `fork()`-এর পরে (unbuffered) `printf` = **`2^(n+1) − 2`**!'
      },
      {
        title: 'Example 1.5: Amdahl’s Law for Multithreaded Server Speedup',
        problem: 'A banking API server spends `25%` of its request time in a strictly serial mutex-protected lock section and `75%` in parallelizable work. Calculate the speedup using `N = 4` CPU cores, `N = 16` cores, and the theoretical maximum speedup as `N → ∞`.',
        steps: `Given Data:
• Parallel fraction: P = 0.75
• Serial fraction: 1 − P = 0.25

Step 1 (N = 4 cores):
Speedup(4) = [[1|0.25 + 0.75/4]] = [[1|0.25 + 0.1875]] = [[1|0.4375]] = ==2.29×==

Step 2 (N = 16 cores):
Speedup(16) = [[1|0.25 + 0.75/16]] = [[1|0.25 + 0.046875]] = [[1|0.296875]] = ==3.37×==

Step 3 (N → ∞):
Speedup_max = [[1|1 − P]] = [[1|0.25]] = ==4.0×==

Answer: N=4 ⇒ ==2.29×==, N=16 ⇒ ==3.37×==, Max (∞ cores) ⇒ ==4.0×==`,
        shortcut: 'মনে রাখো: `25%` সিরিয়াল কাজ থাকলে ১০০০ কোর দিলেও স্পিডআপ কখনোই **`1/0.25 = 4×`** এর বেশি হবে না!'
      }
    ],
    setterTraps: [
      'Trap 1 (Total Processes vs Child Processes in fork()): পরীক্ষায় প্রশ্ন ভালো করে পড়ো! n বার fork()-এ মোট প্রসেস 2ⁿ, কিন্তু নতুন তৈরি child process হলো 2ⁿ − 1 (প্যারেন্টকে বাদ দিয়ে)।',
      'Trap 2 (Waiting → Running Direct Transition): I/O শেষ হলে প্রসেস কখনোই সরাসরি Waiting থেকে Running-এ যায় না — সর্বদা Waiting → Ready → Running।',
      'Trap 3 (Zombie vs Orphan Confusion): Parent মরলে শিশু Orphan (init/systemd দত্তক নেয়); Child মরেছে কিন্তু Parent wait() করেনি → Zombie (PCB থেকে যায়)।',
      'Trap 4 (Threads Share Stack? — NO!): একটি প্রসেসের থ্রেডগুলো Code, Data, Heap ও Open Files শেয়ার করে, কিন্তু Stack, Registers ও Program Counter (PC) সর্বদা প্রতি থ্রেডের Private!',
      'Trap 5 (Context Switch Denominator): Overhead সূত্র s / (q + s), কখনোই s / q নয়! q = 4 ms, s = 1 ms হলে overhead 20%, 25% নয়!',
      'Trap 6 (exec() Changes PID? — NO!): exec() নতুন প্রোগ্রাম দিয়ে মেমোরি ইমেজ প্রতিস্থাপন করে, কিন্তু PID অপরিবর্তিত থাকে এবং সফল হলে আর পরের লাইনে রিটার্ন করে না।'
    ],
    uncommonFramework: `Uncommon OS Architecture / Process / Thread Attack Framework (BB AP / BUET CSE Written):
1. Classify the Entity: Clearly separate Program (disk/passive) vs Process (PCB/isolated RAM) vs Thread (TCB/shared Heap + private Stack).
2. Trace State Transitions Explicitly: Use exact names (New, Ready, Running, Waiting, Terminated, Suspend-Ready, Suspend-Blocked) and never skip Ready.
3. Draw the fork() Tree: Label each node with PID return (>0 for parent, 0 for child), account for C short-circuiting (&& / ||), and explicitly state total vs child count.
4. Separate Overhead from Useful Work: For Context Switch or Multiprogramming, write the exact formula (Efficiency = q/(q+s), Util = 1 − p^n) before substituting numbers.
5. Contrast Trade-offs: Always state both advantage and limitation (Monolithic speed vs Microkernel isolation; Shared Memory speed vs Message Passing distributed safety; 1:1 scalability vs M:1 blocking flaw).`,
    mcqs: [
      {
        q: 'Which type of Operating System focuses primarily on maximizing CPU utilization by keeping multiple jobs in memory and switching whenever a job waits for I/O?',
        options: ['Batch OS', 'Multiprogramming OS', 'Real-Time OS', 'Single-User DOS'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Multiprogramming OS== একাধিক প্রসেস RAM-এ রেখে একটির I/O অপেক্ষার সময় CPU অন্যটিকে দেয়, ফলে CPU Utilization সর্বোচ্চ হয়।'
      },
      {
        q: 'In a Hard Real-Time Operating System (Hard RTOS), missing a single task deadline results in:',
        options: ['Slight video frame drop', 'Lower batch throughput', 'Total system failure / catastrophic hazard', 'Automatic retry with lower priority'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '==Hard RTOS== (যেমন এয়ারক্রাফট/পেসমেকার)-এ সময়সীমা অতিক্রম করলে সিস্টেম ব্যর্থ বা প্রাণঘাতী ঝুঁকি তৈরি হয়।'
      },
      {
        q: 'Compared to a Monolithic kernel, the main architectural advantage of a Microkernel (e.g., QNX, Minix) is:',
        options: ['Zero IPC overhead', 'Higher reliability, security, and fault isolation', 'All device drivers run in ring 0', 'Eliminates context switching entirely'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Microkernel== সার্ভিসগুলোকে User Space-এ রাখায় একটি সার্ভিস বা ড্রাইভার ক্র্যাশ করলেও পুরো কার্নেল ক্র্যাশ করে না।'
      },
      {
        q: 'In Dual-Mode CPU operation, what value does the hardware Mode Bit hold when executing in Kernel (Supervisor) Mode?',
        options: ['0', '1', '−1', '2'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'স্ট্যান্ডার্ড OS কনভেনশন অনুযায়ী Mode Bit ==0 = Kernel Mode== এবং `1 = User Mode`।'
      },
      {
        q: 'Which of the following is a valid transition in the standard 5-State Process State Machine?',
        options: ['Waiting → Running', 'New → Running', 'Running → Waiting', 'Terminated → Ready'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'I/O বা ইভেন্টের জন্য প্রসেস ==Running → Waiting== হয়। Waiting বা New থেকে সরাসরি Running কখনোই সম্ভব নয়।'
      },
      {
        q: 'Which scheduler controls the "Degree of Multiprogramming" (number of processes admitted from disk job pool into RAM)?',
        options: ['Short-Term Scheduler', 'Long-Term Scheduler', 'Medium-Term Scheduler', 'I/O Interrupt Handler'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Long-Term (Job) Scheduler== ডিস্ক থেকে কোন প্রসেস RAM-এ প্রবেশ করবে (New → Ready) তা ঠিক করে Degree of Multiprogramming নিয়ন্ত্রণ করে।'
      },
      {
        q: 'A C program executes 4 consecutive unconditional `fork()` calls. How many NEW child processes are created (excluding the original parent)?',
        options: ['4', '8', '15', '16'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'মোট প্রসেস = `2⁴ = 16`। কিন্তু মূল প্যারেন্ট বাদে নতুন চাইল্ড প্রসেস = `2⁴ − 1` = ==15==!'
      },
      {
        q: 'What value does the `fork()` system call return inside the newly created CHILD process upon success?',
        options: ['Parent PID', 'Child PID (> 0)', '0', '−1'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`fork()` প্যারেন্টে **চাইল্ডের PID (> 0)**, চাইল্ডে ==0==, এবং ব্যর্থ হলে **`−1`** রিটার্ন করে।'
      },
      {
        q: 'When a child process finishes executing and terminates, but its parent has NOT yet called `wait()` to read its exit status, the child becomes a:',
        options: ['Orphan process', 'Zombie process', 'Daemon process', 'Suspended process'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'মৃত চাইল্ড যার PCB এন্ট্রি প্যারেন্টের `wait()` কলের অপেক্ষায় রয়ে গেছে, তাকে ==Zombie (defunct) প্রসেস== বলে।'
      },
      {
        q: 'In Linux/Unix, if a parent process terminates while its child is still running, which process adopts the Orphan child?',
        options: ['The shell script compiler', 'init / systemd (PID 1)', 'The idle swapper only', 'The orphan dies immediately'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'প্যারেন্ট বিহীন Orphan প্রসেসকে ==`init` / `systemd` (PID 1)== দত্তক নেয় এবং শেষে `wait()` করে পরিষ্কার করে।'
      },
      {
        q: 'What happens to a process’s PID when it successfully invokes an `exec()` system call (e.g., `execvp`)?',
        options: ['A brand new PID is assigned', 'PID stays the exact same', 'PID becomes 0', 'PID increments by 1'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`exec()` বর্তমান প্রসেসের কোড ও ডেটা প্রতিস্থাপন করে, কিন্তু নতুন প্রসেস তৈরি করে না — তাই ==PID অপরিবর্তিত== থাকে।'
      },
      {
        q: 'Which of the following is NOT stored in a Process Control Block (PCB)?',
        options: ['Program Counter (PC)', 'CPU registers & scheduling info', 'Open file descriptors', 'The user source code (.c file)'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'PCB-তে রানটাইম মেটাডেটা থাকে (PC, state, registers, memory pointers, open files); ইউজারের ==`.c` সোর্স কোড== ডিস্কে থাকে।'
      },
      {
        q: 'Which item is PRIVATE to each individual thread rather than shared across threads of the same process?',
        options: ['Code (Text) segment', 'Heap memory', 'Stack & CPU Registers', 'Global/static variables (Data)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'প্রতিটি থ্রেডের নিজস্ব ==Stack, Registers ও Program Counter== থাকে; Code, Data, Heap ও Open Files শেয়ার করা হয়।'
      },
      {
        q: 'In the Many-to-One (`M:1`) multithreading model, what happens if a single user thread issues a blocking I/O system call?',
        options: ['Other user threads keep running on other cores', 'The entire process (all user threads) blocks', 'Kernel automatically creates a new thread', 'Only that one thread pauses'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '`M:1` মডেলে কার্নেল কেবল একটি KLT দেখে — তাই একটি থ্রেড ব্লক করলে ==পুরো প্রসেসই ব্লক== হয়ে যায়।'
      },
      {
        q: 'Which multithreading mapping model is predominantly used by modern Linux (NPTL) and Windows kernels?',
        options: ['Many-to-One (M:1)', 'One-to-One (1:1)', 'Zero-to-One (0:1)', 'Batch-to-Kernel'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Linux ও Windows উভয়ই ==One-to-One (`1:1`)== মডেল ব্যবহার করে যাতে প্রকৃত মাল্টিকোর parallelism ও non-blocking সুবিধা মেলে।'
      },
      {
        q: 'If a process spends 50% of its time waiting for I/O (`p = 0.5`), what is the CPU utilization when 3 independent processes are in memory?',
        options: ['50%', '75%', '87.5%', '93.75%'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`CPU Util = 1 − p^n = 1 − (0.5)³ = 1 − 0.125 = 0.875` = ==87.5%==।'
      },
      {
        q: 'A Round Robin scheduler uses quantum `q = 9 ms` and context switch time `s = 1 ms`. What percentage of CPU time is lost to context switching overhead?',
        options: ['9%', '10%', '11.11%', '20%'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`Overhead = s / (q + s) = 1 / (9 + 1) = 1/10` = ==10%== (11.11% একটি ক্লাসিক ভুল ফাঁদ!)।'
      },
      {
        q: 'Why is Shared Memory IPC generally faster than Message Passing IPC for transferring large volumes of data on the same machine?',
        options: ['Shared Memory uses network sockets', 'After setup, reads/writes require no kernel system calls', 'Message Passing needs hardware GPUs', 'Shared Memory runs only on Hard RTOS'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Shared Memory== সেটআপের পর সরাসরি RAM access করে (কোনো kernel copy বা syscall নেই), তাই বড় ডেটায় অত্যন্ত দ্রুত।'
      },
      {
        q: 'Which memory segment of a running process grows downward (from higher address toward lower address) on typical architectures?',
        options: ['Text (Code) segment', 'BSS segment', 'Heap segment', 'Stack segment'],
        ans: 3,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '**Heap** নিচ থেকে উপরের দিকে বাড়ে, আর ==Stack== উচ্চতর অ্যাড্রেস থেকে নিচের দিকে বাড়ে।'
      },
      {
        q: 'How many total processes exist after executing `fork() && fork() || fork();` once from a single parent process?',
        options: ['3', '4', '5', '8'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`P₀`→`P₁`; `P₀` চালায় ২য় fork → `P₂` (`P₀` থামে); `P₁` ও `P₂` চালায় ৩য় fork → `P₃`, `P₄`। মোট = ==5 টি প্রসেস==।'
      }
    ],
    written: [
      {
        q: 'Draw and explain the 5-State and 7-State process models. Clearly state why Direct Waiting → Running is impossible and explain the role of Long-Term, Medium-Term, and Short-Term schedulers.',
        marks: 10,
        diagram: 'fig-os-process-states',
        framework: '1. Define 5 states + valid transitions | 2. Add 2 Suspended states (RAM ↔ Disk swapping) | 3. Explain why Waiting must return to Ready | 4. Map all 3 schedulers.',
        modelAnswer: `Step 1 (5-State Model):
• **New:** প্রসেস তৈরি হচ্ছে ও PCB বরাদ্দ পাচ্ছে।
• **Ready:** RAM-এ CPU পাওয়ার অপেক্ষায় আছে।
• **Running:** CPU-তে নির্দেশ নির্বাহ হচ্ছে।
• **Waiting (Blocked):** I/O বা কোনো ইভেন্ট শেষ হওয়ার অপেক্ষায় আছে।
• **Terminated:** কাজ শেষ; রিসোর্স মুক্ত করা হচ্ছে।

Step 2 (কেন Waiting → Running সরাসরি অবৈধ?):
I/O শেষ হওয়ার মুহূর্তে CPU হয়তো অন্য উচ্চ-প্রাধান্য প্রসেস চালাচ্ছে বা একাধিক প্রসেস একসাথে প্রস্তুত থাকে। তাই OS-কে অবশ্যই প্রসেসটিকে ==Ready Queue==-তে পাঠাতে হয়; Short-Term Scheduler পরে সেটিকে ডিসপ্যাচ করে।

Step 3 (7-State Model & Swapping):
RAM পূর্ণ হলে OS প্রসেস ডিস্কে Swap-out করে তৈরি করে **Suspend Blocked** (অপেক্ষমাণ প্রসেস ডিস্কে) ও **Suspend Ready** (প্রস্তুত প্রসেস ডিস্কে)। I/O শেষ হলে Suspend Blocked প্রসেস ডিস্কে থেকেই Suspend Ready-তে যায়।

Step 4 (৩টি Scheduler-এর ভূমিকা):
• **Long-Term (Job):** New → Ready (Degree of Multiprogramming নিয়ন্ত্রণ)।
• **Medium-Term (Swapper):** RAM ↔ Disk Swap-in/out (মেমোরি চাপ কমায়)।
• **Short-Term (CPU):** Ready → Running (মিলিসেকেন্ড স্কেলে দ্রুত সিদ্ধান্ত)।`
      },
      {
        q: 'Compare Monolithic Kernel vs Microkernel architectures across 5 dimensions. Then explain Dual-Mode operation (User vs Kernel mode) and how a System Call safely crosses the boundary.',
        marks: 10,
        framework: '1. 5-point comparison table/list of Monolithic vs Microkernel | 2. Explain Mode Bit (0/1) & privileged instructions | 3. Step-by-step System Call trap flow.',
        modelAnswer: `Step 1 (Monolithic vs Microkernel):
• **Service Placement:** Monolithic-এ File System, Drivers, Network সবই Kernel Space-এ; Microkernel-এ শুধু IPC, Scheduler ও বেসিক VM কার্নেলে, বাকি সব User Space-এ।
• **Performance:** Monolithic ==দ্রুত== (সরাসরি ফাংশন কল); Microkernel ধীর (বারবার IPC ও Context Switch)।
• **Reliability/Isolation:** Monolithic-এ একটি ড্রাইভার বাগ পুরো OS ক্র্যাশ করতে পারে; Microkernel-এ ক্র্যাশ User Space সার্ভিসে সীমাবদ্ধ।
• **Kernel Size/Maintainability:** Monolithic বিশাল ও জটিল; Microkernel ছোট ও সহজে পরীক্ষযোগ্য।
• **Examples:** Linux, FreeBSD বনাম QNX, Mach, Minix।

Step 2 (Dual-Mode Protection & System Call):
CPU-তে একটি হার্ডওয়্যার **Mode Bit** থাকে: ==0 = Kernel Mode== এবং ==1 = User Mode==। I/O ও Page Table পরিবর্তনের মতো **privileged instructions** কেবল Mode Bit 0-এ চলে। ইউজার প্রোগ্রাম যখন ফাইল পড়তে চায়:
1. প্রোগ্রাম API (\`read()\`) কল করে → লাইব্রেরি syscall নম্বর রেজিস্টারে বসায়।
2. সফটওয়্যার **Trap** (\`syscall\`) ঘটায় → হার্ডওয়্যার Mode Bit \`1 → 0\` করে।
3. OS কার্নেল Trap Handler নিরাপদে কাজটি সম্পন্ন করে।
4. রিটার্নের আগে Mode Bit আবার \`0 → 1\` করে ইউজার প্রোগ্রামে ফিরে আসে।`
      },
      {
        q: 'Trace the following C code segment and calculate the exact number of processes created, total lines printed, and explain Zombie vs Orphan processes with one practical prevention method for each:\n`if (fork() == 0) { fork(); } fork(); printf("BB\\n");`',
        marks: 8,
        framework: '1. Draw exact process tree step by step | 2. Count total processes, children, and prints | 3. Contrast Zombie vs Orphan with reaping/adoption mechanism.',
        modelAnswer: `Step 1 (fork() ট্রি ট্রেসিং):
• শুরুতে **1**টি মূল প্রসেস: \`P₀\`।
• **1st \`fork()\`:** \`P₀\` তৈরি করে \`P₁\`। \`P₀\` পায় PID > 0 (if এড়িয়ে যায়); \`P₁\` পায় \`0\` (if ব্লকে ঢোকে)।
• **2nd \`fork()\` (if-এর ভেতর, কেবল \`P₁\`):** \`P₁\` তৈরি করে \`P₂\`। এখন সক্রিয়: \`{P₀, P₁, P₂}\` (**3টি**)।
• **3rd \`fork()\` (সবার জন্য):** তিনটি প্রসেসই ফর্ক করে → তৈরি হয় \`P₃, P₄, P₅\`।
• **মোট প্রসেস:** ==6টি== | **নতুন Child প্রসেস:** 6 − 1 = ==5টি== | **\`BB\` প্রিন্ট:** ==6 বার==।

Step 2 (Zombie বনাম Orphan প্রসেস):
• **Zombie Process:** Child শেষ হয়েছে কিন্তু Parent এখনো \`wait()\` কল করেনি — ফলে চাইল্ডের PCB এন্ট্রি ও exit status প্রসেস টেবিলে রয়ে যায় (PID table leak)। **প্রতিরোধ:** Parent-এ \`wait()\`/\`waitpid()\` কল করা অথবা \`SIGCHLD\` হ্যান্ডলার বসানো।
• **Orphan Process:** Child চলমান অবস্থায়ই Parent শেষ হয়ে গেছে। **সমাধান:** OS কার্নেল স্বয়ংক্রিয়ভাবে শিশুটিকে ==\`init\` / \`systemd\` (PID 1)==-এর কাছে দত্তক দেয়, যে শেষ হলে \`wait()\` করে পরিষ্কার করে।`
      },
      {
        q: 'Differentiate between Process and Thread (shared vs private resources), compare M:1, 1:1, and M:N multithreading models, and calculate the CPU utilization if 6 processes each spend 70% of time waiting on I/O.',
        marks: 10,
        framework: '1. Shared vs Private memory breakdown | 2. M:1 vs 1:1 vs M:N with blocking & multicore impact | 3. Compute 1 − p^n accurately.',
        modelAnswer: `Step 1 (Shared vs Private Resources):
• **Shared (একই প্রসেসের সব থ্রেডে):** Code (Text), Data (Global/Static), Heap, Open File Descriptors, Signal Handlers।
• **Private (প্রতি থ্রেডের নিজস্ব):** Thread ID, Program Counter (PC), CPU Registers, Call Stack।

Step 2 (Multithreading Models):
• **Many-to-One (M:1):** সব ULT এক KLT-তে; একটি ব্লক করলে ==পুরো প্রসেস ব্লক==, মাল্টিকোর নেই।
• **One-to-One (1:1):** প্রতি ULT-তে ১টি KLT (Linux, Windows); প্রকৃত মাল্টিকোর Parallelism ও স্বাধীন ব্লকিং, তবে অতিরিক্ত থ্রেডে কার্নেল ওভারহেড বাড়ে।
• **Many-to-Many (M:N):** \`M\` ULT → \`N\` KLT; কম ওভারহেড ও নমনীয়তা, তবে শিডিউলিং জটিল।

Step 3 (CPU Utilization Calculation):
Given: \`p = 0.70\`, \`n = 6\`
CPU Utilization = 1 − p⁶ = 1 − (0.7)⁶ = 1 − 0.117649 = 0.882351 = ==88.24%==`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: CPU Scheduling Algorithms, Gantt Charts & Real-Time Scheduling
  // =========================================================================
  {
    id: 'it-os-ch2-cpu-scheduling',
    title: 'Chapter 2: CPU Scheduling Algorithms, Gantt Charts, Starvation/Aging & Real-Time (RMS/EDF)',
    textbook: 'Silberschatz, Galvin & Gagne • Tanenbaum • Stallings • BB AP, Combined Bank IT, BIBM & BUET CSE Govt IT',
    basicsBn: 'OS-এর মধ্যে সবচেয়ে নিশ্চিত লিখিত ও MCQ নম্বর আসে CPU Scheduling অধ্যায় থেকে! প্রতি বছর BB AP, Combined Bank IT এবং BUET CSE সরকারি পরীক্ষায় একটি প্রসেস টেবিল (AT, BT, Priority) দিয়ে Gantt Chart আঁকা এবং Average Waiting Time (WT), Turnaround Time (TAT) ও Response Time (RT) নির্ণয় করতে বলা হয়। FCFS-এর Convoy Effect, SJF/SRTF-এর সর্বনিম্ন গড় WT বৈশিষ্ট্য, Priority-এর Starvation ও Aging, Round Robin-এ Quantum q-এর ট্রেড-অফ, MLFQ এবং Real-Time Scheduling (RMS ও EDF Utilization Bound) — সবই এখানে সম্পূর্ণ গাণিতিক নির্ভুলতাসহ সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Scheduling Criteria, Metrics & Preemptive vs Non-Preemptive',
        body: 'CPU-এর ভেতর Ready Queue থেকে কোন প্রসেসটিকে পরবর্তী সময়ে চালানো হবে তা নির্ধারণ করে **Short-Term (CPU) Scheduler**। যেকোনো শিডিউলিং অ্যালগরিদম বিচার করার জন্য ৫টি প্রধান মেট্রিক ও Preemption নিয়ম জানা অপরিহার্য।',
        bullets: [
          'মূল মেট্রিকসমূহ (সূত্র): **AT** = Arrival Time, **BT** = Burst Time, **CT** = Completion Time। **Turnaround Time (`TAT = CT − AT`)**, **Waiting Time (`WT = TAT − BT`)**, **Response Time (`RT = First CPU Start − AT`)**।',
          'Non-Preemptive বনাম Preemptive: **Non-Preemptive**-এ প্রসেস CPU পেলে শেষ বা I/O অপেক্ষা না করা পর্যন্ত CPU ছাড়ে না (FCFS, SJF NP, Priority NP)। **Preemptive**-এ উচ্চ-প্রাধান্য প্রসেস এলে বা টাইম কোয়ান্টাম শেষ হলে OS জোর করে CPU কেড়ে নেয় (SRTF, RR, Priority P)।',
          'Optimization লক্ষ্য: **সর্বোচ্চ** করতে হবে — CPU Utilization (%), Throughput (jobs/sec)। **সর্বনিম্ন** করতে হবে — Turnaround Time, Waiting Time, Response Time।',
          'Response Time vs Waiting Time: ইন্টারঅ্যাক্টিভ সিস্টেমে **Response Time (RT)** বেশি গুরুত্বপূর্ণ (প্রথম সাড়া পেতে দেরি)। Non-Preemptive অ্যালগরিদমে সর্বদা **`RT = WT`** হয়!',
          'Dispatcher ও Dispatch Latency: Scheduler প্রসেস বেছে নেয়, আর **Dispatcher** কনটেক্সট সুইচ ও ইউজার মোডে জাম্প করে CPU হস্তান্তর করে। এক প্রসেস থামিয়ে অন্য প্রসেস শুরু করতে যত সময় লাগে তাকে **Dispatch Latency** বলে।',
          'CPU Burst vs I/O Burst Cycle: বাস্তব প্রসেসগুলো CPU গণনা ও I/O অপেক্ষার চক্রের মধ্যে ঘোরে। **I/O-bound** প্রসেসের CPU burst ছোট ও ঘনঘন হয় (উচ্চ প্রাধান্য পাওয়া উচিত); **CPU-bound** প্রসেসের burst দীর্ঘ হয়।'
        ]
      },
      {
        heading: 'FCFS (First-Come, First-Served) & SJF / SRTF (Optimal Avg WT)',
        body: 'প্রথম দুটি ক্লাসিক অ্যালগরিদম হলো সরল Queue-ভিত্তিক FCFS এবং তাত্ত্বিকভাবে সর্বনিম্ন গড় Waiting Time দানকারী SJF/SRTF।',
        bullets: [
          'FCFS (Non-Preemptive): FIFO কিউতে যে আগে আসে সে আগে CPU পায়। বাস্তবায়ন অত্যন্ত সহজ এবং **কোনো Starvation নেই**।',
          'Convoy Effect (FCFS-এর মারাত্মক দোষ): একটি বড় CPU-bound প্রসেস (যেমন `BT = 24 ms`) সবার আগে এসে গেলে তার পেছনের সব ছোট প্রসেস (`BT = 3 ms`) দীর্ঘক্ষণ আটকে থাকে — ফলে গড় Waiting Time আকাশচুম্বী হয়!',
          'SJF (Shortest Job First — Non-Preemptive): বর্তমানে উপস্থিত Ready প্রসেসগুলোর মধ্যে যার **Burst Time সবচেয়ে কম**, তাকে আগে চালানো হয়। সমান BT হলে FCFS (AT) দিয়ে tie-break।',
          'SRTF (Shortest Remaining Time First — Preemptive SJF): প্রতি মুহূর্তে নতুন প্রসেস এলে তার BT এবং চলমান প্রসেসের **Remaining Time** তুলনা করা হয়; নতুনটির কম হলে সাথে সাথে **preempt** করা হয়!',
          'Optimality Theorem (সর্বোচ্চ পরীক্ষিত!): নির্দিষ্ট প্রসেস সেটের জন্য **SJF (সকল AT=0) এবং SRTF (ভিন্ন AT)** সর্বনিম্ন সম্ভব **Average Waiting Time** প্রদান করে (provably optimal)!',
          'SJF/SRTF-এর ২টি বাস্তব সীমাবদ্ধতা: (1) ভবিষ্যতের CPU Burst আগে থেকে জানা অসম্ভব — OS **Exponential Averaging** (`τ_(n+1) = α t_n + (1 − α) τ_n`) দিয়ে অনুমান করে। (2) দীর্ঘ প্রসেসগুলোর **Starvation** হতে পারে!'
        ]
      },
      {
        heading: 'Priority Scheduling, Starvation & Aging',
        body: 'সব প্রসেস সমান গুরুত্বপূর্ণ নয় (যেমন কার্নেল/UI কাজ ব্যাকগ্রাউন্ড লগের চেয়ে জরুরি)। Priority Scheduling প্রতিটি প্রসেসকে একটি সংখ্যা দেয় — সাধারণত ছোট সংখ্যা = উচ্চ প্রাধান্য (তবে প্রশ্নের নোট অবশ্যই পড়তে হবে!)।',
        bullets: [
          'Static vs Dynamic Priority: **Static** প্রাধান্য পুরো জীবনকালে বদলায় না (যেমন সিস্টেম থ্রেড)। **Dynamic** প্রাধান্য I/O আচরণ বা অপেক্ষার সময় অনুযায়ী বদলায়।',
          'Preemptive vs Non-Preemptive Priority: Preemptive মডেলে নতুন আসা উচ্চ-প্রাধান্য প্রসেস চলমান নিম্ন-প্রাধান্য প্রসেসকে থামিয়ে দেয়। (দ্রষ্টব্য: **SJF হলো Priority Scheduling-এর বিশেষ রূপ**, যেখানে `priority = 1 / BT`)।',
          'Starvation (Indefinite Blocking): যদি একটানা উচ্চ-প্রাধান্য প্রসেস আসতেই থাকে, তবে একটি নিম্ন-প্রাধান্য প্রসেস **কখনোই CPU না পেয়ে অনন্তকাল অপেক্ষা করতে পারে**!',
          'Aging (একমাত্র ক্লাসিক সমাধান): অপেক্ষমাণ প্রসেসের প্রাধান্য নির্দিষ্ট সময় পরপর ধীরে ধীরে বাড়ানো (যেমন প্রতি ১৫ মিনিটে priority +1 উন্নত করা) — ফলে নিশ্চিতভাবেই সেটি একসময় সর্বোচ্চ প্রাধান্য পেয়ে CPU পাবে!',
          'Priority Inversion (বাস্তব বিপদ — Mars Pathfinder!): একটি উচ্চ-প্রাধান্য প্রসেস `H` একটি লো-প্রাধান্য `L`-এর লকের জন্য অপেক্ষা করে, কিন্তু মধ্যম-প্রাধান্য `M` এসে `L`-কে preempt করে `H`-কে আটকে রাখে! সমাধান: **Priority Inheritance Protocol** (`L` সাময়িকভাবে `H`-এর প্রাধান্য ধার নেয়)।',
          'Tie-Breaking নিয়ম: দুটি প্রসেসের Priority সমান হলে সর্বদা **FCFS** (ছোট Arrival Time, তারপর ছোট PID) ব্যবহার করা হয়।'
        ]
      },
      {
        heading: 'Round Robin (RR) Scheduling & Time Quantum (q) Trade-off',
        body: 'Time-Sharing ও আধুনিক ইন্টারঅ্যাক্টিভ OS-এর মেরুদণ্ড হলো **Round Robin (RR)** — যা FCFS-এর মতোই ন্যায্য, তবে Preemption ও একটি নির্দিষ্ট **Time Quantum (`q`)** যুক্ত করে Starvation সম্পূর্ণ দূর করে।',
        diagram: 'fig-os-cpu-gantt',
        bullets: [
          'RR কার্যপ্রণালি: Ready Queue হলো একটি **Circular FIFO Queue**। চলমান প্রসেস `q` সময় চলে শেষ না হলে সেটিকে preempt করে **Ready Queue-এর একদম শেষে** পাঠানো হয়।',
          'Arrival vs Re-queue Tie-breaking (গুরুত্বপূর্ণ নিয়ম!): একই সময়ে `t`-এ নতুন প্রসেস পৌঁছালে এবং চলমান প্রসেসের quantum শেষ হলে — স্ট্যান্ডার্ড পাঠ্যবইয়ের নিয়ম অনুযায়ী **নতুন আগত প্রসেস আগে Ready Queue-তে ঢোকে**, তারপর preempted প্রসেস পেছনে বসে।',
          '`q → ∞` (অনেক বড় Quantum): প্রতিটি প্রসেস এক কোয়ান্টামেই শেষ হয়ে যায় ⇒ **Round Robin কার্যত FCFS-এ পরিণত হয়!**',
          '`q → 0` (অনেক ছোট Quantum): তাত্ত্বিকভাবে সব প্রসেস সমান্তরালে চলছে মনে হয় (**Processor Sharing**), কিন্তু বাস্তবে **Context Switch Overhead** এত বেড়ে যায় যে CPU কার্যত কোনো উপকারী কাজই করতে পারে না!',
          'Rule of Thumb (Silberschatz): সর্বোত্তম পারফরম্যান্সের জন্য **প্রায় `80%` CPU Burst যেন `q`-এর চেয়ে ছোট বা সমান হয়**, এবং `q` যেন Context Switch সময়ের (`s`) তুলনায় অন্তত `10–100×` বড় হয় (সাধারণত `10 ms – 100 ms`)।',
          'Starvation-Free গ্যারান্টি: যদি Ready Queue-তে `n` টি প্রসেস থাকে, তবে প্রতিটি প্রসেস পরবর্তী CPU স্লট পাওয়ার আগে সর্বোচ্চ **`(n − 1) × q`** সময় অপেক্ষা করবে — তাই **Starvation অসম্ভব!**'
        ]
      },
      {
        heading: 'Multilevel Queue (MLQ) & Multilevel Feedback Queue (MLFQ)',
        body: 'বাস্তব OS-এ ভিন্ন ভিন্ন ধরনের প্রসেস (System, Interactive, Batch) একক কিউতে রাখা কার্যকর নয় — তাই একাধিক কিউ ব্যবহার করে **MLQ** ও **MLFQ** তৈরি হয়।',
        bullets: [
          'Multilevel Queue (MLQ): প্রসেসগুলো স্থায়ীভাবে আলাদা কিউতে ভাগ করা হয় — যেমন (1) System/Real-time (সর্বোচ্চ), (2) Interactive (RR), (3) Batch (FCFS)। কিউগুলোর মধ্যে সাধারণত **Fixed-Priority Preemptive** বা **Time-Slice ভাগ** (যেমন ৮০% FG, ২০% BG) থাকে।',
          'MLQ-এর দুর্বলতা: প্রসেস একবার যে কিউতে ঢোকে, আর কখনো কিউ **বদল করতে পারে না**। ফলে নিম্ন কিউতে **Starvation** হতে পারে যদি উচ্চ কিউ সর্বদা ব্যস্ত থাকে।',
          'Multilevel Feedback Queue (MLFQ — আধুনিক স্ট্যান্ডার্ড!): প্রসেস তার আচরণের (CPU burst ইতিহাস) ওপর ভিত্তি করে **কিউগুলোর মধ্যে ওপরে-নিচে যাতায়াত করতে পারে!**',
          'MLFQ-এর স্বয়ংক্রিয় বুদ্ধিমত্তা: নতুন প্রসেস সর্বোচ্চ প্রাধান্য কিউতে (`q = 8 ms`) ঢোকে। I/O-bound প্রসেস দ্রুত শেষ বা ব্লক করে উচ্চ কিউতেই থাকে (চমৎকার response!)। CPU-bound প্রসেস পুরো `q` খরচ করলে তাকে নিচের কিউতে (`q = 16 ms`, তারপর FCFS) **demote** করা হয়।',
          'Starvation প্রতিরোধ (Priority Boost / Aging): নির্দিষ্ট সময় পরপর নিচের কিউতে পড়ে থাকা সব প্রসেসকে আবার সর্বোচ্চ কিউতে তুলে (**promote/boost**) দেওয়া হয়।',
          'MLFQ কনফিগারেশনের ৫টি প্যারামিটার: কিউ সংখ্যা, প্রতি কিউয়ের শিডিউলিং অ্যালগরিদম, কখন প্রসেস **upgrade (promote)** হবে, কখন **demote** হবে, এবং নতুন প্রসেস কোন কিউতে প্রবেশ করবে।'
        ]
      },
      {
        heading: 'Real-Time Scheduling: Rate Monotonic (RMS) & Earliest Deadline First (EDF)',
        body: 'পর্যায়ক্রমিক (Periodic) রিয়েল-টাইম টাস্কের প্রতিটি ইনস্ট্যান্সের Execution Time `C_i` এবং Period `T_i` (সাধারণত Deadline `D_i = T_i`) থাকে। মোট **CPU Utilization `U = Σ (C_i / T_i)`** দিয়ে schedulability যাচাই করা হয়।',
        bullets: [
          'Rate Monotonic Scheduling (RMS — Static Priority): **ছোট Period = উচ্চ প্রাধান্য** (বেশি ফ্রিকোয়েন্সির কাজ আগে)। এটি সর্বোত্তম **Fixed-Priority** অ্যালগরিদম।',
          'RMS Liu–Layland Sufficient Bound: `n` টি পিরিয়ডিক টাস্ক RMS-এ নিশ্চিতভাবে schedulable হবে যদি `U = Σ(C_i / T_i) ≤ n(2^(1/n) − 1)`। মানগুলো মুখস্থ রাখো: `n=1 → 1.00`, **`n=2 → 0.828`**, **`n=3 → 0.780`**, **`n → ∞ → ln(2) ≈ 0.693`**!',
          'গুরুত্বপূর্ণ ফাঁদ (RMS Bound): যদি `U` হয় `0.780` ও `1.0`-এর মধ্যে (`n=3`), তার মানেই "unschedulable" নয়! Liu-Layland শর্তটি **Sufficient, কিন্তু Necessary নয়** — তখন exact Response-Time Analysis বা timeline চালিয়ে পরীক্ষা করতে হয়।',
          'Earliest Deadline First (EDF — Dynamic Priority): যে টাস্কের **আসন্ন Deadline সবচেয়ে কাছে**, তার প্রাধান্য সবচেয়ে বেশি! প্রতিটি ইভেন্টে প্রাধান্য ডায়নামিকভাবে আপডেট হয়।',
          'EDF Optimal Bound (`100%` CPU!): `n` টি পিরিয়ডিক টাস্ক (যখন `D_i = T_i`) EDF-এ schedulable **if and only if (Necessary & Sufficient)** `U = Σ(C_i / T_i) ≤ 1.0`! তাই EDF তাত্ত্বিকভাবে সর্বদা RMS-কে ছাড়িয়ে যেতে পারে (100% বনাম 69.3%)।',
          'Proportional Share Scheduling: প্রতিটি অ্যাপ্লিকেশনকে মোট `T` শেয়ারের মধ্যে `N` শেয়ার বরাদ্দ করা হয় (`N/T` অংশ CPU) — নতুন কাজের আগে **Admission Control** যাচাই করে যে মোট শেয়ার `T` অতিক্রম করছে না।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Comprehensive Comparison of CPU Scheduling Algorithms',
        headers: ['Algorithm', 'Mode', 'Decision Basis', 'Avg WT', 'Starvation?', 'Key Strength / Flaw'],
        rows: [
          ['FCFS', 'Non-Preemptive', 'Arrival time (FIFO)', 'Often high', 'No', 'Simple; suffers Convoy Effect'],
          ['SJF', 'Non-Preemptive', 'Smallest Burst (BT)', 'Optimal (AT=0)', 'Yes (long jobs)', 'Hard to predict future BT'],
          ['SRTF', 'Preemptive', 'Smallest remaining BT', 'Optimal overall', 'Yes (long jobs)', 'High preemption overhead'],
          ['Priority (NP)', 'Non-Preemptive', 'Highest priority', 'Varies', 'Yes (low prio)', 'Needs Aging to fix starvation'],
          ['Priority (P)', 'Preemptive', 'Highest priority', 'Varies', 'Yes (low prio)', 'Risk of Priority Inversion'],
          ['Round Robin (RR)', 'Preemptive', 'FIFO + quantum q', 'Moderate', 'No (bounded)', 'Fair; q trade-off vs overhead'],
          ['MLQ', 'Mixed (fixed Q)', 'Static process class', 'Class-dependent', 'Yes (low Q)', 'No queue migration allowed'],
          ['MLFQ', 'Preemptive', 'Dynamic burst history', 'Very good', 'No (with aging)', 'Best general-purpose OS design'],
          ['RMS (Real-Time)', 'Preemptive Static', 'Shortest period T_i', 'N/A (deadlines)', 'No if U≤bound', 'Bound ln 2 ≈ 69.3% (n→∞)'],
          ['EDF (Real-Time)', 'Preemptive Dynamic', 'Earliest deadline', 'N/A (deadlines)', 'No if U ≤ 1', 'Optimal 100% CPU utilization']
        ]
      },
      {
        title: 'Table 2.2: Liu–Layland Utilization Bounds for RMS vs EDF (Periodic Tasks, D_i = T_i)',
        headers: ['Task Count (n)', 'RMS Bound n(2^(1/n) − 1)', 'RMS % Limit', 'EDF Bound', 'EDF % Limit', 'Gap (EDF − RMS)'],
        rows: [
          ['n = 1', '1 × (2¹ − 1) = 1.0000', '100.00%', '1.0000', '100.00%', '0.00%'],
          ['n = 2', '2 × (√2 − 1) = 0.8284', '82.84%', '1.0000', '100.00%', '17.16%'],
          ['n = 3', '3 × (2^(1/3) − 1) = 0.7798', '77.98%', '1.0000', '100.00%', '22.02%'],
          ['n = 4', '4 × (2^(1/4) − 1) = 0.7568', '75.68%', '1.0000', '100.00%', '24.32%'],
          ['n = 5', '5 × (2^(1/5) − 1) = 0.7435', '74.35%', '1.0000', '100.00%', '25.65%'],
          ['n = 10', '10 × (2^(1/10) − 1) = 0.7177', '71.77%', '1.0000', '100.00%', '28.23%'],
          ['n = 100', '0.6956', '69.56%', '1.0000', '100.00%', '30.44%'],
          ['n → ∞', 'ln(2) ≈ 0.6931', '69.31%', '1.0000', '100.00%', '30.69%']
        ]
      },
      {
        title: 'Table 2.3: Scheduling Metrics, Formulas & Classic Exam Hazards',
        headers: ['Metric / Concept', 'Exact Formula', 'Goal', 'Non-Preemptive Note', 'Preemptive Note', 'Common Student Trap'],
        rows: [
          ['Turnaround Time (TAT)', 'CT − AT', 'Minimize', 'Finish minus Arrival', 'Includes preempt gaps', 'Using CT alone when AT ≠ 0'],
          ['Waiting Time (WT)', 'TAT − BT', 'Minimize', 'Start − AT', 'Sum of all ready waits', 'Forgetting multiple segments'],
          ['Response Time (RT)', 'First Start − AT', 'Minimize', 'Always equals WT', 'Often much smaller than WT', 'Confusing RT with TAT/CT'],
          ['Throughput', 'n / (max CT − min AT)', 'Maximize', 'Ignore idle if asked', 'Overhead reduces slightly', 'Ignoring initial idle time'],
          ['CPU Utilization', 'Busy Time / Total Time', 'Maximize', '100% if no idle gaps', 'Drops with switch cost s', 'Mixing ms and seconds'],
          ['Max Wait in RR', '(n − 1) × q', 'Bound wait', 'N/A', 'Starvation strictly impossible', 'Using n × q instead of (n−1)q'],
          ['Burst Prediction', 'α·t_n + (1−α)·τ_n', 'Estimate BT', 'α=1 uses last burst only', 'α=0 ignores recent burst', 'Reversing α and (1−α)'],
          ['Priority Inversion', 'H waits on L via M', 'Prevent', 'N/A', 'Fixed by Priority Inheritance', 'Confusing with Deadlock']
        ]
      }
    ],
    formulas: [
      {
        name: 'Turnaround Time (TAT)',
        eq: 'TAT_i = CT_i − AT_i',
        note: 'Total time from process arrival in Ready Queue until final completion.'
      },
      {
        name: 'Waiting Time (WT)',
        eq: 'WT_i = TAT_i − BT_i = CT_i − AT_i − BT_i',
        note: 'Total time spent waiting in Ready Queue; always ≥ 0 (verify arithmetic using this invariant!).'
      },
      {
        name: 'Response Time (RT)',
        eq: 'RT_i = First_Start_i − AT_i',
        note: 'Time until the process FIRST receives CPU; equals WT_i in all Non-Preemptive algorithms.'
      },
      {
        name: 'Exponential Averaging (SJF Burst Prediction)',
        eq: 'τ_(n+1) = α · t_n + (1 − α) · τ_n   (0 ≤ α ≤ 1)',
        note: 't_n = actual most recent burst, τ_n = previous estimate; commonly α = 0.5.'
      },
      {
        name: 'Round Robin Bounded Maximum Wait Time',
        eq: 'WT_max_turn = (n − 1) × q',
        note: 'With n processes in Ready Queue and quantum q, no process waits longer than (n − 1)q before its next turn.'
      },
      {
        name: 'CPU Utilization from Gantt Chart',
        eq: 'Util = [[Total_Busy_Time|Total_Schedule_Length]] × 100%',
        note: 'Subtract any CPU idle intervals from Total_Schedule_Length (makespan) to get Total_Busy_Time.'
      },
      {
        name: 'Periodic Real-Time CPU Utilization',
        eq: 'U = Σ [[C_i|T_i]]',
        note: 'C_i = worst-case execution time (WCET), T_i = period of task i (assuming deadline D_i = T_i).'
      },
      {
        name: 'RMS Liu–Layland Sufficient Bound',
        eq: 'U ≤ n (2^(1/n) − 1)   →   ln(2) ≈ 0.693 as n → ∞',
        note: 'Sufficient (NOT necessary) condition for Rate Monotonic Scheduling.'
      },
      {
        name: 'EDF Exact Schedulability Test (D_i = T_i)',
        eq: 'U = Σ [[C_i|T_i]] ≤ 1.0',
        note: 'Both necessary and sufficient condition for Earliest Deadline First on a single processor.'
      },
      {
        name: 'Average Waiting & Turnaround Time',
        eq: 'Avg_WT = [[Σ WT_i|n]]   |   Avg_TAT = [[Σ TAT_i|n]]',
        note: 'Golden check: Avg_TAT − Avg_WT = (Σ BT_i) / n always holds for any valid schedule!'
      }
    ],
    workedExamples: [
      {
        title: 'Example 2.1: FCFS Convoy Effect vs SJF Order (Classic Silberschatz)',
        problem: 'Three processes arrive simultaneously at `AT = 0`: `P₁ (BT = 24 ms)`, `P₂ (BT = 3 ms)`, `P₃ (BT = 3 ms)`. Calculate Average Waiting Time and Average Turnaround Time under (a) FCFS in order `P₁, P₂, P₃`, and (b) SJF order `P₂, P₃, P₁`.',
        steps: `Part (a) — FCFS (P₁ → P₂ → P₃):
Gantt: \`| P₁ (0–24) | P₂ (24–27) | P₃ (27–30) |\`
• CT: P₁ = 24, P₂ = 27, P₃ = 30
• TAT = CT − 0: 24, 27, 30 ⇒ Avg TAT = [[24 + 27 + 30|3]] = [[81|3]] = ==27.0 ms==
• WT = TAT − BT: P₁ = 0, P₂ = 24, P₃ = 27 ⇒ Avg WT = [[0 + 24 + 27|3]] = [[51|3]] = ==17.0 ms==

Part (b) — SJF (P₂ → P₃ → P₁):
Gantt: \`| P₂ (0–3) | P₃ (3–6) | P₁ (6–30) |\`
• CT: P₂ = 3, P₃ = 6, P₁ = 30
• TAT: P₂ = 3, P₃ = 6, P₁ = 30 ⇒ Avg TAT = [[3 + 6 + 30|3]] = [[39|3]] = ==13.0 ms==
• WT: P₂ = 0, P₃ = 3, P₁ = 6 ⇒ Avg WT = [[0 + 3 + 6|3]] = [[9|3]] = ==3.0 ms==

Check Invariant: Avg_TAT − Avg_WT = 27 − 17 = 10 = 13 − 3 = (24+3+3)/3 ✓
Conclusion: Convoy Effect দূর করায় Avg WT **17 ms → 3 ms** (82.4% কমেছে!)।

Answer: FCFS Avg WT = ==17.0 ms==; SJF Avg WT = ==3.0 ms==`,
        shortcut: 'সবার AT=0 হলে যাচাই সূত্র: **`Avg_TAT − Avg_WT = Avg_BT`**! এখানে `Avg_BT = 10 ms` — উত্তর মিললে বুঝবে Gantt একদম নির্ভুল!'
      },
      {
        title: 'Example 2.2: SJF (Non-Preemptive) vs SRTF (Preemptive) with Different Arrivals',
        problem: 'Given: `P₁ (AT=0, BT=8)`, `P₂ (AT=1, BT=4)`, `P₃ (AT=2, BT=9)`, `P₄ (AT=3, BT=5)`. Compare Average WT, Average TAT, and Average RT for (a) Non-Preemptive SJF and (b) Preemptive SRTF.',
        steps: `Part (a) — SJF (Non-Preemptive):
• t=0: Only \`P₁\` available → runs \`0–8\` (CT₁=8).
• t=8: All arrived (\`P₂=4, P₄=5, P₃=9\`) → run \`P₂ (8–12)\`, \`P₄ (12–17)\`, \`P₃ (17–26)\`.
• TAT = CT − AT: P₁=8−0=8, P₂=12−1=11, P₃=26−2=24, P₄=17−3=14
  Avg TAT = [[8 + 11 + 24 + 14|4]] = [[57|4]] = ==14.25 ms==
• WT = TAT − BT: P₁=0, P₂=7, P₃=15, P₄=9
  Avg WT = [[0 + 7 + 15 + 9|4]] = [[31|4]] = ==7.75 ms==

Part (b) — SRTF (Preemptive SJF):
• \`0–1\`: \`P₁\` runs (rem 7). At t=1, \`P₂\` arrives (4 < 7) → **preempt!**
• \`1–5\`: \`P₂\` finishes (CT₂=5). At t=5, rem: \`P₁=7, P₄=5, P₃=9\` → pick \`P₄\`.
• \`5–10\`: \`P₄\` finishes (CT₄=10). Pick \`P₁\` (7 < 9).
• \`10–17\`: \`P₁\` finishes (CT₁=17).
• \`17–26\`: \`P₃\` finishes (CT₃=26).
• TAT: P₁=17, P₂=4, P₃=24, P₄=7 ⇒ Avg TAT = [[52|4]] = ==13.0 ms==
• WT: P₁=9, P₂=0, P₃=15, P₄=2 ⇒ Avg WT = [[26|4]] = ==6.5 ms==
• RT (First Start − AT): P₁=0, P₂=0, P₃=15, P₄=2 ⇒ Avg RT = [[17|4]] = ==4.25 ms==

Answer: SJF Avg WT = ==7.75 ms==; SRTF Avg WT = ==6.5 ms== (Optimal!)`,
        shortcut: 'SRTF-এ শুধু **নতুন প্রসেস আসার সময়গুলোতে** preemption চেক করো (এখানে t=1, 2, 3)! অন্য সময় কখনোই running প্রসেস preempt হবে না।'
      },
      {
        title: 'Example 2.3: Round Robin (q = 4 ms, All AT = 0)',
        problem: 'For `P₁ (BT = 24 ms)`, `P₂ (BT = 3 ms)`, `P₃ (BT = 3 ms)` all arriving at `t = 0`, compute CT, TAT, WT, and RT using Round Robin with quantum `q = 4 ms`.',
        steps: `Step 1 (Gantt Chart, q = 4):
\`| P₁(0–4) | P₂(4–7) | P₃(7–10) | P₁(10–14) | P₁(14–18) | P₁(18–22) | P₁(22–26) | P₁(26–30) |\`

Step 2 (Metrics per Process):
• \`P₁\`: CT = 30, TAT = 30, WT = 30 − 24 = 6, RT = 0
• \`P₂\`: CT = 7, TAT = 7, WT = 7 − 3 = 4, RT = 4
• \`P₃\`: CT = 10, TAT = 10, WT = 10 − 3 = 7, RT = 7

Step 3 (Averages):
• Avg TAT = [[30 + 7 + 10|3]] = [[47|3]] = ==15.67 ms==
• Avg WT = [[6 + 4 + 7|3]] = [[17|3]] = ==5.67 ms==
• Avg RT = [[0 + 4 + 7|3]] = [[11|3]] = ==3.67 ms==

Check Invariant: 15.67 − 5.67 = 10.00 = Avg_BT ✓

Answer: Avg TAT = ==15.67 ms==, Avg WT = ==5.67 ms==, Avg RT = ==3.67 ms==`,
        shortcut: 'FCFS-এ গড় WT ছিল **17.0 ms**; RR (`q=4`) করায় নেমে এলো **5.67 ms**-এ — বড় প্রসেস থাকলেও ছোট প্রসেসগুলো দ্রুত শেষ হয়ে যায়!'
      },
      {
        title: 'Example 2.4: Round Robin with Staggered Arrivals (q = 2 ms) — Ready Queue Trace',
        problem: 'Given: `P₁ (AT=0, BT=5)`, `P₂ (AT=1, BT=4)`, `P₃ (AT=2, BT=2)`, `P₄ (AT=4, BT=1)`. Using Round Robin with `q = 2 ms` (new arrivals enter the Ready Queue BEFORE a preempted process at the same timestamp), find Avg TAT, Avg WT, and Avg RT.',
        steps: `Step 1 (Ready Queue & Gantt Trace):
• t=0: Q = [P₁]. Run \`P₁ (0–2)\`, rem=3. Arrivals in (0,2]: \`P₂(1), P₃(2)\`. Re-queue \`P₁\` ⇒ Q = [P₂, P₃, P₁].
• t=2: Run \`P₂ (2–4)\`, rem=2. Arrival at t=4: \`P₄(4)\`. Re-queue \`P₂\` ⇒ Q = [P₃, P₁, P₄, P₂].
• t=4: Run \`P₃ (4–6)\`, rem=0 (**CT₃=6**). Q = [P₁, P₄, P₂].
• t=6: Run \`P₁ (6–8)\`, rem=1. Re-queue \`P₁\` ⇒ Q = [P₄, P₂, P₁].
• t=8: Run \`P₄ (8–9)\`, rem=0 (**CT₄=9**). Q = [P₂, P₁].
• t=9: Run \`P₂ (9–11)\`, rem=0 (**CT₂=11**). Q = [P₁].
• t=11: Run \`P₁ (11–12)\`, rem=0 (**CT₁=12**).

Step 2 (Metrics Table):
• P₁: CT=12, TAT=12, WT=7, RT=0
• P₂: CT=11, TAT=10, WT=6, RT=2−1=1
• P₃: CT=6, TAT=4, WT=2, RT=4−2=2
• P₄: CT=9, TAT=5, WT=4, RT=8−4=4

Step 3 (Averages):
• Avg TAT = [[12 + 10 + 4 + 5|4]] = [[31|4]] = ==7.75 ms==
• Avg WT = [[7 + 6 + 2 + 4|4]] = [[19|4]] = ==4.75 ms==
• Avg RT = [[0 + 1 + 2 + 4|4]] = [[7|4]] = ==1.75 ms==

Check: Avg_TAT − Avg_WT = 7.75 − 4.75 = 3.00 = (5+4+2+1)/4 ✓

Answer: Avg TAT = ==7.75 ms==, Avg WT = ==4.75 ms==, Avg RT = ==1.75 ms==`,
        shortcut: 'পরীক্ষায় RR-এর একমাত্র ভুল হয় Ready Queue আপডেট ক্রমে! সর্বদা খাতার পাশে `Q = [...]` লিখে আগে নতুন প্রসেস ঢোকাও, পরে preempted প্রসেস বসাও।'
      },
      {
        title: 'Example 2.5: Real-Time Schedulability Test — RMS vs EDF',
        problem: 'Test whether the following two periodic task sets (`D_i = T_i`) are guaranteed schedulable under RMS (Liu–Layland bound) and EDF:\nSet A: `τ₁(C=1, T=4)`, `τ₂(C=2, T=5)`.\nSet B: `τ₁(C=1, T=4)`, `τ₂(C=2, T=6)`, `τ₃(C=3, T=10)`.',
        steps: `Set A (n = 2):
• Total Utilization: U = [[1|4]] + [[2|5]] = 0.25 + 0.40 = ==0.65==
• RMS Bound (n=2): 2(2^(1/2) − 1) = ==0.8284==
  Since 0.65 ≤ 0.8284 ⇒ **Guaranteed Schedulable under RMS ✓**
• EDF Bound: 0.65 ≤ 1.0 ⇒ **Guaranteed Schedulable under EDF ✓**

Set B (n = 3):
• Total Utilization: U = [[1|4]] + [[2|6]] + [[3|10]] = 0.25 + 0.3333 + 0.30 = ==0.8833==
• RMS Bound (n=3): 3(2^(1/3) − 1) = ==0.7798==
  Since 0.8833 > 0.7798 ⇒ **RMS LL Test Inconclusive** (exact response-time check required; do NOT blindly say impossible!)
• EDF Bound: 0.8833 ≤ 1.0 ⇒ **Guaranteed Schedulable under EDF ✓**

Answer: Set A: ==RMS & EDF both YES==; Set B: ==RMS inconclusive, EDF YES==`,
        shortcut: 'তিনটি RMS বাউন্ড মুখস্থ রাখো: **`n=2: 0.828`**, **`n=3: 0.780`**, **`n→∞: 0.693`**! আর EDF সর্বদা **`1.000`**।'
      }
    ],
    setterTraps: [
      'Trap 1 (Using CT as TAT When AT ≠ 0): TAT = CT − AT, কখনোই শুধু CT নয়! কেবল সব প্রসেস t = 0-তে এলেই TAT = CT হয়।',
      'Trap 2 (Confusing Preemption Arrival Order in RR): একই টাইমস্ট্যাম্পে নতুন প্রসেস Arrival ও চলমান প্রসেসের Quantum expiry ঘটলে নতুন প্রসেস আগে Ready Queue-তে বসবে!',
      'Trap 3 (Calling U > RMS Bound "Definitely Unschedulable"): Liu-Layland বাউন্ড কেবল Sufficient, Necessary নয়! U = 0.88 (n=3) RMS-এ inconclusive — তবে U > 1.0 হলে সব অ্যালগরিদমেই (single core) অসম্ভব!',
      'Trap 4 (Priority Number Convention): বেশিরভাগ পাঠ্যবইয়ে (Silberschatz) ছোট সংখ্যা = উচ্চ প্রাধান্য, কিন্তু কিছু প্রশ্নে বলা থাকে "higher number = higher priority" — প্রশ্ন না পড়ে শুরু কোরো না!',
      'Trap 5 (Confusing RT with WT in Preemptive Scheduling): Non-Preemptive-এ RT = WT, কিন্তু SRTF ও Round Robin-এ প্রসেস মাঝপথে থেমে আবার চলে বলে RT < WT হতে পারে!',
      'Trap 6 (RMS vs EDF Priority Type): RMS হলো Static (Period-ভিত্তিক) Priority; EDF হলো Dynamic (Deadline-ভিত্তিক) Priority — EDF-এ 100% CPU ব্যবহার করা যায়!'
    ],
    uncommonFramework: `Uncommon CPU Scheduling Numerical Attack Framework (BB AP / Combined Bank IT / BUET CSE Written):
1. Check Conventions First: Verify preemption rule (P vs NP), priority direction (lower# = higher?), RR quantum q, and tie-breaking rule (AT → PID).
2. Draw a Clean Gantt Chart: Explicitly mark CPU idle gaps (e.g., 0–1 IDLE) and for SRTF/RR maintain a live remaining-time / Ready Queue log underneath.
3. Compute Per-Process Table: Columns = PID | AT | BT | CT | TAT (CT−AT) | WT (TAT−BT) | RT (FirstStart−AT).
4. Run the Golden Invariant Check: Confirm WT_i ≥ 0 for EVERY process, and confirm Avg_TAT − Avg_WT = (Σ BT_i) / n!
5. For Real-Time Questions: Compute U = Σ(C_i/T_i) first; compare vs 1.0 (EDF) and n(2^(1/n)−1) (RMS), clearly calling out "inconclusive" when bound < U ≤ 1.`,
    mcqs: [
      {
        q: 'Which CPU scheduling algorithm is provably optimal in minimizing Average Waiting Time for a given set of processes arriving simultaneously?',
        options: ['FCFS', 'SJF (Shortest Job First)', 'Round Robin', 'Priority Scheduling'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==SJF== (এবং ভিন্ন Arrival Time হলে **SRTF**) গাণিতিকভাবে সর্বনিম্ন গড় Waiting Time দেয়।'
      },
      {
        q: 'The "Convoy Effect" — where many short processes get stuck waiting behind one very long CPU-bound process — is a classic drawback of:',
        options: ['SJF', 'SRTF', 'FCFS', 'Round Robin'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==FCFS== Non-Preemptive হওয়ায় দীর্ঘ প্রসেস আগে ঢুকলে পেছনের সব ছোট প্রসেস আটকে যায় (**Convoy Effect**)।'
      },
      {
        q: 'Which technique is standardly used to prevent Starvation (indefinite blocking) in Priority Scheduling?',
        options: ['Convoy packing', 'Aging', 'Thrashing', 'Belady filtering'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Aging== অপেক্ষমাণ প্রসেসের প্রাধান্য সময়ের সাথে ধীরে ধীরে বাড়ায়, ফলে সেটি একসময় নিশ্চিতভাবে CPU পায়।'
      },
      {
        q: 'If the time quantum `q` in Round Robin scheduling is made extremely large (`q → ∞`), Round Robin behaves identically to:',
        options: ['SJF', 'SRTF', 'FCFS', 'EDF'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'কোয়ান্টাম অনেক বড় হলে কোনো প্রসেসই preempt হয় না — তাই RR সরাসরি ==FCFS==-এ পরিণত হয়।'
      },
      {
        q: 'What is the maximum time a process in a Ready Queue of `n` processes waits before getting its next CPU turn under Round Robin with quantum `q`?',
        options: ['n × q', '(n − 1) × q', 'q / n', '(n + 1) × q'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'বাকি `(n − 1)` টি প্রসেস সর্বোচ্চ `q` সময় করে চলবে — তাই সর্বোচ্চ অপেক্ষা ==`(n − 1) × q`== (Starvation অসম্ভব)।'
      },
      {
        q: 'Three processes at `AT = 0` have burst times `P₁ = 24, P₂ = 3, P₃ = 3`. What is the Average Waiting Time under FCFS (`P₁, P₂, P₃`)?',
        options: ['3 ms', '10 ms', '17 ms', '27 ms'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'WT: `P₁ = 0, P₂ = 24, P₃ = 27` ⇒ গড় = `(0 + 24 + 27)/3 = 51/3` = ==17 ms==।'
      },
      {
        q: 'Using the same processes (`P₁=24, P₂=3, P₃=3`, all `AT=0`), what is the Average Waiting Time under SJF?',
        options: ['0 ms', '3 ms', '5.67 ms', '10 ms'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'ক্রম `P₂ → P₃ → P₁`: WT = `0, 3, 6` ⇒ গড় = `(0 + 3 + 6)/3` = ==3 ms==।'
      },
      {
        q: 'For `P₁(AT=0, BT=8), P₂(AT=1, BT=4), P₃(AT=2, BT=9), P₄(AT=3, BT=5)`, what is the Average Waiting Time under Preemptive SRTF?',
        options: ['4.25 ms', '6.5 ms', '7.75 ms', '13.0 ms'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'SRTF CT: `P₁=17, P₂=5, P₃=26, P₄=10` ⇒ WT = `9, 0, 15, 2` ⇒ গড় = `26/4` = ==6.5 ms==।'
      },
      {
        q: 'Which formula always relates Turnaround Time (TAT), Completion Time (CT), Arrival Time (AT), Waiting Time (WT), and Burst Time (BT)?',
        options: ['WT = CT − BT', 'TAT = CT + AT', 'WT = CT − AT − BT', 'RT = CT − AT'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`TAT = CT − AT` এবং `WT = TAT − BT`, সুতরাং ==`WT = CT − AT − BT`==।'
      },
      {
        q: 'In Exponential Averaging for SJF burst prediction `τ_(n+1) = α·t_n + (1−α)·τ_n`, if `α = 0`, what happens?',
        options: ['Only the most recent actual burst is used', 'Recent actual history is completely ignored', 'Prediction equals actual burst', 'Average is computed evenly'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`α = 0` হলে `τ_(n+1) = τ_n` — অর্থাৎ ==সাম্প্রতিক প্রকৃত বার্স্ট সম্পূর্ণ উপেক্ষা== করা হয়।'
      },
      {
        q: 'Which scheduling algorithm solves the rigidity of Multilevel Queue (MLQ) by allowing processes to migrate between priority queues based on CPU burst behavior?',
        options: ['FCFS', 'Multilevel Feedback Queue (MLFQ)', 'EDF', 'Static Priority'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==MLFQ== I/O-bound প্রসেসকে ওপরে রাখে এবং CPU-bound প্রসেসকে নিচের কিউতে পাঠায় (dynamic queue migration)।'
      },
      {
        q: 'What is the asymptotic Liu–Layland CPU utilization bound for Rate Monotonic Scheduling (RMS) as the number of periodic tasks `n → ∞`?',
        options: ['50.0%', '69.3% (ln 2)', '82.8%', '100.0%'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`n → ∞` হলে `n(2^(1/n) − 1) → ln(2)` ≈ ==69.3%==।'
      },
      {
        q: 'For `n = 2` periodic real-time tasks, what is the maximum guaranteed utilization under RMS (Liu–Layland bound)?',
        options: ['0.693', '0.780', '0.828', '1.000'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`n = 2`: `2(√2 − 1) = 2(0.4142)` = ==0.8284 (82.8%)==।'
      },
      {
        q: 'Which Real-Time scheduling algorithm achieves up to 100% CPU utilization on a single processor when task deadlines equal their periods (`D_i = T_i`)?',
        options: ['Rate Monotonic (RMS)', 'Earliest Deadline First (EDF)', 'Round Robin', 'FCFS'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==EDF== (Dynamic Priority) শর্ত `Σ(C_i/T_i) ≤ 1.0` মেনে ১০০% পর্যন্ত CPU ব্যবহার করে schedulable রাখতে পারে।'
      },
      {
        q: 'Three periodic tasks have `(C, T)` = `(1, 4), (2, 6), (3, 10)`. What is their total CPU utilization `U`?',
        options: ['0.650', '0.780', '0.883', '1.050'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`U = 1/4 + 2/6 + 3/10 = 0.25 + 0.3333 + 0.30` = ==0.8833 (88.3%)==।'
      },
      {
        q: 'In which type of scheduling is Response Time (RT) guaranteed to equal Waiting Time (WT) for every process?',
        options: ['Round Robin', 'SRTF', 'All Non-Preemptive algorithms', 'EDF'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Non-Preemptive== অ্যালগরিদমে প্রসেস একবার শুরু হলে শেষ না হওয়া পর্যন্ত থামে না, তাই `First Start − AT = WT`।'
      },
      {
        q: 'Which problem occurs when a high-priority task is blocked by a low-priority task holding a lock, while a medium-priority task continuously preempts the low-priority task?',
        options: ['Convoy Effect', 'Priority Inversion', 'Belady’s Anomaly', 'Thrashing'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'এটি বিখ্যাত ==Priority Inversion== (Mars Pathfinder ঘটনা!) — সমাধান হলো **Priority Inheritance Protocol**।'
      },
      {
        q: 'If `t_n = 10 ms`, `τ_n = 6 ms`, and smoothing factor `α = 0.5`, what is the next predicted CPU burst `τ_(n+1)`?',
        options: ['6 ms', '7 ms', '8 ms', '10 ms'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`τ_(n+1) = 0.5(10) + 0.5(6) = 5 + 3` = ==8 ms==।'
      },
      {
        q: 'Which scheduling algorithm is a special case of Priority Scheduling where priority is inversely proportional to the predicted next CPU burst?',
        options: ['FCFS', 'Round Robin', 'SJF', 'MLQ'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==SJF== হলো Priority Scheduling-এর বিশেষ রূপ যেখানে **সবচেয়ে ছোট predicted BT = সর্বোচ্চ প্রাধান্য**।'
      },
      {
        q: 'What does a Dispatcher do immediately after the CPU Scheduler selects the next process?',
        options: ['Performs page replacement on disk', 'Saves/restores context, switches to user mode, and jumps to PC', 'Computes Banker’s safe sequence', 'Compiles the C program'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Dispatcher== Context Switch সম্পন্ন করে, Mode Bit `1` (User) করে এবং নির্বাচিত প্রসেসের PC-তে জাম্প করে।'
      }
    ],
    written: [
      {
        q: 'Given four processes: P1 (AT=0, BT=8), P2 (AT=1, BT=4), P3 (AT=2, BT=9), P4 (AT=3, BT=5). Draw Gantt charts and calculate Average Turnaround Time and Average Waiting Time for both Non-Preemptive SJF and Preemptive SRTF.',
        marks: 10,
        diagram: 'fig-os-cpu-gantt',
        framework: '1. SJF (NP) Gantt + table (CT, TAT, WT) | 2. SRTF (P) Gantt + preemption steps + table | 3. Verify Avg_TAT − Avg_WT = Avg_BT.',
        modelAnswer: `Step 1 (Non-Preemptive SJF):
Gantt: \`| P1 (0–8) | P2 (8–12) | P4 (12–17) | P3 (17–26) |\`
• P1: CT=8, TAT=8−0=8, WT=8−8=0
• P2: CT=12, TAT=12−1=11, WT=11−4=7
• P3: CT=26, TAT=26−2=24, WT=24−9=15
• P4: CT=17, TAT=17−3=14, WT=14−5=9
• Avg TAT = [[57|4]] = ==14.25 ms== | Avg WT = [[31|4]] = ==7.75 ms==

Step 2 (Preemptive SRTF):
Gantt: \`| P1 (0–1) | P2 (1–5) | P4 (5–10) | P1 (10–17) | P3 (17–26) |\`
• P1: CT=17, TAT=17, WT=9
• P2: CT=5, TAT=4, WT=0
• P3: CT=26, TAT=24, WT=15
• P4: CT=10, TAT=7, WT=2
• Avg TAT = [[52|4]] = ==13.00 ms== | Avg WT = [[26|4]] = ==6.50 ms==

Step 3 (Invariant Check):
Avg_BT = (8+4+9+5)/4 = 6.50 ms; SJF: 14.25 − 7.75 = 6.50 ✓; SRTF: 13.00 − 6.50 = 6.50 ✓`
      },
      {
        q: 'Compute the Gantt chart, CT, TAT, WT, and RT for Round Robin (`q = 2 ms`) on P1(AT=0, BT=5), P2(AT=1, BT=4), P3(AT=2, BT=2), P4(AT=4, BT=1). Clearly explain the trade-off of choosing `q` too small vs too large.',
        marks: 10,
        framework: '1. Ready Queue step-by-step trace | 2. Gantt chart & per-process metrics | 3. Trade-off analysis for q→0 and q→∞.',
        modelAnswer: `Step 1 (Gantt Chart, q = 2 ms):
\`| P1(0–2) | P2(2–4) | P3(4–6) | P1(6–8) | P4(8–9) | P2(9–11) | P1(11–12) |\`
(একই সময়ে নতুন আগত প্রসেস আগে Ready Queue-তে যুক্ত হয়েছে, তারপর preempted প্রসেস।)

Step 2 (Metrics):
• P1: CT=12, TAT=12, WT=7, RT=0
• P2: CT=11, TAT=10, WT=6, RT=1
• P3: CT=6, TAT=4, WT=2, RT=2
• P4: CT=9, TAT=5, WT=4, RT=4
• Avg TAT = [[31|4]] = ==7.75 ms== | Avg WT = [[19|4]] = ==4.75 ms== | Avg RT = [[7|4]] = ==1.75 ms==

Step 3 (Quantum q Trade-off):
• **\`q\` খুব বড় হলে (\`q → ∞\`):** কোনো preemption হয় না ⇒ RR কার্যত **FCFS**-এ রূপান্তরিত হয় ও Convoy Effect দেখা দেয়।
• **\`q\` খুব ছোট হলে (\`q → 0\`):** Context Switch overhead আকাশচুম্বী হয়, CPU-এর বেশিরভাগ সময় PCB/TLB সুইচে নষ্ট হয়।
• **সর্বোত্তম নিয়ম:** প্রায় **80% CPU burst** যেন \`q\`-এর মধ্যে শেষ হয় এবং \`q ≫ s\` (context switch time)।`
      },
      {
        q: 'Explain Starvation, Aging, and Priority Inversion (with a concrete 3-task example). How does the Multilevel Feedback Queue (MLFQ) combine fairness, fast response time, and starvation prevention?',
        marks: 8,
        framework: '1. Define Starvation & Aging | 2. Explain H–M–L Priority Inversion & Priority Inheritance fix | 3. MLFQ demotion + priority boost.',
        modelAnswer: `Step 1 (Starvation & Aging):
• **Starvation:** নিম্ন-প্রাধান্য প্রসেস দীর্ঘক্ষণ উচ্চ-প্রাধান্য প্রসেসের চাপে কখনো CPU না পাওয়া।
• **Aging:** অপেক্ষার সময় বাড়লে প্রসেসের প্রাধান্য ক্রমান্বয়ে বাড়িয়ে দেওয়া — এতে নিশ্চিতভাবেই CPU মেলে।

Step 2 (Priority Inversion):
ধরি তিনটি টাস্ক: \`H\` (High), \`M\` (Medium), \`L\` (Low)। \`L\` একটি Mutex ধরে আছে; \`H\` সেই লকের অপেক্ষায় ব্লক হয়। ঠিক তখনই \`M\` (যার লক দরকার নেই) এসে \`L\`-কে preempt করে দীর্ঘক্ষণ চলে — ফলে পরোক্ষভাবে **\`M\` আটকে রাখে \`H\`-কে**! সমাধান: **Priority Inheritance** (\`L\` লক ছাড়া পর্যন্ত সাময়িকভাবে \`H\`-এর প্রাধান্য পায়)।

Step 3 (MLFQ ডিজাইন):
• নতুন প্রসেস সর্বোচ্চ কিউতে (\`q = 8 ms\`) ঢোকে → I/O-bound/interactive কাজ দ্রুত সাড়া পায়।
• পুরো \`q\` শেষ করলে প্রসেস নিচের কিউতে (\`q = 16 ms\`, পরে FCFS) **demote** হয়।
• নির্দিষ্ট বিরতিতে নিচের কিউয়ের সবাইকে ওপরে তুলে (**Priority Boost/Aging**) Starvation দূর করা হয়।`
      },
      {
        q: 'Differentiate between Rate Monotonic Scheduling (RMS) and Earliest Deadline First (EDF). Test the schedulability of tasks T1(C=1, T=4), T2(C=2, T=6), T3(C=3, T=10) under both algorithms using exact utilization formulas.',
        marks: 8,
        framework: '1. Static vs Dynamic priority & bound formulas | 2. Compute U = Σ(C_i/T_i) | 3. Interpret RMS inconclusive vs EDF guaranteed.',
        modelAnswer: `Step 1 (RMS vs EDF):
• **RMS:** Static Priority (ছোট Period = উচ্চ প্রাধান্য)। Sufficient bound: \`U ≤ n(2^(1/n) − 1)\` (n→∞ এ \`ln 2 ≈ 69.3%\`)।
• **EDF:** Dynamic Priority (আসন্ন Deadline সবচেয়ে কাছে = উচ্চ প্রাধান্য)। Necessary & Sufficient bound (\`D_i = T_i\`): ==\`U ≤ 1.0 (100%)\`==।

Step 2 (Utilization Calculation):
U = [[1|4]] + [[2|6]] + [[3|10]] = 0.25 + 0.3333 + 0.30 = ==0.8833 (88.33%)==

Step 3 (Schedulability Decision):
• **RMS (n = 3):** Bound = \`3(2^(1/3) − 1) = 0.7798\`। যেহেতু \`0.8833 > 0.7798\`, তাই Liu–Layland টেস্টে ==Inconclusive== (সরাসরি unschedulable বলা যাবে না; Response-Time Analysis প্রয়োজন)।
• **EDF:** যেহেতু \`0.8833 ≤ 1.000\`, তাই **==নিশ্চিতভাবেই Schedulable ✓==**।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: Process Synchronization, Semaphores, Monitors & Deadlocks
  // =========================================================================
  {
    id: 'it-os-ch3-sync-semaphores-deadlock',
    title: 'Chapter 3: Process Synchronization, Semaphores, Monitors, Classic Problems & Deadlocks (Banker’s)',
    textbook: 'Silberschatz, Galvin & Gagne • Tanenbaum • Stallings • BB AP, Combined Bank IT, BIBM & BUET CSE Govt IT',
    basicsBn: 'মাল্টিপ্রোগ্রামিং ও মাল্টিথ্রেডিং পরিবেশে একাধিক প্রসেস একই সাথে শেয়ার্ড ডেটা (যেমন ব্যাংক অ্যাকাউন্ট ব্যালেন্স বা বাফার) পরিবর্তন করলে তৈরি হয় Race Condition! এই অধ্যায়ে Critical Section সমস্যার ৩টি আবশ্যিক শর্ত (Mutual Exclusion, Progress, Bounded Waiting), Peterson’s Algorithm ও হার্ডওয়্যার Atomic নির্দেশ (TAS/CAS), Mutex বনাম Semaphore (P/V), Monitors, তিনটি ক্লাসিক সমস্যা (Producer–Consumer, Readers–Writers, Dining Philosophers), এবং পরীক্ষার সবচেয়ে নিশ্চিত লিখিত অংশ — Deadlock-এর ৪টি Coffman শর্ত, Resource Allocation Graph (RAG), Deadlock Prevention, Banker’s Safety Algorithm (Need = Max − Allocation), Detection ও Recovery সম্পূর্ণ গাণিতিক ও অ্যালগরিদমিক নির্ভুলতাসহ সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Race Condition, Critical Section & 3 Mandatory Requirements',
        body: 'ব্যাংকিং ট্রানজ্যাকশনের `balance = balance + 500` কোডটি অ্যাসেম্বলিতে ৩টি নির্দেশে (`LOAD`, `ADD`, `STORE`) ভাঙে। মাঝপথে Context Switch হলে উভয় প্রসেসের ফলাফল উল্টে যেতে পারে — একেই **Race Condition** বলে। এর সমাধান হলো **Critical Section (CS)** সুরক্ষা।',
        bullets: [
          'Critical Section কাঠামো: (1) **Entry Section** (অনুমতি চাওয়া), (2) **Critical Section** (শেয়ার্ড ডেটা আপডেট — এক সময়ে সর্বোচ্চ ১টি প্রসেস), (3) **Exit Section** (লক ছাড়া), (4) **Remainder Section** (বাকি সাধারণ কোড)।',
          '1. Mutual Exclusion (বাধ্যতামূলক): যদি প্রসেস `P_i` তার Critical Section-এ থাকে, তবে অন্য কোনো প্রসেস একই সময়ে নিজ নিজ CS-এ **প্রবেশ করতে পারবে না!**',
          '2. Progress (অগ্রগতি): কোনো প্রসেস CS-এ না থাকলে এবং একাধিক প্রসেস ঢুকতে চাইলে, কেবল **যারা Remainder Section-এ নেই** তারাই ঠিক করবে কে পরেরবার ঢুকবে — এবং এই সিদ্ধান্ত অনন্তকাল ঝুলিয়ে রাখা যাবে না।',
          '3. Bounded Waiting (সীমাবদ্ধ অপেক্ষা / Starvation-মুক্তি): কোনো প্রসেস CS-এ ঢোকার অনুরোধ করার পর, তার সুযোগ পাওয়ার আগে অন্য প্রসেসগুলো সর্বোচ্চ **একটি নির্দিষ্ট (সসীম) বার** CS-এ ঢুকতে পারবে।',
          'Preemptive vs Non-Preemptive Kernel: **Non-Preemptive** কার্নেল একক কোরে স্বভাবতই কার্নেল ডেটায় Race Condition থেকে মুক্ত (কিন্তু রেসপন্স ধীর)। **Preemptive** কার্নেল (Linux, Windows) মাল্টিকোরে দ্রুত, তবে অবশ্যই লক/স্পিনলক লাগবে!',
          'Atomic Operation: যে অপারেশন শুরু থেকে শেষ পর্যন্ত **কোনো বিঘ্ন (interrupt) ছাড়াই এক ধাপে সম্পন্ন হয়** — অর্ধেক সম্পন্ন অবস্থা কখনোই অন্য প্রসেস দেখতে পায় না।'
        ]
      },
      {
        heading: 'Software Solutions (Peterson’s) & Hardware Atomics (TAS / CAS)',
        body: 'Critical Section সমাধানের জন্য পিওর সফটওয়্যার (Peterson’s Algorithm) এবং আধুনিক CPU-এর হার্ডওয়্যার-সমর্থিত Atomic নির্দেশ ব্যবহৃত হয়।',
        bullets: [
          'Peterson’s Algorithm (২টি প্রসেস `P₀`, `P₁`): দুটি শেয়ার্ড ভেরিয়েবল ব্যবহার করে — `int turn;` (কার পালা) এবং `bool flag[2];` (কে ঢুকতে প্রস্তুত)। প্রবেশের আগে `flag[i] = true; turn = j; while (flag[j] && turn == j);` — ভদ্রভাবে অপরকে সুযোগ দেয়!',
          'Peterson’s-এর বৈশিষ্ট্য ও সীমাবদ্ধতা: তাত্ত্বিকভাবে **Mutual Exclusion, Progress ও Bounded Waiting — তিনটিই** নিশ্চিত করে! তবে আধুনিক CPU-র **out-of-order execution ও compiler reordering** কারণে মেমোরি ব্যারিয়ার (`mfence`) ছাড়া এটি ভেঙে পড়তে পারে।',
          'Interrupt Disabling (একক কোর): CS-এ ঢোকার আগে interrupt বন্ধ করা। **মাল্টিকোর সিস্টেমে অকার্যকর** (অন্য কোর interrupt বন্ধ না করেই শেয়ার্ড RAM ছুঁতে পারে!), এবং ইউজার প্রোগ্রামকে দেওয়া বিপজ্জনক।',
          'Test-and-Set (`TAS` — Atomic): একটি মেমোরি বিটের পুরনো মান রিটার্ন করে এবং **একই অ্যাটমিক সাইকেলে** সেটিকে `true` করে দেয়। `while (TAS(&lock));` → CS → `lock = false;`। Mutual Exclusion দেয়, কিন্তু সাধারণ রূপে **Bounded Waiting নিশ্চিত করে না**।',
          'Compare-and-Swap (`CAS` — Lock-Free ভিত্তি): `CAS(&val, expected, new_val)` — কেবল যদি `*val == expected` হয় তবেই `new_val` লেখে ও পুরনো মান রিটার্ন করে। আধুনিক **Mutex, Spinlock ও Lock-Free ডেটা স্ট্রাকচারে** (`std::atomic`) ব্যাপকভাবে ব্যবহৃত।',
          'Busy Waiting (Spinlock): উপরের লুপগুলোতে প্রসেস CPU দখল করে অনবরত `while` চেক করতে থাকে — একে **Busy Waiting / Spinlock** বলে। একক কোরে CPU অপচয় করে, কিন্তু **মাল্টিকোরে খুব ছোট Critical Section** (< ১ context switch) হলে sleep/wakeup-এর চেয়ে দ্রুত!'
        ]
      },
      {
        heading: 'Mutex Locks, Semaphores (P/V Operations) & Monitors',
        body: 'অ্যাপ্লিকেশন প্রোগ্রামারদের জন্য Busy Waiting এড়িয়ে নিরাপদ সিঙ্ক্রোনাইজেশন দিতে OS দেয় **Mutex**, **Semaphore** এবং উচ্চস্তরের **Monitor**।',
        bullets: [
          'Mutex Lock (Mutual Exclusion): একটি বুলিয়ান লক (`acquire()` ও `release()`)। **গুরুত্বপূর্ণ মালিকানা নিয়ম:** যে থ্রেড Mutex **acquire (lock)** করেছে, **কেবল সেই থ্রেডই** সেটি **release (unlock)** করতে পারে (strict ownership)!',
          'Semaphore (Dijkstra — `S`): একটি পূর্ণসংখ্যা ভেরিয়েবল যা কেবল দুটি Atomic অপারেশনে পরিবর্তিত হয় — **`P()` / `wait()` / `down()`** (`S--`; নেতিবাচক হলে ব্লক হয়) এবং **`V()` / `signal()` / `up()`** (`S++`; অপেক্ষমাণ থাকলে ১ জনকে জাগায়)।',
          'Counting vs Binary Semaphore: **Binary Semaphore** (`0` বা `1`) Mutual Exclusion-এর কাজে লাগে (তবে মালিকানা বাধ্যতামূলক নয় — যেকোনো থ্রেড `V()` করে signaling করতে পারে!)। **Counting Semaphore** (`0..N`) সীমিত সংখ্যক **মাল্টিপল রিসোর্স** (যেমন ৫টি DB কানেকশন) নিয়ন্ত্রণে ব্যবহৃত হয়।',
          'Negative Semaphore Value-এর অর্থ (সর্বোচ্চ পরীক্ষিত MCQ!): Block-based (sleep/wakeup) সেমাফোরে যদি **`S = −k` (`k > 0`)** হয়, তবে তার অর্থ ঠিক **`k` টি প্রসেস ওই সেমাফোরের wait queue-তে ব্লক/অপেক্ষমাণ অবস্থায় আছে!**',
          'Priority / Deadlock Risk in Raw Semaphores: `wait()`/`signal()` ভুল ক্রমে লিখলে বা একটি `signal()` ভুলে গেলে সহজেই **Deadlock বা Race Condition** হয় (যেমন `signal()` আগে লিখলে Mutual Exclusion ভেঙে যায়)।',
          'Monitors (উচ্চস্তরের ADT — Java `synchronized`): একটি Monitor হলো এমন ক্লাস/মডিউল যার ভেতর **এক সময়ে সর্বোচ্চ ১টি থ্রেড** সক্রিয় থাকতে পারে (compiler স্বয়ংক্রিয়ভাবে lock বসায়!)। অপেক্ষার জন্য থাকে **Condition Variables** (`x.wait()`, `x.signal()`) — Semaphore-এর বিপরীতে, কেউ অপেক্ষা না থাকলে `x.signal()`-এর **কোনো প্রভাব থাকে না (lost signal!)**।'
        ]
      },
      {
        heading: 'Three Classical Synchronization Problems',
        body: 'প্রতিযোগিতামূলক পরীক্ষায় তিনটি বিখ্যাত সমস্যা দিয়ে সেমাফোর ব্যবহারের সঠিক ক্রম ও সম্ভাব্য Deadlock যাচাই করা হয়।',
        bullets: [
          '1. Bounded-Buffer (Producer–Consumer, বাফার সাইজ `N`): ৩টি সেমাফোর লাগে — **`mutex = 1`** (বাফার অ্যাক্সেস), **`empty = N`** (খালি স্লট), **`full = 0`** (ভর্তি স্লট)। Producer: `wait(empty) → wait(mutex) → produce → signal(mutex) → signal(full)`। Consumer: `wait(full) → wait(mutex) → consume → signal(mutex) → signal(empty)`।',
          'বাফার ক্রম উল্টানোর ফাঁদ: যদি Producer আগে `wait(mutex)` এবং পরে `wait(empty)` করে, তবে বাফার পূর্ণ থাকা অবস্থায় Producer **`mutex` ধরে ঘুমিয়ে পড়বে** — ফলে Consumer-ও ঢুকতে পারবে না ⇒ **নিশ্চিত Deadlock!**',
          '2. Readers–Writers Problem: একাধিক **Reader** একসাথে ডেটা পড়তে পারে, কিন্তু **Writer** একাই লিখবে (exclusive)। ব্যবহৃত সেমাফোর: `mutex = 1` (`read_count` সুরক্ষায়) ও `rw_mutex = 1` (ডেটা সুরক্ষায়)। প্রথম Reader (`read_count == 1`) `rw_mutex` লক করে; শেষ Reader (`read_count == 0`) মুক্ত করে।',
          'Readers–Writers-এ Starvation: সাধারণ (First) সমাধানে একটানা Reader আসতেই থাকলে **Writer Starvation**-এ ভোগে! Second সমাধানে (Writer preference) উল্টো **Reader Starvation** হয়।',
          '3. Dining Philosophers Problem (`N = 5`): ৫ জন দার্শনিক গোল টেবিলে বসে; প্রতিটি জোড়ার মাঝে ১টি করে chopstick (`5`টি)। সবাই যদি একসাথে **নিজের বাম chopstick** তুলে ডানেরটার জন্য অপেক্ষা করে ⇒ **Circular Wait → Deadlock!**',
          'Dining Philosophers-এর ৪টি সমাধান: (a) টেবিলে একসাথে সর্বোচ্চ `N − 1 = 4` জন বসতে দেওয়া, (b) উভয় chopstick একসাথে (atomic) পেলেই কেবল তোলা, (c) Asymmetric — **জোড় দার্শনিক আগে ডান, বিজোড় আগে বাম** তোলা, (d) **Monitor** দিয়ে state (`THINKING/HUNGRY/EATING`) নিয়ন্ত্রণ।'
        ]
      },
      {
        heading: 'Deadlock: 4 Coffman Conditions & Resource Allocation Graph (RAG)',
        body: 'যখন একদল প্রসেস এমন রিসোর্সের জন্য পরস্পরের ওপর অপেক্ষা করে যা ওই দলেরই অন্য কোনো প্রসেস ধরে আছে — ফলে কেউই আর এগোতে পারে না — সেই অচলাবস্থাকে **Deadlock** বলে।',
        diagram: 'fig-os-deadlock-rag',
        bullets: [
          '4 Coffman Conditions (চারটিই একসাথে সত্য হওয়া আবশ্যক!): (1) **Mutual Exclusion** (রিসোর্স এক সময়ে ১ জনই ব্যবহার করতে পারবে), (2) **Hold and Wait** (একটি ধরে রেখে আরেকটির জন্য অপেক্ষা), (3) **No Preemption** (জোর করে কেড়ে নেওয়া যাবে না; স্বেচ্ছায় ছাড়তে হবে), (4) **Circular Wait** (`P₀ → P₁ → ... → P₀` চক্র)।',
          'Deadlock বনাম Starvation বনাম Livelock: **Deadlock**-এ প্রসেসগুলো সম্পূর্ণ ব্লক (স্থির)। **Starvation**-এ প্রসেস প্রস্তুত কিন্তু বারবার অন্যদের কারণে বাদ পড়ে। **Livelock**-এ প্রসেসগুলো ক্রমাগত স্টেট বদলায় (যেমন সরু করিডোরে দুজন একসাথে একই পাশে সরে), কিন্তু কোনো **কাজ এগোয় না!**',
          'Resource Allocation Graph (RAG): দুটি নোড — **Process (`○`)** এবং **Resource (`□`, ভেতরে dot = instance)**। দুটি এজ — **Request Edge (`P → R`)** এবং **Assignment Edge (`R → P`)**।',
          'RAG Cycle উপপাদ্য (সর্বোচ্চ পরীক্ষিত MCQ!): (a) **কোনো Cycle নেই ⇒ নিশ্চিতভাবে Deadlock নেই!** (b) **Single Instance** প্রতি রিসোর্সে Cycle থাকে ⇒ **Deadlock 100% নিশ্চিত (Necessary & Sufficient)!**',
          'Multi-Instance RAG ফাঁদ: প্রতিটি রিসোর্সের **একাধিক instance** থাকলে Cycle থাকা মানে Deadlock-এর জন্য **Necessary, কিন্তু Sufficient নয়!** (চক্রের বাইরের কোনো প্রসেস রিসোর্স ছেড়ে দিলে চক্র ভেঙে যেতে পারে)।',
          'Deadlock হ্যান্ডলিং-এর ৪টি কৌশল: (1) **Prevention** (৪টি শর্তের অন্তত ১টি ভাঙা), (2) **Avoidance** (Banker’s Algorithm), (3) **Detection & Recovery**, (4) **Ignorance (Ostrich Algorithm)** — আধুনিক Linux/Windows সাধারণত এটিই করে কারণ ডেডলক বিরল!'
        ]
      },
      {
        heading: 'Deadlock Prevention, Banker’s Safety Algorithm & Recovery',
        body: 'ব্যাংকিং IT এবং BUET CSE পরীক্ষায় প্রতি বছর **Banker’s Algorithm** দিয়ে একটি `Allocation`/`Max`/`Available` ম্যাট্রিক্স সমাধান করে Safe Sequence বের করতে ও নতুন Resource Request যাচাই করতে দেওয়া হয়!',
        bullets: [
          'Deadlock Prevention (৪ শর্তের যেকোনো ১টি ভাঙা): (a) *Hold & Wait ভাঙা:* সব রিসোর্স শুরুতে একসাথে চাওয়া (কম utilization); (b) *No Preemption ভাঙা:* নতুন রিসোর্স না পেলে ধরা রিসোর্স ছেড়ে দেওয়া; (c) **Circular Wait ভাঙা (সবচেয়ে বাস্তবসম্মত!):** সব রিসোর্সে গ্লোবাল নম্বর দিয়ে **সর্বদা ক্রমবর্ধমান (increasing) ক্রমে** রিকোয়েস্ট করা!',
          'Deadlock Avoidance & Safe State: OS আগে থেকেই প্রতিটি প্রসেসের `Max` চাহিদা জানে। যদি অন্তত একটি **Safe Sequence `<P₁, P₂, ..., P_n>`** থাকে যাতে সব প্রসেস শেষ হতে পারে, তবে সিস্টেম **Safe State**-এ আছে।',
          'Safe বনাম Unsafe State (গোল্ডেন ফাঁদ!): **Safe State ⇒ কখনোই Deadlock হবে না!** কিন্তু **Unsafe State ⇒ Deadlock নিশ্চিত নয়** (কেবল *সম্ভাবনা* আছে; প্রসেসগুলো Max-এর চেয়ে কম চাইলেও বেঁচে যেতে পারে!)।',
          'Banker’s Safety Algorithm (`O(m · n²)`): প্রথমে **`Need = Max − Allocation`** হিসাব করো এবং `Work = Available`, `Finish[i] = false` ধরো। যে প্রসেসের `Finish[i] == false` এবং **`Need[i] ≤ Work`**, তাকে বেছে নিয়ে **`Work = Work + Allocation[i]`**, `Finish[i] = true` করো। সবাই `true` হলে **SAFE!**',
          'Resource-Request Algorithm (`Request_i`): (1) `Request_i ≤ Need_i`? না হলে এরর। (2) `Request_i ≤ Available`? না হলে অপেক্ষা। (3) **কাল্পনিকভাবে বরাদ্দ দাও:** `Available -= Req`, `Alloc_i += Req`, `Need_i -= Req`। (4) Safety Algorithm চালাও — Safe হলে **Grant**, নচেৎ **Rollback ও Wait!**',
          'Detection & Recovery: সিঙ্গেল-ইনস্ট্যান্সে **Wait-for Graph** (সাইকেল চেক `O(n²)`); মাল্টি-ইনস্ট্যান্সে Banker-সদৃশ অ্যালগরিদম। **Recovery:** (a) Process Termination (সব বা একে একে সর্বনিম্ন খরচে kill), অথবা (b) Resource Preemption + **Rollback** (Victim নির্বাচনে Starvation ঠেকাতে rollback count গণনা করা হয়)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Comparison of Synchronization Primitives (Mutex vs Semaphore vs Monitor vs Spinlock)',
        headers: ['Primitive', 'Value / Type', 'Ownership', 'Waiting Style', 'Best Use Case', 'Main Risk'],
        rows: [
          ['Spinlock (TAS/CAS)', 'Boolean flag', 'Caller thread', 'Busy waiting (loop)', 'Short kernel CS on multicore', 'Wastes CPU on single core'],
          ['Peterson’s Algo', 'turn + flag[2]', '2-process only', 'Busy waiting', 'Academic / 2-thread proof', 'CPU reordering breaks it'],
          ['Mutex Lock', 'Binary (locked/free)', 'Strict (owner unlocks)', 'Sleep/block queue', 'Protecting shared data / CS', 'Priority inversion risk'],
          ['Binary Semaphore', 'Integer 0 or 1', 'No strict ownership', 'Sleep/block queue', 'Signaling or mutual exclusion', 'Easy to invert P/V order'],
          ['Counting Semaphore', 'Integer −k to N', 'No strict ownership', 'Sleep/block queue', 'Resource pool (N instances)', 'Hard to debug at scale'],
          ['Monitor', 'ADT + Cond Vars', 'Implicit compiler lock', 'Condition wait queue', 'Structured OOP concurrency', 'Lost signal if none waiting'],
          ['RW Lock', 'Shared/Exclusive', 'Reader/Writer mode', 'Sleep/block queue', 'Read-heavy DB/caches', 'Writer or reader starvation'],
          ['Barrier', 'Counter (N threads)', 'Collective sync', 'Blocks until N arrive', 'Parallel phased algorithms', '1 stuck thread stalls all']
        ]
      },
      {
        title: 'Table 3.2: Deadlock Handling Strategies — Methods, Overhead & Guarantees',
        headers: ['Strategy', 'Core Mechanism', 'Key Algorithm / Rule', 'Runtime Cost', 'Deadlock Free?', 'Real-World OS Use'],
        rows: [
          ['Mutual Exclusion Break', 'Make resource shareable', 'Spooling / read-only', 'Low', 'Only if shareable', 'Impossible for printers/locks'],
          ['Hold & Wait Break', 'Request all upfront', 'All-or-none allocation', 'Low utilization', 'Yes', 'Rarely used (wasteful)'],
          ['No Preemption Break', 'Force release on block', 'CPU/RAM save-restore', 'Medium', 'Yes', 'Works on registers/pages'],
          ['Circular Wait Break', 'Total resource ordering', 'Acquire R_i < R_j order', 'Very low', 'Yes', 'Standard lock-ordering rule'],
          ['Avoidance', 'Check safe state first', 'Banker’s O(m·n²)', 'High (needs Max)', 'Yes (always safe)', 'Safety-critical / academic'],
          ['Detection & Recovery', 'Allow, detect, rollback', 'Wait-for Graph / matrix', 'Periodic scan', 'Recovers after hit', 'DBMS lock managers'],
          ['Resource Preemption', 'Victim selection & retry', 'Min-cost rollback', 'Variable', 'Recovers after hit', 'Tracks rollback count (aging)'],
          ['Ostrich (Ignorance)', 'Pretend it never occurs', 'Manual reboot/kill', 'Zero overhead', 'No', 'Linux, Windows, macOS']
        ]
      },
      {
        title: 'Table 3.3: Deadlock, Starvation & Livelock + RAG Cycle Interpretation',
        headers: ['Condition / Case', 'Process State', 'Progress Made?', 'Cycle Meaning', 'Fix / Solution', 'Exam Clue'],
        rows: [
          ['Deadlock', 'Blocked permanently', 'No', 'Wait-for cycle', 'Break Coffman / Banker', 'Mutual circular wait'],
          ['Starvation', 'Ready (runnable)', 'No (for victim)', 'No cycle required', 'Aging / fairness queue', 'Indefinite blocking'],
          ['Livelock', 'Active (running)', 'No (repeats steps)', 'Dynamic oscillation', 'Randomized backoff', 'Polite retry loop'],
          ['RAG: No Cycle', 'Safe (no wait loop)', 'Yes', 'N/A', 'None needed', 'Guaranteed NO deadlock'],
          ['RAG: Cycle (1 inst.)', 'Deadlocked', 'No', 'Necessary & Sufficient', 'Kill/preempt in cycle', 'Definitely DEADLOCKED'],
          ['RAG: Cycle (multi inst.)', 'Maybe deadlocked', 'Possibly yes', 'Necessary, NOT Suff.', 'Run Banker’s detection', 'Need check outside cycle'],
          ['Safe State', 'At least 1 safe seq.', 'Yes', 'Avoided ahead', 'Grant safe requests', 'Zero deadlock possible'],
          ['Unsafe State', 'No guaranteed seq.', 'Maybe', 'Risk exists', 'Deny/delay request', 'NOT guaranteed deadlock']
        ]
      }
    ],
    formulas: [
      {
        name: 'Banker’s Remaining Need Matrix',
        eq: 'Need_i = Max_i − Allocation_i',
        note: 'Calculated element-wise for each process i and each resource type j.'
      },
      {
        name: 'Available Resource Vector',
        eq: 'Available = Total_Resources − Σ Allocation_i',
        note: 'Always verify that Total = Available + Σ Allocation for every column!'
      },
      {
        name: 'Banker’s Safety Step Update',
        eq: 'If Need_i ≤ Work  ⇒  Work = Work + Allocation_i',
        note: 'A system is Safe iff all n processes can finish (every Finish[i] is true).'
      },
      {
        name: 'Banker’s Safety Algorithm Complexity',
        eq: 'Time = O(m · n²)',
        note: 'm = number of resource types, n = number of processes.'
      },
      {
        name: 'Minimum Resources to Guarantee NO Deadlock',
        eq: 'R_min = n(k − 1) + 1   (uniform max need k)',
        note: 'General heterogeneous case: R_min = Σ(Max_i − 1) + 1.'
      },
      {
        name: 'Maximum Deadlock-Free Processes (Given R Resources)',
        eq: 'n_max = ⌊[[R − 1|k − 1]]⌋',
        note: 'Each of the n processes requires at most k instances of the same resource type.'
      },
      {
        name: 'Final Semaphore Value After P and V Operations',
        eq: 'S_final = S_init − (# of P/wait) + (# of V/signal)',
        note: 'If S_final = −w (w > 0), exactly w processes are currently blocked in the semaphore queue.'
      },
      {
        name: 'Wait-for Graph Cycle Detection Cost (Single Instance)',
        eq: 'Time = O(n²)',
        note: 'Nodes = n processes; edges represent P_i waiting directly for a resource held by P_j.'
      },
      {
        name: 'Minimum Philosophers Allowed (Deadlock-Free Table)',
        eq: 'Max_Seated = N − 1',
        note: 'With N chopsticks, allowing at most N − 1 seated guarantees at least one eats (Pigeonhole Principle).'
      },
      {
        name: 'Bounded-Buffer Semaphore Conservation Invariant',
        eq: 'empty + full = N   (outside CS)',
        note: 'Where N is total buffer slot capacity; initially empty = N, full = 0, mutex = 1.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 3.1: Banker’s Safety Algorithm (Classic 5-Process, 3-Resource System)',
        problem: 'Total instances: `A=10, B=5, C=7`. Current snapshot:\n`P₀: Alloc=(0,1,0), Max=(7,5,3)` | `P₁: Alloc=(2,0,0), Max=(3,2,2)` | `P₂: Alloc=(3,0,2), Max=(9,0,2)` | `P₃: Alloc=(2,1,1), Max=(2,2,2)` | `P₄: Alloc=(0,0,2), Max=(4,3,3)`.\nFind (a) `Available`, (b) `Need` matrix, and (c) verify a Safe Sequence.',
        steps: `Step 1 (Compute Available):
Σ Allocation = (0+2+3+2+0, 1+0+0+1+0, 0+0+2+1+2) = (7, 2, 5)
Available = Total − Σ Alloc = (10, 5, 7) − (7, 2, 5) = ==(3, 3, 2)==

Step 2 (Compute Need = Max − Allocation):
• P₀: (7,5,3) − (0,1,0) = (7, 4, 3)
• P₁: (3,2,2) − (2,0,0) = (1, 2, 2)
• P₂: (9,0,2) − (3,0,2) = (6, 0, 0)
• P₃: (2,2,2) − (2,1,1) = (0, 1, 1)
• P₄: (4,3,3) − (0,0,2) = (4, 3, 1)

Step 3 (Safety Trace starting with Work = (3, 3, 2)):
1. Pick \`P₁\`: Need \`(1,2,2) ≤ (3,3,2)\` ✓ ⇒ Work = \`(3,3,2) + (2,0,0) = (5, 3, 2)\`
2. Pick \`P₃\`: Need \`(0,1,1) ≤ (5,3,2)\` ✓ ⇒ Work = \`(5,3,2) + (2,1,1) = (7, 4, 3)\`
3. Pick \`P₄\`: Need \`(4,3,1) ≤ (7,4,3)\` ✓ ⇒ Work = \`(7,4,3) + (0,0,2) = (7, 4, 5)\`
4. Pick \`P₀\`: Need \`(7,4,3) ≤ (7,4,5)\` ✓ ⇒ Work = \`(7,4,5) + (0,1,0) = (7, 5, 5)\`
5. Pick \`P₂\`: Need \`(6,0,0) ≤ (7,5,5)\` ✓ ⇒ Work = \`(7,5,5) + (3,0,2) = (10, 5, 7)\` (= Total ✓!)

Answer: System is ==SAFE== with sequence ==<P₁, P₃, P₄, P₀, P₂>== (note: <P₁, P₃, P₄, P₂, P₀> is also valid!).`,
        shortcut: 'শেষ ধাপে **`Work == Total Resources`** মিললেই বুঝবে পুরো যোগ-বিয়োগ ১০০% নির্ভুল হয়েছে!'
      },
      {
        title: 'Example 3.2: Banker’s Resource-Request Test (Grant vs Wait vs Deny)',
        problem: 'Continuing Example 3.1 (`Available = (3,3,2)`): (a) Process `P₁` requests `(1, 0, 2)` — can it be granted immediately? (b) Immediately AFTER granting `P₁`, suppose `P₄` requests `(3, 3, 0)` and `P₀` requests `(0, 2, 0)` — evaluate both separately.',
        steps: `Part (a): \`P₁\` requests \`Req = (1, 0, 2)\`
• Check 1: \`Req ≤ Need₁\`? \`(1,0,2) ≤ (1,2,2)\` ✓
• Check 2: \`Req ≤ Available\`? \`(1,0,2) ≤ (3,3,2)\` ✓
• Pretend allocate:
  - New \`Available = (3,3,2) − (1,0,2) = (2,3,0)\`
  - New \`Alloc₁ = (3,0,2)\`, New \`Need₁ = (0,2,0)\`
• Safety check with \`Work = (2,3,0)\`:
  \`P₁\` Need(0,2,0) ≤ (2,3,0) ✓ → Work=(5,3,2) → \`P₃\` → (7,4,3) → \`P₄\` → (7,4,5) → \`P₀\` → (7,5,5) → \`P₂\` → (10,5,7) ✓
• Result: ==GRANT immediately== (Safe seq: <P₁, P₃, P₄, P₀, P₂>).

Part (b-1): \`P₄\` requests \`(3, 3, 0)\` (from Avail \`(2,3,0)\`)
• Check \`Req ≤ Available\`? \`3 ≤ 2\` is **FALSE** ⇒ ==P₄ MUST WAIT== (insufficient resources).

Part (b-2): \`P₀\` requests \`(0, 2, 0)\` (from Avail \`(2,3,0)\`)
• \`Req ≤ Need₀(7,4,3)\` ✓, \`Req ≤ Avail(2,3,0)\` ✓
• Pretend Avail = \`(2,3,0) − (0,2,0) = (2,1,0)\`.
• Check all Needs vs \`(2,1,0)\`: P₀(7,4,3), P₁(0,2,0), P₂(6,0,0), P₃(0,1,1), P₄(4,3,1) — **NONE satisfies Need ≤ (2,1,0)!**
• Result: ==DENY / UNSAFE — P₀ must wait (rollback)==!

Answer: (a) ==GRANT==; (b-1) ==WAIT (insufficient)==; (b-2) ==DENY (unsafe state)==`,
        shortcut: 'Request যাচাইয়ে আগে ২টি দ্রুত গেট দেখো: **`Req ≤ Need`** ও **`Req ≤ Avail`** — দুটো পাস করলেই কেবল Safety চেক চালাও!'
      },
      {
        title: 'Example 3.3: Minimum Resources for Deadlock Freedom & Max Processes',
        problem: '(a) A system has `3` processes, each requiring at most `4` identical tape drives to finish. What is the minimum number of tape drives needed to guarantee NO deadlock? (b) If a system has `12` identical printers and each process requires at most `3` printers, what is the maximum number of processes that guarantees deadlock freedom? (c) Heterogeneous case: `P₁` needs `3`, `P₂` needs `5`, `P₃` needs `2` — find `R_min`.',
        steps: `Part (a): Uniform \`n = 3, k = 4\`
Worst case: each holds \`k − 1 = 3\` drives (total \`9\`). Add **1** more so at least one finishes:
R_min = n(k − 1) + 1 = 3(4 − 1) + 1 = 9 + 1 = ==10 tape drives==

Part (b): Given \`R = 12, k = 3\`
n_max = ⌊[[R − 1|k − 1]]⌋ = ⌊[[12 − 1|3 − 1]]⌋ = ⌊[[11|2]]⌋ = ⌊5.5⌋ = ==5 processes==
Verify: 5(2)+1 = 11 ≤ 12 ✓; 6(2)+1 = 13 > 12 (can deadlock!)

Part (c): Heterogeneous \`Max = {3, 5, 2}\`
R_min = (3 − 1) + (5 − 1) + (2 − 1) + 1 = 2 + 4 + 1 + 1 = ==8 resources==

Answer: (a) ==10 drives==; (b) ==5 processes==; (c) ==8 resources==`,
        shortcut: 'একদম সহজ Pigeonhole লজিক: **সবাইকে ১টি কম (`Max_i − 1`) করে দাও, তারপর আর `+1` যোগ করো!**'
      },
      {
        title: 'Example 3.4: Counting Semaphore Arithmetic & Blocked Process Count',
        problem: '(a) A counting semaphore is initialized to `S = 7`. Then `15` `P()` (`wait`) operations and `10` `V()` (`signal`) operations complete on it. What is the final value of `S`? (b) Another semaphore starts at `S = 10`. After `18` `P()` operations and `5` `V()` operations, what is `S` and how many processes are currently blocked?',
        steps: `Part (a):
S_final = S_init − (#P) + (#V) = 7 − 15 + 10 = ==2==
(2 resource instances remain free; 0 processes blocked.)

Part (b):
S_final = 10 − 18 + 5 = ==−3==
Since S_final < 0, its magnitude gives the exact blocked count:
Blocked processes = ∣−3∣ = ==3 processes waiting==

Answer: (a) ==S = 2==; (b) ==S = −3 (3 blocked processes)==`,
        shortcut: 'সেমাফোর অঙ্কে `P = বিয়োগ (−1)` এবং `V = যোগ (+1)`। উত্তর **ঋণাত্মক `−k`** এলে বুঝবে ঠিক **`k` জন wait queue-তে ঘুমিয়ে আছে!**'
      },
      {
        title: 'Example 3.5: Deadlock-Free Lock Ordering (Breaking Circular Wait)',
        problem: 'A banking service transfers funds from Account A to Account B in Thread 1 (`transfer(A, B)`) and simultaneously from Account B to Account A in Thread 2 (`transfer(B, A)`). Show why naive locking deadlocks and fix it cleanly by breaking Circular Wait.',
        steps: `Step 1 (Naive Locking — Deadlock!):
• Thread 1: \`lock(A)\` → waits for \`lock(B)\`
• Thread 2: \`lock(B)\` → waits for \`lock(A)\`
• Cycle: \`T₁ → B → T₂ → A → T₁\` ⇒ **All 4 Coffman conditions hold ⇒ DEADLOCK!**

Step 2 (Fix — Total Resource Ordering):
Assign every account a unique numeric ID \`id(X)\`. Always lock the **smaller ID first**:
• If \`id(A) < id(B)\`: BOTH Thread 1 and Thread 2 execute \`lock(A)\` THEN \`lock(B)\`.
• Suppose \`T₁\` gets \`lock(A)\`. \`T₂\` immediately blocks on \`lock(A)\` (never grabs \`B\`).
• \`T₁\` acquires \`lock(B)\`, completes transfer, unlocks both → \`T₂\` proceeds!

Result: **Circular Wait is mathematically impossible!** (No Banker’s overhead needed!)`,
        shortcut: 'সবচেয়ে বাস্তবসম্মত Deadlock Prevention হলো **Resource/Lock Ordering** — সব ডেটাবেস ও কার্নেলে লক সর্বদা ছোট ID থেকে বড় ID ক্রমে নেওয়া হয়।'
      }
    ],
    setterTraps: [
      'Trap 1 (Multi-Instance RAG Cycle ≠ Automatic Deadlock): প্রতিটি রিসোর্সের ১টি করে ইনস্ট্যান্স থাকলেই কেবল Cycle মানে Deadlock নিশ্চিত! একাধিক ইনস্ট্যান্স থাকলে Cycle কেবল Necessary, NOT Sufficient!',
      'Trap 2 (Unsafe State ≠ Deadlocked State): Banker’s Algorithm-এ Unsafe মানে "ডেডলকের ঝুঁকি আছে" — এর মানেই এই মুহূর্তে ডেডলক হয়ে গেছে তা নয়! তবে Safe মানে ডেডলক কখনোই হবে না।',
      'Trap 3 (Negative Semaphore Value): Counting Semaphore-এর মান −4 মানে "অবৈধ" নয় — বরং ৪টি প্রসেস wait queue-তে ব্লক হয়ে আছে!',
      'Trap 4 (Producer–Consumer wait() Order Reversal): Producer-এ wait(mutex)-এর আগে অবশ্যই wait(empty) লিখতে হবে! ক্রম উল্টালে বাফার পূর্ণ হলেই নিশ্চিত Deadlock!',
      'Trap 5 (Mutex vs Binary Semaphore Ownership): Mutex কেবল তার লককারী মালিক থ্রেডই unlock করতে পারে; Binary Semaphore-এ যেকোনো থ্রেড signal() করতে পারে (producer–consumer signaling)।',
      'Trap 6 (Monitor Condition Signal): Semaphore-এর V() মনে রাখে (increments S), কিন্তু Monitor-এর x.signal() যদি তখন কেউ অপেক্ষা না করে থাকে তবে হারিয়ে যায় (zero effect)!'
    ],
    uncommonFramework: `Uncommon Synchronization & Deadlock Attack Framework (BB AP / Combined Bank IT / BUET CSE Written):
1. Identify the Hazard: Distinguish Race Condition (missing atomicity/lock), Deadlock (permanent circular block), Starvation (indefinite wait while runnable), and Livelock (active retry without progress).
2. Check 3 CS Criteria: Explicitly test Mutual Exclusion, Progress, and Bounded Waiting for any proposed lock/algorithm.
3. For Semaphore Code Tracing: Track exact initial values (mutex=1, empty=N, full=0), verify lock-ordering to prevent nested deadlocks, and remember S = −k means k blocked.
4. For Banker’s Matrices: Write Total, ΣAllocation, Available, and Need = Max − Allocation in a clean aligned table. Trace every Work update step-by-step and verify final Work equals Total.
5. For RAG Questions: Always check single-instance vs multi-instance before declaring Deadlock from a cycle!`,
    mcqs: [
      {
        q: 'Which of the following is NOT one of the three mandatory requirements for a valid solution to the Critical Section problem?',
        options: ['Mutual Exclusion', 'Progress', 'Bounded Waiting', 'Zero Context Switching'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Critical Section-এর ৩টি আবশ্যিক শর্ত: **Mutual Exclusion, Progress, Bounded Waiting**। ==Zero Context Switching== কোনো শর্ত নয়।'
      },
      {
        q: 'Which of the following is NOT one of the four Coffman conditions necessary for a Deadlock to occur?',
        options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption Allowed', 'Circular Wait'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সঠিক শর্তটি হলো **No Preemption** (জোর করে কেড়ে নেওয়া যাবে না) — ==Preemption Allowed== ডেডলক প্রতিরোধ করে!'
      },
      {
        q: 'In a Resource Allocation Graph (RAG), if EVERY resource type has multiple instances and a cycle exists, then:',
        options: ['Deadlock is 100% guaranteed', 'Deadlock is impossible', 'A cycle is necessary, NOT sufficient for deadlock', 'The system is always in a Safe State'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'মাল্টি-ইনস্ট্যান্স RAG-এ Cycle থাকা ==Necessary, কিন্তু Sufficient নয়== — বাইরের প্রসেস রিসোর্স মুক্ত করে চক্র ভাঙতে পারে।'
      },
      {
        q: 'If a counting semaphore starts at `S = 10`, and `18` `P()` (wait) and `5` `V()` (signal) operations occur, how many processes are blocked?',
        options: ['0', '3', '5', '13'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`S = 10 − 18 + 5 = −3` ⇒ ঠিক ==3টি প্রসেস== wait queue-তে ব্লক হয়ে আছে।'
      },
      {
        q: 'What is the fundamental ownership difference between a Mutex Lock and a Binary Semaphore?',
        options: ['Mutex allows 2 threads inside CS simultaneously', 'Only the thread that locked a Mutex can unlock it', 'Semaphores cannot be used on multicore CPUs', 'Mutex never blocks threads'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Mutex-এ strict ownership থাকে== — যে থ্রেড `lock()` করেছে কেবল সেই থ্রেডই `unlock()` করতে পারে; Binary Semaphore-এ যেকোনো থ্রেড `signal()` করতে পারে।'
      },
      {
        q: 'In the Producer–Consumer problem using semaphores (`mutex=1, empty=N, full=0`), what happens if the Producer executes `wait(mutex)` BEFORE `wait(empty)`?',
        options: ['Throughput doubles', 'Deadlock occurs when the buffer becomes full', 'Consumer runs faster', 'No effect at all'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'বাফার পূর্ণ হলে Producer `mutex` ধরে ঘুমিয়ে পড়বে, ফলে Consumer-ও ঢুকতে পারবে না ⇒ ==Deadlock==!'
      },
      {
        q: 'In Banker’s Algorithm, which formula computes the remaining resources a process `i` may still request?',
        options: ['Need = Allocation − Max', 'Need = Max − Allocation', 'Need = Available + Allocation', 'Need = Total − Available'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'ব্যাংকার্স অ্যালগরিদমের মূল সূত্র: ==`Need = Max − Allocation`==।'
      },
      {
        q: 'Which statement accurately describes an "Unsafe State" in Banker’s Deadlock Avoidance?',
        options: ['The system is currently deadlocked', 'Deadlock is impossible', 'Deadlock may occur, though it is not guaranteed', 'CPU utilization drops to 0%'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '**Safe** = ডেডলক অসম্ভব; **Unsafe** = ডেডলকের ==সম্ভাবনা আছে, তবে নিশ্চিত নয়==!'
      },
      {
        q: 'A system has 4 processes, each requiring at most 3 identical instances of a resource. What is the MINIMUM number of instances needed to guarantee NO deadlock?',
        options: ['8', '9', '10', '12'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`R_min = n(k − 1) + 1 = 4(3 − 1) + 1 = 8 + 1` = ==9 instances==।'
      },
      {
        q: 'A system has 12 identical tape drives and each process needs at most 3 drives. What is the MAXIMUM number of processes that guarantees deadlock freedom?',
        options: ['4', '5', '6', '11'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`n_max = ⌊(12 − 1) / (3 − 1)⌋ = ⌊11 / 2⌋` = ==5 processes==।'
      },
      {
        q: 'What is the time complexity of Banker’s Safety Algorithm for `n` processes and `m` resource types?',
        options: ['O(n)', 'O(m · n)', 'O(m · n²)', 'O(n³ · m²)'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'প্রতিটি রাউন্ডে সর্বোচ্চ `n` প্রসেস ও `m` রিসোর্স ভেক্টর চেক করতে হয় ⇒ ==`O(m · n²)`==।'
      },
      {
        q: 'Which Coffman condition is most practically broken in real-world software systems by imposing a global numeric ordering on locks?',
        options: ['Mutual Exclusion', 'Circular Wait', 'Starvation', 'Memory Isolation'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সব লক সর্বদা ছোট ID থেকে বড় ID ক্রমে নিলে ==Circular Wait== গাণিতিকভাবে অসম্ভব হয়ে যায়।'
      },
      {
        q: 'Which Dining Philosophers modification guarantees deadlock freedom with `N = 5` philosophers and `5` chopsticks?',
        options: ['All philosophers pick left chopstick first', 'Allow at most 4 philosophers to sit at the table simultaneously', 'Double the thinking time', 'Remove one chopstick'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'একসাথে সর্বোচ্চ ==`N − 1 = 4` জন== বসলে অন্তত ১ জন উভয় chopstick পেয়ে খেতে পারবে (Pigeonhole Principle)।'
      },
      {
        q: 'Which hardware instruction atomically checks if a memory word equals an expected value and, only if so, writes a new value?',
        options: ['NOP', 'Compare-and-Swap (CAS)', 'JMP', 'PUSH'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Compare-and-Swap (CAS)== আধুনিক lock-free ও spinlock বাস্তবায়নের মূল হার্ডওয়্যার অ্যাটমিক নির্দেশ।'
      },
      {
        q: 'In a Monitor, what happens if a thread calls `cond.signal()` when NO other thread is currently waiting on `cond`?',
        options: ['A counter increments and persists', 'The signal has NO effect (it is lost)', 'Deadlock occurs immediately', 'The monitor terminates'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Semaphore-এর বিপরীতে Monitor-এর `signal()` কোনো মান জমা রাখে না — কেউ অপেক্ষা না করলে ==কোনো প্রভাব থাকে না==।'
      },
      {
        q: 'Which problem occurs when processes continually change their states in response to each other without making any actual forward progress?',
        options: ['Deadlock', 'Livelock', 'Internal Fragmentation', 'Convoy Effect'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Livelock==-এ প্রসেসগুলো ব্লক হয় না (CPU ব্যস্ত থাকে), কিন্তু একে অপরের সাথে ধাক্কা খেয়ে কোনো অগ্রগতি হয় না।'
      },
      {
        q: 'Peterson’s classical two-process synchronization solution satisfies:',
        options: ['Only Mutual Exclusion', 'Mutual Exclusion and Progress only', 'Mutual Exclusion, Progress, and Bounded Waiting (assuming sequential memory)', 'None of the three'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Peterson’s অ্যালগরিদম (sequential consistency-তে) ==তিনটি শর্তই== পূরণ করে।'
      },
      {
        q: 'Which deadlock handling approach is actually used by most general-purpose desktop/server OSes (Linux, Windows, macOS)?',
        options: ['Banker’s Avoidance on every syscall', 'Ostrich Algorithm (ignore rare deadlocks)', 'Kill all processes every minute', 'Break Mutual Exclusion for RAM'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'ডেডলক বিরল এবং Banker’s-এর ওভারহেড বিশাল — তাই Linux/Windows ==Ostrich Algorithm== ব্যবহার করে।'
      },
      {
        q: 'In a Wait-for Graph (used for single-instance deadlock detection), what do the vertices and directed edges represent?',
        options: ['Resources and assignments', 'Processes only; P_i → P_j means P_i waits for P_j', 'Threads and pages', 'Files and locks'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Wait-for Graph-এ রিসোর্স নোড সরিয়ে ফেলা হয় — কেবল **Process নোড** থাকে ও `P_i → P_j` মানে `P_i`, `P_j`-এর রিসোর্সের জন্য অপেক্ষা করছে।'
      },
      {
        q: 'In Banker’s Algorithm with `Total = (10,5,7)` and `Σ Allocation = (7,2,5)`, what is `Available`?',
        options: ['(3, 3, 2)', '(17, 7, 12)', '(3, 2, 2)', '(2, 3, 2)'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`Available = Total − Σ Allocation = (10−7, 5−2, 7−5)` = ==(3, 3, 2)==।'
      }
    ],
    written: [
      {
        q: 'Consider a system with 5 processes (P0–P4) and 3 resource types Total = (A=10, B=5, C=7).\nP0: Alloc(0,1,0) Max(7,5,3) | P1: Alloc(2,0,0) Max(3,2,2) | P2: Alloc(3,0,2) Max(9,0,2) | P3: Alloc(2,1,1) Max(2,2,2) | P4: Alloc(0,0,2) Max(4,3,3).\n(a) Compute Available and Need matrices and verify if the system is Safe.\n(b) Decide whether a request by P1 for (1,0,2) can be granted immediately.',
        marks: 10,
        diagram: 'fig-os-deadlock-rag',
        framework: '1. Compute Available = Total − ΣAlloc & Need = Max − Alloc | 2. Trace Work step-by-step to get Safe Sequence | 3. Pretend-allocate P1(1,0,2) and re-run safety check.',
        modelAnswer: `Step 1 (Available & Need):
• Σ Allocation = (7, 2, 5) ⇒ Available = (10,5,7) − (7,2,5) = ==(3, 3, 2)==
• Need = Max − Allocation:
  P0=(7,4,3), P1=(1,2,2), P2=(6,0,0), P3=(0,1,1), P4=(4,3,1)

Step 2 (Safety Algorithm Trace):
• Work=(3,3,2) → P1 (Need 1,2,2 ≤ 3,3,2) ⇒ Work=(5,3,2)
• P3 (0,1,1 ≤ 5,3,2) ⇒ Work=(7,4,3)
• P4 (4,3,1 ≤ 7,4,3) ⇒ Work=(7,4,5)
• P0 (7,4,3 ≤ 7,4,5) ⇒ Work=(7,5,5)
• P2 (6,0,0 ≤ 7,5,5) ⇒ Work=(10,5,7) (= Total ✓)
∴ System is ==SAFE== with sequence ==<P1, P3, P4, P0, P2>==.

Step 3 (Request P1 = (1,0,2)):
• \`(1,0,2) ≤ Need1(1,2,2)\` ✓ and \`(1,0,2) ≤ Avail(3,3,2)\` ✓.
• Pretend: Avail=(2,3,0), Alloc1=(3,0,2), Need1=(0,2,0).
• Re-run safety: \`P1 → P3 → P4 → P0 → P2\` finishes cleanly!
∴ Request is ==GRANTED immediately==.`
      },
      {
        q: 'State and explain the 4 Coffman conditions for Deadlock. Distinguish between Single-Instance and Multi-Instance Resource Allocation Graphs (RAG) with regard to cycle detection, and propose one practical prevention method per Coffman condition.',
        marks: 10,
        framework: '1. Define 4 Coffman conditions | 2. Compare RAG single vs multi-instance cycle rules | 3. Give concrete breaking strategy for each condition.',
        modelAnswer: `Step 1 (4 Coffman Conditions):
1. **Mutual Exclusion:** অন্তত একটি রিসোর্স non-shareable (এক সময়ে ১ প্রসেস)।
2. **Hold and Wait:** প্রসেস একটি রিসোর্স ধরে রেখে আরেকটির অপেক্ষায় থাকে।
3. **No Preemption:** জোর করে রিসোর্স কেড়ে নেওয়া যায় না; প্রসেস নিজে ছাড়ে।
4. **Circular Wait:** \`P₀ → P₁ → ... → P₀\` বৃত্তাকার অপেক্ষা চক্র।

Step 2 (RAG Cycle Interpretation):
• কোনো Cycle নেই ⇒ ==নিশ্চিত Deadlock নেই==।
• **Single Instance** প্রতি রিসোর্সে Cycle আছে ⇒ ==Deadlock নিশ্চিত== (Necessary & Sufficient)।
• **Multi-Instance** এ Cycle আছে ⇒ ==Necessary, NOT Sufficient== (চক্রের বাইরের প্রসেস রিসোর্স ছাড়লে চক্র ভাঙতে পারে)।

Step 3 (Prevention per Condition):
• Break Mutual Exclusion → Spooling/shareable ডিজাইন (সব ক্ষেত্রে অসম্ভব)।
• Break Hold & Wait → সব রিসোর্স শুরুতে একসাথে রিকোয়েস্ট (utilization কমে)।
• Break No Preemption → নতুন রিসোর্স না পেলে ধরা রিসোর্স ছেড়ে দেওয়া (state save)।
• Break Circular Wait → ==Global Lock Ordering== (সর্বদা ছোট ID থেকে বড় ID ক্রমে lock — সবচেয়ে কার্যকর!)।`
      },
      {
        q: 'Write the semaphore-based pseudocode solution for the Bounded-Buffer (Producer–Consumer) problem with buffer size N. Clearly explain the initial values of all 3 semaphores and prove what goes wrong if the two `wait()` calls in Producer are swapped.',
        marks: 8,
        framework: '1. Initialize mutex=1, empty=N, full=0 | 2. Clean Producer & Consumer loops | 3. Trace full-buffer deadlock on swapped wait().',
        modelAnswer: `Step 1 (Initial Semaphores):
• \`mutex = 1\` (বাফারে এক সময়ে ১ জন প্রবেশ — Mutual Exclusion)
• \`empty = N\` (খালি স্লট সংখ্যা)
• \`full = 0\` (ভর্তি স্লট সংখ্যা)

Step 2 (Producer & Consumer Code):
• **Producer:** \`wait(empty); wait(mutex); /* insert item */ signal(mutex); signal(full);\`
• **Consumer:** \`wait(full); wait(mutex); /* remove item */ signal(mutex); signal(empty);\`

Step 3 (Swap করলে কী বিপদ ঘটে?):
Producer যদি আগে \`wait(mutex)\` ও পরে \`wait(empty)\` করে: বাফার পূর্ণ (\`empty = 0\`) অবস্থায় Producer প্রথমে \`mutex\` লক করে \`0\` বানায়, তারপর \`wait(empty)\`-তে গিয়ে **ঘুমিয়ে পড়ে**। এরপর Consumer আইটেম সরাতে এসে \`wait(mutex)\`-এ আটকে যায় ⇒ উভয় প্রসেস পরস্পরের অপেক্ষায় চিরতরে আটকে পড়ে ==(DEADLOCK!)==।`
      },
      {
        q: 'Compare Mutex Locks, Counting Semaphores, Spinlocks, and Monitors across ownership, busy-waiting, and ease of programming. Then solve: (a) A counting semaphore starts at 5, undergoes 14 P() and 6 V() operations — find final value & blocked count. (b) Find minimum resources for 5 processes each needing at most 4 instances to prevent deadlock.',
        marks: 8,
        framework: '1. 4-primitive structured comparison | 2. Semaphore arithmetic S_init − P + V | 3. R_min = n(k−1)+1.',
        modelAnswer: `Step 1 (Primitive Comparison):
• **Mutex:** Strict ownership (লককারীই আনলক করবে), sleep-wait, ডেটা সুরক্ষায় সহজ।
• **Counting Semaphore:** মালিকানা নেই, sleep-wait, \`N\` সংখ্যক রিসোর্স পুলে কার্যকর, ভুল অর্ডারে ডেডলক ঝুঁকি।
• **Spinlock:** Busy-waiting (CPU লুপ), মাল্টিকোর ক্ষুদ্র CS-এ দ্রুত, সিঙ্গেল কোরে অপচয়।
• **Monitor:** কম্পাইলার-নিয়ন্ত্রিত উচ্চস্তরের ADT + Condition Variables; সবচেয়ে নিরাপদ ও কম বাগপ্রবণ।

Step 2 (Numerical Answers):
(a) S_final = 5 − 14 + 6 = ==−3== ⇒ **3 processes blocked** in wait queue.
(b) R_min = n(k − 1) + 1 = 5(4 − 1) + 1 = 15 + 1 = ==16 resources==.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Memory Management, Paging, TLB, Virtual Memory & Page Replacement
  // =========================================================================
  {
    id: 'it-os-ch4-memory-paging-virtual',
    title: 'Chapter 4: Contiguous Allocation, Paging, TLB/EAT, Segmentation, Virtual Memory & Page Replacement',
    textbook: 'Silberschatz, Galvin & Gagne • Tanenbaum • Stallings • BB AP, Combined Bank IT, BIBM & BUET CSE Govt IT',
    basicsBn: 'Memory Management হলো BB Assistant Programmer, Combined Bank Officer IT, BIBM এবং BUET CSE পরীক্ষার সবচেয়ে গাণিতিক ও নম্বর-তোলার অধ্যায়! First/Best/Worst Fit এবং Internal বনাম External Fragmentation থেকে শুরু করে Paging ও Multi-Level / Inverted Page Table Size, TLB ও Effective Access Time (EAT), Segmentation, Demand Paging ও Page Fault EAT, FIFO (Belady’s Anomaly সহ!), OPT, LRU ও Clock Page Replacement, এবং Thrashing ও Working-Set Model — প্রতি বছর এই অধ্যায় থেকে একাধিক অঙ্ক ও MCQ হুবহু কমন আসে!',
    sections: [
      {
        heading: 'Contiguous Memory Allocation, Fitting Algorithms & Fragmentation',
        body: 'আধুনিক Paging-এর আগে প্রসেসকে মেমোরিতে একটি অবিচ্ছিন্ন (contiguous) খণ্ডে রাখা হতো। এর প্রধান দুটি সমস্যা হলো **Internal** ও **External Fragmentation**।',
        bullets: [
          'Address Binding ও MMU: CPU জেনারেট করে **Logical (Virtual) Address**; **MMU (Memory Management Unit)** সেটিকে **Physical Address**-এ অনুবাদ করে। Contiguous স্কিমে `Base (Relocation)` ও `Limit` রেজিস্টার সুরক্ষা দেয় (`0 ≤ addr < limit`, নচেৎ trap)।',
          'Fixed Partitioning → Internal Fragmentation: মেমোরি সমান বা স্থির ব্লকে ভাগ করা। একটি `14 KB` প্রসেস `16 KB` ব্লকে রাখলে ভেতরে `2 KB` নষ্ট হয় — একেই **Internal Fragmentation** বলে (Paging-এও কেবল **শেষ পেজে** এটি হয়: গড় অপচয় = `Page Size / 2`)!',
          'Dynamic Partitioning → External Fragmentation: প্রসেস আসতে-যেতে মেমোরির মাঝে ছোট ছোট খালি গর্ত (**holes**) তৈরি হয়। মোট ফ্রি মেমোরি যথেষ্ট থাকা সত্ত্বেও তা **অবিচ্ছিন্ন না হওয়ায়** নতুন প্রসেস রাখা যায় না! সমাধান: **Compaction** (ব্যয়বহুল) অথবা **Paging** (সবচেয়ে সেরা!)।',
          'First Fit: তালিকার **প্রথম যে হোলটি** যথেষ্ট বড় (`hole ≥ proc`) সেখানেই বসায়। **সবচেয়ে দ্রুত** এবং বাস্তবে ভালো পারফর্ম করে।',
          'Best Fit: পুরো তালিকা খুঁজে **সবচেয়ে ছোট যে হোলটি** যথেষ্ট বড় সেখানে বসায় — ফলে অবশিষ্ট অংশ (leftover fragment) অত্যন্ত ক্ষুদ্র ও অব্যবহার্য হয় (**বেশি External Fragmentation!**) ও সার্চ ধীর।',
          'Worst Fit: সবচেয়ে বড় হোলটি বেছে নেয় যাতে অবশিষ্ট অংশটি অন্য প্রসেসের কাজে লাগে — তবে বাস্তবে বড় প্রসেসগুলোর জন্য জায়গা দ্রুত শেষ হয়ে যায়। **50% Rule:** First Fit-এ `N` টি allocated ব্লকের বিপরীতে গড়ে `0.5 N` ব্লক Fragmentation-এ নষ্ট হয়!'
        ]
      },
      {
        heading: 'Paging, Address Translation, Multi-Level & Inverted Page Tables',
        body: 'Contiguous মেমোরির External Fragmentation সম্পূর্ণ নির্মূল করতে Logical Address Space-কে সমান আকারের **Page**-এ এবং Physical RAM-কে একই আকারের **Frame**-এ ভাগ করা হয় (`Page Size = Frame Size`)।',
        bullets: [
          'Logical → Physical অনুবাদ: `m`-বিট Logical Address ও `2^d` বাইট পেজ সাইজ হলে উপরের **`(m − d)` বিট = Page Number (`p`)** এবং নিচের **`d` বিট = Page Offset (`d`)**। Page Table থেকে `f = PT[p]` নিয়ে Physical Address = `(f, d)` (Offset কখনো বদলায় না!)।',
          'Page Table Size হিসাব (অবশ্যই মুখস্থ!): **`# of Pages = Logical Address Space / Page Size`** এবং **`Page Table Size = (# of Pages) × PTE Size`**। (যেমন 32-bit VA, 4 KB পেজ, 4 B PTE ⇒ `2²⁰ × 4 B = 4 MB` **প্রতিটি প্রসেসের জন্য!**)।',
          'Multi-Level (Hierarchical) Paging: একক বিশাল Page Table একটানা RAM-এ রাখা অসম্ভব। তাই Page Table-কে আবার পেজ-সাইজের খণ্ডে ভাগ করে 2/3/4-লেভেল ট্রি বানানো হয় (যেমন x86-64 **4-level `9-9-9-9-12`**!)। কেবল ব্যবহৃত অংশই RAM-এ থাকে — তবে TLB মিস হলে মেমোরি অ্যাক্সেস সংখ্যা `L + 1` গুণ বাড়ে!',
          'Inverted Page Table (IPT): প্রতি প্রসেসের জন্য আলাদা টেবিল না রেখে **পুরো RAM-এর জন্য মাত্র ১টি টেবিল** — যেখানে প্রতিটি **Physical Frame**-এর জন্য ১টি এন্ট্রি থাকে (`<PID, page#>` সংরক্ষণ)। **বিশাল মেমোরি সাশ্রয়**, তবে সার্চ ধীর (তাই **Hash Table** লাগে) ও Page Sharing জটিল!',
          'Internal Fragmentation in Paging: **External Fragmentation = শূন্য (0)!** কিন্তু শেষ পেজটি পুরো পূর্ণ না হওয়ায় **Internal Fragmentation** থাকে (গড়ে `Page Size / 2` প্রতি প্রসেসে)।',
          'Protection & Valid/Invalid Bit: প্রতিটি PTE-তে থাকে **Valid/Invalid (`v/i`)** বিট, **Read/Write/Execute (R/W/X)** বিট, **Dirty (Modified) বিট** এবং **Reference (Accessed) বিট**!'
        ]
      },
      {
        heading: 'TLB (Translation Lookaside Buffer) & Effective Access Time (EAT)',
        body: 'Page Table RAM-এ থাকে বলে সাধারণ Paging-এ প্রতিটি মেমোরি অ্যাক্সেসে **২ বার RAM** পড়তে হয় (১ বার Page Table, ১ বার আসল ডেটা)। এই ধীরগতি দূর করে হার্ডওয়্যার অ্যাসোসিয়েটিভ ক্যাশ — **TLB**।',
        diagram: 'fig-os-paging-tlb',
        bullets: [
          'TLB কী?: CPU/MMU-এর ভেতর থাকা অত্যন্ত দ্রুত **Fully Associative Hardware Cache** যা সম্প্রতি ব্যবহৃত `<Page#, Frame#>` ম্যাপিং জমা রাখে। **TLB Hit** হলেই মাত্র ১টি RAM অ্যাক্সেসে ডেটা মেলে!',
          'TLB Hit ও Miss সময়: TLB সার্চ সময় `t_TLB`, RAM অ্যাক্সেস সময় `t_m`, Hit Ratio `α`। **Hit সময়** = `t_TLB + t_m`; **Miss সময়** = `t_TLB + 2 t_m` (TLB চেক → Page Table পড়া → ডেটা পড়া)।',
          'TLB EAT সূত্র (স্ট্যান্ডার্ড সিরিয়াল সার্চ): **`EAT = α(t_TLB + t_m) + (1 − α)(t_TLB + 2 t_m) = t_TLB + (2 − α) t_m`**! (TLB ও RAM সমান্তরালে সার্চ হলে `+ t_TLB` শুধু miss-এ যোগ হয় — প্রশ্নের ভাষা দেখবে!)।',
          'Context Switch ও ASID: নতুন প্রসেসে গেলে পুরনো TLB এন্ট্রি ভুল ম্যাপিং দিতে পারে — তাই **TLB Flush** করতে হয়। আধুনিক CPU **ASID (Address-Space Identifier)** ট্যাগ রেখে ফ্লাশ এড়ায়!',
          'Multi-Level Paging-এ TLB Miss: `k`-লেভেল Page Table হলে TLB Miss-এ **`(k + 1)` টি RAM অ্যাক্সেস** লাগে (`k` বার টেবিল হাঁটা + `1` বার ডেটা)!',
          'TLB Reach: `TLB Reach = (# of TLB Entries) × (Page Size)`। বড় পেজ (**Huge Pages: 2 MB / 1 GB**) ব্যবহার করলে TLB Reach বিশাল বাড়ে ও Miss কমে!'
        ]
      },
      {
        heading: 'Segmentation & Paged Segmentation',
        body: 'Paging হার্ডওয়্যারের সুবিধামতো সমান ভাগে কাটে, কিন্তু প্রোগ্রামার চিন্তা করে **Code, Data, Stack, Heap, Library** — এই যৌক্তিক অংশগুলোর নাম **Segment**।',
        bullets: [
          'Segment Logical Address: `<segment_number (s), offset (d)>`। প্রতিটি সেগমেন্টের দৈর্ঘ্য **পরিবর্তনশীল (variable)** হতে পারে।',
          'Segment Table (Base & Limit): প্রতিটি এন্ট্রিতে থাকে **`Base`** (ফিজিক্যাল শুরুর ঠিকানা) এবং **`Limit`** (সেগমেন্টের দৈর্ঘ্য)। হার্ডওয়্যার অবশ্যই চেক করে **`0 ≤ d < Limit`**; না হলে **Segmentation Fault (Trap)**!',
          'Paging বনাম Segmentation Fragmentation: **Paging**-এ থাকে **Internal Fragmentation** (External = 0); **Segmentation**-এ থাকে **External Fragmentation** (Internal = 0)!',
          'Sharing ও Protection সুবিধা: Segmentation-এ পুরো `Code` সেগমেন্টকে সহজেই `Read-Only + Execute` এবং একাধিক প্রসেসে শেয়ার করা যায় — যা Paging-এ কিছুটা সূক্ষ্মতর।',
          'Segmented Paging (Hybrid): প্রতিটি Segment-কে আবার স্থির আকারের **Page**-এ ভাগ করা হয় (যেমন Intel 80386 / Multics)। এতে **যৌক্তিক সুরক্ষা** মেলে এবং **External Fragmentation-ও শূন্য** হয়!',
          'Stack Growth Direction: সেগমেন্ট টেবিলে `Stack` সাধারণত উচ্চ ঠিকানা থেকে নিচে বাড়ে (Limit চেক উল্টো দিক থেকে)।'
        ]
      },
      {
        heading: 'Virtual Memory, Demand Paging & Page Fault EAT',
        body: 'একটি প্রোগ্রামের পুরো অংশ কখনোই একসাথে দরকার হয় না (**Principle of Locality**)। **Virtual Memory** ডিস্ককে RAM-এর সম্প্রসারণ হিসেবে দেখিয়ে ফিজিক্যাল RAM-এর চেয়ে বড় প্রোগ্রামও চালানোর সুযোগ দেয়!',
        bullets: [
          'Demand Paging ("Lazy Swapper"): প্রসেসের সব পেজ শুরুতে লোড না করে **কেবল যখন রেফারেন্স করা হয়** তখনই ডিস্ক থেকে RAM-এ আনা হয় (Valid/Invalid বিট = `i` হলে **Page Fault Trap**!)।',
          'Page Fault Handling-এর ৬টি ধাপ: (1) রেফারেন্স চেক (অবৈধ হলে segfault, বৈধ কিন্তু ডিস্কে থাকলে fault), (2) একটি খালি ফ্রেম খোঁজা (না থাকলে Page Replacement), (3) ডিস্ক থেকে পেজ পড়া (ধীর I/O!), (4) Page Table আপডেট (`v` বিট সেট), (5) প্রসেস Ready কিউতে ফেরত, (6) **ত্রুটিপূর্ণ নির্দেশ পুনরায় শুরু (restart instruction)**!',
          'Page Fault EAT (সর্বোচ্চ পরীক্ষিত সূত্র!): Page Fault হার `p` (`0 ≤ p ≤ 1`), RAM সময় `t_m`, Page Fault সার্ভিস সময় `t_pf` (সাধারণত **ms** স্কেলে!): **`EAT = (1 − p) × t_m + p × t_pf`**!',
          'ভয়ানক ধীরগতি (unit trap!): `t_m = 200 ns`, `t_pf = 8 ms = 8×10⁶ ns`, মাত্র **`p = 0.001 (0.1%)`** হলেই **`EAT = 8.2 µs` — অর্থাৎ ৪১ গুণ ধীর!!** তাই `p` কে অবশ্যই `10⁻⁶`-এর নিচে রাখতে হয়।',
          'Dirty (Modified) Bit অপটিমাইজেশন: পেজ প্রতিস্থাপনের সময় কেবল **`Dirty = 1`** হলে তবেই ডিস্কে write-back করতে হয়; **`Dirty = 0`** হলে সরাসরি overwrite করা যায় — এতে Page Fault সার্ভিস সময় প্রায় **অর্ধেক** হয়!',
          'Copy-on-Write (COW): `fork()`-এর পর প্যারেন্ট ও চাইল্ড একই ফিজিক্যাল পেজ **read-only** শেয়ার করে; যে কেউ প্রথম write করতে গেলে তখনই একটি আলাদা কপি তৈরি হয় — প্রসেস তৈরি অত্যন্ত দ্রুত হয়!'
        ]
      },
      {
        heading: 'Page Replacement (FIFO, OPT, LRU, Clock), Belady’s Anomaly & Thrashing',
        body: 'RAM-এর সব ফ্রেম ভর্তি থাকলে নতুন পেজ আনার জন্য একটি **victim page** বেছে বাদ দিতে হয় — লক্ষ্য হলো **Page Fault সংখ্যা সর্বনিম্ন করা**।',
        bullets: [
          'FIFO (First-In, First-Out): সবচেয়ে **পুরনো (প্রথমে আনা)** পেজটিকে সরিয়ে দেওয়া হয়। সহজ কিন্তু প্রায়ই জনপ্রিয় পেজ সরিয়ে দেয়। **ভয়ানক দোষ: Belady’s Anomaly!**',
          'Belady’s Anomaly (সর্বোচ্চ পরীক্ষিত!): সাধারণত ফ্রেম বাড়ালে Fault কমে, কিন্তু **FIFO-তে ফ্রেম সংখ্যা বাড়ালে কখনো কখনো Page Fault বেড়ে যেতে পারে!** (যেমন `1,2,3,4,1,2,5,1,2,3,4,5`-এ `3` ফ্রেমে **9 fault**, কিন্তু `4` ফ্রেমে **10 fault**!)।',
          'OPT / Belady’s Optimal Algorithm: ভবিষ্যতে **সবচেয়ে দেরিতে ব্যবহৃত হবে** (বা আর হবেই না) এমন পেজটি বাদ দেয়। **সর্বনিম্ন সম্ভব Page Fault** দেয়, কিন্তু ভবিষ্যৎ জানা অসম্ভব — তাই বেঞ্চমার্ক হিসেবে ব্যবহৃত হয়!',
          'LRU (Least Recently Used): অতীতে **সবচেয়ে আগে শেষবার ব্যবহৃত** পেজটি বাদ দেয় (Temporal Locality-র ওপর ভিত্তি করে চমৎকার ফল)। **Stack Property:** OPT ও LRU উভয়ই Stack Algorithm — তাই **Belady’s Anomaly কখনোই ঘটে না!**',
          'Clock (Second-Chance) Algorithm: বাস্তব OS-এ (Linux) খাঁটি LRU অত্যন্ত ব্যয়বহুল, তাই প্রতিটি পেজে ১টি **Reference Bit (`R`)** রেখে বৃত্তাকার ঘড়ির কাঁটা ঘোরানো হয় — `R == 1` হলে `0` করে দ্বিতীয় সুযোগ দেয়; `R == 0` পেলেই সরিয়ে দেয়!',
          'Thrashing ও Working-Set Model: অতিরিক্ত প্রসেস (উচ্চ Degree of Multiprogramming) রাখলে প্রতিটি প্রসেসের ফ্রেম এত কমে যায় যে প্রসেসগুলো **কাজের চেয়ে পেজিংয়েই বেশি সময় নষ্ট করে** — CPU Utilization হঠাৎ ধপাস করে পড়ে যায় (**Thrashing!**)। সমাধান: **Working-Set Model (`Δ` উইন্ডোতে সক্রিয় পেজ `WSS_i`, শর্ত `Σ WSS_i ≤ মোট ফ্রেম`)** এবং **Page Fault Frequency (PFF)**।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Contiguous Fitting, Paging vs Segmentation & Fragmentation Matrix',
        headers: ['Scheme / Algorithm', 'Internal Frag.', 'External Frag.', 'Hardware Table', 'Search / Access Cost', 'Key Strength / Flaw'],
        rows: [
          ['First Fit', 'No', 'Yes (50% rule)', 'Base + Limit', 'Fastest fit scan', 'Good speed & utilization'],
          ['Best Fit', 'No', 'Yes (tiny holes)', 'Base + Limit', 'Slow (full scan)', 'Creates unusable fragments'],
          ['Worst Fit', 'No', 'Yes', 'Base + Limit', 'Slow (full scan)', 'Depletes large holes fast'],
          ['Fixed Partition', 'Yes (high)', 'No', 'Base + Limit', 'O(1) simple', 'Wastes space in small jobs'],
          ['Paging', 'Yes (last page)', 'None (0)', 'Page Table + TLB', '1–2 RAM (w/ TLB)', 'Zero external frag; easy VM'],
          ['Multi-Level Paging', 'Yes (last page)', 'None (0)', 'Tree of PTs + TLB', 'k+1 RAM on TLB miss', 'Saves PT RAM for sparse VA'],
          ['Inverted Page Table', 'Yes (last page)', 'None (0)', '1 global table/RAM', 'Hash lookup + TLB', 'Minimal PT size; hard share'],
          ['Segmentation', 'None (0)', 'Yes', 'Seg Table (B, L)', '1 limit check + RAM', 'Logical sharing & R/W/X'],
          ['Paged Segmentation', 'Yes (last page)', 'None (0)', 'Seg Table → PT', '2 tables + TLB', 'Best of both; complex HW']
        ]
      },
      {
        title: 'Table 4.2: Page Replacement Algorithms Comparison (Including Stack Property & Anomaly)',
        headers: ['Algorithm', 'Victim Selection Rule', 'Belady’s Anomaly?', 'Stack Property?', 'Fault Rate', 'Practical OS Feasibility'],
        rows: [
          ['FIFO', 'Oldest loaded page', 'Yes (can occur!)', 'No', 'High / unpredictable', 'Easy queue, poor perf.'],
          ['OPT (Optimal)', 'Farthest future use', 'No', 'Yes', 'Lowest (theoretical)', 'Impossible (needs future)'],
          ['LRU', 'Least recently used', 'No', 'Yes', 'Very good (near OPT)', 'High HW cost if exact'],
          ['MRU (Most Recent)', 'Most recently used', 'No', 'Yes', 'Poor (except scans)', 'Good only for sequential'],
          ['LFU (Least Freq.)', 'Smallest access count', 'No', 'No (general)', 'Moderate', 'Old hot pages stick around'],
          ['Second-Chance (Clock)', 'Circular scan, R bit = 0', 'No (FIFO variant)', 'No', 'Good (approx. LRU)', 'Widely used (Linux/BSD)'],
          ['Enhanced Clock', '(R, M) pair lowest class', 'No', 'No', 'Better (saves writes)', 'Prefers clean (0,0) victim'],
          ['Working-Set Clock', 'Not in Δ window & R=0', 'No', 'N/A (global)', 'Prevents Thrashing', 'Production VM standard']
        ]
      },
      {
        title: 'Table 4.3: Classic Address Bit Splits & Page Table Size Benchmarks',
        headers: ['VA Width', 'Page Size', 'Offset Bits (d)', 'Page # Bits (p)', 'Total Pages (2^p)', 'Flat PT Size (4B/8B PTE)'],
        rows: [
          ['16-bit', '1 KB (2¹⁰)', '10 bits', '6 bits', '64 pages', '256 B (4B) / 512 B (8B)'],
          ['16-bit', '4 KB (2¹²)', '12 bits', '4 bits', '16 pages', '64 B (4B) / 128 B (8B)'],
          ['24-bit', '4 KB (2¹²)', '12 bits', '12 bits', '4,096 (4K)', '16 KB (4B) / 32 KB (8B)'],
          ['32-bit', '1 KB (2¹⁰)', '10 bits', '22 bits', '4M pages', '16 MB (4B) / 32 MB (8B)'],
          ['32-bit', '4 KB (2¹²)', '12 bits', '20 bits', '1M (2²⁰) pages', '4 MB (4B) / 8 MB (8B)'],
          ['32-bit', '8 KB (2¹³)', '13 bits', '19 bits', '512K pages', '2 MB (4B) / 4 MB (8B)'],
          ['32-bit', '4 MB (2²²)', '22 bits', '10 bits', '1,024 pages', '4 KB (4B) / 8 KB (8B)'],
          ['48-bit (x64)', '4 KB (2¹²)', '12 bits', '36 bits (9×4)', '64G (2³⁶) pages', '512 GB flat (must use 4-lvl!)']
        ]
      }
    ],
    formulas: [
      {
        name: 'Number of Pages & Offset Bits',
        eq: 'Pages = [[LAS|Page_Size]] = 2^(m − d)   |   Offset_bits d = log₂(Page_Size)',
        note: 'LAS = Logical Address Space (2^m bytes), m = logical address width in bits.'
      },
      {
        name: 'Single-Level Page Table Size',
        eq: 'PT_Size = (# of Pages) × (PTE_Size)',
        note: 'Per process! For 32-bit VA, 4 KB page, 4 B PTE: 2²⁰ × 4 B = 4 MB per process.'
      },
      {
        name: 'Inverted Page Table Size (Global)',
        eq: 'IPT_Size = [[RAM_Size|Page_Size]] × (Entry_Size)',
        note: 'Only ONE table for the entire system, proportional to physical frames rather than virtual space.'
      },
      {
        name: 'TLB Effective Access Time (EAT)',
        eq: 'EAT = α(t_TLB + t_m) + (1 − α)(t_TLB + 2 t_m) = t_TLB + (2 − α) t_m',
        note: 'α = TLB hit ratio (0..1), t_TLB = TLB lookup time, t_m = RAM access time.'
      },
      {
        name: 'TLB EAT with k-Level Page Table',
        eq: 'EAT_k = t_TLB + t_m + (1 − α)(k · t_m)',
        note: 'A TLB miss walks k page table levels in RAM plus 1 data access = (k + 1) RAM reads.'
      },
      {
        name: 'Demand Paging Effective Access Time (Page Fault EAT)',
        eq: 'EAT_pf = (1 − p) · t_m + p · t_pf',
        note: 'p = page fault rate; t_pf = page fault service time (convert ms → ns: ×10⁶!).'
      },
      {
        name: 'Max Allowable Page Fault Rate for Target Degradation',
        eq: 'p ≤ [[EAT_target − t_m|t_pf − t_m]]',
        note: 'Example: ≤10% slowdown means EAT_target = 1.10 × t_m.'
      },
      {
        name: 'Average Internal Fragmentation (Paging)',
        eq: 'Avg_Int_Frag = [[Page_Size|2]]   (per process)',
        note: 'Only the last allocated page of a process can be partially empty; external fragmentation is 0.'
      },
      {
        name: 'TLB Reach',
        eq: 'TLB_Reach = (# of TLB Entries) × Page_Size',
        note: 'Total memory addressable without incurring a TLB miss; larger/huge pages increase reach.'
      },
      {
        name: 'Working-Set Thrashing Condition',
        eq: 'D = Σ WSS_i > m   ⇒   Thrashing occurs',
        note: 'D = total demand for frames across active processes, m = total available physical frames.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 4.1: First Fit vs Best Fit vs Worst Fit Allocation',
        problem: 'Five memory partitions are available in order: `100 KB, 500 KB, 200 KB, 300 KB, 600 KB`. Four processes arrive in order: `P₁ = 212 KB, P₂ = 417 KB, P₃ = 112 KB, P₄ = 426 KB`. Allocate them using (a) First Fit, (b) Best Fit, and (c) Worst Fit. Which algorithm fits all four processes?',
        steps: `Part (a) — First Fit:
• \`P₁ (212 KB)\` → 500 KB block (288 KB left)
• \`P₂ (417 KB)\` → 600 KB block (183 KB left)
• \`P₃ (112 KB)\` → 288 KB leftover (176 KB left)
• \`P₄ (426 KB)\` → Max free block is 300 KB ⇒ **==Cannot allocate! (Wait)==**

Part (b) — Best Fit:
• \`P₁ (212 KB)\` → 300 KB block (88 KB left)
• \`P₂ (417 KB)\` → 500 KB block (83 KB left)
• \`P₃ (112 KB)\` → 200 KB block (88 KB left)
• \`P₄ (426 KB)\` → 600 KB block (174 KB left)
• **==All 4 processes allocated ✓==**

Part (c) — Worst Fit:
• \`P₁ (212 KB)\` → 600 KB block (388 KB left)
• \`P₂ (417 KB)\` → 500 KB block (83 KB left)
• \`P₃ (112 KB)\` → 388 KB leftover (276 KB left)
• \`P₄ (426 KB)\` → Max free block is 300 KB ⇒ **==Cannot allocate! (Wait)==**

Answer: ==Best Fit== uniquely satisfies all 4 processes in this classic dataset.`,
        shortcut: 'এটি Silberschatz-এর সবচেয়ে বিখ্যাত প্রশ্ন — হুবহু ডেটা পরীক্ষায় এলে **বাকি থাকা হোল সাইজ (leftover)** আপডেট করতে ভুলো না!'
      },
      {
        title: 'Example 4.2: Multi-Level & Inverted Page Table Size Calculations',
        problem: '(a) A 32-bit virtual address system has `4 KB` pages and `4-Byte` page table entries (PTE). Find the flat single-level page table size per process and the outer table size for a 2-level (`10-10-12`) split. (b) A 64-bit virtual system with `16 GB` physical RAM, `4 KB` pages, and `8-Byte` entries uses an Inverted Page Table (IPT). Find the total IPT size.',
        steps: `Part (a) — 32-bit Flat vs 2-Level Paging:
• Page Size = \`4 KB = 2¹² B\` ⇒ Offset bits \`d = 12\`
• Page # bits \`p = 32 − 12 = 20\` ⇒ Total pages = \`2²⁰ = 1,048,576 (1M)\`
• Flat PT Size = 2²⁰ × 4 B = 4 × 2²⁰ B = ==4 MB per process==
• 2-Level \`10-10-12\`:
  - Outer PT has \`2¹⁰ = 1024\` entries ⇒ 1024 × 4 B = ==4 KB== (fits in **1 single page!**)
  - Each Inner PT has \`2¹⁰ = 1024\` entries ⇒ 4 KB each (allocated only on demand).

Part (b) — 64-bit Inverted Page Table (IPT):
• Physical RAM = \`16 GB = 2⁴ × 2³⁰ = 2³⁴ Bytes\`
• Physical Frames = [[2³⁴|2¹²]] = \`2²² frames (4M)\`
• IPT Size = 2²² × 8 B = 2²⁵ B = ==32 MB total== (for ALL processes combined!)

Answer: Flat PT = ==4 MB/process==, Outer 2-Lvl = ==4 KB==, Global IPT = ==32 MB total==`,
        shortcut: 'IPT সূত্রে **Logical Address Width (64-bit)** একটি ফাঁদ — IPT শুধু **Physical RAM ÷ Page Size** দিয়ে বের হয়!'
      },
      {
        title: 'Example 4.3: TLB Effective Access Time (EAT) & Hit Ratio Impact',
        problem: 'A paged memory system has TLB lookup time `t_TLB = 20 ns` and RAM access time `t_m = 100 ns`. Calculate EAT if the TLB hit ratio is (a) `α = 80%`, and (b) `α = 98%`. Also compute the slowdown percentage relative to direct RAM access (`100 ns`).',
        steps: `Formula: EAT = α(t_TLB + t_m) + (1 − α)(t_TLB + 2 t_m)
• Hit cost = \`20 + 100 = 120 ns\`
• Miss cost = \`20 + 200 = 220 ns\`

Part (a): \`α = 0.80\`
EAT = 0.80(120) + 0.20(220) = 96 + 44 = ==140 ns==
Slowdown = [[140 − 100|100]] × 100% = ==40% slower==

Part (b): \`α = 0.98\`
EAT = 0.98(120) + 0.02(220) = 117.6 + 4.4 = ==122 ns==
Slowdown = [[122 − 100|100]] × 100% = ==22% slower==

Check Shortcut \`t_TLB + (2 − α)t_m\`:
(a) 20 + (1.2)(100) = 140 ns ✓; (b) 20 + (1.02)(100) = 122 ns ✓

Answer: (a) ==140 ns (40% slowdown)==; (b) ==122 ns (22% slowdown)==`,
        shortcut: 'বিদ্যুৎ-গতির শর্টকাট সূত্র: **`EAT = t_TLB + (2 − α) × t_m`** — এক লাইনেই সঠিক উত্তর!'
      },
      {
        title: 'Example 4.4: Demand Paging — Page Fault EAT & Maximum Fault Rate p',
        problem: 'RAM access time is `t_m = 200 ns` and average page fault service time is `t_pf = 8 ms`. (a) Find EAT if `1` out of every `1,000` memory accesses causes a page fault (`p = 0.001`). (b) Find the maximum acceptable page fault rate `p` so that performance degrades by at most `10%` (`EAT ≤ 220 ns`).',
        steps: `Unit Normalization (CRITICAL!):
• \`t_m = 200 ns\`
• \`t_pf = 8 ms = 8 × 10⁶ ns = 8,000,000 ns\`

Part (a): \`p = 0.001\`
EAT = (1 − 0.001)(200) + 0.001(8,000,000)
= 199.8 + 8,000 = ==8,199.8 ns (≈ 8.2 µs)==
Slowdown factor = [[8,199.8|200]] = ==41× slower! ==

Part (b): Target \`EAT ≤ 1.10 × 200 = 220 ns\`
200 + p(8,000,000 − 200) ≤ 220
p ≤ [[20|7,999,800]] ≈ ==2.5 × 10⁻⁶== (at most 1 fault per **400,000** accesses!)

Answer: (a) ==8,199.8 ns (41× slowdown)==; (b) ==p ≤ 2.5 × 10⁻⁶==`,
        shortcut: 'সবসময় `ms` কে `×10⁶` করে **`ns`** বানাও! `1 ms = 1,000,000 ns` — ইউনিট ভুল করলে পুরো অঙ্ক শূন্য!'
      },
      {
        title: 'Example 4.5: Page Replacement Trace (FIFO, LRU, OPT) & Belady’s Anomaly Proof',
        problem: '(a) For reference string `7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1` with `3` initially empty frames, calculate total Page Faults under FIFO, LRU, and OPT.\n(b) Prove **Belady’s Anomaly** on `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5` using FIFO with `3` frames vs `4` frames.',
        steps: `Part (a): 20 references, 3 frames (all faults start empty → first 3 always fault)
• **FIFO:** \`7,0,1\`(F,F,F) → \`2\`(rep 7,F) → \`0\`(H) → \`3\`(rep 0,F) → \`0\`(rep 1,F) → \`4\`(rep 2,F) → \`2\`(rep 3,F) → \`3\`(rep 0,F) → \`0\`(rep 4,F) → \`3\`(H) → \`2\`(H) → \`1\`(rep 2,F) → \`2\`(rep 3,F) → \`0\`(H) → \`1\`(H) → \`7\`(rep 0,F) → \`0\`(rep 1,F) → \`1\`(rep 2,F)
  Total FIFO Page Faults = ==15 faults== (5 hits)
• **LRU:** \`7,0,1\`(3F) → \`2\`(rep 7) → \`0\`(H) → \`3\`(rep 1) → \`0\`(H) → \`4\`(rep 2) → \`2\`(rep 3) → \`3\`(rep 0) → \`0\`(rep 4) → \`3\`(H) → \`2\`(H) → \`1\`(rep 0) → \`2\`(H) → \`0\`(rep 3) → \`1\`(H) → \`7\`(rep 2) → \`0\`(H) → \`1\`(H)
  Total LRU Page Faults = ==12 faults== (8 hits)
• **OPT:** \`7,0,1\`(3F) → \`2\`(rep 7) → \`0\`(H) → \`3\`(rep 1) → \`0\`(H) → \`4\`(rep 3) → \`2\`(H) → \`3\`(rep 4) → \`0\`(H) → \`3\`(H) → \`2\`(H) → \`1\`(rep 3) → \`2\`(H) → \`0\`(H) → \`1\`(H) → \`7\`(rep 2) → \`0\`(H) → \`1\`(H)
  Total OPT Page Faults = ==9 faults== (11 hits)

Part (b): Belady’s Anomaly Proof (\`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5\`)
• **FIFO (3 frames):** Faults = \`1,2,3,4,1,2,5,3,4\` (Hits on \`1,2,5\`) ⇒ ==9 faults==
• **FIFO (4 frames):** Faults = \`1,2,3,4,5,1,2,3,4,5\` (Hits only on first \`1,2\`!) ⇒ ==10 faults==
Since **4 frames > 3 frames** yet **10 faults > 9 faults**, Belady’s Anomaly is ==PROVEN ✓==!

Answer: (a) FIFO= ==15==, LRU= ==12==, OPT= ==9==; (b) FIFO 3F= ==9== vs 4F= ==10== (Anomaly!)`,
        shortcut: 'ক্লাসিক ২০-রেফারেন্স স্ট্রিং (`7,0,1,2,...`) মুখস্থ রাখো: **FIFO = 15, LRU = 12, OPT = 9** — আর Belady স্ট্রিংয়ে **3F = 9, 4F = 10**!'
      }
    ],
    setterTraps: [
      'Trap 1 (Internal vs External Fragmentation): Paging-এ External Fragmentation = 0 (থাকে শুধু শেষ পেজে Internal Frag.); Segmentation-এ Internal Fragmentation = 0 (থাকে External Frag.)!',
      'Trap 2 (Logical Width Trap in Inverted Page Table): Inverted Page Table-এর আকার Physical RAM ÷ Page Size দিয়ে নির্ধারিত হয় — Virtual Address 32-bit না 64-bit তাতে আকার বদলায় না!',
      'Trap 3 (Unit Mismatch ms vs ns in Page Fault EAT): t_m = 200 ns ও t_pf = 8 ms একসাথে যোগ কোরো না! আগে 8 ms = 8,000,000 ns করো (×10⁶)!',
      'Trap 4 (Does Belady’s Anomaly Happen in LRU/OPT?): কখনোই না! OPT ও LRU উভয়ই Stack Algorithm (inclusion property); Belady’s Anomaly কেবল FIFO (এবং নন-স্ট্যাক অ্যালগরিদমে) ঘটে!',
      'Trap 5 (Page Offset Never Translates): Logical Address থেকে Physical Address-এ যাওয়ার সময় কেবল p → f রূপান্তর হয়; Offset d সর্বদা হুবহু অপরিবর্তিত থাকে!',
      'Trap 6 (FIFO Hit Does Not Refresh Age!): FIFO-তে কোনো পেজ Hit হলে তার বয়স/অবস্থান বদলায় না (যে আগে এসেছিল সে-ই আগে যাবে); কিন্তু LRU-তে Hit হলে পেজটি "most recently used" হয়ে যায়!'
    ],
    uncommonFramework: `Uncommon Memory Management & Virtual Memory Attack Framework (BB AP / BUET CSE Written):
1. Normalize Units & Powers of Two: Convert KB (2¹⁰), MB (2²⁰), GB (2³⁰), ms (10⁶ ns) carefully before every calculation.
2. Address Split First: Write m (logical bits) = p (page bits) + d (offset bits = log₂ Page_Size); remember Page Table Size = 2^p × PTE_Size per process, while IPT = (RAM / Page_Size) × Entry_Size globally.
3. Separate TLB EAT vs Page Fault EAT: TLB = t_TLB + (2−α)t_m (serial search); Page Fault = (1−p)t_m + p·t_pf. Check whether parallel TLB search is explicitly stated.
4. Trace Page Replacement in a Grid: Show frame contents at EVERY reference, mark Hit (H) vs Fault (F), and maintain insertion order (FIFO) vs last-used timestamp (LRU) vs next-use distance (OPT).
5. Always State Fragmentation & Stack Properties: Conclude with Internal vs External frag, Belady’s Anomaly status, and Thrashing/Working-Set link when relevant.`,
    mcqs: [
      {
        q: 'Which type of fragmentation is completely ELIMINATED by pure Paging?',
        options: ['Internal Fragmentation', 'External Fragmentation', 'Both Internal and External', 'TLB Fragmentation'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Paging== ফিজিক্যাল মেমোরিকে সমান ফ্রেমে ভাগ করায় **External Fragmentation শূন্য (0)** হয়; কেবল শেষ পেজে Internal Fragmentation থাকে।'
      },
      {
        q: 'For a paged system with page size `4 KB`, what is the approximate average Internal Fragmentation per process?',
        options: ['0 Bytes', '1 KB', '2 KB', '4 KB'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'গড় Internal Fragmentation = `Page Size / 2 = 4 KB / 2` = ==2 KB== প্রতি প্রসেসে।'
      },
      {
        q: 'Which contiguous memory allocation algorithm scans all free holes and chooses the smallest hole large enough for the process (often leaving tiny unusable leftover fragments)?',
        options: ['First Fit', 'Best Fit', 'Worst Fit', 'Next Fit'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Best Fit== সবচেয়ে ছোট পর্যাপ্ত হোল বেছে নেয় — ফলে অবশিষ্ট গর্তগুলো অত্যন্ত ক্ষুদ্র ও অব্যবহার্য হয়ে পড়ে।'
      },
      {
        q: 'A 32-bit virtual address system uses `4 KB` pages and `4-Byte` PTEs. What is the size of a single-level page table for ONE process?',
        options: ['4 KB', '256 KB', '4 MB', '16 MB'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Pages = `2³² / 2¹² = 2²⁰` ⇒ PT Size = `2²⁰ × 4 B` = ==4 MB== প্রতি প্রসেসে।'
      },
      {
        q: 'How many Inverted Page Tables exist in an entire OS running 200 concurrent processes?',
        options: ['1 global table', '200 tables', '400 tables', '1 per thread'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Inverted Page Table== পুরো সিস্টেমে **মাত্র ১টি** থাকে — প্রতিটি ফিজিক্যাল ফ্রেমের জন্য ১টি এন্ট্রি।'
      },
      {
        q: 'A system has 64-bit virtual addresses, `16 GB` physical RAM, `4 KB` pages, and `8-Byte` entries. What is the total size of its Inverted Page Table?',
        options: ['16 MB', '32 MB', '64 MB', '16 GB'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Frames = `16 GB / 4 KB = 2³⁴ / 2¹² = 2²²` ⇒ IPT Size = `2²² × 8 B = 2²⁵ B` = ==32 MB==।'
      },
      {
        q: 'During Paging address translation from Logical `(p, d)` to Physical `(f, d)`, what happens to the offset `d`?',
        options: ['It is hashed through the TLB', 'It is doubled', 'It remains completely unchanged', 'It is subtracted from p'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'কেবল Page Number `p` রূপান্তরিত হয়ে Frame Number `f` হয়; ==Offset `d` অপরিবর্তিত থাকে==।'
      },
      {
        q: 'If TLB access time is `20 ns`, RAM access time is `100 ns`, and TLB hit ratio is `80%`, what is the Effective Access Time (EAT)?',
        options: ['120 ns', '136 ns', '140 ns', '220 ns'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`EAT = 0.8(120) + 0.2(220) = 96 + 44` = ==140 ns== (শর্টকাট: `20 + (2 − 0.8)×100 = 140`)।'
      },
      {
        q: 'Which of the following is the exact formula for Effective Access Time (EAT) in Demand Paging with page fault rate `p`, RAM time `t_m`, and fault service time `t_pf`?',
        options: ['(1 − p)t_m + p·t_pf', 'p·t_m + (1 − p)t_pf', 't_m / (1 − p)', 't_m + t_pf'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সঠিক সূত্র: ==`EAT = (1 − p)·t_m + p·t_pf`==।'
      },
      {
        q: 'Given RAM access `200 ns` and page fault service `8 ms`, what is the approximate EAT when page fault rate `p = 0.001`?',
        options: ['208 ns', '1,000 ns', '8,199.8 ns (≈ 8.2 µs)', '80,000 ns'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`EAT = 0.999(200) + 0.001(8,000,000) = 199.8 + 8,000` = ==8,199.8 ns==।'
      },
      {
        q: 'Which page replacement algorithm suffers from Belady’s Anomaly (increasing frames can unexpectedly increase page faults)?',
        options: ['OPT (Optimal)', 'LRU', 'FIFO', 'MRU'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==FIFO== স্ট্যাক অ্যালগরিদম নয়, তাই এতে **Belady’s Anomaly** ঘটে! OPT ও LRU-তে কখনো ঘটে না।'
      },
      {
        q: 'For the classic 20-reference string `7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1` with 3 frames, how many page faults occur under LRU vs OPT?',
        options: ['FIFO=12, LRU=9', 'LRU=12, OPT=9', 'LRU=15, OPT=12', 'LRU=9, OPT=12'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'এই ক্লাসিক স্ট্রিংয়ে **FIFO = 15**, ==LRU = 12, OPT = 9== টি page fault হয়!'
      },
      {
        q: 'On the Belady’s Anomaly string `1,2,3,4,1,2,5,1,2,3,4,5`, how many FIFO page faults occur with 3 frames vs 4 frames?',
        options: ['3 frames: 10, 4 frames: 9', '3 frames: 9, 4 frames: 10', '3 frames: 8, 4 frames: 8', '3 frames: 12, 4 frames: 6'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'ফ্রেম ৩ থেকে বাড়িয়ে ৪ করলে FIFO-তে ফল্ট ==9 → 10== হয়ে বেড়ে যায় — এটাই Belady’s Anomaly-র প্রমাণ!'
      },
      {
        q: 'What is the purpose of the Dirty (Modified) Bit inside a Page Table Entry (PTE)?',
        options: ['Tracks CPU priority', 'Avoids unnecessary disk write-back when evicting an unmodified page', 'Prevents Belady’s anomaly', 'Increases TLB size'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Dirty Bit = 0== হলে পেজটি ডিস্কের কপির সাথে হুবহু মিল আছে — তাই প্রতিস্থাপনে ডিস্কে লেখার (write-back) সময় বেঁচে যায়!'
      },
      {
        q: 'When a system spends substantially more time swapping pages between RAM and disk than executing useful instructions, causing CPU utilization to plummet, the phenomenon is called:',
        options: ['Aging', 'Thrashing', 'Belady’s Anomaly', 'Convoy Effect'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'অতিরিক্ত ডিগ্রি অব মাল্টিপ্রোগ্রামিং ও অপর্যাপ্ত ফ্রেমের কারণে ক্রমাগত পেজ-ফল্ট ঘটে CPU অলস হয়ে পড়াই ==Thrashing==।'
      },
      {
        q: 'Which algorithm is widely implemented in practical OSes (like Linux) to approximate LRU with minimal hardware overhead using a circular pointer and a reference bit?',
        options: ['OPT', 'Clock (Second-Chance)', 'Worst Fit', 'LIFO'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Clock (Second-Chance)== একটি Reference Bit (`R`) ব্যবহার করে কম খরচে LRU-র কাছাকাছি পারফরম্যান্স দেয়।'
      },
      {
        q: 'Which condition causes a hardware trap (Segmentation Fault) during Segmentation address translation for `(s, d)`?',
        options: ['d < Limit[s]', 'd ≥ Limit[s]', 'd = 0', 'Base[s] > 0'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'বৈধ অফসেটের শর্ত `0 ≤ d < Limit[s]`; যদি ==`d ≥ Limit[s]`== হয় তবে হার্ডওয়্যার Segmentation Fault ঘটায়।'
      },
      {
        q: 'Which technique lets `fork()` avoid immediately duplicating all physical memory pages of the parent until either process attempts to write to a page?',
        options: ['Thrashing', 'Copy-on-Write (COW)', 'Best Fit', 'Swapping'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '==Copy-on-Write (COW)== পেজগুলো read-only শেয়ার করে; কেবল প্রথম write হলেই কপি তৈরি করে।'
      },
      {
        q: 'If a TLB has 64 entries and the system uses `4 KB` pages, what is the TLB Reach?',
        options: ['64 KB', '128 KB', '256 KB', '4 MB'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`TLB Reach = 64 × 4 KB` = ==256 KB==।'
      },
      {
        q: 'According to Denning’s Working-Set Model, Thrashing begins when:',
        options: ['Σ WSS_i < total frames m', 'Σ WSS_i > total frames m', 'TLB hit ratio > 99%', 'Dirty bit = 0 for all pages'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'সব সক্রিয় প্রসেসের মোট Working-Set চাহিদা `D = Σ WSS_i` যদি ফিজিক্যাল ফ্রেম `m` ছাড়িয়ে যায় (==`D > m`==) তখনই Thrashing শুরু হয়!'
      }
    ],
    written: [
      {
        q: 'Explain Paging address translation with a TLB. A 32-bit system uses 4 KB pages, 4-Byte PTEs, TLB lookup = 20 ns, and RAM access = 100 ns. Calculate: (a) flat page table size per process, (b) outer page table size for a 2-level (10-10-12) scheme, and (c) Effective Access Time (EAT) at 80% and 98% TLB hit ratios.',
        marks: 10,
        diagram: 'fig-os-paging-tlb',
        framework: '1. Describe (p,d) → TLB → (f,d) | 2. Flat & 2-level PT size | 3. Compute EAT at α=0.80 and α=0.98.',
        modelAnswer: `Step 1 (Address Translation Flow):
CPU Logical Address \`(p, d)\` পাঠায় → প্রথমে দ্রুত **TLB** চেক হয়। **Hit (α)** হলে সাথে সাথে \`f\` পেয়ে RAM থেকে \`(f, d)\` পড়ে (\`t_TLB + t_m\`)। **Miss (1 − α)** হলে RAM-এর **Page Table** পড়ে \`f\` নেয়, TLB আপডেট করে ও আসল ডেটা পড়ে (\`t_TLB + 2t_m\`)।

Step 2 (Page Table Sizes):
• Offset \`d = log₂(4 KB) = 12 bits\`, Page # \`p = 32 − 12 = 20 bits\`.
• Flat PT = 2²⁰ × 4 B = ==4 MB per process==.
• 2-Level \`10-10-12\`: Outer PT = 2¹⁰ × 4 B = ==4 KB== (১টি ফ্রেমেই এঁটে যায়!)।

Step 3 (TLB EAT):
Formula: EAT = α(t_TLB + t_m) + (1 − α)(t_TLB + 2t_m) = t_TLB + (2 − α)t_m
• α = 0.80: EAT = 20 + (1.2)(100) = ==140 ns==
• α = 0.98: EAT = 20 + (1.02)(100) = ==122 ns==`
      },
      {
        q: 'For the reference string `7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1` with 3 empty frames, determine the exact number of Page Faults under FIFO, LRU, and Optimal (OPT). Also explain Belady’s Anomaly with a concrete 3-frame vs 4-frame counterexample.',
        marks: 10,
        framework: '1. Trace FIFO, LRU, and OPT fault counts accurately | 2. Define Belady’s Anomaly & prove on 1,2,3,4,1,2,5,1,2,3,4,5 | 3. State Stack Property.',
        modelAnswer: `Step 1 (20-Reference String, 3 Frames):
• **FIFO:** ==15 page faults== (5 hits)
• **LRU:** ==12 page faults== (8 hits)
• **OPT:** ==9 page faults== (11 hits — তাত্ত্বিক সর্বনিম্ন!)

Step 2 (Belady’s Anomaly):
সাধারণত ফ্রেম বাড়ালে Page Fault কমা উচিত, কিন্তু **FIFO**-তে কিছু রেফারেন্স স্ট্রিংয়ে ফ্রেম বাড়ালে Fault **উল্টো বেড়ে যায়**!
• উদাহরণ: \`1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5\`
  - FIFO **3 frames** = ==9 page faults==
  - FIFO **4 frames** = ==10 page faults== (বেড়ে গেল!)

Step 3 (কেন LRU/OPT নিরাপদ?):
OPT ও LRU হলো **Stack Algorithm** (inclusion property: \`n\` ফ্রেমের পেজ সেট সর্বদা \`n+1\` ফ্রেমের উপসেট) — তাই এগুলোতে Belady’s Anomaly **কখনোই ঘটে না!**`
      },
      {
        q: 'Compare Paging vs Segmentation across 5 dimensions. Then solve the Demand Paging problem: if RAM access time is 200 ns and average page fault service time is 8 ms, find (a) EAT for page fault rate p = 0.001, and (b) maximum allowed p so slowdown does not exceed 10%.',
        marks: 8,
        framework: '1. 5-point Paging vs Segmentation comparison | 2. Convert 8 ms → 8×10⁶ ns | 3. Solve EAT & max p inequality.',
        modelAnswer: `Step 1 (Paging vs Segmentation):
• **Division:** Paging সমান ফিক্সড সাইজে (OS/HW); Segmentation পরিবর্তনশীল যৌক্তিক অংশে (User/Code/Stack)।
• **External Fragmentation:** Paging = ==0==; Segmentation = **আছে**।
• **Internal Fragmentation:** Paging = **আছে** (শেষ পেজ, গড় Page/2); Segmentation = ==0==।
• **Table:** Page Table (\`p → f\`); Segment Table (\`s → Base, Limit\`)।
• **Protection/Sharing:** Segmentation-এ কোড/ডেটা শেয়ার ও R/W/X সুরক্ষা বেশি স্বাভাবিক।

Step 2 (Demand Paging EAT):
\`t_m = 200 ns\`, \`t_pf = 8 ms = 8,000,000 ns\`
(a) EAT = (1 − 0.001)(200) + 0.001(8,000,000) = 199.8 + 8,000 = ==8,199.8 ns (≈ 8.2 µs)==
(b) 200 + p(8,000,000 − 200) ≤ 220 ⇒ p ≤ [[20|7,999,800]] ≈ ==2.5 × 10⁻⁶==`
      },
      {
        q: 'What is Thrashing? Explain its cause using the Degree of Multiprogramming curve, and describe how the Working-Set Model and Page-Fault Frequency (PFF) prevent Thrashing. Briefly compare First Fit, Best Fit, and Worst Fit on partitions [100, 500, 200, 300, 600] KB for processes [212, 417, 112, 426] KB.',
        marks: 8,
        framework: '1. Define Thrashing & Working-Set condition D > m | 2. Explain PFF upper/lower thresholds | 3. Show First/Best/Worst Fit results.',
        modelAnswer: `Step 1 (Thrashing ও এর সমাধান):
• **কারণ:** মেমোরিতে অতিরিক্ত প্রসেস (উচ্চ Degree of Multiprogramming) দিলে প্রতি প্রসেসের ফ্রেম এত কমে যায় যে তারা কাজের চেয়ে Page Fault হ্যান্ডলিংয়েই সময় নষ্ট করে — ফলে CPU Utilization হঠাৎ শূন্যের কাছে নেমে যায় (**Thrashing**)।
• **Working-Set Model:** প্রতিটি প্রসেসের সাম্প্রতিক \`Δ\` উইন্ডোতে ব্যবহৃত স্বতন্ত্র পেজ সংখ্যা \`WSS_i\`। মোট চাহিদা \`D = Σ WSS_i > m\` (মোট ফ্রেম) হলে OS একটি প্রসেসকে **Swap-out (suspend)** করে!
• **Page-Fault Frequency (PFF):** Fault হার উচ্চ সীমা ছাড়লে অতিরিক্ত ফ্রেম দেয়; নিম্ন সীমার নিচে নামলে ফ্রেম ফেরত নেয়।

Step 2 (Contiguous Allocation Result):
Partitions: \`[100, 500, 200, 300, 600] KB\`, Processes: \`[212, 417, 112, 426] KB\`
• **First Fit:** 212→500, 417→600, 112→288, 426→**Fail!**
• **Best Fit:** 212→300, 417→500, 112→200, 426→600 ⇒ ==All 4 fit ✓==
• **Worst Fit:** 212→600, 417→500, 112→388, 426→**Fail!**`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
