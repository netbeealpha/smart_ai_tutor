import { QuizQuestion } from '../types';

export const SAMPLE_TOPIC_PRESETS = [
  {
    topic: 'Quantum Computing সহজ বাংলায় বুঝিয়ে দাও',
    subject: 'science',
    level: 'higher-secondary',
    depth: 'detailed',
    badge: 'Trending Physics'
  },
  {
    topic: 'English Passive Voice এর নিয়ম ও বাস্তব উদাহরণ',
    subject: 'english',
    level: 'secondary',
    depth: 'summary',
    badge: 'SSC Grammar'
  },
  {
    topic: 'অয়লারের সূত্র ও জটিল সংখ্যা (Euler\'s Formula in Complex Numbers)',
    subject: 'math',
    level: 'higher-secondary',
    depth: 'detailed',
    badge: 'HSC Math'
  },
  {
    topic: 'Python এ Object Oriented Programming (OOP) এর ৪টি স্তম্ভ',
    subject: 'programming',
    level: 'university-job',
    depth: 'detailed',
    badge: 'ICT & CS'
  },
  {
    topic: 'বাংলাদেশের সংবিধানের মূলনীতি ও গুরুত্বপূর্ণ অনুচ্ছেদসমূহ',
    subject: 'job-prep',
    level: 'university-job',
    depth: 'flashcards',
    badge: 'BCS Exam'
  }
];

export const QUICK_CHAT_CHIPS = [
  'আমার একটি প্যারাগ্রাফ চেক করে দাও',
  'ত্রিকোণমিতির সূত্র মনে রাখার ট্রিক',
  'আইইএলটিএস রাইটিং টাস্ক-২ টিপস',
  'সালোকসংশ্লেষণ প্রক্রিয়ার ৩টি ধাপ',
  'এইচএসসি পদার্থবিজ্ঞান গতিবিদ্যা শর্টকাট',
  'Java vs Python এর মূল পার্থক্য কি?'
];

export const SAMPLE_QUIZZES: Record<string, QuizQuestion[]> = {
  default: [
    {
      id: 'q1',
      question: 'আলো যখন এক মাধ্যম থেকে অন্য মাধ্যমে প্রবেশ করে দিক পরিবর্তন করে, তখন এই ঘটনাকে কী বলে?',
      options: [
        { key: 'A', text: 'প্রতিফলন (Reflection)' },
        { key: 'B', text: 'প্রতিসরণ (Refraction)' },
        { key: 'C', text: 'বিচ্ছুরণ (Dispersion)' },
        { key: 'D', text: 'ব্যতিচার (Interference)' }
      ],
      correctAnswer: 'B',
      explanation: 'আলো যখন একটি স্বচ্ছ মাধ্যম থেকে অন্য স্বচ্ছ মাধ্যমে তির্যকভাবে প্রবেশ করে, তখন মাধ্যমের ঘনত্বের পার্থক্যের কারণে আলোর গতিবেগ ও দিক পরিবর্তিত হয়। একে আলোর প্রতিসরণ (Refraction) বলে।'
    },
    {
      id: 'q2',
      question: 'Identify the correct passive form of: "The teacher delivered an inspiring lecture."',
      options: [
        { key: 'A', text: 'An inspiring lecture is delivered by the teacher.' },
        { key: 'B', text: 'An inspiring lecture was delivered by the teacher.' },
        { key: 'C', text: 'An inspiring lecture has been delivered by the teacher.' },
        { key: 'D', text: 'The teacher was inspiring while delivering lecture.' }
      ],
      correctAnswer: 'B',
      explanation: 'Past Indefinite Tense এর Passive Voice গঠনে Subject + was/were + V3 + by + Object নিয়ম অনুসরণ করতে হয়। এখানে "delivered" ছিল Past tense, তাই "was delivered" সঠিক উত্তর।'
    },
    {
      id: 'q3',
      question: 'কম্পিউটার বিজ্ঞানে "Binary Search" অ্যালগরিদমের Time Complexity কোনটি (Best case বাদ দিলে Average/Worst)?',
      options: [
        { key: 'A', text: 'O(n)' },
        { key: 'B', text: 'O(n²)' },
        { key: 'C', text: 'O(log n)' },
        { key: 'D', text: 'O(1)' }
      ],
      correctAnswer: 'C',
      explanation: 'বাইনারি সার্চ প্রতিটি ধাপে সাজানো ডেটাসেটকে দুই ভাগে বিভক্ত করে ফেলে (Divide and Conquer)। তাই এর টাইম কমপ্লেক্সিটি O(log n)।'
    },
    {
      id: 'q4',
      question: 'কোন রক্তের গ্রুপকে "সর্বজনীন গ্রহীতা" (Universal Recipient) বলা হয়?',
      options: [
        { key: 'A', text: 'O Positive (O+)' },
        { key: 'B', text: 'O Negative (O-)' },
        { key: 'C', text: 'AB Positive (AB+)' },
        { key: 'D', text: 'A Positive (A+)' }
      ],
      correctAnswer: 'C',
      explanation: 'AB+ রক্তের ব্যক্তিদের প্লাজমায় A বা B কোনো অ্যান্টিবডি থাকে না এবং Rh ফ্যাক্টর উপস্থিত থাকে। ফলে তারা যেকোনো গ্রুপের রক্ত গ্রহণ করতে পারে।'
    },
    {
      id: 'q5',
      question: 'যদি f(x) = x³ - 3x হয়, তবে f\'(2) এর মান কত হবে?',
      options: [
        { key: 'A', text: '6' },
        { key: 'B', text: '9' },
        { key: 'C', text: '12' },
        { key: 'D', text: '3' }
      ],
      correctAnswer: 'B',
      explanation: 'f\'(x) = d/dx(x³ - 3x) = 3x² - 3। এখন x = 2 বসালে: f\'(2) = 3(2)² - 3 = 3(4) - 3 = 12 - 3 = 9।'
    }
  ]
};
