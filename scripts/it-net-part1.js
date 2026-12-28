// IT & CSE Book 3 of 4: Computer Networks, Subnetting, Cloud & Cyber Security
// Part 1 (Chapters 1–4 | BB Assistant Programmer, Combined Bank Officer IT, BTCL, BCC, BUET CSE Govt IT)
// Reference: Kurose & Ross (Computer Networking: A Top-Down Approach), Forouzan (Data Communications & Networking), Tanenbaum (Computer Networks), Cisco CCNA

const CHAPTERS_1_TO_4 = [
  // =========================================================================
  // CHAPTER 1: Network Topologies, Switching, OSI vs TCP/IP, Delays, Channel Capacity & Devices
  // =========================================================================
  {
    id: 'it-net-ch1-osi-tcpip-physical',
    title: 'Chapter 1: Network Topologies, Switching, OSI vs TCP/IP, Delays, Nyquist/Shannon & Devices',
    textbook: 'Kurose & Ross • Forouzan • Tanenbaum • BB AP, Combined Bank IT, BTCL, BCC & BUET CSE Govt IT',
    basicsBn: 'বাংলাদেশ ব্যাংক Assistant Programmer (AP), Combined Bank Officer (IT), BTCL, BCC এবং BUET CSE সরকারি IT পরীক্ষায় কম্পিউটার নেটওয়ার্কের ভিত্তি শুরু হয় OSI 7-Layer বনাম TCP/IP 4/5-Layer মডেল, Encapsulation ও PDU, Network Topologies, Circuit বনাম Packet Switching এবং Physical Layer-এর গাণিতিক অঙ্ক (Delay, BDP, Nyquist ও Shannon Capacity) দিয়ে। লিখিত পরীক্ষায় প্রতি বছর অন্তত একটি অঙ্ক আসে Transmission Delay (`T_t = L/R`), Propagation Delay (`T_p = d/v`), Bandwidth-Delay Product (BDP), অথবা Nyquist/Shannon সূত্র থেকে সর্বোচ্চ Bit Rate ও Signal Level নির্ণয়ের ওপর। এই অধ্যায়ে বাংলা ও ইংরেজি হাইব্রিড ব্যাখ্যাসহ ৬টি কোর সেকশন, ৩টি রেফারেন্স টেবিল, ১০টি সূত্র, ৫টি সমাধানকৃত উদাহরণ, ৬টি পরীক্ষকের ফাঁদ, ২০টি যাচাইকৃত MCQ এবং ৪টি লিখিত প্রশ্ন সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Network Topologies & Mesh Cabling Calculations',
        body: 'নেটওয়ার্কের নোডগুলো (PC, Switch, Router) ভৌত বা যৌক্তিকভাবে কীভাবে একে অপরের সাথে যুক্ত তা Topology নির্ধারণ করে। পরীক্ষায় Full Mesh-এর তার (link) সংখ্যা ও পোর্ট সংখ্যা এবং Fault Tolerance তুলনা নিয়মিত আসে।',
        bullets: [
          'Bus Topology (Multipoint): একটি কেন্দ্রীয় Backbone কেবলে সব নোড যুক্ত; খরচ কম, তবে কেবল কাটলে পুরো নেটওয়ার্ক ডাউন হয়। পুরনো 10BASE2/10BASE5 ইথারনেটে ব্যবহৃত হতো।',
          'Star Topology: প্রতিটি নোড আলাদা কেবলে কেন্দ্রীয় Hub/Switch-এ যুক্ত; একটি লিংক নষ্ট হলে শুধু ওই নোড বিচ্ছিন্ন হয়, কিন্তু কেন্দ্রীয় Switch/Hub হলো **Single Point of Failure (SPOF)**। মোট লিংক = `n` (nটি নোডের জন্য)।',
          'Ring Topology: প্রতিটি নোড দুই প্রতিবেশীর সাথে যুক্ত (unidirectional বা dual-ring যেমন FDDI)। ডেটা টোকেন আকারে ঘোরে; একক রিংয়ে একটি ব্রেক পুরো নেটওয়ার্ক বন্ধ করতে পারে।',
          'Full Mesh Topology: প্রতিটি নোড অন্য সব নোডের সাথে সরাসরি dedicated পয়েন্ট-টু-পয়েন্ট লিংকে যুক্ত। `n` নোডের জন্য ফুল-ডুপ্লেক্স লিংক = `n(n−1)/2` এবং প্রতি নোডে I/O পোর্ট = `n−1`। সর্বোচ্চ Fault Tolerance ও নিরাপত্তা, তবে অত্যন্ত ব্যয়বহুল (`O(n²)`)।',
          'Tree (Hierarchical) & Hybrid Topology: একাধিক Star নেটওয়ার্ককে Bus/Core Switch-এর মাধ্যমে যুক্ত করলে Tree হয় — ব্যাংক ও কর্পোরেট ক্যাম্পাসের Core–Distribution–Access মডেল হলো Hybrid/Tree।',
          'Collision Domain vs Broadcast Domain: প্রতিটি **Hub/Repeater** পোর্ট একই Collision ও Broadcast Domain-এ; **Switch/Bridge** প্রতি পোর্টে আলাদা Collision Domain তৈরি করে কিন্তু একই Broadcast Domain রাখে (VLAN না থাকলে); **Router** উভয় Domain-ই আলাদা করে!'
        ]
      },
      {
        heading: 'Circuit Switching vs Packet Switching (Datagram & Virtual Circuit)',
        body: 'ডেটা এক প্রান্ত থেকে অন্য প্রান্তে পাঠাতে মূলত দুটি সুইচিং দর্শন ব্যবহৃত হয়: রিসোর্স রিজার্ভ করে নেওয়া **Circuit Switching** এবং স্টোর-অ্যান্ড-ফরওয়ার্ডভিত্তিক **Packet Switching**।',
        bullets: [
          'Circuit Switching (PSTN/টেলিফোন): কল শুরুর আগে dedicated path ও bandwidth রিজার্ভ করা হয় (Setup → Transfer → Teardown)। ট্রান্সফারের সময় কোনো Queuing Delay থাকে না, কিন্তু ব্যবহারকারী চুপ থাকলে রিসোর্স অপচয় হয়।',
          'FDM বনাম TDM (Circuit Multiplexing): **FDM (Frequency Division)** প্রতিটি কলকে আলাদা ফ্রিকোয়েন্সি ব্যান্ড দেয়; **TDM (Time Division)** প্রতিটি কলকে পুনরাবৃত্ত ফ্রেমে নির্দিষ্ট টাইম স্লট দেয়।',
          'Packet Switching (Internet): ডেটা ছোট **Packet**-এ ভাগ করে পাঠানো হয়; কোনো রিসোর্স আগাম রিজার্ভ হয় না (**Statistical Multiplexing**)। লিংক শেয়ার করায় দক্ষতা বেশি, তবে কনজেশনে Queuing Delay ও Packet Loss হতে পারে।',
          'Store-and-Forward Transmission: প্রতিটি রাউটারকে পুরো প্যাকেট গ্রহণ করার পরই আউটগোয়িং লিংকে ফরওয়ার্ড করতে হয়। `N` প্যাকেট (`L` বিট), `k` হপ/লিংক (সমান হার `R`) হলে মোট ট্রান্সমিশন সময় = `(k + N − 1) × (L/R)`।',
          'Datagram (Connectionless) vs Virtual Circuit (Connection-Oriented): Datagram নেটওয়ার্কে (IP) প্রতিটি প্যাকেট স্বাধীনভাবে রাউট হয় ও আউট-অফ-অর্ডার পৌঁছাতে পারে। Virtual Circuit-এ (ATM, Frame Relay, MPLS) সেটআপের সময় path ও VC identifier নির্ধারিত হয়, তাই প্যাকেট ক্রমানুসারে পৌঁছায়।',
          'Message Switching (লিগ্যাসি): পুরো মেসেজকে একক বড় ইউনিট হিসেবে প্রতিটি হোপে স্টোর-অ্যান্ড-ফরওয়ার্ড করা হতো; বড় বাফার ও অতিরিক্ত বিলম্বের কারণে আধুনিক ইন্টারনেটে অপ্রচলিত।'
        ]
      },
      {
        heading: 'OSI 7-Layer Model vs TCP/IP 4/5-Layer Model & Encapsulation (PDUs)',
        body: 'নেটওয়ার্ক যোগাযোগকে মডুলার করতে ISO তৈরি করেছে **OSI 7-Layer Reference Model** এবং ইন্টারনেটে বাস্তবে চলে **TCP/IP (DoD) 4-Layer** (অথবা 5-Layer Hybrid) মডেল। প্রেরক প্রান্তে ওপর থেকে নিচে হেডার যোগ করাকে **Encapsulation** এবং প্রাপক প্রান্তে হেডার খুলে নেওয়াকে **Decapsulation** বলে।',
        diagram: 'fig-net-osi-tcpip',
        bullets: [
          'L7 Application, L6 Presentation & L5 Session (PDU: Data/Message): **L7** ইউজার-ফেসিং প্রোটোকল (HTTP, DNS, SMTP, FTP, SSH); **L6** ডেটা ফরম্যাট, কম্প্রেশন ও এনক্রিপশন (JPEG, TLS/SSL কনসেপচুয়ালি, ASCII/UTF-8); **L5** সেশন স্থাপন, ডায়ালগ কন্ট্রোল ও চেকপয়েন্ট। TCP/IP-এ এই তিনটিই একক **Application Layer**-এ যুক্ত।',
          'L4 Transport Layer (PDU: Segment / Datagram): **Process-to-Process (End-to-End)** ডেলিভারি নিশ্চিত করে **Port Number** (16-bit: `0–65535`) ব্যবহার করে। **TCP** (Reliable, Connection-Oriented → **Segment**) ও **UDP** (Unreliable, Fast → **Datagram**)।',
          'L3 Network Layer (PDU: Packet): **Host-to-Host (Source-to-Destination)** লজিক্যাল অ্যাড্রেসিং (**IP Address**) ও রাউটিং (IPv4, IPv6, ICMP, OSPF, BGP)। রাউটার প্রতিটি হোপে IP হেডার দেখে ফরওয়ার্ড করে।',
          'L2 Data Link Layer (PDU: Frame): **Node-to-Node (Hop-to-Hop)** ফিজিক্যাল অ্যাড্রেসিং (**48-bit MAC Address**), ফ্রেমিং, এরর ডিটেকশন (CRC/FCS ট্রেলার — **একমাত্র লেয়ার যেখানে হেডার ও ট্রেলার উভয়ই যুক্ত হয়!**) ও ফ্লো কন্ট্রোল। দুটি সাবলেয়ার: **LLC (802.2)** ও **MAC**।',
          'L1 Physical Layer (PDU: Bits): বাইনারি `0`/`1` বিটগুলোকে ইলেকট্রিক্যাল ভোল্টেজ, অপটিক্যাল লাইট পালস বা রেডিও ওয়েভে রূপান্তর করে মাধ্যমে পাঠায়। বিট রেট, লাইন কোডিং (Manchester, NRZ) ও কানেক্টর স্ট্যান্ডার্ড (RJ-45, SFP) নির্ধারণ করে।',
          'TCP/IP 4-Layer vs 5-Layer: মূল RFC 1122 মডেলে ৪টি লেয়ার — Application, Transport, Internet, এবং Network Access (Link)। আধুনিক পাঠ্যবইয়ে (Kurose & Ross) **5-Layer** (Application, Transport, Network, Data Link, Physical) ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Packet Delay Components, Throughput & Bandwidth-Delay Product (BDP)',
        body: 'একটি প্যাকেট সোর্স থেকে ডেস্টিনেশনে পৌঁছাতে চার ধরনের দেরি হয় — মোট নোডাল ডিলে হলো এদের সমষ্টি। এই অঙ্কগুলো ব্যাংক IT ও BUET CSE লিখিত পরীক্ষায় সবচেয়ে বেশিবার এসেছে।',
        bullets: [
          'Processing Delay (`T_proc`): রাউটারে প্যাকেট হেডার পড়া, বিট-এরর চেক করা ও আউটপুট লিংক ঠিক করার সময় (মাইক্রোসেকেন্ড স্কেল)।',
          'Queuing Delay (`T_queue`): আউটপুট লিংকের বাফারে অন্য প্যাকেটের পেছনে অপেক্ষার সময়। ট্রাফিক ইনটেনসিটি `I = L·a / R` (যেখানে `a` = arrival rate) যদি `1`-এর কাছাকাছি হয়, তবে `T_queue` অসীমের দিকে যায়!',
          'Transmission Delay (`T_t = L / R`): প্যাকেটের `L` বিটকে লিংকের ব্যান্ডউইথ `R` (bps)-এ ঠেলতে (push) যত সময় লাগে। এটি **দূরত্বের ওপর নির্ভরশীল নয়**, কেবল প্যাকেট সাইজ ও লিংক স্পিডের ওপর নির্ভর করে!',
          'Propagation Delay (`T_p = d / v`): একটি বিট `d` মিটার দূরত্ব মাধ্যমে `v` বেগে (`≈ 2×10⁸ m/s` কপার/ফাইবারে, `3×10⁸ m/s` শূন্যস্থানে) অতিক্রম করতে যত সময় লাগে। এটি **প্যাকেট সাইজ বা ব্যান্ডউইথের ওপর নির্ভরশীল নয়!**',
          'End-to-End Throughput (Bottleneck Link): একাধিক লিংক সিরিজে থাকলে প্রকৃত থ্রুপুট নির্ধারিত হয় **সবচেয়ে ধীর (bottleneck) লিংকের** হার দ্বারা: `Throughput = min(R_1, R_2, ..., R_k)`।',
          'Bandwidth-Delay Product (`BDP = R × T_p` বা `R × RTT`): একটি লিংকের ভেতর ("pipe") এক মুহূর্তে সর্বোচ্চ কত বিট "in-flight" থাকতে পারে। TCP Window Size নির্ধারণে (`W ≥ R × RTT`) BDP সরাসরি ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Channel Capacity: Nyquist (Noiseless) & Shannon (Noisy) Theorems',
        body: 'একটি চ্যানেল সর্বোচ্চ কত bps হারে নির্ভরযোগ্যভাবে ডেটা বহন করতে পারে তা ব্যান্ডউইথ (`B`, Hz), সিগন্যাল লেভেল (`M`), এবং নয়েজ অনুপাত (`SNR`) দ্বারা সীমাবদ্ধ।',
        bullets: [
          'Nyquist Bit Rate (Noiseless Channel): `C_Nyquist = 2B log₂(M)` bps। এখানে `B` = চ্যানেল ব্যান্ডউইথ (Hz) এবং `M` = পৃথক সিগন্যাল লেভেলের সংখ্যা। লেভেল `M` বাড়ালে বিট রেট বাড়ে, কিন্তু নয়েজের সংবেদনশীলতাও বাড়ে!',
          'Shannon Capacity (Noisy AWGN Channel): `C_Shannon = B log₂(1 + SNR)` bps। এটি তাত্ত্বিক সর্বোচ্চ সীমা যা অতিক্রম করে ত্রুটিমুক্ত যোগাযোগ **অসম্ভব** — সিগন্যাল লেভেল যতই বাড়াও না কেন!',
          'dB থেকে Linear SNR রূপান্তর: `SNR_dB = 10 log₁₀(SNR_linear)` ⇒ `SNR_linear = 10^(SNR_dB / 10)`। **বিশাল ফাঁদ:** শ্যানন সূত্রে কখনোই সরাসরি dB মান বসানো যাবে না! (যেমন `30 dB` মানে `1000`, `30` নয়!)।',
          'Nyquist + Shannon Combined Design: বাস্তবে প্রথমে Shannon দিয়ে সর্বোচ্চ নিরাপদ ক্যাপাসিটি `C` বের করতে হয়, তারপর `2B log₂(M) ≤ C` থেকে বাস্তবসম্মত সিগন্যাল লেভেল `M` (সাধারণত `2`-এর ঘাত) নির্ণয় করা হয়।',
          'Bit Rate vs Baud Rate (Symbol Rate): `Bit Rate = Baud Rate × log₂(M)`। Binary (`M=2`) হলে Bit Rate = Baud Rate; 8-level (`M=8`) হলে প্রতিটি বডে `3` বিট বহন করে।',
          'Signal Attenuation & Decibels: সিগন্যাল শক্তি হ্রাস `dB = 10 log₁₀(P_out / P_in)` (ভোল্টেজের জন্য `20 log₁₀(V_out / V_in)`)। `−3 dB` মানে শক্তি অর্ধেক, `+3 dB` মানে শক্তি দ্বিগুণ, `+10 dB` মানে শক্তি ১০ গুণ।'
        ]
      },
      {
        heading: 'Transmission Media & Network Devices (L1 to L7 Mapping)',
        body: 'বাইনারি বিট বহনকারী Guided/Unguided মাধ্যম এবং OSI লেয়ার অনুযায়ী ডিভাইসগুলোর কার্যপদ্ধতি পরীক্ষায় সরাসরি MCQ ও পার্থক্য প্রশ্ন হিসেবে আসে।',
        bullets: [
          'Twisted Pair (UTP / STP): তামার জোড়া তার যা **crosstalk ও EMI** কমাতে পাকানো থাকে। Cat5e (1 Gbps, 100 m), Cat6 (1–10 Gbps, 55–100 m), Cat6a (10 Gbps, 100 m)। STP-তে ধাতব শিল্ডিং থাকে, তবে দাম ও ইনস্টলেশন জটিলতা বেশি।',
          'Coaxial Cable: কেন্দ্রীয় কপার কোর, ইনসুলেটর, মেটালিক শিল্ড (EMI প্রতিরোধী)। ব্রডব্যান্ড/কেবল টিভিতে ব্যবহৃত; তবে উচ্চ গতির LAN-এ UTP ও Fiber-এর কাছে স্থান হারিয়েছে।',
          'Optical Fiber (SMF vs MMF): **Total Internal Reflection** নীতিতে আলোক পালস বহন করে — EMI-প্রতিরোধী ও দীর্ঘ দূরত্ব। **Single-Mode Fiber (SMF)** লেজার ও সরু কোর (~9 µm) দিয়ে দীর্ঘ দূরত্বে (১০–১০০+ km); **Multi-Mode Fiber (MMF)** LED/VCSEL ও মোটা কোর (50/62.5 µm) দিয়ে ক্যাম্পাস/বিল্ডিংয়ের ভেতরে (≤ 2 km)।',
          'L1 Devices — Repeater & Hub: কোনো অ্যাড্রেস (MAC বা IP) বোঝে না; কেবল দুর্বল ইলেকট্রিক্যাল সিগন্যাল রিজেনারেট/অ্যামপ্লিফাই করে এবং সব পোর্টে ব্রডকাস্ট করে। **Hub = Multiport Repeater** (Half-Duplex, ১টি Collision Domain)।',
          'L2 Devices — Bridge & Switch: **MAC Address Table (CAM Table)** দেখে ফ্রেম শুধু গন্তব্য পোর্টে ফরওয়ার্ড করে (Learn, Forward, Filter, Flood)। প্রতি পোর্টে আলাদা Collision Domain ও Full-Duplex। **NIC**-ও L1+L2 ডিভাইস (unique 48-bit MAC)।',
          'L3 & L7 Devices — Router, L3 Switch & Gateway: **Router (L3)** IP অ্যাড্রেস ও রাউটিং টেবিল দেখে ভিন্ন নেটওয়ার্ক যুক্ত করে ও **Broadcast ব্লক করে**। **Gateway (L7)** সম্পূর্ণ ভিন্ন প্রোটোকল স্ট্যাক/অ্যাপ্লিকেশনকে (যেমন VoIP/Email/Proxy) অনুবাদ ও সংযুক্ত করে।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 1.1: OSI 7 Layers vs TCP/IP Model — PDU, Addressing, Protocols & Devices',
        headers: ['OSI Layer', 'TCP/IP (4-Layer)', 'PDU Name', 'Addressing Type', 'Key Protocols', 'Representative Devices'],
        rows: [
          ['7. Application', 'Application', 'Data / Message', 'Domain / URL / URI', 'HTTP, DNS, SMTP, FTP, SSH', 'Gateway, Proxy, WAF'],
          ['6. Presentation', 'Application', 'Data / Message', 'Format / MIME', 'TLS/SSL*, JPEG, ASCII, UTF-8', 'Gateway, TLS Offloader'],
          ['5. Session', 'Application', 'Data / Message', 'Session ID', 'NetBIOS, RPC, SIP, PPTP', 'Gateway, Load Balancer'],
          ['4. Transport', 'Transport', 'Segment / Datagram', 'Port No. (16-bit)', 'TCP, UDP, SCTP, QUIC*', 'Stateful Firewall, L4 LB'],
          ['3. Network', 'Internet', 'Packet', 'IP Address (32/128-bit)', 'IPv4, IPv6, ICMP, OSPF, BGP', 'Router, L3 Switch'],
          ['2. Data Link', 'Network Access', 'Frame (Hdr+FCS)', 'MAC Address (48-bit)', 'Ethernet 802.3, Wi-Fi, PPP, ARP*', 'Switch, Bridge, NIC, AP'],
          ['1. Physical', 'Network Access', 'Bits (0 / 1)', 'None (Signal/Pin)', '100BASE-TX, SONET, DSL, NRZ', 'Repeater, Hub, Modem'],
          ['Encap. Order', 'Top → Bottom', 'Data→Seg→Pkt→Frm→Bit', 'Adds header each layer', 'L2 adds trailer (FCS/CRC)', 'Decap reverses order']
        ]
      },
      {
        title: 'Table 1.2: Network Topologies & Switching Techniques Comparison',
        headers: ['Topology / Mode', 'Links (n Nodes)', 'Ports per Node', 'Fault Tolerance', 'Cost / Complexity', 'Key Exam Feature'],
        rows: [
          ['Bus', '1 backbone + n drops', '1 transceiver', 'Low (backbone SPOF)', 'Very Low', 'Legacy 10BASE2/5, terminators'],
          ['Star', 'n cables', '1 (+ hub/switch)', 'Medium (central SPOF)', 'Low–Medium', 'Most common modern LAN'],
          ['Ring', 'n (dual = 2n)', '2 (dual = 4)', 'Low (dual ring = High)', 'Medium', 'Token passing, FDDI dual ring'],
          ['Full Mesh', 'n(n−1)/2 duplex', 'n − 1', 'Highest (redundant)', 'Very High O(n²)', 'WAN backbone / core links'],
          ['Tree / Hybrid', 'Hierarchical edges', 'Varies by tier', 'Medium–High (redundant)', 'Medium–High', 'Core-Dist-Access campus'],
          ['Circuit Switching', 'Dedicated path', 'Reserved slot/band', 'Drops call on path break', 'Low eff. if idle', 'Setup delay, zero jitter'],
          ['Datagram Packet', 'Shared links', 'Dynamic queues', 'High (reroutes packets)', 'High efficiency', 'Out-of-order possible (IP)'],
          ['Virtual Circuit', 'Shared + VC ID', 'Label table', 'Medium (re-setup path)', 'High efficiency', 'In-order delivery (MPLS/ATM)']
        ]
      },
      {
        title: 'Table 1.3: Transmission Media & Network Devices Layer Summary',
        headers: ['Item / Medium', 'Type / Layer', 'Max Distance / Speed', 'Collision Domain', 'Broadcast Domain', 'Primary Advantage / Limit'],
        rows: [
          ['Cat5e / Cat6 UTP', 'Guided (Copper)', '100 m (1–10 Gbps)', 'N/A (Medium)', 'N/A (Medium)', 'Low cost, EMI sensitive'],
          ['STP (Shielded TP)', 'Guided (Copper)', '100 m (10+ Gbps)', 'N/A (Medium)', 'N/A (Medium)', 'Better EMI shield, costly'],
          ['Coaxial Cable', 'Guided (Copper)', '~500 m (10BASE5/CATV)', 'N/A (Medium)', 'N/A (Medium)', 'Good shield, rigid/legacy'],
          ['Multi-Mode Fiber', 'Guided (LED/VCSEL)', '≤ 2 km (10–100 Gbps)', 'N/A (Medium)', 'N/A (Medium)', 'Campus LAN, modal dispersion'],
          ['Single-Mode Fiber', 'Guided (Laser)', '10–100+ km (100G+)', 'N/A (Medium)', 'N/A (Medium)', 'Long-haul WAN, zero EMI'],
          ['Repeater / Hub', 'Layer 1 (Physical)', 'Signal boost / broadcast', '1 shared domain', '1 shared domain', 'Half-duplex, no MAC lookup'],
          ['Bridge / Switch', 'Layer 2 (Data Link)', 'MAC table forwarding', '1 per port (split)', '1 shared (per VLAN)', 'Full-duplex, CAM learning'],
          ['Router', 'Layer 3 (Network)', 'IP routing table', '1 per interface', '1 per interface (split)', 'Blocks broadcasts, WAN link'],
          ['Gateway / Proxy', 'Layer 7 (Application)', 'Protocol translation', 'Separate networks', 'Separate networks', 'Connects dissimilar systems']
        ]
      }
    ],
    formulas: [
      {
        name: 'Full Mesh Duplex Links & Ports',
        eq: 'Links = [[n(n − 1)|2]]   |   Ports_per_node = n − 1',
        note: 'Applies to full-duplex point-to-point links; for half-duplex pairs it is the same link count, while simplex unidirectional requires n(n−1) links.'
      },
      {
        name: 'Transmission Delay',
        eq: 'T_t = [[L|R]]   (seconds)',
        note: 'L = packet length in bits (remember 1 Byte = 8 bits!), R = link bandwidth in bps.'
      },
      {
        name: 'Propagation Delay',
        eq: 'T_p = [[d|v]]   (seconds)',
        note: 'd = physical distance in meters, v = signal speed (≈ 2×10⁸ m/s in copper/fiber, 3×10⁸ m/s in vacuum/air).'
      },
      {
        name: 'Total Nodal & End-to-End Delay',
        eq: 'T_total = T_proc + T_queue + T_t + T_p',
        note: 'For k identical store-and-forward hops sending N packets (ignoring proc/queue): T_e2e = (k + N − 1) T_t + k T_p.'
      },
      {
        name: 'Bandwidth-Delay Product (BDP)',
        eq: 'BDP_oneway = R × T_p   |   BDP_RTT = R × RTT',
        note: 'Maximum bits in flight simultaneously; sizes the TCP receive/congestion window for full pipe utilization.'
      },
      {
        name: 'End-to-End Bottleneck Throughput',
        eq: 'Throughput = min(R_1, R_2, ..., R_k)',
        note: 'The slowest link along a dedicated serial path caps the sustainable transfer rate.'
      },
      {
        name: 'Nyquist Bit Rate (Noiseless Channel)',
        eq: 'C_Nyquist = 2 B log₂(M)   (bps)',
        note: 'B = channel bandwidth in Hz; M = number of discrete signal levels.'
      },
      {
        name: 'Shannon Channel Capacity (Noisy Channel)',
        eq: 'C_Shannon = B log₂(1 + SNR_linear)   (bps)',
        note: 'Absolute theoretical upper bound on error-free bit rate in AWGN; always convert dB to linear first!'
      },
      {
        name: 'Decibel & Linear SNR Conversion',
        eq: 'SNR_dB = 10 log₁₀(SNR_linear)   ⇒   SNR_linear = 10^(SNR_dB / 10)',
        note: 'Power ratio uses 10 log₁₀; voltage/amplitude ratio uses 20 log₁₀(V₂ / V₁).'
      },
      {
        name: 'Bit Rate vs Baud (Symbol) Rate',
        eq: 'Bit_Rate = Baud_Rate × log₂(M)   = [[Baud_Rate × log₂(M)|1]]',
        note: 'Each baud (signal element/symbol) encodes log₂(M) bits; M = 16 gives 4 bits per symbol.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 1.1: Transmission vs Propagation Delay & One-Way/RTT BDP',
        problem: 'A 1500-Byte Ethernet packet is transmitted over a 2,000 km fiber link at bandwidth `R = 10 Mbps`. Assume signal propagation speed `v = 2×10⁸ m/s`. Calculate: (a) Transmission delay `T_t`, (b) Propagation delay `T_p`, (c) Total one-way delay (ignoring processing & queuing), and (d) Bandwidth-Delay Product (BDP) for a round-trip (`RTT = 2 T_p`).',
        steps: `Given Data:
• Packet size: \`L = 1500 Bytes = 1500 × 8 = 12,000 bits\`
• Bandwidth: \`R = 10 Mbps = 10⁷ bps\`
• Distance: \`d = 2,000 km = 2×10⁶ m\`
• Speed: \`v = 2×10⁸ m/s\`

Step 1 (Transmission Delay):
T_t = [[L|R]] = [[12,000|10⁷]] = 0.0012 s = ==1.2 ms==

Step 2 (Propagation Delay):
T_p = [[d|v]] = [[2×10⁶|2×10⁸]] = 0.01 s = ==10 ms==

Step 3 (Total One-Way Delay):
T_total = T_t + T_p = 1.2 + 10 = ==11.2 ms==

Step 4 (Round-Trip BDP):
RTT = 2 × T_p = 20 ms = 0.02 s
BDP_RTT = R × RTT = 10⁷ × 0.02 = 200,000 bits = [[200,000|8]] = ==25,000 Bytes (25 KB)==

Answer: T_t = ==1.2 ms==, T_p = ==10 ms==, Total = ==11.2 ms==, BDP_RTT = ==200,000 bits (25 KB)==`,
        shortcut: 'সতর্কতা: SI নেটওয়ার্কিংয়ে `10 Mbps = 10⁷ bps` এবং Byte-কে সর্বদা `×8` করে bit করো! এক লিংকে **T_t < T_p** হলে তাকে *long-fat pipe* বলে।'
      },
      {
        title: 'Example 1.2: Nyquist & Shannon Combined Channel Design (Max Signal Levels M)',
        problem: 'A communication channel has bandwidth `B = 1 MHz` and a linear signal-to-noise ratio of `SNR = 63` (approx. `18 dB`). Calculate: (a) Shannon maximum channel capacity, (b) Maximum number of signal levels `M` using Nyquist formula to achieve this capacity, and (c) How many bits per symbol (baud) are sent.',
        steps: `Given Data:
• Bandwidth: \`B = 1 MHz = 10⁶ Hz\`
• Linear SNR: \`SNR_linear = 63\`

Step 1 (Shannon Capacity):
C = B log₂(1 + SNR_linear) = 10⁶ × log₂(1 + 63)
= 10⁶ × log₂(64) = 10⁶ × 6 = ==6 Mbps==

Step 2 (Apply Nyquist to Find Signal Levels M):
C_Nyquist = 2 B log₂(M) = 6 × 10⁶
⇒ 2 × 10⁶ × log₂(M) = 6 × 10⁶
⇒ log₂(M) = [[6|2]] = 3
⇒ M = 2³ = ==8 signal levels==

Step 3 (Bits per Symbol):
n = log₂(M) = log₂(8) = ==3 bits/symbol==

Answer: C_max = ==6 Mbps==, Signal Levels M = ==8==, Bits/baud = ==3==`,
        shortcut: 'পরীক্ষায় dB দেওয়া থাকলে আগে `10^(dB/10)` দিয়ে linear করো! `SNR = 30 dB ⇒ 1000`, `20 dB ⇒ 100`, `18 dB ≈ 63`।'
      },
      {
        title: 'Example 1.3: Shannon Capacity with dB Trap (3 kHz Telephone Line at 30 dB)',
        problem: 'A voice-grade telephone channel has bandwidth `B = 3 kHz` and `SNR = 30 dB`. Find (a) the theoretical Shannon capacity, and (b) the Nyquist bit rate if `M = 8` signal levels are used.',
        steps: `Given Data:
• \`B = 3 kHz = 3000 Hz\`
• \`SNR_dB = 30 dB\`

Step 1 (Convert SNR from dB to Linear):
SNR_linear = 10^(30/10) = 10³ = ==1000==

Step 2 (Shannon Capacity):
C_Shannon = 3000 × log₂(1 + 1000) = 3000 × log₂(1001)
Since 2¹⁰ = 1024, log₂(1001) ≈ 9.9672
⇒ C_Shannon ≈ 3000 × 9.9672 ≈ ==29,902 bps (≈ 29.9 kbps)==

Step 3 (Nyquist Rate for M = 8):
C_Nyquist = 2 × 3000 × log₂(8) = 6000 × 3 = ==18,000 bps (18 kbps)==

Answer: Shannon = ==29.9 kbps==, Nyquist (M=8) = ==18 kbps==`,
        shortcut: 'মনে রাখার সুপার ফ্যাক্ট: `3 kHz` ভয়েস লাইন + `30 dB` SNR ≈ **30 kbps** (`log₂(1001) ≈ 10`) — এটাই ডায়াল-আপ মডেমের ক্লাসিক সীমা!'
      },
      {
        title: 'Example 1.4: Store-and-Forward Packet Switching Delay Across Multiple Hops',
        problem: 'A message of size `40,000 bits` is divided into `N = 5` equal packets (each `L = 8,000 bits`) and sent from Host A to Host B across `k = 3` identical links (2 intermediate routers) each of rate `R = 1 Mbps`. Ignore propagation, processing, and queuing delays. Compare (a) sending as `5` packets (pipelined), and (b) sending as `1` unsplit `40,000-bit` message.',
        steps: `Given Data:
• Total data = \`40,000 bits\`, \`N = 5\` packets ⇒ \`L = 8,000 bits/packet\`
• Hops \`k = 3\`, Link rate \`R = 1 Mbps = 10⁶ bps\`
• Per-packet transmission time: T_t = [[8,000|10⁶]] = ==8 ms==

Step 1 (Pipelined Packet Switching — 5 Packets):
First packet finishes at destination after \`k × T_t = 3 × 8 = 24 ms\`.
Each of the remaining \`N − 1 = 4\` packets arrives every \`T_t = 8 ms\`.
T_packet = (k + N − 1) × T_t = (3 + 5 − 1) × 8 = 7 × 8 = ==56 ms==

Step 2 (Unsplit Message Switching — 1 Message):
Single message transmission time: T_msg = [[40,000|10⁶]] = 40 ms
Across 3 store-and-forward hops:
T_unsplit = 3 × 40 = ==120 ms==

Step 3 (Time Saved by Pipelining):
Saved = 120 − 56 = ==64 ms (53.3% faster!)==

Answer: Packet Switching = ==56 ms== vs Unsplit Message = ==120 ms==`,
        shortcut: 'সব সমান লিংক হলে সরাসরি সূত্র: **`(k + N − 1) × (L / R)`** — এখানে `k = লিংক সংখ্যা` (রাউটার সংখ্যা নয়! ২ রাউটার মানে ৩ লিংক)!'
      },
      {
        title: 'Example 1.5: Full Mesh Links, Ports & Bottleneck Throughput',
        problem: '(a) A bank connects `8` core data centers in a Full Mesh topology with dedicated full-duplex fiber links. How many fiber links are required in total and how many interface ports are needed per center? (b) A file transfer traverses 3 serial links of capacities `50 Mbps`, `12 Mbps`, and `100 Mbps`. How long does it take to transfer a `90 MB` (megabyte) file at bottleneck rate (decimal `1 MB = 10⁶ Bytes`)?',
        steps: `Part (a) — Full Mesh Topology:
• \`n = 8\` nodes
• Total duplex links = [[n(n − 1)|2]] = [[8 × 7|2]] = ==28 links==
• Ports per node = n − 1 = 8 − 1 = ==7 ports/center==

Part (b) — Bottleneck Transfer Time:
• End-to-end throughput = min(50, 12, 100) = ==12 Mbps==
• File size in bits = \`90 MB × 8 bits/Byte = 720 Mbits = 7.2 × 10⁸ bits\`
• Transfer time = [[720 Mbits|12 Mbps]] = ==60 seconds==

Answer: (a) ==28 links, 7 ports/node==; (b) ==60 seconds==`,
        shortcut: 'বড় হাতের **B** = Byte, ছোট হাতের **b** = bit! `90 MB = 720 Mb` — পরীক্ষায় ৮ দিয়ে গুণ করতে ভুলে গেলে `7.5 s` উত্তর ভুল আসবে!'
      }
    ],
    setterTraps: [
      'Trap 1 (dB inside Shannon Formula): Shannon সূত্র `B log₂(1 + SNR)`-এ সরাসরি `30 dB` বসালে ভুল উত্তর আসবে! সর্বদা `SNR_linear = 10^(dB/10)` দিয়ে রূপান্তর করো (`30 dB = 1000`)।',
      'Trap 2 (Bytes vs Bits in T_t & Throughput): ফাইল/প্যাকেট সাইজ সাধারণত Bytes (B বা MB) এ থাকে, আর ব্যান্ডউইথ bits/sec (bps বা Mbps) এ থাকে — `×8` করতে ভুলেই যায় অধিকাংশ পরীক্ষার্থী!',
      'Trap 3 (Hop Count k vs Router Count): `r` টি মধ্যবর্তী রাউটার মানে **`k = r + 1` টি লিংক**! `(k + N − 1) T_t` সূত্রে রাউটার সংখ্যা নয়, লিংক সংখ্যা বসাবে।',
      'Trap 4 (Layer 2 Trailer Exclusivity): OSI ৭টি লেয়ারের মধ্যে কেবল **Data Link Layer (L2)** হেডারের পাশাপাশি **Trailer (FCS/CRC)** যোগ করে; বাকি সব লেয়ার কেবল Header যোগ করে।',
      'Trap 5 (Switch vs Router Broadcast Domain): Switch প্রতিটি পোর্টে **Collision Domain** ভাগ করে, কিন্তু **Broadcast Domain** ভাগ করে না (VLAN না থাকলে)! একমাত্র Router (L3) ডিফল্টভাবে Broadcast ব্লক করে।',
      'Trap 6 (Half-Duplex Hub vs Full-Duplex Switch): `T_t` দূরত্বের ওপর নির্ভর করে না, আর `T_p` প্যাকেট সাইজ বা ব্যান্ডউইথের ওপর নির্ভর করে না — ব্যান্ডউইথ দ্বিগুণ করলে `T_t` অর্ধেক হয়, `T_p` অপরিবর্তিত থাকে!'
    ],
    uncommonFramework: `Uncommon Networks Theory / Numerical Attack Framework (BB AP / BUET CSE Written):
1. Identify the Layer First: Is the problem Physical (signals/delay/media), Data Link (framing/CRC/MAC), Network (IP/routing), Transport (ports/TCP), or Application?
2. Normalize Units Immediately: Convert KB/MB → Bytes → bits (×8), km → m (×1000), Mbps/kbps → bps, ms/µs → s, and dB → linear SNR (10^(dB/10)).
3. Separate Time Components: Never mix T_t = L/R (packet-size dependent) with T_p = d/v (distance dependent); for multiple packets check pipelining (k + N − 1)T_t + kT_p.
4. Check Device Boundaries: Hub = L1 (1 CD, 1 BD); Switch = L2 (N CD, 1 BD per VLAN); Router = L3 (N CD, N BD).
5. Box Final Units & Justify Assumptions: Explicitly state v = 2×10⁸ m/s (copper/fiber) or 3×10⁸ m/s (wireless) if not given, and distinguish decimal SI (10⁶) vs binary IEC (2²⁰).`,
    mcqs: [
      {
        q: 'In the OSI reference model, which layer is responsible for process-to-process delivery using port numbers?',
        options: ['Network Layer (L3)', 'Data Link Layer (L2)', 'Transport Layer (L4)', 'Session Layer (L5)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Transport Layer (L4) 16-bit **Port Number** ব্যবহার করে ==Process-to-Process== (end-to-end) যোগাযোগ নিশ্চিত করে। (L2 = Node-to-Node, L3 = Host-to-Host)।'
      },
      {
        q: 'Which OSI layer is the ONLY layer that adds both a header AND a trailer (FCS/CRC) during encapsulation?',
        options: ['Physical Layer', 'Data Link Layer', 'Network Layer', 'Transport Layer'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Data Link Layer (L2)== ফ্রেমের শুরুতে Header এবং শেষে **FCS/CRC Trailer** যুক্ত করে এরর ডিটেকশন করে।'
      },
      {
        q: 'What is the correct encapsulation PDU order moving TOP to BOTTOM down the OSI stack?',
        options: [
          'Packet → Segment → Frame → Data → Bits',
          'Data → Segment → Packet → Frame → Bits',
          'Data → Frame → Packet → Segment → Bits',
          'Segment → Data → Packet → Frame → Bits'
        ],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'সঠিক ক্রম: App/Pres/Sess (**Data**) → Transport (**Segment**) → Network (**Packet**) → Data Link (**Frame**) → Physical (**Bits**)।'
      },
      {
        q: 'How many duplex point-to-point links are required to connect 10 routers in a Full Mesh topology?',
        options: ['10', '20', '45', '90'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Formula: `n(n − 1) / 2 = 10 × 9 / 2` = ==45 duplex links==।'
      },
      {
        q: 'A 10-port unmanaged Ethernet switch and a 10-port hub are compared. How many Collision Domains and Broadcast Domains does the SWITCH have (default single VLAN)?',
        options: ['1 Collision, 1 Broadcast', '10 Collision, 1 Broadcast', '10 Collision, 10 Broadcast', '1 Collision, 10 Broadcast'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Switch প্রতিটি পোর্টে Collision Domain আলাদা করে (**10**), কিন্তু Broadcast ফ্রেম সব পোর্টে ফ্লাড করে তাই Broadcast Domain = ==1==।'
      },
      {
        q: 'Which device operates primarily at Layer 3 (Network Layer) and breaks up Broadcast Domains by default?',
        options: ['Hub', 'Repeater', 'Bridge', 'Router'],
        ans: 3,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Router (L3)== IP হেডার দেখে ফরওয়ার্ড করে এবং প্রতিটি ইন্টারফেসে আলাদা Broadcast Domain তৈরি করে (Broadcast ফরওয়ার্ড করে না)।'
      },
      {
        q: 'A 1,000-Byte packet is transmitted over a 2 Mbps link. What is the transmission delay (T_t)?',
        options: ['0.5 ms', '2 ms', '4 ms', '8 ms'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`L = 1000 × 8 = 8,000 bits`, `R = 2×10⁶ bps` ⇒ `T_t = 8,000 / (2×10⁶)` = ==4 ms==।'
      },
      {
        q: 'A signal travels 400 km through an optical fiber at v = 2×10⁸ m/s. What is the propagation delay (T_p)?',
        options: ['0.2 ms', '1 ms', '2 ms', '4 ms'],
        ans: 2,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '`d = 400,000 m`, `T_p = 4×10⁵ / (2×10⁸) = 0.002 s` = ==2 ms==।'
      },
      {
        q: 'If the link bandwidth R is doubled while packet size L and distance d remain constant, how do T_t and T_p change?',
        options: [
          'Both T_t and T_p are halved',
          'T_t is halved; T_p remains unchanged',
          'T_t remains unchanged; T_p is halved',
          'T_t is doubled; T_p remains unchanged'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`T_t = L/R` (R দ্বিগুণ হলে অর্ধেক হয়), কিন্তু `T_p = d/v` ব্যান্ডউইথ নিরপেক্ষ তাই ==অপরিবর্তিত== থাকে।'
      },
      {
        q: 'What is the maximum Nyquist bit rate of a noiseless channel with bandwidth B = 4 kHz using M = 16 signal levels?',
        options: ['8 kbps', '16 kbps', '32 kbps', '64 kbps'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '`C = 2 B log₂(M) = 2 × 4000 × log₂(16) = 8000 × 4` = ==32 kbps==।'
      },
      {
        q: 'A noisy channel has bandwidth B = 20 kHz and SNR = 20 dB. Which linear SNR value must be substituted into Shannon’s formula?',
        options: ['20', '100', '200', '1000'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`SNR_linear = 10^(20/10) = 10²` = ==100== (সরাসরি 20 বসানো মারাত্মক ভুল!)।'
      },
      {
        q: 'A channel has bandwidth B = 1 MHz and linear SNR = 31. What is its theoretical Shannon capacity?',
        options: ['4 Mbps', '5 Mbps', '6 Mbps', '31 Mbps'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`C = 10⁶ × log₂(1 + 31) = 10⁶ × log₂(32) = 10⁶ × 5` = ==5 Mbps==।'
      },
      {
        q: 'A link has bandwidth 100 Mbps and RTT = 40 ms. What is the round-trip Bandwidth-Delay Product (BDP) in Kilobytes (decimal)?',
        options: ['50 KB', '250 KB', '500 KB', '4,000 KB'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`BDP = 10⁸ × 0.04 = 4,000,000 bits = 500,000 Bytes` = ==500 KB==।'
      },
      {
        q: 'A file passes through 4 serial links of speeds 40 Mbps, 8 Mbps, 100 Mbps, and 25 Mbps. Ignoring overheads, what is the maximum end-to-end throughput?',
        options: ['8 Mbps', '25 Mbps', '43.25 Mbps', '100 Mbps'],
        ans: 0,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'Bottleneck link থ্রুপুট নির্ধারণ করে: `min(40, 8, 100, 25)` = ==8 Mbps==।'
      },
      {
        q: 'Which switching technique reserves a dedicated path and fixed bandwidth for the entire duration of communication, causing zero queuing delay during transfer?',
        options: ['Datagram Packet Switching', 'Circuit Switching', 'Message Switching', 'Statistical Multiplexing'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Circuit Switching== (যেমন PSTN) কল শুরুর আগে dedicated path রিজার্ভ করে, ফলে ট্রান্সফারে queuing delay শূন্য থাকে।'
      },
      {
        q: 'A 4-hop path (3 intermediate routers) carries 6 equal packets, each with transmission time T_t = 5 ms. Ignoring propagation and queuing delays, what is the total store-and-forward delivery time?',
        options: ['30 ms', '40 ms', '45 ms', '120 ms'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Formula: `(k + N − 1) × T_t = (4 + 6 − 1) × 5 = 9 × 5` = ==45 ms==।'
      },
      {
        q: 'If a modem transmits at 2,400 baud using 16-QAM (16 distinct symbols), what is the bit rate?',
        options: ['2,400 bps', '4,800 bps', '9,600 bps', '38,400 bps'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '`Bit Rate = Baud × log₂(M) = 2400 × log₂(16) = 2400 × 4` = ==9,600 bps==।'
      },
      {
        q: 'Which optical fiber type uses a very narrow core (~9 µm) and laser source to eliminate modal dispersion for long-haul WAN links?',
        options: ['Multi-Mode Fiber (MMF)', 'Single-Mode Fiber (SMF)', 'UTP Cat6a', 'Coaxial RG-6'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Single-Mode Fiber (SMF)== সরু কোর ও লেজার ব্যবহার করে দীর্ঘ দূরত্বে (১০–১০০+ km) উচ্চ গতির যোগাযোগ দেয়।'
      },
      {
        q: 'In the OSI model, encryption, compression, and character encoding (e.g., ASCII/UTF-8) conceptually belong to which layer?',
        options: ['Session Layer (L5)', 'Presentation Layer (L6)', 'Application Layer (L7)', 'Transport Layer (L4)'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Presentation Layer (L6)== ডেটা ট্রান্সলেশন, কম্প্রেশন ও এনক্রিপশন পরিচালনা করে।'
      },
      {
        q: 'Which device connects two completely different network architectures or application-layer protocol stacks (e.g., legacy mail/VoIP protocol translation)?',
        options: ['Repeater', 'Hub', 'Layer 2 Switch', 'Gateway'],
        ans: 3,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '==Gateway (L7)== ভিন্ন প্রোটোকল স্ট্যাকের মধ্যে অনুবাদক (protocol converter) হিসেবে কাজ করে।'
      }
    ],
    written: [
      {
        q: 'Compare the OSI 7-Layer Reference Model with the TCP/IP 4-Layer Model using a clean layer-mapping summary. Explain Encapsulation and PDUs from Application down to Physical, and map Repeater, Hub, Switch, Router, and Gateway to their exact layers with Collision/Broadcast Domain behavior.',
        marks: 15,
        diagram: 'fig-net-osi-tcpip',
        framework: '1. Map OSI 7 layers to TCP/IP 4 layers | 2. Trace Encapsulation (Data→Segment→Packet→Frame→Bits) & note L2 Trailer | 3. Map devices with CD/BD behavior.',
        modelAnswer: `Step 1 (OSI 7 বনাম TCP/IP 4 লেয়ার ম্যাপিং):
• OSI **L7 Application, L6 Presentation, L5 Session** ⇒ TCP/IP **Application Layer** (PDU: \`Data/Message\`; প্রোটোকল: HTTP, DNS, SMTP, SSH)
• OSI **L4 Transport** ⇒ TCP/IP **Transport Layer** (PDU: \`Segment\`/\`Datagram\`; Port Number, TCP/UDP)
• OSI **L3 Network** ⇒ TCP/IP **Internet Layer** (PDU: \`Packet\`; IP Address, রাউটিং)
• OSI **L2 Data Link + L1 Physical** ⇒ TCP/IP **Network Access (Link) Layer** (PDU: \`Frame\` → \`Bits\`; MAC Address, CRC)

Step 2 (Encapsulation প্রক্রিয়া):
প্রেরক প্রান্তে ওপর থেকে নিচে প্রতিটি লেয়ার নিজস্ব **Header** যুক্ত করে (TCP port → IP header → Ethernet MAC header)। একমাত্র **Data Link Layer (L2)** হেডারের পাশাপাশি শেষে **FCS/CRC Trailer** যুক্ত করে! প্রাপক প্রান্তে নিচ থেকে ওপরে প্রতিটি লেয়ার সংশ্লিষ্ট হেডার যাচাই করে খুলে নেয় (Decapsulation)।

Step 3 (ডিভাইস ও ডোমেইন তুলনা):
• **Repeater / Hub (L1):** সিগন্যাল রিজেনারেট করে; **1 Collision Domain, 1 Broadcast Domain**।
• **Bridge / Switch (L2):** MAC/CAM টেবিল দেখে ফ্রেম ফরওয়ার্ড করে; **প্রতি পোর্টে আলাদা Collision Domain, 1 Broadcast Domain** (VLAN ছাড়া)।
• **Router (L3):** IP টেবিল দেখে ভিন্ন নেটওয়ার্ক যুক্ত করে; **প্রতি ইন্টারফেসে আলাদা Collision ও Broadcast Domain**।
• **Gateway (L7):** ভিন্ন প্রোটোকল স্ট্যাক অনুবাদ করে সংযোগ দেয়।`
      },
      {
        q: 'Define Transmission Delay, Propagation Delay, Queuing Delay, Processing Delay, and Bandwidth-Delay Product (BDP). A 2,000-Byte packet traverses a 3,000 km copper link at R = 20 Mbps and v = 2×10⁸ m/s. Compute T_t, T_p, total delay, and one-way BDP. How does doubling R affect T_t and T_p?',
        marks: 10,
        framework: '1. Define 4 delays + BDP concisely | 2. Convert units to bits/meters/bps | 3. Compute T_t, T_p, Total, BDP | 4. Explain effect of doubling R.',
        modelAnswer: `Step 1 (সংজ্ঞা):
• **Transmission Delay (T_t = L/R):** প্যাকেটের বিটগুলো লিংকে পুশ করার সময়।
• **Propagation Delay (T_p = d/v):** বিটটি মাধ্যমে প্রান্ত থেকে প্রান্তে পৌঁছানোর সময়।
• **Queuing Delay:** আউটপুট বাফারে অপেক্ষার সময় (ট্রাফিক ইনটেনসিটি I → 1 হলে বাড়ে)।
• **Processing Delay:** হেডার পরীক্ষা ও ফরওয়ার্ডিং সিদ্ধান্তের সময়।
• **BDP (R × T_p):** যেকোনো মুহূর্তে লিংকের ভেতর ("pipe") থাকা সর্বোচ্চ বিটের সংখ্যা।

Step 2 (গাণিতিক সমাধান):
Given: \`L = 2000 × 8 = 16,000 bits\`, \`R = 20 Mbps = 2×10⁷ bps\`, \`d = 3×10⁶ m\`, \`v = 2×10⁸ m/s\`
• T_t = [[16,000|2×10⁷]] = ==0.8 ms==
• T_p = [[3×10⁶|2×10⁸]] = ==15 ms==
• Total (ignoring proc/queue) = 0.8 + 15 = ==15.8 ms==
• One-way BDP = \`2×10⁷ × 0.015\` = ==300,000 bits = 37,500 Bytes (37.5 KB)==

Step 3 (R দ্বিগুণ করলে প্রভাব):
\`R = 40 Mbps\` হলে T_t অর্ধেক হয়ে ==0.4 ms== হবে, কিন্তু T_p ব্যান্ডউইথ নিরপেক্ষ হওয়ায় ==15 ms (অপরিবর্তিত)== থাকবে।`
      },
      {
        q: 'State Nyquist and Shannon channel capacity theorems. A noisy communication channel has bandwidth B = 200 kHz and SNR = 18 dB (use 10^1.8 ≈ 63). Find the maximum error-free data rate, the number of signal levels M needed to realize that rate, and explain why raising M indefinitely cannot beat Shannon’s limit.',
        marks: 10,
        framework: '1. State Nyquist & Shannon formulas with assumptions | 2. Convert dB → linear SNR | 3. Compute C_Shannon, solve for M | 4. Explain noise floor vs level spacing.',
        modelAnswer: `Step 1 (সূত্র):
• **Nyquist (Noiseless):** C = 2 B log₂(M) bps
• **Shannon (AWGN Noisy):** C = B log₂(1 + SNR_linear) bps

Step 2 (সমাধান):
• \`SNR_dB = 18 dB\` ⇒ \`SNR_linear = 10^(18/10) ≈ 63\`
• C_Shannon = \`200×10³ × log₂(1 + 63) = 2×10⁵ × log₂(64) = 2×10⁵ × 6\` = ==1.2 Mbps==
• Nyquist সমীকরণে বসিয়ে: \`2 × (2×10⁵) × log₂(M) = 1.2×10⁶\` ⇒ \`log₂(M) = 3\` ⇒ M = 2³ = ==8 signal levels==

Step 3 (কেন M বাড়ালেও Shannon সীমা অতিক্রম করা যায় না):
সিগন্যাল লেভেল \`M\` অসীমের দিকে বাড়ালে পাশাপাশি দুটি লেভেলের মধ্যে ভোল্টেজ পার্থক্য অত্যন্ত ক্ষুদ্র হয়ে পড়ে। তখন বাস্তব চ্যানেলের **thermal noise** লেভেলগুলোর সীমানা অতিক্রম করে প্রাপক প্রান্তে ভুল ডিকোডিং (Bit Error) ঘটায় — তাই ==Shannon সীমা অলঙ্ঘনীয়==।`
      },
      {
        q: 'Differentiate between Circuit Switching and Packet Switching across 6 dimensions (Path Reservation, Delay, Bandwidth Efficiency, Fault Tolerance, Billing/Overhead, Typical Use). Then compare Single-Mode Fiber (SMF), Multi-Mode Fiber (MMF), and UTP Cat6 cabling for a multi-branch bank network.',
        marks: 10,
        framework: '1. Six structured points comparing Circuit vs Packet Switching | 2. Recommend SMF/MMF/Cat6 for core WAN, campus backbone, and desktop access.',
        modelAnswer: `Step 1 (Circuit vs Packet Switching):
• **Path Setup:** Circuit আগে dedicated path রিজার্ভ করে; Packet (Datagram) কোনো রিজার্ভেশন ছাড়াই চলে।
• **Delay/Jitter:** Circuit-এ ট্রান্সফারে queuing delay নেই; Packet-এ কনজেশনে ভ্যারিয়েবল ডিলে/জিটার হয়।
• **Efficiency:** Circuit-এ চুপ থাকলে ব্যান্ডউইথ নষ্ট; Packet Statistical Multiplexing-এ উচ্চ দক্ষতা দেয়।
• **Fault Tolerance:** Circuit-এ লিংক কাটলে কল ড্রপ হয়; Packet-এ অন্য পথ দিয়ে রি-রাউট হয়।
• **Overhead:** Circuit-এ প্রতি বিটে হেডার লাগে না; Packet-এ প্রতি প্যাকেটে IP/TCP হেডার থাকে।
• **Use Cases:** PSTN/TDM লিগ্যাসি ভয়েস বনাম Internet, Web, Core Banking WAN।

Step 2 (ব্যাংক নেটওয়ার্কে ক্যাবলিং নির্বাচন):
• **UTP Cat6 (Access Layer):** শাখা অফিসের ডেস্কটপ/ATM থেকে Access Switch (≤ 100 m, সাশ্রয়ী, 1–10 Gbps)।
• **MMF (Distribution/Campus):** একই ভবনের ভিন্ন ফ্লোরে Switch-to-Switch ব্যাকবোন (≤ 550 m–2 km, EMI-মুক্ত)।
• **SMF (Core/Inter-Branch WAN):** প্রধান কার্যালয় থেকে DR সাইট বা শহরান্তর লিংক (10–100+ km, লেজার, সর্বোচ্চ ব্যান্ডউইথ)।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: Data Link Layer — Framing, Error Control, ARQ, MAC, Ethernet, VLAN & STP
  // =========================================================================
  {
    id: 'it-net-ch2-datalink-arq-ethernet',
    title: 'Chapter 2: Framing, Error Control (CRC/Hamming), ARQ, ALOHA, CSMA/CD, Ethernet, VLAN & STP',
    textbook: 'Forouzan • Kurose & Ross • Tanenbaum • BB AP, Combined Bank IT, BTCL, BCC & BUET CSE Govt IT',
    basicsBn: 'Data Link Layer (Layer 2) থেকে প্রতি বছর BB AP, Combined Bank IT ও BUET CSE পরীক্ষায় প্রচুর গাণিতিক প্রশ্ন আসে — বিশেষত **CRC Modulo-2 XOR Division**, **Hamming Code parity bit (`2^r ≥ m+r+1`)**, **Sliding Window ARQ** (Stop-and-Wait দক্ষতা `1/(1+2a)`, Go-Back-N `2^k−1`, Selective Repeat `2^(k−1)`), **Pure/Slotted ALOHA**, এবং **CSMA/CD ন্যূনতম ফ্রেম দৈর্ঘ্য (`L_min = 2T_p B`)**। এর সাথে আধুনিক ক্যাম্পাস নেটওয়ার্কের Ethernet 802.3 ফ্রেম, Switch লার্নিং, `802.1Q` VLAN ট্যাগিং এবং লুপ-মুক্ত রাখার `802.1D` Spanning Tree Protocol (STP) যুক্ত করে এই অধ্যায়টিকে সম্পূর্ণভাবে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Framing Methods: Character Count, Byte Stuffing & Bit Stuffing',
        body: 'Physical Layer শুধু কাঁচা বিটের ধারা (`010110...`) পাঠায়; Data Link Layer সেই ধারাকে অর্থপূর্ণ **Frame**-এ ভাগ করে যাতে প্রাপক প্রতিটি ফ্রেমের শুরু ও শেষ নির্ভুলভাবে চিনতে পারে।',
        bullets: [
          'Character (Byte) Count: ফ্রেম হেডারে মোট বাইটের সংখ্যা লেখা থাকে। **দুর্বলতা:** কাউন্ট ফিল্ডে মাত্র ১টি বিট উল্টে গেলেই পুরো পরবর্তী ফ্রেমগুলোর সিঙ্ক্রোনাইজেশন ভেঙে যায় — আধুনিক প্রোটোকলে পরিত্যক্ত।',
          'Flag Byte with Byte (Character) Stuffing: ফ্রেমের শুরু ও শেষে বিশেষ `FLAG` বাইট (যেমন PPP-তে `0x7E`) থাকে। ডেটার ভেতরেই `FLAG` বা `ESC` বাইট চলে এলে তার আগে একটি **`ESC` (Escape)** বাইট স্টাফ করে পাঠানো হয়; প্রাপক তা খুলে নেয়।',
          'Bit Stuffing (HDLC / CAN): ফ্রেমের সীমানা নির্ধারক ফ্ল্যাগ হলো **`01111110`** (৬টি পরপর `1`)। ডেটার ভেতরে কখনোই যেন ৬টি `1` না হয় সেজন্য প্রেরক **পরপর ৫টি `1` (`11111`) এর পর স্বয়ংক্রিয়ভাবে একটি `0` বসায়!**',
          'Bit Unstuffing (প্রাপক প্রান্ত): প্রাপক যখন পরপর পাঁচটি `1` এর পর `0` দেখে, তখন ওই `0`-টি বাদ দেয়। কিন্তু যদি `1111110` দেখে তবে সেটিকে Frame Flag বলে ধরে, আর ৭টি বা বেশি `1` দেখলে Frame Abort/Error ধরে!',
          'Physical Layer Coding Violations: বৈধ সিগন্যালিংয়ে ঘটে না এমন ট্রানজিশন ব্যবহার করে ফ্রেম সীমানা বোঝানো (যেমন IEEE 802.5 Token Ring-এ Manchester violation)।',
          'MTU (Maximum Transmission Unit): ইথারনেটে সর্বাধিক পে-লোড `1500 Bytes`। এর চেয়ে বড় IP প্যাকেট হলে L3-তে Fragmentation করতে হয়।'
        ]
      },
      {
        heading: 'Error Detection & Correction: Parity, Checksum, CRC & Hamming Code',
        body: 'ট্রান্সমিশন নয়েজে সিঙ্গেল-বিট বা বার্স্ট এরর ঘটতে পারে। **Detection** (Checksum, CRC) ভুল শনাক্ত করে ফ্রেম ড্রপ/পুনরায় চাইতে বলে; **Forward Error Correction (FEC)** (Hamming) পুনঃপ্রেরণ ছাড়াই ভুল ঠিক করে।',
        diagram: 'fig-net-arq-crc',
        bullets: [
          'Simple Parity & 2D Parity: ১টি অতিরিক্ত বিট যোগ করে মোট `1`-এর সংখ্যা জোড় (Even) বা বিজোড় (Odd) রাখা হয়। সব **বিজোড় সংখ্যক** বিট এরর ধরে, কিন্তু জোড় সংখ্যক এরর (২, ৪...) ধরতে **ব্যর্থ**! 2D Parity-তে ১-বিট এরর ঠিক করা যায়।',
          'Internet Checksum (1’s Complement): TCP/UDP/IPv4-এ ব্যবহৃত। ডেটাকে 16-bit ওয়ার্ডে ভাগ করে 1’s complement যোগ (carry wrap-around!) করে তার complement পাঠানো হয়। প্রাপকের সব ওয়ার্ড + checksum যোগফল `0xFFFF` (complement `0`) হলে ত্রুটিমুক্ত।',
          'CRC (Cyclic Redundancy Check — Modulo-2 XOR): ইথারনেট/Wi-Fi-এর মানদণ্ড! `r`-ডিগ্রির Generator `G(x)` (`r+1` বিট) হলে ডেটার শেষে `r`টি `0` যোগ করে **XOR (carryless) ভাগ** দেওয়া হয়। `r`-বিটের ভাগশেষটি হলো **CRC**, যা ডেটার শেষে জুড়ে পাঠানো হয়।',
          'CRC Detection Power: `G(x)`-এ প্রথম ও শেষ বিট `1` হলে এটি সব **single-bit**, সব **double-bit** (নির্দিষ্ট শর্তে), **`≤ r` দৈর্ঘ্যের সব burst error**, এবং `(x+1)` ফ্যাক্টর থাকলে সব **odd-number** এরর ধরে!',
          'Hamming Distance (`d_min`): দুটি বৈধ কোডওয়ার্ডের মধ্যে যতটি বিট অবস্থানে পার্থক্য আছে। **`s` বিট এরর শনাক্ত করতে:** `d_min ≥ s + 1`। **`t` বিট এরর সংশোধন করতে:** `d_min ≥ 2t + 1`। (একসাথে `t` সংশোধন ও `s` শনাক্ত করতে `d_min ≥ s + t + 1`, `s > t`)।',
          'Hamming Code (`2^r ≥ m + r + 1`): `m` ডেটা বিটের সাথে `r`টি প্যারিটি বিট **`2⁰, 2¹, 2², ...` (1, 2, 4, 8...)** অবস্থানে বসে। প্রাপক প্রান্তে প্রতিটি প্যারিটির সিনড্রোম বিট মিলে যে বাইনারি সংখ্যা তৈরি করে, **সেটিই সরাসরি ভুল বিটের অবস্থান**!'
        ]
      },
      {
        heading: 'Flow Control & Sliding Window ARQ (Stop-and-Wait, Go-Back-N, Selective Repeat)',
        body: 'দ্রুত প্রেরক যেন ধীর প্রাপককে ওভারফ্লো না করে এবং হারানো ফ্রেম পুনরায় পাঠানো হয় — এজন্য Automatic Repeat reQuest (ARQ) ব্যবহৃত হয়। সব অঙ্কের কেন্দ্রবিন্দু হলো **`a = T_p / T_t`**।',
        bullets: [
          'Stop-and-Wait ARQ: একবারে ঠিক `1` ফ্রেম পাঠিয়ে ACK-এর অপেক্ষা করে (`W_s = 1, W_r = 1`, `k = 1`-bit seq)। লিংক দক্ষতা **`η = 1 / (1 + 2a)`** (ACK টাইম নগণ্য ধরলে)। `T_p ≫ T_t` হলে চরম অদক্ষ!',
          'Pipelined Sliding Window Utilization: একবারে `W` ফ্রেম পাঠানো গেলে দক্ষতা **`η = min(1, W / (1 + 2a))`**। **100% লিংক ব্যবহারের** শর্ত: `W ≥ 1 + 2a` (যেখানে `1 + 2a = (T_t + RTT) / T_t`)।',
          'Go-Back-N (GBN) ARQ: `k`-বিট সিকোয়েন্স নম্বরে সর্বোচ্চ **`W_s ≤ 2^k − 1`**, রিসিভার উইন্ডো **`W_r = 1`** (out-of-order ফ্রেম ফেলে দেয়!)। Cumulative ACK ব্যবহার করে; ১টি ফ্রেম হারালে পুরো উইন্ডো (`N` ফ্রেম) পুনরায় পাঠাতে হয়।',
          'Selective Repeat (SR) ARQ: `k`-বিট সিকোয়েন্স নম্বরে **`W_s = W_r ≤ 2^(k−1)`** (সমান অর্ধেক!)। আউট-অফ-অর্ডার ফ্রেম বাফার করে রাখে, Individual ACK পাঠায়, এবং শুধু হারানো ফ্রেমটিই পুনরায় পাঠায়।',
          'কেন GBN-এ `2^k − 1` এবং SR-এ `2^(k−1)`?: `W_s + W_r ≤ 2^k` হতে হবে! তা নাহলে নতুন উইন্ডোর ফ্রেম ও পুরনো পুনঃপ্রেরিত ফ্রেমের সিকোয়েন্স নম্বর ওভারল্যাপ করে ডুপ্লিকেট ফ্রেমকে নতুন ভেবে গ্রহণ করবে।',
          'Piggybacking: ফুল-ডুপ্লেক্স লিংকে আলাদা খালি ACK ফ্রেম না পাঠিয়ে উল্টো দিকের ডেটা ফ্রেমের সাথেই ACK জুড়ে পাঠানো — ব্যান্ডউইথ ও হেডার ওভারহেড বাঁচায়।'
        ]
      },
      {
        heading: 'Multiple Access Protocols: ALOHA, CSMA/CD (Ethernet) & CSMA/CA (Wi-Fi)',
        body: 'একাধিক স্টেশন একই শেয়ার্ড চ্যানেল (কপার বাস বা ওয়্যারলেস এয়ার) ব্যবহার করলে সংঘর্ষ (Collision) এড়াতে Medium Access Control (MAC) প্রোটোকল প্রয়োজন।',
        diagram: 'fig-net-csmacd-vlan',
        bullets: [
          'Pure ALOHA: ডেটা এলেই যেকোনো সময় পাঠায়; Vulnerable Time = **`2 T_fr`**। থ্রুপুট `S = G e^(−2G)`, সর্বোচ্চ **`S_max = 1/(2e) ≈ 18.4%`** (যখন `G = 0.5`)।',
          'Slotted ALOHA: সময় সমান স্লটে ভাগ করা; কেবল স্লটের শুরুতে পাঠাতে পারে। Vulnerable Time = **`1 T_fr`**। থ্রুপুট `S = G e^(−G)`, সর্বোচ্চ **`S_max = 1/e ≈ 36.8%`** (যখন `G = 1`, Pure ALOHA-এর দ্বিগুণ!)।',
          'CSMA Persistence Types: চ্যানেল ফ্রি হলে **1-persistent** সাথে সাথে পাঠায় (বেশি কলিশন); **Non-persistent** র্যান্ডম অপেক্ষা করে (কম কলিশন, বেশি ডিলে); **p-persistent** `p` সম্ভাবনায় পাঠায় (স্লটেড চ্যানেল)।',
          'CSMA/CD (IEEE 802.3 Half-Duplex): "Listen While Talking" — কলিশন শনাক্ত করতে ট্রান্সমিশন শেষ হওয়ার আগেই দূরতম প্রান্তের কলিশন সিগন্যাল ফিরে আসতে হবে: **`T_t ≥ 2 T_p ⇒ L_min = 2 T_p B`**। ক্লাসিক 10 Mbps Ethernet-এ `2 T_p = 51.2 µs` ⇒ **`L_min = 512 bits = 64 Bytes`**!',
          'Binary Exponential Backoff (BEB): `c`-তম কলিশনের পর স্টেশন `{0, 1, ..., 2^k − 1}` (যেখানে `k = min(c, 10)`) থেকে র্যান্ডম স্লট বেছে অপেক্ষা করে। পরপর `16` বার কলিশন হলে ফ্রেম ড্রপ ও এরর রিপোর্ট!',
          'CSMA/CA (IEEE 802.11 Wi-Fi): ওয়্যারলেসে সিগন্যাল শক্তির পার্থক্যে কলিশন চলাকালীন শোনা সম্ভব নয়, তাই **Collision Avoidance** (IFS + Random Backoff + ACK) ব্যবহৃত হয়। **Hidden Terminal** সমস্যা সমাধান করে **RTS/CTS + NAV** হ্যান্ডশেক! (Exposed Terminal দূর করে অপ্রয়োজনীয় অপেক্ষা কমিয়ে)।'
        ]
      },
      {
        heading: 'IEEE 802.3 Ethernet Frame Format & Layer 2 Switching Mechanics',
        body: 'আধুনিক LAN-এর মেরুদণ্ড হলো IEEE 802.3 Ethernet। প্রতিটি স্টেশনের অনন্য **48-bit (6-Byte) MAC Address** থাকে — প্রথম `24-bit` **OUI** (নির্মাতা) এবং শেষ `24-bit` ডিভাইস সিরিয়াল।',
        bullets: [
          'Preamble (7 B) + SFD (1 B): `10101010...` ক্লক সিঙ্ক্রোনাইজেশনের জন্য এবং `10101011` (SFD) ফ্রেম শুরুর সংকেত। (সতর্কতা: **64–1518 Byte** গণনায় সাধারণত Preamble/SFD গণনা করা **হয় না**!)।',
          'Header ও Trailer (18 Bytes): Dst MAC (**6 B**) + Src MAC (**6 B**) + EtherType/Length (**2 B**, যেমন `0x0800` = IPv4, `0x0806` = ARP, `0x86DD` = IPv6) + Payload (**46–1500 B**, ছোট হলে Padding!) + **FCS/CRC-32 (4 B)**। মোট ন্যূনতম = `6+6+2+46+4 = 64 B`, সর্বোচ্চ = `6+6+2+1500+4 = 1518 B`!',
          'Broadcast & Multicast MAC: ব্রডকাস্ট MAC = `FF:FF:FF:FF:FF:FF`। ইউনিকাস্টের প্রথম বাইটের LSB = `0`, মাল্টিকাস্টের LSB = `1`।',
          'Switch Forwarding Modes: **Store-and-Forward** (পুরো ফ্রেম নিয়ে CRC চেক করে — সবচেয়ে নিরাপদ), **Cut-Through** (প্রথম 6 B Dst MAC দেখেই ফরওয়ার্ড — সর্বনিম্ন লেটেন্সি কিন্তু runt/corrupt ফ্রেম চলে যেতে পারে), **Fragment-Free** (প্রথম `64 B` দেখে ফরওয়ার্ড)।',
          'Switch MAC Learning (CAM Table): সুইচ ইনকামিং ফ্রেমের **Source MAC** দেখে টেবিলে `(MAC, Port, Aging Timer ~300s)` সংরক্ষণ করে; তারপর **Destination MAC** টেবিলে থাকলে নির্দিষ্ট পোর্টে ইউনিকাস্ট, না থাকলে সব পোর্টে (ইনকামিং পোর্ট বাদে) **Unknown Unicast Flood** করে!',
          'Full-Duplex Ethernet: আধুনিক Switch-to-Host/Switch সংযোগ ফুল-ডুপ্লেক্স হওয়ায় কলিশন **অসম্ভব**, ফলে CSMA/CD নিষ্ক্রিয় থাকে এবং কেবল দৈর্ঘ্য `2T_p` সীমাবদ্ধতায় আবদ্ধ হয় না।'
        ]
      },
      {
        heading: 'VLAN (IEEE 802.1Q) & Spanning Tree Protocol (STP IEEE 802.1D)',
        body: 'বড় ক্যাম্পাস সুইচ নেটওয়ার্কে নিরাপত্তা ও ব্রডকাস্ট নিয়ন্ত্রণের জন্য **VLAN** এবং রিডানড্যান্ট লিংকে ব্রডকাস্ট স্টর্ম থামাতে **STP** অপরিহার্য।',
        bullets: [
          'VLAN (Virtual LAN): একই ভৌত সুইচে লজিক্যালভাবে একাধিক **পৃথক Broadcast Domain** তৈরি করে (যেমন HR, Core Banking, ATM, Guest VLAN)। ভিন্ন VLAN-এর মধ্যে যোগাযোগ করতে **Router-on-a-Stick বা L3 Switch** (Inter-VLAN Routing) প্রয়োজন!',
          'IEEE 802.1Q Trunk Tagging (4 Bytes): Trunk পোর্টে একাধিক VLAN ট্রাফিক বহনের জন্য Src MAC ও EtherType-এর মাঝে `4-Byte` ট্যাগ যুক্ত হয় (`TPID = 0x8100`, 3-bit PCP/QoS, 1-bit DEI, **12-bit VLAN ID**)। ফলে সর্বোচ্চ `2¹² = 4096` ID (`1–4094` ব্যবহারযোগ্য; `0` ও `4095` সংরক্ষিত), এবং সর্বোচ্চ ফ্রেম সাইজ বেড়ে **`1522 Bytes`** হয়!',
          'Access vs Trunk Port: **Access Port** কেবল ১টি VLAN-এর (End Host) জন্য, ফ্রেম থাকে **untagged**। **Trunk Port** সুইচ-টু-সুইচ/রাউটারে সব অনুমোদিত VLAN বহন করে (**tagged**, কেবল Native VLAN untagged)।',
          'Switching Loop Problem: রিডানড্যান্ট সুইচ লিংকে **STP না থাকলে** ৩টি বিপর্যয় ঘটে — (১) **Broadcast Storm** (অসীম লুপে ব্যান্ডউইথ শেষ), (২) **Multiple Frame Copies**, (৩) **MAC Table Instability (Flapping)**।',
          'STP (IEEE 802.1D) Election Rules: BPDU বিনিময়ের মাধ্যমে সর্বনিম্ন **Bridge ID (Priority + MAC; ডিফল্ট Priority = 32768)**-যুক্ত সুইচকে **Root Bridge** নির্বাচিত করা হয়। প্রতিটি নন-রুট সুইচে রুট পর্যন্ত সর্বনিম্ন কস্টের ১টি **Root Port**, প্রতি সেগমেন্টে ১টি **Designated Port**, এবং বাকিগুলো লুপ ভাঙতে **Blocking Port**!',
          'STP Port States & RSTP (802.1w): প্রথাগত 802.1D-তে স্টেট: `Blocking → Listening (15s) → Learning (15s) → Forwarding` (মোট কনভারজেন্স **30–50 s**)। দ্রুত আধুনিক **RSTP (802.1w)**-এ `Discarding → Learning → Forwarding` (মাত্র **~1–2 s**!)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 2.1: Error Control & Framing Methods Comparison',
        headers: ['Technique', 'Category', 'Mechanism / Redundancy', 'Detection Power', 'Correction Power', 'Primary Usage'],
        rows: [
          ['Byte Stuffing', 'Framing', 'ESC byte before FLAG/ESC', 'Frame boundaries', 'None', 'PPP (0x7E flag)'],
          ['Bit Stuffing', 'Framing', 'Insert 0 after five 1s', 'Flag 01111110', 'None', 'HDLC, USB, CAN'],
          ['Simple Parity', 'Error Ctrl', '1 parity bit (Even/Odd)', 'All odd-bit errors', 'None', 'UART / SRAM basics'],
          ['2D Parity', 'Error Ctrl', 'Row + Col parity bits', '1–3 bit (most 4-bit)', '1-bit correction', 'Legacy matrix blocks'],
          ['Internet Checksum', 'Error Ctrl', '16-bit 1s complement sum', 'Moderate (misses swap)', 'None', 'IPv4, TCP, UDP'],
          ['CRC (deg r)', 'Error Ctrl', 'Mod-2 XOR rem (r bits)', 'All burst ≤ r, odd*', 'None (ARQ resend)', 'Ethernet (CRC-32), Wi-Fi'],
          ['Hamming Code', 'FEC', 'r bits: 2ʳ ≥ m + r + 1', 'Up to 2-bit (SECDED)', '1-bit exact fix', 'ECC RAM, Telecom'],
          ['Reed-Solomon', 'FEC', 'Block symbol polynomial', 'Multiple byte bursts', 'Burst bytes fixed', 'QR codes, Storage, Satellite']
        ]
      },
      {
        title: 'Table 2.2: Sliding Window ARQ Protocols Comparison (k-bit Sequence Number)',
        headers: ['Protocol', 'Sender Win (W_s)', 'Receiver Win (W_r)', 'ACK Type', 'Efficiency Formula', 'On Single Frame Loss'],
        rows: [
          ['Stop-and-Wait', '1', '1', 'Individual ACK', '1 / (1 + 2a)', 'Resend that 1 frame after timeout'],
          ['Go-Back-N (GBN)', '≤ 2ᵏ − 1', '1 (in-order only)', 'Cumulative ACK', 'min(1, W_s/(1+2a))', 'Resends lost + all subsequent'],
          ['Selective Repeat', '≤ 2ᵏ⁻¹', '≤ 2ᵏ⁻¹ (buffers)', 'Individual ACK', 'min(1, W_s/(1+2a))', 'Resends ONLY the lost frame'],
          ['Window Sum Rule', 'W_s + W_r ≤ 2ᵏ', 'Prevents wrap dup', 'N/A', 'Peak = 100% if W≥1+2a', 'Seq ambiguity if exceeded'],
          ['GBN (k = 3 bits)', 'Max 7', '1', 'Cumulative', 'Full if 1+2a ≤ 7', 'Receiver discards out-of-order'],
          ['SR (k = 3 bits)', 'Max 4', 'Max 4', 'Individual', 'Full if 1+2a ≤ 4', 'Receiver buffers valid frames'],
          ['GBN (k = 4 bits)', 'Max 15', '1', 'Cumulative', 'Full if 1+2a ≤ 15', 'Simpler receiver logic'],
          ['SR (k = 4 bits)', 'Max 8', 'Max 8', 'Individual', 'Full if 1+2a ≤ 8', 'Best bandwidth use on noisy links']
        ]
      },
      {
        title: 'Table 2.3: MAC Protocols, Ethernet Standards & Layer 2 Switching/STP Summary',
        headers: ['Protocol / Spec', 'IEEE / Formula', 'Channel / Medium', 'Peak Eff. / Limit', 'Key Mechanism', 'Exam Highlight'],
        rows: [
          ['Pure ALOHA', 'S = G·e⁻²ᴳ', 'Unscheduled shared', '18.4% (G = 0.5)', 'Vulnerable time = 2·T_fr', 'Transmit immediately'],
          ['Slotted ALOHA', 'S = G·e⁻ᴳ', 'Synced time slots', '36.8% (G = 1.0)', 'Vulnerable time = 1·T_fr', '2× Pure ALOHA throughput'],
          ['CSMA/CD', 'IEEE 802.3 (HD)', 'Legacy shared coax/hub', 'L_min = 2·T_p·B', 'Jam signal + BEB (16 tries)', '64 B min @ 10 Mbps (51.2 µs)'],
          ['CSMA/CA', 'IEEE 802.11 Wi-Fi', 'Wireless half-duplex', 'Overhead of ACK/IFS', 'RTS/CTS + NAV + Backoff', 'Solves Hidden Terminal'],
          ['Ethernet Frame', 'IEEE 802.3', 'LAN copper/fiber', '64–1518 B (1522 tag)', '6+6+2+(46–1500)+4 B', 'Pre+SFD (8 B) excluded'],
          ['VLAN Tagging', 'IEEE 802.1Q', 'Switch trunk ports', '4094 usable IDs', '4 B tag (TPID 0x8100)', 'Splits Broadcast Domains'],
          ['STP Classic', 'IEEE 802.1D', 'Redundant switches', '30–50 s convergence', 'Lowest BID → Root Bridge', 'Prevents Broadcast Storm'],
          ['RSTP Rapid', 'IEEE 802.1w', 'Redundant switches', '1–2 s convergence', 'Discarding/Learning/Fwd', 'Replaces Listening/Blocking']
        ]
      }
    ],
    formulas: [
      {
        name: 'Hamming Code Minimum Parity Bits',
        eq: '2^r ≥ m + r + 1',
        note: 'm = data bits, r = redundant parity bits placed at positions 1, 2, 4, 8, ... (powers of 2).'
      },
      {
        name: 'Hamming Distance Detection & Correction',
        eq: 'Detect s: d_min ≥ s + 1   |   Correct t: d_min ≥ 2t + 1',
        note: 'For simultaneous t-bit correction AND s-bit detection (s > t): d_min ≥ s + t + 1.'
      },
      {
        name: 'Normalized Propagation-to-Transmission Ratio',
        eq: 'a = [[T_p|T_t]] = [[d / v|L / R]]',
        note: 'Core dimensionless parameter governing all ARQ link efficiency formulas.'
      },
      {
        name: 'Stop-and-Wait ARQ Efficiency',
        eq: 'η_SW = [[1|1 + 2a]]   |   Throughput = η_SW × R',
        note: 'Assumes negligible ACK transmission time and processing time; approaches 0 when a is large.'
      },
      {
        name: 'Sliding Window ARQ Efficiency',
        eq: 'η_win = min(1, [[W|1 + 2a]])   (Full link: W ≥ 1 + 2a)',
        note: 'W is the effective sender window size W_s; caps strictly at 1 (100% link utilization).'
      },
      {
        name: 'ARQ Window Size Bounds (k-bit Seq No.)',
        eq: 'GBN: W_s ≤ 2^k − 1, W_r = 1   |   SR: W_s = W_r ≤ 2^(k−1)',
        note: 'Universal non-ambiguity invariant: W_s + W_r ≤ 2^k.'
      },
      {
        name: 'Pure & Slotted ALOHA Throughput',
        eq: 'Pure: S = G e^(−2G) (max 18.4%)   |   Slotted: S = G e^(−G) (max 36.8%)',
        note: 'G is offered traffic load (frames per frame time). Pure peaks at G=0.5; Slotted at G=1.'
      },
      {
        name: 'CSMA/CD Minimum Frame Size',
        eq: 'L_min = 2 × T_p × B = [[2 × d × B|v]]   (bits)',
        note: 'Guarantees sender is still transmitting when the worst-case collision signal returns.'
      },
      {
        name: 'CSMA/CD Binary Exponential Backoff Range',
        eq: 'K ∈ {0, 1, ..., 2^m − 1},   m = min(c, 10)',
        note: 'Wait time = K × Slot_Time (51.2 µs at 10 Mbps). Frame aborted after c = 16 collisions.'
      },
      {
        name: 'Ethernet Frame Size (Untagged vs 802.1Q)',
        eq: 'Untagged: 64 to 1518 B   |   802.1Q Tagged: 68 to 1522 B',
        note: 'Counts DstMAC(6)+SrcMAC(6)+Type(2)+Payload(46..1500)+FCS(4); adds 4 B tag for 802.1Q.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 2.1: CRC Modulo-2 XOR Division (Complete Codeword Generation)',
        problem: 'Compute the CRC remainder and the final transmitted codeword for data bits `D = 10110011` and generator polynomial `G(x) = x⁴ + x + 1` (`G = 10011`). Verify that dividing the codeword by `G` yields remainder `0`.',
        diagram: 'fig-net-arq-crc',
        steps: `Given Data:
• Data \`D = 10110011\` (8 bits)
• Generator \`G = 10011\` (5 bits ⇒ degree \`r = 4\`)
• Append \`r = 4\` zeros: \`Dividend = 101100110000\`

Step 1 (Modulo-2 XOR Division — No Carries/Borrows):
• Bits \`10110\` ⊕ \`10011\` = \`00101\` (drop next \`0, 1\` → \`10101\`)
• \`10101\` ⊕ \`10011\` = \`00110\` (drop next \`1\`, \`0\` → \`11010\`)
• \`11010\` ⊕ \`10011\` = \`01001\` (drop next \`0\` → \`10010\`)
• \`10010\` ⊕ \`10011\` = \`00001\` (drop remaining \`0, 0\` → \`00100\`, length < 5 ⇒ STOP!)

Step 2 (Extract r-bit CRC Remainder):
• Final 4-bit Remainder \`CRC = 0100\`

Step 3 (Form Transmitted Codeword):
\`Codeword = D || CRC\` = ==101100110100==

Verification:
\`101100110100 ÷ 10011\` gives remainder \`0000\` ⇒ ==Valid Codeword (No Error)==

Answer: CRC = ==0100==, Transmitted Frame = ==101100110100==`,
        shortcut: 'XOR ভাগে কোনো borrow নেই! প্রতি ধাপে শুধু **leading 1** থাকলে `G` দিয়ে XOR করো, আর `0` হলে শূন্য দিয়ে XOR (অর্থাৎ পরের বিট নামাও)!'
      },
      {
        title: 'Example 2.2: Hamming Parity Bits Count & Single-Bit Error Localization',
        problem: '(a) Find the minimum number of Hamming parity bits `r` required to protect an 11-bit data word (`m = 11`) and a 12-bit data word (`m = 12`). (b) A 7-bit even-parity Hamming codeword `1011010` is received (positions 1..7 from left: P1=1, P2=0, D3=1, P4=1, D5=0, D6=1, D7=0). Find the erroneous bit position and the corrected codeword.',
        steps: `Part (a) — Minimum Parity Bits (2^r ≥ m + r + 1):
• For \`m = 11\`: Test \`r = 4\`: \`2⁴ = 16 ≥ 11 + 4 + 1 = 16\` (TRUE!) ⇒ ==r = 4 bits== (Total = 15 bits)
• For \`m = 12\`: Test \`r = 4\`: \`16 ≥ 17\` (FALSE); Test \`r = 5\`: \`2⁵ = 32 ≥ 12 + 5 + 1 = 18\` ⇒ ==r = 5 bits== (Total = 17 bits)

Part (b) — Even-Parity Syndrome Check (Bits: 1=1, 2=0, 3=1, 4=1, 5=0, 6=1, 7=0):
• \`C1\` (positions 1, 3, 5, 7): \`1 ⊕ 1 ⊕ 0 ⊕ 0 = 0\` (OK)
• \`C2\` (positions 2, 3, 6, 7): \`0 ⊕ 1 ⊕ 1 ⊕ 0 = 0\` (OK)
• \`C4\` (positions 4, 5, 6, 7): \`1 ⊕ 0 ⊕ 1 ⊕ 0 = 0\` (OK — sum is even)
• Syndrome \`(C4 C2 C1)₂ = (000)₂ = 0\` ⇒ ==No Error in 1011010!==
• Now test flipping bit 5 → \`1011110\`: \`C1 = 1⊕1⊕1⊕0 = 1\`, \`C2 = 0⊕1⊕1⊕0 = 0\`, \`C4 = 1⊕1⊕1⊕0 = 1\` ⇒ Syndrome \`(101)₂ = 5\` ⇒ flips bit 5 back to ==1011010==!

Answer: (a) ==r = 4 (m=11)==, ==r = 5 (m=12)==; (b) Original \`1011010\` has ==no error==; if received as \`1011110\`, error is at ==position 5==`,
        shortcut: 'সিনড্রোম বিটগুলো `C4 C2 C1` (বড় থেকে ছোট!) ক্রমে পড়লেই সরাসরি ভুল বিটের 1-indexed পজিশন পাওয়া যায়!'
      },
      {
        title: 'Example 2.3: Stop-and-Wait Efficiency & Minimum ARQ Sequence Bits',
        problem: 'A 1 Mbps satellite-assisted link has one-way propagation delay `T_p = 15 ms` and sends fixed frames of `L = 1,250 Bytes`. (a) Compute `a`, Stop-and-Wait efficiency `η_SW`, and effective throughput. (b) What minimum window size `W` gives 100% link utilization? (c) What minimum sequence number bits `k` are needed for 100% utilization in Go-Back-N and in Selective Repeat?',
        steps: `Given Data:
• \`L = 1,250 B = 10,000 bits\`, \`R = 1 Mbps = 10⁶ bps\`
• T_t = [[10,000|10⁶]] = ==10 ms==, \`T_p = 15 ms\`

Step 1 (Parameter a & Stop-and-Wait Efficiency):
a = [[T_p|T_t]] = [[15|10]] = ==1.5==
1 + 2a = 1 + 2(1.5) = ==4==
η_SW = [[1|1 + 2a]] = [[1|4]] = ==25%==
Effective Throughput = 0.25 × 1 Mbps = ==250 kbps==

Step 2 (Window Size for 100% Utilization):
W ≥ 1 + 2a = 4 ⇒ ==W = 4 frames==

Step 3 (Minimum Sequence Bits k):
• **Go-Back-N:** \`2^k − 1 ≥ 4\` ⇒ \`2^k ≥ 5\` ⇒ \`k = 3\` (\`2³−1 = 7 ≥ 4\`) ⇒ ==3 bits==
• **Selective Repeat:** \`2^(k−1) ≥ 4\` ⇒ \`k − 1 ≥ 2\` ⇒ \`k = 3\` (\`2² = 4 ≥ 4\`) ⇒ ==3 bits==

Answer: a = ==1.5==, η_SW = ==25% (250 kbps)==, W_min = ==4==, GBN k = ==3 bits==, SR k = ==3 bits==`,
        shortcut: 'মনে রেখো: **SR-এ সর্বদা GBN-এর সমান বা ১ বিট বেশি** `k` লাগে (কারণ SR-এ অর্ধেক সিকোয়েন্স স্পেসই উইন্ডো হতে পারে: `2^(k−1)` বনাম `2^k − 1`)!'
      },
      {
        title: 'Example 2.4: CSMA/CD Minimum Frame Size Calculation',
        problem: 'A half-duplex CSMA/CD LAN operates at bandwidth `B = 100 Mbps` over a cable of maximum length `d = 1.5 km`. Signal speed in the cable is `v = 2×10⁸ m/s`. Calculate the minimum frame size (in bits and Bytes) required so that collisions are reliably detected. Also compute the minimum frame size for standard 10 Mbps Ethernet with slot time `2T_p = 51.2 µs`.',
        diagram: 'fig-net-csmacd-vlan',
        steps: `Given Data:
• \`B = 100 Mbps = 10⁸ bps\`
• \`d = 1.5 km = 1,500 m\`
• \`v = 2×10⁸ m/s\`

Step 1 (Round-Trip Propagation Time):
T_p = [[d|v]] = [[1,500|2×10⁸]] = 7.5 µs
2 T_p = 2 × 7.5 µs = ==15 µs = 1.5×10⁻⁵ s==

Step 2 (Minimum Frame Size at 100 Mbps):
L_min = 2 T_p × B = (1.5×10⁻⁵) × 10⁸ = ==1,500 bits==
In Bytes: [[1,500|8]] = 187.5 ⇒ ==188 Bytes== (rounded up to whole byte!)

Step 3 (Standard 10 Mbps Ethernet Check):
L_min = 51.2 µs × 10 Mbps = (51.2×10⁻⁶) × 10⁷ = ==512 bits = 64 Bytes==

Answer: 100 Mbps/1.5 km ⇒ ==1,500 bits (188 B)==; Standard 10 Mbps ⇒ ==512 bits (64 B)==`,
        shortcut: 'দ্রুত অনুপাত: **`L_min` ∝ `B × d`!** ব্যান্ডউইথ ১০ গুণ বাড়লে (10→100 Mbps) একই ফ্রেম সাইজ (64 B) রাখতে হলে সর্বোচ্চ কেবল দৈর্ঘ্য ১০ গুণ কমাতে হয়!'
      },
      {
        title: 'Example 2.5: Bit Stuffing & Pure vs Slotted ALOHA Throughput',
        problem: '(a) Apply HDLC bit stuffing to the raw payload `01111110111110101111111`. (b) A shared channel has offered traffic load `G = 0.5` frames per frame time. Compare the channel throughput `S` of Pure ALOHA and Slotted ALOHA (use `e⁻¹ ≈ 0.3679`, `e⁻⁰·⁵ ≈ 0.6065`).',
        steps: `Part (a) — HDLC Bit Stuffing (Insert \`0\` after every 5 consecutive \`1\`s):
• Raw stream: \`011111\` + \`10\` + \`11111\` + \`010\` + \`11111\` + \`11\`
• Insert \`0\` after each \`11111\`:
  - \`011111\`**0**\`10\`
  - \`11111\`**0**\`010\`
  - \`11111\`**0**\`11\`
• Stuffed Output: ==01111101011111001011111011== (3 zeros stuffed!)

Part (b) — ALOHA Throughput at G = 0.5:
• **Pure ALOHA:** \`S_pure = G × e^(−2G) = 0.5 × e⁻¹ ≈ 0.5 × 0.3679\` = ==0.1839 (18.4% — peak!)==
• **Slotted ALOHA:** \`S_slotted = G × e^(−G) = 0.5 × e⁻⁰·⁵ ≈ 0.5 × 0.6065\` = ==0.3033 (30.3%)==

Answer: (a) ==01111101011111001011111011==; (b) Pure = ==18.4%==, Slotted = ==30.3%==`,
        shortcut: 'সতর্কতা: Bit stuffing-এ ৫টি `1`-এর পরের বিটটি **`0` হলেও** আরেকটি `0` স্টাফ করতে হয়! নাহলে রিসিভার ভুল করে আসল `0`-টিকেই মুছে ফেলবে।'
      }
    ],
    setterTraps: [
      'Trap 1 (Bit Stuffing Rule After 111110): ডেটার ভেতরে `111110` থাকলেও ৫টি `1`-এর পর বাধ্যতামূলক আরেকটি `0` বসাতে হয় (`1111100`)! অনেকে ভাবে আগে থেকেই `0` আছে বলে স্টাফ করতে হবে না — ভুল!',
      'Trap 2 (GBN vs SR Window Formula Swap): `k`-বিট সিকোয়েন্সে **Go-Back-N = `2^k − 1`**, কিন্তু **Selective Repeat = `2^(k−1)`**! পরীক্ষায় তাড়াহুড়োয় `W_s` উল্টে ফেলা সবচেয়ে সাধারণ ভুল।',
      'Trap 3 (Stop-and-Wait Uses 2a, Not a): দক্ষতা `1/(1 + 2a)` — কারণ Data যেতে `T_p` এবং ACK আসতে আরও `T_p` লাগে (মোট RTT = `2T_p`)।',
      'Trap 4 (Ethernet 64–1518 B Excludes Preamble): 8-Byte Preamble+SFD `64–1518 B` গণনায় থাকে **না** (ফিজিক্যাল লেয়ারে যোগ করলে `72–1526 B`, আর `802.1Q` ট্যাগসহ `68–1522 B`)।',
      'Trap 5 (Pure vs Slotted ALOHA Optimal G): Pure ALOHA-র সর্বোচ্চ `18.4%` আসে **`G = 0.5`**-এ, আর Slotted ALOHA-র সর্বোচ্চ `36.8%` আসে **`G = 1`**-এ! `G = 1`-এ Pure ALOHA-র থ্রুপুট মাত্র `36.8%` নয়, `13.5%`!',
      'Trap 6 (CSMA/CA vs Hidden Terminal): ওয়্যারলেস `802.11`-এ CSMA/CD ব্যবহার করা যায় না; এবং **Hidden Terminal** সমস্যার সমাধান হলো **RTS/CTS** (NAV টাইমারসহ)।'
    ],
    uncommonFramework: `Uncommon Data Link Numerical & Protocol Attack Framework (BB AP / BUET CSE Written):
1. Framing/CRC: For bit stuffing, scan strictly left-to-right inserting '0' after every five '1's. For CRC, append r zeros (r = len(G) − 1), XOR carefully aligning MSB=1, keep final r bits (including leading zeros!).
2. Hamming: Solve 2^r ≥ m + r + 1 by testing integer r starting at 2. Place parity bits at 1, 2, 4, 8... Check syndrome in reverse order (C4 C2 C1) to pinpoint the exact flipped index.
3. ARQ: Compute T_t = L/R, T_p = d/v, a = T_p/T_t FIRST. Then plug into η_SW = 1/(1+2a) or W ≥ 1+2a. Never confuse GBN (2^k − 1) with SR (2^(k−1)).
4. MAC/Ethernet: For CSMA/CD apply L_min = 2·T_p·B and round up to whole Bytes (or pad payload to 46 B). For VLAN, note 802.1Q adds 4 B (12-bit VID → 4094 usable) and STP elects lowest Bridge ID as Root.`,
    mcqs: [
      {
        q: 'In HDLC bit stuffing, what bit is automatically inserted by the sender after encountering five consecutive 1s in the data payload?',
        options: ['Another 1', 'A single 0', 'A FLAG byte 01111110', 'An ESC byte'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'ডেটার ভেতরে ফ্ল্যাগ (`01111110` — ছয়টি `1`) তৈরি হওয়া ঠেকাতে পরপর পাঁচটি `1`-এর পর একটি ==0== স্টাফ করা হয়।'
      },
      {
        q: 'If a data word contains m = 7 bits (ASCII), what is the minimum number of Hamming parity bits r needed for single-bit error correction?',
        options: ['2', '3', '4', '5'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`2^r ≥ m + r + 1`: `r=3 ⇒ 8 ≥ 11` (মিথ্যা), `r=4 ⇒ 16 ≥ 12` (সত্য) ⇒ ==4 parity bits== (মোট 11-bit codeword)।'
      },
      {
        q: 'What is the minimum Hamming distance (d_min) required to CORRECT up to t = 2 bit errors?',
        options: ['3', '4', '5', '6'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Formula: `d_min ≥ 2t + 1 = 2(2) + 1` = ==5==।'
      },
      {
        q: 'If a CRC generator polynomial is G(x) = x⁵ + x² + 1, how many zeros must be appended to the data frame before modulo-2 division?',
        options: ['3', '4', '5', '6'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'সর্বোচ্চ ঘাত (degree) `r = 5` (6-bit divisor `100101`), তাই শেষে ==5টি শূন্য== যোগ করতে হয়।'
      },
      {
        q: 'Which error-checking technique is used in the 4-Byte FCS trailer of an IEEE 802.3 Ethernet frame?',
        options: ['Even Parity', '16-bit 1s Complement Checksum', 'CRC-32', 'Hamming(7,4)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Ethernet ফ্রেমের 4-Byte (32-bit) FCS ফিল্ডে ==CRC-32== ব্যবহৃত হয়।'
      },
      {
        q: 'In Stop-and-Wait ARQ, if the propagation delay T_p equals the transmission delay T_t (so a = 1), what is the link efficiency?',
        options: ['25%', '33.3%', '50%', '100%'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '`η = 1 / (1 + 2a) = 1 / (1 + 2) = 1/3` ≈ ==33.3%==।'
      },
      {
        q: 'For a Go-Back-N ARQ protocol using k = 4 bits for sequence numbers, what is the maximum sender window size W_s?',
        options: ['7', '8', '15', '16'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'GBN-এ `W_s ≤ 2^k − 1 = 2⁴ − 1` = ==15== (এবং `W_r = 1`)।'
      },
      {
        q: 'For a Selective Repeat ARQ protocol using k = 4 bits for sequence numbers, what is the maximum sender window size W_s?',
        options: ['4', '7', '8', '15'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'Selective Repeat-এ `W_s = W_r ≤ 2^(k−1) = 2³` = ==8==।'
      },
      {
        q: 'Which ARQ protocol buffers out-of-order correctly received frames at the receiver and retransmits ONLY the lost frame?',
        options: ['Stop-and-Wait', 'Go-Back-N', 'Selective Repeat', 'Pure ALOHA'],
        ans: 2,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '==Selective Repeat ARQ== আউট-অফ-অর্ডার ফ্রেম বাফার করে (`W_r = W_s`) এবং কেবল হারানো ফ্রেমটিই পুনরায় পাঠায়।'
      },
      {
        q: 'What is the maximum theoretical throughput of Slotted ALOHA, and at what offered load G does it occur?',
        options: ['18.4% at G = 0.5', '18.4% at G = 1.0', '36.8% at G = 0.5', '36.8% at G = 1.0'],
        ans: 3,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'Slotted ALOHA: `S = G e^(−G)` এর সর্বোচ্চ মান `1/e ≈` ==36.8%==, যা ঘটে ==G = 1.0==-এ।'
      },
      {
        q: 'In standard 10 Mbps CSMA/CD Ethernet with maximum round-trip delay 51.2 µs, what is the minimum frame size (excluding preamble/SFD)?',
        options: ['46 Bytes', '64 Bytes', '128 Bytes', '512 Bytes'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`L_min = 2 T_p × B = 51.2 µs × 10 Mbps = 512 bits` = ==64 Bytes== (যার ন্যূনতম payload 46 B)।'
      },
      {
        q: 'In CSMA/CD Binary Exponential Backoff, after how many consecutive failed collision attempts is a frame finally discarded?',
        options: ['8', '10', '15', '16'],
        ans: 3,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'ব্যাকঅফ এক্সপোনেন্ট `k = 10`-এ ক্যাপ হয়, তবে মোট ==16== বার কলিশনের পর ফ্রেম ড্রপ করে।'
      },
      {
        q: 'Which IEEE 802.11 Wi-Fi mechanism specifically mitigates the Hidden Terminal problem?',
        options: ['CSMA/CD Jam Signal', 'RTS/CTS Handshake with NAV', '802.1Q VLAN Tagging', 'Binary Exponential Token Passing'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Hidden Terminal সমস্যার সমাধানে Wi-Fi (802.11) ==RTS/CTS + NAV (virtual carrier sensing)== ব্যবহার করে।'
      },
      {
        q: 'How long is a standard IEEE 802.3 MAC address, and what are its two 24-bit halves called?',
        options: ['32-bit; Network + Host', '48-bit; OUI + Device NIC ID', '64-bit; Prefix + Interface ID', '128-bit; Global + Subnet'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'MAC ঠিকানা ==48-bit (6 Bytes)==: প্রথম 24-bit **OUI (vendor)** এবং শেষ 24-bit **NIC/device serial**।'
      },
      {
        q: 'What is the maximum standard untagged Ethernet payload (MTU) and total untagged frame size (excluding preamble/SFD)?',
        options: ['1460 B MTU, 1500 B frame', '1500 B MTU, 1518 B frame', '1500 B MTU, 1522 B frame', '1518 B MTU, 1526 B frame'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'MTU = ==1500 B==; Header+Trailer (`6+6+2+4 = 18 B`) যোগ করলে ==1518 B== (802.1Q ট্যাগসহ 1522 B)।'
      },
      {
        q: 'What does a Layer 2 switch do when it receives a unicast frame whose Destination MAC address is NOT yet in its CAM table?',
        options: [
          'Drops the frame silently',
          'Sends an ICMP unreachable error',
          'Floods the frame out all ports except the incoming port',
          'Forwards it only to the default gateway router'
        ],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Unknown Unicast ফ্রেমকে সুইচ ইনকামিং পোর্ট বাদে বাকি ==সব পোর্টে ফ্লাড== করে এবং রিপ্লাই এলে MAC শিখে নেয়।'
      },
      {
        q: 'How many bytes does an IEEE 802.1Q VLAN tag add to an Ethernet frame, and how many usable VLAN IDs exist?',
        options: ['2 Bytes; 254 IDs', '4 Bytes; 4094 IDs', '4 Bytes; 4096 IDs', '8 Bytes; 65534 IDs'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: '802.1Q ট্যাগ ==4 Bytes== (12-bit VLAN ID ⇒ `0` ও `4095` সংরক্ষিত, তাই ==4094==টি ব্যবহারযোগ্য VLAN)।'
      },
      {
        q: 'To allow devices in VLAN 10 to communicate with devices in VLAN 20, which device or function is strictly required?',
        options: ['Hub', 'Repeater', 'Router / Layer 3 Switch (Inter-VLAN Routing)', 'STP Blocking Port'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'প্রতিটি VLAN আলাদা Broadcast Domain (ভিন্ন IP subnet), তাই আন্তঃ-VLAN যোগাযোগে ==Router বা L3 Switch== লাগে।'
      },
      {
        q: 'In Spanning Tree Protocol (STP IEEE 802.1D), which switch is elected as the Root Bridge?',
        options: [
          'The switch with the highest IP address',
          'The switch with the lowest Bridge ID (Priority + MAC)',
          'The switch with the highest port count',
          'The switch with the highest MAC address'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'STP-তে ==সর্বনিম্ন Bridge ID (Priority + MAC)== ধারী সুইচ Root Bridge নির্বাচিত হয় (ডিফল্ট Priority = 32768)।'
      },
      {
        q: 'Which standard reduces STP convergence time from 30–50 seconds down to roughly 1–2 seconds?',
        options: ['IEEE 802.1Q', 'IEEE 802.1D', 'IEEE 802.1w (RSTP)', 'IEEE 802.3af'],
        ans: 2,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '==IEEE 802.1w (Rapid STP / RSTP)== Listening ও Blocking স্টেট একীভূত করে Discarding করে দ্রুত কনভার্জ করে।'
      }
    ],
    written: [
      {
        q: 'Explain CRC error detection with an example. Given data bits D = 1101011011 and generator G = 10011 (x⁴ + x + 1), compute the exact CRC remainder and the transmitted frame. Show why CRC detects all burst errors of length ≤ r.',
        marks: 10,
        diagram: 'fig-net-arq-crc',
        framework: '1. State CRC rules (append r zeros, XOR mod-2) | 2. Perform step-by-step division for D=1101011011, G=10011 | 3. Give codeword & burst property proof sketch.',
        modelAnswer: `Step 1 (নিয়ম):
\`G = 10011\` (5 bits ⇒ \`r = 4\`)। ডেটা \`D = 1101011011\` এর শেষে \`4\` টি \`0\` বসাও: \`11010110110000\`।

Step 2 (ধাপে ধাপে Modulo-2 XOR ভাগ):
• \`11010\` ⊕ \`10011\` = \`01001\` → পরের \`1\` নামিয়ে \`10011\`
• \`10011\` ⊕ \`10011\` = \`00000\` → পরের \`1,0,1,1,0\` নামিয়ে \`10110\`
• \`10110\` ⊕ \`10011\` = \`00101\` → পরের \`0,0\` নামিয়ে \`10100\`
• \`10100\` ⊕ \`10011\` = \`00111\` → পরের \`0\` নামিয়ে \`1110\` (4 bits < 5 ⇒ STOP!)

Step 3 (ফলাফল):
• Remainder \`CRC\` = ==1110==
• Transmitted Frame = \`D || CRC\` = ==11010110111110==

Step 4 (কেন ≤ r বার্স্ট এরর ধরে):
যেকোনো বার্স্ট এরর \`E(x) = x^i (x^(k−1) + ... + 1)\`, যেখানে \`k ≤ r\`। যেহেতু \`G(x)\`-এ \`x⁰=1\` আছে, তাই \`x^i\` অংশ \`G(x)\` দ্বারা বিভাজ্য নয়; আর \`(x^(k−1)+...+1)\`-এর ডিগ্রি \`k−1 < r = deg(G)\`, তাই সেটিও বিভাজ্য নয় ⇒ ভাগশেষ কখনোই \`0\` হবে না!`
      },
      {
        q: 'Compare Stop-and-Wait, Go-Back-N, and Selective Repeat ARQ protocols in terms of sender/receiver window sizes, buffering, ACK types, and error recovery. A 2 Mbps link has T_p = 20 ms and frame size L = 1,000 Bytes. Compute the Stop-and-Wait efficiency and the minimum k-bit sequence number required for 100% utilization in GBN and SR.',
        marks: 15,
        framework: '1. Compare S&W, GBN, SR across 4 criteria | 2. Compute T_t, a, η_SW | 3. Solve GBN (2^k−1 ≥ 1+2a) and SR (2^(k−1) ≥ 1+2a).',
        modelAnswer: `Step 1 (তিনটি ARQ তুলনা):
• **Stop-and-Wait:** \`W_s=1, W_r=1\`; কোনো বাফারিং নেই; সাধারণ ACK; প্রতিটি ফ্রেমে \`1+2a\` অপেক্ষা।
• **Go-Back-N:** \`W_s ≤ 2^k − 1, W_r=1\`; আউট-অফ-অর্ডার ফ্রেম ফেলে দেয়; Cumulative ACK; ১টি হারালে পুরো উইন্ডো রি-সেন্ড।
• **Selective Repeat:** \`W_s = W_r ≤ 2^(k−1)\`; রিসিভার বাফার করে; Individual ACK; শুধু হারানো ফ্রেম রি-সেন্ড।

Step 2 (গাণিতিক হিসাব):
• \`L = 1,000 B = 8,000 bits\`, \`R = 2 Mbps = 2×10⁶ bps\`, \`T_p = 20 ms\`
• T_t = [[8,000|2×10⁶]] = ==4 ms==
• a = [[20|4]] = ==5== ⇒ \`1 + 2a = 1 + 10 = 11\`
• Stop-and-Wait Efficiency η_SW = [[1|11]] ≈ ==9.09%== (Throughput ≈ \`181.8 kbps\`)

Step 3 (100% দক্ষতার জন্য ন্যূনতম k):
• **GBN:** \`2^k − 1 ≥ 11\` ⇒ \`2^k ≥ 12\` ⇒ ==k = 4 bits== (\`15 ≥ 11\`)
• **SR:** \`2^(k−1) ≥ 11\` ⇒ \`2^(k−1) = 16\` ⇒ \`k−1 = 4\` ⇒ ==k = 5 bits==`
      },
      {
        q: 'Explain CSMA/CD operation including the minimum frame size condition (L_min = 2·T_p·B) and Binary Exponential Backoff. Then explain why Ethernet CSMA/CD cannot be used directly in IEEE 802.11 Wi-Fi networks, and describe how CSMA/CA with RTS/CTS resolves the Hidden Terminal problem.',
        marks: 10,
        diagram: 'fig-net-csmacd-vlan',
        framework: '1. CSMA/CD + derivation of L_min = 2·T_p·B + BEB | 2. Three reasons Wi-Fi cannot detect collisions | 3. RTS/CTS + NAV flow for Hidden Terminal.',
        modelAnswer: `Step 1 (CSMA/CD ও L_min):
স্টেশন পাঠানোর আগে চ্যানেল শোনে এবং **পাঠানোর সময়ও শোনে**। দূরতম প্রান্তে কলিশন হলে সেই সিগন্যাল ফিরে আসতে সর্বোচ্চ \`2 T_p\` সময় লাগে। প্রেরক যেন ততক্ষণে ফ্রেম শেষ না করে ফেলে, তাই **\`T_t ≥ 2 T_p ⇒ L/B ≥ 2T_p ⇒ L_min = 2 T_p B\`** (10 Mbps/51.2 µs ⇒ **512 bits = 64 B**)। কলিশন হলে **Jam Signal** পাঠিয়ে \`{0..2^min(c,10)−1}\` র্যান্ডম স্লট অপেক্ষা (BEB) করে; \`16\` বার ব্যর্থ হলে ড্রপ।

Step 2 (কেন Wi-Fi-তে CSMA/CD অকার্যকর):
• প্রেরিত সিগন্যাল রিসিভড সিগন্যালের তুলনায় কয়েক মিলিয়ন গুণ শক্তিশালী হওয়ায় একই অ্যান্টেনায় কলিশন শোনা যায় না।
• **Hidden Terminal:** A এবং C পরস্পরকে শুনতে পায় না কিন্তু দুজনই AP (B)-এ পাঠাতে গিয়ে কলিশন ঘটায়।

Step 3 (RTS/CTS সমাধান):
A প্রথমে ছোট **RTS** পাঠায় → B সবার উদ্দেশ্যে **CTS** (Duration/NAV মানসহ) ব্রডকাস্ট করে। C (যে A-কে শোনেনি) **CTS শুনে** নির্ধারিত NAV সময় পর্যন্ত নীরব থাকে, ফলে A নির্বিঘ্নে ডেটা পাঠায় ও ACK পায়।`
      },
      {
        q: 'Describe IEEE 802.1Q VLAN tagging (4-byte tag structure & Access vs Trunk ports) and explain why a redundant Layer 2 switch topology fails without STP. Outline the STP (IEEE 802.1D) election process (Root Bridge, Root Port, Designated Port, Blocking Port) and compare it briefly with RSTP (802.1w).',
        marks: 10,
        framework: '1. VLAN purpose + 802.1Q 4B tag + Access vs Trunk | 2. 3 failure modes of L2 loops | 3. STP election steps & 802.1D vs 802.1w convergence.',
        modelAnswer: `Step 1 (VLAN ও IEEE 802.1Q):
VLAN একটি ভৌত সুইচে একাধিক লজিক্যাল **Broadcast Domain** তৈরি করে। **Access Port** এন্ড-হোস্টের জন্য (untagged, 1 VLAN); **Trunk Port** সুইচ-টু-সুইচে একাধিক VLAN বহন করে **4-Byte 802.1Q ট্যাগ** যুক্ত করে (\`TPID = 0x8100\`, 3-bit Priority, 1-bit DEI, **12-bit VLAN ID** ⇒ 4094 usable IDs; সর্বোচ্চ ফ্রেম \`1522 B\`)।

Step 2 (লুপের ৩টি বিপর্যয়):
Ethernet হেডারে IP-এর মতো কোনো **TTL** ফিল্ড নেই! তাই লুপ হলে: (১) **Broadcast Storm**, (২) **Duplicate Frame Delivery**, (৩) **MAC Table Flapping/Instability**।

Step 3 (STP 802.1D নির্বাচন ও RSTP তুলনা):
• **Root Bridge:** সর্বনিম্ন **Bridge ID (Priority + MAC)** ধারী সুইচ।
• **Root Port (RP):** প্রতি নন-রুট সুইচে রুট পর্যন্ত সর্বনিম্ন কস্টের ১টি পোর্ট।
• **Designated Port (DP):** প্রতি LAN সেগমেন্টে রুট পর্যন্ত সর্বনিম্ন কস্টের ১টি পোর্ট।
• **Blocking Port:** অবশিষ্ট পোর্ট লুপ ভাঙতে ব্লক থাকে।
• **802.1D বনাম RSTP (802.1w):** \`Blocking→Listening→Learning→Forwarding\` (**30–50 s**) বনাম RSTP-এর \`Discarding→Learning→Forwarding\` (**~1–2 s**)।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: IPv4 Header, Fragmentation, CIDR/VLSM Subnetting, NAT/DHCP & IPv6
  // =========================================================================
  {
    id: 'it-net-ch3-ipv4-subnetting-ipv6',
    title: 'Chapter 3: IPv4 Header, Fragmentation, CIDR/VLSM Subnetting, Supernetting, NAT/DHCP & IPv6',
    textbook: 'Kurose & Ross • Forouzan • Cisco CCNA • BB AP, Combined Bank IT, BTCL, BCC & BUET CSE Govt IT',
    basicsBn: 'বাংলাদেশের যেকোনো সরকারি IT/CSE নিয়োগ পরীক্ষায় (বিশেষত BB AP, Combined Bank IT ও BTCL) সবচেয়ে বেশি কমন আসা ও উচ্চ-নম্বরের অধ্যায় হলো **IPv4 Subnetting (CIDR `/n`, VLSM ও Supernetting)** এবং **IPv4 Fragmentation** (`MF`, 8-Byte Offset)। একটি ব্যাংক শাখা অফিসের হোস্ট চাহিদা অনুযায়ী `/24` ব্লক থেকে নির্ভুলভাবে VLSM সাবনেট তৈরি, Network Address, Broadcast Address ও Usable Host Range বের করা, এবং ARP/ICMP/DHCP (DORA)/NAT-PAT ও IPv6 (`128-bit`, `40 B` header, Zero Compression, SLAAC) — এই প্রতিটি বিষয় সম্পূর্ণ শর্টকাট ও যাচাইকৃত উদাহরণসহ এখানে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'IPv4 Header Format, TTL & Datagram Fragmentation (MF & 8-Byte Offset)',
        body: 'IPv4 হলো Connectionless, Best-Effort, Layer 3 প্রোটোকল। হেডার সাইজ **20–60 Bytes** (ডিফল্ট 20 B, অপশনসহ সর্বোচ্চ 60 B)।',
        bullets: [
          'Key Header Fields: `Version` (4b=4), **`IHL`** (4b, 4-Byte ইউনিটে; `5` = 20 B, সর্বোচ্চ `15` = 60 B), `Total Length` (16b, সর্বোচ্চ `65,535 B`), **`TTL`** (8b, প্রতি রাউটারে 1 কমে; `0` হলে ড্রপ + ICMP Time Exceeded — লুপ থামায়!), `Protocol` (8b: `1`=ICMP, `6`=TCP, `17`=UDP, `89`=OSPF)।',
          'Header Checksum (16b): শুধু **IPv4 হেডারের** এরর চেক করে (পে-লোডের নয়!)। প্রতি রাউটারে `TTL` বদলায় বলে প্রতি হোপে চেকসাম পুনরায় গণনা করতে হয়! (IPv6-এ কোনো হেডার চেকসাম নেই!)।',
          'Fragmentation Trigger: আউটগোয়িং লিংকের **MTU** (যেমন Ethernet = `1500 B`) যদি প্যাকেটের Total Length-এর চেয়ে ছোট হয়, তবে রাউটার প্যাকেটকে ছোট Fragment-এ ভাগ করে। (**Reassembly কেবল চূড়ান্ত Destination হোস্টে হয়**, মধ্যবর্তী রাউটারে নয়!)।',
          'Fragmentation Fields: **`Identification` (16b)** (একই মূল প্যাকেটের সব অংশ অভিন্ন ID পায়), **`DF` (Don’t Fragment)** (`1` হলে ভাগ নিষিদ্ধ → ICMP error), **`MF` (More Fragments)** (`1` = আরও অংশ আছে, **শেষ অংশে `0`**)।',
          '8-Byte Fragment Offset Rule (13b): প্রতিটি ফ্র্যাগমেন্টের পে-লোড (**শেষটি বাদে!**) অবশ্যই **`8 Bytes`-এর গুণিতক** হতে হবে! `Max Data per Frag = floor((MTU − Header) / 8) × 8` এবং `Offset = Starting Byte Position / 8`।',
          'Ethernet MTU 1500 B এর ক্লাসিক মান: 20 B হেডার বাদ দিলে `1480 B` (যা `8 × 185 = 1480`, পূর্ণ বিভাজ্য!)। কিন্তু যদি MTU = `1400 B` হয়: `(1400−20)/8 = 172.5` ⇒ `floor = 172` ⇒ `172 × 8 = 1376 B` পে-লোড!'
        ]
      },
      {
        heading: 'Classful Addressing (A–E), RFC 1918 Private, Loopback & APIPA',
        body: 'ঐতিহ্যবাহী Classful অ্যাড্রেসিংয়ে প্রথম অকটেট দেখে ক্লাস নির্ধারিত হতো। আজকে CIDR প্রচলিত থাকলেও পরীক্ষায় Class রেঞ্জ, ডিফল্ট মাস্ক এবং Special Address-গুলো সরাসরি আসে।',
        bullets: [
          'Class A (`0.0.0.0 – 127.255.255.255`, প্রথম বিট `0`): ডিফল্ট মাস্ক `/8` (`255.0.0.0`)। নেটওয়ার্ক `2⁷ − 2 = 126`টি (`0` ও `127` সংরক্ষিত), প্রতি নেটওয়ার্কে `2²⁴ − 2 = 16,777,214` হোস্ট।',
          'Class B (`128.0.0.0 – 191.255.255.255`, প্রথম বিট `10`): ডিফল্ট মাস্ক `/16` (`255.255.0.0`)। প্রতি নেটওয়ার্কে `2¹⁶ − 2 = 65,534` হোস্ট।',
          'Class C (`192.0.0.0 – 223.255.255.255`, প্রথম বিট `110`): ডিফল্ট মাস্ক `/24` (`255.255.255.0`)। প্রতি নেটওয়ার্কে `2⁸ − 2 = 254` হোস্ট।',
          'Class D (`224–239`, `1110`) & Class E (`240–255`, `1111`): Class D = **Multicast** (যেমন OSPF `224.0.0.5/6`, RIPv2 `224.0.0.9`); Class E = **Experimental / Reserved** (হোস্টকে দেওয়া যায় না)।',
          'RFC 1918 Private IP Ranges (ইন্টারনেটে নন-রাউটেবল!): **`10.0.0.0/8`** (`10.0.0.0 – 10.255.255.255`), **`172.16.0.0/12`** (`172.16.0.0 – 172.31.255.255`), এবং **`192.168.0.0/16`** (`192.168.0.0 – 192.168.255.255`)।',
          'Special Addresses: **Loopback** = `127.0.0.0/8` (`127.0.0.1` localhost), **APIPA / Link-Local** = `169.254.0.0/16` (DHCP ব্যর্থ হলে OS নিজেই বসায়!), **Default Route** = `0.0.0.0/0`, **Limited Broadcast** = `255.255.255.255`।'
        ]
      },
      {
        heading: 'Classless CIDR (/n), Subnetting Math & VLSM (Variable Length Subnet Masking)',
        body: 'Classful অপচয় রোধে 1993 সালে **CIDR (Classless Inter-Domain Routing)** প্রবর্তিত হয়। এখন নেটওয়ার্ক বিভাজন ঠিক করে **`/n` প্রিফিক্স** (`n` বিট নেটওয়ার্ক, `h = 32 − n` বিট হোস্ট)।',
        diagram: 'fig-net-ipv4-cidr',
        bullets: [
          'Core CIDR Formulas: মোট IP (Block Size) = `2^(32−n)`, ব্যবহারযোগ্য হোস্ট = **`2^(32−n) − 2`** (প্রথম IP = Network ID, শেষ IP = Broadcast ID বাদ)। ব্যতিক্রম: **`/31`** (RFC 3021 পয়েন্ট-টু-পয়েন্ট) = 2 IP, **`/32`** = একক হোস্ট রাউট!',
          'Magic Number (Block Size) শর্টকাট: যে অকটেটে মাস্ক `255` বা `0` নয়, সেখানে `Block Size = 256 − Interesting Mask Octet`! যেমন `/26` = `255.255.255.192` ⇒ `256 − 192 = 64` (সাবনেট শুরু হবে `0, 64, 128, 192` থেকে!)।',
          'VLSM ডিজাইন নীতি (গোল্ডেন রুল): সর্বদা **সবচেয়ে বড় হোস্ট চাহিদা থেকে ছোট চাহিদার দিকে (Largest-First)** সাবনেট বরাদ্দ করো! তা না হলে অ্যালাইনমেন্ট নষ্ট হয়ে IP ব্লক ওভারল্যাপ করবে বা খণ্ডিত হয়ে যাবে।',
          'Point-to-Point WAN Link: দুটি রাউটারের মধ্যবর্তী লিংকে মাত্র `2`টি হোস্ট IP লাগে ⇒ সর্বদা **`/30`** (`255.255.255.252`, মোট 4 IP, usable 2) ব্যবহৃত হয়।',
          'Supernetting (Route Aggregation / Summarization): একাধিক সংলগ্ন (contiguous) সাবনেটকে একটি বড় প্রিফিক্সে একত্র করা (যেমন চারটি `/24` → একটি `/22`) যাতে রাউটারের রাউটিং টেবিল ছোট থাকে। শর্ত: ব্লক সংখ্যা `2`-এর ঘাত ও প্রারম্ভিক ঠিকানা ব্লক সাইজ দ্বারা বিভাজ্য!',
          'Longest Prefix Match (LPM): রাউটারের টেবিলে একাধিক রাউট গন্তব্য IP-এর সাথে মিললে যেটির **`/n` প্রিফিক্স সবচেয়ে দীর্ঘ (সর্বাধিক নির্দিষ্ট)** সেটিই সর্বদা নির্বাচিত হয়!'
        ]
      },
      {
        heading: 'ARP, RARP & ICMP (Control & Error Reporting Protocols)',
        body: 'IP প্যাকেট বাস্তবে Ethernet লিংকে পাঠানোর জন্য IP→MAC অনুবাদ এবং নেটওয়ার্ক এরর/ডায়াগনস্টিক বার্তা পাঠাতে ARP ও ICMP অপরিহার্য।',
        bullets: [
          'ARP (Address Resolution Protocol): জানা **IPv4 → অজানা 48-bit MAC** বের করে! Request = **Broadcast (`FF:FF:FF:FF:FF:FF`)**, Reply = **Unicast**। ফলাফল সাময়িকভাবে **ARP Cache**-এ থাকে।',
          'Proxy ARP & Gratuitous ARP: রাউটার অন্য সাবনেটের হোস্টের পক্ষে নিজের MAC জানিয়ে রিপ্লাই দিলে **Proxy ARP**। হোস্ট বুট করার সময় নিজের IP দিয়ে ARP করলে **Gratuitous ARP** (IP কনফ্লিক্ট শনাক্ত করে!)।',
          'RARP (লিগ্যাসি): জানা MAC → অজানা IP বের করত ডিস্কলেস ওয়ার্কস্টেশনে; আজ এর জায়গা নিয়েছে **DHCP**।',
          'ICMP (Internet Control Message Protocol — IP Proto `1`): নেটওয়ার্ক স্তরের ত্রুটি ও ডায়াগনস্টিক বার্তা পাঠায় (সরাসরি IP প্যাকেটে থাকে, TCP/UDP পোর্ট নেই!)।',
          '`ping` (Echo Request Type `8` / Echo Reply Type `0`): সংযোগ ও RTT পরীক্ষা করে। **`traceroute` / `tracert`**: `TTL = 1, 2, 3...` বাড়িয়ে প্রতিটি হোপের রাউটার থেকে **ICMP Time Exceeded (Type `11`)** সংগ্রহ করে পথ দেখায়!',
          'Other Key ICMP Types: Destination Unreachable (**Type `3`** — Port/Host/Network unreachable, Fragmentation Needed), Redirect (**Type `5`**)। (মনে রাখো: ফায়ারওয়াল ICMP ব্লক করলেও TCP/HTTP চলতে পারে!)।'
        ]
      },
      {
        heading: 'DHCP (DORA) & NAT / PAT (Network Address Translation)',
        body: 'স্বয়ংক্রিয় IP কনফিগারেশন দেয় **DHCP**, আর সীমিত IPv4 পাবলিক অ্যাড্রেস বাঁচাতে ব্যক্তিগত LAN-কে ইন্টারনেটে যুক্ত করে **NAT/PAT**।',
        bullets: [
          'DHCP (Dynamic Host Configuration Protocol — UDP `67` সার্ভার / `68` ক্লায়েন্ট): হোস্টকে **IP, Subnet Mask, Default Gateway, DNS Server ও Lease Time** দেয়। (অবস্থাগত ৪ ধাপ = **DORA**!)।',
          'DORA Flow: **D**iscover (Client Broadcast `0.0.0.0 → 255.255.255.255`) → **O**ffer (Server → IP প্রস্তাব) → **R**equest (Client Broadcast — একাধিক সার্ভার থাকলে কাকে বেছে নিল জানায়) → **A**CK (Server লিজ নিশ্চিত করে)।',
          'DHCP Relay Agent (`ip helper-address`): DHCP Broadcast রাউটার পার হয় না; তাই ভিন্ন সাবনেটের রাউটারে **Relay Agent** ব্রডকাস্টকে ইউনিকাস্টে কেন্দ্রীয় DHCP সার্ভারে ফরওয়ার্ড করে।',
          'Static NAT & Dynamic NAT: **Static NAT** = 1-to-1 স্থায়ী ম্যাপিং (ভেতরের ওয়েব/মেইল সার্ভারে পাবলিক অ্যাক্সেসের জন্য); **Dynamic NAT** = প্রাইভেট IP-কে পাবলিক IP পুল থেকে অস্থায়ীভাবে বরাদ্দ।',
          'PAT (Port Address Translation / NAT Overload): সবচেয়ে প্রচলিত! **হাজারো প্রাইভেট IP → মাত্র ১টি পাবলিক IP** শেয়ার করে অনন্য **Source Port Number (16-bit)** ম্যাপিংয়ের মাধ্যমে! (`Inside Local` → `Inside Global`)।',
          'NAT Limitations: End-to-End নীতি ভঙ্গ করে, IPsec AH-এর সাথে সমস্যা তৈরি করে, সার্ভার হোস্টে Port Forwarding লাগে, এবং TCP/UDP চেকসাম ও IP হেডার প্রতি প্যাকেটে বদলাতে হয়।'
        ]
      },
      {
        heading: 'IPv6 Architecture: 128-bit Addressing, 40 B Header, Zero Compression & Transition',
        body: 'IPv4-এর প্রায় ৪.৩ বিলিয়ন ঠিকানা ফুরিয়ে যাওয়ায় **IPv6 (`2¹²⁸ ≈ 3.4×10³⁸` ঠিকানা)** তৈরি হয়েছে। সহজ হেডার ও অটো-কনফিগারেশন এর প্রধান শক্তি।',
        bullets: [
          '128-bit Address & Zero Compression Rules: ৮টি 16-bit হেক্সাডেসিমেল গ্রুপ (`:` দ্বারা পৃথক)। নিয়ম ১: প্রতিটি গ্রুপের **leading zeros** বাদ দাও (`0db8 → db8`, `0000 → 0`)। নিয়ম ২: পরপর সব-শূন্যের সবচেয়ে বড় ব্লকটিকে **`::`** দিয়ে প্রতিস্থাপন করো — **একটি ঠিকানায় `::` কেবল একবারই** ব্যবহার করা যায়!',
          'IPv6 Fixed 40-Byte Header (IPv4-এর চেয়ে সরল!): `Header Checksum` **বাদ** (L2 ও L4 চেকসাম আছে), রাউটার **Fragmentation করে না** (কেবল সোর্স করে!), `TTL` নাম বদলে **`Hop Limit`**, `Protocol` নাম বদলে **`Next Header`**। অতিরিক্ত ফিচার **Extension Headers** চেইনে যুক্ত হয়।',
          'IPv6 Address Types (কোনো Broadcast নেই!): **Unicast** (এক-থেকে-এক), **Multicast** (`ff00::/8`, Broadcast-এর কাজও করে!), এবং **Anycast** (একাধিক নোডে একই ঠিকানা; রাউটিং অনুযায়ী **নিকটতম** নোডে যায়)।',
          'Key IPv6 Prefixes: Global Unicast **`2000::/3`**, Link-Local **`fe80::/10`** (প্রতি ইন্টারফেসে বাধ্যতামূলক!), Unique Local (প্রাইভেট) **`fc00::/7`** (`fd00::/8`), Loopback **`::1/128`**, Unspecified **`::/128`**।',
          'NDP & SLAAC (No ARP!): IPv6-এ ARP-এর বদলে চলে **NDP (Neighbor Discovery Protocol — ICMPv6)** (`NS`/`NA` বার্তা)। **SLAAC** পদ্ধতিতে রাউটারের `RA` (Prefix) + নিজের **64-bit Interface ID** (EUI-64 বা Random Privacy) যুক্ত করে DHCP ছাড়াই IPv6 তৈরি হয়!',
          'IPv4 → IPv6 Transition: **Dual-Stack** (একই ডিভাইসে উভয় স্ট্যাক চলে — সবচেয়ে জনপ্রিয়), **Tunneling** (6in4, Teredo — IPv4 নেটওয়ার্কের ভেতরে IPv6 প্যাকেট এনক্যাপসুলেট), এবং **Translation** (NAT64/DNS64)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 3.1: Classful IPv4, Special & RFC 1918 Private Address Reference',
        headers: ['Class / Category', 'First Octet / CIDR', 'Leading Bits', 'Default Mask', 'Hosts per Network', 'Primary Purpose'],
        rows: [
          ['Class A', '1 – 126 (0.x–127.x)', '0', '/8 (255.0.0.0)', '16,777,214', 'Massive networks (126 nets)'],
          ['Class B', '128 – 191', '10', '/16 (255.255.0.0)', '65,534', 'Medium-large organizations'],
          ['Class C', '192 – 223', '110', '/24 (255.255.255.0)', '254', 'Small LANs / offices'],
          ['Class D', '224 – 239', '1110', 'N/A (Multicast)', 'Multicast group', 'OSPF (224.0.0.5/6), Streaming'],
          ['Class E', '240 – 255', '1111', 'N/A (Reserved)', 'Reserved', 'Experimental / Future use'],
          ['Private (RFC 1918)', '10.0.0.0/8', '00001010', '255.0.0.0', '16,777,214', 'Enterprise / Cloud VPC'],
          ['Private (RFC 1918)', '172.16.0.0/12', '10101100 0001', '255.240.0.0', '1,048,574', '172.16.0.0 – 172.31.255.255'],
          ['Private (RFC 1918)', '192.168.0.0/16', '11000000 10101000', '255.255.0.0', '65,534', 'Home / Branch office LANs'],
          ['Loopback', '127.0.0.0/8', '01111111', '255.0.0.0', 'Localhost', 'Self-test (127.0.0.1)'],
          ['APIPA (Link-Local)', '169.254.0.0/16', '10101001 11111110', '255.255.0.0', 'Auto-assigned', 'DHCP failure fallback']
        ]
      },
      {
        title: 'Table 3.2: Rapid CIDR /n Subnetting Cheat Sheet (/24 to /32)',
        headers: ['CIDR', 'Subnet Mask', 'Host Bits (h)', 'Block Size (Total)', 'Usable Hosts', 'Subnets per /24'],
        rows: [
          ['/24', '255.255.255.0', '8', '256', '254', '1'],
          ['/25', '255.255.255.128', '7', '128', '126', '2'],
          ['/26', '255.255.255.192', '6', '64', '62', '4'],
          ['/27', '255.255.255.224', '5', '32', '30', '8'],
          ['/28', '255.255.255.240', '4', '16', '14', '16'],
          ['/29', '255.255.255.248', '3', '8', '6', '32'],
          ['/30', '255.255.255.252', '2', '4', '2', '64 (P2P WAN)'],
          ['/31', '255.255.255.254', '1', '2', '2* (RFC 3021)', '128 (P2P only)'],
          ['/32', '255.255.255.255', '0', '1', '1 (Host route)', '256 (Loopback)']
        ]
      },
      {
        title: 'Table 3.3: IPv4 vs IPv6 Technical Comparison',
        headers: ['Feature', 'IPv4', 'IPv6', 'Exam Impact'],
        rows: [
          ['Address Size', '32 bits (~4.3×10⁹)', '128 bits (~3.4×10³⁸)', 'Eliminates IP exhaustion'],
          ['Notation', 'Dotted decimal (4 octets)', '8×16-bit colon hex', 'Leading 0 drop + single ::'],
          ['Header Length', '20–60 Bytes (variable)', '40 Bytes (fixed)', 'Faster hardware routing'],
          ['Header Checksum', 'Present (recomputed/hop)', 'Removed completely', 'L2/L4 already verify errors'],
          ['Fragmentation', 'Source AND routers', 'Source host ONLY', 'Uses Path MTU Discovery'],
          ['Broadcast Address', 'Yes (x.x.x.255)', 'NO Broadcast', 'Replaced by Multicast (ff00::/8)'],
          ['LAN Resolution', 'ARP (Broadcast)', 'NDP (ICMPv6 NS/NA)', 'More secure & multicast'],
          ['Auto-Config', 'DHCP / APIPA (169.254)', 'SLAAC / DHCPv6', 'Prefix + EUI-64/Random ID'],
          ['TTL Field Name', 'TTL (Time to Live)', 'Hop Limit', 'Prevents routing loops']
        ]
      }
    ],
    formulas: [
      {
        name: 'CIDR Block Size & Usable Hosts',
        eq: 'Total_IPs = 2^(32 − n)   |   Usable_Hosts = 2^(32 − n) − 2',
        note: 'Subtract 2 for Network ID and Broadcast ID (except RFC 3021 /31 P2P links and /32 host routes).'
      },
      {
        name: 'Number of Subnets Borrowed',
        eq: 'N_subnets = 2^s   where s = n_new − n_base',
        note: 'Each borrowed host bit doubles the number of subnets and halves each subnet size.'
      },
      {
        name: 'Magic Number (Octet Increment)',
        eq: 'Block_Size = 256 − Interesting_Mask_Octet',
        note: 'Network IDs occur strictly at multiples of Block_Size (e.g., /26 ⇒ 256 − 192 = 64 ⇒ 0, 64, 128, 192).'
      },
      {
        name: 'Required Prefix Length for H Usable Hosts',
        eq: 'h = ⌈log₂(H + 2)⌉   ⇒   n = 32 − h',
        note: 'Example: H = 50 hosts ⇒ H + 2 = 52 ⇒ 2⁶ = 64 ≥ 52 ⇒ h = 6 ⇒ /26.'
      },
      {
        name: 'Network & Broadcast Bitwise Formulas',
        eq: 'Net_ID = IP AND Mask   |   Bcast_ID = Net_ID OR (NOT Mask)',
        note: 'First usable host = Net_ID + 1; Last usable host = Bcast_ID − 1.'
      },
      {
        name: 'Supernet Prefix (k Contiguous /n Blocks)',
        eq: 'n_super = n − log₂(k)   (k must be a power of 2)',
        note: 'Valid only if starting address is evenly divisible by the new combined block size.'
      },
      {
        name: 'IPv4 Fragment Max Payload (8-Byte Aligned)',
        eq: 'Data_max = floor([[MTU − Header_Len|8]]) × 8',
        note: 'Every fragment except possibly the last MUST carry a payload length divisible by 8 bytes.'
      },
      {
        name: 'IPv4 Fragment Count',
        eq: 'N_frags = ⌈[[Original_Payload|Data_max]]⌉',
        note: 'Total length of each full fragment = Header_Len + Data_max; last fragment carries remainder + Header_Len.'
      },
      {
        name: 'IPv4 Fragment Offset Field',
        eq: 'Offset = [[Starting_Byte_Index|8]]',
        note: 'MF = 1 for all fragments except the final fragment, where MF = 0.'
      },
      {
        name: 'IPv6 Total Address Space',
        eq: 'Total_IPv6 = 2^128 ≈ 3.4 × 10^38   (≈ 6.6×10^23 IPs per m² of Earth)',
        note: 'Each standard /64 LAN subnet holds 2⁶⁴ interface addresses for SLAAC compatibility.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 3.1: Complete VLSM Subnetting for a Bank Branch (from 192.168.10.0/24)',
        problem: 'You are allocated `192.168.10.0/24` to design a bank network with 5 segments: **HQ (100 hosts)**, **Branch B (50 hosts)**, **Branch C (25 hosts)**, **Branch D (10 hosts)**, and **1 Point-to-Point WAN link (2 hosts)**. Assign optimal non-overlapping VLSM subnets showing Network ID, CIDR, Mask, Usable Range, and Broadcast ID for every segment.',
        diagram: 'fig-net-ipv4-cidr',
        steps: `Given Data:
Base block = \`192.168.10.0/24\` (256 IPs). **Sort Largest-First!**

Step 1 (Allocate HQ — 100 hosts):
• Need \`H+2 = 102 ≤ 128 = 2⁷\` ⇒ \`/25\` (Mask \`.128\`, Block = 128)
• ==192.168.10.0/25== | Usable: \`.1 – .126\` | Broadcast: \`.127\`

Step 2 (Allocate Branch B — 50 hosts):
• Need \`52 ≤ 64 = 2⁶\` ⇒ \`/26\` (Mask \`.192\`, Block = 64)
• ==192.168.10.128/26== | Usable: \`.129 – .190\` | Broadcast: \`.191\`

Step 3 (Allocate Branch C — 25 hosts):
• Need \`27 ≤ 32 = 2⁵\` ⇒ \`/27\` (Mask \`.224\`, Block = 32)
• ==192.168.10.192/27== | Usable: \`.193 – .222\` | Broadcast: \`.223\`

Step 4 (Allocate Branch D — 10 hosts):
• Need \`12 ≤ 16 = 2⁴\` ⇒ \`/28\` (Mask \`.240\`, Block = 16)
• ==192.168.10.224/28== | Usable: \`.225 – .238\` | Broadcast: \`.239\`

Step 5 (Allocate WAN P2P Link — 2 hosts):
• Need \`4 ≤ 4 = 2²\` ⇒ \`/30\` (Mask \`.252\`, Block = 4)
• ==192.168.10.240/30== | Usable: \`.241 – .242\` | Broadcast: \`.243\`

Remaining Free Pool: \`192.168.10.244 – .255\` (12 IPs reserved for future P2P links)

Answer: Total used = \`128+64+32+16+4 = 244 IPs\` — ==Zero Overlap, Optimal VLSM!==`,
        shortcut: 'প্রতিটি নতুন সাবনেটের Network ID = আগের সাবনেটের **`Broadcast + 1`** — কেবল Largest-First ক্রম মেনে চললেই কখনো ওভারল্যাপ হবে না!'
      },
      {
        title: 'Example 3.2: Subnet Identification on Non-Byte Boundary (/22 & /26)',
        problem: 'For the host IP address `172.16.45.198/22`, find: (a) Subnet mask, (b) Block size (in 3rd octet), (c) Network ID, (d) First & Last usable host IP, (e) Broadcast IP, and (f) Total usable hosts.',
        steps: `Given Data:
• IP = \`172.16.45.198/22\` ⇒ \`22 = 8 + 8 + 6 + 0\` (interesting octet = **3rd octet!**)

Step 1 (Subnet Mask & Block Size):
• 3rd octet has 6 ones: \`11111100₂ = 252\` ⇒ Mask = ==255.255.252.0==
• Magic Number (Block Size) = \`256 − 252\` = ==4== (multiples of 4: 0, 4, ..., 40, 44, 48...)

Step 2 (Find Network & Broadcast ID):
• 3rd octet \`45\` falls between \`44\` and \`47\` (\`44 ≤ 45 < 48\`)
• Network ID = ==172.16.44.0==
• Broadcast ID = ==172.16.47.255==

Step 3 (Usable Range & Host Count):
• First usable = ==172.16.44.1== | Last usable = ==172.16.47.254==
• Host bits \`h = 32 − 22 = 10\` ⇒ Usable = \`2¹⁰ − 2 = 1024 − 2\` = ==1,022 hosts==

Answer: Net ==172.16.44.0==, Bcast ==172.16.47.255==, Range ==172.16.44.1–172.16.47.254==, ==1,022 usable==`,
        shortcut: 'ভুল করবেন না: `/22`-তে Broadcast হবে `172.16.47.255`, `44.255` নয়! এবং `172.16.44.255` ও `172.16.45.0` দুটোই বৈধ ইউজেবল হোস্ট IP!'
      },
      {
        title: 'Example 3.3: IPv4 Datagram Fragmentation (Total Length, MF & Offset)',
        problem: 'An IPv4 packet of **Total Length = `4,000 Bytes`** (standard `20 B` header + `3,980 B` data) must pass through an Ethernet link with **MTU = `1,500 Bytes`**. Calculate the number of fragments and list `Total Length`, `Data Length`, `MF flag`, and `Fragment Offset` for every fragment.',
        steps: `Given Data:
• Original Total = \`4,000 B\`, Header = \`20 B\`, Original Payload = \`3,980 B\`
• Link MTU = \`1,500 B\`

Step 1 (Max 8-Byte Aligned Payload per Fragment):
Data_max = floor([[1500 − 20|8]]) × 8 = floor(185) × 8 = ==1,480 Bytes==
Fragments needed = ⌈[[3980|1480]]⌉ = ⌈2.689⌉ = ==3 fragments==

Step 2 (Compute Each Fragment):
• **Fragment 1:** Bytes \`0..1479\`
  - Data = \`1,480 B\`, Total = \`1,500 B\`, MF = ==1==, Offset = [[0|8]] = ==0==
• **Fragment 2:** Bytes \`1480..2959\`
  - Data = \`1,480 B\`, Total = \`1,500 B\`, MF = ==1==, Offset = [[1480|8]] = ==185==
• **Fragment 3 (Last):** Bytes \`2960..3979\` (remaining \`3980 − 2960 = 1,020 B\`)
  - Data = \`1,020 B\`, Total = \`20 + 1,020 = 1,040 B\`, MF = ==0==, Offset = [[2960|8]] = ==370==

Check Total Payload: \`1480 + 1480 + 1020 = 3,980 B\` (EXACT!)

Answer: ==3 fragments== with offsets ==0, 185, 370== and MF ==1, 1, 0==`,
        shortcut: 'Offset কখনো `1480` লিখবে না — সর্বদা **`8` দিয়ে ভাগ করে** লিখো (`1480/8 = 185`)! এবং শেষের Fragment বাদে বাকি সবগুলোর পে-লোড `8` দিয়ে বিভাজ্য হতেই হবে।'
      },
      {
        title: 'Example 3.4: Supernetting (CIDR Route Aggregation)',
        problem: 'Aggregate the following four contiguous Class C networks into a single minimal CIDR supernet route: `192.168.16.0/24`, `192.168.17.0/24`, `192.168.18.0/24`, `192.168.19.0/24`. Also check whether `192.168.18.0/24` through `192.168.21.0/24` can be aggregated into a single `/22`.',
        steps: `Part (a) — Aggregate 192.168.16.0/24 to .19.0/24:
Write the 3rd octet in 8-bit binary:
• \`16 = 000100\`**00**
• \`17 = 000100\`**01**
• \`18 = 000100\`**10**
• \`19 = 000100\`**11**
Common prefix bits = \`8 + 8 + 6 = 22\` bits!
Divisibility check: \`16 mod 4 = 0\` (VALID!)
⇒ Supernet = ==192.168.16.0/22== (Mask \`255.255.252.0\`)

Part (b) — Check 192.168.18.0/24 to .21.0/24:
• \`18 = 00010010\`, \`21 = 00010101\` — differ in **3rd bit from right** (only 5 common bits ⇒ needs \`/21\`, covers 16..23, NOT exact!)
• Also \`18 mod 4 = 2 ≠ 0\` ⇒ ==Cannot form a single exact /22!==

Answer: (a) ==192.168.16.0/22==; (b) ==Invalid /22 (18 not divisible by 4)==`,
        shortcut: 'চারটি `/24`-কে `/22` করতে প্রথম শর্ত: ৩য় অকটেটটি **`4` দিয়ে বিভাজ্য** হতে হবে (`0, 4, 8, 12, 16, 20...`)!'
      },
      {
        title: 'Example 3.5: IPv6 Zero Compression & Expansion',
        problem: '(a) Compress the IPv6 address `2001:0db8:0000:0000:0000:ff00:0042:8329` completely according to RFC 5952. (b) Expand `fe80::1` and `2001:db8:0:1::1:1` back to their full 32-hex-digit canonical form.',
        steps: `Part (a) — Compress \`2001:0db8:0000:0000:0000:ff00:0042:8329\`:
• Step 1 (Strip leading zeros in every group):
  \`2001:db8:0:0:0:ff00:42:8329\`
• Step 2 (Collapse longest contiguous run of \`0\`s to \`::\`):
  ==2001:db8::ff00:42:8329==

Part (b) — Expand to 8 groups × 4 hex digits:
• \`fe80::1\` (2 groups shown ⇒ insert 6 groups of \`0000\`):
  ==fe80:0000:0000:0000:0000:0000:0000:0001==
• \`2001:db8:0:1::1:1\` (6 groups shown ⇒ insert 2 groups of \`0000\`):
  ==2001:0db8:0000:0001:0000:0000:0001:0001==

Answer: (a) ==2001:db8::ff00:42:8329==; (b) 8-group forms verified above.`,
        shortcut: 'কখনোই একটি IPv6 ঠিকানায় **দুইবার `::`** ব্যবহার করবে না (`2001::1::1` অবৈধ!) — এবং trailing zero কখনোই কাটা যায় না (`ff00` → `ff00`, `ff` নয়!)।'
      }
    ],
    setterTraps: [
      'Trap 1 (Subtracting 2 for Subnets vs Hosts): **Usable Hosts** = `2^h − 2`, কিন্তু **Subnets** = `2^s` (আধুনিক `ip subnet-zero` চালু থাকলে ২ বাদ দিতে হয় না!)।',
      'Trap 2 (172.32.0.0 Is PUBLIC, Not Private!): RFC 1918 Private Class B রেঞ্জ কেবল **`172.16.0.0 – 172.31.255.255` (`/12`)**! পরীক্ষায় প্রায়ই `172.32.x.x` বা `172.15.x.x` দিয়ে ফাঁদ পাতে।',
      'Trap 3 (Fragmentation Offset Unit = 8 Bytes): Offset কখনোই raw byte সংখ্যা নয় — সর্বদা `byte_index / 8`! এবং `floor((MTU−Hdr)/8)×8` ব্যবহার না করে `MTU−Hdr` নিলেই ভুল হতে পারে (যেমন MTU 1400 ⇒ `1376`, `1380` নয়!)।',
      'Trap 4 (IPv4 Checksum Only Covers Header): IPv4 Header Checksum কেবল 20–60 B হেডার পরীক্ষা করে ও প্রতি রাউটারে (TTL কমার কারণে) পুনরায় হিসাব হয়; আর IPv6-এ কোনো হেডার চেকসাম নেই!',
      'Trap 5 (Double :: in IPv6): একটি IPv6 ঠিকানায় `::` একাধিকবার ব্যবহার করলে অস্পষ্টতা তৈরি হয় (কতগুলো শূন্য কোথায়?) তাই এটি সম্পূর্ণ অবৈধ!',
      'Trap 6 (ARP Is Broadcast Req, Unicast Reply): ARP Request যায় `FF:FF:FF:FF:FF:FF` (Broadcast), কিন্তু ARP Reply আসে সরাসরি অনুরোধকারীকে **Unicast** হিসেবে!'
    ],
    uncommonFramework: `Uncommon Subnetting / IPv4 / IPv6 Attack Framework (BB AP / Combined Bank IT Written):
1. VLSM Rule: Always sort host requirements DESCENDING (largest first!). Use h = ceil(log₂(H+2)), prefix = 32−h, increment = 2^h. Verify next Net_ID = previous Bcast + 1.
2. Fragmentation Table: Draw 4 columns — Frag #, Data Len (multiple of 8 except last), Total Len (Hdr+Data), MF (1..1,0), Offset (cum_data_before / 8). Sum all Data Lens to cross-check Original Payload!
3. Supernetting Check: Convert varying octet to 8-bit binary, count matching leftmost bits, and verify starting value mod (block_size) = 0.
4. IPv6 Hygiene: Drop leading zeros only (never trailing!), collapse longest zero run once with ::, remember NO broadcast, NO router fragmentation, NO header checksum, and NDP replaces ARP.`,
    mcqs: [
      {
        q: 'Which of the following IPv4 addresses belongs to the RFC 1918 Private address space?',
        options: ['172.15.20.1', '172.24.10.5', '172.32.0.1', '192.169.1.1'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Class B RFC 1918 রেঞ্জ **`172.16.0.0 – 172.31.255.255` (`/12`)**; তাই ==172.24.10.5== একমাত্র প্রাইভেট ঠিকানা!'
      },
      {
        q: 'What is the purpose of an automatically assigned 169.254.x.x address on a Windows/Linux host?',
        options: ['Loopback self-test', 'Multicast routing', 'APIPA link-local fallback when DHCP fails', 'Public DNS resolution'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'DHCP সার্ভার থেকে IP না পেলে OS স্বয়ংক্রিয়ভাবে ==169.254.0.0/16 (APIPA)== বসিয়ে নেয়।'
      },
      {
        q: 'How many usable host addresses are available in a /27 IPv4 subnet?',
        options: ['14', '30', '32', '62'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`h = 32 − 27 = 5` ⇒ `2⁵ − 2 = 32 − 2` = ==30 usable hosts==।'
      },
      {
        q: 'Which subnet mask corresponds to CIDR notation /26?',
        options: ['255.255.255.128', '255.255.255.192', '255.255.255.224', '255.255.255.240'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'শেষ অকটেটে 2টি নেটওয়ার্ক বিট (`11000000₂ = 192`) ⇒ ==255.255.255.192==।'
      },
      {
        q: 'What is the Broadcast address of the subnet containing host 192.168.5.75/26?',
        options: ['192.168.5.63', '192.168.5.95', '192.168.5.127', '192.168.5.255'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`/26` ব্লক সাইজ = `64` (`0, 64, 128, 192`)। `75` পড়ে `64–127` ব্লকে ⇒ Broadcast = ==192.168.5.127==।'
      },
      {
        q: 'Which CIDR prefix is the most efficient standard choice for a point-to-point WAN link requiring exactly 2 usable router IPs (excluding RFC 3021 /31)?',
        options: ['/28', '/29', '/30', '/32'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==/30== (`255.255.255.252`) ঠিক `2² − 2 = 2`টি ব্যবহারযোগ্য হোস্ট IP দেয়।'
      },
      {
        q: 'Which single supernet CIDR route exactly aggregates 192.168.8.0/24, .9.0/24, .10.0/24, and .11.0/24?',
        options: ['192.168.8.0/21', '192.168.8.0/22', '192.168.8.0/23', '192.168.0.0/20'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '4টি `/24` ব্লক ⇒ `24 − log₂(4) = 22`; `8 mod 4 = 0` ⇒ ==192.168.8.0/22==।'
      },
      {
        q: 'An IPv4 header has IHL = 11 (in binary 1011). What is the total length of the IPv4 header in Bytes?',
        options: ['11 Bytes', '20 Bytes', '44 Bytes', '60 Bytes'],
        ans: 2,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'IHL ফিল্ড `4-Byte` ওয়ার্ড গণনা করে: `11 × 4` = ==44 Bytes== (রেঞ্জ 20–60 B)।'
      },
      {
        q: 'In an IPv4 packet fragmented at a router, which unit is used by the 13-bit Fragment Offset field?',
        options: ['1 bit', '1 Byte', '4 Bytes', '8 Bytes'],
        ans: 3,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'IPv4 Fragment Offset সর্বদা ==8-Byte== ইউনিটে পরিমাপ করা হয়।'
      },
      {
        q: 'A 3,000-Byte IPv4 datagram (20 B header + 2,980 B data) traverses a link with MTU = 1,000 B. What is the maximum payload size allowed in the FIRST fragment?',
        options: ['972 Bytes', '976 Bytes', '980 Bytes', '1,000 Bytes'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`floor((1000 − 20) / 8) × 8 = floor(122.5) × 8 = 122 × 8` = ==976 Bytes==!'
      },
      {
        q: 'Where are fragmented IPv4 packets normally reassembled?',
        options: [
          'At the very next router hop',
          'Only at the final destination host',
          'At the core switch using CAM table',
          'At the DHCP server'
        ],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'IPv4 ফ্র্যাগমেন্টগুলো পুনরায় জোড়া লাগানো হয় কেবল ==চূড়ান্ত Destination Host==-এ (কারণ অংশগুলো ভিন্ন পথেও পৌঁছাতে পারে)।'
      },
      {
        q: 'What is the transmission mode of an ARP Request and an ARP Reply on an Ethernet LAN?',
        options: [
          'Unicast Request, Broadcast Reply',
          'Broadcast Request, Unicast Reply',
          'Broadcast Request, Broadcast Reply',
          'Multicast Request, Anycast Reply'
        ],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'ARP Request = **Broadcast** (`FF:FF:FF:FF:FF:FF`), ARP Reply = ==Unicast==।'
      },
      {
        q: 'Which exact sequence of messages completes the DHCP IP address lease negotiation?',
        options: [
          'SYN → SYN-ACK → ACK → FIN',
          'Discover → Offer → Request → ACK',
          'Request → Discover → ACK → Offer',
          'Hello → LSDB → SPF → Update'
        ],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'DHCP-এর ৪ ধাপ = **DORA**: ==Discover → Offer → Request → ACK== (UDP 67/68)।'
      },
      {
        q: 'How does traceroute/tracert discover intermediate routers along a path to a destination?',
        options: [
          'Sending ARP requests to every router',
          'Incrementing IP TTL (1, 2, 3...) and collecting ICMP Time Exceeded replies',
          'Querying BGP routing tables directly',
          'Reading the Ethernet FCS field'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: '`traceroute` ক্রমান্বয়ে ==TTL = 1, 2, 3...== পাঠায়; TTL `0` হলে প্রতিটি রাউটার ICMP Time Exceeded (Type 11) ফেরত পাঠায়।'
      },
      {
        q: 'Which technology allows hundreds of private RFC 1918 hosts to share a SINGLE public IPv4 address simultaneously?',
        options: ['Static NAT', 'PAT (NAT Overload)', 'RARP', 'APIPA'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==PAT (Port Address Translation / NAT Overload)== অনন্য Source Port নম্বর দিয়ে বহু প্রাইভেট IP-কে ১টি পাবলিক IP-তে ম্যাপ করে।'
      },
      {
        q: 'What is the fixed base header size of an IPv6 packet?',
        options: ['20 Bytes', '32 Bytes', '40 Bytes', '60 Bytes'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'IPv6-এর স্থির বেস হেডার ==40 Bytes== (কোনো Header Checksum নেই এবং Options যায় Extension Header-এ)।'
      },
      {
        q: 'Which of the following is the VALID RFC 5952 compressed form of 2001:0db8:0000:0000:0001:0000:0000:0001?',
        options: [
          '2001:db8::1::1',
          '2001:db8::1:0:0:1',
          '2001:db8:0:0:1::1',
          '2001:db8::001:000:000:1'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'একটি ঠিকানায় `::` **মাত্র একবার** ব্যবহারযোগ্য; সমান দৈর্ঘ্যের রান হলে প্রথমটি (`0000:0000`) সংকুচিত হয় ⇒ ==2001:db8::1:0:0:1==।'
      },
      {
        q: 'Which IPv6 address type replaces traditional IPv4 Broadcast addresses?',
        options: ['Anycast', 'Multicast (ff00::/8)', 'Loopback (::1)', 'APIPA'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'IPv6-এ কোনো Broadcast নেই — এর কাজ করে ==Multicast (`ff00::/8`)==।'
      },
      {
        q: 'What prefix identifies an IPv6 Link-Local Unicast address required on every IPv6-enabled interface?',
        options: ['2000::/3', 'fc00::/7', 'fe80::/10', 'ff00::/8'],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'Link-Local Unicast প্রিফিক্স হলো ==fe80::/10== (আর Global Unicast `2000::/3`, Unique Local `fc00::/7`)।'
      },
      {
        q: 'Which IPv6 protocol replaces ARP for mapping IPv6 addresses to MAC addresses?',
        options: ['RARP', 'NDP (Neighbor Discovery Protocol via ICMPv6)', 'DHCPv6', 'BGP'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'IPv6-এ ARP-এর বদলে ==NDP (ICMPv6 NS/NA বার্তা)== ব্যবহৃত হয়।'
      }
    ],
    written: [
      {
        q: 'A bank is assigned the network 172.16.40.0/23. Using VLSM, allocate optimal subnets for: Core Servers (200 hosts), Retail Branch (110 hosts), ATM Network (50 hosts), IT Admin (20 hosts), and two point-to-point WAN links (2 hosts each). Present a full table showing Network ID, CIDR, Mask, Usable Range, Broadcast ID, and leftover IPs.',
        marks: 15,
        diagram: 'fig-net-ipv4-cidr',
        framework: '1. Total available IPs = 512 (40.0–41.255) | 2. Sort Largest-First (200→110→50→20→2→2) | 3. Compute exact Net/Range/Bcast without overlap.',
        modelAnswer: `Step 1 (মোট ঠিকানা):
\`172.16.40.0/23\` ⇒ \`h = 9\` ⇒ \`512\` IP (\`172.16.40.0 – 172.16.41.255\`)।

Step 2 (Largest-First VLSM বরাদ্দ):
• **Core Servers (200 hosts → /24, 256 IPs, 255.255.255.0):**
  Net: ==172.16.40.0/24== | Usable: \`40.1 – 40.254\` | Bcast: \`40.255\`
• **Retail Branch (110 hosts → /25, 128 IPs, 255.255.255.128):**
  Net: ==172.16.41.0/25== | Usable: \`41.1 – 41.126\` | Bcast: \`41.127\`
• **ATM Network (50 hosts → /26, 64 IPs, 255.255.255.192):**
  Net: ==172.16.41.128/26== | Usable: \`41.129 – 41.190\` | Bcast: \`41.191\`
• **IT Admin (20 hosts → /27, 32 IPs, 255.255.255.224):**
  Net: ==172.16.41.192/27== | Usable: \`41.193 – 41.222\` | Bcast: \`41.223\`
• **WAN Link 1 (2 hosts → /30, 4 IPs, 255.255.255.252):**
  Net: ==172.16.41.224/30== | Usable: \`41.225 – 41.226\` | Bcast: \`41.227\`
• **WAN Link 2 (2 hosts → /30, 4 IPs, 255.255.255.252):**
  Net: ==172.16.41.228/30== | Usable: \`41.229 – 41.230\` | Bcast: \`41.231\`

Step 3 (অবশিষ্ট মুক্ত পুল):
ব্যবহৃত = \`256+128+64+32+4+4 = 488 IPs\`; অবশিষ্ট = ==24 IPs (172.16.41.232 – 172.16.41.255)==।`
      },
      {
        q: 'An IPv4 datagram of Total Length 3,820 Bytes (standard 20 B header) passes over a link with MTU = 1,400 Bytes. Compute the exact fragmentation plan (Fragment #, Header Length, Payload Length, Total Length, MF flag, and 8-Byte Offset) for every fragment. Explain why Fragmentation Offset is measured in 8-byte units.',
        marks: 10,
        framework: '1. Find Data_max = floor((MTU−20)/8)×8 | 2. Show all fragments in order with MF & Offset | 3. Explain 13-bit offset field vs 16-bit total length.',
        modelAnswer: `Step 1 (সর্বোচ্চ পে-লোড):
• মূল পে-লোড = \`3,820 − 20 = 3,800 B\`
• \`Data_max = floor((1400 − 20) / 8) × 8 = floor(172.5) × 8 = 172 × 8\` = ==1,376 Bytes==

Step 2 (ফ্র্যাগমেন্ট তালিকা):
• **Frag 1:** Hdr \`20 B\`, Data \`1,376 B\`, Total \`1,396 B\`, MF = ==1==, Offset = \`0/8\` = ==0==
• **Frag 2:** Hdr \`20 B\`, Data \`1,376 B\`, Total \`1,396 B\`, MF = ==1==, Offset = \`1376/8\` = ==172==
• **Frag 3 (Last):** Hdr \`20 B\`, Data \`1,048 B\` (\`3800 − 2752\`), Total \`1,068 B\`, MF = ==0==, Offset = \`2752/8\` = ==344==

যাচাই: \`1376 + 1376 + 1048 = 3,800 B\` (সঠিক!)।

Step 3 (কেন 8-Byte ইউনিট?):
IPv4 হেডারে \`Total Length\` = **16 bits** (সর্বোচ্চ \`65,535 B\`), কিন্তু \`Fragment Offset\` মাত্র **13 bits** (\`2¹³ = 8,192\`)। তাই \`8,192 × 8 = 65,536 B\` কভার করতে Offset-কে 8-Byte ইউনিটে মাপা হয়!`
      },
      {
        q: 'Explain the DHCP DORA process (including ports and broadcast/unicast nature) and describe how PAT (NAT Overload) allows an entire bank office LAN to share a single public IPv4 address. Distinguish clearly between Static NAT, Dynamic NAT, and PAT.',
        marks: 10,
        framework: '1. Trace D-O-R-A with UDP 67/68 + Relay Agent | 2. Compare Static, Dynamic & PAT with translation table example.',
        modelAnswer: `Step 1 (DHCP DORA — UDP 67 সার্ভার / 68 ক্লায়েন্ট):
• **Discover:** ক্লায়েন্ট ব্রডকাস্ট করে (\`0.0.0.0 → 255.255.255.255\`) সার্ভার খোঁজে।
• **Offer:** সার্ভার একটি IP, মাস্ক, গেটওয়ে, DNS ও Lease Time প্রস্তাব করে।
• **Request:** ক্লায়েন্ট ব্রডকাস্ট করে নির্বাচিত সার্ভারের IP নিশ্চিত করে (অন্যদের অফার বাতিল হয়)।
• **ACK:** সার্ভার লিজ চূড়ান্ত করে। (ভিন্ন সাবনেটে **DHCP Relay Agent** ব্রডকাস্টকে ইউনিকাস্টে রিলে করে।)

Step 2 (NAT এর ৩টি ধরন):
• **Static NAT:** 1 প্রাইভেট ↔ 1 স্থায়ী পাবলিক IP (পাবলিক ওয়েব সার্ভারের জন্য)।
• **Dynamic NAT:** প্রাইভেট IP-কে পাবলিক পুল থেকে অস্থায়ী 1-to-1 ম্যাপিং।
• **PAT (NAT Overload):** বহু প্রাইভেট IP → **1 পাবলিক IP** + অনন্য **Source Port**! উদাহরণ: \`192.168.1.10:50001 → 203.112.1.5:40001\` এবং \`192.168.1.11:50001 → 203.112.1.5:40002\`।`
      },
      {
        q: 'Compare IPv4 and IPv6 across header size, checksum, fragmentation, address types, and LAN neighbor discovery. Compress 2001:0db8:0000:0000:00ab:0000:0000:0001 and briefly describe Dual-Stack, Tunneling, and NAT64 transition mechanisms.',
        marks: 10,
        framework: '1. Contrast 5 architectural differences | 2. Compress IPv6 correctly per RFC 5952 | 3. Define Dual-Stack, Tunneling & NAT64.',
        modelAnswer: `Step 1 (মূল পার্থক্য):
• **হেডার:** IPv4 \`20–60 B\` (variable) বনাম IPv6 ==40 B (fixed)==।
• **চেকসাম:** IPv4 প্রতি রাউটারে পুনর্গণনা করে; IPv6-এ কোনো হেডার চেকসাম **নেই**।
• **ফ্র্যাগমেন্টেশন:** IPv4 রাউটার+সোর্স করে; IPv6 **কেবল সোর্স** (Path MTU Discovery)।
• **অ্যাড্রেস টাইপ:** IPv4 (Unicast, Broadcast, Multicast); IPv6 (Unicast, **Multicast**, **Anycast** — Broadcast নেই!)।
• **LAN রেজোলিউশন:** IPv4 **ARP** বনাম IPv6 **NDP (ICMPv6)** + **SLAAC**।

Step 2 (Zero Compression):
\`2001:0db8:0000:0000:00ab:0000:0000:0001\` → leading zero বাদ: \`2001:db8:0:0:ab:0:0:1\` → প্রথম দীর্ঘতম শূন্য রান \`::\` দিয়ে: ==2001:db8::ab:0:0:1==।

Step 3 (Transition Mechanisms):
• **Dual-Stack:** একই হোস্ট/রাউটারে IPv4 ও IPv6 একসাথে চলে।
• **Tunneling:** IPv4 নেটওয়ার্কের ভেতরে IPv6 প্যাকেট এনক্যাপসুলেট করে পাঠানো (যেমন 6in4)।
• **Translation (NAT64/DNS64):** শুধু-IPv6 ক্লায়েন্টকে শুধু-IPv4 সার্ভারের সাথে যোগাযোগ করিয়ে দেয়।`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: Routing Algorithms — RIP, OSPF, BGP, MPLS & SDN
  // =========================================================================
  {
    id: 'it-net-ch4-routing-rip-ospf-bgp',
    title: 'Chapter 4: Forwarding vs Routing, RIP (Bellman-Ford), OSPF (Dijkstra), BGP, MPLS & SDN',
    textbook: 'Kurose & Ross • Tanenbaum • Cisco CCNA • BB AP, Combined Bank IT, BTCL, BCC & BUET CSE Govt IT',
    basicsBn: 'রাউটার কীভাবে একটি প্যাকেটকে পৃথিবীর অপর প্রান্তে পৌঁছে দেয় তা নির্ধারিত হয় **Forwarding (Data Plane)** এবং **Routing (Control Plane)**-এর সমন্বয়ে। এই অধ্যায়ে পরীক্ষাভিত্তিক তিনটি প্রধান রাউটিং প্রোটোকল — **RIP** (Distance-Vector, Bellman-Ford, Count-to-Infinity, Split Horizon/Poison Reverse), **OSPF** (Link-State, Dijkstra SPF অ্যালগরিদম, Cost `= RefBW/LinkBW`, Areas ও DR/BDR), এবং **BGP-4** (Path-Vector, ইন্টারনেটের মেরুদণ্ড, eBGP/iBGP, `AS_PATH`, Local_Pref/MED) — এর সাথে Administrative Distance, Longest Prefix Match, **MPLS** এবং আধুনিক **SDN (OpenFlow)** বিস্তারিতভাবে সাজানো হয়েছে।',
    sections: [
      {
        heading: 'Forwarding vs Routing, Longest Prefix Match & Administrative Distance',
        body: 'রাউটারের দুটি মূল কাজ প্রায়ই পরীক্ষায় গুলিয়ে ফেলা হয়: একটি স্থানীয় দ্রুত হ্যান্ডঅফ (**Forwarding**) এবং অন্যটি বৈশ্বিক মানচিত্র তৈরি (**Routing**)।',
        bullets: [
          'Forwarding (Data Plane — হার্ডওয়্যার/ন্যানোসেকেন্ড): ইনকামিং ইন্টারফেসে আসা প্যাকেটকে রাউটিং টেবিল (FIB) দেখে সঠিক আউটগোয়িং ইন্টারফেসে পাঠানো।',
          'Routing (Control Plane — সফটওয়্যার/মিলিসেকেন্ড-সেকেন্ড): উৎস থেকে গন্তব্য পর্যন্ত সর্বোত্তম পথ নির্ণয় করে রাউটিং টেবিল তৈরি ও আপডেট করা (OSPF, BGP, RIP)।',
          'Static Routing vs Dynamic Routing: Static রাউট অ্যাডমিন ম্যানুয়ালি দেন (**AD = 1**; CPU/ব্যান্ডউইথ শূন্য, কিন্তু লিংক কাটলে অটো-ফেইলওভার নেই)। Dynamic রাউটিং প্রোটোকল স্বয়ংক্রিয়ভাবে পথ শিখে নেয় ও টপোলজি বদলে খাপ খাইয়ে নেয়।',
          'Longest Prefix Match (LPM): কোনো গন্তব্য IP একাধিক টেবিল এন্ট্রির সাথে মিললে যেটির **`/n` প্রিফিক্স সবচেয়ে দীর্ঘ (সর্বাধিক নির্দিষ্ট)** সেটিই সর্বদা জিতে যায় — **Administrative Distance বা Metric দেখার আগেই!**',
          'Administrative Distance (AD — Trustworthiness): **একই প্রিফিক্সের** জন্য একাধিক প্রোটোকল রাউট দিলে **সর্বনিম্ন AD** জিতে! Connected = **`0`**, Static = **`1`**, eBGP = **`20`**, EIGRP = **`90`**, OSPF = **`110`**, IS-IS = **`115`**, RIP = **`120`**, iBGP = **`200`**।',
          'IGP vs EGP (Autonomous System): একটি **AS** হলো একই প্রশাসনের অধীন নেটওয়ার্কসমষ্টি। AS-এর ভেতরে চলে **IGP** (RIP, OSPF, EIGRP, IS-IS); দুটি ভিন্ন AS-এর মধ্যে চলে **EGP** — আধুনিক ইন্টারনেটে একমাত্র **BGP-4**!'
        ]
      },
      {
        heading: 'Distance-Vector Routing: RIP (Bellman-Ford), Count-to-Infinity & Loop Prevention',
        body: 'Distance-Vector প্রোটোকল প্রতিটি রাউটারকে পুরো টপোলজি জানায় না — কেবল **"প্রতিবেশীর দূরত্ব ও কোন দিকে"** ("Routing by Rumor") জানায়।',
        diagram: 'fig-net-routing-ospf',
        bullets: [
          'Bellman-Ford Equation: `D_x(y) = min_v { c(x, v) + D_v(y) }` — প্রতিবেশী `v` পর্যন্ত লিংক কস্ট যোগ `v`-এর ঘোষিত গন্তব্য দূরত্বের মধ্যে ন্যূনতমটি! প্রতি রাউটার কেবল সরাসরি প্রতিবেশীর সাথে পুরো টেবিল বিনিময় করে।',
          'RIP Specifications (v1 vs v2): মেট্রিক = **Hop Count** (সর্বোচ্চ বৈধ হপ = **`15`**, **`16 = Infinity / Unreachable`**!)। প্রতি **`30 seconds`** পর আপডেট; **UDP Port `520`**, **AD = `120`**। RIPv1 = Classful (broadcast), RIPv2 = Classless (VLSM, multicast `224.0.0.9`, auth)।',
          'Count-to-Infinity Problem (Bad News Travels Slowly!): লিংক ডাউন হলে দুই প্রতিবেশী রাউটার পরস্পরের পুরনো ভেক্টর দেখে ভুলভাবে দূরত্ব 2→3→4...→16 পর্যন্ত বাড়াতে থাকে (ধীর কনভারজেন্স ও লুপ!)।',
          'Split Horizon: যে ইন্টারফেস দিয়ে কোনো রাউট শেখা হয়েছে, সেই একই ইন্টারফেসে ওই রাউট **কখনোই ফেরত পাঠাবে না**! (২-নোড লুপ ঠেকায়, তবে ৩+ নোডের লুপ ঠেকাতে সবসময় যথেষ্ট নয়।)',
          'Poison Reverse & Route Poisoning: লিংক ডাউন হলে সাথে সাথেই মেট্রিক **`16` (infinity)** ঘোষণা করা হলো **Route Poisoning**; আর যে ইন্টারফেস দিয়ে রাউট শেখা হয়েছে সেখানেই তা মেট্রিক `16` সহ ফেরত পাঠানো হলো **Poison Reverse**।',
          'Hold-Down Timers & Triggered Updates: টপোলজি বদলালে ৩০ সেকেন্ড অপেক্ষা না করে সাথে সাথে আপডেট (**Triggered Update**) এবং নতুন অস্থির রাউট সাময়িক আটকে রাখা (**Hold-Down Timer**, ডিফল্ট 180 s)।'
        ]
      },
      {
        heading: 'Link-State Routing: OSPF (Dijkstra SPF), Cost Formula, Areas & DR/BDR',
        body: 'বড় এন্টারপ্রাইজ ও ব্যাংক ক্যাম্পাস নেটওয়ার্কে RIP-এর সীমাবদ্ধতা দূর করতে **OSPF (Open Shortest Path First)** ব্যবহৃত হয়। প্রতিটি রাউটার পুরো এরিয়ার সম্পূর্ণ মানচিত্র (**LSDB**) রাখে!',
        bullets: [
          'OSPF Core Specs: সরাসরি IP-র ওপর চলে (**IP Protocol `89`**, TCP/UDP নেই!), **AD = `110`**, মাল্টিকাস্ট **`224.0.0.5`** (All OSPF Routers) ও **`224.0.0.6`** (All DR/BDR)। Fast Convergence ও সম্পূর্ণ লুপ-মুক্ত!',
          'OSPF Cost (Metric): **`Cost = Reference Bandwidth / Interface Bandwidth`** (ডিফল্ট `RefBW = 100 Mbps = 10⁸ bps`)। 10 Mbps = `10`, 100 Mbps = `1`, **1 Gbps = `1`** (সতর্কতা: 100M ও 1G সমান কস্টে পড়ে যায় — সমাধান: `auto-cost reference-bandwidth` বাড়ানো!)।',
          'LSDB Flooding & Dijkstra SPF (`O((V+E) log V)`): প্রতিটি রাউটার **LSA (Link-State Advertisement)** ফ্লাড করে সবার কাছে অভিন্ন **LSDB (Link-State Database)** তৈরি করে; তারপর নিজেকে রুট ধরে **Dijkstra Shortest Path First** অ্যালগরিদম চালিয়ে SPF Tree বানায়।',
          'Hierarchical OSPF Areas (Scalability): বড় নেটওয়ার্ককে একাধিক **Area**-তে ভাগ করে SPF গণনা সীমিত রাখা হয়। **`Area 0` (Backbone Area)** বাধ্যতামূলক, এবং অন্য সব এরিয়াকে **ABR (Area Border Router)**-এর মাধ্যমে `Area 0`-তে যুক্ত হতে হবে! (অন্য প্রোটোকল ইনজেক্ট করে **ASBR**)।',
          'DR & BDR Election (Broadcast Multi-Access LAN): `n` রাউটারের পূর্ণ মেশ অ্যাডজ্যাসেন্সি (`n(n−1)/2`) কমাতে ১টি **DR (Designated Router)** ও ১টি **BDR (Backup DR)** নির্বাচিত হয়। নির্বাচন ক্রম: সর্বোচ্চ **Priority (`0–255`, ডিফল্ট `1`; `0` মানে অযোগ্য)** → সর্বোচ্চ **Router ID** (manual → highest loopback → highest active IP)।',
          'OSPF 5 Packet Types: **Hello** (প্রতিবেশী খোঁজা/keepalive), **DBD** (LSDB সারাংশ), **LSR** (নির্দিষ্ট LSA চাওয়া), **LSU** (পূর্ণ LSA পাঠানো), **LSAck** (প্রাপ্তিস্বীকার)।'
        ]
      },
      {
        heading: 'Path-Vector Routing: BGP-4 (Internet Backbone, eBGP vs iBGP & Path Attributes)',
        body: 'পৃথিবীর সব ISP, ক্লাউড প্রোভাইডার ও বৃহৎ ব্যাংক AS-কে পরস্পরের সাথে যুক্ত করে **BGP-4 (Border Gateway Protocol)** — এটি দূরত্বের চেয়ে **নীতিমালা (Policy)**-কে অগ্রাধিকার দেয়!',
        bullets: [
          'BGP Core Specs: নির্ভরযোগ্য **`TCP Port 179`**-এর ওপর চলে! ধীর কিন্তু অত্যন্ত স্থিতিশীল ও স্কেলেবল। **Path-Vector** প্রোটোকল — প্রতিটি রাউট আপডেটের সাথে পুরো **`AS_PATH`** তালিকা বহন করে।',
          'Loop Prevention via `AS_PATH`: কোনো রাউটার যদি আপডেটের `AS_PATH`-এ **নিজের AS নম্বরটিই** দেখতে পায়, তবে লুপ ঠেকাতে সাথে সাথে সেই রাউট **প্রত্যাখ্যান (drop)** করে!',
          'eBGP vs iBGP: **eBGP** (ভিন্ন AS-এর মধ্যে, **AD = `20`**, ডিফল্ট TTL = `1`), **iBGP** (একই AS-এর ভেতরে, **AD = `200`**, ফুল-মেশ বা **Route Reflector** প্রয়োজন কারণ iBGP-তে শেখা রাউট অন্য iBGP পিয়ারকে পুনঃপ্রচার করে না!)।',
          'Key BGP Attributes: **Weight** (Cisco-only, লোকাল, সর্বোচ্চ জিতে), **`LOCAL_PREF`** (AS-এর ভেতরে কোন পথে বাইরে বেরোবে — **সর্বোচ্চ জিতে**, ডিফল্ট `100`), **`AS_PATH`** (**ক্ষুদ্রতম** জিতে), **Origin** (`IGP < EGP < Incomplete`), **`MED`** (প্রতিবেশী AS-কে বলে কোন পথে ঢুকবে — **ক্ষুদ্রতম জিতে**)।',
          'Hot-Potato Routing: যখন একটি AS-এর একাধিক এক্সিট পয়েন্ট থাকে, তখন সে নিজের ভেতরের **সর্বনিম্ন IGP কস্টের** এক্সিট দিয়ে প্যাকেট দ্রুত বাইরে পাঠিয়ে দেয় (অর্থাৎ অন্য AS-কে তাড়াতাড়ি ছেড়ে দেয়!)।',
          'BGP Route Selection Order: (1) Highest Weight → (2) Highest `LOCAL_PREF` → (3) Locally originated → (4) Shortest **`AS_PATH`** → (5) Lowest Origin → (6) Lowest `MED` → (7) eBGP over iBGP → (8) Lowest IGP cost to next-hop।'
        ]
      },
      {
        heading: 'MPLS (Multi-Protocol Label Switching) & Traffic Engineering',
        body: 'টেলিকম ও ব্যাংকিং WAN-এ দীর্ঘ IP Longest-Prefix lookup এড়িয়ে দ্রুত ও ট্রাফিক-ইঞ্জিনিয়ার্ড ফরওয়ার্ডিং দিতে **MPLS** ব্যাপকভাবে ব্যবহৃত হয়।',
        bullets: [
          'Layer 2.5 ("Shim") Header: Ethernet (L2) ও IP (L3) হেডারের **মাঝে `4-Byte (32-bit)` MPLS লেবেল** বসে! ফিল্ডগুলো: **`20-bit Label`**, `3-bit TC/EXP` (QoS), `1-bit S` (Bottom of Stack), `8-bit TTL`।',
          'LER vs LSR (Label Swapping): নেটওয়ার্কের প্রান্তের **LER (Ingress)** IP হেডার দেখে লেবেল বসায় (**PUSH**); ভেতরের কোর **LSR** শুধু লেবেল বদলায় (**SWAP** — IP টেবিল দেখার দরকারই হয় না!); শেষ **LER (Egress)** লেবেল খুলে নেয় (**POP** / PHP)।',
          'LSP (Label Switched Path) & FEC: একই **FEC (Forwarding Equivalence Class)**-এর প্যাকেটগুলো পূর্বনির্ধারিত **LSP** দিয়ে চলে — ফলে VPN, QoS ও Fast Reroute (50 ms-এর নিচে) সহজ হয়।',
          'MPLS L3VPN (Bank Branch Backbone): একই টেলিকম কোরে একাধিক ব্যাংকের ট্রাফিককে **VRF + Route Distinguisher + দুইটি MPLS লেবেল** (Transport + VPN label) দিয়ে সম্পূর্ণ বিচ্ছিন্ন রাখা হয়!',
          'PHP (Penultimate Hop Popping) & LDP: ইগ্রেস LER-এর ঠিক আগের রাউটারই ট্রান্সপোর্ট লেবেল **POP** করে দিলে শেষ রাউটারের ডাবল লুকআপ বাঁচে (**PHP**)। লেবেল বিতরণে **LDP (Label Distribution Protocol)** ও ট্রাফিক ইঞ্জিনিয়ারিংয়ে **RSVP-TE** ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Software-Defined Networking (SDN): Control vs Data Plane & OpenFlow',
        body: 'প্রথাগত রাউটারে Control ও Data Plane একই বাক্সের ভেতর আবদ্ধ থাকায় গ্লোবাল নেটওয়ার্ক ব্যবস্থাপনা জটিল। **SDN** এই দুটিকে আলাদা করে পুরো নেটওয়ার্ককে প্রোগ্রামেবল বানায়।',
        bullets: [
          'Control Plane vs Data Plane Separation: **Data Plane** (সিম্পল সুইচ/হার্ডওয়্যার) শুধু ফরওয়ার্ডিং টেবিল দেখে প্যাকেট পাঠায়; **Control Plane** (কেন্দ্রীয় **SDN Controller**) পুরো নেটওয়ার্কের গ্লোবাল ভিউ নিয়ে লজিক চালায়।',
          'Match-Plus-Action Flow Tables: প্রথাগত Destination-IP লুকআপের বদলে SDN সুইচ **L2/L3/L4 যেকোনো ফিল্ড** (MAC, VLAN, IP, TCP Port) ম্যাচ করে `Forward`, `Drop`, `Modify`, বা `Send-to-Controller` অ্যাকশন চালায়!',
          'Southbound API (`OpenFlow`): কন্ট্রোলার এবং ডেটা-প্লেন সুইচের মধ্যবর্তী প্রমিত যোগাযোগ প্রোটোকল (**OpenFlow**, NETCONF/gNMI)।',
          'Northbound API (REST APIs): নেটওয়ার্ক অ্যাপ্লিকেশন (ফায়ারওয়াল, লোড ব্যালেন্সার, মনিটরিং) কন্ট্রোলারের সাথে REST/JSON API দিয়ে যুক্ত হয়।',
          'Benefits vs Challenges: কেন্দ্রীয় প্রোগ্রামেবিলিটি, ট্রাফিক ইঞ্জিনিয়ারিং ও ভেন্ডর লক-ইন মুক্তি দেয়; তবে কন্ট্রোলারের **High Availability / Fault Tolerance** (ক্লাস্টারিং) এবং **Security** (Single Target) অত্যন্ত গুরুত্বপূর্ণ!'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 4.1: Complete Routing Protocols Comparison (RIP vs OSPF vs BGP vs EIGRP)',
        headers: ['Feature', 'RIP (v1/v2)', 'OSPF (v2/v3)', 'EIGRP (Cisco)', 'BGP-4'],
        rows: [
          ['Scope', 'IGP (Small AS)', 'IGP (Large AS)', 'IGP (Enterprise)', 'EGP (Inter-AS Internet)'],
          ['Algorithm Type', 'Distance-Vector', 'Link-State', 'Hybrid / Adv. DV', 'Path-Vector'],
          ['Core Algorithm', 'Bellman-Ford', 'Dijkstra SPF', 'DUAL', 'Policy Best-Path'],
          ['Metric', 'Hop Count (max 15)', 'Cost (RefBW/BW)', 'BW+Delay (comp.)', 'Path Attributes'],
          ['Transport / Proto', 'UDP Port 520', 'IP Protocol 89', 'IP Protocol 88', 'TCP Port 179'],
          ['Admin Distance', '120', '110', '90 (Ext: 170)', 'eBGP: 20 | iBGP: 200'],
          ['Multicast / Unicast', '224.0.0.9 (v2)', '224.0.0.5 / .6', '224.0.0.10', 'Unicast TCP peer'],
          ['Convergence Speed', 'Slow (30s / loop)', 'Fast (triggered LSA)', 'Very Fast', 'Slow (policy stable)'],
          ['Loop Prevention', 'Split Horizon / PR', 'Complete LSDB + SPF', 'Feasible Successor', 'AS_PATH check']
        ]
      },
      {
        title: 'Table 4.2: Administrative Distance (AD) Defaults & Route Selection Precedence',
        headers: ['Route Source', 'Default AD', 'Trust Priority', 'Scope / Notes', 'Typical Use'],
        rows: [
          ['Connected Interface', '0', 'Highest (1st)', 'Directly attached subnet', 'Active router interface'],
          ['Static Route', '1', '2nd', 'Manually configured', 'Default route / stub LAN'],
          ['eBGP', '20', '3rd', 'External AS peers', 'ISP peering / edge'],
          ['EIGRP (Internal)', '90', '4th', 'DUAL feasibility', 'Cisco enterprise core'],
          ['OSPF', '110', '5th', 'Dijkstra SPF cost', 'Multi-vendor bank LAN'],
          ['IS-IS', '115', '6th', 'CLNS / carrier IGP', 'Telco / ISP backbone'],
          ['RIP (v1/v2)', '120', '7th', 'Hop count max 15', 'Legacy / small lab'],
          ['iBGP', '200', '8th', 'Internal AS peers', 'Transit inside ISP AS'],
          ['Unknown / Unusable', '255', 'Never installed', 'Untrusted / invalid', 'Route ignored']
        ]
      },
      {
        title: 'Table 4.3: BGP Attributes, MPLS Operations & SDN Interfaces Summary',
        headers: ['Component / Attribute', 'Layer / Plane', 'Tie-Break Rule', 'Scope / Format', 'Key Exam Fact'],
        rows: [
          ['BGP Weight', 'Control Plane', 'Highest wins', 'Local router only', 'Cisco proprietary (default 0)'],
          ['BGP LOCAL_PREF', 'Control Plane', 'Highest wins', 'Entire local AS', 'Controls outbound exit (def 100)'],
          ['BGP AS_PATH', 'Control Plane', 'Shortest wins', 'Global inter-AS', 'Prevents loops (drop own AS)'],
          ['BGP Origin', 'Control Plane', 'IGP < EGP < Incomp', 'Global', 'Prefers natively advertised'],
          ['BGP MED', 'Control Plane', 'Lowest wins', 'Neighbor AS hint', 'Controls inbound traffic'],
          ['MPLS Label', 'Layer 2.5 (Shim)', 'Exact label match', '32-bit (20b label)', 'PUSH (LER) / SWAP (LSR) / POP'],
          ['SDN Southbound', 'Control ↔ Data', 'Match-Plus-Action', 'OpenFlow / gNMI', 'Programs switch flow tables'],
          ['SDN Northbound', 'App ↔ Control', 'REST / JSON APIs', 'Controller apps', 'Security, LB, Telemetry']
        ]
      }
    ],
    formulas: [
      {
        name: 'Bellman-Ford Distance-Vector Equation',
        eq: 'D_x(y) = min_v { c(x, v) + D_v(y) }',
        note: 'Router x updates its distance to y by taking the minimum over all directly attached neighbors v.'
      },
      {
        name: 'RIP Maximum Hop & Infinity',
        eq: 'Valid_Hops ≤ 15   |   Infinity (Unreachable) = 16',
        note: 'Any path requiring 16 or more hops is treated as unreachable in RIP.'
      },
      {
        name: 'OSPF Interface Cost Formula',
        eq: 'Cost = [[Reference_BW|Interface_BW]]   (default RefBW = 100 Mbps)',
        note: 'Minimum cost is always 1 (integer ≥ 1); raise RefBW (e.g., 10000 Mbps) to distinguish 1G vs 10G links.'
      },
      {
        name: 'OSPF Full-Mesh Adjacencies (Without DR/BDR)',
        eq: 'Adjacencies = [[n(n − 1)|2]]',
        note: 'With DR + BDR on a broadcast LAN, each DROTHER only peers with DR and BDR (2n − 3 adjacencies).'
      },
      {
        name: 'Dijkstra SPF Time Complexity',
        eq: 'T_Dijkstra = O((V + E) log V)   (with binary min-heap)',
        note: 'Naive array implementation runs in O(V²); computes loop-free shortest path tree from root node.'
      },
      {
        name: 'Count-to-Infinity Loop Steps (Simple 2-Node)',
        eq: 'Updates ≈ 16 − D_initial',
        note: 'Without Split Horizon / Poison Reverse, metric increments by +1 each round until hitting 16.'
      },
      {
        name: 'Longest Prefix Match Rule',
        eq: 'Winner = argmax { n_i : prefix_i matches Dst_IP }',
        note: 'LPM always executes FIRST — even before comparing Administrative Distance or metric!'
      },
      {
        name: 'Administrative Distance Precedence',
        eq: 'Winner = argmin { AD_i }   (for identical prefix length)',
        note: 'Connected (0) < Static (1) < eBGP (20) < EIGRP (90) < OSPF (110) < RIP (120) < iBGP (200).'
      },
      {
        name: 'MPLS 32-Bit Shim Header Layout',
        eq: '32 bits = Label(20) + TC/EXP(3) + S(1) + TTL(8)',
        note: 'Placed between L2 Ethernet header and L3 IP header ("Layer 2.5"); supports 2²⁰ ≈ 1M labels.'
      },
      {
        name: 'Minimum Routing Table Lookup Time (LPM vs MPLS)',
        eq: 'LPM: Prefix Trie O(W)   |   MPLS: Direct Index O(1)',
        note: 'W = address length (32 bits IPv4, 128 bits IPv6); MPLS avoids longest-prefix matching in core LSRs.'
      }
    ],
    workedExamples: [
      {
        title: 'Example 4.1: Dijkstra’s SPF Algorithm Step-by-Step (5-Node OSPF Graph)',
        problem: 'Given undirected weighted links: `A–B(2)`, `A–C(5)`, `B–C(1)`, `B–D(4)`, `C–D(1)`, `C–E(7)`, `D–E(2)`. Run Dijkstra’s SPF algorithm starting from source router **A** to compute the final shortest distance, path, and next-hop from **A** to every other router.',
        diagram: 'fig-net-routing-ospf',
        steps: `Given Data:
Nodes = \`{A, B, C, D, E}\`, Source = \`A\`.
Initialize: \`D(A)=0, D(B)=∞, D(C)=∞, D(D)=∞, D(E)=∞\`.

Step 1 (Pick A, dist = 0; relax B, C):
• \`D(B) = min(∞, 0+2) = 2\` (via A)
• \`D(C) = min(∞, 0+5) = 5\` (via A)
Visited = \`{A}\`

Step 2 (Pick B, dist = 2; relax C, D):
• \`D(C) = min(5, 2+1) = 3\` (via B — improved!)
• \`D(D) = min(∞, 2+4) = 6\` (via B)
Visited = \`{A, B}\`

Step 3 (Pick C, dist = 3; relax D, E):
• \`D(D) = min(6, 3+1) = 4\` (via C — improved!)
• \`D(E) = min(∞, 3+7) = 10\` (via C)
Visited = \`{A, B, C}\`

Step 4 (Pick D, dist = 4; relax E):
• \`D(E) = min(10, 4+2) = 6\` (via D — improved!)
Visited = \`{A, B, C, D, E}\`

Final Routing Table at A:
• To **B**: Cost ==2== | Path \`A→B\` | Next-Hop \`B\`
• To **C**: Cost ==3== | Path \`A→B→C\` | Next-Hop \`B\`
• To **D**: Cost ==4== | Path \`A→B→C→D\` | Next-Hop \`B\`
• To **E**: Cost ==6== | Path \`A→B→C→D→E\` | Next-Hop \`B\`

Answer: Distances = ==B:2, C:3, D:4, E:6== (all next-hop via ==B==)`,
        shortcut: 'প্রতিটি ধাপে **সর্বনিম্ন unvisited** নোডটিকে পাকা (finalize) করো এবং কেবল তার সরাসরি প্রতিবেশীদের দূরত্ব আপডেট (relax) করো!'
      },
      {
        title: 'Example 4.2: Longest Prefix Match (LPM) vs Administrative Distance (AD)',
        problem: 'A router holds these routes in its routing table:\n- R1: `0.0.0.0/0` (Static, AD=1) → Next-Hop `10.0.0.1`\n- R2: `192.168.0.0/16` (OSPF, AD=110) → Next-Hop `10.0.0.2`\n- R3: `192.168.10.0/24` (RIP, AD=120) → Next-Hop `10.0.0.3`\n- R4: `192.168.10.128/25` (eBGP, AD=20) → Next-Hop `10.0.0.4`\n- R5: `192.168.10.128/25` (OSPF, AD=110) → Next-Hop `10.0.0.5`\nWhich route is chosen for destination IP **`192.168.10.130`** and for **`192.168.10.50`**?',
        steps: `Case (a) — Destination \`192.168.10.130\`:
• Matches R1 (\`/0\`), R2 (\`/16\`), R3 (\`/24\`), R4 (\`/25\`, range \`.128–.255\`), and R5 (\`/25\`).
• **Step 1 (LPM First!):** Longest matching prefix is ==/25== (beats Static \`/0\`, OSPF \`/16\`, RIP \`/24\`!).
• **Step 2 (AD Tie-Break for identical /25):** R4 (**eBGP AD=20**) vs R5 (**OSPF AD=110**). Lower AD wins!
⇒ Selected Route: ==R4 (Next-Hop 10.0.0.4, eBGP AD=20)==

Case (b) — Destination \`192.168.10.50\`:
• Matches R1 (\`/0\`), R2 (\`/16\`), and R3 (\`/24\`). Does NOT match \`/25\` (\`.128–.255\`).
• Longest matching prefix is ==/24== (R3, RIP AD=120 beats Static AD=1 \`/0\`!).
⇒ Selected Route: ==R3 (Next-Hop 10.0.0.3, RIP)==

Answer: \`.130\` → ==10.0.0.4 (R4)==; \`.50\` → ==10.0.0.3 (R3)==`,
        shortcut: 'গোল্ডেন ক্রম: **১. Longest Prefix Match** → **২. Lowest AD** → **৩. Lowest Metric**! `/24` RIP সর্বদা `/16` OSPF বা `/0` Static-কে পরাজিত করবে!'
      },
      {
        title: 'Example 4.3: OSPF Interface Cost Calculation & Gigabit Trap',
        problem: 'Calculate the default OSPF cost (default `RefBW = 100 Mbps`) for: (a) T1 serial link (`1.544 Mbps`), (b) 10 Mbps Ethernet, (c) 100 Mbps FastEthernet, (d) 1 Gbps GigabitEthernet, and (e) 10 Gbps link. Show how changing `RefBW` to `10,000 Mbps` fixes the tie.',
        steps: `Given Data:
Formula: \`Cost = floor(RefBW / LinkBW)\` (minimum integer value = **1**).

Step 1 (Default RefBW = 100 Mbps):
• T1 (\`1.544 Mbps\`): \`100 / 1.544 = 64.76\` → ==64==
• 10 Mbps Ethernet: \`100 / 10\` = ==10==
• 100 Mbps FastEth: \`100 / 100\` = ==1==
• 1 Gbps GigEth: \`100 / 1000 = 0.1\` → rounded up to ==1== (TIE!)
• 10 Gbps: \`100 / 10000 = 0.01\` → rounded up to ==1== (TIE!)

Step 2 (Updated RefBW = 10,000 Mbps — 10 Gbps):
• 100 Mbps FastEth: \`10000 / 100\` = ==100==
• 1 Gbps GigEth: \`10000 / 1000\` = ==10==
• 10 Gbps: \`10000 / 10000\` = ==1== (Proper distinction restored!)

Answer: Default costs = ==64, 10, 1, 1, 1==; with \`RefBW = 10G\` ⇒ ==100 (100M), 10 (1G), 1 (10G)==`,
        shortcut: 'পরীক্ষার প্রিয় ফাঁদ: ডিফল্ট OSPF কস্টে **100 Mbps, 1 Gbps এবং 10 Gbps সবগুলোরই কস্ট = `1`**!'
      },
      {
        title: 'Example 4.4: RIP Count-to-Infinity Trace (A — B — C)',
        problem: 'Three routers are connected linearly: `A —(1)— B —(1)— C`. Initially `B` knows `C` at distance `1`, and `A` knows `C` via `B` at distance `2`. Suddenly the link `B–C` breaks. Without Split Horizon or Poison Reverse, trace the first 4 update rounds showing how Count-to-Infinity progresses until `C` is declared unreachable.',
        steps: `Initial State (Before Link Failure):
• \`B → C\`: Cost \`1\` (direct)
• \`A → C\`: Cost \`2\` (via B)

Step 1 (Link B–C Breaks):
• \`B\` sets \`D_B(C) = ∞\`, but receives old periodic update from \`A\` saying **\`D_A(C) = 2\`**.
• \`B\` falsely thinks \`A\` has another path to \`C\`! Updates: \`D_B(C) = 1 + 2\` = ==3== (via A)

Step 2 (Round 2):
• \`B\` advertises \`3\` to \`A\`. \`A\` updates: \`D_A(C) = 1 + 3\` = ==4== (via B)

Step 3 (Rounds 3 & 4):
• \`A\` advertises \`4\` → \`B\` updates \`D_B(C)\` = ==5==
• \`B\` advertises \`5\` → \`A\` updates \`D_A(C)\` = ==6==

Step 4 (Termination):
Alternates \`+1\` each round (7, 8, ..., 15) until reaching ==16 (Infinity / Unreachable)==!

Fix: **Split Horizon** prevents \`A\` from ever advertising its \`B\`-learned route to \`C\` back to \`B\`!

Answer: Loops \`3 → 4 → 5 → 6 → ... →\` ==16 (Infinity)==`,
        shortcut: 'RIP-এ **Split Horizon** ২-নোড লুপ সাথে সাথেই থামায়; **Poison Reverse** তাৎক্ষণিকভাবে মেট্রিক `16` পাঠিয়ে আরও দ্রুত নিশ্চিত করে।'
      },
      {
        title: 'Example 4.5: BGP Best-Path Selection & AS_PATH Loop Rejection',
        problem: 'AS 65001 receives 3 BGP routes to prefix `203.0.113.0/24`:\n- Path 1: `LOCAL_PREF = 100`, `AS_PATH = 65002 65005 65009`, Origin `IGP`\n- Path 2: `LOCAL_PREF = 200`, `AS_PATH = 65003 65004 65006 65009`, Origin `IGP`\n- Path 3: `LOCAL_PREF = 300`, `AS_PATH = 65004 65001 65009`, Origin `IGP`\nAssuming equal Weight, which path does AS 65001 select and why?',
        steps: `Step 1 (Loop Prevention Check — First!):
• **Path 3** contains **\`65001\`** (our own AS number!) inside \`AS_PATH\`!
⇒ Path 3 is ==IMMEDIATELY DROPPED== despite having the highest \`LOCAL_PREF = 300\`!

Step 2 (Compare Remaining Valid Paths — Path 1 vs Path 2):
• Both have equal Weight.
• Check next BGP tie-breaker: **\`LOCAL_PREF\` (Highest wins!)**
  - Path 1: \`LOCAL_PREF = 100\`
  - Path 2: \`LOCAL_PREF = 200\`
⇒ Even though Path 1 has a shorter \`AS_PATH\` (3 vs 4 AS hops), **\`LOCAL_PREF\` beats \`AS_PATH\`!**

Answer: ==Path 2 is selected== (Path 3 dropped for AS_PATH loop; Path 2 wins on higher LOCAL_PREF = 200)`,
        shortcut: 'BGP ট্র্যাপ: কখনোই `AS_PATH` আগে দেখবে না — আগে **নিজের AS আছে কিনা (loop drop)** চেক করো, তারপর **Weight → LOCAL_PREF → AS_PATH**!'
      }
    ],
    setterTraps: [
      'Trap 1 (AD Beats LPM Myth): Longest Prefix Match (LPM) সর্বদা **Administrative Distance-এর আগে** চলে! তাই RIP-এর `/24` রাউট সর্বদা Static-এর `/16` বা `/0` রাউটকে পরাজিত করবে।',
      'Trap 2 (RIP Hop 15 Valid, 16 Unreachable): RIP-এ সর্বোচ্চ বৈধ হপ কাউন্ট **`15`**, **`16` হলো Infinity/Unreachable** — এ দুটি গুলিয়ে ফেলা খুব সাধারণ ভুল।',
      'Trap 3 (OSPF Default Cost for 1G & 10G = 1): `100 Mbps / 1000 Mbps = 0.1` কিন্তু OSPF কস্ট কখনোই 1-এর কম হতে পারে না, তাই 100M, 1G ও 10G সবগুলোর ডিফল্ট কস্ট **`1`**!',
      'Trap 4 (OSPF Transport Protocol): OSPF সরাসরি IP-এর ওপর চলে (**IP Protocol `89`**) — TCP বা UDP ব্যবহার করে **না**! (RIP = UDP 520, BGP = TCP 179)।',
      'Trap 5 (BGP LOCAL_PREF vs MED Direction): **`LOCAL_PREF`** (Highest wins) নিজ AS-এর ভেতরে **outbound** পথ বেছে নেয়; **`MED`** (Lowest wins) প্রতিবেশী AS-কে **inbound** পছন্দের ইঙ্গিত দেয়।',
      'Trap 6 (MPLS Is Layer 2.5): MPLS লেবেল Ethernet (L2) এবং IP (L3) হেডারের **মাঝখানে** বসে (`32-bit`, `20-bit` লেবেল) এবং কোর LSR শুধু লেবেল **SWAP** করে।'
    ],
    uncommonFramework: `Uncommon Routing / BGP / SDN Written Exam Framework (BB AP / BUET CSE Written):
1. Dijkstra SPF Table: Draw columns (Step | Visited | D(B),Prev | D(C),Prev | ...). Lock the smallest unvisited node each row and relax only its direct neighbors; conclude with (Dest | Total Cost | Full Path | Next-Hop).
2. Route Selection Order: Always evaluate strictly: (1) Longest Prefix Match → (2) Lowest AD (0,1,20,90,110,120,200) → (3) Lowest Metric within the same protocol.
3. IGP vs EGP Contrast: Contrast Distance-Vector (Bellman-Ford, rumor, slow, Split Horizon) vs Link-State (LSDB, Dijkstra, fast, Areas) vs Path-Vector (BGP TCP 179, policy, AS_PATH loop check).
4. Modern Core: For MPLS trace PUSH (Ingress LER) → SWAP (LSR) → POP (Egress LER); for SDN distinguish Control Plane (Controller) vs Data Plane (OpenFlow Match-Plus-Action).`,
    mcqs: [
      {
        q: 'Which routing plane is responsible for looking up the forwarding table and physically switching each arriving packet to an outgoing port?',
        options: ['Control Plane', 'Data Plane (Forwarding)', 'Management Plane', 'Session Plane'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Data Plane (Forwarding)== হার্ডওয়্যার গতিতে প্রতিটি প্যাকেট আউটগোয়িং ইন্টারফেসে পাঠায়; Control Plane রাউটিং টেবিল তৈরি করে।'
      },
      {
        q: 'A router learns a route to 10.1.0.0/16 via Static (AD=1), 10.1.2.0/24 via RIP (AD=120), and 10.1.2.0/24 via OSPF (AD=110). Which route is selected for packet destination 10.1.2.55?',
        options: ['Static 10.1.0.0/16', 'RIP 10.1.2.0/24', 'OSPF 10.1.2.0/24', 'Load-balanced equally across all three'],
        ans: 2,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'প্রথমে LPM ⇒ `/24` জিতল (Static `/16` বাদ!)। এরপর `/24`-এ **OSPF AD=110** বনাম RIP AD=120 ⇒ ==OSPF 10.1.2.0/24== জিতে!'
      },
      {
        q: 'What is the default Administrative Distance (AD) of OSPF, RIP, eBGP, and Static routes respectively?',
        options: ['110, 120, 20, 1', '120, 110, 200, 1', '90, 110, 20, 0', '110, 120, 200, 0'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সঠিক AD মান: OSPF ==110==, RIP ==120==, eBGP ==20==, Static ==1== (Connected=0, EIGRP=90, iBGP=200)।'
      },
      {
        q: 'Which core algorithm powers Distance-Vector routing protocols like RIP?',
        options: ['Dijkstra SPF', 'Bellman-Ford', 'Kruskal MST', 'Diffie-Hellman'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'RIP-এর মতো Distance-Vector প্রোটোকল ==Bellman-Ford== সমীকরণ ব্যবহার করে।'
      },
      {
        q: 'In RIP, what is the maximum valid hop count and what hop count represents Infinity (unreachable)?',
        options: ['14 valid, 15 infinity', '15 valid, 16 infinity', '16 valid, 17 infinity', '254 valid, 255 infinity'],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'RIP-এ সর্বোচ্চ বৈধ হপ ==15== এবং ==16 = Infinity (Unreachable)==।'
      },
      {
        q: 'Which transport protocol and port number are used by RIP routing updates?',
        options: ['TCP Port 179', 'UDP Port 520', 'IP Protocol 89', 'UDP Port 53'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'RIP চলে ==UDP Port 520==-এ (OSPF = IP Proto 89, BGP = TCP 179)।'
      },
      {
        q: 'Which RIP mechanism stops a router from advertising a route back out of the exact same interface from which it was learned?',
        options: ['Dijkstra Pruning', 'Split Horizon', 'Longest Prefix Match', 'Route Aggregation'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Split Horizon== যে ইন্টারফেস দিয়ে রাউট শেখা হয়েছে সেখানেই তা ফেরত পাঠানো নিষিদ্ধ করে Count-to-Infinity ঠেকায়।'
      },
      {
        q: 'Which algorithm does OSPF run on its synchronized Link-State Database (LSDB) to compute the loop-free shortest path tree?',
        options: ['Bellman-Ford', 'Dijkstra SPF', 'Prim MST', 'Ford-Fulkerson'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'OSPF প্রতিটি এরিয়ার LSDB-এর ওপর ==Dijkstra Shortest Path First (SPF)== অ্যালগরিদম চালায়।'
      },
      {
        q: 'Which IP Protocol number is used directly by OSPF (without TCP or UDP)?',
        options: ['6', '17', '88', '89'],
        ans: 3,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'OSPF সরাসরি IP হেডারে চলে — **IP Protocol ==89==** (88 = EIGRP, 6 = TCP, 17 = UDP)।'
      },
      {
        q: 'Using the default OSPF reference bandwidth of 100 Mbps, what is the OSPF cost assigned to a 1 Gbps GigabitEthernet link?',
        options: ['0.1', '1', '10', '100'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`100 / 1000 = 0.1` — কিন্তু OSPF-এ ন্যূনতম কস্ট সর্বদা পূর্ণসংখ্যা ==1==!'
      },
      {
        q: 'In multi-area OSPF, which area MUST exist and connect all other areas via ABRs?',
        options: ['Area 1', 'Area 0 (Backbone Area)', 'Area 255', 'Stub Area 10'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Area 0 (Backbone Area)== বাধ্যতামূলক এবং অন্য সব এরিয়া ABR-এর মাধ্যমে Area 0-এ যুক্ত হয়।'
      },
      {
        q: 'In an OSPF broadcast multi-access segment where all routers have default priority 1, how is the Designated Router (DR) elected?',
        options: [
          'Lowest MAC address',
          'Lowest Router ID',
          'Highest Router ID',
          'Oldest uptime automatically'
        ],
        ans: 2,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'সমান Priority হলে ==সর্বোচ্চ Router ID== ধারী রাউটার DR নির্বাচিত হয়।'
      },
      {
        q: 'Which routing protocol is the sole Exterior Gateway Protocol (EGP) interconnecting Autonomous Systems across the global Internet?',
        options: ['OSPFv3', 'RIPv2', 'BGP-4', 'IS-IS'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==BGP-4== হলো ইন্টারনেটের একমাত্র মানসম্মত Path-Vector EGP।'
      },
      {
        q: 'Which transport protocol and port number are used by BGP peering sessions?',
        options: ['UDP Port 179', 'TCP Port 179', 'IP Protocol 89', 'TCP Port 520'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: 'BGP নির্ভরযোগ্য ==TCP Port 179==-এর ওপর চলে।'
      },
      {
        q: 'How does BGP prevent routing loops between Autonomous Systems?',
        options: [
          'Max hop limit of 15',
          'Checking whether its own AS number already appears in AS_PATH',
          'Running Split Horizon on every TCP packet',
          'Running Dijkstra SPF across the Internet'
        ],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'BGP আপডেটের **`AS_PATH`**-এ নিজের AS নম্বর দেখলেই লুপ ঠেকাতে রাউটটি ==ড্রপ করে==।'
      },
      {
        q: 'Assuming equal BGP Weight, which path attribute beats shortest AS_PATH to choose an AS’s preferred outbound exit?',
        options: ['MED (Lowest)', 'LOCAL_PREF (Highest)', 'Origin (Incomplete)', 'Router ID (Lowest)'],
        ans: 1,
        tag: 'BUET CSE Govt IT',
        examTag: 'BUET CSE Govt IT',
        exp: 'BGP ক্রম: Weight → ==LOCAL_PREF (Highest)== → Locally originated → Shortest AS_PATH।'
      },
      {
        q: 'What is the size of an MPLS shim label header inserted between Layer 2 and Layer 3, and how many bits carry the Label value?',
        options: ['16-bit header, 12-bit label', '32-bit header, 20-bit label', '40-byte header, 24-bit label', '64-bit header, 32-bit label'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'MPLS শিম হেডার ==32-bit (4 B)==: **20-bit Label** + 3-bit TC + 1-bit S + 8-bit TTL।'
      },
      {
        q: 'What operation does a core MPLS LSR (Label Switch Router) perform on incoming labeled packets?',
        options: [
          'Full IP longest-prefix lookup',
          'Label SWAP (replacing incoming label with outgoing label)',
          'ICMP Time Exceeded generation',
          'BGP AS_PATH appending'
        ],
        ans: 1,
        tag: 'BTCL IT',
        examTag: 'BTCL IT',
        exp: 'Ingress LER লেবেল PUSH করে, কোর **LSR** শুধু ==SWAP== করে, এবং Egress LER লেবেল POP করে।'
      },
      {
        q: 'Which core architectural principle defines Software-Defined Networking (SDN)?',
        options: [
          'Combining Control and Data planes inside every hub',
          'Separating the centralized Control Plane from the Data Plane',
          'Eliminating all switches from enterprise LANs',
          'Replacing Ethernet with RIPv1'
        ],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Control Plane (Controller)-কে Data Plane (Forwarding Switches) থেকে আলাদা করা==ই SDN-এর মূল নীতি।'
      },
      {
        q: 'Which well-known Southbound API protocol allows an SDN Controller to program match-plus-action flow tables directly onto network switches?',
        options: ['HTTP/1.1', 'OpenFlow', 'RIPv2', 'ARP'],
        ans: 1,
        tag: 'BCC AP',
        examTag: 'BCC AP',
        exp: '==OpenFlow== হলো SDN-এর সর্বাধিক পরিচিত Southbound প্রোটোকল (Northbound-এ REST API)।'
      }
    ],
    written: [
      {
        q: 'Compare Distance-Vector (RIP), Link-State (OSPF), and Path-Vector (BGP) routing protocols across 6 criteria (Algorithm, Metric, Transport/Port, AD, Convergence, Loop Prevention). Explain why RIP suffers from Count-to-Infinity and how Split Horizon and Poison Reverse mitigate it.',
        marks: 15,
        diagram: 'fig-net-routing-ospf',
        framework: '1. Structured 6-point comparison of RIP, OSPF, BGP | 2. Trace Count-to-Infinity with A—B—C | 3. Define Split Horizon & Poison Reverse.',
        modelAnswer: `Step 1 (RIP বনাম OSPF বনাম BGP তুলনা):
• **অ্যালগরিদম:** RIP (Distance-Vector, Bellman-Ford) | OSPF (Link-State, Dijkstra SPF) | BGP (Path-Vector, Policy)।
• **মেট্রিক:** RIP (Hop, max 15) | OSPF (Cost = RefBW/BW) | BGP (Weight, LOCAL_PREF, AS_PATH, MED)।
• **ট্রান্সপোর্ট:** RIP (UDP 520) | OSPF (IP Proto 89) | BGP (TCP 179)।
• **AD:** RIP (\`120\`) | OSPF (\`110\`) | eBGP (\`20\`), iBGP (\`200\`)।
• **কনভারজেন্স:** RIP (ধীর) | OSPF (দ্রুত, ট্রিগারড LSA) | BGP (ধীর কিন্তু স্থিতিশীল)।
• **লুপ প্রতিরোধ:** RIP (Split Horizon/PR) | OSPF (LSDB+SPF) | BGP (\`AS_PATH\`)।

Step 2 (Count-to-Infinity ও সমাধান):
\`A—(1)—B—(1)—C\` তে \`B–C\` লিংক কাটলে \`B\` পুরনো \`A\`-এর আপডেট (\`D_A(C)=2\`) শুনে নিজেকে \`3\` ধরে; \`A\` তখন \`4\` ধরে — এভাবে \`16\` (Infinity) পর্যন্ত লুপ চলে!
• **Split Horizon:** যে ইন্টারফেস দিয়ে রাউট শেখা হয়েছে সেখানে ফেরত পাঠায় না।
• **Poison Reverse:** ওই ইন্টারফেসেই রাউটটি মেট্রিক \`16\` (unreachable) সহ ফেরত পাঠিয়ে লুপ তৎক্ষণাৎ ভাঙে।`
      },
      {
        q: 'Given a weighted network graph with routers S, A, B, C, D and bidirectional link costs: S–A(4), S–B(2), B–A(1), A–C(5), B–C(8), B–D(10), C–D(2). Apply Dijkstra’s SPF algorithm step by step starting from S to construct the complete routing table (Destination, Cost, Shortest Path, Next-Hop) at router S.',
        marks: 10,
        framework: '1. Initialize distances from S | 2. Show each iteration picking min unvisited node & relaxing neighbors | 3. Output final routing table.',
        modelAnswer: `Step 1 (Init from S): \`D(S)=0, D(A)=∞, D(B)=∞, D(C)=∞, D(D)=∞\`
• **Iter 1 (Visit S=0):** Relax \`A=4 (S)\`, \`B=2 (S)\`।
• **Iter 2 (Visit B=2):** Relax \`A=min(4, 2+1)=3 (B)\`, \`C=min(∞, 2+8)=10 (B)\`, \`D=min(∞, 2+10)=12 (B)\`।
• **Iter 3 (Visit A=3):** Relax \`C=min(10, 3+5)=8 (A)\`।
• **Iter 4 (Visit C=8):** Relax \`D=min(12, 8+2)=10 (C)\`।
• **Iter 5 (Visit D=10):** All nodes visited!

Step 2 (S-এর চূড়ান্ত রাউটিং টেবিল):
• To **B:** Cost ==2== | Path \`S→B\` | Next-Hop \`B\`
• To **A:** Cost ==3== | Path \`S→B→A\` | Next-Hop \`B\`
• To **C:** Cost ==8== | Path \`S→B→A→C\` | Next-Hop \`B\`
• To **D:** Cost ==10== | Path \`S→B→A→C→D\` | Next-Hop \`B\``
      },
      {
        q: 'Explain Multi-Area OSPF (Area 0, ABR, ASBR) and DR/BDR election on broadcast Ethernet segments. Also explain why BGP distinguishes between eBGP and iBGP, and describe the role of AS_PATH, LOCAL_PREF, and MED in enterprise multi-homed ISP design.',
        marks: 10,
        framework: '1. OSPF Area 0, ABR, ASBR & DR/BDR election criteria | 2. eBGP vs iBGP (AD, TTL, split-horizon rule) | 3. AS_PATH, LOCAL_PREF, MED roles.',
        modelAnswer: `Step 1 (Multi-Area OSPF ও DR/BDR):
বড় নেটওয়ার্ককে **Area**-তে ভাগ করে LSA ও SPF লোড কমানো হয়। **\`Area 0\`** হলো বাধ্যতামূলক ব্যাকবোন; **ABR** অন্য এরিয়াকে Area 0-এ যুক্ত করে; **ASBR** বাইরের প্রোটোকল (যেমন BGP/Static) রিস্ট্রিবিউট করে। ব্রডকাস্ট LAN-এ \`n(n−1)/2\` অ্যাডজ্যাসেন্সি কমাতে **DR/BDR** নির্বাচিত হয়: (১) সর্বোচ্চ Priority (ডিফল্ট 1, \`0\`=অযোগ্য) → (২) সর্বোচ্চ Router ID।

Step 2 (eBGP বনাম iBGP ও Attributes):
• **eBGP** ভিন্ন AS-এ চলে (**AD=20**, TTL=1); **iBGP** একই AS-এ চলে (**AD=200**, ফুল-মেশ বা Route Reflector লাগে কারণ iBGP-শেখা রাউট অন্য iBGP-তে প্রচার হয় না)।
• **\`AS_PATH\`:** লুপ প্রতিরোধ ও ক্ষুদ্রতম AS-হপ নির্বাচন।
• **\`LOCAL_PREF\` (Highest):** নিজ AS-এর কোন এক্সিট দিয়ে ট্রাফিক **বাইরে যাবে** তা ঠিক করে।
• **\`MED\` (Lowest):** প্রতিবেশী AS-কে কোন লিংক দিয়ে ট্রাফিক **ভেতরে পাঠাবে** তা নির্দেশ করে।`
      },
      {
        q: 'Explain how MPLS forwards packets faster than pure IP routing (32-bit shim header, PUSH/SWAP/POP, LER vs LSR). Then explain Software-Defined Networking (SDN): Control vs Data Plane separation, Match-Plus-Action tables, Southbound (OpenFlow) vs Northbound (REST) APIs, and one major advantage and risk.',
        marks: 10,
        framework: '1. MPLS L2.5 header + LER/LSR operations | 2. SDN architecture diagram-in-words (App ↔ Northbound ↔ Controller ↔ OpenFlow ↔ Switch) | 3. Advantage & risk.',
        modelAnswer: `Step 1 (MPLS L2.5 Forwarding):
Ethernet (L2) ও IP (L3) হেডারের মাঝে **\`32-bit\` শিম হেডার** (\`20b Label + 3b TC + 1b S + 8b TTL\`) বসে। **Ingress LER** লেবেল **PUSH** করে; কোর **LSR** ব্যয়বহুল LPM না করে কেবল \`O(1)\` টেবিল দেখে লেবেল **SWAP** করে; **Egress LER** লেবেল **POP** করে IP ডেলিভারি দেয়। এটি ব্যাংকিং MPLS L3VPN ও ট্রাফিক ইঞ্জিনিয়ারিংয়ে আদর্শ।

Step 2 (SDN স্থাপত্য):
• **Control Plane (SDN Controller)**-কে **Data Plane (সুইচ)** থেকে আলাদা করা হয়।
• **Match-Plus-Action:** সুইচ L2/L3/L4 যেকোনো হেডার ফিল্ড ম্যাচ করে Forward/Drop/Modify/Send-to-Controller চালায়।
• **Southbound API (\`OpenFlow\`):** কন্ট্রোলার থেকে সুইচে ফ্লো টেবিল প্রোগ্রাম করে।
• **Northbound API (\`REST/JSON\`):** নিরাপত্তা, লোড ব্যালেন্সিং ও মনিটরিং অ্যাপ কন্ট্রোলারকে নির্দেশ দেয়।
• **সুবিধা ও ঝুঁকি:** কেন্দ্রীয় প্রোগ্রামেবিলিটি ও ভেন্ডর-মুক্ত নেটওয়ার্কিং; তবে কন্ট্রোলারের ক্লাস্টারিং/নিরাপত্তা নিশ্চিত না হলে **Single Point of Failure/Attack** হতে পারে।`
      }
    ]
  }
];

module.exports = CHAPTERS_1_TO_4;
