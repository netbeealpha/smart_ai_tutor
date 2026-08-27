import React from 'react';
import { Sparkles, Brain, BookOpen } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showSubtitle = true, className = '' }) => {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  return (
    <div id="edugenius-logo" className={`flex items-center gap-3 select-none ${className}`}>
      {/* Emblem Icon (Neural Connection + Smart Book + AI Spark) */}
      <div className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-900 text-white shadow-md shadow-indigo-900/20 border border-indigo-400/30 ${
        isSm ? 'w-8 h-8 p-1.5' : isLg ? 'w-12 h-12 p-2.5' : 'w-10 h-10 p-2'
      }`}>
        {/* Central styled 'A'/'E' with book and neural glow */}
        <div className="relative w-full h-full flex items-center justify-center">
          <BookOpen className="w-full h-full text-indigo-100 opacity-90" />
          <Brain className="absolute inset-0 m-auto w-3/4 h-3/4 text-violet-200 opacity-40 animate-pulse" />
        </div>
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-violet-500 border-2 border-white"></span>
        </span>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-extrabold tracking-tight text-[#1E1B4B] ${
            isSm ? 'text-lg' : isLg ? 'text-2xl' : 'text-xl'
          }`}>
            EduGenius
          </span>
          <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 font-bold uppercase rounded-md bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm ${
            isSm ? 'text-[10px]' : 'text-xs'
          }`}>
            <Sparkles className="w-2.5 h-2.5" />
            AI
          </span>
        </div>
        {showSubtitle && (
          <span className={`text-[#4338CA] font-medium tracking-wide leading-tight mt-0.5 ${
            isSm ? 'text-[10px]' : 'text-xs'
          }`}>
            স্মার্ট লার্নিং ও এক্সাম অ্যাসিস্ট্যান্ট
          </span>
        )}
      </div>
    </div>
  );
};
