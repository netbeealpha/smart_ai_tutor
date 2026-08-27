import React, { useState } from 'react';
import { 
  Sparkles, 
  Copy, 
  Check, 
  Download, 
  Volume2, 
  VolumeX, 
  HelpCircle, 
  BookOpen, 
  RotateCcw,
  Layers,
  FileText,
  AlertCircle
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ExplanationDepth, StudentLevel, SubjectId } from '../types';
import { LEVEL_OPTIONS, SUBJECT_OPTIONS } from '../constants/theme';
import { SAMPLE_TOPIC_PRESETS } from '../constants/sampleData';
import { explainTopic } from '../services/aiService';

interface StudyHubProps {
  initialTopic?: string;
  onGenerateQuizForTopic: (topic: string, subject: SubjectId, level: StudentLevel) => void;
}

export const StudyHub: React.FC<StudyHubProps> = ({ 
  initialTopic = '', 
  onGenerateQuizForTopic 
}) => {
  const [subject, setSubject] = useState<SubjectId>('science');
  const [level, setLevel] = useState<StudentLevel>('higher-secondary');
  const [topic, setTopic] = useState(initialTopic || 'Quantum Computing সহজ বাংলায় বুঝিয়ে দাও');
  const [depth, setDepth] = useState<ExplanationDepth>('detailed');
  
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Initial trigger if passed initialTopic
  React.useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
      handleGenerateExplanation(initialTopic);
    } else if (!output) {
      // Generate default on mount
      handleGenerateExplanation(topic);
    }
  }, [initialTopic]);

  const handleGenerateExplanation = async (customTopic?: string) => {
    const targetTopic = (customTopic || topic).trim();
    if (!targetTopic) {
      setErrorMsg('অনুগ্রহ করে একটি টপিক বা প্রশ্ন লিখুন।');
      return;
    }

    setErrorMsg('');
    setLoading(true);
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    try {
      const result = await explainTopic(targetTopic, subject, level, depth);
      setOutput(result);
    } catch (err: any) {
      console.error(err);
      setErrorMsg('এআই রেসপন্স তৈরিতে সমস্যা হয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `EduGenius_${topic.replace(/\s+/g, '_').substring(0, 25)}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleToggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('আপনার ব্রাউজারে Text-to-Speech সমর্থিত নয়।');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      // Clean markdown tags for natural speech
      const plainText = output.replace(/[#*`_>\[\]]/g, '').trim();
      const utterance = new SpeechSynthesisUtterance(plainText.substring(0, 600));
      utterance.rate = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handlePresetSelect = (preset: typeof SAMPLE_TOPIC_PRESETS[0]) => {
    setTopic(preset.topic);
    setSubject(preset.subject as SubjectId);
    setLevel(preset.level as StudentLevel);
    setDepth(preset.depth as ExplanationDepth);
    handleGenerateExplanation(preset.topic);
  };

  return (
    <div id="ai-study-hub-section" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-bold text-[#4338CA] uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full w-fit mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>০২. এআই স্টাডি হাব ও টপিক এক্সপ্লেইনার (AI Study Hub)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B]">
          যেকোনো জটিল বিষয় সহজ ব্যাখ্যা ও ৩-স্তরের পেডাগজি
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mt-1">
          বোর্ড ও এডমিশন উপযোগী স্পষ্ট সংজ্ঞা, বাস্তব অ্যানালজি ও উদাহরণ দিয়ে প্রস্তুতকৃত লেকচার নোট।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Smart Input Form (Page 2 Requirement) */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-bold text-lg text-[#1E1B4B] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-violet-600" />
              <span>স্মার্ট ইনপুট ফর্ম</span>
            </h3>
            <button
              onClick={() => {
                setTopic('');
                setErrorMsg('');
              }}
              className="text-xs font-semibold text-slate-500 hover:text-[#4338CA] flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>রিসেট</span>
            </button>
          </div>

          {/* Preset Chips */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
              🔥 দ্রুত সিলেক্ট করুন (Preset Topics)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_TOPIC_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePresetSelect(preset)}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 font-medium border border-slate-200/80 transition-all text-left"
                >
                  {preset.badge}: {preset.topic.split(' ')[0]} {preset.topic.split(' ')[1] || ''}
                </button>
              ))}
            </div>
          </div>

          {/* 1. Subject Selection Dropdown */}
          <div>
            <label htmlFor="study-subject-select" className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              ১. বিষয় নির্বাচন (Subject Category) <span className="text-rose-500">*</span>
            </label>
            <select
              id="study-subject-select"
              value={subject}
              onChange={(e) => setSubject(e.target.value as SubjectId)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 font-medium text-sm focus:bg-white focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
            >
              {SUBJECT_OPTIONS.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.label}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Student Level Selection */}
          <div>
            <label htmlFor="study-level-select" className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              ২. শিক্ষার্থীর স্তর (Education Level) <span className="text-rose-500">*</span>
            </label>
            <select
              id="study-level-select"
              value={level}
              onChange={(e) => setLevel(e.target.value as StudentLevel)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 font-medium text-sm focus:bg-white focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
            >
              {LEVEL_OPTIONS.map((lvl) => (
                <option key={lvl.id} value={lvl.id}>
                  {lvl.label}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Topic Input (Text Area) */}
          <div>
            <label htmlFor="study-topic-input" className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              ৩. টপিক বা প্রশ্নের বিবরণ (Topic / Concept Input) <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="study-topic-input"
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder='যেমন: "Quantum Computing সহজ বাংলায় বুঝিয়ে দাও" বা "English Passive Voice এর নিয়ম"'
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 font-medium text-sm focus:bg-white focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100 outline-none transition-all resize-none"
            ></textarea>
            {errorMsg && (
              <p className="flex items-center gap-1 text-xs font-semibold text-rose-600 mt-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errorMsg}</span>
              </p>
            )}
          </div>

          {/* 4. Explanation Depth (Radio / Pills) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
              ৪. ব্যাখ্যার গভীরতা (Explanation Depth)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'summary', label: 'সংক্ষেপে', sub: 'Summary', icon: FileText },
                { id: 'detailed', label: 'বিস্তারিত ৩-স্তর', sub: 'Detailed', icon: Layers },
                { id: 'flashcards', label: 'ফ্ল্যাশকার্ড', sub: 'Flashcards', icon: BookOpen },
              ].map((d) => {
                const isSel = depth === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDepth(d.id as ExplanationDepth)}
                    className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all ${
                      isSel
                        ? 'bg-[#4338CA] text-white border-[#4338CA] shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xs font-bold">{d.label}</span>
                    <span className={`text-[10px] ${isSel ? 'text-indigo-200' : 'text-slate-500'}`}>
                      {d.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            id="study-submit-btn"
            onClick={() => handleGenerateExplanation()}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#4338CA] to-[#7C3AED] hover:from-[#3730A3] hover:to-[#6D28D9] shadow-md shadow-indigo-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>এআই দিয়ে সমাধান তৈরি হচ্ছে...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>এআই দিয়ে ব্যাখ্যা তৈরি করুন</span>
              </>
            )}
          </button>

        </div>

        {/* Right Column: AI Output Window (Page 2 Requirement) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[550px]">
          
          {/* Output Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5 border-b border-slate-200 bg-slate-50/70 rounded-t-2xl">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              <span className="text-xs font-bold text-[#1E1B4B] uppercase tracking-wider">
                এআই আউটপুট উইন্ডো (AI Generated Notes)
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Voice Readout Button */}
              <button
                id="btn-voice-read"
                onClick={handleToggleSpeech}
                disabled={!output || loading}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  isSpeaking
                    ? 'bg-amber-100 text-amber-800 border-amber-300 animate-pulse'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
                title="ভয়েসে শুনুন (Text-to-Speech)"
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isSpeaking ? 'বন্ধ করুন' : 'ভয়েসে শুনুন'}</span>
              </button>

              {/* Copy Button */}
              <button
                id="btn-copy-output"
                onClick={handleCopy}
                disabled={!output || loading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 transition-all disabled:opacity-40"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'কপি হয়েছে!' : 'Copy'}</span>
              </button>

              {/* Download Notes Button */}
              <button
                id="btn-download-output"
                onClick={handleDownload}
                disabled={!output || loading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 transition-all disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5 text-indigo-600" />
                <span>Download Notes</span>
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="flex-1 p-6 sm:p-8 overflow-y-auto">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-center space-y-4">
                <div className="relative">
                  <div className="w-14 h-14 border-4 border-indigo-200 border-t-[#4338CA] rounded-full animate-spin"></div>
                  <Sparkles className="w-6 h-6 text-violet-600 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#1E1B4B]">জেমিনি এআই বিশ্লেষণ করছে...</h4>
                  <p className="text-xs text-slate-500 mt-1">৩-স্তরের শিক্ষণ পদ্ধতি অনুসারে সহজ ব্যাখ্যা তৈরি হচ্ছে</p>
                </div>
              </div>
            ) : output ? (
              <div className="prose prose-slate max-w-none prose-headings:text-[#1E1B4B] prose-h2:text-xl prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-2 prose-h3:text-lg prose-p:text-slate-700 prose-p:leading-relaxed prose-li:text-slate-700 prose-code:text-indigo-700 prose-code:bg-indigo-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-blockquote:border-l-4 prose-blockquote:border-[#4338CA] prose-blockquote:bg-indigo-50/50 prose-blockquote:p-3 prose-blockquote:rounded-r-xl">
                <ReactMarkdown>{output}</ReactMarkdown>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center py-20 text-center text-slate-400">
                <BookOpen className="w-12 h-12 stroke-1 mb-2 text-slate-300" />
                <p className="text-sm font-medium">বামপাশের ফর্মে টপিক সিলেক্ট করে "ব্যাখ্যা তৈরি করুন" বাটনে ক্লিক করুন।</p>
              </div>
            )}
          </div>

          {/* Bottom Action: Create Quiz on this Topic */}
          {output && !loading && (
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/80 rounded-b-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-slate-600">
                💡 <span className="font-semibold">আপনার প্রস্তুতি যাচাই করুন:</span> এই টপিকের উপর তাৎক্ষণিক ৫টি এমসিকিউ কুইজ তৈরি করতে চান?
              </div>
              <button
                id="btn-quiz-from-topic"
                onClick={() => onGenerateQuizForTopic(topic, subject, level)}
                className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#4338CA] hover:bg-[#3730A3] shadow-sm flex items-center justify-center gap-1.5 transition-all shrink-0"
              >
                <HelpCircle className="w-4 h-4" />
                <span>এই টপিকে কুইজ শুরু করুন</span>
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
