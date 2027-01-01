// অধ্যবসায় — About & Platform Vision Hub (100% Free, Zero Personal Identity)
// Purely highlights learning, Bangladesh's candidates, vision, macro & micro features, and roadmap.
(function () {
  'use strict';

  const FILTER_CHIPS = [
    { id: 'all', label: '🌟 সব ফিচার (১৩)' },
    { id: 'books', label: '📚 বই ও প্রশ্নব্যাংক' },
    { id: 'exams', label: '🎯 লাইভ এক্সাম ও মিস্টেক ল্যাব' },
    { id: 'higher', label: '🌍 উচ্চশিক্ষা, ক্যারিয়ার ও IELTS' },
    { id: 'tools', label: '⌨️ টাইপিং, PDF ও টুলস' },
    { id: 'micro', label: '✨ মাইক্রো-ফিচার ও UX' }
  ];

  const KPI_ITEMS = [
    { value: '২৫টি', label: 'পূর্ণাঙ্গ সাবজেক্ট বুক', sub: 'জেনারেল + EEE + IT + Bank/IBA' },
    { value: '৮,৭০১+', label: 'যাচাইকৃত প্রশ্নব্যাংক', sub: '১০০% বইয়ের উৎস-সংযুক্ত' },
    { value: '১০ম–৫০তম', label: 'বিসিএস ও মাল্টি-ফিল্টার আর্কাইভ', sub: 'সাল, গ্রেড ও প্রতিষ্ঠানভিত্তিক' },
    { value: '৬টি', label: 'উচ্চশিক্ষা ও অ্যাডমিশন ট্র্যাক', sub: 'BUET • DU • JU • MIST/BUP' },
    { value: '৫৫টি', label: 'MS Office + লাইভ টাইপিং ল্যাব', sub: 'Avro • Bijoy • English' },
    { value: '৳০', label: 'আজীবন সম্পূর্ণ ফ্রি', sub: 'কোনো বিজ্ঞাপন বা পে-ওয়াল নেই' }
  ];

  const DIFF_ITEMS = [
    {
      badge: 'খরচ ও স্বচ্ছতা',
      icon: '💎',
      title: '১০০% ফ্রি (৳০) ও বিজ্ঞাপনমুক্ত',
      typical: 'সাধারণ অ্যাপগুলোতে শুরুতে ফ্রি দেখিয়ে পরে প্রিমিয়াম প্যাকেজ, লকড কনটেন্ট ও বিরক্তিকর বিজ্ঞাপন থাকে।',
      ours: 'অধ্যবসায়-এর প্রতিটি বই, লাইভ OMR পরীক্ষা, IELTS হাব, টাইপিং ল্যাব ও PDF Vault সবার জন্য সমানভাবে সম্পূর্ণ উন্মুক্ত — কোনো লুকানো চার্জ নেই।'
    },
    {
      badge: 'ভেরিফায়েড রেফারেন্স',
      icon: '📖',
      title: 'প্রতিটি MCQ-তে “বইয়ের উৎস” পপআপ',
      typical: 'বেশিরভাগ প্ল্যাটফর্মে উত্তরের পাশে শুধু ১ লাইনের ব্যাখ্যা থাকে — মূল বইয়ের কোথা থেকে প্রশ্নটি এসেছে তা খুঁজে বের করতে হয়।',
      ours: 'ব্যাখ্যায় ক্লিক করলেই পরীক্ষার পেজ না ছেড়ে ডান পাশে স্লাইড-ওভার পপআপে মূল বইয়ের প্রাসঙ্গিক লাইন হাইলাইট হয়ে সামনে আসে।'
    },
    {
      badge: 'পাঠ্যবই মানের গণিত',
      icon: '📐',
      title: 'Stacked-Fraction ম্যাথ ও SVG ডায়াগ্রাম',
      typical: 'সাধারণ ওয়েবসাইটে সমীকরণগুলো প্যারাগ্রাফের মতো লেখা থাকে, ফলে দুর্বল শিক্ষার্থীদের বুঝতে কষ্ট হয়।',
      ours: 'আসল পাঠ্যবইয়ের মতো ভগ্নাংশ ফরম্যাট, পরিষ্কার SVG সার্কিট/ডায়াগ্রাম, ভেঙে ভেঙে ধাপে ধাপে সমাধান এবং শর্টকাট ট্রিকস।'
    },
    {
      badge: 'বৈজ্ঞানিক রিভিশন',
      icon: '🧠',
      title: 'Mistake-to-Mastery + Spaced Repetition',
      typical: 'পরীক্ষা শেষ হলেই ভুল প্রশ্নগুলো হারিয়ে যায় — একই ভুল পরীক্ষার্থী বারবার করতে থাকেন।',
      ours: 'প্রতিটি ভুল প্রশ্ন অটোমেটিক Mistake Bank-এ জমা হয়; সেখান থেকে পুনরায় পরীক্ষা দিয়ে মাস্টার না করা পর্যন্ত রিভিশন চক্র চলতে থাকে।'
    },
    {
      badge: 'সম্পূর্ণ ইকোসিস্টেম',
      icon: '🌐',
      title: 'প্রিলি থেকে লিখিত, ভাইভা, IELTS ও স্কিল ল্যাব',
      typical: 'প্রিলির জন্য এক সাইট, ইংরেজির জন্য আরেক অ্যাপ, আর টাইপিং বা Excel শেখার জন্য আলাদা কোর্স কিনতে হয়।',
      ours: 'চাকরির প্রিলি, লিখিত, ভাইভা, উচ্চশিক্ষা (BUET/DU/JU), IELTS Band 9 প্রস্তুতি ও সরকারি চাকরির প্র্যাকটিক্যাল কম্পিউটার স্কিল সব এক ছাদের নিচে।'
    },
    {
      badge: 'সুরক্ষা ও গোপনীয়তা',
      icon: '🛡️',
      title: '৭-স্তরের সাইবার নিরাপত্তা ও লোকাল প্রাইভেসি',
      typical: 'বাইরের আনভেরিফায়েড স্ক্রিপ্ট বা পাবলিক আপলোডে ব্যক্তিগত নোট ও ডিভাইস ঝুঁকিতে পড়ে।',
      ours: 'কঠোর CSP, স্ব-হোস্টেড PDF ইঞ্জিন এবং ডিভাইস-ভিত্তিক IndexedDB স্টোরেজের কারণে আপনার আপলোড করা PDF কখনো আপনার অনুমতি ছাড়া বাইরে যায় না।'
    }
  ];

  const BENEFIT_ITEMS = [
    {
      icon: '💸',
      title: 'হাজার হাজার টাকা সাশ্রয়',
      desc: 'কোচিংয়ের ব্যয়বহুল শিট, আলাদা প্রশ্নব্যাংক, প্রিমিয়াম এক্সাম সাবস্ক্রিপশন ও টাইপিং/MS Office কোর্স ফি ছাড়াই মানসম্মত প্রস্তুতি।'
    },
    {
      icon: '⚡',
      title: 'প্রস্তুতির মূল্যবান সময় রক্ষা',
      desc: 'Zero-Lag ৩০ Q/page প্যাজিনেশন ও ফোকাস-রক্ষাকারী লাইভ সার্চের ফলে সাধারণ ফোনেও মুহূর্তের মধ্যে কাঙ্ক্ষিত প্রশ্ন ও টপিক পাওয়া যায়।'
    },
    {
      icon: '🎯',
      title: 'নেগেটিভ মার্কিংয়ে পূর্ণ নিয়ন্ত্রণ',
      desc: 'রিয়েল OMR বাবল শিট, Exam Lock, প্রি-সাবমিট আন-অ্যান্সারড অ্যালার্ট ও কনফিডেন্স অ্যানালিটিক্স পরীক্ষার হলে অপ্রয়োজনীয় ভুল কমায়।'
    },
    {
      icon: '🧩',
      title: 'দীর্ঘস্থায়ী স্মৃতিশক্তি ও গভীর বোঝাপড়া',
      desc: 'Reading Highlighter, 3D Flashcards, Active Recall এবং ধাপে ধাপে ব্যাখ্যাসহ গণিতের কারণে মুখস্থের বদলে মূল ধারণা মজবুত হয়।'
    },
    {
      icon: '🚀',
      title: 'প্রিলি থেকে চূড়ান্ত নিয়োগ পর্যন্ত আত্মবিশ্বাস',
      desc: 'শুধু MCQ নয় — লিখিত আর্কাইভ, সম্ভাব্য ভাইভা প্রশ্নোত্তর, ক্যারিয়ার রোডম্যাপ, টাইপিং স্পিড টেস্ট ও Excel স্যান্ডবক্স একসাথে প্রস্তুত করে।'
    },
    {
      icon: '📲',
      title: 'যেকোনো সময়, যেকোনো ডিভাইসে পড়াশোনা',
      desc: 'Android, iPhone ও পিসির সব ব্রাউজারে মসৃণভাবে চলে; PWA হিসেবে হোম স্ক্রিনে ইনস্টল করে অফলাইনেও রিভিশন দেওয়া যায়।'
    }
  ];

  const FEATURE_CLUSTERS = [
    {
      id: 'books-25',
      cat: 'books',
      icon: '📚',
      tag: 'Core Books',
      title: '২৫টি পূর্ণাঙ্গ সাবজেক্ট কেয়ার বুক',
      desc: 'সহজ বাংলা ও ইংরেজি মিশ্র ব্যাখ্যায় সাজানো পূর্ণাঙ্গ ডিজিটাল পাঠাগার — মূল বইয়ের বিকল্প হিসেবে সম্পূর্ণ নির্ভরযোগ্য।',
      view: 'subject-care',
      jumpLabel: 'সাবজেক্ট কেয়ার খুলুন',
      micros: [
        'BCS জেনারেল সিলেবাসের প্রতিটি বিষয় + ৬টি BCS Technical EEE পূর্ণাঙ্গ বই (Circuits, Machines, Power, Electronics, Comm/Control/8085, Measurements/EM/Signals)',
        '৪টি পূর্ণাঙ্গ IT & CSE বই এবং ৩টি Bank & IBA প্রস্তুতি বই — অধ্যায়ভিত্তিক সাজানো ও ব্যাখ্যাসহ যাচাইকৃত MCQ',
        'পাঠ্যবই মানের Stacked-Fraction ম্যাথ ফন্ট, পরিষ্কার SVG সার্কিট ও ডায়াগ্রাম, ভেঙে ভেঙে ধাপে ধাপে সমাধান ও এক্সাম শর্টকাট',
        'অধ্যায়ভিত্তিক “✓ পড়া শেষ” প্রগ্রেস ট্র্যাকার এবং পড়ার সময় গুরুত্বপূর্ণ লাইন মার্ক করার জন্য বিল্ট-ইন Reading Highlighter'
      ]
    },
    {
      id: 'job-bank',
      cat: 'books',
      icon: '💼',
      tag: '8,701+ Verified Qs',
      title: '৮,৭০১+ প্রশ্নের Job Solution Bank',
      desc: 'বিগত বছরের গুরুত্বপূর্ণ চাকরির প্রশ্নগুলোকে ৬টি সুপার-ফাস্ট ব্যাংকে ভাগ করে রাখা হয়েছে যাতে মোবাইল ডেটাতেও পলকে লোড হয়।',
      view: 'job-solution',
      jumpLabel: 'Job Bank দেখুন',
      micros: [
        'তিনটি শেখার মোড: Read Mode (উত্তর দেখে পড়া), Self-Test (মনে মনে চেষ্টা করে উত্তর খোলা) এবং সরাসরি OMR Exam (-0.25 নেগেটিভ মার্ক)',
        'Zero-Lag Smart Pagination (প্রতি পেজে ৩০টি প্রশ্ন) + পেজ জাম্প ড্রপডাউন — হাজার হাজার প্রশ্নেও কোনো ল্যাগ নেই',
        'ফোকাস-রক্ষাকারী ১৮০ms ডিবাউন্সড লাইভ সার্চ — মোবাইলে টাইপ করার সময় কীবোর্ড বা কার্সর হারায় না',
        'প্রতিটি প্রশ্নের সাথে ১০০% যাচাইকৃত “📖 বইয়ের উৎস” ও তাৎক্ষণিক ০ms OMR বাবল সিলেকশন'
      ]
    },
    {
      id: 'exam-archive',
      cat: 'books',
      icon: '🗂️',
      tag: 'Multi-Filter Engine',
      title: 'BCS ১০ম–৫০তম ও Multi-Filter Exam Archive',
      desc: 'নিজের ইচ্ছামতো যেকোনো বিসিএস, সাল, সরকারি গ্রেড বা প্রতিষ্ঠান ফিল্টার করে মুহূর্তেই কাস্টম প্রশ্নব্যাংক বা OMR পরীক্ষা বানান।',
      view: 'exam-archive',
      jumpLabel: 'এক্সাম আর্কাইভ খুলুন',
      micros: [
        'একসাথে ৫টি ফিল্টার: প্রতিষ্ঠান (NSI, BB/Bank, PSC ইত্যাদি) × বিসিএস ১০ম–৫০তম এডিশন গ্রিড × সাল/যুগ (২০২০ কোভিড ইয়ারসহ) × গ্রেড (৯ম–২০তম) × ২৫টি বিষয়',
        '৮টি ১-ট্যাপ কুইক প্রিসেট (যেমন ৪৫তম/৪৬তম/৩৫তম বিসিএস, NSI, ১৬তম গ্রেড, ৯ম গ্রেড ও ২০২০ সালের প্রশ্ন)',
        'মডার্ন ২০০ মার্ক ও ক্লাসিক ১০০ মার্কের স্পষ্ট বিভাজন + কাস্টম প্রশ্নসংখ্যা, সময় ও নেগেটিভ মার্ক নির্ধারণ',
        'কার্ড ভিউ ও আসল OMR বাবল শিট (ক/খ/গ/ঘ) — উভয় মোডেই পরীক্ষা ও ৩০ Q/page রিভিউ সুবিধা'
      ]
    },
    {
      id: 'source-popup',
      cat: 'micro',
      icon: '🔍',
      tag: 'Micro-Feature Star',
      title: 'বইয়ের উৎস স্লাইড-ওভার পপআপ ও অটো-হাইলাইট',
      desc: 'উত্তর যাচাই করতে গিয়ে পরীক্ষার স্ক্রিন থেকে হারিয়ে যাওয়ার বিরক্তি চিরতরে দূর করে আমাদের স্মার্ট সোর্স রেফারেন্স ড্রয়ার।',
      view: 'job-solution',
      jumpLabel: 'ব্যাখ্যা পপআপ দেখুন',
      micros: [
        'যেকোনো প্রশ্নের “বইয়ের উৎস” বাটনে ক্লিক করলে পেজ বদলায় না — ডান পাশে মসৃণ স্লাইড-ওভার পপআপে মূল তথ্য খুলে যায়',
        'উত্তরের সাথে মিলে যাওয়া মূল প্যারাগ্রাফ, বাক্য বা তথ্য স্বয়ংক্রিয়ভাবে উজ্জ্বল হাইলাইট হয়ে চোখে পড়ে',
        'প্রয়োজনে “📖 সম্পূর্ণ বইয়ে খুলুন →” ক্লিক করলে হাইলাইটসহ আসল অধ্যায়ে নিয়ে যায়',
        'ব্যাক করে ফিরে আসলেই অস্থায়ী হাইলাইট স্বয়ংক্রিয়ভাবে পরিষ্কার হয়ে যায় — পড়ার অভিজ্ঞতা থাকে ঝকঝকে'
      ]
    },
    {
      id: 'live-exams',
      cat: 'exams',
      icon: '🎯',
      tag: 'Live Assessment',
      title: 'Custom Model Test, Daily 10-MCQ ও Leaderboard',
      desc: 'আসল পরীক্ষার চাপ ও পরিবেশ অনুশীলনের জন্য তৈরি পূর্ণাঙ্গ লাইভ এক্সাম সিস্টেম ও সুস্থ প্রতিযোগিতার প্ল্যাটফর্ম।',
      view: 'custom-exam',
      jumpLabel: 'মডেল টেস্ট শুরু করুন',
      micros: [
        'Exam Lock প্রটেকশন: লাইভ পরীক্ষা চলাকালীন কোনো উত্তর, ব্যাখ্যা বা প্রশ্নের কঠিনতা ট্যাগ দেখা যাবে না — যাতে মনোযোগ নষ্ট না হয়',
        'প্রি-সাবমিট কনফার্মেশন: ১০টির মধ্যে কয়টি দাগিয়েছেন ও কয়টি ফাঁকা আছে, সাবমিট করার আগে স্পষ্টভাবে নিশ্চিত করবে',
        '০ms ইনস্ট্যান্ট OMR ক্লিক আপডেট, কনফিডেন্স অ্যানালিটিক্স এবং প্রতিদিন ১ ক্লিকে Daily 10-MCQ Challenge',
        'লাইভ লিডারবোর্ড, সাপ্তাহিক ২০-জনের ফ্রেন্ডলি লিগ এবং মেধাভিত্তিক ক্যাডার র‍্যাঙ্ক ল্যাডার (শিক্ষানবিশ থেকে সচিব পর্যন্ত)'
      ]
    },
    {
      id: 'mistake-bank',
      cat: 'exams',
      icon: '❌',
      tag: 'Active Recall Lab',
      title: 'Mistake-to-Mastery Bank (ভুল থেকে জয়)',
      desc: 'বিশ্বের সেরা লার্নিং সিস্টেমগুলোর Active Recall ও Spaced Repetition নীতি অনুসরণ করে তৈরি দুর্বলতা কাটানোর ল্যাব।',
      view: 'mistake-bank',
      jumpLabel: 'Mistake Bank খুলুন',
      micros: [
        'যে কোনো পরীক্ষায় ভুল করা প্রশ্ন অটোমেটিকভাবে Mistake Bank-এ জমা হয়ে যায় — আলাদা করে খাতায় লিখতে হয় না',
        'ভুল প্রশ্নগুলো পড়ে সরাসরি এখান থেকেই রি-এক্সাম দেওয়া যায়; আবার ভুল হলে তালিকায় থেকে যায় ডাবল রিভিশনের জন্য',
        'টানা সঠিক উত্তর দিলে ধাপে ধাপে স্কিল মাস্টারি ল্যাডারে উন্নীত হয় ও আত্মবিশ্বাস বাড়ে',
        'ইতিবাচক ও মোটিভেশনাল রেজাল্ট স্কোরকার্ড (প্রিন্ট/PDF সেভযোগ্য) ও সাবজেক্টভিত্তিক Weak-Subject Analyzer'
      ]
    },
    {
      id: 'higher-study',
      cat: 'higher',
      icon: '🎓',
      tag: '6 Admission Tracks',
      title: 'উচ্চশিক্ষা ও MSc / MBA অ্যাডমিশন হাব',
      desc: 'দেশের শীর্ষ বিশ্ববিদ্যালয়গুলোতে উচ্চশিক্ষা ও ইনফরমেশন সিকিউরিটি/আইসিটি অ্যাডমিশনের জন্য ডেডিকেটেড ৬টি ট্র্যাক।',
      view: 'higher-study',
      jumpLabel: 'উচ্চশিক্ষা হাব খুলুন',
      micros: [
        '৬টি ট্র্যাক: BUET IICT MSc, InfoSec, DU EMBA, DU IIT/ICT, JU MSc CSE এবং MIST / BUP',
        '“⭐ স্পেশাল ১০০” ও “🔥 ফুল ইউনিফায়েড পুল (৮৮০–১,৫২০+ Q)” — ১ ক্লিকেই প্র্যাকটিসের পরিধি বাড়ানোর টগল',
        'MCQ-এর পাশাপাশি লিখিত প্রস্তুতি গাইড ও বিষয়ভিত্তিক ব্যাখ্যা',
        'প্রতি পেজে ৩০টি প্রশ্ন (Zero-Lag Pagination) ও ইনস্ট্যান্ট লাইভ সার্চ'
      ]
    },
    {
      id: 'ielts-hub',
      cat: 'higher',
      icon: '🌍',
      tag: 'Band 9 Prep',
      title: 'IELTS Complete Hub (চারটি মডিউল একসাথে)',
      desc: 'Academic ও General Training পরীক্ষার্থীদের জন্য অরিজিনাল ৬টি সিরিজসহ সম্পূর্ণ সেলফ-স্টাডি ও স্কোর অ্যাসেসমেন্ট স্টুডিও।',
      view: 'ielts-hub',
      jumpLabel: 'IELTS হাব খুলুন',
      micros: [
        'অফিশিয়াল Band Score Calculator + ৪৮টি Reading প্রশ্ন (স্প্লিট ভিউ ও Reading Highlighter-সহ)',
        'Listening ল্যাবে ৩৬টি প্রশ্ন, ব্রিটিশ/আমেরিকান অডিও প্লেয়ার এবং ট্রান্সক্রিপ্ট হাইড/শো কন্ট্রোল',
        'Writing Studio: ১২টি Task 1/Task 2 প্রশ্ন, লাইভ ওয়ার্ড কাউন্টার, কাউন্টডাউন টাইমার, অফলাইন ৪-ক্রাইটেরিয়া রুব্রিক অ্যানালাইজার এবং ১৫০+/২৫০+ শব্দের Band 8.5 মডেল উত্তর',
        'Speaking Viva সিমুলেটর (৪৮টি প্রম্পট, ১মিনিট/২মিনিট টাইমার ও প্রাইভেট ভয়েস রেকর্ডিং প্লেব্যাক) + ৩২৬+ Band 7–9 ভোকাবুলারি ও কুইজ'
      ]
    },
    {
      id: 'career-viva-written',
      cat: 'higher',
      icon: '🏛️',
      tag: 'Career & Written',
      title: 'BD Govt Career Guide, Viva ও Written Archive',
      desc: 'নতুনদের জন্য বাংলাদেশের সরকারি, স্বায়ত্তশাসিত ও প্রকৌশল চাকরির পূর্ণাঙ্গ মানচিত্র এবং প্রিলি-পরবর্তী প্রস্তুতির ভান্ডার।',
      view: 'career-guide',
      jumpLabel: 'ক্যারিয়ার গাইড খুলুন',
      micros: [
        'বিসিএস ক্যাডার, বাংলাদেশ ব্যাংক, বাণিজ্যিক ব্যাংক, NSI, PSC/BPSC, পাওয়ার সেক্টর (PGCB/BPDB/DESCO/NESCO/BREB), পেট্রোবাংলা ও গ্যাস ফিল্ডসহ বিস্তৃত জব গাইড',
        'প্রতিটি পদের ক্ষমতা, দায়িত্ব, পোস্টিং, পদোন্নতির ধাপ ও আপডেটেড আনুমানিক বেতন-বোনাস-পেনশন ক্যালকুলেটর',
        '৬টি বোর্ডের (BCS, NSI, BJS, BPSC, IBA ও Bank) সম্ভাব্য ভাইভা প্রশ্নোত্তর ও অভিজ্ঞতাভিত্তিক গাইডলাইন (স্পষ্ট ডিসক্লেমারসহ)',
        '৩৪তম–৪৬তম বিসিএস লিখিত পরীক্ষার প্রশ্ন ও সম্ভাব্য উত্তর-কাঠামো আর্কাইভ'
      ]
    },
    {
      id: 'typing-office',
      cat: 'tools',
      icon: '⌨️',
      tag: 'Skill Academy',
      title: 'Live Typing Lab ও MS Office Practical Academy',
      desc: 'তত্ত্বের পাশাপাশি কম্পিউটার অপারেটর, সাঁটমুদ্রাক্ষরিক ও সরকারি প্র্যাকটিক্যাল পরীক্ষার জন্য রিয়েল-টাইম হ্যান্ডস-অন ট্রেনিং।',
      view: 'typing-office',
      jumpLabel: 'টাইপিং ল্যাব খুলুন',
      micros: [
        'ইংরেজি, বাংলা Avro Phonetic (যুক্তাক্ষর সাপোর্টসহ) এবং Bijoy Classic Unicode — তিনটি লাইভ টাইপিং ইঞ্জিন',
        '3D আঙুল-রঙিন ভিজ্যুয়াল কীবোর্ড, মেকানিক্যাল কী সাউন্ড, সরকারি ২০/২৫ WPM ও ৯০% অ্যাকুরেসি ইভ্যালুয়েটর এবং Weak Keys Heatmap',
        '৬০ সেকেন্ডের Keyboard Shortcut Reflex Game — শর্টকাট মুখস্থ হবে খেলার ছলে',
        '৫৫টি প্র্যাকটিক্যাল MS Office লেসন: ৩০টি Excel লেসন (১৪টি লাইভ CSP-নিরাপদ ফর্মুলা স্যান্ডবক্সসহ), ১৫টি Word ও ১০টি PowerPoint লেসন'
      ]
    },
    {
      id: 'pdf-vault',
      cat: 'tools',
      icon: '📄',
      tag: 'Zero-Trust Vault',
      title: 'Private PDF-to-Exam Personal Vault',
      desc: 'আপনার নিজস্ব নোট বা প্রশ্নের PDF থেকে সরাসরি OMR পরীক্ষা বানিয়ে প্র্যাকটিস করুন — সম্পূর্ণ আপনার ডিভাইসেই সুরক্ষিতভাবে।',
      view: 'pdf-vault',
      jumpLabel: 'PDF Vault খুলুন',
      micros: [
        '৩টি এক্সট্রাকশন ইঞ্জিন: বাংলা/ইংরেজি MCQ পার্সার (নিচের Answer Key সহ), অফলাইন Note-to-MCQ জেনারেটর এবং অপশনাল ফ্রি Gemini AI এক্সট্রাক্টর',
        'Cross-Check ও Accuracy ওয়ার্কবেঞ্চ: ডুপ্লিকেট বা উত্তরহীন প্রশ্ন ফ্ল্যাগ, ইনলাইন এডিটর এবং JSON এক্সপোর্ট/ইমপোর্ট',
        'ফুল-ফ্রিডম কাস্টম OMR এক্সাম (২–৫ অপশন, নেগেটিভ মার্ক ও সময় নির্ধারণ) + স্ব-হোস্টেড PDF.js ক্যানভাস রিডার',
        '৭-স্তরের সাইবার নিরাপত্তা স্ক্যানার: ভুয়া পলিগ্লট ফাইল, /JavaScript, /Launch, /EmbeddedFile ও XSS ব্লক করে এবং সব ডাটা লোকাল IndexedDB-তে রাখে'
      ]
    },
    {
      id: 'editorial-dict',
      cat: 'books',
      icon: '📰',
      tag: 'Daily Sync + Smart Search',
      title: 'দৈনিক সম্পাদকীয়, Current Affairs ও স্মার্ট ডিকশনারি',
      desc: 'প্রতিদিন স্বয়ংক্রিয়ভাবে হালনাগাদ হওয়া দেশি-বিদেশি সংবাদ বিশ্লেষণ ও তাৎক্ষণিক ভোকাবুলারি মাস্টারি।',
      view: 'editorials',
      jumpLabel: 'দৈনিক সম্পাদকীয় পড়ুন',
      micros: [
        'প্রতিদিন ২ বার অটো-আপডেট হওয়া ২৫টি বাংলাদেশি ও আন্তর্জাতিক পত্রিকার সম্পাদকীয় ও সিলেবাস-ট্যাগকৃত Current Affairs',
        'BCS Word Master ও Right/Wrong Spelling কার্ড (অডিও উচ্চারণসহ) এবং নিজস্ব Word Bank সংরক্ষণ',
        'গ্লোবাল স্মার্ট সার্চ: যেকোনো শব্দ লিখলেই বাংলা-ইংরেজি অর্থ, ল্যাটিন উৎস (যদি থাকে), Synonym ও Antonym (বাংলা অর্থসহ) এবং সাইটের ভেতর থেকে সাজেশন',
        'যেকোনো ইংরেজি শব্দে ক্লিক করে পপওভার ডিকশনারি দেখা ও সার্চ বক্স খালি করলেও নিরাপদে একই পেজে থাকা'
      ]
    },
    {
      id: 'micro-ux',
      cat: 'micro',
      icon: '✨',
      tag: 'Crafted Comfort UX',
      title: 'স্মার্ট স্টাডি টুলস ও আরামদায়ক মাইক্রো-ফিচার',
      desc: 'দীর্ঘ সময় মনোযোগ দিয়ে পড়ার জন্য ছোট ছোট কিন্তু অত্যন্ত কার্যকর অসংখ্য মাইক্রো-ফিচারের নিখুঁত সমন্বয়।',
      view: 'profile',
      jumpLabel: 'প্রোফাইল ও টুলস দেখুন',
      micros: [
        '3D Flip Flashcards (উত্তর ফাঁস না হওয়া ডাবল-সাইড ড্রিল), Syllabus Progress Tracker, Pomodoro Study Timer (ক্লাউড সিঙ্কসহ) এবং Quick Revision Notes (.txt এক্সপোর্ট)',
        '৪টি চোখ-আরামদায়ক থিম: Mint Sage (ডিফল্ট), Warm Paper (Kindle Sepia), Calm Sky Light এবং Midnight Slate (Dark Mode)',
        'Zen / Full-Width Reading Mode (☰ বাটনে মসৃণ অ্যানিমেশন), Aa ফন্ট সাইজ স্কেলিং, ফ্লোটিং ↑/↓ স্ক্রল বাটন ও স্পর্শকাতর মোবাইল বটম নেভিগেশন',
        'SPA-নিরাপদ Browser Back/Forward হিস্ট্রি, রিফ্রেশ/লোগো ক্লিকে ক্লিন প্রোফাইল ওপেন, PWA অফলাইন অ্যাপ ইনস্টল এবং JSON ব্যাকআপ/রিস্টোর'
      ]
    }
  ];

  const ROADMAP_ITEMS = [
    {
      phase: 'পরবর্তী ধাপ ১',
      icon: '🎧',
      title: 'উন্নত ন্যাচারাল বাংলা Audio Revision / Podcast',
      desc: 'সংবিধানের অনুচ্ছেদ, বাংলা যুক্তবর্ণ, ধারা ও তারিখগুলো আরও স্পষ্ট, স্বাভাবিক বিরতি ও প্রাঞ্জল উচ্চারণে শোনার উপযোগী অডিও অভিজ্ঞতা।'
    },
    {
      phase: 'পরবর্তী ধাপ ২',
      icon: '📦',
      title: 'আরও বিশাল প্রশ্নব্যাংক ও লিখিত মডেল উত্তর',
      desc: 'বিষয়ভিত্তিক আরও হাজারো যাচাইকৃত MCQ, নতুন চাকরির ট্র্যাক, অধ্যায়ভিত্তিক লিখিত প্রশ্নের পূর্ণাঙ্গ উত্তর-কাঠামো ও রেফারেন্স সংযোজন।'
    },
    {
      phase: 'পরবর্তী ধাপ ৩',
      icon: '🧭',
      title: 'পার্সোনালাইজড ডেইলি স্টাডি রুটিন',
      desc: 'পরীক্ষার্থীর দুর্বল বিষয়, লক্ষ্য পরীক্ষা ও দৈনিক সময় বিশ্লেষণ করে অটো-সাজানো স্মার্ট পড়াশোনা ও রিভিশন রুটিন।'
    },
    {
      phase: 'চলমান ধারা',
      icon: '🤝',
      title: 'শিক্ষার্থীদের ফিডব্যাকভিত্তিক নিরবচ্ছিন্ন উন্নয়ন',
      desc: 'প্রতিটি ব্যবহারকারীর বাস্তব অভিজ্ঞতা, বাগ রিপোর্ট ও পরামর্শের আলোকে ডিজাইন, গতি ও কনটেন্টকে নিয়মিত আরও নিখুঁত করা।'
    }
  ];

  const state = {
    filter: 'all'
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function jumpToView(viewName) {
    if (!viewName) return;
    const navBtn = document.querySelector(`.nav-item[data-view="${viewName}"]`);
    if (navBtn) {
      navBtn.click();
      return;
    }
    if (window.BCSApp?.switchView) {
      window.BCSApp.switchView(viewName);
    }
  }

  function buildFeatureCardsHtml(activeFilter) {
    const list = activeFilter === 'all'
      ? FEATURE_CLUSTERS
      : FEATURE_CLUSTERS.filter(item => item.cat === activeFilter);

    return list.map(f => `
      <article class="about-feature-card" data-cat="${esc(f.cat)}">
        <div class="about-feature-head">
          <div class="about-feature-icon">${esc(f.icon)}</div>
          <div class="about-feature-meta">
            <span class="about-feature-tag">${esc(f.tag)}</span>
            <h3 class="bn-text">${esc(f.title)}</h3>
          </div>
        </div>
        <p class="about-feature-desc bn-text">${esc(f.desc)}</p>
        <ul class="about-micro-list bn-text">
          ${f.micros.map(m => `<li>${esc(m)}</li>`).join('')}
        </ul>
        <div class="about-feature-foot">
          <button type="button" class="btn btn-sm btn-outline about-jump-btn" data-jump-view="${esc(f.view)}">
            ${esc(f.jumpLabel)} →
          </button>
        </div>
      </article>
    `).join('');
  }

  function render() {
    const host = document.getElementById('aboutPageContainer');
    if (!host) return;

    host.innerHTML = `
      <div class="about-wrap bn-text">
        <!-- 1. HERO & VISION BANNER -->
        <section class="about-hero">
          <div class="about-hero-top">
            <div class="about-emblem" aria-hidden="true">অ</div>
            <div class="about-hero-copy">
              <span class="about-pill">🇧🇩 বাংলাদেশের জন্য ১০০% ফ্রি (৳০) ও বিজ্ঞাপনমুক্ত মেধা-প্রস্তুতি প্ল্যাটফর্ম</span>
              <h1>অধ্যবসায় — এক ঠিকানায় বাংলাদেশের পূর্ণাঙ্গ চাকরি, উচ্চশিক্ষা ও দক্ষতা প্রস্তুতি</h1>
              <p class="about-lead">
                <strong>অধ্যবসায়</strong> কেবল একটি সাধারণ প্রশ্নব্যাংক বা ব্লগ নয় — এটি বাংলাদেশের প্রতিটি পরীক্ষার্থী, শিক্ষার্থী ও চাকরিপ্রার্থীর জন্য তৈরি একটি আধুনিক, গোছানো এবং সম্পূর্ণ ফ্রি অল-ইন-ওয়ান লার্নিং ইকোসিস্টেম। বিসিএস জেনারেল ও টেকনিক্যাল (EEE/IT), ব্যাংক ও IBA, সরকারি/স্বায়ত্তশাসিত চাকরি, উচ্চশিক্ষা (BUET/DU/JU/MIST/BUP), IELTS কিংবা কম্পিউটার প্র্যাকটিক্যাল স্কিল — সবকিছুর নির্ভরযোগ্য পাঠ্যবই, যাচাইকৃত প্রশ্নব্যাংক, রিয়েল OMR পরীক্ষা ও স্মার্ট রিভিশন টুল এখন এক জায়গাতেই।
              </p>
              <div class="about-hero-actions">
                <button type="button" class="btn btn-primary about-jump-btn" data-jump-view="subject-care">📖 এখনই পড়া শুরু করুন</button>
                <button type="button" class="btn btn-outline about-jump-btn" data-jump-view="custom-exam">🎯 লাইভ মডেল টেস্ট দিন</button>
              </div>
            </div>
          </div>

          <div class="about-kpi-grid">
            ${KPI_ITEMS.map(k => `
              <div class="about-kpi-card">
                <div class="about-kpi-val">${esc(k.value)}</div>
                <div class="about-kpi-lbl">${esc(k.label)}</div>
                <div class="about-kpi-sub">${esc(k.sub)}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 2. VISION & WHY EVERYTHING UNDER ONE ROOF -->
        <section class="about-vision-grid">
          <div class="about-info-card">
            <div class="about-sec-kicker">🌟 আমাদের ভিশন</div>
            <h2>মেধা ও অধ্যবসায়ই হোক সাফল্যের একমাত্র মাপকাঠি</h2>
            <p>
              বাংলাদেশের প্রত্যন্ত গ্রাম থেকে শুরু করে বড় শহর — অর্থনৈতিক সীমাবদ্ধতার কারণে যেন কোনো মেধাবী শিক্ষার্থী মানসম্মত প্রস্তুতি থেকে পিছিয়ে না পড়েন, এটাই <strong>অধ্যবসায়</strong>-এর মূল লক্ষ্য। আমরা বিশ্বাস করি, সঠিক বই, নির্ভুল ব্যাখ্যা, নিয়মিত পরীক্ষা ও আধুনিক লার্নিং টেকনোলজি সবার হাতের নাগালে থাকা উচিত। যখন প্রতিটি শিক্ষার্থী সমান মানের রিসোর্স বিনামূল্যে পাবেন, তখনই বাংলাদেশ তার প্রকৃত মেধাবীদের খুঁজে পাবে।
            </p>
          </div>
          <div class="about-info-card">
            <div class="about-sec-kicker">🧭 কেন এক ছাদের নিচে সবকিছু?</div>
            <h2>বিচ্ছিন্নতা নয় — পূর্ণাঙ্গ প্রস্তুতির ধারাবাহিক যাত্রা</h2>
            <p>
              আজ একজন পরীক্ষার্থীকে একই দিনে পত্রিকা পড়তে হয়, বই খুঁজতে হয়, আলাদা অ্যাপে পরীক্ষা দিতে হয়, ভুল প্রশ্ন খাতায় লিখতে হয়, আবার টাইপিং বা Excel শেখার জন্য ভিন্ন প্ল্যাটফর্মে যেতে হয়। <strong>অধ্যবসায়</strong> এই পুরো প্রক্রিয়াটিকে একটি নির্বিঘ্ন চক্রে যুক্ত করেছে:
            </p>
            <div class="about-flow-pills">
              <span>📖 অধ্যায় পড়া</span>
              <span>🖍️ হাইলাইট</span>
              <span>🃏 ফ্ল্যাশকার্ড</span>
              <span>🎯 OMR পরীক্ষা</span>
              <span>❌ মিস্টেক ল্যাব</span>
              <span>✍️ লিখিত ও ভাইভা</span>
              <span>⌨️ প্র্যাকটিক্যাল স্কিল</span>
            </div>
          </div>
        </section>

        <!-- 3. WHY DIFFERENT FROM OTHERS -->
        <section class="about-section">
          <div class="about-section-head">
            <span class="about-sec-kicker">⚡ স্বতন্ত্রতা</span>
            <h2>কেন “অধ্যবসায়” সবার চেয়ে আলাদা?</h2>
            <p>শুধু বেশি কনটেন্ট নয় — শেখার পদ্ধতি, স্বচ্ছতা, গতি এবং নিরাপত্তার দিক থেকে প্রতিটি ধাপে আলাদা মানদণ্ড বজায় রাখা হয়েছে।</p>
          </div>
          <div class="about-diff-grid">
            ${DIFF_ITEMS.map(d => `
              <article class="about-diff-card">
                <div class="about-diff-top">
                  <span class="about-diff-icon">${esc(d.icon)}</span>
                  <span class="about-diff-badge">${esc(d.badge)}</span>
                </div>
                <h3>${esc(d.title)}</h3>
                <div class="about-compare-row is-typical">
                  <strong>প্রচলিত প্ল্যাটফর্ম:</strong> ${esc(d.typical)}
                </div>
                <div class="about-compare-row is-ours">
                  <strong>অধ্যবসায়:</strong> ${esc(d.ours)}
                </div>
              </article>
            `).join('')}
          </div>
        </section>

        <!-- 4. HOW CANDIDATES BENEFIT -->
        <section class="about-section">
          <div class="about-section-head">
            <span class="about-sec-kicker">🏆 পরীক্ষার্থীদের বাস্তব লাভ</span>
            <h2>একজন পরীক্ষার্থী এখান থেকে কতটা লাভবান হবেন?</h2>
            <p>প্রথম দিনের প্রস্তুতি থেকে শুরু করে চূড়ান্ত ভাইভা ও প্র্যাকটিক্যাল টেস্ট পর্যন্ত প্রতিটি ধাপে দৃশ্যমান সুবিধা।</p>
          </div>
          <div class="about-benefit-grid">
            ${BENEFIT_ITEMS.map(b => `
              <div class="about-benefit-card">
                <div class="about-benefit-icon">${esc(b.icon)}</div>
                <div>
                  <h3>${esc(b.title)}</h3>
                  <p>${esc(b.desc)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 5. MACRO TO MICRO FEATURE ENCYCLOPEDIA -->
        <section class="about-section">
          <div class="about-section-head">
            <span class="about-sec-kicker">🔬 ম্যাক্রো থেকে মাইক্রো</span>
            <h2>সম্পূর্ণ ফিচার এনসাইক্লোপিডিয়া</h2>
            <p>নিচের যেকোনো ক্যাটাগরি নির্বাচন করে প্রতিটি বড় মডিউল ও তার সূক্ষ্ম মাইক্রো-ফিচারগুলো ঘুরে দেখুন এবং এক ক্লিকেই ব্যবহার করে দেখুন।</p>
          </div>

          <div class="about-filter-bar" role="tablist" aria-label="Feature Categories">
            ${FILTER_CHIPS.map(c => `
              <button type="button" class="about-filter-chip ${state.filter === c.id ? 'active' : ''}" data-about-filter="${esc(c.id)}" role="tab" aria-selected="${state.filter === c.id ? 'true' : 'false'}">
                ${esc(c.label)}
              </button>
            `).join('')}
          </div>

          <div class="about-feature-grid" id="aboutFeatureGrid">
            ${buildFeatureCardsHtml(state.filter)}
          </div>
        </section>

        <!-- 6. FUTURE ROADMAP -->
        <section class="about-section">
          <div class="about-section-head">
            <span class="about-sec-kicker">🚀 সামনে যা আসছে</span>
            <h2>ভবিষ্যৎ রোডম্যাপ — থেমে থাকার কোনো পরিকল্পনা নেই</h2>
            <p>বাংলাদেশের শিক্ষার্থীদের বাস্তব চাহিদা মাথায় রেখে এই প্ল্যাটফর্মটি নিয়মিত আরও সমৃদ্ধ, দ্রুত ও স্মার্ট করা হচ্ছে।</p>
          </div>
          <div class="about-roadmap-grid">
            ${ROADMAP_ITEMS.map(r => `
              <div class="about-roadmap-card">
                <div class="about-roadmap-top">
                  <span class="about-roadmap-phase">${esc(r.phase)}</span>
                  <span class="about-roadmap-icon">${esc(r.icon)}</span>
                </div>
                <h3>${esc(r.title)}</h3>
                <p>${esc(r.desc)}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 7. CONFIDENT CLOSING CTA -->
        <section class="about-closing">
          <div class="about-closing-badge">🇧🇩 শিক্ষা ও প্রস্তুতি হোক সবার অধিকার</div>
          <h2>স্বপ্ন বড় হলে, প্রস্তুতিও হতে হবে নির্ভুল ও ধারাবাহিক</h2>
          <p>
            প্রতিটি সঠিক উত্তর, প্রতিটি সংশোধিত ভুল এবং প্রতিটি দিনের নিরবচ্ছিন্ন অধ্যবসায় আপনাকে আপনার কাঙ্ক্ষিত লক্ষ্যের এক ধাপ কাছে নিয়ে যাবে। কোনো খরচ নয়, কোনো জটিলতা নয় — আজই আপনার প্রস্তুতিকে দিন আধুনিক ও আত্মবিশ্বাসী গতি।
          </p>
          <div class="about-closing-actions">
            <button type="button" class="btn btn-primary about-jump-btn" data-jump-view="subject-care">📖 সাবজেক্ট কেয়ার</button>
            <button type="button" class="btn btn-outline about-jump-btn" data-jump-view="exam-archive">🗂️ বিসিএস আর্কাইভ</button>
            <button type="button" class="btn btn-outline about-jump-btn" data-jump-view="typing-office">⌨️ টাইপিং ল্যাব</button>
            <button type="button" class="btn btn-outline about-jump-btn" data-jump-view="ielts-hub">🌍 IELTS হাব</button>
          </div>
        </section>
      </div>
    `;

    // Delegated click handlers (100% CSP-safe, zero inline JS)
    host.onclick = (e) => {
      const filterBtn = e.target.closest('[data-about-filter]');
      if (filterBtn) {
        const nextFilter = filterBtn.dataset.aboutFilter || 'all';
        state.filter = nextFilter;
        host.querySelectorAll('[data-about-filter]').forEach(btn => {
          const isAct = btn.dataset.aboutFilter === nextFilter;
          btn.classList.toggle('active', isAct);
          btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
        });
        const grid = host.querySelector('#aboutFeatureGrid');
        if (grid) grid.innerHTML = buildFeatureCardsHtml(nextFilter);
        return;
      }

      const jumpBtn = e.target.closest('[data-jump-view]');
      if (jumpBtn) {
        jumpToView(jumpBtn.dataset.jumpView);
      }
    };
  }

  window.AboutPageHub = { render };
})();
