import React, { useState, useEffect } from 'react';
import { 
  X, 
  Key, 
  Sliders, 
  Bot, 
  ExternalLink, 
  Check, 
  ShieldCheck, 
  Sparkles,
  RotateCcw,
  Eye,
  EyeOff
} from 'lucide-react';
import { AISettings } from '../types';
import { DEFAULT_SYSTEM_PROMPT } from '../constants/theme';
import { getStoredSettings, saveStoredSettings } from '../services/aiService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsSaved: (settings: AISettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onSettingsSaved,
}) => {
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState<'gemini-1.5-flash' | 'gemini-1.5-pro' | 'gemini-2.0-flash'>('gemini-1.5-flash');
  const [temperature, setTemperature] = useState(0.4);
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM_PROMPT);
  const [showKey, setShowKey] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const current = getStoredSettings();
      setApiKey(current.apiKey || '');
      setModel(current.model || 'gemini-1.5-flash');
      setTemperature(current.temperature ?? 0.4);
      setSystemPrompt(current.systemPrompt || DEFAULT_SYSTEM_PROMPT);
      setSaveSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: AISettings = {
      apiKey: apiKey.trim(),
      model,
      temperature,
      systemPrompt,
    };
    saveStoredSettings(updated);
    onSettingsSaved(updated);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 1200);
  };

  const handleResetDefaults = () => {
    setSystemPrompt(DEFAULT_SYSTEM_PROMPT);
    setModel('gemini-1.5-flash');
    setTemperature(0.4);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-[#1E1B4B] text-white">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-white">
                Google AI Studio ও Gemini সেটিংস
              </h3>
              <p className="text-xs text-indigo-200">
                কাস্টম এপিআই কি ও মডেল প্যারামিটার কনফিগারেশন
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-indigo-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSave} className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* API Key Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="settings-api-key" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Key className="w-4 h-4 text-indigo-600" />
                <span>Google AI Studio API Key (Secure LocalStorage)</span>
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-[#4338CA] hover:underline flex items-center gap-1"
              >
                <span>Get API Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="relative">
              <input
                id="settings-api-key"
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy... (ঐচ্ছিক: লাইভ টেস্টের জন্য নিজস্ব কি ব্যবহার করতে পারেন)"
                className="w-full pl-4 pr-12 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 text-sm font-mono focus:bg-white focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>আপনার কী শুধুমাত্র আপনার লোকাল ব্রাউজারে নিরাপদ থাকবে। কোনো কী ছাড়া স্বয়ংক্রিয় ডায়নামিক সিমুলেশন সক্রিয় থাকবে।</span>
            </p>
          </div>

          {/* Model Selection (Page 3 Requirement: gemini-1.5-flash / gemini-1.5-pro) */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-violet-600" />
              <span>মডেল সিলেকশন (Model Selection)</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'gemini-1.5-flash',
                  name: 'Gemini 1.5 Flash',
                  tag: 'দ্রুত গতির জন্য (Recommended)',
                  desc: 'তাত্ক্ষণিক কুইজ ও লেকচার নোট জেনারেশনের জন্য সেরা গতি ও সঠিকতা।',
                },
                {
                  id: 'gemini-1.5-pro',
                  name: 'Gemini 1.5 Pro',
                  tag: 'উচ্চ যুক্তিসম্পন্ন ব্যাখ্যার জন্য',
                  desc: 'জটিল গণিত ও গভীরভাবে যুক্তিনির্ভর ব্যাখ্যার জন্য উপযুক্ত।',
                },
              ].map((m) => {
                const isSel = model === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModel(m.id as any)}
                    className={`flex flex-col p-3.5 rounded-xl border text-left transition-all ${
                      isSel
                        ? 'bg-indigo-50/80 border-[#4338CA] ring-2 ring-indigo-500/20'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#1E1B4B]">{m.name}</span>
                      {isSel && <Check className="w-4 h-4 text-[#4338CA]" />}
                    </div>
                    <span className="text-[11px] font-bold text-indigo-700 mt-0.5">{m.tag}</span>
                    <p className="text-xs text-slate-500 mt-1">{m.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Temperature Slider (Page 3 Requirement: 0.2 থেকে 0.7) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="settings-temp" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                টেম্পারেচার কন্ট্রোল (Temperature: {temperature})
              </label>
              <span className="text-xs font-semibold text-slate-500">
                {temperature <= 0.3 ? '0.2 (সঠিক তথ্যের জন্য)' : temperature >= 0.6 ? '0.7 (ক্রিয়েটিভ রাইটিং)' : '0.4 (ব্যালান্সড পেডাগজি)'}
              </span>
            </div>
            <input
              id="settings-temp"
              type="range"
              min="0.2"
              max="0.7"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#4338CA]"
            />
            <div className="flex justify-between text-[10px] font-semibold text-slate-400">
              <span>0.2 (সঠিক/তথ্যবহুল)</span>
              <span>0.4 (স্ট্যান্ডার্ড)</span>
              <span>0.7 (সৃজনশীল)</span>
            </div>
          </div>

          {/* System Prompt (Page 3 Requirement) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="settings-system-prompt" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                সিস্টেম প্রম্পট (Google AI Studio System Prompt)
              </label>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="text-xs text-[#4338CA] hover:underline flex items-center gap-1 font-semibold"
              >
                <RotateCcw className="w-3 h-3" />
                <span>ডিফল্ট রিস্টোর</span>
              </button>
            </div>
            <textarea
              id="settings-system-prompt"
              rows={4}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-700 font-mono focus:bg-white focus:border-[#4338CA] outline-none"
            ></textarea>
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              বাতিল
            </button>
            <button
              type="submit"
              id="btn-save-settings"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-[#4338CA] hover:bg-[#3730A3] shadow-md shadow-indigo-900/20 active:scale-95 transition-all"
            >
              {saveSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>সংরক্ষণ সফল!</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>সেটিংস সেভ করুন</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
