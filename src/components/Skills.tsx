import React, { useState } from 'react';
import {
  Sparkles,
  Plus,
  Edit2,
  Trash2,
  Code2,
  Cpu,
  Layout,
  Terminal,
  CheckCircle2,
  Layers,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SkillItem, SkillCategory } from '../types';
import { DynamicIcon } from './DynamicIcon';
import { SkillModal } from './SkillModal';

interface SkillsProps {
  skills: SkillItem[];
  onUpdateSkills: (updated: SkillItem[]) => void;
}

export const Skills: React.FC<SkillsProps> = ({ skills, onUpdateSkills }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedSnippetSkillId, setSelectedSnippetSkillId] = useState<string>('skill-c');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'core', label: 'Core Languages (C, Python)' },
    { id: 'web', label: 'Web Tech (HTML, CSS, JS)' },
    { id: 'academic', label: 'Academic & DSA' },
    { id: 'tools', label: 'Tools & Git' },
  ];

  const filteredSkills = skills.filter((skill) => {
    if (activeCategory === 'all') return true;
    return skill.category === activeCategory;
  });

  const handleSaveSkill = (savedSkill: SkillItem) => {
    if (editingSkill) {
      onUpdateSkills(skills.map((s) => (s.id === savedSkill.id ? savedSkill : s)));
    } else {
      onUpdateSkills([...skills, savedSkill]);
    }
  };

  const handleDeleteSkill = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to remove this skill?')) {
      onUpdateSkills(skills.filter((s) => s.id !== id));
    }
  };

  const currentSnippetSkill = skills.find((s) => s.id === selectedSnippetSkillId) || skills[0];

  return (
    <section id="skills" className="py-20 relative">
      {/* Glow background */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>TECHNICAL PROFICIENCIES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Skills & Core Technologies
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-xl">
              Focusing heavily on C, Python, and HTML/Web technologies with strong algorithmic and academic foundations.
            </p>
          </div>

          {/* Add Skill Button */}
          <button
            onClick={() => {
              setEditingSkill(null);
              setIsModalOpen(true);
            }}
            id="skills-add-new-btn"
            className="self-start md:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 text-xs font-semibold shadow-md shadow-cyan-950/40 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-cyan-400" />
            <span>Add / Customize Skill</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm'
                  : 'bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Primary 3 Key Skills Highlight (C, Python, HTML) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills
            .filter((s) => ['skill-c', 'skill-python', 'skill-html'].includes(s.id))
            .map((skill) => (
              <motion.div
                key={skill.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedSnippetSkillId(skill.id)}
                className={`glass-card rounded-2xl p-6 border transition-all cursor-pointer relative overflow-hidden ${
                  selectedSnippetSkillId === skill.id
                    ? 'border-cyan-400/80 ring-1 ring-cyan-500/30 bg-slate-900/90 shadow-lg shadow-cyan-500/10'
                    : 'border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md"
                      style={{ backgroundColor: `${skill.color}20`, border: `1px solid ${skill.color}50`, color: skill.color }}
                    >
                      <DynamicIcon name={skill.iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block">
                        Primary Focus
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">
                        {skill.name}
                      </h3>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950 border border-slate-700 text-cyan-300">
                    {skill.level}
                  </span>
                </div>

                <p className="mt-4 text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {skill.description}
                </p>

                {/* Progress bar */}
                <div className="mt-5">
                  <div className="flex justify-between text-xs font-mono text-slate-400 mb-1.5">
                    <span>Proficiency</span>
                    <span className="text-white font-semibold">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden p-0.5 border border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: skill.color }}
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {skill.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950/80 text-slate-400 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-cyan-400">
                  <span>View code snippet</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
        </div>

        {/* Interactive Code Snippet Sandbox Preview */}
        {currentSnippetSkill?.codeSnippet && (
          <motion.div
            key={currentSnippetSkill.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8 glass-card rounded-2xl border border-slate-800 overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
                <span className="ml-3 text-xs font-mono text-slate-400 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Sample Code Showcase: {currentSnippetSkill.name}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                {skills
                  .filter((s) => s.codeSnippet)
                  .map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSnippetSkillId(s.id)}
                      className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                        selectedSnippetSkillId === s.id
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {s.name.split(' ')[0]}
                    </button>
                  ))}
              </div>
            </div>

            <div className="p-5 bg-slate-950/90 font-mono text-xs overflow-x-auto text-slate-200 leading-relaxed">
              <pre className="text-cyan-300">
                <code>{currentSnippetSkill.codeSnippet.code}</code>
              </pre>
            </div>
          </motion.div>
        )}

        {/* All Remaining Skills Grid */}
        <div className="mt-10">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>Comprehensive Skills & Coursework Capabilities</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="glass-card glass-card-hover rounded-xl p-4 border border-slate-800/80 flex flex-col justify-between group relative"
              >
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${skill.color}20`, color: skill.color }}
                      >
                        <DynamicIcon name={skill.iconName} className="w-4 h-4" />
                      </div>
                      <h4 className="font-display text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingSkill(skill);
                          setIsModalOpen(true);
                        }}
                        className="p-1 text-slate-400 hover:text-cyan-300 rounded hover:bg-slate-800"
                        title="Edit Skill"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={(e) => handleDeleteSkill(skill.id, e)}
                        className="p-1 text-slate-400 hover:text-rose-400 rounded hover:bg-slate-800"
                        title="Delete Skill"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-2 mb-3">
                    {skill.description}
                  </p>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span>{skill.level}</span>
                    <span className="text-slate-200">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden border border-slate-800/80">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${skill.proficiency}%`, backgroundColor: skill.color }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Add / Edit Skill Modal */}
      <SkillModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSkill(null);
        }}
        onSaveSkill={handleSaveSkill}
        editingSkill={editingSkill}
      />
    </section>
  );
};
