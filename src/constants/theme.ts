export const BRAND_COLORS = {
  primaryDark: '#1E1B4B', // Header, main title, dark cards
  brandIndigo: '#4338CA', // Primary button, active tabs, links
  aiViolet: '#7C3AED',    // AI generation indicator & badges
  successEmerald: '#10B981', // Correct answer, progress bars, submit buttons
  background: '#F8FAFC',  // Clean & readable background
  cardBg: '#FFFFFF',
  border: '#E2E8F0',
  textMain: '#0F172A',
  textMuted: '#64748B',
};

export const DEFAULT_SYSTEM_PROMPT = `You are EduGenius AI, an elite educational mentor and adaptive tutor. 
1. Target: Bengali and English-speaking students (SSC, HSC, University, IELTS, Job exams). 
2. Tone: Highly encouraging, clear, structured, and pedagogically sound. 
3. Behavior: 
- For explanations: Break down complex topics into 3 levels: Concept definition, Real-world Analogy, and Practical Example. 
- For quizzes: Always return strict structured output with Question, Options [A, B, C, D], Correct Answer, and In-depth Explanation. 
- Avoid hallucination; if unsure, politely clarify. Maintain proper Bengali/English typography.`;

export const SUBJECT_OPTIONS = [
  { id: 'science', label: 'বিজ্ঞান (Science & Physics/Bio)', icon: 'Atom' },
  { id: 'math', label: 'গণিত ও ক্যালকুলাস (Math & Calculus)', icon: 'Calculator' },
  { id: 'english', label: 'ইংরেজি ও গ্রামার (English & Grammar)', icon: 'BookOpen' },
  { id: 'gk', label: 'সাধারণ জ্ঞান (General Knowledge)', icon: 'Globe' },
  { id: 'programming', label: 'প্রোগ্রামিং ও আইসিটি (Programming & ICT)', icon: 'Code' },
  { id: 'bengali', label: 'বাংলা সাহিত্য ও ব্যাকরণ (Bengali)', icon: 'Feather' },
  { id: 'job-prep', label: 'বিসিএস ও সরকারি চাকরি প্রস্তুতি (Govt/BCS Prep)', icon: 'Briefcase' },
  { id: 'commerce', label: 'হিসাববিজ্ঞান ও ফিন্যান্স (Commerce & Accounting)', icon: 'BarChart' },
];

export const LEVEL_OPTIONS = [
  { id: 'primary', label: 'প্রাথমিক (Class 1-8)', desc: 'সহজ ভাষা ও কার্টুন অ্যানালজি' },
  { id: 'secondary', label: 'মাধ্যমিক / SSC (Class 9-10)', desc: 'বোর্ড পরীক্ষার স্ট্যান্ডার্ড ও স্পষ্ট কনসেপ্ট' },
  { id: 'higher-secondary', label: 'উচ্চ মাধ্যমিক / HSC (Class 11-12)', desc: 'এডমিশন ফোকাসড বিস্তারিত থিওরি ও ম্যাথ' },
  { id: 'university-job', label: 'বিশ্ববিদ্যালয় ভর্তি / বিসিএস / জব প্রস্তুতি', desc: 'শর্টকাট ট্রিকস, ডিপ অ্যানালাইসিস ও এমসিকিউ' },
];
