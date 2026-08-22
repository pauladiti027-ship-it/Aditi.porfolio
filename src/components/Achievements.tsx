import React, { useState } from 'react';
import {
  Award,
  Sparkles,
  Plus,
  ExternalLink,
  Edit2,
  Trash2,
  Calendar,
  ShieldCheck,
  Zap,
  BookOpen
} from 'lucide-react';
import { motion } from 'motion/react';
import { AchievementItem } from '../types';
import { AchievementModal } from './AchievementModal';

interface AchievementsProps {
  achievements: AchievementItem[];
  onUpdateAchievements: (updated: AchievementItem[]) => void;
}

export const Achievements: React.FC<AchievementsProps> = ({
  achievements,
  onUpdateAchievements,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AchievementItem | null>(null);

  const filters = [
    { id: 'all', label: 'All Accomplishments' },
    { id: 'certification', label: 'Certificates' },
    { id: 'workshop', label: 'Workshops' },
    { id: 'hackathon', label: 'Hackathons' },
    { id: 'academic', label: 'Academic Honors' },
  ];

  const filteredItems = achievements.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.type === activeFilter;
  });

  const handleSave = (savedItem: AchievementItem) => {
    if (editingItem) {
      onUpdateAchievements(
        achievements.map((item) => (item.id === savedItem.id ? savedItem : item))
      );
    } else {
      onUpdateAchievements([savedItem, ...achievements]);
    }
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to remove this achievement?')) {
      onUpdateAchievements(achievements.filter((item) => item.id !== id));
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'certification':
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case 'hackathon':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'workshop':
        return <BookOpen className="w-5 h-5 text-cyan-400" />;
      default:
        return <Award className="w-5 h-5 text-purple-400" />;
    }
  };

  return (
    <section id="achievements" className="py-20 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-purple-900/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RECOGNITION & UPSKILLING</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Certifications & Achievements
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-xl">
              Verified certifications, hands-on technical workshops, university coding challenges, and academic recognitions.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingItem(null);
              setIsModalOpen(true);
            }}
            id="achievements-add-new-btn"
            className="self-start md:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-purple-500/40 text-purple-300 hover:text-white text-xs font-semibold shadow-md shadow-purple-950/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-purple-400" />
            <span>Add Accomplishment</span>
          </button>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeFilter === f.id
                  ? 'bg-purple-950/80 text-purple-300 border border-purple-500/50 shadow-sm shadow-purple-500/20'
                  : 'bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid of Achievements */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between group relative"
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                      {getTypeIcon(item.type)}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-slate-950 border border-slate-700 text-cyan-400">
                      {item.badgeText || item.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => {
                        setEditingItem(item);
                        setIsModalOpen(true);
                      }}
                      className="p-1 text-slate-400 hover:text-cyan-300 rounded hover:bg-slate-800"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(item.id, e)}
                      className="p-1 text-slate-400 hover:text-rose-400 rounded hover:bg-slate-800"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="font-display text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs font-mono text-cyan-400 mt-1">
                  {item.issuer}
                </p>

                <p className="mt-3 text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {item.date}
                </span>

                {item.credentialUrl && item.credentialUrl !== '#' && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 glass-card rounded-2xl border border-slate-800">
            <p className="text-sm text-slate-400">No items found under this category.</p>
          </div>
        )}

      </div>

      {/* Modal */}
      <AchievementModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
        editingItem={editingItem}
      />
    </section>
  );
};
