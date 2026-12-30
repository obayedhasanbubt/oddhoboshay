// Search listing for every app view. index: false = personal pages, and pages that
// mostly repeat other newspapers' text (owner to decide before they are indexed).
export const VIEWS = {
  home: { title: 'অধ্যবসায় | বিসিএস, ব্যাংক ও সরকারি চাকরির ফ্রি প্রস্তুতি', h1: 'অধ্যবসায়', description: 'বিসিএস, ব্যাংক, প্রকৌশল ও সরকারি চাকরির ফ্রি প্রস্তুতি: বিষয়ভিত্তিক বই, প্রশ্নব্যাংক, মডেল টেস্ট, ভুল প্রশ্নের রিভিশন ও দৈনিক শব্দভান্ডার।' },
  about: { title: 'আমাদের সম্পর্কে', h1: 'আমাদের সম্পর্কে', description: 'অধ্যবসায় কী, কাদের জন্য, কী কী ফ্রি পাওয়া যায় এবং কীভাবে ব্যবহার করবেন। বিসিএস ও সরকারি চাকরি প্রস্তুতির বাংলা প্ল্যাটফর্ম সম্পর্কে জানুন।' },
  'subject-care': { title: 'বিসিএস ও ব্যাংক বিষয়ভিত্তিক প্রস্তুতি', h1: 'বিষয়ভিত্তিক প্রস্তুতি: বিসিএস, ব্যাংক, EEE ও IT', description: 'বাংলা, ইংরেজি, গণিত, সাধারণ জ্ঞান, বিজ্ঞান, আইসিটি, EEE ও ব্যাংকিং: অধ্যায় অনুযায়ী নোট, টেবিল, MCQ ও লিখিত সমাধান, সম্পূর্ণ ফ্রি।', container: 'subjectCareContainer' },
  'job-solution': { title: 'জব সলিউশন প্রশ্নব্যাংক', h1: 'জব সলিউশন প্রশ্নব্যাংক', description: 'বিসিএস, ব্যাংক, NSI, প্রকৌশল ও নন-ক্যাডার চাকরির MCQ প্রশ্নব্যাংক, ব্যাখ্যাসহ উত্তর এবং OMR পরীক্ষা।', container: 'jobSolutionContainer' },
  'exam-archive': { title: 'বিসিএস প্রশ্ন আর্কাইভ (১০ম থেকে ৫০তম)', h1: 'বিসিএস ১০ম থেকে ৫০তম প্রশ্ন আর্কাইভ', description: 'সংস্থা, বিসিএস সংস্করণ, সাল, গ্রেড ও বিষয় অনুযায়ী আগের প্রশ্ন ফিল্টার করুন, পড়ুন অথবা নিজেই OMR পরীক্ষা দিন।', container: 'examArchiveContainer' },
  'exam-tracks': { title: 'পরীক্ষার ধরন ও সিলেবাস গাইড', h1: 'কোন পরীক্ষার প্রশ্ন কেমন হয়', description: 'বিসিএস, ব্যাংক, প্রকৌশল, আইটি ও অন্যান্য সরকারি পরীক্ষার প্রশ্নকর্তা, মানবণ্টন, ভাষা ও প্রস্তুতির কৌশল।', container: 'examTracksContainer' },
  'higher-study': { title: 'MSc ও MBA ভর্তি পরীক্ষার প্রস্তুতি', h1: 'MSc ও MBA ভর্তি প্রস্তুতি', description: 'BUET, IBA সহ উচ্চশিক্ষার ভর্তি পরীক্ষার ট্র্যাকভিত্তিক MCQ, লিখিত সমাধান ও মডেল টেস্ট।', container: 'higherStudyContainer' },
  'ielts-hub': { title: 'ফ্রি IELTS প্রস্তুতি', h1: 'IELTS প্রস্তুতি: Reading, Listening, Writing, Speaking', description: 'IELTS Reading, Listening, Writing ও Speaking অনুশীলন, ভোকাবুলারি কুইজ এবং ব্যান্ড স্কোর ক্যালকুলেটর, বিনামূল্যে।', container: 'ieltsHubContainer' },
  'career-guide': { title: 'বিসিএস ক্যাডার ও সরকারি চাকরির গাইড', h1: 'বিসিএস ক্যাডার ও সরকারি চাকরির ক্যারিয়ার গাইড', description: 'বিসিএস কী, কোন ক্যাডারে কী কাজ, সরকারি ও স্বায়ত্তশাসিত প্রতিষ্ঠানের চাকরি, বেতন স্কেল ও পেনশন হিসাব।', container: 'careerGuideContainer' },
  'viva-hub': { title: 'বিসিএস ও ব্যাংক ভাইভা প্রস্তুতি', h1: 'ভাইভা প্রস্তুতি: সম্ভাব্য বোর্ড ও উত্তর', description: 'বিসিএস, ব্যাংক, NSI ও প্রকৌশল চাকরির মডেল ভাইভা বোর্ড, সম্ভাব্য প্রশ্নোত্তর ও ৪৫ সেকেন্ডের মক ড্রিল।', container: 'vivaHubContainer' },
  'written-archive': { title: 'লিখিত পরীক্ষার প্রশ্ন ও মডেল সমাধান', h1: 'লিখিত পরীক্ষার প্রশ্ন ও মডেল সমাধান', description: 'বিসিএস, ব্যাংক, প্রকৌশল ও আইটি লিখিত পরীক্ষার বিষয়ভিত্তিক প্রশ্ন, মডেল উত্তর ও প্রিন্টযোগ্য শিট।', container: 'writtenArchiveContainer' },
  'custom-exam': { title: 'ফ্রি অনলাইন মডেল টেস্ট', h1: 'নিজের মতো মডেল টেস্ট দিন', description: 'বিষয়, প্রশ্ন সংখ্যা, সময় ও নেগেটিভ মার্ক বেছে OMR মডেল টেস্ট দিন। ফলাফল ও ভুল প্রশ্নের রিভিশন দেখুন।', container: 'customExamContainer' },
  vocab: { title: 'বিসিএস ও ব্যাংক ভোকাবুলারি (বাংলা অর্থসহ)', h1: 'বিসিএস, IELTS ও ব্যাংক ভোকাবুলারি', description: 'ইংরেজি শব্দের বাংলা অর্থ, উচ্চারণ, synonym ও antonym, পরীক্ষার উৎস ও উদাহরণ। কুইজ দিয়ে মনে রাখুন।', container: 'vocabBankGrid' },
  spelling: { title: 'শুদ্ধ বানান: বিসিএস ও ব্যাংক', h1: 'ভুল হওয়া ইংরেজি বানানের শুদ্ধ রূপ', description: 'বিসিএস ও ব্যাংক পরীক্ষায় বারবার আসা ইংরেজি শব্দের শুদ্ধ ও ভুল বানান, বাংলা অর্থ, উচ্চারণ ও মনে রাখার কৌশল।', container: 'spellingGrid' },
  blueprint: { title: 'বিসিএস প্রস্তুতিতে পত্রিকা পড়ার কৌশল', h1: 'বিসিএসের জন্য পত্রিকা কীভাবে পড়বেন', description: 'বিসিএস প্রিলি, লিখিত ও ভাইভায় পত্রিকার সম্পাদকীয় কীভাবে কাজে লাগে, কী পড়বেন এবং ৬০ মিনিটের দৈনিক রুটিন।', container: 'blueprintContainer' },
  'typing-office': { title: 'বাংলা ও ইংরেজি টাইপিং প্র্যাকটিস ও MS Office', h1: 'টাইপিং প্র্যাকটিস (English, অভ্র, বিজয়) ও MS Office', description: 'ব্রাউজারেই ইংরেজি, অভ্র ও বিজয় টাইপিং অনুশীলন, গতি পরীক্ষা এবং Excel, Word ও PowerPoint লেসন।', container: 'typingOfficeContainer' },
  'pdf-vault': { title: 'PDF বা নোট থেকে MCQ পরীক্ষা', h1: 'নিজের PDF বা নোট থেকে পরীক্ষা বানান', description: 'নিজের PDF, লেকচার শিট বা লেখা থেকে MCQ বের করে পরীক্ষা দিন। ফাইল আপনার ডিভাইসেই থাকে।', container: 'pdfVaultContainer' },
  flashcards: { title: 'ফ্ল্যাশকার্ড ও র‍্যাপিড ড্রিল', h1: 'ফ্ল্যাশকার্ড দিয়ে দ্রুত রিভিশন', description: 'সংবিধান, সূত্র ও ভোকাবুলারি ফ্ল্যাশকার্ড উল্টে পড়ুন, আর ৬০ সেকেন্ডের ড্রিলে যাচাই করুন।', container: 'flashcardsContainer' },
  'study-timer': { title: 'পোমোডোরো স্টাডি টাইমার', h1: 'পোমোডোরো স্টাডি টাইমার', description: 'পড়ার জন্য পোমোডোরো টাইমার, দৈনিক লক্ষ্য ও গত ৭ দিনের পড়ার হিসাব।', container: 'studyTimerContainer' },
  'syllabus-tracker': { title: 'সিলেবাস ট্র্যাকার', h1: 'সিলেবাস অগ্রগতি ট্র্যাকার', description: 'কোন অধ্যায় পড়া হয়েছে আর কোনটা বাকি, বিষয় অনুযায়ী অগ্রগতি চিহ্নিত করে রাখুন।', container: 'syllabusTrackerContainer' },
  editorials: { title: 'দৈনিক সম্পাদকীয়', index: false },
  'current-affairs': { title: 'কারেন্ট অ্যাফেয়ার্স', index: false },
  bookmarks: { title: 'সেভ করা পড়া', index: false },
  'quick-notes': { title: 'কুইক নোট', index: false },
  'mistake-bank': { title: 'ভুল প্রশ্নের ব্যাংক', index: false },
  leaderboard: { title: 'লিডারবোর্ড', index: false },
  profile: { title: 'আমার প্রোফাইল', index: false },
  admin: { title: 'অ্যাডমিন', index: false }
};

export const viewPath = (view) => (view === 'home' ? '/' : `/${view}/`);
export const viewMeta = (view) => {
  const meta = VIEWS[view] || { title: view, index: false };
  return { h1: meta.title, description: meta.description || VIEWS.home.description, index: true, ...meta };
};
