import React, { useState, useEffect } from 'react';
import { NavSection, StudentLevel, SubjectId } from './types';
import { getStoredSettings } from './services/aiService';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsCounter } from './components/StatsCounter';
import { FeatureCards } from './components/FeatureCards';
import { TargetAudienceSection } from './components/TargetAudienceSection';
import { StudyHub } from './components/StudyHub';
import { QuizEngine } from './components/QuizEngine';
import { ChatTutor } from './components/ChatTutor';
import { SettingsModal } from './components/SettingsModal';
import { ClientSubmissionReport } from './components/ClientSubmissionReport';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [studyTopic, setStudyTopic] = useState('Quantum Computing সহজ বাংলায় বুঝিয়ে দাও');
  const [quizTopic, setQuizTopic] = useState('পদার্থবিজ্ঞান: আলোর প্রতিসরণ ও লেন্স');
  const [quizSubject, setQuizSubject] = useState<SubjectId>('science');
  const [quizLevel, setQuizLevel] = useState<StudentLevel>('higher-secondary');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    const settings = getStoredSettings();
    setHasApiKey(Boolean(settings.apiKey && settings.apiKey.length > 5));
  }, [settingsOpen]);

  const handleQuickAskFromHero = (topic: string) => {
    setStudyTopic(topic);
    setActiveSection('study-hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateQuizFromTopic = (topic: string, subject: SubjectId, level: StudentLevel) => {
    setQuizTopic(topic);
    setQuizSubject(subject);
    setQuizLevel(level);
    setActiveSection('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 selection:bg-indigo-600 selection:text-white">
      {/* Top Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenSettings={() => setSettingsOpen(true)}
        hasApiKey={hasApiKey}
      />

      {/* Main Content Areas */}
      <main className="flex-1">
        {activeSection === 'home' && (
          <div className="animate-in fade-in duration-300">
            {/* Interactive Hero Page with Quick-Input */}
            <HeroSection
              onQuickAsk={handleQuickAskFromHero}
              onNavigate={handleNavigate}
            />

            {/* Live Statistics Counter */}
            <StatsCounter />

            {/* 3 Core Feature Highlights Cards */}
            <FeatureCards
              onSelectFeature={(sec) => handleNavigate(sec)}
            />

            {/* Target Audience & Objectives Matrix */}
            <TargetAudienceSection />
          </div>
        )}

        {activeSection === 'study-hub' && (
          <div className="animate-in fade-in duration-300">
            <StudyHub
              initialTopic={studyTopic}
              onGenerateQuizForTopic={handleGenerateQuizFromTopic}
            />
          </div>
        )}

        {activeSection === 'quiz' && (
          <div className="animate-in fade-in duration-300">
            <QuizEngine
              initialTopic={quizTopic}
              initialSubject={quizSubject}
              initialLevel={quizLevel}
            />
          </div>
        )}

        {activeSection === 'chat-tutor' && (
          <div className="animate-in fade-in duration-300">
            <ChatTutor />
          </div>
        )}

        {activeSection === 'report' && (
          <div className="animate-in fade-in duration-300">
            <ClientSubmissionReport />
          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {/* AI Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSettingsSaved={() => {
          const s = getStoredSettings();
          setHasApiKey(Boolean(s.apiKey && s.apiKey.length > 5));
        }}
      />
    </div>
  );
}
