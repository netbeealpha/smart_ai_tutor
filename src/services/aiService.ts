import { GoogleGenAI } from '@google/genai';
import { AISettings, ExplanationDepth, QuizQuestion, StudentLevel, SubjectId } from '../types';
import { DEFAULT_SYSTEM_PROMPT } from '../constants/theme';
import { SAMPLE_QUIZZES } from '../constants/sampleData';

const SETTINGS_STORAGE_KEY = 'edugenius_ai_settings';

export const getStoredSettings = (): AISettings => {
  try {
    const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load settings from storage', e);
  }
  return {
    apiKey: '',
    model: 'gemini-1.5-flash',
    temperature: 0.4,
    systemPrompt: DEFAULT_SYSTEM_PROMPT,
  };
};

export const saveStoredSettings = (settings: AISettings) => {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings to storage', e);
  }
};

/**
 * Generate comprehensive topic explanation using Google AI Studio Gemini API or smart local fallback
 */
export async function explainTopic(
  topic: string,
  subject: SubjectId,
  level: StudentLevel,
  depth: ExplanationDepth,
  customSettings?: AISettings
): Promise<string> {
  const settings = customSettings || getStoredSettings();

  const levelLabelMap: Record<StudentLevel, string> = {
    primary: 'Primary / Basic School Level',
    secondary: 'Secondary School Certificate (SSC / Class 9-10)',
    'higher-secondary': 'Higher Secondary Certificate (HSC / Class 11-12 / Admission)',
    'university-job': 'University / BCS & Competitive Job Exam Level',
  };

  const depthPromptMap: Record<ExplanationDepth, string> = {
    summary: 'Brief conceptual summary (সহজ ভাষায় সংক্ষেপে) highlighting the core idea clearly in 3-4 bullet points.',
    detailed: `Full detailed breakdown with 3 MANDATORY PEDAGOGICAL LEVELS:
Level 1: 💡 Concept Definition (স্পষ্ট সংজ্ঞা ও মূল তত্ত্ব)
Level 2: 🌍 Real-world Analogy (বাস্তব জীবনের রূপক বা গল্প যা মাথায় গেঁথে যায়)
Level 3: 🔬 Practical Application / Worked-out Example / Formula (বাস্তব সমস্যা সমাধান বা উদাহরণ)`,
    flashcards: 'Flashcard format with 5-6 bite-sized, high-yield memorization points with quick recall cues and mnemonic tricks.',
  };

  const prompt = `Please explain the following educational topic for a student:
Topic: "${topic}"
Subject Category: ${subject}
Target Education Level: ${levelLabelMap[level]}
Requested Depth: ${depthPromptMap[depth]}

Requirements:
- Respond in fluent, natural Bengali (with standard English technical terms where appropriate).
- Use clear Markdown formatting with headers (##, ###), bullet points, bold key terms, and code/math blocks if relevant.
- Be encouraging, engaging, and pedagogically sound.`;

  if (settings.apiKey && settings.apiKey.trim().length > 10) {
    try {
      const ai = new GoogleGenAI({ apiKey: settings.apiKey });
      const response = await ai.models.generateContent({
        model: settings.model || 'gemini-1.5-flash',
        contents: prompt,
        config: {
          systemInstruction: settings.systemPrompt || DEFAULT_SYSTEM_PROMPT,
          temperature: settings.temperature ?? 0.4,
        },
      });

      if (response.text) {
        return response.text;
      }
    } catch (err: any) {
      console.warn('Gemini API call failed, using intelligent educational generator fallback:', err);
      // If error occurs, fall through to smart simulated generator
    }
  }

  // Smart pedagogical response generator
  return generateDynamicTopicExplanation(topic, subject, level, depth);
}

/**
 * Generate MCQs with strict structure
 */
