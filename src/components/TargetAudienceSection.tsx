import React from 'react';
import { GraduationCap, Briefcase, UserCheck, CheckCircle2 } from 'lucide-react';

export const TargetAudienceSection: React.FC = () => {
  const audiences = [
    {
      id: 'audience-school',
      icon: GraduationCap,
      category: 'স্কুল ও কলেজ শিক্ষার্থী',
      categorySub: 'Class 9 - 12 (SSC / HSC)',
      painPoint: 'কঠিন পাঠ্যবইয়ের কনসেপ্ট বুঝতে না পারা ও গৎবাঁধা মুখস্থ করার চাপ।',
      solution: 'সহজ বাস্তব উদাহরণ, রিয়েল-লাইফ অ্যানালজি ও ধাপে ধাপে সিম্প্লিফাইড ৩-স্তরের ব্যাখ্যা।',
      tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'audience-admission',
      icon: Briefcase,
      category: 'বিশ্ববিদ্যালয় ও এডমিশন প্রার্থী',
      categorySub: 'HSC / Admission / Job Seekers',
      painPoint: 'দ্রুত এমসিকিউ অনুশীলন ও নিজের দুর্বল টপিকগুলো সময়মতো খুঁজে বের করার ঘাটতি।',
      solution: 'টপিক অনুযায়ী ইনস্ট্যান্ট মাল্টিপল চয়েস কুইজ জেনারেশন, টাইমার ও সঠিক উত্তরের নিখুঁত ব্যাখ্যা।',
      tagColor: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      id: 'audience-educator',
      icon: UserCheck,
      category: 'শিক্ষক ও কনটেন্ট ক্রিয়েটর',
      categorySub: 'Educators & Mentors',
      painPoint: 'লেসন প্ল্যান, টেস্ট প্রশ্ন ও ফ্ল্যাশকার্ড তৈরিতে দীর্ঘ সময় ব্যয় হওয়া।',
      solution: 'যেকোনো বিষয়ের ওপর সেকেন্ডের মধ্যে সিলেবাস, ফ্ল্যাশকার্ড ও বোর্ড-স্ট্যান্ডার্ড প্রশ্নপত্র তৈরি।',
      tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
  ];

  return (
    <section id="target-audience-section" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#4338CA] bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
            ০২ টার্গেট অডিয়েন্স ও প্ল্যাটফর্মের উদ্দেশ্য
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] mt-3 tracking-tight">
            কার জন্য EduGenius AI তৈরি করা হয়েছে?
          </h2>
          <p className="mt-2 text-base text-slate-600">
            ক্লায়েন্ট স্পেসিফিকেশন অনুযায়ী প্রতিটি ইউজার গ্রুপের মূল পেইন পয়েন্ট ও কার্যকরী সমাধান।
          </p>
        </div>

        {/* Desktop Table & Mobile Cards */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white">
          <div className="hidden md:grid md:grid-cols-12 bg-[#1E1B4B] text-white text-sm font-bold py-4 px-6">
            <div className="col-span-4">টার্গেট ইউজার গ্রুপ (Target User Group)</div>
            <div className="col-span-4">তাদের মূল সমস্যা / পেইন পয়েন্ট (Pain Point)</div>
            <div className="col-span-4">EduGenius AI এর সমাধান (Solution)</div>
          </div>

          <div className="divide-y divide-slate-200">
            {audiences.map((aud) => {
              const Icon = aud.icon;
              return (
                <div 
                  key={aud.id} 
                  id={aud.id}
                  className="grid grid-cols-1 md:grid-cols-12 p-6 gap-4 md:gap-6 items-center hover:bg-slate-50/80 transition-colors"
                >
                  {/* User Group */}
                  <div className="md:col-span-4 flex items-start gap-3">
                    <div className="p-3 rounded-xl bg-slate-100 text-[#4338CA] shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-[#1E1B4B]">
                        {aud.category}
                      </h4>
                      <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md border mt-1 ${aud.tagColor}`}>
                        {aud.categorySub}
                      </span>
                    </div>
                  </div>

                  {/* Pain Point */}
                  <div className="md:col-span-4 text-sm text-slate-700 bg-rose-50/50 md:bg-transparent p-3 md:p-0 rounded-xl border border-rose-100 md:border-0">
                    <div className="md:hidden text-xs font-bold text-rose-700 mb-1">
                      মূল সমস্যা / পেইন পয়েন্ট:
                    </div>
                    <p className="leading-relaxed">
                      {aud.painPoint}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="md:col-span-4 text-sm font-medium text-slate-800 bg-emerald-50/50 md:bg-transparent p-3 md:p-0 rounded-xl border border-emerald-100 md:border-0 flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 hidden md:block" />
                    <div>
                      <div className="md:hidden text-xs font-bold text-emerald-700 mb-1">
                        EduGenius AI এর সমাধান:
                      </div>
                      <p className="leading-relaxed text-emerald-950 md:text-slate-800">
                        {aud.solution}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
