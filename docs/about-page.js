// অধ্যবসায় — Editorial About & Manifesto Page (Zero Personal Identity, Zero Tech Jargon)
(function () {
  'use strict';

  const IMPACT_STATS = [
    { value: '২৫টি', label: 'পূর্ণাঙ্গ সাবজেক্ট বুক' },
    { value: '৮,৭০০+', label: 'যাচাইকৃত প্রশ্ন (নিয়মিত বাড়ছে)' },
    { value: '১০ম–৫০তম', label: 'বিসিএস আর্কাইভ' },
    { value: '৳০', label: 'আজীবন সম্পূর্ণ ফ্রি' }
  ];

  const BENTO_TILES = [
    {
      size: 'wide',
      tone: 'soft',
      icon: '📚',
      kicker: 'মূল পাঠাগার',
      title: '২৫টি পূর্ণাঙ্গ সাবজেক্ট বুক',
      desc: 'বিসিএস জেনারেল থেকে শুরু করে প্রকৌশল (EEE), কম্পিউটার ও আইটি (CSE/IT) এবং ব্যাংক ও IBA — সহজ বাংলা ও ইংরেজির মিশ্র ব্যাখ্যায়, পাঠ্যবইয়ের পাতার মতো ঝকঝকে গণিত, চিত্র, ধাপে ধাপে সমাধান ও শর্টকাটসহ সাজানো পূর্ণাঙ্গ সংগ্রহ।',
      pills: ['সাধারণ বিসিএস', '৬টি EEE বই', '৪টি IT বই', '৩টি ব্যাংক/IBA বই'],
      view: 'subject-care',
      cta: 'পাঠাগার খুলুন'
    },
    {
      size: 'wide',
      tone: 'default',
      icon: '🗂️',
      kicker: 'স্মার্ট আর্কাইভ',
      title: '৮,৭০০+ প্রশ্নব্যাংক ও ১০ম–৫০তম বিসিএস আর্কাইভ',
      desc: 'নিয়মিত নতুন প্রশ্ন যুক্ত হওয়া বিশাল ভান্ডার। প্রতিষ্ঠান, সাল, সরকারি গ্রেড (৯ম–২০তম) ও বিষয় একসাথে বেছে নিয়ে মুহূর্তেই নিজের পছন্দমতো প্রশ্নব্যাংক সাজিয়ে নিন। হাজার হাজার প্রশ্নের ভিড়েও চোখের পলকে লোড হয় — উত্তর দেখে পড়ুন অথবা আসল OMR বাবল শিটে পরীক্ষা দিন।',
      pills: ['মাল্টি-ফিল্টার', 'আসল OMR বাবল শিট', '৮টি কুইক প্রিসেট'],
      view: 'exam-archive',
      cta: 'আর্কাইভ দেখুন'
    },
    {
      size: 'med',
      tone: 'accent',
      icon: '🎯',
      kicker: 'সাফল্যের আসল চাবিকাঠি',
      title: 'লাইভ মডেল টেস্ট ও Mistake-to-Mastery ল্যাব',
      desc: 'আসল পরীক্ষার নীরব পরিবেশ, প্রি-সাবমিট সতর্কতা ও লিডারবোর্ড। আর যে প্রশ্নগুলো ভুল হবে, সেগুলো নিজে থেকেই জমা হবে আলাদা মিস্টেক ব্যাংকে — সেখান থেকে আবার পরীক্ষা দিয়ে দুর্বলতা চিরতরে জয় করুন।',
      pills: ['এক্সাম লক', 'মিস্টেক রি-এক্সাম', 'সাপ্তাহিক লিগ'],
      view: 'mistake-bank',
      cta: 'ল্যাব দেখুন'
    },
    {
      size: 'med',
      tone: 'default',
      icon: '🎓',
      kicker: 'উচ্চশিক্ষা ও গবেষণা',
      title: 'উচ্চশিক্ষা ও MSc / MBA ভর্তি হাব',
      desc: 'দেশের শীর্ষ বিশ্ববিদ্যালয়গুলোতে ভর্তির স্বপ্ন পূরণে ৬টি বিশেষায়িত ট্র্যাক — BUET IICT MSc, InfoSec, DU EMBA, DU IIT, JU CSE ও MIST/BUP প্রস্তুতির বিশাল প্রশ্নব্যাংক ও লিখিত গাইড।',
      pills: ['৬টি ট্র্যাক', 'লিখিত + MCQ'],
      view: 'higher-study',
      cta: 'ট্র্যাক দেখুন'
    },
    {
      size: 'med',
      tone: 'default',
      icon: '🌍',
      kicker: 'আন্তর্জাতিক মানের প্রস্তুতি',
      title: 'IELTS Complete Studio',
      desc: 'Reading, Listening অডিও, Writing (লাইভ ওয়ার্ড কাউন্টার, মূল্যায়ন ও Band 8.5 মডেল উত্তর), Speaking অনুশীলন ও ৩২৬+ উচ্চমানের ভোকাবুলারি — একাডেমিক ও জেনারেল দুই ধারার জন্যই সম্পূর্ণ স্টুডিও।',
      pills: ['৬টি পূর্ণ সিরিজ', 'ব্যান্ড ক্যালকুলেটর'],
      view: 'ielts-hub',
      cta: 'স্টুডিও খুলুন'
    },
    {
      size: 'med',
      tone: 'default',
      icon: '⌨️',
      kicker: 'হাতে-কলমে দক্ষতা',
      title: 'লাইভ বাংলা-ইংরেজি টাইপিং ও MS Office একাডেমি',
      desc: 'সরকারি চাকরির প্র্যাকটিক্যাল পরীক্ষার জন্য Avro, Bijoy ও ইংরেজি টাইপিংয়ের 3D রঙিন কীবোর্ড, স্পিড টেস্ট এবং ৫৫টি Excel, Word ও PowerPoint প্র্যাকটিক্যাল লেসন — সরাসরি অনুশীলনের সুযোগসহ।',
      pills: ['Avro • Bijoy • EN', '৫৫টি লেসন'],
      view: 'typing-office',
      cta: 'টাইপিং ল্যাব খুলুন'
    },
    {
      size: 'med',
      tone: 'default',
      icon: '🏛️',
      kicker: 'সম্পূর্ণ পথনির্দেশনা',
      title: 'ক্যারিয়ার গাইড, ভাইভা ও লিখিত আর্কাইভ',
      desc: 'বিসিএস ক্যাডার থেকে বাংলাদেশ ব্যাংক, পাওয়ার সেক্টর ও NSI — প্রতিটি পদের দায়িত্ব, কর্মপরিধি, পদোন্নতি, সুযোগ-সুবিধা, হালনাগাদ বেতন-পেনশন ক্যালকুলেটর, ৬টি বোর্ডের সম্ভাব্য ভাইভা প্রশ্নোত্তর ও ৩৪তম–৪৬তম লিখিত আর্কাইভ।',
      pills: ['বেতন-পেনশন হিসাব', '৬ বোর্ডের ভাইভা'],
      view: 'career-guide',
      cta: 'গাইড দেখুন'
    },
    {
      size: 'med',
      tone: 'default',
      icon: '📄',
      kicker: 'আপনার নোট, আপনার পরীক্ষা',
      title: 'ব্যক্তিগত PDF-to-Exam ভল্ট',
      desc: 'নিজের যেকোনো নোট বা প্রশ্নের PDF আপলোড করুন — তা থেকে মুহূর্তেই MCQ বানিয়ে OMR পরীক্ষা দিন। আপনার ফাইল থাকে সম্পূর্ণ আপনার ডিভাইসেই নিরাপদ ও গোপনীয়।',
      pills: ['১০০% ব্যক্তিগত', 'সুরক্ষিত স্ক্যান'],
      view: 'pdf-vault',
      cta: 'ভল্ট খুলুন'
    }
  ];

  const CRAFT_ITEMS = [
    {
      icon: '📖',
      title: 'বইয়ের উৎস স্লাইড-ওভার পপআপ',
      desc: 'উত্তরের ব্যাখ্যা দেখতে ক্লিক করলেই পরীক্ষার পেজ না ছেড়ে পাশে মূল বইয়ের প্রাসঙ্গিক লাইন উজ্জ্বল হয়ে দেখায়; চাইলে পুরো বইয়েও খোলা যায়।'
    },
    {
      icon: '🖍️',
      title: 'বইয়ের মতো রিডিং হাইলাইটার',
      desc: 'পড়ার সময় গুরুত্বপূর্ণ তথ্য রঙিন কলমের মতো দাগিয়ে রাখুন — পরে রিভিশনে চোখ রাখলেই এক নজরে মনে পড়ে যাবে।'
    },
    {
      icon: '🔒',
      title: 'সাবমিটের আগে সতর্কতা ও এক্সাম লক',
      desc: 'পরীক্ষা চলাকালীন উত্তর বা কোনো বিভ্রান্তিকর ট্যাগ দেখা যায় না; সাবমিটের আগে কয়টি দাগিয়েছেন ও কয়টি ফাঁকা তা জানিয়ে দেয়।'
    },
    {
      icon: '🔎',
      title: 'এক ট্যাপেই বাংলা-ইংরেজি ডিকশনারি',
      desc: 'যেকোনো ইংরেজি শব্দে ক্লিক বা সার্চ করলেই বাংলা অর্থ, শব্দের উৎস, প্রতিশব্দ-বিপরীত শব্দ ও স্পষ্ট অডিও উচ্চারণ।'
    },
    {
      icon: '📰',
      title: 'দৈনিক ২৫টি পত্রিকার সম্পাদকীয় ও কারেন্ট অ্যাফেয়ার্স',
      desc: 'প্রতিদিন সকাল ও রাতে স্বয়ংক্রিয়ভাবে হালনাগাদ হওয়া দেশি-বিদেশি বিশ্লেষণ, বানান শুদ্ধি ও প্রয়োজনীয় ভোকাবুলারি।'
    },
    {
      icon: '🎨',
      title: 'চোখের আরামে ৪টি থিম ও Zen রিডিং মোড',
      desc: 'স্নিগ্ধ Mint Sage, কাগজের মতো Warm Paper, Calm Sky ও রাতের Midnight Slate — সাথে এক ক্লিকে পূর্ণ-স্ক্রিন পড়া ও ফন্ট সাইজ বদলানো।'
    },
    {
      icon: '🃏',
      title: '3D ফ্ল্যাশকার্ড, Pomodoro ও কুইক নোটস',
      desc: 'দ্রুত মনে রাখার জন্য ডাবল-সাইড ফ্ল্যাশকার্ড, ফোকাস টাইমার, সিলেবাস প্রগ্রেস ট্র্যাকার এবং নিজের শর্ট-নোট সংরক্ষণ।'
    },
    {
      icon: '📲',
      title: 'যেকোনো ফোনে অ্যাপের মতো (অফলাইন রেডি)',
      desc: 'হোম স্ক্রিনে ইনস্টল করে নিলে আসল অ্যাপের মতোই ঝকঝকে চলে, এমনকি ইন্টারনেট না থাকলেও রিভিশন দেওয়া যায়।'
    }
  ];

  const DEEP_TABS = [
    {
      id: 'read',
      label: '📚 পড়া ও আর্কাইভ',
      headline: 'পড়াকে করে তুলুন শান্ত, গোছানো ও দীর্ঘস্থায়ী',
      summary: 'অধ্যায়ভিত্তিক পড়ার ট্র্যাকার, রিডিং হাইলাইটার, বইয়ের আসল রেফারেন্স আর চোখের পলকে লোড হওয়া বিশাল প্রশ্নব্যাংক — সবকিছু মিলে পড়াশোনায় ফিরে আসে ছন্দ।',
      links: [
        { view: 'subject-care', title: '২৫টি সাবজেক্ট কেয়ার বুক', sub: 'বিসিএস, EEE, IT ও ব্যাংক/IBA' },
        { view: 'job-solution', title: 'Job Solution Banks', sub: '৮,৭০০+ প্রশ্ন ও নিয়মিত সংযোজন' },
        { view: 'exam-archive', title: '১০ম–৫০তম বিসিএস আর্কাইভ', sub: 'সাল, গ্রেড ও প্রতিষ্ঠানভিত্তিক' },
        { view: 'editorials', title: 'দৈনিক ২৫টি পত্রিকার সম্পাদকীয়', sub: 'প্রতিদিন স্বয়ংক্রিয়ভাবে হালনাগাদ' }
      ]
    },
    {
      id: 'exam',
      label: '🎯 পরীক্ষা ও বিশ্লেষণ',
      headline: 'প্রতিটি পরীক্ষাই হোক চূড়ান্ত সাফল্যের মহড়া',
      summary: 'শুধু নম্বর জানা নয় — কোথায় ভুল হচ্ছে, কেন হচ্ছে এবং কীভাবে সেই দুর্বলতাকে শক্তিতে বদলানো যায়, তার পূর্ণাঙ্গ নির্দেশনা মিলবে প্রতিটি টেস্টের পর।',
      links: [
        { view: 'daily-challenge', title: 'Daily 10-MCQ Challenge', sub: 'প্রতিদিন ১ ক্লিকে দ্রুত অনুশীলন' },
        { view: 'custom-exam', title: 'Custom Model Test', sub: 'নিজের নিয়মে লাইভ OMR পরীক্ষা' },
        { view: 'mistake-bank', title: 'Mistake-to-Mastery Bank', sub: 'ভুল থেকে পুনরায় পরীক্ষা দিয়ে জয়' },
        { view: 'leaderboard', title: 'লাইভ লিডারবোর্ড ও লিগ', sub: 'ইতিবাচক ও সুস্থ প্রতিযোগিতা' }
      ]
    },
    {
      id: 'career',
      label: '🌍 ক্যারিয়ার, উচ্চশিক্ষা ও IELTS',
      headline: 'প্রিলির গণ্ডি পেরিয়ে ভবিষ্যতের প্রতিটি ধাপে',
      summary: 'দেশের সরকারি-স্বায়ত্তশাসিত চাকরির বিস্তারিত চিত্র, ভাইভা ও লিখিত প্রস্তুতি, শীর্ষ বিশ্ববিদ্যালয়ে উচ্চশিক্ষা এবং আন্তর্জাতিক IELTS স্কোর — সবই একসাথে।',
      links: [
        { view: 'career-guide', title: 'Govt Job & BCS Guide', sub: 'দায়িত্ব, পদোন্নতি, সুযোগ-সুবিধা ও পেনশন' },
        { view: 'viva-hub', title: 'Viva Experience Hub', sub: '৬টি বোর্ডের সম্ভাব্য প্রশ্নোত্তর' },
        { view: 'written-archive', title: 'লিখিত পরীক্ষার আর্কাইভ', sub: '৩৪তম–৪৬তম বিসিএস সংগ্রহ' },
        { view: 'ielts-hub', title: 'IELTS Complete Studio', sub: 'চার মডিউল ও ৩২৬+ ভোকাবুলারি' }
      ]
    },
    {
      id: 'tools',
      label: '🛠️ স্কিল ও ব্যক্তিগত টুলস',
      headline: 'তত্ত্বের পাশাপাশি বাস্তব দক্ষতা ও নিয়মিত অভ্যাস',
      summary: 'টাইপিং স্পিড, MS Office-এর হাতে-কলমে ব্যবহার, নিজের PDF থেকে পরীক্ষা নেওয়া এবং ফোকাস ধরে রাখার কার্যকর দৈনন্দিন সঙ্গী।',
      links: [
        { view: 'typing-office', title: 'লাইভ টাইপিং ও MS Office', sub: 'Avro, Bijoy, EN ও ৫৫টি লেসন' },
        { view: 'pdf-vault', title: 'ব্যক্তিগত PDF-to-Exam ভল্ট', sub: 'সম্পূর্ণ আপনার ডিভাইসেই নিরাপদ' },
        { view: 'flashcards', title: '3D ফ্ল্যাশকার্ড ড্রিল', sub: 'উল্টে-পাল্টে দ্রুত রিভিশন' },
        { view: 'study-timer', title: 'Pomodoro টাইমার ও নোটস', sub: 'প্রতিদিনের পড়ার হিসাব ও ট্র্যাকার' }
      ]
    }
  ];

  const COMPARE_ROWS = [
    {
      aspect: 'খরচ ও অ্যাক্সেস',
      typical: 'সীমিত ফ্রি ট্রায়াল ও গুরুত্বপূর্ণ অংশ পে-ওয়ালে লকড',
      ours: 'সবার জন্য সম্পূর্ণ ফ্রি (৳০) — কোনো লুকানো সাবস্ক্রিপশন নেই'
    },
    {
      aspect: 'উত্তরের রেফারেন্স',
      typical: 'কেবল ১ লাইনের ব্যাখ্যা — মূল বই আলাদা করে খুঁজতে হয়',
      ours: 'পাশের স্লাইড-ওভার পপআপে মূল বইয়ের আসল লাইন হাইলাইট'
    },
    {
      aspect: 'গণিত ও চিত্র',
      typical: 'প্যারাগ্রাফের মতো জটিল লেখা, বুঝতে সময় লাগে',
      ours: 'পাঠ্যবইয়ের মতো পরিষ্কার গণিত, চিত্র, ধাপে ধাপে সমাধান ও শর্টকাট'
    },
    {
      aspect: 'ভুল থেকে শেখা',
      typical: 'পরীক্ষা শেষে ভুল প্রশ্ন হারিয়ে যায়',
      ours: 'আলাদা Mistake Bank থেকে পুনরায় পরীক্ষা দিয়ে সম্পূর্ণ আয়ত্ত'
    },
    {
      aspect: 'প্রস্তুতির পরিধি',
      typical: 'একেক বিষয়ের জন্য আলাদা অ্যাপ, বই ও কোর্স',
      ours: 'প্রিলি, লিখিত, ভাইভা, উচ্চশিক্ষা, IELTS ও কম্পিউটার স্কিল এক ঠিকানায়'
    },
    {
      aspect: 'গোপনীয়তা ও নিরাপত্তা',
      typical: 'ব্যক্তিগত নোট বা ফাইলের নিরাপত্তা নিয়ে অনিশ্চয়তা',
      ours: 'কঠোর সুরক্ষায় নিজের নোট থাকে সম্পূর্ণ আপনার ডিভাইসেই'
    }
  ];

  const AUDIENCE_CARDS = [
    {
      icon: '🏛️',
      title: 'বিসিএস ও সরকারি চাকরিপ্রার্থী',
      desc: '১০ম–৫০তম বিসিএস আর্কাইভ, ২৫টি পত্রিকার বিশ্লেষণ, লিখিত কাঠামো, ভাইভা গাইড ও ক্যারিয়ার বিবরণী নিয়ে পূর্ণাঙ্গ রোডম্যাপ।'
    },
    {
      icon: '⚡',
      title: 'প্রকৌশল ও ব্যাংক / IBA পরীক্ষার্থী',
      desc: '৬টি পূর্ণাঙ্গ EEE বই, ৪টি IT/CSE বই এবং ৩টি Bank/IBA বইয়ে পাঠ্যবইয়ের মতো ধাপে ধাপে গাণিতিক সমাধান ও শর্টকাট।'
    },
    {
      icon: '🎓',
      title: 'উচ্চশিক্ষা ও IELTS প্রত্যাশী',
      desc: 'BUET, DU, JU ও MIST/BUP-এর ৬টি ভর্তি ট্র্যাকের পাশাপাশি IELTS-এর চারটি মডিউল ও ভোকাবুলারি স্টুডিও।'
    },
    {
      icon: '⌨️',
      title: 'কম্পিউটার ও প্র্যাকটিক্যাল দক্ষতা',
      desc: 'কম্পিউটার অপারেটর ও সাঁটমুদ্রাক্ষরিক পরীক্ষার জন্য বাংলা-ইংরেজি লাইভ টাইপিং এবং ৫৫টি Excel, Word ও PowerPoint অনুশীলন।'
    }
  ];

  const PROMISES = [
    { num: '০১', title: 'চিরকাল সবার জন্য ৳০', desc: 'কোনো মেধাবী শিক্ষার্থী যেন টাকার অভাবে পিছিয়ে না পড়েন — শিক্ষা ও প্রস্তুতি এখানে সবার জন্য উন্মুক্ত থাকবে।' },
    { num: '০২', title: 'গোছানো ও শান্ত পড়ার পরিবেশ', desc: 'পড়ার সময় মনোযোগ ধরে রাখার জন্য পরিচ্ছন্ন লেআউট, আরামদায়ক রঙের থিম এবং সহজ নেভিগেশন।' },
    { num: '০৩', title: 'প্রতিটি উত্তরে মূল বইয়ের স্বচ্ছতা', desc: 'অনুমানের ওপর ভরসা নয়; প্রতিটি গুরুত্বপূর্ণ তথ্যের সাথে থাকবে মূল পাঠ্যাংশের সুস্পষ্ট রেফারেন্স।' },
    { num: '০৪', title: 'ব্যক্তিগত নোট ও তথ্যের পূর্ণ সুরক্ষা', desc: 'আপনার আপলোড করা PDF, নোট ও পড়ার অগ্রগতি থাকবে সম্পূর্ণ নিরাপদ ও আপনার নিয়ন্ত্রণে।' }
  ];

  const ROADMAP_ITEMS = [
    { phase: 'ধাপ ১', title: 'আরও প্রাঞ্জল ও স্বাভাবিক বাংলা অডিও রিভিশন', desc: 'সংবিধানের অনুচ্ছেদ, তারিখ ও গুরুত্বপূর্ণ তথ্যগুলো স্বাভাবিক বিরতি ও স্পষ্ট উচ্চারণে শোনার উপযোগী অভিজ্ঞতা।' },
    { phase: 'ধাপ ২', title: 'আরও সমৃদ্ধ প্রশ্নব্যাংক ও লিখিত মডেল উত্তর', desc: 'নতুন চাকরির ট্র্যাক, অধ্যায়ভিত্তিক হাজারো নতুন প্রশ্ন এবং লিখিত পরীক্ষার আরও বিস্তারিত উত্তর-কাঠামো।' },
    { phase: 'ধাপ ৩', title: 'দুর্বলতাভিত্তিক ব্যক্তিগত ডেইলি স্টাডি রুটিন', desc: 'আপনার লক্ষ্য পরীক্ষা, সময় ও পরীক্ষার ফলাফল বিশ্লেষণ করে প্রতিদিনের স্মার্ট পড়ার তালিকা।' },
    { phase: 'চলমান', title: 'পরীক্ষার্থীদের মতামত নিয়ে নিরবচ্ছিন্ন মানোন্নয়ন', desc: 'আপনাদের প্রতিটি পরামর্শ ও বাস্তব অভিজ্ঞতাকে গুরুত্ব দিয়ে নিয়মিত আরও দ্রুত, নির্ভুল ও সুন্দর করে তোলা।' }
  ];

  const state = {
    activeTab: 'read'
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

  function buildTabPanelHtml(tabId) {
    const tab = DEEP_TABS.find(t => t.id === tabId) || DEEP_TABS[0];
    return `
      <div class="ab-deep-panel">
        <div class="ab-deep-copy">
          <h3>${esc(tab.headline)}</h3>
          <p>${esc(tab.summary)}</p>
        </div>
        <div class="ab-deep-links">
          ${tab.links.map(l => `
            <button type="button" class="ab-deep-link" data-jump-view="${esc(l.view)}">
              <div>
                <strong>${esc(l.title)}</strong>
                <span>${esc(l.sub)}</span>
              </div>
              <span class="ab-deep-arrow" aria-hidden="true">→</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function render() {
    const host = document.getElementById('aboutPageContainer');
    if (!host) return;

    host.innerHTML = `
      <div class="ab-page bn-text">
        <!-- 1. MINIMALIST MANIFESTO HERO -->
        <header class="ab-hero">
          <div class="ab-eyebrow">বাংলাদেশের শিক্ষার্থীদের জন্য • আজীবন সম্পূর্ণ ফ্রি (৳০)</div>
          <div class="ab-seal" aria-hidden="true">অ</div>
          <h1 class="ab-hero-title">স্বপ্ন বড় হলে, সুযোগের কোনো সীমা থাকা উচিত নয়।</h1>
          <p class="ab-hero-sub">
            <strong>অধ্যবসায়</strong> বাংলাদেশের প্রতিটি পরীক্ষার্থীর জন্য তৈরি একটি শান্ত, গোছানো ও আধুনিক শিক্ষার ঠিকানা — যেখানে বিসিএস, ব্যাংক, প্রকৌশল, সরকারি চাকরি, উচ্চশিক্ষা, IELTS এবং বাস্তব জীবনের প্রয়োজনীয় দক্ষতা একসাথে গড়ে ওঠে।
          </p>
          <div class="ab-hero-cta">
            <button type="button" class="btn btn-primary ab-cta-lg" data-jump-view="subject-care">📖 পড়া শুরু করুন</button>
            <button type="button" class="btn btn-outline ab-cta-lg" data-jump-view="custom-exam">🎯 লাইভ মডেল টেস্ট দিন</button>
          </div>
          <div class="ab-impact-ribbon">
            ${IMPACT_STATS.map(s => `
              <div class="ab-impact-item">
                <strong>${esc(s.value)}</strong>
                <span>${esc(s.label)}</span>
              </div>
            `).join('')}
          </div>
        </header>

        <!-- 2. EDITORIAL STORY LETTER -->
        <section class="ab-story">
          <span class="ab-kicker">আমাদের গল্প</span>
          <blockquote class="ab-pullquote">“মেধার কোনো মূল্যতালিকা হয় না।”</blockquote>
          <div class="ab-story-body">
            <p>
              বাংলাদেশের প্রত্যন্ত কোনো উপজেলার ছোট পড়ার টেবিল থেকে শুরু করে বিশ্ববিদ্যালয়ের হল — প্রতি বছর লাখো তরুণ একই স্বপ্ন নিয়ে দিনরাত পরিশ্রম করেন। কিন্তু ভালো প্রস্তুতির পথটা প্রায়ই হয়ে ওঠে বিচ্ছিন্ন আর ব্যয়বহুল: একটি বিষয়ের জন্য বই, পরীক্ষার জন্য আলাদা অ্যাপ, ইংরেজির জন্য ভিন্ন কোর্স, আবার টাইপিং বা অফিস শেখার জন্য আরেক ঠিকানা।
            </p>
            <p>
              একটি সহজ বিশ্বাস থেকেই <strong>অধ্যবসায়</strong>-এর যাত্রা শুরু — যদি দেশের প্রতিটি শিক্ষার্থীর হাতে কোনো খরচ ছাড়াই একটি পরিচ্ছন্ন, নির্ভুল ও আধুনিক প্ল্যাটফর্ম তুলে দেওয়া যায়, তবে অর্থনৈতিক অবস্থান নয়, শুধু মেধা ও পরিশ্রমই গড়ে দেবে আগামীর বাংলাদেশ।
            </p>
          </div>
          <div class="ab-journey-line" aria-label="প্রস্তুতির ধারাবাহিক ধাপ">
            <span>পড়া</span>
            <span>হাইলাইট</span>
            <span>রিভিশন</span>
            <span>পরীক্ষা</span>
            <span>ভুল থেকে শেখা</span>
            <span>প্র্যাকটিক্যাল দক্ষতা</span>
          </div>
        </section>

        <!-- 2B. QUICK START & NEWSPAPER REVOLUTION -->
        <section class="ab-section">
          <div class="ab-section-head">
            <span class="ab-kicker">বড় পরিবর্তন</span>
            <h2>পত্রিকা ও সম্পাদকীয় পড়ায় নতুন দিগন্ত</h2>
            <p>আগে ১০–১৫টি পত্রিকা ঘেঁটে দরকারি লেখা খুঁজতেই ১–২ ঘণ্টা চলে যেত। এখন ২৫টি দেশি-বিদেশি পত্রিকার (বাংলা ১২, বাংলাদেশি ইংরেজি ৬, আন্তর্জাতিক ৭) সম্পাদকীয় দিনে ২ বার স্বয়ংক্রিয়ভাবে এক জায়গায় আসে — সিলেবাস ট্যাগ, পুরোনো তারিখের আর্কাইভ এবং যেকোনো শব্দে ১-ট্যাপ বাংলা অর্থ, উৎস ও উচ্চারণসহ। প্রতিদিন ২০–৩০ মিনিটেই একসাথে ভোকাবুলারি, কারেন্ট অ্যাফেয়ার্স, লিখিত অনুবাদ, ভাইভা বিশ্লেষণ ও IELTS Reading তৈরি হয়।</p>
          </div>
          <div class="ab-audience-grid">
            <article class="ab-audience-card"><div class="ab-audience-icon" aria-hidden="true">01</div><h3>পড়ুন (অ্যাকাউন্ট ছাড়াই)</h3><p>সাবজেক্ট কেয়ার, প্রশ্নব্যাংক বা আজকের সম্পাদকীয় খুলুন — শব্দে ট্যাপ করলেই অর্থ ও উচ্চারণ।</p></article>
            <article class="ab-audience-card"><div class="ab-audience-icon" aria-hidden="true">02</div><h3>নিজেকে যাচাই করুন</h3><p>কাস্টম OMR মডেল টেস্ট বা আর্কাইভে পরীক্ষা দিন — প্রতিটি উত্তরের সাথেই মূল বইয়ের উৎস।</p></article>
            <article class="ab-audience-card"><div class="ab-audience-icon" aria-hidden="true">03</div><h3>ফ্রি অ্যাকাউন্টে সেভ রাখুন</h3><p>Mistake Bank, হাইলাইট, নোটস ও অগ্রগতি ফোন-পিসি সব জায়গায় সুরক্ষিত রাখুন।</p></article>
            <article class="ab-audience-card"><div class="ab-audience-icon" aria-hidden="true">📰</div><h3>আজকের সম্পাদকীয়</h3><p>২৫টি পত্রিকার সর্বশেষ বিশ্লেষণ, কারেন্ট অ্যাফেয়ার্স ও পড়ার কৌশল এক ক্লিকেই দেখুন।</p></article>
          </div>
        </section>

        <!-- 3. ASYMMETRIC BENTO SHOWCASE GRID -->
        <section class="ab-section">
          <div class="ab-section-head">
            <span class="ab-kicker">প্ল্যাটফর্মের জগৎ</span>
            <h2>এক ঠিকানায় প্রস্তুতির সম্পূর্ণ পরিসর</h2>
            <p>প্রাথমিক পাঠ থেকে শুরু করে চূড়ান্ত ভাইভা, উচ্চশিক্ষা ও বাস্তব দক্ষতা — প্রতিটি অংশ সাজানো হয়েছে গভীর যত্নে।</p>
          </div>

          <div class="ab-bento">
            ${BENTO_TILES.map(t => `
              <article class="ab-bento-card ${t.size === 'wide' ? 'is-wide' : ''} tone-${esc(t.tone)}">
                <div class="ab-bento-top">
                  <span class="ab-bento-icon" aria-hidden="true">${esc(t.icon)}</span>
                  <span class="ab-bento-kicker">${esc(t.kicker)}</span>
                </div>
                <h3>${esc(t.title)}</h3>
                <p>${esc(t.desc)}</p>
                <div class="ab-bento-pills">
                  ${t.pills.map(p => `<span>${esc(p)}</span>`).join('')}
                </div>
                <button type="button" class="ab-bento-link" data-jump-view="${esc(t.view)}">
                  ${esc(t.cta)} <span aria-hidden="true">→</span>
                </button>
              </article>
            `).join('')}
          </div>
        </section>

        <!-- 4. MICRO-CRAFT SHOWCASE + INTERACTIVE DEEP-DIVE TABS -->
        <section class="ab-section ab-craft-band">
          <div class="ab-section-head">
            <span class="ab-kicker">সূক্ষ্ম অভিজ্ঞতা</span>
            <h2>ক্ষুদ্র ডিটেইলে বড় যত্ন</h2>
            <p>একটি সত্যিকারের ভালো প্ল্যাটফর্ম চেনা যায় তার ছোট ছোট সুবিধার মাধ্যমে — যা প্রতিদিনের পড়াশোনাকে করে তোলে সহজ ও আনন্দময়।</p>
          </div>

          <div class="ab-craft-grid">
            ${CRAFT_ITEMS.map(c => `
              <div class="ab-craft-item">
                <div class="ab-craft-icon" aria-hidden="true">${esc(c.icon)}</div>
                <div>
                  <h3>${esc(c.title)}</h3>
                  <p>${esc(c.desc)}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="ab-deep-box">
            <div class="ab-deep-tabs" role="tablist" aria-label="মডিউল সমূহ">
              ${DEEP_TABS.map(tab => `
                <button type="button" class="ab-deep-tab ${state.activeTab === tab.id ? 'active' : ''}" data-ab-tab="${esc(tab.id)}" role="tab" aria-selected="${state.activeTab === tab.id ? 'true' : 'false'}">
                  ${esc(tab.label)}
                </button>
              `).join('')}
            </div>
            <div id="abDeepPanelHost">
              ${buildTabPanelHtml(state.activeTab)}
            </div>
          </div>
        </section>

        <!-- 5. EXECUTIVE COMPARISON TABLE -->
        <section class="ab-section">
          <div class="ab-section-head">
            <span class="ab-kicker">কেন অনন্য</span>
            <h2>প্রচলিত মাধ্যম বনাম অধ্যবসায়</h2>
            <p>এক নজরেই দেখুন পড়াশোনার মান, স্বচ্ছতা ও অভিজ্ঞতায় পার্থক্যটি কোথায়।</p>
          </div>

          <div class="ab-table-wrap">
            <table class="ab-compare-table">
              <thead>
                <tr>
                  <th>মানদণ্ড</th>
                  <th>প্রচলিত মাধ্যম</th>
                  <th class="col-ours">অধ্যবসায়</th>
                </tr>
              </thead>
              <tbody>
                ${COMPARE_ROWS.map(r => `
                  <tr>
                    <td class="cell-aspect">${esc(r.aspect)}</td>
                    <td class="cell-typical">${esc(r.typical)}</td>
                    <td class="cell-ours"><span class="ab-check" aria-hidden="true">✓</span> ${esc(r.ours)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <!-- 6. WHO BENEFITS MOST -->
        <section class="ab-section">
          <div class="ab-section-head">
            <span class="ab-kicker">কার জন্য</span>
            <h2>আপনার লক্ষ্য যাই হোক, সঙ্গী অধ্যবসায়</h2>
            <p>অর্থ ও সময় বাঁচিয়ে সঠিক দিকনির্দেশনায় প্রস্তুতি নিতে বাংলাদেশের চারটি মূল ধারার শিক্ষার্থীদের জন্য সাজানো।</p>
          </div>

          <div class="ab-audience-grid">
            ${AUDIENCE_CARDS.map(a => `
              <article class="ab-audience-card">
                <div class="ab-audience-icon" aria-hidden="true">${esc(a.icon)}</div>
                <h3>${esc(a.title)}</h3>
                <p>${esc(a.desc)}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <!-- 7. FOUR UNBREAKABLE PROMISES -->
        <section class="ab-section">
          <div class="ab-section-head">
            <span class="ab-kicker">আমাদের অঙ্গীকার</span>
            <h2>যে চারটি নীতি থেকে কখনো সরব না</h2>
          </div>

          <div class="ab-promises-grid">
            ${PROMISES.map(p => `
              <div class="ab-promise-card">
                <span class="ab-promise-num" aria-hidden="true">${esc(p.num)}</span>
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.desc)}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 8. VISUAL TIMELINE ROADMAP -->
        <section class="ab-section">
          <div class="ab-section-head">
            <span class="ab-kicker">ভবিষ্যৎ পরিকল্পনা</span>
            <h2>সামনে আরও বড় পথচলা</h2>
            <p>সময়ের সাথে তাল মিলিয়ে শিক্ষার্থীদের প্রকৃত চাহিদা অনুযায়ী প্ল্যাটফর্মটি নিয়মিত আরও সমৃদ্ধ হচ্ছে।</p>
          </div>

          <div class="ab-timeline">
            ${ROADMAP_ITEMS.map(r => `
              <div class="ab-tl-item">
                <div class="ab-tl-dot" aria-hidden="true"></div>
                <div class="ab-tl-content">
                  <span class="ab-tl-phase">${esc(r.phase)}</span>
                  <h3>${esc(r.title)}</h3>
                  <p>${esc(r.desc)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 9. ICONIC CLOSING MANIFESTO -->
        <footer class="ab-closing">
          <div class="ab-seal ab-seal-sm" aria-hidden="true">অ</div>
          <h2>অধ্যবসায় — বাংলাদেশের মেধার সাথে, সবসময়।</h2>
          <p>
            কোনো খরচ নয়, কোনো কোলাহল নয়। প্রতিদিনের একটু একটু নিরবচ্ছিন্ন প্রচেষ্টাই একদিন গড়ে তুলবে আপনার সবচেয়ে বড় সাফল্য।
          </p>
          <div class="ab-closing-cta">
            <button type="button" class="btn btn-primary ab-cta-lg" data-jump-view="subject-care">📖 পড়া শুরু করুন</button>
            <button type="button" class="btn btn-outline ab-cta-lg" data-jump-view="exam-archive">🗂️ বিসিএস আর্কাইভ</button>
            <button type="button" class="btn btn-outline ab-cta-lg" data-jump-view="typing-office">⌨️ টাইপিং ও স্কিল ল্যাব</button>
          </div>
        </footer>
      </div>
    `;

    // Clean delegated click handlers
    host.onclick = (e) => {
      const tabBtn = e.target.closest('[data-ab-tab]');
      if (tabBtn) {
        const nextTab = tabBtn.dataset.abTab || 'read';
        state.activeTab = nextTab;
        host.querySelectorAll('[data-ab-tab]').forEach(btn => {
          const isAct = btn.dataset.abTab === nextTab;
          btn.classList.toggle('active', isAct);
          btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
        });
        const panelHost = host.querySelector('#abDeepPanelHost');
        if (panelHost) panelHost.innerHTML = buildTabPanelHtml(nextTab);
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
