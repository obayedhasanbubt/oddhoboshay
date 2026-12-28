// Computer Networks, Subnetting, Cloud & Cyber Security — Part 2 (Chapters 5–7 | BB Assistant Programmer, Combined Bank Officer IT, BTCL, BCC, BUET CSE Govt IT)
// Reference: Kurose & Ross (Computer Networking: A Top-Down Approach), Forouzan (Data Communications & Networking), Tanenbaum (Computer Networks), Stallings (Cryptography and Network Security)

const CHAPTERS_5_TO_7 = [
  // =========================================================================
  // CHAPTER 5: Transport Layer — Multiplexing, UDP, TCP, Reliability & Congestion Control
  // =========================================================================
  {
    id: 'it-net-ch5-transport-tcp-udp',
    title: 'Chapter 5: Transport Layer — Multiplexing, UDP, TCP, Reliability & Congestion Control',
    textbook: 'Kurose & Ross (Ch. 3) • Forouzan (Ch. 23–24) • Tanenbaum (Ch. 6) • BB AP / Bank IT / BTCL / BCC / BUET CSE',
    basicsBn: 'Network Layer (`IP`) কেবল একটি হোস্ট থেকে আরেকটি হোস্ট পর্যন্ত (**Host-to-Host**) বেস্ট-এফোর্ট প্যাকেট পৌঁছে দেয় — কিন্তু একটি কম্পিউটারে একই সাথে ব্রাউজার, মেইল ক্লায়েন্ট ও ব্যাংকিং অ্যাপ চলে। এই প্রসেসগুলোকে আলাদা করে **Process-to-Process Logical Communication** দেয় **Transport Layer**! এখানে দুটি প্রধান প্রোটোকল আছে: দ্রুত ও হালকা, কানেকশনলেস **UDP** (`8 B` হেডার — DNS, VoIP, HTTP/3-এর ভিত্তি) এবং নির্ভরযোগ্য, কানেকশন-ওরিয়েন্টেড **TCP** (`20–60 B` হেডার, 3-Way Handshake, Cumulative ACK, 3 Dup ACK Fast Retransmit, Flow Control `rwnd` এবং Congestion Control `cwnd`)। BB Assistant Programmer, Combined Bank IT, BTCL, BCC ও BUET CSE পরীক্ষায় TCP Seq/Ack হিসাব, Jacobson–Karels RTT/RTO, Tahoe বনাম Reno Sawtooth এবং BDP/Throughput প্রায় প্রতি বছর আসে।',
    sections: [
      {
        heading: 'Multiplexing, Demultiplexing, Sockets & Well-Known Ports',
        body: 'ট্রান্সপোর্ট লেয়ারের প্রথম ও প্রধান কাজ হলো একাধিক অ্যাপ্লিকেশন প্রসেসের ডেটা একত্রে নেটওয়ার্ক লেয়ারে পাঠানো (**Multiplexing**) এবং রিসিভিং প্রান্তে সেগুলোকে সঠিক সকেটে পৌঁছে দেওয়া (**Demultiplexing**)।',
        bullets: [
          '**Socket & Port Number (`16-bit`)**: প্রতিটি পোর্ট নম্বর **16 বিট**, তাই রেঞ্জ `0–65535`। `Socket = (IP Address, Port Number)` একটি ইউনিক এন্ডপয়েন্ট চিহ্নিত করে।',
          '**IANA Port Ranges**: (১) **Well-Known Ports**: `0–1023` (HTTP `80`, HTTPS `443`, SSH `22`, DNS `53`, SMTP `25`); (২) **Registered Ports**: `1024–49151` (MySQL `3306`, PostgreSQL `5432`, RDP `3389`); (৩) **Dynamic / Ephemeral Ports**: `49152–65535` (ক্লায়েন্টের অস্থায়ী সোর্স পোর্ট)।',
          '**UDP Demultiplexing (2-Tuple)**: একটি UDP সকেট শুধুমাত্র **`(Dest IP, Dest Port)`** এই ২-টুপল দিয়ে শনাক্ত হয়! ফলে ভিন্ন সোর্স IP বা সোর্স পোর্ট থেকে আসা দুটি UDP ডেটাগ্রাম একই ডেস্টিনেশন পোর্টে থাকলে একই সকেটে যায়।',
          '**TCP Demultiplexing (4-Tuple)**: একটি TCP সকেট অবশ্যই **`(Src IP, Src Port, Dest IP, Dest Port)`** এই **4-টুপল** দিয়ে শনাক্ত হয়! তাই একই ওয়েব সার্ভারের `Port 443`-এ হাজারো ক্লায়েন্টের জন্য আলাদা আলাদা কানেকশন সকেট খোলা থাকে।',
          '**Ephemeral Reuse ও Connection Concurrency**: একই ক্লায়েন্ট থেকে একই সার্ভারের `443` পোর্টে একাধিক ট্যাব খুললে ব্রাউজার ভিন্ন **সোর্স পোর্ট** নেয় (ফলে 4-টুপল ভিন্ন হয়)। এক পোর্টে সার্ভার সর্বোচ্চ তাত্ত্বিক `~65,535` কানেকশন নয়, বরং প্রতি ক্লায়েন্ট-IP জুটিতে অগণিত 4-টুপল হ্যান্ডেল করতে পারে!',
          '**Transport Layer vs Network Layer**: Network Layer = `Host-to-Host` (IP দিয়ে রাউটিং); Transport Layer = `Process-to-Process` (Port নম্বর দিয়ে সকেট ডেলিভারি)।'
        ]
      },
      {
        heading: 'UDP (User Datagram Protocol): 8-Byte Header, Checksum & Use Cases',
        body: '**UDP** (RFC 768) হলো একটি ন্যূনতম, **Connectionless**, Unreliable ট্রান্সপোর্ট প্রোটোকল — কোনো হ্যান্ডশেক নেই, কোনো অর্ডারিং গ্যারান্টি নেই, কোনো রিট্রান্সমিশন বা কনজেশন কন্ট্রোল নেই!',
        bullets: [
          '**8-Byte Fixed Header (`4 × 16-bit`)**: UDP হেডারে ঠিক ৪টি ফিল্ড থাকে — **(1) Source Port (`16 b`)**, **(2) Destination Port (`16 b`)**, **(3) Length (`16 b`, হেডার + ডেটা)**, **(4) Checksum (`16 b`)**। (সর্বোচ্চ IPv4-এর ওপর UDP পেলোড = `65535 − 20 − 8 = 65507 B`)।',
          '**UDP Checksum ও Pseudo-Header**: ত্রুটি ধরার জন্য **16-bit 1’s Complement Sum** ব্যবহার করে। কেবল UDP হেডার ও ডেটাই নয়, বরং **12-byte Pseudo-Header** (`Src IP 4B + Dst IP 4B + Zero 1B + Proto=17 1B + UDP Len 2B`) জুড়ে হিসাব করা হয় — তবে IPv4-এ এটি **ঐচ্ছিক** (0 হলে নিষ্ক্রিয়), আর **IPv6-এ বাধ্যতামূলক!**',
          '**End-Around Carry**: ১৬-বিট যোগফলে কোনো ক্যারি বের হলে তা LSB-তে আবার যোগ করতে হয় (**End-Around Carry**), তারপর সম্পূর্ণ ফলাফলের বিট উল্টে (1’s complement) চেকসাম বসানো হয়। রিসিভার সবকটি ১৬-বিট শব্দ ও চেকসাম যোগ করে **`0xFFFF` (`1111...1111`)** পেলে ত্রুটিমুক্ত!',
          '**কোনো Head-of-Line (HoL) Blocking নেই**: একটি ডেটাগ্রাম হারিয়ে গেলেও পরবর্তী ডেটাগ্রামগুলো সাথে সাথে অ্যাপ্লিকেশনে পৌঁছে যায় — রিয়েল-টাইম অডিও/ভিডিওতে পুরোনো ফ্রেমের জন্য অপেক্ষা করা অর্থহীন।',
          '**মেসেজ বাউন্ডারি সংরক্ষণ (Message-Oriented)**: TCP-এর মতো Byte-Stream নয়; অ্যাপ্লিকেশন `100 B` পাঠালে রিসিভার একবারেই ঠিক `100 B`-এর একক ডেটাগ্রাম হিসেবে পায়।',
          '**প্রধান ব্যবহার**: **DNS** (`53`), **DHCP** (`67/68`), **TFTP** (`69`), **SNMP** (`161/162`), **NTP** (`123`), **RTP/VoIP**, অনলাইন গেমিং এবং আধুনিক **HTTP/3 (QUIC over UDP 443)**।'
        ]
      },
      {
        heading: 'TCP Segment Header (20–60 Bytes), Sequence/ACK Numbers & Control Flags',
        body: '**TCP** (RFC 9293 / পুরোনো 793) হলো একটি **Connection-Oriented, Full-Duplex, Byte-Stream, Reliable** প্রোটোকল। এর হেডার ন্যূনতম **20 বাইট** এবং Options-সহ সর্বোচ্চ **60 বাইট** হতে পারে।',
        bullets: [
          '**Fixed 20 B Fields**: Source Port (`16 b`), Dest Port (`16 b`), **Sequence Number (`32 b`)**, **Acknowledgment Number (`32 b`)**, Data Offset/HLEN (`4 b`, **4-byte word** এককে! মান `5–15` ⇒ হেডার `20–60 B`), Reserved, Flags (`6/9 b`), Receive Window `rwnd` (`16 b`), Checksum (`16 b`), Urgent Pointer (`16 b`)।',
          '**Byte-Stream Numbering (`Seq` & `Ack`)**: TCP প্যাকেট গোনে না, **প্রতিটি বাইট** গোনে! একটি সেগমেন্টের `Seq` হলো ওই সেগমেন্টের **প্রথম ডেটা বাইটের নম্বর**। আর `Ack` হলো রিসিভারের **পরবর্তী প্রত্যাশিত বাইটের নম্বর** (Cumulative ACK)।',
          '**মৌলিক ৬টি Control Flags (`URG, ACK, PSH, RST, SYN, FIN`)**: `SYN` (কানেকশন শুরু ও ISN সিঙ্ক), `ACK` (Ack ফিল্ড বৈধ), `FIN` (সুশৃঙ্খল সমাপ্তি), `RST` (জোরপূর্বক রিসেট), `PSH` (বাফার না করে তাৎক্ষণিক অ্যাপ্লিকেশনে পুশ), `URG` (Urgent Pointer বৈধ)। (আধুনিক: `ECE, CWR, NS` কনজেশন নোটিফিকেশনের জন্য!)।',
          '**Wrap-Around ও PAWS**: `32-bit` Seq নম্বর `2^32 ≈ 4.29 GB` পর ঘুরে আসে! উচ্চগতির লিংকে (যেমন `1 Gbps`-এ মাত্র `~34 s`!) এটি রোধ করতে **Timestamps Option (PAWS)** ব্যবহার করা হয়।',
          '**MSS ও MTU সম্পর্ক**: সাধারণ Ethernet `MTU = 1500 B`। IPv4 হেডার (`20 B`) ও TCP হেডার (`20 B`) বাদ দিলে **`MSS = 1500 − 20 − 20 = 1460 B`**! (TCP Options যোগ হলে আরও কমে, যেমন 12B timestamp ⇒ `1448 B`)।',
          '**TCP Options (0–40 B)**: `MSS` (সর্বোচ্চ সেগমেন্ট ডেটা), `Window Scale` (`rwnd`-কে `2^14` পর্যন্ত গুণ!), `SACK` (Selective ACK), `Timestamps` (RTTM ও PAWS)।'
        ]
      },
      {
        heading: 'TCP Connection Management: 3-Way Handshake, 4-Way Teardown, TIME_WAIT & SYN Flood',
        body: 'ডেটা পাঠানোর আগে উভয় প্রান্তের Sequence Number ও বাফার সাইজ সিঙ্ক্রোনাইজ করতে **3-Way Handshake** হয়; আর ফুল-ডুপ্লেক্স দুটি দিক স্বাধীনভাবে বন্ধ করতে **4-Way Teardown** লাগে।',
        diagram: 'fig-net-tcp-handshake',
        bullets: [
          '**3-Way Handshake**: (১) Client → Server: **`SYN`** (`seq = x`, স্টেট `SYN_SENT`); (২) Server → Client: **`SYN-ACK`** (`seq = y, ack = x+1`, স্টেট `SYN_RCVD`); (৩) Client → Server: **`ACK`** (`seq = x+1, ack = y+1`, স্টেট `ESTABLISHED`)। **গোপন নিয়ম**: `SYN` এবং `FIN` কোনো ডেটা না থাকলেও **1টি করে ghost sequence number** খরচ করে; কিন্তু **pure `ACK` কোনো seq number খরচ করে না!**',
          '**4-Way Teardown (Half-Close)**: (১) Active Closer → **`FIN`** (`FIN_WAIT_1`); (২) Passive Closer → **`ACK`** (`CLOSE_WAIT`, আর Active → `FIN_WAIT_2`); (৩) Passive Closer বাকি ডেটা পাঠিয়ে → **`FIN`** (`LAST_ACK`); (৪) Active Closer → **`ACK`** এবং **`TIME_WAIT`** স্টেটে প্রবেশ করে! (অনেক সময় ধাপ ২ ও ৩ একত্রে `FIN-ACK` হয়ে ৩ প্যাকেটেও শেষ হয়!)।',
          '**TIME_WAIT = 2 MSL (Maximum Segment Lifetime)**: সাধারণত MSL = `30–120 s` ⇒ `TIME_WAIT = 60–240 s`। এর **২টি প্রধান কারণ**: (ক) শেষ `ACK` হারিয়ে গেলে সার্ভার পুনরায় `FIN` পাঠালে তা গ্রহণ করে আবার `ACK` দেওয়া; (খ) পুরোনো কানেকশনের বিপথগামী (**Wandering Duplicate**) প্যাকেট যেন একই 4-টুপলের নতুন কানেকশনে ঢুকে ডেটা নষ্ট না করে!',
          '**ISN (Initial Sequence Number) র‍্যান্ডমাইজেশন**: শূন্য থেকে শুরু না করে ক্রিপ্টোগ্রাফিকভাবে র‍্যান্ডম ISN নেওয়া হয় যাতে TCP Session Hijacking ও পুরোনো কানেকশনের প্যাকেট সংঘর্ষ এড়ানো যায়।',
          '**SYN Flood Attack (DoS)**: আক্রমণকারী হাজারো ভুয়া IP থেকে কেবল `SYN` পাঠায় কিন্তু ৩য় `ACK` পাঠায় না — ফলে সার্ভারের `SYN_RCVD` (half-open) কিউ ভরে যায় ও বৈধ ক্লায়েন্ট ঢুকতে পারে না!',
          '**SYN Flood প্রতিরক্ষা**: **SYN Cookies** (সার্ভার স্টেট না রেখে `seq = hash(src, dst, secret)` তৈরি করে ও `ACK` ফিরলে যাচাই করে!), রেট লিমিটিং, Firewall/WAF SYN Proxy ও বড় backlog কিউ।'
        ]
      },
      {
        heading: 'Reliable Delivery: Cumulative ACK, Fast Retransmit (3 Dup ACKs), RTT/RTO & Jacobson–Karels',
        body: 'TCP হারিয়ে যাওয়া বা বিকৃত প্যাকেট পুনরায় পাঠিয়ে নির্ভুল ও ক্রমান্বয়ে (**in-order**) ডেলিভারি নিশ্চিত করে — দুটো মূল ট্রিগার হলো **Timeout (`RTO`)** এবং **Triple Duplicate ACK (`Fast Retransmit`)**।',
        bullets: [
          '**Cumulative ACK**: রিসিভার সর্বদা `next expected contiguous byte` জানায়। যেমন বাইট `1–100` ও `201–300` এলেও `101–200` মিসিং থাকলে রিসিভার বারবার **`ACK = 101`** পাঠাবে (আউট-অফ-অর্ডার `201–300` বাফার করে রাখে!)।',
          '**Fast Retransmit (3 Duplicate ACKs)**: রিসিভার যখন পরপর **একটি আসল ACK-এর পর ৩টি একই ACK (মোট ৪টি একই ACK নম্বর!)** পায়, তখন Timeout-এর দীর্ঘ অপেক্ষা না করেই সাথে সাথে হারিয়ে যাওয়া সেগমেন্টটি পুনরায় পাঠিয়ে দেয়!',
          '**SACK (Selective Acknowledgment)**: Cumulative ACK-এ কোন ব্লকগুলো নিরাপদে পৌঁছেছে তা বোঝা যায় না। **SACK** অপশন (`RFC 2018`) দিয়ে রিসিভার অতিরিক্ত আউট-অফ-অর্ডার ব্লকের রেঞ্জ জানিয়ে দেয়, ফলে অপ্রয়োজনীয় রিট্রান্সমিশন বাঁচে।',
          '**Jacobson–Karels RTT & RTO (RFC 6298)**: `EstimatedRTT = (1 − α)·EstimatedRTT + α·SampleRTT` (`α = 0.125`), এবং বিচ্যুতি `DevRTT = (1 − β)·DevRTT + β·∣SampleRTT − EstimatedRTT∣` (`β = 0.25`)। তারপর **`TimeoutInterval (RTO) = EstimatedRTT + 4 × DevRTT`**! (Linux-এ ন্যূনতম RTO সাধারণত `200 ms`, RFC 6298-এ `1 s`)।',
          '**Karn’s Algorithm**: কোনো রিট্রান্সমিটেড সেগমেন্টের `ACK` এলে সেটি আসল ট্রান্সমিশনের নাকি রিট্রান্সমিশনের তা অস্পষ্ট (**Retransmission Ambiguity**)। তাই **রিট্রান্সমিটেড সেগমেন্ট থেকে `SampleRTT` নেওয়া সম্পূর্ণ নিষিদ্ধ!** বরং প্রতি কনজিকিউটিভ টাইমআউটে **Exponential Backoff (`RTO × 2`)** হয়।',
          '**Zero Window Probe (Persist Timer)**: রিসিভার `rwnd = 0` পাঠালে প্রেরক থেমে যায়; কিন্তু পরবর্তী `rwnd > 0` আপডেট প্যাকেটটি হারিয়ে গেলে ডেডলক এড়াতে প্রেরক মাঝে মাঝে `1-byte` প্রোব পাঠায়।'
        ]
      },
      {
        heading: 'Flow Control (rwnd) vs Congestion Control: Slow Start, AIMD, Tahoe vs Reno, BDP & Mathis',
        body: 'TCP-তে প্রেরক কত ডেটা একসাথে ফ্লাইটে রাখতে পারবে তার সীমা নির্ধারিত হয় **`Effective Window = min(cwnd, rwnd)`** দিয়ে — এখানে **`rwnd`** রক্ষা করে **রিসিভারকে** (Flow Control), আর **`cwnd`** রক্ষা করে **মাঝের নেটওয়ার্ককে** (Congestion Control)।',
        bullets: [
          '**Flow Control (`rwnd`)**: রিসিভারের ফ্রি বাফার স্পেস (`rwnd = RcvBuffer − [LastByteRcvd − LastByteRead]`) প্রতিটি ACK হেডারে পাঠানো হয়। প্রেরক নিশ্চিত করে: `LastByteSent − LastByteAcked ≤ rwnd`।',
          '**Slow Start (Exponential Growth)**: কানেকশন শুরুতে `cwnd = 1 MSS` (আধুনিক RFC 6928-এ `IW10 = 10 MSS`)। `cwnd < ssthresh` থাকা অবস্থায় প্রতিটি নতুন ACK-এ `cwnd += 1 MSS`, অর্থাৎ **প্রতি RTT-তে `cwnd` দ্বিগুণ (`×2`)** হয় — নাম Slow Start হলেও গতি দ্রুত সূচকীয়!',
          '**Congestion Avoidance (AIMD — Linear Growth)**: `cwnd ≥ ssthresh` হলে প্রেরক সাবধান হয়: প্রতি RTT-তে মাত্র **`+1 MSS`** করে বাড়ে (**Additive Increase**, প্রতি ACK-এ `MSS² / cwnd`)। কনজেশন ধরলে **Multiplicative Decrease (`÷2`)** — একেই বিখ্যাত **AIMD Sawtooth** বলে!',
          '**TCP Tahoe বনাম TCP Reno**: **Timeout** হলে **উভয়েই** `ssthresh = cwnd/2` ও **`cwnd = 1 MSS`** করে Slow Start-এ ফেরে! কিন্তু **3 Duplicate ACK** পেলে: **Tahoe** তবুও `cwnd = 1 MSS`-এ নেমে যায়; আর **Reno (Fast Recovery)** `ssthresh = cwnd/2` করে **`cwnd = ssthresh`**-এ (inflated +3 রেখে নতুন ACK-এ `ssthresh`) থেকে সোজা Congestion Avoidance চালিয়ে যায় — থ্রুপুট অনেক বেশি থাকে!',
          '**Bandwidth-Delay Product (BDP) & Window Scaling**: একটি ফুল-পাইপ পূর্ণ রাখতে **`Window ≥ BDP = Bandwidth × RTT`** লাগে। `16-bit` হেডারে সর্বোচ্চ `rwnd = 65,535 B` হওয়ায় হাই-স্পিড লিংকে **Window Scale Option (`×2^s`, `s ≤ 14` → ~1 GiB)** অপরিহার্য।',
          '**Mathis Throughput ও আধুনিক TCP**: স্টেডি-স্টেট থ্রুপুট ≈ [[1.22 × MSS|RTT × √p]] (লস `p` বাড়লে থ্রুপুট `1/√p` হারে কমে!)। আধুনিক লিনাক্স/ইন্টারনেটে **CUBIC** (কিউবিক ফাংশনে দ্রুত রিকভারি) এবং Google-এর **BBR** (মডেল-ভিত্তিক bottleneck bandwidth ও min-RTT পরিমাপ) ব্যবহৃত হয়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 5.1: TCP vs UDP Comprehensive Comparison',
        headers: ['Feature', 'TCP (RFC 9293)', 'UDP (RFC 768)', 'Exam / Design Note'],
        rows: [
          ['Connection Setup', 'Connection-oriented (3-Way HS)', 'Connectionless (0-RTT)', 'TCP adds 1 RTT before data'],
          ['Reliability & Order', 'Guaranteed, in-order delivery', 'Best-effort, unordered', 'UDP can drop/duplicate/reorder'],
          ['Header Size', '20–60 Bytes (variable)', '8 Bytes (fixed)', 'UDP overhead is minimal'],
          ['Data Framing', 'Byte-stream (no boundaries)', 'Message-oriented (datagram)', 'TCP may coalesce/split writes'],
          ['Flow & Congestion Ctrl', 'Yes (rwnd + cwnd / AIMD)', 'None (app must handle)', 'HTTP/3 adds CC inside QUIC'],
          ['Checksum', 'Mandatory (IPv4 & IPv6)', 'Optional IPv4, Mandatory IPv6', 'Both include 12B pseudo-header'],
          ['Demux Tuple', '4-tuple (SrcIP/Port, DstIP/Port)', '2-tuple (DstIP, DstPort)', 'TCP spawns per-client socket'],
          ['Broadcast / Multicast', 'No (unicast only)', 'Yes (supported natively)', 'DHCP/mDNS rely on UDP'],
          ['Typical Applications', 'HTTP/1.1–2, HTTPS, SSH, SMTP, FTP', 'DNS, VoIP, DHCP, SNMP, HTTP/3', 'DNS uses TCP >512B/Zone Xfer']
        ]
      },
      {
        title: 'Table 5.2: TCP Header Fields, Flags & FSM States',
        headers: ['Element', 'Size / State', 'Primary Function', 'Key Exam Trap / Detail'],
        rows: [
          ['Src / Dest Port', '16 b each', 'Multiplex/Demux endpoints', 'Range 0–65535 (Well-known 0–1023)'],
          ['Sequence Number', '32 b', 'Index of 1st byte in segment', 'Wraps after 2³² ≈ 4.29 GB'],
          ['Ack Number', '32 b', 'Next expected contiguous byte', 'Valid only when ACK flag = 1'],
          ['Data Offset (HLEN)', '4 b (×4 B)', 'Header length (values 5–15)', '5 ⇒ 20 B; 15 ⇒ 60 B max'],
          ['Window Size (rwnd)', '16 b', 'Receiver buffer free bytes', 'Scaled via Option (×2^s, s ≤ 14)'],
          ['SYN / FIN Flags', '1 b each', 'Open / gracefully close conn', 'Consume 1 ghost seq # each!'],
          ['RST / PSH / URG', '1 b each', 'Abort / push now / urgent data', 'RST skips 4-way teardown'],
          ['SYN_RCVD State', 'Server side', 'After sending SYN-ACK', 'Target of SYN Flood DoS'],
          ['CLOSE_WAIT State', 'Passive closer', 'Got FIN, awaiting app close()', 'High count = app socket leak!'],
          ['TIME_WAIT State', 'Active closer', 'Waits 2 MSL after final ACK', 'Handles lost ACK & stale pkts']
        ]
      },
      {
        title: 'Table 5.3: Flow Control vs Congestion Control & TCP Variants',
        headers: ['Mechanism / Variant', 'Protects', 'On 3 Dup ACKs', 'On Timeout', 'Typical Trait'],
        rows: [
          ['Flow Control (rwnd)', 'Receiver buffer', 'Advertised per ACK', 'Zero-window probe', 'Stops fast sender swamping host'],
          ['Congestion Ctrl (cwnd)', 'Network routers', 'Fast Retransmit / Recov', 'Reset cwnd = 1 MSS', 'Prevents bufferbloat & collapse'],
          ['TCP Tahoe (1988)', 'Network', 'ssthresh=cwnd/2, cwnd=1', 'ssthresh=cwnd/2, cwnd=1', 'Always drops to Slow Start'],
          ['TCP Reno (1990)', 'Network', 'ssthresh=cwnd/2, cwnd=ss', 'ssthresh=cwnd/2, cwnd=1', 'Adds Fast Recovery (no drop to 1)'],
          ['TCP NewReno', 'Network', 'Stays in FR for multi-loss', 'cwnd = 1 MSS', 'Handles multiple drops/window'],
          ['TCP SACK', 'Network', 'Retx only missing blocks', 'cwnd = 1 MSS', 'Avoids redundant retransmits'],
          ['TCP CUBIC (Linux def.)', 'High-BDP nets', 'β = 0.7 (30% cut, not 50%)', 'cwnd = 1 MSS', 'Cubic time function, RTT-fair'],
          ['TCP BBR (Google)', 'Throughput/Lat.', 'Paces via BW & minRTT', 'Re-probes BW', 'Avoids filling router queues'],
          ['ECN (ECE/CWR)', 'Explicit signal', 'Cuts cwnd before drop!', 'Fallback if loss', 'Zero-loss router signaling']
        ]
      }
    ],
    formulas: [
      { name: 'TCP Header Length from HLEN', eq: 'Header Bytes = HLEN × 4   (HLEN ∈ {5, …, 15} ⇒ 20–60 B)', note: '4-bit field counts 32-bit (4-byte) words' },
      { name: 'Maximum Segment Size (MSS)', eq: 'MSS = MTU − IP_Header − TCP_Header   (e.g., 1500−20−20 = 1460 B)', note: 'Payload bytes only, excludes headers' },
      { name: 'Jacobson–Karels EstimatedRTT', eq: 'EstRTT_new = (1 − α)·EstRTT_old + α·SampleRTT   (α = 0.125 = [[1|8]])', note: 'EWMA smoothing (RFC 6298)' },
      { name: 'Jacobson–Karels DevRTT', eq: 'DevRTT_new = (1 − β)·DevRTT_old + β·∣SampleRTT − EstRTT∣   (β = 0.25 = [[1|4]])', note: 'Uses previous EstRTT before update' },
      { name: 'Retransmission Timeout (RTO)', eq: 'RTO = EstimatedRTT + 4 × DevRTT', note: 'Doubles on timeout (Karn backoff)' },
      { name: 'Effective Sending Window', eq: 'UnAcked Bytes ≤ min(cwnd, rwnd)', note: 'Bounded by both network and receiver' },
      { name: 'Slow Start & AIMD Rules', eq: 'SS: cwnd → cwnd × 2 per RTT   |   CA: cwnd → cwnd + 1 MSS per RTT', note: 'SS while cwnd < ssthresh; CA otherwise' },
      { name: 'Bandwidth-Delay Product (BDP)', eq: 'BDP (bits) = Bandwidth (bps) × RTT (s)   |   Window ≥ [[BDP|8]] bytes', note: 'Minimum window for 100% link utilization' },
      { name: 'Link Utilization (Window-Limited)', eq: 'U = min(1, [[Window (bits)|BDP (bits)]])   |   T_max = [[Window (bits)|RTT (s)]]', note: '16-bit max 65535 B limits high-BDP paths' },
      { name: 'Mathis Steady-State Throughput', eq: 'T ≈ [[1.22 × MSS|RTT × √p]]', note: 'p = packet loss probability (0 < p ≤ 1)' }
    ],
    workedExamples: [
      {
        title: 'Example 5.1: TCP 3-Way Handshake, Data Transfer & Teardown Seq/Ack Tracing',
        problem: 'A client connects to a server with Initial Sequence Number (ISN) `x = 1000`, and the server picks ISN `y = 5000`. After the 3-way handshake, the client sends `500 B` then `300 B`, the server responds with `400 B` (piggybacking ACK), the client sends a pure ACK, and then the client initiates teardown with `FIN`. Write exact `(Flags, seq, ack)` for every segment.',
        diagram: 'fig-net-tcp-handshake',
        steps: `Given: Client ISN \`x = 1000\`, Server ISN \`y = 5000\`.
Rule: \`SYN\` ও \`FIN\` = **1 ghost seq byte**; pure \`ACK\` = **0 seq bytes**!

Step 1 (3-Way Handshake):
• Seg 1 (C → S): \`SYN\`, \`seq = 1000\`  (consumes 1 ghost byte → next C seq = 1001)
• Seg 2 (S → C): \`SYN-ACK\`, \`seq = 5000\`, \`ack = 1001\`  (consumes 1 ghost byte → next S seq = 5001)
• Seg 3 (C → S): \`ACK\`, \`seq = 1001\`, \`ack = 5001\`  (pure ACK → 0 bytes consumed!)

Step 2 (Data Exchange):
• Seg 4 (C → S): \`ACK\`, \`500 B\` data, \`seq = 1001\`, \`ack = 5001\`  (bytes 1001–1500 → next = 1501)
• Seg 5 (C → S): \`ACK\`, \`300 B\` data, \`seq = 1501\`, \`ack = 5001\`  (bytes 1501–1800 → next = 1801)
• Seg 6 (S → C): \`ACK\`, \`400 B\` data, \`seq = 5001\`, \`ack = 1801\`  (bytes 5001–5400 → next = 5401)
• Seg 7 (C → S): \`ACK\`, \`0 B\` data, \`seq = 1801\`, \`ack = 5401\`  (pure ACK → 0 bytes consumed!)

Step 3 (Client Initiates Teardown):
• Seg 8 (C → S): \`FIN-ACK\`, \`seq = 1801\`, \`ack = 5401\`  (consumes 1 ghost byte!)
• Seg 9 (S → C): \`ACK\`, \`seq = 5401\`, \`ack = 1802\`

Answer: Final client \`FIN\` carries ==\`seq = 1801, ack = 5401\`==; server's ACK returns ==\`ack = 1802\`==.`,
        shortcut: 'মনে রাখো: `Next Ack = Received Seq + Payload Bytes + (SYN or FIN ? 1 : 0)`! এই একটি সূত্রেই TCP-এর সব Seq/Ack প্রশ্ন নির্ভুল হবে।'
      },
      {
        title: 'Example 5.2: Jacobson–Karels RTT & RTO Calculation (Two Consecutive Samples)',
        problem: 'Initial TCP estimates are `EstimatedRTT = 100 ms` and `DevRTT = 10 ms`. Using RFC 6298 parameters (`α = 0.125`, `β = 0.25`), compute the updated `EstimatedRTT`, `DevRTT`, and `TimeoutInterval (RTO)` after two consecutive samples: `SampleRTT₁ = 140 ms` and `SampleRTT₂ = 125 ms`.',
        steps: `Given: \`EstRTT₀ = 100 ms\`, \`DevRTT₀ = 10 ms\`, \`α = 0.125\`, \`β = 0.25\`.

Step 1 (After \`SampleRTT₁ = 140 ms\`):
• \`EstRTT₁ = (1 − 0.125)(100) + 0.125(140) = 87.5 + 17.5\` = **\`105 ms\`**
• \`DevRTT₁ = (1 − 0.25)(10) + 0.25 × ∣140 − 100∣ = 7.5 + 0.25(40) = 7.5 + 10\` = **\`17.5 ms\`**
• \`RTO₁ = EstRTT₁ + 4 × DevRTT₁ = 105 + 4(17.5) = 105 + 70\` = ==\`175 ms\`==

Step 2 (After \`SampleRTT₂ = 125 ms\`):
• \`EstRTT₂ = (1 − 0.125)(105) + 0.125(125) = 91.875 + 15.625\` = **\`107.5 ms\`**
• \`DevRTT₂ = (1 − 0.25)(17.5) + 0.25 × ∣125 − 105∣ = 13.125 + 0.25(20) = 13.125 + 5\` = **\`18.125 ms\`**
• \`RTO₂ = EstRTT₂ + 4 × DevRTT₂ = 107.5 + 4(18.125) = 107.5 + 72.5\` = ==\`180 ms\`==

Answer: After Sample 1: \`Est=105, Dev=17.5, RTO=175 ms\` | After Sample 2: ==\`Est=107.5 ms, Dev=18.125 ms, RTO=180 ms\`==.`,
        shortcut: 'দ্রুত হিসাব: `α = 1/8` এবং `β = 1/4` ব্যবহার করো (`DevRTT` আপডেটে নতুন নয়, বরং **আগের `EstRTT`** দিয়ে বিয়োগফল `∣Sample − Est_old∣` নাও — RFC 6298!)।'
      },
      {
        title: 'Example 5.3: TCP Tahoe vs Reno Congestion Window (cwnd) Evolution',
        problem: 'A TCP connection starts with `cwnd = 1 MSS` and `ssthresh = 16 MSS`. Suppose a **3-Duplicate ACK** event occurs right after RTT Round 9 (after sending that round). Trace `cwnd` and `ssthresh` from Round 1 to Round 14 for both **TCP Tahoe** and **TCP Reno**. Then determine `ssthresh` and `cwnd` if a **Timeout** happens right after Round 14.',
        steps: `Given: Initial \`cwnd = 1 MSS\`, \`ssthresh = 16 MSS\`.

Step 1 (Rounds 1–9 — Identical for Tahoe & Reno):
• R1: \`1\` (SS) → R2: \`2\` (SS) → R3: \`4\` (SS) → R4: \`8\` (SS) → R5: \`16\` (hits \`ssthresh\`! switch to CA)
• R6: \`17\` (CA) → R7: \`18\` (CA) → R8: \`19\` (CA) → R9: **\`20 MSS\`** (3-Dup ACK detected!)

Step 2 (At End of Round 9 — 3 Duplicate ACKs, \`cwnd = 20\`):
• Both set: ssthresh = ⌊[[20|2]]⌋ = 10 MSS
• **TCP Tahoe** (resets to 1 MSS, Slow Start):
  R10: \`1\` → R11: \`2\` → R12: \`4\` → R13: \`8\` → R14: **\`10 MSS\`** (capped at \`ssthresh = 10\`, NOT 16!)
• **TCP Reno** (Fast Recovery → exits to \`cwnd = ssthresh\`):
  R10: \`10\` (CA) → R11: \`11\` → R12: \`12\` → R13: \`13\` → R14: **\`14 MSS\`**

Step 3 (At End of Round 14 — Timeout Occurs):
• **Tahoe** (\`cwnd = 10\`): ssthresh = ⌊[[10|2]]⌋ = 5 MSS, ==\`cwnd = 1 MSS\`==
• **Reno** (\`cwnd = 14\`): ssthresh = ⌊[[14|2]]⌋ = 7 MSS, ==\`cwnd = 1 MSS\`==

Answer: At Round 14, Tahoe = **\`10 MSS\`** vs Reno = ==\`14 MSS\`== (40% higher window!); on Timeout both drop to \`1 MSS\`.`,
        shortcut: 'পরীক্ষার সেরা ট্রিক: **3-Dup ACK** ⇒ Reno নামে `cwnd/2`-তে, Tahoe নামে `1`-এ! আর **Timeout** ⇒ দুজনেই নামে `1`-এ! (Slow Start-এ দ্বিগুণ করতে গিয়ে `ssthresh` অতিক্রম করলে `ssthresh`-এ থামাও!)'
      },
      {
        title: 'Example 5.4: Bandwidth-Delay Product (BDP), Utilization & Window Scale Option',
        problem: 'A cross-country link has bandwidth `B = 100 Mbps` and `RTT = 80 ms`. (a) Calculate the BDP in bytes. (b) Without Window Scaling (max 16-bit `rwnd = 65,535 B`), what is the maximum achievable TCP throughput and link utilization? (c) What minimum RFC 7323 Window Scale shift count `s` is required to achieve 100% utilization?',
        steps: `Given: \`B = 100 Mbps = 10^8 bps\`, \`RTT = 80 ms = 0.08 s\`.

Step 1 (Part a — Bandwidth-Delay Product):
\`BDP (bits) = 10^8 × 0.08 = 8,000,000 bits\`
BDP (bytes) = [[8,000,000|8]] = ==1,000,000 B== (≈ \`976.56 KiB\`)

Step 2 (Part b — Max Throughput without Window Scaling):
Max 16-bit Window = \`65,535 B = 524,280 bits\`.
T_max = [[524,280|0.08]] = 6,553,500 bps = ==6.5535 Mbps==
Utilization = [[6.5535|100]] × 100% = ==6.55%== (93.45% পাইপলাইন খালি পড়ে থাকে!)

Step 3 (Part c — Minimum Window Scale Shift Count \`s\`):
Need: \`65,535 × 2^s ≥ 1,000,000\`
2^s ≥ [[1,000,000|65,535]] ≈ 15.26
• Try \`s = 3\`: \`2^3 = 8\` → \`524,280 B\` (insufficient!)
• Try \`s = 4\`: \`2^4 = 16\` → \`65,535 × 16 = 1,048,560 B ≥ 1,000,000 B\` ✓

Answer: (a) \`1,000,000 B\`, (b) \`6.55 Mbps (6.55%)\`, (c) ==\`s = 4\`== (scaled max window = \`1,048,560 B\`).`,
        shortcut: '100 Mbps × 80 ms = `8 Mb = 1 MB`! আর `1 MB / 64 KB ≈ 16 = 2^4` ⇒ সাথে সাথে `s = 4`!'
      },
      {
        title: 'Example 5.5: Mathis TCP Throughput & 16-bit UDP Checksum Calculation',
        problem: '(a) Estimate the steady-state TCP throughput using the Mathis formula for `MSS = 1460 B`, `RTT = 50 ms`, and packet loss `p = 1% (0.01)`. (b) Compute the 16-bit 1’s complement checksum for three 16-bit words: `0xA642`, `0xB39F`, and `0x3128`.',
        steps: `Part (a) — Mathis Formula:
Given: \`MSS = 1460 B\`, \`RTT = 0.05 s\`, \`p = 0.01\` ⇒ \`√p = 0.1\`.
T = [[1.22 × 1460|0.05 × 0.1]] = [[1781.2|0.005]] = 356,240 B/s
Convert to bits/s: \`356,240 × 8 = 2,849,920 bps\` ≈ ==\`2.85 Mbps\`==!
(লক্ষ্য করো: মাত্র 1% লসেও 10 Gbps লিংকেও এই একক TCP ফ্লো \`2.85 Mbps\`-এ আটকে যাবে!)

Part (b) — 16-bit 1’s Complement Checksum:
• Word 1 + Word 2: \`0xA642 + 0xB39F = 0x159E1\`
  Wrap end-around carry \`1\`: \`0x59E1 + 0x0001 = 0x59E2\`
• Add Word 3: \`0x59E2 + 0x3128 = 0x8B0A\` (no carry out)
• Take 1’s complement (\`0xFFFF − 0x8B0A\`):
  \`0xFFFF − 0x8B0A\` = ==\`0x74F5\`==
• Verification: \`0x8B0A + 0x74F5 = 0xFFFF\` ✓

Answer: (a) ==\`2.85 Mbps\`==, (b) Checksum = ==\`0x74F5\`==.`,
        shortcut: '16-bit হেক্স চেকসামে প্রতিটি ডিজিটকে `F (=15)` থেকে বিয়োগ করো — `F−8=7, F−B=4, F−0=F, F−A=5` ⇒ `0x74F5`!'
      }
    ],
    setterTraps: [
      'SYN/FIN বনাম Pure ACK ফাঁদ: অনেকেই ভাবে কোনো ডেটা না থাকায় SYN বা FIN কোনো sequence number খরচ করে না — ভুল! `SYN` ও `FIN` ঠিক 1টি ghost seq number খরচ করে; কেবল **pure `ACK`** শূন্য খরচ করে।',
      '3 Duplicate ACK সংখ্যা ফাঁদ: "মোট ৩টি ACK এলেই Fast Retransmit হয়" ভাবা ভুল! ১টি আসল ACK + তার পরে **৩টি Duplicate ACK** = মোট **৪টি** একই ACK নম্বর এলেই Fast Retransmit ট্রিগার হয়!',
      'Tahoe বনাম Reno কনফিউশন ফাঁদ: Timeout হলে Reno-ও `cwnd = 1 MSS`-এ নেমে যায়! Fast Recovery (`cwnd = ssthresh`) **শুধুমাত্র 3 Duplicate ACK-এর** ক্ষেত্রে কাজ করে, Timeout-এ নয়।',
      'TCP HLEN একক ফাঁদ: TCP Data Offset (HLEN) ফিল্ড বাইটে নয়, বরং **4-byte (32-bit) word** এককে! তাই `HLEN = 5` মানে 5 বাইট নয়, `5 × 4 = 20 B`; সর্বোচ্চ `15 × 4 = 60 B`।',
      'UDP Checksum IPv4 বনাম IPv6 ফাঁদ: IPv4-এ UDP চেকসাম ঐচ্ছিক (0x0000 হলে বন্ধ), কিন্তু **IPv6-এ সম্পূর্ণ বাধ্যতামূলক!** আর TCP চেকসাম IPv4/IPv6 উভয়েই বাধ্যতামূলক।',
      'TIME_WAIT কেবল সার্ভারে থাকে না: `TIME_WAIT = 2 MSL` স্টেটে সেই প্রান্তই থাকে যে **প্রথমে `FIN` পাঠিয়ে Active Close** করে (সাধারণত ক্লায়েন্ট — তাই হাই-রেট প্রক্সি সার্ভারে Ephemeral Port exhaustion হতে পারে!)।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Transport Layer (TCP/UDP) লিখিত সমস্যায় ৫-ধাপের নিরাপদ কৌশল:\n১) প্রথমেই চিহ্নিত করো প্রোটোকলটি UDP (2-tuple, 8B, no CC) নাকি TCP (4-tuple, 20–60B, byte-stream)।\n২) Seq/Ack ট্রেসে একটি সারণি বানিয়ে প্রতিটি সেগমেন্টের `Payload`, `SYN/FIN (+1)`, এবং `Next Expected Byte` কলাম লেখো — তাহলে ভুল শূন্যে নেমে আসে।\n৩) RTT/RTO অঙ্কে RFC 6298 সূত্র দুটো আগে লিখে নিয়ে **পুরোনো `EstRTT`** দিয়ে `DevRTT` বের করো; রিট্রান্সমিটেড সেগমেন্ট দেখলে Karn’s Algorithm উল্লেখ করে বাদ দাও!\n৪) `cwnd` ট্রেসে প্রতি রাউন্ডে চিহ্নিত করো `SS (×2)` নাকি `CA (+1)` এবং লস ইভেন্ট `3-DupACK` (Reno `÷2`, Tahoe `1`) নাকি `Timeout` (উভয়েই `1`)।\n৫) পারফরম্যান্স প্রশ্নে `BDP = B × RTT` বের করে `min(rwnd, cwnd)` ও `16-bit 65535 B` সীমা (Window Scale `×2^s`) যাচাই করো এবং শেষে `Mbps` ও `% Utilization` উভয়ই দেখাও।',
    mcqs: [
      {
        q: 'How many bytes is the fixed UDP header?',
        options: ['4 bytes', '8 bytes', '16 bytes', '20 bytes'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'UDP হেডারে ৪টি ১৬-বিট ফিল্ড থাকে (`Src Port, Dst Port, Length, Checksum`) ⇒ `4 × 2` = ==8 bytes==।'
      },
      {
        q: 'What is the maximum possible length of a TCP header including options?',
        options: ['20 bytes', '40 bytes', '60 bytes', '64 bytes'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Data Offset (HLEN) ৪ বিট, সর্বোচ্চ মান `15` (4-byte word এককে) ⇒ `15 × 4` = ==60 bytes== (20 B fixed + সর্বোচ্চ 40 B options)।'
      },
      {
        q: 'A TCP socket on a server is uniquely identified by which tuple?',
        options: ['(Dest IP, Dest Port)', '(Src IP, Dest Port)', '(Src IP, Src Port, Dest IP, Dest Port)', '(MAC Address, Dest Port)'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'UDP ২-টুপল `(Dest IP, Dest Port)` ব্যবহার করে, কিন্তু TCP অবশ্যই **4-টুপল** ==`(Src IP, Src Port, Dest IP, Dest Port)`== দিয়ে প্রতিটি ক্লায়েন্ট কানেকশন আলাদা রাখে।'
      },
      {
        q: 'In a TCP 3-way handshake, Client sends SYN with seq = 4500. What will the Server send in its SYN-ACK if Server ISN is 9000?',
        options: ['seq = 9000, ack = 4500', 'seq = 9000, ack = 4501', 'seq = 9001, ack = 4501', 'seq = 4501, ack = 9001'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`SYN` কোনো ডেটা না থাকলেও 1টি ghost sequence number খরচ করে! তাই সার্ভারের `ack = 4500 + 1 = 4501` এবং নিজের `seq = 9000` ⇒ ==`seq = 9000, ack = 4501`==।'
      },
      {
        q: 'Which TCP segment type consumes ZERO sequence numbers?',
        options: ['SYN segment', 'FIN segment', 'Pure ACK segment (no payload)', '1-byte PSH segment'],
        ans: 2,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '`SYN` ও `FIN` প্রতিটি 1টি এবং ডেটা বাইট প্রতিটি 1টি seq number খরচ করে; কেবল **==Pure ACK segment (no payload)==** কোনো seq number খরচ করে না!'
      },
      {
        q: 'How long does the active closer typically remain in the TIME_WAIT state after sending the final ACK?',
        options: ['1 RTT', '2 MSL', '4 × DevRTT', '30 seconds fixed'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'হারিয়ে যাওয়া শেষ ACK পুনরায় পাঠাতে এবং পুরোনো বিপথগামী প্যাকেট নেটওয়ার্ক থেকে বিলীন হতে দিতে `TIME_WAIT` স্থায়ী হয় **==`2 MSL`==** (2 × Maximum Segment Lifetime)।'
      },
      {
        q: 'What is the standard TCP MSS over IPv4 and Ethernet (MTU = 1500 B) with no IP/TCP options?',
        options: ['1500 bytes', '1480 bytes', '1460 bytes', '1440 bytes'],
        ans: 2,
        tag: 'BCC',
        examTag: 'BCC',
        exp: '`MSS = MTU − IPv4 Header − TCP Header = 1500 − 20 − 20` = ==1460 bytes==।'
      },
      {
        q: 'A SYN Flood DoS attack exhausts which resource/state on the target server?',
        options: ['DNS resolver cache', 'TIME_WAIT socket table', 'Half-open (SYN_RCVD) connection queue', 'UDP datagram buffer'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'আক্রমণকারী ৩য় `ACK` না পাঠানোয় সার্ভারের **==Half-open (`SYN_RCVD`) connection queue==** পূর্ণ হয়ে যায়। এর সেরা প্রতিরক্ষা **SYN Cookies**!'
      },
      {
        q: 'According to RFC 6298 (Jacobson–Karels), if EstimatedRTT = 120 ms and DevRTT = 15 ms, what is the RTO?',
        options: ['135 ms', '150 ms', '180 ms', '240 ms'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`RTO = EstimatedRTT + 4 × DevRTT = 120 + 4 × 15 = 120 + 60` = ==180 ms==।'
      },
      {
        q: 'Why does Karn’s Algorithm forbid measuring SampleRTT from retransmitted TCP segments?',
        options: ['Retransmitted segments lack timestamps', 'It is ambiguous whether the ACK matches the original or the retransmitted copy', 'Retransmissions always travel over UDP', 'Their sequence numbers are reset to 0'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'একই সেগমেন্ট দুইবার পাঠানো হলে আসা ACK-টি প্রথমটার নাকি দ্বিতীয়টার তা বোঝা যায় না (**Retransmission Ambiguity**)! তাই ==It is ambiguous whether the ACK matches the original or the retransmitted copy==।'
      },
      {
        q: 'How many duplicate ACKs (after the initial ACK) trigger TCP Fast Retransmit?',
        options: ['1 duplicate ACK', '2 duplicate ACKs', '3 duplicate ACKs', '4 duplicate ACKs'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '১টি মূল ACK-এর পর পরপর **==3 duplicate ACKs==** (মোট ৪টি একই ACK নম্বর) পেলেই Timeout-এর অপেক্ষা না করে দ্রুত রিট্রান্সমিট করা হয়।'
      },
      {
        q: 'In TCP Reno, cwnd = 32 MSS when a TIMEOUT occurs. What are the new ssthresh and cwnd?',
        options: ['ssthresh = 16, cwnd = 16', 'ssthresh = 16, cwnd = 1', 'ssthresh = 32, cwnd = 1', 'ssthresh = 8, cwnd = 1'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**Timeout** হলে TCP Tahoe ও TCP Reno **উভয়েই** `ssthresh = cwnd/2 = 16 MSS` করে এবং ==`cwnd = 1 MSS`== করে Slow Start-এ ফিরে যায়!'
      },
      {
        q: 'In TCP Reno (after exiting Fast Recovery), cwnd = 24 MSS when 3 Duplicate ACKs arrive. What are the new ssthresh and cwnd?',
        options: ['ssthresh = 12, cwnd = 1', 'ssthresh = 12, cwnd = 12', 'ssthresh = 24, cwnd = 12', 'ssthresh = 6, cwnd = 6'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '3 Duplicate ACKs পেলে **TCP Reno** `cwnd = 1`-এ না নেমে `ssthresh = 24/2 = 12 MSS` এবং ==`cwnd = 12 MSS`== রাখে (Tahoe হলে `cwnd = 1` হতো)।'
      },
      {
        q: 'During TCP Slow Start (cwnd < ssthresh), how does cwnd grow per RTT?',
        options: ['Linearly (+1 MSS per RTT)', 'Exponentially (doubles ×2 per RTT)', 'Quadratically (cwnd²)', 'Remains constant'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Slow Start-এ প্রতিটি নতুন ACK-এ `cwnd += 1 MSS`, ফলে প্রতি RTT-তে **==Exponentially (doubles ×2 per RTT)==** বৃদ্ধি পায়!'
      },
      {
        q: 'A link has Bandwidth = 10 Mbps and RTT = 40 ms. What is the Bandwidth-Delay Product (BDP) in bytes?',
        options: ['40,000 bytes', '50,000 bytes', '400,000 bytes', '500,000 bytes'],
        ans: 1,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '`BDP = 10 × 10^6 × 0.04 = 400,000 bits` ⇒ বাইটে `400,000 / 8` = ==50,000 bytes==।'
      },
      {
        q: 'What is the maximum TCP receive window size allowed when using the RFC 7323 Window Scale option (max shift s = 14)?',
        options: ['65,535 B', '1 MB', '≈ 1 GiB (65,535 × 2¹⁴)', '4 GiB'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সর্বোচ্চ শিফট `s = 14` হলে `65,535 × 2^14 = 1,073,725,440 B` ≈ ==1 GiB==।'
      },
      {
        q: 'Which statement about UDP Checksum is TRUE?',
        options: ['It is optional in both IPv4 and IPv6', 'It is mandatory in both IPv4 and IPv6', 'It is optional in IPv4 but mandatory in IPv6', 'It covers only the 8-byte UDP header'],
        ans: 2,
        tag: 'BCC',
        examTag: 'BCC',
        exp: 'UDP চেকসাম Pseudo-Header + UDP Header + Data কভার করে; IPv4-এ ঐচ্ছিক হলেও ==IPv6-এ সম্পূর্ণ বাধ্যতামূলক==!'
      },
      {
        q: 'What is the maximum range of Dynamic / Ephemeral port numbers assigned by IANA?',
        options: ['0–1023', '1024–49151', '49152–65535', '65536–131071'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Well-Known `0–1023`, Registered `1024–49151`, এবং Dynamic / Ephemeral পোর্ট হলো ==`49152–65535`==।'
      },
      {
        q: 'A server shows thousands of sockets stuck in CLOSE_WAIT state. What is the most likely root cause?',
        options: ['SYN Flood attack', 'The local server application has not called close() on those sockets', 'Network router MTU mismatch', 'DNS timeout'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'রিমোট ক্লায়েন্ট `FIN` পাঠিয়েছে ও OS `ACK` দিয়েছে — এখন স্থানীয় অ্যাপ্লিকেশন `close()` কল না করলে সকেট ==`CLOSE_WAIT`==-এ আটকে থাকে (application socket leak)!।'
      },
      {
        q: 'In TCP, if a receiver has free buffer space rwnd = 0, how does the sender avoid permanent deadlock if the later window-update ACK is lost?',
        options: ['Closes connection immediately with RST', 'Sends periodic 1-byte Zero Window Probes (Persist Timer)', 'Switches automatically to UDP', 'Halves ssthresh and restarts Slow Start'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ডেডলক এড়াতে প্রেরকের **Persist Timer** মেয়াদোত্তীর্ণ হলে মাঝে মাঝে `1-byte` প্রোব পাঠায় (**==Zero Window Probe==**) যাতে রিসিভারের বর্তমান `rwnd` জানা যায়!'
      }
    ],
    written: [
      {
        q: 'Draw/describe the TCP 3-Way Handshake and 4-Way Teardown with state transitions. Explain two critical reasons why TIME_WAIT = 2 MSL is required, and how SYN Cookies mitigate a SYN Flood attack.',
        marks: 10,
        diagram: 'fig-net-tcp-handshake',
        framework: '১) 3-Way HS (Flags, seq/ack, states) → ২) 4-Way Teardown (half-close, CLOSE_WAIT/TIME_WAIT) → ৩) 2 MSL-এর ২টি কারণ → ৪) SYN Flood ও SYN Cookies প্রক্রিয়া',
        modelAnswer: `Step 1 (TCP 3-Way Handshake):
• Client (\`CLOSED → SYN_SENT\`) → Server (\`LISTEN\`): \`SYN, seq = x\` (1 ghost seq byte).
• Server (\`LISTEN → SYN_RCVD\`) → Client: \`SYN-ACK, seq = y, ack = x+1\` (1 ghost seq byte).
• Client (\`SYN_SENT → ESTABLISHED\`) → Server (\`→ ESTABLISHED\`): \`ACK, seq = x+1, ack = y+1\`.

Step 2 (TCP 4-Way Teardown — Full-Duplex Half-Close):
• Active Closer (\`FIN_WAIT_1\`) → \`FIN\`.
• Passive Closer (\`CLOSE_WAIT\`) → \`ACK\`. (Active moves to \`FIN_WAIT_2\`; passive can still send remaining data!)
• Passive Closer (\`LAST_ACK\`) → \`FIN\`.
• Active Closer (\`TIME_WAIT\`) → \`ACK\`, waits **\`2 MSL\`**, then \`CLOSED\`.

Step 3 (Two Reasons for \`TIME_WAIT = 2 MSL\`):
1. **Reliable Final ACK**: শেষ \`ACK\` হারিয়ে গেলে সার্ভার পুনরায় \`FIN\` পাঠাবে; \`TIME_WAIT\` থাকলে ক্লায়েন্ট সেটি গ্রহণ করে আবার \`ACK\` দিতে পারে (নতুবা \`RST\` চলে যেত)।
2. **Prevent Wandering Duplicates**: পুরোনো কানেকশনের দেরিতে আসা প্যাকেট যেন একই 4-টুপলের নতুন কানেকশনে ঢুকে ডেটা দূষিত না করে, সেজন্য ২×সর্বোচ্চ আয়ুষ্কাল অপেক্ষা করা হয়।

Step 4 (SYN Flood & SYN Cookies):
আক্রমণকারী শুধু \`SYN\` পাঠিয়ে \`ACK\` না পাঠালে সার্ভারের \`SYN_RCVD\` কিউ ভরে যায়। **SYN Cookies** ব্যবহার করলে সার্ভার **কোনো মেমোরি স্টেট সংরক্ষণ করে না**; বরং সার্ভারের গোপন কী + Client IP/Port + Timestamp দিয়ে \`y = Hash(secret, tuple)\` তৈরি করে \`SYN-ACK\`-এ পাঠায়। কেবল বৈধ ক্লায়েন্ট \`ack = y+1\` ফেরালেই সার্ভার হ্যাশ পুনরায় হিসাব করে যাচাই করে এবং \`ESTABLISHED\` সকেট খোলে!`
      },
      {
        q: 'Distinguish between TCP Flow Control and Congestion Control. Given a TCP connection with cwnd = 1 MSS, ssthresh = 8 MSS, 3-Dup ACK occurs at Round 6, and a Timeout occurs at Round 10 — trace cwnd and ssthresh for Rounds 1–12 under both Tahoe and Reno.',
        marks: 10,
        framework: '১) rwnd বনাম cwnd ও min(cwnd, rwnd) → ২) Round 1–6 (SS → CA) → ৩) Round 6 (3-DupACK: Tahoe বনাম Reno) → ৪) Round 10 (Timeout: উভয় 1 MSS)',
        modelAnswer: `Step 1 (Flow Control vs Congestion Control):
• **Flow Control (\`rwnd\`)**: দ্রুত প্রেরক যেন ধীর রিসিভারের বাফার ওভারফ্লো না করে; প্রতিটি ACK-এ রিসিভার ফ্রি স্পেস জানায়।
• **Congestion Control (\`cwnd\`)**: নেটওয়ার্কের রাউটার/লিংক যেন জ্যামে পড়ে প্যাকেট ড্রপ না করে; Slow Start, AIMD ও Fast Recovery দিয়ে নিয়ন্ত্রিত হয়।
• মোট অননুমোদিত (in-flight) বাইট: **\`≤ min(cwnd, rwnd)\`**।

Step 2 (Window Trace — Initial \`cwnd = 1, ssthresh = 8\`):
• **R1–R6 (Both)**: R1=\`1\` (SS), R2=\`2\` (SS), R3=\`4\` (SS), R4=\`8\` (hits ssthresh!), R5=\`9\` (CA), R6=\`10\` (CA).
• **Event at end of R6 (3-Dup ACK, \`cwnd = 10\`)**: Both set ssthresh = ⌊[[10|2]]⌋ = 5 MSS.
• **R7–R10 — TCP Tahoe**: R7=\`1\` (SS), R8=\`2\` (SS), R9=\`4\` (SS), R10=\`5\` (capped at ssthresh=5!).
• **R7–R10 — TCP Reno**: R7=\`5\` (CA), R8=\`6\` (CA), R9=\`7\` (CA), R10=\`8\` (CA).

Step 3 (Event at end of R10 — Timeout):
• **Tahoe** (\`cwnd = 5\`): ssthresh = ⌊[[5|2]]⌋ = 2 MSS, \`cwnd = 1 MSS\` → R11=\`1\`, R12=\`2\`.
• **Reno** (\`cwnd = 8\`): ssthresh = ⌊[[8|2]]⌋ = 4 MSS, \`cwnd = 1 MSS\` → R11=\`1\`, R12=\`2\`.

Conclusion: Fast Recovery-এর কারণে **3-Dup ACK**-এর পর Reno-এর গড় থ্রুপুট Tahoe অপেক্ষা উল্লেখযোগ্যভাবে বেশি (\`R10: 8 vs 5 MSS\`)।`
      },
      {
        q: 'Compute TCP EstimatedRTT, DevRTT, and RTO using Jacobson–Karels (α=0.125, β=0.25) starting from EstRTT=200 ms, DevRTT=20 ms for SampleRTT = 240 ms, then 180 ms. Also calculate the minimum Window Scale shift factor needed for a 1 Gbps, 50 ms RTT link.',
        marks: 10,
        framework: '১) দুটি স্যাম্পলে ক্রমান্বয়ে EstRTT, DevRTT ও RTO → ২) BDP = B × RTT (বাইটে) → ৩) 65535 × 2^s ≥ BDP সমীকরণে s নির্ণয়',
        modelAnswer: `Step 1 (Sample 1: \`240 ms\`):
• \`EstRTT₁ = 0.875×200 + 0.125×240 = 175 + 30\` = **\`205 ms\`**
• \`DevRTT₁ = 0.75×20 + 0.25×∣240 − 200∣ = 15 + 10\` = **\`25 ms\`**
• \`RTO₁ = 205 + 4×25\` = ==\`305 ms\`==

Step 2 (Sample 2: \`180 ms\`):
• \`EstRTT₂ = 0.875×205 + 0.125×180 = 179.375 + 22.5\` = **\`201.875 ms\`**
• \`DevRTT₂ = 0.75×25 + 0.25×∣180 − 205∣ = 18.75 + 6.25\` = **\`25 ms\`**
• \`RTO₂ = 201.875 + 4×25\` = ==\`301.875 ms\`==

Step 3 (BDP & Window Scale for \`1 Gbps, 50 ms\`):
• BDP = 10^9 × 0.05 = 50,000,000 bits = [[50,000,000|8]] = **6,250,000 bytes** (≈ \`5.96 MiB\`).
• Need: \`65,535 × 2^s ≥ 6,250,000\` ⇒ \`2^s ≥ 95.37\`.
• \`2^6 = 64\` (কম!), \`2^7 = 128\` → \`65,535 × 128 = 8,388,480 B ≥ 6,250,000 B\` ✓
• Answer: Minimum Window Scale shift factor ==\`s = 7\`==.`
      },
      {
        q: 'Compare TCP and UDP across 6 architectural dimensions. Design an online banking core-transaction API vs a live video-conferencing app (justifying transport protocol choice for each). Finally, verify whether a received 4-word UDP payload+checksum set `{0x1234, 0x5678, 0x9ABC, 0xFBBF}` passes the 16-bit 1’s complement check.',
        marks: 15,
        framework: '১) ৬ মাত্রায় TCP বনাম UDP → ২) ব্যাংকিং (TCP+TLS) বনাম VoIP/ভিডিও (UDP+RTP) যুক্তি → ৩) ১৬-বিট চেকসাম যোগ ও end-around carry যাচাই',
        modelAnswer: `Step 1 (6 Architectural Dimensions):
1. **Connection**: TCP (3-Way HS) vs UDP (Connectionless).
2. **Reliability**: TCP (ACK/Retx/Ordering) vs UDP (Best-effort).
3. **Header**: TCP (\`20–60 B\`) vs UDP (\`8 B\`).
4. **Framing**: TCP (Byte-stream) vs UDP (Message-boundary preserved).
5. **Control**: TCP (\`rwnd + cwnd\`) vs UDP (None).
6. **Tuple**: TCP (4-tuple) vs UDP (2-tuple).

Step 2 (Protocol Design Justifications):
• **Core Banking Transaction API → TCP (HTTPS/TLS 1.3)**: একটিমাত্র ফান্ড ট্রান্সফার প্যাকেট হারানো, ডুপ্লিকেট বা ক্রমবিচ্যুত হওয়া অগ্রহণযোগ্য; সামান্য 1–2 RTT হ্যান্ডশেক বিলম্বের চেয়ে **নির্ভরযোগ্যতা ও সিকোয়েন্সড ডেলিভারি** অনেক বেশি গুরুত্বপূর্ণ।
• **Live Video-Conferencing → UDP (RTP/WebRTC)**: রিয়েল-টাইম কলিংয়ে **কম ল্যাটেন্সি (<150 ms)** ও **HoL Blocking-মুক্ত** স্ট্রিমিং জরুরি। একটি ভিডিও ফ্রেম হারালে তা রিট্রান্সমিট করে পরে দেখা অর্থহীন — পরের ফ্রেম সাথে সাথে দেখানোই শ্রেয়!

Step 3 (UDP 16-bit 1’s Complement Verification):
• \`0x1234 + 0x5678 = 0x68AC\`
• \`0x68AC + 0x9ABC = 0x10368\` → end-around carry \`1\`: \`0x0368 + 0x0001 = 0x0369\`
• Add received checksum \`0xFBBF\`: \`0x0369 + 0xFBBF = 0xFF28\`
• Since \`0xFF28 ≠ 0xFFFF\`, ==CORRUPTED (ERROR DETECTED — DROP!)==!
  (সঠিক চেকসাম হতো \`0xFFFF − 0x0369 = 0xFC96\`, কারণ \`0x0369 + 0xFC96 = 0xFFFF\`!)`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: Application Layer — DNS, HTTP/1.1–3, Email, FTP, SSH, SNMP & CDN
  // =========================================================================
  {
    id: 'it-net-ch6-application-dns-http-mail',
    title: 'Chapter 6: Application Layer — DNS, HTTP/1.1–3, Email, FTP, SSH, SNMP & CDN',
    textbook: 'Kurose & Ross (Ch. 2) • Forouzan (Ch. 25–28) • Tanenbaum (Ch. 7) • BB AP / Bank IT / BTCL / BCC / BUET CSE',
    basicsBn: 'ব্যবহারকারী সরাসরি যে লেয়ারের সাথে কাজ করে তা হলো **Application Layer**। এখানে **Client-Server** (যেমন Web, DNS, Bank API) ও **P2P** (BitTorrent) আর্কিটেকচারে প্রোটোকলগুলো চলে। ইন্টারনেটের ফোনবুক হলো **DNS** (Port `53`, Root → TLD → Authoritative), ওয়েবের ভাষা **HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC over UDP 443)**, ইমেইল সিস্টেমে **SMTP (`25/587`), POP3 (`110/995`), IMAP (`143/993`) ও SPF/DKIM/DMARC**, এবং অ্যাডমিনিস্ট্রেশনে **FTP (`21/20`), SSH (`22`), SNMP (`161/162`)**। পাশাপাশি আধুনিক ব্যাংকিং ও ক্লাউডে **REST vs GraphQL, Cookies/Sessions/JWT, CORS, CDN ও Reverse Proxy / Load Balancer** অত্যন্ত গুরুত্বপূর্ণ।',
    sections: [
      {
        heading: 'Application Architectures (Client-Server vs P2P) & Well-Known Service Ports',
        body: 'যেকোনো নেটওয়ার্ক অ্যাপ্লিকেশন ডিজাইনের প্রথম সিদ্ধান্ত হলো এটি **Client-Server** হবে নাকি **Peer-to-Peer (P2P)**। পাশাপাশি প্রতিটি সার্ভিসের Well-Known পোর্ট মুখস্থ রাখা সরকারি IT পরীক্ষার জন্য বাধ্যতামূলক।',
        bullets: [
          '**Client-Server Architecture**: একটি সর্বদা চালু (always-on) স্ট্যাটিক-IP **Server** থাকে; ক্লায়েন্টরা সরাসরি পরস্পরের সাথে কথা বলে না। বিশাল লোডে **Server Farm / Data Center** লাগে। ফাইল বিতরণ সময়: **`D_CS = max(N·F / u_s, F / d_min)`** (ক্লায়েন্ট সংখ্যা `N` বাড়লে সময় রৈখিকভাবে বাড়ে!)।',
          '**P2P Architecture**: সর্বদা-চালু সার্ভারের ওপর নির্ভরতা ন্যূনতম; প্রতিটি পিয়ার একইসাথে ক্লায়েন্ট ও সার্ভার (**Self-Scalability**)। ফাইল বিতরণ সময়: **`D_P2P = max(F / u_s, F / d_min, N·F / (u_s + Σu_i))`** (`N` বাড়লেও আপলোড ক্ষমতা `Σu_i` বাড়ে!)।',
          '**Hybrid Architecture**: অনেক আধুনিক সিস্টেম (যেমন Spotify, VoIP/WebRTC Signaling) ব্যবহারকারী খুঁজে পেতে কেন্দ্রীয় সার্ভার ও ডেটা আদান-প্রদানে P2P ব্যবহার করে।',
          '**Web ও Remote Access Ports**: `HTTP = 80`, `HTTPS = 443`, `HTTP/3 (QUIC) = UDP 443`, `SSH/SFTP = 22`, `Telnet = 23` (প্লেইনটেক্সট — অনিরাপদ!), `RDP = 3389`।',
          '**Infrastructure ও Mail Ports**: `DNS = 53 (UDP/TCP)`, `DHCP = 67 (Server) / 68 (Client)`, `NTP = 123`, `SMTP = 25 / 587 / 465`, `POP3 = 110 / 995`, `IMAP = 143 / 993`, `FTP = 21 (Ctrl) / 20 (Data)`, `SNMP = 161 (Query) / 162 (Trap)`।',
          '**TCP vs UDP নির্বাচন**: HTTP/1.1–2, SMTP, IMAP, POP3, FTP, SSH সবই নির্ভরযোগ্যতার জন্য **TCP** ব্যবহার করে; DNS (সাধারণ কোয়েরি), DHCP, SNMP, NTP, TFTP ও HTTP/3 (QUIC) ব্যবহার করে **UDP**।'
        ]
      },
      {
        heading: 'DNS Hierarchy, Recursive vs Iterative Resolution & Resource Records (Port 53)',
        body: '**DNS (Domain Name System)** হলো একটি বিশ্বব্যাপী বিতরণকৃত (distributed) ও হায়ারার্কিক্যাল ডেটাবেস যা মানুষের বোধগম্য ডোমেইন নাম (যেমন `bb.org.bd`) কে IP ঠিকানায় রূপান্তর করে।',
        diagram: 'fig-net-dns-http',
        bullets: [
          '**DNS হায়ারার্কি (৪ স্তর)**: (১) **Local DNS Resolver** (ISP/কর্পোরেট ক্যাশ সার্ভার — Client এখানে রিকোয়েস্ট পাঠায়); (২) **Root Servers (`.`)** (বিশ্বব্যাপী ১৩টি লজিক্যাল IPv4 ঠিকানা, Anycast-এ শত শত ফিজিক্যাল সার্ভার!); (৩) **TLD Servers** (`.com`, `.org`, `.bd`); (৪) **Authoritative Name Servers** (প্রতিষ্ঠানের নিজস্ব আসল রেকর্ড রাখে)।',
          '**Recursive বনাম Iterative Query**: ক্লায়েন্ট → Local Resolver সাধারণত **Recursive** (একটা উত্তর এনে দাও); আর Local Resolver → Root → TLD → Auth সাধারণত **Iterative** (পরের ঠিকানা রেফারাল দাও, Resolver নিজে ঘুরে আসে — Root-এর লোড কমে!)।',
          '**UDP 53 বনাম TCP 53**: সাধারণ DNS কোয়েরি ও উত্তর দ্রুত হওয়ায় **UDP 53** ব্যবহার করে। কিন্তু উত্তর **512 B** (EDNS0 ছাড়া) অতিক্রম করে truncated (`TC=1`) হলে, **DNSSEC** বড় সিগনেচারে এবং **Zone Transfer (AXFR)**-এ নির্ভরযোগ্যতার জন্য **TCP 53** ব্যবহৃত হয়!',
          '**মূল Resource Records (RR)**: **`A`** (ডোমেইন → IPv4), **`AAAA`** (ডোমেইন → IPv6), **`CNAME`** (Alias → Canonical নাম), **`MX`** (মেইল সার্ভার + priority; কম সংখ্যা = উচ্চ অগ্রাধিকার!), **`NS`** (Authoritative Name Server), **`PTR`** (Reverse DNS: IP → ডোমেইন), **`TXT`** (SPF/DKIM/DMARC ও ভেরিফিকেশন), **`SOA`** (জোন স্টার্ট/সিরিয়াল/TTL)।',
          '**DNS Caching ও TTL**: প্রতিটি রেকর্ডের সাথে **TTL (Time-to-Live)** সেকেন্ডে থাকে; ক্যাশ হিট হলে Root/TLD/Auth-এ না গিয়েই `<2 ms`-এ উত্তর মেলে! (হাই-ট্রাফিকে Negative Cachingও থাকে)।',
          '**DNS নিরাপত্তা ঝুঁকি**: **DNS Spoofing / Cache Poisoning** (ভুয়া IP ইনজেক্ট করা — প্রতিরক্ষা **DNSSEC** যা ডিজিটাল সিগনেচার দেয়), **DoH** (`DNS over HTTPS`, Port `443`) ও **DoT** (`DNS over TLS`, Port `853`)।'
        ]
      },
      {
        heading: 'HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC over UDP 443), Status Codes & Methods',
        body: 'ওয়েব প্রোটোকল **HTTP** হলো **Stateless** অ্যাপ্লিকেশন প্রোটোকল। পারফরম্যান্স বাড়াতে এটি HTTP/1.0 থেকে ধাপে ধাপে **HTTP/1.1, HTTP/2 এবং HTTP/3 (QUIC)**-এ বিবর্তিত হয়েছে।',
        bullets: [
          '**HTTP/1.0 বনাম HTTP/1.1**: HTTP/1.0 ছিল Non-Persistent (প্রতি অবজেক্টে নতুন TCP + `2 RTT`)। **HTTP/1.1** আনে **Persistent Connection (`Keep-Alive`)**, `Host` হেডার (একই IP-তে ভার্চুয়াল হোস্টিং) ও `Chunked Transfer` — কিন্তু টেক্সট-ভিত্তিক ও **Application-layer Head-of-Line (HoL) Blocking** থেকে যায়! (Pipelining বাস্তবে ব্যর্থ হয়)।',
          '**HTTP/2 (RFC 9113, TCP 443)**: **Binary Framing**, একটি একক TCP কানেকশনে **Multiplexed Streams** (অ্যাপ-লেয়ার HoL দূর!), **HPACK হেডার কমপ্রেশন**, ও Server Push (আধুনিক ব্রাউজারে deprecated)। **দুর্বলতা**: একটি TCP প্যাকেট হারালে সব স্ট্রিমই আটকে যায় (**Transport-layer TCP HoL Blocking!**)।',
          '**HTTP/3 (RFC 9114, QUIC over UDP 443)**: TCP বাদ দিয়ে **UDP-এর ওপর QUIC** চালায়! প্রতিটি স্ট্রিম স্বাধীন হওয়ায় **TCP HoL Blocking সম্পূর্ণ দূর** হয়! বিল্ট-ইন **TLS 1.3** দিয়ে প্রথম সংযোগ **1-RTT** ও পূর্বপরিচিত সার্ভারে **0-RTT**, এবং **Connection ID (CID)** থাকায় Wi-Fi → 4G বদলালেও (**Connection Migration**) কানেকশন ভাঙে না!',
          '**HTTP Methods (Idempotency & Safety)**: **Safe** (সার্ভার স্টেট বদলায় না): `GET`, `HEAD`, `OPTIONS`। **Idempotent** (একই রিকোয়েস্ট `N` বার পাঠালেও ফলাফল ১ বারের সমান): `GET`, `HEAD`, `PUT`, `DELETE`, `OPTIONS`। **Non-Idempotent**: **`POST`** (প্রতিবার নতুন রিসোর্স তৈরি করে!) ও `PATCH` (সাধারণত non-idempotent)।',
          '**HTTP Status Code Families (`1xx–5xx`)**: `1xx` Informational (`101 Switching Protocols`); `2xx` Success (`200 OK`, `201 Created`, `204 No Content`); `3xx` Redirection (`301 Moved Permanently`, `302 Found`, `304 Not Modified`); `4xx` Client Error (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `429 Too Many Requests`); `5xx` Server Error (`500 Internal Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout`)।',
          '**গুরুত্বপূর্ণ পার্থক্য**: **`401 Unauthorized`** মানে *Authentication বাকি/ব্যর্থ* ("তুমি কে তা জানি না"), আর **`403 Forbidden`** মানে *Authorization ব্যর্থ* ("তোমাকে চিনি, কিন্তু অনুমতি নেই!")।'
        ]
      },
      {
        heading: 'Web State, APIs & Browser Security: Cookies, Sessions, JWT, REST vs GraphQL & CORS',
        body: 'HTTP নিজে Stateless হওয়ায় ব্যবহারকারীকে চিনে রাখতে ও আধুনিক ব্যাংকিং/ওয়েব অ্যাপে নিরাপদ API চালাতে **Cookies, Sessions, JWT, REST/GraphQL এবং CORS** অপরিহার্য।',
        bullets: [
          '**Cookies vs Server-Side Sessions**: Cookie ব্রাউজারে সংরক্ষিত হয় (সর্বোচ্চ `~4 KB`) — নিরাপত্তা ফ্ল্যাগ: **`HttpOnly`** (JS/XSS থেকে লুকানো!), **`Secure`** (শুধু HTTPS), **`SameSite=Lax/Strict`** (CSRF প্রতিরোধ!)। **Session**-এ ব্রাউজার শুধু র‍্যান্ডম `SessionID` রাখে, আসল ডেটা সার্ভারে/Redis-এ থাকে (Stateful — যেকোনো মুহূর্তে revoke করা সহজ!)।',
          '**JWT (JSON Web Token)**: **Stateless** টোকেন যার ৩টি Base64URL অংশ ডট (`.`) দিয়ে যুক্ত: **`Header.Payload.Signature`** (যেমন `HS256` বা `RS256`)। **সতর্কতা**: JWT **Base64URL এনকোডেড — এনক্রিপ্টেড নয়!** (JWE ছাড়া Payload সবাই পড়তে পারে, তাই পাসওয়ার্ড বা PIN কখনো Payload-এ রাখা যাবে না!)। সার্ভারকে DB lookup করতে হয় না, কিন্তু মেয়াদের আগে **Revoke** করা কঠিন (Blacklist/short expiry লাগে)।',
          '**REST API নীতিমালা**: রিসোর্স-ভিত্তিক URL (`/accounts/101`), HTTP verbs (`GET/POST/PUT/DELETE`), **Stateless**, ক্যাশেবল JSON/XML। সমস্যা: **Over-fetching** (অপ্রয়োজনীয় ফিল্ড আসা) ও **Under-fetching** (একাধিক রাউন্ড-ট্রিপ API কল)।',
          '**GraphQL**: একটিই endpoint (`/graphql`), ক্লায়েন্ট ঠিক যেসব ফিল্ড চায় শুধু সেগুলোই কোয়েরি করে আনে (**Over/Under-fetching সমাধান!**)। অসুবিধা: HTTP GET caching জটিল এবং গভীর নেস্টেড কোয়েরিতে DoS ঝুঁকি (Query Depth Limiting লাগে)।',
          '**CORS (Cross-Origin Resource Sharing)**: ব্রাউজারের **Same-Origin Policy** (`Protocol + Domain + Port` সমান হতে হবে!) ভিন্ন অরিজিনে API কল আটকায়। সার্ভার **`Access-Control-Allow-Origin`** হেডার দিয়ে অনুমতি দেয়; নন-সিম্পল রিকোয়েস্টে (`PUT`, `Authorization` হেডার) ব্রাউজার আগে একটি **`OPTIONS` Preflight** পাঠায়!',
          '**সতর্কতা (API Security)**: CORS শুধুমাত্র **ব্রাউজার** প্রয়োগ করে — `curl` বা Postman CORS মানে না! তাই ব্যাকএন্ড অথেন্টিকেশন ও অথোরাইজেশন কখনোই CORS-এর ওপর ছাড়া যাবে না।'
        ]
      },
      {
        heading: 'Electronic Mail Architecture: SMTP (25/587), POP3 (110/995), IMAP (143/993), MIME & SPF/DKIM/DMARC',
        body: 'ইমেইল একটি **Store-and-Forward** অ্যাসিঙ্ক্রোনাস সিস্টেম যেখানে **Push** প্রোটোকল (**SMTP**) ও **Pull** প্রোটোকল (**POP3/IMAP**) একসাথে কাজ করে।',
        bullets: [
          '**SMTP (Simple Mail Transfer Protocol — Push)**: প্রেরকের MUA → Mail Server এবং Mail Server → Mail Server মেইল **পাঠানোর** (Push) প্রোটোকল। পোর্ট **`25`** (সার্ভার-টু-সার্ভার রিলে), **`587`** (Submission + STARTTLS — আধুনিক ক্লায়েন্টের মান!), **`465`** (Implicit SMTPS)। মূলত 7-bit ASCII টেক্সট।',
          '**POP3 (`110` / TLS `995`) — Download & Delete**: ক্লায়েন্ট সার্ভার থেকে মেইল ডাউনলোড করে এবং সাধারণত সার্ভার থেকে মুছে ফেলে। **একাধিক ডিভাইসে ফোল্ডার/রিড স্ট্যাটাস সিঙ্ক হয় না!**',
          '**IMAP (`143` / TLS `993`) — Server-Side Sync**: মেইল সার্ভারেই থাকে; ফোল্ডার, read/unread/flagged স্ট্যাটাস ও আংশিক ডাউনলোড **সব ডিভাইসে (মোবাইল/ল্যাপটপ) সিঙ্ক** থাকে। আধুনিক কর্পোরেট মেইলে IMAP ব্যবহৃত হয়।',
          '**MIME (Multipurpose Internet Mail Extensions)**: SMTP-এর 7-bit ASCII সীমা ভেঙে ছবি, PDF, বাংলা/UTF-8 টেক্সট ও অ্যাটাচমেন্ট পাঠাতে **Base64** / Quoted-Printable এনকোডিং ও `Content-Type` হেডার যুক্ত করে।',
          '**SPF & DKIM (ইমেইল স্পুফিং প্রতিরোধ)**: **SPF** (DNS `TXT` রেকর্ড) ঘোষণা করে কোন IP ঠিকানাগুলো ওই ডোমেইনের হয়ে মেইল পাঠাতে অনুমোদিত। **DKIM** মেইলের হেডার ও বডিতে **ক্রিপ্টোগ্রাফিক ডিজিটাল সিগনেচার** জুড়ে দেয় (পাবলিক কী DNS `TXT`-এ থাকে!)।',
          '**DMARC (Policy & Alignment)**: SPF ও DKIM যাচাইয়ের ফলাফলের ওপর ভিত্তি করে রিসিভার কী করবে তা নির্ধারণ করে (**`none` / `quarantine` / `reject`**) এবং `From` ডোমেইনের **Alignment** নিশ্চিত করে!'
        ]
      },
      {
        heading: 'File Transfer & Network Ops: FTP (21/20 Active vs Passive), SSH (22), SNMP (161/162), CDN & Load Balancers',
        body: 'এন্টারপ্রাইজ নেটওয়ার্ক পরিচালনা ও হাই-অ্যাভেইলেবিলিটি ওয়েব আর্কিটেকচারে **FTP, SSH, SNMP, Reverse Proxy, Load Balancer এবং CDN** মূল স্তম্ভ হিসেবে কাজ করে।',
        bullets: [
          '**FTP (File Transfer Protocol — Out-of-Band)**: দুটি আলাদা TCP কানেকশন — **Control = Port `21`** (কমান্ড/লগইন, প্লেইনটেক্সট!), **Data = Port `20`** (ফাইল ট্রান্সফার)। নিরাপদ বিকল্প: **SFTP** (SSH-এর ওপর `Port 22`) এবং **FTPS** (FTP + TLS)।',
          '**FTP Active vs Passive Mode**: **Active Mode**-এ *সার্ভার* নিজের `Port 20` থেকে ক্লায়েন্টের র‍্যান্ডম পোর্টে সংযোগ করে (ক্লায়েন্ট NAT/Firewall ব্লক করে!)। **Passive Mode (PASV)**-এ *ক্লায়েন্টই* সার্ভারের জানানো র‍্যান্ডম উচ্চ পোর্টে ডেটা সংযোগ শুরু করে — **ফায়ারওয়াল-বান্ধব!**',
          '**SSH (`Port 22`)**: Telnet (`23`)-এর নিরাপদ বিকল্প; এন্ড-টু-এন্ড এনক্রিপ্টেড রিমোট লগইন, পাবলিক-কী অথেন্টিকেশন, **SCP/SFTP** এবং নিরাপদ **Port Forwarding / Tunneling** দেয়।',
          '**SNMP (`161` / `162` UDP)**: নেটওয়ার্ক ডিভাইস (রাউটার/সুইচ/সার্ভার) মনিটরিং প্রোটোকল। **Manager → Agent** পোলিং (`GET/SET`) = **`UDP 161`**; **Agent → Manager** জরুরি অ্যালার্ট (**Trap**) = **`UDP 162`**! **SNMPv3** এনক্রিপশন ও অথেন্টিকেশন দেয় (v1/v2c কমিউনিটি স্ট্রিং প্লেইনটেক্সট)।',
          '**Forward Proxy vs Reverse Proxy / Load Balancer**: **Forward Proxy** *ক্লায়েন্টের* সামনে থাকে (IP লুকায়, আউটবাউন্ড ফিল্টার/ক্যাশ)। **Reverse Proxy** *সার্ভারের* সামনে থাকে (TLS termination, caching, WAF, **Load Balancing** — Round Robin, Least Connections, IP Hash, L4 TCP vs L7 HTTP!)।',
          '**CDN (Content Delivery Network)**: বিশ্বব্যাপী Edge PoP (Point of Presence) সার্ভারে স্ট্যাটিক/ক্যাশেবল কনটেন্ট (ছবি, JS/CSS, ভিডিও) রেখে ব্যবহারকারীর নিকটতম সার্ভার থেকে ডেলিভারি দেয় — **ল্যাটেন্সি কমায়, Origin ব্যান্ডউইথ বাঁচায় ও DDoS শোষণ করে!**'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 6.1: Core Application Layer Protocols & Well-Known Port Matrix',
        headers: ['Protocol', 'Port(s)', 'Transport', 'Encrypted?', 'Core Purpose'],
        rows: [
          ['HTTP / HTTPS', '80 / 443', 'TCP', 'No / Yes (TLS)', 'Web request-response (HTTP/1.1, 2)'],
          ['HTTP/3 (QUIC)', '443', 'UDP', 'Yes (TLS 1.3 built-in)', 'Multiplexed, zero-TCP-HoL web'],
          ['DNS', '53', 'UDP (TCP >512B)', 'No (DoT 853, DoH 443)', 'Domain name ↔ IP resolution'],
          ['SMTP', '25 / 587 / 465', 'TCP', 'STARTTLS (587) / SSL', 'Email Push (relay & submission)'],
          ['POP3 / POP3S', '110 / 995', 'TCP', 'No / Yes (TLS)', 'Email Pull (download & delete)'],
          ['IMAP / IMAPS', '143 / 993', 'TCP', 'No / Yes (TLS)', 'Email Pull (multi-device sync)'],
          ['FTP', '21 (Ctrl) / 20 (Data)', 'TCP', 'No (use SFTP/FTPS)', 'Out-of-band file transfer'],
          ['SSH / SFTP', '22', 'TCP', 'Yes', 'Secure shell, file transfer, tunnel'],
          ['DHCP', '67 (Srv) / 68 (Cli)', 'UDP', 'No', 'Dynamic IP / subnet / DNS assign'],
          ['SNMP', '161 (Poll) / 162 (Trap)', 'UDP', 'v3 only (v1/v2c plain)', 'Network monitoring & alerts']
        ]
      },
      {
        title: 'Table 6.2: Key DNS Record Types & HTTP Status Code Families',
        headers: ['Code / Record', 'Category', 'Exact Meaning', 'Practical / Exam Example'],
        rows: [
          ['A / AAAA', 'DNS RR', 'Hostname → IPv4 / IPv6', 'www.bb.org.bd → 203.x.x.x / 2001:db8::1'],
          ['CNAME', 'DNS RR', 'Alias → Canonical hostname', 'shop.x.com → x.cdn.net (no apex!)'],
          ['MX', 'DNS RR', 'Mail exchanger + priority', 'Lower number = higher priority (10 > 20)'],
          ['NS / SOA', 'DNS RR', 'Auth server / Zone metadata', 'Serial number, refresh, negative TTL'],
          ['PTR / TXT', 'DNS RR', 'Reverse IP→Name / Text data', 'Anti-spam SPF, DKIM public key, DMARC'],
          ['200 / 201 / 204', 'HTTP 2xx', 'OK / Created / No Content', 'POST success returns 201 Created'],
          ['301 / 302 / 304', 'HTTP 3xx', 'Perm / Temp Redirect / Cached', '304 saves bandwidth (If-None-Match)'],
          ['400 / 401 / 403', 'HTTP 4xx', 'Bad Req / Unauth / Forbidden', '401 = login needed; 403 = no permission'],
          ['404 / 429', 'HTTP 4xx', 'Not Found / Too Many Req', '429 signals API rate-limit hit'],
          ['500 / 502 / 503 / 504', 'HTTP 5xx', 'Server / Bad GW / Down / Timeout', '502 = upstream crashed; 504 = upstream slow']
        ]
      },
      {
        title: 'Table 6.3: HTTP/1.1 vs HTTP/2 vs HTTP/3 & Email/API Comparison',
        headers: ['Feature', 'HTTP/1.1', 'HTTP/2', 'HTTP/3 (QUIC)'],
        rows: [
          ['Transport Protocol', 'TCP (80 / 443)', 'TCP (443, TLS)', 'UDP (443, QUIC)'],
          ['Wire Format', 'Plain text', 'Binary framing', 'Binary framing'],
          ['Multiplexing', 'No (serial / 6 conns)', 'Yes (1 TCP conn)', 'Yes (independent streams)'],
          ['App-Layer HoL Block', 'Yes (severe)', 'Solved', 'Solved'],
          ['TCP-Layer HoL Block', 'Yes', 'Still YES (1 pkt blocks all)', 'Solved (per-stream loss!)'],
          ['Header Compression', 'None (repeated ASCII)', 'HPACK', 'QPACK (no HoL dep.)'],
          ['Handshake RTT (New)', '1 TCP + 1–2 TLS = 2–3 RTT', '1 TCP + 1–2 TLS = 2–3 RTT', '1-RTT (0-RTT resumed!)'],
          ['Connection Migration', 'Breaks on IP change', 'Breaks on IP change', 'Survives via Connection ID'],
          ['Encryption Default', 'Optional (HTTPS rec.)', 'De-facto mandatory (TLS)', 'Strictly mandatory (TLS 1.3)']
        ]
      }
    ],
    formulas: [
      { name: 'Non-Persistent HTTP Latency (serial)', eq: 'T = RTT_DNS + 2 × (1 + N) × RTT_HTTP', note: '1 base HTML + N objects; each needs TCP HS + GET' },
      { name: 'Non-Persistent HTTP (P parallel conns)', eq: 'T = RTT_DNS + 2·RTT_HTTP + 2·⌈[[N|P]]⌉·RTT_HTTP', note: 'HTML first, then N objects in batches of P' },
      { name: 'Persistent HTTP (no pipelining)', eq: 'T = RTT_DNS + (2 + N) × RTT_HTTP', note: '1 TCP HS + 1 HTML + N serial object RTTs' },
      { name: 'Persistent HTTP (with pipelining)', eq: 'T = RTT_DNS + 3 × RTT_HTTP', note: '1 TCP HS + 1 HTML + 1 RTT for all N objects' },
      { name: 'Expected DNS Lookup Latency', eq: 'E[T_DNS] = p_hit × T_local + (1 − p_hit) × (T_local + T_iter)', note: 'T_iter = RTT_Root + RTT_TLD + RTT_Auth' },
      { name: 'Client-Server Distribution Time', eq: 'D_CS ≥ max([[N × F|u_s]], [[F|d_min]])', note: 'Scales linearly with clients N' },
      { name: 'P2P Distribution Time', eq: 'D_P2P ≥ max([[F|u_s]], [[F|d_min]], [[N × F|u_s + Σu_i]])', note: 'Peers contribute upload bandwidth Σu_i' },
      { name: 'CDN Average Access Latency', eq: 'T_avg = h × T_edge + (1 − h) × T_origin', note: 'h = cache hit ratio (0 ≤ h ≤ 1)' },
      { name: 'CDN Origin Traffic Offload', eq: 'R_origin = (1 − h) × R_total   |   Saved = h × R_total', note: 'h = 0.85 cuts origin egress by 85%' },
      { name: 'Base64 Encoding Expansion (MIME/JWT)', eq: 'Encoded Size = 4 × ⌈[[Raw Bytes|3]]⌉ ≈ 1.33 × Raw Bytes', note: '3 bytes (24 bits) become 4 ASCII chars' }
    ],
    workedExamples: [
      {
        title: 'Example 6.1: Non-Persistent vs Persistent HTTP Latency (with DNS Lookup)',
        problem: 'A webpage has 1 base HTML file and `N = 9` referenced images (neglect transmission time). If `RTT_DNS = 40 ms` and `RTT_HTTP = 20 ms`, calculate total load time for: (a) Non-persistent serial, (b) Non-persistent with `P = 5` parallel connections, (c) Persistent without pipelining, and (d) Persistent with pipelining.',
        steps: `Given: \`N = 9\` images (total 10 objects), \`RTT_DNS = 40 ms\`, \`RTT_HTTP = 20 ms\`.

Step 1 (a — Non-Persistent, Serial):
\`T = 40 + 2 × (1 + 9) × 20 = 40 + 400\` = ==\`440 ms\`==

Step 2 (b — Non-Persistent, \`P = 5\` Parallel Connections):
• HTML first: \`2 × 20 = 40 ms\`
• 9 images in ⌈[[9|5]]⌉ = 2 batches: \`2 × (2 × 20) = 80 ms\`
\`T = 40 + 40 + 80\` = ==\`160 ms\`==

Step 3 (c — Persistent, Without Pipelining):
• DNS (\`40\`) + TCP HS (\`20\`) + HTML (\`20\`) + 9 images serial (\`9 × 20 = 180\`)
\`T = 40 + (2 + 9) × 20 = 40 + 220\` = ==\`260 ms\`==

Step 4 (d — Persistent, With Pipelining):
• DNS (\`40\`) + TCP HS (\`20\`) + HTML (\`20\`) + all 9 images in 1 RTT (\`20\`)
\`T = 40 + 3 × 20 = 40 + 60\` = ==\`100 ms\`==

Answer: (a) \`440 ms\`, (b) \`160 ms\`, (c) \`260 ms\`, (d) ==\`100 ms\`== (4.4× faster than serial!).`,
        shortcut: 'ভালোভাবে খেয়াল করো: Non-persistent-এ **প্রতি অবজেক্টে `2 RTT`** (TCP + GET), Persistent-এ শুরুতে TCP `1 RTT` + প্রতি অবজেক্টে `1 RTT` (pipelining হলে সব অবজেক্ট মিলে মাত্র `1 RTT`)!'
      },
      {
        title: 'Example 6.2: Iterative DNS Expected Lookup Latency with Caching',
        problem: 'A corporate DNS resolver has cache hit ratio `p_hit = 0.80` with local RTT `2 ms`. On a cache miss, it performs iterative queries to Root (`40 ms`), TLD (`60 ms`), and Authoritative (`80 ms`) servers. Find the average DNS lookup latency.',
        diagram: 'fig-net-dns-http',
        steps: `Given: \`p_hit = 0.80\`, \`p_miss = 0.20\`, \`T_local = 2 ms\`, \`RTT_Root = 40 ms\`, \`RTT_TLD = 60 ms\`, \`RTT_Auth = 80 ms\`.

Step 1 (Cache-Miss Total Iterative Delay):
\`T_iter = 40 + 60 + 80 = 180 ms\`
Total miss delay = \`T_local + T_iter = 2 + 180 = 182 ms\`.

Step 2 (Expected DNS Lookup Time):
\`E[T_DNS] = (0.80 × 2) + (0.20 × 182)\`
= \`1.6 + 36.4\`
= ==\`38.0 ms\`==

(ক্যাশ না থাকলে লাগত \`182 ms\` — মাত্র 80% ক্যাশ হিট ল্যাটেন্সি **79.1%** কমিয়ে দিয়েছে!)

Answer: Expected DNS latency = ==\`38.0 ms\`==.`,
        shortcut: 'সরাসরি লেখো: `E[T] = T_local + p_miss × (sum of external RTTs) = 2 + 0.20 × 180 = 38 ms`!'
      },
      {
        title: 'Example 6.3: Client-Server vs P2P Minimum File Distribution Time',
        problem: 'A server wants to distribute a `F = 15 Gbits` (`15,000 Mbits`) software update to `N = 100` clients. Server upload rate `u_s = 30 Mbps`, every client has download rate `d_i = 2 Mbps`, and upload rate `u_i = 1 Mbps`. Compare `D_CS` and `D_P2P`.',
        steps: `Given: \`F = 15,000 Mbits\`, \`N = 100\`, \`u_s = 30 Mbps\`, \`d_min = 2 Mbps\`, \`u_i = 1 Mbps\`.

Step 1 (Client-Server Minimum Time \`D_CS\`):
• Server upload bound: [[N × F|u_s]] = [[100 × 15,000|30]] = 50,000 s
• Slowest client download bound: [[F|d_min]] = [[15,000|2]] = 7,500 s
\`D_CS = max(50,000, 7,500)\` = ==\`50,000 s\`== (≈ \`13.89 hours\`)

Step 2 (P2P Minimum Time \`D_P2P\`):
• Server sends ≥1 copy: [[F|u_s]] = [[15,000|30]] = 500 s
• Slowest client downloads: [[F|d_min]] = [[15,000|2]] = 7,500 s
• Total system upload (\`u_s + Σu_i = 30 + 100×1 = 130 Mbps\`):
  [[N × F|u_s + Σu_i]] = [[1,500,000|130]] ≈ 11,538.46 s
\`D_P2P = max(500, 7,500, 11,538.46)\` ≈ ==\`11,538.5 s\`== (≈ \`3.21 hours\`)

Speedup: [[50,000|11,538.46]] ≈ ==4.33× faster==!`,
        shortcut: 'ক্লায়েন্ট `N` অনেক বড় হলে Client-Server-এ সার্ভার আপলোড (`NF/u_s`) বটলনেক হয়; P2P-তে সব পিয়ার মিলে আপলোড করায় সময় কমে প্রায় `1 / (1 + N·u_i/u_s)` গুণ!'
      },
      {
        title: 'Example 6.4: CDN Edge Cache Offload, Latency Reduction & Origin Savings',
        problem: 'A news portal serves `100 req/s` of average size `500 KB` (`4 Mb`). Origin RTT is `120 ms` and CDN edge RTT is `15 ms`. With a cache hit ratio `h = 0.85`, find (a) average user latency, (b) origin egress bandwidth, and (c) percentage reduction in latency and origin load.',
        steps: `Given: \`R = 100 req/s\`, object = \`4 Mb\`, \`T_origin = 120 ms\`, \`T_edge = 15 ms\`, \`h = 0.85\`.

Step 1 (Average User Latency):
\`T_avg = (0.85 × 15) + (0.15 × 120) = 12.75 + 18.0\` = ==\`30.75 ms\`==
Latency reduction = [[120 − 30.75|120]] × 100% = ==74.38%==

Step 2 (Origin Bandwidth & Savings):
• Total traffic without CDN: \`100 × 4 Mbps = 400 Mbps\`
• Origin traffic with CDN: \`(1 − 0.85) × 400 Mbps = 0.15 × 400\` = ==\`60 Mbps\`==
• Bandwidth saved: \`400 − 60 = 340 Mbps\` (==\`85%\`== origin offload!)

Answer: (a) \`30.75 ms\`, (b) \`60 Mbps\`, (c) ==\`74.38%\` latency saved, \`85%\` origin load saved==.`,
        shortcut: 'মনে রাখো: `Origin Load = (1 − h) × Total Load` — হিট রেশিও 85% মানেই 85% অরিজিন লোড গায়েব!'
      },
      {
        title: 'Example 6.5: Base64 Encoding Overhead in MIME Email Attachments & JWT Tokens',
        problem: 'A user emails a `3 MB` (`3,145,728 bytes`) PDF attachment via SMTP using MIME Base64 encoding, and a web API encodes a `90-byte` JSON payload (and `36-byte` header, `32-byte` HMAC-SHA256 signature) as a JWT. Calculate the encoded sizes.',
        steps: `Formula: Base64 Size = 4 × ⌈[[Raw Bytes|3]]⌉ (every 3 raw bytes → 4 ASCII chars).

Step 1 (MIME Attachment — \`3,145,728 bytes\`):
Since \`3,145,728 / 3 = 1,048,576\` (exact integer!):
\`Base64 Size = 4 × 1,048,576 = 4,194,304 bytes\` = ==\`4 MB\`== (**+33.33% overhead!**)
(SMTP-এর পুরোনো RFC সীমায় প্রতি ৭৬ অক্ষরে \`CRLF\` দিলে আরও ~2.6% বেড়ে ~\`4.10 MB\` হয়!)

Step 2 (JWT Token — \`Header.Payload.Signature\`):
• Header (\`36 B\`): \`4 × ⌈36/3⌉ = 48 chars\`
• Payload (\`90 B\`): \`4 × ⌈90/3⌉ = 120 chars\`
• Signature (\`32 B\`): \`4 × ⌈32/3⌉ = 4 × 11 = 44 chars\` (unpadded Base64URL drops 1 \`=\` → \`43 chars\`)
• Total JWT (with 2 dots \`.\`): \`48 + 1 + 120 + 1 + 43\` = ==\`213 chars (bytes)\`==

Answer: Attachment = ==\`4 MB (+33.3%)\`==; JWT = ==\`213 bytes\`==.`,
        shortcut: 'Base64 মানেই **৪/৩ গুণ** (~+33% সাইজ বৃদ্ধি)! তাই ৩ MB ফাইল ইমেইলে পাঠালে ৪ MB হয়!'
      }
    ],
    setterTraps: [
      'HTTP/3 ট্রান্সপোর্ট ফাঁদ: HTTP/1.1 ও HTTP/2 চলে **TCP**-এর ওপর, কিন্তু **HTTP/3 (QUIC)** চলে **UDP Port 443**-এর ওপর! (TCP নয়!) — এটি আধুনিক BB AP ও BUET CSE পরীক্ষায় সবচেয়ে ট্রেন্ডিং প্রশ্ন।',
      '401 বনাম 403 ফাঁদ: `401 Unauthorized` মানে লগইন/অথেন্টিকেশন হয়নি; **`403 Forbidden`** মানে লগইন ঠিক আছে কিন্তু **পারমিশন/অথোরাইজেশন নেই**!',
      'POST বনাম PUT Idempotency ফাঁদ: `GET, HEAD, PUT, DELETE, OPTIONS` হলো **Idempotent**; কিন্তু **`POST` Idempotent নয়** (দুইবার কল করলে দুটি অর্ডার বা দুটি ব্যাংক পেমেন্ট তৈরি হতে পারে — তাই পেমেন্টে `Idempotency-Key` লাগে!)।',
      'JWT এনক্রিপ্টেড নয় ফাঁদ: সাধারণ JWT (JWS) কেবল **Base64URL এনকোডেড ও ডিজিটালি সাইনড** — যে কেউ `jwt.io` দিয়ে Payload পড়ে ফেলতে পারে! এটি কেবল Integrity নিশ্চিত করে, Confidentiality নয়।',
      'POP3 বনাম IMAP এবং SMTP Push/Pull ফাঁদ: **SMTP** কেবল মেইল **পাঠানোর (Push)** জন্য (রিসিভিং ক্লায়েন্টে নয়!); ক্লায়েন্টে মেইল আনতে **POP3 (`110`, download & delete)** অথবা **IMAP (`143`, server-sync)** লাগে।',
      'FTP Active vs Passive পোর্ট ফাঁদ: Active Mode-এ ডেটা কানেকশন *সার্ভার* শুরু করে (`Port 20` → ক্লায়েন্ট), যা NAT/Firewall আটকায়; Passive Mode-এ ডেটা কানেকশন **ক্লায়েন্ট** শুরু করে সার্ভারের জানানো উচ্চ পোর্টে!'
    ],
    uncommonFramework: 'যেকোনো আনকমন Application Layer লিখিত প্রশ্নে ৫-ধাপের নিরাপদ উত্তর ফ্রেমওয়ার্ক:\n১) প্রোটোকলের **Port + Transport (TCP/UDP) + Stateful/Stateless** পরিচয় প্রথম লাইনেই স্পষ্ট করো।\n২) ল্যাটেন্সি হিসাব প্রশ্নে ধাপ ভেঙে দেখাও: `DNS RTT → TCP HS (1 RTT) → TLS HS (1–2 RTT) → App Req/Res` — কোনোটিই বাদ দেবে না!\n৩) ওয়েব প্রোটোকল তুলনায় সর্বদা **App-layer HoL বনাম Transport-layer (TCP) HoL**, **HPACK/QPACK**, ও **Connection Migration** তুলে ধরো।\n৪) ইমেইল সিকিউরিটি প্রশ্নে `SMTP (Push) + IMAP/POP3 (Pull) + MIME (Base64)` এর সাথে **SPF (IP list) → DKIM (Signature) → DMARC (Policy)** চেইনটি অবশ্যই লেখো।\n৫) স্কেলেবিলিটি আর্কিটেকচার প্রশ্নে `CDN (edge cache) → WAF/Reverse Proxy (TLS) → Load Balancer → Stateless API (JWT) → Redis Session/DB` পাইপলাইন আঁকো।',
    mcqs: [
      {
        q: 'Which transport protocol and default port does HTTP/3 (QUIC) use?',
        options: ['TCP 80', 'TCP 443', 'UDP 443', 'UDP 80'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'HTTP/3 TCP-এর Head-of-Line Blocking দূর করতে **QUIC** প্রোটোকলের মাধ্যমে ==`UDP 443`== ব্যবহার করে!'
      },
      {
        q: 'Which DNS resource record maps an IP address back to a domain name (Reverse DNS lookup)?',
        options: ['A', 'AAAA', 'CNAME', 'PTR'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`A` (Name→IPv4), `AAAA` (Name→IPv6), `CNAME` (Alias), এবং **==`PTR`==** (IP→Domain Reverse DNS Lookup)।'
      },
      {
        q: 'When does DNS use TCP port 53 instead of UDP port 53?',
        options: ['For all queries worldwide', 'For Zone Transfers (AXFR) and responses exceeding 512 bytes (truncated)', 'Only for AAAA records', 'Only during DHCP lease renewal'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সাধারণ DNS কোয়েরি `UDP 53`-এ চলে; কিন্তু **Zone Transfer (AXFR)** ও **512 B-এর বড় উত্তর** (TC=1 ফ্ল্যাগ সেট হলে) ==`TCP 53`== ব্যবহার করে!'
      },
      {
        q: 'Which HTTP method is NOT idempotent?',
        options: ['GET', 'PUT', 'DELETE', 'POST'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`GET, PUT, DELETE` একাধিকবার কল করলেও সার্ভারের চূড়ান্ত অবস্থা একই থাকে (Idempotent), কিন্তু **==`POST`==** প্রতিবার নতুন রিসোর্স তৈরি করে!'
      },
      {
        q: 'An authenticated bank user tries to access an admin-only endpoint and is denied. Which HTTP status code should the server return?',
        options: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '502 Bad Gateway'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`401` মানে পরিচয় জানা নেই (লগইন বাকি), আর লগইন থাকা সত্ত্বেও **অনুমতি না থাকলে** ==`403 Forbidden`== রিটার্ন করে!'
      },
      {
        q: 'Which email protocol synchronizes folders and read/unread flags across multiple devices by keeping messages on the server?',
        options: ['SMTP', 'POP3', 'IMAP', 'MIME'],
        ans: 2,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: 'POP3 মেইল ডাউনলোড করে ডিলিট করে দেয়; **==`IMAP` (Port 143 / IMAPS 993)==** সার্ভারেই মেইল রেখে সব ডিভাইসে ফোল্ডার ও স্ট্যাটাস সিঙ্ক করে।'
      },
      {
        q: 'What are the standard TCP ports for FTP Control and FTP Data (Active mode)?',
        options: ['20 (Control) and 21 (Data)', '21 (Control) and 20 (Data)', '22 (Control) and 23 (Data)', '21 (Control) and 22 (Data)'],
        ans: 1,
        tag: 'BCC',
        examTag: 'BCC',
        exp: 'FTP Out-of-Band প্রোটোকল: ==`Port 21` (Control)== এবং ==`Port 20` (Data)==!'
      },
      {
        q: 'Why is Passive (PASV) FTP preferred over Active FTP when the client is behind a NAT/Firewall?',
        options: ['Passive FTP encrypts all passwords automatically', 'In Passive mode, the client initiates both control and data connections outward', 'Passive mode uses UDP instead of TCP', 'Passive mode uses only Port 22'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Active মোডে সার্ভার বাইরে থেকে ক্লায়েন্টের পোর্টে কানেক্ট করে যা ফায়ারওয়াল ব্লক করে; কিন্তু **Passive মোডে ক্লায়েন্টই উভয় কানেকশন আউটওয়ার্ড শুরু করে**!'
      },
      {
        q: 'Which SNMP port does an Agent use to send unsolicited asynchronous Trap alerts to the Manager?',
        options: ['UDP 161', 'UDP 162', 'TCP 161', 'UDP 514'],
        ans: 1,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: 'Manager → Agent পোলিং (`GET/SET`) = `UDP 161`; Agent → Manager জরুরি **Trap** অ্যালার্ট = ==`UDP 162`==!'
      },
      {
        q: 'Which statement about standard JWT (JSON Web Token, JWS) is TRUE?',
        options: ['Its payload is encrypted by default with AES-256', 'Its payload is Base64URL encoded (readable by anyone) and cryptographically signed', 'It requires a database lookup on every request', 'It cannot contain an expiration claim (exp)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সাধারণ JWT কেবল **==Base64URL এনকোডেড এবং সাইনড==** (`Header.Payload.Signature`) — এনক্রিপ্টেড নয়! তাই এতে পাসওয়ার্ড রাখা যাবে না।'
      },
      {
        q: 'Which cookie attribute specifically prevents client-side JavaScript (e.g., XSS attacks) from reading the session cookie?',
        options: ['Secure', 'HttpOnly', 'SameSite', 'Domain'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`Secure` মানে শুধু HTTPS; `SameSite` CSRF আটকায়; এবং `document.cookie` (XSS) থেকে লুকাতে ==`HttpOnly`== ফ্ল্যাগ লাগে!'
      },
      {
        q: 'What is the primary role of DMARC in email authentication?',
        options: ['Encrypts email attachments with Base64', 'Defines receiver policy (none/quarantine/reject) and alignment based on SPF & DKIM', 'Replaces SMTP port 25 with port 110', 'Compresses email headers like HPACK'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'SPF অনুমোদিত IP জানায়, DKIM সিগনেচার যাচাই করে, আর **==DMARC==** তাদের ফলাফলে `none/quarantine/reject` নীতি ও ডোমেইন Alignment কার্যকর করে!'
      },
      {
        q: 'In HTTP/2 over a single TCP connection, what major performance limitation still remains?',
        options: ['No header compression', 'Transport-layer (TCP) Head-of-Line Blocking on packet loss', 'No support for HTTPS', 'Only 1 request allowed per minute'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'HTTP/2 অ্যাপ-লেয়ার HoL দূর করলেও একটি একক TCP স্ট্রিম চলায় একটি প্যাকেট হারালে সব স্ট্রিম আটকে যায় (**==TCP Head-of-Line Blocking==**) — যা HTTP/3 (QUIC) সমাধান করে!'
      },
      {
        q: 'A webpage has 1 HTML file and 4 images. Ignoring DNS and transmission time, how many RTTs does Persistent HTTP WITHOUT pipelining take?',
        options: ['3 RTT', '5 RTT', '6 RTT', '10 RTT'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'TCP HS (`1`) + HTML (`1`) + ৪টি ইমেজ (`4`) = `2 + 4` = ==6 RTT==! (Pipelining থাকলে `3 RTT`, Non-persistent serial হলে `10 RTT`)।'
      },
      {
        q: 'In a DNS MX record, two mail servers are listed: mail1 (priority 10) and mail2 (priority 20). Which server is tried first?',
        options: ['mail2 (higher number)', 'mail1 (lower number)', 'Both simultaneously in round-robin', 'Whichever has the shorter domain name'],
        ans: 1,
        tag: 'BCC',
        examTag: 'BCC',
        exp: 'DNS `MX` রেকর্ডে **কম priority সংখ্যা = উচ্চ অগ্রাধিকার!** তাই ==`mail1 (priority 10)`== আগে চেষ্টা করা হবে।'
      },
      {
        q: 'How does GraphQL primarily solve the REST API problems of over-fetching and under-fetching?',
        options: ['By replacing TCP with UDP', 'By allowing clients to specify the exact fields they need in a single query endpoint', 'By disabling JSON serialization', 'By encrypting all URLs automatically'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'GraphQL একটি `/graphql` এন্ডপয়েন্টে ক্লায়েন্টকে ==নিজের প্রয়োজনমতো ঠিক নির্দিষ্ট ফিল্ডগুলো== এক কোয়েরিতে আনতে দেয়!'
      },
      {
        q: 'Which HTTP method does a browser automatically send during a CORS Preflight check?',
        options: ['HEAD', 'OPTIONS', 'GET', 'TRACE'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'নন-সিম্পল ক্রস-অরিজিন রিকোয়েস্টের (`PUT`, `DELETE`, `Authorization` হেডার) আগে ব্রাউজার স্বয়ংক্রিয়ভাবে একটি ==`OPTIONS`== Preflight রিকোয়েস্ট পাঠায়!'
      },
      {
        q: 'Which standard SMTP port is recommended for authenticated email submission from mail clients using STARTTLS?',
        options: ['Port 25', 'Port 110', 'Port 587', 'Port 143'],
        ans: 2,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: 'সার্ভার-টু-সার্ভার রিলে পোর্ট `25`; আধুনিক ক্লায়েন্ট অথেনটিকেটেড **Submission (STARTTLS)** পোর্ট হলো ==`Port 587`==।'
      },
      {
        q: 'A 300 KB binary PDF is MIME Base64-encoded for email transfer. Approximately what size does the encoded attachment become?',
        options: ['225 KB', '300 KB', '400 KB', '600 KB'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Base64 প্রতি ৩ বাইটকে ৪ অক্ষরে রূপান্তর করে (`× 4/3`) ⇒ `300 × 4/3` = ==400 KB== (+33.3% ওভারহেড)!'
      },
      {
        q: 'Which component sits in FRONT of backend servers to handle TLS termination, caching, DDoS filtering, and load balancing?',
        options: ['Forward Proxy', 'Reverse Proxy', 'Authoritative DNS', 'POP3 Server'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ক্লায়েন্টের সামনে থাকে Forward Proxy; সার্ভারের সামনে বসে TLS termination, caching ও Load Balancing করে ==Reverse Proxy== (যেমন Nginx, HAProxy, Cloudflare)।'
      }
    ],
    written: [
      {
        q: 'Explain the DNS resolution hierarchy (Root, TLD, Authoritative) and distinguish Recursive vs Iterative queries. Then calculate total page load time for 1 base HTML + 14 images where RTT_DNS = 30 ms and RTT_HTTP = 15 ms under (a) Non-Persistent serial, (b) Non-Persistent with 7 parallel connections, and (c) Persistent without & with pipelining.',
        marks: 10,
        diagram: 'fig-net-dns-http',
        framework: '১) DNS ৪ স্তর ও Recursive বনাম Iterative → ২) ৪টি HTTP কেসের সূত্র ও ধাপে ধাপে হিসাব → ৩) তুলনামূলক সিদ্ধান্ত',
        modelAnswer: `Step 1 (DNS Hierarchy & Query Modes):
• Client → Local Resolver (**Recursive** — চূড়ান্ত IP এনে দেওয়ার দায়িত্ব নেয়)।
• Local Resolver → Root (\`.\`) → TLD (\`.com/.bd\`) → Authoritative NS (**Iterative** — প্রতিটি ধাপ পরবর্তী রেফারাল দেয়, Root-এ লোড কমে!)।
• Cache Hit হলে সরাসরি Local Resolver থেকে উত্তর মেলে।

Step 2 (HTTP Load Time: \`N = 14\`, \`RTT_DNS = 30 ms\`, \`RTT_HTTP = 15 ms\`):
• **(a) Non-Persistent Serial**: \`30 + 2 × (1 + 14) × 15 = 30 + 450\` = ==\`480 ms\`==
• **(b) Non-Persistent (7 parallel)**: HTML (\`2×15 = 30\`) + \`⌈14/7⌉ = 2\` batches (\`2×30 = 60\`) ⇒ \`30 + 30 + 60\` = ==\`120 ms\`==
• **(c1) Persistent (no pipelining)**: \`30 + (2 + 14) × 15 = 30 + 240\` = ==\`270 ms\`==
• **(c2) Persistent (with pipelining)**: \`30 + 3 × 15 = 30 + 45\` = ==\`75 ms\`==

Conclusion: Persistent + Pipelining সবচেয়ে দ্রুত (**\`75 ms\`**, সিরিয়ালের চেয়ে \`6.4×\` দ্রুত!)।`
      },
      {
        q: 'Trace the evolution from HTTP/1.1 to HTTP/2 to HTTP/3 (QUIC). Explain Head-of-Line (HoL) Blocking at both Application and Transport layers, HPACK vs QPACK, 0-RTT handshake, and Connection Migration.',
        marks: 10,
        framework: '১) HTTP/1.1 সীমাবদ্ধতা → ২) HTTP/2 Binary Multiplexing ও TCP HoL → ৩) HTTP/3 (QUIC over UDP 443) এর ৪টি সমাধান',
        modelAnswer: `Step 1 (HTTP/1.1 — Text & App-Layer HoL):
একটি TCP কানেকশনে একসাথে একটিই রেসপন্স আসতে পারে (ব্রাউজার ৬টি সমান্তরাল TCP খোলে)। কোনো একটি বড়/ধীর রেসপন্স আটকে গেলে পেছনেরগুলো বসে থাকে (**App-Layer HoL Blocking**)।

Step 2 (HTTP/2 — Binary Multiplexing & HPACK):
একটি একক TCP কানেকশনে **Binary Framing** দিয়ে বহু স্ট্রিম সমান্তরালে চলে (App-layer HoL দূর!), **HPACK** হেডার কমপ্রেস করে। **সমস্যা**: সব স্ট্রিম একটিই TCP-এর ভেতর থাকায় মাত্র **১টি প্যাকেট হারালেই** OS-এর TCP বাফার সব স্ট্রিম থামিয়ে দেয় (**Transport-Layer TCP HoL Blocking!**)।

Step 3 (HTTP/3 — QUIC over UDP 443):
• **Independent Streams**: প্রতিটি স্ট্রিম আলাদা ফ্লো — একটি স্ট্রিমে লস হলে অন্যগুলো নিরবচ্ছিন্ন চলে! (TCP HoL দূর!)
• **Built-in TLS 1.3 (1-RTT / 0-RTT)**: আলাদা TCP+TLS হ্যান্ডশেক লাগে না; পরিচিত সার্ভারে প্রথম প্যাকেটেই ডেটা (**0-RTT**)।
• **QPACK**: স্ট্রিম-নিরপেক্ষ হেডার কমপ্রেশন যাতে HPACK-এর মতো ডাইনামিক টেবিল ব্লকিং না হয়।
• **Connection Migration**: IP/Port বদলালেও (Wi-Fi → 4G) **64-bit Connection ID** থাকায় কানেকশন ভাঙে না!`
      },
      {
        q: 'Describe the complete Email delivery architecture (MUA, MSA, MTA, MDA) showing exact roles and ports of SMTP, POP3, IMAP, and MIME. Then explain how SPF, DKIM, and DMARC work together to prevent phishing and domain spoofing.',
        marks: 10,
        framework: '১) SMTP (Push 25/587) + POP3/IMAP (Pull 110/143) + MIME → ২) SPF (DNS IP) → ৩) DKIM (RSA signature) → ৪) DMARC (policy + alignment)',
        modelAnswer: `Step 1 (Email Delivery Pipeline & Ports):
• প্রেরক **MUA** → **MSA** (\`SMTP Submission 587 STARTTLS\`) → প্রেরকের **MTA** → প্রাপকের **MTA** (\`SMTP 25\`) → **MDA** (মেইলবক্সে জমা)।
• প্রাপকের **MUA** মেইল তোলে **Pull** প্রোটোকলে: **POP3 (\`110/995\`)** (ডাউনলোড ও সাধারণত মুছে ফেলে, সিঙ্ক হয় না) অথবা **IMAP (\`143/993\`)** (সার্ভারে রেখে মাল্টি-ডিভাইস ফোল্ডার ও ফ্ল্যাগ সিঙ্ক!)।
• **MIME**: SMTP-এর 7-bit ASCII সীমা ভেঙে অ্যাটাচমেন্ট/UTF-8 বাংলা পাঠাতে **Base64** (+33% সাইজ) ব্যবহার করে।

Step 2 (Anti-Spoofing Triad — DNS TXT Records):
• **SPF**: ডোমেইনের DNS \`TXT\`-এ অনুমোদিত মেইল সার্ভারের IP তালিকা থাকে; অন্য IP থেকে এলে ফেইল।
• **DKIM**: প্রেরক সার্ভার নিজের Private Key দিয়ে মেইল হেডার/বডি সাইন করে; প্রাপক DNS থেকে Public Key নিয়ে Integrity যাচাই করে।
• **DMARC**: SPF ও DKIM যাচাই ও \`From\` ডোমেইন **Alignment** শেষে প্রাপক কী ব্যবস্থা নেবে (\`none / quarantine / reject\`) তা নির্ধারণ করে এবং রিপোর্ট পাঠায়!`
      },
      {
        q: 'Design a scalable, secure web architecture for a national bank portal using DNS, CDN, Reverse Proxy / Load Balancer, REST vs GraphQL APIs, and Session vs JWT authentication. Explain FTP Active vs Passive mode and why SNMPv3 replaces v1/v2c in operations.',
        marks: 15,
        framework: '১) এজ-টু-ডাটাবেস ফ্লো (DNS→CDN→LB→API) → ২) REST বনাম GraphQL ও Session বনাম JWT (নিরাপত্তা সহ) → ৩) FTP Active/Passive ও SNMPv3',
        modelAnswer: `Step 1 (Edge-to-Origin Banking Architecture):
\`User → DNS (53, Geo/Anycast) → CDN Edge (Static cache + DDoS) → WAF / Reverse Proxy (TLS 1.3 termination) → L7 Load Balancer (Least Connections) → Stateless App Servers → Redis (Sessions/Cache) → Primary/Replica DB\`।

Step 2 (API & Auth Trade-offs):
• **REST vs GraphQL**: কোর ব্যাংকিং ট্রানজেকশনে **REST** (স্পষ্ট HTTP verbs, \`Idempotency-Key\`, অডিটযোগ্যতা ও HTTP ক্যাশিং); মোবাইল ড্যাশবোর্ডের জটিল অ্যাগ্রিগেশনে **GraphQL** (over/under-fetching দূর করে — তবে Query Depth Limit বাধ্যতামূলক!)।
• **Session vs JWT**: উচ্চ-নিরাপত্তা ব্যাংকিংয়ে তাৎক্ষণিক **Session Revocation** (চুরি হলে সাথে সাথে লগআউট!) জরুরি বলে Redis-backed **HttpOnly + Secure + SameSite=Strict** কুকি সেশন সেরা। মাইক্রোসার্ভিস/API-তে স্বল্প-মেয়াদী (5–15 min) **JWT + Refresh Token** ব্যবহৃত হয় (মনে রাখতে হবে JWT এনক্রিপ্টেড নয়!)।

Step 3 (FTP Modes & SNMP Security):
• **FTP Active**: সার্ভার \`Port 20\` থেকে ক্লায়েন্টের উচ্চ পোর্টে সংযোগ করে (ফায়ারওয়াল ব্লক করে)। **Passive (PASV)**: ক্লায়েন্ট উভয় সংযোগ আউটওয়ার্ড শুরু করে (NAT-বান্ধব)। বাস্তবে ব্যাংকের ফাইল ট্রান্সফারে **SFTP (\`Port 22\`)** বাধ্যতামূলক।
• **SNMPv3**: v1/v2c প্লেইনটেক্সট কমিউনিটি স্ট্রিং পাঠায়; **SNMPv3** (Port \`161\` Poll / \`162\` Trap) দেয় **Authentication (SHA), Encryption (AES) ও Access Control (VACM)**!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: Cryptography — Classical, DES/AES, Modes, RSA, DH, ECC, Hashes & Signatures
  // =========================================================================
  {
    id: 'it-net-ch7-cryptography-aes-rsa-hash',
    title: 'Chapter 7: Cryptography — Classical, DES/AES, Modes, RSA, DH, ECC, Hashes & Signatures',
    textbook: 'Stallings (Ch. 2–13) • Forouzan (Cryptography & Network Security) • Kurose & Ross (Ch. 8) • BB AP / Bank IT / BTCL / BCC / BUET CSE',
    basicsBn: 'আধুনিক ব্যাংকিং লেনদেন, পাসওয়ার্ড সুরক্ষা ও HTTPS-এর গাণিতিক মেরুদণ্ড হলো **Cryptography**। এর লক্ষ্য **CIA Triad** (Confidentiality, Integrity, Availability) এবং **AAA + Non-Repudiation** নিশ্চিত করা। আমরা প্রথমে ঐতিহাসিক Classical Cipher (Caesar, Vigenère, Playfair, একমাত্র তাত্ত্বিক নিখুঁত **One-Time Pad**), এরপর দ্রুতগতির **Symmetric Block Cipher** (**DES `64b/56b/16r`, 3DES, AES `128b` ব্লক, `128/192/256b` কী, `10/12/14` রাউন্ড**) এবং তার **Block Modes** (`ECB, CBC, CTR, GCM AEAD`) শিখবো। এরপর কী-এক্সচেঞ্জ সমস্যা মেটাতে **Asymmetric Cryptography** — Euler Totient `φ(n)`, **RSA (`C = M^e mod n`)**, **Diffie–Hellman (`g^(ab) mod p`, MITM ঝুঁকি)** ও **ECC**, এবং শেষে **Cryptographic Hash (SHA-256/SHA-3, Birthday Attack `2^(n/2)`), HMAC ও Digital Signature**!',
    sections: [
      {
        heading: 'Security Goals (CIA Triad, AAA, Non-Repudiation) & Classical Ciphers',
        body: 'তথ্য-নিরাপত্তার ভিত্তি হলো **CIA Triad**, আর ক্লাসিক্যাল সাইফারগুলো আধুনিক এনক্রিপশনের দুটি মূল কৌশল — **Substitution** ও **Transposition** — বোঝার সহজতম উপায়।',
        bullets: [
          '**CIA Triad**: **Confidentiality** (অননুমোদিত ব্যক্তি পড়তে পারবে না — Encryption), **Integrity** (পথে বদলানো যাবে না — Hash/HMAC), **Availability** (বৈধ ব্যবহারকারী সবসময় সেবা পাবে — DDoS defense/Redundancy)।',
          '**AAA ও Non-Repudiation**: **Authentication** (তুমি কে?), **Authorization** (তোমার অনুমতি কী?), **Accounting/Auditing** (কী করলে তার লগ)। **Non-Repudiation** (প্রেরক পরে অস্বীকার করতে পারবে না যে মেসেজটি সে পাঠিয়েছে — **Digital Signature** দেয়!)।',
          '**Caesar Cipher (Shift)**: `C = (P + k) mod 26`। মাত্র **25টি সম্ভাব্য কী** ⇒ মুহূর্তেই Brute-force বা Frequency Analysis দিয়ে ভাঙে!',
          '**Vigenère Cipher (Polyalphabetic)**: কী-শব্দ পুনরাবৃত্তি করে প্রতিটি অক্ষরে ভিন্ন শিফট দেওয়া হয় (`C_i = (P_i + K_j) mod 26`, যেখানে `j = i mod m`) — একক-অক্ষর ফ্রিকোয়েন্সি সমতল করে, তবে **Kasiski Examination** দিয়ে কী-দৈর্ঘ্য `m` ভেঙে ফেলা যায়।',
          '**Playfair Cipher (`5×5` Matrix)**: **Digraph** (২ অক্ষরের জোড়া) এনক্রিপ্ট করে (`I/J` এক ঘরে)। নিয়ম: (১) একই সারি → ডানে শিফট; (২) একই কলাম → নিচে শিফট; (৩) আয়তক্ষেত্র → বিপরীত কোণ! (একই অক্ষর জোড়া হলে `X` বসায়)।',
          '**One-Time Pad (Vernam Cipher)**: **একমাত্র তাত্ত্বিক Unbreakable (Perfect Secrecy — Shannon)** সাইফার! শর্ত ৩টি: (১) কী সত্যিকারের **র‍্যান্ডম**, (২) কী-এর দৈর্ঘ্য **≥ মেসেজ দৈর্ঘ্য**, (৩) কী **কখনো পুনর্ব্যবহৃত হবে না!** (`C = P ⊕ K`, দুইবার ব্যবহার করলে `C₁ ⊕ C₂ = P₁ ⊕ P₂` ফাঁস হয়!)।'
        ]
      },
      {
        heading: 'Symmetric Cryptography: Confusion & Diffusion, Feistel Structure, DES & 3DES',
        body: 'Claude Shannon ১৯৪৯ সালে যেকোনো শক্তিশালী সাইফারের দুটি স্তম্ভ ঘোষণা করেন: **Confusion** (কী ও সাইফারটেক্সটের সম্পর্ক জটিল করা — S-box/Substitution) এবং **Diffusion** (প্লেইনটেক্সটের ১ বিট বদলালে সাইফারটেক্সটের ~50% বিট বদলে যাওয়া — **Avalanche Effect** / Permutation)।',
        bullets: [
          '**Feistel Cipher Structure**: ব্লককে `L, R` দুই অর্ধে ভাগ করে প্রতি রাউন্ডে: `L_i = R_prev`, `R_i = L_prev ⊕ F(R_prev, K_i)`। **বিশাল সুবিধা**: `F` ফাংশনটি invertible না হলেও ডিক্রিপশনে **একই সার্কিট** কেবল **রিভার্স রাউন্ড কী** (`K_n … K_1`) দিয়ে চলে!',
          '**DES (Data Encryption Standard)**: **Block = `64 bits`**, **Effective Key = `56 bits`** (`64 b` ইনপুটে ৮টি প্যারিটি বিট বাদ!), **Rounds = `16`** (Feistel structure, ৮টি S-box, Initial/Final Permutation)। বর্তমানে `2^56` মাত্র কয়েক ঘণ্টায় Brute-force হয় বলে **সম্পূর্ণ অসুরক্ষিত!**',
          '**Double DES & Meet-in-the-Middle (MITM) Attack**: অনেকে ভাবতো 2DES নিরাপত্তা `2^112` দেবে — ভুল! **Meet-in-the-Middle** অ্যাটাকে মাঝখানের মান টেবিলে রেখে মাত্র **`O(2^57)`** অপারেশনেই ভাঙে (কার্যত `56`-বিটের সমানই দুর্বল!)।',
          '**3DES (Triple DES — EDE Mode)**: `C = E_K3(D_K2(E_K1(P)))`। `K1=K2=K3` দিলে সাধারণ DES-এর সাথে ব্যাকওয়ার্ড-কম্প্যাটিবল! **3-Key 3DES** = `168 b` কী, কার্যকর নিরাপত্তা **`112 b`** (MITM-এর কারণে!)। `64 b` ছোট ব্লকের কারণে **Sweet32 birthday attack** ঝুঁকি আছে — NIST এখন 3DES-কে deprecated করেছে।',
          '**Symmetric Key Scaling Problem**: `n` জন ব্যবহারকারীর প্রতি জোড়ায় আলাদা সিমেট্রিক কী রাখতে **[[n(n−1)|2]]** (`O(n²)`) টি কী লাগে! (`n = 1000` ⇒ `499,500` কী!)।',
          '**Stream Cipher বনাম Block Cipher**: Stream (RC4 deprecated, **ChaCha20** আধুনিক!) বিট/বাইট ধরে কী-স্ট্রিম XOR করে (প্যাডিং লাগে না, দ্রুত); Block (AES) নির্দিষ্ট ব্লক সাইজ (`128 b`) ধরে এনক্রিপ্ট করে।'
        ]
      },
      {
        heading: 'AES (Rijndael): 128-bit Block, 128/192/256-bit Keys & Block Cipher Modes (ECB/CBC/CTR/GCM)',
        body: '**AES (Advanced Encryption Standard)** হলো বিশ্বব্যাপী আধুনিক স্ট্যান্ডার্ড সিমেট্রিক ব্লক সাইফার (**Substitution-Permutation Network — SPN**, Feistel নয়!)।',
        bullets: [
          '**AES স্পেসিফিকেশন (Block সর্বদা `128 bits`!)**: (১) **AES-128**: Key `128 b`, **`10 rounds`**; (২) **AES-192**: Key `192 b`, **`12 rounds`**; (৩) **AES-256**: Key `256 b`, **`14 rounds`**। (`4×4` বাইট **State Matrix**, `GF(2^8)` গণিত!)।',
          '**৪টি AES Round Transformation**: (১) **SubBytes** (নন-লিনিয়ার S-box — Confusion), (২) **ShiftRows** (সারি ঘোরানো — Diffusion), (৩) **MixColumns** (`GF(2^8)` ম্যাট্রিক্স গুণ — Diffusion; **শেষ রাউন্ডে বাদ থাকে!**), (৪) **AddRoundKey** (রাউন্ড কী XOR)। (শুরুর আগে একবার বাড়তি `AddRoundKey` হয় ⇒ মোট `r+1` রাউন্ড কী!)।',
          '**ECB (Electronic Codebook) — নিষিদ্ধ!**: প্রতিটি ব্লক স্বাধীনভাবে একই কী দিয়ে এনক্রিপ্ট হয়। একই প্লেইনটেক্সট ব্লক = একই সাইফারটেক্সট ব্লক! ফলে ছবির **প্যাটার্ন ফাঁস** হয় (বিখ্যাত *ECB Penguin*) — কখনোই বাস্তবে ব্যবহার করবে না!',
          '**CBC (Cipher Block Chaining)**: `C_i = E_K(P_i ⊕ C_prev)`, শুরুতে র‍্যান্ডম ও অ-পুনর্ব্যবহৃত **`IV`** লাগে। এনক্রিপশন সিরিয়াল (প্যারালাল নয়!), ডিক্রিপশন প্যারালাল। প্যাডিং লাগে (**PKCS#7**) — **Padding Oracle** আক্রমণ ও বিট-ফ্লিপিং সম্ভব যদি MAC না থাকে!',
          '**CTR (Counter Mode)**: ব্লক সাইফারকে **Stream Cipher**-এ বদলে দেয়! `C_i = P_i ⊕ E_K(Nonce ‖ Counter_i)`। **এনক্রিপশন ও ডিক্রিপশন উভয়ই প্যারালাল**, কোনো প্যাডিং লাগে না, র‍্যান্ডম অ্যাক্সেস সম্ভব। **সতর্কতা**: একই `(Key, Nonce)` কখনোই পুনর্ব্যবহার করা যাবে না!',
          '**GCM (Galois/Counter Mode — AEAD গোল্ড স্ট্যান্ডার্ড!)**: CTR এনক্রিপশনের সাথে `GHASH` অথেনটিকেশন ট্যাগ যুক্ত করে একই সাথে **Confidentiality + Integrity + Authenticity** দেয় (**Authenticated Encryption with Associated Data**)। TLS 1.3 ও IPsec-এ সর্বাধিক ব্যবহৃত!'
        ]
      },
      {
        heading: 'Number Theory & Asymmetric Crypto: Euler Totient φ(n), RSA & Modular Exponentiation',
        body: 'Asymmetric (Public-Key) ক্রিপ্টোগ্রাফিতে দুটি গাণিতিক সম্পর্কযুক্ত কী থাকে — একটি **Public Key** (সবাই জানে) ও একটি **Private Key** (গোপন)। এটি সিমেট্রিক কী-ডিস্ট্রিবিউশন সমস্যা ও Digital Signature সমাধান করে।',
        diagram: 'fig-net-crypto-rsa',
        bullets: [
          '**Euler’s Totient `φ(n)`**: `1` থেকে `n`-এর ভেতর `n`-এর সাথে সহমৌলিক (`gcd(k, n) = 1`) সংখ্যার মোট গণনা! মৌলিক `p`-এর জন্য **`φ(p) = p − 1`**; দুটি ভিন্ন মৌলিক `n = pq`-এর জন্য **`φ(n) = (p − 1)(q − 1)`**; সাধারণ ফর্ম: `φ(n) = n ∏(1 − 1/p_i)`।',
          '**Euler’s Theorem ও Fermat’s Little Theorem**: যদি `gcd(a, n) = 1` হয় তবে **`a^φ(n) ≡ 1 (mod n)`**; মৌলিক `p`-এর জন্য **`a^(p−1) ≡ 1 (mod p)`**। এটাই RSA ডিক্রিপশন সঠিক হওয়ার গাণিতিক প্রমাণ!',
          '**RSA Key Generation (৫ ধাপ)**: (১) দুটি বড় মৌলিক `p, q` নাও; (২) `n = p × q`; (৩) `φ(n) = (p−1)(q−1)`; (৪) Public Exponent `e` নাও যেন `1 < e < φ(n)` ও **`gcd(e, φ(n)) = 1`** (বাস্তবে `e = 65537 = 2^16 + 1`); (৫) Private Exponent `d` বের করো যেন **`e·d ≡ 1 (mod φ(n))`** (Extended Euclidean Algorithm দিয়ে)।',
          '**RSA Encryption বনাম Signing**: **Confidentiality (Encryption)**: প্রাপকের **Public Key** দিয়ে `C = M^e mod n` ও প্রাপকের **Private Key** দিয়ে `M = C^d mod n`। **Digital Signature**: প্রেরকের **Private Key** দিয়ে `S = H(M)^d mod n` ও প্রেরকের **Public Key** দিয়ে যাচাই `H(M) ≟ S^e mod n`!',
          '**RSA নিরাপত্তা ভিত্তি ও প্যাডিং**: এর নিরাপত্তা **Integer Factorization Problem** (`n` থেকে `p, q` বের করার কঠিনতা)-এর ওপর দাঁড়ানো। Textbook (unpadded) RSA ডিরেক্টলি ব্যবহার বিপজ্জনক — বাস্তবে **OAEP** (encryption) এবং **PSS** (signature) প্যাডিং বাধ্যতামূলক!',
          '**Hybrid Encryption (কেন AES + RSA একসাথে?)**: RSA সিমেট্রিক AES-এর চেয়ে **~1000× ধীর!** তাই TLS/HTTPS-এ **RSA/ECDHE** দিয়ে কেবল একটি ছোট সিমেট্রিক **Session Key** বিনিময় হয়, তারপর আসল ডেটা দ্রুতগতির **AES-GCM**-এ এনক্রিপ্ট হয়!'
        ]
      },
      {
        heading: 'Key Exchange & Elliptic Curves: Diffie–Hellman (MITM), ECC & Key Scaling',
        body: 'পাবলিক ও অনিরাপদ চ্যানেলে দুটি পক্ষ কোনো পূর্ব-পরিচয় ছাড়াই কীভাবে একটি শেয়ার্ড গোপন কী তৈরি করবে? উত্তর হলো **Diffie–Hellman (DH)** এবং তার আধুনিক হালকা উত্তরসূরি **ECDH**।',
        bullets: [
          '**Diffie–Hellman (DH) Key Exchange**: পাবলিক মৌলিক `p` ও primitive root `g` ঠিক করা হয়। Alice গোপন `a` নিয়ে **`A = g^a mod p`** পাঠায়; Bob গোপন `b` নিয়ে **`B = g^b mod p`** পাঠায়। উভয়েই শেয়ার্ড কী পায়: **`K = B^a mod p = A^b mod p = g^(ab) mod p`**!',
          '**DH নিরাপত্তা (Discrete Logarithm Problem — DLP)**: `g, p, A, B` দেখে `a` বা `b` বের করা গাণিতিকভাবে অত্যন্ত কঠিন (`g^a ≡ A mod p`)।',
          '**DH-এর মারাত্মক দুর্বলতা — Man-in-the-Middle (MITM)!**: মৌলিক DH **কোনো Authentication দেয় না!** আক্রমণকারী Mallory মাঝখানে বসে Alice-এর সাথে `K_AM = g^(am) mod p` এবং Bob-এর সাথে `K_BM = g^(bm) mod p` তৈরি করে সব ডেটা পড়ে ও বদলে দিতে পারে! সমাধান: **Digital Signature / X.509 Certificate** (যেমন TLS-এ সার্ভার তার ECDHE কী সাইন করে!)।',
          '**Elliptic Curve Cryptography (ECC)**: `y² ≡ x³ + ax + b (mod p)` বক্ররেখার **Elliptic Curve DLP (ECDLP)**-এর ওপর ভিত্তি করে চলে। **বিশাল সুবিধা**: অনেক ছোট কী-তে সমান নিরাপত্তা — **`ECC 256-bit ≈ RSA 3072-bit`**, দ্রুততর ও মোবাইল/IoT-তে কম মেমোরি ও ব্যাটারি খরচ!',
          '**Asymmetric Key Scaling (`2n`)**: `n` জন ব্যবহারকারীর জন্য সিমেট্রিক কী লাগে `n(n−1)/2`, কিন্তু Asymmetric-এ প্রত্যেকের ১টি Public + ১টি Private কী ⇒ মোট মাত্র **`2n`** টি কী! (`n = 1000` ⇒ মাত্র `2,000` কী, বনাম `499,500` সিমেট্রিক কী!)।',
          '**Quantum হুমকি ও Post-Quantum**: ভবিষ্যতের বড় কোয়ান্টাম কম্পিউটার **Shor’s Algorithm** দিয়ে RSA, DH ও ECC সম্পূর্ণ ভেঙে ফেলবে; আর **Grover’s Algorithm** AES-এর নিরাপত্তা অর্ধেক (`AES-256 → 128-bit` কার্যকর) করবে! তাই NIST **ML-KEM (Kyber)** ও **ML-DSA (Dilithium)** অনুমোদন করেছে।'
        ]
      },
      {
        heading: 'Cryptographic Hash Functions (SHA-256/SHA-3), Birthday Attack, HMAC & Digital Signatures',
        body: 'একটি **Cryptographic Hash Function `H(M)`** যেকোনো দৈর্ঘ্যের মেসেজকে একটি ফিক্সড-দৈর্ঘ্যের **Digest (Fingerprint)**-এ রূপান্তর করে। এনক্রিপশনের বিপরীতে এটি **One-Way (Irreversible)**!',
        bullets: [
          '**৩টি মূল নিরাপত্তা বৈশিষ্ট্য**: (১) **Pre-image Resistance (One-way)**: `h` দেখে এমন `M` বের করা অসম্ভব যেখানে `H(M) = h` (`~2^n` কাজ); (২) **2nd Pre-image Resistance (Weak Collision)**: প্রদত্ত `M₁`-এর জন্য ভিন্ন `M₂` খুঁজে `H(M₁) = H(M₂)` পাওয়া অসম্ভব (`~2^n` কাজ); (৩) **Collision Resistance (Strong Collision)**: *যেকোনো দুটি* ভিন্ন `M₁ ≠ M₂` খুঁজে `H(M₁) = H(M₂)` পাওয়া অসম্ভব (**`~2^(n/2)` কাজ — Birthday Attack!**)।',
          '**Birthday Attack (`2^(n/2)`)**: একটি `n`-বিট হ্যাশে `2^n` মান থাকলেও ৫০% কলিশন সম্ভাবনার জন্য মাত্র **`≈ 1.177 × 2^(n/2)`** ট্রায়াল যথেষ্ট! তাই `128-bit` **MD5** (`2^64`) ও `160-bit` **SHA-1** (`2^80` → SHAttered!) ভেঙে গেছে; আজ ন্যূনতম **`SHA-256` (`2^128` কলিশন প্রতিরোধ)** বাধ্যতামূলক!',
          '**SHA-256 বনাম SHA-3 (Keccak)**: **SHA-256** (Merkle–Damgård, `256 b` digest, `512 b` block, **Length Extension Attack** ঝুঁকিপূর্ণ — তাই সরাসরি `H(K‖M)` ব্যবহার করবে না!)। **SHA-3** (Sponge Construction, সম্পূর্ণ ভিন্ন অভ্যন্তরীণ নকশা — Length Extension থেকে মুক্ত!)।',
          '**HMAC (Keyed-Hash Message Authentication Code)**: `HMAC(K, M) = H((K′ ⊕ opad) ‖ H((K′ ⊕ ipad) ‖ M))`। ডাবল-হ্যাশ করে Length Extension প্রতিরোধ করে এবং **Integrity + Authentication** দেয় (কিন্তু **Non-Repudiation দেয় না**, কারণ উভয়ের কাছেই একই `K` থাকে!)।',
          '**Digital Signature (Hash + Asymmetric Private Key)**: সরাসরি বড় ফাইল সাইন না করে প্রথমে **`SHA-256(M)`** বের করে প্রেরকের **Private Key** দিয়ে সাইন করা হয়। দেয় **Integrity + Authentication + Non-Repudiation**! (Encryption-এর ঠিক উল্টো কী-জোড়া ব্যবহৃত হয়!)।',
          '**Password Hashing সতর্কতা**: পাসওয়ার্ডের জন্য কখনো দ্রুত **SHA-256** বা **MD5** ব্যবহার করবে না (GPU বিলিয়ন হ্যাশ/সেকেন্ড করে!)। বরং ইউনিক **Salt**সহ ধীর ও মেমোরি-হার্ড অ্যালগরিদম: **Argon2id, bcrypt, scrypt, বা PBKDF2** ব্যবহার করো!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 7.1: Classical Ciphers & Symmetric Key Algorithms',
        headers: ['Algorithm', 'Type / Structure', 'Block / Key Size', 'Rounds', 'Security Status'],
        rows: [
          ['Caesar Cipher', 'Monoalphabetic subst.', '1 char / 25 keys', '1', 'Broken (brute-force / freq)'],
          ['Vigenère Cipher', 'Polyalphabetic subst.', '1 char / keyword m', '1', 'Broken (Kasiski exam.)'],
          ['Playfair Cipher', 'Digraph 5×5 matrix', '2 chars / keyword', '1', 'Broken (digraph freq)'],
          ['One-Time Pad', 'XOR stream (Vernam)', 'Len(M) / ≥Len(M)', '1', 'Unbreakable if rules met!'],
          ['DES', 'Block (Feistel)', '64 b / 56 b eff.', '16', 'BROKEN (2⁵⁶ brute-force)'],
          ['3DES (EDE)', 'Block (Feistel ×3)', '64 b / 112 b eff.', '48', 'Deprecated (Sweet32 64b)'],
          ['AES-128 / 192 / 256', 'Block (SPN, GF(2⁸))', '128 b / 128,192,256', '10/12/14', 'SECURE (global standard)'],
          ['ChaCha20-Poly1305', 'Stream (ARX) + AEAD', 'Stream / 256 b', '20', 'SECURE (fast without AES-NI)'],
          ['RC4', 'Stream cipher', 'Stream / 40–2048 b', '—', 'BROKEN (biased keystream)']
        ]
      },
      {
        title: 'Table 7.2: Block Cipher Modes of Operation Comparison',
        headers: ['Mode', 'Padding?', 'Parallel Enc?', 'Parallel Dec?', 'Provides Auth?', 'Key Security Note / Flaw'],
        rows: [
          ['ECB', 'Yes', 'Yes', 'Yes', 'No', 'INSECURE! Identical blocks leak patterns'],
          ['CBC', 'Yes (PKCS#7)', 'No (serial!)', 'Yes', 'No', 'Random IV req.; Padding Oracle risk'],
          ['CFB', 'No', 'No', 'Yes', 'No', 'Self-syncing stream-like mode'],
          ['OFB', 'No', 'No', 'No', 'No', 'Never reuse IV; bit-flip malleable'],
          ['CTR', 'No', 'Yes', 'Yes', 'No', 'Random access; NEVER reuse (Key,Nonce)!'],
          ['GCM', 'No', 'Yes', 'Yes', 'YES (AEAD)', 'Gold standard (TLS 1.3); GHASH tag'],
          ['CCM', 'No', 'No (MAC serial)', 'Partial', 'YES (AEAD)', 'CTR + CBC-MAC (Wi-Fi WPA2 / IoT)'],
          ['XTS', 'No (CTS)', 'Yes', 'Yes', 'No', 'Full-disk encryption (BitLocker/LUKS)']
        ]
      },
      {
        title: 'Table 7.3: Asymmetric Algorithms, Hash Functions & Auth Primitives',
        headers: ['Primitive', 'Output / Key', 'Hard Problem / Basis', 'Non-Repud.?', 'Primary Use / Status'],
        rows: [
          ['RSA', '2048–4096 b', 'Integer factorization', 'Yes (sign)', 'Signatures / legacy key wrap (OAEP)'],
          ['Diffie–Hellman', '2048–3072 b', 'Discrete Log (DLP)', 'No (no auth)', 'Key exchange (needs cert vs MITM)'],
          ['ECC (ECDH/ECDSA)', '256 b ≈ RSA 3072', 'Elliptic Curve DLP', 'Yes (ECDSA)', 'TLS 1.3, JWT ES256, Bitcoin'],
          ['DSA / Ed25519', '256 b (Ed25519)', 'DLP / Curve25519', 'Yes', 'Fast SSH & modern signatures'],
          ['MD5', '128 b digest', 'Merkle–Damgård', 'No', 'BROKEN (2⁶⁴ collision; trivial!)'],
          ['SHA-1', '160 b digest', 'Merkle–Damgård', 'No', 'BROKEN (SHAttered 2017!)'],
          ['SHA-256 / SHA-512', '256 / 512 b', 'Merkle–Damgård', 'No', 'SECURE (TLS, BTC, certs; len-ext note)'],
          ['SHA-3 (Keccak)', '224–512 b', 'Sponge construction', 'No', 'SECURE (no length-extension flaw)'],
          ['HMAC-SHA256', '256 b tag', 'Double keyed hash', 'No (shared K)', 'API integrity & auth (JWT HS256)'],
          ['Argon2id / bcrypt', 'Configurable', 'Memory/CPU-hard', 'No', 'SECURE password storage (with salt)']
        ]
      }
    ],
    formulas: [
      { name: 'Caesar & Vigenère Ciphers', eq: 'Caesar: C = (P + k) mod 26   |   Vigenère: C_i = (P_i + K_j) mod 26  (j = i mod m)', note: 'Alphabet A=0, B=1, …, Z=25' },
      { name: 'Symmetric vs Asymmetric Key Count', eq: 'Symmetric: [[n(n − 1)|2]] keys   |   Asymmetric: 2n keys', note: 'n = number of communicating users' },
      { name: 'Euler’s Totient Function φ(n)', eq: 'φ(pq) = (p − 1)(q − 1)   |   φ(n) = n · ∏(1 − [[1|p_i]])', note: 'p, q distinct primes' },
      { name: 'RSA Key Equation (Modular Inverse)', eq: 'n = pq   |   e · d ≡ 1 (mod φ(n))   |   gcd(e, φ(n)) = 1', note: 'Public: (e, n); Private: (d, n)' },
      { name: 'RSA Encrypt / Decrypt & Sign / Verify', eq: 'Enc: C = M^e mod n,  M = C^d mod n   |   Sign: S = h^d mod n,  h = S^e mod n', note: 'Confidentiality uses receiver pub; sign uses sender priv' },
      { name: 'Diffie–Hellman Shared Secret', eq: 'A = g^a mod p,  B = g^b mod p   ⇒   K = B^a mod p = A^b mod p = g^(ab) mod p', note: 'Vulnerable to MITM without authentication' },
      { name: 'AES Rounds by Key Size', eq: 'AES-128: 10 r   |   AES-192: 12 r   |   AES-256: 14 r   (Block = 128 b)', note: 'Total round keys = r + 1' },
      { name: 'Birthday Attack 50% Trials', eq: 'k_50% ≈ 1.1774 × √N = 1.1774 × 2^(n/2)   (N = 2^n)', note: 'Collision search takes O(2^(n/2)) vs O(2^n) pre-image' },
      { name: 'Birthday Collision Probability', eq: 'P(collision) ≈ 1 − e^(−[[k(k − 1)|2N]])', note: 'Exact for k samples drawn uniformly from N outputs' },
      { name: 'HMAC Construction (RFC 2104)', eq: 'HMAC(K, M) = H((K′ ⊕ opad) ‖ H((K′ ⊕ ipad) ‖ M))', note: 'ipad = 0x36…, opad = 0x5C…; immune to length-extension' }
    ],
    workedExamples: [
      {
        title: 'Example 7.1: Classical Ciphers — Caesar, Vigenère & Playfair Encryption',
        problem: 'Encrypt (a) `BANK` with Caesar shift `k = 5`, (b) `CASH` with Vigenère key `KEY`, and (c) `HIDE` with a Playfair matrix built from keyword `MONARCHY`.',
        steps: `Use A=0, B=1, …, Z=25:

Part (a) — Caesar (\`k = 5\`, \`BANK\`):
• B(1)+5 = 6(G), A(0)+5 = 5(F), N(13)+5 = 18(S), K(10)+5 = 15(P)
⇒ ==\`GFSP\`==

Part (b) — Vigenère (key \`KEY\` → repeated \`KEYK\`, \`CASH\`):
• C(2) + K(10) = 12 = \`M\`
• A(0) + E(4)  = 4  = \`E\`
• S(18)+ Y(24) = 42 mod 26 = 16 = \`Q\`
• H(7) + K(10) = 17 = \`R\`
⇒ ==\`MEQR\`==

Part (c) — Playfair (keyword \`MONARCHY\`, digraphs \`HI\`, \`DE\`):
5×5 Matrix (\`I/J\` combined):
Row 0: \`M O N A R\` | Row 1: \`C H Y B D\` | Row 2: \`E F G I K\` | Row 3: \`L P Q S T\` | Row 4: \`U V W X Z\`
• \`HI\`: \`H\` at (1,1), \`I\` at (2,3) → rectangle → (1,3)=**\`B\`**, (2,1)=**\`F\`** ⇒ \`BF\`
• \`DE\`: \`D\` at (1,4), \`E\` at (2,0) → rectangle → (1,0)=**\`C\`**, (2,4)=**\`K\`** ⇒ \`CK\`
⇒ ==\`BFCK\`==

Answer: (a) \`GFSP\`, (b) \`MEQR\`, (c) ==\`BFCK\`==.`,
        shortcut: 'Playfair-এ একই সারি হলে ডানে, একই কলাম হলে নিচে, আর আয়তক্ষেত্র হলে **একই সারির অন্য কোণ** (`row` অপরিবর্তিত, `col` অদলবদল!)!'
      },
      {
        title: 'Example 7.2: Complete RSA Key Generation, Encryption & Decryption',
        problem: 'Given two primes `p = 11` and `q = 17`, (a) compute `n`, `φ(n)`, and private key `d` for public exponent `e = 7`. (b) Encrypt plaintext `M = 88` using repeated squaring, and (c) verify decryption `M = C^d mod n`.',
        diagram: 'fig-net-crypto-rsa',
        steps: `Given: \`p = 11, q = 17, e = 7, M = 88\`.

Step 1 (Key Generation):
• \`n = p × q = 11 × 17\` = **\`187\`**
• \`φ(n) = (11 − 1)(17 − 1) = 10 × 16\` = **\`160\`**
• Check: \`gcd(7, 160) = 1\` ✓
• Find \`d\`: \`7d ≡ 1 (mod 160)\`. Try \`160k + 1\`: for \`k = 1\`, \`161 / 7 = 23\` (exact!) ⇒ **\`d = 23\`**!
  Public Key = \`(7, 187)\`, Private Key = \`(23, 187)\`.

Step 2 (Encryption: \`C = 88^7 mod 187\` via Square-and-Multiply, \`7 = 4 + 2 + 1\`):
• \`88^1 ≡ 88 (mod 187)\`
• \`88^2 = 7744 = 41×187 + 77 ≡ 77 (mod 187)\`
• \`88^4 ≡ 77^2 = 5929 = 31×187 + 132 ≡ 132 (mod 187)\`
• \`C = 88^4 · 88^2 · 88^1 ≡ 132 × 77 × 88 (mod 187)\`:
  \`132 × 77 = 10164 = 54×187 + 66 ≡ 66 (mod 187)\`
  \`66 × 88 = 5808 = 31×187 + 11 ≡\` ==\`11\`==!

Step 3 (Decryption Check: \`M = 11^23 mod 187\`, \`23 = 16 + 4 + 2 + 1\`):
• \`11^1 = 11\`, \`11^2 = 121\`, \`11^4 = 121^2 = 14641 = 78×187 + 55 ≡ 55\`
• \`11^8 ≡ 55^2 = 3025 = 16×187 + 33 ≡ 33\`
• \`11^16 ≡ 33^2 = 1089 = 5×187 + 154 ≡ 154\`
• \`154 × 55 = 8470 ≡ 55\`; \`55 × 121 = 6655 ≡ 110\`; \`110 × 11 = 1210 = 6×187 + 88 ≡\` ==\`88\`== ✓

Answer: \`n = 187, φ(n) = 160, d = 23\`, Ciphertext ==\`C = 11\`==, Decrypted ==\`M = 88\`==.`,
        shortcut: 'দ্রুত `d` খোঁজা: `k = 1, 2, 3…` বসিয়ে দেখো কখন `(k·φ(n) + 1) ÷ e` পূর্ণসংখ্যা হয় (`161/7 = 23`!) — পরীক্ষায় Extended Euclidean-এর চেয়ে অনেক দ্রুত!'
      },
      {
        title: 'Example 7.3: Diffie–Hellman Key Exchange & Man-in-the-Middle (MITM) Attack',
        problem: 'In Diffie–Hellman with public prime `p = 23` and primitive root `g = 5`, Alice chooses secret `a = 6` and Bob chooses secret `b = 15`. (a) Compute public values `A`, `B`, and shared secret `K`. (b) Show what happens if Mallory intercepts both public keys using her own secret `m = 13`.',
        steps: `Given: \`p = 23, g = 5, a = 6, b = 15, m = 13\`.

Step 1 (Part a — Legitimate Exchange):
• Alice sends \`A = 5^6 mod 23\`: \`5^2=25≡2\`, \`5^3≡10\`, \`5^6≡10^2=100=4×23+8\` = **\`8\`**
• Bob sends \`B = 5^15 mod 23\`: \`5^4≡4, 5^8≡16\`, \`5^15 = 5^8·5^4·5^2·5^1 ≡ 16×4×2×5 = 640 = 27×23+19\` = **\`19\`**
• Alice computes \`K = B^a mod 23 = 19^6 mod 23 ≡ (−4)^6 = 4096 = 178×23 + 2\` = ==\`2\`==
• Bob computes \`K = A^b mod 23 = 8^15 mod 23\`: \`8^2=64≡18, 8^4≡18^2=324≡2, 8^8≡4\`, \`8^15 = 8^8·8^4·8^2·8 ≡ 4×2×18×8 = 1152 = 50×23 + 2\` = ==\`2\`== ✓

Step 2 (Part b — Mallory MITM Attack, \`m = 13\`):
• Mallory sends \`M_pub = 5^13 mod 23 = 5^8·5^4·5 ≡ 16×4×5 = 320 = 13×23 + 21\` = **\`21\`** to BOTH Alice and Bob!
• Alice shares with Mallory: \`K_AM = 21^6 mod 23 ≡ (−2)^6 = 64 = 2×23 + 18\` = ==\`18\`==
• Bob shares with Mallory: \`K_BM = 21^15 mod 23 ≡ (−2)^15 = −32768 ≡ 7\` (Mallory computes \`19^13 mod 23 = 7\` ✓)
• এখন Mallory Alice-এর মেসেজ \`K_AM = 18\` দিয়ে ডিক্রিপ্ট করে, পড়ে/বদলে, আবার \`K_BM = 7\` দিয়ে এনক্রিপ্ট করে Bob-কে পাঠায় — দুজনেই টের পায় না!

Answer: Legitimate \`K = 2\`; MITM creates \`K_AM = 18\` and ==\`K_BM = 7\`==!`,
        shortcut: 'DH-এ বড় বেসকে নেগেটিভ রেসিডিউ দিয়ে ছোট করো (`19 ≡ −4`, `21 ≡ −2 mod 23`) — মানসিক হিসাব ১০× সহজ হয়!'
      },
      {
        title: 'Example 7.4: Euler Totient φ(n), Key-Exchange Scaling & Brute-Force Key Space',
        problem: '(a) Compute `φ(120)`. (b) How many total keys are needed for `n = 1000` users under Symmetric vs Asymmetric cryptography? (c) An attacker tests `10^12` keys/sec. How long to exhaust the *average* (half) key space of DES (`56 b`) vs AES-128 (`128 b`)?',
        steps: `Part (a) — \`φ(120)\`:
Factorize: \`120 = 2^3 × 3 × 5\`.
φ(120) = 120 × (1 − [[1|2]]) × (1 − [[1|3]]) × (1 − [[1|5]]) = 120 × [[1|2]] × [[2|3]] × [[4|5]] = ==32==

Part (b) — Key Scaling for \`n = 1000\`:
• Symmetric pairwise keys: [[1000 × 999|2]] = ==499,500 keys==
• Asymmetric key pairs (1 pub + 1 priv per user): \`2 × 1000\` = ==\`2,000 keys\`==

Part (c) — Average Brute-Force Time ([[2^(k−1)|10^12]] s):
• **DES (\`56 b\`)**: \`2^55 ≈ 3.603 × 10^16\` trials ⇒ [[3.603×10^16|10^12]] = \`36,029 s\` ≈ ==\`10.0 hours\`==! (তাই DES সম্পূর্ণ অসুরক্ষিত!)
• **AES-128 (\`128 b\`)**: \`2^127 ≈ 1.701 × 10^38\` trials ⇒ [[1.701×10^38|10^12]] ≈ \`1.701 × 10^26 s\` ≈ ==\`5.4 × 10^18 years\`==! (মহাবিশ্বের বয়স \`1.38 × 10^10\` বছরের চেয়েও **\`~390 million\`** গুণ বেশি!)`,
        shortcut: 'দ্রুত আনুমানিক হিসাব: `2^10 ≈ 10^3`! তাই `2^55 = 32 × 2^50 ≈ 3.6 × 10^16` এবং `2^127 ≈ 1.7 × 10^38`।'
      },
      {
        title: 'Example 7.5: Birthday Attack Paradox & Hash Collision Trials',
        problem: '(a) In a room of `k = 23` people (`N = 365` days), verify the probability that at least two share a birthday using the exponential approximation. (b) Compare expected trials needed for a 50% collision probability in a legacy `64-bit` hash vs `MD5 (128-bit)` vs `SHA-256 (256-bit)`.',
        steps: `Part (a) — Classical Birthday Paradox (\`k = 23, N = 365\`):
P(collision) ≈ 1 − e^(−[[k(k − 1)|2N]]) = 1 − e^(−[[23 × 22|730]]) = 1 − e^(−0.69315)
≈ \`1 − 0.5000\` = ==\`50.0%\`== (সঠিক মান \`50.73%\` — মাত্র ২৩ জনেই অর্ধেক সম্ভাবনা!)

Part (b) — Hash Collision Trials (\`k_50% ≈ 1.1774 × 2^(n/2)\`):
• **64-bit hash**: \`1.1774 × 2^32 ≈ 1.1774 × 4.295 × 10^9\` ≈ ==\`5.06 × 10^9\`== (মাত্র ৫ বিলিয়ন হ্যাশ — আধুনিক ল্যাপটপেই কয়েক সেকেন্ডে সম্ভব!)
• **MD5 (\`128-bit\`)**: \`1.1774 × 2^64 ≈ 2.17 × 10^19\` (তদুপরি গাণিতিক দুর্বলতায় MD5 সেকেন্ডেই ভাঙে!)
• **SHA-256 (\`256-bit\`)**: \`1.1774 × 2^128 ≈ 4.01 × 10^38\` (==তাত্ত্বিক ও ব্যবহারিকভাবে সম্পূর্ণ অসম্ভব!==)

Answer: (a) ==\`≈ 50%\`==; (b) \`64-bit\`: \`5.06×10^9\`, \`MD5\`: \`2.17×10^19\`, \`SHA-256\`: ==\`4.01×10^38\`==.`,
        shortcut: 'পরীক্ষার সেরা নিয়ম: `n`-বিট হ্যাশে **Pre-image = `2^n`**, কিন্তু **Birthday Collision = `2^(n/2)`** (বিট সংখ্যা ঠিক অর্ধেক হয়ে যায়!)।'
      }
    ],
    setterTraps: [
      'DES কার্যকর কী দৈর্ঘ্য ফাঁদ: DES-এর ইনপুট কী `64 বিট` হলেও ৮টি প্যারিটি বিট বাদ যায় — তাই কার্যকর নিরাপত্তা মাত্র **`56 বিট`**! আর 3DES (`168 b`) দেয় কার্যকর **`112 বিট`** নিরাপত্তা।',
      'AES ব্লক বনাম কী সাইজ ফাঁদ: AES-128, AES-192, ও AES-256 — তিনটিরই **ব্লক সাইজ সর্বদা `128 বিট`**! কেবল কী সাইজ ও রাউন্ড সংখ্যা (`10 / 12 / 14`) বদলায় — কখনোই 256-bit block বলবে না!',
      'RSA Encryption বনাম Digital Signature কী ফাঁদ: **Encryption (Confidentiality)** হয় *প্রাপকের Public Key* দিয়ে ও ডিক্রিপ্ট হয় প্রাপকের Private Key দিয়ে; কিন্তু **Digital Signature (Non-Repudiation)** হয় *প্রেরকের Private Key* দিয়ে ও যাচাই হয় প্রেরকের Public Key দিয়ে!',
      'Birthday Attack `n/2` ফাঁদ: "একটি `128-bit` হ্যাশে কলিশন খুঁজতে `2^128` ট্রায়াল লাগে" — ভুল! Pre-image-এ `2^128` লাগে, কিন্তু **Collision (Birthday Attack)**-এ মাত্র **`2^64`** ট্রায়াল লাগে!',
      'HMAC ও Non-Repudiation ফাঁদ: HMAC **Integrity ও Authentication** দেয়, কিন্তু **Non-Repudiation দেয় না!** (কারণ প্রেরক ও প্রাপক উভয়ের কাছেই একই শেয়ার্ড কী থাকে — প্রাপক নিজেই ভুয়া HMAC বানাতে পারত!)।',
      'পাসওয়ার্ডে SHA-256 ফাঁদ: `SHA-256` ডেটা ফাইল ইন্টিগ্রিটির জন্য দুর্দান্ত, কিন্তু **পাসওয়ার্ড স্টোরিংয়ের জন্য বিপজ্জনক** (অত্যধিক দ্রুত হওয়ায় GPU ব্রুট-ফোর্স সহজ!) — পাসওয়ার্ডে অবশ্যই `Argon2id` বা `bcrypt` + ইউনিক `Salt` লাগে।'
    ],
    uncommonFramework: 'যেকোনো আনকমন Cryptography লিখিত প্রশ্নে ৫-ধাপের নিরাপদ উত্তর ফ্রেমওয়ার্ক:\n১) প্রথমেই নির্ধারণ করো লক্ষ্যটি কী: Confidentiality (Enc), Integrity (Hash), Auth+Integrity (HMAC), নাকি Non-Repudiation (Digital Signature)।\n২) RSA বা DH অঙ্কে **মডুলার এক্সপোনেনসিয়েশন (`Square-and-Multiply`)** ধাপে ধাপে দেখাও এবং `gcd(e, φ(n)) = 1` শর্তটি লিখে যাচাই করো।\n৩) ব্লক সাইফার মোড প্রশ্নে সর্বদা ৫টি মাত্রা তুলনা করো: `IV/Nonce reuse risk`, `Padding`, `Parallel Enc/Dec`, `Pattern Leakage`, এবং `AEAD Tag`।\n৪) প্রোটোকল নিরাপত্তা প্রশ্নে দেখিয়ে দাও কোনটি **Hybrid** (RSA/ECDHE দিয়ে কী বিনিময় + AES-GCM দিয়ে বাল্ক ডেটা) এবং **MITM** ঠেকাতে Certificate/Signature কীভাবে কাজ করে।\n৫) হ্যাশ ও পাসওয়ার্ড প্রশ্নে `Pre-image (2^n) vs Collision (2^(n/2))`, `Length Extension (SHA-256 vs SHA-3/HMAC)`, ও `Argon2id/bcrypt + Salt` উল্লেখ করে পূর্ণ নম্বর নিশ্চিত করো।',
    mcqs: [
      {
        q: 'What are the block size, effective key size, and number of rounds of standard DES?',
        options: ['128-bit block, 128-bit key, 10 rounds', '64-bit block, 56-bit key, 16 rounds', '64-bit block, 64-bit key, 12 rounds', '56-bit block, 64-bit key, 16 rounds'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'DES হলো Feistel সাইফার: **`64-bit` ব্লক**, **`56-bit` কার্যকর কী** (৮টি প্যারিটি বিট বাদ), এবং **`16` রাউন্ড** ⇒ ==64-bit block, 56-bit key, 16 rounds==!'
      },
      {
        q: 'What are the block size and number of rounds of AES-256?',
        options: ['256-bit block, 14 rounds', '128-bit block, 10 rounds', '128-bit block, 12 rounds', '128-bit block, 14 rounds'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'AES-128, 192, 256 — সবকটির **ব্লক সাইজ সর্বদা `128-bit`**! কী অনুযায়ী রাউন্ড যথাক্রমে `10 / 12 / 14` ⇒ ==128-bit block, 14 rounds==।'
      },
      {
        q: 'Why is AES-ECB mode considered insecure for encrypting structured data or images?',
        options: ['It uses a 40-bit key', 'Identical plaintext blocks produce identical ciphertext blocks, leaking patterns', 'It requires an online CA server', 'It cannot encrypt multiples of 16 bytes'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'ECB-তে প্রতিটি ব্লক স্বাধীনভাবে একই কী দিয়ে এনক্রিপ্ট হয়, ফলে ==একই প্লেইনটেক্সট ব্লক একই সাইফারটেক্সট তৈরি করে প্যাটার্ন ফাঁস করে==!'
      },
      {
        q: 'Which AES block cipher mode provides AEAD (both Confidentiality and Authentication/Integrity simultaneously) and is standard in TLS 1.3?',
        options: ['ECB', 'CBC', 'OFB', 'GCM'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '**==GCM (Galois/Counter Mode)==** CTR এনক্রিপশন ও GHASH অথেনটিকেশন ট্যাগ মিলিয়ে AEAD নিরাপত্তা দেয় — TLS 1.3-এর প্রধান সাইফার মোড!'
      },
      {
        q: 'In RSA, if p = 5 and q = 11, what is Euler’s totient φ(n)?',
        options: ['55', '40', '44', '50'],
        ans: 1,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '`φ(n) = (p − 1)(q − 1) = (5 − 1)(11 − 1) = 4 × 10` = ==40==।'
      },
      {
        q: 'In RSA with p = 7, q = 11, and public exponent e = 13, what is the private exponent d?',
        options: ['7', '17', '37', '43'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`φ(n) = 6 × 10 = 60`। দরকার `13d ≡ 1 (mod 60)`। পরীক্ষা: `13 × 37 = 481 = 8 × 60 + 1 ≡ 1 (mod 60)` ⇒ ==`d = 37`==!'
      },
      {
        q: 'To create a Digital Signature providing Non-Repudiation, Alice hashes the message and encrypts (signs) the digest using:',
        options: ['Bob’s Public Key', 'Bob’s Private Key', 'Alice’s Private Key', 'Alice’s Public Key'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'ডিজিটাল সিগনেচারে প্রেরক **==নিজের Private Key (Alice’s Private Key)==** দিয়ে হ্যাশ সাইন করে; সবাই Alice-এর Public Key দিয়ে যাচাই করে!'
      },
      {
        q: 'How many symmetric keys are required for pairwise secure communication among 100 users?',
        options: ['100', '200', '4,950', '9,900'],
        ans: 2,
        tag: 'BCC',
        examTag: 'BCC',
        exp: 'সূত্র: `n(n − 1)/2 = 100 × 99 / 2` = ==4,950== keys! (Asymmetric হলে মাত্র `2 × 100 = 200` keys লাগতো!)'
      },
      {
        q: 'What is the approximate computational complexity of finding a hash collision via the Birthday Attack on an n-bit cryptographic hash?',
        options: ['O(n)', 'O(2^n)', 'O(2^(n/2))', 'O(n²)'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Birthday Paradox-এর কারণে `n`-বিট হ্যাশে কলিশন খুঁজতে `2^n` নয়, বরং ==`O(2^(n/2))`== ট্রায়াল যথেষ্ট! (SHA-256 → `2^128`।)'
      },
      {
        q: 'Which major vulnerability affects plain (unauthenticated) Diffie–Hellman key exchange?',
        options: ['SQL Injection', 'Man-in-the-Middle (MITM) Attack', 'Padding Oracle Attack', 'ECB Pattern Leakage'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'মৌলিক DH পাবলিক ভ্যালুর পরিচয় যাচাই (Authentication) করে না — তাই ==Man-in-the-Middle (MITM) Attack== ঝুঁকিপূর্ণ!'
      },
      {
        q: 'Approximately what RSA key size offers equivalent security to a 256-bit ECC (Elliptic Curve Cryptography) key?',
        options: ['256-bit RSA', '1024-bit RSA', '2048-bit RSA', '3072-bit RSA'],
        ans: 3,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'ECDLP অনেক বেশি কঠিন হওয়ায় **`ECC 256-bit ≈ RSA 3072-bit`** (প্রায় `128-bit` সিমেট্রিক নিরাপত্তার সমতুল্য!)।'
      },
      {
        q: 'Which statement about Meet-in-the-Middle attack on Double DES (2DES) is TRUE?',
        options: ['2DES gives full 112-bit security', '2DES is reduced to roughly 57-bit effective work, nearly as weak as single DES', '2DES eliminates the need for IV', '2DES uses 256-bit blocks'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Meet-in-the-Middle আক্রমণে মাঝখানের মান স্টোর করে ২DES মাত্র ==`O(2^57)`== অপারেশনে ভাঙে — তাই 3DES উদ্ভাবন করা হয়েছিল!'
      },
      {
        q: 'Which security property does HMAC provide, and which one does it NOT provide?',
        options: ['Provides Non-Repudiation, not Integrity', 'Provides Integrity & Authentication, NOT Non-Repudiation', 'Provides Confidentiality only', 'Provides neither Integrity nor Authentication'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'প্রেরক ও প্রাপক উভয়ের কাছেই একই শেয়ার্ড কী থাকায় HMAC ==Integrity ও Authentication দেয়, কিন্তু Non-Repudiation দেয় না!==।'
      },
      {
        q: 'Which classical cipher is mathematically PROVEN to achieve Perfect Secrecy (unbreakable) when key rules are strictly followed?',
        options: ['Playfair Cipher', 'Vigenère Cipher', 'One-Time Pad (Vernam)', 'Caesar Cipher'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সত্যিকারের র‍্যান্ডম, সমান বা বড় দৈর্ঘ্যের এবং একবারই ব্যবহৃত কী হলে ==One-Time Pad (Vernam)== Shannon-এর Perfect Secrecy নিশ্চিত করে!'
      },
      {
        q: 'Which algorithm is BEST suited for storing user passwords in a modern banking database?',
        options: ['Unsalted MD5', 'Fast SHA-256', 'AES-ECB', 'Argon2id (or bcrypt) with a unique per-user salt'],
        ans: 3,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'পাসওয়ার্ডে দ্রুত হ্যাশ (MD5/SHA-256) ব্রুট-ফোর্স করা সহজ; ইউনিক `Salt`সহ ধীর ও মেমোরি-হার্ড ==`Argon2id` (বা `bcrypt`)== সেরা!'
      },
      {
        q: 'In AES round transformations, which operation is OMITTED in the final round?',
        options: ['SubBytes', 'ShiftRows', 'MixColumns', 'AddRoundKey'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'ডিক্রিপশন সার্কিট প্রতিসাম্য বজায় রাখতে AES-এর শেষ রাউন্ডে ==`MixColumns`== বাদ দেওয়া হয়!'
      },
      {
        q: 'Which cryptographic hash family uses the Sponge Construction and is immune to Merkle–Damgård Length Extension attacks?',
        options: ['MD5', 'SHA-1', 'SHA-256', 'SHA-3 (Keccak)'],
        ans: 3,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: 'MD5, SHA-1 ও SHA-256 Merkle–Damgård ভিত্তিক; **==`SHA-3 (Keccak)`==** Sponge Construction ব্যবহার করে বলে Length Extension থেকে মুক্ত!'
      },
      {
        q: 'Which AES mode converts a block cipher into a parallelizable stream cipher requiring NO padding, provided the (Key, Nonce) pair is never reused?',
        options: ['ECB', 'CBC', 'CTR', '3DES-EDE'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '**==CTR (Counter Mode)==** `Nonce‖Counter` এনক্রিপ্ট করে XOR করে — উভয় দিকেই প্যারালাল ও প্যাডিং লাগে না!'
      },
      {
        q: 'Why does TLS/HTTPS use Hybrid Encryption (ECDHE/RSA + AES-GCM) instead of encrypting the entire webpage directly with RSA?',
        options: ['RSA cannot encrypt ASCII text', 'RSA is ~1000× slower and limited to small plaintext blocks', 'AES keys cannot be rotated', 'Browsers do not support RSA certificates'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'RSA জটিল মডুলার এক্সপোনেনসিয়েশনের কারণে ==প্রায় ১০০০× ধীর== ও ছোট ব্লকে সীমাবদ্ধ; তাই RSA/ECDHE শুধু সেশন কী বিনিময় করে, বাল্ক ডেটা চলে AES-GCM-এ!'
      },
      {
        q: 'In Shannon’s cipher design principles, what does Diffusion (Avalanche Effect) achieve?',
        options: ['Hides the relationship between key and ciphertext via S-boxes', 'Spreads the influence of a single plaintext bit across ~50% of ciphertext bits', 'Eliminates the need for keys', 'Compresses ciphertext to half size'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Confusion = S-box (key-ciphertext সম্পর্ক আড়াল); **==Diffusion==** = প্লেইনটেক্সটের ১ বিট বদলালে সাইফারটেক্সটের ~50% বিট বদলে দেওয়া (Avalanche Effect)!'
      }
    ],
    written: [
      {
        q: 'Explain the complete RSA algorithm mathematically. Using primes p = 13, q = 17, and e = 5, find n, φ(n), and d. Encrypt plaintext M = 10 and verify decryption. Also explain why textbook RSA requires OAEP padding and why HTTPS combines RSA/ECDHE with AES-GCM.',
        marks: 10,
        diagram: 'fig-net-crypto-rsa',
        framework: '১) RSA ৫ ধাপ → ২) n, φ(n), d নির্ণয় → ৩) C = 10^5 mod 221 ও ডিক্রিপশন যাচাই → ৪) OAEP প্যাডিং ও Hybrid Encryption যুক্তি',
        modelAnswer: `Step 1 (Key Generation — \`p = 13, q = 17, e = 5\`):
• \`n = 13 × 17\` = **\`221\`**
• \`φ(n) = (13 − 1)(17 − 1) = 12 × 16\` = **\`192\`**
• \`gcd(5, 192) = 1\` ✓
• \`5d ≡ 1 (mod 192)\` ⇒ try \`192×2 + 1 = 385\`; \`385 / 5\` = **\`77\`**! So ==\`d = 77\`==.

Step 2 (Encryption: \`M = 10\`, \`C = 10^5 mod 221\`):
• \`10^2 = 100\`
• \`10^4 = 100^2 = 10,000 = 45×221 + 55 ≡ 55 (mod 221)\`
• \`C = 10^4 · 10 ≡ 55 × 10 = 550 = 2×221 + 108\` ⇒ ==\`C = 108\`==

Step 3 (Decryption Verification: \`108^77 mod 221\`):
\`77 = 64 + 8 + 4 + 1\`. Using square-and-multiply mod 221:
\`108^1 = 108\`, \`108^2 = 11664 ≡ 172\`, \`108^4 ≡ 172^2 ≡ 191\`, \`108^8 ≡ 191^2 ≡ 16\`, \`108^16 ≡ 16^2 ≡ 35\`, \`108^32 ≡ 35^2 ≡ 120\`, \`108^64 ≡ 120^2 ≡ 35\`.
Product: \`35 × 16 × 191 × 108 mod 221 = 10\` ==✓==!

Step 4 (Why OAEP Padding & Hybrid Encryption):
• **OAEP Padding**: Textbook RSA deterministic (একই \`M\` দিলে একই \`C\`!) ও multiplicative malleable (\`E(M₁)·E(M₂)=E(M₁M₂)\`)। **OAEP** র‍্যান্ডমনেস জুড়ে CPA/CCA নিরাপত্তা দেয়।
• **Hybrid (RSA/ECDHE + AES-GCM)**: RSA ~1000× ধীর ও ব্লক সীমাবদ্ধ; তাই অ্যাসিমেট্রিক শুধু সেশন কী নিরাপদে বিনিময় করে, আর বাল্ক ডেটা দ্রুত AES-GCM-এ চলে!`
      },
      {
        q: 'Describe the Diffie–Hellman Key Exchange protocol and demonstrate numerically a Man-in-the-Middle (MITM) attack using p = 23, g = 5, Alice secret a = 4, Bob secret b = 3, and Mallory secret m = 10. How does TLS prevent this MITM attack, and why is ECC preferred over RSA today?',
        marks: 10,
        framework: '১) বৈধ DH এক্সচেঞ্জ হিসাব → ২) Mallory-র MITM ট্রেস (K_AM, K_BM) → ৩) Certificate/Signature দিয়ে প্রতিরোধ → ৪) ECC 256b ≈ RSA 3072b সুবিধা',
        modelAnswer: `Step 1 (Legitimate Diffie–Hellman — \`p = 23, g = 5, a = 4, b = 3\`):
• Alice sends \`A = 5^4 mod 23 = 625 mod 23 = 27×23 + 4\` = **\`4\`**
• Bob sends \`B = 5^3 mod 23 = 125 mod 23 = 5×23 + 10\` = **\`10\`**
• Shared secret: Alice = \`10^4 mod 23 = 10,000 mod 23\` = ==\`18\`==; Bob = \`4^3 mod 23 = 64 mod 23\` = ==\`18\`== ✓

Step 2 (Mallory MITM Attack — \`m = 10\`):
• Mallory sends \`M_pub = 5^10 mod 23 = (5^5)^2 mod 23 = (3125 mod 23)^2 = 20^2 mod 23 = 400 mod 23\` = **\`9\`** to both!
• Alice computes \`K_AM = 9^4 mod 23 = 81^2 ≡ 12^2 = 144 mod 23\` = ==\`6\`== (Mallory: \`4^10 mod 23 = 6\` ✓)
• Bob computes \`K_BM = 9^3 mod 23 = 729 mod 23\` = ==\`16\`== (Mallory: \`10^10 mod 23 = 16\` ✓)
• Mallory reads/modifies all traffic invisibly between Alice and Bob!

Step 3 (MITM Prevention & ECC Advantage):
• **TLS Prevention**: সার্ভার তার **X.509 Certificate**-এর Private Key দিয়ে \`ECDHE\` পাবলিক প্যারামিটার সাইন করে (তাই Mallory জাল কী পাঠাতে পারে না!)।
• **ECC over RSA**: \`ECC 256-bit ≈ RSA 3072-bit\` — ছোট কী, দ্রুত হ্যান্ডশেক, কম ব্যান্ডউইথ ও IoT/মোবাইলে সাশ্রয়ী!`
      },
      {
        q: 'Compare DES, 3DES, and AES (block size, key size, rounds, internal structure, security). Then compare ECB, CBC, CTR, and GCM modes of operation, highlighting IV/Nonce rules, parallelizability, padding, and AEAD.',
        marks: 10,
        framework: '১) DES/3DES/AES তুলনা + ৪টি AES রাউন্ড ধাপ → ২) ECB/CBC/CTR/GCM তুলনা → ৩) কেন আধুনিক TLS 1.3-এ AES-GCM বাধ্যতামূলক',
        modelAnswer: `Step 1 (DES vs 3DES vs AES):
• **DES**: Feistel, \`64 b\` block, \`56 b\` eff. key, \`16\` rounds → **Broken** (\`2^56 ≈ 10 hr\`).
• **3DES (EDE)**: Feistel ×3, \`64 b\` block, \`112 b\` eff. key, \`48\` rounds → **Deprecated** (ধীর + Sweet32 \`64 b\` block ঝুঁকি)।
• **AES (Rijndael)**: SPN (\`GF(2^8)\`), সর্বদা **\`128 b\` block**, কী \`128/192/256 b\` → যথাক্রমে **\`10/12/14\` rounds**। ৪টি রাউন্ড ধাপ: \`SubBytes → ShiftRows → MixColumns (শেষ রাউন্ডে বাদ) → AddRoundKey\`।

Step 2 (Block Modes Comparison):
• **ECB**: প্যাডিং লাগে, প্যারালাল, কিন্তু একই ব্লক = একই সাইফারটেক্সট (**প্যাটার্ন ফাঁস — নিষিদ্ধ!**)।
• **CBC**: র‍্যান্ডম **IV** ও PKCS#7 প্যাডিং লাগে; **Enc সিরিয়াল**, Dec প্যারালাল; MAC ছাড়া Padding Oracle ঝুঁকি!
• **CTR**: \`Nonce ‖ Counter\` স্ট্রিম মোড; প্যাডিং লাগে না, **Enc ও Dec উভয়ই প্যারালাল**; \`(Key, Nonce)\` পুনর্ব্যবহার মারাত্মক!
• **GCM (AEAD)**: CTR + **GHASH** অথেনটিকেশন ট্যাগ — Confidentiality + Integrity + Authenticity একসাথে দেয়; TLS 1.3-এর স্ট্যান্ডার্ড!`
      },
      {
        q: 'Define Pre-image Resistance, Second Pre-image Resistance, and Collision Resistance for cryptographic hashes. Derive/explain the Birthday Attack bound 2^(n/2) and explain why MD5 and SHA-1 are deprecated. Contrast SHA-256, SHA-3, HMAC, and Digital Signatures (including password hashing best practices).',
        marks: 15,
        framework: '১) ৩টি হ্যাশ বৈশিষ্ট্য ও জটিলতা → ২) Birthday Attack সূত্র ও MD5/SHA-1 পতন → ৩) SHA-256/SHA-3/HMAC/Digital Sig তুলনা → ৪) পাসওয়ার্ডে Salt + Argon2id',
        modelAnswer: `Step 1 (Three Hash Security Properties — n-bit digest):
1. **Pre-image Resistance (One-way)**: প্রদত্ত \`h\` থেকে \`H(M)=h\` খুঁজে পাওয়া অসম্ভব (**\`O(2^n)\`**)।
2. **2nd Pre-image Resistance**: প্রদত্ত \`M₁\`-এর জন্য ভিন্ন \`M₂\` খুঁজে \`H(M₁)=H(M₂)\` অসম্ভব (**\`O(2^n)\`**)।
3. **Collision Resistance**: যেকোনো দুটি ভিন্ন \`M₁ ≠ M₂\` খুঁজে \`H(M₁)=H(M₂)\` অসম্ভব (**\`O(2^(n/2))\`**)।

Step 2 (Birthday Attack Bound & MD5/SHA-1 Deprecation):
\`N = 2^n\` সম্ভাব্য হ্যাশ থেকে \`k\` টি স্বাধীন নমুনা নিলে কোনো কলিশন না হওয়ার সম্ভাবনা:
P(no coll) = ∏(1 − [[i|N]]) for i=0..k−1 ≈ e^(−[[k(k−1)|2N]])।
P(collision) = 0.5 বসালে: [[k²|2N]] ≈ ln 2 ≈ 0.693 ⇒ **\`k ≈ 1.1774 × √N = 1.1774 × 2^(n/2)\`**!
ফলে **MD5 (\`128 b\`)** মাত্র \`~2^64\` (এবং গাণিতিক ত্রুটিতে সেকেন্ডেই!) ও **SHA-1 (\`160 b\`)** \`~2^80\` (SHAttered 2017!) এ ভেঙে যাওয়ায় উভয়ই পরিত্যক্ত; আজ **SHA-256 (\`2^128\`)** বা **SHA-3** ব্যবহৃত হয়।

Step 3 (SHA-256 vs SHA-3 vs HMAC vs Digital Signature):
• **SHA-256** (Merkle–Damgård) সরাসরি \`H(K‖M)\` করলে Length Extension Attack হয়; **SHA-3 (Keccak)** Sponge হওয়ায় মুক্ত।
• **HMAC** = \`H((K′⊕opad)‖H((K′⊕ipad)‖M))\` → Integrity + Auth দেয় (**Non-Repudiation নয়** — শেয়ার্ড কী!)।
• **Digital Signature** = \`Sign_priv(SHA-256(M))\` → **Integrity + Auth + Non-Repudiation** সবই দেয়!

Step 4 (Password Hashing Best Practices):
দ্রুত হ্যাশ (\`SHA-256/MD5\`) GPU দিয়ে বিলিয়ন/সেকেন্ড ক্র্যাক হয়। তাই প্রতি ব্যবহারকারীর **ইউনিক ক্রিপ্টোগ্রাফিক Salt** + ধীর, মেমোরি-হার্ড **\`Argon2id\`** (অথবা \`bcrypt\` / \`scrypt\`) ব্যবহার বাধ্যতামূলক!`
      }
    ]
  }
];

module.exports = CHAPTERS_5_TO_7;
