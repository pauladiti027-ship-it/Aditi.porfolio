import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Code2,
  Mail,
  Github,
  Linkedin,
  Sparkles,
  GraduationCap,
  MapPin,
  FileDown,
  Terminal,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { motion } from 'motion/react';
import { PersonalProfile } from '../types';

interface HeroProps {
  profile: PersonalProfile;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onOpenResume, onOpenContact }) => {
  const [typedRoleIndex, setTypedRoleIndex] = useState(0);
  const roles = [
    'BCA Computer Science Student',
    'Aspiring Software Developer',
    'C & Data Structures Enthusiast',
    'Python & Web Developer',
    'Problem Solver @ SVU Barrackpore'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTypedRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [roles.length]);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-cyan-600/15 via-purple-600/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status & University Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-medium text-slate-300 shadow-inner mb-6 backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-semibold">{profile.year} BCA Student</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                SVU, Barrackpore
              </span>
            </div>

            {/* Main Greeting Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I’m{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
                {profile.name}
              </span>
            </h1>

            {/* Dynamic Role Subtitle */}
            <div className="mt-3 flex items-center gap-2 text-lg sm:text-2xl font-semibold text-slate-200 min-h-[36px]">
              <Terminal className="w-5 h-5 text-cyan-400 shrink-0" />
              <motion.span
                key={typedRoleIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="text-cyan-300"
              >
                {roles[typedRoleIndex]}
              </motion.span>
            </div>

            {/* Short Introduction */}
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {profile.shortIntro ||
                'Crafting algorithmic solutions in C & Python while building modern, responsive web interfaces. Currently exploring Data Structures, full-stack concepts, and open-source development.'}
            </p>

            {/* Location & Academic Base */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                Barrackpore / Kolkata, West Bengal
              </span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                Swami Vivekananda University
              </span>
            </div>

            {/* Core Tech Stack Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mr-1">
                Core Stack:
              </span>
              {['C Language', 'Python', 'HTML5', 'CSS3', 'Data Structures', 'Git'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Call to Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection('#projects')}
                id="hero-view-projects-btn"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Code2 className="w-4 h-4 text-slate-950" />
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection('#contact')}
                id="hero-contact-me-btn"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-purple-500/50 text-slate-200 hover:text-white font-medium text-sm transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Contact Me</span>
              </button>

              <button
                onClick={onOpenResume}
                id="hero-resume-link-btn"
                className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-slate-400 hover:text-cyan-300 hover:bg-slate-900/50 text-xs font-mono transition-colors cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Quick CV</span>
              </button>
            </div>

            {/* Social & Contact Links */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center gap-4">
              <span className="text-xs font-mono text-slate-400">Connect:</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                id="hero-github-link"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                id="hero-linkedin-link"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                id="hero-email-link"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-purple-400 hover:border-purple-500/40 transition-colors"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Card & Code Card Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            {/* Developer Card Frame with glowing rim */}
            <div className="relative w-full max-w-sm rounded-2xl glass-card border border-slate-800/80 p-6 shadow-2xl shadow-cyan-950/30 overflow-hidden group">
              
              {/* Subtle gradient corner lighting */}
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl group-hover:bg-cyan-500/30 transition-all" />
              <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl group-hover:bg-purple-500/30 transition-all" />

              {/* Profile Photo Area */}
              <div className="relative flex flex-col items-center">
                <div className="relative w-36 h-36 rounded-2xl p-1 bg-gradient-to-tr from-cyan-500 via-sky-400 to-purple-600 shadow-xl shadow-cyan-500/20">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-slate-900 relative">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  </div>

                  {/* Floating active badge */}
                  <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-full bg-slate-900 border border-emerald-500/50 text-[10px] font-mono text-emerald-400 flex items-center gap-1 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>ACTIVE</span>
                  </div>
                </div>

                {/* Name & Academic Title */}
                <h3 className="mt-4 font-display text-xl font-bold text-white tracking-tight">
                  {profile.name}
                </h3>
                <p className="text-xs font-mono text-cyan-400 font-medium">
                  {profile.role}
                </p>

                {/* University Info Banner */}
                <div className="mt-3 w-full p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2 text-left">
                  <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-200 truncate">
                      Swami Vivekananda University
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      BCA • 2nd Year (Barrackpore)
                    </p>
                  </div>
                </div>

                {/* Mini Quick Stats */}
                <div className="mt-4 grid grid-cols-3 gap-2 w-full text-center">
                  <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                    <div className="text-base font-bold text-cyan-300 font-mono">2nd</div>
                    <div className="text-[10px] text-slate-400 font-medium">Year BCA</div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                    <div className="text-base font-bold text-purple-300 font-mono">3+</div>
                    <div className="text-[10px] text-slate-400 font-medium">Core Techs</div>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900/60 border border-slate-800/80">
                    <div className="text-base font-bold text-sky-300 font-mono">6+</div>
                    <div className="text-[10px] text-slate-400 font-medium">Projects</div>
                  </div>
                </div>

                {/* Code highlight badge */}
                <div className="mt-4 w-full p-3 rounded-lg bg-slate-950/90 border border-slate-800 font-mono text-[11px] text-slate-400 flex items-center justify-between">
                  <span className="text-cyan-400">$ dev.getSkills()</span>
                  <span className="text-slate-500">['C', 'Python', 'HTML']</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll down indicator */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => scrollToSection('#about')}
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-cyan-400 text-xs font-mono transition-colors cursor-pointer"
            aria-label="Scroll to About section"
          >
            <span>EXPLORE PROFILE</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};
