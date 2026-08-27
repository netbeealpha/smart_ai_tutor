import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Award, 
  Clock, 
  ArrowRight, 
  AlertCircle,
  Share2,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QuizQuestion, StudentLevel, SubjectId } from '../types';
import { LEVEL_OPTIONS, SUBJECT_OPTIONS } from '../constants/theme';
import { SAMPLE_QUIZZES } from '../constants/sampleData';
import { generateQuiz } from '../services/aiService';

interface QuizEngineProps {
  initialTopic?: string;
  initialSubject?: SubjectId;
  initialLevel?: StudentLevel;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  initialTopic = 'পদার্থবিজ্ঞান: আলোর প্রতিসরণ ও লেন্স',
  initialSubject = 'science',
  initialLevel = 'higher-secondary',
}) => {
  const [topic, setTopic] = useState(initialTopic);
  const [subject, setSubject] = useState<SubjectId>(initialSubject);
  const [level, setLevel] = useState<StudentLevel>(initialLevel);
  const [questionCount, setQuestionCount] = useState<5 | 10>(5);

  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeSeconds, setTimeSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Initial load
  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    }
    // Set default initial questions
    setQuestions(SAMPLE_QUIZZES.default);
  }, [initialTopic]);

  // Timer effect
  useEffect(() => {
    let interval: any = null;
    if (timerActive && !quizFinished) {
      interval = setInterval(() => {
        setTimeSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, quizFinished]);

  const handleStartNewQuiz = async () => {
    if (!topic.trim()) {
      setErrorMsg('অনুগ্রহ করে কুইজের টপিক বা অধ্যায়ের নাম লিখুন।');
      return;
    }
    setErrorMsg('');
    setLoading(true);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setQuizFinished(false);
    setTimeSeconds(0);
    setTimerActive(false);

    try {
      const generated = await generateQuiz(topic.trim(), questionCount, subject, level);
      if (generated && generated.length > 0) {
        setQuestions(generated);
        setTimerActive(true);
      } else {
        setQuestions(SAMPLE_QUIZZES.default);
        setTimerActive(true);
      }
    } catch (e) {
      console.error(e);
      setQuestions(SAMPLE_QUIZZES.default);
      setTimerActive(true);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (qId: string, optionKey: 'A' | 'B' | 'C' | 'D') => {
    // If already answered this question, don't allow changing
    if (selectedAnswers[qId]) return;

    if (!timerActive) {
      setTimerActive(true);
    }

    const nextAnswers = { ...selectedAnswers, [qId]: optionKey };
    setSelectedAnswers(nextAnswers);

    // Check if user answered the last question
    if (Object.keys(nextAnswers).length === questions.length) {
      setTimeout(() => {
        setQuizFinished(true);
        setTimerActive(false);
        // Trigger celebratory confetti if score >= 60%
        const finalScore = questions.reduce((acc, q) => {
          return nextAnswers[q.id] === q.correctAnswer ? acc + 1 : acc;
        }, 0);
        const percent = (finalScore / questions.length) * 100;
        if (percent >= 60) {
          try {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
            });
          } catch (e) {
            // Ignore if in restricted frame
          }
        }
      }, 1000);
    }
  };

  const handleReattempt = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setQuizFinished(false);
    setTimeSeconds(0);
    setTimerActive(true);
  };

  // Calculations
  const score = questions.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctAnswer ? acc + 1 : acc;
  }, 0);
  const accuracy = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const answeredCount = Object.keys(selectedAnswers).length;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQ = questions[currentIndex];

  return (
    <div id="smart-quiz-engine-section" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-bold text-[#4338CA] uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full w-fit mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>০৩. ইনস্ট্যান্ট এমসিকিউ কুইজ জেনারেটর (Smart AI Quiz Engine)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B]">
          এআই স্বয়ংক্রিয় কুইজ ও ইন্টারেক্টিভ মক টেস্ট
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-1">
          যেকোনো টপিক সিলেক্ট করে ৪ অপশনযুক্ত এমসিকিউ অনুশীলন করুন সাথে তাত্ক্ষণিক রেজাল্ট ও বিশদ ব্যাখ্যা।
        </p>
      </div>

      {/* Quiz Creation Form (Page 2 Requirement) */}
      <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          
          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              কুইজ টপিক বা অধ্যায় <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="quiz-topic-input"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="যেমন: গতিবিদ্যা, বৃত্তের ক্ষেত্রফল, ইংরেজি Tense..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 font-medium text-sm focus:bg-white focus:border-[#4338CA] outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              বিষয় ও ক্ষেত্র
            </label>
            <select
              id="quiz-subject-select"
              value={subject}
              onChange={(e) => setSubject(e.target.value as SubjectId)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 font-medium text-sm focus:bg-white focus:border-[#4338CA] outline-none"
            >
              {SUBJECT_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              প্রশ্নের সংখ্যা
            </label>
            <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setQuestionCount(5)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  questionCount === 5 ? 'bg-[#4338CA] text-white shadow-xs' : 'text-slate-700 hover:text-black'
                }`}
              >
                ৫ টি
              </button>
              <button
                type="button"
                onClick={() => setQuestionCount(10)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  questionCount === 10 ? 'bg-[#4338CA] text-white shadow-xs' : 'text-slate-700 hover:text-black'
                }`}
              >
                ১০ টি
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <button
              id="btn-generate-quiz"
              onClick={handleStartNewQuiz}
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#4338CA] to-[#7C3AED] hover:from-[#3730A3] hover:to-[#6D28D9] shadow-md shadow-indigo-900/20 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>কুইজ তৈরি হচ্ছে...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>নতুন কুইজ তৈরি করুন</span>
                </>
              )}
            </button>
          </div>

        </div>

        {errorMsg && (
          <p className="flex items-center gap-1 text-xs font-semibold text-rose-600 mt-2">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errorMsg}</span>
          </p>
        )}
      </div>

      {/* Main Interactive Quiz Section */}
      {questions.length > 0 && !quizFinished && currentQ && (
        <div className="space-y-6">
          
          {/* Top Progress & Stats Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-[#1E1B4B]">
                প্রশ্ন {currentIndex + 1} / {questions.length}
              </span>
              <div className="w-32 sm:w-48 bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-[#10B981] h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold text-slate-600">
              <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-lg">
                <Clock className="w-3.5 h-3.5 text-indigo-600" />
                <span>টাইমার: {formatTimer(timeSeconds)}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>স্কোর: {score}/{answeredCount}</span>
              </div>
            </div>
          </div>

          {/* Active Question Card (Page 2 Requirement) */}
          <div 
            id={`quiz-card-${currentQ.id}`}
            className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm"
          >
            <div className="mb-6">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#4338CA] mb-2">
                টপিক: {topic}
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#1E1B4B] leading-snug">
                {currentIndex + 1}. {currentQ.question}
              </h2>
            </div>

            {/* 4 Interactive Options (Page 2: অপশনে ক্লিক করলে সাথে সাথে সবুজ (সঠিক) বা লাল (ভুল) দেখাবে) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
              {currentQ.options.map((opt) => {
                const isSelected = selectedAnswers[currentQ.id] === opt.key;
                const isAnswered = Boolean(selectedAnswers[currentQ.id]);
                const isCorrect = opt.key === currentQ.correctAnswer;
                
                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-indigo-50/60 hover:border-indigo-200';
                let icon = null;

                if (isAnswered) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-[#10B981] text-emerald-950 font-bold ring-2 ring-emerald-500/20';
                    icon = <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />;
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-50 border-rose-500 text-rose-950 font-bold ring-2 ring-rose-500/20';
                    icon = <XCircle className="w-5 h-5 text-rose-500 shrink-0" />;
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={opt.key}
                    id={`opt-${currentQ.id}-${opt.key}`}
                    onClick={() => handleOptionSelect(currentQ.id, opt.key)}
                    disabled={isAnswered}
                    className={`flex items-center justify-between p-4 rounded-xl border text-left text-sm transition-all duration-200 ${btnStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                        isAnswered && isCorrect 
                          ? 'bg-[#10B981] text-white' 
                          : isAnswered && isSelected 
                          ? 'bg-rose-500 text-white' 
                          : 'bg-white text-slate-700 border border-slate-200'
                      }`}>
                        {opt.key}
                      </span>
                      <span>{opt.text}</span>
                    </div>
                    {icon}
                  </button>
                );
              })}
            </div>

            {/* Instant Explanation (Page 2: ভুল উত্তর দিলে সঠিক উত্তর কেন সঠিক হলো তার নিখুঁত ব্যাখ্যা (Explanation) নিচে দৃশ্যমান হবে) */}
            {selectedAnswers[currentQ.id] && (
              <div 
                id={`explanation-${currentQ.id}`}
                className={`p-4 sm:p-5 rounded-xl border animate-in fade-in slide-in-from-top-2 mb-6 ${
                  selectedAnswers[currentQ.id] === currentQ.correctAnswer
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50/80 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm mb-1.5">
                  {selectedAnswers[currentQ.id] === currentQ.correctAnswer ? (
                    <span className="text-[#10B981] flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> চমৎকার! সঠিক উত্তর দিয়েছেন।
                    </span>
                  ) : (
                    <span className="text-amber-800 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> সঠিক উত্তর: অপশন ({currentQ.correctAnswer})
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-900">তাত্ক্ষণিক ব্যাখ্যা: </span>
                  {currentQ.explanation}
                </p>
              </div>
            )}

            {/* Navigation Buttons between questions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 disabled:opacity-40"
              >
                পূর্ববর্তী প্রশ্ন
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#4338CA] hover:bg-[#3730A3] flex items-center gap-1.5 shadow-xs"
                >
                  <span>পরবর্তী প্রশ্ন</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => setQuizFinished(true)}
                  disabled={!selectedAnswers[currentQ.id]}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#10B981] hover:bg-emerald-600 flex items-center gap-1.5 shadow-xs disabled:opacity-40"
                >
                  <span>ফলাফল দেখুন</span>
                  <Award className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>

          {/* Quick Question Selector Numbers */}
          <div className="flex flex-wrap gap-2 justify-center">
            {questions.map((q, idx) => {
              const isAnswered = Boolean(selectedAnswers[q.id]);
              const isCorrect = isAnswered && selectedAnswers[q.id] === q.correctAnswer;
              const isCurrent = idx === currentIndex;

              let style = 'bg-white text-slate-700 border-slate-300';
              if (isCurrent) style = 'ring-2 ring-[#4338CA] font-bold border-indigo-600 text-indigo-700';
              if (isAnswered) {
                style = isCorrect 
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-400 font-bold' 
                  : 'bg-rose-100 text-rose-800 border-rose-400 font-bold';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-9 h-9 rounded-xl border text-xs flex items-center justify-center transition-all ${style}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

        </div>
      )}

      {/* Scoreboard & Performance Summary (Page 3 Requirement) */}
      {quizFinished && (
        <div id="quiz-scoreboard-summary" className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-md animate-in fade-in">
          
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-200 text-[#4338CA] flex items-center justify-center mx-auto mb-3 shadow-inner">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B]">
              কুইজ পারফরম্যান্স ও স্কোরবোর্ড
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              টপিক: <span className="font-semibold text-slate-800">{topic}</span>
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <span className="text-xs font-bold uppercase text-slate-500">মোট স্কোর</span>
              <div className="text-3xl font-extrabold text-[#1E1B4B] mt-1">
                {score} <span className="text-lg font-medium text-slate-400">/ {questions.length}</span>
              </div>
              <span className="text-xs text-slate-500 mt-1 block">সঠিক উত্তরের সংখ্যা</span>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <span className="text-xs font-bold uppercase text-emerald-700">নির্ভুলতার হার</span>
              <div className="text-3xl font-extrabold text-emerald-600 mt-1">
                {accuracy}%
              </div>
              <span className="text-xs text-emerald-700 mt-1 block">
                {accuracy >= 80 ? '🌟 অসাধারণ প্রস্তুতি!' : accuracy >= 50 ? '👍 ভালো প্রস্তুতি' : '⚠️ আরও অনুশীলন প্রয়োজন'}
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-indigo-50 border border-indigo-200 text-center">
              <span className="text-xs font-bold uppercase text-indigo-700">মোট সময়</span>
              <div className="text-3xl font-extrabold text-[#4338CA] mt-1">
                {formatTimer(timeSeconds)}
              </div>
              <span className="text-xs text-indigo-600 mt-1 block">গড় সময় প্রতি প্রশ্ন: {Math.round(timeSeconds / (questions.length || 1))} সে.</span>
            </div>
          </div>

          {/* Action Buttons: Re-attempt (Page 3 Requirement) */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-slate-100">
            <button
              id="btn-reattempt-quiz"
              onClick={handleReattempt}
              className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#4338CA] hover:bg-[#3730A3] shadow-md flex items-center gap-2 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>রি-টেক (Re-attempt) দিন</span>
            </button>

            <button
              onClick={() => {
                setQuizFinished(false);
                setCurrentIndex(0);
              }}
              className="px-5 py-3 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center gap-2 transition-all"
            >
              <BookOpen className="w-4 h-4 text-slate-500" />
              <span>প্রশ্ন ও ব্যাখ্যাগুলো রিভিউ করুন</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
