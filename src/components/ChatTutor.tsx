import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  Trash2, 
  Copy, 
  Check, 
  Bot, 
  User, 
  CornerDownLeft,
  Volume2,
  VolumeX,
  Zap
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ChatMessage } from '../types';
import { QUICK_CHAT_CHIPS } from '../constants/sampleData';
import { chatWithTutor } from '../services/aiService';

export const ChatTutor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: `👋 **নমস্কার / আসসালামু আলাইকুম!** আমি আপনার ২৪/৭ **EduGenius AI** পার্সোনাল টিউটর।

আপনি আমাকে পাঠ্যবইয়ের যেকোনো কঠিন প্রশ্ন, ব্যাকরণ ও গণিতের সূত্র মনে রাখার ট্রিকস, কিংবা প্যারাগ্রাফ বা এসাইনমেন্ট রিভিউ করতে বলতে পারেন।

নিচের কুইক চিপসগুলো থেকে কোনো একটি বেছে নিতে পারেন অথবা সরাসরি মেসেজ লিখুন!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Build context history for memory requirement (Page 3: চ্যাটে পূর্ববর্তী কথোপকথনের প্রসঙ্গ মনে রেখে উত্তর দেওয়ার ব্যবস্থা)
      const conversationHistory = [...messages, userMessage].map((m) => ({
        role: (m.sender === 'assistant' ? 'assistant' : 'user') as 'assistant' | 'user',
        content: m.text,
      }));

      const reply = await chatWithTutor(conversationHistory);

      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      const fallbackBot: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: 'assistant',
        text: 'দুঃখিত, সংযোগে সাময়িক ত্রুটি হয়েছে। অনুগ্রহ করে আবার প্রশ্নটি করুন।',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackBot]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleToggleSpeech = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    } else {
      window.speechSynthesis.cancel();
      const clean = text.replace(/[#*`_>\[\]]/g, '').trim();
      const utterance = new SpeechSynthesisUtterance(clean.substring(0, 400));
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('আপনি কি পূর্ববর্তী সকল চ্যাট হিস্টোরি ক্লিয়ার করতে চান?')) {
      setMessages([
        {
          id: 'welcome-reset',
          sender: 'assistant',
          text: '🔄 চ্যাট হিস্টোরি রিসেট করা হয়েছে। আপনার নতুন প্রশ্নটি লিখুন!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    }
  };

  return (
    <div id="ai-chat-tutor-section" className="py-8 sm:py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#4338CA] uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full w-fit mb-1.5">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>০৪. ২৪/৭ এআই টিউটর চ্যাট ইন্টারফেস (Interactive Chat Tutor)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B]">
            ব্যক্তিগত শিক্ষকের সাথে লাইভ প্রশ্ন ও উত্তর
          </h1>
        </div>

        <button
          id="btn-clear-chat"
          onClick={handleClearChat}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-all"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>হিস্টোরি ক্লিয়ার করুন</span>
        </button>
      </div>

      {/* Main Chat Messenger Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[650px] overflow-hidden">
        
        {/* Chat Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#4338CA] to-[#7C3AED] text-white flex items-center justify-center shadow-xs">
                <Bot className="w-5 h-5" />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-[#1E1B4B]">EduGenius AI Tutor</h3>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-violet-100 text-violet-800">
                  Gemini 1.5
                </span>
              </div>
              <p className="text-xs text-slate-500">অনলাইন • সিস্টেম মেমোরি সক্রিয়</p>
            </div>
          </div>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-5 bg-[#FAFBFD]">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                id={`chat-msg-${msg.id}`}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-xs ${
                  isUser ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 shadow-xs text-sm leading-relaxed ${
                  isUser
                    ? 'bg-[#4338CA] text-white rounded-tr-none'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                }`}>
                  {isUser ? (
                    <p className="whitespace-pre-wrap font-medium">{msg.text}</p>
                  ) : (
                    <div className="prose prose-sm prose-slate max-w-none prose-headings:text-[#1E1B4B] prose-h2:text-base prose-h3:text-sm prose-p:my-1 prose-ul:my-1 prose-li:my-0.5 prose-code:text-indigo-700 prose-code:bg-indigo-50 prose-code:px-1 prose-code:rounded">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  )}

                  {/* Bubble Footer & Actions */}
                  <div className={`flex items-center justify-between gap-3 mt-2 pt-2 text-[10px] ${
                    isUser ? 'text-indigo-200 border-t border-indigo-500/40' : 'text-slate-400 border-t border-slate-100'
                  }`}>
                    <span>{msg.timestamp}</span>

                    {!isUser && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleToggleSpeech(msg.id, msg.text)}
                          className="p-1 hover:text-slate-700 transition-colors"
                          title="ভয়েসে শুনুন"
                        >
                          {speakingId === msg.id ? (
                            <VolumeX className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => handleCopyMessage(msg.id, msg.text)}
                          className="p-1 hover:text-slate-700 transition-colors"
                          title="কপি করুন"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-3.5 shadow-xs flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-ping"></span>
                <span className="text-xs font-semibold text-slate-600">
                  EduGenius AI চিন্তা করছে ও উত্তর সাজাচ্ছে...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Chips Row (Page 3 Requirement) */}
        <div className="px-4 py-2.5 bg-slate-100/70 border-t border-slate-200 overflow-x-auto flex items-center gap-2 no-scrollbar">
          <span className="text-xs font-bold text-slate-500 shrink-0 flex items-center gap-1">
            <Zap className="w-3 h-3 text-amber-500" /> কুইক চিপস:
          </span>
          {QUICK_CHAT_CHIPS.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip)}
              className="text-xs px-3 py-1 rounded-full bg-white border border-slate-300 hover:border-indigo-500 hover:text-[#4338CA] text-slate-700 font-medium whitespace-nowrap transition-all shadow-2xs"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              id="chat-tutor-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="আপনার প্রশ্ন বা কনসেপ্ট এখানে লিখুন..."
              disabled={loading}
              className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-800 text-sm font-medium focus:bg-white focus:border-[#4338CA] focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
            />
            <button
              type="submit"
              id="btn-send-chat"
              disabled={!input.trim() || loading}
              className="p-3 rounded-xl bg-[#4338CA] text-white hover:bg-[#3730A3] disabled:opacity-40 shadow-sm transition-all flex items-center justify-center shrink-0"
              title="মেসেজ পাঠান"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
