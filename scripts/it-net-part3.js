// Computer Networks, Subnetting, Cloud & Cyber Security — Part 3: Chapters 8 to 10 (IT & CSE Book 3 of 4)
// BB Assistant Programmer • Combined Bank Officer (IT) • BTCL • BCC • BUET CSE Govt IT
// Reference: Kurose-Ross (Computer Networking), Stallings (Cryptography & Network Security), Tanenbaum, NIST SP 800-207 / 800-145, OWASP Top 10, Bangladesh Bank ICT Security Guidelines

const CHAPTERS_8_TO_10 = [
  // =========================================================================
  // CHAPTER 8: TLS, PKI, IPsec, VPN, Authentication & Wi-Fi Security
  // =========================================================================
  {
    id: 'it-net-ch8-tls-pki-vpn-auth',
    title: 'Chapter 8: TLS, PKI, IPsec, VPN, Authentication & Wi-Fi Security',
    textbook: 'Kurose-Ross (Ch. 8) • Stallings (Cryptography & Network Security, Ch. 14–19) • RFC 8446 (TLS 1.3) • RFC 6749 (OAuth 2.0) • BB AP / Bank IT / BTCL / BCC',
    basicsBn: 'চ্যাপ্টার ৭-এ আমরা Symmetric (AES), Asymmetric (RSA/ECC) এবং Hashing (SHA-256) আলাদাভাবে শিখেছি — কিন্তু ইন্টারনেট ব্যাংকিং, HTTPS, কর্পোরেট VPN বা Wi-Fi নেটওয়ার্কে এগুলো একসাথে যুক্ত হয়ে সম্পূর্ণ নিরাপদ চ্যানেল তৈরি করে! এখানে সবচেয়ে বড় সমস্যা হলো: "অপরিচিত একটি সার্ভারের Public Key যে সত্যিই আমার ব্যাংকের, কোনো মাঝখানের প্রতারকের (MITM) নয় — তা কীভাবে নিশ্চিত করব?" এর উত্তরই হলো PKI ও X.509 সার্টিফিকেট! এই অধ্যায়ে আমরা X.509 Chain of Trust (Root → Intermediate → Leaf CA, CRL বনাম OCSP Stapling), TLS 1.2 বনাম TLS 1.3 (1-RTT ও ECDHE Perfect Forward Secrecy), Network-layer IPsec (AH/ESP, Transport/Tunnel), আধুনিক VPN (IPsec, WireGuard, OpenVPN), Enterprise Authentication (Kerberos, OAuth 2.0, OIDC, SAML 2.0, MFA/TOTP), পাসওয়ার্ড হ্যাশিং (bcrypt/Argon2 + Salt) এবং Wi-Fi নিরাপত্তা বিবর্তন (WEP → WPA2-CCMP → WPA3-SAE) — সবকিছু পরীক্ষামুখী সূত্র, সারণি ও গাণিতিক উদাহরণসহ শিখব।',
    sections: [
      {
        heading: 'PKI, X.509 Certificates, Chain of Trust & Revocation (CRL vs OCSP)',
        body: 'Public Key Infrastructure (PKI) হলো হার্ডওয়্যার, সফটওয়্যার, নীতি ও সার্টিফিকেট কর্তৃপক্ষের (CA) সমন্বিত কাঠামো, যা একটি Public Key-কে নির্দিষ্ট ডোমেইন বা প্রতিষ্ঠানের পরিচয়ের সাথে ক্রিপ্টোগ্রাফিকভাবে আবদ্ধ করে (Fig. NT8.1b)।',
        diagram: 'fig-net-tls-pki',
        bullets: [
          'X.509 সার্টিফিকেটের মূল ফিল্ড: Version, Serial Number, Signature Algorithm, **Issuer (CA)**, Validity (`NotBefore`/`NotAfter`), **Subject & SAN (Subject Alternative Name)**, Subject Public Key, Key Usage extensions এবং **CA-এর Digital Signature**। (মনে রাখো: সার্টিফিকেটে কখনো **Private Key** থাকে না!)',
          'Chain of Trust (৩ স্তর): **Root CA** (self-signed, ব্রাউজার/OS-এর Trust Store-এ প্রি-ইনস্টল্ড ও অফলাইনে সুরক্ষিত) স্বাক্ষর করে **Intermediate CA**-কে; Intermediate CA স্বাক্ষর করে সার্ভারের **Leaf (End-Entity) Certificate**-কে — ফলে Root ক্ষতিগ্রস্ত না করেই স্কেলেবল সার্টিফিকেট ইস্যু করা যায়।',
          'PKI-এর সহায়ক উপাদান: **CA (Certificate Authority)** সার্টিফিকেট ইস্যু/স্বাক্ষর করে; **RA (Registration Authority)** আবেদনকারীর পরিচয় যাচাই করে (domain/org validation); **CRL/OCSP Responder** বাতিল হওয়া সার্টিফিকেটের অবস্থা জানায়।',
          'Validation ধাপসমূহ: ক্লায়েন্ট (১) সার্টিফিকেট মেয়াদ, (২) hostname বনাম SAN মিল, (৩) Leaf → Intermediate → Root প্রতিটি সিগনেচার যাচাই এবং (৪) **Revocation status** পরীক্ষা করে।',
          'CRL বনাম OCSP: **CRL (Certificate Revocation List)** হলো CA-র প্রকাশিত বাতিল সিরিয়াল নম্বরের পুরো তালিকা — বড় হলে ব্যান্ডউইথ ও লেটেন্সি বাড়ে। **OCSP (Online Certificate Status Protocol)** রিয়েল-টাইমে শুধু একটি সার্টিফিকেটের status (`good`/`revoked`/`unknown`) জিজ্ঞাসা করে, তবে CA-তে লোড ও ক্লায়েন্ট প্রাইভেসি সমস্যা তৈরি করে।',
          '**OCSP Stapling (Best Practice):** ওয়েব সার্ভার নিজেই নির্দিষ্ট সময় পরপর CA থেকে স্বাক্ষরিত timestamped OCSP response ক্যাশ করে **TLS handshake-এর সাথে যুক্ত ("staple")** করে পাঠায় — ফলে CA লোড বহুগুণ কমে এবং ক্লায়েন্টের অতিরিক্ত **0 RTT** লাগে! (Certificate Pinning/Transparency অতিরিক্ত MITM সুরক্ষা দেয়।)'
        ]
      },
      {
        heading: 'TLS 1.2 vs TLS 1.3: Handshake Latency & Perfect Forward Secrecy',
        body: 'TLS (Transport Layer Security — SSL-এর আধুনিক উত্তরসূরি) Transport Layer-এর ওপরে (সাধারণত TCP port 443) গোপনীয়তা (encryption), অখণ্ডতা (MAC/AEAD) ও প্রমাণীকরণ (X.509) নিশ্চিত করে। Fig. NT8.1a-এ TLS 1.3-এর দ্রুত 1-RTT হ্যান্ডশেক দেখানো হয়েছে।',
        bullets: [
          'TLS 1.2 (2-RTT Handshake): TCP 3-way handshake-এর (1 RTT) পর ক্লায়েন্ট-সার্ভার ২ রাউন্ড-ট্রিপ চালায় — `ClientHello` → `ServerHello + Cert + ServerKeyExchange` → `ClientKeyExchange + ChangeCipherSpec + Finished` → সার্ভার `Finished`। এরপর অ্যাপ ডেটা যায়।',
          '**TLS 1.3 (RFC 8446 — 1-RTT Handshake):** `ClientHello`-তেই অনুমানকৃত **ECDHE KeyShare** পাঠিয়ে দেয়! সার্ভার প্রথম ফিরতি ফ্লাইটেই `ServerHello + KeyShare + Encrypted Cert + Finished` পাঠায় — ফলে মাত্র **1 RTT**-তে নিরাপদ সেশন তৈরি হয় এবং TLS 1.2-এর তুলনায় হ্যান্ডশেক লেটেন্সি **50% কমে**!',
          'TLS 1.3 `0-RTT` (Early Data) Trade-off: পূর্বে সংযুক্ত ক্লায়েন্ট Pre-Shared Key (PSK) দিয়ে প্রথম প্যাকেটেই ডেটা পাঠাতে পারে (`0 RTT`), কিন্তু এতে **Replay Attack**-এর ঝুঁকি থাকে — তাই ব্যাংকিং `POST`/transfer API-তে `0-RTT` নিষিদ্ধ (শুধু idempotent `GET`-এ সীমিত)।',
          '**Perfect Forward Secrecy (PFS):** প্রতি সেশনে ক্ষণস্থায়ী (**Ephemeral**) **ECDHE/DHE** কী তৈরি করে সেশন শেষে মুছে ফেলা হয়। ফলে ভবিষ্যতে সার্ভারের দীর্ঘমেয়াদি Private Key ফাঁস হলেও আগে ধারণকৃত এনক্রিপ্টেড ট্র্যাফিক ডিক্রিপ্ট করা **অসম্ভব**! (Static RSA key transport-এ PFS নেই!)',
          'TLS 1.3-এ বাদ পড়া দুর্বল অ্যালগরিদম: **Static RSA key exchange**, **RC4**, **DES/3DES**, **MD5**, **SHA-1**, **CBC mode** ও **compression (CRIME/BREACH)** সম্পূর্ণ নিষিদ্ধ! কেবল আধুনিক **AEAD cipher suites** অনুমোদিত (যেমন `AES-128-GCM`, `AES-256-GCM`, `ChaCha20-Poly1305`)।',
          'Mutual TLS (mTLS): সাধারণ HTTPS-এ কেবল সার্ভার প্রমাণিত হয়; ব্যাংকিং API, Open Banking ও Kubernetes/Zero Trust মাইক্রোসার্ভিসে **ক্লায়েন্ট ও সার্ভার উভয়ই** X.509 সার্টিফিকেট দেখিয়ে পরস্পরকে প্রমাণিত করে!'
        ]
      },
      {
        heading: 'IPsec Architecture (AH vs ESP, Transport vs Tunnel) & Modern VPNs',
        body: 'TLS যেখানে নির্দিষ্ট অ্যাপ (যেমন HTTP/SMTP) সুরক্ষিত করে, সেখানে IPsec (IP Security) OSI Layer 3 (Network Layer)-এ কাজ করে দুটি অফিস/ব্যাংক শাখার মধ্যকার সমস্ত IP ট্র্যাফিক স্বয়ংক্রিয়ভাবে সুরক্ষিত করে।',
        bullets: [
          '**AH (Authentication Header — IP Protocol 51):** কেবল **Authentication, Integrity ও Anti-Replay** দেয় — **Encryption দেয় না!** এটি বাইরের IP হেডারের অপরিবর্তনীয় ফিল্ডগুলোও (mutable TTL/checksum বাদে) প্রমাণিত করে, কিন্তু **NAT-এর সাথে কাজ করতে পারে না**!',
          '**ESP (Encapsulating Security Payload — IP Protocol 50):** **Confidentiality (Encryption)** + Integrity + Authentication + Anti-Replay — সবই দেয়! আধুনিক এন্টারপ্রাইজ ও VPN-এ ESP-ই মানক এবং এটি **NAT-Traversal (UDP 4500)** সমর্থন করে।',
          'Transport Mode বনাম Tunnel Mode: **Transport Mode** মূল IP হেডার অক্ষুণ্ণ রেখে কেবল payload এনক্রিপ্ট করে (Host-to-Host ব্যবহৃত)। **Tunnel Mode** পুরো মূল IP প্যাকেট (হেডারসহ!) এনক্রিপ্ট করে সামনে একটি **নতুন Outer IP Header** বসায় (Site-to-Site gateway VPN-এ ব্যবহৃত — মূল প্রাইভেট IP লুকানো থাকে!)।',
          'IKEv2, SA ও SPI: **IKEv2 (UDP 500/4500)** নিরাপদে কী বিনিময় ও Authentication করে **Security Association (SA)** স্থাপন করে (একমুখী; দ্বিমুখী লিংকে ২টি SA লাগে)। প্রতিটি SA চিহ্নিত হয় ৩২-বিট **SPI (Security Parameter Index)**, Destination IP ও প্রোটোকল (AH/ESP) দ্বারা।',
          'আধুনিক VPN তুলনা — **IPsec vs OpenVPN vs WireGuard:** **IPsec/IKEv2** (Layer 3, kernel, হার্ডওয়্যার অ্যাক্সিলারেটেড, কর্পোরেট Site-to-Site মানক); **OpenVPN** (TLS-ভিত্তিক TCP/UDP port 1194 বা 443, ফায়ারওয়াল-বান্ধব); **WireGuard** (UDP, আধুনিক `ChaCha20-Poly1305` + `Curve25519`, মাত্র ~4,000 লাইন কোড, অতি দ্রুত ও কম ব্যাটারি খরচ!)।',
          'SSL/TLS VPN বনাম IPsec VPN: রিমোট কর্মীর ব্রাউজার বা নির্দিষ্ট অ্যাপ এক্সেসের জন্য **TLS/Clientless VPN** সহজ (NAT/ফায়ারওয়াল সমস্যা নেই), আর হেড অফিস ↔ ব্রাঞ্চ রাউটার সংযোগের জন্য **IPsec Tunnel Mode** সেরা!'
        ]
      },
      {
        heading: 'Enterprise Authentication: Kerberos Ticket Flow',
        body: 'কর্পোরেট ও ব্যাংকিং Active Directory নেটওয়ার্কে পাসওয়ার্ড প্রতিবার নেটওয়ার্কে না পাঠিয়ে নিরাপদ Single Sign-On (SSO) নিশ্চিত করতে MIT উদ্ভাবিত Kerberos প্রোটোকল (UDP/TCP Port 88) ব্যবহৃত হয়।',
        bullets: [
          'KDC (Key Distribution Center)-এর ২টি অংশ: **AS (Authentication Server)** ব্যবহারকারীর প্রাথমিক পরিচয় যাচাই করে **TGT** দেয়, আর **TGS (Ticket Granting Server)** TGT দেখে নির্দিষ্ট সার্ভিসের জন্য **Service Ticket** দেয়।',
          '৩-ধাপ টিকেট প্রবাহ: (১) `AS Exchange`: ব্যবহারকারী লগইন করলে AS তার পাসওয়ার্ড-ভিত্তিক কী দিয়ে এনক্রিপ্টেড **TGT (Ticket Granting Ticket)** পাঠায় (পাসওয়ার্ড নিজে কখনো নেটওয়ার্কে যায় না!); (২) `TGS Exchange`: TGT দেখিয়ে কাঙ্ক্ষিত সার্ভিসের জন্য **Service Ticket** নেয়; (৩) `Client/Server Exchange`: সার্ভিস টিকেট দেখিয়ে সার্ভারে প্রবেশ করে।',
          'Mutual Authentication: Kerberos-এ কেবল ক্লায়েন্ট নয়, সার্ভারও ক্লায়েন্টের timestamp ফেরত দিয়ে নিজের পরিচয় প্রমাণ করে — ফলে ভুয়া সার্ভার শনাক্ত হয়!',
          'Clock Synchronization ও Replay সুরক্ষা: প্রতিটি Authenticator-এ **Timestamp** থাকে। ডিফল্ট সহনশীলতা **±5 মিনিট** — NTP দিয়ে ঘড়ি সিনক্রোনাইজড না থাকলে বৈধ লগইনও ব্যর্থ হয়!',
          'Symmetric Cryptography ভিত্তি: Kerberos সম্পূর্ণ **Symmetric Key (যেমন AES-256)** ব্যবহার করে (RSA নয়), তাই এন্টারপ্রাইজে অতি দ্রুত কাজ করে। তবে KDC হলো একটি **Single Point of Failure (SPOF)** — তাই রিডান্ড্যান্ট KDC/Domain Controller রাখা বাধ্যতামূলক।',
          'Real-World ব্যবহার: **Windows Active Directory**, Hadoop/Spark ক্লাস্টার এবং কেন্দ্রীয় ব্যাংকিং ইন্ট্রানেটে SSO প্রদানে Kerberos অপরিহার্য; ইন্টারনেট/মোবাইল অ্যাপে এর বদলে OAuth 2.0/OIDC ব্যবহৃত হয়।'
        ]
      },
      {
        heading: 'Modern Federated Identity: OAuth 2.0, OIDC, SAML 2.0, MFA & Password Hashing',
        body: 'আধুনিক ওয়েব, মোবাইল ব্যাংকিং ও ক্লাউড অ্যাপে পাসওয়ার্ড শেয়ার না করেই অনুমোদন (Authorization) ও পরিচয় যাচাই (Authentication) করতে OAuth 2.0, OpenID Connect (OIDC) ও SAML 2.0 ব্যবহৃত হয়।',
        bullets: [
          '**OAuth 2.0 = Authorization (অনুমোদন), Authentication নয়!** এটি তৃতীয় পক্ষের অ্যাপকে পাসওয়ার্ড ছাড়াই সীমিত স্কোপে রিসোর্স এক্সেস করার **Access Token** দেয়। মোবাইল ও SPA-এর জন্য **Authorization Code Flow + PKCE** হলো বাধ্যতামূলক আধুনিক মানক (Implicit Flow বাতিল)।',
          '**OpenID Connect (OIDC) = Authentication Layer on top of OAuth 2.0:** এটি JSON/REST ভিত্তিক ও **JWT (JSON Web Token)** ফরম্যাটে একটি স্বাক্ষরিত **ID Token** দেয় (header.payload.signature — payload Base64URL-encoded, **এনক্রিপ্টেড নয়**, তাই তাতে পাসওয়ার্ড/PIN রাখা নিষিদ্ধ!)।',
          '**SAML 2.0 (Security Assertion Markup Language):** **XML-ভিত্তিক** এন্টারপ্রাইজ Web SSO মানক (IdP → SP signed XML assertion)। কর্পোরেট পোর্টাল/ব্যাংকিং ব্যাক-অফিসে এখনো বহুল ব্যবহৃত, যেখানে OIDC মোবাইল ও আধুনিক API-তে সেরা।',
          'MFA (Multi-Factor Authentication) ৩টি মূল ফ্যাক্টর: **(১) Something you know** (পাসওয়ার্ড/PIN), **(২) Something you have** (হার্ডওয়্যার টোকেন, FIDO2/Passkey, TOTP অ্যাপ), **(৩) Something you are** (বায়োমেট্রিক — আঙুলের ছাপ/মুখাবয়ব)। দুইটি পাসওয়ার্ড কখনোই MFA নয়!',
          '**TOTP (RFC 6238):** শেয়ার্ড সিক্রেট কী ও বর্তমান সময়-ধাপ **`T = ⌊(t − T₀)/X⌋`** (সাধারণত `X = 30 s`) ব্যবহার করে HMAC-SHA1/SHA256 থেকে ৬-সংখ্যার অস্থায়ী কোড তৈরি করে। (SMS OTP-এর চেয়ে অ্যাপ/FIDO2 নিরাপদ, কারণ SMS-এ SIM-swap ঝুঁকি থাকে!)।',
          'Password Hashing (`bcrypt` / `Argon2` + Salt): কখনোই plaintext বা দ্রুত হ্যাশ (`MD5`/`SHA-256`) দিয়ে পাসওয়ার্ড সংরক্ষণ করা যাবে না! প্রতিটি পাসওয়ার্ডের সাথে আলাদা **Cryptographically Random Salt** (≥128-bit) যোগ করে ধীর, memory-hard **`Argon2id`** (সর্বোত্তম) বা **`bcrypt`** ব্যবহার করলে rainbow table ও দ্রুত GPU brute-force সম্পূর্ণ অকার্যকর হয়।'
        ]
      },
      {
        heading: 'Wi-Fi Security Evolution: WEP → WPA → WPA2-CCMP → WPA3-SAE',
        body: 'ওয়্যারলেস (IEEE 802.11) সিগন্যাল খোলা বাতাসে ছড়ায় বলে যে কেউ তা শুনতে পারে। তাই দুর্বল WEP থেকে আধুনিক WPA3 পর্যন্ত ক্রিপ্টোগ্রাফিক প্রোটোকলের ধারাবাহিক বিবর্তন প্রতিটি নেটওয়ার্কিং পরীক্ষার প্রিয় প্রশ্ন।',
        bullets: [
          '**WEP (Wired Equivalent Privacy — Broken):** **RC4** স্ট্রিম সাইফার + মাত্র **24-bit IV** (পুনরাবৃত্তি ঘটে!) ও দুর্বল CRC-32 ইন্টিগ্রিটি চেক। মিনিটের মধ্যে ভাঙা সম্ভব — বর্তমানে সম্পূর্ণ নিষিদ্ধ!',
          '**WPA (Wi-Fi Protected Access — Legacy):** হার্ডওয়্যার বদল ছাড়াই সাময়িক সমাধান হিসেবে **TKIP (Temporal Key Integrity Protocol)** ও RC4 + 48-bit IV এবং Michael MIC যুক্ত করে, কিন্তু RC4-এর মৌলিক দুর্বলতা থেকে যায়।',
          '**WPA2 (IEEE 802.11i — CCMP):** RC4 বাদ দিয়ে শক্তিশালী **AES-128** ব্লক সাইফারভিত্তিক **CCMP (Counter Mode with CBC-MAC Protocol)** প্রবর্তন করে। তবে 4-way handshake-এর দুর্বল পাসফ্রেজে offline dictionary ও KRACK ঝুঁকি থেকে যায়।',
          '**WPA3-Personal (SAE — Dragonfly):** পুরনো PSK-এর বদলে **SAE (Simultaneous Authentication of Equals)** password-authenticated key exchange ব্যবহার করে — ফলে **offline dictionary attack অকার্যকর** হয় এবং **Forward Secrecy** যুক্ত হয়!',
          'WPA3-Enterprise ও Open Wi-Fi (OWE): কর্পোরেট নেটওয়ার্কে **802.1X + RADIUS + EAP-TLS** (প্রতিটি ব্যবহারকারীর আলাদা সার্টিফিকেট/পরিচয়) ও 192-bit security suite; খোলা পাবলিক Wi-Fi-তে **OWE (Opportunistic Wireless Encryption)** পাসওয়ার্ড ছাড়াই এনক্রিপশন দেয়।',
          'PMF (Protected Management Frames — 802.11w): WPA3-তে বাধ্যতামূলক PMF চালু থাকায় ভুয়া deauthentication ফ্রেম পাঠিয়ে ক্লায়েন্টকে ডিসকানেক্ট করার চেষ্টা প্রতিহত হয়।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 8.1: TLS 1.2 vs TLS 1.3 vs IPsec (AH & ESP) Comprehensive Comparison',
        headers: ['Feature / Metric', 'TLS 1.2', 'TLS 1.3 (RFC 8446)', 'IPsec AH (Proto 51)', 'IPsec ESP (Proto 50)'],
        rows: [
          ['OSI / TCP-IP Layer', 'Above Transport (L4/L7)', 'Above Transport (L4/L7)', 'Network Layer (L3)', 'Network Layer (L3)'],
          ['Full Handshake RTT', '2 RTT (+1 TCP = 3)', '1 RTT (+1 TCP = 2)', 'Via IKEv2 (1–2 RTT)', 'Via IKEv2 (1–2 RTT)'],
          ['Session Resumption', '1 RTT (Ticket/ID)', '0-RTT PSK (replay risk)', 'IKEv2 Child SA', 'IKEv2 Child SA'],
          ['Encryption (Confid.)', 'Yes (optional CBC/GCM)', 'Yes (AEAD ONLY)', 'NO (plaintext!)', 'Yes (AES-GCM/CBC)'],
          ['Integrity / Auth', 'HMAC or AEAD', 'AEAD (GCM / Poly1305)', 'Yes (HMAC, incl. IP hdr)', 'Yes (HMAC / AEAD)'],
          ['Forward Secrecy (PFS)', 'Optional (ECDHE)', 'MANDATORY (ECDHE/DHE)', 'Optional (IKE PFS)', 'Optional (IKE PFS)'],
          ['Static RSA / RC4 / SHA-1', 'Some allowed (legacy)', 'ALL REMOVED', 'HMAC-SHA256 modern', 'AES-GCM / SHA256'],
          ['NAT Compatibility', 'Native (TCP/443)', 'Native (TCP/443)', 'Breaks NAT!', 'Works w/ NAT-T UDP 4500'],
          ['Primary Use Case', 'Legacy HTTPS/APIs', 'Modern HTTPS, gRPC, DoH', 'Rare (auth-only IP)', 'Site-to-Site / Host VPN']
        ]
      },
      {
        title: 'Table 8.2: Federated Identity & Authentication Protocols Matrix (Kerberos vs OAuth 2.0 vs OIDC vs SAML 2.0)',
        headers: ['Protocol', 'Primary Purpose', 'Data / Token Format', 'Transport / Typical Port', 'Strength / Best Use Case'],
        rows: [
          ['Kerberos v5', 'Intranet SSO AuthN', 'Binary Encrypted Ticket', 'UDP/TCP Port 88', 'Windows AD & campus LAN'],
          ['OAuth 2.0', 'Delegated AuthZ', 'Opaque / JWT Access Token', 'HTTPS (443) + REST', 'API access without pwd'],
          ['OpenID Connect', 'AuthN on OAuth 2.0', 'Signed JWT ID Token (JSON)', 'HTTPS (443) + REST', 'Mobile, SPA, modern SSO'],
          ['SAML 2.0', 'Enterprise Web AuthN', 'Signed XML Assertion', 'HTTPS (443) Redirect/POST', 'Corporate/bank web portals'],
          ['RADIUS (802.1X)', 'Network AAA (Wi-Fi/VPN)', 'Binary Attribute-Value', 'UDP 1812 / 1813 (RadSec)', 'Wi-Fi Enterprise / ISP'],
          ['TACACS+', 'Device Admin AAA', 'Encrypted TCP Packet', 'TCP Port 49', 'Router/Switch CLI control'],
          ['TOTP (RFC 6238)', 'Second Factor (MFA)', '6–8 Digit Time Code', 'Offline local HMAC', 'App-based 2FA (30 s step)'],
          ['FIDO2 / WebAuthn', 'Phishing-Resistant AuthN', 'Asymmetric Key Challenge', 'HTTPS + Browser API', 'Passkeys / hardware keys']
        ]
      },
      {
        title: 'Table 8.3: Wi-Fi Security Standards Evolution & VPN Protocol Comparison',
        headers: ['Standard / VPN', 'Cipher / Key Exchange', 'Integrity / Auth', 'Major Vulnerability / Status', 'Recommended Use'],
        rows: [
          ['WEP (1997)', 'RC4 + 24-bit IV', 'CRC-32 (weak!)', 'Trivially broken (IV reuse)', 'Never use (deprecated)'],
          ['WPA / TKIP (2003)', 'RC4 + 48-bit IV', 'Michael MIC', 'Deprecated (RFC 7465 / 802.11)', 'Replace immediately'],
          ['WPA2-PSK (2004)', 'AES-128-CCMP', 'CBC-MAC + 4-way HS', 'Offline dict (weak pwd)/KRACK', 'Patch + strong 16+ char pwd'],
          ['WPA3-Personal', 'AES-128/256 + SAE', 'CCMP/GCMP + PMF req.', 'Resistant to offline dict!', 'Modern home / small office'],
          ['WPA3-Enterprise', 'AES-GCMP-256 (192-bit)', '802.1X / EAP-TLS + PMF', 'Highest wireless assurance', 'Banks, govt, universities'],
          ['OWE (Enhanced Open)', 'AES-128 + DH', 'PMF enabled', 'No server auth (open net)', 'Cafes, airports, public'],
          ['IPsec / IKEv2 VPN', 'AES-GCM / ChaCha20', 'ESP + IKEv2 / Cert', 'Complex config; fast kernel', 'Bank branch Site-to-Site'],
          ['WireGuard VPN', 'ChaCha20-Poly1305', 'Curve25519 Noise proto', 'Static IP mapping caveat', 'Modern fast cloud/mobile'],
          ['OpenVPN', 'TLS (AES-GCM)', 'X.509 Cert + HMAC', 'User-space overhead (slower)', 'Firewall-friendly remote']
        ]
      }
    ],
    formulas: [
      {
        name: 'Total HTTPS Connection Latency (TCP + TLS)',
        eq: 'T_TLS1.2 = 3 · RTT,   T_TLS1.3 = 2 · RTT,   T_0RTT = 1 · RTT',
        note: 'Time until first HTTP request leaves client (excludes DNS lookup); add +1 RTT for response.'
      },
      {
        name: 'TLS 1.3 Handshake Latency Reduction vs TLS 1.2',
        eq: 'Saving_HS = [[2 − 1|2]] × 100% = 50%,   Saving_TCP+TLS = [[3 − 2|3]] × 100% ≈ 33.3%',
        note: 'ClientHello carries ECDHE KeyShare so ServerHello returns encrypted cert immediately.'
      },
      {
        name: 'Password Entropy (Bits of Randomness)',
        eq: 'H = L · log₂(N) = log₂(N^L)',
        note: 'L = password length, N = character pool size (26 lower, 52 alpha, 62 alnum, 94 ASCII).'
      },
      {
        name: 'Average Brute-Force Crack Time (Half Keyspace)',
        eq: 'T_avg = [[N^L|2 · R]] = [[2^(H − 1)|R]]',
        note: 'R = guesses/second (slow bcrypt/Argon2 cuts R by 10⁶–10⁸× vs unsalted SHA-256!).'
      },
      {
        name: 'TOTP Time-Step Counter (RFC 6238)',
        eq: 'T = ⌊[[t − T₀|X]]⌋',
        note: 't = current Unix time (s), T₀ = 0, standard step X = 30 s; code = Truncate(HMAC(K, T)) mod 10^d.'
      },
      {
        name: 'Single-Attempt OTP Guessing Probability',
        eq: 'P_guess = [[k|10^d]]',
        note: 'k = max allowed attempts before lockout; d = OTP digits (e.g. d = 6 → 10⁶ codes).'
      },
      {
        name: 'CRL Bandwidth Load at Handshake Rate λ',
        eq: 'BW_CRL = λ · N_revoked · S_entry',
        note: 'Without OCSP Stapling, huge CRLs saturate links during peak TLS bursts.'
      },
      {
        name: 'OCSP Stapling Request Reduction Factor',
        eq: 'Factor = λ · T_cache',
        note: 'Server fetches 1 signed OCSP response per T_cache seconds instead of λ client queries/s.'
      },
      {
        name: 'IPsec ESP Block-Cipher Padded Payload Size',
        eq: 'L_padded = ⌈[[L_orig + 2|B_blk]]⌉ · B_blk',
        note: '+2 accounts for Pad Length (1 B) & Next Header (1 B); B_blk = 16 B for AES-CBC.'
      },
      {
        name: 'IPsec Tunnel Mode Total Packet Size (IPv4)',
        eq: 'L_total = H_outerIP + H_ESP + L_IV + L_padded + L_ICV',
        note: 'Typically H_outerIP = 20 B, H_ESP = 8 B, L_IV = 16 B, L_ICV = 16 B; check against 1500 B MTU!'
      }
    ],
    workedExamples: [
      {
        title: 'TLS 1.2 vs TLS 1.3 Total Page-Load First-Byte Latency',
        problem: 'A banking mobile app connects from Dhaka to a regional API server with `RTT = 40 ms` (DNS already cached). Compute (a) TLS handshake time alone, (b) time until the HTTP GET request is sent (TCP + TLS), and (c) Time-To-First-Byte (TTFB) for **TLS 1.2 (full)** vs **TLS 1.3 (1-RTT)**, plus percentage saving.',
        steps: `Given Data:
RTT = 40 ms,  TCP 3-way handshake = 1 RTT (40 ms)

Step 1 (TLS 1.2 Full Handshake):
Handshake alone = 2 · RTT = 2 × 40 = 80 ms
TCP + TLS (before HTTP GET) = (1 + 2) · RTT = 3 × 40 = 120 ms
TTFB (including HTTP response) = 4 · RTT = 4 × 40 = ==160 ms==

Step 2 (TLS 1.3 Full 1-RTT Handshake):
Handshake alone = 1 · RTT = 1 × 40 = 40 ms
TCP + TLS (before HTTP GET) = (1 + 1) · RTT = 2 × 40 = 80 ms
TTFB (including HTTP response) = 3 · RTT = 3 × 40 = ==120 ms==

Step 3 (Percentage Latency Savings):
TLS handshake saving = [[80 − 40|80]] × 100% = ==50%==
TCP + TLS saving = [[120 − 80|120]] × 100% = ==33.3%==
TTFB saving = [[160 − 120|160]] × 100% = ==25%==`,
        shortcut: 'প্রতিটি RTT-তে TLS 1.3 ঠিক ১ RTT বাঁচায় (Handshake-এ 2→1, TCP+TLS-এ 3→2, TTFB-তে 4→3)!'
      },
      {
        title: 'Password Entropy & Brute-Force Time: Fast SHA-256 vs Slow bcrypt',
        problem: 'A user sets an 8-character password from the alphanumeric pool (`a–z`, `A–Z`, `0–9`; `N = 62`). Compute (a) password entropy in bits, (b) total combinations & average guesses, and (c) average brute-force crack time against unsalted SHA-256 (`R = 10^10` hashes/s) vs salted `bcrypt` cost-12 (`R = 10^3` hashes/s). (Use `1 year = 31,536,000 s`.)',
        steps: `Given Data:
L = 8,  N = 62,  1 year = 365 × 24 × 3600 = 31,536,000 s

Step 1 (Password Entropy):
H = L · log₂(N) = 8 × log₂(62) = 8 × 5.9542 = ==47.63 bits==

Step 2 (Keyspace & Average Guesses):
N^L = 62^8 = 218,340,105,584,896 ≈ 2.1834 × 10^14
Avg guesses = [[N^L|2]] = 1.0917 × 10^14

Step 3 (Unsalted SHA-256 vs Salted bcrypt):
SHA-256 (R = 10^10/s): T_avg = [[1.0917 × 10^14|10^10]] = 10,917 s ≈ ==3.03 hours==
bcrypt (R = 10^3/s):   T_avg = [[1.0917 × 10^14|10^3]] = 1.0917 × 10^11 s
= [[1.0917 × 10^11|31,536,000]] ≈ ==3,462 years==`,
        shortcut: 'কেবল হ্যাশিং অ্যালগরিদম ধীর (bcrypt/Argon2) করলেই একই পাসওয়ার্ড ৩ ঘণ্টা থেকে প্রায় ৩,৪৬২ বছরে পৌঁছে যায়!'
      },
      {
        title: 'CRL Bandwidth Burden vs OCSP Stapling Efficiency',
        problem: 'A national CA maintains `N_revoked = 50,000` revoked certificates, each entry occupying `40 bytes`. A bank portal serves `λ = 10,000` new TLS handshakes/sec. Compute (a) raw CRL bandwidth if every client fetched the full CRL, and (b) hourly CA query reduction if the server uses **OCSP Stapling** with cache TTL `T_cache = 3,600 s` (1 hour).',
        steps: `Given Data:
N_revoked = 50,000,  S_entry = 40 B,  λ = 10,000 handshakes/s,  T_cache = 3,600 s

Step 1 (Single CRL Size & Total Bandwidth):
CRL size = 50,000 × 40 B = 2,000,000 B = 2 MB (16 Mbits)
BW_CRL = λ × CRL size = 10,000 × 2 MB/s = ==20,000 MB/s = 20 GB/s (160 Gbps)==
(সম্পূর্ণ অবাস্তব এবং CA-র জন্য নিজেরাই self-DDoS!)

Step 2 (OCSP Stapling Reduction Factor):
Without stapling: 10,000 req/s × 3,600 s = 36,000,000 queries/hour to CA
With stapling: 1 signed OCSP response fetched by server per hour!
Reduction Factor = λ · T_cache = 10,000 × 3,600 = ==36,000,000× fewer CA queries==`,
        shortcut: 'OCSP Stapling-এ ক্লায়েন্ট CA-কে কখনোই প্রশ্ন করে না — সার্ভার ঘণ্টায় ১ বার ক্যাশ করে TLS handshake-এ জুড়ে দেয় (0 extra RTT)!'
      },
      {
        title: 'TOTP Time-Step Counter & Brute-Force Guessing Risk',
        problem: 'A banking authenticator app uses RFC 6238 TOTP with `T₀ = 0`, time step `X = 30 s`, and `d = 6` digits. (a) Find the integer counter `T` at Unix timestamp `t = 1,700,000,125 s`. (b) Calculate the probability of guessing the valid OTP within `k = 5` allowed attempts before account lockout.',
        steps: `Given Data:
t = 1,700,000,125 s,  T₀ = 0,  X = 30 s,  d = 6,  k = 5

Step 1 (TOTP Counter Value):
T = ⌊[[t − T₀|X]]⌋ = ⌊[[1,700,000,125|30]]⌋ = ⌊56,666,670.833...⌋ = ==56,666,670==
(এই কাউন্টার 25 সেকেন্ড অতিবাহিত — আর 5 সেকেন্ড পর নতুন কোড তৈরি হবে!)

Step 2 (Guessing Probability in 5 Attempts):
Total OTP space = 10^6 = 1,000,000
P_guess = [[k|10^d]] = [[5|1,000,000]] = ==0.000005 = 0.0005%==
(সতর্কতা: 5-attempt lockout না থাকলে অসংখ্য চেষ্টায় 6-digit কোড ঝুঁকিপূর্ণ হয়!)`,
        shortcut: 'T = floor(Unix_time / 30) এবং k চেষ্টা হলে সম্ভাবনা k / 10^d — তাই rate limiting/lockout অপরিহার্য!'
      },
      {
        title: 'IPsec ESP Tunnel Mode Packet Size & MTU Overhead',
        problem: 'An inner IPv4 packet of size `L_orig = 1,400 bytes` (20 B IP header + 1,380 B TCP/data) traverses a Site-to-Site **IPsec ESP Tunnel Mode** gateway using AES-CBC (16 B block, 16 B IV) and HMAC-SHA256-128 (16 B ICV). Outer IPv4 header = 20 B, ESP header (SPI + Seq) = 8 B. Calculate (a) padded ESP payload size & padding bytes, (b) final wire packet size, and (c) whether it fits inside a `1,500 B` Ethernet MTU.',
        steps: `Given Data:
L_orig = 1,400 B,  H_outerIP = 20 B,  H_ESP = 8 B,  L_IV = 16 B,  L_ICV = 16 B,  B_blk = 16 B

Step 1 (AES-CBC Padding Calculation):
Unpadded length (inner packet + PadLen 1 B + NextHdr 1 B) = 1,400 + 2 = 1,402 B
L_padded = ⌈[[1,402|16]]⌉ × 16 = ⌈87.625⌉ × 16 = 88 × 16 = ==1,408 bytes==
Padding bytes added = 1,408 − 1,402 = ==6 bytes==

Step 2 (Total IPsec Tunnel Packet Size):
L_total = H_outerIP + H_ESP + L_IV + L_padded + L_ICV
= 20 + 8 + 16 + 1,408 + 16 = ==1,468 bytes== (Total overhead = 68 B)

Step 3 (MTU Check):
1,468 B ≤ 1,500 B ⇒ ==Fits without fragmentation! (32 B headroom)==`,
        shortcut: 'Outer(20) + ESP(8) + IV(16) + Pad(aligned to 16) + ICV(16) = প্রায় 60–76 B ওভারহেড — তাই VPN-এ TCP MSS ≈ 1,360–1,400 B রাখা নিরাপদ!'
      }
    ],
    setterTraps: [
      'OAuth 2.0 ≠ Authentication! OAuth 2.0 কেবল Authorization (Access Token) দেয়; Authentication (User Identity + ID Token) দেয় OpenID Connect (OIDC)!',
      'X.509 সার্টিফিকেটে কখনোই সার্ভারের Private Key থাকে না — শুধু Public Key, পরিচয় (Subject/SAN), মেয়াদ ও CA-এর স্বাক্ষর থাকে!',
      'IPsec AH (Protocol 51) কোনো Encryption দেয় না (শুধু Auth + Integrity) এবং NAT-এর সাথে ভেঙে যায়! এনক্রিপশন ও NAT-T দেয় ESP (Protocol 50)।',
      'TLS 1.3-তে Static RSA key transport, RC4, SHA-1 ও CBC mode নিষিদ্ধ — কেবল Ephemeral DH/ECDHE (Perfect Forward Secrecy) এবং AEAD সাইফার চলে!',
      'JWT-এর Payload কেবল Base64URL-encoded, এনক্রিপ্টেড নয়! যে কেউ decode করে পড়তে পারে — তাই JWT-তে পাসওয়ার্ড, PIN বা সংবেদনশীল PII রাখা মারাত্মক ভুল!',
      'WEP ভাঙা হয়েছে ছোট 24-bit IV ও RC4 দুর্বলতার কারণে; WPA2 ব্যবহার করে AES-128-CCMP, আর WPA3 ব্যবহার করে SAE (Dragonfly) ও বাধ্যতামূলক PMF!'
    ],
    uncommonFramework: `BB AP / Bank IT / BTCL / BCC — Chapter 8 Protocol & Crypto Written Attack Framework:
1. State Layer & Threat: Specify OSI layer (L3 IPsec vs L4/L7 TLS vs L2 Wi-Fi) and exact threat prevented (MITM, eavesdropping, replay, offline cracking).
2. Diagram / Message Flow: Sketch ordered messages (e.g., TLS 1.3 1-RTT ClientHello+KeyShare → ServerHello+Cert+Fin, or Kerberos AS → TGS → Server).
3. Key Crypto Primitives: Explicitly name Key Exchange (ECDHE/SAE), Encryption (AES-GCM/ChaCha20), Integrity (AEAD/HMAC), and Identity (X.509/JWT/XML).
4. Performance / Real-World Check: Quantify RTT, overhead bytes, password entropy, or revocation savings, then note 1 security caveat (e.g., 0-RTT replay risk or NAT-T).`,
    mcqs: [
      {
        q: 'Which of the following is NOT stored inside a server’s X.509 digital certificate?',
        options: ['Server Public Key', 'Issuer (CA) Name & Signature', 'Server Private Key', 'Validity Period (NotBefore / NotAfter)'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'X.509 সার্টিফিকেটে Public Key, Subject/SAN, মেয়াদ এবং CA-এর স্বাক্ষর থাকে — কিন্তু ==Server Private Key== কখনোই সার্টিফিকেটে থাকে না, এটি কেবল সার্ভারে গোপন থাকে!'
      },
      {
        q: 'Why does OCSP Stapling outperform standard CRL and live OCSP checking?',
        options: ['It replaces AES with RC4', 'The web server caches a signed CA status response and sends it inside the TLS handshake (0 extra RTT)', 'It removes the need for a Root CA', 'It sends the server private key to clients'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==OCSP Stapling==-এ সার্ভার নিজেই CA-র স্বাক্ষরিত OCSP উত্তর ক্যাশ করে হ্যান্ডশেকে পাঠায় — ফলে CA লোড বাঁচে, ক্লায়েন্ট প্রাইভেসি থাকে এবং 0 অতিরিক্ত RTT লাগে।'
      },
      {
        q: 'How many round-trips (RTTs) does a full TLS 1.3 handshake require after the TCP 3-way handshake completes?',
        options: ['0 RTT', '1 RTT', '2 RTT', '3 RTT'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'TLS 1.2-এ লাগে 2 RTT, কিন্তু TLS 1.3 (RFC 8446) `ClientHello`-তেই ECDHE KeyShare পাঠিয়ে ==1 RTT==-তে হ্যান্ডশেক সম্পন্ন করে!'
      },
      {
        q: 'What security property guarantees that compromising a server’s long-term private key TODAY cannot decrypt TLS traffic recorded in the PAST?',
        options: ['Non-repudiation', 'Perfect Forward Secrecy (PFS)', 'Availability', 'Steganography'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==Perfect Forward Secrecy (PFS)== প্রতি সেশনে ক্ষণস্থায়ী (ephemeral) ECDHE কী তৈরি করে সেশন শেষে মুছে দেয় — তাই পুরনো ট্র্যাফিক ডিক্রিপ্ট করা যায় না!'
      },
      {
        q: 'Which key exchange mechanism was completely REMOVED from TLS 1.3?',
        options: ['ECDHE', 'DHE', 'Static RSA key transport', 'PSK with (EC)DHE'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Static RSA key transport-এ Forward Secrecy (PFS) ছিল না বলে TLS 1.3 থেকে ==Static RSA== সম্পূর্ণ বাদ দেওয়া হয়েছে (পাশাপাশি RC4, DES, MD5, SHA-1 ও CBC)।'
      },
      {
        q: 'Why should banks disable TLS 1.3 0-RTT (Early Data) on state-changing fund-transfer POST endpoints?',
        options: ['It disables TLS encryption', '0-RTT data is vulnerable to replay attacks', 'It only works over UDP port 53', 'It requires SHA-1 certificates'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'TLS 1.3-এর 0-RTT Early Data-তে ==replay attack== ঝুঁকি থাকে — তাই আর্থিক লেনদেনের মতো non-idempotent `POST` API-তে এটি বন্ধ রাখা হয়।'
      },
      {
        q: 'Which statement accurately distinguishes IPsec AH (Protocol 51) from ESP (Protocol 50)?',
        options: ['AH encrypts data; ESP does not', 'ESP provides encryption, authentication & integrity; AH provides authentication & integrity WITHOUT encryption', 'Both break NAT identically', 'AH is Layer 7; ESP is Layer 2'],
        ans: 1,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '==ESP (Proto 50)== এনক্রিপশন + অখণ্ডতা + প্রমাণীকরণ দেয় ও NAT-T (UDP 4500) সমর্থন করে; AH (Proto 51) এনক্রিপশন দেয় না এবং NAT ভেঙে দেয়!'
      },
      {
        q: 'In a Site-to-Site VPN connecting Dhaka head office and Chattogram branch routers, which IPsec mode hides the original internal private IP headers?',
        options: ['Transport Mode', 'Tunnel Mode', 'Loopback Mode', 'Promiscuous Mode'],
        ans: 1,
        tag: 'BCC',
        examTag: 'BCC',
        exp: '==IPsec Tunnel Mode== মূল সম্পূর্ণ IP প্যাকেট (হেডারসহ) এনক্রিপ্ট করে সামনে একটি নতুন Outer IP Header বসায় — ফলে অভ্যন্তরীণ প্রাইভেট IP গোপন থাকে।'
      },
      {
        q: 'Which modern VPN protocol uses ChaCha20-Poly1305 and Curve25519 with a tiny (~4,000-line) kernel-space codebase for very high speed?',
        options: ['PPTP', 'L2TP without IPsec', 'WireGuard', 'Telnet'],
        ans: 2,
        tag: 'BCC',
        examTag: 'BCC',
        exp: '==WireGuard== আধুনিক cryptography (`ChaCha20-Poly1305`, `Curve25519`) ও অতি ছোট কোডবেস ব্যবহার করে দ্রুত ও সহজে অডিটযোগ্য VPN তৈরি করে।'
      },
      {
        q: 'In Kerberos v5, which KDC component validates the initial user login and issues the Ticket Granting Ticket (TGT)?',
        options: ['TGS (Ticket Granting Server)', 'AS (Authentication Server)', 'CRL Responder', 'DNS Resolver'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'KDC-এর ==Authentication Server (AS)== প্রাথমিক পরিচয় যাচাই করে **TGT** ইস্যু করে; এরপর **TGS** সেই TGT দেখে নির্দিষ্ট সার্ভিসের Service Ticket দেয়।'
      },
      {
        q: 'Why does Kerberos require strict NTP clock synchronization (typically within ±5 minutes) across clients and servers?',
        options: ['To compress TCP headers', 'To validate timestamps and prevent replay attacks', 'To assign dynamic IPv4 addresses', 'To rotate Root CA certificates'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'Kerberos authenticator-এ থাকা **Timestamp** যাচাই করে ==replay attack== প্রতিরোধ করে — তাই ±5 মিনিটের বেশি ঘড়ির পার্থক্য হলে লগইন ব্যর্থ হয়।'
      },
      {
        q: 'What is the fundamental difference between OAuth 2.0 and OpenID Connect (OIDC)?',
        options: ['OAuth 2.0 is XML; OIDC is binary', 'OAuth 2.0 handles Authorization (Access Token); OIDC adds an Authentication layer (ID Token JWT)', 'OIDC replaces TLS', 'OAuth 2.0 is only for LAN printers'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==OAuth 2.0== অনুমোদনের (Authorization) প্রোটোকল; এর ওপরে প্রমাণীকরণ (Authentication) ও **JWT ID Token** যোগ করলেই তৈরি হয় **OpenID Connect (OIDC)**।'
      },
      {
        q: 'Which OAuth 2.0 grant flow is mandatory best practice for modern mobile apps and browser SPAs?',
        options: ['Implicit Flow', 'Resource Owner Password Credentials', 'Authorization Code Flow with PKCE', 'Basic Auth in URL query string'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==Authorization Code Flow + PKCE== কোড ইন্টারসেপশন ঠেকায় বলে মোবাইল ও SPA-র জন্য বর্তমানে একমাত্র সুপারিশকৃত মানক।'
      },
      {
        q: 'Which Web SSO standard conveys signed identity assertions primarily in XML format between an Identity Provider (IdP) and Service Provider (SP)?',
        options: ['SAML 2.0', 'ICMPv6', 'SNMPv3', 'BGP-4'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==SAML 2.0== এন্টারপ্রাইজ Web SSO-এর জন্য **signed XML assertion** ব্যবহার করে; বিপরীতে OIDC ব্যবহার করে JSON/JWT।'
      },
      {
        q: 'Why must developers never place sensitive secrets such as passwords or account PINs inside a standard JWS-signed JWT payload?',
        options: ['JWTs expire after 1 second', 'A standard signed JWT payload is only Base64URL-encoded, NOT encrypted', 'JWTs are restricted to 8 bytes', 'Browsers reject JSON objects'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'স্বাক্ষরিত JWT (JWS) কেবল অখণ্ডতা প্রমাণ করে — তার payload ==Base64URL-encoded==, এনক্রিপ্টেড নয়! তাই যে কেউ সহজেই decode করে পড়তে পারে।'
      },
      {
        q: 'Which combination represents TRUE Multi-Factor Authentication (MFA)?',
        options: ['Password + Security Question', 'Two different passwords', 'Password + TOTP Authenticator App Code', 'Username + Birth Date'],
        ans: 2,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: 'সত্যিকারের MFA-তে দুটি ভিন্ন ফ্যাক্টর লাগে: ==Password (Something you know) + TOTP App (Something you have)==। একই ধরনের দুটি তথ্য MFA নয়!'
      },
      {
        q: 'Which password hashing strategy provides the strongest modern defense against both rainbow tables and GPU brute-force attacks?',
        options: ['Unsalted MD5', 'SHA-256 with a fixed global pepper only', 'Argon2id (or bcrypt) with a unique per-user random salt', 'Base64 encoding twice'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'প্রতিটি ব্যবহারকারীর আলাদা **random salt** (rainbow table আটকায়) এবং ধীর, memory-hard ==Argon2id / bcrypt== (GPU brute-force ধীর করে) হলো আধুনিক মানক।'
      },
      {
        q: 'What is the entropy (in bits) of an 8-character password chosen uniformly from 64 possible characters?',
        options: ['32 bits', '48 bits', '56 bits', '64 bits'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সূত্র: `H = L · log₂(N) = 8 × log₂(64) = 8 × 6 =` ==48 bits==।'
      },
      {
        q: 'Why was the legacy Wi-Fi security protocol WEP trivially cracked within minutes?',
        options: ['It used 256-bit AES keys', 'It relied on RC4 with a tiny reused 24-bit IV and weak CRC-32 check', 'It enforced Protected Management Frames', 'It required RADIUS certificates'],
        ans: 1,
        tag: 'BCC',
        examTag: 'BCC',
        exp: 'WEP-এ ==24-bit IV== বারবার পুনরাবৃত্তি ঘটে এবং RC4 + CRC-32 মৌলিকভাবে দুর্বল বলে সহজেই কী পুনরুদ্ধার করা যায়!'
      },
      {
        q: 'What key improvement does WPA3-Personal introduce over WPA2-PSK to defeat offline dictionary attacks?',
        options: ['Replacing AES with RC4', 'Simultaneous Authentication of Equals (SAE / Dragonfly) + mandatory PMF', 'Removing all encryption keys', 'Reducing password length to 4 digits'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'WPA3-Personal-এ ==SAE (Dragonfly)== ব্যবহার করায় offline dictionary attack অসম্ভব হয় এবং Forward Secrecy ও **PMF (802.11w)** বাধ্যতামূলক থাকে!'
      }
    ],
    written: [
      {
        q: 'Explain the X.509 PKI Chain of Trust (Root CA, Intermediate CA, Leaf Cert). Compare CRL, OCSP, and OCSP Stapling in terms of latency, bandwidth, privacy, and CA load.',
        marks: '10 Marks • BB AP',
        diagram: 'fig-net-tls-pki',
        framework: '1) X.509 key fields (no private key!) -> 2) 3-tier CA chain & validation steps -> 3) CRL vs OCSP vs OCSP Stapling comparison.',
        modelAnswer: `1. X.509 Certificate & 3-Tier Chain of Trust (Fig. NT8.1b):
• An **X.509 certificate** binds a server identity (Subject/SAN) to its **Public Key** (never Private Key!), signed by a trusted CA with validity dates and serial number.
• **Root CA** (self-signed, kept offline, pre-loaded in OS/browser Trust Store) signs **Intermediate CA**; Intermediate CA signs the **Leaf (Server) Certificate**. Compromise of an Intermediate allows revocation without replacing every Root trust store.
• Client validation checks: (a) signature chain up to trusted Root, (b) validity window, (c) hostname matches SAN, and (d) certificate is **not revoked**.

2. Revocation Mechanisms Comparison:
• **CRL (Certificate Revocation List):** CA publishes a signed list of revoked serial numbers. *Drawbacks:* grows large (high bandwidth/latency) and updates periodically (staleness gap).
• **OCSP (Online Certificate Status Protocol):** Client queries CA responder for one certificate’s real-time status (\`good\`/\`revoked\`). *Drawbacks:* adds extra RTT latency, puts heavy load on CA, and reveals browsing destinations to CA (privacy concern).
• **OCSP Stapling (Best Practice):** The **web server itself** caches a fresh CA-signed, timestamped OCSP response and attaches ("staples") it inside the TLS handshake. Result: ==0 extra RTT, huge CA load reduction, and full client privacy!==`
      },
      {
        q: 'Contrast TLS 1.2 and TLS 1.3 across handshake round-trips, cipher suites, Perfect Forward Secrecy (PFS), and legacy protocol removals. Show the exact RTT calculation for RTT = 40 ms.',
        marks: '10 Marks • BUET CSE',
        diagram: 'fig-net-tls-pki',
        framework: '1) Ordered message comparison (2-RTT vs 1-RTT) -> 2) ECDHE PFS & AEAD-only ciphers -> 3) Removed weak algorithms + 0-RTT replay caveat -> 4) Numerical RTT calculation.',
        modelAnswer: `1. Handshake Comparison (Fig. NT8.1a):
• **TLS 1.2 (2-RTT):** After TCP 3-way handshake, requires 2 round-trips (\`ClientHello\` → \`ServerHello/Cert/KeyExchange\` → \`ClientKeyExchange/Finished\` → \`Server Finished\`).
• **TLS 1.3 (1-RTT, RFC 8446):** Client embeds its **ECDHE KeyShare** directly inside \`ClientHello\`. Server responds with \`ServerHello + KeyShare + Encrypted Cert + Finished\` in 1 flight, cutting handshake latency in half!

2. Key Cryptographic Upgrades in TLS 1.3:
• **Mandatory PFS:** Only ephemeral **ECDHE/DHE** key agreement is allowed — compromising the long-term server private key later cannot decrypt past sessions.
• **AEAD-Only Ciphers:** Standardized on \`AES-128-GCM\`, \`AES-256-GCM\`, and \`ChaCha20-Poly1305\`.
• **Removed Weak Features:** Eliminates Static RSA key transport, RC4, DES/3DES, MD5, SHA-1, CBC mode, renegotiation, and compression.
• **0-RTT Caveat:** PSK resumption sends early data in 0 RTT but is vulnerable to **replay attacks** — disable on financial \`POST\` APIs!

3. Numerical Latency (RTT = 40 ms, TCP = 40 ms):
• **TLS 1.2:** Handshake = \`2 × 40 = 80 ms\`; TCP+TLS = \`120 ms\`; TTFB = ==160 ms==.
• **TLS 1.3:** Handshake = \`1 × 40 = 40 ms\`; TCP+TLS = \`80 ms\`; TTFB = ==120 ms== (==50% faster handshake==, 33.3% faster TCP+TLS!).`
      },
      {
        q: 'Compare IPsec AH vs ESP and Transport vs Tunnel mode. Explain why a bank uses IPsec ESP Tunnel Mode (or WireGuard) for branch-to-HQ connectivity, and compute the total packet size for a 1,400 B inner IPv4 packet under AES-CBC + 16 B ICV.',
        marks: '10 Marks • BTCL / BCC',
        framework: '1) AH vs ESP table/points (encryption & NAT) -> 2) Transport vs Tunnel mode encapsulation -> 3) IKEv2/SA/SPI role & WireGuard comparison -> 4) Exact packet overhead math.',
        modelAnswer: `1. AH vs ESP:
• **AH (IP Protocol 51):** Provides integrity, authentication, and anti-replay (covering immutable outer IP header fields), but **NO encryption** and **breaks NAT**.
• **ESP (IP Protocol 50):** Provides **encryption + integrity + authentication + anti-replay**, and works through NAT via **NAT-Traversal (UDP 4500)**.

2. Transport Mode vs Tunnel Mode:
• **Transport Mode:** Keeps original IP header intact and protects only the payload (host-to-host).
• **Tunnel Mode:** Encrypts the **entire original IP packet (header + payload)** and prepends a **new Outer IP header** — ideal for **Site-to-Site branch-to-HQ VPNs**, hiding internal RFC 1918 branch IPs!
• **IKEv2 (UDP 500/4500)** negotiates keys & establishes unidirectional **Security Associations (SA)** indexed by 32-bit **SPI**. Modern **WireGuard** offers an agile alternative (~4,000 LoC, \`ChaCha20-Poly1305\`).

3. Tunnel Mode Packet Size Calculation:
• Unpadded inner + PadLen(1) + NextHdr(1) = \`1,400 + 2 = 1,402 B\`
• AES-16B alignment: \`⌈1,402 / 16⌉ × 16 = 88 × 16 = 1,408 B\` (6 B pad)
• Total = \`OuterIP(20) + ESP(8) + IV(16) + 1,408 + ICV(16)\` = ==1,468 bytes== (68 B overhead — fits in 1,500 B MTU!).`
      },
      {
        q: 'Distinguish between OAuth 2.0, OpenID Connect (OIDC), and SAML 2.0. Describe a secure authentication & session architecture for a Digital Banking Mobile App covering PKCE, JWT handling, MFA/TOTP, and Argon2id password storage.',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) OAuth 2.0 (AuthZ) vs OIDC (AuthN JSON/JWT) vs SAML 2.0 (XML SSO) -> 2) Mobile login flow with Auth Code + PKCE -> 3) MFA/TOTP & Argon2id/bcrypt salted hashing -> 4) JWT safety rules.',
        modelAnswer: `1. OAuth 2.0 vs OIDC vs SAML 2.0:
• **OAuth 2.0:** Delegated **Authorization** framework issuing scoped **Access Tokens** so apps access APIs without handling passwords.
• **OpenID Connect (OIDC):** **Authentication** layer built on OAuth 2.0 returning a signed **JSON/JWT ID Token** — ideal for mobile & modern SPAs.
• **SAML 2.0:** **XML-based** enterprise Web SSO exchanging signed assertions between IdP and SP (common in corporate back-office portals).

2. Secure Mobile Banking Architecture:
• **Login Flow:** Use **Authorization Code Flow + PKCE** over **TLS 1.3** (with certificate pinning where appropriate). Short-lived access tokens (5–15 min) + rotating refresh tokens stored in OS Keychain/Keystore.
• **JWT Safety:** Never place passwords/PINs in a JWS payload (it is Base64URL-encoded, not encrypted!). Always verify signature algorithm (reject \`none\`), \`iss\`, \`aud\`, and \`exp\`.
• **MFA / Step-Up Auth:** Require **TOTP (RFC 6238, 30 s step)** or **FIDO2/Passkey** for new-device logins and high-value transfers, paired with strict rate limiting (e.g., 5-attempt lockout).
• **Password Storage:** Hash passwords using **\`Argon2id\`** (or \`bcrypt\`) with a **unique ≥128-bit random salt per user** — defeating both rainbow tables and GPU brute-force attacks!`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: Cyber Attacks, OWASP Top 10, Firewalls & Bangladesh Bank ICT
  // =========================================================================
  {
    id: 'it-net-ch9-cyberattacks-owasp-firewalls',
    title: 'Chapter 9: Cyber Attacks, OWASP Top 10, Firewalls & Bangladesh Bank ICT Security',
    textbook: 'Stallings (Network Security Essentials) • OWASP Top 10 (Defensive Guide) • NIST Cybersecurity Framework • Bangladesh Bank ICT Security Guidelines • BB AP / Bank IT',
    basicsBn: 'নিরাপত্তা বুঝতে হলে প্রতিরক্ষামূলক দৃষ্টিভঙ্গিতে জানতে হয় নেটওয়ার্ক ও ওয়েব অ্যাপ্লিকেশন কোন কোন প্রধান ঝুঁকির মুখোমুখি হয় এবং প্রতিটির স্থাপত্যগত সমাধান (countermeasure) কী। আধুনিক ব্যাংকিং ও সরকারি IT অবকাঠামোতে কোনো একক ফায়ারওয়াল যথেষ্ট নয় — দরকার বহুস্তরীয় Defense-in-Depth (ফায়ারওয়াল, DMZ, WAF, IDS/IPS, SIEM/SOC এবং নিরাপদ কোডিং)! এই অধ্যায়ে আমরা সম্পূর্ণ conceptual ও defensive দৃষ্টিভঙ্গিতে Passive বনাম Active হুমকি, প্রধান Network-layer হুমকি (ARP Spoofing, DNS Poisoning, SYN Flood, Amplification, BGP Hijacking ও প্রতিটির প্রতিরোধ), OWASP Top 10 ওয়েব নিরাপত্তা ঝুঁকি ও নিরাপদ কোডিং সমাধান (Parameterized Queries, CSP, SameSite, Allowlists), Defense-in-Depth উপাদানসমূহ, Quantitative Risk Math (SLE/ALE/ROSI) ও IDS Base-Rate Bayes বিশ্লেষণ, এবং Bangladesh Bank ICT Security Guidelines-এর মূল স্তম্ভগুলো আয়ত্ত করব।',
    sections: [
      {
        heading: 'Passive vs Active Threats & Core Network-Layer Threats (Defensive View)',
        body: 'তথ্য নিরাপত্তা বিশ্লেষণে হুমকিগুলোকে মূলত দুটি বড় শ্রেণিতে ভাগ করা হয় — Passive (গোপনীয়তা ভাঙা, ডেটা পরিবর্তন নয়) এবং Active (ডেটা বা প্রাপ্যতা ব্যাহত করা)। নিচে প্রধান নেটওয়ার্ক ঝুঁকি ও তাদের স্থাপত্যগত প্রতিরোধ দেখানো হলো।',
        bullets: [
          'Passive বনাম Active: **Passive threats** (Eavesdropping, Traffic Analysis) ডেটা পরিবর্তন করে না বলে শনাক্ত করা কঠিন — সমাধান হলো শক্তিশালী **Encryption (TLS/IPsec)** ও traffic padding। **Active threats** (Masquerade, Replay, Modification, DoS/DDoS) শনাক্ত করা যায়, তবে প্রতিরোধে **Authentication, Integrity, Timestamps ও Rate Limiting** লাগে।',
          '**ARP Spoofing (Layer 2):** LAN-এ ভুয়া ARP ম্যাপিং ছড়িয়ে ট্র্যাফিক ভিন্ন হোস্টের দিকে ঘোরানোর ঝুঁকি। *প্রতিরোধ:* ম্যানেজড সুইচে **DAI (Dynamic ARP Inspection)**, DHCP Snooping, Static ARP entries ও **802.1X** port authentication।',
          '**DNS Cache Poisoning (Layer 7):** রিকার্সিভ রিজলভারের ক্যাশে ভুয়া ডোমেইন-টু-IP ম্যাপিং ঢোকানোর ঝুঁকি। *প্রতিরোধ:* **DNSSEC** (ডিজিটাল সিগনেচার যাচাই), source-port randomization এবং বিশ্বস্ত encrypted resolver (**DoT/DoH**)।',
          '**SYN Flood DDoS (Layer 4):** TCP 3-way handshake অসম্পূর্ণ রেখে সার্ভারের half-open backlog queue পূর্ণ করার প্রচেষ্টা। *প্রতিরোধ:* **SYN Cookies** (হ্যান্ডশেক শেষ না হওয়া পর্যন্ত কোনো মেমোরি বরাদ্দ না করা!), rate limiting এবং DDoS scrubbing/CDN।',
          '**Smurf / UDP Amplification (Volumetric DDoS):** ছোট অনুরোধের বিপরীতে অনেক বড় উত্তর দেয় এমন খোলা সার্ভিস (যেমন open DNS/NTP) ব্যবহার করে ভিক্টিমের ব্যান্ডউইথ ডুবিয়ে দেওয়া। *প্রতিরোধ:* **BCP 38** (ISP ingress/egress IP spoofing filtering), open resolver বন্ধ করা ও anycast scrubbing।',
          '**BGP Hijacking (Inter-Domain Routing):** কোনো Autonomous System (AS) ভুল বা অননুমোদিতভাবে অন্যের IP prefix প্রচার করে ট্র্যাফিক ঘোরানো। *প্রতিরোধ:* **RPKI (Resource Public Key Infrastructure)** ও Route Origin Validation (ROV) + prefix filtering।'
        ]
      },
      {
        heading: 'OWASP Top 10: High-Level Web Vulnerability Categories & Secure Defenses',
        body: 'ওয়েব ও মোবাইল ব্যাংকিং API-তে অধিকাংশ ডেটা লঙ্ঘন ঘটে ইনপুট ভ্যালিডেশন, অনুমোদন বা সেশন ব্যবস্থাপনার দুর্বলতা থেকে। নিচে OWASP-এর প্রধান ঝুঁকিগুলো ও তাদের প্রমাণিত প্রতিরক্ষামূলক কোডিং নিয়ম সংক্ষেপে দেওয়া হলো (কোনো এক্সপ্লয়েট উদাহরণ ছাড়া)।',
        bullets: [
          '**SQL Injection (Injection Category):** ব্যবহারকারীর অযাচাইকৃত ইনপুটকে SQL কোড ও ডেটার মাঝে আলাদা না করে একসাথে জুড়ে দিলে ডেটাবেস কমান্ডের কাঠামো বদলে যেতে পারে। *প্রতিরোধ:* সর্বদা **Parameterized Queries / Prepared Statements** (ORM safe binding), ইনপুট allowlist ভ্যালিডেশন এবং **Least-Privilege DB account**!',
          '**Cross-Site Scripting — XSS (Stored, Reflected, DOM):** অবিশ্বস্ত টেক্সটকে ব্রাউজারে নিরাপদে এনকোড না করে দেখালে ভিক্টিমের ব্রাউজারে অননুমোদিত স্ক্রিপ্ট চলার ঝুঁকি তৈরি হয়। *প্রতিরোধ:* **Context-aware Output Encoding**, কঠোর **Content Security Policy (CSP)**, ও সেশন কুকিতে **`HttpOnly` + `Secure`** ফ্ল্যাগ।',
          '**CSRF (Cross-Site Request Forgery):** ব্যবহারকারীর বৈধ ব্রাউজার সেশন কুকি স্বয়ংক্রিয়ভাবে পাঠিয়ে অন্য কোনো সাইট থেকে অনাকাঙ্ক্ষিত অ্যাকশন চালানোর ঝুঁকি। *প্রতিরোধ:* **`SameSite=Lax/Strict`** কুকি অ্যাট্রিবিউট, ক্রিপ্টোগ্রাফিকভাবে নিরাপদ **Anti-CSRF Synchronizer Token** এবং সংবেদনশীল অ্যাকশনে **re-authentication / MFA**!',
          '**IDOR / Broken Access Control:** URL বা API প্যারামিটারের অবজেক্ট আইডি বদলে দিলে সার্ভার যদি মালিকানা যাচাই না করে, তবে অন্য গ্রাহকের রেকর্ড দেখা যেতে পারে। *প্রতিরোধ:* প্রতিটি এন্ডপয়েন্টে **Server-side Object-Level Authorization check**, অ-অনুমেয় **UUID** ব্যবহার এবং deny-by-default নীতি।',
          '**SSRF (Server-Side Request Forgery):** ব্যবহারকারীর দেওয়া URL-এ সার্ভার নিজেই রিকোয়েস্ট পাঠালে অভ্যন্তরীণ প্রাইভেট নেটওয়ার্ক বা ক্লাউড মেটাডেটা সার্ভিস ঝুঁকিতে পড়ে। *প্রতিরোধ:* **Strict domain/IP Allowlist**, egress firewall ব্লক এবং ক্লাউড মেটাডেটাতে **IMDSv2 (session token)** বাধ্যতামূলক করা।',
          '**XXE ও Insecure Deserialization:** XML parser-এ বাহ্যিক entity প্রক্রিয়াকরণ বন্ধ না থাকলে ফাইল/নেটওয়ার্ক লিক (**XXE**) হয়; আর অবিশ্বস্ত বাইনারি অবজেক্ট deserialize করলে কোড এক্সিকিউশন ঝুঁকি তৈরি হয়। *প্রতিরোধ:* XML **DTD/External Entities সম্পূর্ণ নিষ্ক্রিয়**, আধুনিক **JSON + strict schema validation**, এবং প্রয়োজনে ডেটাতে **HMAC integrity signature**।'
        ]
      },
      {
        heading: 'Malware, Ransomware Lifecycle & Endpoint Resilience',
        body: 'ব্যাংক ও সরকারি সংস্থায় র‍্যানসমওয়্যার ও ম্যালওয়্যার কেবল সফটওয়্যার ত্রুটি নয় — এটি একটি সম্পূর্ণ ব্যবসায়িক ধারাবাহিকতার (Business Continuity) ঝুঁকি। তাই প্রতিরোধ, শনাক্তকরণ ও দ্রুত পুনরুদ্ধার — এই তিন স্তরেই প্রস্তুতি দরকার।',
        bullets: [
          'প্রধান ম্যালওয়্যার শ্রেণি: **Virus** (হোস্ট ফাইলের সাথে যুক্ত হয়ে ছড়ায়), **Worm** (নিজে নিজে নেটওয়ার্কে ছড়ায়, হোস্ট ফাইল লাগে না), **Trojan** (বৈধ সফটওয়্যারের ছদ্মবেশে ঢোকে), **Spyware/Keylogger** (গোপনে তথ্য সংগ্রহ করে), এবং **Rootkit** (OS স্তরে নিজের উপস্থিতি লুকায়)।',
          '**Ransomware:** গুরুত্বপূর্ণ ফাইল বা ব্যাকআপ এনক্রিপ্ট করে সেবা অচল করে দেয় এবং মুক্তিপণ দাবি করে। আধুনিক প্রতিরোধের মূল চাবিকাঠি হলো **অপরিবর্তনীয় (immutable) ও অফলাইন ব্যাকআপ**, দ্রুত পুনরুদ্ধার ড্রিল এবং নেটওয়ার্ক সেগমেন্টেশন।',
          'উচ্চ-স্তরীয় নিরাপত্তা ফ্রেমওয়ার্ক ম্যাপিং: NIST/ATT&CK-এর মতো ফ্রেমওয়ার্কে ম্যালওয়্যার আচরণকে সাধারণত ২–৩টি বৃহৎ ধাপে দেখা হয় — যেমন **Initial Access** (ফিশিং/অনিরাপদ এক্সপোজার), **Lateral Movement** (অভ্যন্তরীণ বিস্তার), ও **Impact** (সেবা ব্যাহত/এনক্রিপশন)।',
          'Endpoint Defense (EDR & Patching): পুরনো অ্যান্টিভাইরাসের (signature-only) বদলে আচরণ-ভিত্তিক **EDR (Endpoint Detection & Response)**, নিয়মিত **OS/Application Patching**, এবং **Application Allowlisting** ব্যবহার করা উচিত।',
          'User & Identity Hygiene: কর্মীদের জন্য নিয়মিত **Security Awareness Training** (ফিশিং প্রতিরোধ), স্থানীয় অ্যাডমিন অধিকার বাতিল (**Least Privilege**) এবং RDP/প্রশাসনিক পোর্ট সরাসরি ইন্টারনেটে বন্ধ রাখা।',
          'Incident Response ৫ ধাপ (NIST): **Preparation → Detection & Analysis → Containment → Eradication & Recovery → Post-Incident Lessons Learned** (প্রথম লক্ষ্য হলো সংক্রমিত অংশ দ্রুত নেটওয়ার্ক থেকে বিচ্ছিন্ন করা!)।'
        ]
      },
      {
        heading: 'Defense-in-Depth Architecture: Firewalls, DMZ, IDS/IPS, WAF & Honeypots',
        body: 'Defense-in-Depth (স্তরভিত্তিক প্রতিরক্ষা) নিশ্চিত করে যে একটি স্তর ব্যর্থ হলেও পরবর্তী স্তরটি সিস্টেমকে রক্ষা করবে। Fig. NT9.1a-এ একটি আদর্শ ব্যাংকিং DMZ (Screened Subnet) আর্কিটেকচার দেখানো হয়েছে।',
        diagram: 'fig-net-firewall-cloud',
        bullets: [
          '**Packet Filter (Stateless) বনাম Stateful Firewall:** Stateless কেবল প্রতি প্যাকেটের IP/Port/Protocol নিয়ম দেখে (দ্রুত, কিন্তু সেশনের অবস্থা মনে রাখে না)। **Stateful Inspection** সেশন টেবিলে চালু সংযোগ ট্র্যাক করে — কেবল বৈধ ফিরতি প্যাকেটকেই ঢুকতে দেয়!',
          '**Application Proxy বনাম NGFW:** Proxy Firewall সম্পূর্ণ TCP সংযোগ terminate করে Layer 7 প্রোটোকল যাচাই করে। **NGFW (Next-Generation Firewall)** stateful inspection-এর সাথে **DPI (Deep Packet Inspection), App-ID, TLS inspection ও সমন্বিত IPS** যুক্ত করে।',
          '**DMZ (Demilitarized Zone / Screened Subnet):** ইন্টারনেট-মুখী সার্ভারগুলোকে (Web/Reverse Proxy, Mail Relay, Public DNS) **External Firewall ও Internal Firewall**-এর মাঝখানে আলাদা নেটওয়ার্কে রাখা হয়। এতে ওয়েব সার্ভার ঝুঁকিতে পড়লেও **অভ্যন্তরীণ Core Banking DB সরাসরি উন্মুক্ত হয় না!**',
          '**IDS বনাম IPS:** **IDS (Intrusion Detection System)** ট্র্যাফিকের কপি (SPAN/TAP) পর্যবেক্ষণ করে **নিষ্ক্রিয়ভাবে সতর্কবার্তা (Alert)** দেয় (latency যোগ করে না)। **IPS (Intrusion Prevention System)** ট্র্যাফিকের মূল পথে (**inline**) বসে সন্দেহজনক প্যাকেট **সক্রিয়ভাবে ব্লক** করে! (উভয়েই **Signature-based** পরিচিত প্যাটার্ন ও **Anomaly-based** অসঙ্গতি শনাক্ত করে।)',
          '**WAF (Web Application Firewall):** সাধারণ L3/L4 ফায়ারওয়াল HTTPS/port 443-এর ভেতরের ওয়েব অ্যাপ ত্রুটি (SQLi/XSS/CSRF) বুঝতে পারে না — **WAF** Layer 7 HTTP অনুরোধ বিশ্লেষণ করে OWASP-ধরনের ঝুঁকি আটকায় এবং রেট-লিমিটিং দেয়।',
          '**Honeypot ও Deception:** প্রকৃত ডেটা ছাড়া ইচ্ছাকৃতভাবে সাজানো ফাঁদ সার্ভার — কোনো বৈধ ব্যবহারকারীর সেখানে যাওয়ার কথা নয়, তাই যেকোনো সংযোগই দ্রুত **early-warning alert** দেয় (প্রতারকের প্রবৃত্তি বুঝতে সহায়ক, তবে production নেটওয়ার্ক থেকে কঠোরভাবে বিচ্ছিন্ন রাখতে হয়)।'
        ]
      },
      {
        heading: 'SIEM, SOC Operations, Quantitative Risk & Base-Rate Fallacy',
        body: 'আধুনিক সিকিউরিটি অপারেশনস সেন্টার (SOC) ও SIEM (Security Information and Event Management) প্ল্যাটফর্ম পুরো প্রতিষ্ঠানের লগ একত্রিত করে রিয়েল-টাইমে নিরাপত্তা সিদ্ধান্ত নেয় — যেখানে ঝুঁকির আর্থিক হিসাব (ALE) ও অ্যালার্টের নির্ভুলতা (Bayes) জানা জরুরি।',
        bullets: [
          '**SIEM & SOC মূল ভূমিকা:** ফায়ারওয়াল, সার্ভার, IAM ও WAF থেকে কেন্দ্রীয়ভাবে লগ সংগ্রহ, স্বাভাবিকীকরণ (normalization), **correlation alert** তৈরি, দীর্ঘমেয়াদি **immutable audit trail** সংরক্ষণ ও SOC অ্যানালিস্টদের মাধ্যমে ঘটনা তদন্ত পরিচালনা।',
          'Alert Fatigue ও Base-Rate Fallacy: নেটওয়ার্কে প্রকৃত আক্রমণের সংখ্যা খুব কম হলে `99%` নির্ভুল IDS-ও বেশিরভাগ **False Positive** অ্যালার্ট তৈরি করে! তাই Bayes উপপাদ্য দিয়ে **Precision (`P(Attack ∣ Alert)`)** হিসাব ও অ্যালার্ট টিউনিং অপরিহার্য।',
          'Quantitative Risk (SLE / ALE): **AV** (Asset Value) × **EF** (Exposure Factor) = **SLE** (Single Loss Expectancy)। বার্ষিক প্রত্যাশিত ক্ষতি **`ALE = SLE × ARO`** (Annualized Rate of Occurrence)। নিয়ন্ত্রণ বসানোর **ROSI** ধনাত্মক হলেই বিনিয়োগ আর্থিকভাবে যুক্তিযুক্ত!',
          'Qualitative vs Quantitative Risk: Qualitative মূল্যায়ন দ্রুত (Low/Medium/High হিটম্যাপ), কিন্তু বোর্ড বাজেট অনুমোদনের জন্য **Quantitative (ALE/ROSI)** নির্ভরযোগ্য আর্থিক যুক্তি দেয়।',
          '4টি Risk Treatment কৌশল: **(১) Mitigate/Reduce** (কন্ট্রোল বসানো), **(২) Transfer/Share** (সাইবার ইন্স্যুরেন্স), **(৩) Avoid** (ঝুঁকিপূর্ণ সেবা বন্ধ করা), এবং **(৪) Accept** (কম ঝুঁকি বুঝে মেনে নেওয়া — Residual Risk)।',
          'Threat Hunting ও MTTD/MTTR: পরিপক্ব SOC-এর মূল KPI হলো **MTTD (Mean Time to Detect)** ও **MTTR (Mean Time to Respond/Contain)** যত দ্রুত সম্ভব কমানো।'
        ]
      },
      {
        heading: 'Bangladesh Bank ICT Security Guidelines (Core Pillars for Scheduled Banks)',
        body: 'বাংলাদেশ ব্যাংক (BB) কর্তৃক জারিকৃত "Guideline on ICT Security for Banks and NBFIs" প্রতিটি BB AP ও Combined Bank IT লিখিত ও ভাইভা পরীক্ষার জন্য অত্যন্ত গুরুত্বপূর্ণ। এর প্রধান স্তম্ভগুলো নিচে সংক্ষেপে সাজানো হলো।',
        bullets: [
          'Governance ও Risk Management: বোর্ড-অনুমোদিত **ICT Security Policy**, নিবেদিত **CISO** ও স্বতন্ত্র **ICT Risk Management Unit**, এবং **Segregation of Duties** (যে ডেভেলপার কোড লেখে সে নিজে প্রোডাকশনে ডেপ্লয় বা DB অ্যাডমিন হতে পারবে না!)।',
          'Access Control & IAM: **Least Privilege**, **Need-to-Know**, প্রশাসনিক ও রিমোট এক্সেসে বাধ্যতামূলক **MFA**, নিয়মিত **User Access Review** এবং চাকরি ছাড়লে বা বদলি হলে তাৎক্ষণিক **de-provisioning**।',
          'Network Segmentation & Perimeter: Core Banking (CBS), DMZ, ATM/Card Switch, অফিস LAN এবং টেস্ট পরিবেশকে **VLAN ও Firewall** দিয়ে কঠোরভাবে পৃথক রাখা; অপ্রয়োজনীয় পোর্ট/সার্ভিস বন্ধ করা ও নিরাপদ Wi-Fi (WPA2/WPA3-Enterprise)।',
          'Application, VA/PT & Encryption: ডেটা **at-rest ও in-transit** এনক্রিপশন (TLS 1.2+/1.3, AES-256), নিরাপদ SDLC, নিয়মিত **Vulnerability Assessment (VA) ও Penetration Testing (PT)** এবং নির্ধারিত SLA-তে প্যাচিং।',
          'SOC, Logging & Incident Response: কেন্দ্রীয় **SIEM** ও **24×7 নিরাপত্তা পর্যবেক্ষণ**, সংরক্ষিত audit log (সুরক্ষিত সময়সীমা অনুযায়ী), এবং আনুষ্ঠানিক **Incident Response Plan** + BB-কে সময়মতো রিপোর্টিং।',
          'BCP, DRP ও Backup Resilience: নিয়মিত **BCP/DR ড্রিল** (বছরে অন্তত নির্ধারিত বার), **DC ও জিও-রিডান্ড্যান্ট DR সাইট** (নির্ধারিত RPO/RTO অনুযায়ী), এবং অফলাইন/ইমিউটেবল ব্যাকআপের **restoration test** (কেবল ব্যাকআপ নিলেই হবে না, রিস্টোর পরীক্ষা বাধ্যতামূলক!)।'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 9.1: Major Network-Layer Threats & Primary Architectural Defenses',
        headers: ['Threat Category', 'OSI Layer', 'Core Risk / Impact', 'Primary Defensive Countermeasure'],
        rows: [
          ['Passive Eavesdropping', 'L1–L7', 'Confidentiality loss / snooping', 'TLS 1.3, IPsec ESP, WPA3'],
          ['Traffic Analysis', 'L3–L4', 'Metadata / pattern leakage', 'VPN tunneling, padding, anonymity'],
          ['ARP Spoofing', 'L2 (LAN)', 'Traffic redirection / MITM', 'DAI, DHCP Snooping, Static ARP'],
          ['DNS Cache Poisoning', 'L7 (UDP 53)', 'Users sent to fake IP', 'DNSSEC, port randomization, DoH'],
          ['SYN Flood (DoS)', 'L4 (TCP)', 'Backlog queue exhaustion', 'SYN Cookies, rate limit, CDN'],
          ['UDP Amplification', 'L3–L4', 'Volumetric link saturation', 'BCP 38 egress filter, scrubbing'],
          ['Smurf / ICMP Flood', 'L3 (ICMP)', 'Broadcast amplification DoS', 'Disable directed broadcast, ACL'],
          ['BGP Hijacking', 'L3 (AS/AS)', 'Inter-domain route diversion', 'RPKI + Route Origin Validation'],
          ['MAC Flooding', 'L2 (Switch)', 'CAM table overflow → sniffing', 'Switch Port Security (max MAC)']
        ]
      },
      {
        title: 'Table 9.2: OWASP Top 10 Conceptual Risks & Mandatory Defensive Controls',
        headers: ['Web Risk Category', 'Primary Failure Cause', 'High-Level Business Impact', 'Key Engineering Defense'],
        rows: [
          ['SQL Injection', 'Unparameterized query building', 'Unauthorized DB read/alter', 'Prepared statements + least priv'],
          ['XSS (Stored/Refl/DOM)', 'Unencoded untrusted output', 'Browser session / UI hijacking', 'Output encoding + strict CSP'],
          ['CSRF', 'Ambient cookie auto-submission', 'Unintended state-changing action', 'SameSite cookie + CSRF token'],
          ['IDOR / Access Control', 'Missing server-side ownership', 'Cross-user data disclosure', 'AuthZ check per object + UUID'],
          ['SSRF', 'Unrestricted server URL fetch', 'Internal/metadata service probe', 'Domain allowlist + egress block'],
          ['XXE', 'External XML entities enabled', 'File/internal resource exposure', 'Disable DTD & external entities'],
          ['Insecure Deserial.', 'Untrusted object reconstruction', 'Application integrity compromise', 'JSON + strict schema validation'],
          ['Broken Auth / Session', 'Weak passwords / no MFA / reuse', 'Account takeover', 'Argon2id + MFA + short TTL'],
          ['Security Misconfig.', 'Default creds / open storage', 'Broad surface exposure', 'Hardening baseline + IaC scan']
        ]
      },
      {
        title: 'Table 9.3: Defense-in-Depth Perimeter & Monitoring Controls Comparison',
        headers: ['Control / Device', 'Inspection Layer', 'Placement / Mode', 'Primary Function', 'Key Limitation'],
        rows: [
          ['Stateless Packet Filter', 'L3–L4 headers', 'Inline router ACL', 'Fast IP/port/protocol allow-deny', 'No connection state awareness'],
          ['Stateful Firewall', 'L3–L4 + state tbl', 'Inline boundary', 'Tracks TCP/UDP active sessions', 'Blind to L7 app attacks'],
          ['Application Proxy FW', 'L7 full terminate', 'Inline gateway', 'Strict protocol inspection', 'Higher latency / lower scale'],
          ['NGFW', 'L3–L7 + DPI', 'Inline perimeter', 'App-ID, TLS inspect, built-in IPS', 'High cost & TLS CPU load'],
          ['DMZ (Screened Subnet)', 'Architecture zone', 'Between Ext & Int FW', 'Isolates public-facing servers', 'Needs tight east-west ACLs'],
          ['IDS (Sig. / Anomaly)', 'L3–L7 copy', 'Passive (SPAN / TAP)', 'Alerts on suspicious patterns', 'Cannot block inline!'],
          ['IPS (Sig. / Anomaly)', 'L3–L7 inline', 'Inline critical path', 'Actively drops matched traffic', 'False positive blocks valid ops'],
          ['WAF', 'L7 HTTP / API', 'In front of web apps', 'Mitigates OWASP web risks', 'Cannot fix bad auth logic alone'],
          ['SIEM / SOC Platform', 'Aggregated logs', 'Central collector', 'Correlation, alerting & forensics', 'Tuning needed (alert fatigue)']
        ]
      }
    ],
    formulas: [
      {
        name: 'Single Loss Expectancy (SLE)',
        eq: 'SLE = AV × EF',
        note: 'AV = Asset Value; EF = Exposure Factor (fraction of asset lost per incident, 0 to 1).'
      },
      {
        name: 'Annualized Loss Expectancy (ALE)',
        eq: 'ALE = SLE × ARO = AV × EF × ARO',
        note: 'ARO = Annualized Rate of Occurrence (e.g. once every 4 years → ARO = 0.25).'
      },
      {
        name: 'Return on Security Investment (ROSI)',
        eq: 'ROSI = [[ALE_before − ALE_after − C_control|C_control]] × 100%',
        note: 'Positive ROSI (> 0%) proves the defensive control saves more money than it costs!'
      },
      {
        name: 'IDS Precision / Base-Rate Fallacy (Bayes’ Theorem)',
        eq: 'P(A ∣ +) = [[P(+ ∣ A) · P(A)|P(+ ∣ A) · P(A) + P(+ ∣ ¬A) · P(¬A)]]',
        note: 'A = actual attack, + = IDS alert; low base rate P(A) causes mostly false positives!'
      },
      {
        name: 'False Discovery Rate (Share of False Alerts)',
        eq: 'FDR = 1 − P(A ∣ +)',
        note: 'Fraction of total SOC alerts that turn out to be benign noise.'
      },
      {
        name: 'Volumetric Amplification Factor (Capacity Sizing)',
        eq: 'AF = [[Bytes_response|Bytes_request]],   Peak_Load = AF · R_ingress',
        note: 'Used defensively to size DDoS scrubbing capacity & justify BCP 38 filtering.'
      },
      {
        name: 'SYN Backlog Time-to-Fill (No SYN Cookies)',
        eq: 't_fill = [[Q_backlog|R_syn]],   R_sustain = [[Q_backlog|T_timeout]]',
        note: 'Q_backlog = half-open queue slots; SYN Cookies keep memory allocation at 0 until ACK!'
      },
      {
        name: 'Firewall Linear Rule-Scan Worst-Case Latency',
        eq: 't_fw = N_rules · t_per_rule',
        note: 'Shows why large ACLs need TCAM/state-table O(1) lookup at 10+ Gbps line rates.'
      },
      {
        name: 'Minimum Packet Inter-Arrival Budget (Line Rate)',
        eq: 't_budget = [[(L_pkt + 20) × 8|B_link]]',
        note: 'At 10 Gbps with 64 B Ethernet frames (+20 B preamble/IFG = 84 B): t_budget = 67.2 ns/pkt!'
      },
      {
        name: 'Security Control Risk Reduction Percentage',
        eq: 'RR = [[ALE_before − ALE_after|ALE_before]] × 100%',
        note: 'Measures effectiveness before factoring in annual control operating cost.'
      }
    ],
    workedExamples: [
      {
        title: 'Quantitative Risk Assessment: SLE, ALE & ROSI for a Bank Firewall/WAF',
        problem: 'A bank’s online portal is valued at `AV = 10,000,000 BDT` (1 crore). A single outage/breach causes `EF = 40%` damage, occurring roughly once every 4 years (`ARO = 0.25`). Deploying a managed WAF + DDoS shield costs `C = 300,000 BDT/year` and reduces `ARO` to `0.05` (once every 20 years). Compute `SLE`, `ALE_before`, `ALE_after`, net annual benefit, and `ROSI`.',
        steps: `Given Data:
AV = 10,000,000 BDT,  EF = 0.40,  ARO_before = 0.25,  ARO_after = 0.05,  C = 300,000 BDT/yr

Step 1 (SLE & ALE Before Control):
SLE = AV × EF = 10,000,000 × 0.40 = ==4,000,000 BDT==
ALE_before = SLE × ARO_before = 4,000,000 × 0.25 = ==1,000,000 BDT/yr==

Step 2 (ALE After Control):
ALE_after = SLE × ARO_after = 4,000,000 × 0.05 = ==200,000 BDT/yr==
Risk Reduction = 1,000,000 − 200,000 = 800,000 BDT/yr (80%)

Step 3 (Net Benefit & ROSI):
Net Benefit = 800,000 − 300,000 = ==500,000 BDT/yr==
ROSI = [[500,000|300,000]] × 100% = ==166.67%== (Strongly justified!)`,
        shortcut: 'SLE = AV × EF, তারপর ALE = SLE × ARO — ROSI সবসময় (বাঁচানো ক্ষতি − খরচ) / খরচ!'
      },
      {
        title: 'IDS Base-Rate Fallacy (Bayes’ Theorem Alert Accuracy)',
        problem: 'An IDS detects actual attacks with `99%` sensitivity (`P(+ ∣ A) = 0.99`) and raises false alarms on `1%` of benign traffic (`P(+ ∣ ¬A) = 0.01`). If only `0.1%` of network flows are actual attacks (`P(A) = 0.001`), find the probability that a randomly raised alert is a **TRUE attack** (`P(A ∣ +)`), and the share of false alerts.',
        steps: `Given Data:
P(+ ∣ A) = 0.99,  P(+ ∣ ¬A) = 0.01,  P(A) = 0.001,  P(¬A) = 0.999

Step 1 (Numerator & False Alert Rate per Flow):
True Alerts = 0.99 × 0.001 = 0.00099
False Alerts = 0.01 × 0.999 = 0.00999
Total Alerts P(+) = 0.00099 + 0.00999 = 0.01098

Step 2 (Posterior Probability via Bayes’ Theorem):
P(A ∣ +) = [[0.00099|0.01098]] = [[99|1,098]] = [[11|122]] ≈ ==0.0902 = 9.02%==

Step 3 (False Alert Share):
FDR = 1 − 0.0902 = ==90.98% false positives!==`,
        shortcut: '99% নির্ভুল IDS-ও যখন আসল আক্রমণ মাত্র 0.1%, তখন প্রতি ১১টি অ্যালার্টের ১০টিই ভুল (False Positive) — এটাই Base-Rate Fallacy!'
      },
      {
        title: 'Defensive DDoS Scrubbing Capacity from Amplification Factor',
        problem: 'An ISP models a worst-case volumetric reflection scenario where a small `60-byte` request elicits a `3,000-byte` response. If compromised external sources transmit `100 Mbps` of requests, compute (a) the Amplification Factor (`AF`), and (b) the resulting peak scrubbing capacity needed to keep the bank’s origin online.',
        steps: `Given Data:
Bytes_request = 60 B,  Bytes_response = 3,000 B,  R_ingress = 100 Mbps = 0.1 Gbps

Step 1 (Amplification Factor):
AF = [[Bytes_response|Bytes_request]] = [[3,000|60]] = ==50×==

Step 2 (Peak Volumetric Load for Capacity Planning):
Peak_Load = AF · R_ingress = 50 × 100 Mbps = ==5,000 Mbps = 5 Gbps==
(সমাধান: BCP 38 egress filtering + ন্যূনতম 10 Gbps+ cloud scrubbing/anycast headroom!)`,
        shortcut: 'উত্তরের আকার ÷ অনুরোধের আকার = Amplification Factor; একে ইনগ্রেস রেট দিয়ে গুণ করলেই প্রয়োজনীয় scrubbing ক্ষমতা পাওয়া যায়!'
      },
      {
        title: 'SYN Flood Backlog Saturation Rate & SYN Cookie Advantage',
        problem: 'A legacy web server (with SYN Cookies disabled) has a half-open TCP backlog queue of `Q = 1,024` entries and a half-open timeout of `T_timeout = 75 s`. Compute (a) how fast the queue fills under an abnormal burst of `R = 200` incomplete SYNs/s, and (b) the minimum sustained rate needed to keep the queue permanently full.',
        steps: `Given Data:
Q_backlog = 1,024 slots,  R_syn = 200 SYNs/s,  T_timeout = 75 s

Step 1 (Time to Exhaust Queue):
t_fill = [[Q_backlog|R_syn]] = [[1,024|200]] = ==5.12 seconds==

Step 2 (Minimum Sustained Saturation Rate):
R_sustain = [[Q_backlog|T_timeout]] = [[1,024|75]] ≈ 13.65 ⇒ ==14 incomplete SYNs/s==
(প্রতিরোধ: SYN Cookies চালু থাকলে পূর্ণ 3-way handshake না হওয়া পর্যন্ত 0 bytes queue মেমোরি খরচ হয়!)`,
        shortcut: 'কত কম রেটে সার্ভার অচল হয় ভাবুন — মাত্র ১৪ SYN/s! তাই SYN Cookies প্রতিরক্ষার অপরিহার্য মানক।'
      },
      {
        title: '10 Gbps Firewall Line-Rate Packet Budget vs Linear ACL Scan',
        problem: 'A perimeter firewall processes minimum-sized `64-byte` Ethernet frames (with `20 bytes` of preamble + IFG overhead on wire = `84 bytes` total) at `10 Gbps`. Compute (a) maximum packet rate (Mpps) and per-packet time budget, and (b) whether a software linear scan of `500` ACL rules at `10 ns/rule` can sustain line rate.',
        steps: `Given Data:
B_link = 10 Gbps = 10^10 bps,  Wire frame = 64 + 20 = 84 B = 672 bits
N_rules = 500,  t_per_rule = 10 ns

Step 1 (Max Packet Rate & Per-Packet Budget):
Max rate = [[10^10|672]] ≈ ==14.88 Mpps==
t_budget = [[672|10^10]] = 67.2 × 10^-9 s = ==67.2 ns/packet==

Step 2 (Linear ACL Check vs Budget):
Worst-case linear scan = 500 × 10 ns = ==5,000 ns (5 µs/packet)==
5,000 ns >> 67.2 ns ⇒ ==Fails line rate by ~74×! Requires TCAM / hash-based lookup!==`,
        shortcut: '10 Gbps line rate-এ প্রতি 64 B ফ্রেমের সময় মাত্র 67.2 ns (14.88 Mpps) — তাই NGFW-তে হার্ডওয়্যার TCAM লাগে!'
      }
    ],
    setterTraps: [
      'IDS শুধু নিষ্ক্রিয়ভাবে সতর্কবার্তা (Alert) দেয় (SPAN/TAP কপি); IPS মূল পথে (inline) বসে সন্দেহজনক ট্র্যাফিক ব্লক করে — দুটো গুলিয়ে ফেলো না!',
      '99% নির্ভুল IDS মানেই 99% অ্যালার্ট সত্য নয়! Base rate কম হলে (0.1%) Bayes উপপাদ্যে অধিকাংশ অ্যালার্টই False Positive হয়!',
      'XSS ঠেকাতে কেবল SQL Prepared Statements যথেষ্ট নয় — SQLi-এর সমাধান Parameterized Queries, আর XSS-এর সমাধান Output Encoding + CSP!',
      'CSRF ঠেকাতে কেবল HTTPS যথেষ্ট নয় (বৈধ কুকি HTTPS দিয়েই যায়!) — CSRF-এর সমাধান Anti-CSRF Token ও SameSite Cookie!',
      'BCP 38 হলো IP spoofing কমানোর egress filtering নিয়ম; আর RPKI হলো BGP hijacking ঠেকানোর routing validation — উল্টো লিখো না!',
      'Stateless Packet Filter দ্রুত হলেও সেশনের অবস্থা মনে রাখে না; আর সাধারণ L3/L4 ফায়ারওয়াল HTTPS-এর ভেতরের OWASP অ্যাপ ঝুঁকি দেখতে পারে না (সেখানে WAF লাগে)!'
    ],
    uncommonFramework: `BB AP / Combined Bank IT / BTCL / BCC — Chapter 9 Security & Defense Written Attack Framework:
1. Classify the Threat: State Passive vs Active, OSI layer, CIA triad property impacted, and 1–2 high-level risk categories (keep strictly conceptual & defensive).
2. Root Cause (No Exploit Strings): Explain conceptually what missing control allows the failure (e.g., mixed code/data, missing state validation, missing origin check).
3. Defense-in-Depth Fix: Give primary coding/protocol fix + secondary perimeter/monitoring control (DMZ/WAF/IPS/SIEM/BB ICT Guideline control).
4. Quantify Value: Show ALE/ROSI, Bayes alert precision, or latency/capacity math whenever numbers are given.`,
    mcqs: [
      {
        q: 'Which security property is primarily targeted by a passive eavesdropping attack?',
        options: ['Availability', 'Confidentiality', 'Integrity', 'Non-repudiation'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Passive eavesdropping ডেটা পরিবর্তন বা সেবা বন্ধ করে না — কেবল গোপনে শোনে, তাই এটি সরাসরি ==Confidentiality== লঙ্ঘন করে (প্রতিরোধ: Encryption)।'
      },
      {
        q: 'Which Layer 2 switch feature directly mitigates ARP spoofing on an enterprise LAN?',
        options: ['Dynamic ARP Inspection (DAI)', 'RIPv2 split horizon', 'TCP Slow Start', 'DNSSEC'],
        ans: 0,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==DAI (Dynamic ARP Inspection)== DHCP Snooping বাইন্ডিং টেবিলের সাথে মিলিয়ে অবৈধ ARP প্যাকেট ড্রপ করে!'
      },
      {
        q: 'How does DNSSEC protect users against DNS cache poisoning?',
        options: ['By encrypting all HTTP bodies', 'By cryptographically signing DNS records so resolvers verify authenticity', 'By moving DNS to TCP port 443 permanently', 'By disabling all caching'],
        ans: 1,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '==DNSSEC== DNS রেকর্ডে ডিজিটাল সিগনেচার যোগ করে, ফলে ভুয়া IP ম্যাপিং রিকার্সিভ রিজলভার ধরে ফেলে! (সতর্কতা: DNSSEC encryption দেয় না — encryption দেয় DoT/DoH!)'
      },
      {
        q: 'What is the most effective transport-layer defense against SYN Flood backlog exhaustion?',
        options: ['Increasing ARP cache size', 'Enabling SYN Cookies (stateless handshake validation)', 'Switching DNS to UDP', 'Disabling TLS 1.3'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==SYN Cookies== চূড়ান্ত ACK না পাওয়া পর্যন্ত কোনো half-open queue মেমোরি বরাদ্দ না করেই হ্যান্ডশেক যাচাই করে!'
      },
      {
        q: 'Which internet infrastructure security mechanism validates Autonomous System (AS) ownership of IP prefixes to mitigate BGP hijacking?',
        options: ['RPKI (Resource Public Key Infrastructure)', 'WEP', 'NAT-Traversal', 'Kerberos TGS'],
        ans: 0,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '==RPKI== ও Route Origin Validation (ROV) নিশ্চিত করে যে কোনো AS কেবল তার অনুমোদিত IP prefix-ই BGP-তে প্রচার করছে!'
      },
      {
        q: 'Which secure coding practice is the PRIMARY defense against SQL Injection?',
        options: ['Base64-encoding SQL queries', 'Parameterized Queries (Prepared Statements)', 'Adding more RAM to the web server', 'Using GET instead of POST'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Parameterized Queries / Prepared Statements== কোড ও ব্যবহারকারীর ডেটাকে সম্পূর্ণ আলাদা রেখে ডেটাবেসে পাঠায় — তাই ইনপুট কখনোই SQL কমান্ড হিসেবে বিবেচিত হয় না!'
      },
      {
        q: 'Which combination best defends a web application against Cross-Site Scripting (XSS)?',
        options: ['MD5 password hashing and static ARP', 'Context-aware output encoding, Content Security Policy (CSP), and HttpOnly cookies', 'Disabling TLS certificates', 'Raising the TCP window size'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'XSS ঠেকানোর প্রধান ত্রিমূর্তি হলো ==Output Encoding + strict CSP + HttpOnly cookie==।'
      },
      {
        q: 'Which cookie attribute and token control directly mitigate Cross-Site Request Forgery (CSRF)?',
        options: ['SameSite attribute + Anti-CSRF Synchronizer Token', 'Disabled DNSSEC + open CORS wildcard', 'Plaintext session ID in URL', 'Disable TLS renegotiation only'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==SameSite (Lax/Strict)== কুকি ক্রস-সাইট স্বয়ংক্রিয় প্রেরণ আটকায় এবং ==Anti-CSRF Token== নিশ্চিত করে অনুরোধটি বৈধ ফর্ম থেকেই এসেছে!'
      },
      {
        q: 'A customer changes an invoice ID parameter in a banking API URL and sees another customer’s invoice. Which vulnerability class is this?',
        options: ['SYN Flood', 'IDOR (Insecure Direct Object Reference / Broken Access Control)', 'BGP Hijacking', 'ARP Spoofing'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সার্ভারে মালিকানা যাচাই (object-level authorization) না থাকায় অন্যের রেকর্ড দেখা যাওয়াই হলো ==IDOR / Broken Access Control==।'
      },
      {
        q: 'What is the most effective defense against XXE (XML External Entity) vulnerabilities?',
        options: ['Using larger XML files', 'Disabling DTDs and external entity resolution in the XML parser', 'Switching from HTTPS to HTTP', 'Storing passwords in cookies'],
        ans: 1,
        tag: 'BCC',
        examTag: 'BCC',
        exp: 'XML parser-এ ==DTD ও external entities নিষ্ক্রিয়== করা (এবং সম্ভব হলে JSON ব্যবহার) হলো XXE-র চূড়ান্ত সমাধান।'
      },
      {
        q: 'How does an SSRF (Server-Side Request Forgery) risk get mitigated in cloud applications?',
        options: ['Allowing servers to fetch any user URL', 'Enforcing strict domain/IP allowlists, egress blocking, and IMDSv2 metadata tokens', 'Disabling firewalls inside VPCs', 'Using RC4 for internal traffic'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==Strict allowlist + internal egress block + IMDSv2== ব্যবহার করে সার্ভারকে অননুমোদিত অভ্যন্তরীণ বা মেটাডেটা URL-এ রিকোয়েস্ট পাঠানো থেকে আটকানো হয়।'
      },
      {
        q: 'What is the defining operational difference between an IDS and an IPS?',
        options: ['IDS works only at Layer 1; IPS works at Layer 7', 'IDS passively monitors and alerts; IPS sits inline and actively blocks traffic', 'IPS cannot use signatures', 'IDS replaces encryption'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==IDS== ট্র্যাফিকের কপি দেখে কেবল Alert দেয়; আর ==IPS== ট্র্যাফিকের মূল পথে (inline) বসে ক্ষতিকর প্যাকেট ড্রপ করে!'
      },
      {
        q: 'Why is a DMZ (Screened Subnet) placed between an external and an internal firewall in a bank network?',
        options: ['To eliminate the need for passwords', 'To isolate public-facing servers (web/mail/DNS) so the internal core DB is never directly exposed', 'To speed up ARP broadcasts', 'To disable NAT'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==DMZ== পাবলিক-মুখী সার্ভারগুলোকে অভ্যন্তরীণ Core Banking নেটওয়ার্ক থেকে পৃথক রেখে স্তরভিত্তিক সুরক্ষা (Defense-in-Depth) দেয়!'
      },
      {
        q: 'Why does a Stateful Inspection Firewall outperform a Stateless Packet Filter?',
        options: ['It tracks active connection states so only valid return traffic is allowed', 'It encrypts hard drives automatically', 'It replaces the DNS protocol', 'It uses zero RAM'],
        ans: 0,
        tag: 'BCC',
        examTag: 'BCC',
        exp: '==Stateful Firewall== সেশন টেবিলে চালু সংযোগের অবস্থা মনে রাখে বলে অনাকাঙ্ক্ষিত অ-সংশ্লিষ্ট ইনবাউন্ড প্যাকেট সহজেই ব্লক করতে পারে।'
      },
      {
        q: 'What is the PRIMARY purpose of a WAF (Web Application Firewall) compared with a traditional L3/L4 firewall?',
        options: ['Filtering Layer 2 MAC addresses', 'Inspecting Layer 7 HTTP/API payloads to mitigate OWASP web risks', 'Routing BGP prefixes between ISPs', 'Issuing X.509 Root certificates'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'সাধারণ L3/L4 ফায়ারওয়াল HTTPS/443-এর ভেতরের HTTP পেলোড দেখে না — ==WAF== Layer 7-এ SQLi/XSS/CSRF-ধরনের ওয়েব ঝুঁকি প্রতিহত করে!'
      },
      {
        q: 'An asset is worth 5,000,000 BDT, Exposure Factor is 20%, and ARO is 0.5 per year. What is the Annualized Loss Expectancy (ALE)?',
        options: ['250,000 BDT', '500,000 BDT', '1,000,000 BDT', '2,500,000 BDT'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`SLE = 5,000,000 × 0.20 = 1,000,000 BDT`; `ALE = SLE × ARO = 1,000,000 × 0.5 =` ==500,000 BDT/yr==।'
      },
      {
        q: 'If ALE drops from 800,000 BDT to 200,000 BDT after deploying a control that costs 200,000 BDT/year, what is the ROSI?',
        options: ['50%', '100%', '200%', '300%'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '`ROSI = (800,000 − 200,000 − 200,000) / 200,000 × 100% = (400,000 / 200,000) × 100% =` ==200%==!'
      },
      {
        q: 'What is the main principle of "Segregation of Duties" mandated by Bangladesh Bank ICT Security Guidelines?',
        options: ['One admin should control code, deployment, and audit logs', 'No single individual should have end-to-end control over conflicting sensitive tasks (e.g., dev vs prod vs audit)', 'All branches must share one common admin password', 'Backups should never be tested'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Segregation of Duties== নিশ্চিত করে যে একই ব্যক্তি ডেভেলপমেন্ট, প্রোডাকশন ডেপ্লয়মেন্ট ও অডিট — সব নিয়ন্ত্রণ করতে পারবে না, ফলে অভ্যন্তরীণ জালিয়াতির ঝুঁকি কমে!'
      },
      {
        q: 'What is the correct order of the five NIST Incident Response lifecycle phases after Preparation?',
        options: ['Eradication → Detection → Containment → Lessons Learned', 'Detection & Analysis → Containment → Eradication & Recovery → Post-Incident Lessons Learned', 'Recovery → Detection → Eradication → Containment', 'Lessons Learned → Containment → Detection → Recovery'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: 'সঠিক ক্রম: Preparation → ==Detection & Analysis → Containment → Eradication & Recovery → Lessons Learned==।'
      },
      {
        q: 'Why can an organization experience mostly FALSE POSITIVES from an IDS that boasts 99% accuracy?',
        options: ['Because TLS disables ARP', 'Because of the Base-Rate Fallacy when actual attacks are very rare (e.g., 0.1% of traffic)', 'Because firewalls double all TCP ports', 'Because SHA-256 collides frequently'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: '==Base-Rate Fallacy==: প্রকৃত আক্রমণ অত্যন্ত বিরল (`0.1%`) হলে বিপুল স্বাভাবিক ট্র্যাফিকের `1%` ভুল অ্যালার্টই আসল অ্যালার্টকে ছাপিয়ে যায় (~91% false positive)!'
      }
    ],
    written: [
      {
        q: 'Describe a Defense-in-Depth DMZ architecture for a Commercial Bank’s Online Banking Portal. Explain the exact roles of External/Internal Firewalls, WAF, IDS vs IPS, SIEM/SOC, and Honeypot.',
        marks: '10 Marks • BB AP',
        diagram: 'fig-net-firewall-cloud',
        framework: '1) Internet → Ext FW → DMZ → Int FW → Core LAN/DB flow (Fig. NT9.1a) -> 2) Define each control (Stateful/NGFW, WAF, IDS vs IPS, SIEM, Honeypot) -> 3) Why no single control suffices.',
        modelAnswer: `1. Layered DMZ (Screened Subnet) Flow (Fig. NT9.1a):
\`Internet → DDoS/CDN → External NGFW → [DMZ: Reverse Proxy/WAF, Web Tier, Mail/DNS] → Internal FW → [Core App Tier] → [Isolated DB Tier]\`
East-west segmentation blocks direct Internet-to-DB connectivity even if a DMZ host is impacted.

2. Role of Each Defense-in-Depth Layer:
• **External & Internal Firewalls (Stateful/NGFW):** Enforce least-privilege L3–L7 rules; separate public-facing DMZ servers from internal Core Banking assets.
• **WAF (Web Application Firewall):** Inspects L7 HTTPS/API payloads for OWASP web risks (SQLi/XSS/CSRF) and applies API rate limiting.
• **IDS vs IPS:** **IDS** (passive SPAN/TAP copy) alerts SOC analysts without adding latency; **IPS** (inline) actively drops known malicious/anomalous traffic.
• **SIEM / SOC:** Aggregates normalized logs from firewalls, WAF, IAM, and servers for correlation alerting, 24×7 monitoring, and immutable forensic audit trails.
• **Honeypot (Isolated):** Decoy system holding zero real data; any connection triggers immediate high-confidence early-warning investigation.`
      },
      {
        q: 'Explain four major OWASP web vulnerability categories — SQL Injection, XSS (Stored/Reflected/DOM), CSRF, and IDOR — conceptually without exploit payloads, and state the mandatory defensive engineering fix for each.',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) For each of the 4: concise conceptual cause + impact + primary code/architecture fix -> 2) Add defense-in-depth note (WAF + least privilege + testing).',
        modelAnswer: `1. **SQL Injection (Injection Category):**
• *Cause:* Mixing untrusted user input directly into SQL command text allows input to alter query structure, risking unauthorized database access or modification.
• *Defense:* ==Parameterized Queries / Prepared Statements==, strict allowlist validation, and least-privilege DB accounts.

2. **Cross-Site Scripting — XSS (Stored, Reflected, DOM):**
• *Cause:* Rendering untrusted input in a browser page without proper encoding allows unauthorized script execution (Stored = saved in DB; Reflected = echoed from request; DOM = unsafe client-side DOM sink).
• *Defense:* ==Context-aware output encoding==, strict **Content Security Policy (CSP)**, and \`HttpOnly\` + \`Secure\` session cookies.

3. **Cross-Site Request Forgery — CSRF:**
• *Cause:* Browsers automatically attach session cookies on cross-site requests, allowing forged unintended state changes.
• *Defense:* ==SameSite=Lax/Strict cookies==, unpredictable **Anti-CSRF Synchronizer Tokens**, and step-up MFA for high-value actions.

4. **IDOR (Broken Access Control):**
• *Cause:* Accepting client-supplied resource identifiers without verifying server-side ownership exposes another customer’s records.
• *Defense:* Mandatory **server-side object-level authorization checks** on every request, deny-by-default rules, and unpredictable UUIDs.`
      },
      {
        q: 'State Bayes’ Theorem as applied to the IDS Base-Rate Fallacy. An IDS has 99% detection sensitivity and 1% false-positive rate, while only 0.1% of flows are actual attacks. Prove numerically why SOC teams suffer alert fatigue, and state the ALE/ROSI formula used to justify security investment.',
        marks: '10 Marks • BUET CSE',
        framework: '1) Bayes formula for P(Attack ∣ Alert) -> 2) Plug 0.99, 0.01, 0.001 step by step -> 3) Conclude ~91% false positive & tuning remedies -> 4) SLE/ALE/ROSI definitions.',
        modelAnswer: `1. Bayes’ Theorem (Alert Precision):
P(A ∣ +) = [[P(+ ∣ A) · P(A)|P(+ ∣ A) · P(A) + P(+ ∣ ¬A) · P(¬A)]]

2. Numerical Proof:
• Given: \`P(+ ∣ A) = 0.99\`, \`P(+ ∣ ¬A) = 0.01\`, \`P(A) = 0.001\`, \`P(¬A) = 0.999\`.
• True alerts: \`0.99 × 0.001 = 0.00099\`
• False alerts: \`0.01 × 0.999 = 0.00999\`
• Total alerts: \`P(+) = 0.00099 + 0.00999 = 0.01098\`
• Precision: \`P(A ∣ +) = 0.00099 / 0.01098 = 11 / 122 ≈\` ==9.02%==!
• Therefore, ==90.98% of all alerts are false positives== — explaining severe **SOC alert fatigue** unless rules are tuned and correlated with SIEM context!

3. Quantitative Risk Justification (SLE / ALE / ROSI):
• \`SLE = AV × EF\`, \`ALE = SLE × ARO\`
• \`ROSI = (ALE_before − ALE_after − Cost) / Cost × 100%\`
A defensive investment is financially justified whenever **ROSI > 0%** (risk savings exceed annual control cost).`
      },
      {
        q: 'Summarize six core pillars of the Bangladesh Bank ICT Security Guidelines applicable to Scheduled Banks and NBFIs in Bangladesh, emphasizing practical controls for Core Banking Systems (CBS) and digital banking.',
        marks: '10 Marks • BB AP Master Question',
        framework: '1) Governance & SoD -> 2) IAM/MFA -> 3) Network Segmentation & DMZ -> 4) AppSec/VA-PT & Encryption -> 5) SIEM/SOC & Incident Response -> 6) BCP/DRP & Backup Restore Testing.',
        modelAnswer: `Six Core Pillars of Bangladesh Bank ICT Security Guidelines:
1. **ICT Governance & Segregation of Duties (SoD):** Board-approved ICT Security Policy, dedicated **CISO** & ICT Risk Management Unit, and strict SoD separating development, production deployment, DB administration, and security audit.
2. **Access Control & IAM:** Least privilege, need-to-know, **mandatory MFA** for privileged/remote access, periodic user access reviews, and immediate revocation upon staff transfer or exit.
3. **Network Segmentation & Perimeter Security:** Strict VLAN/firewall isolation among **Core Banking (CBS), DMZ, ATM/Card Switch, Office LAN, and Test environments**; disable unnecessary ports and enforce secure Wi-Fi (WPA2/WPA3-Enterprise).
4. **Application Security, VA/PT & Cryptography:** Secure SDLC, regular **Vulnerability Assessment & Penetration Testing (VA/PT)**, SLA-driven patching, and strong encryption **at rest (AES-256) and in transit (TLS 1.2+/1.3)**.
5. **SOC, Audit Logging & Incident Response:** Centralized **SIEM** log correlation, tamper-resistant audit trails, **24×7 monitoring**, tested Incident Response Plan, and timely incident reporting to Bangladesh Bank.
6. **BCP, DRP & Tested Backups:** Geographically separated **DR site** aligned to defined **RPO/RTO**, periodic live DR drills, and **immutable/offline backups** with documented restoration testing.`
      }
    ]
  },

  // =========================================================================
  // CHAPTER 10: Cloud, Containers, Zero Trust, DR, HA & Exam Written Blueprint
  // =========================================================================
  {
    id: 'it-net-ch10-cloud-devops-zero-trust-blueprint',
    title: 'Chapter 10: Cloud, Containers, Zero Trust, HA/DR & Govt IT Written Blueprint',
    textbook: 'NIST SP 800-145 (Cloud) • NIST SP 800-207 (Zero Trust) • Burns et al. (Kubernetes Up & Running) • AWS/GCP Well-Architected • BB AP / Bank IT / BTCL / BCC',
    basicsBn: 'চ্যাপ্টার ১–৯ জুড়ে আমরা কেবল নেটওয়ার্কিং ও সাইবার নিরাপত্তা নয়, আধুনিক ব্যাংকিং ও সরকারি ডিজিটাল অবকাঠামোর ভিত্তি শিখেছি। এখন চূড়ান্ত অধ্যায়ে সেই সব কিছু একত্রিত হয়ে উঠে এসেছে Cloud Computing, Containers & Kubernetes, Zero Trust Architecture, Disaster Recovery (RPO/RTO, 3-2-1 Backup), High Availability (99.9%–99.999% ডাউনটাইম গণিত!) এবং DevSecOps-এ! শেষ অংশে থাকছে BB AP, Combined Bank IT, BTCL, BCC ও BUET CSE-এর জন্য একটি সম্পূর্ণ Networking & Cyber Security Written Exam Master Blueprint — যাতে পরীক্ষার হলে যেকোনো সিস্টেম ডিজাইন বা গাণিতিক প্রশ্ন এলে তুমি নির্ভুল ও পূর্ণনম্বরযোগ্য উত্তর সাজাতে পারো!',
    sections: [
      {
        heading: 'Cloud Computing: NIST 5 Characteristics, Service/Deployment Models & Shared Responsibility',
        body: 'NIST SP 800-145 অনুযায়ী ক্লাউড কম্পিউটিং হলো প্রয়োজনমতো নেটওয়ার্কের মাধ্যমে শেয়ার্ড কম্পিউটিং রিসোর্স পাওয়ার মডেল। Fig. NT9.1b-এ IaaS, PaaS ও SaaS-এর Shared Responsibility সীমারেখা স্পষ্ট দেখানো হয়েছে।',
        diagram: 'fig-net-firewall-cloud',
        bullets: [
          'NIST-এর **৫টি মৌলিক বৈশিষ্ট্য**: (১) **On-demand self-service**, (২) **Broad network access**, (৩) **Resource pooling (multi-tenancy)**, (৪) **Rapid elasticity** (চাহিদামতো অটো-স্কেল), এবং (৫) **Measured service** (pay-as-you-go মিটারিং)।',
          'সার্ভিস মডেলসমূহ: **IaaS** (ভার্চুয়াল সার্ভার/নেটওয়ার্ক/স্টোরেজ ভাড়া — যেমন EC2/VM); **PaaS** (কোড রান করার ম্যানেজড প্ল্যাটফর্ম — যেমন App Service/RDS); **SaaS** (সরাসরি তৈরি সফটওয়্যার — যেমন Google Workspace/M365); **FaaS / Serverless** (event-driven কোড ফাংশন, idle থাকলে খরচ শূন্য — যেমন AWS Lambda)।',
          'ডেপ্লয়মেন্ট মডেলসমূহ: **Public Cloud** (বহু গ্রাহকের শেয়ার্ড অবকাঠামো), **Private Cloud** (একক সংস্থার একচেটিয়া — ব্যাংক/সরকারের Core Banking), **Hybrid Cloud** (Private + Public সংযুক্ত — সংবেদনশীল ডেটা অন-প্রেম, ওয়েব পিক লোড ক্লাউডে!), এবং **Community Cloud** (একই রেগুলেটরি লক্ষ্যের একাধিক সংস্থা)।',
          '**Shared Responsibility Model (Fig. NT9.1b):** **CSP (Cloud Service Provider)** রক্ষা করে **"Security OF the Cloud"** (ডেটা সেন্টার ফিজিক্যাল সিকিউরিটি, হার্ডওয়্যার, হোস্ট হাইপারভাইজার)। গ্রাহক রক্ষা করে **"Security IN the Cloud"** (গ্রাহকের ডেটা, IAM, এনক্রিপশন ও অ্যাপ কনফিগ — IaaS-এ OS প্যাচিংও গ্রাহকের, SaaS-এ CSP-এর!)।',
          'ক্লাউডের অর্থনৈতিক দিক (**CapEx → OpEx**): বড় প্রাথমিক সার্ভার কেনার খরচ (CapEx) কমে ব্যবহারভিত্তিক চলমান খরচে (OpEx) রূপান্তরিত হয়। তবে ২৪×৭ স্থির লোডের জন্য **Reserved/Committed instances** ব্যবহার না করলে অন-ডিমান্ড খরচ অন-প্রেমের চেয়ে বেশি হতে পারে!',
          'Data Residency ও Vendor Lock-in: ব্যাংক ও সরকারি সংস্থার জন্য **Data Sovereignty/Residency** (দেশের সীমানার ভেতরে সংবেদনশীল ডেটা রাখা) এবং কন্টেইনার/ওপেন-স্ট্যান্ডার্ড দিয়ে **Vendor Lock-in** কমানো অত্যাবশ্যক।'
        ]
      },
      {
        heading: 'Virtualization (Type-1 vs Type-2), Containers (Docker) & Kubernetes',
        body: 'আধুনিক ডেটা সেন্টার ও ক্লাউড অ্যাপ্লিকেশনের প্রতিটি স্তর ভার্চুয়ালাইজেশন ও কন্টেইনারাইজেশনের ওপর দাঁড়িয়ে আছে। পরীক্ষায় Hypervisor বনাম Container এবং Kubernetes অবজেক্টের পার্থক্য নিয়মিত আসে।',
        bullets: [
          '**Type-1 (Bare-Metal) Hypervisor:** সরাসরি ফিজিক্যাল হার্ডওয়্যারের ওপর চলে (কোনো হোস্ট OS নেই) — কম ওভারহেড, উচ্চ নিরাপত্তা ও পারফরম্যান্স! *উদাহরণ:* **VMware ESXi, KVM, Microsoft Hyper-V, Xen** (প্রোডাকশন ডেটা সেন্টারে ব্যবহৃত)।',
          '**Type-2 (Hosted) Hypervisor:** সাধারণ হোস্ট OS (Windows/macOS/Linux)-এর ওপরে অ্যাপ হিসেবে চলে — ডেভেলপমেন্ট ও ল্যাবের জন্য সহজ, তবে অতিরিক্ত ওভারহেড থাকে। *উদাহরণ:* **VirtualBox, VMware Workstation**।',
          '**VM বনাম Container (Docker):** প্রতিটি **VM**-এ আলাদা সম্পূর্ণ **Guest OS** ও কার্নেল থাকে (GB সাইজ, মিনিটে বুট, হার্ডওয়্যার-স্তরের শক্তিশালী আইসোলেশন)। **Container** হোস্টের **Linux Kernel শেয়ার করে** (namespaces + cgroups আইসোলেশন; MB সাইজ, সেকেন্ডে বুট, অনেক বেশি packing density!)।',
          'Docker Image ও Registry: **Dockerfile** থেকে তৈরি অ-পরিবর্তনীয় (immutable) লেয়ার্ড টেমপ্লেট হলো **Image**; তার চলমান ইনস্ট্যান্স হলো **Container**। ইমেজ সংরক্ষণ করা হয় **Container Registry**-তে (Docker Hub, Harbor, ECR)।',
          '**Kubernetes (K8s) কোর অবজেক্ট:** **Cluster** (Control Plane: API Server, etcd, Scheduler, Controller Manager + Worker Nodes: kubelet, kube-proxy)। **Pod** = সবচেয়ে ছোট deployable একক (১ বা একাধিক কন্টেইনার শেয়ার্ড IP-তে)। **Deployment** = replica ও rolling update পরিচালনা।',
          '**Service বনাম Ingress:** Pod-এর IP ক্ষণস্থায়ী বলে **Service** স্থির ভার্চুয়াল IP ও লোড-ব্যালান্সিং দেয় (`ClusterIP`, `NodePort`, `LoadBalancer`)। **Ingress** (L7 HTTP/HTTPS রাউটার) ডোমেইন ও path অনুযায়ী ট্র্যাফিক বিভিন্ন সার্ভিসে পাঠায় ও **TLS termination** করে!'
        ]
      },
      {
        heading: 'Zero Trust Architecture (NIST SP 800-207)',
        body: 'ঐতিহ্যবাহী "Castle-and-Moat" (ভেতরের সবাই বিশ্বস্ত, বাইরের সবাই অবিশ্বস্ত) মডেল ক্লাউড ও রিমোট ওয়ার্কের যুগে ভেঙে পড়েছে। আধুনিক মানক হলো **Zero Trust: "Never Trust, Always Verify"** (Fig. NT9.1a)।',
        bullets: [
          'মূল দর্শন: নেটওয়ার্কের ভেতরে (LAN/VPN) থাকলেই কাউকে স্বয়ংক্রিয়ভাবে বিশ্বাস করা যাবে না — **Assume Breach** মানসিকতায় প্রতিটি অনুরোধ আলাদাভাবে যাচাই ও অনুমোদন করতে হবে!',
          'NIST SP 800-207 মূল উপাদান: **Policy Engine (PE)** সিদ্ধান্ত নেয়; **Policy Administrator (PA)** সেশন চালু/বন্ধ করে; **Policy Enforcement Point (PEP)** প্রকৃত রিকোয়েস্টের পথ নিয়ন্ত্রণ করে (যেমন API Gateway / Identity-Aware Proxy)।',
          'Identity-Centric & Context-Aware Access: কেবল IP নয় — **ব্যবহারকারী পরিচয় + MFA + ডিভাইসের স্বাস্থ্য (patch/EDR status) + অবস্থান + ঝুঁকি স্কোর** মিলিয়ে রিয়েল-টাইমে অ্যাক্সেস অনুমোদন করা হয়।',
          'Micro-Segmentation ও East-West Security: বড় ফ্ল্যাট নেটওয়ার্ক ভেঙে প্রতিটি সার্ভিস/ওয়ার্কলোডের চারপাশে ক্ষুদ্র ফায়ারওয়াল বা **Network Policy** বসানো হয় — ফলে একটি অংশ ঝুঁকিতে পড়লেও **lateral movement** রোধ হয়!',
          'Service-to-Service **mTLS**: অভ্যন্তরীণ মাইক্রোসার্ভিসগুলোর মধ্যকার ট্র্যাফিকও (Service Mesh যেমন Istio/Linkerd) **mutual TLS** দিয়ে এনক্রিপ্টেড ও প্রমাণিত থাকে।',
          'Least Privilege & Continuous Verification: ন্যূনতম প্রয়োজনীয় অধিকার (JIT — Just-In-Time elevated access) এবং সেশন চলাকালে ঝুঁকি বদলালে **তাৎক্ষণিক পুনরায় যাচাই বা সেশন বাতিল**।'
        ]
      },
      {
        heading: 'Disaster Recovery (RPO, RTO, DR Sites) & 3-2-1-1-0 Backup Rule',
        body: 'ব্যাংক, টেলিকম ও সরকারি গুরুত্বপূর্ণ সেবায় প্রাকৃতিক দুর্যোগ, ফাইবার কাটা বা র‍্যানসমওয়্যারের পর কত দ্রুত ও কত কম ডেটা হারিয়ে সেবা ফিরবে — তা ঠিক করে RPO, RTO এবং DR সাইট আর্কিটেকচার।',
        bullets: [
          '**RPO (Recovery Point Objective — ডেটা হারানোর সীমা):** বিপর্যয়ের পর সর্বোচ্চ **কত সময়ের ডেটা** হারানো মেনে নেওয়া যায় (যেমন RPO = 15 min মানে প্রতি 15 মিনিটে রেপ্লিকেশন/ব্যাকআপ!)। এটি **অতীতমুখী (backup frequency)** মেট্রিক।',
          '**RTO (Recovery Time Objective — ডাউনটাইম সীমা):** বিপর্যয়ের পর সর্বোচ্চ **কত সময়ের মধ্যে** সেবা পুনরায় চালু করতে হবে (যেমন RTO = 1 hour)। এটি **ভবিষ্যৎমুখী (recovery speed)** মেট্রিক। (বিনিময়ে RPO/RTO যত শূন্যের কাছাকাছি, খরচ তত বেশি!)',
          '**Cold Site:** কেবল খালি ঘর/বিদ্যুৎ/কুলিং প্রস্তুত — হার্ডওয়্যার ও ডেটা আনতে দিন/সপ্তাহ লাগে (সবচেয়ে সস্তা, সর্বোচ্চ RTO)। **Pilot Light:** কেবল মূল DB সিঙ্ক থাকে, বিপর্যয়ে অ্যাপ সার্ভার চালু করা হয়।',
          '**Warm Site:** প্রাক-কনফিগারকৃত ছোট স্কেলের সার্ভার ও নিয়মিত ডেটা রেপ্লিকেশন প্রস্তুত — কয়েক ঘণ্টায় ফুল স্কেলে তোলা যায় (খরচ ও গতির সুষম সমন্বয়)।',
          '**Hot Site (Active-Active / Multi-Region):** সম্পূর্ণ সমান্তরাল প্রোডাকশন কপি রিয়েল-টাইমে সিঙ্ক থাকে — **RPO ≈ 0 ও RTO ≈ সেকেন্ড/মিনিট** (সবচেয়ে ব্যয়বহুল; জাতীয় পেমেন্ট সুইচ/CBS-এ আবশ্যক!)।',
          '**3-2-1-1-0 Backup Rule:** **3**টি ডেটা কপি, **2** ধরনের আলাদা স্টোরেজ মিডিয়া, **1**টি অফসাইট কপি, **1**টি **অপরিবর্তনীয়/এয়ার-গ্যাপড (immutable/offline)** কপি (র‍্যানসমওয়্যার প্রতিরোধে!), এবং **0** এরর যাচাইকৃত **restore test**!'
        ]
      },
      {
        heading: 'High Availability (HA) Mathematics: 99.9%–99.999%, Series/Parallel & MTBF/MTTR',
        body: 'ব্যাংকিং ও টেলিকম SLA চুক্তিতে "Three Nines" বা "Five Nines" আসলে বছরে কত মিনিট ডাউনটাইম বোঝায় এবং একাধিক যন্ত্র সিরিজে/সমান্তরালে থাকলে মোট প্রাপ্যতা কীভাবে বদলায় — তা পরীক্ষায় সরাসরি গণিতে আসে!',
        bullets: [
          'মৌলিক SLA প্রাপ্যতা সূত্র (বছর = `365 × 24 × 60 = 525,600 min`): **`Downtime = (1 − A) × Total_Time`**। (মনে রাখো: `99.9%` = **8.76 ঘণ্টা/বছর**, `99.99%` = **52.56 মিনিট/বছর**, আর `99.999%` = **5.26 মিনিট/বছর**!)।',
          'MTBF ও MTTR সূত্র: **`A = [[MTBF|MTBF + MTTR]]`** — যেখানে **MTBF** (Mean Time Between Failures) নির্ভরযোগ্যতা এবং **MTTR** (Mean Time To Repair) মেরামতের গতি। দ্রুত স্বয়ংক্রিয় failover (MTTR কমানো) প্রাপ্যতা নাটকীয়ভাবে বাড়ায়!',
          '**Series Components (একটি নষ্ট হলে পুরো সেবা বন্ধ):** Web → App → DB সিরিজে থাকলে মোট প্রাপ্যতা গুণফল হয়: **`A_series = A₁ · A₂ · A₃`** — যা **যেকোনো একক উপাদানের চেয়েও কম**! (যেমন তিনটি `99.9%` সিরিজে দিলে কমে **`99.70%`** হয়!)।',
          '**Parallel Redundancy (সক্রিয়-সক্রিয়/ব্যাকআপ):** দুটি স্বতন্ত্র নোডের অন্তত একটি চালু থাকলেই সেবা চলবে: **`A_parallel = 1 − (1 − A₁)(1 − A₂)`**। দুটি `99.9%` DB সমান্তরালে দিলে **`99.9999%`** (Six Nines!) হয়!',
          'Eliminating Single Point of Failure (SPOF): কেবল সার্ভার নয় — লোড ব্যালান্সার, পাওয়ার, সুইচ, ISP ফাইবার (dual-homed BGP) এবং DNS-ও রিডান্ড্যান্ট না করলে পুরো সিস্টেমের HA নেমে যাবে!',
          'Fault Tolerance বনাম High Availability: **HA** দ্রুত ফেলওভার করে ডাউনটাইম নগণ্য রাখে (কয়েক সেকেন্ড বিরতি হতে পারে); **Fault Tolerance** সম্পূর্ণ **0-ডাউনটাইম** বজায় রাখে (সর্বদা লাইভ ডুপ্লিকেট রিসোর্স)।'
        ]
      },
      {
        heading: 'DevSecOps, Safe Deployments & Govt IT Written Exam Master Blueprint',
        body: 'আধুনিক সফটওয়্যার ডেলিভারিতে নিরাপত্তা শেষের ধাপ নয়, বরং CI/CD পাইপলাইনের শুরুতেই যুক্ত (**Shift-Left DevSecOps**)। পাশাপাশি পুরো Book 3 (অধ্যায় ১–১০) থেকে লিখিত পরীক্ষায় সর্বোচ্চ নম্বর তোলার কাঠামো এখানে দেওয়া হলো।',
        bullets: [
          'CI/CD-তে **Shift-Left DevSecOps** চেকসমূহ: **SAST** (সোর্স কোড স্ট্যাটিক বিশ্লেষণ), **SCA** (থার্ড-পার্টি লাইব্রেরি/CVE চেক), **Container/IaC Scanning** (Terraform/Dockerfile ত্রুটি), **Secret Scanning**, এবং চলমান অ্যাপে **DAST** (ডাইনামিক টেস্টিং)।',
          'নিরাপদ রিলিজ কৌশল: **Blue-Green Deployment** (দুটি হুবহু পরিবেশ; নতুনটায় টেস্ট করে এক মুহূর্তে ট্র্যাফিক ঘোরানো — instant rollback!) ও **Canary Deployment** (প্রথমে ৫% ব্যবহারকারীর ওপর নতুন সংস্করণ ছেড়ে নিরাপদ দেখলে ১০০% করা)।',
          'BB AP / Bank IT লিখিত টপিক-অগ্রাধিকার: (১) IPv4 Subnetting/VLSM ও CIDR, (২) OSI/TCP-IP ও TCP 3-way/Congestion, (৩) RSA/AES/Digital Signature + TLS 1.3/PKI, (৪) DMZ/Defense-in-Depth + OWASP + BB ICT Guidelines, এবং (৫) Cloud/Zero Trust/HA/DR!',
          'BTCL ও BCC লিখিত ফোকাস: Routing (OSPF/BGP/RPKI), Fiber/VLAN/CSMA-CD, IPsec Tunnel/WireGuard, DNS/DNSSEC, DDoS mitigation (BCP 38) ও জাতীয় ডেটা সেন্টার HA/Tier ডিজাইন।',
          'BUET CSE Style গাণিতিক প্রশ্ন: ARQ efficiency (`1/(1+2a)`), CRC modulo-2, TCP throughput/CWND, RSA key math, TLS RTT, IDS Bayes false-positive, ALE/ROSI, এবং Series/Parallel HA + MTBF/MTTR!',
          'পরীক্ষার হলে **5-Step Winning Answer Formula**: **(১) Crisp Definition & Layer → (২) Clean Block Diagram/Flow → (৩) Exact Formula & Units → (৪) Side-by-Side Comparison / Security Control → (৫) Practical Banking/Govt Takeaway!**'
        ]
      }
    ],
    tables: [
      {
        title: 'Table 10.1: High Availability ("The Nines") Exact Downtime Reference (365-Day Year = 525,600 min)',
        headers: ['Availability SLA', 'Downtime %', 'Downtime / Year', 'Downtime / 30-Day Month', 'Downtime / Day', 'Typical System Tier'],
        rows: [
          ['99% (Two Nines)', '1.000%', '3.65 days (87.6 hrs)', '7.20 hrs (432 min)', '14.4 min', 'Internal dev/test'],
          ['99.5%', '0.500%', '43.8 hrs (1.825 days)', '3.60 hrs (216 min)', '7.20 min', 'Non-critical batch'],
          ['99.9% (Three Nines)', '0.100%', '8.76 hrs (525.6 min)', '43.2 min', '1.44 min (86.4 s)', 'Standard web apps'],
          ['99.95%', '0.050%', '4.38 hrs (262.8 min)', '21.6 min', '43.2 s', 'Enterprise portals'],
          ['99.99% (Four Nines)', '0.010%', '52.56 min', '4.32 min (259.2 s)', '8.64 s', 'Digital banking / API'],
          ['99.995%', '0.005%', '26.28 min', '2.16 min (129.6 s)', '4.32 s', 'Core financial cloud'],
          ['99.999% (Five Nines)', '0.001%', '5.26 min (315.4 s)', '25.92 s', '0.864 s', 'Telecom / Payment Switch'],
          ['99.9999% (Six Nines)', '0.0001%', '31.54 s', '2.59 s', '0.086 s', 'Dual active-active core']
        ]
      },
      {
        title: 'Table 10.2: Disaster Recovery Site Strategies & Cloud Shared Responsibility Matrix',
        headers: ['Model / Site', 'RPO Target', 'RTO Target', 'Relative Cost', 'Key Operational Trait / Responsibility Split'],
        rows: [
          ['Backup & Restore', 'Hours – 1 day', 'Hours – days', 'Lowest (Tier 1)', 'Offsite immutable copy; rebuild on demand'],
          ['Cold Site', 'Hours – days', 'Days – weeks', 'Low (Tier 2)', 'Facility + power only; ships hardware on DR'],
          ['Pilot Light', 'Minutes', 'Tens of min – hrs', 'Moderate (Tier 3)', 'Live DB replicated; app servers scale up'],
          ['Warm Site', 'Minutes', 'Minutes – hours', 'High (Tier 4)', 'Scaled-down live stack; ready to ramp up'],
          ['Hot Site (Active-Active)', 'Near 0 s', 'Seconds – min', 'Highest (Tier 5)', 'Mirrored live capacity; instant failover'],
          ['IaaS (Cloud)', 'Customer sets', 'Customer sets', 'Pay-per-VM', 'CSP: physical/hypervisor; You: OS, app, data'],
          ['PaaS (Cloud)', 'Shared SLA', 'Shared SLA', 'Managed tier', 'CSP: + OS/runtime; You: code, config, data'],
          ['SaaS (Cloud)', 'CSP SLA', 'CSP SLA', 'Per-user sub.', 'CSP: full stack; You: IAM, users, data class'],
          ['On-Premises', 'Full control', 'Full control', 'High CapEx', 'You manage 100% physical to data layer']
        ]
      },
      {
        title: 'Table 10.3: Master Govt IT Exam Written Blueprint (Book 3: Networking, Cloud & Cyber Security)',
        headers: ['Exam Focus Area', 'Typical Marks', 'High-Yield Sub-Topics', 'Must-Include Diagram / Formula'],
        rows: [
          ['OSI / TCP-IP & Switching', '5–10 Marks', 'Encapsulation, VLAN 802.1Q, STP, ARP', '7-layer stack + PDU map'],
          ['Error/Flow Control & LAN', '8–10 Marks', 'CRC, Stop-Wait/GBN/SR, CSMA/CD', '1/(1+2a), W ≤ 2ᵏ−1, L ≥ 2T_p·B'],
          ['IPv4 CIDR / VLSM Subnetting', '10–15 Marks', 'Subnet masks, hosts, supernetting', '2³²⁻ⁿ − 2 usable hosts table'],
          ['Routing (RIP / OSPF / BGP)', '8–10 Marks', 'DV vs LS, Dijkstra SPF, AS path, RPKI', 'Count-to-infinity & metric table'],
          ['TCP Transport & Congestion', '8–10 Marks', '3-way HS, Slow Start, AIMD, Fast Rec.', 'CWND sawtooth + RTT math'],
          ['DNS / HTTP / App Protocols', '5–8 Marks', 'DNS iterative/recursive, HTTP/2/3, SMTP', 'Port numbers + DNS hierarchy'],
          ['Crypto, PKI & TLS 1.3', '10–12 Marks', 'RSA/AES/SHA, X.509, OCSP, 1-RTT PFS', 'RSA math + TLS 1.3 diagram'],
          ['Firewalls, OWASP & BB ICT', '10–12 Marks', 'DMZ, WAF, IDS/IPS, SQLi/XSS/CSRF, SoD', 'DMZ sketch + Bayes/ALE math'],
          ['Cloud, K8s, Zero Trust & HA', '10 Marks', 'IaaS/PaaS/SaaS, Pod/Service, 3-2-1, 9s', 'Series/Parallel + RPO/RTO']
        ]
      }
    ],
    formulas: [
      {
        name: 'Availability from MTBF and MTTR',
        eq: 'A = [[MTBF|MTBF + MTTR]]',
        note: 'MTBF = Mean Time Between Failures; MTTR = Mean Time To Repair (same time units!).'
      },
      {
        name: 'Target MTTR Required for Availability A',
        eq: 'MTTR = MTBF · [[1 − A|A]]',
        note: 'Shows how fast failover/repair must be to hit 99.99% or 99.999% SLAs.'
      },
      {
        name: 'Annual Allowed Downtime (365-Day Year)',
        eq: 'Downtime_yr = (1 − A) × 525,600 min',
        note: '525,600 min = 365 × 24 × 60 (31,536,000 s); 30-day month = 43,200 min.'
      },
      {
        name: 'Series System Availability (All Required)',
        eq: 'A_series = A₁ · A₂ · … · A_n',
        note: 'Always LOWER than the weakest individual component in the chain!'
      },
      {
        name: 'Parallel Redundant Availability (At Least 1 Works)',
        eq: 'A_parallel = 1 − (1 − A₁)(1 − A₂)…(1 − A_n)',
        note: 'For n identical nodes: A_parallel = 1 − (1 − A)^n.'
      },
      {
        name: 'Unavailability (Failure Probability)',
        eq: 'U = 1 − A',
        note: 'Multiply unavailabilities in parallel; watch scientific notation (10⁻³)² = 10⁻⁶!'
      },
      {
        name: 'VM vs Container Packing Density (Host Usable RAM)',
        eq: 'N_units = ⌊[[RAM_usable|RAM_overhead + RAM_app]]⌋',
        note: 'Shared kernel slashes container overhead (~50 MB vs ~1–2 GB guest OS in VMs).'
      },
      {
        name: 'DR Full Backup Restore Transfer Time',
        eq: 't_restore = [[Data_GB × 8|B_eff_Gbps]]',
        note: 'Verify t_restore ≤ RTO! Use decimal GB→Gb (×8) and effective link throughput.'
      },
      {
        name: 'Max Data Lost Under RPO Window',
        eq: 'Data_loss_max = RPO_seconds × R_write',
        note: 'Guides WAN replication bandwidth and backup frequency decisions.'
      },
      {
        name: 'Kubernetes / Cloud Horizontal Replica Count',
        eq: 'N_pods = ⌈[[Peak_RPS|RPS_per_pod × Target_Util]]⌉',
        note: 'Target_Util ≈ 0.70 leaves 30% headroom for traffic bursts and rolling updates.'
      }
    ],
    workedExamples: [
      {
        title: 'High Availability SLA Downtime (99.9% vs 99.99% vs 99.999%)',
        problem: 'Assuming a standard `365-day` year (`525,600 minutes`) and a `30-day` month (`43,200 minutes`), compute the maximum permissible yearly and monthly downtime for (a) `99.9%`, (b) `99.99%`, and (c) `99.999%` availability SLAs.',
        steps: `Given Data:
1 year = 525,600 min = 31,536,000 s,  1 month (30 d) = 43,200 min

Step 1 (99.9% — Three Nines, U = 0.001):
Yearly = 0.001 × 525,600 = ==525.6 min = 8.76 hours/yr==
Monthly = 0.001 × 43,200 = ==43.2 min/mo==

Step 2 (99.99% — Four Nines, U = 0.0001):
Yearly = 0.0001 × 525,600 = ==52.56 min/yr==
Monthly = 0.0001 × 43,200 = ==4.32 min/mo (259.2 s)==

Step 3 (99.999% — Five Nines, U = 0.00001):
Yearly = 0.00001 × 525,600 = ==5.256 min/yr (315.36 s)==
Monthly = 0.00001 × 43,200 = ==0.432 min/mo = 25.92 s/mo==`,
        shortcut: 'প্রতিটি অতিরিক্ত "9" ডাউনটাইম ঠিক ১০ গুণ কমিয়ে দেয়: 8.76 ঘ → 52.56 মি → 5.26 মি!'
      },
      {
        title: 'Series vs Parallel-Series Banking Stack Availability',
        problem: 'A digital banking platform has 3 tiers: Web (`99.0%`), App (`99.5%`), and DB (`99.9%`). Compare the composite availability of (a) a single-node **series** deployment vs (b) a **redundant active-active pair** at every tier (parallel per tier, series across tiers), and convert both to yearly downtime.',
        steps: `Given Data:
A_web = 0.99,  A_app = 0.995,  A_db = 0.999,  Year = 525,600 min

Step 1 (Single-Node Series Deployment):
A_series = 0.99 × 0.995 × 0.999 = ==0.984065 ≈ 98.41%==
Downtime = (1 − 0.984065) × 525,600 = ==8,375.5 min/yr ≈ 139.6 hours/yr==!

Step 2 (Parallel Active-Active Pair per Tier):
Web tier = 1 − (0.01)^2 = 1 − 0.0001 = 0.9999
App tier = 1 − (0.005)^2 = 1 − 0.000025 = 0.999975
DB tier  = 1 − (0.001)^2 = 1 − 0.000001 = 0.999999

Step 3 (Total Redundant Composite Availability):
A_total = 0.9999 × 0.999975 × 0.999999 = ==0.999874 ≈ 99.9874%==
Downtime = (1 − 0.999874) × 525,600 ≈ ==66.22 min/yr==!`,
        shortcut: 'সিরিজে গুণ করলে প্রাপ্যতা নামে (98.41%), কিন্তু প্রতি স্তরে ২টি নোড প্যারালালে দিলে বছরে ১৩৯.৬ ঘণ্টা থেকে কমে মাত্র ৬৬ মিনিটে নেমে আসে!'
      },
      {
        title: 'MTBF & MTTR Calculation to Meet a 99.99% SLA',
        problem: 'A core banking router has `MTBF = 2,000 hours`. (a) What is its current availability if `MTTR = 2 hours`? (b) What maximum `MTTR` (in minutes) is required to achieve a `99.99%` availability target?',
        steps: `Given Data:
MTBF = 2,000 hours,  Current MTTR = 2 hours,  Target A = 0.9999

Step 1 (Current Availability):
A = [[MTBF|MTBF + MTTR]] = [[2,000|2,000 + 2]] = [[2,000|2,002]] ≈ ==0.999001 = 99.90%==

Step 2 (Required MTTR for 99.99%):
MTTR_max = MTBF · [[1 − A|A]] = 2,000 × [[0.0001|0.9999]]
= [[0.2|0.9999]] ≈ 0.20002 hours
= 0.20002 × 60 = ==12.0 minutes==`,
        shortcut: 'দ্রুত হার্ডওয়্যার বদল/অটো-ফেলওভার দিয়ে MTTR ২ ঘণ্টা থেকে ১২ মিনিটে আনলেই একই রাউটারে Three Nines থেকে Four Nines পাওয়া যায়!'
      },
      {
        title: 'VM vs Docker Container Host Packing Density',
        problem: 'A server has `64 GB` RAM, of which `4 GB` is reserved for the host OS/kernel (leaving `60 GB` usable). Each microservice process requires `0.50 GB` RAM. A VM adds `1.50 GB` guest OS overhead per instance, while a container adds only `0.05 GB` runtime overhead. Find how many VMs vs containers fit on this single host, and the density gain.',
        steps: `Given Data:
RAM_usable = 64 − 4 = 60 GB,  RAM_app = 0.50 GB
VM overhead = 1.50 GB,  Container overhead = 0.05 GB

Step 1 (VM Capacity):
RAM per VM = 1.50 + 0.50 = 2.00 GB
N_VM = ⌊[[60|2.00]]⌋ = ==30 VMs==

Step 2 (Container Capacity):
RAM per Container = 0.05 + 0.50 = 0.55 GB
N_container = ⌊[[60|0.55]]⌋ = ⌊109.09⌋ = ==109 Containers==

Step 3 (Packing Density Gain):
Gain = [[109|30]] ≈ ==3.63× higher density!==`,
        shortcut: 'কন্টেইনার হোস্ট OS কার্নেল শেয়ার করে বলে প্রতিটি ইনস্ট্যান্সে Guest OS-এর ১.৫ GB বাঁচে — ফলে একই সার্ভারে ৩.৬× বেশি সার্ভিস চলে!'
      },
      {
        title: 'DR Cold-Site Restore Time vs RTO & RPO Data-Loss Bound',
        problem: 'A bank database holds `2,000 GB` (decimal `2 TB`) of data and processes writes at `5 MB/s`. Replications run every `15 minutes`. If the bank’s DR WAN link is `1 Gbps` with `80%` effective throughput (`0.8 Gbps`), compute (a) max data lost (`RPO` bound), and (b) full transfer time to restore at a Cold Site — does it meet `RTO = 1 hour`?',
        steps: `Given Data:
Data = 2,000 GB = 16,000 Gb,  B_eff = 0.8 Gbps,  R_write = 5 MB/s,  RPO = 15 min = 900 s

Step 1 (Maximum Data Loss under RPO = 15 min):
Data_loss_max = 900 s × 5 MB/s = ==4,500 MB = 4.5 GB==

Step 2 (Full Cold-Site Restore Transfer Time):
t_restore = [[16,000 Gb|0.8 Gbps]] = 20,000 s
= [[20,000|3,600]] ≈ ==5.56 hours==

Step 3 (RTO Compliance Verdict):
5.56 hours >> 1 hour ⇒ ==FAILS RTO = 1 hr! Must upgrade to Warm/Hot Site or local immutable snapshot!==`,
        shortcut: 'একই 1 Gbps লিংকে 2 TB ডাউনলোড করতেই ৫.৫ ঘণ্টা লাগে — তাই ১ ঘণ্টার RTO চাইলে Cold Site নয়, Warm/Hot Site বাধ্যতামূলক!'
      }
    ],
    setterTraps: [
      'RPO ≠ RTO! RPO হলো কত সময়ের ডেটা হারানো যাবে (অতীতমুখী / ব্যাকআপ ফ্রিকোয়েন্সি); RTO হলো কত সময়ে সিস্টেম আবার চালু করতে হবে (ভবিষ্যৎমুখী / পুনরুদ্ধারের গতি)!',
      '99.99% (Four Nines) মানে বছরে 52.56 মিনিট ডাউনটাইম — 5.26 মিনিট নয়! 5.26 মিনিট হলো 99.999% (Five Nines)!',
      'তিনটি 99.9% উপাদান সিরিজে রাখলে মোট প্রাপ্যতা 99.9% থাকে না — গুণ হয়ে কমে 99.70% (বছরে ~26.25 ঘণ্টা ডাউনটাইম) হয়!',
      'Docker Container-এ আলাদা Guest OS কার্নেল থাকে না (এটি হোস্ট Linux Kernel শেয়ার করে); আলাদা Guest OS থাকে কেবল VM-এ!',
      'Cloud Shared Responsibility Model-এ গ্রাহক SaaS-এও নিজের ডেটা, ইউজার অ্যাক্সেস ও IAM-এর জন্য দায়ী — "ক্লাউডে তুলে দিলেই নিরাপত্তা CSP-এর" এটি ভুল ধারণা!',
      'Zero Trust মানে শুধু একটি নতুন VPN কেনা নয় — এটি Identity-centric, least-privilege ও continuous verification আর্কিটেকচার ("Never Trust, Always Verify")!'
    ],
    uncommonFramework: `BB AP / Combined Bank IT / BTCL / BCC — Chapter 10 Master System-Design & Exam Written Blueprint:
1. Requirements First: Clarify SLA target (Nines), RPO/RTO, regulatory residency, peak RPS, and budget (CapEx vs OpEx).
2. Architecture Sketch (Layered): Internet → CDN/WAF → Ext FW → DMZ → Load Balancer → K8s/App Tier (Active-Active) → Primary/Standby DB + Immutable Backup.
3. Security & Zero Trust Overlay: TLS 1.3 / mTLS, OIDC + MFA, Least-Privilege IAM, Micro-Segmentation, SIEM/SOC monitoring, Shift-Left DevSecOps CI/CD.
4. Quantitative Proof: Always verify composite Availability (series/parallel), MTBF/MTTR, allowed downtime, or DR transfer time ≤ RTO!`,
    mcqs: [
      {
        q: 'Which of the following is NOT one of NIST’s five essential characteristics of Cloud Computing?',
        options: ['On-demand self-service', 'Rapid elasticity', 'Dedicated single-tenant physical tape backup', 'Measured service'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'NIST-এর ৫টি বৈশিষ্ট্য: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity ও Measured service — ==Dedicated physical tape backup== এর অন্তর্ভুক্ত নয়!'
      },
      {
        q: 'Under the Cloud Shared Responsibility Model, in which model does the customer remain responsible for patching the guest Operating System?',
        options: ['SaaS', 'PaaS', 'IaaS', 'FaaS (Serverless)'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==IaaS==-এ CSP কেবল হার্ডওয়্যার ও হাইপারভাইজার চালায় — Guest OS প্যাচিং, রানটাইম, অ্যাপ ও ডেটা সম্পূর্ণ গ্রাহকের দায়িত্ব!'
      },
      {
        q: 'Which cloud model runs event-driven code functions automatically without managing servers and bills only for actual execution time?',
        options: ['FaaS (Serverless)', 'Cold Site DR', 'Type-2 Hypervisor', 'Bare-Metal Colocation'],
        ans: 0,
        tag: 'BCC',
        examTag: 'BCC',
        exp: '==FaaS / Serverless== (যেমন AWS Lambda) ইভেন্ট এলে কোড চালায়, idle থাকলে খরচ শূন্য!'
      },
      {
        q: 'Which hypervisor type runs directly on bare-metal server hardware without an underlying host Operating System?',
        options: ['Type-1 Hypervisor (e.g., ESXi, KVM)', 'Type-2 Hypervisor (e.g., VirtualBox)', 'Browser Sandbox', 'Docker CLI'],
        ans: 0,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Type-1 (Bare-Metal) Hypervisor== সরাসরি হার্ডওয়্যারের ওপর চলে বলে প্রোডাকশন ডেটা সেন্টারে সর্বোচ্চ পারফরম্যান্স ও কম ওভারহেড দেয়।'
      },
      {
        q: 'How do Linux containers (Docker) achieve lightweight startup and high density compared with traditional Virtual Machines?',
        options: ['By emulating separate CPUs for every app', 'By sharing the host OS kernel while isolating processes via namespaces and cgroups', 'By eliminating RAM usage', 'By bundling a full Windows OS inside every image'],
        ans: 1,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'কন্টেইনার হোস্টের ==Linux Kernel শেয়ার করে== এবং namespaces ও cgroups দিয়ে বিচ্ছিন্নতা নিশ্চিত করে — তাই Guest OS লাগে না!'
      },
      {
        q: 'In Kubernetes, what is the smallest deployable scheduling unit?',
        options: ['Cluster', 'Pod', 'Ingress', 'NodePool'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Kubernetes-এ ==Pod== হলো সবচেয়ে ছোট deployable একক (যাতে ১ বা একাধিক কন্টেইনার একই নেটওয়ার্ক IP ও স্টোরেজ শেয়ার করে)।'
      },
      {
        q: 'Which Kubernetes object exposes HTTP/HTTPS routes externally by hostname/path and typically performs TLS termination?',
        options: ['ConfigMap', 'Secret', 'Ingress', 'DaemonSet'],
        ans: 2,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==Ingress== Layer 7 HTTP/HTTPS রাউটিং (host/path ভিত্তিক) ও TLS termination পরিচালনা করে বিভিন্ন Service-এ ট্র্যাফিক পাঠায়।'
      },
      {
        q: 'What is the core guiding principle of NIST SP 800-207 Zero Trust Architecture?',
        options: ['Trust everyone inside the corporate VPN', 'Never Trust, Always Verify (continuous, identity-centric authorization)', 'Disable encryption on internal LANs', 'Place all databases in the DMZ'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'Zero Trust-এর মূল মন্ত্র হলো ==“Never Trust, Always Verify”== — নেটওয়ার্কের ভেতরে থাকলেও প্রতিটি অনুরোধ পরিচয় ও ঝুঁকি দেখে যাচাই করতে হয়!'
      },
      {
        q: 'In Disaster Recovery, what does RPO (Recovery Point Objective) measure?',
        options: ['Maximum acceptable downtime after a failure', 'Maximum acceptable age/amount of data loss measured backward in time', 'Total annual hardware warranty cost', 'Latency of a TLS handshake'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==RPO== হলো বিপর্যয়ে সর্বোচ্চ কত সময়ের ডেটা হারানো গ্রহণযোগ্য (backup frequency নির্ধারণ করে); আর **RTO** হলো সর্বোচ্চ ডাউনটাইম!'
      },
      {
        q: 'Which DR site strategy keeps a fully mirrored live copy synchronized in real time for near-zero RPO and seconds-level RTO?',
        options: ['Cold Site', 'Warm Site', 'Hot Site (Active-Active)', 'Local USB drive only'],
        ans: 2,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '==Hot Site (Active-Active)== সবচেয়ে ব্যয়বহুল হলেও রিয়েল-টাইম সিঙ্ক থাকায় **near-zero RPO ও RTO** নিশ্চিত করে।'
      },
      {
        q: 'In the modern 3-2-1-1-0 backup rule, what do the extra “1” and “0” stand for?',
        options: ['1 password and 0 firewalls', '1 immutable/air-gapped (offline) copy and 0 verified restore-test errors', '1 local server and 0 encryption', '1 tape per branch and 0 cloud links'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: 'আধুনিক 3-2-1-1-0 নিয়মে অতিরিক্ত **1** = ==immutable/offline কপি== (র‍্যানসমওয়্যার প্রতিরোধ!) এবং **0** = ==0 restore-test error==!'
      },
      {
        q: 'Approximately how much total downtime per year is allowed under a 99.9% ("Three Nines") availability SLA (365-day year)?',
        options: ['5.26 minutes', '52.56 minutes', '8.76 hours (525.6 minutes)', '3.65 days'],
        ans: 2,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '`0.001 × 525,600 min =` ==525.6 min = 8.76 hours/yr==! (মনে রাখো: 99.99% = 52.56 min, 99.999% = 5.26 min!)'
      },
      {
        q: 'Approximately how much downtime per year corresponds to a 99.999% ("Five Nines") telecom/payment SLA?',
        options: ['5.26 minutes', '52.56 minutes', '8.76 hours', '43.2 minutes'],
        ans: 0,
        tag: 'BTCL',
        examTag: 'BTCL',
        exp: '`0.00001 × 525,600 min =` ==5.256 min/yr (≈ 315.4 s/yr)==!'
      },
      {
        q: 'Three components each have availability 99% (0.99) and are connected in SERIES (all must work). What is the composite system availability?',
        options: ['99.9999%', '99.00%', '97.03%', '96.00%'],
        ans: 2,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সিরিজে গুণফল: `0.99 × 0.99 × 0.99 = 0.970299 ≈` ==97.03%== (একক উপাদানের চেয়েও কম!)'
      },
      {
        q: 'Two independent database servers each have 99% (0.99) availability and run in PARALLEL redundancy. What is their combined availability?',
        options: ['98.01%', '99.00%', '99.50%', '99.99%'],
        ans: 3,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'সমান্তরালে সূত্র: `1 − (1 − 0.99)² = 1 − (0.01)² = 1 − 0.0001 =` ==0.9999 = 99.99%==!'
      },
      {
        q: 'If a server has MTBF = 990 hours and MTTR = 10 hours, what is its availability?',
        options: ['90%', '98%', '99%', '99.9%'],
        ans: 2,
        tag: 'BCC',
        examTag: 'BCC',
        exp: 'সূত্র: `A = MTBF / (MTBF + MTTR) = 990 / (990 + 10) = 990 / 1,000 =` ==0.99 = 99%==।'
      },
      {
        q: 'Which DevSecOps testing technique analyzes application SOURCE CODE without executing the program?',
        options: ['DAST (Dynamic Application Security Testing)', 'SAST (Static Application Security Testing)', 'Chaos Engineering', 'Canary Rollback'],
        ans: 1,
        tag: 'Combined Bank IT',
        examTag: 'Combined Bank IT',
        exp: '==SAST== কোড রান না করেই সোর্স কোড বিশ্লেষণ করে (white-box); বিপরীতে **DAST** চলমান অ্যাপে বাইরে থেকে পরীক্ষা করে (black-box)!'
      },
      {
        q: 'In a Blue-Green deployment strategy, what is the primary operational benefit?',
        options: ['Eliminates the need for backups', 'Enables near-zero-downtime switchover and instant rollback to the previous environment', 'Doubles password entropy automatically', 'Replaces load balancers'],
        ans: 1,
        tag: 'BCC',
        examTag: 'BCC',
        exp: '==Blue-Green==-এ দুটি পূর্ণ পরিবেশ থাকায় নতুন সংস্করণে যাচাই শেষে ট্র্যাফিক ঘোরানো যায় এবং সমস্যা হলে তাৎক্ষণিক **rollback** করা যায়!'
      },
      {
        q: 'Which Kubernetes component enforces Zero Trust east-west Pod-to-Pod traffic restrictions inside a cluster?',
        options: ['NetworkPolicy (with CNI plugin)', 'Dockerfile ENV', 'DNS PTR record', 'Public README'],
        ans: 0,
        tag: 'BUET CSE',
        examTag: 'BUET CSE',
        exp: 'Kubernetes ==NetworkPolicy== micro-segmentation তৈরি করে কোন Pod কার সাথে কথা বলতে পারবে তা নিয়ন্ত্রণ করে!'
      },
      {
        q: 'A bank requires zero data loss risk from ransomware on backups. Which backup design property directly prevents attackers from encrypting stored backup copies?',
        options: ['Storing backups on the same file share as production', 'Immutable / WORM and offline (air-gapped) backup copies', 'Using unencrypted FTP transfers', 'Disabling restore testing'],
        ans: 1,
        tag: 'BB AP',
        examTag: 'BB AP',
        exp: '==Immutable (WORM) ও offline/air-gapped== ব্যাকআপ পরিবর্তন বা মুছে ফেলা যায় না — তাই র‍্যানসমওয়্যার আক্রমণেও দ্রুত পুনরুদ্ধার নিশ্চিত থাকে!'
      }
    ],
    written: [
      {
        q: 'Explain the NIST five characteristics of Cloud Computing and compare IaaS, PaaS, SaaS, and FaaS using the Shared Responsibility Model. Recommend a deployment model (Public/Private/Hybrid) for a Commercial Bank in Bangladesh with justification.',
        marks: '10 Marks • BB AP',
        diagram: 'fig-net-firewall-cloud',
        framework: '1) 5 NIST characteristics -> 2) IaaS/PaaS/SaaS/FaaS + Shared Responsibility split (Fig. NT9.1b) -> 3) Hybrid Cloud recommendation for CBS vs customer-facing channels (data residency).',
        modelAnswer: `1. NIST SP 800-145 Five Essential Characteristics:
• **On-demand self-service**, **Broad network access**, **Resource pooling (multi-tenancy)**, **Rapid elasticity**, and **Measured service** (pay-as-you-go metering).

2. Service Models & Shared Responsibility (Fig. NT9.1b):
• **IaaS (e.g., VMs/VPC):** CSP manages physical datacenter, hardware, and hypervisor; **Customer** manages OS patching, runtime, middleware, app, IAM, and data.
• **PaaS (e.g., managed DB/App Service):** CSP adds OS & runtime patching; **Customer** manages code, config, IAM, and data.
• **SaaS (e.g., email/CRM):** CSP runs full application stack; **Customer** remains responsible for user access (MFA/IAM), data classification, and configuration.
• **FaaS / Serverless:** Event-driven functions billed strictly per execution time (zero idle cost).

3. Recommended Banking Model — **Hybrid Cloud**:
• Keep **Core Banking Ledger (CBS), customer PII, and sensitive payment switches** on an in-country **Private Cloud / on-prem DC** (satisfying data residency & regulatory control).
• Host elastic, stateless **public web portals, marketing, and non-sensitive analytics** on **Public Cloud** behind WAF/Zero Trust links — balancing compliance, agility, and cost!`
      },
      {
        q: 'Contrast Type-1 vs Type-2 Hypervisors and Virtual Machines vs Docker Containers. Briefly explain how Kubernetes (Pod, Deployment, Service, Ingress, NetworkPolicy) orchestrates containerized banking microservices.',
        marks: '10 Marks • Combined Bank IT',
        framework: '1) Type-1 vs Type-2 examples & overhead -> 2) VM (Guest OS) vs Container (shared kernel, namespaces/cgroups) -> 3) 5 core Kubernetes objects.',
        modelAnswer: `1. Type-1 vs Type-2 Hypervisors:
• **Type-1 (Bare-Metal):** Runs directly on physical hardware (ESXi, KVM, Hyper-V) → minimal overhead, high security & production performance.
• **Type-2 (Hosted):** Runs atop a host OS (VirtualBox, VMware Workstation) → convenient for labs/dev, higher overhead.

2. Virtual Machines vs Docker Containers:
• **VM:** Includes a full **Guest OS + kernel** per instance (GB-sized, slower boot, strong hardware-level isolation).
• **Container (Docker):** Shares the **host Linux kernel** using **namespaces & cgroups** (MB-sized, second-level boot, ==3–4× higher packing density==!).

3. Core Kubernetes Orchestration Objects:
• **Pod:** Smallest deployable unit (1+ containers sharing IP/storage).
• **Deployment:** Maintains desired replica count and executes zero-downtime rolling updates/rollbacks.
• **Service:** Provides stable virtual IP & L4 load balancing across ephemeral Pods.
• **Ingress:** Handles external L7 HTTP/HTTPS host/path routing and **TLS termination**.
• **NetworkPolicy:** Enforces **Zero Trust micro-segmentation** controlling east-west Pod-to-Pod traffic.`
      },
      {
        q: 'Define Availability in terms of MTBF and MTTR, and derive the formulas for Series and Parallel composite systems. Compute (a) allowed annual downtime for 99.99% vs 99.999%, (b) composite availability of three 99.9% components in series, and (c) two 99.9% databases in parallel.',
        marks: '10 Marks • BUET CSE',
        framework: '1) A = MTBF/(MTBF+MTTR) -> 2) Series & Parallel formulas -> 3) Step-by-step exact numerical solutions for (a), (b), and (c).',
        modelAnswer: `1. Core Availability Formulas:
• A = [[MTBF|MTBF + MTTR]] (yearly total = \`365 × 24 × 60 = 525,600 min\`).
• **Series (all must work):** A_s = A₁ · A₂ · … · A_n (always weaker than weakest node!).
• **Parallel (at least 1 works):** A_p = 1 − ∏(1 − A_i).

2. Numerical Calculations:
• **(a) Annual Allowed Downtime:**
  - \`99.99% (U = 0.0001)\`: \`0.0001 × 525,600 =\` ==52.56 min/yr==
  - \`99.999% (U = 0.00001)\`: \`0.00001 × 525,600 =\` ==5.256 min/yr (315.4 s)==
• **(b) Three 99.9% Components in Series:**
  \`A_s = (0.999)^3 = 0.997003 ≈\` ==99.70%== (\`~26.25 hrs/yr\` downtime!)
• **(c) Two 99.9% Databases in Parallel:**
  \`A_p = 1 − (1 − 0.999)^2 = 1 − 10^-6 = 0.999999 =\` ==99.9999%== (\`~31.5 s/yr\` downtime!)

Takeaway: Redundancy eliminates Single Points of Failure (SPOFs) and transforms reliability by orders of magnitude.`
      },
      {
        q: 'Design an end-to-end Secure, High-Availability Cloud/Hybrid Banking Platform Blueprint covering Zero Trust (NIST SP 800-207), Disaster Recovery (RPO/RTO, 3-2-1-1-0 Rule), DevSecOps CI/CD, and BB ICT compliance checkpoints.',
        marks: '10 Marks • Master Capstone Blueprint (BB AP / BTCL / BCC)',
        diagram: 'fig-net-firewall-cloud',
        framework: '1) Perimeter & DMZ/App/DB tiering -> 2) Zero Trust (PE/PA/PEP, mTLS, micro-segmentation) -> 3) DR/HA (Active-Active/Warm, 3-2-1-1-0) -> 4) DevSecOps (SAST/DAST/Blue-Green) & BB compliance.',
        modelAnswer: `1. Layered High-Availability Architecture (Fig. NT9.1a):
• **Edge:** Global DNS (DNSSEC) → DDoS Scrubbing → CDN + WAF → Dual External NGFWs.
• **DMZ:** TLS 1.3 Reverse Proxy / API Gateway (OAuth 2.0 + OIDC + PKCE).
• **App Tier (Kubernetes / Hybrid):** Multi-AZ redundant Pods (zero SPOF), **Ingress** + internal **Service Mesh**.
• **Data Tier:** Active-Active / synchronous primary-standby RDBMS inside isolated subnet (strict Least-Privilege DB accounts, AES-256 at rest).

2. Zero Trust Architecture (NIST SP 800-207):
• "Never Trust, Always Verify" via **Policy Engine (PE) + Policy Enforcement Point (PEP)** checking user identity, MFA, device health, and context on every request.
• East-west **NetworkPolicies** + **mTLS** prevent lateral movement across microservices.

3. Disaster Recovery & Backup Resilience:
• Geo-separated **DR site** (Hot Site for payment switch: RPO ≈ 0, RTO ≤ min; Warm Site for portals).
• **3-2-1-1-0 Rule:** 3 copies, 2 media types, 1 offsite, **1 immutable/air-gapped** copy against ransomware, **0 restore-test errors**.

4. DevSecOps Pipeline & BB ICT Compliance:
• Shift-Left CI/CD: **SAST, SCA, IaC/Container scan, secret scanning, and DAST** before every **Blue-Green / Canary** release.
• Compliance: Board policy, CISO, **Segregation of Duties**, periodic VA/PT, **24×7 SIEM/SOC**, and annual live DR drills reported per **Bangladesh Bank ICT Security Guidelines**.`
      }
    ]
  }
];

module.exports = CHAPTERS_8_TO_10;