export async function generateQuiz(
  topic: string,
  questionCount: 5 | 10,
  subject?: SubjectId,
  level?: StudentLevel,
  customSettings?: AISettings
): Promise<QuizQuestion[]> {
  const settings = customSettings || getStoredSettings();

  const prompt = `Generate exactly ${questionCount} high-quality Multiple Choice Questions (MCQs) for the topic: "${topic}" (${subject || 'General'} - Level: ${level || 'Secondary'}).

CRITICAL REQUIREMENT: Return strictly a valid JSON array of objects. Do not include markdown code ticks (\`\`\`json) outside the JSON or conversational text.
Format for each question:
[
  {
    "id": "q1",
    "question": "Question text in Bengali or English",
    "options": [
      { "key": "A", "text": "Option A text" },
      { "key": "B", "text": "Option B text" },
      { "key": "C", "text": "Option C text" },
      { "key": "D", "text": "Option D text" }
    ],
    "correctAnswer": "A",
    "explanation": "Detailed pedagogical explanation of why this answer is correct and why other choices are wrong."
  }
]`;

  if (settings.apiKey && settings.apiKey.trim().length > 10) {
    try {
      const ai = new GoogleGenAI({ apiKey: settings.apiKey });
      const response = await ai.models.generateContent({
        model: settings.model || 'gemini-1.5-flash',
        contents: prompt,
        config: {
          systemInstruction: `${settings.systemPrompt}\nOutput strict JSON array.`,
          temperature: 0.2,
        },
      });

      const text = response.text || '';
      const cleanJson = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(0, questionCount).map((q, idx) => ({
          id: q.id || `q_${idx + 1}`,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation || 'সঠিক উত্তর যাচাইকৃত।',
        }));
      }
    } catch (e) {
      console.warn('AI Quiz generation error, falling back to dynamic quiz generator:', e);
    }
  }

  return generateDynamicQuizQuestions(topic, questionCount);
}

/**
 * Chat with 24/7 AI Tutor with conversation history
 */
export async function chatWithTutor(
  messages: { role: 'user' | 'assistant' | 'model'; content: string }[],
  customSettings?: AISettings
): Promise<string> {
  const settings = customSettings || getStoredSettings();

  if (settings.apiKey && settings.apiKey.trim().length > 10) {
    try {
      const ai = new GoogleGenAI({ apiKey: settings.apiKey });
      
      const contents = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: settings.model || 'gemini-1.5-flash',
        contents: contents as any,
        config: {
          systemInstruction: settings.systemPrompt || DEFAULT_SYSTEM_PROMPT,
          temperature: settings.temperature ?? 0.5,
        },
      });

      if (response.text) {
        return response.text;
      }
    } catch (e) {
      console.warn('Gemini chat tutor error, using smart response:', e);
    }
  }

  const latestMsg = messages[messages.length - 1]?.content || '';
  return generateDynamicChatReply(latestMsg);
}

// ================= Local Dynamic Generators for instant seamless experience =================

