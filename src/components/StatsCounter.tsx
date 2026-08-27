import React from 'react';
import { CheckCircle2, Award, Users, Zap } from 'lucide-react';

export const StatsCounter: React.FC = () => {
  const stats = [
    {
      id: 'stat-questions',
      icon: CheckCircle2,
      value: '৫০,০০০+',
      valueEn: '50,000+',
      label: 'প্রশ্ন সমাধানকৃত',
      sublabel: 'Solved in seconds',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      id: 'stat-quizzes',
      icon: Zap,
      value: '১০,০০০+',
      valueEn: '10,000+',
      label: 'কুইজ ও মক টেস্ট তৈরি',
      sublabel: 'Instant MCQ Generation',
      color: 'text-violet-600',
      bgColor: 'bg-violet-50',
    },
    {
      id: 'stat-satisfaction',
      icon: Award,
      value: '৯৯.৪%',
      valueEn: '99.4%',
      label: 'সন্তুষ্টি রেটিং',
      sublabel: 'Student & Teacher Approved',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      id: 'stat-active',
      icon: Users,
      value: '২৪/৭',
      valueEn: '24/7',
      label: 'লাইভ এআই মেন্টরশিপ',
      sublabel: 'Always Available',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
  ];

  return (
    <div id="stats-counter-section" className="w-full bg-white border-y border-slate-200/80 py-8 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="flex flex-col items-center sm:items-start p-3 sm:p-4 rounded-2xl transition-all duration-300 hover:bg-slate-50"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2.5 rounded-xl ${item.bgColor} ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] tracking-tight">
                      {item.value}
                    </span>
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-sm font-bold text-slate-800 leading-snug">
                    {item.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
