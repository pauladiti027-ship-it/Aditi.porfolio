import React from 'react';
import {
  GraduationCap,
  Code,
  Sparkles,
  BookOpen,
  Terminal,
  Layers,
  Heart,
  CheckCircle2,
  Compass,
  Cpu,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';
import { PersonalProfile } from '../types';

interface AboutProps {
  profile: PersonalProfile;
  onOpenResume: () => void;
}

export const About: React.FC<AboutProps> = ({ profile, onOpenResume }) => {
  const highlights = [
    {
      icon: Terminal,
      title: 'Algorithmic Problem Solving',
      description: 'Strengthening problem-solving skills through hands-on implementation of Data Structures & Pointer logic in C.'
    },
    {
      icon: Code,
      title: 'Python Scripting & Automation',
      description: 'Writing concise, modular Python scripts to parse data, automate repetitive tasks, and build functional CLI tools.'
    },
    {
      icon: Globe,
      title: 'Modern Web Development',
      description: 'Designing clean, semantic HTML5 layouts styled with modern CSS and dynamic JavaScript for seamless user experiences.'
    },
    {
      icon: GraduationCap,
      title: 'BCA Scholar @ SVU Barrackpore',
      description: 'Actively excelling in 2nd-year academic coursework, lab assignments, and collaborative technical projects.'
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      {/* Background accents */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-cyan-900/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Passionate About Logic, Code & Modern Technology
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            Get to know my journey as a 2nd-year BCA student and aspiring software developer.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-slate-800/80 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full blur-xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-cyan-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  My Journey & Motivation
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Swami Vivekananda University, Barrackpore
                </p>
              </div>
            </div>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Hello! I am <strong className="text-white font-semibold">Aditi Paul</strong>, a 2nd-year Bachelor of Computer Applications (BCA) student at <strong className="text-cyan-300 font-medium">Swami Vivekananda University (SVU)</strong> in Barrackpore, West Bengal.
              </p>
              <p>
                My passion for computing began with curiosity about how software turns abstract logic into tangible tools. During my coursework, I developed a strong foundation in <span className="text-sky-300 font-semibold">C programming</span> and memory management, discovered the elegance and rapid prototyping of <span className="text-cyan-300 font-semibold">Python</span>, and stepped into web engineering using semantic <span className="text-orange-300 font-semibold">HTML5</span>, CSS, and modern JavaScript.
              </p>
              <p>
                As an aspiring developer, I take pride in writing clean, well-commented code, understanding underlying system concepts, and experimenting with new frameworks. Whether implementing a data structure from scratch or building responsive web interfaces, I enjoy the creative and analytical balance of programming.
              </p>
            </div>

            {/* Academic Snapshot Details */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-slate-500 block mb-1">DEGREE PROGRAM</span>
                <span className="text-slate-200 font-medium font-sans">BCA (Computer Science) • 2nd Year</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-slate-500 block mb-1">CAMPUS BASE</span>
                <span className="text-slate-200 font-medium font-sans">SVU, Barrackpore, West Bengal</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-slate-500 block mb-1">CURRENT FOCUS</span>
                <span className="text-slate-200 font-medium font-sans">Data Structures, Python & Web UI</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-slate-500 block mb-1">GOAL</span>
                <span className="text-cyan-300 font-medium font-sans">Software Engineer / Web Developer</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Highlights Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass-card glass-card-hover rounded-xl p-5 border border-slate-800/80 flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700 text-cyan-400 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