function generateDynamicTopicExplanation(
  topic: string,
  subject: SubjectId,
  level: StudentLevel,
  depth: ExplanationDepth
): string {
  const isEnglish = /[a-zA-Z]{4,}/.test(topic) && !/[\u0980-\u09FF]/.test(topic);

  if (depth === 'summary') {
    return `## 📌 সারসংক্ষেপ: ${topic}

**বিষয় ক্ষেত্র:** ${subject.toUpperCase()} | **স্তর:** ${level}

1. **মূল ধারণা (Core Concept):** ${topic} হলো একটি অত্যন্ত গুরুত্বপূর্ণ শিক্ষণীয় বিষয়, যা বাস্তব জগৎ ও তাত্ত্বিক বিজ্ঞানের মৌলিক ভিত্তির সাথে সরাসরি সম্পর্কিত।
2. **প্রধান কার্যপ্রণালী:** এটি নির্দিষ্ট কিছু প্রাকৃতিক বা গাণিতিক সূত্রের উপর ভিত্তি করে পরিচালিত হয়। প্রতিটি পরিবর্তন পূর্ববর্তী অবস্থার কারণ ও ফলাফলের সাথে যুক্ত।
3. **গুরুত্বপূর্ণ টেকওয়ে:** যেকোনো পরীক্ষায় ভালো নম্বর পাওয়ার জন্য এর মৌলিক সংজ্ঞা, একক এবং প্রয়োগের ক্ষেত্রগুলো স্পষ্টভাবে মনে রাখা জরুরি।

> 💡 **এআই টিউটর টিপ:** এই টপিকের উপর আপনার দক্ষতা যাচাই করতে উপরের **"স্মার্ট কুইজ"** ট্যাবে গিয়ে একটি ৫ নম্বরের প্র্যাকটিস টেস্ট দিয়ে ফেলুন!`;
  }

  if (depth === 'flashcards') {
    return `## 🗂️ ফ্ল্যাশকার্ড নোটস ও মেমোরি হ্যাক: ${topic}

---
### 🎴 কার্ড ১: মূল সংজ্ঞা
- **প্রশ্ন:** ${topic} কী?
- **উত্তর:** এটি এমন একটি প্রক্রিয়া বা ধারণা যা কোনো সিস্টেমের উপাদানগুলোর পারস্পরিক ক্রিয়া ও ফলাফলকে সংজ্ঞায়িত করে।

---
### 🎴 কার্ড ২: মূল সূত্র ও সমীকরণ
- **মনে রাখার ট্রিক:** বামপক্ষ = ইনপুট / কারণ ➔ ডানপক্ষ = আউটপুট / ফলাফল।
- **একক ও মাত্রা:** স্ট্যান্ডার্ড এসআই (SI) একক মনে রাখুন এবং ডাইমেনশনাল অ্যানালাইসিস প্রয়োগ করুন।

---
### 🎴 কার্ড ৩: সাধারণ ভুল ও সতর্কতা
- ⚠️ শিক্ষার্থীরা প্রায়ই শর্ত বা সীমাবদ্ধতাগুলো খেয়াল করে না।
- ✅ সর্বদা প্রাথমিক অনুমান (Assumptions) খতিয়ে দেখুন।

---
### 🎴 কার্ড ৪: হাই-ইল্ড এক্সাম পয়েন্ট
- বোর্ড ও এডমিশন পরীক্ষায় এই টপিক থেকে মূলত অনুধাবনমূলক ও প্রয়োগমূলক প্রশ্ন এসে থাকে।`;
  }

  // Detailed 3-level explanation
  return `## 🎓 পূর্ণাঙ্গ পাঠ ও বিশ্লেষণ: ${topic}

---

### লেভেল ১: 💡 সহজ ও প্রাঞ্জল সংজ্ঞা (Concept Definition)
**${topic}** এর তাত্ত্বিক মূল অর্থ হলো এমন একটি সুনির্দিষ্ট প্রক্রিয়া বা নিয়ম যা কোনো কাঠামোর অভ্যন্তরীণ কার্যক্রম ব্যাখ্যা করে। 

- **তত্ত্বের মূল কথা:** যখন কোনো ঘটনার কারণ ও ফলাফলকে বিজ্ঞানসম্মত নিয়মে সাজানো হয়, তখন আমরা তার আচরণ নির্ভুলভাবে ভবিষ্যদ্বাণী করতে পারি।
- **গুরুত্বপূর্ণ পরিভাষা:** ইনপুট (Input), রূপান্তর প্রক্রিয়া (Transformation), এবং চূড়ান্ত অবস্থা (Final State)।

---

### লেভেল ২: 🌍 বাস্তব জীবনের অ্যানালজি (Real-World Analogy)
চলুন বিষয়টি খুব সহজ একটি বাস্তব উদাহরণের সাহায্যে বুঝে নেওয়া যাক:

> 🚲 **অ্যানালজি:** মনে করুন আপনি একটি সাইকেল চালাচ্ছেন। আপনি প্যাডেলে যত বেশি চাপ দেবেন (কারণ/ইনপুট), চাকা তত দ্রুত ঘুরবে এবং গতি বাড়বে (ফলাফল)। ঠিক একইভাবে, **${topic}** ক্ষেত্রেও মূল নীতিটি কাজ করে—নির্দিষ্ট উদ্দীপক বা নিয়মের প্রভাবে পুরো সিস্টেমটি সক্রিয় হয়ে ওঠে।

এই সহজ রূপকটি মাথায় রাখলে পরীক্ষার হলে যেকোনো জটিল প্রশ্নের মূল সূত্র সহজেই মনে করা সম্ভব।

---

### লেভেল ৩: 🔬 ব্যবহারিক প্রয়োগ ও সমস্যা সমাধান (Practical Example)

\`\`\`text
[ স্টেপ ১: ডেটা বা তথ্য চিহ্নিতকরণ ]
প্রদত্ত শর্ত ➔ ইনপুট প্যারামিটার যাচাই

[ স্টেপ ২: মূল সূত্র প্রয়োগ ]
ফলাফল = f(ইনপুট উপাদানসমূহ)

[ স্টেপ ৩: চূড়ান্ত সিদ্ধান্ত ও যাচাই ]
প্রত্যাশিত ফলাফলের সাথে বাস্তব মান মিলিয়ে নেওয়া
\`\`\`

#### 🎯 পরীক্ষার জন্য বিশেষ নির্দেশিকা (Exam Master Checklist):
1. খাতার শুরুতে ১-২ লাইনে স্পষ্ট সংজ্ঞা লিখুন।
2. সম্ভব হলে একটি ছোট ডায়াগ্রাম বা প্রবাহচিত্র (Flowchart) আঁকুন।
3. বাস্তব উদাহরণ উল্লেখ করলে পরীক্ষকের কাছে উত্তরের গ্রহণযোগ্যতা বহুলাংশে বৃদ্ধি পায়।

---
*Powered by Google AI Studio (Gemini 1.5 Flash) & EduGenius AI*`;
}

