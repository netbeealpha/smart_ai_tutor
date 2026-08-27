export type NavSection = 'home' | 'study-hub' | 'quiz' | 'chat-tutor' | 'settings' | 'report';

export type SubjectId = 
  | 'science' 
  | 'math' 
  | 'english' 
  | 'gk' 
  | 'programming' 
  | 'bengali' 
  | 'job-prep' 
  | 'commerce';

export type StudentLevel = 
  | 'primary' 
  | 'secondary' // SSC
  | 'higher-secondary' // HSC
  | 'university-job'; // Admission & Job prep

export type ExplanationDepth = 'summary' | 'detailed' | 'flashcards';

export interface StudyTopicRequest {
  subject: SubjectId;
  level: StudentLevel;
  topic: string;
  depth: ExplanationDepth;
}

export interface StudyTopicResponse {
  topic: string;
  subject: string;
  level: string;
  depth: string;
  content: string;
  keyTakeaways?: string[];
  analogies?: string;
  timestamp: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface QuizRequest {
  topic: string;
  subject?: SubjectId;
  questionCount: 5 | 10;
  level?: StudentLevel;
}

export interface QuizResult {
  totalQuestions: number;
  score: number;
  percentage: number;
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  timeSpentSeconds: number;
  completedAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface AISettings {
  apiKey: string;
  model: 'gemini-1.5-flash' | 'gemini-1.5-pro' | 'gemini-2.0-flash';
  temperature: number;
  systemPrompt: string;
}
