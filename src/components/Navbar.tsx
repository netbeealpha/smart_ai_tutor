import React from 'react';
import { Logo } from './Logo';
import { NavSection } from '../types';
import { 
  Home, 
  BookOpenCheck, 
  HelpCircle, 
  MessageSquare, 
  Settings, 
  FileText, 
  Sparkles,
  Menu,
  X
} from 'lucide-react';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onOpenSettings: () => void;
  hasApiKey: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenSettings,
  hasApiKey,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems: { id: NavSection; label: string; labelEn: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'হোম', labelEn: 'Home', icon: Home },
    { id: 'study-hub', label: 'এআই স্টাডি হাব', labelEn: 'Study Hub', icon: BookOpenCheck },
    { id: 'quiz', label: 'স্মার্ট কুইজ', labelEn: 'Smart Quiz', icon: HelpCircle },
    { id: 'chat-tutor', label: 'লাইভ টিউটর', labelEn: 'Live Tutor', icon: MessageSquare },
  ];

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div 
            className="cursor-pointer transition-transform hover:scale-[1.01]" 
            onClick={() => handleNavClick('home')}
            id="nav-brand-logo"
          >
            <Logo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60" id="desktop-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#4338CA] text-white shadow-sm shadow-indigo-900/20'
                      : 'text-slate-600 hover:text-[#1E1B4B] hover:bg-white/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Buttons: Settings, Client Report, CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Report / Client Handover button */}
            <button
              id="nav-btn-report"
              onClick={() => onNavigate('report')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeSection === 'report'
                  ? 'bg-violet-50 text-violet-800 border-violet-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
              }`}
              title="ক্লায়েন্ট সাবমিশন ও পিডিএফ রিপোর্ট"
            >
              <FileText className="w-3.5 h-3.5 text-violet-600" />
              <span>PDF রিপোর্ট ও ডক</span>
            </button>

            {/* AI Settings button */}
            <button
              id="nav-btn-settings"
              onClick={onOpenSettings}
              className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all"
              title="Google AI Studio API Key ও সেটিংস"
            >
              <Settings className="w-3.5 h-3.5 text-slate-500" />
              <span>সেটিংস</span>
              {hasApiKey && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>
              )}
            </button>

            {/* Try AI Free CTA Button */}
            <button
              id="nav-btn-try-free"
              onClick={() => handleNavClick('study-hub')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#4338CA] to-[#7C3AED] hover:from-[#3730A3] hover:to-[#6D28D9] shadow-md shadow-indigo-900/20 active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              <span>Try AI Free</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              id="nav-btn-settings-mobile"
              onClick={onOpenSettings}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 border border-slate-200"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 border border-slate-200"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                  isActive
                    ? 'bg-[#4338CA] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
                <span className="text-xs opacity-70 ml-auto">{item.labelEn}</span>
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('report')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-violet-50 text-violet-800 border border-violet-200"
            >
              <FileText className="w-4 h-4 text-violet-600" />
              <span>PDF রিপোর্ট ও সাবমিশন ডক</span>
            </button>

            <button
              onClick={() => {
                onOpenSettings();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-slate-700 border border-slate-200"
            >
              <Settings className="w-4 h-4" />
              <span>Google AI Studio API সেটিংস</span>
            </button>

            <button
              onClick={() => handleNavClick('study-hub')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-bold text-white bg-gradient-to-r from-[#4338CA] to-[#7C3AED]"
            >
              <Sparkles className="w-5 h-5" />
              <span>Try AI Free</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