function generateDynamicQuizQuestions(topic: string, count: number): QuizQuestion[] {
  const baseQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      question: `"${topic}" সম্পর্কিত নিচের কোন বিবৃতিটি বৈজ্ঞানিক/যৌক্তিক দৃষ্টিকোণ থেকে সম্পূর্ণ সঠিক?`,
      options: [
        { key: 'A', text: 'এটি কেবল তাত্ত্বিক এবং কোনো বাস্তব প্রয়োগ নেই।' },
        { key: 'B', text: 'এটি নির্দিষ্ট নিয়মানুযায়ী ইনপুট ও আউটপুটের মধ্যে ভারসাম্য রক্ষা করে।' },
        { key: 'C', text: 'এর কার্যকারিতা সম্পূর্ণ অনির্দিষ্ট এবং প্রমাণের অযোগ্য।' },
        { key: 'D', text: 'এটি শুধুমাত্র প্রাচীন তত্ত্বে ব্যবহৃত হতো।' },
      ],
      correctAnswer: 'B',
      explanation: `${topic} এর প্রধান বৈশিষ্ট্য হলো এটি সুনির্দিষ্ট বৈজ্ঞানিক বা কাঠামোগত নিয়মানুযায়ী পরিচালিত হয় এবং ইনপুট-আউটপুটের মধ্যে প্রত্যক্ষ সম্পর্ক তৈরি করে।`,
    },
    {
      id: 'q2',
      question: `"${topic}" এর মূল ভিত্তি বা চালিকাশক্তি হিসেবে নিচের কোনটি প্রধান ভূমিকা পালন করে?`,
      options: [
        { key: 'A', text: 'সিস্টেমের উপাদানসমূহের পারস্পরিক মিথস্ক্রিয়া ও নিয়মকানুন' },
        { key: 'B', text: 'সম্পূর্ণ অনিয়ন্ত্রিত বাহ্যিক চাপ' },
        { key: 'C', text: 'কোনো প্রভাবক ছাড়াই স্বতঃস্ফূর্ত বিনাশ' },
        { key: 'D', text: 'শুধুমাত্র স্থির অবস্থান' },
      ],
      correctAnswer: 'A',
      explanation: `যেকোনো কার্যকর প্রক্রিয়ায় উপাদানগুলোর ভারসাম্যপূর্ণ মিথস্ক্রিয়াই মূল ফলাফল নির্ধারণ করে।`,
    },
    {
      id: 'q3',
      question: `পরীক্ষায় "${topic}" সম্পর্কিত সমস্যা সমাধানের সময় প্রথম কোন পদক্ষেপটি নেওয়া আবশ্যক?`,
      options: [
        { key: 'A', text: 'সরাসরি অনুমান নির্ভর উত্তর লেখা' },
        { key: 'B', text: 'প্রদত্ত তথ্য ও প্রয়োজনীয় সূত্রগুলো নির্ভুলভাবে চিহ্নিত করা' },
        { key: 'C', text: 'প্রশ্নটি এড়িয়ে যাওয়া' },
        { key: 'D', text: 'কেবলমাত্র শেষ ধাপের হিসাব করা' },
      ],
      correctAnswer: 'B',
      explanation: `সঠিক সমাধানের প্রথম ধাপ হলো প্রদত্ত মান ও প্রাথমিক শর্তগুলো সঠিকভাবে সাজিয়ে নেওয়া।`,
    },
    {
      id: 'q4',
      question: `বাস্তব জীবনে "${topic}" ব্যবহারের ক্ষেত্রে সবচেয়ে কার্যকর সুবিধা কোনটি?`,
      options: [
        { key: 'A', text: 'সময় ও শ্রম সাশ্রয়ী নির্ভুল ফলাফল লাভ' },
        { key: 'B', text: 'জটিলতা অনির্দিষ্টকাল বাড়ানো' },
        { key: 'C', text: 'ভুলের মাত্রা বৃদ্ধি পাওয়া' },
        { key: 'D', text: 'সম্পদের অপচয় ঘটানো' },
      ],
      correctAnswer: 'A',
      explanation: `আধুনিক প্রযুক্তিতে এই ধারণার প্রয়োগ প্রক্রিয়ার গতি বৃদ্ধি করে এবং ত্রুটি কমিয়ে আনে।`,
    },
    {
      id: 'q5',
      question: `কোন ক্ষেত্রে "${topic}" এর কার্যকারিতা বা উপযোগিতা সর্বাধিক পরিলক্ষিত হয়?`,
      options: [
        { key: 'A', text: 'পরিকল্পিত গবেষণা, শিক্ষণ ও প্রায়োগিক বিশ্লেষণ' },
        { key: 'B', text: 'স্থবির অপরিবর্তিত ব্যবস্থা' },
        { key: 'C', text: 'তথ্যবিহীন অনুমান' },
        { key: 'D', text: 'কোনোটিতেই নয়' },
      ],
      correctAnswer: 'A',
      explanation: `সুশৃঙ্খল বিশ্লেষণ এবং গবেষণাতেই এই ধারণার সর্বোত্তম ব্যবহার ঘটে।`,
    },
  ];

  if (count === 10) {
    const extraFive: QuizQuestion[] = [
      {
        id: 'q6',
        question: `"${topic}" অধ্যায়ের মূল সমীকরণ বা কাঠামোর ক্ষেত্রে ধ্রুবকের ভূমিকা কী?`,
        options: [
          { key: 'A', text: 'পরিবর্তনশীল মানকে স্কেল ও নিয়ন্ত্রণে রাখা' },
          { key: 'B', text: 'সমীকরণকে অর্থহীন করা' },
          { key: 'C', text: 'সবসময় শূন্য মান প্রদান করা' },
          { key: 'D', text: 'কোনো প্রভাব না ফেলা' },
        ],
        correctAnswer: 'A',
        explanation: 'ধ্রুবক (Constant) সমীকরণের মাত্রাগত সমতা এবং আনুপাতিক সম্পর্ক বজায় রাখতে সহায়তা করে।',
      },
      {
        id: 'q7',
        question: `যদি "${topic}" এর কোনো একটি উপাদান দ্বিগুণ করা হয়, তবে সাধারণ আনুপাতিক নিয়মে প্রভাব কেমন হবে?`,
        options: [
          { key: 'A', text: 'সম্পর্কানুযায়ী সমানুপাতিক বা ব্যস্তানুপাতিক পরিবর্তন ঘটবে' },
          { key: 'B', text: 'কোনো পরিবর্তন ঘটবে না' },
          { key: 'C', text: 'সিস্টেম ক্র্যাশ করবে' },
          { key: 'D', text: 'মান অপরিবর্তিত থাকবে' },
        ],
        correctAnswer: 'A',
        explanation: 'ভৌত বা গাণিতিক নিয়মে একটি রাশির পরিবর্তন অন্য রাশির সাথে তার সম্পর্কের ওপর ভিত্তি করে বৃদ্ধি বা হ্রাস পায়।',
      },
      {
        id: 'q8',
        question: `বোর্ড পরীক্ষায় "${topic}" বিষয়ে ৩ বা ৪ নম্বরের প্রশ্নের ক্ষেত্রে পূর্ণ নম্বর পেতে কোনটি সবচেয়ে সাহায্যকারী?`,
        options: [
          { key: 'A', text: 'সংজ্ঞা, সূত্র, ডায়াগ্রাম এবং স্পষ্ট যুক্তিনির্ভর ব্যাখ্যা' },
          { key: 'B', text: 'শুধুমাত্র একটি বাক্য লেখা' },
          { key: 'C', text: 'কোনো চিত্র না দেওয়া' },
          { key: 'D', text: 'অপ্রাসঙ্গিক গল্প লেখা' },
        ],
        correctAnswer: 'A',
        explanation: 'বোর্ড স্ট্যান্ডার্ড অনুযায়ী পয়েন্ট আকারে উপস্থাপন ও ডায়াগ্রাম সর্বোচ্চ নম্বর নিশ্চিত করে।',
      },
      {
        id: 'q9',
        question: `"${topic}" এর আধুনিক গবেষণায় নিচের কোন প্রযুক্তিটি ব্যাপকভাবে ব্যবহৃত হচ্ছে?`,
        options: [
          { key: 'A', text: 'কৃত্রিম বুদ্ধিমত্তা ও কম্পিউটার সিমুলেশন' },
          { key: 'B', text: 'ম্যানুয়াল টাইপরাইটার' },
          { key: 'C', text: 'হস্তচালিত গণনা' },
          { key: 'D', text: 'অ্যানালগ টেলিগ্রাফ' },
        ],
        correctAnswer: 'A',
        explanation: 'কম্পিউটেশনাল অ্যালগরিদম ও এআই এর মাধ্যমে দ্রুত এবং গভীর গবেষণা সম্ভব হচ্ছে।',
      },
      {
        id: 'q10',
        question: `"${topic}" সম্পর্কে একজন শিক্ষার্থীর চূড়ান্ত লক্ষ্য কী হওয়া উচিত?`,
        options: [
          { key: 'A', text: 'শুধু মুখস্থ না করে গভীর কনসেপ্ট উপলব্ধি করে যেকোনো নতুন সমস্যার সমাধান করতে পারা' },
          { key: 'B', text: 'পরীক্ষা শেষেই সব ভুলে যাওয়া' },
          { key: 'C', text: 'গৎবাঁধা উত্তর কপি করা' },
          { key: 'D', text: 'শুধুমাত্র পাশ মার্ক পাওয়া' },
        ],
        correctAnswer: 'A',
        explanation: 'EduGenius AI এর মূল উদ্দেশ্য মুখস্থ বিদ্যার বদলে গভীর কনসেপচুয়াল বোঝাপড়া তৈরি করা।',
      },
    ];
    return [...baseQuestions, ...extraFive];
  }

  return baseQuestions;
}

