import React from 'react';
import { BookOpenCheck, HelpCircle, MessageSquare, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';
import { NavSection } from '../types';

interface FeatureCardsProps {
  onSelectFeature: (section: NavSection) => void;
}

export const FeatureCards: React.FC<FeatureCardsProps> = ({ onSelectFeature }) => {
  const features = [
    {
      id: 'feature-card-explainer',
      section: 'study-hub' as NavSection,
      number: '০১',
      title: 'ইনস্ট্যান্ট কনসেপ্ট এক্সপ্লেইনার',
      titleEn: 'Instant 3-Level Concept Explainer',
      description: 'যেকোনো জটিল থিওরি ৩টি স্তরে (সংজ্ঞা + বাস্তব জীবনের অ্যানালজি + প্রয়োগ) মুহূর্তেই সহজ বাংলায় বুঝে নিন।',
      bulletPoints: [
        'বাংলা ও ইংরেজি উভয় ভাষায় স্পষ্ট আউটপুট',
        'সারসংক্ষেপ, বিস্তারিত ও ফ্ল্যাশকার্ড মোড',
        'নোট ডাউনলোড ও এক ক্লিকে কপি সুবিধা'
      ],
      icon: BookOpenCheck,
      badgeText: '3-Level Pedagogy',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      actionText: 'টপিক এক্সপ্লেইন করুন',
      cardBorder: 'hover:border-indigo-500',
    },
    {
      id: 'feature-card-quiz',
      section: 'quiz' as NavSection,
      number: '০২',
      title: 'এআই কুইজ ও মক টেস্ট জেনারেটর',
      titleEn: 'Smart AI Quiz & Practice Engine',
      description: 'টপিক বা অধ্যায় সিলেক্ট করলেই এআই তৈরি করবে ৪ অপশনের এমসিকিউ সাথে তাৎক্ষণিক ব্যাখ্যা ও স্কোরবোর্ড।',
      bulletPoints: [
        '৫টি বা ১০টি প্রশ্ন তাত্ক্ষণিক জেনারেশন',
        'ভুল উত্তরের জন্য নিখুঁত বৈজ্ঞানিক ব্যাখ্যা',
        'পারফরম্যান্স ট্র্যাকিং ও রি-অ্যাটেম্পট অপশন'
      ],
      icon: HelpCircle,
      badgeText: 'Instant Scoring',
      badgeColor: 'bg-violet-100 text-violet-800 border-violet-200',
      actionText: 'কুইজ শুরু করুন',
      cardBorder: 'hover:border-violet-500',
    },
    {
      id: 'feature-card-tutor',
      section: 'chat-tutor' as NavSection,
      number: '০৩',
      title: '২৪/৭ পার্সোনাল এআই টিউটর',
      titleEn: '24/7 Interactive AI Mentor',
      description: 'আপনার ব্যক্তিগত শিক্ষক যিনি যেকোনো সময় প্রশ্নের উত্তর দেওয়া, প্যারাগ্রাফ রিভিউ ও ট্রিকস শিখিয়ে দিতে প্রস্তুত।',
      bulletPoints: [
        'কনভারসেশন হিস্টোরি ও প্রসঙ্গ মেমোরি',
        'কুইক প্রম্পট বাবলস (আইইএলটিএস, বিসিএস, এসএসসি)',
        'ভয়েস স্পিচ ও ইন্টারঅ্যাক্টিভ মেসেজিং'
      ],
      icon: MessageSquare,
      badgeText: 'Always Available',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      actionText: 'টিউটরের সাথে কথা বলুন',
      cardBorder: 'hover:border-emerald-500',
    },
  ];

  return (
    <section id="features-highlights-section" className="py-16 sm:py-20 bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>মূল ৩টি কোর ফিচার স্পেসিফিকেশন</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] tracking-tight">
            শিক্ষাকে আরও দ্রুত, সহজ ও ফলপ্রসূ করার শক্তিশালী মাধ্যম
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            গুগল এআই স্টুডিও ও জেমিনি প্রযুক্তির সমন্বয়ে তৈরি করা আধুনিক এডুকেশনাল ইন্টারফেস।
          </p>
        </div>

        {/* 3 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className={`group relative flex flex-col justify-between bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${item.cardBorder}`}
              >
                <div>
                  {/* Top Bar: Icon + Badge + Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-slate-900 text-white shadow-md group-hover:bg-[#4338CA] transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${item.badgeColor}`}>
                        {item.badgeText}
                      </span>
                      <span className="text-xs font-extrabold text-slate-300">
                        {item.number}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-[#1E1B4B] mb-1 group-hover:text-[#4338CA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mb-3">
                    {item.titleEn}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Bullet Points */}
                  <ul className="space-y-2 mb-8 border-t border-slate-100 pt-4">
                    {item.bulletPoints.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA button */}
                <button
                  onClick={() => onSelectFeature(item.section)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-[#1E1B4B] bg-slate-100 group-hover:bg-[#4338CA] group-hover:text-white transition-all duration-200"
                >
                  <span>{item.actionText}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
