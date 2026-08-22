import React, { useState } from 'react';
import { X, Sparkles, PlusCircle } from 'lucide-react';
import { SkillItem, SkillCategory } from '../types';

interface SkillModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveSkill: (skill: SkillItem) => void;
  editingSkill?: SkillItem | null;
}

export const SkillModal: React.FC<SkillModalProps> = ({
  isOpen,
  onClose,
  onSaveSkill,
  editingSkill,
}) => {
  const [name, setName] = useState(editingSkill?.name || '');
  const [category, setCategory] = useState<SkillCategory>(editingSkill?.category || 'core');
  const [proficiency, setProficiency] = useState<number>(editingSkill?.proficiency || 80);
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Proficient' | 'Advanced'>(
    editingSkill?.level || 'Proficient'
  );
  const [description, setDescription] = useState(editingSkill?.description || '');
  const [tags, setTags] = useState(editingSkill?.tags.join(', ') || '');
  const [color, setColor] = useState(editingSkill?.color || '#06b6d4');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newSkill: SkillItem = {
      id: editingSkill?.id || `skill-${Date.now()}`,
      name: name.trim(),
      category,
      proficiency: Number(proficiency),
      level,
      description: description.trim() || 'Technical skill mastered through BCA coursework and projects.',
      color,
      iconName: category === 'core' ? 'Cpu' : category === 'web' ? 'Layout' : 'Code',
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };

    onSaveSkill(newSkill);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              {editingSkill ? 'Edit Technical Skill' : 'Add New Skill'}
            </h3>
            <p className="text-xs text-slate-400">
              Customize skill information displayed on the portfolio
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Skill Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. C++, Java, React, SQL"
              className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SkillCategory)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="core">Core Languages</option>
                <option value="web">Web Technologies</option>
                <option value="academic">Academic & Fundamentals</option>
                <option value="tools">Tools & DevOps</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">
                Level
              </label>
              <select
                value={level}
                onChange={(e) =>
                  setLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Proficient' | 'Advanced')
                }
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Proficient">Proficient</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-mono text-slate-300">
                Proficiency ({proficiency}%)
              </label>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={proficiency}
              onChange={(e) => setProficiency(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Short Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Practical experience writing structured programs and algorithms..."
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1">
              Tags / Key Topics (comma separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. Pointers, Memory Management, File I/O"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white bg-slate-800 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-lg hover:brightness-110 shadow-md shadow-cyan-500/20"
            >
              {editingSkill ? 'Save Changes' : 'Add Skill'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