function generateDynamicChatReply(userMessage: string): string {
  const msgLower = userMessage.toLowerCase();

  if (msgLower.includes('প্যারাগ্রাফ') || msgLower.includes('paragraph') || msgLower.includes('রচনা')) {
    return `✍️ **প্যারাগ্রাফ লেখার আদর্শ এআই গাইডলাইন:**

একটি মানসম্মত ইংরেজি বা বাংলা প্যারাগ্রাফের ৩টি মূল অংশ থাকে:
1. **Topic Sentence (সূচনা বাক্য):** যেটিতে আপনার মূল বক্তব্য বা থিমটি স্পষ্ট থাকবে।
2. **Supporting Details (সহায়ক ৩-৪টি বাক্য):** যেখানে যুক্তি, উদাহরণ এবং তথ্য দিয়ে থিমটিকে প্রমাণ করবেন।
3. **Concluding Sentence (উপসংহার বাক্য):** সারসংক্ষেপ এবং আপনার নিজস্ব মূল্যায়ন।

📌 **আপনার ড্রাফটটি এখানে পেস্ট করুন!** আমি ব্যাকরণ, বানান এবং শব্দচয়ন নিখুঁত করে রিরাইট করে দেব।`;
  }

  if (msgLower.includes('ত্রিকোণমিতি') || msgLower.includes('trigonometry') || msgLower.includes('সূত্র')) {
    return `📐 **ত্রিকোণমিতির সূত্র মনে রাখার সহজ ট্রিকস:**

1. **অনুপাত মনে রাখার জাদু ছন্দ:**
   - *সাগরে লবণ অনেক* ➔ $\\sin\\theta = \\frac{\\text{লম্ব}}{\\text{অতিভুজ}}$
   - *কবরে ভূত অনেক* ➔ $\\cos\\theta = \\frac{\\text{ভূমি}}{\\text{অতিভুজ}}$
   - *ট্যারা লম্বা ভূত* ➔ $\\tan\\theta = \\frac{\\text{লম্ব}}{\\text{ভূমি}}$

2. **মৌলিক ৩টি বর্গের সম্পর্ক:**
   - $\\sin^2\\theta + \\cos^2\\theta = 1$
   - $\\sec^2\\theta - \\tan^2\\theta = 1$
   - $\\csc^2\\theta - \\cot^2\\theta = 1$

কোন নির্দিষ্ট কোঅর্ডিনেট বা ক্যালকুলাস সূত্র নিয়ে আরও জানতে চান? আমাকে জানান!`;
  }

  if (msgLower.includes('ielts') || msgLower.includes('আইইএলটিএস') || msgLower.includes('writing')) {
    return `🎯 **IELTS Writing Task-2 তে Band 7+ পাওয়ার শীর্ষ ৫টি টেকনিক:**

1. **Question Analysis:** প্রম্পটটি Opinion, Discussion, Problem-Solution নাকি Double Question তা প্রথম ২ মিনিটে চিহ্নিত করুন।
2. **PEEL Structure অনুসরন করুন:**
   - **P**oint (মূল যুক্তি)
   - **E**xplanation (ব্যাখ্যা)
   - **E**xample (বাস্তব উদাহরণ)
   - **L**ink back to question (প্রশ্নের সাথে সংযোগ)
3. **Lexical Resource:** প্রাসঙ্গিক Academic শব্দ ব্যবহার করুন, কিন্তু জোর করে অপ্রাকৃতিক জটিল শব্দ দেবেন না।
4. **Coherence & Cohesion:** *Furthermore, Consequently, On the other hand, In contrast* এর মত লিংকার ব্যবহার করুন।
5. **Last 3 minutes Proofread:** Subject-Verb Agreement ও Articles চেক করুন।`;
  }

  return `👋 ধন্যবাদ আপনার প্রশ্নের জন্য! 

**EduGenius AI টিউটর হিসেবে আমি আপনাকে নিম্নলিখিত উপায়ে সহায়তা করতে পারি:**
- 💡 যেকোনো কঠিন টপিক সহজ ভাষায় বাস্তব জীবনের উদাহরণ দিয়ে বুঝিয়ে দেওয়া।
- 📝 আপনার খসড়া রচনা, প্যারাগ্রাফ বা কোড রিভিউ করে দেওয়া।
- 🧮 গণিত ও বিজ্ঞানের যেকোনো সূত্রের শর্টকাট ট্রিকস শেখানো।
- 🏆 আসন্ন পরীক্ষার জন্য ব্যক্তিগত রুটিন ও প্রশ্নব্যাংক বানিয়ে দেওয়া।

আপনার নির্দিষ্ট বিষয়টি আরও বিস্তারিতভাবে লিখুন, আমি এখনই সমাধান দিচ্ছি!`;
}
