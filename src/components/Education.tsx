import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  Calendar,
  MapPin,
  Award,
  BookOpen,
  CheckCircle2,
  Building2
} from 'lucide-react';
import { motion } from 'motion/react';
import { EducationItem } from '../types';

interface EducationProps {
  education: EducationItem[];
  onUpdateEducation: (updated: EducationItem[]) => void;
}

export const Education: React.FC<EducationProps> = ({ education }) => {
  return (
    <section id="education" className="py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Education & Academic Foundation
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            Formal Computer Science degree coursework and milestone academic achievements.
          </p>
        </div>

        {/* Primary Education Hero Highlight (SVU Barrackpore BCA) */}
        {education.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 glass-card rounded-3xl p-6 sm:p-10 border border-cyan-500/40 shadow-2xl relative overflow-hidden ring-1 ring-cyan-500/20"
          >
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-gradient-to-tl from-cyan-500/20 via-purple-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: University Degree Snapshot */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 flex items-center gap-1.5 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>CURRENT ENROLLMENT (2ND YEAR)</span>
                  </span>
                  <span className="text-xs font-mono text-cyan-400">
                    {education[0].year}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {education[0].degree}
                </h3>
                <p className="text-sm font-semibold text-cyan-300 mt-1">
                  {education[0].field}
                </p>

                <div className="mt-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 shrink-0">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-white">
                      {education[0].institution}
                    </h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5 font-mono">
                      <MapPin className="w-3.5 h-3.5 text-purple-400" />
                      {education[0].location}
                    </p>
                    <p className="text-xs text-slate-300 mt-2 font-medium">
                      Status: <span className="text-cyan-400">{education[0].score || '2nd Year Ongoing'}</span>
                    </p>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="mt-5 space-y-2">
                  {education[0].highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Key Coursework & Lab Disciplines */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4 text-purple-400" />
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                      BCA Core Curriculum & Practical Labs
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {education[0].coursework.map((course, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-300 flex items-center gap-2.5 group hover:border-cyan-500/40 hover:bg-slate-900 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform"></span>
                        <span className="font-medium text-slate-200">{course}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-purple-950/30 to-cyan-950/30 border border-purple-500/20 text-xs text-slate-300 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono">
                    <Award className="w-4 h-4 text-purple-400" />
                    <span>Swami Vivekananda University • BCA Syllabus</span>
                  </div>
                  <span className="font-mono text-cyan-400 font-bold">2023 - 2026</span>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* Previous Academic Milestones Timeline */}
        {education.length > 1 && (
          <div className="mt-12">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-6 text-center">
              Prior Academic Milestones
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {education.slice(1).map((item) => (
                <div
                  key={item.id}
                  className="glass-card rounded-2xl p-6 border border-slate-800/80 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                    <span className="text-cyan-400 font-semibold">{item.duration}</span>
                    <span>{item.year}</span>
                  </div>

                  <h4 className="font-display text-lg font-bold text-white mb-1">
                    {item.degree}
                  </h4>
                  <p className="text-xs text-slate-300 font-medium mb-2">
                    {item.field}
                  </p>
                  <p className="text-xs text-slate-400 font-mono mb-4">
                    {item.institution} • {item.location}
                  </p>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-purple-300 mb-3">
                    Grade/Standing: {item.score}
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-cyan-400 font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
