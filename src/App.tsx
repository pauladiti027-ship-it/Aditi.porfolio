import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { LiveEditorModal } from './components/LiveEditorModal';
import { PortfolioData, SkillItem, ProjectItem, EducationItem, AchievementItem } from './types';
import { INITIAL_PORTFOLIO_DATA } from './data/initialData';
import { Sparkles, Edit3, Settings2 } from 'lucide-react';

const STORAGE_KEY = 'aditi_portfolio_data_v1';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load portfolio state from storage', e);
    }
    return INITIAL_PORTFOLIO_DATA;
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);

  // Sync to localStorage
  const handleSaveData = (newData: PortfolioData) => {
    setData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      setShowSavedToast(true);
      setTimeout(() => setShowSavedToast(false), 2500);
    } catch (e) {
      console.error('Failed to save to local storage', e);
    }
  };

  const handleUpdateSkills = (skills: SkillItem[]) => {
    handleSaveData({ ...data, skills });
  };

  const handleUpdateProjects = (projects: ProjectItem[]) => {
    handleSaveData({ ...data, projects });
  };

  const handleUpdateEducation = (education: EducationItem[]) => {
    handleSaveData({ ...data, education });
  };

  const handleUpdateAchievements = (achievements: AchievementItem[]) => {
    handleSaveData({ ...data, achievements });
  };

  // Track active section for navbar highlight
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'education', 'achievements', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      
      {/* Sticky Top Navigation */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenEditor={() => setIsEditorOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          profile={data.profile}
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={() => {
            const el = document.getElementById('contact');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <About
          profile={data.profile}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <Skills
          skills={data.skills}
          onUpdateSkills={handleUpdateSkills}
        />

        <Projects
          projects={data.projects}
          onUpdateProjects={handleUpdateProjects}
        />

        <Education
          education={data.education}
          onUpdateEducation={handleUpdateEducation}
        />

        <Achievements
          achievements={data.achievements}
          onUpdateAchievements={handleUpdateAchievements}
        />

        <Contact
          profile={data.profile}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer profile={data.profile} />

      {/* Floating Quick Customizer Button for Aditi */}
      <div className="fixed bottom-6 right-6 z-30 flex items-center gap-2">
        <button
          onClick={() => setIsEditorOpen(true)}
          id="floating-customize-btn"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-cyan-500/50 hover:border-cyan-400 text-cyan-300 hover:text-white text-xs font-semibold shadow-xl shadow-cyan-950/60 backdrop-blur-md transition-all cursor-pointer group hover:scale-105"
          title="Customize profile & portfolio content"
        >
          <Settings2 className="w-4 h-4 text-cyan-400 group-hover:rotate-45 transition-transform" />
          <span className="hidden sm:inline">Customize Portfolio</span>
        </button>
      </div>

      {/* Printable / Downloadable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        data={data}
      />

      {/* Live Information Customizer Modal */}
      <LiveEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        data={data}
        onSaveData={handleSaveData}
      />

      {/* Saved Notification Toast */}
      {showSavedToast && (
        <div className="fixed top-20 right-6 z-50 px-4 py-2.5 rounded-xl bg-slate-900 border border-emerald-500/50 text-emerald-300 text-xs font-mono shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>Portfolio details updated & saved!</span>
        </div>
      )}

    </div>
  );
}
