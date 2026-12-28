// Operating Systems, Computer Architecture, Software Engineering & Web Tech — Part 2 (Chapters 5–7 | BB Assistant Programmer, Combined Bank Officer IT, BUET CSE Govt IT, BIBM)
// Reference: Silberschatz, Galvin & Gagne (Operating System Concepts), Tanenbaum (Modern Operating Systems), Patterson & Hennessy (Computer Organization and Design), Pressman / Sommerville (Software Engineering), Schwaber & Sutherland (Scrum Guide)

const CHAPTERS_5_TO_7 = [
  // =========================================================================
  // CHAPTER 5: File Systems, Disk Scheduling, RAID, I/O & Linux Permissions
  // =========================================================================
  {
    id: 'it-os-ch5-filesystems-disk-raid',
    title: 'Chapter 5: File Systems, Disk Scheduling, RAID, I/O & Linux Permissions',
    textbook: 'Silberschatz (Ch. 11–14) • Tanenbaum (Ch. 4–5) • Stallings (OS Ch. 11–12) • BB AP / Bank IT / BUET CSE / BIBM',
    basicsBn: 'র‍্যাম (RAM) ভোলাটাইল — বিদ্যুৎ চলে গেলেই সব ডেটা মুছে যায়। তাই স্থায়ীভাবে (non-volatile) ডেটা সংরক্ষণ, খুঁজে বের করা, সুরক্ষিত রাখা ও দ্রুত পড়ার জন্য অপারেটিং সিস্টেম ব্যবহার করে **File System** (Contiguous, Linked/FAT, Indexed ও **Unix Inode**)। হার্ডডিস্ক (HDD)-এর মেকানিক্যাল হেড নড়াচড়া কমাতে দরকার **Disk Scheduling** (`FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK`), ডেটার নির্ভরযোগ্যতা ও গতির জন্য **RAID** (`0 / 1 / 5 / 6 / 10`), CPU-কে ফ্রি রাখতে **Interrupt/DMA I/O**, আর নিরাপদ অ্যাক্সেস কন্ট্রোলের জন্য **Linux CLI ও `chmod` Octal Permissions** (`rwx`, `setuid`, `setgid`, `sticky bit`)। BB Assistant Programmer, Combined Bank IT, BIBM ও BUET CSE পরীক্ষায় Disk Head Movement, Unix Inode Max File Size, RAID Capacity/Write Penalty এবং `chmod`/`umask` থেকে প্রতি বছর সরাসরি গাণিতিক প্রশ্ন আসে!',
    sections: [
      {
        heading: 'File Attributes, Directory Structures & Free-Space Management',
        body: 'ফাইল হলো সংশ্লিষ্ট তথ্যের একটি নামকৃত লজিক্যাল একক (named collection of related information), আর ডিরেক্টরি হলো ফাইলের নামকে তার আসল মেটাডেটা (**FCB / Inode**) সাথে ম্যাপ করার সিম্বল টেবিল।',
        bullets: [
          '**File Attributes ও FCB/Inode**: Name, Identifier (inode #), Type, Location (disk block pointers), Size, Protection (rwx/ACL), Timestamps (`atime`, `mtime`, `ctime` — Linux-এ `ctime` হলো **metadata change time**, creation time নয়!)। এই মেটাডেটা থাকে **File Control Block (FCB)** বা Unix **Inode**-এ।',
          '**Single-Level ও Two-Level Directory**: Single-level-এ সবার ফাইল একই স্থানে থাকে (Naming collision ও grouping সমস্যা)। Two-level-এ প্রতি ইউজারের আলাদা UFD (User File Directory) থাকে, কিন্তু সাব-ডিরেক্টরি তৈরি করা যায় না।',
          '**Tree-Structured Directory**: আধুনিক OS-এর মানক কাঠামো — রুট (`/`) থেকে সাব-ডিরেক্টরির গাছ! Absolute path (`/etc/nginx/nginx.conf`) ও Relative path (`../logs/app.log`) সমর্থন করে।',
          '**Acyclic-Graph ও General Graph Directory**: শেয়ার্ড ফাইল/সাব-ডিরেক্টরির জন্য **Hard Link** (একই inode নম্বর, reference count বাড়ে, ভিন্ন পার্টিশনে কাজ করে না) ও **Symbolic/Soft Link** (নতুন inode যা টার্গেট পাথ স্টোর করে; টার্গেট মুছলে *dangling link* হয়)। General graph-এ সাইকেল এড়াতে **Garbage Collection** বা cycle detection লাগে।',
          '**Free-Space Management (৪টি পদ্ধতি)**: (১) **Bit Vector / Bitmap**: প্রতি ব্লকে ১ বিট (`1 = free, 0 = allocated` — `n` ব্লকের জন্য `n/8` বাইট; CPU bit-scan নির্দেশে দ্রুত!), (২) **Linked Free List**: সব ফ্রি ব্লক চেইনে যুক্ত (অতিরিক্ত স্পেস লাগে না, তবে contiguous ব্লক খোঁজা ধীর), (৩) **Grouping**: একটি ফ্রি ব্লকে `n−1` ফ্রি ঠিকানা + ১ পরবর্তী গ্রুপ ব্লকের ঠিকানা, (৪) **Counting**: `(start block, count)` জোড়া — Contiguous allocation-এ দারুণ কার্যকর!',
          '**VFS (Virtual File System) ও Mounting**: ভিন্ন ভিন্ন ফাইলসিস্টেম (`ext4`, `XFS`, `NTFS`, `FAT32`, `tmpfs`) একই ইউনিফাইড POSIX API (`open, read, write, lseek, close`) দিয়ে অ্যাক্সেস করতে Linux ব্যবহার করে **VFS** (`super_block`, `inode`, `dentry`, `file`)।'
        ]
      },
      {
        heading: 'File Allocation Methods: Contiguous, Linked (FAT), Indexed & Unix Inode',
        body: 'ডিস্ক ব্লকগুলোতে ফাইলের ডেটা কীভাবে সাজানো থাকবে তা নির্ধারণ করে ফাইলসিস্টেমের র‍্যান্ডম অ্যাক্সেস গতি, ফাইল বৃদ্ধির ক্ষমতা এবং ফ্র্যাগমেন্টেশন।',
        bullets: [
          '**Contiguous Allocation**: ফাইলের প্রতিটি ব্লক ডিস্কে পরপর থাকে; ডিরেক্টরি এন্ট্রিতে শুধু `(start, length)`। **সুবিধা**: দারুণ Sequential ও `O(1)` Random অ্যাক্সেস (ন্যূনতম seek!)। **অসুবিধা**: **External Fragmentation**, ফাইলের আকার আগে থেকে জানতে হয় ও ফাইল বড় করা (growth) কঠিন।',
          '**Linked Allocation**: প্রতিটি ব্লকে পরবর্তী ব্লকের পয়েন্টার থাকে। **সুবিধা**: External Fragmentation **শূন্য**, ফাইল সহজে বাড়ে। **অসুবিধা**: **Random access অত্যন্ত ধীর (`O(n)`)**, পয়েন্টার ওভারহেড (4 B/block), ও একটি লিংক নষ্ট হলে পুরো ফাইল ভেঙে যায়!',
          '**FAT (File Allocation Table)**: Linked Allocation-এর স্মার্ট রূপ — সব পয়েন্টার ডেটা ব্লক থেকে সরিয়ে ডিস্কের শুরুতে একটি টেবিলে (ও RAM-এ ক্যাশ) রাখা হয়! এতে **Random Access অনেক দ্রুত** হয়। **FAT16**: max `65,525` ক্লাস্টার (~2–4 GB); **FAT32**: `28-bit` এন্ট্রি (`~2^28` ক্লাস্টার, **একক ফাইল সর্বোচ্চ `4 GB − 1 B`**!)।',
          '**Indexed Allocation**: প্রতিটি ফাইলের একটি **Index Block** থাকে যেখানে তার সব ডেটা ব্লকের ঠিকানা সাজানো থাকে। **সুবিধা**: External Fragmentation নেই + সরাসরি `O(1)` Random অ্যাক্সেস! **অসুবিধা**: ছোট ফাইলেও পুরো ১টি Index Block অপচয় হয়।',
          '**Unix Inode (Combined Multi-Level Index)**: একটি ক্লাসিক Unix/ext3 Inode-এ থাকে **12টি Direct**, **1টি Single Indirect**, **1টি Double Indirect**, এবং **1টি Triple Indirect** ব্লক পয়েন্টার! (সাধারণত inode-এ ফাইলের *নাম* থাকে না — নাম থাকে ডিরেক্টরি এন্ট্রিতে!)।',
          '**Unix Inode Max File Size সূত্র**: যদি ব্লক সাইজ `B` ও পয়েন্টার সাইজ `P` হয়, তবে প্রতি ব্লকে পয়েন্টার `k = ⌊B / P⌋`। মোট সর্বোচ্চ ব্লক সংখ্যা = **`12 + k + k^2 + k^3`**, আর সর্বোচ্চ ফাইল সাইজ = `(12 + k + k^2 + k^3) × B`! (আধুনিক **ext4** ইনোড **Extent Tree** ব্যবহার করে অনেক বড় ফাইল ও কম মেটাডেটা নিশ্চিত করে)।'
        ]
      },
      {
        heading: 'HDD Geometry, Disk Access Time & Disk Scheduling Algorithms',
        body: 'HDD-তে একটি ডেটা পড়তে মোট সময় (Disk Access Time) তিনটি অংশের যোগফল: **Seek Time** (সবচেয়ে ধীর, ~3–10 ms) + **Rotational Latency** (`½ × rotation time`) + **Transfer Time** (+ controller overhead)। তাই OS **Seek Distance** কমাতে Disk Scheduling চালায়।',
        diagram: 'fig-os-disk-raid',
        bullets: [
          '**Rotational Latency**: ডিস্কের গতি `RPM` হলে ১ পূর্ণ ঘূর্ণন = [[60|RPM]] s = [[60,000|RPM]] ms; তাই গড় Rotational Latency = **আধা ঘূর্ণন** (`[[30,000|RPM]] ms`)! যেমন `7200 RPM` ⇒ `1 rev = 8.33 ms`, avg latency = **`4.17 ms`**, আর `15000 RPM` ⇒ `2.0 ms`।',
          '**FCFS (First-Come, First-Served)**: রিকোয়েস্ট যে ক্রমে আসে সেই ক্রমেই সার্ভ করে। সবচেয়ে ন্যায্য (Starvation-মুক্ত), কিন্তু **ওয়াইল্ড হেড সুইং** হওয়ায় Seek Time অনেক বেশি হয়!',
          '**SSTF (Shortest Seek Time First)**: বর্তমান হেড অবস্থান থেকে **নিকটতম** রিকোয়েস্টটি আগে সার্ভ করে। গড় Seek Time অনেক কমে যায়, কিন্তু **Starvation (অনাহার)** হতে পারে (দূরের রিকোয়েস্ট অনির্দিষ্টকাল আটকে থাকতে পারে!)।',
          '**SCAN (Elevator Algorithm)**: হেড এক দিক বরাবর **ডিস্কের শেষ প্রান্ত (`0` বা `max−1`) পর্যন্ত** গিয়ে প্রতিটি রিকোয়েস্ট সার্ভ করে, তারপর দিক উল্টে ফেরে। Starvation-মুক্ত, তবে প্রান্তের তুলনায় মাঝের সিলিন্ডারগুলো বেশি ঘন ঘন ভিজিট হয়।',
          '**C-SCAN (Circular SCAN)**: হেড এক দিক বরাবর শেষ প্রান্তে (`max−1`) গিয়ে **কোনো সার্ভিস না করে** শুরুতে (`0`) জাম্প করে এবং একই দিকে আবার সার্ভিস দেয়! এতে **Uniform Wait Time** মেলে (সিলিন্ডার প্রান্তগুলোর পক্ষপাতিত্ব দূর হয়!)।',
          '**LOOK ও C-LOOK**: SCAN/C-SCAN-এর উন্নত সংস্করণ — অকারণে একেবারে `0` বা `max−1` প্রান্তে না গিয়ে ওই দিকের **সর্বশেষ প্রকৃত রিকোয়েস্ট** থেকেই ঘুরে আসে (বা অন্য দিকের সর্বনিম্ন রিকোয়েস্টে লাফ দেয়)! আধুনিক Linux-এ **BFQ / mq-deadline / none (NVMe)** ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'RAID Levels (0, 1, 5, 6, 10): Striping, Mirroring, Parity & Write Penalty',
        body: '**RAID (Redundant Array of Independent Disks)** একাধিক ফিজিক্যাল ডিস্ককে একটি লজিক্যাল ইউনিটে যুক্ত করে পারফরম্যান্স, ক্ষমতা ও ফল্ট-টলারেন্স বাড়ায় (মনে রেখো: **RAID কোনো Backup নয়** — ransomware বা ভুলবশত `rm` হলে সব ডিস্ক থেকেই সাথে সাথে মুছে যায়!)।',
        bullets: [
          '**RAID 0 (Striping — No Redundancy)**: ন্যূনতম `2` ডিস্ক; ব্যবহারযোগ্য ক্ষমতা = **`N × S` (100%)**। সর্বোচ্চ Read/Write গতি ও Write Penalty = **`1`**। কিন্তু **ফল্ট টলারেন্স = `0`** — ১টি ডিস্ক নষ্ট হলে পুরো অ্যারের সব ডেটা ধ্বংস!',
          '**RAID 1 (Mirroring)**: ন্যূনতম `2` ডিস্ক; ব্যবহারযোগ্য ক্ষমতা = **`(N/2) × S` (50%)** (একটি `2`-ডিস্ক মিররে `S`)। যেকোনো ১টি ডিস্ক (বা ভিন্ন মিরর জোড়ার একাধিক ডিস্ক) নষ্ট হলেও চলে; Write Penalty = **`2`** (প্রতি লেখায় ২টি ডিস্কে লিখতে হয়)।',
          '**RAID 5 (Striping + Single Distributed Parity)**: ন্যূনতম `3` ডিস্ক; ব্যবহারযোগ্য ক্ষমতা = **`(N−1) × S`** (১টি ডিস্কের সমপরিমাণ প্যারিটি সব ডিস্কে ঘুরিয়ে রাখা হয়, তাই RAID 4-এর dedicated parity bottleneck নেই!)। **১টি ডিস্ক** ফেলিউর সহ্য করে। Small random Write Penalty = **`4` I/O** (`Read Old Data + Read Old Parity + Write New Data + Write New Parity`!)।',
          '**RAID 6 (Striping + Dual Distributed Parity — P+Q)**: ন্যূনতম `4` ডিস্ক; ব্যবহারযোগ্য ক্ষমতা = **`(N−2) × S`**। **যেকোনো ২টি ডিস্ক** একসাথে নষ্ট হলেও ডেটা নিরাপদ! Small random Write Penalty = **`6` I/O** (`Read Data+P+Q`, `Write Data+P+Q`)। বড় ডিস্ক (>4 TB) রি-বিল্ডে URE ঝুঁকি থাকায় এন্টারপ্রাইজে RAID 5-এর বদলে RAID 6 জনপ্রিয়।',
          '**RAID 10 (RAID 1+0 — Mirror then Stripe)**: ন্যূনতম `4` ডিস্ক (জোড় সংখ্যা); ব্যবহারযোগ্য ক্ষমতা = **`(N/2) × S` (50%)**। প্রতিটি জোড়া থেকে ১টি করে ডিস্ক (সর্বোচ্চ `N/2`!) নষ্ট হলেও নিরাপদ — তবে **একই মিরর জোড়ার ২টি ডিস্ক** একসাথে ফেল করলে ডেটা হারায়! Write Penalty = **`2`** — তাই **OLTP ব্যাংকিং ডেটাবেসের জন্য সেরা**!',
          '**RAID 01 (Stripe then Mirror)**: প্রথমে স্ট্রাইপ করে তারপর মিরর করা হয়। RAID 10-এর তুলনায় **কম নির্ভরযোগ্য** কারণ ভিন্ন স্ট্রাইপের ২টি ডিস্ক ফেল করলেই পুরো অ্যারে ভেঙে পড়তে পারে; তাই বাস্তবে সর্বদা **RAID 10** প্রাধান্য পায়।'
        ]
      },
      {
        heading: 'I/O Management: Polling (Programmed I/O), Interrupt-Driven I/O & DMA',
        body: 'CPU-এর গতি ন্যানোসেকেন্ডে আর ডিস্ক/নেটওয়ার্ক I/O-এর গতি মিলিসেকেন্ডে! এই বিশাল স্পিড-গ্যাপ সামলাতে তিনটি প্রধান ডেটা ট্রান্সফার কৌশল এবং Spooling/Buffering ব্যবহৃত হয়।',
        bullets: [
          '**Polling / Programmed I/O (Busy-Waiting)**: CPU বারবার ডিভাইস স্ট্যাটাস রেজিস্টার চেক (`while (busy);`) করে এবং প্রতিটি ওয়ার্ড নিজে ট্রান্সফার করে। অতি দ্রুত ডিভাইসে লো ল্যাটেন্সি দিলেও ধীর ডিভাইসে **CPU সময় চরমভাবে অপচয়** করে!',
          '**Interrupt-Driven I/O**: CPU ডিভাইসকে কমান্ড দিয়ে অন্য প্রসেস চালাতে চলে যায়; ডেটা রেডি হলে ডিভাইস **IRQ** (Interrupt Request) পাঠায়, তখন CPU কাজ থামিয়ে **ISR (Interrupt Service Routine)** চালিয়ে ডেটা নেয়। তবে প্রতি বাইট/ওয়ার্ডে ইন্টারাপ্ট এলে হাই-স্পিড ডিভাইসে context switch ওভারহেড বেড়ে যায়।',
          '**DMA (Direct Memory Access)**: একটি ডেডিকেটেড **DMA Controller** (যেমন Intel 8237) CPU-এর হস্তক্ষেপ ছাড়াই সরাসরি **Device ↔ RAM** পুরো ব্লক ট্রান্সফার করে! CPU শুধু শুরুতে `(Memory Address, Byte Count, Direction)` সেট করে এবং সম্পূর্ণ ব্লক শেষে **মাত্র ১টি ইন্টারাপ্ট** পায়।',
          '**Cycle Stealing vs Burst Mode DMA**: **Burst Mode**-এ DMA পুরো ব্লক না পাঠানো পর্যন্ত সিস্টেম বাস দখলে রাখে (সর্বোচ্চ গতি, কিন্তু CPU স্থগিত)। **Cycle Stealing**-এ DMA প্রতিবার CPU-এর ১টি বাস সাইকেল “ধার” করে ১ ওয়ার্ড পাঠায় — CPU ও DMA সমান্তরালে চলে!',
          '**Memory-Mapped I/O vs Port-Mapped (Isolated) I/O**: Memory-Mapped I/O-তে ডিভাইস রেজিস্টার সাধারণ RAM অ্যাড্রেস স্পেসে থাকে (`MOV/LDR` দিয়েই অ্যাক্সেস, RISC/ARM-এ স্ট্যান্ডার্ড)। Isolated I/O-তে আলাদা `IN / OUT` নির্দেশ ও অ্যাড্রেস স্পেস থাকে (x86)।',
          '**Buffering, Caching & Spooling**: **Buffering** = স্পিড ও সাইজ অমিল সামলাতে অস্থায়ী মেমোরি (Double Buffering)। **Caching** = দ্রুত মেমোরিতে আসল ডেটার *কপি* রাখা। **Spooling** = প্রিন্টারের মতো non-shareable ডিভাইসের কাজ ডিস্ক কিউতে জমিয়ে ক্রমান্বয়ে চালানো!'
        ]
      },
      {
        heading: 'Linux CLI Essentials, File Permissions (rwx / Octal), umask & Special Bits',
        body: 'ব্যাংক ও সরকারি IT সার্ভারে Linux প্রায় সর্বজনীন। পরীক্ষায় ফাইল/ডিরেক্টরি পারমিশনের সূক্ষ্ম পার্থক্য, `chmod` অক্টাল হিসাব, `umask`, এবং বিশেষ বিট (**`setuid`, `setgid`, `sticky bit`**) খুব জনপ্রিয়।',
        bullets: [
          '**`rwx` মান ও ৩টি শ্রেণি**: `r` (Read) = **`4`**, `w` (Write) = **`2`**, `x` (Execute) = **`1`** (`− = 0`)। ৩টি অক্টাল ডিজিট: **`Owner (u) | Group (g) | Others (o)`**। উদাহরণ: `-rwxr-xr--` = **`754`** (`7 = 4+2+1`, `5 = 4+1`, `4 = 4`)।',
          '**ফাইল বনাম ডিরেক্টরিতে `rwx` পার্থক্য (অতি গুরুত্বপূর্ণ!)**: ডিরেক্টরিতে `r` = ভিতরের ফাইলের *নাম* লিস্ট করা (`ls`), `x` = ডিরেক্টরিতে প্রবেশ (`cd`) ও ইনোড অ্যাক্সেস! **ফাইল মুছতে (delete/rename)** ফাইলটির `w` নয় বরং তার **প্যারেন্ট ডিরেক্টরির `w` ও `x`** পারমিশন লাগে!',
          '**`umask` সূত্র (Bitwise AND NOT)**: নতুন **ফাইলের** বেস পারমিশন **`666`** (কখনো ডিফল্ট `x` থাকে না!) এবং নতুন **ডিরেক্টরির** বেস **`777`**। সঠিক সূত্র: **`Result = Base & (~umask)`** — দশমিক বিয়োগ নয়! যেমন `umask 027` ⇒ ফাইল = `640`, ডিরেক্টরি = `750`; আর `umask 037` ⇒ ফাইল = **`640`** (`666 − 037 = 629` ভুল!)।',
          '**Special Bits (৪র্থ লিডিং অক্টাল ডিজিট)**: **`setuid` (`4000`, owner-এ `s`/`S`)** = এক্সিকিউটেবল রান করার সময় ব্যবহারকারীর বদলে **ফাইলের মালিকের** (যেমন `root` — `/usr/bin/passwd`) অধিকার পায়! **`setgid` (`2000`, group-এ `s`/`S`)** = গ্রুপের অধিকার / ডিরেক্টরিতে নতুন ফাইল প্যারেন্ট গ্রুপ ইনহেরিট করে। **`sticky bit` (`1000`, others-এ `t`/`T`)** = শেয়ার্ড ডিরেক্টরিতে (যেমন `/tmp` = **`1777`**) কেবল **ফাইলের মালিক বা root** ফাইল মুছতে পারে!',
          '**Ownership ও Symbolic `chmod`**: `chown user:group file` মালিক/গ্রুপ বদলায়; `chmod u+x,g-w,o=r script.sh`। বড় হাতের **`S`** বা **`T`** মানে বিশেষ বিট চালু আছে কিন্তু সংশ্লিষ্ট `x` বিট **বন্ধ**!',
          '**High-Yield Admin CLI**: `ls -la` (হিডেন+পারমিশন), `ps aux` / `top` / `htop`, `df -h` (ডিস্ক স্পেস), `du -sh` (ডিরেক্টরি সাইজ), `ls -i` (inode নম্বর), `ln` (hard) vs `ln -s` (symlink), `grep -rn`, `chmod`, `kill -9` (`SIGKILL`, catchable নয়!) vs `kill -15` (`SIGTERM`, graceful)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 5.1: File Allocation Methods Comparison',
        headers: ['Method', 'Sequential / Random', 'External Frag.', 'File Growth', 'Key Overhead / Trait'],
        rows: [
          ['Contiguous', 'Fast / O(1) Fast', 'Yes (High)', 'Hard (needs copy)', 'Only (start, len) in directory'],
          ['Linked (Block Ptr)', 'Fast / O(n) Very Slow', 'None (0%)', 'Easy (dynamic)', 'Pointer per block; fragile chain'],
          ['Linked via FAT', 'Fast / Much Faster', 'None (0%)', 'Easy (dynamic)', 'FAT table cached in RAM; 4GB FAT32'],
          ['Single-Level Index', 'Fast / O(1) Fast', 'None (0%)', 'Limited by blk size', '1 whole index blk even for 10B file'],
          ['Multi-Level Index', 'Fast / O(1) Bounded', 'None (0%)', 'Very Large', '2–3 extra disk reads for huge files'],
          ['Unix Inode (ext3)', 'Fast / Fast (small)', 'None (0%)', 'Up to ~4 TiB (4KB)', '12 direct + 1S + 1D + 1T indirect'],
          ['Extent Tree (ext4)', 'Very Fast / Fast', 'Minimal', 'Up to 16 TiB+ file', 'Stores contiguous (start, count) runs'],
          ['B-Tree / B+Tree (XFS)', 'Very Fast / Fast', 'Minimal', 'Exabytes', 'Scales for millions of files/dir']
        ]
      },
      {
        title: 'Table 5.2: RAID Levels Comparison (N Disks, Each Capacity S)',
        headers: ['RAID', 'Min Disks', 'Usable Capacity', 'Fault Tolerance', 'Write Penalty', 'Best Use Case'],
        rows: [
          ['RAID 0 (Stripe)', '2', 'N × S (100%)', '0 disks (Unsafe)', '1 I/O', 'Temp cache, scratch, video edit'],
          ['RAID 1 (Mirror)', '2', '(N/2) × S (50%)', '1 per mirror pair', '2 I/O', 'OS boot volume, small critical DB'],
          ['RAID 4 (Ded. Parity)', '3', '(N−1) × S', '1 disk', '4 I/O', 'Legacy (parity disk bottleneck!)'],
          ['RAID 5 (Dist. Parity)', '3', '(N−1) × S', '1 disk', '4 I/O', 'Read-heavy file/web servers'],
          ['RAID 6 (Dual P+Q)', '4', '(N−2) × S', 'Any 2 disks', '6 I/O', 'Large archival / NAS (>4 TB HDDs)'],
          ['RAID 10 (1+0)', '4 (even)', '(N/2) × S (50%)', '1/pair (up to N/2)', '2 I/O', 'Banking OLTP, VMs, high-write DB'],
          ['RAID 01 (0+1)', '4 (even)', '(N/2) × S (50%)', '1 disk guaranteed', '2 I/O', 'Rarely used (worse than RAID 10)'],
          ['RAID 50 (5+0)', '6', '(N−G) × S', '1 per sub-group', '4 I/O', 'Large enterprise storage arrays']
        ]
      },
      {
        title: 'Table 5.3: Linux Octal Permissions, Special Bits & Disk Schedulers',
        headers: ['Item / Code', 'Value / Rule', 'Meaning / Behavior', 'Exam Trap / Note'],
        rows: [
          ['r / w / x', '4 / 2 / 1', 'Read / Write / Execute', 'Dir delete needs parent dir w + x'],
          ['chmod 644', 'rw-r--r--', 'Standard regular data file', 'Owner r/w, group & others read-only'],
          ['chmod 755', 'rwxr-xr-x', 'Standard dir or script/bin', 'Owner full, others read & traverse'],
          ['setuid (4000)', 'chmod 4755', 'Runs with file owner EUID', 'Lowercase s = x on; uppercase S = x off'],
          ['setgid (2000)', 'chmod 2750', 'Runs as group / inherits dir grp', 'Useful for shared team folders'],
          ['sticky (1000)', 'chmod 1777', 'Only owner/root can unlink', 'Used on /tmp; lowercase t / upper T'],
          ['umask 027', 'File 640 / Dir 750', 'Masks bits via Base & (~umask)', 'Never subtract decimally! (037 → 640)'],
          ['SSTF Scheduler', 'Closest cyl next', 'Lowest avg seek (greedy)', 'Can cause starvation of far requests'],
          ['SCAN vs C-SCAN', 'Elevator / Circular', 'Hits disk end (0 or max−1)', 'C-SCAN gives uniform wait time'],
          ['LOOK vs C-LOOK', 'Last req reversal', 'Skips empty space to disk end', 'Lower head movement than SCAN/C-SCAN']
        ]
      }
    ],
    formulas: [
      { name: 'Pointers per Index Block', eq: 'k = ⌊[[B|P]]⌋', note: 'B = block size (bytes), P = pointer size (bytes)' },
      { name: 'Unix Inode Max File Size', eq: 'MaxSize = (d + k + k^2 + k^3) × B', note: 'd = direct ptrs (usually 12), k = ⌊B/P⌋' },
      { name: 'Average Rotational Latency', eq: 'T_rot,avg = [[1|2]] × [[60,000|RPM]] ms = [[30,000|RPM]] ms', note: 'Half of one full platter revolution' },
      { name: 'Total Disk Access Time', eq: 'T_access = T_seek + T_rot,avg + [[Data Size|Transfer Rate]] + T_ctrl', note: 'Convert KB/MB units consistently (1000 vs 1024)' },
      { name: 'RAID Usable Capacity', eq: 'R0: N·S | R1/10: [[N|2]]·S | R5: (N−1)·S | R6: (N−2)·S', note: 'N = total disks, S = single (smallest) disk size' },
      { name: 'RAID Random Write Penalty', eq: 'IOPS_eff = [[IOPS_read + WP × IOPS_write|1]]  (WP: R0=1, R1/10=2, R5=4, R6=6)', note: 'Total disk I/Os needed per host write' },
      { name: 'Bitmap Free-Space Size', eq: 'Bitmap (bytes) = ⌈[[Total Disk Size|8 × Block Size]]⌉', note: '1 bit tracks each disk block' },
      { name: 'FAT Table Size', eq: 'FAT Size = [[Disk Size|Cluster Size]] × Entry Bytes', note: 'FAT16=2 B, FAT32=4 B (28-bit addr)' },
      { name: 'Effective Linux Permission (umask)', eq: 'Perm = Base & (~umask)   (File Base=666, Dir Base=777)', note: 'Bitwise AND NOT — never decimal subtract!' },
      { name: 'Total Disk Head Movement', eq: 'THM = ∑ ∣c_(i+1) − c_i∣   (from initial head c_0)', note: 'Count every hop including end/jump per policy' }
    ],
    workedExamples: [
      {
        title: 'Example 5.1: Complete Disk Scheduling Trace (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK)',
        problem: 'A disk has `200` cylinders numbered `0–199`. The read/write head is currently at cylinder **`53`**, previously moving toward **higher cylinder numbers (`199`)**. The pending request queue is: `98, 183, 37, 122, 14, 124, 65, 67`. Compute the exact head movement sequence and **Total Head Movement (THM)** for all 6 algorithms (using standard Silberschatz convention for C-SCAN/C-LOOK).',
        diagram: 'fig-os-disk-raid',
        steps: `Given: Range \`0–199\`, Head = \`53\`, Direction = toward \`199\` (increasing).
Sorted Requests: \`14, 37, |53|, 65, 67, 98, 122, 124, 183\`.

Step 1 — **FCFS** (arrival order):
Path: \`53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67\`
THM = \`∣98−53∣ + ∣183−98∣ + ∣37−183∣ + ∣122−37∣ + ∣14−122∣ + ∣124−14∣ + ∣65−124∣ + ∣67−65∣\`
= \`45 + 85 + 146 + 85 + 108 + 110 + 59 + 2\` = ==640 cylinders==

Step 2 — **SSTF** (always nearest remaining cylinder):
Path: \`53 → 65 (12) → 67 (2) → 37 (30) → 14 (23) → 98 (84) → 122 (24) → 124 (2) → 183 (59)\`
THM = \`12 + 2 + 30 + 23 + 84 + 24 + 2 + 59\` = ==236 cylinders==

Step 3 — **SCAN (Elevator)** (reaches end \`199\`, then reverses):
Path: \`53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 → 37 → 14\`
THM = \`(199 − 53) + (199 − 14) = 146 + 185\` = ==331 cylinders==

Step 4 — **C-SCAN** (reaches \`199\`, jumps to \`0\`, services \`14, 37\`):
Path: \`53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 → 0 → 14 → 37\`
THM = \`(199 − 53) + (199 − 0) + (37 − 0) = 146 + 199 + 37\` = ==382 cylinders==
(নোট: কোনো বই যদি \`199 → 0\` রিটার্ন জাম্প বাদ দেয়, তবে মান \`183\` — পরীক্ষায় শর্ত উল্লেখ থাকলে সেভাবে লিখবে!)

Step 5 — **LOOK** (turns around at highest request \`183\`):
Path: \`53 → 65 → 67 → 98 → 122 → 124 → 183 → 37 → 14\`
THM = \`(183 − 53) + (183 − 14) = 130 + 169\` = ==299 cylinders==

Step 6 — **C-LOOK** (jumps from \`183\` to lowest request \`14\`, then \`37\`):
Path: \`53 → 65 → 67 → 98 → 122 → 124 → 183 → 14 → 37\`
THM = \`(183 − 53) + (183 − 14) + (37 − 14) = 130 + 169 + 23\` = ==322 cylinders==
(নোট: রিটার্ন জাম্প \`183 → 14\` বাদ দিলে \`130 + 23 = 153\`।)

Answer: FCFS=\`640\`, SSTF = ==\`236\`==, SCAN=\`331\`, C-SCAN=\`382\`, LOOK=\`299\`, C-LOOK=\`322\`.`,
        shortcut: 'সবগুলো এককভাবে যোগ না করে রেঞ্জ বিয়োগ করো! যেমন `SCAN = (max_end − head) + (max_end − min_req)` এবং `LOOK = (max_req − head) + (max_req − min_req)`!'
      },
      {
        title: 'Example 5.2: Unix Inode Maximum File Size Calculation',
        problem: 'A classic Unix file system uses a **disk block size `B = 4 KB (4096 B)`** and a **block pointer size `P = 4 B`**. Each Inode contains **`12` direct**, **`1` single indirect**, **`1` double indirect**, and **`1` triple indirect** block pointers. Compute the maximum possible file size supported by a single Inode. Also find how much the max size changes if `P = 8 B` (64-bit pointers).',
        steps: `Given: \`B = 4 KB = 2^12 B\`, \`P = 4 B = 2^2 B\`, \`d = 12\`.

Step 1 — Pointers per index block (\`k\`):
k = [[4096|4]] = 1024 = 2^10 pointers/block

Step 2 — Addressable Data at Each Level:
• Direct (\`12\` blocks): \`12 × 4 KB\` = **\`48 KB\`**
• Single Indirect (\`k\` blocks): \`1024 × 4 KB = 2^10 × 2^12 = 2^22 B\` = **\`4 MiB\`**
• Double Indirect (\`k^2\` blocks): \`1024^2 × 4 KB = 2^20 × 2^12 = 2^32 B\` = **\`4 GiB\`**
• Triple Indirect (\`k^3\` blocks): \`1024^3 × 4 KB = 2^30 × 2^12 = 2^42 B\` = **\`4 TiB\`**\`

Step 3 — Total Max File Size (\`P = 4 B\`):
Total = \`4 TiB + 4 GiB + 4 MiB + 48 KiB\` ≈ ==4.0039 TiB== (exact: \`4,402,345,721,856 B\`)

Step 4 — If Pointer Size Doubles to \`P = 8 B\`:
k_new = [[4096|8]] = 512 = 2^9 (কমে অর্ধেক!)
Triple Indirect = \`(2^9)^3 × 2^12 = 2^27 × 2^12 = 2^39 B\` = ==512 GiB (0.5 TiB)==!
(মোট ≈ \`513.002 GiB\` — পয়েন্টার দ্বিগুণ হলে Triple Indirect ক্ষমতা **\`2^3 = 8\` গুণ কমে যায়!**)

Answer: For \`P=4 B\`: ==\`4 TiB + 4 GiB + 4 MiB + 48 KiB\`== (≈ \`4 TiB\`); for \`P=8 B\`: ==\`≈ 513 GiB\`==.`,
        shortcut: 'পরীক্ষায় `≈` মান জানতে চাইলে শুধু **Triple Indirect = `k^3 × B`** হিসাব করলেই `99.9%` উত্তর মিলে যায় (`2^10`×3 + `2^12` = `2^42 B` = `4 TiB`)!'
      },
      {
        title: 'Example 5.3: RAID Capacity, Fault Tolerance & Effective Write IOPS',
        problem: 'A bank storage array has **`N = 6` identical HDDs**, each of capacity **`S = 4 TB`** and rated at **`150 IOPS`** random I/O. Compare **RAID 0, RAID 1 (3 mirrored pairs), RAID 5, RAID 6, and RAID 10** for: (a) usable capacity, (b) storage efficiency, (c) guaranteed fault tolerance, and (d) max **random write IOPS**.',
        steps: `Given: \`N = 6\`, \`S = 4 TB\`, Raw capacity = \`6 × 4 = 24 TB\`, Raw total IOPS = \`6 × 150 = 900 IOPS\`.

Step 1 — **RAID 0** (WP = \`1\`):
• Usable = \`6 × 4\` = **\`24 TB\`** (\`100%\`), Fault Tolerance = \`0 disks\`.
• Max Write IOPS = [[900|1]] = ==\`900 IOPS\`==.\`

Step 2 — **RAID 1 / RAID 10** (3 mirrored pairs, WP = \`2\`):
• Usable = [[6|2]] × 4 = **\`12 TB\`** (\`50%\`), Fault Tolerance = \`1 disk per pair\` (up to \`3\` lucky failures).
• Max Write IOPS = [[900|2]] = ==\`450 IOPS\`==.

Step 3 — **RAID 5** (1 distributed parity, WP = \`4\`):
• Usable = \`(6 − 1) × 4\` = **\`20 TB\`** (\`83.3%\`), Fault Tolerance = \`any 1 disk\`.
• Max Write IOPS = [[900|4]] = ==\`225 IOPS\`==.

Step 4 — **RAID 6** (2 distributed parities P+Q, WP = \`6\`):
• Usable = \`(6 − 2) × 4\` = **\`16 TB\`** (\`66.7%\`), Fault Tolerance = \`any 2 disks\`.
• Max Write IOPS = [[900|6]] = ==\`150 IOPS\`==.

Answer: Capacity: R0=\`24 TB\`, R5=\`20 TB\`, R6=\`16 TB\`, R1/10=\`12 TB\` | Write IOPS: R0=\`900\`, R10 = ==\`450\`==, R5=\`225\`, R6=\`150\`.`,
        shortcut: 'ব্যাংকিং OLTP (write-heavy)-তে RAID 6-এর তুলনায় **RAID 10 তিনগুণ (`450 vs 150`) Write IOPS** দেয়!'
      },
      {
        title: 'Example 5.4: HDD Average Disk Access Time & FAT32 Table Size',
        problem: '(a) A `7200 RPM` HDD has an average seek time of **`8 ms`**, sustained transfer rate **`100 MB/s`** (use decimal `1 MB = 10^6 B`), and controller overhead **`0.5 ms`**. Find the average time to read a **`64 KB` (`65,536 B`)** contiguous block. (b) Find the size of one **FAT32 table** (`4 B` per entry) for a **`16 GB`** partition with **`4 KB`** cluster size.',
        steps: `Part (a) — Average Disk Access Time:
• Avg Rotational Latency = [[30,000|7200]] = **\`4.167 ms\`**
• Transfer Time = [[65,536 B|100 × 10^6 B/s]] = \`0.00065536 s\` = **\`0.655 ms\`**
• Total Access Time = \`T_seek + T_rot,avg + T_transfer + T_ctrl\`
  = \`8 + 4.167 + 0.655 + 0.5\` = ==\`13.322 ms\`==

Part (b) — FAT32 Table Size:
• Total Clusters = [[16 GB|4 KB]] = [[16 × 1024^3|4 × 1024]] = \`4 × 1024^2 = 4,194,304\` clusters (\`2^22\`).
• Each FAT32 entry = \`4 bytes\` (\`2^2 B\`).
• One FAT Size = \`2^22 × 2^2 = 2^24 B\` = ==\`16 MiB\`==!
(দুটি কপি রাখলে — প্রাইমারি + ব্যাকআপ FAT — মোট \`32 MiB\` লাগে।)

Answer: (a) ==\`13.32 ms\`==, (b) ==\`16 MiB\`== per FAT copy (\`32 MiB\` with backup).`,
        shortcut: 'ছোট ব্লক রিডে **Seek + Rotation (`8 + 4.17 = 12.17 ms`)** মোট সময়ের `>90%` দখল করে — তাই র‍্যান্ডম রিড কমানোই মূল অপ্টিমাইজেশন!'
      },
      {
        title: 'Example 5.5: Linux chmod Octal, Special Bits & umask Bitwise Calculation',
        problem: '(a) Decode symbolic permission strings and purpose for `chmod 4755 /usr/bin/passwd`, `chmod 2770 /srv/team`, and `chmod 1777 /tmp`. (b) If a user sets **`umask 037`**, determine the exact octal and symbolic permissions assigned to newly created **regular files** and **directories**.',
        steps: `Part (a) — Special Bit Decoding:
• \`chmod 4755 /usr/bin/passwd\`: \`4\` = **setuid**, \`755\` = \`rwxr-xr-x\` ⇒ ==\`-rwsr-xr-x\`== (সাধারণ ইউজার চালালেও \`root\`-এর অধিকারে চলে যাতে \`/etc/shadow\` আপডেট করতে পারে!)।
• \`chmod 2770 /srv/team\`: \`2\` = **setgid**, \`770\` = \`rwxrwx---\` ⇒ ==\`drwxrws---\`== (এই ফোল্ডারে তৈরি সব নতুন ফাইল টিমের প্যারেন্ট গ্রুপ ইনহেরিট করবে!)।
• \`chmod 1777 /tmp\`: \`1\` = **sticky bit**, \`777\` = \`rwxrwxrwx\` ⇒ ==\`drwxrwxrwt\`== (সবাই লিখতে পারবে, কিন্তু কেবল **ফাইলের মালিক বা root** মুছতে পারবে!)।\`

Part (b) — \`umask 037\` (Bitwise AND NOT — **NOT decimal subtraction!**):
Write \`umask 037\` in binary: \`0 = 000\`, \`3 = 011\`, \`7 = 111\` ⇒ \`~umask\` = \`111 100 000\`.
• **New File** (Base \`666\` = \`110 110 110\`):
  \`110 110 110 & 111 100 000 = 110 100 000\` = ==\`640\`== (\`-rw-r-----\`)!
  (সাবধান! \`666 − 037 = 629\` **সম্পূর্ণ ভুল** — ফাইল কখনো \`x\` পায় না!)
• **New Directory** (Base \`777\` = \`111 111 111\`):
  \`111 111 111 & 111 100 000 = 111 100 000\` = ==\`740\`== (\`drwxr-----\`)!

Answer: (a) \`-rwsr-xr-x\`, \`drwxrws---\`, \`drwxrwxrwt\` | (b) File = ==\`640\`==, Dir = ==\`740\`==.`,
        shortcut: 'দ্রুত `umask` ট্রিক (ফাইলের জন্য): কোনো অক্টাল ডিজিট **বিজোড়** হলে তাকে `−1` করে জোড় বানিয়ে তারপর `6` থেকে বিয়োগ করো! যেমন `037` → `3` বিজোড় তাই `2` ধরো → `6−0=6, 6−2=4, 6−6=0` ⇒ **`640`**!'
      }
    ],
    setterTraps: [
      'umask দশমিক বিয়োগ ফাঁদ: `umask 037` বা `027`-এর সময় অনেকেই `666 − 037 = 629` লেখে — সম্পূর্ণ ভুল! আসল সূত্র হলো bitwise `Base & (~umask)`, তাই `umask 037` দিলে নতুন ফাইল হয় **`640`**, আর `umask 027`-এও **`640`**!',
      'ফাইল মুছে ফেলার পারমিশন ফাঁদ: একটি ফাইলের পারমিশন `444` (read-only) হলেও ব্যবহারকারী সেটি **মুছে (`rm`) ফেলতে পারবে** যদি তার **প্যারেন্ট ডিরেক্টরির ওপর `w` ও `x`** পারমিশন থাকে! ডিরেক্টরি এন্ট্রি থেকে নাম সরানোই unlink।',
      'RAID = Backup ভুল ধারণা: RAID 1/5/6/10 শুধু **হার্ডওয়্যার ডিস্ক ফেলিউর** থেকে রক্ষা করে; ভুলবশত `DROP TABLE`, ভাইরাস বা র‍্যানসমওয়্যার সাথে সাথে সব মিররেও কপি হয় — তাই অফসাইট ব্যাকআপ অপরিহার্য!',
      'C-SCAN / C-LOOK রিটার্ন জাম্প ফাঁদ: আন্তর্জাতিক স্ট্যান্ডার্ড (Silberschatz) অনুযায়ী `199 → 0` (C-SCAN) এবং `max_req → min_req` (C-LOOK) জাম্পের দূরত্ব **মোট head movement-এ যোগ করা হয়**! কেবল প্রশ্নে explicitly "excluding return jump" বললে বাদ দেবে।',
      'Unix Inode-এ ফাইলের নাম থাকে না: ইনোডে থাকে মেটাডেটা ও ব্লক পয়েন্টার; ফাইলের **নাম ও ইনোড নম্বর জোড়া** থাকে **ডিরেক্টরি এন্ট্রিতে**! এজন্যই একই ফাইলের একাধিক Hard Link ভিন্ন নামে থাকতে পারে।',
      'SSTF বনাম SCAN Starvation ফাঁদ: SSTF সর্বনিম্ন গড় seek সময় দেয় ঠিকই, কিন্তু ক্রমাগত কাছাকাছি রিকোয়েস্ট এলে দূরের সিলিন্ডার **অনাহারে (Starvation)** ভোগে — SCAN/LOOK/C-SCAN এই সমস্যা সম্পূর্ণ দূর করে।'
    ],
    uncommonFramework: 'যেকোনো আনকমন File System / Disk / RAID / Linux লিখিত সমস্যায় ৫-ধাপের নিরাপদ কৌশল:\n১) Disk Scheduling-এ প্রথমে রিকোয়েস্টগুলো ছোট থেকে বড় সাজিয়ে বর্তমান হেড অবস্থান বসাও এবং দিক (increasing/decreasing) স্পষ্ট চিহ্নিত করো; C-SCAN/C-LOOK-এ Silberschatz নিয়ম (return jump সহ) লিখে ব্র্যাকেটে বিকল্প মান উল্লেখ করো।\n২) Unix Inode অঙ্কে আগে `k = ⌊B / P⌋` বের করো, তারপর Direct + 1st + 2nd + 3rd Indirect আলাদা আলাদা লাইনে `2^n` আকারে যোগ করো (যাতে `KiB/MiB/GiB/TiB` রূপান্তরে ভুল না হয়)।\n৩) RAID ডিজাইন প্রশ্নে কেবল usable capacity নয়, বরং `Fault Tolerance`, `Write Penalty (1/2/4/6)` এবং `Workload (Read-heavy vs OLTP Write-heavy)` যুক্তি দেখাও।\n৪) I/O তুলনায় CPU utilization ও interrupt overhead-এর সাথে DMA-এর `(addr, count, single interrupt)` ও Cycle Stealing বনাম Burst Mode যোগ করো।\n৫) Linux `chmod`/`umask` সমস্যায় সবসময় অক্টালকে ৩-বিট বাইনারিতে ভেঙে দেখাও এবং ডিরেক্টরি বনাম ফাইলের `x` বিট ও বিশেষ বিট (`4000/2000/1000`) আলাদাভাবে ব্যাখ্যা করো।',
    mcqs: [
      {
        q: 'Which file allocation method suffers from external fragmentation?',
        options: ['Contiguous allocation', 'Linked allocation', 'Indexed allocation', 'Unix Inode allocation'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==Contiguous allocation==**-এ ফাইলকে পরপর ফাঁকা ব্লক দিতে হয়, ফলে বারবার ফাইল তৈরি/মুছলে **External Fragmentation** হয়। Linked/Indexed-এ কোনো external fragmentation নেই।'
      },
      {
        q: 'What is the maximum file size possible on a standard FAT32 volume?',
        options: ['2 GB', '4 GB − 1 byte', '16 GB', '4 TB'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'FAT32-এর ডিরেক্টরি এন্ট্রিতে ফাইলের আকারের ফিল্ড `32-bit unsigned integer`, তাই একক ফাইলের সর্বোচ্চ সাইজ `2^32 − 1` = ==4 GB − 1 byte==!'
      },
      {
        q: 'In a classic Unix filesystem, where is the filename stored?',
        options: ['Inside the inode header', 'Inside the superblock', 'Inside the directory entry mapped to an inode number', 'Inside the first data block of the file'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Unix ইনোডে ফাইলের নাম থাকে না! নাম ও inode নম্বরের ম্যাপিং থাকে **==directory entry==**-তে (ফলেই একাধিক hard link একই ইনোড শেয়ার করতে পারে)।'
      },
      {
        q: 'A Unix inode has 12 direct, 1 single indirect, 1 double indirect, and 1 triple indirect pointer. With 4 KB blocks and 4 B pointers, the approximate maximum file size is:',
        options: ['4 GB', '64 GB', '512 GB', '4 TB'],
        ans: 3,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`k = 4096 / 4 = 1024 = 2^10`। Triple Indirect = `(2^10)^3 × 2^12 = 2^42 B` = ==4 TB== (`4 TiB + 4 GiB + 4 MiB + 48 KiB`)।'
      },
      {
        q: 'Which happens when the target file of a Hard Link is deleted (unlinked) while another hard link still exists?',
        options: ['Both links break immediately', 'The data stays intact because the inode link count is still ≥ 1', 'The second link converts to a symlink', 'The filesystem corrupts'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Hard Link একই ইনোড শেয়ার করে এবং `link count` বাড়ায়। একটি নাম মুছলে count `1` কমে; ==count ≥ 1 থাকা পর্যন্ত ডেটা সম্পূর্ণ অক্ষত থাকে== (count `0` হলেই ব্লক ফ্রি হয়)।'
      },
      {
        q: 'Which disk scheduling algorithm can cause starvation of requests located on distant cylinders?',
        options: ['FCFS', 'SSTF', 'SCAN', 'C-SCAN'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**==SSTF (Shortest Seek Time First)==** সবসময় কাছের রিকোয়েস্ট বেছে নেয়; তাই কাছাকাছি নতুন রিকোয়েস্ট আসতে থাকলে দূরের রিকোয়েস্ট অনির্দিষ্টকাল আটকে থাকে!'
      },
      {
        q: 'A disk has cylinders 0–199, head at 50 moving toward 199. Queue: 95, 180, 34, 119, 11, 123, 62, 64. What is the total head movement under SSTF?',
        options: ['236 cylinders', '299 cylinders', '337 cylinders', '644 cylinders'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'SSTF ক্রম: `50→62(12)→64(2)→34(30)→11(23)→95(84)→119(24)→123(4)→180(57)`। মোট = `12+2+30+23+84+24+4+57` = ==236 cylinders==!'
      },
      {
        q: 'What is the main advantage of C-SCAN over SCAN disk scheduling?',
        options: ['Always has lower total seek distance', 'Provides more uniform wait time across cylinders', 'Does not require knowing cylinder bounds', 'Eliminates rotational latency'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'C-SCAN কেবল একদিকেই সার্ভিস দিয়ে অন্য প্রান্তে ফিরে আসে, ফলে প্রান্তের ও মাঝের সিলিন্ডারগুলোর অপেক্ষার সময় প্রায় সমান থাকে (**==more uniform wait time==**)।'
      },
      {
        q: 'How does LOOK differ from SCAN disk scheduling?',
        options: ['LOOK serves requests in FIFO order', 'LOOK reverses at the last request in its direction instead of going all the way to the disk end', 'LOOK only works on SSDs', 'LOOK serves only in one direction'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'SCAN খালি থাকলেও `0` বা `max−1` পর্যন্ত যায়, কিন্তু **==LOOK==** ওই দিকের **সর্বশেষ প্রকৃত রিকোয়েস্ট** থেকেই দিক উল্টে অপ্রয়োজনীয় হেড মুভমেন্ট বাঁচায়!'
      },
      {
        q: 'What is the average rotational latency of a 7200 RPM hard disk drive?',
        options: ['2.08 ms', '4.17 ms', '8.33 ms', '16.67 ms'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'গড় Rotational Latency = [[30,000|RPM]] = [[30,000|7200]] = ==4.17 ms== (`1 full revolution = 8.33 ms`)।'
      },
      {
        q: 'Which RAID level provides the highest capacity with ZERO fault tolerance?',
        options: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**==RAID 0==** কেবল Striping করে (`100%` ক্ষমতা, সর্বোচ্চ গতি), কোনো রিডানডেন্সি না থাকায় ১টি ডিস্ক নষ্ট হলেই সব ডেটা হারায়!'
      },
      {
        q: 'You have 5 disks of 2 TB each configured in RAID 5. What is the usable storage capacity?',
        options: ['4 TB', '6 TB', '8 TB', '10 TB'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'RAID 5 ব্যবহারযোগ্য ক্ষমতা = `(N − 1) × S = (5 − 1) × 2` = ==8 TB== (১টি ডিস্ক সমপরিমাণ distributed parity)।'
      },
      {
        q: 'How many disks must fail simultaneously to cause data loss in RAID 6?',
        options: ['1 disk', '2 disks', '3 disks', '4 disks'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'RAID 6 ডুয়াল প্যারিটি (`P+Q`) রাখায় **যেকোনো ২টি ডিস্ক** ফেলিউর সহ্য করে; তাই ডেটা নষ্ট হতে কমপক্ষে **==3 disks==** নষ্ট হতে হবে!'
      },
      {
        q: 'What is the random small-write penalty (number of disk I/Os per write) in RAID 5 and RAID 6 respectively?',
        options: ['2 and 4', '4 and 6', '3 and 5', '1 and 2'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'RAID 5 (Read Old Data + Old P + Write New Data + New P) = **`4`** I/O; RAID 6 (Data + P + Q read/write) = **`6`** I/O ⇒ ==4 and 6==!'
      },
      {
        q: 'Which RAID level is typically preferred for write-intensive banking OLTP databases with at least 4 disks?',
        options: ['RAID 0', 'RAID 5', 'RAID 6', 'RAID 10'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**==RAID 10 (1+0)==**-এর Write Penalty মাত্র `2` (RAID 5-এর `4` বা RAID 6-এর `6` নয়!) এবং উচ্চ রিড/রাইট IOPS ও নির্ভরযোগ্যতা দেয় — OLTP DB-এর জন্য সেরা!'
      },
      {
        q: 'Which I/O mechanism transfers an entire block directly between a peripheral device and RAM while sending only one interrupt per block to the CPU?',
        options: ['Polling (Programmed I/O)', 'Interrupt-Driven I/O', 'DMA (Direct Memory Access)', 'Spooling'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==DMA (Direct Memory Access)==** কন্ট্রোলার CPU ছাড়াই সরাসরি RAM-এ ব্লক ট্রান্সফার করে এবং শেষে মাত্র **১টি ইন্টারাপ্ট** পাঠায়!'
      },
      {
        q: 'Which DMA transfer mode shares the system bus with the CPU one bus cycle at a time?',
        options: ['Burst mode', 'Cycle stealing mode', 'Polling mode', 'Vectored mode'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '**==Cycle stealing mode==**-এ DMA প্রতিবার CPU থেকে ১টি বাস সাইকেল ধার নিয়ে ১ ওয়ার্ড ট্রান্সফার করে — ফলে CPU ও DMA সমান্তরালে কাজ করতে পারে।'
      },
      {
        q: 'What does the Linux command chmod 754 file.sh set?',
        options: ['rwxr-xr--', 'rw-r-xr--', 'rwxrw-r--', 'r-xr-xr--'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`7 = rwx (4+2+1)`, `5 = r-x (4+1)`, `4 = r-- (4)` ⇒ ==`rwxr-xr--`==!'
      },
      {
        q: 'A Linux user has umask 037. What octal permissions will a newly created regular file receive?',
        options: ['629', '630', '640', '740'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'নিয়ম `666 & (~037)`: `110 110 110 & 111 100 000 = 110 100 000` = ==`640`== (`-rw-r-----`)। কখনো `666 − 037 = 629` করা যাবে না!'
      },
      {
        q: 'Which permission bit on /tmp (chmod 1777 /tmp) ensures that only a file’s owner (or root) can delete or rename it?',
        options: ['setuid (4000)', 'setgid (2000)', 'Sticky bit (1000)', 'Immutable bit'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==Sticky bit (1000)==** (`t` in `drwxrwxrwt`) শেয়ার্ড ডিরেক্টরিতে অন্যের ফাইল মুছে ফেলা বা রিনেম করা প্রতিরোধ করে!'
      }
    ],
    written: [
      {
        q: 'A disk drive has 200 cylinders (0–199). Head starts at cylinder 50 moving toward higher cylinders (199). Given request queue [82, 170, 43, 140, 24, 16, 190], calculate the exact seek sequence and total head movement for FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK.',
        marks: 10,
        diagram: 'fig-os-disk-raid',
        framework: '১) রিকোয়েস্ট সর্ট করে হেড ৫০ স্থাপন → ২) ৬টি অ্যালগরিদমের ক্রম ও প্রতিটি লাফের যোগফল → ৩) তুলনামূলক সারসংক্ষেপ ও C-SCAN/C-LOOK রিটার্ন জাম্প নোট',
        modelAnswer: `Sorted queue around head \`50\`: \`16, 24, 43, |50|, 82, 140, 170, 190\` (toward \`199\`).

1. **FCFS**: \`50 → 82 → 170 → 43 → 140 → 24 → 16 → 190\`
   THM = \`32 + 88 + 127 + 97 + 116 + 8 + 174\` = ==642 cylinders==

2. **SSTF**: \`50 → 43(7) → 24(19) → 16(8) → 82(66) → 140(58) → 170(30) → 190(20)\`
   THM = \`7 + 19 + 8 + 66 + 58 + 30 + 20\` = ==208 cylinders==

3. **SCAN**: \`50 → 82 → 140 → 170 → 190 → 199 → 43 → 24 → 16\`
   THM = \`(199 − 50) + (199 − 16) = 149 + 183\` = ==332 cylinders==

4. **C-SCAN** (Silberschatz std.): \`50 → 82 → 140 → 170 → 190 → 199 → 0 → 16 → 24 → 43\`
   THM = \`(199 − 50) + 199 + 43 = 149 + 199 + 43\` = ==391 cylinders== (জাম্প \`199→0\` বাদে \`192\`)

5. **LOOK**: \`50 → 82 → 140 → 170 → 190 → 43 → 24 → 16\`
   THM = \`(190 − 50) + (190 − 16) = 140 + 174\` = ==314 cylinders==

6. **C-LOOK**: \`50 → 82 → 140 → 170 → 190 → 16 → 24 → 43\`
   THM = \`(190 − 50) + (190 − 16) + (43 − 16) = 140 + 174 + 27\` = ==341 cylinders== (জাম্প \`190→16\` বাদে \`167\`)

Conclusion: সর্বনিম্ন Seek Distance দেয় **SSTF (\`208\`)**, তবে Starvation এড়াতে ও সুষম Wait Time দিতে **LOOK / C-LOOK** ব্যবহারিক সেরা!`
      },
      {
        q: 'Explain the structure of a Unix Inode with direct and multi-level indirect pointers. A filesystem uses 2 KB blocks, 4 B disk block addresses, and each inode has 10 direct pointers plus 1 single, 1 double, and 1 triple indirect pointer. Compute the maximum file size.',
        marks: 10,
        framework: '১) Inode কাঠামো (মেটাডেটা + নাম না থাকা) → ২) k = B/P → ৩) Direct, Single, Double, Triple প্রতিটি স্তরের বাইট → ৪) চূড়ান্ত যোগফল',
        modelAnswer: `Step 1 (Unix Inode Structure):
প্রতিটি ফাইলের একটি অনন্য **Inode** থাকে যা ফাইল টাইপ, সাইজ, পারমিশন (\`rwx\`), মালিকানা, লিংক কাউন্ট, টাইমস্ট্যাম্প ও ব্লক পয়েন্টার সংরক্ষণ করে (**ফাইলের নাম থাকে ডিরেক্টরি এন্ট্রিতে**)। এতে ছোট ফাইল দ্রুত অ্যাক্সেসের জন্য Direct pointer এবং বিশাল ফাইল সাপোর্ট করার জন্য multi-level Indirect pointer থাকে।

Step 2 (Pointers per Block):
Given: \`B = 2 KB = 2048 B = 2^11 B\`, \`P = 4 B = 2^2 B\`, \`d = 10\`.
k = [[2048|4]] = 512 = 2^9 pointers/block

Step 3 (Capacity per Level):
• Direct (\`10\`): \`10 × 2 KB\` = **\`20 KiB\`** (\`20,480 B\`)
• Single Indirect (\`k\`): \`512 × 2 KB = 2^9 × 2^11 = 2^20 B\` = **\`1 MiB\`**
• Double Indirect (\`k^2\`): \`512^2 × 2 KB = 2^18 × 2^11 = 2^29 B\` = **\`512 MiB\`** (\`0.5 GiB\`)
• Triple Indirect (\`k^3\`): \`512^3 × 2 KB = 2^27 × 2^11 = 2^38 B\` = **\`256 GiB\`**\`

Step 4 (Total Maximum File Size):
MaxSize = ==\`256 GiB + 512 MiB + 1 MiB + 20 KiB\`== ≈ **\`256.501 GiB\`** (exact: \`275,415,846,912 B\`).`
      },
      {
        q: 'A bank is deploying a Core Banking OLTP Database server with 8 identical 2 TB SSD/HDD drives. Compare RAID 0, 1, 5, 6, and 10 in terms of usable capacity, fault tolerance, rebuild safety, and random write penalty, and recommend the best level with technical justification.',
        marks: 10,
        framework: '১) ৮×২ TB অ্যারেতে ৫টি RAID-এর তুলনা (ক্ষমতা, সহনশীলতা, write penalty) → ২) OLTP বনাম Archival বিশ্লেষণ → ৩) RAID 10 সুপারিশ ও RAID ≠ Backup সতর্কবার্তা',
        modelAnswer: `Given: \`N = 8\` disks, \`S = 2 TB\`, Raw = \`16 TB\`.

Step 1 (Quantitative Comparison):
• **RAID 0**: \`16 TB (100%)\` | Fault tol: \`0\` | Write Penalty: \`1\` (একটি ফেল করলেই সব নষ্ট — ব্যাংকে অগ্রহণযোগ্য!)
• **RAID 1**: \`8 TB (50%)\` | Fault tol: \`1 per pair\` | Write Penalty: \`2\` (সাধারণত ২-ডিস্ক মিরর হিসেবে OS বুটে ব্যবহৃত)
• **RAID 5**: \`14 TB (87.5%)\` | Fault tol: \`1\` | Write Penalty: \`4\` (রিবিল্ডের সময় ২য় ডিস্ক ফেল করলে ডেটা লস!)
• **RAID 6**: \`12 TB (75%)\` | Fault tol: \`any 2\` | Write Penalty: \`6\` (ভারী parity হিসাব — write-heavy OLTP ধীর করে)
• **RAID 10**: \`8 TB (50%)\` | Fault tol: \`1/pair (up to 4)\` | Write Penalty: \`2\` (দ্রুত rebuild, কোনো parity গণনা নেই!)\`

Step 2 (Recommendation for Core Banking OLTP):
ব্যাংকের কোর ডেটাবেস অত্যন্ত **Write-Intensive** ও লো-ল্যাটেন্সি সংবেদনশীল। তাই ==**RAID 10**== সবচেয়ে উপযুক্ত কারণ:
1. RAID 5-এর দ্বিগুণ (\`WP 2 vs 4\`) ও RAID 6-এর তিনগুণ (\`WP 2 vs 6\`) write throughput দেয়।
2. ডিস্ক ফেল হলে কেবল তার মিরর পার্টনার থেকে সোজা কপি করে দ্রুত rebuild হয় (পুরো অ্যারের parity XOR করতে হয় না)।
3. **মনে রাখা জরুরি**: RAID কখনো ব্যাকআপ নয় — তাই দৈনিক Offsite Encrypted Backup ও Point-in-Time Recovery (PITR) আবশ্যক!`
      },
      {
        q: 'Compare Programmed I/O (Polling), Interrupt-Driven I/O, and DMA transfer mechanisms. Also explain Linux special permission bits (setuid, setgid, sticky bit) with concrete security examples and show why chmod 4755 vs chmod 1777 behave differently.',
        marks: 10,
        framework: '১) Polling vs Interrupt vs DMA (CPU load, interrupt count, Burst/Cycle Stealing) → ২) setuid/setgid/sticky বিট টেবিল → ৩) নিরাপত্তা উদাহরণ ও ঝুঁকি',
        modelAnswer: `Step 1 (I/O Data Transfer Comparison):
• **Polling (Programmed I/O)**: CPU ক্রমাগত status bit চেক করে ও প্রতি ওয়ার্ড নিজে পাঠায় → CPU **100% busy-wait**, কেবল অতি দ্রুত/এমবেডেড ডিভাইসে কার্যকর।
• **Interrupt-Driven I/O**: CPU অন্য কাজ চালায়; ডেটা রেডি হলে **IRQ** আসে ও **ISR** চলে → ভালো, কিন্তু হাই-স্পিড ডিস্ক/নেটওয়ার্কে প্রতি বাইটে context switch ওভারহেড অনেক।
• **DMA (Direct Memory Access)**: CPU শুধু \`(mem addr, count, dir)\` দিয়ে দেয়; DMA Controller সরাসরি **Device ↔ RAM** পুরো ব্লক পাঠিয়ে শেষে **মাত্র ১টি ইন্টারাপ্ট** দেয়! (মোড: **Burst Mode** = বাস একটানা দখল; **Cycle Stealing** = CPU-এর সাথে ১ সাইকেল করে ভাগাভাগি)।\`

Step 2 (Linux Special Permission Bits):
• **\`setuid\` (\`4000\`, owner \`s\`)**: এক্সিকিউটেবল রান করার সময় caller-এর বদলে **ফাইল মালিকের** অধিকার দেয়। উদাহরণ: **\`chmod 4755 /usr/bin/passwd\`** — সাধারণ ইউজার \`root\`-এর অধিকারে পাসওয়ার্ড বদলাতে পারে (নিরাপত্তা ঝুঁকি: বাগি setuid বাইনারি = Privilege Escalation!)।
• **\`setgid\` (\`2000\`, group \`s\`)**: এক্সিকিউটেবলে গ্রুপ অধিকার দেয়; **ডিরেক্টরিতে** নতুন সব ফাইল প্যারেন্ট ডিরেক্টরির গ্রুপ ইনহেরিট করে (\`chmod 2770 /srv/team\`)।
• **\`sticky bit\` (\`1000\`, others \`t\`)**: শেয়ার্ড ডিরেক্টরি **\`chmod 1777 /tmp\`**-এ সবাই লিখতে পারবে, কিন্তু কেবল **ফাইলের মালিক বা root** ফাইল ডিলিট/রিনেম করতে পারবে!

Summary: \`4755\` নিয়ন্ত্রণ করে **কার পরিচয়ে প্রোগ্রাম চলবে**, আর \`1777\` নিয়ন্ত্রণ করে **কে শেয়ার্ড ফোল্ডারের ফাইল মুছতে পারবে**।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: Computer Architecture, Pipelining, Hazards, Cache Memory & Amdahl's Law
  // =========================================================================
  {
    id: 'it-os-ch6-computer-architecture-cache-pipeline',
    title: 'Chapter 6: Computer Architecture, Pipelining, Hazards, Cache Memory & Amdahl\'s Law',
    textbook: 'Patterson & Hennessy (COD Ch. 1–5) • Mano (CSA) • Stallings (COA Ch. 4, 14–16) • BB AP / Bank IT / BUET CSE / BIBM',
    basicsBn: 'আধুনিক CPU কীভাবে প্রতি সেকেন্ডে বিলিয়ন নির্দেশ (instructions) চালায়? এর পেছনের মূল স্তম্ভগুলো হলো **Von Neumann বনাম Harvard** আর্কিটেকচার, **RISC বনাম CISC** দর্শন, অ্যাসেম্বলি লাইনের মতো **CPU Pipelining** (`IF → ID → EX → MEM → WB`), তার বাধা বা **Hazards** (Structural, Data RAW/WAR/WAW, Control) এবং মেমোরি ওয়াল ভাঙতে **Cache Memory** (Direct, Set-Associative, Fully Associative ও **AMAT**)! এই অধ্যায়টি BUET CSE ও BB Assistant Programmer পরীক্ষার সবচেয়ে প্রিয় গাণিতিক অধ্যায় — `Tag | Index | Offset` বিট, Total SRAM Size, Pipeline Speedup/CPI, Latch Overhead, AMAT এবং **Amdahl’s Law** থেকে প্রায় নিশ্চিতভাবে প্রশ্ন আসে।',
    sections: [
      {
        heading: 'Von Neumann vs Harvard Architecture, Instruction Cycle & Addressing Modes',
        body: 'একটি কম্পিউটারের মূল কাঠামো নির্ধারণ করে কীভাবে নির্দেশ (instruction) ও ডেটা মেমোরি থেকে আনা হয় এবং অপারেন্ডের ঠিকানা হিসাব করা হয়।',
        bullets: [
          '**Von Neumann (Princeton) Architecture**: নির্দেশ ও ডেটা **একই মেমোরি ও একই সিস্টেম বাস** শেয়ার করে (Stored-Program ধারণা)। ফলে একই সাইকেলে instruction fetch ও data read করা যায় না — একেই বলে **Von Neumann Bottleneck**! সাধারণ PC/সার্ভারে ব্যবহৃত।',
          '**Harvard Architecture**: নির্দেশ ও ডেটার জন্য **সম্পূর্ণ আলাদা মেমোরি ও আলাদা বাস** থাকে! একই ক্লক সাইকেলে নির্দেশ ও ডেটা সমান্তরালে fetch হয় (DSP, মাইক্রোকন্ট্রোলার)। আধুনিক x86/ARM CPU হলো **Modified Harvard** (RAM শেয়ার্ড, কিন্তু **L1 Cache আলাদা: L1i + L1d**!)।',
          '**Instruction Cycle (`Fetch → Decode → Execute → Memory → Writeback`)**: মূল রেজিস্টারগুলো — **`PC`** (পরবর্তী নির্দেশের ঠিকানা), **`IR`** (বর্তমান নির্দেশ), **`MAR`** (মেমোরি অ্যাড্রেস), **`MBR/MDR`** (মেমোরি ডেটা), **`ACC`** ও **ALU**।',
          '**Addressing Modes (মৌলিক ৭টি)**: (১) **Immediate** (`ADD R1, #5` — অপারেন্ড নির্দেশেই থাকে, `0` মেমোরি রেফারেন্স), (২) **Direct/Absolute** (`EA = A`, `1` ref), (৩) **Indirect** (`EA = [A]`, `2` refs — pointer!), (৪) **Register** (`EA = R`, `0` mem ref — সবচেয়ে দ্রুত!), (৫) **Register Indirect** (`EA = [R]`, `1` ref), (৬) **Indexed/Displacement** (`EA = A + [R]`, অ্যারে ও স্ট্রাক্ট ফিল্ড!), (৭) **PC-Relative** (`EA = PC + offset`, লুপ ও branch — Position Independent Code!)।',
          '**Endianness (বাইট অর্ডার)**: **`Big-Endian`** = MSB (সবচেয়ে বড় বাইট) সবচেয়ে কম ঠিকানায় (Network Byte Order — TCP/IP!)। **`Little-Endian`** = LSB সবচেয়ে কম ঠিকানায় (x86, আধুনিক ARM!)।',
          '**Flynn’s Taxonomy (১৯৬৬ — ৪টি শ্রেণি)**: **`SISD`** (ক্লাসিক সিঙ্গেল-কোর CPU), **`SIMD`** (GPU, AVX/NEON ভেক্টর ইউনিট — একই নির্দেশ অনেক ডেটায়!), **`MISD`** (বিরল; ফল্ট-টলারেন্ট স্পেস শাটল ফ্লাইট কম্পিউটার), **`MIMD`** (আধুনিক মাল্টিকোর CPU, সার্ভার ক্লাস্টার — Shared বা Distributed memory)।'
        ]
      },
      {
        heading: 'RISC vs CISC & The Iron Law of Processor Performance',
        body: 'CPU-এর কর্মদক্ষতা শুধু **Clock Speed (GHz)** নয়! **Iron Law** দেখায় পারফরম্যান্স নির্ভর করে তিনটি গুণের ওপর: `IC × CPI × T_clk`।',
        bullets: [
          '**Iron Law (CPU Execution Time)**: **`CPU Time = IC × CPI × T_clk = (IC × CPI) / f_clk`**। শুধু `f_clk` বাড়িয়ে লাভ নেই যদি CPI বা IC বেড়ে যায়! (যেমন পুরোনো Intel NetBurst উচ্চ GHz-এও দক্ষ ছিল না)।',
          '**RISC (Reduced Instruction Set Computer — ARM, RISC-V, MIPS)**: সরল ও **fixed-length (`32-bit`)** নির্দেশ, **Load/Store Architecture** (শুধু `LD/ST` মেমোরি ছোঁয়!), বেশি জেনারেল রেজিস্টার (32+), **Hardwired Control Unit** (দ্রুত), পাইপলাইনিং সহজ, লক্ষ্য **`CPI ≈ 1`** (IC বেশি, কিন্তু T_clk ও CPI কম!)।',
          '**CISC (Complex Instruction Set Computer — x86/x86-64)**: **variable-length (`1–15 B`)** জটিল নির্দেশ (যেমন একটি নির্দেশেই মেমোরি থেকে পড়া, যোগ ও লেখা!), কম রেজিস্টার, ঐতিহাসিকভাবে **Microprogrammed Control Unit** (বদলাতে সহজ, ধীর)। আধুনিক x86 ভেতরে নির্দেশকে সরল **μops (micro-ops)**-এ ভেঙে RISC কোর দিয়েই চালায়!',
          '**MIPS & MFLOPS**: `MIPS = f_clk / (CPI × 10^6)` — ভিন্ন ISA-এর তুলনায় **অবিশ্বস্ত**, কারণ কম IC দিয়েও ভালো প্রোগ্রাম দ্রুত হতে পারে! আসল মানদণ্ড হলো **Execution Time** বা **SPEC Benchmark**।',
          '**Power Wall ও Multicore বিপ্লব**: ডাইনামিক পাওয়ার **`P = C · V^2 · f`** (তাপমাত্রা বৃদ্ধির কারণে Dennard Scaling থেমে যাওয়ায় আজ একক কোরের `GHz` না বাড়িয়ে **Multicore** ও বিশেষায়িত অ্যাক্সিলারেটর ব্যবহার করা হয়!)।',
          '**Moore’s Law vs Dennard Scaling**: Moore’s Law = প্রতি ~১৮–২৪ মাসে ট্রানজিস্টর সংখ্যা দ্বিগুণ; Dennard Scaling = আকার কমলে power density স্থির থাকে (প্রায় ২০০৫-এ শেষ!)।'
        ]
      },
      {
        heading: 'CPU Pipelining: 5-Stage RISC Pipeline, Speedup, CPI & Latch Overhead',
        body: 'পাইপলাইনিং একটি নির্দেশের কাজকে `k` টি সমান্তরাল ধাপে ভাগ করে (**`IF → ID → EX → MEM → WB`**) — এতে একটি একক নির্দেশের **Latency কমে না** (বরং ল্যাচ বিলম্বে সামান্য বাড়ে!), কিন্তু প্রতি ক্লকে একটি নির্দেশ শেষ হওয়ায় **Throughput প্রায় `k` গুণ বেড়ে যায়!**',
        diagram: 'fig-coa-pipeline-cache',
        bullets: [
          '**Classic 5-Stage Pipeline**: (১) **`IF`** (Instruction Fetch — PC দিয়ে I-Cache পড়া), (২) **`ID`** (Instruction Decode & Register Read), (৩) **`EX`** (Execute / ALU / Effective Addr হিসাব), (৪) **`MEM`** (Data Memory Access — কেবল `LW/SW`), (৫) **`WB`** (Write Back — রেজিস্টারে ফলাফল লেখা)।',
          '**ক্লক পিরিয়ড ও Latch Overhead**: Pipeline register (latch) বিলম্ব `t_r` হলে **`T_pipe = max(t_1, t_2, ..., t_k) + t_r`**! (সমান স্টেইজ না হলে সবচেয়ে ধীর স্টেইজটিই পুরো পাইপলাইনের গতি ঠিক করে দেয়!)।',
          '**মোট সময় (`n` নির্দেশ, `k` স্টেইজ)**: প্রথম নির্দেশ শেষ হতে **`k`** সাইকেল লাগে, বাকি `(n−1)` নির্দেশ প্রতি **`1`** সাইকেল করে! তাই **`T_total = (k + n − 1) × T_pipe`** (স্টলবিহীন)।',
          '**Speedup সূত্র**: Unpipelined সময় **`T_unpipe = n × T_seq`** (যেখানে `T_seq = ∑ t_i`)। **`Speedup = [[n × T_seq|(k + n − 1) × T_pipe]]`** → **`n → ∞`** হলে স্টেডি-স্টেট সর্বোচ্চ **`S_max = [[T_seq|T_pipe]]`** (আদর্শ ও ল্যাচবিহীন হলে `= k`)।',
          '**Throughput বনাম Latency ফাঁদ**: পাইপলাইনিং **Throughput (`IPS`)** বাড়ায় ≈ `k×`, কিন্তু একক নির্দেশের **Latency** আসলে **সামান্য বেড়ে যায়** (`k × T_pipe > T_seq`, কারণ স্টেইজ ইমব্যালেন্স ও ল্যাচ ওভারহেড)!',
          '**Superscalar ও Deep Pipeline**: Superscalar প্রতি ক্লকে একাধিক নির্দেশ issue করে (`IPC > 1`, `CPI < 1`!)। কিন্তু পাইপলাইন অতিরিক্ত গভীর (`20–31` স্টেইজ, Pentium 4) করলে **Branch Misprediction Penalty** ও **Power/Latch overhead** বিস্ফোরিত হয়!'
        ]
      },
      {
        heading: 'Pipeline Hazards: Structural, Data (RAW/WAR/WAW) & Control Hazards',
        body: 'পরবর্তী নির্দেশটি নির্ধারিত ক্লক সাইকেলে চালু হতে না পারলে তাকে **Hazard** বলে — ফলে পাইপলাইনে **Stall (Bubble)** ঢোকাতে হয় এবং `CPI = 1 + Stall cycles per instruction` বেড়ে যায়!',
        bullets: [
          '**Structural Hazard (রিসোর্স সংঘর্ষ)**: একই ক্লকে দুটি নির্দেশ একই হার্ডওয়্যার চাইলে! যেমন একক মেমোরিতে `IF` ও `MEM` সংঘর্ষ। **সমাধান**: **Separate L1i / L1d Cache** (Modified Harvard), আলাদা Adder ও রেজিস্টার ফাইল split (১ম অর্ধে Write, ২য় অর্ধে Read)।',
          '**Data Hazard — ৩ প্রকার নির্ভরতা**: (১) **RAW (Read After Write — True Dependency)**: আগের নির্দেশ লেখার আগেই পরেরটি পড়তে চায় (সবচেয়ে সাধারণ!), (২) **WAR (Write After Read — Anti-Dependency)**, (৩) **WAW (Write After Write — Output Dependency)**। মনে রাখো: সহজ ইন-অর্ডার ৫-স্টেইজ পাইপলাইনে **শুধু RAW** ঘটে; WAR ও WAW ঘটে **Out-of-Order / Superpipeline**-এ — সমাধান হলো **Register Renaming**!',
          '**Forwarding (Bypassing) ও Load-Use Hazard**: EX/MEM বা MEM/WB ল্যাচ থেকে সরাসরি ALU ইনপুটে মান পাঠালে সাধারণ **ALU→ALU RAW** স্টল **০** হয়ে যায়! কিন্তু **`LW` (Load) এর ঠিক পরের নির্দেশই** সেই রেজিস্টার ব্যবহার করলে ডেটা `MEM` শেষে তৈরি হয় — তাই **forwarding থাকা সত্ত্বেও ঠিক `1` stall (bubble)** অনিবার্য! (সমাধান: Compiler **instruction reordering**)।',
          '**Control Hazard (Branch Hazard)**: ব্রাঞ্চ নেওয়া হবে কিনা ও target address জানা যায় `EX` (বা `ID`) শেষে! ততক্ষণে পরের নির্দেশ ভুলভাবে ফেচ হয়ে গেলে **Flush** করতে হয়। স্টল পেনাল্টি সাধারণত `1–3` (আধুনিক গভীর CPU-তে `15–20`!) সাইকেল।',
          '**Control Hazard সমাধান**: (১) **Static Prediction** (Always Not-Taken / Backward-Taken for loops), (২) **Dynamic Branch Predictor** (1-bit / **2-bit saturating counter** + **BTB** — Branch Target Buffer, ৯৫–৯৯%+ সঠিক!), (৩) **Branch Delay Slot** (MIPS), (৪) **Predicated Execution** (ARM)।',
          '**Effective CPI with Stalls**: **`CPI_eff = CPI_ideal + f_stall × Penalty`** — যেমন `f_load` লোডের `p` অংশ load-use হলে `+ f_load·p·1`, এবং `f_br` ব্রাঞ্চের `(1−acc)` অংশ মিস হলে `+ f_br·(1−acc)·penalty_br`!'
        ]
      },
      {
        heading: 'Cache Memory: Locality, Mapping (Tag | Index | Offset), Write Policies & AMAT',
        body: 'CPU ও DRAM-এর বিশাল গতির পার্থক্য (**Memory Wall**) ঢাকতে SRAM-ভিত্তিক ক্ষুদ্র ও অতি দ্রুত **Cache Memory** ব্যবহৃত হয় — এর সাফল্য নির্ভর করে **Principle of Locality**-এর ওপর!',
        bullets: [
          '**Temporal ও Spatial Locality**: **Temporal** = একবার অ্যাক্সেস করা ডেটা অচিরেই আবার লাগবে (লুপ কাউন্টার/ভ্যারিয়েবল)। **Spatial** = একটি ঠিকানা অ্যাক্সেস করলে তার কাছাকাছি ঠিকানাগুলোও লাগবে (অ্যারে ট্র্যাভার্সাল — এজন্যই ক্যাশে পুরো `64 B` **block/line** একসাথে আনা হয়!)।',
          '**Address Split (`Tag | Index | Offset`)**: `B` = Block size ⇒ **`Offset = log2(B)`** বিট। `C` = Cache data size, `E` = Associativity (`ways`), মোট লাইন `L = C/B`, সেট সংখ্যা **`S = L/E`** ⇒ **`Index = log2(S)`** বিট। বাকি **`Tag = Address_Bits − Index − Offset`**! (মনে রাখো: **Total SRAM = Lines × (Data_Bits + Tag_Bits + Valid + Dirty)**!)।',
          '**৩টি Mapping পদ্ধতি**: (১) **Direct-Mapped (`E=1`)**: `Index = blk % L` — সবচেয়ে সস্তা/দ্রুত, ১ কম্প্যারেটর, কিন্তু **Conflict Miss** বেশি (thrashing!)। (২) **Fully Associative (`S=1, Index=0`)**: যেকোনো ব্লক যেকোনো লাইনে — Conflict Miss **০**, কিন্তু সব লাইনে সমান্তরাল তুলনা (CAM) ব্যয়বহুল! (৩) **k-Way Set-Associative (`E=k`)**: বাস্তব সেরা ভারসাম্য (আধুনিক L1 = `8-way`, L2 = `4–16 way`, L3 = `12–20 way`)।',
          '**Cache Miss এর ৩টি C (Hill’s 3Cs)**: (১) **Compulsory (Cold)** = প্রথমবার অ্যাক্সেস (ক্যাশ বাড়ালেও কমে না; prefetch/বড় ব্লক সাহায্য করে), (২) **Capacity** = প্রোগ্রামের working set ক্যাশের চেয়ে বড় (ক্যাশ সাইজ বাড়াও!), (৩) **Conflict (Collision)** = সেটে জায়গা খালি নেই অথচ অন্য সেট খালি (associativity বাড়াও!)।',
          '**Write Policies & Replacement**: **Write-Through** = ক্যাশ ও RAM উভয়েই সাথে সাথে লেখে (+ Write Buffer, সহজ কিন্তু বাস ট্রাফিক বেশি; **Dirty bit লাগে না**!)। **Write-Back** = কেবল ক্যাশে লেখে ও **Dirty bit = 1** করে; eviction-এ RAM-এ লেখে (কম ট্রাফিক, **Dirty bit আবশ্যক!**)। Write Miss-এ সাধারণত Write-Back → **Write-Allocate**, Write-Through → **No-Write-Allocate**। Replacement: **LRU**, FIFO, Random।',
          '**AMAT (Average Memory Access Time)**: 1-Level: **`AMAT = t_hit + m × t_miss`**. 2-Level: **`AMAT = t_L1 + m_L1 × (t_L2 + m_L2,local × t_mem)`**! (সাবধান: **Global L2 miss rate = `m_L1 × m_L2,local`** — পরীক্ষার খুব জনপ্রিয় ফাঁদ!)।'
        ]
      },
      {
        heading: 'Amdahl\'s Law, Gustafson\'s Law & Memory Hierarchy Economics',
        body: 'কোনো একটি অংশ অপ্টিমাইজ করলে বা কোর সংখ্যা বাড়ালে পুরো সিস্টেম কতটুকু দ্রুত হবে তা কঠোরভাবে সীমাবদ্ধ করে **Amdahl’s Law** (১৯৬৭)!',
        bullets: [
          '**Amdahl’s Law**: প্রোগ্রামের `p` ভগ্নাংশ (`0 ≤ p ≤ 1`) যদি `s` গুণ দ্রুত করা যায়, তবে মোট **`Speedup = [[1|(1 − p) + p/s]]`**! (যেখানে `(1 − p)` হলো অ-সমান্তরালযোগ্য বা serial অংশ)।',
          '**Theoretical Upper Bound (`s → ∞`)**: অসীম কোর বসালেও **`S_max = [[1|1 − p]]`**! যেমন মাত্র `10%` কোড সিরিয়াল থাকলে (`p = 0.90`), `1000` বা `10^6` কোর দিলেও স্পিডআপ কখনো **`10×`** অতিক্রম করবে না!',
          '**Amdahl’s Design Rule**: *"Make the common case fast!"* — `2%` সময় নেওয়া অংশকে `100×` দ্রুত করে লাভ মাত্র `~2%`, অথচ `80%` সময় নেওয়া অংশকে `2×` দ্রুত করলে মোট স্পিডআপ `1.67×`!',
          '**Gustafson’s Law (Scaled Speedup)**: বড় প্রবলেম সাইজে (HPC/Weather/ML) সিরিয়াল অংশ স্থির রেখে ডেটাসেট বাড়ালে **`S_Gustafson = s − (1 − p)(s − 1) = (1 − p) + p·s`** — তাই বাস্তবে বড় সুপারকম্পিউটারে হাজার হাজার কোর লাভজনক!',
          '**Memory Hierarchy ল্যাটেন্সি স্কেল (আন্দাজ)**: Registers (`<1 ns`), L1 Cache (`~1 ns`, 32–64 KB), L2 (`~3–10 ns`, 256 KB–1 MB), L3 (`~10–30 ns`, 8–64 MB), DRAM (`~50–100 ns`, GBs), NVMe SSD (`~20–100 μs`), HDD (`~5–10 ms` — RAM থেকে **`100,000×` ধীর**!)।',
          '**Inclusive vs Exclusive Cache**: **Inclusive** (L1-এর সব ব্লক L2/L3-এও থাকে — coherence snoop সহজ, কিন্তু মোট ইউনিক ক্ষমতা কমে)। **Exclusive** (AMD Zen style: L1 ও L2/L3-এ একই ব্লক থাকে না — মোট ইউনিক ক্ষমতা **`L1 + L2`** যোগ হয়!)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 6.1: RISC vs CISC & Von Neumann vs Harvard Comparison',
        headers: ['Feature', 'RISC (ARM, RISC-V)', 'CISC (x86 / x86-64)', 'Exam Focus'],
        rows: [
          ['Instruction Length', 'Fixed (typically 32-bit)', 'Variable (1–15 bytes)', 'Fixed makes IF/ID decode simple'],
          ['Instruction Count (IC)', 'Higher (simpler ops)', 'Lower (complex ops)', 'CISC optimizes old code density'],
          ['CPI Target', '≈ 1 (single-cycle feel)', 'Variable (often > 1)', 'Iron Law balances IC × CPI × T_clk'],
          ['Memory Access', 'Load/Store only', 'Memory-to-memory ops', 'RISC avoids complex EX+MEM'],
          ['Control Unit', 'Hardwired (fast)', 'Microprogrammed (→ μops)', 'Modern x86 translates to μops'],
          ['Registers', 'Many (32+ general)', 'Fewer (8–16 GP legacy)', 'More regs cut memory spills'],
          ['Von Neumann', 'Shared mem & bus', 'Bottleneck on IF+MEM', 'Stored-program single space'],
          ['Harvard / Mod.', 'Separate I & D path', 'L1i + L1d split cache', 'Eliminates IF/MEM structural hazard']
        ]
      },
      {
        title: 'Table 6.2: Cache Mapping & Hazard Resolution Matrix',
        headers: ['Aspect', 'Direct-Mapped', 'k-Way Set-Associative', 'Fully Associative'],
        rows: [
          ['Associativity (E)', '1 block per set', 'k blocks per set', 'All L blocks in 1 set'],
          ['Number of Sets (S)', 'L (= C / B)', 'L / k', '1'],
          ['Index Bits', 'log2(L)', 'log2(L / k)', '0 bits (no index!)'],
          ['Tag Bits (A-bit addr)', 'A − log2(L) − log2(B)', 'A − log2(L/k) − log2(B)', 'A − log2(B) (largest!)'],
          ['Tag Comparators', '1 comparator', 'k comparators', 'L comparators (CAM, costly)'],
          ['Conflict Miss Rate', 'Highest (thrashing)', 'Low–Moderate', 'Zero (0%)'],
          ['Replacement Policy', 'None (fixed slot)', 'LRU / FIFO / Random', 'LRU / FIFO / Random'],
          ['Hit Time / Hardware', 'Fastest & cheapest', 'Balanced (CPU standard)', 'Slowest & most expensive'],
          ['Dirty Bit Needed?', 'Write-Back only', 'Write-Back only', 'Write-Back only']
        ]
      },
      {
        title: 'Table 6.3: Pipeline Hazards, Flynn’s Taxonomy & Latency Scale',
        headers: ['Category / Term', 'Cause / Structure', 'Hardware / SW Remedy', 'Classic Exam Note'],
        rows: [
          ['Structural Hazard', 'Resource conflict (IF vs MEM)', 'Split L1i/L1d, dup ALU', 'Separate caches remove mem clash'],
          ['RAW Data Hazard', 'True dependency (Read after Write)', 'Forwarding + 1 load stall', 'Load-use stall even WITH fwd!'],
          ['WAR Data Hazard', 'Anti-dependency (Write after Read)', 'Register renaming', 'Occurs in Out-of-Order / deep pipe'],
          ['WAW Data Hazard', 'Output dependency (Write after Write)', 'Register renaming', 'Both write same dest out of order'],
          ['Control Hazard', 'Branch target/outcome unknown', '2-bit BHT, BTB, Flush', 'Mispredict wastes branch penalty'],
          ['SISD (Flynn)', '1 instr, 1 data stream', 'Scalar single-core CPU', 'Classic Von Neumann model'],
          ['SIMD (Flynn)', '1 instr, many data streams', 'GPU cores, AVX-512/NEON', 'Data-parallel matrix/media ops'],
          ['MISD (Flynn)', 'Many instr, 1 data stream', 'Redundant flight comps', 'Extremely rare in general use'],
          ['MIMD (Flynn)', 'Many instr, many data streams', 'Multicore CPU, clusters', 'Modern servers & cloud nodes']
        ]
      }
    ],
    formulas: [
      { name: 'Iron Law (CPU Execution Time)', eq: 'T_cpu = IC × CPI × T_clk = [[IC × CPI|f_clk]]', note: 'IC = instruction count, f_clk = clock frequency' },
      { name: 'Pipeline Clock Period', eq: 'T_pipe = max(t_1, t_2, ..., t_k) + t_r', note: 't_r = pipeline latch / register overhead' },
      { name: 'Pipeline Total Time & Speedup', eq: 'T_total = (k + n − 1)·T_pipe  |  S = [[n·T_seq|(k + n − 1)·T_pipe]]', note: 'As n → ∞, steady-state S_max = T_seq / T_pipe' },
      { name: 'Effective CPI with Stalls', eq: 'CPI_eff = CPI_ideal + ∑ (f_i × p_stall,i)', note: 'Include load-use & branch misprediction terms' },
      { name: 'Cache Address Bit Split', eq: 'Offset = log2(B)  |  Index = log2([[C|B × E]])  |  Tag = A − Index − Offset', note: 'A = addr bits, C = cache bytes, B = block bytes, E = ways' },
      { name: 'Total Cache SRAM Size (bits)', eq: 'Total Bits = L × (8·B + Tag + 1_V + 1_D)', note: 'L = C/B lines; omit 1_D for Write-Through cache' },
      { name: '1-Level Cache AMAT', eq: 'AMAT = t_hit + m × t_miss', note: 'm = miss rate (0 to 1), t_miss = miss penalty' },
      { name: '2-Level Cache AMAT', eq: 'AMAT = t_L1 + m_L1 × (t_L2 + m_L2,local × t_mem)', note: 'Global L2 miss rate = m_L1 × m_L2,local' },
      { name: 'Amdahl’s Law Speedup', eq: 'S = [[1|(1 − p) + p/s]]   |   S_max (s→∞) = [[1|1 − p]]', note: 'p = fraction enhanced/parallelized, s = factor' },
      { name: 'Dynamic Power Dissipation', eq: 'P_dyn = α × C_load × V^2 × f_clk', note: 'Quadratic voltage dependence drove Multicore shift' }
    ],
    workedExamples: [
      {
        title: 'Example 6.1: Non-Uniform 5-Stage Pipeline Clock, Latency, Throughput & Speedup',
        problem: 'An unpipelined CPU executes an instruction in 5 stages with delays: **`IF = 200 ps`, `ID = 150 ps`, `EX = 250 ps`, `MEM = 200 ps`, `WB = 100 ps`**. To pipeline it into 5 stages, inter-stage pipeline registers (latches) add **`t_r = 20 ps`** per stage. Calculate: (a) unpipelined vs pipelined clock cycle time, (b) single-instruction latency, (c) steady-state speedup (`n → ∞`), and (d) actual speedup for **`n = 100`** instructions.',
        diagram: 'fig-coa-pipeline-cache',
        steps: `Given: \`t_IF=200\`, \`t_ID=150\`, \`t_EX=250\`, \`t_MEM=200\`, \`t_WB=100 ps\`, \`t_r=20 ps\`, \`k=5\`.

Step 1 (Part a — Clock Cycle Times):
• Unpipelined \`T_seq = 200 + 150 + 250 + 200 + 100\` = **\`900 ps\`** (\`f = 1.11 GHz\`).
• Pipelined \`T_pipe = max(200, 150, 250, 200, 100) + 20 = 250 + 20\` = ==\`270 ps\`== (\`f = 3.70 GHz\`).\`

Step 2 (Part b — Single-Instruction Latency):
• Unpipelined Latency = **\`900 ps\`**.
• Pipelined Latency = \`k × T_pipe = 5 × 270\` = ==\`1,350 ps\`==!
(লক্ষ্য করো: ১টি একক নির্দেশের ল্যাটেন্সি \`50%\` বেড়ে গেছে — কিন্তু throughput প্রায় \`3.33×\`!)

Step 3 (Part c — Steady-State Speedup, \`n → ∞\`):
S_max = [[T_seq|T_pipe]] = [[900|270]] = ==\`3.333×\`== (সর্বোচ্চ \`5×\` নয়, কারণ stage imbalance ও \`20 ps\` ল্যাচ!)

Step 4 (Part d — Actual Speedup for \`n = 100\`):
• \`T_unpipe = 100 × 900 = 90,000 ps\`.
• \`T_pipe,100 = (5 + 100 − 1) × 270 = 104 × 270 = 28,080 ps\`.
• S_100 = [[90,000|28,080]] = ==\`3.205×\`==.

Answer: (a) \`900 vs 270 ps\`, (b) \`900 vs 1350 ps\`, (c) ==\`3.33×\`==, (d) ==\`3.21×\`==.`,
        shortcut: 'ল্যাচ ওভারহেড থাকলে কখনো সরাসরি `Speedup = k` লিখবে না! সবসময় **`T_seq / (max_stage + t_r)`** সূত্র প্রয়োগ করো!'
      },
      {
        title: 'Example 6.2: Effective CPI & Pipeline Speedup with Load-Use and Branch Hazards',
        problem: 'A 5-stage pipelined processor has ideal **`CPI = 1`**. In a benchmark program: **`20%`** of instructions are `Load` (`LW`), of which **`50%`** are immediately followed by a dependent instruction (**load-use hazard** causing `1` stall even with forwarding). **`15%`** are conditional branches with **`80%`** branch predictor accuracy and a **`2`-cycle** misprediction penalty. Compute: (a) stall cycles per instruction, (b) effective **`CPI`**, and (c) throughput speedup over a single-cycle non-pipelined processor with `T_seq = 5 × T_pipe`.',
        steps: `Given: \`CPI_ideal = 1\`, \`f_load = 0.20\`, \`p_dep = 0.50\`, \`f_br = 0.15\`, \`acc = 0.80\`, \`p_br = 2\`.

Step 1 — Stall Cycles per Instruction:
• Load-Use Stalls = \`0.20 × 0.50 × 1\` = **\`0.10 cycles/instr\`**
• Branch Mispredict Rate = \`1 − 0.80 = 0.20\`
• Branch Stalls = \`0.15 × 0.20 × 2\` = **\`0.06 cycles/instr\`**
• Total Stalls = \`0.10 + 0.06\` = ==\`0.16 cycles/instr\`==\`

Step 2 — Effective CPI:
\`CPI_eff = 1 + 0.16\` = ==\`1.16\`==

Step 3 — Effective Speedup over Non-Pipelined (\`T_seq = 5 × T_pipe\`):
Speedup = [[CPI_unpipe × T_seq|CPI_eff × T_pipe]] = [[1 × 5|1.16 × 1]] = ==\`4.31×\`==
(আদর্শ \`5.00×\` থেকে হ্যাজার্ডের কারণে কমে \`4.31×\` হয়েছে!)

Answer: (a) \`0.16\` stalls/instr, (b) ==\`CPI_eff = 1.16\`==, (c) ==\`4.31×\`== speedup.`,
        shortcut: 'ব্রাঞ্চ স্টলে **মিসপ্রেডিক্ট হার (`1 − accuracy`)** নিতে ভুলো না! `80%` সঠিক মানে `20%` মিস ⇒ `0.15 × 0.20 × 2 = 0.06`।'
      },
      {
        title: 'Example 6.3: Cache Address Fields (Tag | Index | Offset) & Total SRAM Overhead',
        problem: 'A CPU generates **`32-bit` byte addresses** and uses a **`64 KB` (`65,536 B`) Write-Back cache** with **`64-byte` blocks** (`1` Valid bit + `1` Dirty bit per line). Compute the **`Tag | Index | Offset`** bit split and **total physical SRAM bits (and bytes)** required for: (a) **Direct-Mapped**, (b) **4-Way Set-Associative**, and (c) **Fully Associative**.',
        steps: `Given: \`A = 32 bits\`, \`C = 64 KB = 2^16 B\`, \`B = 64 B = 2^6 B\`, Write-Back (\`V=1, D=1\`).
Common Values:
• **Offset bits** = \`log2(64)\` = **\`6 bits\`**
• Total Cache Lines \`L = [[64 KB|64 B]] = [[2^16|2^6]] = 2^10\` = **\`1,024 lines\`**
• Data bits per line = \`64 × 8 = 512 bits\`\`

Step 1 (Part a — **Direct-Mapped, \`E = 1\`**):
• Sets \`S = 1024 / 1 = 1024 = 2^10\` ⇒ **Index = \`10 bits\`**
• **Tag** = \`32 − 10 − 6\` = **\`16 bits\`** ⇒ ==\`16 | 10 | 6\`==
• Metadata/line = \`16 + 1 + 1 = 18 bits\` ⇒ Overhead = \`1024 × 18 = 18,432 bits\`
• Total SRAM = \`1024 × (512 + 18) = 1024 × 530\` = ==\`542,720 bits (67,840 B ≈ 66.25 KiB)\`==

Step 2 (Part b — **4-Way Set-Associative, \`E = 4\`**):
• Sets \`S = 1024 / 4 = 256 = 2^8\` ⇒ **Index = \`8 bits\`**
• **Tag** = \`32 − 8 − 6\` = **\`18 bits\`** ⇒ ==\`18 | 8 | 6\`==
• Metadata/line = \`18 + 1 + 1 = 20 bits\` ⇒ Overhead = \`1024 × 20 = 20,480 bits\`
• Total SRAM = \`1024 × (512 + 20) = 1024 × 532\` = ==\`544,768 bits (68,096 B = 66.5 KiB)\`==

Step 3 (Part c — **Fully Associative, \`E = 1024, S = 1\`**):
• **Index = \`0 bits\`**
• **Tag** = \`32 − 0 − 6\` = **\`26 bits\`** ⇒ ==\`26 | 0 | 6\`==
• Metadata/line = \`26 + 1 + 1 = 28 bits\` ⇒ Overhead = \`1024 × 28 = 28,672 bits\`
• Total SRAM = \`1024 × (512 + 28) = 1024 × 540\` = ==\`552,960 bits (69,120 B = 67.5 KiB)\`==

Answer: DM = \`16|10|6\` (\`67,840 B\`), 4-Way = \`18|8|6\` (\`68,096 B\`), FA = \`26|0|6\` (\`69,120 B\`).`,
        shortcut: 'Associativity প্রতিবার **দ্বিগুণ (`×2`)** হলে **Index `−1` বিট** কমে এবং **Tag `+1` বিট** বাড়ে (`1→2→4→8`: Index `10→9→8→7`, Tag `16→17→18→19`) — কিন্তু `Tag + Index` যোগফল স্থির থাকে!'
      },
      {
        title: 'Example 6.4: 2-Level Cache AMAT, Global Miss Rate & Effective Memory CPI',
        problem: 'A processor (`f = 1 GHz`, `T_clk = 1 ns`) has a base execution `CPI = 1.2` (ignoring memory stalls) and executes **`1.35` memory accesses per instruction** (1 instruction fetch + 0.35 data load/store). Cache hierarchy specs: **L1 hit = `1 ns`**, L1 miss rate = **`5%`**; **L2 hit = `10 ns`**, L2 **local** miss rate = **`20%`**; **DRAM miss penalty = `100 ns`**. Calculate: (a) global L2 miss rate, (b) **AMAT**, and (c) overall effective CPI.',
        steps: `Given: \`t_L1=1 ns\`, \`m_L1=0.05\`, \`t_L2=10 ns\`, \`m_L2,local=0.20\`, \`t_mem=100 ns\`, \`mem/instr=1.35\`.

Step 1 (Part a — Global L2 Miss Rate):
\`m_L2,global = m_L1 × m_L2,local = 0.05 × 0.20 = 0.01\` = ==\`1%\`== (প্রতি ১০০টি অ্যাক্সেসে মাত্র ১টি RAM-এ যায়!)

Step 2 (Part b — 2-Level AMAT):
\`AMAT = t_L1 + m_L1 × (t_L2 + m_L2,local × t_mem)\`
= \`1 + 0.05 × (10 + 0.20 × 100)\`
= \`1 + 0.05 × (10 + 20) = 1 + 0.05 × 30 = 1 + 1.5\` = ==\`2.5 ns\`==
(তুলনা: L2 না থাকলে AMAT হতো \`1 + 0.05 × 100 = 6.0 ns\` — L2 একাই \`2.4×\` দ্রুত করল!)

Step 3 (Part c — Overall Effective CPI; L1 hit is already inside base cycle):
Stall time per memory access = \`AMAT − t_L1 = 2.5 − 1 = 1.5 ns = 1.5 cycles\`.
Memory stall CPI = \`1.35 × 1.5\` = **\`2.025 cycles/instr\`**
\`CPI_total = 1.2 + 2.025\` = ==\`3.225\`==!

Answer: (a) ==\`1%\`==, (b) ==\`2.5 ns\`==, (c) ==\`3.225\`== (CPU সময়ের \`62.8%\` মেমোরি অপেক্ষাতেই ব্যয় হচ্ছে!).`,
        shortcut: 'L1 hit time আগেই বেস ক্লক সাইকেলে (`1 ns`) ধরা থাকে — তাই Memory Stall CPI বের করতে কেবল `m_L1 × (t_L2 + m_L2,local × t_mem)` = `AMAT − t_L1` গুণ করো!'
      },
      {
        title: 'Example 6.5: Amdahl’s Law (Single Optimization, Multicore & Infinite Cores)',
        problem: '(a) A banking batch job runs in `100 s`: **`60%`** is parallelizable matrix/batch work and **`40%`** is strictly serial I/O & lock coordination. Compute total speedup and new runtime with **`4` cores** and with **`∞` cores**. (b) If you want an overall **`2×` speedup**, what minimum speedup `s` must the `60%` parallelizable part achieve?',
        steps: `Part (a) — Given \`p = 0.60\`, serial \`(1 − p) = 0.40\`, \`T_old = 100 s\`.
• With **\`s = 4\` cores**:
  S_4 = [[1|0.40 + 0.60/4]] = [[1|0.40 + 0.15]] = [[1|0.55]] ≈ ==\`1.818×\`==
  New runtime = [[100|1.818]] = ==\`55 s\`== (\`40 s\` serial + \`15 s\` parallel).
• With **\`s → ∞\` cores**:
  S_max = [[1|0.40]] = ==\`2.50×\`== (সর্বনিম্ন রানটাইম কখনো \`40 s\`-এর নিচে নামবে না!)।

Part (b) — Target Overall Speedup \`S = 2.0\`:
2 = [[1|0.40 + 0.60/s]] ⇒ 0.40 + [[0.60|s]] = 0.50 ⇒ [[0.60|s]] = 0.10
⇒ s = [[0.60|0.10]] = ==\`6×\`== (ন্যূনতম \`6\`টি আদর্শ কোর দরকার!)।

Answer: (a) \`4 cores → 1.818× (55 s)\`, \`∞ → 2.50× (40 s)\` | (b) ==\`s = 6×\`==.`,
        shortcut: 'সবসময় `T_new = T_serial + T_parallel / s` আকারে করলে একদমই ভুল হয় না: `40 + 60/4 = 55 s` ⇒ `100/55 = 1.818×`!'
      }
    ],
    setterTraps: [
      'Local বনাম Global L2 Miss Rate ফাঁদ: `AMAT = t_L1 + m_L1·t_L2 + m_global·t_mem` — পরীক্ষায় L2-এর **`local`** miss rate (`20%`) দিলে সেটিকে সরাসরি `t_mem` দিয়ে গুণ করা মারাত্মক ভুল! আগে `m_L1 × m_L2,local = 1%` (global) করতে হবে।',
      'Write-Through বনাম Write-Back ক্যাশ সাইজ ফাঁদ: Total SRAM বিট হিসাব করার সময় **Valid bit (1)** সবসময় থাকে, কিন্তু **Dirty bit (1)** শুধুমাত্র **Write-Back** ক্যাশে থাকে — Write-Through-এ **0 Dirty bit**!',
      'Load-Use Hazard ও Forwarding ফাঁদ: "Forwarding থাকায় সব Data Hazard-এ স্টল শূন্য হয়" — ভুল! **ALU→ALU** স্টল শূন্য হয়, কিন্তু **`LW` → অবিলম্বে ব্যবহারকারী নির্দেশ**-এ forwarding থাকলেও **ঠিক `1`টি stall (bubble)** লাগে!',
      'Pipelining Latency বনাম Throughput ফাঁদ: পাইপলাইনিং একক নির্দেশের **Latency কমায় না** (ল্যাচ ওভারহেডের জন্য বরং সামান্য বাড়ে!), বরং **Throughput** ≈ `k` গুণ বাড়ায়।',
      'Amdahl’s Law-এ `p` উল্টো ধরা ফাঁদ: প্রশ্নে "30% serial" লিখলে `p = 0.70` (অর্থাৎ `1 − p = 0.30`)! অসাবধানে `p = 0.30` বসালে সম্পূর্ণ ভুল উত্তর (`1.43×` এর বদলে `3.33×`) আসে।',
      'WAR/WAW ও সহজ ৫-স্টেইজ পাইপলাইন ফাঁদ: সাধারণ ইন-অর্ডার ৫-স্টেইজ MIPS/RISC পাইপলাইনে কেবল **RAW** ডেটা হ্যাজার্ড ঘটে! WAR ও WAW ঘটে কেবল **Out-of-Order Execution** বা ভিন্ন লেটেন্সির একাধিক পাইপলাইনে।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Computer Architecture লিখিত সমস্যায় ৫-ধাপের নিরাপদ কৌশল:\n১) প্রথমেই একক মিলিয়ে নাও (`ps` বনাম `ns`, `B` বনাম `b`, `KiB = 1024` বনাম `KB = 1000`, `local` বনাম `global` miss rate)।\n২) Pipeline প্রশ্নে `T_pipe = max(stage) + t_r` বের করে `n → ∞` বনাম নির্দিষ্ট `n` (`k + n − 1`) আলাদা করো; স্টল থাকলে `CPI_eff` হিসাব করে দেখাও।\n৩) Cache ডিজাইন প্রশ্নে সর্বদা `Offset → Index → Tag` ক্রমে বিট ভাগ করো, তারপর `Valid + Dirty`সহ `Lines × (Data + Meta)` দেখিয়ে বাইট ও কিবিবাইটে উত্তর দাও।\n৪) AMAT প্রশ্নে প্রতি স্তরের সূত্র লিখে ব্র্যাকেট ভেঙে দেখাও এবং কেন `L2` যোগ করলে DRAM ট্রাফিক কমে তা উল্লেখ করো।\n৫) Amdahl’s Law ও Iron Law প্রশ্নে `T_old` থেকে `T_serial + T_parallel / s` করে `Speedup = T_old / T_new` যাচাই করো এবং বাস্তব সীমা (`S_max = 1/(1−p)`) মন্তব্যে যোগ করো।',
    mcqs: [
      {
        q: 'Which CPU architecture uses separate memories and buses for instructions and data?',
        options: ['Von Neumann architecture', 'Harvard architecture', 'CISC architecture', 'SISD architecture'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==Harvard architecture==**-এ instruction ও data-এর জন্য আলাদা মেমোরি ও আলাদা বাস থাকায় এক ক্লকেই উভয়টি আনা যায় (Von Neumann bottleneck দূর হয়)!'
      },
      {
        q: 'Which addressing mode has the effective address computed as EA = PC + offset and is used for branches and position-independent code?',
        options: ['Immediate mode', 'Direct mode', 'PC-Relative mode', 'Indirect mode'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '**==PC-Relative mode==**-এ `EA = PC + offset`, তাই প্রোগ্রাম মেমোরির যেকোনো ঠিকানায় লোড করলেও ব্রাঞ্চ সঠিক থাকে (PIC)!'
      },
      {
        q: 'In x86 (Little-Endian), how is the 32-bit hex value 0x12345678 stored starting at lowest memory address 0x100?',
        options: ['12 34 56 78', '78 56 34 12', '56 78 12 34', '87 65 43 21'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**Little-Endian**-এ সর্বনিম্ন গুরুত্বপূর্ণ বাইট (LSB = `0x78`) সবচেয়ে কম ঠিকানায় (`0x100`) থাকে ⇒ ==`78 56 34 12`==!'
      },
      {
        q: 'A GPU executing the same arithmetic instruction simultaneously across thousands of pixel elements exemplifies which Flynn’s Taxonomy class?',
        options: ['SISD', 'SIMD', 'MISD', 'MIMD'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'একটি নির্দেশ stream একাধিক data stream-এর ওপর সমান্তরালে চালালে তা **==SIMD (Single Instruction, Multiple Data)==**!'
      },
      {
        q: 'Which of the following is a hallmark characteristic of RISC architectures (e.g., ARM, RISC-V)?',
        options: ['Variable-length 1–15 B instructions', 'Load/Store architecture with fixed-length instructions', 'Memory-to-memory arithmetic instructions', 'Microprogrammed control unit only'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'RISC-এর মূল বৈশিষ্ট্য: **==Load/Store architecture with fixed-length instructions==**, বেশি রেজিস্টার এবং হার্ডওয়্যার্ড কন্ট্রোল ইউনিট।'
      },
      {
        q: 'According to the Iron Law, CPU Execution Time equals:',
        options: ['IC × CPI × f_clk', '(IC × CPI) / f_clk', 'f_clk / (IC × CPI)', '(IC × f_clk) / CPI'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`T_cpu = IC × CPI × T_clk` এবং `T_clk = 1 / f_clk` ⇒ ==`(IC × CPI) / f_clk`==!'
      },
      {
        q: 'A 5-stage pipeline has stage delays 120, 150, 200, 160, 110 ps and latch delay 10 ps. What is its clock cycle time?',
        options: ['150 ps', '200 ps', '210 ps', '750 ps'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`T_pipe = max(120, 150, 200, 160, 110) + 10 = 200 + 10` = ==210 ps==!'
      },
      {
        q: 'How many clock cycles are required for 100 instructions to finish in a stall-free 5-stage pipeline?',
        options: ['100 cycles', '104 cycles', '105 cycles', '500 cycles'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'মোট সাইকেল = `k + n − 1 = 5 + 100 − 1` = ==104 cycles==!'
      },
      {
        q: 'What is the main effect of CPU pipelining on single-instruction latency and instruction throughput?',
        options: ['Reduces latency and throughput', 'Increases latency slightly (latch overhead) but multiplies throughput', 'Eliminates latency completely', 'Keeps both identical'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'পাইপলাইনিং **একক নির্দেশের ল্যাটেন্সি কমায় না** (বরং ল্যাচ বিলম্বে সামান্য বাড়ে), কিন্তু প্রতি ক্লকে ১টি নির্দেশ শেষ হওয়ায় **==throughput বাড়ায়==**!'
      },
      {
        q: 'Which data hazard is known as a “true dependency”?',
        options: ['RAW (Read After Write)', 'WAR (Write After Read)', 'WAW (Write After Write)', 'RAR (Read After Read)'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**==RAW (Read After Write)==** হলো সত্যিকারের ডেটা নির্ভরতা (পরের নির্দেশ আগের নির্দেশের উৎপন্ন ফলাফল পড়ে)।'
      },
      {
        q: 'Even WITH full data forwarding enabled, how many stall cycles occur on a classic 5-stage pipeline when a Load (LW) is immediately followed by a dependent ALU instruction?',
        options: ['0 stalls', '1 stall', '2 stalls', '3 stalls'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`LW`-এর ডেটা `MEM` স্টেইজের শেষে আসে, কিন্তু পরের নির্দেশের `EX` স্টেইজের শুরুতেই তা দরকার — তাই forwarding থাকলেও **==1 stall==** (load-use bubble) লাগে!'
      },
      {
        q: 'Which hardware technique removes WAR and WAW false dependencies in out-of-order superscalar processors?',
        options: ['Write-Through buffering', 'Register renaming', 'Direct mapping', 'Cycle stealing'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '**==Register renaming==** (Tomasulo-style physical registers) মিথ্যা নির্ভরতা (WAR ও WAW) সম্পূর্ণ দূর করে।'
      },
      {
        q: 'Accessing consecutive elements of an array A[0], A[1], A[2] primarily demonstrates which locality principle?',
        options: ['Temporal locality', 'Spatial locality', 'Branch locality', 'Write locality'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'পাশাপাশি মেমোরি ঠিকানা ক্রমান্বয়ে অ্যাক্সেস করাকে **==Spatial locality==** বলে (লুপে একই ভ্যারিয়েবল বারবার পড়া = Temporal locality)।'
      },
      {
        q: 'A 32-bit byte-addressable system has a 64 KB 8-way set-associative cache with 64 B blocks. What are the (Tag, Index, Offset) bit widths?',
        options: ['(16, 10, 6)', '(18, 8, 6)', '(19, 7, 6)', '(26, 0, 6)'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`Offset = log2(64) = 6`, লাইন `L = 64K/64 = 1024`, সেট `S = 1024/8 = 128` ⇒ `Index = log2(128) = 7`, `Tag = 32 − 7 − 6 = 19` ⇒ ==`(19, 7, 6)`==!'
      },
      {
        q: 'Which cache mapping scheme completely eliminates conflict misses?',
        options: ['Direct-mapped', '2-way set-associative', '4-way set-associative', 'Fully associative'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==Fully associative==** ক্যাশে যেকোনো মেমোরি ব্লক যেকোনো ফাঁকা লাইনে বসতে পারে, তাই **Conflict Miss = `0`**!'
      },
      {
        q: 'Which cache write policy requires a Dirty bit per cache line?',
        options: ['Write-Through', 'Write-Back', 'Read-Only I-Cache', 'No-Write-Allocate'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**==Write-Back==** কেবল ক্যাশে ডেটা পরিবর্তন করে ও **Dirty bit = 1** সেট করে; পরে ব্লকটি replace হলে তবেই RAM-এ লেখে!'
      },
      {
        q: 'Which of Hill’s 3Cs cache misses CANNOT be reduced simply by increasing total cache size?',
        options: ['Capacity misses', 'Conflict misses', 'Compulsory (cold) misses', 'Write misses'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '**==Compulsory (cold) misses==** প্রথমবার ব্লক অ্যাক্সেসে ঘটে, তাই অসীম বড় ক্যাশ হলেও ঘটবেই! (prefetching বা বড় block size এগুলো কমায়)।'
      },
      {
        q: 'A single-level cache has hit time 2 ns, miss rate 4%, and miss penalty 50 ns. What is the AMAT?',
        options: ['2.0 ns', '3.0 ns', '4.0 ns', '5.0 ns'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`AMAT = t_hit + m × t_miss = 2 + 0.04 × 50 = 2 + 2` = ==4.0 ns==!'
      },
      {
        q: 'A program has 20% strictly serial code and 80% parallelizable code. According to Amdahl’s Law, what is the maximum theoretical speedup even with infinite cores?',
        options: ['2×', '4×', '5×', '10×'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`S_max = 1 / (1 − p) = 1 / 0.20` = ==5×== (৮০% প্যারালাল ⇒ ২০% সিরিয়াল অংশেই স্পিডআপ `5×`-এ আটকে থাকে!)।'
      },
      {
        q: 'Dynamic power consumption in CMOS processors scales quadratically with which parameter?',
        options: ['Clock frequency (f)', 'Supply voltage (V)', 'Die area (A)', 'Instruction count (IC)'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`P_dyn = α · C · V^2 · f` — পাওয়ার **==Supply voltage (V)==**-এর বর্গের (`V^2`) সাথে সমানুপাতিক!'
      }
    ],
    written: [
      {
        q: 'Design the address mapping (Tag | Index | Offset) and calculate total physical SRAM size (including Valid and Dirty bits) for a 32-bit byte-addressable CPU with a 32 KB cache and 32 B blocks under: (a) Direct-Mapped Write-Through, and (b) 4-Way Set-Associative Write-Back.',
        marks: 10,
        diagram: 'fig-coa-pipeline-cache',
        framework: '১) Offset ও মোট Cache Line সংখ্যা → ২) Direct-Mapped Write-Through (0 Dirty bit!) → ৩) 4-Way Set-Associative Write-Back (1 Dirty bit!) → ৪) পার্থক্য ও তুলনা',
        modelAnswer: `Given: \`A = 32 bits\`, \`C = 32 KB = 2^15 B\`, \`B = 32 B = 2^5 B\`.
• **Offset** = \`log2(32)\` = **\`5 bits\`**.
• Total Cache Lines \`L = [[32 KB|32 B]] = [[2^15|2^5]] = 2^10\` = **\`1,024 lines\`**.
• Data bits per line = \`32 × 8 = 256 bits\`.\`

Part (a) — **Direct-Mapped, Write-Through** (\`Valid = 1, Dirty = 0\`):
• Sets \`S = 1024\` ⇒ **Index = \`10 bits\`**; **Tag = \`32 − 10 − 5 = 17 bits\`** ⇒ ==\`17 | 10 | 5\`==.
• Meta/line = \`17 + 1 (V) = 18 bits\` (Write-Through-এ **Dirty bit থাকে না**!).
• Total SRAM = \`1024 × (256 + 18) = 1024 × 274\` = ==\`280,576 bits (35,072 B = 34.25 KiB)\`==.

Part (b) — **4-Way Set-Associative, Write-Back** (\`Valid = 1, Dirty = 1\`):
• Sets \`S = 1024 / 4 = 256 = 2^8\` ⇒ **Index = \`8 bits\`**; **Tag = \`32 − 8 − 5 = 19 bits\`** ⇒ ==\`19 | 8 | 5\`==.
• Meta/line = \`19 + 1 (V) + 1 (D) = 21 bits\`.
• Total SRAM = \`1024 × (256 + 21) = 1024 × 277\` = ==\`283,648 bits (35,456 B = 34.625 KiB)\`==.

Conclusion: 4-Way Write-Back মাত্র \`384 B (+1.1%)\` অতিরিক্ত SRAM নিয়ে Conflict Miss ও DRAM Write Traffic উভয়ই নাটকীয়ভাবে কমায়!`
      },
      {
        q: 'Explain the three classes of CPU pipeline hazards (Structural, Data RAW/WAR/WAW, Control) with examples and hardware/software mitigation techniques. Also compute the effective CPI and speedup of a 5-stage pipeline (T_seq = 5 × T_pipe) having 25% load instructions (40% load-use hazard, 1 stall) and 20% branches (75% accuracy, 2-cycle mispredict penalty).',
        marks: 10,
        framework: '১) ৩টি হ্যাজার্ড শ্রেণি, উদাহরণ ও সমাধান → ২) Load-Use ও Branch স্টল গণনা → ৩) CPI_eff ও Speedup যাচাই',
        modelAnswer: `Step 1 (Three Classes of Pipeline Hazards):
1. **Structural Hazard**: একক মেমোরিতে একই সাইকেলে \`IF\` ও \`MEM\` সংঘর্ষ। **সমাধান**: Split **L1i / L1d Cache** ও আলাদা Adder।
2. **Data Hazards**:
   • **RAW (True)**: \`ADD R1, R2, R3; SUB R4, R1, R5\` — সমাধান: **Forwarding** (তবে \`LW→USE\`-এ \`1\` stall অনিবার্য!)।
   • **WAR (Anti)** ও **WAW (Output)**: Out-of-order CPU-তে ঘটে — সমাধান: **Register Renaming**।
3. **Control Hazard**: \`BEQ R1, R2, Label\` এর ফলাফল না জানা পর্যন্ত ভুল fetch। **সমাধান**: **2-bit Dynamic Branch Predictor**, **BTB**, Flush, বা Compiler Delay Slot।\`

Step 2 (CPI & Speedup Calculation):
• Load-Use stalls = \`0.25 × 0.40 × 1\` = **\`0.10 cycles/instr\`**
• Branch mispredict rate = \`1 − 0.75 = 0.25\`
• Branch stalls = \`0.20 × 0.25 × 2\` = **\`0.10 cycles/instr\`**
• \`CPI_eff = 1 + 0.10 + 0.10\` = ==\`1.20\`==
• Speedup = [[5 × T_pipe|1.20 × T_pipe]] = ==\`4.167×\`== (আদর্শ \`5×\` থেকে \`16.7%\` ক্ষতি!)।`
      },
      {
        q: 'A 2-level cache system has L1 hit time 1 ns (miss rate 6%), L2 hit time 8 ns (local miss rate 25%), and main memory access time 120 ns. (a) Compute AMAT with and without L2 cache. (b) Show how the global L2 miss rate differs from local miss rate. (c) Contrast Write-Through vs Write-Back and Inclusive vs Exclusive cache policies.',
        marks: 10,
        framework: '১) Without L2 AMAT → ২) With L2 AMAT ও Global miss rate → ৩) Write-Through vs Write-Back ও Inclusive vs Exclusive',
        modelAnswer: `Step 1 (Part a — AMAT Comparison):
• **Without L2**: \`AMAT = 1 + 0.06 × 120 = 1 + 7.2\` = ==\`8.20 ns\`==.
• **With L2**: \`AMAT = 1 + 0.06 × (8 + 0.25 × 120) = 1 + 0.06 × (8 + 30) = 1 + 2.28\` = ==\`3.28 ns\`==!
• Speedup in average memory access = [[8.20|3.28]] = ==\`2.50×\`==!\`

Step 2 (Part b — Local vs Global Miss Rate):
• **Local L2 Miss Rate** = \`L2 misses / L2 accesses\` = **\`25%\`** (L1 মিস করার শর্তে)।
• **Global L2 Miss Rate** = \`L2 misses / total CPU accesses = 0.06 × 0.25 = 0.015\` = ==\`1.5%\`==! (RAM-এ মাত্র \`1.5%\` অ্যাক্সেস যায়)।

Step 3 (Part c — Policy Contrasts):
• **Write-Through** (সব লেখা RAM-এ যায়, সহজ, নো Dirty bit, বেশি বাস ট্রাফিক) vs **Write-Back** (Dirty bit=1 রেখে eviction-এ লেখে, হাই পারফরম্যান্স, কম ব্যান্ডউইথ)।
• **Inclusive** (L1 ⊆ L2/L3, coherence সহজ) vs **Exclusive** (L1 ∩ L2 = ∅, মোট ইউনিক ক্যাশ ক্ষমতা = \`L1 + L2\`)।`
      },
      {
        q: 'State Amdahl’s Law and the Iron Law of CPU Performance. A server spends 70% of execution time in SQL query processing that can be parallelized across CPU cores and 30% in single-threaded commit/WAL logging. Compare the speedup of (i) adding 8 cores vs (ii) optimizing the serial WAL logger by 2× on 4 cores. Also briefly explain why modern CPUs shifted from raising GHz to multicore designs.',
        marks: 10,
        framework: '১) Amdahl ও Iron Law সূত্র → ২) অপশন (i) 8 কোর হিসাব → ৩) অপশন (ii) Serial 2× + 4 কোর হিসাব → ৪) Power Wall (P ∝ V^2 f) ও Multicore রূপান্তর',
        modelAnswer: `Step 1 (Laws):
• **Amdahl’s Law**: \`S = 1 / ((1 − p) + p / s)\` (\`S_max = 1/(1−p)\`).
• **Iron Law**: \`CPU Time = IC × CPI × T_clk = (IC × CPI) / f_clk\`.\`

Step 2 (Comparing Both Options — Baseline \`T = 100 units\` = \`30 serial + 70 parallel\`):
• **Option (i) — \`8\` cores only**:
  \`T_new = 30 + 70/8 = 30 + 8.75 = 38.75\` ⇒ S_i = [[100|38.75]] = ==\`2.58×\`== (অসীম কোর দিলেও সীমা মাত্র \`1/0.30 = 3.33×\`!)।
• **Option (ii) — Serial \`2×\` faster + \`4\` cores**:
  \`T_new = 30/2 + 70/4 = 15 + 17.5 = 32.5\` ⇒ S_ii = [[100|32.5]] = ==\`3.08×\`==!

**বিজয়ী**: ==Option (ii)== (\`3.08× > 2.58×\`) — অর্ধেক কোর নিয়েও সিরিয়াল অংশ (\`WAL\`) অপ্টিমাইজ করায় **১৯.২% বেশি গতি** মিলেছে!

Step 3 (Why Multicore Replaced Clock Scaling):
ডাইনামিক পাওয়ার **\`P = α·C·V^2·f\`**। ২০০৫ সালের পর ভোল্টেজ (\`V\`) আর উল্লেখযোগ্যভাবে কমানো না যাওয়ায় (**End of Dennard Scaling**) ফ্রিকোয়েন্সি (\`f\`) বাড়ালে চিপের তাপমাত্রা অসহনীয় (**Power Wall**) হয়ে পড়ে; ফলে সমান্তরাল **Multicore** আর্কিটেকচারই একমাত্র টেকসই পথ হয়ে ওঠে!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: Software Engineering, SDLC, Agile, Scrum, Kanban, XP & Requirements Engineering
  // =========================================================================
  {
    id: 'it-os-ch7-sdlc-agile-requirements',
    title: 'Chapter 7: Software Engineering, SDLC, Agile, Scrum, Kanban, XP & Requirements Engineering',
    textbook: 'Pressman (Ch. 1–5, 7–9) • Sommerville (Ch. 1–4) • Scrum Guide (2020) • BB AP / Bank IT / BUET CSE / BIBM',
    basicsBn: 'সফটওয়্যার শুধু কোড লেখা নয় — নির্দিষ্ট বাজেট, সময় ও মান বজায় রেখে নির্ভরযোগ্য, মেইনটেইনেবল সিস্টেম তৈরি করার প্রকৌশল বিদ্যাই হলো **Software Engineering**! এই অধ্যায়ে আমরা পড়ব ঐতিহ্যবাহী ও ঝুঁকি-চালিত **SDLC মডেলসমূহ** (Waterfall, V-Model, Iterative/Incremental, Prototyping, RAD, **Spiral**), আধুনিক **Agile Manifesto**, **Scrum Framework** (৩ Role, ৩ Artifact, ৫ Event, **Velocity** ও **Burndown Chart**), **Kanban** (`WIP Limits` ও Little’s Law), **Extreme Programming (XP)** (`TDD, Pair Programming, CI`), এবং **Requirements Engineering** (FR বনাম NFR, **IEEE 830 SRS**, **TELOS Feasibility**, **Verification বনাম Validation**)। ব্যাংক ও সরকারি IT পরীক্ষায় (বিশেষ করে BIBM ও BB AP!) Scrum, SDLC নির্বাচন ও Boehm-এর Defect Cost প্রশ্ন অত্যন্ত জনপ্রিয়!',
    sections: [
      {
        heading: 'Software Crisis, SE Fundamentals & Traditional SDLC Models',
        body: '১৯৬৮ সালের **NATO Conference**-এ প্রথম **Software Crisis** চিহ্নিত হয় — বাজেট ও সময়সীমা অতিক্রম, অকার্যকর ও আনমেইনটেইনেবল সফটওয়্যার! সমাধান হিসেবে এল সুশৃঙ্খল **SDLC (Software Development Life Cycle)**।',
        diagram: 'fig-se-sdlc-agile',
        bullets: [
          '**Waterfall Model (Linear Sequential)**: `Req → Design → Coding → Testing → Deployment → Maintenance`। প্রতিটি ধাপ শেষ করে পরেরটিতে যায় (frozen requirements!)। **কখন সেরা**: রিকোয়ারমেন্ট ১০০% পরিষ্কার ও স্থির (যেমন সরকারি পে-রোল বা প্রতিরক্ষা)। **দুর্বলতা**: কাজ করা সফটওয়্যার আসে একদম শেষে, পরিবর্তন অত্যন্ত ব্যয়বহুল!',
          '**V-Model (Verification & Validation)**: Waterfall-এর এক্সটেনশন যেখানে বাম দিকের প্রতিটি ডেভেলপমেন্ট ধাপের সাথে ডান দিকের একটি **টেস্টিং ধাপ** সরাসরি ম্যাপ থাকে — `Req ↔ Acceptance Test`, `System Design ↔ System Test`, `Arch Design ↔ Integration Test`, `Module Design ↔ Unit Test`! **Safety-critical** সিস্টেমে (মেডিক্যাল, ব্যাংকিং সুইচ, এভিয়েশন) আদর্শ।',
          '**Iterative & Incremental Model**: **Incremental** = প্রোডাক্টকে ছোট কার্যকর মডিউলে ভাগ করে ধাপে ধাপে ডেলিভারি (প্রতি ইনক্রিমেন্টে নতুন ফিচার)। **Iterative** = পুরো সিস্টেমকে বারবার পরিমার্জিত (refine) করা। বাস্তবে দুটি একসাথে ব্যবহৃত হয় — গ্রাহক দ্রুত ভ্যালু পায় ও ঝুঁকি কমে!',
          '**Prototyping Model**: দ্রুত একটি **throwaway** বা **evolutionary** মকআপ বানিয়ে ইউজারের অস্পষ্ট UI/UX রিকোয়ারমেন্ট পরিষ্কার করা হয়। **ফাঁদ**: ক্লায়েন্ট অনেক সময় throwaway প্রোটোটাইপকেই প্রোডাকশন সফটওয়্যার ভেবে বসায়!',
          '**RAD (Rapid Application Development — ৬০–৯০ দিন)**: Component reuse, স্বয়ংক্রিয় টুল, টাইম-বক্সিং ও প্যারালাল টিমের সাহায্যে অতি দ্রুত বিজনেস অ্যাপ তৈরি। **সীমা**: মডুলার না হলে বা হাই-পারফরম্যান্স/টেকনিক্যাল রিস্ক বেশি হলে কার্যকর নয়।',
          '**Spiral Model (Barry Boehm, ১৯৮৬ — Risk-Driven)**: প্রতিটি লুপে **৪টি কোয়াড্র্যান্ট**: (১) **Objectives/Planning**, (২) **Risk Analysis** *(প্রধান বৈশিষ্ট্য!)*, (৩) **Engineering/Build**, (৪) **Customer Evaluation**! ব্যয়বহুল ও রিস্ক-এক্সপার্ট লাগে, তাই বড়/উচ্চ-ঝুঁকিপূর্ণ প্রকল্পে সেরা।'
        ]
      },
      {
        heading: 'Agile Manifesto (4 Values, 12 Principles) & Plan-Driven vs Agile',
        body: '২০০১ সালে ১৭ জন সফটওয়্যার প্র্যাকটিশনার **Agile Manifesto** প্রকাশ করেন — দ্রুত পরিবর্তনশীল ব্যবসায়িক চাহিদায় কঠোর ডকুমেন্ট-নির্ভর পদ্ধতির বদলে ছোট ছোট ইনক্রিমেন্ট ও গ্রাহক-সহযোগিতাকে অগ্রাধিকার দিতে।',
        bullets: [
          '**৪টি মূল মূল্যবোধ (Core Values)**: (১) **Individuals and interactions** over processes and tools; (২) **Working software** over comprehensive documentation; (৩) **Customer collaboration** over contract negotiation; (৪) **Responding to change** over following a plan। (**গুরুত্বপূর্ণ**: ডান পাশের বিষয়গুলো অমূল্য নয়, বরং বাম পাশেরগুলোর মূল্য **বেশি**!)।',
          '**মূল নীতিসমূহ (12 Principles সারসংক্ষেপ)**: দ্রুত ও নিরবচ্ছিন্ন ডেলিভারি (সপ্তাহ–২ মাস), দেরিতে আসা পরিবর্তনকেও স্বাগত জানানো, বিজনেস ও ডেভেলপারদের দৈনিক কাজ, মুখোমুখি কথোপকথন, টেকনিক্যাল এক্সেলেন্স ও সিমপ্লিসিটি, সেল্ফ-অর্গানাইজিং টিম ও নিয়মিত রিফ্লেকশন (Retrospective)।',
          '**Plan-Driven (Waterfall) বনাম Agile**: Waterfall-এ **Scope fixed**, Time ও Cost variable (প্রায়ই ওভাররান হয়!)। Agile-এ **Time ও Cost fixed (Time-box)**, আর **Scope variable/prioritized** (সর্বাধিক ভ্যালু আগে ডেলিভারি!)।',
          '**Agile কি “কোনো ডকুমেন্টেশন নেই” বোঝায়?**: না! Agile বলে *barely sufficient, just-in-time working documentation* — অপ্রয়োজনীয় শত পৃষ্ঠার SRS-এর বদলে জীবন্ত User Story, API spec ও automated test!',
          '**Fixed-Price সরকারি টেন্ডারে Agile?**: সাধারণত **Hybrid (Water-Scrum-Fall)** — চুক্তি/আর্কিটেকচার ও কমপ্লায়েন্স Waterfall কাঠামোতে, আর কোডিং-টেস্টিং ২ সপ্তাহের Scrum স্প্রিন্টে!',
          '**Brooks’ Law (Fred Brooks)**: *"Adding manpower to a late software project makes it later!"* — নতুনদের প্রশিক্ষণ ও যোগাযোগ চ্যানেল **`n(n−1)/2`** হারে বিস্ফোরিত হয়!'
        ]
      },
      {
        heading: 'Scrum Framework (2020 Guide): 3 Accountabilities, 3 Artifacts & 5 Events',
        body: '**Scrum** হলো সবচেয়ে জনপ্রিয় Agile ফ্রেমওয়ার্ক — এটি এম্পিরিক্যাল প্রসেস কন্ট্রোলের **৩টি স্তম্ভের** ওপর দাঁড়িয়ে আছে: **Transparency, Inspection, এবং Adaptation**!',
        bullets: [
          '**৩টি Accountabilities / Roles (মোট সাধারণত ≤ ১০ জন!)**: (১) **Product Owner (PO)** — Product Backlog মালিক, ROI ও **Value Maximization**; (২) **Scrum Master (SM)** — *True Leader who serves*, বাধা (impediments) সরান ও Scrum নিয়ম নিশ্চিত করেন (**টিমের বস/প্রজেক্ট ম্যানেজার নন!**); (৩) **Developers** — Cross-functional, self-managing দল যারা স্প্রিন্টের **Increment** তৈরি করে।',
          '**৩টি Artifacts ও তাদের Commitments**: (১) **Product Backlog** → Commitment: **Product Goal**; (২) **Sprint Backlog** → Commitment: **Sprint Goal**; (৩) **Increment** → Commitment: **Definition of Done (DoD)** (মানের স্বচ্ছ মানদণ্ড; সম্পন্ন না হলে তা Increment নয়!)।',
          '**৫টি Time-Boxed Events (১ মাস বা তার কম Sprint)**: (১) **Sprint** (কন্টেইনার, সাধারণত `1–4` সপ্তাহ — কোনো বিরতি নেই!), (২) **Sprint Planning** (সর্বোচ্চ `8 hrs` / ১-মাস স্প্রিন্টে; *Why, What, How*), (৩) **Daily Scrum** (ঠিক **`15 min`** — প্রগ্রেস যাচাই ও পরবর্তী ২৪ ঘণ্টার প্ল্যান; ম্যানেজারকে রিপোর্ট নয়!), (৪) **Sprint Review** (সর্বোচ্চ `4 hrs`; স্টেকহোল্ডারদের সামনে Increment ডেমো ও ফিডব্যাক), (৫) **Sprint Retrospective** (সর্বোচ্চ `3 hrs`; **টিম কীভাবে কাজ করছে** — প্রসেস ও টুল উন্নতি!)।',
          '**Story Points & Velocity**: Story Point হলো প্রচেষ্টা, জটিলতা ও অনিশ্চয়তার **আপেক্ষিক** মাপ (Fibonacci: `1, 2, 3, 5, 8, 13, 21` — **Planning Poker** দিয়ে!)। **Velocity** = একটি স্প্রিন্টে সত্যিকারের *Done* হওয়া মোট Story Points (আগের ৩–৫ স্প্রিন্টের গড় দিয়ে রিলিজ ফোরকাস্ট!)।',
          '**Sprint Burndown বনাম Burnup Chart**: **Burndown** = বাকি থাকা কাজ (`Y`-অক্ষে) বনাম দিন (`X`-অক্ষে); লাইন নিচে `0`-এ নামে! **Burnup** = সম্পন্ন কাজ উপরে ওঠে + **Scope Change** আলাদা লাইনে স্পষ্ট দেখা যায়!',
          '**Spike ও Technical Debt**: **Spike** হলো অজানা টেকনিক্যাল রিসার্চ বা PoC-এর জন্য time-boxed স্টোরি। **Technical Debt** হলো দ্রুত শর্টকাটে কোড করার দীর্ঘমেয়াদি রক্ষণাবেক্ষণ সুদ (Refactoring দিয়ে শোধ করতে হয়!)।'
        ]
      },
      {
        heading: 'Kanban (WIP Limits & Little’s Law) & Extreme Programming (XP)',
        body: 'Scrum স্প্রিন্ট-ভিত্তিক হলেও **Kanban** হলো নিরবচ্ছিন্ন প্রবাহ (**Continuous Flow**), আর **XP** হলো কোড মানের জন্য ইঞ্জিনিয়ারিং অনুশীলনের সেরা সংগ্রহ!',
        bullets: [
          '**Kanban-এর মূল নীতিসমূহ**: (১) ওয়ার্কফ্লো ভিজুয়ালাইজ করা (`To Do → In Progress → Review → Done` বোর্ড), (২) **WIP (Work In Progress) Limit** বেঁধে দেওয়া (যেমন `In Progress` সর্বোচ্চ `3`), (৩) ফ্লো ম্যানেজ ও bottleneck চিহ্নিত করা, (৪) Explicit process policies ও Pull System (নতুন কাজ টানা হয় শুধু জায়গা খালি হলেই!)।',
          '**Little’s Law (Kanban গণিত)**: **`WIP = Throughput × Lead Time`** ⇒ **`Lead Time = WIP / Throughput`**! তাই একই থ্রুপুটে **WIP সীমা অর্ধেক করলে Lead Time (ডেলিভারি সময়) অর্ধেক হয়ে যায়!**',
          '**Lead Time বনাম Cycle Time**: **Lead Time** = গ্রাহকের রিকোয়েস্ট জমা দেওয়া থেকে ডেলিভারি পর্যন্ত মোট সময়। **Cycle Time** = টিম আসলেই কাজ *শুরু* করা থেকে *শেষ* করা পর্যন্ত সময়। **Flow Efficiency** = `Active Work Time / Total Lead Time`।',
          '**Scrum বনাম Kanban**: Scrum = নির্দিষ্ট **Sprint time-box**, নির্ধারিত Roles, স্প্রিন্টের মাঝে পরিবর্তন নিরুৎসাহিত, মাপকাঠি Velocity। Kanban = **কোনো বাধ্যতামূলক Sprint/Role নেই**, যেকোনো সময় প্রাইয়োরিটি বদল, মাপকাঠি **Cycle/Lead Time** (IT Support ও DevOps টিমের জন্য সেরা!)।',
          '**XP (Extreme Programming — Kent Beck)**: মূল ইঞ্জিনিয়ারিং অনুশীলন — **(1) TDD (Test-Driven Development)**: `Red → Green → Refactor` (কোড লেখার *আগে* ফেলিং টেস্ট!), **(2) Pair Programming**: `Driver` (টাইপ করে) + `Navigator` (রিভিউ/স্ট্র্যাটেজি, অদলবদল!), **(3) Continuous Integration (CI)**: দিনে বহুবার ছোট কমিট + অটোমেটেড বিল্ড/টেস্ট।',
          '**অন্যান্য XP অনুশীলন**: Collective Code Ownership, Small Releases, Refactoring, Simple Design (**YAGNI** — *You Ain’t Gonna Need It*), Coding Standards, On-site Customer এবং **Sustainable Pace (40-hour week)**!'
        ]
      },
      {
        heading: 'Requirements Engineering, Functional vs NFR & IEEE 830 SRS',
        body: 'সফটওয়্যার ব্যর্থতার সবচেয়ে বড় কারণ হলো ভুল বা অস্পষ্ট রিকোয়ারমেন্ট! তাই **Requirements Engineering** (Elicitation → Analysis → Specification → Validation → Management) হলো ভিত্তিপ্রস্তর।',
        bullets: [
          '**Functional Requirements (FR)**: সিস্টেম **কী কাজ করবে** (*What*) — ইনপুট, প্রসেস ও আউটপুট! যেমন: *"গ্রাহক OTP যাচাই করে দৈনিক সর্বোচ্চ ৫০,০০০ টাকা ফান্ড ট্রান্সফার করতে পারবেন।"*',
          '**Non-Functional Requirements (NFR — Quality Attributes)**: সিস্টেম **কতটা ভালোভাবে** কাজ করবে (*How well*) — **Performance** (`<200 ms p95`), **Scalability**, **Availability** (`99.99%` = বছরে ~52 min ডাউনটাইম!), **Security** (`TLS 1.3, RBAC`), **Usability**, **Maintainability**, **Compliance**। NFR অবশ্যই **পরিমাপযোগ্য (quantifiable)** হতে হবে (*"fast"* নয়!)।',
          '**User Story ও INVEST নীতি**: ফরম্যাট: **`As a <role>, I want <goal>, so that <benefit>`** (+ **Acceptance Criteria** — `Given / When / Then`)। ভালো স্টোরির গুণ (**INVEST**): **I**ndependent, **N**egotiable, **V**aluable, **E**stimable, **S**mall, **T**estable!',
          '**IEEE 830 (আধুনিক ISO/IEC/IEEE 29148) SRS গুণাবলি**: একটি আদর্শ SRS হবে — **Correct, Unambiguous, Complete, Consistent, Ranked for importance/stability, Verifiable, Modifiable, Traceable** (RTM — Requirements Traceability Matrix দিয়ে!)।',
          '**Elicitation কৌশলসমূহ**: Stakeholder Interviews, Questionnaires/Surveys, JAD (Joint Application Development) Workshops, Brainstorming, Observation/Ethnography, Prototyping, ও Legacy Document Analysis।',
          '**MoSCoW Prioritization**: **M**ust Have (অপরিহার্য MVP), **S**hould Have (গুরুত্বপূর্ণ কিন্তু তাৎক্ষণিক বিকল্প আছে), **C**ould Have (ভালো হলে সুন্দর), **W**on’t Have (এই রিলিজে নয় — ভবিষ্যতে!)।'
        ]
      },
      {
        heading: 'Feasibility Study (TELOS), Cost of Change & Verification vs Validation',
        body: 'কোড শুরু করার আগে নিশ্চিত হতে হয় প্রকল্পটি আসলেই বাস্তবায়নযোগ্য (**Feasibility**) এবং প্রতিটি ধাপে সঠিক পণ্য ও সঠিক প্রক্রিয়া যাচাই করা হচ্ছে (**V & V**)।',
        bullets: [
          '**TELOS Feasibility Framework**: **(T) Technical** — বর্তমান প্রযুক্তি ও দক্ষতায় সম্ভব কিনা? **(E) Economic** — Cost-Benefit, **ROI**, **NPV**, **Payback Period**; **(L) Legal** — আইন, লাইসেন্স, ডেটা রেসিডেন্সি ও Bangladesh Bank গাইডলাইন মানছে কিনা? **(O) Operational** — ব্যবহারকারী ও প্রতিষ্ঠান এটি গ্রহণ/ব্যবহার করতে পারবে কিনা? **(S) Schedule** — নির্দিষ্ট ডেডলাইনের মধ্যে শেষ করা যাবে কিনা?',
          '**Verification বনাম Validation (Barry Boehm — সবচেয়ে জনপ্রিয় প্রশ্ন!)**: **Verification** = *"Are we building the product **right**?"* (ডকুমেন্ট/স্ট্যান্ডার্ড/স্পেক অনুযায়ী তৈরি হচ্ছে কিনা — কোড রান **না** করেও হয়: Review, Walkthrough, Inspection, Static Analysis!)। **Validation** = *"Are we building the **right** product?"* (আসলেই গ্রাহকের প্রয়োজন মেটাচ্ছে কিনা — ডাইনামিক টেস্টিং, UAT!)।',
          '**Boehm’s Cost of Defect Escalation**: একটি বাগ Req ধাপে ধরলে খরচ **`1×`**, Design-এ **`~5×`**, Coding-এ **`~10×`**, Unit/System Test-এ **`~20×`**, আর Production-এ রিলিজের পর ধরলে **`~100×`** (বা তার বেশি!) — এজন্যই **Shift-Left Testing** ও SRS রিভিউ এত মূল্যবান!',
          '**RTM (Requirements Traceability Matrix)**: প্রতিটি রিকোয়ারমেন্ট আইডি (`REQ-001`) → Design → Code Module → Test Case (`TC-104`) ম্যাপিং টেবিল — নিশ্চিত করে কোনো রিকোয়ারমেন্ট বাদ পড়েনি (**Forward & Backward Traceability**)।',
          '**Change Control Board (CCB) ও Scope Creep**: অনুমোদনহীনভাবে নতুন ফিচার ঢুকতে থাকলে তাকে **Scope Creep** বলে! নিয়ন্ত্রণ করতে প্রয়োজন Formal Change Request → Impact Analysis → CCB Approval → Baseline Update।',
          '**Functional Point (FP) ও COCOMO (ধারণাগত)**: **COCOMO** (`Effort = a × (KLOC)^b` person-months) কোড লাইন (`KLOC`) দিয়ে প্রচেষ্টা অনুমান করে — তিনটি মোড: *Organic, Semi-detached, Embedded*। আর **Function Points (FP)** প্রোগ্রামিং ভাষা-নিরপেক্ষ (EI, EO, EQ, ILF, EIF)!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 7.1: SDLC Models Selection & Comparison Matrix',
        headers: ['Model', 'Req. Clarity', 'Risk Handling', 'Customer Feedback', 'Change Cost', 'Ideal Project Type'],
        rows: [
          ['Waterfall', 'High (frozen)', 'Poor (late)', 'At start & end only', 'Very High', 'Govt tender, stable regulatory'],
          ['V-Model', 'High (strict)', 'Moderate–High', 'At acceptance phase', 'Very High', 'Medical, avionics, ATM switch'],
          ['Iterative/Incr.', 'Moderate', 'Good', 'After each increment', 'Low–Moderate', 'Web portals, banking modules'],
          ['Prototyping', 'Low (unclear)', 'Good (UI risk)', 'Very High (early)', 'Low (mockup)', 'Novel UI/UX, exploratory apps'],
          ['RAD', 'High (modular)', 'Low–Moderate', 'Continuous (60–90 d)', 'Moderate', 'Fast MIS/CRM business apps'],
          ['Spiral (Boehm)', 'Low–Moderate', 'Best (explicit!)', 'Every loop (4 quads)', 'Moderate', 'High-risk enterprise/defense'],
          ['Scrum (Agile)', 'Evolving', 'High (iterative)', 'Every Sprint Review', 'Low', 'Digital products, fintech MVP'],
          ['Kanban (Agile)', 'Continuous', 'Good (WIP caps)', 'Continuous delivery', 'Lowest', 'IT Ops, DevOps, L2/L3 support']
        ]
      },
      {
        title: 'Table 7.2: Scrum 2020 Elements & Time-Boxes (1-Month Sprint Reference)',
        headers: ['Category', 'Element', 'Max Time-Box / Rule', 'Primary Purpose / Commitment'],
        rows: [
          ['Accountability', 'Product Owner', '1 person (not committee)', 'Maximizes value; owns Product Backlog'],
          ['Accountability', 'Scrum Master', 'Servant leader', 'Removes impediments; teaches Scrum'],
          ['Accountability', 'Developers', 'Self-managing (≤10 total)', 'Builds usable Increment every Sprint'],
          ['Artifact', 'Product Backlog', 'Ordered living list', 'Commitment: Product Goal'],
          ['Artifact', 'Sprint Backlog', 'Plan for current Sprint', 'Commitment: Sprint Goal'],
          ['Artifact', 'Increment', 'Usable & shippable', 'Commitment: Definition of Done (DoD)'],
          ['Event 1', 'Sprint', '≤ 1 month (typ. 2 wks)', 'Container; no gaps between sprints'],
          ['Event 2', 'Sprint Planning', '8 h (4 h for 2-wk sprint)', 'Defines Why, What & How'],
          ['Event 3', 'Daily Scrum', '15 min fixed (every day)', 'Inspect progress & adapt 24h plan'],
          ['Event 4 & 5', 'Review / Retro', '4 h / 3 h (for 1-mo)', 'Review = product; Retro = process']
        ]
      },
      {
        title: 'Table 7.3: Verification vs Validation, Requirements & Key SE Laws',
        headers: ['Concept', 'Core Question / Formula', 'Examples / Attributes', 'High-Yield Exam Distinction'],
        rows: [
          ['Verification', 'Product built RIGHT?', 'Reviews, walkthrough, static analysis', 'Static — NO code execution needed'],
          ['Validation', 'Built the RIGHT product?', 'System test, UAT, beta testing', 'Dynamic — executes actual software'],
          ['Functional Req.', 'WHAT the system does', 'Login, transfer, PDF statement', 'Maps directly to use cases / tests'],
          ['Non-Functional', 'HOW WELL it performs', '99.99% uptime, <200 ms, AES-256', 'Must be measurable (quantified)'],
          ['SRS (IEEE 830)', 'Quality criteria (8)', 'Complete, unambiguous, testable', 'Avoid vague words ("fast", "easy")'],
          ['TELOS Study', '5 Feasibility pillars', 'Tech, Econ, Legal, Oper, Schedule', 'Done BEFORE full dev commitment'],
          ['Scrum vs Kanban', 'Sprints vs Continuous', 'Velocity vs Lead/Cycle Time', 'Kanban enforces explicit WIP Limits'],
          ['XP Engineering', 'Code quality practices', 'TDD (Red-Green-Ref), Pair, CI', 'YAGNI + 40h sustainable pace'],
          ['Brooks’ Law', 'n(n−1)/2 comm channels', 'Adding staff delays late project', 'Overhead grows quadratically O(n^2)!']
        ]
      }
    ],
    formulas: [
      { name: 'Communication Channels (Brooks’ Law)', eq: 'C = [[n(n − 1)|2]]', note: 'n = team members; O(n^2) coordination overhead' },
      { name: 'Scrum Average Velocity', eq: 'V_avg = [[∑ V_i|m]]', note: 'Mean Story Points actually Done over m sprints' },
      { name: 'Release Forecast (Sprints Needed)', eq: 'Sprints = ⌈[[Remaining Backlog (SP)|V_avg]]⌉', note: 'Round UP to whole sprints for delivery date' },
      { name: 'Ideal Burndown Remaining SP (Day d)', eq: 'R(d) = SP_total × (1 − [[d|D]])', note: 'D = total working days in sprint (0 ≤ d ≤ D)' },
      { name: 'Sprint Effective Capacity (hours)', eq: 'Cap = (∑ Person-Days − Leave) × Hrs/Day × FocusFactor', note: 'Typical FocusFactor ≈ 0.70–0.80' },
      { name: 'Little’s Law (Kanban)', eq: 'WIP = Throughput × Lead Time   ⇒   Lead Time = [[WIP|Throughput]]', note: 'Lowering WIP directly slashes delivery time!' },
      { name: 'Flow Efficiency (Kanban)', eq: 'FE = [[Active Touch Time|Total Lead Time]] × 100%', note: 'Measures wait-time waste in value stream' },
      { name: 'Availability (Nines SLA)', eq: 'A = [[MTBF|MTBF + MTTR]]   |   Downtime = (1 − A) × 525,600 min/yr', note: '99.9% ≈ 8.76 h/yr; 99.99% ≈ 52.6 min/yr' },
      { name: 'COCOMO Basic Effort', eq: 'Effort = a × (KLOC)^b   (person-months)', note: 'Organic: a=2.4, b=1.05 (small familiar team)' },
      { name: 'ROI (Economic Feasibility)', eq: 'ROI = [[Total Benefit − Total Cost|Total Cost]] × 100%', note: 'Evaluate alongside NPV & Payback Period' }
    ],
    workedExamples: [
      {
        title: 'Example 7.1: Scrum Velocity, Sprint Capacity, Release Forecast & Ideal Burndown',
        problem: 'A Scrum team has **`6` developers** running **`2-week` sprints (`10` working days)** with `6` productive hours/day (`75%` focus factor). One developer takes **`4` days** of planned leave this sprint. Historical velocities over the last 5 sprints are **`[28, 32, 30, 34, 26]` Story Points (SP)**. Remaining Product Backlog is **`185 SP`**. Calculate: (a) available sprint capacity in hours, (b) average velocity, (c) number of sprints and weeks needed to finish, and (d) **Ideal Burndown** remaining SP on Day `0, 5, 10` for a `30 SP` sprint.',
        diagram: 'fig-se-sdlc-agile',
        steps: `Given: \`6\` devs, \`10\` days/sprint, leave = \`4\` person-days, \`6 hrs/day\`, focus = \`0.75\`.

Step 1 (Part a — Effective Sprint Capacity):
• Net Person-Days = \`(6 × 10) − 4 = 56 person-days\`
• Gross Hours = \`56 × 6 = 336 hrs\`
• Effective Capacity = \`336 × 0.75\` = ==\`252 productive hours\`==\`

Step 2 (Part b — Average Velocity):
V_avg = [[28 + 32 + 30 + 34 + 26|5]] = [[150|5]] = ==\`30 SP / sprint\`==

Step 3 (Part c — Release Forecast for \`185 SP\`):
Sprints = ⌈[[185|30]]⌉ = ⌈6.167⌉ = ==\`7 sprints\`== (\`7 × 2\` = ==\`14 weeks\`==)!
(মনে রাখো: \`6\` স্প্রিন্টে \`180 SP\` হবে, বাকি \`5 SP\`-এর জন্য ৭ম স্প্রিন্ট অবশ্যই ধরতে হবে!)

Step 4 (Part d — Ideal Burndown for \`30 SP\`, \`D = 10\` days):
• Day \`0\`: \`R(0) = 30 × (1 − 0/10)\` = **\`30 SP\`**
• Day \`5\`: \`R(5) = 30 × (1 − 5/10)\` = **\`15 SP\`** (\`−3 SP/day\` ideal slope)
• Day \`10\`: \`R(10) = 30 × (1 − 10/10)\` = **\`0 SP\`**

Answer: (a) \`252 hrs\`, (b) \`30 SP\`, (c) ==\`7 sprints (14 wks)\`==, (d) Day 0/5/10 = \`30 / 15 / 0 SP\`.`,
        shortcut: 'রিলিজ ফোরকাস্টে ভগ্নাংশ (`6.17`) এলে কখনো নিচে নামাবে না — সবসময় **Ceiling (`⌈ ⌉` = `7`)** নাও!'
      },
      {
        title: 'Example 7.2: Kanban Little’s Law, WIP Limit Tuning & Flow Efficiency',
        problem: 'An IT banking support Kanban team currently has an average **`WIP = 12` tickets** in progress and completes **`3` tickets/day** (throughput). Each ticket requires **`4 hours`** of actual hands-on work (assuming `8` working hours/day = `0.5` day active time). Calculate: (a) current **Lead Time**, (b) new Lead Time if the team cuts its **WIP limit to `6`** (keeping throughput `3`/day), and (c) **Flow Efficiency** before and after.',
        steps: `Given: \`WIP₁ = 12\`, \`WIP₂ = 6\`, \`Throughput = 3 tickets/day\`, Active Time = \`0.5 day\`.

Step 1 (Part a — Current Lead Time):
Lead Time_1 = [[WIP_1|Throughput]] = [[12|3]] = ==\`4.0 days\`==

Step 2 (Part b — New Lead Time with \`WIP = 6\`):
Lead Time_2 = [[WIP_2|Throughput]] = [[6|3]] = ==\`2.0 days\`== (\`50%\` দ্রুত ডেলিভারি!)

Step 3 (Part c — Flow Efficiency Comparison):
• Before (\`WIP = 12\`): FE_1 = [[0.5|4.0]] × 100% = ==\`12.5%\`== (\`87.5%\` সময় টিকিট কিউতে পড়ে ছিল!)
• After (\`WIP = 6\`): FE_2 = [[0.5|2.0]] × 100% = ==\`25.0%\`== (Flow Efficiency **দ্বিগুণ**!)\`

Answer: (a) \`4.0 days\`, (b) ==\`2.0 days\`==, (c) Flow Efficiency doubles from \`12.5%\` to ==\`25.0%\`==.`,
        shortcut: '*"Stop starting, start finishing!"* — Little’s Law অনুযায়ী থ্রুপুট স্থির থাকলে `WIP` যত ভাগ কমাবে, `Lead Time` ঠিক তত ভাগ কমে যাবে!'
      },
      {
        title: 'Example 7.3: Boehm’s Cost of Change / Defect Fixing Multiplier & Shift-Left Savings',
        problem: 'A bank software team injects **`100` defects** during requirements & design. Standard cost multipliers are: **Requirements = `1×` (`100 USD`), Design = `5×`, Coding = `10×`, System Test = `20×`, Production = `100×`**. Compare total defect-fixing cost between **(a) Late Discovery** (`10%` Req, `10%` Design, `20%` Code, `40%` Test, `20%` Prod) vs **(b) Shift-Left Verification** (`50%` Req, `30%` Design, `10%` Code, `8%` Test, `2%` Prod).',
        steps: `Given: Unit base cost = \`100\` USD (\`1×\`), Total defects = \`100\`.

Step 1 (Scenario a — Late Discovery):
• Req: \`10 × 100 = 1,000\`
• Design: \`10 × 500 = 5,000\`
• Coding: \`20 × 1,000 = 20,000\`
• System Test: \`40 × 2,000 = 80,000\`
• Production: \`20 × 10,000 = 200,000\`
• **Total Cost (a)** = ==\`306,000\`== (একাই \`20%\` প্রোডাকশন বাগ খেয়েছে **\`65.4%\`** বাজেট!)\`

Step 2 (Scenario b — Shift-Left Reviews / TDD):
• Req: \`50 × 100 = 5,000\`
• Design: \`30 × 500 = 15,000\`
• Coding: \`10 × 1,000 = 10,000\`
• System Test: \`8 × 2,000 = 16,000\`
• Production: \`2 × 10,000 = 20,000\`
• **Total Cost (b)** = ==\`66,000\`==!

Step 3 — Net Savings:
Savings = \`306,000 − 66,000\` = ==\`240,000 (78.4% reduction!)\`==

Answer: Late = \`306,000\`, Shift-Left = ==\`66,000\`== (**\`78.4%\` খরচ সাশ্রয়**).`,
        shortcut: 'এটাই প্রমাণ করে কেন **SRS Inspection, V-Model ও TDD** শুধু “ভালো অভ্যাস” নয় — সরাসরি `~75–80%` মেইনটেন্যান্স বাজেট বাঁচায়!'
      },
      {
        title: 'Example 7.4: Brooks’ Law Communication Channels & Availability Nines (SLA)',
        problem: '(a) A delayed banking project has **`n = 5`** engineers. Management doubles it to **`n = 10`**, then **`n = 12`**. Compute communication channels `C = n(n−1)/2` and percentage overhead growth. (b) Calculate allowed annual downtime (minutes/year) for **`99.9%`**, **`99.95%`**, and **`99.99%`** NFR availability SLAs (`1 yr = 525,600 min`).',
        steps: `Part (a) — Brooks’ Law Communication Channels:
• \`n = 5\`: C_5 = [[5 × 4|2]] = **\`10 channels\`**
• \`n = 10\`: C_10 = [[10 × 9|2]] = **\`45 channels\`** (\`4.5×\` বৃদ্ধি — \`+350%\`!)
• \`n = 12\`: C_12 = [[12 × 11|2]] = **\`66 channels\`** (\`6.6×\` বৃদ্ধি — \`+560%\`!)\`

Part (b) — Annual Downtime for NFR Availability (\`525,600 min/year\`):
• **\`99.9%\` (3 nines)**: \`0.001 × 525,600\` = ==\`525.6 min/yr (8.76 hrs)\`==
• **\`99.95%\`**: \`0.0005 × 525,600\` = ==\`262.8 min/yr (4.38 hrs)\`==
• **\`99.99%\` (4 nines)**: \`0.0001 × 525,600\` = ==\`52.56 min/yr\`==!

Answer: (a) \`10 → 45 → 66 channels\`, (b) \`525.6 min\`, \`262.8 min\`, ==\`52.56 min/yr\`==.`,
        shortcut: 'মনে রাখার শর্টকাট: **`99.9%` ≈ ৮.৭৬ ঘণ্টা/বছর**, প্রতি ১টি অতিরিক্ত `9` যোগ হলে ডাউনটাইম **১০ ভাগ কমে** (`99.99% ≈ 52.6 min`, `99.999% ≈ 5.26 min`)!'
      },
      {
        title: 'Example 7.5: Classifying FR vs NFR & Writing INVEST User Stories with Acceptance Criteria',
        problem: 'A national digital payment app lists four draft requirements: (1) *"System must be super fast"*, (2) *"Allow user to transfer money via QR scan"*, (3) *"App must keep running 24/7 even if one server crashes"*, (4) *"Send SMS receipt after every transfer"*. Classify each as **FR** or **NFR**, rewrite vague NFRs into **IEEE 830 verifiable** form, and write one **INVEST User Story** for item (2).',
        steps: `Step 1 — Classification (FR vs NFR):
• (1) *"Super fast"* → **NFR (Performance)** — বর্তমানে **অস্পষ্ট ও unverifiable (ত্রুটিপূর্ণ!)**।
• (2) *"Transfer money via QR scan"* → **FR** (কোর ফিচার)।
• (3) *"Run 24/7 if one server crashes"* → **NFR (Availability / Fault Tolerance)**।
• (4) *"Send SMS receipt after transfer"* → **FR** (বাইরের গেটওয়ে ইন্টিগ্রেশন)।\`

Step 2 — Verifiable IEEE 830 NFR Rewrites:
• (1) Fixed: *"Under \`1,000\` concurrent users, **\`95%\` (p95) of QR transfer API calls shall complete within \`≤ 1.5 s\`**."*
• (3) Fixed: *"The service shall achieve **\`≥ 99.95%\` monthly availability** (\`≤ 21.6 min/month\` downtime) with automatic failover within **\`≤ 30 s\`**."*

Step 3 — INVEST User Story for Item (2):
• **Story**: *"As a **registered wallet user**, I want **to scan a merchant QR code and confirm payment with my PIN**, so that **I can pay instantly without typing account numbers**."*
• **Acceptance Criteria (Given / When / Then)**:
  - **Given** sufficient balance and a valid merchant QR, **When** I enter the correct PIN, **Then** the transfer completes within \`1.5 s\`, debits my account, and triggers an SMS receipt.`,
        shortcut: 'ভালো NFR চেনার একমাত্র সূত্র: এতে **সংখ্যা + একক + শর্ত** (`≤ 1.5 s`, `99.95%`, `1000 users`) থাকতেই হবে — *fast, user-friendly, secure* শব্দগুলো IEEE 830-এ নিষিদ্ধ!'
      }
    ],
    setterTraps: [
      'Scrum Master = Project Manager ভুল ধারণা: অনেকেই ভাবে Scrum Master কাজ ভাগ করে দেন বা ডেডলাইন চাপিয়ে দেন — ভুল! SM একজন **Servant Leader**; কাজ কে কীভাবে করবে তা ঠিক করে **Developers** এবং ভ্যালু প্রাইয়োরিটি ঠিক করে **Product Owner**!',
      'Daily Scrum = Status Meeting ফাঁদ: Daily Scrum ম্যানেজারকে রিপোর্ট দেওয়ার মিটিং নয়! এটি **Developers-এর নিজস্ব ১৫ মিনিটের** স্প্রিন্ট গোল পরিকল্পনা ও সমন্বয় মিটিং।',
      'Review বনাম Retro ফাঁদ: **Sprint Review** দেখে **প্রোডাক্ট / Increment** (স্টেকহোল্ডারদের ফিডব্যাক!), আর **Sprint Retrospective** দেখে **প্রসেস, টিম ও টুল** (অভ্যন্তরীণ উন্নতি!)।',
      'Verification বনাম Validation উল্টানো ফাঁদ: `Verification = built the product RIGHT` (static/specs/review); `Validation = built the RIGHT product` (dynamic/user/UAT)! মনে রাখো: `V-A-lidation` ⇒ **A**ctual user acceptance!',
      'Agile = Zero Documentation মিথ: Agile কখনো ডকুমেন্টেশন নিষিদ্ধ করে না; কেবল অকার্যকর বিশাল অগ্রিম ডকুমেন্টের চেয়ে **Working Software** ও *just-enough* লিভিং ডকুমেন্টকে প্রাধান্য দেয়।',
      'Waterfall বনাম Spiral ঝুঁকি ফাঁদ: সবচেয়ে বেশি **explicit Risk Analysis** করে **Spiral Model** (Boehm), Waterfall নয়! আর V-Model-এর মূল শক্তি হলো প্রতিটি ডিজাইন ধাপের বিপরীতে সমান্তরাল টেস্ট প্ল্যানিং।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Software Engineering লিখিত সমস্যায় ৫-ধাপের নিরাপদ কৌশল:\n১) SDLC নির্বাচন প্রশ্নে ৪টি মাত্রা স্কোর করো: Requirements Clarity, Risk/Novelty, Regulatory Strictness, এবং Time-to-Market — তারপর উপযুক্ত মডেল (বা Hybrid Water-Scrum-Fall) বেছে যুক্তি দাও।\n২) Scrum সমস্যায় ৩টি Accountabilities, ৩টি Artifacts + Commitments (`Product Goal / Sprint Goal / DoD`), ও ৫টি Events-এর Time-Box স্পষ্ট আলাদা করো।\n৩) Velocity / Burndown / Little’s Law অঙ্কে সর্বদা সূত্র লিখে Ceiling (`⌈ ⌉`) ও একক (`days`, `hrs`, `SP`) যাচাই করো।\n৪) Requirements প্রশ্নে FR ও NFR আলাদা করে প্রতিটি NFR-এ পরিমাপযোগ্য মেট্রিক (`p95, %, s`) বসাও ও `INVEST` User Story + `Given/When/Then` দাও।\n৫) কোয়ালিটি ও ঝুঁকি প্রশ্নে `V&V` পার্থক্য, Boehm’s `1× → 100×` কস্ট কার্ভ এবং Shift-Left (`TDD/CI/Reviews`) যুক্ত করো।',
    mcqs: [
      {
        q: 'Which SDLC model explicitly centers every iteration around Risk Analysis (Barry Boehm, 1986)?',
        options: ['Waterfall Model', 'V-Model', 'Spiral Model', 'RAD Model'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==Spiral Model==** (Barry Boehm)-এর ৪টি কোয়াড্র্যান্টের মধ্যে ২য় ও প্রধান স্তম্ভই হলো **Risk Analysis** — উচ্চ ঝুঁকিপূর্ণ বড় প্রকল্পের জন্য সেরা!'
      },
      {
        q: 'In the V-Model, which testing phase corresponds directly to the Requirements Analysis phase?',
        options: ['Unit Testing', 'Integration Testing', 'System Testing', 'Acceptance Testing'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'V-Model-এ `Requirements ↔ Acceptance Testing`, `System Design ↔ System Test`, `Arch Design ↔ Integration Test`, `Module Design ↔ Unit Test` ⇒ ==Acceptance Testing==!'
      },
      {
        q: 'Which is a core value of the Agile Manifesto?',
        options: ['Comprehensive documentation over working software', 'Contract negotiation over customer collaboration', 'Working software over comprehensive documentation', 'Following a plan over responding to change'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Agile Manifesto-এর মূল ৪টি মানের একটি হলো: **==Working software over comprehensive documentation==**!'
      },
      {
        q: 'In traditional Waterfall vs Agile, which constraint is typically FIXED in Agile sprints?',
        options: ['Scope only', 'Time and Cost (Time-box)', 'Nothing is fixed', 'Customer requirements'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'Agile-এ **==Time and Cost==** (Sprint time-box ও টিম) স্থির রেখে **Scope** অগ্রাধিকার অনুযায়ী অ্যাডজাস্ট করা হয় (Waterfall-এ উল্টো: Scope fixed!)।'
      },
      {
        q: 'In the 2020 Scrum Guide, who is accountable for maximizing the value of the product and ordering the Product Backlog?',
        options: ['Scrum Master', 'Product Owner', 'Tech Lead', 'Project Sponsor'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==Product Owner==** (একজন ব্যক্তি, কমিটি নয়!) প্রোডাক্টের ভ্যালু ও Product Backlog-এর ক্রম নির্ধারণের জন্য দায়বদ্ধ।'
      },
      {
        q: 'What is the maximum fixed duration (time-box) of a Daily Scrum event?',
        options: ['5 minutes', '15 minutes', '30 minutes', '60 minutes'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Daily Scrum সর্বদা ঠিক **==15 minutes==**-এর time-boxed ইভেন্ট — স্প্রিন্টের দৈর্ঘ্য ১ সপ্তাহ হোক বা ৪ সপ্তাহ!'
      },
      {
        q: 'Which Scrum event focuses specifically on inspecting how the team works (people, processes, tools) to plan improvements?',
        options: ['Sprint Planning', 'Daily Scrum', 'Sprint Review', 'Sprint Retrospective'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Sprint Review দেখে **প্রোডাক্ট**, আর **==Sprint Retrospective==** দেখে **প্রসেস, যোগাযোগ ও টিমওয়ার্ক** উন্নত করার উপায়!'
      },
      {
        q: 'According to the 2020 Scrum Guide, what is the formal “Commitment” associated with the Increment artifact?',
        options: ['Product Goal', 'Sprint Goal', 'Definition of Done (DoD)', 'Velocity Chart'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '৩টি Artifact ও Commitment: `Product Backlog → Product Goal`, `Sprint Backlog → Sprint Goal`, **`Increment → ==Definition of Done (DoD)==`**!'
      },
      {
        q: 'A Scrum team’s average velocity is 25 SP per 2-week sprint. How many sprints are needed to finish 110 SP of remaining backlog?',
        options: ['4 sprints', '4.4 sprints', '5 sprints', '6 sprints'],
        ans: 2,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '`⌈110 / 25⌉ = ⌈4.4⌉` = ==5 sprints== (বাকি `10 SP`-এর জন্য ৫ম স্প্রিন্ট বাধ্যতামূলক!)।'
      },
      {
        q: 'Which chart clearly visualizes both completed work AND changes in total project scope over time?',
        options: ['Burndown chart', 'Burnup chart', 'Gantt chart', 'Histogram'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**==Burnup chart==**-এ সম্পন্ন কাজের লাইন এবং মোট স্কোপের লাইন আলাদা থাকে — ফলে মিড-প্রজেক্ট স্কোপ বৃদ্ধি সাথে সাথে ধরা পড়ে!'
      },
      {
        q: 'In Kanban, a team maintains WIP = 10 items with a throughput of 2 items/day. By Little’s Law, what is the average Lead Time?',
        options: ['0.2 days', '5 days', '8 days', '20 days'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Little’s Law: `Lead Time = WIP / Throughput = 10 / 2` = ==5 days==!'
      },
      {
        q: 'What is the signature core practice of Kanban used to prevent multitasking and expose bottlenecks?',
        options: ['Fixed 2-week sprints', 'Explicit WIP (Work In Progress) Limits', 'Story Point Planning Poker', 'Strict V-Model testing'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Kanban-এর প্রাণ হলো **==Explicit WIP Limits==** — একই সাথে অতিরিক্ত কাজ শুরু করা ঠেকিয়ে ফ্লো দ্রুত করে।'
      },
      {
        q: 'In Extreme Programming (XP), what is the exact repeating cycle of Test-Driven Development (TDD)?',
        options: ['Code → Test → Deploy', 'Red (failing test) → Green (pass) → Refactor', 'Design → Review → Release', 'Build → Ship → Patch'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'TDD-তে আগে ফেলিং টেস্ট লেখা হয়: **==Red → Green → Refactor==**!'
      },
      {
        q: 'In XP Pair Programming, what are the two roles?',
        options: ['Manager and Coder', 'Driver and Navigator', 'Tester and Architect', 'Owner and Master'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Pair Programming-এ **==Driver==** কোড টাইপ করে এবং **==Navigator==** রিয়েল-টাইমে লজিক রিভিউ ও পরবর্তী ধাপ চিন্তা করে!'
      },
      {
        q: 'Which of the following is a Non-Functional Requirement (NFR)?',
        options: ['User can download monthly statement PDF', 'Admin can freeze a stolen ATM card', 'System shall respond within 200 ms for 95% of requests', 'Customer receives OTP via email'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'কোয়ালিটি/পারফরম্যান্স শর্ত যেমন **==response time ≤ 200 ms (p95)==** হলো NFR; বাকি ৩টি সিস্টেমের কাজ (Functional Requirement)!'
      },
      {
        q: 'Which letter stands for “L” in the TELOS Feasibility Study framework?',
        options: ['Logical', 'Legal', 'Local', 'Licensing'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: 'TELOS = **T**echnical, **E**conomic, **==L==egal**, **O**perational, **S**chedule!'
      },
      {
        q: 'According to Barry Boehm, the famous question for VALIDATION (as opposed to Verification) is:',
        options: ['Are we building the product right?', 'Are we building the right product?', 'Is the code formatted properly?', 'Does the project finish on budget?'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`Verification` = "product right?" (স্পেক অনুযায়ী); **`Validation`** = ==Are we building the right product?== (গ্রাহকের আসল চাহিদা মেটাচ্ছে কিনা!)।'
      },
      {
        q: 'Using Brooks’ Law, how many distinct pairwise communication channels exist in a team of 8 developers?',
        options: ['16', '24', '28', '56'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`C = n(n − 1) / 2 = (8 × 7) / 2` = ==28 channels==!'
      },
      {
        q: 'What does “99.99% availability” (four nines) allow in maximum unplanned downtime per year?',
        options: ['~8.76 hours', '~52.6 minutes', '~5.26 minutes', '~31.5 seconds'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`0.0001 × 525,600 min/year` = ==52.56 minutes (~52.6 minutes)==!'
      },
      {
        q: 'What does “Scope Creep” refer to in software project management?',
        options: ['Carefully deleting old features', 'Uncontrolled expansion of project requirements without adjusting time, cost, or resources', 'Automated scaling of cloud servers', 'Shortening the sprint duration'],
        ans: 1,
        tag: 'BIBM',
        examTag: 'BIBM',
        exp: '**==Scope Creep==** হলো CCB/Product Owner-এর আনুষ্ঠানিক অনুমোদন ছাড়াই নতুন ফিচার যোগ হতে থাকা — যা সময় ও বাজেট ধ্বংস করে!'
      }
    ],
    written: [
      {
        q: 'Compare Waterfall, V-Model, Spiral, Agile Scrum, and Kanban across Requirements Clarity, Risk Management, Delivery Cadence, and Ideal Use Cases. Recommend an SDLC approach for: (a) a Central Bank Core Settlement Switch (RTGS/NPSB), (b) a Startup Digital Wallet MVP, and (c) a 24/7 Bank IT Helpdesk & DevOps Support team.',
        marks: 10,
        diagram: 'fig-se-sdlc-agile',
        framework: '১) ৫টি মডেলের ৪ মাত্রায় তুলনা → ২) RTGS (V-Model / Hybrid), Wallet MVP (Scrum), Support Ops (Kanban) → ৩) প্রতিটি নির্বাচনের সুনির্দিষ্ট যুক্তি',
        modelAnswer: `Step 1 (5-Model Comparison):
• **Waterfall**: স্থির req, দুর্বল risk handling, ডেলিভারি একদম শেষে — সরল ও স্ট্যাটিক সরকারি টেন্ডার।
• **V-Model**: স্থির req, প্রতিটি ধাপে জোড় টেস্ট প্ল্যান (Acceptance ↔ Req) — safety/mission-critical।
• **Spiral**: অস্পষ্ট/ঝুঁকিপূর্ণ req, প্রতি লুপে **Risk Analysis** — বড় এন্টারপ্রাইজ R&D।
• **Scrum**: পরিবর্তনশীল req, \`1–4 wk\` Sprint ইনক্রিমেন্ট, PO/SM/Devs — প্রোডাক্ট ডেভেলপমেন্ট।
• **Kanban**: নিরবচ্ছিন্ন প্রবাহ, **WIP Limits**, Lead Time — সাপোর্ট ও অপারেশনস।\`

Step 2 (Domain-Specific Recommendations):
• **(a) Central Bank Core Settlement Switch → ==V-Model (বা Spiral+V)==**: জিরো-টলারেন্স আর্থিক নির্ভুলতা, কঠোর কমপ্লায়েন্স ও প্রতিটি স্পেসিফিকেশনের বিপরীতে সম্পূর্ণ ট্রেসএবল অ্যাক্সেপ্ট্যান্স/সিস্টেম টেস্ট অপরিহার্য।
• **(b) Startup Digital Wallet MVP → ==Agile Scrum==**: বাজারের চাহিদা দ্রুত বদলায়; ২ সপ্তাহের স্প্রিন্টে দ্রুত MVP লঞ্চ, স্টেকহোল্ডার ফিডব্যাক ও ভ্যালু-ভিত্তিক প্রাইয়োরিটি দরকার।
• **(c) 24/7 Bank IT Helpdesk & DevOps → ==Kanban==**: আনপ্ল্যান্ড টিকিট যেকোনো সময় আসে (স্প্রিন্টে ফিক্স করা অবাস্তব); **WIP Limits** দিয়ে bottleneck চিহ্নিত ও Lead Time কমানোই এখানে মূল লক্ষ্য!`
      },
      {
        q: 'Explain the complete Scrum Framework (3 Pillars, 3 Accountabilities, 3 Artifacts with Commitments, and 5 Events). A team of 5 developers runs 2-week sprints with past velocities [22, 26, 24, 28]. They have 140 SP remaining. Compute their forecast sprints/weeks and plot (describe) the ideal vs typical burndown behavior if a mid-sprint scope increase happens.',
        marks: 10,
        framework: '১) ৩ স্তম্ভ, ৩ রোল, ৩ আর্টিফ্যাক্ট+কমিটমেন্ট, ৫ ইভেন্ট → ২) গড় ভেলোসিটি ও রিলিজ ফোরকাস্ট → ৩) Burndown বনাম Burnup (স্কোপ বৃদ্ধির প্রভাব)',
        modelAnswer: `Step 1 (Scrum Core — 2020 Guide):
• **3 Pillars**: Transparency, Inspection, Adaptation.
• **3 Accountabilities**: **PO** (value, backlog order), **SM** (servant leader, removes blockers), **Developers** (self-managing builders).
• **3 Artifacts → Commitments**: Product Backlog → **Product Goal**; Sprint Backlog → **Sprint Goal**; Increment → **Definition of Done (DoD)**.
• **5 Events (2-wk sprint caps)**: Sprint (\`2 wks\`), Sprint Planning (\`4 h\`), Daily Scrum (\`15 min\`), Sprint Review (\`2 h\`), Sprint Retrospective (\`1.5 h\`).\`

Step 2 (Velocity & Release Forecast):
• V_avg = [[22 + 26 + 24 + 28|4]] = [[100|4]] = ==\`25 SP / sprint\`==.
• Sprints for \`140 SP\` = ⌈[[140|25]]⌉ = ⌈5.6⌉ = ==\`6 sprints (12 weeks)\`==!

Step 3 (Ideal vs Scope-Increase Burndown):
• **Ideal Burndown**: Day \`0\`-এ \`25 SP\` থেকে প্রতিদিন \`−2.5 SP\` সরলরেখায় নেমে Day \`10\`-এ \`0\`!
• **Mid-Sprint Scope Increase**: Burndown লাইন হঠাৎ **উপরে লাফ দেয়** — ফলে টিম কাজ করলেও প্রগ্রেস খারাপ দেখাতে পারে! এজন্যই **Burnup Chart** ভালো, কারণ তাতে \`Completed\` লাইন ও \`Total Scope\` লাইন আলাদা থাকে।`
      },
      {
        q: 'Distinguish between Functional and Non-Functional Requirements, Verification and Validation, and the IEEE 830 SRS quality attributes. Given a new Online Exam Portal for Bangladesh Bank recruitment, write 3 clear Functional Requirements, 3 measurable Non-Functional Requirements, and explain how TELOS Feasibility applies before starting development.',
        marks: 10,
        framework: '১) FR vs NFR ও V&V পার্থক্য → ২) BB Exam Portal-এর ৩টি FR + ৩টি মাপযোগ্য NFR → ৩) TELOS Feasibility ৫টি দিক',
        modelAnswer: `Step 1 (Core Distinctions):
• **FR vs NFR**: FR = সিস্টেম *কী করবে* (features/behaviors); NFR = *কতটা ভালোভাবে* করবে (performance, availability, security, usability — অবশ্যই পরিমাপযোগ্য!)।
• **Verification vs Validation**: Verification = *"product built right?"* (static review/inspection); Validation = *"right product built?"* (dynamic testing/UAT)।
• **IEEE 830 SRS Attributes**: Correct, Unambiguous, Complete, Consistent, Verifiable, Modifiable, Traceable, Ranked।\`

Step 2 (Bangladesh Bank Online Exam Portal Requirements):
• **3 Functional Requirements (FR)**:
  1. প্রার্থী NID ও অ্যাডমিট রোল যাচাই করে নির্দিষ্ট সময়সীমার মধ্যে MCQ পরীক্ষা শুরু ও জমা দিতে পারবেন।
  2. টাইমার শূন্য (\`00:00\`) হলে সিস্টেম স্বয়ংক্রিয়ভাবে উত্তরপত্র লক ও সাবমিট করবে।
  3. প্রতিটি প্রার্থীর জন্য প্রশ্ন ও অপশন র‍্যান্ডমাইজ (shuffle) করে প্রদর্শন করবে।
• **3 Quantifiable NFRs**:
  1. **Performance**: \`20,000\` সমসাময়িক পরীক্ষার্থীর চাপে \`p95\` API রেসপন্স **\`≤ 500 ms\`**।
  2. **Availability**: পরীক্ষার ৪ ঘণ্টা উইন্ডোতে **\`≥ 99.99%\`** আপটাইম ও জিরো ডেটা লস (\`RPO = 0\`)।
  3. **Security**: সব ট্রাফিক **\`TLS 1.3\`** এনক্রিপ্টেড এবং উত্তরপত্র **\`AES-256\`**-এ সংরক্ষিত (Full Audit Log সহ)।

Step 3 (TELOS Feasibility):
• **T**echnical (ক্লাউড অটো-স্কেলিং ও প্রক্টরিং সক্ষমতা), **E**conomic (ROI ও টেন্ডার বাজেট), **L**egal (ডেটা প্রাইভেসি ও সরকারি ক্রয় আইন), **O**perational (প্রার্থী ও অ্যাডমিন প্রশিক্ষণ), **S**chedule (পরীক্ষার তারিখের আগে লোড-টেস্টসহ রেডি!)।`
      },
      {
        q: 'Compare Scrum vs Kanban in detail, and explain how Extreme Programming (XP) engineering practices (TDD, Pair Programming, CI, YAGNI) complement Scrum. Given a support team with WIP = 15 tickets and throughput = 5 tickets/day (active work = 4 hrs on an 8-hr day), use Little’s Law to show the impact of capping WIP at 5.',
        marks: 10,
        framework: '১) Scrum বনাম Kanban তুলনা → ২) ৪টি XP প্র্যাকটিস কীভাবে Scrum-এর DoD শক্তিশালী করে → ৩) Little’s Law ও Flow Efficiency গণনা',
        modelAnswer: `Step 1 (Scrum vs Kanban):
• **Cadence**: Scrum = Fixed \`1–4 wk\` Sprints; Kanban = Continuous flow (no mandatory sprints).
• **Roles**: Scrum = PO, SM, Developers; Kanban = No prescribed roles.
• **Change Policy**: Scrum discourages mid-sprint changes; Kanban allows anytime reprioritization.
• **Core Metric**: Scrum = **Velocity (SP)**; Kanban = **Lead/Cycle Time & WIP**.\`

Step 2 (How XP Complements Scrum):
Scrum বলে *কীভাবে ম্যানেজ করব*, আর **XP** বলে *কীভাবে উন্নত কোড লিখব*!
• **TDD (\`Red→Green→Refactor\`)**: বাগ ও রিগ্রেশন কমিয়ে \`Shift-Left\` মান নিশ্চিত করে।
• **Pair Programming (\`Driver + Navigator\`)**: রিয়েল-টাইম কোড রিভিউ ও নলেজ শেয়ারিং (bus factor বাড়ায়)।
• **Continuous Integration (CI)**: দিনে বহুবার অটোমেটেড বিল্ড/টেস্ট চালিয়ে “integration hell” দূর করে।
• **YAGNI & Refactoring**: অপ্রয়োজনীয় জটিলতা কমিয়ে Technical Debt নিয়ন্ত্রণে রাখে।

Step 3 (Little’s Law — \`WIP 15 → 5\`, \`Throughput = 5/day\`, Active = \`0.5 day\`):
• **Before (\`WIP = 15\`)**: Lead Time = [[15|5]] = **\`3.0 days\`** | Flow Efficiency = [[0.5|3.0]] × 100% = **\`16.7%\`**।
• **After (\`WIP = 5\`)**: Lead Time = [[5|5]] = ==\`1.0 day\`== (\`3×\` দ্রুত!) | Flow Efficiency = [[0.5|1.0]] × 100% = ==\`50.0%\`== (\`3×\` উন্নতি!)।

Conclusion: Scrum প্রসেস + XP টেকনিক্যাল এক্সেলেন্স = উচ্চ মানের ডেলিভারি; আর Kanban **WIP cap** অপারেশনাল লিড-টাইম নাটকীয়ভাবে কমায়!`
      }
    ]
  }
];

module.exports = CHAPTERS_5_TO_7;
