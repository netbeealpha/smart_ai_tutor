import React from 'react';
import { Logo } from './Logo';
import { NavSection } from '../types';
import { Heart, Sparkles, Shield, Github, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onOpenSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenSettings }) => {
  return (
    <footer id="app-footer" className="bg-[#1E1B4B] text-slate-300 border-t border-indigo-950/60 pt-12 pb-8 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand & Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white/10 p-3 rounded-2xl w-fit backdrop-blur-xs">
              <Logo size="md" className="brightness-125" />
            </div>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
              Apex Edutech Labs Inc. এর জন্য প্রস্তুতকৃত এআই-চালিত নেক্সট-জেন লার্নিং প্ল্যাটফর্ম। কঠিন পাঠ্যবই সহজ বাংলায় বোঝা, তাৎক্ষণিক এমসিকিউ কুইজ এবং ২৪/৭ পার্সোনাল মেন্টরশিপ।
            </p>
            <div className="flex items-center gap-2 text-xs text-indigo-300">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span>Powered by Google AI Studio (Gemini 1.5 Flash & Pro)</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              কোর ফিচারসমূহ
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('study-hub')}
                  className="hover:text-white transition-colors"
                >
                  এআই স্টাডি হাব ও টপিক এক্সপ্লেইনার
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('quiz')}
                  className="hover:text-white transition-colors"
                >
                  স্মার্ট এমসিকিউ কুইজ জেনারেটর
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('chat-tutor')}
                  className="hover:text-white transition-colors"
                >
                  ২৪/৭ লাইভ এআই টিউটর
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSettings}
                  className="hover:text-white transition-colors"
                >
                  Google AI Studio API সেটিংস
                </button>
              </li>
            </ul>
          </div>

          {/* Compliance & Project Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              প্রজেক্ট ইনফো ও সাবমিশন
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('report')}
                  className="text-violet-300 hover:text-white font-semibold flex items-center gap-1"
                >
                  <span>PDF সাবমিশন রিপোর্ট ও ডক</span>
                </button>
              </li>
              <li className="text-slate-400">ক্লায়েন্ট: Apex Edutech Labs Inc.</li>
              <li className="text-slate-400">ডক আইডি: #PRJ-EDU-2026-V1</li>
              <li className="text-slate-400">স্ট্যান্ডার্ড: Production-Ready MVP</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-indigo-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} EduGenius AI. All Rights Reserved. Client Project for Apex Edutech Labs Inc.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('report')} className="hover:text-white transition-colors">
              ক্লায়েন্ট রুব্রিক
            </button>
            <span>•</span>
            <button onClick={onOpenSettings} className="hover:text-white transition-colors">
              এপিআই কি কনফিগারেশন
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
