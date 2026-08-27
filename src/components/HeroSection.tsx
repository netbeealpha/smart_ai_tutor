import React, { useState } from 'react';
import { Sparkles, ArrowRight, BookOpen, Zap, HelpCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { NavSection } from '../types';
import { SAMPLE_TOPIC_PRESETS } from '../constants/sampleData';

interface HeroSectionProps {
  onQuickAsk: (topic: string) => void;
  onNavigate: (section: NavSection) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onQuickAsk, onNavigate }) => {
  const [quickInput, setQuickInput] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    onQuickAsk(quickInput.trim());
  };

  const handleChipClick = (topic: string) => {
    setQuickInput(topic);
    onQuickAsk(topic);
  };

  return (
    <section id="hero-main-section" className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Subtle Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-100/50 via-violet-50/30 to-transparent pointer-events-none -z-10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-900 text-xs font-bold shadow-xs mb-6 animate-in fade-in slide-in-from-top-3">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[#4338CA]">Apex Edutech Labs Inc.</span>
            <span className="text-slate-300">|</span>
            <span className="flex items-center gap-1 text-slate-700">
              <Sparkles className="w-3.5 h-3.5 text-violet-600" />
              Google AI Studio & Gemini 1.5 Flash Powered
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1E1B4B] tracking-tight leading-[1.15] sm:leading-[1.12]">
            যেকোনো বিষয় শিখুন <span className="bg-gradient-to-r from-[#4338CA] via-[#7C3AED] to-indigo-600 bg-clip-text text-transparent">৩ গুণ দ্রুত</span> এআই এর সহায়তায়
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-lg sm:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed">
            স্কুল-কলেজের কঠিন পাঠ্যবই থেকে এডমিশন ও বিসিএস—যেকোনো জটিল কনসেপ্ট সহজ বাংলায় ব্যাখ্যা, তাৎক্ষণিক এমসিকিউ কুইজ এবং ২৪/৭ পার্সোনাল এআই টিউটর।
          </p>

          {/* Quick-Input Box (Page 2 Requirement: কুইক-ইনপুট বক্স যাতে ভিজিটর সরাসরি একটি প্রশ্ন টাইপ করে এআই টেস্ট করতে পারে) */}
          <div className="w-full max-w-2xl mt-8 sm:mt-10">
            <form
              onSubmit={handleFormSubmit}
              id="hero-quick-input-form"
              className="relative p-2 bg-white rounded-2xl sm:rounded-3xl border-2 border-indigo-100 shadow-xl shadow-indigo-950/5 focus-within:border-[#4338CA] focus-within:ring-4 focus-within:ring-indigo-100 transition-all"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex-1 flex items-center gap-3 px-3 py-2">
                  <BookOpen className="w-5 h-5 text-indigo-500 shrink-0 hidden sm:block" />
                  <input
                    type="text"
                    id="hero-quick-topic-input"
                    value={quickInput}
                    onChange={(e) => setQuickInput(e.target.value)}
                    placeholder="যেকোনো টপিক লিখুন (যেমন: Quantum Computing সহজ বাংলায়...)"
                    className="w-full text-slate-800 placeholder-slate-400 text-sm sm:text-base font-medium bg-transparent outline-none border-none"
                  />
                </div>

                <button
                  type="submit"
                  id="hero-quick-submit-btn"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl sm:rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#4338CA] to-[#7C3AED] hover:from-[#3730A3] hover:to-[#6D28D9] shadow-md shadow-indigo-900/20 active:scale-95 transition-all shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>ব্যাখ্যা দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Quick Sample Preset Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
              <span className="text-slate-500 font-semibold flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                জনপ্রিয় টপিক:
              </span>
              {SAMPLE_TOPIC_PRESETS.slice(0, 3).map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChipClick(item.topic)}
                  className="px-3 py-1 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-[#4338CA] border border-slate-200 text-slate-700 font-medium transition-all"
                >
                  {item.topic.length > 28 ? item.topic.substring(0, 26) + '...' : item.topic}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Features Row */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mt-10 text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>বাংলা ও ইংরেজি উভয় ভাষা সাপোর্ট</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>৩-লেভেল পেডাগজিক্যাল ব্যাখ্যা</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Google AI Studio ভেরিফাইড প্রম্পট</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
